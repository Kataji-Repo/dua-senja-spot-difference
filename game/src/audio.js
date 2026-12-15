// Tiny WebAudio synth: no audio files, every sound is made here.
// Finds chime higher as the combo grows; mistakes thud low.

let ctx = null;
let enabled = true;

export function setSound(on) {
  enabled = on;
}

export function soundOn() {
  return enabled;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type, gainPeak) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + start);
  gain.gain.setValueAtTime(0.0001, ac.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, ac.currentTime + start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + length + 0.05);
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export function playFind(combo) {
  const step = PENTATONIC[Math.min(combo, PENTATONIC.length - 1)];
  tone(step, 0, 0.32, 'sine', 0.22);
  tone(step * 2, 0.02, 0.2, 'triangle', 0.08);
  tone(step * 1.5, 0.09, 0.28, 'sine', 0.12);
}

export function playMiss() {
  tone(146.83, 0, 0.22, 'triangle', 0.18);
  tone(110, 0.05, 0.26, 'sine', 0.16);
}

export function playHint() {
  tone(880, 0, 0.16, 'sine', 0.12);
  tone(1318.51, 0.12, 0.24, 'sine', 0.12);
}

export function playSceneClear() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.4, 'triangle', 0.18));
}

export function playTimeUp() {
  [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.16, 0.42, 'triangle', 0.16));
}

export function playTick() {
  tone(1567.98, 0, 0.06, 'square', 0.045);
}
