import * as THREE from 'three'
import { GRID_LINES, ROAD_W, SIDE_W, merge, addBox, addFlat, makePlaneGeometry } from './layout.js'
import { canvasTexture, mulberry32 } from '../core/utils.js'

const HALF = ROAD_W / 2
const SIDE_IN = HALF + 2

export function buildStreets(world) {
  const { scene, M } = world
  const rng = mulberry32(77)
  const group = new THREE.Group()
  group.name = 'streets'
  scene.add(group)

  const roadGeos = []
  const sidewalkGeos = []
  const curbGeos = []
  const whiteGeos = []
  const yellowGeos = []

  // asphalt: x-roads continuous, z-roads split between intersections
  for (const x of GRID_LINES) {
    roadGeos.push(makePlaneGeometry(ROAD_W, 1320, x, 0, 0.02))
  }
  for (const z of GRID_LINES) {
    for (let i = 0; i < GRID_LINES.length - 1; i++) {
      const x0 = GRID_LINES[i] + HALF, x1 = GRID_LINES[i + 1] - HALF
      roadGeos.push(makePlaneGeometry(x1 - x0, ROAD_W, (x0 + x1) / 2, z, 0.019))
    }
  }

  // sidewalks segmented per block edge
  const blocks = GRID_LINES.length - 1
  for (let i = 0; i < GRID_LINES.length; i++) {
    const x = GRID_LINES[i]
    for (let j = 0; j < blocks; j++) {
      const z0 = GRID_LINES[j] + SIDE_IN
      const z1 = GRID_LINES[j + 1] - SIDE_IN
      for (const sx of [-SIDE_IN, SIDE_IN]) {
        addBox(sidewalkGeos, SIDE_W, 0.16, z1 - z0, x + sx, 0.08, (z0 + z1) / 2, 0, null, 4)
      }
      addBox(curbGeos, 0.3, 0.2, z1 - z0, x - HALF + 0.1, 0.1, (z0 + z1) / 2)
      addBox(curbGeos, 0.3, 0.2, z1 - z0, x + HALF - 0.1, 0.1, (z0 + z1) / 2)
    }
  }
  for (let j = 0; j < GRID_LINES.length; j++) {
    const z = GRID_LINES[j]
    for (let i = 0; i < blocks; i++) {
      const x0 = GRID_LINES[i] + SIDE_IN
      const x1 = GRID_LINES[i + 1] - SIDE_IN
      for (const sz of [-SIDE_IN, SIDE_IN]) {
        addBox(sidewalkGeos, x1 - x0, 0.16, SIDE_W, (x0 + x1) / 2, 0.08, z + sz, 0, null, 4)
      }
      addBox(curbGeos, x1 - x0, 0.2, 0.3, (x0 + x1) / 2, 0.1, z - HALF + 0.1)
      addBox(curbGeos, x1 - x0, 0.2, 0.3, (x0 + x1) / 2, 0.1, z + HALF - 0.1)
    }
  }

  // promenade extension (bike lane) near beach
  const bike = new THREE.Mesh(new THREE.PlaneGeometry(1080, 3.2), new THREE.MeshStandardMaterial({ color: 0x2e6b4a, roughness: 0.9 }))
  bike.rotation.x = -Math.PI / 2
  bike.position.set(-10, 0.145, 647)
  group.add(bike)
  for (let i = 0; i < 90; i++) addFlat(whiteGeos, 2.2, 0.16, -530 + i * 12, 647, 0.155)

  // lane markings on every street
  for (const line of GRID_LINES) {
    const isAvenue = line === 0 || line === 600
    // x-running road
    for (let z = -648; z < 650; z += 11) {
      if (nearIntersection(z)) continue
      addFlat(whiteGeos, 0.16, 4.6, line - HALF + 2.2, z, 0.06)
      addFlat(whiteGeos, 0.16, 4.6, line + HALF - 2.2, z, 0.06)
      addFlat(isAvenue ? yellowGeos : whiteGeos, 0.16, 4.6, line, z + 4, 0.061)
    }
    for (const off of [-HALF + 0.55, HALF - 0.55]) {
      for (let z = -648; z < 650; z += 24) addFlat(whiteGeos, 0.12, 19, line + off, z, 0.06)
    }
    // z-running road
    for (let x = -648; x < 650; x += 11) {
      if (nearIntersection(x)) continue
      addFlat(whiteGeos, 4.6, 0.16, x, line - HALF + 2.2, 0.06)
      addFlat(whiteGeos, 4.6, 0.16, x, line + HALF - 2.2, 0.06)
      addFlat(isAvenue ? yellowGeos : whiteGeos, 4.6, 0.16, x + 4, line, 0.061)
    }
    for (const off of [-HALF + 0.55, HALF - 0.55]) {
      for (let x = -648; x < 650; x += 24) addFlat(whiteGeos, 19, 0.12, x, line + off, 0.06)
    }
  }

  // crosswalks at intersections
  for (const x of GRID_LINES) {
    for (const z of GRID_LINES) {
      for (let k = 0; k < 6; k++) {
        addFlat(whiteGeos, 0.75, 3.4, x - 7 + k * 2.6, z - 10.6, 0.065)
        addFlat(whiteGeos, 0.75, 3.4, x - 7 + k * 2.6, z + 10.6, 0.065)
        addFlat(whiteGeos, 3.4, 0.75, x - 10.6, z - 7 + k * 2.6, 0.065)
        addFlat(whiteGeos, 3.4, 0.75, x + 10.6, z - 7 + k * 2.6, 0.065)
      }
    }
  }

  // zebra crossing at promenade
  for (let k = 0; k < 6; k++) {
    addFlat(whiteGeos, 0.8, 4, -10 + k * 2.6, 616, 0.05)
    addFlat(whiteGeos, 0.8, 4, 150 + k * 2.6, 616, 0.05)
  }

  const roadMesh = merge(roadGeos, M.road)
  roadMesh.receiveShadow = true
  roadMesh.name = 'asphalt'
  group.add(roadMesh)

  const sideMesh = merge(sidewalkGeos, M.sidewalk, { cast: false })
  if (sideMesh) { sideMesh.name = 'sidewalks'; group.add(sideMesh) }
  const curbMesh = merge(curbGeos, M.curb, { cast: false })
  if (curbMesh) group.add(curbMesh)
  const markMesh = merge(whiteGeos, M.marking, { cast: false })
  if (markMesh) group.add(markMesh)
  const yellowMesh = merge(yellowGeos, M.yellow, { cast: false })
  if (yellowMesh) group.add(yellowMesh)

  // manhole covers & speed bumps
  const manholes = []
  for (let i = 0; i < 40; i++) {
    const g = new THREE.CircleGeometry(0.45, 10)
    g.rotateX(-Math.PI / 2)
    g.translate(GRID_LINES[Math.floor(rng() * 11)] + (rng() - 0.5) * 6, 0.07, (rng() - 0.5) * 1100)
    manholes.push(g)
  }
  const mh = new THREE.Mesh(merge(manholes, M.metalDark).geometry, M.metalDark)
  group.add(mh)

  // ---------- traffic lights ----------
  buildSignals(world, group)

  // street signs
  const signSpecs = [
    ['AV. ATLÂNTICA', -60, 612, 0], ['AV. PAULISTA', 20, 3, Math.PI / 2], ['RUA DAS PALMEIRAS', -120, 603, 0],
    ['VELOCIDADE MÁX. 60', 240, 604, 0], ['PARE', -300, 611, 0],
  ]
  for (const [text, x, z, ry] of signSpecs) {
    const mat = M.sign(text, text === 'PARE' ? '#b3271e' : '#155a8a')
    const s = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.06), mat)
    s.position.set(x, 2.5, z)
    s.rotation.y = ry
    group.add(s)
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.5, 5), M.metal)
    pole.position.set(x, 1.25, z - 0.05)
    group.add(pole)
  }

  // ---------- external areas: beach road edge & city border ----------
  const border = new THREE.Mesh(new THREE.RingGeometry(880, 920, 64), M.grassDark)
  border.rotation.x = -Math.PI / 2
  border.position.y = 0.001
  group.add(border)

  world.streetGroup = group
  return group
}

