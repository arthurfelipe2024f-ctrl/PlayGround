import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  clamp, lerp, smoothstep, mulberry32, rngRange, rngPick, TAU, DEG,
  makeCanvas, canvasTexture, formatTime,
} from '../core/utils.js';
import {
  makeRoadTexture, makeCrosswalkTexture, makeSidewalkTexture, makePlazaTexture,
  makeGrassTexture, makeSandTexture, makeRoofTexture, makeFacades, makeNeonTexture,
  makeBillboardTexture, makeShopSign, makeFrondTexture, makeCloudTexture, makeGlowTexture,
  makeLightPoolTexture, makeStarTexture, makeSeaNormalTexture,
} from './textures.js';

export const CITY = {
  step: 90,
  roadHalf: 9,
  min: -990,
  max: 900,
  cols: 22,            // road lines
  beachStart: 909,
  oceanStart: 1020,
  island1: { x: 1255, z: -40, r: 78 },
  island2: { x: 1430, z: 380, r: 52 },
  airport: { x: -560, z: 1210 },
  spawn: { x: 948, z: 40, heading: -Math.PI / 2 },
};

const DISTRICTS = {
  downtown: { name: 'CENTRO FINANCEIRO', color: '#2b3f57' },
  midtown: { name: 'MIDTOWN VICE', color: '#3a4a5c' },
  beach: { name: 'VICE BEACH', color: '#5d4a45' },
  deco: { name: 'OCEAN DRIVE', color: '#6b4b52' },
  favela: { name: 'MORRO DO SOL', color: '#5e4536' },
  port: { name: 'PORTO VICE', color: '#414850' },
  industrial: { name: 'ZONA INDUSTRIAL', color: '#43484a' },
  residential: { name: 'JARDIM TROPICAL', color: '#3f5040' },
  rural: { name: 'INTERIOR', color: '#435239' },
  airport: { name: 'AEROPORTO VICE', color: '#4a4d50' },
  swamp: { name: 'PÂNTANO VERDE', color: '#33452f' },
  island: { name: 'ILHAS TROPICAIS', color: '#3c5345' },
  park: { name: 'PARQUE VICE', color: '#36502f' },
  beachsand: { name: 'PRAIA', color: '#6b5e45' },
  ocean: { name: 'OCEANO ATLÂNTICO', color: '#1a3d5c' },
};

const NEON_WORDS = [
  ['HOTEL VICE', '#ff3d81', 'OCEAN DRIVE'], ['PRAIA', '#2ee6d6', 'BAR & GRILL'],
  ['CLUB NEON', '#ff3d81', 'MUSIC · DRINKS'], ['BAR DO ZÉ', '#ffb347', 'GELADA'],
  ['BANCO VICE', '#ffcf5c', 'SEU DINHEIRO'], ['24 HORAS', '#5ce88a', 'MERCADO'],
  ['MOTEL', '#ff3d81', 'POR HORA'], ['TACO LOCO', '#ffb347', 'MEXICANO'],
  ['SUSHI VICE', '#2ee6d6', 'FRESCO'], ['GÁS', '#ffcf5c', 'POSTO 24H'],
  ['FARMÁCIA', '#5ce88a', 'SAÚDE'], ['ADEGA', '#ff3d81', 'VINHOS'],
  ['BOATE SOL', '#ff3d81', 'OPEN LATE'], ['CASSINO', '#ffcf5c', 'FORTUNA'],
  ['PIZZA', '#ff9e4a', 'FORNO A LENHA'], ['AÇAÍ', '#5ce88a', 'TROPICAL'],
  ['CHURRASCO', '#ff3d81', 'RODÍZIO'], ['VICE SHORES', '#2ee6d6', 'A CIDADE'],
  ['ARMAS VICE', '#ffcf5c', 'LIBERDADE'], ['GARAGEM', '#2ee6d6', 'TUNING'],
  ['ACADEMIA', '#5ce88a', 'FORÇA'], ['HOSPITAL', '#ff4d5e', 'EMERGÊNCIA'],
  ['POLÍCIA', '#4aa8ff', 'DELEGACIA'], ['CASSINO SOL', '#ffcf5c', 'RODADAS'],
];

export class World {
  constructor(scene, quality = 'medium') {
    this.scene = scene;
    this.quality = quality;
    this.time = 15.2; // hours
    this.dayCount = 1;
    this.weather = 'clear';
    this.rain = 0;
    this.wind = 0.25;
    this.fogDensity = 0.0011;
    this.rng = mulberry32(20260716);
    this.colliders = [];
    this.colliderGrid = new Map();
    this.blocks = [];
    this.pois = [];
    this.neonSigns = [];
    this.lampPools = null;
    this.sunDir = new THREE.Vector3(0.6, 0.5, 0.3).normalize();
    this.sun = null;
    this.materials = {};
    this.routeLine = null;
    this._routeKey = '';
    this._buildTextures();
  }

