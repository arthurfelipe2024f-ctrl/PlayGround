import * as THREE from 'three'
import { merge, addBox, colorize, GRID_LINES, FAVELA_CENTER, LAKE_CENTER, hillHeight } from './layout.js'
import { canvasTexture, mulberry32 } from '../core/utils.js'

export function buildProps(world, group) {
  const { M } = world
  const rng = mulberry32(5150)

  buildTrees(world, group, rng)
  buildLamps(world, group, rng)
  buildFurniture(world, group, rng)
  buildBillboards(world, group)
  buildPuddles(world, group, rng)
  buildConstruction(world, group)
}

function treeGeometry() {
  const parts = []
  const trunk = new THREE.CylinderGeometry(0.16, 0.24, 2.8, 6).translate(0, 1.4, 0)
  colorize(trunk, 0x5a4433)
  parts.push(trunk)
  const blobs = [
    [0, 3.5, 0, 1.8, 0x376b2c], [-1.1, 3.1, 0.35, 1.25, 0x2f5d27], [1.0, 3.2, -0.4, 1.3, 0x427a33],
    [0.2, 4.4, 0.2, 1.25, 0x3f7330],
  ]
  for (const [x, y, z, r, c] of blobs) {
    const g = new THREE.SphereGeometry(r, 8, 6)
    g.translate(x, y, z)
    colorize(g, c)
    parts.push(g)
  }
  return merge(parts, null).geometry
}

function palmGeometry() {
  const parts = []
  let y = 0
  for (let i = 0; i < 5; i++) {
    const seg = new THREE.CylinderGeometry(0.16 - i * 0.012, 0.2 - i * 0.012, 1.5, 6)
    seg.translate(i * 0.08, y + 0.75, 0)
    colorize(seg, i % 2 ? 0x9a8766 : 0x8a7758)
    parts.push(seg)
    y += 1.5
  }
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2
    const leaf = new THREE.SphereGeometry(1, 6, 4)
    leaf.scale(2.6, 0.09, 0.42)
    leaf.rotateZ(-0.32)
    leaf.rotateY(a)
    leaf.translate(Math.cos(a) * 2.3 + 0.4, y + 0.2, Math.sin(a) * 2.3)
    colorize(leaf, i % 2 ? 0x3d7a2f : 0x4b8a37)
    parts.push(leaf)
  }
  const nuts = new THREE.SphereGeometry(0.22, 6, 5)
  nuts.translate(0.3, y - 0.2, 0.1)
  colorize(nuts, 0x6b4c2a)
  parts.push(nuts)
  return merge(parts, null).geometry
}

