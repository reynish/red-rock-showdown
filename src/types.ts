export const COLS = 8;
export const ROWS = 7;
export const MAX_HERO_POWERS = 3;
export const GAME_LEVEL_CAP = 100;
export const POWER_UNLOCK_INTERVAL = 5;

export const TILE_TYPES = ['skull', 'dynamite', 'gold', 'star', 'tonic', 'cactus'] as const;
export type TileType = (typeof TILE_TYPES)[number];
export type AbilityColor = Exclude<TileType, 'skull' | 'gold'>;
export type AbilityTier = 1 | 2 | 3;
export type TurnSide = 'player' | 'enemy';
export type GamePhase = 'combat' | 'bounty_draft' | 'power_draft' | 'victory' | 'defeat';

// Opt-in experimental playtest (#30): one fixed build at equal tier, stats and
// seed. Never persisted; progress stays out of saves, records and analytics.
export type PlaytestBuildId = 'gunslinger' | 'survivor' | 'tactician' | 'demolitionist';
export type PlaytestEncounterKind = 'short' | 'pack' | 'boss';

export interface PlaytestSetup {
  build: PlaytestBuildId;
  tier: AbilityTier;
  kind: PlaytestEncounterKind;
  seed: number;
}

export const ABILITY_COLORS: readonly AbilityColor[] = ['dynamite', 'tonic', 'cactus', 'star'];

export const GOLD_PER_ENCOUNTER_CAP = 25;
export const POWER_REROLL_PRICES = [30, 50, 70, 90] as const;

export function powerRerollPrice(rerollsUsed: number): number {
  const index = Math.max(0, Math.min(POWER_REROLL_PRICES.length - 1, Math.floor(rerollsUsed)));
  return POWER_REROLL_PRICES[index];
}

export type EnemySpriteType =
  | 'drifter'
  | 'rustler'
  | 'brawler'
  | 'outlaw'
  | 'rattler'
  | 'dynakid'
  | 'hunter'
  | 'brute'
  | 'boss';

export interface StatusEffects {
  // Fractional bonus damage on the caster's next attack (e.g. 0.30 = +30%).
  strength: number;
  strengthSource: string | null;
  // Fraction of the original hit repeated on the same target (e.g. 0.5). 0 = none.
  doubleAttack: number;
  doubleAttackSource: string | null;
  // Fractional bonus damage per hit received (e.g. 0.15 = +15%).
  bleedFraction: number;
  bleedAttacks: number;
  bleedSource: string | null;
  // Fractional reduction of the target's outgoing damage (e.g. 0.2 = −20%).
  weakFraction: number;
  weakTurns: number;
  weakSource: string | null;
  // Fractional reduction per incoming hit (e.g. 0.35), lasting guardHits hits.
  guard: number;
  guardHits: number;
  guardSource: string | null;
  // Fractional max-HP healing per turn (e.g. 0.03), lasting regenTurns turns.
  regenFraction: number;
  regenTurns: number;
  regenSource: string | null;
  shieldSource: string | null;
}

interface DuelActor {
  abilityMult: number;
  status: StatusEffects;
}

export interface SkullHit {
  atk: number;
  sizeMult: number;
  comboMult: number;
  damage: number;
}

export interface DirectScaling {
  blastSize?: 2 | 3 | 4;
  // Fractions of the caster's ATK dealt per captured tile (Red Dynamite).
  blastSkullFraction?: number;
  blastOtherFraction?: number;
  // Skull Explosion: guaranteed base fraction plus per detonated skull, capped.
  skullExplosionBaseFraction?: number;
  skullExplosionPerSkullFraction?: number;
  skullExplosionMaxSkulls?: number;
  // Chain Reaction: independent hits, each this fraction of ATK, random living targets.
  chainHits?: number;
  chainHitFraction?: number;
  // Single-target direct damage as a fraction of ATK (Blue).
  hitFraction?: number;
  bypassShield?: boolean;
  // High Noon: bonus multiplier while the target is below this HP fraction.
  finisherBonusFraction?: number;
  finisherBelowFraction?: number;
  // Green support, as fractions of max HP.
  healFraction?: number;
  regenFraction?: number;
  regenTurns?: number;
  shieldFraction?: number;
  // Guard: fraction reduction on each of the next guardHits incoming hits.
  guard?: number;
  guardHits?: number;
  // Purple statuses, as fractions.
  strength?: number;
  doubleAttack?: number;
  bleedFraction?: number;
  bleedAttacks?: number;
  weakFraction?: number;
  weakTurns?: number;
}

