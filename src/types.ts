export const COLS = 8;
export const ROWS = 7;
export const MAX_HERO_POWERS = 3;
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
  execute: () => Promise<void>;
}

export interface Hero {
  lv: number;
  hp: number;
  maxHp: number;
  atk: number;
  shield: number;
  bountyHealPct: number;
  abilityMult: number;
  abilities: HeroAbility[];
}

export interface EnemyAbility {
  name: string;
  color: AbilityColor;
  current: number;
  max: number;
  icon: string;
  desc: string;
  execute: (enemy: Enemy) => Promise<void>;
}

export interface Enemy {
  id: string;
  name: string;
  sprite: EnemySpriteType;
  isBoss: boolean;
  lv: number;
  hp: number;
  maxHp: number;
  atk: number;
  abilities: EnemyAbility[];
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
  pendingBounties: BountyReward[];
  pendingPowers: HeroAbility[];
}
