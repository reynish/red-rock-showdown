import { GAME_VERSION } from '../version';
import { summarizeHero } from './hero-display';
import { legalPowerSlots, createAbility, POWER_DRAFT_TIER_WEIGHTS } from '../data/abilities';
import { PLAYTEST_BUILDS, PLAYTEST_BUILD_ORDER, PLAYTEST_WAVES } from '../data/playtest-builds';
import { loadHighScores } from '../engine/scores';
import { transitionStage } from '../engine/stage';
import { state } from '../engine/state';
import {
  GAME_LEVEL_CAP,
  GOLD_PER_ENCOUNTER_CAP,
  MAX_HERO_POWERS,
  POWER_UNLOCK_INTERVAL,
  powerRerollPrice,
  type AbilityTier,
  type BountyReward,
  type HeroAbility,
  type PlaytestBuildId,
  type PlaytestEncounterKind,
  type PlaytestSetup,
} from '../types';
import { formatStatusBadges } from './hud';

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

export function openModal(html: string, dismissible = false, initialFocus = 'button'): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  if (!overlay || !content) return null;
  if (document.activeElement && document.activeElement instanceof HTMLElement && !overlay.contains(document.activeElement)) {
    returnFocus = document.activeElement;
  }
  setGameInert(true);
  content.onmousedown = null;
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
  content.querySelector<HTMLElement>(initialFocus)?.focus({ preventScroll: true });
  return content;
}

