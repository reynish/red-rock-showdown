import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities, POWER_SUPPORT_BONUSES, rollPowerDraftChoices } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { chooseBounty, choosePower, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { GAME_LEVEL_CAP, MAX_HERO_POWERS, type AbilityColor, type PowerBoost } from '../src/types';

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
    const stats = new Set(['nextAttack', 'nextDefense', 'abilityMult', 'maxHp']);
    for (const card of cards) {
      assert.equal([card.hasDirectEffect, card.support, card.boost].filter(Boolean).length, card.tier, card.id);
      assert.notEqual(card.support?.target, color);
      if (card.support) {
        assert.match(card.desc, /\bstage\b/i, card.id);
        assert.match(card.enemyDesc, /\bfight\b/i, card.id);
      }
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

test('support stacks through the stage boss, then expires while Hollow Points persists', async () => {
  setup(19);
  const support = createAbility('sawed_off_gold');
  state.hero.abilities = ['snap_shot', 'spur_jab', 'dust_cloak'].map(createAbility).concat(support);
  const baseline = state.enemies.map(e => e.hp);
  await support.execute();
  assert.deepEqual(state.enemies.map(e => e.hp), baseline);
  state.phase = 'bounty_draft';
  state.pendingBounties = BOUNTY_REWARDS.filter(reward => reward.id === 'hollow_points');
  chooseBounty(0);
  assert.equal(state.encounter, 20);
  assert.equal(state.hero.powerBonuses.gold, support.support!.amount);
  assert.equal(state.hero.abilityMult, 1.25);
  await support.execute();
  const expectedBonus = Math.round(support.support!.amount * 200) / 100;
  assert.equal(state.hero.powerBonuses.gold, expectedBonus);
  state.enemies.forEach((enemy, index) => enemy.hp = index ? 0 : 1);
  const shot = state.hero.abilities[0];
  shot.current = shot.max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
  assert.equal(state.hero.powerBonuses.gold, 0);
  state.pendingPowers = [createAbility('firecracker')];
  choosePower(0, 3);
  assert.equal(state.encounter, 21);
  assert.equal(state.hero.abilities.length, MAX_HERO_POWERS);
  assert.equal(state.hero.abilities[3].id, 'firecracker');
  assert.equal(state.hero.powerBonuses.gold, 0);
  assert.equal(state.hero.abilityMult, 1.25);
});

test('keeping the same powers still clears support, as does restarting within a stage', async () => {
  setup(20);
  state.hero.abilities = ['snap_shot', 'spur_jab', 'dust_cloak', 'sawed_off_gold'].map(createAbility);
  const support = state.hero.abilities[3];
  await support.execute();
  state.phase = 'power_draft';
  choosePower(-1);
  assert.equal(state.encounter, 21);
  assert.equal(state.hero.abilities[3], support);
  assert.equal(state.hero.powerBonuses.gold, 0);
  startEncounter(1);
  await support.execute();
  assert.equal(state.hero.powerBonuses.gold, support.support!.amount);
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

test('adding three new colors makes keeping available at level 20', async () => {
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
      const offered = ['spur_jab', 'dust_cloak', 'sawed_off'][level / 5 - 1];
      state.pendingPowers[0] = createAbility(offered);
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
  for (const [card, damages, totalBonus, armed] of [
    [buckshot, [27, 27, 27], 0.15, null],
    [volley, [42, 42, 42], 0.37, 0.5],
    [buckshot, [41, 27, 27], 0.52, null],
    [volley, [42, 42, 42], 0.74, null],
  ] as const) {
    const before = health();
    card.current = card.max;
    await fireReadyAbilities();
    assert.deepEqual(health(), before.map((hp, index) => hp - damages[index]));
    assert.equal(state.hero.powerBonuses.gold, totalBonus);
    assert.equal(state.hero.pendingHitBoosts.attack?.amount ?? null, armed);
    assert.equal(state.hero.pendingHitBoosts.attack?.cardId ?? null, armed === null ? null : 'gatling_volley_gold');
  }
  const before = health();
  shot.current = shot.max;
  await fireReadyAbilities();
  assert.deepEqual(health(), [before[0] - Math.round(18 * 1.65 * 1.74), ...before.slice(1)]);
  assert.equal(state.hero.pendingHitBoosts.attack, null);
});

test('catalog matches documented Tier III boost matrix, Tier II extra-card assignments, support amounts, and boost values', () => {
  const all = getAllAbilities();

  // Exact documented Tier III (source, target) -> boost.stat matrix.
  const expectedTier3Boosts: Record<AbilityColor, Partial<Record<AbilityColor, PowerBoost['stat']>>> = {
    gold: { star: 'nextAttack', cactus: 'nextDefense', tonic: 'abilityMult', dynamite: 'maxHp' },
    star: { gold: 'nextAttack', cactus: 'nextDefense', tonic: 'abilityMult', dynamite: 'maxHp' },
    cactus: { gold: 'nextAttack', star: 'nextDefense', tonic: 'abilityMult', dynamite: 'maxHp' },
    tonic: { gold: 'nextAttack', star: 'nextDefense', cactus: 'abilityMult', dynamite: 'maxHp' },
    dynamite: { gold: 'nextAttack', star: 'nextDefense', cactus: 'abilityMult', tonic: 'maxHp' },
  };

  const tier3Cards = all.filter((card) => card.tier === 3);
  assert.equal(tier3Cards.length, 20);
  for (const card of tier3Cards) {
    assert.ok(card.support && card.boost, card.id);
    assert.equal(
      card.boost.stat,
      expectedTier3Boosts[card.color][card.support.target],
      `${card.id} Tier III boost stat`,
    );
  }

  // Exact documented Tier II extra-card (directBoost, supportTarget, supportBoost) per color.
  const expectedTier2Extras: Record<
    AbilityColor,
    { directBoost: PowerBoost['stat']; supportTarget: AbilityColor; supportBoost: PowerBoost['stat'] }
  > = {
    gold: { directBoost: 'nextAttack', supportTarget: 'star', supportBoost: 'nextDefense' },
    star: { directBoost: 'nextDefense', supportTarget: 'cactus', supportBoost: 'abilityMult' },
    cactus: { directBoost: 'abilityMult', supportTarget: 'tonic', supportBoost: 'maxHp' },
    tonic: { directBoost: 'maxHp', supportTarget: 'dynamite', supportBoost: 'nextAttack' },
    dynamite: { directBoost: 'nextAttack', supportTarget: 'gold', supportBoost: 'nextDefense' },
  };

  for (const [color, expected] of Object.entries(expectedTier2Extras) as [
    AbilityColor,
    (typeof expectedTier2Extras)[AbilityColor],
  ][]) {
    const tier2 = all.filter((card) => card.tier === 2 && card.color === color);
    const directBoostCards = tier2.filter((card) => card.hasDirectEffect && !card.support && card.boost);
    const supportBoostCards = tier2.filter((card) => !card.hasDirectEffect && card.support && card.boost);
    assert.equal(directBoostCards.length, 1, `${color} Tier II direct+boost count`);
    assert.equal(supportBoostCards.length, 1, `${color} Tier II support+boost count`);
    assert.equal(directBoostCards[0].boost!.stat, expected.directBoost, `${color} Tier II directBoost`);
    assert.equal(supportBoostCards[0].support!.target, expected.supportTarget, `${color} Tier II supportTarget`);
    assert.equal(supportBoostCards[0].boost!.stat, expected.supportBoost, `${color} Tier II supportBoost`);
  }

  // Exact support amounts by tier and exact boost values across all cards.
  const expectedSupportByTier = { 1: 0.10, 2: 0.15, 3: 0.22 } as const;
  assert.deepEqual(POWER_SUPPORT_BONUSES, expectedSupportByTier);

  const expectedBoostAmounts: Record<PowerBoost['stat'], number> = {
    nextAttack: 0.5,
    nextDefense: 0.5,
    abilityMult: 0.20,
    maxHp: 30,
  };

  for (const card of all) {
    if (card.support) {
      assert.equal(card.support.amount, expectedSupportByTier[card.tier], `${card.id} support amount`);
    }
    if (card.boost) {
      assert.equal(card.boost.amount, expectedBoostAmounts[card.boost.stat], `${card.id} boost amount`);
    }
  }
});

test('equipped Gold stays eligible with one, two or three powers', () => {
  const cards = ['snap_shot', 'spur_jab', 'dust_cloak'].map(createAbility);
  const random = Math.random;
  try {
    let draw = 0;
    Math.random = () => draw++ % 2 === 0 ? 0.99 : 0;
    for (let count = 1; count <= 3; count++) {
      const owned = cards.slice(0, count);
      const offers = rollPowerDraftChoices(owned);
      assert.equal(new Set(offers.map(card => card.id)).size, 3);
      for (const offer of offers) {
        assert.equal(offer.tier, 3);
        assert.equal(offer.color, 'gold');
      }
    }
  } finally {
    Math.random = random;
  }
});

test('a second Gold cannot fill an open slot or replace a non-Gold power', () => {
  for (const full of [false, true]) {
    setup(full ? 20 : 5);
    const ids = full ? ['spur_jab', 'snap_shot', 'dust_cloak', 'sawed_off'] : ['snap_shot'];
    state.hero.abilities = ids.map(createAbility);
    state.hero.hp = 50;
    state.phase = 'power_draft';
    const gold = createAbility('snap_shot_star');
    state.pendingPowers = [gold];
    const { encounter, hero: { lv } } = state;
    choosePower(0, full ? 0 : 1);
    assert.deepEqual(state.hero.abilities.map(card => card.id), ids);
    assert.equal(state.hero.hp, 50);
    assert.equal(state.hero.lv, lv);
    assert.equal(state.encounter, encounter);
    assert.equal(state.phase, 'power_draft');
    assert.equal(state.pendingPowers[0], gold);
    const slot = full ? 1 : 0;
    choosePower(0, slot);
    assert.equal(state.hero.abilities[slot], gold);
    assert.equal(state.hero.abilities.length, ids.length);
    assert.equal(state.hero.hp, 86);
    assert.equal(state.encounter, encounter + 1);
    assert.equal(state.hero.lv, lv + 1);
  }
});
