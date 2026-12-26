import React from 'react';
import { ArrowLeft, ArrowRight, FlaskConical, Lock, Stethoscope } from 'lucide-react';
import { LAB_CATALOG, PF_CATALOG } from '../data/catalogs.js';
import { sfx } from '../utils/sfx.js';

export function StageExams({
  mode, // 'pf' | 'lab'
  patientCase,
  selectedIds,
  onToggle,
  isHardcore,
  onPrev,
  onNext
}) {
  const isLab = mode === 'lab';
  const catalog = isLab ? LAB_CATALOG : PF_CATALOG;
  const reqIds = isLab ? patientCase.labs.required || [] : patientCase.pf.required || [];
  const optIds = isLab ? patientCase.labs.optional || [] : patientCase.pf.optional || [];
  const resultMap = isLab ? patientCase.labs.results || {} : patientCase.pf.findings || {};

  // Group items
  const groups = catalog.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  const handleClick = (item) => {
    if (isLab && isHardcore && item.remoteAvailable === false) return;
    if (selectedIds.includes(item.id)) return;
    const isRelevant = reqIds.includes(item.id) || optIds.includes(item.id);
    if (isLab) {
      sfx.labBeep();
    } else if (isRelevant) {
      sfx.examGood();
    } else {
      sfx.examIrrelevant();
    }
    onToggle(item.id);
  };

  const extraCount = selectedIds.filter((id) => !reqIds.includes(id) && !optIds.includes(id)).length;
  const totalExtraCost = isLab
    ? selectedIds
        .filter((id) => !reqIds.includes(id) && !optIds.includes(id))
        .reduce((s, id) => s + (LAB_CATALOG.find((l) => l.id === id)?.cost || 30), 0)
    : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
      <div className="stage-header">
        <div>
          <h3 className="stage-title">
            {isLab ? (
              <FlaskConical size={18} color="var(--accent-primary)" />
            ) : (
              <Stethoscope size={18} color="var(--accent-primary)" />
            )}
            {isLab ? ' 3. Pemeriksaan Penunjang (Lab / Alat)' : ' 2. Pemeriksaan Fisik (PF)'}
          </h3>
          <p className="stage-desc">
            {isLab
              ? 'Order hanya penunjang yang berindikasi! Pemeriksaan tidak perlu kena penalti boros biaya BPJS.'
              : 'Pilih pemeriksaan fisik yang relevan dengan keluhan pasien. Memilih asal-asalan akan memotong skor akurasi.'}
          </p>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, textAlign: 'right' }}>
          <div>Dipilih: <strong>{selectedIds.length}</strong></div>
          {extraCount > 0 && (
            <div style={{ color: '#b45309', fontWeight: 700 }}>
              {isLab ? `Over-order: ${extraCount} (Rp${totalExtraCost}rb)` : `Kurang relevan: ${extraCount}`}
            </div>
          )}
        </div>
      </div>

      {/* Findings Display Panel */}
      {selectedIds.length > 0 && (
        <div className="findings-panel">
          <h4>{isLab ? 'Hasil Pemeriksaan Penunjang' : 'Temuan Pemeriksaan Fisik'}</h4>
          {selectedIds.map((id) => {
            const item = catalog.find((c) => c.id === id);
            const found = resultMap[id];
            const isExtra = !reqIds.includes(id) && !optIds.includes(id);
            return (
              <div key={id} className="finding-row">
                <span className="finding-label">{item?.label || id}</span>
                <span className={`finding-result ${found?.abnormal ? 'abnormal' : isExtra ? 'note-extra' : ''}`}>
                  {found
                    ? found.text
                    : isLab
                    ? 'Dalam batas normal (tidak ada indikasi kuat — biaya BPJS terpakai)'
                    : 'Dalam batas normal (pemeriksaan kurang relevan untuk kasus ini)'}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Option Grid */}
      <div style={{ maxHeight: 330, overflowY: 'auto', paddingRight: 4 }}>
        {Object.entries(groups).map(([groupName, items]) => (
          <div key={groupName} className="category-group">
            <div className="category-label">{groupName}</div>
            <div className="options-grid">
              {items.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                const isUnavailable = isLab && isHardcore && item.remoteAvailable === false;
                const isGood = isSelected && (reqIds.includes(item.id) || optIds.includes(item.id));
                const isExtra = isSelected && !isGood;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isUnavailable || isSelected}
                    className={`exam-btn ${isGood ? 'checked-good' : isExtra ? 'checked-extra' : ''} ${isUnavailable ? 'unavailable' : ''}`}
                    onClick={() => handleClick(item)}
                  >
                    <span className="exam-btn-title">
                      <span>{item.label}</span>
                      {isUnavailable && <Lock size={13} />}
                      {isGood && <span style={{ color: '#15803d', fontSize: 12 }}>✓</span>}
                      {isExtra && <span style={{ color: '#b45309', fontSize: 11 }}>!</span>}
                    </span>
                    <span className="exam-btn-meta">
                      {isUnavailable
                        ? item.remoteNote || 'Tidak tersedia di Puskesmas Terpencil'
                        : isLab
                        ? `Tarif BPJS ~Rp${item.cost}rb`
                        : isSelected
                        ? 'Sudah diperiksa'
                        : 'Klik untuk periksa'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="stage-nav-footer">
        <button type="button" className="btn-secondary" onClick={onPrev}>
          <ArrowLeft size={15} /> Kembali
        </button>
        <button type="button" className="btn-secondary" onClick={onNext}>
          {isLab ? 'Tetapkan Diagnosis' : 'Pemeriksaan Penunjang'} <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
