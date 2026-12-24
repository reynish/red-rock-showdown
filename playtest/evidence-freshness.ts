import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ENEMY_ATK_MULTIPLIERS, ENEMY_HP_MULTIPLIERS } from '../src/data/enemies';
import { renderBalanceCharts, provenanceStatus, type ChartProvenance } from './balance-charts';
import { extractCurveRows, type CurveMeasurement } from './enemy-curve';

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

const isPositiveInteger = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1;

const sha256Hex = (text: string): string => createHash('sha256').update(text, 'utf8').digest('hex');

export const engineTablesSha256 = (tables: { hp: number[]; atk: number[] }): string =>
  sha256Hex(JSON.stringify([tables.hp, tables.atk]));

const hasStaleLabel = (labels: unknown[]): boolean =>
  labels.some(l => typeof l === 'string' && (l === 'stale' || l === 'historical' || l.startsWith('historical:')));

function isStrictCalendarDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (m < 1 || m > 12) return false;
  const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  return d >= 1 && d <= days;
}

function provenanceFromManifest(m: Record<string, unknown> | null): ChartProvenance {
  return {
    testedSha: isNonEmptyString(m?.testedSha) ? m.testedSha : 'unrecorded',
    runDate: isNonEmptyString(m?.runDate) ? m.runDate : 'unrecorded',
    labels: m && Array.isArray(m.labels) ? m.labels.filter((l): l is string => typeof l === 'string') : [],
  };
}

