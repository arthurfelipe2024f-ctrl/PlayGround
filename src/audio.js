// Procedural WebAudio: engine, wind, tires, horn and ambience.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.started = false;
    this.muted = false;
    this.volume = 0.7;
    this.engineOn = false;
    this._birdTimer = 3;
  }

  init() {
    if (this.started) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.volume;
    this.comp = this.ctx.createDynamicsCompressor();
    this.comp.threshold.value = -18;
    this.comp.knee.value = 20;
    this.comp.ratio.value = 4;
    this.master.connect(this.comp).connect(this.ctx.destination);

    // noise buffer
    const len = this.ctx.sampleRate * 2;
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      d[i] = last * 3.5 + white * 0.15;
    }

    // engine
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 900;
    this.engineFilter.Q.value = 1.1;
    this.osc1 = this.ctx.createOscillator();
    this.osc1.type = 'sawtooth';
    this.osc1.frequency.value = 55;
    this.osc2 = this.ctx.createOscillator();
    this.osc2.type = 'square';
    this.osc2.frequency.value = 27.5;
    const g1 = this.ctx.createGain();
    g1.gain.value = 0.5;
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.28;
    this.osc1.connect(g1).connect(this.engineFilter);
    this.osc2.connect(g2).connect(this.engineFilter);
    // exhaust noise
    this.exhaust = this.ctx.createBufferSource();
    this.exhaust.buffer = this.noiseBuf;
    this.exhaust.loop = true;
    this.exhaustFilter = this.ctx.createBiquadFilter();
    this.exhaustFilter.type = 'bandpass';
    this.exhaustFilter.frequency.value = 320;
    this.exhaustFilter.Q.value = 1.4;
    this.exhaustGain = this.ctx.createGain();
    this.exhaustGain.gain.value = 0.12;
    this.exhaust.connect(this.exhaustFilter).connect(this.exhaustGain).connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain).connect(this.master);
    this.osc1.start();
    this.osc2.start();
    this.exhaust.start();

    // wind
    this.wind = this.ctx.createBufferSource();
    this.wind.buffer = this.noiseBuf;
    this.wind.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'highpass';
    this.windFilter.frequency.value = 700;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0;
    this.wind.connect(this.windFilter).connect(this.windGain).connect(this.master);
    this.wind.start();

    // tires
    this.tire = this.ctx.createBufferSource();
    this.tire.buffer = this.noiseBuf;
    this.tire.loop = true;
    this.tireFilter = this.ctx.createBiquadFilter();
    this.tireFilter.type = 'bandpass';
    this.tireFilter.frequency.value = 1900;
    this.tireFilter.Q.value = 1.2;
    this.tireGain = this.ctx.createGain();
    this.tireGain.gain.value = 0;
    this.tire.connect(this.tireFilter).connect(this.tireGain).connect(this.master);
    this.tire.start();

    // ambient city / wind bed
    this.ambient = this.ctx.createBufferSource();
    this.ambient.buffer = this.noiseBuf;
    this.ambient.loop = true;
    this.ambientFilter = this.ctx.createBiquadFilter();
    this.ambientFilter.type = 'lowpass';
    this.ambientFilter.frequency.value = 420;
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.035;
    this.ambient.connect(this.ambientFilter).connect(this.ambientGain).connect(this.master);
    this.ambient.start();

    this.started = true;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  setVolume(v) {
    this.volume = v;
    if (this.master) this.master.gain.value = this.muted ? 0 : v;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : this.volume;
    return this.muted;
  }

  blip(freq = 660, dur = 0.08, type = 'sine', gain = 0.06) {
    if (!this.started || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  chord(freqs, dur = 0.6, gain = 0.05) {
    freqs.forEach((f, i) => setTimeout(() => this.blip(f, dur, 'triangle', gain), i * 90));
  }

  horn(on) {
    if (!this.started) return;
    if (on && !this._horn) {
      const t = this.ctx.currentTime;
      this._horn = this.ctx.createGain();
      this._horn.gain.setValueAtTime(0, t);
      this._horn.gain.linearRampToValueAtTime(0.09, t + 0.03);
      this._horn.connect(this.master);
      this._hornOsc = [];
      for (const f of [392, 494]) {
        const o = this.ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = 0.5;
        o.connect(g).connect(this._horn);
        o.start();
        this._hornOsc.push(o);
      }
    } else if (!on && this._horn) {
      const t = this.ctx.currentTime;
      this._horn.gain.linearRampToValueAtTime(0.0001, t + 0.12);
      this._hornOsc.forEach((o) => o.stop(t + 0.14));
      this._horn = null;
      this._hornOsc = null;
    }
  }

  siren(on) {
    if (!this.started) return;
    if (on && !this._siren) {
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      const g = this.ctx.createGain();
      g.gain.value = 0.05;
      const lfo = this.ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.55;
      const lg = this.ctx.createGain();
      lg.gain.value = 220;
      lfo.connect(lg).connect(o.frequency);
      o.frequency.value = 880;
      o.connect(g).connect(this.master);
      o.start(); lfo.start();
      this._siren = { o, lfo, g };
    } else if (!on && this._siren) {
      try { this._siren.o.stop(); this._siren.lfo.stop(); } catch (e) {}
      this._siren = null;
    }
  }

  update(dt, state) {
    if (!this.started) return;
    const t = this.ctx.currentTime;
    const driving = !!state.driving;
    const rpm = state.rpm || 0;
    const speed = state.speed || 0;
    const throttle = state.throttle || 0;
    const targetEngine = driving ? 0.1 + rpm * 0.06 + throttle * 0.035 : 0;
    this.engineGain.gain.setTargetAtTime(targetEngine, t, 0.09);
    const baseFreq = 38 + rpm * 96 + speed * 0.55;
    this.osc1.frequency.setTargetAtTime(baseFreq, t, 0.06);
    this.osc2.frequency.setTargetAtTime(baseFreq * 0.5, t, 0.08);
    this.engineFilter.frequency.setTargetAtTime(420 + rpm * 1800 + throttle * 500, t, 0.1);
    this.exhaustGain.gain.setTargetAtTime(driving ? 0.06 + throttle * 0.08 : 0.0, t, 0.12);
    this.windGain.gain.setTargetAtTime(clamp01(speed / 90) * 0.11, t, 0.2);
    this.tireGain.gain.setTargetAtTime(state.drifting ? 0.07 : 0, t, 0.08);
    this.ambientGain.gain.setTargetAtTime(state.night > 0.5 ? 0.018 : 0.035, t, 0.5);
    if (state.onFoot && speed > 0.5) {
      // footsteps
      this._stepAcc = (this._stepAcc || 0) + dt * speed * 1.9;
      if (this._stepAcc > 1) {
        this._stepAcc = 0;
        this.blip(90 + Math.random() * 20, 0.07, 'triangle', 0.018);
      }
    }
    // birds during day in green areas
    if (state.onFoot && state.night < 0.4) {
      this._birdTimer -= dt;
      if (this._birdTimer < 0) {
        this._birdTimer = 4 + Math.random() * 9;
        const f = 1800 + Math.random() * 1600;
        this.blip(f, 0.09, 'sine', 0.012);
        setTimeout(() => this.blip(f * 1.2, 0.07, 'sine', 0.008), 110);
      }
    }
  }
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}
