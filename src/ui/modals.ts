import type { Synergy } from '../engine/synergies';
import { state } from '../engine/state';
import {
  MAX_HERO_POWERS,
  type AbilityColor,
  type AbilityTier,
  type BountyReward,
  type HeroAbility,
} from '../types';

const DRAFT_TIER_META: Record<AbilityTier, { label: string; shortLabel: string; badgeCls: string }> = {
  1: {
    label: 'TIER I • QUICK',
    shortLabel: 'Tier I',
    badgeCls: 'bg-amber-950/90 text-amber-200 border-amber-400/70',
  },
  2: {
    label: 'TIER II • HEAVY',
    shortLabel: 'Tier II',
    badgeCls: 'bg-sky-950/95 text-sky-200 border-sky-400/80',
  },
  3: {
    label: 'TIER III • LEGENDARY',
    shortLabel: 'Tier III',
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
        Pick one upgrade, then heal using your updated stats.
      </p>
      <p class="text-xs text-amber-100 mt-2">
        HP ${state.hero.hp}/${state.hero.maxHp} · ATK ${state.hero.atk} · Heal ${state.hero.bountyHealPct}% · Power ${state.hero.abilityMult.toFixed(2)}×
      </p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      ${choices
        .map(
          (r, i) => `
        <button data-pick="${i}" class="reward-pick wood-btn rounded-xl p-3.5 text-left flex flex-col gap-1.5">
          <div class="w-10 h-10 flex items-center justify-center" aria-hidden="true">${r.icon}</div>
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
  onPick: (choiceIndex: number, replaceSlotIndex?: number) => void,
): void {
  if (typeof document === 'undefined') return;

  const isReplaceMode = state.hero.abilities.length >= MAX_HERO_POWERS;
  let selectedSlot = 0;

  if (isReplaceMode) {
    for (let idx = 1; idx < state.hero.abilities.length; idx++) {
      if (state.hero.abilities[idx].tier < state.hero.abilities[selectedSlot].tier) {
        selectedSlot = idx;
      }
    }
  }

  const slotNumber = state.hero.abilities.length + 1;

  const headerHtml = isReplaceMode
    ? `
      <div class="text-center mb-3.5">
        <div class="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-950/90 border border-amber-400/70 text-[11px] font-bold uppercase tracking-widest text-amber-200 mb-1.5">
          <span>3 / ${MAX_HERO_POWERS} Power Slots Full • Heal 20% when taking a power</span>
        </div>
        <h2 class="font-western text-xl sm:text-2xl text-amber-100 comic-stroke-sm">
          STAGE ${state.stage} CLEARED (LV ${state.encounter}) — UPGRADE YOUR BUILD!
        </h2>
        <p class="text-xs text-amber-200/90 mt-1 font-sans">
          Select one of your 3 powers to replace with a new ability, or keep your loadout
        </p>
      </div>
    `
    : `
      <div class="text-center mb-4">
        <div class="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-emerald-950/90 border border-emerald-400/70 text-[11px] font-bold uppercase tracking-widest text-emerald-200 mb-1.5">
          <span>Slot ${slotNumber} of ${MAX_HERO_POWERS} • Heal 20% when taking a power</span>
        </div>
        <h2 class="font-western text-xl sm:text-2xl text-amber-100 comic-stroke-sm">
          STAGE ${state.stage} CLEARED (LV ${state.encounter}) — NEW POWER SLOT UNLOCKED!
        </h2>
        <p class="text-xs text-amber-200/90 mt-1 font-sans">
          Draft 1 power for <strong>Slot ${slotNumber} of ${MAX_HERO_POWERS}</strong>. Quick Tier I skills cycle fast; Legendary Tier III skills demand heavy gem charges for massive payoffs.
        </p>
      </div>
    `;

  const slotSelectorHtml = isReplaceMode
    ? `
      <div class="mb-3.5 p-2.5 rounded-xl bg-[#221209]/90 border-2 border-[#1a110b]">
        <div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-300 mb-2 text-center">
          Slot to Replace
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          ${state.hero.abilities
            .slice(0, MAX_HERO_POWERS)
            .map((equipped, idx) => {
              const tierMeta = DRAFT_TIER_META[equipped.tier];
              const colorCls = COLOR_PILL_CLASS[equipped.color];
              return `
                <button type="button" data-replace-slot="${idx}" class="replace-slot-btn rounded-lg p-2 text-left border-2 transition cursor-pointer flex flex-col gap-1">
                  <div class="flex items-center justify-between gap-1">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-amber-300">Slot ${idx + 1}</span>
                    <span class="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border ${tierMeta.badgeCls}">
                      ${tierMeta.shortLabel}
                    </span>
                  </div>
                  <div class="font-western text-xs text-amber-100 truncate">${equipped.name}</div>
                  <div class="inline-block self-start text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${colorCls}">
                    ⚡ ${equipped.max} ${equipped.color.toUpperCase()}
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `
    : '';

  const draftCardsHtml = `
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
                ${ab.color === 'star' || ab.color === 'tonic' || ab.color === 'dynamite'
                  ? '<span class="text-xs text-cyan-200">Pairs with ' + (ab.color === 'star' ? 'Tonic or Dynamite' : 'Star') + '</span>' : ''}
              </div>
              <div class="draft-action-label w-full text-center py-1 rounded bg-[#24130a]/85 border border-amber-500/50 font-western text-[11px] tracking-wider text-amber-200">
                ${isReplaceMode ? `REPLACE SLOT ${selectedSlot + 1}` : 'EQUIP POWER'}
              </div>
            </button>
          `;
        })
        .join('')}
    </div>
  `;

  const keepLoadoutHtml = isReplaceMode
    ? `
      <div class="mt-3.5 flex justify-center">
        <button type="button" id="btn-keep-loadout" class="wood-btn w-full sm:w-auto px-5 py-2 rounded-xl font-western text-xs sm:text-sm tracking-wider text-emerald-200 border border-emerald-400/50">
          KEEP CURRENT LOADOUT (+35% HP &amp; +3 ATK)
        </button>
      </div>
    `
    : '';

  const content = openModal(headerHtml + slotSelectorHtml + draftCardsHtml + keepLoadoutHtml);
  if (!content) return;

  if (isReplaceMode) {
    const slotButtons = content.querySelectorAll<HTMLButtonElement>('.replace-slot-btn');
    const actionLabels = content.querySelectorAll<HTMLElement>('.draft-action-label');

    const syncSelectedSlotUI = () => {
      slotButtons.forEach((btn) => {
        const idx = Number(btn.dataset.replaceSlot);
        if (idx === selectedSlot) {
          btn.className =
            'replace-slot-btn rounded-lg p-2 text-left border-2 transition cursor-pointer flex flex-col gap-1 border-amber-300 bg-amber-900/55 ring-2 ring-amber-300/80 shadow-md';
        } else {
          btn.className =
            'replace-slot-btn rounded-lg p-2 text-left border-2 transition cursor-pointer flex flex-col gap-1 border-amber-950 bg-[#1a0e07]/80 opacity-75 hover:opacity-100';
        }
      });
      actionLabels.forEach((lbl) => {
        lbl.textContent = `REPLACE SLOT ${selectedSlot + 1}`;
      });
    };

    syncSelectedSlotUI();

    slotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = Number(btn.dataset.replaceSlot);
        syncSelectedSlotUI();
      });
    });

    content.querySelector<HTMLButtonElement>('#btn-keep-loadout')?.addEventListener('click', () => {
      hideModal();
      onPick(-1);
    });
  }

  content.querySelectorAll<HTMLButtonElement>('.power-draft-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.draft);
      hideModal();
      if (isReplaceMode) {
        onPick(idx, selectedSlot);
      } else {
        onPick(idx);
      }
    });
  });
}

export function showSynergyModal(
  options: Synergy[],
  onPick: (choice: Synergy) => void,
): void {
  const content = openModal(`
    <h2 class="font-western text-xl text-center text-amber-200">Choose one synergy</h2>
    <p class="text-sm text-center mb-3">Star and its partner can fire in either order. Progress lasts for this fight. Your choice stays until you take another power.</p>
    <div class="grid gap-2 sm:grid-cols-2">
    ${options.map((s, i) => `
      <button class="wood-btn rounded-lg text-left p-3" data-link="${i}">
        <span class="block text-xs uppercase text-cyan-200">Star + ${s.color}</span>
        <strong class="block font-western text-amber-200">${s.name}</strong>
        <span class="block font-sans text-xs">${s.desc}</span>
      </button>`).join('')}
    </div>`);
  if (content?.parentElement) content.parentElement.scrollTop = 0;
  content?.querySelectorAll<HTMLButtonElement>('[data-link]').forEach(btn => {
    btn.onclick = () => {
      hideModal();
      onPick(options[Number(btn.dataset.link)]);
    };
  });
}

export function showEndModal(victory: boolean, onRestart: () => void): void {
  if (typeof document === 'undefined') return;

  const finalLoadoutHtml =
    state.hero.abilities.length > 0
      ? `
        <div class="mb-5 mx-auto max-w-md rounded-xl bg-[#221209]/90 border-2 border-[#1a110b] p-3">
          <div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-300 mb-2">
            Final Equipped Powers
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2">
            ${state.hero.abilities
              .map((ab) => {
                const tierMeta = DRAFT_TIER_META[ab.tier];
                return `
                  <span class="text-xs font-bold px-2.5 py-1 rounded-lg border ${tierMeta.badgeCls}">
                    ${ab.name} [${tierMeta.shortLabel}]
                  </span>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      : '';

  openModal(`
    <div class="text-center py-3">
      <div class="text-5xl mb-2">${victory ? '🏆' : '💀'}</div>
      <h2 class="font-western text-3xl ${victory ? 'text-amber-300' : 'text-rose-400'} comic-stroke mb-2">
        ${victory ? 'LEGEND OF THE WEST!' : 'GUNNED DOWN'}
      </h2>
      <p class="text-sm text-amber-100/90 font-sans mb-4">
        ${
          victory
            ? `Cleared Level ${state.encounter}!`
            : `The Stranger fell on Stage ${state.stage} • Level ${state.encounter} (Best: Level ${state.bestEncounter}).`
        }
      </p>
      ${finalLoadoutHtml}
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
      <h2 class="font-western text-xl text-amber-200 comic-stroke-sm">GUNSLINGER'S FIELD GUIDE
        <small class="font-sans text-xs text-amber-100/70">v${document.querySelector<HTMLMetaElement>('meta[name="game-version"]')?.content}</small>
      </h2>
      <button id="btn-close-guide" class="wood-btn px-3 py-1 rounded-lg text-xs font-bold">CLOSE</button>
    </div>
    <div class="space-y-2.5 text-xs sm:text-sm font-sans text-amber-100/95 leading-relaxed">
      <p><strong>• Shared 8×7 Board &amp; Extra Turns:</strong> Click or drag adjacent tiles to swap. Match <strong>3+ Skulls</strong> to fire an immediate shot scaled by ATK. Any <strong>4+ match</strong> or <strong>L/T intersection</strong> grants <strong>+1 EXTRA TURN!</strong></p>
      <p><strong>• Synergies</strong> Equip Star with Tonic or Dynamite to choose one automatic bonus. Either power can fire first. The hero panel tracks banked casts (★ and partner color). Progress resets each fight.</p>
      <p><strong>• Bounties</strong> Pick one upgrade between power drafts. Heal restores a percentage of max HP after each bounty, starting at 15%. Power scales ability damage, healing and shields.</p>
      <p><strong>• 3-Slot Power Loadout &amp; Drafts Every 5 Levels:</strong> You start with <strong>1 power</strong> (3 slots max). Every 5th level opens a <strong>Power Draft</strong> (heal 20% when taking a power), unlocking <strong>Slots 2 &amp; 3</strong> at <strong>Levels 5 &amp; 10</strong>, then letting you <strong>replace &amp; upgrade</strong> existing slots at <strong>Levels 15, 20, 25+</strong> with rising Tier III odds (or keep your current loadout for <strong>+35% HP &amp; +3 ATK</strong>).</p>
      <p><strong>• Ability Tiers (Speed vs. Impact):</strong>
        <span class="text-amber-300 font-semibold">Tier I • Quick (6–7 gems)</span> cycles rapidly for reliable poke and shields;
        <span class="text-sky-300 font-semibold">Tier II • Heavy (10–11 gems)</span> delivers stout burst and multi-target swings;
        <span class="text-yellow-300 font-semibold">Tier III • Legendary (14–16 gems)</span> demands big gem reserves for devastating finishers.
      </p>
      <p><strong>• Endless Frontier Stages:</strong> <strong>Stage 1 (Lv 1–5)</strong> drifters use skull attacks only (no powers). <strong>Stage 2 (Lv 6–10)</strong> outlaws pack 1 special power. <strong>Stage 3+ (Lv 11, 15, 20, 25...)</strong> unleashes multi-power elites and escalating stage bosses as far as you can survive!</p>
    </div>
  `);

  document.getElementById('btn-close-guide')?.addEventListener('click', hideModal);
}
