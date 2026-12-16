import { SoundFX } from '../audio/sound-fx';
import { createStarterAbilities, rollPowerDraftChoices } from '../data/abilities';
import { rollBountyChoices } from '../data/bounties';
import { getEncounterWave, makeEnemy } from '../data/enemies';
import { MAX_HERO_POWERS, POWER_UNLOCK_INTERVAL, type TileType } from '../types';
import { renderBoard } from '../ui/board-view';
import { showCallout } from '../ui/fx';
import {
  renderAbilityTray,
  renderEnemies,
  renderHeroHUD,
  renderTopHUD,
  updateTurnBadges,
} from '../ui/hud';
import { activeSynergy, availableSynergies, beforeAttack, finishPlayerMove, recordAttack,
  resetSynergy, skullAttack, type Synergy } from './synergies';
import { showSynergyModal, hideModal, showBountyModal, showEndModal, showPowerDraftModal } from '../ui/modals';
import { dealDamageToHero } from './actions';
import { pickBestEnemyMove } from './ai';
import {
  applyGravityAndRefill,
  findAllValidMoves,
  findMatches,
  initBoard,
  swapCells,
} from './board';
import { saveBestEncounter, state, wait } from './state';

function checkEncounterEnd(): boolean {
  if (state.enemies.every((e) => e.hp <= 0)) {
    state.isBusy = true;
    SoundFX.victory();
    saveBestEncounter(state.encounter);
    if (state.maxLevelCap !== null && state.encounter >= state.maxLevelCap) {
      state.phase = 'victory';
      showEndModal(true, startNewGame);
      return true;
    }
    if (state.encounter % POWER_UNLOCK_INTERVAL === 0) {
      state.phase = 'power_draft';
      state.pendingPowers = rollPowerDraftChoices(state.hero.abilities, state.encounter);
      showPowerDraftModal(state.pendingPowers, choosePower);
    } else {
      state.phase = 'bounty_draft';
      state.pendingBounties = rollBountyChoices(3);
      showBountyModal(state.pendingBounties, chooseBounty);
    }
    return true;
  }
  if (state.hero.hp <= 0) {
    state.isBusy = true;
    state.phase = 'defeat';
    SoundFX.defeat();
    showEndModal(false, startNewGame);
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
        const before = beforeAttack();
        await ab.execute();
        recordAttack(before, ab.color);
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

  if (typeof document !== 'undefined') {
    const el1 = document.getElementById(`tile-${best.r1}-${best.c1}`);
    const el2 = document.getElementById(`tile-${best.r2}-${best.c2}`);
    el1?.classList.add('tile-ai-hint');
    el2?.classList.add('tile-ai-hint');
  }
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

    if (typeof document !== 'undefined') {
      res.matchedList.forEach(({ r, c }) => {
        document.getElementById(`tile-${r}-${c}`)?.classList.add('tile-matched');
      });
    }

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
        skullAttack(state.hero.atk * sizeMult * comboMult);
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

  let extra = earnedExtraTurn || state.pendingExtraTurn;
  if (state.turn === 'player' && activeSynergy) {
    extra = finishPlayerMove(extra);
    if (checkEncounterEnd()) return;
  }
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
  renderBoard();

  const check = findMatches(state.board);
  if (check.matchedList.length === 0) {
    SoundFX.invalid();
    if (typeof document !== 'undefined') {
      document.getElementById(`tile-${r1}-${c1}`)?.classList.add('tile-invalid');
      document.getElementById(`tile-${r2}-${c2}`)?.classList.add('tile-invalid');
    }
    await wait(240);
    swapCells(state.board, r1, c1, r2, c2);
    renderBoard();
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
  select?: (options: Synergy[]) => Synergy,
): void {
  if (state.phase !== 'power_draft') return;

  if (choiceIndex === -1) {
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

  if (state.hero.abilities.length < MAX_HERO_POWERS) {
    state.hero.abilities.push({ ...picked, current: 0 });
  } else {
    let slotIdx: number;
    if (
      replaceSlotIndex !== undefined &&
      replaceSlotIndex >= 0 &&
      replaceSlotIndex < MAX_HERO_POWERS
    ) {
      slotIdx = replaceSlotIndex;
    } else {
      slotIdx = 0;
      for (let i = 1; i < state.hero.abilities.length; i++) {
        if (state.hero.abilities[i].tier < state.hero.abilities[slotIdx].tier) {
          slotIdx = i;
        }
      }
    }
    state.hero.abilities[slotIdx] = { ...picked, current: 0 };
  }

  state.hero.hp = Math.min(
    state.hero.maxHp,
    state.hero.hp + Math.round(state.hero.maxHp * 0.2),
  );
  state.hero.lv++;
  SoundFX.extraTurn();
  state.pendingPowers = [];
  hideModal();
  const options = availableSynergies(state.hero.abilities);
  const finish = (choice: Synergy | null) => startEncounter(state.encounter + 1, choice);
  if (!options.length) finish(null);
  else if (select) finish(select(options));
  else if (typeof document === 'undefined') finish(options[0]);
  else showSynergyModal(options, finish);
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

export function startEncounter(num: number, choice: Synergy | null = activeSynergy ?? null): void {
  state.encounter = num;
  if (num > state.bestEncounter) {
    saveBestEncounter(num);
  }
  state.stage = Math.ceil(num / POWER_UNLOCK_INTERVAL);
  state.phase = 'combat';
  state.turn = 'player';
  state.ap = 1;
  state.pendingExtraTurn = false;
  state.isBusy = false;
  state.selected = null;
  state.pendingBounties = [];
  state.pendingPowers = [];
  resetSynergy(choice ?? undefined);
  state.hero.shield = 0;
  state.hero.abilities.forEach((a) => {
    a.current = 0;
  });

  const keys = getEncounterWave(num);
  state.enemies = keys.map((k) => makeEnemy(k, num));
  state.targetEnemyId = state.enemies[0]?.id ?? null;

  initBoard();
  renderTopHUD();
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
    bountyHealPct: 15,
    abilityMult: 1,
    abilities: createStarterAbilities(),
  };
  state.pendingBounties = [];
  state.pendingPowers = [];
  startEncounter(1, null);
}
