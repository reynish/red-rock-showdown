import { GAME_LEVEL_CAP } from '../types';
import { readSave, writeSave } from './storage';

const SCORES_KEY = 'deadeye_high_scores';

interface HighScore {
  level: number;
  date: string;
}

function validScore(entry: unknown): entry is HighScore {
  if (!entry || typeof entry !== 'object') return false;
  const { level, date } = entry as Partial<HighScore>;
  return typeof level === 'number' && Number.isInteger(level) && level >= 1 && level <= GAME_LEVEL_CAP
    && typeof date === 'string' && Number.isFinite(Date.parse(date));
}

function topTen(scores: HighScore[]): HighScore[] {
  return scores.sort((a, b) => b.level - a.level || Date.parse(b.date) - Date.parse(a.date)).slice(0, 10);
}

export function loadHighScores(): HighScore[] {
  try {
    const saved: unknown = JSON.parse(readSave(SCORES_KEY) ?? '[]');
    return Array.isArray(saved) ? topTen(saved.filter(validScore)) : [];
  } catch {
    return [];
  }
}

export function recordHighScore(level: number): void {
  if (typeof window === 'undefined') return;
  const latest = { level, date: new Date().toISOString() };
  writeSave(SCORES_KEY, JSON.stringify(topTen([latest, ...loadHighScores()])));
}
