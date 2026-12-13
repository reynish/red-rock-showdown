import type { AbilityColor, CandidateMove } from '../types';
import { state } from './state';

export function pickBestEnemyMove(moves: CandidateMove[]): CandidateMove {
  const neededColors = new Set<AbilityColor>();
  state.enemies
    .filter((e) => e.hp > 0)
    .forEach((e) => {
      e.abilities.forEach((a) => neededColors.add(a.color));
    });

  let best = moves[0];
  let bestScore = -1;

  for (const m of moves) {
    let score = 0;
    if (m.res.hasExtraTurn) score += 100;
    for (const cell of m.res.matchedList) {
      if (cell.type === 'skull') score += 20;
      else if (neededColors.has(cell.type)) score += 13;
      else score += 2;
    }
    score += Math.random() * 2;
    if (score > bestScore) {
      bestScore = score;
      best = m;
    }
  }

  return best;
}
