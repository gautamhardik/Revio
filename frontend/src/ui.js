/** Small helpers shared by every place. */
import core from './core.cjs';

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const esc = core.escapeHtml;
export const plural = (count, noun) => `${count.toLocaleString('en')} ${noun}${count === 1 ? '' : 's'}`;
export const percent = (value, digits = 0) => `${(value * 100).toFixed(digits)}%`;
export const truncate = (text, max) => (text.length > max ? `${text.slice(0, max).trimEnd()}…` : text);
export const signed = weight => `${weight > 0 ? '+' : '−'}${Math.abs(weight).toFixed(2)}`;
export const cueName = cue => (cue.ngram_type === 'char' ? `…${cue.term}…` : cue.term);

/** The same three faces as in the 3D world: round, square and horned. */
export function face(sentiment, size = 36) {
  const eyes = '<g fill="#fff"><ellipse cx="14.5" cy="19" rx="4" ry="4.8"/><ellipse cx="25.5" cy="19" rx="4" ry="4.8"/></g><g fill="#150f2e"><ellipse cx="14.9" cy="19.4" rx="2.1" ry="2.7"/><ellipse cx="25.1" cy="19.4" rx="2.1" ry="2.7"/></g>';
  const line = 'fill="none" stroke="#150f2e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const parts = {
    Positive: `<circle cx="20" cy="21" r="16" fill="#22cf74"/>${eyes}<path d="M14.5 27a6 5 0 0 0 11 0z" fill="#150f2e"/>`,
    Mixed: `<rect x="4.5" y="5.5" width="31" height="31" rx="11" fill="#ffc21f"/>${eyes}<path d="M14.5 29q2-2.6 4 0t4 0t3-1" ${line}/>`,
    Negative: `<path d="M6 3l9 5h10l9-5-1.6 10.5a16 16 0 1 1-24.8 0z" fill="#ff4a38"/>${eyes}<path d="M15 30.5a6 5 0 0 1 10 0M9.5 11.5l7 3.4M30.5 11.5l-7 3.4" ${line}/>`,
    None: `<circle cx="20" cy="21" r="16" fill="#aeb3cf"/><path d="M11 20h7M22 20h7" ${line}/>`
  }[sentiment];
  return `<svg class="face" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">${parts}</svg>`;
}

let toastTimer;
export function toast(message, kind = 'info', ms = 4200) {
  const box = $('#toast');
  box.innerHTML = `${face({ good: 'Positive', bad: 'Negative' }[kind] || 'Mixed', 30)}<span>${esc(message)}</span>`;
  box.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('on'), ms);
}

/** Restarts an entrance animation. */
export function replay(element, name = 'in') {
  element.classList.remove(name);
  void element.offsetWidth;
  element.classList.add(name);
}

export function download(content, filename) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: filename });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Native dialogs keep the focus inside and close with Escape. Resolves to true on "yes". */
export function ask(question, yes) {
  const dialog = $('#ask');
  $('p', dialog).textContent = question;
  $('[value=yes]', dialog).textContent = yes;
  dialog.returnValue = '';
  dialog.showModal();
  return new Promise(resolve => dialog.addEventListener('close', () => resolve(dialog.returnValue === 'yes'), { once: true }));
}
