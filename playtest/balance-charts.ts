import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getEncounterWave, makeEnemy } from '../src/data/enemies';
import { createAbility } from '../src/data/abilities';
import { installSeededRandom } from '../src/engine/random';
import { extractCurveRows } from './enemy-curve';

export interface ChartProvenance {
  testedSha: string;
  runDate: string;
  labels: string[];
  sourceLabel?: string;
  stale?: boolean;
  capClears?: number;
  reach100?: number;
}

export type ProvenanceStatus = 'stale' | 'historical' | 'partial' | 'smoke' | 'incompatible' | 'current';

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

export function provenanceStatus(labels: string[], stale = false): ProvenanceStatus {
  if (labels.some(l => l === 'historical' || l.startsWith('historical:'))) return 'historical';
  if (stale || labels.includes('stale')) return 'stale';
  for (const qualifier of ['partial', 'smoke', 'incompatible'] as const) {
    if (labels.includes(qualifier)) return qualifier;
  }
  return 'current';
}

export function statusFor(manifest: unknown): ProvenanceStatus {
  const root = isRecord(manifest) ? manifest : {};
  const m = isRecord(root.measurements) ? root.measurements : root;
  const labels = Array.isArray(m.labels) ? m.labels.filter((l): l is string => typeof l === 'string') : [];
  const base = provenanceStatus(labels, m.stale === true);
  if (base !== 'current') return base;
  const capClears = typeof m.capClears === 'number' && Number.isFinite(m.capClears) ? m.capClears : 0;
  const reachFromMap = isRecord(m.perLevelReach) ? m.perLevelReach['100'] : undefined;
  const reach100 =
    typeof m.reach100 === 'number' ? m.reach100 : typeof reachFromMap === 'number' ? reachFromMap : undefined;
  if (capClears > 0 || reach100 === 0) return 'partial';
  return 'current';
}

const NON_SOURCE_LABELS = new Set(['stale', 'partial', 'smoke', 'incompatible', 'calibration-input']);

let cachedFrozenKappa: number[] | null = null;

export function loadFrozenKappa(): number[] {
  if (!cachedFrozenKappa) {
    const cal = JSON.parse(
      readFileSync(new URL('./curve-calibration.json', import.meta.url), 'utf8'),
    ) as { levels?: { kappa?: unknown }[] };
    if (!Array.isArray(cal.levels) || cal.levels.length !== 100) {
      throw new Error('curve-calibration.json must contain 100 levels to supply frozen kappa');
    }
    const values = cal.levels.map(r => Number(r.kappa));
    if (!values.every(v => Number.isFinite(v) && v >= 0)) {
      throw new Error('curve-calibration.json has invalid kappa values');
    }
    cachedFrozenKappa = values;
  }
  return [...cachedFrozenKappa];
}

export function chartProvenanceFooter(provenance?: ChartProvenance): string {
  const labels = provenance?.labels ?? [];
  const derivedSource =
    labels.find(l => !NON_SOURCE_LABELS.has(l) && !l.startsWith('historical')) ??
    labels[0] ??
    'unlabeled';
  const source = provenance?.sourceLabel ?? (provenance ? derivedSource : 'unlabeled');
  const tested = provenance?.testedSha ?? 'unrecorded';
  const runDate = provenance?.runDate ?? 'unrecorded';
  const status = provenance ? statusFor(provenance) : 'current';
  return `Observed overlays: ${source} | tested ${tested} | run ${runDate} | ${status}`;
}

interface ChartMeasurement {
  level: number;
  n: number;
  n_enemies: number;
  hero_atk_med: number;
  hero_mult_med: number;
  hero_maxhp_med: number;
  pdmg_per_turn_med: number;
  incoming_per_turn_med: number;
  kappa: number;
}

interface LevelEngineStats {
  groupHp: number;
  groupAtk: number;
  maxSingleAtk: number;
}

type Swatch = (x: number, y: number) => string;

interface LegendItem {
  swatch: Swatch;
  label: string;
  advance: number;
}

interface FrameOptions {
  title: string;
  leftRight: number;
  leftTitle: string;
  leftTicks: number[];
  yLeft: (v: number) => number;
  leftTickLabel?: (t: number) => string;
  rightTitle?: string;
  rightTicks?: number[];
  yRight?: (v: number) => number;
  rightTickLabel?: (t: number) => string;
  gridYs?: number[];
  legendSvg: string;
  extraHeader?: string;
}

