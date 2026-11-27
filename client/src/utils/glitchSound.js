/**
 * glitchSound.js
 * Synthetic Star Wars–style hyperspace glitch sound engine.
 * Uses the Web Audio API — no external files needed.
 *
 * Layers:
 *  1. White-noise burst (static crackle)
 *  2. Descending sawtooth sweep (R2-D2 power-up chirp)
 *  3. Sub-bass thud (hyperdrive ignition kick)
 *  4. Repeating random glitch ticks (data corruption effect)
 */

let _ctx = null;

function getCtx() {
  if (!_ctx) {
    _ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  // Resume in case browser suspended it
  if (_ctx.state === 'suspended') _ctx.resume();
  return _ctx;
}

/** White-noise static burst */
function playNoiseBurst(ctx, startTime, duration = 0.18, gain = 0.18) {
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1);
  }

  const src = ctx.createBufferSource();
  src.buffer = buffer;

  // Band-pass filter to give it a "digital" crunch texture
  const bpf = ctx.createBiquadFilter();
  bpf.type = 'bandpass';
  bpf.frequency.value = 3200;
  bpf.Q.value = 0.8;

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0, startTime);
  gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  src.connect(bpf);
  bpf.connect(gainNode);
  gainNode.connect(ctx.destination);
  src.start(startTime);
  src.stop(startTime + duration);
}

/** R2-D2-style descending chirp sweep */
function playChirpSweep(ctx, startTime) {
  const osc = ctx.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(1800, startTime);
  osc.frequency.exponentialRampToValueAtTime(220, startTime + 0.55);

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.22, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);

  // Slight ring modulation for that robotic warble
  const modOsc = ctx.createOscillator();
  modOsc.type = 'sine';
  modOsc.frequency.setValueAtTime(60, startTime);
  modOsc.frequency.linearRampToValueAtTime(10, startTime + 0.55);

  const modGain = ctx.createGain();
  modGain.gain.value = 80;

  modOsc.connect(modGain);
  modGain.connect(osc.frequency);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + 0.65);
  modOsc.start(startTime);
  modOsc.stop(startTime + 0.65);
}

/** Sub-bass hyperdrive ignition thud */
function playSubBassThud(ctx, startTime) {
  const osc = ctx.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(90, startTime);
  osc.frequency.exponentialRampToValueAtTime(28, startTime + 0.4);

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.6, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.42);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + 0.5);
}

/** High-pitched glitch tick */
function playGlitchTick(ctx, startTime, freq = 1200) {
  const osc = ctx.createOscillator();
  osc.type = 'square';
  osc.frequency.value = freq;

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.08, startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + 0.05);
}

import { audioManager } from './audio';

/**
 * Play the full glitch sequence.
 * Call this when the loading animation starts.
 */
export function playGlitchSequence() {
  if (audioManager.isMuted()) return;
  try {
    const ctx = getCtx();
    const now = ctx.currentTime;

    // 0.00s — sub-bass ignition kick
    playSubBassThud(ctx, now);

    // 0.00s — opening noise burst
    playNoiseBurst(ctx, now, 0.12, 0.2);

    // 0.05s — R2-D2 chirp sweep begins
    playChirpSweep(ctx, now + 0.05);

    // Rapid glitch ticks scattered through the sequence
    const tickFreqs = [900, 1400, 600, 1800, 1100, 750, 2000, 500];
    tickFreqs.forEach((freq, i) => {
      const offset = 0.08 + i * 0.072 + (Math.random() * 0.03);
      playGlitchTick(ctx, now + offset, freq);
    });

    // 0.70s — second smaller noise burst (data corruption glitch)
    playNoiseBurst(ctx, now + 0.70, 0.09, 0.12);

    // 0.78s — ascending resolution chirp (system ready ping)
    const resolveOsc = ctx.createOscillator();
    resolveOsc.type = 'triangle';
    resolveOsc.frequency.setValueAtTime(300, now + 0.78);
    resolveOsc.frequency.exponentialRampToValueAtTime(1200, now + 1.05);
    const resolveGain = ctx.createGain();
    resolveGain.gain.setValueAtTime(0.15, now + 0.78);
    resolveGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    resolveOsc.connect(resolveGain);
    resolveGain.connect(ctx.destination);
    resolveOsc.start(now + 0.78);
    resolveOsc.stop(now + 1.15);

  } catch (err) {
    // Silently fail — audio is non-critical
    console.warn('[GlitchSound] Web Audio unavailable:', err.message);
  }
}

/**
 * Short single-tick glitch — for button hovers / micro-interactions.
 */
export function playMicroGlitch() {
  try {
    const ctx = getCtx();
    const now = ctx.currentTime;
    playGlitchTick(ctx, now, 900 + Math.random() * 600);
    playNoiseBurst(ctx, now, 0.04, 0.08);
  } catch (_) {}
}
