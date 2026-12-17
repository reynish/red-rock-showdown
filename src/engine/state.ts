import type { AbilityColor, Enemy, GameState } from '../types';

const BEST_LEVEL_STORAGE_KEY = 'deadeye_best_level';

function loadBestEncounter(): number {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(BEST_LEVEL_STORAGE_KEY);
      const parsed = raw ? Number.parseInt(raw, 10) : NaN;
      if (Number.isFinite(parsed) && parsed >= 1) {
        return parsed;
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }
  return 1;
}

export function createPowerBonuses(): Record<AbilityColor, number> {
  return { gold: 0, star: 0, cactus: 0, tonic: 0, dynamite: 0 };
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
  hero: {
    lv: 1,
    hp: 180,
    maxHp: 180,
    atk: 18,
    shield: 0,
    bountyHealPct: 15,
    abilityMult: 1,
    powerBonuses: createPowerBonuses(),
    abilities: [],
  },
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
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(BEST_LEVEL_STORAGE_KEY, String(state.bestEncounter));
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }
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
  let target = state.enemies.find((e) => e.id === state.targetEnemyId && e.hp > 0) ?? null;
  if (!target) {
    target = state.enemies.find((e) => e.hp > 0) ?? null;
    state.targetEnemyId = target ? target.id : null;
  }
  return target;
}
