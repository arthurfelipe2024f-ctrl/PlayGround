import * as THREE from 'three'
import { createCar } from './vehicleModels.js'
import { GRID_LINES, SPAWN } from '../world/layout.js'
import { clamp, damp, lerp, mulberry32 } from '../core/utils.js'
import { signalAt } from '../world/city.js'

const TRAFFIC_COLORS = [0xd94f3d, 0x2f7fb8, 0xe8e2d2, 0x2b2f33, 0x8a9198, 0x3f9a5a, 0xf2c230, 0x7a4b9a, 0xb8c4c9]

export class VehicleManager {
  constructor(scene, world, player, camera) {
    this.scene = scene
    this.world = world
    this.player = player
    this.camera = camera
    this.rng = mulberry32(2202)
    this.traffic = []
    this.parked = []
    this.active = null
    this.camOrbit = 0
    this.camYaw = 0
    this.npcManager = null
    this.ownedId = null
    this.shake = 0
    this.lightsOn = true
    this.radioOn = false
    this.lastCrash = 0
    this.build()
  }

  build() {
    const owned = this.makeParked('hatch', 0xf0efe8, 52, 614, Math.PI / 2, true)
    owned.owned = true
    owned.name = 'Seu Uno 1.0'
    this.ownedId = owned.id
    this.makeParked('sedan', 0x2f7fb8, -72, 614, Math.PI / 2)
    this.makeParked('suv', 0x22262a, 118, 614, Math.PI / 2)
    this.makeParked('taxi', 0xf2c230, -168, 613.5, Math.PI / 2)
    this.makeParked('pickup', 0x8a9198, 196, 613.5, Math.PI / 2)
    this.makeParked('moto', 0xd94f3d, 88, 614, Math.PI / 2)
    // helicopter on the beach helipad
    const heli = this.makeParked('helicopter', 0x22303c, 420, 668, 0)
    heli.name = 'Helicóptero de turismo'
    heli.isHeli = true
    heli.y = 0.1
    // boat at the pier
    const boat = this.makeParked('boat', 0xeeeae0, 150, 792, 0)
    boat.name = 'Barco de pesca'
    boat.isBoat = true
    this.boat = boat

    this.spawnInitialTraffic()
  }

  makeParked(type, color, x, z, heading, detailed = false) {
    const mesh = createCar(type, color, detailed || type === 'helicopter' || type === 'boat')
    mesh.position.set(x, 0.1, z)
    mesh.rotation.order = 'YXZ'
    mesh.rotation.y = heading
    this.scene.add(mesh)
    const entry = {
      id: 'v' + Math.random().toString(36).slice(2, 8),
      mesh, type, x, z, heading, speed: 0, steer: 0,
      fuel: type === 'helicopter' ? 55 : type === 'boat' ? 40 : 44,
      damage: 0, odometer: 0, parked: true, active: false,
      name: mesh.userData.name || 'Veículo',
      color, detailed: detailed || type === 'helicopter' || type === 'boat',
      y: 0.1,
    }
    this.parked.push(entry)
    return entry
  }

  spawnInitialTraffic() {
    const lines = GRID_LINES
    // guarantee a lively beach avenue
    const beach = 600
    for (let i = 0; i < 7; i++) {
      const dir = i % 2 === 0 ? 1 : -1
      this.spawnTrafficOn(beach + (dir > 0 ? 1 : -1) * (2.6 + (i % 4 === 0 ? 3.6 : 0)), 'x', dir, SPAWN.x - 70 + i * 18)
    }
    for (let i = 0; i < 4; i++) {
      const dir = i % 2 === 0 ? 1 : -1
      this.spawnTrafficOn(0 + (dir > 0 ? 1 : -1) * 2.6, 'z', dir, SPAWN.z - 80 + i * 35)
    }
    while (this.traffic.length < 16) this.spawnNearPlayer(true)
  }

