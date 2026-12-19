import { COLS, ROWS, type Enemy, type Hero } from '../types';
import { applyGravityAndRefill } from './board';
import { currentResolutionEpoch, getTargetEnemy, state, wait } from './state';
import { renderBoard } from '../ui/board-view';
import { showHit, triggerHeroShootAnim } from '../ui/fx';
import { renderAbilityTray, renderEnemies, renderHeroHUD } from '../ui/hud';

export function calculateSkullDamage(atk: number, skulls: number, combo = 1): number {
  if (skulls < 3) return 0;
  const sizeMult = skulls === 4 ? 1.45 : skulls >= 5 ? 1.9 : 1;
  const comboMult = 1 + (combo - 1) * 0.2;
  return atk * sizeMult * comboMult;
}

export function calculateHitDamage(
  amount: number,
  defense = 0,
  outgoingBoost: number | null = null,
  incomingBoost: number | null = null,
): number {
  const outgoingMult = outgoingBoost === null ? 1 : 1 + outgoingBoost;
  const incomingMult = incomingBoost === null ? 1 : 1 - incomingBoost;
  return Math.max(1, Math.round(amount * outgoingMult * (1 - defense) * incomingMult));
}

function takeHit(target: Hero | Enemy, amount: number, source?: Hero | Enemy) {
  const outgoing = source && source.hp > 0 ? source.pendingHitBoosts.attack : null;
  const incoming = target.pendingHitBoosts.defense;
  const hit = calculateHitDamage(amount, target.defense, outgoing?.amount ?? null, incoming?.amount ?? null);
  if (source && outgoing) source.pendingHitBoosts.attack = null;
  if (incoming) target.pendingHitBoosts.defense = null;
  const absorbed = Math.min(target.shield, hit);
  const dmg = hit - absorbed;
  target.shield -= absorbed;
  target.provisionalHp = Math.max(0, target.provisionalHp - dmg);
  target.hp = Math.max(0, target.hp - dmg);
  return { dmg, absorbed };
}

export function dealDamageToEnemy(enemy: Enemy | null, amount: number, source?: Hero | Enemy): void {
  if (!enemy || enemy.hp <= 0 || amount <= 0) return;
  const { dmg, absorbed } = takeHit(enemy, amount, source);
  triggerHeroShootAnim();
  if (enemy.hp === 0 && enemy.id === state.targetEnemyId) {
    getTargetEnemy();
  }
  renderEnemies();
  if (source === state.hero) {
    renderHeroHUD();
    renderAbilityTray();
  }
  showHit(`enemy-wrap-${enemy.id}`, dmg, absorbed);
}

export function dealDamageToHero(amount: number, source?: Hero | Enemy): void {
  if (state.hero.hp <= 0 || amount <= 0) return;
  const { dmg, absorbed } = takeHit(state.hero, amount, source);
  showHit('hero-sprite-wrap', dmg, absorbed);
  renderHeroHUD();
  renderAbilityTray();
  if (source) renderEnemies();
}

export async function destroyRandomArea(size: 2 | 3, epoch = currentResolutionEpoch()): Promise<void> {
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
  if (epoch !== currentResolutionEpoch()) return;
  for (let r = r0; r < r0 + size; r++) {
    for (let c = c0; c < c0 + size; c++) {
      state.board[r][c] = null;
    }
  }
  const spawned = applyGravityAndRefill();
  renderBoard(spawned);
  await wait(220);
}

export async function destroyRandom3x3(epoch = currentResolutionEpoch()): Promise<void> {
  return destroyRandomArea(3, epoch);
}
