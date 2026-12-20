import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { dealDamageToEnemy, dealDamageToHero, pickBlastOrigin, scoreBlastOrigin } from '../src/engine/actions';
import { attemptSwap, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { onCombatEffect } from '../src/engine/effects';
import { state } from '../src/engine/state';
import { COLS, ROWS, type TileType } from '../src/types';

function emptyGoldBoard(): TileType[][] {
  return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'gold' as TileType));
}

test.beforeEach(() => {
  state.instantMode = true;
  startNewGame();
});

test('Red Gold-focus and Cactus-focus variants pick the densest window with deterministic row-major tie-breaks', () => {
  const board = emptyGoldBoard();
  // Two 3x3 windows tie with 4 cactus tiles at (0,0) and (4,5); row-major picks (0,0).
  board[0][0] = 'cactus';
  board[1][1] = 'cactus';
  board[2][0] = 'cactus';
  board[0][2] = 'cactus';
  board[4][5] = 'cactus';
  board[5][6] = 'cactus';
  board[6][5] = 'cactus';
  board[5][7] = 'cactus';
  state.board = board;
  assert.deepEqual(pickBlastOrigin(3, 'cactus'), { r0: 0, c0: 0 });
  assert.equal(scoreBlastOrigin(0, 0, 3, 'cactus'), 4);

  // Single densest gold window in the bottom-right 4x4 (3,4).
  for (let r = 0; r < ROWS; r++) board[r].fill('tonic');
  board[3][4] = 'gold';
  board[4][5] = 'gold';
  board[5][6] = 'gold';
  board[6][7] = 'gold';
  assert.deepEqual(pickBlastOrigin(4, 'gold'), { r0: 3, c0: 4 });
});

test('Red fractional blast damage rounds once per target after summing captures and multipliers', async () => {
  startEncounter(20);
  state.turn = 'player';
  const enemies = state.enemies;
  for (const enemy of enemies) enemy.hp = enemy.maxHp = 500;
  state.hero.abilityMult = 1.3;
  state.hero.powerBonuses.dynamite = 0.22;
  // fan_hammer_gold_focus: 4x4 = 16 gems * 2.5 = 40 * 1.3 * 1.22 = 63.44 -> 63 per target.
  const card = createAbility('fan_hammer_gold_focus');
  state.hero.abilities = [card];
  card.current = card.max;
  state.board = emptyGoldBoard();
  await fireReadyAbilities();
  for (const enemy of enemies) assert.equal(enemy.hp, 500 - 63);
});

test('Red blasts scale from solo to packs while realized damage excludes overkill on lethal targets', async () => {
  const soloAndPack: number[] = [];
  for (const packSize of [1, 3]) {
    startEncounter(20);
    state.turn = 'player';
    state.enemies = state.enemies.slice(0, packSize);
    for (const enemy of state.enemies) enemy.hp = enemy.maxHp = 100;
    state.hero.abilities = [createAbility('firecracker')];
    state.hero.abilities[0].current = 7;
    state.board = emptyGoldBoard();
    await fireReadyAbilities();
    soloAndPack.push(state.enemies.reduce((sum, enemy) => sum + (100 - enemy.hp), 0));
  }
  assert.deepEqual(soloAndPack, [16, 48]);

  // Overkill on a 5 HP outlaw records only 5 realized damage, while a 12 HP outlaw records 8.
  startEncounter(20);
  state.turn = 'player';
  const [e0, e1] = state.enemies;
  state.enemies = [e0, e1];
  e0.hp = 5;
  e1.hp = e1.maxHp = 12;
  state.hero.abilityMult = 0.5; // 2x2 captures 4 gems at 2 damage each = 8 per enemy.
  state.hero.abilities = [createAbility('firecracker')];
  state.hero.abilities[0].current = 7;
  state.board = emptyGoldBoard();
  let realized = 0;
  let overkill = 0;
  const off = onCombatEffect((event) => {
    if (event.type === 'damage') {
      realized += event.hpLost;
      overkill += event.overkill;
    }
  });
  await fireReadyAbilities();
  off();
  assert.equal(realized, 13);
  assert.equal(overkill, 3);
});

