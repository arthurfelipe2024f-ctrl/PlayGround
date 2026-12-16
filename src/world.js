import * as THREE from '../vendor/three.module.min.js';
import {
  clamp, lerp, smoothstep, discMask, gauss2, fbm2, ridged2, mulberry32, hash2,
  catmullRom, resamplePolyline, dist2D,
} from './util.js';
import {
  makeAsphalt, makeConcrete, makeSidewalk, makeGrass, makeRock, makeSnow, makeSand,
  makeDirt, makeWaterNormal, makeSoftBlob, makeFacades, makeRoof, makeHouseWall,
  makeBillboard, makePlate, makeGlow,
} from './textures.js';

export const WORLD_SIZE = 27400; // 27.4 km x 27.4 km = 750.76 km²
export const HALF_WORLD = WORLD_SIZE / 2;
export const WATER_LEVEL = 3.0;
export const CITY = { x: 3200, z: -1500, r: 1120, y: 38 };
export const TOWN = { x: -4800, z: 4700, r: 640, y: 56 };
const CHUNK = 320;
const VIEW_CHUNKS = 5;
const TREE_RADIUS = 3;

function mergeGeos(geos) {
  let vc = 0, ic = 0;
  const list = geos.map((g) => {
    const gg = g.index ? g.toNonIndexed() : g;
    vc += gg.attributes.position.count;
    if (g.index) g.dispose();
    return gg;
  });
  const pos = new Float32Array(vc * 3);
  const nrm = new Float32Array(vc * 3);
  const uv = new Float32Array(vc * 2);
  let o = 0;
  for (const g of list) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const u = g.attributes.uv;
    pos.set(p.array, o * 3);
    if (n) nrm.set(n.array, o * 3);
    if (u) uv.set(u.array, o * 2);
    o += p.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}

