import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { chargeMatchedCards, fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { state } from '../src/engine/state';

test('Desperado can charge a support in an earlier slot without a second cast', async () => {
  startNewGame();
  state.instantMode = true;
  state.enemies[0].hp = 500;
  const support = createAbility('sawed_off_gold');
  const star = createAbility('desperado_tonic');
  const shot = createAbility('snap_shot');
  state.hero.abilities = [support, star, shot];
  support.current = support.max - 3;
  star.current = star.max;
  shot.current = shot.max - 3;
  await fireReadyAbilities();
  assert.deepEqual(state.hero.abilities.map(a => a.current), [0, 0, 0]);
  assert.equal(state.hero.powerBonuses.gold, 0.10);
  assert.equal(state.hero.powerBonuses.tonic, 0.22);
  assert.equal(state.enemies[0].hp, 500 - Math.round(18 * 2.2 * 1.2) - Math.round(18 * 1.65 * 1.2 * 1.10));
});

test('a lethal first slot still receives and banks simultaneous support', async () => {
  startNewGame();
  state.instantMode = true;
  state.enemies = [state.enemies[0]];
  state.enemies[0].hp = 32;
  const shot = state.hero.abilities[0];
  const support = createAbility('sawed_off_gold');
  state.hero.abilities.push(support);
  shot.current = shot.max;
  support.current = support.max;
  await fireReadyAbilities();
  assert.equal(state.phase, 'bounty_draft');
  assert.equal(state.hero.powerBonuses.gold, 0.10);
  assert.equal(support.current, 0);
});

test('simultaneous hero ATK boost applies before snap_shot in either slot order', async () => {
  const damages: number[] = [];
  for (const boostFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    state.hero.atk = 18;
    const target = state.enemies[0];
    target.hp = target.maxHp = 500;
    const direct = createAbility('snap_shot');
    const boost = createAbility('snap_shot_boost_atk');
    state.hero.abilities = boostFirst ? [boost, direct] : [direct, boost];
    chargeMatchedCards({ gold: 6 });
    await fireReadyAbilities();
    assert.equal(state.hero.atk, 22);
    damages.push(500 - target.hp);
  }
  assert.deepEqual(damages, [36, 36]);
});

test('simultaneous hero PWR boost applies before direct attack in either slot order', async () => {
  const damages: number[] = [];
  for (const boostFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    state.hero.atk = 18;
    const target = state.enemies[0];
    target.hp = target.maxHp = 500;
    const direct = createAbility('snap_shot');
    const boost = createAbility('snap_shot_boost_abilityMult');
    state.hero.abilities = boostFirst ? [boost, direct] : [direct, boost];
    chargeMatchedCards({ gold: 6 });
    await fireReadyAbilities();
    assert.equal(state.hero.abilityMult, 1.2);
    damages.push(500 - target.hp);
  }
  assert.deepEqual(damages, [Math.round(18 * 1.65 * 1.2), Math.round(18 * 1.65 * 1.2)]);
});

test('simultaneous hero HP boost applies before dust_cloak heal in either slot order', async () => {
  const results: [number, number, number, number][] = [];
  for (const boostFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    state.hero.maxHp = 180;
    state.hero.hp = 50;
    state.hero.shield = 0;
    const direct = createAbility('dust_cloak');
    const boost = createAbility('dust_cloak_boost_maxHp');
    state.hero.abilities = boostFirst ? [boost, direct] : [direct, boost];
    chargeMatchedCards({ cactus: 6 });
    await fireReadyAbilities();
    results.push([state.hero.hp, state.hero.maxHp, state.hero.provisionalHp, state.hero.shield]);
  }
  const expectedHp = 50 + 30 + Math.round(210 * 0.12);
  assert.deepEqual(results, [
    [expectedHp, 210, 30, 18],
    [expectedHp, 210, 30, 18],
  ]);
});

test('simultaneous enemy duel boosts apply across one enemy in either slot order without leaking to teammates', async () => {
  const damages: number[] = [];
  for (const highNoonFirst of [false, true]) {
    startNewGame();
    state.instantMode = true;
    startEncounter(20);
    state.turn = 'enemy';
    const [caster] = state.enemies;
    state.enemies = [caster];
    caster.atk = 20;
    caster.abilityMult = 1;
    state.hero.hp = state.hero.maxHp = 500;
    const volley = createAbility('gatling_volley_gold');
    const highNoon = createAbility('high_noon_tonic');
    caster.abilities = highNoonFirst ? [highNoon, volley] : [volley, highNoon];
    chargeMatchedCards({ tonic: volley.max, gold: highNoon.max });
    await fireReadyAbilities();
    assert.equal(caster.atk, 24);
    assert.equal(caster.abilityMult, 1.2);
    damages.push(500 - state.hero.hp);
  }
  const expected = Math.round(24 * 2.35 * (1.2 * 1.22)) + Math.round(24 * 3.8 * (1.2 * 1.22));
  assert.deepEqual(damages, [expected, expected]);

  // Teammate boost isolation: Enemy B's boosts must not buff Enemy A's direct attack.
  startNewGame();
  state.instantMode = true;
  startEncounter(20);
  state.turn = 'enemy';
  const [attacker, booster] = state.enemies;
  state.enemies = [attacker, booster];
  attacker.atk = 20;
  attacker.abilityMult = 1;
  booster.atk = 20;
  booster.abilityMult = 1;
  state.hero.hp = state.hero.maxHp = 500;
  attacker.abilities = [createAbility('snap_shot')];
  booster.abilities = [
    createAbility('snap_shot_boost_atk'),
    createAbility('snap_shot_boost_abilityMult'),
  ];
  chargeMatchedCards({ gold: 6 });
  await fireReadyAbilities();
  assert.equal(500 - state.hero.hp, Math.round(20 * 1.65));
  assert.equal(attacker.atk, 20);
  assert.equal(attacker.abilityMult, 1);
  assert.equal(attacker.boostedCards.size, 0);
  assert.equal(booster.atk, 24);
  assert.equal(booster.abilityMult, 1.2);
  assert.equal(booster.boostedCards.size, 2);
});
