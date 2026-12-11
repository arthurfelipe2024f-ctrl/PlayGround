import * as THREE from 'three'
import { merge, addBox, addFlat, hillHeight, FAVELA_CENTER, LAKE_CENTER, colorize } from './layout.js'
import { canvasTexture, mulberry32 } from '../core/utils.js'

export function buildTerrain(world) {
  const { scene, M, rng } = world
  const group = new THREE.Group()
  group.name = 'terrain'
  scene.add(group)

  // ---- ground plane under the city ----
  const groundGeo = new THREE.PlaneGeometry(2600, 2600, 1, 1)
  groundGeo.rotateX(-Math.PI / 2)
  groundGeo.translate(0, -0.06, 0)
  const ground = new THREE.Mesh(groundGeo, M.grassDark)
  ground.receiveShadow = true
  group.add(ground)

  // ---- beach sand ----
  const sandMat = M.sand.clone()
  sandMat.map = M.sand.map.clone()
  sandMat.map.repeat.set(30, 12)
  sandMat.map.needsUpdate = true
  const sandGeo = new THREE.PlaneGeometry(1080, 104, 1, 1)
  sandGeo.rotateX(-Math.PI / 2)
  sandGeo.translate(-10, 0.015, 696)
  const sand = new THREE.Mesh(sandGeo, sandMat)
  sand.receiveShadow = true
  group.add(sand)
  // wet sand strip near water
  const wet = new THREE.Mesh(new THREE.PlaneGeometry(1080, 16), new THREE.MeshStandardMaterial({ color: 0xa8946e, roughness: 0.55, metalness: 0.15 }))
  wet.rotation.x = -Math.PI / 2
  wet.position.set(-10, 0.02, 738)
  group.add(wet)

  // ---- promenade boardwalk ----
  const boardTex = canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#c8b89a'; ctx.fillRect(0, 0, w, h)
    for (let y = 0; y < h; y += 32) {
      ctx.fillStyle = 'rgba(80,65,45,0.30)'; ctx.fillRect(0, y, w, 2)
    }
    for (let x = 0; x < w; x += 128) { ctx.fillStyle = 'rgba(80,65,45,0.16)'; ctx.fillRect(x, 0, 2, h) }
    for (let i = 0; i < 3000; i++) { ctx.fillStyle = `rgba(90,70,40,${rng() * 0.06})`; ctx.fillRect(rng() * w, rng() * h, 2, 2) }
  })
  boardTex.repeat.set(60, 3)
  const board = new THREE.Mesh(new THREE.PlaneGeometry(1080, 44), new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.85 }))
  board.rotation.x = -Math.PI / 2
  board.position.set(-10, 0.13, 622)
  board.receiveShadow = true
  group.add(board)
  // sea wall
  const wall = new THREE.Mesh(new THREE.BoxGeometry(1080, 0.9, 1.2), M.concrete)
  wall.position.set(-10, 0.35, 644.5)
  wall.receiveShadow = true
  group.add(wall)

  // ---- ocean ----
  world.oceanMaterial = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      sunDir: { value: new THREE.Vector3(-0.4, 0.35, 0.6) },
      sunColor: { value: new THREE.Color('#ffe7b0') },
      day: { value: 1 },
      deep: { value: new THREE.Color('#0b4f6c') },
      shallow: { value: new THREE.Color('#2fa7b8') },
      sky: { value: new THREE.Color('#a9cfe0') },
    },
    vertexShader: /* glsl */`
      uniform float time;
      varying vec3 vWorld;
      varying float vWave;
      void main() {
        vec3 p = position;
        vec4 world = modelMatrix * vec4(p, 1.0);
        float w = sin(world.x * 0.05 + time * 1.1) * 0.35
                + sin(world.z * 0.08 + time * 0.8) * 0.25
                + sin((world.x + world.z) * 0.12 + time * 1.7) * 0.12;
        p.y += w;
        vWave = w;
        vWorld = vec3(world.x, p.y, world.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform float time; uniform vec3 sunDir; uniform vec3 sunColor; uniform float day;
      uniform vec3 deep; uniform vec3 shallow; uniform vec3 sky;
      varying vec3 vWorld; varying float vWave;
      void main() {
        float shore = smoothstep(745.0, 900.0, vWorld.z);
        vec3 col = mix(shallow, deep, shore * 0.85);
        float n = sin(vWorld.x * 0.22 + time * 1.4) * sin(vWorld.z * 0.3 - time * 1.1);
        col += n * 0.025;
        // foam near the shore
        float foam = smoothstep(0.55, 0.95, sin(vWorld.z * 0.55 - time * 2.2 + sin(vWorld.x * 0.09) * 2.0) * 0.5 + 0.5);
        foam *= 1.0 - smoothstep(750.0, 785.0, vWorld.z);
        col = mix(col, vec3(0.93, 0.97, 0.96), foam * 0.7);
        // sun glitter
        vec3 v = normalize(cameraPosition - vWorld);
        vec3 nrm = normalize(vec3(0.0, 1.0, 0.0) + vec3(cos(vWorld.x * 0.35 + time), 0.0, sin(vWorld.z * 0.4 + time)) * 0.08);
        vec3 h = normalize(normalize(sunDir) + v);
        float spec = pow(max(dot(nrm, h), 0.0), 140.0) * 2.4;
        col += sunColor * spec * day;
        // fresnel sky reflection
        float fres = pow(1.0 - max(dot(nrm, v), 0.0), 3.0);
        col = mix(col, sky, fres * 0.55);
        col *= mix(0.16, 1.0, day);
        gl_FragColor = vec4(col, 1.0);
      }`,
  })
  const oceanGeo = new THREE.PlaneGeometry(2800, 1500, 1, 1)
  oceanGeo.rotateX(-Math.PI / 2)
  const ocean = new THREE.Mesh(oceanGeo, world.oceanMaterial)
  ocean.position.set(0, 0.0, 1450)
  ocean.receiveShadow = false
  group.add(ocean)

  // ---- lake in the park ----
  const lakeGeo = new THREE.CircleGeometry(104, 48)
  lakeGeo.rotateX(-Math.PI / 2)
  const lakeMat = new THREE.MeshStandardMaterial({
    color: 0x2a6b70, roughness: 0.08, metalness: 0.55, transparent: true, opacity: 0.94,
  })
  const lake = new THREE.Mesh(lakeGeo, lakeMat)
  lake.position.set(LAKE_CENTER.x, 0.04, LAKE_CENTER.z)
  group.add(lake)
  const rim = new THREE.Mesh(new THREE.RingGeometry(104, 110, 48), M.sand)
  rim.rotation.x = -Math.PI / 2
  rim.position.set(LAKE_CENTER.x, 0.03, LAKE_CENTER.z)
  group.add(rim)

  // ---- favela hill mesh ----
  const hillGeo = new THREE.PlaneGeometry(520, 620, 52, 62)
  hillGeo.rotateX(-Math.PI / 2)
  const pos = hillGeo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + FAVELA_CENTER.x
    const z = pos.getZ(i) + FAVELA_CENTER.z
    pos.setY(i, hillHeight(x, z) + Math.sin(x * 0.3) * Math.cos(z * 0.27) * 0.35)
  }
  hillGeo.computeVertexNormals()
  const hillMat = M.grassDark.clone()
  hillMat.color = new THREE.Color(0x8a8a6a)
  const hill = new THREE.Mesh(hillGeo, hillMat)
  hill.position.set(FAVELA_CENTER.x, 0.02, FAVELA_CENTER.z)
  hill.receiveShadow = true
  group.add(hill)

  // ---- mountains ring ----
  const mountainDefs = [
    [-700, -980, 360, 260, 0x4a5e44], [-180, -1080, 460, 330, 0x3f5340],
    [380, -1020, 420, 300, 0x465b41], [860, -900, 400, 280, 0x40543e],
    [-1150, -500, 380, 240, 0x4b5f46], [1180, -200, 420, 260, 0x41553d],
    [-1250, 500, 400, 210, 0x4a5e44], [-900, 950, 350, 180, 0x4a5c44],
  ]
  for (const [x, z, r, h, color] of mountainDefs) {
    const geo = new THREE.ConeGeometry(r, h, 9, 4)
    const p = geo.attributes.position
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i)
      if (Math.abs(y) < h / 2 - 1) {
        const k = 1 + Math.sin(p.getX(i) * 0.05 + p.getZ(i) * 0.04) * 0.12
        p.setX(i, p.getX(i) * k)
        p.setZ(i, p.getZ(i) * k)
      }
    }
    geo.computeVertexNormals()
    const mt = new THREE.MeshStandardMaterial({ color, roughness: 1, flatShading: true })
    const m = new THREE.Mesh(geo, mt)
    m.position.set(x, h / 2 - 4, z)
    m.rotation.y = rng() * Math.PI
    group.add(m)
  }

  // ---- Corcovado hill + Cristo ----
  const corcovado = new THREE.Mesh(new THREE.ConeGeometry(230, 250, 12, 4), new THREE.MeshStandardMaterial({ color: 0x3e5a3a, roughness: 1, flatShading: true }))
  corcovado.position.set(-430, 120, -840)
  corcovado.rotation.y = 0.4
  group.add(corcovado)
  const christ = new THREE.Group()
  const white = new THREE.MeshStandardMaterial({ color: 0xe9e6dc, roughness: 0.5, emissive: 0x6a6a60, emissiveIntensity: 0.08 })
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(16, 10, 16), white)
  pedestal.position.y = 250
  christ.add(pedestal)
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 7.5, 26, 10), white)
  robe.position.y = 268
  christ.add(robe)
  const arms = new THREE.Mesh(new THREE.BoxGeometry(34, 3.2, 4), white)
  arms.position.y = 281
  christ.add(arms)
  const head = new THREE.Mesh(new THREE.SphereGeometry(3, 10, 8), white)
  head.position.y = 286
  christ.add(head)
  christ.position.set(-430, 0, -840)
  group.add(christ)

  // ---- Sugarloaf ----
  const granite = new THREE.MeshStandardMaterial({ color: 0x757b75, roughness: 0.85, flatShading: true })
  const sugarloaf = new THREE.Mesh(new THREE.SphereGeometry(95, 14, 10), granite)
  sugarloaf.scale.set(1, 1.35, 1)
  sugarloaf.position.set(900, 60, 800)
  group.add(sugarloaf)
  const sugar2 = new THREE.Mesh(new THREE.SphereGeometry(70, 12, 9), granite)
  sugar2.scale.set(0.85, 1.5, 0.8)
  sugar2.position.set(1040, 45, 730)
  group.add(sugar2)

  // ---- stadium (Maracanã-inspired bowl) ----
  buildStadium(world, group, M, rng)

  // ---- rural fields, farm, airport, port ----
  buildFarm(world, group)
  buildAirport(world, group)
  buildPort(world, group)

  // ---- beach props ----
  buildBeach(world, group)
  buildPier(world, group)

  // ---- favela houses ----
  world.buildFavela(group)

  world.terrain = group
  return group
}

