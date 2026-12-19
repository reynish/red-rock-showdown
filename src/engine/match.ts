import { POWER_UNLOCK_INTERVAL, type GamePhase, type TurnSide } from '../types';

export type MatchOutcome = 'continue' | 'won' | 'lost';

export interface MatchCombatFacts {
  heroHp: number;
  enemies: readonly { hp: number }[];
}

export function evaluateMatchOutcome(facts: MatchCombatFacts): MatchOutcome {
  if (facts.heroHp <= 0) return 'lost';
  if (facts.enemies.every(enemy => enemy.hp <= 0)) return 'won';
  return 'continue';
}

export function isStageFinalLevel(encounter: number): boolean {
  return encounter % POWER_UNLOCK_INTERVAL === 0;
}

export function stageForEncounter(encounter: number): number {
  return Math.ceil(encounter / POWER_UNLOCK_INTERVAL);
}

export function findLivingEnemy<T extends { id: string; hp: number }>(
  enemies: readonly T[],
  preferredId: string | null,
): T | null {
  return enemies.find(enemy => enemy.id === preferredId && enemy.hp > 0)
    ?? enemies.find(enemy => enemy.hp > 0)
    ?? null;
}

export type MatchStatus = 'inactive' | 'fighting' | 'won' | 'lost';

export interface MatchState {
  status: MatchStatus;
  encounter: number;
  stage: number;
}

export function createMatchState(encounter = 1): MatchState {
  return { status: 'inactive', encounter, stage: stageForEncounter(encounter) };
}

export type MatchEvent =
  | { type: 'ENTER'; encounter: number; currentStage: number; bestEncounter: number }
  | { type: 'CHECK'; phase: GamePhase; heroHp: number; enemies: readonly { hp: number }[]; bestEncounter: number }
  | { type: 'TARGET'; phase: GamePhase; enemyId: string; enemies: readonly { id: string; hp: number }[] };

export type MatchWrite =
  | { type: 'encounter'; value: number }
  | { type: 'stage'; value: number }
  | { type: 'phase'; value: GamePhase }
  | { type: 'turn'; value: TurnSide }
  | { type: 'ap'; value: number }
  | { type: 'pendingExtraTurn'; value: boolean }
  | { type: 'busy'; value: boolean }
  | { type: 'clearSelection' }
  | { type: 'targetEnemyId'; value: string | null };

export type MatchEffect =
  | { type: 'clearDuelBoosts' }
  | { type: 'recordBest'; encounter: number }
  | { type: 'resetHeroPowerBonuses' }
  | { type: 'resetEnemyPowerBonuses' }
  | { type: 'resetHeroShieldAndCharge' }
  | { type: 'clearPendingChoices' }
  | { type: 'spawnEncounter'; encounter: number }
  | { type: 'focusFirstEnemy' }
  | { type: 'initBoard' }
  | { type: 'save' }
  | { type: 'render' }
  | { type: 'renderHud' }
  | { type: 'renderEnemies' };

export type MatchOperation =
  | ({ kind: 'write' } & MatchWrite)
  | ({ kind: 'effect' } & MatchEffect);

export interface MatchTransition {
  accepted: boolean;
  stop: boolean;
  outcome: MatchOutcome | null;
  stageCleared: boolean;
  next: MatchState;
  operations: MatchOperation[];
}

function ignored(current: MatchState, stop = false): MatchTransition {
  return { accepted: false, stop, outcome: null, stageCleared: false, next: current, operations: [] };
}

function write(operation: MatchWrite): MatchOperation {
  return { kind: 'write', ...operation };
}

function effect(operation: MatchEffect): MatchOperation {
  return { kind: 'effect', ...operation };
}

export function transitionMatch(current: MatchState, event: MatchEvent): MatchTransition {
  switch (event.type) {
    case 'ENTER': {
      const stage = stageForEncounter(event.encounter);
      const operations: MatchOperation[] = [
        effect({ type: 'clearDuelBoosts' }),
        write({ type: 'encounter', value: event.encounter }),
      ];
      if (event.encounter > event.bestEncounter) {
        operations.push(effect({ type: 'recordBest', encounter: event.encounter }));
      }
      if (stage !== event.currentStage) {
        operations.push(
          effect({ type: 'resetHeroPowerBonuses' }),
          write({ type: 'stage', value: stage }),
        );
      }
      operations.push(
        write({ type: 'phase', value: 'combat' }),
        write({ type: 'turn', value: 'player' }),
        write({ type: 'ap', value: 1 }),
        write({ type: 'pendingExtraTurn', value: false }),
        write({ type: 'busy', value: false }),
        write({ type: 'clearSelection' }),
        effect({ type: 'clearPendingChoices' }),
        effect({ type: 'resetEnemyPowerBonuses' }),
        effect({ type: 'resetHeroShieldAndCharge' }),
        effect({ type: 'spawnEncounter', encounter: event.encounter }),
        effect({ type: 'focusFirstEnemy' }),
        effect({ type: 'initBoard' }),
        effect({ type: 'save' }),
        effect({ type: 'render' }),
      );
      return {
        accepted: true,
        stop: false,
        outcome: null,
        stageCleared: false,
        next: { status: 'fighting', encounter: event.encounter, stage },
        operations,
      };
    }

    case 'CHECK': {
      if (event.phase !== 'combat' || current.status !== 'fighting') {
        return ignored(current, true);
      }
      const outcome = evaluateMatchOutcome(event);
      if (outcome === 'continue') {
        return { accepted: true, stop: false, outcome, stageCleared: false, next: current, operations: [] };
      }
      if (outcome === 'lost') {
        return {
          accepted: true,
          stop: true,
          outcome,
          stageCleared: false,
          next: { ...current, status: 'lost' },
          operations: [
            effect({ type: 'clearDuelBoosts' }),
            effect({ type: 'renderHud' }),
            write({ type: 'busy', value: true }),
          ],
        };
      }
      const stageCleared = isStageFinalLevel(current.encounter);
      const operations: MatchOperation[] = [write({ type: 'busy', value: true })];
      if (stageCleared) operations.push(effect({ type: 'resetHeroPowerBonuses' }));
      operations.push(
        effect({ type: 'clearDuelBoosts' }),
        effect({ type: 'renderHud' }),
        effect({ type: 'recordBest', encounter: current.encounter }),
      );
      return {
        accepted: true,
        stop: true,
        outcome,
        stageCleared,
        next: { ...current, status: 'won' },
        operations,
      };
    }

    case 'TARGET': {
      if (event.phase !== 'combat' || current.status !== 'fighting') return ignored(current);
      const target = event.enemies.find(enemy => enemy.id === event.enemyId && enemy.hp > 0);
      if (!target) return ignored(current);
      return {
        accepted: true,
        stop: false,
        outcome: null,
        stageCleared: false,
        next: current,
        operations: [
          write({ type: 'targetEnemyId', value: target.id }),
          effect({ type: 'renderEnemies' }),
        ],
      };
    }
  }
}
