import { SoundFX } from '../audio/sound-fx';
import {
  createStarterAbilities,
  legalPowerSlots,
  rollPowerDraftChoices,
} from '../data/abilities';
import { buildPlaytestLoadout, PLAYTEST_WAVES } from '../data/playtest-builds';
import { rollBountyChoices } from '../data/bounties';
import { getEncounterWave, makeEnemy } from '../data/enemies';
import type { Enemy, HeroAbility, PlaytestSetup, TileType } from '../types';
import { reportRunEnd } from '../ui/analytics';
import { playMatch } from '../ui/match';
import { renderBoard, renderSwap } from '../ui/board-view';
import { showCallout } from '../ui/fx';
import {
  renderAbilityTray,
  renderEnemies,
  renderGoldWallet,
  renderHeroHUD,
  renderTopHUD,
  updateTurnBadges,
} from '../ui/hud';
import {
  hideModal,
  showBountyModal,
  showEndModal,
  showPlaytestChooser,
  showPlaytestEndModal,
  showPowerDraftModal,
} from '../ui/modals';
import {
  awardGoldForPlayerTiles,
  calculateSkullHit,
  dealDamageToEnemy,
  dealDamageToHero,
  tickRegen,
} from './actions';
import { decodeCheckpoint, encodeCheckpoint } from './checkpoint';
import { emitCombatEffect } from './effects';
import { findLivingEnemy, transitionMatch, type MatchWrite } from './match';
import { installSeededRandom } from './random';
import { recordHighScore } from './scores';
import { GAME_VERSION } from '../version';
import { readSave, writeSave } from './storage';
import { pickBestEnemyMove } from './ai';
import {
  applyGravityAndRefill,
  findAllValidMoves,
  findMatches,
  initBoard,
  swapCells,
} from './board';
import {
  computeBountyHeal,
  computeFractionHeal,
  stageForEncounter,
  transitionStage,
  type StageWrite,
} from './stage';
import {
  transitionRun,
  type FreshRunEffect,
  type ResumeEffect,
  type RunEffect,
} from './run';
import {
  createTurnState,
  transitionTurn,
  type TurnOperation,
  type TurnState,
} from './turn';
import {
  chargeMatchedCards,
  clearDuelEffects,
  clearShieldWithEvent,
  createHero,
  currentResolutionEpoch,
  getTargetEnemy,
  invalidateResolution,
  saveBestEncounter,
  state,
  wait,
} from './state';

export { chargeMatchedCards } from './state';

const LEGACY_RUN_KEY = 'deadeye_current_run';
export const RUN_KEY = LEGACY_RUN_KEY + ':' + GAME_VERSION;

let activeTurn: TurnState = createTurnState('player');

function resetTurnAuthority(): void {
  activeTurn = createTurnState('player');
  invalidateResolution();
}

function saveRun(): void {
  // Playtest encounters are never persisted: reload resumes the untouched run.
  if (typeof window === 'undefined' || state.playtest) return;
  writeSave(RUN_KEY, encodeCheckpoint(state));
}

function showReward(): void {
  if (state.phase === 'power_draft') showPowerDraftModal(state.pendingPowers, choosePower, rerollPowerDraft);
  if (state.phase === 'bounty_draft') showBountyModal(state.pendingBounties, chooseBounty);
}

function renderGame(): void {
  renderTopHUD();
  updateTurnBadges();
  renderHeroHUD();
  renderAbilityTray();
  renderEnemies();
  renderBoard();
}

