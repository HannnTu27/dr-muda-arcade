import React from 'react';
import { ROOM_HOTSPOTS } from '../data/roomHotspots.js';

export function RoomHotspots({
  isHardcore,
  recommendedStage,
  highlightedStage,
  unlockedStages,
  waitingForNextPatient = false,
  liveState = {},
  onSelectHotspot
}) {
  const spots = isHardcore ? ROOM_HOTSPOTS.hardcore : ROOM_HOTSPOTS.normal;
  const { prescribedCount = 0, labCount = 0, hasDx = false } = liveState;

  const getBadge = (id) => {
    if (waitingForNextPatient) return null;
    if (id === 'resep' && prescribedCount > 0) return `${prescribedCount}`;
    if (id === 'lemari' && labCount > 0) return `${labCount}`;
    if (id === 'laptop' && hasDx) return '✓';
    return null;
  };

  return (
    <div className="room-hotspots-layer" aria-label="Objek Interaktif Ruangan">
      {spots.map((spot) => {
        const isDoorReady = waitingForNextPatient && spot.id === 'pintu';
        const isRecommended = isDoorReady || (!waitingForNextPatient && Boolean(spot.stage) && recommendedStage === spot.stage);
        const isHighlighted = isDoorReady || (!waitingForNextPatient && Boolean(spot.stage) && highlightedStage === spot.stage);
        const isUnlocked = !waitingForNextPatient && Boolean(spot.stage) && unlockedStages.includes(spot.stage);
        const badge = getBadge(spot.id);

        return (
          <button
            key={spot.id}
            type="button"
            className={`room-hotspot ${isRecommended ? 'is-recommended' : ''} ${isHighlighted ? 'is-highlighted' : ''} ${isUnlocked ? 'is-visited' : ''}`}
            style={{
              left: `${spot.left}%`,
              top: `${spot.top}%`,
              width: `${spot.width}%`,
              height: `${spot.height}%`
            }}
            onClick={() => onSelectHotspot(spot)}
            aria-label={`${spot.label} — ${spot.hint}`}
          >
            {badge && (
              <span className="prop-status-badge" aria-hidden="true">{badge}</span>
            )}
            {(isRecommended || isHighlighted) && (
              <span className="hotspot-beacon" aria-hidden="true">!</span>
            )}
            <span className="hotspot-tooltip">
              <strong>{spot.label}</strong>
              <small>{isDoorReady ? 'Klik untuk panggil pasien berikutnya!' : spot.hint}</small>
            </span>
          </button>
        );
      })}
    </div>
  );
}
