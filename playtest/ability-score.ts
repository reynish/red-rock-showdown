import { regenAmount, weakReduction } from '../src/engine/power-amount';
import { onCombatEffect } from '../src/engine/effects';
import type { AbilityColor, AbilityTier, CombatEffectEvent, HeroAbility, TurnSide } from '../src/types';

// Diagnostic-only scoring. Never import this module from personas, enemy AI or
// draft tier odds: the evaluation policy must stay independent of the score.

// The #30 scoring model: Score = 50 × (extra damage + HP loss prevented +
// HP restored) ÷ gems to cast, averaged equally across three scored situations
// and rounded for display. Max-HP effects round to whole HP per activation.

export interface ScoreSituation {
  opponents: number;
  turnsRemaining: number;
  outgoingHit: number;
  incomingHit: number;
  missingHp: number;
}

export const SCORE_SITUATIONS = {
  short: { opponents: 1, turnsRemaining: 1, outgoingHit: 16, incomingHit: 14, missingHp: 18 },
  pack: { opponents: 3, turnsRemaining: 2, outgoingHit: 18, incomingHit: 16, missingHp: 45 },
  boss: { opponents: 1, turnsRemaining: 3, outgoingHit: 26, incomingHit: 24, missingHp: 63 },
} as const;

export type ScoreSituationName = keyof typeof SCORE_SITUATIONS;

export interface ScoreContext {
  atk: number;
  maxHp: number;
  abilityMult: number;
  // Assumed share of captured blast tiles that are skulls in a most-skull
  // window — a scoring hypothesis, measured separately in real encounters.
  blastSkullFraction: number;
  // Assumed share of High Noon shots that hit below half HP.
  highNoonWoundedShare: number;
}

export const DEFAULT_SCORE_CONTEXT: ScoreContext = {
  atk: 18,
  maxHp: 180,
  abilityMult: 1,
  blastSkullFraction: 1 / 3,
  highNoonWoundedShare: 0.4,
};

export interface AbilityScore {
  id: string;
  color: AbilityColor;
  tier: AbilityTier;
  cost: number;
  short: number;
  pack: number;
  boss: number;
  avg: number;
  usefulPerGem: number;
  useful: Record<ScoreSituationName, number>;
}

export function scoreAbility(
  card: Pick<HeroAbility, 'id' | 'color' | 'tier' | 'max' | 'scaling'>,
  context: Partial<ScoreContext> = {},
): AbilityScore {
  const ctx = { ...DEFAULT_SCORE_CONTEXT, ...context };
  const base = card.scaling;
  const mult = ctx.abilityMult;

  const usefulIn = (sit: ScoreSituation): number => {
    if (base.blastSize && base.blastSkullFraction !== undefined && base.blastOtherFraction !== undefined) {
      const perFoe = ctx.atk * base.blastSize ** 2
        * (ctx.blastSkullFraction * base.blastSkullFraction + (1 - ctx.blastSkullFraction) * base.blastOtherFraction) * mult;
      return perFoe * sit.opponents;
    }
    if (base.skullExplosionBaseFraction !== undefined) {
      // Assumes enough skulls for the listed maximum.
      return ctx.atk * (base.skullExplosionBaseFraction
        + (base.skullExplosionMaxSkulls ?? 0) * (base.skullExplosionPerSkullFraction ?? 0)) * mult;
    }
    if (base.chainHits !== undefined) {
      return base.chainHits * ctx.atk * (base.chainHitFraction ?? 0) * mult;
    }
    if (base.hitFraction !== undefined) {
      const finisher = base.finisherBonusFraction
        ? 1 + base.finisherBonusFraction * ctx.highNoonWoundedShare : 1;
      return ctx.atk * base.hitFraction * finisher * mult;
    }
    if (base.healFraction !== undefined) {
      return Math.min(sit.missingHp, Math.round(ctx.maxHp * base.healFraction * mult));
    }
    if (base.regenFraction !== undefined) {
      const perTick = regenAmount(ctx.maxHp, base.regenFraction, mult);
      return Math.min(sit.missingHp, perTick * Math.min(base.regenTurns ?? 3, sit.turnsRemaining));
    }
    if (base.shieldFraction !== undefined) {
      return Math.min(Math.round(ctx.maxHp * base.shieldFraction * mult), sit.incomingHit * sit.turnsRemaining);
    }
    if (base.guard !== undefined) {
      return sit.incomingHit * base.guard * Math.min(base.guardHits ?? 2, sit.turnsRemaining);
    }
    if (base.bleedFraction !== undefined) {
      return sit.outgoingHit * base.bleedFraction * mult * Math.min(base.bleedAttacks ?? 3, sit.turnsRemaining);
    }
    if (base.strength !== undefined) {
      return sit.outgoingHit * base.strength * mult;
    }
    if (base.doubleAttack !== undefined) {
      return sit.outgoingHit * base.doubleAttack * mult;
    }
    if (base.weakFraction !== undefined) {
      return sit.incomingHit * weakReduction(base.weakFraction, mult) * Math.min(base.weakTurns ?? 2, sit.turnsRemaining);
    }
    return 0;
  };

  const rawScores = {} as Record<ScoreSituationName, number>;
  const useful = {} as Record<ScoreSituationName, number>;
  for (const name of ['short', 'pack', 'boss'] as const) {
    const value = usefulIn(SCORE_SITUATIONS[name]);
    useful[name] = +value.toFixed(2);
    rawScores[name] = (50 * value) / card.max;
  }
  const avg = (rawScores.short + rawScores.pack + rawScores.boss) / 3;
  return {
    id: card.id,
    color: card.color,
    tier: card.tier,
    cost: card.max,
    short: Math.round(rawScores.short),
    pack: Math.round(rawScores.pack),
    boss: Math.round(rawScores.boss),
    avg: Math.round(avg),
    usefulPerGem: +(avg / 50).toFixed(3),
    useful,
  };
}

