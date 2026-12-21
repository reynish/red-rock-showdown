import type {
  AbilityColor,
  EnemySpriteType,
  HeroAbility,
  PlaytestBuildId,
  PlaytestEncounterKind,
  PlaytestSetup,
} from '../types';
import { createAbility } from './abilities';

export interface PlaytestBuildDef {
  id: PlaytestBuildId;
  name: string;
  colors: string;
  playstyle: string;
  givesUp: string;
  // One example ability per color (null = colour left out), in tray order.
  cards: Record<AbilityColor, string | null>;
}

// The four full-colour-combination builds from #30. Example trios are starting
// points: players can still change cards within a build through normal drafts.
export const PLAYTEST_BUILDS: Record<PlaytestBuildId, PlaytestBuildDef> = {
  gunslinger: {
    id: 'gunslinger',
    name: 'GUNSLINGER',
    colors: '🔴🔵🟣',
    playstyle: 'Aggressive damage and combos',
    givesUp: 'Healing and protection',
    cards: { dynamite: 'chain_reaction', tonic: 'high_noon', cactus: null, star: 'bleed' },
  },
  survivor: {
    id: 'survivor',
    name: 'SURVIVOR',
    colors: '🔴🔵🟢',
    playstyle: 'Reliable damage and sustain',
    givesUp: 'Status effects',
    cards: { dynamite: 'dynamite', tonic: 'snap_shot', cactus: 'heal', star: null },
  },
  tactician: {
    id: 'tactician',
    name: 'TACTICIAN',
    colors: '🔵🟢🟣',
    playstyle: 'Focused attacks and control',
    givesUp: 'Area damage',
    cards: { dynamite: null, tonic: 'deadeye', cactus: 'guard', star: 'weak' },
  },
  demolitionist: {
    id: 'demolitionist',
    name: 'DEMOLITIONIST',
    colors: '🔴🟢🟣',
    playstyle: 'Crowd damage and status effects',
    givesUp: 'Dedicated single-target shots',
    cards: { dynamite: 'dynamite', tonic: null, cactus: 'shield', star: 'strength' },
  },
};

export const PLAYTEST_BUILD_ORDER: PlaytestBuildId[] = ['gunslinger', 'survivor', 'tactician', 'demolitionist'];

export interface PlaytestWaveDef {
  level: number;
  wave: EnemySpriteType[];
  title: string;
}

// Repeatable encounter shapes from #30 at one fixed level, so all four builds
// face identical stats: a single foe, a three-opponent pack, and the boss wave.
export const PLAYTEST_WAVES: Record<PlaytestEncounterKind, PlaytestWaveDef> = {
  short: { level: 15, wave: ['outlaw'], title: 'Short · 1 outlaw' },
  pack: { level: 15, wave: ['hunter', 'rattler', 'outlaw'], title: 'Pack · 3 outlaws' },
  boss: { level: 15, wave: ['boss', 'dynakid', 'rattler'], title: 'Boss · El Diablo + 2' },
};

export function buildPlaytestLoadout(setup: PlaytestSetup): HeroAbility[] {
  const def = PLAYTEST_BUILDS[setup.build];
  const tier = setup.tier;
  return (Object.entries(def.cards) as [AbilityColor, string | null][])
    .filter(([, base]) => base !== null)
    .map(([, base]) => createAbility(`${base}_t${tier}`));
}
