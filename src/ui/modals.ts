import { SoundFX } from '../audio/sound-fx';
import { BOUNTY_REWARDS } from '../data/bounties';
import { state } from '../engine/state';

export function hideModal(): void {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  overlay.classList.remove('flex');
}

function openModal(html: string): HTMLElement | null {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  if (!overlay || !content) return null;
  content.innerHTML = html;
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
  return content;
}

export function showBountyModal(onAdvance: (nextEncounter: number) => void): void {
  const picks = [...BOUNTY_REWARDS].sort(() => Math.random() - 0.5).slice(0, 3);

  const content = openModal(`
    <div class="text-center mb-4">
      <div class="text-xs font-bold uppercase tracking-widest text-amber-300">Encounter ${state.encounter} Cleared!</div>
      <h2 class="font-western text-2xl sm:text-3xl text-amber-100 comic-stroke-sm mt-1">BOUNTY REWARD</h2>
      <p class="text-xs text-amber-200/85 mt-1">Pick one upgrade before riding into Encounter ${state.encounter + 1}.</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      ${picks
        .map(
          (r, i) => `
        <button data-pick="${i}" class="reward-pick wood-btn rounded-xl p-3.5 text-left flex flex-col gap-1.5">
          <div class="text-3xl">${r.icon}</div>
          <div class="font-western text-sm text-amber-200">${r.title}</div>
          <div class="text-xs text-amber-100/90 leading-snug font-sans">${r.desc}</div>
        </button>
      `,
        )
        .join('')}
    </div>
  `);

  content?.querySelectorAll<HTMLButtonElement>('.reward-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.pick);
      picks[idx]?.apply();
      state.hero.lv++;
      SoundFX.heal();
      hideModal();
      onAdvance(state.encounter + 1);
    });
  });
}

export function showEndModal(
  victory: boolean,
  totalEncounters: number,
  onRestart: () => void,
): void {
  openModal(`
    <div class="text-center py-3">
      <div class="text-5xl mb-2">${victory ? '🏆' : '💀'}</div>
      <h2 class="font-western text-3xl ${victory ? 'text-amber-300' : 'text-rose-400'} comic-stroke mb-2">
        ${victory ? 'LEGEND OF THE WEST!' : 'GUNNED DOWN'}
      </h2>
      <p class="text-sm text-amber-100/90 font-sans mb-5">
        ${
          victory
            ? `You defeated El Diablo and cleared all ${totalEncounters} encounters!`
            : `The Stranger fell on Encounter ${state.encounter} / ${totalEncounters}.`
        }
      </p>
      <button id="btn-modal-restart" class="wood-btn px-6 py-2.5 rounded-xl font-western text-base text-amber-100">
        PLAY AGAIN
      </button>
    </div>
  `);

  document.getElementById('btn-modal-restart')?.addEventListener('click', () => {
    hideModal();
    onRestart();
  });
}

export function showFieldGuide(): void {
  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-western text-xl text-amber-200 comic-stroke-sm">GUNSLINGER'S FIELD GUIDE</h2>
      <button id="btn-close-guide" class="wood-btn px-3 py-1 rounded-lg text-xs font-bold">CLOSE</button>
    </div>
    <div class="space-y-2.5 text-xs sm:text-sm font-sans text-amber-100/95 leading-relaxed">
      <p><strong>• Match-3 Shared Board:</strong> Click or drag adjacent tiles to swap. Match <strong>3+ Skulls</strong> to fire an immediate Attack scaled by your ATK.</p>
      <p><strong>• Auto-Trigger Powers:</strong> Matching colored gems fills your 5 ability cards below the board. When a bar hits max and cascades settle, it <strong>auto-fires</strong>!</p>
      <p><strong>• Extra Turns:</strong> Any <strong>4+ match</strong> (or L/T intersection) grants <strong>+1 EXTRA TURN!</strong></p>
      <p><strong>• Targeting:</strong> Click any living outlaw on the right to focus your fire. Clear all 10 encounters to defeat <strong>El Diablo</strong>!</p>
    </div>
  `);

  document.getElementById('btn-close-guide')?.addEventListener('click', hideModal);
}
