import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { chargeMatchedCards, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';

function calmBoard() {
  return Array.from({ length: 7 }, (_, r) =>
    Array.from({ length: 8 }, (_, c) => (['skull', 'gold', 'cactus', 'star', 'tonic', 'dynamite'] as const)[(r * 3 + c * 2) % 6]));
}

test('simultaneous Red support applies once before blast damage in either slot order, and Strength buffs the next attack', async () => {
  const outcomes: number[] = [];
  for (const supportFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    state.enemies = [state.enemies[0]];
    state.enemies[0].hp = state.enemies[0].maxHp = 500;
    state.hero.atk = 18;
    state.hero.abilityMult = 1;
    const support = createAbility('sawed_off_dynamite');
    const blast = createAbility('firecracker');
    state.hero.abilities = supportFirst ? [support, blast] : [blast, support];
    for (const card of state.hero.abilities) card.current = card.max;
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(state.hero.powerBonuses.dynamite, 0.10);
    assert.equal(state.hero.shield, 0, 'Tier I support-only card grants no shield');
    // 2x2 = 4 gems * 4 dmg * (1 + 0.10 support) = 18.
    outcomes.push(500 - state.enemies[0].hp);
  }
  assert.deepEqual(outcomes, [18, 18]);

  // Strength cast in the same wave after a blast buffs the NEXT attack instead.
  startNewGame();
  state.instantMode = true;
  state.enemies = [state.enemies[0]];
  state.enemies[0].hp = state.enemies[0].maxHp = 500;
  state.hero.abilities = [createAbility('firecracker'), createAbility('spur_jab')];
  for (const card of state.hero.abilities) card.current = card.max;
  state.board = calmBoard();
  await fireReadyAbilities();
  assert.equal(500 - state.enemies[0].hp, 16);
  assert.equal(state.hero.status.strength, 8);
  state.board = calmBoard();
  state.hero.abilities[0].current = 7;
  await fireReadyAbilities();
  assert.equal(500 - state.enemies[0].hp, 16 + 24);
  assert.equal(state.hero.status.strength, 0);
});

test('a lethal first slot still receives and banks simultaneous support', async () => {
  startNewGame();
  state.instantMode = true;
  state.enemies = [state.enemies[0]];
  state.enemies[0].hp = 15;
  const shot = state.hero.abilities[0];
  const support = createAbility('sawed_off_dynamite');
  state.hero.abilities.push(support);
  shot.current = shot.max;
  support.current = support.max;
  state.board = calmBoard();
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.equal(state.hero.powerBonuses.dynamite, 0.10);
  assert.equal(support.current, 0);
});

test('simultaneous hero PWR boost scales Blue shield in either slot order', async () => {
  const shields: number[] = [];
  for (const boostFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    state.hero.abilityMult = 1;
    state.hero.shield = 0;
    const direct = createAbility('sawed_off');
    const boost = createAbility('sawed_off_boost_abilityMult');
    state.hero.abilities = boostFirst ? [boost, direct] : [direct, boost];
    chargeMatchedCards({ tonic: 7 });
    await fireReadyAbilities();
    assert.equal(state.hero.abilityMult, 1.2);
    shields.push(state.hero.shield);
  }
  assert.deepEqual(shields, [Math.round(18 * 1.2), Math.round(18 * 1.2)]);
});

test('simultaneous hero PWR boost applies before direct blast in either slot order', async () => {
  const damages: number[] = [];
  for (const boostFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    state.hero.abilityMult = 1;
    const target = state.enemies[0];
    target.hp = target.maxHp = 500;
    const direct = createAbility('firecracker');
    const boost = createAbility('firecracker_boost_abilityMult');
    state.hero.abilities = boostFirst ? [boost, direct] : [direct, boost];
    chargeMatchedCards({ dynamite: 7 });
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(state.hero.abilityMult, 1.2);
    damages.push(500 - target.hp);
  }
  assert.deepEqual(damages, [Math.round(4 * 4 * 1.2), Math.round(4 * 4 * 1.2)]);
});

test('simultaneous hero HP boost applies before dust_cloak heal in either slot order', async () => {
  const results: [number, number, number][] = [];
  for (const boostFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    state.hero.maxHp = 180;
    state.hero.hp = 50;
    const direct = createAbility('dust_cloak');
    const boost = createAbility('dust_cloak_boost_maxHp');
    state.hero.abilities = boostFirst ? [boost, direct] : [direct, boost];
    chargeMatchedCards({ cactus: 6 });
    await fireReadyAbilities();
    results.push([state.hero.hp, state.hero.maxHp, state.hero.provisionalHp]);
  }
  const expectedHp = 50 + 30 + Math.round(210 * 0.12);
  assert.deepEqual(results, [
    [expectedHp, 210, 30],
    [expectedHp, 210, 30],
  ]);
});

test('simultaneous enemy duel boosts apply across one enemy in either slot order without leaking to teammates', async () => {
  const potencies: number[] = [];
  for (const bleedFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    startEncounter(20);
    state.turn = 'enemy';
    const [caster] = state.enemies;
    state.enemies = [caster];
    const baseAtk = caster.atk;
    caster.abilityMult = 1;
    state.hero.hp = state.hero.maxHp = 500;
    const bleed = createAbility('desperado_tonic');
    const hammer = createAbility('fan_hammer_star');
    caster.abilities = bleedFirst ? [bleed, hammer] : [hammer, bleed];
    chargeMatchedCards({ star: bleed.max, dynamite: hammer.max });
    state.board = calmBoard();
    await fireReadyAbilities();
    assert.equal(caster.abilityMult, 1.2);
    assert.equal(caster.atk, baseAtk + 4);
    // Both fresh boosts apply across the wave before Bleed potency is calculated.
    potencies.push(state.hero.status.bleedDamage);
  }
  assert.deepEqual(potencies, [Math.round(5 * 1.2 * 1.22), Math.round(5 * 1.2 * 1.22)]);

  // Teammate boost isolation: Enemy B's boosts must not buff Enemy A's direct effect.
  startNewGame();
  state.instantMode = true;
  startEncounter(20);
  state.turn = 'enemy';
  const [attacker, booster] = state.enemies;
  state.enemies = [attacker, booster];
  state.hero.hp = state.hero.maxHp = 500;
  const baseAtk = attacker.atk;
  attacker.abilities = [createAbility('spur_jab')];
  booster.abilities = [
    createAbility('spur_jab_boost_atk'),
    createAbility('spur_jab_boost_abilityMult'),
  ];
  chargeMatchedCards({ star: 7 });
  await fireReadyAbilities();
  assert.equal(state.hero.status.strength, 0, 'hero does not receive enemy Strength');
  assert.equal(attacker.status.strength, 8);
  assert.equal(attacker.atk, baseAtk);
  assert.equal(attacker.abilityMult, 1);
  assert.equal(attacker.boostedCards.size, 0);
  assert.equal(booster.boostedCards.size, 2);
});
