import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));

test('incoming-per-level diagnostic runs seed 777001 x 6 and emits finite per-level stats', () => {
  const run = spawnSync(
    process.execPath,
    ['--import', 'tsx', 'playtest/diagnostics/incoming-per-level.ts', '777001', '6'],
    { cwd: repoRoot, encoding: 'utf8', timeout: 120_000 },
  );
  assert.equal(run.status, 0, run.stderr);
  const out = JSON.parse(run.stdout.trim());
  assert.equal(out.seed, 777001);
  assert.equal(out.runs, 6);
  assert.ok(Number.isInteger(out.wins) && out.wins >= 0);
  assert.ok(out.deaths !== null && typeof out.deaths === 'object');
  assert.ok(out.perLevel !== null && typeof out.perLevel === 'object');
  const levels = Object.keys(out.perLevel);
  assert.ok(levels.length > 10, `expected multi-level coverage, got ${levels.length} levels`);
  for (const key of levels) {
    const row = out.perLevel[key];
    assert.ok(Number.isFinite(row.incoming_med) && row.incoming_med >= 0, `level ${key} incoming_med`);
    assert.ok(Number.isFinite(row.shield_med) && row.shield_med >= 0, `level ${key} shield_med`);
    assert.ok(Number.isFinite(row.heal_med) && row.heal_med >= 0, `level ${key} heal_med`);
    assert.ok(Number.isInteger(row.samples) && row.samples >= 1 && row.samples <= 6, `level ${key} samples`);
  }
  assert.ok(out.perLevel['1'].samples === 6, 'all 6 seeded runs contribute level 1');
});
