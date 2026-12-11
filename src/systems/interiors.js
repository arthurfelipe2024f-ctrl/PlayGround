import * as THREE from 'three'
import { canvasTexture, fmtBRL, clamp } from '../core/utils.js'

const ACCENTS = {
  mercado: 0x1b5e20, farmacia: 0x0d47a1, padaria: 0xef6c00, lanchonete: 0xc62828,
  academia: 0x6a1b9a, banco: 0x00695c, loja: 0xad1457, restaurante: 0xe65100,
  delegacia: 0x283593, hospital: 0xb71c1c, hotel: 0x4e342e, oficina: 0x37474f, casa: 0x126b4f,
}

function makePerson(shirt = 0xdddddd, skin = 0x9a6a4a) {
  const g = new THREE.Group()
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.65, 0.3), new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.85 }))
  body.position.y = 1.18
  g.add(body)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshStandardMaterial({ color: skin, roughness: 0.7 }))
  head.position.y = 1.7
  g.add(head)
  for (const x of [-0.14, 0.14]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.78, 0.2), new THREE.MeshStandardMaterial({ color: 0x2b3a55, roughness: 0.9 }))
    leg.position.set(x, 0.42, 0)
    g.add(leg)
  }
  return g
}

export class InteriorSystem {
  constructor(scene, renderer, world, player, economy, vehicles) {
    this.mainScene = scene
    this.renderer = renderer
    this.world = world
    this.player = player
    this.economy = economy
    this.vehicles = vehicles
    this.cache = new Map()
    this.active = false
    this.kind = null
    this.scene = null
    this.interactions = []
    this.obstacles = []
    this.pos = new THREE.Vector3(0, 0, 6)
    this.yaw = 0
    this.pitch = 0
    this.bob = 0
    this.entry = null
    this.returnPos = null
    this.rings = []
    this.clock = 0
  }

  enter(entry) {
    if (this.active) return false
    this.entry = entry
    this.kind = entry.interior
    this.returnPos = { x: entry.x, z: entry.z + 1.2 }
    this.active = true
    this.player.hidden = true
    this.player.mesh.visible = false
    this.build(this.kind)
    this.pos.set(0, 0, 7)
    this.yaw = 0
    this.pitch = 0
    window.dispatchEvent(new CustomEvent('gta:enterInterior', { detail: { name: entry.name, kind: entry.interior } }))
    return true
  }

  exit() {
    if (!this.active) return
    this.active = false
    this.player.hidden = false
    this.player.mesh.visible = true
    const p = this.returnPos || { x: this.entry.x, z: this.entry.z + 2 }
    this.player.teleport(p.x, p.z)
    this.player.camYaw = Math.PI
    window.dispatchEvent(new CustomEvent('gta:exitInterior'))
  }

  build(kind) {
    if (this.cache.has(kind)) {
      const c = this.cache.get(kind)
      this.scene = c.scene
      this.interactions = c.interactions
      this.obstacles = c.obstacles
      this.rings = c.rings
      return
    }
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0b0d0f)
    scene.fog = null
    const M = this.world.M
    const group = new THREE.Group()
    scene.add(group)
    const accent = ACCENTS[kind] || 0x333333
    const interactions = []
    const obstacles = []
    const rings = []

