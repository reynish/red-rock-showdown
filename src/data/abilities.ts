import { powerIcon } from '../graphics/powers';
import { SoundFX } from '../audio/sound-fx';
import { dealDamageToEnemy, dealDamageToHero, destroyRandomArea } from '../engine/actions';
import { applyDuelBoost, armPendingHitBoost, currentResolutionEpoch, getTargetEnemy, state } from '../engine/state';
import { MAX_HERO_POWERS } from '../types';
import type { AbilityColor, AbilityTier, Enemy, HeroAbility, PowerBoost, PowerSupport } from '../types';
import { showCallout, spawnFloatText, triggerEnemyCast, triggerHeroCast } from '../ui/fx';
import { renderAbilityTray, renderEnemies, renderHeroHUD } from '../ui/hud';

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

export const POWER_DRAFT_TIER_WEIGHTS: Readonly<Record<AbilityTier, number>> = { 1: 0.60, 2: 0.30, 3: 0.10 };
export const POWER_SUPPORT_BONUSES: Readonly<Record<AbilityTier, number>> = { 1: 0.10, 2: 0.15, 3: 0.22 };

function powerBonuses(caster?: Enemy): Record<AbilityColor, number> {
  return caster ? state.enemyPowerBonuses : state.hero.powerBonuses;
}

interface DirectEffect {
  id: string;
  name: string;
  color: AbilityColor;
  tier: AbilityTier;
  max: number;
  desc: string;
  damage?: number;
  healFraction?: number;
  shield?: number;
  spillDamage?: number;
  allyCharge?: number;
  blastSize?: 2 | 3;
}

const DIRECT_EFFECTS: DirectEffect[] = [
  // ==================== TIER 1 (6–7 gems) ====================
  {
    id: 'snap_shot',
    name: 'SNAP SHOT',
    color: 'gold',
    tier: 1,
    max: 6,
    desc: 'Quick revolver shot dealing 1.65× ATK damage to the focused outlaw.',
    damage: 1.65,
  },
  {
    id: 'spur_jab',
    name: 'SPUR JAB',
    color: 'star',
    tier: 1,
    max: 7,
    desc: 'Deals 0.9× ATK damage to target and grants +1 EXTRA TURN!',
    damage: 0.9,
  },
  {
    id: 'dust_cloak',
    name: 'DUST CLOAK',
    color: 'cactus',
    tier: 1,
    max: 6,
    desc: 'Restores 12% Max HP and grants 18 Shield.',
    healFraction: 0.12,
    shield: 18,
  },
  {
    id: 'sawed_off',
    name: 'SAWED-OFF',
    color: 'tonic',
    tier: 1,
    max: 7,
    desc: 'Short-barrel blast hitting ALL living outlaws for 0.95× ATK damage.',
    damage: 0.95,
  },
  {
    id: 'firecracker',
    name: 'FIRECRACKER',
    color: 'dynamite',
    tier: 1,
    max: 7,
    desc: 'Deals 1.2× ATK damage to target and blasts a 2×2 area on the board.',
    damage: 1.2,
    blastSize: 2,
  },

  // ==================== TIER 2 (10–11 gems) ====================
  {
    id: 'deadeye',
    name: 'DEADEYE',
    color: 'gold',
    tier: 2,
    max: 11,
    desc: 'Focused rifle shot dealing 2.6× ATK damage to the target outlaw.',
    damage: 2.6,
  },
  {
    id: 'quickdraw',
    name: 'QUICK DRAW',
    color: 'star',
    tier: 2,
    max: 10,
    desc: 'Deals 1.45× ATK damage to target and grants +1 EXTRA TURN!',
    damage: 1.45,
  },
  {
    id: 'cover',
    name: 'TAKE COVER',
    color: 'cactus',
    tier: 2,
    max: 10,
    desc: 'Restores 22% Max HP and grants 35 Shield.',
    healFraction: 0.22,
    shield: 35,
  },
  {
    id: 'buckshot',
    name: 'BUCKSHOT',
    color: 'tonic',
    tier: 2,
    max: 11,
    desc: 'Wide shotgun spread hitting ALL living outlaws for 1.5× ATK damage.',
    damage: 1.5,
  },
  {
    id: 'dynamite_toss',
    name: 'DYNAMITE TOSS',
    color: 'dynamite',
    tier: 2,
    max: 11,
    desc: 'Deals 1.95× ATK damage to target and blasts a 3×3 area on the board.',
    damage: 1.95,
    blastSize: 3,
  },

  // ==================== TIER 3 (14–16 gems) ====================
  {
    id: 'high_noon',
    name: 'HIGH NOON',
    color: 'gold',
    tier: 3,
    max: 15,
    desc: 'Deals 3.8× ATK damage to target; if lethal, deals 1.5× ATK spillover to the next outlaw!',
    damage: 3.8,
    spillDamage: 1.5,
  },
  {
    id: 'desperado',
    name: 'DESPERADO',
    color: 'star',
    tier: 3,
    max: 15,
    desc: 'Deals 2.2× ATK damage, grants +1 EXTRA TURN, and adds +3 charge to other powers!',
    damage: 2.2,
    allyCharge: 3,
  },
  {
    id: 'ironclad_grit',
    name: 'IRONCLAD GRIT',
    color: 'cactus',
    tier: 3,
    max: 14,
    desc: 'Restores 38% Max HP and fortifies with 65 Shield.',
    healFraction: 0.38,
    shield: 65,
  },
  {
    id: 'gatling_volley',
    name: 'GATLING VOLLEY',
    color: 'tonic',
    tier: 3,
    max: 15,
    desc: 'Rains lead on ALL living outlaws for 2.35× ATK damage!',
    damage: 2.35,
  },
  {
    id: 'fan_hammer',
    name: 'FAN HAMMER',
    color: 'dynamite',
    tier: 3,
    max: 16,
    desc: 'Deals 2.9× ATK damage to target and blasts a 3×3 area on the board!',
    damage: 2.9,
    blastSize: 3,
  },
];

