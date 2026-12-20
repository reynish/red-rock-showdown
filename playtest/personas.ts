import { productivePowerSlots } from '../src/data/abilities';
import { MAX_HERO_POWERS, type AbilityColor, type HeroAbility } from '../src/types';
import type { HeuristicWeights } from './types';

export const personas = [
  'Generalist', 'Synergy Hunter', 'Time Bomb', 'Echo Chamber', 'Survivalist',
] as const;
export type Persona = typeof personas[number];

export const weights: Record<Persona, HeuristicWeights> = {
  Generalist: {},
  'Synergy Hunter': {
    offense_power: 1.1, bounty_affinity: { hollow_points: 1.3 },
  },
  'Time Bomb': {
    extra_turn: 1.25, bounty_affinity: { iron_sights: 1.25 },
  },
  'Echo Chamber': {
    offense_power: 1.15, bounty_affinity: { hollow_points: 1.45 },
  },
  Survivalist: {
    defense: 2, denial: 1.3, bounty_affinity: { saloon_tonic: 1.45, iron_constitution: 1.2 },
  },
};

export function gemBonus(persona: Persona, color: AbilityColor, enemies: number): number {
  switch (persona) {
    case 'Generalist': return 0;
    case 'Synergy Hunter': return ['star', 'tonic', 'dynamite'].includes(color) ? 18 : 0;
    case 'Time Bomb': return color === 'dynamite' ? 26 : color === 'star' ? 18 : 0;
    case 'Echo Chamber': return color === 'dynamite' ? 8 * enemies : color === 'star' ? 18 : 0;
    case 'Survivalist': return color === 'cactus' || color === 'tonic' ? 24 : 0;
  }
}

interface DraftPreferences {
  accept?: (card: HeroAbility) => boolean;
  bonuses?: Record<AbilityColor, number>;
  offense?: number;
  defense?: number;
}

// Score each possible loadout, retaining the tray when no offer improves it.
// Independent heuristic: does not read diagnostic ability scores.
function value(persona: Persona, cards: HeroAbility[], preferences: DraftPreferences) {
  const directColors = new Set(cards.filter(a => a.hasDirectEffect).map(a => a.color));
  const sourceColors = new Set(cards.map(a => a.color));
  const hasSustain = cards.some(a => a.hasDirectEffect && (a.color === 'cactus' || a.color === 'tonic'));
  const preferredColor = persona === 'Time Bomb' ? 'dynamite'
    : persona === 'Echo Chamber' ? 'star'
    : persona === 'Survivalist' ? 'cactus' : undefined;
  let score = sourceColors.size * 10 + (hasSustain ? 18 : 0);
  for (const card of cards) {
    const defensive = card.color === 'cactus' || card.color === 'tonic';
    const weight = defensive ? preferences.defense ?? 1 : preferences.offense ?? 1;
    if (card.hasDirectEffect) {
      const direct = { star: 38, cactus: 34, tonic: 31, dynamite: 33 }[card.color];
      score += (direct + card.tier * 8) * weight;
      score += 12 * Math.log1p(preferences.bonuses?.[card.color] ?? 0);
      if (card.color === preferredColor) score += 24;
    }
    if (card.boost) {
      const isDefensiveBoost = card.boost.stat === 'maxHp' || card.boost.stat === 'defense';
      const boostWeight = isDefensiveBoost ? preferences.defense ?? 1 : preferences.offense ?? 1;
      if (card.boost.stat !== 'abilityMult' || directColors.size) {
        score += (isDefensiveBoost && persona === 'Survivalist' ? 38 : 24) * boostWeight;
      }
    }
    if (card.support) {
      const paired = directColors.has(card.support.target);
      const supportValue = paired ? 22 : 6;
      score += (supportValue + (persona === 'Synergy Hunter' && paired ? 18 : 0))
        * Math.sqrt(card.support.amount);
    }
    score -= 0.55 * card.max;
  }
  return score;
}

export function personaDraft(
  persona: Persona,
  cards: HeroAbility[],
  offers: HeroAbility[],
  preferences: DraftPreferences = {},
) {
  const full = cards.length === MAX_HERO_POWERS;
  let best: { choiceIndex: number; replaceSlotIndex?: number } = { choiceIndex: -1 };
  let highest = full ? value(persona, cards, preferences) : -Infinity;
  offers.forEach((card, choiceIndex) => {
    if (preferences.accept && !preferences.accept(card)) return;
    const slots = productivePowerSlots(cards, card);
    for (const slot of slots) {
      const next = [...cards];
      next[slot] = card;
      const score = value(persona, next, preferences);
      if (score > highest) {
        highest = score;
        best = { choiceIndex, replaceSlotIndex: slot < cards.length ? slot : undefined };
      }
    }
  });
  return best;
}
