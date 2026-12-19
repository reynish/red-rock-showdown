import type { AbilityColor, Enemy, GameState, Hero, HeroAbility, PowerBoost } from '../types';
import { findLivingEnemy } from './match';
import { readSave, writeSave } from './storage';

const BEST_LEVEL_STORAGE_KEY = 'deadeye_best_level';

function loadBestEncounter(): number {
  const parsed = Number.parseInt(readSave(BEST_LEVEL_STORAGE_KEY) ?? '', 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}

export function createPowerBonuses(): Record<AbilityColor, number> {
  return { gold: 0, star: 0, cactus: 0, tonic: 0, dynamite: 0 };
}

export function createDuelStats() {
  return { abilityMult: 1, defense: 0, boostedCards: new Map<string, PowerBoost>(), provisionalHp: 0 };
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

// Remove only card bonuses. Unspent temporary HP cannot become a permanent heal.
export function clearDuelBoosts(): void {
  for (const actor of [state.hero, ...state.enemies]) {
    if (!actor.boostedCards.size) continue;
    for (const { stat, amount } of actor.boostedCards.values()) {
      actor[stat] = Number((actor[stat] - amount).toFixed(10));
    }
    actor.hp = Math.min(actor.maxHp, Math.max(0, actor.hp - actor.provisionalHp));
    actor.provisionalHp = 0;
    actor.boostedCards.clear();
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
  enemyPowerBonuses: createPowerBonuses(),
  targetEnemyId: null,
  pendingBounties: [],
  pendingPowers: [],
};

export function saveBestEncounter(lv: number): void {
  if (lv > state.bestEncounter) {
    state.bestEncounter = lv;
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