export interface CardRealizedStats {
  cardId: string;
  color: AbilityColor | null;
  casterId: string;
  side: TurnSide;
  triggers: Partial<Record<'strength' | 'bleed' | 'guard' | 'weak' | 'doubleAttack' | 'shield', number>>;
  casts: number;
  gemsSpent: number;
  overflowWasted: number;
  damage: number;
  overkill: number;
  statusBonusDamage: number;
  doubleAttackDamage: number;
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
  firstDraftGold: number | null;
  enemyByActor: Record<string, Record<string, CardRealizedStats>>;
  byCard: Record<string, CardRealizedStats>;
}

function emptyCard(side: TurnSide, casterId: string, cardId: string, color: AbilityColor | null): CardRealizedStats {
  return {
    side, casterId, triggers: {}, cardId, color,
    casts: 0, gemsSpent: 0, overflowWasted: 0,
    damage: 0, overkill: 0, statusBonusDamage: 0, doubleAttackDamage: 0,
    prevention: 0, shieldGranted: 0, shieldAbsorbed: 0, shieldExpired: 0,
    healing: 0, overheal: 0, unusedStatusExpiries: 0,
  };
}

const TIER3_CARD_IDS = new Set([
  'dynamite_t3', 'skull_explosion_t3', 'chain_reaction_t3',
  'snap_shot_t3', 'deadeye_t3', 'high_noon_t3',
  'heal_t3', 'regeneration_t3', 'shield_t3', 'guard_t3',
  'bleed_t3', 'strength_t3', 'double_attack_t3', 'weak_t3',
]);

// Aggregates realized HP changes from the engine's combat event stream. Delayed
// statuses are credited back to the card that applied them via bonus/prevented sources.
export class RealizedEffectTracker {
  private unsubscribe: (() => void) | null = null;
  private summary: RealizedSummary = RealizedEffectTracker.empty();
  private statuses = new Map<string, { card: CardRealizedStats; used: boolean }>();

  static empty(): RealizedSummary {
    return {
      ownSwaps: 0,
      totalDamage: 0, totalPrevention: 0, totalHealing: 0,
      damagePer10Swaps: 0, preventionPer10Swaps: 0, healingPer10Swaps: 0, usefulPer10Swaps: 0,
      usefulPerGem: 0,
      goldFromTiles: 0, goldCapped: 0, rerolls: 0, goldSpentOnRerolls: 0,
      tier3ScreensSeen: 0, powerScreensSeen: 0,
      firstDraftGold: null, enemyByActor: {}, byCard: {},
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
  }

  recordPlayerSwap(): void {
    this.summary.ownSwaps += 1;
  }

  recordPowerScreen(wallet: number, offers: readonly { tier: AbilityTier }[]): void {
    this.summary.firstDraftGold ??= wallet;
    this.summary.powerScreensSeen += 1;
    if (offers.some((offer) => offer.tier === 3)) this.summary.tier3ScreensSeen += 1;
  }

  getGold() {
    return { goldFromTiles: this.summary.goldFromTiles, goldCapped: this.summary.goldCapped };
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
      byCard: structuredClone(s.byCard),
      enemyByActor: structuredClone(s.enemyByActor),
    };
  }