function applyMatchWrite(write: MatchWrite): void {
  switch (write.type) {
    case 'CLEAR_DUEL_EFFECTS':
      clearDuelEffects();
      break;
    case 'RENDER_HUD':
      renderHeroHUD();
      renderAbilityTray();
      renderEnemies();
      break;
    case 'SET_PHASE':
      state.phase = write.phase;
      break;
    case 'SET_TURN':
      state.turn = write.turn;
      break;
    case 'SET_AP':
      state.ap = write.ap;
      break;
    case 'SET_PENDING_EXTRA_TURN':
      state.pendingExtraTurn = write.value;
      break;
    case 'SET_BUSY':
      state.isBusy = write.isBusy;
      break;
    case 'CLEAR_SELECTION':
      state.selected = null;
      break;
    case 'CLEAR_OFFERS':
      state.pendingBounties = [];
      state.pendingPowers = [];
      state.powerDraftRerolls = 0;
      break;
    case 'RESET_HERO_SHIELD_AND_CHARGE':
      clearShieldWithEvent(state.hero, 'hero', 'player');
      state.hero.abilities.forEach(ability => {
        ability.current = 0;
      });
      break;
    case 'RESET_ENCOUNTER_GOLD':
      state.goldEarnedThisEncounter = 0;
      renderGoldWallet();
      break;
    case 'SPAWN_WAVE':
      state.enemies = getEncounterWave(write.encounter).map(key => makeEnemy(key, write.encounter));
      break;
    case 'FOCUS_FIRST_ENEMY':
      state.targetEnemyId = findLivingEnemy(state.enemies, null)?.id ?? null;
      break;
    case 'INIT_BOARD':
      initBoard();
      break;
    case 'SAVE_RUN':
      saveRun();
      break;
    case 'RENDER_GAME':
      renderGame();
      break;
    case 'SET_TARGET':
      state.targetEnemyId = write.enemyId;
      break;
    case 'RENDER_ENEMIES':
      renderEnemies();
      break;
  }
}

function applyStageWrites(writes: readonly StageWrite[]): void {
  for (const write of writes) {
    switch (write.type) {
      case 'SAVE_BEST':
        saveBestEncounter(write.encounter);
        break;
      case 'ROLL_OFFERS':
        if (write.draft === 'power') {
          state.powerDraftRerolls = 0;
          state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
        } else {
          state.pendingBounties = rollBountyChoices(3);
        }
        break;
      case 'SPEND_GOLD':
        state.gold -= write.amount;
        renderGoldWallet();
        break;
      case 'SET_POWER_REROLLS':
        state.powerDraftRerolls = write.count;
        break;
      case 'SET_POWER_OFFERS':
        state.pendingPowers = write.offers;
        break;
      case 'APPLY_BOUNTY':
        write.bounty.apply();
        break;
      case 'HEAL_FROM_BOUNTY':
        state.hero.hp = computeBountyHeal(state.hero);
        break;
      case 'HEAL_FRACTION':
        state.hero.hp = computeFractionHeal(state.hero, write.fraction);
        break;
      case 'EQUIP_POWER':
        state.hero.abilities[write.slot] = write.card;
        break;
      case 'ADD_ATK':
        state.hero.atk += write.amount;
        break;
      case 'INCREMENT_LV':
        state.hero.lv++;
        break;
      case 'SET_ENCOUNTER':
        state.encounter = write.encounter;
        state.stage = write.stage;
        break;
      case 'HIDE_MODAL':
        hideModal();
        break;
      case 'SHOW_REWARD':
        showReward();
        break;
      case 'SOUND':
        if (write.sound === 'victory') SoundFX.victory();
        else if (write.sound === 'defeat') SoundFX.defeat();
        else if (write.sound === 'heal') SoundFX.heal();
        else SoundFX.extraTurn();
        break;
      default:
        applyMatchWrite(write);
        break;
    }
  }
}

