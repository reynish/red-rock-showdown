import { SoundFX } from '../audio/sound-fx';
import { state } from '../engine/state';
import { TILE_SVG } from '../graphics/tiles';
import { COLS, ROWS } from '../types';

type SwapHandler = (r1: number, c1: number, r2: number, c2: number) => void;

let onSwapRequest: SwapHandler | null = null;
let suppressDragClick = false;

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

      cell.addEventListener('click', (e) => {
        if (e.detail > 0 && suppressDragClick) return;
        onTileClick(r, c);
      });
      cell.addEventListener('pointerdown', (e) => {
        if (!e.isPrimary || e.button !== 0 || state.isBusy || state.turn !== 'player') return;
        suppressDragClick = false;
        state.dragStart = {
          r, c, pointerId: e.pointerId, x: e.clientX, y: e.clientY,
          threshold: Math.max(12, cell.offsetWidth * 0.35),
        };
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
    if (state.dragStart?.pointerId !== e.pointerId) return;
    const { r, c, x, y, threshold } = state.dragStart;
    state.dragStart = null;
    if (state.isBusy || state.turn !== 'player') return;
    const dx = e.clientX - x;
    const dy = e.clientY - y;
    if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;
    suppressDragClick = true;

    let nr = r;
    let nc = c;
    if (Math.abs(dx) > Math.abs(dy)) nc += dx > 0 ? 1 : -1;
    else nr += dy > 0 ? 1 : -1;

    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
      onSwapRequest?.(r, c, nr, nc);
    }
  });

  window.addEventListener('pointercancel', (e) => {
    if (state.dragStart?.pointerId === e.pointerId) state.dragStart = null;
  });
  window.addEventListener('resize', () => { state.dragStart = null; });
  window.addEventListener('blur', () => { state.dragStart = null; });
}
