import { SoundFX } from '../audio/sound-fx';
import { getTargetEnemy, state } from '../engine/state';
import { getEnemySVG } from '../graphics/enemy-sprites';
import { MAX_HERO_POWERS, POWER_UNLOCK_INTERVAL, type AbilityTier } from '../types';

const TIER_ROMAN: Record<AbilityTier, string> = {
  1: 'TIER I',
  2: 'TIER II',
  3: 'TIER III',
};

const TIER_BADGE_CLASS: Record<AbilityTier, string> = {
  1: 'bg-amber-950/90 text-amber-200 border-amber-400/60',
  2: 'bg-sky-950/90 text-sky-200 border-sky-300/75',
  3: 'bg-purple-950/95 text-yellow-200 border-amber-300/90',
};

let openPowerCard: HTMLButtonElement | null = null;

function closePowerDescription(): void {
  if (!openPowerCard) return;
  openPowerCard.setAttribute('aria-expanded', 'false');
  openPowerCard = null;
  const description = document.getElementById('power-description');
  if (description) description.hidden = true;
}

export function initPowerDescriptions(): void {
  if (typeof document === 'undefined') return;
  const description = document.getElementById('power-description');
  if (!description) return;

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || description.contains(event.target)) return;
    const card = event.target.closest<HTMLButtonElement>('button.ability-card');
    const content = card?.querySelector('.card-tooltip');
    const wasOpen = card === openPowerCard;
    closePowerDescription();
    if (!card || !content || wasOpen) return;

    description.innerHTML = content.innerHTML;
    description.hidden = false;
    card.setAttribute('aria-expanded', 'true');
    openPowerCard = card;
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePowerDescription();
  });
}

export function renderTopHUD(): void {
  if (typeof document === 'undefined') return;

  const banner = document.getElementById('stage-banner-text');
  if (banner) {
    const bestSuffix = state.bestEncounter > 1 ? ` • BEST ${state.bestEncounter}` : '';
    banner.textContent = `STAGE ${state.stage} • LEVEL ${state.encounter}${bestSuffix}`;
  }

  const pips = document.getElementById('encounter-pips');
  if (pips) {
    const stepInStage = ((state.encounter - 1) % POWER_UNLOCK_INTERVAL) + 1;
    const stageStartLevel = (state.stage - 1) * POWER_UNLOCK_INTERVAL + 1;

    pips.innerHTML = Array.from({ length: POWER_UNLOCK_INTERVAL }, (_, i) => {
      const step = i + 1;
      const levelNum = stageStartLevel + i;
      const isFinale = step === POWER_UNLOCK_INTERVAL;

      let colorCls = isFinale
        ? 'bg-[#3b2010] border-amber-500/80 text-amber-300/80'
        : 'bg-[#2a170c] border-[#1a110b]';

      if (step < stepInStage) {
        colorCls = 'bg-amber-400 border-[#1a110b] text-amber-950 shadow-[0_0_6px_#fbbf24]';
      } else if (step === stepInStage) {
        colorCls = 'bg-yellow-200 border-[#1a110b] text-amber-950 scale-125 shadow-[0_0_8px_#fef08a]';
      }

      if (isFinale) {
        return `<div class="w-3 h-3 sm:w-3.5 sm:h-3.5 rotate-45 rounded-[2px] border-2 flex items-center justify-center transition ${colorCls}" title="Level ${levelNum} — Stage ${state.stage} Finale & Power Draft"><span class="-rotate-45 text-[7px] font-black leading-none">★</span></div>`;
      }

      return `<div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 transition ${colorCls}" title="Level ${levelNum} (Stage ${state.stage} • ${step}/${POWER_UNLOCK_INTERVAL})"></div>`;
    }).join('');
  }
}

export function updateTurnBadges(): void {
  if (typeof document === 'undefined') return;

  const pBadge = document.getElementById('player-ap-badge');
  const eBadge = document.getElementById('enemy-ap-badge');
  const pNum = document.getElementById('player-ap-num');
  const eNum = document.getElementById('enemy-ap-num');
  const aura = document.getElementById('hero-aura') as HTMLElement | null;
  const tag = document.getElementById('hero-turn-tag');

  if (state.turn === 'player') {
    pBadge?.classList.remove('opacity-55');
    eBadge?.classList.add('opacity-55');
    if (pNum) pNum.textContent = String(state.ap);
    if (eNum) eNum.textContent = '0';
    if (aura) aura.style.opacity = '0.95';
    if (tag) {
      tag.textContent = 'YOUR TURN';
      tag.className =
        'text-[10px] uppercase tracking-wider px-1.5 rounded bg-sky-700/90 border border-sky-300/60 text-white';
    }
  } else {
    pBadge?.classList.add('opacity-55');
    eBadge?.classList.remove('opacity-55');
    if (pNum) pNum.textContent = '0';
    if (eNum) eNum.textContent = String(state.ap);
    if (aura) aura.style.opacity = '0.2';
    if (tag) {
      tag.textContent = 'ENEMY TURN';
      tag.className =
        'text-[10px] uppercase tracking-wider px-1.5 rounded bg-rose-800/90 border border-rose-400/60 text-white';
    }
  }

  const renderPips = (activeCount: number, colorCls: string) =>
    Array.from(
      { length: 4 },
      (_, i) =>
        `<div class="w-2.5 h-2.5 rotate-45 border border-[#1a110b] ${i < activeCount ? colorCls : 'bg-slate-800'}"></div>`,
    ).join('');

  const pPips = document.getElementById('player-ap-pips');
  const ePips = document.getElementById('enemy-ap-pips');
  if (pPips) {
    pPips.innerHTML = renderPips(
      state.turn === 'player' ? state.ap : 0,
      'bg-sky-400 shadow-[0_0_5px_#38bdf8]',
    );
  }
  if (ePips) {
    ePips.innerHTML = renderPips(
      state.turn === 'enemy' ? state.ap : 0,
      'bg-rose-500 shadow-[0_0_5px_#f43f5e]',
    );
  }
}

