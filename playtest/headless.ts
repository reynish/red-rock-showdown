import { gemBonus, personaDraft, weights, type Persona } from './personas';
import { SoundFX } from '../src/audio/sound-fx';
import { getAllAbilities, legalPowerSlots } from '../src/data/abilities';
import {
  COLS,
  GAME_LEVEL_CAP,
  MAX_HERO_POWERS,
  POWER_UNLOCK_INTERVAL,
  ROWS,
  TILE_TYPES,
  type AbilityColor,
  type AbilityTier,
  type DuelActor,
  type GamePhase,
  type HeroAbility,
  type PowerBoost,
  type TileType,
} from '../src/types';
import { calculateHitDamage, calculateSkullDamage } from '../src/engine/actions';
import { findAllValidMoves, findMatches, swapCells } from '../src/engine/board';
import {
  attemptSwap,
  chooseBounty,
  choosePower,
  selectTargetEnemy,
  startNewGame,
} from '../src/engine/combat';
import { getTargetEnemy, state } from '../src/engine/state';
import type {
  BaselinePolicyName,
  BatchSimReport,
  DraftOptionSummary,
  HeuristicWeights,
  LegalMoveSummary,
  RunTelemetry,
  StateSnapshot,
  TierPreference,
  TurnActionResult,
} from './types';

export type {
  BaselinePolicyName,
  BatchSimReport,
  DraftOptionSummary,
  HeuristicWeights,
  LegalMoveSummary,
  RunTelemetry,
  StateSnapshot,
  TierPreference,
  TurnActionResult,
} from './types';

export const DEFAULT_MAX_LEVEL = 15;
export const DEFAULT_MAX_MOVES = 24;

export type MoveOrdering = 'board' | 'ranked';

export interface ObservationOptions {
  includeBoard?: boolean;
  maxMoves?: number;
  maxLevel?: number | null;
  moveOrdering?: MoveOrdering;
}

const TILE_CHAR: Record<TileType, string> = {
  skull: 'X',
  dynamite: 'D',
  gold: 'G',
  star: 'S',
  tonic: 'T',
  cactus: 'C',
};

const COMPACT_POWER_DESC: Record<string, string> = {
  snap_shot: '1.65xATK',
  spur_jab: '0.9xATK +TURN',
  dust_cloak: '+12%HP +18SHD',
  sawed_off: '0.95xATK ALL',
  firecracker: '1.2xATK +2x2blast',
  deadeye: '2.6xATK',
  quickdraw: '1.45xATK +TURN',
  cover: '+22%HP +35SHD',
  buckshot: '1.5xATK ALL',
  dynamite_toss: '1.95xATK +3x3blast',
  high_noon: '3.8xATK(1.5xspill)',
  desperado: '2.2xATK +TURN +3chg',
  ironclad_grit: '+38%HP +65SHD',
  gatling_volley: '2.35xATK ALL',
  fan_hammer: '2.9xATK +3x3blast',
};

const COMPACT_BOUNTY_DESC: Record<string, string> = {
  iron_sights: '+4ATK',
  iron_constitution: '+30MaxHP',
  saloon_tonic: '+5pp bounty heal',
  hollow_points: '+0.25xAbilityPwr',
};

function normalizeMaxLevel(
  val: number | null | undefined,
  fallback: number | null,
): number | null {
  if (val === undefined) return fallback;
  if (val === null || !Number.isFinite(val) || val <= 0) return null;
  return Math.max(1, Math.min(GAME_LEVEL_CAP, Math.floor(val)));
}

function slug(text: string): string {
  return text.trim().replace(/\s+/g, '_');
}

let audioSilenced = false;
function silenceHeadlessAudio(): void {
  if (audioSilenced || typeof window !== 'undefined') return;
  audioSilenced = true;
  const noop = () => {};
  SoundFX.select = noop;
  SoundFX.swap = noop;
  SoundFX.invalid = noop;
  SoundFX.match = noop;
  SoundFX.gunshot = noop;
  SoundFX.boom = noop;
  SoundFX.heal = noop;
  SoundFX.extraTurn = noop;
  SoundFX.victory = noop;
  SoundFX.defeat = noop;
}

function isHitBoostArmed(card: HeroAbility, actor: DuelActor): boolean {
  if (card.boost?.stat === 'nextAttack') return actor.pendingHitBoosts.attack?.cardId === card.id;
  if (card.boost?.stat === 'nextDefense') return actor.pendingHitBoosts.defense?.cardId === card.id;
  return false;
}

function snapshotPower(card: HeroAbility, actor: DuelActor) {
  const { id, name, tier, color, current, max, hasDirectEffect, support } = card;
  return { id, name, tier, color, current, max, hasDirectEffect, support: support && { ...support },
    boost: card.boost && { ...card.boost }, boostActive: actor.boostedCards.has(id), boostArmed: isHitBoostArmed(card, actor) };
}

function snapshotPendingHitBoosts(actor: DuelActor) {
  return {
    attack: actor.pendingHitBoosts.attack ? { ...actor.pendingHitBoosts.attack } : null,
    defense: actor.pendingHitBoosts.defense ? { ...actor.pendingHitBoosts.defense } : null,
  };
}

// The same legal swap can be aimed at outlaws with different defenses and pending guards.
function hitsLethally(raw: number, target: Pick<DuelActor, 'defense' | 'pendingHitBoosts'> & { hp: number; shield: number }): boolean {
  return raw > 0 && calculateHitDamage(raw, target.defense, null, target.pendingHitBoosts.defense?.amount ?? null) >= target.hp + target.shield;
}

function usefulCharge(card: HeroAbility, boosted: ReadonlyMap<string, PowerBoost>): boolean {
  return card.hasDirectEffect || !!card.support || (!!card.boost && !boosted.has(card.id));
}

function formatBoost(card: HeroAbility, actor: DuelActor): string {
  const boost = card.boost;
  if (!boost) return '';
  if (boost.stat === 'nextAttack' || boost.stat === 'nextDefense') {
    const sign = boost.stat === 'nextAttack' ? '+' : '-';
    const status = isHitBoostArmed(card, actor) ? 'armed' : actor.boostedCards.has(card.id) ? 'used' : 'first cast';
    return ` nextHit${sign}${Math.round(boost.amount * 100)}%(${status})`;
  }
  return ` ${boost.stat}+${boost.amount}(${actor.boostedCards.has(card.id) ? 'active' : 'first cast'})`;
}

function compactPowerDesc(card: HeroAbility): string {
  const known = COMPACT_POWER_DESC[card.id];
  if (known) return known;
  if (!card.hasDirectEffect && !card.support && (card.boost?.stat === 'nextAttack' || card.boost?.stat === 'nextDefense')) {
    return 'first-cast hit boost';
  }
  return card.desc.replace(/×/g, 'x');
}

function formatHeroPower(card: HeroAbility, actor: DuelActor): string {
  if (card.boost?.stat === 'nextAttack' || card.boost?.stat === 'nextDefense') {
    return `${compactPowerDesc(card)}${formatBoost(card, actor)}`;
  }
  return actor.boostedCards.has(card.id) ? `${card.desc} (active)` : compactPowerDesc(card);
}

function formatPendingHitBoosts(actor: DuelActor): string {
  const parts: string[] = [];
  if (actor.pendingHitBoosts.attack) parts.push(`NextHit:+${Math.round(actor.pendingHitBoosts.attack.amount * 100)}%`);
  if (actor.pendingHitBoosts.defense) parts.push(`NextTaken:-${Math.round(actor.pendingHitBoosts.defense.amount * 100)}%`);
  return parts.length ? ` ${parts.join(' ')}` : '';
}

function formatPowerBonuses(bonuses: Record<AbilityColor, number>): string {
  return Object.entries(bonuses)
    .filter(([, amount]) => amount > 0)
    .map(([color, amount]) => `${color} +${Math.round(amount * 100)}%`)
    .join(', ');
}

function snapshotEquippedPowers(): {
  id: string;
  name: string;
  tier: AbilityTier;
  color: AbilityColor;
  max: number;
}[] {
  return state.hero.abilities.map((a) => ({
    id: a.id,
    name: a.name,
    tier: a.tier,
    color: a.color,
    max: a.max,
  }));
}

