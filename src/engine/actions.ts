import {
  COLS,
  GOLD_PER_ENCOUNTER_CAP,
  ROWS,
  type DamageOrigin,
  type DamageEffectEvent,
  type Enemy,
  type Hero,
  type SkullHit,
  type TileType,
  type TurnSide,
} from '../types';
import { applyGravityAndRefill } from './board';
import { emitCombatEffect } from './effects';
import { powerAmount } from './power-amount';
import { chargeMatchedCards, currentResolutionEpoch, getTargetEnemy, state, wait } from './state';
import { renderBoard } from '../ui/board-view';
import { showHit, triggerHeroShootAnim } from '../ui/fx';
import { renderAbilityTray, renderEnemies, renderGoldWallet, renderHeroHUD } from '../ui/hud';

export function calculateSkullHit(atk: number, skulls: number, combo = 1): SkullHit {
  const sizeMult = skulls === 4 ? 1.45 : skulls >= 5 ? 1.9 : 1;
  const comboMult = 1 + (combo - 1) * 0.2;
  return { atk, sizeMult, comboMult, damage: skulls < 3 ? 0 : atk * sizeMult * comboMult };
}

export function calculateSkullDamage(atk: number, skulls: number, combo = 1): number {
  return calculateSkullHit(atk, skulls, combo).damage;
}

export function calculateHitDamage(amount: number, defense = 0): number {
  return Math.max(1, Math.round(amount * (1 - defense)));
}

export interface AttackOptions {
  origin?: DamageOrigin;
  caster?: Hero | Enemy;
  cardId?: string | null;
  combo?: number;
  isDouble?: boolean;
  doubleSource?: string | null;
  // Overrides the bonus-hit base amount (used by area attacks whose repeat is a
  // fraction of the already-scaled per-target damage).
  doubleBase?: number;
  // Deadeye: damage ignores the target's shield pool entirely.
  bypassShield?: boolean;
}

type Combatant = Hero | Enemy;

function isHero(actor: Combatant): actor is Hero {
  return 'bountyHealPct' in actor;
}

function actorSide(actor: Combatant): 'player' | 'enemy' {
  return isHero(actor) ? 'player' : 'enemy';
}

function actorId(actor: Combatant): string {
  return isHero(actor) ? 'hero' : actor.id;
}

export function awardGoldForPlayerTiles(count: number): { gained: number; capped: number } {
  if (count <= 0) return { gained: 0, capped: 0 };
  const remaining = Math.max(0, GOLD_PER_ENCOUNTER_CAP - state.goldEarnedThisEncounter);
  const gained = Math.min(remaining, count);
  state.gold += gained;
  state.goldEarnedThisEncounter += gained;
  renderGoldWallet();
  return { gained, capped: count - gained };
}

