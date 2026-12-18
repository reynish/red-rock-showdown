import { COLS, ROWS, type Enemy, type Hero } from '../types';
import { applyGravityAndRefill } from './board';
import { getTargetEnemy, state, wait } from './state';
import { renderBoard } from '../ui/board-view';
import { showHit, triggerHeroShootAnim } from '../ui/fx';
import { renderEnemies, renderHeroHUD } from '../ui/hud';

function takeHit(actor: Hero | Enemy, amount: number) {
  const hit = Math.max(1, Math.round(amount * (1 - actor.defense)));
  const absorbed = Math.min(actor.shield, hit);
  const dmg = hit - absorbed;
  actor.shield -= absorbed;
  actor.provisionalHp = Math.max(0, actor.provisionalHp - dmg);
  actor.hp = Math.max(0, actor.hp - dmg);
  return { dmg, absorbed };
}

export function dealDamageToEnemy(enemy: Enemy | null, amount: number): void {
  if (!enemy || enemy.hp <= 0) return;
  const { dmg, absorbed } = takeHit(enemy, amount);
  triggerHeroShootAnim();
  if (enemy.hp === 0 && enemy.id === state.targetEnemyId) {
    getTargetEnemy();
  }
  renderEnemies();
  showHit(`enemy-wrap-${enemy.id}`, dmg, absorbed);
}

export function dealDamageToHero(amount: number): void {
  if (state.hero.hp <= 0) return;
  const { dmg, absorbed } = takeHit(state.hero, amount);
  showHit('hero-sprite-wrap', dmg, absorbed);
  renderHeroHUD();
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
