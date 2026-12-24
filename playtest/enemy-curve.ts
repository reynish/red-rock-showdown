import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export interface CurveMeasurement {
  level: number;
  n: number;
  wave: string;
  n_enemies: number;
  baseHp: number;
  baseAtk: number;
  maxSpriteBaseAtk: number;
  maxSpriteBaseHp: number;
  turns_med: number;
  hero_atk_med: number;
  hero_maxhp_med: number;
  hero_mult_med: number;
  bounty_pct_med: number;
  pdmg_per_turn_med: number;
  incoming_per_turn_med: number;
  kappa: number;
  enemy_heal_per_fight_med: number;
  enemy_heal_per_fight_mean: number;
  enemy_shield_per_fight_med: number;
  enemy_shield_per_fight_mean: number;
  hero_heal_per_fight_med: number;
  hero_heal_per_fight_mean: number;
  hero_shield_per_fight_med: number;
  hero_shield_per_fight_mean: number;
  avg_atk_old_curve: number;
}

const RETIRED_ANCHORS: [level: number, hp: number, atk: number][] = [
  [1, 0.75, 0.65],
  [10, 0.85, 0.7],
  [20, 0.95, 0.72],
  [35, 1.18, 0.79],
  [50, 1.48, 0.89],
  [65, 2.1, 1.15],
  [80, 3.0, 1.6],
  [100, 4.0, 2.0],
];

export const MIDGAME = {
  startLevel: 35,
  fullLevel: 41,
  holdUntilLevel: 55,
  endLevel: 61,
  maxReduction: 0.08,
} as const;

export function midgameAtkReduction(level: number): number {
  if (level <= MIDGAME.startLevel || level >= MIDGAME.endLevel) return 0;
  if (level < MIDGAME.fullLevel) {
    return (MIDGAME.maxReduction * (level - MIDGAME.startLevel)) / (MIDGAME.fullLevel - MIDGAME.startLevel);
  }
  if (level <= MIDGAME.holdUntilLevel) return MIDGAME.maxReduction;
  return (MIDGAME.maxReduction * (MIDGAME.endLevel - level)) / (MIDGAME.endLevel - MIDGAME.holdUntilLevel);
}

const clamp = (value: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, value));
const round3 = (value: number) => (Math.sign(value) * Math.round(Math.abs(value) * 1000 + 1e-9)) / 1000;

function retiredMult(level: number, index: 1 | 2): number {
  const first = RETIRED_ANCHORS[0];
  const last = RETIRED_ANCHORS[RETIRED_ANCHORS.length - 1];
  if (level <= first[0]) return first[index];
  if (level >= last[0]) return last[index];
  for (let i = 1; i < RETIRED_ANCHORS.length; i++) {
    const [x1, hp1, atk1] = RETIRED_ANCHORS[i];
    if (level <= x1) {
      const [x0, hp0, atk0] = RETIRED_ANCHORS[i - 1];
      const y0 = index === 1 ? hp0 : atk0;
      const y1 = index === 1 ? hp1 : atk1;
      return y0 + ((y1 - y0) * (level - x0)) / (x1 - x0);
    }
  }
  return last[index];
}

function stepLimit(series: number[], lo: number, hi: number, passes: number): number[] {
  const out = [...series];
  for (let pass = 0; pass < passes; pass++) {
    for (let i = 1; i < out.length; i++) out[i] = clamp(out[i], out[i - 1] * lo, out[i - 1] * hi);
    for (let i = out.length - 2; i >= 0; i--) out[i] = clamp(out[i], out[i + 1] / hi, out[i + 1] / lo);
    for (let i = 0; i < out.length; i++) out[i] = round3(out[i]);
  }
  return out;
}