function resolveHit(target: Combatant, baseAmount: number, options: AttackOptions): void {
  const attacker = options.caster;
  const isDouble = options.isDouble === true;
  const canModify = baseAmount > 0 && !isDouble;
  const strength = canModify && attacker && attacker.status.strength > 0 ? attacker.status.strength : 0;
  const weak = canModify && attacker && attacker.status.weakTurns > 0 ? attacker.status.weakFraction : 0;
  const bleed = !isDouble && target.status.bleedAttacks > 0 ? target.status.bleedFraction : 0;
  const guard = !isDouble && target.status.guardHits > 0 ? target.status.guard : 0;
  const bypass = options.bypassShield === true;

  // Percentage effects scale the hits they modify: Strength and Bleed amplify
  // the hit, Weak reduces it, then Guard reduces it, then Shield absorbs it.
  const raw = baseAmount * (1 + strength) * (1 + bleed) * (1 - weak);
  const shieldBefore = target.shield;
  const hpBefore = target.hp;
  const hitFor = (amount: number, reduction: number) =>
    amount > 0 ? calculateHitDamage(amount * (1 - reduction)) : 0;
  const loss = (amount: number, reduction = guard, shield = shieldBefore) =>
    Math.min(hpBefore, Math.max(0, hitFor(amount, reduction) - (bypass ? 0 : shield)));
  const hit = hitFor(raw, guard);
  const absorbed = bypass ? 0 : Math.min(shieldBefore, hit);
  const hpLost = loss(raw);
  const overkill = hit - absorbed - hpLost;

  // Hold the opposing side fixed. Each step credits only its marginal HP change,
  // including rounding, shield and lethal caps. Double Attack is its own direct hit.
  const baselineHpLost = loss(baseAmount * (1 - weak));
  const withStrength = loss(baseAmount * (1 + strength) * (1 - weak));
  const undefended = loss(baseAmount * (1 + strength) * (1 + bleed));
  const weakened = loss(raw);
  const guarded = loss(raw, guard, 0);
  const prevented = undefended - guarded;
  const bonusDamage = isDouble ? hpLost : hpLost - baselineHpLost;
  const contributions: DamageEffectEvent['contributions'] = [];
  const credit = (trigger: typeof contributions[number]['trigger'], cardId: string | null | undefined, amount: number) => {
    if (cardId) contributions.push({ trigger, cardId, amount });
  };
  if (strength) credit('strength', attacker?.status.strengthSource, withStrength - baselineHpLost);
  if (bleed) credit('bleed', target.status.bleedSource, hpLost - withStrength);
  if (weak) credit('weak', attacker?.status.weakSource, undefended - weakened);
  if (guard) credit('guard', target.status.guardSource, weakened - guarded);
  if (absorbed) credit('shield', target.status.shieldSource, guarded - hpLost);
  const bonusSources = contributions.filter(c => c.trigger === 'strength' || c.trigger === 'bleed').map(c => c.cardId);
  if (isDouble && options.doubleSource) bonusSources.push(options.doubleSource);
  const preventedSources = contributions.filter(c => c.trigger === 'weak' || c.trigger === 'guard').map(c => c.cardId);

  if (!bypass) {
    target.shield = shieldBefore - absorbed;
    if (target.shield === 0) target.status.shieldSource = null;
  }
  target.hp = Math.max(0, hpBefore - hpLost);

  if (canModify && attacker && attacker.status.strength > 0) {
    attacker.status.strength = 0;
    attacker.status.strengthSource = null;
  }
  if (!isDouble) {
    if (target.status.bleedAttacks > 0) {
      target.status.bleedAttacks -= 1;
      if (target.status.bleedAttacks === 0) target.status.bleedSource = null;
    }
    if (target.status.guardHits > 0) {
      target.status.guardHits -= 1;
      if (target.status.guardHits === 0) {
        target.status.guard = 0;
        target.status.guardSource = null;
      }
    }
  }

  const side = attacker ? actorSide(attacker) : target === state.hero ? 'enemy' : 'player';
  const casterId = attacker ? actorId(attacker) : side === 'player' ? 'hero' : 'enemy';

  emitCombatEffect({
    type: 'damage',
    side,
    casterId,
    targetId: actorId(target),
    origin: isDouble ? 'double' : options.origin ?? 'power',
    cardId: isDouble ? options.doubleSource ?? null : options.cardId ?? null,
    raw,
    hpLost,
    baselineHpLost,
    prevented,
    bonusDamage,
    overkill,
    absorbed,
    lethal: hpBefore > 0 && target.hp <= 0,
    ...(options.combo !== undefined ? { combo: options.combo } : {}),
    contributions,
    bonusSources,
    preventedSources,
  });
}

function expireUnusedDoubleAttack(caster: Combatant, cardId: string): void {
  emitCombatEffect({
    type: 'statusExpired', side: actorSide(caster), casterId: actorId(caster), cardId, status: 'doubleAttack',
  });
}

// Return whether this target received a double-attack hit, even if fully shielded.
function applyAttack(
  target: Combatant | null,
  baseAmount: number,
  options: AttackOptions,
  skull?: SkullHit,
): boolean {
  if (!target || target.hp <= 0 || baseAmount <= 0) return false;
  const attacker = options.caster;
  const doubleSource = options.doubleSource !== undefined
    ? options.doubleSource
    : !options.isDouble && attacker && attacker.status.doubleAttack > 0
      ? attacker.status.doubleAttackSource
      : null;
  const doubleFraction = attacker && options.doubleSource === undefined ? attacker.status.doubleAttack : 0;
  if (doubleSource && options.doubleSource === undefined && attacker) {
    attacker.status.doubleAttack = 0;
    attacker.status.doubleAttackSource = null;
  }

  const isHeroTarget = isHero(target);
  const isSkull = options.origin === 'skull';
  if (isSkull && !isHeroTarget) triggerHeroShootAnim();

  const hitOnce = (isDoubleHit: boolean, source: string | null) => {
    const beforeHp = target.hp;
    const beforeShield = target.shield;
    const amount = isDoubleHit
      ? (options.doubleBase ?? baseAmount * doubleFraction)
      : baseAmount;
    resolveHit(target, amount, { ...options, isDouble: isDoubleHit, doubleSource: source });
    const hpLost = beforeHp - target.hp;
    const absorbed = beforeShield - target.shield;
    if (isHeroTarget) {
      showHit('hero-sprite-wrap', hpLost, absorbed, !isDoubleHit && isSkull ? skull : undefined);
      renderHeroHUD();
    } else {
      if (target.hp === 0 && target.id === state.targetEnemyId) getTargetEnemy();
      renderEnemies();
      showHit(`enemy-wrap-${target.id}`, hpLost, absorbed, !isDoubleHit && isSkull ? skull : undefined);
    }
  };

  hitOnce(false, null);
  if (doubleSource && target.hp > 0) {
    hitOnce(true, doubleSource);
    return true;
  }
  // An area attack supplies its own source and settles Double Attack after the wave.
  if (doubleSource && options.doubleSource === undefined && attacker) expireUnusedDoubleAttack(attacker, doubleSource);
  return false;
}

