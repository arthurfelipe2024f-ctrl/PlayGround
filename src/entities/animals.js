import * as THREE from 'three'
import { merge, colorize, LAKE_CENTER, FAVELA_CENTER } from '../world/layout.js'
import { mulberry32, clamp } from '../core/utils.js'

function animalMesh(parts, glassParts = []) {
  const g = new THREE.Group()
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
  const geo = merge(parts, null).geometry
  const m = new THREE.Mesh(geo, mat)
  m.castShadow = true
  g.add(m)
  return g
}

function box(list, w, h, d, x, y, z, color, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d)
  if (rx) g.rotateX(rx)
  if (ry) g.rotateY(ry)
  if (rz) g.rotateZ(rz)
  g.translate(x, y, z)
  colorize(g, color)
  list.push(g)
  return g
}

function ball(list, r, x, y, z, color, sx = 1, sy = 1, sz = 1) {
  const g = new THREE.SphereGeometry(r, 7, 5)
  g.scale(sx, sy, sz)
  g.translate(x, y, z)
  colorize(g, color)
  list.push(g)
}

function makeDog(color = 0xc98a4b) {
  const p = []
  box(p, 0.34, 0.32, 0.85, 0, 0.52, 0, color)
  box(p, 0.27, 0.26, 0.32, 0, 0.66, 0.5, color)
  box(p, 0.18, 0.16, 0.26, 0, 0.56, 0.7, color)
  ball(p, 0.07, 0, 0.62, 0.84, 0x2c2118)
  box(p, 0.09, 0.18, 0.06, -0.09, 0.82, 0.47, 0x8a5a2b)
  box(p, 0.09, 0.18, 0.06, 0.09, 0.82, 0.47, 0x8a5a2b)
  for (const [x, z] of [[-0.12, 0.3], [0.12, 0.3], [-0.12, -0.3], [0.12, -0.3]]) box(p, 0.1, 0.42, 0.1, x, 0.25, z, color)
  box(p, 0.06, 0.32, 0.06, 0, 0.7, -0.5, color, -0.6)
  const g = animalMesh(p)
  g.scale.setScalar(1)
  return g
}

function makeCat(color = 0x8a8f96) {
  const p = []
  box(p, 0.22, 0.2, 0.55, 0, 0.42, 0, color)
  ball(p, 0.12, 0, 0.53, 0.32, color)
  box(p, 0.06, 0.12, 0.04, -0.06, 0.67, 0.3, color)
  box(p, 0.06, 0.12, 0.04, 0.06, 0.67, 0.3, color)
  for (const [x, z] of [[-0.08, 0.18], [0.08, 0.18], [-0.08, -0.18], [0.08, -0.18]]) box(p, 0.07, 0.3, 0.07, x, 0.2, z, color)
  box(p, 0.05, 0.3, 0.05, 0, 0.55, -0.32, color, -1.0)
  return animalMesh(p)
}

function makeCapybara() {
  const p = []
  box(p, 0.55, 0.5, 1.15, 0, 0.62, 0, 0x8d6b45)
  box(p, 0.38, 0.36, 0.45, 0, 0.68, 0.62, 0x957148)
  box(p, 0.26, 0.22, 0.3, 0, 0.57, 0.86, 0x7d5c38)
  ball(p, 0.035, 0, 0.86, 0.97, 0x1e1710)
  for (const [x, z] of [[-0.2, 0.35], [0.2, 0.35], [-0.2, -0.35], [0.2, -0.35]]) box(p, 0.14, 0.3, 0.14, x, 0.2, z, 0x7d5c38)
  box(p, 0.08, 0.1, 0.06, 0, 0.95, 0.5, 0x5a3c22)
  return animalMesh(p)
}

