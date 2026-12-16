import { runBatchSimulation } from './headless';

for (const runs of [25, 100]) {
  const report = await runBatchSimulation({
    runs, maxLevel: 15, policy: 'heuristic', tierPreference: 'any',
  });
  console.log(report.summaryText);
}
