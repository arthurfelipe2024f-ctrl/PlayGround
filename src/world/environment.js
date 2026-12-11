import * as THREE from 'three'
import { makeSkyDome } from './textures.js'
import { canvasTexture, clamp, damp, lerp, mulberry32 } from '../core/utils.js'

const DAY_SECONDS = 2880; // full 24h cycle now lasts 48 real minutes (slower day/night cycle)

export class Environment {
  constructor(scene, renderer, quality = 'high') {
    this.scene = scene
    this.renderer = renderer
    this.quality = quality
    this.rng = mulberry32(808)
    this.timeOfDay = 17.18
    this.elapsed = 0
    this.weather = 'clear'
    this.targetRain = 0
    this.rainAmount = 0
    this.targetCloud = 0.28
    this.cloudiness = 0.28
    this.targetFog = 0.0011
    this.fogDensity = 0.0011
    this.wind = 0.5
    this.nextWeather = 140 + this.rng() * 90
    this.lightningTimer = 0
    this.flash = 0
    this.nightFactor = 0
    this.daylight = 0.8
    this.sunDirection = new THREE.Vector3(0.4, 0.3, -0.2)
    this.sunColor = new THREE.Color('#ffd9a0')

    scene.fog = new THREE.FogExp2(0xc7b49a, this.fogDensity)

    this.sky = makeSkyDome()
    scene.add(this.sky)

    this.hemi = new THREE.HemisphereLight(0xbcd7ea, 0x5b4c36, 0.75)
    scene.add(this.hemi)

    this.ambient = new THREE.AmbientLight(0xffffff, 0.12)
    scene.add(this.ambient)

    this.sun = new THREE.DirectionalLight(0xffe0b0, 2.6)
    this.sun.castShadow = quality !== 'low'
    const smap = quality === 'ultra' ? 4096 : quality === 'high' ? 2048 : 1024
    const ssize = quality === 'ultra' ? 240 : quality === 'high' ? 170 : 110
    this.sun.shadow.mapSize.set(smap, smap)
    this.sun.shadow.camera.near = 1
    this.sun.shadow.camera.far = 900
    this.sun.shadow.camera.left = -ssize
    this.sun.shadow.camera.right = ssize
    this.sun.shadow.camera.top = ssize
    this.sun.shadow.camera.bottom = -ssize
    this.sun.shadow.bias = -0.0006
    this.sun.shadow.normalBias = 0.03
    scene.add(this.sun)
    scene.add(this.sun.target)

    this.moon = new THREE.DirectionalLight(0x9db8dd, 0.0)
    scene.add(this.moon)

    // environment reflections (equirect)
    this.envMaps = {
      day: this.makeEnvTexture('#5b8fc9', '#bcd6e6', '#d9c7a4', '#fff2c2'),
      dusk: this.makeEnvTexture('#3a4370', '#c97a55', '#6a4b39', '#ffb066'),
      night: this.makeEnvTexture('#060b18', '#12233f', '#0b1116', '#4a5f88'),
    }
    this.setEnvMap('day')
    this.scene.environmentIntensity = 0.55

    this.buildClouds()
    this.buildStars()
    this.buildSunSprites()
    this.buildRain()

    this.shadowSize = ssize
  }

