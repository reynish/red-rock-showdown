import { SoundFX } from '../audio/sound-fx';
import { transitionMatch } from '../engine/match';
import { getTargetEnemy, HERO_BASE_STATS, state } from '../engine/state';
import { enemySprite } from '../graphics/enemy-sprites';
import {
  GAME_LEVEL_CAP,
  MAX_HERO_POWERS,
  POWER_UNLOCK_INTERVAL,
  type AbilityTier,
  type DuelActor,
  type HeroAbility,
} from '../types';

const TIER_ROMAN: Record<AbilityTier, string> = {
  1: 'TIER I',
  2: 'TIER II',
  3: 'TIER III',
};

const TIER_BADGE_CLASS: Record<AbilityTier, string> = {
  1: 'bg-amber-950/90 text-amber-200 border-amber-400/60',
  2: 'bg-sky-950/90 text-sky-200 border-sky-300/75',
  3: 'bg-purple-950/95 text-yellow-200 border-amber-300/90',
};

let openPowerCard: HTMLButtonElement | null = null;

function closePowerDescription(): void {
  if (!openPowerCard) return;
  openPowerCard.setAttribute('aria-expanded', 'false');
  openPowerCard = null;
  const description = document.getElementById('power-description');
  if (description) description.hidden = true;
}

export function initPowerDescriptions(): void {
  if (typeof document === 'undefined') return;
  const description = document.getElementById('power-description');
  if (!description) return;

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || description.contains(event.target)) return;
    const card = event.target.closest<HTMLButtonElement>('button.ability-card');
    const content = card?.querySelector('.card-tooltip');
    const wasOpen = card === openPowerCard;
    closePowerDescription();
    if (!card || !content || wasOpen) return;

    description.innerHTML = content.innerHTML;
    description.hidden = false;
    card.setAttribute('aria-expanded', 'true');
    openPowerCard = card;
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePowerDescription();
  });
}

export function renderTopHUD(): void {
  if (typeof document === 'undefined') return;

  const banner = document.getElementById('stage-banner-text');
  if (banner) {
    banner.textContent = `STAGE ${state.stage}`;
    banner.title = `Level ${state.encounter} • Best ${state.bestEncounter}`;
  }

  const pips = document.getElementById('encounter-pips');
  if (pips) {
    const stepInStage = ((state.encounter - 1) % POWER_UNLOCK_INTERVAL) + 1;
    const stageStartLevel = (state.stage - 1) * POWER_UNLOCK_INTERVAL + 1;

    pips.innerHTML = Array.from({ length: POWER_UNLOCK_INTERVAL }, (_, i) => {
      const step = i + 1;
      const levelNum = stageStartLevel + i;
      const isFinale = step === POWER_UNLOCK_INTERVAL;

      let colorCls = isFinale
        ? 'bg-[#3b2010] border-amber-500/80 text-amber-300/80'
        : 'bg-[#2a170c] border-[#1a110b]';

      if (step < stepInStage) {
        colorCls = 'bg-amber-400 border-[#1a110b] text-amber-950 shadow-[0_0_6px_#fbbf24]';
      } else if (step === stepInStage) {
        colorCls = 'bg-yellow-200 border-[#1a110b] text-amber-950 scale-125 shadow-[0_0_8px_#fef08a]';
      }

      if (isFinale) {
        const finaleLabel = levelNum === GAME_LEVEL_CAP ? 'Final Boss' : `Stage ${state.stage} Finale & Power Draft`;
        return `<div class="w-3 h-3 sm:w-3.5 sm:h-3.5 rotate-45 rounded-[2px] border-2 flex items-center justify-center transition ${colorCls}" title="Level ${levelNum} — ${finaleLabel}"><span class="-rotate-45 text-[7px] font-black leading-none">★</span></div>`;
      }

      return `<div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 transition ${colorCls}" title="Level ${levelNum} (Stage ${state.stage} • ${step}/${POWER_UNLOCK_INTERVAL})"></div>`;
    }).join('');
  }
}

export function updateTurnBadges(): void {
  if (typeof document === 'undefined') return;

  const tag = document.getElementById('hero-turn-tag');
  if (tag) {
    tag.textContent = state.turn === 'player' ? 'Your turn' : 'Enemy turn';
    tag.dataset.turn = state.turn;
  }
}

function describePowerType(ability: HeroAbility): string {
  return [
    ability.color + ' charge',
    ability.hasDirectEffect && 'direct effect',
    ability.support && 'support for ' + ability.support.target,
    ability.boost && 'duel boost',
  ].filter(Boolean).join(', ');
}

