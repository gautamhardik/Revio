/**
 * The crowd: every review is one small character. One instanced mesh draws all of them, and
 * one solver moves them. In "pit" mode they fall, roll and bump into each other. In "place"
 * mode each one springs to the spot a layout gives it.
 */
import * as THREE from 'three';

// Twice the largest scene, because the old characters are still shrinking away when new ones arrive.
export const CAPACITY = 6000;
const GRAVITY = -26;

export const MOOD_COLORS = { negative: '#ff4a38', mixed: '#ffcb1a', positive: '#22cf74', none: '#aeb3cf' };
export const MOOD = { Negative: -1, Mixed: 0, Positive: 1 };

const vertexHead = /* glsl */`
  attribute vec4 aLook;   // mood (-1..1), lit (0..1), seed (0..1), dim (0..1)
  varying vec4 vLook;
  varying vec3 vBody;
`;

// Mood changes the outline as well as the colour, so that colour is never the only cue:
// unhappy characters grow horns, undecided ones are squarish, happy ones are round.
const vertexBody = /* glsl */`
  #include <begin_vertex>
  vLook = aLook;
  vec3 dir = normalize(position);
  vBody = dir;
  float angry = smoothstep(-0.25, -0.9, aLook.x) * aLook.y;
  float unsure = (1.0 - smoothstep(0.0, 0.5, abs(aLook.x))) * aLook.y;
  vec3 side = vec3(abs(dir.x), dir.y, dir.z);
  float horn = smoothstep(0.90, 1.0, dot(side, normalize(vec3(0.56, 0.80, 0.12))));
  transformed += normalize(vec3(sign(dir.x) * 0.35, 1.0, 0.0)) * horn * 0.42 * angry;
  vec3 p4 = dir * dir * dir * dir;
  transformed *= mix(1.0, pow(p4.x + p4.y + p4.z, -0.25) * 0.90, unsure * 0.62);
`;

const fragmentHead = /* glsl */`
  varying vec4 vLook;
  varying vec3 vBody;
  uniform vec3 uNegative, uMixed, uPositive, uNone, uBackdrop;
  uniform float uTime;
  uniform vec2 uGaze;

  float disc(vec2 p, vec2 r) {
    float d = length(p / r) - 1.0;
    float w = fwidth(d);
    return 1.0 - smoothstep(-w, w, d);
  }
  float stroke(float d, float r) {
    float w = fwidth(d);
    return 1.0 - smoothstep(r - w, r + w, abs(d));
  }
`;

const fragmentColor = /* glsl */`
  float mood = vLook.x, lit = vLook.y, seed = vLook.z;
  vec3 skin = mood < 0.0 ? mix(uMixed, uNegative, smoothstep(0.0, 0.7, -mood)) : mix(uMixed, uPositive, smoothstep(0.0, 0.7, mood));
  skin = mix(uNone, skin, lit);
  float rough = 0.32;
  if (vBody.z > 0.0) {
    vec2 f = vBody.xy;
    float beat = fract(uTime * (0.17 + seed * 0.13) + seed * 7.0);
    float open = 1.0 - smoothstep(0.0, 0.012, beat) * (1.0 - smoothstep(0.022, 0.036, beat));
    open = mix(0.10, open, step(0.5, lit));                       // asleep until scored
    vec2 look = uGaze * 0.05;
    vec2 eye = vec2(abs(f.x) - 0.27, f.y - 0.16);
    float white = disc(eye, vec2(0.165, 0.20 * max(open, 0.12)));
    vec2 pupilAt = vec2(abs(f.x) - 0.27, f.y - 0.16) - vec2(look.x * sign(f.x), look.y);
    float pupil = disc(pupilAt, vec2(0.088, 0.112 * max(open, 0.10)));
    float glint = disc(vec2(f.x - sign(f.x) * 0.27 - look.x + 0.03, f.y - 0.205 - look.y), vec2(0.028)) * step(0.5, open);

    float happy = smoothstep(0.2, 0.9, mood), angry = smoothstep(0.2, 0.9, -mood);
    float bend = (happy - angry) * 2.1;
    float mouthY = f.y + 0.24 + happy * 0.10 + angry * 0.03 - bend * f.x * f.x + (1.0 - happy - angry) * 0.035 * sin(f.x * 24.0);
    float width = 1.0 - smoothstep(0.215, 0.235, abs(f.x));
    float mouth = stroke(mouthY, 0.026) * width;
    float grin = happy * width * step(0.0, mouthY) * step(f.y, -0.235);
    mouth = max(mouth, grin) * lit;
    vec2 brow = vec2(abs(f.x) - 0.27, f.y - 0.385);
    float brows = stroke(brow.y - brow.x * 0.62, 0.036) * (1.0 - smoothstep(0.16, 0.18, abs(brow.x))) * angry * lit;
    float cheeks = disc(vec2(abs(f.x) - 0.50, f.y + 0.09), vec2(0.105, 0.07)) * happy * 0.55 * lit;

    vec3 ink = vec3(0.022, 0.016, 0.055);
    skin = mix(skin, vec3(1.0, 0.36, 0.42), cheeks);
    skin = mix(skin, vec3(1.0), white * step(0.5, lit));
    skin = mix(skin, ink, max(max(pupil, mouth), brows));
    skin = mix(skin, vec3(1.0), glint * step(0.5, lit));
  }
  diffuseColor.rgb = mix(skin, uBackdrop, vLook.w * 0.72);
`;

