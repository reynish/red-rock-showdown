import {
  GAME_LEVEL_CAP,
  MAX_HERO_POWERS,
  POWER_UNLOCK_INTERVAL,
  powerRerollPrice,
  type BountyReward,
  type GamePhase,
  type GameState,
  type Hero,
  type HeroAbility,
} from '../types';
import { isValidDraftScreen, sameDraftScreen } from '../data/abilities';
import { transitionMatch, type MatchOutcome, type MatchWrite } from './match';

export type { MatchOutcome } from './match';
export type DraftKind = 'bounty' | 'power';
export type StageStatus = 'playing' | 'await_bounty' | 'await_power' | 'ended';
export type StageTerminal = 'victory' | 'defeat';

export const POWER_TAKE_HEAL_FRACTION = 0.2;
export const POWER_KEEP_HEAL_FRACTION = 0.35;
export const POWER_KEEP_ATK_BONUS = 3;

export function stageForEncounter(encounter: number): number {
  return Math.ceil(encounter / POWER_UNLOCK_INTERVAL);
}

export function isStageFinalLevel(encounter: number): boolean {
  return encounter % POWER_UNLOCK_INTERVAL === 0;
}

export function effectiveLevelCap(maxLevelCap: number | null): number {
  return Math.min(GAME_LEVEL_CAP, maxLevelCap ?? GAME_LEVEL_CAP);
}

export function computeBountyHeal(hero: Pick<Hero, 'hp' | 'maxHp' | 'bountyHealPct'>): number {
  return Math.min(hero.maxHp, hero.hp + Math.round((hero.maxHp * hero.bountyHealPct) / 100));
}

export function computeFractionHeal(
  hero: Pick<Hero, 'hp' | 'maxHp'>,
  fraction: number,
): number {
  return Math.min(hero.maxHp, hero.hp + Math.round(hero.maxHp * fraction));
}

export type PowerSlotResolver = (cards: readonly HeroAbility[], card: HeroAbility) => readonly number[];
export type PowerOfferRoller = (owned: HeroAbility[], excludeIds: readonly string[]) => HeroAbility[];

export function defaultPowerSlot(
  cards: readonly Pick<HeroAbility, 'tier'>[],
  slots: readonly number[],
): number | null {
  if (slots.length === 0) return null;
  if (slots.length === 1) return slots[0];
  return slots.reduce((best, i) => (cards[i].tier < cards[best].tier ? i : best));
}

export interface StageView {
  encounter: number;
  stage: number;
  status: StageStatus;
  isFinalLevel: boolean;
  effectiveCap: number;
}

export function deriveStage(
  game: Pick<GameState, 'encounter' | 'stage' | 'phase' | 'maxLevelCap'>,
): StageView {
  const status: StageStatus =
    game.phase === 'combat'
      ? 'playing'
      : game.phase === 'bounty_draft'
        ? 'await_bounty'
        : game.phase === 'power_draft'
          ? 'await_power'
          : 'ended';
  return {
    encounter: game.encounter,
    stage: stageForEncounter(game.encounter),
    status,
    isFinalLevel: isStageFinalLevel(game.encounter),
    effectiveCap: effectiveLevelCap(game.maxLevelCap),
  };
}

export type StageOwnWrite =
  | { type: 'RESET_STAGE_SUPPORT' }
  | { type: 'SAVE_BEST'; encounter: number }
  | { type: 'ROLL_OFFERS'; draft: DraftKind }
  | { type: 'APPLY_BOUNTY'; bounty: BountyReward }
  | { type: 'HEAL_FROM_BOUNTY' }
  | { type: 'HEAL_FRACTION'; fraction: number }
  | { type: 'EQUIP_POWER'; slot: number; card: HeroAbility }
  | { type: 'SPEND_GOLD'; amount: number }
  | { type: 'SET_POWER_REROLLS'; count: number }
  | { type: 'SET_POWER_OFFERS'; offers: HeroAbility[] }
  | { type: 'ADD_ATK'; amount: number }
  | { type: 'INCREMENT_LV' }
  | { type: 'SET_ENCOUNTER'; encounter: number; stage: number }
  | { type: 'HIDE_MODAL' }
  | { type: 'SHOW_REWARD' }
  | { type: 'SOUND'; sound: 'victory' | 'defeat' | 'heal' | 'extra_turn' };

export type StageWrite = StageOwnWrite | MatchWrite;

export type StageEvent =
  | { type: 'ENTER'; encounter: number }
  | { type: 'CHECK'; outcome: MatchOutcome }
  | { type: 'PICK_BOUNTY'; index: number }
  | {
      type: 'PICK_POWER';
      choiceIndex: number;
      replaceSlotIndex?: number;
      legalPowerSlots: PowerSlotResolver;
    }
  | { type: 'REROLL_POWER'; rollOffers: PowerOfferRoller }
  | { type: 'CANCEL_REPLACEMENT' };

export type StageIgnoreReason =
  | 'not_combat'
  | 'wrong_phase'
  | 'invalid_encounter'
  | 'invalid_choice'
  | 'keep_requires_full_loadout'
  | 'invalid_slot'
  | 'insufficient_gold'
  | 'unchanged_offers'
  | 'cancelled';