  /* ================================================================ */
  /*  TEXTURES + MATERIALS                                            */
  /* ================================================================ */
  _buildTextures() {
    this.tex = {
      road: makeRoadTexture(),
      crosswalk: makeCrosswalkTexture(),
      sidewalk: makeSidewalkTexture(),
      plaza: makePlazaTexture(),
      grass: makeGrassTexture(),
      sand: makeSandTexture(),
      roof: makeRoofTexture(),
      frond: makeFrondTexture(),
      cloud: makeCloudTexture(),
      glow: makeGlowTexture(),
      lightPool: makeLightPoolTexture(),
      star: makeStarTexture(),
      seaNormal: makeSeaNormalTexture(),
      facades: makeFacades(),
    };
    this.tex.road.anisotropy = 8;
    this.tex.sidewalk.anisotropy = 8;
    this.tex.sand.repeat.set(1, 1);
    this.tex.grass.repeat.set(1, 1);

    this.facadeMats = this.tex.facades.map((f) => new THREE.MeshStandardMaterial({
      map: f.map, emissiveMap: f.emissive, emissive: new THREE.Color(0xffcf8a),
      emissiveIntensity: 0, roughness: 0.72, metalness: f.key === 'glass' ? 0.42 : 0.05,
    }));
    this.facadeIndex = {};
    this.tex.facades.forEach((f, i) => { this.facadeIndex[f.key] = i; });

    this.mat = {
      road: new THREE.MeshStandardMaterial({ map: this.tex.road, roughness: 0.9, metalness: 0.05 }),
      crosswalk: new THREE.MeshStandardMaterial({ map: this.tex.crosswalk, transparent: true, roughness: .9, depthWrite: false }),
      sidewalk: new THREE.MeshStandardMaterial({ map: this.tex.sidewalk, roughness: 0.92 }),
      plaza: new THREE.MeshStandardMaterial({ map: this.tex.plaza, roughness: 0.9 }),
      grass: new THREE.MeshStandardMaterial({ map: this.tex.grass, roughness: 1 }),
      sand: new THREE.MeshStandardMaterial({ map: this.tex.sand, roughness: 1 }),
      roof: new THREE.MeshStandardMaterial({ map: this.tex.roof, roughness: 0.95 }),
      white: new THREE.MeshStandardMaterial({ color: 0xe8e5dc, roughness: .8 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: .7 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: .35, metalness: .85 }),
      rust: new THREE.MeshStandardMaterial({ color: 0x8a5a3a, roughness: .9 }),
      glass: new THREE.MeshStandardMaterial({ color: 0x8fd3e8, roughness: .1, metalness: .9, transparent: true, opacity: .55 }),
      lamp: new THREE.MeshStandardMaterial({ color: 0x33363c, roughness: .6, metalness: .4 }),
      lampGlow: new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffd68a, emissiveIntensity: 1.4, roughness: .4 }),
      trunk: new THREE.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 1 }),
      frond: new THREE.MeshStandardMaterial({ map: this.tex.frond, transparent: true, alphaTest: .35, side: THREE.DoubleSide, roughness: .9, emissive: 0x16300f, emissiveIntensity: .5 }),
      containerA: new THREE.MeshStandardMaterial({ color: 0xb03a3a, roughness: .8 }),
      containerB: new THREE.MeshStandardMaterial({ color: 0x2f6f8f, roughness: .8 }),
      containerC: new THREE.MeshStandardMaterial({ color: 0x3f7a4a, roughness: .8 }),
      shopGlass: new THREE.MeshStandardMaterial({ color: 0x101820, emissive: 0xffbe70, emissiveIntensity: .55, roughness: .25, metalness: .4 }),
      awning: new THREE.MeshStandardMaterial({ color: 0x8e2f4a, roughness: .9 }),
    };
  }

  /* ================================================================ */
  /*  BUILD                                                           */
  /* ================================================================ */
  async build(onProgress = () => {}) {
    const steps = [
      ['Preparando o céu…', () => this._buildSky()],
      ['Criando o oceano…', () => this._buildWater()],
      ['Terraplanagem…', () => this._buildGround()],
      ['Traçando rodovias…', () => this._buildRoads()],
      ['Erguendo a metrópole…', () => this._buildCity()],
      ['Plantando palmeiras…', () => this._buildNature()],
      ['Iluminando as ruas…', () => this._buildStreetProps()],
      ['Instalando neon…', () => this._buildSigns()],
      ['Construindo o porto…', () => this._buildPort()],
      ['Pavimentando o aeroporto…', () => this._buildAirport()],
      ['Criando as ilhas…', () => this._buildIslands()],
      ['Finalizando detalhes…', () => this._buildExtras()],
    ];
    for (let i = 0; i < steps.length; i++) {
      const [label, fn] = steps[i];
      onProgress(i / steps.length, label);
      await new Promise((r) => requestAnimationFrame(() => r()));
      fn();
    }
    this._buildMinimapCanvas();
    this._buildRoadGraph();
    this.update(0.016, { camera: null, playerPos: new THREE.Vector3(CITY.spawn.x, 0, CITY.spawn.z) });
    onProgress(1, 'Pronto');
  }

  _addStatic(geo, material, { shadow = true, receive = true } = {}) {
    if (!geo) return null;
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = shadow; mesh.receiveShadow = receive;
    this.scene.add(mesh);
    return mesh;
  }

  _mergeAdd(geoms, material, opts) {
    if (!geoms.length) return null;
    const g = mergeGeometries(geoms, false);
    geoms.forEach((x) => x.dispose());
    return this._addStatic(g, material, opts);
  }

  /* ================================================================ */
  /*  SKY                                                             */
  /* ================================================================ */
  _buildSky() {
    this.skyUniforms = {
      uTop: { value: new THREE.Color(0x2a7ad6) },
      uHorizon: { value: new THREE.Color(0xffd9a8) },
      uBottom: { value: new THREE.Color(0x1a2436) },
      uSunDir: { value: this.sunDir },
      uSunColor: { value: new THREE.Color(0xffd9a0) },
      uSunGlow: { value: 1 },
      uNight: { value: 0 },
    };
    const skyGeo = new THREE.SphereGeometry(3600, 32, 20);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: this.skyUniforms,
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        varying vec3 vDir;
        uniform vec3 uTop, uHorizon, uBottom, uSunColor, uSunDir;
        uniform float uSunGlow, uNight;
        void main(){
          float h = clamp(vDir.y, -0.2, 1.0);
          vec3 col = mix(uHorizon, uTop, pow(clamp(h,0.0,1.0), 0.55));
          col = mix(uBottom, col, smoothstep(-0.12, 0.02, h));
          float sd = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sd, 240.0) * 3.2;
          col += uSunColor * pow(sd, 12.0) * 0.18 * uSunGlow;
          // stars
          vec3 sp = floor(vDir * 380.0);
          float st = fract(sin(dot(sp, vec3(12.9898,78.233,45.164))) * 43758.5453);
          float star = smoothstep(0.9975, 1.0, st) * uNight * smoothstep(0.02, 0.3, h);
          col += vec3(0.9,0.95,1.0) * star * 1.6;
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.sky = new THREE.Mesh(skyGeo, skyMat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -100;
    this.scene.add(this.sky);

    // cloud dome
    const cloudGeo = new THREE.SphereGeometry(3000, 32, 20, 0, TAU, 0, Math.PI * 0.52);
    const cloudMat = new THREE.MeshBasicMaterial({
      map: this.tex.cloud, transparent: true, opacity: .55, side: THREE.BackSide,
      depthWrite: false, fog: false, color: 0xffffff,
    });
    this.clouds = new THREE.Mesh(cloudGeo, cloudMat);
    this.clouds.renderOrder = -90;
    this.clouds.frustumCulled = false;
    this.scene.add(this.clouds);

    // sun + moon sprites
    const sunMat = new THREE.SpriteMaterial({ map: this.tex.glow, color: 0xffe0a8, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.sunSprite = new THREE.Sprite(sunMat);
    this.sunSprite.scale.set(420, 420, 1);
    this.sunSprite.renderOrder = -80;
    this.scene.add(this.sunSprite);

    const moonMat = new THREE.SpriteMaterial({ map: this.tex.glow, color: 0xdfe8ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.moonSprite = new THREE.Sprite(moonMat);
    this.moonSprite.scale.set(180, 180, 1);
    this.moonSprite.renderOrder = -80;
    this.scene.add(this.moonSprite);

    // lights
    this.hemi = new THREE.HemisphereLight(0xbcd8ff, 0x4a4038, 1.05);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffe2b0, 2.4);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(this.quality === 'high' ? 4096 : this.quality === 'low' ? 1024 : 2048, this.quality === 'high' ? 4096 : this.quality === 'low' ? 1024 : 2048);
    const sc = this.sun.shadow.camera;
    sc.near = 1; sc.far = 420; sc.left = -120; sc.right = 120; sc.top = 120; sc.bottom = -120;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);

    this.moon = new THREE.DirectionalLight(0x8fa8ff, 0.0);
    this.scene.add(this.moon);

    this.scene.fog = new THREE.FogExp2(0xffd9a8, this.fogDensity);
    this.scene.background = new THREE.Color(0x0a1020);
  }

  _updateSky(dt, playerPos) {
    const t = this.time;
    const theta = Math.PI * ((t - 6) / 12);
    const elev = Math.sin(theta);
    const sunDir = new THREE.Vector3(Math.cos(theta), elev, -0.28 * Math.cos(theta * 2)).normalize();
    this.sunDir.copy(sunDir);
    this.skyUniforms.uSunDir.value.copy(sunDir);

    const day = clamp(elev * 1.6 + 0.12, 0, 1);
    const dusk = clamp(1 - Math.abs(elev) * 3.2, 0, 1);
    const night = clamp(-elev * 2.2, 0, 1);
    this.skyUniforms.uNight.value = night;

    const topDay = new THREE.Color(0x2a78d0), topDusk = new THREE.Color(0x3a2a6a), topNight = new THREE.Color(0x050a1a);
    const horDay = new THREE.Color(0xbfe3ff), horDusk = new THREE.Color(0xff7d55), horNight = new THREE.Color(0x101a33);
    const top = topNight.clone().lerp(topDusk, clamp(dusk + day * .4, 0, 1)).lerp(topDay, day * .85);
    const hor = horNight.clone().lerp(horDusk, clamp(dusk * 1.2, 0, 1)).lerp(horDay, day * .75);
    this.skyUniforms.uTop.value.copy(top);
    this.skyUniforms.uHorizon.value.copy(hor);
    this.skyUniforms.uBottom.value.copy(night > .5 ? new THREE.Color(0x080c16) : hor.clone().multiplyScalar(.5));
    this.skyUniforms.uSunColor.value.setHex(elev > 0 ? 0xffd9a0 : 0x9fb8ff);
    this.skyUniforms.uSunGlow.value = clamp(1 - Math.abs(elev) * 2, .1, 1);

    this.sun.position.copy(sunDir).multiplyScalar(180);
    if (playerPos) { this.sun.position.add(playerPos); this.sun.target.position.copy(playerPos); }
    this.sun.intensity = Math.max(0, elev) * 2.9 + (dusk * .35) * (elev > -0.05 ? 1 : 0);
    this.sun.color.setHSL(0.09 + dusk * .03, 0.55 - day * .2, 0.62 + day * .12);
    this.sun.castShadow = this.quality !== 'low' && elev > -0.02;

    this.moon.position.copy(sunDir).multiplyScalar(-200).add(playerPos || new THREE.Vector3());
    this.moon.intensity = night * .38;

    this.hemi.intensity = .18 + day * .95 + dusk * .12;
    this.hemi.color.copy(new THREE.Color(0xbfd8ff).lerp(new THREE.Color(0xffb27a), dusk * .7));
    this.hemi.groundColor.setHex(night > .5 ? 0x3a2a28 : 0x4a4038);
    this.hemi.color.multiplyScalar(1 + night * .25);

    // sprites
    this.sunSprite.position.copy(sunDir).multiplyScalar(2400).add(playerPos || new THREE.Vector3());
    this.sunSprite.material.opacity = clamp(elev * 3 + .4, 0, 1) * (this.weather === 'storm' ? .35 : 1);
    this.sunSprite.material.color.setHex(elev > .2 ? 0xfff2c8 : 0xff9a4a);
    this.moonSprite.position.copy(sunDir).multiplyScalar(-2300).add(playerPos || new THREE.Vector3());
    this.moonSprite.material.opacity = night * .9;

    // fog + background follow horizon
    const fogColor = hor.clone().lerp(new THREE.Color(0x6a7280), this.rain * .35);
    this.scene.fog.color.copy(fogColor);
    this.scene.fog.density = this.fogDensity * (1 + this.rain * 1.3 + (this.weather === 'fog' ? 2.2 : 0));
    this.scene.background.copy(top);
    this.clouds.material.color.copy(new THREE.Color(0xffffff).lerp(hor, .25)).multiplyScalar(.4 + day * .8);
    this.clouds.material.opacity = .28 + day * .38 - night * .12;
    this.clouds.rotation.y += dt * 0.0035;
    this.clouds.position.copy(playerPos || new THREE.Vector3());

    // neon windows at night
    const lit = clamp(1 - day * 1.4, 0, 1);
    for (const m of this.facadeMats) m.emissiveIntensity = lit * 1.15;
    this.litFactor = lit;

    // light pools visibility
    if (this.lampPoolMat) this.lampPoolMat.opacity = lit * .9;
    if (this.lampGlowMat) this.lampGlowMat.emissiveIntensity = .4 + lit * 2.2;
  }

  /* ================================================================ */
  /*  WATER                                                           */
  /* ================================================================ */
  _buildWater() {
    const geo = new THREE.PlaneGeometry(5200, 5200, 190, 190);
    geo.rotateX(-Math.PI / 2);
    this.waterUniforms = {
      uTime: { value: 0 },
      uSunDir: { value: this.sunDir },
      uSunColor: { value: new THREE.Color(0xffe6b8) },
      uDeep: { value: new THREE.Color(0x073a52) },
      uShallow: { value: new THREE.Color(0x1f9e9e) },
      uFoam: { value: new THREE.Color(0xeafcff) },
      uFog: { value: new THREE.Color(0xbfe3ff) },
      uFogDensity: { value: this.fogDensity },
      uShore: { value: CITY.oceanStart },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms,
      fog: false,
      vertexShader: `
        uniform float uTime;
        varying vec3 vWorld; varying vec3 vNormal; varying float vWave;
        void main(){
          vec3 p = position;
          float w1 = sin(p.x*0.028 + uTime*1.15)*0.55;
          float w2 = sin(p.z*0.043 - uTime*0.85)*0.42;
          float w3 = sin((p.x+p.z)*0.09 + uTime*1.8)*0.12;
          p.y += w1 + w2 + w3;
          vWave = w1 + w2;
          vec3 n = normalize(vec3(
            -0.028*0.55*cos(p.x*0.028+uTime*1.15) - 0.09*0.12*cos((p.x+p.z)*0.09+uTime*1.8),
            1.0,
            -0.043*0.42*cos(p.z*0.043-uTime*0.85) - 0.09*0.12*cos((p.x+p.z)*0.09+uTime*1.8)
          ));
          vNormal = n;
          vec4 wp = modelMatrix * vec4(p,1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: `
        uniform float uTime, uFogDensity, uShore;
        uniform vec3 uSunDir, uSunColor, uDeep, uShallow, uFoam, uFog;
        varying vec3 vWorld; varying vec3 vNormal; varying float vWave;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
        }
        void main(){
          // the ocean plane sits under the whole map; never let it swamp the land
          if (vWorld.x < uShore + 2.0) discard;
          vec3 viewDir = normalize(cameraPosition - vWorld);
          vec3 n = normalize(vNormal);
          float fres = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);
          vec3 col = mix(uDeep, uShallow, clamp(fres*0.85 + 0.18, 0.0, 1.0));
          // sun reflection
          vec3 h = normalize(normalize(uSunDir) + viewDir);
          float spec = pow(max(dot(n, h), 0.0), 180.0);
          col += uSunColor * spec * 2.2;
          float sparkle = pow(max(dot(n, h), 0.0), 40.0) * 0.18;
          col += uSunColor * sparkle;
          // shoreline foam
          float shoreDist = vWorld.x - uShore;
          float band = smoothstep(52.0, 2.0, shoreDist) * step(-8.0, shoreDist);
          float n1 = noise(vWorld.xz * 0.10 + vec2(uTime*0.5, 0.0));
          float n2 = noise(vWorld.xz * 0.24 - vec2(0.0, uTime*0.8));
          float foam = band * smoothstep(0.45, 0.85, n1*0.65 + n2*0.5 + sin(vWorld.x*0.3 + uTime*2.0)*0.18);
          col = mix(col, uFoam, foam * 0.85);
          // wave crests
          col += vec3(0.05,0.10,0.10) * smoothstep(0.6, 1.0, vWave);
          // distance fog
          float d = length(cameraPosition - vWorld);
          float fogF = 1.0 - exp(-uFogDensity*uFogDensity*d*d*1.4);
          col = mix(col, uFog, clamp(fogF, 0.0, 0.92));
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.water = new THREE.Mesh(geo, mat);
    this.water.position.y = -0.42;
    this.water.receiveShadow = false;
    this.water.renderOrder = 2;
    this.scene.add(this.water);
  }

  /* ================================================================ */
  /*  GROUND                                                          */
  /* ================================================================ */
  _buildGround() {
    const landGeo = new THREE.PlaneGeometry(3000, 3400, 1, 1);
    landGeo.rotateX(-Math.PI / 2);
    const landGrassTex = this.tex.grass.clone();
    landGrassTex.repeat.set(120, 136);
    landGrassTex.needsUpdate = true;
    const landMat = this.mat.grass.clone();
    landMat.map = landGrassTex;
    const land = new THREE.Mesh(landGeo, landMat);
    land.position.set(-500, 0, 0);
    land.receiveShadow = true;
    this.scene.add(land);

    // beach sand strip
    const sandGeo = new THREE.PlaneGeometry(130, 2400, 1, 1);
    sandGeo.rotateX(-Math.PI / 2);
    const beachSandTex = this.tex.sand.clone();
    beachSandTex.repeat.set(9, 160);
    beachSandTex.needsUpdate = true;
    const beachSandMat = this.mat.sand.clone();
    beachSandMat.map = beachSandTex;
    const sand = new THREE.Mesh(sandGeo, beachSandMat);
    sand.position.set(CITY.beachStart + 55, 0.08, 0);
    sand.receiveShadow = true;
    this.scene.add(sand);

    // wet sand near water
    const wetGeo = new THREE.PlaneGeometry(26, 2400);
    wetGeo.rotateX(-Math.PI / 2);
    const wetMat = new THREE.MeshStandardMaterial({ color: 0x8a7654, roughness: .55, metalness: .15 });
    const wet = new THREE.Mesh(wetGeo, wetMat);
    wet.position.set(CITY.oceanStart - 6, 0.09, 0);
    this.scene.add(wet);

    // city base asphalt-ish under roads (hides grass seams)
    const cityBaseGeo = new THREE.PlaneGeometry(1960, 1960);
    cityBaseGeo.rotateX(-Math.PI / 2);
    const cityBaseMat = new THREE.MeshStandardMaterial({ color: 0x54524c, roughness: .95 });
    const cityBase = new THREE.Mesh(cityBaseGeo, cityBaseMat);
    cityBase.position.set(-45, 0.03, -45);
    cityBase.receiveShadow = true;
    this.scene.add(cityBase);

    // islands get sandy discs in _buildIslands
  }

  /* ================================================================ */
  /*  ROADS                                                           */
  /* ================================================================ */
  _buildRoads() {
    const geoms = [];
    const lines = [];
    for (let i = 0; i < CITY.cols; i++) lines.push(CITY.min + i * CITY.step);
    this.roadLines = lines;
    const span = lines[lines.length - 1] - lines[0] + 18;
    for (const v of lines) {
      // road along Z at x=v
      const g1 = new THREE.PlaneGeometry(18, span, 1, 1);
      g1.rotateX(-Math.PI / 2);
      g1.translate(v, 0.12, (lines[0] + lines[lines.length - 1]) / 2);
      const uv = g1.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) * (span / 18));
      geoms.push(g1);
      // road along X at z=v
      const g2 = new THREE.PlaneGeometry(18, span, 1, 1);
      g2.rotateX(-Math.PI / 2);
      g2.rotateY(Math.PI / 2);
      g2.translate((lines[0] + lines[lines.length - 1]) / 2, 0.12, v);
      const uv2 = g2.attributes.uv;
      for (let k = 0; k < uv2.count; k++) uv2.setY(k, uv2.getY(k) * (span / 18));
      geoms.push(g2);
    }
    this._mergeAdd(geoms, this.mat.road, { shadow: false, receive: true });

    // crosswalks at every 3rd intersection
    const cw = [];
    for (let i = 0; i < lines.length; i++) {
      for (let j = 0; j < lines.length; j++) {
        if ((i + j) % 3 !== 0) continue;
        const x = lines[i], z = lines[j];
        for (const side of [-1, 1]) {
          const g = new THREE.PlaneGeometry(18, 6);
          g.rotateX(-Math.PI / 2);
          g.translate(x + side * 11, 0.14, z);
          cw.push(g);
          const g2 = new THREE.PlaneGeometry(18, 6);
          g2.rotateX(-Math.PI / 2);
          g2.rotateY(Math.PI / 2);
          g2.translate(x, 0.14, z + side * 11);
          cw.push(g2);
        }
      }
    }
    this._mergeAdd(cw, this.mat.crosswalk, { shadow: false, receive: false });
    this.roadSegments = [];
    for (const v of lines) {
      this.roadSegments.push({ x1: v, z1: lines[0], x2: v, z2: lines[lines.length - 1], w: 18 });
      this.roadSegments.push({ x1: lines[0], z1: v, x2: lines[lines.length - 1], z2: v, w: 18 });
    }
  }

  /* ================================================================ */
  /*  CITY BLOCKS + BUILDINGS                                         */
  /* ================================================================ */
  _buildCity() {
    this._definePOIs();
    const facadeGeos = this.tex.facades.map(() => []);
    const roofGeos = [];
    const plazaGeos = [];
    const parkGeos = [];
    const shopGeos = [];
    const poolGeos = [];
    const courtGeos = [];
    const rng = this.rng;

    const lines = this.roadLines;
    const blockSize = CITY.step - 18;

    for (let i = 0; i < CITY.cols - 1; i++) {
      for (let j = 0; j < CITY.cols - 1; j++) {
        const cx = lines[i] + CITY.step / 2;
        const cz = lines[j] + CITY.step / 2;
        const half = blockSize / 2;
        const block = { i, j, x: cx, z: cz, minX: cx - half, maxX: cx + half, minZ: cz - half, maxZ: cz + half, district: this._districtFor(cx, cz) };
        this.blocks.push(block);

        const poi = this.pois.find((p) => p.block && p.block[0] === i && p.block[1] === j);
        if (poi) {
          this._buildPOIBuilding(poi, block, facadeGeos, roofGeos, shopGeos);
          this._slab(block, plazaGeos, 'plaza');
          continue;
        }

        if (this._isPark(i, j)) {
          this._slab(block, parkGeos, 'grass');
          block.park = true;
          continue;
        }

        const district = block.district;
        if (district === 'port' || district === 'airport') { this._slab(block, plazaGeos, 'plaza'); continue; }

        // favela: no sidewalk slab, packed buildings
        if (district === 'favela') {
          this._slab(block, plazaGeos, 'sidewalk');
          const n = 4 + Math.floor(rng() * 4);
          for (let k = 0; k < n; k++) {
            const w = rngRange(rng, 9, 16), d = rngRange(rng, 9, 15), h = rngRange(rng, 5, 17);
            const x = cx + rngRange(rng, -half + w / 2 + 1, half - w / 2 - 1);
            const z = cz + rngRange(rng, -half + d / 2 + 1, half - d / 2 - 1);
            this._makeBuilding(x, z, w, d, h, rngPick(rng, ['favela', 'favela', 'coral', 'concrete']), facadeGeos, roofGeos, { roofProps: rng() < .35 });
          }
          continue;
        }

        this._slab(block, plazaGeos, 'sidewalk');

        if (district === 'downtown' || district === 'midtown') {
          const n = district === 'downtown' ? (rng() < .35 ? 1 : rng() < .6 ? 2 : 3) : 2 + Math.floor(rng() * 2);
          const positions = this._subdivide(block, n, rng);
          for (const p of positions) {
            const isGlass = rng() < .6;
            const w = rngRange(rng, 15, Math.min(30, p.w - 2));
            const d = rngRange(rng, 15, Math.min(30, p.d - 2));
            const tall = district === 'downtown' ? rngRange(rng, 45, 175) : rngRange(rng, 24, 70);
            const style = isGlass ? 'glass' : rngPick(rng, ['concrete', 'white', 'deco', 'glass']);
            this._makeTower(p.x, p.z, w, d, tall, style, facadeGeos, roofGeos, shopGeos, rng);
          }
        } else if (district === 'deco' || district === 'beach') {
          const n = 2;
          const positions = this._subdivide(block, n, rng);
          for (const p of positions) {
            const w = rngRange(rng, 18, Math.min(34, p.w - 2));
            const d = rngRange(rng, 15, Math.min(26, p.d - 2));
            const h = rngRange(rng, 14, 42);
            const style = rngPick(rng, ['deco', 'white', 'pink', 'coral']);
            this._makeBuilding(p.x, p.z, w, d, h, style, facadeGeos, roofGeos, { shop: true, roofProps: true, shopGeos });
          }
        } else if (district === 'industrial') {
          const w = rngRange(rng, 34, 62), d = rngRange(rng, 28, 54), h = rngRange(rng, 9, 18);
          this._makeBuilding(cx, cz, w, d, h, 'industrial', facadeGeos, roofGeos, { shop: rng() < .4, shopGeos });
        } else if (district === 'rural') {
          if (rng() < .55) {
            const w = rngRange(rng, 9, 14), d = rngRange(rng, 9, 13), h = rngRange(rng, 4, 7);
            const x = cx + rngRange(rng, -half + 16, half - 16), z = cz + rngRange(rng, -half + 16, half - 16);
            this._makeBuilding(x, z, w, d, h, rngPick(rng, ['white', 'coral', 'deco']), facadeGeos, roofGeos, { roofProps: true });
          }
        } else {
          // residential
          const n = rng() < .5 ? 3 : 4;
          const positions = this._subdivide(block, n, rng);
          for (const p of positions) {
            if (rng() < .12) { this._makePool(p.x, p.z, p.w * .6, p.d * .6, poolGeos); continue; }
            const w = rngRange(rng, 9, Math.min(15, p.w - 2));
            const d = rngRange(rng, 9, Math.min(14, p.d - 2));
            const h = rngRange(rng, 4, 10);
            const style = rngPick(rng, ['white', 'coral', 'deco', 'pink']);
            this._makeBuilding(p.x, p.z, w, d, h, style, facadeGeos, roofGeos, { roofProps: rng() < .5 });
          }
        }
      }
    }

    this.facadeMeshes = [];
    facadeGeos.forEach((geos, idx) => {
      if (!geos.length) return;
      const mesh = this._mergeAdd(geos, this.facadeMats[idx], { shadow: true, receive: true });
      if (mesh) this.facadeMeshes.push(mesh);
    });
    this._mergeAdd(roofGeos, this.mat.roof, { shadow: true, receive: true });
    this._mergeAdd(plazaGeos, this.mat.sidewalk, { shadow: false, receive: true });
    this._mergeAdd(parkGeos, this.mat.grass, { shadow: false, receive: true });
    this._mergeAdd(shopGeos, this.mat.shopGlass, { shadow: false, receive: true });
    if (poolGeos.length) {
      const waterMat = new THREE.MeshStandardMaterial({ color: 0x2aa7c8, roughness: .1, metalness: .5, transparent: true, opacity: .85 });
      this._mergeAdd(poolGeos, waterMat, { shadow: false, receive: true });
    }
  }

  _subdivide(block, n, rng) {
    const out = [];
    if (n <= 1) return [{ x: block.x + rngRange(rng, -8, 8), z: block.z + rngRange(rng, -8, 8), w: 56, d: 56 }];
    if (n === 2) {
      const horiz = rng() < .5;
      for (let k = 0; k < 2; k++) {
        out.push({
          x: block.x + (horiz ? (k ? 18 : -18) : rngRange(rng, -8, 8)),
          z: block.z + (horiz ? rngRange(rng, -8, 8) : (k ? 18 : -18)),
          w: horiz ? 34 : 60, d: horiz ? 60 : 34,
        });
      }
      return out;
    }
    for (let k = 0; k < n; k++) {
      const qx = k % 2 ? 17 : -17, qz = k < 2 ? -17 : 17;
      out.push({ x: block.x + qx + rngRange(rng, -4, 4), z: block.z + qz + rngRange(rng, -4, 4), w: 30, d: 30 });
    }
    return out;
  }

  _slab(block, list, kind) {
    const size = CITY.step - 18;
    const g = new THREE.PlaneGeometry(size, size);
    g.rotateX(-Math.PI / 2);
    g.translate(block.x, 0.1, block.z);
    const uv = g.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * (size / 18), uv.getY(k) * (size / 18));
    list.push(g);
  }

  _makeBuilding(x, z, w, d, h, styleKey, facadeGeos, roofGeos, opts = {}) {
    const idx = this.facadeIndex[styleKey] ?? 3;
    this._addWalls(x, z, w, d, h, 0.1, idx, facadeGeos[idx]);
    this._addRoof(x, z, w, d, 0.1 + h, roofGeos);
    this._collide(x, z, w, d, h);
    if (opts.shop) this._addShopfront(x, z, w, d, opts.shopGeos);
    if (opts.roofProps) this._addRoofProps(x, z, w, d, h);
  }

  _makeTower(x, z, w, d, h, styleKey, facadeGeos, roofGeos, shopGeos, rng) {
    const idx = this.facadeIndex[styleKey] ?? 0;
    const walls = facadeGeos[idx];
    const twoTier = h > 70 && rng() < .7;
    if (twoTier) {
      const lowerH = h * rngRange(rng, .35, .55);
      this._addWalls(x, z, w, d, lowerH, 0.1, idx, walls);
      this._addRoof(x, z, w, d, 0.1 + lowerH, roofGeos);
      const w2 = w * rngRange(rng, .55, .8), d2 = d * rngRange(rng, .55, .8);
      this._addWalls(x, z, w2, d2, h - lowerH, 0.1 + lowerH, idx, walls);
      this._addRoof(x, z, w2, d2, 0.1 + h, roofGeos);
      this._collide(x, z, w, d, h);
      this._addRoofProps(x, z, w2, d2, h);
    } else {
      this._addWalls(x, z, w, d, h, 0.1, idx, walls);
      this._addRoof(x, z, w, d, 0.1 + h, roofGeos);
      this._collide(x, z, w, d, h);
      this._addRoofProps(x, z, w, d, h);
    }
    this._addShopfront(x, z, w, d, shopGeos);
  }

  _addWalls(x, z, w, d, h, y0, idx, list) {
    const TILE_W = 9, TILE_H = 7.2;
    const faces = [
      { width: w, rotY: 0, px: 0, pz: d / 2 },
      { width: w, rotY: Math.PI, px: 0, pz: -d / 2 },
      { width: d, rotY: Math.PI / 2, px: w / 2, pz: 0 },
      { width: d, rotY: -Math.PI / 2, px: -w / 2, pz: 0 },
    ];
    for (const f of faces) {
      const g = new THREE.PlaneGeometry(f.width, h, 1, 1);
      const uv = g.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * (f.width / TILE_W), uv.getY(k) * (h / TILE_H));
      g.rotateY(f.rotY);
      g.translate(x + f.px, y0 + h / 2, z + f.pz);
      list.push(g);
    }
  }

  _addRoof(x, z, w, d, y, list) {
    const g = new THREE.PlaneGeometry(w, d);
    g.rotateX(-Math.PI / 2);
    const uv = g.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * (w / 7), uv.getY(k) * (d / 7));
    g.translate(x, y, z);
    list.push(g);
  }

  _addShopfront(x, z, w, d, list) {
    if (!list) return;
    const y0 = 0.1;
    for (const f of [
      { width: w, rotY: 0, px: 0, pz: d / 2 + .06 },
      { width: w, rotY: Math.PI, px: 0, pz: -d / 2 - .06 },
      { width: d, rotY: Math.PI / 2, px: w / 2 + .06, pz: 0 },
      { width: d, rotY: -Math.PI / 2, px: -w / 2 - .06, pz: 0 },
    ]) {
      const g = new THREE.PlaneGeometry(f.width, 3.6);
      g.rotateY(f.rotY);
      g.translate(x + f.px, y0 + 1.8, z + f.pz);
      list.push(g);
    }
  }

  _addRoofProps(x, z, w, d, h) {
    if (!this.roofPropGeos) { this.roofPropGeos = { tanks: [], ac: [], antennas: [] }; }
    const rng = this.rng;
    if (w > 12 && d > 12) {
      const n = 1 + Math.floor(rng() * 3);
      for (let i = 0; i < n; i++) {
        const g = new THREE.BoxGeometry(1.4, 1, 1.4);
        g.translate(x + rngRange(rng, -w / 3, w / 3), h + 0.6, z + rngRange(rng, -d / 3, d / 3));
        this.roofPropGeos.ac.push(g);
      }
      if (rng() < .45) {
        const g = new THREE.CylinderGeometry(1.2, 1.2, 2.4, 8);
        g.translate(x + rngRange(rng, -w / 3, w / 3), h + 1.3, z + rngRange(rng, -d / 3, d / 3));
        this.roofPropGeos.tanks.push(g);
      }
      if (rng() < .4) {
        const g = new THREE.CylinderGeometry(0.08, 0.12, rngRange(rng, 3, 8), 4);
        g.translate(x + rngRange(rng, -w / 3, w / 3), h + 3, z + rngRange(rng, -d / 3, d / 3));
        this.roofPropGeos.antennas.push(g);
      }
    }
  }

  _makePool(x, z, w, d, list) {
    const g = new THREE.PlaneGeometry(w, d);
    g.rotateX(-Math.PI / 2);
    g.translate(x, 0.16, z);
    list.push(g);
    // pool deck
    const deck = new THREE.PlaneGeometry(w + 5, d + 5);
    deck.rotateX(-Math.PI / 2);
    deck.translate(x, 0.12, z);
    // use sidewalk material later — just add to plaza? skipped for simplicity
  }

  _collide(x, z, w, d, h) {
    const box = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, h, x, z };
    this.colliders.push(box);
    const gx0 = Math.floor(box.minX / 40), gx1 = Math.floor(box.maxX / 40);
    const gz0 = Math.floor(box.minZ / 40), gz1 = Math.floor(box.maxZ / 40);
    for (let gx = gx0; gx <= gx1; gx++) for (let gz = gz0; gz <= gz1; gz++) {
      const key = gx + ',' + gz;
      if (!this.colliderGrid.has(key)) this.colliderGrid.set(key, []);
      this.colliderGrid.get(key).push(box);
    }
  }

  collidersNear(x, z, r = 6) {
    const out = [];
    const gx0 = Math.floor((x - r) / 40), gx1 = Math.floor((x + r) / 40);
    const gz0 = Math.floor((z - r) / 40), gz1 = Math.floor((z + r) / 40);
    for (let gx = gx0; gx <= gx1; gx++) for (let gz = gz0; gz <= gz1; gz++) {
      const arr = this.colliderGrid.get(gx + ',' + gz);
      if (arr) for (const b of arr) if (!out.includes(b)) out.push(b);
    }
    return out;
  }

  _districtFor(x, z) {
    if (x > 1000) return 'ocean';
    if (x > 900) return 'beachsand';
    if (x > 700) return 'deco';
    if (x < -1000) return 'rural';
    if (x > 300 && z > 380) return 'favela';
    if (x < -650 && z > 400) return 'airport';
    if (x > 200 && z < -560) return 'industrial';
    if (x < -250 && z < -560) return 'port';
    if (x > -420 && x < 260 && z > -420 && z < 260) return 'downtown';
    if (x > -600 && x < 400 && z > -600 && z < 400) return 'midtown';
    if (x < -1000) return 'rural';
    if (x < -600 && z > 300) return 'rural';
    return 'residential';
  }

  _isPark(i, j) {
    return (i === 5 && j === 15) || (i === 8 && j === 16) || (i === 15 && j === 4) || (i === 3 && j === 6) || (i === 12 && j === 18);
  }

  /* ================================================================ */
  /*  POINTS OF INTEREST                                              */
  /* ================================================================ */
  _definePOIs() {
    const defs = [
      { id: 'safehouse', name: 'Apartamento na Praia', type: 'apartment', icon: '🏠', block: [20, 10], interior: 'apartment', color: '#5ce88a', desc: 'Seu apartamento. Durma, salve e troque de roupa.' },
      { id: 'club', name: 'Club Neon', type: 'club', icon: '🎧', block: [20, 8], interior: 'club', color: '#ff3d81', desc: 'A balada mais quente de Vice Beach.' },
      { id: 'restaurant', name: 'Cuban Corner', type: 'restaurant', icon: '🍔', block: [20, 11], interior: 'restaurant', color: '#ffb347', desc: 'Comida cubana e café forte.' },
      { id: 'hotel', name: 'Hotel Vice', type: 'hotel', icon: '🏨', block: [20, 12], interior: 'hotel', color: '#2ee6d6', desc: 'Check-in, descanso e vista para o mar.' },
      { id: 'bar', name: 'Bar do Zé', type: 'bar', icon: '🍺', block: [20, 13], interior: 'bar', color: '#ffcf5c', desc: 'Cerveja gelada e conversa fiada.' },
      { id: 'clothes', name: 'Praia Moda', type: 'clothes', icon: '👕', block: [19, 9], interior: 'clothes', color: '#ff3d81', desc: 'Roupas, cortes e tatuagens.' },
      { id: 'gunshop', name: 'Armas Vice', type: 'gunshop', icon: '🔫', block: [7, 11], interior: 'gunshop', color: '#ff4d5e', desc: 'Armamento discreto, sem perguntas.' },
      { id: 'bank', name: 'Banco Vice', type: 'bank', icon: '🏦', block: [11, 8], interior: 'bank', color: '#ffcf5c', desc: 'Depósitos, saques e cofres.' },
      { id: 'police', name: 'Delegacia Vice', type: 'police', icon: '🚓', block: [9, 6], interior: null, color: '#4aa8ff', desc: 'Melhor não entrar com estrelas.' },
      { id: 'hospital', name: 'Hospital Vice', type: 'hospital', icon: '🏥', block: [10, 13], interior: 'hospital', color: '#ff4d5e', desc: 'Cura ferimentos por um preço.' },
      { id: 'supermarket', name: 'Mercado Tropical', type: 'market', icon: '🛒', block: [5, 11], interior: 'market', color: '#5ce88a', desc: 'Comida, bebida e itens de viagem.' },
      { id: 'casino', name: 'Cassino Sol', type: 'casino', icon: '🎰', block: [14, 10], interior: 'casino', color: '#ffcf5c', desc: 'Tente a sorte no blackjack.' },
      { id: 'garage', name: 'Garagem Vice', type: 'garage', icon: '🔧', block: [14, 12], interior: 'garage', color: '#2ee6d6', desc: 'Pintura, neon e melhorias.' },
      { id: 'gym', name: 'Academia Ferro', type: 'gym', icon: '💪', block: [6, 13], interior: 'gym', color: '#5ce88a', desc: 'Treine para aumentar sua vida.' },
      { id: 'dealer', name: 'Vice Motors', type: 'dealer', icon: '🚗', block: [16, 7], interior: 'dealer', color: '#ffb347', desc: 'Carros novos e usados.' },
      { id: 'mansion', name: 'Mansão Del Sol', type: 'mansion', icon: '🏰', block: [2, 16], interior: null, color: '#ff3d81', desc: 'O último encontro.' },
      { id: 'basketball', name: 'Quadra do Parque', type: 'activity', icon: '🏀', block: [5, 15], interior: null, color: '#ff9e4a', desc: 'Basquete de rua.' },
      { id: 'pier', name: 'Píer de Pesca', type: 'activity', icon: '🎣', pos: [1006, 460], interior: null, color: '#2ee6d6', desc: 'Pesque e venda o que pegar.' },
      { id: 'race', name: 'Corrida da Praia', type: 'activity', icon: '🏁', pos: [938, -420], interior: null, color: '#ffcf5c', desc: 'Corrida de rua contra o relógio.' },
      { id: 'helipad', name: 'Heliponto Vice', type: 'activity', icon: '🚁', pos: [940, -760], interior: null, color: '#4aa8ff', desc: 'Pegue um helicóptero.' },
      { id: 'island', name: 'Ilha Coral', type: 'island', icon: '🏝️', pos: [1255, -40], interior: null, color: '#5ce88a', desc: 'Paraíso particular. Vá de barco.' },
      { id: 'airport', name: 'Aeroporto Vice', type: 'airport', icon: '✈️', pos: [-560, 1210], interior: null, color: '#4aa8ff', desc: 'Pista, hangares e voos.' },
    ];
    const lines = this.roadLines;
    for (const d of defs) {
      const p = { ...d, position: new THREE.Vector3() };
      if (d.block) {
        const [i, j] = d.block;
        const cx = lines[i] + CITY.step / 2;
        const cz = lines[j] + CITY.step / 2;
        p.position.set(cx, 0, cz);
        p.blockCenter = { x: cx, z: cz };
        const half = (CITY.step - 18) / 2;
        // door faces the nearest road: beachfront faces west, else nearest
        let dir = 'w';
        if (i < 19) {
          const dists = { w: cx - (cx - half), e: (cx + half) - cx, n: cz - (cz - half), s: (cz + half) - cz };
          // choose toward city center for variety
          if (cz > 0) dir = 'n'; else dir = 's';
          if (i < 8) dir = 'e';
        }
        const off = half + 2;
        if (dir === 'w') p.door = { x: cx - 24, z: cz, heading: -Math.PI / 2 };
        else if (dir === 'e') p.door = { x: cx + 24, z: cz, heading: Math.PI / 2 };
        else if (dir === 'n') p.door = { x: cx, z: cz - 24, heading: Math.PI };
        else p.door = { x: cx, z: cz + 24, heading: 0 };
        p.facing = dir;
      } else {
        p.position.set(d.pos[0], 0, d.pos[1]);
        p.door = { x: d.pos[0], z: d.pos[1], heading: 0 };
      }
      this.pois.push(p);
    }
  }

  _buildPOIBuilding(poi, block, facadeGeos, roofGeos, shopGeos) {
    if (['activity', 'island', 'airport', 'mansion', 'police'].includes(poi.type)) {
      if (poi.type === 'police') {
        this._makeBuilding(block.x, block.z, 40, 32, 14, 'concrete', facadeGeos, roofGeos, { shop: true, shopGeos, roofProps: true });
        this._addSign(poi, block, 'DELEGACIA', '#4aa8ff');
      }
      if (poi.type === 'mansion') {
        this._makeBuilding(block.x, block.z, 38, 30, 12, 'white', facadeGeos, roofGeos, { roofProps: true });
        this._makeBuilding(block.x - 18, block.z + 18, 12, 12, 5, 'white', facadeGeos, roofGeos, {});
        this._addSign(poi, block, 'MANSÃO DEL SOL', '#ff3d81');
      }
      return;
    }
    const styleMap = {
      apartment: 'white', club: 'pink', restaurant: 'coral', hotel: 'deco', bar: 'coral',
      clothes: 'pink', gunshop: 'concrete', bank: 'glass', hospital: 'white', market: 'white',
      casino: 'deco', garage: 'industrial', gym: 'concrete', dealer: 'glass',
    };
    const hMap = {
      apartment: 18, club: 12, restaurant: 8, hotel: 28, bar: 9, clothes: 8, gunshop: 8,
      bank: 34, hospital: 22, market: 9, casino: 16, garage: 10, gym: 10, dealer: 11,
    };
    const h = hMap[poi.type] ?? 10;
    const style = styleMap[poi.type] ?? 'white';
    this._makeBuilding(block.x, block.z, 42, 34, h, style, facadeGeos, roofGeos, { shop: true, shopGeos, roofProps: true });
    this._addSign(poi, block, poi.name.toUpperCase(), poi.color, true);
  }

  _addSign(poi, block, text, color, neon = false) {
    const dir = poi.facing || 'w';
    const map = neon ? makeNeonTexture(text.replace('APARTAMENTO NA PRAIA', 'APARTAMENTO'), color, poi.type.toUpperCase()) : makeShopSign(text, '#0c0f18', color, poi.type.toUpperCase());
    const mat = new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, toneMapped: false });
    const w = 12, h = 3.7;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    const y = 7.5;
    const off = 21.4;
    if (dir === 'w') { mesh.position.set(block.x - off, y, block.z); mesh.rotation.y = -Math.PI / 2; }
    else if (dir === 'e') { mesh.position.set(block.x + off, y, block.z); mesh.rotation.y = Math.PI / 2; }
    else if (dir === 'n') { mesh.position.set(block.x, y, block.z - off); mesh.rotation.y = Math.PI; }
    else { mesh.position.set(block.x, y, block.z + off); mesh.rotation.y = 0; }
    this.scene.add(mesh);
    this.neonSigns.push({ mesh, mat, base: 1 });
  }

  /* ================================================================ */
  /*  NATURE                                                          */
  /* ================================================================ */
  _buildNature() {
    const rng = this.rng;
    const palms = [];
    const pushPalm = (x, z, s = 1, rot = rng() * TAU) => {
      if (x < -1400 || x > 1500) return;
      // keep the player spawn clear so the camera is never stuck under a palm
      if (Math.hypot(x - CITY.spawn.x, z - CITY.spawn.z) < 14) return;
      palms.push({ x, z, s, rot });
    };
    // beach palms
    for (let z = -1050; z < 1050; z += rngRange(rng, 20, 34)) pushPalm(CITY.beachStart + rngRange(rng, 12, 55), z, rngRange(rng, .85, 1.3));
    // avenues
    for (let i = 0; i < this.roadLines.length; i += 2) {
      const v = this.roadLines[i];
      for (let z = -1000; z < 1000; z += 45) {
        if (rng() < .35) pushPalm(v + (rng() > .5 ? 12 : -12), z + rngRange(rng, -6, 6), rngRange(rng, .8, 1.15));
        if (rng() < .35) pushPalm(z + rngRange(rng, -6, 6), v + (rng() > .5 ? 12 : -12), rngRange(rng, .8, 1.15));
      }
    }
    // parks
    for (const b of this.blocks) {
      if (!b.park) continue;
      for (let k = 0; k < 26; k++) pushPalm(b.x + rngRange(rng, -30, 30), b.z + rngRange(rng, -30, 30), rngRange(rng, .8, 1.35));
    }
    // islands
    for (const isl of [CITY.island1, CITY.island2]) {
      for (let k = 0; k < 18; k++) {
        const a = rng() * TAU, r = Math.sqrt(rng()) * isl.r * .8;
        pushPalm(isl.x + Math.cos(a) * r, isl.z + Math.sin(a) * r, rngRange(rng, .9, 1.4));
      }
    }
    // rural clusters
    for (let k = 0; k < 260; k++) pushPalm(rngRange(rng, -1450, -1000), rngRange(rng, -1100, 1100), rngRange(rng, .9, 1.5));

    this.palms = palms;
    const trunkGeos = [];
    const frondGeos = [];
    for (const p of palms) {
      const h = 7.5 * p.s;
      let px = 0, py = 0, lean = rngRange(rng, -.12, .12);
      for (let s = 0; s < 3; s++) {
        const g = new THREE.CylinderGeometry(0.18 * p.s * (1 - s * .12), 0.24 * p.s * (1 - s * .08), h / 3, 6, 1);
        g.rotateZ(lean); g.translate(p.x + px, py + h / 6, p.z);
        trunkGeos.push(g);
        py += (h / 3) * Math.cos(lean);
        px += (h / 3) * Math.sin(-lean);
        lean += rngRange(rng, -.05, .05);
      }
      for (let f = 0; f < 7; f++) {
        const a = (f / 7) * TAU + p.rot;
        const frond = new THREE.PlaneGeometry(7 * p.s, 3.4 * p.s);
        frond.rotateX(-Math.PI / 2 + 0.18);
        frond.rotateZ(-0.32 - rngRange(rng, 0, .15));
        frond.rotateY(a);
        frond.translate(p.x + px, py - 0.2, p.z);
        frondGeos.push(frond);
      }
    }
    this.palmTrunks = this._mergeAdd(trunkGeos, this.mat.trunk, { shadow: true, receive: true });
    this.palmFronds = this._mergeAdd(frondGeos, this.mat.frond, { shadow: true, receive: false });
    if (this.palmFronds) this.palmFronds.castShadow = false;

    // swamp trees / bushes (instanced cones)
    const bushGeo = new THREE.ConeGeometry(2.4, 6, 5);
    const bushMat = new THREE.MeshStandardMaterial({ color: 0x2c4a2a, roughness: 1 });
    const bushCount = 220;
    const bushes = new THREE.InstancedMesh(bushGeo, bushMat, bushCount);
    const dummy = new THREE.Object3D();
    for (let k = 0; k < bushCount; k++) {
      const x = rngRange(rng, -1550, -950), z = rngRange(rng, -1400, 1400);
      dummy.position.set(x, 3, z);
      dummy.scale.setScalar(rngRange(rng, .7, 1.6));
      dummy.rotation.y = rng() * TAU;
      dummy.updateMatrix();
      bushes.setMatrixAt(k, dummy.matrix);
    }
    bushes.castShadow = true; bushes.receiveShadow = true;
    this.scene.add(bushes);
  }

  /* ================================================================ */
  /*  STREET PROPS                                                    */
  /* ================================================================ */
  _buildStreetProps() {
    const rng = this.rng;
    const lampGeos = [];
    const lampGlowGeos = [];
    const poolMat = new THREE.MeshBasicMaterial({ map: this.tex.lightPool, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    this.lampPoolMat = poolMat;
    const poolGeos = [];
    const benchGeos = [];
    const binGeos = [];
    const hydrantGeos = [];
    const trafficGeos = [];
    const lines = this.roadLines;
    for (const v of lines) {
      for (let s = -980; s <= 890; s += 60) {
        for (const side of [-1, 1]) {
          if (rng() < .35) continue;
          const x = v + side * 12.2, z = s;
          // skip if inside a building
          if (this._pointBlocked(x, z)) continue;
          lampGeos.push(...this._lampGeos(x, z));
          if (rng() < .6) poolGeos.push(this._poolGeo(x, z));
          const x2 = s, z2 = v + side * 12.2;
          if (!this._pointBlocked(x2, z2) && rng() < .5) {
            lampGeos.push(...this._lampGeos(x2, z2));
            if (rng() < .5) poolGeos.push(this._poolGeo(x2, z2));
          }
        }
      }
    }
    this._mergeAdd(lampGeos, this.mat.lamp, { shadow: true, receive: false });
    const glowMat = new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffcf7a, emissiveIntensity: 1.6 });
    this.lampGlowMat = glowMat;
    const glowGeos2 = [];
    for (const p of this.lampPositions || []) { /* handled below */ }
    // build glow heads separately
    const headGeos = [];
    for (const v of lines) {
      for (let s = -980; s <= 890; s += 60) {
        for (const side of [-1, 1]) {
          const x = v + side * 12.2, z = s;
          if (this._pointBlocked(x, z)) continue;
          const g = new THREE.BoxGeometry(1.2, .25, .5);
          g.translate(x + side * .8, 7.1, z);
          headGeos.push(g);
        }
      }
    }
    this._mergeAdd(headGeos, glowMat, { shadow: false, receive: false });
    this.lampPoolMesh = this._mergeAdd(poolGeos, poolMat, { shadow: false, receive: false });
    if (this.lampPoolMesh) this.lampPoolMesh.renderOrder = 5;

    // benches, bins, hydrants, traffic lights
    for (const b of this.blocks) {
      if (b.park) continue;
      const n = 2 + Math.floor(rng() * 3);
      for (let k = 0; k < n; k++) {
        const edge = Math.floor(rng() * 4);
        const along = rngRange(rng, -28, 28);
        let x = b.x, z = b.z;
        if (edge === 0) { x = b.x + along; z = b.minZ + 3; }
        else if (edge === 1) { x = b.x + along; z = b.maxZ - 3; }
        else if (edge === 2) { x = b.minX + 3; z = b.z + along; }
        else { x = b.maxX - 3; z = b.z + along; }
        if (this._pointBlocked(x, z)) continue;
        if (rng() < .5) {
          const g = new THREE.BoxGeometry(2.2, .45, .7);
          g.translate(x, .5, z);
          benchGeos.push(g);
          const g2 = new THREE.BoxGeometry(.15, .5, .7); g2.translate(x - .8, .25, z); benchGeos.push(g2);
          const g3 = new THREE.BoxGeometry(.15, .5, .7); g3.translate(x + .8, .25, z); benchGeos.push(g3);
        } else if (rng() < .5) {
          const g = new THREE.CylinderGeometry(.4, .32, 1, 8); g.translate(x, .6, z); binGeos.push(g);
        } else {
          const g = new THREE.CylinderGeometry(.16, .18, .8, 6); g.translate(x, .5, z); hydrantGeos.push(g);
        }
      }
      if (rng() < .18) {
        const x = b.minX + 2.5, z = b.minZ + 2.5;
        trafficGeos.push(...this._trafficLightGeos(x, z));
      }
    }
    this._mergeAdd(benchGeos, new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: .9 }), { shadow: true });
    this._mergeAdd(binGeos, this.mat.dark, { shadow: true });
    this._mergeAdd(hydrantGeos, new THREE.MeshStandardMaterial({ color: 0xb03a3a, roughness: .6 }), { shadow: true });
    this._mergeAdd(trafficGeos, this.mat.dark, { shadow: true });

    // beach umbrellas + chairs
    const umbGeos = [];
    const poleGeos = [];
    for (let z = -1000; z < 1000; z += rngRange(rng, 18, 40)) {
      const x = CITY.beachStart + rngRange(rng, 20, 95);
      if (Math.hypot(x - CITY.spawn.x, z - CITY.spawn.z) < 16) continue;
      const g = new THREE.ConeGeometry(2.6, 1.2, 8);
      g.translate(x, 2.4, z);
      umbGeos.push(g);
      const p = new THREE.CylinderGeometry(.06, .06, 2.2, 5);
      p.translate(x, 1.1, z); poleGeos.push(p);
      if (rng() < .7) {
        const c = new THREE.BoxGeometry(1.6, .18, .7);
        c.rotateY(rng() * TAU);
        c.translate(x + rngRange(rng, -3, 3), .4, z + rngRange(rng, -3, 3));
        umbGeos.push(c);
      }
    }
    const umbMat = new THREE.MeshStandardMaterial({ color: 0xff5d7a, roughness: .85, side: THREE.DoubleSide });
    this._mergeAdd(umbGeos, umbMat, { shadow: true });
    this._mergeAdd(poleGeos, this.mat.metal, { shadow: false });

    // lifeguard towers
    for (let z = -800; z <= 800; z += 320) {
      const x = CITY.beachStart + 70;
      this._lifeguardTower(x, z);
    }

    // rooftop props merged
    if (this.roofPropGeos) {
      this._mergeAdd(this.roofPropGeos.ac, new THREE.MeshStandardMaterial({ color: 0xb9bdc2, roughness: .7 }), { shadow: true });
      this._mergeAdd(this.roofPropGeos.tanks, new THREE.MeshStandardMaterial({ color: 0x7a6a55, roughness: .9 }), { shadow: true });
      this._mergeAdd(this.roofPropGeos.antennas, this.mat.metal, { shadow: true });
    }
  }

  _pointBlocked(x, z) {
    const list = this.collidersNear(x, z, 1);
    for (const b of list) if (x > b.minX - .5 && x < b.maxX + .5 && z > b.minZ - .5 && z < b.maxZ + .5) return true;
    return false;
  }

  _lampGeos(x, z) {
    const geos = [];
    const pole = new THREE.CylinderGeometry(.12, .16, 7, 6);
    pole.translate(x, 3.6, z); geos.push(pole);
    const arm = new THREE.BoxGeometry(2, .15, .2);
    arm.translate(x + 1, 7, z); geos.push(arm);
    const head = new THREE.BoxGeometry(1.2, .3, .5);
    head.translate(x + 2, 7.05, z); geos.push(head);
    return geos;
  }

  _poolGeo(x, z) {
    const g = new THREE.PlaneGeometry(11, 11);
    g.rotateX(-Math.PI / 2);
    g.translate(x, .18, z);
    return g;
  }

  _trafficLightGeos(x, z) {
    const geos = [];
    const p = new THREE.CylinderGeometry(.14, .16, 6, 6); p.translate(x, 3, z); geos.push(p);
    const box = new THREE.BoxGeometry(.5, 1.5, .5); box.translate(x, 5.8, z); geos.push(box);
    const arm = new THREE.BoxGeometry(5, .18, .18); arm.translate(x + 2.5, 6, z); geos.push(arm);
    const light = new THREE.BoxGeometry(.4, .5, .4); light.translate(x + 4.8, 5.8, z); geos.push(light);
    return geos;
  }

  _lifeguardTower(x, z) {
    const grp = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0x7fd0d8, roughness: .8 });
    const white = new THREE.MeshStandardMaterial({ color: 0xf0e8da, roughness: .9 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(5, .5, 5), wood); base.position.set(x, 1.8, z);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.2, 3.4), white); cabin.position.set(x, 3.2, z);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.5, 4), wood); roof.position.set(x, 5, z); roof.rotation.y = Math.PI / 4;
    grp.add(base, cabin, roof);
    for (const [dx, dz] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(.3, 2, .3), white);
      leg.position.set(x + dx, 1, z + dz); grp.add(leg);
    }
    grp.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
    this.scene.add(grp);
  }

  /* ================================================================ */
  /*  NEON / BILLBOARDS                                               */
  /* ================================================================ */
  _buildSigns() {
    const rng = this.rng;
    // building neon signs
    let count = 0;
    const candidates = this.blocks.filter((b) => ['deco', 'beach', 'downtown', 'midtown'].includes(b.district));
    for (const b of candidates) {
      if (rng() > .3) continue;
      if (count++ > 26) break;
      const [text, color, sub] = rngPick(rng, NEON_WORDS);
      const map = makeNeonTexture(text, color, sub);
      const mat = new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, toneMapped: false });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(11, 3.4), mat);
      const side = Math.floor(rng() * 4);
      const off = (CITY.step - 18) / 2 - 1;
      if (side === 0) { mesh.position.set(b.x, rngRange(rng, 7, 16), b.minZ - 1); mesh.rotation.y = Math.PI; }
      else if (side === 1) { mesh.position.set(b.x, rngRange(rng, 7, 16), b.maxZ + 1); }
      else if (side === 2) { mesh.position.set(b.minX - 1, rngRange(rng, 7, 16), b.z); mesh.rotation.y = -Math.PI / 2; }
      else { mesh.position.set(b.maxX + 1, rngRange(rng, 7, 16), b.z); mesh.rotation.y = Math.PI / 2; }
      this.scene.add(mesh);
      this.neonSigns.push({ mesh, mat, base: 1, flicker: rng() < .2 });
    }

    // big billboards
    const ads = [
      ['VICE SHORES', 'A CIDADE NÃO DORME', '#ff3d81', '#2a1b4a'],
      ['PRAIA VICE', 'SOL O ANO INTEIRO', '#ffb347', '#8a2b5a'],
      ['NEON NIGHTS', 'CLUB · BAR · MUSIC', '#2ee6d6', '#1a2a5a'],
      ['DEL SOL', 'TEQUILA PREMIUM', '#ffcf5c', '#7a1f3a'],
      ['CORAL ISLAND', 'PARAÍSO A 10 MINUTOS', '#5ce88a', '#1a4a5a'],
    ];
    for (let k = 0; k < 5; k++) {
      const [t, s, c1, c2] = ads[k];
      const map = makeBillboardTexture(t, s, c1, c2);
      const mat = new THREE.MeshBasicMaterial({ map, toneMapped: false });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(18, 11), mat);
      const b = this.blocks[Math.floor(rng() * this.blocks.length)];
      if (!b || b.park) continue;
      mesh.position.set(b.x + rngRange(rng, -10, 10), rngRange(rng, 14, 26), b.z + rngRange(rng, -10, 10));
      mesh.rotation.y = rng() * TAU;
      this.scene.add(mesh);
      // support posts
      const postMat = this.mat.metal;
      for (const dx of [-6, 6]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, mesh.position.y, 5), postMat);
        post.position.set(mesh.position.x + Math.cos(mesh.rotation.y) * dx, mesh.position.y / 2, mesh.position.z - Math.sin(mesh.rotation.y) * dx);
        this.scene.add(post);
      }
    }
  }

  /* ================================================================ */
  /*  PORT                                                            */
  /* ================================================================ */
  _buildPort() {
    // ships, cranes, containers in the port district (west/south)
    const rng = this.rng;
    const px = -520, pz = -760;
    // harbor basin so the cargo ship actually floats
    const basin = new THREE.Mesh(new THREE.PlaneGeometry(520, 210), new THREE.MeshStandardMaterial({ color: 0x12384a, roughness: .12, metalness: .5 }));
    basin.rotation.x = -Math.PI / 2; basin.position.set(px, 0.14, pz - 175);
    this.scene.add(basin);
    // quay
    const quay = new THREE.Mesh(new THREE.BoxGeometry(420, 2, 120), new THREE.MeshStandardMaterial({ color: 0x6b6b66, roughness: .95 }));
    quay.position.set(px, 0.1, pz - 80); quay.receiveShadow = true; this.scene.add(quay);
    // container stacks
    const colors = [this.mat.containerA, this.mat.containerB, this.mat.containerC];
    for (let i = 0; i < 55; i++) {
      const w = 12, h = 5, d = 6;
      const x = px + rngRange(rng, -190, 190), z = pz + rngRange(rng, -70, 30);
      const stack = Math.floor(rng() * 3);
      for (let s = 0; s <= stack; s++) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), rngPick(rng, colors));
        m.position.set(x, 2.7 + s * h, z);
        m.castShadow = true; m.receiveShadow = true;
        this.scene.add(m);
      }
      this._collide(x, z, w, d, h * (stack + 1));
    }
    // cranes
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({ color: 0xd8a33a, roughness: .6, metalness: .4 });
      const legMat = new THREE.MeshStandardMaterial({ color: 0x9a9a96, roughness: .5, metalness: .5 });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(3, 46, 3), legMat); beam.position.y = 23; g.add(beam);
      const boom = new THREE.Mesh(new THREE.BoxGeometry(46, 2.2, 2.2), mat); boom.position.set(12, 46, 0); g.add(boom);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(5, 5, 5), mat); cab.position.set(0, 44, 0); g.add(cab);
      const counter = new THREE.Mesh(new THREE.BoxGeometry(7, 3, 3), legMat); counter.position.set(-12, 46, 0); g.add(counter);
      g.position.set(px - 170 + i * 110, 0, pz - 80);
      g.traverse((o) => { o.castShadow = true; });
      this.scene.add(g);
      this._collide(px - 170 + i * 110, pz - 80, 4, 4, 50);
    }
    // cargo ship
    const ship = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x2b3a4a, roughness: .8 });
    const hull = new THREE.Mesh(new THREE.BoxGeometry(120, 10, 26), hullMat); hull.position.y = 3; ship.add(hull);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(116, 2, 22), new THREE.MeshStandardMaterial({ color: 0x8a8a80, roughness: .9 })); deck.position.y = 9; ship.add(deck);
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(16, 16, 20), new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: .8 })); bridge.position.set(-45, 17, 0); ship.add(bridge);
    for (let i = 0; i < 6; i++) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 16), rngPick(rng, colors));
      c.position.set(5 + (i % 3) * 17, 12.5, i < 3 ? -5 : 5); ship.add(c);
    }
    ship.position.set(px + 40, -1, pz - 205);
    ship.rotation.y = .06;
    ship.traverse((o) => { o.castShadow = true; });
    this.scene.add(ship);

    // marina boats near beach
    for (let i = 0; i < 10; i++) {
      const b = this._makeBoatMesh(rngPick(rng, [0xffffff, 0x2e6f9a, 0xd85a5a, 0x2a8a6a]));
      b.position.set(CITY.oceanStart + rngRange(rng, 20, 90), -0.1, -700 + i * 26 + rngRange(rng, -4, 4));
      b.rotation.y = rng() * .3;
      this.scene.add(b);
    }
  }

  _makeBoatMesh(color) {
    const g = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color, roughness: .4, metalness: .2 });
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.6, 9, 6, 1), hullMat);
    hull.rotation.x = Math.PI / 2; hull.scale.set(1, 1, .55);
    hull.position.y = .9; g.add(hull);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3, .4, 7), new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: .8 }));
    deck.position.y = 1.6; g.add(deck);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 2.4), new THREE.MeshStandardMaterial({ color: 0xf2ede0, roughness: .7 }));
    cabin.position.set(0, 2.7, 1); g.add(cabin);
    g.traverse((o) => { o.castShadow = true; });
    return g;
  }

  /* ================================================================ */
  /*  AIRPORT                                                         */
  /* ================================================================ */
  _buildAirport() {
    const { x, z } = CITY.airport;
    const runway = new THREE.Mesh(new THREE.PlaneGeometry(90, 780), new THREE.MeshStandardMaterial({ color: 0x3a3c3e, roughness: .95 }));
    runway.rotation.x = -Math.PI / 2; runway.position.set(x, 0.2, z);
    runway.receiveShadow = true; this.scene.add(runway);
    // runway markings
    const markGeos = [];
    for (let i = 0; i < 20; i++) {
      const g = new THREE.PlaneGeometry(2, 16);
      g.rotateX(-Math.PI / 2);
      g.translate(x, 0.22, z - 360 + i * 38);
      markGeos.push(g);
    }
    for (let i = 0; i < 8; i++) {
      const g = new THREE.PlaneGeometry(30, 3);
      g.rotateX(-Math.PI / 2);
      g.translate(x, 0.22, z + 370 - i * 8);
      markGeos.push(g);
    }
    this._mergeAdd(markGeos, new THREE.MeshBasicMaterial({ color: 0xd8d8d0 }), { shadow: false, receive: false });
    // taxiway
    const taxi = new THREE.Mesh(new THREE.PlaneGeometry(200, 30), new THREE.MeshStandardMaterial({ color: 0x46484a, roughness: .95 }));
    taxi.rotation.x = -Math.PI / 2; taxi.position.set(x - 130, 0.18, z - 260); taxi.receiveShadow = true; this.scene.add(taxi);
    // terminal
    const term = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: .7 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x8fc8de, roughness: .15, metalness: .6, transparent: true, opacity: .7 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(160, 16, 46), white); base.position.set(x - 170, 8, z - 120); term.add(base);
    const glassStrip = new THREE.Mesh(new THREE.BoxGeometry(150, 5, 48), glass); glassStrip.position.set(x - 170, 10, z - 120); term.add(glassStrip);
    const towerBase = new THREE.Mesh(new THREE.BoxGeometry(10, 32, 10), white); towerBase.position.set(x - 250, 16, z - 100); term.add(towerBase);
    const towerTop = new THREE.Mesh(new THREE.CylinderGeometry(9, 7, 8, 8), glass); towerTop.position.set(x - 250, 35, z - 100); term.add(towerTop);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(11, 6, 8), new THREE.MeshStandardMaterial({ color: 0x4aa8ff, metalness: .6, roughness: .3 })); roof.position.set(x - 250, 42, z - 100); term.add(roof);
    term.traverse((o) => { o.castShadow = true; o.receiveShadow = true; });
    this.scene.add(term);
    this._collide(x - 170, z - 120, 160, 46, 16);
    this._collide(x - 250, z - 100, 12, 12, 40);
    // hangars
    for (let i = 0; i < 3; i++) {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 32, 12, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0x9a9d9a, roughness: .8 }));
      h.rotation.z = Math.PI / 2; h.rotation.y = Math.PI / 2;
      h.position.set(x - 300, 9, z - 40 + i * 40);
      h.castShadow = true; h.receiveShadow = true;
      this.scene.add(h);
      this._collide(x - 300, z - 40 + i * 40, 32, 32, 18);
    }
    // static planes
    for (let i = 0; i < 2; i++) {
      const plane = this._makePlaneMesh(i === 0 ? 0xf2f0ea : 0x2a6f9a);
      plane.position.set(x - 170, 0, z - 60 + i * 100);
      plane.rotation.y = Math.PI / 2 + .1;
      this.scene.add(plane);
    }
    // helipad at airport
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(16, 16, .4, 24), new THREE.MeshStandardMaterial({ color: 0x2a2c2e, roughness: .9 }));
    pad.position.set(x - 80, 0.3, z + 80); this.scene.add(pad);
    const hMark = new THREE.Mesh(new THREE.RingGeometry(6, 8, 24), new THREE.MeshBasicMaterial({ color: 0xffcf5c, side: THREE.DoubleSide }));
    hMark.rotation.x = -Math.PI / 2; hMark.position.set(x - 80, 0.52, z + 80); this.scene.add(hMark);

    // access road
    const road = new THREE.Mesh(new THREE.PlaneGeometry(22, 300), new THREE.MeshStandardMaterial({ color: 0x2a2c30, roughness: .95 }));
    road.rotation.x = -Math.PI / 2; road.position.set(-560, 0.12, 960); this.scene.add(road);
  }

  _makePlaneMesh(color) {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color, roughness: .4, metalness: .3 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 42, 10), mat); body.rotation.z = Math.PI / 2; body.position.y = 7; g.add(body);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(3.4, 8, 10), mat); nose.rotation.z = -Math.PI / 2; nose.position.set(25, 7, 0); g.add(nose);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(8, .8, 46), mat); wing.position.set(2, 7, 0); g.add(wing);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(5, 10, .8), mat); tail.position.set(-18, 12, 0); g.add(tail);
    const tailWing = new THREE.Mesh(new THREE.BoxGeometry(4, .6, 16), mat); tailWing.position.set(-18, 14, 0); g.add(tailWing);
    const engine1 = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 7, 8), this.mat.metal); engine1.rotation.z = Math.PI / 2; engine1.position.set(6, 5, -13); g.add(engine1);
    const engine2 = engine1.clone(); engine2.position.z = 13; g.add(engine2);
    g.traverse((o) => { o.castShadow = true; });
    return g;
  }

  /* ================================================================ */
  /*  ISLANDS                                                         */
  /* ================================================================ */
  _buildIslands() {
    for (const isl of [CITY.island1, CITY.island2]) {
      const sand = new THREE.Mesh(new THREE.CylinderGeometry(isl.r, isl.r + 8, 2, 40), this.mat.sand);
      sand.position.set(isl.x, 0.1, isl.z);
      sand.receiveShadow = true;
      this.scene.add(sand);
      const grass = new THREE.Mesh(new THREE.CylinderGeometry(isl.r * .62, isl.r * .62, 2.2, 32), this.mat.grass);
      grass.position.set(isl.x, 0.25, isl.z);
      grass.receiveShadow = true;
      this.scene.add(grass);
      // hut
      if (isl === CITY.island1) {
        const hut = new THREE.Group();
        const wood = new THREE.MeshStandardMaterial({ color: 0x9a7650, roughness: .9 });
        const roof = new THREE.Mesh(new THREE.ConeGeometry(9, 6, 4), new THREE.MeshStandardMaterial({ color: 0xc9a24a, roughness: .9 }));
        roof.position.y = 7; roof.rotation.y = Math.PI / 4; hut.add(roof);
        const base = new THREE.Mesh(new THREE.BoxGeometry(9, 5, 9), wood); base.position.y = 2.5; hut.add(base);
        hut.position.set(isl.x + 20, 1.2, isl.z + 10);
        hut.traverse((o) => { o.castShadow = true; });
        this.scene.add(hut);
        this._collide(isl.x + 20, isl.z + 10, 9, 9, 8);
      }
      // palms are added in _buildNature; add beach chairs
      for (let k = 0; k < 8; k++) {
        const a = k / 8 * TAU;
        const chair = new THREE.Mesh(new THREE.BoxGeometry(2, .2, .8), new THREE.MeshStandardMaterial({ color: 0xff7a5a, roughness: .8 }));
        chair.position.set(isl.x + Math.cos(a) * isl.r * .75, 1.4, isl.z + Math.sin(a) * isl.r * .75);
        chair.rotation.y = a;
        this.scene.add(chair);
      }
    }
    // underwater rocks / reef ring
    const reefMat = new THREE.MeshStandardMaterial({ color: 0x6b5a3a, roughness: 1 });
    const reefGeo = new THREE.DodecahedronGeometry(4, 0);
    const reef = new THREE.InstancedMesh(reefGeo, reefMat, 60);
    const d = new THREE.Object3D();
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * TAU, r = 90 + Math.random() * 80;
      d.position.set(CITY.island1.x + Math.cos(a) * r, -1 + Math.random(), CITY.island1.z + Math.sin(a) * r);
      d.scale.setScalar(.6 + Math.random());
      d.rotation.set(Math.random(), Math.random(), Math.random());
      d.updateMatrix();
      reef.setMatrixAt(i, d.matrix);
    }
    this.scene.add(reef);
  }

  /* ================================================================ */
  /*  EXTRAS                                                          */
  /* ================================================================ */
  _buildExtras() {
    // basketball court (park block 5,15)
    const b = this.blocks.find((x) => x.i === 5 && x.j === 15);
    if (b) {
      const court = new THREE.Mesh(new THREE.PlaneGeometry(26, 15), new THREE.MeshStandardMaterial({ color: 0x8a5a3a, roughness: .95 }));
      court.rotation.x = -Math.PI / 2; court.position.set(b.x, 0.18, b.z); court.receiveShadow = true; this.scene.add(court);
      const lineMat = new THREE.MeshBasicMaterial({ color: 0xf0ead8 });
      const ring = new THREE.Mesh(new THREE.RingGeometry(3, 3.2, 24), lineMat); ring.rotation.x = -Math.PI / 2; ring.position.set(b.x, 0.2, b.z); this.scene.add(ring);
      const line = new THREE.Mesh(new THREE.PlaneGeometry(26, .2), lineMat); line.rotation.x = -Math.PI / 2; line.position.set(b.x, 0.2, b.z); this.scene.add(line);
      // hoop
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 4.2, 6), this.mat.metal); pole.position.set(b.x + 12, 2.1, b.z); this.scene.add(pole);
      const board = new THREE.Mesh(new THREE.BoxGeometry(.15, 1.2, 1.8), new THREE.MeshStandardMaterial({ color: 0xffffff })); board.position.set(b.x + 11.7, 3.7, b.z); this.scene.add(board);
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(.45, .05, 6, 16), new THREE.MeshStandardMaterial({ color: 0xff5a2a })); hoop.rotation.x = Math.PI / 2; hoop.position.set(b.x + 11, 3.4, b.z); this.scene.add(hoop);
      this._collide(b.x + 12, b.z, 1, 1, 4);
    }
    // pier
    const pier = new THREE.Mesh(new THREE.BoxGeometry(90, .5, 8), new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: .9 }));
    pier.position.set(CITY.oceanStart + 30, .4, 460); this.scene.add(pier);
    for (let i = 0; i < 8; i++) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, 3, 6), new THREE.MeshStandardMaterial({ color: 0x5a4028 }));
      p.position.set(CITY.oceanStart - 10 + i * 12, -1, 460); this.scene.add(p);
    }
    // helipad
    const hp = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, .4, 24), new THREE.MeshStandardMaterial({ color: 0x2a2c2e, roughness: .9 }));
    hp.position.set(940, 0.3, -760); this.scene.add(hp);
    const hring = new THREE.Mesh(new THREE.RingGeometry(7, 9, 24), new THREE.MeshBasicMaterial({ color: 0xffcf5c, side: THREE.DoubleSide }));
    hring.rotation.x = -Math.PI / 2; hring.position.set(940, 0.52, -760); this.scene.add(hring);
    // race start line
    const rl = new THREE.Mesh(new THREE.PlaneGeometry(20, 4), new THREE.MeshBasicMaterial({ color: 0xf0ead8 }));
    rl.rotation.x = -Math.PI / 2; rl.position.set(938, 0.18, -420); this.scene.add(rl);
    // swamp water patches west
    const swampMat = new THREE.MeshStandardMaterial({ color: 0x1f3a2c, roughness: .35, metalness: .2 });
    for (let i = 0; i < 5; i++) {
      const s = new THREE.Mesh(new THREE.CircleGeometry(rngRange(this.rng, 40, 90), 16), swampMat);
      s.rotation.x = -Math.PI / 2;
      s.position.set(rngRange(this.rng, -1550, -1080), 0.14, rngRange(this.rng, -900, 900));
      this.scene.add(s);
    }
    // distant hills west
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x2f4a32, roughness: 1 });
    for (let i = 0; i < 14; i++) {
      const h = new THREE.Mesh(new THREE.ConeGeometry(rngRange(this.rng, 60, 140), rngRange(this.rng, 30, 100), 5), hillMat);
      h.position.set(-1750 - Math.random() * 300, 0, -1000 + i * 160);
      h.rotation.y = Math.random() * TAU;
      this.scene.add(h);
    }
    // street-name signs? skip
  }

  /* ================================================================ */
  /*  ROAD GRAPH / GPS                                                */
  /* ================================================================ */
  _buildRoadGraph() {
    const lines = this.roadLines;
    this.nodes = [];
    this.nodeIndex = new Map();
    for (let i = 0; i < lines.length; i++) {
      for (let j = 0; j < lines.length; j++) {
        const n = { id: i * lines.length + j, x: lines[i], z: lines[j], i, j, edges: [] };
        this.nodes.push(n);
        this.nodeIndex.set(i + ',' + j, n);
      }
    }
    for (const n of this.nodes) {
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const m = this.nodeIndex.get((n.i + di) + ',' + (n.j + dj));
        if (m) n.edges.push(m);
      }
    }
  }

  nearestNode(x, z) {
    let best = null, bd = Infinity;
    for (const n of this.nodes) {
      const d = (n.x - x) ** 2 + (n.z - z) ** 2;
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }

  findPath(from, to) {
    const a = this.nearestNode(from.x, from.z);
    const b = this.nearestNode(to.x, to.z);
    if (!a || !b) return [];
    if (a === b) return [a];
    const open = [a];
    const came = new Map();
    const g = new Map([[a, 0]]);
    const f = new Map([[a, 0]]);
    const closed = new Set();
    let guard = 0;
    while (open.length && guard++ < 3000) {
      open.sort((p, q) => (f.get(p) ?? 1e9) - (f.get(q) ?? 1e9));
      const cur = open.shift();
      if (cur === b) {
        const path = [cur];
        let c = cur;
        while (came.has(c)) { c = came.get(c); path.unshift(c); }
        return path;
      }
      closed.add(cur);
      for (const nb of cur.edges) {
        if (closed.has(nb)) continue;
        const ng = (g.get(cur) ?? 1e9) + 1;
        if (ng < (g.get(nb) ?? 1e9)) {
          came.set(nb, cur);
          g.set(nb, ng);
          f.set(nb, ng + Math.abs(nb.i - b.i) + Math.abs(nb.j - b.j));
          if (!open.includes(nb)) open.push(nb);
        }
      }
    }
    return [];
  }

  setRoute(from, to, scene) {
    if (!from || !to) return;
    const key = `${Math.round(from.x / 20)},${Math.round(from.z / 20)}>${Math.round(to.x / 20)},${Math.round(to.z / 20)}`;
    if (key === this._routeKey) return;
    this._routeKey = key;
    const path = this.findPath(from, to);
    if (!path.length) return;
    const pts = [];
    pts.push(new THREE.Vector3(from.x, 0.55, from.z));
    for (const n of path) pts.push(new THREE.Vector3(n.x, 0.55, n.z));
    pts.push(new THREE.Vector3(to.x, 0.55, to.z));
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    if (this.routeLine) {
      this.routeLine.geometry.dispose();
      this.routeLine.geometry = geo;
    } else {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffcf5c, transparent: true, opacity: .75, depthWrite: false });
      this.routeLine = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffcf5c, transparent: true, opacity: .8 }));
      this.routeLine.renderOrder = 6;
      this.scene.add(this.routeLine);
    }
  }

  clearRoute() {
    if (this.routeLine) { this.routeLine.geometry.dispose(); this.scene.remove(this.routeLine); this.routeLine = null; }
    this._routeKey = '';
  }

  /* ================================================================ */
  /*  MAP                                                             */
  /* ================================================================ */
  _buildMinimapCanvas() {
    const size = 2048;
    const c = makeCanvas(size, size);
    const ctx = c.getContext('2d');
    const worldMin = -1250, worldMax = 1550;
    const scale = size / (worldMax - worldMin);
    const X = (x) => (x - worldMin) * scale;
    const Y = (z) => (z - worldMin) * scale;
    // ocean base
    ctx.fillStyle = '#12324a'; ctx.fillRect(0, 0, size, size);
    // land
    ctx.fillStyle = '#2c3b2e'; ctx.fillRect(X(-1500), Y(-1500), (2500) * scale, 3000 * scale);
    // beach
    ctx.fillStyle = '#b09a6a'; ctx.fillRect(X(CITY.beachStart), Y(-1500), 111 * scale, 3000 * scale);
    // water beyond shore line
    ctx.fillStyle = '#12324a'; ctx.fillRect(X(CITY.oceanStart), Y(-1500), (worldMax - CITY.oceanStart) * scale, 3000 * scale);
    // districts blocks
    for (const b of this.blocks) {
      const col = DISTRICTS[b.district]?.color || '#39413c';
      ctx.fillStyle = b.park ? '#2f4a2a' : col;
      ctx.fillRect(X(b.minX), Y(b.minZ), 72 * scale, 72 * scale);
    }
    // roads
    ctx.strokeStyle = '#0d0f14'; ctx.lineWidth = 18 * scale;
    for (const s of this.roadSegments) {
      ctx.beginPath(); ctx.moveTo(X(s.x1), Y(s.z1)); ctx.lineTo(X(s.x2), Y(s.z2)); ctx.stroke();
    }
    ctx.strokeStyle = '#6a6d70'; ctx.lineWidth = 1.5;
    for (const s of this.roadSegments) {
      ctx.beginPath(); ctx.moveTo(X(s.x1), Y(s.z1)); ctx.lineTo(X(s.x2), Y(s.z2)); ctx.stroke();
    }
    // airport runway
    ctx.fillStyle = '#2a2c2e';
    ctx.fillRect(X(-605), Y(820), 90 * scale, 780 * scale);
    ctx.fillStyle = '#d8d8d0';
    for (let i = 0; i < 12; i++) ctx.fillRect(X(-562), Y(840 + i * 60), 4 * scale, 22 * scale);
    // islands
    for (const isl of [CITY.island1, CITY.island2]) {
      ctx.fillStyle = '#b09a6a'; ctx.beginPath(); ctx.arc(X(isl.x), Y(isl.z), (isl.r + 6) * scale, 0, TAU); ctx.fill();
      ctx.fillStyle = '#2f4a2a'; ctx.beginPath(); ctx.arc(X(isl.x), Y(isl.z), isl.r * .62 * scale, 0, TAU); ctx.fill();
    }
    // labels
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.font = `700 ${11 * scale * 8}px system-ui`;
    const labels = [
      ['CENTRO', -120, -120], ['VICE BEACH', 790, -180], ['MORRO DO SOL', 480, 600],
      ['PORTO', -480, -760], ['AEROPORTO', -560, 1180], ['PARQUE', -495, 405],
      ['OCEANO', 1200, 700], ['ILHA CORAL', 1255, -40],
    ];
    ctx.font = `700 ${Math.round(scale * 26)}px system-ui`;
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    for (const [t, x, z] of labels) ctx.fillText(t, X(x), Y(z));
    this.mapCanvas = c;
    this.mapScale = scale;
    this.mapWorldMin = worldMin;
  }

  /* ================================================================ */
  /*  HELPERS FOR GAMEPLAY                                            */
  /* ================================================================ */
  groundHeightAt(x, z) {
    if (x > CITY.oceanStart + 4) {
      for (const isl of [CITY.island1, CITY.island2]) {
        if (Math.hypot(x - isl.x, z - isl.z) < isl.r) return 1.15;
      }
      return -0.4;
    }
    return 0.12;
  }

  isWater(x, z) {
    if (x > CITY.oceanStart + 4) {
      for (const isl of [CITY.island1, CITY.island2]) {
        if (Math.hypot(x - isl.x, z - isl.z) < isl.r) return false;
      }
      return true;
    }
    return false;
  }

  districtAt(x, z) {
    if (x > CITY.oceanStart) return DISTRICTS.ocean;
    if (x > CITY.beachStart) return DISTRICTS.beachsand;
    if (x > 700) return DISTRICTS.deco;
    if (x < -1000) return DISTRICTS.rural;
    if (x > 300 && z > 380) return DISTRICTS.favela;
    if (x > 200 && z < -560) return DISTRICTS.industrial;
    if (x < -250 && z < -560) return DISTRICTS.port;
    if (x > -420 && x < 260 && z > -420 && z < 260) return DISTRICTS.downtown;
    if (x > -600 && x < 400 && z > -600 && z < 400) return DISTRICTS.midtown;
    return DISTRICTS.residential;
  }

  randomSidewalk() {
    for (let tries = 0; tries < 60; tries++) {
      const b = this.blocks[Math.floor(Math.random() * this.blocks.length)];
      if (!b) continue;
      const edge = Math.floor(Math.random() * 4);
      const along = (Math.random() - .5) * 56;
      let x = b.x, z = b.z;
      if (edge === 0) { x += along; z = b.minZ + 3; }
      else if (edge === 1) { x += along; z = b.maxZ - 3; }
      else if (edge === 2) { x = b.minX + 3; z += along; }
      else { x = b.maxX - 3; z += along; }
      if (this._pointBlocked(x, z)) continue;
      return { x, z };
    }
    return { x: 930, z: 40 };
  }

  randomRoadPose() {
    const lines = this.roadLines;
    const v = lines[Math.floor(Math.random() * lines.length)];
    const along = -950 + Math.random() * 1900;
    if (Math.random() < .5) {
      return { x: v + (Math.random() < .5 ? -4.5 : 4.5), z: along, heading: Math.random() < .5 ? 0 : Math.PI };
    }
    return { x: along, z: v + (Math.random() < .5 ? -4.5 : 4.5), heading: Math.random() < .5 ? Math.PI / 2 : -Math.PI / 2 };
  }

  nearPOI(x, z, radius = 12) {
    let best = null, bd = radius;
    for (const p of this.pois) {
      const d = Math.hypot(p.position.x - x, p.position.z - z);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  poi(id) { return this.pois.find((p) => p.id === id); }

  /* ================================================================ */
  /*  UPDATE                                                          */
  /* ================================================================ */
  update(dt, { camera = null, playerPos = null, timeSpeed = 1 } = {}) {
    this.time += dt * 0.012 * timeSpeed;
    if (this.time >= 24) { this.time -= 24; this.dayCount++; }
    this.waterUniforms.uTime.value += dt;
    this._updateSky(dt, playerPos);
    this.waterUniforms.uFog.value.copy(this.scene.fog.color);
    this.waterUniforms.uFogDensity.value = this.scene.fog.density;
    this.waterUniforms.uSunDir.value.copy(this.sunDir);
    this.waterUniforms.uSunColor.value.copy(this.sun.color).multiplyScalar(this.sun.intensity * .6);
    // neon flicker
    const t = performance.now() * .001;
    for (let i = 0; i < this.neonSigns.length; i++) {
      const s = this.neonSigns[i];
      if (s.flicker) {
        const f = (Math.sin(t * 17 + i * 3) > .82 ? .25 : 1) * (0.9 + Math.sin(t * 2 + i) * .1);
        s.mat.opacity = f;
      } else {
        s.mat.opacity = 1;
      }
    }
    if (this.palmFronds) {
      this.palmFronds.rotation.z = Math.sin(t * 1.1) * 0.0025 * (1 + this.wind * 3);
      this.palmFronds.rotation.x = Math.cos(t * .8) * 0.002 * (1 + this.wind * 3);
    }
    // camera-follow sky dome
    if (camera) {
      this.sky.position.copy(camera.position);
      this.clouds.position.copy(camera.position);
    }
  }

  setQuality(q) {
    this.quality = q;
    if (this.sun) {
      this.sun.castShadow = q !== 'low';
      const s = q === 'high' ? 4096 : q === 'low' ? 1024 : 2048;
      if (this.sun.shadow.mapSize.x !== s) {
        this.sun.shadow.mapSize.set(s, s);
        this.sun.shadow.map?.dispose();
        this.sun.shadow.map = null;
      }
    }
  }
}