export function dealDamageToEnemy(
  enemy: Enemy | null,
  amount: number | SkullHit,
  options: AttackOptions = {},
): void {
  const value = typeof amount === 'number' ? amount : amount.damage;
  applyAttack(enemy, value, { ...options, caster: options.caster ?? state.hero }, typeof amount === 'number' ? undefined : amount);
}

export function dealDamageToHero(amount: number | SkullHit, options: AttackOptions = {}): void {
  const value = typeof amount === 'number' ? amount : amount.damage;
  const caster = options.caster ?? state.enemies.find((enemy) => enemy.hp > 0);
  applyAttack(state.hero, value, { ...options, caster }, typeof amount === 'number' ? undefined : amount);
}

export function healActor(
  actor: Combatant,
  amount: number,
  source: { cardId: string },
): { restored: number; wasted: number } {
  const restored = Math.max(0, Math.min(actor.maxHp, actor.hp + amount) - actor.hp);
  actor.hp += restored;
  emitCombatEffect({
    type: 'heal',
    side: actorSide(actor),
    casterId: actorId(actor),
    cardId: source.cardId,
    amount,
    restored,
    wasted: Math.max(0, amount - restored),
  });
  return { restored, wasted: Math.max(0, amount - restored) };
}

// Regeneration ticks at the start of the affected side's turn: whole-HP healing
// rounded per tick from the stored fraction (already scaled by the caster's power
// multiplier when applied). Unused turns expire silently at duel cleanup.
export function tickRegen(side: TurnSide): void {
  const actors: Combatant[] = side === 'player' ? [state.hero] : state.enemies.filter(enemy => enemy.hp > 0);
  for (const actor of actors) {
    if (actor.status.regenTurns <= 0) continue;
    const amount = Math.max(1, Math.round(actor.maxHp * actor.status.regenFraction));
    healActor(actor, amount, { cardId: actor.status.regenSource ?? 'regen' });
    actor.status.regenTurns -= 1;
    if (actor.status.regenTurns === 0) {
      emitCombatEffect({
        type: 'statusExpired', side, casterId: actorId(actor),
        cardId: actor.status.regenSource, status: 'regen',
      });
      actor.status.regenFraction = 0;
      actor.status.regenSource = null;
    }
    if (isHero(actor)) renderHeroHUD();
  }
  renderEnemies();
}

export function scoreBlastOrigin(r0: number, c0: number, size: 2 | 3 | 4): number {
  let count = 0;
  for (let r = r0; r < r0 + size; r++) {
    for (let c = c0; c < c0 + size; c++) {
      if (state.board[r][c] === 'skull') count++;
    }
  }
  return count;
}

// Pick the size×size window with the most skulls. Row-major scan with a strict
// improvement check gives a stable top-left tie-break, including zero-skull boards.
export function pickBlastOrigin(size: 2 | 3 | 4): { r0: number; c0: number } {
  const maxR = ROWS - size;
  const maxC = COLS - size;
  let best = { r0: 0, c0: 0 };
  let bestCount = -1;
  for (let r0 = 0; r0 <= maxR; r0++) {
    for (let c0 = 0; c0 <= maxC; c0++) {
      const count = scoreBlastOrigin(r0, c0, size);
      if (count > bestCount) {
        bestCount = count;
        best = { r0, c0 };
      }
    }
  }
  return best;
}

