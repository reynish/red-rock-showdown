import { draw } from '../engine/random';
import { powerAmount } from '../engine/power-amount';
import { powerIcon } from '../graphics/powers';
import { SoundFX } from '../audio/sound-fx';
import { destroyRandomArea, healActor } from '../engine/actions';
import { emitCombatEffect } from '../engine/effects';
import { currentResolutionEpoch, getTargetEnemy, state } from '../engine/state';
import { ABILITY_COLORS, MAX_HERO_POWERS } from '../types';
import type {
  AbilityColor,
  AbilityTier,
  DirectScaling,
  Enemy,
  HeroAbility,
} from '../types';
import { showCallout, spawnFloatText, triggerEnemyCast, triggerHeroCast } from '../ui/fx';
import { renderEnemies, renderHeroHUD } from '../ui/hud';

const COLOR_STYLES: Record<AbilityColor, { bgClass: string; barClass: string }> = {
  dynamite: {
    bgClass: 'from-red-500 to-red-800',
    barClass: 'bg-orange-300',
  },
  tonic: {
    bgClass: 'from-blue-500 to-blue-800',
    barClass: 'bg-sky-300',
  },
  cactus: {
    bgClass: 'from-emerald-500 to-green-800',
    barClass: 'bg-emerald-300',
  },
  star: {
    bgClass: 'from-purple-500 to-purple-800',
    barClass: 'bg-fuchsia-300',
  },
};

export const POWER_DRAFT_TIER_WEIGHTS: Readonly<Record<AbilityTier, number>> = { 1: 0.60, 2: 0.30, 3: 0.10 };

export const STARTER_POWER_ID = 'firecracker';

export interface AbilityDef extends DirectScaling {
  id: string;
  name: string;
  color: AbilityColor;
  tier: AbilityTier;
  max: number;
  desc: string;
  enemyDesc: string;
}

