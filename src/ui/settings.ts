import { SoundFX } from '../audio/sound-fx';
import { exitPlaytest, startPlaytest } from '../engine/combat';
import { transitionRun } from '../engine/run';
import { readSave, writeSave } from '../engine/storage';
import { state } from '../engine/state';
import { hideModal, openModal, showFieldGuide, showPlaytestChooser } from './modals';

const row = 'wood-btn flex min-h-13 w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left font-bold tracking-wide';

function icon(path: string): string {
  return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
}

function toggle(id: string, label: string, symbol: string, enabled: boolean): string {
  return `
    <button id="${id}" type="button" class="${row} group" role="switch" aria-checked="${enabled}">
      ${symbol} ${label}
      <span aria-hidden="true" class="ml-auto flex items-center gap-2 text-xs text-amber-100/80 group-aria-checked:text-emerald-200">
        <span class="group-aria-checked:hidden">OFF</span>
        <span class="hidden group-aria-checked:inline">ON</span>
        <span class="w-11 rounded-full border-2 border-[#1a110b] bg-[#38200f] p-0.5 group-aria-checked:bg-emerald-700">
          <span class="block size-4 rounded-full bg-amber-100 shadow-sm group-aria-checked:translate-x-5"></span>
        </span>
      </span>
    </button>`;
}

function confirmReset(content: HTMLElement, onReset: () => void): void {
  const dialog = document.createElement('dialog');
  dialog.className = 'm-auto w-[90%] max-w-sm rounded-xl border-2 border-amber-600 bg-[#24130a] p-5 text-center text-amber-100 backdrop:bg-black/75';
  dialog.setAttribute('aria-labelledby', 'reset-title');
  dialog.setAttribute('aria-describedby', 'reset-warning');
  dialog.innerHTML = `
    <h3 id="reset-title" class="font-western text-xl">Reset game?</h3>
    <p id="reset-warning" class="my-4 font-sans text-sm">
      You’ll lose your current run and start again at level 1. Your high scores will stay.
    </p>
    <form method="dialog" class="flex justify-center gap-3">
      <button id="btn-cancel-reset" autofocus class="wood-btn rounded-lg px-4 py-2" value="cancel">Cancel</button>
      <button id="btn-confirm-reset" class="wood-btn rounded-lg px-4 py-2 text-rose-200" value="reset">Reset game</button>
    </form>`;
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (dialog.returnValue === 'reset') onReset();
    else transitionRun(state, { type: 'CANCEL_RESET' });
  }, { once: true });
  content.append(dialog);
  dialog.showModal();
}

function showSettings(onReset: () => void): void {
  if (state.phase !== 'combat') return;
  const content = openModal(`
    <div class="mb-5 flex items-center justify-between">
      <h2 id="settings-title" class="font-western text-2xl text-amber-200 font-bold text-shadow-md">SETTINGS</h2>
      <button id="btn-close-settings" type="button" class="wood-btn rounded-lg px-3 py-2 text-xs font-bold">CLOSE</button>
    </div>
    <div class="grid gap-3">
      ${toggle('btn-mute', 'Mute', icon('M11 4 5 9H2v6h3l6 5z M16 9l6 6m0-6-6 6'), SoundFX.isMuted())}
      ${toggle('btn-speed', '2× speed', icon('M3 5l9 7-9 7z M12 5l9 7-9 7z'), state.speedMult === 2)}
      <button id="btn-guide" type="button" class="${row}">
        ${icon('M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14')}
        Field Guide
        <span class="ml-auto flex items-center gap-1 text-xs text-amber-200">MANUAL ${icon('m9 6 6 6-6 6')}</span>
      </button>
      <button id="btn-playtest" type="button" class="${row}">
        ${icon('M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z')}
        Playtest builds
        <span class="ml-auto flex items-center gap-1 text-xs text-fuchsia-200">#30 ${icon('m9 6 6 6-6 6')}</span>
      </button>
      <button id="btn-restart" type="button" class="${row} mt-2 text-rose-200">
        ${icon('M3 4v6h6 M3 10a9 9 0 1 1 2 8')} ${state.playtest ? 'Exit playtest' : 'Reset game'}
      </button>
      <p id="reset-status" role="status" class="text-center text-sm empty:hidden"></p>
    </div>`, true);
  if (!content) return;

  content.querySelector('#btn-close-settings')?.addEventListener('click', hideModal);
  content.querySelector('#btn-guide')?.addEventListener('click', showFieldGuide);
  content.querySelector('#btn-playtest')?.addEventListener('click', () => {
    if (state.isBusy) {
      content.querySelector('#reset-status')!.textContent = 'Try again when your turn starts.';
      return;
    }
    showPlaytestChooser(startPlaytest);
  });
  content.querySelector('#btn-mute')?.addEventListener('click', function (this: Element) {
    const muted = String(SoundFX.toggleMute());
    writeSave('deadeye_muted', muted);
    this.setAttribute('aria-checked', muted);
  });
  content.querySelector('#btn-speed')?.addEventListener('click', function (this: Element) {
    state.speedMult = state.speedMult === 1 ? 2 : 1;
    writeSave('deadeye_speed', String(state.speedMult));
    this.setAttribute('aria-checked', String(state.speedMult === 2));
  });
  content.querySelector('#btn-restart')?.addEventListener('click', () => {
    if (state.playtest) {
      hideModal();
      exitPlaytest();
      return;
    }
    const step = transitionRun(state, { type: 'REQUEST_RESET' });
    const status = content.querySelector('#reset-status')!;
    if (step.kind === 'ignored') {
      if (step.reason === 'busy') status.textContent = 'Try again when your turn starts.';
      return;
    }
    for (const effect of step.effects) {
      if (effect.type === 'SHOW_RESET_CONFIRM') {
        status.textContent = '';
        confirmReset(content, onReset);
      }
    }
  });
}

export function initSettings(onReset: () => void): void {
  if (typeof document === 'undefined') return;
  if (readSave('deadeye_muted') === 'true' && !SoundFX.isMuted()) SoundFX.toggleMute();
  document.getElementById('btn-settings')?.addEventListener('click', () => showSettings(onReset));
}
