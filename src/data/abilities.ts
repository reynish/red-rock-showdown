import { SoundFX } from '../audio/sound-fx';
import { dealDamageToEnemy, destroyRandomArea } from '../engine/actions';
import { getTargetEnemy, state } from '../engine/state';
import type { AbilityColor, AbilityTier, HeroAbility } from '../types';
import { showCallout, spawnFloatText, triggerHeroCast } from '../ui/fx';
import { renderAbilityTray, renderHeroHUD } from '../ui/hud';

const COLOR_STYLES: Record<AbilityColor, { bgClass: string; barClass: string }> = {
  gold: {
    bgClass: 'from-amber-400 to-amber-700',
    barClass: 'bg-yellow-300',
  },
  star: {
    bgClass: 'from-purple-500 to-purple-800',
    barClass: 'bg-fuchsia-300',
  },
  cactus: {
    bgClass: 'from-emerald-500 to-green-800',
    barClass: 'bg-emerald-300',
  },
  tonic: {
    bgClass: 'from-blue-500 to-blue-800',
    barClass: 'bg-sky-300',
  },
  dynamite: {
    bgClass: 'from-red-500 to-red-800',
    barClass: 'bg-orange-300',
  },
};

interface AbilityBlueprint {
  id: string;
  name: string;
  color: AbilityColor;
  tier: AbilityTier;
  max: number;
  icon: string;
  desc: string;
  execute: () => Promise<void>;
}

