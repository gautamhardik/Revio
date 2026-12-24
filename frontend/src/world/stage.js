/**
 * The stage: renderer, camera, light, floor and the frame loop. The canvas is transparent, so
 * the page can put a coloured backdrop and huge type behind the 3D world.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Crowd, createCharacterUniforms } from './crowd.js';

const FOV = 20;
const STEP = 1 / 60;
const RAD = Math.PI / 180;
const ease = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt));

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(FOV, 1, 1, 200);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.62;
    pmrem.dispose();

    this.sun = new THREE.DirectionalLight('#fff4e2', 2.5);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.radius = 5;
    this.sun.shadow.normalBias = 0.03;
    this.sun.shadow.bias = -0.0004;
    Object.assign(this.sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 50 });
    this.scene.add(this.sun, this.sun.target);

    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ color: '#0b0630', opacity: 0.26 }));
    this.floor.rotation.x = -Math.PI / 2;
    this.floor.receiveShadow = true;
    this.scene.add(this.floor);

    this.uniforms = createCharacterUniforms();
    this.crowd = new Crowd(this.scene, this.uniforms);
    this.props = [];
    this.updates = new Set();
    this.anchors = new Map();

    // Where the camera looks (now) and should look (goal). `box` is the part of the world that must be visible.
    this.view = { x: 0, y: 3, w: 12, h: 9, pitch: 4, left: 0, right: 0, top: 0, bottom: 0 };
    this.goal = { ...this.view };
    this.shake = 0;
    this.pointer = { x: 0, y: 0, inside: false, px: 0, py: 0, vx: 0, vy: 0 };
    this.gaze = new THREE.Vector2(0, 3);
    this.time = 0;
    this.lag = 0;
    this.slowFrames = 0;
    this.maxRatio = Math.min(2, devicePixelRatio || 1);

    this.resize();
    addEventListener('resize', () => this.resize());
    addEventListener('pointermove', e => this.onPointer(e), { passive: true });
    document.addEventListener('pointerleave', () => { this.pointer.inside = false; });
    canvas.addEventListener('webglcontextlost', e => e.preventDefault());
    this.last = performance.now();
    this.renderer.setAnimationLoop(now => this.frame(now));
  }

  onPointer(e) {
    this.pointer.px = e.clientX;
    this.pointer.py = e.clientY;
    this.pointer.inside = e.pointerType !== 'touch' || e.buttons > 0;
  }

  resize() {
    this.width = innerWidth;
    this.height = innerHeight;
    this.renderer.setPixelRatio(this.maxRatio);
    this.renderer.setSize(this.width, this.height, false);
    this.camera.aspect = this.width / this.height;
    this.onResize?.();
  }

  /** Panels stand beside the stage on wide screens and on phones held sideways, and below it otherwise. */
  get short() { return this.height <= 500 && this.width > this.height; }
  get wide() { return this.width >= 900 || this.short; }

  /** The part of the screen that the panel, header and dock cover, as CSS pixels. Must match style.css. */
  insets(side) {
    if (this.short) return { [side]: Math.min(400, this.width * 0.5) + 14, top: 8, bottom: 56 };
    if (this.wide) return { [side]: 476, top: 64, bottom: 108 };
    return { top: 60, bottom: Math.round(this.height * 0.57) };
  }

  /** Frames a part of the world inside the free part of the screen. `insets` are CSS pixels. */
  look(box, insets = {}, instantly = false) {
    this.goal = { pitch: 4, left: 0, right: 0, top: 0, bottom: 0, ...box, ...insets };
    if (instantly) this.view = { ...this.goal };
  }

  /** Size of the visible world at z = 0, once the camera has settled. */
  visible() {
    const g = this.goal;
    const scale = Math.min((this.width - g.left - g.right) / g.w, (this.height - g.top - g.bottom) / g.h);
    const centreX = (g.left + this.width - g.right) / 2;
    return { scale, left: g.x - centreX / scale, right: g.x + (this.width - centreX) / scale, width: this.width / scale, height: this.height / scale };
  }

  updateCamera(dt) {
    const v = this.view, g = this.goal;
    for (const key in g) v[key] = this.crowd.calm ? g[key] : ease(v[key], g[key], 4.2, dt);
    const freeW = Math.max(80, this.width - v.left - v.right), freeH = Math.max(80, this.height - v.top - v.bottom);
    const scale = Math.min(freeW / v.w, freeH / v.h);
    const distance = this.height / (2 * Math.tan(FOV * RAD / 2) * scale);
    const sway = this.crowd.calm ? 0 : 1;
    const nx = (this.pointer.px / this.width - 0.5) * sway, ny = (this.pointer.py / this.height - 0.5) * sway;
    this.swayX = ease(this.swayX ?? 0, nx, 3, dt);
    this.swayY = ease(this.swayY ?? 0, ny, 3, dt);
    const pitch = v.pitch * RAD + this.swayY * 0.05, yaw = this.swayX * 0.10;
    this.shake = ease(this.shake, 0, 7, dt);
    const jolt = Math.sin(this.time * 71) * this.shake * 0.12;
    this.camera.position.set(
      v.x + Math.sin(yaw) * Math.cos(pitch) * distance,
      v.y + Math.sin(pitch) * distance + jolt,
      Math.cos(yaw) * Math.cos(pitch) * distance
    );
    this.camera.lookAt(v.x, v.y + jolt * 0.5, 0);
    const centreX = v.left + freeW / 2, centreY = v.top + freeH / 2;
    this.camera.setViewOffset(this.width, this.height, this.width / 2 - centreX, this.height / 2 - centreY, this.width, this.height);
    this.camera.far = distance + 80;
    this.camera.updateMatrixWorld();
    this.crowd.pitch = v.pitch * RAD;

    const reach = Math.max(v.w, v.h) * 0.75 + 3;
    this.sun.position.set(v.x - 7, 19, 12);
    this.sun.target.position.set(v.x, 1.5, 0);
    const s = this.sun.shadow.camera;
    if (Math.abs(s.right - reach) > 0.5) {
      Object.assign(s, { left: -reach, right: reach, top: reach, bottom: -reach });
      s.updateProjectionMatrix();
    }
  }

  /** The pointer as a point on the plane z = 0. */
  updatePointer(dt) {
    const p = this.pointer;
    this.ray ||= new THREE.Raycaster();
    this.plane ||= new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    this.hit ||= new THREE.Vector3();
    const ndc = this.ndc ||= new THREE.Vector2();
    ndc.set((p.px / this.width) * 2 - 1, 1 - (p.py / this.height) * 2);
    this.ray.setFromCamera(ndc, this.camera);
    if (this.ray.ray.intersectPlane(this.plane, this.hit)) {
      p.vx = Math.max(-40, Math.min(40, (this.hit.x - p.x) / Math.max(dt, 0.008)));
      p.vy = Math.max(-40, Math.min(40, (this.hit.y - p.y) / Math.max(dt, 0.008)));
      p.x = this.hit.x;
      p.y = this.hit.y;
    }
    this.crowd.pointer = p.inside ? p : null;
    this.gaze.x = ease(this.gaze.x, p.x, 6, dt);
    this.gaze.y = ease(this.gaze.y, p.y, 6, dt);
    this.uniforms.uGaze.value.set(Math.max(-1, Math.min(1, (p.x - this.view.x) / 6)), Math.max(-1, Math.min(1, (p.y - this.view.y) / 4)));
  }

  project(x, y, z, r = 0) {
    const v = (this.projected ||= new THREE.Vector3()).set(x, y, z);
    const depth = v.distanceTo(this.camera.position);
    v.project(this.camera);
    return {
      x: (v.x + 1) / 2 * this.width, y: (1 - v.y) / 2 * this.height, depth,
      r: r * this.height / (2 * Math.tan(FOV * RAD / 2) * depth)
    };
  }

  pick(x, y) {
    return this.crowd.pick(x, y, (...spot) => this.project(...spot));
  }

  /** Keeps an HTML label at a point of the world. */
  anchor(element, x, y, z = 0) { this.anchors.set(element, [x, y, z]); }
  release(element) { this.anchors.delete(element); }

  frame(now) {
    const dt = Math.min(0.1, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    this.time += dt;
    this.lag = Math.min(this.lag + dt, STEP * 5);
    while (this.lag >= STEP) {
      for (const update of this.updates) update(STEP);
      this.crowd.step(STEP);
      this.lag -= STEP;
    }
    this.updateCamera(dt);
    this.updatePointer(dt);
    this.crowd.draw(this.time, this.gaze);
    this.renderer.render(this.scene, this.camera);
    for (const [element, spot] of this.anchors) {
      const at = this.project(...spot);
      element.style.transform = `translate(-50%, 0) translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`;
    }
    this.adapt(dt);
  }

  // Lowers the resolution when the device cannot keep up.
  adapt(dt) {
    if (document.hidden || dt > 0.09) return;
    this.slowFrames = Math.max(0, this.slowFrames + (dt > 1 / 38 ? 1 : -0.5));
    if (this.slowFrames > 45 && this.maxRatio > 0.8) {
      this.maxRatio = Math.max(0.8, this.maxRatio * 0.8);
      this.slowFrames = 0;
      this.renderer.setPixelRatio(this.maxRatio);
      this.renderer.setSize(this.width, this.height, false);
    }
  }
}
