import { $, $$, esc, face, percent, plural, truncate } from '../ui.js';
import { core, needsPerson, state } from '../state.js';
import { MOOD } from '../world/crowd.js';
import { columnSeat, columnShape } from '../world/layouts.js';

const SHORT = { billing: 'Billing', facility: 'Building', delay: 'Waiting', staff: 'Staff', cleanliness: 'Cleanliness', food: 'Food' };
const LENSES = { all: () => true, complaints: r => r.sentiment !== 'Positive', praise: r => r.sentiment === 'Positive' };
const MOST = 2600;

/** The same characters, standing on each other's heads: one column per topic, week or mood. */
export function createStacks({ stage, actions, labels, go }) {
  const root = $('#stacks');
  const press = (act, options) => options.map(([key, name]) => `<button data-act="${act}" data-key="${key}">${name}</button>`).join('');
  root.innerHTML = `
    <div class="sheet tall">
      <h2 id="stackTitle"></h2>
      <div class="tabs" role="group" aria-label="Stack by">${press('stackBy', [['topic', 'Topics'], ['week', 'Weeks'], ['mood', 'Moods']])}</div>
      <div class="tabs slim" role="group" aria-label="Which reviews">${press('stackLens', [['all', 'Everything'], ['complaints', 'Complaints'], ['praise', 'Praise']])}</div>
      <label class="field">From <select id="stackDays"><option value="0">all dates</option><option value="7">the last 7 days</option><option value="30">the last 30 days</option><option value="90">the last 90 days</option></select></label>
      <div id="stackText"></div>
    </div>`;
  let by = 'topic', lens = 'all', days = 0, active = false, tags = [], columns = [];

  function build() {
    const reviews = core.withinDays(state.reviews, days).filter(LENSES[lens]);
    if (by === 'mood') {
      columns = ['Negative', 'Mixed', 'Positive'].map(mood => ({ key: mood, name: mood, reviews: reviews.filter(r => r.sentiment === mood) }));
    } else if (by === 'week') {
      columns = core.weeklyBuckets(reviews, 12).map(week => ({
        key: String(week.start), name: core.formatDay(week.start).replace(/ \d{4}$/, ''), week,
        reviews: reviews.filter(r => { const t = core.parseDate(r.date); return t !== null && t >= week.start && t <= week.end; })
      }));
    } else {
      columns = core.topicShares(reviews).map(t => ({ key: t.key, name: SHORT[t.key], topic: t, reviews: reviews.filter(r => core.mentionsTopic(t.key, r.text)) }));
    }
    return reviews;
  }

  function arrange() {
    if (!active) return;
    const wide = stage.wide;
    const width = wide ? 12 : 7.2, height = wide ? 6.4 : 6;
    const seats = columns.reduce((sum, c) => sum + c.reviews.length, 0);
    const per = Math.max(1, Math.ceil(seats / MOST)); // one character stands for several reviews when there are very many
    const tallest = Math.max(1, ...columns.map(c => Math.ceil(c.reviews.length / per)));
    const shape = columnShape(tallest, columns.length, width, height);
    stage.look({ x: 0, y: 3.05, w: width + 0.6, h: height + 1.7, pitch: 8 }, { ...stage.insets('right'), ...(!wide && { bottom: Math.round(stage.height * 0.6) }) });
    const tiny = shape.slot * stage.visible().scale < 66;
    const items = [], used = new Set();
    columns.forEach((column, c) => {
      const x = (c - (columns.length - 1) / 2) * shape.slot;
      column.reviews.slice().sort((a, b) => a.positive_probability - b.positive_probability).filter((_, i) => i % per === 0).forEach((review, i) => {
        const [sx, sy, sz] = columnSeat(i, x, shape);
        // A review about two topics stands in two columns.
        const key = used.has(review.id) ? `r${review.id}:${column.key}` : `r${review.id}`;
        used.add(review.id);
        items.push({ key, mood: MOOD[review.sentiment], x: sx, y: sy, z: sz, r: shape.r });
      });
    });
    stage.crowd.arrange(items, { stagger: 0.55 });
    labels.remove(tags);
    tags = columns.map((column, c) => {
      const tag = labels.make(`<b>${column.reviews.length.toLocaleString('en')}</b><span>${esc(column.name)}</span>`, tiny ? 'tag tiny' : 'tag', by === 'week' ? null : () => openColumn(column));
      if (tiny) tag.title = column.name;
      stage.anchor(tag, (c - (columns.length - 1) / 2) * shape.slot, -0.12, 0.5);
      return tag;
    });
    labels.show(tags);
    $('#stackPer')?.remove();
    if (per > 1) $('#stackText').insertAdjacentHTML('afterbegin', `<p class="small" id="stackPer">One character stands for ${per} reviews.</p>`);
  }

  function openColumn(column) {
    if (by === 'topic') actions.openTopic({ dataset: { topic: column.key, lens, days } });
    else if (by === 'mood') { Object.assign(state.filters, { tab: column.key, search: '', topic: 'all', status: 'all', days }); go('sort'); }
  }

  function render() {
    const reviews = build();
    $$('[data-act=stackBy]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === by)));
    $$('[data-act=stackLens]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === lens)));
    $('#stackDays').value = String(days);
    const counts = core.countSentiments(reviews);
    const waiting = reviews.filter(needsPerson).length;
    const top = columns.length ? columns.reduce((best, c) => (c.reviews.length > best.reviews.length ? c : best)) : null;
    const subject = { all: 'reviews', complaints: 'complaints', praise: 'happy reviews' }[lens];
    const leaders = columns.filter(c => c.reviews.length === top?.reviews.length).length;
    $('#stackTitle').textContent = !reviews.length ? `No ${subject} here` : !top?.reviews.length ? 'Nothing stands out'
      : by === 'topic' ? `${{ all: 'Most talked about', complaints: 'Most complained about', praise: 'Most praised' }[lens]}: ${top.topic.name.toLowerCase()}`
        : by === 'week' ? (leaders > 1 ? `${leaders} weeks tie for the busiest` : `Busiest in the week of ${top.name}`) : leaders > 1 ? 'No mood leads' : `${top.name} reviews lead`;

    const undated = by === 'week' ? reviews.length - columns.reduce((n, c) => n + c.reviews.length, 0) : 0;
    const parts = [`<p>${plural(reviews.length, 'review')}: ${counts.negative} negative, ${counts.mixed} mixed and ${counts.positive} positive. ${waiting ? `${waiting} still need${waiting === 1 ? 's' : ''} a person.` : 'None is waiting for a person.'}</p>`];
    if (by === 'topic') {
      parts.push(`<ul class="topics long">${columns.map(({ topic }) => `
        <li><button data-act="openTopic" data-topic="${topic.key}" data-lens="${lens}" data-days="${days}" ${topic.count ? '' : 'disabled'}>
          <span><strong>${esc(topic.name)}</strong>${topic.sample ? `<span class="small">“${esc(truncate(topic.sample, 80))}”</span>` : ''}</span><b>${topic.pct}%</b>
        </button></li>`).join('')}</ul><p class="small">A review can mention several topics. Topics are found by keyword.</p>`);
    } else if (by === 'week') {
      parts.push(columns.length ? `<ul class="weeks">${columns.slice().reverse().map(({ week }) => `
        <li><strong>${core.formatDay(week.start)} to ${core.formatDay(week.end)}</strong><span class="row tight">${face('Negative', 22)}${week.negative} ${face('Mixed', 22)}${week.mixed} ${face('Positive', 22)}${week.positive}</span></li>`).join('')}</ul>
        ${undated ? `<p class="small">${plural(undated, 'review')} without a readable date, or older than twelve weeks, left out.</p>` : ''}` : '<p>None of these reviews has a date that could be read.</p>');
    } else {
      const latest = reviews.slice().sort((a, b) => (core.parseDate(b.date) ?? 0) - (core.parseDate(a.date) ?? 0)).slice(0, 8);
      parts.push(`<p>${['Negative', 'Mixed', 'Positive'].map(m => `${percent(reviews.length ? counts[m.toLowerCase()] / reviews.length : 0)} ${m.toLowerCase()}`).join(', ')}. The latest ones:</p>
        <ul class="list">${latest.map(r => `<li><button data-act="openReview" data-id="${r.id}">${face(r.sentiment, 34)}<span><strong>${esc(truncate(r.text, 90))}</strong><span class="small">${esc([r.source, r.date].filter(Boolean).join(' · '))}</span></span></button></li>`).join('')}</ul>`);
    }
    $('#stackText').innerHTML = parts.join('');
    arrange();
  }

  Object.assign(actions, {
    stackBy: button => { by = button.dataset.key; render(); },
    stackLens: button => { lens = button.dataset.key; render(); }
  });
  $('#stackDays').addEventListener('change', e => { days = Number(e.target.value); render(); });

  const idOf = key => Number(key.slice(1).split(':')[0]);
  return {
    element: root,
    enter() { active = true; render(); },
    leave() { active = false; labels.remove(tags); tags = []; },
    resize: arrange,
    refresh: render,
    hint: key => { const r = state.reviews.find(x => x.id === idOf(key)); return r && truncate(r.text, 90); },
    click: key => { if (key) go('weigh', { id: idOf(key) }); }
  };
}