function powerSupportLabel(ability: HeroAbility): string {
  const labels = [];
  if (ability.support) labels.push('→ ' + ability.support.target);
  if (ability.boost) labels.push({ nextAttack: 'ATK', maxHp: 'HP', nextDefense: 'DEF', abilityMult: 'PWR' }[ability.boost.stat]);
  return labels.length ? `<span class="ability-support" aria-hidden="true">${labels.join(' · ')}</span>` : '';
}

function formatBonus(bonus: number): string {
  return String(Math.round(bonus * 10000) / 100);
}

function describePendingHitBoosts(actor: DuelActor): string[] {
  const labels: string[] = [];
  if (actor.pendingHitBoosts.attack) labels.push(`Next hit +${formatBonus(actor.pendingHitBoosts.attack.amount)}%`);
  if (actor.pendingHitBoosts.defense) labels.push(`Next hit taken -${formatBonus(actor.pendingHitBoosts.defense.amount)}%`);
  return labels;
}

function boostStatusText(actor: DuelActor, ability: HeroAbility): string {
  const boost = ability.boost;
  if (!boost) return '';
  if (boost.stat === 'nextAttack') {
    const charge = actor.pendingHitBoosts.attack;
    if (charge?.cardId === ability.id) return `Next hit +${formatBonus(charge.amount)}% armed.`;
    return actor.boostedCards.has(ability.id) ? 'Boost used.' : '';
  }
  if (boost.stat === 'nextDefense') {
    const charge = actor.pendingHitBoosts.defense;
    if (charge?.cardId === ability.id) return `Next hit -${formatBonus(charge.amount)}% armed.`;
    return actor.boostedCards.has(ability.id) ? 'Boost used.' : '';
  }
  return actor.boostedCards.has(ability.id) ? 'Boost active.' : '';
}

function renderBonusRow(id: string, duration: string, bonuses: string[]): void {
  const row = document.getElementById(id);
  if (!row) return;
  row.hidden = bonuses.length === 0;
  // Keep each stat and its value together on narrow screens.
  const labels = bonuses.map((bonus) => bonus.replaceAll(' ', '\u00a0'));
  row.textContent = labels.length ? [duration, ...labels].join(' · ') : '';
}

function renderHeroBonuses(): void {
  const h = state.hero;
  const duel = { maxHp: 0, abilityMult: 0 };
  for (const { stat, amount } of h.boostedCards.values()) {
    if (stat === 'maxHp' || stat === 'abilityMult') duel[stat] += amount;
  }

  // Current stats include both permanent upgrades and this duel's durable boosts.
  const atk = h.atk - HERO_BASE_STATS.atk;
  const hp = h.maxHp - HERO_BASE_STATS.maxHp - duel.maxHp;
  const heal = h.bountyHealPct - HERO_BASE_STATS.bountyHealPct;
  const power = +(h.abilityMult - HERO_BASE_STATS.abilityMult - duel.abilityMult).toFixed(2);
  const runBonuses = [];
  if (atk > 0) runBonuses.push(`ATK +${atk}`);
  if (hp > 0) runBonuses.push(`Max HP +${hp}`);
  if (heal > 0) runBonuses.push(`Heal +${heal}%`);
  if (power > 0) runBonuses.push(`Power +${power.toFixed(2)}×`);
  renderBonusRow('hero-run-bonuses', 'Run', runBonuses);

  const support = Object.entries(h.powerBonuses)
    .filter(([, bonus]) => bonus > 0)
    .map(([color, bonus]) => `${color} +${formatBonus(bonus)}%`);
  renderBonusRow('hero-power-bonuses', 'Stage', support);

  const duelBonuses = [];
  if (duel.maxHp) duelBonuses.push(`Max HP +${duel.maxHp}`);
  if (duel.abilityMult) duelBonuses.push(`Power +${duel.abilityMult.toFixed(2)}×`);
  duelBonuses.push(...describePendingHitBoosts(h));
  renderBonusRow('hero-duel-bonuses', 'Duel', duelBonuses);
}

export function renderHeroHUD(): void {
  if (typeof document === 'undefined') return;

  const h = state.hero;
  const pct = Math.max(0, Math.min(100, (h.hp / h.maxHp) * 100));
  const hpFill = document.getElementById('hero-hp-fill');
  const hpText = document.getElementById('hero-hp-text');
  const atkVal = document.getElementById('hero-atk-val');

  if (hpFill) hpFill.style.width = `${pct}%`;
  if (hpText) hpText.textContent = `${h.hp} / ${h.maxHp}`;
  if (atkVal) atkVal.textContent = String(h.atk);

  const bonuses = document.getElementById('hero-bonuses');
  if (bonuses) bonuses.textContent = `Heal ${h.bountyHealPct}% · Power ${h.abilityMult.toFixed(2)}×${h.defense ? " · DEF " + formatBonus(h.defense) + "%" : ""}`;

  renderHeroBonuses();

  const sBadge = document.getElementById('hero-shield-badge');
  const sVal = document.getElementById('hero-shield-val');
  if (sBadge) {
    if (h.shield > 0) {
      sBadge.classList.remove('hidden');
      sBadge.classList.add('flex');
      if (sVal) sVal.textContent = String(h.shield);
    } else {
      sBadge.classList.add('hidden');
      sBadge.classList.remove('flex');
    }
  }
}