const color = hex => ({ value: new THREE.Color(hex) });

export function createCharacterMaterial(uniforms) {
  const material = new THREE.MeshPhysicalMaterial({ roughness: 0.34, clearcoat: 0.75, clearcoatRoughness: 0.22, envMapIntensity: 0.75 });
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${vertexHead}`).replace('#include <begin_vertex>', vertexBody);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${fragmentHead}`).replace('#include <color_fragment>', fragmentColor);
  };
  return material;
}

export function createCharacterUniforms() {
  return {
    uNegative: color(MOOD_COLORS.negative), uMixed: color(MOOD_COLORS.mixed), uPositive: color(MOOD_COLORS.positive),
    uNone: color(MOOD_COLORS.none), uBackdrop: color('#3d5afe'), uTime: { value: 0 }, uGaze: { value: new THREE.Vector2() }
  };
}

const damp = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt));

export class Crowd {
  constructor(scene, uniforms) {
    this.uniforms = uniforms;
    this.detailed = new THREE.SphereGeometry(1, 40, 28);
    this.simple = new THREE.SphereGeometry(1, 20, 14);
    this.look = new THREE.InstancedBufferAttribute(new Float32Array(CAPACITY * 4), 4).setUsage(THREE.DynamicDrawUsage);
    for (const geometry of [this.detailed, this.simple]) geometry.setAttribute('aLook', this.look);
    this.mesh = new THREE.InstancedMesh(this.detailed, createCharacterMaterial(uniforms), CAPACITY);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);