function buildStadium(world, group, M, rng) {
  const cx = 300, cz = -300
  const bowlMat = new THREE.MeshStandardMaterial({ color: 0xc9c5bb, roughness: 0.75 })
  const fieldMat = new THREE.MeshStandardMaterial({ color: 0x3f7a32, roughness: 0.95 })
  const field = new THREE.Mesh(new THREE.CircleGeometry(46, 32), fieldMat)
  field.rotation.x = -Math.PI / 2
  field.position.set(cx, 0.1, cz)
  field.receiveShadow = true
  group.add(field)
  // ring of stands
  const standGeo = new THREE.CylinderGeometry(62, 66, 16, 40, 1, true)
  const stand = new THREE.Mesh(standGeo, bowlMat)
  stand.position.set(cx, 8, cz)
  stand.material.side = THREE.DoubleSide
  group.add(stand)
  const roof = new THREE.Mesh(new THREE.RingGeometry(52, 70, 40), new THREE.MeshStandardMaterial({ color: 0xe8e6de, roughness: 0.6, side: THREE.DoubleSide }))
  roof.rotation.x = -Math.PI / 2
  roof.position.set(cx, 17.5, cz)
  group.add(roof)
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(70, 70, 4, 40, 1, true), M.concrete)
  outer.position.set(cx, 2, cz)
  outer.material = M.concrete.clone(); outer.material.side = THREE.DoubleSide
  group.add(outer)
  // floodlights
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1, 40, 6), M.metal)
    pole.position.set(cx + Math.cos(a) * 64, 20, cz + Math.sin(a) * 64)
    group.add(pole)
    const light = new THREE.Mesh(new THREE.BoxGeometry(8, 4, 1), new THREE.MeshStandardMaterial({ color: 0xdddddd, emissive: 0xfff3d0, emissiveIntensity: 0.4 }))
    light.position.set(cx + Math.cos(a) * 64, 41, cz + Math.sin(a) * 64)
    light.lookAt(cx, 0, cz)
    group.add(light)
  }
  // colliders around stadium (hidden walls)
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2
    world.addCollider(cx + Math.cos(a) * 62, cz + Math.sin(a) * 62, 8, 8)
  }
}

