import { LAB_MAP, MED_MAP, PF_MAP, PROC_MAP } from '../data/catalogs.js';
import { evaluateDiagnosis } from './diagnosisEngine.js';

export function evaluateCaseAttempt({
  patientCase,
  discoveredTopics,
  selectedPf,
  selectedLabs,
  diagnosisText,
  prescribedMeds,
  selectedProcs,
  disposition,
  isHardcore
}) {
  const notes = [];
  const fatalReasons = [];

  // 1. ANAMNESIS (max 15)
  const totalTopics = patientCase.topics.length;
  const hitTopics = patientCase.topics.filter((t) => discoveredTopics.includes(t.id)).length;
  const anamScore = totalTopics > 0 ? Math.round((hitTopics / totalTopics) * 15) : 15;
  if (hitTopics < totalTopics) {
    const missed = patientCase.topics.filter((t) => !discoveredTopics.includes(t.id)).map((t) => t.label);
    notes.push(`Anamnesis terlewat: ${missed.join(', ')}.`);
  }

  // 2. PEMERIKSAAN FISIK (max 15)
  const pfReq = patientCase.pf.required || [];
  const pfOpt = patientCase.pf.optional || [];
  const pfHit = pfReq.filter((id) => selectedPf.includes(id)).length;
  const pfIrrelevant = selectedPf.filter((id) => !pfReq.includes(id) && !pfOpt.includes(id));
  let pfScore = pfReq.length > 0 ? Math.round((pfHit / pfReq.length) * 15) : 15;
  const pfPenalty = Math.min(6, pfIrrelevant.length * 2);
  pfScore = Math.max(0, pfScore - pfPenalty);

  if (pfHit < pfReq.length) {
    const missedPf = pfReq.filter((id) => !selectedPf.includes(id)).map((id) => PF_MAP[id]?.label || id);
    notes.push(`PF penting belum dilakukan: ${missedPf.join(', ')}.`);
  }
  if (pfIrrelevant.length > 0) {
    notes.push(`PF kurang relevan (${pfIrrelevant.length} item, -${pfPenalty} poin).`);
  }

  // 3. PEMERIKSAAN PENUNJANG (max 10)
  const labReq = patientCase.labs.required || [];
  const labOpt = patientCase.labs.optional || [];
  const availableReqLabs = isHardcore
    ? labReq.filter((id) => LAB_MAP[id]?.remoteAvailable !== false)
    : labReq;
  const labHit = availableReqLabs.filter((id) => selectedLabs.includes(id)).length;
  const labExtra = selectedLabs.filter((id) => !labReq.includes(id) && !labOpt.includes(id));
  const extraCost = labExtra.reduce((sum, id) => sum + (LAB_MAP[id]?.cost || 30), 0);

  let labScore = availableReqLabs.length > 0 ? Math.round((labHit / availableReqLabs.length) * 10) : 10;
  const labPenalty = Math.min(8, labExtra.length * 2 + (extraCost > 180 ? 2 : 0));
  labScore = Math.max(0, labScore - labPenalty);

  if (labHit < availableReqLabs.length) {
    const missedLabs = availableReqLabs.filter((id) => !selectedLabs.includes(id)).map((id) => LAB_MAP[id]?.label || id);
    notes.push(`Penunjang kunci terlewat: ${missedLabs.join(', ')}.`);
  }
  if (labExtra.length > 0) {
    notes.push(`Boros penunjang BPJS (${labExtra.length} tes tidak indikasi, ±Rp${extraCost}rb).`);
  }

  // 4. DIAGNOSIS (max 30)
  const dxEval = evaluateDiagnosis(patientCase, diagnosisText);
  if (dxEval.status !== 'exact') {
    notes.push(dxEval.note);
  }

  // 5. TATALAKSANA: OBAT, TINDAKAN & DISPOSISI (max 30)
  const mgmt = patientCase.management;
  const medIds = prescribedMeds.map((m) => m.id);
  const allowedDisp = mgmt.allowedDispositions || [mgmt.disposition];
  const dispCorrect = allowedDisp.includes(disposition);

  let txScore = 0;

  // Disposisi (10 pts)
  if (dispCorrect) {
    txScore += 10;
  } else {
    notes.push(`Keputusan seharusnya stempel ${allowedDisp.join(' / ')} (kamu pilih ${disposition}).`);
    if (mgmt.disposition === 'RUJUK' && disposition === 'PULANG') {
      fatalReasons.push(`Memulangkan pasien gawat darurat (${patientCase.title}) yang WAJIB DIRUJUK!`);
    }
  }

  // Required meds (10 pts)
  const reqMeds = mgmt.requiredMeds || [];
  let reqMedHits = 0;
  const missedMeds = [];
  for (const rm of reqMeds) {
    const accepted = [rm.id, ...(rm.substitutes || [])];
    if (accepted.some((id) => medIds.includes(id))) {
      reqMedHits++;
    } else {
      // Check if in hardcore all accepted are actually out of stock
      const anyAvailable = !isHardcore || accepted.some((id) => MED_MAP[id]?.hardcoreAvailable !== false);
      if (anyAvailable) {
        missedMeds.push(MED_MAP[rm.id]?.name || rm.id);
      } else {
        reqMedHits++;
      }
    }
  }
  if (reqMeds.length > 0) {
    txScore += Math.round((reqMedHits / reqMeds.length) * 10);
  } else {
    txScore += 10;
  }
  if (missedMeds.length > 0) {
    notes.push(`Obat utama belum diresepkan: ${missedMeds.join(', ')}.`);
  }

  // Forbidden / dangerous meds penalty
  const forbiddenHits = (mgmt.forbiddenMeds || []).filter((id) => medIds.includes(id));
  if (forbiddenHits.length > 0) {
    const names = forbiddenHits.map((id) => MED_MAP[id]?.name || id).join(', ');
    txScore = Math.max(0, txScore - 10);
    notes.push(`Obat kontraindikasi / tidak tepat diberikan: ${names}!`);
    // Severe contraindications in redflag/high risk
    if (['redflag', 'trauma'].includes(patientCase.category) || patientCase.id === 'dbd_grade2' || patientCase.id === 'preeklamsia_berat' || patientCase.id === 'diare_dehidrasi') {
      fatalReasons.push(`Memberikan obat berbahaya/kontraindikasi (${names}) pada ${patientCase.title}.`);
    }
  }

  // Required procedures & medicolegal actions (10 pts)
  const reqProcs = mgmt.requiredProcs || [];
  const procHits = reqProcs.filter((id) => selectedProcs.includes(id)).length;
  if (reqProcs.length > 0) {
    txScore += Math.round((procHits / reqProcs.length) * 10);
  } else {
    txScore += 10;
  }
  if (procHits < reqProcs.length) {
    const missedProcs = reqProcs.filter((id) => !selectedProcs.includes(id)).map((id) => PROC_MAP[id]?.label || id);
    notes.push(`Tindakan/Edukasi kunci terlewat: ${missedProcs.join(', ')}.`);
  }

  const totalScore = Math.min(100, anamScore + pfScore + labScore + dxEval.score + txScore);

  // Determine arcade verdict & SIP loss
  let verdict = 'ok'; // 'ok' | 'partial' | 'danger'
  let stampLabel = 'BENAR';
  let sipLost = false;

  if (fatalReasons.length > 0 || (dxEval.status === 'wrong' && totalScore < 42)) {
    verdict = 'danger';
    stampLabel = 'BAHAYA';
    sipLost = true;
    if (fatalReasons.length === 0) {
      fatalReasons.push(`Kesalahan klinis berat (skor ${totalScore}/100): diagnosis & tatalaksana tidak sesuai.`);
    }
  } else if (totalScore < 72 || dxEval.status === 'wrong' || !dispCorrect) {
    verdict = 'partial';
    stampLabel = 'KURANG TEPAT';
  }

  return {
    verdict,
    stampLabel,
    sipLost,
    totalScore,
    breakdown: {
      anamnesis: { score: anamScore, max: 15 },
      pf: { score: pfScore, max: 15 },
      lab: { score: labScore, max: 10 },
      diagnosis: { score: dxEval.score, max: 30, status: dxEval.status },
      tx: { score: txScore, max: 30 }
    },
    extraLabCost: extraCost,
    notes,
    fatalReasons,
    expected: {
      diagnosis: patientCase.diagnosis.canonical,
      icd10: patientCase.icd10,
      skdi: patientCase.skdi,
      disposition: allowedDisp.join(' / '),
      meds: reqMeds.map((rm) => {
        const primary = MED_MAP[rm.id]?.name || rm.id;
        const subs = (rm.substitutes || []).map((s) => MED_MAP[s]?.name || s);
        return subs.length > 0 ? `${primary} (alt: ${subs.join('/')})` : primary;
      }),
      procs: reqProcs.map((id) => PROC_MAP[id]?.label || id),
      pearl: mgmt.pearl
    }
  };
}
