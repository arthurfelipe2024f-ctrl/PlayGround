import * as THREE from '../vendor/three.module.min.js';

const quadVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const brightFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform float uThreshold;
uniform float uKnee;
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  float l = max(c.r, max(c.g, c.b));
  float w = smoothstep(uThreshold, uThreshold + uKnee, l);
  gl_FragColor = vec4(c * w, 1.0);
}
`;

const blurFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 uDir;
uniform vec2 uRes;
void main() {
  vec2 texel = uDir / uRes;
  vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.2270270270;
  sum += texture2D(tDiffuse, vUv + texel * 1.3846153846).rgb * 0.3162162162;
  sum += texture2D(tDiffuse, vUv - texel * 1.3846153846).rgb * 0.3162162162;
  sum += texture2D(tDiffuse, vUv + texel * 3.2307692308).rgb * 0.0702702703;
  sum += texture2D(tDiffuse, vUv - texel * 3.2307692308).rgb * 0.0702702703;
  gl_FragColor = vec4(sum, 1.0);
}
`;

const compositeFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uExposure;
uniform float uBloom;
uniform float uTime;
uniform float uNight;
uniform float uVignette;
uniform float uGrain;
uniform float uChroma;

vec3 aces(vec3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
void main() {
  vec2 uv = vUv;
  vec2 center = uv - 0.5;
  float r2 = dot(center, center);
  // subtle chromatic aberration toward the edges
  vec2 ca = center * uChroma * (0.4 + r2 * 3.0);
  vec3 scene;
  scene.r = texture2D(tScene, uv - ca).r;
  scene.g = texture2D(tScene, uv).g;
  scene.b = texture2D(tScene, uv + ca).b;

  vec3 bloom = texture2D(tBloom, uv).rgb;
  vec3 col = scene + bloom * uBloom;
  col *= uExposure;
  // grade: cool shadows, warm highlights
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, col * vec3(0.9, 0.98, 1.12), (1.0 - smoothstep(0.0, 0.5, lum)) * 0.22);
  col = mix(col, col * vec3(1.06, 1.0, 0.94), smoothstep(0.4, 1.4, lum) * 0.18);
  col = aces(col);
  col = toSRGB(col);
  // vignette
  float vig = smoothstep(0.85, 0.2, length(center * vec2(1.15, 1.0)));
  col *= mix(1.0, vig, uVignette);
  // film grain
  float g = hash(uv * 1024.0 + uTime * 60.0) - 0.5;
  col += g * uGrain;
  gl_FragColor = vec4(col, 1.0);
}
`;

const fxaaFrag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 uRes;
void main() {
  vec2 rcp = 1.0 / uRes;
  vec3 rgbNW = texture2D(tDiffuse, vUv + vec2(-1.0, -1.0) * rcp).rgb;
  vec3 rgbNE = texture2D(tDiffuse, vUv + vec2(1.0, -1.0) * rcp).rgb;
  vec3 rgbSW = texture2D(tDiffuse, vUv + vec2(-1.0, 1.0) * rcp).rgb;
  vec3 rgbSE = texture2D(tDiffuse, vUv + vec2(1.0, 1.0) * rcp).rgb;
  vec3 rgbM = texture2D(tDiffuse, vUv).rgb;
  vec3 luma = vec3(0.299, 0.587, 0.114);
  float lNW = dot(rgbNW, luma);
  float lNE = dot(rgbNE, luma);
  float lSW = dot(rgbSW, luma);
  float lSE = dot(rgbSE, luma);
  float lM = dot(rgbM, luma);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
  float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
  dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * rcp;
  vec3 rgbA = 0.5 * (texture2D(tDiffuse, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tDiffuse, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 rgbB = rgbA * 0.5 + 0.25 * (texture2D(tDiffuse, vUv + dir * -0.5).rgb + texture2D(tDiffuse, vUv + dir * 0.5).rgb);
  float lB = dot(rgbB, luma);
  gl_FragColor = vec4((lB < lMin || lB > lMax) ? rgbA : rgbB, 1.0);
}
`;

export class PostFX {
  constructor(renderer, quality = {}) {
    this.renderer = renderer;
    this.quality = quality;
    this.enabled = quality.post !== false;
    this.exposure = 1.05;
    this.bloomStrength = 0.62;
    this.night = 0;
    this.time = 0;
    this.quadGeo = new THREE.PlaneGeometry(2, 2);
    this.quad = new THREE.Mesh(this.quadGeo, null);
    this.quad.frustumCulled = false;
    this.postScene = new THREE.Scene();
    this.postScene.add(this.quad);
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.sceneRT = null;
    this.brightRT = null;
    this.blurA = null;
    this.blurB = null;
    this.ldrRT = null;
    this._makeMaterials();
    this.resize();
  }

