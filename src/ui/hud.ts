import { powerAmount, regenAmount, weakReduction } from '../engine/power-amount';
import { TILE_SVG } from '../graphics/tiles';
import { SoundFX } from '../audio/sound-fx';
import { transitionMatch } from '../engine/match';
import { getTargetEnemy, state } from '../engine/state';
import { enemySprite } from '../graphics/enemy-sprites';
import { GAME_LEVEL_CAP, GOLD_PER_ENCOUNTER_CAP, MAX_HERO_POWERS, POWER_UNLOCK_INTERVAL, type AbilityColor, type AbilityTier, type Hero, type HeroAbility, type PlaytestBuildId, type PlaytestEncounterKind, type StatusEffects } from '../types';
import { summarizeHero } from './hero-display';

const pct = (fraction: number) => `${Math.round(fraction * 100)}%`;

export function formatStatusBadges(status: StatusEffects): string {
  return [
    status.strength > 0 && `STR +${pct(status.strength)}`,
    status.doubleAttack > 0 && `DOUBLE ${pct(status.doubleAttack)}`,
    status.bleedAttacks > 0 && `BLEED +${pct(status.bleedFraction)} (${status.bleedAttacks})`,
    status.weakTurns > 0 && `WEAK −${pct(status.weakFraction)} (${status.weakTurns}T)`,
    status.guardHits > 0 && `GUARD ${pct(status.guard)} ×${status.guardHits}`,
    status.regenTurns > 0 && `REGEN ${pct(status.regenFraction)} ×${status.regenTurns}T`,
  ].filter(Boolean).join(' · ');
}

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

