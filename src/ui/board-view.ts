import { SoundFX } from '../audio/sound-fx';
import { state } from '../engine/state';
import { TILE_SVG } from '../graphics/tiles';
import { COLS, ROWS } from '../types';

type SwapHandler = (r1: number, c1: number, r2: number, c2: number) => void;

let onSwapRequest: SwapHandler | null = null;

export function renderBoard(spawnedSet: Set<string> | null = null): void {
  if (typeof document === 'undefined') return;
  const grid = document.getElementById('board-grid');
  if (!grid) return;
  grid.innerHTML = '';

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const type = state.board[r][c];
      const isSel = state.selected && state.selected.r === r && state.selected.c === c;
      const isSpawn = spawnedSet !== null && spawnedSet.has(`${r},${c}`);

      const cell = document.createElement('div');
      cell.id = `tile-${r}-${c}`;
      cell.className = `tile-cell ${isSel ? 'tile-selected' : ''} ${isSpawn ? 'tile-spawn' : ''}`;
      cell.innerHTML = type ? TILE_SVG[type] : '';

      cell.addEventListener('click', () => onTileClick(r, c));
      cell.addEventListener('pointerdown', (e) => {
        if (state.isBusy || state.turn !== 'player') return;
        state.dragStart = { r, c, x: e.clientX, y: e.clientY };
      });

      grid.appendChild(cell);
    }
  }
}

function onTileClick(r: number, c: number): void {
  if (state.isBusy || state.turn !== 'player') return;
  if (!state.selected) {
    state.selected = { r, c };
    SoundFX.select();
    renderBoard();
    return;
  }

  const { r: sr, c: sc } = state.selected;
  if (sr === r && sc === c) {
    state.selected = null;
    renderBoard();
    return;
  }

  if (Math.abs(sr - r) + Math.abs(sc - c) === 1) {
    onSwapRequest?.(sr, sc, r, c);
  } else {
    state.selected = { r, c };
    SoundFX.select();
    renderBoard();
  }
}

export function initBoardInput(swapHandler: SwapHandler): void {
  onSwapRequest = swapHandler;
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  window.addEventListener('pointerup', (e) => {
    if (!state.dragStart || state.isBusy || state.turn !== 'player') {
      state.dragStart = null;
      return;
    }
    const { r, c, x, y } = state.dragStart;
    state.dragStart = null;
    const dx = e.clientX - x;
    const dy = e.clientY - y;
    if (Math.abs(dx) < 22 && Math.abs(dy) < 22) return;

    let nr = r;
    let nc = c;
    if (Math.abs(dx) > Math.abs(dy)) nc += dx > 0 ? 1 : -1;
    else nr += dy > 0 ? 1 : -1;

    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
      onSwapRequest?.(r, c, nr, nc);
    }
  });
}
