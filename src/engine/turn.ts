import { COLS, ROWS, type GamePhase, type TurnSide } from '../types';

export const MAX_TURN_AP = 4;

export function isValidSwapCoords(r1: number, c1: number, r2: number, c2: number): boolean {
  return Number.isInteger(r1) && Number.isInteger(c1) && Number.isInteger(r2) && Number.isInteger(c2)
    && r1 >= 0 && r1 < ROWS && r2 >= 0 && r2 < ROWS
    && c1 >= 0 && c1 < COLS && c2 >= 0 && c2 < COLS
    && Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
}

export type TurnStep =
  | 'player_ready'
  | 'swap_animating'
  | 'clearing'
  | 'casting'
  | 'handoff'
  | 'enemy_thinking'
  | 'stopped';

export interface SwapCoords {
  r1: number;
  c1: number;
  r2: number;
  c2: number;
}

export interface TurnState {
  step: TurnStep;
  side: TurnSide;
  combo: number;
  earnedExtraTurn: boolean;
  swap: SwapCoords | null;
}

export function createTurnState(side: TurnSide = 'player'): TurnState {
  return {
    step: side === 'player' ? 'player_ready' : 'enemy_thinking',
    side,
    combo: 0,
    earnedExtraTurn: false,
    swap: null,
  };
}

export type TurnEvent =
  | ({ type: 'SWAP'; phase: GamePhase; side: TurnSide; busy: boolean } & SwapCoords)
  | { type: 'VALIDATED'; valid: boolean }
  | { type: 'CLEAR'; hasExtraTurn: boolean }
  | { type: 'EMPTY' }
  | { type: 'NEW_MATCHES' }
  | { type: 'SETTLED'; side: TurnSide; ap: number; pendingExtraTurn: boolean }
  | { type: 'MOVES_CHECKED'; hasMoves: boolean }
  | ({ type: 'MOVE' } & SwapCoords)
  | { type: 'STOP' };

export type TurnWrite =
  | { type: 'busy'; value: boolean }
  | { type: 'clearSelection' }
  | { type: 'turn'; value: TurnSide }
  | { type: 'ap'; value: number }
  | { type: 'pendingExtraTurn'; value: boolean }
  | { type: 'tickRegen'; side: TurnSide }
  | { type: 'tickWeak'; side: TurnSide };

export type TurnEffect =
  | ({ type: 'swap' | 'invalidSwap' | 'reverseSwap' } & SwapCoords)
  | { type: 'extraTurn' }
  | { type: 'switchTurn' }
  | { type: 'reshuffle' }
  | { type: 'enemyTurn' }
  | { type: 'retryEnemyBoard' }
  | { type: 'save' };

export type TurnOperation =
  | ({ kind: 'write' } & TurnWrite)
  | ({ kind: 'effect' } & TurnEffect);

export interface TurnTransition {
  accepted: boolean;
  next: TurnState;
  operations: TurnOperation[];
}

function ignored(current: TurnState): TurnTransition {
  return { accepted: false, next: current, operations: [] };
}

function write(operation: TurnWrite): TurnOperation {
  return { kind: 'write', ...operation };
}

function effect(operation: TurnEffect): TurnOperation {
  return { kind: 'effect', ...operation };
}

function beginClearing(side: TurnSide): TurnState {
  return { step: 'clearing', side, combo: 0, earnedExtraTurn: false, swap: null };
}

