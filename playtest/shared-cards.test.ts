import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities } from '../src/data/abilities';
import { dealDamageToEnemy, dealDamageToHero } from '../src/engine/actions';
import { pickBestEnemyMove } from '../src/engine/ai';
import { chargeMatchedCards, choosePower, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { onCombatEffect } from '../src/engine/effects';
import { state } from '../src/engine/state';
import { COLS, ROWS, TILE_TYPES, type CandidateMove, type TileType } from '../src/types';

function calmBoard(): TileType[][] {
  const pattern: TileType[] = ['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'];
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => pattern[(r * 3 + c * 2) % pattern.length]));
}

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
});

test.afterEach(() => {
  test.mock.restoreAll();
});

function setup() {
  state.instantMode = true;
  startNewGame();
  startEncounter(20);
  state.turn = 'enemy';
  state.board = calmBoard();
  return state.enemies;
}

test('all 12 core cards mirror damage, prevention, healing, statuses, charge and blasts in a duel', async () => {
  const all = getAllAbilities();
  assert.equal(all.length, 12);
  let seed = 7;
  for (const { id } of all) {
    const outcomes = [];
    for (const turn of ['player', 'enemy'] as const) {
      seed = 7;
      test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
      const [enemy] = setup();
      state.enemies = [enemy];
      state.turn = turn;
      const actor = turn === 'player' ? state.hero : enemy;
      const target = turn === 'player' ? enemy : state.hero;
      actor.atk = 30;
      actor.maxHp = 500;
      actor.hp = 200;
      target.hp = target.maxHp = 500;
      const power = createAbility(id);
      const ally = createAbility('firecracker');
      actor.abilities = [power, ally];
      chargeMatchedCards({ [power.color]: power.max + 2 });
      assert.equal(power.current, power.max + 2);
      ally.current = 0;
      await fireReadyAbilities();
      if (power.color === 'dynamite') {
        assert.ok(power.current >= 2, `${id} retains overflow plus any captured dynamite`);
      } else {
        assert.equal(power.current, 2, id);
      }
      outcomes.push([
        target.hp, actor.hp, actor.maxHp, actor.atk,
        actor.abilityMult, actor.shield, structuredClone(actor.status),
        power.current, ally.current, state.pendingExtraTurn,
        structuredClone(state.board),
      ]);
    }
    assert.deepEqual(outcomes[0], outcomes[1], id);
  }
});

test('cascade waves charge every matching card on living allies once and cap overflow', async () => {
  const enemies = setup();
  for (const e of enemies) e.abilities = [createAbility('firecracker')];
  enemies[2].hp = 0;
  enemies[0].abilities[0].current = 5;
  chargeMatchedCards({ dynamite: 3, skull: 3 });
  chargeMatchedCards({ dynamite: 4 });
  const charges = () => enemies.map(e => e.abilities[0].current);
  assert.deepEqual(charges(), [12, 7, 0]);
  assert.equal(state.hero.abilities[0].current, 0);
  await fireReadyAbilities();
  assert.deepEqual(charges(), [6, 1, 0], 'each firing ally retains overflow plus 1 captured dynamite');
  assert.ok(state.hero.hp < 180);
});

test('unowned colours and Gold tiles never charge the player or grant extra turns', () => {
  startNewGame();
  state.instantMode = true;
  state.turn = 'player';
  chargeMatchedCards({ gold: 6, star: 6, tonic: 6, cactus: 6, skull: 3 });
  assert.deepEqual(state.hero.abilities.map(card => [card.id, card.current]), [['firecracker', 0]]);
  assert.equal(state.pendingExtraTurn, false);
  assert.equal(state.hero.hp, state.hero.maxHp);
});