export function showHeroStats(): void {
  if (typeof document === 'undefined' || state.phase !== 'combat' || state.isBusy ||
      state.turn !== 'player' || state.dragStart) return;

  const { hp, maxHp, atk, shield, abilityMult, bountyHealPct } = summarizeHero(state.hero);
  const section = (title: string, rows: [string, string | number][]) => `
    <h3>${title}</h3>
    <dl>${rows.map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`).join('')}</dl>`;
  const content = openModal(`
    <div class="flex items-center justify-between gap-2 mb-2">
      <h2 id="hero-stats-title" class="font-western text-lg text-amber-100">The Stranger</h2>
      <button class="wood-btn rounded-lg min-h-11 px-3 font-bold">Close</button>
    </div>
    <div class="hero-stat-list" tabindex="0" role="region" aria-label="Hero stats">
      ${section('Stats', [
        ['HP', `${hp} / ${maxHp}`], ['Attack', atk], ['Power', `×${abilityMult.toFixed(2)}`],
        ['Shield', shield],
        ['Statuses', formatStatusBadges(state.hero.status) || 'None'],
        ['Gold wallet', `${state.gold} (${state.goldEarnedThisEncounter}/${GOLD_PER_ENCOUNTER_CAP} this encounter)`],
        ['After bounty pick', `Heal ${bountyHealPct}%`],
      ])}
    </div>
  `, true);
  if (!content) return;
  returnFocus = document.getElementById('btn-hero-stats');
  const close = content.querySelector('button');
  const list = content.querySelector<HTMLElement>('.hero-stat-list');
  close?.addEventListener('click', hideModal);
  // Keep the two tab stops inside this dialog, including reverse navigation.
  if (!close || !list) return;
  const cycleFocus = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    event.preventDefault();
    (document.activeElement === close ? list : close).focus();
  };
  close.addEventListener('keydown', cycleFocus);
  list.addEventListener('keydown', cycleFocus);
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

// A shorter set of offers can move another control under the second tap.
let lastReroll: Pick<MouseEvent, 'timeStamp' | 'clientX' | 'clientY'> | undefined;

function repeatedTap(event: MouseEvent, sameControl = false): boolean {
  return event.detail > 0 && !!lastReroll && event.timeStamp - lastReroll.timeStamp < 500 &&
    (sameControl || Math.hypot(event.clientX - lastReroll.clientX, event.clientY - lastReroll.clientY) <= 32);
}

export function showPowerDraftModal(
  choices: HeroAbility[],
  onPick: (choiceIndex: number, replaceSlotIndex?: number) => void,
  onReroll?: () => boolean,
): void {
  if (typeof document === 'undefined') return;

  const cards = state.hero.abilities;
  const full = cards.length === MAX_HERO_POWERS;
  const rerollPrice = powerRerollPrice(state.powerDraftRerolls);
  const canAfford = state.gold >= rerollPrice;
  // Keep the footer anchored as descriptions change height. A restored draft
  // opens at the top, even when its saved reroll count is nonzero.
  const panel = document.getElementById('modal-card');
  const refreshing = state.powerDraftRerolls > 0 && panel !== null && !!panel.querySelector('#btn-reroll-powers');
  const fromBottom = refreshing ? panel.scrollHeight - panel.scrollTop : 0;
  const focus = canAfford ? '#btn-reroll-powers' : '#reroll-status';
  if (!refreshing) lastReroll = undefined;
  const content = openModal(`
    <div class="flex items-center justify-between gap-2">
      <h2 class="font-western text-xl text-amber-100">Choose a power</h2>
      <span class="text-sm font-bold text-yellow-300">GOLD ${state.gold}</span>
    </div>
    <p class="my-2 text-sm text-amber-100">Take a power · Heal 20% · ${cards.length}/${MAX_HERO_POWERS} slots</p>
    ${full ? `<button type="button" id="btn-keep-loadout"
      class="wood-btn mb-3 min-h-11 w-full rounded-lg px-3 py-2 text-sm font-bold text-emerald-200">
      Keep your powers · Heal 35% and gain 3 ATK
    </button>` : ''}
    <div class="grid gap-2">
      ${choices.map((ab, index) => {
        const slots = legalPowerSlots(cards, ab.color);
        const matching = slots.length > 0 && slots[0] < cards.length ? cards[slots[0]] : null;
        return `
          <button type="button" data-draft="${index}" class="power-draft-pick wood-btn rounded-lg p-2 text-left flex items-center gap-2" ${slots.length === 0 ? 'disabled' : ''}>
            <span class="size-9 shrink-0 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} grid place-items-center" aria-hidden="true">${ab.icon}</span>
            <span class="grid min-w-0 gap-0.5">
              <span class="font-western text-xs text-amber-100">${ab.name}</span>
              <span class="text-xs text-amber-200">${DRAFT_TIER_META[ab.tier].shortLabel} · ${ab.max} ${ab.color === 'tonic' ? 'blue crosshair' : ab.color} gems</span>
              <span class="font-sans text-xs leading-snug text-amber-100">${ab.desc}</span>
              ${matching ? `<span class="text-xs text-amber-300">REPLACE ${matching.name}</span>` : ''}
            </span>
          </button>`;
      }).join('')}
    </div>
    ${onReroll ? `<div id="reroll-status" tabindex="-1" role="group" aria-labelledby="btn-reroll-powers">
      <button type="button" id="btn-reroll-powers"
        class="wood-btn mt-3 min-h-11 w-full rounded-lg px-3 py-2 text-sm font-bold ${canAfford ? 'text-yellow-200' : 'text-amber-100/50'}"
        ${canAfford ? '' : 'disabled'}>
        Reroll all three offers · ${rerollPrice} gold${canAfford ? '' : ' (not enough gold)'}
      </button>
    </div>` : ''}`, false, refreshing ? focus : 'button');
  if (!content) return;
  if (refreshing) {
    panel.scrollTop = panel.scrollHeight - fromBottom;
    // Also suppress the browser's focus change if the tap lands in a gap.
    content.onmousedown = event => {
      if (repeatedTap(event)) event.preventDefault();
    };
  }

  const pick = (index: number, slot?: number) => {
    hideModal();
    if (slot === undefined) onPick(index);
    else onPick(index, slot);
  };
  content.querySelector<HTMLButtonElement>('#btn-keep-loadout')?.addEventListener('click', event => {
    if (!repeatedTap(event)) pick(-1);
  });
  const reroll = content.querySelector<HTMLButtonElement>('#btn-reroll-powers');
  reroll?.addEventListener('keydown', event => {
    if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
  });
  reroll?.addEventListener('click', event => {
    if (!canAfford || event.detail > 1 || repeatedTap(event, true)) return;
    if (onReroll?.() && event.detail > 0) {
      const { timeStamp, clientX, clientY } = event;
      lastReroll = { timeStamp, clientX, clientY };
    }
  });

  content.querySelectorAll<HTMLButtonElement>('.power-draft-pick').forEach((btn, index) => {
    btn.addEventListener('click', event => {
      if (repeatedTap(event)) return;
      const next = choices[index];
      const slots = legalPowerSlots(cards, next.color);
      if (slots.length === 0) return;
      const [slot] = slots;
      const current = cards[slot];
      if (!current) {
        pick(index);
        return;
      }

      const dialog = document.createElement('dialog');
      dialog.className = 'm-auto max-h-[90dvh] w-[90%] max-w-sm overflow-y-auto rounded-xl border-2 border-amber-600 bg-[#24130a] p-4 text-center text-amber-100 backdrop:bg-black/75';
      dialog.setAttribute('aria-labelledby', 'confirm-power-title');
      const chooseSlot = slots.length > 1;
      dialog.innerHTML = `
        <h3 id="confirm-power-title" class="font-western text-lg">${chooseSlot ? 'Which power will you replace?' : `Replace ${current.name}?`}</h3>
        <p class="my-2 text-sm">Taking <strong>${next.name}</strong> heals 20%.</p>
        <form method="dialog" class="grid gap-2">
          ${chooseSlot ? slots.map(idx => `
            <button class="wood-btn min-h-11 rounded-lg p-2" value="${idx}">Replace ${cards[idx].name}</button>
          `).join('') : `<button class="wood-btn min-h-11 rounded-lg p-2" value="replace">Confirm replacement</button>`}
          <button autofocus class="wood-btn min-h-11 rounded-lg p-2" value="cancel">Cancel</button>
        </form>`;
      dialog.addEventListener('close', () => {
        dialog.remove();
        const value = dialog.returnValue;
        const replacement = chooseSlot ? slots.find(idx => String(idx) === value) : (value === 'replace' ? slot : undefined);
        if (replacement !== undefined) {
          pick(index, replacement);
        } else {
          transitionStage(state, { type: 'CANCEL_REPLACEMENT' });
        }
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
        <small class="font-sans text-xs text-amber-100/70">v${GAME_VERSION}</small>
      </h2>
      <button id="btn-close-guide" class="wood-btn px-3 py-1 rounded-lg text-xs font-bold">CLOSE</button>
    </div>
    <div class="space-y-2.5 text-xs sm:text-sm font-sans text-amber-100/95 leading-relaxed">
      <p><strong>Board and extra turns</strong> Click or drag adjacent tiles to swap. Match at least 3 Skulls to fire a shot scaled by ATK. A match of 4 or more, or an L or T intersection, gives an extra turn.</p>
      <p><strong class="text-yellow-200">Gold wallet &amp; rerolls</strong> Matching Gold tiles earns 1 gold each (including cascades and your Red-blast captures), up to ${GOLD_PER_ENCOUNTER_CAP} gold per encounter. Enemies never earn you gold. At a power draft, spend gold to reroll all three offers: the price rises 30 → 50 → 70 → 90 gold within that draft, then resets at the next draft.</p>
      <p><strong>Automatic powers</strong> Dynamite (Red), Crosshair (Blue), Cactus (Green) and Star (Purple) charge equipped powers of the same color, including tiles captured by your Red blasts. Unowned colors and Gold never charge your powers. Both sides draw from the same 42 powers. Each power fires at full charge once per cast wave and retains excess gems up to one below full; powers newly readied by a blast fire in the next wave.</p>
      <p><strong class="text-cyan-200">Four roles</strong> <strong>Red</strong> is ATK-scaled damage: Dynamite blasts the most-skull 2×2/3×3/4×4 area (top-left ties) for 15% of ATK per captured skull plus 5% per other tile to every living outlaw; Skull Explosion guarantees 40/60/80% of ATK plus 20% per detonated skull (up to 2/3/4); Chain Reaction lands 2/3/4 hits of 60% ATK on random living outlaws, repeats allowed. <strong>Blue</strong> is single-target damage: Snap Shot (55/85/120% of ATK), Deadeye (60/90/120%, bypassing Shield) and High Noon (65/100/145%, +50% below half target HP). <strong>Green</strong> is healing or protection: Heal (8/14/20% of max HP), Regeneration (3/5/8% at the start of each of your next 3 turns), Shield (5/8/12% of max HP, stacking within the encounter) and Guard (the next 2 incoming hits reduced 35/55/75%). <strong>Purple</strong> is statuses: Bleed (+15/25/40% damage on the next 3 hits the target receives), Strength (the next attack deals +30/55/85% to every target), Double Attack (one hit repeats once for 50/75/100% of the original hit) and Weak (−20/35/50% damage for 2 turns, capped at 100%). Extra turns count for Weak and Regeneration. Weak affects the marked foe’s powers and affects a pack’s skull volley only when that foe is first among living outlaws. Leftover shield and statuses expire after each fight.</p>
      <p><strong>Three distinct offers</strong> Every draft offers three unequipped powers of three distinct colors, each rolling its tier first at ${tierOdds} and then picking uniformly among that color's cards in the tier: three Red, three Blue and four Green and Purple cards per tier.</p>
      <p><strong>Three power slots</strong> Equip up to ${MAX_HERO_POWERS} powers, one per color. Start with Dynamite (Red 2×2) and draft every ${POWER_UNLOCK_INTERVAL} levels. A matching color replaces its current power after confirmation, even with open slots. A new color fills an open slot. With three powers, replace one or keep your loadout for +35% HP and +3 ATK. Taking a power heals 20%.</p>
      <p><strong class="text-amber-200">Run upgrades</strong> Bounties and the +3 ATK from keeping your loadout last for the rest of the run. Heal restores a percentage of max HP after each bounty, starting at 15%. Power scales direct damage, healing, shields and status potency.</p>
      <p><strong>Outlaw powers</strong> Enemies have no powers on Levels 1–5. Powered enemies carry one on Levels 6–10 and up to two from Level 11. Select an outlaw to inspect its powers.</p>
      <p><strong class="text-fuchsia-200">Playtest builds (#30)</strong> Settings → Playtest builds opens the experimental chooser: Gunslinger, Survivor, Tactician and Demolitionist at equal tier, stats and seed, with repeatable Short/Pack/Boss encounters. Playtests are never saved and never count toward high scores or analytics.</p>
      <p><strong>Win the run</strong> Clear Level ${GAME_LEVEL_CAP} for game victory.</p>
    </div>
  `, true);

  document.getElementById('btn-close-guide')?.addEventListener('click', hideModal);
}

