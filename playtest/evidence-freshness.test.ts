import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { ENEMY_ATK_MULTIPLIERS, ENEMY_HP_MULTIPLIERS, getEncounterWave } from '../src/data/enemies';
import { renderBalanceCharts } from './balance-charts';
import { verifyEvidence, type EvidenceInput } from './evidence-freshness';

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

function syntheticFixture(): EvidenceInput {
  const rows = Array.from({ length: 100 }, (_, i) => ({
    level: i + 1,
    n: 20 + (i % 20),
    n_enemies: 1,
    hero_atk_med: 20 + i,
    hero_mult_med: 1,
    hero_maxhp_med: 180,
    pdmg_per_turn_med: 10,
    incoming_per_turn_med: 5,
    kappa: 0.25,
  }));
  const measurementsText = JSON.stringify(rows, null, 2);
  const tables = { hp: [0.5, 1, 2], atk: [0.65, 1, 2] };
  return {
    manifest: {
      calibration: {
        status: 'frozen',
        curveCommit: '858ff48',
        baseSha: '6140398',
        generator: 'playtest/enemy-curve.ts',
        note: 'Tuning inputs are frozen and distinct from measurements.',
      },
      measurements: {
        file: 'playtest/curve-measurements.json',
        sha256: sha256(measurementsText),
        source: 'inline-synthetic',
        runDate: '2026-12-23',
        runDateNote: 'synthetic fixture date note',
        baseSha: '6140398',
        decisionModel: 'synthetic/model',
        seeds: '1–2',
        settings: 'maxLevel 100, seeded RNG',
        campaigns: 2,
        victories: 1,
        medianLevel: 50,
        sampleSizes: 'n=20–39',
        failures: 0,
        truncations: 0,
        scope: 'full-campaign',
        labels: ['baseline'],
        stale: false,
        nMin: 20,
        nMax: 39,
      },
      engine: {
        file: 'src/data/enemies.ts',
        tablesSha256: sha256(JSON.stringify([tables.hp, tables.atk])),
      },
      readmeAnchors: ['anchor-alpha', 'anchor-beta'],
    },
    measurementsText,
    tables,
    charts: renderBalanceCharts(rows),
    readmeText: 'anchors: anchor-alpha and anchor-beta',
  };
}

const measurementBlock = (input: EvidenceInput) =>
  (input.manifest as Record<string, Record<string, unknown>>).measurements;

test('verifyEvidence returns zero problems on the committed repo files', () => {
  const charts: Record<string, string> = {};
  for (const name of readdirSync(join(repoRoot, 'docs/balance')).filter(f => f.endsWith('.svg'))) {
    charts[name] = readRepo(`docs/balance/${name}`);
  }
  const problems = verifyEvidence({
    manifest: JSON.parse(readRepo('playtest/curve-manifest.json')),
    measurementsText: readRepo('playtest/curve-measurements.json'),
    tables: { hp: Array.from(ENEMY_HP_MULTIPLIERS), atk: Array.from(ENEMY_ATK_MULTIPLIERS) },
    charts,
    readmeText: readRepo('README.md'),
  });
  assert.deepEqual(problems, []);
});

test('evidence freshness CLI verify exits 0 on the committed repo', () => {
  const result = spawnSync(
    process.execPath,
    ['--import', 'tsx', 'playtest/evidence-freshness.ts'],
    { cwd: repoRoot, encoding: 'utf8' },
  );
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

test('engine tables drift requires stale flag and stale/historical label', () => {
  const input = syntheticFixture();
  input.tables = { hp: [9, 9], atk: [9] };
  const unlabelled = verifyEvidence(input);
  assert.ok(unlabelled.some(p => /stale/i.test(p)), JSON.stringify(unlabelled));

  measurementBlock(input).stale = true;
  measurementBlock(input).labels = ['stale'];
  assert.deepEqual(verifyEvidence(input), []);

  measurementBlock(input).stale = false;
  assert.ok(verifyEvidence(input).some(p => /stale/i.test(p)));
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

test('measure-traces.py applies EHP deltas on synthetic 3-level campaigns', t => {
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

    const rows = JSON.parse(readFileSync(out, 'utf8')) as Record<string, number>[];
    assert.equal(rows.length, 3);
    assert.deepEqual(rows.map(r => r.level), [1, 2, 3]);
    assert.deepEqual(rows.map(r => r.n), [2, 2, 2]);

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

    const strictRun = spawnSync(
      'python3',
      ['scripts/measure-traces.py', miniDir, out],
      { cwd: repoRoot, encoding: 'utf8' },
    );
    assert.notEqual(strictRun.status, 0);
    assert.match(strictRun.stderr, /Expected exactly 40/);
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