function createEmptyTelemetry(maxLevel: number | null): RunTelemetry {
  return {
    outcome: 'in_progress',
    maxLevel,
    levelReached: 1,
    stageReached: 1,
    totalPlayerSwaps: 0,
    extraTurnsEarned: 0,
    enemyExtraTurnsEarned: 0,
    totalDamageDealt: 0,
    totalDamageTaken: 0,
    totalDamageBlockedByHero: 0,
    totalDamageBlockedByEnemies: 0,
    equippedPowers: [],
    powersDrafted: [],
    bountiesPicked: [],
    hpByLevelStart: {},
    turnsPerLevel: {},
  };
}

function getPhase(): GamePhase {
  return state.phase;
}

export class HeadlessPlaytestSession {
  private includeBoard: boolean;
  private maxMoves: number;
  private maxLevel: number | null;
  private moveOrdering: MoveOrdering;
  private telemetry: RunTelemetry;
  private heuristicWeights: HeuristicWeights = {};

  constructor(opts?: ObservationOptions, private readonly persona: Persona = 'Generalist') {
    this.heuristicWeights = weights[persona];
    this.includeBoard = opts?.includeBoard ?? false;
    this.maxMoves = opts?.maxMoves ?? DEFAULT_MAX_MOVES;
    this.maxLevel = normalizeMaxLevel(opts?.maxLevel, DEFAULT_MAX_LEVEL);
    this.moveOrdering = opts?.moveOrdering ?? 'board';
    silenceHeadlessAudio();
    state.instantMode = true;
    this.telemetry = createEmptyTelemetry(this.maxLevel);
    this.reset();
  }

  public getMaxLevel(): number | null {
    return this.maxLevel;
  }

  /**
   * Set persona scoring weights for the shared `heuristic` policy bot (null clears to neutral).
   * Persists across `reset()`/`new` runs so multi-game harnesses can set it once per session.
   */
  public setHeuristicWeights(weights: HeuristicWeights | null): void {
    this.heuristicWeights = weights ?? {};
  }

  private getCurrentTurnNumber(): number {
    const swaps = this.telemetry.turnsPerLevel[state.encounter] ?? 0;
    return state.phase === 'combat' ? swaps + 1 : Math.max(1, swaps);
  }

  public getBoardRowStrings(): string[] {
    if (state.board.length !== ROWS) return [];
    const rows: string[] = [];
    for (let r = 0; r < ROWS; r++) {
      let rowStr = '';
      for (let c = 0; c < COLS; c++) {
        const cell = state.board[r][c];
        rowStr += cell ? TILE_CHAR[cell] : '.';
      }
      rows.push(rowStr);
    }
    return rows;
  }

  public getSnapshot(): StateSnapshot {
    const activeTarget = getTargetEnemy();
    let targetEnemyIndex: number | null = null;
    const enemies = state.enemies.map((e, idx) => {
      const isTarget = Boolean(activeTarget && activeTarget.id === e.id && e.hp > 0);
      if (isTarget) targetEnemyIndex = idx;
      return {
        index: idx,
        name: e.name,
        hp: e.hp,
        maxHp: e.maxHp,
        shield: e.shield,
        atk: e.atk,
        isTarget,
        defense: e.defense,
        provisionalHp: e.provisionalHp,
        abilityMult: e.abilityMult,
        pendingHitBoosts: snapshotPendingHitBoosts(e),
        abilities: e.abilities.map(card => snapshotPower(card, e)),
      };
    });

    return {
      level: state.encounter,
      maxLevel: state.maxLevelCap,
      stage: state.stage,
      phase: state.phase,
      turnNumber: this.getCurrentTurnNumber(),
      hero: {
        lv: state.hero.lv,
        hp: state.hero.hp,
        maxHp: state.hero.maxHp,
        shield: state.hero.shield,
        atk: state.hero.atk,
        defense: state.hero.defense,
        provisionalHp: state.hero.provisionalHp,
        bountyHealPct: state.hero.bountyHealPct,
        abilityMult: state.hero.abilityMult,
        pendingHitBoosts: snapshotPendingHitBoosts(state.hero),
        powerBonuses: { ...state.hero.powerBonuses },
        powers: state.hero.abilities.map((card, slot) => ({ slot, ...snapshotPower(card, state.hero) })),
      },
      enemyPowerBonuses: { ...state.enemyPowerBonuses },
      targetEnemyIndex,
      enemies,
      boardRows: this.getBoardRowStrings(),
    };
  }

  private makeResult(
    ok: boolean,
    actionSummary: string,
    events: string[],
    error?: string,
  ): TurnActionResult {
    return {
      ok,
      ...(error !== undefined ? { error } : {}),
      actionSummary,
      events,
      phase: state.phase,
      encounter: state.encounter,
      turnNumber: this.getCurrentTurnNumber(),
      observation: this.formatObservation(),
    };
  }

  public reset(opts?: ObservationOptions): TurnActionResult {
    if (opts?.includeBoard !== undefined) this.includeBoard = opts.includeBoard;
    if (opts?.maxMoves !== undefined) this.maxMoves = opts.maxMoves;
    if (opts?.maxLevel !== undefined) {
      this.maxLevel = normalizeMaxLevel(opts.maxLevel, this.maxLevel);
    }
    if (opts?.moveOrdering !== undefined) this.moveOrdering = opts.moveOrdering;

    silenceHeadlessAudio();
    state.instantMode = true;
    state.maxLevelCap = this.maxLevel;
    startNewGame();
    state.maxLevelCap = this.maxLevel;

    this.telemetry = {
      outcome: 'in_progress',
      maxLevel: this.maxLevel,
      levelReached: state.encounter,
      stageReached: state.stage,
      totalPlayerSwaps: 0,
      extraTurnsEarned: 0,
      enemyExtraTurnsEarned: 0,
      totalDamageDealt: 0,
      totalDamageTaken: 0,
      totalDamageBlockedByHero: 0,
      totalDamageBlockedByEnemies: 0,
      equippedPowers: snapshotEquippedPowers(),
      powersDrafted: [],
      bountiesPicked: [],
      hpByLevelStart: { [state.encounter]: state.hero.hp },
      turnsPerLevel: { [state.encounter]: 0 },
    };

    const capStr = this.maxLevel !== null ? `${state.encounter}/${this.maxLevel}` : `${state.encounter}/${GAME_LEVEL_CAP}`;
    return this.makeResult(true, 'Started new run at Level 1', [`Started new run (Lv ${capStr})`]);
  }

  public getTelemetry(): RunTelemetry {
    return {
      ...this.telemetry,
      equippedPowers: this.telemetry.equippedPowers.map((p) => ({ ...p })),
      powersDrafted: [...this.telemetry.powersDrafted],
      bountiesPicked: [...this.telemetry.bountiesPicked],
      hpByLevelStart: { ...this.telemetry.hpByLevelStart },
      turnsPerLevel: { ...this.telemetry.turnsPerLevel },
    };
  }