interface AbilityBlueprint {
  id: string;
  base: DirectEffect;
  hasDirectEffect: boolean;
  support: PowerSupport | null;
  boost: PowerBoost | null;
}

const ABILITY_COLORS = Object.keys(COLOR_STYLES) as AbilityColor[];
const BOOSTS: readonly PowerBoost[] = [
  { stat: 'nextAttack', amount: 0.5 },
  { stat: 'nextDefense', amount: 0.5 },
  { stat: 'abilityMult', amount: 0.20 },
  { stat: 'maxHp', amount: 30 },
];

const BOOST_NAMES: Record<PowerBoost['stat'], string> = {
  nextAttack: 'ATTACK', nextDefense: 'DEFENSE', abilityMult: 'POWER', maxHp: 'HEALTH',
};

// Preserve original catalog IDs so stored v1 checkpoints keep resolving.
const BOOST_ID_SUFFIX: Record<PowerBoost['stat'], string> = {
  nextAttack: 'atk', nextDefense: 'defense', abilityMult: 'abilityMult', maxHp: 'maxHp',
};

function describeBoost({ stat, amount }: PowerBoost): string {
  const pct = Math.round(amount * 100);
  switch (stat) {
    case 'nextAttack':
      return `First cast arms +${pct}% damage on the caster’s next outgoing hit (skulls or powers) after this cast, once per duel.`;
    case 'nextDefense':
      return `First cast arms -${pct}% damage on the caster’s next incoming hit (skulls or powers) after this cast, once per duel.`;
    case 'abilityMult':
      return `First cast grants the caster +${amount}× power multiplier for this duel.`;
    case 'maxHp':
      return `First cast grants the caster +${amount} current and maximum HP for this duel.`;
  }
}

// Keep the original directional support IDs, including those in enemy loadouts.
const ABILITY_BLUEPRINTS: AbilityBlueprint[] = DIRECT_EFFECTS.flatMap((base) => {
  const partners = ABILITY_COLORS.filter((target) => target !== base.color);
  const variants: AbilityBlueprint[] = partners.map((target, index) => ({
    id: `${base.id}_${target}`,
    base,
    hasDirectEffect: base.tier !== 1,
    support: { target, amount: POWER_SUPPORT_BONUSES[base.tier] },
    boost: base.tier === 3 ? BOOSTS[index] : null,
  }));

  if (base.tier === 1) {
    variants.unshift({ id: base.id, base, hasDirectEffect: true, support: null, boost: null });
    for (const boost of BOOSTS) {
      variants.push({
        id: `${base.id}_boost_${BOOST_ID_SUFFIX[boost.stat]}`,
        base, hasDirectEffect: false, support: null, boost,
      });
    }
  } else if (base.tier === 2) {
    // Rotate the extra variants so each combination covers all four stats.
    const index = ABILITY_COLORS.indexOf(base.color);
    const directBoost = BOOSTS[index % BOOSTS.length];
    const supportBoost = BOOSTS[(index + 1) % BOOSTS.length];
    const target = ABILITY_COLORS[(index + 1) % ABILITY_COLORS.length];
    variants.push({
      id: `${base.id}_boost_${BOOST_ID_SUFFIX[directBoost.stat]}`,
      base, hasDirectEffect: true, support: null, boost: directBoost,
    }, {
      id: `${base.id}_${target}_boost_${BOOST_ID_SUFFIX[supportBoost.stat]}`,
      base, hasDirectEffect: false, boost: supportBoost,
      support: { target, amount: POWER_SUPPORT_BONUSES[base.tier] },
    });
  }
  return variants;
});

