import type { AbilityColor, AbilityTier, GamePhase } from '../src/types';

export type BaselinePolicyName = 'heuristic' | 'random';
export type TierPreference = 'any' | 'tier1' | 'tier2' | 'tier3';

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
  levelReached: number;
  stageReached: number;
  totalPlayerSwaps: number;
  extraTurnsEarned: number;
  totalDamageDealt: number;
  totalDamageTaken: number;
  equippedPowers: { id: string; name: string; tier: AbilityTier; color: AbilityColor; max: number }[];
  bountiesPicked: string[];
  hpByLevelStart: Record<number, number>;
  turnsPerLevel: Record<number, number>;
}

export interface BatchSimReport {
  runs: number;
  policy: BaselinePolicyName;
  tierPreference: TierPreference;
  wins: number;
  winRate: number;
  avgLevelReached: number;
  avgTurnsPerRun: number;
  deathsByLevel: Record<number, number>;
  survivalRateByLevel: Record<number, number>;
  powerPickCounts: Record<string, number>;
  powerWinCounts: Record<string, number>;
  summaryText: string;
}