  public getLegalMoves(moveOrdering?: MoveOrdering): LegalMoveSummary[] {
    if (state.phase !== 'combat') return [];

    const ordering = moveOrdering ?? this.moveOrdering;
    const candidates = findAllValidMoves();
    const scored = candidates.map((m) => {
      const countsByType: Record<string, number> = {};
      for (const cell of m.res.matchedList) {
        countsByType[cell.type] = (countsByType[cell.type] ?? 0) + 1;
      }

      const skulls = countsByType.skull ?? 0;
      const skullBoost = state.hero.pendingHitBoosts.attack === null ? 1 : 1 + state.hero.pendingHitBoosts.attack.amount;
      const estimatedSkullDamage = calculateSkullDamage(state.hero.atk, skulls) * skullBoost;

      const matchParts: string[] = [];
      for (const t of TILE_TYPES) {
        const cnt = countsByType[t];
        if (!cnt) continue;
        if (t === 'skull') {
          matchParts.push(`${cnt}X ~${calculateHitDamage(estimatedSkullDamage, 0)}dmg`);
        } else {
          matchParts.push(`${cnt}${TILE_CHAR[t]}`);
        }
      }

      const tags: string[] = [];
      if (m.res.hasExtraTurn) tags.push('+TURN');
      for (const ab of state.hero.abilities) {
        const gain = countsByType[ab.color] ?? 0;
        if (gain > 0) {
          const pSlug = slug(ab.name);
          if (ab.current + gain >= ab.max) {
            tags.push(`FIRE:${pSlug}`);
          } else {
            tags.push(`+${gain}${ab.color}`);
          }
        }
      }

      const tagStr = tags.length > 0 ? ` ${tags.join(' ')}` : '';
      const label = `(${m.r1},${m.c1}-${m.r2},${m.c2}) ${matchParts.join('+')}${tagStr}`;

      // Deterministic tactical ranking: Wave clear / Extra turn > Ready powers / Lethal skull > Charges & Damage
      const target = getTargetEnemy();
      const livingEnemies = state.enemies.filter((e) => e.hp > 0);
      const hpRatio = state.hero.hp / Math.max(1, state.hero.maxHp);

      let score = 0;
      if (livingEnemies.length === 1 && target && hitsLethally(estimatedSkullDamage, target)) {
        score += 2500;
      }
      if (m.res.hasExtraTurn) score += 1100;
      if (target && hitsLethally(estimatedSkullDamage, target)) score += 360;

      for (const ab of state.hero.abilities) {
        const gain = countsByType[ab.color] ?? 0;
        if (gain > 0 && usefulCharge(ab, state.hero.boostedCards)) {
          const needed = Math.max(1, ab.max - ab.current);
          score += Math.min(gain, needed + 1) * 24;
          if (ab.current + gain >= ab.max) {
            if (ab.hasDirectEffect && ab.color === 'star') score += 680;
            else if (ab.hasDirectEffect && ab.color === 'cactus') {
              score += hpRatio < 0.7 ? 200 + (1 - hpRatio) * 220 : state.hero.shield === 0 ? 95 : 35;
            } else if (ab.hasDirectEffect && ab.color === 'tonic') score += 95 * livingEnemies.length;
            else score += ab.hasDirectEffect ? 145 : ab.boost && !state.hero.boostedCards.has(ab.id) ? 125 : 55;
          }
        }
      }

      score += estimatedSkullDamage * 3.4 + skulls * 8;

      for (const enemy of livingEnemies) {
        for (const eab of enemy.abilities) {
          if (!usefulCharge(eab, enemy.boostedCards)) continue;
          const eg = countsByType[eab.color] ?? 0;
          if (eg > 0) score += eab.current + eg >= eab.max ? 38 : eg * 4;
        }
      }

      score += m.res.matchedList.length * 4 + (m.r1 + m.r2) * 0.4;

      return {
        r1: m.r1,
        c1: m.c1,
        r2: m.r2,
        c2: m.c2,
        matchedCount: m.res.matchedList.length,
        hasExtraTurn: m.res.hasExtraTurn,
        countsByType,
        estimatedSkullDamage,
        label,
        score,
      };
    });

    scored.sort((a, b) => {
      if (ordering === 'ranked' && b.score !== a.score) return b.score - a.score;
      if (a.r1 !== b.r1) return a.r1 - b.r1;
      if (a.c1 !== b.c1) return a.c1 - b.c1;
      if (a.r2 !== b.r2) return a.r2 - b.r2;
      return a.c2 - b.c2;
    });

    return scored.map((item, index) => ({
      index,
      r1: item.r1,
      c1: item.c1,
      r2: item.r2,
      c2: item.c2,
      matchedCount: item.matchedCount,
      hasExtraTurn: item.hasExtraTurn,
      countsByType: item.countsByType,
      estimatedSkullDamage: item.estimatedSkullDamage,
      label: item.label,
    }));
  }

  public getDraftOptions(): DraftOptionSummary[] {
    if (state.phase === 'power_draft') {
      return state.pendingPowers.map((p, index) => ({
        index,
        id: p.id,
        title: p.name,
        tier: p.tier,
        color: p.color,
        maxGems: p.max,
        desc: p.desc,
      }));
    }
    if (state.phase === 'bounty_draft') {
      return state.pendingBounties.map((b, index) => ({
        index,
        id: b.id,
        title: b.title,
        desc: b.desc,
      }));
    }
    return [];
  }

  public formatObservation(opts?: ObservationOptions): string {
    const includeBoard = opts?.includeBoard ?? this.includeBoard;
    const maxMoves = opts?.maxMoves ?? this.maxMoves;
    const moveOrdering = opts?.moveOrdering ?? this.moveOrdering;
    const lines: string[] = [];

    const turnNum = this.getCurrentTurnNumber();
    const capStr = state.maxLevelCap !== null ? String(state.maxLevelCap) : String(GAME_LEVEL_CAP);
    const h = state.hero;
    const multStr = Number.isInteger(h.abilityMult)
      ? `${h.abilityMult.toFixed(1)}x`
      : `${+h.abilityMult.toFixed(2)}x`;
    const apStr = state.phase === 'combat' && state.ap > 1 ? ` AP:${state.ap}` : '';

    lines.push(
      `LV ${state.encounter}/${capStr} Stg${state.stage} T${turnNum} ${state.phase}${apStr} | Hero LV${h.lv} HP:${h.hp}/${h.maxHp} SHD:${h.shield} ATK:${h.atk} Heal:${h.bountyHealPct}% Mult:${multStr} DR:${Math.round(h.defense * 100)}% TempHP:${h.provisionalHp}${formatPendingHitBoosts(h)}`,
    );

    const bonuses = formatPowerBonuses(h.powerBonuses);
    if (bonuses) lines.push(`Stage power bonuses: ${bonuses}`);
    if (h.abilities.length === 0) {
      lines.push(`Powers(0/${MAX_HERO_POWERS}): none`);
    } else {
      const powerStrs = h.abilities.map((ab, idx) => {
        return `[${idx}]${slug(ab.name)}(T${ab.tier} ${ab.color} ${ab.current}/${ab.max}: ${formatHeroPower(ab, h)})`;
      });
      lines.push(`Powers(${h.abilities.length}/${MAX_HERO_POWERS}): ${powerStrs.join(' | ')}`);
    }

    if (state.phase === 'combat') {
      const activeTarget = getTargetEnemy();
      const enemyStrs = state.enemies.map((e, idx) => {
        if (e.hp <= 0) {
          return `[${idx}]DEAD`;
        }
        const focusMark = activeTarget && activeTarget.id === e.id ? '*' : '';
        const powers = e.abilities.map(card => {
          const support = card.support
            ? `->${TILE_CHAR[card.support.target]}+${Math.round(card.support.amount * 100)}%`
            : '';
          return `${slug(card.name)} T${card.tier}${TILE_CHAR[card.color]}:${card.current}/${card.max}${support}${formatBoost(card, e)}`;
        });
        const pwr = powers.length ? ` (${powers.join(',')})` : '';
        return `[${idx}]${focusMark}${slug(e.name)} ${e.hp}/${e.maxHp}hp${e.shield ? ` ${e.shield}shd` : ''} ${e.atk}atk DR:${Math.round(e.defense * 100)}% TempHP:${e.provisionalHp} Mult:${e.abilityMult}x${formatPendingHitBoosts(e)}${pwr}`;
      });
      lines.push(`Outlaws: ${enemyStrs.join(' | ')}`);
      const enemyBonuses = formatPowerBonuses(state.enemyPowerBonuses);
      if (enemyBonuses) lines.push(`Outlaw power bonuses: ${enemyBonuses}`);

      if (includeBoard && state.board.length === ROWS) {
        const rowTokens = this.getBoardRowStrings().map((s, r) => `r${r}:${s}`);
        lines.push(`Board: ${rowTokens.join(' ')}`);
      }

      const moves = this.getLegalMoves(moveOrdering);
      const shown = moves.slice(0, Math.max(1, maxMoves));
      const moveStrs = shown.map((m) => `${m.index}:${m.label}`);
      lines.push(`Moves(${shown.length}/${moves.length}): ${moveStrs.join(' | ')}`);
    } else if (state.phase === 'power_draft') {
      const optsStrs = this.getDraftOptions().map((opt) => {
        const shortDesc = COMPACT_POWER_DESC[opt.id] ?? opt.desc.replace(/×/g, 'x');
        const slots = legalPowerSlots(h.abilities, state.pendingPowers[opt.index].color);
        const restriction = slots.length === 1 && slots[0] < h.abilities.length ? ` r:${slots[0]} only` : '';
        return `${opt.index}:${slug(opt.title)}${restriction}(T${opt.tier} ${opt.color} ${opt.maxGems}g: ${shortDesc})`;
      });
      if (h.abilities.length >= MAX_HERO_POWERS) {
        lines.push(
          `PowerDraft(4/4 FULL -> p:0..2 + r:0..3 [+20%HP] or -1:KEEP[+35%HP,+3ATK]): ${optsStrs.join(' | ')}`,
        );
      } else {
        const nextSlot = h.abilities.length + 1;
        lines.push(
          `PowerDraft(add to slot ${nextSlot}/${MAX_HERO_POWERS} or replace matching color, +20%HP): ${optsStrs.join(' | ')}`,
        );
      }
    } else if (state.phase === 'bounty_draft') {
      const bountyStrs = this.getDraftOptions().map((opt) => {
        const shortDesc = COMPACT_BOUNTY_DESC[opt.id] ?? opt.desc;
        return `${opt.index}:${slug(opt.title)}(${shortDesc})`;
      });
      lines.push(`BountyDraft: ${bountyStrs.join(' | ')}`);
    } else {
      lines.push(
        `END: ${state.phase.toUpperCase()} LV ${state.encounter}/${capStr} | Swaps:${this.telemetry.totalPlayerSwaps} Extra:${this.telemetry.extraTurnsEarned} Dealt:${this.telemetry.totalDamageDealt} Taken:${this.telemetry.totalDamageTaken}`,
      );
    }

    return lines.join('\n');
  }

