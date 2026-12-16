import * as THREE from '../vendor/three.module.min.js';
import { clamp, lerp, smoothstep } from './util.js';

const skyVert = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w; // force to far plane
}
`;

const skyFrag = /* glsl */ `
precision highp float;
varying vec3 vDir;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform float uTime;
uniform float uNight;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform float uSunset;
uniform float uCloud;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 dir = normalize(vDir);
  float h = clamp(dir.y, -1.0, 1.0);
  float hz = smoothstep(-0.08, 0.34, h);
  vec3 col = mix(uHorizon, uZenith, pow(hz, 0.72));
  // horizon warm band near sunset
  float band = exp(-abs(h) * 12.0) * uSunset;
  col = mix(col, uSunColor * 0.85, band * 0.45);
  // ground haze below horizon
  col = mix(col, uHorizon * 0.62, smoothstep(0.0, -0.22, h));

  // sun
  float sd = max(dot(dir, uSunDir), 0.0);
  float disk = smoothstep(0.99955, 0.99985, sd);
  float glow = pow(sd, 48.0) * 0.55 + pow(sd, 9.0) * 0.22;
  col += uSunColor * (disk * 9.0 + glow) * smoothstep(-0.10, 0.06, uSunDir.y);
  // warm horizon scattering toward sun
  col += uSunColor * pow(sd, 3.0) * uSunset * 0.22 * (1.0 - hz * 0.4);

  // moon
  float md = max(dot(dir, uMoonDir), 0.0);
  float moon = smoothstep(0.99965, 0.9999, md);
  col += vec3(0.85, 0.9, 1.0) * moon * 1.8 * uNight;
  col += vec3(0.35, 0.45, 0.7) * pow(md, 220.0) * 0.5 * uNight;

  // stars
  if (uNight > 0.02 && h > -0.02) {
    vec2 suv = vec2(atan(dir.z, dir.x), asin(clamp(h, -1.0, 1.0))) * 38.0;
    vec2 cell = floor(suv);
    vec2 g = fract(suv) - 0.5;
    float rnd = hash21(cell);
    float star = smoothstep(0.12, 0.0, length(g)) * step(0.982, rnd);
    float tw = 0.6 + 0.4 * sin(uTime * (1.0 + rnd * 3.0) + rnd * 40.0);
    col += vec3(0.85, 0.9, 1.0) * star * tw * uNight * (0.5 + rnd * 0.9) * smoothstep(-0.02, 0.25, h);
  }

  // clouds
  if (h > 0.015) {
    vec2 cp = dir.xz / (h + 0.12) * 1.35 + vec2(uTime * 0.0035, uTime * 0.0012);
    float c = fbm(cp * 1.3);
    float c2 = fbm(cp * 3.1 + 7.0);
    float cloud = smoothstep(0.50, 0.78, c * 0.75 + c2 * 0.35) * smoothstep(0.02, 0.2, h) * uCloud;
    vec3 lit = mix(vec3(0.62, 0.68, 0.78), vec3(1.05, 0.98, 0.9), clamp(uSunDir.y * 2.0 + 0.25, 0.0, 1.0));
    lit = mix(lit, uSunColor * 1.15, uSunset * 0.55);
    lit *= mix(0.18, 1.0, smoothstep(-0.25, 0.15, uSunDir.y));
    // city glow under clouds at night
    lit += vec3(0.12, 0.08, 0.03) * uNight;
    col = mix(col, lit, cloud * 0.92);
  }

  // subtle dithering to kill banding
  float dith = (hash21(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  col += dith;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

export class Sky {
  constructor(scene) {
    this.scene = scene;
    this.uniforms = {
      uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.3) },
      uMoonDir: { value: new THREE.Vector3(-0.4, -0.7, -0.3) },
      uTime: { value: 0 },
      uNight: { value: 0 },
      uZenith: { value: new THREE.Color(0x2b5c9e) },
      uHorizon: { value: new THREE.Color(0xb9cfe4) },
      uSunColor: { value: new THREE.Color(0xfff2d8) },
      uSunset: { value: 0 },
      uCloud: { value: 0.62 },
    };
    const geo = new THREE.SphereGeometry(14000, 48, 32);
    const mat = new THREE.ShaderMaterial({
      vertexShader: skyVert,
      fragmentShader: skyFrag,
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1000;
    scene.add(this.mesh);

    this.envScene = new THREE.Scene();
    this.envMesh = new THREE.Mesh(geo, mat);
    this.envMesh.frustumCulled = false;
    this.envScene.add(this.envMesh);

    // Lights
    this.sun = new THREE.DirectionalLight(0xfff0d8, 3.0);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 520;
    this.sun.shadow.camera.left = -170;
    this.sun.shadow.camera.right = 170;
    this.sun.shadow.camera.top = 170;
    this.sun.shadow.camera.bottom = -170;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.35;
    scene.add(this.sun);
    scene.add(this.sun.target);

    this.hemi = new THREE.HemisphereLight(0x9fc0e8, 0x4a4034, 0.9);
    scene.add(this.hemi);

    this.moon = new THREE.DirectionalLight(0x8fa8d8, 0.0);
    scene.add(this.moon);
    scene.add(this.moon.target);

    this.fog = new THREE.Fog(0xb9cfe4, 420, 2700);
    scene.fog = this.fog;

    this.sunDir = new THREE.Vector3();
    this.moonDir = new THREE.Vector3();
    this.night = 0;
    this.sunset = 0;
    this.zenith = new THREE.Color();
    this.horizon = new THREE.Color();
    this.tmpColor = new THREE.Color();
    this.pmrem = null;
    this.envDirty = true;
    this.lastEnvHour = -99;
    this.elapsed = 0;
  }

  setQuality(q) {
    this.sun.shadow.mapSize.set(q.shadowSize, q.shadowSize);
    if (this.sun.shadow.map) {
      this.sun.shadow.map.dispose();
      this.sun.shadow.map = null;
    }
  }

  update(dt, hour, cameraPos) {
    this.elapsed += dt;
    const t = ((hour % 24) + 24) % 24;
    const ang = ((t - 6) / 24) * Math.PI * 2;
    // sun arc: east at 6h, zenith-ish at 12h, west at 18h, tilted south
    const el = Math.sin(ang);
    const az = Math.cos(ang);
    this.sunDir.set(az, el, 0.36).normalize();
    this.moonDir.copy(this.sunDir).multiplyScalar(-1);
    this.moonDir.x *= -0.6;
    this.moonDir.normalize();

    const day = smoothstep(-0.12, 0.16, this.sunDir.y);
    this.night = 1 - smoothstep(-0.14, 0.10, this.sunDir.y);
    this.sunset = smoothstep(0.32, 0.0, Math.abs(this.sunDir.y)) * smoothstep(-0.16, 0.02, this.sunDir.y);
    this.sunset = Math.max(this.sunset, smoothstep(0.05, -0.12, this.sunDir.y) * 0.35);

    // Colors: physically inspired palettes
    const dayZenith = new THREE.Color(0x2a5fa8);
    const dayHorizon = new THREE.Color(0xaec8e2);
    const duskZenith = new THREE.Color(0x2a3560);
    const duskHorizon = new THREE.Color(0xe98a52);
    const nightZenith = new THREE.Color(0x03050c);
    const nightHorizon = new THREE.Color(0x0b1220);
    const zen = dayZenith.clone().lerp(duskZenith, this.sunset * 0.85).lerp(nightZenith, this.night);
    const hor = dayHorizon.clone().lerp(duskHorizon, this.sunset * 0.8).lerp(nightHorizon, this.night);
    this.zenith.copy(zen);
    this.horizon.copy(hor);

    this.uniforms.uSunDir.value.copy(this.sunDir);
    this.uniforms.uMoonDir.value.copy(this.moonDir);
    this.uniforms.uTime.value = this.elapsed;
    this.uniforms.uNight.value = this.night;
    this.uniforms.uZenith.value.copy(zen);
    this.uniforms.uHorizon.value.copy(hor);
    this.uniforms.uSunColor.value.setHex(this.sunset > 0.4 ? 0xffb070 : 0xfff2d8);
    this.uniforms.uSunset.value = this.sunset;

    // sun light
    const sunI = 4.1 * smoothstep(-0.05, 0.16, this.sunDir.y);
    this.sun.intensity = sunI;
    this.sun.color.setHex(0xfff0d8).lerp(new THREE.Color(0xffb070), this.sunset * 0.75);
    this.moon.intensity = 0.42 * this.night;
    this.hemi.intensity = lerp(0.30, 1.45, day);
    this.hemi.color.copy(zen).lerp(new THREE.Color(0xffffff), 0.55);
    this.hemi.groundColor.setHex(0x4a4034).lerp(new THREE.Color(0x101520), this.night);

    // fog matches horizon but slightly lighter, and gets thick in the distance
    this.fog.color.copy(hor).lerp(zen, 0.12);
    this.fog.near = lerp(280, 520, day);
    this.fog.far = lerp(1900, 3600, day);

    // move shadow frustum with camera
    if (cameraPos) {
      this.sun.position.copy(cameraPos).addScaledVector(this.sunDir, 300);
      this.sun.target.position.copy(cameraPos);
      this.sun.target.updateMatrixWorld();
      this.moon.position.copy(cameraPos).addScaledVector(this.moonDir, 300);
      this.moon.target.position.copy(cameraPos);
      this.moon.target.updateMatrixWorld();
    }

    // environment map refresh a few times per day
    if (Math.abs(hour - this.lastEnvHour) > 1.2 || this.lastEnvHour < -50) {
      this.envDirty = true;
      this.lastEnvHour = hour;
    }
    if (this.mesh) this.mesh.position.copy(cameraPos || new THREE.Vector3());
  }

  buildEnvironment(renderer) {
    if (!this.pmrem) this.pmrem = new THREE.PMREMGenerator(renderer);
    const rt = this.pmrem.fromScene(this.envScene, 0, 1, 20000);
    if (this.envRT) this.envRT.dispose();
    this.envRT = rt;
    this.envDirty = false;
    return rt.texture;
  }

  get sunElevation() {
    return this.sunDir.y;
  }

  get isNight() {
    return this.night > 0.5;
  }
}
