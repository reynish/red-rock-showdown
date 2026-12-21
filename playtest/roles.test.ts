import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { calculateSkullDamage, dealDamageToEnemy, dealDamageToHero, pickBlastOrigin, scoreBlastOrigin } from '../src/engine/actions';
import { attemptSwap, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { onCombatEffect } from '../src/engine/effects';
import { state } from '../src/engine/state';
import { COLS, GOLD_PER_ENCOUNTER_CAP, ROWS, TILE_TYPES, type TileType } from '../src/types';

function filledBoard(tile: TileType = 'gold'): TileType[][] {
  return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => tile));
}

function calmBoard(): TileType[][] {
  const pattern: TileType[] = ['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'];
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => pattern[(r * 3 + c * 2) % pattern.length]));
}

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  state.instantMode = true;
  startNewGame();
});

test.afterEach(() => {
  test.mock.restoreAll();
});

test('all Red sizes pick the densest skull window with stable row-major ties and zero-skull fallback', () => {
  const board = filledBoard('tonic');
  state.board = board;

  // Zero skulls: every window ties at 0, so top-left (0,0) wins for every size.
  for (const size of [2, 3, 4] as const) {
    assert.deepEqual(pickBlastOrigin(size), { r0: 0, c0: 0 });
    assert.equal(scoreBlastOrigin(0, 0, size), 0);
  }

  // Two 3x3 windows tie with 4 skulls at (0,0) and (4,5); row-major picks (0,0).
  board[0][0] = 'skull';
  board[1][1] = 'skull';
  board[2][0] = 'skull';
  board[0][2] = 'skull';
  board[4][5] = 'skull';
  board[5][6] = 'skull';
  board[6][5] = 'skull';
  board[5][7] = 'skull';
  assert.deepEqual(pickBlastOrigin(3), { r0: 0, c0: 0 });
  assert.equal(scoreBlastOrigin(0, 0, 3), 4);

  // 2x2 tie with 2 skulls at (0,1) and 2 at (5,6) picks (0,1) in row-major order.
  for (let r = 0; r < ROWS; r++) board[r].fill('gold');
  board[0][1] = 'skull';
  board[1][2] = 'skull';
  board[5][6] = 'skull';
  board[6][7] = 'skull';
  assert.deepEqual(pickBlastOrigin(2), { r0: 0, c0: 1 });

  // Single densest 4x4 window in the bottom-right (3,4).
  for (let r = 0; r < ROWS; r++) board[r].fill('tonic');
  board[3][4] = 'skull';
  board[4][5] = 'skull';
  board[5][6] = 'skull';
  board[6][7] = 'skull';
  assert.deepEqual(pickBlastOrigin(4), { r0: 3, c0: 4 });
});

test('Red blasts deal 15% of ATK per skull plus 5% per other tile before modifiers, rounding once per foe', async () => {
  startEncounter(20);
  state.turn = 'player';
  const enemies = state.enemies;
  for (const enemy of enemies) enemy.hp = enemy.maxHp = 500;

  // 2x2 at (0,0) with 2 skulls + 2 gold = 18 * (2*0.15 + 2*0.05) = 7.2 base.
  state.board = filledBoard('gold');
  state.board[0][0] = 'skull';
  state.board[0][1] = 'skull';
  state.hero.abilityMult = 1.3;
  const dynamite = createAbility('dynamite_t1');
  state.hero.abilities = [dynamite];
  dynamite.current = dynamite.max;
  await fireReadyAbilities();
  // 7.2 * 1.3 = 9.36 -> 9 per living outlaw, rounded once.
  for (const enemy of enemies) assert.equal(enemy.hp, 500 - 9);
  assert.equal(dynamite.current, 0, 'captured gold grants no Red charge');

  // Dynamite III 4x4 with 5 skulls + 11 gold = 18 * (0.75 + 0.55) = 23.4 base; 1.3x -> 30.42 -> 30.
  for (const enemy of enemies) enemy.hp = 500;
  state.board = filledBoard('gold');
  for (let c = 0; c < 4; c++) state.board[0][c] = 'skull';
  state.board[1][0] = 'skull';
  const hammer = createAbility('dynamite_t3');
  state.hero.abilities = [hammer];
  hammer.current = hammer.max;
  await fireReadyAbilities();
  for (const enemy of enemies) assert.equal(enemy.hp, 500 - 30);
});