  private async executeTrackedSwap(
    r1: number,
    c1: number,
    r2: number,
    c2: number,
    actionSummary: string,
  ): Promise<TurnActionResult> {
    if (state.phase !== 'combat') {
      return this.makeResult(
        false,
        actionSummary,
        [],
        `Cannot swap when phase is '${state.phase}'.`,
      );
    }

    if (
      !Number.isInteger(r1) ||
      !Number.isInteger(c1) ||
      !Number.isInteger(r2) ||
      !Number.isInteger(c2) ||
      r1 < 0 ||
      r1 >= ROWS ||
      r2 < 0 ||
      r2 >= ROWS ||
      c1 < 0 ||
      c1 >= COLS ||
      c2 < 0 ||
      c2 >= COLS ||
      Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1
    ) {
      return this.makeResult(
        false,
        actionSummary,
        [],
        `Invalid swap (${r1},${c1})<->(${r2},${c2}): coordinates must be adjacent in-bounds cells.`,
      );
    }

    // Pre-verify match validity so invalid swaps do not pollute turn counters
    swapCells(state.board, r1, c1, r2, c2);
    const preview = findMatches(state.board);
    swapCells(state.board, r1, c1, r2, c2);
    if (preview.matchedList.length === 0) {
      return this.makeResult(
        false,
        actionSummary,
        [],
        `Invalid swap (${r1},${c1})<->(${r2},${c2}): creates no match.`,
      );
    }

    state.instantMode = true;

    const encounterBefore = state.encounter;
    const enemiesBefore = state.enemies.map((e) => ({ name: e.name, hp: e.hp }));

    let dmgDealt = 0;
    let dmgTaken = 0;
    let shieldBlocked = 0;
    let enemyShieldBlocked = 0;
    let enemyExtraTurnsEarned = 0;
    let heroHealed = 0;
    let enemyHealed = 0;
    let enemyTurnOccurred = false;
    const heroPowersFired: string[] = [];
    const enemyPowersFired: string[] = [];

    // Attach lightweight property observers during attemptSwap to capture exact deltas
    // even when heals and damage occur within the same player+enemy turn cycle.
    // Temporary HP grants and expiry change max HP before the HP setter fires.
    // Neither is combat healing or damage.
    let heroMaxHp = state.hero.maxHp;
    const enemyMaxHp = state.enemies.map(e => e.maxHp);
    let heroHpVal = state.hero.hp;
    let heroShieldVal = state.hero.shield;
    let turnVal = state.turn;
    let apVal = state.ap;
    const enemyHpVals = state.enemies.map((e) => e.hp);
    const enemyShieldVals = state.enemies.map((e) => e.shield);
    const origHeroExecs = state.hero.abilities.map((ab) => ab.execute);
    const origEnemyExecs = state.enemies.map((e) => e.abilities.map((ab) => ab.execute));

    Object.defineProperty(state.hero, 'hp', {
      configurable: true,
      enumerable: true,
      get: () => heroHpVal,
      set: (v: number) => {
        if (heroMaxHp === state.hero.maxHp) {
          if (v < heroHpVal) dmgTaken += heroHpVal - v;
          else if (v > heroHpVal) heroHealed += v - heroHpVal;
        }
        heroMaxHp = state.hero.maxHp;
        heroHpVal = v;
      },
    });

    Object.defineProperty(state.hero, 'shield', {
      configurable: true,
      enumerable: true,
      get: () => heroShieldVal,
      set: (v: number) => {
        if (v < heroShieldVal) shieldBlocked += heroShieldVal - v;
        heroShieldVal = v;
      },
    });

    Object.defineProperty(state, 'turn', {
      configurable: true,
      enumerable: true,
      get: () => turnVal,
      set: (v: typeof state.turn) => {
        if (v === 'enemy') enemyTurnOccurred = true;
        turnVal = v;
      },
    });

    Object.defineProperty(state, 'ap', {
      configurable: true,
      enumerable: true,
      get: () => apVal,
      set: (value: number) => {
        // Enemy AP increases once per extra move and remains capped at four.
        if (turnVal === 'enemy' && value > 1 && value >= apVal) enemyExtraTurnsEarned++;
        apVal = value;
      },
    });

    state.enemies.forEach((enemy, idx) => {
      Object.defineProperty(enemy, 'hp', {
        configurable: true,
        enumerable: true,
        get: () => enemyHpVals[idx],
        set: (v: number) => {
          if (enemyMaxHp[idx] === enemy.maxHp) {
            if (v < enemyHpVals[idx]) dmgDealt += enemyHpVals[idx] - v;
            else if (v > enemyHpVals[idx]) enemyHealed += v - enemyHpVals[idx];
          }
          enemyMaxHp[idx] = enemy.maxHp;
          enemyHpVals[idx] = v;
        },
      });
      Object.defineProperty(enemy, 'shield', {
        configurable: true,
        enumerable: true,
        get: () => enemyShieldVals[idx],
        set: (value: number) => {
          if (value < enemyShieldVals[idx]) enemyShieldBlocked += enemyShieldVals[idx] - value;
          enemyShieldVals[idx] = value;
        },
      });
      enemy.abilities.forEach((eab, j) => {
        const orig = origEnemyExecs[idx][j];
        eab.execute = async (...args) => {
          enemyPowersFired.push(`${enemy.name}: ${eab.name}`);
          return orig(...args);
        };
      });
    });

    state.hero.abilities.forEach((ab, i) => {
      const orig = origHeroExecs[i];
      ab.execute = async (options) => {
        heroPowersFired.push(ab.name);
        return orig(options);
      };
    });

    try {
      await attemptSwap(r1, c1, r2, c2);
    } finally {
      Object.defineProperty(state.hero, 'hp', {
        value: heroHpVal,
        writable: true,
        enumerable: true,
        configurable: true,
      });
      Object.defineProperty(state.hero, 'shield', {
        value: heroShieldVal,
        writable: true,
        enumerable: true,
        configurable: true,
      });
      Object.defineProperty(state, 'turn', {
        value: turnVal,
        writable: true,
        enumerable: true,
        configurable: true,
      });
      Object.defineProperty(state, 'ap', {
        value: apVal,
        writable: true,
        enumerable: true,
        configurable: true,
      });
      state.enemies.forEach((enemy, idx) => {
        Object.defineProperty(enemy, 'hp', {
          value: enemyHpVals[idx],
          writable: true,
          enumerable: true,
          configurable: true,
        });
        Object.defineProperty(enemy, 'shield', {
          value: enemyShieldVals[idx],
          writable: true,
          enumerable: true,
          configurable: true,
        });
        enemy.abilities.forEach((eab, j) => {
          eab.execute = origEnemyExecs[idx][j];
        });
      });
      state.hero.abilities.forEach((ab, i) => {
        ab.execute = origHeroExecs[i];
      });
    }

    const phaseAfter = getPhase();
    const earnedExtraTurn = phaseAfter === 'combat' && !enemyTurnOccurred;

    this.telemetry.totalPlayerSwaps += 1;
    this.telemetry.turnsPerLevel[encounterBefore] =
      (this.telemetry.turnsPerLevel[encounterBefore] ?? 0) + 1;
    this.telemetry.totalDamageDealt += dmgDealt;
    this.telemetry.totalDamageTaken += dmgTaken;
    this.telemetry.totalDamageBlockedByHero += shieldBlocked;
    this.telemetry.totalDamageBlockedByEnemies += enemyShieldBlocked;
    this.telemetry.enemyExtraTurnsEarned += enemyExtraTurnsEarned;
    if (earnedExtraTurn) {
      this.telemetry.extraTurnsEarned += 1;
    }
    this.telemetry.levelReached = Math.max(this.telemetry.levelReached, state.encounter);
    this.telemetry.stageReached = Math.max(this.telemetry.stageReached, state.stage);
    this.telemetry.equippedPowers = snapshotEquippedPowers();

    if (phaseAfter === 'victory') {
      this.telemetry.outcome = 'victory';
    } else if (phaseAfter === 'defeat') {
      this.telemetry.outcome = 'defeat';
    }

    const events: string[] = [];
    if (heroPowersFired.length > 0) {
      events.push(`Cast ${heroPowersFired.join(', ')}`);
    }
    if (dmgDealt > 0 || enemyShieldBlocked > 0) {
      const damage = dmgDealt > 0 ? `Dealt ${dmgDealt} dmg` : 'Outlaws blocked all damage';
      events.push(enemyShieldBlocked > 0 ? `${damage} (${enemyShieldBlocked} blocked)` : damage);
    }
    if (heroHealed > 0) {
      events.push(`Healed ${heroHealed} HP`);
    }
    state.enemies.forEach((e, idx) => {
      if (enemiesBefore[idx] && enemiesBefore[idx].hp > 0 && e.hp <= 0) {
        events.push(`KO'd ${e.name}`);
      }
    });
    if (earnedExtraTurn) {
      events.push('+1 EXTRA TURN');
    }
    if (enemyPowersFired.length > 0) {
      events.push(`Enemy cast ${enemyPowersFired.join(', ')}`);
    }
    if (dmgTaken > 0) {
      events.push(
        shieldBlocked > 0
          ? `Took ${dmgTaken} dmg (${shieldBlocked} blocked)`
          : `Took ${dmgTaken} dmg`,
      );
    } else if (shieldBlocked > 0) {
      events.push(`Blocked ${shieldBlocked} dmg`);
    }
    if (enemyExtraTurnsEarned > 0) events.push(`Outlaws earned ${enemyExtraTurnsEarned} extra move(s)`);
    if (enemyHealed > 0) {
      events.push(`Enemy healed ${enemyHealed} HP`);
    }

    if (phaseAfter === 'bounty_draft' || phaseAfter === 'power_draft') {
      events.push(`Cleared Lv ${encounterBefore} -> ${phaseAfter}`);
    } else if (phaseAfter === 'victory') {
      events.push(`Cleared Lv ${encounterBefore} -> VICTORY!`);
    } else if (phaseAfter === 'defeat') {
      events.push(`Defeated on Lv ${encounterBefore}`);
    }

    if (events.length === 0) {
      events.push(actionSummary);
    }

    return this.makeResult(true, actionSummary, events);
  }

