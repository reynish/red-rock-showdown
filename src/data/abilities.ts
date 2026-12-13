import { SoundFX } from '../audio/sound-fx';
import { dealDamageToEnemy, destroyRandom3x3 } from '../engine/actions';
import { getTargetEnemy, state } from '../engine/state';
import type { HeroAbility } from '../types';
import { showCallout, spawnFloatText, triggerHeroCast } from '../ui/fx';
import { renderHeroHUD } from '../ui/hud';

export function createHeroAbilities(): HeroAbility[] {
  return [
    {
      id: 'deadeye',
      name: 'DEADEYE',
      color: 'gold',
      current: 0,
      max: 12,
      bgClass: 'from-amber-400 to-amber-700',
      barClass: 'bg-yellow-300',
      icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><g transform="rotate(35 24 24)" stroke="#1a110b" stroke-width="2.5"><path d="M19 16 L24 6 L29 16 Z" fill="#d97706"/><rect x="19" y="16" width="10" height="20" fill="#fde047"/><rect x="18" y="36" width="12" height="4" fill="#b45309"/></g></svg>`,
      desc: 'High single-target shot dealing 2.6× ATK damage to the focused outlaw.',
      execute: async () => {
        const target = getTargetEnemy();
        if (!target) return;
        await triggerHeroCast('deadeye', 'DEADEYE!');
        SoundFX.gunshot();
        const dmg = Math.round(state.hero.atk * 2.6 * state.hero.abilityMult);
        dealDamageToEnemy(target, dmg);
      },
    },
    {
      id: 'quickdraw',
      name: 'QUICK DRAW',
      color: 'star',
      current: 0,
      max: 10,
      bgClass: 'from-purple-500 to-purple-800',
      barClass: 'bg-fuchsia-300',
      icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><path d="M8 18 L34 15 L35 22 L20 24 L17 34 L9 32 L12 24 L8 22 Z" fill="#cbd5e1" stroke="#1a110b" stroke-width="2.5" stroke-linejoin="round"/><rect x="17" y="17" width="8" height="6" fill="#64748b" stroke="#1a110b" stroke-width="2"/></svg>`,
      desc: 'Deals 1.4× ATK damage to target and grants +1 EXTRA TURN!',
      execute: async () => {
        const target = getTargetEnemy();
        await triggerHeroCast('quickdraw', 'QUICK DRAW!');
        SoundFX.gunshot();
        if (target) {
          const dmg = Math.round(state.hero.atk * 1.4 * state.hero.abilityMult);
          dealDamageToEnemy(target, dmg);
        }
        state.pendingExtraTurn = true;
        SoundFX.extraTurn();
        showCallout('+1 EXTRA TURN!', 'text-amber-300');
      },
    },
    {
      id: 'cover',
      name: 'COVER',
      color: 'cactus',
      current: 0,
      max: 10,
      bgClass: 'from-emerald-500 to-green-800',
      barClass: 'bg-emerald-300',
      icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><path d="M10 10 L38 10 L38 26 C38 35 30 41 24 44 C18 41 10 35 10 26 Z" fill="#cbd5e1" stroke="#1a110b" stroke-width="2.8"/><polygon points="24,15 27,21 33,22 28,26 30,32 24,29 18,32 20,26 15,22 21,21" fill="#fde047" stroke="#1a110b" stroke-width="1.8"/></svg>`,
      desc: 'Restores 22% Max HP and grants a Shield absorbing 35 incoming damage.',
      execute: async () => {
        await triggerHeroCast('cover', 'TAKE COVER!');
        SoundFX.heal();
        const healAmt = Math.round(state.hero.maxHp * 0.22 * state.hero.abilityMult);
        const shieldAmt = Math.round(35 * state.hero.abilityMult);
        state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + healAmt);
        state.hero.shield += shieldAmt;
        spawnFloatText('hero-stage', `+${healAmt} HP`, 'text-emerald-300');
        renderHeroHUD();
      },
    },
    {
      id: 'buckshot',
      name: 'BUCKSHOT',
      color: 'tonic',
      current: 0,
      max: 12,
      bgClass: 'from-blue-500 to-blue-800',
      barClass: 'bg-sky-300',
      icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><path d="M6 28 L38 14 L41 19 L14 31 L10 36 L4 33 Z" fill="#94a3b8" stroke="#1a110b" stroke-width="2.5"/><path d="M12 25 L22 21 L24 25 L14 29 Z" fill="#92400e" stroke="#1a110b" stroke-width="2"/></svg>`,
      desc: 'Wide shotgun spread hitting ALL living outlaws for 1.5× ATK damage.',
      execute: async () => {
        await triggerHeroCast('buckshot', 'BUCKSHOT!');
        SoundFX.gunshot();
        const dmg = Math.round(state.hero.atk * 1.5 * state.hero.abilityMult);
        state.enemies.filter((e) => e.hp > 0).forEach((e) => dealDamageToEnemy(e, dmg));
      },
    },
    {
      id: 'fan',
      name: 'FAN HAMMER',
      color: 'dynamite',
      current: 0,
      max: 14,
      bgClass: 'from-red-500 to-red-800',
      barClass: 'bg-orange-300',
      icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><circle cx="24" cy="24" r="15" fill="#94a3b8" stroke="#1a110b" stroke-width="2.8"/><circle cx="24" cy="15" r="3" fill="#1a110b"/><circle cx="32" cy="20" r="3" fill="#1a110b"/><circle cx="32" cy="28" r="3" fill="#1a110b"/><circle cx="24" cy="33" r="3" fill="#1a110b"/><circle cx="16" cy="28" r="3" fill="#1a110b"/><circle cx="16" cy="20" r="3" fill="#1a110b"/></svg>`,
      desc: 'Blasts a 3×3 area on the board + deals 2.2× ATK damage to target!',
      execute: async () => {
        await triggerHeroCast('fan', 'FAN THE HAMMER!');
        SoundFX.boom();
        const target = getTargetEnemy();
        if (target) {
          const dmg = Math.round(state.hero.atk * 2.2 * state.hero.abilityMult);
          dealDamageToEnemy(target, dmg);
        }
        await destroyRandom3x3();
      },
    },
  ];
}