  makeEnvTexture(top, horizon, ground, sun) {
    const tex = canvasTexture(512, 256, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, top)
      g.addColorStop(0.45, horizon)
      g.addColorStop(0.5, horizon)
      g.addColorStop(0.55, ground)
      g.addColorStop(1, ground)
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      const rg = ctx.createRadialGradient(w * 0.72, h * 0.42, 0, w * 0.72, h * 0.42, w * 0.22)
      rg.addColorStop(0, sun); rg.addColorStop(0.2, sun); rg.addColorStop(1, 'rgba(255,200,140,0)')
      ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h)
    }, { repeat: false })
    tex.mapping = THREE.EquirectangularReflectionMapping
    return tex
  }

  setEnvMap(which) {
    this.scene.environment = this.envMaps[which]
  }

  buildClouds() {
    const tex = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h)
      const puffs = 26
      for (let i = 0; i < puffs; i++) {
        const x = w * 0.5 + (this.rng() - 0.5) * w * 0.7
        const y = h * 0.52 + (this.rng() - 0.5) * h * 0.28
        const r = 18 + this.rng() * 46
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, 'rgba(255,255,255,0.85)')
        g.addColorStop(0.6, 'rgba(245,245,245,0.5)')
        g.addColorStop(1, 'rgba(240,240,240,0)')
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
      }
    }, { repeat: false })
    this.cloudGroup = new THREE.Group()
    this.cloudGroup.name = 'clouds'
    this.clouds = []
    for (let i = 0; i < 26; i++) {
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.75, color: 0xffffff })
      const s = new THREE.Sprite(mat)
      const a = this.rng() * Math.PI * 2
      const r = 300 + this.rng() * 1000
      s.position.set(Math.cos(a) * r, 170 + this.rng() * 220, Math.sin(a) * r)
      const sc = 200 + this.rng() * 380
      s.scale.set(sc, sc * (0.35 + this.rng() * 0.25), 1)
      s.userData.speed = 1.2 + this.rng() * 2.2
      this.clouds.push(s)
      this.cloudGroup.add(s)
    }
    this.scene.add(this.cloudGroup)
  }

  buildStars() {
    const count = 1800
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = this.rng() * Math.PI * 2
      const y = 0.05 + this.rng() * 0.95
      const rr = Math.sqrt(1 - y * y)
      const R = 2100
      pos[i * 3] = Math.cos(a) * rr * R
      pos[i * 3 + 1] = y * R
      pos[i * 3 + 2] = Math.sin(a) * rr * R
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({ color: 0xdfe8ff, size: 2.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false })
    this.stars = new THREE.Points(geo, mat)
    this.scene.add(this.stars)
  }

  buildSunSprites() {
    const glow = canvasTexture(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
      g.addColorStop(0, 'rgba(255,255,240,1)')
      g.addColorStop(0.18, 'rgba(255,235,180,0.95)')
      g.addColorStop(0.5, 'rgba(255,180,90,0.3)')
      g.addColorStop(1, 'rgba(255,150,60,0)')
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
    }, { repeat: false })
    this.sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 1, fog: false }))
    this.sunSprite.scale.setScalar(320)
    this.scene.add(this.sunSprite)

    const moonTex = canvasTexture(128, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h)
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
      g.addColorStop(0, 'rgba(240,244,255,1)')
      g.addColorStop(0.3, 'rgba(220,230,255,0.8)')
      g.addColorStop(0.34, 'rgba(210,225,255,0)')
      g.addColorStop(1, 'rgba(210,225,255,0)')
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(200,210,230,0.5)'
      ctx.beginPath(); ctx.arc(w * 0.45, h * 0.4, 12, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.arc(w * 0.58, h * 0.55, 8, 0, Math.PI * 2); ctx.fill()
    }, { repeat: false })
    this.moonSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTex, transparent: true, depthWrite: false, fog: false, opacity: 0 }))
    this.moonSprite.scale.setScalar(120)
    this.scene.add(this.moonSprite)
  }

  buildRain() {
    const count = 4200
    const pos = new Float32Array(count * 3)
    this.rainSpeeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (this.rng() - 0.5) * 130
      pos[i * 3 + 1] = this.rng() * 60
      pos[i * 3 + 2] = (this.rng() - 0.5) * 130
      this.rainSpeeds[i] = 26 + this.rng() * 22
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const tex = canvasTexture(16, 64, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h)
      const g = ctx.createLinearGradient(0, 0, 0, h)
      g.addColorStop(0, 'rgba(200,220,240,0)')
      g.addColorStop(0.4, 'rgba(210,230,250,0.8)')
      g.addColorStop(1, 'rgba(220,240,255,0.1)')
      ctx.fillStyle = g
      ctx.fillRect(w / 2 - 1, 0, 2, h)
    }, { repeat: false })
    this.rain = new THREE.Points(geo, new THREE.PointsMaterial({
      map: tex, color: 0xbcd4e8, size: 0.55, transparent: true, opacity: 0,
      depthWrite: false, sizeAttenuation: true,
    }))
    this.rain.frustumCulled = false
    this.rain.visible = false
    this.scene.add(this.rain)
  }

  setWeather(weather, immediate = false) {
    this.weather = weather
    const table = {
      clear: { rain: 0, cloud: 0.22, fog: 0.0009 },
      cloudy: { rain: 0, cloud: 0.72, fog: 0.0014 },
      rain: { rain: 0.65, cloud: 0.9, fog: 0.0022 },
      storm: { rain: 1, cloud: 1, fog: 0.0032 },
      fog: { rain: 0.05, cloud: 0.55, fog: 0.006 },
    }
    const w = table[weather] || table.clear
    this.targetRain = w.rain
    this.targetCloud = w.cloud
    this.targetFog = w.fog
    if (immediate) {
      this.rainAmount = w.rain; this.cloudiness = w.cloud; this.fogDensity = w.fog
    }
    window.dispatchEvent(new CustomEvent('gta:weather', { detail: weather }))
  }

  sunPosition() {
    const angle = (this.timeOfDay - 6) / 12 * Math.PI
    const x = Math.cos(angle)
    const y = Math.sin(angle)
    return new THREE.Vector3(x, y, 0.3).normalize()
  }

  update(dt, camera, playerPos) {
    this.elapsed += dt
    this.timeOfDay = (this.timeOfDay + dt * 24 / DAY_SECONDS) % 24
    if (this.timeOfDay < 0) this.timeOfDay += 24

    // weather evolution
    this.nextWeather -= dt
    if (this.nextWeather <= 0) {
      const roll = this.rng()
      const options = roll < 0.42 ? ['clear', 'clear', 'cloudy'] : roll < 0.7 ? ['cloudy', 'rain'] : roll < 0.9 ? ['fog', 'rain'] : ['storm']
      this.setWeather(options[Math.floor(this.rng() * options.length)])
      this.nextWeather = 110 + this.rng() * 130
    }
    this.rainAmount = damp(this.rainAmount, this.targetRain, 0.5, dt)
    this.cloudiness = damp(this.cloudiness, this.targetCloud, 0.35, dt)
    this.fogDensity = damp(this.fogDensity, this.targetFog, 0.5, dt)
    this.scene.fog.density = this.fogDensity + (this.weather === 'fog' ? 0.0008 : 0)

    const sunDir = this.sunPosition()
    this.sunDirection.copy(sunDir)
    const sunHeight = sunDir.y
    const daylight = clamp((sunHeight + 0.06) / 0.32, 0, 1)
    this.daylight = daylight
    this.nightFactor = 1 - daylight

    // sun colour: warm at horizon, white at zenith
    const warm = clamp(1 - sunHeight * 2.4, 0, 1)
    this.sunColor.setRGB(1, lerp(0.95, 0.68, warm), lerp(0.88, 0.42, warm))
    this.sun.color.copy(this.sunColor)
    this.sun.intensity = Math.pow(daylight, 1.2) * 3.1 * (1 - this.cloudiness * 0.55)

    const target = playerPos || camera.position
    this.sun.target.position.set(target.x, 0, target.z)
    this.sun.position.set(target.x + sunDir.x * 260, Math.max(20, sunDir.y * 260), target.z + sunDir.z * 260)
    this.sun.target.updateMatrixWorld()
    this.sun.shadow.camera.updateProjectionMatrix()

    this.hemi.intensity = lerp(0.09, 0.72, daylight) * (1 - this.cloudiness * 0.25)
    this.hemi.color.setRGB(lerp(0.32, 0.72, daylight), lerp(0.4, 0.84, daylight), lerp(0.55, 0.92, daylight))
    this.hemi.groundColor.setRGB(lerp(0.06, 0.36, daylight), lerp(0.06, 0.3, daylight), lerp(0.08, 0.22, daylight))
    this.ambient.intensity = lerp(0.06, 0.16, daylight)
    this.ambient.color.setRGB(0.72, 0.78, 0.9)

    this.moon.intensity = Math.max(0, 1 - daylight * 3) * 0.32
    this.moon.position.set(target.x - sunDir.x * 200, 180, target.z - sunDir.z * 200)

    // sky palette blending
    const u = this.sky.material.uniforms
    const duskFactor = clamp(1 - Math.abs(sunHeight) * 3.2, 0, 1) * (sunHeight > -0.18 ? 1 : 0.3)
    const dayTop = new THREE.Color(0x2f6fbf), dayMid = new THREE.Color(0xa8cbe5), dayBot = new THREE.Color(0xe4dccb)
    const setTop = new THREE.Color(0x2c3b6d), setMid = new THREE.Color(0xd77a50), setBot = new THREE.Color(0xf0b878)
    const nightTop = new THREE.Color(0x050a17), nightMid = new THREE.Color(0x0a1730), nightBot = new THREE.Color(0x111a2c)
    const top = nightTop.clone().lerp(dayTop, daylight).lerp(setTop, duskFactor * 0.75)
    const mid = nightMid.clone().lerp(dayMid, daylight).lerp(setMid, duskFactor * 0.85)
    const bot = nightBot.clone().lerp(dayBot, daylight).lerp(setBot, duskFactor)
    u.top.value.copy(top)
    u.mid.value.copy(mid)
    u.bottom.value.copy(bot)
    u.sunDir.value.copy(sunDir)
    u.sunColor.value.copy(this.sunColor)
    u.sunIntensity.value = daylight
    u.night.value = this.nightFactor

    // fog colour follows horizon
    this.scene.fog.color.copy(bot).lerp(mid, 0.4)
    if (this.renderer) this.renderer.setClearColor(this.scene.fog.color)

    // environment intensity + map
    this.scene.environmentIntensity = lerp(0.06, 0.55, daylight)
    if (sunHeight > 0.12) this.setEnvMap('day')
    else if (sunHeight > -0.12) this.setEnvMap('dusk')
    else this.setEnvMap('night')

    // sky follows camera & sun sprites
    this.sky.position.set(camera.position.x, 0, camera.position.z)
    this.stars.position.set(camera.position.x, 0, camera.position.z)
    this.stars.material.opacity = clamp(this.nightFactor * 1.4 - 0.25, 0, 0.95)
    this.sunSprite.position.set(camera.position.x + sunDir.x * 1750, sunDir.y * 1750, camera.position.z + sunDir.z * 1750)
    this.sunSprite.material.opacity = daylight * (1 - this.cloudiness * 0.7)
    this.sunSprite.material.color.copy(this.sunColor)
    const moonDir = sunDir.clone().negate()
    this.moonSprite.position.set(camera.position.x + moonDir.x * 1600, Math.abs(moonDir.y) * 1600 + 100, camera.position.z + moonDir.z * 1600)
    this.moonSprite.material.opacity = this.nightFactor * 0.95

    // clouds
    this.cloudGroup.position.set(camera.position.x, 0, camera.position.z)
    const cloudColor = new THREE.Color(0xffffff).lerp(this.scene.fog.color, this.nightFactor * 0.5)
    cloudColor.lerp(new THREE.Color(0xffb07a), duskFactor * 0.5)
    for (const c of this.clouds) {
      c.position.x += c.userData.speed * dt
      if (c.position.x > 1500) c.position.x = -1500
      c.material.color.copy(cloudColor)
      c.material.opacity = 0.25 + this.cloudiness * 0.65
    }

    // rain
    this.rain.visible = this.rainAmount > 0.04
    this.rain.material.opacity = this.rainAmount * 0.75
    if (this.rain.visible) {
      const arr = this.rain.geometry.attributes.position.array
      for (let i = 0; i < arr.length / 3; i++) {
        arr[i * 3 + 1] -= this.rainSpeeds[i] * dt * (0.7 + this.rainAmount)
        arr[i * 3] += this.wind * dt * 3
        if (arr[i * 3 + 1] < 0) {
          arr[i * 3 + 1] = 45 + this.rng() * 20
          arr[i * 3] = (this.rng() - 0.5) * 130
          arr[i * 3 + 2] = (this.rng() - 0.5) * 130
        }
      }
      this.rain.geometry.attributes.position.needsUpdate = true
      this.rain.position.set(camera.position.x, 0, camera.position.z)
    }

    // lightning
    if (this.weather === 'storm') {
      this.lightningTimer -= dt
      if (this.lightningTimer <= 0) {
        this.lightningTimer = 3 + this.rng() * 7
        this.flash = 1
        window.dispatchEvent(new CustomEvent('gta:thunder'))
      }
    }
    this.flash = Math.max(0, this.flash - dt * 3.2)
    if (this.flash > 0) {
      this.hemi.intensity += this.flash * 2.2
      this.sky.material.uniforms.top.value.lerp(new THREE.Color(0xdfe6ff), this.flash * 0.8)
      this.sky.material.uniforms.mid.value.lerp(new THREE.Color(0xdfe6ff), this.flash * 0.8)
    }

    // puddle / wet look
    const wet = this.rainAmount
    this.scene.traverse(o => {
      if (o.material && o.material === undefined) return
    })
    return this
  }

  get isNight() { return this.daylight < 0.25 }
  get timeString() {
    const h = Math.floor(this.timeOfDay), m = Math.floor((this.timeOfDay % 1) * 60)
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
  }
}