  public async stepMove(moveIndex: number): Promise<TurnActionResult> {
    if (state.phase !== 'combat') {
      return this.makeResult(
        false,
        `move ${moveIndex}`,
        [],
        `Cannot execute combat move during phase '${state.phase}'.`,
      );
    }

    const moves = this.getLegalMoves();
    const chosen = moves[moveIndex];
    if (!chosen) {
      return this.makeResult(
        false,
        `move ${moveIndex}`,
        [],
        `Move index ${moveIndex} out of range (0..${Math.max(0, moves.length - 1)}).`,
      );
    }

    return this.executeTrackedSwap(chosen.r1, chosen.c1, chosen.r2, chosen.c2, chosen.label);
  }

  public async stepTargetAndMove(
    targetIndex: number,
    moveIndex: number,
  ): Promise<TurnActionResult> {
    if (state.phase !== 'combat') {
      return this.makeResult(
        false,
        `tmove ${targetIndex} ${moveIndex}`,
        [],
        `Cannot execute combat move during phase '${state.phase}'.`,
      );
    }

    // Resolve chosenMove BEFORE switching target so moveIndex cannot shift if moveOrdering === 'ranked'
    const moves = this.getLegalMoves();
    const chosenMove = Number.isInteger(moveIndex) ? moves[moveIndex] : undefined;
    if (!chosenMove) {
      return this.makeResult(
        false,
        `tmove ${targetIndex} ${moveIndex}`,
        [],
        `Move index ${moveIndex} out of range (0..${Math.max(0, moves.length - 1)}).`,
      );
    }

    const enemy = Number.isInteger(targetIndex) ? state.enemies[targetIndex] : undefined;
    if (!enemy) {
      return this.makeResult(
        false,
        `tmove ${targetIndex} ${moveIndex}`,
        [],
        `Enemy index ${targetIndex} out of range (0..${Math.max(0, state.enemies.length - 1)}).`,
      );
    }

    if (enemy.hp <= 0) {
      return this.makeResult(
        false,
        `tmove ${targetIndex} ${moveIndex}`,
        [],
        `Enemy [${targetIndex}] ${enemy.name} is already defeated.`,
      );
    }

    let switchedLabel: string | null = null;
    const current = getTargetEnemy();
    if (!current || current.id !== enemy.id) {
      selectTargetEnemy(enemy.id);
      switchedLabel = `Targeted [${targetIndex}] ${enemy.name}`;
    }

    const res = await this.executeTrackedSwap(
      chosenMove.r1,
      chosenMove.c1,
      chosenMove.r2,
      chosenMove.c2,
      chosenMove.label,
    );
    if (res.ok && switchedLabel) {
      return {
        ...res,
        actionSummary: `[target ${targetIndex}] ${res.actionSummary}`,
        events: [switchedLabel, ...res.events],
      };
    }
    return res;
  }

  public async stepSwap(
    r1: number,
    c1: number,
    r2: number,
    c2: number,
  ): Promise<TurnActionResult> {
    return this.executeTrackedSwap(
      r1,
      c1,
      r2,
      c2,
      `swap (${r1},${c1}-${r2},${c2})`,
    );
  }

  public stepTarget(enemyIndex: number): TurnActionResult {
    if (state.phase !== 'combat') {
      return this.makeResult(
        false,
        `target ${enemyIndex}`,
        [],
        `Cannot switch target during phase '${state.phase}'.`,
      );
    }

    const enemy = state.enemies[enemyIndex];
    if (!enemy) {
      return this.makeResult(
        false,
        `target ${enemyIndex}`,
        [],
        `Enemy index ${enemyIndex} out of range (0..${Math.max(0, state.enemies.length - 1)}).`,
      );
    }

    if (enemy.hp <= 0) {
      return this.makeResult(
        false,
        `target ${enemyIndex}`,
        [],
        `Enemy [${enemyIndex}] ${enemy.name} is already defeated.`,
      );
    }

    selectTargetEnemy(enemy.id);
    const summary = `Targeted [${enemyIndex}] ${enemy.name}`;
    return this.makeResult(true, summary, [`${summary} (HP:${enemy.hp}/${enemy.maxHp})`]);
  }

