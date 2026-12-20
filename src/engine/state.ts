import { GAME_VERSION } from '../version';
import { ABILITY_COLORS, type AbilityColor, type Enemy, type GameState, type Hero, type HeroAbility, type PowerBoost } from '../types';
import { emitCombatEffect, createStatusEffects } from './effects';
import { findLivingEnemy } from './match';
import { readSave, writeSave } from './storage';

const BEST_LEVEL_STORAGE_KEY = 'deadeye_best_level';

function loadBestEncounter(): number {
  const parsed = Number.parseInt(readSave(BEST_LEVEL_STORAGE_KEY) ?? '', 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

export function createPowerBonuses(): Record<AbilityColor, number> {
  return Object.fromEntries(ABILITY_COLORS.map((color) => [color, 0])) as Record<AbilityColor, number>;
}

export function createDuelStats() {
  return {
    abilityMult: 1,
    defense: 0,
    boostedCards: new Map<string, PowerBoost>(),
    provisionalHp: 0,
    status: createStatusEffects(),
  };
}

export const HERO_BASE_STATS = { atk: 18, maxHp: 180, bountyHealPct: 15, abilityMult: 1 } as const;

export function createHero(abilities: HeroAbility[]): Hero {
  return {
    ...createDuelStats(),
    ...HERO_BASE_STATS,
    lv: 1,
    hp: HERO_BASE_STATS.maxHp,
    shield: 0,
    powerBonuses: createPowerBonuses(),
    abilities,
  };
}

export function applyDuelBoost(card: HeroAbility, caster?: Enemy): void {
  const actor = caster ?? state.hero;
  const boost = card.boost;
  if (!boost || actor.boostedCards.has(card.id)) return;
  actor.boostedCards.set(card.id, boost);
  actor[boost.stat] += boost.amount;
  if (boost.stat === 'maxHp') {
    actor.hp += boost.amount;
    actor.provisionalHp += boost.amount;
  }
}

function expireUnusedStatuses(actor: Hero | Enemy, casterId: string, side: 'player' | 'enemy'): void {
  const { status } = actor;
  const unused: ['strength' | 'repeat' | 'bleed' | 'weak' | 'guard', string | null][] = [
    ['strength', status.strength > 0 ? status.strengthSource : null],
    ['repeat', status.repeat ? status.repeatSource : null],
    ['bleed', status.bleedAttacks > 0 ? status.bleedSource : null],
    ['weak', status.weakTurns > 0 ? status.weakSource : null],
    ['guard', status.guard > 0 ? status.guardSource : null],
  ];
  for (const [kind, source] of unused) {
    if (source) emitCombatEffect({ type: 'statusExpired', side, casterId, cardId: source, status: kind });
  }
  actor.status = createStatusEffects();
}

// Remove card bonuses and duel statuses without turning temporary HP into a permanent heal.
export function clearDuelBoosts(): void {
  const actors: { actor: Hero | Enemy; casterId: string; side: 'player' | 'enemy' }[] = [
    { actor: state.hero, casterId: 'hero', side: 'player' },
    ...state.enemies.map((enemy) => ({ actor: enemy, casterId: enemy.id, side: 'enemy' as const })),
  ];
  for (const { actor, casterId, side } of actors) {
    clearShieldWithEvent(actor, casterId, side);
    expireUnusedStatuses(actor, casterId, side);
    if (!actor.boostedCards.size) continue;
    for (const { stat, amount } of actor.boostedCards.values()) {
      actor[stat] = Number((actor[stat] - amount).toFixed(10));
    }
    actor.hp = Math.min(actor.maxHp, Math.max(0, actor.hp - actor.provisionalHp));
    actor.provisionalHp = 0;
    actor.boostedCards.clear();
  }
}

export function clearShieldWithEvent(actor: Hero | Enemy, casterId: string, side: 'player' | 'enemy'): void {
  if (actor.shield > 0) {
    emitCombatEffect({
      type: 'shieldExpired',
      side,
      casterId,
      cardId: actor.status.shieldSource,
      amount: actor.shield,
    });
  }
  actor.shield = 0;
  actor.status.shieldSource = null;
}

export const state: GameState = {
  encounter: 1,
  bestEncounter: loadBestEncounter(),
  stage: 1,
  maxLevelCap: null,
  phase: 'combat',
  turn: 'player',
  ap: 1,
  pendingExtraTurn: false,
  isBusy: false,
  instantMode: false,
  speedMult: 1,
  board: [],
  selected: null,
  dragStart: null,
  hero: createHero([]),
  enemies: [],
  enemyPowerBonuses: createPowerBonuses(),
  targetEnemyId: null,
  gold: 0,
  goldEarnedThisEncounter: 0,
  powerDraftRerolls: 0,
  pendingBounties: [],
  pendingPowers: [],
};

export function saveBestEncounter(lv: number): void {
  if (lv > state.bestEncounter) {
    state.bestEncounter = lv;
    writeSave('deadeye_best_level_origin', JSON.stringify({ level: lv, gameVersion: GAME_VERSION }));
  }
  writeSave(BEST_LEVEL_STORAGE_KEY, String(state.bestEncounter));
}

let resolutionEpoch = 0;

export function currentResolutionEpoch(): number {
  return resolutionEpoch;
}

export function invalidateResolution(): number {
  resolutionEpoch++;
  return resolutionEpoch;
}

export function wait(ms: number): Promise<void> {
  if (state.instantMode) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    setTimeout(resolve, Math.round(ms / state.speedMult));
  });
}

export function getTargetEnemy(): Enemy | null {
  const target = findLivingEnemy(state.enemies, state.targetEnemyId);
  const nextId = target ? target.id : null;
  if (nextId !== state.targetEnemyId) state.targetEnemyId = nextId;
  return target;
}