function buildFarm(world, group) {
  const { M, rng } = world
  const addCol = (x, z, hw, hd) => world.addCollider(x, z, hw, hd)
  // fields
  const fields = [
    [-880, -120, 220, 150, 0x6d8b3a], [-880, 90, 220, 130, 0x8a9a4a], [-760, 240, 120, 80, 0x7d6a3a],
  ]
  for (const [x, z, w, d, c] of fields) {
    const g = new THREE.PlaneGeometry(w, d, 1, 12)
    g.rotateX(-Math.PI / 2)
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: 1 }))
    mesh.position.set(x, 0.01, z)
    mesh.receiveShadow = true
    group.add(mesh)
    for (let k = -Math.floor(d / 8); k < d / 8; k++) {
      const row = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.5), new THREE.MeshStandardMaterial({ color: 0x4e6a2c, roughness: 1 }))
      row.rotation.x = -Math.PI / 2
      row.position.set(x, 0.03, z + k * 8)
      group.add(row)
    }
  }
  // dirt road
  const road = new THREE.Mesh(new THREE.PlaneGeometry(90, 700), M.dirt)
  road.rotation.x = -Math.PI / 2
  road.position.set(-720, 0.02, 120)
  group.add(road)

  // farmhouse
  const house = new THREE.Group()
  const walls = new THREE.Mesh(new THREE.BoxGeometry(22, 9, 14), new THREE.MeshStandardMaterial({ color: 0xe6ddc8, roughness: 0.9 }))
  walls.position.y = 4.5
  house.add(walls)
  const roof = new THREE.Mesh(new THREE.ConeGeometry(16, 6, 4), M.roofTile)
  roof.position.y = 12
  roof.rotation.y = Math.PI / 4
  roof.scale.z = 0.7
  house.add(roof)
  const veranda = new THREE.Mesh(new THREE.BoxGeometry(24, 0.5, 6), M.wood)
  veranda.position.set(0, 3.2, 9.5)
  house.add(veranda)
  for (let i = 0; i < 4; i++) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 3.2, 5), M.wood)
    post.position.set(-10 + i * 6.6, 1.6, 11.5)
    house.add(post)
  }
  house.position.set(-900, 0, 360)
  house.rotation.y = 0.15
  group.add(house)
  addCol(-900, 360, 12, 8)

  // barn
  const barn = new THREE.Group()
  const bw = new THREE.Mesh(new THREE.BoxGeometry(30, 12, 20), new THREE.MeshStandardMaterial({ color: 0x8e3f32, roughness: 0.9 }))
  bw.position.y = 6
  barn.add(bw)
  const br = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 20, 3), new THREE.MeshStandardMaterial({ color: 0x6e342a, roughness: 0.9 }))
  br.rotation.z = Math.PI / 2
  br.rotation.y = Math.PI / 2
  br.position.y = 16
  barn.add(br)
  const door = new THREE.Mesh(new THREE.BoxGeometry(6, 8, 0.3), M.wood)
  door.position.set(0, 4, 10.1)
  barn.add(door)
  barn.position.set(-1000, 0, 250)
  group.add(barn)
  addCol(-1000, 250, 15, 10)

  // silo
  for (let i = 0; i < 2; i++) {
    const silo = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 20, 14), new THREE.MeshStandardMaterial({ color: 0xb8b3a5, roughness: 0.5, metalness: 0.4 }))
    silo.position.set(-960 + i * 13, 10, 210)
    group.add(silo)
    const cap = new THREE.Mesh(new THREE.SphereGeometry(5, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M.metal)
    cap.position.set(-960 + i * 13, 20, 210)
    group.add(cap)
  }
  // fences
  const posts = []
  const postGeoBase = new THREE.CylinderGeometry(0.14, 0.16, 1.5, 5).translate(0, 0.75, 0)
  for (let i = 0; i < 140; i++) {
    const along = -1150 + i * 5
    posts.push(postGeoBase.clone().translate(along, 0, 180))
  }
  const fenceMesh = merge(posts, M.wood, { cast: false })
  if (fenceMesh) group.add(fenceMesh)
  // windmill
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(1, 2.4, 20, 8), M.metalDark)
  tower.position.set(-820, 10, 300)
  group.add(tower)
  const blades = new THREE.Group()
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.4, 12, 0.3), M.white)
    blade.position.y = 6
    blade.rotation.z = i * Math.PI / 2
    const holder = new THREE.Group()
    holder.rotation.z = i * Math.PI / 2
    holder.add(blade)
    blades.add(holder)
  }
  blades.position.set(-820, 22, 300)
  group.add(blades)
  world.farmWindmill = blades
}

