import { SoundFX } from '../audio/sound-fx';
import { applyPowerSupport, createStarterAbilities, legalPowerSlots, rollPowerDraftChoices } from '../data/abilities';
import { rollBountyChoices } from '../data/bounties';
import { getEncounterWave, makeEnemy } from '../data/enemies';
import { GAME_LEVEL_CAP, MAX_HERO_POWERS, POWER_UNLOCK_INTERVAL, type Enemy, type HeroAbility, type TileType } from '../types';
import { reportRunEnd } from '../ui/analytics';
import { playMatch } from '../ui/match';
import { renderBoard, renderSwap } from '../ui/board-view';
import { showCallout } from '../ui/fx';
import {
  renderAbilityTray,
  renderEnemies,
  renderHeroHUD,
  renderTopHUD,
  updateTurnBadges,
} from '../ui/hud';
import { hideModal, showBountyModal, showEndModal, showPowerDraftModal } from '../ui/modals';
import { calculateSkullDamage, dealDamageToEnemy, dealDamageToHero } from './actions';
import { decodeCheckpoint, encodeCheckpoint } from './checkpoint';
import { recordHighScore } from './scores';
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
  applyDuelBoost,
  clearDuelBoosts,
  createHero,
  createPowerBonuses,
  getTargetEnemy,
  saveBestEncounter,
  state,
  wait,
} from './state';

const RUN_KEY = 'deadeye_current_run';

function saveRun(): void {
  if (typeof window !== 'undefined') writeSave(RUN_KEY, encodeCheckpoint(state));
}

function showReward(): void {
  if (state.phase === 'power_draft') showPowerDraftModal(state.pendingPowers, choosePower);
  if (state.phase === 'bounty_draft') showBountyModal(state.pendingBounties, chooseBounty);
}

export function restoreGame(): boolean {
  const raw = readSave(RUN_KEY);
  if (!raw) return false;
  const saved = decodeCheckpoint(raw);
  if (!saved) return false;
  Object.assign(state, saved);
  if (state.encounter > state.bestEncounter) saveBestEncounter(state.encounter);
  renderGame();
  showReward();
  return true;
}

function clearEncounterBoosts(): void {
  clearDuelBoosts();
  renderHeroHUD();
  renderAbilityTray();
  renderEnemies();
}

function finishRun(): void {
  writeSave(RUN_KEY, null);
  if (state.maxLevelCap === null) recordHighScore(state.encounter);
  reportRunEnd(state);
}

function checkEncounterEnd(): boolean {
  if (state.phase !== 'combat') return true;
  if (state.hero.hp <= 0) {
    clearEncounterBoosts();
    state.isBusy = true;
    state.phase = 'defeat';
    finishRun();
    SoundFX.defeat();
    showEndModal(false, startNewGame);
    return true;
  }
  if (state.enemies.every((e) => e.hp <= 0)) {
    state.isBusy = true;
    const stageCleared = state.encounter % POWER_UNLOCK_INTERVAL === 0;
    // The draft should only show bonuses that carry into the next stage.
    if (stageCleared) state.hero.powerBonuses = createPowerBonuses();
    clearEncounterBoosts();
    SoundFX.victory();
    saveBestEncounter(state.encounter);
    if (state.encounter >= Math.min(GAME_LEVEL_CAP, state.maxLevelCap ?? GAME_LEVEL_CAP)) {
      state.phase = 'victory';
      finishRun();
      showEndModal(true, startNewGame);
      return true;
    }
    if (stageCleared) {
      state.phase = 'power_draft';
      state.pendingPowers = rollPowerDraftChoices(state.hero.abilities);
    } else {
      state.phase = 'bounty_draft';
      state.pendingBounties = rollBountyChoices(3);
    }
    saveRun();
    showReward();
    return true;
  }
  return false;
}

function activeCards(): { card: HeroAbility; caster?: Enemy }[] {
  if (state.turn === 'player') {
    return state.hero.abilities.map(card => ({ card }));
  }
  return state.enemies.filter(enemy => enemy.hp > 0)
    .flatMap(caster => caster.abilities.map(card => ({ card, caster })));
}

