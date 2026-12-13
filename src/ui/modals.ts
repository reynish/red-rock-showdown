import { state } from '../engine/state';
import type { AbilityColor, AbilityTier, BountyReward, HeroAbility } from '../types';

const DRAFT_TIER_META: Record<AbilityTier, { label: string; badgeCls: string }> = {
  1: {
    label: 'TIER I • QUICK',
    badgeCls: 'bg-amber-950/90 text-amber-200 border-amber-400/70',
  },
  2: {
    label: 'TIER II • HEAVY',
    badgeCls: 'bg-sky-950/95 text-sky-200 border-sky-400/80',
  },
  3: {
    label: 'TIER III • LEGENDARY',
    badgeCls:
      'bg-purple-950/95 text-yellow-200 border-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.35)]',
  },
};

const COLOR_PILL_CLASS: Record<AbilityColor, string> = {
  dynamite: 'bg-red-950/85 text-red-200 border-red-400/70',
  gold: 'bg-amber-950/85 text-amber-200 border-yellow-400/70',
  star: 'bg-sky-950/85 text-sky-200 border-sky-400/70',
  tonic: 'bg-purple-950/85 text-purple-200 border-purple-400/70',
  cactus: 'bg-emerald-950/85 text-emerald-200 border-emerald-400/70',
};

export function hideModal(): void {
  if (typeof document === 'undefined') return;
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  overlay.classList.remove('flex');
}

function openModal(html: string): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  if (!overlay || !content) return null;
  content.innerHTML = html;
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
  return content;
}

