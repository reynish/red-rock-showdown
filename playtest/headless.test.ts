import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { calculateHitDamage, calculateSkullDamage } from '../src/engine/actions';
import { state } from '../src/engine/state';
import { COLS, ROWS, TILE_TYPES, type TileType } from '../src/types';
import { HeadlessPlaytestSession } from './headless';

const SAFE_FILL_TILES: readonly TileType[] = ['gold', 'tonic', 'cactus', 'dynamite'];

function makeCalmBoard(opts?: { includeFourStar?: boolean }): TileType[][] {
  const board: TileType[][] = Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => SAFE_FILL_TILES[(r * 2 + c) % SAFE_FILL_TILES.length]),
  );
  // Swap (0,2) <-> (1,2) creates a 4-skull match at row 0, cols 0..3.
  board[0][0] = 'skull';
  board[0][1] = 'skull';
  board[1][2] = 'skull';
  board[0][3] = 'skull';

  if (opts?.includeFourStar) {
    // Swap (5,6) <-> (6,6) creates a 4-star match at row 5, cols 4..7.
    board[5][4] = 'star';
    board[5][5] = 'star';
    board[6][6] = 'star';
    board[5][7] = 'star';
  }
  return board;
}

async function withSafeRefill<T>(fn: () => Promise<T>): Promise<T> {
  const originalRandom = Math.random;
  let step = 0;
  // Cycle through non-skull/non-star colors with no 3-in-a-row on refill.
  const refillOrder: TileType[] = ['tonic', 'gold', 'dynamite', 'cactus'];
  Math.random = () => {
    const tile = refillOrder[step++ % refillOrder.length];
    return TILE_TYPES.indexOf(tile) / TILE_TYPES.length;
  };
  try {
    return await fn();
  } finally {
    Math.random = originalRandom;
  }
}

test('calculateSkullDamage and calculateHitDamage avoid double-rounding before defense and leave a 40 HP boss at 1 HP', async () => {
  assert.equal(calculateSkullDamage(30, 4), 43.5);
  assert.equal(calculateHitDamage(43.5, 0.1), 39);
  assert.equal(calculateHitDamage(Math.round(43.5), 0.1), 40);

  const session = new HeadlessPlaytestSession({ maxLevel: 15 });
  state.hero.atk = 30;
  state.hero.abilities = [];
  const boss = state.enemies[0];
  boss.isBoss = true;
  boss.hp = boss.maxHp = 40;
  boss.shield = 0;
  boss.defense = 0.1;
  state.enemies = [boss];
  state.targetEnemyId = boss.id;
  state.board = makeCalmBoard();

  await withSafeRefill(async () => {
    const res = await session.stepSwap(0, 2, 1, 2);
    assert.equal(res.ok, true);
  });

  assert.equal(state.phase, 'combat');
  assert.equal(boss.hp, 1);
});

test('ranked legal moves and heuristic bot skip lethal bonus at 40 HP and take lethal 4-skull at 39 HP', async () => {
  for (const hp of [40, 39] as const) {
    const session = new HeadlessPlaytestSession({ maxLevel: 15 });
    state.hero.atk = 30;
    const spurJab = createAbility('spur_jab');
    spurJab.current = 3; // 4 stars fires SPUR JAB
    state.hero.abilities = [spurJab];

    const boss = state.enemies[0];
    boss.isBoss = true;
    boss.hp = boss.maxHp = hp;
    boss.shield = 0;
    boss.defense = 0.1;
    state.enemies = [boss];
    state.targetEnemyId = boss.id;
    state.board = makeCalmBoard({ includeFourStar: true });

    const ranked = session.getLegalMoves('ranked');
    assert.equal(ranked.length, 4);
    const skullMove = ranked.find((m) => m.countsByType.skull === 4);
    assert.ok(skullMove);
    assert.equal(skullMove.estimatedSkullDamage, 43.5);
    assert.match(skullMove.label, /4X ~44dmg/);

    if (hp === 40) {
      assert.equal(ranked[0].countsByType.star, 4);
      const res = await withSafeRefill(() => session.stepAuto(1, 'heuristic'));
      assert.equal(res.ok, true);
      assert.match(res.actionSummary, /4S/);
    } else {
      assert.equal(ranked[0].countsByType.skull, 4);
      const res = await withSafeRefill(() => session.stepAuto(1, 'heuristic'));
      assert.equal(res.ok, true);
      assert.match(res.actionSummary, /4X/);
      assert.equal(boss.hp, 0);
      assert.equal(state.phase, 'bounty_draft');
    }
  }
});

test('heuristic target selection ignores false 40 HP lethal under 10% defense and KOs at 39 HP', async () => {
  for (const hp of [40, 39] as const) {
    const session = new HeadlessPlaytestSession({ maxLevel: 15 });
    state.hero.atk = 30;
    state.hero.abilities = [];

    const threat = {
      ...state.enemies[0],
      id: 'threat-0',
      name: 'High Threat',
      hp: 200,
      maxHp: 200,
      atk: 80,
      shield: 0,
      defense: 0,
      provisionalHp: 0,
      abilityMult: 1,
      boostedCards: new Map(),
      abilities: [createAbility('spur_jab'), createAbility('firecracker')],
    };
    threat.abilities.forEach((ab) => {
      ab.current = 5;
    });

    const decoy = {
      ...state.enemies[0],
      id: 'decoy-1',
      name: 'Armored Decoy',
      hp,
      maxHp: hp,
      atk: 5,
      shield: 0,
      defense: 0.1,
      provisionalHp: 0,
      abilityMult: 1,
      boostedCards: new Map(),
      abilities: [],
    };

    state.enemies = [threat, decoy];
    state.targetEnemyId = threat.id;
    state.board = makeCalmBoard();

    await withSafeRefill(() => session.stepAuto(1, 'heuristic'));

    if (hp === 40) {
      assert.equal(state.targetEnemyId, threat.id);
      assert.equal(threat.hp, 200 - calculateHitDamage(43.5, 0));
      assert.equal(decoy.hp, 40);
    } else {
      assert.equal(decoy.hp, 0);
      assert.equal(threat.hp, 200);
    }
  }
});

test('a full draft rejects the wrong slot and defaults to replacing the matching color', () => {
  const session = new HeadlessPlaytestSession({ maxLevel: 100 });
  state.hero.abilities = ['spur_jab', 'firecracker', 'dust_cloak'].map(createAbility);
  state.phase = 'power_draft';
  state.pendingPowers = [createAbility('dynamite_toss_tonic')];
  assert.equal(session.stepDraftChoice(0, 0).ok, false);
  assert.equal(state.phase, 'power_draft');
  assert.equal(session.stepDraftChoice(0).ok, true);
  assert.deepEqual(state.hero.abilities.map(card => card.id),
    ['spur_jab', 'dynamite_toss_tonic', 'dust_cloak']);
});

test('a matching color replaces its slot before the tray is full and leaves room for another color', () => {
  const session = new HeadlessPlaytestSession({ maxLevel: 100 });
  state.phase = 'power_draft';
  state.pendingPowers = [createAbility('dynamite_toss_tonic')];
  assert.equal(session.stepDraftChoice(0, 1).ok, false);
  assert.equal(session.stepDraftChoice(0, 0).ok, true);
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['dynamite_toss_tonic']);
  state.phase = 'power_draft';
  state.pendingPowers = [createAbility('spur_jab')];
  assert.equal(session.stepDraftChoice(0).ok, true);
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['dynamite_toss_tonic', 'spur_jab']);
});