function applyRunEffects(effects: readonly (RunEffect | ResumeEffect | FreshRunEffect)[]): void {
  for (const effect of effects) {
    switch (effect.type) {
      case 'SET_PHASE':
        state.phase = effect.phase;
        break;
      case 'DELETE_RUN_SAVE':
        writeSave(RUN_KEY, null);
        break;
      case 'RECORD_HIGH_SCORE':
        recordHighScore(effect.level);
        break;
      case 'REPORT_RUN_END':
        reportRunEnd(state);
        break;
      case 'SOUND':
        SoundFX.defeat();
        break;
      case 'SHOW_END_MODAL':
        showEndModal(effect.victory, playAgain);
        break;
      case 'ASSIGN_RESTORED':
        Object.assign(state, effect.restored);
        break;
      case 'SAVE_BEST':
        saveBestEncounter(effect.encounter);
        break;
      case 'RENDER_GAME':
        renderGame();
        break;
      case 'SHOW_REWARD':
        showReward();
        break;
      case 'CREATE_FRESH_HERO':
        state.hero = createHero(createStarterAbilities());
        state.gold = 0;
        state.goldEarnedThisEncounter = 0;
        state.powerDraftRerolls = 0;
        state.playtest = null;
        renderGoldWallet();
        break;
      case 'ENTER_PLAYTEST':
        startPlaytestEncounter(effect.setup);
        break;
      case 'RESUME_SUSPENDED_RUN':
        resetTurnAuthority();
        leavePreset();
        renderGame();
        break;
      case 'CLEAR_OFFERS':
        state.pendingBounties = [];
        state.pendingPowers = [];
        state.powerDraftRerolls = 0;
        break;
      case 'ENTER_ENCOUNTER':
        startEncounter(effect.encounter);
        break;
    }
  }
}

export function bootGame(): boolean {
  leavePreset();
  // An old tab can still write or delete the shared key during an upgrade.
  // Read it first so a concurrent migration cannot leave us seeing neither key.
  const legacy = readSave(LEGACY_RUN_KEY);
  const current = readSave(RUN_KEY);
  const raw = current ?? legacy;
  const restored = raw ? decodeCheckpoint(raw) : null;
  if (restored && current === null && legacy) {
    writeSave(RUN_KEY, legacy);
    if (readSave(RUN_KEY) === legacy && readSave(LEGACY_RUN_KEY) === legacy) {
      writeSave(LEGACY_RUN_KEY, null);
    }
  }
  const speed = readSave('deadeye_speed');
  if (speed === '1' || speed === '2') {
    state.speedMult = speed === '2' ? 2 : 1;
    if (restored) restored.speedMult = state.speedMult;
  } else if (current === null && legacy) {
    // Previous releases stored the speed preference only in the checkpoint.
    try {
      if (JSON.parse(legacy)?.speedMult === 2) {
        state.speedMult = 2;
        writeSave('deadeye_speed', '2');
      }
    } catch { /* Ignore malformed legacy storage. */ }
  }
  const step = transitionRun(state, { type: 'BOOT', restored });
  if (step.kind !== 'resumed' && step.kind !== 'fresh') return false;
  resetTurnAuthority();
  applyRunEffects(step.effects);
  return step.kind === 'resumed';
}

export function restoreGame(): boolean {
  return bootGame();
}

function checkEncounterEnd(): boolean {
  const matchStep = transitionMatch(state, { type: 'CHECK' });
  if (matchStep.kind === 'ignored') return matchStep.stop;
  if (matchStep.kind !== 'checked' || matchStep.outcome === 'continue') return false;

  // Opt-in playtest encounters settle locally: no stage advance, no drafts,
  // no BEST/high-score writes, no analytics, no checkpoint.
  if (state.playtest) {
    clearDuelEffects();
    state.phase = matchStep.outcome === 'won' ? 'victory' : 'defeat';
    state.isBusy = true;
    if (matchStep.outcome === 'won') SoundFX.victory();
    else SoundFX.defeat();
    renderHeroHUD();
    renderEnemies();
    showPlaytestEndModal(matchStep.outcome === 'won', {
      onRerunSameSeed: () => rerunPlaytest(),
      onRerunNewSeed: () => rerunPlaytest((state.playtest?.seed ?? 0) + 1),
      onChangeBuild: () => showPlaytestChooser(startPlaytest, exitPlaytest),
      onExit: () => exitPlaytest(),
    });
    return true;
  }

  const stageStep = transitionStage(state, { type: 'CHECK', outcome: matchStep.outcome });
  if (stageStep.kind === 'ignored') return stageStep.stop;
  if (stageStep.kind !== 'settled') return false;
  applyStageWrites(stageStep.writes);

  if (stageStep.terminal) {
    const runStep = transitionRun(state, { type: 'MATCH_ENDED', outcome: matchStep.outcome });
    if (runStep.kind === 'terminal') applyRunEffects(runStep.effects);
  }
  return true;
}

