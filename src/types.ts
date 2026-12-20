export const COLS = 8;
export const ROWS = 7;
export const MAX_HERO_POWERS = 4;
export const GAME_LEVEL_CAP = 100;
export const POWER_UNLOCK_INTERVAL = 5;

export const TILE_TYPES = ['skull', 'dynamite', 'gold', 'star', 'tonic', 'cactus'] as const;
export type TileType = (typeof TILE_TYPES)[number];
export type AbilityColor = Exclude<TileType, 'skull'>;
export type AbilityTier = 1 | 2 | 3;
export type TurnSide = 'player' | 'enemy';
export type GamePhase = 'combat' | 'bounty_draft' | 'power_draft' | 'victory' | 'defeat';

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

interface DuelActor {
  abilityMult: number;
  defense: number;
  boostedCards: Map<string, PowerBoost>;
  provisionalHp: number;
}

export interface SkullHit {
  atk: number;
  sizeMult: number;
  comboMult: number;
  damage: number;
}

export interface DirectScaling {
  damage?: number;
  healFraction?: number;
  shield?: number;
  spillDamage?: number;
  allyCharge?: number;
  blastSize?: number;
}

export interface HeroAbility {
  scaling: Readonly<DirectScaling> | null;
  boost: PowerBoost | null;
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
  directName: string | null;
  enemyDesc: string;
  heroEffectNotes: string;
  enemyEffectNotes: string;
  hasDirectEffect: boolean;
  support: PowerSupport | null;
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
  pendingBounties: BountyReward[];
  pendingPowers: HeroAbility[];
}