test('Blue shields and Guard protect only the caster, applying Guard before shield without stacking', async () => {
  const [caster, ally] = setup();
  state.hero.hp = state.hero.maxHp = 200;
  caster.abilities = [createAbility('tonic_shield')];
  caster.hp = 100;
  caster.shield = 0;
  caster.abilities[0].current = 7;
  await fireReadyAbilities();
  assert.equal(ally.shield, 0);
  assert.equal(ally.status.guard, 0);
  assert.equal(caster.shield, 18);
  assert.equal(caster.status.guard, 0.5);

  caster.abilities[0].current = 7;
  await fireReadyAbilities();
  assert.equal(caster.status.guard, 0.5);
  assert.equal(caster.shield, 36);

  caster.shield = 18;
  dealDamageToEnemy(caster, 40);
  assert.equal(caster.hp, 98);
  assert.equal(caster.shield, 0);
  assert.equal(caster.status.guard, 0);
  dealDamageToEnemy(caster, 10);
  assert.equal(caster.hp, 88);
  assert.equal(caster.shield, 0);
});

test('AI values a shared match that readies multiple allies', () => {
  const enemies = setup();
  for (const enemy of enemies) enemy.abilities = [createAbility('firecracker')];
  const move = (type: TileType): CandidateMove => ({
    r1: 0, r2: 0, c1: 0, c2: 1,
    res: { hasExtraTurn: false, matchedList: [0, 1, 2].map(c => ({ r: 0, c, type })) },
  });
  const dynamite = move('dynamite');
  assert.equal(pickBestEnemyMove([move('skull'), dynamite]), dynamite);
});

test('Purple Repeat duplicates attack damage once without recursive procs, double blasts or double healing', async () => {
  {
    const [enemy] = setup();
    state.enemies = [enemy];
    state.turn = 'player';
    enemy.hp = enemy.maxHp = 200;
    state.hero.atk = 18;
    state.hero.abilities = [createAbility('quickdraw')];
    state.hero.abilities[0].current = 10;
    await fireReadyAbilities();
    assert.equal(state.hero.status.repeat, true);
    const events: number[] = [];
    const off = onCombatEffect(e => { if (e.type === 'damage') events.push(e.hpLost); });
    dealDamageToEnemy(enemy, 18);
    off();
    assert.deepEqual(events, [18, 18]);
    assert.equal(enemy.hp, 200 - 36);
    assert.equal(state.hero.status.repeat, false);
  }

  {
    const [enemy] = setup();
    state.enemies = [enemy];
    state.turn = 'player';
    enemy.hp = enemy.maxHp = 10;
    state.hero.status.repeat = true;
    state.hero.status.repeatSource = 'quickdraw';
    dealDamageToEnemy(enemy, 18);
    assert.equal(enemy.hp, 0);
  }

  {
    const [enemy] = setup();
    state.enemies = [enemy];
    state.turn = 'player';
    state.hero.hp = 50;
    state.hero.maxHp = 180;
    state.hero.abilities = [createAbility('quickdraw'), createAbility('dust_cloak')];
    state.hero.abilities[0].current = 10;
    state.hero.abilities[1].current = 6;
    await fireReadyAbilities();
    assert.equal(state.hero.hp, 50 + Math.round(180 * 0.12));
    assert.equal(state.hero.status.repeat, true, 'non-damaging heal does not consume Repeat');
  }

  {
    const [e0, e1] = setup();
    state.enemies = [e0, e1];
    state.turn = 'player';
    e0.hp = e0.maxHp = 200;
    e1.hp = e1.maxHp = 200;
    state.hero.abilities = [createAbility('quickdraw'), createAbility('firecracker')];
    state.hero.abilities[0].current = 10;
    state.hero.abilities[1].current = 7;
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(e0.hp, 200 - 12, '6 base blast damage repeated once');
    assert.equal(e1.hp, 200 - 12);
    assert.equal(state.hero.status.repeat, false);
  }
});

