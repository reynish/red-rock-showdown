import { powerIcon } from '../graphics/powers';
import { TILE_SVG } from '../graphics/tiles';
import { SoundFX } from '../audio/sound-fx';
import { dealDamageToHero, healEnemy } from '../engine/actions';
import { state } from '../engine/state';
import type { Enemy, EnemyAbility, EnemySpriteType } from '../types';
import { triggerEnemyCast } from '../ui/fx';
import { renderAbilityTray } from '../ui/hud';

interface EnemyDef {
  name: string;
  sprite: EnemySpriteType;
  hp: number;
  atk: number;
  isBoss?: boolean;
  abilities: Omit<EnemyAbility, 'current'>[];
}

const ENEMY_DEFS: Record<EnemySpriteType, EnemyDef> = {
  // Stage 1 (Levels 1–5): No special powers
  drifter: {
    name: 'DUST DRIFTER',
    sprite: 'drifter',
    hp: 68,
    atk: 10,
    abilities: [],
  },
  rustler: {
    name: 'CATTLE RUSTLER',
    sprite: 'rustler',
    hp: 82,
    atk: 11,
    abilities: [],
  },
  brawler: {
    name: 'SALOON BRAWLER',
    sprite: 'brawler',
    hp: 112,
    atk: 13,
    abilities: [],
  },

  // Stage 2 (Levels 6–10): 1 special power
  outlaw: {
    name: 'DUST OUTLAW',
    sprite: 'outlaw',
    hp: 85,
    atk: 12,
    abilities: [
      {
        name: 'SIX-SHOOTER',
        color: 'dynamite',
        max: 9,
        icon: powerIcon('quickdraw'),
        desc: 'Fires a wild shot for 20 damage.',
        execute: async (e) => {
          await triggerEnemyCast(e, 'SIX-SHOOTER!');
          SoundFX.gunshot();
          dealDamageToHero(20);
        },
      },
    ],
  },
  rattler: {
    name: 'RATTLER BANDIT',
    sprite: 'rattler',
    hp: 92,
    atk: 11,
    abilities: [
      {
        name: 'VENOM SHOT',
        color: 'cactus',
        max: 8,
        icon: TILE_SVG.skull,
        desc: 'Deals 18 venom damage to The Stranger.',
        execute: async (e) => {
          await triggerEnemyCast(e, 'VENOM SHOT!');
          SoundFX.gunshot();
          dealDamageToHero(18);
        },
      },
    ],
  },
  dynakid: {
    name: 'DYNAMITE KID',
    sprite: 'dynakid',
    hp: 96,
    atk: 13,
    abilities: [
      {
        name: 'TNT TOSS',
        color: 'dynamite',
        max: 8,
        icon: powerIcon('dynamite_toss'),
        desc: 'Throws dynamite for 25 explosive damage!',
        execute: async (e) => {
          await triggerEnemyCast(e, 'TNT TOSS!');
          SoundFX.boom();
          dealDamageToHero(25);
        },
      },
    ],
  },
  brute: {
    name: 'CANYON BRUTE',
    sprite: 'brute',
    hp: 138,
    atk: 14,
    abilities: [
      {
        name: 'HEAVY BLAST',
        color: 'gold',
        max: 10,
        icon: powerIcon('sawed_off'),
        desc: 'Blasts for 28 damage & steals 2 energy.',
        execute: async (e) => {
          await triggerEnemyCast(e, 'HEAVY BLAST!');
          SoundFX.boom();
          dealDamageToHero(28);
          state.hero.abilities.forEach((a) => {
            a.current = Math.max(0, a.current - 2);
          });
          renderAbilityTray();
        },
      },
    ],
  },

  // Stage 3 (Levels 11–15): Multi-power elites & Boss
  hunter: {
    name: 'BOUNTY HUNTER',
    sprite: 'hunter',
    hp: 114,
    atk: 14,
    abilities: [
      {
        name: 'SNIPE',
        color: 'star',
        max: 9,
        icon: powerIcon('deadeye'),
        desc: 'Precise rifle shot for 26 damage.',
        execute: async (e) => {
          await triggerEnemyCast(e, 'SNIPE!');
          SoundFX.gunshot();
          dealDamageToHero(26);
        },
      },
      {
        name: 'TONIC SWIG',
        color: 'tonic',
        max: 9,
        icon: TILE_SVG.tonic,
        desc: 'Heals self for 28 HP.',
        execute: async (e) => {
          await triggerEnemyCast(e, 'TONIC SWIG!');
          SoundFX.heal();
          healEnemy(e, 28);
        },
      },
    ],
  },
  boss: {
    name: 'EL DIABLO - BANDIT BOSS',
    sprite: 'boss',
    hp: 265,
    atk: 18,
    isBoss: true,
    abilities: [
      {
        name: 'DUAL VOLLEY',
        color: 'dynamite',
        max: 9,
        icon: powerIcon('fan_hammer'),
        desc: 'Fires both revolvers for 34 damage!',
        execute: async (e) => {
          await triggerEnemyCast(e, 'DUAL VOLLEY!');
          SoundFX.boom();
          dealDamageToHero(34);
        },
      },
      {
        name: 'DIABLO CURSE',
        color: 'cactus',
        max: 10,
        icon: TILE_SVG.skull,
        desc: 'Deals 22 damage & heals El Diablo for 32 HP.',
        execute: async (e) => {
          await triggerEnemyCast(e, 'DIABLO CURSE!');
          SoundFX.gunshot();
          dealDamageToHero(22);
          healEnemy(e, 32);
        },
      },
    ],
  },
};

