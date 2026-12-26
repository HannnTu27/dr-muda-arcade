import React from 'react';
import { BookOpen, Flame, Infinity as InfinityIcon, Play, ShieldAlert, Stethoscope, Trophy } from 'lucide-react';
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
  const activeDayInfo = STORY_DAYS.find((d) => d.day === selectedDay);

  return (
    <div className="menu-screen menu-hero-screen">
      {/* Fullscreen Illustrated Main Menu Backdrop (Title + Doctor stay clear!) */}
      <img
        src={`${import.meta.env.BASE_URL}assets/main_menu_bg.jpg`}
        alt="Dokter Umum Simulator — Ruang Tunggu Klinik"
        className="menu-hero-bg"
        draggable="false"
      />
      <div className="menu-hero-vignette" aria-hidden="true" />

      {/* Compact Pixel Skeuomorphic Control Panel docked Bottom-Left */}
      <div className={`menu-panel-dock ${isHardcore ? 'theme-hardcore' : ''}`}>
        <div className="menu-dock-section">
          <div className="menu-section-title">1. Lokasi Praktek</div>
          <div className="selector-grid-2">
            <button
              type="button"
              className={`select-card compact ${facility === 'normal' ? 'active' : ''}`}
              onClick={() => {
                sfx.click();
                setFacility('normal');
              }}
            >
              <div className="select-card-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Stethoscope size={14} color="#0f766e" /> Klinik Pratama
                </span>
                <span className="pill pill-green">Normal</span>
              </div>
              <p>Alat &amp; lab lengkap, stok Fornas penuh.</p>
            </button>

            <button
              type="button"
              className={`select-card compact ${facility === 'hardcore' ? 'active hc' : ''}`}
              onClick={() => {
                sfx.click();
                setFacility('hardcore');
              }}
            >
              <div className="select-card-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <ShieldAlert size={14} color="#b91c1c" /> Puskesmas Terpencil
                </span>
                <span className="pill pill-red">×1.3</span>
              </div>
              <p>Stok terbatas, logat daerah, bonus skor ×1.3!</p>
            </button>
          </div>
        </div>

        <div className="menu-dock-section">
          <div className="menu-section-title">2. Mode Permainan</div>
          <div className="selector-grid-3">
            <button
              type="button"
              className={`select-card compact ${mode === 'story' ? `active ${isHardcore ? 'hc' : ''}` : ''}`}
              onClick={() => {
                sfx.click();
                setMode('story');
              }}
            >
              <div className="select-card-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Flame size={13} /> Story
                </span>
                <span className="pill pill-amber">4 Hari</span>
              </div>
              <p>Jaga harian + timer &amp; 3 SIP.</p>
            </button>

            <button
              type="button"
              className={`select-card compact ${mode === 'endless' ? `active ${isHardcore ? 'hc' : ''}` : ''}`}
              onClick={() => {
                sfx.click();
                setMode('endless');
              }}
            >
              <div className="select-card-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <InfinityIcon size={13} /> Endless
                </span>
                <span className="pill pill-red">Rush</span>
              </div>
              <p>{ALL_CASES.length} kasus acak kejar combo.</p>
            </button>

            <button
              type="button"
              className={`select-card compact ${mode === 'practice' ? `active ${isHardcore ? 'hc' : ''}` : ''}`}
              onClick={() => {
                sfx.click();
                setMode('practice');
              }}
            >
              <div className="select-card-head">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <BookOpen size={13} /> Latihan
                </span>
                <span className="pill pill-teal">Santai</span>
              </div>
              <p>Tanpa timer &amp; bebas kategori.</p>
            </button>
          </div>

          {mode === 'story' && (
            <div className="practice-filter-row" style={{ marginTop: 7 }}>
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
              {activeDayInfo && (
                <span className="menu-day-desc">{activeDayInfo.title}</span>
              )}
            </div>
          )}

          {mode === 'practice' && (
            <div className="practice-filter-row" style={{ marginTop: 7 }}>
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

        <div className="start-bar menu-dock-footer">
          <div className="menu-best-pill">
            <Trophy size={13} color="#b45309" />
            <span>Best Endless: <strong>{bestScore}</strong></span>
          </div>

          <button
            type="button"
            className={`btn-primary ${isHardcore ? 'hardcore' : ''}`}
            onClick={onStart}
          >
            <Play size={15} fill="currentColor" />
            MULAI JAGA {isHardcore ? 'TERPENCIL' : 'KLINIK'}
          </button>
        </div>
      </div>
    </div>
  );
}
