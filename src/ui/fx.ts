import type { Enemy } from '../types';
import { wait } from '../engine/state';

export function triggerHeroShootAnim(): void {
  if (typeof document === 'undefined') return;
  const wrap = document.getElementById('hero-sprite-wrap');
  const flash = document.getElementById('hero-muzzle-flash');
  if (wrap) {
    wrap.classList.remove('char-recoil-right');
    void wrap.offsetWidth;
    wrap.classList.add('char-recoil-right');
  }
  if (flash) {
    flash.setAttribute('opacity', '1');
    setTimeout(() => flash.setAttribute('opacity', '0'), 140);
  }
}

export async function triggerHeroCast(abilityId: string, label: string): Promise<void> {
  if (typeof document === 'undefined') return;
  const card = document.getElementById(`ability-card-${abilityId}`);
  if (card) {
    card.classList.remove('card-fire-glow');
    void card.offsetWidth;
    card.classList.add('card-fire-glow');
  }
  showCallout(label, 'text-yellow-300');
  await wait(420);
}

export async function triggerEnemyCast(enemy: Enemy, label: string): Promise<void> {
  if (typeof document === 'undefined') return;
  const wrap = document.getElementById(`enemy-wrap-${enemy.id}`);
  if (wrap) {
    wrap.classList.remove('char-recoil-left');
    void wrap.offsetWidth;
    wrap.classList.add('char-recoil-left');
  }
  showCallout(`${enemy.name.split(' ')[0]}: ${label}`, 'text-rose-400');
  await wait(420);
}

export function showCallout(
  text: string,
  colorClass = 'text-amber-300',
  withRevolvers = false,
): void {
  if (typeof document === 'undefined') return;
  const layer = document.getElementById('callout-layer');
  if (!layer) return;
  const el = document.createElement('div');
  el.className = 'callout-pop flex flex-col items-center justify-center text-center';
  el.innerHTML = `
    ${withRevolvers ? `<div class="text-4xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.85)] -mb-1">🔫✨🔫</div>` : ''}
    <div class="font-western text-2xl sm:text-3xl tracking-wider ${colorClass} comic-stroke px-3">${text}</div>
  `;
  layer.innerHTML = '';
  layer.appendChild(el);
  setTimeout(() => {
    if (layer.contains(el)) el.remove();
  }, 1150);
}

export function spawnFloatText(containerId: string, text: string, colorClass: string): void {
  if (typeof document === 'undefined') return;
  const host = document.getElementById(containerId);
  if (!host) return;
  const el = document.createElement('div');
  el.className = `float-dmg ${colorClass}`;
  el.textContent = text;
  host.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}