export interface HeroAbility {
  id: string;
  name: string;
  color: AbilityColor;
  tier: AbilityTier;
  current: number;
  max: number;
  bgClass: string;
  barClass: string;
  icon: string;
  desc: string;
  enemyDesc: string;
  scaling: Readonly<DirectScaling>;
  execute: (options?: { caster?: Enemy }) => Promise<void>;
}

export interface Hero extends DuelActor {
  lv: number;
  hp: number;
  maxHp: number;
  atk: number;
  shield: number;
  bountyHealPct: number;
  abilities: HeroAbility[];
}

export interface Enemy extends DuelActor {
  id: string;
  name: string;
  sprite: EnemySpriteType;
  isBoss: boolean;
  lv: number;
  hp: number;
  maxHp: number;
  atk: number;
  shield: number;
  abilities: HeroAbility[];
}

export interface BountyReward {
  id: string;
  title: string;
  icon: string;
  desc: string;
  apply: () => void;
}

export interface BoardCoord {
  r: number;
  c: number;
}

export interface MatchedCell extends BoardCoord {
  type: TileType;
}

export interface MatchResult {
  matchedList: MatchedCell[];
  hasExtraTurn: boolean;
}

export interface CandidateMove {
  r1: number;
  c1: number;
  r2: number;
  c2: number;
  res: MatchResult;
}

export interface DragStartState extends BoardCoord {
  pointerId: number;
  x: number;
  y: number;
  threshold: number;
}

export interface GameState {
  encounter: number;
  bestEncounter: number;
  stage: number;
  maxLevelCap: number | null;
  phase: GamePhase;
  turn: TurnSide;
  ap: number;
  pendingExtraTurn: boolean;
  isBusy: boolean;
  instantMode: boolean;
  speedMult: 1 | 2;
  board: (TileType | null)[][];
  selected: BoardCoord | null;
  dragStart: DragStartState | null;
  hero: Hero;
  enemies: Enemy[];
  targetEnemyId: string | null;
  gold: number;
  goldEarnedThisEncounter: number;
  powerDraftRerolls: number;
  pendingBounties: BountyReward[];
  pendingPowers: HeroAbility[];
  playtest: PlaytestSetup | null;
}

export type DamageOrigin = 'skull' | 'power' | 'blast' | 'double';

export interface DamageEffectEvent {
  type: 'damage';
  side: TurnSide;
  casterId: string;
  targetId: string;
  origin: DamageOrigin;
  cardId: string | null;
  raw: number;
  hpLost: number;
  baselineHpLost: number;
  prevented: number;
  bonusDamage: number;
  overkill: number;
  absorbed: number;
  lethal: boolean;
  combo?: number;
  contributions: {
    trigger: 'strength' | 'bleed' | 'weak' | 'guard' | 'shield';
    cardId: string;
    amount: number;
  }[];
  bonusSources: string[];
  preventedSources: string[];
}

export type CombatEffectEvent =
  | DamageEffectEvent
  | {
      type: 'ready' | 'cast';
      side: TurnSide;
      casterId: string;
      cardId: string;
      color: AbilityColor;
      tier: AbilityTier;
      cost: number;
      overflowWasted: number;
      encounter: number;
    }
  | {
      type: 'heal';
      side: TurnSide;
      casterId: string;
      cardId: string;
      amount: number;
      restored: number;
      wasted: number;
    }
  | {
      type: 'shield';
      side: TurnSide;
      casterId: string;
      cardId: string;
      granted: number;
    }
  | {
      type: 'shieldExpired';
      side: TurnSide;
      casterId: string;
      cardId: string | null;
      amount: number;
    }
  | {
      type: 'blast';
      side: TurnSide;
      casterId: string;
      cardId: string;
      size: 2 | 3 | 4;
      focus: 'skull';
      captured: number;
      capped: number;
      capturedByType: Partial<Record<TileType, number>>;
      goldGained: number;
    }
  | {
      type: 'gold';
      side: TurnSide;
      tilesCleared: number;
      goldGained: number;
      capped: number;
    }
  | {
      type: 'status';
      side: TurnSide;
      casterId: string;
      targetId: string;
      cardId: string;
      status: 'strength' | 'doubleAttack' | 'bleed' | 'weak' | 'guard' | 'regen';
      amount: number;
      duration: number;
    }
  | {
      type: 'statusExpired';
      side: TurnSide;
      casterId: string;
      cardId: string | null;
      status: 'strength' | 'doubleAttack' | 'bleed' | 'weak' | 'guard' | 'regen';
    }
  | {
      type: 'detonate';
      side: TurnSide;
      casterId: string;
      cardId: string;
      skulls: number;
      capped: boolean;
    }
  | {
      type: 'reroll';
      encounter: number;
      price: number;
      rerollIndex: number;
      previousIds: string[];
      offerIds: string[];
    };