  _makeMaterials() {
    const base = { depthTest: false, depthWrite: false, toneMapped: false };
    this.brightMat = new THREE.ShaderMaterial({
      ...base,
      vertexShader: quadVert,
      fragmentShader: brightFrag,
      uniforms: {
        tDiffuse: { value: null },
        uThreshold: { value: 0.92 },
        uKnee: { value: 0.55 },
      },
    });
    this.blurMat = new THREE.ShaderMaterial({
      ...base,
      vertexShader: quadVert,
      fragmentShader: blurFrag,
      uniforms: {
        tDiffuse: { value: null },
        uDir: { value: new THREE.Vector2(1, 0) },
        uRes: { value: new THREE.Vector2(1, 1) },
      },
    });
    this.compositeMat = new THREE.ShaderMaterial({
      ...base,
      vertexShader: quadVert,
      fragmentShader: compositeFrag,
      uniforms: {
        tScene: { value: null },
        tBloom: { value: null },
        uExposure: { value: 1.05 },
        uBloom: { value: 0.62 },
        uTime: { value: 0 },
        uNight: { value: 0 },
        uVignette: { value: 0.38 },
        uGrain: { value: 0.02 },
        uChroma: { value: 0.0012 },
      },
    });
    this.fxaaMat = new THREE.ShaderMaterial({
      ...base,
      vertexShader: quadVert,
      fragmentShader: fxaaFrag,
      uniforms: {
        tDiffuse: { value: null },
        uRes: { value: new THREE.Vector2(1, 1) },
      },
    });
  }

  resize() {
    const size = new THREE.Vector2();
    this.renderer.getDrawingBufferSize(size);
    const w = Math.max(2, Math.floor(size.x));
    const h = Math.max(2, Math.floor(size.y));
    if (this.width === w && this.height === h) return;
    this.width = w;
    this.height = h;
    const dispose = (rt) => rt && rt.dispose();
    dispose(this.sceneRT); dispose(this.brightRT); dispose(this.blurA); dispose(this.blurB); dispose(this.ldrRT);
    const hdr = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true };
    this.sceneRT = new THREE.WebGLRenderTarget(w, h, { ...hdr, colorSpace: THREE.NoColorSpace });
    const hw = Math.max(2, Math.floor(w / 2));
    const hh = Math.max(2, Math.floor(h / 2));
    this.brightRT = new THREE.WebGLRenderTarget(hw, hh, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, colorSpace: THREE.NoColorSpace });
    this.blurA = new THREE.WebGLRenderTarget(hw, hh, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, colorSpace: THREE.NoColorSpace });
    this.blurB = new THREE.WebGLRenderTarget(hw, hh, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, colorSpace: THREE.NoColorSpace });
    this.ldrRT = new THREE.WebGLRenderTarget(w, h, { type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, colorSpace: THREE.NoColorSpace });
    this.brightMat.uniforms.uThreshold.value = this.quality.lowEnd ? 1.15 : 0.92;
  }

  _pass(material, target) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.clear();
    this.renderer.render(this.postScene, this.postCam);
  }

  render(scene, camera, dt) {
    this.time += dt;
    const r = this.renderer;
    if (!this.enabled) {
      r.setRenderTarget(null);
      r.render(scene, camera);
      return;
    }
    this.resize();
    r.setRenderTarget(this.sceneRT);
    r.clear();
    r.render(scene, camera);

    // bloom bright pass
    this.brightMat.uniforms.tDiffuse.value = this.sceneRT.texture;
    this._pass(this.brightMat, this.brightRT);

    const hw = this.brightRT.width, hh = this.brightRT.height;
    this.blurMat.uniforms.uRes.value.set(hw, hh);
    let src = this.brightRT;
    let dst = this.blurA;
    for (let i = 0; i < 2; i++) {
      this.blurMat.uniforms.tDiffuse.value = src.texture;
      this.blurMat.uniforms.uDir.value.set(1 + i * 0.6, 0);
      this._pass(this.blurMat, dst);
      src = dst;
      dst = dst === this.blurA ? this.blurB : this.blurA;
      this.blurMat.uniforms.tDiffuse.value = src.texture;
      this.blurMat.uniforms.uDir.value.set(0, 1 + i * 0.6);
      this._pass(this.blurMat, dst);
      src = dst;
      dst = dst === this.blurA ? this.blurB : this.blurA;
    }

    const cm = this.compositeMat.uniforms;
    cm.tScene.value = this.sceneRT.texture;
    cm.tBloom.value = src.texture;
    cm.uExposure.value = this.exposure;
    cm.uBloom.value = this.bloomStrength;
    cm.uTime.value = this.time;
    cm.uNight.value = this.night;
    this._pass(this.compositeMat, this.ldrRT);

    this.fxaaMat.uniforms.tDiffuse.value = this.ldrRT.texture;
    this.fxaaMat.uniforms.uRes.value.set(this.width, this.height);
    this.quad.material = this.fxaaMat;
    r.setRenderTarget(null);
    r.render(this.postScene, this.postCam);
  }
}