function validateRecordShape(rec: Record<string, unknown>, label: string, problems: string[]): void {
  for (const key of [
    'file', 'sha256', 'source', 'runDateNote',
    'decisionModel', 'seeds', 'settings', 'sampleSizes', 'scope',
  ] as const) {
    if (!isNonEmptyString(rec[key])) problems.push(`${label}.${key} must be a non-empty string`);
  }
  if (!isStrictCalendarDate(rec.runDate)) {
    problems.push(`${label}.runDate must be a valid YYYY-MM-DD date string (e.g. 2026-12-22, not "?")`);
  }
  if (!isNonEmptyString(rec.baseSha) || !/^[0-9a-f]{40}$/i.test(rec.baseSha)) {
    problems.push(`${label}.baseSha must be a 40-hex string`);
  }
  if (!isNonEmptyString(rec.testedSha) || !/^[0-9a-f]{40}$/i.test(rec.testedSha)) {
    problems.push(`${label}.testedSha must be a 40-hex string`);
  }
  for (const key of ['campaigns', 'victories', 'medianLevel'] as const) {
    if (!isPositiveInteger(rec[key])) {
      problems.push(`${label}.${key} must be a positive integer`);
    }
  }
  if (isPositiveInteger(rec.campaigns) && isPositiveInteger(rec.victories) && rec.victories > rec.campaigns) {
    problems.push(`${label}.victories (${rec.victories}) must be <= campaigns (${rec.campaigns})`);
  }
  if (isPositiveInteger(rec.medianLevel) && rec.medianLevel > 100) {
    problems.push(`${label}.medianLevel (${rec.medianLevel}) must be <= 100`);
  }
  for (const key of ['failures', 'truncations'] as const) {
    if (!isFiniteNumber(rec[key]) || (rec[key] as number) < 0) {
      problems.push(`${label}.${key} must be a non-negative finite number`);
    }
  }
  if (!Array.isArray(rec.labels) || !rec.labels.every(l => typeof l === 'string') || rec.labels.length === 0) {
    problems.push(`${label}.labels must be a non-empty array of strings`);
  }
  if (typeof rec.stale !== 'boolean') problems.push(`${label}.stale must be a boolean`);
  if (!Number.isInteger(rec.nMin) || (rec.nMin as number) < 1) {
    problems.push(`${label}.nMin must be an integer >= 1`);
  }
  if (!Number.isInteger(rec.nMax) || (rec.nMax as number) < 1) {
    problems.push(`${label}.nMax must be an integer >= 1`);
  }
  if (isPositiveInteger(rec.campaigns) && typeof rec.nMax === 'number' && rec.nMax > rec.campaigns) {
    problems.push(`${label}.nMax (${rec.nMax}) must be <= campaigns (${rec.campaigns})`);
  }
  if (rec.encounters !== undefined && (!Number.isInteger(rec.encounters) || (rec.encounters as number) < 0)) {
    problems.push(`${label}.encounters must be a non-negative integer when present`);
  }
}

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

  if (m) validateRecordShape(m, 'manifest.measurements', problems);

  if (root && root.predecessors !== undefined) {
    if (!Array.isArray(root.predecessors)) {
      problems.push('manifest.predecessors must be an array when present');
    } else {
      root.predecessors.forEach((entry, i) => {
        if (!isRecord(entry)) {
          problems.push(`manifest.predecessors[${i}] must be an object`);
        } else {
          validateRecordShape(entry, `manifest.predecessors[${i}]`, problems);
        }
      });
    }
  }

  const actualMeasurementsSha = sha256Hex(input.measurementsText);
  if (m && m.sha256 !== actualMeasurementsSha) {
    problems.push(
      `measurements checksum mismatch: sha256 ${actualMeasurementsSha} differs from manifest.measurements.sha256 ${String(m.sha256)}`,
    );
  }

  let parsed: unknown = null;
  let parsedOk = false;
  try {
    parsed = JSON.parse(input.measurementsText);
    parsedOk = true;
  } catch {
    problems.push('measurements file is not valid JSON');
  }

  let rows: Record<string, unknown>[] | null = null;
  if (parsedOk) {
    try {
      const extracted = extractCurveRows(parsed);
      if (extracted.length !== 100) {
        problems.push('measurements must contain exactly 100 level rows');
      } else if (!extracted.every(r => isRecord(r))) {
        problems.push('every measurement row must be an object');
      } else {
        rows = extracted as unknown as Record<string, unknown>[];
      }
    } catch (err) {
      problems.push(`measurements shape invalid: ${(err as Error).message}`);
    }
  }

  const labels = m && Array.isArray(m.labels) ? m.labels : [];
  const partialLabelled = labels.includes('partial');

  if (rows) {
    const ns = rows.map(r => r.n);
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
      if (m && numericNs.some(n => (typeof m.nMin === 'number' && n < m.nMin) || (typeof m.nMax === 'number' && n > m.nMax))) {
        problems.push('per-level n values fall outside the manifest [nMin, nMax] range');
      }
    }

    const run = isRecord(parsed) && isRecord(parsed.run) ? parsed.run : null;
    if (!run) {
      problems.push('measurements.run block is missing (required for provenance cross-checks)');
    } else if (m) {
      for (const key of ['campaigns', 'victories', 'medianLevel'] as const) {
        if (run[key] !== m[key]) {
          problems.push(
            `manifest.measurements.${key} (${String(m[key])}) does not match measurements.run.${key} (${String(run[key])})`,
          );
        }
      }
      if (m.encounters !== undefined && run.encounters !== undefined && m.encounters !== run.encounters) {
        problems.push(
          `manifest.measurements.encounters (${String(m.encounters)}) does not match measurements.run.encounters (${String(run.encounters)})`,
        );
      }
      if (isRecord(run.perLevelReach)) {
        const gaps = isRecord(parsed) && Array.isArray(parsed.coverageGaps) ? parsed.coverageGaps : [];
        for (const row of rows) {
          const lv = row.level;
          const reachN = isFiniteNumber(lv) ? run.perLevelReach[String(lv)] : undefined;
          if (!isFiniteNumber(reachN) || !isFiniteNumber(row.n) || row.n >= reachN) continue;
          const documented = gaps.some(
            g => isRecord(g) && g.level === lv && g.snapshotN === row.n && g.reachN === reachN,
          );
          if (!documented && !partialLabelled) {
            problems.push(
              `coverage gap at level ${lv}: snapshot n=${row.n} < reach n=${reachN} (label manifest partial or document in coverageGaps)`,
            );
          }
        }
      }
    }
  }

  if (engine && isNonEmptyString(engine.tablesSha256)) {
    const actualTablesSha = engineTablesSha256(input.tables);
    if (actualTablesSha !== engine.tablesSha256) {
      const labelled = m && m.stale === true && Array.isArray(m.labels) && hasStaleLabel(m.labels);
      problems.push(
        labelled
          ? `stale engine tables drift: current tables sha256 ${actualTablesSha} differs from measured tables ${engine.tablesSha256} (measurements marked stale; charts/prose must carry historical/stale provenance)`
          : `stale engine tables sha256 changed without stale labeling: set manifest.measurements.stale=true and add "stale" or "historical" to labels (${actualTablesSha} != ${engine.tablesSha256})`,
      );
    }
  }

  if (rows) {
    const provenance = provenanceFromManifest(m);
    const reach =
      isRecord(parsed) && isRecord(parsed.run) && isRecord(parsed.run.perLevelReach)
        ? parsed.run.perLevelReach
        : undefined;
    let expectedCharts: Record<string, string> | null = null;
    try {
      expectedCharts = renderBalanceCharts(rows, provenance, reach);
    } catch (err) {
      problems.push(`measurements could not render balance charts: ${(err as Error).message}`);
    }
    if (expectedCharts) {
      const expectedStatus = provenanceStatus(provenance.labels);
      for (const [name, expected] of Object.entries(expectedCharts)) {
        const actual = input.charts[name];
        if (actual !== expected) {
          problems.push(`chart drifted: docs/balance/${name} does not byte-match renderBalanceCharts(measurements, manifest provenance) output`);
        }
        if (typeof actual !== 'string' || !actual.includes('Observed overlays:') || !actual.includes('tested ') || !actual.includes('run ')) {
          problems.push(`chart provenance footer missing on ${name}: expected an "Observed overlays: ... | tested ... | run ... | status" footer`);
        } else if (!actual.includes(`| ${expectedStatus}`)) {
          problems.push(`chart provenance footer on ${name} must end with "| ${expectedStatus}" for labels ${JSON.stringify(provenance.labels)}`);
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
  const argValue = (flag: string): string | undefined => {
    const idx = process.argv.indexOf(flag);
    return idx >= 0 ? process.argv[idx + 1] : undefined;
  };
  const manifestPath = resolve(argValue('--manifest') ?? join(repoRoot, 'playtest/curve-manifest.json'));
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as Record<string, unknown>;
  const measurementsRel =
    isRecord(manifest.measurements) && isNonEmptyString(manifest.measurements.file)
      ? manifest.measurements.file
      : 'playtest/curve-measurements.json';
  const measurementsPath = resolve(argValue('--measurements') ?? resolve(repoRoot, measurementsRel));
  const measurementsText = readFileSync(measurementsPath, 'utf8');
  const tables = {
    hp: Array.from(ENEMY_HP_MULTIPLIERS),
    atk: Array.from(ENEMY_ATK_MULTIPLIERS),
  };

  const balanceDir = resolve(argValue('--balance-dir') ?? join(repoRoot, 'docs/balance'));
  const loadCharts = (): Record<string, string> => {
    const charts: Record<string, string> = {};
    for (const name of readdirSync(balanceDir).filter(f => f.endsWith('.svg')).sort()) {
      charts[name] = readFileSync(join(balanceDir, name), 'utf8');
    }
    return charts;
  };

  if (process.argv.includes('--update')) {
    const acknowledge = process.argv.includes('--acknowledge-gameplay-change');
    if (!isRecord(manifest.measurements) || !isRecord(manifest.engine)) {
      throw new Error('Cannot update manifest: create measurements and engine skeleton blocks first');
    }
    const currentTablesSha = engineTablesSha256(tables);
    const recordedTablesSha = manifest.engine.tablesSha256;
    if (recordedTablesSha !== currentTablesSha && !acknowledge) {
      console.error(
        `REFUSED: engine tables sha256 changed (${String(recordedTablesSha)} -> ${currentTablesSha}). ` +
          'Re-ingest measurements on the current engine or pass --acknowledge-gameplay-change to mark stale evidence.',
      );
      process.exit(1);
    }

    const parsed: unknown = JSON.parse(measurementsText);
    let rows: CurveMeasurement[];
    try {
      rows = extractCurveRows(parsed);
    } catch (err) {
      throw new Error(`Cannot update manifest: ${(err as Error).message}`);
    }
    if (rows.length !== 100 || !rows.every(r => r && typeof r === 'object' && isFiniteNumber(r.n))) {
      throw new Error('Cannot update manifest: measurements must have 100 rows with numeric n');
    }
    const ns = rows.map(r => r.n);
    const nextManifest = JSON.parse(JSON.stringify(manifest)) as Record<string, unknown>;
    const nextM = nextManifest.measurements as Record<string, unknown>;
    nextM.sha256 = sha256Hex(measurementsText);
    nextM.nMin = Math.min(...ns);
    nextM.nMax = Math.max(...ns);
    (nextManifest.engine as Record<string, unknown>).tablesSha256 = currentTablesSha;
    if (acknowledge) {
      nextM.stale = true;
      const nextLabels = Array.isArray(nextM.labels) ? nextM.labels.filter((l): l is string => typeof l === 'string') : [];
      if (!nextLabels.includes('stale')) nextLabels.push('stale');
      nextM.labels = nextLabels;
    }

    const charts = loadCharts();
    const readmeText = readFileSync(join(repoRoot, 'README.md'), 'utf8');
    const validationProblems = verifyEvidence({
      manifest: nextManifest,
      measurementsText,
      tables,
      charts,
      readmeText,
    });
    if (validationProblems.length) {
      for (const p of validationProblems) console.error(`INVALID RECORD: ${p}`);
      console.error('REFUSED: manifest was not written; fix the record, charts or README anchors first.');
      process.exit(1);
    }

    writeFileSync(manifestPath, JSON.stringify(nextManifest, null, 2) + '\n', 'utf8');
    console.log(`Updated ${manifestPath}`);
    console.log(`measurements.sha256=${String(nextM.sha256)} nMin=${String(nextM.nMin)} nMax=${String(nextM.nMax)}`);
    console.log(`engine.tablesSha256=${currentTablesSha}`);
    if (nextM.stale === true) {
      console.log('NOTE: manifest.measurements.stale is true; charts and evidence are marked stale.');
    }
  } else {
    const charts = loadCharts();
    const readmeText = readFileSync(join(repoRoot, 'README.md'), 'utf8');
    const problems = verifyEvidence({ manifest, measurementsText, tables, charts, readmeText });
    if (problems.length) {
      for (const p of problems) console.error(`STALE/INVALID: ${p}`);
      process.exitCode = 1;
    } else if (isRecord(manifest.measurements) && manifest.measurements.stale === true) {
      console.log('Evidence consistent but stale (measurements.stale=true): re-ingest before treating as current.');
    } else {
      console.log('Evidence fresh: manifest, measurements, engine tables, charts and README anchors verified.');
    }
  }
}
