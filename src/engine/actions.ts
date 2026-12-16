import { COLS, ROWS, type Enemy } from '../types';
import { applyGravityAndRefill } from './board';
import { getTargetEnemy, state, wait } from './state';
import { renderBoard } from '../ui/board-view';
import { showHit, spawnFloatText, triggerHeroShootAnim } from '../ui/fx';
import { renderEnemies, renderHeroHUD } from '../ui/hud';

export function dealDamageToEnemy(enemy: Enemy | null, amount: number): void {
  if (!enemy || enemy.hp <= 0) return;
  const dmg = Math.max(1, Math.round(amount));
  enemy.hp = Math.max(0, enemy.hp - dmg);
  triggerHeroShootAnim();
  if (enemy.hp === 0 && enemy.id === state.targetEnemyId) {
    getTargetEnemy();
  }
  renderEnemies();
  showHit(`enemy-wrap-${enemy.id}`, dmg);
}

export function dealDamageToHero(amount: number): void {
  if (state.hero.hp <= 0) return;
  let dmg = Math.max(1, Math.round(amount));
  const absorbed = Math.min(state.hero.shield, dmg);
  state.hero.shield -= absorbed;
  dmg -= absorbed;
  state.hero.hp = Math.max(0, state.hero.hp - dmg);
  showHit('hero-sprite-wrap', dmg, absorbed);
  renderHeroHUD();
}

export function healEnemy(enemy: Enemy | null, amount: number): void {
  if (!enemy || enemy.hp <= 0) return;
  enemy.hp = Math.min(enemy.maxHp, enemy.hp + amount);
  spawnFloatText(`enemy-wrap-${enemy.id}`, `+${amount}`, 'text-emerald-300');
  renderEnemies();
}

export async function destroyRandomArea(size: 2 | 3): Promise<void> {
  const r0 = Math.floor(Math.random() * (ROWS - size + 1));
  const c0 = Math.floor(Math.random() * (COLS - size + 1));
  if (typeof document !== 'undefined') {
    for (let r = r0; r < r0 + size; r++) {
      for (let c = c0; c < c0 + size; c++) {
        const el = document.getElementById(`tile-${r}-${c}`);
        if (el) el.classList.add('tile-matched');
      }
    }
  }
  await wait(240);
  for (let r = r0; r < r0 + size; r++) {
    for (let c = c0; c < c0 + size; c++) {
      state.board[r][c] = null;
    }
  }
  const spawned = applyGravityAndRefill();
  renderBoard(spawned);
  await wait(220);
}

export async function destroyRandom3x3(): Promise<void> {
  return destroyRandomArea(3);
}
