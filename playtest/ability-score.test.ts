import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility, getAllAbilities } from '../src/data/abilities';
import { dealDamageToEnemy, dealDamageToHero, destroyRandomArea, healActor } from '../src/engine/actions';
import { fireReadyAbilities, startEncounter, startNewGame } from '../src/engine/combat';
import { onCombatEffect } from '../src/engine/effects';
import { state } from '../src/engine/state';
import { scoreAbility, RealizedEffectTracker } from './ability-score';
import { HeadlessPlaytestSession, runBatchSimulation } from './headless';
import { pairedStats } from './paired-stats';
import { seedCampaign } from './random';
import { draw } from '../src/engine/random';
import { comparePairedBossPicks } from './paired-diagnostics';

test.beforeEach(() => {
  let seed = 42;
  test.mock.method(Math, 'random', () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  state.instantMode = true;
  state.maxLevelCap = null;
  startNewGame();
});

test.afterEach(() => {
  test.mock.restoreAll();
});

// The designer table from #30: Short/Pack/Boss scores and the equal average,
// rounded for display. Validating all 42 rows pins the scoring model and the
// approved card values together.
const ISSUE_SCORES: Record<string, [number, number, number, number]> = {
  dynamite_t1: [43, 129, 43, 71],
  dynamite_t2: [61, 184, 61, 102],
  dynamite_t3: [75, 225, 75, 125],
  skull_explosion_t1: [120, 120, 120, 120],
  skull_explosion_t2: [120, 120, 120, 120],
  skull_explosion_t3: [120, 120, 120, 120],
  chain_reaction_t1: [180, 180, 180, 180],
  chain_reaction_t2: [203, 203, 203, 203],
  chain_reaction_t3: [196, 196, 196, 196],
  snap_shot_t1: [99, 99, 99, 99],
  snap_shot_t2: [109, 109, 109, 109],
  snap_shot_t3: [120, 120, 120, 120],
  deadeye_t1: [90, 90, 90, 90],
  deadeye_t2: [101, 101, 101, 101],
  deadeye_t3: [108, 108, 108, 108],
  high_noon_t1: [100, 100, 100, 100],
  high_noon_t2: [108, 108, 108, 108],
  high_noon_t3: [120, 120, 120, 120],
  heal_t1: [100, 100, 100, 100],
  heal_t2: [90, 125, 125, 113],
  heal_t3: [69, 138, 138, 115],
  regeneration_t1: [50, 100, 150, 100],
  regeneration_t2: [56, 113, 169, 113],
  regeneration_t3: [58, 117, 175, 117],
  shield_t1: [64, 64, 64, 64],
  shield_t2: [70, 70, 70, 70],
  shield_t3: [58, 92, 92, 81],
  guard_t1: [49, 112, 168, 110],
  guard_t2: [48, 110, 165, 108],
  guard_t3: [53, 120, 180, 118],
  bleed_t1: [40, 90, 195, 108],
  bleed_t2: [40, 90, 195, 108],
  bleed_t3: [46, 103, 223, 124],
  strength_t1: [80, 90, 130, 100],
  strength_t2: [88, 99, 143, 110],
  strength_t3: [97, 109, 158, 121],
  double_attack_t1: [80, 90, 130, 100],
  double_attack_t2: [86, 96, 139, 107],
  double_attack_t3: [89, 100, 144, 111],
  weak_t1: [47, 107, 160, 104],
  weak_t2: [49, 112, 168, 110],
  weak_t3: [50, 114, 171, 112],
};

test('designer scores reproduce the #30 table for all 42 cards', () => {
  assert.equal(getAllAbilities().length, 42);
  for (const card of getAllAbilities()) {
    const score = scoreAbility(card);
    const [short, pack, boss, avg] = ISSUE_SCORES[card.id];
    assert.deepEqual([score.short, score.pack, score.boss, score.avg], [short, pack, boss, avg], card.id);
    assert.ok(Number.isFinite(score.usefulPerGem) && score.usefulPerGem > 0, card.id);
  }
  // Worked examples from the issue text.
  assert.equal(scoreAbility(createAbility('dynamite_t2'), { atk: 20, blastSkullFraction: 2 / 9 }).useful.short, 13);
  // High Noon assumes 40% of shots land below half HP.
  const noon = scoreAbility(createAbility('high_noon_t1'), { highNoonWoundedShare: 0.4 });
  assert.equal(noon.short, 100);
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

    state.hero.hp = 173;
    healActor(state.hero, 18, { cardId: 'heal_t1' });
    tracker.recordPlayerSwap();

    state.hero.status.strength = 0.3;
    state.hero.status.strengthSource = 'strength_t1';
    enemy.hp = 20;
    dealDamageToEnemy(enemy, 10);
    tracker.recordPlayerSwap();

    enemy.hp = enemy.maxHp = 200;
    state.turn = 'player';
    state.hero.abilities = [createAbility('shield_t1')];
    state.hero.abilities[0].current = 7;
    await fireReadyAbilities();
    state.hero.shield = 6;
    state.turn = 'enemy';
    dealDamageToHero(20);
    tracker.recordPlayerSwap();

    const summary = tracker.getSummary();
    assert.equal(summary.ownSwaps, 3);
    assert.equal(summary.totalHealing, 7);
    assert.equal(summary.byCard.heal_t1.overheal, 11);
    assert.equal(summary.byCard.strength_t1.statusBonusDamage, 3);
    assert.equal(summary.byCard.shield_t1.shieldAbsorbed, 6);
    assert.equal(summary.totalDamage, 3, 'only the marginal Strength bonus counts');
    assert.equal(summary.totalPrevention, 6, '6 shield absorption; Guard no longer rides along');
    assert.equal(summary.healingPer10Swaps, +(10 * 7 / 3).toFixed(2));
    assert.equal(summary.damagePer10Swaps, 10);
    assert.equal(summary.preventionPer10Swaps, 20);
    assert.equal(summary.usefulPer10Swaps, +(10 * 16 / 3).toFixed(2));
  } finally {
    tracker.stop();
  }
});

