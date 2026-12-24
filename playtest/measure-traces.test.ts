import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { renderBalanceCharts } from './balance-charts';
import {
  currentEngineTables,
  engineTablesSha256,
  verifyEvidence,
  type EvidenceInput,
} from './evidence-freshness';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const calibration = JSON.parse(readFileSync(join(repoRoot, 'playtest/curve-calibration.json'), 'utf8')) as {
  levels: { kappa: number }[];
};
const frozenKappa = calibration.levels.map(r => r.kappa);
const FULL_SHA = '61403982d615e77e278a16bc0c29a0e2bc29cde3';

const hasPython3 = (() => {
  try {
    return spawnSync('python3', ['--version'], { stdio: 'ignore' }).status === 0;
  } catch {
    return false;
  }
})();

type Snap = Record<string, unknown> & { level: number; phase?: string; hero: Record<string, number> };
type Details = Record<string, unknown> & { turnsPerLevel: Record<string, number> };

type IngestPayload = {
  levels: Record<string, unknown>[];
  run: {
    campaigns: number;
    victories: number;
    capClears?: number;
    medianLevel: number;
    encounters: number;
    perLevelReach: Record<string, number>;
  };
};

const miniSnapshots = readFileSync(join(repoRoot, 'playtest/fixtures/traces-mini/1.jsonl'), 'utf8')
  .trim()
  .split('\n')
  .map(line => JSON.parse(line) as { snapshot?: Snap })
  .filter(r => r.snapshot)
  .map(r => r.snapshot as Snap);

function makeSnap(templateIdx: number, level: number, heroOverrides: Record<string, number> = {}, phase = 'combat'): Snap {
  const s = structuredClone(miniSnapshots[templateIdx % miniSnapshots.length]);
  s.level = level;
  (s as Record<string, unknown>).maxLevel = 100;
  s.phase = phase;
  s.hero = { ...s.hero, ...heroOverrides };
  return s;
}

function writeCampaign(dir: string, index: number, snaps: Snap[], details: Details): void {
  const lines = [
    ...snaps.map(s => JSON.stringify({ snapshot: s })),
    JSON.stringify({ details }),
  ];
  writeFileSync(join(dir, `${index}.jsonl`), lines.join('\n') + '\n', 'utf8');
}

function runIngest(args: string[]) {
  return spawnSync('python3', ['scripts/measure-traces.py', ...args], {
    cwd: repoRoot,
    encoding: 'utf8',
  });
}

function buildVerifiedInput(
  payload: IngestPayload,
  opts: { labels: string[]; testedSha?: string },
): EvidenceInput {
  const testedSha = opts.testedSha ?? FULL_SHA;
  const prefix = testedSha.slice(0, 7);
  const tables = currentEngineTables();
  const ns = payload.levels.map(r => r.n as number);
  const m: Record<string, unknown> = {
    file: 'playtest/curve-measurements.json',
    sha256: '',
    source: 'synthetic-fixture-dir',
    runDate: '2026-12-22',
    runDateNote: 'synthetic fixture date note',
    baseSha: testedSha,
    testedSha,
    decisionModel: 'synthetic/model',
    seeds: 'synthetic',
    settings: 'synthetic settings',
    campaigns: payload.run.campaigns,
    victories: payload.run.victories,
    medianLevel: payload.run.medianLevel,
    encounters: payload.run.encounters,
    sampleSizes: 'computed by --update/test from rows',
    failures: 0,
    truncations: 0,
    scope: 'synthetic',
    labels: opts.labels,
    stale: false,
    nMin: Math.min(...ns),
    nMax: Math.max(...ns),
  };
  if (payload.run.capClears !== undefined) m.capClears = payload.run.capClears;
  const measurementsText = JSON.stringify(payload);
  m.sha256 = createHash('sha256').update(measurementsText, 'utf8').digest('hex');
  const provenance = {
    testedSha,
    runDate: m.runDate as string,
    labels: opts.labels,
    stale: false,
    ...(payload.run.capClears !== undefined ? { capClears: payload.run.capClears } : {}),
  };
  const evidencePhrase = `current observed evidence: synthetic ingest tested ${prefix}`;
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
      engine: { file: 'src/data/enemies.ts', tablesSha256: engineTablesSha256(tables) },
      readmeAnchors: [prefix, evidencePhrase],
    },
    measurementsText,
    tables,
    charts: renderBalanceCharts(payload.levels, provenance, payload.run.perLevelReach, frozenKappa),
    readmeText: evidencePhrase,
  };
}

