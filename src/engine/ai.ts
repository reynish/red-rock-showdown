import type { CandidateMove, TileType } from '../types';
import { state } from './state';

export function pickBestEnemyMove(moves: CandidateMove[]): CandidateMove {
  const cards = state.enemies.filter(enemy => enemy.hp > 0)
    .flatMap(enemy => enemy.abilities.map(card => ({ enemy, card })));
  const directColors = new Set(cards.filter(({ card }) => card.hasDirectEffect)
    .map(({ card }) => card.color));

  let best = moves[0];
  let bestScore = -Infinity;
  for (const move of moves) {
    const counts: Partial<Record<TileType, number>> = {};
    for (const { type } of move.res.matchedList) counts[type] = (counts[type] ?? 0) + 1;
    let score = move.res.hasExtraTurn ? 100 : 0;
    score += move.res.matchedList.length * 2 + (counts.skull ?? 0) * 18;

    // One match feeds every living ally of that color, including duplicate cards.
    for (const { enemy, card } of cards) {
      const gain = counts[card.color] ?? 0;
      if (!gain) continue;
      const helpsAlly = card.support && directColors.has(card.support.target);
      const freshBoost = card.boost && !enemy.boostedCards.has(card.id);
      if (!card.hasDirectEffect && !helpsAlly && !freshBoost) continue;
      score += gain * (card.hasDirectEffect ? 9 : 4);
      if (card.current + gain < card.max) continue;
      if (helpsAlly) score += 8;
      if (freshBoost) score += card.boost?.stat === 'maxHp' && enemy.hp < enemy.maxHp / 2 ? 45 : 25;
      if (!card.hasDirectEffect) continue;
      if (card.color === 'star') score += 70;
      else if (card.color === 'cactus') score += enemy.hp < enemy.maxHp * 0.7 ? 40 : 12;
      else score += 30 * enemy.abilityMult * (1 + state.enemyPowerBonuses[card.color]);
    }
    score += Math.random() * 2;
    if (score > bestScore) {
      bestScore = score;
      best = move;
    }
  }
  return best;
}