function makeCow() {
  const p = []
  box(p, 1.0, 0.9, 2.1, 0, 1.3, 0, 0xf2efe6)
  box(p, 0.55, 0.55, 0.7, 0, 1.5, 1.25, 0xf2efe6)
  box(p, 0.4, 0.3, 0.35, 0, 1.36, 1.62, 0xe8c0b0)
  box(p, 0.5, 0.22, 0.4, 0.28, 1.62, 0.3, 0x2a2a2a)
  box(p, 0.42, 0.2, 0.5, -0.3, 1.2, -0.6, 0x2a2a2a)
  for (const [x, z] of [[-0.35, 0.7], [0.35, 0.7], [-0.35, -0.7], [0.35, -0.7]]) box(p, 0.2, 0.95, 0.2, x, 0.47, z, 0xe8e2d4)
  box(p, 0.06, 1.0, 0.06, 0, 1.2, -1.1, 0x8a8377, -0.4)
  box(p, 0.14, 0.12, 0.14, -0.2, 1.75, 1.22, 0xd8d2c0)
  box(p, 0.14, 0.12, 0.14, 0.2, 1.75, 1.22, 0xd8d2c0)
  return animalMesh(p)
}

function makeChicken() {
  const p = []
  ball(p, 0.24, 0, 0.32, 0, 0xf2efe6, 0.9, 1.0, 1.1)
  ball(p, 0.14, 0, 0.62, 0.16, 0xf2efe6)
  box(p, 0.08, 0.05, 0.12, 0, 0.62, 0.3, 0xe8a33a)
  box(p, 0.18, 0.08, 0.12, 0, 0.75, 0.15, 0xc0392b)
  for (const x of [-0.08, 0.08]) box(p, 0.04, 0.18, 0.04, x, 0.1, 0, 0xe8a33a)
  return animalMesh(p)
}

function makeMonkey() {
  const p = []
  box(p, 0.28, 0.34, 0.34, 0, 0.55, 0, 0x6b4a2f)
  ball(p, 0.16, 0, 0.82, 0.1, 0x5a3a22)
  box(p, 0.14, 0.12, 0.16, 0, 0.78, 0.24, 0xc9a27a)
  for (const x of [-0.12, 0.12]) box(p, 0.07, 0.38, 0.07, x, 0.24, 0.1, 0x5a3a22)
  box(p, 0.06, 0.5, 0.06, 0, 0.55, -0.32, 0x5a3a22, -1.1)
  return animalMesh(p)
}

function makeGator() {
  const p = []
  box(p, 0.5, 0.24, 2.6, 0, 0.22, 0, 0x30452a)
  box(p, 0.34, 0.18, 0.8, 0, 0.2, 1.5, 0x3a5230)
  box(p, 0.3, 0.1, 0.2, 0, 0.18, 1.95, 0x2a3c24)
  for (let i = 0; i < 8; i++) box(p, 0.1, 0.1, 0.1, 0, 0.36, -0.9 + i * 0.28, 0x24361f)
  for (const [x, z] of [[-0.3, 0.6], [0.3, 0.6], [-0.3, -0.5], [0.3, -0.5]]) box(p, 0.12, 0.12, 0.24, x, 0.08, z, 0x2a3c24)
  box(p, 0.1, 0.06, 1.2, 0, 0.1, -1.7, 0x2a3c24)
  ball(p, 0.03, -0.1, 0.32, 1.65, 0xd8b83a)
  ball(p, 0.03, 0.1, 0.32, 1.65, 0xd8b83a)
  return animalMesh(p)
}

export class AnimalManager {
  constructor(scene, world, player) {
    this.scene = scene
    this.world = world
    this.player = player
    this.rng = mulberry32(1212)
    this.animals = []
    this.pet = null
    this.build()
  }

  add(kind, x, z, opts = {}) {
    let mesh
    if (kind === 'dog') mesh = makeDog(opts.color)
    else if (kind === 'cat') mesh = makeCat(opts.color)
    else if (kind === 'capivara') mesh = makeCapybara()
    else if (kind === 'cow') mesh = makeCow()
    else if (kind === 'chicken') mesh = makeChicken()
    else if (kind === 'monkey') mesh = makeMonkey()
    else if (kind === 'jacare') mesh = makeGator()
    else return null
    mesh.position.set(x, 0.1, z)
    const scale = kind === 'cow' ? 1 : kind === 'capivara' ? 1.05 : kind === 'cat' ? 0.9 : 0.95 + this.rng() * 0.2
    mesh.scale.setScalar(scale)
    this.scene.add(mesh)
    const a = {
      kind, mesh, x, z, homeX: x, homeZ: z, yaw: this.rng() * Math.PI * 2,
      speed: 0, tx: x, tz: z, timer: 1 + this.rng() * 3, anim: this.rng() * 6,
      pet: false, name: opts.name || null, hunger: 60, scale,
      adopted: false,
    }
    this.animals.push(a)
    return a
  }