function buildAirport(world, group) {
  const { M } = world
  const addCol = (x, z, hw, hd) => world.addCollider(x, z, hw, hd)
  const concrete = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), M.concreteDark)
  concrete.rotation.x = -Math.PI / 2
  concrete.position.set(-900, 0.03, -560)
  group.add(concrete)
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(50, 360), M.road)
  runway.rotation.x = -Math.PI / 2
  runway.position.set(-880, 0.05, -560)
  group.add(runway)
  const marks = []
  for (let i = 0; i < 20; i++) addFlat(marks, 1.4, 12, -880, -720 + i * 17, 0.06)
  addFlat(marks, 18, 4, -880, -375, 0.06)
  const markMesh = merge(marks, M.marking, { receive: false })
  if (markMesh) group.add(markMesh)

  // hangar
  const hangar = new THREE.Group()
  const body = new THREE.Mesh(new THREE.BoxGeometry(48, 14, 34), new THREE.MeshStandardMaterial({ color: 0x8a9098, roughness: 0.6, metalness: 0.3 }))
  body.position.y = 7
  hangar.add(body)
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(17, 17, 48, 12, 1, false, 0, Math.PI), M.metal)
  roof.rotation.z = Math.PI / 2
  roof.rotation.y = Math.PI / 2
  roof.position.y = 14
  roof.scale.y = 0.3
  hangar.add(roof)
  hangar.position.set(-740, 0, -500)
  group.add(hangar)
  addCol(-740, -500, 24, 17)

  // control tower
  const tower = new THREE.Group()
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(3, 4, 26, 8), M.concrete)
  shaft.position.y = 13
  tower.add(shaft)
  const cab = new THREE.Mesh(new THREE.CylinderGeometry(7, 6, 5, 8), M.glassDark)
  cab.position.y = 28
  tower.add(cab)
  const cabTop = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 7.6, 1, 8), M.metal)
  cabTop.position.y = 31
  tower.add(cabTop)
  tower.position.set(-660, 0, -440)
  group.add(tower)
  addCol(-660, -440, 7, 7)

  // parked planes
  const plane = makePlaneModel(M)
  plane.position.set(-770, 0.1, -620)
  plane.rotation.y = Math.PI
  group.add(plane)
  const plane2 = makePlaneModel(M)
  plane2.scale.setScalar(0.9)
  plane2.position.set(-960, 0.1, -460)
  plane2.rotation.y = 0.4
  group.add(plane2)
  world.airportPlanes = [plane, plane2]
}

