import * as THREE from 'three'
import { canvasTexture, noiseOverlay, grime, mulberry32 } from '../core/utils.js'

const rng = mulberry32(90210)

// ---------------- facade drawing ----------------
const WALLS = ['#d9d2c5', '#cfc4b2', '#e3ddd2', '#c9bda9', '#b9b2a6', '#e8e2d6', '#c4b39a']
const WINDOW_GLASS = ['#26323a', '#2d3b44', '#1d272e', '#33434b']

function drawFacade(ctx, w, h, opts) {
  const { cols = 3, rows = 4, wall, lit = false, balcony = true, style = 'res' } = opts
  ctx.fillStyle = wall
  ctx.fillRect(0, 0, w, h)
  noiseOverlay(ctx, w, h, rng, 3200, 0.055)
  grime(ctx, w, h, rng, 10, 0.035)

  const cw = w / cols, ch = h / rows
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = c * cw, cy = r * ch
      const winW = cw * (style === 'modern' ? 0.74 : 0.52)
      const winH = ch * (style === 'modern' ? 0.62 : 0.5)
      const x = cx + (cw - winW) / 2
      const y = cy + ch * 0.22
      // frame / recess
      ctx.fillStyle = 'rgba(35,30,25,0.35)'
      ctx.fillRect(x - 3, y - 3, winW + 6, winH + 6)
      if (lit) {
        const on = rng() > 0.55
        if (!on) { ctx.fillStyle = '#1a1d20'; ctx.fillRect(x, y, winW, winH); continue }
        const warm = rng() > 0.25
        const g = ctx.createLinearGradient(x, y, x, y + winH)
        if (warm) { g.addColorStop(0, '#ffd79a'); g.addColorStop(1, '#ffad5a') }
        else { g.addColorStop(0, '#cfe6ff'); g.addColorStop(1, '#7fb1d9') }
        ctx.fillStyle = g
        ctx.fillRect(x, y, winW, winH)
        if (rng() > 0.5) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x, y, winW * (0.2 + rng() * 0.5), winH) }
      } else {
        const g = ctx.createLinearGradient(x, y, x + winW, y + winH)
        g.addColorStop(0, '#7f99a8'); g.addColorStop(0.35, '#33464f'); g.addColorStop(1, '#1d2b33')
        ctx.fillStyle = g
        ctx.fillRect(x, y, winW, winH)
        // pane split
        ctx.fillStyle = 'rgba(220,220,210,0.25)'
        ctx.fillRect(x + winW / 2 - 1, y, 2, winH)
        // reflection streak
        ctx.fillStyle = 'rgba(255,255,255,0.07)'
        ctx.beginPath(); ctx.moveTo(x, y + winH * 0.75); ctx.lineTo(x + winW * 0.6, y); ctx.lineTo(x + winW * 0.8, y); ctx.lineTo(x, y + winH); ctx.fill()
        ctx.fillStyle = 'rgba(20,16,12,0.35)'
        ctx.fillRect(x, y + winH, winW + 6, 4)
      }
      if (balcony && style !== 'modern' && r % 2 === 0 && !lit) {
        ctx.fillStyle = 'rgba(40,38,34,0.5)'
        ctx.fillRect(cx + cw * 0.12, cy + ch * 0.75, cw * 0.76, 3)
        ctx.fillStyle = 'rgba(220,215,205,0.4)'
        ctx.fillRect(cx + cw * 0.12, cy + ch * 0.75 - 7, cw * 0.76, 2)
      }
      if (style === 'res' && !lit && rng() > 0.6) {
        // AC unit
        ctx.fillStyle = '#b9b6ad'; ctx.fillRect(x + winW * 0.1, y + winH + 6, winW * 0.3, 9)
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + winW * 0.12, y + winH + 8, winW * 0.26, 3)
      }
    }
    if (style === 'modern' && !lit) {
      ctx.fillStyle = 'rgba(255,255,255,0.10)'
      ctx.fillRect(0, r * ch, w, 2)
    }
  }
}

function facadeTexture(style, wall) {
  const map = canvasTexture(512, 512, ctx => drawFacade(ctx, 512, 512, { style, wall, lit: false }))
  const em = canvasTexture(512, 512, ctx => drawFacade(ctx, 512, 512, { style, wall: '#000000', lit: true }), { srgb: true })
  return { map, em }
}

