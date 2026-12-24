/** The things on stage: the balance, the jar with its funnel, and the round trays. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createCharacterMaterial, MOOD_COLORS } from './crowd.js';

const toy = (color, more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25, envMapIntensity: 0.8, ...more });
const solid = mesh => { mesh.castShadow = true; mesh.receiveShadow = true; return mesh; };
const lathe = (points, material, segments = 72) => solid(new THREE.Mesh(new THREE.LatheGeometry(points.map(p => new THREE.Vector2(...p)), segments), material));

/** A group that springs up from the floor when shown. */
export class Prop {
  constructor(stage) {
    this.stage = stage;
    this.group = new THREE.Group();
    this.group.visible = false;
    this.size = 0;
    this.speed = 0;
    this.goal = 0;
    stage.scene.add(this.group);
    stage.updates.add(dt => this.tick(dt));
  }
  show(on = true) { this.goal = on ? 1 : 0; }
  tick(dt) {
    if (this.stage.crowd.calm) { this.size = this.goal; this.speed = 0; }
    this.speed += ((this.goal - this.size) * 150 - this.speed * (this.goal ? 13 : 24)) * dt;
    this.size = Math.max(0, this.size + this.speed * dt);
    this.group.visible = this.size > 0.01;
    this.group.scale.setScalar(Math.max(0.001, this.size));
    if (this.group.visible) this.update?.(dt);
  }
}

// ---------------------------------------------------------------------------
// The balance
// ---------------------------------------------------------------------------
const PIVOT = 4.5, ARM = 3.15, DROP = 2.55, PAN = 1.55;
const logistic = x => 1 / (1 + Math.exp(-x));

function labelTexture(lines, ink) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const font = (size, face) => `${size}px ${face}`;
  context.font = font(84, '"Bagel Fat One"');
  const width = Math.ceil(Math.max(context.measureText(lines[0]).width, 120)) + 48;
  canvas.width = width;
  canvas.height = 176;
  context.textAlign = 'center';
  context.fillStyle = ink;
  context.font = font(84, '"Bagel Fat One"');
  context.fillText(lines[0], width / 2, 88);
  context.font = `700 48px Onest`;
  context.globalAlpha = 0.78;
  context.fillText(lines[1], width / 2, 148);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { texture, aspect: width / 176 };
}

