import { onCombatEffect } from '../src/engine/effects';
import { powerAmount } from '../src/engine/power-amount';
import type { AbilityColor, AbilityTier, CombatEffectEvent, HeroAbility, StatusEffects } from '../src/types';

// Diagnostic-only scoring. Never import this module from personas, enemy AI or
// draft tier odds: the evaluation policy must stay independent of the score.

export interface ScoreContext {
  casterAtk: number;
  casterMaxHp: number;
  targetHp: number;
  opponents: number;
  missingHpFraction: number;
  expectedSkullHit: number;
  expectedIncomingHit: number;
  abilityMult: number;
  colorBonus: number;
}

export const DEFAULT_SCORE_CONTEXT: ScoreContext = {
  casterAtk: 18,
  casterMaxHp: 180,
  targetHp: 80,
  opponents: 1.6,
  missingHpFraction: 0.35,
  expectedSkullHit: 18,
  expectedIncomingHit: 16,
  abilityMult: 1,
  colorBonus: 0,
};

export interface AbilityScore {
  id: string;
  baseId: string;
  color: AbilityColor;
  tier: AbilityTier;
  cost: number;
  hasDirectEffect: boolean;
  expectedDamage: number;
  expectedPrevention: number;
  expectedHealing: number;
  usefulPerGem: number;
}

export function scoreAbility(
  card: Pick<HeroAbility, 'id' | 'baseId' | 'color' | 'tier' | 'max' | 'hasDirectEffect' | 'scaling' | 'support' | 'boost'>,
  context: Partial<ScoreContext> = {},
): AbilityScore {
  const ctx = { ...DEFAULT_SCORE_CONTEXT, ...context };
  const scale = (base: number) => powerAmount(base, ctx.abilityMult, ctx.colorBonus);
  let expectedDamage = 0;
  let expectedPrevention = 0;
  let expectedHealing = 0;
  const base = card.scaling;

  if (card.hasDirectEffect && base) {
    if (base.damagePerGem && base.blastSize) {
      const perTarget = Math.min(ctx.targetHp, scale(base.damagePerGem * base.blastSize * base.blastSize));
      expectedDamage += perTarget * ctx.opponents;
    }
    if (base.healFraction) {
      const rawHeal = scale(ctx.casterMaxHp * base.healFraction);
      expectedHealing += Math.min(rawHeal, ctx.casterMaxHp * ctx.missingHpFraction);
    }
    if (base.shield) {
      expectedPrevention += Math.min(scale(base.shield), ctx.expectedIncomingHit);
    }
    if (base.guard) {
      const guardedHit = Math.round(ctx.expectedIncomingHit * (1 - base.guard));
      expectedPrevention += Math.max(0, ctx.expectedIncomingHit - guardedHit);
    }
    if (base.strength) {
      const boosted = scale(base.strength);
      expectedDamage += Math.min(ctx.targetHp, ctx.expectedSkullHit + boosted) - Math.min(ctx.targetHp, ctx.expectedSkullHit);
    }
    if (base.repeat) {
      const firstHit = Math.min(ctx.targetHp, ctx.expectedSkullHit);
      expectedDamage += Math.min(Math.max(0, ctx.targetHp - firstHit), ctx.expectedSkullHit);
    }
    if (base.bleedDamage && base.bleedAttacks) {
      expectedDamage += Math.min(ctx.targetHp, scale(base.bleedDamage) * base.bleedAttacks);
      expectedPrevention += Math.min(ctx.expectedIncomingHit, scale(base.weakAmount ?? 0)) * (base.weakTurns ?? 0);
    }
  }

  if (card.boost && !card.hasDirectEffect && !card.support) {
    if (card.boost.stat === 'atk') {
      expectedDamage += Math.min(ctx.targetHp, ctx.expectedSkullHit + card.boost.amount) - Math.min(ctx.targetHp, ctx.expectedSkullHit);
    } else if (card.boost.stat === 'defense') {
      expectedPrevention += Math.round(ctx.expectedIncomingHit * card.boost.amount) * 2;
    } else if (card.boost.stat === 'maxHp') {
      expectedHealing += Math.min(card.boost.amount, ctx.casterMaxHp * ctx.missingHpFraction);
    }
  }

  const useful = expectedDamage + expectedPrevention + expectedHealing;
  return {
    id: card.id,
    baseId: card.baseId,
    color: card.color,
    tier: card.tier,
    cost: card.max,
    hasDirectEffect: card.hasDirectEffect,
    expectedDamage: +expectedDamage.toFixed(2),
    expectedPrevention: +expectedPrevention.toFixed(2),
    expectedHealing: +expectedHealing.toFixed(2),
    usefulPerGem: +(useful / card.max).toFixed(3),
  };
}

