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

  const handleSelectMode = (nextMode) => {
    sfx.click();
    setMode(nextMode);
  };

  return (
    <div className="menu-screen menu-hero-screen">
      {/* Fullscreen Illustrated Waiting Room Backdrop */}
      <img
        src={`${import.meta.env.BASE_URL}assets/main_menu_bg.jpg`}
        alt="Dokter Umum Simulator — Ruang Tunggu Klinik"
        className="menu-hero-bg"
        draggable="false"
      />

      {/* Subtle Atmospheric Sunbeams & Floating Dust Motes on Menu */}
      <div className="room-ambience-layer from-right menu-ambience" aria-hidden="true">
        <div className="sunray ray-1" />
        <div className="sunray ray-2" />
        <div className="dust-field">
          {Array.from({ length: 12 }, (_, i) => (
            <span
              key={i}
              className="dust-mote"
              style={{
                left: `${24 + ((i * 21) % 58)}%`,
                top: `${16 + ((i * 15) % 62)}%`,
                width: `${2.5 + (i % 3) * 1.2}px`,
                height: `${2.5 + (i % 3) * 1.2}px`,
                animationDelay: `${-(i * 0.9)}s`,
                animationDuration: `${7 + (i % 4) * 2.2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Clean Indie Game Title Menu Rail (Left-Bottom, zero form clutter!) */}
      <div className={`indie-menu-rail ${isHardcore ? 'theme-hardcore' : ''}`}>
        {/* Facility Toggle Switch */}
        <div className="indie-facility-switch" role="group" aria-label="Lokasi Praktek">
          <button
            type="button"
            className={`indie-loc-btn ${!isHardcore ? 'active' : ''}`}
            onClick={() => {
              sfx.click();
              setFacility('normal');
            }}
          >
            <Stethoscope size={13} />
            <span>Klinik Pratama</span>
          </button>
          <button
            type="button"
            className={`indie-loc-btn hc ${isHardcore ? 'active' : ''}`}
            onClick={() => {
              sfx.click();
              setFacility('hardcore');
            }}
          >
            <ShieldAlert size={13} />
            <span>Terpencil ×1.3</span>
          </button>
        </div>

        {/* Classic Vertical Indie Arcade Mode Buttons */}
        <nav className="indie-mode-stack" aria-label="Pilih Mode">
          <button
            type="button"
            className={`indie-menu-item ${mode === 'story' ? 'active' : ''}`}
            onClick={() => handleSelectMode('story')}
          >
            <span className="indie-cursor">▸</span>
            <Flame size={15} />
            <span className="indie-item-label">STORY SHIFT</span>
            <span className="indie-item-tag">HARI {selectedDay}/4</span>
          </button>

          <button
            type="button"
            className={`indie-menu-item ${mode === 'endless' ? 'active' : ''}`}
            onClick={() => handleSelectMode('endless')}
          >
            <span className="indie-cursor">▸</span>
            <InfinityIcon size={15} />
            <span className="indie-item-label">ENDLESS RUSH</span>
            <span className="indie-item-tag">{ALL_CASES.length} KASUS</span>
          </button>

          <button
            type="button"
            className={`indie-menu-item ${mode === 'practice' ? 'active' : ''}`}
            onClick={() => handleSelectMode('practice')}
          >
            <span className="indie-cursor">▸</span>
            <BookOpen size={15} />
            <span className="indie-item-label">MODE LATIHAN</span>
            <span className="indie-item-tag">SANTAI</span>
          </button>
        </nav>

        {/* Contextual Sub-Bar (Only shows Day picker or Category picker when relevant) */}
        {mode === 'story' && (
          <div className="indie-sub-strip">
            <div className="indie-day-row">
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
                  H{d.day}
                </button>
              ))}
            </div>
            {activeDayInfo && <div className="indie-sub-caption">{activeDayInfo.title}</div>}
          </div>
        )}

        {mode === 'practice' && (
          <div className="indie-sub-strip">
            <div className="indie-day-row">
              <button
                type="button"
                className={`chip-btn ${practiceCategory === 'all' ? 'active' : ''}`}
                onClick={() => {
                  sfx.click();
                  setPracticeCategory('all');
                }}
              >
                Semua
              </button>
              {Object.values(CASE_CATEGORIES).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip-btn ${practiceCategory === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    sfx.click();
                    setPracticeCategory(cat.id);
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Primary Play CTA + Best Score */}
        <div className="indie-start-row">
          <button
            type="button"
            className={`btn-primary indie-play-btn ${isHardcore ? 'hardcore' : ''}`}
            onClick={onStart}
          >
            <Play size={16} fill="currentColor" />
            <span>BUKA PRAKTIK</span>
          </button>
          <div className="menu-best-pill" title="Skor Terbaik Endless Rush">
            <Trophy size={13} color="#b45309" />
            <strong>{bestScore}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