export class Balance extends Prop {
  constructor(stage) {
    super(stage);
    const wood = toy('#fff3dc'), steel = toy('#2a2358'), brass = toy('#ffce3a', { metalness: 0.25, roughness: 0.28 });
    this.group.add(
      lathe([[0, 0], [1.75, 0], [1.75, 0.16], [1.6, 0.34], [0.62, 0.5], [0.3, 0.9], [0.2, 1.6], [0.17, 3.4], [0.24, PIVOT], [0, PIVOT + 0.1]], steel)
    );

    // The dial shows the probability and the three zones the triage rules use.
    this.dial = new THREE.Group();
    this.dial.position.set(0, 1.05, 0.62);
    const angle = p => Math.PI * (1 - p);
    [[0, 0.4, MOOD_COLORS.negative], [0.4, 0.6, MOOD_COLORS.mixed], [0.6, 1, MOOD_COLORS.positive]].forEach(([from, to, color]) => {
      const start = angle(to) + 0.03, length = (to - from) * Math.PI - 0.06;
      const shape = new THREE.Shape();
      shape.absarc(0, 0, 1.28, start, start + length, false);
      shape.absarc(0, 0, 0.86, start + length, start, true);
      this.dial.add(solid(new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 40 }), toy(color))));
    });
    this.needle = new THREE.Group();
    const hand = solid(new THREE.Mesh(new THREE.ConeGeometry(0.085, 1.12, 20), wood));
    hand.position.y = 0.52;
    this.needle.add(hand, solid(new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 18), wood)));
    this.needle.position.z = 0.2;
    this.dial.add(this.needle);
    this.group.add(this.dial);

    this.beam = new THREE.Group();
    this.beam.position.y = PIVOT;
    const bar = solid(new THREE.Mesh(new RoundedBoxGeometry(ARM * 2 + 0.5, 0.3, 0.34, 5, 0.14), brass));
    const ends = [-ARM, ARM].map(x => {
      const knob = solid(new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 20), steel));
      knob.position.x = x;
      return knob;
    });
    this.beam.add(bar, ...ends);
    this.group.add(this.beam);

    const string = new THREE.CylinderGeometry(0.022, 0.022, 1, 8);
    this.pans = [-1, 1].map(side => {
      const pan = new THREE.Group();
      pan.add(lathe([[0, 0], [PAN - 0.1, 0], [PAN, 0.08], [PAN + 0.06, 0.24], [PAN - 0.02, 0.24], [PAN - 0.09, 0.12], [0, 0.1]], toy(side < 0 ? '#ff8a7d' : '#7fe9b0')));
      for (const turn of [0, 1, 1.5].map(k => k * Math.PI)) {
        const from = new THREE.Vector3(Math.cos(turn) * PAN, 0.22, Math.sin(turn) * PAN), to = new THREE.Vector3(0, DROP, 0);
        const line = new THREE.Mesh(string, steel);
        line.position.copy(from).lerp(to, 0.5);
        line.scale.y = from.distanceTo(to);
        line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
        pan.add(line);
      }
      this.group.add(pan);
      return pan;
    });

    // The review itself sits on top and watches.
    this.hero = solid(new THREE.Mesh(new THREE.SphereGeometry(0.82, 64, 44), createCharacterMaterial(stage.uniforms)));
    this.heroLook = new THREE.InstancedBufferAttribute(new Float32Array([0, 0, 0.4, 0]), 4);
    this.hero.geometry.setAttribute('aLook', new THREE.BufferAttribute(new Float32Array(this.hero.geometry.attributes.position.count * 4), 4));
    this.group.add(this.hero);
    this.heroNow = { mood: 0, lit: 0, squash: 0, speed: 0 };

    this.blocks = [];
    this.tilt = 0; this.tiltSpeed = 0;
    this.total = 0;
    this.probability = 0.5; this.shown = 0.5;
    this.lit = 0;
  }

  /** Puts a scored review on the balance. Every block is one term of the model's sum. */
  weigh(result, { onLand, onDone } = {}) {
    this.clear();
    const p = Math.min(0.9999, Math.max(0.0001, result.positive_probability));
    this.target = Math.log(p / (1 - p));
    const cues = result.word_contributions.map(cue => ({ text: cue.ngram_type === 'char' ? `…${cue.term}…` : cue.term, weight: cue.weight }));
    const rest = this.target - cues.reduce((sum, cue) => sum + cue.weight, 0);
    cues.sort((a, b) => Math.abs(b.weight) - Math.abs(a.weight));
    if (Math.abs(rest) > 0.005) cues.push({ text: 'the rest', weight: rest, rest: true });
    const heaviest = Math.max(...cues.map(cue => Math.abs(cue.weight)));

    this.pans.forEach((pan, i) => {
      const side = i ? 1 : -1;
      const mine = cues.filter(cue => Math.sign(cue.weight) === side);
      const made = mine.map(cue => this.makeBlock(cue, heaviest));
      // Widest rows go at the bottom, so that the pile looks (and is) stable.
      const rows = [];
      made.sort((a, b) => b.w - a.w).forEach(block => {
        const row = rows.find(r => r.width + block.w + 0.05 <= PAN * 1.75);
        if (row) { row.blocks.push(block); row.width += block.w + 0.05; } else rows.push({ blocks: [block], width: block.w });
      });
      rows.sort((a, b) => b.width - a.width);
      let y = 0.12;
      rows.forEach(row => {
        const height = Math.max(...row.blocks.map(b => b.h));
        let x = -row.width / 2;
        row.blocks.forEach(block => {
          block.rest = y + block.h / 2;
          block.group.position.set(x + block.w / 2, block.rest + 9, 0);
          block.group.rotation.z = (Math.random() - 0.5) * 0.09;
          block.lean = (Math.random() - 0.5) * 0.05;
          x += block.w + 0.05;
          pan.add(block.group);
        });
        y += height + 0.015;
      });
      this.blocks.push(...made);
    });
    // The heaviest words land first; "the rest" comes last.
    this.blocks.sort((a, b) => (a.cue.rest ? 1 : 0) - (b.cue.rest ? 1 : 0) || Math.abs(b.cue.weight) - Math.abs(a.cue.weight));
    this.blocks.forEach((block, i) => { block.wait = 0.25 + i * 0.24; });
    this.finalMood = { Positive: 1, Mixed: 0, Negative: -1 }[result.display_sentiment ?? result.sentiment];
    this.finalProbability = result.positive_probability;
    this.pending = this.blocks.length;
    this.onLand = onLand;
    this.onDone = onDone;
    if (this.stage.crowd.calm || !this.blocks.length) this.finish();
  }

  makeBlock(cue, heaviest) {
    const { texture, aspect } = labelTexture([cue.text, `${cue.weight > 0 ? '+' : '−'}${Math.abs(cue.weight).toFixed(2)}`], cue.rest ? '#ffffff' : '#170f33');
    const h = 0.44 + 0.34 * Math.sqrt(Math.abs(cue.weight) / heaviest);
    const labelH = Math.min(h * 0.86, 0.62);
    const w = Math.min(PAN * 1.72, Math.max(0.62, labelH * aspect + 0.08));
    const group = new THREE.Group();
    const color = cue.rest ? '#4b4380' : cue.weight > 0 ? '#3be08a' : '#ff6a59';
    group.add(solid(new THREE.Mesh(new RoundedBoxGeometry(w, h, 0.72, 4, 0.1), toy(color))));
    const label = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w, labelH * aspect), Math.min(labelH, w / aspect)), new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }));
    label.position.z = 0.366;
    group.add(label);
    return { cue, group, w, h, speed: 0, landed: false };
  }

  clear() {
    for (const block of this.blocks) {
      block.group.removeFromParent();
      block.group.traverse(o => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
    }
    this.blocks = [];
    this.pending = 0;
    this.total = 0;
    this.probability = 0.5;
    this.lit = 0;
    this.finalMood = null;
  }

  finish() {
    for (const block of this.blocks) { block.landed = true; block.wait = 0; block.group.position.y = block.rest; }
    this.total = this.target ?? 0;
    this.settle();
  }

  settle() {
    this.pending = 0;
    this.probability = this.finalProbability;
    this.lit = 1;
    this.heroNow.speed += 7;
    const done = this.onDone;
    this.onDone = null;
    done?.();
  }

  update(dt) {
    for (const block of this.blocks) {
      if (block.wait > 0) { block.wait -= dt; block.group.visible = block.wait <= 0; continue; }
      const { position, rotation } = block.group;
      if (position.y > block.rest || block.speed > 0) {
        block.speed -= 34 * dt;
        position.y += block.speed * dt;
        if (position.y <= block.rest) {
          position.y = block.rest;
          if (!block.landed) {
            block.landed = true;
            this.total += block.cue.weight;
            this.probability = logistic(this.total);
            this.lit = 1;
            this.tiltSpeed -= Math.sign(block.cue.weight) * Math.min(1.4, Math.abs(block.cue.weight) * 1.6 + 0.2);
            this.heroNow.speed += 3;
            this.stage.shake = Math.min(1, this.stage.shake + Math.abs(block.cue.weight) * 0.5);
            this.onLand?.(block.cue);
            if (--this.pending === 0) this.settle();
          }
          block.speed = block.speed < -2 ? -block.speed * 0.24 : 0;
        }
      }
      if (block.landed) rotation.z += (block.lean * 0.3 - rotation.z) * Math.min(1, 9 * dt);
    }

    const goal = -Math.tanh(this.total * 0.55) * 0.34;
    if (this.stage.crowd.calm) { this.tilt = goal; this.tiltSpeed = 0; }
    this.tiltSpeed += ((goal - this.tilt) * 42 - this.tiltSpeed * 3.4) * dt;
    this.tilt += this.tiltSpeed * dt;
    this.beam.rotation.z = this.tilt;
    this.pans.forEach((pan, i) => {
      const x = (i ? 1 : -1) * ARM;
      pan.position.set(Math.cos(this.tilt) * x, PIVOT + Math.sin(this.tilt) * x - DROP, 0);
      pan.rotation.z = -this.tiltSpeed * 0.06;
    });
    this.shown += (this.probability - this.shown) * Math.min(1, 8 * dt);
    this.needle.rotation.z = Math.PI * (0.5 - this.shown);

    const hero = this.heroNow;
    const undecided = this.probability >= 0.4 && this.probability <= 0.6;
    const mood = this.pending === 0 && this.finalMood != null ? this.finalMood : undecided ? 0 : (this.probability - 0.5) * 2;
    hero.mood += (mood - hero.mood) * Math.min(1, 7 * dt);
    hero.lit += (this.lit - hero.lit) * Math.min(1, 7 * dt);
    hero.speed += (-hero.squash * 200 - hero.speed * 9) * dt;
    hero.squash = Math.max(-0.3, Math.min(0.3, hero.squash + hero.speed * dt));
    const look = this.hero.geometry.attributes.aLook;
    for (let i = 0; i < look.count; i++) look.setXYZW(i, hero.mood, hero.lit, 0.4, 0);
    look.needsUpdate = true;
    this.hero.scale.set(1 + hero.squash * 0.6, 1 - hero.squash, 1 + hero.squash * 0.6);
    this.hero.position.y = PIVOT + 0.15 + 0.80 * (1 - hero.squash);
    this.hero.rotation.set(0.05, Math.max(-0.5, Math.min(0.5, this.stage.gaze.x * 0.06)), this.tilt * 0.7);
  }
}

