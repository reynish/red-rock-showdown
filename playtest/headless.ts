import { SoundFX } from '../src/audio/sound-fx';
import { getAllAbilities } from '../src/data/abilities';
import {
  COLS,
  MAX_HERO_POWERS,
  ROWS,
  TILE_TYPES,
  TOTAL_LEVELS,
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
  LegalMoveSummary,
  RunTelemetry,
  TierPreference,
  TurnActionResult,
} from './types';

export type {
  BaselinePolicyName,
  BatchSimReport,
  DraftOptionSummary,
  LegalMoveSummary,
  RunTelemetry,
  TierPreference,
  TurnActionResult,
} from './types';

export interface ObservationOptions {
  includeBoard?: boolean;
  maxMoves?: number;
}

const TILE_CHAR: Record<TileType, string> = {
  skull: 'X',
  dynamite: 'D',
  gold: 'G',
  star: 'S',
  tonic: 'T',
  cactus: 'C',
};

const SHORT_POWER_DESC: Record<string, string> = {
  snap_shot: '1.65x ATK target',
  spur_jab: '0.9x ATK target + EXTRA TURN',
  dust_cloak: 'heal 12% HP + 18 SHD',
  sawed_off: '0.95x ATK ALL',
  firecracker: '1.2x ATK target + 2x2 blast',
  deadeye: '2.6x ATK target',
  quickdraw: '1.45x ATK target + EXTRA TURN',
  cover: 'heal 22% HP + 35 SHD',
  buckshot: '1.5x ATK ALL',
  dynamite_toss: '1.95x ATK target + 3x3 blast',
  high_noon: '3.8x ATK target (1.5x spill)',
  desperado: '2.2x ATK + EXTRA TURN +3 charge',
  ironclad_grit: 'heal 38% HP + 65 SHD',
  gatling_volley: '2.35x ATK ALL',
  fan_hammer: '2.9x ATK target + 3x3 blast',
};

const EXTRA_TURN_POWERS = new Set(['spur_jab', 'quickdraw', 'desperado']);
const HEAL_POWERS = new Set(['dust_cloak', 'cover', 'ironclad_grit']);
const AOE_POWERS = new Set(['sawed_off', 'buckshot', 'gatling_volley']);