export function showPlaytestChooser(onStart: (setup: PlaytestSetup) => boolean, onCancel?: () => void): void {
  if (typeof document === 'undefined') return;

  const selection = state.playtest ? { ...state.playtest } : {
    build: 'gunslinger' as PlaytestBuildId,
    tier: 1 as AbilityTier,
    kind: 'short' as PlaytestEncounterKind,
    seed: 30030,
  };

  const trioNames = (build: PlaytestBuildId, tier: AbilityTier) =>
    Object.values(PLAYTEST_BUILDS[build].cards)
      .filter((base): base is string => base !== null)
      .map((base) => {
        const defName = createAbility(`${base}_t${tier}`).name;
        return defName;
      })
      .join(' · ');

  const render = () => {
    const previous = document.getElementById('modal-card')?.scrollTop ?? 0;
    const buildButtons = PLAYTEST_BUILD_ORDER.map((id) => {
      const def = PLAYTEST_BUILDS[id];
      const active = selection.build === id;
      return `
        <button type="button" data-build="${id}" class="wood-btn rounded-xl p-2 sm:p-3 text-left flex flex-col sm:gap-1 ${active ? 'ring-2 ring-amber-300' : ''}" aria-pressed="${active}">
          <span class="font-western text-sm text-amber-100">${def.colors} ${def.name}</span>
          <span class="text-xs text-amber-200">${def.playstyle}</span>
          <span class="text-xs text-amber-100/80">Gives up: ${def.givesUp}</span>
          <span class="text-[11px] text-cyan-200">${trioNames(id, selection.tier)}</span>
        </button>`;
    }).join('');

    const tierButtons = ([1, 2, 3] as const).map((tier) => `
      <button type="button" data-tier="${tier}" class="wood-btn rounded-lg px-3 py-1.5 text-xs font-bold ${selection.tier === tier ? 'ring-2 ring-amber-300' : ''}" aria-pressed="${selection.tier === tier}">
        TIER ${['I', 'II', 'III'][tier - 1]}
      </button>`).join('');

    const kindButtons = (Object.keys(PLAYTEST_WAVES) as PlaytestEncounterKind[]).map((kind) => `
      <button type="button" data-kind="${kind}" class="wood-btn rounded-lg px-3 py-1.5 text-xs font-bold ${selection.kind === kind ? 'ring-2 ring-amber-300' : ''}" aria-pressed="${selection.kind === kind}">
        ${PLAYTEST_WAVES[kind].title}
      </button>`).join('');

    const content = openModal(`
      <div class="flex items-center justify-between gap-2 mb-1">
        <h2 class="font-western text-xl text-amber-100">PLAYTEST BUILDS</h2>
        <button id="btn-close-playtest" class="wood-btn rounded-lg px-3 py-1 text-xs font-bold">${onCancel ? 'EXIT' : 'CLOSE'}</button>
      </div>
      <p class="text-xs text-amber-100/85 mb-3">
        18 ATK · 180 HP · No saves, scores or analytics. Exit to resume your normal run.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">${buildButtons}</div>
      <div class="flex flex-wrap items-center gap-2 mb-2">
        <span class="text-xs font-bold uppercase tracking-wider text-amber-300">Tier</span>${tierButtons}
      </div>
      <div class="flex flex-wrap items-center gap-2 mb-2">
        <span class="text-xs font-bold uppercase tracking-wider text-amber-300">Encounter</span>${kindButtons}
      </div>
      <div class="flex flex-wrap items-center gap-2 mb-3">
        <span class="text-xs font-bold uppercase tracking-wider text-amber-300">Seed</span>
        <span class="text-sm font-bold text-yellow-200">${selection.seed}</span>
        <button type="button" id="btn-playtest-seed" class="wood-btn rounded-lg px-3 py-1 text-xs font-bold">New seed</button>
      </div>
      <button type="button" id="btn-playtest-start" class="wood-btn w-full rounded-xl px-4 py-2.5 font-western text-amber-100">
        START ${PLAYTEST_BUILDS[selection.build].name} · TIER ${['I', 'II', 'III'][selection.tier - 1]}
      </button>
    `, !onCancel);
    if (!content) return;

    if (content.parentElement) content.parentElement.scrollTop = previous;
    content.querySelector('#btn-close-playtest')?.addEventListener('click', () => {
      hideModal();
      onCancel?.();
    });
    content.querySelectorAll<HTMLButtonElement>('[data-build]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selection.build = btn.dataset.build as PlaytestBuildId;
        render();
      });
    });
    content.querySelectorAll<HTMLButtonElement>('[data-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selection.tier = Number(btn.dataset.tier) as AbilityTier;
        render();
      });
    });
    content.querySelectorAll<HTMLButtonElement>('[data-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selection.kind = btn.dataset.kind as PlaytestEncounterKind;
        render();
      });
    });
    content.querySelector('#btn-playtest-seed')?.addEventListener('click', () => {
      selection.seed += 1;
      render();
    });
    content.querySelector('#btn-playtest-start')?.addEventListener('click', () => {
      const setup: PlaytestSetup = { ...selection };
      hideModal();
      onStart(setup);
    });
  };

  render();
}

