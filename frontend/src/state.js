/** Reviews, filters and settings. Nothing here touches the page, so Node can test it. */
import core from './core.cjs';
import { DEMO_REVIEWS } from './demo-reviews.js';

export { core };
const STORAGE_KEY = 'revio_reviews_state_v4';
const SETTINGS_KEY = 'revio_user_settings_v2';

export const ACCENTS = { sun: '#ffe14a', lime: '#c3f73a', candy: '#ffa3d1', cloud: '#ffffff' };
export const DEFAULT_SETTINGS = { workspaceName: 'Demo workspace', theme: 'light', accent: 'sun', sound: false, calm: false };
export const DEFAULT_FILTERS = { tab: 'all', search: '', topic: 'all', status: 'all', days: 0 };

const storage = name => { try { return globalThis[name] ?? null; } catch { return null; } };
function read(area, key) {
  try { return JSON.parse(storage(area).getItem(key)); } catch { return null; }
}
function write(area, key, value) {
  try { storage(area).setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

const demoReviews = () => DEMO_REVIEWS.map(review => ({ ...review }));
const saved = read('sessionStorage', STORAGE_KEY);
const hasSaved = Boolean(saved && Array.isArray(saved.reviews) && saved.reviews.length);
const storedSettings = read('localStorage', SETTINGS_KEY) || {};

export const state = {
  reviews: hasSaved ? saved.reviews : demoReviews(),
  // True while the app shows the fictional reviews that ship with it.
  isDemo: hasSaved ? Boolean(saved.isDemo) : true,
  settings: { ...DEFAULT_SETTINGS, ...Object.fromEntries(Object.entries(storedSettings).filter(([key]) => key in DEFAULT_SETTINGS)) },
  filters: { ...DEFAULT_FILTERS },
  sort: 'priority',
  selected: new Set()
};
if (!(state.settings.accent in ACCENTS)) state.settings.accent = 'sun';

let nextId = Math.max(0, ...state.reviews.map(r => r.id)) + 1;

/** False when the browser could not keep the reviews for a page refresh. */
export const saveReviews = () => write('sessionStorage', STORAGE_KEY, { reviews: state.reviews, isDemo: state.isDemo });
export const saveSettings = () => write('localStorage', SETTINGS_KEY, state.settings);

// Ids are always generated here, so nothing from an uploaded file can act as an identifier.
export function toReview(result, details) {
  return {
    id: nextId++,
    externalId: details.externalId || null,
    text: result.text,
    sentiment: result.display_sentiment,
    positive_probability: result.positive_probability,
    decision_threshold: result.decision_threshold,
    needs_human_review: result.needs_human_review,
    triage_status: result.triage_status,
    word_contributions: result.word_contributions,
    source: details.source,
    date: details.date || '',
    reviewed: false
  };
}

// Real reviews are added to the ones already here. Fictional and real reviews are never
// mixed: whichever kind arrives replaces the other.
export function addReviews(reviews, { fictional = false } = {}) {
  state.reviews = fictional || state.isDemo ? reviews : [...reviews, ...state.reviews];
  state.isDemo = fictional;
  state.selected.clear();
  return saveReviews();
}

export function resetReviews() {
  state.reviews = demoReviews();
  state.isDemo = true;
  state.selected.clear();
  state.filters = { ...DEFAULT_FILTERS };
  try { storage('sessionStorage').removeItem(STORAGE_KEY); } catch { /* storage is blocked, so nothing was saved */ }
}

export const findReview = id => state.reviews.find(r => r.id === id);
export const needsPerson = review => review.needs_human_review && !review.reviewed;
/** The tray a review stands on. */
export const trayOf = review => (review.reviewed ? 'read' : review.needs_human_review ? 'person' : 'low');

export const markRead = r => { r.reviewed = true; };
export const sendToPerson = r => {
  if (!r.needs_human_review) r.triage_status = 'ESCALATE (Added by a reviewer)';
  r.needs_human_review = true;
  r.reviewed = false;
};

const TABS = {
  all: () => true,
  person: needsPerson,
  Negative: r => r.sentiment === 'Negative',
  Mixed: r => r.sentiment === 'Mixed',
  Positive: r => r.sentiment === 'Positive'
};
const STATUSES = {
  all: () => true,
  critical: r => r.sentiment !== 'Positive',
  person: needsPerson,
  read: r => r.reviewed,
  low: r => !r.needs_human_review && !r.reviewed
};
const dateValue = review => core.parseDate(review.date) ?? -Infinity;
const riskValue = review => (needsPerson(review) ? 4 : 0) + { Negative: 2, Mixed: 1, Positive: 0 }[review.sentiment];
const compare = (a, b) => (a === b ? 0 : (a < b ? -1 : 1));
const SORTS = {
  priority: (a, b) => riskValue(b) - riskValue(a) || a.positive_probability - b.positive_probability,
  newest: (a, b) => compare(dateValue(b), dateValue(a)) || b.id - a.id,
  oldest: (a, b) => compare(dateValue(a), dateValue(b)) || a.id - b.id,
  surest: (a, b) => core.confidence(b) - core.confidence(a),
  unsure: (a, b) => core.confidence(a) - core.confidence(b)
};

export const countTab = tab => state.reviews.filter(TABS[tab]).length;
export const isFiltered = () => Object.keys(DEFAULT_FILTERS).some(key => state.filters[key] !== DEFAULT_FILTERS[key]);

export function filteredReviews() {
  const { tab, search, topic, status, days } = state.filters;
  const query = search.trim().toLowerCase();
  return core.withinDays(state.reviews, days)
    .filter(TABS[tab])
    .filter(STATUSES[status])
    .filter(r => topic === 'all' || core.mentionsTopic(topic, r.text))
    .filter(r => !query || [r.text, r.source, core.topicLabel(r)].some(value => value.toLowerCase().includes(query)))
    .sort(SORTS[state.sort]);
}

/** One review per line; list markers and quotes around a line are dropped. */
export function linesToRows(text) {
  return text.split(/\r?\n/)
    .map(line => line.trim().replace(/^(?:[-*•]|\d+[.)])\s+/, '').replace(/^["“](.*)["”]$/, '$1').trim())
    .filter(line => line.length >= core.MIN_REVIEW_CHARS && line.length <= core.MAX_REVIEW_CHARS)
    .slice(0, core.MAX_CSV_ROWS)
    .map(line => ({ text: line, externalId: null, date: core.today(), source: 'Pasted text', domain: null }));
}

/** Requests hold at most 50 reviews and about 500 KB, well inside the API's limits. */
export function splitIntoChunks(rows) {
  const chunks = [];
  let bytes = Infinity;
  for (const row of rows) {
    const size = row.text.length * 2 + 100;
    if (bytes + size > 500 * 1024 || chunks[chunks.length - 1].length === 50) {
      chunks.push([]);
      bytes = 0;
    }
    chunks[chunks.length - 1].push(row);
    bytes += size;
  }
  return chunks;
}
