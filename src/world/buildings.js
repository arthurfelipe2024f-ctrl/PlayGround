import * as THREE from 'three'
import { GRID_LINES, merge, addBox, colorize, districtAt, hillHeight, FAVELA_CENTER, LAKE_CENTER, SPAWN } from './layout.js'
import { mulberry32, canvasTexture, applyWorldUV } from '../core/utils.js'

export const SHOPS = [
  { kind: 'mercado', name: 'Mercado Popular', sign: 'MERCADO', color: '#1b5e20', store: 0, h: 9, depth: 20 },
  { kind: 'farmacia', name: 'Farmácia Bem Estar', sign: 'FARMÁCIA', color: '#0d47a1', store: 1, h: 10, depth: 18 },
  { kind: 'padaria', name: 'Padaria Pão de Ouro', sign: 'PADARIA', color: '#ef6c00', store: 2, h: 8, depth: 20 },
  { kind: 'lanchonete', name: 'Lanchonete do Zé', sign: 'LANCHONETE', color: '#c62828', store: 3, h: 9, depth: 18 },
  { kind: 'academia', name: 'Academia Corpo Carioca', sign: 'ACADEMIA', color: '#6a1b9a', store: 4, h: 11, depth: 20 },
  { kind: 'banco', name: 'Banco Verde', sign: 'BANCO VERDE', color: '#00695c', store: 5, h: 12, depth: 20 },
  { kind: 'loja', name: 'Loja Carioca', sign: 'LOJA CARIOCA', color: '#ad1457', store: 3, h: 9, depth: 18 },
  { kind: 'restaurante', name: 'Restaurante Sabor Brasil', sign: 'RESTAURANTE', color: '#e65100', store: 0, h: 10, depth: 20 },
  { kind: 'delegacia', name: '12ª Delegacia de Polícia', sign: 'DELEGACIA', color: '#283593', store: 2, h: 12, depth: 20 },
  { kind: 'hospital', name: 'Hospital Copa', sign: 'HOSPITAL', color: '#b71c1c', store: 1, h: 15, depth: 22 },
  { kind: 'hotel', name: 'Hotel Atlântico', sign: 'HOTEL', color: '#4e342e', store: 4, h: 18, depth: 22 },
  { kind: 'oficina', name: 'Oficina do Baiano', sign: 'OFICINA', color: '#37474f', store: 5, h: 8, depth: 20 },
]

export const LANDMARKS = [
  { id: 'cristo', name: 'Cristo Redentor', x: -430, z: -840, icon: '⛪' },
  { id: 'pao', name: 'Pão de Açúcar', x: 900, z: 800, icon: '⛰️' },
  { id: 'torre', name: 'Torre Brasil', x: 60, z: -60, icon: '🏙️' },
  { id: 'estadio', name: 'Estádio do Maracanã', x: 300, z: -300, icon: '🏟️' },
  { id: 'rocinha', name: 'Morro da Rocinha', x: 610, z: -70, icon: '🏘️' },
  { id: 'porto', name: 'Porto de Santos', x: 700, z: 545, icon: '⚓' },
  { id: 'praia', name: 'Praia de Copacabana', x: 0, z: 690, icon: '🏖️' },
  { id: 'lagoa', name: 'Lagoa Azul', x: LAKE_CENTER.x, z: LAKE_CENTER.z, icon: '🌳' },
  { id: 'fazenda', name: 'Fazenda Boa Vista', x: -900, z: 360, icon: '🌾' },
  { id: 'aeroporto', name: 'Aeroporto de Vila Brasil', x: -900, z: -560, icon: '✈️' },
  { id: 'casa', name: 'Sua Kitnet', x: 252, z: 588, icon: '🏠' },
]

function geoBox(list, w, h, d, x, y, z, color = null, tileU = 12, tileV = 12, baseY = 0) {
  const g = new THREE.BoxGeometry(w, h, d)
  g.translate(x, y + h / 2, z)
  applyWorldUV(g, tileU, tileV, 0, baseY)
  if (color !== null) colorize(g, color)
  list.push(g)
  return g
}

function randomWidths(rng, span, min = 20, max = 34) {
  const widths = []
  let left = span
  while (left > max) {
    const w = min + rng() * (max - min)
    if (left - w < min * 0.7) { widths.push(left); left = 0; break }
    widths.push(w); left -= w
  }
  if (left > 3) widths.push(left)
  return widths
}

