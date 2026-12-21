import { GAME_VERSION } from '../version';
import { type Enemy, type GameState, type Hero, type HeroAbility, type TileType } from '../types';
import { emitCombatEffect, createStatusEffects } from './effects';
import { findLivingEnemy } from './match';
import { readSave, writeSave } from './storage';

const BEST_LEVEL_STORAGE_KEY = 'deadeye_best_level';

function loadBestEncounter(): number {
  const parsed = Number.parseInt(readSave(BEST_LEVEL_STORAGE_KEY) ?? '', 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

export function createDuelStats() {
  return {
    abilityMult: 1,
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
    abilities,
  };
}

function expireUnusedStatuses(actor: Hero | Enemy, casterId: string, side: 'player' | 'enemy'): void {
  const { status } = actor;
  const unused: ['strength' | 'doubleAttack' | 'bleed' | 'weak' | 'guard' | 'regen', string | null][] = [
    ['strength', status.strength > 0 ? status.strengthSource : null],
    ['doubleAttack', status.doubleAttack > 0 ? status.doubleAttackSource : null],
    ['bleed', status.bleedAttacks > 0 ? status.bleedSource : null],
    ['weak', status.weakTurns > 0 ? status.weakSource : null],
    ['guard', status.guardHits > 0 ? status.guardSource : null],
    ['regen', status.regenTurns > 0 ? status.regenSource : null],
  ];
  for (const [kind, source] of unused) {
    if (source) emitCombatEffect({ type: 'statusExpired', side, casterId, cardId: source, status: kind });
  }
  actor.status = createStatusEffects();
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

export function clearDuelEffects(): void {
  const actors: { actor: Hero | Enemy; casterId: string; side: 'player' | 'enemy' }[] = [
    { actor: state.hero, casterId: 'hero', side: 'player' },
    ...state.enemies.map((enemy) => ({ actor: enemy, casterId: enemy.id, side: 'enemy' as const })),
  ];
  for (const { actor, casterId, side } of actors) {
    clearShieldWithEvent(actor, casterId, side);
    expireUnusedStatuses(actor, casterId, side);
  }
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
  targetEnemyId: null,
  gold: 0,
  goldEarnedThisEncounter: 0,
  powerDraftRerolls: 0,
  pendingBounties: [],
  pendingPowers: [],
  playtest: null,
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

// Only the active side charges, and only equipped colours gain charge. Gold tiles
// and unowned colours never charge the player.
export function chargeMatchedCards(counts: Partial<Record<TileType, number>>): void {
  const cards = state.turn === 'player'
    ? state.hero.abilities
    : state.enemies.filter(enemy => enemy.hp > 0).flatMap(enemy => enemy.abilities);
  for (const card of cards) {
    card.current += counts[card.color] ?? 0;
  }
}
