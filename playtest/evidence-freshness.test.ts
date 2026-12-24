import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { ENEMY_ATK_MULTIPLIERS, ENEMY_HP_MULTIPLIERS, getEncounterWave } from '../src/data/enemies';
import { renderBalanceCharts, statusFor } from './balance-charts';
import {
  currentEngineTables,
  engineTablesSha256,
  verifyEvidence,
  type EngineTables,
  type EvidenceInput,
} from './evidence-freshness';
import { generateEnemyCurve, type CurveMeasurement } from './enemy-curve';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const readRepo = (rel: string): string => readFileSync(join(repoRoot, rel), 'utf8');

const hasPython3 = (() => {
  try {
    return spawnSync('python3', ['--version'], { stdio: 'ignore' }).status === 0;
  } catch {
    return false;
  }
})();

const median = (values: number[]): number => {
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  return n % 2 ? sorted[Math.floor(n / 2)] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
};

const sha256 = (text: string): string => createHash('sha256').update(text, 'utf8').digest('hex');

const FULL_SHA = '61403982d615e77e278a16bc0c29a0e2bc29cde3';
const calibrationRows = JSON.parse(readRepo('playtest/curve-calibration.json')) as { levels: { kappa: number }[] };
const frozenKappa = calibrationRows.levels.map(r => r.kappa);
const dbbRunFixture = JSON.parse(readRepo('playtest/fixtures/evidence-dbb4022-run.json')) as {
  provenance: { testedSha: string; runDate: string; labels: string[]; stale: boolean };
  run: { campaigns: number; victories: number; medianLevel: number; encounters: number };
};

function provenanceOf(m: Record<string, unknown>) {
  return {
    testedSha: m.testedSha as string,
    runDate: m.runDate as string,
    labels: [...(m.labels as string[])],
    stale: m.stale === true,
    ...(typeof m.capClears === 'number' ? { capClears: m.capClears } : {}),
  };
}

function writeSyntheticMeasurements(
  input: EvidenceInput,
  mutate?: (doc: { levels: Record<string, unknown>[]; run: Record<string, unknown> & { perLevelReach: Record<string, number> }; coverageGaps: unknown[] }) => void,
): void {
  const doc = JSON.parse(input.measurementsText);
  mutate?.(doc);
  input.measurementsText = JSON.stringify(doc);
  const m = measurementBlock(input);
  m.sha256 = sha256(input.measurementsText);
  input.charts = renderBalanceCharts(doc.levels, provenanceOf(m), doc.run.perLevelReach, frozenKappa);
}

function buildFixtureInput(opts?: {
  campaigns?: number;
  victories?: number;
  medianLevel?: number;
  encounters?: number;
  nByLevel?: number[];
  reachByLevel?: number[];
  labels?: string[];
  stale?: boolean;
  testedSha?: string;
  tables?: EngineTables;
  capClears?: number;
}): EvidenceInput {
  const campaigns = opts?.campaigns ?? 2;
  const victories = opts?.victories ?? 1;
  const medianLevel = opts?.medianLevel ?? 50;
  const labels = opts?.labels ? [...opts.labels] : ['baseline'];
  const stale = opts?.stale ?? false;
  const testedSha = opts?.testedSha ?? FULL_SHA;
  const nByLevel = opts?.nByLevel ?? Array.from({ length: 100 }, () => 2);
  const reachByLevel = opts?.reachByLevel ?? nByLevel;
  const rows = Array.from({ length: 100 }, (_, i) => {
    const n = nByLevel[i];
    return {
      level: i + 1,
      n,
      n_enemies: 1,
      hero_atk_med: n > 0 ? 20 + i : 0,
      hero_mult_med: n > 0 ? 1 : 0,
      hero_maxhp_med: n > 0 ? 180 : 0,
      pdmg_per_turn_med: n > 0 ? 10 : 0,
      incoming_per_turn_med: n > 0 ? 5 : 0,
      kappa: n > 0 ? 0.25 : 0,
    };
  });
  const perLevelReach: Record<string, number> = {};
  for (let lv = 1; lv <= 100; lv++) perLevelReach[String(lv)] = reachByLevel[lv - 1];
  const run: Record<string, unknown> = { campaigns, victories, medianLevel, perLevelReach };
  if (opts?.encounters !== undefined) run.encounters = opts.encounters;
  if (opts?.capClears !== undefined) run.capClears = opts.capClears;
  const payload = { levels: rows, run, coverageGaps: [] };
  const measurementsText = JSON.stringify(payload);
  const tables: EngineTables = opts?.tables ?? {
    hp: [0.5, 1, 2],
    atk: [0.65, 1, 2],
    base: { drifter: { hp: 68, atk: 10 } },
  };
  const nMin = Math.min(...nByLevel);
  const nMax = Math.max(...nByLevel);
  const prefix = testedSha.slice(0, 7);
  const evidencePhrase = `current observed evidence: synthetic replay tested ${prefix}`;
  const m: Record<string, unknown> = {
    file: 'playtest/curve-measurements.json',
    sha256: sha256(measurementsText),
    source: 'inline-synthetic',
    runDate: '2026-12-22',
    runDateNote: 'synthetic fixture date note',
    baseSha: FULL_SHA,
    testedSha,
    decisionModel: 'synthetic/model',
    seeds: '1–2',
    settings: 'maxLevel 100, seeded RNG',
    campaigns,
    victories,
    medianLevel,
    sampleSizes: 'synthetic fixture sample sizes',
    failures: 0,
    truncations: 0,
    scope: 'full-campaign',
    labels,
    stale,
    nMin,
    nMax,
  };
  if (opts?.encounters !== undefined) m.encounters = opts.encounters;
  if (opts?.capClears !== undefined) m.capClears = opts.capClears;
  return {
    manifest: {
      calibration: {
        status: 'frozen',
        curveCommit: '858ff48',
        baseSha: FULL_SHA,
        generator: 'playtest/enemy-curve.ts',
        note: 'Tuning inputs are frozen and distinct from measurements.',
      },
      measurements: m,
      engine: {
        file: 'src/data/enemies.ts',
        tablesSha256: engineTablesSha256(tables),
      },
      readmeAnchors: ['anchor-alpha', 'anchor-beta', prefix],
    },
    measurementsText,
    tables,
    charts: renderBalanceCharts(rows, provenanceOf(m), perLevelReach, frozenKappa),
    readmeText: `anchors: anchor-alpha and anchor-beta; ${evidencePhrase}`,
  };
}

function syntheticFixture(): EvidenceInput {
  return buildFixtureInput();
}

const measurementBlock = (input: EvidenceInput) =>
  (input.manifest as Record<string, Record<string, unknown>>).measurements;