export function renderAbilityTray(): void {
  if (typeof document === 'undefined') return;

  const tray = document.getElementById('ability-tray');
  if (!tray) return;
  if (tray.contains(openPowerCard)) closePowerDescription();

  tray.innerHTML = Array.from({ length: MAX_HERO_POWERS }, (_, slotIdx) => {
    const ab = state.hero.abilities[slotIdx];
    if (!ab) {
      return `
        <div class="locked-ability rounded-lg border-2 border-dashed border-amber-900/70 bg-[#22130a]/80 p-2 flex flex-col items-center justify-center gap-1 min-h-[84px] shadow-inner">
          <div class="text-sm leading-none text-amber-400/80">✦</div>
          <div class="font-western text-[9px] sm:text-[10px] tracking-wider text-amber-200/85 text-center leading-tight">
            ${state.encounter > slotIdx * POWER_UNLOCK_INTERVAL ? 'OPEN SLOT' : `AFTER LV ${slotIdx * POWER_UNLOCK_INTERVAL}`}
          </div>
        </div>
      `;
    }

    const pct = Math.min(100, (ab.current / ab.max) * 100);
    const tierLabel = TIER_ROMAN[ab.tier];
    const tierCls = TIER_BADGE_CLASS[ab.tier];
    const bonus = state.hero.powerBonuses[ab.color];
    const trayName = ab.directName ?? (ab.support ? 'Support' : 'Boost');
    const summary = describePowerType(ab);

    return `
      <button type="button" id="ability-card-${ab.id}" aria-label="${ab.name}, ${tierLabel}, ${summary}, ${ab.current} of ${ab.max} gems" aria-expanded="false" aria-controls="power-description"
              class="ability-card rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} p-1.5 flex flex-col items-center justify-between shadow-lg">
        <span class="ability-meta w-full flex items-center justify-between gap-1 px-0.5">
          <span data-rank="${tierLabel.slice(5)}" class="ability-tier text-[8px] font-extrabold tracking-wider px-1.5 py-0.5 rounded border leading-none ${tierCls}">${tierLabel}</span>
        </span>
        <span class="ability-name text-[10px] sm:text-[11px] font-western text-amber-100 comic-stroke-sm truncate w-full text-center mt-0.5">${trayName}</span>
        ${powerSupportLabel(ab)}
        <span class="ability-icon my-1 flex items-center justify-center" aria-hidden="true">${ab.icon}</span>
        <span class="ability-meter block w-full h-2 bg-[#1e120a] rounded-full border border-[#1a110b] overflow-hidden">
          <span class="block h-full ${ab.barClass} transition-all duration-300" style="width:${pct}%"></span>
        </span>
        <span class="card-tooltip" aria-hidden="true">
          <span class="flex items-center justify-between gap-1 mb-1">
            <span class="font-western text-xs text-amber-300">${ab.name}</span>
            <span class="text-[9px] font-bold px-1.5 py-0.5 rounded border ${tierCls}">${tierLabel}</span>
          </span>
          <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-200/90 mb-1">
            ⚡ ${ab.max} ${ab.color.toUpperCase()} GEMS
          </span>
          <span class="block text-[11px] font-sans text-amber-100 leading-snug">${ab.desc} ${boostStatusText(state.hero, ab)}</span>
          ${ab.hasDirectEffect && bonus > 0 ? `<span class="block text-[10px] text-cyan-200 mt-1">Stage bonus +${formatBonus(bonus)}% to base direct effect</span>` : ''}
        </span>
      </button>
    `;
  }).join('');
}

