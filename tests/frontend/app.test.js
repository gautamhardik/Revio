import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as app from '../../frontend/src/state.js';
import { columnSeat, columnShape, discRadius, discSeat } from '../../frontend/src/world/layouts.js';

const { state } = app;
const result = (text, sentiment = 'Negative', p = 0.1) => ({
  text, display_sentiment: sentiment, positive_probability: p, decision_threshold: 0.55,
  needs_human_review: sentiment !== 'Positive', triage_status: 'x', word_contributions: []
});
const add = (...items) => {
  const reviews = items.map(item => app.toReview(item, { source: 'Test' }));
  app.addReviews(reviews);
  return reviews;
};

beforeEach(() => {
  app.resetReviews();
  state.sort = 'priority';
});

// --- Reviews ---------------------------------------------------------------------

test('real reviews replace the made-up ones and are then added to each other', () => {
  assert.equal(state.isDemo, true);
  add(result('First'));
  assert.deepEqual([state.isDemo, state.reviews.length], [false, 1]);
  add(result('Second'));
  assert.deepEqual(state.reviews.map(r => r.text), ['Second', 'First']);
  app.addReviews([app.toReview(result('Made up'), { source: 'Test' })], { fictional: true });
  assert.deepEqual([state.isDemo, state.reviews.length], [true, 1]);
});

test('ids are generated, unique and never taken from a file', () => {
  const [a, b] = add(result('One'), result('Two'));
  assert.ok(Number.isInteger(a.id) && a.id !== b.id);
  const odd = app.toReview(result('Three'), { source: 'Test', externalId: '"><script>' });
  assert.ok(Number.isInteger(odd.id));
});

test('a review moves between the trays', () => {
  const [bad, good] = add(result('Bad'), result('Good', 'Positive', 0.95));
  assert.deepEqual([app.trayOf(bad), app.trayOf(good)], ['person', 'low']);
  app.markRead(bad);
  app.sendToPerson(good);
  assert.deepEqual([app.trayOf(bad), app.trayOf(good)], ['read', 'person']);
  assert.match(good.triage_status, /Added by a reviewer/);
});

test('filters combine, and the most urgent review comes first', () => {
  add(result('Refund was slow', 'Negative', 0.2), result('Refund never came', 'Negative', 0.02), result('Quick refund', 'Positive', 0.9), result('Nice pasta', 'Mixed', 0.5));
  assert.deepEqual(app.filteredReviews().map(r => r.text), ['Refund never came', 'Refund was slow', 'Nice pasta', 'Quick refund']);
  Object.assign(state.filters, { topic: 'billing', status: 'critical' });
  assert.equal(app.filteredReviews().length, 2);
  state.filters.search = 'SLOW';
  assert.equal(app.filteredReviews().length, 1);
  assert.equal(app.isFiltered(), true);
});

test('pasted lines become reviews without list markers or quotes', () => {
  const rows = app.linesToRows('- Lovely stay\n\n2) "Cold food"\n12 people waited\nno\n');
  assert.deepEqual(rows.map(r => r.text), ['Lovely stay', 'Cold food', '12 people waited']);
});

test('requests stay within the limits of the API', () => {
  const rows = Array.from({ length: 130 }, () => ({ text: 'Good food' }));
  assert.deepEqual(app.splitIntoChunks(rows).map(c => c.length), [50, 50, 30]);
  const long = Array.from({ length: 60 }, () => ({ text: 'a'.repeat(20000) }));
  for (const chunk of app.splitIntoChunks(long)) assert.ok(chunk.reduce((n, r) => n + r.text.length, 0) < 1_000_000);
  assert.equal(app.splitIntoChunks(long).flat().length, 60);
});

// --- Where characters stand --------------------------------------------------------

test('characters on a tray do not overlap and stay on it', () => {
  const r = 0.1, seats = Array.from({ length: 400 }, (_, i) => discSeat(i, r));
  assert.ok(seats.every(([x, z]) => Math.hypot(x, z) + r <= discRadius(400, r) + 1e-9));
  let closest = Infinity;
  seats.forEach(([x, z], i) => seats.slice(i + 1).forEach(([u, v]) => { closest = Math.min(closest, Math.hypot(x - u, z - v)); }));
  assert.ok(closest > r * 1.6, `closest pair: ${closest}`);
});

test('columns fit the stage for one review and for thousands', () => {
  for (const [tallest, columns] of [[1, 6], [18, 6], [900, 6], [2500, 3], [40, 12]]) {
    const shape = columnShape(tallest, columns, 12, 6.4);
    const [, top] = columnSeat(tallest - 1, 0, shape);
    assert.ok(shape.r > 0.02 && top + shape.r <= 6.6, `${tallest} in ${columns}: top ${top}`);
    assert.ok(shape.across * shape.r * 2 <= shape.slot, 'neighbouring columns touch');
  }
});

// --- The page ----------------------------------------------------------------------

const frontend = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../frontend');
const read = file => fs.readFileSync(path.join(frontend, file), 'utf8');
const sources = ['main.js', 'ui.js', 'state.js', 'api.js', ...fs.readdirSync(path.join(frontend, 'src/views')).map(f => `views/${f}`)].map(f => read(`src/${f}`)).join('\n');
const page = read('index.html');

test('every button leads to an action, and every element that is looked up exists', () => {
  const used = new Set([...(page + sources).matchAll(/data-act="([a-zA-Z]+)"/g)].map(m => m[1]));
  assert.ok(used.size > 30);
  for (const name of used) assert.match(sources, new RegExp(`(^|[\\s{,])${name}(:|,|\\s*\\})`, 'm'), `no action "${name}"`);
  const ids = [...(page + sources).matchAll(/\sid="([a-zA-Z]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, 'an id is used twice');
  for (const [, id] of sources.matchAll(/\$\('#([a-zA-Z]+)'/g)) assert.ok(ids.includes(id), `#${id} does not exist`);
});

test('the page needs no inline code and nothing from other sites', () => {
  assert.doesNotMatch(page, /<script(?![^>]*\bsrc=)/);
  assert.doesNotMatch(page + sources, /\son[a-z]+="/);
  assert.doesNotMatch(page.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, ''), /https?:\/\//);
});
