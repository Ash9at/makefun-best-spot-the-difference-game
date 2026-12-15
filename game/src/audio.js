// Tiny WebAudio synth: find chime, mistake thud, clear fanfare. No assets.
let ctx = null;
function ac() { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } } return ctx; }
function tone(freq, t0, dur, type = 'sine', gain = 0.08) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, c.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t0 + dur);
  o.connect(g).connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur);
}
export function sfxFind(streak) { tone(660 + streak * 40, 0, 0.12); tone(990 + streak * 40, 0.07, 0.16); }
export function sfxMiss() { tone(140, 0, 0.18, 'sawtooth', 0.05); }
export function sfxClear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.09, 0.22)); }
export function sfxHint() { tone(880, 0, 0.1, 'triangle'); tone(1174, 0.08, 0.12, 'triangle'); }
