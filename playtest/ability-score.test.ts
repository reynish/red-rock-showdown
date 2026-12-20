import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities } from '../src/data/abilities';
import { dealDamageToEnemy, dealDamageToHero, destroyRandomArea, healActor } from '../src/engine/actions';
import { fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { emitCombatEffect, onCombatEffect } from '../src/engine/effects';
import { clearDuelBoosts, state } from '../src/engine/state';
import { scoreAbility, RealizedEffectTracker } from './ability-score';
import { HeadlessPlaytestSession, runBatchSimulation } from './headless';
import { pairedStats } from './paired-stats';
import { seedCampaign } from './random';
import { draw } from '../src/engine/random';
import { comparePairedBossPicks } from './paired-diagnostics';

test.beforeEach(() => {
  state.instantMode = true;
  state.maxLevelCap = null;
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

  // Guard prevents 4 of 9, leaving only 5 for shield.
  const blue = scoreAbility(createAbility('sawed_off'), { expectedIncomingHit: 9 });
  assert.equal(blue.expectedPrevention, 9);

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
    assert.equal(summary.totalDamage, 4, 'only the marginal Strength bonus counts');
    assert.equal(summary.totalPrevention, 16, '10 Guard prevention + 6 shield absorption');
    assert.equal(summary.healingPer10Swaps, +(10 * 7 / 3).toFixed(2));
    assert.equal(summary.damagePer10Swaps, 13.33);
    assert.equal(summary.preventionPer10Swaps, +(10 * 16 / 3).toFixed(2));
    assert.equal(summary.usefulPer10Swaps, +(10 * 27 / 3).toFixed(2));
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
  assert.ok(result.ci95LowPp !== null && result.meanDiffPp !== null && result.ci95HighPp !== null);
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

test('one-hit estimates include fresh boosts and marginal partner support', () => {
  for (const id of ['sawed_off', 'buckshot', 'gatling_volley']) {
    assert.equal(scoreAbility(createAbility(id)).expectedPrevention, 16);
  }
  const purple = scoreAbility(createAbility('desperado'));
  assert.equal(purple.expectedDamage, 5);
  assert.equal(purple.expectedPrevention, 5);
  const hp = scoreAbility(createAbility('firecracker_boost_maxHp'));
  assert.equal(hp.expectedHealing, 0);
  assert.ok(hp.provisionalHp > 0);
  const support = createAbility('sawed_off_dynamite');
  assert.equal(scoreAbility(support, { partner: createAbility('firecracker'), opponents: 1 }).partnerGain, 2);
});

test('conserve each side’s marginal HP across weak, guard, shield, strength, bleed and direct damage', async t => {
  const tracker = new RealizedEffectTracker();
  tracker.start();
  t.after(() => tracker.stop());
  const enemy = state.enemies[0];
  enemy.hp = enemy.maxHp = 200;
  await createAbility('sawed_off').execute();
  await createAbility('desperado').execute();
  dealDamageToHero(50, { caster: enemy, cardId: 'firecracker' });
  let s = tracker.getSummary();
  assert.equal(s.totalPrevention, 45);
  assert.equal(s.byCard.desperado.prevention, 5);
  assert.equal(s.byCard.sawed_off.prevention, 22);
  assert.equal(s.byCard.sawed_off.shieldAbsorbed, 18);
  assert.equal(s.enemyByActor[enemy.id].firecracker.damage, 5);
  assert.equal(s.totalDamage, 0);
  enemy.status.weakTurns = 0;
  emitCombatEffect({ type: 'statusExpired', status: 'weak', casterId: enemy.id, side: 'enemy', cardId: 'desperado' });
  await createAbility('spur_jab').execute();
  enemy.hp = 21;
  dealDamageToEnemy(enemy, 10, { cardId: 'firecracker', origin: 'blast' });
  s = tracker.getSummary();
  assert.equal(s.byCard.desperado.unusedStatusExpiries, 0);
  assert.equal(s.byCard.firecracker.damage, 10);
  assert.equal(s.byCard.spur_jab.damage, 8);
  assert.equal(s.byCard.desperado.damage, 3);
  assert.equal(s.totalDamage, 21);

  tracker.reset();
  await createAbility('sawed_off').execute();
  state.hero.hp = 2;
  dealDamageToHero(20, { caster: enemy });
  assert.equal(tracker.getSummary().totalPrevention, 2);
  clearDuelBoosts();
  assert.equal(tracker.getSummary().byCard.sawed_off.shieldExpired, 8);
});

test('enemy casts and ally-triggered bleed retain caster identity across sessions', async t => {
  const previous = new HeadlessPlaytestSession();
  const session = new HeadlessPlaytestSession();
  t.after(() => session.dispose());
  startEncounter(15);
  const [first, second] = state.enemies;
  state.turn = 'enemy';
  first.abilities = [createAbility('firecracker')];
  first.abilities[0].current = 7;
  await fireReadyAbilities();
  await createAbility('desperado').execute({ caster: first });
  dealDamageToHero(10, { caster: second });
  const summary = session.getTelemetry().realized;
  assert.deepEqual(previous.getTelemetry().realized.enemyByActor, {});
  assert.equal(summary.totalDamage, 0);
  assert.equal(summary.usefulPerGem, 0);
  assert.equal(summary.enemyByActor[first.id].firecracker.gemsSpent, 7);
  assert.equal(summary.enemyByActor[first.id].desperado.damage, 5);
  assert.equal(summary.enemyByActor[first.id].desperado.triggers.bleed, 1);
});

test('blast cap and pre-draft wallet are measured at the event', async t => {
  const tracker = new RealizedEffectTracker();
  tracker.start();
  t.after(() => tracker.stop());
  state.goldEarnedThisEncounter = 25;
  state.board.forEach(row => row.fill('gold'));
  await destroyRandomArea(4, undefined, { cardId: 'fan_hammer', baseId: 'fan_hammer' });
  assert.equal(tracker.getSummary().goldCapped, 16);
  tracker.recordPowerScreen(29, []);
  tracker.recordPowerScreen(80, []);
  assert.equal(tracker.getSummary().firstDraftGold, 29);
  const batch = await runBatchSimulation({ seed: 28028, maxLevel: 5, runs: 2 });
  assert.equal(batch.draftsReached, 0);
  assert.equal(batch.runsAffordingFirstReroll, 0);
});

test('invalid picks and censored pairs are never clears or deaths', async () => {
  const illegal = await comparePairedBossPicks('sawed_off_cactus', 'spur_jab', { bossLevel: 15, pairs: 5, seed: 28043 });
  assert.equal(illegal.armA.invalid, 5);
  assert.equal(illegal.completed, 0);
  assert.equal(illegal.clearsA, 0);
  assert.equal(illegal.meanDiffPp, null);
  const owned = await comparePairedBossPicks('firecracker', 'sawed_off', { pairs: 1 });
  assert.equal(owned.armA.invalid, 1);
  await assert.rejects(comparePairedBossPicks('desperado', 'cover'), /same tier/);
  const short = await comparePairedBossPicks('desperado', 'ironclad_grit', { bossLevel: 15, pairs: 2, maxTurns: 1 });
  assert.equal(short.truncationsA, 2);
  assert.equal(short.bothFail, 0);
  assert.equal(short.completed, 0);
  const sparse = pairedStats([true, true, true, true, null], [false, false, false, false, true]);
  assert.equal(sparse.exactP, 0.125);
  assert.ok(sparse.ci95LowPp! < 0);
  assert.ok(pairedStats([true], [true]).ci95HighPp! > 0);
});

test('source draws cannot shift subsequent campaigns or levels', () => {
  const sample = (extra: boolean) => {
    const restore = seedCampaign(42, 0);
    try {
      state.encounter = 1;
      if (extra) { draw('blast'); draw('power'); draw('enemy'); }
      const board = draw('board');
      if (extra) draw('board');
      state.encounter = 2;
      return [board, draw('board'), draw('power')];
    } finally { restore(); }
  };
  assert.deepEqual(sample(true), sample(false));
  const restore = seedCampaign(42, 1);
  try { assert.notEqual(draw('power'), sample(false)[2]); } finally { restore(); }
});

test('genuine saved drafts replay the same campaign through level 15', async () => {
  const result = await comparePairedBossPicks('desperado', 'desperado', {
    scenario: 'progression', pairs: 3, seed: 12345, bossLevel: 15,
  });
  assert.ok(result.completed > 0);
  assert.equal(result.aOnly + result.bOnly, 0);
  assert.deepEqual(result.armA, result.armB);
  assert.equal(result.samePartners.completed, result.completed);
});

test('an entirely censored batch reports unknown rates and no deaths', async () => {
  const report = await runBatchSimulation({ runs: 2, seed: 28028, maxLevel: 15, maxTurnsPerLevel: 1 });
  assert.equal(report.turnLimitTruncations, 2);
  assert.equal(report.capClearRate, null);
  assert.equal(report.winRate, null);
  assert.equal(report.survivalRateByLevel[15], null);
  assert.equal(Object.values(report.deathsByLevel).reduce((n, deaths) => n + deaths, 0), 0);
});

test('batch useful HP pools effects and swaps before division', async () => {
  const session = new HeadlessPlaytestSession({ maxLevel: 5, omitObservation: true });
  let useful = 0, swaps = 0;
  try {
    for (let i = 0; i < 3; i++) {
      const restore = seedCampaign(68, i);
      try {
        session.reset();
        await session.stepAuto(200);
        const { realized } = session.getTelemetry();
        useful += realized.totalDamage + realized.totalHealing + realized.totalPrevention;
        swaps += realized.ownSwaps;
      } finally { restore(); }
    }
  } finally { session.dispose(); }
  const batch = await runBatchSimulation({ runs: 3, seed: 68, maxLevel: 5 });
  assert.equal(batch.avgUsefulPer10Swaps, +(10 * useful / swaps).toFixed(2));
});

test('expected prevention compares both HP losses at lethal damage', () => {
  const blue = createAbility('sawed_off');
  const atTwoHp = { casterMaxHp: 180, missingHpFraction: 178 / 180 };
  for (const [expectedIncomingHit, saved] of [[20, 2], [38, 1], [40, 0]]) {
    const score = scoreAbility(blue, { ...atTwoHp, expectedIncomingHit });
    assert.equal(score.expectedPrevention, saved);
    assert.equal(score.usefulPerGem, +(saved / blue.max).toFixed(3));
  }
  assert.equal(scoreAbility(createAbility('desperado'), atTwoHp).expectedPrevention, 0);
});

test('a lethal first hit expires unused Repeat immediately and only once on either side', async t => {
  const tracker = new RealizedEffectTracker();
  tracker.start();
  t.after(() => tracker.stop());
  const quickdraw = createAbility('quickdraw');
  await quickdraw.execute();
  const enemy = state.enemies[0];
  dealDamageToEnemy(enemy, enemy.hp);
  assert.equal(tracker.getSummary().byCard.quickdraw.unusedStatusExpiries, 1);
  assert.equal(tracker.getSummary().byCard.quickdraw.repeatDamage, 0);
  startEncounter(2);
  await quickdraw.execute();
  assert.equal(tracker.getSummary().byCard.quickdraw.unusedStatusExpiries, 1);
  const caster = state.enemies[0];
  await createAbility('quickdraw').execute({ caster });
  dealDamageToHero(state.hero.hp, { caster });
  assert.equal(tracker.getSummary().enemyByActor[caster.id].quickdraw.unusedStatusExpiries, 1);
});

test('a blast consumes Repeat once across all targets, including when the first hit kills', async t => {
  const tracker = new RealizedEffectTracker();
  tracker.start();
  t.after(() => tracker.stop());
  for (const allLethal of [false, true]) {
    startEncounter(3);
    tracker.reset();
    state.enemies[0].hp = 1;
    state.enemies[1].hp = allLethal ? 1 : 32;
    await createAbility('quickdraw').execute();
    await destroyRandomArea(2, undefined, { focus: 'gold', damagePerGem: 4 });
    const stats = tracker.getSummary().byCard.quickdraw;
    assert.equal(stats.unusedStatusExpiries, allLethal ? 1 : 0);
    assert.equal(stats.repeatDamage, allLethal ? 0 : 16);
    assert.deepEqual(state.enemies.map(e => e.hp), [0, 0]);
  }
});