  build() {
    // beach & promenade dogs
    this.add('dog', 40, 624, { color: 0xc98a4b, name: 'Caramelo' })
    this.add('dog', -120, 626, { color: 0x4a3a2a, name: 'Pandora' })
    this.add('dog', 190, 622, { color: 0xe8e2d8, name: 'Branquinho' })
    this.add('cat', 22, 618, { color: 0x8a8f96, name: 'Mimi' })
    this.add('cat', -60, 621, { color: 0xd9a35b, name: 'Frajola' })
    // capybaras at the lake
    for (let i = 0; i < 6; i++) {
      const a = this.rng() * Math.PI * 2
      this.add('capivara', LAKE_CENTER.x + Math.cos(a) * 90, LAKE_CENTER.z + Math.sin(a) * 90)
    }
    // favela & streets
    this.add('dog', FAVELA_CENTER.x - 60, FAVELA_CENTER.z + 80, { color: 0x6b4a2f, name: 'Zezinho' })
    this.add('monkey', FAVELA_CENTER.x + 20, FAVELA_CENTER.z + 20)
    this.add('monkey', FAVELA_CENTER.x - 40, FAVELA_CENTER.z - 20)
    this.add('monkey', FAVELA_CENTER.x + 60, FAVELA_CENTER.z + 40)
    // farm
    for (let i = 0; i < 8; i++) this.add('cow', -880 + (this.rng() - 0.5) * 100, 80 + (this.rng() - 0.5) * 160)
    for (let i = 0; i < 6; i++) this.add('chicken', -940 + (this.rng() - 0.5) * 60, 300 + (this.rng() - 0.5) * 60)
    // jacarés
    this.add('jacare', -330, 430)
    this.add('jacare', -280, 380)

    this.buildBirds()
  }

