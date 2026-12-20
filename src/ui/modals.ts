import { summarizeHero } from './hero-display';
import { productivePowerSlots, POWER_DRAFT_TIER_WEIGHTS } from '../data/abilities';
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

export function showHeroStats(): void {
  if (typeof document === 'undefined' || state.phase !== 'combat' || state.isBusy ||
      state.turn !== 'player' || state.dragStart) return;

  const { hp, maxHp, atk, shield, defense, abilityMult, run } = summarizeHero(state.hero);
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
        ['Shield', shield], ['Damage reduction', `${Math.round(defense * 100)}%`],
        ['Statuses', formatStatusBadges(state.hero.status) || 'None'],
        ['Gold wallet', `${state.gold} (${state.goldEarnedThisEncounter}/${GOLD_PER_ENCOUNTER_CAP} this encounter)`],
        ['After bounty pick', `Heal ${run.bountyHealPct}%`],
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
        const slots = productivePowerSlots(cards, ab);
        const matching = slots.length > 0 && slots[0] < cards.length ? cards[slots[0]] : null;
        return `
          <button type="button" data-draft="${index}" class="power-draft-pick wood-btn rounded-lg p-2 text-left flex items-center gap-2" ${slots.length === 0 ? 'disabled' : ''}>
            <span class="size-9 shrink-0 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} grid place-items-center" aria-hidden="true">${ab.icon}</span>
            <span class="grid min-w-0 gap-0.5">
              <span class="font-western text-xs text-amber-100">${ab.name}</span>
              <span class="text-xs text-amber-200">${DRAFT_TIER_META[ab.tier].shortLabel} · ${ab.max} ${ab.color} gems</span>
              <span class="font-sans text-xs leading-snug text-amber-100">${ab.desc}</span>
              ${matching ? `<span class="text-xs text-amber-300">REPLACE ${matching.name}</span>` : ''}
            </span>
          </button>`;
      }).join('')}
    </div>
    ${onReroll ? `<button type="button" id="btn-reroll-powers"
      class="wood-btn mt-3 min-h-11 w-full rounded-lg px-3 py-2 text-sm font-bold ${canAfford ? 'text-yellow-200' : 'text-amber-100/50'}"
      ${canAfford ? '' : 'disabled'}>
      Reroll all three offers · ${rerollPrice} gold${canAfford ? '' : ' (not enough gold)'}
    </button>` : ''}`);
  if (!content) return;

  const pick = (index: number, slot?: number) => {
    hideModal();
    if (slot === undefined) onPick(index);
    else onPick(index, slot);
  };
  content.querySelector<HTMLButtonElement>('#btn-keep-loadout')?.addEventListener('click', () => pick(-1));
  content.querySelector<HTMLButtonElement>('#btn-reroll-powers')?.addEventListener('click', () => {
    onReroll?.();
  });

  content.querySelectorAll<HTMLButtonElement>('.power-draft-pick').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const next = choices[index];
      const slots = productivePowerSlots(cards, next);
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

export function showLoadoutMigrationModal(
  cards: HeroAbility[],
  onConfirm: (retireSlot: number) => boolean,
): void {
  if (typeof document === 'undefined') return;

  const kept = new Set(cards.map((_, index) => index));
  const content = openModal(`
    <h2 class="font-western text-xl text-amber-100">Choose three powers to keep</h2>
    <p class="my-2 text-sm text-amber-100">
      The new rules equip up to ${MAX_HERO_POWERS} powers (one per color). Your saved run is safe and will resume once you retire one power.
    </p>
    <div class="grid gap-2">
      ${cards.map((ab, index) => `
        <button type="button" data-keep-slot="${index}" aria-pressed="true"
          class="migration-keep wood-btn rounded-lg p-2 text-left flex items-center gap-2">
          <span class="size-9 shrink-0 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} grid place-items-center" aria-hidden="true">${ab.icon}</span>
          <span class="grid min-w-0 gap-0.5">
            <span class="font-western text-xs text-amber-100">${ab.name}</span>
            <span class="text-xs text-amber-200">${DRAFT_TIER_META[ab.tier].shortLabel} · ${ab.color}</span>
            <span class="font-sans text-xs leading-snug text-amber-100">${ab.desc}</span>
            <span class="migration-state text-xs font-bold text-emerald-300">KEEPING</span>
          </span>
        </button>`).join('')}
    </div>
    <button type="button" id="btn-confirm-migration" disabled
      class="wood-btn mt-3 min-h-11 w-full rounded-lg px-3 py-2 text-sm font-bold text-emerald-200 disabled:opacity-50">
      Retire 1 more power to continue
    </button>`);
  if (!content) return;

  const confirm = content.querySelector<HTMLButtonElement>('#btn-confirm-migration')!;
  const refresh = () => {
    content.querySelectorAll<HTMLButtonElement>('.migration-keep').forEach((btn, index) => {
      const isKept = kept.has(index);
      btn.setAttribute('aria-pressed', String(isKept));
      const label = btn.querySelector('.migration-state');
      if (label) {
        label.textContent = isKept ? 'KEEPING' : 'RETIRING';
        label.className = `migration-state text-xs font-bold ${isKept ? 'text-emerald-300' : 'text-rose-300'}`;
      }
    });
    const remaining = cards.length - kept.size;
    confirm.disabled = kept.size !== MAX_HERO_POWERS;
    confirm.textContent = kept.size === MAX_HERO_POWERS
      ? 'Confirm three powers and resume run'
      : `Retire ${remaining > 0 ? remaining : 1} more power${remaining === 1 ? '' : 's'} to continue`;
  };

  content.querySelectorAll<HTMLButtonElement>('.migration-keep').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      if (kept.has(index)) kept.delete(index);
      else kept.add(index);
      refresh();
    });
  });
  confirm.addEventListener('click', () => {
    if (kept.size !== MAX_HERO_POWERS) return;
    const retireSlot = cards.findIndex((_, index) => !kept.has(index));
    if (retireSlot >= 0) onConfirm(retireSlot);
  });
  refresh();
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
      <p><strong class="text-yellow-200">Gold wallet &amp; rerolls</strong> Matching Gold tiles earns 1 gold each (including cascades and your Red-blast captures), up to ${GOLD_PER_ENCOUNTER_CAP} gold per encounter. Enemies never earn you gold. At a power draft, spend gold to reroll all three offers: the price rises 30 → 50 → 70 → 90 gold within that draft, then resets at the next draft.</p>
      <p><strong>Automatic powers</strong> Dynamite (Red), Tonic (Blue), Cactus (Green) and Star (Purple) charge equipped powers of the same color. Unowned colors and Gold never charge your powers. Both sides use the same powers. Each power fires at full charge and retains excess gems up to one below full.</p>
      <p><strong class="text-cyan-200">Four roles</strong> <strong>Red</strong> blasts 2×2, 3×3 or 4×4 board areas; captured gems deal damage once to every living outlaw without granting charge or extra turns. <strong>Blue</strong> grants Shield plus Guard (damage reduction on the next incoming hit before shield). <strong>Green</strong> restores max-HP healing. <strong>Purple</strong> applies Strength (+damage on your next attack), Repeat (next attack’s damage plays twice, never heals/shields/blasts), Bleed (+damage on the next attacks received) and Weak (−outgoing damage for turns).</p>
      <p><strong class="text-cyan-200">Stage support</strong> Each cast adds a bonus to the target color’s direct effects. Bonuses stack across fights in the same ${POWER_UNLOCK_INTERVAL}-level stage and reset when you clear the stage.</p>
      <p><strong>Three distinct offers</strong> Every draft offers three cards of three distinct colors, each rolling its tier first at ${tierOdds} throughout the run. Support-only and boost-only cards are offered only in slots where your post-pick loadout benefits from them.</p>
      <p><strong>Three power slots</strong> Equip up to ${MAX_HERO_POWERS} powers, one per color. Start with Firecracker (Red 2×2) and draft every five levels. A matching color replaces its current power after confirmation, even with open slots. A new color fills an open slot. With three powers, replace one or keep your loadout for +35% HP and +3 ATK. Taking a power heals 20%.</p>
      <p><strong class="text-amber-200">Run upgrades</strong> Bounties and the +3 ATK from keeping your loadout last for the rest of the run. Heal restores a percentage of max HP after each bounty, starting at 15%. Power scales blast damage, healing, shields and status potency.</p>
      <p><strong class="text-purple-200">Duel boosts</strong> ATK adds 4 attack, DEF reduces hits by 10% before shield, PWR adds 0.20× power and HP adds 30 temporary current and maximum HP. The caster loses these boosts and any leftover shield or statuses after the fight.</p>
      <p><strong>Outlaw powers</strong> Enemies have no powers on Levels 1–5. Powered enemies carry one on Levels 6–10 and up to two from Level 11. Select an outlaw to inspect its powers. Outlaws share support bonuses for the current encounter.</p>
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
