import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getEncounterWave, makeEnemy } from '../src/data/enemies';
import { installSeededRandom } from '../src/engine/random';
import {
  LOW_N_NOTE,
  chartProvenanceFooter,
  renderBalanceCharts,
  type ChartProvenance,
} from './balance-charts';
import { extractCurveRows } from './enemy-curve';

const parsedMeasurements = JSON.parse(
  readFileSync(new URL('./curve-measurements.json', import.meta.url), 'utf8'),
) as { run?: { perLevelReach?: Record<string, number> } };
const measurements = extractCurveRows(parsedMeasurements);
const perLevelReach = parsedMeasurements.run?.perLevelReach;
const calibration = JSON.parse(
  readFileSync(new URL('./curve-calibration.json', import.meta.url), 'utf8'),
) as { levels: { kappa: number }[] };
const frozenKappa = calibration.levels.map(r => r.kappa);
const manifest = JSON.parse(
  readFileSync(new URL('./curve-manifest.json', import.meta.url), 'utf8'),
) as { measurements: { testedSha: string; runDate: string; labels: string[]; stale?: boolean } };
const provenance: ChartProvenance = {
  testedSha: manifest.measurements.testedSha,
  runDate: manifest.measurements.runDate,
  labels: [...manifest.measurements.labels],
  stale: manifest.measurements.stale === true,
};

const dbbFixture = JSON.parse(
  readFileSync(new URL('./fixtures/evidence-dbb4022-run.json', import.meta.url), 'utf8'),
) as {
  provenance: ChartProvenance;
  run: { campaigns: number; victories: number; medianLevel: number; encounters: number };
  footer: string;
  l49Chart3: {
    frozenKappa: number;
    replayRowKappa: number;
    groupAtk: number;
    groupHp: number;
    nEnemies: number;
    pdmgPerTurn: number;
    heroMaxHp: number;
    expectedFrozenOrangePct: number;
    expectedMisappliedOrangePct: number;
    medianTurnsSwaps: number;
    actualHpDamageOverCapPct: number;
  };
};

const n1Fixture = JSON.parse(
  readFileSync(new URL('./fixtures/balance-charts-n1.json', import.meta.url), 'utf8'),
) as { levels: Record<string, unknown>[]; run: { perLevelReach: Record<string, number> } };

const EXPECTED_FILES = [
  'enemy-atk-vs-player.svg',
  'enemy-hp-vs-player-damage.svg',
  'pressure-turns-risk.svg',
  'reach-sample-bias.svg',
];

const committedSvg = (name: string): string =>
  readFileSync(new URL(`../docs/balance/${name}`, import.meta.url), 'utf8');

const render = (
  rows: unknown = measurements,
  prov: ChartProvenance = provenance,
  reach: unknown = perLevelReach,
  fk: number[] = frozenKappa,
): Record<string, string> => renderBalanceCharts(rows, prov, reach, fk);

const assertNoNonFiniteSvg = (charts: Record<string, string>): void => {
  for (const [name, svg] of Object.entries(charts)) {
    assert.ok(!/Infinity|Inf|NaN/.test(svg), `${name} contains a forbidden Infinity/Inf/NaN substring`);
  }
};

const polylinePairs = (svg: string, stroke: string, dash?: string): [number, number][][] => {
  const out: [number, number][][] = [];
  for (const m of svg.matchAll(/<polyline points="([^"]+)"[^>]*\/>/g)) {
    const tag = m[0];
    if (!tag.includes(`stroke="${stroke}"`)) continue;
    if (dash && !tag.includes(`stroke-dasharray="${dash}"`)) continue;
    const nums = m[1].split(' ').map(Number);
    const pairs: [number, number][] = [];
    for (let i = 0; i < nums.length; i += 2) pairs.push([nums[i], nums[i + 1]]);
    out.push(pairs);
  }
  return out;
};

const L49_ORANGE_X = Math.round((80 + (48 / 99) * (824 - 80)) * 100) / 100;

test('balance charts are byte-identical across runs and match committed SVGs', () => {
  const first = render();
  const second = render();
  assert.deepEqual(Object.keys(first), EXPECTED_FILES);
  assertNoNonFiniteSvg(first);
  for (const name of EXPECTED_FILES) {
    assert.equal(typeof first[name], 'string');
    assert.equal(first[name], second[name], `${name} differs between two runs`);
    assert.equal(first[name], committedSvg(name), `${name} is stale; run npx tsx playtest/balance-charts.ts`);
  }
});

