import { powerAmount } from '../engine/power-amount';
import { powerIcon } from '../graphics/powers';
import { SoundFX } from '../audio/sound-fx';
import { destroyRandomArea, healActor } from '../engine/actions';
import { emitCombatEffect } from '../engine/effects';
import { applyDuelBoost, currentResolutionEpoch, getTargetEnemy, state } from '../engine/state';
import { ABILITY_COLORS, MAX_HERO_POWERS } from '../types';
import type {
  AbilityColor,
  AbilityTier,
  BlastFocus,
  DirectScaling,
  Enemy,
  HeroAbility,
  PowerBoost,
  PowerSupport,
} from '../types';
import { showCallout, spawnFloatText, triggerEnemyCast, triggerHeroCast } from '../ui/fx';
import { renderAbilityTray, renderEnemies, renderHeroHUD } from '../ui/hud';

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
export const POWER_SUPPORT_BONUSES: Readonly<Record<AbilityTier, number>> = { 1: 0.10, 2: 0.15, 3: 0.22 };

export const STARTER_POWER_ID = 'firecracker';

interface DirectEffect extends DirectScaling {
  id: string;
  name: string;
  color: AbilityColor;
  tier: AbilityTier;
  max: number;
  desc: string;
}

const DIRECT_EFFECTS: DirectEffect[] = [
  // ==================== RED: CAPTURE DAMAGE ====================
  {
    id: 'firecracker',
    name: 'FIRECRACKER',
    color: 'dynamite',
    tier: 1,
    max: 7,
    desc: 'Blasts a random 2×2 area. Captured gems deal 4 damage each to every living outlaw (16 base). Captures grant no charge or extra turns.',
    damagePerGem: 4,
    blastSize: 2,
    blastFocus: 'random',
  },
  {
    id: 'dynamite_toss',
    name: 'DYNAMITE TOSS',
    color: 'dynamite',
    tier: 2,
    max: 11,
    desc: 'Blasts a 3×3 area favoring the most skulls. Captured gems deal 3 damage each to every living outlaw (27 base).',
    damagePerGem: 3,
    blastSize: 3,
    blastFocus: 'skull',
  },
  {
    id: 'fan_hammer',
    name: 'FAN HAMMER',
    color: 'dynamite',
    tier: 3,
    max: 16,
    desc: 'Blasts a 4×4 area favoring the most skulls. Captured gems deal 2.5 damage each to every living outlaw (40 base).',
    damagePerGem: 2.5,
    blastSize: 4,
    blastFocus: 'skull',
  },

  // ==================== BLUE: PREVENTION ====================
  {
    id: 'sawed_off',
    name: 'SAWED-OFF',
    color: 'tonic',
    tier: 1,
    max: 7,
    desc: 'Grants 18 Shield and 50% Guard, halving the next incoming hit before shield.',
    shield: 18,
    guard: 0.5,
  },
  {
    id: 'buckshot',
    name: 'BUCKSHOT',
    color: 'tonic',
    tier: 2,
    max: 11,
    desc: 'Grants 35 Shield and 60% Guard, reducing the next incoming hit before shield.',
    shield: 35,
    guard: 0.6,
  },
  {
    id: 'gatling_volley',
    name: 'GATLING VOLLEY',
    color: 'tonic',
    tier: 3,
    max: 15,
    desc: 'Grants 60 Shield and 70% Guard, reducing the next incoming hit before shield.',
    shield: 60,
    guard: 0.7,
  },

  // ==================== GREEN: HEALING ====================
  {
    id: 'dust_cloak',
    name: 'DUST CLOAK',
    color: 'cactus',
    tier: 1,
    max: 6,
    desc: 'Restores 12% of maximum HP to the caster.',
    healFraction: 0.12,
  },
  {
    id: 'cover',
    name: 'TAKE COVER',
    color: 'cactus',
    tier: 2,
    max: 10,
    desc: 'Restores 22% of maximum HP to the caster.',
    healFraction: 0.22,
  },
  {
    id: 'ironclad_grit',
    name: 'IRONCLAD GRIT',
    color: 'cactus',
    tier: 3,
    max: 14,
    desc: 'Restores 38% of maximum HP to the caster.',
    healFraction: 0.38,
  },

  // ==================== PURPLE: STATUS EFFECTS ====================
  {
    id: 'spur_jab',
    name: 'SPUR JAB',
    color: 'star',
    tier: 1,
    max: 7,
    desc: 'Grants the caster Strength: +8 damage on the next attack (skull hit or power).',
    strength: 8,
  },
  {
    id: 'quickdraw',
    name: 'QUICK DRAW',
    color: 'star',
    tier: 2,
    max: 10,
    desc: 'Grants the caster Repeat: the next attack deals its damage twice. Does not repeat heals, shields, blasts or charge.',
    repeat: true,
  },
  {
    id: 'desperado',
    name: 'DESPERADO',
    color: 'star',
    tier: 3,
    max: 15,
    desc: 'Inflicts Bleed (+5 damage on the next 3 attacks the target receives) and Weak (−5 target damage for its next 2 turns).',
    bleedDamage: 5,
    bleedAttacks: 3,
    weakAmount: 5,
    weakTurns: 2,
  },
];

