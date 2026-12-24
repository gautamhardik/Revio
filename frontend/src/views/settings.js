import { $, $$, ask, toast } from '../ui.js';
import { callApi } from '../api.js';
import { ACCENTS, DEFAULT_SETTINGS, resetReviews, saveSettings, state } from '../state.js';
import { setSound, sound } from '../world/sound.js';

export function createSettings({ stage, actions, changed }) {
  const dialog = $('#settings');
  const night = matchMedia('(prefers-color-scheme: dark)');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  function apply() {
    const { theme, accent, workspaceName, calm } = state.settings;
    const dark = theme === 'dark' || (theme === 'system' && night.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.style.setProperty('--accent', ACCENTS[accent]);
    $('#workspace').textContent = workspaceName;
    stage.crowd.calm = calm || still.matches || Boolean(stage.flat);
    document.documentElement.classList.toggle('calm', stage.crowd.calm);
    $('#soundButton').setAttribute('aria-pressed', String(state.settings.sound));
    $('#soundButton').setAttribute('aria-label', state.settings.sound ? 'Turn sound off' : 'Turn sound on');
    $$('[data-act=theme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === theme)));
    $$('[data-act=accent]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === accent)));
    $('#calmBox').checked = calm;
    stage.onTheme?.();
  }
  const set = changes => { Object.assign(state.settings, changes); saveSettings(); apply(); };

  async function health() {
    const line = $('#healthLine');
    line.textContent = 'Asking the server…';
    const begun = performance.now();
    try {
      const [body, models] = await Promise.all([callApi('/health'), callApi('/revio/models')]);
      line.textContent = `Working. ${body.active_model}, threshold ${models[`${models.active_default}_threshold`]}, answered in ${Math.round(performance.now() - begun)} ms.`;
    } catch {
      line.textContent = 'The scoring service could not be reached.';
    }
  }

  Object.assign(actions, {
    settings: () => { $('#nameBox').value = state.settings.workspaceName; dialog.showModal(); health(); },
    closeDialog: button => button.closest('dialog').close(),
    explain: () => $('#explain').showModal(),
    health,
    theme: button => { set({ theme: button.dataset.key }); sound.tap(); },
    accent: button => { set({ accent: button.dataset.key }); sound.tap(); },
    sound: () => { set({ sound: !state.settings.sound }); setSound(state.settings.sound); sound.pop(); },
    reset: async () => {
      dialog.close();
      if (!await ask('Remove all your reviews from this browser tab and show the examples again?', 'Remove them')) return;
      resetReviews();
      changed();
      toast('Your reviews were removed from this tab', 'good');
    }
  });
  $('#nameBox').addEventListener('change', e => set({ workspaceName: e.target.value.trim() || DEFAULT_SETTINGS.workspaceName }));
  $('#calmBox').addEventListener('change', e => set({ calm: e.target.checked }));
  // A press on the backdrop closes a dialog; a press on its own padding does not.
  $$('dialog').forEach(d => d.addEventListener('click', e => {
    const box = d.getBoundingClientRect();
    if (e.target === d && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) d.close();
  }));
  night.addEventListener('change', apply);
  still.addEventListener('change', apply);
  // Browsers only allow sound after the first press.
  if (state.settings.sound) addEventListener('pointerdown', () => setSound(state.settings.sound), { once: true });
  apply();
}