function activeCards(): { card: HeroAbility; caster?: Enemy }[] {
  if (state.turn === 'player') {
    return state.hero.abilities.map(card => ({ card }));
  }
  return state.enemies.filter(enemy => enemy.hp > 0)
    .flatMap(caster => caster.abilities.map(card => ({ card, caster })));
}

export async function fireReadyAbilities(epoch = currentResolutionEpoch()): Promise<void> {
  // Each card fires once per pass; newly charged cards fire in the next pass,
  // which also bounds Red self-charge from captured dynamite to one cast per pass.
  let pending = activeCards();
  while (pending.length && epoch === currentResolutionEpoch()) {
    const ready = pending.filter(({ card }) => card.current >= card.max);
    if (!ready.length) break;
    pending = pending.filter(({ card }) => card.current < card.max);
    const wave = ready.map(({ card, caster }) => {
      const overflowWasted = Math.max(0, card.current - (2 * card.max - 1));
      card.current = Math.min(card.max - 1, card.current - card.max);
      const details = {
        side: caster ? 'enemy' : 'player',
        casterId: caster ? caster.id : 'hero',
        cardId: card.id,
        color: card.color,
        tier: card.tier,
        cost: card.max,
        overflowWasted,
        encounter: state.encounter,
      } as const;
      emitCombatEffect({ type: 'ready', ...details });
      return { card, caster, details };
    });
    if (state.turn === 'player') {
      renderHeroHUD();
      renderAbilityTray();
    } else {
      renderEnemies();
    }
    for (const { card, caster, details } of wave) {
      emitCombatEffect({ type: 'cast', ...details });
      await card.execute({ caster });
      if (epoch !== currentResolutionEpoch()) return;
      await wait(220);
      if (epoch !== currentResolutionEpoch() || checkEncounterEnd()) return;
    }
  }
}

function tickWeak(side: 'player' | 'enemy'): void {
  const actors = side === 'player'
    ? [{ actor: state.hero, casterId: 'hero' }]
    : state.enemies.filter(enemy => enemy.hp > 0).map(enemy => ({ actor: enemy, casterId: enemy.id }));
  for (const { actor, casterId } of actors) {
    if (actor.status.weakTurns <= 0) continue;
    actor.status.weakTurns -= 1;
    if (actor.status.weakTurns === 0) {
      emitCombatEffect({ type: 'statusExpired', side, casterId, cardId: actor.status.weakSource, status: 'weak' });
      actor.status.weakFraction = 0;
      actor.status.weakSource = null;
    }
    // The following Regeneration step always repaints enemies, but only repaints a healing hero.
    if (actor === state.hero) renderHeroHUD();
  }
}