    const floorMat = kind === 'oficina' || kind === 'mercado' || kind === 'delegacia' ? M.floorTile : kind === 'casa' || kind === 'hotel' ? M.floorWood : M.floorTile
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 20), floorMat)
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    group.add(floor)
    // ceiling
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(28, 20), new THREE.MeshStandardMaterial({ color: 0xe8e3d8, roughness: 0.95 }))
    ceil.rotation.x = Math.PI / 2
    ceil.position.y = 4.1
    group.add(ceil)
    // walls
    const wallMat = kind === 'academia' ? M.wallBlue : kind === 'hospital' ? M.wall : kind === 'casa' ? M.wallGreen : M.wall
    const mkWall = (w, h, d, x, y, z, mat = wallMat) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
      wall.position.set(x, y, z)
      wall.receiveShadow = true
      group.add(wall)
    }
    mkWall(28, 4.2, 0.3, 0, 2.1, -10)
    mkWall(0.3, 4.2, 20, -14, 2.1, 0)
    mkWall(0.3, 4.2, 20, 14, 2.1, 0)
    // front wall with doorway
    mkWall(10.8, 4.2, 0.3, -8.6, 2.1, 10)
    mkWall(10.8, 4.2, 0.3, 8.6, 2.1, 10)
    mkWall(6.4, 1.2, 0.3, 0, 3.6, 10)
    // skirting
    const skirting = new THREE.Mesh(new THREE.BoxGeometry(27.6, 0.18, 0.08), new THREE.MeshStandardMaterial({ color: 0x6a6a66 }))
    skirting.position.set(0, 0.09, -9.82)
    group.add(skirting)

    // ceiling lights
    for (const [lx, lz] of [[-7, -4], [7, -4], [-7, 4], [7, 4], [0, 0]]) {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshBasicMaterial({ color: 0xfff4dd }))
      panel.rotation.x = Math.PI / 2
      panel.position.set(lx, 4.05, lz)
      group.add(panel)
      const pt = new THREE.PointLight(0xffe7c0, 20, 22, 2)
      pt.position.set(lx, 3.8, lz)
      scene.add(pt)
    }
    scene.add(new THREE.HemisphereLight(0xfff4e6, 0x332f28, 0.65))
    scene.add(new THREE.AmbientLight(0xffffff, 0.28))

    // shop sign above door
    const shop = (this.world.shops || []).find(s => s.kind === kind)
    const name = this.entry?.name || shop?.name || 'Estabelecimento'
    const signMat = M.sign(kind === 'casa' ? 'SUA KITNET' : kind === 'oficina' ? 'OFICINA DO BAIANO' : (shop?.sign || kind.toUpperCase()), '#' + accent.toString(16).padStart(6, '0'))
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.7), signMat)
    sign.position.set(0, 3.15, -9.7)
    group.add(sign)

    const addTable = (x, z, w = 2.4, d = 1.2, h = 0.75, color = 0x8a6a45) => {
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, d), new THREE.MeshStandardMaterial({ color, roughness: 0.7 }))
      top.position.set(x, h, z)
      group.add(top)
      for (const [dx, dz] of [[-w / 2 + 0.15, -d / 2 + 0.15], [w / 2 - 0.15, -d / 2 + 0.15], [-w / 2 + 0.15, d / 2 - 0.15], [w / 2 - 0.15, d / 2 - 0.15]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, h, 5), M.metalDark)
        leg.position.set(x + dx, h / 2, z + dz)
        group.add(leg)
      }
      obstacles.push({ x, z, hw: w / 2, hd: d / 2 })
    }
    const addChair = (x, z, ry = 0) => {
      const c = new THREE.Group()
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.5), M.wood)
      seat.position.y = 0.48
      c.add(seat)
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.08), M.wood)
      back.position.set(0, 0.78, -0.22)
      c.add(back)
      for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.46, 4), M.metalDark)
        leg.position.set(dx, 0.23, dz)
        c.add(leg)
      }
      c.position.set(x, 0.05, z)
      c.rotation.y = ry
      group.add(c)
    }
    const addShelf = (x, z, w, d, h, color = 0xb9b3a6) => {
      const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.12), new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.8 }))
      back.position.set(x, h / 2, z - d / 2)
      group.add(back)
      for (let i = 0; i < 4; i++) {
        const sh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, d), new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.2 }))
        sh.position.set(x, 0.35 + i * (h - 0.5) / 3.6, z)
        group.add(sh)
        // products
        for (let k = 0; k < Math.floor(w / 0.6); k++) {
          if (Math.random() > 0.8) continue
          const col = [0xd94f3d, 0x2f7fb8, 0xe8b53a, 0x3f9a5a, 0x8e44ad, 0xe8e2d2][Math.floor(Math.random() * 6)]
          const prod = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.34 + Math.random() * 0.15, 0.28), new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 }))
          prod.position.set(x - w / 2 + 0.4 + k * 0.6, sh.position.y + 0.22, z)
          group.add(prod)
        }
      }
      obstacles.push({ x, z, hw: w / 2, hd: d / 2 })
    }
    const addCounter = (x, z, w, d, label, action, price) => {
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, 1.05, d), new THREE.MeshStandardMaterial({ color: 0x6a4c33, roughness: 0.6 }))
      top.position.set(x, 0.55, z)
      group.add(top)
      const counterTop = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.08, d + 0.1), new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.4 }))
      counterTop.position.set(x, 1.1, z)
      group.add(counterTop)
      const cash = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.28, 0.4), M.metalDark)
      cash.position.set(x + w * 0.3, 1.28, z)
      group.add(cash)
      const clerk = makePerson(accent, 0x8d5a3b)
      clerk.position.set(x, 0.02, z - d - 0.5)
      clerk.rotation.y = Math.PI
      group.add(clerk)
      obstacles.push({ x, z, hw: w / 2, hd: d / 2 })
      interactions.push({ x, z: z + d + 0.6, label, action, price })
      return { clerk }
    }
    const addRing = (x, z, action, label, price) => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.52, 24), new THREE.MeshBasicMaterial({ color: 0xffd23b, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }))
      ring.rotation.x = -Math.PI / 2
      ring.position.set(x, 0.06, z)
      group.add(ring)
      rings.push(ring)
      interactions.push({ x, z, action, label, price })
    }

    if (kind === 'mercado') {
      addShelf(-9, -4, 3.4, 8, 2.2)
      addShelf(-4, -4, 3.4, 8, 2.2)
      addShelf(3, -7, 4.5, 1.2, 2.4)
      addCounter(8.6, -4.5, 6, 1.2, 'Comprar cesta básica (R$ 42)', 'buyCesta', 42)
      const freezer = new THREE.Mesh(new THREE.BoxGeometry(5, 2.3, 1.4), new THREE.MeshStandardMaterial({ color: 0xd8e4e8, roughness: 0.2, metalness: 0.3 }))
      freezer.position.set(9, 1.15, 4)
      group.add(freezer)
      obstacles.push({ x: 9, z: 4, hw: 2.5, hd: 0.7 })
      addRing(7, 4, 'buyAgua', 'Comprar água (R$ 5)', 5)
      addRing(10.5, 1.5, 'buyFood', 'Comprar marmita (R$ 18)', 18)
      addRing(-11.5, 7, 'buySnack', 'Comprar salgadinho (R$ 8)', 8)
    } else if (kind === 'farmacia') {
      addShelf(-8, -3, 3, 7, 2.2, 0x9fb3bd)
      addShelf(-3, -3, 3, 7, 2.2, 0x9fb3bd)
      addCounter(7.5, -3.5, 5.5, 1.2, 'Comprar remédio (R$ 35)', 'buyMed', 35)
      addRing(-10, 6, 'buyVitamins', 'Comprar vitaminas (R$ 25)', 25)
      const cross = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 0.1), new THREE.MeshStandardMaterial({ color: 0x2fbf4a, emissive: 0x2fbf4a, emissiveIntensity: 0.6 }))
      cross.position.set(0, 3.3, -9.65)
      group.add(cross)
      const cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.6, 0.1), new THREE.MeshStandardMaterial({ color: 0x2fbf4a, emissive: 0x2fbf4a, emissiveIntensity: 0.6 }))
      cross2.position.set(0, 3.3, -9.65)
      group.add(cross2)
    } else if (kind === 'padaria') {
      addCounter(-3, -4, 9, 1.4, 'Comprar pão de queijo e café (R$ 14)', 'buyPadaria', 14)
      for (let i = 0; i < 3; i++) {
        addTable(-8 + i * 3.4, 4, 2.2, 1.1)
        addChair(-8 + i * 3.4, 3.2)
        addChair(-8 + i * 3.4, 4.8, Math.PI)
      }
      const oven = new THREE.Mesh(new THREE.BoxGeometry(3, 2.4, 2), new THREE.MeshStandardMaterial({ color: 0x8a8f93, roughness: 0.4, metalness: 0.5 }))
      oven.position.set(10, 1.2, -6)
      group.add(oven)
      addRing(10, -3.5, 'buyBread', 'Comprar pão francês (R$ 6)', 6)
    } else if (kind === 'lanchonete') {
      addCounter(-2, -4, 8, 1.3, 'Pedir X-Tudo + refri (R$ 32)', 'buyLanche', 32)
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 2; j++) {
          addTable(-9 + i * 4.4, 2 + j * 4.2, 1.6, 0.9)
          addChair(-9 + i * 4.4, 1.3 + j * 4.2)
          addChair(-9 + i * 4.4, 2.7 + j * 4.2, Math.PI)
        }
      }
      addRing(8, 5, 'buyPastel', 'Comprar pastel (R$ 10)', 10)
    } else if (kind === 'academia') {
      for (let i = 0; i < 4; i++) {
        const t = new THREE.Group()
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.3, 2.4), M.metalDark)
        base.position.y = 0.2
        t.add(base)
        const belt = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, 1.9), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.9 }))
        belt.position.y = 0.6
        belt.rotation.x = -0.12
        t.add(belt)
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.5, 0.12), M.metal)
        post.position.set(0, 1.2, -1.1)
        t.add(post)
        const screen = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.4, 0.08), M.tv)
        screen.position.set(0, 1.7, -1.05)
        t.add(screen)
        t.position.set(-8 + i * 3.4, 0.05, -3)
        group.add(t)
        obstacles.push({ x: -8 + i * 3.4, z: -3, hw: 0.7, hd: 1.3 })
      }
      // weights rack
      const rack = new THREE.Mesh(new THREE.BoxGeometry(6, 1.2, 0.8), M.metalDark)
      rack.position.set(8, 0.6, -6)
      group.add(rack)
      for (let i = 0; i < 8; i++) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.3, 10), M.metal)
        w.rotation.x = Math.PI / 2
        w.position.set(5.3 + i * 0.7, 1.35, -6)
        group.add(w)
      }
      // mirrors
      const mirror = new THREE.Mesh(new THREE.PlaneGeometry(12, 2.6), new THREE.MeshStandardMaterial({ color: 0x8fa6b2, metalness: 1, roughness: 0.05 }))
      mirror.position.set(2, 1.9, -9.8)
      group.add(mirror)
      addRing(-3, 4, 'gym', 'Treinar por 30 min (R$ 40)', 40)
      addRing(-1, 6.5, 'gym', 'Aula de boxe (R$ 60)', 60)
    } else if (kind === 'banco') {
      for (let i = 0; i < 3; i++) {
        addCounter(-7 + i * 6.5, -4.5, 4.4, 1.1, 'Falar com o gerente', 'bank', 0)
      }
      for (let i = 0; i < 3; i++) {
        const atm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 0.8), M.metalDark)
        atm.position.set(-2 + i * 2, 1.1, 4)
        group.add(atm)
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.45), new THREE.MeshBasicMaterial({ color: 0x2fbf7a }))
        scr.position.set(-2 + i * 2, 1.5, 4.42)
        group.add(scr)
        obstacles.push({ x: -2 + i * 2, z: 4, hw: 0.6, hd: 0.4 })
      }
      addRing(-2, 6, 'atm', 'Usar caixa eletrônico', 0)
      const vault = new THREE.Mesh(new THREE.BoxGeometry(4, 3, 0.5), M.metal)
      vault.position.set(11, 1.5, -8.5)
      group.add(vault)
    } else if (kind === 'loja') {
      for (let i = 0; i < 4; i++) {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 4, 5), M.metal)
        rail.rotation.z = Math.PI / 2
        rail.position.set(-8, 1.6, -6 + i * 3.4)
        group.add(rail)
        for (let k = 0; k < 9; k++) {
          const col = [0xd94f3d, 0x2f7fb8, 0xe8b53a, 0x3f9a5a, 0xf0efe9, 0x8e44ad][Math.floor(Math.random() * 6)]
          const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.1), new THREE.MeshStandardMaterial({ color: col, roughness: 0.95 }))
          shirt.position.set(-9.6 + k * 0.45, 1.2, -6 + i * 3.4)
          group.add(shirt)
        }
        obstacles.push({ x: -7, z: -6 + i * 3.4, hw: 2, hd: 0.4 })
      }
      const mannequin = makePerson(0xe8b53a, 0xd9b08a)
      mannequin.position.set(6, 0.05, -4)
      group.add(mannequin)
      const mirror = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.4), new THREE.MeshStandardMaterial({ color: 0x9fb3bd, metalness: 1, roughness: 0.05 }))
      mirror.position.set(13.7, 1.5, 2)
      mirror.rotation.y = -Math.PI / 2
      group.add(mirror)
      addCounter(8, 6, 5, 1.2, 'Comprar roupa nova (R$ 120)', 'buyClothes', 120)
    } else if (kind === 'restaurante') {
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 2; j++) {
          addTable(-10 + i * 4.4, 1 + j * 4.6, 1.9, 1.1, 0.75, 0x6f4a2e)
          addChair(-10 + i * 4.4, 0.1 + j * 4.6)
          addChair(-10 + i * 4.4, 1.9 + j * 4.6, Math.PI)
        }
      }
      addCounter(-3, -5, 10, 1.4, 'Pedir prato feito (R$ 45)', 'buyPrato', 45)
      const bar = new THREE.Mesh(new THREE.BoxGeometry(7, 1.1, 1.1), M.wood)
      bar.position.set(9.5, 0.55, -2)
      group.add(bar)
      for (let i = 0; i < 5; i++) {
        const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.35, 6), new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.3 }))
        bottle.position.set(7 + i * 1.1, 1.3, -2)
        group.add(bottle)
      }
      addRing(9.5, 0.5, 'buyDrink', 'Pedir caipirinha (R$ 22)', 22)
    } else if (kind === 'delegacia') {
      addCounter(-5, -4, 10, 1.4, 'Registrar ocorrência', 'report', 0)
      for (let i = 0; i < 3; i++) {
        const cellW = 3.6
        for (const [dx, dz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(dx ? 0.08 : cellW, 3, dz ? 0.08 : 3), M.metal)
          bar.position.set(9 + i * 0 - 8 + i * 0, 0, 0)
        }
        const cell = new THREE.Group()
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshStandardMaterial({ color: 0x5a5a56 }))
        floor.rotation.x = -Math.PI / 2
        floor.position.y = 0.03
        cell.add(floor)
        for (let b = 0; b < 6; b++) {
          const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3, 5), M.metal)
          bar.position.set(-1.8 + b * 0.72, 1.5, 1.8)
          cell.add(bar)
        }
        const topBar = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 0.08), M.metal)
        topBar.position.set(0, 3, 1.8)
        cell.add(topBar)
        cell.position.set(2 + i * 4.2, 0, -4)
        group.add(cell)
      }
      const board = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.2), new THREE.MeshBasicMaterial({ color: 0x22262a }))
      board.position.set(-9, 2.4, -9.7)
      group.add(board)
      addRing(-6, 4, 'bail', 'Pagar fiança e limpar ficha (R$ 800)', 800)
    } else if (kind === 'hospital') {
      addCounter(-2, -4, 8, 1.3, 'Marcar consulta (R$ 150)', 'hospital', 150)
      for (let i = 0; i < 4; i++) {
        const bed = new THREE.Group()
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 2.2), M.metal)
        base.position.y = 0.5
        bed.add(base)
        const mat = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 2.1), new THREE.MeshStandardMaterial({ color: 0xe8edf0, roughness: 0.8 }))
        mat.position.y = 0.9
        bed.add(mat)
        const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.4), new THREE.MeshStandardMaterial({ color: 0xffffff }))
        pillow.position.set(0, 1.05, -0.8)
        bed.add(pillow)
        const iv = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2, 6), M.metal)
        iv.position.set(-0.9, 1.4, -0.7)
        bed.add(iv)
        bed.position.set(-9 + i * 4, 0.05, -4)
        group.add(bed)
        obstacles.push({ x: -9 + i * 4, z: -4, hw: 0.7, hd: 1.2 })
      }
      addRing(8, 4, 'hospital', 'Tratamento completo (R$ 150)', 150)
      const cross = new THREE.Mesh(new THREE.BoxGeometry(2, 0.6, 0.1), new THREE.MeshStandardMaterial({ color: 0xd32f2f, emissive: 0xd32f2f, emissiveIntensity: 0.4 }))
      cross.position.set(0, 3.2, -9.65)
      group.add(cross)
      const cross2 = cross.clone()
      cross2.rotation.z = Math.PI / 2
      group.add(cross2)
    } else if (kind === 'hotel') {
      // reception
      addCounter(-3, -4, 9, 1.4, 'Alugar quarto (R$ 220)', 'hotel', 220)
      const lounge = new THREE.Mesh(new THREE.BoxGeometry(6, 0.5, 2.4), M.fabric)
      lounge.position.set(8, 0.45, 2)
      group.add(lounge)
      const loungeBack = new THREE.Mesh(new THREE.BoxGeometry(6, 0.8, 0.4), M.fabric)
      loungeBack.position.set(8, 0.9, 3)
      group.add(loungeBack)
      const plant = new THREE.Mesh(new THREE.ConeGeometry(0.8, 2.4, 8), M.leaf)
      plant.position.set(-11, 1.2, 3)
      group.add(plant)
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.4, 0.8, 8), M.roofTile)
      pot.position.set(-11, 0.4, 3)
      group.add(pot)
      for (let i = 0; i < 3; i++) {
        const door = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.6, 0.1), new THREE.MeshStandardMaterial({ color: 0x5b3e2a, roughness: 0.6 }))
        door.position.set(1 + i * 3.2, 1.3, -9.75)
        group.add(door)
      }
      const chandelier = new THREE.Mesh(new THREE.SphereGeometry(0.7, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff1c8 }))
      chandelier.position.set(0, 3.5, -2)
      group.add(chandelier)
    } else if (kind === 'oficina') {
      const lift = new THREE.Mesh(new THREE.BoxGeometry(6, 0.3, 3.2), M.metalDark)
      lift.position.set(-3, 0.18, -3)
      group.add(lift)
      const carBody = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.1, 1.9), new THREE.MeshStandardMaterial({ color: 0x8a2f2a, roughness: 0.4, metalness: 0.5 }))
      carBody.position.set(-3, 0.95, -3)
      group.add(carBody)
      obstacles.push({ x: -3, z: -3, hw: 2.2, hd: 1.4 })
      for (let i = 0; i < 6; i++) {
        const tire = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.18, 8, 12), M.metalDark)
        tire.rotation.x = Math.PI / 2
        tire.position.set(4 + (i % 3) * 1.2, 0.35, -6 + Math.floor(i / 3) * 1.2)
        group.add(tire)
      }
      const toolWall = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.2), new THREE.MeshStandardMaterial({ color: 0x6a4c33, roughness: 0.9 }))
      toolWall.position.set(8, 2, -9.7)
      group.add(toolWall)
      for (let i = 0; i < 8; i++) {
        const tool = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5 + Math.random() * 0.4, 0.06), M.metal)
        tool.position.set(5.5 + i * 0.72, 2, -9.65)
        group.add(tool)
      }
      addRing(-3, 2, 'repair', 'Consertar seu veículo (R$ 300)', 300)
      addRing(8, 4, 'repair', 'Trocar óleo (R$ 180)', 180)
    } else if (kind === 'casa') {
      // bed
      const bed = new THREE.Group()
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.45, 3.2), M.wood)
      frame.position.y = 0.35
      bed.add(frame)
      const mattress = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.32, 3.1), new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.95 }))
      mattress.position.y = 0.72
      bed.add(mattress)
      const blanket = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.1, 2), new THREE.MeshStandardMaterial({ color: 0x2f6b8a, roughness: 0.9 }))
      blanket.position.set(0, 0.9, 0.6)
      bed.add(blanket)
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 0.5), new THREE.MeshStandardMaterial({ color: 0xffffff }))
      pillow.position.set(0, 0.92, -1.2)
      bed.add(pillow)
      bed.position.set(-8, 0.05, -4)
      group.add(bed)
      obstacles.push({ x: -8, z: -4, hw: 1.15, hd: 1.65 })
      addRing(-8, -1.4, 'sleep', 'Dormir até de manhã', 0)
      // sofa + TV
      const sofa = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.8, 1.5), M.fabric)
      sofa.position.set(4, 0.55, 1)
      group.add(sofa)
      const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.7, 0.4), M.fabric)
      sofaBack.position.set(4, 1.1, 1.7)
      group.add(sofaBack)
      obstacles.push({ x: 4, z: 1, hw: 2.25, hd: 0.75 })
      const tvStand = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.7, 0.5), M.wood)
      tvStand.position.set(4, 0.4, -3)
      group.add(tvStand)
      const tv = new THREE.Mesh(new THREE.BoxGeometry(3, 1.7, 0.1), M.tv)
      tv.position.set(4, 1.7, -3)
      group.add(tv)
      addRing(4, -1.2, 'tv', 'Assistir TV (descansar)', 0)
      addRing(4, 3, 'sit', 'Sentar no sofá', 0)
      // kitchen
      const kitchen = new THREE.Mesh(new THREE.BoxGeometry(5, 1, 2), new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.7 }))
      kitchen.position.set(10, 0.55, -5)
      group.add(kitchen)
      obstacles.push({ x: 10, z: -5, hw: 2.5, hd: 1 })
      const stove = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.15, 1.1), new THREE.MeshStandardMaterial({ color: 0x22262a, roughness: 0.4 }))
      stove.position.set(10, 1.15, -5)
      group.add(stove)
      addRing(10, -2.6, 'cook', 'Cozinhar feijoada', 0)
      // bathroom
      const shower = new THREE.Group()
      const base = new THREE.Mesh(new THREE.BoxGeometry(2, 0.1, 2), new THREE.MeshStandardMaterial({ color: 0xcfd8dc, roughness: 0.3 }))
      base.position.y = 0.06
      shower.add(base)
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 2), new THREE.MeshStandardMaterial({ color: 0x9fb3bd, transparent: true, opacity: 0.35, roughness: 0.1, metalness: 0.4 }))
      glass.position.set(-1, 1.1, 0)
      shower.add(glass)
      shower.position.set(11, 0, 4)
      group.add(shower)
      addRing(11, 6, 'shower', 'Tomar banho', 0)
      addRing(-12, 7, 'teeth', 'Escovar os dentes', 0)
      // window with ocean view
      const windowTex = canvasTexture(512, 256, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h)
        g.addColorStop(0, '#2f5f9e'); g.addColorStop(0.55, '#d98a5a'); g.addColorStop(0.62, '#1c4a5a'); g.addColorStop(1, '#0f3444')
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
        ctx.fillStyle = 'rgba(255,230,180,0.7)'; ctx.beginPath(); ctx.arc(w * 0.68, h * 0.5, 18, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = 'rgba(10,20,30,0.45)'; ctx.fillRect(0, h * 0.62, w, h * 0.38)
      }, { repeat: false })
      const view = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.2), new THREE.MeshBasicMaterial({ map: windowTex }))
      view.position.set(-13.7, 2.3, -1)
      view.rotation.y = Math.PI / 2
      group.add(view)
      addRing(-13, 2.5, 'clothes', 'Trocar de roupa', 0)
      // plant
      const plant = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2, 7), M.leaf)
      plant.position.set(-11.5, 1, 6)
      group.add(plant)
      obstacles.push({ x: -11.5, z: 6, hw: 0.6, hd: 0.6 })
    }

    // exit interaction always
    interactions.push({ x: 0, z: 8.6, action: 'exit', label: 'Sair do estabelecimento', price: 0, isExit: true })
    const exitRing = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 24), new THREE.MeshBasicMaterial({ color: 0x8fe3ff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }))
    exitRing.rotation.x = -Math.PI / 2
    exitRing.position.set(0, 0.07, 8.6)
    group.add(exitRing)
    rings.push(exitRing)

    this.scene = scene
    this.interactions = interactions
    this.obstacles = obstacles
    this.rings = rings
    this.cache.set(kind, { scene, interactions, obstacles, rings })
  }

  findInteraction() {
    let best = null, bd = 2.1
    for (const i of this.interactions) {
      const d = Math.hypot(this.pos.x - i.x, this.pos.z - i.z)
      if (d < bd) { bd = d; best = i }
    }
    return best
  }

  interact() {
    const i = this.findInteraction()
    if (!i) return
    if (i.action === 'exit') { this.exit(); return }
    const res = this.runAction(i.action, i.price || 0)
    if (res === false) return
  }

  runAction(action, price) {
    const p = this.player
    const money = p.money
    const pay = (amount) => {
      if (p.money < amount) {
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Dinheiro insuficiente.', kind: 'danger' } }))
        return false
      }
      p.money -= amount
      return true
    }
    switch (action) {
      case 'buyCesta':
        if (!pay(42)) return false
        p.addItem({ id: 'cesta', name: 'Cesta básica', qty: 1, icon: '🧺', type: 'food', value: 70, price: 42 })
        p.addItem({ id: 'agua', name: 'Água mineral', qty: 2, icon: '💧', type: 'drink', value: 18, price: 5 })
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Comprou uma cesta básica e 2 águas.', kind: 'success' } }))
        break
      case 'buyAgua':
        if (!pay(5)) return false
        p.addItem({ id: 'agua', name: 'Água mineral', qty: 1, icon: '💧', type: 'drink', value: 18, price: 5 })
        p.addStat('thirst', 24)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Água gelada. +24 sede.' } }))
        break
      case 'buyFood':
        if (!pay(18)) return false
        p.addItem({ id: 'marmita', name: 'Marmita caseira', qty: 1, icon: '🍱', type: 'food', value: 45, price: 18 })
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Marmita comprada.' } }))
        break
      case 'buySnack':
        if (!pay(8)) return false
        p.addItem({ id: 'salgadinho', name: 'Salgadinho', qty: 1, icon: '🍟', type: 'food', value: 12, price: 8 })
        break
      case 'buyMed':
        if (!pay(35)) return false
        p.addItem({ id: 'remedio', name: 'Analgésico', qty: 1, icon: '💊', type: 'med', value: 30, price: 35 })
        p.addStat('health', 15)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Remédio comprado. +15 saúde.' } }))
        break
      case 'buyVitamins':
        if (!pay(25)) return false
        p.addItem({ id: 'vitamina', name: 'Vitamina C', qty: 1, icon: '🍊', type: 'med', value: 15, price: 25 })
        break
      case 'buyPadaria':
        if (!pay(14)) return false
        p.addItem({ id: 'paodequeijo', name: 'Pão de queijo', qty: 2, icon: '🥐', type: 'food', value: 20, price: 7 })
        p.addItem({ id: 'cafe', name: 'Cafézinho', qty: 1, icon: '☕', type: 'drink', value: 10, price: 4 })
        p.addStat('hunger', 15)
        p.addStat('mood', 2)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Pão de queijo quentinho com café.', kind: 'success' } }))
        break
      case 'buyBread':
        if (!pay(6)) return false
        p.addItem({ id: 'pao', name: 'Pão francês', qty: 4, icon: '🥖', type: 'food', value: 14, price: 6 })
        break
      case 'buyLanche':
        if (!pay(32)) return false
        p.addStat('hunger', 55)
        p.addStat('mood', 6)
        p.addItem({ id: 'refri', name: 'Refrigerante', qty: 1, icon: '🥤', type: 'drink', value: 16, price: 8 })
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'X-Tudo caprichado. +55 fome.' } }))
        break
      case 'buyPastel':
        if (!pay(10)) return false
        p.addStat('hunger', 18)
        break
      case 'buyPrato':
        if (!pay(45)) return false
        p.addStat('hunger', 70)
        p.addStat('mood', 8)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Prato feito com arroz, feijão, bife e farofa.' } }))
        break
      case 'buyDrink':
        if (!pay(22)) return false
        p.addStat('mood', 10)
        p.addStat('thirst', 20)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Uma caipirinha gelada. Saúde e humor agradecem (com moderação).' } }))
        break
      case 'gym':
        if (!pay(price)) return false
        p.addStat('fitness', 8)
        p.addStat('mood', 5)
        p.addStat('energy', -12)
        p.addStat('hygiene', -10)
        p.stats.health = clamp(p.stats.health + 2, 0, 100)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Treino concluído! Condicionamento físico +8.', kind: 'success' } }))
        break
      case 'bank':
        window.dispatchEvent(new CustomEvent('gta:openBank'))
        break
      case 'atm':
        window.dispatchEvent(new CustomEvent('gta:openBank'))
        break
      case 'buyClothes':
        if (!pay(120)) return false
        p.setClothing(p.clothes + 1)
        p.addStat('mood', 8)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Roupa nova! Você trocou de visual.', kind: 'success' } }))
        break
      case 'hospital':
        if (!pay(150)) return false
        p.addStat('health', 100)
        p.addStat('mood', 5)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Atendimento completo. Saúde restaurada.', kind: 'success' } }))
        break
      case 'hotel':
        if (!pay(220)) return false
        p.sleepHours(8)
        p.addStat('energy', 45)
        window.dispatchEvent(new CustomEvent('gta:sleep', { detail: { place: 'Hotel Atlântico' } }))
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Quarto reservado. Você dormiu bem.', kind: 'success' } }))
        break
      case 'bail':
        if (!pay(800)) return false
        p.wanted = 0
        window.dispatchEvent(new CustomEvent('gta:wanted', { detail: { level: 0 } }))
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Fiança paga. Ficha limpa (por enquanto).', kind: 'success' } }))
        break
      case 'report':
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Ocorrência registrada. O escrivão anotou tudo.' } }))
        break
      case 'repair':
        if (!pay(price)) return false
        if (this.vehicles.active) { this.vehicles.active.damage = 0; if (this.vehicles.active.mesh.userData.glass) this.vehicles.active.mesh.userData.glass.visible = true }
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Serviço de oficina concluído. Veículo como novo.', kind: 'success' } }))
        break
      case 'sleep':
        p.sleepHours(8)
        p.addStat('energy', 55)
        if (this.world.env) {
          this.world.env.timeOfDay = 7.1
          window.dispatchEvent(new CustomEvent('gta:sleep', { detail: { place: 'sua kitnet' } }))
        }
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Você dormiu até as 07:00. Energia restaurada.', kind: 'success' } }))
        break
      case 'shower':
        p.shower()
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Banho tomado. Higiene +65.', kind: 'success' } }))
        break
      case 'teeth':
        p.brushTeeth()
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Dentes escovados. Sorriso nota 10.' } }))
        break
      case 'tv':
        p.addStat('mood', 8)
        p.addStat('energy', 3)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Você assistiu ao Jornal Nacional fictício e descansou.' } }))
        break
      case 'sit':
        p.addStat('energy', 4)
        p.addStat('mood', 2)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Você sentou no sofá e relaxou um pouco.' } }))
        break
      case 'cook':
        p.addStat('hunger', 50)
        p.addStat('mood', 5)
        p.addItem({ id: 'feijoada', name: 'Feijoada caseira', qty: 1, icon: '🍲', type: 'food', value: 55, price: 0 })
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Feijoada no fogo! +50 fome.' } }))
        break
      case 'clothes':
        p.setClothing(p.clothes + 1)
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Você trocou de roupa.' } }))
        break
      default:
        return true
    }
    window.dispatchEvent(new CustomEvent('gta:stat', { detail: { money: p.money } }))
    return true
  }

  update(dt, input) {
    if (!this.active) return
    this.clock += dt
    const fwd = new THREE.Vector3(Math.sin(this.yaw), 0, -Math.cos(this.yaw))
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, Math.sin(this.yaw))
    const move = new THREE.Vector3()
    move.addScaledVector(fwd, input.forward || 0)
    move.addScaledVector(right, input.right || 0)
    if (move.lengthSq() > 0.001) move.normalize()
    const run = input.run
    const speed = run ? 4.6 : 2.4
    const nx = this.pos.x + move.x * speed * dt
    const nz = this.pos.z + move.z * speed * dt
    let blocked = false
    if (Math.abs(nx) > 13.3 || nz > 9.3 || nz < -9.3) blocked = true
    if (!blocked) {
      for (const o of this.obstacles) {
        if (Math.abs(nx - o.x) < o.hw + 0.3 && Math.abs(nz - o.z) < o.hd + 0.3) { blocked = true; break }
      }
    }
    if (!blocked) { this.pos.x = nx; this.pos.z = nz }
    this.bob += dt * (move.lengthSq() > 0 ? 9 : 1.5)

    const camera = this.cameraRef
    if (camera) {
      const eye = 1.62 + Math.sin(this.bob) * (move.lengthSq() > 0 ? 0.025 : 0.004)
      camera.position.set(this.pos.x, eye, this.pos.z)
      const dir = new THREE.Vector3(
        Math.sin(this.yaw) * Math.cos(this.pitch),
        -Math.sin(this.pitch),
        -Math.cos(this.yaw) * Math.cos(this.pitch)
      )
      camera.lookAt(camera.position.clone().add(dir.multiplyScalar(10)))
    }
    for (const r of this.rings) {
      r.material.opacity = 0.55 + Math.sin(this.clock * 3 + r.position.x) * 0.25
    }
    // needs keep ticking subtly
    this.player.stats.hunger = clamp(this.player.stats.hunger - dt * 0.015, 0, 100)
    this.player.stats.thirst = clamp(this.player.stats.thirst - dt * 0.02, 0, 100)
    this.player.stats.hygiene = clamp(this.player.stats.hygiene - dt * 0.004, 0, 100)
  }

  rotateCamera(dx, dy) {
    if (!this.active) return
    this.yaw -= dx * 0.0022
    this.pitch = clamp(this.pitch + dy * 0.0018, -0.8, 0.8)
  }
}