test('balance charts carry provenance footers consistent with manifest state', () => {
  const expectedFooter = chartProvenanceFooter(provenance);
  assert.ok(expectedFooter.startsWith(`Observed overlays: `));
  assert.ok(expectedFooter.includes(`| tested ${provenance.testedSha} | run ${provenance.runDate} | `));
  const charts = render();
  for (const name of EXPECTED_FILES) {
    assert.ok(charts[name].includes(expectedFooter), `${name} missing provenance footer`);
  }
  const staleCharts = render(measurements, { ...provenance, stale: true, labels: [...provenance.labels, 'stale'] });
  assert.ok(staleCharts['enemy-atk-vs-player.svg'].includes('| stale</text>'));
  assert.ok(chartProvenanceFooter().includes('Observed overlays:'));
});

test('fixture: exact dbb4022 footer string and provenance status qualifiers', () => {
  assert.equal(chartProvenanceFooter(dbbFixture.provenance), dbbFixture.footer);
  assert.equal(provenanceStatusText(['free-decisions'], true), 'stale');
  assert.equal(provenanceStatusText(['free-decisions'], false), 'current');
  for (const label of ['partial', 'smoke', 'incompatible']) {
    const footer = chartProvenanceFooter({ ...dbbFixture.provenance, labels: ['free-decisions', label] });
    assert.ok(footer.endsWith(`| ${label}`), `expected footer to end with ${label}: ${footer}`);
    assert.ok(!footer.endsWith('| current'));
  }
  assert.ok(chartProvenanceFooter({ ...dbbFixture.provenance, labels: ['historical:6140398'] }).endsWith('| historical'));
});

function provenanceStatusText(labels: string[], stale: boolean): string {
  return chartProvenanceFooter({ testedSha: dbbFixture.provenance.testedSha, runDate: dbbFixture.provenance.runDate, labels, stale })
    .split('| ')
    .pop() as string;
}

test('balance charts carry required structure, labels and no NaN or undefined', () => {
  const charts = render();
  for (const name of EXPECTED_FILES) {
    const svg = charts[name];
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" role="img" viewBox="0 0 900 440" /);
    assert.ok(svg.includes('<title>') && svg.includes('</title>'));
    assert.ok(svg.includes('<desc>') && svg.includes('</desc>'));
    assert.ok(svg.includes('</svg>'));
    assert.ok(svg.includes('fill="#ffffff"'));
    assert.ok(svg.includes('font-family="system-ui, sans-serif"'));
    assert.ok(!svg.includes('NaN'), `${name} contains NaN`);
    assert.ok(!svg.includes('undefined'), `${name} contains undefined`);
    assert.ok(svg.includes('>L28<'), `${name} missing L28 marker`);
    assert.ok(svg.includes('>L33<'), `${name} missing L33 marker`);
    assert.ok(svg.includes('>Level<'), `${name} missing x axis title`);
    for (const match of svg.matchAll(/font-size="([^"]+)"/g)) {
      assert.ok(Number(match[1]) >= 10, `${name} has font-size below 10px: ${match[1]}`);
    }
  }
  assert.ok(charts['enemy-atk-vs-player.svg'].includes('ATK — base hit strength (not damage per turn)'));
  assert.ok(charts['enemy-atk-vs-player.svg'].includes('stage finale (every 5th level)'));
  const logChart = charts['enemy-hp-vs-player-damage.svg'];
  assert.ok(logChart.includes('log scale'));
  assert.ok(logChart.includes('60 × 2.25 = 135'), 'screenshot check belongs in desc');
  const pressure = charts['pressure-turns-risk.svg'];
  assert.ok(pressure.includes('Observed at-risk share (net effective-HP proxy — estimate)'));
  assert.ok(pressure.includes('Projected at-risk share (frozen-baseline kappa x current avg ATK) — estimate'));
  assert.ok(!pressure.includes('extrapolates baseline kappa to the current curve'));
  assert.ok(charts['reach-sample-bias.svg'].includes('snapshot coverage'));
  const withReach = render();
  assert.ok(withReach['reach-sample-bias.svg'].includes('Terminal reach run.perLevelReach (left)'));
  assert.notEqual(withReach['reach-sample-bias.svg'], render(measurements, provenance, null)['reach-sample-bias.svg']);

  // Low-n caveat appears on all observed-overlay charts (1, 2, 3); XML-escaped "<".
  const escapedNote = `levels with n&lt;5 rest on 1-4 campaigns`;
  assert.equal(LOW_N_NOTE, 'levels with n<5 rest on 1-4 campaigns');
  for (const name of EXPECTED_FILES.slice(0, 3)) {
    assert.ok(charts[name].includes(escapedNote), `${name} missing low-n footer note`);
  }

  // Real-data n=1 header note reflects data rather than hardcoding n=1 presence.
  const minN = Math.min(...measurements.map(m => (m as { n: number }).n));
  const reachSvg = withReach['reach-sample-bias.svg'];
  assert.equal(reachSvg.includes('n=1 levels are single-campaign'), minN === 1);
});