test('Red blasts scale from solo to packs while realized damage excludes overkill on lethal targets', async () => {
  const soloAndPack: number[] = [];
  for (const packSize of [1, 3]) {
    startEncounter(20);
    state.turn = 'player';
    state.enemies = state.enemies.slice(0, packSize);
    for (const enemy of state.enemies) enemy.hp = enemy.maxHp = 100;
    state.hero.atk = 18;
    state.hero.abilities = [createAbility('dynamite_t1')];
    state.hero.abilities[0].current = 7;
    // 2 skulls + 2 gold = 18 * 0.4 = 7.2 -> 7 base damage per enemy.
    state.board = filledBoard('gold');
    state.board[0][0] = 'skull';
    state.board[0][1] = 'skull';
    await fireReadyAbilities();
    soloAndPack.push(state.enemies.reduce((sum, enemy) => sum + (100 - enemy.hp), 0));
  }
  assert.deepEqual(soloAndPack, [7, 21]);

  // Overkill on a 5 HP outlaw records only 5 realized damage, while a 12 HP outlaw records 7.
  startEncounter(20);
  state.turn = 'player';
  const [e0, e1] = state.enemies;
  state.enemies = [e0, e1];
  state.hero.atk = 18;
  e0.hp = 5;
  e1.hp = e1.maxHp = 12;
  state.hero.abilities = [createAbility('dynamite_t1')];
  state.hero.abilities[0].current = 7;
  state.board = filledBoard('gold');
  state.board[0][0] = 'skull';
  state.board[0][1] = 'skull';
  let realized = 0;
  let overkill = 0;
  let skullShots = 0;
  const off = onCombatEffect((event) => {
    if (event.type === 'damage') {
      realized += event.hpLost;
      overkill += event.overkill;
      if (event.origin === 'skull') skullShots++;
    }
  });
  await fireReadyAbilities();
  off();
  assert.equal(realized, 12);
  assert.equal(overkill, 2);
  assert.equal(skullShots, 0, 'captured skulls never fire a bonus skull attack');
});

