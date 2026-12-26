import React from 'react';
import { Award, Home, RotateCcw, ArrowRight } from 'lucide-react';
import { STORY_DAYS } from '../data/cases/index.js';

export function ShiftReportModal({
  mode,
  facility,
  currentDay,
  sipLeft,
  totalPoints,
  maxCombo,
  history,
  gameOverReason,
  onNextDay,
  onRetry,
  onMenu
}) {
  const isHardcore = facility === 'hardcore';
  const passed = sipLeft > 0;
  const avgScore = history.length > 0
    ? Math.round(history.reduce((s, h) => s + h.result.totalScore, 0) / history.length)
    : 0;
  const grade =
    !passed ? 'D (SIP DIBEKUKAN)' : avgScore >= 85 ? 'A (DOKTER TELADAN)' : avgScore >= 72 ? 'B (KOMPETEN)' : 'C (PERLU PEMBINAAN)';
  const hasNextDay = mode === 'story' && passed && currentDay < STORY_DAYS.length;

  return (
    <div className="overlay-backdrop">
      <div className="feedback-card" style={{ maxWidth: 760 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', borderBottom: '3px solid #3a2e22', paddingBottom: 12 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
              Dinas Kesehatan RI • Laporan Evaluasi Shift
            </div>
            <h2 style={{ margin: '4px 0 0', fontSize: 22, fontFamily: 'var(--font-arcade)' }}>
              {passed ? 'SHIFT SELESAI!' : 'PRAKTEK DIHENTIKAN'}
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--ink-muted)' }}>
              {gameOverReason || `${isHardcore ? 'Puskesmas Terpencil (Hardcore)' : 'Klinik Pratama (Normal)'} • ${mode === 'story' ? `Hari ${currentDay}` : mode === 'endless' ? 'Endless Rush' : 'Mode Latihan'}`}
            </p>
          </div>
          <div className={`stamp-slam ${passed ? 'ok' : 'danger'}`} style={{ fontSize: 14 }}>
            {grade}
          </div>
        </div>

        <div className="score-breakdown-grid" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
          <div className="score-tile">
            <div className="st-label">Total Skor</div>
            <div className="st-val">{totalPoints}</div>
          </div>
          <div className="score-tile">
            <div className="st-label">Rata-rata</div>
            <div className="st-val">{avgScore}/100</div>
          </div>
          <div className="score-tile">
            <div className="st-label">Max Combo</div>
            <div className="st-val">×{maxCombo}</div>
          </div>
          <div className="score-tile">
            <div className="st-label">Sisa SIP</div>
            <div className="st-val" style={{ color: sipLeft > 0 ? '#15803d' : '#b91c1c' }}>{sipLeft}/3</div>
          </div>
        </div>

        <div style={{ maxHeight: 240, overflowY: 'auto' }}>
          <table className="shift-report-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Pasien</th>
                <th>Diagnosis Asli</th>
                <th>Skor</th>
                <th>Stempel</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{h.patientCase.patient.name}</td>
                  <td>{h.patientCase.diagnosis.canonical}</td>
                  <td>{h.result.totalScore}/100</td>
                  <td>
                    <span className={`pill ${h.result.verdict === 'ok' ? 'pill-green' : h.result.verdict === 'partial' ? 'pill-amber' : 'pill-red'}`}>
                      {h.result.stampLabel}
                    </span>
                  </td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
                    Belum ada pasien yang ditangani.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          <button type="button" className="btn-secondary" onClick={onMenu}>
            <Home size={15} /> Menu Utama
          </button>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn-secondary" onClick={onRetry}>
              <RotateCcw size={15} /> Ulangi
            </button>
            {hasNextDay && (
              <button type="button" className={`btn-primary ${isHardcore ? 'hardcore' : ''}`} onClick={onNextDay}>
                <Award size={15} /> LANJUT HARI {currentDay + 1} <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
