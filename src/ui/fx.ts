import type { Enemy, SkullHit } from '../types';
import { state, wait } from '../engine/state';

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

// Keep consecutive powers visible independently of combo and extra-turn callouts.
function announceCast(side: 'hero' | 'enemy', caster: string, label: string): void {
  const frame = document.getElementById('callout-layer')?.parentElement;
  if (!frame) return;
  let rail = frame.querySelector('.cast-notices');
  if (!rail) {
    rail = document.createElement('div');
    rail.className = 'cast-notices';
    rail.setAttribute('role', 'log');
    frame.append(rail);
  }
  const notice = document.createElement('div');
  notice.className = `cast-ticket cast-${side}`;
  const who = document.createElement('span');
  who.textContent = caster;
  const power = document.createElement('strong');
  power.textContent = label;
  notice.append(who, power);
  if (rail.childElementCount >= 2) rail.firstElementChild?.remove();
  rail.append(notice);
  setTimeout(() => notice.remove(), state.speedMult === 2 ? 900 : 1250);
}

export async function triggerHeroCast(abilityId: string, label: string): Promise<void> {
  if (typeof document === 'undefined') return;
  const card = document.getElementById(`ability-card-${abilityId}`);
  if (card) {
    card.classList.remove('card-fire-glow');
    void card.offsetWidth;
    card.classList.add('card-fire-glow');
  }
  announceCast('hero', document.getElementById('hero-name')?.textContent || 'The Stranger', label);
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
  announceCast('enemy', enemy.name, label);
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

// Enemy buttons are rebuilt on every HUD refresh. Keep impacts on the stable column.
export function showHit(targetId: string, damage: number, absorbed = 0, skull?: SkullHit): void {
  if (typeof document === 'undefined') return;
  const target = document.getElementById(targetId);
  const column = target?.closest('.combatant');
  if (!target || !column) return;
  const hero = targetId === 'hero-sprite-wrap';
  const rect = target.getBoundingClientRect();
  const bounds = column.getBoundingClientRect();
  const hit = document.createElement('div');
  hit.className = 'hit-burst';
  hit.dataset.target = targetId;
  column.querySelector(`.hit-burst[data-target="${CSS.escape(targetId)}"]`)?.remove();
  hit.setAttribute('aria-hidden', 'true');
  const centerX = rect.left - bounds.left + rect.width / 2;
  hit.style.left = `${centerX}px`;
  hit.style.top = `${rect.bottom - bounds.top - Math.min(rect.height, rect.width * 1.8) * 0.55}px`;
  hit.style.setProperty('--impact', damage === 0 ? '#83edff' : hero ? '#ff7352' : '#ffd152');
  hit.style.setProperty('--duration', `${360 / state.speedMult}ms`);
  const number = document.createElement('strong');
  number.textContent = damage ? `−${damage}` : '';
  if (absorbed) {
    const block = document.createElement('small');
    block.textContent = `🛡 −${absorbed}`;
    number.append(block);
  }
  hit.append(number);
  if (skull && (skull.sizeMult !== 1 || skull.comboMult !== 1)) {
    const detail = document.createElement('span');
    detail.className = 'skull-factors';
    detail.textContent = [
      `${hero ? 'Avg ATK' : 'ATK'} ${Number(skull.atk.toFixed(2))}`,
      skull.sizeMult !== 1 && `Skulls ×${skull.sizeMult}`,
      skull.comboMult !== 1 && `Combo ×${skull.comboMult.toFixed(1)}`,
    ].filter(Boolean).join(' · ');
    // Center the caption on the column even for the outermost of three targets.
    detail.style.left = `${bounds.width / 2 - centerX}px`;
    detail.style.width = `${bounds.width}px`;
    hit.append(detail);
  }
  column.append(hit);
  target.classList.remove('char-hit');
  void target.offsetWidth;
  target.classList.add('char-hit');
  target.style.setProperty('--hit-time', `${340 / state.speedMult}ms`);
  setTimeout(() => hit.remove(), 850);
}