  buildBirds() {
    const p = []
    const wing = new THREE.PlaneGeometry(1.1, 0.34)
    wing.rotateX(-Math.PI / 2)
    wing.translate(0.55, 0, 0)
    colorize(wing, 0x2a2d33)
    p.push(wing)
    const wing2 = wing.clone()
    wing2.scale(-1, 1, 1)
    p.push(wing2)
    const body = new THREE.SphereGeometry(0.18, 5, 4)
    body.scale(1, 0.7, 1.7)
    colorize(body, 0x383c42)
    p.push(body)
    const geo = merge(p, null).geometry
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide })
    this.birds = new THREE.InstancedMesh(geo, mat, 46)
    this.birdData = []
    for (let i = 0; i < 46; i++) {
      const a = this.rng() * Math.PI * 2
      const r = 40 + this.rng() * 260
      this.birdData.push({
        a, r, y: 22 + this.rng() * 45, speed: 0.05 + this.rng() * 0.12,
        x: 0, z: 0, phase: this.rng() * 10, cx: -20 + this.rng() * 200, cz: 640,
      })
    }
    this.scene.add(this.birds)
  }

  nearest(pos, range = 3.2) {
    let best = null, bd = range
    for (const a of this.animals) {
      const d = Math.hypot(a.x - pos.x, a.z - pos.z)
      if (d < bd) { bd = d; best = a }
    }
    return best
  }

  adopt(a) {
    if (a.kind !== 'dog' || a.adopted) return false
    a.adopted = true
    a.pet = true
    a.name = a.name || 'Caramelo'
    this.pet = a
    this.player.adoptedPet = { name: a.name, kind: 'dog' }
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `${a.name} foi adotado! Ele agora te acompanha.` } }))
    return true
  }

  feed(a) {
    if (!a) return false
    a.hunger = 100
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Você alimentou ${a.name || 'o animal'}.` } }))
    return true
  }

  update(dt, env) {
    const px = this.player.pos.x, pz = this.player.pos.z
    for (const a of this.animals) {
      const dPlayer = Math.hypot(a.x - px, a.z - pz)
      let tx = a.tx, tz = a.tz
      let speed = 0.8
      if (a.adopted) {
        tx = px; tz = pz
        speed = dPlayer > 8 ? 4.2 : dPlayer > 3.2 ? 2.2 : 0
        if (dPlayer < 2.4) speed = 0
      } else if (dPlayer < 5.5 && a.kind !== 'jacare') {
        const dx = a.x - px, dz = a.z - pz
        const l = Math.hypot(dx, dz) || 1
        tx = a.x + dx / l * 10; tz = a.z + dz / l * 10
        speed = a.kind === 'cow' ? 2.2 : 4.6
        a.timer = 1
      } else if (a.kind === 'jacare') {
        if (dPlayer < 8) {
          tx = px; tz = pz; speed = dPlayer < 3 ? 0 : 2.2
          if (dPlayer < 2.2) { this.player.damage(dt * 12); this.player.stats.mood = clamp(this.player.stats.mood - dt * 2, 0, 100) }
        }
      } else {
        a.timer -= dt
        if (a.timer <= 0) {
          a.timer = 2 + this.rng() * 6
          a.tx = a.homeX + (this.rng() - 0.5) * 34
          a.tz = a.homeZ + (this.rng() - 0.5) * 34
          tx = a.tx; tz = a.tz
        }
      }
      const dx = tx - a.x, dz = tz - a.z
      const d = Math.hypot(dx, dz)
      if (d > 0.6 && speed > 0.01) {
        const nx = a.x + dx / d * speed * dt
        const nz = a.z + dz / d * speed * dt
        const waterOk = a.kind === 'jacare' || a.kind === 'capivara'
        if (!this.world.isBlocked(nx, nz, 0.4) && (waterOk || !this.world.isWater(nx, nz))) {
          a.x = nx; a.z = nz
          a.yaw = Math.atan2(dx, dz)
        } else {
          a.tx = a.homeX + (this.rng() - 0.5) * 30
          a.tz = a.homeZ + (this.rng() - 0.5) * 30
          a.timer = 2
        }
        a.anim += dt * (speed + 2)
      }
      // avoid crossing far
      if (Math.hypot(a.x - a.homeX, a.z - a.homeZ) > 80 && !a.adopted) {
        a.x = a.homeX; a.z = a.homeZ
      }
      if (!a.adopted) speed = 0
      const swim = a.kind === 'jacare' || a.kind === 'capivara'
      const ground = (this.world.isWater(a.x, a.z) && swim) ? -0.12 : this.world.groundHeight(a.x, a.z)
      const bob = Math.sin(a.anim) * (a.kind === 'dog' || a.kind === 'cat' ? 0.03 : 0.015)
      a.mesh.position.set(a.x, ground + (swim && this.world.isWater(a.x, a.z) ? 0.15 : 0.02) + bob, a.z)
      a.mesh.rotation.y = a.yaw
      a.hunger = clamp(a.hunger - dt * 0.02, 0, 100)
    }

    // birds circling
    const dummy = this._dummy || (this._dummy = new THREE.Object3D())
    const t = performance.now() * 0.001
    for (let i = 0; i < this.birdData.length; i++) {
      const b = this.birdData[i]
      b.a += b.speed * dt
      const x = b.cx + Math.cos(b.a) * b.r
      const z = b.cz + Math.sin(b.a) * b.r
      dummy.position.set(x, b.y + Math.sin(t + b.phase) * 2, z)
      dummy.rotation.y = -b.a
      dummy.rotation.z = Math.sin(t * 6 + b.phase) * 0.25
      dummy.rotation.x = 0
      const s = 0.7 + Math.sin(b.phase) * 0.2
      dummy.scale.setScalar(s)
      dummy.updateMatrix()
      this.birds.setMatrixAt(i, dummy.matrix)
    }
    this.birds.instanceMatrix.needsUpdate = true
  }
}