async function applyTurnOperations(
  operations: readonly TurnOperation[],
  epoch: number,
): Promise<boolean> {
  for (const op of operations) {
    if (epoch !== currentResolutionEpoch()) return false;
    if (op.kind === 'write') {
      switch (op.type) {
        case 'busy':
          state.isBusy = op.value;
          break;
        case 'clearSelection':
          state.selected = null;
          break;
        case 'turn':
          state.turn = op.value;
          break;
        case 'tickRegen':
          tickRegen(op.side);
          break;
        case 'ap':
          state.ap = op.value;
          break;
        case 'pendingExtraTurn':
          state.pendingExtraTurn = op.value;
          break;
        case 'tickWeak':
          tickWeak(op.side);
          break;
      }
      continue;
    }

    switch (op.type) {
      case 'swap':
        SoundFX.swap();
        swapCells(state.board, op.r1, op.c1, op.r2, op.c2);
        renderSwap(op.r1, op.c1, op.r2, op.c2);
        await wait(160);
        break;
      case 'invalidSwap':
        SoundFX.invalid();
        if (typeof document !== 'undefined') {
          document.getElementById(`tile-${op.r1}-${op.c1}`)?.classList.add('tile-invalid');
          document.getElementById(`tile-${op.r2}-${op.c2}`)?.classList.add('tile-invalid');
        }
        await wait(160);
        break;
      case 'reverseSwap':
        swapCells(state.board, op.r1, op.c1, op.r2, op.c2);
        renderSwap(op.r1, op.c1, op.r2, op.c2);
        await wait(160);
        break;
      case 'extraTurn':
        SoundFX.extraTurn();
        showCallout('+1 EXTRA TURN!', 'text-amber-300');
        updateTurnBadges();
        await wait(550);
        break;
      case 'switchTurn':
        updateTurnBadges();
        break;
      case 'reshuffle':
        showCallout('RESHUFFLING!', 'text-sky-300');
        await wait(550);
        if (epoch !== currentResolutionEpoch()) return false;
        initBoard();
        renderBoard();
        break;
      case 'retryEnemyBoard':
        initBoard();
        renderBoard();
        break;
      case 'enemyTurn':
        break;
      case 'save':
        saveRun();
        break;
    }
    if (epoch !== currentResolutionEpoch()) return false;
  }
  return true;
}

async function runTurnChain(epoch: number): Promise<void> {
  while (
    epoch === currentResolutionEpoch() &&
    activeTurn.step !== 'player_ready' &&
    activeTurn.step !== 'stopped'
  ) {
    if (activeTurn.step === 'clearing') {
      const res = findMatches(state.board);
      if (res.matchedList.length === 0) {
        activeTurn = transitionTurn(activeTurn, { type: 'EMPTY' }).next;
        continue;
      }

      activeTurn = transitionTurn(activeTurn, { type: 'CLEAR', hasExtraTurn: res.hasExtraTurn }).next;
      const matchMs = playMatch(res, activeTurn.combo);
      const counts: Partial<Record<TileType, number>> = {};
      res.matchedList.forEach(({ type }) => {
        counts[type] = (counts[type] ?? 0) + 1;
      });

      await wait(matchMs);
      if (epoch !== currentResolutionEpoch()) return;

      if (state.turn === 'player' && counts.gold) {
        const { gained, capped } = awardGoldForPlayerTiles(counts.gold);
        emitCombatEffect({ type: 'gold', side: 'player', tilesCleared: counts.gold, goldGained: gained, capped });
      }

      if (counts.skull) {
        SoundFX.gunshot();
        if (state.turn === 'player') {
          dealDamageToEnemy(getTargetEnemy(), calculateSkullHit(state.hero.atk, counts.skull, activeTurn.combo), {
            origin: 'skull',
            caster: state.hero,
            combo: activeTurn.combo,
          });
        } else {
          const living = state.enemies.filter(enemy => enemy.hp > 0);
          const avgAtk = living.reduce((sum, enemy) => sum + enemy.atk, 0) / Math.max(1, living.length);
          dealDamageToHero(calculateSkullHit(avgAtk, counts.skull, activeTurn.combo), {
            origin: 'skull',
            caster: living[0],
            combo: activeTurn.combo,
          });
        }
      }

      chargeMatchedCards(counts);
      renderAbilityTray();
      renderEnemies();

      res.matchedList.forEach(({ r, c }) => {
        state.board[r][c] = null;
      });
      const spawned = applyGravityAndRefill();
      renderBoard(spawned);
      await wait(240);
      if (epoch !== currentResolutionEpoch()) return;

      if (checkEncounterEnd()) {
        activeTurn = transitionTurn(activeTurn, { type: 'STOP' }).next;
      }
    } else if (activeTurn.step === 'casting') {
      await fireReadyAbilities(epoch);
      if (epoch !== currentResolutionEpoch()) return;
      if (checkEncounterEnd()) {
        activeTurn = transitionTurn(activeTurn, { type: 'STOP' }).next;
      } else if (findMatches(state.board).matchedList.length > 0) {
        activeTurn = transitionTurn(activeTurn, { type: 'NEW_MATCHES' }).next;
      } else {
        const settled = transitionTurn(activeTurn, {
          type: 'SETTLED',
          side: state.turn,
          ap: state.ap,
          pendingExtraTurn: state.pendingExtraTurn,
        });
        activeTurn = settled.next;
        if (!await applyTurnOperations(settled.operations, epoch)) return;
      }
    } else if (activeTurn.step === 'handoff') {
      const decision = transitionTurn(activeTurn, {
        type: 'MOVES_CHECKED',
        hasMoves: findAllValidMoves().length > 0,
      });
      activeTurn = decision.next;
      if (!await applyTurnOperations(decision.operations, epoch)) return;
    } else if (activeTurn.step === 'enemy_thinking') {
      await wait(380);
      if (epoch !== currentResolutionEpoch()) return;
      const moves = findAllValidMoves();
      if (moves.length === 0) {
        const retry = transitionTurn(activeTurn, { type: 'MOVES_CHECKED', hasMoves: false });
        activeTurn = retry.next;
        if (!await applyTurnOperations(retry.operations, epoch)) return;
        continue;
      }

      activeTurn = transitionTurn(activeTurn, { type: 'MOVES_CHECKED', hasMoves: true }).next;
      const best = pickBestEnemyMove(moves);

      if (typeof document !== 'undefined') {
        document.getElementById(`tile-${best.r1}-${best.c1}`)?.classList.add('tile-ai-hint');
        document.getElementById(`tile-${best.r2}-${best.c2}`)?.classList.add('tile-ai-hint');
      }
      await wait(520);
      if (epoch !== currentResolutionEpoch()) return;

      const moved = transitionTurn(activeTurn, {
        type: 'MOVE',
        r1: best.r1,
        c1: best.c1,
        r2: best.r2,
        c2: best.c2,
      });
      activeTurn = moved.next;
      if (!await applyTurnOperations(moved.operations, epoch)) return;
    }
  }
}