test('fixture: HP-chart legend shows formula only, keeps clear spacing and holds screenshot check in desc', () => {
  const svg = render(n1Fixture.levels, dbbFixture.provenance, n1Fixture.run.perLevelReach)['enemy-hp-vs-player-damage.svg'];
  const desc = svg.match(/<desc>([^<]*)<\/desc>/)?.[1] ?? '';
  assert.ok(desc.includes('60 × 2.25 = 135'), 'desc carries screenshot check');
  assert.ok(!desc.includes('Infinity') && !desc.includes('Inf') && !desc.includes('NaN'));
  const legendTexts = [...svg.matchAll(/<text x="([\d.]+)" y="50" font-size="11"[^>]*>([^<]+)<\/text>/g)].map(m => ({
    x: Number(m[1]),
    text: m[2],
  }));
  assert.equal(legendTexts.length, 3, 'HP legend is a single three-item row');
  assert.ok(legendTexts.every(t => !t.text.includes('screenshot check')), 'legend has formula/series labels only');
  for (let i = 0; i + 1 < legendTexts.length; i++) {
    const approxTextWidth = legendTexts[i].text.length * 6.2;
    const gap = legendTexts[i + 1].x - (legendTexts[i].x + approxTextWidth);
    assert.ok(gap > 10, `legend item ${i} text comes too close to next item (gap ${gap.toFixed(1)}px)`);
  }
});

test('fixture: n=1 single-campaign caveat renders from fixed n=1 fixture', () => {
  const charts = render(n1Fixture.levels, dbbFixture.provenance, n1Fixture.run.perLevelReach);
  assert.ok(charts['reach-sample-bias.svg'].includes('n=1 levels are single-campaign'));
  assertNoNonFiniteSvg(charts);
});

test('F1: chart 3 projection uses explicit frozenKappa and ignores replay row kappa', () => {
  const base = render();
  const tweakedRows = structuredClone(measurements) as { kappa: number }[];
  for (let i = 0; i < 100; i++) tweakedRows[i].kappa = (i % 7) * 0.13 + (i === 48 ? dbbFixture.l49Chart3.replayRowKappa : 0);
  const tweakedRowKappa = render(tweakedRows);
  assert.equal(
    tweakedRowKappa['pressure-turns-risk.svg'],
    base['pressure-turns-risk.svg'],
    'changing measurement row kappa must not change chart 3 projection',
  );

  const tweakedFrozen = frozenKappa.map((k, i) => (i === 48 ? k * 1.5 : k));
  const changed = render(measurements, provenance, perLevelReach, tweakedFrozen);
  assert.notEqual(changed['pressure-turns-risk.svg'], base['pressure-turns-risk.svg'], 'frozenKappa changes projection');

  // Fixture L49 numbers: frozen baseline kappa gives ~28.82%, misapplied replay kappa gives ~79.82%.
  const l49 = dbbFixture.l49Chart3;
  const estTurns = l49.groupHp / Math.max(l49.pdmgPerTurn, 1);
  const frozenOrangePct = (l49.frozenKappa * (l49.groupAtk / l49.nEnemies) * estTurns) / l49.heroMaxHp * 100;
  const replayOrangePct = (l49.replayRowKappa * (l49.groupAtk / l49.nEnemies) * estTurns) / l49.heroMaxHp * 100;
  assert.equal(Math.round(frozenOrangePct * 100) / 100, l49.expectedFrozenOrangePct);
  assert.equal(Math.round(replayOrangePct * 100) / 100, l49.expectedMisappliedOrangePct);
  assert.equal(l49.medianTurnsSwaps, 10);
  assert.equal(l49.actualHpDamageOverCapPct, 42.78);

  // Real-data consistency: L49 orange point on chart 3 equals frozenKappa formula and not row-kappa formula.
  const restoreRandom = installSeededRandom(6140398);
  let groupAtk = 0;
  let groupHp = 0;
  try {
    const enemies = getEncounterWave(49).map(key => makeEnemy(key, 49));
    groupAtk = enemies.reduce((s, e) => s + e.atk, 0);
    groupHp = enemies.reduce((s, e) => s + e.maxHp, 0);
  } finally {
    restoreRandom();
  }
  const row49 = measurements[48] as unknown as {
    pdmg_per_turn_med: number;
    hero_maxhp_med: number;
    n_enemies: number;
  };
  const turns49 = groupHp / Math.max(row49.pdmg_per_turn_med, 1);
  const riskFrac49 = (frozenKappa[48] * (groupAtk / row49.n_enemies) * turns49) / row49.hero_maxhp_med;
  const expectedY = Math.round((366 - riskFrac49 * (366 - 84)) * 100) / 100;
  const orangePolys = polylinePairs(base['pressure-turns-risk.svg'], '#c2410c', '6 4');
  assert.equal(orangePolys.length, 1);
  const p49 = orangePolys[0].find(([x]) => Math.abs(x - L49_ORANGE_X) < 0.02);
  assert.ok(p49, 'orange series has an L49 point');
  assert.ok(Math.abs(p49[1] - expectedY) < 0.011, `L49 orange y ${p49[1]} expected ${expectedY}`);

  assert.throws(() => render(measurements, provenance, perLevelReach, [0.3, 0.4]));
});