function storefrontTexture(variant = 0) {
  return canvasTexture(512, 192, (ctx, w, h) => {
    const bands = ['#c62828', '#1b5e20', '#0d47a1', '#ef6c00', '#6a1b9a', '#00838f']
    const band = bands[variant % bands.length]
    ctx.fillStyle = '#8f8a80'; ctx.fillRect(0, 0, w, h)
    noiseOverlay(ctx, w, h, rng, 900, 0.06)
    // sign band
    ctx.fillStyle = '#1c1c1e'; ctx.fillRect(6, 8, w - 12, h * 0.28)
    ctx.fillStyle = band; ctx.fillRect(10, 12, w - 20, h * 0.2)
    ctx.fillStyle = 'rgba(255,255,255,0.88)'
    ctx.font = 'bold 24px Arial'
    const labels = ['MERCADO', 'FARMÁCIA', 'PADARIA', 'LANCHONETE', 'ACADEMIA', 'BANCO']
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(labels[variant % labels.length], w / 2, h * 0.15)
    // glazing
    const gy = h * 0.36
    const gg = ctx.createLinearGradient(0, gy, 0, h)
    gg.addColorStop(0, '#39525c'); gg.addColorStop(0.45, '#22343c'); gg.addColorStop(1, '#151f25')
    ctx.fillStyle = gg; ctx.fillRect(14, gy, w - 28, h - gy - 10)
    // reflections
    ctx.fillStyle = 'rgba(190,220,235,0.16)'
    ctx.beginPath(); ctx.moveTo(20, h); ctx.lineTo(w * 0.42, gy); ctx.lineTo(w * 0.55, gy); ctx.lineTo(20, h - 20); ctx.fill()
    // mullions + door
    ctx.fillStyle = '#22282c'
    for (let i = 1; i < 4; i++) ctx.fillRect(14 + (w - 28) * i / 4 - 3, gy, 6, h - gy - 10)
    ctx.fillStyle = 'rgba(255,205,120,0.75)'
    ctx.fillRect(w - 48, h * 0.5, 30, h * 0.34)
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3
    ctx.strokeRect(14, h * 0.42, w - 28, h * 0.53)
    grime(ctx, w, h, rng, 4, 0.045)
  })
}

function asphaltTexture() {
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#2f3033'; ctx.fillRect(0, 0, w, h)
    noiseOverlay(ctx, w, h, rng, 16000, 0.16)
    for (let i = 0; i < 34; i++) {
      ctx.strokeStyle = `rgba(15,15,17,${0.18 + rng() * 0.25})`
      ctx.lineWidth = 0.6 + rng() * 1.4
      ctx.beginPath()
      let x = rng() * w, y = rng() * h
      ctx.moveTo(x, y)
      for (let j = 0; j < 4; j++) { x += (rng() - 0.5) * 60; y += (rng() - 0.5) * 60; ctx.lineTo(x, y) }
      ctx.stroke()
    }
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = `rgba(90,90,95,${0.04 + rng() * 0.05})`
      ctx.fillRect(rng() * w, rng() * h, 40 + rng() * 100, 20 + rng() * 60)
    }
  })
}

function sidewalkTexture() {
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#a7a49c'; ctx.fillRect(0, 0, w, h)
    noiseOverlay(ctx, w, h, rng, 12000, 0.10)
    const n = 4, s = w / n
    ctx.strokeStyle = 'rgba(70,68,64,0.55)'; ctx.lineWidth = 2
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(i * s, 0); ctx.lineTo(i * s, h); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(0, i * s); ctx.lineTo(w, i * s); ctx.stroke()
    }
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = `rgba(60,58,54,${0.04 + rng() * 0.08})`
      ctx.beginPath(); ctx.arc(rng() * w, rng() * h, 5 + rng() * 30, 0, Math.PI * 2); ctx.fill()
    }
    grime(ctx, w, h, rng, 6, 0.03)
  })
}