export async function destroyRandomArea(
  size: 2 | 3 | 4,
  epoch = currentResolutionEpoch(),
  options: {
    caster?: Hero | Enemy;
    cardId?: string;
    blastSkullFraction?: number;
    blastOtherFraction?: number;
  } = {},
): Promise<void> {
  const { r0, c0 } = pickBlastOrigin(size);
  if (typeof document !== 'undefined') {
    for (let r = r0; r < r0 + size; r++) {
      for (let c = c0; c < c0 + size; c++) {
        const el = document.getElementById(`tile-${r}-${c}`);
        if (el) el.classList.add('tile-matched');
      }
    }
  }
  await wait(240);
  if (epoch !== currentResolutionEpoch()) return;

  const capturedByType: Partial<Record<TileType, number>> = {};
  let captured = 0;
  for (let r = r0; r < r0 + size; r++) {
    for (let c = c0; c < c0 + size; c++) {
      const tile = state.board[r][c];
      if (tile) {
        captured++;
        capturedByType[tile] = (capturedByType[tile] ?? 0) + 1;
      }
      state.board[r][c] = null;
    }
  }

  const caster = options.caster ?? state.hero;
  const side = actorSide(caster);
  let goldGained = 0;
  let capped = 0;
  if (side === 'player' && capturedByType.gold) {
    ({ gained: goldGained, capped } = awardGoldForPlayerTiles(capturedByType.gold));
  }

  // Captured tiles behave like an ordinary clear for the active side: eligible
  // colours charge equipped cards once, and player Gold pays the capped wallet once.
  chargeMatchedCards(capturedByType);
  renderAbilityTray();
  renderEnemies();

  if (options.cardId) {
    emitCombatEffect({
      type: 'blast',
      side,
      casterId: actorId(caster),
      cardId: options.cardId,
      size,
      focus: 'skull',
      captured,
      capturedByType,
      capped,
      goldGained,
    });
  } else if (goldGained || capped) {
    emitCombatEffect({ type: 'gold', side, tilesCleared: goldGained + capped, goldGained, capped });
  }

  const spawned = applyGravityAndRefill();
  renderBoard(spawned);
  await wait(220);
  if (epoch !== currentResolutionEpoch()) return;

  // Captured skulls deal blastSkullFraction of the caster's ATK and every other
  // captured tile deals blastOtherFraction, summed once per living opponent after
  // power scaling. Captures never fire a bonus skull attack, grant extra turns or
  // charge twice per opponent. Double Attack repeats the per-target damage once.
  const skulls = capturedByType.skull ?? 0;
  const f1 = options.blastSkullFraction ?? 0;
  const f2 = options.blastOtherFraction ?? 0;
  const baseDamage = caster.atk * (skulls * f1 + (captured - skulls) * f2);
  if (baseDamage > 0) {
    const damage = powerAmount(baseDamage, caster.abilityMult);
    const doubleSource = caster.status.doubleAttack > 0 ? caster.status.doubleAttackSource : null;
    const doubleFraction = caster.status.doubleAttack;
    if (doubleSource) {
      caster.status.doubleAttack = 0;
      caster.status.doubleAttackSource = null;
    }
    const opponents: Combatant[] = side === 'player'
      ? state.enemies.filter((enemy) => enemy.hp > 0)
      : [state.hero];
    let doubled = false;
    for (const opponent of opponents) {
      if (opponent.hp <= 0) continue;
      const didDouble = applyAttack(opponent, damage, {
        origin: 'blast',
        caster,
        cardId: options.cardId ?? null,
        doubleSource,
        ...(doubleSource ? { doubleBase: powerAmount(baseDamage * doubleFraction, caster.abilityMult) } : {}),
      });
      if (didDouble) doubled = true;
    }
    if (doubleSource && !doubled) expireUnusedDoubleAttack(caster, doubleSource);
  }
}

// Skull Explosion: remove up to maxSkulls skulls in row-major order (deterministic
// target selection), refill the board, and report how many were detonated. The
// detonated skulls are not regular attacks: no charge, no gold, no skull damage.
export async function detonateSkulls(
  maxSkulls: number,
  epoch = currentResolutionEpoch(),
): Promise<number> {
  const cells: { r: number; c: number }[] = [];
  for (let r = 0; r < ROWS && cells.length < maxSkulls; r++) {
    for (let c = 0; c < COLS && cells.length < maxSkulls; c++) {
      if (state.board[r][c] === 'skull') cells.push({ r, c });
    }
  }
  if (typeof document !== 'undefined') {
    for (const { r, c } of cells) {
      document.getElementById(`tile-${r}-${c}`)?.classList.add('tile-matched');
    }
  }
  await wait(240);
  if (epoch !== currentResolutionEpoch()) return 0;
  for (const { r, c } of cells) state.board[r][c] = null;
  const spawned = applyGravityAndRefill();
  renderBoard(spawned);
  await wait(220);
  if (epoch !== currentResolutionEpoch()) return 0;
  return cells.length;
}