export function buildCity(world) {
  const { scene, M } = world
  const rng = mulberry32(1979)
  const group = new THREE.Group()
  group.name = 'city'
  scene.add(group)

  const facadeLists = [[], [], [], []]
  const glassList = []
  const storeLists = [[], [], [], [], [], []]
  const roofList = []
  const awnings = []
  const tankList = []
  const metalList = []
  const trunkList = []

  const reserveBeach = (x, z) => z > 555 && x > -330 && x < 330
  const skipZone = (cx, cz) => {
    if (Math.hypot(cx - FAVELA_CENTER.x, cz - FAVELA_CENTER.z) < 190) return true
    if (cx > 450 && cz > 350) return true
    if (Math.hypot(cx - LAKE_CENTER.x, cz - LAKE_CENTER.z) < 150) return true
    if (cx > 220 && cx < 380 && cz > -380 && cz < -220) return true
    if (Math.abs(cx - 60) < 70 && Math.abs(cz + 60) < 70) return true
    return false
  }

  const districtHeights = {
    centro: () => 32 + Math.pow(rng(), 2) * 118,
    paulista: () => 44 + Math.pow(rng(), 2) * 118,
    copacabana: () => 22 + rng() * 48,
    jardins: () => 13 + rng() * 32,
    lagoa: () => 10 + rng() * 14,
    porto: () => 9 + rng() * 6,
    rocinha: () => 10 + rng() * 12,
    interior: () => 8 + rng() * 8,
  }

  function lot(cx, cz, w, d, facing, district, groundStore = true) {
    let h = districtHeights[district]()
    if (rng() > 0.9) h *= 1.25
    h = Math.max(7, h)
    const baseH = 4.6
    const isGlass = (district === 'centro' || district === 'paulista') && rng() < 0.42 && h > 35
    const facadeIdx = isGlass ? -1 : (district === 'centro' || district === 'paulista')
      ? (rng() < 0.35 ? 3 : Math.floor(rng() * 3))
      : (rng() < 0.22 ? 3 : Math.floor(rng() * 3))
    const tint = [0xffffff, 0xf6efe4, 0xeee7db, 0xffffff][facadeIdx >= 0 ? facadeIdx : 0]
    const baseColor = [0xe8e0d0, 0xd8cdb8, 0xcfc6b6][Math.floor(rng() * 3)]

    // podium / ground floor
    if (groundStore) {
      const variant = Math.floor(rng() * 6)
      const g = new THREE.BoxGeometry(w, baseH, d)
      g.translate(cx, baseH / 2, cz)
      applyWorldUV(g, 10, baseH)
      storeLists[variant].push(g)
    } else {
      geoBox(facadeLists[0], w, baseH, d, cx, 0, cz, baseColor)
    }

    // main volume with optional setback
    if (h > 62) {
      const h1 = h * 0.58, h2 = h - h1
      const w2 = w * 0.78, d2 = d * 0.78
      if (isGlass) {
        geoBox(glassList, w, h1, d, cx, baseH, cz, null, 8, 12, baseH)
        geoBox(glassList, w2, h2, d2, cx, baseH + h1, cz, null, 8, 12, baseH + h1)
      } else {
        geoBox(facadeLists[facadeIdx], w, h1, d, cx, baseH, cz, tint, 12, 12, baseH)
        geoBox(facadeLists[facadeIdx], w2, h2, d2, cx, baseH + h1, cz, tint, 12, 12, baseH + h1)
      }
      addBox(roofList, w2 + 0.5, 0.5, d2 + 0.5, cx, baseH + h + 0.25, cz, 0, 0x6f6a62, 3)
      if (h > 90) {
        addBox(metalList, 0.35, 9, 0.35, cx, baseH + h + 4.5, cz, 0, 0xb0b0b0, 2)
      }
    } else {
      if (isGlass) geoBox(glassList, w, h - baseH, d, cx, baseH, cz, null, 8, 12, baseH)
      else geoBox(facadeLists[facadeIdx], w, h - baseH, d, cx, baseH, cz, tint, 12, 12, baseH)
      addBox(roofList, w + 0.4, 0.45, d + 0.4, cx, baseH + (h - baseH) + 0.22, cz, 0, 0x6f6a62, 3)
      // parapet
      const ph = 0.7
      addBox(roofList, w, ph, 0.25, cx, baseH + h - baseH + ph / 2, cz + d / 2, 0, 0x8a857c, 2)
      addBox(roofList, w, ph, 0.25, cx, baseH + h - baseH + ph / 2, cz - d / 2, 0, 0x8a857c, 2)
    }

    // rooftop equipment
    const rt = baseH + h
    if (h < 70) {
      if (rng() > 0.4) addBox(metalList, 2 + rng() * 2.5, 0.9, 1.6, cx + (rng() - 0.5) * w * 0.5, rt + 0.6, cz + (rng() - 0.5) * d * 0.5, 0, 0xb3b2ac, 2)
      if (rng() > 0.55) {
        const c = new THREE.CylinderGeometry(0.9, 0.9, 1.6, 8)
        c.translate(cx + (rng() - 0.5) * w * 0.4, rt + 0.9, cz + (rng() - 0.5) * d * 0.4)
        tankList.push(c)
      }
    }

    // street-facing details
    const frontOffset = facing === 'south' ? d / 2 : facing === 'north' ? -d / 2 : facing === 'east' ? w / 2 : -w / 2
    let ax = cx, az = cz, aw = w, awd = 1.4, rot = 0
    if (facing === 'south') { az = cz + d / 2 + 0.7; aw = w * 0.86 }
    if (facing === 'north') { az = cz - d / 2 - 0.7; aw = w * 0.86 }
    if (facing === 'east') { ax = cx + w / 2 + 0.7; aw = d * 0.86; rot = Math.PI / 2 }
    if (facing === 'west') { ax = cx - w / 2 - 0.7; aw = d * 0.86; rot = Math.PI / 2 }
    if (groundStore && rng() > 0.18) {
      const c = M.awningColors[Math.floor(rng() * M.awningColors.length)]
      addBox(awnings, aw, 0.16, 1.5, ax, 3.55, az, rot, c, 2)
      addBox(awnings, aw, 0.75, 0.18, facing === 'south' ? cx : facing === 'north' ? cx : ax, 4.0, facing === 'south' ? cz + d / 2 + 0.06 : facing === 'north' ? cz - d / 2 - 0.06 : az, rot, c, 2)
    }

    world.addCollider(cx, cz, w / 2, d / 2)
    world.buildings.push({ x: cx, z: cz, w, d, h })
  }

  const blocks = GRID_LINES.length - 1
  for (let i = 0; i < blocks; i++) {
    for (let j = 0; j < blocks; j++) {
      const x0 = GRID_LINES[i] + 12, x1 = GRID_LINES[i + 1] - 12
      const z0 = GRID_LINES[j] + 12, z1 = GRID_LINES[j + 1] - 12
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2
      if (skipZone(cx, cz)) continue
      const district = districtAt(cx, cz)

      // courtyard
      const courtMat = rng() > 0.5 ? M.grass : M.concrete
      const court = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), courtMat)
      court.rotation.x = -Math.PI / 2
      court.position.set(cx, 0.055, cz)
      court.receiveShadow = true
      group.add(court)

      const dS = 18 + rng() * 8, dN = 18 + rng() * 8
      // south row (facing beach street) — skip where the shop strip lives
      if (!reserveBeach(cx, cz)) {
        let cursor = x0
        for (const w of randomWidths(rng, x1 - x0, 24, 38)) {
          lot(cursor + w / 2, z1 - dS / 2, w - 0.7, dS, 'south', district)
          cursor += w
        }
      }
      // north row
      {
        let cursor = x0
        for (const w of randomWidths(rng, x1 - x0, 22, 36)) {
          lot(cursor + w / 2, z0 + dN / 2, w - 0.7, dN, 'north', district)
          cursor += w
        }
      }
      // west + east rows
      const zs = z0 + dN + 1, ze = z1 - dS - 1
      for (const side of ['west', 'east']) {
        if (ze - zs < 20) continue
        let cursor = zs
        for (const w of randomWidths(rng, ze - zs, 18, 30)) {
          const depth = 18 + rng() * 7
          const x = side === 'west' ? x0 + depth / 2 : x1 - depth / 2
          lot(x, cursor + w / 2, depth, w - 0.7, side, district)
          cursor += w
        }
      }
    }
  }

  // ---- merge building meshes ----
  const facadeMeshes = facadeLists.map((list, idx) => {
    const m = merge(list, M.facades[idx])
    if (m) group.add(m)
    return m
  })
  const glassMesh = merge(glassList, M.glass)
  if (glassMesh) { glassMesh.castShadow = true; group.add(glassMesh) }
  const storeMeshes = storeLists.map((list, idx) => {
    const m = merge(list, M.stores[idx])
    if (m) group.add(m)
    return m
  })
  const roofMesh = merge(roofList, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88 }))
  if (roofMesh) group.add(roofMesh)
  const awningMesh = merge(awnings, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide }))
  if (awningMesh) group.add(awningMesh)
  const tankMesh = merge(tankList, new THREE.MeshStandardMaterial({ color: 0x9fb3bd, roughness: 0.5 }))
  if (tankMesh) group.add(tankMesh)
  const metalMesh = merge(metalList, new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.5 }))
  if (metalMesh) group.add(metalMesh)

  // ---- custom shop row + home ----
  buildShopRow(world, group)

  // ---- Torre Brasil + plaza ----
  buildTower(world, group)

  // ---- park at the lake ----
  buildPark(world, group)

  world.cityGroup = group
  return group
}

