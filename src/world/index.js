import * as THREE from 'three'
import { Colliders, GRID_LINES, SPAWN, districtAt, hillHeight, lakeDepth, FAVELA_CENTER, LAKE_CENTER, BEACH_Z, OCEAN_Z } from './layout.js'
import { buildStreets, buildGasStations, updateSignals } from './city.js'
import { buildTerrain } from './terrain.js'
import { buildFavela } from './favela.js'
import { buildCity, LANDMARKS, SHOPS } from './buildings.js'
import { buildProps } from './props.js'
import { mulberry32 } from '../core/utils.js'

export { LANDMARKS, SHOPS, SPAWN }

export class World {
  constructor(scene, materials, quality = 'high', seed = 1979) {
    this.scene = scene
    this.M = materials
    this.quality = quality
    this.seed = seed
    this.rng = mulberry32(seed)
    this.colliders = new Colliders(40)
    this.buildings = []
    this.doors = []
    this.landmarks = LANDMARKS
    this.shops = SHOPS
    this.windUniform = { value: 0 }
    this.spawn = { ...SPAWN }
    this.spawnX = SPAWN.x
    this.spawnZ = SPAWN.z
    this.bounds = 900
  }

  addCollider(x, z, hw, hd) {
    this.colliders.add(x, z, hw, hd)
  }

  isBlocked(x, z, r = 0.4) {
    return this.colliders.blocked(x, z, r)
  }

  build() {
    buildStreets(this)
    this.buildFavela = (g) => buildFavela(this, g)
    buildTerrain(this)
    buildCity(this)
    this.propGroup = new THREE.Group()
    this.propGroup.name = 'props'
    this.scene.add(this.propGroup)
    buildProps(this, this.propGroup)
    buildGasStations(this, this.propGroup)
    this.makeCrowdAnchors()
    return this
  }

  groundHeight(x, z) {
    let y = 0.16
    if (Math.abs(x - FAVELA_CENTER.x) < 270 && Math.abs(z - FAVELA_CENTER.z) < 320) y += hillHeight(x, z)
    return y
  }

  isWater(x, z) {
    if (z > OCEAN_Z + 4) return true
    return Math.hypot(x - LAKE_CENTER.x, z - LAKE_CENTER.z) < 106
  }

  getDistrict(x, z) {
    return districtAt(x, z)
  }

  nearestLandmark(x, z) {
    let best = null, bd = Infinity
    for (const l of this.landmarks) {
      const d = Math.hypot(x - l.x, z - l.z)
      if (d < bd) { bd = d; best = l }
    }
    return best
  }

  makeCrowdAnchors() {
    const anchors = []
    const add = (x, z, weight = 1) => anchors.push({ x, z, weight, district: districtAt(x, z) })
    // promenade & beach
    for (let i = 0; i < 110; i++) add(-520 + Math.random() * 1040, 610 + Math.random() * 130, 3)
    // sidewalk corners all over town
    for (const x of GRID_LINES) {
      for (const z of GRID_LINES) {
        if (Math.abs(z) > 640) continue
        add(x + 10, z + 10, 1)
        add(x - 10, z - 10, 1)
      }
    }
    // park, favela, port, farm
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2, r = 110 + Math.random() * 60
      add(LAKE_CENTER.x + Math.cos(a) * r, LAKE_CENTER.z + Math.sin(a) * r, 2)
    }
    for (let i = 0; i < 50; i++) {
      const x = FAVELA_CENTER.x - 120 + Math.random() * 200
      const z = FAVELA_CENTER.z + 120 - Math.random() * 280
      add(x, z, 2)
    }
    for (let i = 0; i < 20; i++) add(640 + Math.random() * 120, 400 + Math.random() * 240, 1)
    for (let i = 0; i < 20; i++) add(-820 + Math.random() * 220, 100 + Math.random() * 280, 1)
    for (let i = 0; i < 30; i++) add(-250 + Math.random() * 500, 575 + Math.random() * 10, 2)
    this.crowdAnchors = anchors
  }

  update(dt, t, env, playerPos) {
    updateSignals(this, dt)
    this.windUniform.value = t
    if (this.oceanMaterial) {
      this.oceanMaterial.uniforms.time.value = t
      if (env) {
        this.oceanMaterial.uniforms.day.value = env.daylight
        this.oceanMaterial.uniforms.sunDir.value.copy(env.sunDirection)
        this.oceanMaterial.uniforms.sunColor.value.copy(env.sunColor)
      }
    }
    const night = env ? env.nightFactor : 0
    if (this.streetGlowMaterial) this.streetGlowMaterial.opacity = Math.min(1, night * 1.15)
    if (this.lampHeadMaterial) this.lampHeadMaterial.emissiveIntensity = 0.2 + night * 4
    if (this.favelaLights) this.favelaLights.opacity = Math.min(1, night * 1.05)
    if (this.puddleMaterial) {
      const wet = env ? env.rainAmount : 0
      this.puddleMaterial.opacity = wet * 0.75
      this.puddleMesh.visible = wet > 0.03
    }
    if (this.farmWindmill) this.farmWindmill.rotation.z += dt * 0.5
    // facade power-on at dusk
    const em = Math.max(0, night - 0.12) * 1.5
    for (const m of this.M.facades) m.emissiveIntensity = em
    if (this.M.glass) this.M.glass.emissiveIntensity = em * 0.35
    for (const m of this.M.stores) m.emissiveIntensity = em * 0.12
    if (this.signalMesh) this.signalMesh.visible = true
    void playerPos
  }
}
