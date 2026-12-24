import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ENEMY_ATK_MULTIPLIERS, ENEMY_DEFS, ENEMY_HP_MULTIPLIERS, getEncounterWave } from '../src/data/enemies';
import {
  chartProvenanceFooter,
  loadFrozenKappa,
  provenanceStatus,
  renderBalanceCharts,
  type ChartProvenance,
} from './balance-charts';
import { capScopeInputs, deriveEvidenceStatus } from './evidence-status';
import { extractCurveRows, type CurveMeasurement } from './enemy-curve';

export interface EngineTables {
  hp: number[];
  atk: number[];
  base: Record<string, { hp: number; atk: number }>;
  waves?: string[];
}

export interface EvidenceInput {
  manifest: unknown;
  measurementsText: string;
  tables: EngineTables;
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

export const engineTablesSha256 = (tables: EngineTables): string => {
  const baseEntries = Object.keys(tables.base ?? {})
    .sort()
    .map(key => [key, tables.base?.[key]?.hp, tables.base?.[key]?.atk]);
  return sha256Hex(JSON.stringify([tables.hp, tables.atk, baseEntries, tables.waves ?? []]));
};

export function currentEngineTables(): EngineTables {
  const base: Record<string, { hp: number; atk: number }> = {};
  for (const [key, def] of Object.entries(ENEMY_DEFS)) {
    base[key] = { hp: def.hp, atk: def.atk };
  }
  return {
    hp: Array.from(ENEMY_HP_MULTIPLIERS),
    atk: Array.from(ENEMY_ATK_MULTIPLIERS),
    base,
    waves: Array.from({ length: 100 }, (_, i) => getEncounterWave(i + 1).join(',')),
  };
}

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
    stale: m?.stale === true,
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
  if (!isPositiveInteger(rec.campaigns)) {
    problems.push(`${label}.campaigns must be a positive integer`);
  }
  if (!Number.isInteger(rec.victories) || (rec.victories as number) < 0) {
    problems.push(`${label}.victories must be a non-negative integer`);
  }
  if (isPositiveInteger(rec.campaigns) && Number.isInteger(rec.victories) && (rec.victories as number) > rec.campaigns) {
    problems.push(`${label}.victories (${rec.victories}) must be <= campaigns (${rec.campaigns})`);
  }
  if (
    !isFiniteNumber(rec.medianLevel) ||
    !Number.isInteger(rec.medianLevel * 2) ||
    rec.medianLevel < 1 ||
    rec.medianLevel > 100
  ) {
    problems.push(`${label}.medianLevel (${String(rec.medianLevel)}) must be an integer or half-level (.5) in 1..100`);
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
  if (!Number.isInteger(rec.nMin) || (rec.nMin as number) < 0) {
    problems.push(`${label}.nMin must be an integer >= 0`);
  }
  if (!Number.isInteger(rec.nMax) || (rec.nMax as number) < 0) {
    problems.push(`${label}.nMax must be an integer >= 0`);
  }
  if (isFiniteNumber(rec.nMin) && isFiniteNumber(rec.nMax) && rec.nMax < rec.nMin) {
    problems.push(`${label}.nMax (${rec.nMax}) must be >= nMin (${rec.nMin})`);
  }
  if (isPositiveInteger(rec.campaigns) && typeof rec.nMax === 'number' && rec.nMax > rec.campaigns) {
    problems.push(`${label}.nMax (${rec.nMax}) must be <= campaigns (${rec.campaigns})`);
  }
  if (rec.encounters !== undefined && (!Number.isInteger(rec.encounters) || (rec.encounters as number) < 0)) {
    problems.push(`${label}.encounters must be a non-negative integer when present`);
  }
  if (rec.capClears !== undefined && (!Number.isInteger(rec.capClears) || (rec.capClears as number) < 0)) {
    problems.push(`${label}.capClears must be a non-negative integer when present`);
  }
  if (rec.cappedTraces !== undefined && (!Number.isInteger(rec.cappedTraces) || (rec.cappedTraces as number) < 0)) {
    problems.push(`${label}.cappedTraces must be a non-negative integer when present`);
  }
  if (
    isPositiveInteger(rec.campaigns) &&
    Number.isInteger(rec.victories) &&
    Number.isInteger(rec.capClears) &&
    (rec.victories as number) + (rec.capClears as number) > rec.campaigns
  ) {
    problems.push(`${label}.victories + capClears must be <= campaigns (${rec.campaigns})`);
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
  let runBlock: Record<string, unknown> | null = null;

  if (rows) {
    const ns = rows.map(r => r.n);
    if (!ns.every(n => typeof n === 'number' && Number.isInteger(n) && n >= 0)) {
      problems.push('every measurement row must have a non-negative integer numeric n');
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
    runBlock = run;
    if (!run) {
      problems.push('measurements.run block is missing (required for provenance cross-checks)');
    } else {
      if (m) {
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
      }
      const reachObj = run.perLevelReach;
      if (!isRecord(reachObj)) {
        problems.push('measurements.run.perLevelReach must be an object containing all 100 keys "1".."100"');
      } else {
        for (let lv = 1; lv <= 100; lv++) {
          const key = String(lv);
          const rv = reachObj[key];
          if (
            !Object.prototype.hasOwnProperty.call(reachObj, key) ||
            !isFiniteNumber(rv) ||
            !Number.isInteger(rv) ||
            rv < 0
          ) {
            problems.push(`measurements.run.perLevelReach missing or invalid key "${key}" (all 100 keys required)`);
          }
        }
        if (run.capClears !== undefined && (!Number.isInteger(run.capClears) || (run.capClears as number) < 0)) {
          problems.push('measurements.run.capClears must be a non-negative integer when present');
        }
        if (run.cappedTraces !== undefined && (!Number.isInteger(run.cappedTraces) || (run.cappedTraces as number) < 0)) {
          problems.push('measurements.run.cappedTraces must be a non-negative integer when present');
        }
        if (m && m.capClears !== undefined && run.capClears !== undefined && m.capClears !== run.capClears) {
          problems.push(
            `manifest.measurements.capClears (${String(m.capClears)}) does not match measurements.run.capClears (${String(run.capClears)})`,
          );
        }
        if (m && m.cappedTraces !== undefined && run.cappedTraces !== undefined && m.cappedTraces !== run.cappedTraces) {
          problems.push(
            `manifest.measurements.cappedTraces (${String(m.cappedTraces)}) does not match measurements.run.cappedTraces (${String(run.cappedTraces)})`,
          );
        }
        const reach100 = reachObj['100'];
        if (isFiniteNumber(reach100)) {
          if (Number.isInteger(m?.victories) && (m?.victories as number) > reach100) {
            problems.push(
              `manifest.measurements.victories (${String(m?.victories)}) exceeds perLevelReach["100"] terminal reach (${reach100})`,
            );
          }
          if (Number.isInteger(run.victories) && (run.victories as number) > reach100) {
            problems.push(
              `measurements.run.victories (${String(run.victories)}) exceeds perLevelReach["100"] terminal reach (${reach100})`,
            );
          }
          const scope = capScopeInputs(m ?? {}, run);
          const hasCappedScope = scope.capClears > 0 || scope.cappedTraces > 0;
          if (reach100 === 0 && !hasCappedScope && provenanceStatus(labels, m?.stale === true) === 'current') {
            problems.push(
              'zero terminal reach at level 100 (perLevelReach["100"]=0) requires an explicit non-current label (e.g. "partial") in manifest.measurements.labels',
            );
          }
        }
        const gaps = isRecord(parsed) && Array.isArray(parsed.coverageGaps) ? parsed.coverageGaps : [];
        for (const row of rows) {
          const lv = row.level;
          const reachN = isFiniteNumber(lv) ? reachObj[String(lv)] : undefined;
          if (!isFiniteNumber(reachN) || !isFiniteNumber(row.n)) continue;
          if (row.n > reachN) {
            problems.push(`snapshot n exceeds terminal reach at level ${lv}: snapshot n=${row.n} > reach n=${reachN}`);
            continue;
          }
          if (row.n < reachN) {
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

  const nonFiniteRe = /Infinity|Inf|NaN/;
  if (rows) {
    const reach =
      runBlock && isRecord(runBlock.perLevelReach) ? runBlock.perLevelReach : undefined;
    const scope = capScopeInputs(m ?? {}, runBlock ?? undefined);
    const reach100Val = reach && isFiniteNumber(reach['100']) ? reach['100'] : scope.reach100;
    const provenance: ChartProvenance = {
      ...provenanceFromManifest(m),
      capClears: scope.capClears,
      cappedTraces: scope.cappedTraces,
      ...(reach100Val !== undefined ? { reach100: reach100Val } : {}),
    };
    let expectedCharts: Record<string, string> | null = null;
    try {
      expectedCharts = renderBalanceCharts(rows, provenance, reach, loadFrozenKappa());
    } catch (err) {
      problems.push(`measurements could not render balance charts: ${(err as Error).message}`);
    }
    const expectedStatus = deriveEvidenceStatus(provenance);
    const expectedFooter = chartProvenanceFooter(provenance);
    if (expectedCharts) {
      for (const [name, expected] of Object.entries(expectedCharts)) {
        if (nonFiniteRe.test(expected)) {
          problems.push(`generated chart docs/balance/${name} contains forbidden non-finite SVG substring (Infinity/Inf/NaN)`);
        }
        const actual = input.charts[name];
        if (actual !== expected) {
          problems.push(`chart drifted: docs/balance/${name} does not byte-match renderBalanceCharts(measurements, manifest provenance) output`);
        }
        if (typeof actual !== 'string') {
          problems.push(`chart provenance footer missing on ${name}: committed chart is absent`);
          continue;
        }
        if (nonFiniteRe.test(actual)) {
          problems.push(`chart ${name} contains forbidden non-finite SVG substring (Infinity/Inf/NaN)`);
        }
        if (!actual.includes(expectedFooter) || !actual.includes(`| ${expectedStatus}</text>`)) {
          problems.push(
            `chart provenance footer on ${name} must match manifest state and end with "| ${expectedStatus}" ` +
              `(expected "${expectedFooter}") for labels ${JSON.stringify(provenance.labels)} and stale=${String(provenance.stale)}`,
          );
        } else if (expectedStatus !== 'current' && actual.includes('| current</text>')) {
          problems.push(`chart provenance footer on ${name} claims current despite manifest state ${expectedStatus}`);
        }
      }
    }
    for (const [name, svg] of Object.entries(input.charts)) {
      if ((expectedCharts === null || !(name in expectedCharts)) && typeof svg === 'string' && nonFiniteRe.test(svg)) {
        problems.push(`chart ${name} contains forbidden non-finite SVG substring (Infinity/Inf/NaN)`);
      }
    }
  }

  for (const anchor of anchors) {
    if (!input.readmeText.includes(anchor)) {
      problems.push(`README.md missing manifest readmeAnchors entry: "${anchor}"`);
    }
  }

  if (m && isNonEmptyString(m.testedSha) && /^[0-9a-f]{40}$/i.test(m.testedSha)) {
    const prefix = m.testedSha.slice(0, 7).toLowerCase();
    if (!input.readmeText.toLowerCase().includes(prefix)) {
      problems.push(`README.md must name testedSha prefix ${prefix} from manifest.measurements.testedSha`);
    }
    const evidenceLines = input.readmeText.split('\n').filter(l => l.toLowerCase().includes('current observed evidence'));
    if (!evidenceLines.some(l => l.toLowerCase().includes(prefix))) {
      problems.push(`README.md current observed evidence sentence must name testedSha prefix ${prefix}`);
    }
    if (!anchors.some(a => a.toLowerCase().includes(prefix))) {
      problems.push(`manifest.readmeAnchors must include an anchor naming testedSha prefix ${prefix}`);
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
  const tables = currentEngineTables();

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
    if (isRecord(parsed) && isRecord(parsed.run) && Number.isInteger(parsed.run.capClears)) {
      nextM.capClears = parsed.run.capClears;
    }
    if (isRecord(parsed) && isRecord(parsed.run) && Number.isInteger(parsed.run.cappedTraces)) {
      nextM.cappedTraces = parsed.run.cappedTraces;
    }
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
    } else {
      const m = isRecord(manifest.measurements) ? manifest.measurements : {};
      const parsed = JSON.parse(measurementsText) as unknown;
      const run = isRecord(parsed) && isRecord(parsed.run) ? parsed.run : undefined;
      const status = deriveEvidenceStatus(m, run);
      const labels = Array.isArray(m.labels) ? m.labels.filter((l): l is string => typeof l === 'string') : [];
      const scope = capScopeInputs(m, run);
      if (status === 'current') {
        console.log('Evidence fresh: manifest, measurements, engine tables, charts and README anchors verified.');
      } else if (status === 'historical') {
        console.log('Evidence historical: manifest, measurements, engine tables, charts and README anchors verified (footer status historical, not current).');
      } else if (status === 'stale') {
        const sources: string[] = [];
        if (m.stale === true) sources.push('measurements.stale=true');
        if (labels.includes('stale')) sources.push('label "stale"');
        const detail = sources.length ? `stale via ${sources.join(' and ')}` : 'stale provenance';
        console.log(`Evidence consistent but stale (${detail}): re-ingest before treating as current.`);
      } else {
        const sources: string[] = [];
        if (labels.includes(status)) sources.push(`label "${status}"`);
        if (status === 'partial' && (scope.capClears > 0 || scope.cappedTraces > 0)) sources.push('lower-cap input');
        if (status === 'partial' && scope.reach100 === 0) sources.push('zero L100 terminal reach');
        const detail = sources.length ? sources.join(', ') : 'non-current provenance';
        console.log(`Evidence fresh (${status}): manifest, measurements, engine tables, charts and README anchors verified (footer status ${status} (${detail}), not current).`);
      }
    }
  }
}
