// Lightweight procedural audio. No external assets, all WebAudio.
export class AudioFX {
  constructor() {
    this.ctx = null
    this.ready = false
    this.muted = false
    this.engine = null
    this.siren = null
    this.rain = null
    this.sirenLevel = 0
    this.wanted = 0
    this.rainAmount = 0
    this.engineSpeed = 0
    this.engineActive = false
    this._t = 0
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
      return
    }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      this.ctx = new AC()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.muted ? 0 : 0.35
      this.master.connect(this.ctx.destination)

      // ---- engine: two detuned saws through a lowpass ----
      const eg = this.ctx.createGain()
      eg.gain.value = 0
      const ef = this.ctx.createBiquadFilter()
      ef.type = 'lowpass'
      ef.frequency.value = 420
      const o1 = this.ctx.createOscillator()
      o1.type = 'sawtooth'
      o1.frequency.value = 42
      const o2 = this.ctx.createOscillator()
      o2.type = 'square'
      o2.frequency.value = 21
      const g2 = this.ctx.createGain()
      g2.gain.value = 0.35
      o1.connect(ef)
      o2.connect(g2)
      g2.connect(ef)
      ef.connect(eg)
      eg.connect(this.master)
      o1.start(); o2.start()
      this.engine = { o1, o2, filter: ef, gain: eg }

      // ---- siren ----
      const sg = this.ctx.createGain()
      sg.gain.value = 0
      const so = this.ctx.createOscillator()
      so.type = 'square'
      so.frequency.value = 700
      so.connect(sg)
      sg.connect(this.master)
      so.start()
      this.siren = { osc: so, gain: sg }

      // ---- rain / ambience noise ----
      const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate)
      const data = buffer.getChannelData(0)
      let last = 0
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1
        last = last * 0.94 + white * 0.06
        data[i] = last * 2.4
      }
      const src = this.ctx.createBufferSource()
      src.buffer = buffer
      src.loop = true
      const rf = this.ctx.createBiquadFilter()
      rf.type = 'bandpass'
      rf.frequency.value = 1400
      rf.Q.value = 0.4
      const rg = this.ctx.createGain()
      rg.gain.value = 0
      src.connect(rf)
      rf.connect(rg)
      rg.connect(this.master)
      src.start()
      this.rain = { gain: rg, filter: rf }

      this.ready = true
    } catch (err) {
      console.warn('Audio indisponível', err)
    }
  }

  setMuted(muted) {
    this.muted = muted
    if (this.master) this.master.gain.value = muted ? 0 : 0.35
  }

  tone(freq = 440, dur = 0.12, type = 'sine', gain = 0.12, slide = 0) {
    if (!this.ready || this.muted) return
    const t = this.ctx.currentTime
    const o = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(Math.max(20, freq), t)
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g)
    g.connect(this.master)
    o.start(t)
    o.stop(t + dur + 0.03)
  }

  noise(dur = 0.15, gain = 0.14, freq = 900, q = 0.7) {
    if (!this.ready || this.muted) return
    const t = this.ctx.currentTime
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur))
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const f = this.ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.frequency.value = freq
    f.Q.value = q
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(gain, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(f)
    f.connect(g)
    g.connect(this.master)
    src.start(t)
  }

  click() { this.tone(660, 0.05, 'square', 0.05) }
  notify() { this.tone(880, 0.09, 'sine', 0.1); setTimeout(() => this.tone(1174, 0.12, 'sine', 0.08), 80) }
  success() { this.tone(523, 0.1, 'triangle', 0.1); setTimeout(() => this.tone(659, 0.1, 'triangle', 0.1), 90); setTimeout(() => this.tone(784, 0.18, 'triangle', 0.1), 180) }
  danger() { this.tone(220, 0.16, 'sawtooth', 0.1); setTimeout(() => this.tone(165, 0.24, 'sawtooth', 0.08), 120) }
  money() { this.tone(988, 0.08, 'sine', 0.09); setTimeout(() => this.tone(1318, 0.14, 'sine', 0.08), 70) }
  horn() { this.tone(392, 0.28, 'square', 0.08); setTimeout(() => this.tone(466, 0.3, 'square', 0.07), 20) }
  step() { this.noise(0.045, 0.035, 420, 1.1) }
  splash() { this.noise(0.35, 0.12, 1100, 0.4) }
  crash() { this.noise(0.35, 0.2, 220, 0.5); this.tone(70, 0.28, 'sawtooth', 0.1, -30) }
  thunder() { this.noise(0.9, 0.18, 180, 0.3); this.tone(48, 1.2, 'sine', 0.14, -18) }
  ui() { this.tone(440, 0.045, 'sine', 0.04) }

  setEngine(active, speed) {
    this.engineActive = active
    this.engineSpeed = speed
  }

  setSirenLevel(level) { this.wanted = level }

  update(dt, env, wanted) {
    if (!this.ready) return
    this._t += dt
    const t = this._t
    if (this.engine) {
      const speed = Math.abs(this.engineSpeed || 0)
      const targetGain = this.engineActive ? 0.018 + Math.min(0.05, speed * 0.0018) : 0
      this.engine.gain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.12)
      const f = 34 + speed * 3.4 + (this.engineActive ? 18 : 0)
      this.engine.o1.frequency.setTargetAtTime(f, this.ctx.currentTime, 0.1)
      this.engine.o2.frequency.setTargetAtTime(f * 0.5, this.ctx.currentTime, 0.1)
      this.engine.filter.frequency.setTargetAtTime(320 + speed * 26, this.ctx.currentTime, 0.15)
    }
    if (this.siren) {
      const level = wanted ?? this.wanted
      const target = level > 0 ? 0.022 + level * 0.005 : 0
      this.siren.gain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.3)
      if (level > 0) {
        const wobble = (Math.sin(t * 4.8) * 0.5 + 0.5)
        this.siren.osc.frequency.setTargetAtTime(560 + wobble * 440, this.ctx.currentTime, 0.04)
      }
    }
    if (this.rain) {
      const amount = env ? env.rainAmount : this.rainAmount
      this.rain.gain.gain.setTargetAtTime(amount * 0.055, this.ctx.currentTime, 0.6)
      this.rain.filter.frequency.setTargetAtTime(900 + amount * 900, this.ctx.currentTime, 0.8)
    }
  }
}
