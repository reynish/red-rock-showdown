import { createAbility, legalPowerSlots } from '../src/data/abilities';
import { choosePower, startEncounter } from '../src/engine/combat';
import { state } from '../src/engine/state';
import { GAME_LEVEL_CAP, type GamePhase, type HeroAbility } from '../src/types';
import { HeadlessPlaytestSession } from './headless';
import type { HeuristicWeights } from './types';

function getPhase(): GamePhase {
  return state.phase;
}

export type DiagnosticPolicy = 'lethal-first' | 'survival-first';

export const POLICY_WEIGHTS: Record<DiagnosticPolicy, HeuristicWeights> = {
  'lethal-first': { damage: 1.35, offense_power: 1.4, defense: 0.65, extra_turn: 0.9 },
  'survival-first': { damage: 0.85, offense_power: 0.8, defense: 1.6, extra_turn: 1.2, denial: 1.3 },
};

export interface PairedComparisonOptions {
  bossLevel?: number;
  pairs?: number;
  seed?: number;
  maxTurns?: number;
  policy?: DiagnosticPolicy;
  heroHpFraction?: number;
  baseLoadout?: string[];
  abilityMult?: number;
  atk?: number;
}

export interface PairedComparisonResult {
  bossLevel: number;
  waveSize: number;
  policy: DiagnosticPolicy;
  cardA: string;
  cardB: string;
  pairs: number;
  clearsA: number;
  clearsB: number;
  meanDiffPp: number;
  aOnly: number;
  bOnly: number;
  bothClear: number;
  bothFail: number;
  truncationsA: number;
  truncationsB: number;
  ci95LowPp: number;
  ci95HighPp: number;
}

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

async function runBossArm(
  bossLevel: number,
  pickId: string,
  baseLoadout: string[],
  policy: DiagnosticPolicy,
  seed: number,
  maxTurns: number,
  hpFraction: number,
  atk: number,
  abilityMult: number,
): Promise<{ cleared: boolean; truncated: boolean }> {
  const originalRandom = Math.random;
  Math.random = seededRandom(seed);
  try {
    const session = new HeadlessPlaytestSession({ maxLevel: GAME_LEVEL_CAP, moveOrdering: 'board' });
    session.setHeuristicWeights(POLICY_WEIGHTS[policy]);
    session.reset({ maxLevel: GAME_LEVEL_CAP });
    startEncounter(bossLevel - 1);
    state.hero.lv = bossLevel - 1;
    state.hero.atk = atk;
    state.hero.abilityMult = abilityMult;
    state.hero.abilities = baseLoadout.map(createAbility);
    state.hero.hp = Math.max(1, Math.round(state.hero.maxHp * hpFraction));
    state.enemies.forEach(enemy => { enemy.hp = 0; });
    state.targetEnemyId = null;
    state.phase = 'power_draft';
    state.isBusy = true;
    const picked = createAbility(pickId);
    const slots = legalPowerSlots(state.hero.abilities, picked.color);
    state.pendingPowers = [picked];
    choosePower(0, slots[0]);
    state.hero.hp = Math.max(1, Math.round(state.hero.maxHp * hpFraction));

    let turns = 0;
    while (getPhase() === 'combat' && state.encounter === bossLevel && turns < maxTurns) {
      if (session.getLegalMoves().length === 0) break;
      const beforeSwaps = session.getTelemetry().totalPlayerSwaps;
      await session.stepAuto(1, 'heuristic', 'any', 'never');
      if (session.getTelemetry().totalPlayerSwaps === beforeSwaps) break;
      turns++;
    }
    const phase = getPhase();
    const cleared = phase !== 'combat' && phase !== 'defeat' && state.hero.hp > 0;
    return { cleared, truncated: !cleared && phase === 'combat' && turns >= maxTurns };
  } finally {
    Math.random = originalRandom;
  }
}

// Compare two legal same-tier picks from an identical pre-boss draft state.
// Each pair shares its RNG seed; play policy never reads diagnostic ability scores.
export async function comparePairedBossPicks(
  cardA: HeroAbility | string,
  cardB: HeroAbility | string,
  options: PairedComparisonOptions = {},
): Promise<PairedComparisonResult> {
  const bossLevel = options.bossLevel ?? 5;
  const pairs = Math.max(1, Math.floor(options.pairs ?? 100));
  const seed = (options.seed ?? 12345) >>> 0;
  const maxTurns = Math.max(10, Math.floor(options.maxTurns ?? 80));
  const policy = options.policy ?? 'lethal-first';
  const hpFraction = options.heroHpFraction ?? 0.85;
  const baseLoadout = options.baseLoadout ?? ['firecracker'];
  const atk = options.atk ?? 18;
  const abilityMult = options.abilityMult ?? 1;
  const idA = typeof cardA === 'string' ? cardA : cardA.id;
  const idB = typeof cardB === 'string' ? cardB : cardB.id;

  let clearsA = 0;
  let clearsB = 0;
  let aOnly = 0;
  let bOnly = 0;
  let bothClear = 0;
  let bothFail = 0;
  let truncationsA = 0;
  let truncationsB = 0;
  let sumDiff = 0;
  let sumSqDiff = 0;

  for (let i = 0; i < pairs; i++) {
    const pairSeed = (seed + i * 7919) >>> 0;
    const a = await runBossArm(bossLevel, idA, baseLoadout, policy, pairSeed, maxTurns, hpFraction, atk, abilityMult);
    const b = await runBossArm(bossLevel, idB, baseLoadout, policy, pairSeed, maxTurns, hpFraction, atk, abilityMult);
    const da = a.cleared ? 1 : 0;
    const db = b.cleared ? 1 : 0;
    clearsA += da;
    clearsB += db;
    if (da && db) bothClear++;
    else if (da) aOnly++;
    else if (db) bOnly++;
    else bothFail++;
    if (a.truncated) truncationsA++;
    if (b.truncated) truncationsB++;
    const d = da - db;
    sumDiff += d;
    sumSqDiff += d * d;
  }

  const mean = sumDiff / pairs;
  const variance = pairs > 1 ? Math.max(0, (sumSqDiff - pairs * mean * mean) / (pairs - 1)) : 0;
  const halfWidth = 1.96 * Math.sqrt(variance / pairs) * 100;
  const waveSize = (() => {
    const original = Math.random;
    Math.random = seededRandom(seed);
    try {
      startEncounter(bossLevel);
      return state.enemies.length;
    } finally {
      Math.random = original;
    }
  })();

  return {
    bossLevel,
    waveSize,
    policy,
    cardA: idA,
    cardB: idB,
    pairs,
    clearsA,
    clearsB,
    meanDiffPp: +(mean * 100).toFixed(2),
    aOnly,
    bOnly,
    bothClear,
    bothFail,
    truncationsA,
    truncationsB,
    ci95LowPp: +(mean * 100 - halfWidth).toFixed(2),
    ci95HighPp: +(mean * 100 + halfWidth).toFixed(2),
  };
}