test('identical builds agree exactly in paired boss diagnostics across independent policies', async () => {
  for (const policy of ['lethal-first', 'survival-first'] as const) {
    const result = await comparePairedBossPicks('shield_t1', 'shield_t1', {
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
  const result = await comparePairedBossPicks('shield_t1', 'strength_t1', {
    bossLevel: 5,
    pairs: 16,
    seed: 2026,
    policy: 'lethal-first',
  });
  assert.equal(result.pairs, 16);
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

test('marginal HP conservation across strength, bleed, weak, guard and shield', async t => {
  const tracker = new RealizedEffectTracker();
  tracker.start();
  t.after(() => tracker.stop());
  const enemy = state.enemies[0];
  enemy.hp = enemy.maxHp = 200;

  // Hero mitigates an enemy hit with Shield + Guard while the enemy is Weakened.
  await createAbility('shield_t1').execute();
  await createAbility('guard_t1').execute();
  await createAbility('weak_t1').execute();
  dealDamageToHero(50, { caster: enemy, cardId: 'dynamite_t1' });
  let s = tracker.getSummary();
  // raw = 50 * 0.8 (Weak) = 40; Guard 35% -> 26; Shield 9 absorbs -> 17 HP lost.
  assert.equal(state.hero.hp, 180 - 17);
  assert.equal(s.byCard.weak_t1.prevention, 10, '50 undefended - 40 weakened');
  assert.equal(s.byCard.guard_t1.prevention, 14, '40 weakened - 26 guarded');
  assert.equal(s.byCard.shield_t1.shieldAbsorbed, 9, '26 guarded - 17 HP lost');
  assert.equal(s.totalPrevention, 33);

  // Hero Strength amplifies the next attack; enemy Bleed amplifies hits received.
  tracker.reset();
  await createAbility('strength_t1').execute();
  await createAbility('bleed_t1').execute();
  enemy.hp = 50;
  dealDamageToEnemy(enemy, 10, { cardId: 'dynamite_t1', origin: 'blast' });
  s = tracker.getSummary();
  // raw = 10 * 1.3 * 1.15 = 14.95 -> 15; baseline = 10, with Strength = 13.
  assert.equal(enemy.hp, 50 - 15);
  assert.equal(s.byCard.strength_t1.statusBonusDamage, 3, '13 with Strength - 10 base hit');
  assert.equal(s.byCard.bleed_t1.statusBonusDamage, 2, '15 dealt - 13 with Strength');
  assert.equal(s.byCard.dynamite_t1.damage, 10, 'the card owns the baseline HP loss');
  assert.equal(s.totalDamage, 15);
});

test('enemy casts and ally-triggered bleed retain caster identity across sessions', async t => {
  const previous = new HeadlessPlaytestSession();
  const session = new HeadlessPlaytestSession();
  t.after(() => session.dispose());
  startEncounter(15);
  const [first, second] = state.enemies;
  state.turn = 'enemy';
  first.abilities = [createAbility('dynamite_t1')];
  first.abilities[0].current = 7;
  await fireReadyAbilities();
  await createAbility('bleed_t1').execute({ caster: first });
  dealDamageToHero(10, { caster: second });
  const summary = session.getTelemetry().realized;
  assert.deepEqual(previous.getTelemetry().realized.enemyByActor, {});
  assert.equal(summary.totalDamage, 0);
  assert.equal(summary.usefulPerGem, 0);
  assert.equal(summary.enemyByActor[first.id].dynamite_t1.gemsSpent, 7);
  assert.equal(summary.enemyByActor[first.id].bleed_t1.damage, 2);
  assert.equal(summary.enemyByActor[first.id].bleed_t1.triggers.bleed, 1);
});

test('blast cap and pre-draft wallet are measured at the event', async t => {
  const tracker = new RealizedEffectTracker();
  tracker.start();
  t.after(() => tracker.stop());
  state.goldEarnedThisEncounter = 25;
  state.board.forEach(row => row.fill('gold'));
  await destroyRandomArea(4, undefined, { cardId: 'dynamite_t3', blastSkullFraction: 0.15, blastOtherFraction: 0.05 });
  assert.equal(tracker.getSummary().goldCapped, 16);
  tracker.recordPowerScreen(29, []);
  tracker.recordPowerScreen(80, []);
  assert.equal(tracker.getSummary().firstDraftGold, 29);
  const batch = await runBatchSimulation({ seed: 28028, maxLevel: 5, runs: 2 });
  assert.equal(batch.draftsReached, 0);
  assert.equal(batch.runsAffordingFirstReroll, 0);
});

test('invalid picks and censored pairs are never clears or deaths', async () => {
  const owned = await comparePairedBossPicks('dynamite_t1', 'shield_t1', { pairs: 1 });
  assert.equal(owned.armA.invalid, 1);
  await assert.rejects(comparePairedBossPicks('bleed_t1', 'heal_t2'), /same tier/);
  const short = await comparePairedBossPicks('bleed_t1', 'heal_t1', { bossLevel: 15, pairs: 2, maxTurns: 1 });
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
  const result = await comparePairedBossPicks('bleed_t1', 'bleed_t1', {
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

test('a lethal first hit expires unused Double Attack immediately and only once on either side', async t => {
  const tracker = new RealizedEffectTracker();
  tracker.start();
  t.after(() => tracker.stop());
  const doubleAttack = createAbility('double_attack_t1');
  await doubleAttack.execute();
  const enemy = state.enemies[0];
  dealDamageToEnemy(enemy, enemy.hp);
  assert.equal(tracker.getSummary().byCard.double_attack_t1.unusedStatusExpiries, 1);
  assert.equal(tracker.getSummary().byCard.double_attack_t1.doubleAttackDamage, 0);
  startEncounter(2);
  await doubleAttack.execute();
  assert.equal(tracker.getSummary().byCard.double_attack_t1.unusedStatusExpiries, 1);
  const caster = state.enemies[0];
  await createAbility('double_attack_t1').execute({ caster });
  dealDamageToHero(state.hero.hp, { caster });
  assert.equal(tracker.getSummary().enemyByActor[caster.id].double_attack_t1.unusedStatusExpiries, 1);
});

test('a blast consumes Double Attack once across all targets, including when the first hit kills', async t => {
  const tracker = new RealizedEffectTracker();
  tracker.start();
  t.after(() => tracker.stop());
  for (const allLethal of [false, true]) {
    startEncounter(3);
    tracker.reset();
    state.board.forEach(row => row.fill('gold'));
    state.enemies[0].hp = 1;
    state.enemies[1].hp = allLethal ? 1 : 8;
    await createAbility('double_attack_t1').execute();
    await destroyRandomArea(2, undefined, { cardId: 'dynamite_t1', blastSkullFraction: 0.15, blastOtherFraction: 0.05 });
    const stats = tracker.getSummary().byCard.double_attack_t1;
    assert.equal(stats.unusedStatusExpiries, allLethal ? 1 : 0);
    // Gold 2x2 blast: 18 * 4 * 0.05 = 3.6 -> 4 base; the double repeats for 2.
    assert.equal(stats.doubleAttackDamage, allLethal ? 0 : 2);
    assert.deepEqual(state.enemies.map(e => e.hp), [0, allLethal ? 0 : 2]);
  }
});

test('Weak III cannot prevent more than the eligible damage at high power', async () => {
  const card = createAbility('weak_t3');
  for (const abilityMult of [2, 2.25, 21]) {
    state.hero.abilityMult = abilityMult;
    assert.deepEqual(scoreAbility(card, { abilityMult }).useful, { short: 14, pack: 32, boss: 48 });
    await card.execute();
    const enemy = state.enemies[0];
    assert.equal(enemy.status.weakFraction, 1);
    dealDamageToHero(24, { caster: enemy });
    assert.equal(state.hero.hp, 180);
  }
});

test('Regeneration I scores the rounded 14 HP per tick at 180 HP and 2.5× power', () => {
  const score = scoreAbility(createAbility('regeneration_t1'), { abilityMult: 2.5 });
  assert.deepEqual(score.useful, { short: 14, pack: 28, boss: 42 });
});