  spawnTrafficOn(lane, axis, dir, along) {
    const typeRoll = this.rng()
    const type = typeRoll > 0.86 ? 'bus' : typeRoll > 0.62 ? 'suv' : typeRoll > 0.38 ? 'sedan' : 'hatch'
    const color = TRAFFIC_COLORS[Math.floor(this.rng() * TRAFFIC_COLORS.length)]
    const mesh = createCar(type, color, false)
    const base = type === 'bus' ? 8.5 : 9 + this.rng() * 4.5
    const entry = {
      id: 't' + Math.random().toString(36).slice(2, 8), mesh, type, axis, dir, lane,
      along: clamp(along, -640, 640), speed: base, base, heading: 0,
      x: 0, z: 0, isTraffic: true, detail: false, name: mesh.userData.name,
    }
    this.setTrafficTransform(entry)
    this.scene.add(mesh)
    this.traffic.push(entry)
    return entry
  }

  setTrafficTransform(e) {
    if (e.axis === 'x') {
      e.x = clamp(e.along, -660, 660)
      e.z = e.lane
      e.heading = e.dir > 0 ? Math.PI / 2 : -Math.PI / 2
    } else {
      e.z = clamp(e.along, -660, 660)
      e.x = e.lane
      e.heading = e.dir > 0 ? 0 : Math.PI
    }
    if (e.mesh) {
      e.mesh.position.set(e.x, e.type === 'bus' ? 0.1 : 0.08, e.z)
      e.mesh.rotation.y = e.heading
    }
  }

  spawnNearPlayer(initial = false) {
    const px = this.player.pos.x, pz = this.player.pos.z
    const axis = this.rng() > 0.42 ? 'x' : 'z'
    let line
    if (axis === 'x') {
      line = GRID_LINES.reduce((best, l) => Math.abs(l - pz) < Math.abs(best - pz) ? l : best, GRID_LINES[0])
      if (initial && Math.abs(line - pz) > 70) line = 600
    } else {
      line = GRID_LINES.reduce((best, l) => Math.abs(l - px) < Math.abs(best - px) ? l : best, GRID_LINES[0])
    }
    const dir = this.rng() > 0.5 ? 1 : -1
    const laneOff = (this.rng() > 0.5 ? 2.6 : 6.2) * dir
    const lane = line + laneOff
    const along = axis === 'x'
      ? clamp(px + (this.rng() - 0.5) * 220, -620, 620)
      : clamp(pz + (this.rng() - 0.5) * 220, -620, 620)
    return this.spawnTrafficOn(lane, axis, dir, along)
  }

  getNearbyVehicle(pos, range = 4.2) {
    let best = null, bd = range
    for (const v of this.parked) {
      if (v === this.active) continue
      const d = Math.hypot(pos.x - v.x, pos.z - v.z)
      if (d < bd) { bd = d; best = v }
    }
    for (const v of this.traffic) {
      const d = Math.hypot(v.x - pos.x, v.z - pos.z)
      if (d < bd) { bd = d; best = v }
    }
    return best
  }

  enter(entry) {
    if (!entry) {
      entry = this.getNearbyVehicle(this.player.pos, 4.5)
      if (!entry) return false
    }
    if (this.active) return false
    if (entry.isTraffic) {
      const i = this.traffic.indexOf(entry)
      if (i >= 0) this.traffic.splice(i, 1)
      entry.isTraffic = false
      window.dispatchEvent(new CustomEvent('gta:crime', { detail: { type: 'carjack', stars: 2, message: 'Roubo de veículo — a polícia foi acionada' } }))
    }
    entry.active = true
    entry.speed = Math.abs(entry.speed || 0) < 1 ? 0 : entry.speed
    entry.y = entry.y || 0.1
    this.active = entry
    this.player.hidden = true
    this.player.mesh.visible = false
    this.camOrbit = 0
    this.camYaw = entry.heading + Math.PI
    window.dispatchEvent(new CustomEvent('gta:enterVehicle', { detail: { name: entry.name } }))
    return true
  }