function grassTexture(dark = false) {
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = dark ? '#3f5b2c' : '#547a35'; ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 14000; i++) {
      const g = 60 + rng() * 90
      ctx.fillStyle = `rgba(${Math.floor(g * 0.55)},${Math.floor(g)},${Math.floor(g * 0.35)},${0.25 + rng() * 0.4})`
      ctx.fillRect(rng() * w, rng() * h, 1, 1 + rng() * 3)
    }
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = `rgba(40,60,25,${0.04 + rng() * 0.08})`
      ctx.beginPath(); ctx.arc(rng() * w, rng() * h, 10 + rng() * 50, 0, Math.PI * 2); ctx.fill()
    }
  })
}

function sandTexture() {
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#d9c49a'; ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 20000; i++) {
      const v = 170 + rng() * 70
      ctx.fillStyle = `rgba(${v},${v * 0.92},${v * 0.75},${0.25 + rng() * 0.3})`
      ctx.fillRect(rng() * w, rng() * h, 1.4, 1.4)
    }
    for (let i = 0; i < 26; i++) {
      ctx.strokeStyle = 'rgba(150,125,90,0.12)'; ctx.lineWidth = 3 + rng() * 8
      ctx.beginPath(); ctx.arc(rng() * w, rng() * h, 30 + rng() * 80, 0, Math.PI); ctx.stroke()
    }
  })
}

function plasterTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h)
    noiseOverlay(ctx, w, h, rng, 5000, 0.16)
    grime(ctx, w, h, rng, 8, 0.05)
    ctx.strokeStyle = 'rgba(80,70,60,0.16)'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(0, h * 0.7); ctx.lineTo(w * 0.4, h * 0.72); ctx.lineTo(w * 0.6, h * 0.68); ctx.lineTo(w, h * 0.73); ctx.stroke()
  })
}

function windowLightsAtlas() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 60; i++) {
      if (rng() > 0.5) continue
      ctx.fillStyle = rng() > 0.25 ? '#ffcf8a' : '#a9d6ff'
      ctx.fillRect(rng() * w, rng() * h, 3, 4)
    }
  })
}

