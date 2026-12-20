import type { Hero } from '../types';

// Hero stats already include match boosts. Keep effective totals separate from
// run totals and the additive boosts recorded when cards first fire.
export function summarizeHero(hero: Readonly<Hero>) {
  const match = { atk: 0, maxHp: 0, defense: 0, abilityMult: 0, provisionalHp: hero.provisionalHp };
  for (const { stat, amount } of hero.boostedCards.values()) match[stat] += amount;

  return {
    hp: hero.hp,
    maxHp: hero.maxHp,
    hpPercent: Math.max(0, Math.min(100, (hero.hp / hero.maxHp) * 100)),
    atk: hero.atk,
    shield: hero.shield,
    defense: hero.defense,
    abilityMult: hero.abilityMult,
    run: {
      atk: hero.atk - match.atk,
      maxHp: hero.maxHp - match.maxHp,
      abilityMult: Number((hero.abilityMult - match.abilityMult).toFixed(10)),
      bountyHealPct: hero.bountyHealPct,
    },
    stageSupport: { ...hero.powerBonuses },
    match,
  };
}