function makePlaneModel(M) {
  const g = new THREE.Group()
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.35, metalness: 0.4 })
  const body = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 30, 12), bodyMat)
  body.rotation.z = Math.PI / 2
  body.position.y = 4
  g.add(body)
  const nose = new THREE.Mesh(new THREE.SphereGeometry(2.7, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), bodyMat)
  nose.rotation.z = -Math.PI / 2
  nose.position.set(15, 4, 0)
  g.add(nose)
  const wing = new THREE.Mesh(new THREE.BoxGeometry(4, 0.7, 34), bodyMat)
  wing.position.set(0, 4, 0)
  g.add(wing)
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.6, 8, 10), bodyMat)
  tail.position.set(-13, 8, 0)
  g.add(tail)
  const fin = new THREE.Mesh(new THREE.BoxGeometry(5, 0.6, 5), bodyMat)
  fin.position.set(-14, 12, 0)
  g.add(fin)
  const engineMat = new THREE.MeshStandardMaterial({ color: 0x2c2f33, roughness: 0.5, metalness: 0.6 })
  for (const z of [-7, 7]) {
    const eng = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 6, 10), engineMat)
    eng.rotation.z = Math.PI / 2
    eng.position.set(1, 1.6, z)
    g.add(eng)
  }
  const glass = new THREE.Mesh(new THREE.BoxGeometry(4, 1.4, 3.4), M.glassDark)
  glass.position.set(13, 5, 0)
  g.add(glass)
  return g
}