  private card(side: TurnSide, casterId: string, cardId: string, color: AbilityColor | null = null) {
    const cards = side === 'player' ? this.summary.byCard : (this.summary.enemyByActor[casterId] ??= {});
    return cards[cardId] ??= emptyCard(side, casterId, cardId, color);
  }

  private handle(event: CombatEffectEvent): void {
    const s = this.summary;
    switch (event.type) {
      case 'cast':
        this.card(event.side, event.casterId, event.cardId, event.color).casts++;
        break;
      case 'ready': {
        const card = this.card(event.side, event.casterId, event.cardId, event.color);
        card.gemsSpent += event.cost;
        card.overflowWasted += event.overflowWasted;
        break;
      }
      case 'damage': {
        const { side, casterId, targetId } = event;
        if (event.cardId) {
          const card = this.card(side, casterId, event.cardId);
          card.overkill += event.overkill;
          if (event.origin === 'double') {
            card.doubleAttackDamage += event.baselineHpLost;
            card.damage += event.baselineHpLost;
            card.triggers.doubleAttack = (card.triggers.doubleAttack ?? 0) + 1;
            this.statuses.delete(casterId + ':doubleAttack');
          } else card.damage += event.baselineHpLost;
        }
        for (const { trigger, amount, cardId } of event.contributions) {
          const onAttacker = trigger === 'strength' || trigger === 'weak';
          const offensive = trigger === 'strength' || trigger === 'bleed';
          const key = (onAttacker ? casterId : targetId) + ':' + trigger;
          const status = this.statuses.get(key);
          const ownerSide = offensive ? side : side === 'player' ? 'enemy' : 'player';
          const card = status?.card.cardId === cardId ? status.card
            : this.card(ownerSide, offensive ? casterId : targetId, cardId);
          if (status) status.used = true;
          card.triggers[trigger] = (card.triggers[trigger] ?? 0) + 1;
          if (offensive) {
            card.statusBonusDamage += amount;
            card.damage += amount;
          } else if (trigger === 'shield') card.shieldAbsorbed += amount;
          else card.prevention += amount;
        }
        break;
      }
      case 'heal': {
        const regen = this.statuses.get(event.casterId + ":regen");
        if (regen && regen.card.cardId === event.cardId) regen.used = true;
        const card = this.card(event.side, event.casterId, event.cardId);
        card.healing += event.restored;
        card.overheal += event.wasted;
        break;
      }
      case 'shield':
        this.card(event.side, event.casterId, event.cardId).shieldGranted += event.granted;
        break;
      case 'shieldExpired':
        if (event.cardId) this.card(event.side, event.casterId, event.cardId).shieldExpired += event.amount;
        break;
      case 'status': {
        const card = this.card(event.side, event.casterId, event.cardId);
        const key = event.targetId + ':' + event.status;
        const previous = this.statuses.get(key);
        if (previous && !previous.used) previous.card.unusedStatusExpiries++;
        this.statuses.set(key, { card, used: false });
        break;
      }
      case 'statusExpired': {
        const key = event.casterId + ':' + event.status;
        const status = this.statuses.get(key);
        if (status && !status.used) status.card.unusedStatusExpiries++;
        this.statuses.delete(key);
        break;
      }
      case 'gold':
      case 'blast':
        s.goldFromTiles += event.goldGained;
        s.goldCapped += event.capped;
        break;
      case 'reroll':
        s.rerolls += 1;
        s.goldSpentOnRerolls += event.price;
        s.powerScreensSeen += 1;
        if (event.offerIds.some((id) => TIER3_CARD_IDS.has(id))) {
          s.tier3ScreensSeen += 1;
        }
        break;
    }
  }
}
