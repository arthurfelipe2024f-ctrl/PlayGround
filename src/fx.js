import * as THREE from 'three';
import { smokeSprite, sparkSprite, rand, clamp, TAU } from './util.js';

/* =====================================================================
   FX — sparks, shards, debris, dust, steam
   ===================================================================== */
export function createFX(scene, camera, renderer, quality = {}) {
  const isLow = !!quality.lowEffects;
  const MAX_SPARKS = isLow ? 380 : 900;
  const MAX_SHARDS = isLow ? 260 : 640;
  const MAX_PUFFS = isLow ? 22 : 40;
  const MAX_DEBRIS = 34;

  const padFloor = (x, z) => (Math.abs(x) < 6.75 && Math.abs(z) < 4.65 ? 0.12 : 0.015);

  /* ---------------- sparks ---------------- */
  const sparkGeo = new THREE.BufferGeometry();
  const sparkPos = new Float32Array(MAX_SPARKS * 3);
  const sparkCol = new Float32Array(MAX_SPARKS * 3);
  const sparkLife = new Float32Array(MAX_SPARKS);
  const sparkSize = new Float32Array(MAX_SPARKS);
  for (let i = 0; i < MAX_SPARKS; i++) {
    sparkPos[i * 3 + 1] = -100;
    sparkLife[i] = 0;
    sparkSize[i] = 1;
    sparkCol[i * 3] = 1;
    sparkCol[i * 3 + 1] = 0.7;
    sparkCol[i * 3 + 2] = 0.3;
  }
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('aColor', new THREE.BufferAttribute(sparkCol, 3));
  sparkGeo.setAttribute('aLife', new THREE.BufferAttribute(sparkLife, 1));
  sparkGeo.setAttribute('aSize', new THREE.BufferAttribute(sparkSize, 1));
  const sparkTex = sparkSprite();
  const sparkMat = new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: sparkTex },
      uPixelRatio: { value: Math.min(renderer.getPixelRatio(), 2) },
    },
    vertexShader: `
      attribute float aLife;
      attribute float aSize;
      attribute vec3 aColor;
      varying float vLife;
      varying vec3 vColor;
      uniform float uPixelRatio;
      void main() {
        vLife = aLife;
        vColor = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPixelRatio * (235.0 / max(0.1, -mv.z)) * (0.35 + aLife * 0.9);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      varying float vLife;
      varying vec3 vColor;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float a = tex.a * clamp(vLife, 0.0, 1.0);
        if (a < 0.003) discard;
        gl_FragColor = vec4(vColor * (0.6 + vLife * 1.4), a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  sparks.frustumCulled = false;
  sparks.renderOrder = 6;
  scene.add(sparks);

  const sparkVel = new Float32Array(MAX_SPARKS * 3);
  const sparkDrag = new Float32Array(MAX_SPARKS);
  let sparkCursor = 0;

  /* ---------------- shards ---------------- */
  const shardGeo = new THREE.TetrahedronGeometry(1, 0);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.08, metalness: 0.25, transparent: true,
    opacity: 0.78, side: THREE.DoubleSide, envMapIntensity: 1.6, depthWrite: false,
  });
  const shardMesh = new THREE.InstancedMesh(shardGeo, shardMat, MAX_SHARDS);
  shardMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  shardMesh.frustumCulled = false;
  shardMesh.castShadow = false;
  shardMesh.renderOrder = 4;
  const shardData = [];
  const dummy = new THREE.Object3D();
  const shardColor = new THREE.Color();
  for (let i = 0; i < MAX_SHARDS; i++) {
    dummy.position.set(0, -100, 0);
    dummy.scale.setScalar(0);
    dummy.updateMatrix();
    shardMesh.setMatrixAt(i, dummy.matrix);
    shardMesh.setColorAt(i, shardColor.setRGB(1, 1, 1));
    shardData.push({
      pos: new THREE.Vector3(0, -100, 0), vel: new THREE.Vector3(),
      quat: new THREE.Quaternion(), ang: new THREE.Vector3(), ttl: 0, scale: 1,
    });
  }
  shardMesh.instanceMatrix.needsUpdate = true;
  if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
  scene.add(shardMesh);
  let shardCursor = 0;
  let shardAlive = 0;

  /* ---------------- puffs (dust / steam / smoke) ---------------- */
  const smokeTex = smokeSprite(21);
  const puffs = [];
  for (let i = 0; i < MAX_PUFFS; i++) {
    const mat = new THREE.SpriteMaterial({
      map: smokeTex, transparent: true, depthWrite: false, opacity: 0,
      color: 0xd8c8b2, blending: THREE.NormalBlending, fog: true,
    });
    const s = new THREE.Sprite(mat);
    s.visible = false;
    s.renderOrder = 3;
    scene.add(s);
    puffs.push({ sprite: s, life: 0, maxLife: 1, rise: 1, size: 1, wind: 0.2, startOpacity: 0.4 });
  }
  let puffCursor = 0;

  function spawnPuff(point, { size = 0.5, opacity = 0.4, life = 1.4, rise = 1.0, color = 0xd8c8b2, wind = 0.15 } = {}) {
    const p = puffs[puffCursor++ % puffs.length];
    p.life = life;
    p.maxLife = life;
    p.rise = rise;
    p.size = size;
    p.startOpacity = opacity;
    p.wind = wind;
    p.sprite.position.copy(point);
    p.sprite.position.x += rand(-0.12, 0.12);
    p.sprite.position.z += rand(-0.12, 0.12);
    p.sprite.material.color.set(color);
    p.sprite.material.opacity = opacity;
    p.sprite.scale.setScalar(size);
    p.sprite.visible = true;
    p.sprite.material.rotation = rand(0, TAU);
    p.sprite.userData.vx = rand(-0.2, 0.2);
    p.sprite.userData.vy = rand(0.25, 0.7) * rise;
    p.sprite.userData.vz = rand(-0.2, 0.2);
  }

  /* ---------------- flashes ---------------- */
  const flashTex = sparkSprite();
  const flashes = [];
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.SpriteMaterial({
      map: flashTex, transparent: true, depthWrite: false, depthTest: true,
      blending: THREE.AdditiveBlending, opacity: 0, color: 0xffd2a0, fog: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    sp.renderOrder = 7;
    scene.add(sp);
    flashes.push({ sprite: sp, life: 0, maxLife: 0.12, size: 0.5 });
  }
  let flashCursor = 0;

  /* ---------------- impact light ---------------- */
  const hitLight = new THREE.PointLight(0xffa860, 0, 4.5, 2);
  hitLight.position.set(0, 2, 0);
  scene.add(hitLight);
  let hitLightEnergy = 0;

  /* ---------------- debris ---------------- */
  const debris = [];

  const api = {
    sparks(point, normal, count = 10, power = 1) {
      const n = normal ? normal.clone().normalize() : new THREE.Vector3(0, 1, 0);
      for (let k = 0; k < count; k++) {
        const i = sparkCursor++ % MAX_SPARKS;
        const i3 = i * 3;
        sparkPos[i3] = point.x + rand(-0.03, 0.03);
        sparkPos[i3 + 1] = point.y + rand(-0.03, 0.03);
        sparkPos[i3 + 2] = point.z + rand(-0.03, 0.03);
        const tangent = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize();
        const v = n.clone().multiplyScalar(rand(0.6, 2.6) * power)
          .add(tangent.multiplyScalar(rand(0.4, 2.2) * power))
          .add(new THREE.Vector3(0, rand(0.2, 1.4), 0));
        sparkVel[i3] = v.x;
        sparkVel[i3 + 1] = v.y;
        sparkVel[i3 + 2] = v.z;
        sparkLife[i] = rand(0.45, 1.0);
        sparkSize[i] = rand(0.03, 0.075) * (0.7 + power * 0.5);
        sparkDrag[i] = rand(1.2, 3.4);
        const warm = Math.random();
        sparkCol[i3] = 1.0;
        sparkCol[i3 + 1] = 0.5 + warm * 0.45;
        sparkCol[i3 + 2] = 0.12 + warm * 0.3;
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkGeo.attributes.aLife.needsUpdate = true;
      sparkGeo.attributes.aSize.needsUpdate = true;
      sparkGeo.attributes.aColor.needsUpdate = true;
      hitLightEnergy = Math.max(hitLightEnergy, power * 1.4);
      hitLight.position.copy(point);
    },

    chips(point, normal, count = 8, color = 0x1c3c5a) {
      const n = normal || new THREE.Vector3(0, 1, 0);
      api.shardBurst(point, n, count, {
        spread: 0.16, speed: 2.4, color, size: 0.028, life: 2.4, gravity: 9.8, flat: true, opacity: 0.9,
      });
    },

    glassDust(point, normal, count = 6) {
      api.chips(point, normal, count, 0xc9e0ea);
      spawnPuff(point, { size: 0.24, opacity: 0.18, life: 0.9, rise: 0.4, color: 0xcfd8dc, wind: 0.1 });
    },

    glassShatter(center, quat, w, h, tint = 0x9fc4d6, count = 26) {
      const col = new THREE.Color(tint).lerp(new THREE.Color(0xdfefff), 0.45);
      for (let i = 0; i < count; i++) {
        const local = new THREE.Vector3(rand(-w / 2, w / 2), rand(-h / 2, h / 2), 0);
        const world = local.clone().applyQuaternion(quat).add(center);
        const n = new THREE.Vector3(0, 0, 1).applyQuaternion(quat);
        api.shardBurst(world, local.clone().normalize().applyQuaternion(quat), 1, {
          spread: 0.02, speed: rand(0.8, 2.6), color: col.getHex(), size: rand(0.025, 0.075),
          life: rand(3.5, 6), gravity: 9.8, flat: true, opacity: 0.75, extra: n,
        });
      }
      spawnPuff(center, { size: Math.max(w, h) * 0.7, opacity: 0.22, life: 1.3, rise: 0.5, color: 0xcfd8dc, wind: 0.25 });
      spawnPuff(center, { size: Math.max(w, h) * 0.35, opacity: 0.3, life: 0.7, rise: 0.2, color: 0xdde8ee, wind: 0.1 });
    },

    shardBurst(point, normal, count, opts = {}) {
      const color = new THREE.Color(opts.color ?? 0xffffff);
      const n = (normal || new THREE.Vector3(0, 1, 0)).clone().normalize();
      for (let k = 0; k < count; k++) {
        const i = shardCursor++ % MAX_SHARDS;
        const d = shardData[i];
        d.pos.copy(point).add(new THREE.Vector3(rand(-0.04, 0.04), rand(-0.02, 0.04), rand(-0.04, 0.04)));
        const tangent = new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize();
        d.vel.copy(n).multiplyScalar(rand(0.3, 1.6) * (opts.speed || 1))
          .add(tangent.multiplyScalar(rand(0.2, 1.8) * (opts.speed || 1)))
          .add(new THREE.Vector3(0, rand(0.5, 2.2), 0));
        if (opts.extra) d.vel.add(opts.extra.clone().multiplyScalar(rand(0.2, 1.4)));
        d.quat.setFromEuler(new THREE.Euler(rand(0, 6), rand(0, 6), rand(0, 6)));
        d.ang.set(rand(-8, 8), rand(-8, 8), rand(-8, 8));
        d.ttl = opts.life ?? rand(2.5, 5);
        d.scale = opts.size ?? rand(0.02, 0.06);
        d.gravity = opts.gravity ?? 9.8;
        d.flat = opts.flat !== false;
        d.opacity = opts.opacity ?? 0.85;
        shardMesh.setColorAt(i, color);
        shardAlive++;
      }
      if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;
    },

    dust(point, size = 0.6, count = 5) {
      for (let i = 0; i < count; i++) {
        spawnPuff(point, {
          size: size * rand(0.5, 1.2),
          opacity: rand(0.12, 0.3),
          life: rand(0.9, 2.0),
          rise: 0.65,
          color: 0xb8a78f,
          wind: 0.3,
        });
      }
    },

    steam(point, scale = 1) {
      spawnPuff(point, {
        size: 0.28 * scale, opacity: 0.2 + Math.random() * 0.14,
        life: 1.9 + Math.random(), rise: 1.0, color: 0xd9d4cd, wind: 0.25,
      });
    },

    flash(point, power = 1) {
      const f = flashes[flashCursor++ % flashes.length];
      f.sprite.position.copy(point);
      f.sprite.visible = true;
      f.life = 0.1;
      f.maxLife = 0.1 + power * 0.05;
      f.size = (0.35 + power * 0.55) * rand(0.8, 1.2);
      f.sprite.scale.setScalar(f.size);
      f.sprite.material.opacity = 0.55 + power * 0.3;
      f.sprite.material.color.setHex(0xffd2a0);
    },

    addDebris(mesh, velocity, spin) {
      mesh.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
      });
      const entry = {
        mesh, vel: velocity.clone(), spin: spin ? spin.clone() : new THREE.Vector3(),
        age: 0, resting: false, radius: 0.18,
        baseQuat: mesh.quaternion.clone(),
      };
      scene.add(mesh);
      debris.push(entry);
      while (debris.length > MAX_DEBRIS) {
        const old = debris.shift();
        scene.remove(old.mesh);
      }
    },

    update(time, dt) {
      // sparks
      let sActive = false;
      for (let i = 0; i < MAX_SPARKS; i++) {
        if (sparkLife[i] <= 0) continue;
        sActive = true;
        const i3 = i * 3;
        sparkLife[i] -= dt * (1.6 + sparkDrag[i] * 0.22);
        sparkVel[i3 + 1] -= 9.8 * 0.55 * dt;
        sparkPos[i3] += sparkVel[i3] * dt;
        sparkPos[i3 + 1] += sparkVel[i3 + 1] * dt;
        sparkPos[i3 + 2] += sparkVel[i3 + 2] * dt;
        const fl = Math.max(0, 1 - sparkDrag[i] * dt);
        sparkVel[i3] *= fl;
        sparkVel[i3 + 1] *= fl;
        sparkVel[i3 + 2] *= fl;
        if (sparkPos[i3 + 1] < 0.14 && Math.abs(sparkPos[i3]) < 8 && Math.abs(sparkPos[i3 + 2]) < 8) {
          sparkPos[i3 + 1] = 0.14;
          sparkVel[i3 + 1] *= -0.32;
        }
        if (sparkLife[i] <= 0) sparkPos[i3 + 1] = -100;
      }
      if (sActive) {
        sparkGeo.attributes.position.needsUpdate = true;
        sparkGeo.attributes.aLife.needsUpdate = true;
      }

      // shards
      if (shardAlive > 0) {
        let alive = 0;
        for (let i = 0; i < MAX_SHARDS; i++) {
          const d = shardData[i];
          if (d.ttl <= 0) continue;
          d.ttl -= dt;
          d.vel.y -= d.gravity * dt;
          d.pos.addScaledVector(d.vel, dt);
          const floor = padFloor(d.pos.x, d.pos.z) + d.scale * 0.5;
          if (d.pos.y < floor) {
            d.pos.y = floor;
            d.vel.y *= -0.28;
            d.vel.x *= 0.7;
            d.vel.z *= 0.7;
            d.ang.multiplyScalar(0.7);
            if (Math.abs(d.vel.y) < 0.2) d.vel.y = 0;
          }
          const e = new THREE.Euler(d.ang.x * dt, d.ang.y * dt, d.ang.z * dt);
          d.quat.multiply(new THREE.Quaternion().setFromEuler(e));
          const fade = clamp(d.ttl / 0.8, 0, 1);
          dummy.position.copy(d.pos);
          dummy.quaternion.copy(d.quat);
          const sc = d.scale * fade;
          dummy.scale.set(sc, sc * (d.flat ? 0.28 : 1), sc);
          dummy.updateMatrix();
          shardMesh.setMatrixAt(i, dummy.matrix);
          if (d.ttl <= 0) {
            dummy.scale.setScalar(0);
            dummy.updateMatrix();
            shardMesh.setMatrixAt(i, dummy.matrix);
            shardAlive--;
          } else alive++;
        }
        // shardAlive bookkeeping handled above crudely; re-count
        shardAlive = alive;
        shardMesh.instanceMatrix.needsUpdate = true;
      }

      // puffs
      for (const p of puffs) {
        if (p.life <= 0) continue;
        p.life -= dt;
        const t = 1 - clamp(p.life / p.maxLife);
        p.sprite.position.x += (p.sprite.userData.vx + p.wind) * dt;
        p.sprite.position.y += p.sprite.userData.vy * dt;
        p.sprite.position.z += p.sprite.userData.vz * dt;
        p.sprite.scale.setScalar(p.size * (0.55 + t * 1.9));
        p.sprite.material.opacity = p.startOpacity * Math.pow(1 - t, 1.6) * smoothOut(t);
        if (p.life <= 0) p.sprite.visible = false;
      }

      // flashes
      for (const f of flashes) {
        if (f.life <= 0) continue;
        f.life -= dt;
        const t = 1 - clamp(f.life / f.maxLife);
        f.sprite.material.opacity = 0.85 * Math.pow(1 - t, 2);
        f.sprite.scale.setScalar(f.size * (1 + t * 1.3));
        if (f.life <= 0) f.sprite.visible = false;
      }
      hitLightEnergy = Math.max(0, hitLightEnergy - dt * 12);
      hitLight.intensity = hitLightEnergy * 9;

      // debris
      for (const d of debris) {
        d.age += dt;
        if (d.resting) continue;
        d.vel.y -= 9.8 * dt;
        d.mesh.position.addScaledVector(d.vel, dt);
        const floor = padFloor(d.mesh.position.x, d.mesh.position.z) + 0.03;
        if (d.mesh.position.y < floor) {
          d.mesh.position.y = floor;
          if (Math.abs(d.vel.y) > 0.7) {
            d.vel.y *= -0.28;
            d.vel.x *= 0.72;
            d.vel.z *= 0.72;
            d.spin.multiplyScalar(0.68);
            if (Math.random() < 0.5) {
              spawnPuff(d.mesh.position, { size: 0.22, opacity: 0.16, life: 0.7, rise: 0.4, color: 0xa99a84 });
            }
          } else {
            d.vel.y = 0;
            d.vel.x *= 0.82;
            d.vel.z *= 0.82;
            d.spin.multiplyScalar(0.9);
            if (d.vel.lengthSq() < 0.04) d.resting = true;
          }
        }
        if (d.spin.lengthSq() > 0.0001) {
          const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(d.spin.x * dt, d.spin.y * dt, d.spin.z * dt));
          d.mesh.quaternion.multiply(q);
        }
      }
    },

    clear() {
      for (const d of debris) {
        scene.remove(d.mesh);
      }
      debris.length = 0;
      for (const d of shardData) d.ttl = 0;
      for (let i = 0; i < MAX_SHARDS; i++) {
        dummy.position.set(0, -100, 0);
        dummy.scale.setScalar(0);
        dummy.updateMatrix();
        shardMesh.setMatrixAt(i, dummy.matrix);
      }
      shardMesh.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < MAX_SPARKS; i++) { sparkLife[i] = 0; sparkPos[i * 3 + 1] = -100; }
      sparkGeo.attributes.aLife.needsUpdate = true;
      sparkGeo.attributes.position.needsUpdate = true;
      for (const p of puffs) { p.life = 0; p.sprite.visible = false; }
      for (const f of flashes) { f.life = 0; f.sprite.visible = false; }
      hitLightEnergy = 0;
    },

    get debrisCount() { return debris.length; },
  };
  return api;
}

function smoothOut(t) {
  return t < 0.12 ? t / 0.12 : 1;
}
