import * as THREE from 'three'
import { clamp, damp, lerp } from '../core/utils.js'

export const DEFAULT_STATS = {
  hunger: 88, thirst: 82, energy: 90, hygiene: 86, health: 100, mood: 78, fitness: 24,
}

export class Player {
  constructor(scene, world) {
    this.world = world
    const spawnX = world.spawnX ?? 8
    const spawnZ = world.spawnZ ?? 640
    this.pos = new THREE.Vector3(spawnX, world.groundHeight(spawnX, spawnZ), spawnZ)
    this.vel = new THREE.Vector3()
    this.yaw = 0
    this.camYaw = 0
    this.camPitch = 0.20
    this.camDist = 5.4
    this.firstPerson = false
    this.cinematic = false
    this.stats = { ...DEFAULT_STATS }
    this.money = 1250
    this.bank = 4800
    this.inventory = [
      { id: 'agua', name: 'Água mineral', qty: 2, icon: '💧', type: 'drink', value: 18, price: 5 },
      { id: 'sanduiche', name: 'Sanduíche natural', qty: 2, icon: '🥪', type: 'food', value: 26, price: 12 },
      { id: 'cafe', name: 'Cafézinho', qty: 1, icon: '☕', type: 'drink', value: 10, price: 4 },
    ]
    this.clothes = 0
    this.speed = 0
    this.grounded = true
    this.swimming = false
    this.jumpVel = 0
    this.animPhase = 0
    this.staminaCooldown = 0
    this.sitting = false
    this.adoptedPet = null
    this.wanted = 0
    this.lastDamage = 0
    this.stepTimer = 0
    this.walkTarget = null
    this.hidden = false
    this.build(scene)
  }

