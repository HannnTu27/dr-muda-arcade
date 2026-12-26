import React from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, ShieldX } from 'lucide-react';

export function FeedbackModal({ patientCase, result, earnedPoints, combo, isLast, onNext }) {
  const { verdict, stampLabel, sipLost, totalScore, breakdown, notes, fatalReasons, expected } = result;

  return (
    <div className="overlay-backdrop">
      <div className="feedback-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
              Evaluasi Kasus • {patientCase.patient.name}
            </div>
            <h2 style={{ margin: '4px 0 4px', fontSize: 19, fontWeight: 800 }}>
              {expected.diagnosis}
            </h2>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="pill pill-slate">ICD-10: {expected.icd10}</span>
              <span className="pill pill-teal">SKDI: {expected.skdi}</span>
              <span className="pill pill-amber">Keputusan: {expected.disposition}</span>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div className={`stamp-slam ${verdict}`}>
              {stampLabel}
            </div>
            <div style={{ fontFamily: 'var(--font-arcade)', fontSize: 12, marginTop: 8, color: 'var(--ink)' }}>
              SKOR {totalScore}/100 (+{earnedPoints})
            </div>
            {combo > 1 && verdict === 'ok' && (
              <div style={{ fontFamily: 'var(--font-arcade)', fontSize: 10, color: '#d97706', marginTop: 2 }}>
                COMBO ×{combo}!
              </div>
            )}
          </div>
        </div>

        {/* Fatal citation slip from Dinkes */}
        {sipLost && (
          <div className="dinkes-slip">
            <strong>⚠ SURAT TEGURAN DINAS KESEHATAN — SIP BERKURANG 1</strong>
            {fatalReasons.map((r, i) => (
              <div key={i}>• {r}</div>
            ))}
          </div>
        )}

        {/* 5-Stage Score Breakdown */}
        <div className="score-breakdown-grid">
          <div className="score-tile">
            <div className="st-label">Anamnesis</div>
            <div className="st-val">{breakdown.anamnesis.score}/{breakdown.anamnesis.max}</div>
          </div>
          <div className="score-tile">
            <div className="st-label">Fisik (PF)</div>
            <div className="st-val">{breakdown.pf.score}/{breakdown.pf.max}</div>
          </div>
          <div className="score-tile">
            <div className="st-label">Penunjang</div>
            <div className="st-val">{breakdown.lab.score}/{breakdown.lab.max}</div>
          </div>
          <div className="score-tile">
            <div className="st-label">Diagnosis</div>
            <div className="st-val" style={{ color: breakdown.diagnosis.status === 'exact' ? '#15803d' : breakdown.diagnosis.status === 'close' ? '#b45309' : '#b91c1c' }}>
              {breakdown.diagnosis.score}/{breakdown.diagnosis.max}
            </div>
          </div>
          <div className="score-tile">
            <div className="st-label">Tatalaksana</div>
            <div className="st-val">{breakdown.tx.score}/{breakdown.tx.max}</div>
          </div>
        </div>

        {/* Feedback notes */}
        {notes.length > 0 ? (
          <div style={{ background: '#fffbeb', border: '1.5px solid #f59e0b', borderRadius: 8, padding: '9px 12px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, color: '#92400e', display: 'flex', alignItems: 'center', gap: 6 }}>
              {verdict === 'danger' ? <ShieldX size={14} /> : <AlertTriangle size={14} />}
              Catatan Koreksi Klinis:
            </div>
            <ul className="feedback-list">
              {notes.map((n, idx) => (
                <li key={idx}>{n}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div style={{ background: '#ecfdf5', border: '1.5px solid #16a34a', borderRadius: 8, padding: '9px 12px', fontSize: 12.5, color: '#166534', display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={16} /> Penanganan sangat rapi! Alur klinis, diagnosis, obat, dan keputusan tepat sasaran.
          </div>
        )}

        {/* Ideal management reference */}
        <div className="pearl-box">
          <div style={{ fontWeight: 800, marginBottom: 4, color: '#0f766e' }}>
            Ringkasan PPK FKTP / Guideline Indonesia:
          </div>
          <p style={{ margin: '0 0 8px' }}>{expected.pearl}</p>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, display: 'grid', gap: 3 }}>
            <div><strong>Obat Utama:</strong> {expected.meds.length > 0 ? expected.meds.join(', ') : 'Stabilisasi non-obat / rujuk segera'}</div>
            <div><strong>Tindakan/Edukasi:</strong> {expected.procs.length > 0 ? expected.procs.join(', ') : '-'}</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
          <button type="button" className="btn-primary" onClick={onNext}>
            {isLast ? 'LIHAT REKAP SHIFT DINKES' : 'PANGGIL PASIEN BERIKUTNYA'} <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