export function generateEnemyCurve(measurements: CurveMeasurement[]): { hp: number[]; atk: number[] } {
  const count = measurements.length;
  const pdmgSmooth: number[] = [];
  let pdmgPeak = 0;
  for (const row of measurements) {
    pdmgPeak = Math.max(pdmgPeak, row.pdmg_per_turn_med);
    pdmgSmooth.push(pdmgPeak);
  }

  const kappaSmooth = measurements.map((_, i) => {
    const lo = Math.max(0, i - 5);
    const hi = Math.min(count - 1, i + 5);
    let sum = 0;
    for (let j = lo; j <= hi; j++) sum += measurements[j].kappa;
    return clamp(sum / (hi - lo + 1), 0.12, 0.4);
  });

  const hp: number[] = [];
  let prevGroupHp = 0;
  for (let i = 0; i < count; i++) {
    const l = i + 1;
    const m = measurements[i];
    const boss = l >= 15 && l % 5 === 0;
    const T = (8 + 0.045 * l) * (boss ? 1.18 : 1);
    let req = Math.max(30, pdmgSmooth[i] * T - m.enemy_heal_per_fight_mean);
    if (!boss && l > 1) req = clamp(req, prevGroupHp * 0.88, prevGroupHp * 1.2);
    if (boss) req = Math.max(req, 0.9 * m.baseHp * retiredMult(l, 1));
    hp.push(round3(req / m.baseHp));
    prevGroupHp = req;
  }

  const targetRatio: number[] = [];
  for (let i = 0; i < count; i++) {
    const l = i + 1;
    const m = measurements[i];
    const boss = l >= 15 && l % 5 === 0;
    const T = (8 + 0.045 * l) * (boss ? 1.18 : 1);
    const phi = (0.1 + 0.8 * (l / 100)) * (boss ? 1.15 : 1);
    const kappa = kappaSmooth[i];
    const pool = m.hero_maxhp_med * 1.1;
    const avgBaseAtk = m.baseAtk / m.n_enemies;
    const threat = (phi * pool) / (T * kappa);
    const burst = ((0.25 * m.hero_maxhp_med) / 2.66 / m.maxSpriteBaseAtk) * avgBaseAtk;
    const attr = (1.35 * m.hero_maxhp_med * (m.bounty_pct_med / 100)) / (T * kappa);
    const target = Math.min(threat, burst, attr);
    targetRatio.push(round3(Math.max(target / avgBaseAtk, retiredMult(l, 2))));
  }

  const limitedRatio = stepLimit(targetRatio, 0.9, 1.12, 6);
  // Midgame softening after the full pipeline: the 858ff48 free replay went 0/40 with
  // deaths concentrated at L41-50 (15/27 entrants, ~17 HP/fight bounty shortfall).
  // Evidence: /home/alex/playtest-858ff48/offline/REPORT.md
  const atk = limitedRatio.map((ratio, i) => {
    const l = i + 1;
    const u = l <= 20 ? 0 : Math.min(1, (l - 20) / 25);
    const oldAtk = retiredMult(l, 2);
    const baseAtkMult = round3(oldAtk + u * (ratio - oldAtk));
    return round3(baseAtkMult * (1 - midgameAtkReduction(l)));
  });

  return { hp, atk };
}

export function extractCurveRows(parsed: unknown): CurveMeasurement[] {
  if (Array.isArray(parsed)) return parsed as CurveMeasurement[];
  if (typeof parsed === 'object' && parsed !== null) {
    const levels = (parsed as { levels?: unknown }).levels;
    if (Array.isArray(levels)) return levels as CurveMeasurement[];
  }
  throw new Error('Expected an array of curve measurement rows or an object with a levels array');
}

const isMain = Boolean(process.argv[1]) && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  const measurements = extractCurveRows(
    JSON.parse(readFileSync(new URL('./curve-calibration.json', import.meta.url), 'utf8')),
  );
  const { hp, atk } = generateEnemyCurve(measurements);
  const format = (name: string, values: number[]) => {
    const rows = [];
    for (let i = 0; i < values.length; i += 10) {
      rows.push('  ' + values.slice(i, i + 10).map(v => v.toFixed(3)).join(', ') + ',');
    }
    return `export const ${name} = [\n${rows.join('\n')}\n];`;
  };
  console.log(format('ENEMY_HP_MULTIPLIERS', hp));
  console.log(format('ENEMY_ATK_MULTIPLIERS', atk));
}
