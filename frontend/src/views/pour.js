import { $, $$, ask, download, esc, face, percent, plural, replay, toast, truncate } from '../ui.js';
import { callApi, explainFailure } from '../api.js';
import { addReviews, core, linesToRows, needsPerson, splitIntoChunks, state, toReview } from '../state.js';
import { SAMPLE_REVIEWS } from '../demo-reviews.js';
import { Jar, JAR } from '../world/props.js';
import { MOOD } from '../world/crowd.js';
import { sound } from '../world/sound.js';

/** Brings many reviews in at once. They fall into a jar asleep and wake up as they are scored. */
export function createPour({ stage, go, actions, changed }) {
  const jar = new Jar(stage);
  const crowd = stage.crowd;
  const root = $('#pour');
  root.innerHTML = `
    <div class="sheet" id="pourStart">
      <h2>Pour them in</h2>
      <div class="tabs" role="group" aria-label="How to add reviews">
        <button data-act="pourTab" data-tab="csv" aria-pressed="true">CSV file</button>
        <button data-act="pourTab" data-tab="text" aria-pressed="false">Paste</button>
        <button data-act="pourTab" data-tab="sample" aria-pressed="false">Try a sample</button>
      </div>
      <div data-pane="csv">
        <label class="drop" id="pourDrop">
          <input type="file" id="pourFile" accept=".csv,text/csv">
          ${face('None', 54)}
          <strong>Drop a CSV here, or choose a file</strong>
          <span class="small">Up to 10 MB and 2,500 reviews. Any column names.</span>
        </label>
        <button class="quiet" data-act="pourTemplate" id="pourTemplate">Download an example file</button>
        <div id="pourMap" hidden></div>
      </div>
      <div data-pane="text" hidden>
        <textarea id="pourText" rows="7" aria-label="Reviews, one per line" placeholder="One review per line"></textarea>
        <div class="row between"><span class="small" id="pourTextCount">0 reviews</span><button class="big" data-act="pourLines" id="pourLines" disabled>Pour them in</button></div>
      </div>
      <div data-pane="sample" hidden>
        <p>${SAMPLE_REVIEWS.length} made-up hotel and restaurant reviews. The model scores them live.</p>
        <button class="big" data-act="pourSample">Pour the sample</button>
      </div>
    </div>
    <div class="sheet" id="pourBusy" hidden>
      <h2 class="huge" id="pourPercent">0%</h2>
      <p id="pourStatus" aria-live="polite"></p>
    </div>
    <div class="sheet" id="pourDone" hidden></div>`;

  let file = null, busy = false, active = false, inJar = [];

  const show = id => ['pourStart', 'pourBusy', 'pourDone'].forEach(name => { $(`#${name}`).hidden = name !== id; if (name === id) replay($(`#${name}`)); });
  // The jar should end up a bit more than half full, whatever the number.
  const sizeFor = n => Math.min(0.78, Math.cbrt((0.52 * Math.PI * JAR.radius ** 2 * JAR.height * 0.6) / (4.19 * Math.max(1, n))));

  function arrange() {
    if (!active) return;
    stage.look({ x: 0, y: 4.2, w: 8, h: 9.4, pitch: 7 }, { ...stage.insets('right'), top: stage.short ? 8 : 44 });
    crowd.pit = { floor: 0.09, radius: JAR.radius, height: JAR.height, neck: 0.66 };
    crowd.arrange(inJar, {
      mode: 'pit',
      spawn: (i, item) => [(Math.random() - 0.5) * 0.4, JAR.height + 2.5 + i * Math.max(0.03, item.r ** 2 * 1.5), (Math.random() - 0.5) * 0.4]
    });
  }

  async function takeFile(chosen) {
    if (!chosen) return;
    if (!/\.csv$/i.test(chosen.name)) { toast('Please choose a CSV file.', 'bad'); return; }
    if (chosen.size > core.MAX_CSV_BYTES) { toast('This file is larger than 10 MB. Please split it into smaller files.', 'bad', 6000); return; }
    let parsed;
    try { parsed = core.parseCsv(await chosen.text(), chosen.name, chosen.size); } catch { toast('The file could not be read.', 'bad'); return; }
    if (!parsed.records.length || !parsed.headers.length) { toast('The CSV needs a header row and at least one review.', 'bad', 6000); return; }
    if (!parsed.complete) { toast('A quoted text in this file is never closed, so its rows cannot be separated. Please check the quotation marks.', 'bad', 8000); return; }
    file = parsed;
    show('pourStart');
    tab('csv');
    showMap();
    sound.pop();
  }

  function forgetFile() {
    file = null;
    $('#pourFile').value = '';
    $('#pourMap').hidden = true;
    $('#pourDrop').hidden = $('#pourTemplate').hidden = false;
  }

  function showMap() {
    const column = index => (index === -1 ? 'none' : esc(file.headers[index]));
    const { rows, skipped, tooLong, overLimit } = core.selectRows(file);
    const left = [
      skipped && `${plural(skipped, 'row')} skipped: empty or under ${core.MIN_REVIEW_CHARS} characters.`,
      tooLong && `${plural(tooLong, 'row')} skipped: over ${core.MAX_REVIEW_CHARS.toLocaleString('en')} characters.`,
      overLimit && `${plural(overLimit, 'row')} over the limit of ${core.MAX_CSV_ROWS.toLocaleString('en')} will be left out.`
    ].filter(Boolean);
    $('#pourDrop').hidden = $('#pourTemplate').hidden = true;
    const box = $('#pourMap');
    box.hidden = false;
    box.innerHTML = `
      <div class="row between"><strong class="clip">${esc(file.filename)}</strong><button class="quiet" data-act="pourForget">Remove</button></div>
      <label class="field">The review text is in
        <select id="pourColumn">${file.headers.map((h, i) => `<option value="${i}" ${i === file.reviewCol ? 'selected' : ''}>${esc(h || `Column ${i + 1}`)}</option>`).join('')}</select>
      </label>
      <ol class="preview">${rows.slice(0, 3).map(r => `<li>${esc(truncate(r.text, 90))}<span class="small">${esc([r.source, r.date].filter(Boolean).join(' · '))}</span></li>`).join('') || '<li>No reviews in this column.</li>'}</ol>
      <p class="small">Also found: date (${column(file.dateCol)}), source (${column(file.sourceCol)}), type of business (${column(file.domainCol)}), ID (${column(file.idCol)}). ${left.join(' ')}</p>
      <button class="big wide" data-act="pourFile" ${rows.length ? '' : 'disabled'}>Pour in ${plural(rows.length, 'review')}</button>`;
    $('#pourColumn').addEventListener('change', e => { file.reviewCol = Number(e.target.value); showMap(); });
  }

  function tab(name) {
    $$('[data-act=pourTab]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === name)));
    $$('[data-pane]', root).forEach(p => { p.hidden = p.dataset.pane !== name; });
  }

  // On failure nothing is kept: a guessed score must never look like a model result.
  async function pour(rows, options = {}) {
    if (busy) return false;
    busy = true;
    show('pourBusy');
    $('#pourPercent').textContent = '0%';
    const r = sizeFor(rows.length);
    inJar = [];
    crowd.arrange([], { mode: 'pit' });
    inJar = rows.map((_, i) => ({ key: `n${i}`, mood: 0, lit: 0, r }));
    arrange();
    jar.pouring = 1;
    // Gives the first characters time to fall before they are scored.
    const fall = new Promise(resolve => setTimeout(resolve, stage.crowd.calm ? 0 : 1500));
    const analysed = [];
    let done = 0, failed = 0, lastError;
    for (const chunk of splitIntoChunks(rows)) {
      $('#pourStatus').textContent = `Weighing ${(done + 1).toLocaleString('en')} to ${(done + chunk.length).toLocaleString('en')} of ${rows.length.toLocaleString('en')}`;
      try {
        const [{ reviews }] = await Promise.all([
          callApi('/revio/batch', { reviews: chunk.map(row => row.text), domains: chunk.map(row => row.domain || null) }),
          fall
        ]);
        reviews.forEach((result, i) => {
          const review = toReview(result, chunk[i]);
          analysed.push(review);
          const seat = inJar[done + i];
          Object.assign(seat, { mood: MOOD[review.sentiment], lit: 1, id: review.id });
          crowd.setLook(seat.key, seat);
          crowd.kick(seat.key, 2 + Math.random() * 3);
        });
        sound.pop();
      } catch (error) {
        console.warn('A group of reviews failed:', error);
        lastError = error;
        failed += chunk.length;
      }
      done += chunk.length;
      $('#pourPercent').textContent = percent(done / rows.length);
    }
    busy = false;
    jar.pouring = 0;
    if (!analysed.length) {
      inJar = [];
      arrange();
      show('pourStart');
      toast(`${explainFailure(lastError)} Nothing was scored.`, 'bad', 7000);
      return false;
    }
    const saved = addReviews(analysed, options);
    // From here on they are the same characters as in the other places.
    inJar.forEach(seat => { if (seat.id) { crowd.rename(seat.key, `r${seat.id}`); seat.key = `r${seat.id}`; } });
    showDone(analysed, failed);
    changed();
    if (!active) toast(`${plural(analysed.length, 'review')} poured in and scored.`, 'good');
    if (!saved) toast('This batch is too large to survive a page refresh. Export it to keep it.', 'bad', 7000);
    return true;
  }

  function showDone(reviews, failed) {
    const { total, positive, mixed, negative } = core.countSentiments(reviews);
    const people = reviews.filter(needsPerson).length;
    const topics = core.topicShares(reviews).filter(t => t.count).slice(0, 4);
    $('#pourDone').innerHTML = `
      <h2>${people === 0 ? 'Nobody has to read any.' : `${people.toLocaleString('en')} of ${total.toLocaleString('en')} need${people === 1 ? 's' : ''} a person.`}</h2>
      <div class="split" id="pourSplit" role="img" aria-label="${negative} negative, ${mixed} mixed, ${positive} positive"><i class="neg"></i><i class="mix"></i><i class="pos"></i></div>
      <p class="row wrap facts">${[['Negative', negative], ['Mixed', mixed], ['Positive', positive]].map(([name, n]) => `<span>${face(name, 26)}<b>${n.toLocaleString('en')}</b> ${name.toLowerCase()} (${percent(n / total)})</span>`).join('')}</p>
      ${topics.length ? `<p>They mostly talk about:</p><ul class="topics">${topics.map(t => `<li><button data-act="openTopic" data-topic="${t.key}">${esc(t.name)}<b>${t.count}</b></button></li>`).join('')}</ul>` : ''}
      ${failed ? `<p class="warn">${plural(failed, 'review')} could not be scored and ${failed === 1 ? 'is' : 'are'} not included.</p>` : ''}
      <div class="row wrap"><button class="big" data-act="goSort">Sort them</button><button data-act="goStacks">Stack them</button><button class="quiet" data-act="pourAgain">Pour in more</button></div>`;
    const bars = $$('#pourSplit i');
    [negative, mixed, positive].forEach((n, i) => { bars[i].style.flexGrow = n; });
    show('pourDone');
    sound.verdict(1);
  }

  Object.assign(actions, {
    pourTab: button => tab(button.dataset.tab),
    pourForget: forgetFile,
    pourFile: async () => { if (await pour(core.selectRows(file).rows)) forgetFile(); },
    pourLines: async () => { if (await pour(linesToRows($('#pourText').value))) { $('#pourText').value = ''; countLines(); } },
    pourSample: async () => {
      if (!state.isDemo && !await ask(`Replace your ${plural(state.reviews.length, 'review')} with the made-up sample?`, 'Replace them')) return;
      pour(SAMPLE_REVIEWS, { fictional: true });
    },
    pourAgain: () => { inJar = []; arrange(); show('pourStart'); },
    goSort: () => go('sort'),
    goStacks: () => go('stacks'),
    pourTemplate: () => {
      const rows = [
        ['review_text', 'date', 'source', 'domain'],
        ['The room was spotless and the staff were exceptionally welcoming. Will definitely return!', '2026-10-12', 'Google Reviews', 'hotel'],
        ['Slow service during peak breakfast hours and our bill had extra charges that needed correcting.', '2026-10-11', 'Yelp', 'restaurant'],
        ['Great central location and quiet rooms, but check-in was delayed by 30 minutes.', '2026-10-10', 'TripAdvisor', 'hotel'],
        ['Excellent dining experience! The truffle pasta was superb and the waiter was very attentive.', '2026-10-08', 'OpenTable', 'restaurant']
      ];
      download(rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\r\n'), 'revio_example.csv');
    }
  });

  function countLines() {
    const n = linesToRows($('#pourText').value).length;
    $('#pourTextCount').textContent = plural(n, 'review');
    $('#pourLines').disabled = !n;
  }
  $('#pourText').addEventListener('input', countLines);
  $('#pourFile').addEventListener('change', e => takeFile(e.target.files[0]));

  // A file can be dropped anywhere in the app.
  addEventListener('dragover', e => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); document.body.classList.add('dragging'); } });
  addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('dragging'); });
  addEventListener('drop', e => {
    if (!e.dataTransfer?.files.length) return;
    e.preventDefault();
    document.body.classList.remove('dragging');
    if (busy) return;
    go('pour');
    takeFile(e.dataTransfer.files[0]);
  });
  addEventListener('beforeunload', e => { if (busy) e.preventDefault(); });

  return {
    element: root,
    enter() {
      active = true;
      jar.show();
      // The summary stays until something else is poured in or its reviews are gone.
      const current = inJar.length > 0 && inJar.some(seat => state.reviews.some(r => `r${r.id}` === seat.key));
      if (!busy && !current) { inJar = []; show('pourStart'); }
      arrange();
    },
    leave() { active = false; jar.show(false); },
    resize: arrange,
    hint: key => { const r = state.reviews.find(x => `r${x.id}` === key); return r && truncate(r.text, 90); },
    click: key => { if (key?.startsWith('r')) go('weigh', { id: Number(key.slice(1)) }); }
  };
}
