import { draw } from '../engine/random';
import { powerAmount } from '../engine/power-amount';
import { powerIcon } from '../graphics/powers';
import { SoundFX } from '../audio/sound-fx';
import {
  dealDamageToEnemy,
  dealDamageToHero,
  destroyRandomArea,
  detonateSkulls,
  healActor,
} from '../engine/actions';
import { emitCombatEffect } from '../engine/effects';
import { currentResolutionEpoch, getTargetEnemy, state, wait } from '../engine/state';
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

export const STARTER_POWER_ID = 'dynamite_t1';

export interface AbilityDef extends DirectScaling {
  id: string;
  name: string;
  color: AbilityColor;
  tier: AbilityTier;
  max: number;
  desc: string;
  enemyDesc: string;
}

// 14 abilities × 3 tiers = 42 cards. Values are the approved #30 proposal:
// ATK-scaled Red damage, single-target Blue damage, stackable smaller shields,
// and split percentage Purple statuses. Hero and outlaw cards share one catalog.
const ABILITY_DEFS: AbilityDef[] = [
  // ==================== RED: ATK-SCALED DAMAGE ====================
  {
    id: 'dynamite_t1',
    name: 'DYNAMITE',
    color: 'dynamite',
    tier: 1,
    max: 7,
    blastSize: 2,
    blastSkullFraction: 0.15,
    blastOtherFraction: 0.05,
    desc: 'Blasts the 2×2 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn.',
    enemyDesc: 'Blasts the 2×2 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to you. Captures charge the outlaw team without a skull shot or extra turn.',
  },
  {
    id: 'dynamite_t2',
    name: 'DYNAMITE',
    color: 'dynamite',
    tier: 2,
    max: 11,
    blastSize: 3,
    blastSkullFraction: 0.15,
    blastOtherFraction: 0.05,
    desc: 'Blasts the 3×3 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn.',
    enemyDesc: 'Blasts the 3×3 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to you. Captures charge the outlaw team without a skull shot or extra turn.',
  },
  {
    id: 'dynamite_t3',
    name: 'DYNAMITE',
    color: 'dynamite',
    tier: 3,
    max: 16,
    blastSize: 4,
    blastSkullFraction: 0.15,
    blastOtherFraction: 0.05,
    desc: 'Blasts the 4×4 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to every living outlaw. Captures charge equipped colours and collect Gold, without a skull shot or extra turn.',
    enemyDesc: 'Blasts the 4×4 area with the most skulls. Deals 15% of ATK per captured skull and 5% per other captured tile to you. Captures charge the outlaw team without a skull shot or extra turn.',
  },
  {
    id: 'skull_explosion_t1',
    name: 'SKULL EXPLOSION',
    color: 'dynamite',
    tier: 1,
    max: 6,
    skullExplosionBaseFraction: 0.4,
    skullExplosionPerSkullFraction: 0.2,
    skullExplosionMaxSkulls: 2,
    desc: 'Detonates up to 2 skulls on the board and deals 40% of ATK to the focused outlaw, plus 20% of ATK per detonated skull. Fires even with zero skulls. Detonated skulls are not regular attacks.',
    enemyDesc: 'Detonates up to 2 skulls on the board and deals 40% of ATK to you, plus 20% of ATK per detonated skull. Fires even with zero skulls.',
  },
  {
    id: 'skull_explosion_t2',
    name: 'SKULL EXPLOSION',
    color: 'dynamite',
    tier: 2,
    max: 9,
    skullExplosionBaseFraction: 0.6,
    skullExplosionPerSkullFraction: 0.2,
    skullExplosionMaxSkulls: 3,
    desc: 'Detonates up to 3 skulls on the board and deals 60% of ATK to the focused outlaw, plus 20% of ATK per detonated skull. Fires even with zero skulls. Detonated skulls are not regular attacks.',
    enemyDesc: 'Detonates up to 3 skulls on the board and deals 60% of ATK to you, plus 20% of ATK per detonated skull. Fires even with zero skulls.',
  },
  {
    id: 'skull_explosion_t3',
    name: 'SKULL EXPLOSION',
    color: 'dynamite',
    tier: 3,
    max: 12,
    skullExplosionBaseFraction: 0.8,
    skullExplosionPerSkullFraction: 0.2,
    skullExplosionMaxSkulls: 4,
    desc: 'Detonates up to 4 skulls on the board and deals 80% of ATK to the focused outlaw, plus 20% of ATK per detonated skull. Fires even with zero skulls. Detonated skulls are not regular attacks.',
    enemyDesc: 'Detonates up to 4 skulls on the board and deals 80% of ATK to you, plus 20% of ATK per detonated skull. Fires even with zero skulls.',
  },
  {
    id: 'chain_reaction_t1',
    name: 'CHAIN REACTION',
    color: 'dynamite',
    tier: 1,
    max: 6,
    chainHits: 2,
    chainHitFraction: 0.6,
    desc: 'Hits 2 times for 60% of ATK each. Each hit strikes a random living outlaw; repeats are allowed and one survivor takes every remaining hit.',
    enemyDesc: 'Hits 2 times for 60% of ATK each. Each hit strikes a random target; repeats are allowed.',
  },
  {
    id: 'chain_reaction_t2',
    name: 'CHAIN REACTION',
    color: 'dynamite',
    tier: 2,
    max: 8,
    chainHits: 3,
    chainHitFraction: 0.6,
    desc: 'Hits 3 times for 60% of ATK each. Each hit strikes a random living outlaw; repeats are allowed and one survivor takes every remaining hit.',
    enemyDesc: 'Hits 3 times for 60% of ATK each. Each hit strikes a random target; repeats are allowed.',
  },
  {
    id: 'chain_reaction_t3',
    name: 'CHAIN REACTION',
    color: 'dynamite',
    tier: 3,
    max: 11,
    chainHits: 4,
    chainHitFraction: 0.6,
    desc: 'Hits 4 times for 60% of ATK each. Each hit strikes a random living outlaw; repeats are allowed and one survivor takes every remaining hit.',
    enemyDesc: 'Hits 4 times for 60% of ATK each. Each hit strikes a random target; repeats are allowed.',
  },

  // ==================== BLUE: SINGLE-TARGET DAMAGE ====================
  {
    id: 'snap_shot_t1',
    name: 'SNAP SHOT',
    color: 'tonic',
    tier: 1,
    max: 5,
    hitFraction: 0.55,
    desc: 'Deals 55% of ATK to one outlaw.',
    enemyDesc: 'Deals 55% of ATK to you.',
  },
  {
    id: 'snap_shot_t2',
    name: 'SNAP SHOT',
    color: 'tonic',
    tier: 2,
    max: 7,
    hitFraction: 0.85,
    desc: 'Deals 85% of ATK to one outlaw.',
    enemyDesc: 'Deals 85% of ATK to you.',
  },
  {
    id: 'snap_shot_t3',
    name: 'SNAP SHOT',
    color: 'tonic',
    tier: 3,
    max: 9,
    hitFraction: 1.2,
    desc: 'Deals 120% of ATK to one outlaw.',
    enemyDesc: 'Deals 120% of ATK to you.',
  },
  {
    id: 'deadeye_t1',
    name: 'DEADEYE',
    color: 'tonic',
    tier: 1,
    max: 6,
    hitFraction: 0.6,
    bypassShield: true,
    desc: 'Deals 60% of ATK to one outlaw, bypassing Shield.',
    enemyDesc: 'Deals 60% of ATK to you, bypassing Shield.',
  },
  {
    id: 'deadeye_t2',
    name: 'DEADEYE',
    color: 'tonic',
    tier: 2,
    max: 8,
    hitFraction: 0.9,
    bypassShield: true,
    desc: 'Deals 90% of ATK to one outlaw, bypassing Shield.',
    enemyDesc: 'Deals 90% of ATK to you, bypassing Shield.',
  },
  {
    id: 'deadeye_t3',
    name: 'DEADEYE',
    color: 'tonic',
    tier: 3,
    max: 10,
    hitFraction: 1.2,
    bypassShield: true,
    desc: 'Deals 120% of ATK to one outlaw, bypassing Shield.',
    enemyDesc: 'Deals 120% of ATK to you, bypassing Shield.',
  },
  {
    id: 'high_noon_t1',
    name: 'HIGH NOON',
    color: 'tonic',
    tier: 1,
    max: 7,
    hitFraction: 0.65,
    finisherBonusFraction: 0.5,
    finisherBelowFraction: 0.5,
    desc: 'Deals 65% of ATK to one outlaw, plus 50% more damage when the target is below half HP.',
    enemyDesc: 'Deals 65% of ATK to you, plus 50% more damage when you are below half HP.',
  },
  {
    id: 'high_noon_t2',
    name: 'HIGH NOON',
    color: 'tonic',
    tier: 2,
    max: 10,
    hitFraction: 1.0,
    finisherBonusFraction: 0.5,
    finisherBelowFraction: 0.5,
    desc: 'Deals 100% of ATK to one outlaw, plus 50% more damage when the target is below half HP.',
    enemyDesc: 'Deals 100% of ATK to you, plus 50% more damage when you are below half HP.',
  },
  {
    id: 'high_noon_t3',
    name: 'HIGH NOON',
    color: 'tonic',
    tier: 3,
    max: 13,
    hitFraction: 1.45,
    finisherBonusFraction: 0.5,
    finisherBelowFraction: 0.5,
    desc: 'Deals 145% of ATK to one outlaw, plus 50% more damage when the target is below half HP.',
    enemyDesc: 'Deals 145% of ATK to you, plus 50% more damage when you are below half HP.',
  },

  // ==================== GREEN: HEALING OR PROTECTION ====================
  {
    id: 'heal_t1',
    name: 'HEAL',
    color: 'cactus',
    tier: 1,
    max: 7,
    healFraction: 0.08,
    desc: 'Restores 8% of maximum HP to the caster.',
    enemyDesc: 'Restores 8% of maximum HP to the caster.',
  },
  {
    id: 'heal_t2',
    name: 'HEAL',
    color: 'cactus',
    tier: 2,
    max: 10,
    healFraction: 0.14,
    desc: 'Restores 14% of maximum HP to the caster.',
    enemyDesc: 'Restores 14% of maximum HP to the caster.',
  },
  {
    id: 'heal_t3',
    name: 'HEAL',
    color: 'cactus',
    tier: 3,
    max: 13,
    healFraction: 0.2,
    desc: 'Restores 20% of maximum HP to the caster.',
    enemyDesc: 'Restores 20% of maximum HP to the caster.',
  },
  {
    id: 'regeneration_t1',
    name: 'REGENERATION',
    color: 'cactus',
    tier: 1,
    max: 5,
    regenFraction: 0.03,
    regenTurns: 3,
    desc: 'Restores 3% of maximum HP at the start of each of the caster’s next 3 turns.',
    enemyDesc: 'Restores 3% of maximum HP at the start of each of the caster’s next 3 turns.',
  },
  {
    id: 'regeneration_t2',
    name: 'REGENERATION',
    color: 'cactus',
    tier: 2,
    max: 8,
    regenFraction: 0.05,
    regenTurns: 3,
    desc: 'Restores 5% of maximum HP at the start of each of the caster’s next 3 turns.',
    enemyDesc: 'Restores 5% of maximum HP at the start of each of the caster’s next 3 turns.',
  },
  {
    id: 'regeneration_t3',
    name: 'REGENERATION',
    color: 'cactus',
    tier: 3,
    max: 12,
    regenFraction: 0.08,
    regenTurns: 3,
    desc: 'Restores 8% of maximum HP at the start of each of the caster’s next 3 turns.',
    enemyDesc: 'Restores 8% of maximum HP at the start of each of the caster’s next 3 turns.',
  },
  {
    id: 'shield_t1',
    name: 'SHIELD',
    color: 'cactus',
    tier: 1,
    max: 7,
    shieldFraction: 0.05,
    desc: 'Adds 5% of maximum HP as Shield. Shield stacks within an encounter and expires at the end of the fight.',
    enemyDesc: 'Adds 5% of maximum HP as Shield, stacking within the encounter.',
  },
  {
    id: 'shield_t2',
    name: 'SHIELD',
    color: 'cactus',
    tier: 2,
    max: 10,
    shieldFraction: 0.08,
    desc: 'Adds 8% of maximum HP as Shield. Shield stacks within an encounter and expires at the end of the fight.',
    enemyDesc: 'Adds 8% of maximum HP as Shield, stacking within the encounter.',
  },
  {
    id: 'shield_t3',
    name: 'SHIELD',
    color: 'cactus',
    tier: 3,
    max: 12,
    shieldFraction: 0.12,
    desc: 'Adds 12% of maximum HP as Shield. Shield stacks within an encounter and expires at the end of the fight.',
    enemyDesc: 'Adds 12% of maximum HP as Shield, stacking within the encounter.',
  },
  {
    id: 'guard_t1',
    name: 'GUARD',
    color: 'cactus',
    tier: 1,
    max: 5,
    guard: 0.35,
    guardHits: 2,
    desc: 'Reduces the next 2 incoming hits by 35%. Guard applies before Shield.',
    enemyDesc: 'Reduces the next 2 hits you land by 35%.',
  },
  {
    id: 'guard_t2',
    name: 'GUARD',
    color: 'cactus',
    tier: 2,
    max: 8,
    guard: 0.55,
    guardHits: 2,
    desc: 'Reduces the next 2 incoming hits by 55%. Guard applies before Shield.',
    enemyDesc: 'Reduces the next 2 hits you land by 55%.',
  },
  {
    id: 'guard_t3',
    name: 'GUARD',
    color: 'cactus',
    tier: 3,
    max: 10,
    guard: 0.75,
    guardHits: 2,
    desc: 'Reduces the next 2 incoming hits by 75%. Guard applies before Shield.',
    enemyDesc: 'Reduces the next 2 hits you land by 75%.',
  },

  // ==================== PURPLE: STATUS EFFECTS ====================
  {
    id: 'bleed_t1',
    name: 'BLEED',
    color: 'star',
    tier: 1,
    max: 3,
    bleedFraction: 0.15,
    bleedAttacks: 3,
    desc: 'The focused outlaw takes +15% damage on the next 3 hits it receives.',
    enemyDesc: 'You take +15% damage on the next 3 hits you receive.',
  },
  {
    id: 'bleed_t2',
    name: 'BLEED',
    color: 'star',
    tier: 2,
    max: 5,
    bleedFraction: 0.25,
    bleedAttacks: 3,
    desc: 'The focused outlaw takes +25% damage on the next 3 hits it receives.',
    enemyDesc: 'You take +25% damage on the next 3 hits you receive.',
  },
  {
    id: 'bleed_t3',
    name: 'BLEED',
    color: 'star',
    tier: 3,
    max: 7,
    bleedFraction: 0.4,
    bleedAttacks: 3,
    desc: 'The focused outlaw takes +40% damage on the next 3 hits it receives.',
    enemyDesc: 'You take +40% damage on the next 3 hits you receive.',
  },
  {
    id: 'strength_t1',
    name: 'STRENGTH',
    color: 'star',
    tier: 1,
    max: 3,
    strength: 0.3,
    desc: 'The caster’s next attack deals +30% damage to every target it hits.',
    enemyDesc: 'The caster’s next attack deals +30% damage.',
  },
  {
    id: 'strength_t2',
    name: 'STRENGTH',
    color: 'star',
    tier: 2,
    max: 5,
    strength: 0.55,
    desc: 'The caster’s next attack deals +55% damage to every target it hits.',
    enemyDesc: 'The caster’s next attack deals +55% damage.',
  },
  {
    id: 'strength_t3',
    name: 'STRENGTH',
    color: 'star',
    tier: 3,
    max: 7,
    strength: 0.85,
    desc: 'The caster’s next attack deals +85% damage to every target it hits.',
    enemyDesc: 'The caster’s next attack deals +85% damage.',
  },
  {
    id: 'double_attack_t1',
    name: 'DOUBLE ATTACK',
    color: 'star',
    tier: 1,
    max: 5,
    doubleAttack: 0.5,
    desc: 'The caster’s next attack hits the same target again for 50% of the original hit.',
    enemyDesc: 'The caster’s next attack hits the same target again for 50% of the original hit.',
  },
  {
    id: 'double_attack_t2',
    name: 'DOUBLE ATTACK',
    color: 'star',
    tier: 2,
    max: 7,
    doubleAttack: 0.75,
    desc: 'The caster’s next attack hits the same target again for 75% of the original hit.',
    enemyDesc: 'The caster’s next attack hits the same target again for 75% of the original hit.',
  },
  {
    id: 'double_attack_t3',
    name: 'DOUBLE ATTACK',
    color: 'star',
    tier: 3,
    max: 9,
    doubleAttack: 1.0,
    desc: 'The caster’s next attack hits the same target again for 100% of the original hit.',
    enemyDesc: 'The caster’s next attack hits the same target again for 100% of the original hit.',
  },
  {
    id: 'weak_t1',
    name: 'WEAK',
    color: 'star',
    tier: 1,
    max: 3,
    weakFraction: 0.2,
    weakTurns: 2,
    desc: 'The focused outlaw deals 20% less damage for its next 2 turns.',
    enemyDesc: 'You deal 20% less damage for your next 2 turns.',
  },
  {
    id: 'weak_t2',
    name: 'WEAK',
    color: 'star',
    tier: 2,
    max: 5,
    weakFraction: 0.35,
    weakTurns: 2,
    desc: 'The focused outlaw deals 35% less damage for its next 2 turns.',
    enemyDesc: 'You deal 35% less damage for your next 2 turns.',
  },
  {
    id: 'weak_t3',
    name: 'WEAK',
    color: 'star',
    tier: 3,
    max: 7,
    weakFraction: 0.5,
    weakTurns: 2,
    desc: 'The focused outlaw deals 50% less damage for its next 2 turns.',
    enemyDesc: 'You deal 50% less damage for your next 2 turns.',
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
  const mult = actor.abilityMult;
  const atk = actor.atk;

  // ---------- RED: Dynamite (most-skull area capture) ----------
  if (def.blastSize) {
    SoundFX.boom();
    showCallout(`${def.name}!`, 'text-orange-300');
    await destroyRandomArea(def.blastSize, epoch, {
      caster: actor,
      cardId: card.id,
      blastSkullFraction: def.blastSkullFraction,
      blastOtherFraction: def.blastOtherFraction,
    });
    return;
  }

  // ---------- RED: Skull Explosion (guaranteed base + per detonated skull) ----------
  if (def.skullExplosionBaseFraction !== undefined) {
    SoundFX.boom();
    showCallout(`${def.name}!`, 'text-orange-300');
    const maxSkulls = def.skullExplosionMaxSkulls ?? 0;
    const skulls = await detonateSkulls(maxSkulls, epoch);
    if (epoch !== currentResolutionEpoch()) return;
    const capped = skulls >= maxSkulls;
    emitCombatEffect({
      type: 'detonate', side, casterId, cardId: card.id, skulls, capped,
    });
    const fraction = def.skullExplosionBaseFraction + skulls * (def.skullExplosionPerSkullFraction ?? 0);
    const damage = powerAmount(atk * fraction, mult);
    if (caster) {
      dealDamageToHero(damage, { origin: 'power', caster, cardId: card.id });
      spawnFloatText('hero-stage', `${damage} DMG`, 'text-orange-300');
    } else {
      const target = getTargetEnemy();
      if (target && target.hp > 0) {
        spawnFloatText(`enemy-wrap-${target.id}`, `${damage} DMG`, 'text-orange-300');
        dealDamageToEnemy(target, damage, { origin: 'power', caster: actor, cardId: card.id });
      }
    }
    return;
  }

  // ---------- RED: Chain Reaction (random living targets, repeats allowed) ----------
  if (def.chainHits) {
    SoundFX.boom();
    showCallout(`${def.name}!`, 'text-orange-300');
    const hits = def.chainHits;
    const strengthBuff = { ...actor.status };
    for (let i = 0; i < hits; i++) {
      if (epoch !== currentResolutionEpoch()) return;
      const damage = powerAmount(atk * (def.chainHitFraction ?? 0), mult);
      if (caster) {
        if (state.hero.hp <= 0) break;
        dealDamageToHero(damage, { origin: 'power', strengthBuff, caster, cardId: card.id });
      } else {
        const living = state.enemies.filter((enemy) => enemy.hp > 0);
        if (living.length === 0) break;
        const pick = living[Math.floor(draw('chain') * living.length)];
        dealDamageToEnemy(pick, damage, { origin: 'power', strengthBuff, caster: actor, cardId: card.id });
      }
      await wait(200);
      if (epoch !== currentResolutionEpoch()) return;
    }
    return;
  }

  // ---------- BLUE: single-target damage ----------
  if (def.hitFraction) {
    SoundFX.gunshot();
    let amount = atk * def.hitFraction;
    const below = (def.finisherBelowFraction ?? 0) > 0;
    if (caster) {
      const target = state.hero;
      if (below && target.hp < target.maxHp * (def.finisherBelowFraction ?? 0)) amount *= 1 + (def.finisherBonusFraction ?? 0);
      const damage = powerAmount(amount, mult);
      dealDamageToHero(damage, { origin: 'power', caster, cardId: card.id, ...(def.bypassShield ? { bypassShield: true } : {}) });
      spawnFloatText('hero-stage', `${damage} DMG`, 'text-sky-300');
    } else {
      const target = getTargetEnemy();
      if (target && target.hp > 0) {
        if (below && target.hp < target.maxHp * (def.finisherBelowFraction ?? 0)) amount *= 1 + (def.finisherBonusFraction ?? 0);
        const damage = powerAmount(amount, mult);
        dealDamageToEnemy(target, damage, { origin: 'power', caster: actor, cardId: card.id, ...(def.bypassShield ? { bypassShield: true } : {}) });
        spawnFloatText(`enemy-wrap-${target.id}`, `${damage} DMG`, 'text-sky-300');
      }
    }
    return;
  }

  // ---------- GREEN: healing or protection ----------
  if (def.color === 'cactus') {
    if (def.healFraction) {
      SoundFX.heal();
      const heal = powerAmount(actor.maxHp * def.healFraction, mult);
      const { restored } = healActor(actor, heal, { cardId: card.id });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${restored} HP`, 'text-emerald-300');
    } else if (def.regenFraction) {
      SoundFX.heal();
      actor.status.regenFraction = def.regenFraction * mult;
      actor.status.regenTurns = def.regenTurns ?? 3;
      actor.status.regenSource = card.id;
      emitCombatEffect({
        type: 'status', side, casterId, targetId: casterId, cardId: card.id,
        status: 'regen', amount: actor.status.regenFraction, duration: actor.status.regenTurns,
      });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `REGEN ${Math.round((def.regenFraction * mult) * 100)}% ×${def.regenTurns ?? 3}`, 'text-emerald-300');
    } else if (def.shieldFraction) {
      SoundFX.shield();
      const shield = powerAmount(actor.maxHp * def.shieldFraction, mult);
      actor.shield += shield;
      actor.status.shieldSource = card.id;
      emitCombatEffect({ type: 'shield', side, casterId, cardId: card.id, granted: shield });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${shield} SHD`, 'text-emerald-300');
    } else if (def.guard) {
      SoundFX.shield();
      actor.status.guard = Math.max(actor.status.guard, def.guard);
      actor.status.guardHits = Math.max(actor.status.guardHits, def.guardHits ?? 2);
      actor.status.guardSource = card.id;
      emitCombatEffect({
        type: 'status', side, casterId, targetId: casterId, cardId: card.id,
        status: 'guard', amount: def.guard, duration: def.guardHits ?? 2,
      });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `${Math.round(def.guard * 100)}% GUARD ×${def.guardHits ?? 2}`, 'text-emerald-300');
    }
    if (caster) renderEnemies();
    else renderHeroHUD();
    return;
  }

  // ---------- PURPLE: status effects ----------
  if (def.color === 'star') {
    SoundFX.status();
    const target = def.strength || def.doubleAttack ? actor : (caster ? state.hero : getTargetEnemy());
    if (def.strength) {
      actor.status.strength = def.strength * mult;
      actor.status.strengthSource = card.id;
      emitCombatEffect({
        type: 'status', side, casterId, targetId: casterId, cardId: card.id,
        status: 'strength', amount: actor.status.strength, duration: 1,
      });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${Math.round(def.strength * 100)}% NEXT`, 'text-fuchsia-300');
    }
    if (def.doubleAttack) {
      actor.status.doubleAttack = def.doubleAttack * mult;
      actor.status.doubleAttackSource = card.id;
      emitCombatEffect({
        type: 'status', side, casterId, targetId: casterId, cardId: card.id,
        status: 'doubleAttack', amount: actor.status.doubleAttack, duration: 1,
      });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `DOUBLE ${Math.round(def.doubleAttack * 100)}%`, 'text-fuchsia-300');
    }
    if (target && target.hp > 0) {
      const targetIsHero = 'bountyHealPct' in target;
      const targetId = targetIsHero ? 'hero' : target.id;
      if (def.bleedFraction && def.bleedAttacks) {
        // Reapplication refreshes the status to the new card's values.
        target.status.bleedFraction = def.bleedFraction * mult;
        target.status.bleedAttacks = def.bleedAttacks;
        target.status.bleedSource = card.id;
        emitCombatEffect({
          type: 'status', side, casterId, targetId, cardId: card.id,
          status: 'bleed', amount: target.status.bleedFraction, duration: def.bleedAttacks,
        });
        spawnFloatText(targetIsHero ? 'hero-stage' : `enemy-wrap-${target.id}`, `BLEED +${Math.round(def.bleedFraction * 100)}% ×${def.bleedAttacks}`, 'text-purple-300');
      }
      if (def.weakFraction && def.weakTurns) {
        target.status.weakFraction = def.weakFraction * mult;
        target.status.weakTurns = def.weakTurns;
        target.status.weakSource = card.id;
        emitCombatEffect({
          type: 'status', side, casterId, targetId, cardId: card.id,
          status: 'weak', amount: target.status.weakFraction, duration: def.weakTurns,
        });
        spawnFloatText(targetIsHero ? 'hero-stage' : `enemy-wrap-${target.id}`, `WEAK −${Math.round(def.weakFraction * 100)}% ×${def.weakTurns}T`, 'text-purple-300');
      }
    }
    if (caster) renderEnemies();
    else {
      renderHeroHUD();
      renderEnemies();
    }
    return;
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