export function renderHeroHUD(): void {
  if (typeof document === 'undefined') return;

  const h = state.hero;
  const pct = Math.max(0, Math.min(100, (h.hp / h.maxHp) * 100));
  const lvEl = document.getElementById('hero-lv');
  const hpFill = document.getElementById('hero-hp-fill');
  const hpText = document.getElementById('hero-hp-text');
  const atkVal = document.getElementById('hero-atk-val');

  if (lvEl) lvEl.textContent = String(h.lv);
  if (hpFill) hpFill.style.width = `${pct}%`;
  if (hpText) hpText.textContent = `${h.hp} / ${h.maxHp}`;
  if (atkVal) atkVal.textContent = String(h.atk);

  const sBadge = document.getElementById('hero-shield-badge');
  const sVal = document.getElementById('hero-shield-val');
  if (sBadge) {
    if (h.shield > 0) {
      sBadge.classList.remove('hidden');
      sBadge.classList.add('flex');
      if (sVal) sVal.textContent = String(h.shield);
    } else {
      sBadge.classList.add('hidden');
      sBadge.classList.remove('flex');
    }
  }
}

export function renderAbilityTray(): void {
  if (typeof document === 'undefined') return;

  const tray = document.getElementById('ability-tray');
  if (!tray) return;
  if (tray.contains(openPowerCard)) closePowerDescription();

  tray.innerHTML = Array.from({ length: MAX_HERO_POWERS }, (_, slotIdx) => {
    const ab = state.hero.abilities[slotIdx];
    if (!ab) {
      const unlockAtLv = slotIdx * POWER_UNLOCK_INTERVAL + 1;
      return `
        <div class="locked-ability rounded-lg border-2 border-dashed border-amber-900/70 bg-[#22130a]/80 opacity-70 p-2 flex flex-col items-center justify-center gap-1 min-h-[84px] shadow-inner">
          <div class="text-sm leading-none text-amber-400/80">🔒 ★</div>
          <div class="font-western text-[9px] sm:text-[10px] tracking-wider text-amber-200/85 text-center leading-tight">
            UNLOCKS AT LV ${unlockAtLv}
          </div>
        </div>
      `;
    }

    const pct = Math.min(100, (ab.current / ab.max) * 100);
    const tierLabel = TIER_ROMAN[ab.tier];
    const tierCls = TIER_BADGE_CLASS[ab.tier];

    return `
      <button type="button" id="ability-card-${ab.id}" aria-expanded="false" aria-controls="power-description"
              class="ability-card rounded-lg border-2 border-[#1a110b] bg-gradient-to-b ${ab.bgClass} p-1.5 flex flex-col items-center justify-between shadow-lg">
        <span class="ability-meta w-full flex items-center justify-between gap-1 px-0.5">
          <span class="ability-tier text-[8px] font-extrabold tracking-wider px-1.5 py-0.5 rounded border leading-none ${tierCls}">${tierLabel}</span>
          <span class="text-[10px] font-bold text-white comic-stroke-sm leading-none">${ab.current}/${ab.max}</span>
        </span>
        <span class="ability-name text-[10px] sm:text-[11px] font-western text-amber-100 comic-stroke-sm truncate w-full text-center mt-0.5">${ab.name}</span>
        <span class="ability-icon my-1 flex items-center justify-center" aria-hidden="true">${ab.icon}</span>
        <span class="ability-meter block w-full h-2 bg-[#1e120a] rounded-full border border-[#1a110b] overflow-hidden">
          <span class="block h-full ${ab.barClass} transition-all duration-300" style="width:${pct}%"></span>
        </span>
        <span class="card-tooltip" aria-hidden="true">
          <span class="flex items-center justify-between gap-1 mb-1">
            <span class="font-western text-xs text-amber-300">${ab.name}</span>
            <span class="text-[9px] font-bold px-1.5 py-0.5 rounded border ${tierCls}">${tierLabel}</span>
          </span>
          <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-200/90 mb-1">
            ⚡ ${ab.max} ${ab.color.toUpperCase()} GEMS
          </span>
          <span class="block text-[11px] font-sans text-amber-100 leading-snug">${ab.desc}</span>
        </span>
      </button>
    `;
  }).join('');
}