interface AbilityBlueprint {
  id: string;
  base: DirectEffect;
  hasDirectEffect: boolean;
  support: PowerSupport | null;
  boost: PowerBoost | null;
  blastFocus?: BlastFocus;
}

const BOOSTS: readonly PowerBoost[] = [
  { stat: 'atk', amount: 4 },
  { stat: 'defense', amount: 0.10 },
  { stat: 'abilityMult', amount: 0.20 },
  { stat: 'maxHp', amount: 30 },
];

const BOOST_NAMES: Record<PowerBoost['stat'], string> = {
  atk: 'ATTACK', defense: 'DEFENSE', abilityMult: 'POWER', maxHp: 'HEALTH',
};

function describeBoost({ stat, amount }: PowerBoost): string {
  const effects = {
    atk: `+${amount} ATK`,
    defense: `${Math.round(amount * 100)}% damage reduction`,
    abilityMult: `+${amount}× power multiplier`,
    maxHp: `+${amount} current and maximum HP`,
  };
  return `First cast grants the caster ${effects[stat]} for this duel.`;
}

function partnersOf(color: AbilityColor): AbilityColor[] {
  return ABILITY_COLORS.filter((target) => target !== color);
}

const ABILITY_BLUEPRINTS: AbilityBlueprint[] = DIRECT_EFFECTS.flatMap((base) => {
  const partners = partnersOf(base.color);
  const colorIndex = ABILITY_COLORS.indexOf(base.color);
  const variants: AbilityBlueprint[] = partners.map((target, index) => ({
    id: `${base.id}_${target}`,
    base,
    hasDirectEffect: base.tier !== 1,
    support: { target, amount: POWER_SUPPORT_BONUSES[base.tier] },
    boost: base.tier === 3 ? BOOSTS[(colorIndex + index) % BOOSTS.length] : null,
  }));

  variants.unshift({ id: base.id, base, hasDirectEffect: true, support: null, boost: null });
  if (base.tier === 1) {
    for (const boost of BOOSTS) {
      variants.push({
        id: `${base.id}_boost_${boost.stat}`,
        base, hasDirectEffect: false, support: null, boost,
      });
    }
  } else if (base.tier === 2) {
    const directBoost = BOOSTS[colorIndex % BOOSTS.length];
    const supportBoost = BOOSTS[(colorIndex + 1) % BOOSTS.length];
    const target = partners[(colorIndex + 1) % partners.length];
    variants.push({
      id: `${base.id}_boost_${directBoost.stat}`,
      base, hasDirectEffect: true, support: null, boost: directBoost,
    }, {
      id: `${base.id}_${target}_boost_${supportBoost.stat}`,
      base, hasDirectEffect: false, boost: supportBoost,
      support: { target, amount: POWER_SUPPORT_BONUSES[base.tier] },
    });
  }

  if (base.color === 'dynamite' && base.tier >= 2) {
    for (const focus of ['gold', 'cactus'] as const) {
      variants.push({
        id: `${base.id}_${focus}_focus`,
        base,
        hasDirectEffect: true,
        support: null,
        boost: null,
        blastFocus: focus,
      });
    }
  }
  return variants;
});

const ABILITY_BY_ID = new Map(ABILITY_BLUEPRINTS.map((blueprint) => [blueprint.id, blueprint]));

const POWER_EFFECT_LABEL: Record<AbilityColor, string> = {
  dynamite: 'Red blast damage',
  tonic: 'Blue shield',
  cactus: 'Green healing',
  star: 'Purple status potency',
};