  public stepDraftChoice(choiceIndex: number, replaceSlotIndex?: number): TurnActionResult {
    if (state.phase === 'power_draft') {
      if (choiceIndex === -1) {
        if (state.hero.abilities.length < MAX_HERO_POWERS) {
          return this.makeResult(false, 'pick -1', [], 'Keeping the tray requires four equipped powers.');
        }
        const hpBefore = state.hero.hp;
        const atkBefore = state.hero.atk;
        choosePower(-1);

        this.telemetry.equippedPowers = snapshotEquippedPowers();
        this.telemetry.levelReached = Math.max(this.telemetry.levelReached, state.encounter);
        this.telemetry.stageReached = Math.max(this.telemetry.stageReached, state.stage);
        this.telemetry.hpByLevelStart[state.encounter] = state.hero.hp;
        this.telemetry.turnsPerLevel[state.encounter] = 0;

        const summary = 'Kept equipped powers (+35% HP, +3 ATK)';
        return this.makeResult(true, summary, [
          summary,
          `Started Lv ${state.encounter} (HP ${hpBefore}->${state.hero.hp}, ATK ${atkBefore}->${state.hero.atk})`,
        ]);
      }

      const picked = state.pendingPowers[choiceIndex];
      if (!picked) {
        return this.makeResult(
          false,
          `pick ${choiceIndex}`,
          [],
          `Power choice ${choiceIndex} out of range (0..${Math.max(0, state.pendingPowers.length - 1)}, or -1 to keep a full tray).`,
        );
      }

      const cards = state.hero.abilities;
      const slots = legalPowerSlots(cards, picked.color);
      if (replaceSlotIndex !== undefined && !slots.includes(replaceSlotIndex)) {
        return this.makeResult(false, `pick ${choiceIndex}`, [],
          slots[0] === cards.length ? 'New colors fill the next open slot.' :
            `Invalid replacement for ${picked.color}. Choose slot ${slots.join(' or ')}.`);
      }
      const previous = [...cards];
      const hpBefore = state.hero.hp;
      choosePower(choiceIndex, replaceSlotIndex);

      const slot = cards.indexOf(picked);
      const prev = previous[slot];
      const replacedInfo = prev ? ` replacing [${slot}] ${prev.name} (T${prev.tier})` : '';
      this.telemetry.powersDrafted.push(picked.id);
      this.telemetry.equippedPowers = snapshotEquippedPowers();
      this.telemetry.levelReached = Math.max(this.telemetry.levelReached, state.encounter);
      this.telemetry.stageReached = Math.max(this.telemetry.stageReached, state.stage);
      this.telemetry.hpByLevelStart[state.encounter] = state.hero.hp;
      this.telemetry.turnsPerLevel[state.encounter] = 0;

      const summary = `Drafted ${picked.name} (T${picked.tier} ${picked.color})${replacedInfo}`;
      return this.makeResult(true, summary, [
        summary,
        `Started Lv ${state.encounter} (HP ${hpBefore}->${state.hero.hp})`,
      ]);
    }

    if (state.phase === 'bounty_draft') {
      const picked = state.pendingBounties[choiceIndex];
      if (!picked) {
        return this.makeResult(
          false,
          `pick ${choiceIndex}`,
          [],
          `Bounty choice ${choiceIndex} out of range (0..${Math.max(0, state.pendingBounties.length - 1)}).`,
        );
      }

      const hpBefore = state.hero.hp;
      chooseBounty(choiceIndex);

      this.telemetry.bountiesPicked.push(picked.id);
      this.telemetry.equippedPowers = snapshotEquippedPowers();
      this.telemetry.levelReached = Math.max(this.telemetry.levelReached, state.encounter);
      this.telemetry.stageReached = Math.max(this.telemetry.stageReached, state.stage);
      this.telemetry.hpByLevelStart[state.encounter] = state.hero.hp;
      this.telemetry.turnsPerLevel[state.encounter] = 0;

      const summary = `Picked bounty ${picked.title}`;
      return this.makeResult(true, summary, [
        summary,
        `Started Lv ${state.encounter} (HP ${hpBefore}->${state.hero.hp})`,
      ]);
    }

    return this.makeResult(
      false,
      `pick ${choiceIndex}`,
      [],
      `Cannot pick draft choice during phase '${state.phase}'.`,
    );
  }

  private pickPolicyTargetIndex(
    policy: BaselinePolicyName,
    moves: LegalMoveSummary[],
  ): number | null {
    const livingIndices = state.enemies
      .map((e, idx) => ({ e, idx }))
      .filter(({ e }) => e.hp > 0);
    if (livingIndices.length <= 1) return null;

    if (policy === 'random') {
      return livingIndices[Math.floor(Math.random() * livingIndices.length)].idx;
    }

    const bestSkullDmg = moves.reduce((mx, m) => Math.max(mx, m.estimatedSkullDamage), 0);
    let bestIdx = livingIndices[0].idx;
    let bestScore = -Infinity;

    for (const { e, idx } of livingIndices) {
      let score = 0;
      if (hitsLethally(bestSkullDmg, e)) {
        score += 220;
      }
      score += (1 - Math.min(1, e.hp / 260)) * 75 + (90 / Math.max(15, e.hp)) * 20;
      for (const ab of e.abilities) {
        if (!usefulCharge(ab, e.boostedCards)) continue;
        const chargeRatio = ab.current / Math.max(1, ab.max);
        score += 14 + chargeRatio * 34;
      }
      score += e.atk * 1.1;

      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    }

    return bestIdx;
  }

  private pickPolicyMoveIndex(
    policy: BaselinePolicyName,
    moves: LegalMoveSummary[],
    plannedTargetIndex?: number | null,
  ): number {
    if (moves.length <= 1) return 0;
    if (policy === 'random') {
      return Math.floor(Math.random() * moves.length);
    }

    const plannedEnemy =
      plannedTargetIndex !== undefined && plannedTargetIndex !== null
        ? state.enemies[plannedTargetIndex]
        : undefined;
    const target = plannedEnemy && plannedEnemy.hp > 0 ? plannedEnemy : getTargetEnemy();
    const livingEnemies = state.enemies.filter((e) => e.hp > 0);
    const hpRatio = state.hero.hp / Math.max(1, state.hero.maxHp);

    const w = this.heuristicWeights;
    const dmgW = w.damage ?? 1;
    const offW = w.offense_power ?? 1;
    const defW = w.defense ?? 1;
    const turnW = w.extra_turn ?? 1;
    const denyW = w.denial ?? 1;

    let bestIdx = moves[0].index;
    let bestScore = -Infinity;

    for (const m of moves) {
      let score = 0;

      if (livingEnemies.length === 1 && target && hitsLethally(m.estimatedSkullDamage, target)) {
        score += 2500;
      }
      if (m.hasExtraTurn) {
        score += 1100 * turnW;
      }

      if (target && hitsLethally(m.estimatedSkullDamage, target)) {
        score += 360;
      }

      for (const ab of state.hero.abilities) {
        const gain = m.countsByType[ab.color] ?? 0;
        if (gain <= 0 || !usefulCharge(ab, state.hero.boostedCards)) continue;

        const needed = Math.max(1, ab.max - ab.current);
        const effectiveGain = Math.min(gain, needed + 1);
        score += effectiveGain * (24 + gemBonus(this.persona, ab.color, livingEnemies.length));

        if (ab.current + gain >= ab.max) {
          if (ab.hasDirectEffect && ab.color === 'star') {
            score += 680 * offW;
          } else if (ab.hasDirectEffect && ab.color === 'cactus') {
            score +=
              (hpRatio < 0.7 ? 200 + (1 - hpRatio) * 220 : state.hero.shield === 0 ? 95 : 35) * defW;
          } else if (ab.hasDirectEffect && ab.color === 'tonic') {
            score += 95 * livingEnemies.length * offW;
          } else {
            score += ab.hasDirectEffect ? 145 : ab.boost && !state.hero.boostedCards.has(ab.id) ? 125 : 55;
          }
        }
      }

      const skulls = m.countsByType.skull ?? 0;
      score += (m.estimatedSkullDamage * 3.4 + skulls * 8) * dmgW;

      for (const e of livingEnemies) {
        for (const eab of e.abilities) {
          if (!usefulCharge(eab, e.boostedCards)) continue;
          const eg = m.countsByType[eab.color] ?? 0;
          if (eg > 0) {
            score += (eab.current + eg >= eab.max ? 38 : eg * 4) * denyW;
          }
        }
      }

      score += m.matchedCount * 4 + (m.r1 + m.r2) * 0.4;

      if (score > bestScore) {
        bestScore = score;
        bestIdx = m.index;
      }
    }

    return bestIdx;
  }

