import { draw } from './random';
import type { CandidateMove, TileType } from '../types';
import { state } from './state';

export function pickBestEnemyMove(moves: CandidateMove[]): CandidateMove {
  const living = state.enemies.filter(enemy => enemy.hp > 0);
  const cards = living.flatMap(enemy => enemy.abilities.map(card => ({ enemy, card })));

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
      score += gain * 9;
      if (card.current + gain < card.max) continue;
      if (card.color === 'star') {
        score += 55;
      } else if (card.color === 'cactus') {
        score += card.scaling.shieldFraction || card.scaling.guard
          ? (enemy.shield ? 18 : 35)
          : (enemy.hp < enemy.maxHp * 0.7 ? 45 : 8);
      } else if (card.color === 'tonic') {
        score += 35 * enemy.abilityMult;
      } else {
        score += 22 * enemy.abilityMult;
      }
    }
    score += draw('enemy') * 2;
    if (score > bestScore) {
      bestScore = score;
      best = move;
    }
  }
  return best;
}