function committedInput() {
  const charts: Record<string, string> = {};
  for (const name of readdirSync(join(repoRoot, 'docs/balance')).filter(f => f.endsWith('.svg'))) {
    charts[name] = readRepo(`docs/balance/${name}`);
  }
  return {
    manifest: JSON.parse(readRepo('playtest/curve-manifest.json')),
    measurementsText: readRepo('playtest/curve-measurements.json'),
    tables: currentEngineTables(),
    charts,
    readmeText: readRepo('README.md'),
  };
}

function runFreshnessCli(args: string[]) {
  return spawnSync(process.execPath, ['--import', 'tsx', 'playtest/evidence-freshness.ts', ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

test('verifyEvidence returns zero problems on the committed repo files', () => {
  assert.deepEqual(verifyEvidence(committedInput()), []);
});

test('evidence freshness CLI verify exits 0 on the committed repo', () => {
  const result = runFreshnessCli([]);
  assert.equal(result.status, 0, `stdout: ${result.stdout}\nstderr: ${result.stderr}`);
});

test('tampered measurements text reports a checksum problem', () => {
  const input = syntheticFixture();
  assert.deepEqual(verifyEvidence(input), []);
  input.measurementsText += '\n';
  const problems = verifyEvidence(input);
  assert.ok(problems.some(p => /checksum/i.test(p) && /sha256/i.test(p)), JSON.stringify(problems));
});

test('per-level n-range mismatch reports a problem', () => {
  const input = syntheticFixture();
  measurementBlock(input).nMax = 99;
  const problems = verifyEvidence(input);
  assert.ok(problems.some(p => /n-range/.test(p)), JSON.stringify(problems));
});

test('engine tables drift always reports staleness and never yields fresh outcome', () => {
  const input = syntheticFixture();
  input.tables = { hp: [9, 9], atk: [9], base: { drifter: { hp: 68, atk: 10 } } };
  const unlabelled = verifyEvidence(input);
  assert.ok(unlabelled.some(p => /stale/i.test(p)), JSON.stringify(unlabelled));

  measurementBlock(input).stale = true;
  measurementBlock(input).labels = ['stale'];
  const labelled = verifyEvidence(input);
  assert.ok(labelled.some(p => /stale/i.test(p)), JSON.stringify(labelled));
});

test('missing README anchor reports a problem naming the anchor', () => {
  const input = syntheticFixture();
  input.readmeText = 'only anchor-alpha is present';
  const problems = verifyEvidence(input);
  assert.ok(problems.some(p => p.includes('README') && p.includes('anchor-beta')), JSON.stringify(problems));
});

test('manifest missing runDate, decisionModel or seeds reports provenance problems', () => {
  const input = syntheticFixture();
  const m = measurementBlock(input);
  delete m.runDate;
  delete m.decisionModel;
  delete m.seeds;
  const problems = verifyEvidence(input);
  assert.ok(problems.some(p => p.includes('runDate')), JSON.stringify(problems));
  assert.ok(problems.some(p => p.includes('decisionModel')), JSON.stringify(problems));
  assert.ok(problems.some(p => p.includes('seeds')), JSON.stringify(problems));
});

test('drifted chart reports a problem naming the chart file', () => {
  const input = syntheticFixture();
  const target = 'pressure-turns-risk.svg';
  input.charts[target] = `${input.charts[target]}\n`;
  const problems = verifyEvidence(input);
  assert.ok(problems.some(p => p.includes(target)), JSON.stringify(problems));
});

test('calibration freeze: curve-calibration.json sha256 is pinned to its dbb4022 value', () => {
  const calibrationText = readRepo('playtest/curve-calibration.json');
  assert.equal(sha256(calibrationText), '68e860df6136adbfbe9eae29daff65b1a1e001195aa1c89d2b69544278bb7497');
  const manifest = JSON.parse(readRepo('playtest/curve-manifest.json'));
  assert.equal(manifest.calibration.status, 'frozen');
  assert.equal(manifest.calibration.file, 'playtest/curve-calibration.json');
});

test('A3 + 7(i): refreshed measurements differ from calibration and never alter generateEnemyCurve(calibration)', () => {
  const calibrationText = readRepo('playtest/curve-calibration.json');
  const measurementsText = readRepo('playtest/curve-measurements.json');
  assert.notEqual(measurementsText, calibrationText, 'refreshed evidence is distinct from frozen calibration');
  assert.notEqual(sha256(measurementsText), sha256(calibrationText));

  const manifest = JSON.parse(readRepo('playtest/curve-manifest.json'));
  const m = measurementBlock({ manifest } as EvidenceInput);
  assert.match(m.testedSha as string, /^[0-9a-f]{40}$/i);
  assert.notEqual(m.sha256, sha256(calibrationText));
  assert.equal(m.sha256, sha256(measurementsText));

  const parsedMeasurements = JSON.parse(measurementsText);
  assert.equal(m.campaigns, parsedMeasurements.run.campaigns);
  assert.equal(m.victories, parsedMeasurements.run.victories);
  assert.equal(m.medianLevel, parsedMeasurements.run.medianLevel);
  if (m.encounters !== undefined) assert.equal(m.encounters, parsedMeasurements.run.encounters);

  const calibration = JSON.parse(calibrationText).levels as CurveMeasurement[];
  const baselineCurve = generateEnemyCurve(calibration);
  assert.deepEqual(baselineCurve.hp, ENEMY_HP_MULTIPLIERS);
  assert.deepEqual(baselineCurve.atk, ENEMY_ATK_MULTIPLIERS);

  const provenance = provenanceOf(m);
  const reach = parsedMeasurements.run.perLevelReach;
  const originalCharts = renderBalanceCharts(parsedMeasurements, provenance, reach, frozenKappa);

  const modifiedPayload = structuredClone(parsedMeasurements);
  (modifiedPayload.levels[0] as { pdmg_per_turn_med: number }).pdmg_per_turn_med += 1;
  const modifiedCharts = renderBalanceCharts(modifiedPayload, provenance, reach, frozenKappa);
  assert.notDeepEqual(modifiedCharts, originalCharts, 'changing L1 pdmg changes chart output');

  const calibrationAfter = JSON.parse(readRepo('playtest/curve-calibration.json')).levels as CurveMeasurement[];
  assert.deepEqual(generateEnemyCurve(calibrationAfter), baselineCurve, 'generator output from calibration is unchanged');
  assert.deepEqual(generateEnemyCurve(calibration), baselineCurve);
});

test('7(i): --update refuses engine drift without --acknowledge-gameplay-change and leaves file unwritten', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'evidence-update-'));
  try {
    const realManifest = JSON.parse(readRepo('playtest/curve-manifest.json'));
    realManifest.engine.tablesSha256 = '0'.repeat(64);
    const tmpManifest = join(tmp, 'curve-manifest.json');
    const originalText = JSON.stringify(realManifest, null, 2) + '\n';
    writeFileSync(tmpManifest, originalText, 'utf8');

    const refused = runFreshnessCli(['--update', '--manifest', tmpManifest]);
    assert.notEqual(refused.status, 0, `expected refusal, got: ${refused.stdout}`);
    assert.match(refused.stderr, /engine tables/i);
    assert.equal(readFileSync(tmpManifest, 'utf8'), originalText, 'refused --update must not modify manifest');

    const balanceDir = join(tmp, 'balance');
    mkdirSync(balanceDir);
    const mAfterLabels = [...(realManifest.measurements.labels as string[]), 'stale'];
    const committedMeasurements = JSON.parse(readRepo('playtest/curve-measurements.json'));
    const ackCharts = renderBalanceCharts(committedMeasurements.levels, {
      testedSha: realManifest.measurements.testedSha,
      runDate: realManifest.measurements.runDate,
      labels: mAfterLabels,
      stale: true,
    }, committedMeasurements.run?.perLevelReach, frozenKappa);
    for (const [name, svg] of Object.entries(ackCharts)) writeFileSync(join(balanceDir, name), svg, 'utf8');

    const acknowledged = runFreshnessCli([
      '--update', '--manifest', tmpManifest, '--acknowledge-gameplay-change', '--balance-dir', balanceDir,
    ]);
    assert.equal(acknowledged.status, 0, `acknowledged update failed: ${acknowledged.stderr}`);
    const after = JSON.parse(readFileSync(tmpManifest, 'utf8'));
    assert.equal(after.measurements.stale, true);
    assert.ok(after.measurements.labels.includes('stale'));
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('7(i): --update validates the candidate record before writing the manifest', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'evidence-update-badrec-'));
  try {
    const realManifest = JSON.parse(readRepo('playtest/curve-manifest.json'));
    realManifest.measurements.victories = 999;
    const tmpManifest = join(tmp, 'curve-manifest.json');
    const originalText = JSON.stringify(realManifest, null, 2) + '\n';
    writeFileSync(tmpManifest, originalText, 'utf8');
    const run = runFreshnessCli(['--update', '--manifest', tmpManifest]);
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /victories/);
    assert.equal(readFileSync(tmpManifest, 'utf8'), originalText);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('7(ii): stale=true + historical label with drifted tables reports staleness and historical footer need', () => {
  const input = syntheticFixture();
  const m = measurementBlock(input);
  m.stale = true;
  m.labels = ['historical'];
  input.charts = renderBalanceCharts(
    JSON.parse(input.measurementsText).levels,
    provenanceOf(m),
    JSON.parse(input.measurementsText).run.perLevelReach,
  );
  assert.ok(Object.values(input.charts).every(svg => svg.includes('| historical</text>')));

  input.tables = { ...input.tables, hp: [4, 4], atk: [4, 4] };
  const problems = verifyEvidence(input);
  assert.ok(problems.length > 0, 'drifted tables must never return an empty problems list');
  assert.ok(problems.some(p => /stale/i.test(p)), JSON.stringify(problems));

  const currentLabelInput = syntheticFixture();
  const m2 = measurementBlock(currentLabelInput);
  m2.stale = true;
  m2.labels = ['historical'];
  currentLabelInput.tables = { ...currentLabelInput.tables, hp: [4, 4], atk: [4, 4] };
  currentLabelInput.charts = renderBalanceCharts(
    JSON.parse(currentLabelInput.measurementsText).levels,
    {
      testedSha: m2.testedSha as string,
      runDate: m2.runDate as string,
      labels: ['baseline'],
    },
    JSON.parse(currentLabelInput.measurementsText).run.perLevelReach,
  );
  const footerProblems = verifyEvidence(currentLabelInput);
  assert.ok(footerProblems.some(p => /footer/i.test(p) && /historical/.test(p)), JSON.stringify(footerProblems));
});

test('7(iii): impossible provenance records each produce a problem', () => {
  const cases: [string, (input: EvidenceInput) => void, RegExp][] = [
    ['victories > campaigns', i => { measurementBlock(i).victories = 999; }, /victories/],
    ['runDate ?', i => { measurementBlock(i).runDate = '?'; }, /runDate/],
    ['missing testedSha', i => { delete measurementBlock(i).testedSha; }, /testedSha/],
    ['non-hex testedSha', i => { measurementBlock(i).testedSha = 'g'.repeat(40); }, /testedSha/],
    ['short baseSha', i => { measurementBlock(i).baseSha = '6140398'; }, /baseSha/],
    ['quarter-level medianLevel', i => { measurementBlock(i).medianLevel = 97.25; }, /medianLevel/],
    ['medianLevel 0.5 below range', i => { measurementBlock(i).medianLevel = 0.5; }, /medianLevel/],
    ['medianLevel > 100', i => { measurementBlock(i).medianLevel = 120; }, /medianLevel/],
    ['nMin < 0', i => { measurementBlock(i).nMin = -1; }, /nMin/],
    ['nMax > campaigns', i => { measurementBlock(i).nMax = 5; }, /nMax/],
    ['empty labels', i => { measurementBlock(i).labels = []; }, /labels/],
    ['non-string label', i => { measurementBlock(i).labels = [42]; }, /labels/],
    ['empty scope', i => { measurementBlock(i).scope = ''; }, /scope/],
    ['empty seeds', i => { measurementBlock(i).seeds = ' '; }, /seeds/],
  ];
  for (const [name, mutate, pattern] of cases) {
    const input = syntheticFixture();
    mutate(input);
    const problems = verifyEvidence(input);
    assert.ok(problems.some(p => pattern.test(p)), `${name} produced no matching problem: ${JSON.stringify(problems)}`);
  }

  const substringCase = syntheticFixture();
  substringCase.manifest = {
    ...(substringCase.manifest as Record<string, unknown>),
    readmeAnchors: ['6140398', 'median level 97, 19 wins', 'docs/balance'],
  };
  substringCase.readmeText = '6140398 docs/balance median level 970, 19 wins';
  const problems = verifyEvidence(substringCase);
  assert.ok(
    problems.some(p => p.includes('median level 97, 19 wins')),
    `substring 970 must not satisfy full phrase anchor: ${JSON.stringify(problems)}`,
  );
});

test('7(iv): manifest stats inconsistent with measurements.run produce problems', () => {
  const input = syntheticFixture();
  writeSyntheticMeasurements(input, doc => {
    doc.run.victories = 2;
  });
  const problems = verifyEvidence(input);
  assert.ok(
    problems.some(p => p.includes('measurements.run.victories') && p.includes('victories')),
    JSON.stringify(problems),
  );

  const medianCase = syntheticFixture();
  writeSyntheticMeasurements(medianCase, doc => {
    doc.run.medianLevel = 88;
  });
  assert.ok(verifyEvidence(medianCase).some(p => p.includes('measurements.run.medianLevel')));
});

test('optional predecessors validate loosely for record shape without touching primary cross-checks', () => {
  const clean = syntheticFixture();
  assert.deepEqual(verifyEvidence(clean), [], 'predecessors and encounters are optional');

  const predecessor = {
    ...(measurementBlock(clean) as Record<string, unknown>),
    file: 'playtest/curve-calibration.json',
    sha256: '0'.repeat(64),
    campaigns: 40,
    victories: 19,
    medianLevel: 97,
    stale: true,
    labels: ['baseline', 'historical:6140398', 'calibration-input'],
    note: 'Data lives on in playtest/curve-calibration.json.',
  };
  clean.manifest = { ...(clean.manifest as Record<string, unknown>), predecessors: [predecessor] };
  assert.deepEqual(verifyEvidence(clean), [], 'predecessor stats/sha are not cross-checked against current measurements');

  const badEntry = syntheticFixture();
  badEntry.manifest = {
    ...(badEntry.manifest as Record<string, unknown>),
    predecessors: [{ ...predecessor, runDate: '?', testedSha: 'short' }],
  };
  const problems = verifyEvidence(badEntry);
  assert.ok(problems.some(p => p.includes('manifest.predecessors[0].runDate')), JSON.stringify(problems));
  assert.ok(problems.some(p => p.includes('manifest.predecessors[0].testedSha')), JSON.stringify(problems));

  const nonArray = syntheticFixture();
  nonArray.manifest = { ...(nonArray.manifest as Record<string, unknown>), predecessors: {} };
  assert.ok(verifyEvidence(nonArray).some(p => p.includes('manifest.predecessors must be an array')));

  const nonObjectEntry = syntheticFixture();
  nonObjectEntry.manifest = { ...(nonObjectEntry.manifest as Record<string, unknown>), predecessors: [42] };
  assert.ok(verifyEvidence(nonObjectEntry).some(p => p.includes('manifest.predecessors[0] must be an object')));
});

test('optional encounters validates non-negative integer shape and matches measurements.run.encounters when present', () => {
  const shapeOnly = syntheticFixture();
  measurementBlock(shapeOnly).encounters = 1988;
  assert.deepEqual(verifyEvidence(shapeOnly), []);

  const negative = syntheticFixture();
  measurementBlock(negative).encounters = -1;
  assert.ok(verifyEvidence(negative).some(p => p.includes('encounters')));

  const matched = syntheticFixture();
  measurementBlock(matched).encounters = 300;
  writeSyntheticMeasurements(matched, doc => { doc.run.encounters = 300; });
  assert.deepEqual(verifyEvidence(matched), []);

  const mismatched = syntheticFixture();
  measurementBlock(mismatched).encounters = 300;
  writeSyntheticMeasurements(mismatched, doc => { doc.run.encounters = 301; });
  assert.ok(verifyEvidence(mismatched).some(p => p.includes('measurements.run.encounters')));
});

test('7(v): undocumented snapshot coverage gaps fail unless labelled partial (or documented)', () => {
  const input = syntheticFixture();
  writeSyntheticMeasurements(input, doc => {
    doc.run.perLevelReach['1'] = 3;
  });
  const problems = verifyEvidence(input);
  assert.ok(
    problems.some(p => p.includes('level 1') && p.includes('2') && p.includes('3')),
    JSON.stringify(problems),
  );

  measurementBlock(input).labels = ['baseline', 'partial'];
  input.charts = renderBalanceCharts(
    JSON.parse(input.measurementsText).levels,
    provenanceOf(measurementBlock(input)),
    JSON.parse(input.measurementsText).run.perLevelReach,
  );
  assert.deepEqual(verifyEvidence(input), [], 'partial label accepts the coverage gap');

  const documented = syntheticFixture();
  writeSyntheticMeasurements(documented, doc => {
    doc.run.perLevelReach['1'] = 3;
    doc.coverageGaps = [{ level: 1, snapshotN: 2, reachN: 3, missingTraces: [3] }];
  });
  assert.deepEqual(verifyEvidence(documented), [], 'coverageGaps entry documents the missing snapshot');
});

test('measure-traces.py applies EHP deltas on synthetic 3-level campaigns and emits run/reach', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'evidence-traces-mini-'));
  try {
    const out = join(tmp, 'measurements.json');
    const miniDir = 'playtest/fixtures/traces-mini';
    const run = spawnSync(
      'python3',
      ['scripts/measure-traces.py', miniDir, out, '--expected-traces', '2', '--max-level', '3'],
      { cwd: repoRoot, encoding: 'utf8' },
    );
    assert.equal(run.status, 0, run.stderr);

    const payload = JSON.parse(readFileSync(out, 'utf8'));
    const rows = payload.levels as Record<string, number>[];
    assert.equal(rows.length, 3);
    assert.deepEqual(rows.map(r => r.level), [1, 2, 3]);
    assert.deepEqual(rows.map(r => r.n), [2, 2, 2]);
    assert.deepEqual(payload.run, {
      campaigns: 2,
      victories: 0,
      capClears: 1,
      cappedTraces: 2,
      cap: 3,
      medianLevel: 3,
      encounters: 6,
      perLevelReach: { '1': 2, '2': 2, '3': 2 },
    });
    assert.deepEqual(payload.coverageGaps, []);

    const l1 = rows[0];
    assert.equal(l1.pdmg_per_turn_med, median([40 / 4, 50 / 5]));
    assert.notEqual(l1.pdmg_per_turn_med, median([(40 + 10) / 4, (50 + 10) / 5]));
    assert.notEqual(l1.pdmg_per_turn_med, median([(40 - 20) / 4, 50 / 5]));
    assert.equal(l1.enemy_heal_per_fight_med, median([10, 10]));
    assert.equal(l1.enemy_heal_per_fight_mean, 10);
    assert.equal(l1.enemy_shield_per_fight_med, median([5, 10]));
    assert.equal(l1.hero_heal_per_fight_med, median([5, 20]));
    assert.equal(l1.hero_heal_per_fight_mean, 12.5);
    assert.equal(l1.hero_shield_per_fight_med, median([10, 0]));
    assert.equal(l1.incoming_per_turn_med, Math.round(median([15 / 4, 30 / 5]) * 100) / 100);
    assert.equal(l1.bounty_pct_med, median([15, 20]));
    assert.equal(l1.hero_atk_med, median([18, 20]));

    assert.equal(rows[1].turns_med, median([2, 4]));
    assert.equal(rows[1].pdmg_per_turn_med, median([30 / 2, 20 / 4]));
    assert.equal(rows[2].pdmg_per_turn_med, median([30 / 2, 20 / 2]));
    assert.equal(rows[2].incoming_per_turn_med, median([10 / 2, 0 / 2]));

    writeFileSync(out, 'sentinel-previous-output', 'utf8');
    const strictRun = spawnSync(
      'python3',
      ['scripts/measure-traces.py', miniDir, out],
      { cwd: repoRoot, encoding: 'utf8' },
    );
    assert.notEqual(strictRun.status, 0);
    assert.match(strictRun.stderr, /Expected exactly 40/);
    assert.equal(readFileSync(out, 'utf8'), 'sentinel-previous-output', 'failed ingest must not overwrite output');
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('7(vi): ingest rejects error outcomes and non-numbered files and reports coverage gaps', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'evidence-badtrace-'));
  try {
    const errorDir = join(tmp, 'error-traces');
    mkdirSync(errorDir);
    cpSync('playtest/fixtures/traces-mini', errorDir, { recursive: true });
    const trace1 = join(errorDir, '1.jsonl');
    const lines = readFileSync(trace1, 'utf8').trim().split('\n');
    const last = JSON.parse(lines[lines.length - 1]);
    last.details.outcome = 'error';
    lines[lines.length - 1] = JSON.stringify(last);
    writeFileSync(trace1, lines.join('\n') + '\n', 'utf8');

    const out = join(tmp, 'out.json');
    writeFileSync(out, 'keep-me', 'utf8');
    const errRun = spawnSync(
      'python3',
      ['scripts/measure-traces.py', errorDir, out, '--expected-traces', '2', '--max-level', '3'],
      { cwd: repoRoot, encoding: 'utf8' },
    );
    assert.notEqual(errRun.status, 0);
    assert.match(errRun.stderr, /outcome/);
    assert.equal(readFileSync(out, 'utf8'), 'keep-me');

    const nonNumberedDir = join(tmp, 'non-numbered');
    mkdirSync(nonNumberedDir);
    cpSync('playtest/fixtures/traces-mini/1.jsonl', join(nonNumberedDir, 'pilot.jsonl'));
    cpSync('playtest/fixtures/traces-mini/2.jsonl', join(nonNumberedDir, '2.jsonl'));
    const nnRun = spawnSync(
      'python3',
      ['scripts/measure-traces.py', nonNumberedDir, out, '--expected-traces', '2', '--max-level', '3'],
      { cwd: repoRoot, encoding: 'utf8' },
    );
    assert.notEqual(nnRun.status, 0);
    assert.match(nnRun.stderr, /integer|numbered/);

    const gapDir = join(tmp, 'gap-traces');
    mkdirSync(gapDir);
    cpSync('playtest/fixtures/traces-mini/2.jsonl', join(gapDir, '2.jsonl'));
    const gapLines = readFileSync('playtest/fixtures/traces-mini/1.jsonl', 'utf8').trim().split('\n');
    const filtered = gapLines.filter(line => {
      const rec = JSON.parse(line);
      return !(rec.snapshot && rec.snapshot.level === 1);
    });
    writeFileSync(join(gapDir, '1.jsonl'), filtered.join('\n') + '\n', 'utf8');
    const gapOut = join(tmp, 'gap.json');
    const gapRun = spawnSync(
      'python3',
      ['scripts/measure-traces.py', gapDir, gapOut, '--expected-traces', '2', '--max-level', '3'],
      { cwd: repoRoot, encoding: 'utf8' },
    );
    assert.equal(gapRun.status, 0, gapRun.stderr);
    const gapPayload = JSON.parse(readFileSync(gapOut, 'utf8'));
    assert.equal(gapPayload.levels[0].n, 1, 'snapshot coverage n drops to 1');
    assert.equal(gapPayload.run.perLevelReach['1'], 2, 'terminal reach remains 2');
    assert.deepEqual(gapPayload.coverageGaps[0], {
      level: 1,
      snapshotN: 1,
      reachN: 2,
      missingTraces: [1],
    });
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('measure-traces.py --waves matches live getEncounterWave for levels 1-100', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const run = spawnSync('python3', ['scripts/measure-traces.py', '--waves'], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr);
  const waves = JSON.parse(run.stdout) as Record<string, string[]>;
  assert.equal(Object.keys(waves).length, 100);
  for (let level = 1; level <= 100; level++) {
    assert.deepEqual(waves[String(level)], getEncounterWave(level), `level ${level}`);
  }
});

test('F5(c): dbb4022 run-specific totals live in a fixed fixture and pass verifyEvidence against manifest record', () => {
  const r = dbbRunFixture.run;
  const input = buildFixtureInput({
    campaigns: r.campaigns,
    victories: r.victories,
    medianLevel: r.medianLevel,
    encounters: r.encounters,
    labels: dbbRunFixture.provenance.labels,
  });
  const m = measurementBlock(input);
  m.testedSha = dbbRunFixture.provenance.testedSha;
  m.baseSha = dbbRunFixture.provenance.testedSha;
  m.runDate = dbbRunFixture.provenance.runDate;
  const prefix = dbbRunFixture.provenance.testedSha.slice(0, 7);
  (input.manifest as Record<string, unknown>).readmeAnchors = [prefix, `current observed evidence: the ${prefix} free replay`];
  input.readmeText = `current observed evidence: the ${prefix} free replay`;
  input.charts = renderBalanceCharts(
    JSON.parse(input.measurementsText).levels,
    provenanceOf(m),
    JSON.parse(input.measurementsText).run.perLevelReach,
    frozenKappa,
  );
  assert.deepEqual(verifyEvidence(input), []);
  for (const svg of Object.values(input.charts)) {
    assert.ok(svg.includes(`| tested ${dbbRunFixture.provenance.testedSha} | run ${dbbRunFixture.provenance.runDate} | current</text>`));
  }
});

test('F3(a): engine fingerprint hashes ENEMY_DEFS base HP/ATK so base-stat drift is detected', () => {
  const liveTables = currentEngineTables();
  assert.equal(liveTables.base.drifter.atk, 10);
  const baseSha = engineTablesSha256(liveTables);
  assert.notEqual(baseSha, sha256(JSON.stringify([liveTables.hp, liveTables.atk])), 'hash covers base stats, not only multiplier arrays');

  const input = syntheticFixture();
  const drifted: EngineTables = structuredClone(input.tables);
  drifted.base.drifter = { hp: drifted.base.drifter.hp, atk: 20 };
  assert.notEqual(engineTablesSha256(drifted), engineTablesSha256(input.tables));
  input.tables = drifted;
  const problems = verifyEvidence(input);
  assert.ok(problems.some(p => /stale/i.test(p) && /sha256|tables/i.test(p)), JSON.stringify(problems));
});

test('F3(b): stale=true alone or partial/smoke/incompatible labels render matching non-current footers and fail on current footers', () => {
  // stale=true without a "stale" label must still produce a stale footer.
  const staleOnly = syntheticFixture();
  measurementBlock(staleOnly).stale = true;
  staleOnly.charts = renderBalanceCharts(
    JSON.parse(staleOnly.measurementsText).levels,
    provenanceOf(measurementBlock(staleOnly)),
    JSON.parse(staleOnly.measurementsText).run.perLevelReach,
    frozenKappa,
  );
  assert.ok(Object.values(staleOnly.charts).every(svg => svg.includes('| stale</text>') && !svg.includes('| current</text>')));
  assert.deepEqual(verifyEvidence(staleOnly), []);

  // Forged current footer with stale=true manifest fails footer verification.
  const forgedStale = syntheticFixture();
  measurementBlock(forgedStale).stale = true;
  const pStale = verifyEvidence(forgedStale);
  assert.ok(pStale.some(p => /footer/i.test(p) && /stale/.test(p)), JSON.stringify(pStale));

  for (const label of ['partial', 'smoke', 'incompatible']) {
    const qualified = syntheticFixture();
    const m = measurementBlock(qualified);
    m.labels = ['baseline', label];
    qualified.charts = renderBalanceCharts(
      JSON.parse(qualified.measurementsText).levels,
      provenanceOf(m),
      JSON.parse(qualified.measurementsText).run.perLevelReach,
      frozenKappa,
    );
    assert.ok(Object.values(qualified.charts).every(svg => svg.includes(`| ${label}</text>`)));
    assert.deepEqual(verifyEvidence(qualified), []);

    const withCurrentFooter = syntheticFixture();
    measurementBlock(withCurrentFooter).labels = ['baseline', label];
    const problems = verifyEvidence(withCurrentFooter);
    assert.ok(problems.some(p => /footer/i.test(p) && p.includes(label)), `${label}: ${JSON.stringify(problems)}`);
  }
});

test('F3(c): missing perLevelReach keys or missing perLevelReach object fail verification', () => {
  const input = syntheticFixture();
  writeSyntheticMeasurements(input, doc => {
    delete doc.run.perLevelReach['37'];
  });
  assert.ok(verifyEvidence(input).some(p => p.includes('perLevelReach') && p.includes('37')));

  const noObj = syntheticFixture();
  writeSyntheticMeasurements(noObj, doc => {
    delete (doc.run as unknown as Record<string, unknown>).perLevelReach;
  });
  assert.ok(verifyEvidence(noObj).some(p => p.includes('perLevelReach')));
});

test('F3(d): snapshot n greater than terminal reach fails even with partial label or coverageGaps', () => {
  const input = syntheticFixture();
  writeSyntheticMeasurements(input, doc => {
    doc.run.perLevelReach['100'] = 1;
    (doc.levels[99] as { n: number }).n = 40;
  });
  const m = measurementBlock(input);
  m.nMax = 40;
  input.charts = renderBalanceCharts(
    JSON.parse(input.measurementsText).levels,
    provenanceOf(m),
    JSON.parse(input.measurementsText).run.perLevelReach,
    frozenKappa,
  );
  assert.ok(verifyEvidence(input).some(p => /exceeds terminal reach/.test(p)));

  m.labels = ['baseline', 'partial'];
  writeSyntheticMeasurements(input, doc => {
    doc.coverageGaps = [];
  });
  assert.ok(verifyEvidence(input).some(p => /exceeds terminal reach/.test(p)), 'partial label never excuses n > reach');
});

test('F3(e): testedSha divergence from README evidence sentence or anchors fails verification', () => {
  const otherSha = 'abcdef0123456789abcdef0123456789abcdef01';
  const input = syntheticFixture();
  measurementBlock(input).testedSha = otherSha;
  input.charts = renderBalanceCharts(
    JSON.parse(input.measurementsText).levels,
    provenanceOf(measurementBlock(input)),
    JSON.parse(input.measurementsText).run.perLevelReach,
    frozenKappa,
  );
  const problems = verifyEvidence(input);
  assert.ok(problems.some(p => p.includes(otherSha.slice(0, 7))), JSON.stringify(problems));

  // Updating anchors alone is not enough when README sentence names old SHA, and vice versa.
  (input.manifest as Record<string, unknown>).readmeAnchors = [otherSha.slice(0, 7)];
  assert.ok(verifyEvidence(input).some(p => /current observed evidence sentence/.test(p)));
  (input.manifest as Record<string, unknown>).readmeAnchors = [otherSha.slice(0, 7)];
  input.readmeText = `current observed evidence: replay at ${otherSha.slice(0, 7)}`;
  assert.deepEqual(verifyEvidence(input), []);
});

test('F4(c): verifyEvidence fails on Infinity, Inf or NaN substrings in committed SVGs', () => {
  for (const bad of ['Infinity', 'Inf', 'NaN']) {
    const input = syntheticFixture();
    input.charts['pressure-turns-risk.svg'] = input.charts['pressure-turns-risk.svg'].replace('</svg>', `<text x="10" y="10">${bad}</text></svg>`);
    const problems = verifyEvidence(input);
    assert.ok(problems.some(p => /Infinity\/Inf\/NaN/.test(p)), `${bad} not caught: ${JSON.stringify(problems)}`);
  }
});

test('F5(b): victories=0 and half-level medianLevel (44.5) validate against manifest record', () => {
  const half = buildFixtureInput({ campaigns: 40, victories: 0, medianLevel: 44.5, encounters: 1800 });
  assert.deepEqual(verifyEvidence(half), []);

  const halfWin = buildFixtureInput({ campaigns: 40, victories: 1, medianLevel: 44.5 });
  assert.deepEqual(verifyEvidence(halfWin), []);

  // Even a manifest with matching mutable run totals still rejects non-integer/non-.5 medians.
  const m = measurementBlock(halfWin);
  m.medianLevel = 44.25;
  assert.ok(verifyEvidence(halfWin).some(p => p.includes('medianLevel')));
});

test('Astra follow-up 1a: victories greater than perLevelReach["100"] fails verification', () => {
  const nByLevel = Array.from({ length: 100 }, (_, i) => (i < 99 ? 2 : 1));
  const reachByLevel = [...nByLevel];
  const clean = buildFixtureInput({ campaigns: 2, victories: 1, nByLevel, reachByLevel });
  assert.deepEqual(verifyEvidence(clean), [], 'victories=1 <= reach[100]=1 passes');

  const bad = buildFixtureInput({ campaigns: 2, victories: 2, nByLevel, reachByLevel });
  const problems = verifyEvidence(bad);
  assert.ok(
    problems.some(p => /victories \(2\) exceeds perLevelReach\["100"\]/.test(p)),
    `expected victories>reach[100] problem: ${JSON.stringify(problems)}`,
  );
});

test('Astra follow-up 1b: capClears>0 never renders or verifies as current and statusFor drives CLI output', () => {
  const nByLevel = Array.from({ length: 100 }, (_, i) => (i < 85 ? 40 : 0));
  const reachByLevel = [...nByLevel];
  const input = buildFixtureInput({
    campaigns: 40,
    victories: 0,
    capClears: 40,
    medianLevel: 85,
    nByLevel,
    reachByLevel,
    labels: ['free-decisions', 'full-campaign'],
  });
  assert.ok(Object.values(input.charts).every(svg => svg.includes('| partial</text>') && !svg.includes('| current</text>')));
  assert.deepEqual(verifyEvidence(input), [], 'capClears with non-current footer passes verifyEvidence');
  assert.equal(statusFor(input.manifest), 'partial');
  assert.equal(statusFor({ measurements: measurementBlock(input) }), 'partial');

  const forged = structuredClone(input.charts);
  for (const k of Object.keys(forged)) forged[k] = forged[k].replace('| partial</text>', '| current</text>');
  input.charts = forged;
  const problems = verifyEvidence(input);
  assert.ok(problems.length > 0 && problems.some(p => /current|footer/i.test(p)), JSON.stringify(problems));

  const tmp = mkdtempSync(join(tmpdir(), 'cap-status-cli-'));
  try {
    const realManifest = JSON.parse(readRepo('playtest/curve-manifest.json'));
    const rows = JSON.parse(input.measurementsText).levels;
    const run = JSON.parse(input.measurementsText).run;
    const m = realManifest.measurements;
    delete m.capClears;
    Object.assign(m, {
      campaigns: 40,
      victories: 0,
      capClears: 40,
      medianLevel: 85,
      labels: ['free-decisions', 'full-campaign'],
      nMin: 0,
      nMax: 40,
      scope: 'capped-run',
      settings: 'maxLevel 85, synthetic',
    });
    const payload = { levels: rows, run, coverageGaps: [] };
    const measurementsText = JSON.stringify(payload);
    const manifestPath = join(tmp, 'manifest.json');
    const measPath = join(tmp, 'measurements.json');
    const balDir = join(tmp, 'balance');
    mkdirSync(balDir);
    writeFileSync(manifestPath, JSON.stringify(realManifest, null, 2) + '\n');
    writeFileSync(measPath, measurementsText);
    const args = ['--manifest', manifestPath, '--measurements', measPath, '--balance-dir', balDir];

    // Render via the chart CLI path provenance (manifest labels lack partial; capClears drives partial statusFor).
    const prov = { testedSha: m.testedSha, runDate: m.runDate, labels: m.labels, stale: false, capClears: 40 };
    const charts = renderBalanceCharts(rows, prov, run.perLevelReach, frozenKappa);
    for (const [name, svg] of Object.entries(charts)) writeFileSync(join(balDir, name), svg);

    const upd = runFreshnessCli(['--update', ...args]);
    assert.equal(upd.status, 0, `expected --update to accept partial-qualified capped charts: ${upd.stderr}`);
    const ver = runFreshnessCli(args);
    assert.equal(ver.status, 0, ver.stderr);
    assert.match(ver.stdout, /Evidence fresh \(partial\)/);
    assert.ok(!ver.stdout.includes('Evidence fresh:'), `must not print bare Evidence fresh: ${ver.stdout}`);

    // Forged current footers are refused by both --update and verify.
    const currentChartsDir = join(tmp, 'current-charts');
    mkdirSync(currentChartsDir);
    for (const [name, svg] of Object.entries(charts)) {
      writeFileSync(join(currentChartsDir, name), svg.replace('| partial</text>', '| current</text>'));
    }
    const forgedArgs = ['--manifest', manifestPath, '--measurements', measPath, '--balance-dir', currentChartsDir];
    const verForged = runFreshnessCli(forgedArgs);
    assert.notEqual(verForged.status, 0, 'verify must refuse current footers for capClears=40');
    assert.match(verForged.stderr, /current|footer/i);

    // Historical label verify prints Evidence historical rather than bare Evidence fresh.
    const mAfter = JSON.parse(readFileSync(manifestPath, 'utf8'));
    mAfter.measurements.labels = ['historical:dbb4022'];
    mAfter.measurements.stale = true;
    writeFileSync(manifestPath, JSON.stringify(mAfter, null, 2) + '\n');
    const histCharts = renderBalanceCharts(rows, {
      testedSha: mAfter.measurements.testedSha,
      runDate: mAfter.measurements.runDate,
      labels: mAfter.measurements.labels,
      stale: true,
    }, run.perLevelReach, frozenKappa);
    for (const [name, svg] of Object.entries(histCharts)) writeFileSync(join(balDir, name), svg);
    const verHist = runFreshnessCli(args);
    assert.equal(verHist.status, 0, verHist.stderr);
    assert.match(verHist.stdout, /Evidence historical/);
    assert.ok(!verHist.stdout.includes('Evidence fresh:'), verHist.stdout);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('Astra follow-up 1c: zero-reach-at-L100 zero-tail evidence needs an explicit non-current label and footer', () => {
  const nByLevel = Array.from({ length: 100 }, (_, i) => (i < 85 ? 40 : 0));
  const unlabelled = buildFixtureInput({
    campaigns: 40,
    victories: 0,
    medianLevel: 85,
    nByLevel,
    reachByLevel: [...nByLevel],
    labels: ['free-decisions', 'full-campaign'],
  });
  // Renderer derives non-current footer status even before label fix, and verify demands an explicit label.
  assert.ok(Object.values(unlabelled.charts).every(svg => svg.includes('| partial</text>') && !svg.includes('| current</text>')));
  const unlabelledProblems = verifyEvidence(unlabelled);
  assert.ok(unlabelledProblems.some(p => /explicit non-current label/.test(p)), JSON.stringify(unlabelledProblems));

  const labelled = buildFixtureInput({
    campaigns: 40,
    victories: 0,
    medianLevel: 85,
    nByLevel,
    reachByLevel: [...nByLevel],
    labels: ['free-decisions', 'partial'],
  });
  assert.deepEqual(verifyEvidence(labelled), [], 'zero-tail with partial label and partial footers passes');
});

test('Astra follow-up 4: engine fingerprint hashes all 100 resolved wave lists so L1 drifter->rustler swap fails verify and --update', () => {
  const live = currentEngineTables();
  assert.equal(live.waves?.length, 100);
  assert.ok(getEncounterWave(1).includes('drifter'));
  assert.ok(live.waves?.[0].includes('drifter'));

  const swapped: EngineTables = structuredClone(live);
  swapped.waves![0] = swapped.waves![0].split(',').map(k => (k === 'drifter' ? 'rustler' : k)).join(',');
  assert.notEqual(swapped.waves?.[0], live.waves?.[0]);
  assert.deepEqual(swapped.base, live.base, 'base stats unchanged in pure wave-composition swap');
  assert.notEqual(engineTablesSha256(swapped), engineTablesSha256(live));

  const committed = committedInput();
  committed.tables = swapped;
  const verifyProblems = verifyEvidence(committed);
  assert.ok(verifyProblems.some(p => /stale/i.test(p) && /tables/i.test(p)), JSON.stringify(verifyProblems));

  const tmp = mkdtempSync(join(tmpdir(), 'wave-drift-update-'));
  try {
    const manifest = JSON.parse(readRepo('playtest/curve-manifest.json'));
    manifest.engine.tablesSha256 = engineTablesSha256(swapped);
    const tmpManifest = join(tmp, 'manifest.json');
    const originalText = JSON.stringify(manifest, null, 2) + '\n';
    writeFileSync(tmpManifest, originalText, 'utf8');
    const refused = runFreshnessCli(['--update', '--manifest', tmpManifest]);
    assert.notEqual(refused.status, 0, `wave-composition drift must be refused by --update: ${refused.stdout}`);
    assert.match(refused.stderr, /engine tables|REFUSED/);
    assert.equal(readFileSync(tmpManifest, 'utf8'), originalText);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

function runChartCli(args: string[]) {
  return spawnSync(process.execPath, ['--import', 'tsx', 'playtest/balance-charts.ts', ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

test('Sol 3: actual chart CLI and freshness CLI both derive partial from run.cappedTraces when manifest.capClears is omitted', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'sol3-cap-cli-'));
  try {
    const nByLevel = Array.from({ length: 100 }, (_, i) => (i < 50 ? 40 : 1));
    const baseInput = buildFixtureInput({
      campaigns: 40,
      victories: 0,
      medianLevel: 40,
      nByLevel,
      reachByLevel: [...nByLevel],
      labels: ['free-decisions', 'full-campaign'],
    });
    const doc = JSON.parse(baseInput.measurementsText);
    // Capped clear plus L100 reach (Sol's case): capClears=1, cappedTraces>0, reach100=1.
    doc.run = {
      campaigns: 40,
      victories: 0,
      capClears: 1,
      cappedTraces: 2,
      cap: 85,
      medianLevel: 40,
      encounters: 1000,
      perLevelReach: Object.fromEntries(nByLevel.map((n, i) => [String(i + 1), n])),
    };
    const measurementsText = JSON.stringify(doc);
    const realManifest = JSON.parse(readRepo('playtest/curve-manifest.json'));
    const m = realManifest.measurements;
    delete m.capClears;
    delete m.cappedTraces;
    Object.assign(m, {
      sha256: sha256(measurementsText),
      campaigns: 40,
      victories: 0,
      medianLevel: 40,
      encounters: 1000,
      nMin: 1,
      nMax: 40,
      labels: ['free-decisions', 'full-campaign'],
      stale: false,
      scope: 'capped-run',
    });

    const manifestPath = join(tmp, 'manifest.json');
    const measPath = join(tmp, 'measurements.json');
    const balDir = join(tmp, 'balance');
    mkdirSync(balDir);
    writeFileSync(manifestPath, JSON.stringify(realManifest, null, 2) + '\n');
    writeFileSync(measPath, measurementsText);
    const args = ['--manifest', manifestPath, '--measurements', measPath, '--balance-dir', balDir];

    const chartRun = runChartCli(args);
    assert.equal(chartRun.status, 0, `chart CLI failed: ${chartRun.stderr}`);
    const chartNames = Object.keys(JSON.parse(JSON.stringify(baseInput.charts)));
    assert.equal(chartNames.length, 4);
    for (const name of chartNames) {
      const svg = readFileSync(join(balDir, name), 'utf8');
      assert.ok(svg.includes('| partial</text>') && !svg.includes('| current</text>'), `${name} footer must be partial`);
    }

    const verBefore = runFreshnessCli(args);
    assert.equal(verBefore.status, 0, `verify (pre-update) failed: ${verBefore.stderr}`);
    assert.match(verBefore.stdout, /Evidence fresh \(partial\)/);
    assert.match(verBefore.stdout, /lower-cap input/);
    assert.ok(!verBefore.stdout.includes('Evidence fresh:'), verBefore.stdout);

    const upd = runFreshnessCli(['--update', ...args]);
    assert.equal(upd.status, 0, `--update failed: ${upd.stderr}`);
    const verAfter = runFreshnessCli(args);
    assert.equal(verAfter.status, 0, `verify (post-update) failed: ${verAfter.stderr}`);
    assert.match(verAfter.stdout, /Evidence fresh \(partial\)/);

    const currentDir = join(tmp, 'current-charts');
    mkdirSync(currentDir);
    for (const name of chartNames) {
      writeFileSync(join(currentDir, name), readFileSync(join(balDir, name), 'utf8').replace('| partial</text>', '| current</text>'));
    }
    const verForged = runFreshnessCli(['--manifest', manifestPath, '--measurements', measPath, '--balance-dir', currentDir]);
    assert.notEqual(verForged.status, 0, 'forged current footers must fail verification');
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('Sol 4 / Astra non-blocking: stale label alone reports "via label" (never stale=true); flag reports measurements.stale=true', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'stale-source-cli-'));
  try {
    const measurementsText = readRepo('playtest/curve-measurements.json');
    const manifest = JSON.parse(readRepo('playtest/curve-manifest.json'));
    const m = manifest.measurements;
    m.stale = false;
    m.labels = ['free-decisions', 'stale'];
    delete m.capClears;

    const manifestPath = join(tmp, 'manifest.json');
    const measPath = join(tmp, 'measurements.json');
    const balDir = join(tmp, 'balance');
    mkdirSync(balDir);
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
    writeFileSync(measPath, measurementsText);
    const args = ['--manifest', manifestPath, '--measurements', measPath, '--balance-dir', balDir];

    const chartRun = runChartCli(args);
    assert.equal(chartRun.status, 0, chartRun.stderr);
    for (const name of Object.keys(readRepoSvgNames())) {
      assert.ok(readFileSync(join(balDir, name), 'utf8').includes('| stale</text>'), `${name} must carry stale footer`);
    }

    const verLabel = runFreshnessCli(args);
    assert.equal(verLabel.status, 0, verLabel.stderr);
    assert.match(verLabel.stdout, /Evidence consistent but stale/);
    assert.match(verLabel.stdout, /stale via label/);
    assert.match(verLabel.stdout, /via label/);
    assert.ok(!verLabel.stdout.includes('stale=true'), `label-only message must not claim stale=true: ${verLabel.stdout}`);

    m.stale = true;
    m.labels = ['free-decisions'];
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
    const verFlag = runFreshnessCli(args);
    assert.equal(verFlag.status, 0, verFlag.stderr);
    assert.match(verFlag.stdout, /Evidence consistent but stale/);
    assert.ok(verFlag.stdout.includes('measurements.stale=true'), verFlag.stdout);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

function readRepoSvgNames(): Record<string, boolean> {
  return Object.fromEntries(
    readdirSync(join(repoRoot, 'docs/balance'))
      .filter(f => f.endsWith('.svg'))
      .map(f => [f, true]),
  );
}
