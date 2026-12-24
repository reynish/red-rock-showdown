import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { onCombatEffect } from '../../src/engine/effects';
import { state } from '../../src/engine/state';
import { HeadlessPlaytestSession } from '../headless';
import { seedCampaign } from '../random';

export interface LevelIncomingStats {
  incoming_med: number;
  shield_med: number;
  heal_med: number;
  samples: number;
}

export interface IncomingPerLevelReport {
  seed: number;
  runs: number;
  wins: number;
  deaths: Record<number, number>;
  perLevel: Record<number, LevelIncomingStats>;
  ratios?: Record<number, number | null>;
}

const upperMedian = (xs: number[]): number =>
  xs.length ? [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)] : 0;

export async function runIncomingPerLevel(seed: number, runs: number): Promise<IncomingPerLevelReport> {
  const lvIncoming: Record<number, number[]> = {};
  const lvShield: Record<number, number[]> = {};
  const lvHeal: Record<number, number[]> = {};
  let curIncoming = 0;
  let curShield = 0;
  let curHeal = 0;
  let curLv = 1;

  const unsub = onCombatEffect(ev => {
    if (ev.type === 'damage' && ev.side === 'enemy') curIncoming += ev.hpLost + ev.absorbed;
    if (ev.type === 'shield' && ev.side === 'player') curShield += ev.granted;
    if (ev.type === 'heal' && ev.side === 'player') curHeal += ev.restored;
  });

  const flush = () => {
    (lvIncoming[curLv] ??= []).push(curIncoming);
    (lvShield[curLv] ??= []).push(curShield);
    (lvHeal[curLv] ??= []).push(curHeal);
    curIncoming = 0;
    curShield = 0;
    curHeal = 0;
  };

  const session = new HeadlessPlaytestSession({
    omitObservation: true,
    includeBoard: false,
    maxLevel: 100,
    moveOrdering: 'board',
  });
  let restore: (() => void) | undefined;
  const deaths: Record<number, number> = {};
  let wins = 0;

  try {
    for (let r = 0; r < runs; r++) {
      restore?.();
      restore = seedCampaign(seed, r);
      session.reset({ maxLevel: 100 });
      curLv = 1;
      curIncoming = 0;
      curShield = 0;
      curHeal = 0;
      let prevLv = 1;
      let guard = 0;
      while (state.phase !== 'victory' && state.phase !== 'defeat' && guard++ < 6000) {
        const lv = state.encounter;
        if (lv !== prevLv) {
          flush();
          curLv = lv;
          prevLv = lv;
        }
        await session.stepAuto(1, 'heuristic', 'any', 'never');
      }
      flush();
      if (state.phase === 'victory') wins++;
      else deaths[state.encounter] = (deaths[state.encounter] ?? 0) + 1;
    }
  } finally {
    unsub();
    restore?.();
    session.dispose();
  }

  const perLevel: Record<number, LevelIncomingStats> = {};
  for (const k of Object.keys(lvIncoming)) {
    const level = Number(k);
    perLevel[level] = {
      incoming_med: upperMedian(lvIncoming[level]),
      shield_med: upperMedian(lvShield[level]),
      heal_med: upperMedian(lvHeal[level]),
      samples: lvIncoming[level].length,
    };
  }
  return { seed, runs, wins, deaths, perLevel };
}

export function withBaseRatios(report: IncomingPerLevelReport, base: IncomingPerLevelReport): IncomingPerLevelReport {
  const ratios: Record<number, number | null> = {};
  for (const [key, stats] of Object.entries(report.perLevel)) {
    const level = Number(key);
    const baseMed = base.perLevel[level]?.incoming_med;
    ratios[level] = typeof baseMed === 'number' && baseMed > 0 ? +(stats.incoming_med / baseMed).toFixed(4) : null;
  }
  return { ...report, ratios };
}

const isMain = Boolean(process.argv[1]) && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  const baseIdx = process.argv.indexOf('--base-json');
  const filteredPositional = process.argv
    .slice(2)
    .filter((_, i, arr) => arr[i] !== '--base-json' && arr[i - 1] !== '--base-json');
  const seed = Number(filteredPositional[0] ?? 777001);
  const runs = Number(filteredPositional[1] ?? 50);
  if (!Number.isInteger(seed) || seed < 0 || !Number.isInteger(runs) || runs < 1) {
    throw new Error('Usage: incoming-per-level.ts <seed: non-negative int> <runs: positive int> [--base-json <path>]');
  }
  runIncomingPerLevel(seed, runs)
    .then(report => {
      const out = baseIdx >= 0
        ? withBaseRatios(report, JSON.parse(readFileSync(process.argv[baseIdx + 1], 'utf8')) as IncomingPerLevelReport)
        : report;
      console.log(JSON.stringify(out));
    })
    .catch(err => {
      console.error((err as Error).message);
      process.exitCode = 1;
    });
}