function nearIntersection(v) {
  const m = ((v % 120) + 120) % 120
  return m < 13 || m > 107
}

function buildSignals(world, group) {
  const { M } = world
  const poles = []
  const heads = []
  const lightGeo = new THREE.SphereGeometry(0.17, 8, 6)
  const instances = []
  world.signals = []
  const rand = mulberry32(31)

  let id = 0
  for (const x of GRID_LINES) {
    for (const z of GRID_LINES) {
      // one mast per intersection, alternate corners
      const corner = ((x / 120 + z / 120) % 2 === 0) ? 1 : -1
      const px = x + 9.2 * corner
      const pz = z + 9.2 * corner
      poles.push(new THREE.CylinderGeometry(0.09, 0.12, 5.4, 6).translate(px, 2.7, pz))
      addBox(poles, 6.4, 0.12, 0.12, px - 3.2 * corner, 5.3, pz)
      // head hanging over x-road (faces traffic on z axis)
      const hx = px - 6.2 * corner
      addBox(heads, 0.42, 1.15, 0.34, hx, 5.0, pz)
      // head over z-road
      addBox(heads, 0.34, 1.15, 0.42, px, 4.7, pz - 6.2 * corner)
      const sig = { x, z, offset: rand(), ns: 'green', ew: 'green' }
      world.signals.push(sig)
      // instanced lamps: 2 heads x 3 lights
      const headDefs = [
        { axis: 'ns', x: hx, y: 5.0, z: pz + 0.21, id: id++ },
        { axis: 'ew', x: px + 0.21, y: 4.7, z: pz - 6.2 * corner, id: id++ },
      ]
      for (const hd of headDefs) {
        for (let i = 0; i < 3; i++) {
          instances.push({ ...hd, light: i, y: hd.y + 0.36 - i * 0.36 })
        }
      }
    }
  }
  const polesMesh = merge(poles, M.metalDark)
  if (polesMesh) group.add(polesMesh)
  const headsMesh = merge(heads, M.metalDark)
  if (headsMesh) group.add(headsMesh)

  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff })
  const mesh = new THREE.InstancedMesh(lightGeo, mat, instances.length)
  const dummy = new THREE.Object3D()
  const colors = [new THREE.Color(0x4a0f0c), new THREE.Color(0x4a3a08), new THREE.Color(0x0c3a14)]
  instances.forEach((inst, i) => {
    dummy.position.set(inst.x, inst.y, inst.z)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    mesh.setColorAt(i, colors[inst.light])
  })
  mesh.instanceMatrix.needsUpdate = true
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  mesh.frustumCulled = false
  group.add(mesh)
  world.signalMesh = mesh
  world.signalInstances = instances
  world.signalColors = colors
  world.signalBright = [
    new THREE.Color(0xff2a1a), new THREE.Color(0xffb01a), new THREE.Color(0x2aff5a),
  ]
  world.signalTimer = 0
  world.signalStateDirty = true
}

