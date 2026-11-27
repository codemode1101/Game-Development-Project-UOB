// Web Audio API Synthesizer for Arcade Audio Feedback & Looping Ocean Melody BGM
let audioCtx = null;
let isMuted = typeof window !== 'undefined' && localStorage.getItem('fish_hunter_muted') === 'true';
let bgmTimer = null;
let bgmStep = 0;
let isBgmPlaying = false;
let customAudioEl = null;
let customTrackInfo = null;

const getAudioContext = () => {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
};

// Whimsical underwater marimba/harp melody (C Major 7 -> A Minor 7 -> F Major 7 -> G6)
const MELODY_NOTES = [
  523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 523.25, 392.00, // Cmaj7 arpeggio
  440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 440.00, 329.63, // Am7 arpeggio
  349.23, 440.00, 523.25, 659.25, 523.25, 440.00, 349.23, 261.63, // Fmaj7 arpeggio
  392.00, 493.88, 587.33, 659.25, 587.33, 493.88, 392.00, 293.66, // G6 arpeggio
];

const BASS_NOTES = [
  130.81, null, null, null, null, null, null, null, // C3
  110.00, null, null, null, null, null, null, null, // A2
  87.31,  null, null, null, null, null, null, null, // F2
  98.00,  null, null, null, null, null, null, null, // G2
];

function playMelodyNote(ctx, freq, volume = 0.045, duration = 0.65, type = 'sine') {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function tickBgm() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state === 'suspended') return;

  const idx = bgmStep % MELODY_NOTES.length;
  const melodyFreq = MELODY_NOTES[idx];
  const bassFreq = BASS_NOTES[idx];

  if (melodyFreq) {
    // Soft marimba-like double harmonic
    playMelodyNote(ctx, melodyFreq, 0.04, 0.62, 'sine');
    playMelodyNote(ctx, melodyFreq * 2, 0.01, 0.32, 'triangle');
  }

  if (bassFreq) {
    // Warm deep ocean pad pulse
    playMelodyNote(ctx, bassFreq, 0.035, 2.2, 'sine');
  }

  bgmStep = (bgmStep + 1) % MELODY_NOTES.length;
}

// Auto-start BGM on first user interaction if not muted
if (typeof window !== 'undefined') {
  const unlockAndStart = () => {
    const ctx = getAudioContext();
    if (ctx && !isMuted && !isBgmPlaying) {
      audioManager.startBgm();
    }
    window.removeEventListener('pointerdown', unlockAndStart);
    window.removeEventListener('keydown', unlockAndStart);
  };
  window.addEventListener('pointerdown', unlockAndStart, { once: true });
  window.addEventListener('keydown', unlockAndStart, { once: true });
}

export const audioManager = {
  isMuted: () => isMuted,
  isBgmPlaying: () => isBgmPlaying && !isMuted,
  getCustomTrack: () => customTrackInfo,

  setCustomTrack: (track) => {
    // Stop current playback cleanly
    const wasPlaying = isBgmPlaying;
    audioManager.stopBgm();
    if (customAudioEl) {
      customAudioEl.pause();
      customAudioEl.src = '';
      customAudioEl = null;
    }

    if (track && track.dataUrl) {
      customTrackInfo = { _id: track._id, title: track.title };
      if (typeof Audio !== 'undefined') {
        customAudioEl = new Audio(track.dataUrl);
        customAudioEl.loop = true;
        customAudioEl.volume = 0.38;
      }
    } else {
      customTrackInfo = null;
    }

    if (!isMuted && wasPlaying) {
      audioManager.startBgm();
    }
  },

  startBgm: () => {
    if (isMuted || isBgmPlaying) return;
    isBgmPlaying = true;
    if (customAudioEl) {
      customAudioEl.play().catch(() => {
        isBgmPlaying = false;
      });
      return;
    }
    getAudioContext();
    tickBgm();
    bgmTimer = setInterval(tickBgm, 360); // Gentle 166 BPM eighth-note ocean flow
  },

  stopBgm: () => {
    isBgmPlaying = false;
    if (customAudioEl) {
      customAudioEl.pause();
    }
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  },

  toggleMute: () => {
    isMuted = !isMuted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('fish_hunter_muted', String(isMuted));
    }
    if (isMuted) {
      audioManager.stopBgm();
    } else {
      audioManager.startBgm();
    }
    return isMuted;
  },

  playBubble: () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      // Ignore audio context errors on restricted autoplay
    }
  },

  playCorrect: () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      // Dual harmonic chime
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);

        gain.gain.setValueAtTime(0.15, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.25);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.25);
      });
    } catch (e) {}
  },

  playWrong: () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.2);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch (e) {}
  },

  playUrgent: () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {}
  },
};
