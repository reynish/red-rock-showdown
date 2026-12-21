import { GAME_LEVEL_CAP, type GameState, type PlaytestSetup } from '../types';
import {
  deriveStage,
  effectiveLevelCap,
  stageForEncounter,
  type MatchOutcome,
  type StageView,
} from './stage';

export type RestoredRun = Omit<GameState, 'bestEncounter' | 'instantMode' | 'maxLevelCap'>;
export type RunStatus = 'active' | 'victory' | 'defeat';
export type RunEndReason = 'defeat' | 'campaign_victory' | 'cap_clear';
export type ResumePoint = 'player_ready' | 'await_bounty' | 'await_power';
export type FreshRunReason = 'boot_empty' | 'new_run' | 'play_again' | 'reset';

export interface RunView {
  status: RunStatus;
  encounter: number;
  stage: number;
  bestEncounter: number;
  maxLevelCap: number | null;
  effectiveCap: number;
  stageView: StageView;
  playtest: PlaytestSetup | null;
}

export function deriveRun(
  game: Pick<GameState, 'encounter' | 'stage' | 'phase' | 'bestEncounter' | 'maxLevelCap' | 'playtest'>,
): RunView {
  const stageView = deriveStage(game);
  const status: RunStatus =
    game.phase === 'victory' ? 'victory' : game.phase === 'defeat' ? 'defeat' : 'active';
  return {
    status,
    encounter: game.encounter,
    stage: stageView.stage,
    bestEncounter: game.playtest ? game.bestEncounter : Math.max(game.bestEncounter, game.encounter),
    maxLevelCap: game.maxLevelCap,
    effectiveCap: stageView.effectiveCap,
    stageView,
    playtest: game.playtest,
  };
}

export function isRunWonAt(encounter: number, maxLevelCap: number | null): boolean {
  return encounter >= effectiveLevelCap(maxLevelCap);
}

export function classifyRunEnd(
  outcome: Exclude<MatchOutcome, 'continue'>,
  encounter: number,
): RunEndReason {
  if (outcome === 'lost') return 'defeat';
  return encounter >= GAME_LEVEL_CAP ? 'campaign_victory' : 'cap_clear';
}

export interface PreservedRunSettings {
  bestEncounter: number;
  maxLevelCap: number | null;
  instantMode: boolean;
  speedMult: 1 | 2;
}

export type FreshRunEffect =
  | { type: 'DELETE_RUN_SAVE' }
  | { type: 'CREATE_FRESH_HERO' }
  | { type: 'CLEAR_OFFERS' }
  | { type: 'ENTER_ENCOUNTER'; encounter: number };

export type ResumeEffect =
  | { type: 'ASSIGN_RESTORED'; restored: RestoredRun }
  | { type: 'SAVE_BEST'; encounter: number }
  | { type: 'RENDER_GAME' }
  | { type: 'SHOW_REWARD' };

export type RunEffect =
  | { type: 'SET_PHASE'; phase: 'victory' | 'defeat' }
  | { type: 'DELETE_RUN_SAVE' }
  | { type: 'RECORD_HIGH_SCORE'; level: number }
  | { type: 'REPORT_RUN_END' }
  | { type: 'SOUND'; sound: 'defeat' }
  | { type: 'SHOW_END_MODAL'; victory: boolean }
  | { type: 'ENTER_PLAYTEST'; setup: PlaytestSetup }
  | { type: 'RESUME_SUSPENDED_RUN' };

export type RunEvent =
  | { type: 'BOOT'; restored: RestoredRun | null }
  | { type: 'NEW_RUN' }
  | { type: 'PLAY_AGAIN' }
  | { type: 'REQUEST_RESET' }
  | { type: 'CONFIRM_RESET' }
  | { type: 'CANCEL_RESET' }
  | { type: 'PAGE_SHOW'; persisted: boolean }
  | { type: 'MATCH_ENDED'; outcome: MatchOutcome }
  | { type: 'START_PLAYTEST'; setup: PlaytestSetup }
  | { type: 'EXIT_PLAYTEST' };

export type RunIgnoreReason =
  | 'not_combat'
  | 'not_terminal'
  | 'wrong_phase'
  | 'busy'
  | 'cancelled'
  | 'not_persisted'
  | 'run_ended'
  | 'playtest_active'
  | 'not_playtest';

interface RunTransitionBase {
  view: RunView;
}

export type RunTransition =
  | (RunTransitionBase & {
      kind: 'ignored';
      reason: RunIgnoreReason;
      effects: readonly [];
    })
  | (RunTransitionBase & {
      kind: 'fresh';
      reason: FreshRunReason;
      encounter: 1;
      stage: 1;
      phase: 'combat';
      preserved: PreservedRunSettings;
      effects: readonly FreshRunEffect[];
    })
  | (RunTransitionBase & {
      kind: 'resumed';
      restored: RestoredRun;
      resumeAt: ResumePoint;
      saveBest: number | null;
      effects: readonly ResumeEffect[];
    })
  | (RunTransitionBase & {
      kind: 'confirm_reset';
      effects: readonly [{ type: 'SHOW_RESET_CONFIRM' }];
    })
  | (RunTransitionBase & {
      kind: 'announce';
      encounter: number;
      effects: readonly [{ type: 'ANNOUNCE_RESTORE'; encounter: number }];
    })
  | (RunTransitionBase & {
      kind: 'terminal';
      outcome: 'victory' | 'defeat';
      reason: RunEndReason;
      encounter: number;
      stage: number;
      campaignVictory: boolean;
      cappedClear: boolean;
      scoreLevel: number | null;
      effects: readonly RunEffect[];
    })
  | (RunTransitionBase & {
      kind: 'playtest_start';
      setup: PlaytestSetup;
      effects: readonly [{ type: 'ENTER_PLAYTEST'; setup: PlaytestSetup }];
    })
  | (RunTransitionBase & {
      kind: 'playtest_exit';
      effects: readonly [{ type: 'RESUME_SUSPENDED_RUN' }];
    });