const ABILITY_DEFS: AbilityDef[] = [
  // ==================== RED: SKULL-FOCUSED CAPTURE DAMAGE ====================
  {
    id: 'firecracker',
    name: 'FIRECRACKER',
    color: 'dynamite',
    tier: 1,
    max: 7,
    blastSize: 2,
    blastSkullDamage: 3,
    blastOtherDamage: 1,
    desc: 'Blasts the 2×2 area with the most skulls. Deals 3 damage per captured skull and 1 per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn.',
    enemyDesc: 'Blasts the 2×2 area with the most skulls. Deals 3 damage per captured skull and 1 per other captured tile to you. Captures charge the outlaw team without a skull shot or extra turn.',
  },
  {
    id: 'dynamite_toss',
    name: 'DYNAMITE TOSS',
    color: 'dynamite',
    tier: 2,
    max: 11,
    blastSize: 3,
    blastSkullDamage: 3,
    blastOtherDamage: 1,
    desc: 'Blasts the 3×3 area with the most skulls. Deals 3 damage per captured skull and 1 per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn.',
    enemyDesc: 'Blasts the 3×3 area with the most skulls. Deals 3 damage per captured skull and 1 per other captured tile to you. Captures charge the outlaw team without a skull shot or extra turn.',
  },
  {
    id: 'fan_hammer',
    name: 'FAN HAMMER',
    color: 'dynamite',
    tier: 3,
    max: 16,
    blastSize: 4,
    blastSkullDamage: 3,
    blastOtherDamage: 1,
    desc: 'Blasts the 4×4 area with the most skulls. Deals 3 damage per captured skull and 1 per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn.',
    enemyDesc: 'Blasts the 4×4 area with the most skulls. Deals 3 damage per captured skull and 1 per other captured tile to you. Captures charge the outlaw team without a skull shot or extra turn.',
  },

  // ==================== BLUE: SHIELD AND GUARD ====================
  {
    id: 'tonic_shield',
    name: 'TONIC SHIELD',
    color: 'tonic',
    tier: 1,
    max: 7,
    shield: 18,
    guard: 0.5,
    desc: 'Grants 18 Shield and 50% Guard, halving the next incoming hit before shield.',
    enemyDesc: 'Grants the caster 18 Shield and 50% Guard against your next incoming hit.',
  },
  {
    id: 'barrier_tonic',
    name: 'BARRIER TONIC',
    color: 'tonic',
    tier: 2,
    max: 11,
    shield: 35,
    guard: 0.6,
    desc: 'Grants 35 Shield and 60% Guard, reducing the next incoming hit before shield.',
    enemyDesc: 'Grants the caster 35 Shield and 60% Guard against your next incoming hit.',
  },
  {
    id: 'bulwark_tonic',
    name: 'BULWARK TONIC',
    color: 'tonic',
    tier: 3,
    max: 15,
    shield: 60,
    guard: 0.7,
    desc: 'Grants 60 Shield and 70% Guard, reducing the next incoming hit before shield.',
    enemyDesc: 'Grants the caster 60 Shield and 70% Guard against your next incoming hit.',
  },

  // ==================== GREEN: HEALING ====================
  {
    id: 'dust_cloak',
    name: 'DUST CLOAK',
    color: 'cactus',
    tier: 1,
    max: 6,
    healFraction: 0.12,
    desc: 'Restores 12% of maximum HP to the caster.',
    enemyDesc: 'Restores 12% of maximum HP to the caster.',
  },
  {
    id: 'cover',
    name: 'TAKE COVER',
    color: 'cactus',
    tier: 2,
    max: 10,
    healFraction: 0.22,
    desc: 'Restores 22% of maximum HP to the caster.',
    enemyDesc: 'Restores 22% of maximum HP to the caster.',
  },
  {
    id: 'ironclad_grit',
    name: 'IRONCLAD GRIT',
    color: 'cactus',
    tier: 3,
    max: 14,
    healFraction: 0.38,
    desc: 'Restores 38% of maximum HP to the caster.',
    enemyDesc: 'Restores 38% of maximum HP to the caster.',
  },

  // ==================== PURPLE: STATUS EFFECTS ====================
  {
    id: 'spur_jab',
    name: 'SPUR JAB',
    color: 'star',
    tier: 1,
    max: 7,
    strength: 8,
    desc: 'Grants the caster Strength: +8 damage on the next attack (skull hit or power).',
    enemyDesc: 'Grants the caster +8 damage on its next attack.',
  },
  {
    id: 'quickdraw',
    name: 'QUICK DRAW',
    color: 'star',
    tier: 2,
    max: 10,
    repeat: true,
    desc: 'Grants the caster Repeat: the next attack deals its damage twice. Does not repeat heals, shields, blasts or charge.',
    enemyDesc: 'Repeats the damage of the caster’s next attack once without repeating heals, shields, blasts or charge.',
  },
  {
    id: 'desperado',
    name: 'DESPERADO',
    color: 'star',
    tier: 3,
    max: 15,
    bleedDamage: 5,
    bleedAttacks: 3,
    weakAmount: 5,
    weakTurns: 2,
    desc: 'Inflicts Bleed (+5 damage on the next 3 attacks the target receives) and Weak (−5 target damage for its next 2 turns).',
    enemyDesc: 'Inflicts Bleed (+5 damage on your next 3 attacks received) and Weak (−5 damage for your next 2 turns).',
  },
];

const ABILITY_BY_ID = new Map(ABILITY_DEFS.map((def) => [def.id, def]));

