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
        icon: '💥',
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
        icon: '☠️',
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
        icon: '🧨',
        desc: 'Throws dynamite for 25 explosive damage!',
        execute: async (e) => {
          await triggerEnemyCast(e, 'TNT TOSS!');
          SoundFX.boom();
          dealDamageToHero(25);
        },
      },
    ],
  },
  hunter: {
    name: 'BOUNTY HUNTER',
    sprite: 'hunter',
    hp: 118,
    atk: 14,
    abilities: [
      {
        name: 'SNIPE',
        color: 'star',
        max: 9,
        icon: '🎯',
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
        icon: '🧪',
        desc: 'Heals self for 28 HP.',
        execute: async (e) => {
          await triggerEnemyCast(e, 'TONIC SWIG!');
          SoundFX.heal();
          healEnemy(e, 28);
        },
      },
    ],
  },
  brute: {
    name: 'CANYON BRUTE',
    sprite: 'brute',
    hp: 148,
    atk: 15,
    abilities: [
      {
        name: 'HEAVY BLAST',
        color: 'gold',
        max: 10,
        icon: '💢',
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
  boss: {
    name: 'EL DIABLO - BANDIT BOSS',
    sprite: 'boss',
    hp: 320,
    atk: 20,
    isBoss: true,
    abilities: [
      {
        name: 'DUAL VOLLEY',
        color: 'dynamite',
        max: 9,
        icon: '🧨',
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
        icon: '💀',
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
  ['outlaw'],
  ['outlaw', 'rattler'],
  ['rattler', 'dynakid'],
  ['hunter', 'outlaw'],
  ['brute', 'dynakid'],
  ['hunter', 'rattler', 'outlaw'],
  ['brute', 'hunter', 'dynakid'],
  ['brute', 'dynakid', 'rattler'],
  ['brute', 'hunter', 'hunter'],
  ['boss', 'dynakid', 'rattler'],
];

export function makeEnemy(key: EnemySpriteType, level: number): Enemy {
  const id = `enemy-${state.encounter}-${Math.random().toString(36).slice(2, 6)}`;
  const d = ENEMY_DEFS[key];
  const scale = 1 + (level - 1) * 0.08;
  return {
    id,
    name: d.name,
    sprite: d.sprite,
    isBoss: Boolean(d.isBoss),
    lv: level,
    hp: Math.round(d.hp * scale),
    maxHp: Math.round(d.hp * scale),
    atk: Math.round(d.atk * (1 + (level - 1) * 0.05)),
    abilities: d.abilities.map((a) => ({ ...a, current: 0 })),
  };
}
