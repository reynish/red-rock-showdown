import { createAbility } from '../data/abilities';
import { BOUNTY_REWARDS } from '../data/bounties';
import { enemyIdentity, getEncounterWave } from '../data/enemies';
import {
  COLS, GAME_LEVEL_CAP, MAX_HERO_POWERS, ROWS, TILE_TYPES,
  type Enemy, type GameState, type Hero, type HeroAbility, type PendingHitBoosts, type PendingHitCharge, type PowerBoost,
} from '../types';
import { findAllValidMoves, findMatches } from './board';
import type { RestoredRun } from './run';
import { isStageFinalLevel, stageForEncounter } from './stage';
import { createPendingHitBoosts, createPowerBonuses } from './state';

const VERSION = 1;
type RestoredGame = RestoredRun;

// Only persist mutable stats and catalog references. In particular, a boosted
// card's effect is already included in the stats and must not be applied twice.
function saveActor(actor: Hero | Enemy) {
  const { lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp } = actor;
  return {
    lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp,
    abilities: actor.abilities.map(({ id, current }) => ({ id, current })),
    boostedCards: [...actor.boostedCards.keys()],
    pendingHitBoosts: { ...actor.pendingHitBoosts },
  };
}

function snapshot(game: GameState) {
  const { encounter, phase, ap, speedMult, board, hero, enemies, enemyPowerBonuses, targetEnemyId } = game;
  return {
    version: VERSION, encounter, phase, ap, speedMult, board, enemyPowerBonuses, targetEnemyId,
    hero: { ...saveActor(hero), bountyHealPct: hero.bountyHealPct, powerBonuses: hero.powerBonuses },
    enemies: enemies.map(enemy => ({ ...saveActor(enemy), id: enemy.id })),
    pendingBounties: game.pendingBounties.map(bounty => bounty.id),
    pendingPowers: game.pendingPowers.map(card => card.id),
  };
}

export function encodeCheckpoint(game: GameState): string {
  return JSON.stringify(snapshot(game));
}

function check(valid: unknown): asserts valid {
  if (!valid) throw new Error('Invalid checkpoint');
}

function integer(n: number, min = 0, max = Number.MAX_SAFE_INTEGER): boolean {
  return Number.isSafeInteger(n) && n >= min && n <= max;
}

function readBonuses(saved: Hero['powerBonuses']) {
  const bonuses = createPowerBonuses();
  for (const color of Object.keys(bonuses) as (keyof typeof bonuses)[]) {
    check(Number.isFinite(saved[color]) && saved[color] >= 0);
    bonuses[color] = saved[color];
  }
  return bonuses;
}

const LEGACY_ATK_BOOST = 4;
const LEGACY_DEFENSE_BOOST = 0.10;

function readActor(saved: ReturnType<typeof saveActor>, combat: boolean) {
  const { lv, hp, maxHp, shield, abilityMult, provisionalHp } = saved;
  let { atk, defense } = saved;
  check(integer(lv, 1, GAME_LEVEL_CAP) && integer(maxHp, 1) && integer(hp, 0, maxHp));
  check(integer(atk, 1) && integer(shield) && integer(provisionalHp, 0, hp));
  check(Number.isFinite(abilityMult) && abilityMult >= 1 && Number.isFinite(defense) && defense >= 0);
  check(Array.isArray(saved.abilities) && saved.abilities.length <= MAX_HERO_POWERS);
  const abilities = saved.abilities.map(({ id, current }) => {
    const card = createAbility(id);
    check(integer(current));
    card.current = current;
    return card;
  });
  check(Array.isArray(saved.boostedCards) && saved.boostedCards.length <= abilities.length);
  const boostedCards = new Map<string, PowerBoost>();
  for (const id of saved.boostedCards) {
    const boost = abilities.find(card => card.id === id)?.boost;
    check(boost && !boostedCards.has(id));
    boostedCards.set(id, boost);
  }

  let pendingHitBoosts: PendingHitBoosts;
  if (saved.pendingHitBoosts === undefined) {
    // Pre-#22 v1 saves baked +4 ATK or +10% DR into stats for each used hit-boost card.
    // Unwind only those temporary offsets once, keeping permanent progression intact.
    let legacyAttackCard: string | null = null;
    let legacyDefenseCard: string | null = null;
    for (const [id, boost] of boostedCards) {
      if (boost.stat === 'nextAttack') {
        atk -= LEGACY_ATK_BOOST;
        legacyAttackCard ??= id;
      } else if (boost.stat === 'nextDefense') {
        defense = Math.max(0, Number((defense - LEGACY_DEFENSE_BOOST).toFixed(10)));
        legacyDefenseCard ??= id;
      }
    }
    check(integer(atk, 1) && Number.isFinite(defense) && defense >= 0);
    pendingHitBoosts = combat
      ? {
          attack: legacyAttackCard ? { cardId: legacyAttackCard, amount: 0.5 } : null,
          defense: legacyDefenseCard ? { cardId: legacyDefenseCard, amount: 0.5 } : null,
        }
      : createPendingHitBoosts();
  } else {
    pendingHitBoosts = readPendingHitBoosts(saved.pendingHitBoosts, abilities, boostedCards, combat);
  }
  return { lv, hp, maxHp, atk, shield, abilityMult, defense, provisionalHp, abilities, boostedCards, pendingHitBoosts };
}