export function renderEnemies(): void {
  if (typeof document === 'undefined') return;

  const stage = document.getElementById('enemy-stage');
  if (!stage) return;

  const target = getTargetEnemy();
  const livingCount = state.enemies.filter((e) => e.hp > 0).length;

  stage.innerHTML = state.enemies
    .map((e) => {
      const dead = e.hp <= 0;
      const isTarget = target && e.id === target.id;
      const pct = Math.max(0, Math.min(100, (e.hp / e.maxHp) * 100));
      const widthCls = e.isBoss
        ? 'w-[185px] sm:w-[215px]'
        : state.enemies.length === 1
          ? 'w-[175px]'
          : 'w-[115px] sm:w-[135px]';

      return `
        <button type="button" id="enemy-wrap-${e.id}"
             data-enemy-id="${e.id}"
             aria-label="${e.name}, ${e.hp} of ${e.maxHp} HP" aria-pressed="${Boolean(isTarget)}" ${dead ? 'disabled' : ''}
             class="enemy-target relative flex flex-col items-center justify-end transition-opacity ${widthCls} ${dead ? 'opacity-25 grayscale' : isTarget ? 'scale-105 z-20' : 'opacity-85 hover:opacity-100 z-10'}">
          ${
            isTarget && !dead
              ? `<span class="target-marker pointer-events-none absolute -top-6 px-2 py-0.5 rounded bg-rose-600 border-2 border-[#1a110b] text-[10px] font-bold text-white shadow animate-bounce">
                  🎯 TARGET
                </span>`
              : ''
          }
          ${getEnemySVG(e.sprite)}
          <span class="block w-[82%] h-2.5 bg-[#1a110b] rounded-full border border-[#1a110b] overflow-hidden -mt-2 z-10">
            <span class="block h-full bg-red-500 transition-all duration-300" style="width:${pct}%"></span>
          </span>
        </button>
      `;
    })
    .join('');

  stage.querySelectorAll<HTMLElement>('[data-enemy-id]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.enemyId;
      if (!id) return;
      const enemy = state.enemies.find((x) => x.id === id && x.hp > 0);
      if (!enemy) return;
      const focusedId = document.activeElement === el ? el.id : null;
      state.targetEnemyId = id;
      SoundFX.select();
      renderEnemies();
      if (focusedId) document.getElementById(focusedId)?.focus({ preventScroll: true });
    });
  });

  const abRow = document.getElementById('enemy-ability-row');
  if (abRow) {
    if (abRow.contains(openPowerCard)) closePowerDescription();
    if (target) {
      if (target.abilities.length === 0) {
        abRow.innerHTML = `<div class="no-enemy-powers text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#24130a]/85 border border-amber-900/60 text-amber-200/75">Skull Attacks Only • No Powers</div>`;
      } else {
        abRow.innerHTML = target.abilities
          .map((ab) => {
            const pct = Math.min(100, (ab.current / ab.max) * 100);
            return `
              <button type="button" aria-label="${ab.name}, ${ab.current} of ${ab.max} gems"
                      aria-expanded="false" aria-controls="power-description"
                      class="ability-card w-16 rounded-lg border-2 border-[#1a110b] bg-gradient-to-b from-emerald-600 to-green-900 p-1 flex flex-col items-center shadow-md">
                <span class="text-[9px] font-bold text-white comic-stroke-sm">${ab.current}/${ab.max}</span>
                <span class="ability-icon text-lg leading-none my-0.5" aria-hidden="true">${ab.icon}</span>
                <span class="block w-full h-1.5 bg-[#1a110b] rounded-full overflow-hidden">
                  <span class="block h-full bg-lime-400 transition-all duration-300" style="width:${pct}%"></span>
                </span>
                <span class="card-tooltip" aria-hidden="true">
                  <span class="block font-western text-xs text-rose-300 mb-0.5">${ab.name}</span>
                  <span class="block text-[10px] font-bold uppercase tracking-wider text-amber-200/85 mb-0.5">⚡ ${ab.max} ${ab.color.toUpperCase()} GEMS</span>
                  <span class="block text-[11px] font-sans text-amber-100 leading-snug">${ab.desc}</span>
                </span>
              </button>
            `;
          })
          .join('');
      }

      const tPct = Math.max(0, Math.min(100, (target.hp / target.maxHp) * 100));
      const eName = document.getElementById('enemy-name');
      const eAtk = document.getElementById('enemy-atk-val');
      const eFill = document.getElementById('enemy-hp-fill');
      const eText = document.getElementById('enemy-hp-text');
      const eLv = document.getElementById('enemy-lv');

      if (eName) eName.textContent = target.name;
      if (eAtk) eAtk.textContent = String(target.atk);
      if (eFill) eFill.style.width = `${tPct}%`;
      if (eText) eText.textContent = `${target.hp} / ${target.maxHp}`;
      if (eLv) eLv.textContent = String(target.lv);
    } else {
      abRow.innerHTML = '';
    }
  }

  const countLabel = document.getElementById('enemy-count-label');
  if (countLabel) {
    countLabel.textContent = `${livingCount} ${livingCount === 1 ? 'Outlaw' : 'Outlaws'} Left`;
  }
}
