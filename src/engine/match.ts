import type { GamePhase, GameState, TurnSide } from '../types';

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

export function findLivingEnemy<T extends { id: string; hp: number }>(
  enemies: readonly T[],
  preferredId: string | null,
): T | null {
  return enemies.find(enemy => enemy.id === preferredId && enemy.hp > 0)
    ?? enemies.find(enemy => enemy.hp > 0)
    ?? null;
}

export type MatchWrite =
  | { type: 'CLEAR_DUEL_BOOSTS' }
  | { type: 'RENDER_HUD' }
  | { type: 'SET_PHASE'; phase: GamePhase }
  | { type: 'SET_TURN'; turn: TurnSide }
  | { type: 'SET_AP'; ap: number }
  | { type: 'SET_PENDING_EXTRA_TURN'; value: boolean }
  | { type: 'SET_BUSY'; isBusy: boolean }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'CLEAR_OFFERS' }
  | { type: 'RESET_ENEMY_SUPPORT' }
  | { type: 'RESET_HERO_SHIELD_AND_CHARGE' }
  | { type: 'RESET_ENCOUNTER_GOLD' }
  | { type: 'SPAWN_WAVE'; encounter: number }
  | { type: 'FOCUS_FIRST_ENEMY' }
  | { type: 'INIT_BOARD' }
  | { type: 'SAVE_RUN' }
  | { type: 'RENDER_GAME' }
  | { type: 'SET_TARGET'; enemyId: string }
  | { type: 'RENDER_ENEMIES' };

export type MatchEvent =
  | { type: 'ENTER'; encounter: number }
  | { type: 'CHECK' }
  | { type: 'TARGET'; enemyId: string };

export type MatchTransition =
  | { kind: 'ignored'; stop: boolean; writes: readonly [] }
  | { kind: 'entered'; encounter: number; writes: readonly MatchWrite[] }
  | { kind: 'checked'; stop: false; outcome: MatchOutcome; writes: readonly [] }
  | { kind: 'targeted'; enemyId: string; writes: readonly MatchWrite[] };

type MatchGameView = Pick<GameState, 'phase' | 'hero' | 'enemies'>;

export function transitionMatch(game: MatchGameView, event: MatchEvent): MatchTransition {
  switch (event.type) {
    case 'ENTER':
      return {
        kind: 'entered',
        encounter: event.encounter,
        writes: [
          { type: 'SET_PHASE', phase: 'combat' },
          { type: 'SET_TURN', turn: 'player' },
          { type: 'SET_AP', ap: 1 },
          { type: 'SET_PENDING_EXTRA_TURN', value: false },
          { type: 'SET_BUSY', isBusy: false },
          { type: 'CLEAR_SELECTION' },
          { type: 'CLEAR_OFFERS' },
          { type: 'RESET_ENEMY_SUPPORT' },
          { type: 'RESET_HERO_SHIELD_AND_CHARGE' },
          { type: 'RESET_ENCOUNTER_GOLD' },
          { type: 'SPAWN_WAVE', encounter: event.encounter },
          { type: 'FOCUS_FIRST_ENEMY' },
          { type: 'INIT_BOARD' },
        ],
      };

    case 'CHECK':
      if (game.phase !== 'combat') return { kind: 'ignored', stop: true, writes: [] };
      return {
        kind: 'checked',
        stop: false,
        outcome: evaluateMatchOutcome({ heroHp: game.hero.hp, enemies: game.enemies }),
        writes: [],
      };

    case 'TARGET': {
      if (game.phase !== 'combat') return { kind: 'ignored', stop: false, writes: [] };
      const target = game.enemies.find(enemy => enemy.id === event.enemyId && enemy.hp > 0);
      if (!target) return { kind: 'ignored', stop: false, writes: [] };
      return {
        kind: 'targeted',
        enemyId: target.id,
        writes: [
          { type: 'SET_TARGET', enemyId: target.id },
          { type: 'RENDER_ENEMIES' },
        ],
      };
    }
  }
}
