import { getAllAbilities } from '../src/data/abilities';
import { runBatchSimulation } from './headless';
import { scoreAbility } from './ability-score';
import { comparePairedBossPicks } from './paired-diagnostics';
import { pairedStats } from './paired-stats';

console.log('# Four-Build Playtest Diagnostics (heuristic only — not model playtests)\n');
console.log('## 1. Designer scores per the #30 assumption table (Short/Pack/Boss)\n');
console.log('| Card | Tier | Color | Cost | Short | Pack | Boss | Avg |');
console.log('|---|---:|---|---:|---:|---:|---:|---:|');
for (const card of getAllAbilities()) {
  const score = scoreAbility(card);
  console.log(`| ${card.name} (\`${card.id}\`) | ${card.tier} | ${card.color} | ${card.max} | ${score.short} | ${score.pack} | ${score.boss} | ${score.avg} |`);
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
      [15, 'chain_reaction_t3', 'snap_shot_t3', 'bleed_t1'],
      [15, 'dynamite_t3', 'shield_t3', 'strength_t1'],
    ];
    if (scenario === 'pack') comparisons.push(
      [5, 'heal_t1', 'shield_t1', 'dynamite_t1'],
      [5, 'snap_shot_t1', 'weak_t1', 'dynamite_t1'],
      [10, 'skull_explosion_t2', 'guard_t2', 'dynamite_t1'],
      [10, 'double_attack_t2', 'regeneration_t2', 'dynamite_t1'],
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
