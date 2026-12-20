import { createAbility } from '../src/data/abilities';
import { runBatchSimulation } from './headless';
import { scoreAbility } from './ability-score';
import { comparePairedBossPicks, type DiagnosticPolicy } from './paired-diagnostics';

const BASE_IDS = [
  'firecracker', 'dynamite_toss', 'fan_hammer',
  'sawed_off', 'buckshot', 'gatling_volley',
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

console.log('\n## 2. Progression, gold affordability and reroll comparison (seeded heuristic batches)\n');
console.log('| Cap | Reroll policy | Runs | Cap clears | Deaths | Truncations | Avg level | Runs affording 30g | Rerolls | Gold spent | Avg gold earned | Avg gold capped | Useful HP/10 swaps |');
console.log('|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const maxLevel of [15, 25]) {
  for (const rerollPolicy of ['never', 'once', 'always'] as const) {
    const report = await runBatchSimulation({
      runs: 100,
      maxLevel,
      policy: 'heuristic',
      tierPreference: 'any',
      seed: 28028,
      rerollPolicy,
    });
    const deaths = Object.values(report.deathsByLevel).reduce((a, b) => a + b, 0);
    console.log(`| ${maxLevel} | ${rerollPolicy} | ${report.runs} | ${report.capClears} | ${deaths} | ${report.turnLimitTruncations} | ${report.avgLevelReached} | ${report.runsAffordingFirstReroll} | ${report.totalRerolls} | ${report.totalGoldSpentOnRerolls} | ${(report.totalGoldEarned / report.runs).toFixed(1)} | ${(report.totalGoldCapped / report.runs).toFixed(1)} | ${report.avgUsefulPer10Swaps} |`);
  }
}

console.log('\n## 3. Paired next-boss clear comparisons from identical drafts (100 pairs per arm)\n');
console.log('Identical-build control: `sawed_off` vs `sawed_off` must produce 0.00 pp difference and 0 discordant pairs.\n');
console.log('| Boss | Wave | Policy | Pick A | Pick B | Clears A | Clears B | Diff (pp) | 95% CI (pp) | A only | B only | Both clear | Both fail | Trunc A/B |');
console.log('|---:|---:|---|---|---|---:|---:|---:|---|---:|---:|---:|---:|---:|');
const matchups: [number, string, string][] = [
  [5, 'sawed_off', 'sawed_off'],
  [5, 'sawed_off', 'spur_jab'],
  [5, 'dust_cloak', 'sawed_off'],
  [10, 'dynamite_toss', 'buckshot'],
  [10, 'quickdraw', 'cover'],
  [15, 'fan_hammer', 'gatling_volley'],
  [15, 'desperado', 'ironclad_grit'],
];
for (const policy of ['lethal-first', 'survival-first'] as DiagnosticPolicy[]) {
  for (const [bossLevel, a, b] of matchups) {
    const result = await comparePairedBossPicks(a, b, {
      bossLevel,
      pairs: 100,
      seed: 28028 + bossLevel,
      policy,
      baseLoadout: bossLevel === 5 ? ['firecracker'] : ['firecracker', 'sawed_off'],
    });
    console.log(`| ${result.bossLevel} | ${result.waveSize} | ${policy} | \`${a}\` | \`${b}\` | ${result.clearsA} | ${result.clearsB} | ${result.meanDiffPp} | [${result.ci95LowPp}, ${result.ci95HighPp}] | ${result.aOnly} | ${result.bOnly} | ${result.bothClear} | ${result.bothFail} | ${result.truncationsA}/${result.truncationsB} |`);
  }
}
