// Procedural audio engine — everything is synthesized, no external assets.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.masterVol = 0.6;
    this.musicVol = 0.45;
    this.sfxVol = 0.7;
    this.radioOn = true;
    this.station = 0;
    this.engineOn = false;
    this.sirenOn = false;
    this.rainLevel = 0;
    this.wavesLevel = 0.2;
    this.windLevel = 0;
    this.cityLevel = 0.2;
    this._step = 0;
    this._nextTime = 0;
    this._bpm = 100;
    this._musicGainTarget = 0;
    this._musicGainValue = 0;
    this._lastStepAt = 0;
    this.stations = [
      { name: 'VICE FM', genre: 'Synthwave', color: '#ff3d81', bpm: 100 },
      { name: 'RÁDIO PRAIA', genre: 'Latin Groove', color: '#ffb347', bpm: 104 },
      { name: 'NOVA ONDA', genre: 'Chillwave', color: '#2ee6d6', bpm: 84 },
      { name: 'OFF', genre: 'Rádio desligado', color: '#666', bpm: 100 },
    ];
  }

  async init() {
    if (this.ready) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    if (this.ctx.state === 'suspended') { try { await this.ctx.resume(); } catch { /* ignore */ } }
    const ctx = this.ctx;
    this.master = ctx.createGain(); this.master.gain.value = this.masterVol;
    this.master.connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.gain.value = this.sfxVol; this.sfx.connect(this.master);
    this.music = ctx.createGain(); this.music.gain.value = 0; this.music.connect(this.master);
    this.ambient = ctx.createGain(); this.ambient.gain.value = 0.9; this.ambient.connect(this.master);

    // reverb for music
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._impulse(1.9, 2.6);
    this.reverbGain = ctx.createGain(); this.reverbGain.gain.value = .35;
    this.reverb.connect(this.reverbGain); this.reverbGain.connect(this.master);

    this.noiseBuf = this._noiseBuffer(2.5);

    this._initAmbient();
    this._initEngine();
    this._initSiren();
    this.ready = true;
    this._nextTime = ctx.currentTime + .1;
  }

  _impulse(seconds, decay) {
    const ctx = this.ctx;
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  _noiseBuffer(seconds) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  _loopNoise() {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noiseBuf;
    s.loop = true;
    s.start();
    return s;
  }

  _initAmbient() {
    const ctx = this.ctx;
    // ocean
    this.wavesGain = ctx.createGain(); this.wavesGain.gain.value = 0.1;
    const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 520; wf.Q.value = .4;
    const ws = this._loopNoise();
    ws.connect(wf); wf.connect(this.wavesGain); this.wavesGain.connect(this.ambient);
    const lfo = ctx.createOscillator(); lfo.frequency.value = .12;
    const lg = ctx.createGain(); lg.gain.value = .06;
    lfo.connect(lg); lg.connect(this.wavesGain.gain); lfo.start();

    // wind
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0.0;
    const wf2 = ctx.createBiquadFilter(); wf2.type = 'bandpass'; wf2.frequency.value = 700; wf2.Q.value = .6;
    const ws2 = this._loopNoise();
    ws2.connect(wf2); wf2.connect(this.windGain); this.windGain.connect(this.ambient);

    // rain
    this.rainGain = ctx.createGain(); this.rainGain.gain.value = 0;
    const rf = ctx.createBiquadFilter(); rf.type = 'highpass'; rf.frequency.value = 900;
    const rf2 = ctx.createBiquadFilter(); rf2.type = 'lowpass'; rf2.frequency.value = 7000;
    const rs = this._loopNoise();
    rs.connect(rf); rf.connect(rf2); rf2.connect(this.rainGain); this.rainGain.connect(this.ambient);

    // city hum
    this.cityGain = ctx.createGain(); this.cityGain.gain.value = 0.05;
    const cf = ctx.createBiquadFilter(); cf.type = 'lowpass'; cf.frequency.value = 190;
    const cs = this._loopNoise();
    cs.connect(cf); cf.connect(this.cityGain); this.cityGain.connect(this.ambient);
  }

  _initEngine() {
    const ctx = this.ctx;
    this.engineGain = ctx.createGain(); this.engineGain.gain.value = 0;
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 900; filter.Q.value = 4;
    const osc1 = ctx.createOscillator(); osc1.type = 'sawtooth'; osc1.frequency.value = 55;
    const osc2 = ctx.createOscillator(); osc2.type = 'square'; osc2.frequency.value = 27;
    const g2 = ctx.createGain(); g2.gain.value = .4;
    osc1.connect(filter); osc2.connect(g2); g2.connect(filter);
    filter.connect(this.engineGain); this.engineGain.connect(this.sfx);
    osc1.start(); osc2.start();
    this.engineOsc = osc1; this.engineOsc2 = osc2; this.engineFilter = filter;

    // tyre squeal
    this.squealGain = ctx.createGain(); this.squealGain.gain.value = 0;
    const sf = ctx.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 1600; sf.Q.value = 6;
    const ss = this._loopNoise();
    ss.connect(sf); sf.connect(this.squealGain); this.squealGain.connect(this.sfx);
  }

  _initSiren() {
    const ctx = this.ctx;
    this.sirenGain = ctx.createGain(); this.sirenGain.gain.value = 0;
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = 760;
    const lfo = ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = .7;
    const lg = ctx.createGain(); lg.gain.value = 170;
    lfo.connect(lg); lg.connect(o.frequency);
    o.connect(this.sirenGain); this.sirenGain.connect(this.sfx);
    o.start(); lfo.start();
  }

  setVolumes({ master, music, sfx }) {
    if (master !== undefined) { this.masterVol = master; if (this.master) this.master.gain.value = master; }
    if (music !== undefined) { this.musicVol = music; }
    if (sfx !== undefined) { this.sfxVol = sfx; if (this.sfx) this.sfx.gain.value = sfx; }
  }

  toggleRadio(on) { this.radioOn = on; }
  cycleStation() {
    this.station = (this.station + 1) % 4;
    return this.stations[this.station];
  }
  setStation(i) { this.station = i % 4; return this.stations[this.station]; }

  setEngine(active, speed = 0, throttle = 0, type = 'car') {
    if (!this.ready) return;
    this.engineOn = active;
    const t = this.ctx.currentTime;
    const target = active ? 0.055 + Math.min(.07, Math.abs(speed) * .0015) : 0;
    this.engineGain.gain.setTargetAtTime(target, t, .08);
    if (!active) { this.squealGain.gain.setTargetAtTime(0, t, .1); return; }
    const base = type === 'boat' ? 34 : type === 'heli' ? 90 : type === 'bike' ? 70 : 48;
    const f = base + Math.abs(speed) * (type === 'heli' ? 1.1 : 1.5) + throttle * 22;
    this.engineOsc.frequency.setTargetAtTime(f, t, .06);
    this.engineOsc2.frequency.setTargetAtTime(f * .5, t, .06);
    this.engineFilter.frequency.setTargetAtTime(420 + Math.abs(speed) * 9 + throttle * 300, t, .08);
  }

  setSqueal(v) {
    if (!this.ready) return;
    this.squealGain.gain.setTargetAtTime(Math.min(.16, v), this.ctx.currentTime, .08);
  }

  setSiren(active) {
    if (!this.ready) return;
    this.sirenOn = active;
    this.sirenGain.gain.setTargetAtTime(active ? .028 : 0, this.ctx.currentTime, .2);
  }

  setRain(v) { this.rainLevel = v; if (this.ready) this.rainGain.gain.setTargetAtTime(v * .14, this.ctx.currentTime, .5); }
  setWaves(v) { this.wavesLevel = v; if (this.ready) this.wavesGain.gain.setTargetAtTime(.02 + v * .18, this.ctx.currentTime, .8); }
  setWind(v) { this.windLevel = v; if (this.ready) this.windGain.gain.setTargetAtTime(v * .09, this.ctx.currentTime, .8); }
  setCity(v) { this.cityLevel = v; if (this.ready) this.cityGain.gain.setTargetAtTime(.02 + v * .09, this.ctx.currentTime, 1); }

  _env(node, t, attack, decay, peak = 1) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    node.connect(g);
    return g;
  }

  _noiseBurst(t, dur, filterType, freq, gain, q = 1) {
    const ctx = this.ctx;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    s.playbackRate.value = .8 + Math.random() * .5;
    const f = ctx.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.sfx);
    s.start(t, Math.random() * 1.5); s.stop(t + dur + .05);
  }

  _tone(t, freq, dur, type = 'sine', gain = .12, dest = this.sfx, slide = 0) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + .01);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .02);
  }

  playGunshot(kind = 'pistol') {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noiseBurst(t, kind === 'smg' ? .11 : .2, 'lowpass', kind === 'smg' ? 3000 : 1700, .5);
    this._tone(t, kind === 'smg' ? 180 : 120, .16, 'triangle', .3, this.sfx, -90);
    this._noiseBurst(t + .02, .25, 'highpass', 2600, .08);
  }
  playPunch() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noiseBurst(t, .1, 'lowpass', 500, .3);
    this._tone(t, 90, .1, 'sine', .2, this.sfx, -40);
  }
  playFootstep(run = false) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noiseBurst(t, .07, 'bandpass', run ? 900 : 600, run ? .05 : .035, 2);
  }
  playHorn() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone(t, 330, .5, 'square', .05);
    this._tone(t, 415, .5, 'square', .04);
  }
  playSplash() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noiseBurst(t, .5, 'bandpass', 900, .25, .7);
    this._noiseBurst(t + .08, .4, 'highpass', 2000, .12);
  }
  playHit() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noiseBurst(t, .12, 'lowpass', 900, .22);
    this._tone(t, 160, .12, 'sawtooth', .12, this.sfx, -80);
  }
  playCash() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone(t, 1046, .1, 'triangle', .12);
    this._tone(t + .08, 1568, .18, 'triangle', .1);
  }
  playClick() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone(t, 620, .05, 'sine', .05);
  }
  playThunder() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noiseBurst(t, 2.4, 'lowpass', 180, .35, .5);
    this._noiseBurst(t + .3, 1.8, 'lowpass', 90, .25, .5);
  }
  playAlert() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone(t, 880, .12, 'square', .06);
    this._tone(t + .15, 660, .16, 'square', .05);
  }
  playSuccess() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    [523, 659, 784, 1046].forEach((f, i) => this._tone(t + i * .09, f, .35, 'triangle', .1));
  }
  playFail() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    [330, 294, 262].forEach((f, i) => this._tone(t + i * .13, f, .4, 'sawtooth', .07));
  }
  playDoor() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noiseBurst(t, .15, 'bandpass', 350, .06, 2);
  }
  playBird() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const f = 1400 + Math.random() * 900;
    this._tone(t, f, .09, 'sine', .025, this.sfx, 500);
    this._tone(t + .13, f * 1.2, .1, 'sine', .02, this.sfx, -300);
  }
  playSirenBlip() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone(t, 720, .3, 'triangle', .04, this.sfx, 220);
  }

  /* ---------------- procedural radio ---------------- */
  update(dt, { inVehicle = false, onFoot = true } = {}) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    // music level follows radio/vehicle state
    const want = this.radioOn && this.station < 3 ? (inVehicle ? this.musicVol : this.musicVol * .35) : 0;
    this._musicGainValue += (want - this._musicGainValue) * Math.min(1, dt * 2.2);
    this.music.gain.value = this._musicGainValue;
    if (this.station >= 3 || !this.radioOn) return;
    if (this._nextTime < t - 1) this._nextTime = t + .05;
    const stepDur = 60 / this._bpm / 4;
    let guard = 0;
    while (this._nextTime < t + .18 && guard++ < 32) {
      this._scheduleStep(this._step, this._nextTime, stepDur);
      this._step = (this._step + 1) % 64;
      this._nextTime += stepDur;
    }
  }

  _scheduleStep(step, t, dur) {
    const st = this.station;
    if (st === 0) this._synthwave(step, t, dur);
    else if (st === 1) this._latin(step, t, dur);
    else if (st === 2) this._chill(step, t, dur);
  }

  _synthwave(step, t, dur) {
    const chords = [
      [220, 261.6, 329.6], [174.6, 220, 261.6], [130.8, 164.8, 196], [196, 246.9, 293.7],
    ];
    const bar = Math.floor(step / 16) % 4;
    const chord = chords[bar];
    const inBar = step % 16;
    // drums
    if (inBar % 4 === 0) this._kick(t);
    if (inBar === 4 || inBar === 12) this._snare(t);
    if (inBar % 2 === 0) this._hat(t, .028);
    // bass eighth notes
    if (inBar % 2 === 0) this._bass(t, chord[0] / 2, dur * 1.7, .09);
    // pad each bar
    if (inBar === 0) this._pad(t, chord, dur * 15, .035, 'sawtooth');
    // arpeggio 16ths
    const arp = [0, 1, 2, 1, 2, 0, 1, 2];
    const note = chord[arp[inBar % 8]] * 2;
    this._pluck(t, note, dur * .9, .035);
  }

  _latin(step, t, dur) {
    const chords = [
      [261.6, 329.6, 392], [246.9, 311.1, 370], [220, 277.2, 329.6], [233.1, 293.7, 349.2],
    ];
    const bar = Math.floor(step / 16) % 4;
    const chord = chords[bar];
    const inBar = step % 16;
    // dembow-ish
    if ([0, 3, 6, 8, 10, 14].includes(inBar)) this._perc(t, 180, .09, .1);
    if ([4, 12].includes(inBar)) this._snare(t, .08);
    if (inBar % 4 === 2) this._hat(t, .02);
    if (inBar === 0 || inBar === 8) this._bass(t, chord[0] / 2, dur * 3, .085);
    if (inBar === 0) this._pad(t, chord, dur * 7, .028, 'triangle');
    if (inBar === 6 || inBar === 14) this._pluck(t, chord[2] * 2, dur * 2, .035, 'triangle');
    if (inBar % 4 === 0) this._pluck(t, chord[1] * 2, dur * .8, .025, 'sine');
  }

  _chill(step, t, dur) {
    const chords = [[174.6, 220, 261.6, 329.6], [146.8, 174.6, 220, 261.6], [196, 246.9, 293.7, 349.2], [130.8, 164.8, 196, 246.9]];
    const bar = Math.floor(step / 16) % 4;
    const chord = chords[bar];
    const inBar = step % 16;
    if (inBar === 0) { this._pad(t, chord, dur * 15, .05, 'sine'); this._bass(t, chord[0] / 2, dur * 12, .06); }
    if (inBar === 8) this._pluck(t, chord[2] * 2, dur * 4, .028, 'sine');
    if (inBar === 4) this._pluck(t, chord[3] * 2, dur * 3, .02, 'sine');
    if (inBar === 12) this._hat(t, .012);
  }

  _kick(t) {
    const o = this.ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .14);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(.22, t); g.gain.exponentialRampToValueAtTime(.001, t + .22);
    o.connect(g); g.connect(this.music); o.start(t); o.stop(t + .25);
  }
  _snare(t, gain = .09) {
    this._noiseBurstTo(t, .16, 'bandpass', 1900, gain, 1.2, this.music);
    this._toneTo(t, 190, .1, 'triangle', gain * .6, this.music);
  }
  _hat(t, gain = .025) { this._noiseBurstTo(t, .045, 'highpass', 7000, gain, 1, this.music); }
  _perc(t, freq, dur, gain) {
    const o = this.ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * .6, t + dur);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g); g.connect(this.music); o.start(t); o.stop(t + dur + .02);
  }
  _bass(t, freq, dur, gain) {
    const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = freq;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + .015);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(this.music); o.start(t); o.stop(t + dur + .02);
  }
  _pad(t, freqs, dur, gain, type = 'sawtooth') {
    for (const fr of freqs) {
      const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = fr;
      o.detune.value = (Math.random() - .5) * 8;
      const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1400;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + .35);
      g.gain.setValueAtTime(gain, t + dur - .4); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(f); f.connect(g); g.connect(this.music); g.connect(this.reverb);
      o.start(t); o.stop(t + dur + .05);
    }
  }
  _pluck(t, freq, dur, gain, type = 'triangle') {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + .008);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(this.music); g.connect(this.reverb); o.start(t); o.stop(t + dur + .02);
  }
  _noiseBurstTo(t, dur, type, freq, gain, q, dest) {
    const s = this.ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + dur + .02);
  }
  _toneTo(t, freq, dur, type, gain, dest) {
    const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + .02);
  }
}