test('blast captures charge eligible colours once, pay capped Gold once and resolve refill cascades normally', async () => {
  startEncounter(1);
  state.turn = 'player';
  state.hero.atk = 18;
  const enemy = state.enemies[0];
  enemy.hp = enemy.maxHp = 500;
  state.enemies = [enemy];
  state.hero.abilities = [createAbility('dynamite_t1'), createAbility('snap_shot_t1')];
  state.hero.abilities[0].current = 4; // 3-match of dynamite readies Dynamite.
  state.hero.abilities[1].current = 4; // 1 captured tonic readies Snap Shot.

  // Calm board with no pre-existing matches. Vertical swap (0,2)<->(1,2) makes 3 dynamite at (0,0..2).
  const board = calmBoard();
  board[0].splice(0, 4, 'dynamite', 'dynamite', 'skull', 'tonic');
  board[1][2] = 'dynamite';
  // Bottom-left 2x2 has 3 skulls and 1 tonic (unique densest): 18 * (3*0.15 + 1*0.05) = 9 damage.
  board[4][0] = 'gold';
  board[5][0] = 'skull';
  board[5][1] = 'skull';
  board[6][0] = 'skull';
  board[6][1] = 'tonic';
  state.board = board;

  // Swap refill draws 3 tiles at (0,0), (0,1), (0,2), leaving (1,2) as a skull.
  // Blast refill fills bottom-to-top per column — (1,0), (0,0), (1,1), (0,1) —
  // placing skulls at (1,0) and (1,1) so row 1 becomes [skull, skull, skull, star, ...].
  const idx = (tile: TileType) => (TILE_TYPES.indexOf(tile) + 0.5) / TILE_TYPES.length;
  const refill = [
    idx('cactus'), idx('cactus'), idx('tonic'),
    idx('skull'), idx('cactus'), idx('skull'), idx('cactus'),
  ];
  let drawCount = 0;
  const originalRandom = Math.random;
  Math.random = () => refill[drawCount++ % refill.length];

  const damages: { origin: string; hpLost: number }[] = [];
  const casts: string[] = [];
  const off = onCombatEffect((event) => {
    if (event.type === 'damage' && event.side === 'player') damages.push({ origin: event.origin, hpLost: event.hpLost });
    if (event.type === 'cast' && event.side === 'player') casts.push(event.cardId);
  });
  try {
    await attemptSwap(0, 2, 1, 2);
  } finally {
    off();
    Math.random = originalRandom;
  }

  assert.deepEqual(damages, [
    { origin: 'blast', hpLost: 9 },
    { origin: 'power', hpLost: Math.round(18 * 0.55) },
    { origin: 'skull', hpLost: calculateSkullDamage(18, 3) },
  ], 'blast hits once with 15%/5% ATK; captured tonic readies Snap Shot; refill 3-skull cascade fires a normal skull shot');
  assert.equal(enemy.hp, 500 - 9 - Math.round(18 * 0.55) - 18);
  assert.equal(state.gold, 0, 'no gold captured in this blast; gold capture cap is covered separately');
  assert.deepEqual(casts, ['dynamite_t1', 'snap_shot_t1'], 'tonic captured by the blast readied Snap Shot in the next pass');
  assert.ok(state.hero.abilities[1].current < state.hero.abilities[1].max, 'snap fired once; later incidental tonic charge cannot refire mid-chain');
  assert.equal(state.turn, 'player', 'enemy took its calm turn after the cascade and returned control');
  assert.equal(state.ap, 1, 'captures grant no artificial extra turns');
});

test('player blast gold respects the 25 per encounter cap across captures and matches', async () => {
  startEncounter(20);
  state.turn = 'player';
  state.enemies.forEach(e => { e.hp = e.maxHp = 500; });
  state.gold = 20;
  state.goldEarnedThisEncounter = 20;
  state.hero.abilities = [createAbility('dynamite_t3')];
  state.hero.abilities[0].current = 16;
  state.board = filledBoard('gold');
  await fireReadyAbilities();
  assert.equal(state.gold, 20 + 5);
  assert.equal(state.goldEarnedThisEncounter, GOLD_PER_ENCOUNTER_CAP);
});

test('Shield, Guard, heal and Strength reset on encounter entry and late-game scaling applies across roles', async () => {
  startEncounter(80);
  state.turn = 'player';
  const h = state.hero;
  h.maxHp = 300;
  h.hp = 100;
  h.abilityMult = 1.5;
  h.abilities = ['shield_t1', 'heal_t1', 'strength_t1'].map(createAbility);
  for (const card of h.abilities) card.current = card.max;
  await fireReadyAbilities();
  assert.equal(h.shield, Math.round(300 * 0.05 * 1.5));
  assert.equal(h.hp, 100 + Math.round(300 * 0.08 * 1.5));
  assert.equal(h.status.strength, 0.3 * 1.5);

  startEncounter(81);
  assert.equal(h.shield, 0);
  assert.equal(h.status.guard, 0);
  assert.equal(h.status.strength, 0);
});

test('Double Attack spends another Bleed charge without repeating Strength', async () => {
  startEncounter(20);
  state.turn = 'player';
  const enemy = state.enemies[0];
  state.enemies = [enemy];
  enemy.hp = enemy.maxHp = 200;
  state.hero.atk = 18;
  state.hero.status.doubleAttack = 0.5;
  state.hero.status.doubleAttackSource = 'double_attack_t1';
  state.hero.status.strength = 0.3;
  state.hero.status.strengthSource = 'strength_t1';
  enemy.status.bleedFraction = 0.15;
  enemy.status.bleedAttacks = 3;
  enemy.status.bleedSource = 'bleed_t1';

  const hits: { origin: string; hpLost: number; bonus: number }[] = [];
  const off = onCombatEffect((event) => {
    if (event.type === 'damage') hits.push({ origin: event.origin, hpLost: event.hpLost, bonus: event.bonusDamage });
  });
  dealDamageToEnemy(enemy, 10);
  off();
  assert.deepEqual(hits, [
    { origin: 'power', hpLost: Math.round(14.95), bonus: Math.round(14.95) - 10 },
    { origin: 'double', hpLost: 6, bonus: 5 },
  ]);
  assert.equal(enemy.status.bleedAttacks, 1);
  assert.equal(state.hero.status.doubleAttack, 0);
});