function focusDescription(focus: BlastFocus | undefined, size: number): string {
  if (!focus || focus === 'random' || size < 3) return '';
  const label = focus === 'skull' ? 'skulls' : focus === 'gold' ? 'gold tiles' : 'cactus tiles';
  return ` Favors the ${size}×${size} area with the most ${label}.`;
}

async function executeDirectEffect(
  base: DirectEffect,
  card: HeroAbility,
  focus: BlastFocus,
  caster?: Enemy,
  epoch = currentResolutionEpoch(),
): Promise<void> {
  const actor = caster ?? state.hero;
  const bonus = (caster ? state.enemyPowerBonuses : state.hero.powerBonuses)[base.color];
  const side = caster ? 'enemy' : 'player';
  const casterId = caster ? caster.id : 'hero';

  if (base.color === 'cactus') {
    SoundFX.heal();
    const heal = powerAmount(actor.maxHp * (base.healFraction ?? 0), actor.abilityMult, bonus);
    const { restored } = healActor(actor, heal, { cardId: card.id, baseId: base.id });
    spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${restored} HP`, 'text-emerald-300');
    if (caster) renderEnemies();
    else renderHeroHUD();
    return;
  }

  if (base.color === 'tonic') {
    SoundFX.shield();
    const shield = powerAmount(base.shield ?? 0, actor.abilityMult, bonus);
    actor.shield += shield;
    actor.status.shieldSource = card.id;
    emitCombatEffect({ type: 'shield', side, casterId, cardId: card.id, baseId: base.id, granted: shield });
    const guard = base.guard ?? 0;
    if (guard > 0) {
      actor.status.guard = Math.max(actor.status.guard, guard);
      actor.status.guardSource = card.id;
      emitCombatEffect({ type: 'status', side, casterId, targetId: casterId, cardId: card.id, baseId: base.id, status: 'guard', amount: guard, duration: 1 });
    }
    spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${shield} SHD · ${Math.round(guard * 100)}% GUARD`, 'text-sky-300');
    if (caster) renderEnemies();
    else renderHeroHUD();
    return;
  }

  if (base.color === 'star') {
    SoundFX.status();
    if (base.strength) {
      const strength = powerAmount(base.strength, actor.abilityMult, bonus);
      actor.status.strength = Math.max(actor.status.strength, strength);
      actor.status.strengthSource = card.id;
      emitCombatEffect({ type: 'status', side, casterId, targetId: casterId, cardId: card.id, baseId: base.id, status: 'strength', amount: strength, duration: 1 });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', `+${strength} ATK NEXT`, 'text-fuchsia-300');
    }
    if (base.repeat) {
      actor.status.repeat = true;
      actor.status.repeatSource = card.id;
      emitCombatEffect({ type: 'status', side, casterId, targetId: casterId, cardId: card.id, baseId: base.id, status: 'repeat', amount: 2, duration: 1 });
      spawnFloatText(caster ? `enemy-wrap-${caster.id}` : 'hero-stage', 'REPEAT NEXT', 'text-fuchsia-300');
    }
    if (base.bleedDamage && base.bleedAttacks) {
      const target = caster ? state.hero : getTargetEnemy();
      if (target && target.hp > 0) {
        const targetIsHero = 'bountyHealPct' in target;
        const targetId = targetIsHero ? 'hero' : target.id;
        const bleedDamage = powerAmount(base.bleedDamage, actor.abilityMult, bonus);
        const weakAmount = powerAmount(base.weakAmount ?? 0, actor.abilityMult, bonus);
        target.status.bleedDamage = Math.max(target.status.bleedDamage, bleedDamage);
        target.status.bleedAttacks = Math.max(target.status.bleedAttacks, base.bleedAttacks);
        target.status.bleedSource = card.id;
        target.status.weakAmount = Math.max(target.status.weakAmount, weakAmount);
        target.status.weakTurns = Math.max(target.status.weakTurns, base.weakTurns ?? 0);
        target.status.weakSource = card.id;
        emitCombatEffect({ type: 'status', side, casterId, targetId, cardId: card.id, baseId: base.id, status: 'bleed', amount: bleedDamage, duration: base.bleedAttacks });
        emitCombatEffect({ type: 'status', side, casterId, targetId, cardId: card.id, baseId: base.id, status: 'weak', amount: weakAmount, duration: base.weakTurns ?? 0 });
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
  showCallout(`${base.name}!`, 'text-orange-300');
  if (base.blastSize) {
    await destroyRandomArea(base.blastSize, epoch, {
      focus,
      caster: actor,
      cardId: card.id,
      baseId: base.id,
      damagePerGem: base.damagePerGem,
    });
  }
}

export function applyPowerSupport(ability: Pick<HeroAbility, 'support'>, caster?: Enemy): void {
  if (!ability.support) return;
  const { target, amount } = ability.support;
  const bonuses = caster ? state.enemyPowerBonuses : state.hero.powerBonuses;
  bonuses[target] = +(bonuses[target] + amount).toFixed(2);
}

function describeEnemyEffect(base: DirectEffect, focus: BlastFocus): string {
  if (base.color === 'cactus') {
    return `Restores ${Math.round((base.healFraction ?? 0) * 100)}% Max HP to the caster.`;
  }
  if (base.color === 'tonic') {
    return `Grants ${base.shield} Shield and ${Math.round((base.guard ?? 0) * 100)}% Guard against the next incoming hit.`;
  }
  if (base.color === 'star') {
    if (base.strength) return `Grants the caster +${base.strength} damage on its next attack.`;
    if (base.repeat) return 'Repeats the damage of the caster’s next attack without repeating other effects.';
    return `Inflicts Bleed (+${base.bleedDamage} damage on your next ${base.bleedAttacks} attacks received) and Weak (−${base.weakAmount} damage for your next ${base.weakTurns} turns).`;
  }
  return `Blasts a ${base.blastSize}×${base.blastSize} area${focusDescription(focus, base.blastSize ?? 2)} Captured gems deal ${base.damagePerGem} damage each to you.`;
}

export function createAbility(id: string): HeroAbility {
  const blueprint = ABILITY_BY_ID.get(id);
  if (!blueprint) throw new Error(`Unknown power ID: ${id}`);
  const { id: cardId, base, hasDirectEffect, support, boost } = blueprint;
  const focus = blueprint.blastFocus ?? base.blastFocus ?? 'random';
  const style = COLOR_STYLES[base.color];
  const targetName = support?.target.toUpperCase();
  const source = hasDirectEffect ? base.name : base.color.toUpperCase();
  const label = support
    ? `${source} ${hasDirectEffect ? '·' : '→'} ${targetName} SUPPORT`
    : source;
  const name = boost ? `${label} · ${BOOST_NAMES[boost.stat]}` : label;
  const boostDesc = boost ? describeBoost(boost) : '';
  const directDesc = hasDirectEffect
    ? base.desc.replace(/Favors the \d×\d area with the most \w+\.?/, focusDescription(focus, base.blastSize ?? 2).trim()).replace(/\s+/g, ' ').trim()
    : '';
  const describeSupport = (duration: 'stage' | 'fight') => support
    ? `Each cast adds +${Math.round(support.amount * 100)}% to ${POWER_EFFECT_LABEL[support.target]} for this ${duration}. Bonuses stack additively.`
    : '';
  const desc = [directDesc, describeSupport('stage'), boostDesc].filter(Boolean).join(' ');
  const enemyDesc = [hasDirectEffect ? describeEnemyEffect(base, focus) : '', describeSupport('fight'), boostDesc].filter(Boolean).join(' ');
  const scaling: DirectScaling | null = hasDirectEffect ? { ...base, blastFocus: focus } : null;
  const card: HeroAbility = {
    id: cardId,
    baseId: base.id,
    name,
    scaling,
    heroEffectNotes: [describeSupport('stage'), boostDesc].filter(Boolean).join(' '),
    enemyEffectNotes: [describeSupport('fight'), boostDesc].filter(Boolean).join(' '),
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
      if (boost) applyDuelBoost(card, caster);
      if (support) {
        if (!supportAlreadyApplied) applyPowerSupport({ support }, caster);
        showCallout(`+${Math.round(support.amount * 100)}% ${targetName} POWER`, 'text-amber-300');
      }
      if (support || boost) {
        if (caster) renderEnemies();
        else {
          renderHeroHUD();
          renderAbilityTray();
        }
      }
      const castLabel = hasDirectEffect ? `${base.name}!` : `${name}!`;
      if (caster) await triggerEnemyCast(caster, castLabel);
      else await triggerHeroCast(cardId, castLabel);
      if (epoch !== currentResolutionEpoch()) return;
      if (hasDirectEffect) await executeDirectEffect(base, card, focus, caster, epoch);
    },
  };
  return card;
}

export function getAllAbilities(): HeroAbility[] {
  return ABILITY_BLUEPRINTS.map(({ id }) => createAbility(id));
}

export function createStarterAbilities(): HeroAbility[] {
  return [createAbility(STARTER_POWER_ID)];
}

export function sampleTargetTier(): AbilityTier {
  const roll = Math.random();
  if (roll < POWER_DRAFT_TIER_WEIGHTS[1]) return 1;
  if (roll < POWER_DRAFT_TIER_WEIGHTS[1] + POWER_DRAFT_TIER_WEIGHTS[2]) return 2;
  return 3;
}

export function legalPowerSlots(cards: readonly Pick<HeroAbility, 'color'>[], color: AbilityColor): number[] {
  const matching = cards.findIndex(card => card.color === color);
  if (matching >= 0) return [matching];
  return cards.length < MAX_HERO_POWERS ? [cards.length] : cards.map((_, index) => index);
}

// A support-only or boost-only card is productive in a slot only when the tray
// after that pick (including same-colour swaps) still benefits from its property.
export function cardBenefitsTray(
  card: Pick<HeroAbility, 'hasDirectEffect' | 'support' | 'boost'>,
  tray: readonly Pick<HeroAbility, 'color' | 'hasDirectEffect'>[],
): boolean {
  if (card.hasDirectEffect) return true;
  if (card.boost) {
    if (card.boost.stat !== 'abilityMult') return true;
    return tray.some((other) => other.hasDirectEffect);
  }
  if (card.support) {
    const target = card.support.target;
    return tray.some((other) => other.hasDirectEffect && other.color === target);
  }
  return false;
}

function blueprintProductiveSlots(cards: readonly HeroAbility[], blueprint: AbilityBlueprint): number[] {
  return legalPowerSlots(cards, blueprint.base.color).filter((slot) => {
    const probe = {
      color: blueprint.base.color,
      hasDirectEffect: blueprint.hasDirectEffect,
      support: blueprint.support,
      boost: blueprint.boost,
    };
    const next: Pick<HeroAbility, 'color' | 'hasDirectEffect'>[] = [...cards];
    next[slot] = probe;
    return cardBenefitsTray(probe, next);
  });
}

export function productivePowerSlots(cards: readonly HeroAbility[], card: HeroAbility): number[] {
  const slots = legalPowerSlots(cards, card.color);
  if (card.hasDirectEffect) return slots;
  return slots.filter((slot) => {
    const next = [...cards];
    next[slot] = card;
    return cardBenefitsTray(card, next);
  });
}

function uniqueTiers(first: AbilityTier): AbilityTier[] {
  return [first, ...([1, 2, 3] as AbilityTier[]).filter((tier) => tier !== first)];
}

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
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
    const j = Math.floor(Math.random() * (i + 1));
    [colors[i], colors[j]] = [colors[j], colors[i]];
  }

  const chosenColors = colors.slice(0, 3);
  const screenIds = new Set<string>();
  const choices: HeroAbility[] = [];

  for (const color of chosenColors) {
    const rolledTier = sampleTargetTier();
    const tiers = uniqueTiers(rolledTier);
    let picked: AbilityBlueprint | undefined;

    for (const relaxPrior of [false, true]) {
      for (const tier of tiers) {
        const pool = ABILITY_BLUEPRINTS.filter((bp) =>
          bp.base.color === color &&
          bp.base.tier === tier &&
          !ownedIds.has(bp.id) &&
          !screenIds.has(bp.id) &&
          (relaxPrior || !priorIds.has(bp.id)) &&
          blueprintProductiveSlots(ownedAbilities, bp).length > 0,
        );
        if (pool.length > 0) {
          picked = pickRandom(pool);
          break;
        }
      }
      if (picked) break;
    }

    if (!picked) {
      // Fall back to any productive direct card of this colour.
      const directPool = ABILITY_BLUEPRINTS.filter((bp) =>
        bp.base.color === color &&
        bp.hasDirectEffect &&
        !ownedIds.has(bp.id) &&
        !screenIds.has(bp.id) &&
        !priorIds.has(bp.id),
      );
      const relaxedDirect = directPool.length > 0 ? directPool : ABILITY_BLUEPRINTS.filter((bp) =>
        bp.base.color === color && bp.hasDirectEffect && !ownedIds.has(bp.id) && !screenIds.has(bp.id),
      );
      if (relaxedDirect.length > 0) picked = pickRandom(relaxedDirect);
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
  return cards.every((card) => !ownedIds.has(card.id) && productivePowerSlots(owned, card).length > 0);
}

export function sameDraftScreen(a: readonly HeroAbility[], b: readonly HeroAbility[]): boolean {
  return a.length === b.length && a.every((card, index) => card.id === b[index]?.id);
}

const LEGACY_GOLD_TIERS: Record<string, AbilityTier> = {
  snap_shot: 1,
  deadeye: 2,
  high_noon: 3,
};

const LEGACY_COLOR_NAMES = new Set(['gold', 'star', 'cactus', 'tonic', 'dynamite']);

function parseVariantSuffix(rest: string): { target: string | null; boost: PowerBoost['stat'] | null } {
  if (!rest) return { target: null, boost: null };
  if (rest.startsWith('_boost_')) {
    const stat = rest.slice('_boost_'.length) as PowerBoost['stat'];
    return BOOSTS.some((boost) => boost.stat === stat) ? { target: null, boost: stat } : { target: null, boost: null };
  }
  const body = rest.slice(1);
  const boostIndex = body.indexOf('_boost_');
  const target = boostIndex >= 0 ? body.slice(0, boostIndex) : body;
  const stat = boostIndex >= 0 ? body.slice(boostIndex + '_boost_'.length) as PowerBoost['stat'] : null;
  if (!LEGACY_COLOR_NAMES.has(target)) return { target: null, boost: null };
  return { target, boost: stat };
}

// Map any v1 card ID (including Gold cards and cards supporting Gold) to a valid
// v2 card of the same tier and property shape. Deterministic and cycle-free.
export function migrateLegacyCardId(id: string, usedColors: ReadonlySet<AbilityColor>): { id: string; color: AbilityColor } {
  if (ABILITY_BY_ID.has(id)) {
    const color = ABILITY_BY_ID.get(id)!.base.color;
    return { id, color };
  }

  let baseId: string | null = null;
  let rest = '';
  for (const effect of DIRECT_EFFECTS) {
    if (id.startsWith(`${effect.id}_`)) {
      baseId = effect.id;
      rest = id.slice(effect.id.length);
      break;
    }
  }
  let mappedColor: AbilityColor | null = null;
  if (!baseId) {
    for (const [legacyBase, tier] of Object.entries(LEGACY_GOLD_TIERS)) {
      if (id === legacyBase || id.startsWith(`${legacyBase}_`)) {
        mappedColor = (['dynamite', 'tonic', 'cactus', 'star'] as const).find((color) => !usedColors.has(color)) ?? 'dynamite';
        baseId = DIRECT_EFFECTS.find((effect) => effect.color === mappedColor && effect.tier === tier)!.id;
        rest = id.slice(legacyBase.length);
        break;
      }
    }
  }
  if (!baseId) throw new Error(`Unknown legacy power ID: ${id}`);
  const targetColor = mappedColor ?? ABILITY_BY_ID.get(baseId)!.base.color;
  const parsed = parseVariantSuffix(rest);
  if (rest && !parsed.target && !parsed.boost) throw new Error(`Unknown legacy power variant: ${id}`);
  if (!parsed.target) return { id: `${baseId}${parsed.boost ? `_boost_${parsed.boost}` : ''}`, color: targetColor };

  const partners = partnersOf(targetColor);
  const preferredTarget = parsed.target !== 'gold' && parsed.target !== targetColor
    ? parsed.target as AbilityColor
    : partners.find((candidate) => usedColors.has(candidate)) ?? partners[0];
  const mapped = `${baseId}_${preferredTarget}${parsed.boost ? `_boost_${parsed.boost}` : ''}`;
  if (!ABILITY_BY_ID.has(mapped)) throw new Error(`Unmapped legacy power: ${id} -> ${mapped}`);
  return { id: mapped, color: targetColor };
}