function buildShopRow(world, group) {
  const { M, rng } = world
  const upperFacade = new THREE.MeshStandardMaterial({ map: M.facades[0].map, emissiveMap: M.facades[0].emissiveMap, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.8 })
  world.doors = world.doors || []
  const zFront = 588
  const depth = 20
  SHOPS.forEach((shop, i) => {
    const x = -198 + i * 36
    const w = 35
    const z = zFront - depth / 2
    const g = new THREE.Group()
    // ground storefront
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 4.6, depth), M.stores[shop.store])
    base.position.set(0, 2.3, 0)
    base.castShadow = true; base.receiveShadow = true
    g.add(base)
    // upper floors
    const upperH = shop.h - 4.6
    const upper = new THREE.Mesh(new THREE.BoxGeometry(w - 1, upperH, depth - 1), upperFacade)
    upper.position.set(0, 4.6 + upperH / 2, -0.5)
    upper.castShadow = true; upper.receiveShadow = true
    g.add(upper)
    // roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w, 0.6, depth), new THREE.MeshStandardMaterial({ color: 0x777168, roughness: 0.9 }))
    roof.position.set(0, shop.h + 0.3, 0)
    g.add(roof)
    // water tank
    if (rng() > 0.4) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.6, 8), M.metal)
      tank.position.set(-w * 0.25, shop.h + 1.1, -2)
      g.add(tank)
    }
    // sign
    const signMat = M.sign(shop.sign, shop.color)
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(14, w * 0.62), 2.0), signMat)
    sign.position.set(0, 3.55, depth / 2 + 0.06)
    g.add(sign)
    // awning
    const awn = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.16, 1.6), new THREE.MeshStandardMaterial({ color: shop.color, roughness: 0.8 }))
    awn.position.set(0, 4.1, depth / 2 + 0.8)
    g.add(awn)
    // door
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x1b2426, roughness: 0.25, metalness: 0.3 })
    const door = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.8, 0.15), doorMat)
    door.position.set(0, 1.4, depth / 2 + 0.05)
    g.add(door)
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.7, 5), M.yellow)
    handle.position.set(1.25, 1.4, depth / 2 + 0.15)
    g.add(handle)
    // warm light over door
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.18, 0.3), new THREE.MeshStandardMaterial({ color: 0xfff2c8, emissive: 0xffd98a, emissiveIntensity: 1.3 }))
    lamp.position.set(0, 3.0, depth / 2 + 0.2)
    g.add(lamp)

    g.position.set(x, 0, z)
    group.add(g)
    world.addCollider(x, z, w / 2, depth / 2)
    world.doors.push({
      kind: 'shop', interior: shop.kind, name: shop.name, x, z: zFront + 1.2, yaw: Math.PI,
      label: `Entrar — ${shop.name}`, icon: '🚪', shop,
    })
  })

  // player's home
  const x = 252
  const z = 578
  const home = new THREE.Group()
  const base = new THREE.Mesh(new THREE.BoxGeometry(30, 4.6, 20), M.stores[4])
  base.position.y = 2.3; base.castShadow = true
  home.add(base)
  const up = new THREE.Mesh(new THREE.BoxGeometry(28, 10, 19), M.facades[0])
  up.position.set(0, 9.6, -0.5); up.castShadow = true
  home.add(up)
  const hr = new THREE.Mesh(new THREE.BoxGeometry(29, 0.5, 20), M.roof)
  hr.position.y = 14.85
  home.add(hr)
  const hs = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.6), M.sign('SUA KITNET', '#126b4f'))
  hs.position.set(0, 4.0, 10.06)
  home.add(hs)
  const hd = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.7, 0.12), new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.5 }))
  hd.position.set(-6, 1.35, 10.05)
  home.add(hd)
  home.position.set(x, 0, z)
  group.add(home)
  world.addCollider(x, z, 15, 10)
  world.doors.push({ kind: 'home', interior: 'casa', name: 'Sua Kitnet', x: x - 6, z: 589.2, yaw: Math.PI, label: 'Entrar em casa', icon: '🏠' })

  // balcony details on shop row
  for (let i = 0; i < SHOPS.length; i++) {
    const sx = -198 + i * 36
    for (let floor = 0; floor < 2; floor++) {
      const y = 6 + floor * 3.2
      if (y > SHOPS[i].h - 1) continue
      const rail = new THREE.Mesh(new THREE.BoxGeometry(8, 0.9, 0.08), new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: 0.7 }))
      rail.position.set(sx, y, 588.2)
      group.add(rail)
    }
  }
}