let audioSilenced = false;
function silenceHeadlessAudio(): void {
  if (audioSilenced || typeof window !== 'undefined') return;
  audioSilenced = true;
  const noop = () => {};
  SoundFX.select = noop;
  SoundFX.swap = noop;
  SoundFX.invalid = noop;
  SoundFX.coinMatch = noop;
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

function createEmptyTelemetry(): RunTelemetry {
  return {
    outcome: 'in_progress',
    levelReached: 1,
    stageReached: 1,
    totalPlayerSwaps: 0,
    extraTurnsEarned: 0,
    totalDamageDealt: 0,
    totalDamageTaken: 0,
    equippedPowers: [],
    bountiesPicked: [],
    hpByLevelStart: {},
    turnsPerLevel: {},
  };
}

function getPhase(): GamePhase {
  return state.phase;
}

export class HeadlessPlaytestSession {
  private opts: Required<ObservationOptions>;
  private telemetry: RunTelemetry;

  constructor(opts?: ObservationOptions) {
    this.opts = {
      includeBoard: opts?.includeBoard ?? false,
      maxMoves: opts?.maxMoves ?? 12,
    };
    silenceHeadlessAudio();
    state.instantMode = true;
    this.telemetry = createEmptyTelemetry();
    this.reset();
  }

  private getCurrentTurnNumber(): number {
    const swaps = this.telemetry.turnsPerLevel[state.encounter] ?? 0;
    return state.phase === 'combat' ? swaps + 1 : Math.max(1, swaps);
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
    if (opts?.includeBoard !== undefined) this.opts.includeBoard = opts.includeBoard;
    if (opts?.maxMoves !== undefined) this.opts.maxMoves = opts.maxMoves;

    silenceHeadlessAudio();
    state.instantMode = true;
    startNewGame();

    this.telemetry = {
      outcome: 'in_progress',
      levelReached: state.encounter,
      stageReached: state.stage,
      totalPlayerSwaps: 0,
      extraTurnsEarned: 0,
      totalDamageDealt: 0,
      totalDamageTaken: 0,
      equippedPowers: snapshotEquippedPowers(),
      bountiesPicked: [],
      hpByLevelStart: { [state.encounter]: state.hero.hp },
      turnsPerLevel: { [state.encounter]: 0 },
    };

    return this.makeResult(true, 'Started new run at Level 1', ['Started new run (Lv 1/15)']);
  }

  public getTelemetry(): RunTelemetry {
    return {
      ...this.telemetry,
      equippedPowers: this.telemetry.equippedPowers.map((p) => ({ ...p })),
      bountiesPicked: [...this.telemetry.bountiesPicked],
      hpByLevelStart: { ...this.telemetry.hpByLevelStart },
      turnsPerLevel: { ...this.telemetry.turnsPerLevel },
    };
  }

  public getLegalMoves(): LegalMoveSummary[] {
    if (state.phase !== 'combat') return [];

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
          matchParts.push(`${cnt}x skull (~${estimatedSkullDamage} dmg)`);
        } else {
          matchParts.push(`${cnt}x ${t}`);
        }
      }

      const tags: string[] = [];
      if (m.res.hasExtraTurn) tags.push('+EXTRA TURN');
      for (const ab of state.hero.abilities) {
        const gain = countsByType[ab.color] ?? 0;
        if (gain > 0) {
          const ready = ab.current + gain >= ab.max ? ' READY' : '';
          tags.push(`+${gain} ${ab.name}${ready}`);
        }
      }

      const tagStr = tags.length > 0 ? ` [${tags.join(', ')}]` : '';
      const label = `swap (${m.r1},${m.c1})<->(${m.r2},${m.c2}): ${matchParts.join(' + ')}${tagStr}`;

      // Deterministic tactical ranking: Extra turn > Skull damage + Hero power charges > Total matched tiles
      let score = 0;
      if (m.res.hasExtraTurn) score += 1000;
      score += estimatedSkullDamage * 3.2 + skulls * 18;

      for (const ab of state.hero.abilities) {
        const gain = countsByType[ab.color] ?? 0;
        if (gain > 0) {
          score += gain * 22;
          if (ab.current + gain >= ab.max) {
            score += EXTRA_TURN_POWERS.has(ab.id) ? 160 : 55;
          }
        }
      }

      for (const enemy of state.enemies) {
        if (enemy.hp <= 0) continue;
        for (const eab of enemy.abilities) {
          const eg = countsByType[eab.color] ?? 0;
          if (eg > 0) score += eg * 3;
        }
      }

      score += m.res.matchedList.length * 5 + (m.r1 + m.r2) * 0.25;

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
      if (b.score !== a.score) return b.score - a.score;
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
    const includeBoard = opts?.includeBoard ?? this.opts.includeBoard;
    const maxMoves = opts?.maxMoves ?? this.opts.maxMoves;
    const lines: string[] = [];

    const turnNum = this.getCurrentTurnNumber();
    lines.push(
      `LV ${state.encounter}/${TOTAL_LEVELS} (Stage ${state.stage}) | PHASE: ${state.phase} | TURN: ${turnNum} | AP: ${state.ap}`,
    );

    const h = state.hero;
    lines.push(
      `HERO LV${h.lv} HP:${h.hp}/${h.maxHp} SHD:${h.shield} ATK:${h.atk} Mult:${h.abilityMult.toFixed(2)}x`,
    );

    if (h.abilities.length === 0) {
      lines.push('POWERS: (none)');
    } else {
      const powerStrs = h.abilities.map((ab, idx) => {
        const shortDesc = SHORT_POWER_DESC[ab.id] ?? ab.desc.replace(/×/g, 'x');
        return `[${idx}] ${ab.name} (T${ab.tier} ${ab.color} ${ab.current}/${ab.max} - ${shortDesc})`;
      });
      lines.push(`POWERS: ${powerStrs.join(' | ')}`);
    }

    const activeTarget = getTargetEnemy();
    const enemyStrs = state.enemies.map((e, idx) => {
      if (e.hp <= 0) {
        return `[${idx}] ${e.name} [DEAD]`;
      }
      const focusMark = activeTarget && activeTarget.id === e.id ? '*' : '';
      const pwr =
        e.abilities.length === 0
          ? 'no powers'
          : e.abilities.map((a) => `${a.name} ${a.color} ${a.current}/${a.max}`).join(', ');
      return `[${idx}]${focusMark} ${e.name} HP:${e.hp}/${e.maxHp} ATK:${e.atk} (${pwr})`;
    });
    lines.push(`ENEMIES: ${enemyStrs.join(' | ')}`);

    if (includeBoard && state.board.length === ROWS) {
      lines.push('BOARD (X=skull D=dynamite G=gold S=star T=tonic C=cactus):');
      lines.push('  0 1 2 3 4 5 6 7');
      for (let r = 0; r < ROWS; r++) {
        const rowChars: string[] = [];
        for (let c = 0; c < COLS; c++) {
          const cell = state.board[r][c];
          rowChars.push(cell ? TILE_CHAR[cell] : '.');
        }
        lines.push(`${r} ${rowChars.join(' ')}`);
      }
    }

    if (state.phase === 'combat') {
      const moves = this.getLegalMoves();
      const shown = moves.slice(0, Math.max(1, maxMoves));
      const livingEnemies = state.enemies.filter((e) => e.hp > 0).length;
      const targetHint = livingEnemies > 1 ? '; target <enemyIdx> to switch focus' : '';
      lines.push(`MOVES (top ${shown.length}/${moves.length}${targetHint}):`);
      for (const m of shown) {
        lines.push(`[${m.index}] ${m.label}`);
      }
    } else if (state.phase === 'power_draft') {
      const nextSlot = Math.min(MAX_HERO_POWERS, state.hero.abilities.length + 1);
      lines.push(`DRAFT NEW POWER (Slot ${nextSlot}/${MAX_HERO_POWERS}, +20% HP):`);
      for (const opt of this.getDraftOptions()) {
        const shortDesc = SHORT_POWER_DESC[opt.id] ?? opt.desc.replace(/×/g, 'x');
        lines.push(
          `[${opt.index}] ${opt.title} (T${opt.tier} ${opt.color}, ${opt.maxGems} gems) - ${shortDesc}`,
        );
      }
    } else if (state.phase === 'bounty_draft') {
      lines.push('PICK BOUNTY UPGRADE:');
      for (const opt of this.getDraftOptions()) {
        lines.push(`[${opt.index}] ${opt.title} - ${opt.desc}`);
      }
    } else {
      lines.push(
        `RUN END: ${state.phase.toUpperCase()} on LV ${state.encounter}/${TOTAL_LEVELS} | Swaps:${this.telemetry.totalPlayerSwaps} ExtraTurns:${this.telemetry.extraTurnsEarned} DmgDealt:${this.telemetry.totalDamageDealt} DmgTaken:${this.telemetry.totalDamageTaken}`,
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
      `swap (${r1},${c1})<->(${r2},${c2})`,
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

  public stepDraftChoice(choiceIndex: number): TurnActionResult {
    if (state.phase === 'power_draft') {
      const picked = state.pendingPowers[choiceIndex];
      if (!picked) {
        return this.makeResult(
          false,
          `pick ${choiceIndex}`,
          [],
          `Power choice ${choiceIndex} out of range (0..${Math.max(0, state.pendingPowers.length - 1)}).`,
        );
      }

      const hpBefore = state.hero.hp;
      choosePower(choiceIndex);

      this.telemetry.equippedPowers = snapshotEquippedPowers();
      this.telemetry.levelReached = Math.max(this.telemetry.levelReached, state.encounter);
      this.telemetry.stageReached = Math.max(this.telemetry.stageReached, state.stage);
      this.telemetry.hpByLevelStart[state.encounter] = state.hero.hp;
      this.telemetry.turnsPerLevel[state.encounter] = 0;

      const summary = `Drafted ${picked.name} (T${picked.tier} ${picked.color})`;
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
      // Eliminate enemies we can kill immediately with a skull match
      if (bestSkullDmg >= e.hp) {
        score += 220;
      }
      // Focus down wounded / low-HP targets to reduce incoming enemy average & ability casts
      score += (1 - Math.min(1, e.hp / 260)) * 75 + (90 / Math.max(15, e.hp)) * 20;
      // Prioritize high-threat / nearly-charged power users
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
  ): number {
    if (moves.length <= 1) return 0;
    if (policy === 'random') {
      return Math.floor(Math.random() * moves.length);
    }

    const target = getTargetEnemy();
    const livingEnemies = state.enemies.filter((e) => e.hp > 0);
    const hpRatio = state.hero.hp / Math.max(1, state.hero.maxHp);

    let bestIdx = 0;
    let bestScore = -Infinity;

    for (const m of moves) {
      let score = 0;

      // 1. Immediate wave clear or extra turn
      if (livingEnemies.length === 1 && target && m.estimatedSkullDamage >= target.hp) {
        score += 2500;
      }
      if (m.hasExtraTurn) {
        score += 1100;
      }

      // 2. Lethal skull hit on focused enemy
      if (target && m.estimatedSkullDamage >= target.hp) {
        score += 360;
      }

      // 3. Charging & triggering equipped hero abilities
      for (const ab of state.hero.abilities) {
        const gain = m.countsByType[ab.color] ?? 0;
        if (gain <= 0) continue;

        const needed = Math.max(1, ab.max - ab.current);
        const effectiveGain = Math.min(gain, needed + 1);
        score += effectiveGain * 24;

        if (ab.current + gain >= ab.max) {
          if (EXTRA_TURN_POWERS.has(ab.id)) {
            score += 680;
          } else if (HEAL_POWERS.has(ab.id)) {
            score += hpRatio < 0.7 ? 200 + (1 - hpRatio) * 220 : state.hero.shield === 0 ? 95 : 35;
          } else if (AOE_POWERS.has(ab.id)) {
            score += 95 * livingEnemies.length;
          } else {
            score += 145;
          }
        }
      }

      // 4. Direct skull damage
      score += m.estimatedSkullDamage * 3.4;

      // 5. Deny imminent enemy power casts on shared board
      for (const e of livingEnemies) {
        for (const eab of e.abilities) {
          const eg = m.countsByType[eab.color] ?? 0;
          if (eg > 0) {
            score += eab.current + eg >= eab.max ? 38 : eg * 4;
          }
        }
      }

      // 6. Cascade potential (more tiles + deeper board rows)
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
    const reduciblePowers = state.hero.abilities.filter((a) => a.max > 5).length;

    let bestIdx = 0;
    let bestScore = -Infinity;

    options.forEach((b, idx) => {
      let score = 50;
      switch (b.id) {
        case 'saloon_tonic':
          score = hpRatio < 0.5 ? 130 : hpRatio < 0.72 ? 88 : 58;
          break;
        case 'iron_sights':
          score = 98 + (hpRatio < 0.85 ? 16 : 0);
          break;
        case 'bandolier_charge':
          score = 90 + (hpRatio < 0.8 ? 18 : 0) + state.hero.abilities.length * 4;
          break;
        case 'quick_holster':
          score = reduciblePowers * 36 + (hpRatio > 0.68 ? 24 : -12);
          break;
        case 'hollow_points':
          score = 64 + state.hero.abilities.length * 12 + (hpRatio > 0.78 ? 14 : -14);
          break;
      }
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });

    return bestIdx;
  }

  private pickPolicyPowerIndex(
    policy: BaselinePolicyName,
    tierPreference: TierPreference,
  ): number {
    const options = state.pendingPowers;
    if (options.length <= 1) return 0;

    if (tierPreference !== 'any') {
      const desiredTier: AbilityTier =
        tierPreference === 'tier1' ? 1 : tierPreference === 'tier2' ? 2 : 3;
      const exactIdx = options.findIndex((p) => p.tier === desiredTier);
      if (exactIdx !== -1) return exactIdx;

      // Fallback to closest tier if desired tier is exhausted
      let closestIdx = 0;
      let bestDist = Infinity;
      options.forEach((p, idx) => {
        const d = Math.abs(p.tier - desiredTier);
        if (d < bestDist) {
          bestDist = d;
          closestIdx = idx;
        }
      });
      return closestIdx;
    }

    if (policy === 'random') {
      return Math.floor(Math.random() * options.length);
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
      if (EXTRA_TURN_POWERS.has(p.id)) score += hasExtraTurn ? 16 : 30;
      if (HEAL_POWERS.has(p.id)) score += !hasHeal ? (hpRatio < 0.75 ? 34 : 24) : 6;
      if (AOE_POWERS.has(p.id)) score += 24;
      if (p.tier === 1) score += 10;
      else if (p.tier === 2) score += 12;
      else if (p.tier === 3) score += 8;

      // Small tie-breaker jitter so batch simulations sample varied powers of comparable strength
      score += Math.random() * 14;

      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });

    return bestIdx;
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
        if (targetIdx !== null) {
          const desired = state.enemies[targetIdx];
          const current = getTargetEnemy();
          if (desired && (!current || current.id !== desired.id)) {
            selectTargetEnemy(desired.id);
          }
        }

        const moveIdx = this.pickPolicyMoveIndex(policy, moves);
        const res = await this.stepMove(moveIdx);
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
        const pickIdx = this.pickPolicyPowerIndex(policy, tierPreference);
        const res = this.stepDraftChoice(pickIdx);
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
  policy?: BaselinePolicyName;
  tierPreference?: TierPreference;
  maxTurnsPerLevel?: number;
}): Promise<BatchSimReport> {
  const runs = Math.max(1, Math.floor(opts?.runs ?? 100));
  const policy: BaselinePolicyName = opts?.policy ?? 'heuristic';
  const tierPreference: TierPreference = opts?.tierPreference ?? 'any';
  const maxTurnsPerLevel = Math.max(10, Math.floor(opts?.maxTurnsPerLevel ?? 120));

  const deathsByLevel: Record<number, number> = {};
  const reachedByLevel: Record<number, number> = {};
  const survivedByLevel: Record<number, number> = {};
  for (let lv = 1; lv <= TOTAL_LEVELS; lv++) {
    deathsByLevel[lv] = 0;
    reachedByLevel[lv] = 0;
    survivedByLevel[lv] = 0;
  }

  const powerPickCounts: Record<string, number> = {};
  const powerWinCounts: Record<string, number> = {};
  const allAbilities = getAllAbilities();
  const abilityMeta = new Map(allAbilities.map((a) => [a.id, a]));

  let wins = 0;
  let totalLevelsReached = 0;
  let totalTurnsAllRuns = 0;

  const session = new HeadlessPlaytestSession({ includeBoard: false, maxMoves: 8 });

  for (let r = 0; r < runs; r++) {
    session.reset();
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

    if (won) {
      wins++;
    } else {
      deathsByLevel[finalLevel] = (deathsByLevel[finalLevel] ?? 0) + 1;
    }

    totalLevelsReached += finalLevel;
    totalTurnsAllRuns += tel.totalPlayerSwaps;

    for (let lv = 1; lv <= TOTAL_LEVELS; lv++) {
      if (finalLevel >= lv) {
        reachedByLevel[lv]++;
      }
      if (won || finalLevel > lv) {
        survivedByLevel[lv]++;
      }
    }

    // Track drafted powers (slots 2 & 3 unlocked at Lv 5 & Lv 10; slot 0 is starter snap_shot)
    const draftedPowers = tel.equippedPowers.slice(1);
    for (const p of draftedPowers) {
      powerPickCounts[p.id] = (powerPickCounts[p.id] ?? 0) + 1;
      if (powerWinCounts[p.id] === undefined) {
        powerWinCounts[p.id] = 0;
      }
      if (won) {
        powerWinCounts[p.id] += 1;
      }
    }
  }

  const winRate = wins / runs;
  const avgLevelReached = totalLevelsReached / runs;
  const avgTurnsPerRun = totalTurnsAllRuns / runs;

  const survivalRateByLevel: Record<number, number> = {};
  for (let lv = 1; lv <= TOTAL_LEVELS; lv++) {
    survivalRateByLevel[lv] = +(survivedByLevel[lv] / runs).toFixed(4);
  }

  const md: string[] = [];
  md.push(`## Deadeye Duel Batch Simulation (${runs} runs)`);
  md.push(
    `- **Policy:** \`${policy}\` | **Tier Preference:** \`${tierPreference}\` | **Max Turns/Lv:** \`${maxTurnsPerLevel}\``,
  );
  md.push(
    `- **Win Rate:** **${(winRate * 100).toFixed(1)}%** (${wins}/${runs}) | **Avg Level Reached:** **${avgLevelReached.toFixed(2)}** / ${TOTAL_LEVELS} | **Avg Swaps/Run:** **${avgTurnsPerRun.toFixed(1)}**`,
  );
  md.push('');
  md.push('### Level-by-Level Survival & Death Distribution');
  md.push('| Lv | Stage | Reached | Cleared | Survival % | Deaths |');
  md.push('|---:|------:|--------:|--------:|-----------:|-------:|');
  for (let lv = 1; lv <= TOTAL_LEVELS; lv++) {
    const stg = Math.ceil(lv / 5);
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
