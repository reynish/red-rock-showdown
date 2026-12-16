import { MAX_HERO_POWERS, type AbilityColor, type HeroAbility } from '../src/types';
import { availableSynergies, type Synergy } from '../src/engine/synergies';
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
    case 'Time Bomb': return color === 'star' ? 26 : color === 'dynamite' ? 20 : 0;
    case 'Echo Chamber': return color === 'tonic' ? 12 * enemies : color === 'star' ? 18 : 0;
    case 'Survivalist': return color === 'cactus' ? 24 : 0;
  }
}

export function pickSynergy(persona: Persona, options: Synergy[]): Synergy {
  const preferred = persona === 'Survivalist' ? 'Mirage' : persona;
  return options.find(s => s.name === preferred) ?? options[Math.floor(Math.random() * options.length)];
}

// Rank the resulting loadout, including the option to keep a full tray.
function value(persona: Persona, cards: HeroAbility[]) {
  const colors = new Set(cards.map(a => a.color));
  const links = availableSynergies(cards);
  const target = persona === 'Time Bomb' ? 'dynamite' : 'tonic';
  let score = cards.reduce((sum, a) => sum + a.tier * 4 - a.max * 0.3, 0) + colors.size * 4;
  if (colors.has('star')) score += 30;
  if (colors.has('cactus')) score += persona === 'Survivalist' ? 200 : 8;
  if (persona === 'Synergy Hunter') {
    if (colors.has('tonic') || colors.has('dynamite')) score += 18;
    if (links.length) score += 200;
  } else if (persona === 'Time Bomb' || persona === 'Echo Chamber') {
    if (colors.has(target)) score += 24;
    if (links.some(s => s.name === persona)) score += 200;
    else if (links.length) score += 15;
  }
  return score;
}

export function personaDraft(persona: Persona, cards: HeroAbility[], offers: HeroAbility[]) {
  const full = cards.length === MAX_HERO_POWERS;
  let best: { choiceIndex: number; replaceSlotIndex?: number } = { choiceIndex: -1 };
  let highest = full ? value(persona, cards) : -Infinity;
  offers.forEach((card, choiceIndex) => {
    const slots = full ? cards.map((_, i) => i) : [cards.length];
    for (const slot of slots) {
      const next = [...cards];
      next[slot] = card;
      const score = value(persona, next);
      if (score > highest) {
        highest = score;
        best = { choiceIndex, replaceSlotIndex: full ? slot : undefined };
      }
    }
  });
  return best;
}
