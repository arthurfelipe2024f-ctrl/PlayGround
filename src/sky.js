import * as THREE from 'three';

const VERT = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}
`;

const FRAG = /* glsl */`
precision highp float;
varying vec3 vDir;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uCoverage;
uniform float uWind;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uHaze;
uniform vec3 uSun;
uniform vec3 uCloudLit;
uniform vec3 uCloudShade;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.52;
  mat2 m = mat2(1.58, 1.18, -1.18, 1.58);
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = m * p + vec2(3.17, 1.41);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, 0.0, 1.0);
  // rich sky gradient: deep cobalt overhead -> pale cerulean -> warm hazy horizon
  vec3 col = mix(uHorizon, uZenith, pow(up, 0.43));
  col = mix(col, uZenith * 0.82, smoothstep(0.55, 1.0, up) * 0.55);

  float sunDot = max(dot(dir, uSunDir), 0.0);
  col += uSun * (0.12 * pow(sunDot, 5.0) + 0.42 * pow(sunDot, 42.0));
  col += uSun * smoothstep(0.99935, 0.99985, sunDot) * 2.8;

  float cloudMask = 0.0;
  if (dir.y > 0.005) {
    float horizonFade = smoothstep(0.012, 0.17, dir.y);
    vec2 wind = vec2(uTime * uWind, uTime * uWind * 0.32);
    vec2 p = dir.xz / (dir.y + 0.2) * 1.05 + wind;
    vec2 q = vec2(fbm(p * 0.5 + vec2(2.3, 7.1)), fbm(p * 0.5 + vec2(9.2, 1.7)));
    float f = fbm(p * 0.72 + q * 1.55 + vec2(4.0));
    float detail = fbm(p * 2.35 + q * 0.8 + 11.0);
    float thr = mix(0.67, 0.50, uCoverage);
    float dens = smoothstep(thr, thr + 0.135, f + (detail - 0.5) * 0.15);
    // sample toward sun to fake self-shadowing of puffy cumulus
    vec2 sunOff = normalize(uSunDir.xz + vec2(0.0001)) * 0.15;
    float f2 = fbm((p + sunOff) * 0.72 + q * 1.55 + vec2(4.0));
    float lit = clamp((f2 - f) * 4.6 + (f - 0.52) * 1.8 + 0.46, 0.0, 1.0);
    vec3 cloudCol = mix(uCloudShade, uCloudLit, smoothstep(0.08, 0.82, lit));
    cloudCol = mix(cloudCol, uCloudLit * 1.08, pow(sunDot, 6.0) * 0.5);
    // flatter darker base
    cloudCol = mix(cloudCol, uCloudShade * 0.86, smoothstep(0.52, 0.2, dir.y) * 0.25);
    col = mix(col, cloudCol, dens * 0.97 * horizonFade);
    cloudMask = dens * horizonFade;
    // high cirrus streaks
    vec2 p2 = dir.xz / (dir.y + 0.3) * vec2(0.5, 2.6) + wind * 0.55 + vec2(9.0, 3.0);
    float cir = smoothstep(0.56, 0.82, fbm(p2 + fbm(p2 * 0.6) * 1.5));
    cir *= 0.34 * smoothstep(0.1, 0.42, dir.y) * (1.0 - cloudMask);
    col = mix(col, vec3(0.95, 0.97, 1.0), cir);
  }
  float haze = 1.0 - smoothstep(0.0, 0.24, dir.y);
  col = mix(col, uHaze, haze * 0.74);
  col = mix(col, uHaze * 0.86, smoothstep(0.0, -0.08, dir.y));
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createSky({
  sunDir = new THREE.Vector3(-0.55, 0.62, 0.45),
  coverage = 0.58,
  wind = 0.006,
  zenith = '#1b57a6',
  horizon = '#9cc3e6',
  haze = '#e6e2d4',
  sun = '#fff2d2',
  cloudLit = '#fffaf0',
  cloudShade = '#9aa7bb',
  radius = 900,
} = {}) {
  const uniforms = {
    uSunDir: { value: sunDir.clone().normalize() },
    uTime: { value: 0 },
    uCoverage: { value: coverage },
    uWind: { value: wind },
    uZenith: { value: new THREE.Color(zenith) },
    uHorizon: { value: new THREE.Color(horizon) },
    uHaze: { value: new THREE.Color(haze) },
    uSun: { value: new THREE.Color(sun) },
    uCloudLit: { value: new THREE.Color(cloudLit) },
    uCloudShade: { value: new THREE.Color(cloudShade) },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT,
    fragmentShader: FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -20;
  mesh.name = 'sky';
  return { mesh, uniforms, setTime(t) { uniforms.uTime.value = t; } };
}
