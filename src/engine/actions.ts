import {
  COLS,
  GOLD_PER_ENCOUNTER_CAP,
  ROWS,
  type BlastFocus,
  type DamageOrigin,
  type Enemy,
  type Hero,
  type SkullHit,
  type TileType,
} from '../types';
import { applyGravityAndRefill } from './board';
import { emitCombatEffect } from './effects';
import { powerAmount } from './power-amount';
import { currentResolutionEpoch, getTargetEnemy, state, wait } from './state';
import { renderBoard } from '../ui/board-view';
import { showHit, triggerHeroShootAnim } from '../ui/fx';
import { renderEnemies, renderHeroHUD } from '../ui/hud';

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
  baseId?: string | null;
  combo?: number;
  isRepeat?: boolean;
  repeatSource?: string | null;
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
  return { gained, capped: count - gained };
}

function resolveHit(target: Combatant, baseAmount: number, options: AttackOptions): void {
  const attacker = options.caster;
  const isRepeat = options.isRepeat === true;
  const canModify = baseAmount > 0 && !isRepeat;
  const strength = canModify && attacker ? attacker.status.strength : 0;
  const weak = canModify && attacker && attacker.status.weakTurns > 0 ? attacker.status.weakAmount : 0;
  const bleed = !isRepeat && target.status.bleedAttacks > 0 ? target.status.bleedDamage : 0;
  const guard = !isRepeat && target.status.guard > 0 ? target.status.guard : 0;

  const raw = Math.max(0, baseAmount + strength + bleed - weak);
  const baselineRaw = Math.max(0, baseAmount);
  const hit = raw > 0 ? calculateHitDamage(raw * (1 - guard), target.defense) : 0;
  const baselineHit = baselineRaw > 0 ? calculateHitDamage(baselineRaw, target.defense) : 0;

  const shieldBefore = target.shield;
  const absorbed = Math.min(shieldBefore, hit);
  const baselineAbsorbed = Math.min(shieldBefore, baselineHit);
  const mitigated = Math.max(0, hit - absorbed);
  const baselineMitigated = Math.max(0, baselineHit - baselineAbsorbed);

  const hpBefore = target.hp;
  const hpLost = Math.min(hpBefore, mitigated);
  const baselineHpLost = Math.min(hpBefore, baselineMitigated);
  const overkill = Math.max(0, mitigated - hpLost);
  const prevented = isRepeat ? 0 : Math.max(0, baselineHpLost - hpLost);
  const bonusDamage = isRepeat ? hpLost : Math.max(0, hpLost - baselineHpLost);

  const bonusSources: string[] = [];
  if (isRepeat && options.repeatSource) bonusSources.push(options.repeatSource);
  if (!isRepeat && hpLost > baselineHpLost) {
    if (strength > 0 && attacker?.status.strengthSource) bonusSources.push(attacker.status.strengthSource);
    if (bleed > 0 && target.status.bleedSource) bonusSources.push(target.status.bleedSource);
  }
  const preventedSources: string[] = [];
  if (hpLost < baselineHpLost) {
    if (weak > 0 && attacker?.status.weakSource) preventedSources.push(attacker.status.weakSource);
    if (guard > 0 && target.status.guardSource) preventedSources.push(target.status.guardSource);
  }

  target.shield = shieldBefore - absorbed;
  if (target.shield === 0) target.status.shieldSource = null;
  target.provisionalHp = Math.max(0, target.provisionalHp - hpLost);
  target.hp = Math.max(0, hpBefore - hpLost);

  if (canModify && attacker && attacker.status.strength > 0) {
    attacker.status.strength = 0;
    attacker.status.strengthSource = null;
  }
  if (!isRepeat) {
    if (target.status.bleedAttacks > 0) {
      target.status.bleedAttacks -= 1;
      if (target.status.bleedAttacks === 0) target.status.bleedSource = null;
    }
    if (target.status.guard > 0) {
      target.status.guard = 0;
      target.status.guardSource = null;
    }
  }

  const side = attacker ? actorSide(attacker) : target === state.hero ? 'enemy' : 'player';
  const casterId = attacker ? actorId(attacker) : side === 'player' ? 'hero' : 'enemy';

  emitCombatEffect({
    type: 'damage',
    side,
    casterId,
    targetId: actorId(target),
    origin: isRepeat ? 'repeat' : options.origin ?? 'power',
    cardId: isRepeat ? options.repeatSource ?? null : options.cardId ?? null,
    baseId: isRepeat ? null : options.baseId ?? null,
    raw,
    hpLost,
    baselineHpLost,
    prevented,
    bonusDamage,
    overkill,
    absorbed,
    lethal: hpBefore > 0 && target.hp <= 0,
    ...(options.combo !== undefined ? { combo: options.combo } : {}),
    bonusSources,
    preventedSources,
  });
}

