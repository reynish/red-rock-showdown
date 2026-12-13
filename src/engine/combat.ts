import { SoundFX } from '../audio/sound-fx';
import { createHeroAbilities } from '../data/abilities';
import { ENCOUNTERS, makeEnemy } from '../data/enemies';
import type { TileType } from '../types';
import { renderBoard } from '../ui/board-view';
import { showCallout } from '../ui/fx';
import {
  renderAbilityTray,
  renderEnemies,
  renderHeroHUD,
  renderTopHUD,
  updateTurnBadges,
} from '../ui/hud';
import { showBountyModal, showEndModal } from '../ui/modals';
import { dealDamageToEnemy, dealDamageToHero } from './actions';
import { pickBestEnemyMove } from './ai';
import {
  applyGravityAndRefill,
  findAllValidMoves,
  findMatches,
  initBoard,
  swapCells,
} from './board';
import { getTargetEnemy, state, wait } from './state';

function checkEncounterEnd(): boolean {
  if (state.enemies.every((e) => e.hp <= 0)) {
    state.isBusy = true;
    SoundFX.victory();
    if (state.encounter >= ENCOUNTERS.length) {
      showEndModal(true, ENCOUNTERS.length, startNewGame);
    } else {
      showBountyModal(startEncounter);
    }
    return true;
  }
  if (state.hero.hp <= 0) {
    state.isBusy = true;
    SoundFX.defeat();
    showEndModal(false, ENCOUNTERS.length, startNewGame);
    return true;
  }
  return false;
}

async function fireReadyAbilities(): Promise<void> {
  if (state.turn === 'player') {
    for (const ab of state.hero.abilities) {
      if (ab.current >= ab.max) {
        ab.current = Math.min(ab.max - 1, ab.current - ab.max);
        renderAbilityTray();
        await ab.execute();
        await wait(220);
        if (checkEncounterEnd()) return;
      }
    }
  } else {
    for (const enemy of state.enemies) {
      if (enemy.hp <= 0) continue;
      for (const ab of enemy.abilities) {
        if (ab.current >= ab.max) {
          ab.current = 0;
          renderEnemies();
          await ab.execute(enemy);
          await wait(220);
          if (checkEncounterEnd()) return;
        }
      }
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

  const el1 = document.getElementById(`tile-${best.r1}-${best.c1}`);
  const el2 = document.getElementById(`tile-${best.r2}-${best.c2}`);
  el1?.classList.add('tile-ai-hint');
  el2?.classList.add('tile-ai-hint');
  await wait(520);

  swapCells(state.board, best.r1, best.c1, best.r2, best.c2);
  SoundFX.swap();
  renderBoard();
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

    res.matchedList.forEach(({ r, c }) => {
      document.getElementById(`tile-${r}-${c}`)?.classList.add('tile-matched');
    });

    const counts: Partial<Record<TileType, number>> = {};
    res.matchedList.forEach(({ type }) => {
      counts[type] = (counts[type] ?? 0) + 1;
    });

    if (counts.skull) {
      SoundFX.gunshot();
      showCallout(combo > 1 ? `ATTACK! x${combo}` : 'ATTACK!', 'text-amber-200', true);
    } else {
      SoundFX.coinMatch(combo);
      if (combo > 1) showCallout(`CASCADE x${combo}!`, 'text-yellow-300');
    }

    await wait(270);

    if (counts.skull) {
      const sizeMult = counts.skull === 4 ? 1.45 : counts.skull >= 5 ? 1.9 : 1;
      const comboMult = 1 + (combo - 1) * 0.2;
      if (state.turn === 'player') {
        const target = getTargetEnemy();
        if (target) dealDamageToEnemy(target, state.hero.atk * sizeMult * comboMult);
      } else {
        const living = state.enemies.filter((e) => e.hp > 0);
        const avgAtk =
          living.reduce((s, e) => s + e.atk, 0) / Math.max(1, living.length);
        dealDamageToHero(avgAtk * sizeMult * comboMult);
      }
    }

    (Object.entries(counts) as [TileType, number][]).forEach(([type, amt]) => {
      if (type === 'skull') return;
      if (state.turn === 'player') {
        state.hero.abilities.forEach((a) => {
          if (a.color === type) a.current += amt;
        });
      } else {
        state.enemies
          .filter((e) => e.hp > 0)
          .forEach((e) => {
            e.abilities.forEach((a) => {
              if (a.color === type) a.current += amt;
            });
          });
      }
    });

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

  if (earnedExtraTurn || state.pendingExtraTurn) {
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
  }
}

export async function attemptSwap(
  r1: number,
  c1: number,
  r2: number,
  c2: number,
): Promise<void> {
  if (state.isBusy || state.turn !== 'player') return;
  state.isBusy = true;
  state.selected = null;
  SoundFX.swap();

  swapCells(state.board, r1, c1, r2, c2);
  renderBoard();

  const check = findMatches(state.board);
  if (check.matchedList.length === 0) {
    SoundFX.invalid();
    document.getElementById(`tile-${r1}-${c1}`)?.classList.add('tile-invalid');
    document.getElementById(`tile-${r2}-${c2}`)?.classList.add('tile-invalid');
    await wait(240);
    swapCells(state.board, r1, c1, r2, c2);
    renderBoard();
    state.isBusy = false;
    return;
  }

  await resolveCascades();
}

export function startEncounter(num: number): void {
  state.encounter = num;
  state.turn = 'player';
  state.ap = 1;
  state.pendingExtraTurn = false;
  state.isBusy = false;
  state.selected = null;
  state.hero.shield = 0;
  state.hero.abilities.forEach((a) => {
    a.current = 0;
  });

  const keys = ENCOUNTERS[num - 1];
  state.enemies = keys.map((k) => makeEnemy(k, num));
  state.targetEnemyId = state.enemies[0]?.id ?? null;

  initBoard();
  renderTopHUD(ENCOUNTERS.length);
  updateTurnBadges();
  renderHeroHUD();
  renderAbilityTray();
  renderEnemies();
  renderBoard();
}

export function startNewGame(): void {
  state.hero = {
    lv: 1,
    hp: 180,
    maxHp: 180,
    atk: 18,
    shield: 0,
    abilityMult: 1,
    abilities: createHeroAbilities(),
  };
  startEncounter(1);
}