const ABILITY_BY_ID = new Map(ABILITY_BLUEPRINTS.map((blueprint) => [blueprint.id, blueprint]));

const POWER_EFFECT_LABEL: Record<AbilityColor, string> = {
  gold: 'Gold power damage',
  star: 'Star power damage',
  cactus: 'Cactus power healing and Shield',
  tonic: 'Tonic power damage',
  dynamite: 'Dynamite power damage',
};

async function executeDirectEffect(
  base: DirectEffect,
  card: HeroAbility,
  caster?: Enemy,
  epoch = currentResolutionEpoch(),
): Promise<void> {
  const actor = caster ?? state.hero;
  const multiplier = actor.abilityMult * (1 + powerBonuses(caster)[base.color]);

  if (base.color === 'cactus') {
    SoundFX.heal();
    const heal = Math.round(actor.maxHp * (base.healFraction ?? 0) * multiplier);
    actor.hp = Math.min(actor.maxHp, actor.hp + heal);
    actor.shield += Math.round((base.shield ?? 0) * multiplier);
    spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${heal} HP`, 'text-emerald-300');
    if (caster) renderEnemies();
    else renderHeroHUD();
    return;
  }

  if (base.color === 'dynamite') SoundFX.boom();
  else SoundFX.gunshot();

  const damage = actor.atk * (base.damage ?? 0) * multiplier;
  if (caster) {
    dealDamageToHero(damage, actor);
  } else if (base.color === 'tonic') {
    for (const enemy of state.enemies) dealDamageToEnemy(enemy, damage, actor);
  } else {
    const target = getTargetEnemy();
    dealDamageToEnemy(target, damage, actor);
    if (base.spillDamage && target && target.hp <= 0) {
      dealDamageToEnemy(getTargetEnemy(), actor.atk * base.spillDamage * multiplier, actor);
    }
  }

  if (base.allyCharge) {
    const allies = caster
      ? state.enemies.filter((enemy) => enemy.hp > 0).flatMap((enemy) => enemy.abilities)
      : state.hero.abilities;
    for (const allyCard of allies) {
      if (allyCard !== card) allyCard.current = Math.min(allyCard.max, allyCard.current + base.allyCharge);
    }
    if (caster) renderEnemies();
    else renderAbilityTray();
  }

  if (base.color === 'star') {
    state.pendingExtraTurn = true;
    SoundFX.extraTurn();
    showCallout('+1 EXTRA TURN!', 'text-amber-300');
  }
  if (base.blastSize) await destroyRandomArea(base.blastSize, epoch);
}

export function applyPowerSupport(ability: Pick<HeroAbility, 'support'>, caster?: Enemy): void {
  if (!ability.support) return;
  const { target, amount } = ability.support;
  const bonuses = powerBonuses(caster);
  bonuses[target] = +(bonuses[target] + amount).toFixed(2);
}

function describeEnemyEffect(base: DirectEffect): string {
  if (base.color === 'cactus') {
    return `Restores ${Math.round((base.healFraction ?? 0) * 100)}% Max HP and grants ${base.shield} Shield to the caster.`;
  }
  const effects = [`Deals ${base.damage}× ATK damage to the hero.`];
  if (base.color === 'star') effects.push('Grants +1 extra turn.');
  if (base.allyCharge) effects.push(`Adds +${base.allyCharge} charge to all other living outlaw powers.`);
  if (base.blastSize) effects.push(`Blasts a ${base.blastSize}×${base.blastSize} area on the board.`);
  return effects.join(' ');
}

export function createAbility(id: string): HeroAbility {
  const blueprint = ABILITY_BY_ID.get(id);
  if (!blueprint) throw new Error(`Unknown power ID: ${id}`);
  const { id: cardId, base, hasDirectEffect, support, boost } = blueprint;
  const style = COLOR_STYLES[base.color];
  const targetName = support?.target.toUpperCase();
  const source = hasDirectEffect ? base.name : base.color.toUpperCase();
  const label = support
    ? `${source} ${hasDirectEffect ? '·' : '→'} ${targetName} SUPPORT`
    : source;
  const name = boost ? `${label} · ${BOOST_NAMES[boost.stat]}` : label;
  const boostDesc = boost ? describeBoost(boost) : '';
  const describeSupport = (duration: 'stage' | 'fight') => support
    ? `Each cast adds +${Math.round(support.amount * 100)}% to ${POWER_EFFECT_LABEL[support.target]} for this ${duration}. Bonuses stack additively.`
    : '';
  const desc = [hasDirectEffect ? base.desc : '', describeSupport('stage'), boostDesc].filter(Boolean).join(' ');
  const enemyDesc = [hasDirectEffect ? describeEnemyEffect(base) : '', describeSupport('fight'), boostDesc].filter(Boolean).join(' ');
  const card: HeroAbility = {
    id: cardId,
    name,
    directName: hasDirectEffect ? base.name : null,
    color: base.color,
    tier: base.tier,
    current: 0,
    max: base.max,
    bgClass: style.bgClass,
    barClass: style.barClass,
    icon: powerIcon(base.id),
    desc,
    enemyDesc,
    hasDirectEffect,
    support,
    boost,
    execute: async ({ supportAlreadyApplied = false, caster } = {}) => {
      const epoch = currentResolutionEpoch();
      const actor = caster ?? state.hero;
      const durableBoost = boost?.stat === 'abilityMult' || boost?.stat === 'maxHp';
      const freshBoost = Boolean(boost && !actor.boostedCards.has(cardId));
      if (freshBoost && durableBoost) applyDuelBoost(card, caster);
      if (support) {
        if (!supportAlreadyApplied) applyPowerSupport({ support }, caster);
        showCallout(`+${Math.round(support.amount * 100)}% ${targetName} POWER`, 'text-amber-300');
      }
      if (support || (freshBoost && durableBoost)) {
        if (caster) renderEnemies();
        else {
          renderHeroHUD();
          renderAbilityTray();
        }
      }
      const label = hasDirectEffect ? `${base.name}!` : `${name}!`;
      if (caster) await triggerEnemyCast(caster, label);
      else await triggerHeroCast(cardId, label);
      if (epoch !== currentResolutionEpoch()) return;
      if (hasDirectEffect) await executeDirectEffect(base, card, caster, epoch);
      if (epoch !== currentResolutionEpoch()) return;
      if (freshBoost && !durableBoost) {
        armPendingHitBoost(card, caster);
        if (caster) renderEnemies();
        else {
          renderHeroHUD();
          renderAbilityTray();
        }
      }
    },
  };
  return card;
}

export function getAllAbilities(): HeroAbility[] {
  return ABILITY_BLUEPRINTS.map(({ id }) => createAbility(id));
}

export function createStarterAbilities(): HeroAbility[] {
  return [createAbility('snap_shot')];
}

function sampleTargetTier(): AbilityTier {
  const roll = Math.random();
  if (roll < POWER_DRAFT_TIER_WEIGHTS[1]) return 1;
  if (roll < POWER_DRAFT_TIER_WEIGHTS[1] + POWER_DRAFT_TIER_WEIGHTS[2]) return 2;
  return 3;
}

export function legalPowerSlots(cards: HeroAbility[], color: AbilityColor): number[] {
  const matching = cards.findIndex(card => card.color === color);
  if (matching >= 0) return [matching];
  return cards.length < MAX_HERO_POWERS ? [cards.length] : cards.map((_, index) => index);
}

export function rollPowerDraftChoices(ownedAbilities: HeroAbility[]): HeroAbility[] {
  const excludedIds = new Set(ownedAbilities.map(({ id }) => id));
  const choices: HeroAbility[] = [];
  for (let i = 0; i < 3; i++) {
    const tier = sampleTargetTier();
    const pool = ABILITY_BLUEPRINTS.filter(({ id, base }) => base.tier === tier && !excludedIds.has(id));
    const picked = pool[Math.floor(Math.random() * pool.length)];
    excludedIds.add(picked.id);
    choices.push(createAbility(picked.id));
  }
  return choices;
}