function buildTrees(world, group, rng) {
  const { M } = world
  const treeGeo = treeGeometry()
  const palmGeo = palmGeometry()
  const treePositions = []
  const palmPositions = []

  // sidewalk trees
  for (const line of GRID_LINES) {
    for (let z = -520; z <= 520; z += 44) {
      if (Math.abs(z % 120) < 20) continue
      if (rng() > 0.5) treePositions.push({ x: line - 10.4, z: z + rng() * 8, s: 0.8 + rng() * 0.5 })
      if (rng() > 0.5) treePositions.push({ x: line + 10.4, z: z + rng() * 8, s: 0.8 + rng() * 0.5 })
    }
  }
  // park + courtyards
  for (let i = 0; i < 90; i++) {
    const a = rng() * Math.PI * 2
    const r = 90 + rng() * 90
    treePositions.push({ x: LAKE_CENTER.x + Math.cos(a) * r, z: LAKE_CENTER.z + Math.sin(a) * r, s: 0.9 + rng() * 0.8 })
  }
  for (let i = 0; i < 30; i++) {
    treePositions.push({ x: 380 + rng() * 200, z: -180 + rng() * 380, s: 0.8 + rng() * 0.7 })
  }
  for (let i = 0; i < 16; i++) {
    const x = FAVELA_CENTER.x - 170 + rng() * 260
    const z = FAVELA_CENTER.z - 210 + rng() * 340
    treePositions.push({ x, z, s: 0.7 + rng() * 0.5 })
  }
  // palms across the promenade + beach + park
  for (let x = -520; x <= 520; x += 18) {
    palmPositions.push({ x: x + rng() * 4, z: 615 + (rng() > 0.5 ? 9 : 26), s: 0.9 + rng() * 0.4 })
  }
  for (let i = 0; i < 24; i++) {
    palmPositions.push({ x: LAKE_CENTER.x - 120 + rng() * 240, z: LAKE_CENTER.z + (rng() > 0.5 ? -140 : 140), s: 0.8 + rng() * 0.4 })
  }
  for (let i = 0; i < 20; i++) {
    palmPositions.push({ x: 500 + rng() * 200, z: 620 + rng() * 60, s: 0.9 + rng() * 0.5 })
  }

  const treeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 })
  const trees = new THREE.InstancedMesh(treeGeo, treeMat, treePositions.length)
  const dummy = new THREE.Object3D()
  treePositions.forEach((p, i) => {
    dummy.position.set(p.x, p.s > 0 && Math.abs(p.x - FAVELA_CENTER.x) < 220 && Math.abs(p.z - FAVELA_CENTER.z) < 240 ? hillHeight(p.x, p.z) : 0.1, p.z)
    dummy.rotation.y = rng() * Math.PI * 2
    dummy.scale.setScalar(p.s)
    dummy.updateMatrix()
    trees.setMatrixAt(i, dummy.matrix)
  })
  trees.castShadow = true
  trees.receiveShadow = true
  group.add(trees)

  const palmMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide })
  palmMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = world.windUniform
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float sway = sin(uTime * 1.4 + instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11) * pow(max(position.y - 2.0, 0.0), 1.35) * 0.0035;
      transformed.x += sway;
      transformed.z += sway * 0.6;`
    )
  }
  const palms = new THREE.InstancedMesh(palmGeo, palmMat, palmPositions.length)
  palmPositions.forEach((p, i) => {
    dummy.position.set(p.x, 0.1, p.z)
    dummy.rotation.y = rng() * Math.PI * 2
    dummy.scale.setScalar(p.s)
    dummy.updateMatrix()
    palms.setMatrixAt(i, dummy.matrix)
  })
  palms.castShadow = true
  group.add(palms)
  world.palmMesh = palms
}

function buildLamps(world, group, rng) {
  const { M } = world
  const poles = []
  const heads = []
  const glows = []
  const lampPositions = []
  for (const line of GRID_LINES) {
    for (let z = -560; z <= 560; z += 40) {
      if (Math.abs(z % 120) < 16) continue
      for (const side of [-1, 1]) {
        const x = line + side * 9.4
        lampPositions.push({ x, z })
      }
    }
    for (let x = -560; x <= 560; x += 40) {
      if (Math.abs(x % 120) < 16) continue
      for (const side of [-1, 1]) {
        lampPositions.push({ x, z: line + side * 9.4 })
      }
    }
  }
  // promenade lamp posts
  for (let x = -500; x <= 500; x += 50) lampPositions.push({ x, z: 636 })

  for (const p of lampPositions) {
    const pole = new THREE.CylinderGeometry(0.07, 0.11, 5.6, 5)
    pole.translate(p.x, 2.8, p.z)
    poles.push(pole)
    const arm = new THREE.BoxGeometry(1.5, 0.08, 0.08)
    arm.translate(p.x + 0.7, 5.6, p.z)
    poles.push(arm)
    const head = new THREE.BoxGeometry(0.7, 0.22, 0.32)
    head.translate(p.x + 1.3, 5.55, p.z)
    heads.push(head)
    glows.push(p.x + 1.3, 5.4, p.z)
  }
  const poleMesh = merge(poles, new THREE.MeshStandardMaterial({ color: 0x3a3f42, roughness: 0.6, metalness: 0.5 }))
  if (poleMesh) group.add(poleMesh)
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffd98a, emissiveIntensity: 0.25 })
  const headMesh = merge(heads, headMat)
  if (headMesh) group.add(headMesh)
  world.lampHeadMaterial = headMat

  const glowTex = canvasTexture(64, 64, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, 'rgba(255,230,170,0.95)')
    g.addColorStop(0.3, 'rgba(255,185,90,0.45)')
    g.addColorStop(1, 'rgba(255,160,60,0)')
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
  }, { repeat: false })
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(glows, 3))
  const mat = new THREE.PointsMaterial({ map: glowTex, color: 0xffc97a, size: 5, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
  group.add(new THREE.Points(geo, mat))
  world.streetGlowMaterial = mat
}

function buildFurniture(world, group, rng) {
  const { M } = world
  const wood = [], metal = [], concrete = [], glass = []
  // benches along promenade and park
  const benchPositions = []
  for (let x = -480; x <= 480; x += 36) benchPositions.push({ x, z: 628, rot: 0 })
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2
    benchPositions.push({ x: LAKE_CENTER.x + Math.cos(a) * 128, z: LAKE_CENTER.z + Math.sin(a) * 128, rot: -a })
  }
  for (const b of benchPositions) {
    const rot = b.rot
    for (const dx of [-1.2, 1.2]) {
      addBox(metal, 0.1, 0.5, 0.5, b.x + Math.cos(rot) * dx, 0.25, b.z - Math.sin(rot) * dx, rot, 0x3a3f42)
    }
    addBox(wood, 3.2, 0.12, 0.6, b.x, 0.55, b.z, rot, 0x7b5631)
    addBox(wood, 3.2, 0.55, 0.1, b.x - Math.sin(rot) * 0.26, 0.9, b.z - Math.cos(rot) * 0.26, rot, 0x7b5631)
  }
  // trash bins
  for (let i = 0; i < 40; i++) {
    const x = -520 + rng() * 1040
    const z = 612 + rng() * 22
    const bin = new THREE.CylinderGeometry(0.32, 0.28, 0.9, 8).translate(x, 0.55, z)
    colorize(bin, 0x2e6b4a)
    metal.push(bin)
  }
  // bus stops
  for (const [x, z, ry] of [[-58, 612, 0], [300, 612, 0], [25, 118, Math.PI / 2]]) {
    const shelter = new THREE.Group()
    for (const dx of [-2.6, 2.6]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.8, 0.12), M.metalDark)
      post.position.set(dx, 1.4, 0)
      shelter.add(post)
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.15, 1.8), new THREE.MeshStandardMaterial({ color: 0x2b5d7c, roughness: 0.5 }))
    roof.position.set(0, 2.8, 0)
    shelter.add(roof)
    const back = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.1), new THREE.MeshStandardMaterial({ color: 0x8aa9b8, transparent: true, opacity: 0.35, roughness: 0.2, metalness: 0.5, side: THREE.DoubleSide }))
    back.position.set(0, 1.5, -0.7)
    shelter.add(back)
    const bench = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.1, 0.5), M.wood)
    bench.position.set(0, 0.55, -0.3)
    shelter.add(bench)
    const signMat = M.sign('PONTO DE ÔNIBUS', '#2b5d7c')
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.7), signMat)
    sign.position.set(3.4, 2.4, 0)
    sign.rotation.y = ry
    shelter.add(sign)
    shelter.position.set(x, 0.15, z)
    shelter.rotation.y = ry
    group.add(shelter)
  }
  // street vendor carts
  for (const [x, z] of [[-30, 620], [210, 625], [-120, 690]]) {
    const cart = new THREE.Group()
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 1.2), new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.6, metalness: 0.3 }))
    body.position.y = 0.75
    cart.add(body)
    const umb = new THREE.Mesh(new THREE.ConeGeometry(2.2, 0.8, 8), new THREE.MeshStandardMaterial({ color: 0xe8b53a, roughness: 0.9, side: THREE.DoubleSide }))
    umb.position.y = 2.9
    cart.add(umb)
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 5), M.metal)
    pole.position.y = 2
    cart.add(pole)
    for (const dx of [-0.85, 0.85]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.16, 10), M.metalDark)
      wheel.rotation.x = Math.PI / 2
      wheel.position.set(dx, 0.34, 0.7)
      cart.add(wheel)
    }
    cart.position.set(x, 0.1, z)
    group.add(cart)
  }
  // hydrants and bollards
  for (let i = 0; i < 26; i++) {
    const x = -500 + rng() * 1000
    const z = 609 + rng() * 4
    const h = new THREE.CylinderGeometry(0.16, 0.2, 0.7, 7).translate(x, 0.5, z)
    colorize(h, 0xb03a2e)
    concrete.push(h)
  }
  const woodMesh = merge(wood, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }))
  if (woodMesh) group.add(woodMesh)
  const metalMesh = merge(metal, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.4 }))
  if (metalMesh) group.add(metalMesh)
  const concreteMesh = merge(concrete, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }))
  if (concreteMesh) group.add(concreteMesh)
}

function buildBillboards(world, group) {
  const { M } = world
  const ads = [
    { text: 'AÇAÍ DO NORTE', sub: 'O verdadeiro sabor do Pará', bg: '#4a1f6b', fg: '#ffe066', x: -190, z: 610, ry: 0 },
    { text: 'SAMBA NO PEDAÇO', sub: 'Todo sábado na Lapa', bg: '#b3271e', fg: '#ffffff', x: 260, z: 604, ry: 0 },
    { text: 'PIX NA HORA', sub: 'Banco Verde — confiança', bg: '#0f5c46', fg: '#ffe066', x: -330, z: 596, ry: 0 },
    { text: 'GTA BRASIL', sub: 'A vida real é aqui', bg: '#1a1a1a', fg: '#f5c542', x: 80, z: 596, ry: 0 },
  ]
  for (const ad of ads) {
    const tex = canvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = ad.bg; ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = ad.fg
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.font = 'bold 54px Arial'
      ctx.fillText(ad.text, w / 2, h * 0.4)
      ctx.font = '26px Arial'
      ctx.fillStyle = 'rgba(255,255,255,0.85)'
      ctx.fillText(ad.sub, w / 2, h * 0.65)
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 8; ctx.strokeRect(10, 10, w - 20, h - 20)
    }, { repeat: false })
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, emissive: 0x222222, emissiveIntensity: 0.2 })
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), mat)
    panel.position.set(ad.x, 12, ad.z)
    panel.rotation.y = ad.ry + Math.PI
    group.add(panel)
    const frame = new THREE.Mesh(new THREE.BoxGeometry(16.6, 8.6, 0.4), M.metalDark)
    frame.position.set(ad.x, 12, ad.z - 0.25)
    frame.rotation.y = ad.ry
    group.add(frame)
    for (const dx of [-5, 5]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 12, 7), M.metalDark)
      post.position.set(ad.x + dx, 6, ad.z - 0.4)
      group.add(post)
    }
  }
}

function buildPuddles(world, group, rng) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0x18242a, roughness: 0.04, metalness: 1.0, transparent: true, opacity: 0,
    envMapIntensity: 1.4, depthWrite: false,
  })
  world.puddleMaterial = mat
  const geos = []
  for (let i = 0; i < 26; i++) {
    const x = -400 + rng() * 800
    const z = -450 + rng() * 900
    const g = new THREE.CircleGeometry(1.4 + rng() * 3.2, 12)
    g.scale(1, 0.55, 1)
    g.rotateX(-Math.PI / 2)
    g.translate(x, 0.075, z)
    geos.push(g)
  }
  const mesh = new THREE.Mesh(merge(geos, mat).geometry, mat)
  mesh.renderOrder = 2
  group.add(mesh)
  world.puddleMesh = mesh
}

function buildConstruction(world, group) {
  const { M } = world
  const x = 170, z = 240
  const site = new THREE.Mesh(new THREE.PlaneGeometry(50, 42), new THREE.MeshStandardMaterial({ color: 0x8a7a60, roughness: 1 }))
  site.rotation.x = -Math.PI / 2
  site.position.set(x, 0.06, z)
  group.add(site)
  // concrete skeleton
  const cols = [], slabs = []
  for (let f = 0; f < 5; f++) {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        addBox(cols, 0.5, 3.2, 0.5, x - 15 + i * 10, f * 3.2 + 1.6, z - 10 + j * 10, 0, 0x9a958a, 2)
      }
    }
    addBox(slabs, 42, 0.35, 34, x, f * 3.2 + 3.2, z, 0, 0xa8a398, 3)
  }
  group.add(new THREE.Mesh(merge(cols, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })).geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })))
  group.add(new THREE.Mesh(merge(slabs, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })).geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })))
  // crane
  const crane = new THREE.Group()
  const mast = new THREE.Mesh(new THREE.BoxGeometry(1.2, 34, 1.2), M.yellow)
  mast.position.y = 17
  crane.add(mast)
  const jib = new THREE.Mesh(new THREE.BoxGeometry(30, 1, 1), M.yellow)
  jib.position.set(8, 34, 0)
  crane.add(jib)
  const cw = new THREE.Mesh(new THREE.BoxGeometry(4, 2, 2), M.metalDark)
  cw.position.set(-8, 33.5, 0)
  crane.add(cw)
  crane.position.set(x + 20, 0, z + 16)
  group.add(crane)
  world.addCollider(x, z, 22, 18)
  world.addCollider(x + 20, z + 16, 2, 2)
  // cones
  const cones = []
  for (let i = 0; i < 12; i++) {
    const g = new THREE.ConeGeometry(0.28, 0.65, 7)
    g.translate(x - 22 + i * 4, 0.4, z + 22 + (i % 2) * 1.5)
    colorize(g, 0xe8622a)
    cones.push(g)
  }
  group.add(new THREE.Mesh(merge(cones, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })).geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })))
}