function readPendingHitBoosts(
  saved: unknown,
  abilities: readonly HeroAbility[],
  boostedCards: ReadonlyMap<string, PowerBoost>,
  combat: boolean,
): PendingHitBoosts {
  check(saved !== null && typeof saved === 'object' && !Array.isArray(saved));
  const raw = saved as Partial<Record<keyof PendingHitBoosts, unknown>>;
  const readCharge = (value: unknown, stat: 'nextAttack' | 'nextDefense'): PendingHitCharge | null => {
    if (value === null) return null;
    check(combat && typeof value === 'object' && !Array.isArray(value));
    const { cardId, amount } = value as Partial<PendingHitCharge>;
    check(typeof cardId === 'string' && boostedCards.has(cardId));
    check(abilities.some(card => card.id === cardId && card.boost?.stat === stat));
    check(typeof amount === 'number' && Number.isFinite(amount) && amount > 0 && amount < 1);
    return { cardId, amount };
  };
  return {
    attack: readCharge(raw.attack ?? null, 'nextAttack'),
    defense: readCharge(raw.defense ?? null, 'nextDefense'),
  };
}

// Construct a complete candidate before changing live state. Never merge raw
// localStorage fields into the store or use saved text for rendered labels.
export function decodeCheckpoint(raw: string): RestoredGame | null {
  try {
    const saved: ReturnType<typeof snapshot> = JSON.parse(raw);
    const { encounter, phase, ap, speedMult, board, pendingBounties, pendingPowers } = saved;
    check(saved.version === VERSION && integer(encounter, 1, GAME_LEVEL_CAP));
    check(integer(ap, 1, 4) && (speedMult === 1 || speedMult === 2));
    const combat = phase === 'combat';
    const draft = isStageFinalLevel(encounter) ? 'power_draft' : 'bounty_draft';
    check(combat || (encounter < GAME_LEVEL_CAP && phase === draft));
    check(Array.isArray(board) && board.length === ROWS && board.every(row =>
      Array.isArray(row) && row.length === COLS && row.every(tile => tile && TILE_TYPES.includes(tile))));
    if (combat) check(!findMatches(board).matchedList.length && findAllValidMoves(board).length);

    const hero = {
      ...readActor(saved.hero, combat),
      bountyHealPct: saved.hero.bountyHealPct,
      powerBonuses: readBonuses(saved.hero.powerBonuses),
    };
    check(hero.hp > 0 && integer(hero.bountyHealPct, 0, 100) && hero.abilities.length > 0);
    check(new Set(hero.abilities.map(card => card.color)).size === hero.abilities.length);
    const wave = getEncounterWave(encounter);
    check(Array.isArray(saved.enemies) && saved.enemies.length === wave.length);
    const enemies = saved.enemies.map((enemy, i) => {
      check(typeof enemy.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(enemy.id) && enemy.lv === encounter);
      return { ...enemyIdentity(wave[i]), ...readActor(enemy, combat), id: enemy.id };
    });
    check(new Set(enemies.map(enemy => enemy.id)).size === enemies.length);
    const targetEnemyId = combat ? saved.targetEnemyId : null;
    if (combat) check(enemies.some(enemy => enemy.id === targetEnemyId && enemy.hp > 0));
    else check(enemies.every(enemy => enemy.hp === 0));

    check(Array.isArray(pendingBounties) && pendingBounties.length === (phase === 'bounty_draft' ? 3 : 0));
    check(Array.isArray(pendingPowers) && pendingPowers.length === (phase === 'power_draft' ? 3 : 0));
    check(new Set(pendingBounties).size === pendingBounties.length && new Set(pendingPowers).size === pendingPowers.length);
    return {
      encounter, stage: stageForEncounter(encounter), phase, ap, speedMult, board,
      turn: 'player', isBusy: !combat, selected: null, dragStart: null, pendingExtraTurn: false,
      hero, enemies, targetEnemyId, enemyPowerBonuses: readBonuses(saved.enemyPowerBonuses),
      pendingBounties: pendingBounties.map(id => {
        const bounty = BOUNTY_REWARDS.find(reward => reward.id === id);
        check(bounty);
        return bounty;
      }),
      pendingPowers: pendingPowers.map(createAbility),
    };
  } catch {
    return null;
  }
}