export interface CardRealizedStats {
  cardId: string;
  baseId: string;
  color: AbilityColor | null;
  casts: number;
  gemsSpent: number;
  overflowWasted: number;
  damage: number;
  overkill: number;
  statusBonusDamage: number;
  repeatDamage: number;
  prevention: number;
  shieldGranted: number;
  shieldAbsorbed: number;
  shieldExpired: number;
  healing: number;
  overheal: number;
  unusedStatusExpiries: number;
}

export interface RealizedSummary {
  ownSwaps: number;
  totalDamage: number;
  totalPrevention: number;
  totalHealing: number;
  damagePer10Swaps: number;
  preventionPer10Swaps: number;
  healingPer10Swaps: number;
  usefulPer10Swaps: number;
  usefulPerGem: number;
  goldFromTiles: number;
  goldCapped: number;
  rerolls: number;
  goldSpentOnRerolls: number;
  tier3ScreensSeen: number;
  powerScreensSeen: number;
  byCard: Record<string, CardRealizedStats>;
}

function emptyCard(cardId: string, baseId: string, color: AbilityColor | null): CardRealizedStats {
  return {
    cardId, baseId, color,
    casts: 0, gemsSpent: 0, overflowWasted: 0,
    damage: 0, overkill: 0, statusBonusDamage: 0, repeatDamage: 0,
    prevention: 0, shieldGranted: 0, shieldAbsorbed: 0, shieldExpired: 0,
    healing: 0, overheal: 0, unusedStatusExpiries: 0,
  };
}

// Aggregates realized HP changes from the engine's combat event stream. Delayed
// statuses are credited back to the card that applied them via bonus/prevented sources.
export class RealizedEffectTracker {
  private unsubscribe: (() => void) | null = null;
  private summary: RealizedSummary = RealizedEffectTracker.empty();
  private statuses = new Map<string, StatusEffects>();
  private shieldOwners = new Map<string, string | null>();

  static empty(): RealizedSummary {
    return {
      ownSwaps: 0,
      totalDamage: 0, totalPrevention: 0, totalHealing: 0,
      damagePer10Swaps: 0, preventionPer10Swaps: 0, healingPer10Swaps: 0, usefulPer10Swaps: 0,
      usefulPerGem: 0,
      goldFromTiles: 0, goldCapped: 0, rerolls: 0, goldSpentOnRerolls: 0,
      tier3ScreensSeen: 0, powerScreensSeen: 0,
      byCard: {},
    };
  }

  start(): void {
    this.stop();
    this.unsubscribe = onCombatEffect((event) => this.handle(event));
  }

  stop(): void {
    this.unsubscribe?.();
    this.unsubscribe = null;
  }

  reset(): void {
    this.summary = RealizedEffectTracker.empty();
    this.statuses.clear();
    this.shieldOwners.clear();
  }

  recordPlayerSwap(): void {
    this.summary.ownSwaps += 1;
  }

  recordPowerScreen(offers: readonly { tier: AbilityTier }[]): void {
    this.summary.powerScreensSeen += 1;
    if (offers.some((offer) => offer.tier === 3)) this.summary.tier3ScreensSeen += 1;
  }