  build(scene) {
    const g = new THREE.Group()
    const skin = new THREE.MeshStandardMaterial({ color: 0x9a6a4a, roughness: 0.75 })
    const shirt = new THREE.MeshStandardMaterial({ color: 0xf2d44f, roughness: 0.85 })
    const shorts = new THREE.MeshStandardMaterial({ color: 0x2c6a4a, roughness: 0.85 })
    const shoe = new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.6 })
    const hair = new THREE.MeshStandardMaterial({ color: 0x1d1510, roughness: 0.9 })
    this.materials = { skin, shirt, shorts, shoe, hair }

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.62, 0.3), shirt)
    torso.position.y = 1.22
    g.add(torso)
    const hips = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 0.3), shorts)
    hips.position.y = 0.9
    g.add(hips)

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 14, 12), skin)
    head.position.y = 1.72
    g.add(head)
    const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.195, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hair)
    hairMesh.position.y = 1.755
    g.add(hairMesh)
    // face hint
    const eyes = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.02), new THREE.MeshBasicMaterial({ color: 0x151515 }))
    eyes.position.set(0, 1.75, 0.177)
    g.add(eyes)

    const mkLimb = (w, h, mat, px, py, pz) => {
      const pivot = new THREE.Group()
      pivot.position.set(px, py, pz)
      const geo = new THREE.BoxGeometry(w, h, w)
      geo.translate(0, -h / 2, 0)
      const mesh = new THREE.Mesh(geo, mat)
      mesh.castShadow = true
      pivot.add(mesh)
      g.add(pivot)
      return pivot
    }
    this.armL = mkLimb(0.15, 0.55, skin, -0.34, 1.48, 0)
    this.armR = mkLimb(0.15, 0.55, skin, 0.34, 1.48, 0)
    this.legL = mkLimb(0.18, 0.78, shorts, -0.14, 0.86, 0)
    this.legR = mkLimb(0.18, 0.78, shorts, 0.14, 0.86, 0)
    // shoes
    for (const [pivot] of [[this.legL], [this.legR]]) {
      const sh = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.3), shoe)
      sh.position.set(0, -0.78, 0.06)
      pivot.add(sh)
    }
    // backpack
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.4, 0.16), new THREE.MeshStandardMaterial({ color: 0x34495e, roughness: 0.9 }))
    bag.position.set(0, 1.24, -0.22)
    g.add(bag)

    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })
    g.visible = true
    this.mesh = g
    scene.add(g)
    this.nameTag = null
  }

  setClothing(variant) {
    this.clothes = variant
    const shirts = [0xf2d44f, 0xd94f3d, 0x2f7fb8, 0x3f9a5a, 0xf0efe9, 0x8e44ad]
    const pants = [0x2c6a4a, 0x2b3a55, 0x4a3b2d, 0x22262a, 0xc9b58a]
    this.materials.shirt.color.setHex(shirts[variant % shirts.length])
    this.materials.shorts.color.setHex(pants[variant % pants.length])
  }

  get eyeY() { return this.pos.y + 1.6 }

  addStat(key, v) {
    this.stats[key] = clamp((this.stats[key] || 0) + v, 0, 100)
  }

  addItem(item) {
    const found = this.inventory.find(i => i.id === item.id)
    if (found) found.qty += item.qty || 1
    else this.inventory.push({ ...item, qty: item.qty || 1 })
  }

  useItem(id) {
    const item = this.inventory.find(i => i.id === id)
    if (!item || item.qty <= 0) return false
    item.qty--
    if (item.type === 'food') { this.addStat('hunger', item.value); this.addStat('mood', 2) }
    if (item.type === 'drink') this.addStat('thirst', item.value)
    if (item.type === 'med') this.addStat('health', item.value)
    if (item.qty <= 0) this.inventory = this.inventory.filter(i => i !== item)
    return true
  }

  sleepHours(hours) {
    this.addStat('energy', 55)
    this.addStat('hygiene', -8)
    this.addStat('hunger', -8)
    return hours
  }

  shower() { this.addStat('hygiene', 65); this.addStat('mood', 4) }
  brushTeeth() { this.addStat('hygiene', 12); this.addStat('mood', 2) }

  damage(amount) {
    this.stats.health = clamp(this.stats.health - amount, 0, 100)
    this.stats.mood = clamp(this.stats.mood - amount * 0.3, 0, 100)
    this.lastDamage = 1.2
  }

  update(dt, input, world, env, camera) {
    if (this.hidden) return
    const wasSwimming = this.swimming
    this.swimming = world.isWater(this.pos.x, this.pos.z) && this.pos.y < 0.4

    // needs
    this.stats.hunger = clamp(this.stats.hunger - dt * (0.032 + this.speed * 0.0025), 0, 100)
    this.stats.thirst = clamp(this.stats.thirst - dt * (0.045 + this.speed * 0.003), 0, 100)
    this.stats.energy = clamp(this.stats.energy - dt * (0.012 + this.speed * 0.0012), 0, 100)
    this.stats.hygiene = clamp(this.stats.hygiene - dt * 0.008, 0, 100)
    if (this.stats.hunger <= 0 || this.stats.thirst <= 0) this.stats.health = clamp(this.stats.health - dt * 0.4, 0, 100)
    if (this.stats.hunger > 45 && this.stats.thirst > 45 && this.stats.energy > 20) this.stats.health = clamp(this.stats.health + dt * 0.05, 0, 100)
    if (env.isNight) this.stats.energy = clamp(this.stats.energy - dt * 0.004, 0, 100)
    if (env.weather === 'rain' || env.weather === 'storm') this.stats.mood = clamp(this.stats.mood - dt * 0.02, 0, 100)
    if (this.wanted > 0) this.stats.mood = clamp(this.stats.mood - dt * 0.03, 0, 100)
    if (this.lastDamage > 0) this.lastDamage -= dt
    this.stats.mood = clamp(this.stats.mood + dt * 0.004, 0, 100)

    // movement
    const fwd = new THREE.Vector3(Math.sin(this.camYaw), 0, -Math.cos(this.camYaw))
    const right = new THREE.Vector3(Math.cos(this.camYaw), 0, Math.sin(this.camYaw))
    const move = new THREE.Vector3()
    move.addScaledVector(fwd, input.forward || 0)
    move.addScaledVector(right, input.right || 0)
    const hasMove = move.lengthSq() > 0.001
    if (hasMove) move.normalize()
    const canRun = input.run && this.stats.energy > 8 && !this.swimming
    const maxSpeed = this.swimming ? 2.0 : canRun ? 6.3 : 3.2
    const target = hasMove ? maxSpeed : 0
    this.speed = damp(this.speed, target, this.swimming ? 4 : 9, dt)
    if (hasMove) {
      this.vel.x = damp(this.vel.x, move.x * this.speed, 10, dt)
      this.vel.z = damp(this.vel.z, move.z * this.speed, 10, dt)
      this.yaw = Math.atan2(move.x, -move.z)
      if (canRun) {
        this.stats.energy = clamp(this.stats.energy - dt * 0.55, 0, 100)
        this.stats.fitness = clamp(this.stats.fitness + dt * 0.05, 0, 100)
      }
    } else {
      this.vel.x = damp(this.vel.x, 0, 12, dt)
      this.vel.z = damp(this.vel.z, 0, 12, dt)
    }

    let nx = this.pos.x + this.vel.x * dt
    let nz = this.pos.z + this.vel.z * dt
    const r = 0.36
    if (!world.isBlocked(nx, this.pos.z, r)) this.pos.x = nx
    else this.vel.x *= -0.15
    if (!world.isBlocked(this.pos.x, nz, r)) this.pos.z = nz
    else this.vel.z *= -0.15
    this.pos.x = clamp(this.pos.x, -1050, 1050)
    this.pos.z = clamp(this.pos.z, -1080, 950)

    // vertical / jump / swim
    const ground = world.groundHeight(this.pos.x, this.pos.z)
    if (this.swimming) {
      this.pos.y = damp(this.pos.y, -0.65 + Math.sin(performance.now() * 0.003) * 0.08, 3, dt)
      if (!wasSwimming) window.dispatchEvent(new CustomEvent('gta:splash'))
    } else {
      if (this.jumpVel > 0 || this.pos.y > ground + 0.05) {
        this.jumpVel -= 17 * dt
        this.pos.y += this.jumpVel * dt
        if (this.pos.y <= ground) { this.pos.y = ground; this.jumpVel = 0; this.grounded = true }
        else this.grounded = false
      } else {
        this.pos.y = damp(this.pos.y, ground, 16, dt)
      }
      if (input.jump && this.grounded && !this.sitting) {
        this.jumpVel = 5.4
        this.grounded = false
        this.stats.energy = clamp(this.stats.energy - 1.2, 0, 100)
      }
    }
    if (this.sitting) this.speed = 0

    // animation
    const moving = this.speed > 0.25
    this.animPhase += dt * (this.swimming ? 5 : moving ? (3 + this.speed * 1.15) : 1.2)
    const swing = moving ? Math.sin(this.animPhase) * clamp(this.speed / 4.2, 0.2, 1.1) : Math.sin(this.animPhase) * 0.05
    if (this.swimming) {
      this.armL.rotation.x = Math.sin(this.animPhase * 1.4) * 1.6 - 0.4
      this.armR.rotation.x = Math.sin(this.animPhase * 1.4 + Math.PI) * 1.6 - 0.4
      this.legL.rotation.x = Math.sin(this.animPhase * 1.8) * 0.5
      this.legR.rotation.x = Math.sin(this.animPhase * 1.8 + Math.PI) * 0.5
    } else {
      this.legL.rotation.x = swing
      this.legR.rotation.x = -swing
      this.armL.rotation.x = -swing * 0.8
      this.armR.rotation.x = swing * 0.8
    }
    this.armL.rotation.z = 0.06
    this.armR.rotation.z = -0.06
    this.mesh.position.copy(this.pos)
    this.mesh.rotation.y = this.yaw
    const bob = moving && !this.swimming ? Math.abs(Math.sin(this.animPhase * 1.0)) * 0.035 : Math.sin(performance.now() * 0.0015) * 0.008
    this.mesh.position.y += bob
    if (this.swimming) {
      this.mesh.rotation.x = 0.85
      this.mesh.position.y -= 0.9
    } else {
      this.mesh.rotation.x = 0
    }
    if (this.sitting) {
      this.mesh.position.y = this.pos.y + 0.45
      this.legL.rotation.x = -1.4
      this.legR.rotation.x = -1.4
    }

    // footsteps
    if (moving && !this.swimming) {
      this.stepTimer -= dt * (this.speed / 2.6)
      if (this.stepTimer <= 0) {
        this.stepTimer = 0.42
        window.dispatchEvent(new CustomEvent('gta:footstep', { detail: { surface: world.isBlocked(this.pos.x, this.pos.z, 0) ? 'concrete' : 'street' } }))
      }
    }

    // camera
    this.updateCamera(dt, camera, world)
  }

  updateCamera(dt, camera, world) {
    if (!camera) return
    const head = new THREE.Vector3(this.pos.x, this.pos.y + 1.55, this.pos.z)
    if (this.firstPerson) {
      camera.position.set(this.pos.x, this.eyeY - 0.05, this.pos.z)
      const dir = new THREE.Vector3(
        Math.sin(this.camYaw) * Math.cos(this.camPitch),
        -Math.sin(this.camPitch),
        -Math.cos(this.camYaw) * Math.cos(this.camPitch)
      )
      camera.lookAt(camera.position.clone().add(dir.multiplyScalar(10)))
      this.mesh.visible = false
      return
    }
    this.mesh.visible = !this.hidden
    const d = this.camDist * (this.cinematic ? 1.4 : 1)
    const cp = Math.cos(this.camPitch), sp = Math.sin(this.camPitch)
    const targetCam = new THREE.Vector3(
      this.pos.x - Math.sin(this.camYaw) * d * cp,
      head.y + sp * d + 0.35,
      this.pos.z + Math.cos(this.camYaw) * d * cp
    )
    const groundY = world.groundHeight(targetCam.x, targetCam.z) + 0.5
    if (targetCam.y < groundY) targetCam.y = groundY
    camera.position.lerp(targetCam, 1 - Math.exp(-12 * dt))
    const look = head.clone()
    look.y -= 0.12
    camera.lookAt(look)
  }

  teleport(x, z) {
    this.pos.x = x
    this.pos.z = z
    this.pos.y = this.world.groundHeight(x, z)
    this.vel.set(0, 0, 0)
  }

  serialize() {
    return {
      pos: { x: this.pos.x, y: this.pos.y, z: this.pos.z },
      yaw: this.yaw, stats: this.stats, money: this.money, bank: this.bank,
      inventory: this.inventory, clothes: this.clothes, wanted: this.wanted,
      adoptedPet: this.adoptedPet,
    }
  }

  load(data) {
    if (!data) return
    if (data.pos) { this.pos.set(data.pos.x, data.pos.y, data.pos.z) }
    if (data.stats) Object.assign(this.stats, data.stats)
    this.money = data.money ?? this.money
    this.bank = data.bank ?? this.bank
    if (data.inventory) this.inventory = data.inventory
    this.clothes = data.clothes || 0
    this.wanted = data.wanted || 0
    this.adoptedPet = data.adoptedPet || null
    this.setClothing(this.clothes)
  }
}
