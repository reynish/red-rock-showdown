import { gemBonus, personaDraft, pickSynergy, weights, type Persona } from './personas';
import { activeSynergy, synergyTriggers } from '../src/engine/synergies';
import { SoundFX } from '../src/audio/sound-fx';
import { getAllAbilities } from '../src/data/abilities';
import {
  COLS,
  MAX_HERO_POWERS,
  POWER_UNLOCK_INTERVAL,
  ROWS,
  TILE_TYPES,
  type AbilityColor,
  type AbilityTier,
  type GamePhase,
  type TileType,
} from '../src/types';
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

const EXTRA_TURN_POWERS = new Set(['spur_jab', 'quickdraw', 'desperado']);
const HEAL_POWERS = new Set(['dust_cloak', 'cover', 'ironclad_grit']);
const AOE_POWERS = new Set(['sawed_off', 'buckshot', 'gatling_volley']);

function normalizeMaxLevel(
  val: number | null | undefined,
  fallback: number | null,
): number | null {
  if (val === undefined) return fallback;
  if (val === null || !Number.isFinite(val) || val <= 0) return null;
  return Math.floor(val);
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
    totalDamageDealt: 0,
    totalDamageTaken: 0,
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
        atk: e.atk,
        isTarget,
        abilities: e.abilities.map((a) => ({
          name: a.name,
          color: a.color,
          current: a.current,
          max: a.max,
        })),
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
        bountyHealPct: state.hero.bountyHealPct,
        abilityMult: state.hero.abilityMult,
        powers: state.hero.abilities.map((a, slot) => ({
          slot,
          id: a.id,
          name: a.name,
          tier: a.tier,
          color: a.color,
          current: a.current,
          max: a.max,
        })),
      },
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
      totalDamageDealt: 0,
      totalDamageTaken: 0,
      equippedPowers: snapshotEquippedPowers(),
      powersDrafted: [],
      bountiesPicked: [],
      hpByLevelStart: { [state.encounter]: state.hero.hp },
      turnsPerLevel: { [state.encounter]: 0 },
    };

    const capStr = this.maxLevel !== null ? `${state.encounter}/${this.maxLevel}` : `${state.encounter}/inf`;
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
      const sizeMult = skulls === 4 ? 1.45 : skulls >= 5 ? 1.9 : 1;
      const estimatedSkullDamage =
        skulls >= 3 ? Math.max(1, Math.round(state.hero.atk * sizeMult)) : 0;

      const matchParts: string[] = [];
      for (const t of TILE_TYPES) {
        const cnt = countsByType[t];
        if (!cnt) continue;
        if (t === 'skull') {
          matchParts.push(`${cnt}X ~${estimatedSkullDamage}dmg`);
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
      if (livingEnemies.length === 1 && target && estimatedSkullDamage >= target.hp) {
        score += 2500;
      }
      if (m.res.hasExtraTurn) score += 1100;
      if (target && estimatedSkullDamage >= target.hp) score += 360;

      for (const ab of state.hero.abilities) {
        const gain = countsByType[ab.color] ?? 0;
        if (gain > 0) {
          const needed = Math.max(1, ab.max - ab.current);
          score += Math.min(gain, needed + 1) * 24;
          if (ab.current + gain >= ab.max) {
            if (EXTRA_TURN_POWERS.has(ab.id)) score += 680;
            else if (HEAL_POWERS.has(ab.id)) {
              score += hpRatio < 0.7 ? 200 + (1 - hpRatio) * 220 : state.hero.shield === 0 ? 95 : 35;
            } else if (AOE_POWERS.has(ab.id)) score += 95 * livingEnemies.length;
            else score += 145;
          }
        }
      }

      score += estimatedSkullDamage * 3.4 + skulls * 8;

      for (const enemy of livingEnemies) {
        for (const eab of enemy.abilities) {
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
    const capStr = state.maxLevelCap !== null ? String(state.maxLevelCap) : 'inf';
    const h = state.hero;
    const multStr = Number.isInteger(h.abilityMult)
      ? `${h.abilityMult.toFixed(1)}x`
      : `${+h.abilityMult.toFixed(2)}x`;
    const apStr = state.phase === 'combat' && state.ap > 1 ? ` AP:${state.ap}` : '';

    lines.push(
      `LV ${state.encounter}/${capStr} Stg${state.stage} T${turnNum} ${state.phase}${apStr} | Hero LV${h.lv} HP:${h.hp}/${h.maxHp} SHD:${h.shield} ATK:${h.atk} Heal:${h.bountyHealPct}% Mult:${multStr}`,
    );

    if (activeSynergy) lines.push(`Synergy: ${activeSynergy.name} (${synergyTriggers} activations)`);
    if (h.abilities.length === 0) {
      lines.push(`Powers(0/${MAX_HERO_POWERS}): none`);
    } else {
      const powerStrs = h.abilities.map((ab, idx) => {
        const shortDesc = COMPACT_POWER_DESC[ab.id] ?? ab.desc.replace(/×/g, 'x');
        return `[${idx}]${slug(ab.name)}(T${ab.tier} ${ab.color} ${ab.current}/${ab.max}: ${shortDesc})`;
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
        const pwr =
          e.abilities.length === 0
            ? ''
            : ` (${e.abilities.map((a) => `${slug(a.name)} ${TILE_CHAR[a.color]}:${a.current}/${a.max}`).join(',')})`;
        return `[${idx}]${focusMark}${slug(e.name)} ${e.hp}/${e.maxHp}hp ${e.atk}atk${pwr}`;
      });
      lines.push(`Outlaws: ${enemyStrs.join(' | ')}`);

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
        return `${opt.index}:${slug(opt.title)}(T${opt.tier} ${opt.color} ${opt.maxGems}g: ${shortDesc})`;
      });
      if (h.abilities.length >= MAX_HERO_POWERS) {
        lines.push(
          `PowerDraft(3/3 FULL -> p:0..2 + r:0..2 [+20%HP] or -1:SKIP[+35%HP,+3ATK]): ${optsStrs.join(' | ')}`,
        );
      } else {
        const nextSlot = h.abilities.length + 1;
        lines.push(
          `PowerDraft(slot ${nextSlot}/${MAX_HERO_POWERS}, +20%HP): ${optsStrs.join(' | ')}`,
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
    let heroHealed = 0;
    let enemyHealed = 0;
    let enemyTurnOccurred = false;
    const heroPowersFired: string[] = [];
    const enemyPowersFired: string[] = [];

    // Attach lightweight property observers during attemptSwap to capture exact deltas
    // even when heals and damage occur within the same player+enemy turn cycle.
    let heroHpVal = state.hero.hp;
    let heroShieldVal = state.hero.shield;
    let turnVal = state.turn;
    const enemyHpVals = state.enemies.map((e) => e.hp);
    const origHeroExecs = state.hero.abilities.map((ab) => ab.execute);
    const origEnemyExecs = state.enemies.map((e) => e.abilities.map((ab) => ab.execute));

    Object.defineProperty(state.hero, 'hp', {
      configurable: true,
      enumerable: true,
      get: () => heroHpVal,
      set: (v: number) => {
        if (v < heroHpVal) dmgTaken += heroHpVal - v;
        else if (v > heroHpVal) heroHealed += v - heroHpVal;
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

    state.enemies.forEach((enemy, idx) => {
      Object.defineProperty(enemy, 'hp', {
        configurable: true,
        enumerable: true,
        get: () => enemyHpVals[idx],
        set: (v: number) => {
          if (v < enemyHpVals[idx]) dmgDealt += enemyHpVals[idx] - v;
          else if (v > enemyHpVals[idx]) enemyHealed += v - enemyHpVals[idx];
          enemyHpVals[idx] = v;
        },
      });
      enemy.abilities.forEach((eab, j) => {
        const orig = origEnemyExecs[idx][j];
        eab.execute = async (en) => {
          enemyPowersFired.push(`${en.name}: ${eab.name}`);
          return orig(en);
        };
      });
    });

    state.hero.abilities.forEach((ab, i) => {
      const orig = origHeroExecs[i];
      ab.execute = async () => {
        heroPowersFired.push(ab.name);
        return orig();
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
      state.enemies.forEach((enemy, idx) => {
        Object.defineProperty(enemy, 'hp', {
          value: enemyHpVals[idx],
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
    if (dmgDealt > 0) {
      events.push(`Dealt ${dmgDealt} dmg`);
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
        const hpBefore = state.hero.hp;
        const atkBefore = state.hero.atk;
        choosePower(-1);

        this.telemetry.equippedPowers = snapshotEquippedPowers();
        this.telemetry.levelReached = Math.max(this.telemetry.levelReached, state.encounter);
        this.telemetry.stageReached = Math.max(this.telemetry.stageReached, state.stage);
        this.telemetry.hpByLevelStart[state.encounter] = state.hero.hp;
        this.telemetry.turnsPerLevel[state.encounter] = 0;

        const summary = 'Skipped power draft (+35% HP, +3 ATK)';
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
          `Power choice ${choiceIndex} out of range (0..${Math.max(0, state.pendingPowers.length - 1)}, or -1 to skip).`,
        );
      }

      const wasFull = state.hero.abilities.length >= MAX_HERO_POWERS;
      if (
        wasFull &&
        replaceSlotIndex !== undefined &&
        (!Number.isInteger(replaceSlotIndex) ||
          replaceSlotIndex < 0 ||
          replaceSlotIndex >= MAX_HERO_POWERS)
      ) {
        return this.makeResult(
          false,
          `pick ${choiceIndex} ${replaceSlotIndex}`,
          [],
          `Replace slot ${replaceSlotIndex} out of range (0..${MAX_HERO_POWERS - 1}).`,
        );
      }

      let replacedInfo = '';
      if (wasFull) {
        let slotIdx = 0;
        if (
          replaceSlotIndex !== undefined &&
          replaceSlotIndex >= 0 &&
          replaceSlotIndex < MAX_HERO_POWERS
        ) {
          slotIdx = replaceSlotIndex;
        } else {
          for (let i = 1; i < state.hero.abilities.length; i++) {
            if (state.hero.abilities[i].tier < state.hero.abilities[slotIdx].tier) {
              slotIdx = i;
            }
          }
        }
        const prev = state.hero.abilities[slotIdx];
        if (prev) {
          replacedInfo = ` replacing [${slotIdx}] ${prev.name} (T${prev.tier})`;
        }
      }

      const hpBefore = state.hero.hp;
      choosePower(choiceIndex, replaceSlotIndex, options =>
        pickSynergy(this.persona, options));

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
      if (bestSkullDmg >= e.hp) {
        score += 220;
      }
      score += (1 - Math.min(1, e.hp / 260)) * 75 + (90 / Math.max(15, e.hp)) * 20;
      for (const ab of e.abilities) {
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

      if (livingEnemies.length === 1 && target && m.estimatedSkullDamage >= target.hp) {
        score += 2500;
      }
      if (m.hasExtraTurn) {
        score += 1100 * turnW;
      }

      if (target && m.estimatedSkullDamage >= target.hp) {
        score += 360;
      }

      for (const ab of state.hero.abilities) {
        const gain = m.countsByType[ab.color] ?? 0;
        if (gain <= 0) continue;

        const needed = Math.max(1, ab.max - ab.current);
        const effectiveGain = Math.min(gain, needed + 1);
        score += effectiveGain * (24 + gemBonus(this.persona, ab.color, livingEnemies.length));

        if (ab.current + gain >= ab.max) {
          if (EXTRA_TURN_POWERS.has(ab.id)) {
            score += 680 * offW;
          } else if (HEAL_POWERS.has(ab.id)) {
            score +=
              (hpRatio < 0.7 ? 200 + (1 - hpRatio) * 220 : state.hero.shield === 0 ? 95 : 35) * defW;
          } else if (AOE_POWERS.has(ab.id)) {
            score += 95 * livingEnemies.length * offW;
          } else {
            score += 145;
          }
        }
      }

      const skulls = m.countsByType.skull ?? 0;
      score += (m.estimatedSkullDamage * 3.4 + skulls * 8) * dmgW;

      if (this.persona === 'Time Bomb' && activeSynergy?.name === 'Time Bomb' && state.ap > 1) {
        score += m.estimatedSkullDamage * 2;
      }

      for (const e of livingEnemies) {
        for (const eab of e.abilities) {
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

    if (policy === 'heuristic' && this.persona !== 'Generalist' && tierPreference === 'any') {
      return personaDraft(this.persona, state.hero.abilities, options);
    }

    const powDmgW = this.heuristicWeights.power_dmg ?? 1;
    const powDefW = this.heuristicWeights.power_def ?? 1;

    const isFull = state.hero.abilities.length >= MAX_HERO_POWERS;

    // When 3/3 slots are full:
    if (isFull) {
      if (policy === 'random') {
        // Uniform random among skip (-1) and options 0..N-1 with random slot
        const roll = Math.floor(Math.random() * (options.length + 1)) - 1;
        if (roll === -1) return { choiceIndex: -1 };
        return {
          choiceIndex: roll,
          replaceSlotIndex: Math.floor(Math.random() * MAX_HERO_POWERS),
        };
      }

      // Find lowest-tier equipped power slot (preferring duplicate colors on tie)
      const colorCounts: Record<string, number> = {};
      for (const ab of state.hero.abilities) {
        colorCounts[ab.color] = (colorCounts[ab.color] ?? 0) + 1;
      }

      let lowestSlot = 0;
      for (let i = 1; i < state.hero.abilities.length; i++) {
        const cur = state.hero.abilities[i];
        const best = state.hero.abilities[lowestSlot];
        if (cur.tier < best.tier) {
          lowestSlot = i;
        } else if (
          cur.tier === best.tier &&
          (colorCounts[cur.color] ?? 0) > (colorCounts[best.color] ?? 0)
        ) {
          lowestSlot = i;
        }
      }
      const lowestTier = state.hero.abilities[lowestSlot].tier;

      // Filter offered powers strictly higher tier than our lowest-tier slot
      const higherIndices = options
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => p.tier > lowestTier);

      if (higherIndices.length === 0) {
        // No higher-tier power offered -> pick -1 skip & heal (+35% HP, +3 ATK)
        return { choiceIndex: -1 };
      }

      if (tierPreference !== 'any') {
        const desiredTier: AbilityTier =
          tierPreference === 'tier1' ? 1 : tierPreference === 'tier2' ? 2 : 3;
        if (desiredTier <= lowestTier) {
          return { choiceIndex: -1 };
        }
        const exact = higherIndices.find(({ p }) => p.tier === desiredTier);
        if (exact) {
          return { choiceIndex: exact.idx, replaceSlotIndex: lowestSlot };
        }
      }

      const remainingColors = new Set(
        state.hero.abilities.filter((_, i) => i !== lowestSlot).map((a) => a.color),
      );
      const hasHeal = state.hero.abilities.some(
        (a, i) => i !== lowestSlot && HEAL_POWERS.has(a.id),
      );
      const hasExtraTurn = state.hero.abilities.some(
        (a, i) => i !== lowestSlot && EXTRA_TURN_POWERS.has(a.id),
      );
      const hpRatio = state.hero.hp / Math.max(1, state.hero.maxHp);

      let bestIdx = higherIndices[0].idx;
      let bestScore = -Infinity;
      for (const { p, idx } of higherIndices) {
        let score = p.tier * 25;
        if (!remainingColors.has(p.color)) score += 32;
        if (EXTRA_TURN_POWERS.has(p.id)) score += (hasExtraTurn ? 16 : 30) * powDmgW;
        if (HEAL_POWERS.has(p.id)) score += (!hasHeal ? (hpRatio < 0.75 ? 34 : 24) : 6) * powDefW;
        if (AOE_POWERS.has(p.id)) score += 24 * powDmgW;
        score += Math.random() * 10;
        if (score > bestScore) {
          bestScore = score;
          bestIdx = idx;
        }
      }

      return { choiceIndex: bestIdx, replaceSlotIndex: lowestSlot };
    }

    // Fewer than 3 powers equipped: add a new slot
    if (options.length === 1) return { choiceIndex: 0 };

    if (tierPreference !== 'any') {
      const desiredTier: AbilityTier =
        tierPreference === 'tier1' ? 1 : tierPreference === 'tier2' ? 2 : 3;
      const exactIdx = options.findIndex((p) => p.tier === desiredTier);
      if (exactIdx !== -1) return { choiceIndex: exactIdx };

      let closestIdx = 0;
      let bestDist = Infinity;
      options.forEach((p, idx) => {
        const d = Math.abs(p.tier - desiredTier);
        if (d < bestDist) {
          bestDist = d;
          closestIdx = idx;
        }
      });
      return { choiceIndex: closestIdx };
    }

    if (policy === 'random') {
      return { choiceIndex: Math.floor(Math.random() * options.length) };
    }

    const ownedColors = new Set(state.hero.abilities.map((a) => a.color));
    const hasHeal = state.hero.abilities.some((a) => HEAL_POWERS.has(a.id));
    const hasExtraTurn = state.hero.abilities.some((a) => EXTRA_TURN_POWERS.has(a.id));
    const hpRatio = state.hero.hp / Math.max(1, state.hero.maxHp);

    let bestIdx = 0;
    let bestScore = -Infinity;

    options.forEach((p, idx) => {
      let score = 50;
      if (!ownedColors.has(p.color)) score += 32;
      const completesPair = p.color === 'star'
        ? ownedColors.has('tonic') || ownedColors.has('dynamite')
        : ownedColors.has('star') && (p.color === 'tonic' || p.color === 'dynamite');
      if (completesPair) score += 32;
      if (EXTRA_TURN_POWERS.has(p.id)) score += (hasExtraTurn ? 16 : 30) * powDmgW;
      if (HEAL_POWERS.has(p.id)) score += (!hasHeal ? (hpRatio < 0.75 ? 34 : 24) : 6) * powDefW;
      if (AOE_POWERS.has(p.id)) score += 24 * powDmgW;
      if (p.tier === 1) score += 10;
      else if (p.tier === 2) score += 12;
      else if (p.tier === 3) score += 8;

      score += Math.random() * 14;

      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });

    return { choiceIndex: bestIdx };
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

export async function runBatchSimulation(opts?: {
  runs?: number;
  maxLevel?: number | null;
  policy?: BaselinePolicyName;
  tierPreference?: TierPreference;
  maxTurnsPerLevel?: number;
}): Promise<BatchSimReport> {
  const runs = Math.max(1, Math.floor(opts?.runs ?? 100));
  const maxLevel = normalizeMaxLevel(opts?.maxLevel, DEFAULT_MAX_LEVEL);
  const policy: BaselinePolicyName = opts?.policy ?? 'heuristic';
  const tierPreference: TierPreference = opts?.tierPreference ?? 'any';
  const maxTurnsPerLevel = Math.max(10, Math.floor(opts?.maxTurnsPerLevel ?? 120));
  const endlessSafetyLevelCap = 200;

  const powerPickCounts: Record<string, number> = {};
  const powerWinCounts: Record<string, number> = {};
  const allAbilities = getAllAbilities();
  const abilityMeta = new Map(allAbilities.map((a) => [a.id, a]));

  const runOutcomes: { won: boolean; finalLevel: number }[] = [];
  let wins = 0;
  let totalLevelsReached = 0;
  let totalTurnsAllRuns = 0;
  let maxObservedLevel = maxLevel ?? DEFAULT_MAX_LEVEL;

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
      if (maxLevel === null && currentEncounter > endlessSafetyLevelCap) {
        stalled = true;
        break;
      }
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

    if (won) {
      wins++;
    }
    if (finalLevel > maxObservedLevel) {
      maxObservedLevel = finalLevel;
    }
    runOutcomes.push({ won, finalLevel });

    totalLevelsReached += finalLevel;
    totalTurnsAllRuns += tel.totalPlayerSwaps;

    const uniqueDrafted = new Set(tel.powersDrafted);
    for (const pid of uniqueDrafted) {
      powerPickCounts[pid] = (powerPickCounts[pid] ?? 0) + 1;
      if (powerWinCounts[pid] === undefined) {
        powerWinCounts[pid] = 0;
      }
      if (won) {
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

  for (const { won, finalLevel } of runOutcomes) {
    if (!won) {
      deathsByLevel[finalLevel] = (deathsByLevel[finalLevel] ?? 0) + 1;
    }
    for (let lv = 1; lv <= tableMaxLevel; lv++) {
      if (finalLevel >= lv) {
        reachedByLevel[lv]++;
      }
      if (won || finalLevel > lv) {
        survivedByLevel[lv]++;
      }
    }
  }

  const winRate = wins / runs;
  const avgLevelReached = totalLevelsReached / runs;
  const avgTurnsPerRun = totalTurnsAllRuns / runs;

  const survivalRateByLevel: Record<number, number> = {};
  for (let lv = 1; lv <= tableMaxLevel; lv++) {
    survivalRateByLevel[lv] = +(survivedByLevel[lv] / runs).toFixed(4);
  }

  const capLabel = maxLevel !== null ? String(maxLevel) : 'Endless';
  const md: string[] = [];
  md.push(`## Red Rock Redemption Batch Simulation (${runs} runs, cap: ${capLabel})`);
  md.push(
    `- **Policy:** \`${policy}\` | **Tier Preference:** \`${tierPreference}\` | **Max Level:** \`${capLabel}\` | **Max Turns/Lv:** \`${maxTurnsPerLevel}\``,
  );
  md.push(
    `- **Win Rate:** **${(winRate * 100).toFixed(1)}%** (${wins}/${runs}) | **Avg Level Reached:** **${avgLevelReached.toFixed(2)}**${maxLevel !== null ? ` / ${maxLevel}` : ''} | **Avg Swaps/Run:** **${avgTurnsPerRun.toFixed(1)}**`,
  );
  md.push('');
  md.push('### Level-by-Level Survival & Death Distribution');
  md.push('| Lv | Stage | Reached | Cleared | Survival % | Deaths |');
  md.push('|---:|------:|--------:|--------:|-----------:|-------:|');
  for (let lv = 1; lv <= tableMaxLevel; lv++) {
    const stg = Math.ceil(lv / POWER_UNLOCK_INTERVAL);
    const survPct = (survivalRateByLevel[lv] * 100).toFixed(1);
    md.push(
      `| ${lv} | ${stg} | ${reachedByLevel[lv]} | ${survivedByLevel[lv]} | ${survPct}% | ${deathsByLevel[lv]} |`,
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
