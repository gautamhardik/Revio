import { $, $$, cueName, esc, face, percent, plural, replay, signed, toast, truncate } from '../ui.js';
import { callApi, explainFailure } from '../api.js';
import { addReviews, core, findReview, markRead, needsPerson, saveReviews, sendToPerson, state, toReview } from '../state.js';
import { Balance } from '../world/props.js';
import { MOOD } from '../world/crowd.js';
import { sound } from '../world/sound.js';

const EXAMPLES = [
  ['Pizza', 'Mixed', 'The pizza arrived steaming hot and crispy, but the delivery driver took fifty minutes and forgot our dipping sauce.'],
  ['Hotel', 'Positive', 'Exceptional experience! The front desk staff upgraded us to the penthouse suite and provided complimentary champagne.'],
  ['Leak', 'Negative', 'Complete disaster. The AC unit leaked dirty water all over our bags and front desk arrogantly refused any compensation.'],
  ['Cafe', 'Mixed', 'Cozy cafe with good coffee, but it was noisy and the parking was expensive.']
];

/** Puts one review on the balance: typed here, or one that is already in the app. */
export function createWeigh({ stage, go, actions }) {
  const balance = new Balance(stage);
  const root = $('#weigh');
  root.innerHTML = `
    <div class="bubble">
      <div class="row between">
        <h2 id="weighTitle">Weigh a review</h2>
        <div class="row tight" id="weighNav" hidden>
          <button class="round" data-act="weighStep" data-step="-1" aria-label="Previous review">←</button>
          <button class="round" data-act="weighStep" data-step="1" aria-label="Next review">→</button>
        </div>
      </div>
      <textarea id="weighText" rows="4" maxlength="5000" aria-label="Customer review" placeholder="Type or paste a customer review"></textarea>
      <p id="weighMeta" class="small" hidden></p>
      <div class="row between" id="weighTyping">
        <span class="small" id="weighCount"></span>
        <div class="row tight">
          <button class="quiet" data-act="weighClear">Clear</button>
          <button class="big" data-act="weighRun" id="weighRun">Weigh it</button>
        </div>
      </div>
      <div class="row wrap" id="weighExamples" role="group" aria-label="Examples">
        ${EXAMPLES.map(([name, mood], i) => `<button class="chip" data-act="weighExample" data-i="${i}">${face(mood, 24)}${name}</button>`).join('')}
      </div>
    </div>
    <div class="sheet" id="weighResult" aria-live="polite" hidden></div>`;
  const text = $('#weighText'), resultBox = $('#weighResult');

  let review = null;      // a stored review, when one is open
  let result = null;      // the score on the balance
  let request = 0;
  let millis = 0;
  let started = false;
  let active = false;

  const audience = () => state.reviews.filter(r => r !== review).slice(0, stage.width < 700 ? 8 : 22);
  function arrange() {
    if (!active) return;
    stage.look({ x: 0, y: 3.35, w: stage.wide ? 9.2 : 10.2, h: 7.2, pitch: 5 }, stage.insets(stage.short ? 'right' : 'left'));
    const crowd = audience();
    stage.crowd.arrange(crowd.map((r, i) => {
      const side = i % 2 ? 1 : -1, n = Math.floor(i / 2);
      return { key: `r${r.id}`, mood: MOOD[r.sentiment], x: side * (0.9 + n * 0.92), y: 0.4, z: -3.4 - (n % 2) * 0.8, r: 0.4 };
    }));
  }

  function count() { $('#weighCount').textContent = `${text.value.length} / ${text.maxLength}`; }

  function showMode() {
    const stored = Boolean(review);
    $('#weighTitle').textContent = stored ? 'On the balance' : 'Weigh a review';
    $('#weighNav').hidden = !stored;
    $('#weighTyping').hidden = stored;
    $('#weighExamples').hidden = stored;
    text.readOnly = stored;
    $('#weighMeta').hidden = !stored;
    if (stored) $('#weighMeta').textContent = [review.source, review.date, `#${review.externalId || review.id}`].filter(Boolean).join(' · ');
  }

  function drop(scored) {
    result = scored;
    resultBox.hidden = true;
    balance.weigh(scored, {
      onLand: cue => sound.block(cue.weight),
      onDone: () => { if (result === scored) { showResult(); sound.verdict(balance.finalMood); } }
    });
  }

  function describe(p, threshold) {
    if (p >= 0.4 && p <= 0.6) return 'That is inside the 40–60% zone, where the model does not decide.';
    const gap = `${(Math.abs(p - threshold) * 100).toFixed(1)} points from the ${percent(threshold)} threshold`;
    return p >= 0.85 || p <= 0.15 ? `A clear result, ${gap}.` : `A moderate result, ${gap}.`;
  }

  function showResult() {
    const p = result.positive_probability, mood = result.display_sentiment ?? result.sentiment;
    const waiting = review ? needsPerson(review) : result.needs_human_review;
    const route = review?.reviewed ? 'You have read this one.' : waiting ? 'A person should read this.' : 'Low priority. No one has to read it.';
    const cues = sign => result.word_contributions.filter(c => Math.sign(c.weight) === sign)
      .map(c => `<li><span>${esc(cueName(c))}</span><b>${signed(c.weight)}</b></li>`).join('') || '<li class="none">Nothing strong</li>';
    resultBox.innerHTML = `
      <div class="verdict ${mood}">
        ${face(mood, 64)}
        <div><h3>${mood}</h3><p>${route}</p></div>
      </div>
      <div class="meter" role="img" aria-label="${percent(p, 1)} positive. Threshold ${percent(result.decision_threshold)}.">
        <i class="needle" id="weighNeedle"></i>
        <i class="mark" id="weighMark"></i>
      </div>
      <p><strong>${percent(p, 1)} positive.</strong> ${describe(p, result.decision_threshold)}</p>
      <div class="row wrap">
        ${review ? `
          <button class="big" data-act="weighRead">${review.reviewed ? 'Mark as unread' : 'Mark as read'}</button>
          ${needsPerson(review) ? '' : '<button data-act="weighSend">Send to a person</button>'}
          <button data-act="weighCopy">Copy text</button>
          <button class="quiet" data-act="weighNew">Weigh a new one</button>`
    : '<button class="big" data-act="weighKeep">Keep this review</button>'}
        <button class="quiet" data-act="explain">How does this work?</button>
      </div>
      <div class="cues">
        <ul class="neg" aria-label="Words that pull down">${cues(-1)}</ul>
        <ul class="pos" aria-label="Words that lift up">${cues(1)}</ul>
      </div>
      <p class="small">Rule applied: ${esc(result.triage_status)}${review ? '' : ` · answered in ${millis} ms`}</p>`;
    $('#weighNeedle').style.left = percent(p, 1);
    $('#weighMark').style.left = percent(result.decision_threshold, 1);
    resultBox.hidden = false;
    replay(resultBox);
    if (!stage.wide) resultBox.scrollIntoView({ block: 'start', behavior: stage.crowd.calm ? 'auto' : 'smooth' });
  }

  async function run() {
    const value = text.value.trim();
    if (!value) { toast('Type a review first, or pick an example.'); text.focus(); return; }
    const mine = ++request;
    const button = $('#weighRun');
    button.disabled = true;
    balance.clear();
    result = null;
    resultBox.hidden = true;
    const begun = performance.now();
    try {
      const scored = await callApi('/revio/predict', { text: value });
      if (mine !== request) return;
      millis = Math.round(performance.now() - begun);
      drop(scored);
    } catch (error) {
      if (mine !== request) return;
      console.warn('Scoring failed:', error);
      toast(`${explainFailure(error)} This review has not been scored.`, 'bad', 6000);
    } finally {
      if (mine === request) button.disabled = false;
    }
  }

  function open(id) {
    const next = findReview(id);
    if (!next) return;
    request++;
    $('#weighRun').disabled = false;
    review = next;
    text.value = next.text;
    showMode();
    arrange();
    drop(next);
  }

  function blank(value = '') {
    request++;
    $('#weighRun').disabled = false;
    review = null;
    result = null;
    text.value = value;
    balance.clear();
    resultBox.hidden = true;
    showMode();
    count();
    arrange();
  }

  function change(edit, message) {
    edit(review);
    saveReviews();
    showResult();
    $('[data-act=weighRead]').focus(); // the pressed button has been replaced
    sound.pop();
    toast(message, 'good');
  }

  Object.assign(actions, {
    weighRun: run,
    weighClear: () => { blank(); text.focus(); },
    weighExample: button => { blank(EXAMPLES[button.dataset.i][2]); run(); },
    weighNew: () => { blank(); text.focus(); },
    weighStep: button => {
      const index = state.reviews.indexOf(review), total = state.reviews.length;
      go('weigh', { id: state.reviews[(index + Number(button.dataset.step) + total) % total].id });
    },
    weighKeep: () => {
      if (!result || result.text !== text.value.trim()) { toast('The text has changed. Weigh it again first.'); return; }
      const kept = toReview(result, { source: 'Weighed by hand', date: core.today() });
      const replaced = state.isDemo;
      addReviews([kept]);
      review = kept;
      showMode();
      showResult();
      $('[data-act=weighRead]').focus();
      arrange();
      toast(replaced ? 'Kept. The example reviews have made room for yours.' : `Kept. You now have ${plural(state.reviews.length, 'review')}.`, 'good');
    },
    weighRead: () => change(r => { if (r.reviewed) r.reviewed = false; else markRead(r); }, review.reviewed ? 'Back in the queue' : 'Marked as read'),
    weighSend: () => change(sendToPerson, 'Sent to a person'),
    weighCopy: async () => {
      try { await navigator.clipboard.writeText(review.text); toast('Copied', 'good'); } catch { toast('The browser did not allow copying.', 'bad'); }
    }
  });
  text.addEventListener('input', count);
  text.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run(); });

  return {
    element: root,
    /** The route: "#weigh/12" opens a stored review. */
    enter({ id } = {}) {
      active = true;
      balance.show();
      if (id && findReview(id)) open(id);
      else if (review || !started) { started = true; blank(EXAMPLES[0][2]); run(); }
      else { showMode(); arrange(); }
    },
    leave() { active = false; balance.show(false); },
    resize: arrange,
    hint: key => { const r = findReview(Number(key.slice(1))); return r && truncate(r.text, 90); },
    click: key => { if (key) go('weigh', { id: Number(key.slice(1)) }); },
    /** Forgets a review that no longer exists. */
    forget() { if (review && !findReview(review.id)) blank(); }
  };
}