function applyAttack(
  target: Combatant | null,
  baseAmount: number,
  options: AttackOptions,
  skull?: SkullHit,
): void {
  if (!target || target.hp <= 0 || baseAmount <= 0) return;
  const attacker = options.caster;
  const repeatSource = options.repeatSource !== undefined
    ? options.repeatSource
    : !options.isRepeat && attacker?.status.repeat
      ? attacker.status.repeatSource
      : null;
  if (repeatSource && options.repeatSource === undefined && attacker) {
    attacker.status.repeat = false;
    attacker.status.repeatSource = null;
  }

  const isHeroTarget = isHero(target);
  const isSkull = options.origin === 'skull';
  if (isSkull && !isHeroTarget) triggerHeroShootAnim();

  const hitOnce = (repeat: boolean, source: string | null) => {
    const beforeHp = target.hp;
    const beforeShield = target.shield;
    resolveHit(target, baseAmount, { ...options, isRepeat: repeat, repeatSource: source });
    const hpLost = beforeHp - target.hp;
    const absorbed = beforeShield - target.shield;
    if (isHeroTarget) {
      showHit('hero-sprite-wrap', hpLost, absorbed, !repeat && isSkull ? skull : undefined);
      renderHeroHUD();
    } else {
      if (target.hp === 0 && target.id === state.targetEnemyId) getTargetEnemy();
      renderEnemies();
      showHit(`enemy-wrap-${target.id}`, hpLost, absorbed, !repeat && isSkull ? skull : undefined);
    }
  };

  hitOnce(false, null);
  if (repeatSource && target.hp > 0) hitOnce(true, repeatSource);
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
  source: { cardId: string; baseId: string },
): { restored: number; wasted: number } {
  const restored = Math.max(0, Math.min(actor.maxHp, actor.hp + amount) - actor.hp);
  actor.hp += restored;
  emitCombatEffect({
    type: 'heal',
    side: actorSide(actor),
    casterId: actorId(actor),
    cardId: source.cardId,
    baseId: source.baseId,
    amount,
    restored,
    wasted: Math.max(0, amount - restored),
  });
  return { restored, wasted: Math.max(0, amount - restored) };
}

export function scoreBlastOrigin(r0: number, c0: number, size: 2 | 3 | 4, focus: BlastFocus): number {
  if (focus === 'random') return 0;
  let count = 0;
  for (let r = r0; r < r0 + size; r++) {
    for (let c = c0; c < c0 + size; c++) {
      if (state.board[r][c] === focus) count++;
    }
  }
  return count;
}

export function pickBlastOrigin(size: 2 | 3 | 4, focus: BlastFocus): { r0: number; c0: number } {
  const maxR = ROWS - size;
  const maxC = COLS - size;
  if (focus === 'random') {
    return {
      r0: Math.floor(Math.random() * (maxR + 1)),
      c0: Math.floor(Math.random() * (maxC + 1)),
    };
  }
  let best = { r0: 0, c0: 0 };
  let bestCount = -1;
  for (let r0 = 0; r0 <= maxR; r0++) {
    for (let c0 = 0; c0 <= maxC; c0++) {
      const count = scoreBlastOrigin(r0, c0, size, focus);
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
  options: { focus?: BlastFocus; caster?: Hero | Enemy; cardId?: string; baseId?: string; damagePerGem?: number } = {},
): Promise<void> {
  const focus = options.focus ?? 'random';
  const { r0, c0 } = pickBlastOrigin(size, focus);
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
  if (side === 'player' && capturedByType.gold) {
    goldGained = awardGoldForPlayerTiles(capturedByType.gold).gained;
  }

  if (options.cardId && options.baseId) {
    emitCombatEffect({
      type: 'blast',
      side,
      casterId: actorId(caster),
      cardId: options.cardId,
      baseId: options.baseId,
      size,
      focus,
      captured,
      capturedByType,
      goldGained,
    });
  }

  const spawned = applyGravityAndRefill();
  renderBoard(spawned);
  await wait(220);
  if (epoch !== currentResolutionEpoch()) return;

  // Captured gems deal damage once per living opponent after summing. They never
  // charge powers, grant extra turns or trigger another blast recursively.
  if (options.damagePerGem && captured > 0) {
    const bonus = side === 'player' ? state.hero.powerBonuses.dynamite : state.enemyPowerBonuses.dynamite;
    const damage = powerAmount(options.damagePerGem * captured, caster.abilityMult, bonus);
    // A blast is a single attack: Repeat duplicates its damage across every living
    // opponent once, without a second board clear or recursive status procs.
    const repeatSource = caster.status.repeat ? caster.status.repeatSource : null;
    if (repeatSource) {
      caster.status.repeat = false;
      caster.status.repeatSource = null;
    }
    const opponents: Combatant[] = side === 'player'
      ? state.enemies.filter((enemy) => enemy.hp > 0)
      : [state.hero];
    for (const opponent of opponents) {
      if (opponent.hp <= 0) continue;
      applyAttack(opponent, damage, {
        origin: 'blast',
        caster,
        cardId: options.cardId ?? null,
        baseId: options.baseId ?? null,
        repeatSource,
      });
    }
  }
}

export async function destroyRandom3x3(epoch = currentResolutionEpoch()): Promise<void> {
  return destroyRandomArea(3, epoch);
}
