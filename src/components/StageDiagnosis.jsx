import React from 'react';
import { ArrowLeft, ArrowRight, ClipboardCheck } from 'lucide-react';
import { LAB_MAP, PF_MAP } from '../data/catalogs.js';

export function StageDiagnosis({
  patientCase,
  diagnosisText,
  setDiagnosisText,
  selectedPf,
  selectedLabs,
  discoveredTopics,
  onPrev,
  onNext
}) {
  const abnormalPf = selectedPf
    .map((id) => ({ id, label: PF_MAP[id]?.label || id, info: patientCase.pf.findings[id] }))
    .filter((x) => x.info?.abnormal);

  const abnormalLabs = selectedLabs
    .map((id) => ({ id, label: LAB_MAP[id]?.label || id, info: patientCase.labs.results[id] }))
    .filter((x) => x.info?.abnormal);

  const foundLabels = patientCase.topics
    .filter((t) => discoveredTopics.includes(t.id))
    .map((t) => t.label);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
      <div className="stage-header">
        <div>
          <h3 className="stage-title">
            <ClipboardCheck size={18} color="var(--accent-primary)" /> 4. Diagnosis Kerja
          </h3>
          <p className="stage-desc">
            Ketik diagnosis utama pasien (bahasa Indonesia, Inggris, atau singkatan klinis umum seperti DBD, TB Paru, ACS, PEB, KLL, KDRT, Klitih).
          </p>
        </div>
      </div>

      <div className="dx-box">
        <div>
          <label
            htmlFor="dx-field"
            style={{
              display: 'block',
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              marginBottom: 6
            }}
          >
            Diagnosis Kerja / Suspek Utama:
          </label>
          <input
            id="dx-field"
            type="text"
            className="dx-input"
            value={diagnosisText}
            onChange={(e) => setDiagnosisText(e.target.value)}
            placeholder="Ketik diagnosis di sini... (mis: Demam Berdarah Dengue)"
            autoComplete="off"
          />
        </div>

        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
          Sistem penilaian memakai <strong>fuzzy match offline</strong> — typo kecil atau singkatan medis umum tetap dinilai akurat. Pastikan diagnosis sesuai klinis sebelum lanjut meresepkan!
        </div>
      </div>

      {/* Ringkasan Rekam Medis sementara */}
      <div className="dx-summary-grid">
        <div className="mini-sheet">
          <h4>Keluhan &amp; Poin Anamnesis</h4>
          <p style={{ margin: '0 0 6px', fontWeight: 700 }}>{patientCase.chiefComplaint}</p>
          {foundLabels.length > 0 ? (
            <ul>
              {foundLabels.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          ) : (
            <span style={{ color: 'var(--ink-muted)' }}>Belum ada poin anamnesis utama digali.</span>
          )}
        </div>

        <div className="mini-sheet">
          <h4>Temuan PF Abnormal</h4>
          {abnormalPf.length > 0 ? (
            <ul>
              {abnormalPf.map((x) => (
                <li key={x.id}>
                  <strong>{x.label}:</strong> {x.info.text}
                </li>
              ))}
            </ul>
          ) : (
            <span style={{ color: 'var(--ink-muted)' }}>
              {selectedPf.length > 0 ? 'Tidak ada temuan abnormal yang terdeteksi.' : 'Belum ada pemeriksaan fisik dilakukan.'}
            </span>
          )}
        </div>

        <div className="mini-sheet">
          <h4>Hasil Penunjang Abnormal</h4>
          {abnormalLabs.length > 0 ? (
            <ul>
              {abnormalLabs.map((x) => (
                <li key={x.id}>
                  <strong>{x.label}:</strong> {x.info.text}
                </li>
              ))}
            </ul>
          ) : (
            <span style={{ color: 'var(--ink-muted)' }}>
              {selectedLabs.length > 0 ? 'Hasil penunjang dalam batas normal.' : 'Tidak ada pemeriksaan penunjang diminta.'}
            </span>
          )}
        </div>
      </div>

      <div className="stage-nav-footer">
        <button type="button" className="btn-secondary" onClick={onPrev}>
          <ArrowLeft size={15} /> Penunjang
        </button>
        <button type="button" className="btn-secondary" onClick={onNext}>
          Tatalaksana &amp; Resep <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
