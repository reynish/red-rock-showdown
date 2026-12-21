import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { chargeMatchedCards, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { onCombatEffect } from '../src/engine/effects';
import { state } from '../src/engine/state';
import { COLS, ROWS, type TileType } from '../src/types';

function calmBoard() {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));
}

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  startNewGame();
  state.instantMode = true;
});

test.afterEach(() => {
  test.mock.restoreAll();
});

test('slot order no longer changes shield, heal or blast totals without support or first-cast boosts', async () => {
  const outcomes: unknown[] = [];
  for (const reverse of [false, true]) {
    startEncounter(20);
    state.turn = 'player';
    state.hero.maxHp = 200;
    state.hero.hp = 80;
    state.hero.shield = 0;
    state.enemies.forEach(e => { e.hp = e.maxHp = 500; });
    const trio = ['dynamite_t1', 'shield_t1', 'heal_t1'].map(createAbility);
    state.hero.abilities = reverse ? [...trio].reverse() : trio;
    for (const card of state.hero.abilities) card.current = card.max;
    state.board = calmBoard();
    await fireReadyAbilities();
    outcomes.push([
      state.enemies.map(e => 500 - e.hp),
      state.hero.shield,
      state.hero.hp,
      state.hero.status.guard,
    ]);
  }
  assert.deepEqual(outcomes[0], outcomes[1]);
  // Calm-board 2x2 blast: 1 skull + 3 others = 18 * 0.30 = 5.4 -> 5 per enemy;
  // shield 5% of 200 = 10; heal 8% of 200 = 16.
  assert.deepEqual(outcomes[0], [[5, 5, 5], 10, 96, 0]);
});

test('Purple Strength buffs a same-wave blast only when cast before it in slot order', async () => {
  for (const strengthFirst of [true, false]) {
    startNewGame();
    state.instantMode = true;
    state.enemies = [state.enemies[0]];
    state.enemies[0].hp = state.enemies[0].maxHp = 500;
    const jab = createAbility('strength_t1');
    const blast = createAbility('dynamite_t1');
    state.hero.abilities = strengthFirst ? [jab, blast] : [blast, jab];
    for (const card of state.hero.abilities) card.current = card.max;
    state.board = calmBoard();
    await fireReadyAbilities();
    if (strengthFirst) {
      assert.equal(500 - state.enemies[0].hp, 7, 'Strength applies to the blast that resolves after it: 5.4 * 1.3 = 7.02 -> 7');
      assert.equal(state.hero.status.strength, 0);
    } else {
      assert.equal(500 - state.enemies[0].hp, 5);
      assert.equal(state.hero.status.strength, 0.3, 'Strength cast after the blast waits for the next attack');
      state.board = calmBoard();
      state.hero.abilities[0].current = 7;
      await fireReadyAbilities();
      assert.equal(500 - state.enemies[0].hp, 5 + 7);
      assert.equal(state.hero.status.strength, 0);
    }
  }
});

test('Red self-charge from captured dynamite is bounded to one cast per pass on both sides', async () => {
  for (const side of ['player', 'enemy'] as const) {
    startEncounter(20);
    state.turn = side;
    if (side === 'enemy') state.enemies = [state.enemies[0]];
    const caster = side === 'player' ? state.hero : state.enemies[0];
    const target = side === 'player' ? state.enemies[0] : state.hero;
    target.hp = target.maxHp = 5000;
    const hammer = createAbility('dynamite_t3');
    caster.abilities = [hammer];
    hammer.current = hammer.max;
    // Full 4x4 window captures 16 dynamite, exactly Dynamite III's cost of 16.
    state.board = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'dynamite' as TileType));

    let casts = 0;
    const off = onCombatEffect(event => { if (event.type === 'cast' && event.cardId === 'dynamite_t3') casts++; });
    try {
      await fireReadyAbilities();
    } finally {
      off();
    }
    assert.equal(casts, 1, `${side} Dynamite III fires once despite refilling its full cost`);
    assert.equal(hammer.current, 16, 'captured charge carries over after resetting to zero');

    state.board = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => 'dynamite' as TileType));
    const second = await (async () => {
      let n = 0;
      const stop = onCombatEffect(event => { if (event.type === 'cast' && event.cardId === 'dynamite_t3') n++; });
      try { await fireReadyAbilities(); } finally { stop(); }
      return n;
    })();
    assert.equal(second, 1, 'next pass still fires at most once');
    assert.equal(hammer.current, 16);
  }
});