const ROLE_LABEL: Record<AbilityColor, string> = {
  dynamite: 'ATK-scaled explosions',
  tonic: 'single-target damage',
  cactus: 'healing or protection',
  star: 'status effects',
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

export function renderGoldWallet(): void {
  if (typeof document === 'undefined') return;
  const wallet = document.getElementById('gold-wallet-val');
  if (wallet) wallet.textContent = String(state.gold);
  const walletWrap = document.getElementById('gold-wallet');
  if (walletWrap) {
    walletWrap.title = `Gold rerolls power-draft offers (${state.goldEarnedThisEncounter}/${GOLD_PER_ENCOUNTER_CAP} earned this encounter)`;
  }
}

export function renderTopHUD(): void {
  if (typeof document === 'undefined') return;

  const banner = document.getElementById('stage-banner-text');
  if (banner) {
    if (state.playtest) {
      const buildName = PLAYTEST_BUILD_NAMES[state.playtest.build];
      banner.textContent = `PLAYTEST · ${buildName} · TIER ${['I', 'II', 'III'][state.playtest.tier - 1]}`;
      banner.title = `${PLAYTEST_KIND_TITLES[state.playtest.kind]} · Seed ${state.playtest.seed} · not saved, no scores`;
    } else {
      banner.textContent = `STAGE ${state.stage}`;
      banner.title = `Level ${state.encounter} • Best ${state.bestEncounter}`;
    }
  }

  renderGoldWallet();

  const pips = document.getElementById('encounter-pips');
  if (pips) {
    if (state.playtest) {
      pips.innerHTML = '';
    } else {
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
}

const PLAYTEST_BUILD_NAMES: Record<PlaytestBuildId, string> = {
  gunslinger: 'GUNSLINGER',
  survivor: 'SURVIVOR',
  tactician: 'TACTICIAN',
  demolitionist: 'DEMOLITIONIST',
};

const PLAYTEST_KIND_TITLES: Record<PlaytestEncounterKind, string> = {
  short: 'Short · 1 outlaw',
  pack: 'Pack · 3 outlaws',
  boss: 'Boss · El Diablo + 2',
};

export function updateTurnBadges(): void {
  if (typeof document === 'undefined') return;

  const tag = document.getElementById('hero-turn-tag');
  if (tag) {
    tag.textContent = state.turn === 'player' ? 'Your turn' : 'Enemy turn';
    tag.dataset.turn = state.turn;
  }
}

function describePowerType(ability: HeroAbility): string {
  return `${ability.color === 'tonic' ? 'blue crosshair' : ability.color} charge, ${ROLE_LABEL[ability.color]}`;
}

function powerScaling(card: HeroAbility, actor: Hero): string {
  const base = card.scaling;
  const factors = [
    actor.abilityMult !== 1 && `Power ×${actor.abilityMult.toFixed(2)}`,
  ].filter(Boolean);
  const factorText = factors.length ? ` · ${factors.join(' · ')}` : '';
  const line = (label: string, formula: string) =>
    `<span class="block mt-1 text-xs text-cyan-200"><strong>${label}</strong>
      <span class="block">${[formula, ...factors].join(' · ')}</span></span>`;
  if (base.healFraction !== undefined) {
    return line(`Restores up to ${powerAmount(actor.maxHp * base.healFraction, actor.abilityMult)} HP`, `Max HP ${actor.maxHp} × ${pct(base.healFraction)}`);
  }
  if (base.regenFraction !== undefined) {
    return line(`Restores ${regenAmount(actor.maxHp, base.regenFraction, actor.abilityMult)} HP at the start of each of your next ${base.regenTurns} turns`, `Max HP ${actor.maxHp} × ${pct(base.regenFraction)} per turn`);
  }
  if (base.shieldFraction !== undefined) {
    return line(`Adds ${powerAmount(actor.maxHp * base.shieldFraction, actor.abilityMult)} stacking Shield`, `Max HP ${actor.maxHp} × ${pct(base.shieldFraction)}`);
  }
  if (base.guard !== undefined) {
    return line(`Reduces the next ${base.guardHits ?? 2} incoming hits by ${pct(base.guard)}`, `Guard applies before Shield`);
  }
  if (base.blastSize && base.blastSkullFraction !== undefined && base.blastOtherFraction !== undefined) {
    const size = base.blastSize;
    const gems = size * size;
    const minDamage = powerAmount(actor.atk * gems * base.blastOtherFraction, actor.abilityMult);
    const maxDamage = powerAmount(actor.atk * gems * base.blastSkullFraction, actor.abilityMult);
    return `
      <span class="block mt-1 text-xs text-cyan-200"><strong>Deals ${pct(base.blastSkullFraction)} of ATK per captured skull + ${pct(base.blastOtherFraction)} of ATK per other tile to each outlaw</strong>
        <span class="block">ATK ${actor.atk}${factorText} · Round once after mitigation</span></span>
      <span class="block mt-1 text-xs">Full ${size}×${size} blast deals ${minDamage}–${maxDamage} per outlaw before modifiers.</span>
      <span class="block mt-1 text-xs">Blasts the most-skull ${size}×${size} area (top-left ties). Captures charge equipped colours and collect Gold once, with no skull shot or extra turns.</span>`;
  }
  if (base.skullExplosionBaseFraction !== undefined) {
    return line(
      `Guaranteed ${pct(base.skullExplosionBaseFraction)} of ATK (${powerAmount(actor.atk * base.skullExplosionBaseFraction, actor.abilityMult)}) + ${pct(base.skullExplosionPerSkullFraction ?? 0)} per detonated skull (up to ${base.skullExplosionMaxSkulls})`,
      `Before modifiers · Fires even with zero skulls · ATK ${actor.atk}`,
    );
  }
  if (base.chainHits !== undefined) {
    return line(
      `${base.chainHits} hits of ${pct(base.chainHitFraction ?? 0)} of ATK (${powerAmount(actor.atk * (base.chainHitFraction ?? 0), actor.abilityMult)}) each to random living outlaws`,
      `Before modifiers · Repeats allowed · one survivor takes every remaining hit`,
    );
  }
  if (base.hitFraction !== undefined) {
    const notes = [
      base.bypassShield ? 'bypasses Shield' : '',
      base.finisherBonusFraction ? `+${pct(base.finisherBonusFraction)} damage below ${pct(base.finisherBelowFraction ?? 0.5)} target HP` : '',
    ].filter(Boolean).join(' · ');
    return line(
      `Deals ${pct(base.hitFraction)} of ATK (${powerAmount(actor.atk * base.hitFraction, actor.abilityMult)}) before modifiers to one outlaw${notes ? ` · ${notes}` : ''}`,
      `ATK ${actor.atk}`,
    );
  }
  if (base.strength !== undefined) {
    return line(`Next attack deals +${pct(base.strength * actor.abilityMult)} damage to every target hit`, `Scales with the attack`);
  }
  if (base.doubleAttack !== undefined) {
    return line(`Next attack hits the same target again for ${pct(base.doubleAttack * actor.abilityMult)} of the original hit`, `No copied captures or further repeats`);
  }
  if (base.bleedFraction !== undefined) {
    return line(`Target takes +${pct(base.bleedFraction * actor.abilityMult)} damage on the next ${base.bleedAttacks} hits it receives`, `Each hit on the marked target spends one charge`);
  }
  if (base.weakFraction !== undefined) {
    return line(`Target deals ${pct(weakReduction(base.weakFraction, actor.abilityMult))} less damage for its next ${base.weakTurns} turns`, `Extra turns count. Only the first living outlaw leads skull volleys.`);
  }
  return '';
}

function renderHeroBadge(id: string, text: string): void {
  const badge = document.getElementById(id);
  if (!badge) return;
  badge.textContent = text;
  badge.hidden = !text;
}

export function renderHeroHUD(): void {
  if (typeof document === 'undefined') return;

  const { hp, maxHp, hpPercent, atk, shield } = summarizeHero(state.hero);
  const hpFill = document.getElementById('hero-hp-fill');
  const hpText = document.getElementById('hero-hp-text');
  const atkVal = document.getElementById('hero-atk-val');
  const trigger = document.getElementById('btn-hero-stats');
  const statusText = formatStatusBadges(state.hero.status);

  if (hpFill) hpFill.style.width = `${hpPercent}%`;
  if (hpText) hpText.textContent = `${hp} / ${maxHp}`;
  if (atkVal) atkVal.textContent = String(atk);
  renderHeroBadge('hero-shield-badge', shield > 0 ? `Shield ${shield}` : '');
  renderHeroBadge('hero-status-badges', statusText);

  if (trigger) {
    const stats = [
      'Stats for The Stranger',
      `Health ${hp} of ${maxHp}`,
      `Attack ${atk}`,
      shield > 0 && `Shield ${shield}`,
      statusText,
    ];
    trigger.setAttribute('aria-label', stats.filter(Boolean).join('. '));
  }
}

export function renderAbilityTray(): void {
  if (typeof document === 'undefined') return;

  const tray = document.getElementById('ability-tray');
  if (!tray) return;
  if (tray.contains(openPowerCard)) closePowerDescription();

  const nextPower = document.getElementById('next-power');
  if (nextPower) {
    const level = Math.ceil(state.encounter / POWER_UNLOCK_INTERVAL) * POWER_UNLOCK_INTERVAL;
    nextPower.hidden = state.hero.abilities.length >= MAX_HERO_POWERS || level >= GAME_LEVEL_CAP;
    nextPower.textContent = nextPower.hidden ? '' : `Next power after Lv ${level}`;
  }

  tray.innerHTML = state.hero.abilities.map((ab) => {
    const pct = Math.min(100, (ab.current / ab.max) * 100);
    const tierLabel = TIER_ROMAN[ab.tier];
    const tierCls = TIER_BADGE_CLASS[ab.tier];
    const summary = describePowerType(ab);

    return `
      <button type="button" id="ability-card-${ab.id}" aria-label="${ab.name}, ${tierLabel}, ${summary}, ${ab.current} of ${ab.max} gems" aria-expanded="false" aria-controls="power-description"
              class="ability-card rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} p-1.5 flex flex-col items-center justify-between shadow-lg">
        <span class="ability-name text-[10px] sm:text-[11px] font-western text-amber-100 comic-stroke-sm truncate w-full text-center mt-0.5">${ab.name}</span>
        <span class="ability-icon my-1 flex items-center justify-center" aria-hidden="true">${ab.icon}</span>
        <span class="ability-charge" aria-hidden="true">
          <span class="ability-charge-gem">${TILE_SVG[ab.color]}</span>${ab.current}/${ab.max}
        </span>
        <span class="ability-meter block w-full h-2 bg-[#1e120a] rounded-full border border-[#1a110b] overflow-hidden">
          <span class="block h-full ${ab.barClass} transition-all duration-300" style="width:${pct}%"></span>
        </span>
        <span class="card-tooltip" aria-hidden="true">
          <span class="flex items-center justify-between gap-1 mb-1">
            <span class="font-western text-xs text-amber-300">${ab.name}</span>
            <span class="text-[9px] font-bold px-1.5 py-0.5 rounded border ${tierCls}">${tierLabel}</span>
          </span>
          <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-200/90 mb-1">
            Fires automatically at ${ab.max} ${ab.color === 'tonic' ? 'blue crosshair' : ab.color} gems
          </span>
          ${powerScaling(ab, state.hero)}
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
  const shieldBadge = document.getElementById('enemy-shield-badge');
  if (shieldBadge) {
    const shield = target?.shield ?? 0;
    shieldBadge.hidden = shield === 0;
    shieldBadge.textContent = shield ? `◆ ${shield}` : '';
    shieldBadge.setAttribute('aria-label', `${shield} shield`);
  }
  const enemyStatus = document.getElementById('enemy-status-badge');
  if (enemyStatus) {
    const text = target ? formatStatusBadges(target.status) : '';
    enemyStatus.hidden = !text;
    enemyStatus.textContent = text;
  }

  stage.innerHTML = state.enemies
    .map((e) => {
      const dead = e.hp <= 0;
      const isTarget = target && e.id === target.id;
      const pct = Math.max(0, Math.min(100, (e.hp / e.maxHp) * 100));
      return `
        <button type="button" id="enemy-wrap-${e.id}"
             data-enemy-id="${e.id}"
             aria-label="${e.name}, ${e.hp} of ${e.maxHp} HP${e.shield ? `, ${e.shield} shield` : ''}" aria-pressed="${Boolean(isTarget)}" ${dead ? 'disabled' : ''}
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
            return `
              <button type="button" aria-label="${ab.name}, ${TIER_ROMAN[ab.tier]}, ${describePowerType(ab)}, ${ab.current} of ${ab.max} gems"
                      aria-expanded="false" aria-controls="power-description"
                      class="ability-card w-16 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} p-1 flex flex-col items-center shadow-md">
                <span class="ability-icon text-lg leading-none my-0.5" aria-hidden="true">${ab.icon}</span>
                <span class="enemy-power-tier">${TIER_ROMAN[ab.tier]}</span>
                <span class="block w-full h-1.5 bg-[#1a110b] rounded-full overflow-hidden">
                  <span class="block h-full ${ab.barClass} transition-all duration-300" style="width:${pct}%"></span>
                </span>
                <span class="card-tooltip" aria-hidden="true">
                  <span class="block font-western text-xs text-rose-300 mb-0.5">${ab.name}</span>
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-200/85 mb-0.5">⚡ ${ab.max} ${ab.color.toUpperCase()} GEMS</span>
                  <span class="block text-[11px] font-sans text-amber-100 leading-snug">${ab.enemyDesc}</span>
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
    } else {
      abRow.innerHTML = '';
    }
  }

}
