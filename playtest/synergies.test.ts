import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities, rollPowerDraftChoices } from '../src/data/abilities';
import { choosePower, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { GAME_LEVEL_CAP, MAX_HERO_POWERS } from '../src/types';

function setup(level = 1) {
  state.instantMode = true;
  state.maxLevelCap = null;
  startNewGame();
  if (level !== 1) startEncounter(level);
}

test('95 distinct cards cover every ordered pair and tier', () => {
  const all = getAllAbilities();
  const colors = new Set(all.map(card => card.color));
  assert.equal(all.length, 95);
  assert.equal(new Set(all.map(card => card.id)).size, all.length);
  assert.equal(colors.size, 5);
  for (const color of colors) {
    const cards = all.filter(card => card.color === color);
    const stats = new Set(['atk', 'defense', 'abilityMult', 'maxHp']);
    for (const card of cards) {
      assert.equal([card.hasDirectEffect, card.support, card.boost].filter(Boolean).length, card.tier, card.id);
      assert.notEqual(card.support?.target, color);
    }
    const byTier = (n: number) => cards.filter(c => c.tier === n);
    assert.deepEqual([1, 2, 3].map(n => byTier(n).length), [9, 6, 4]);
    for (const n of [1, 3]) assert.deepEqual(new Set(byTier(n).flatMap(c => c.boost ? [c.boost.stat] : [])), stats);
    assert.equal(byTier(2).filter(c => !c.hasDirectEffect).length, 1);
    assert.equal(byTier(2).filter(c => !c.support).length, 1);
    const direct = cards.filter(card => !card.support && !card.boost);
    assert.equal(direct.length, 1);
    assert.equal(direct[0].tier, 1);
    assert.equal(direct[0].hasDirectEffect, true);
    for (const target of colors) {
      if (target === color) continue;
      const partners = all.filter(card => card.color === color && card.support?.target === target && (card.tier !== 2 || card.hasDirectEffect))
        .sort((a, b) => a.tier - b.tier);
      assert.deepEqual(partners.map(card => card.tier), [1, 2, 3]);
      assert.deepEqual(partners.map(card => card.hasDirectEffect), [false, true, true]);
      assert.equal(partners[0].name, `${color.toUpperCase()} → ${target.toUpperCase()} SUPPORT`);
      const amounts = partners.map(card => card.support!.amount);
      assert.ok(amounts[0] > 0 && amounts[1] > amounts[0] && amounts[2] > amounts[1]);
    }
  }
});

test('draft draws a tier first for each of three distinct offers', () => {
  const random = Math.random;
  const values = [0.05, 0, 0.73, 0, 0.95, 0];
  let index = 0;
  Math.random = () => values[index++];
  try {
    const offers = rollPowerDraftChoices([createAbility('snap_shot')]);
    assert.equal(index, values.length);
    assert.deepEqual(offers.map(card => card.tier), [1, 2, 3]);
    assert.equal(new Set(offers.map(card => card.id)).size, 3);
    assert.ok(offers.every(card => card.id !== 'snap_shot'));
  } finally {
    Math.random = random;
  }
});

for (const supportFirst of [false, true]) {
  test(`simultaneous Gold support applies exactly once, support slot ${supportFirst ? 'first' : 'second'}`, async () => {
    setup();
    const direct = createAbility('snap_shot');
    const support = createAbility('sawed_off_gold');
    const expectedBonus = support.support!.amount;
    const target = state.enemies[0];
    target.hp = target.maxHp = 5000;
    state.hero.abilities = supportFirst ? [support, direct] : [direct, support];
    for (const card of state.hero.abilities) card.current = card.max;
    await fireReadyAbilities();
    assert.equal(state.hero.powerBonuses.gold, expectedBonus);
    assert.equal(5000 - target.hp, Math.round(state.hero.atk * 1.65 * (1 + expectedBonus)));
  });
}

test('support-only casts do no damage and their bonus survives replacement and resets with the run', async () => {
  setup(20);
  const support = createAbility('sawed_off_gold');
  const baseline = state.enemies.map(e => e.hp);
  await support.execute();
  await support.execute();
  assert.deepEqual(state.enemies.map(e => e.hp), baseline);
  const expectedBonus = Math.round(support.support!.amount * 200) / 100;
  assert.equal(state.hero.powerBonuses.gold, expectedBonus);
  state.hero.abilities = ['snap_shot', 'spur_jab', 'dust_cloak'].map(createAbility).concat(support);
  state.pendingPowers = [createAbility('firecracker')];
  state.phase = 'power_draft';
  choosePower(0, 3);
  assert.equal(state.encounter, 21);
  assert.equal(state.hero.abilities.length, MAX_HERO_POWERS);
  assert.equal(state.hero.abilities[3].id, 'firecracker');
  assert.equal(state.hero.powerBonuses.gold, expectedBonus);
  startNewGame();
  assert.equal(state.hero.powerBonuses.gold, 0);
});

test('level 100 ends in victory on clear and defeat on death', async () => {
  for (const died of [false, true]) {
    setup(GAME_LEVEL_CAP);
    const shot = state.hero.abilities[0];
    shot.current = shot.max;
    state.enemies.slice(1).forEach(e => e.hp = 0);
    state.enemies[0].hp = 1;
    if (died) state.hero.hp = 0;
    await fireReadyAbilities();
    assert.equal(state.phase, died ? 'defeat' : 'victory');
    assert.equal(state.encounter, GAME_LEVEL_CAP);
    assert.equal(state.pendingPowers.length, 0);
    assert.equal(state.pendingBounties.length, 0);
  }
});

test('stage clears add three slots before keeping becomes available at level 20', async () => {
  setup();
  assert.deepEqual(state.hero.abilities.map(card => card.id), ['snap_shot']);
  for (const level of [5, 10, 15, 20]) {
    startEncounter(level);
    state.enemies.forEach((enemy, index) => enemy.hp = index ? 0 : 1);
    const shot = state.hero.abilities[0];
    shot.current = shot.max;
    await fireReadyAbilities();
    assert.equal(state.phase, 'power_draft');
    assert.equal(state.pendingPowers.length, 3);
    state.hero.hp = 10;
    const equipped = state.hero.abilities.map(card => card.id);
    choosePower(-1);
    if (level < 20) {
      assert.equal(state.phase, 'power_draft');
      const offered = state.pendingPowers[0].id;
      choosePower(0);
      assert.deepEqual(state.hero.abilities.map(card => card.id), [...equipped, offered]);
      assert.equal(state.hero.hp, 46);
      assert.equal(state.hero.atk, 18);
    } else {
      assert.deepEqual(state.hero.abilities.map(card => card.id), equipped);
      assert.equal(state.hero.hp, 73);
      assert.equal(state.hero.atk, 21);
    }
    assert.equal(state.encounter, level + 1);
  }
});

test('Tier II and III Tonic → Gold hit the whole wave and stack Gold damage across tiers', async () => {
  setup(20);
  const shot = state.hero.abilities[0];
  const buckshot = createAbility('buckshot_gold');
  const volley = createAbility('gatling_volley_gold');
  state.hero.abilities = [shot, buckshot, volley];
  assert.equal(state.enemies.length, 3);
  // Keep every target alive for all four volleys regardless of campaign tuning.
  for (const enemy of state.enemies) enemy.hp = enemy.maxHp = 500;
  const health = () => state.enemies.map(enemy => enemy.hp);
  for (const [card, damage, totalBonus] of [
    [buckshot, 27, 0.15],
    [volley, 52, 0.37],
    [buckshot, 33, 0.52],
    [volley, 52, 0.74],
  ] as const) {
    const before = health();
    card.current = card.max;
    await fireReadyAbilities();
    assert.deepEqual(health(), before.map(hp => hp - damage));
    assert.equal(state.hero.powerBonuses.gold, totalBonus);
  }
  const before = health();
  shot.current = shot.max;
  await fireReadyAbilities();
  assert.deepEqual(health(), [before[0] - Math.round(22 * 1.65 * 1.74), ...before.slice(1)]);
});