export type StageTransition =
  | {
      kind: 'ignored';
      reason: StageIgnoreReason;
      stop: boolean;
      view: StageView;
      writes: readonly [];
    }
  | {
      kind: 'continue';
      view: StageView;
      stop: false;
      writes: readonly [];
    }
  | {
      kind: 'entered';
      view: StageView;
      previousStage: number;
      crossedStage: boolean;
      resetStageSupport: boolean;
      writes: readonly StageWrite[];
    }
  | {
      kind: 'settled';
      view: StageView;
      outcome: 'won' | 'lost';
      stop: true;
      stageCleared: boolean;
      resetStageSupport: boolean;
      nextPhase: GamePhase;
      draft: DraftKind | null;
      terminal: StageTerminal | null;
      writes: readonly StageWrite[];
    }
  | {
      kind: 'advanced';
      view: StageView;
      draft: DraftKind;
      choiceIndex: number;
      slot: number | null;
      nextEncounter: number;
      nextStage: number;
      crossedStage: boolean;
      resetStageSupport: boolean;
      writes: readonly StageWrite[];
    }
  | {
      kind: 'rerolled';
      view: StageView;
      price: number;
      rerollIndex: number;
      previousIds: string[];
      offerIds: string[];
      writes: readonly StageWrite[];
    };

function encounterEntryWrites(
  game: GameState,
  encounter: number,
): { nextStage: number; crossedStage: boolean; writes: StageWrite[] } {
  const nextStage = stageForEncounter(encounter);
  const crossedStage = nextStage !== game.stage;
  const writes: StageWrite[] = [
    { type: 'CLEAR_DUEL_BOOSTS' },
    { type: 'SET_ENCOUNTER', encounter, stage: nextStage },
  ];
  if (encounter > game.bestEncounter) {
    writes.push({ type: 'SAVE_BEST', encounter });
  }
  if (crossedStage) {
    writes.push({ type: 'RESET_STAGE_SUPPORT' });
  }
  const matchEntry = transitionMatch(game, { type: 'ENTER', encounter });
  if (matchEntry.kind === 'entered') writes.push(...matchEntry.writes);
  writes.push(
    { type: 'SAVE_RUN' },
    { type: 'RENDER_GAME' },
  );
  return { nextStage, crossedStage, writes };
}

function ignored(
  view: StageView,
  reason: StageIgnoreReason,
  stop = false,
): StageTransition {
  return { kind: 'ignored', reason, stop, view, writes: [] };
}