export async function attemptSwap(
  r1: number,
  c1: number,
  r2: number,
  c2: number,
): Promise<void> {
  const admitted = transitionTurn(activeTurn, {
    type: 'SWAP',
    phase: state.phase,
    side: state.turn,
    busy: state.isBusy,
    r1,
    c1,
    r2,
    c2,
  });
  if (!admitted.accepted) return;
  const epoch = currentResolutionEpoch();
  activeTurn = admitted.next;
  if (!await applyTurnOperations(admitted.operations, epoch)) return;

  const validated = transitionTurn(activeTurn, {
    type: 'VALIDATED',
    valid: findMatches(state.board).matchedList.length > 0,
  });
  activeTurn = validated.next;
  if (validated.next.step !== 'clearing') {
    await applyTurnOperations(validated.operations, epoch);
    return;
  }

  await runTurnChain(epoch);
}

export function selectTargetEnemy(id: string): boolean {
  const step = transitionMatch(state, { type: 'TARGET', enemyId: id });
  if (step.kind !== 'targeted') return false;
  for (const write of step.writes) applyMatchWrite(write);
  SoundFX.select();
  return true;
}

export function choosePower(
  choiceIndex: number,
  replaceSlotIndex?: number,
): void {
  const step = transitionStage(state, {
    type: 'PICK_POWER',
    choiceIndex,
    replaceSlotIndex,
    legalPowerSlots: (cards, card) => legalPowerSlots(cards, card.color),
  });
  if (step.kind === 'advanced') {
    resetTurnAuthority();
    applyStageWrites(step.writes);
  }
}