// ---------------------------------------------------------------------------
// The jar
// ---------------------------------------------------------------------------
export const JAR = { radius: 2.7, height: 5.4 };

export class Jar extends Prop {
  constructor(stage) {
    super(stage);
    const glass = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, roughness: 0.05, clearcoat: 1, envMapIntensity: 1.5, side: THREE.DoubleSide, depthWrite: false });
    const r = JAR.radius + 0.08, h = JAR.height;
    const wall = lathe([[0, 0.02], [r - 0.1, 0.02], [r, 0.14], [r, h], [r + 0.16, h + 0.1], [r + 0.1, h + 0.2]], glass, 96);
    wall.castShadow = false;
    wall.renderOrder = 2;
    const rim = solid(new THREE.Mesh(new THREE.TorusGeometry(r + 0.08, 0.1, 18, 96), toy('#ffffff')));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = h + 0.1;
    const base = lathe([[0, 0], [r + 0.2, 0], [r + 0.2, 0.05], [r, 0.09], [0, 0.09]], toy('#2a2358'), 96);
    this.funnel = new THREE.Group();
    const orange = toy('#ffe14a', { side: THREE.DoubleSide });
    this.funnel.add(lathe([[0.62, 0], [0.62, 0.7], [2.1, 2.0], [2.2, 2.06], [2.26, 2.0], [0.72, 0.62], [0.7, 0]], orange, 96));
    this.funnel.position.y = h + 1.15;
    this.funnel.children[0].receiveShadow = false;
    this.group.add(wall, rim, base, this.funnel);
    this.pouring = 0;
  }
  update() {
    const t = this.stage.time;
    this.funnel.rotation.z = this.pouring * Math.sin(t * 26) * 0.035;
    this.funnel.position.y = JAR.height + 1.15 + this.pouring * Math.abs(Math.sin(t * 13)) * 0.07;
  }
}

