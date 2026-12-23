import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ENEMY_ATK_MULTIPLIERS, ENEMY_HP_MULTIPLIERS } from '../src/data/enemies';
import { renderBalanceCharts } from './balance-charts';

export interface EvidenceInput {
  manifest: unknown;
  measurementsText: string;
  tables: { hp: number[]; atk: number[] };
  charts: Record<string, string>;
  readmeText: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

const sha256Hex = (text: string): string => createHash('sha256').update(text, 'utf8').digest('hex');

export const engineTablesSha256 = (tables: { hp: number[]; atk: number[] }): string =>
  sha256Hex(JSON.stringify([tables.hp, tables.atk]));

const hasStaleLabel = (labels: unknown[]): boolean =>
  labels.some(l => typeof l === 'string' && (l === 'stale' || l === 'historical' || l.startsWith('historical:')));

export function verifyEvidence(input: EvidenceInput): string[] {
  const problems: string[] = [];
  const root = isRecord(input.manifest) ? input.manifest : null;
  if (!root) problems.push('manifest must be a JSON object');

  const cal = root && isRecord(root.calibration) ? root.calibration : null;
  if (!cal) {
    problems.push('manifest.calibration block is missing or not an object');
  } else {
    if (cal.status !== 'frozen') problems.push('manifest.calibration.status must be "frozen"');
    for (const key of ['curveCommit', 'generator'] as const) {
      if (!isNonEmptyString(cal[key])) problems.push(`manifest.calibration.${key} must be a non-empty string`);
    }
    if (!isNonEmptyString(cal.note) || !/frozen/i.test(cal.note) || !/distinct/i.test(cal.note)) {
      problems.push('manifest.calibration.note must explain that tuning inputs are frozen and distinct from measurements');
    }
  }

  const m = root && isRecord(root.measurements) ? root.measurements : null;
  if (!m) problems.push('manifest.measurements block is missing or not an object');

  const engine = root && isRecord(root.engine) ? root.engine : null;
  if (!engine || !isNonEmptyString(engine.tablesSha256) || !isNonEmptyString(engine.file)) {
    problems.push('manifest.engine must declare non-empty file and tablesSha256 strings');
  }

  const anchors: string[] = [];
  if (!root || !Array.isArray(root.readmeAnchors) || !root.readmeAnchors.every(isNonEmptyString)) {
    problems.push('manifest.readmeAnchors must be an array of non-empty strings');
  } else {
    anchors.push(...root.readmeAnchors);
  }

  if (m) {
    for (const key of [
      'file', 'sha256', 'source', 'runDate', 'runDateNote',
      'decisionModel', 'seeds', 'settings', 'sampleSizes', 'scope',
    ] as const) {
      if (!isNonEmptyString(m[key])) problems.push(`manifest.measurements.${key} must be a non-empty string`);
    }
    const baseSha = m.baseSha ?? root?.baseSha ?? cal?.baseSha;
    if (!isNonEmptyString(baseSha)) problems.push('manifest.measurements.baseSha must be a non-empty string');
    for (const key of ['campaigns', 'victories', 'medianLevel', 'failures', 'truncations'] as const) {
      if (!isFiniteNumber(m[key]) || (m[key] as number) < 0) {
        problems.push(`manifest.measurements.${key} must be a non-negative finite number`);
      }
    }
    if (!Array.isArray(m.labels)) problems.push('manifest.measurements.labels must be an array');
    if (typeof m.stale !== 'boolean') problems.push('manifest.measurements.stale must be a boolean');
  }

  const actualMeasurementsSha = sha256Hex(input.measurementsText);
  if (m && m.sha256 !== actualMeasurementsSha) {
    problems.push(
      `measurements checksum mismatch: sha256 ${actualMeasurementsSha} differs from manifest.measurements.sha256 ${String(m.sha256)}`,
    );
  }

  let rows: unknown[] | null = null;
  try {
    const parsed: unknown = JSON.parse(input.measurementsText);
    if (!Array.isArray(parsed) || parsed.length !== 100) {
      problems.push('measurements must parse to an array of exactly 100 levels');
    } else {
      rows = parsed;
    }
  } catch {
    problems.push('measurements file is not valid JSON');
  }

  if (rows) {
    const ns = rows.map(r => (isRecord(r) ? r.n : undefined));
    if (!ns.every(isFiniteNumber)) {
      problems.push('every measurement row must have a numeric n');
    } else {
      const numericNs = ns as number[];
      const minN = Math.min(...numericNs);
      const maxN = Math.max(...numericNs);
      if (!m || m.nMin !== minN || m.nMax !== maxN) {
        problems.push(
          `per-level n-range mismatch: manifest declares nMin=${String(m?.nMin)} nMax=${String(m?.nMax)} but measurements span nMin=${minN} nMax=${maxN}`,
        );
      }
    }
  }

  if (engine && isNonEmptyString(engine.tablesSha256)) {
    const actualTablesSha = engineTablesSha256(input.tables);
    if (actualTablesSha !== engine.tablesSha256) {
      const labels = m && Array.isArray(m.labels) ? m.labels : [];
      if (!m || m.stale !== true || !hasStaleLabel(labels)) {
        problems.push(
          'engine tables sha256 changed without staleness labeling: set manifest.measurements.stale=true and add "stale" or "historical" to labels',
        );
      }
    }
  }

  if (rows) {
    let expectedCharts: Record<string, string> | null = null;
    try {
      expectedCharts = renderBalanceCharts(rows);
    } catch (err) {
      problems.push(`measurements could not render balance charts: ${(err as Error).message}`);
    }
    if (expectedCharts) {
      for (const [name, expected] of Object.entries(expectedCharts)) {
        if (input.charts[name] !== expected) {
          problems.push(`chart drifted: docs/balance/${name} does not byte-match renderBalanceCharts(measurements) output`);
        }
      }
    }
  }

  for (const anchor of anchors) {
    if (!input.readmeText.includes(anchor)) {
      problems.push(`README.md missing manifest readmeAnchors entry: "${anchor}"`);
    }
  }

  return problems;
}

const isMain = Boolean(process.argv[1]) && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMain) {
  const repoRoot = fileURLToPath(new URL('../', import.meta.url));
  const manifestPath = join(repoRoot, 'playtest/curve-manifest.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as Record<string, unknown>;
  const measurementsRel =
    isRecord(manifest.measurements) && isNonEmptyString(manifest.measurements.file)
      ? manifest.measurements.file
      : 'playtest/curve-measurements.json';
  const measurementsText = readFileSync(resolve(repoRoot, measurementsRel), 'utf8');
  const tables = {
    hp: Array.from(ENEMY_HP_MULTIPLIERS),
    atk: Array.from(ENEMY_ATK_MULTIPLIERS),
  };

  if (process.argv.includes('--update')) {
    const parsed: unknown = JSON.parse(measurementsText);
    if (!Array.isArray(parsed) || parsed.length !== 100 || !parsed.every(r => isRecord(r) && isFiniteNumber(r.n))) {
      throw new Error('Cannot update manifest: measurements must be 100 rows with numeric n');
    }
    const ns = parsed.map(r => (r as Record<string, unknown>).n as number);
    if (!isRecord(manifest.measurements) || !isRecord(manifest.engine)) {
      throw new Error('Cannot update manifest: create measurements and engine skeleton blocks first');
    }
    manifest.measurements.sha256 = sha256Hex(measurementsText);
    manifest.measurements.nMin = Math.min(...ns);
    manifest.measurements.nMax = Math.max(...ns);
    manifest.engine.tablesSha256 = engineTablesSha256(tables);
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    console.log(`Updated ${manifestPath}`);
    console.log(`measurements.sha256=${manifest.measurements.sha256} nMin=${manifest.measurements.nMin} nMax=${manifest.measurements.nMax}`);
    console.log(`engine.tablesSha256=${manifest.engine.tablesSha256}`);
  } else {
    const balanceDir = join(repoRoot, 'docs/balance');
    const charts: Record<string, string> = {};
    for (const name of readdirSync(balanceDir).filter(f => f.endsWith('.svg')).sort()) {
      charts[name] = readFileSync(join(balanceDir, name), 'utf8');
    }
    const readmeText = readFileSync(join(repoRoot, 'README.md'), 'utf8');
    const problems = verifyEvidence({ manifest, measurementsText, tables, charts, readmeText });
    if (problems.length) {
      for (const p of problems) console.error(`STALE/INVALID: ${p}`);
      process.exitCode = 1;
    } else {
      console.log('Evidence fresh: manifest, measurements, engine tables, charts and README anchors verified.');
    }
  }
}
