import {
  COLS,
  ROWS,
  TILE_TYPES,
  type CandidateMove,
  type MatchResult,
  type MatchedCell,
  type TileType,
} from '../types';
import { state } from './state';

export function randomTile(): TileType {
  return TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)];
}

export function swapCells(
  board: (TileType | null)[][],
  r1: number,
  c1: number,
  r2: number,
  c2: number,
): void {
  const tmp = board[r1][c1];
  board[r1][c1] = board[r2][c2];
  board[r2][c2] = tmp;
}

export interface BoardMatch extends MatchResult {
  runs: { type: TileType; cells: string[] }[];
}

export function findMatches(board: (TileType | null)[][] = state.board): BoardMatch {
  const matchedMap = new Map<string, MatchedCell>();
  let hasExtraTurn = false;
  const runs: BoardMatch["runs"] = [];

  // Horizontal runs
  for (let r = 0; r < ROWS; r++) {
    let c = 0;
    while (c < COLS) {
      const t = board[r][c];
      if (!t) {
        c++;
        continue;
      }
      let len = 1;
      while (c + len < COLS && board[r][c + len] === t) len++;
      if (len >= 3) {
        if (len >= 4) hasExtraTurn = true;
        const cells: string[] = [];
        for (let k = 0; k < len; k++) {
          const key = `${r},${c + k}`;
          matchedMap.set(key, { r, c: c + k, type: t });
          cells.push(key);
        }
        runs.push({ type: t, cells });
      }
      c += len;
    }
  }

  // Vertical runs
  for (let c = 0; c < COLS; c++) {
    let r = 0;
    while (r < ROWS) {
      const t = board[r][c];
      if (!t) {
        r++;
        continue;
      }
      let len = 1;
      while (r + len < ROWS && board[r + len][c] === t) len++;
      if (len >= 3) {
        if (len >= 4) hasExtraTurn = true;
        const cells: string[] = [];
        for (let k = 0; k < len; k++) {
          const key = `${r + k},${c}`;
          matchedMap.set(key, { r: r + k, c, type: t });
          cells.push(key);
        }
        runs.push({ type: t, cells });
      }
      r += len;
    }
  }

  // L / T-shape intersection -> Extra Turn
  for (let i = 0; i < runs.length; i++) {
    for (let j = i + 1; j < runs.length; j++) {
      if (runs[i].type === runs[j].type) {
        const setI = new Set(runs[i].cells);
        if (runs[j].cells.some((k) => setI.has(k))) hasExtraTurn = true;
      }
    }
  }

  return { matchedList: Array.from(matchedMap.values()), hasExtraTurn, runs };
}

export function findAllValidMoves(): CandidateMove[] {
  const moves: CandidateMove[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c + 1 < COLS && state.board[r][c] !== state.board[r][c + 1]) {
        swapCells(state.board, r, c, r, c + 1);
        const res = findMatches(state.board);
        swapCells(state.board, r, c, r, c + 1);
        if (res.matchedList.length > 0) moves.push({ r1: r, c1: c, r2: r, c2: c + 1, res });
      }
      if (r + 1 < ROWS && state.board[r][c] !== state.board[r + 1][c]) {
        swapCells(state.board, r, c, r + 1, c);
        const res = findMatches(state.board);
        swapCells(state.board, r, c, r + 1, c);
        if (res.matchedList.length > 0) moves.push({ r1: r, c1: c, r2: r + 1, c2: c, res });
      }
    }
  }
  return moves;
}

export function initBoard(): void {
  state.board = [];
  for (let r = 0; r < ROWS; r++) {
    const row: TileType[] = [];
    for (let c = 0; c < COLS; c++) {
      let t: TileType;
      let tries = 0;
      do {
        t = randomTile();
        tries++;
      } while (
        tries < 20 &&
        ((c >= 2 && row[c - 1] === t && row[c - 2] === t) ||
          (r >= 2 && state.board[r - 1][c] === t && state.board[r - 2][c] === t))
      );
      row.push(t);
    }
    state.board.push(row);
  }
  if (findAllValidMoves().length === 0) initBoard();
}

export function applyGravityAndRefill(): Map<string, number> {
  // Destination to fall distance, including new tiles entering above row zero.
  const spawned = new Map<string, number>();
  for (let c = 0; c < COLS; c++) {
    let writeR = ROWS - 1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (state.board[r][c] !== null) {
        state.board[writeR][c] = state.board[r][c];
        if (writeR !== r) {
          state.board[r][c] = null;
          spawned.set(`${writeR},${c}`, writeR - r);
        }
        writeR--;
      }
    }
    for (let r = writeR; r >= 0; r--) {
      state.board[r][c] = randomTile();
      spawned.set(`${r},${c}`, writeR + 1);
    }
  }
  return spawned;
}