export function updateSignals(world, dt) {
  world.signalTimer += dt
  if (world.signalTimer < 0.2) return
  world.signalTimer = 0
  const t = performance.now() / 1000
  let idx = 0
  for (const sig of world.signals) {
    const phase = (t * 0.052 + sig.offset) % 1
    sig.ns = phase < 0.45 ? 'green' : phase < 0.53 ? 'yellow' : 'red'
    sig.ew = phase < 0.53 ? 'red' : phase < 0.95 ? 'green' : 'yellow'
    for (let h = 0; h < 2; h++) {
      const state = h === 0 ? sig.ns : sig.ew
      for (let light = 0; light < 3; light++) {
        const want = state === 'red' ? 0 : state === 'yellow' ? 1 : 2
        const c = light === want ? world.signalBright[light] : world.signalColors[light]
        world.signalMesh.setColorAt(idx++, c)
      }
    }
  }
  if (world.signalMesh.instanceColor) world.signalMesh.instanceColor.needsUpdate = true
}

export function signalAt(world, x, z) {
  const gx = GRID_LINES.find(v => Math.abs(v - x) < 14)
  const gz = GRID_LINES.find(v => Math.abs(v - z) < 14)
  if (gx === undefined || gz === undefined) return null
  return world.signals.find(s => s.x === gx && s.z === gz) || null
}

export function buildGasStations(world, group) {
  const { M } = world
  const spots = [
    { x: -330, z: 560, rot: 0 },
    { x: 470, z: 40, rot: Math.PI / 2 },
  ]
  world.fuelSpots = []
  for (const sp of spots) {
    const g = new THREE.Group()
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(34, 24), M.concreteDark)
    floor.rotation.x = -Math.PI / 2
    floor.position.y = 0.03
    g.add(floor)
    // canopy
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(30, 1.2, 18), new THREE.MeshStandardMaterial({ color: 0xf0efe8, roughness: 0.5 }))
    canopy.position.y = 5.6
    g.add(canopy)
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(30.2, 0.35, 18.2), new THREE.MeshStandardMaterial({ color: 0x1d7a44, emissive: 0x0a3a20, emissiveIntensity: 0.4 }))
    stripe.position.y = 4.95
    g.add(stripe)
    for (const [px, pz] of [[-6, -5], [6, -5], [-6, 5], [6, 5]]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 5.4, 6), M.white)
      col.position.set(px, 2.7, pz)
      g.add(col)
    }
    for (const [px, pz, ry] of [[0, -5, 0], [0, 5, Math.PI]]) {
      const pump = new THREE.Group()
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.5, 1.4), M.concrete)
      base.position.y = 0.25
      pump.add(base)
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.1, 0.9), M.white)
      body.position.y = 1.4
      pump.add(body)
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.06), new THREE.MeshStandardMaterial({ color: 0x1a2a2a, emissive: 0x2f8a5a, emissiveIntensity: 0.5 }))
      screen.position.set(0, 1.9, 0.47)
      pump.add(screen)
      pump.position.set(px, 0, pz)
      pump.rotation.y = ry
      g.add(pump)
      world.fuelSpots.push({ x: sp.x + px, z: sp.z + pz, world })
    }
    const shop = new THREE.Mesh(new THREE.BoxGeometry(12, 4, 7), M.concrete)
    shop.position.set(-16, 2, 0)
    g.add(shop)
    const shopSign = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.6), M.sign('POSTO BRASIL', '#1d7a44'))
    shopSign.position.set(-16, 3.2, 3.55)
    g.add(shopSign)
    g.position.set(sp.x, 0, sp.z)
    g.rotation.y = sp.rot
    group.add(g)
    world.addCollider(sp.x - 16, sp.z, 6, 4)
  }
}
