import React from 'react';
import { BookOpen, Flame, Infinity as InfinityIcon, Play, ShieldAlert, Stethoscope } from 'lucide-react';
import { CASE_CATEGORIES } from '../data/catalogs.js';
import { ALL_CASES, STORY_DAYS } from '../data/cases/index.js';
import { sfx } from '../utils/sfx.js';

export function MenuScreen({
  facility,
  setFacility,
  mode,
  setMode,
  selectedDay,
  setSelectedDay,
  practiceCategory,
  setPracticeCategory,
  bestScore,
  onStart
}) {
  const isHardcore = facility === 'hardcore';

  return (
    <div className="menu-screen">
      <div className={`menu-card ${isHardcore ? 'theme-hardcore' : ''}`}>
        <div className={`menu-banner ${isHardcore ? 'hardcore-preview' : ''}`}>
          <div>
            <div className="menu-logo-kicker">SIMULATOR KLINIS ARCADE • INDONESIA</div>
            <h1 className="menu-logo-title">DR. MUDA ARCADE</h1>
            <p className="menu-logo-sub">
              Praktek langsung dari meja periksa! Anamnesis ketik bebas (AI lokal offline), pilih PF &amp; penunjang secara tepat, ketik diagnosis, racik resep Fornas &amp; tindakan medikolegal, lalu cap stempel keputusan!
            </p>
          </div>
          <div className="menu-stamp-deco">
            {isHardcore ? (
              <>
                PUSKESMAS<br />TERPENCIL<br />★ HARDCORE ★
              </>
            ) : (
              <>
                KLINIK<br />PRATAMA<br />PPK FKTP
              </>
            )}
          </div>
        </div>

        <div className="menu-body">
          {/* 1. Facility Difficulty */}
          <div>
            <div className="menu-section-title">1. Pilih Lokasi Praktek (Kesulitan)</div>
            <div className="selector-grid-2">
              <button
                type="button"
                className={`select-card ${facility === 'normal' ? 'active' : ''}`}
                onClick={() => {
                  sfx.click();
                  setFacility('normal');
                }}
              >
                <div className="select-card-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Stethoscope size={16} color="#0f766e" /> Klinik Pratama
                  </span>
                  <span className="pill pill-green">Normal</span>
                </div>
                <p>
                  Alat lengkap, seluruh pemeriksaan penunjang tersedia (EKG, NS1, Ro, Tubex), dan rak obat Fornas penuh tanpa stok kosong.
                </p>
              </button>

              <button
                type="button"
                className={`select-card ${facility === 'hardcore' ? 'active hc' : ''}`}
                onClick={() => {
                  sfx.click();
                  setFacility('hardcore');
                }}
              >
                <div className="select-card-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <ShieldAlert size={16} color="#b91c1c" /> Puskesmas Terpencil
                  </span>
                  <span className="pill pill-red">Hardcore</span>
                </div>
                <p>
                  Stok obat terbatas (wajib cari substitusi Fornas!), penunjang minim tanpa EKG/Ro/NS1, logat daerah pasien, &amp; bonus skor ×1.3!
                </p>
              </button>
            </div>
          </div>

          {/* 2. Game Mode */}
          <div>
            <div className="menu-section-title">2. Pilih Mode Permainan</div>
            <div className="selector-grid-3">
              <button
                type="button"
                className={`select-card ${mode === 'story' ? `active ${isHardcore ? 'hc' : ''}` : ''}`}
                onClick={() => {
                  sfx.click();
                  setMode('story');
                }}
              >
                <div className="select-card-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Flame size={15} /> Story Shift
                  </span>
                  <span className="pill pill-amber">4 Hari</span>
                </div>
                <p>Progres harian dari kasus ringan hingga jaga malam gawat darurat (DSS, ACS, Stroke, PEB, KLL, KDRT, Begal). 3 SIP &amp; timer.</p>
              </button>

              <button
                type="button"
                className={`select-card ${mode === 'endless' ? `active ${isHardcore ? 'hc' : ''}` : ''}`}
                onClick={() => {
                  sfx.click();
                  setMode('endless');
                }}
              >
                <div className="select-card-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <InfinityIcon size={15} /> Endless Rush
                  </span>
                  <span className="pill pill-red">Arcade</span>
                </div>
                <p>Antrean tanpa batas dari {ALL_CASES.length} kasus acak! Kejar combo &amp; skor tinggi sebelum 3 nyawa SIP habis.</p>
              </button>

              <button
                type="button"
                className={`select-card ${mode === 'practice' ? `active ${isHardcore ? 'hc' : ''}` : ''}`}
                onClick={() => {
                  sfx.click();
                  setMode('practice');
                }}
              >
                <div className="select-card-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <BookOpen size={15} /> Mode Latihan
                  </span>
                  <span className="pill pill-teal">Santai</span>
                </div>
                <p>Tanpa timer &amp; tanpa kehilangan SIP! Dilengkapi petunjuk topik anamnesis &amp; bebas pilih kategori kasus.</p>
              </button>
            </div>

            {mode === 'story' && (
              <div className="practice-filter-row" style={{ marginTop: 10 }}>
                {STORY_DAYS.map((d) => (
                  <button
                    key={d.day}
                    type="button"
                    className={`chip-btn ${selectedDay === d.day ? 'active' : ''}`}
                    onClick={() => {
                      sfx.click();
                      setSelectedDay(d.day);
                    }}
                  >
                    Hari {d.day}
                  </button>
                ))}
                <span style={{ fontSize: 12, color: 'var(--ink-muted)', alignSelf: 'center', marginLeft: 4 }}>
                  {STORY_DAYS.find((d) => d.day === selectedDay)?.subtitle}
                </span>
              </div>
            )}

            {mode === 'practice' && (
              <div className="practice-filter-row" style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className={`chip-btn ${practiceCategory === 'all' ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setPracticeCategory('all');
                  }}
                >
                  Semua ({ALL_CASES.length})
                </button>
                {Object.values(CASE_CATEGORIES).map((cat) => {
                  const count = ALL_CASES.filter((c) => c.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={`chip-btn ${practiceCategory === cat.id ? 'active' : ''}`}
                      onClick={() => {
                        sfx.click();
                        setPracticeCategory(cat.id);
                      }}
                    >
                      {cat.label} ({count})
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Start Footer */}
          <div className="start-bar">
            <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>
              <strong>{ALL_CASES.length} kasus terkurasi</strong> • 100% offline • Skor Terbaik Endless:{' '}
              <strong style={{ color: 'var(--accent-primary)' }}>{bestScore}</strong>
            </div>

            <button
              type="button"
              className={`btn-primary ${isHardcore ? 'hardcore' : ''}`}
              onClick={onStart}
            >
              <Play size={16} fill="currentColor" />
              MULAI JAGA {isHardcore ? 'TERPENCIL' : 'KLINIK'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
