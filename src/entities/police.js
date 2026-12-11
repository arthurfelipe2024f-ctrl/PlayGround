import * as THREE from 'three'
import { createCar } from './vehicleModels.js'
import { GRID_LINES } from '../world/layout.js'
import { clamp, damp, lerp } from '../core/utils.js'

const DELEGACIA = { x: -198 + 8 * 36, z: 596 }

export class PoliceSystem {
  constructor(scene, world, player, vehicles) {
    this.scene = scene
    this.world = world
    this.player = player
    this.vehicles = vehicles
    this.units = []
    this.cooldown = 0
    this.evadeTimer = 0
    this.fineCooldown = 0
    this.speedTimer = 0
    this.sirensOn = false
    this.arresting = false
    this.arrestTimer = 0
    this.yearCount = 0
    this.buildStation()
    window.addEventListener('gta:crime', (e) => this.addWanted(e.detail.stars || 1, e.detail.message))
  }

  buildStation() {
    // officer figures outside the delegacia
    const group = new THREE.Group()
    const shirt = new THREE.MeshStandardMaterial({ color: 0x1d2a45, roughness: 0.8 })
    const pants = new THREE.MeshStandardMaterial({ color: 0x151a24, roughness: 0.9 })
    const skin = new THREE.MeshStandardMaterial({ color: 0x8d5a3b, roughness: 0.8 })
    for (const [dx, dz, ry] of [[-5, 2, 0.2], [5, 2, -0.2]]) {
      const g = new THREE.Group()
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.66, 0.32), shirt)
      torso.position.y = 1.2
      g.add(torso)
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), skin)
      head.position.y = 1.72
      g.add(head)
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 10), shirt)
      cap.position.y = 1.85
      g.add(cap)
      for (const lx of [-0.14, 0.14]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.8, 0.2), pants)
        leg.position.set(lx, 0.45, 0)
        g.add(leg)
      }
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.09, 0.34), new THREE.MeshStandardMaterial({ color: 0x111 }))
      belt.position.y = 0.92
      g.add(belt)
      g.position.set(DELEGACIA.x + dx, 0.16, DELEGACIA.z + dz)
      g.rotation.y = ry
      group.add(g)
    }
    this.scene.add(group)
  }

  addWanted(stars, message) {
    const p = this.player
    p.wanted = clamp(p.wanted + stars, 0, 5)
    p.stats.mood = clamp(p.stats.mood - stars * 3, 0, 100)
    this.evadeTimer = 0
    window.dispatchEvent(new CustomEvent('gta:wanted', { detail: { level: p.wanted, message } }))
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: message || 'Você está sendo procurado!', kind: 'danger' } }))
    this.ensureUnits()
  }

  setWanted(n) {
    this.player.wanted = clamp(n, 0, 5)
    window.dispatchEvent(new CustomEvent('gta:wanted', { detail: { level: this.player.wanted } }))
    if (this.player.wanted > 0) this.ensureUnits()
  }

  ensureUnits() {
    const desired = this.player.wanted === 0 ? 0 : Math.min(4, 1 + Math.floor(this.player.wanted / 1.4))
    while (this.units.length < desired) this.spawnUnit()
  }

  spawnUnit() {
    const p = this.player.pos
    const spot = this.roadCandidate(42, 105)
    let x, z
    if (spot) { x = spot.x; z = spot.z }
    else {
      const angle = Math.random() * Math.PI * 2
      const dist = 55 + Math.random() * 45
      x = p.x + Math.cos(angle) * dist
      z = p.z + Math.sin(angle) * dist
    }
    const mesh = createCar('police', 0x1d2a3a, false)
    mesh.position.set(x, 0.1, z)
    this.scene.add(mesh)
    const unit = {
      mesh, x, z, heading: 0, speed: 0, type: 'police',
      damage: 0, fuel: 50, lightPhase: 0, stuck: 0, y: 0.1,
    }
    // start with the car already driving toward the player
    unit.heading = Math.atan2(p.x - x, p.z - z)
    mesh.rotation.y = unit.heading
    this.units.push(unit)
    window.dispatchEvent(new CustomEvent('gta:sirenStart'))
  }

  nearestGrid(v) {
    return GRID_LINES.reduce((b, l) => Math.abs(l - v) < Math.abs(b - v) ? l : b, GRID_LINES[0])
  }

  /** Pick a clear spot on the road network near the player, used to spawn and to rescue stuck units. */
  roadCandidate(minD = 25, maxD = 100) {
    const p = this.player.pos
    const options = []
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 2
      for (const dist of [minD, (minD + maxD) * 0.5, maxD]) {
        let x = p.x + Math.cos(angle) * dist
        let z = p.z + Math.sin(angle) * dist
        // Snap to whichever nearby avenue is closer so units arrive by road.
        const gx = this.nearestGrid(x)
        const gz = this.nearestGrid(z)
        if (Math.abs(gx - x) < Math.abs(gz - z)) x = gx
        else z = gz
        const d = Math.hypot(x - p.x, z - p.z)
        if (d < minD - 1 || d > maxD + 24) continue
        if (this.world.isBlocked(x, z, 1.4)) continue
        options.push({ x, z })
      }
    }
    if (!options.length) return null
    return options[Math.floor(Math.random() * options.length)]
  }

  relocateUnit(u) {
    const spot = this.roadCandidate(20, 55)
    if (!spot) return false
    u.x = spot.x
    u.z = spot.z
    u.speed = 3
    u.stuck = 0
    u.heading = Math.atan2(this.player.pos.x - u.x, this.player.pos.z - u.z)
    u.mesh.position.set(u.x, 0.08, u.z)
    u.mesh.rotation.y = u.heading
    return true
  }

  update(dt) {
    const p = this.player
    this.cooldown -= dt
    this.fineCooldown -= dt
    this.ensureUnits()

    if (this.arresting) {
      this.arrestTimer -= dt
      if (this.arrestTimer <= 0) this.finishArrest()
      return
    }

    // police pursuit
    const distP = (u) => Math.hypot(u.x - p.pos.x, u.z - p.pos.z)
    for (const u of this.units) {
      const target = this.vehicles.active || p.pos
      const tx = target.x, tz = target.z
      let desired = Math.atan2(tx - u.x, tz - u.z)
      const d = Math.hypot(tx - u.x, tz - u.z)
      const maxSpeed = 14 + p.wanted * 3.5
      const targetSpeed = p.wanted > 0 ? (d > 14 ? maxSpeed : d > 6 ? 7 : 0) : 0
      u.speed = damp(u.speed, targetSpeed, 2.2, dt)
      const diff = ((desired - u.heading + Math.PI * 3) % (Math.PI * 2)) - Math.PI
      u.heading += clamp(diff, -1.8 * dt * (0.8 + u.speed / 20), 1.8 * dt * (0.8 + u.speed / 20))
      const fx = Math.sin(u.heading), fz = Math.cos(u.heading)
      const nx = u.x + fx * u.speed * dt
      const nz = u.z + fz * u.speed * dt
      const blocked = this.world.isBlocked(nx, nz, 1.1) || (!this.vehicles.active && false)
      if (!blocked) {
        u.x = nx; u.z = nz
        u.stuck = 0
      } else {
        u.speed *= 0.4
        u.stuck += dt
        u.heading += dt * 1.6
        if (u.stuck > 1.2) {
          // Pursuit has no full pathfinding: after being pinned for a moment,
          // rejoin the road network near the player instead of staying stuck forever.
          if (!this.relocateUnit(u)) {
            const s = this.world.colliders.resolve(new THREE.Vector3(u.x, 0, u.z), 1.2)
            u.x = s.x; u.z = s.z
            u.stuck = 0
          }
        }
      }
      u.mesh.position.set(u.x, 0.08, u.z)
      u.mesh.rotation.y = u.heading
      u.mesh.rotation.z = damp(u.mesh.rotation.z, -clamp(diff, -1, 1) * 0.06, 6, dt)
      // lightbar
      const t = performance.now() / 220
      if (u.mesh.userData.lightbar) {
        u.mesh.userData.lightbar.red.material.emissiveIntensity = Math.sin(t) > 0 ? 2.2 : 0.15
        u.mesh.userData.lightbar.blue.material.emissiveIntensity = Math.sin(t + Math.PI) > 0 ? 2.2 : 0.15
      }
      for (const w of (u.mesh.userData.wheels || [])) if (w.visible) w.rotation.x += u.speed * dt / 0.34
    }

    // arrest / collision
    if (p.wanted > 0 && !this.vehicles.active) {
      for (const u of this.units) {
        if (Math.hypot(u.x - p.pos.x, u.z - p.pos.z) < 4.4) { this.startArrest(); break }
      }
    } else if (p.wanted > 0 && this.vehicles.active && this.vehicles.active.speed < 3.5) {
      for (const u of this.units) {
        if (Math.hypot(u.x - p.pos.x, u.z - p.pos.z) < 5.4) { this.startArrest(); break }
      }
    }

    // evasion
    const minDist = this.units.length ? Math.min(...this.units.map(distP)) : 999
    if (p.wanted > 0 && minDist > 130) {
      this.evadeTimer += dt
      if (this.evadeTimer > 8) {
        this.evadeTimer = 0
        p.wanted = Math.max(0, p.wanted - 1)
        window.dispatchEvent(new CustomEvent('gta:wanted', { detail: { level: p.wanted } }))
        window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: p.wanted === 0 ? 'Você despistou a polícia.' : 'A polícia perdeu seu rastro...', kind: 'success' } }))
        if (p.wanted === 0) this.clearUnits()
      }
    } else if (minDist < 90) {
      this.evadeTimer = 0
    }

    // traffic fines (radar + red light)
    if (this.vehicles.active && this.vehicles.active.type !== 'helicopter' && this.vehicles.active.type !== 'boat') {
      const kmh = this.vehicles.getSpeedKmh()
      if (kmh > 95) this.speedTimer += dt
      else this.speedTimer = Math.max(0, this.speedTimer - dt)
      if (this.speedTimer > 1.2 && this.fineCooldown <= 0) {
        this.speedTimer = 0
        this.fineCooldown = 10
        this.fine(293.47, 'Excesso de velocidade (radar eletrônico)')
      }
      const v = this.vehicles.active
      const gx = GRID_LINES.reduce((b, l) => Math.abs(l - v.x) < Math.abs(b - v.x) ? l : b, GRID_LINES[0])
      const gz = GRID_LINES.reduce((b, l) => Math.abs(l - v.z) < Math.abs(b - v.z) ? l : b, GRID_LINES[0])
      if (Math.abs(v.x - gx) < 9 && Math.abs(v.z - gz) < 9 && Math.abs(v.speed) > 3 && this.fineCooldown <= 0) {
        const sig = this.world.signals?.find(s => s.x === gx && s.z === gz)
        if (sig) {
          const axis = Math.abs(Math.sin(v.heading)) > Math.abs(Math.cos(v.heading)) ? 'ew' : 'ns'
          if (sig[axis] === 'red') {
            this.fineCooldown = 12
            this.fine(195.23, 'Avanço de sinal vermelho')
          }
        }
      }
    }

    // if wanted is zero, remove units eventually
    if (p.wanted === 0 && this.units.length && this.cooldown <= 0) {
      this.cooldown = 8
      const u = this.units.shift()
      this.scene.remove(u.mesh)
      if (!this.units.length) window.dispatchEvent(new CustomEvent('gta:sirenStop'))
    }
  }

  fine(value, label) {
    this.player.money = Math.max(0, this.player.money - value)
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Multa: ${label} — R$ ${value.toFixed(2)}`, kind: 'danger' } }))
    window.dispatchEvent(new CustomEvent('gta:fine', { detail: { value, label } }))
  }

  startArrest() {
    if (this.arresting) return
    this.arresting = true
    this.arrestTimer = 2.6
    const fine = 350 + this.player.wanted * 320
    this.fine(fine, 'Prisão em flagrante')
    window.dispatchEvent(new CustomEvent('gta:arrest', { detail: { fine, level: this.player.wanted } }))
    this.arrestFine = fine
  }

  finishArrest() {
    this.arresting = false
    this.player.wanted = 0
    if (this.vehicles.active) this.vehicles.exit()
    this.player.teleport(DELEGACIA.x, DELEGACIA.z + 3)
    this.player.stats.mood = clamp(this.player.stats.mood - 15, 0, 100)
    this.player.stats.energy = clamp(this.player.stats.energy - 20, 0, 100)
    this.clearUnits()
    window.dispatchEvent(new CustomEvent('gta:wanted', { detail: { level: 0 } }))
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: 'Liberado após pagar a fiança. Ficha registrada.', kind: 'danger' } }))
  }

  clearUnits() {
    for (const u of this.units) this.scene.remove(u.mesh)
    this.units.length = 0
    window.dispatchEvent(new CustomEvent('gta:sirenStop'))
  }

  serialize() { return { wanted: this.player.wanted, fines: this.fineCount || 0 } }
}
