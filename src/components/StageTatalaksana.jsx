import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Pill, ShieldPlus, Trash2, X } from 'lucide-react';
import { MED_SHELF, PROCEDURE_CATALOG } from '../data/catalogs.js';
import { sfx } from '../utils/sfx.js';

export function StageTatalaksana({
  patientCase,
  prescribedMeds,
  onAddMed,
  onRemoveMed,
  selectedProcs,
  onToggleProc,
  diagnosisText,
  isHardcore,
  onPrev,
  onStampDecision
}) {
  const [subTab, setSubTab] = useState('resep'); // 'resep' | 'tindakan'
  const [search, setSearch] = useState('');
  const [draftMed, setDraftMed] = useState(null); // { med, dose, freq, dur }

  const filteredMeds = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return MED_SHELF;
    return MED_SHELF.filter(
      (m) => m.name.toLowerCase().includes(q) || m.form.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q)
    );
  }, [search]);

  const procGroups = useMemo(() => {
    return PROCEDURE_CATALOG.reduce((acc, p) => {
      if (!acc[p.group]) acc[p.group] = [];
      acc[p.group].push(p);
      return acc;
    }, {});
  }, []);

  const handleMedClick = (med) => {
    if (isHardcore && med.hardcoreAvailable === false) return;
    if (prescribedMeds.some((pm) => pm.id === med.id)) return;
    sfx.click();
    setDraftMed({
      med,
      dose: med.defaultDose,
      freq: med.defaultFreq,
      dur: med.defaultDur
    });
  };

  const handleAcceptDraft = () => {
    if (!draftMed) return;
    sfx.penWrite();
    onAddMed({
      id: draftMed.med.id,
      dose: draftMed.dose,
      freq: draftMed.freq,
      dur: draftMed.dur
    });
    setDraftMed(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
      <div className="stage-header">
        <div>
          <h3 className="stage-title">
            <Pill size={18} color="var(--accent-primary)" /> 5. Tatalaksana, Resep &amp; Keputusan
          </h3>
          <p className="stage-desc">
            Racik resep Fornas, centang tindakan/medikolegal (ABCDE, hecting, Visum, KDRT, edukasi), lalu cap stempel keputusan akhir!
          </p>
        </div>

        <div className="tx-subtabs">
          <button
            type="button"
            className={`tx-subtab ${subTab === 'resep' ? 'active' : ''}`}
            onClick={() => {
              sfx.tab();
              setSubTab('resep');
            }}
          >
            <Pill size={14} /> Rak Obat Fornas ({prescribedMeds.length})
          </button>
          <button
            type="button"
            className={`tx-subtab ${subTab === 'tindakan' ? 'active' : ''}`}
            onClick={() => {
              sfx.tab();
              setSubTab('tindakan');
            }}
          >
            <ShieldPlus size={14} /> Tindakan &amp; Medikolegal ({selectedProcs.length})
          </button>
        </div>
      </div>

      {/* Sub-tab 1: Rak Obat + Tab Racik Dosis + Kertas Resep Pixel */}
      {subTab === 'resep' && (
        <div className="tx-layout">
          <div className="shelf-panel" style={{ position: 'relative' }}>
            {draftMed ? (
              <div className="pixel-dose-tab">
                <div className="pixel-dose-head">
                  <div>
                    <span className="pixel-dose-kicker">ATUR DOSIS &amp; SIGNA</span>
                    <h4>{draftMed.med.name}</h4>
                    <small>{draftMed.med.form}</small>
                  </div>
                  <button
                    type="button"
                    className="pixel-close-btn"
                    onClick={() => {
                      sfx.click();
                      setDraftMed(null);
                    }}
                    title="Batal"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="pixel-dose-fields">
                  <label>
                    <span>Dosis / Sediaan</span>
                    <select
                      value={draftMed.dose}
                      onChange={(e) => setDraftMed((d) => ({ ...d, dose: e.target.value }))}
                    >
                      {draftMed.med.doses.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span>Aturan Pakai (Signa)</span>
                    <select
                      value={draftMed.freq}
                      onChange={(e) => setDraftMed((d) => ({ ...d, freq: e.target.value }))}
                    >
                      {draftMed.med.freqs.map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span>Lama Pemberian</span>
                    <select
                      value={draftMed.dur}
                      onChange={(e) => setDraftMed((d) => ({ ...d, dur: e.target.value }))}
                    >
                      {draftMed.med.durations.map((du) => (
                        <option key={du} value={du}>{du}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="pixel-dose-preview">
                  <strong>R/</strong> {draftMed.med.name} {draftMed.dose}
                  <div>S {draftMed.freq} • {draftMed.dur}</div>
                </div>

                <div className="pixel-dose-actions">
                  <button
                    type="button"
                    className="pixel-btn-cancel"
                    onClick={() => {
                      sfx.click();
                      setDraftMed(null);
                    }}
                  >
                    BATAL
                  </button>
                  <button
                    type="button"
                    className="pixel-btn-acc"
                    onClick={handleAcceptDraft}
                  >
                    <Check size={14} strokeWidth={3} /> ACC &amp; TULIS RESEP
                  </button>
                </div>
              </div>
            ) : (
              <>
                <input
                  type="text"
                  className="shelf-search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari obat Fornas (Paracetamol, Amoxicillin, Oralit, MgSO4, OAT...)"
                />
                <div className="med-shelf-grid">
                  {filteredMeds.map((med) => {
                    const isOos = isHardcore && med.hardcoreAvailable === false;
                    const isSelected = prescribedMeds.some((pm) => pm.id === med.id);
                    return (
                      <button
                        key={med.id}
                        type="button"
                        disabled={isOos || isSelected}
                        className={`med-bottle cat-${med.cat} ${isOos ? 'oos' : ''} ${isSelected ? 'selected' : ''}`}
                        onClick={() => handleMedClick(med)}
                        title={isOos ? med.substituteHint : med.form}
                      >
                        <span className="med-name">{med.name}</span>
                        <span className="med-sub">{isOos ? 'STOK HABIS!' : isSelected ? '✓ DI RESEP' : med.form}</span>
                        {isOos && med.substituteHint && (
                          <span style={{ fontSize: 9, color: '#991b1b', lineHeight: 1.2 }}>{med.substituteHint}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Kertas Resep Pixel Asli (Blanko Resep Klinik Indonesia) */}
          <div className="pixel-rx-sheet">
            <div className="pixel-rx-kop">
              <div className="pixel-rx-cross">+</div>
              <div>
                <div className="pixel-rx-clinic">
                  {isHardcore ? 'PUSKESMAS TERPENCIL' : 'KLINIK PRATAMA'}
                </div>
                <div className="pixel-rx-meta">dr. Muda • SIP 440/FKTP/2026</div>
              </div>
              <div className="pixel-rx-date">RESEP</div>
            </div>

            <div className="pixel-rx-body">
              {prescribedMeds.length === 0 ? (
                <div className="pixel-rx-empty">
                  Klik obat di rak kiri → atur dosis &amp; signa → tekan <strong>ACC</strong> untuk menuliskannya di kertas resep ini.
                </div>
              ) : (
                prescribedMeds.map((item) => {
                  const med = MED_SHELF.find((m) => m.id === item.id);
                  if (!med) return null;
                  return (
                    <div key={item.id} className="pixel-rx-entry">
                      <div className="pixel-rx-line-main">
                        <span>
                          <strong className="pixel-rx-r">R/</strong> {med.name} {item.dose}
                        </span>
                        <button
                          type="button"
                          className="rx-remove"
                          onClick={() => {
                            sfx.click();
                            onRemoveMed(item.id);
                          }}
                          title="Coret obat dari resep"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      <div className="pixel-rx-signa">
                        S {item.freq} &nbsp;•&nbsp; {item.dur}
                      </div>
                      <div className="pixel-rx-divider">────────────────────────</div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="pixel-rx-footer">
              <div><strong>Pro:</strong> {patientCase.patient.name} ({patientCase.patient.age} thn)</div>
              <div>
                <strong>Dx:</strong>{' '}
                {diagnosisText.trim() || <span style={{ color: '#b91c1c' }}>(belum diisi)</span>}
              </div>
              <div className="pixel-rx-sign">Ttd, dr. Muda</div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-tab 2: Tindakan, Trauma, Medikolegal & Edukasi */}
      {subTab === 'tindakan' && (
        <div style={{ maxHeight: 335, overflowY: 'auto', paddingRight: 4 }}>
          {Object.entries(procGroups).map(([groupName, items]) => (
            <div key={groupName} className="category-group">
              <div className="category-label">{groupName}</div>
              <div className="options-grid">
                {items.map((proc) => {
                  const active = selectedProcs.includes(proc.id);
                  return (
                    <button
                      key={proc.id}
                      type="button"
                      className={`exam-btn ${active ? 'checked-good' : ''}`}
                      onClick={() => {
                        sfx.click();
                        onToggleProc(proc.id);
                      }}
                    >
                      <span className="exam-btn-title">
                        <span>{proc.label}</span>
                        {active && <span style={{ color: '#15803d', fontSize: 13 }}>✓</span>}
                      </span>
                      <span className="exam-btn-meta">
                        {active ? 'Akan dilakukan / diedukasikan' : 'Klik untuk memilih'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Decision Serve Bar */}
      <div className="stamp-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button type="button" className="btn-secondary" onClick={onPrev}>
            <ArrowLeft size={14} /> Diagnosis
          </button>
          <span style={{ fontFamily: 'var(--font-arcade)', fontSize: 11.5, color: 'var(--ink-muted)' }}>
            LAYANI &amp; PUTUSKAN:
          </span>
        </div>

        <div className="stamp-group">
          <button
            type="button"
            className="rubber-stamp-btn pulang"
            onClick={() => onStampDecision('PULANG')}
          >
            ✓ PULANGKAN
          </button>
          <button
            type="button"
            className="rubber-stamp-btn observasi"
            onClick={() => onStampDecision('OBSERVASI')}
          >
            ⏱ OBSERVASI
          </button>
          <button
            type="button"
            className="rubber-stamp-btn rujuk"
            onClick={() => onStampDecision('RUJUK')}
          >
            🚑 RUJUK RS
          </button>
        </div>
      </div>
    </div>
  );
}