test('tiles captured by a Red blast ready other colours in the next pass in slot order', async () => {
  for (const shieldFirst of [false, true]) {
    startEncounter(20);
    state.turn = 'player';
    state.hero.shield = 0;
    const blast = createAbility('dynamite_t1');
    const shot = createAbility('snap_shot_t1');
    shot.current = 4;
    state.hero.abilities = shieldFirst ? [shot, blast] : [blast, shot];
    blast.current = blast.max;
    state.enemies.forEach(e => { e.hp = e.maxHp = 500; });
    state.board = calmBoard();
    // Top-left 2x2 has 1 skull (ties for densest, wins row-major) and 3 tonic -> 3 tonic charge.
    state.board[0][0] = 'skull';
    state.board[0][1] = 'tonic';
    state.board[1][0] = 'tonic';
    state.board[1][1] = 'tonic';
    await fireReadyAbilities();
    // Blast 18 * (0.15 + 3*0.05) = 5.4 -> 5; captured tonic readies Snap Shot in the next pass (10 dmg).
    assert.equal(state.enemies[0].hp, 500 - 5 - Math.round(18 * 0.55));
    assert.equal(shot.current, 2, 'firing at 7/5 leaves 2 charge capped below max');
  }
});

test('enemy Red blast capture charge readies an ally Purple power on the next pass', async () => {
  startEncounter(20);
  state.turn = 'enemy';
  const [kid, hunter] = state.enemies;
  state.enemies = [kid, hunter];
  state.hero.hp = state.hero.maxHp = 500;
  kid.abilities = [createAbility('dynamite_t1')];
  kid.abilities[0].current = 7;
  hunter.abilities = [createAbility('strength_t1')];
  hunter.abilities[0].current = 1;
  state.board = calmBoard();
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) state.board[r][c] = 'star';
  state.board[0][0] = 'skull';
  await fireReadyAbilities();
  assert.equal(hunter.status.strength, 0.3, 'ally outlaw Star card charged by captured stars');
  assert.equal(state.hero.hp, 500 - Math.round(kid.atk * (0.15 + 3 * 0.05)), 'blast deals 15% of the kid ATK for the skull + 5% for each of 3 stars');
  assert.equal(state.gold, 0, 'enemy captures never award player gold');
});

test('simultaneous enemy Purple statuses stay isolated to each caster', async () => {
  startEncounter(20);
  state.turn = 'enemy';
  const [attacker, debuffer] = state.enemies;
  state.enemies = [attacker, debuffer];
  state.hero.hp = state.hero.maxHp = 500;
  attacker.abilities = [createAbility('strength_t1')];
  debuffer.abilities = [createAbility('bleed_t1')];
  chargeMatchedCards({ star: 15 });
  await fireReadyAbilities();
  assert.equal(state.hero.status.strength, 0, 'hero does not receive enemy Strength');
  assert.equal(attacker.status.strength, 0.3);
  assert.equal(debuffer.status.strength, 0);
  assert.equal(state.hero.status.bleedFraction, 0.15);
  assert.equal(state.hero.status.bleedAttacks, 3);
  assert.equal(attacker.status.bleedAttacks, 0);
});

test('a lethal first slot still charges from its own blast captures before draft cleanup', async () => {
  startNewGame();
  state.instantMode = true;
  state.enemies = [state.enemies[0]];
  state.enemies[0].hp = 8;
  const shot = state.hero.abilities[0];
  const snap = createAbility('snap_shot_t1');
  snap.current = 4;
  state.hero.abilities.push(snap);
  shot.current = shot.max;
  state.board = calmBoard();
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) state.board[r][c] = 'tonic';
  state.board[0][0] = 'skull';
  state.board[0][1] = 'skull';
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.equal(snap.current, 1, 'captured tonic charged Snap Shot to 6 before the encounter ended; it fired once (10 dmg kills the 8 HP outlaw)');
});

test('a lethal opening card spends the ready wave but only its own execution counts', async () => {
  state.hero.abilities = ['snap_shot_t1', 'guard_t3'].map(createAbility);
  for (const c of state.hero.abilities) c.current = c.max;
  state.enemies[0].hp = 1;
  const events: string[] = [];
  const off = onCombatEffect(e => {
    if (e.type === 'ready' || e.type === 'cast') events.push(e.type + ' ' + e.cardId);
  });
  try { await fireReadyAbilities(); } finally { off(); }
  assert.deepEqual(events, ['ready snap_shot_t1', 'ready guard_t3', 'cast snap_shot_t1']);
  assert.equal(state.hero.abilities[1].current, 0);
});
