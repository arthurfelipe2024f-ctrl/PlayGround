import { rand } from './util.js';

/* =====================================================================
   AUDIO — synthesized industrial foley (no external assets)
   ===================================================================== */
export function createAudio() {
  let ctx = null;
  let master = null;
  let comp = null;
  let noiseBuffer = null;
  let reverb = null;
  let reverbGain = null;
  let ambientStarted = false;
  let muted = false;
  let volume = 0.62;
  let engine = null;

  function init() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 22;
    comp.ratio.value = 7;
    comp.attack.value = 0.003;
    comp.release.value = 0.28;
    master = ctx.createGain();
    master.gain.value = muted ? 0 : volume;
    master.connect(comp);
    comp.connect(ctx.destination);

    // noise source
    const len = ctx.sampleRate * 2;
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    // reverb impulse
    const irLen = Math.floor(ctx.sampleRate * 2.1);
    const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < irLen; i++) {
        const t = i / irLen;
        const decay = Math.pow(1 - t, 3.1);
        d[i] = (Math.random() * 2 - 1) * decay * (t > 0.005 ? 1 : 0);
      }
    }
    reverb = ctx.createConvolver();
    reverb.buffer = ir;
    reverbGain = ctx.createGain();
    reverbGain.gain.value = 0.34;
    reverb.connect(reverbGain);
    reverbGain.connect(master);

    startAmbient();
    // unlock on iOS
    const b = ctx.createBuffer(1, 1, 22050);
    const src = ctx.createBufferSource();
    src.buffer = b;
    src.connect(ctx.destination);
    src.start(0);
    return ctx;
  }

  function connectOut(node, wet = 0.28) {
    node.connect(master);
    if (wet > 0) {
      const send = ctx.createGain();
      send.gain.value = wet;
      node.connect(send);
      send.connect(reverb);
    }
  }

  function noiseSrc() {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuffer;
    s.loop = true;
    s.playbackRate.value = 0.8 + Math.random() * 0.4;
    return s;
  }

  function startAmbient() {
    if (ambientStarted) return;
    ambientStarted = true;
    const t = ctx.currentTime;
    // wind
    const src = noiseSrc();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    const g = ctx.createGain();
    g.gain.value = 0.035;
    src.connect(lp);
    lp.connect(g);
    connectOut(g, 0.2);
    src.start(t);
    // wind swell lfo
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start(t);
    // low industrial hum
    const hum = ctx.createOscillator();
    hum.type = 'triangle';
    hum.frequency.value = 48;
    const humG = ctx.createGain();
    humG.gain.value = 0.011;
    hum.connect(humG);
    connectOut(humG, 0.15);
    hum.start(t);
    const hum2 = ctx.createOscillator();
    hum2.type = 'sine';
    hum2.frequency.value = 97.5;
    const hum2G = ctx.createGain();
    hum2G.gain.value = 0.004;
    hum2.connect(hum2G);
    connectOut(hum2G, 0.1);
    hum2.start(t);
  }

  function envGain(t, peak, attack, decay, parent = master) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(parent);
    return g;
  }

  function burst({ t, freq, q = 0.9, type = 'bandpass', peak = 0.3, attack = 0.004, decay = 0.09, wet = 0.3, rate = 1 }) {
    const src = noiseSrc();
    src.playbackRate.value = rate;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    f.Q.value = q;
    const g = envGain(t, peak, attack, decay, master);
    src.connect(f);
    f.connect(g);
    if (wet > 0) {
      const send = ctx.createGain();
      send.gain.value = wet;
      g.connect(send);
      send.connect(reverb);
    }
    src.start(t, Math.random());
    src.stop(t + attack + decay + 0.05);
    return { f, g };
  }

  function tone({ t, freq, endFreq, type = 'sine', peak = 0.15, attack = 0.003, decay = 0.3, wet = 0.2, detune = 0 }) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + attack + decay);
    o.detune.value = detune;
    const g = envGain(t, peak, attack, decay, master);
    o.connect(g);
    if (wet > 0) {
      const send = ctx.createGain();
      send.gain.value = wet;
      g.connect(send);
      send.connect(reverb);
    }
    o.start(t);
    o.stop(t + attack + decay + 0.05);
    return o;
  }

  const api = {
    init,
    get ready() { return !!ctx; },

    setMuted(v) {
      muted = v;
      if (master) master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.02);
    },
    toggleMute() {
      api.setMuted(!muted);
      return muted;
    },
    get muted() { return muted; },

    engineStart() {
      if (!ctx || engine) return;
      const t = ctx.currentTime;
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      filter.Q.value = 3.2;
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = 42;
      const sub = ctx.createOscillator();
      sub.type = 'square';
      sub.frequency.value = 21;
      const subGain = ctx.createGain();
      subGain.gain.value = 0.55;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 7.5;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.004;
      osc.connect(filter);
      sub.connect(subGain);
      subGain.connect(filter);
      filter.connect(gain);
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      gain.connect(master);
      osc.start(t);
      sub.start(t);
      lfo.start(t);
      gain.gain.exponentialRampToValueAtTime(0.032, t + 0.35);
      engine = { osc, sub, lfo, filter, gain };
    },

    engineUpdate(speedRatio, throttle = 0) {
      if (!ctx || !engine) return;
      const t = ctx.currentTime;
      const r = Math.max(0, Math.min(1.2, speedRatio));
      const rpm = 0.15 + r * 0.85;
      engine.osc.frequency.setTargetAtTime(40 + rpm * 118 + Math.max(0, throttle) * 14, t, 0.08);
      engine.sub.frequency.setTargetAtTime((40 + rpm * 118) * 0.5, t, 0.08);
      engine.lfo.frequency.setTargetAtTime(4 + rpm * 14, t, 0.1);
      engine.filter.frequency.setTargetAtTime(330 + rpm * 950, t, 0.09);
      engine.gain.gain.setTargetAtTime(0.026 + r * 0.038 + Math.max(0, throttle) * 0.008, t, 0.09);
    },

    engineStop() {
      if (!ctx || !engine) return;
      const t = ctx.currentTime;
      const e = engine;
      engine = null;
      e.gain.gain.cancelScheduledValues(t);
      e.gain.gain.setTargetAtTime(0.0001, t, 0.07);
      try {
        e.osc.stop(t + 0.35);
        e.sub.stop(t + 0.35);
        e.lfo.stop(t + 0.35);
      } catch { /* already stopped */ }
    },

    swing() {
      if (!ctx) return;
      const t = ctx.currentTime;
      const { f, g } = burst({ t, freq: 520, q: 1.3, peak: 0.16, attack: 0.03, decay: 0.24, wet: 0.18, rate: 0.7 });
      f.frequency.exponentialRampToValueAtTime(160, t + 0.12);
      f.frequency.exponentialRampToValueAtTime(1100, t + 0.24);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    },

    metalHit(power = 1, hardness = 1) {
      if (!ctx) return;
      const t = ctx.currentTime + 0.001;
      const p = Math.min(1.6, power);
      // impact thump
      tone({ t, freq: 120 + hardness * 30, endFreq: 42, type: 'sine', peak: 0.36 * p, decay: 0.16, wet: 0.22 });
      // noise crack
      burst({ t, freq: 1800 + hardness * 900 + Math.random() * 900, q: 0.7, peak: 0.24 * p, attack: 0.002, decay: 0.05 + Math.random() * 0.04, wet: 0.3 });
      burst({ t: t + 0.01, freq: 480 + Math.random() * 200, q: 1.2, peak: 0.14 * p, attack: 0.002, decay: 0.16, wet: 0.25 });
      // metallic modes
      const base = 190 + Math.random() * 90 + hardness * 40;
      const partials = [1, 2.31, 3.74, 5.21, 7.08];
      for (let i = 0; i < partials.length; i++) {
        const det = (Math.random() - 0.5) * 22;
        tone({
          t, freq: base * partials[i] * (1 + (Math.random() - 0.5) * 0.02),
          type: i % 2 ? 'triangle' : 'sine',
          peak: (0.1 / (1 + i * 0.55)) * p,
          decay: 0.16 + Math.random() * 0.5,
          wet: 0.36, detune: det,
        });
      }
      // loose metal rattle
      for (let i = 0; i < 3; i++) {
        burst({
          t: t + 0.02 + Math.random() * 0.1, freq: 2200 + Math.random() * 2600, q: 4,
          peak: 0.035 * p, decay: 0.02 + Math.random() * 0.03, wet: 0.25,
        });
      }
    },

    glassCrack(power = 1) {
      if (!ctx) return;
      const t = ctx.currentTime;
      burst({ t, freq: 4200 + Math.random() * 2000, q: 0.8, peak: 0.12 * power, attack: 0.001, decay: 0.05, wet: 0.25, rate: 1.2 });
      for (let i = 0; i < 3; i++) {
        tone({
          t: t + Math.random() * 0.04, freq: 2800 + Math.random() * 2600,
          type: 'sine', peak: 0.016, decay: 0.05 + Math.random() * 0.1, wet: 0.2,
        });
      }
    },

    glassShatter(power = 1) {
      if (!ctx) return;
      const t = ctx.currentTime;
      burst({ t, freq: 3200, type: 'highpass', peak: 0.24 * power, attack: 0.002, decay: 0.18, wet: 0.35, rate: 1.3 });
      burst({ t: t + 0.01, freq: 6200, type: 'highpass', peak: 0.13, attack: 0.002, decay: 0.32, wet: 0.4 });
      for (let i = 0; i < 22; i++) {
        const dt = Math.random() * 0.55;
        const freq = 2400 + Math.random() * 5200;
        tone({
          t: t + dt, freq, type: 'sine', peak: 0.008 + Math.random() * 0.026,
          decay: 0.03 + Math.random() * 0.22, wet: 0.35,
        });
        if (i % 3 === 0) {
          burst({
            t: t + dt, freq: 4000 + Math.random() * 5000, q: 2, peak: 0.03,
            decay: 0.01 + Math.random() * 0.03, wet: 0.2, rate: 1.4,
          });
        }
      }
    },

    partClang(power = 1) {
      if (!ctx) return;
      const t = ctx.currentTime;
      tone({ t, freq: 160 + Math.random() * 120, endFreq: 60, type: 'triangle', peak: 0.2 * power, decay: 0.36, wet: 0.4 });
      for (let i = 0; i < 4; i++) {
        tone({
          t: t + 0.02 + Math.random() * 0.18, freq: 420 + Math.random() * 1400,
          type: 'sine', peak: 0.03 + Math.random() * 0.04, decay: 0.2 + Math.random() * 0.4, wet: 0.4,
        });
      }
      burst({ t, freq: 900, q: 0.8, peak: 0.14 * power, decay: 0.12, wet: 0.3 });
    },

    wheelOff() {
      if (!ctx) return;
      api.partClang(1.2);
      const t = ctx.currentTime;
      tone({ t: t + 0.04, freq: 95, endFreq: 45, type: 'sine', peak: 0.3, decay: 0.25, wet: 0.2 });
      for (let i = 0; i < 5; i++) {
        burst({
          t: t + 0.25 + i * 0.14 + Math.random() * 0.06,
          freq: 1400 + Math.random() * 2200, q: 2.5, peak: 0.035, decay: 0.03, wet: 0.3,
        });
      }
    },

    snap() {
      if (!ctx) return;
      const t = ctx.currentTime;
      burst({ t, freq: 5000, type: 'highpass', peak: 0.22, decay: 0.045, wet: 0.2 });
      tone({ t, freq: 1400, endFreq: 700, type: 'square', peak: 0.04, decay: 0.06, wet: 0.15 });
    },

    crash() {
      if (!ctx) return;
      const t = ctx.currentTime;
      burst({ t, freq: 600, type: 'lowpass', peak: 0.34, attack: 0.003, decay: 0.5, wet: 0.5, rate: 0.6 });
      tone({ t, freq: 82, endFreq: 32, type: 'sine', peak: 0.4, decay: 0.5, wet: 0.3 });
      for (let i = 0; i < 8; i++) {
        tone({
          t: t + Math.random() * 0.6, freq: 200 + Math.random() * 1600,
          type: 'triangle', peak: 0.04 + Math.random() * 0.06, decay: 0.15 + Math.random() * 0.6, wet: 0.5,
        });
      }
    },

    creak() {
      if (!ctx) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      const base = 90 + Math.random() * 80;
      o.frequency.setValueAtTime(base, t);
      o.frequency.linearRampToValueAtTime(base * (1.2 + Math.random() * 0.5), t + 0.45);
      o.frequency.linearRampToValueAtTime(base * 0.85, t + 0.9);
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = 420 + Math.random() * 700;
      f.Q.value = 7;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.2);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      o.connect(f); f.connect(g); connectOut(g, 0.45);
      o.start(t); o.stop(t + 1.2);
      burst({ t, freq: 700, q: 2, peak: 0.02, attack: 0.1, decay: 0.8, wet: 0.3 });
    },

    success() {
      if (!ctx) return;
      const t = ctx.currentTime;
      const notes = [174.61, 220, 261.63, 349.23];
      notes.forEach((f, i) => {
        tone({ t: t + i * 0.09, freq: f, type: 'triangle', peak: 0.09, attack: 0.02, decay: 2.6, wet: 0.6 });
        tone({ t: t + i * 0.09, freq: f * 2, type: 'sine', peak: 0.025, attack: 0.02, decay: 1.6, wet: 0.5 });
      });
      burst({ t, freq: 300, type: 'lowpass', peak: 0.12, attack: 0.2, decay: 1.4, wet: 0.4 });
    },

    ui() {
      if (!ctx) return;
      const t = ctx.currentTime;
      tone({ t, freq: 880, type: 'sine', peak: 0.045, decay: 0.08, wet: 0.1 });
    },
  };
  return api;
}