async function executeDirectEffect(
  def: AbilityDef,
  card: HeroAbility,
  caster?: Enemy,
  epoch = currentResolutionEpoch(),
): Promise<void> {
  const actor = caster ?? state.hero;
  const side = caster ? 'enemy' : 'player';
  const casterId = caster ? caster.id : 'hero';

  if (def.color === 'cactus') {
    SoundFX.heal();
    const heal = powerAmount(actor.maxHp * (def.healFraction ?? 0), actor.abilityMult);
    const { restored } = healActor(actor, heal, { cardId: card.id });
    spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${restored} HP`, 'text-emerald-300');
    if (caster) renderEnemies();
    else renderHeroHUD();
    return;
  }

  if (def.color === 'tonic') {
    SoundFX.shield();
    const shield = powerAmount(def.shield ?? 0, actor.abilityMult);
    actor.shield += shield;
    actor.status.shieldSource = card.id;
    emitCombatEffect({ type: 'shield', side, casterId, cardId: card.id, granted: shield });
    const guard = def.guard ?? 0;
    if (guard > 0) {
      actor.status.guard = Math.max(actor.status.guard, guard);
      actor.status.guardSource = card.id;
      emitCombatEffect({ type: 'status', side, casterId, targetId: casterId, cardId: card.id, status: 'guard', amount: guard, duration: 1 });
    }
    spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${shield} SHD · ${Math.round(guard * 100)}% GUARD`, 'text-sky-300');
    if (caster) renderEnemies();
    else renderHeroHUD();
    return;
  }

  if (def.color === 'star') {
    SoundFX.status();
    if (def.strength) {
      const strength = powerAmount(def.strength, actor.abilityMult);
      actor.status.strength = Math.max(actor.status.strength, strength);
      actor.status.strengthSource = card.id;
      emitCombatEffect({ type: 'status', side, casterId, targetId: casterId, cardId: card.id, status: 'strength', amount: strength, duration: 1 });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${strength} ATK NEXT`, 'text-fuchsia-300');
    }
    if (def.repeat) {
      actor.status.repeat = true;
      actor.status.repeatSource = card.id;
      emitCombatEffect({ type: 'status', side, casterId, targetId: casterId, cardId: card.id, status: 'repeat', amount: 2, duration: 1 });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', 'REPEAT NEXT', 'text-fuchsia-300');
    }
    if (def.bleedDamage && def.bleedAttacks) {
      const target = caster ? state.hero : getTargetEnemy();
      if (target && target.hp > 0) {
        const targetIsHero = 'bountyHealPct' in target;
        const targetId = targetIsHero ? 'hero' : target.id;
        const bleedDamage = powerAmount(def.bleedDamage, actor.abilityMult);
        const weakAmount = powerAmount(def.weakAmount ?? 0, actor.abilityMult);
        target.status.bleedDamage = Math.max(target.status.bleedDamage, bleedDamage);
        target.status.bleedAttacks = Math.max(target.status.bleedAttacks, def.bleedAttacks);
        target.status.bleedSource = card.id;
        target.status.weakAmount = Math.max(target.status.weakAmount, weakAmount);
        target.status.weakTurns = Math.max(target.status.weakTurns, def.weakTurns ?? 0);
        target.status.weakSource = card.id;
        emitCombatEffect({ type: 'status', side, casterId, targetId, cardId: card.id, status: 'bleed', amount: bleedDamage, duration: def.bleedAttacks });
        emitCombatEffect({ type: 'status', side, casterId, targetId, cardId: card.id, status: 'weak', amount: weakAmount, duration: def.weakTurns ?? 0 });
        spawnFloatText(targetIsHero ? 'hero-stage' : `enemy-wrap-${target.id}`, `BLEED +${bleedDamage} · WEAK −${weakAmount}`, 'text-purple-300');
      }
    }
    if (caster) renderEnemies();
    else {
      renderHeroHUD();
      renderEnemies();
    }
    return;
  }

  SoundFX.boom();
  showCallout(`${def.name}!`, 'text-orange-300');
  if (def.blastSize) {
    await destroyRandomArea(def.blastSize, epoch, {
      caster: actor,
      cardId: card.id,
      blastSkullDamage: def.blastSkullDamage,
      blastOtherDamage: def.blastOtherDamage,
    });
  }
}

export function createAbility(id: string): HeroAbility {
  const def = ABILITY_BY_ID.get(id);
  if (!def) throw new Error(`Unknown power ID: ${id}`);
  const style = COLOR_STYLES[def.color];
  const card: HeroAbility = {
    id: def.id,
    name: def.name,
    color: def.color,
    tier: def.tier,
    current: 0,
    max: def.max,
    bgClass: style.bgClass,
    barClass: style.barClass,
    icon: powerIcon(def.id),
    desc: def.desc,
    enemyDesc: def.enemyDesc,
    scaling: { ...def },
    execute: async ({ caster } = {}) => {
      const epoch = currentResolutionEpoch();
      if (caster) await triggerEnemyCast(caster, `${def.name}!`);
      else await triggerHeroCast(card.id, `${def.name}!`);
      if (epoch !== currentResolutionEpoch()) return;
      await executeDirectEffect(def, card, caster, epoch);
    },
  };
  return card;
}

export function getAllAbilities(): HeroAbility[] {
  return ABILITY_DEFS.map(({ id }) => createAbility(id));
}

export function createStarterAbilities(): HeroAbility[] {
  return [createAbility(STARTER_POWER_ID)];
}

export function sampleTargetTier(): AbilityTier {
  const roll = draw('power');
  if (roll < POWER_DRAFT_TIER_WEIGHTS[1]) return 1;
  if (roll < POWER_DRAFT_TIER_WEIGHTS[1] + POWER_DRAFT_TIER_WEIGHTS[2]) return 2;
  return 3;
}

export function legalPowerSlots(cards: readonly Pick<HeroAbility, 'color'>[], color: AbilityColor): number[] {
  const matching = cards.findIndex(card => card.color === color);
  if (matching >= 0) return [matching];
  return cards.length < MAX_HERO_POWERS ? [cards.length] : cards.map((_, index) => index);
}

function uniqueTiers(first: AbilityTier): AbilityTier[] {
  return [first, ...([1, 2, 3] as AbilityTier[]).filter((tier) => tier !== first)];
}

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(draw('power') * items.length)];
}

export interface DraftRollOptions {
  excludeIds?: readonly string[];
}

export function rollPowerDraftChoices(
  ownedAbilities: HeroAbility[],
  options: DraftRollOptions = {},
): HeroAbility[] {
  const ownedIds = new Set(ownedAbilities.map(({ id }) => id));
  const priorIds = new Set(options.excludeIds ?? []);
  const colors = [...ABILITY_COLORS];
  for (let i = colors.length - 1; i > 0; i--) {
    const j = Math.floor(draw('power') * (i + 1));
    [colors[i], colors[j]] = [colors[j], colors[i]];
  }

  const chosenColors = colors.slice(0, 3);
  const screenIds = new Set<string>();
  const choices: HeroAbility[] = [];

  for (const color of chosenColors) {
    const rolledTier = sampleTargetTier();
    const tiers = uniqueTiers(rolledTier);
    let picked: AbilityDef | undefined;

    for (const relaxPrior of [false, true]) {
      for (const tier of tiers) {
        const pool = ABILITY_DEFS.filter((def) =>
          def.color === color &&
          def.tier === tier &&
          !ownedIds.has(def.id) &&
          !screenIds.has(def.id) &&
          (relaxPrior || !priorIds.has(def.id)),
        );
        if (pool.length > 0) {
          picked = pickRandom(pool);
          break;
        }
      }
      if (picked) break;
    }

    if (!picked) continue;
    screenIds.add(picked.id);
    choices.push(createAbility(picked.id));
  }
  return choices;
}

export function isValidDraftScreen(cards: readonly HeroAbility[], owned: readonly HeroAbility[]): boolean {
  if (cards.length !== 3) return false;
  if (new Set(cards.map((card) => card.color)).size !== 3) return false;
  if (new Set(cards.map((card) => card.id)).size !== 3) return false;
  const ownedIds = new Set(owned.map((card) => card.id));
  return cards.every((card) => !ownedIds.has(card.id) && legalPowerSlots(owned, card.color).length > 0);
}

export function sameDraftScreen(a: readonly HeroAbility[], b: readonly HeroAbility[]): boolean {
  return a.length === b.length && a.every((card, index) => card.id === b[index]?.id);
}
