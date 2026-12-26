// Web Audio API procedural clinic SFX + Dual-Track Looping BGM (Menu vs Clinic)
let audioCtx = null;
let muted = false;
let bgmAudio = null;
let bgmWanted = false;
let currentTrack = 'menu';

const BGM_TRACKS = {
  menu: () => `${import.meta.env.BASE_URL}assets/audio/clinic_bgm.mp4`,
  clinic: () => `${import.meta.env.BASE_URL}assets/audio/clinic_office_bgm.mp4`
};

function getBgm(track = currentTrack) {
  if (typeof Audio === 'undefined') return null;
  const targetSrc = (BGM_TRACKS[track] || BGM_TRACKS.menu)();
  if (!bgmAudio) {
    bgmAudio = new Audio(targetSrc);
    bgmAudio.loop = true;
    bgmAudio.volume = 0.28;
    bgmAudio.preload = 'auto';
    bgmAudio.dataset.track = track;
  } else if (bgmAudio.dataset.track !== track) {
    bgmAudio.pause();
    bgmAudio.src = targetSrc;
    bgmAudio.currentTime = 0;
    bgmAudio.dataset.track = track;
  }
  return bgmAudio;
}

export const bgm = {
  start(track) {
    if (track) currentTrack = track;
    bgmWanted = true;
    if (muted) return;
    const el = getBgm(currentTrack);
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {
        // Autoplay blocked until first user gesture
      });
    }
  },
  setTrack(track) {
    if (!BGM_TRACKS[track]) return;
    currentTrack = track;
    const el = getBgm(track);
    if (!el) return;
    if (bgmWanted && !muted) {
      el.play().catch(() => {});
    }
  },
  stop() {
    bgmWanted = false;
    if (bgmAudio && !bgmAudio.paused) {
      bgmAudio.pause();
    }
  }
};

function getCtx() {
  if (muted) return null;
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setMuted(val) {
  muted = Boolean(val);
  if (bgmAudio) {
    if (muted) {
      bgmAudio.pause();
    } else if (bgmWanted) {
      bgmAudio.play().catch(() => {});
    }
  }
}

export function isMuted() {
  return muted;
}

function playTone(freq, duration, type = 'sine', gainVal = 0.12, delay = 0, slideTo = null) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainVal, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playNoiseBurst(duration = 0.08, gainVal = 0.09, filterFreq = 1200, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFreq;
  filter.Q.value = 1.2;

  const gain = ctx.createGain();
  const now = ctx.currentTime + delay;
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
}

export const sfx = {
  click() {
    playTone(540, 0.045, 'square', 0.045);
  },
  tab() {
    playNoiseBurst(0.06, 0.06, 1800);
    playTone(420, 0.04, 'triangle', 0.05);
  },
  paper() {
    playNoiseBurst(0.11, 0.07, 2400);
    playNoiseBurst(0.08, 0.05, 1600, 0.05);
  },
  type() {
    playTone(720 + Math.random() * 140, 0.025, 'square', 0.02);
  },
  patientArrive() {
    // Classic puskesmas desk bell ding-dong
    playTone(784, 0.25, 'triangle', 0.12, 0);
    playTone(659, 0.35, 'triangle', 0.11, 0.18);
  },
  chatReply() {
    playTone(392, 0.06, 'sine', 0.07, 0);
    playTone(523, 0.08, 'sine', 0.07, 0.05);
  },
  examGood() {
    playTone(523, 0.07, 'triangle', 0.09, 0);
    playTone(659, 0.1, 'triangle', 0.09, 0.06);
  },
  examIrrelevant() {
    playTone(220, 0.14, 'sawtooth', 0.05, 0, 160);
  },
  labBeep() {
    playTone(880, 0.06, 'sine', 0.07, 0);
    playTone(1174, 0.08, 'sine', 0.06, 0.07);
  },
  stamp() {
    // Heavy rubber stamp thud
    playTone(125, 0.14, 'triangle', 0.24, 0, 48);
    playNoiseBurst(0.09, 0.16, 650, 0);
  },
  success() {
    playTone(523.25, 0.11, 'square', 0.07, 0);
    playTone(659.25, 0.11, 'square', 0.07, 0.09);
    playTone(783.99, 0.13, 'square', 0.07, 0.18);
    playTone(1046.5, 0.28, 'triangle', 0.1, 0.27);
  },
  partial() {
    playTone(440, 0.13, 'triangle', 0.1, 0);
    playTone(392, 0.22, 'triangle', 0.09, 0.12);
  },
  danger() {
    // Dinkes citation alarm buzzer
    playTone(190, 0.16, 'sawtooth', 0.11, 0, 145);
    playTone(160, 0.26, 'sawtooth', 0.11, 0.17, 110);
    playNoiseBurst(0.22, 0.08, 900, 0.36); // printer strip
  },
  tick() {
    playTone(980, 0.025, 'square', 0.025);
  },
  shiftClear() {
    const notes = [523, 659, 784, 659, 1046];
    notes.forEach((n, i) => playTone(n, 0.16, 'triangle', 0.1, i * 0.11));
  },
  typeSoft() {
    // Cozy retro speech blip for typewriter dialogue
    playTone(340 + Math.random() * 90, 0.028, 'triangle', 0.032);
  },
  patientWalk() {
    // Soft clinic footsteps
    playTone(110, 0.06, 'sine', 0.08, 0, 65);
    playNoiseBurst(0.05, 0.04, 520, 0.01);
    playTone(102, 0.06, 'sine', 0.07, 0.14, 60);
    playNoiseBurst(0.05, 0.035, 480, 0.15);
  },
  washHands() {
    // Crisp water splash + WHO clean chime
    playNoiseBurst(0.16, 0.08, 2800, 0);
    playNoiseBurst(0.14, 0.06, 3400, 0.11);
    playTone(659, 0.09, 'sine', 0.08, 0.2);
    playTone(880, 0.14, 'triangle', 0.08, 0.28);
  },
  stethoscope() {
    // Dual heartbeat "lub-dub"
    playTone(95, 0.09, 'sine', 0.18, 0, 52);
    playTone(78, 0.11, 'sine', 0.15, 0.14, 44);
    playTone(95, 0.09, 'sine', 0.14, 0.42, 52);
    playTone(78, 0.11, 'sine', 0.12, 0.56, 44);
  },
  cuffPump() {
    // Rhythmic tensimeter bulb air-pump puffs
    playNoiseBurst(0.08, 0.09, 1400, 0);
    playNoiseBurst(0.08, 0.09, 1550, 0.14);
    playNoiseBurst(0.1, 0.08, 1700, 0.28);
  },
  penWrite() {
    // Ink scribble on prescription paper + soft confirm chime
    playNoiseBurst(0.07, 0.07, 3000, 0);
    playNoiseBurst(0.06, 0.06, 2600, 0.08);
    playNoiseBurst(0.07, 0.06, 3200, 0.15);
    playTone(587, 0.08, 'triangle', 0.08, 0.22);
    playTone(784, 0.12, 'triangle', 0.08, 0.29);
  },
  drawerSlide() {
    playNoiseBurst(0.12, 0.055, 1100, 0);
    playTone(260, 0.05, 'triangle', 0.04, 0.02, 320);
  },
  locked() {
    // Subtle wooden double-knock
    playTone(170, 0.055, 'triangle', 0.1, 0, 120);
    playTone(150, 0.07, 'triangle', 0.09, 0.08, 105);
  }
};
