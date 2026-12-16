import { SoundFX } from '../audio/sound-fx';
import type { BoardMatch } from '../engine/board';
import { state } from '../engine/state';
import { ROWS, type TileType } from '../types';

const colors: Record<TileType, string> = {
  skull: '#ff703e', dynamite: '#ff5252', gold: '#ffc12f',
  star: '#71caff', tonic: '#de93ff', cactus: '#88ef73',
};

export function playMatch({ runs, matchedList }: BoardMatch, combo: number): number {
  const longest = Math.max(...runs.map(run => run.cells.length));
  const tier = Math.min(2, longest - 3);
  const duration = 300 + tier * 50;
  if (typeof document === 'undefined' || state.instantMode) return duration;
  setTimeout(() => SoundFX.match(combo, tier, runs.length > 1), duration * 0.45 / state.speedMult);
  const grid = document.getElementById('board-grid');
  if (!grid) return duration;
  grid.style.setProperty('--match-time', `${duration / state.speedMult}ms`);
  const boost = Math.min(3, combo - 1 + Number(runs.length > 1));
  grid.style.setProperty('--boost', String(boost));

  // Absolute grid items share the track geometry of the tiles, even during resize.
  for (const { cells, type } of runs) {
    const [r, c] = cells[0].split(',').map(Number);
    const vertical = cells[1].split(',')[1] === String(c);
    const line = document.createElement('div');
    line.className = 'match-line';
    if (cells.length >= 4) line.classList.add(vertical ? 'streak-y' : 'streak-x');
    if (cells.length >= 5) line.classList.add('double-streak');
    line.style.gridRow = `${r + 1} / span ${vertical ? cells.length : 1}`;
    line.style.gridColumn = `${c + 1} / span ${vertical ? 1 : cells.length}`;
    line.style.setProperty('--tint', colors[type]);
    line.style.setProperty('--rank', String(Math.min(2, cells.length - 3)));
    grid.append(line);
  }

  // A crossing tile bursts once, even when two lines pass through it.
  let attack = false;
  let rowSum = 0;
  for (const { r, c, type } of matchedList) {
    rowSum += r;
    if (type === 'skull') attack = true;
    const tile = document.getElementById(`tile-${r}-${c}`);
    if (!tile) continue;
    tile.classList.remove('tile-swap', 'tile-spawn');
    tile.classList.add('match-pop');
    tile.style.setProperty('--tint', colors[type]);
    if (type === 'skull') tile.classList.add('match-hit');
  }

  const labels = [
    attack && 'Attack!',
    longest >= 4 && `Match ${longest}`,
    runs.length > 1 && `${runs.length} lines`,
    combo > 1 && `Cascade ×${combo}`,
  ].filter(Boolean);
  if (labels.length) {
    const banner = document.createElement('div');
    banner.className = 'match-banner font-western';
    banner.textContent = labels.join(' • ');
    const useBottom = document.querySelector('.cast-ticket') || rowSum / matchedList.length < (ROWS - 1) / 2;
    banner.style[useBottom ? 'bottom' : 'top'] = '6%';
    banner.style.setProperty('--accent', attack ? '#ff9263' : '#ffdb74');
    const lifetime = (duration + 205) / state.speedMult;
    banner.style.setProperty('--lifetime', `${lifetime}ms`);
    grid.parentElement?.append(banner);
    setTimeout(() => banner.remove(), lifetime);
  }
  return duration;
}
