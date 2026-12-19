import { legalPowerSlots, POWER_DRAFT_TIER_WEIGHTS } from '../data/abilities';
import { loadHighScores } from '../engine/scores';
import { transitionStage } from '../engine/stage';
import { state } from '../engine/state';
import {
  GAME_LEVEL_CAP,
  MAX_HERO_POWERS,
  POWER_UNLOCK_INTERVAL,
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

function supportBadge(ability: HeroAbility, sizeCls = 'text-[10px]'): string {
  if (!ability.support) return '';
  const { target } = ability.support;
  return `<span class="self-start rounded border px-1.5 py-0.5 ${sizeCls} font-bold ${COLOR_PILL_CLASS[target]}">
    ${ability.hasDirectEffect ? 'Direct effect + support for' : ability.boost ? 'Duel boost + support for' : 'Support only for'} <span class="capitalize">${target}</span>
  </span>`;
}

function propertyBadges(ability: HeroAbility, compact = false): string {
  const sizeCls = compact ? 'text-[9px] sm:text-[10px]' : 'text-[10px]';
  const support = supportBadge(ability, sizeCls);
  const boost = ability.boost
    ? `<span class="self-start rounded border px-1.5 py-0.5 ${sizeCls} font-bold bg-purple-950/85 text-purple-200 border-purple-400/70">
        ${ability.hasDirectEffect || ability.support ? 'Duel boost' : 'Duel boost only'} · first cast
      </span>`
    : '';
  if (!support) return boost;
  return `<div class="flex flex-wrap gap-1">${support}${boost}</div>`;
}

function powerCardDetailsHtml(ability: HeroAbility, compact = false): string {
  const tierMeta = DRAFT_TIER_META[ability.tier];
  const colorCls = COLOR_PILL_CLASS[ability.color];
  if (compact) {
    return `
      <div class="flex items-center justify-between gap-1 flex-wrap">
        <span class="text-[9px] px-1.5 font-extrabold uppercase tracking-wider py-0.5 rounded border ${tierMeta.badgeCls}">
          ${tierMeta.shortLabel}
        </span>
      </div>
      <div class="flex items-center gap-2 mt-0.5">
        <div class="w-8 h-8 shrink-0 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ability.bgClass} flex items-center justify-center shadow-md" aria-hidden="true">
          ${ability.icon}
        </div>
        <div class="min-w-0 break-words font-western text-sm text-amber-100 leading-tight [text-shadow:0_1px_2px_#000]">${ability.name}</div>
      </div>
      <div class="self-start whitespace-nowrap text-[9px] px-1.5 font-bold uppercase tracking-wider py-0.5 rounded border ${colorCls}">
        ⚡ ${ability.max} ${ability.color.toUpperCase()} GEMS
      </div>
      <p class="text-[11px] sm:text-xs text-amber-100/95 leading-snug font-sans mt-0.5">${ability.desc}</p>
      ${propertyBadges(ability, true)}
    `;
  }
  return `
    <div class="flex items-center justify-between gap-1 flex-wrap">
      <span class="text-[10px] px-2 font-extrabold uppercase tracking-wider py-0.5 rounded border ${tierMeta.badgeCls}">
        ${tierMeta.label}
      </span>
    </div>
    <div class="flex items-center gap-2.5 mt-0.5">
      <div class="w-11 h-11 shrink-0 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ability.bgClass} flex items-center justify-center shadow-md" aria-hidden="true">
        ${ability.icon}
      </div>
      <div class="min-w-0">
        <div class="font-western text-sm text-amber-100 comic-stroke-sm leading-tight">${ability.name}</div>
        <div class="inline-block mt-1 text-[10px] px-1.5 font-bold uppercase tracking-wider py-0.5 rounded border ${colorCls}">
          ⚡ ${ability.max} ${ability.color.toUpperCase()} GEMS
        </div>
      </div>
    </div>
    <p class="text-xs text-amber-100/95 leading-snug font-sans mt-0.5">${ability.desc}</p>
    ${propertyBadges(ability)}
  `;
}

let returnFocus: HTMLElement | null = null;

function setGameInert(inert: boolean): void {
  document.querySelectorAll<HTMLElement>('header.game-header, main.arena').forEach(el => { el.inert = inert; });
}

export function hideModal(): void {
  if (typeof document === 'undefined') return;
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  overlay.classList.remove('flex');
  setGameInert(false);
  returnFocus?.focus();
  returnFocus = null;
}

export function openModal(html: string, dismissible = false): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  if (!overlay || !content) return null;
  if (document.activeElement && document.activeElement instanceof HTMLElement && !overlay.contains(document.activeElement)) {
    returnFocus = document.activeElement;
  }
  setGameInert(true);
  content.innerHTML = html;
  if (content.parentElement) content.parentElement.scrollTop = 0;
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
  const title = content.querySelector('h2');
  if (title && content.parentElement) {
    title.id ||= 'modal-title';
    content.parentElement.setAttribute('aria-labelledby', title.id);
  }
  overlay.onclick = dismissible ? event => {
    if (event.target === overlay) hideModal();
  } : null;
  overlay.onkeydown = dismissible ? event => {
    if (event.key === 'Escape' && !content.querySelector('dialog[open]')) hideModal();
  } : null;
  content.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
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
        Pick one upgrade for the rest of this run, then heal using your updated stats.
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

  const cards = state.hero.abilities;
  const full = cards.length === MAX_HERO_POWERS;
  const legalSlots = choices.map(card => legalPowerSlots(cards, card.color));
  const canChooseSlot = legalSlots.some(slots => slots.length > 1);
  let selectedSlot = 0;
  for (let i = 1; i < cards.length; i++) {
    if (cards[i].tier < cards[selectedSlot].tier) selectedSlot = i;
  }

  const targetSlot = (index: number) => legalSlots[index].length === 1 ? legalSlots[index][0] : selectedSlot;
  const actionLabel = (index: number) => {
    const slot = targetSlot(index);
    return cards[slot] ? `REPLACE ${cards[slot].name} · SLOT ${slot + 1}` : `ADD TO SLOT ${slot + 1}`;
  };

  const headerHtml = `
    <div class="text-center mb-4">
      <div class="inline-flex px-3 py-0.5 rounded-full bg-emerald-950/90 border border-emerald-400/70 text-[11px] font-bold uppercase tracking-widest text-emerald-200 mb-1.5">
        ${cards.length} / ${MAX_HERO_POWERS} powers equipped • Heal 20% when taking a power
      </div>
      <h2 class="font-western text-xl sm:text-2xl text-amber-100 comic-stroke-sm">
        STAGE ${state.stage} CLEARED (LV ${state.encounter}) — CHOOSE A POWER
      </h2>
      <p class="text-xs text-amber-200/90 mt-1 font-sans">
        One power per color. A matching color replaces your current power of that color.
        ${full ? 'You can also keep your loadout.' : 'A new color fills an empty slot.'}
      </p>
    </div>
  `;

  const slotSelectorHtml = canChooseSlot
    ? `
      <div class="mb-3.5 p-2.5 rounded-xl bg-[#221209]/90 border-2 border-[#1a110b]">
        <div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-300 mb-2 text-center">
          Choose a slot for a new color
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
        .map(
          (ab, i) => `
            <button data-draft="${i}" class="power-draft-pick wood-btn rounded-xl p-3.5 text-left flex flex-col justify-between gap-2.5">
              <div class="flex flex-col gap-2">
                ${powerCardDetailsHtml(ab)}
              </div>
              <div class="draft-action-label w-full text-center py-1 rounded bg-[#24130a]/85 border border-amber-500/50 font-western text-[11px] tracking-wider text-amber-200">
                ${actionLabel(i)}
              </div>
            </button>
          `,
        )
        .join('')}
    </div>
  `;

  const keepLoadoutHtml = full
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

  if (canChooseSlot) {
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
        btn.querySelector('.draft-action-label')!.textContent = actionLabel(index);
      });
    };

    syncSelectedSlotUI();

    slotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = Number(btn.dataset.replaceSlot);
        syncSelectedSlotUI();
      });
    });

  }

  content.querySelector<HTMLButtonElement>('#btn-keep-loadout')?.addEventListener('click', () => {
    hideModal();
    onPick(-1);
  });

  content.querySelectorAll<HTMLButtonElement>('.power-draft-pick').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const slot = targetSlot(index);
      const current = cards[slot];
      if (!current) {
        hideModal();
        onPick(index);
        return;
      }

      const next = choices[index];
      const dialog = document.createElement('dialog');
      dialog.className = 'power-confirm-dialog m-auto w-[94%] max-w-xl rounded-xl border-2 border-amber-600 bg-[#24130a] p-0 text-amber-100 shadow-2xl backdrop:bg-black/80';
      dialog.setAttribute('aria-labelledby', 'confirm-power-title');
      dialog.setAttribute('aria-describedby', 'confirm-power-summary');
      dialog.innerHTML = `
        <div class="power-confirm-body min-h-0 overflow-y-auto p-3.5 sm:p-5">
          <div class="text-center">
            <h3 id="confirm-power-title" class="font-western text-lg sm:text-xl comic-stroke-sm">Replace ${current.name}?</h3>
            <p id="confirm-power-summary" class="mt-1 text-xs font-sans text-amber-200/90">
              ${current.color === next.color ? `Only one ${next.color} power is allowed. ` : ''}
              Slot ${slot + 1} changes as shown below.
              ${full ? '' : 'Your empty slots will stay open.'}
            </p>
          </div>
          <div class="mt-3 grid grid-cols-2 items-stretch gap-2 sm:gap-3">
            <div class="power-confirm-remove flex min-w-0 flex-col gap-2 rounded-xl border-2 border-rose-900/80 bg-[#1a0e07]/90 p-2 sm:p-2.5">
              <div class="whitespace-nowrap rounded-md border border-rose-400/60 bg-rose-950/80 px-1 py-1 text-center font-western text-[9px] sm:text-xs tracking-normal sm:tracking-wider text-rose-200">
                REMOVE · SLOT ${slot + 1}
              </div>
              <div class="flex flex-col gap-2 text-left">
                ${powerCardDetailsHtml(current, true)}
              </div>
            </div>
            <div class="power-confirm-add flex min-w-0 flex-col gap-2 rounded-xl border-2 border-emerald-800/80 bg-[#1a0e07]/90 p-2 sm:p-2.5">
              <div class="whitespace-nowrap rounded-md border border-emerald-400/60 bg-emerald-950/80 px-1 py-1 text-center font-western text-[9px] sm:text-xs tracking-normal sm:tracking-wider text-emerald-200">
                ADD · SLOT ${slot + 1}
              </div>
              <div class="flex flex-col gap-2 text-left">
                ${powerCardDetailsHtml(next, true)}
              </div>
            </div>
          </div>
        </div>
        <form method="dialog" class="flex shrink-0 flex-wrap justify-center gap-2 border-t-2 border-[#1a110b] bg-[#2e190d] p-3 sm:gap-3 sm:p-4">
          <button type="submit" autofocus class="wood-btn min-h-11 rounded-lg px-4 py-2 font-western text-xs tracking-wider text-amber-100" value="cancel">Cancel</button>
          <button type="submit" class="wood-btn min-h-11 rounded-lg px-4 py-2 font-western text-xs tracking-wider text-emerald-200" value="replace">Confirm replacement</button>
        </form>
      `;
      dialog.addEventListener('close', () => {
        dialog.remove();
        if (dialog.returnValue !== 'replace') {
          transitionStage(state, { type: 'CANCEL_REPLACEMENT' });
          return;
        }
        hideModal();
        onPick(index, slot);
      }, { once: true });
      content.append(dialog);
      dialog.showModal();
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
      <p><strong class="text-cyan-200">Stage support</strong> Each cast adds a bonus to the target color’s direct effects. Bonuses stack across fights in the same ${POWER_UNLOCK_INTERVAL}-level stage and reset when you clear the stage.</p>
      <p><strong>Three offers per draft</strong> Every offer rolls its tier first at ${tierOdds} throughout the run. Cards have one property at Tier I, two at Tier II or all three at Tier III. Direct effects and color support repeat. Duel boosts apply on the first cast only.</p>
      <p><strong>Four power slots</strong> Equip one power per color. Start with Snap Shot and draft every five levels. A matching color replaces its current power after confirmation, even with open slots. A new color fills an open slot. With four powers, replace one or keep your loadout for +35% HP and +3 ATK. Taking a power heals 20%.</p>
      <p><strong class="text-amber-200">Run upgrades</strong> Bounties and the +3 ATK from keeping your loadout last for the rest of the run. Heal restores a percentage of max HP after each bounty, starting at 15%. Power scales ability damage, healing and shields.</p>
      <p><strong class="text-purple-200">Duel boosts</strong> ATK adds 4 attack, DEF reduces hits by 10% before shield, PWR adds 0.20× power and HP adds 30 temporary current and maximum HP. The caster loses these boosts after the fight. Boost-only cards give no further benefit in that duel.</p>
      <p><strong>Outlaw powers</strong> Enemies have no powers on Levels 1–5. Powered enemies carry one on Levels 6–10 and up to two from Level 11. Select an outlaw to inspect its powers. Enemy attacks target you, Cactus heals and shields its caster, and Desperado charges other living allies’ powers as well as the caster’s other powers. Outlaws share support bonuses for the current encounter.</p>
      <p><strong>Win the run</strong> Clear Level ${GAME_LEVEL_CAP} for game victory.</p>
    </div>
  `, true);

  document.getElementById('btn-close-guide')?.addEventListener('click', hideModal);
}

export function showHighScores(): void {
  if (typeof document === 'undefined' || state.phase !== 'combat') return;
  const scores = loadHighScores();
  const format = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  const content = openModal(`
    <div class="flex items-center justify-between gap-2 mb-4">
      <h2 id="scores-title" class="font-western text-xl sm:text-2xl text-amber-200 font-bold text-shadow-md">HIGH SCORES</h2>
      <button id="btn-close-scores" class="wood-btn rounded-lg px-3 py-2 text-xs font-bold">CLOSE</button>
    </div>
    ${scores.length ? `
      <div class="rounded-xl bg-amber-950/70 border border-amber-700 overflow-hidden">
        <table class="w-full text-center tabular-nums" aria-label="Top ten completed runs">
          <thead class="bg-black/30 text-xs uppercase tracking-wider text-amber-200">
            <tr><th class="py-2">Rank</th><th>Level</th><th>Date</th></tr>
          </thead>
          <tbody class="divide-y divide-amber-200/15">
            ${scores.map(({level, date}, index) => `
              <tr class="first:bg-amber-400/15 first:text-yellow-200">
                <td class="text-sm">${index + 1}</td>
                <td class="py-1 sm:py-1.5 font-bold">${level}</td>
                <td class="text-sm">${format.format(new Date(date))}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>` : `
      <p class="rounded-xl bg-amber-950/60 px-4 py-6 text-center">
        No scores yet. Finish a run to see your level here.
      </p>`}
    <p class="mt-3 text-center text-sm text-amber-100/85">Your ten best runs on this browser</p>
  `, true);
  content?.querySelector('#btn-close-scores')?.addEventListener('click', hideModal);
}