export function chargeMatchedCards(counts: Partial<Record<TileType, number>>): void {
  for (const { card } of activeCards()) {
    card.current += counts[card.color] ?? 0;
  }
}

export async function fireReadyAbilities(): Promise<void> {
  // Each card fires once per pass. Desperado can ready earlier slots or allies.
  let pending = activeCards();
  while (pending.length) {
    const ready = pending.filter(({ card }) => card.current >= card.max);
    if (!ready.length) break;
    pending = pending.filter(({ card }) => card.current < card.max);
    // Credit the entire side's simultaneous support and fresh duel boosts before any direct effect.
    for (const { card, caster } of ready) {
      card.current = Math.min(card.max - 1, card.current - card.max);
      applyPowerSupport(card, caster);
      applyDuelBoost(card, caster);
    }
    if (state.turn === 'player') {
      renderHeroHUD();
      renderAbilityTray();
    } else {
      renderEnemies();
    }
    for (const { card, caster } of ready) {
      await card.execute({ caster, supportAlreadyApplied: true });
      await wait(220);
      if (checkEncounterEnd()) return;
    }
  }
}

async function runEnemyAI(): Promise<void> {
  await wait(380);
  const moves = findAllValidMoves();
  if (moves.length === 0) {
    initBoard();
    renderBoard();
    return runEnemyAI();
  }

  const best = pickBestEnemyMove(moves);

  if (typeof document !== 'undefined') {
    const el1 = document.getElementById(`tile-${best.r1}-${best.c1}`);
    const el2 = document.getElementById(`tile-${best.r2}-${best.c2}`);
    el1?.classList.add('tile-ai-hint');
    el2?.classList.add('tile-ai-hint');
  }
  await wait(520);

  swapCells(state.board, best.r1, best.c1, best.r2, best.c2);
  SoundFX.swap();
  renderSwap(best.r1, best.c1, best.r2, best.c2);
  await wait(160);
  await resolveCascades();
}