export interface PlaytestEndCallbacks {
  onRerunSameSeed: () => void;
  onRerunNewSeed: () => void;
  onChangeBuild: () => void;
  onExit: () => void;
}

export function showPlaytestEndModal(victory: boolean, callbacks: PlaytestEndCallbacks): void {
  if (typeof document === 'undefined') return;
  const setup = state.playtest;
  const buildName = setup ? PLAYTEST_BUILDS[setup.build].name : '';
  const kindTitle = setup ? PLAYTEST_WAVES[setup.kind].title : '';

  const content = openModal(`
    <div class="text-center py-3">
      <div class="text-5xl mb-2">${victory ? '🏆' : '💀'}</div>
      <h2 class="font-western text-3xl ${victory ? 'text-amber-300' : 'text-rose-400'} comic-stroke mb-2">
        ${victory ? 'ENCOUNTER CLEARED' : 'GUNNED DOWN'}
      </h2>
      <p class="text-sm text-amber-100/90 font-sans mb-1">
        ${buildName} · ${kindTitle}${setup ? ` · Seed ${setup.seed}` : ''}
      </p>
      <p class="text-xs text-amber-100/70 font-sans mb-4">
        Playtest results are not saved and never count toward high scores or analytics.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-md mx-auto">
        <button id="btn-pt-rerun" class="wood-btn px-4 py-2 rounded-xl font-bold text-amber-100">Rerun · same seed</button>
        <button id="btn-pt-newseed" class="wood-btn px-4 py-2 rounded-xl font-bold text-amber-100">Rerun · new seed</button>
        <button id="btn-pt-build" class="wood-btn px-4 py-2 rounded-xl font-bold text-cyan-200">Change build</button>
        <button id="btn-pt-exit" class="wood-btn px-4 py-2 rounded-xl font-bold text-rose-200">Exit playtest</button>
      </div>
    </div>
  `);
  if (!content) return;
  content.querySelector('#btn-pt-rerun')?.addEventListener('click', () => { hideModal(); callbacks.onRerunSameSeed(); });
  content.querySelector('#btn-pt-newseed')?.addEventListener('click', () => { hideModal(); callbacks.onRerunNewSeed(); });
  content.querySelector('#btn-pt-build')?.addEventListener('click', () => { hideModal(); callbacks.onChangeBuild(); });
  content.querySelector('#btn-pt-exit')?.addEventListener('click', () => { hideModal(); callbacks.onExit(); });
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
            <tr><th class="py-2">Rank</th><th>Level</th><th>Date</th><th>Version</th></tr>
          </thead>
          <tbody class="divide-y divide-amber-200/15">
            ${scores.map(({level, date, gameVersion}, index) => `
              <tr class="first:bg-amber-400/15 first:text-yellow-200">
                <td class="text-sm">${index + 1}</td>
                <td class="py-1 sm:py-1.5 font-bold">${level}</td>
                <td class="text-sm">${format.format(new Date(date))}</td>
                <td class="text-xs">${gameVersion}</td>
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