export function transitionStage(game: GameState, event: StageEvent): StageTransition {
  const view = deriveStage(game);

  switch (event.type) {
    case 'ENTER': {
      if (
        !Number.isInteger(event.encounter) ||
        event.encounter < 1 ||
        event.encounter > GAME_LEVEL_CAP
      ) {
        return ignored(view, 'invalid_encounter');
      }
      const { nextStage, crossedStage, writes } = encounterEntryWrites(game, event.encounter);
      return {
        kind: 'entered',
        view: {
          ...view,
          encounter: event.encounter,
          stage: nextStage,
          status: 'playing',
          isFinalLevel: isStageFinalLevel(event.encounter),
        },
        previousStage: game.stage,
        crossedStage,
        resetStageSupport: crossedStage,
        writes,
      };
    }

    case 'CHECK': {
      if (game.phase !== 'combat') return ignored(view, 'not_combat', true);
      if (event.outcome === 'continue') {
        return { kind: 'continue', view, stop: false, writes: [] };
      }
      if (event.outcome === 'lost') {
        return {
          kind: 'settled',
          view,
          outcome: 'lost',
          stop: true,
          stageCleared: false,
          resetStageSupport: false,
          nextPhase: 'defeat',
          draft: null,
          terminal: 'defeat',
          writes: [
            { type: 'CLEAR_DUEL_BOOSTS' },
            { type: 'RENDER_HUD' },
            { type: 'SET_BUSY', isBusy: true },
          ],
        };
      }

      const stageCleared = isStageFinalLevel(game.encounter);
      const capped = game.encounter >= view.effectiveCap;
      const writes: StageWrite[] = [{ type: 'SET_BUSY', isBusy: true }];
      if (stageCleared) writes.push({ type: 'RESET_STAGE_SUPPORT' });
      writes.push(
        { type: 'CLEAR_DUEL_BOOSTS' },
        { type: 'RENDER_HUD' },
        { type: 'SOUND', sound: 'victory' },
        { type: 'SAVE_BEST', encounter: game.encounter },
      );

      if (capped) {
        return {
          kind: 'settled',
          view,
          outcome: 'won',
          stop: true,
          stageCleared,
          resetStageSupport: stageCleared,
          nextPhase: 'victory',
          draft: null,
          terminal: 'victory',
          writes,
        };
      }

      const draft: DraftKind = stageCleared ? 'power' : 'bounty';
      const nextPhase: GamePhase = stageCleared ? 'power_draft' : 'bounty_draft';
      writes.push(
        { type: 'SET_PHASE', phase: nextPhase },
        { type: 'ROLL_OFFERS', draft },
        { type: 'SAVE_RUN' },
        { type: 'SHOW_REWARD' },
      );
      return {
        kind: 'settled',
        view,
        outcome: 'won',
        stop: true,
        stageCleared,
        resetStageSupport: stageCleared,
        nextPhase,
        draft,
        terminal: null,
        writes,
      };
    }

    case 'PICK_BOUNTY': {
      if (game.phase !== 'bounty_draft') return ignored(view, 'wrong_phase');
      if (game.encounter >= GAME_LEVEL_CAP) return ignored(view, 'invalid_encounter');
      const bounty =
        Number.isInteger(event.index) && event.index >= 0
          ? game.pendingBounties[event.index]
          : undefined;
      if (!bounty) return ignored(view, 'invalid_choice');

      const nextEncounter = game.encounter + 1;
      const entry = encounterEntryWrites(game, nextEncounter);
      return {
        kind: 'advanced',
        view,
        draft: 'bounty',
        choiceIndex: event.index,
        slot: null,
        nextEncounter,
        nextStage: entry.nextStage,
        crossedStage: entry.crossedStage,
        resetStageSupport: entry.crossedStage,
        writes: [
          { type: 'APPLY_BOUNTY', bounty },
          { type: 'HEAL_FROM_BOUNTY' },
          { type: 'INCREMENT_LV' },
          { type: 'SOUND', sound: 'heal' },
          { type: 'CLEAR_OFFERS' },
          { type: 'HIDE_MODAL' },
          ...entry.writes,
        ],
      };
    }

    case 'PICK_POWER': {
      if (game.phase !== 'power_draft') return ignored(view, 'wrong_phase');
      if (game.encounter >= GAME_LEVEL_CAP) return ignored(view, 'invalid_encounter');
      const cards = game.hero.abilities;
      let slot: number | null = null;
      let picked: HeroAbility | undefined;
      let healFraction = POWER_TAKE_HEAL_FRACTION;
      let sound: 'heal' | 'extra_turn' = 'extra_turn';

      if (event.choiceIndex === -1) {
        if (cards.length < MAX_HERO_POWERS) return ignored(view, 'keep_requires_full_loadout');
        healFraction = POWER_KEEP_HEAL_FRACTION;
        sound = 'heal';
      } else {
        picked =
          Number.isInteger(event.choiceIndex) && event.choiceIndex >= 0
            ? game.pendingPowers[event.choiceIndex]
            : undefined;
        if (!picked) return ignored(view, 'invalid_choice');
        const slots = event.legalPowerSlots(cards, picked);
        slot = event.replaceSlotIndex ?? defaultPowerSlot(cards, slots);
        if (slot === null || !slots.includes(slot)) return ignored(view, 'invalid_slot');
      }

      const nextEncounter = game.encounter + 1;
      const entry = encounterEntryWrites(game, nextEncounter);
      const writes: StageWrite[] = [];
      if (picked && slot !== null) writes.push({ type: 'EQUIP_POWER', slot, card: picked });
      writes.push({ type: 'HEAL_FRACTION', fraction: healFraction });
      if (event.choiceIndex === -1) {
        writes.push({ type: 'ADD_ATK', amount: POWER_KEEP_ATK_BONUS });
      }
      writes.push(
        { type: 'INCREMENT_LV' },
        { type: 'SOUND', sound },
        { type: 'CLEAR_OFFERS' },
        { type: 'HIDE_MODAL' },
        ...entry.writes,
      );
      return {
        kind: 'advanced',
        view,
        draft: 'power',
        choiceIndex: event.choiceIndex,
        slot,
        nextEncounter,
        nextStage: entry.nextStage,
        crossedStage: entry.crossedStage,
        resetStageSupport: entry.crossedStage,
        writes,
      };
    }

    case 'REROLL_POWER': {
      if (game.phase !== 'power_draft') return ignored(view, 'wrong_phase');
      if (game.encounter >= GAME_LEVEL_CAP) return ignored(view, 'invalid_encounter');
      const price = powerRerollPrice(game.powerDraftRerolls);
      if (game.gold < price) return ignored(view, 'insufficient_gold');
      const previousIds = game.pendingPowers.map((card) => card.id);
      const offers = event.rollOffers(game.hero.abilities, previousIds);
      if (!isValidDraftScreen(offers, game.hero.abilities) || sameDraftScreen(offers, game.pendingPowers)) {
        return ignored(view, 'unchanged_offers');
      }
      const rerollIndex = game.powerDraftRerolls + 1;
      return {
        kind: 'rerolled',
        view,
        price,
        rerollIndex,
        previousIds,
        offerIds: offers.map((card) => card.id),
        writes: [
          { type: 'SPEND_GOLD', amount: price },
          { type: 'SET_POWER_REROLLS', count: rerollIndex },
          { type: 'SET_POWER_OFFERS', offers },
          { type: 'SAVE_RUN' },
          { type: 'SHOW_REWARD' },
        ],
      };
    }

    case 'CANCEL_REPLACEMENT':
      return ignored(view, game.phase === 'power_draft' ? 'cancelled' : 'wrong_phase');
  }
}