export const ENCOUNTERS: EnemySpriteType[][] = [
  // Stage 1 (Levels 1–5): Basic outlaws without special powers
  ['drifter'],
  ['rustler'],
  ['drifter', 'drifter'],
  ['rustler', 'drifter'],
  ['brawler', 'rustler'],

  // Stage 2 (Levels 6–10): Outlaws introduce 1 special power
  ['outlaw', 'drifter'],
  ['rattler', 'outlaw'],
  ['dynakid', 'outlaw'],
  ['dynakid', 'rattler'],
  ['brute', 'rattler'],

  // Stage 3 (Levels 11–15): Multi-power elites & Boss showdown
  ['hunter', 'outlaw'],
  ['brute', 'dynakid'],
  ['hunter', 'rattler', 'outlaw'],
  ['brute', 'hunter', 'dynakid'],
  ['boss', 'dynakid', 'rattler'],
];

const ENDLESS_ELITE_SQUADS: EnemySpriteType[][] = [
  ['hunter', 'brute', 'rattler'],
  ['brute', 'dynakid', 'dynakid'],
  ['hunter', 'hunter', 'outlaw'],
  ['brute', 'brute', 'hunter'],
];

const ENDLESS_BOSS_WAVES: EnemySpriteType[][] = [
  ['boss', 'brute', 'hunter'],
  ['boss', 'hunter', 'dynakid'],
];

export function getEncounterWave(level: number): EnemySpriteType[] {
  const lv = Math.max(1, Math.floor(level));
  if (lv <= ENCOUNTERS.length) {
    return [...ENCOUNTERS[lv - 1]];
  }
  if (lv % 5 === 0) {
    const stage = Math.floor(lv / 5);
    return [...ENDLESS_BOSS_WAVES[stage % ENDLESS_BOSS_WAVES.length]];
  }
  return [...ENDLESS_ELITE_SQUADS[(lv - 16) % ENDLESS_ELITE_SQUADS.length]];
}

export function makeEnemy(key: EnemySpriteType, level: number): Enemy {
  const id = `enemy-${level}-${Math.random().toString(36).slice(2, 6)}`;
  const d = ENEMY_DEFS[key];
  const hpScale = 1 + (level - 1) * 0.065 + Math.max(0, level - 15) * 0.035;
  const atkScale = 1 + (level - 1) * 0.045 + Math.max(0, level - 15) * 0.025;
  const scaledHp = Math.round(d.hp * hpScale);
  const maxReduction = level > 15 ? Math.min(2, Math.floor((level - 11) / 5)) : 0;
  return {
    id,
    name: d.name,
    sprite: d.sprite,
    isBoss: Boolean(d.isBoss),
    lv: level,
    hp: scaledHp,
    maxHp: scaledHp,
    atk: Math.round(d.atk * atkScale),
    abilities: d.abilities.map((a) => ({
      ...a,
      max: Math.max(6, a.max - maxReduction),
      current: 0,
    })),
  };
}