function buildPort(world, group) {
  const { M, rng } = world
  const addCol = (x, z, hw, hd) => world.addCollider(x, z, hw, hd)
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(420, 330), M.concreteDark)
  ground.rotation.x = -Math.PI / 2
  ground.position.set(700, 0.04, 545)
  group.add(ground)
  // container stacks
  const colors = [0xb3402e, 0x2c72a2, 0xd9a22b, 0x3e8a52, 0x8a8f93, 0x6b4a8a]
  const containerGeos = []
  for (let i = 0; i < 44; i++) {
    const x = 540 + (i % 8) * 22
    const z = 420 + Math.floor(i / 8) * 36
    const h = 4 + Math.floor(rng() * 4) * 2.6
    const c = colors[Math.floor(rng() * colors.length)]
    addBox(containerGeos, 12.2, h, 2.6, x, h / 2 + 0.1, z, 0, c, 6)
    addCol(x, z, 6.2, 1.5)
  }
  const containers = merge(containerGeos, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.18 }))
  if (containers) {
    containers.castShadow = true
    containers.receiveShadow = true
    group.add(containers)
  }
  // warehouses
  for (const [x, z, w, d] of [[560, 620, 70, 30], [680, 620, 60, 30]]) {
    const wh = new THREE.Mesh(new THREE.BoxGeometry(w, 14, d), new THREE.MeshStandardMaterial({ color: 0x9aa0a2, roughness: 0.8, metalness: 0.2 }))
    wh.position.set(x, 7, z)
    group.add(wh)
    addCol(x, z, w / 2, d / 2)
  }
  // crane
  const crane = new THREE.Group()
  const legMat = M.metalDark
  for (const dx of [-8, 8]) for (const dz of [-8, 8]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(1.4, 46, 1.4), legMat)
    leg.position.set(dx, 23, dz)
    crane.add(leg)
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(60, 2, 2), legMat)
  beam.position.set(10, 46, 0)
  crane.add(beam)
  const cab = new THREE.Mesh(new THREE.BoxGeometry(4, 3, 4), M.yellow)
  cab.position.set(0, 40, 0)
  crane.add(cab)
  crane.position.set(640, 0, 680)
  group.add(crane)
  // cargo ship
  const ship = new THREE.Group()
  const hull = new THREE.Mesh(new THREE.BoxGeometry(150, 16, 30), new THREE.MeshStandardMaterial({ color: 0x7a2a22, roughness: 0.8 }))
  hull.position.y = 4
  ship.add(hull)
  const deck = new THREE.Mesh(new THREE.BoxGeometry(146, 2, 26), M.metalDark)
  deck.position.y = 12.5
  ship.add(deck)
  for (let i = 0; i < 6; i++) {
    const stack = new THREE.Mesh(new THREE.BoxGeometry(18, 10, 20), new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.8 }))
    stack.position.set(-55 + i * 20, 18, 0)
    ship.add(stack)
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(18, 22, 24), M.white)
  bridge.position.set(60, 23, 0)
  ship.add(bridge)
  ship.position.set(760, 0, 800)
  group.add(ship)
  // lighthouse
  const lh = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.2, 26, 10), M.white)
  lh.position.set(880, 13, 640)
  group.add(lh)
  const lhTop = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 5, 10), new THREE.MeshStandardMaterial({ color: 0xc0392b, emissive: 0xff5533, emissiveIntensity: 0.7 }))
  lhTop.position.set(880, 28, 640)
  group.add(lhTop)
}

