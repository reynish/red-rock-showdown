import { onCombatEffect } from '../src/engine/effects';
import { powerAmount } from '../src/engine/power-amount';
import type { AbilityColor, AbilityTier, CombatEffectEvent, HeroAbility, TurnSide } from '../src/types';

// Diagnostic-only scoring. Never import this module from personas, enemy AI or
// draft tier odds: the evaluation policy must stay independent of the score.

export interface ScoreContext {
  partner?: HeroAbility;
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
  provisionalHp: number;
  partnerGain: number;
  usefulPerGem: number;
}

export function scoreAbility(
  card: Pick<HeroAbility, 'id' | 'baseId' | 'color' | 'tier' | 'max' | 'hasDirectEffect' | 'scaling' | 'support' | 'boost'>,
  context: Partial<ScoreContext> = {},
): AbilityScore {
  const ctx = { ...DEFAULT_SCORE_CONTEXT, ...context };
  // One cast, one ordinary outgoing hit and one incoming hit. A fresh boost
  // applies before direct effects. Provisional HP is capacity, never healing.
  const boost = (stat: string) => card.boost?.stat === stat ? card.boost.amount : 0;
  const multiplier = ctx.abilityMult + boost('abilityMult');
  const scale = (base: number) => powerAmount(base, multiplier, ctx.colorBonus);
  const provisionalHp = boost('maxHp');
  const base = card.hasDirectEffect ? card.scaling : null;
  const missing = ctx.casterMaxHp * ctx.missingHpFraction;
  const expectedHealing = base?.healFraction
    ? Math.min(missing, scale((ctx.casterMaxHp + provisionalHp) * base.healFraction)) : 0;
  const incoming = Math.max(0, ctx.expectedIncomingHit - scale(base?.weakAmount ?? 0));
  const hit = incoming > 0 ? Math.max(1, Math.round(incoming * (1 - (base?.guard ?? 0)) * (1 - boost('defense')))) : 0;
  // Compare the same post-cast HP pool with and without mitigation. If both
  // hits would kill, no HP was saved even when the shield absorbs damage.
  const hp = Math.max(0, ctx.casterMaxHp - missing + provisionalHp + expectedHealing);
  const mitigated = Math.max(0, hit - scale(base?.shield ?? 0));
  const expectedPrevention = Math.min(hp, ctx.expectedIncomingHit) - Math.min(hp, mitigated);
  const blast = base?.damagePerGem && base.blastSize ? scale(base.damagePerGem * base.blastSize ** 2) : 0;
  const skull = ctx.expectedSkullHit + boost('atk');
  const extra = scale(base?.strength ?? 0) + scale(base?.bleedDamage ?? 0) + (base?.repeat ? skull : 0);
  const remaining = Math.max(0, ctx.targetHp - blast);
  const expectedDamage = Math.min(ctx.targetHp, blast) * ctx.opponents
    + Math.min(remaining, skull + extra)
    - Math.min(remaining, ctx.expectedSkullHit);
  // A partner is a separate cast opportunity with its own fresh target/hit.
  let partnerGain = 0;
  if (ctx.partner?.hasDirectEffect) {
    const partner = ctx.partner;
    const value = (abilityMult: number, colorBonus: number) => {
      const score = scoreAbility(partner, { ...ctx, partner: undefined, abilityMult, colorBonus });
      return score.expectedDamage + score.expectedHealing + score.expectedPrevention;
    };
    const support = card.support?.target === partner.color ? card.support.amount : 0;
    partnerGain = value(multiplier, ctx.colorBonus + support) - value(ctx.abilityMult, ctx.colorBonus);
  }
  const useful = expectedDamage + expectedPrevention + expectedHealing + partnerGain;
  return {
    id: card.id,
    baseId: card.baseId,
    color: card.color,
    tier: card.tier,
    cost: card.max,
    provisionalHp, partnerGain,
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
  casterId: string;
  side: TurnSide;
  triggers: Partial<Record<'strength' | 'bleed' | 'guard' | 'weak' | 'repeat' | 'shield', number>>;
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
  firstDraftGold: number | null;
  enemyByActor: Record<string, Record<string, CardRealizedStats>>;
  byCard: Record<string, CardRealizedStats>;
}

function emptyCard(side: TurnSide, casterId: string, cardId: string, baseId: string, color: AbilityColor | null): CardRealizedStats {
  return {
    side, casterId, triggers: {}, cardId, baseId, color,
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

  private card(side: TurnSide, casterId: string, cardId: string, baseId = cardId, color: AbilityColor | null = null) {
    const cards = side === 'player' ? this.summary.byCard : (this.summary.enemyByActor[casterId] ??= {});
    return cards[cardId] ??= emptyCard(side, casterId, cardId, baseId, color);
  }

  private handle(event: CombatEffectEvent): void {
    const s = this.summary;
    switch (event.type) {
      case 'cast': {
        const card = this.card(event.side, event.casterId, event.cardId, event.baseId, event.color);
        card.casts++;
        card.gemsSpent += event.cost;
        card.overflowWasted += event.overflowWasted;
        break;
      }
      case 'damage': {
        const { side, casterId, targetId } = event;
        if (event.cardId) {
          const card = this.card(side, casterId, event.cardId, event.baseId ?? event.cardId);
          card.overkill += event.overkill;
          if (event.origin === 'repeat') {
            card.repeatDamage += event.hpLost;
            card.damage += event.hpLost;
            card.triggers.repeat = (card.triggers.repeat ?? 0) + 1;
            this.statuses.delete(casterId + ':repeat');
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
        const card = this.card(event.side, event.casterId, event.cardId, event.baseId);
        card.healing += event.restored;
        card.overheal += event.wasted;
        break;
      }
      case 'shield':
        this.card(event.side, event.casterId, event.cardId, event.baseId).shieldGranted += event.granted;
        break;
      case 'shieldExpired':
        if (event.cardId) this.card(event.side, event.casterId, event.cardId).shieldExpired += event.amount;
        break;
      case 'status': {
        const card = this.card(event.side, event.casterId, event.cardId, event.baseId);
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
        if (event.offerIds.some((id) => /fan_hammer|gatling_volley|ironclad_grit|desperado/.test(id))) {
          s.tier3ScreensSeen += 1;
        }
        break;
    }
  }
}