export function renderEnemies(): void {
  if (typeof document === 'undefined') return;

  const stage = document.getElementById('enemy-stage');
  if (!stage) return;

  const target = getTargetEnemy();
  const teamBonuses = document.getElementById('enemy-power-bonuses');
  if (teamBonuses) {
    const bonuses = Object.entries(state.enemyPowerBonuses)
      .filter(([, bonus]) => bonus > 0)
      .map(([color, bonus]) => `${color} +${formatBonus(bonus)}%`);
    teamBonuses.textContent = bonuses.length ? `Team · ${bonuses.join(' · ')}` : '';
    teamBonuses.hidden = bonuses.length === 0;
  }

  const shieldBadge = document.getElementById('enemy-shield-badge');
  if (shieldBadge) {
    const shield = target?.shield ?? 0;
    shieldBadge.hidden = shield === 0;
    shieldBadge.textContent = shield ? `◆ ${shield}` : '';
    shieldBadge.setAttribute('aria-label', `${shield} shield`);
  }

  stage.innerHTML = state.enemies
    .map((e) => {
      const dead = e.hp <= 0;
      const isTarget = target && e.id === target.id;
      const pct = Math.max(0, Math.min(100, (e.hp / e.maxHp) * 100));
      const pending = dead ? '' : describePendingHitBoosts(e).join(', ');
      return `
        <button type="button" id="enemy-wrap-${e.id}"
             data-enemy-id="${e.id}"
             aria-label="${e.name}, ${e.hp} of ${e.maxHp} HP${e.shield ? `, ${e.shield} shield` : ''}${pending ? `, ${pending}` : ''}" aria-pressed="${Boolean(isTarget)}" ${dead ? 'disabled' : ''}
             class="enemy-target relative flex flex-col items-center justify-end transition-opacity ${dead ? 'opacity-25 grayscale' : isTarget ? 'z-20' : 'opacity-85 hover:opacity-100 z-10'}">
          ${enemySprite(e.sprite)}
          <span class="block w-[82%] h-2.5 bg-[#1a110b] rounded-full border border-[#1a110b] overflow-hidden -mt-2 z-10">
            <span class="block h-full bg-red-500 transition-all duration-300" style="width:${pct}%"></span>
          </span>
        </button>
      `;
    })
    .join('');

  stage.querySelectorAll<HTMLElement>('[data-enemy-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.enemyId;
      if (!id) return;
      const step = transitionMatch(state, { type: 'TARGET', enemyId: id });
      if (step.kind !== 'targeted') return;
      const focusedId = document.activeElement === el ? el.id : null;
      state.targetEnemyId = step.enemyId;
      SoundFX.select();
      renderEnemies();
      if (focusedId) document.getElementById(focusedId)?.focus({ preventScroll: true });
    });
  });

  const abRow = document.getElementById('enemy-ability-row');
  if (abRow) {
    if (abRow.contains(openPowerCard)) closePowerDescription();
    if (target) {
      if (target.abilities.length === 0) {
        abRow.innerHTML = '';
      } else {
        abRow.innerHTML = target.abilities
          .map((ab) => {
            const pct = Math.min(100, (ab.current / ab.max) * 100);
            const bonus = state.enemyPowerBonuses[ab.color];
            return `
              <button type="button" aria-label="${ab.name}, ${TIER_ROMAN[ab.tier]}, ${describePowerType(ab)}, ${ab.current} of ${ab.max} gems"
                      aria-expanded="false" aria-controls="power-description"
                      class="ability-card w-16 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} p-1 flex flex-col items-center shadow-md">
                <span class="ability-icon text-lg leading-none my-0.5" aria-hidden="true">${ab.icon}</span>
                <span class="enemy-power-tier">${TIER_ROMAN[ab.tier]}</span>
                ${powerSupportLabel(ab)}
                <span class="block w-full h-1.5 bg-[#1a110b] rounded-full overflow-hidden">
                  <span class="block h-full ${ab.barClass} transition-all duration-300" style="width:${pct}%"></span>
                </span>
                <span class="card-tooltip" aria-hidden="true">
                  <span class="block font-western text-xs text-rose-300 mb-0.5">${ab.name}</span>
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-200/85 mb-0.5">⚡ ${ab.max} ${ab.color.toUpperCase()} GEMS</span>
                  <span class="block text-[11px] font-sans text-amber-100 leading-snug">${ab.enemyDesc} ${boostStatusText(target, ab)}</span>
                  ${ab.hasDirectEffect && bonus > 0 ? `<span class="block text-[10px] text-cyan-200 mt-1">Team bonus +${formatBonus(bonus)}% to base direct effect</span>` : ''}
                </span>
              </button>
            `;
          })
          .join('');
      }

      const tPct = Math.max(0, Math.min(100, (target.hp / target.maxHp) * 100));
      const eName = document.getElementById('enemy-name');
      const eAtk = document.getElementById('enemy-atk-val');
      const eFill = document.getElementById('enemy-hp-fill');
      const eText = document.getElementById('enemy-hp-text');

      if (eName) eName.textContent = target.name;
      if (eAtk) eAtk.textContent = String(target.atk);
      if (eFill) eFill.style.width = `${tPct}%`;
      if (eText) eText.textContent = `${target.hp} / ${target.maxHp}`;
      renderBonusRow('enemy-duel-bonuses', 'Duel', describePendingHitBoosts(target));
    } else {
      abRow.innerHTML = '';
      renderBonusRow('enemy-duel-bonuses', 'Duel', []);
    }
  }

}
