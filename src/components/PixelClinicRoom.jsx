import React from 'react';

export function PixelClinicRoom({ isHardcore = false }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/ruang_periksa_v2.webp`}
      alt="Ruang Periksa Puskesmas"
      className={`pixel-room-canvas custom-art ${isHardcore ? 'hardcore-tint' : ''}`}
      draggable="false"
      aria-hidden="true"
    />
  );
}
