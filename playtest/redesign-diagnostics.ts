import { createAbility, getAllAbilities } from '../src/data/abilities';
import { runBatchSimulation } from './headless';
import { scoreAbility } from './ability-score';
import { comparePairedBossPicks } from './paired-diagnostics';
import { pairedStats } from './paired-stats';

const BASE_IDS = [
  'firecracker', 'dynamite_toss', 'fan_hammer',
  'tonic_shield', 'barrier_tonic', 'bulwark_tonic',
  'dust_cloak', 'cover', 'ironclad_grit',
  'spur_jab', 'quickdraw', 'desperado',
];

console.log('# Ability Redesign Diagnostics (heuristic only — not model playtests)\n');
console.log('## 1. Expected useful effect per charge gem (starting hypotheses)\n');
console.log('| Card | Tier | Color | Cost | Solo dmg | Pack dmg (x2.5) | Prevention | Healing | Useful/gem (pack) |');
console.log('|---|---:|---|---:|---:|---:|---:|---:|---:|');
for (const id of BASE_IDS) {
  const card = createAbility(id);
  const solo = scoreAbility(card, { opponents: 1 });
  const pack = scoreAbility(card, { opponents: 2.5 });
  console.log(`| ${card.name} (\`${id}\`) | ${card.tier} | ${card.color} | ${card.max} | ${solo.expectedDamage} | ${pack.expectedDamage} | ${pack.expectedPrevention} | ${pack.expectedHealing} | ${pack.usefulPerGem} |`);
}

const seed = 28028;
const runs = 100;
const section = process.argv[2] ?? 'all';
if (!['all', 'economy', 'solo', 'pack', 'progression'].includes(section)) throw new Error('Unknown section');
console.log(`\nHeuristic diagnostics, seed ${seed}, ${runs} attempted campaigns per row. JSON results follow.\n`);

if (section === 'all' || section === 'economy') {
  const reference = new Map<number, (boolean | null)[]>();
  const tierById = new Map(getAllAbilities().map(card => [card.id, card.tier]));
  for (const rerollPolicy of ['never', 'once', 'always', 'selective'] as const) {
    const report = await runBatchSimulation({ runs, maxLevel: 25, seed, rerollPolicy, maxTurnsPerLevel: 240 });
    const { draftsReached, runsAffordingFirstReroll, totalRerolls, totalGoldSpentOnRerolls,
      totalGoldEarned, totalGoldCapped, avgUsefulPer10Swaps, avgLevelReached, totalPlayerSwaps, deathsByLevel,
      turnLimitTruncations, powerDraftPickCounts, totalCasts, totalGemsSpent, totalOverflowWasted } = report;
    const picks = Object.entries(powerDraftPickCounts);
    const totalPicks = picks.reduce((sum, [, count]) => sum + count, 0);
    const tier3Picks = picks.reduce((sum, [id, count]) => sum + (tierById.get(id) === 3 ? count : 0), 0);
    const castsPer10Swaps = totalPlayerSwaps ? 10 * totalCasts / totalPlayerSwaps : 0;
    for (const level of [15, 25]) {
      const clears = report.runOutcomes.map(({ finalLevel, outcome }) =>
        finalLevel > level ? true : outcome === 'turnLimit' ? null : outcome === 'capClear');
      if (rerollPolicy === 'never') reference.set(level, clears);
      console.log(JSON.stringify({ rerollPolicy, level, ...pairedStats(clears, reference.get(level)!) }));
    }
    console.log(JSON.stringify({ rerollPolicy, draftsReached, runsAffordingFirstReroll, totalRerolls,
      totalGoldSpentOnRerolls, totalGoldEarned, totalGoldCapped, avgUsefulPer10Swaps, avgLevelReached,
      totalCasts, castsPer10Swaps, totalGemsSpent, totalOverflowWasted,
      totalPicks, tier3Picks, powerDraftPickCounts, deathsByLevel, turnLimitTruncations }));
  }
}

for (const scenario of ['solo', 'pack', 'progression'] as const) {
  if (section !== 'all' && section !== scenario) continue;
  for (const policy of ['lethal-first', 'survival-first'] as const) {
    const comparisons: [number, string, string, string][] = [
      [15, 'fan_hammer', 'bulwark_tonic', 'spur_jab'],
      [15, 'desperado', 'ironclad_grit', 'firecracker'],
    ];
    if (scenario === 'pack') comparisons.push(
      [5, 'tonic_shield', 'tonic_shield', 'firecracker'],
      [5, 'tonic_shield', 'spur_jab', 'firecracker'],
      [5, 'dust_cloak', 'tonic_shield', 'firecracker'],
      [10, 'dynamite_toss', 'barrier_tonic', 'spur_jab'],
      [10, 'quickdraw', 'cover', 'firecracker'],
    );
    for (const [level, a, b, partner] of comparisons) {
      const result = await comparePairedBossPicks(a, b, {
        scenario, policy, pairs: runs, seed,
        bossLevel: scenario === 'progression' ? 25 : level,
        baseLoadout: scenario === 'progression' ? undefined : [partner],
      });
      console.log(JSON.stringify(result));
    }
  }
}