// ---------------- materials ----------------
export function createMaterials() {
  const asphalt = asphaltTexture()
  asphalt.repeat.set(1, 1)
  const resA = facadeTexture('res', WALLS[0])
  const resB = facadeTexture('res', WALLS[2])
  const resC = facadeTexture('res', WALLS[4])
  const modern = facadeTexture('modern', WALLS[6])
  const store = [0, 1, 2, 3, 4, 5].map(storefrontTexture)
  const glassTex = canvasTexture(512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#9fc3d8'); g.addColorStop(0.4, '#4d7186'); g.addColorStop(1, '#2c4658')
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = 'rgba(15,30,38,0.65)'; ctx.lineWidth = 4
    for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(i * w / 8, 0); ctx.lineTo(i * w / 8, h); ctx.stroke() }
    for (let i = 0; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(0, i * h / 12); ctx.lineTo(w, i * h / 12); ctx.stroke() }
    ctx.fillStyle = 'rgba(255,255,255,0.18)'
    ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w * 0.7, 0); ctx.lineTo(w * 0.9, 0); ctx.lineTo(0, h * 0.9); ctx.fill()
  })
  const glassEm = canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h)
    const cw = w / 8, ch = h / 12
    for (let r = 0; r < 12; r++) for (let c = 0; c < 8; c++) {
      if (rng() > 0.82) { ctx.fillStyle = '#bcd9ff'; ctx.fillRect(c * cw + 4, r * ch + 4, cw - 8, ch - 8) }
    }
  })
  const plaster = plasterTexture()
  const grassTex = grassTexture()
  const sand = sandTexture()
  const sidewalk = sidewalkTexture()
  const grassDark = grassTexture(true)

  const M = {}
  M.road = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.82, metalness: 0.05, color: 0xffffff })
  M.roadWet = new THREE.MeshStandardMaterial({ map: asphalt, roughness: 0.28, metalness: 0.45, color: 0xb9c2c7 })
  M.sidewalk = new THREE.MeshStandardMaterial({ map: sidewalk, roughness: 0.9, metalness: 0.0 })
  M.curb = new THREE.MeshStandardMaterial({ color: 0xcfccc4, roughness: 0.85 })
  M.grass = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.95 })
  M.grassDark = new THREE.MeshStandardMaterial({ map: grassDark, roughness: 0.95 })
  M.sand = new THREE.MeshStandardMaterial({ map: sand, roughness: 1 })
  M.dirt = new THREE.MeshStandardMaterial({ color: 0x8a6f4b, roughness: 1 })
  M.concrete = new THREE.MeshStandardMaterial({ color: 0xb8b5ad, roughness: 0.85 })
  M.concreteDark = new THREE.MeshStandardMaterial({ color: 0x8c8981, roughness: 0.85 })
  M.roof = new THREE.MeshStandardMaterial({ color: 0x6d6a65, roughness: 0.9 })
  M.roofTile = new THREE.MeshStandardMaterial({ color: 0x9b5a41, roughness: 0.95 })
  M.metal = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.4, metalness: 0.8 })
  M.metalDark = new THREE.MeshStandardMaterial({ color: 0x30353a, roughness: 0.5, metalness: 0.7 })
  M.white = new THREE.MeshStandardMaterial({ color: 0xf0efe9, roughness: 0.7 })
  M.marking = new THREE.MeshStandardMaterial({ color: 0xe8e6da, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 })
  M.yellow = new THREE.MeshStandardMaterial({ color: 0xe8b53a, roughness: 0.65 })
  M.trunk = new THREE.MeshStandardMaterial({ color: 0x584434, roughness: 0.95 })
  M.palmTrunk = new THREE.MeshStandardMaterial({ color: 0x8d7a5e, roughness: 0.95 })
  M.leaf = new THREE.MeshStandardMaterial({ color: 0x355f2a, roughness: 0.9 })
  M.leafPalm = new THREE.MeshStandardMaterial({ color: 0x3f7a31, roughness: 0.9, side: THREE.DoubleSide })
  M.leafLight = new THREE.MeshStandardMaterial({ color: 0x4d7d35, roughness: 0.9 })
  M.rock = new THREE.MeshStandardMaterial({ color: 0x777b72, roughness: 0.95 })
  M.rockDark = new THREE.MeshStandardMaterial({ color: 0x5c625c, roughness: 0.95 })

  const facadeMats = [resA, resB, resC, modern]
  M.facades = facadeMats.map(({ map, em }) => new THREE.MeshStandardMaterial({
    map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: 0.0, vertexColors: true,
    roughness: 0.75, metalness: 0.05,
  }))
  M.glass = new THREE.MeshStandardMaterial({
    map: glassTex, emissiveMap: glassEm, emissive: 0xbfd8ff, emissiveIntensity: 0.0,
    roughness: 0.16, metalness: 0.85, color: 0x9fb9c9, envMapIntensity: 1.5,
  })
  M.glassDark = new THREE.MeshStandardMaterial({ color: 0x1c2b33, roughness: 0.15, metalness: 0.9 })
  M.stores = store.map(t => new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, metalness: 0.15 }))
  M.plaster = new THREE.MeshStandardMaterial({ map: plaster, vertexColors: true, roughness: 0.95 })
  M.favelaColors = [0xd9a7a0, 0xa9c4b8, 0xe0c58c, 0x9fb2cc, 0xd7b8d2, 0xe8e0c9, 0xbfa27a, 0xb0c9a2]
  M.awningColors = [0xc0392b, 0x27ae60, 0x2980b9, 0xf39c12, 0x8e44ad, 0x16a085, 0xd35400]
  M.sign = (text, bg = '#0d47a1', fg = '#ffffff') => new THREE.MeshStandardMaterial({
    map: canvasTexture(512, 160, (ctx, w, h) => {
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6; ctx.strokeRect(8, 8, w - 16, h - 16)
      ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.font = 'bold 64px Arial'; ctx.fillText(text, w / 2, h / 2 + 4)
    }, { repeat: false }),
    roughness: 0.6,
  })
  M.graffiti = [0, 1, 2].map(i => new THREE.MeshStandardMaterial({
    map: canvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = ['#b04a3a', '#557a9a', '#c8a24a'][i]; ctx.fillRect(0, 0, w, h)
      ctx.globalAlpha = 0.9
      for (let k = 0; k < 7; k++) {
        ctx.strokeStyle = ['#ffe066', '#ffffff', '#ff6b6b', '#4ecdc4'][Math.floor(rng() * 4)]
        ctx.lineWidth = 8 + rng() * 22
        ctx.beginPath()
        ctx.moveTo(rng() * w, rng() * h)
        ctx.bezierCurveTo(rng() * w, rng() * h, rng() * w, rng() * h, rng() * w, rng() * h)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = 'bold 40px Arial'
      ctx.fillText(['PAZ', 'BRASIL', 'FAVELA'][i], 20 + rng() * 200, h - 20)
      noiseOverlay(ctx, w, h, rng, 1200, 0.08)
    }),
    roughness: 0.9,
  }))
  M.windowLights = new THREE.MeshBasicMaterial({ map: windowLightsAtlas(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })

  // interior materials
  M.floorWood = new THREE.MeshStandardMaterial({ map: canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#8b5e3c'; ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 32) {
      ctx.fillStyle = `rgba(60,32,14,${0.25 + rng() * 0.2})`; ctx.fillRect(0, y, w, 3)
      ctx.fillStyle = `rgba(255,210,160,${0.03 + rng() * 0.05})`; ctx.fillRect(0, y + 4, w, 24)
    }
    noiseOverlay(ctx, w, h, rng, 4000, 0.06)
  }), roughness: 0.8 })
  M.floorTile = new THREE.MeshStandardMaterial({ map: canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#e6e2d8'; ctx.fillRect(0, 0, w, h)
    const s = 64; ctx.strokeStyle = 'rgba(100,98,90,0.45)'; ctx.lineWidth = 2
    for (let i = 0; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(i * s, 0); ctx.lineTo(i * s, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * s); ctx.lineTo(w, i * s); ctx.stroke() }
    noiseOverlay(ctx, w, h, rng, 3000, 0.04)
  }), roughness: 0.45 })
  M.wall = new THREE.MeshStandardMaterial({ color: 0xe9e2d4, roughness: 0.92 })
  M.wallBlue = new THREE.MeshStandardMaterial({ color: 0x9db8c4, roughness: 0.92 })
  M.wallGreen = new THREE.MeshStandardMaterial({ color: 0xa8bfa3, roughness: 0.92 })
  M.counter = new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.5 })
  M.wood = new THREE.MeshStandardMaterial({ color: 0x7a5433, roughness: 0.85 })
  M.fabric = new THREE.MeshStandardMaterial({ color: 0x4f6c7a, roughness: 1 })
  M.fabricRed = new THREE.MeshStandardMaterial({ color: 0x8c3b34, roughness: 1 })
  M.tv = new THREE.MeshStandardMaterial({ color: 0x0a0d10, emissive: 0x3a6a8a, emissiveIntensity: 0.8, roughness: 0.2, metalness: 0.4 })
  M.glow = new THREE.MeshBasicMaterial({ color: 0xfff3d6 })

  return M
}

