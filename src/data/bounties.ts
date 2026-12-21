import { draw } from '../engine/random';
import { powerIcon } from '../graphics/powers';
import { TILE_SVG } from '../graphics/tiles';
import { state } from '../engine/state';
import type { BountyReward } from '../types';

export const BOUNTY_REWARDS: BountyReward[] = [
  {
    id: 'iron_sights',
    title: 'IRON SIGHTS',
    icon: powerIcon('snap_shot_t2'),
    desc: '+4 ATK',
    apply: () => {
      state.hero.atk += 4;
    },
  },
  {
    id: 'iron_constitution',
    title: 'IRON CONSTITUTION',
    icon: powerIcon('heal_t2'),
    desc: '+30 max HP',
    apply: () => {
      state.hero.maxHp += 30;
    },
  },
  {
    id: 'saloon_tonic',
    title: 'SALOON TONIC',
    icon: TILE_SVG.tonic,
    desc: '+5 percentage points of bounty healing, starting now',
    apply: () => {
      state.hero.bountyHealPct = Math.min(100, state.hero.bountyHealPct + 5);
    },
  },
  {
    id: 'hollow_points',
    title: 'HOLLOW POINTS',
    icon: powerIcon('deadeye_t2'),
    desc: '+0.25× power multiplier for damage, healing, shields and Purple effects',
    apply: () => {
      state.hero.abilityMult = +(state.hero.abilityMult + 0.25).toFixed(2);
    },
  },
];

export function rollBountyChoices(count = 3): BountyReward[] {
  const pool = BOUNTY_REWARDS.filter(
    ({ id }) => id !== 'saloon_tonic' || state.hero.bountyHealPct < 100,
  );
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(draw('bounty') * (i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, count);
}
