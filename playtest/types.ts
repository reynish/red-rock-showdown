import type { AbilityColor, AbilityTier, GamePhase, HeroAbility, StatusEffects } from '../src/types';
import type { RealizedSummary } from './ability-score';

export type BaselinePolicyName = 'heuristic' | 'random';
export type TierPreference = 'any' | 'tier1' | 'tier2' | 'tier3';

/**
 * Optional scoring weights for the shared `heuristic` policy bot (see `pickPolicy*` in headless.ts).
 * All fields default to `1.0` (neutral). Playtest agent personas (GUNSLINGER/BULWARK/DEPUTY) pass
 * these via the `weights <json>` REPL command so a single bot implementation serves every playstyle.
 */
export interface HeuristicWeights {
  /** Multiplies skull damage + skull tile scoring (DPS >1, Tank <1). */
  damage?: number;
  /** Multiplies damage / extra-turn power fire scoring (DPS >1). */
  offense_power?: number;
  /** Multiplies heal / shield power fire scoring (Tank >1). */
  defense?: number;
  /** Multiplies the +EXTRA TURN move bonus (Tank >1). */
  extra_turn?: number;
  /** Multiplies outlaw ability color denial scoring (Tank >1). */
  denial?: number;
  /** Multiplies damage/extra-turn power draft scoring (DPS >1). */
  power_dmg?: number;
  /** Multiplies heal/shield power draft scoring (Tank >1). */
  power_def?: number;
  /** Per-bounty-id score multipliers in bounty drafts. */
  bounty_affinity?: Record<string, number>;
}

export interface LegalMoveSummary {
  index: number;
  r1: number;
  c1: number;
  r2: number;
  c2: number;
  matchedCount: number;
  hasExtraTurn: boolean;
  countsByType: Record<string, number>;
  estimatedSkullDamage: number;
  label: string;
}

export interface DraftOptionSummary {
  index: number;
  id: string;
  title: string;
  tier?: AbilityTier;
  color?: AbilityColor;
  maxGems?: number;
  desc: string;
}

type PowerSnapshot = Pick<HeroAbility,
  'id' | 'name' | 'tier' | 'color' | 'current' | 'max' | 'hasDirectEffect' | 'support' | 'boost'> & { boostActive: boolean };

export interface StateSnapshot {
  level: number;
  maxLevel: number | null;
  stage: number;
  phase: GamePhase;
  turnNumber: number;
  gold: number;
  goldEarnedThisEncounter: number;
  powerDraftRerolls: number;
  rerollPrice: number;
  hero: {
    lv: number;
    hp: number;
    maxHp: number;
    shield: number;
    atk: number;
    defense: number;
    provisionalHp: number;
    bountyHealPct: number;
    abilityMult: number;
    status: StatusEffects;
    powerBonuses: Record<AbilityColor, number>;
    powers: (PowerSnapshot & { slot: number })[];
  };
  enemyPowerBonuses: Record<AbilityColor, number>;
  targetEnemyIndex: number | null;
  enemies: {
    index: number;
    name: string;
    hp: number;
    maxHp: number;
    shield: number;
    atk: number;
    defense: number;
    provisionalHp: number;
    abilityMult: number;
    status: StatusEffects;
    isTarget: boolean;
    abilities: PowerSnapshot[];
  }[];
  boardRows: string[];
}

export interface TurnActionResult {
  ok: boolean;
  error?: string;
  actionSummary: string;
  events: string[];
  phase: GamePhase;
  encounter: number;
  turnNumber: number;
  observation: string;
}

export interface RunTelemetry {
  outcome: 'in_progress' | 'victory' | 'defeat';
  maxLevel: number | null;
  levelReached: number;
  stageReached: number;
  totalPlayerSwaps: number;
  extraTurnsEarned: number;
  enemyExtraTurnsEarned: number;
  totalDamageDealt: number;
  totalDamageTaken: number;
  totalDamageBlockedByHero: number;
  totalDamageBlockedByEnemies: number;
  equippedPowers: {
    id: string;
    name: string;
    tier: AbilityTier;
    color: AbilityColor;
    max: number;
  }[];
  powersDrafted: string[];
  bountiesPicked: string[];
  hpByLevelStart: Record<number, number>;
  turnsPerLevel: Record<number, number>;
  goldWallet: number;
  goldEarned: number;
  goldCapped: number;
  rerolls: number;
  goldSpentOnRerolls: number;
  realized: RealizedSummary;
}

export interface BatchSimReport {
  runs: number;
  maxLevel: number | null;
  policy: BaselinePolicyName;
  tierPreference: TierPreference;
  wins: number;
  capClears: number;
  capClearRate: number | null;
  turnLimitTruncations: number;
  seed: number | null;
  maxTurnsPerLevel: number;
  medianLevelReached: number;
  maxLevelReached: number;
  finalLevelHistogram: Record<number, {
    wins: number;
    deaths: number;
    capClears: number;
    turnLimitTruncations: number;
  }>;
  winRate: number | null;
  avgLevelReached: number;
  avgTurnsPerRun: number;
  deathsByLevel: Record<number, number>;
  survivalRateByLevel: Record<number, number | null>;
  powerPickCounts: Record<string, number>;
  powerWinCounts: Record<string, number>;
  totalGoldEarned: number;
  totalGoldCapped: number;
  totalRerolls: number;
  totalGoldSpentOnRerolls: number;
  draftsReached: number;
  runOutcomes: { outcome: 'win' | 'death' | 'capClear' | 'turnLimit'; finalLevel: number }[];
  runsAffordingFirstReroll: number;
  avgUsefulPer10Swaps: number;
  summaryText: string;
}
