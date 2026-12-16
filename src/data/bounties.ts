import { powerIcon } from '../graphics/powers';
import { TILE_SVG } from '../graphics/tiles';
import { state } from '../engine/state';
import type { BountyReward } from '../types';

export const BOUNTY_REWARDS: BountyReward[] = [
  {
    id: 'iron_sights',
    title: 'IRON SIGHTS',
    icon: powerIcon('quickdraw'),
    desc: '+4 ATK permanently and restore 20% HP.',
    apply: () => {
      state.hero.atk += 4;
      state.hero.hp = Math.min(
        state.hero.maxHp,
        state.hero.hp + Math.round(state.hero.maxHp * 0.2),
      );
    },
  },
  {
    id: 'saloon_tonic',
    title: 'SALOON TONIC',
    icon: TILE_SVG.tonic,
    desc: '+30 Max HP and heal 35% of your Max HP.',
    apply: () => {
      state.hero.maxHp += 30;
      state.hero.hp = Math.min(
        state.hero.maxHp,
        state.hero.hp + Math.round(state.hero.maxHp * 0.35),
      );
    },
  },
  {
    id: 'quick_holster',
    title: 'QUICK HOLSTER',
    icon: powerIcon('spur_jab'),
    desc: 'Reduce max gem cost of ALL equipped powers by 1 (min 5).',
    apply: () => {
      state.hero.abilities.forEach((a) => {
        a.max = Math.max(5, a.max - 1);
      });
    },
  },
  {
    id: 'hollow_points',
    title: 'HOLLOW POINTS',
    icon: powerIcon('deadeye'),
    desc: '+25% Ability Damage & Healing permanently.',
    apply: () => {
      state.hero.abilityMult = +(state.hero.abilityMult + 0.25).toFixed(2);
    },
  },
  {
    id: 'bandolier_charge',
    title: 'BANDOLIER CHARGE',
    icon: powerIcon('fan_hammer'),
    desc: '+2 ATK, +15% Ability Power, and restore 25% HP.',
    apply: () => {
      state.hero.atk += 2;
      state.hero.abilityMult = +(state.hero.abilityMult + 0.15).toFixed(2);
      state.hero.hp = Math.min(
        state.hero.maxHp,
        state.hero.hp + Math.round(state.hero.maxHp * 0.25),
      );
    },
  },
];

export function rollBountyChoices(count = 3): BountyReward[] {
  const pool = [...BOUNTY_REWARDS];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, count);
}