function tintGeometry(geo, color) {
  const c = new THREE.Color(color);
  const count = geo.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

function gableRoofGeometry(w = 1, d = 1, h = 1) {
  // origin at base center, ridge along z
  const hw = w / 2, hd = d / 2;
  const v = [
    -hw, 0, -hd, hw, 0, -hd, hw, 0, hd, -hw, 0, hd, // base
    0, h, -hd, 0, h, hd,
  ];
  const idx = [
    0, 1, 4, 1, 5, 4, 1, 2, 5, 2, 3, 5, 3, 0, 4, 3, 4, 5, // slopes
    0, 3, 2, 0, 2, 1, // bottom
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const uv = new Float32Array((v.length / 3) * 2);
  for (let i = 0; i < v.length / 3; i++) {
    uv[i * 2] = v[i * 3] * 0.2;
    uv[i * 2 + 1] = v[i * 3 + 2] * 0.2;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

export class World {
  constructor(scene, renderer, quality) {
    this.scene = scene;
    this.renderer = renderer;
    this.quality = quality;
    this.clockTime = 0;
    this.chunks = new Map();
    this.chunkQueue = [];
    this.treeSets = { pine: [], broad: [], cypress: [], palm: [] };
    this.rockList = [];
    this.roads = [];
    this.roadSamples = [];
    this.roadGrid = new Map();
    this.buildings = [];
    this.buildingGrid = new Map();
    this.lamps = [];
    this.lampLights = [];
    this.parkedSpots = [];
    this.turbines = [];
    this.billboards = [];
    this.snowLine = 330;
    this.biomeInfo = [];
    this.trafficRoutes = [];
    this.shopSignMats = [];
    this.shopLitMats = [];
    this.timeOfDay = 10;
    this.nightFactor = 0;
    this.envMap = null;
    this._loadTextures();
    this._buildMaterials();
    this._buildFarTerrain();
    this._buildWater();
    this._buildRoadNetwork();
    this._buildRoadMeshes();
    this._buildCity();
    this._buildTown();
    this._buildLamps();
    this._buildLandmarks();
    this._buildTreeAssets();
    this._buildRockAssets();
    this._buildLampLights();
    this._buildCityProps();
    this._buildGlobalMarkers();
    this.roadGridBuild();
    this._buildCityShops();
  }

  // ---------------------------------------------------------------- textures
  _loadTextures() {
    this.tex = {};
    const asphalt = makeAsphalt();
    this.tex.asphalt = asphalt.map;
    this.tex.asphaltN = asphalt.normalMap;
    this.tex.concrete = makeConcrete();
    this.tex.sidewalk = makeSidewalk();
    this.tex.sidewalk.repeat.set(240, 240);
    const grass = makeGrass();
    this.tex.grass = grass.map;
    this.tex.grassN = grass.normalMap;
    const rock = makeRock();
    this.tex.rock = rock.map;
    this.tex.rockN = rock.normalMap;
    this.tex.snow = makeSnow();
    this.tex.sand = makeSand();
    this.tex.dirt = makeDirt();
    this.tex.waterN = makeWaterNormal();
    this.tex.blob = makeSoftBlob();
    this.tex.glow = makeGlow();
    this.tex.facades = makeFacades();
    this.tex.roof = makeRoof();
    this.tex.houseWall = makeHouseWall();
    this.tex.billboards = [
      makeBillboard('AURORA', '#ff3d6e', '#7a1bff', 4),
      makeBillboard('NOVA', '#00b8d4', '#003c8f', 8),
      makeBillboard('V8', '#ff7a00', '#b30000', 12),
      makeBillboard('LUNA', '#8a2be2', '#12002e', 16),
    ];
    this.tex.plate = makePlate('AUR 2026');
    this.tex.plate2 = makePlate('NVA 4F1');
  }

  _buildMaterials() {
    const t = this.tex;
    this.mat = {};
    this.mat.terrain = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.97,
      metalness: 0,
      map: t.grass,
    });
    this.mat.terrain.map.repeat.set(1, 1);
    this.mat.terrain.onBeforeCompile = (shader) => {
      shader.uniforms.uDetail = { value: t.grass };
      shader.uniforms.uRock = { value: t.rock };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNrm;')
        .replace(
          '#include <worldpos_vertex>',
          '#include <worldpos_vertex>\n vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\n vWNrm = normalize(mat3(modelMatrix) * objectNormal);'
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nuniform sampler2D uDetail;\nuniform sampler2D uRock;\nvarying vec3 vWPos;\nvarying vec3 vWNrm;'
        )
        .replace(
          '#include <map_fragment>',
          `
          float d1 = dot(texture2D(uDetail, vWPos.xz * 0.085).rgb, vec3(0.333));
          float d2 = dot(texture2D(uDetail, vWPos.xz * 0.021).rgb, vec3(0.333));
          vec3 tint = diffuseColor.rgb;
          diffuseColor.rgb = tint * (0.52 + d1 * 0.72 + d2 * 0.36);
          float slope = 1.0 - clamp(vWNrm.y, 0.0, 1.0);
          vec3 rockTex = texture2D(uRock, vWPos.xz * 0.045).rgb;
          float rw = smoothstep(0.30, 0.66, slope);
          diffuseColor.rgb = mix(diffuseColor.rgb, rockTex * tint * 1.15, rw * 0.88);
          float macro = texture2D(uDetail, vWPos.xz * 0.0032).r;
          diffuseColor.rgb *= 0.84 + macro * 0.34;
          `
        );
    };
    this.mat.terrain.customProgramCacheKey = () => 'terrain-v1';

    this.mat.asphalt = new THREE.MeshStandardMaterial({
      map: t.asphalt,
      normalMap: t.asphaltN,
      normalScale: new THREE.Vector2(0.55, 0.55),
      color: 0xcfcfd2,
      roughness: 0.88,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.mat.marking = new THREE.MeshStandardMaterial({
      color: 0xe8e6dc,
      roughness: 0.55,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    this.mat.markingYellow = new THREE.MeshStandardMaterial({
      color: 0xd9a520,
      roughness: 0.55,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    this.mat.concrete = new THREE.MeshStandardMaterial({ map: t.concrete, roughness: 0.9, metalness: 0.02 });
    this.mat.sidewalk = new THREE.MeshStandardMaterial({ map: t.sidewalk, roughness: 0.86, metalness: 0.02 });
    this.mat.roof = new THREE.MeshStandardMaterial({ map: t.roof, roughness: 0.8, metalness: 0.25 });
    this.mat.darkMetal = new THREE.MeshStandardMaterial({ color: 0x2b2e31, roughness: 0.55, metalness: 0.65 });
    this.mat.lampPole = new THREE.MeshStandardMaterial({ color: 0x30353a, roughness: 0.5, metalness: 0.8 });
    this.mat.lampBulb = new THREE.MeshStandardMaterial({
      color: 0xfff2cf,
      emissive: 0xffb45a,
      emissiveIntensity: 0.2,
      roughness: 0.3,
    });
    this.mat.guardrail = new THREE.MeshStandardMaterial({ color: 0x9aa1a8, roughness: 0.35, metalness: 0.9 });
    this.mat.houseWall = new THREE.MeshStandardMaterial({ map: t.houseWall, roughness: 0.86 });
    this.mat.building = t.facades.map((f, i) => {
      const m = new THREE.MeshStandardMaterial({
        map: f.map,
        emissiveMap: f.emissiveMap,
        emissive: new THREE.Color(0xffd9a0),
        emissiveIntensity: 0.0,
        roughness: 0.62,
        metalness: 0.08,
      });
      m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping;
      m.emissiveMap.wrapS = m.emissiveMap.wrapT = THREE.RepeatWrapping;
      m.onBeforeCompile = (shader) => {
        shader.vertexShader = shader.vertexShader.replace(
          '#include <uv_vertex>',
          `#include <uv_vertex>
          #ifdef USE_INSTANCING
            vec3 iScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
            vMapUv = uv * vec2(max(iScale.x, iScale.z) / 20.0, max(0.55, iScale.y / 32.0));
            #ifdef USE_EMISSIVEMAP
            vEmissiveMapUv = vMapUv;
            #endif
          #endif`
        );
      };
      m.customProgramCacheKey = () => 'facade-v2-' + i;
      return m;
    });
    this.mat.water = new THREE.MeshPhysicalMaterial({
      color: 0x14384a,
      roughness: 0.075,
      metalness: 0.18,
      normalMap: t.waterN,
      normalScale: new THREE.Vector2(0.32, 0.32),
      transparent: true,
      opacity: 0.94,
      envMapIntensity: 1.35,
      clearcoat: 0.6,
      clearcoatRoughness: 0.12,
    });
    this.mat.water.normalMap.wrapS = this.mat.water.normalMap.wrapT = THREE.RepeatWrapping;
    this.mat.water.normalMap.repeat.set(180, 180);
    this.mat.swampWater = new THREE.MeshPhysicalMaterial({
      color: 0x24391f,
      roughness: 0.22,
      metalness: 0.05,
      normalMap: t.waterN,
      normalScale: new THREE.Vector2(0.22, 0.22),
      transparent: true,
      opacity: 0.9,
      envMapIntensity: 0.6,
    });
    this.mat.swampWater.normalMap = t.waterN.clone();
    this.mat.swampWater.normalMap.repeat.set(40, 40);
    this.mat.swampWater.normalMap.needsUpdate = true;

    this.mat.foliage = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 });
    this.mat.rockProp = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, flatShading: true });
    this.mat.glow = new THREE.MeshBasicMaterial({
      map: t.glow,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xffc27a,
      opacity: 0,
    });
    this.mat.billboard = t.billboards.map(
      (map) =>
        new THREE.MeshStandardMaterial({
          map,
          emissiveMap: map,
          emissive: 0xffffff,
          emissiveIntensity: 0.0,
          roughness: 0.6,
          metalness: 0.1,
        })
    );
  }

  // ------------------------------------------------------------------ height
  height(x, z) {
    let h = 16 + fbm2(x * 0.00016, z * 0.00016, 5, 1) * 74;
    h += fbm2(x * 0.0011, z * 0.0011, 4, 7) * 22;
    // northern mountain range
    const m = gauss2(x, z, -5600, -6100, 7400, 5400);
    const ridge = ridged2(x * 0.00027 + 3, z * 0.00027, 5, 13);
    h += m * ridge * 660;
    // far north ridge
    const n2 = gauss2(x, z, 500, -9000, 11000, 3600);
    h += n2 * ridged2(x * 0.00045, z * 0.00045, 4, 21) * 380;
    // western highlands
    const wh = gauss2(x, z, -8500, 1200, 5200, 7600);
    h += wh * fbm2(x * 0.00075, z * 0.00075, 4, 31) * 150;
    // swamp basin
    const sw = gauss2(x, z, 5400, 5300, 3100, 2500);
    h = lerp(h, -2.5 + fbm2(x * 0.002, z * 0.002, 3, 41) * 9, sw * 0.94);
    // lake basin
    const lk = gauss2(x, z, 300, 2450, 1350, 1000);
    h = lerp(h, -9 + fbm2(x * 0.004, z * 0.004, 2, 51) * 7, lk);
    // second lake east
    const lk2 = gauss2(x, z, -2600, -900, 750, 560);
    h = lerp(h, -5 + fbm2(x * 0.005, z * 0.005, 2, 61) * 5, lk2 * 0.9);
    // city plateau
    const city = discMask(x, z, CITY.x, CITY.z, CITY.r * 1.08, CITY.r * 1.42);
    h = lerp(h, CITY.y, city);
    // town plateau
    const town = discMask(x, z, TOWN.x, TOWN.z, TOWN.r * 1.2, TOWN.r * 1.8);
    h = lerp(h, TOWN.y, town);
    // distant island / coast shape: drop edge into ocean
    const edge = Math.max(Math.abs(x), Math.abs(z)) / HALF_WORLD;
    h = lerp(h, h * 0.35 - 12, smoothstep(0.88, 1.0, edge));
    return h;
  }

  surfaceNormal(x, z, e = 3) {
    const hx = this.height(x + e, z) - this.height(x - e, z);
    const hz = this.height(x, z + e) - this.height(x, z - e);
    return new THREE.Vector3(-hx, 2 * e, -hz).normalize();
  }

  ground(x, z) {
    return this.height(x, z);
  }

  cityWeight(x, z) {
    return discMask(x, z, CITY.x, CITY.z, CITY.r * 1.08, CITY.r * 1.42);
  }

  townWeight(x, z) {
    return discMask(x, z, TOWN.x, TOWN.z, TOWN.r * 1.2, TOWN.r * 1.8);
  }

  swampWeight(x, z) {
    return gauss2(x, z, 5400, 5300, 3100, 2500);
  }

  moisture(x, z) {
    return fbm2(x * 0.00042 + 20, z * 0.00042 - 11, 4, 71);
  }

  snowWeight(x, z, h, slope) {
    const north = smoothstep(3000, 7500, -z);
    const line = this.snowLine - north * 190;
    let w = smoothstep(line - 40, line + 90, h);
    w = Math.max(w, smoothstep(0.35, 0.62, slope) * smoothstep(160, 320, h) * (0.35 + north * 0.65));
    return clamp(w, 0, 1);
  }

  colorAt(x, z, h, slope, out = new THREE.Color()) {
    const cw = this.cityWeight(x, z);
    const tw = this.townWeight(x, z);
    const sw = this.swampWeight(x, z);
    const moist = this.moisture(x, z);
    const snow = this.snowWeight(x, z, h, slope);
    const n = fbm2(x * 0.0025, z * 0.0025, 3, 91);

    let col;
    if (h < WATER_LEVEL + 2.2) {
      col = new THREE.Color(0x9b8a63); // sand / mud shore
    } else if (sw > 0.42 && h < 16) {
      col = new THREE.Color(0x3c4426).lerp(new THREE.Color(0x2c3a20), n);
    } else if (cw > 0.12 || tw > 0.12) {
      col = new THREE.Color(0x5d6b45).lerp(new THREE.Color(0x6f7654), n);
    } else if (moist > 0.58) {
      col = new THREE.Color(0x2e4322).lerp(new THREE.Color(0x3d552a), n);
    } else if (moist > 0.42) {
      col = new THREE.Color(0x4a5c2c).lerp(new THREE.Color(0x5d6d36), n);
    } else {
      col = new THREE.Color(0x66703f).lerp(new THREE.Color(0x7b7d4d), n);
    }
    if (h > 120 && h < 320 && slope > 0.2) col.lerp(new THREE.Color(0x6b6655), smoothstep(0.2, 0.55, slope) * 0.5);
    if (snow > 0.01) col.lerp(new THREE.Color(0xe9eef2), snow * 0.95);
    return out.copy(col);
  }

  biomeAt(x, z) {
    const h = this.height(x, z);
    const slope = 1 - this.surfaceNormal(x, z).y;
    const cw = this.cityWeight(x, z);
    const tw = this.townWeight(x, z);
    const sw = this.swampWeight(x, z);
    if (cw > 0.35) return 'city';
    if (tw > 0.35) return 'town';
    if (sw > 0.5 && h < 18) return 'swamp';
    if (h < WATER_LEVEL + 1.2) return 'water';
    if (this.snowWeight(x, z, h, slope) > 0.45) return 'snow';
    if (h > 300 || slope > 0.5) return 'mountain';
    if (this.moisture(x, z) > 0.55) return 'forest';
    return 'plains';
  }

  // -------------------------------------------------------------- far terrain
  _buildFarTerrain() {
    const seg = 170;
    const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = this.height(x, z) - 2.2;
      pos.setY(i, h);
      const e = 14;
      const slope = 1 - this.surfaceNormal(x, z, e).y;
      this.colorAt(x, z, h, slope, c);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, this.mat.terrain);
    mesh.receiveShadow = false;
    mesh.name = 'farTerrain';
    mesh.renderOrder = -5;
    this.scene.add(mesh);
    this.farTerrain = mesh;
  }

  // -------------------------------------------------------------------- water
  _buildWater() {
    const geo = new THREE.PlaneGeometry(WORLD_SIZE * 1.6, WORLD_SIZE * 1.6, 1, 1);
    geo.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(geo, this.mat.water);
    water.position.y = WATER_LEVEL;
    water.receiveShadow = false;
    water.name = 'water';
    this.scene.add(water);
    this.water = water;

    const swampGeo = new THREE.PlaneGeometry(6400, 5200, 1, 1);
    swampGeo.rotateX(-Math.PI / 2);
    const swamp = new THREE.Mesh(swampGeo, this.mat.swampWater);
    swamp.position.set(5400, WATER_LEVEL + 0.07, 5300);
    this.scene.add(swamp);
    this.swampWater = swamp;
  }

  // -------------------------------------------------------------------- roads
  _buildRoadNetwork() {
    const R = this.roads;
    const spacing = 170;
    const extent = 5;
    // city grid
    for (let i = -extent; i <= extent; i++) {
      const x = CITY.x + i * spacing;
      const wide = i % 3 === 0;
      R.push({
        pts: [{ x, z: CITY.z - extent * spacing - 30 }, { x, z: CITY.z + extent * spacing + 30 }],
        width: wide ? 20 : 12.5,
        type: 'street',
        city: true,
      });
    }
    for (let j = -extent; j <= extent; j++) {
      const z = CITY.z + j * spacing;
      const wide = j % 3 === 0;
      R.push({
        pts: [{ x: CITY.x - extent * spacing - 30, z }, { x: CITY.x + extent * spacing + 30, z }],
        width: wide ? 20 : 12.5,
        type: 'street',
        city: true,
      });
    }
    // town grid
    const tSpacing = 100;
    const tExtent = 4;
    for (let i = -tExtent; i <= tExtent; i++) {
      R.push({
        pts: [{ x: TOWN.x + i * tSpacing, z: TOWN.z - tExtent * tSpacing - 20 }, { x: TOWN.x + i * tSpacing, z: TOWN.z + tExtent * tSpacing + 20 }],
        width: i === 0 ? 13 : 9,
        type: 'street',
        town: true,
      });
    }
    for (let j = -tExtent; j <= tExtent; j++) {
      R.push({
        pts: [{ x: TOWN.x - tExtent * tSpacing - 20, z: TOWN.z + j * tSpacing }, { x: TOWN.x + tExtent * tSpacing + 20, z: TOWN.z + j * tSpacing }],
        width: j === 0 ? 13 : 9,
        type: 'street',
        town: true,
      });
    }
    // ring road around city
    const ring = [];
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      ring.push({ x: CITY.x + Math.cos(a) * 1140, z: CITY.z + Math.sin(a) * 1140 });
    }
    R.push({ pts: ring, width: 16, type: 'highway', ring: true });
    // highway city -> town
    const hw1 = catmullRom(
      [
        { x: CITY.x + 950, z: CITY.z + 60 },
        { x: 2100, z: 200 },
        { x: 900, z: 1450 },
        { x: -1200, z: 2450 },
        { x: -2700, z: 3600 },
        { x: -3900, z: 4350 },
        { x: TOWN.x + 480, z: TOWN.z - 60 },
      ],
      18
    );
    R.push({ pts: hw1, width: 17, type: 'highway', highway: true });
    // highway city -> mountains
    const hw2 = catmullRom(
      [
        { x: CITY.x - 80, z: CITY.z - 980 },
        { x: 1600, z: -2700 },
        { x: -900, z: -4100 },
        { x: -3500, z: -4900 },
        { x: -5100, z: -5350 },
        { x: -5750, z: -5600 },
      ],
      18
    );
    R.push({ pts: hw2, width: 15, type: 'highway', highway: true });
    // highway city -> swamp
    const hw3 = catmullRom(
      [
        { x: CITY.x + 1000, z: CITY.z + 200 },
        { x: 4100, z: 700 },
        { x: 4700, z: 2400 },
        { x: 4950, z: 3900 },
        { x: 5200, z: 4900 },
      ],
      16
    );
    R.push({ pts: hw3, width: 14, type: 'highway', highway: true });
    // scenic lake road
    const lk = [];
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      lk.push({ x: 300 + Math.cos(a) * 1450, z: 2450 + Math.sin(a) * 1120 });
    }
    R.push({ pts: lk, width: 11, type: 'street' });

    // resample, cache
    for (const road of R) {
      const pts = resamplePolyline(road.pts, road.type === 'highway' ? 5 : 6);
      road.samples = pts;
      let d = 0;
      road.dist = [0];
      for (let i = 1; i < pts.length; i++) {
        d += dist2D(pts[i].x, pts[i].z, pts[i - 1].x, pts[i - 1].z);
        road.dist.push(d);
      }
      road.length = d;
      this.trafficRoutes.push(road);
    }
  }

  roadGridBuild() {
    const cell = 48;
    for (const road of this.roads) {
      const pts = road.samples;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const key = `${Math.floor(p.x / cell)},${Math.floor(p.z / cell)}`;
        let a = this.roadGrid.get(key);
        if (!a) {
          a = [];
          this.roadGrid.set(key, a);
        }
        a.push({ x: p.x, z: p.z, w: road.width });
      }
    }
  }

  distToRoad(x, z) {
    const cell = 48;
    const cx = Math.floor(x / cell);
    const cz = Math.floor(z / cell);
    let best = 1e9;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const a = this.roadGrid.get(`${cx + dx},${cz + dz}`);
        if (!a) continue;
        for (const p of a) {
          const d = Math.hypot(x - p.x, z - p.z) - p.w * 0.5;
          if (d < best) best = d;
        }
      }
    }
    return best;
  }

  roadY(x, z, type) {
    let y = this.height(x, z);
    if (type === 'highway' && y < WATER_LEVEL + 1.6) y = WATER_LEVEL + 1.6;
    return y + (type === 'street' ? 0.16 : 0.34);
  }

  _buildRoadMeshes() {
    const positions = [];
    const uvs = [];
    const indices = [];
    const markPos = [];
    const markUv = [];
    const markIdx = [];
    const yellowPos = [];
    const yellowIdx = [];
    const guardPos = [];
    const guardIdx = [];
    const supportPos = [];
    const supportIdx = [];
    const pillarMatrices = [];
    const postMatrices = [];
    let vbase = 0;

    const addQuad = (arr, idxArr, a, b, c, d, ua, ub, va, vb, base) => {
      arr.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
      const uvsArr = arr === markPos ? markUv : null;
      if (uvsArr) uvsArr.push(ua, va, ub, va, ub, vb, ua, vb);
      idxArr.push(base, base + 3, base + 2, base, base + 2, base + 1);
    };

    for (const road of this.roads) {
      const pts = road.samples;
      const n = pts.length;
      const half = road.width / 2;
      const isHigh = road.type === 'highway';
      const yOff = isHigh ? 0.3 : 0.16;
      let prevL = null, prevR = null;
      let prevMark = null;
      const prevEdge = { '-1': null, '1': null };
      let dist = 0;
      const marks = [];
      const yellowMarks = [];
      let supportAcc = 0;

      for (let i = 0; i < n; i++) {
        const p = pts[i];
        const pPrev = pts[Math.max(0, i - 1)];
        const pNext = pts[Math.min(n - 1, i + 1)];
        let tx = pNext.x - pPrev.x;
        let tz = pNext.z - pPrev.z;
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl;
        tz /= tl;
        const nx = -tz;
        const nz = tx;
        const cx = p.x;
        const cz = p.z;
        let y = this.roadY(cx, cz, road.type);
        const l = { x: cx + nx * half, y, z: cz + nz * half };
        const r = { x: cx - nx * half, y, z: cz - nz * half };
        if (i > 0) dist += dist2D(pts[i].x, pts[i].z, pts[i - 1].x, pts[i - 1].z);
        const vv = dist / 7;
        // road surface
        if (prevL) {
          positions.push(prevL.x, prevL.y, prevL.z, prevR.x, prevR.y, prevR.z, r.x, r.y, r.z, l.x, l.y, l.z);
          uvs.push(0, (dist - 6) / 7, road.width / 7, (dist - 6) / 7, road.width / 7, vv, 0, vv);
          indices.push(vbase, vbase + 3, vbase + 2, vbase, vbase + 2, vbase + 1);
          vbase += 4;
        }
        prevL = l;
        prevR = r;

        // markings
        if (i > 0 && i < n - 1) {
          const y2 = y + 0.014;
          const mw = isHigh ? 0.14 : 0.1;
          const curA = { x: cx + nx * mw, y: y2, z: cz + nz * mw };
          const curB = { x: cx - nx * mw, y: y2, z: cz - nz * mw };
          const dashOn = Math.floor(dist / 8) % 2 === 0;
          if (dashOn && prevMark) {
            marks.push([prevMark[0], prevMark[1], curB, curA]);
          }
          prevMark = [curA, curB];
          if (isHigh) {
            for (const side of [-1, 1]) {
              const off = side * (half - 0.5);
              const e = { x: cx + nx * off, y: y2, z: cz + nz * off };
              const prevE = prevEdge[side];
              if (prevE) yellowMarks.push([prevE, e, side === 1 ? 0.12 : 0.12]);
              prevEdge[side] = e;
            }
          }
        } else {
          prevMark = null;
          prevEdge[-1] = null;
          prevEdge[1] = null;
        }

        // guardrails + bridge supports on highways outside cities
        if (isHigh && !road.ring) {
          const nearCity = this.cityWeight(cx, cz) > 0.15;
          if (!nearCity && i % 3 === 0) {
            for (const side of [-1, 1]) {
              const ox = cx + nx * (half + 0.45) * side;
              const oz = cz + nz * (half + 0.45) * side;
              postMatrices.push({ x: ox, y: y + 0.45, z: oz, ry: Math.atan2(tx, tz) });
            }
          }
          const terr = this.height(cx, cz);
          if (y - terr > 1.1) {
            supportAcc += 6;
            if (supportAcc > 14) {
              supportAcc = 0;
              pillarMatrices.push({ x: cx, y: (y + terr) / 2, z: cz, h: Math.max(1, y - terr), ry: Math.atan2(tx, tz) });
            }
          }
        }
      }
      // center dashes
      for (const m of marks) {
        addQuad(markPos, markIdx, m[0], m[1], m[2], m[3], 0, 1, 0, 1, markPos.length / 3);
      }
      // highway edge lines: quads from previous to current edge point
      for (const m of yellowMarks) {
        const a = m[0], b = m[1];
        const w = m[2] * 0.5;
        const dx = b.z - a.z, dz = a.x - b.x;
        const dl = Math.hypot(dx, dz) || 1;
        const ox = (dx / dl) * w, oz = (dz / dl) * w;
        const p1 = { x: a.x + ox, y: a.y, z: a.z + oz };
        const p2 = { x: a.x - ox, y: a.y, z: a.z - oz };
        const p3 = { x: b.x - ox, y: b.y, z: b.z - oz };
        const p4 = { x: b.x + ox, y: b.y, z: b.z + oz };
        const base = yellowPos.length / 3;
        yellowPos.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z, p3.x, p3.y, p3.z, p4.x, p4.y, p4.z);
        yellowIdx.push(base, base + 3, base + 2, base, base + 2, base + 1);
      }
    }

    const makeMesh = (posArr, idxArr, mat, uvArr) => {
      if (!posArr.length) return null;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
      if (uvArr) g.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
      g.setIndex(idxArr);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat);
      m.receiveShadow = true;
      this.scene.add(m);
      return m;
    };
    this.roadMesh = makeMesh(positions, indices, this.mat.asphalt, uvs);
    this.markMesh = makeMesh(markPos, markIdx, this.mat.marking, markUv);
    this.yellowMesh = makeMesh(yellowPos, yellowIdx, this.mat.markingYellow, null);

    // supports and guard posts
    if (pillarMatrices.length) {
      const geo = new THREE.BoxGeometry(1.6, 1, 1.6);
      const im = new THREE.InstancedMesh(geo, this.mat.concrete, pillarMatrices.length);
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const s = new THREE.Vector3();
      const p = new THREE.Vector3();
      pillarMatrices.forEach((it, i) => {
        p.set(it.x, it.y, it.z);
        q.setFromEuler(new THREE.Euler(0, it.ry, 0));
        s.set(1, it.h, 1);
        m4.compose(p, q, s);
        im.setMatrixAt(i, m4);
      });
      im.castShadow = true;
      im.receiveShadow = true;
      this.scene.add(im);
    }
    if (postMatrices.length) {
      const geo = new THREE.BoxGeometry(0.12, 0.9, 0.12);
      const im = new THREE.InstancedMesh(geo, this.mat.guardrail, postMatrices.length);
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const s = new THREE.Vector3(1, 1, 1);
      const p = new THREE.Vector3();
      postMatrices.forEach((it, i) => {
        p.set(it.x, it.y, it.z);
        q.setFromEuler(new THREE.Euler(0, it.ry, 0));
        m4.compose(p, q, s);
        im.setMatrixAt(i, m4);
      });
      im.castShadow = false;
      this.scene.add(im);
    }
  }

  // --------------------------------------------------------------------- city
  addBuildingBox(x, z, w, d, h, y0, kind = 'city', ry = 0) {
    // rotated boxes swap their footprint axes; store the effective extents so
    // collision and street-frontage logic match the rendered geometry
    const rw = ry ? d : w;
    const rd = ry ? w : d;
    this.buildings.push({ x, z, w: rw, d: rd, h, y0, kind, ry });
    const key = `${Math.floor(x / 100)},${Math.floor(z / 100)}`;
    let a = this.buildingGrid.get(key);
    if (!a) {
      a = [];
      this.buildingGrid.set(key, a);
    }
    a.push({ x, z, hw: rw / 2, hd: rd / 2, y0, y1: y0 + h });
  }

  _buildCity() {
    const rnd = mulberry32(1234);
    const spacing = 170;
    const extent = 5;
    const cap = 500;
    const lists = [[], [], [], []];
    const roofList = [];
    const antennaList = [];

    // ground slab
    const groundGeo = new THREE.CircleGeometry(CITY.r * 1.02, 72);
    groundGeo.rotateX(-Math.PI / 2);
    const ground = new THREE.Mesh(groundGeo, this.mat.sidewalk);
    ground.position.set(CITY.x, CITY.y + 0.06, CITY.z);
    ground.receiveShadow = true;
    this.scene.add(ground);
    this.cityGround = ground;

    const blockCenters = [];
    for (let i = -extent; i < extent; i++) {
      for (let j = -extent; j < extent; j++) {
        const bx = CITY.x + (i + 0.5) * spacing;
        const bz = CITY.z + (j + 0.5) * spacing;
        blockCenters.push({ bx, bz, i, j });
      }
    }
    for (const b of blockCenters) {
      // central park block
      if (b.i === 0 && b.j === 0) continue;
      if (b.i === 1 && b.j === -1) continue;
      const distC = Math.hypot(b.bx - CITY.x, b.bz - CITY.z);
      const inner = 1 - smoothstep(250, 1000, distC);
      const count = rnd() < 0.35 ? 1 : rnd() < 0.8 ? 2 : 3;
      const cells = count === 1 ? [[0, 0, 1, 1]] : count === 2 ? [[-0.25, 0, 0.5, 1], [0.25, 0, 0.5, 1]] : [[-0.25, -0.25, 0.5, 0.5], [0.25, -0.25, 0.5, 0.5], [0, 0.26, 0.96, 0.48]];
      for (const cell of cells) {
        if (rnd() < 0.12) continue;
        const cw = spacing * 0.72 * cell[2];
        const cd = spacing * 0.72 * cell[3];
        const w = cw * (0.66 + rnd() * 0.3);
        const d = cd * (0.66 + rnd() * 0.3);
        const cx = b.bx + cell[0] * spacing * 0.72 + (rnd() - 0.5) * 6;
        const cz = b.bz + cell[1] * spacing * 0.72 + (rnd() - 0.5) * 6;
        let h;
        if (distC < 320) h = 70 + rnd() * 150 * (0.5 + inner * 0.5);
        else if (distC < 620) h = 35 + rnd() * 90;
        else h = 13 + rnd() * 38;
        if (rnd() < 0.04) h = 150 + rnd() * 110;
        const variant = Math.floor(rnd() * 4);
        const ry = rnd() < 0.5 ? 0 : Math.PI / 2;
        lists[variant].push({ x: cx, z: cz, w, d, h, ry });
        this.addBuildingBox(cx, cz, w, d, h, CITY.y, 'city', ry);
        if (rnd() < 0.55) {
          roofList.push({ x: cx + (rnd() - 0.5) * w * 0.3, y: CITY.y + h, z: cz + (rnd() - 0.5) * d * 0.3, w: w * (0.18 + rnd() * 0.2), h: 1 + rnd() * 4, d: d * (0.18 + rnd() * 0.2) });
        }
        if (h > 60 && rnd() < 0.5) {
          antennaList.push({ x: cx, y: CITY.y + h, z: cz, h: 6 + rnd() * 22 });
        }
        // store billboards on some buildings
        if (h > 35 && rnd() < 0.06) {
          this.billboards.push({ x: cx, y: CITY.y + h * (0.55 + rnd() * 0.2), z: cz + d * 0.505, w: Math.min(18, w * 0.7), h: Math.min(9, h * 0.22), ry: 0 });
        }
      }
    }

    // instanced buildings
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    boxGeo.translate(0, 0.5, 0);
    this.buildingMeshes = [];
    for (let v = 0; v < 4; v++) {
      const arr = lists[v];
      if (!arr.length) continue;
      const im = new THREE.InstancedMesh(boxGeo, this.mat.building[v], arr.length);
      const m4 = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const p = new THREE.Vector3();
      const s = new THREE.Vector3();
      arr.forEach((b, i) => {
        p.set(b.x, CITY.y, b.z);
        q.setFromEuler(new THREE.Euler(0, b.ry, 0));
        s.set(b.w, b.h, b.d);
        m4.compose(p, q, s);
        im.setMatrixAt(i, m4);
      });
      im.castShadow = true;
      im.receiveShadow = true;
      im.computeBoundingSphere();
      this.scene.add(im);
      this.buildingMeshes.push(im);
    }
    // roofs
    if (roofList.length) {
      const geo = new THREE.BoxGeometry(1, 1, 1);
      geo.translate(0, 0.5, 0);
      const im = new THREE.InstancedMesh(geo, this.mat.darkMetal, roofList.length);
      const m4 = new THREE.Matrix4();
      const p = new THREE.Vector3();
      const s = new THREE.Vector3();
      const q = new THREE.Quaternion();
      roofList.forEach((r, i) => {
        p.set(r.x, r.y, r.z);
        s.set(r.w, r.h, r.d);
        m4.compose(p, q, s);
        im.setMatrixAt(i, m4);
      });
      im.castShadow = true;
      this.scene.add(im);
    }
    // antennas
    if (antennaList.length) {
      const geo = new THREE.CylinderGeometry(0.12, 0.2, 1, 5);
      geo.translate(0, 0.5, 0);
      const im = new THREE.InstancedMesh(geo, this.mat.darkMetal, antennaList.length);
      const m4 = new THREE.Matrix4();
      const p = new THREE.Vector3();
      const s = new THREE.Vector3();
      const q = new THREE.Quaternion();
      antennaList.forEach((a, i) => {
        p.set(a.x, a.y, a.z);
        s.set(1, a.h, 1);
        m4.compose(p, q, s);
        im.setMatrixAt(i, m4);
      });
      this.scene.add(im);
    }
    // billboards
    for (const b of this.billboards) {
      const mat = this.mat.billboard[Math.floor(rnd() * this.mat.billboard.length)];
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(b.w, b.h), mat);
      mesh.position.set(b.x, b.y, b.z);
      mesh.rotation.y = b.ry;
      mesh.castShadow = false;
      this.scene.add(mesh);
    }

    // Aurora Spire landmark at the park edge
    this._buildSpire(CITY.x + 255, CITY.z - 85);
    this._buildPark(CITY.x + 85, CITY.z + 85);
  }

  _buildSpire(x, z) {
    const group = new THREE.Group();
    group.position.set(x, CITY.y, z);
    const mats = [
      new THREE.MeshStandardMaterial({ color: 0x2b3947, metalness: 0.75, roughness: 0.22 }),
      new THREE.MeshStandardMaterial({ color: 0x8fa6b8, metalness: 0.9, roughness: 0.12 }),
    ];
    let y = 0;
    const tiers = [
      { r: 15, h: 150 },
      { r: 11, h: 42 },
      { r: 7, h: 26 },
    ];
    for (let i = 0; i < tiers.length; i++) {
      const t = tiers[i];
      const geo = new THREE.CylinderGeometry(t.r * 0.86, t.r, t.h, 8, 1);
      const mesh = new THREE.Mesh(geo, mats[i % 2]);
      mesh.position.y = y + t.h / 2;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      y += t.h;
    }
    const spireGeo = new THREE.ConeGeometry(2.2, 40, 6);
    const spire = new THREE.Mesh(spireGeo, mats[1]);
    spire.position.y = y + 20;
    group.add(spire);
    const lightGeo = new THREE.SphereGeometry(1.1, 8, 8);
    this.spireLightMat = new THREE.MeshBasicMaterial({ color: 0xff2a2a });
    const light = new THREE.Mesh(lightGeo, this.spireLightMat);
    light.position.y = y + 41;
    group.add(light);
    this.spireLight = light;
    // window bands
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0x0e1a24,
      emissive: 0x9fd0ff,
      emissiveIntensity: 0,
      metalness: 0.4,
      roughness: 0.2,
    });
    this.spireBandMat = bandMat;
    for (let i = 0; i < 12; i++) {
      const g = new THREE.CylinderGeometry(15.05, 15.05, 2.4, 8, 1, true);
      const m = new THREE.Mesh(g, bandMat);
      m.position.y = 12 + i * 12;
      group.add(m);
    }
    this.scene.add(group);
    this.spire = group;
    this.addBuildingBox(x, z, 30, 30, 220, CITY.y);
  }

  _buildPark(x, z) {
    const park = new THREE.Group();
    park.position.set(x, CITY.y + 0.09, z);
    const grassGeo = new THREE.CircleGeometry(58, 40);
    grassGeo.rotateX(-Math.PI / 2);
    const grassMat = new THREE.MeshStandardMaterial({ map: this.tex.grass, roughness: 0.95, color: 0x6c7c4c });
    const grass = new THREE.Mesh(grassGeo, grassMat);
    grass.receiveShadow = true;
    park.add(grass);
    // fountain
    const stone = new THREE.MeshStandardMaterial({ color: 0x9c9a92, roughness: 0.7, metalness: 0.1 });
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(11, 12, 1.1, 32), stone);
    basin.position.y = 0.5;
    basin.castShadow = true;
    basin.receiveShadow = true;
    park.add(basin);
    const water = new THREE.Mesh(new THREE.CircleGeometry(10.2, 32), new THREE.MeshPhysicalMaterial({ color: 0x2a6d7a, roughness: 0.06, metalness: 0.3, transparent: true, opacity: 0.9, envMapIntensity: 1.4 }));
    water.rotation.x = -Math.PI / 2;
    water.position.y = 1.08;
    park.add(water);
    const column = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.2, 5, 16), stone);
    column.position.y = 2.9;
    column.castShadow = true;
    park.add(column);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(4, 1, 1, 20), stone);
    bowl.position.y = 5.3;
    bowl.castShadow = true;
    park.add(bowl);
    // benches around
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x4a3826, roughness: 0.8 });
    const benchGeo = new THREE.BoxGeometry(2.4, 0.16, 0.7);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const b = new THREE.Mesh(benchGeo, benchMat);
      b.position.set(Math.cos(a) * 24, 0.55, Math.sin(a) * 24);
      b.rotation.y = -a + Math.PI / 2;
      b.castShadow = true;
      park.add(b);
    }
    this.scene.add(park);
    this.park = park;
    this.parkPos = { x, z };
    this.parkedSpots.push({ x: x - 80, z: z - 26, ry: 0, kind: 'sports' });
    this.parkedSpots.push({ x: x + 78, z: z + 30, ry: Math.PI, kind: 'suv' });
  }

  // --------------------------------------------------------------------- town
  _buildTown() {
    const rnd = mulberry32(777);
    const groundGeo = new THREE.CircleGeometry(TOWN.r * 1.15, 56);
    groundGeo.rotateX(-Math.PI / 2);
    const ground = new THREE.Mesh(groundGeo, this.mat.sidewalk);
    ground.position.set(TOWN.x, TOWN.y + 0.05, TOWN.z);
    ground.receiveShadow = true;
    this.scene.add(ground);

    const spacing = 100;
    const extent = 4;
    const walls = [];
    const roofs = [];
    for (let i = -extent; i < extent; i++) {
      for (let j = -extent; j < extent; j++) {
        const bx = TOWN.x + (i + 0.5) * spacing;
        const bz = TOWN.z + (j + 0.5) * spacing;
        if (Math.abs(i) <= 0 && Math.abs(j) <= 0) continue;
        const n = 1 + (rnd() < 0.45 ? 1 : 0);
        for (let k = 0; k < n; k++) {
          const ox = (rnd() - 0.5) * 26;
          const oz = (rnd() - 0.5) * 26;
          const w = 10 + rnd() * 9;
          const d = 8 + rnd() * 8;
          const h = 4 + rnd() * 5;
          const cx = bx + ox;
          const cz = bz + oz;
          if (Math.abs(cx - TOWN.x) < 55 && Math.abs(cz - TOWN.z) < 55) continue;
          const ry = rnd() < 0.5 ? 0 : Math.PI / 2;
          walls.push({ x: cx, z: cz, w, d, h, ry });
          roofs.push({ x: cx, z: cz, w: w * 1.14, d: d * 1.14, h: 2.4 + rnd() * 2.2, ry });
          this.addBuildingBox(cx, cz, w, d, h, TOWN.y, 'house', ry);
        }
      }
    }
    // main street shops (2 storey)
    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const cx = TOWN.x + i * 100;
      for (const side of [-1, 1]) {
        const cz = TOWN.z + side * 22;
        const w = 22, d = 13, h = 7 + rnd() * 3;
        walls.push({ x: cx, z: cz, w, d, h, ry: 0 });
        roofs.push({ x: cx, z: cz, w: w * 1.1, d: d * 1.1, h: 2.2, ry: 0 });
        this.addBuildingBox(cx, cz, w, d, h, TOWN.y, 'house');
      }
    }
    const wallGeo = new THREE.BoxGeometry(1, 1, 1);
    wallGeo.translate(0, 0.5, 0);
    const im = new THREE.InstancedMesh(wallGeo, this.mat.houseWall, walls.length);
    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    const q = new THREE.Quaternion();
    walls.forEach((b, i) => {
      p.set(b.x, TOWN.y, b.z);
      q.setFromEuler(new THREE.Euler(0, b.ry, 0));
      s.set(b.w, b.h, b.d);
      m4.compose(p, q, s);
      im.setMatrixAt(i, m4);
    });
    im.castShadow = true;
    im.receiveShadow = true;
    this.scene.add(im);
    const roofGeo = gableRoofGeometry(1, 1, 1);
    const rim = new THREE.InstancedMesh(roofGeo, this.mat.roof, roofs.length);
    roofs.forEach((b, i) => {
      p.set(b.x, TOWN.y + b.h, b.z);
      q.setFromEuler(new THREE.Euler(0, b.ry, 0));
      s.set(b.w, b.h, b.d);
      m4.compose(p, q, s);
      rim.setMatrixAt(i, m4);
    });
    rim.castShadow = true;
    this.scene.add(rim);
    // church
    const church = new THREE.Group();
    church.position.set(TOWN.x + 55, TOWN.y, TOWN.z - 55);
    const stone = new THREE.MeshStandardMaterial({ color: 0xb8b0a2, roughness: 0.85 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(20, 12, 30), stone);
    body.position.y = 6;
    body.castShadow = true;
    body.receiveShadow = true;
    church.add(body);
    const roof = new THREE.Mesh(gableRoofGeometry(23, 33, 8), this.mat.roof);
    roof.position.y = 12;
    roof.castShadow = true;
    church.add(roof);
    const tower = new THREE.Mesh(new THREE.BoxGeometry(9, 28, 9), stone);
    tower.position.set(0, 14, -19);
    tower.castShadow = true;
    church.add(tower);
    const crossMat = new THREE.MeshStandardMaterial({ color: 0x4a3f2a, metalness: 0.8, roughness: 0.3 });
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4, 0.4), crossMat);
    crossV.position.set(0, 30, -19);
    church.add(crossV);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.4, 0.4), crossMat);
    crossH.position.set(0, 30.6, -19);
    church.add(crossH);
    this.scene.add(church);
    this.addBuildingBox(TOWN.x + 55, TOWN.z - 55, 20, 30, 28, TOWN.y, 'house');
    this.townPos = { x: TOWN.x, z: TOWN.z };
  }

  // -------------------------------------------------------------------- lamps
  _buildLamps() {
    const rnd = mulberry32(4242);
    const spots = [];
    for (const road of this.roads) {
      if (road.ring) continue;
      const step = road.type === 'highway' ? 70 : 46;
      const pts = road.samples;
      let acc = 20;
      for (let i = 1; i < pts.length; i++) {
        const d = dist2D(pts[i].x, pts[i].z, pts[i - 1].x, pts[i - 1].z);
        acc += d;
        if (acc < step) continue;
        acc = 0;
        const p = pts[i];
        const pPrev = pts[i - 1];
        const pNext = pts[Math.min(pts.length - 1, i + 1)];
        let tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z;
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl; tz /= tl;
        const nx = -tz, nz = tx;
        const side = rnd() < 0.5 ? 1 : -1;
        const off = road.width / 2 + 2.2;
        const x = p.x + nx * off * side;
        const z = p.z + nz * off * side;
        if (this.cityWeight(x, z) > 0.2 || this.townWeight(x, z) > 0.2 || road.type === 'highway') {
          spots.push({ x, z, y: this.roadY(p.x, p.z, road.type), ry: Math.atan2(tx, tz) });
        }
      }
    }
    // limit for performance
    const max = this.quality.lampCount || 620;
    const chosen = spots.length > max ? spots.filter((_, i) => i % Math.ceil(spots.length / max) === 0) : spots;
    this.lamps = chosen;
    const poleGeo = new THREE.CylinderGeometry(0.11, 0.16, 7.2, 6);
    poleGeo.translate(0, 3.6, 0);
    const armGeo = new THREE.BoxGeometry(2.4, 0.12, 0.12);
    armGeo.translate(1.2, 7.05, 0);
    const headGeo = new THREE.BoxGeometry(0.9, 0.22, 0.42);
    headGeo.translate(2.2, 6.94, 0);
    const poles = new THREE.InstancedMesh(poleGeo, this.mat.lampPole, chosen.length);
    const arms = new THREE.InstancedMesh(armGeo, this.mat.lampPole, chosen.length);
    const heads = new THREE.InstancedMesh(headGeo, this.mat.lampBulb, chosen.length);
    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3(1, 1, 1);
    chosen.forEach((it, i) => {
      p.set(it.x, it.y, it.z);
      q.setFromEuler(new THREE.Euler(0, it.ry + Math.PI / 2, 0));
      m4.compose(p, q, s);
      poles.setMatrixAt(i, m4);
      arms.setMatrixAt(i, m4);
      heads.setMatrixAt(i, m4);
    });
    poles.castShadow = true;
    poles.receiveShadow = true;
    this.scene.add(poles, arms, heads);
    this.lampHeads = heads;
    // glow sprites at heads
    const glowMat = this.mat.glow.clone();
    glowMat.opacity = 0;
    this.lampGlowMat = glowMat;
    const glowGeo = new THREE.PlaneGeometry(6, 6);
    const glows = new THREE.InstancedMesh(glowGeo, glowMat, chosen.length);
    glows.frustumCulled = false;
    this.lampGlow = glows;
    const billboardMat = glowMat;
    billboardMat.depthWrite = false;
    this.lampGlowPositions = chosen.map((it) => {
      const c = Math.cos(it.ry + Math.PI / 2);
      const s2 = Math.sin(it.ry + Math.PI / 2);
      return { x: it.x + c * 2.2, y: it.y + 6.94, z: it.z - s2 * 2.2 };
    });
    this.scene.add(glows);
  }

  _buildLampLights() {
    const count = this.quality.lampLights || 6;
    for (let i = 0; i < count; i++) {
      const l = new THREE.PointLight(0xffb066, 0, 34, 2);
      l.castShadow = false;
      this.scene.add(l);
      this.lampLights.push(l);
    }
  }

  _buildCityProps() {
    // street trees + bins + benches, instanced
    const rnd = mulberry32(9182);
    const treeSpots = [];
    for (const road of this.roads) {
      if (road.type !== 'street' || !road.city) continue;
      const pts = road.samples;
      for (let i = 10; i < pts.length - 10; i += 6) {
        const p = pts[i];
        const pPrev = pts[i - 1];
        const pNext = pts[i + 1];
        let tx = pNext.x - pPrev.x, tz = pNext.z - pPrev.z;
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl; tz /= tl;
        const nx = -tz, nz = tx;
        for (const side of [-1, 1]) {
          if (rnd() < 0.55) continue;
          const x = p.x + nx * (road.width / 2 + 3.2) * side;
          const z = p.z + nz * (road.width / 2 + 3.2) * side;
          if (this.cityWeight(x, z) < 0.3) continue;
          treeSpots.push({ x, z, s: 0.55 + rnd() * 0.35, ry: rnd() * 6.28 });
        }
      }
    }
    const geoTrunk = new THREE.CylinderGeometry(0.14, 0.2, 3, 5);
    geoTrunk.translate(0, 1.5, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3a28, roughness: 0.9 });
    const imT = new THREE.InstancedMesh(geoTrunk, trunkMat, treeSpots.length);
    const leafGeo = mergeGeos([
      new THREE.IcosahedronGeometry(1.8, 1).translate(0, 4.2, 0),
      new THREE.IcosahedronGeometry(1.35, 1).translate(1.1, 4.9, 0.4),
      new THREE.IcosahedronGeometry(1.2, 1).translate(-1, 5.1, -0.5),
    ]);
    tintGeometry(leafGeo, 0x466b30);
    const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
    const imL = new THREE.InstancedMesh(leafGeo, leafMat, treeSpots.length);
    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    treeSpots.forEach((it, i) => {
      p.set(it.x, CITY.y + 0.1, it.z);
      q.setFromEuler(new THREE.Euler(0, it.ry, 0));
      s.set(it.s, it.s, it.s);
      m4.compose(p, q, s);
      imT.setMatrixAt(i, m4);
      imL.setMatrixAt(i, m4);
    });
    imT.castShadow = true;
    imL.castShadow = true;
    this.scene.add(imT, imL);

    // parked cars spots along city streets
    for (let i = 0; i < 10; i++) {
      const road = this.roads.filter((r) => r.city && r.type === 'street')[i % 22];
      if (!road) continue;
      const p = road.samples[Math.floor(road.samples.length * (0.2 + rnd() * 0.6))];
      const pPrev = road.samples[1];
      const tx = p.x - pPrev.x, tz = p.z - pPrev.z;
      const tl = Math.hypot(tx, tz) || 1;
      const nx = -tz / tl, nz = tx / tl;
      const x = p.x + nx * (road.width / 2 - 2.4);
      const z = p.z + nz * (road.width / 2 - 2.4);
      this.parkedSpots.push({ x, z, ry: Math.atan2(tx, tz), kind: rnd() < 0.4 ? 'sports' : rnd() < 0.5 ? 'suv' : 'sedan' });
    }
  }

  // ---------------------------------------------------------------- landmarks
  _buildLandmarks() {
    // radio tower on the mountain
    const towerX = -5480, towerZ = -5560;
    const baseY = this.height(towerX, towerZ);
    const g = new THREE.Group();
    g.position.set(towerX, baseY, towerZ);
    const mat = new THREE.MeshStandardMaterial({ color: 0x8a9096, metalness: 0.8, roughness: 0.35 });
    const towerH = 150;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.8, towerH, 5), mat);
      leg.position.set(Math.cos(a) * 6, towerH / 2, Math.sin(a) * 6);
      leg.rotation.z = Math.cos(a) * 0.035;
      leg.rotation.x = -Math.sin(a) * 0.035;
      g.add(leg);
    }
    for (let i = 1; i <= 8; i++) {
      const y = (i / 9) * towerH;
      const r = 6 * (1 - i / 11);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.15, 4, 8), mat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      g.add(ring);
    }
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.2, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2020 }));
    beacon.position.y = towerH + 2;
    g.add(beacon);
    this.radioBeacon = beacon;
    this.scene.add(g);

    // wind turbines
    const turbineMat = new THREE.MeshStandardMaterial({ color: 0xd8dde2, metalness: 0.4, roughness: 0.4 });
    const spots = [
      { x: -1600, z: 3600 }, { x: -1900, z: 4100 }, { x: -1300, z: 4300 },
      { x: 1200, z: 6000 }, { x: 800, z: 6400 }, { x: 1700, z: 6600 },
    ];
    for (const sp of spots) {
      const y = this.height(sp.x, sp.z);
      if (y < 20) continue;
      const t = new THREE.Group();
      t.position.set(sp.x, y, sp.z);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.2, 58, 8), turbineMat);
      tower.position.y = 29;
      tower.castShadow = true;
      t.add(tower);
      const nacelle = new THREE.Mesh(new THREE.BoxGeometry(3, 2.4, 7), turbineMat);
      nacelle.position.set(0, 58, 1.5);
      t.add(nacelle);
      const hub = new THREE.Group();
      hub.position.set(0, 58, 4.6);
      for (let i = 0; i < 3; i++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(1.4, 34, 0.35), turbineMat);
        blade.position.y = 16;
        blade.rotation.z = (i / 3) * Math.PI * 2;
        const holder = new THREE.Group();
        holder.add(blade);
        holder.rotation.z = (i / 3) * Math.PI * 2;
        hub.add(holder);
      }
      t.add(hub);
      t.userData.hub = hub;
      this.turbines.push(t);
      this.scene.add(t);
    }

    // lighthouse on lake shore
    const lh = new THREE.Group();
    const lx = 1550, lz = 2450;
    lh.position.set(lx, Math.max(this.height(lx, lz), WATER_LEVEL), lz);
    const white = new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.7 });
    const red = new THREE.MeshStandardMaterial({ color: 0xb03030, roughness: 0.7 });
    for (let i = 0; i < 6; i++) {
      const r = 3.2 - i * 0.32;
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.32, 6, 12), i % 2 ? red : white);
      cyl.position.y = 3 + i * 6;
      cyl.castShadow = true;
      lh.add(cyl);
    }
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.2, 2.6, 10), new THREE.MeshStandardMaterial({ color: 0x111820, emissive: 0xffd27a, emissiveIntensity: 2.5 }));
    lamp.position.y = 38;
    lh.add(lamp);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.6, 10), red);
    cap.position.y = 40.4;
    lh.add(cap);
    this.scene.add(lh);
    this.lighthouse = lh;
    this.lighthouseLight = new THREE.PointLight(0xffd27a, 0, 90, 2);
    this.lighthouseLight.position.set(lx, Math.max(this.height(lx, lz), WATER_LEVEL) + 38, lz);
    this.scene.add(this.lighthouseLight);
  }

  // ------------------------------------------------------------------- trees
  _buildTreeAssets() {
    const trunkColor = 0x4a3524;
    const pineTrunk = tintGeometry(new THREE.CylinderGeometry(0.22, 0.45, 8, 6).translate(0, 4, 0), trunkColor);
    const pineLeaf = tintGeometry(
      mergeGeos([
        new THREE.ConeGeometry(3.1, 6.2, 8).translate(0, 6.6, 0),
        new THREE.ConeGeometry(2.4, 5.2, 8).translate(0, 9.8, 0),
        new THREE.ConeGeometry(1.7, 4.4, 8).translate(0, 12.9, 0),
      ]),
      0x2d4b2a
    );
    const broadTrunk = tintGeometry(new THREE.CylinderGeometry(0.28, 0.55, 7, 6).translate(0, 3.5, 0), trunkColor);
    const broadLeaf = tintGeometry(
      mergeGeos([
        new THREE.IcosahedronGeometry(3.2, 0).translate(0, 8.6, 0),
        new THREE.IcosahedronGeometry(2.4, 0).translate(2.2, 7.6, 0.8),
        new THREE.IcosahedronGeometry(2.2, 0).translate(-2, 7.9, -0.7),
        new THREE.IcosahedronGeometry(2.0, 0).translate(0.3, 10.3, 1.3),
      ]),
      0x466b30
    );
    const cypressTrunk = tintGeometry(new THREE.CylinderGeometry(0.2, 0.4, 6, 5).translate(0, 3, 0), 0x3a3226);
    const cypressLeaf = tintGeometry(
      mergeGeos([
        new THREE.ConeGeometry(2.1, 10, 7).translate(0, 9, 0),
        new THREE.ConeGeometry(1.5, 7, 7).translate(0, 14, 0),
      ]),
      0x2f4429
    );
    const palmTrunk = tintGeometry(new THREE.CylinderGeometry(0.18, 0.34, 9, 5).translate(0, 4.5, 0), 0x6b543a);
    const fronds = [];
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const f = new THREE.ConeGeometry(0.8, 5.5, 4).translate(0, 2.75, 0);
      f.rotateZ(Math.PI / 2.2);
      f.rotateY(a);
      f.translate(0, 9, 0);
      fronds.push(f);
    }
    const palmLeaf = tintGeometry(mergeGeos(fronds), 0x3f6b30);

    this.treeGeo = {
      pine: { trunk: pineTrunk, leaf: pineLeaf, mat: this.mat.foliage },
      broad: { trunk: broadTrunk, leaf: broadLeaf, mat: this.mat.foliage },
      cypress: { trunk: cypressTrunk, leaf: cypressLeaf, mat: this.mat.foliage },
      palm: { trunk: palmTrunk, leaf: palmLeaf, mat: this.mat.foliage },
    };
    this.treeMeshes = {};
    for (const k of Object.keys(this.treeGeo)) {
      const g = this.treeGeo[k];
      const trunkMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 });
      const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
      const tm = new THREE.InstancedMesh(g.trunk, trunkMat, 3000);
      const lm = new THREE.InstancedMesh(g.leaf, leafMat, 3000);
      tm.count = 0;
      lm.count = 0;
      tm.castShadow = !!this.quality.treeShadows;
      lm.castShadow = !!this.quality.treeShadows;
      tm.frustumCulled = false;
      lm.frustumCulled = false;
      this.scene.add(tm, lm);
      this.treeMeshes[k] = { trunk: tm, leaf: lm };
    }
  }

  _buildRockAssets() {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    const pos = geo.attributes.position;
    const rnd = mulberry32(33);
    for (let i = 0; i < pos.count; i++) {
      const s = 0.75 + rnd() * 0.5;
      pos.setXYZ(i, pos.getX(i) * s, pos.getY(i) * s * 0.7, pos.getZ(i) * s);
    }
    geo.computeVertexNormals();
    tintGeometry(geo, 0x7b776d);
    this.rockMesh = new THREE.InstancedMesh(geo, this.mat.rockProp, 500);
    this.rockMesh.count = 0;
    this.rockMesh.castShadow = true;
    this.rockMesh.receiveShadow = true;
    this.rockMesh.frustumCulled = false;
    this.scene.add(this.rockMesh);
  }

  // ------------------------------------------------------- street-level shops
  _buildCityShops() {
    const rnd = mulberry32(60123);
    const entries = [];
    for (const b of this.buildings) {
      if (b.kind !== 'city' || b.w < 18 || b.d < 18) continue;
      if (b.y0 !== CITY.y) continue;
      if (rnd() > (this.quality.lowEnd ? 0.85 : 0.95)) continue;
      const sides = [
        { nx: 1, nz: 0, ry: Math.PI / 2 },
        { nx: -1, nz: 0, ry: -Math.PI / 2 },
        { nx: 0, nz: 1, ry: 0 },
        { nx: 0, nz: -1, ry: Math.PI },
      ];
      const shopChance = this.quality.lowEnd ? 0.8 : 0.92;
      for (const sideDef of sides) {
        const nx = sideDef.nx;
        const nz = sideDef.nz;
        const mx = b.x + nx * (b.w / 2 + 2.5);
        const mz = b.z + nz * (b.d / 2 + 2.5);
        const roadDist = this.distToRoad(mx, mz);
        if (roadDist > 60) continue;
        if (rnd() > shopChance) continue;
        const along = nx !== 0 ? (rnd() - 0.5) * b.d * 0.45 : (rnd() - 0.5) * b.w * 0.45;
        const px = nx !== 0 ? b.x + nx * (b.w / 2) : b.x + along;
        const pz = nz !== 0 ? b.z + nz * (b.d / 2) : b.z + along;
        entries.push({ px, pz, ry: sideDef.ry, y: b.y0, tex: Math.floor(rnd() * 4), lit: rnd() < 0.55, shade: rnd() });
      }
    }
    if (!entries.length) return;

    // awnings
    const awnMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0.05 });
    const awningGeo = new THREE.BoxGeometry(4.2, 0.16, 1.55);
    const awnings = new THREE.InstancedMesh(awningGeo, awnMat, entries.length);
    const shopMat = new THREE.MeshStandardMaterial({ color: 0x0d181d, roughness: 0.12, metalness: 0.55, envMapIntensity: 1.1, side: THREE.DoubleSide });
    const litMat = new THREE.MeshStandardMaterial({ color: 0x2a2115, emissive: 0xffc27a, emissiveIntensity: 0.06, roughness: 0.4, metalness: 0.1, side: THREE.DoubleSide });
    this.shopLitMats.push(litMat);
    const winGeo = new THREE.PlaneGeometry(4.0, 2.2);
    const darkWins = new THREE.InstancedMesh(winGeo, shopMat, entries.filter((e) => !e.lit).length || 1);
    const litWins = new THREE.InstancedMesh(winGeo, litMat, entries.filter((e) => e.lit).length || 1);
    darkWins.count = 0;
    litWins.count = 0;
    // sign batches (one instanced mesh per billboard texture)
    const signGeo = new THREE.PlaneGeometry(3.5, 0.9);
    const signMatrices = [[], [], [], []];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.MeshStandardMaterial({
        map: this.tex.billboards[i],
        emissiveMap: this.tex.billboards[i],
        emissive: 0xffffff,
        emissiveIntensity: 0.04,
        roughness: 0.55,
        metalness: 0.05,
        side: THREE.DoubleSide,
      });
      this.shopSignMats.push(m);
    }

    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const one = new THREE.Vector3(1, 1, 1);
    const colors = [0x7a2020, 0x1c3a2a, 0x262a34, 0x7c531c, 0x3a2340];
    let dCount = 0, lCount = 0;

    entries.forEach((e, i) => {
      const nx = e.ry === Math.PI / 2 ? 1 : e.ry === -Math.PI / 2 ? -1 : 0;
      const nz = e.ry === 0 ? 1 : e.ry === Math.PI ? -1 : 0;
      q.setFromEuler(new THREE.Euler(0, e.ry, 0));
      // awning, slightly proud of the wall
      pos.set(e.px + nx * 0.72, e.y + 3.25, e.pz + nz * 0.72);
      m4.compose(pos, q, one);
      awnings.setMatrixAt(i, m4);
      awnings.setColorAt(i, new THREE.Color(colors[Math.floor(e.shade * colors.length)]));
      // storefront glass
      pos.set(e.px + nx * 0.12, e.y + 1.5, e.pz + nz * 0.12);
      m4.compose(pos, q, one);
      if (e.lit) litWins.setMatrixAt(lCount++, m4);
      else darkWins.setMatrixAt(dCount++, m4);
      // sign
      pos.set(e.px + nx * 0.16, e.y + 4.1, e.pz + nz * 0.16);
      m4.compose(pos, q, one);
      signMatrices[e.tex].push(m4.clone());
    });
    awnings.castShadow = true;
    awnings.receiveShadow = true;
    awnings.instanceMatrix.needsUpdate = true;
    if (awnings.instanceColor) awnings.instanceColor.needsUpdate = true;
    darkWins.count = dCount;
    litWins.count = lCount;
    darkWins.instanceMatrix.needsUpdate = true;
    litWins.instanceMatrix.needsUpdate = true;
    this.scene.add(awnings, darkWins, litWins);
    signMatrices.forEach((list, i) => {
      if (!list.length) return;
      const mesh = new THREE.InstancedMesh(signGeo, this.shopSignMats[i], list.length);
      list.forEach((mm, k) => mesh.setMatrixAt(k, mm));
      mesh.instanceMatrix.needsUpdate = true;
      this.scene.add(mesh);
    });
  }

  _buildGlobalMarkers() {
    // grass tufts near the player
    const rnd = mulberry32(551);
    const bladeGeo = new THREE.BufferGeometry();
    const verts = [];
    const uvs = [];
    for (let b = 0; b < 5; b++) {
      const a = (b / 5) * Math.PI;
      const x = Math.cos(a) * 0.28;
      const z = Math.sin(a) * 0.28;
      const h = 0.45 + rnd() * 0.5;
      verts.push(-x, 0, -z, x, 0, z, x * 0.3, h, z * 0.3);
      uvs.push(0, 0, 1, 0, 0.5, 1);
    }
    bladeGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    bladeGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    bladeGeo.computeVertexNormals();
    const grassCanvas = document.createElement('canvas');
    grassCanvas.width = 64;
    grassCanvas.height = 64;
    const gc = grassCanvas.getContext('2d');
    gc.clearRect(0, 0, 64, 64);
    for (let i = 0; i < 26; i++) {
      const x = 8 + Math.random() * 48;
      const h = 24 + Math.random() * 38;
      gc.strokeStyle = `rgba(${60 + Math.random() * 50},${95 + Math.random() * 55},${40 + Math.random() * 30},0.95)`;
      gc.lineWidth = 1.4 + Math.random();
      gc.beginPath();
      gc.moveTo(x, 64);
      gc.quadraticCurveTo(x + (Math.random() - 0.5) * 14, 64 - h * 0.6, x + (Math.random() - 0.5) * 22, 64 - h);
      gc.stroke();
    }
    const gtex = new THREE.CanvasTexture(grassCanvas);
    gtex.colorSpace = THREE.SRGBColorSpace;
    const gmat = new THREE.MeshStandardMaterial({
      map: gtex,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 1,
      color: 0x9ab060,
    });
    this.grassMesh = new THREE.InstancedMesh(bladeGeo, gmat, 900);
    this.grassMesh.count = 0;
    this.grassMesh.frustumCulled = false;
    this.scene.add(this.grassMesh);
    this.lastGrassPos = new THREE.Vector3(1e9, 0, 0);
  }

  // ------------------------------------------------------------------ chunks
  _makeChunk(cx, cz, seg) {
    const size = CHUNK;
    const x0 = cx * size;
    const z0 = cz * size;
    const verts = (seg + 1) * (seg + 1);
    const pos = new Float32Array(verts * 3);
    const colors = new Float32Array(verts * 3);
    const idx = [];
    const col = new THREE.Color();
    for (let j = 0; j <= seg; j++) {
      for (let i = 0; i <= seg; i++) {
        const x = x0 + (i / seg) * size;
        const z = z0 + (j / seg) * size;
        const h = this.height(x, z);
        const k = j * (seg + 1) + i;
        pos[k * 3] = x;
        pos[k * 3 + 1] = h;
        pos[k * 3 + 2] = z;
        const e = 4;
        const nx = this.height(x - e, z) - this.height(x + e, z);
        const nz = this.height(x, z - e) - this.height(x, z + e);
        const slope = Math.hypot(nx, nz) / (2 * e);
        this.colorAt(x, z, h, slope, col);
        colors[k * 3] = col.r;
        colors[k * 3 + 1] = col.g;
        colors[k * 3 + 2] = col.b;
      }
    }
    for (let j = 0; j < seg; j++) {
      for (let i = 0; i < seg; i++) {
        const a = j * (seg + 1) + i;
        const b = a + 1;
        const c = a + seg + 1;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, this.mat.terrain);
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    this.scene.add(mesh);
    return mesh;
  }

  _makeChunkDecor(cx, cz) {
    const size = CHUNK;
    const x0 = cx * size;
    const z0 = cz * size;
    const rnd = mulberry32((cx * 73856093) ^ (cz * 19349663) ^ 0x9e3779b9);
    const trees = [];
    const rocks = [];
    const candidates = 120;
    for (let i = 0; i < candidates; i++) {
      const x = x0 + rnd() * size;
      const z = z0 + rnd() * size;
      const h = this.height(x, z);
      if (h < WATER_LEVEL + 1.4) continue;
      const cw = this.cityWeight(x, z);
      const tw = this.townWeight(x, z);
      if (cw > 0.08 || tw > 0.08) continue;
      if (this.distToRoad(x, z) < 4) continue;
      const moist = this.moisture(x, z);
      const slope = 1 - this.surfaceNormal(x, z).y;
      const snow = this.snowWeight(x, z, h, slope);
      const sw = this.swampWeight(x, z);
      let chance = 0;
      let type = 'broad';
      if (snow > 0.35) {
        chance = 0.5;
        type = 'pine';
      } else if (sw > 0.45 && h < 18) {
        chance = 0.55;
        type = 'cypress';
      } else if (h > 150 && slope < 0.55) {
        chance = 0.36;
        type = 'pine';
      } else if (moist > 0.5) {
        chance = 0.62;
        type = 'broad';
      } else if (moist > 0.38) {
        chance = 0.22;
        type = 'broad';
      } else {
        chance = 0.045;
        type = 'broad';
      }
      if (slope > 0.62) chance *= 0.2;
      if (rnd() > chance) continue;
      const s = 0.7 + rnd() * 0.8;
      trees.push({ x, z, y: h, s, ry: rnd() * Math.PI * 2, type });
    }
    for (let i = 0; i < 26; i++) {
      const x = x0 + rnd() * size;
      const z = z0 + rnd() * size;
      const h = this.height(x, z);
      if (h < WATER_LEVEL + 0.5) continue;
      if (this.cityWeight(x, z) > 0.1 || this.townWeight(x, z) > 0.1) continue;
      if (this.distToRoad(x, z) < 3) continue;
      const slope = 1 - this.surfaceNormal(x, z).y;
      if (slope < 0.18 && rnd() > 0.15) continue;
      rocks.push({ x, z, y: h - 0.2, s: 0.5 + rnd() * 2.2, ry: rnd() * 6.28 });
    }
    return { trees, rocks };
  }

  updateChunks(pos, immediate = false) {
    const cx = Math.floor(pos.x / CHUNK);
    const cz = Math.floor(pos.z / CHUNK);
    const needed = new Set();
    for (let dz = -VIEW_CHUNKS; dz <= VIEW_CHUNKS; dz++) {
      for (let dx = -VIEW_CHUNKS; dx <= VIEW_CHUNKS; dx++) {
        if (dx * dx + dz * dz > (VIEW_CHUNKS + 0.5) ** 2) continue;
        needed.add(`${cx + dx},${cz + dz}`);
      }
    }
    // remove far
    let removed = false;
    for (const [key, c] of this.chunks) {
      if (!needed.has(key)) {
        this.scene.remove(c.mesh);
        c.mesh.geometry.dispose();
        this.chunks.delete(key);
        removed = true;
      }
    }
    const missing = [];
    for (const key of needed) {
      if (!this.chunks.has(key)) missing.push(key);
    }
    missing.sort((a, b) => {
      const [ax, az] = a.split(',').map(Number);
      const [bx, bz] = b.split(',').map(Number);
      return (ax - cx) ** 2 + (az - cz) ** 2 - ((bx - cx) ** 2 + (bz - cz) ** 2);
    });
    const budget = immediate ? missing.length : (this.quality.lowEnd ? 1 : 2);
    for (let i = 0; i < Math.min(budget, missing.length); i++) {
      const key = missing[i];
      const [x, z] = key.split(',').map(Number);
      const d = Math.hypot(x - cx, z - cz);
      const seg = d <= 1 ? 32 : d <= 3 ? 20 : 12;
      const mesh = this._makeChunk(x, z, seg);
      const decor = this._makeChunkDecor(x, z);
      const chunk = { mesh, decor, key };
      this.chunks.set(key, chunk);
      if (decor.rocks.length) this.rockList.push(...decor.rocks.map((r) => ({ ...r, chunkKey: key })));
      removed = true;
    }
    if (missing.length || removed) this._instancesDirty = true;
    const now = performance.now();
    if (this._instancesDirty && (immediate || now - (this._lastRebuild || 0) > 500)) {
      this.rebuildInstances();
      this._lastRebuild = now;
      this._instancesDirty = false;
    }
    this.updateGrass(pos);
  }

  _collectTrees(chunk, cx, cz) {
    for (const t of chunk.decor.trees) {
      const near = Math.abs(Math.floor(t.x / CHUNK) - cx) <= TREE_RADIUS && Math.abs(Math.floor(t.z / CHUNK) - cz) <= TREE_RADIUS;
      if (!near) continue;
      if (this.treeSets[t.type]) this.treeSets[t.type].push(t);
    }
  }

  rebuildInstances() {
    // gather trees from chunks close to camera (all loaded tree chunks are fine)
    for (const k of Object.keys(this.treeSets)) this.treeSets[k].length = 0;
    this.rockList.length = 0;
    for (const c of this.chunks.values()) {
      for (const t of c.decor.trees) this.treeSets[t.type].push(t);
      for (const r of c.decor.rocks) this.rockList.push(r);
    }
    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const e = new THREE.Euler();
    for (const k of Object.keys(this.treeMeshes)) {
      const set = this.treeSets[k];
      const { trunk, leaf } = this.treeMeshes[k];
      const n = Math.min(set.length, 3000);
      trunk.count = n;
      leaf.count = n;
      for (let i = 0; i < n; i++) {
        const t = set[i];
        p.set(t.x, t.y - 0.25, t.z);
        e.set(0, t.ry, 0);
        q.setFromEuler(e);
        s.set(t.s, t.s, t.s);
        m4.compose(p, q, s);
        trunk.setMatrixAt(i, m4);
        leaf.setMatrixAt(i, m4);
      }
      trunk.instanceMatrix.needsUpdate = true;
      leaf.instanceMatrix.needsUpdate = true;
    }
    const rn = Math.min(this.rockList.length, 500);
    this.rockMesh.count = rn;
    for (let i = 0; i < rn; i++) {
      const r = this.rockList[i];
      p.set(r.x, r.y, r.z);
      e.set(0, r.ry, 0);
      q.setFromEuler(e);
      s.set(r.s, r.s, r.s);
      m4.compose(p, q, s);
      this.rockMesh.setMatrixAt(i, m4);
    }
    this.rockMesh.instanceMatrix.needsUpdate = true;
  }

  updateGrass(pos) {
    if (this.lastGrassPos.distanceToSquared(pos) < 900) return;
    this.lastGrassPos.copy(pos);
    const rnd = mulberry32(Math.floor(pos.x / 7) * 31 + Math.floor(pos.z / 7) * 17);
    const m4 = new THREE.Matrix4();
    const p = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    let n = 0;
    for (let i = 0; i < 1200 && n < 900; i++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * 75;
      const x = pos.x + Math.cos(a) * r;
      const z = pos.z + Math.sin(a) * r;
      const h = this.height(x, z);
      if (h < WATER_LEVEL + 0.6) continue;
      if (this.cityWeight(x, z) > 0.1 || this.townWeight(x, z) > 0.1) continue;
      if (this.distToRoad(x, z) < 2) continue;
      const slope = 1 - this.surfaceNormal(x, z).y;
      if (slope > 0.5) continue;
      const snow = this.snowWeight(x, z, h, slope);
      if (snow > 0.3) continue;
      p.set(x, h, z);
      q.setFromEuler(new THREE.Euler(0, rnd() * 6.28, 0));
      const sc = 0.7 + rnd() * 1.1;
      s.set(sc, sc * (0.7 + rnd() * 0.8), sc);
      m4.compose(p, q, s);
      this.grassMesh.setMatrixAt(n, m4);
      n++;
    }
    this.grassMesh.count = n;
    this.grassMesh.instanceMatrix.needsUpdate = true;
  }

  // ---------------------------------------------------------------- collision
  collide(x, z, r = 0.6) {
    const cell = 100;
    const cx = Math.floor(x / cell);
    const cz = Math.floor(z / cell);
    let px = 0, pz = 0;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const a = this.buildingGrid.get(`${cx + dx},${cz + dz}`);
        if (!a) continue;
        for (const b of a) {
          const nx = clamp(x, b.x - b.hw, b.x + b.hw);
          const nz = clamp(z, b.z - b.hd, b.z + b.hd);
          const ddx = x - nx;
          const ddz = z - nz;
          const d = Math.hypot(ddx, ddz);
          if (d < r) {
            if (d > 1e-4) {
              px += (ddx / d) * (r - d);
              pz += (ddz / d) * (r - d);
            } else {
              px += r;
            }
          }
        }
      }
    }
    return { x: px, z: pz, hit: px !== 0 || pz !== 0 };
  }

  isWater(x, z) {
    return this.height(x, z) < WATER_LEVEL - 0.1;
  }

  // ------------------------------------------------------------------ update
  update(dt, cameraPos, timeOfDay, night) {
    this.timeOfDay = timeOfDay;
    this.nightFactor = night;
    const t = performance.now() * 0.001;
    // water ripples
    this.mat.water.normalMap.offset.x = t * 0.006;
    this.mat.water.normalMap.offset.y = t * 0.003;
    this.mat.swampWater.normalMap.offset.x = t * 0.003;
    this.mat.swampWater.normalMap.offset.y = -t * 0.002;
    this.water.position.set(cameraPos.x, WATER_LEVEL, cameraPos.z);

    // lamps at night
    const nightOn = smoothstep(0.25, 0.65, night);
    this.mat.lampBulb.emissiveIntensity = 0.15 + nightOn * 5.0;
    this.lampGlowMat.opacity = nightOn * 0.85;
    this.lighthouseLight.intensity = nightOn * 60;
    for (const m of this.mat.building) m.emissiveIntensity = nightOn * 1.25;
    for (const m of this.shopSignMats) m.emissiveIntensity = 0.04 + nightOn * 1.1;
    for (const m of this.shopLitMats) m.emissiveIntensity = 0.06 + nightOn * 0.95;
    if (this.spireBandMat) this.spireBandMat.emissiveIntensity = nightOn * 2.2;
    for (const m of this.mat.billboard) m.emissiveIntensity = nightOn * 1.3;
    if (this.spireLightMat) {
      const blink = Math.sin(t * 3) > 0.4 ? 1 : 0.15;
      this.spireLightMat.color.setRGB(1 * blink, 0.12 * blink, 0.12 * blink);
    }
    if (this.radioBeacon) {
      const b = Math.sin(t * 2.4) > 0.55 ? 1 : 0.08;
      this.radioBeacon.material.color.setRGB(b, b * 0.08, b * 0.08);
    }
    // nearest lamps -> real point lights
    if (nightOn > 0.02 && this.lampLights.length) {
      const nearest = [];
      for (const l of this.lamps) {
        const d = (l.x - cameraPos.x) ** 2 + (l.z - cameraPos.z) ** 2;
        if (d < 120 * 120) nearest.push({ l, d });
      }
      nearest.sort((a, b) => a.d - b.d);
      for (let i = 0; i < this.lampLights.length; i++) {
        const light = this.lampLights[i];
        const it = nearest[i];
        if (it) {
          light.position.set(it.l.x, it.l.y + 6.8, it.l.z);
          light.intensity = nightOn * 85;
          light.distance = 38;
        } else light.intensity = 0;
      }
    } else {
      for (const l of this.lampLights) l.intensity = 0;
    }

    // glow sprites: face camera
    const glowPos = this.lampGlowPositions || [];
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const camQ = cameraPos ? new THREE.Quaternion().copy(this._camQuat || new THREE.Quaternion()) : new THREE.Quaternion();
    for (let i = 0; i < Math.min(glowPos.length, this.lampGlow.count); i++) {
      const p = glowPos[i];
      m4.compose(new THREE.Vector3(p.x, p.y, p.z), camQ, new THREE.Vector3(1, 1, 1));
      this.lampGlow.setMatrixAt(i, m4);
    }
    if (this.lampGlow) this.lampGlow.instanceMatrix.needsUpdate = true;

    // turbines spin
    for (const t2 of this.turbines) {
      if (t2.userData.hub) t2.userData.hub.rotation.z += dt * 0.45;
    }
    // update instanced tree distances? (frustum disabled, cheap)
  }

  setCameraQuat(q) {
    this._camQuat = q;
  }

  // ------------------------------------------------------------------- misc
  findParkedSpot() {
    return this.parkedSpots[0];
  }

  minimapData() {
    return {
      roads: this.roads,
      city: CITY,
      town: TOWN,
      water: WATER_LEVEL,
      size: WORLD_SIZE,
      buildings: this.buildings,
    };
  }
}