  private pickPolicyBountyIndex(policy: BaselinePolicyName): number {
    const options = state.pendingBounties;
    if (options.length <= 1) return 0;
    if (policy === 'random') {
      return Math.floor(Math.random() * options.length);
    }

    const hpRatio = state.hero.hp / Math.max(1, state.hero.maxHp);
    const bountyAff = this.heuristicWeights.bounty_affinity ?? {};

    let bestIdx = 0;
    let bestScore = -Infinity;

    options.forEach((b, idx) => {
      let score = 50;
      switch (b.id) {
        case 'saloon_tonic':
          score = hpRatio < 0.5 ? 130 : hpRatio < 0.72 ? 88 : 58;
          break;
        case 'iron_sights':
          score = 98;
          break;
        case 'iron_constitution':
          score = 90;
          break;
        case 'hollow_points':
          score = 64 + state.hero.abilities.length * 12 + (hpRatio > 0.78 ? 14 : -14);
          break;
      }
      score *= bountyAff[b.id] ?? 1;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });

    return bestIdx;
  }

  private pickPolicyPowerDecision(
    policy: BaselinePolicyName,
    tierPreference: TierPreference,
  ): { choiceIndex: number; replaceSlotIndex?: number } {
    const options = state.pendingPowers;
    if (options.length === 0) return { choiceIndex: -1 };

    const full = state.hero.abilities.length >= MAX_HERO_POWERS;
    const randomSlot = (card: typeof options[number]) => {
      const slots = legalPowerSlots(state.hero.abilities, card.color);
      return slots[0] === state.hero.abilities.length ? undefined : slots[Math.floor(Math.random() * slots.length)];
    };
    if (policy === 'random' && tierPreference === 'any') {
      const choiceIndex = Math.floor(Math.random() * (options.length + Number(full))) - Number(full);
      return {
        choiceIndex,
        replaceSlotIndex: choiceIndex >= 0
          ? randomSlot(options[choiceIndex])
          : undefined,
      };
    }

    const desiredTier = { any: 0, tier1: 1, tier2: 2, tier3: 3 }[tierPreference];
    const distance = Math.min(...options.map(card => Math.abs(card.tier - desiredTier)));
    if (policy === 'random') {
      const candidates = options.flatMap((card, index) =>
        Math.abs(card.tier - desiredTier) === distance ? [index] : []);
      if (full) candidates.push(-1);
      const choiceIndex = candidates[Math.floor(Math.random() * candidates.length)];
      return {
        choiceIndex,
        replaceSlotIndex: choiceIndex >= 0
          ? randomSlot(options[choiceIndex])
          : undefined,
      };
    }
    return personaDraft(this.persona, state.hero.abilities, options, {
      accept: card => !desiredTier || Math.abs(card.tier - desiredTier) === distance,
      bonuses: state.hero.powerBonuses,
      offense: this.heuristicWeights.power_dmg,
      defense: this.heuristicWeights.power_def,
    });
  }

  public async stepAuto(
    steps = 1,
    policy: BaselinePolicyName = 'heuristic',
    tierPreference: TierPreference = 'any',
  ): Promise<TurnActionResult> {
    const maxSteps = Math.max(1, Math.floor(steps));
    if (state.phase === 'victory' || state.phase === 'defeat') {
      return this.makeResult(
        true,
        `Run already ended (${state.phase})`,
        [`Run already ended (${state.phase})`],
      );
    }

    const collectedEvents: string[] = [];
    let stepsTaken = 0;
    let lastSummary = '';

    for (let i = 0; i < maxSteps; i++) {
      const ph = getPhase();
      if (ph === 'victory' || ph === 'defeat') break;

      if (ph === 'combat') {
        const moves = this.getLegalMoves();
        if (moves.length === 0) break;

        const targetIdx = this.pickPolicyTargetIndex(policy, moves);
        const moveIdx = this.pickPolicyMoveIndex(policy, moves, targetIdx);
        const res =
          targetIdx !== null
            ? await this.stepTargetAndMove(targetIdx, moveIdx)
            : await this.stepMove(moveIdx);
        stepsTaken++;
        lastSummary = res.actionSummary;
        if (maxSteps <= 5) {
          collectedEvents.push(`Lv${res.encounter}: ${res.events.join(', ')}`);
        } else {
          for (const ev of res.events) {
            if (
              ev.startsWith('Cleared Lv') ||
              ev.startsWith('Defeated') ||
              ev.startsWith("KO'd")
            ) {
              collectedEvents.push(ev);
            }
          }
        }
      } else if (ph === 'power_draft') {
        const decision = this.pickPolicyPowerDecision(policy, tierPreference);
        const res = this.stepDraftChoice(decision.choiceIndex, decision.replaceSlotIndex);
        stepsTaken++;
        lastSummary = res.actionSummary;
        collectedEvents.push(res.actionSummary);
      } else if (ph === 'bounty_draft') {
        const pickIdx = this.pickPolicyBountyIndex(policy);
        const res = this.stepDraftChoice(pickIdx);
        stepsTaken++;
        lastSummary = res.actionSummary;
        collectedEvents.push(res.actionSummary);
      }
    }

    const summary =
      stepsTaken === 1
        ? lastSummary
        : `Auto-played ${stepsTaken} steps (${policy}, tier=${tierPreference}) -> Lv ${state.encounter} (${state.phase})`;

    if (collectedEvents.length === 0) {
      collectedEvents.push(summary);
    } else if (collectedEvents.length > 16) {
      const head = collectedEvents.slice(0, 6);
      const tail = collectedEvents.slice(-8);
      collectedEvents.length = 0;
      collectedEvents.push(...head, `... (${stepsTaken} total auto steps) ...`, ...tail);
    }

    return this.makeResult(true, summary, collectedEvents);
  }
}

interface BatchSimOptions {
  runs?: number;
  maxLevel?: number | null;
  policy?: BaselinePolicyName;
  tierPreference?: TierPreference;
  maxTurnsPerLevel?: number;
  seed?: number;
}

/** The harness drives shared game state, so run batches sequentially. */
export async function runBatchSimulation(opts?: BatchSimOptions): Promise<BatchSimReport> {
  const originalRandom = Math.random;
  const seed = opts?.seed === undefined ? null : opts.seed >>> 0;
  if (seed !== null) {
    let rngState = seed;
    Math.random = () => {
      rngState = (Math.imul(1664525, rngState) + 1013904223) >>> 0;
      return rngState / 2 ** 32;
    };
  }
  try {
    return await simulateBatch(opts, seed);
  } finally {
    Math.random = originalRandom;
  }
}