  exit() {
    if (!this.active) return false
    const v = this.active
    v.active = false
    v.isTraffic = false
    const side = new THREE.Vector3(Math.cos(v.heading), 0, -Math.sin(v.heading))
    let px = v.x + side.x * 2.2, pz = v.z + side.z * 2.2
    if (this.world.isBlocked(px, pz, 0.5)) {
      px = v.x - side.x * 2.2; pz = v.z - side.z * 2.2
      if (this.world.isBlocked(px, pz, 0.5)) { px = v.x; pz = v.z - Math.cos(v.heading) * 2.6 }
    }
    this.player.teleport(px, pz)
    this.player.hidden = false
    this.player.mesh.visible = true
    this.player.camYaw = v.heading + Math.PI
    if (!this.parked.includes(v)) this.parked.push(v)
    this.active = null
    window.dispatchEvent(new CustomEvent('gta:exitVehicle'))
    return true
  }

  toggleLights() {
    this.lightsOn = !this.lightsOn
    const v = this.active
    if (v) {
      if (v.mesh.userData.headlights) v.mesh.userData.headlights.visible = this.lightsOn
      if (v.mesh.userData.taillights) v.mesh.userData.taillights.visible = this.lightsOn
    }
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: this.lightsOn ? 'Faróis ligados' : 'Faróis desligados' } }))
  }

  horn() {
    window.dispatchEvent(new CustomEvent('gta:horn'))
  }

  refuel() {
    const v = this.active || this.getNearbyVehicle(this.player.pos, 6)
    if (!v) return { ok: false, message: 'Nenhum veículo próximo' }
    const capacity = 45
    const missing = capacity - v.fuel
    if (missing < 0.5) return { ok: false, message: 'Tanque já está cheio' }
    const price = missing * 5.89
    if (this.player.money < price) return { ok: false, message: 'Sem dinheiro suficiente' }
    this.player.money -= price
    v.fuel = capacity
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Abastecido: ${missing.toFixed(1)} L — R$ ${price.toFixed(2)}` } }))
    return { ok: true }
  }

  repair() {
    const v = this.active || this.getNearbyVehicle(this.player.pos, 8)
    if (!v) return { ok: false, message: 'Nenhum veículo próximo' }
    if (v.damage < 1) return { ok: false, message: 'Veículo sem danos' }
    const price = Math.ceil(v.damage * 8)
    if (this.player.money < price) return { ok: false, message: 'Sem dinheiro suficiente' }
    this.player.money -= price
    v.damage = 0
    if (v.mesh.userData.glass) v.mesh.userData.glass.visible = true
    window.dispatchEvent(new CustomEvent('gta:notify', { detail: { text: `Conserto concluído — R$ ${price}` } }))
    return { ok: true }
  }

  update(dt, input) {
    this.updateTraffic(dt)
    if (!this.active) return
    const v = this.active
    const isHeli = v.mesh.userData.isHeli
    const isBoat = v.mesh.userData.isBoat
    if (isHeli) this.updateHeli(dt, v, input)
    else if (isBoat) this.updateBoat(dt, v, input)
    else this.updateCar(dt, v, input)

    // pedestrian impact
    if (this.npcManager && (v.speed || 0) > 4.5 && !isHeli) {
      const hit = this.npcManager.findNear(v.x, v.z, 2.0)
      if (hit) {
        this.npcManager.knock(hit, v.speed)
        window.dispatchEvent(new CustomEvent('gta:crime', { detail: { type: 'atropelamento', stars: 2, message: 'Atropelamento! A polícia está a caminho' } }))
        v.speed *= 0.82
        v.damage = Math.min(100, v.damage + 4)
      }
    }

    // mesh placement & wheel animation
    v.mesh.position.set(v.x, v.y || 0.08, v.z)
    v.mesh.rotation.order = 'YXZ'
    v.mesh.rotation.y = v.heading
    if (v.type !== 'boat' && v.type !== 'helicopter') {
      const accel = (v.speed - (v.prevSpeed || v.speed)) / Math.max(dt, 0.001)
      v.mesh.rotation.x = damp(v.mesh.rotation.x, clamp(-accel * 0.004, -0.05, 0.05), 6, dt)
      v.mesh.rotation.z = damp(v.mesh.rotation.z, -v.steer * clamp(Math.abs(v.speed) / 18, 0, 1) * 0.18, 5, dt)
      v.prevSpeed = v.speed
    }
    this.animateWheels(v, dt)
    this.updateCamera(dt, v)

    if (v.mesh.userData.rotor) v.mesh.userData.rotor.rotation.y += dt * (12 + Math.abs(v.speed))
    if (v.mesh.userData.tailRotor) v.mesh.userData.tailRotor.rotation.x += dt * 18
    if (v.mesh.userData.lightbar) {
      const t = performance.now() / 240
      v.mesh.userData.lightbar.red.material.emissiveIntensity = Math.sin(t) > 0 ? 1.8 : 0.15
      v.mesh.userData.lightbar.blue.material.emissiveIntensity = Math.sin(t + Math.PI) > 0 ? 1.8 : 0.15
    }
  }

  animateWheels(v, dt) {
    const wheels = v.mesh.userData.wheels || []
    for (const w of wheels) {
      if (!w || !w.visible) continue
      if (w.position.z > 0.1) w.rotation.y = damp(w.rotation.y, v.steer * 0.9, 8, dt)
      w.rotation.x += (v.speed || 0) * dt / 0.34
    }
  }

  updateCar(dt, v, input) {
    const maxSpeed = v.type === 'bus' ? 17 : v.type === 'suv' ? 29 : v.type === 'pickup' ? 27 : 33
    const accel = v.type === 'bus' ? 4.2 : 9.5
    const engineFactor = 1 - v.damage / 240
    const hasFuel = v.fuel > 0.01
    const fwdInput = input.forward || 0
    const throttle = Math.max(0, fwdInput)
    const brake = Math.max(0, -fwdInput)
    const handbrake = input.handbrake

    if (hasFuel && throttle > 0) v.speed += throttle * accel * engineFactor * dt
    if (brake > 0) {
      if (v.speed > 0.5) v.speed -= brake * 17 * dt
      else if (hasFuel) v.speed -= brake * 5 * dt
    }
    if (handbrake) v.speed -= Math.sign(v.speed) * 12 * dt
    // drag
    v.speed -= v.speed * 0.55 * dt
    v.speed -= Math.sign(v.speed) * 0.5 * dt
    if (Math.abs(v.speed) < 0.05) v.speed = 0
    v.speed = clamp(v.speed, -9, maxSpeed)
    if (!hasFuel) v.speed = damp(v.speed, 0, 1.2, dt)

    const maxSteer = 0.62
    const steerTarget = (input.right || 0) * maxSteer * (1 - clamp(Math.abs(v.speed) / maxSpeed, 0, 0.7) * 0.55)
    v.steer = damp(v.steer || 0, steerTarget, 9, dt)
    const wheelbase = 2.7
    const grip = handbrake ? 0.55 : 1
    v.heading += (v.speed / wheelbase) * Math.tan(v.steer) * dt * grip

    const fx = Math.sin(v.heading), fz = Math.cos(v.heading)
    const nx = v.x + fx * v.speed * dt
    const nz = v.z + fz * v.speed * dt
    const half = (v.mesh.userData.length || 4) / 2
    const corners = []
    for (const s of [-1, 1]) {
      corners.push({ x: nx + fx * half + fz * 0.9 * s, z: nz + fz * half - fx * 0.9 * s })
      corners.push({ x: nx - fx * half + fz * 0.9 * s, z: nz - fz * half - fx * 0.9 * s })
    }
    let hit = false
    for (const c of corners) if (this.world.isBlocked(c.x, c.z, 0.3)) { hit = true; break }
    if (this.world.isWater(nx, nz) && !v.mesh.userData.isBoat) hit = true
    if (hit) {
      const impact = Math.abs(v.speed)
      if (impact > 3.5) {
        v.damage = Math.min(100, v.damage + impact * 1.4)
        this.shake = Math.min(1, impact / 14)
        window.dispatchEvent(new CustomEvent('gta:crash', { detail: { impact } }))
        if (impact > 9 && v.mesh.userData.glass) v.mesh.userData.glass.visible = false
      }
      v.speed = -v.speed * 0.25
    } else {
      v.x = nx; v.z = nz
    }
    v.x = clamp(v.x, -1040, 1040)
    v.z = clamp(v.z, -1070, 940)
    v.odometer += Math.abs(v.speed) * dt
    v.fuel = Math.max(0, v.fuel - (0.006 + Math.abs(v.speed) * 0.00055 + throttle * 0.012) * dt)
    v.y = 0.08 + Math.sin(v.odometer * 4) * 0.002
    if (this.world.isWater(v.x, v.z)) v.y = -0.4
    this.shake = Math.max(0, this.shake - dt * 2)
  }

  updateHeli(dt, v, input) {
    v.speed = damp(v.speed || 0, (input.forward || 0) * 28, 2, dt)
    v.heading += (input.right || 0) * dt * 1.3
    v.altitude = v.altitude ?? (v.y || 0.1)
    // Space climbs, Shift descends; otherwise hold altitude.
    const climb = (input.jump ? 1 : 0) - (input.run ? 1 : 0)
    v.altitude += climb * dt * 9
    v.altitude = Math.max(0.15, Math.min(220, v.altitude))
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading)
    const nx = v.x + fx * v.speed * dt
    const nz = v.z + fz * v.speed * dt
    if (v.altitude < 6 && this.world.isBlocked(nx, nz, 1.6)) {
      v.speed *= -0.2
    } else { v.x = nx; v.z = nz }
    v.y = v.altitude
    v.fuel = Math.max(0, v.fuel - dt * 0.06)
    if (v.fuel <= 0) v.altitude = Math.max(0.15, v.altitude - dt * 9)
  }

  updateBoat(dt, v, input) {
    const fwd = input.forward || 0
    v.speed = damp(v.speed || 0, fwd * (fwd >= 0 ? 14 : 6), 1.8, dt)
    v.heading += (input.right || 0) * dt * 0.75 * clamp(Math.abs(v.speed) / 6, 0, 1)
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading)
    const nx = v.x + fx * v.speed * dt
    const nz = v.z + fz * v.speed * dt
    if (!this.world.isWater(nx, nz)) { v.speed *= -0.3 } else { v.x = nx; v.z = nz }
    v.y = 0.12 + Math.sin(performance.now() * 0.0022) * 0.08
    v.fuel = Math.max(0, v.fuel - dt * 0.03)
  }

  updateTraffic(dt) {
    const px = this.player.pos.x, pz = this.player.pos.z
    for (let i = this.traffic.length - 1; i >= 0; i--) {
      const c = this.traffic[i]
      const tooFar = Math.hypot(c.x - px, c.z - pz) > 320
      if (tooFar) {
        this.scene.remove(c.mesh)
        c.mesh.traverse(o => { if (o.geometry) o.geometry.dispose?.() })
        this.traffic.splice(i, 1)
        this.spawnNearPlayer()
        continue
      }
      let target = c.base
      // traffic lights
      const ahead = c.axis === 'x' ? c.x + c.dir * 14 : c.z + c.dir * 14
      const lineVal = c.axis === 'x' ? GRID_LINES.reduce((b, l) => Math.abs(l - ahead) < Math.abs(b - ahead) ? l : b, GRID_LINES[0]) : GRID_LINES.reduce((b, l) => Math.abs(l - ahead) < Math.abs(b - ahead) ? l : b, GRID_LINES[0])
      const distTo = Math.abs(ahead - lineVal)
      if (distTo < 12) {
        const crossPos = c.axis === 'x' ? c.z : c.x
        const crossLine = GRID_LINES.reduce((b, l) => Math.abs(l - crossPos) < Math.abs(b - crossPos) ? l : b, GRID_LINES[0])
        if (Math.abs(crossLine - crossPos) < 9) {
          const sig = this.world.signals?.find(s => (c.axis === 'x' ? s.x === lineVal && s.z === crossLine : s.x === crossLine && s.z === lineVal))
          if (sig) {
            const state = c.axis === 'x' ? sig.ew : sig.ns
            if (state !== 'green' && Math.abs(ahead - lineVal) < 10) target = 0
          }
        }
      }
      // cars / player ahead
      const lookAhead = 8 + Math.abs(c.speed) * 0.5
      const fx = c.axis === 'x' ? c.dir : 0, fz = c.axis === 'z' ? c.dir : 0
      const aheadX = c.x + fx * lookAhead, aheadZ = c.z + fz * lookAhead
      if (this.active && !this.active.isHeli) {
        const dx = (this.active.x - c.x) * fx + (this.active.z - c.z) * fz
        const lateral = Math.abs((this.active.x - c.x) * (1 - Math.abs(fx)) + (this.active.z - c.z) * (1 - Math.abs(fz)))
        if (dx > 0 && dx < lookAhead && lateral < 3) target = 0
      }
      for (const o of this.traffic) {
        if (o === c) continue
        const dx = (o.x - c.x) * fx + (o.z - c.z) * fz
        const lateral = Math.abs((o.x - c.x) * (1 - Math.abs(fx)) + (o.z - c.z) * (1 - Math.abs(fz)))
        if (dx > 0 && dx < lookAhead && lateral < 2.4) target = Math.min(target, Math.max(0, (dx - 4) * 1.2))
      }
      // lag behind player if blocked by traffic
      c.speed = damp(c.speed, target, target < c.speed ? 4.5 : 1.2, dt)
      c.along += c.dir * c.speed * dt
      if (c.along > 660 || c.along < -660) {
        c.along = -c.dir * 640
      }
      this.setTrafficTransform(c)
      // spin wheels visual
      if (c.mesh.userData.wheels) {
        const w = c.mesh.userData.wheels[0]
        if (w) w.rotation.x += c.speed * dt / 0.34
      }
    }
    // keep population
    let guard = 0
    while (this.traffic.length < 15 && guard++ < 4) this.spawnNearPlayer()
  }

  updateCamera(dt, v) {
    this.camOrbit = damp(this.camOrbit, 0, 1.6, dt)
    const forward = new THREE.Vector3(Math.sin(v.heading), 0, Math.cos(v.heading))
    const speed = Math.abs(v.speed || 0)
    const dist = 6.4 + speed * 0.10 + (v.type === 'bus' ? 4 : 0)
    const angle = v.heading + Math.PI + this.camOrbit
    const height = (v.mesh.userData.isHeli ? 4.5 : v.type === 'bus' ? 4.2 : 2.6) + speed * 0.015
    const target = new THREE.Vector3(
      v.x + Math.sin(angle) * dist,
      (v.y || 0.1) + height,
      v.z + Math.cos(angle) * dist
    )
    if (this.camera.position.distanceTo(target) > 40) this.camera.position.copy(target)
    else this.camera.position.lerp(target, 1 - Math.exp(-8 * dt))
    if (this.shake > 0) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake * 0.6
      this.camera.position.y += (Math.random() - 0.5) * this.shake * 0.4
    }
    const look = new THREE.Vector3(v.x + forward.x * 5, (v.y || 0.1) + 1.3, v.z + forward.z * 5)
    this.camera.lookAt(look)
  }

  getSpeedKmh() {
    if (!this.active) return 0
    return Math.abs(this.active.speed || 0) * 3.6
  }

  serialize() {
    return {
      ownedId: this.ownedId,
      parked: this.parked.filter(p => p.owned || p === this.boat).map(p => ({
        id: p.id, type: p.type, x: p.x, z: p.z, heading: p.heading, fuel: p.fuel, damage: p.damage, owned: p.owned,
      })),
    }
  }
}
