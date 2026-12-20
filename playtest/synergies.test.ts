import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities, POWER_SUPPORT_BONUSES, rollPowerDraftChoices } from '../src/data/abilities';
import { BOUNTY_REWARDS } from '../src/data/bounties';
import { chooseBounty, choosePower, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { ABILITY_COLORS, GAME_LEVEL_CAP, MAX_HERO_POWERS, type AbilityColor, type PowerBoost } from '../src/types';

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

test('76 distinct cards cover every ordered pair and tier across four colors', () => {
  const all = getAllAbilities();
  const colors = new Set(all.map(card => card.color));
  assert.equal(all.length, 76);
  assert.equal(new Set(all.map(card => card.id)).size, all.length);
  assert.equal(colors.size, 4);
  for (const color of colors) {
    const cards = all.filter(card => card.color === color);
    const stats = new Set(['atk', 'defense', 'abilityMult', 'maxHp']);
    for (const card of cards) {
      const properties = [card.hasDirectEffect, card.support, card.boost].filter(Boolean).length;
      if (!card.support && !card.boost) assert.equal(properties, 1, `${card.id} standalone direct`);
      else assert.equal(properties, card.tier, card.id);
      assert.notEqual(card.support?.target, color);
      if (card.support) {
        assert.match(card.desc, /\bstage\b/i, card.id);
        assert.match(card.enemyDesc, /\bfight\b/i, card.id);
      }
    }
    const byTier = (n: number) => cards.filter(c => c.tier === n);
    const focusVariants = color === 'dynamite' ? 2 : 0;
    assert.deepEqual([1, 2, 3].map(n => byTier(n).length), [8, 6 + focusVariants, 4 + focusVariants]);
    assert.deepEqual(new Set(byTier(1).flatMap(c => c.boost ? [c.boost.stat] : [])), stats);
    assert.equal(new Set(byTier(3).flatMap(c => c.boost ? [c.boost.stat] : [])).size, 3);
    assert.equal(byTier(2).filter(c => !c.hasDirectEffect).length, 1);
    assert.equal(byTier(2).filter(c => !c.support).length, 2 + focusVariants);
    const direct = cards.filter(card => !card.support && !card.boost && card.tier === 1);
    assert.equal(direct.length, 1);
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

test('draft draws a tier first and three distinct productive colours for each offer', () => {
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

for (const supportFirst of [false, true]) {
  test(`simultaneous Red support applies exactly once, support slot ${supportFirst ? 'first' : 'second'}`, async () => {
    setup();
    const direct = createAbility('firecracker');
    const support = createAbility('sawed_off_dynamite');
    const expectedBonus = support.support!.amount;
    const target = state.enemies[0];
    target.hp = target.maxHp = 5000;
    state.hero.abilities = supportFirst ? [support, direct] : [direct, support];
    for (const card of state.hero.abilities) card.current = card.max;
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(state.hero.powerBonuses.dynamite, expectedBonus);
    assert.equal(5000 - target.hp, Math.round(16 * (1 + expectedBonus)));
  });
}

test('support stacks through the stage boss, then expires while Hollow Points persists', async () => {
  setup(19);
  const support = createAbility('sawed_off_dynamite');
  state.hero.abilities = ['firecracker', 'spur_jab'].map(createAbility).concat(support);
  const baseline = state.enemies.map(e => e.hp);
  await support.execute();
  assert.deepEqual(state.enemies.map(e => e.hp), baseline);
  state.phase = 'bounty_draft';
  state.pendingBounties = BOUNTY_REWARDS.filter(reward => reward.id === 'hollow_points');
  chooseBounty(0);
  assert.equal(state.encounter, 20);
  assert.equal(state.hero.powerBonuses.dynamite, support.support!.amount);
  assert.equal(state.hero.abilityMult, 1.25);
  await support.execute();
  const expectedBonus = Math.round(support.support!.amount * 200) / 100;
  assert.equal(state.hero.powerBonuses.dynamite, expectedBonus);
  state.enemies.forEach((enemy, index) => enemy.hp = index ? 0 : 1);
  const shot = state.hero.abilities[0];
  shot.current = shot.max;
  state.board = calmBoard();
  await fireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
  assert.equal(state.hero.powerBonuses.dynamite, 0);
  state.pendingPowers = [createAbility('dynamite_toss')];
  choosePower(0, 0);
  assert.equal(state.encounter, 21);
  assert.equal(state.hero.abilities.length, MAX_HERO_POWERS);
  assert.equal(state.hero.abilities[0].id, 'dynamite_toss');
  assert.equal(state.hero.powerBonuses.dynamite, 0);
  assert.equal(state.hero.abilityMult, 1.25);
});

test('keeping the same powers still clears support, as does restarting within a stage', async () => {
  setup(20);
  state.hero.abilities = ['firecracker', 'spur_jab', 'sawed_off_dynamite'].map(createAbility);
  const support = state.hero.abilities[2];
  await support.execute();
  state.phase = 'power_draft';
  choosePower(-1);
  assert.equal(state.encounter, 21);
  assert.equal(state.hero.abilities[2], support);
  assert.equal(state.hero.powerBonuses.dynamite, 0);
  startEncounter(1);
  await support.execute();
  assert.equal(state.hero.powerBonuses.dynamite, support.support!.amount);
  startNewGame();
  assert.equal(state.hero.powerBonuses.dynamite, 0);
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
      const offered = ['sawed_off', 'dust_cloak'][level / 5 - 1];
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

test('Tier II and III Blue → Red stack Red blast support while Blue support scales shields', async () => {
  setup(20);
  const shot = state.hero.abilities[0];
  const buckshot = createAbility('buckshot_dynamite');
  const volley = createAbility('gatling_volley_dynamite');
  const tonicSupport = createAbility('firecracker_tonic');
  state.hero.abilities = [shot, buckshot, volley];
  assert.equal(state.enemies.length, 3);
  for (const enemy of state.enemies) enemy.hp = enemy.maxHp = 500;
  state.hero.shield = 0;
  const health = () => state.enemies.map(enemy => enemy.hp);
  for (const [card, shieldGain, totalRedBonus] of [
    [buckshot, 39, 0.15],
    [volley, 72, 0.37],
    [buckshot, 46, 0.52],
    [volley, 84, 0.74],
  ] as const) {
    const shieldBefore = state.hero.shield;
    card.current = card.max;
    tonicSupport.current = tonicSupport.max;
    await tonicSupport.execute();
    await fireReadyAbilities();
    assert.equal(state.hero.shield, shieldBefore + shieldGain);
    assert.equal(state.hero.powerBonuses.dynamite, totalRedBonus);
  }
  const before = health();
  shot.current = shot.max;
  state.board = calmBoard();
  await fireReadyAbilities();
  const blast = Math.round(16 * 1.74);
  assert.deepEqual(health(), before.map(hp => hp - blast));
});

test('catalog matches documented Tier III boost matrix, Tier II extra-card assignments, support amounts, and boost values', () => {
  const all = getAllAbilities();

  const expectedTier3Boosts: Record<AbilityColor, Partial<Record<AbilityColor, PowerBoost['stat']>>> = {
    dynamite: { tonic: 'atk', cactus: 'defense', star: 'abilityMult' },
    tonic: { dynamite: 'defense', cactus: 'abilityMult', star: 'maxHp' },
    cactus: { dynamite: 'abilityMult', tonic: 'maxHp', star: 'atk' },
    star: { dynamite: 'maxHp', tonic: 'atk', cactus: 'defense' },
  };

  const tier3Cards = all.filter((card) => card.tier === 3 && card.support && card.boost);
  assert.equal(tier3Cards.length, 12);
  for (const card of tier3Cards) {
    assert.equal(
      card.boost!.stat,
      expectedTier3Boosts[card.color][card.support!.target],
      `${card.id} Tier III boost stat`,
    );
  }

  const expectedTier2Extras: Record<
    AbilityColor,
    { directBoost: PowerBoost['stat']; supportTarget: AbilityColor; supportBoost: PowerBoost['stat'] }
  > = {
    dynamite: { directBoost: 'atk', supportTarget: 'cactus', supportBoost: 'defense' },
    tonic: { directBoost: 'defense', supportTarget: 'star', supportBoost: 'abilityMult' },
    cactus: { directBoost: 'abilityMult', supportTarget: 'dynamite', supportBoost: 'maxHp' },
    star: { directBoost: 'maxHp', supportTarget: 'tonic', supportBoost: 'atk' },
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

  const expectedSupportByTier = { 1: 0.10, 2: 0.15, 3: 0.22 } as const;
  assert.deepEqual(POWER_SUPPORT_BONUSES, expectedSupportByTier);

  const expectedBoostAmounts: Record<PowerBoost['stat'], number> = {
    atk: 4,
    defense: 0.10,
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
    const red = createAbility('dynamite_toss_star');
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

test('ABILITY_COLORS has exactly four entries in canonical order', () => {
  assert.deepEqual([...ABILITY_COLORS], ['dynamite', 'tonic', 'cactus', 'star']);
});
