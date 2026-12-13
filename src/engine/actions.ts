import { COLS, ROWS, type Enemy } from '../types';
import { applyGravityAndRefill } from './board';
import { getTargetEnemy, state, wait } from './state';
import { renderBoard } from '../ui/board-view';
import { spawnFloatText, triggerHeroShootAnim } from '../ui/fx';
import { renderEnemies, renderHeroHUD } from '../ui/hud';

export function dealDamageToEnemy(enemy: Enemy | null, amount: number): void {
  if (!enemy || enemy.hp <= 0) return;
  const dmg = Math.max(1, Math.round(amount));
  enemy.hp = Math.max(0, enemy.hp - dmg);
  triggerHeroShootAnim();
  spawnFloatText(`enemy-wrap-${enemy.id}`, `-${dmg}`, 'text-amber-300');
  const wrap = document.getElementById(`enemy-wrap-${enemy.id}`);
  if (wrap) {
    wrap.classList.remove('char-hit');
    void wrap.offsetWidth;
    wrap.classList.add('char-hit');
  }
  if (enemy.hp === 0 && enemy.id === state.targetEnemyId) {
    getTargetEnemy();
  }
  renderEnemies();
}

export function dealDamageToHero(amount: number): void {
  if (state.hero.hp <= 0) return;
  let dmg = Math.max(1, Math.round(amount));
  if (state.hero.shield > 0) {
    const absorbed = Math.min(state.hero.shield, dmg);
    state.hero.shield -= absorbed;
    dmg -= absorbed;
    if (absorbed > 0) spawnFloatText('hero-stage', `🛡️ -${absorbed}`, 'text-sky-300');
  }
  if (dmg > 0) {
    state.hero.hp = Math.max(0, state.hero.hp - dmg);
    spawnFloatText('hero-stage', `-${dmg}`, 'text-rose-400');
    const wrap = document.getElementById('hero-sprite-wrap');
    if (wrap) {
      wrap.classList.remove('char-hit');
      void wrap.offsetWidth;
      wrap.classList.add('char-hit');
    }
  }
  renderHeroHUD();
}

export function healEnemy(enemy: Enemy | null, amount: number): void {
  if (!enemy || enemy.hp <= 0) return;
  enemy.hp = Math.min(enemy.maxHp, enemy.hp + amount);
  spawnFloatText(`enemy-wrap-${enemy.id}`, `+${amount}`, 'text-emerald-300');
  renderEnemies();
}

export async function destroyRandom3x3(): Promise<void> {
  const cr = 1 + Math.floor(Math.random() * (ROWS - 2));
  const cc = 1 + Math.floor(Math.random() * (COLS - 2));
  for (let r = cr - 1; r <= cr + 1; r++) {
    for (let c = cc - 1; c <= cc + 1; c++) {
      const el = document.getElementById(`tile-${r}-${c}`);
      if (el) el.classList.add('tile-matched');
    }
  }
  await wait(240);
  for (let r = cr - 1; r <= cr + 1; r++) {
    for (let c = cc - 1; c <= cc + 1; c++) {
      state.board[r][c] = null;
    }
  }
  const spawned = applyGravityAndRefill();
  renderBoard(spawned);
  await wait(220);
}
