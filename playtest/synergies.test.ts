import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities, POWER_DRAFT_TIER_WEIGHTS, rollPowerDraftChoices } from '../src/data/abilities';
import { choosePower, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { ABILITY_COLORS, GAME_LEVEL_CAP, MAX_HERO_POWERS } from '../src/types';

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
});

test.afterEach(() => {
  test.mock.restoreAll();
});

function setup(level = 1) {
  state.instantMode = true;
  state.maxLevelCap = null;
  startNewGame();
  if (level !== 1) startEncounter(level);
}

function calmBoard() {
  return Array.from({ length: 7 }, (_, r) =>
    Array.from({ length: 8 }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));
}

test('12 core cards cover every colour and tier with fixed costs and no variant mechanics', () => {
  const all = getAllAbilities();
  assert.equal(all.length, 12);
  assert.equal(new Set(all.map(card => card.id)).size, 12);
  assert.deepEqual([...ABILITY_COLORS], ['dynamite', 'tonic', 'cactus', 'star']);

  const expectedCosts: Record<string, number> = {
    firecracker: 7, dynamite_toss: 11, fan_hammer: 16,
    tonic_shield: 7, barrier_tonic: 11, bulwark_tonic: 15,
    dust_cloak: 6, cover: 10, ironclad_grit: 14,
    spur_jab: 7, quickdraw: 10, desperado: 15,
  };

  for (const color of ABILITY_COLORS) {
    const cards = all.filter(card => card.color === color);
    assert.equal(cards.length, 3, color);
    assert.deepEqual(cards.map(card => card.tier), [1, 2, 3], color);
  }

  for (const card of all) {
    assert.ok(Object.hasOwn(expectedCosts, card.id), `unexpected variant card ${card.id}`);
    assert.equal(card.max, expectedCosts[card.id], `${card.id} cost`);
    assert.equal('blastFocus' in card.scaling, false);
    assert.doesNotMatch(card.desc, /first cast|support|sawed-off|buckshot|gatling/i, card.id);
    assert.doesNotMatch(card.enemyDesc, /first cast|support|sawed-off|buckshot|gatling/i, card.id);
  }

  for (const id of ['firecracker', 'dynamite_toss', 'fan_hammer']) {
    const card = createAbility(id);
    assert.equal(card.scaling.blastSkullDamage, 3);
    assert.equal(card.scaling.blastOtherDamage, 1);
  }
  assert.deepEqual(POWER_DRAFT_TIER_WEIGHTS, { 1: 0.60, 2: 0.30, 3: 0.10 });
});

test('draft draws a tier first and three distinct unowned colours for each offer', () => {
  const random = Math.random;
  const values = [0.1, 0.2, 0.3, 0.05, 0.4, 0.5, 0.73, 0.6, 0.7, 0.95, 0.8, 0.9];
  let index = 0;
  Math.random = () => values[index++ % values.length];
  try {
    const offers = rollPowerDraftChoices([createAbility('firecracker')]);
    assert.equal(offers.length, 3);
    assert.equal(new Set(offers.map(card => card.id)).size, 3);
    assert.equal(new Set(offers.map(card => card.color)).size, 3);
    assert.ok(offers.every(card => card.id !== 'firecracker'));
  } finally {
    Math.random = random;
  }
});

test('level 100 ends in victory on clear and defeat on death', async () => {
  for (const died of [false, true]) {
    setup(GAME_LEVEL_CAP);
    const shot = state.hero.abilities[0];
    shot.current = shot.max;
    state.enemies.slice(1).forEach(e => e.hp = 0);
    state.enemies[0].hp = 1;
    if (died) state.hero.hp = 0;
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(state.phase, died ? 'defeat' : 'victory');
    assert.equal(state.encounter, GAME_LEVEL_CAP);
    assert.equal(state.pendingPowers.length, 0);
    assert.equal(state.pendingBounties.length, 0);
  }
});

test('adding two new colors makes keeping available after level 15 instead of 20', async () => {
  setup();
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['firecracker']);
  for (const level of [5, 10, 15, 20]) {
    startEncounter(level);
    state.enemies.forEach((enemy, index) => enemy.hp = index ? 0 : 1);
    const shot = state.hero.abilities[0];
    shot.current = shot.max;
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(state.phase, 'power_draft');
    assert.equal(state.pendingPowers.length, 3);
    state.hero.hp = 10;
    const equipped = state.hero.abilities.map(card => card.id);
    choosePower(-1);
    if (level < 15) {
      assert.equal(state.phase, 'power_draft');
      const offered = ['tonic_shield', 'dust_cloak'][level / 5 - 1];
      state.pendingPowers[0] = createAbility(offered);
      choosePower(0);
      assert.deepEqual(state.hero.abilities.map(card => card.id), [...equipped, offered]);
      assert.equal(state.hero.hp, 46);
      assert.equal(state.hero.atk, 18);
    } else {
      assert.deepEqual(state.hero.abilities.map(card => card.id), equipped);
      assert.equal(state.hero.hp, 73);
      assert.equal(state.hero.atk, level === 15 ? 21 : 24);
    }
    assert.equal(state.encounter, level + 1);
  }
});

test('draft offers three distinct colours and never offers the equipped card ID', () => {
  const cards = ['firecracker', 'spur_jab', 'dust_cloak'].map(createAbility);
  const random = Math.random;
  try {
    let draw = 0;
    Math.random = () => draw++ % 2 === 0 ? 0.05 : 0.1;
    for (let count = 1; count <= 3; count++) {
      const owned = cards.slice(0, count);
      const offers = rollPowerDraftChoices(owned);
      assert.equal(offers.length, 3);
      assert.equal(new Set(offers.map(card => card.id)).size, 3);
      assert.equal(new Set(offers.map(card => card.color)).size, 3);
      assert.ok(offers.every(card => !owned.some(o => o.id === card.id)));
    }
  } finally {
    Math.random = random;
  }
});

test('a second Red cannot fill an open slot or replace a non-Red power', () => {
  for (const full of [false, true]) {
    setup(full ? 15 : 5);
    const ids = full ? ['spur_jab', 'firecracker', 'dust_cloak'] : ['firecracker'];
    state.hero.abilities = ids.map(createAbility);
    state.hero.hp = 50;
    state.phase = 'power_draft';
    const red = createAbility('dynamite_toss');
    state.pendingPowers = [red];
    const { encounter, hero: { lv } } = state;
    choosePower(0, full ? 0 : 1);
    assert.deepEqual(state.hero.abilities.map(card => card.id), ids);
    assert.equal(state.hero.hp, 50);
    assert.equal(state.hero.lv, lv);
    assert.equal(state.encounter, encounter);
    assert.equal(state.phase, 'power_draft');
    assert.equal(state.pendingPowers[0], red);
    const slot = full ? 1 : 0;
    choosePower(0, slot);
    assert.equal(state.hero.abilities[slot], red);
    assert.equal(state.hero.abilities.length, ids.length);
    assert.equal(state.hero.hp, 86);
    assert.equal(state.encounter, encounter + 1);
    assert.equal(state.hero.lv, lv + 1);
  }
});

test('MAX_HERO_POWERS remains three', () => {
  assert.equal(MAX_HERO_POWERS, 3);
});