export function makeSkyDome() {
  const geo = new THREE.SphereGeometry(2400, 32, 16)
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color('#3a7bd5') },
      mid: { value: new THREE.Color('#bfd9ec') },
      bottom: { value: new THREE.Color('#e8d3b0') },
      sunDir: { value: new THREE.Vector3(0, 0.4, -1) },
      sunColor: { value: new THREE.Color('#fff2cc') },
      sunIntensity: { value: 1 },
      night: { value: 0 },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 top; uniform vec3 mid; uniform vec3 bottom;
      uniform vec3 sunDir; uniform vec3 sunColor; uniform float sunIntensity; uniform float night;
      varying vec3 vDir;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 col = mix(bottom, mid, smoothstep(0.0, 0.22, h));
        col = mix(col, top, smoothstep(0.16, 0.8, h));
        float sd = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
        col += sunColor * pow(sd, 220.0) * sunIntensity * 7.0;
        col += sunColor * pow(sd, 6.0) * sunIntensity * 0.30;
        // horizon haze
        col += vec3(0.13, 0.10, 0.08) * pow(1.0 - h, 6.0) * (1.0 - night * 0.8);
        gl_FragColor = vec4(col, 1.0);
      }`,
  })
  const m = new THREE.Mesh(geo, mat)
  m.frustumCulled = false
  m.renderOrder = -10
  return m
}
