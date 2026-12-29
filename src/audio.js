// Lightweight procedural audio (no external files) — wind ambience + western gunplay.

let ctx = null;
let master = null;
let noiseBuf = null;
let windStarted = false;
let muted = false;
let volume = 0.85;

function ensure() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try {
    ctx = new AC();
  } catch {
    return null;
  }
  master = ctx.createGain();
  master.gain.value = muted ? 0 : volume;
  master.connect(ctx.destination);

  const len = Math.floor(ctx.sampleRate * 2.2);
  noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = noiseBuf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = last * 0.72 + white * 0.28;
    data[i] = white * 0.65 + last * 0.6;
  }
  return ctx;
}

function noiseSource(offset = 0) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  src.loopStart = 0;
  src.loopEnd = noiseBuf.duration;
  return src;
}

function envGain(peak, attack, decay, t0) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
  return g;
}

function tone(type, f0, f1, dur, peak, t0, dest = master) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f0, t0);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
  const g = envGain(peak, 0.005, dur, t0);
  o.connect(g); g.connect(dest);
  o.start(t0); o.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, peak, filterType, f0, f1, q, t0, dest = master) {
  const src = noiseSource();
  const f = ctx.createBiquadFilter();
  f.type = filterType;
  f.frequency.setValueAtTime(f0, t0);
  if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t0 + dur);
  f.Q.value = q;
  const g = envGain(peak, 0.004, dur, t0);
  src.connect(f); f.connect(g); g.connect(dest);
  src.start(t0); src.stop(t0 + dur + 0.08);
}

function startAmbient() {
  if (windStarted || !ensure()) return;
  windStarted = true;
  const t = ctx.currentTime;
  // low desert wind
  const w = noiseSource();
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass'; lp.frequency.value = 340; lp.Q.value = 0.6;
  const wg = ctx.createGain(); wg.gain.value = 0.085;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.11;
  const lfoG = ctx.createGain(); lfoG.gain.value = 0.035;
  lfo.connect(lfoG); lfoG.connect(wg.gain);
  w.connect(lp); lp.connect(wg); wg.connect(master);
  w.start(t); lfo.start(t);
  // dry leaves / sand hiss
  const h = noiseSource();
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = 0.5;
  const hg = ctx.createGain(); hg.gain.value = 0.012;
  h.connect(bp); bp.connect(hg); hg.connect(master);
  h.start(t);
}

const audio = {
  ensure,
  startAmbient,
  get muted() { return muted; },
  setMuted(m) {
    muted = !!m;
    if (master) master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.04);
    try { localStorage.setItem('sv_muted', muted ? '1' : '0'); } catch {}
  },
  loadPrefs() {
    try { muted = localStorage.getItem('sv_muted') === '1'; } catch { muted = false; }
    if (master) master.gain.value = muted ? 0 : volume;
  },
  toggle() { ensure(); this.setMuted(!muted); return muted; },

  ui() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    tone('triangle', 620, 830, 0.06, 0.09, t);
  },
  shot() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    // crack
    noiseBurst(0.075, 0.9, 'bandpass', 2400, 900, 0.8, t);
    // body
    noiseBurst(0.24, 0.75, 'lowpass', 2600, 260, 0.6, t + 0.005);
    // thump
    tone('triangle', 170, 42, 0.2, 0.85, t);
    tone('sawtooth', 110, 36, 0.12, 0.35, t);
    // tail echo off the facades
    noiseBurst(0.5, 0.13, 'bandpass', 700, 240, 0.7, t + 0.09);
    noiseBurst(0.6, 0.06, 'bandpass', 420, 180, 0.7, t + 0.27);
  },
  enemyShot(vol = 1) {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    const v = Math.max(0.08, Math.min(1, vol));
    noiseBurst(0.09, 0.55 * v, 'bandpass', 1700, 650, 0.8, t);
    noiseBurst(0.32, 0.42 * v, 'lowpass', 1800, 200, 0.6, t + 0.01);
    tone('triangle', 140, 45, 0.18, 0.4 * v, t);
    noiseBurst(0.55, 0.09 * v, 'bandpass', 520, 190, 0.7, t + 0.15);
  },
  hit(crit = false) {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    if (crit) {
      tone('square', 1500, 1900, 0.045, 0.12, t);
      tone('square', 1000, 1400, 0.05, 0.09, t + 0.055);
    } else tone('square', 980, 1300, 0.055, 0.1, t);
  },
  hurt() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    tone('sawtooth', 130, 55, 0.22, 0.4, t);
    noiseBurst(0.18, 0.32, 'lowpass', 700, 150, 0.6, t);
  },
  empty() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    noiseBurst(0.03, 0.22, 'bandpass', 3200, 2600, 2.5, t);
  },
  reload() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    noiseBurst(0.035, 0.3, 'bandpass', 2500, 1800, 2.2, t);
    noiseBurst(0.04, 0.26, 'bandpass', 1800, 1300, 2.0, t + 0.22);
    noiseBurst(0.04, 0.3, 'bandpass', 3000, 2200, 2.4, t + 0.9);
    tone('triangle', 420, 300, 0.05, 0.06, t + 0.45);
    noiseBurst(0.05, 0.24, 'bandpass', 2200, 1500, 2.0, t + 1.08);
  },
  coin() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    tone('sine', 1318, 1318, 0.12, 0.12, t);
    tone('sine', 1760, 1760, 0.2, 0.11, t + 0.07);
    tone('triangle', 2637, 2637, 0.22, 0.05, t + 0.12);
  },
  interact() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, 0.22, 0.11, t + i * 0.085));
  },
  victory() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    // dusty saloon-piano-ish fanfare in D minor pentatonic
    const notes = [
      [293.7, 0.0, 0.32], [349.2, 0.2, 0.3], [440, 0.4, 0.32], [587.3, 0.62, 0.45],
      [523.3, 0.95, 0.28], [440, 1.15, 0.3], [392, 1.38, 0.35], [293.7, 1.72, 0.9],
      [440, 1.72, 0.9], [587.3, 1.72, 0.9],
    ];
    for (const [f, dt, dur] of notes) {
      tone('triangle', f, f, dur, 0.13, t + dt);
      tone('sine', f * 2, f * 2, dur * 0.6, 0.035, t + dt);
    }
  },
  fanfareMinor() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    [196, 233, 262, 311].forEach((f, i) => tone('triangle', f, f, 0.5, 0.08, t + i * 0.18));
  },
  defeat() {
    if (!ensure() || muted) return;
    const t = ctx.currentTime;
    [330, 294, 247, 196].forEach((f, i) => tone('triangle', f, f, 0.55, 0.11, t + i * 0.24));
    tone('sine', 98, 82, 1.4, 0.12, t);
  },
};

export default audio;