function ignored(view: RunView, reason: RunIgnoreReason): RunTransition {
  return { kind: 'ignored', reason, view, effects: [] };
}

function freshRun(game: GameState, reason: FreshRunReason): RunTransition {
  return {
    kind: 'fresh',
    reason,
    view: deriveRun(game),
    encounter: 1,
    stage: 1,
    phase: 'combat',
    preserved: {
      bestEncounter: game.bestEncounter,
      maxLevelCap: game.maxLevelCap,
      instantMode: game.instantMode,
      speedMult: game.speedMult,
    },
    effects: [
      { type: 'DELETE_RUN_SAVE' },
      { type: 'CREATE_FRESH_HERO' },
      { type: 'CLEAR_OFFERS' },
      { type: 'ENTER_ENCOUNTER', encounter: 1 },
    ],
  };
}

export function planRunEnd(
  game: GameState,
  terminal: 'victory' | 'defeat',
): RunTransition {
  const reason = classifyRunEnd(terminal === 'victory' ? 'won' : 'lost', game.encounter);
  const scoreLevel = game.maxLevelCap === null ? game.encounter : null;
  const effects: RunEffect[] = [
    { type: 'SET_PHASE', phase: terminal },
    { type: 'DELETE_RUN_SAVE' },
  ];
  if (scoreLevel !== null) effects.push({ type: 'RECORD_HIGH_SCORE', level: scoreLevel });
  effects.push({ type: 'REPORT_RUN_END' });
  if (terminal === 'defeat') effects.push({ type: 'SOUND', sound: 'defeat' });
  effects.push({ type: 'SHOW_END_MODAL', victory: terminal === 'victory' });

  return {
    kind: 'terminal',
    view: deriveRun(game),
    outcome: terminal,
    reason,
    encounter: game.encounter,
    stage: stageForEncounter(game.encounter),
    campaignVictory: reason === 'campaign_victory',
    cappedClear: reason === 'cap_clear',
    scoreLevel,
    effects,
  };
}

export function transitionRun(game: GameState, event: RunEvent): RunTransition {
  const view = deriveRun(game);

  if (game.playtest && !['START_PLAYTEST', 'EXIT_PLAYTEST', 'BOOT', 'NEW_RUN'].includes(event.type)) {
    return ignored(view, 'playtest_active');
  }
  switch (event.type) {
    case 'BOOT': {
      if (!event.restored) return freshRun(game, 'boot_empty');
      const { restored } = event;
      const saveBest = restored.encounter > game.bestEncounter ? restored.encounter : null;
      const resumeAt: ResumePoint =
        restored.phase === 'bounty_draft' ? 'await_bounty' :
        restored.phase === 'power_draft' ? 'await_power' : 'player_ready';
      const effects: ResumeEffect[] = [{ type: 'ASSIGN_RESTORED', restored }];
      if (saveBest !== null) effects.push({ type: 'SAVE_BEST', encounter: saveBest });
      effects.push({ type: 'RENDER_GAME' });
      if (restored.phase !== 'combat') effects.push({ type: 'SHOW_REWARD' });
      return { kind: 'resumed', view, restored, resumeAt, saveBest, effects };
    }

    case 'NEW_RUN':
      return freshRun(game, 'new_run');

    case 'PLAY_AGAIN':
      if (game.phase !== 'victory' && game.phase !== 'defeat') return ignored(view, 'wrong_phase');
      return freshRun(game, 'play_again');

    case 'CONFIRM_RESET':
      if (game.phase !== 'combat') return ignored(view, 'wrong_phase');
      if (game.isBusy) return ignored(view, 'busy');
      return freshRun(game, 'reset');

    case 'REQUEST_RESET':
      if (game.phase !== 'combat') return ignored(view, 'wrong_phase');
      if (game.isBusy) return ignored(view, 'busy');
      return {
        kind: 'confirm_reset',
        view,
        effects: [{ type: 'SHOW_RESET_CONFIRM' }],
      };

    case 'CANCEL_RESET':
      return ignored(view, 'cancelled');

    case 'PAGE_SHOW':
      if (!event.persisted) return ignored(view, 'not_persisted');
      if (game.phase === 'victory' || game.phase === 'defeat') return ignored(view, 'run_ended');
      return {
        kind: 'announce',
        view,
        encounter: game.encounter,
        effects: [{ type: 'ANNOUNCE_RESTORE', encounter: game.encounter }],
      };

    case 'MATCH_ENDED':
      if (game.phase !== 'combat') return ignored(view, 'not_combat');
      if (event.outcome === 'continue') return ignored(view, 'not_terminal');
      if (event.outcome === 'lost') return planRunEnd(game, 'defeat');
      if (!isRunWonAt(game.encounter, game.maxLevelCap)) return ignored(view, 'not_terminal');
      return planRunEnd(game, 'victory');

    case 'START_PLAYTEST':
      if (!game.playtest && game.phase !== 'combat') return ignored(view, 'wrong_phase');
      if (game.phase === 'combat' && game.isBusy) return ignored(view, 'busy');
      return {
        kind: 'playtest_start',
        view,
        setup: event.setup,
        effects: [{ type: 'ENTER_PLAYTEST', setup: event.setup }],
      };

    case 'EXIT_PLAYTEST':
      if (!game.playtest) return ignored(view, 'not_playtest');
      return {
        kind: 'playtest_exit',
        view,
        effects: [{ type: 'RESUME_SUSPENDED_RUN' }],
      };
  }
}
