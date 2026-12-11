import * as THREE from 'three'

// ---------- deterministic random ----------
export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt))
export const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz)
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)]
export const fmtBRL = (n) => 'R$ ' + Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// ---------- canvas textures ----------
export function canvasTexture(w, h, draw, { repeat = true, srgb = true, aniso = 8 } = {}) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const ctx = c.getContext('2d')
  draw(ctx, w, h)
  const tex = new THREE.CanvasTexture(c)
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace
  if (repeat) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping }
  tex.anisotropy = aniso
  tex.needsUpdate = true
  return tex
}

export function noiseOverlay(ctx, w, h, rng, count = 6000, maxA = 0.08) {
  for (let i = 0; i < count; i++) {
    const v = Math.floor(rng() * 255)
    ctx.fillStyle = `rgba(${v},${v},${v},${rng() * maxA})`
    const r = rng() * 2.2 + 0.4
    ctx.fillRect(rng() * w, rng() * h, r, r)
  }
}

export function grime(ctx, w, h, rng, count = 18, alpha = 0.05) {
  for (let i = 0; i < count; i++) {
    const x = rng() * w, y = rng() * h, r = 20 + rng() * 90
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(20,18,14,${alpha + rng() * alpha})`)
    g.addColorStop(1, 'rgba(20,18,14,0)')
    ctx.fillStyle = g
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
  }
}

// ---------- geometry helpers ----------
export function applyWorldUV(geo, tileU = 4, tileV = 4, offset = 0, baseY = 0) {
  const uv = geo.attributes.uv
  const pos = geo.attributes.position
  const nor = geo.attributes.normal
  // per-face box mapping so windows and tiles stay square on every facade
  for (let i = 0; i < uv.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    const nx = Math.abs(nor.getX(i)), nz = Math.abs(nor.getZ(i))
    const u = nx > nz ? z : x
    uv.setXY(i, u / tileU + offset, (y - baseY) / tileV)
  }
  uv.needsUpdate = true
  return geo
}

export function plane(w, h, mat, x, y, z, rx = -Math.PI / 2, ry = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
  m.position.set(x, y, z)
  m.rotation.x = rx; m.rotation.y = ry
  return m
}

export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
  m.position.set(x, y, z)
  return m
}

export function addBoxTo(list, w, h, d, x, y, z, rot = 0) {
  const g = new THREE.BoxGeometry(w, h, d)
  const m = new THREE.Matrix4()
  m.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(1, 1, 1))
  g.applyMatrix4(m)
  list.push(g)
}

export function cylinderTo(list, rt, rb, h, seg, x, y, z, rotY = 0, rotZ = 0) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg)
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rotY, rotZ)),
    new THREE.Vector3(1, 1, 1)
  )
  g.applyMatrix4(m)
  list.push(g)
}

export function sphereTo(list, r, x, y, z, sx = 1, sy = 1, sz = 1, seg = 10) {
  const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 2))
  g.scale(sx, sy, sz)
  g.translate(x, y, z)
  list.push(g)
}

export function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3) }

// world time formatting
export function timeString(hours) {
  const h = Math.floor(hours) % 24
  const m = Math.floor((hours % 1) * 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function weatherLabel(w) {
  return ({ clear: 'Céu limpo', cloudy: 'Nublado', rain: 'Chuva', storm: 'Tempestade', fog: 'Neblina' })[w] || w
}

export const DISTRICTS = [
  { id: 'centro', name: 'Centro — São Paulo', short: 'Centro', color: '#f5c542' },
  { id: 'paulista', name: 'Avenida Paulista', short: 'Paulista', color: '#ffd966' },
  { id: 'copacabana', name: 'Copacabana', short: 'Copacabana', color: '#5ec8e5' },
  { id: 'rocinha', name: 'Morro da Rocinha', short: 'Rocinha', color: '#ff8b5e' },
  { id: 'jardins', name: 'Jardins', short: 'Jardins', color: '#8fd694' },
  { id: 'interior', name: 'Interior — Fazenda Boa Vista', short: 'Interior', color: '#c7a76c' },
  { id: 'porto', name: 'Porto de Santos', short: 'Porto', color: '#9aa7b5' },
  { id: 'lagoa', name: 'Lagoa Azul', short: 'Lagoa', color: '#5e9ee5' },
]