  getSummary(): RealizedSummary {
    const s = this.summary;
    const cards = Object.values(s.byCard);
    const totalDamage = cards.reduce((sum, card) => sum + card.damage, 0);
    const totalHealing = cards.reduce((sum, card) => sum + card.healing, 0);
    const totalPrevention = cards.reduce((sum, card) => sum + card.prevention + card.shieldAbsorbed, 0);
    const useful = totalDamage + totalPrevention + totalHealing;
    const gems = cards.reduce((sum, card) => sum + card.gemsSpent, 0);
    const per10 = (value: number) => s.ownSwaps > 0 ? +((10 * value) / s.ownSwaps).toFixed(2) : 0;
    return {
      ...s,
      totalDamage,
      totalPrevention,
      totalHealing,
      damagePer10Swaps: per10(totalDamage),
      preventionPer10Swaps: per10(totalPrevention),
      healingPer10Swaps: per10(totalHealing),
      usefulPer10Swaps: per10(useful),
      usefulPerGem: gems > 0 ? +(useful / gems).toFixed(3) : 0,
      byCard: Object.fromEntries(Object.entries(s.byCard).map(([id, card]) => [id, { ...card }])),
    };
  }

  private card(cardId: string, baseId = cardId, color: AbilityColor | null = null): CardRealizedStats {
    const existing = this.summary.byCard[cardId] ?? emptyCard(cardId, baseId, color);
    this.summary.byCard[cardId] = existing;
    return existing;
  }

  private handle(event: CombatEffectEvent): void {
    const s = this.summary;
    switch (event.type) {
      case 'cast': {
        const card = this.card(event.cardId, event.baseId, event.color);
        card.casts += 1;
        card.gemsSpent += event.cost;
        card.overflowWasted += event.overflowWasted;
        break;
      }
      case 'damage': {
        if (event.cardId) {
          const card = this.card(event.cardId, event.baseId ?? event.cardId);
          card.damage += event.hpLost;
          card.overkill += event.overkill;
          if (event.origin === 'repeat') card.repeatDamage += event.hpLost;
        }
        for (const source of event.bonusSources) {
          this.card(source).statusBonusDamage += event.bonusDamage;
        }
        if (event.absorbed > 0) {
          const owner = event.targetId === 'hero'
            ? this.shieldOwners.get('hero')
            : this.shieldOwners.get(event.targetId);
          if (owner) this.card(owner).shieldAbsorbed += event.absorbed;
        }
        for (const source of event.preventedSources) {
          this.card(source).prevention += event.prevented;
        }
        break;
      }
      case 'heal': {
        const card = this.card(event.cardId, event.baseId);
        card.healing += event.restored;
        card.overheal += event.wasted;
        break;
      }
      case 'shield': {
        const card = this.card(event.cardId, event.baseId);
        card.shieldGranted += event.granted;
        this.shieldOwners.set(event.casterId, event.cardId);
        break;
      }
      case 'shieldExpired': {
        if (event.cardId) this.card(event.cardId).shieldExpired += event.amount;
        this.shieldOwners.set(event.casterId, null);
        break;
      }
      case 'status': {
        this.statuses.set(`${event.targetId}:${event.status}`, {
          ...this.statuses.get(`${event.targetId}:${event.status}`),
          source: event.cardId,
        } as unknown as StatusEffects);
        break;
      }
      case 'statusExpired': {
        if (event.cardId) this.card(event.cardId).unusedStatusExpiries += 1;
        break;
      }
      case 'gold':
        s.goldFromTiles += event.goldGained;
        s.goldCapped += event.capped;
        break;
      case 'blast':
        s.goldFromTiles += event.goldGained;
        break;
      case 'reroll':
        s.rerolls += 1;
        s.goldSpentOnRerolls += event.price;
        s.powerScreensSeen += 1;
        if (event.offerIds.some((id) => /fan_hammer|gatling_volley|ironclad_grit|desperado/.test(id))) {
          s.tier3ScreensSeen += 1;
        }
        break;
    }
  }
}