// ---------------------------------------------------------------------------
// Trays and columns
// ---------------------------------------------------------------------------
export class Trays extends Prop {
  constructor(stage) {
    super(stage);
    this.trays = [];
  }
  /** spots: [{ x, z, r, color }] */
  place(spots) {
    while (this.trays.length < spots.length) {
      const tray = lathe([[0, 0], [0.98, 0], [1.0, 0.02], [1.0, 0.1], [0.98, 0.12], [0.965, 0.12], [0.95, 0.045], [0, 0.04]], toy('#ffffff'), 96);
      tray.scale.setScalar(0.001);
      this.group.add(tray);
      this.trays.push({ mesh: tray, now: { x: 0, z: 0, r: 0 }, goal: { x: 0, z: 0, r: 0 } });
    }
    this.trays.forEach((tray, i) => {
      const spot = spots[i];
      if (spot) {
        if (tray.now.r < 0.05) Object.assign(tray.now, { x: spot.x, z: spot.z });
        tray.goal = { x: spot.x, z: spot.z, r: spot.r };
        tray.mesh.material.color.set(spot.color);
      } else tray.goal = { ...tray.goal, r: 0 };
    });
  }
  update(dt) {
    for (const tray of this.trays) {
      const k = this.stage.crowd.calm ? 1 : 1 - Math.exp(-7 * dt);
      for (const key of ['x', 'z', 'r']) tray.now[key] += (tray.goal[key] - tray.now[key]) * k;
      tray.mesh.visible = tray.now.r > 0.02;
      tray.mesh.position.set(tray.now.x, 0, tray.now.z);
      tray.mesh.scale.set(Math.max(0.001, tray.now.r), 1.4, Math.max(0.001, tray.now.r));
    }
  }
}
