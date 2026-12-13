import { state } from '../engine/state';
import type { BountyReward } from '../types';

export const BOUNTY_REWARDS: BountyReward[] = [
  {
    title: 'IRON SIGHTS',
    icon: '🔫',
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
    title: 'SALOON TONIC',
    icon: '🧪',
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
    title: 'QUICK HOLSTER',
    icon: '⚡',
    desc: 'Reduce max energy cost of ALL abilities by 1 (min 6).',
    apply: () => {
      state.hero.abilities.forEach((a) => {
        a.max = Math.max(6, a.max - 1);
      });
    },
  },
  {
    title: 'HOLLOW POINTS',
    icon: '💥',
    desc: '+25% Ability Damage & Healing permanently.',
    apply: () => {
      state.hero.abilityMult = +(state.hero.abilityMult + 0.25).toFixed(2);
    },
  },
];