function buildBeach(world, group) {
  const { M, rng } = world
  // kiosks
  for (const [x, z, name] of [[-180, 660, 'QUIOSQUE DO ZÉ'], [90, 662, 'ÁGUA DE COCO'], [320, 660, 'AÇAÍ DA PRAIA']]) {
    const k = new THREE.Group()
    const body = new THREE.Mesh(new THREE.BoxGeometry(9, 3.2, 6), new THREE.MeshStandardMaterial({ color: 0xf0e6cf, roughness: 0.8 }))
    body.position.y = 1.6
    k.add(body)
    const roof = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.3, 7.2), new THREE.MeshStandardMaterial({ color: 0x2e7d4f, roughness: 0.7 }))
    roof.position.y = 3.5
    k.add(roof)
    const counter = new THREE.Mesh(new THREE.BoxGeometry(8, 1.1, 1), M.wood)
    counter.position.set(0, 1.1, 3.2)
    k.add(counter)
    const signMat = M.sign(name.split(' ')[0], '#1f6b46')
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.6), signMat)
    sign.position.set(0, 2.7, 3.05)
    k.add(sign)
    k.position.set(x, 0.15, z)
    group.add(k)
    world.addCollider(x, z, 4.5, 3)
  }
  // umbrellas + chairs
  const umbCols = [0xd94f3d, 0x2f7fb8, 0xe8b53a, 0x3f9a5a, 0xe8e2d2]
  const poles = [], canopies = [], chairs = []
  for (let i = 0; i < 26; i++) {
    const x = -390 + i * 30 + (rng() - 0.5) * 10
    const z = 676 + rng() * 40
    const c = umbCols[Math.floor(rng() * umbCols.length)]
    const pole = new THREE.CylinderGeometry(0.06, 0.06, 2.6, 5).translate(x, 1.3, z)
    poles.push(pole)
    const canopy = new THREE.ConeGeometry(2.4, 1.1, 8).translate(x, 2.7, z)
    colorize(canopy, c)
    canopies.push(canopy)
    for (let k = 0; k < 2; k++) {
      addBox(chairs, 0.7, 0.7, 1.6, x + (k ? 1.4 : -1.4), 0.35, z + 1, 0, c)
    }
  }
  const poleMesh = merge(poles, M.metal)
  if (poleMesh) group.add(poleMesh)
  const canopyMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide })
  const canopyMesh = merge(canopies, canopyMat)
  if (canopyMesh) group.add(canopyMesh)
  const chairMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })
  const chairMesh = merge(chairs, chairMat)
  if (chairMesh) group.add(chairMesh)

  // volleyball net
  const vnet = new THREE.Group()
  for (const dx of [-6, 6]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3, 6), M.metal)
    post.position.set(dx, 1.5, 0)
    vnet.add(post)
  }
  const netMat = new THREE.MeshBasicMaterial({ color: 0xeeeeee, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
  const net = new THREE.Mesh(new THREE.PlaneGeometry(12, 1), netMat)
  net.position.y = 2.3
  vnet.add(net)
  vnet.position.set(-250, 0.2, 700)
  vnet.rotation.y = 0.3
  group.add(vnet)

  // football field with goals
  const pitch = new THREE.Mesh(new THREE.PlaneGeometry(64, 36), new THREE.MeshStandardMaterial({ color: 0x6f8a50, roughness: 1 }))
  pitch.rotation.x = -Math.PI / 2
  pitch.position.set(-70, 0.03, 690)
  group.add(pitch)
  const lines = []
  for (const [x, z, w, d] of [[-70, 708, 64, 0.4], [-70, 672, 64, 0.4], [-102, 690, 0.4, 36], [-38, 690, 0.4, 36], [-70, 690, 0.4, 36]]) addFlat(lines, w, d, x, z, 0.045)
  const lineMesh = merge(lines, M.marking)
  if (lineMesh) group.add(lineMesh)
  for (const gx of [-101, -39]) {
    const goal = new THREE.Group()
    for (const dz of [-4, 4]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.6, 6), M.white)
      post.position.set(0, 1.3, dz)
      goal.add(post)
    }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 8, 6), M.white)
    bar.rotation.x = Math.PI / 2
    bar.position.y = 2.6
    goal.add(bar)
    goal.position.set(gx, 0.1, 690)
    group.add(goal)
  }
  world.footballSpot = { x: -70, z: 690 }

  // beach showers
  for (const x of [-150, 50, 250]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.4, 6), M.metal)
    post.position.set(x, 1.4, 655)
    group.add(post)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 6, 6), M.metal)
    head.position.set(x, 2.6, 655)
    group.add(head)
  }
}

function buildPier(world, group) {
  const { M } = world
  const deck = new THREE.Mesh(new THREE.BoxGeometry(8, 0.5, 90), M.wood)
  deck.position.set(150, 0.5, 790)
  deck.receiveShadow = true
  group.add(deck)
  for (let i = 0; i < 12; i++) {
    for (const dx of [-3.5, 3.5]) {
      const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 6, 5), M.wood)
      pile.position.set(150 + dx, -2, 750 + i * 7)
      group.add(pile)
    }
  }
  // rails
  for (const dz of [0, 88]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(8, 0.08, 0.08), M.metal)
    rail.position.set(150, 1.6, 790 + dz)
    group.add(rail)
  }
  world.fishingSpot = { x: 150, z: 832 }
}
