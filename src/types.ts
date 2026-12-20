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
export type BlastFocus = 'random' | 'skull' | 'gold' | 'cactus';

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

export interface PowerSupport {
  target: AbilityColor;
  amount: number;
}

export interface PowerBoost {
  stat: 'atk' | 'defense' | 'abilityMult' | 'maxHp';
  amount: number;
}

export interface StatusEffects {
  strength: number;
  strengthSource: string | null;
  repeat: boolean;
  repeatSource: string | null;
  bleedDamage: number;
  bleedAttacks: number;
  bleedSource: string | null;
  weakAmount: number;
  weakTurns: number;
  weakSource: string | null;
  guard: number;
  guardSource: string | null;
  shieldSource: string | null;
}

interface DuelActor {
  abilityMult: number;
  defense: number;
  boostedCards: Map<string, PowerBoost>;
  provisionalHp: number;
  status: StatusEffects;
}

export interface SkullHit {
  atk: number;
  sizeMult: number;
  comboMult: number;
  damage: number;
}

export interface DirectScaling {
  damagePerGem?: number;
  blastSize?: 2 | 3 | 4;
  blastFocus?: BlastFocus;
  healFraction?: number;
  shield?: number;
  guard?: number;
  strength?: number;
  repeat?: boolean;
  bleedDamage?: number;
  bleedAttacks?: number;
  weakAmount?: number;
  weakTurns?: number;
}

export interface HeroAbility {
  id: string;
  baseId: string;
  name: string;
  color: AbilityColor;
  tier: AbilityTier;
  current: number;
  max: number;
  bgClass: string;
  barClass: string;
  icon: string;
  desc: string;
  directName: string | null;
  enemyDesc: string;
  heroEffectNotes: string;
  enemyEffectNotes: string;
  hasDirectEffect: boolean;
  scaling: Readonly<DirectScaling> | null;
  support: PowerSupport | null;
  boost: PowerBoost | null;
  execute: (options?: { supportAlreadyApplied?: boolean; caster?: Enemy }) => Promise<void>;
}

export interface Hero extends DuelActor {
  lv: number;
  hp: number;
  maxHp: number;
  atk: number;
  shield: number;
  bountyHealPct: number;
  powerBonuses: Record<AbilityColor, number>;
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

export interface PendingLoadoutMigration {
  backupRaw: string;
  cards: HeroAbility[];
  resumePhase: GamePhase;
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
  enemyPowerBonuses: Record<AbilityColor, number>;
  targetEnemyId: string | null;
  gold: number;
  goldEarnedThisEncounter: number;
  powerDraftRerolls: number;
  pendingMigration: PendingLoadoutMigration | null;
  pendingBounties: BountyReward[];
  pendingPowers: HeroAbility[];
}

export type DamageOrigin = 'skull' | 'power' | 'blast' | 'repeat';

export interface DamageEffectEvent {
  type: 'damage';
  side: TurnSide;
  casterId: string;
  targetId: string;
  origin: DamageOrigin;
  cardId: string | null;
  baseId: string | null;
  raw: number;
  hpLost: number;
  baselineHpLost: number;
  prevented: number;
  bonusDamage: number;
  overkill: number;
  absorbed: number;
  lethal: boolean;
  combo?: number;
  bonusSources: string[];
  preventedSources: string[];
}

export type CombatEffectEvent =
  | DamageEffectEvent
  | {
      type: 'cast';
      side: TurnSide;
      casterId: string;
      cardId: string;
      baseId: string;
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
      baseId: string;
      amount: number;
      restored: number;
      wasted: number;
    }
  | {
      type: 'shield';
      side: TurnSide;
      casterId: string;
      cardId: string;
      baseId: string;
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
      baseId: string;
      size: 2 | 3 | 4;
      focus: BlastFocus;
      captured: number;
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
      baseId: string;
      status: 'strength' | 'repeat' | 'bleed' | 'weak' | 'guard';
      amount: number;
      duration: number;
    }
  | {
      type: 'statusExpired';
      side: TurnSide;
      casterId: string;
      cardId: string | null;
      status: 'strength' | 'repeat' | 'bleed' | 'weak' | 'guard';
    }
  | {
      type: 'reroll';
      encounter: number;
      price: number;
      rerollIndex: number;
      previousIds: string[];
      offerIds: string[];
    };