const WIDTH = 900;
const HEIGHT = 440;
const TOP = 84;
const BOTTOM = 366;
const LEFT = 80;
const SINGLE_RIGHT = 872;
const DUAL_RIGHT = 824;
const FONT = 'system-ui, sans-serif';
const FINALE_TICK_COLOR = '#94a3b8';
export const LOW_N_NOTE = 'levels with 0<n<5 rest on 1-4 campaigns';

const fmt = (n: number): string => {
  const r = Math.round(n * 100) / 100;
  return String(r === 0 ? 0 : r);
};

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const sx = (level: number, right: number): number => LEFT + ((level - 1) / 99) * (right - LEFT);

function textEl(
  x: number,
  y: number,
  content: string,
  size = 11,
  anchor: 'start' | 'middle' | 'end' = 'start',
  fill = '#111827',
  weight?: 'bold',
  extra = '',
): string {
  const w = weight ? ` font-weight="${weight}"` : '';
  const ex = extra ? ` ${extra}` : '';
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-size="${fmt(size)}" fill="${fill}" text-anchor="${anchor}"${w}${ex}>${esc(content)}</text>`;
}

function rotatedLabel(x: number, y: number, content: string, size = 11, clockwise = false): string {
  const deg = clockwise ? 90 : -90;
  return textEl(x, y, content, size, 'middle', '#111827', undefined, `transform="rotate(${fmt(deg)} ${fmt(x)} ${fmt(y)})"`);
}

function lineSample(x: number, y: number, color: string, width: number, dash?: string): string {
  const d = dash ? ` stroke-dasharray="${dash}" stroke-linecap="round"` : '';
  return `<line x1="${fmt(x)}" y1="${fmt(y)}" x2="${fmt(x + 22)}" y2="${fmt(y)}" stroke="${color}" stroke-width="${fmt(width)}"${d}/>`;
}

const lineSwatch = (color: string, width: number, dash?: string): Swatch =>
  (x, y) => lineSample(x, y, color, width, dash);

const dotSwatch = (color: string, dash = '2 4'): Swatch =>
  (x, y) => lineSample(x, y, color, 2.4, dash);

const tickSwatch: Swatch = (x, y) =>
  `<line x1="${fmt(x + 10)}" y1="${fmt(y - 7)}" x2="${fmt(x + 10)}" y2="${fmt(y + 5)}" stroke="${FINALE_TICK_COLOR}" stroke-width="1.5"/>` +
  `<line x1="${fmt(x)}" y1="${fmt(y + 5)}" x2="${fmt(x + 22)}" y2="${fmt(y + 5)}" stroke="#111827" stroke-width="1"/>`;

const circleLineSwatch: Swatch = (x, y) =>
  lineSample(x, y, '#111111', 2) + `<circle cx="${fmt(x + 11)}" cy="${fmt(y)}" r="2.4" fill="#111111"/>`;

const barSwatch: Swatch = (x, y) =>
  `<rect x="${fmt(x + 3)}" y="${fmt(y - 6)}" width="16" height="12" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1"/>`;

function renderLegend(y: number, startX: number, items: LegendItem[]): string {
  let x = startX;
  const out: string[] = [];
  for (const item of items) {
    out.push(item.swatch(x, y));
    out.push(textEl(x + 28, y + 4, item.label, 11));
    x += item.advance;
  }
  return out.join('');
}

function polyline(points: [number, number][], stroke: string, width: number, dash?: string): string {
  const pts = points.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join(' ');
  const d = dash ? ` stroke-dasharray="${dash}"` : '';
  return `<polyline points="${pts}" fill="none" stroke="${stroke}" stroke-width="${fmt(width)}" stroke-linejoin="round" stroke-linecap="round"${d}/>`;
}

function seriesPolylines(points: ([number, number] | null)[], stroke: string, width: number, dash?: string): string {
  const out: string[] = [];
  let seg: [number, number][] = [];
  const flush = (): void => {
    if (seg.length >= 2) out.push(polyline(seg, stroke, width, dash));
    else if (seg.length === 1) {
      const [x, y] = seg[0];
      out.push(`<circle cx="${fmt(x)}" cy="${fmt(y)}" r="2" fill="${stroke}"/>`);
    }
    seg = [];
  };
  for (const p of points) {
    if (p && Number.isFinite(p[0]) && Number.isFinite(p[1])) seg.push(p);
    else flush();
  }
  flush();
  return out.join('');
}

function frame(opts: FrameOptions): string {
  const right = opts.leftRight;
  const midY = (TOP + BOTTOM) / 2;
  const out: string[] = [];
  out.push(textEl(WIDTH / 2, 25, opts.title, 17, 'middle', '#111827', 'bold'));
  out.push(opts.legendSvg);
  if (opts.extraHeader) out.push(opts.extraHeader);

  for (const y of opts.gridYs ?? []) {
    out.push(`<line x1="${fmt(LEFT)}" y1="${fmt(y)}" x2="${fmt(right)}" y2="${fmt(y)}" stroke="#e2e8f0" stroke-width="1"/>`);
  }

  out.push(`<line x1="${fmt(LEFT)}" y1="${fmt(TOP)}" x2="${fmt(LEFT)}" y2="${fmt(BOTTOM)}" stroke="#111827" stroke-width="1"/>`);
  out.push(`<line x1="${fmt(LEFT)}" y1="${fmt(BOTTOM)}" x2="${fmt(right)}" y2="${fmt(BOTTOM)}" stroke="#111827" stroke-width="1"/>`);

  for (const t of [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]) {
    const x = sx(t, right);
    out.push(`<line x1="${fmt(x)}" y1="${fmt(BOTTOM)}" x2="${fmt(x)}" y2="${fmt(BOTTOM + 5)}" stroke="#475569" stroke-width="1"/>`);
    out.push(textEl(x, BOTTOM + 18, fmt(t), 10.5, 'middle'));
  }

  for (const t of opts.leftTicks) {
    const y = opts.yLeft(t);
    out.push(`<line x1="${fmt(LEFT - 5)}" y1="${fmt(y)}" x2="${fmt(LEFT)}" y2="${fmt(y)}" stroke="#475569" stroke-width="1"/>`);
    out.push(textEl(LEFT - 8, y + 3.5, opts.leftTickLabel ? opts.leftTickLabel(t) : fmt(t), 10.5, 'end'));
  }

  if (opts.rightTicks && opts.yRight && opts.rightTitle) {
    for (const t of opts.rightTicks) {
      const y = opts.yRight(t);
      out.push(`<line x1="${fmt(right)}" y1="${fmt(y)}" x2="${fmt(right + 5)}" y2="${fmt(y)}" stroke="#475569" stroke-width="1"/>`);
      out.push(textEl(right + 8, y + 3.5, opts.rightTickLabel ? opts.rightTickLabel(t) : fmt(t), 10.5, 'start'));
    }
    out.push(`<line x1="${fmt(right)}" y1="${fmt(TOP)}" x2="${fmt(right)}" y2="${fmt(BOTTOM)}" stroke="#111827" stroke-width="1"/>`);
    out.push(rotatedLabel(WIDTH - 14, midY, opts.rightTitle, 11, true));
  }

  out.push(rotatedLabel(18, midY, opts.leftTitle, 11));
  out.push(textEl((LEFT + right) / 2, 402, 'Level', 12, 'middle', '#111827', 'bold'));

  for (let l = 5; l <= 100; l += 5) {
    const x = sx(l, right);
    out.push(`<line x1="${fmt(x)}" y1="${fmt(BOTTOM - 8)}" x2="${fmt(x)}" y2="${fmt(BOTTOM)}" stroke="${FINALE_TICK_COLOR}" stroke-width="1.5"/>`);
  }
  return out.join('');
}

function markerGuides(right: number): string {
  return [28, 33]
    .map(l => {
      const x = sx(l, right);
      return `<line x1="${fmt(x)}" y1="${fmt(TOP)}" x2="${fmt(x)}" y2="${fmt(BOTTOM)}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>`;
    })
    .join('');
}

function pointMarker(x: number, y: number, label: string, color: string): string {
  const lx = x + 6;
  const ly = y - 9;
  return (
    `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="4.2" fill="#ffffff" stroke="${color}" stroke-width="2"/>` +
    `<rect x="${fmt(lx - 2)}" y="${fmt(ly - 11)}" width="${fmt(label.length * 7.5 + 4)}" height="14" rx="2" fill="#ffffff" fill-opacity="0.9"/>` +
    textEl(lx, ly, label, 11, 'start', color, 'bold')
  );
}

function svgDocument(title: string, desc: string, body: string, footer: string, footerNote?: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="${FONT}">` +
    `<title>${esc(title)}</title><desc>${esc(desc)}</desc>` +
    `<rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="#ffffff"/>` +
    body +
    (footerNote ? textEl(WIDTH / 2, 418, footerNote, 10, 'middle', '#334155') : '') +
    textEl(WIDTH / 2, 434, footer, 10, 'middle', '#334155') +
    `</svg>\n`
  );
}

function validateMeasurements(input: unknown[]): ChartMeasurement[] {
  if (!Array.isArray(input) || input.length !== 100) {
    throw new Error('Expected an array of exactly 100 level measurements');
  }
  const numericFields: (keyof ChartMeasurement)[] = [
    'level',
    'n',
    'n_enemies',
    'hero_atk_med',
    'hero_mult_med',
    'hero_maxhp_med',
    'pdmg_per_turn_med',
    'incoming_per_turn_med',
    'kappa',
  ];
  return input.map((raw, i) => {
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
      throw new Error(`Measurement at index ${i} is not an object`);
    }
    const row = raw as Record<string, unknown>;
    for (const key of numericFields) {
      if (typeof row[key] !== 'number' || !Number.isFinite(row[key] as number)) {
        throw new Error(`Measurement level ${i + 1} has invalid numeric field ${key}`);
      }
    }
    if (row.level !== i + 1) throw new Error(`Expected level ${i + 1}, got ${row.level}`);
    if (
      !Number.isInteger(row.n) ||
      (row.n as number) < 0 ||
      (row.n_enemies as number) < 1 ||
      (row.hero_maxhp_med as number) < 0 ||
      ((row.hero_maxhp_med as number) === 0 && (row.n as number) > 0)
    ) {
      throw new Error(`Measurement level ${i + 1} has invalid n, n_enemies or hero_maxhp_med`);
    }
    for (const key of ['hero_atk_med', 'hero_mult_med', 'pdmg_per_turn_med', 'incoming_per_turn_med', 'kappa'] as const) {
      if ((row[key] as number) < 0) throw new Error(`Measurement level ${i + 1} has negative ${key}`);
    }
    return row as unknown as ChartMeasurement;
  });
}

function normalizeReach(input: unknown): number[] | null {
  if (Array.isArray(input) && input.length === 100 && input.every(v => typeof v === 'number' && Number.isFinite(v) && v >= 0)) {
    return input;
  }
  if (typeof input === 'object' && input !== null) {
    const rec = input as Record<string, unknown>;
    const out: number[] = [];
    for (let lv = 1; lv <= 100; lv++) {
      const v = rec[String(lv)];
      if (typeof v !== 'number' || !Number.isFinite(v) || v < 0) return null;
      out.push(v);
    }
    return out;
  }
  return null;
}

export function renderBalanceCharts(
  measurements: unknown,
  provenance?: ChartProvenance,
  perLevelReach?: unknown,
  frozenKappa?: number[],
): { [fileName: string]: string } {
  const rows = validateMeasurements(extractCurveRows(measurements));
  const fk = frozenKappa ?? loadFrozenKappa();
  if (!Array.isArray(fk) || fk.length !== 100 || !fk.every(v => typeof v === 'number' && Number.isFinite(v) && v >= 0)) {
    throw new Error('frozenKappa must be an array of 100 finite non-negative numbers');
  }
  const reachValues = normalizeReach(perLevelReach);
  const footer = chartProvenanceFooter(
    provenance
      ? { ...provenance, reach100: reachValues ? reachValues[99] : provenance.reach100 }
      : undefined,
  );
  const restoreRandom = installSeededRandom(6140398);
  let engine: LevelEngineStats[];
  try {
    engine = rows.map((_, i) => {
      const level = i + 1;
      const enemies = getEncounterWave(level).map(key => makeEnemy(key, level));
      return {
        groupHp: enemies.reduce((sum, e) => sum + e.maxHp, 0),
        groupAtk: enemies.reduce((sum, e) => sum + e.atk, 0),
        maxSingleAtk: Math.max(...enemies.map(e => e.atk)),
      };
    });
  } finally {
    restoreRandom();
  }

  const highNoon = createAbility('high_noon_t2');
  const highNoonHitFraction = highNoon.scaling.hitFraction ?? 1;
  const highNoonFinisherMult = 1 + (highNoon.scaling.finisherBonusFraction ?? 0.5);

  const posFin = (v: number): boolean => Number.isFinite(v) && v > 0;
  const nonNegFin = (v: number): number | null => (Number.isFinite(v) && v >= 0 ? v : null);
  const hasObs = (m: ChartMeasurement): boolean => m.n > 0;
  const pt = (x: number, y: number): [number, number] | null =>
    Number.isFinite(x) && Number.isFinite(y) ? [x, y] : null;
  const markerIf = (cond: boolean, x: number, y: number, label: string, color: string): string =>
    cond && Number.isFinite(x) && Number.isFinite(y) ? pointMarker(x, y, label, color) : '';

  const turns: (number | null)[] = rows.map((m, i) =>
    hasObs(m) && posFin(m.pdmg_per_turn_med) ? engine[i].groupHp / Math.max(m.pdmg_per_turn_med, 1) : null,
  );
  const obsRisk = rows.map((m, i) => {
    const t = turns[i];
    if (t === null || !posFin(m.hero_maxhp_med)) return null;
    return nonNegFin((m.incoming_per_turn_med * t) / m.hero_maxhp_med * 100);
  });
  const projRisk = rows.map((m, i) => {
    const t = turns[i];
    if (t === null || !posFin(m.hero_maxhp_med)) return null;
    return nonNegFin((fk[i] * (engine[i].groupAtk / m.n_enemies) * t) / m.hero_maxhp_med * 100);
  });
  const highNoonHits = rows.map(m => (hasObs(m) ? m.hero_atk_med * m.hero_mult_med * highNoonHitFraction : 0));

  // 1. Enemy ATK vs player ATK
  const y1 = (v: number) => BOTTOM - (v / 300) * (BOTTOM - TOP);
  const legend1 = renderLegend(46, 52, [
    { swatch: lineSwatch('#111111', 2), label: 'Player ATK median', advance: 178 },
    { swatch: lineSwatch('#b91c1c', 2), label: 'Enemy group ATK sum', advance: 198 },
    { swatch: lineSwatch('#b91c1c', 1.5, '5 4'), label: 'Strongest single enemy ATK', advance: 232 },
    { swatch: tickSwatch, label: 'stage finale (every 5th level)', advance: 240 },
  ]);
  const body1 =
    frame({
      title: 'Enemy ATK vs Player ATK by Level',
      leftRight: SINGLE_RIGHT,
      leftTitle: 'ATK — base hit strength (not damage per turn)',
      leftTicks: [0, 50, 100, 150, 200, 250, 300],
      yLeft: y1,
      gridYs: [0, 50, 100, 150, 200, 250, 300].map(y1),
      legendSvg: legend1,
    }) +
    markerGuides(SINGLE_RIGHT) +
    seriesPolylines(rows.map(m => (hasObs(m) ? pt(sx(m.level, SINGLE_RIGHT), y1(m.hero_atk_med)) : null)), '#111111', 2) +
    polyline(rows.map((_, i) => [sx(i + 1, SINGLE_RIGHT), y1(engine[i].groupAtk)]), '#b91c1c', 2) +
    polyline(rows.map((_, i) => [sx(i + 1, SINGLE_RIGHT), y1(engine[i].maxSingleAtk)]), '#b91c1c', 1.5, '5 4') +
    pointMarker(sx(28, SINGLE_RIGHT), y1(engine[27].groupAtk), 'L28', '#b91c1c') +
    pointMarker(sx(33, SINGLE_RIGHT), y1(engine[32].groupAtk), 'L33', '#b91c1c');
  const svg1 = svgDocument(
    'Enemy ATK vs Player ATK by Level',
    'Base hit strength (ATK), not damage per turn. Player ATK median comes from curve measurements (levels with n=0 omitted); enemy group ATK sum and strongest single enemy ATK are computed live from getEncounterWave and makeEnemy. Levels with n<5 rest on 1-4 campaigns. L28 and L33 mark highlighted reference levels; thin grey ticks mark stage finales every 5th level.',
    body1,
    footer,
    LOW_N_NOTE,
  );

  // 2. Enemy HP vs player damage potential (log10)
  const logMin = Math.log10(5);
  const logMax = Math.log10(3000);
  const y2 = (v: number) => BOTTOM - ((Math.log10(v) - logMin) / (logMax - logMin)) * (BOTTOM - TOP);
  const logTicks = [20, 50, 100, 200, 500, 1000, 2500];
  const legend2 = renderLegend(46, 48, [
    { swatch: lineSwatch('#b91c1c', 2), label: 'Enemy group HP', advance: 160 },
    { swatch: dotSwatch('#15803d'), label: 'Observed median player damage/turn', advance: 285 },
    { swatch: lineSwatch('#1d4ed8', 2, '6 4'), label: 'High Noon t2 hit = hero_atk_med × hero_mult_med × 1.0', advance: 420 },
  ]);
  const body2 =
    frame({
      title: 'Enemy Group HP vs Player Damage Potential (Log Scale)',
      leftRight: SINGLE_RIGHT,
      leftTitle: 'Enemy HP / player damage (log scale)',
      leftTicks: logTicks,
      yLeft: y2,
      gridYs: logTicks.map(y2),
      legendSvg: legend2,
    }) +
    markerGuides(SINGLE_RIGHT) +
    polyline(rows.map((_, i) => [sx(i + 1, SINGLE_RIGHT), y2(engine[i].groupHp)]), '#b91c1c', 2) +
    seriesPolylines(
      rows.map((m, i) => (hasObs(m) && posFin(highNoonHits[i]) ? pt(sx(m.level, SINGLE_RIGHT), y2(highNoonHits[i])) : null)),
      '#1d4ed8',
      2,
      '6 4',
    ) +
    seriesPolylines(
      rows.map(m => (hasObs(m) && posFin(m.pdmg_per_turn_med) ? pt(sx(m.level, SINGLE_RIGHT), y2(m.pdmg_per_turn_med)) : null)),
      '#15803d',
      2.4,
      '2 4',
    ) +
    pointMarker(sx(28, SINGLE_RIGHT), y2(engine[27].groupHp), 'L28', '#b91c1c') +
    pointMarker(sx(33, SINGLE_RIGHT), y2(engine[32].groupHp), 'L33', '#b91c1c');
  const svg2 = svgDocument(
    'Enemy Group HP vs Player Damage Potential (Log Scale)',
    `Enemy group HP from the engine on a log10 y scale. High Noon formula: hero_atk_med × hero_mult_med × 1.0 (hitFraction 1.0; screenshot check: 60 × 2.25 = 135 normal (×${fmt(highNoonFinisherMult)} = ${fmt(60 * 2.25 * highNoonFinisherMult)} finisher below 50% HP)). The High Noon hit is potential single-target ability damage, distinct from observed damage per turn: it requires a full charge of the card and excludes skull hits and other powers. Observed median player damage per turn is the green dotted line (levels with n=0 or non-positive damage/turn omitted). Levels with n<5 rest on 1-4 campaigns. L28 and L33 mark reference levels; grey ticks mark stage finales.`,
    body2,
    footer,
    LOW_N_NOTE,
  );

  // 3. Pressure: turns to clear and hero HP pool at risk
  const finiteTurns = turns.filter((t): t is number => t !== null && Number.isFinite(t));
  const maxTurns = finiteTurns.length ? Math.max(...finiteTurns) : 25;
  const leftMax3 = Math.max(25, Math.ceil(maxTurns / 5) * 5);
  const leftStep3 = leftMax3 / 5;
  const yLeft3 = (v: number) => BOTTOM - (v / leftMax3) * (BOTTOM - TOP);
  const finiteRisks = [...obsRisk, ...projRisk].filter((v): v is number => v !== null && Number.isFinite(v));
  const maxEstimate = finiteRisks.length ? Math.max(...finiteRisks) : 100;
  const axisMax3 = Math.ceil(Math.max(100, Math.ceil(maxEstimate)) / 20) * 20;
  const yRight3 = (v: number) => BOTTOM - (v / axisMax3) * (BOTTOM - TOP);
  const leftTicks3 = Array.from({ length: 6 }, (_, i) => i * leftStep3);
  const rightTicks3 = Array.from({ length: 6 }, (_, i) => (axisMax3 / 5) * i);
  const legend3 =
    renderLegend(43, 56, [
      { swatch: circleLineSwatch, label: 'Estimated turns to clear (left axis)', advance: 250 },
      { swatch: lineSwatch('#15803d', 2), label: 'Observed at-risk share (net effective-HP proxy — estimate)', advance: 460 },
    ]) +
    renderLegend(61, 56, [
      {
        swatch: lineSwatch('#c2410c', 2, '6 4'),
        label: 'Projected at-risk share (frozen-baseline kappa x current avg ATK) — estimate',
        advance: 700,
      },
    ]);
  const turnsPoints: ([number, number] | null)[] = rows.map((m, i) =>
    turns[i] !== null ? pt(sx(m.level, DUAL_RIGHT), yLeft3(turns[i] as number)) : null,
  );
  const turnsCircles = turnsPoints
    .filter((p): p is [number, number] => p !== null)
    .map(([x, y]) => `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="2.1" fill="#111111"/>`)
    .join('');
  const body3 =
    frame({
      title: 'Pressure: Estimated Turns to Clear and Hero HP Pool at Risk',
      leftRight: DUAL_RIGHT,
      leftTitle: 'Estimated turns to clear (group HP ÷ observed dmg/turn)',
      leftTicks: leftTicks3,
      yLeft: yLeft3,
      gridYs: leftTicks3.map(yLeft3),
      rightTitle: 'Hero HP pool at risk per fight',
      rightTicks: rightTicks3,
      yRight: yRight3,
      rightTickLabel: t => `${fmt(t)}%`,
      legendSvg: legend3,
    }) +
    markerGuides(DUAL_RIGHT) +
    seriesPolylines(turnsPoints, '#111111', 2) +
    turnsCircles +
    seriesPolylines(
      rows.map((m, i) => (obsRisk[i] !== null ? pt(sx(m.level, DUAL_RIGHT), yRight3(obsRisk[i] as number)) : null)),
      '#15803d',
      2,
    ) +
    seriesPolylines(
      rows.map((m, i) => (projRisk[i] !== null ? pt(sx(m.level, DUAL_RIGHT), yRight3(projRisk[i] as number)) : null)),
      '#c2410c',
      2,
      '6 4',
    ) +
    markerIf(turns[27] !== null, sx(28, DUAL_RIGHT), turns[27] !== null ? yLeft3(turns[27]) : NaN, 'L28', '#111111') +
    markerIf(turns[32] !== null, sx(33, DUAL_RIGHT), turns[32] !== null ? yLeft3(turns[32]) : NaN, 'L33', '#111111');
  const svg3 = svgDocument(
    'Pressure: Estimated Turns to Clear and Hero HP Pool at Risk',
    'Three estimate formulas (points with n=0, non-positive or missing inputs are omitted as gaps). Turns to clear equals engine group HP divided by the greater of observed median player damage per turn and 1. Observed at-risk share equals observed median net effective-HP loss proxy per turn (excludes shield expiry at duel boundaries) times estimated turns to clear, divided by median hero max HP, times 100. Projected at-risk share equals frozen-baseline kappa from curve-calibration.json times (current engine group ATK sum divided by enemy count) times estimated turns to clear, divided by median hero max HP, times 100; both shares are estimates, not measurements, and projected uses frozen kappa rather than the replay kappa on the retired ATK denominator. Left y is turns; right y is percent of hero HP pool. Levels with n<5 rest on 1-4 campaigns. L28 and L33 mark reference levels.',
    body3,
    footer,
    LOW_N_NOTE,
  );

  // 4. Snapshot coverage (n), terminal reach and hero max HP
  const minN = Math.min(...rows.map(m => m.n));
  const maxN = Math.max(...rows.map(m => m.n));
  const minReach = reachValues ? Math.min(...reachValues) : minN;
  const maxReach = reachValues ? Math.max(...reachValues) : maxN;
  const leftMax4 = Math.max(40, Math.ceil(Math.max(maxN, maxReach) / 10) * 10);
  const yLeft4 = (v: number) => BOTTOM - (v / leftMax4) * (BOTTOM - TOP);
  const maxHeroMaxHp = Math.max(100, ...rows.filter(hasObs).map(m => m.hero_maxhp_med));
  const rightMax4 = Math.max(100, Math.ceil(maxHeroMaxHp / 100) * 100);
  const yRight4 = (v: number) => BOTTOM - (v / rightMax4) * (BOTTOM - TOP);
  const rightTicks4 = Array.from({ length: 6 }, (_, i) => (rightMax4 / 5) * i);
  const pitch = (DUAL_RIGHT - LEFT) / 100;
  const barW = pitch * 0.74;
  const legend4 = reachValues
    ? renderLegend(43, 50, [
        { swatch: barSwatch, label: 'Snapshot sample count n (left)', advance: 220 },
        { swatch: lineSwatch('#1d4ed8', 2, '4 3'), label: 'Terminal reach run.perLevelReach (left)', advance: 290 },
        { swatch: lineSwatch('#111111', 2), label: 'Median hero max HP (right)', advance: 230 },
      ])
    : renderLegend(43, 80, [
        { swatch: barSwatch, label: 'Snapshot sample count n (left axis)', advance: 272 },
        { swatch: lineSwatch('#111111', 2), label: 'Median hero max HP (right axis)', advance: 260 },
      ]);
  const extraHeader4 = textEl(
    WIDTH / 2,
    63,
    reachValues
      ? `Snapshot coverage n spans ${minN}–${maxN} vs terminal reach ${minReach}–${maxReach}; ${minN === 1 ? 'n=1 levels are single-campaign (survivor bias); ' : ''}medians use snapshot n, not reach.`
      : `Snapshot coverage n spans ${minN}–${maxN} (snapshot n, not terminal reach): medians are conditioned on ingested snapshots.`,
    11,
    'middle',
    '#334155',
  );
  const bars4 = rows
    .map(m => {
      const x = sx(m.level, DUAL_RIGHT) - barW / 2;
      const y = yLeft4(m.n);
      return `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(barW)}" height="${fmt(BOTTOM - y)}" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1"/>`;
    })
    .join('');
  const body4 =
    frame({
      title: 'Snapshot Sample Coverage (n) and Median Hero Max HP',
      leftRight: DUAL_RIGHT,
      leftTitle: 'Snapshot sample count (n)',
      leftTicks: [0, leftMax4 * 0.25, leftMax4 * 0.5, leftMax4 * 0.75, leftMax4],
      yLeft: yLeft4,
      gridYs: [0, 0.25, 0.5, 0.75, 1].map(f => yLeft4(leftMax4 * f)),
      rightTitle: 'Median hero max HP',
      rightTicks: rightTicks4,
      yRight: yRight4,
      legendSvg: legend4,
      extraHeader: extraHeader4,
    }) +
    markerGuides(DUAL_RIGHT) +
    bars4 +
    (reachValues
      ? polyline(reachValues.map((r, i) => [sx(i + 1, DUAL_RIGHT), yLeft4(r)] as [number, number]), '#1d4ed8', 2, '4 3')
      : '') +
    seriesPolylines(rows.map(m => (hasObs(m) ? pt(sx(m.level, DUAL_RIGHT), yRight4(m.hero_maxhp_med)) : null)), '#ffffff', 4.5) +
    seriesPolylines(rows.map(m => (hasObs(m) ? pt(sx(m.level, DUAL_RIGHT), yRight4(m.hero_maxhp_med)) : null)), '#111111', 2) +
    markerIf(hasObs(rows[27]), sx(28, DUAL_RIGHT), yRight4(rows[27].hero_maxhp_med), 'L28', '#111111') +
    markerIf(hasObs(rows[32]), sx(33, DUAL_RIGHT), yRight4(rows[32].hero_maxhp_med), 'L33', '#111111');
  const svg4 = svgDocument(
    'Snapshot Sample Coverage (n), Terminal Reach and Median Hero Max HP',
    'Bars show n, the per-level snapshot sample count (snapshot coverage, not terminal reach and never a death-rate denominator); left y axis is campaign count. The blue dashed line shows terminal reach from run.perLevelReach (campaigns whose terminal levelReached >= level). The black line shows median hero max HP (hero_maxhp_med) on the right y axis. Medians are conditioned on having an ingested snapshot at the level (snapshot n), so survivor bias grows as n falls — levels with n=1 describe one campaign only. L28 and L33 mark reference levels.',
    body4,
    footer,
  );

  return {
    'enemy-atk-vs-player.svg': svg1,
    'enemy-hp-vs-player-damage.svg': svg2,
    'pressure-turns-risk.svg': svg3,
    'reach-sample-bias.svg': svg4,
  };
}

const isMain = Boolean(process.argv[1]) && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  const manifest = JSON.parse(
    readFileSync(new URL('./curve-manifest.json', import.meta.url), 'utf8'),
  ) as {
    measurements?: {
      testedSha?: string;
      baseSha?: string;
      runDate?: string;
      labels?: string[];
      stale?: boolean;
      capClears?: number;
    };
  };
  const m = manifest.measurements ?? {};
  const provenance: ChartProvenance = {
    testedSha: m.testedSha ?? m.baseSha ?? 'unrecorded',
    runDate: m.runDate ?? 'unrecorded',
    labels: Array.isArray(m.labels) ? m.labels : [],
    stale: m.stale === true,
    ...(typeof m.capClears === 'number' ? { capClears: m.capClears } : {}),
  };
  const parsedMeasurements = JSON.parse(
    readFileSync(new URL('./curve-measurements.json', import.meta.url), 'utf8'),
  ) as { run?: { perLevelReach?: unknown } };
  const measurements = extractCurveRows(parsedMeasurements);
  const charts = renderBalanceCharts(
    measurements,
    provenance,
    parsedMeasurements.run?.perLevelReach,
    loadFrozenKappa(),
  );
  const outDir = fileURLToPath(new URL('../docs/balance/', import.meta.url));
  mkdirSync(outDir, { recursive: true });
  for (const [fileName, svg] of Object.entries(charts)) {
    const filePath = join(outDir, fileName);
    writeFileSync(filePath, svg, 'utf8');
    console.log(relative(process.cwd(), filePath));
  }
}