function buildTower(world, group) {
  const { M } = world
  const x = 60, z = -60
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), M.concrete)
  plaza.rotation.x = -Math.PI / 2
  plaza.position.set(x, 0.06, z)
  plaza.receiveShadow = true
  group.add(plaza)
  const podium = new THREE.Mesh(new THREE.BoxGeometry(56, 16, 56), new THREE.MeshStandardMaterial({ color: 0xd9d5ca, roughness: 0.6 }))
  podium.position.set(x, 8, z)
  podium.castShadow = true; podium.receiveShadow = true
  group.add(podium)
  const tower = new THREE.Mesh(new THREE.BoxGeometry(30, 150, 30), M.glass)
  tower.position.set(x, 16 + 75, z)
  tower.castShadow = true
  group.add(tower)
  const crown = new THREE.Mesh(new THREE.BoxGeometry(22, 12, 22), M.glass)
  crown.position.set(x, 16 + 150 + 6, z)
  group.add(crown)
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.6, 34, 6), M.metal)
  spire.position.set(x, 16 + 150 + 12 + 17, z)
  group.add(spire)
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(24, 5), M.sign('TORRE BRASIL', '#123f6b'))
  sign.position.set(x, 20, z + 28.2)
  group.add(sign)
  world.addCollider(x, z, 15, 15)
  world.addCollider(x, z, 28, 28)
  // fountain
  const fountain = new THREE.Mesh(new THREE.CylinderGeometry(7, 8, 1.2, 20), M.concrete)
  fountain.position.set(x + 40, 0.6, z + 40)
  group.add(fountain)
  const water = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.4, 0.2, 20), new THREE.MeshStandardMaterial({ color: 0x3b7f8a, roughness: 0.1, metalness: 0.6 }))
  water.position.set(x + 40, 1.15, z + 40)
  group.add(water)
  world.addCollider(x + 40, z + 40, 8, 8)
  world.towerPosition = { x, z }
}

