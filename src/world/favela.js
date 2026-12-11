import * as THREE from 'three'
import { merge, addBox, hillHeight, colorize, FAVELA_CENTER } from './layout.js'
import { canvasTexture, mulberry32 } from '../core/utils.js'

// Procedural hillside community: stacked self-built houses, stairs, wires and lights.
export function buildFavela(world, group) {
  const { M } = world
  const rng = mulberry32(4242)
  const plaster = []
  const roofs = []
  const dark = []
  const woods = []
  const tanks = []
  const antennas = []
  const stairs = []

  const placed = []
  const fits = (x, z, r) => {
    for (const p of placed) {
      if (Math.hypot(p.x - x, p.z - z) < (p.r + r) * 0.88) return false
    }
    return true
  }

  let attempts = 0
  while (placed.length < 300 && attempts < 5000) {
    attempts++
    const a = rng() * Math.PI * 2
    const rad = Math.sqrt(rng()) * 0.94
    const x = FAVELA_CENTER.x + Math.cos(a) * rad * 168
    const z = FAVELA_CENTER.z + Math.sin(a) * rad * 198
    const y = hillHeight(x, z)
    if (y < 2.2) continue
    const w = 5 + rng() * 5.5
    const d = 5 + rng() * 5.5
    const h = 3 + rng() * 4.5
    if (!fits(x, z, Math.max(w, d) * 0.55)) continue
    placed.push({ x, z, r: Math.max(w, d) * 0.55 })

    const col = M.favelaColors[Math.floor(rng() * M.favelaColors.length)]
    const floors = rng() > 0.72 ? 2 : 1
    for (let f = 0; f < floors; f++) {
      const fy = y + f * h
      addBox(plaster, w * (1 - f * 0.04), h, d * (1 - f * 0.04), x, fy + h / 2, z, 0, col, 4)
      // window holes (dark glass)
      const ww = Math.min(1.8, w * 0.3), wh = 1.1
      const side = rng() > 0.5 ? 1 : -1
      addBox(dark, ww, wh, 0.12, x + side * (w * 0.22), fy + h * 0.58, z + d / 2 * (1 - f * 0.04) + 0.03, 0, 0x1a2228, 2)
      addBox(dark, ww, wh, 0.12, x - side * (w * 0.2), fy + h * 0.55, z - d / 2 + 0.03, 0, 0x1a2228, 2)
      if (rng() > 0.35) addBox(woods, 0.95, 2.05, 0.1, x - w * 0.25, fy + 1.05, z + d / 2 + 0.04, 0, 0x5a3d28, 2)
      if (rng() > 0.78) addBox(tanks, 1.1, 0.8, 1.1, x + w * 0.25, fy + h + 0.4, z - d * 0.2, 0, 0x5f8fae, 2)
      if (rng() > 0.85) addBox(antennas, 0.06, 2.4, 0.06, x - w * 0.2, fy + h + 1.2, z, 0, 0x2b2b2b, 2)
    }
    // roof slab
    addBox(roofs, w * 1.04, 0.22, d * 1.04, x, y + h * floors + 0.11, z, 0, rng() > 0.6 ? 0x8f897d : 0x9b5a41, 4)
    addBox(roofs, w * 0.35, 0.3, d * 0.35, x + w * 0.2, y + h * floors + 0.32, z - d * 0.2, 0, 0x777168, 3)
    // doors + steps
    addBox(stairs, 1.3, 0.28, 1.1, x, y + 0.14, z + d / 2 + 0.8, 0, 0xa29c90, 2)
    addBox(stairs, 1.3, 0.14, 0.9, x, y + 0.07, z + d / 2 + 1.7, 0, 0x8f897d, 2)

    // house collider
    world.addCollider(x, z, w / 2, d / 2)
  }

  const plasterMesh = merge(plaster, M.plaster)
  const roofMesh = merge(roofs, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }))
  const darkMesh = merge(dark, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.4 }))
  const woodMesh = merge(woods, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }))
  const tankMesh = merge(tanks, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }))
  const antennaMesh = merge(antennas, new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6 }))
  const stairMesh = merge(stairs, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }))
  for (const m of [plasterMesh, roofMesh, darkMesh, woodMesh, tankMesh, antennaMesh, stairMesh]) if (m) group.add(m)

  // main staircase up the hill
  const pathSteps = []
  for (let i = 0; i < 44; i++) {
    const t = i / 44
    const x = FAVELA_CENTER.x + 30 - t * 22
    const z = FAVELA_CENTER.z + 150 - t * 250
    const y = hillHeight(x, z)
    addBox(pathSteps, 4.2, 0.25, 2.4, x, y + 0.12, z, 0, 0xb9b3a6, 3)
  }
  const pathMesh = merge(pathSteps, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }))
  if (pathMesh) group.add(pathMesh)

  // graffiti on the lower walls facing the street
  const graffitiGeo = []
  for (let i = 0; i < 16; i++) {
    const a = rng() * Math.PI * 2
    const x = FAVELA_CENTER.x + Math.cos(a) * (120 + rng() * 60)
    const z = FAVELA_CENTER.z + Math.sin(a) * (150 + rng() * 60)
    const y = hillHeight(x, z)
    if (y > 24) continue
    const g = new THREE.PlaneGeometry(7 + rng() * 5, 3 + rng() * 2)
    g.rotateY(a + Math.PI)
    g.translate(x, y + 2, z)
    graffitiGeo.push(g)
  }
  if (graffitiGeo.length) {
    const gm = new THREE.Mesh(merge(graffitiGeo, M.graffiti[0]).geometry, M.graffiti[0])
    group.add(gm)
  }

  // electric wires
  const wirePts = []
  const poles = []
  for (let i = 0; i < 34; i++) {
    const x = FAVELA_CENTER.x - 150 + rng() * 320
    const z = FAVELA_CENTER.z - 180 + rng() * 380
    const y = hillHeight(x, z) + 7 + rng() * 4
    poles.push(new THREE.Vector3(x, y, z))
  }
  for (let i = 0; i < poles.length - 1; i++) {
    const a = poles[i], b = poles[(i + 1) % poles.length]
    for (let k = 0; k < 4; k++) {
      wirePts.push(a.x, a.y, a.z, b.x, b.y - k * 0.15, b.z)
    }
  }
  const wireGeo = new THREE.BufferGeometry()
  wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(wirePts, 3))
  const wires = new THREE.LineSegments(wireGeo, new THREE.LineBasicMaterial({ color: 0x181818, transparent: true, opacity: 0.8 }))
  group.add(wires)

  // warm window lights visible at night
  const lightPos = []
  for (let i = 0; i < 160; i++) {
    const p = placed[Math.floor(rng() * placed.length)]
    if (!p) continue
    lightPos.push(p.x + (rng() - 0.5) * 4, hillHeight(p.x, p.z) + 2 + rng() * 5, p.z + (rng() - 0.5) * 4)
  }
  const lightGeo = new THREE.BufferGeometry()
  lightGeo.setAttribute('position', new THREE.Float32BufferAttribute(lightPos, 3))
  const glowTex = canvasTexture(64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,220,150,1)')
    g.addColorStop(0.35, 'rgba(255,170,70,0.7)')
    g.addColorStop(1, 'rgba(255,150,50,0)')
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
  }, { repeat: false })
  const glowMat = new THREE.PointsMaterial({ map: glowTex, color: 0xffc47a, size: 4.5, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
  const glow = new THREE.Points(lightGeo, glowMat)
  group.add(glow)
  world.favelaLights = glowMat

  // favela sign
  const signMat = M.sign('ROCINHA', '#c0392b')
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(18, 5), signMat)
  sign.position.set(FAVELA_CENTER.x - 128, hillHeight(FAVELA_CENTER.x - 128, FAVELA_CENTER.z + 120) + 7, FAVELA_CENTER.z + 120)
  sign.rotation.y = Math.PI / 2.4
  group.add(sign)
}