test('Blue Guard and shield reset on encounter entry and late-game scaling applies across all four roles', async () => {
  startEncounter(80);
  state.turn = 'player';
  const h = state.hero;
  h.maxHp = 300;
  h.hp = 100;
  h.abilityMult = 1.5;
  h.powerBonuses = { dynamite: 0.3, tonic: 0.4, cactus: 0.2, star: 0.5 };
  h.abilities = ['sawed_off', 'dust_cloak', 'spur_jab'].map(createAbility);
  for (const card of h.abilities) card.current = card.max;
  await fireReadyAbilities();
  assert.equal(h.shield, Math.round(18 * 1.5 * 1.4));
  assert.equal(h.status.guard, 0.5);
  assert.equal(h.hp, 100 + Math.round(300 * 0.12 * 1.5 * 1.2));
  assert.equal(h.status.strength, Math.round(8 * 1.5 * 1.5));

  startEncounter(81);
  assert.equal(h.shield, 0);
  assert.equal(h.status.guard, 0);
  assert.equal(h.status.strength, 0);
});

test('Repeat does not recursively trigger Bleed or Strength on the repeated hit', async () => {
  startEncounter(20);
  state.turn = 'player';
  const enemy = state.enemies[0];
  state.enemies = [enemy];
  enemy.hp = enemy.maxHp = 200;
  state.hero.atk = 18;
  state.hero.status.repeat = true;
  state.hero.status.repeatSource = 'quickdraw';
  state.hero.status.strength = 6;
  state.hero.status.strengthSource = 'spur_jab';
  enemy.status.bleedDamage = 4;
  enemy.status.bleedAttacks = 3;
  enemy.status.bleedSource = 'desperado';

  const hits: { origin: string; hpLost: number; bonus: number }[] = [];
  const off = onCombatEffect((event) => {
    if (event.type === 'damage') hits.push({ origin: event.origin, hpLost: event.hpLost, bonus: event.bonusDamage });
  });
  dealDamageToEnemy(enemy, 10);
  off();
  // First hit: 10 + 6 Strength + 4 Bleed = 20 (consumes Strength and 1 Bleed stack).
  // Repeated hit: 10 flat (no Strength, no Bleed, no recursive Repeat).
  assert.deepEqual(hits, [
    { origin: 'power', hpLost: 20, bonus: 10 },
    { origin: 'repeat', hpLost: 10, bonus: 10 },
  ]);
  assert.equal(enemy.status.bleedAttacks, 2);
  assert.equal(state.hero.status.repeat, false);
});

test('Weak lasts for exact enemy turns across live handoffs and does not tick on enemy extra turns', async () => {
  startEncounter(1);
  const enemy = state.enemies[0];
  enemy.hp = enemy.maxHp = 5000;
  state.hero.hp = state.hero.maxHp = 5000;
  enemy.status.weakAmount = 5;
  enemy.status.weakTurns = 2;
  enemy.status.weakSource = 'desperado';

  const pattern: TileType[] = ['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'];
  const calm = () => Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => pattern[(r * 3 + c * 2) % pattern.length]));

  // While Weak is active, the enemy's skull hit is reduced by 5 (min 0).
  const weakRaws: number[] = [];
  const off = onCombatEffect((event) => {
    if (event.type === 'damage' && event.side === 'enemy') weakRaws.push(event.raw);
  });
  try {
    dealDamageToHero(12, { caster: enemy, origin: 'skull' });
    assert.deepEqual(weakRaws, [7]);
  } finally {
    off();
  }

  // Player passes twice without extra turns. Weak ticks once per completed enemy turn.
  for (const expectedTurns of [1, 0]) {
    state.board = calm();
    state.board[0].splice(0, 4, 'gold', 'gold', 'star', 'gold');
    await attemptSwap(0, 2, 0, 3);
    assert.equal(state.turn, 'player');
    assert.equal(enemy.status.weakTurns, expectedTurns);
  }
  assert.equal(enemy.status.weakAmount, 0);
  assert.equal(enemy.status.weakSource, null);
});

test('Guard applies before defense rounding and shield, matching the design example', () => {
  startEncounter(1);
  state.hero.hp = state.hero.maxHp = 100;
  state.hero.shield = 6;
  state.hero.status.guard = 0.5;
  state.hero.status.guardSource = 'sawed_off';
  let prevented = 0;
  const off = onCombatEffect((event) => { if (event.type === 'damage') prevented += event.prevented; });
  dealDamageToHero(20);
  off();
  assert.equal(state.hero.hp, 96, '20 halved to 10, minus 6 shield = 4 HP lost instead of 14');
  assert.equal(state.hero.shield, 0);
  assert.equal(prevented, 10);
});