export function rerollPowerDraft(): boolean {
  const step = transitionStage(state, {
    type: 'REROLL_POWER',
    rollOffers: (owned, excludeIds) => rollPowerDraftChoices(owned, { excludeIds }),
  });
  if (step.kind !== 'rerolled') return false;
  emitCombatEffect({
    type: 'reroll',
    encounter: state.encounter,
    price: step.price,
    rerollIndex: step.rerollIndex,
    previousIds: step.previousIds,
    offerIds: step.offerIds,
  });
  applyStageWrites(step.writes);
  return true;
}

export function chooseBounty(index: number): void {
  const step = transitionStage(state, { type: 'PICK_BOUNTY', index });
  if (step.kind === 'advanced') {
    resetTurnAuthority();
    applyStageWrites(step.writes);
  }
}

export function startEncounter(num: number): void {
  const step = transitionStage(state, { type: 'ENTER', encounter: num });
  if (step.kind === 'entered') {
    resetTurnAuthority();
    applyStageWrites(step.writes);
  }
}

// Opt-in experimental playtest (#30). Seeded, fixed-stats single encounters that
// never touch the run save, BEST/high scores or analytics.
// Each preset replaces every mutable collection, so the normal game can be
// resumed by reference even when browser storage is unavailable.
let suspendedRun: typeof state | undefined;
let restoreRandom: (() => void) | undefined;

function leavePreset(): void {
  restoreRandom?.();
  restoreRandom = undefined;
  if (suspendedRun) Object.assign(state, suspendedRun);
  suspendedRun = undefined;
}

function startPlaytestEncounter(setup: PlaytestSetup): void {
  suspendedRun ??= { ...state };
  restoreRandom?.();
  restoreRandom = installSeededRandom(setup.seed);
  state.playtest = setup;
  state.hero = createHero(buildPlaytestLoadout(setup));
  state.gold = 0;
  state.goldEarnedThisEncounter = 0;
  state.powerDraftRerolls = 0;
  const def = PLAYTEST_WAVES[setup.kind];
  state.encounter = def.level;
  state.stage = stageForEncounter(def.level);
  state.phase = 'combat';
  state.turn = 'player';
  state.ap = 1;
  state.pendingExtraTurn = false;
  state.isBusy = false;
  state.selected = null;
  state.dragStart = null;
  state.pendingBounties = [];
  state.pendingPowers = [];
  state.enemies = def.wave.map(key => makeEnemy(key, def.level));
  state.targetEnemyId = findLivingEnemy(state.enemies, null)?.id ?? null;
  initBoard();
  renderGame();
  renderGoldWallet();
}

export function startPlaytest(setup: PlaytestSetup): boolean {
  const step = transitionRun(state, { type: 'START_PLAYTEST', setup });
  if (step.kind !== 'playtest_start') return false;
  resetTurnAuthority();
  applyRunEffects(step.effects);
  return true;
}

export function exitPlaytest(): void {
  const step = transitionRun(state, { type: 'EXIT_PLAYTEST' });
  if (step.kind !== 'playtest_exit') return;
  applyRunEffects(step.effects);
}

function rerunPlaytest(nextSeed?: number): void {
  if (!state.playtest) return;
  const setup = nextSeed === undefined ? state.playtest : { ...state.playtest, seed: nextSeed };
  startPlaytest(setup);
}

function applyFreshRun(event: { type: 'NEW_RUN' | 'PLAY_AGAIN' | 'CONFIRM_RESET' }): void {
  if (event.type === 'NEW_RUN') leavePreset();
  const step = transitionRun(state, event);
  if (step.kind === 'fresh') {
    resetTurnAuthority();
    applyRunEffects(step.effects);
  }
}

export function startNewGame(): void {
  applyFreshRun({ type: 'NEW_RUN' });
}

export function playAgain(): void {
  applyFreshRun({ type: 'PLAY_AGAIN' });
}

export function resetGame(): void {
  applyFreshRun({ type: 'CONFIRM_RESET' });
}