export function transitionTurn(current: TurnState, event: TurnEvent): TurnTransition {
  if (event.type === 'STOP') {
    if (current.step === 'player_ready' || current.step === 'stopped') return ignored(current);
    return {
      accepted: true,
      next: { ...current, step: 'stopped', swap: null },
      operations: [],
    };
  }

  switch (event.type) {
    case 'SWAP': {
      if (
        current.step !== 'player_ready' ||
        event.phase !== 'combat' ||
        event.side !== 'player' ||
        event.busy ||
        !isValidSwapCoords(event.r1, event.c1, event.r2, event.c2)
      ) {
        return ignored(current);
      }
      const swap = { r1: event.r1, c1: event.c1, r2: event.r2, c2: event.c2 };
      return {
        accepted: true,
        next: { step: 'swap_animating', side: 'player', combo: 0, earnedExtraTurn: false, swap },
        operations: [
          write({ type: 'busy', value: true }),
          write({ type: 'clearSelection' }),
          effect({ type: 'swap', ...swap }),
        ],
      };
    }

    case 'VALIDATED': {
      if (current.step !== 'swap_animating' || !current.swap) return ignored(current);
      if (!event.valid) {
        return {
          accepted: true,
          next: createTurnState('player'),
          operations: [
            effect({ type: 'invalidSwap', ...current.swap }),
            effect({ type: 'reverseSwap', ...current.swap }),
            write({ type: 'busy', value: false }),
          ],
        };
      }
      return {
        accepted: true,
        next: beginClearing('player'),
        operations: [],
      };
    }

    case 'CLEAR': {
      if (current.step !== 'clearing') return ignored(current);
      return {
        accepted: true,
        next: {
          ...current,
          combo: current.combo + 1,
          earnedExtraTurn: current.earnedExtraTurn || event.hasExtraTurn,
        },
        operations: [],
      };
    }

    case 'EMPTY': {
      if (current.step !== 'clearing') return ignored(current);
      return {
        accepted: true,
        next: {
          step: 'casting',
          side: current.side,
          combo: 0,
          earnedExtraTurn: current.earnedExtraTurn,
          swap: null,
        },
        operations: [],
      };
    }

    case 'NEW_MATCHES': {
      if (current.step !== 'casting') return ignored(current);
      return {
        accepted: true,
        next: beginClearing(current.side),
        operations: [],
      };
    }

    case 'SETTLED': {
      if (current.step !== 'casting') return ignored(current);
      if (current.earnedExtraTurn || event.pendingExtraTurn) {
        return {
          accepted: true,
          next: { step: 'handoff', side: event.side, combo: 0, earnedExtraTurn: false, swap: null },
          operations: [
            write({ type: 'tickWeak', side: event.side }),
            write({ type: 'pendingExtraTurn', value: false }),
            // Written even at MAX_TURN_AP so turn/AP observers see each extra move.
            write({ type: 'ap', value: Math.min(MAX_TURN_AP, event.ap + 1) }),
            write({ type: 'tickRegen', side: event.side }),
            effect({ type: 'extraTurn' }),
          ],
        };
      }
      const side: TurnSide = event.side === 'player' ? 'enemy' : 'player';
      return {
        accepted: true,
        next: { step: 'handoff', side, combo: 0, earnedExtraTurn: false, swap: null },
        operations: [
          write({ type: 'tickWeak', side: event.side }),
          write({ type: 'turn', value: side }),
          write({ type: 'tickRegen', side }),
          write({ type: 'ap', value: 1 }),
          effect({ type: 'switchTurn' }),
        ],
      };
    }

    case 'MOVES_CHECKED': {
      if (current.step === 'handoff') {
        if (!event.hasMoves) {
          return {
            accepted: true,
            next: current,
            operations: [effect({ type: 'reshuffle' })],
          };
        }
        if (current.side === 'enemy') {
          return {
            accepted: true,
            next: { ...current, step: 'enemy_thinking' },
            operations: [effect({ type: 'enemyTurn' })],
          };
        }
        return {
          accepted: true,
          next: { ...current, step: 'player_ready' },
          operations: [
            write({ type: 'busy', value: false }),
            effect({ type: 'save' }),
          ],
        };
      }
      if (current.step === 'enemy_thinking') {
        if (!event.hasMoves) {
          return {
            accepted: true,
            next: current,
            operations: [
              effect({ type: 'retryEnemyBoard' }),
              effect({ type: 'enemyTurn' }),
            ],
          };
        }
        return { accepted: true, next: current, operations: [] };
      }
      return ignored(current);
    }

    case 'MOVE': {
      if (current.step !== 'enemy_thinking' || !isValidSwapCoords(event.r1, event.c1, event.r2, event.c2)) {
        return ignored(current);
      }
      const swap = { r1: event.r1, c1: event.c1, r2: event.r2, c2: event.c2 };
      return {
        accepted: true,
        next: beginClearing('enemy'),
        operations: [effect({ type: 'swap', ...swap })],
      };
    }
  }
}
