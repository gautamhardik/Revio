/** Revio: one stage and six places. This file holds the frame around them and the routes. */
import './style.css';
import { $, $$, replay } from './ui.js';
import { state } from './state.js';
import { Stage } from './world/stage.js';
import { createCharacterUniforms } from './world/crowd.js';
import { sound } from './world/sound.js';
import { createHome } from './views/home.js';
import { createWeigh } from './views/weigh.js';
import { createPour } from './views/pour.js';
import { createSort } from './views/sort.js';
import { createStacks } from './views/stacks.js';
import { createProof } from './views/proof.js';
import { createSettings } from './views/settings.js';

// Links to the earlier version of the site still lead somewhere sensible.
const OLD_LINKS = { landing: 'home', playground: 'weigh', detail: 'weigh', import: 'pour', results: 'pour', inbox: 'sort', insights: 'stacks', models: 'proof', settings: 'home' };

/** Without WebGL the app still works: the panels hold everything, and only the stage stays empty. */
function emptyStage() {
  const nothing = () => {};
  document.documentElement.classList.add('flat');
  return {
    flat: true, wide: true, width: innerWidth, height: innerHeight, time: 0, shake: 0, insets: () => ({}),
    crowd: { calm: true, index: new Map(), arrange: nothing, burst: nothing, kick: nothing, rename: nothing, setLook: nothing },
    scene: { add: nothing }, updates: new Set(), uniforms: createCharacterUniforms(), pointer: {}, gaze: { x: 0, y: 0 },
    look: nothing, anchor: nothing, release: nothing, pick: () => null, visible: () => ({ left: -5, right: 5, scale: 100 })
  };
}

function createStage() {
  try { return new Stage($('#stage')); } catch (error) { console.warn('3D is not available:', error); return emptyStage(); }
}

/** HTML labels that follow points of the 3D world. */
function createLabels(stage) {
  const layer = $('#labels');
  return {
    make(html, className, onClick) {
      const label = document.createElement(onClick ? 'button' : 'div');
      label.className = `label ${className}`;
      label.innerHTML = html;
      if (onClick) label.addEventListener('click', onClick);
      return label;
    },
    show(list) { list.forEach(label => { layer.append(label); requestAnimationFrame(() => label.classList.add('on')); }); },
    hide(list) { list.forEach(label => { label.classList.remove('on'); label.remove(); }); },
    remove(list) { list.forEach(label => { stage.release(label); label.remove(); }); }
  };
}

async function start() {
  await Promise.all([document.fonts.load('84px "Bagel Fat One"'), document.fonts.load('700 48px Onest')]).catch(() => {});
  const stage = createStage();
  const actions = {};
  const labels = createLabels(stage);
  const context = { stage, actions, labels, go, changed };
  createSettings(context);
  const places = {
    home: createHome(context), weigh: createWeigh(context), pour: createPour(context),
    sort: createSort(context), stacks: createStacks(context), proof: createProof(context)
  };
  let current = null;

  // The new colour floods in from the point that was pressed, behind the characters.
  let flood = [innerWidth / 2, innerHeight];
  function paint(name) {
    const old = $('#backdrop');
    const fresh = old.cloneNode();
    fresh.dataset.set = name;
    fresh.style.setProperty('--fx', `${flood[0]}px`);
    fresh.style.setProperty('--fy', `${flood[1]}px`);
    fresh.classList.toggle('flood', Boolean(current) && !stage.crowd.calm);
    old.after(fresh);
    old.removeAttribute('id');
    setTimeout(() => old.remove(), stage.crowd.calm ? 0 : 900);
    document.body.dataset.place = name;
    tint();
  }
  function tint() {
    const color = getComputedStyle($('#backdrop')).backgroundColor;
    $('meta[name=theme-color]').content = color;
    if (stage.uniforms) stage.uniforms.uBackdrop.value.setStyle(color);
  }
  stage.onTheme = tint;

  function show(name, options) {
    const place = places[name];
    if (current !== name) {
      if (current) { places[current].leave(); places[current].element.hidden = true; }
      paint(name);
      place.element.hidden = false;
      replay(place.element);
      $$('.dock a').forEach(link => { if (link.dataset.place === name) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current'); });
      current = name;
      hideHint();
      sound.whoosh();
    }
    $('#demoNote').hidden = !state.isDemo || !['sort', 'stacks'].includes(name);
    place.enter(options);
    scrollTo(0, 0);
  }

  function go(name, options = {}) {
    const hash = `#${name}${options.id ? `/${options.id}` : ''}`;
    if (location.hash === hash) show(name, options);
    else location.hash = hash;
  }
  function route() {
    let [name, id] = location.hash.slice(1).split('/');
    name = OLD_LINKS[name] || name;
    show(places[name] ? name : 'home', { id: Number(id) || undefined });
  }
  function changed() {
    places.weigh.forget();
    $('#demoNote').hidden = !state.isDemo || !['sort', 'stacks'].includes(current);
    places[current].refresh?.();
  }
  context.changed = changed;

  // --- Input --------------------------------------------------------------------------
  document.addEventListener('pointerdown', e => { flood = [e.clientX, e.clientY]; }, { capture: true, passive: true });
  document.addEventListener('click', e => {
    const button = e.target.closest('[data-act]');
    if (!button) return;
    if (button.tagName === 'A') e.preventDefault();
    sound.tap();
    actions[button.dataset.act]?.(button);
  });
  const canvas = $('#stage'), hint = $('#hint');
  function hideHint() { hint.classList.remove('on'); if (stage.crowd) stage.crowd.hovered = -1; canvas.style.cursor = ''; }
  canvas.addEventListener('pointermove', e => {
    const place = places[current];
    if (!place.hint) return;
    const key = stage.pick(e.clientX, e.clientY);
    const text = key && place.hint(key);
    if (!text) { hideHint(); return; }
    stage.crowd.hovered = stage.crowd.index.get(key);
    hint.textContent = text;
    hint.style.left = `${Math.min(Math.max(e.clientX, 150), innerWidth - 150)}px`;
    hint.style.top = `${e.clientY}px`;
    hint.classList.add('on');
    canvas.style.cursor = 'pointer';
  });
  canvas.addEventListener('pointerleave', hideHint);
  canvas.addEventListener('click', e => places[current].click(stage.pick(e.clientX, e.clientY)));
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); go('sort'); setTimeout(() => places.sort.search(), 60); }
  });
  addEventListener('hashchange', route);
  let timer;
  const resized = () => { clearTimeout(timer); timer = setTimeout(() => places[current].resize(), 120); };
  if (stage.flat) addEventListener('resize', () => { stage.width = innerWidth; stage.height = innerHeight; });
  addEventListener('resize', resized);
  stage.crowd.onImpact = strength => sound.bump(strength);

  route();
  document.documentElement.classList.add('ready');
}

start();