test('F2: two-turn 50-shield expiry fixture yields 0 incoming (not 25/turn) and tracks expiry separately', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'mt-shield-'));
  try {
    // Exact Astra repro: two turns at L10 in a 40-trace run, shield 50 -> 0 at unchanged HP ending in power_draft.
    const variantDir = join(tmp, 'variant');
    mkdirSync(variantDir);
    for (let i = 1; i <= 40; i++) {
      const snaps: Snap[] = [];
      const turns: Record<string, number> = {};
      for (let l = 1; l <= 100; l++) {
        if (l === 10) {
          snaps.push(makeSnap(0, 10, { hp: 180, shield: 50 }, 'combat'));
          snaps.push(makeSnap(1, 10, { hp: 180, shield: 0 }, 'power_draft'));
        } else {
          snaps.push(makeSnap(0, l));
          snaps.push(makeSnap(1, l));
        }
        turns[String(l)] = 2;
      }
      writeCampaign(variantDir, i, snaps, {
        outcome: i === 1 ? 'victory' : 'defeat',
        levelReached: 100,
        turnsPerLevel: turns,
      });
    }
    const out = join(tmp, 'variant.json');
    const run = runIngest([variantDir, out]);
    assert.equal(run.status, 0, run.stderr);
    const l10 = JSON.parse(readFileSync(out, 'utf8')).levels[9];
    assert.equal(l10.incoming_per_turn_med, 0, 'pure shield expiry must not count as incoming');
    assert.equal(l10.shield_expiry_per_fight_med, 50);
    assert.equal(l10.shield_expiry_per_fight_mean, 50);

    // Boundary with partial HP loss keeps HP loss and subtracts shield drop, plus next-level boundary.
    const miniDir = join(tmp, 'mini');
    mkdirSync(miniDir);
    for (let i = 1; i <= 2; i++) {
      const snaps: Snap[] = [
        makeSnap(0, 1, { hp: 180, shield: 50 }, 'combat'),
        makeSnap(0, 1, { hp: 170, shield: 50 }, 'combat'),
        makeSnap(0, 1, { hp: 170, shield: 40 }, 'bounty_draft'),
        makeSnap(0, 2, { hp: 170, shield: 0 }, 'combat'),
        makeSnap(0, 2, { hp: 165, shield: 0 }, 'combat'),
      ];
      writeCampaign(miniDir, i, snaps, {
        outcome: 'defeat',
        levelReached: 2,
        turnsPerLevel: { '1': 2, '2': 2 },
      });
    }
    const miniOut = join(tmp, 'mini.json');
    const miniRun = runIngest([miniDir, miniOut, '--expected-traces', '2', '--max-level', '2']);
    assert.equal(miniRun.status, 0, miniRun.stderr);
    const rows = JSON.parse(readFileSync(miniOut, 'utf8')).levels;
    assert.equal(rows[0].incoming_per_turn_med, 5, '10 HP combat loss over 2 turns = 5; 50 shield expiry excluded');
    assert.equal(rows[0].shield_expiry_per_fight_med, 50);
    assert.equal(rows[1].incoming_per_turn_med, 2.5, 'cross-level boundary shield 40->0 excluded from L2 incoming; 5 HP over 2 turns');
    assert.equal(rows[1].shield_expiry_per_fight_med, 0, 'L2 expiry counted on L2 interval only');
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('F2: committed measurements reflect regenerated incoming medians and updated manifest proxy text', () => {
  const fixture = JSON.parse(readFileSync(join(repoRoot, 'playtest/fixtures/evidence-dbb4022-run.json'), 'utf8')) as {
    incomingShift: { level: number; before: number; after: number };
  };
  const measurements = JSON.parse(readFileSync(join(repoRoot, 'playtest/curve-measurements.json'), 'utf8')) as {
    levels: Record<string, number>[];
  };
  const manifest = JSON.parse(readFileSync(join(repoRoot, 'playtest/curve-manifest.json'), 'utf8')) as {
    measurements: { incomingProxy: string; kappaBasis: string };
  };
  const row = measurements.levels[fixture.incomingShift.level - 1];
  assert.equal(row.incoming_per_turn_med, fixture.incomingShift.after);
  assert.notEqual(row.incoming_per_turn_med, fixture.incomingShift.before);
  assert.equal(
    manifest.measurements.incomingProxy,
    'excludes shield expiry at duel boundaries; net proxy; last-action changes can be lost — see limits',
  );
  assert.ok(manifest.measurements.kappaBasis.includes('frozen'));
  for (const r of measurements.levels) {
    assert.equal(typeof r.shield_expiry_per_fight_med, 'number');
    assert.equal(typeof r.shield_expiry_per_fight_mean, 'number');
  }
});

test('F4(a): Astra L20 missing/zero turns fixture fails ingest before touching output', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'mt-badturn-'));
  try {
    for (const mode of ['missing', 'zero', 'non-dict'] as const) {
      const dir = join(tmp, mode);
      mkdirSync(dir);
      for (let i = 1; i <= 40; i++) {
        const reached = i === 1 ? 100 : 45;
        const snaps: Snap[] = [];
        for (let l = 1; l <= reached; l++) {
          snaps.push(makeSnap(0, l), makeSnap(1, l));
        }
        const turns: Record<string, number> = {};
        for (let l = 1; l <= reached; l++) turns[String(l)] = 2;
        if (mode === 'missing') delete turns['20'];
        if (mode === 'zero') turns['20'] = 0;
        writeCampaign(dir, i, snaps, {
          outcome: i === 1 ? 'victory' : 'defeat',
          levelReached: reached,
          turnsPerLevel: mode === 'non-dict' && i === 1 ? (null as unknown as Record<string, number>) : turns,
        });
      }
      const out = join(tmp, `${mode}.json`);
      writeFileSync(out, 'untouched', 'utf8');
      const run = runIngest([dir, out]);
      assert.notEqual(run.status, 0, `${mode} turns must fail ingest`);
      assert.match(run.stderr, /turnsPerLevel/);
      assert.equal(readFileSync(out, 'utf8'), 'untouched', `${mode} failure must leave prior output byte-identical`);
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('F4: entry-only L100 ingests with zero damage and charts/verifyEvidence contain no non-finite strings', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'mt-entry100-'));
  try {
    const dir = join(tmp, 'traces');
    mkdirSync(dir);
    for (let i = 1; i <= 40; i++) {
      const snaps: Snap[] = [];
      for (let l = 1; l <= 99; l++) snaps.push(makeSnap(0, l), makeSnap(1, l));
      snaps.push(makeSnap(0, 100));
      const turns: Record<string, number> = {};
      for (let l = 1; l <= 100; l++) turns[String(l)] = 5;
      writeCampaign(dir, i, snaps, { outcome: i === 1 ? 'victory' : 'defeat', levelReached: 100, turnsPerLevel: turns });
    }
    const out = join(tmp, 'out.json');
    const run = runIngest([dir, out]);
    assert.equal(run.status, 0, run.stderr);
    const payload = JSON.parse(readFileSync(out, 'utf8'));
    assert.equal(payload.levels[99].n, 40);
    assert.equal(payload.levels[99].pdmg_per_turn_med, 0);

    const input = buildVerifiedInput(payload, { labels: ['baseline'] });
    for (const svg of Object.values(input.charts)) {
      assert.ok(!/Infinity|Inf|NaN/.test(svg), 'rendered SVG has no non-finite substrings');
    }
    assert.deepEqual(verifyEvidence(input), [], 'entry-only L100 renders gaps and passes verifyEvidence');

    input.charts['enemy-hp-vs-player-damage.svg'] = input.charts['enemy-hp-vs-player-damage.svg'].replace(
      '</svg>',
      '<text x="5" y="5">Inf</text></svg>',
    );
    assert.ok(verifyEvidence(input).some(p => /Infinity\/Inf\/NaN/.test(p)));
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('F5(a): 858ff48-like fixture (40 defeats, max L85, unreached tail n=0) ingests and verifies with labels', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'mt-short-'));
  try {
    const dir = join(tmp, 'traces');
    mkdirSync(dir);
    for (let i = 1; i <= 40; i++) {
      const snaps: Snap[] = [];
      const turns: Record<string, number> = {};
      for (let l = 1; l <= 85; l++) {
        snaps.push(makeSnap(0, l), makeSnap(1, l));
        turns[String(l)] = 2;
      }
      writeCampaign(dir, i, snaps, { outcome: 'defeat', levelReached: 85, turnsPerLevel: turns });
    }
    const out = join(tmp, 'out.json');
    const run = runIngest([dir, out]);
    assert.equal(run.status, 0, run.stderr);
    const payload = JSON.parse(readFileSync(out, 'utf8'));
    assert.equal(payload.levels.length, 100);
    assert.equal(payload.run.victories, 0);
    assert.equal(payload.run.medianLevel, 85);
    assert.deepEqual(payload.coverageGaps, []);
    assert.equal(payload.run.perLevelReach['85'], 40);
    assert.equal(payload.run.perLevelReach['86'], 0);
    for (const r of payload.levels) {
      assert.equal(r.n, r.level <= 85 ? 40 : 0);
    }

    const input = buildVerifiedInput(payload, { labels: ['free-decisions', 'partial'] });
    for (const svg of Object.values(input.charts)) {
      assert.ok(svg.includes('| partial</text>') && !svg.includes('| current</text>'));
      assert.ok(!/Infinity|Inf|NaN/.test(svg));
    }
    assert.deepEqual(verifyEvidence(input), []);
    assert.equal((input.manifest as { calibration: { status: string } }).calibration.status, 'frozen');
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('F5(a): interior reached level with zero snapshots fails ingest and leaves output untouched', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'mt-missing-'));
  try {
    const dir = join(tmp, 'traces');
    mkdirSync(dir);
    for (let i = 1; i <= 40; i++) {
      const snaps: Snap[] = [];
      const turns: Record<string, number> = {};
      for (let l = 1; l <= 85; l++) {
        if (l !== 37) snaps.push(makeSnap(0, l), makeSnap(1, l));
        turns[String(l)] = 2;
      }
      writeCampaign(dir, i, snaps, { outcome: 'defeat', levelReached: 85, turnsPerLevel: turns });
    }
    const out = join(tmp, 'out.json');
    writeFileSync(out, 'keep-existing', 'utf8');
    const run = runIngest([dir, out]);
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /Level 37/);
    assert.equal(readFileSync(out, 'utf8'), 'keep-existing');
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('F5(b): half-median fixture (medianLevel 44.5) ingests and verifies against manifest record', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'mt-half-'));
  try {
    const dir = join(tmp, 'traces');
    mkdirSync(dir);
    for (let i = 1; i <= 40; i++) {
      const reached = i === 1 ? 100 : i <= 21 ? 44 : 45;
      const snaps: Snap[] = [];
      const turns: Record<string, number> = {};
      for (let l = 1; l <= reached; l++) {
        snaps.push(makeSnap(0, l), makeSnap(1, l));
        turns[String(l)] = 2;
      }
      writeCampaign(dir, i, snaps, {
        outcome: i === 1 ? 'victory' : 'defeat',
        levelReached: reached,
        turnsPerLevel: turns,
      });
    }
    const out = join(tmp, 'out.json');
    const run = runIngest([dir, out]);
    assert.equal(run.status, 0, run.stderr);
    const payload = JSON.parse(readFileSync(out, 'utf8'));
    assert.equal(payload.run.medianLevel, 44.5);
    assert.equal(payload.run.victories, 1);

    const input = buildVerifiedInput(payload, { labels: ['baseline'] });
    assert.deepEqual(verifyEvidence(input), []);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('Astra capped-clear repro: 40 traces with maxLevel 85 victory rejected by default; --allow-capped gives capClears=40, victories=0, non-current verify', t => {
  if (!hasPython3) {
    t.skip('python3 is not installed');
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), 'mt-cap85-'));
  try {
    const dir = join(tmp, 'capped');
    mkdirSync(dir);
    for (let i = 1; i <= 40; i++) {
      const snaps: Snap[] = [];
      const turns: Record<string, number> = {};
      for (let l = 1; l <= 85; l++) {
        const s0 = makeSnap(0, l);
        const s1 = makeSnap(1, l);
        s0.maxLevel = 85;
        s1.maxLevel = 85;
        snaps.push(s0, s1);
        turns[String(l)] = 2;
      }
      writeCampaign(dir, i, snaps, {
        outcome: 'victory',
        levelReached: 85,
        maxLevel: 85,
        turnsPerLevel: turns,
      });
    }
    const out = join(tmp, 'measurements.json');
    writeFileSync(out, 'untouched-previous', 'utf8');
    const refused = runIngest([dir, out]);
    assert.notEqual(refused.status, 0, 'default full ingest must reject capped maxLevel 85 victories');
    assert.match(refused.stderr, /AGENTS\.md/);
    assert.match(refused.stderr, /capped|maxLevel 85/);
    assert.equal(readFileSync(out, 'utf8'), 'untouched-previous', 'rejected ingest leaves output untouched');

    const allowed = runIngest([dir, out, '--allow-capped']);
    assert.equal(allowed.status, 0, allowed.stderr);
    const payload = JSON.parse(readFileSync(out, 'utf8')) as IngestPayload;
    assert.equal(payload.run.capClears, 40);
    assert.equal(payload.run.victories, 0);
    assert.equal(payload.run.medianLevel, 85);
    assert.equal(payload.run.perLevelReach['85'], 40);
    assert.equal(payload.run.perLevelReach['100'], 0);

    // Inherited full-campaign labels without partial: footers must still be non-current and verify must refuse current.
    const input = buildVerifiedInput(payload, { labels: ['free-decisions', 'full-campaign'] });
    for (const svg of Object.values(input.charts)) {
      assert.ok(svg.includes('| partial</text>') && !svg.includes('| current</text>'), 'capped evidence footer carries partial qualifier');
    }
    assert.deepEqual(verifyEvidence(input), []);

    const forgedCurrent = structuredClone(input.charts);
    for (const k of Object.keys(forgedCurrent)) forgedCurrent[k] = forgedCurrent[k].replace('| partial</text>', '| current</text>');
    const withForged = { ...input, charts: forgedCurrent };
    const forgedProblems = verifyEvidence(withForged);
    assert.ok(forgedProblems.length > 0 && forgedProblems.some(p => /footer|current/i.test(p)), JSON.stringify(forgedProblems));

    // Impossible cap-100 victory count above L100 reach fails verification.
    const badVictories = buildVerifiedInput(
      { ...payload, run: { ...payload.run, victories: 5, capClears: 35 } },
      { labels: ['free-decisions', 'full-campaign'] },
    );
    assert.ok(verifyEvidence(badVictories).some(p => /victories \(5\) exceeds perLevelReach\["100"\]/.test(p)));
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});
