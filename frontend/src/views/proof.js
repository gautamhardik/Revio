import { $, $$, face, percent } from '../ui.js';
import { callApi } from '../api.js';
import { Trays } from '../world/props.js';
import { discRadius, discSeat, TRAY_TOP } from '../world/layouts.js';
// Every figure in this place is read from the evaluation, so it cannot drift from it.
import results from '../../../evaluation/results.json';

const total = results.n_test;
const number = n => n.toLocaleString('en');

/** The test: 3,000 reviews the model never saw, one character each, on trays by outcome. */
export function createProof({ stage, actions, labels }) {
  const trays = new Trays(stage);
  const root = $('#proof');
  root.innerHTML = `
    <div class="sheet tall">
      <h2 id="proofTitle"></h2>
      <div class="tabs" role="group" aria-label="Topic">
        ${[['right', 'Right or wrong'], ['route', 'Who reads it'], ['data', 'The data'], ['how', 'How it works']].map(([key, name]) => `<button data-act="proofTab" data-key="${key}">${name}</button>`).join('')}
      </div>
      <div class="tabs slim" role="group" aria-label="Model">
        ${[['candidate', 'Model in use'], ['champion', 'Earlier model']].map(([key, name]) => `<button data-act="proofModel" data-key="${key}">${name}</button>`).join('')}
      </div>
      <div id="proofText"></div>
      <p class="small" id="proofStatus" aria-live="polite"></p>
    </div>`;
  let tab = 'right', version = 'candidate', active = false, tags = [];

  function groups() {
    const m = results.models[version], c = m.confusion;
    if (tab !== 'route') {
      return [
        { name: 'Complaints caught', count: c.tn, mood: () => -1, color: '#ffb4a8', big: true },
        { name: 'Complaints missed', count: c.fp, mood: () => -1, color: '#ffe14a' },
        { name: 'False alarms', count: c.fn, mood: () => 1, color: '#ffe14a' },
        { name: 'Praise recognised', count: c.tp, mood: () => 1, color: '#b7f3d2', big: true }
      ];
    }
    const n = key => Math.round(m.triage_share[key] * total);
    const slipped = Math.round(m.negatives_auto_approved * (c.tn + c.fp));
    return [
      { name: 'A person: negative', count: n('negative'), mood: () => -1, color: '#ffb4a8', big: true },
      { name: 'A person: not sure', count: n('corridor'), mood: () => 0, color: '#ffe9a8' },
      { name: 'A person: other topic', count: n('domain'), mood: () => 0, color: '#cfd6ff' },
      { name: 'Low priority', count: n('auto'), mood: i => (i < slipped ? -1 : 1), color: '#b7f3d2', big: true }
    ];
  }

  function arrange() {
    if (!active) return;
    const wide = stage.wide;
    const list = groups();
    const r = 0.098;
    const discs = list.map(g => Math.max(0.55, discRadius(g.count, r) + 0.12));
    // The two large trays stand left and right; the small ones sit between them.
    const [a, b, c, d] = discs, middle = Math.max(b, c) + 0.35;
    const spots = wide
      ? [{ x: -(middle + a), z: 0 }, { x: 0, z: -c - 1.35 }, { x: 0, z: b + 1.15 }, { x: middle + d, z: 0 }]
      : [{ x: -a - 0.1, z: -a * 0.75 }, { x: -a, z: a * 1.3 }, { x: d, z: a * 1.3 }, { x: d + 0.1, z: -a * 0.75 }];
    spots.forEach((spot, i) => Object.assign(spot, { r: discs[i], color: list[i].color }));
    trays.place(spots);
    const w = wide ? (a + d + middle) * 2 + 0.5 : (a + d) * 2 + 0.6;
    stage.look({ x: 0, y: wide ? 0.1 : -1.9, w, h: wide ? 8.8 : 14, pitch: 48 }, stage.insets('right'));

    // Each character is one test review and keeps its key, so changing the model moves only the reviews that change sides.
    const items = [];
    const next = { '-1': 0, 0: 0, 1: 0 };
    list.forEach((group, g) => {
      for (let i = 0; i < group.count; i++) {
        const mood = group.mood(i), [dx, dz] = discSeat(i, r);
        items.push({ key: `t${mood}:${next[mood]++}`, mood, x: spots[g].x + dx, y: TRAY_TOP + r, z: spots[g].z + dz, r });
      }
    });
    stage.crowd.arrange(items, { stagger: 0.9, spawn: (i, item) => [item.x * 0.6 + (Math.random() - 0.5) * 2, 7 + Math.random() * 9, item.z * 0.6] });
    labels.remove(tags);
    tags = list.map((group, i) => {
      // Between the two small trays there is not always room for the name.
      const room = (spots[2].z - discs[2] - spots[1].z - discs[1]) * 0.74 * stage.visible().scale;
      const tag = labels.make(`<b>${number(group.count)}</b><span>${group.name}</span>`, (wide ? i === 1 && room < 58 : stage.width < 370) ? 'tag tiny' : 'tag');
      stage.anchor(tag, spots[i].x, 0, spots[i].z + spots[i].r + 0.12);
      return tag;
    });
    labels.show(tags);
  }

  function render() {
    const m = results.models[version], c = m.confusion;
    $$('[data-act=proofTab]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === tab)));
    $$('[data-act=proofModel]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === version)));
    const missed = Math.round(m.negatives_auto_approved * (c.tn + c.fp));
    const text = {
      right: [`Right ${Math.round(m.accuracy * 10)} times in 10`, `
        <p>${number(total)} Yelp reviews the model had never seen, half of them negative. Each character is one of them. It caught ${number(c.tn)} complaints and missed ${number(c.fp)}; it recognised ${number(c.tp)} happy reviews and raised ${number(c.fn)} false alarms.</p>
        <dl>
          <div><dt>All reviews judged correctly</dt><dd>${percent(m.accuracy, 2)}</dd></div>
          <div><dt>Negative reviews found</dt><dd>${percent(m.negative_recall, 2)}</dd></div>
          <div><dt>Positive reviews found</dt><dd>${percent(m.positive_recall, 2)}</dd></div>
          <div><dt>Right when it says “negative”</dt><dd>${percent(m.negative_precision, 2)}</dd></div>
          <div><dt>Macro F1</dt><dd>${percent(m.macro_f1, 2)}</dd></div>
        </dl>
        <p class="small">${m.model}, decision threshold ${m.threshold.toFixed(2)}.</p>`],
      route: [`${percent(m.triage_share.auto)} can wait`, `
        <p>The rest goes to a person, because it is negative, because the model is not sure, or because the text is about something Revio does not cover.</p>
        <p class="note">${face('Negative', 40)}<span><strong>${missed} complaints slipped into the green tray.</strong> That is ${percent(m.negatives_auto_approved, 2)} of all negative reviews, and nobody would be asked to read them. They are the red ones in the middle of it.</span></p>
        <p class="small">Real review streams are rarely half negative, so your shares will differ.</p>`],
      data: ['What it learned from', `
        ${version === 'candidate' ? '' : '<p class="small">These numbers belong to the model in use.</p>'}
        <dl>
          <div><dt>Dataset</dt><dd>Yelp Review Polarity</dd></div>
          <div><dt>Learned from</dt><dd>9,600 reviews</dd></div>
          <div><dt>Tuned on</dt><dd>2,400 reviews</dd></div>
          <div><dt>Tested on</dt><dd>${number(total)} reviews</dd></div>
        </dl>
        <p>Three-star reviews are not in this dataset, so lukewarm opinions are unfamiliar to the model.</p>
        <p>It has not been tested on maintenance tickets, resident surveys or languages other than English. Sarcasm can fool it.</p>`],
      how: ['It adds up words', `
        <ol class="steps">
          <li>The text is split into ${number(m.n_features)} known pieces: phrases of one to three words, and patterns of three to five letters.</li>
          <li>Every piece has a weight learned in training. The weights are added up.</li>
          <li>The sum becomes a probability that the review is positive.</li>
          <li>Below 40% a person reads it. From 40 to 60% the model is not sure, so a person reads it too.</li>
          <li>Above 60% it can wait, unless the topic is unfamiliar.</li>
        </ol>
        <button data-act="explain">The formula</button>`]
    }[tab];
    $('#proofTitle').textContent = text[0];
    $('#proofText').innerHTML = text[1];
    arrange();
  }

  // Shows what the server reports, so the page cannot claim a model that is not running.
  async function status() {
    const line = $('#proofStatus');
    try {
      const models = await callApi('/revio/models');
      const running = models.active_default === version;
      line.textContent = !models[`${version}_available`] ? 'The server cannot load this model at the moment.'
        : running ? 'The server is running this model now.' : 'The server keeps this model in reserve.';
    } catch {
      line.textContent = 'The server could not be asked which model is running.';
    }
  }

  Object.assign(actions, {
    proofTab: button => { tab = button.dataset.key; render(); },
    proofModel: button => { version = button.dataset.key; render(); status(); }
  });

  return {
    element: root,
    enter() { active = true; trays.show(); render(); status(); },
    leave() { active = false; trays.show(false); labels.remove(tags); tags = []; },
    resize: arrange,
    click() {}
  };
}