test('F4(b): zero or non-positive ratio inputs render as gaps with no non-finite SVG strings', () => {
  const entryOnlyL100 = structuredClone(n1Fixture.levels) as Record<string, unknown>[];
  // Entry-only snapshot at L100 yields zero observed net damage per turn; n stays positive.
  entryOnlyL100[99] = {
    ...entryOnlyL100[99],
    pdmg_per_turn_med: 0,
    incoming_per_turn_med: 0,
  };
  const chartsA = render(entryOnlyL100, dbbFixture.provenance, n1Fixture.run.perLevelReach);
  assertNoNonFiniteSvg(chartsA);
  const greenA = polylinePairs(chartsA['enemy-hp-vs-player-damage.svg'], '#15803d', '2 4');
  const maxGreenX = Math.max(...greenA.flat().map(([x]) => x));
  assert.ok(maxGreenX < 870, 'L100 zero-damage point omitted from log green polyline');

  // Unreached zero-sample tail rows (n=0, hero_maxhp_med=0) also render cleanly as gaps.
  const zeroTail = structuredClone(entryOnlyL100);
  for (let lv = 86; lv <= 100; lv++) {
    zeroTail[lv - 1] = {
      ...zeroTail[lv - 1],
      n: 0,
      hero_maxhp_med: 0,
      hero_atk_med: 0,
      pdmg_per_turn_med: 0,
      incoming_per_turn_med: 0,
      kappa: 0,
    };
  }
  const chartsB = render(zeroTail, dbbFixture.provenance, n1Fixture.run.perLevelReach);
  assertNoNonFiniteSvg(chartsB);
  const turnsPolys = polylinePairs(chartsB['pressure-turns-risk.svg'], '#111111');
  const maxTurnsX = Math.max(...turnsPolys.flat().map(([x]) => x));
  const x85 = 80 + ((85 - 1) / 99) * (824 - 80);
  assert.ok(maxTurnsX < x85 + 2, 'unreached tail omitted from turns series');
});

test('renderBalanceCharts throws on malformed measurement input', () => {
  assert.throws(() => renderBalanceCharts([]));
  assert.throws(() => renderBalanceCharts(measurements.slice(0, 99)));
  assert.throws(() => renderBalanceCharts([...measurements, measurements[0]]));
  assert.throws(() => renderBalanceCharts({ length: 100 } as unknown as unknown[]));

  const badField = structuredClone(measurements);
  (badField[10] as { pdmg_per_turn_med: number }).pdmg_per_turn_med = Number.NaN;
  assert.throws(() => renderBalanceCharts(badField, provenance, perLevelReach, frozenKappa));

  const badLevel = structuredClone(measurements);
  (badLevel[5] as { level: number }).level = 7;
  assert.throws(() => renderBalanceCharts(badLevel, provenance, perLevelReach, frozenKappa));

  const zeroPool = structuredClone(measurements);
  (zeroPool[0] as { hero_maxhp_med: number }).hero_maxhp_med = 0;
  assert.throws(() => renderBalanceCharts(zeroPool, provenance, perLevelReach, frozenKappa));
});