    const f = n => new Float32Array(CAPACITY * n);
    this.pos = f(3); this.vel = f(3); this.goal = f(3);
    this.radius = f(1); this.goalRadius = f(1);
    this.goalLook = f(4);
    this.roll = f(1); this.squash = f(1); this.squashVel = f(1); this.wait = f(1); this.hop = f(1);
    this.keys = new Array(CAPACITY).fill(null);
    this.index = new Map();
    this.free = Array.from({ length: CAPACITY }, (_, i) => CAPACITY - 1 - i);
    this.mode = 'place';
    this.pit = { minX: -8, maxX: 8, minZ: -1.4, maxZ: 1.4, floor: 0, radius: 0 };
    this.pointer = null;       // world position that pushes characters away
    this.pitch = 0;            // tilts every face towards the camera
    this.hovered = -1;
    this.onImpact = null;
    this.calm = false;         // reduced motion: jump straight to the goal
    this.high = 0;
  }

  get count() { return this.index.size; }

  /**
   * items: [{ key, mood, lit, dim, x, y, z, r }]. Characters with a known key move to their
   * new place; new ones start at spawn(i); the others shrink away.
   */
  arrange(items, { mode = 'place', spawn, stagger = 0.35 } = {}) {
    this.mode = mode;
    const wanted = new Set(items.map(item => item.key));
    for (const [key, slot] of this.index) if (!wanted.has(key)) this.dismiss(key, slot);
    items.forEach((item, i) => {
      let slot = this.index.get(item.key);
      if (slot === undefined) {
        slot = this.free.pop();
        if (slot === undefined) return;
        this.index.set(item.key, slot);
        this.keys[slot] = item.key;
        const [x, y, z] = spawn ? spawn(i, item) : [item.x, item.y + 9 + Math.random() * 4, item.z];
        this.pos.set([x, y, z], slot * 3);
        this.vel.fill(0, slot * 3, slot * 3 + 3);
        this.radius[slot] = this.calm ? item.r : 0.001;
        this.look.array.set([item.mood, item.lit ?? 1, Math.random(), item.dim ?? 0], slot * 4);
        this.roll[slot] = 0;
      }
      this.goalRadius[slot] = item.r;
      this.goalLook.set([item.mood, item.lit ?? 1, 0, item.dim ?? 0], slot * 4);
      if (mode === 'place') {
        const moved = Math.hypot(this.goal[slot * 3] - item.x, this.goal[slot * 3 + 1] - item.y, this.goal[slot * 3 + 2] - item.z) > 0.02;
        this.goal.set([item.x, item.y, item.z], slot * 3);
        if (moved) {
          this.wait[slot] = this.calm ? 0 : Math.random() * stagger;
          this.hop[slot] = 1;
        }
        if (this.calm) this.pos.set([item.x, item.y, item.z], slot * 3);
      }
    });
    this.high = 0;
    for (const slot of this.index.values()) this.high = Math.max(this.high, slot + 1);
    this.high = Math.max(this.high, this.dyingHigh || 0);
    this.useDetail(items.length <= 420);
  }

  useDetail(detailed) {
    this.mesh.geometry = detailed ? this.detailed : this.simple;
  }

  dismiss(key, slot) {
    this.index.delete(key);
    this.keys[slot] = null;
    this.goalRadius[slot] = 0;
    this.dyingHigh = Math.max(this.dyingHigh || 0, slot + 1);
    (this.dying ||= new Set()).add(slot);
  }

  /** Changes how known characters feel without moving them. */
  setLook(key, { mood, lit = 1, dim = 0 }) {
    const slot = this.index.get(key);
    if (slot === undefined) return;
    this.goalLook.set([mood, lit, 0, dim], slot * 4);
    this.squashVel[slot] += 5;
  }

  rename(from, to) {
    const slot = this.index.get(from);
    if (slot === undefined) return;
    this.index.delete(from);
    this.index.set(to, slot);
    this.keys[slot] = to;
  }

  kick(key, y = 6) {
    const slot = this.index.get(key);
    if (slot === undefined || this.calm) return;
    this.vel[slot * 3 + 1] += y;
    this.squashVel[slot] += 6;
  }

  /** Throws everyone near a point. */
  burst(x, y, strength = 9) {
    for (const slot of this.index.values()) {
      const dx = this.pos[slot * 3] - x, dy = this.pos[slot * 3 + 1] - y;
      const reach = Math.max(0, 1 - Math.hypot(dx, dy) / 3.2);
      this.vel[slot * 3] += dx * reach * strength * 0.5;
      this.vel[slot * 3 + 1] += reach * strength;
    }
  }

  step(dt) {
    const { pos, vel, goal, radius, goalRadius, squash, squashVel, wait, hop, roll } = this;
    const look = this.look.array;
    if (this.mode === 'pit') this.stepPit(dt);
    for (let i = 0; i < this.high; i++) {
      if (this.keys[i] === null && radius[i] === 0) continue;
      const a = i * 3;
      radius[i] = this.calm ? goalRadius[i] : damp(radius[i], goalRadius[i], this.keys[i] === null ? 14 : 9, dt);
      if (this.keys[i] === null && radius[i] < 0.004) {
        radius[i] = 0;
        if (this.dying?.delete(i)) this.free.push(i);
        continue;
      }
      const l = i * 4;
      for (const c of [0, 1, 3]) look[l + c] = damp(look[l + c], this.goalLook[l + c], 9, dt);

      if (this.mode === 'place' && this.keys[i] !== null) {
        if (wait[i] > 0) wait[i] -= dt;
        else {
          if (hop[i]) { vel[a + 1] += 3.2 + Math.random() * 2.4; squashVel[i] += 4; hop[i] = 0; }
          for (let c = 0; c < 3; c++) {
            const pull = (goal[a + c] - pos[a + c]) * (c === 1 ? 46 : 34) - vel[a + c] * (c === 1 ? 7.5 : 9);
            vel[a + c] += pull * dt;
            pos[a + c] += vel[a + c] * dt;
          }
          // Lands on its spot instead of sinking through it.
          if (pos[a + 1] < goal[a + 1] && vel[a + 1] < 0) {
            if (vel[a + 1] < -2.5) squashVel[i] -= vel[a + 1] * 0.55;
            pos[a + 1] = goal[a + 1];
            vel[a + 1] *= -0.32;
          }
        }
        roll[i] = damp(roll[i], -vel[a] * 0.05, 10, dt);
      }
      // A damped spring for squash and stretch.
      squashVel[i] += (-squash[i] * 260 - squashVel[i] * 13) * dt;
      squash[i] = Math.max(-0.35, Math.min(0.35, squash[i] + squashVel[i] * dt));
    }
  }

  stepPit(dt) {
    const { pos, vel, radius, roll, pit, pointer } = this;
    const slots = this.pitSlots ||= [];
    slots.length = 0;
    let largest = 0.05;
    for (const slot of this.index.values()) { slots.push(slot); largest = Math.max(largest, radius[slot], this.goalRadius[slot]); }
    for (const i of slots) {
      const a = i * 3;
      vel[a + 1] += GRAVITY * dt;
      if (pointer) {
        const dx = pos[a] - pointer.x, dy = pos[a + 1] - pointer.y, d = Math.hypot(dx, dy) + 0.001;
        const reach = 1.15 + radius[i];
        if (d < reach) {
          const force = (1 - d / reach) * 95 * dt;
          vel[a] += (dx / d) * force + pointer.vx * 0.05;
          vel[a + 1] += (dy / d) * force * 1.2 + Math.max(0, pointer.vy) * 0.05;
        }
      }
      vel[a] *= 0.996; vel[a + 2] *= 0.985;
      vel[a + 1] = Math.max(-15, vel[a + 1]);
      for (let c = 0; c < 3; c++) pos[a + c] += vel[a + c] * dt;
    }
    // Neighbours come from a hash grid, so thousands of characters stay cheap.
    const size = largest * 2.05;
    const cell = (x, y, z) => ((x * 73856093) ^ (y * 19349663) ^ (z * 83492791)) & 8191;
    const heads = this.heads ||= new Int32Array(8192);
    const next = this.next ||= new Int32Array(CAPACITY);
    for (let pass = 0; pass < 3; pass++) {
      heads.fill(-1);
      for (const i of slots) {
        const h = cell(Math.floor(pos[i * 3] / size), Math.floor(pos[i * 3 + 1] / size), Math.floor(pos[i * 3 + 2] / size));
        next[i] = heads[h];
        heads[h] = i;
      }
      for (const i of slots) {
        const a = i * 3;
        const cx = Math.floor(pos[a] / size), cy = Math.floor(pos[a + 1] / size), cz = Math.floor(pos[a + 2] / size);
        for (let x = cx - 1; x <= cx + 1; x++) for (let y = cy - 1; y <= cy + 1; y++) for (let z = cz - 1; z <= cz + 1; z++) {
          for (let j = heads[cell(x, y, z)]; j !== -1; j = next[j]) {
            if (j <= i) continue;
            const b = j * 3;
            const dx = pos[b] - pos[a], dy = pos[b + 1] - pos[a + 1], dz = pos[b + 2] - pos[a + 2];
            const reach = radius[i] + radius[j];
            const d2 = dx * dx + dy * dy + dz * dz;
            if (d2 >= reach * reach || d2 === 0) continue;
            const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, nz = dz / d;
            const push = (reach - d) * 0.42;
            pos[a] -= nx * push; pos[a + 1] -= ny * push; pos[a + 2] -= nz * push;
            pos[b] += nx * push; pos[b + 1] += ny * push; pos[b + 2] += nz * push;
            const speed = (vel[b] - vel[a]) * nx + (vel[b + 1] - vel[a + 1]) * ny + (vel[b + 2] - vel[a + 2]) * nz;
            if (speed < 0) {
              const impulse = -speed * 0.56;
              vel[a] -= nx * impulse; vel[a + 1] -= ny * impulse; vel[a + 2] -= nz * impulse;
              vel[b] += nx * impulse; vel[b + 1] += ny * impulse; vel[b + 2] += nz * impulse;
              if (speed < -5 && pass === 0) { this.squashVel[i] += 2; this.squashVel[j] += 2; }
            }
          }
        }
      }
      for (const i of slots) {
        const a = i * 3, r = radius[i];
        if (pos[a + 1] < pit.floor + r) {
          pos[a + 1] = pit.floor + r;
          if (vel[a + 1] < 0) {
            if (vel[a + 1] < -4) { this.squashVel[i] -= vel[a + 1] * 0.45; this.onImpact?.(-vel[a + 1]); }
            vel[a + 1] *= vel[a + 1] < -1.2 ? -0.36 : 0;
          }
          vel[a] *= 0.97; vel[a + 2] *= 0.97;
        }
        if (pit.radius) {
          // Above the jar they are inside the neck of the funnel.
          const d = Math.hypot(pos[a], pos[a + 2]), limit = (pos[a + 1] < pit.height ? pit.radius : Math.max(pit.neck, r)) - r;
          if (d > limit) {
            const nx = pos[a] / d, nz = pos[a + 2] / d, out = vel[a] * nx + vel[a + 2] * nz;
            pos[a] = nx * limit; pos[a + 2] = nz * limit;
            if (out > 0) { vel[a] -= nx * out * 1.3; vel[a + 2] -= nz * out * 1.3; }
          }
        } else {
          if (pos[a] < pit.minX + r) { pos[a] = pit.minX + r; vel[a] = Math.abs(vel[a]) * 0.5; }
          if (pos[a] > pit.maxX - r) { pos[a] = pit.maxX - r; vel[a] = -Math.abs(vel[a]) * 0.5; }
          if (pos[a + 2] < pit.minZ + r) { pos[a + 2] = pit.minZ + r; vel[a + 2] *= -0.3; }
          if (pos[a + 2] > pit.maxZ - r) { pos[a + 2] = pit.maxZ - r; vel[a + 2] *= -0.3; }
        }
      }
    }
    // They roll with their movement, but like to come to rest the right way up.
    for (const i of slots) {
      roll[i] -= (vel[i * 3] / Math.max(0.12, radius[i])) * dt * 0.55;
      roll[i] = damp(roll[i], Math.round(roll[i] / (Math.PI * 2)) * Math.PI * 2, 1.6, dt);
    }
  }

  /** Writes the instance matrices. Called once per drawn frame. */
  draw(time, gaze) {
    this.uniforms.uTime.value = time;
    const m = this.mesh.instanceMatrix.array;
    const { pos, radius, roll, squash } = this;
    const look = this.look.array;
    for (let i = 0; i < this.high; i++) {
      const o = i * 16;
      let r = radius[i];
      if (r === 0) { m.fill(0, o, o + 16); m[o + 15] = 1; continue; }
      const a = i * 3, seed = look[i * 4 + 2];
      if (i === this.hovered) r *= 1.22;
      r *= 1 - look[i * 4 + 3] * 0.42;
      const breathe = this.calm ? 0 : Math.sin(time * 2.2 + seed * 40) * 0.018;
      const q = squash[i] + breathe;
      const sx = r * (1 + q * 0.6), sy = r * (1 - q);
      const yaw = Math.max(-0.7, Math.min(0.7, (gaze.x - pos[a]) * 0.09)) + (seed - 0.5) * 0.3;
      const tilt = -this.pitch + Math.max(-0.4, Math.min(0.4, (pos[a + 1] - gaze.y) * 0.05));
      const cz = Math.cos(roll[i]), sz = Math.sin(roll[i]), cy = Math.cos(yaw), sn = Math.sin(yaw), cx = Math.cos(tilt), sxn = Math.sin(tilt);
      // Rotation = Rz(roll) * Rx(tilt) * Ry(yaw), then scale.
      const y00 = cy, y02 = sn, y10 = sxn * sn, y11 = cx, y12 = -sxn * cy, y20 = -cx * sn, y21 = sxn, y22 = cx * cy;
      m[o] = (cz * y00 - sz * y10) * sx; m[o + 1] = (sz * y00 + cz * y10) * sx; m[o + 2] = y20 * sx; m[o + 3] = 0;
      m[o + 4] = -sz * y11 * sy; m[o + 5] = cz * y11 * sy; m[o + 6] = y21 * sy; m[o + 7] = 0;
      m[o + 8] = (cz * y02 - sz * y12) * sx; m[o + 9] = (sz * y02 + cz * y12) * sx; m[o + 10] = y22 * sx; m[o + 11] = 0;
      m[o + 12] = pos[a]; m[o + 13] = pos[a + 1] - (q > 0 ? q * r : 0); m[o + 14] = pos[a + 2]; m[o + 15] = 1;
    }
    this.mesh.count = this.high;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.look.needsUpdate = true;
  }

  /** The character under a screen position, or null. */
  pick(x, y, project) {
    let best = null, bestDepth = Infinity;
    for (const [key, slot] of this.index) {
      const a = slot * 3;
      const spot = project(this.pos[a], this.pos[a + 1], this.pos[a + 2], this.radius[slot]);
      if (Math.hypot(spot.x - x, spot.y - y) < Math.max(spot.r, 9) && spot.depth < bestDepth) {
        best = key;
        bestDepth = spot.depth;
      }
    }
    return best;
  }
}