export function showBountyModal(
  choices: BountyReward[],
  onPick: (index: number) => void,
): void {
  if (typeof document === 'undefined') return;

  const content = openModal(`
    <div class="text-center mb-4">
      <div class="text-xs font-bold uppercase tracking-widest text-amber-300">
        Stage ${state.stage} • Level ${state.encounter} Cleared!
      </div>
      <h2 class="font-western text-2xl sm:text-3xl text-amber-100 comic-stroke-sm mt-1">BOUNTY REWARD</h2>
      <p class="text-xs text-amber-200/85 mt-1">
        Pick one upgrade before riding into Level ${state.encounter + 1}.
      </p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      ${choices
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
      hideModal();
      onPick(idx);
    });
  });
}

export function showPowerDraftModal(
  choices: HeroAbility[],
  onPick: (index: number) => void,
): void {
  if (typeof document === 'undefined') return;

  const clearedStage = Math.max(1, Math.floor(state.encounter / 5));
  const nextSlot = Math.min(3, state.hero.abilities.length + 1);

  const content = openModal(`
    <div class="text-center mb-4">
      <div class="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-emerald-950/90 border border-emerald-400/70 text-[11px] font-bold uppercase tracking-widest text-emerald-200 mb-1.5">
        <span>Stage ${clearedStage} Complete</span>
        <span>•</span>
        <span>+20% HP Restored</span>
      </div>
      <h2 class="font-western text-xl sm:text-2xl text-amber-100 comic-stroke-sm">
        LEVEL ${state.encounter} CLEARED — NEW POWER SLOT UNLOCKED!
      </h2>
      <p class="text-xs text-amber-200/90 mt-1 font-sans">
        Draft 1 power for <strong>Slot ${nextSlot} / 3</strong>. Quick Tier I skills cycle fast; Legendary Tier III skills demand heavy gem charges for massive payoffs.
      </p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      ${choices
        .map((ab, i) => {
          const tierMeta = DRAFT_TIER_META[ab.tier];
          const colorCls = COLOR_PILL_CLASS[ab.color];
          return `
            <button data-draft="${i}" class="power-draft-pick wood-btn rounded-xl p-3.5 text-left flex flex-col justify-between gap-2.5">
              <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between gap-1 flex-wrap">
                  <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded border ${tierMeta.badgeCls}">
                    ${tierMeta.label}
                  </span>
                </div>
                <div class="flex items-center gap-2.5 mt-0.5">
                  <div class="w-11 h-11 shrink-0 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} flex items-center justify-center shadow-md">
                    ${ab.icon}
                  </div>
                  <div class="min-w-0">
                    <div class="font-western text-sm text-amber-100 comic-stroke-sm leading-tight">${ab.name}</div>
                    <div class="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${colorCls}">
                      ⚡ ${ab.max} ${ab.color.toUpperCase()} GEMS
                    </div>
                  </div>
                </div>
                <p class="text-xs text-amber-100/95 leading-snug font-sans mt-0.5">${ab.desc}</p>
              </div>
              <div class="w-full text-center py-1 rounded bg-[#24130a]/85 border border-amber-500/50 font-western text-[11px] tracking-wider text-amber-200">
                EQUIP POWER
              </div>
            </button>
          `;
        })
        .join('')}
    </div>
  `);

  content?.querySelectorAll<HTMLButtonElement>('.power-draft-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.draft);
      hideModal();
      onPick(idx);
    });
  });
}

export function showEndModal(
  victory: boolean,
  totalEncounters: number,
  onRestart: () => void,
): void {
  if (typeof document === 'undefined') return;

  openModal(`
    <div class="text-center py-3">
      <div class="text-5xl mb-2">${victory ? '🏆' : '💀'}</div>
      <h2 class="font-western text-3xl ${victory ? 'text-amber-300' : 'text-rose-400'} comic-stroke mb-2">
        ${victory ? 'LEGEND OF THE WEST!' : 'GUNNED DOWN'}
      </h2>
      <p class="text-sm text-amber-100/90 font-sans mb-5">
        ${
          victory
            ? `You defeated El Diablo and conquered all ${totalEncounters} levels across 3 stages!`
            : `The Stranger fell on Stage ${state.stage} • Level ${state.encounter} / ${totalEncounters}.`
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
  if (typeof document === 'undefined') return;

  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-western text-xl text-amber-200 comic-stroke-sm">GUNSLINGER'S FIELD GUIDE</h2>
      <button id="btn-close-guide" class="wood-btn px-3 py-1 rounded-lg text-xs font-bold">CLOSE</button>
    </div>
    <div class="space-y-2.5 text-xs sm:text-sm font-sans text-amber-100/95 leading-relaxed">
      <p><strong>• Shared 8×7 Board &amp; Extra Turns:</strong> Click or drag adjacent tiles to swap. Match <strong>3+ Skulls</strong> to fire an immediate shot scaled by ATK. Any <strong>4+ match</strong> or <strong>L/T intersection</strong> grants <strong>+1 EXTRA TURN!</strong></p>
      <p><strong>• 3-Slot Power Loadout:</strong> You begin with <strong>1 starter power</strong> (3 slots max). Clearing <strong>Level 5</strong> and <strong>Level 10</strong> restores <strong>+20% HP</strong> and opens a <strong>Power Draft</strong> to unlock Slots 2 and 3. Matching colored gems fills equipped cards, which <strong>auto-fire</strong> once cascades settle.</p>
      <p><strong>• Ability Tiers (Speed vs. Impact):</strong>
        <span class="text-amber-300 font-semibold">Tier I • Quick (6–7 gems)</span> fires frequently for reliable poke and defense;
        <span class="text-sky-300 font-semibold">Tier II • Heavy (10–11 gems)</span> delivers stout burst and multi-target swings;
        <span class="text-yellow-300 font-semibold">Tier III • Legendary (14–16 gems)</span> requires big gem reserves for devastating finishers.
      </p>
      <p><strong>• 15-Level Escalation:</strong> <strong>Stage 1 (Lv 1–5)</strong> drifters use skull attacks only (no powers). <strong>Stage 2 (Lv 6–10)</strong> outlaws pack 1 special power. <strong>Stage 3 (Lv 11–15)</strong> pits you against elite multi-power posses and <strong>El Diablo</strong> on Level 15!</p>
    </div>
  `);

  document.getElementById('btn-close-guide')?.addEventListener('click', hideModal);
}
