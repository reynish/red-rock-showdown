import { legalPowerSlots, POWER_DRAFT_TIER_WEIGHTS } from '../data/abilities';
import { state } from '../engine/state';
import {
  GAME_LEVEL_CAP,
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

function supportBadge(ability: HeroAbility): string {
  if (!ability.support) return '';
  const { target } = ability.support;
  return `<span class="self-start rounded border px-1.5 py-0.5 text-[10px] font-bold ${COLOR_PILL_CLASS[target]}">
    ${ability.hasDirectEffect ? 'Direct effect + support for' : ability.boost ? 'Duel boost + support for' : 'Support only for'} <span class="capitalize">${target}</span>
  </span>`;
}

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
  if (content.parentElement) content.parentElement.scrollTop = 0;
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
  const legalSlots = choices.map(card => legalPowerSlots(state.hero.abilities, card.color));
  let selectedSlot = 0;

  if (isReplaceMode) {
    const available = new Set(legalSlots.flat());
    selectedSlot = Math.min(...available);
    for (const idx of available) {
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
          <span>${state.hero.abilities.length} / ${MAX_HERO_POWERS} Power Slots Full • Heal 20% when taking a power</span>
        </div>
        <h2 class="font-western text-xl sm:text-2xl text-amber-100 comic-stroke-sm">
          STAGE ${state.stage} CLEARED (LV ${state.encounter}) — UPGRADE YOUR BUILD!
        </h2>
        <p class="text-xs text-amber-200/90 mt-1 font-sans">
          One power per color. To take a color you already have, select its slot. Color support carries over. Duel boosts reset.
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
          Draft one power for <strong>Slot ${slotNumber} of ${MAX_HERO_POWERS}</strong>. One power per color.
        </p>
      </div>
    `;

  const slotSelectorHtml = isReplaceMode
    ? `
      <div class="mb-3.5 p-2.5 rounded-xl bg-[#221209]/90 border-2 border-[#1a110b]">
        <div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-300 mb-2 text-center">
          Slot to Replace
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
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
                  <div class="font-western text-xs text-amber-100 w-full leading-tight">${equipped.name}</div>
                  <div class="inline-block self-start text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${colorCls}">
                    ⚡ ${equipped.max} ${equipped.color.toUpperCase()} GEMS
                  </div>
                  ${supportBadge(equipped)}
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
                ${supportBadge(ab)}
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
    const picks = content.querySelectorAll<HTMLButtonElement>('.power-draft-pick');

    const syncSelectedSlotUI = () => {
      slotButtons.forEach((btn) => {
        const idx = Number(btn.dataset.replaceSlot);
        btn.setAttribute('aria-pressed', String(idx === selectedSlot));
        if (idx === selectedSlot) {
          btn.className =
            'replace-slot-btn rounded-lg p-2 text-left border-2 transition cursor-pointer flex flex-col gap-1 border-amber-300 bg-amber-900/55 ring-2 ring-amber-300/80 shadow-md';
        } else {
          btn.className =
            'replace-slot-btn rounded-lg p-2 text-left border-2 transition cursor-pointer flex flex-col gap-1 border-amber-950 bg-[#1a0e07]/80 opacity-75 hover:opacity-100';
        }
      });
      picks.forEach((btn, index) => {
        const slots = legalSlots[index];
        btn.disabled = !slots.includes(selectedSlot);
        btn.classList.toggle('opacity-60', btn.disabled);
        btn.querySelector('.draft-action-label')!.textContent = btn.disabled
          ? `SELECT SLOT ${slots[0] + 1} FIRST`
          : `REPLACE SLOT ${selectedSlot + 1}`;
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
        ${victory ? 'GAME VICTORY' : 'GUNNED DOWN'}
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

  const tierOdds = ([1, 2, 3] as const)
    .map((tier) => `${Math.round(POWER_DRAFT_TIER_WEIGHTS[tier] * 100)}% ${DRAFT_TIER_META[tier].shortLabel}`)
    .join(', ');

  openModal(`
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-western text-xl text-amber-200 comic-stroke-sm">GUNSLINGER'S FIELD GUIDE
        <small class="font-sans text-xs text-amber-100/70">v${document.querySelector<HTMLMetaElement>('meta[name="game-version"]')?.content}</small>
      </h2>
      <button id="btn-close-guide" class="wood-btn px-3 py-1 rounded-lg text-xs font-bold">CLOSE</button>
    </div>
    <div class="space-y-2.5 text-xs sm:text-sm font-sans text-amber-100/95 leading-relaxed">
      <p><strong>Board and extra turns</strong> Click or drag adjacent tiles to swap. Match at least 3 Skulls to fire a shot scaled by ATK. A match of 4 or more, or an L or T intersection, gives an extra turn.</p>
      <p><strong>Automatic powers</strong> Gold, Star, Cactus, Tonic and Dynamite charge equipped powers of the same color. Both sides use the same powers. Each power fires at full charge and retains any excess gems.</p>
      <p><strong>Run-long synergies</strong> A support power adds its bonus every time it fires, even before you equip a power of the supported color. Bonuses add together and apply to future direct effects of that color. They carry through fights and replacements until you start a new run.</p>
      <p><strong>Three offers per draft</strong> Every offer rolls its tier first at ${tierOdds} throughout the run. Cards have one property at Tier I, two at Tier II or all three at Tier III. Direct effects and color support repeat. Duel boosts apply on the first cast only.</p>
      <p><strong>Four power slots</strong> Equip one power per color. Start with Snap Shot, then add a power after Levels 5, 10 and 15. Every five levels after that, you can replace a power or keep your loadout for +35% HP and +3 ATK. Taking a power heals 20%.</p>
      <p><strong>Bounties</strong> Pick one upgrade between power drafts. Heal restores a percentage of max HP after each bounty, starting at 15%. Power scales ability damage, healing and shields.</p>
      <p><strong>Duel boosts</strong> ATK adds 4 attack, DEF reduces hits by 10% before shield, PWR adds 0.20× power and HP adds 30 temporary current and maximum HP. The caster loses these boosts after the fight. Boost-only cards give no further benefit in that duel.</p>
      <p><strong>Outlaw powers</strong> Enemies have no powers on Levels 1–5. Powered enemies carry one on Levels 6–10 and up to two from Level 11. Select an outlaw to inspect its powers. Enemy attacks target you, Cactus heals and shields its caster, and Desperado charges other living allies’ powers as well as the caster’s other powers. Outlaws share support bonuses for the current encounter.</p>
      <p><strong>Win the run</strong> Clear Level ${GAME_LEVEL_CAP} for game victory.</p>
    </div>
  `);

  document.getElementById('btn-close-guide')?.addEventListener('click', hideModal);
}