const ABILITY_BLUEPRINTS: AbilityBlueprint[] = [
  // ==================== TIER 1 (6–7 gems) ====================
  {
    id: 'snap_shot',
    name: 'SNAP SHOT',
    color: 'gold',
    tier: 1,
    max: 6,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><g transform="rotate(28 24 24)" stroke="#1a110b" stroke-width="2.4"><path d="M20 17 L24 8 L28 17 Z" fill="#f59e0b"/><rect x="20" y="17" width="8" height="17" fill="#fde047"/><rect x="19" y="34" width="10" height="4" fill="#b45309"/></g></svg>`,
    desc: 'Quick revolver shot dealing 1.65× ATK damage to the focused outlaw.',
    execute: async () => {
      const target = getTargetEnemy();
      if (!target) return;
      await triggerHeroCast('snap_shot', 'SNAP SHOT!');
      SoundFX.gunshot();
      const dmg = Math.round(state.hero.atk * 1.65 * state.hero.abilityMult);
      dealDamageToEnemy(target, dmg);
    },
  },
  {
    id: 'spur_jab',
    name: 'SPUR JAB',
    color: 'star',
    tier: 1,
    max: 7,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><polygon points="24,6 28,18 40,18 30,26 34,38 24,30 14,38 18,26 8,18 20,18" fill="#e879f9" stroke="#1a110b" stroke-width="2.4" stroke-linejoin="round"/><circle cx="24" cy="23" r="4" fill="#fef08a" stroke="#1a110b" stroke-width="1.8"/></svg>`,
    desc: 'Deals 0.9× ATK damage to target and grants +1 EXTRA TURN!',
    execute: async () => {
      const target = getTargetEnemy();
      await triggerHeroCast('spur_jab', 'SPUR JAB!');
      SoundFX.gunshot();
      if (target) {
        const dmg = Math.round(state.hero.atk * 0.9 * state.hero.abilityMult);
        dealDamageToEnemy(target, dmg);
      }
      state.pendingExtraTurn = true;
      SoundFX.extraTurn();
      showCallout('+1 EXTRA TURN!', 'text-amber-300');
    },
  },
  {
    id: 'dust_cloak',
    name: 'DUST CLOAK',
    color: 'cactus',
    tier: 1,
    max: 6,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><path d="M12 12 L36 12 L34 28 C33 35 28 40 24 42 C20 40 15 35 14 28 Z" fill="#6ee7b7" stroke="#1a110b" stroke-width="2.5"/><path d="M18 21 H30 M24 15 V27" stroke="#064e3b" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    desc: 'Restores 12% Max HP and grants 18 Shield.',
    execute: async () => {
      await triggerHeroCast('dust_cloak', 'DUST CLOAK!');
      SoundFX.heal();
      const healAmt = Math.round(state.hero.maxHp * 0.12 * state.hero.abilityMult);
      const shieldAmt = Math.round(18 * state.hero.abilityMult);
      state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + healAmt);
      state.hero.shield += shieldAmt;
      spawnFloatText('hero-stage', `+${healAmt} HP`, 'text-emerald-300');
      renderHeroHUD();
    },
  },
  {
    id: 'sawed_off',
    name: 'SAWED-OFF',
    color: 'tonic',
    tier: 1,
    max: 7,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><path d="M8 29 L34 16 L37 21 L15 32 L11 37 L6 34 Z" fill="#93c5fd" stroke="#1a110b" stroke-width="2.4"/><path d="M13 26 L22 22 L24 26 L15 30 Z" fill="#92400e" stroke="#1a110b" stroke-width="2"/></svg>`,
    desc: 'Short-barrel blast hitting ALL living outlaws for 0.95× ATK damage.',
    execute: async () => {
      await triggerHeroCast('sawed_off', 'SAWED-OFF!');
      SoundFX.gunshot();
      const dmg = Math.round(state.hero.atk * 0.95 * state.hero.abilityMult);
      state.enemies.filter((e) => e.hp > 0).forEach((e) => dealDamageToEnemy(e, dmg));
    },
  },
  {
    id: 'firecracker',
    name: 'FIRECRACKER',
    color: 'dynamite',
    tier: 1,
    max: 7,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><g transform="rotate(-20 24 24)"><rect x="19" y="16" width="10" height="22" rx="2" fill="#ef4444" stroke="#1a110b" stroke-width="2.4"/><path d="M24 16 C24 11 28 9 31 7" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="7" r="3" fill="#fde047"/></g></svg>`,
    desc: 'Deals 1.2× ATK damage to target and blasts a 2×2 area on the board.',
    execute: async () => {
      await triggerHeroCast('firecracker', 'FIRECRACKER!');
      SoundFX.boom();
      const target = getTargetEnemy();
      if (target) {
        const dmg = Math.round(state.hero.atk * 1.2 * state.hero.abilityMult);
        dealDamageToEnemy(target, dmg);
      }
      await destroyRandomArea(2);
    },
  },

  // ==================== TIER 2 (10–11 gems) ====================
  {
    id: 'deadeye',
    name: 'DEADEYE',
    color: 'gold',
    tier: 2,
    max: 11,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><g transform="rotate(35 24 24)" stroke="#1a110b" stroke-width="2.5"><path d="M19 16 L24 6 L29 16 Z" fill="#d97706"/><rect x="19" y="16" width="10" height="20" fill="#fde047"/><rect x="18" y="36" width="12" height="4" fill="#b45309"/></g></svg>`,
    desc: 'Focused rifle shot dealing 2.6× ATK damage to the target outlaw.',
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
    tier: 2,
    max: 10,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><path d="M8 18 L34 15 L35 22 L20 24 L17 34 L9 32 L12 24 L8 22 Z" fill="#cbd5e1" stroke="#1a110b" stroke-width="2.5" stroke-linejoin="round"/><rect x="17" y="17" width="8" height="6" fill="#64748b" stroke="#1a110b" stroke-width="2"/></svg>`,
    desc: 'Deals 1.45× ATK damage to target and grants +1 EXTRA TURN!',
    execute: async () => {
      const target = getTargetEnemy();
      await triggerHeroCast('quickdraw', 'QUICK DRAW!');
      SoundFX.gunshot();
      if (target) {
        const dmg = Math.round(state.hero.atk * 1.45 * state.hero.abilityMult);
        dealDamageToEnemy(target, dmg);
      }
      state.pendingExtraTurn = true;
      SoundFX.extraTurn();
      showCallout('+1 EXTRA TURN!', 'text-amber-300');
    },
  },
  {
    id: 'cover',
    name: 'TAKE COVER',
    color: 'cactus',
    tier: 2,
    max: 10,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><path d="M10 10 L38 10 L38 26 C38 35 30 41 24 44 C18 41 10 35 10 26 Z" fill="#cbd5e1" stroke="#1a110b" stroke-width="2.8"/><polygon points="24,15 27,21 33,22 28,26 30,32 24,29 18,32 20,26 15,22 21,21" fill="#fde047" stroke="#1a110b" stroke-width="1.8"/></svg>`,
    desc: 'Restores 22% Max HP and grants 35 Shield.',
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
    tier: 2,
    max: 11,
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
    id: 'dynamite_toss',
    name: 'DYNAMITE TOSS',
    color: 'dynamite',
    tier: 2,
    max: 11,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><g transform="rotate(-18 24 24)"><rect x="14" y="15" width="9" height="23" rx="2" fill="#dc2626" stroke="#1a110b" stroke-width="2.3"/><rect x="23" y="15" width="9" height="23" rx="2" fill="#ef4444" stroke="#1a110b" stroke-width="2.3"/><rect x="13" y="23" width="20" height="4" fill="#fde047" stroke="#1a110b" stroke-width="1.6"/><circle cx="28" cy="8" r="3.5" fill="#fde047"/></g></svg>`,
    desc: 'Deals 1.95× ATK damage to target and blasts a 3×3 area on the board.',
    execute: async () => {
      await triggerHeroCast('dynamite_toss', 'DYNAMITE TOSS!');
      SoundFX.boom();
      const target = getTargetEnemy();
      if (target) {
        const dmg = Math.round(state.hero.atk * 1.95 * state.hero.abilityMult);
        dealDamageToEnemy(target, dmg);
      }
      await destroyRandomArea(3);
    },
  },

  // ==================== TIER 3 (14–16 gems) ====================
  {
    id: 'high_noon',
    name: 'HIGH NOON',
    color: 'gold',
    tier: 3,
    max: 15,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><circle cx="24" cy="24" r="15" fill="#fde047" stroke="#1a110b" stroke-width="2.6"/><circle cx="24" cy="24" r="9" fill="none" stroke="#b45309" stroke-width="2.2"/><path d="M24 5 V13 M24 35 V43 M5 24 H13 M35 24 H43" stroke="#1a110b" stroke-width="2.8" stroke-linecap="round"/><circle cx="24" cy="24" r="3" fill="#dc2626"/></svg>`,
    desc: 'Deals 3.8× ATK damage to target; if lethal, deals 1.5× ATK spillover to the next outlaw!',
    execute: async () => {
      const target = getTargetEnemy();
      if (!target) return;
      await triggerHeroCast('high_noon', 'HIGH NOON!');
      SoundFX.gunshot();
      const dmg = Math.round(state.hero.atk * 3.8 * state.hero.abilityMult);
      dealDamageToEnemy(target, dmg);
      if (target.hp <= 0) {
        const nextTarget = getTargetEnemy();
        if (nextTarget) {
          const spillDmg = Math.round(state.hero.atk * 1.5 * state.hero.abilityMult);
          dealDamageToEnemy(nextTarget, spillDmg);
        }
      }
    },
  },
  {
    id: 'desperado',
    name: 'DESPERADO',
    color: 'star',
    tier: 3,
    max: 15,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><polygon points="24,4 29,16 42,17 32,26 35,39 24,32 13,39 16,26 6,17 19,16" fill="#fde047" stroke="#1a110b" stroke-width="2.6" stroke-linejoin="round"/><polygon points="24,12 27,19 34,20 28,25 30,32 24,28 18,32 20,25 14,20 21,19" fill="#c026d3"/></svg>`,
    desc: 'Deals 2.2× ATK damage, grants +1 EXTRA TURN, and adds +3 charge to other powers!',
    execute: async () => {
      const target = getTargetEnemy();
      await triggerHeroCast('desperado', 'DESPERADO!');
      SoundFX.gunshot();
      if (target) {
        const dmg = Math.round(state.hero.atk * 2.2 * state.hero.abilityMult);
        dealDamageToEnemy(target, dmg);
      }
      state.hero.abilities.forEach((a) => {
        if (a.id !== 'desperado') {
          a.current = Math.min(a.max, a.current + 3);
        }
      });
      renderAbilityTray();
      state.pendingExtraTurn = true;
      SoundFX.extraTurn();
      showCallout('+1 EXTRA TURN!', 'text-amber-300');
    },
  },
  {
    id: 'ironclad_grit',
    name: 'IRONCLAD GRIT',
    color: 'cactus',
    tier: 3,
    max: 14,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><path d="M8 9 L40 9 L40 26 C40 36 31 42 24 45 C17 42 8 36 8 26 Z" fill="#34d399" stroke="#1a110b" stroke-width="2.8"/><path d="M14 14 L34 14 L34 25 C34 32 28 37 24 39 C20 37 14 32 14 25 Z" fill="#e2e8f0" stroke="#1a110b" stroke-width="2"/><path d="M19 25 H29 M24 20 V30" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    desc: 'Restores 38% Max HP and fortifies with 65 Shield.',
    execute: async () => {
      await triggerHeroCast('ironclad_grit', 'IRONCLAD GRIT!');
      SoundFX.heal();
      const healAmt = Math.round(state.hero.maxHp * 0.38 * state.hero.abilityMult);
      const shieldAmt = Math.round(65 * state.hero.abilityMult);
      state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + healAmt);
      state.hero.shield += shieldAmt;
      spawnFloatText('hero-stage', `+${healAmt} HP`, 'text-emerald-300');
      renderHeroHUD();
    },
  },
  {
    id: 'gatling_volley',
    name: 'GATLING VOLLEY',
    color: 'tonic',
    tier: 3,
    max: 15,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><rect x="6" y="13" width="28" height="5" rx="2" fill="#bae6fd" stroke="#1a110b" stroke-width="2.2"/><rect x="6" y="21" width="32" height="6" rx="2" fill="#38bdf8" stroke="#1a110b" stroke-width="2.2"/><rect x="6" y="30" width="28" height="5" rx="2" fill="#bae6fd" stroke="#1a110b" stroke-width="2.2"/><polygon points="38,18 45,24 38,30" fill="#fde047" stroke="#1a110b" stroke-width="2"/></svg>`,
    desc: 'Rains lead on ALL living outlaws for 2.35× ATK damage!',
    execute: async () => {
      await triggerHeroCast('gatling_volley', 'GATLING VOLLEY!');
      SoundFX.gunshot();
      const dmg = Math.round(state.hero.atk * 2.35 * state.hero.abilityMult);
      state.enemies.filter((e) => e.hp > 0).forEach((e) => dealDamageToEnemy(e, dmg));
    },
  },
  {
    id: 'fan_hammer',
    name: 'FAN HAMMER',
    color: 'dynamite',
    tier: 3,
    max: 16,
    icon: `<svg viewBox="0 0 48 48" class="w-8 h-8"><circle cx="24" cy="24" r="15" fill="#94a3b8" stroke="#1a110b" stroke-width="2.8"/><circle cx="24" cy="15" r="3" fill="#1a110b"/><circle cx="32" cy="20" r="3" fill="#1a110b"/><circle cx="32" cy="28" r="3" fill="#1a110b"/><circle cx="24" cy="33" r="3" fill="#1a110b"/><circle cx="16" cy="28" r="3" fill="#1a110b"/><circle cx="16" cy="20" r="3" fill="#1a110b"/></svg>`,
    desc: 'Deals 2.9× ATK damage to target and blasts a 3×3 area on the board!',
    execute: async () => {
      await triggerHeroCast('fan_hammer', 'FAN THE HAMMER!');
      SoundFX.boom();
      const target = getTargetEnemy();
      if (target) {
        const dmg = Math.round(state.hero.atk * 2.9 * state.hero.abilityMult);
        dealDamageToEnemy(target, dmg);
      }
      await destroyRandomArea(3);
    },
  },
];

export function createAbility(id: string): HeroAbility {
  const bp = ABILITY_BLUEPRINTS.find((b) => b.id === id) ?? ABILITY_BLUEPRINTS[0];
  const style = COLOR_STYLES[bp.color];
  return {
    id: bp.id,
    name: bp.name,
    color: bp.color,
    tier: bp.tier,
    current: 0,
    max: bp.max,
    bgClass: style.bgClass,
    barClass: style.barClass,
    icon: bp.icon,
    desc: bp.desc,
    execute: bp.execute,
  };
}

export function getAllAbilities(): HeroAbility[] {
  return ABILITY_BLUEPRINTS.map((b) => createAbility(b.id));
}

export function createStarterAbilities(): HeroAbility[] {
  return [createAbility('snap_shot')];
}

function getStageTierWeights(stageCleared: number): Record<AbilityTier, number> {
  if (stageCleared === 1) return { 1: 0.6, 2: 0.35, 3: 0.05 };
  if (stageCleared === 2) return { 1: 0.25, 2: 0.5, 3: 0.25 };
  if (stageCleared === 3) return { 1: 0.1, 2: 0.45, 3: 0.45 };
  return { 1: 0.0, 2: 0.35, 3: 0.65 };
}

function sampleTargetTier(weights: Record<AbilityTier, number>): AbilityTier {
  const roll = Math.random();
  if (roll < weights[1]) return 1;
  if (roll < weights[1] + weights[2]) return 2;
  return 3;
}

function getTierFallbackOrder(
  targetTier: AbilityTier,
  weights: Record<AbilityTier, number>,
): AbilityTier[] {
  if (targetTier === 1) return [1, 2, 3];
  if (targetTier === 3) return [3, 2, 1];
  return weights[3] >= weights[1] ? [2, 3, 1] : [2, 1, 3];
}

export function rollPowerDraftChoices(
  ownedAbilities: HeroAbility[],
  encounterCleared = 5,
): HeroAbility[] {
  const stageCleared = Math.max(1, Math.floor(encounterCleared / 5));
  const weights = getStageTierWeights(stageCleared);

  const ownedIds = new Set(ownedAbilities.map((a) => a.id));
  const ownedColors = new Set(ownedAbilities.map((a) => a.color));
  const preferUnownedColors = ownedAbilities.length < 3;

  const pickedIds = new Set<string>();
  const pickedColors = new Set<AbilityColor>();
  const choices: HeroAbility[] = [];

  for (let i = 0; i < 3; i++) {
    const targetTier = sampleTargetTier(weights);
    const tierOrder = getTierFallbackOrder(targetTier, weights);

    let tierPool: AbilityBlueprint[] = [];
    for (const tier of tierOrder) {
      const available = ABILITY_BLUEPRINTS.filter(
        (b) => b.tier === tier && !ownedIds.has(b.id) && !pickedIds.has(b.id),
      );
      if (available.length > 0) {
        tierPool = available;
        break;
      }
    }

    if (tierPool.length === 0) break;

    let candidatePool = tierPool;
    if (preferUnownedColors) {
      const freshDraftAndOwned = tierPool.filter(
        (b) => !pickedColors.has(b.color) && !ownedColors.has(b.color),
      );
      const freshDraft = tierPool.filter((b) => !pickedColors.has(b.color));
      const freshOwned = tierPool.filter((b) => !ownedColors.has(b.color));
      if (freshDraftAndOwned.length > 0) {
        candidatePool = freshDraftAndOwned;
      } else if (freshDraft.length > 0) {
        candidatePool = freshDraft;
      } else if (freshOwned.length > 0) {
        candidatePool = freshOwned;
      }
    } else {
      const freshDraft = tierPool.filter((b) => !pickedColors.has(b.color));
      if (freshDraft.length > 0) {
        candidatePool = freshDraft;
      }
    }

    const picked = candidatePool[Math.floor(Math.random() * candidatePool.length)];
    pickedIds.add(picked.id);
    pickedColors.add(picked.color);
    choices.push(createAbility(picked.id));
  }

  return choices;
}