async function simulateBatch(opts: BatchSimOptions | undefined, seed: number | null): Promise<BatchSimReport> {
  const runs = Math.max(1, Math.floor(opts?.runs ?? 100));
  const maxLevel = normalizeMaxLevel(opts?.maxLevel, DEFAULT_MAX_LEVEL);
  const policy: BaselinePolicyName = opts?.policy ?? 'heuristic';
  const tierPreference: TierPreference = opts?.tierPreference ?? 'any';
  const maxTurnsPerLevel = Math.max(10, Math.floor(opts?.maxTurnsPerLevel ?? 120));

  const powerPickCounts: Record<string, number> = {};
  const powerWinCounts: Record<string, number> = {};
  const allAbilities = getAllAbilities();
  const abilityMeta = new Map(allAbilities.map((a) => [a.id, a]));

  const runOutcomes: { outcome: 'win' | 'death' | 'capClear' | 'turnLimit'; finalLevel: number }[] = [];
  const finalLevelHistogram: BatchSimReport['finalLevelHistogram'] = {};
  let capClears = 0;
  let turnLimitTruncations = 0;
  let wins = 0;
  let totalLevelsReached = 0;
  let totalTurnsAllRuns = 0;
  let maxObservedLevel = 0;

  const session = new HeadlessPlaytestSession({
    includeBoard: false,
    maxMoves: DEFAULT_MAX_MOVES,
    maxLevel,
    moveOrdering: 'board',
  });

  for (let r = 0; r < runs; r++) {
    session.reset({ maxLevel });
    let stalled = false;

    while (getPhase() !== 'victory' && getPhase() !== 'defeat') {
      const currentEncounter = state.encounter;
      const turnsThisLevel = session.getTelemetry().turnsPerLevel[currentEncounter] ?? 0;
      if (getPhase() === 'combat' && turnsThisLevel >= maxTurnsPerLevel) {
        stalled = true;
        break;
      }
      await session.stepAuto(1, policy, tierPreference);
    }

    const tel = session.getTelemetry();
    const won = !stalled && tel.outcome === 'victory';
    const finalLevel = tel.levelReached;

    const outcome = stalled ? 'turnLimit' : won
      ? finalLevel === GAME_LEVEL_CAP ? 'win' : 'capClear'
      : 'death';
    if (outcome === 'win') wins++;
    if (outcome === 'capClear') capClears++;
    if (outcome === 'turnLimit') turnLimitTruncations++;
    maxObservedLevel = Math.max(maxObservedLevel, finalLevel);
    runOutcomes.push({ outcome, finalLevel });
    finalLevelHistogram[finalLevel] ??= { wins: 0, deaths: 0, capClears: 0, turnLimitTruncations: 0 };
    const bucket = finalLevelHistogram[finalLevel];
    if (outcome === 'win') bucket.wins++;
    else if (outcome === 'death') bucket.deaths++;
    else if (outcome === 'capClear') bucket.capClears++;
    else bucket.turnLimitTruncations++;

    totalLevelsReached += finalLevel;
    totalTurnsAllRuns += tel.totalPlayerSwaps;

    const uniqueDrafted = new Set(tel.powersDrafted);
    for (const pid of uniqueDrafted) {
      powerPickCounts[pid] = (powerPickCounts[pid] ?? 0) + 1;
      if (powerWinCounts[pid] === undefined) {
        powerWinCounts[pid] = 0;
      }
      if (outcome === 'win') {
        powerWinCounts[pid] += 1;
      }
    }
  }

  const tableMaxLevel = maxLevel !== null ? maxLevel : maxObservedLevel;
  const deathsByLevel: Record<number, number> = {};
  const reachedByLevel: Record<number, number> = {};
  const survivedByLevel: Record<number, number> = {};
  for (let lv = 1; lv <= tableMaxLevel; lv++) {
    deathsByLevel[lv] = 0;
    reachedByLevel[lv] = 0;
    survivedByLevel[lv] = 0;
  }

  for (const { outcome, finalLevel } of runOutcomes) {
    if (outcome === 'death') {
      deathsByLevel[finalLevel] = (deathsByLevel[finalLevel] ?? 0) + 1;
    }
    for (let lv = 1; lv <= tableMaxLevel; lv++) {
      if (finalLevel >= lv) {
        reachedByLevel[lv]++;
      }
      if (finalLevel > lv || (finalLevel === lv && (outcome === 'win' || outcome === 'capClear'))) {
        survivedByLevel[lv]++;
      }
    }
  }

  const winRate = wins / runs;
  const capClearRate = capClears / runs;
  const levels = runOutcomes.map(run => run.finalLevel).sort((a, b) => a - b);
  const medianLevelReached = (levels[Math.floor((runs - 1) / 2)] + levels[Math.floor(runs / 2)]) / 2;
  const avgLevelReached = totalLevelsReached / runs;
  const avgTurnsPerRun = totalTurnsAllRuns / runs;

  const survivalRateByLevel: Record<number, number> = {};
  for (let lv = 1; lv <= tableMaxLevel; lv++) {
    survivalRateByLevel[lv] = +(survivedByLevel[lv] / runs).toFixed(4);
  }

  const capLabel = maxLevel !== null ? String(maxLevel) : String(GAME_LEVEL_CAP);
  const md: string[] = [];
  md.push(`## Red Rock Redemption Batch Simulation (${runs} runs, cap: ${capLabel})`);
  md.push(
    `- **Policy:** \`${policy}\` | **Tier Preference:** \`${tierPreference}\` | **Max Level:** \`${capLabel}\` | **Max Turns/Lv:** \`${maxTurnsPerLevel}\` | **Seed:** \`${seed ?? 'unseeded'}\``,
  );
  md.push(
    `- **Win Rate:** **${(winRate * 100).toFixed(1)}%** (${wins}/${runs}) | **Cap Clears:** **${capClears}** | **Turn Limit Truncations:** **${turnLimitTruncations}** | **Avg Level Reached:** **${avgLevelReached.toFixed(2)}**${maxLevel !== null ? ` / ${maxLevel}` : ''} | **Median:** **${medianLevelReached}** | **Max Reached:** **${maxObservedLevel}** | **Avg Swaps/Run:** **${avgTurnsPerRun.toFixed(1)}**`,
  );
  md.push('');
  md.push('### Level-by-Level Survival & Death Distribution');
  md.push('| Lv | Stage | Reached | Cleared | Survival % | Deaths | Wins | Cap Clears | Turn Limit |');
  md.push('|---:|------:|--------:|--------:|-----------:|-------:|-----:|-----------:|-----------:|');
  for (let lv = 1; lv <= tableMaxLevel; lv++) {
    const stg = Math.ceil(lv / POWER_UNLOCK_INTERVAL);
    const survPct = (survivalRateByLevel[lv] * 100).toFixed(1);
    md.push(
      `| ${lv} | ${stg} | ${reachedByLevel[lv]} | ${survivedByLevel[lv]} | ${survPct}% | ${deathsByLevel[lv]} | ${finalLevelHistogram[lv]?.wins ?? 0} | ${finalLevelHistogram[lv]?.capClears ?? 0} | ${finalLevelHistogram[lv]?.turnLimitTruncations ?? 0} |`,
    );
  }

  md.push('');
  md.push('### Drafted Power Pick & Win Rates');
  const pickedIds = Object.keys(powerPickCounts);
  if (pickedIds.length === 0) {
    md.push('_No powers drafted (no runs cleared Level 5)._');
  } else {
    md.push('| Power | Tier | Color | Picks | Wins | Win % |');
    md.push('|:------|-----:|:------|------:|-----:|------:|');
    pickedIds.sort((a, b) => {
      const ma = abilityMeta.get(a);
      const mb = abilityMeta.get(b);
      const ta = ma?.tier ?? 0;
      const tb = mb?.tier ?? 0;
      if (ta !== tb) return ta - tb;
      return (powerPickCounts[b] ?? 0) - (powerPickCounts[a] ?? 0);
    });
    for (const id of pickedIds) {
      const meta = abilityMeta.get(id);
      const picks = powerPickCounts[id] ?? 0;
      const pWins = powerWinCounts[id] ?? 0;
      const pWinPct = picks > 0 ? ((pWins / picks) * 100).toFixed(1) : '0.0';
      const label = meta ? meta.name : id;
      const tierStr = meta ? `T${meta.tier}` : '-';
      const colorStr = meta ? meta.color : '-';
      md.push(`| ${label} (\`${id}\`) | ${tierStr} | ${colorStr} | ${picks} | ${pWins} | ${pWinPct}% |`);
    }
  }

  return {
    runs,
    maxLevel,
    policy,
    tierPreference,
    wins,
    capClears,
    capClearRate: +capClearRate.toFixed(4),
    turnLimitTruncations,
    finalLevelHistogram,
    seed,
    maxTurnsPerLevel,
    medianLevelReached,
    maxLevelReached: maxObservedLevel,
    winRate: +winRate.toFixed(4),
    avgLevelReached: +avgLevelReached.toFixed(2),
    avgTurnsPerRun: +avgTurnsPerRun.toFixed(2),
    deathsByLevel,
    survivalRateByLevel,
    powerPickCounts,
    powerWinCounts,
    summaryText: md.join('\n'),
  };
}
