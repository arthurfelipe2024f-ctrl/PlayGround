import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { applyWorldUV } from '../core/utils.js'

export const GRID_LINES = Array.from({ length: 11 }, (_, i) => -600 + i * 120)
export const ROAD_W = 16
export const SIDE_W = 4
export const PITCH = 120
export const WORLD_SIZE = 2400
export const BEACH_Z = 650
export const OCEAN_Z = 748
export const SPAWN = { x: 8, z: 640 }
export const FAVELA_CENTER = { x: 610, z: -70 }
export const LAKE_CENTER = { x: -330, z: 340 }

export function colorize(geo, hex) {
  const c = new THREE.Color(hex)
  const n = geo.attributes.position.count
  const arr = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3))
  return geo
}

export function merge(list, mat, { cast = true, receive = true } = {}) {
  if (!list.length) return null
  const g = mergeGeometries(list, false)
  if (!g) return null
  g.computeBoundingSphere()
  const m = new THREE.Mesh(g, mat)
  m.castShadow = cast
  m.receiveShadow = receive
  return m
}

export function addBox(list, w, h, d, x, y, z, rot = 0, color = null, tile = 8) {
  const g = new THREE.BoxGeometry(w, h, d)
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot),
    new THREE.Vector3(1, 1, 1)
  )
  g.applyMatrix4(m)
  applyWorldUV(g, tile, tile)
  if (color !== null) colorize(g, color)
  list.push(g)
  return g
}

export function addFlat(list, w, d, x, z, y = 0.02) {
  const g = new THREE.PlaneGeometry(w, d)
  g.rotateX(-Math.PI / 2)
  g.translate(x, y, z)
  list.push(g)
  return g
}

export function hillHeight(x, z) {
  const dx = (x - FAVELA_CENTER.x) / 175
  const dz = (z - FAVELA_CENTER.z) / 205
  const d = dx * dx + dz * dz
  if (d >= 1) return 0
  return 50 * Math.pow(1 - d, 1.35)
}

export function lakeDepth(x, z) {
  const d = Math.hypot(x - LAKE_CENTER.x, z - LAKE_CENTER.z)
  return d < 105 ? 0.6 : 0
}

export class Colliders {
  constructor(cell = 40) {
    this.cell = cell
    this.map = new Map()
  }
  key(cx, cz) { return cx + ',' + cz }
  add(x, z, hw, hd) {
    const c = this.cell
    const x0 = Math.floor((x - hw) / c), x1 = Math.floor((x + hw) / c)
    const z0 = Math.floor((z - hd) / c), z1 = Math.floor((z + hd) / c)
    const box = { x, z, hw, hd }
    for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
      let arr = this.map.get(this.key(cx, cz))
      if (!arr) { arr = []; this.map.set(this.key(cx, cz), arr) }
      arr.push(box)
    }
  }
  query(x, z, r = 1) {
    const c = this.cell
    const x0 = Math.floor((x - r) / c), x1 = Math.floor((x + r) / c)
    const z0 = Math.floor((z - r) / c), z1 = Math.floor((z + r) / c)
    const out = []
    const seen = new Set()
    for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
      const arr = this.map.get(this.key(cx, cz))
      if (!arr) continue
      for (const b of arr) { if (!seen.has(b)) { seen.add(b); out.push(b) } }
    }
    return out
  }
  blocked(x, z, r = 0.4) {
    for (const b of this.query(x, z, r + 1)) {
      if (Math.abs(x - b.x) < b.hw + r && Math.abs(z - b.z) < b.hd + r) return true
    }
    return false
  }
  /** push a circle out of buildings; returns corrected position */
  resolve(pos, r = 0.4) {
    for (let iter = 0; iter < 2; iter++) {
      for (const b of this.query(pos.x, pos.z, r + 1)) {
        const dx = pos.x - b.x, dz = pos.z - b.z
        const ox = b.hw + r - Math.abs(dx)
        const oz = b.hd + r - Math.abs(dz)
        if (ox > 0 && oz > 0) {
          if (ox < oz) pos.x += Math.sign(dx || 1) * ox
          else pos.z += Math.sign(dz || 1) * oz
        }
      }
    }
    return pos
  }
}

export function districtAt(x, z) {
  if (z > 470 && x < 470) return 'copacabana'
  if (x > 440 && z > 360) return 'porto'
  if (x > 420 && z > -330 && z < 190) return 'rocinha'
  if (x < -560) return 'interior'
  if (Math.hypot(x - LAKE_CENTER.x, z - LAKE_CENTER.z) < 190) return 'lagoa'
  if (Math.abs(z) < 150 && Math.abs(x) < 430) return 'paulista'
  if (Math.abs(x) < 300 && Math.abs(z) < 300) return 'centro'
  return 'jardins'
}

export function makePlaneGeometry(w, d, x, z, y = 0.02) {
  const g = new THREE.PlaneGeometry(w, d)
  g.rotateX(-Math.PI / 2)
  g.translate(x, y, z)
  return g
}