test('Weak lasts for two enemy actions across ordinary handoffs', async () => {
  startEncounter(1);
  const enemy = state.enemies[0];
  enemy.hp = enemy.maxHp = 5000;
  state.hero.hp = state.hero.maxHp = 5000;
  enemy.status.weakFraction = 0.2;
  enemy.status.weakTurns = 2;
  enemy.status.weakSource = 'weak_t1';

  const weakRaws: number[] = [];
  const off = onCombatEffect((event) => {
    if (event.type === 'damage' && event.side === 'enemy') weakRaws.push(event.raw);
  });
  try {
    dealDamageToHero(10, { caster: enemy, origin: 'skull' });
    assert.deepEqual(weakRaws, [8]);
  } finally {
    off();
  }

  for (const expectedTurns of [1, 0]) {
    state.board = calmBoard();
    state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
    await attemptSwap(0, 2, 0, 3);
    assert.equal(state.turn, 'player');
    assert.equal(enemy.status.weakTurns, expectedTurns);
  }
  assert.equal(enemy.status.weakFraction, 0);
  assert.equal(enemy.status.weakSource, null);
});

test('Guard applies before rounding and shield, matching the design example', () => {
  startEncounter(1);
  state.hero.hp = state.hero.maxHp = 100;
  state.hero.shield = 6;
  state.hero.status.guard = 0.5;
  state.hero.status.guardHits = 2;
  state.hero.status.guardSource = 'guard_t2';
  let prevented = 0;
  const off = onCombatEffect((event) => { if (event.type === 'damage') prevented += event.prevented; });
  dealDamageToHero(20);
  off();
  assert.equal(state.hero.hp, 96, '20 halved to 10, minus 6 shield = 4 HP lost instead of 14');
  assert.equal(state.hero.shield, 0);
  assert.equal(prevented, 10);
});

test('Red and Blue retain fractional damage through Guard on both sides', async () => {
  for (const [id, atk, loss] of [
    ['dynamite_t1', 18, 2],
    ['skull_explosion_t1', 17, 4],
    ['chain_reaction_t1', 16, 12],
    ['snap_shot_t1', 18, 6],
  ] as const) {
    for (const enemySide of [true, false]) {
      startEncounter(1);
      const enemy = state.enemies[0];
      const caster = enemySide ? enemy : state.hero;
      const target = enemySide ? state.hero : enemy;
      state.board = filledBoard();
      state.turn = enemySide ? 'enemy' : 'player';
      caster.atk = atk;
      target.hp = target.maxHp = 200;
      await createAbility('guard_t1').execute({ caster: enemySide ? undefined : enemy });
      await createAbility(id).execute({ caster: enemySide ? enemy : undefined });
      assert.equal(target.hp, 200 - loss, id);
    }
  }
});

test('Weak spends exactly two own turns even on consecutive extra moves', async () => {
  const enemy = state.enemies[0];
  enemy.hp = 5000;
  await createAbility('weak_t3').execute({ caster: enemy });
  for (const expected of [1, 0]) {
    state.board = calmBoard();
    state.board[0].splice(0, 5, 'gold', 'gold', 'star', 'gold', 'gold');
    state.board[1][2] = 'gold';
    await attemptSwap(0, 2, 1, 2);
    assert.equal(state.turn, 'player');
    assert.equal(state.hero.status.weakTurns, expected);
  }
  assert.equal(state.hero.status.weakSource, null);
});
