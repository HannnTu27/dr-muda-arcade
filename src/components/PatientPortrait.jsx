import React, { useEffect, useRef, useState } from 'react';

// True grid-based (80x80) Anime-Style Pixel Art Character Sprite Renderer
// Expressive anime proportions, vivid cel-shaded palettes, crisp pixel outlines,
// directional window rim lighting, periodic pixel blinking, and all clinical traits.
// Automatically uses /assets/patients/<id>.png if a custom sprite exists.

function drawAnimePixelCharacter(ctx, patient, isHardcore, isBlinking) {
  const { id = 'p', sex, age = 25, expression = 'calm', traits = [] } = patient;
  const has = (t) => traits.includes(t);

  const isChild = has('child') || age < 12;
  const isElderly = has('elderly') || age >= 55;
  const isHijab = has('hijab');
  const isPeci = has('peci');
  const isPale = has('pale');
  const isFever = expression === 'fever';
  const isFemale = sex === 'P';

  ctx.clearRect(0, 0, 80, 80);

  const px = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // Vivid anime-pixel palette with crisp plum-charcoal outlines
  const OUT = '#231b26';
  const skinHi = isPale ? '#fff2e2' : '#ffe3c4';
  const skin = isPale ? '#eed9c4' : isFever ? '#f2baa4' : '#e8b991';
  const skinSh = isPale ? '#cfaea0' : isFever ? '#d4867c' : '#c2856d';

  const shirtPalettes = isHijab
    ? ['#1d8a80', '#126363', '#52c4b4']
    : isChild
    ? ['#f0783c', '#bd4d26', '#ffad78']
    : isElderly
    ? ['#5c748a', '#3b4e63', '#8ca6bd']
    : isFemale
    ? ['#c9446e', '#8f274c', '#f27ca0']
    : ['#3469b0', '#21447a', '#6ea3e8'];
  const [shirt, shirtSh, shirtHi] = shirtPalettes;

  const hair = isElderly ? '#7d838f' : isFemale ? '#2c2233' : '#25212b';
  const hairHi = isElderly ? '#b4bac7' : isFemale ? '#59426b' : '#4a4359';
  const hijab = id.length % 2 === 0 ? '#744da1' : '#1b857b';
  const hijabSh = id.length % 2 === 0 ? '#4d2e73' : '#105957';
  const hijabHi = id.length % 2 === 0 ? '#a178cf' : '#53bfb2';

  const iris = isElderly ? '#4b5563' : isFemale ? '#703558' : '#2f4e78';
  const irisHi = isElderly ? '#9ca3af' : isFemale ? '#c96b9d' : '#6ca3e0';

  // Light comes from LEFT in Normal mode, RIGHT in Hardcore mode
  const lightLeft = !isHardcore;
  const yOff = isChild ? 4 : 0;

  // 1. BACK HAIR (female non-hijab) or HIJAB DRAPE BACK
  if (isHijab) {
    // Rounded pixel hijab hood + flowing drape
    px(22, 11 + yOff, 36, 4, OUT);
    px(19, 15 + yOff, 42, 6, OUT);
    px(17, 21 + yOff, 46, 36, OUT);
    px(15, 57 + yOff, 50, 23, OUT);

    px(23, 12 + yOff, 34, 4, hijab);
    px(20, 16 + yOff, 40, 6, hijab);
    px(18, 22 + yOff, 44, 35, hijab);
    px(16, 57 + yOff, 48, 23, hijab);

    // Directional hijab highlight & shadow
    if (lightLeft) {
      px(20, 16 + yOff, 6, 40, hijabHi);
      px(54, 22 + yOff, 8, 58, hijabSh);
    } else {
      px(54, 16 + yOff, 6, 40, hijabHi);
      px(18, 22 + yOff, 8, 58, hijabSh);
    }
  } else if (isFemale) {
    // Flowing anime back hair
    px(19, 20 + yOff, 42, 40, OUT);
    px(20, 21 + yOff, 40, 38, hair);
    px(22, 24 + yOff, 4, 28, hairHi);
  }

  // 2. SHOULDERS & TORSO (crisp pixel cel-shading)
  const shW = isChild ? 44 : 54;
  const shX = Math.floor((80 - shW) / 2);
  const shY = 55 + yOff;

  px(shX + 4, shY - 2, shW - 8, 3, OUT);
  px(shX + 1, shY + 1, shW - 2, 4, OUT);
  px(shX, shY + 5, shW, 80 - (shY + 5), OUT);

  px(shX + 5, shY - 1, shW - 10, 3, shirt);
  px(shX + 2, shY + 2, shW - 4, 4, shirt);
  px(shX + 1, shY + 6, shW - 2, 80 - (shY + 6), shirt);

  // Directional cel highlight & shadow on shoulders
  if (lightLeft) {
    px(shX + 2, shY + 2, 6, 22, shirtHi);
    px(shX + shW - 10, shY + 2, 9, 24, shirtSh);
  } else {
    px(shX + shW - 8, shY + 2, 6, 22, shirtHi);
    px(shX + 1, shY + 2, 9, 24, shirtSh);
  }

  // White shirt collar + button placket
  px(32, shY - 1, 16, 4, '#fff8ed');
  px(34, shY + 3, 12, 4, '#fff8ed');
  px(36, shY + 7, 8, 3, '#fff8ed');
  px(39, shY + 10, 2, 16, shirtSh);
  px(39, shY + 13, 2, 2, '#fff8ed');
  px(39, shY + 19, 2, 2, '#fff8ed');

  // 3. NECK + CHIN CAST SHADOW
  px(34, 48 + yOff, 12, 10, OUT);
  px(35, 49 + yOff, 10, 8, skin);
  px(35, 49 + yOff, 10, 4, skinSh);

  // 4. EARS (if not wearing hijab)
  const faceW = has('swollen_face') ? 34 : 30;
  const fx = Math.floor((80 - faceW) / 2);
  const fy = 18 + yOff;
  if (!isHijab) {
    px(fx - 3, fy + 14, 4, 8, OUT);
    px(fx - 2, fy + 15, 3, 6, lightLeft ? skin : skinSh);
    px(fx + faceW - 1, fy + 14, 4, 8, OUT);
    px(fx + faceW - 1, fy + 15, 3, 6, lightLeft ? skinSh : skin);
  }

  // 5. ANIME TAPERED HEAD / FACE
  px(fx + 3, fy - 1, faceW - 6, 3, OUT);
  px(fx, fy + 2, faceW, 22, OUT);
  px(fx + 2, fy + 24, faceW - 4, 5, OUT);
  px(fx + 5, fy + 29, faceW - 10, 4, OUT);
  px(fx + 9, fy + 33, faceW - 18, 2, OUT);

  px(fx + 4, fy, faceW - 8, 3, skin);
  px(fx + 1, fy + 3, faceW - 2, 21, skin);
  px(fx + 3, fy + 24, faceW - 6, 5, skin);
  px(fx + 6, fy + 29, faceW - 12, 3, skin);
  px(fx + 10, fy + 32, faceW - 20, 2, skin);

  // Directional face cel highlight & shadow side
  if (lightLeft) {
    px(fx + 1, fy + 6, 3, 17, skinHi);
    px(fx + faceW - 5, fy + 5, 4, 19, skinSh);
    px(fx + faceW - 8, fy + 24, 5, 4, skinSh);
  } else {
    px(fx + faceW - 4, fy + 6, 3, 17, skinHi);
    px(fx + 1, fy + 5, 4, 19, skinSh);
    px(fx + 3, fy + 24, 5, 4, skinSh);
  }

  // 6. HAIR BANGS / HIJAB FRONT / PECI
  if (!isHijab) {
    // Top volume
    px(fx + 2, fy - 6, faceW - 4, 6, OUT);
    px(fx - 1, fy - 3, faceW + 2, 13, OUT);
    px(fx + 3, fy - 5, faceW - 6, 5, hair);
    px(fx, fy - 2, faceW, 11, hair);
    // Layered spiky anime bangs
    px(fx + 2, fy + 8, 5, 6, hair);
    px(fx + 8, fy + 8, 6, 4, hair);
    px(fx + 16, fy + 8, 5, 7, hair);
    px(fx + 23, fy + 8, 5, 5, hair);
    // Crisp anime hair specular highlight band
    px(fx + 5, fy - 1, 7, 2, hairHi);
    px(fx + 15, fy - 2, 8, 2, hairHi);
    px(fx + 6, fy + 1, 3, 1, '#ffffff');
  } else {
    // Hijab front wrap framing face
    px(fx + 2, fy - 3, faceW - 4, 5, hijab);
    px(fx - 1, fy + 1, 4, 24, hijab);
    px(fx + faceW - 3, fy + 1, 4, 24, hijab);
    px(fx + 3, fy + 29, faceW - 6, 5, hijabSh);
    px(fx + 4, fy - 2, 10, 2, hijabHi);
  }

  if (isPeci) {
    px(fx + 2, fy - 11, faceW - 4, 9, OUT);
    px(fx + 3, fy - 10, faceW - 6, 7, '#1c1a21');
    px(fx + 5, fy - 9, 8, 2, '#3c3847');
  }

  // 7. BLUSH / FEVER CHEEKS & CLINICAL TRAITS ON SKIN
  if (isFever || expression === 'pain') {
    px(fx + 3, fy + 21, 5, 2, '#f07178');
    px(fx + faceW - 8, fy + 21, 5, 2, '#f07178');
  } else {
    px(fx + 4, fy + 22, 4, 1, '#f29ea6');
    px(fx + faceW - 8, fy + 22, 4, 1, '#f29ea6');
  }

  if (has('bruised')) {
    px(fx + faceW - 10, fy + 19, 7, 5, '#6b3fa0');
    px(fx + faceW - 9, fy + 20, 4, 3, '#4c2678');
  }
  if (has('rash')) {
    for (const [rx, ry] of [[fx + 4, fy + 22], [fx + 7, fy + 25], [fx + faceW - 7, fy + 21], [fx + faceW - 5, fy + 25], [30, 62 + yOff], [46, 65 + yOff]]) {
      px(rx, ry, 2, 2, '#e11d48');
    }
  }
  if (has('burn')) {
    px(30, 60 + yOff, 14, 10, '#dc2626');
    px(33, 62 + yOff, 4, 3, '#fed7aa');
    px(39, 65 + yOff, 3, 3, '#fed7aa');
  }
  if (has('bandage')) {
    px(22, 60 + yOff, 14, 6, '#fffdf7');
    px(27, 62 + yOff, 4, 2, '#dc2626');
  }
  if (has('blood')) {
    px(26, 65 + yOff, 2, 9, '#b91c1c');
    px(fx + faceW - 6, fy + 24, 2, 3, '#b91c1c');
  }
  if (has('sweat')) {
    px(fx + 2, fy + 9, 2, 4, '#38bdf8');
    px(fx + 2, fy + 10, 1, 2, '#e0f2fe');
    px(fx + faceW - 4, fy + 7, 2, 4, '#38bdf8');
  }

  // 8. EXPRESSIVE ANIME PIXEL EYES & BROWS
  const ey = fy + 15;
  const lx = 31;
  const rx = 43;

  // Eyebrows
  if (expression === 'pain' || expression === 'fever') {
    px(lx, ey - 4, 4, 1, OUT);
    px(lx + 3, ey - 3, 3, 1, OUT);
    px(rx + 2, ey - 4, 4, 1, OUT);
    px(rx, ey - 3, 3, 1, OUT);
  } else if (expression === 'anxious' || expression === 'weak' || expression === 'dizzy') {
    px(lx, ey - 3, 3, 1, OUT);
    px(lx + 2, ey - 4, 4, 1, OUT);
    px(rx + 3, ey - 3, 3, 1, OUT);
    px(rx, ey - 4, 4, 1, OUT);
  } else {
    px(lx, ey - 4, 6, 1, OUT);
    px(rx, ey - 4, 6, 1, OUT);
  }

  // Eyes (with real pixel blink!)
  if (isBlinking || expression === 'weak' || expression === 'fever') {
    px(lx, ey + 2, 6, 2, OUT);
    px(rx, ey + 2, 6, 2, OUT);
  } else if (expression === 'dizzy') {
    // Pixel spiral/X dizzy eyes
    px(lx + 1, ey, 4, 1, OUT); px(lx + 1, ey + 3, 4, 1, OUT); px(lx + 2, ey + 1, 2, 2, OUT);
    px(rx + 1, ey, 4, 1, OUT); px(rx + 1, ey + 3, 4, 1, OUT); px(rx + 2, ey + 1, 2, 2, OUT);
  } else {
    const lWhite = has('red_eye') ? '#fecaca' : '#ffffff';
    // Left anime eye (6x6 expressive pixel eye)
    px(lx - 1, ey - 1, 8, 2, OUT); // thick anime upper lash
    px(lx, ey + 1, 6, 5, lWhite);
    px(lx + 1, ey + 1, 4, 5, has('red_eye') ? '#9f1239' : iris);
    px(lx + 2, ey + 2, 2, 3, '#17111c');
    px(lx + 1, ey + 1, 2, 2, '#ffffff'); // main catchlight
    px(lx + 4, ey + 4, 1, 1, irisHi);

    // Right anime eye
    px(rx - 1, ey - 1, 8, 2, OUT);
    px(rx, ey + 1, 6, 5, '#ffffff');
    px(rx + 1, ey + 1, 4, 5, iris);
    px(rx + 2, ey + 2, 2, 3, '#17111c');
    px(rx + 1, ey + 1, 2, 2, '#ffffff');
    px(rx + 4, ey + 4, 1, 1, irisHi);
  }

  // Glasses (pixel frames)
  if (has('glasses')) {
    ctx.strokeStyle = OUT;
    ctx.lineWidth = 1;
    ctx.strokeRect(lx - 2.5, ey - 2.5, 10, 9);
    ctx.strokeRect(rx - 1.5, ey - 2.5, 10, 9);
    px(lx + 8, ey + 1, 4, 1, OUT);
  }

  // Subtle pixel nose dot
  px(39, fy + 22, 2, 1, skinSh);

  // 9. MOUTH OR SURGICAL MASK
  if (has('mask')) {
    px(fx + 2, fy + 21, faceW - 4, 12, OUT);
    px(fx + 3, fy + 22, faceW - 6, 10, '#e0f2fe');
    px(fx + 4, fy + 25, faceW - 8, 1, '#93c5fd');
    px(fx + 4, fy + 28, faceW - 8, 1, '#93c5fd');
    px(fx - 1, fy + 21, 3, 1, '#bae6fd');
    px(fx + faceW - 2, fy + 21, 3, 1, '#bae6fd');
  } else if (has('droopy_mouth')) {
    px(36, fy + 26, 4, 1, '#7c3340');
    px(40, fy + 27, 4, 2, '#7c3340');
  } else if (expression === 'pain') {
    px(35, fy + 25, 10, 4, OUT);
    px(36, fy + 26, 8, 2, '#ffffff');
  } else if (expression === 'cough') {
    px(37, fy + 25, 6, 5, OUT);
    px(38, fy + 26, 4, 3, '#882d3c');
    // Pixel cough puffs
    px(fx + faceW + 2, fy + 24, 4, 1, '#5fa897');
    px(fx + faceW + 3, fy + 27, 5, 1, '#5fa897');
  } else if (expression === 'anxious' || expression === 'weak' || expression === 'fever') {
    px(36, fy + 27, 2, 1, '#7c3340');
    px(38, fy + 26, 4, 1, '#7c3340');
    px(42, fy + 27, 2, 1, '#7c3340');
  } else {
    px(36, fy + 26, 2, 1, '#7c3340');
    px(38, fy + 27, 4, 1, '#7c3340');
    px(42, fy + 26, 2, 1, '#7c3340');
  }

  // Pregnant badge if applicable
  if (has('pregnant')) {
    px(54, 62 + yOff, 22, 8, '#be185d');
    px(55, 63 + yOff, 20, 6, '#fce7f3');
  }
}

