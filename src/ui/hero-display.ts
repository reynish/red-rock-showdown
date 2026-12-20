import type { Hero } from '../types';

export function summarizeHero(hero: Readonly<Hero>) {
  return {
    hp: hero.hp,
    maxHp: hero.maxHp,
    hpPercent: Math.max(0, Math.min(100, (hero.hp / hero.maxHp) * 100)),
    atk: hero.atk,
    shield: hero.shield,
    abilityMult: hero.abilityMult,
    bountyHealPct: hero.bountyHealPct,
  };
}