function buildPark(world, group) {
  const { M, rng } = world
  const cx = LAKE_CENTER.x, cz = LAKE_CENTER.z
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(146, 40), M.grass)
  lawn.rotation.x = -Math.PI / 2
  lawn.position.set(cx, 0.05, cz)
  lawn.receiveShadow = true
  group.add(lawn)
  // paths
  const pathMat = M.sand
  for (let i = 0; i < 4; i++) {
    const path = new THREE.Mesh(new THREE.PlaneGeometry(5, 260), pathMat)
    path.rotation.x = -Math.PI / 2
    path.rotation.z = i * Math.PI / 4
    path.position.set(cx, 0.06, cz)
    group.add(path)
  }
  // kiosk, paddle boats on the lake, benches
  const kiosk = new THREE.Group()
  const body = new THREE.Mesh(new THREE.BoxGeometry(8, 3, 5), new THREE.MeshStandardMaterial({ color: 0xe9dfc7, roughness: 0.8 }))
  body.position.y = 1.5
  kiosk.add(body)
  const kRoof = new THREE.Mesh(new THREE.BoxGeometry(9, 0.3, 6), new THREE.MeshStandardMaterial({ color: 0x2e7d4f, roughness: 0.8 }))
  kRoof.position.y = 3.3
  kiosk.add(kRoof)
  kiosk.position.set(cx + 95, 0.1, cz + 55)
  group.add(kiosk)
  world.addCollider(cx + 95, cz + 55, 4, 2.5)
  for (let i = 0; i < 6; i++) {
    const boat = new THREE.Group()
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.5, 1.4), new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.6 }))
    hull.position.y = 0.2
    boat.add(hull)
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.4, 1.2), M.fabricRed)
    seat.position.y = 0.5
    boat.add(seat)
    const a = i / 6 * Math.PI * 2
    boat.position.set(cx + Math.cos(a) * 115, 0.06, cz + Math.sin(a) * 115)
    boat.rotation.y = -a
    group.add(boat)
  }
  world.lakePark = { x: cx, z: cz }
}
