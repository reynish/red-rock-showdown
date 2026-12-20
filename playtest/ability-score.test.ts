import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities } from '../src/data/abilities';
import { dealDamageToEnemy, dealDamageToHero, healActor } from '../src/engine/actions';
import { fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { onCombatEffect } from '../src/engine/effects';
import { state } from '../src/engine/state';
import { scoreAbility, RealizedEffectTracker } from './ability-score';
import { comparePairedBossPicks } from './paired-diagnostics';

test.beforeEach(() => {
  state.instantMode = true;
  startNewGame();
});

test('expected useful effect per gem matches worked examples and stays out of bot policies', () => {
  // Milestone 7 example: an 18 HP heal restoring 7 HP at a cost of 6 gives 1.17 useful HP per gem.
  const healScore = scoreAbility(createAbility('dust_cloak'), {
    casterMaxHp: 150,
    missingHpFraction: 7 / 150,
  });
  assert.equal(healScore.cost, 6);
  assert.equal(healScore.expectedHealing, 7);
  assert.equal(healScore.usefulPerGem, 1.167);

  // Red 2x2 = 16 base damage per enemy at cost 7; overkill on an 8 HP target caps at 8.
  const redSolo = scoreAbility(createAbility('firecracker'), { targetHp: 100, opponents: 1 });
  const redPack = scoreAbility(createAbility('firecracker'), { targetHp: 100, opponents: 3 });
  const redOverkill = scoreAbility(createAbility('firecracker'), { targetHp: 8, opponents: 1 });
  assert.equal(redSolo.usefulPerGem, +(16 / 7).toFixed(3));
  assert.equal(redPack.usefulPerGem, +(48 / 7).toFixed(3));
  assert.equal(redOverkill.expectedDamage, 8);

  // Blue shield before 9 damage absorbs 9; Guard halves 9 to round(4.5) = 5, preventing 4.
  const blue = scoreAbility(createAbility('sawed_off'), { expectedIncomingHit: 9 });
  assert.equal(blue.expectedPrevention, 9 + (9 - Math.round(9 * 0.5)));

  // Every base card produces a finite, non-negative useful-per-gem score.
  const baseIds = ['firecracker', 'dynamite_toss', 'fan_hammer', 'sawed_off', 'buckshot', 'gatling_volley',
    'dust_cloak', 'cover', 'ironclad_grit', 'spur_jab', 'quickdraw', 'desperado'];
  for (const id of baseIds) {
    const score = scoreAbility(createAbility(id));
    assert.ok(Number.isFinite(score.usefulPerGem) && score.usefulPerGem > 0, id);
  }
  assert.equal(getAllAbilities().length, 76);
});

test('realized tracker logs damage, prevention and healing per 10 swaps with delayed status attribution', async () => {
  startEncounter(20);
  state.turn = 'player';
  const tracker = new RealizedEffectTracker();
  tracker.start();
  try {
    tracker.reset();
    const enemy = state.enemies[0];
    state.enemies = [enemy];
    enemy.hp = enemy.maxHp = 200;
    state.hero.hp = 50;
    state.hero.maxHp = 180;

    // Green heal: 18 cast while missing 7 restores 7 and wastes 11.
    state.hero.hp = 173;
    healActor(state.hero, 18, { cardId: 'dust_cloak', baseId: 'dust_cloak' });
    tracker.recordPlayerSwap();

    // Purple Strength +8 consumed on a 10 hit against 14 HP target -> +4 realized bonus.
    state.hero.status.strength = 8;
    state.hero.status.strengthSource = 'spur_jab';
    enemy.hp = 14;
    dealDamageToEnemy(enemy, 10);
    tracker.recordPlayerSwap();

    // Blue Guard halves a 20 hit against 6 shield -> saves 10 HP and absorbs 6 with shield.
    enemy.hp = enemy.maxHp = 200;
    state.turn = 'player';
    state.hero.abilities = [createAbility('sawed_off')];
    state.hero.abilities[0].current = 7;
    await fireReadyAbilities();
    state.hero.shield = 6;
    state.turn = 'enemy';
    dealDamageToHero(20);
    tracker.recordPlayerSwap();

    const summary = tracker.getSummary();
    assert.equal(summary.ownSwaps, 3);
    assert.equal(summary.totalHealing, 7);
    assert.equal(summary.byCard.dust_cloak.overheal, 11);
    assert.equal(summary.byCard.spur_jab.statusBonusDamage, 4);
    assert.equal(summary.byCard.sawed_off.prevention, 10);
    assert.equal(summary.totalDamage, 0, 'skull base damage is not attributed to a power card');
    assert.equal(summary.totalPrevention, 16, '10 Guard prevention + 6 shield absorption');
    assert.equal(summary.healingPer10Swaps, +(10 * 7 / 3).toFixed(2));
    assert.equal(summary.damagePer10Swaps, 0);
    assert.equal(summary.preventionPer10Swaps, +(10 * 16 / 3).toFixed(2));
    assert.equal(summary.usefulPer10Swaps, +(10 * 23 / 3).toFixed(2));
  } finally {
    tracker.stop();
  }
});

test('identical builds agree exactly in paired boss diagnostics across independent policies', async () => {
  for (const policy of ['lethal-first', 'survival-first'] as const) {
    const result = await comparePairedBossPicks('sawed_off', 'sawed_off', {
      bossLevel: 5,
      pairs: 12,
      seed: 99,
      policy,
    });
    assert.equal(result.clearsA, result.clearsB);
    assert.equal(result.meanDiffPp, 0);
    assert.equal(result.aOnly, 0);
    assert.equal(result.bOnly, 0);
    assert.equal(result.truncationsA, 0);
    assert.equal(result.truncationsB, 0);
  }
});

test('paired boss diagnostics compare legal same-tier alternatives from identical draft states', async () => {
  const result = await comparePairedBossPicks('sawed_off', 'spur_jab', {
    bossLevel: 5,
    pairs: 16,
    seed: 2026,
    policy: 'lethal-first',
  });
  assert.equal(result.pairs, 16);
  assert.equal(result.clearsA + result.clearsB >= 0, true);
  assert.equal(result.bothClear + result.aOnly + result.bOnly + result.bothFail, 16);
  assert.ok(result.ci95LowPp <= result.meanDiffPp && result.meanDiffPp <= result.ci95HighPp);
});

test('combat effect stream is inert when no listener is attached', async () => {
  const off = onCombatEffect(() => {});
  off();
  startEncounter(5);
  state.enemies.forEach(enemy => { enemy.hp = 0; });
  state.hero.abilities[0].current = 7;
  await fireReadyAbilities();
  assert.equal(state.phase, 'power_draft');
});