test('Purple Bleed triggers on next Y attacks received and Weak reduces damage over Y turns', async () => {
  const [enemy] = setup();
  state.enemies = [enemy];
  state.turn = 'player';
  state.hero.hp = state.hero.maxHp = 200;
  enemy.hp = enemy.maxHp = 200;
  state.hero.abilities = [createAbility('desperado')];
  state.hero.abilities[0].current = 15;
  await fireReadyAbilities();
  assert.equal(enemy.status.bleedDamage, 5);
  assert.equal(enemy.status.bleedAttacks, 3);
  assert.equal(enemy.status.weakAmount, 5);
  assert.equal(enemy.status.weakTurns, 2);

  dealDamageToEnemy(enemy, 10);
  dealDamageToEnemy(enemy, 10);
  dealDamageToEnemy(enemy, 10);
  dealDamageToEnemy(enemy, 10);
  assert.equal(enemy.hp, 200 - (15 * 3 + 10));
  assert.equal(enemy.status.bleedAttacks, 0);

  state.turn = 'enemy';
  dealDamageToHero(18, { caster: enemy, origin: 'skull' });
  assert.equal(state.hero.hp, 200 - 13);
});

test('Dynamite board blasts clear exact 2x2, 3x3 and 4x4 areas on both sides, charge captures and pay player Gold', async () => {
  const cases: readonly [string, 2 | 3 | 4][] = [
    ['firecracker', 2],
    ['dynamite_toss', 3],
    ['fan_hammer', 4],
  ];

  for (const [cardId, size] of cases) {
    for (const side of ['player', 'enemy'] as const) {
      const [enemy] = setup();
      state.enemies = [enemy];
      state.turn = side;
      const actor = side === 'player' ? state.hero : enemy;
      const target = side === 'player' ? enemy : state.hero;
      target.hp = target.maxHp = 500;
      state.gold = 0;

      const card = createAbility(cardId);
      actor.abilities = [card];
      card.current = card.max;

      // Fill with gold, then place skulls inside the (2,3) window so the blast picks it.
      const initial: TileType[][] = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'gold' as TileType));
      let skulls = 0;
      for (let r = 2; r < 2 + size; r++) {
        for (let c = 3; c < 3 + size && c < COLS; c++) {
          if ((r + c) % 2 === 0) {
            initial[r][c] = 'skull';
            skulls++;
          }
        }
      }
      state.board = initial.map((row) => [...row]);
      const r0 = 2;
      const c0 = 3;
      const originalRandom = Math.random;
      Math.random = () => 5 / 6 + 0.01; // refill cactus
      try {
        await fireReadyAbilities();
      } finally {
        Math.random = originalRandom;
      }

      let refilledCount = 0;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const actual = state.board[r][c];
          if (actual === 'cactus') refilledCount++;
          const inBlastCol = c >= c0 && c < c0 + size;
          if (!inBlastCol) {
            assert.equal(actual, initial[r][c], `${cardId} (${side}) untouched col (${r},${c})`);
          } else if (r < size) {
            assert.equal(actual, 'cactus', `${cardId} (${side}) refilled top (${r},${c})`);
          } else if (r < r0 + size) {
            assert.equal(actual, initial[r - size][c], `${cardId} (${side}) gravity drop (${r},${c})`);
          } else {
            assert.equal(actual, initial[r][c], `${cardId} (${side}) below blast (${r},${c})`);
          }
        }
      }
      assert.equal(refilledCount, size * size, `${cardId} (${side}) refilled cell count`);

      const capturedGold = size * size - skulls;
      const expectedDamage = 3 * skulls + capturedGold;
      assert.equal(500 - target.hp, expectedDamage, `${cardId} (${side}) 3/skull + 1/other damage`);
      if (side === 'player') {
        assert.equal(state.gold, capturedGold, `${cardId} player-captured gold pays wallet`);
      } else {
        assert.equal(state.gold, 0, `${cardId} enemy-captured gold pays nothing`);
      }
      assert.equal(state.pendingExtraTurn, false, `${cardId} grants no extra turns`);
    }
  }
});

test('drafted replacement keeps one card per color and advances cleanly', () => {
  setup();
  state.turn = 'player';
  state.phase = 'power_draft';
  state.pendingPowers = [createAbility('dynamite_toss')];
  choosePower(0, 0);
  assert.equal(state.hero.abilities.length, 1);
  assert.equal(state.hero.abilities[0].id, 'dynamite_toss');
});

test('unused TILE_TYPES export remains six board tiles with Gold as currency', () => {
  assert.deepEqual([...TILE_TYPES], ['skull', 'dynamite', 'gold', 'star', 'tonic', 'cactus']);
});