// Map clinical case IDs to curated transparent anime pixel-art patient sprites
const SPRITE_FILE_BY_CASE = {
  ispa_viral: 'ispa_viral',
  dbd_grade2: 'fever_chills',
  malaria: 'fever_chills',
  dss_syok_dengue: 'fever_chills',
  tifoid: 'tired_glasses',
  apendisitis: 'tired_glasses',
  tb_paru: 'tired_glasses',
  skabies: 'tired_glasses',
  konjungtivitis_bakterial: 'tired_glasses',
  kll_fraktur_terbuka: 'trauma_injured',
  begal_luka_bacok: 'trauma_injured',
  klitih_luka_sayat: 'trauma_injured',
  hipertensi: 'hipertensi'
};

export function PatientPortrait({ patient, pulse = false, isHardcore = false }) {
  const { id } = patient;
  const canvasRef = useRef(null);
  const spriteKey = id ? SPRITE_FILE_BY_CASE[id] || id : '';
  const customSrc = spriteKey ? `${import.meta.env.BASE_URL}assets/patients/${spriteKey}.png` : '';
  const [hasCustomSprite, setHasCustomSprite] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Auto-detect custom Colab/Nano Banana sprite in public/assets/patients/<id>.png
  useEffect(() => {
    if (!customSrc) {
      setHasCustomSprite(false);
      return;
    }
    let alive = true;
    const img = new Image();
    img.onload = () => {
      if (alive) setHasCustomSprite(true);
    };
    img.onerror = () => {
      if (alive) setHasCustomSprite(false);
    };
    img.src = customSrc;
    return () => {
      alive = false;
    };
  }, [customSrc]);

  // Periodic natural pixel-art eye blink every ~4.2s
  useEffect(() => {
    if (hasCustomSprite) return;
    let blinkTimeout;
    const interval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => setIsBlinking(false), 150);
    }, 4200);
    return () => {
      clearInterval(interval);
      clearTimeout(blinkTimeout);
    };
  }, [hasCustomSprite]);

  useEffect(() => {
    if (hasCustomSprite) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 80;
    canvas.height = 80;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    drawAnimePixelCharacter(ctx, patient, isHardcore, isBlinking);
  }, [patient, isHardcore, isBlinking, hasCustomSprite]);

  if (hasCustomSprite) {
    return (
      <img
        src={customSrc}
        alt={`Ilustrasi pasien ${patient.name}`}
        className={`custom-patient-sprite patient-svg-char ${pulse ? 'is-speaking' : ''}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={`patient-pixel-canvas patient-svg-char ${pulse ? 'is-speaking' : ''}`}
      aria-label={`Sprite pasien ${patient.name}`}
    />
  );
}