async function resolveCascades(): Promise<void> {
  let combo = 0;
  let earnedExtraTurn = false;

  while (true) {
    const res = findMatches(state.board);
    if (res.matchedList.length === 0) break;

    combo++;
    if (res.hasExtraTurn) earnedExtraTurn = true;

    const matchMs = playMatch(res, combo);

    const counts: Partial<Record<TileType, number>> = {};
    res.matchedList.forEach(({ type }) => {
      counts[type] = (counts[type] ?? 0) + 1;
    });

    await wait(matchMs);

    if (counts.skull) {
      SoundFX.gunshot();
      if (state.turn === 'player') {
        dealDamageToEnemy(getTargetEnemy(), calculateSkullDamage(state.hero.atk, counts.skull, combo));
      } else {
        const living = state.enemies.filter((e) => e.hp > 0);
        const avgAtk =
          living.reduce((s, e) => s + e.atk, 0) / Math.max(1, living.length);
        dealDamageToHero(calculateSkullDamage(avgAtk, counts.skull, combo));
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

    if (checkEncounterEnd()) return;
  }

  await fireReadyAbilities();
  if (checkEncounterEnd()) return;

  if (findMatches(state.board).matchedList.length > 0) {
    await resolveCascades();
    return;
  }

  const extra = earnedExtraTurn || state.pendingExtraTurn;
  if (extra) {
    state.pendingExtraTurn = false;
    state.ap = Math.min(4, state.ap + 1);
    SoundFX.extraTurn();
    showCallout('+1 EXTRA TURN!', 'text-amber-300');
    updateTurnBadges();
    await wait(550);
  } else {
    state.turn = state.turn === 'player' ? 'enemy' : 'player';
    state.ap = 1;
    updateTurnBadges();
  }

  if (findAllValidMoves().length === 0) {
    showCallout('RESHUFFLING!', 'text-sky-300');
    await wait(550);
    initBoard();
    renderBoard();
  }

  if (state.turn === 'enemy') {
    await runEnemyAI();
  } else {
    state.isBusy = false;
    saveRun();
  }
}

export async function attemptSwap(
  r1: number,
  c1: number,
  r2: number,
  c2: number,
): Promise<void> {
  if (state.isBusy || state.turn !== 'player' || state.phase !== 'combat') return;
  state.isBusy = true;
  state.selected = null;
  SoundFX.swap();

  swapCells(state.board, r1, c1, r2, c2);
  renderSwap(r1, c1, r2, c2);
  await wait(160);

  const check = findMatches(state.board);
  if (check.matchedList.length === 0) {
    SoundFX.invalid();
    if (typeof document !== 'undefined') {
      document.getElementById(`tile-${r1}-${c1}`)?.classList.add('tile-invalid');
      document.getElementById(`tile-${r2}-${c2}`)?.classList.add('tile-invalid');
    }
    await wait(160);
    swapCells(state.board, r1, c1, r2, c2);
    renderSwap(r1, c1, r2, c2);
    await wait(160);
    state.isBusy = false;
    return;
  }

  await resolveCascades();
}

export function selectTargetEnemy(id: string): boolean {
  const target = state.enemies.find((e) => e.id === id && e.hp > 0);
  if (!target) return false;
  state.targetEnemyId = target.id;
  renderEnemies();
  return true;
}

export function choosePower(
  choiceIndex: number,
  replaceSlotIndex?: number,
): void {
  if (state.phase !== 'power_draft') return;

  if (choiceIndex === -1) {
    if (state.hero.abilities.length < MAX_HERO_POWERS) return;
    state.hero.hp = Math.min(
      state.hero.maxHp,
      state.hero.hp + Math.round(state.hero.maxHp * 0.35),
    );
    state.hero.atk += 3;
    state.hero.lv++;
    SoundFX.heal();
    state.pendingPowers = [];
    hideModal();
    startEncounter(state.encounter + 1);
    return;
  }

  const picked = state.pendingPowers[choiceIndex];
  if (!picked) return;

  const cards = state.hero.abilities;
  const slots = legalPowerSlots(cards, picked.color);
  const slot = replaceSlotIndex ?? slots.reduce((best, i) => cards[i].tier < cards[best].tier ? i : best);
  if (!slots.includes(slot)) return;
  cards[slot] = picked;

  state.hero.hp = Math.min(
    state.hero.maxHp,
    state.hero.hp + Math.round(state.hero.maxHp * 0.2),
  );
  state.hero.lv++;
  SoundFX.extraTurn();
  state.pendingPowers = [];
  hideModal();
  startEncounter(state.encounter + 1);
}

export function chooseBounty(index: number): void {
  if (state.phase !== 'bounty_draft') return;
  const picked = state.pendingBounties[index];
  if (!picked) return;

  picked.apply();
  const hero = state.hero;
  hero.hp = Math.min(hero.maxHp, hero.hp + Math.round(hero.maxHp * hero.bountyHealPct / 100));
  state.hero.lv++;
  SoundFX.heal();
  state.pendingBounties = [];
  hideModal();
  startEncounter(state.encounter + 1);
}

export function startEncounter(num: number): void {
  clearDuelBoosts();
  state.encounter = num;
  if (num > state.bestEncounter) {
    saveBestEncounter(num);
  }
  const stage = Math.ceil(num / POWER_UNLOCK_INTERVAL);
  if (stage !== state.stage) {
    state.hero.powerBonuses = createPowerBonuses();
    state.stage = stage;
  }
  state.phase = 'combat';
  state.turn = 'player';
  state.ap = 1;
  state.pendingExtraTurn = false;
  state.isBusy = false;
  state.selected = null;
  state.pendingBounties = [];
  state.pendingPowers = [];
  state.enemyPowerBonuses = createPowerBonuses();
  state.hero.shield = 0;
  state.hero.abilities.forEach((a) => {
    a.current = 0;
  });

  const keys = getEncounterWave(num);
  state.enemies = keys.map((k) => makeEnemy(k, num));
  state.targetEnemyId = state.enemies[0]?.id ?? null;

  initBoard();
  saveRun();
  renderGame();
}

function renderGame(): void {
  renderTopHUD();
  updateTurnBadges();
  renderHeroHUD();
  renderAbilityTray();
  renderEnemies();
  renderBoard();
}

export function startNewGame(): void {
  writeSave(RUN_KEY, null);
  state.hero = createHero(createStarterAbilities());
  state.pendingBounties = [];
  state.pendingPowers = [];
  startEncounter(1);
}
