import type { Enemy, GameState } from '../types';

export const state: GameState = {
  encounter: 1,
  stage: 1,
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
    abilityMult: 1,
    abilities: [],
  },
  enemies: [],
  targetEnemyId: null,
  pendingBounties: [],
  pendingPowers: [],
};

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
