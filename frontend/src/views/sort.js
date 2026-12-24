import { $, $$, download, esc, face, percent, plural, replay, toast, truncate } from '../ui.js';
import { core, countTab, DEFAULT_FILTERS, filteredReviews, findReview, isFiltered, markRead, needsPerson, saveReviews, sendToPerson, state, trayOf } from '../state.js';
import { Trays } from '../world/props.js';
import { MOOD } from '../world/crowd.js';
import { discRadius, discSeat, TRAY_TOP } from '../world/layouts.js';
import { sound } from '../world/sound.js';

const TRAYS = [
  { key: 'person', name: 'Needs a person', color: '#ffb4a8' },
  { key: 'low', name: 'Low priority', color: '#b7f3d2' },
  { key: 'read', name: 'Read', color: '#cfd6ff' }
];
const MOST = 2900;
const LIST_STEP = 30;

/** All reviews, standing on three trays. The list next to them does the same without 3D. */
export function createSort({ stage, go, actions, labels }) {
  const trays = new Trays(stage);
  const crowd = stage.crowd;
  const root = $('#sort');
  const option = (value, name) => `<option value="${value}">${esc(name)}</option>`;
  root.innerHTML = `
    <div class="sheet tall">
      <div class="row between"><h2 id="sortTitle"></h2><button class="big" data-act="deckOpen" id="deckOpen">One by one</button></div>
      <input type="search" id="sortSearch" placeholder="Search reviews" aria-label="Search reviews">
      <div class="tabs" id="sortTabs" role="group" aria-label="Show">
        ${[['all', 'All'], ['person', 'Needs a person'], ['Negative', 'Negative'], ['Mixed', 'Mixed'], ['Positive', 'Positive']].map(([key, name]) => `<button data-act="sortTab" data-tab="${key}">${name} <b></b></button>`).join('')}
      </div>
      <details id="sortMore">
        <summary>Filter and order <span id="sortActive"></span></summary>
        <div class="fields">
          <label>Topic<select id="sortTopic">${option('all', 'Any')}${core.TOPICS.map(t => option(t.key, t.name)).join('')}</select></label>
          <label>Status<select id="sortStatus">${[['all', 'Any'], ['critical', 'Negative or mixed'], ['person', 'Needs a person'], ['read', 'Read'], ['low', 'Low priority']].map(o => option(...o)).join('')}</select></label>
          <label>Date<select id="sortDays">${[[0, 'Any'], [7, 'Last 7 days'], [30, 'Last 30 days'], [90, 'Last 90 days']].map(o => option(...o)).join('')}</select></label>
          <label>Order<select id="sortOrder">${[['priority', 'Most urgent first'], ['newest', 'Newest first'], ['oldest', 'Oldest first'], ['surest', 'Surest first'], ['unsure', 'Least sure first']].map(o => option(...o)).join('')}</select></label>
        </div>
      </details>
      <div class="row between bulk">
        <label class="check"><input type="checkbox" id="sortAll"> <span id="sortPicked"></span></label>
        <div class="row tight"><button data-act="bulkRead" id="bulkRead">Mark read</button><button data-act="bulkSend" id="bulkSend">Send to a person</button></div>
      </div>
      <ul class="list" id="sortList"></ul>
      <div class="row between"><button class="quiet" data-act="sortReset" id="sortReset">Clear filters</button><button class="quiet" data-act="export">Export CSV</button></div>
    </div>`;

  const tags = TRAYS.map(tray => labels.make(`<b></b><span>${tray.name}</span>`, 'tag'));
  let shown = LIST_STEP, matching = [], active = false;
  let queue = null, deckTotal = 0;

  function arrange() {
    if (!active) return;
    const wide = stage.wide;
    const groups = Object.fromEntries(TRAYS.map(tray => [tray.key, []]));
    const visible = new Set(matching.map(r => r.id));
    state.reviews.slice(0, MOST).forEach(r => groups[trayOf(r)].push(r));
    // Matching reviews take the middle seats, so a filter gathers them.
    Object.values(groups).forEach(group => group.sort((a, b) => (visible.has(b.id) - visible.has(a.id)) || a.positive_probability - b.positive_probability));

    const counts = TRAYS.map(tray => groups[tray.key].length);
    const width = wide ? 13 : 8.4, gap = 0.55;
    let r = 0.52;
    const radii = () => counts.map(n => Math.max(1.15, discRadius(n, r) + 0.16));
    const total = () => radii().reduce((sum, x) => sum + x * 2, 0) + gap * 2;
    while (total() > width && r > 0.05) r *= 0.97;
    const discs = radii();
    let x = -total() / 2;
    const spots = discs.map((radius, i) => { const spot = { x: x + radius, z: 0, r: radius, color: TRAYS[i].color }; x += radius * 2 + gap; return spot; });
    trays.place(spots);
    stage.look({ x: 0, y: 0.5, w: total() + 0.8, h: Math.max(5.2, Math.max(...discs) * 1.9 + 2.2), pitch: 36 },
      stage.insets('right'));

    const items = [];
    TRAYS.forEach((tray, t) => groups[tray.key].forEach((review, i) => {
      const [dx, dz] = discSeat(i, r);
      items.push({ key: `r${review.id}`, mood: MOOD[review.sentiment], dim: visible.has(review.id) ? 0 : 1, x: spots[t].x + dx, y: TRAY_TOP + r, z: spots[t].z + dz, r });
    }));
    crowd.arrange(items);
    tags.forEach((tag, i) => {
      $('b', tag).textContent = counts[i].toLocaleString('en');
      stage.anchor(tag, spots[i].x, 0, spots[i].r + 0.15);
    });
  }

  function render() {
    matching = filteredReviews();
    const waiting = countTab('person');
    $('#sortTitle').textContent = waiting ? `${waiting.toLocaleString('en')} need${waiting === 1 ? 's' : ''} a person` : 'All read';
    $('#deckOpen').hidden = !waiting;
    $$('[data-act=sortTab]', root).forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.tab === state.filters.tab));
      $('b', button).textContent = countTab(button.dataset.tab).toLocaleString('en');
    });
    const { search, topic, status, days } = state.filters;
    if ($('#sortSearch').value !== search) $('#sortSearch').value = search;
    $('#sortTopic').value = topic; $('#sortStatus').value = status; $('#sortDays').value = String(days); $('#sortOrder').value = state.sort;
    const extra = [topic !== 'all', status !== 'all', days !== 0].filter(Boolean).length;
    $('#sortActive').textContent = extra ? `(${extra} on)` : '';
    if (extra) $('#sortMore').open = true;
    $('#sortReset').hidden = !isFiltered();

    $('#sortList').innerHTML = matching.slice(0, shown).map(r => `
      <li class="${trayOf(r)}">
        <input type="checkbox" data-pick="${r.id}" aria-label="Select this review" ${state.selected.has(r.id) ? 'checked' : ''}>
        <button data-act="openReview" data-id="${r.id}">
          ${face(r.sentiment, 38)}
          <span><strong>${esc(truncate(r.text, 120))}</strong>
          <span class="small">${esc([core.topicLabel(r), r.source, r.date].filter(Boolean).join(' · '))} · ${core.confidence(r) >= 0.995 ? 'over 99%' : percent(core.confidence(r))} sure${r.reviewed ? ' · read' : ''}</span></span>
        </button>
      </li>`).join('') +
      (matching.length > shown ? `<li><button class="wide" data-act="sortMoreRows">Show more (${matching.length - shown} left)</button></li>` : '') ||
      '<li class="none">No review matches. Clear the filters to see them all.</li>';
    renderPicked();
    arrange();
  }

  function renderPicked() {
    const n = state.selected.size;
    $('#sortPicked').textContent = n ? `${n} selected` : `Select all ${matching.length.toLocaleString('en')}`;
    $('#sortAll').checked = matching.length > 0 && matching.every(r => state.selected.has(r.id));
    $('#bulkRead').disabled = $('#bulkSend').disabled = !n;
  }

  function filter(changes) {
    Object.assign(state.filters, changes);
    shown = LIST_STEP;
    state.selected.clear(); // bulk actions must not touch reviews that a filter has hidden
    render();
  }

  function applyToPicked(edit, message) {
    const picked = state.reviews.filter(r => state.selected.has(r.id));
    picked.forEach(edit);
    saveReviews();
    state.selected.clear();
    render();
    sound.pop();
    toast(`${plural(picked.length, 'review')} ${message}`, 'good');
  }

  // --- One by one: a card for each review that needs a person ------------------------
  const deck = $('#deck');
  function renderDeck() {
    const review = queue?.[0] && findReview(queue[0]);
    if (!review) {
      const finished = queue && deckTotal;
      queue = null;
      if (finished) {
        deck.innerHTML = `<div class="card end">${face('Positive', 96)}<h2>That was the last one.</h2><button class="big" data-act="deckClose">Done</button></div>`;
        sound.verdict(1);
        deckTotal = 0;
        $('.big', deck).focus();
      } else closeDeck();
      return;
    }
    const strongest = [...review.word_contributions].sort((a, b) => Math.abs(b.weight) - Math.abs(a.weight)).filter(c => c.ngram_type !== 'char').slice(0, 3);
    deck.innerHTML = `
      <article class="card ${review.sentiment}" id="deckCard">
        <div class="row between"><span class="small">${deckTotal - queue.length + 1} of ${deckTotal}</span><button class="round" data-act="deckClose" aria-label="Close">✕</button></div>
        ${face(review.sentiment, 84)}
        <blockquote>${esc(truncate(review.text, 420))}</blockquote>
        <p class="small">${esc([review.source, review.date, core.topicLabel(review)].filter(Boolean).join(' · '))}</p>
        <p class="row wrap words">${strongest.map(c => `<span class="${c.weight < 0 ? 'neg' : 'pos'}">${esc(c.term)}</span>`).join('')}</p>
        <div class="row wrap answers"><button data-act="deckSkip">Later <kbd>←</kbd></button><button data-act="deckWeigh">Weigh it</button><button class="big" data-act="deckRead">I’ve read it <kbd>→</kbd></button></div>
      </article>`;
    replay($('#deckCard'));
    $('[data-act=deckRead]', deck).focus({ preventScroll: true });
  }
  function closeDeck() { if (deck.open) deck.close(); }
  deck.addEventListener('close', () => {
    queue = null;
    deck.innerHTML = '';
    if (active) ($('#deckOpen').hidden ? $('#sortSearch') : $('#deckOpen')).focus();
  });
  function leaveCard(direction, then) {
    const card = $('#deckCard');
    if (!card || card.dataset.leaving) return;
    card.dataset.leaving = direction;
    setTimeout(() => { then(); renderDeck(); }, crowd.calm ? 0 : 260);
  }
  deck.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') actions.deckRead();
    else if (e.key === 'ArrowLeft') actions.deckSkip();
  });

  Object.assign(actions, {
    sortTab: button => filter({ tab: button.dataset.tab }),
    sortReset: () => filter({ ...DEFAULT_FILTERS }),
    sortMoreRows: () => { shown += LIST_STEP * 2; render(); },
    openReview: button => go('weigh', { id: Number(button.dataset.id) }),
    openTopic: button => {
      const { topic, lens = 'all', days = 0 } = button.dataset;
      Object.assign(state.filters, DEFAULT_FILTERS, { topic, days: Number(days), tab: lens === 'praise' ? 'Positive' : 'all', status: lens === 'complaints' ? 'critical' : 'all' });
      state.selected.clear();
      go('sort');
    },
    bulkRead: () => applyToPicked(markRead, 'marked as read'),
    bulkSend: () => applyToPicked(sendToPerson, 'sent to a person'),
    export: button => {
      button.closest('dialog')?.close(); // the message would be hidden behind it
      download(core.reviewsToCsv(state.reviews), `revio_report_${new Date().toISOString().slice(0, 10)}.csv`);
      toast(`Downloaded ${plural(state.reviews.length, 'review')}`, 'good');
    },
    deckOpen: () => {
      queue = state.reviews.filter(needsPerson).sort((a, b) => a.positive_probability - b.positive_probability).map(r => r.id);
      deckTotal = queue.length;
      deck.showModal();
      renderDeck();
    },
    deckClose: () => { deckTotal = 0; closeDeck(); },
    deckSkip: () => leaveCard('left', () => queue?.shift()),
    deckRead: () => leaveCard('right', () => {
      const review = findReview(queue?.shift());
      if (!review) return;
      markRead(review);
      saveReviews();
      sound.pop();
      render();
    }),
    deckWeigh: () => { const id = queue[0]; closeDeck(); go('weigh', { id }); }
  });

  $('#sortSearch').addEventListener('input', e => filter({ search: e.target.value }));
  [['sortTopic', 'topic', String], ['sortStatus', 'status', String], ['sortDays', 'days', Number]].forEach(([id, key, type]) => {
    $(`#${id}`).addEventListener('change', e => filter({ [key]: type(e.target.value) }));
  });
  $('#sortOrder').addEventListener('change', e => { state.sort = e.target.value; render(); });
  $('#sortAll').addEventListener('change', e => { state.selected = new Set(e.target.checked ? matching.map(r => r.id) : []); render(); });
  $('#sortList').addEventListener('change', e => {
    const id = Number(e.target.dataset.pick);
    if (!state.selected.delete(id)) state.selected.add(id);
    renderPicked();
  });

  return {
    element: root,
    enter() { active = true; trays.show(); shown = LIST_STEP; labels.show(tags); render(); },
    leave() { active = false; trays.show(false); closeDeck(); labels.hide(tags); },
    resize: arrange,
    refresh: render,
    search() { $('#sortSearch').focus(); },
    hint: key => { const r = findReview(Number(key.slice(1))); return r && truncate(r.text, 90); },
    click: key => { if (key) go('weigh', { id: Number(key.slice(1)) }); }
  };
}
