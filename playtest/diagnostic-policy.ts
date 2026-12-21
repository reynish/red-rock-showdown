import { legalPowerSlots } from '../src/data/abilities';
import { state } from '../src/engine/state';
import { MAX_HERO_POWERS } from '../src/types';
import type { HeadlessPlaytestSession } from './headless';
import type { LegalMoveSummary } from './types';

export type DiagnosticPolicy = 'lethal-first' | 'survival-first';

function best<T>(items: T[], score: (item: T) => number) {
  return items.reduce((a, b) => score(b) > score(a) ? b : a);
}

// Finish the most vulnerable opponent. Otherwise build an area attack.
function lethal(moves: LegalMoveSummary[]) {
  const target = best(state.enemies.filter(e => e.hp > 0), e => -e.hp - e.shield);
  const move = best(moves, m => {
    const damage = m.estimatedSkullDamage;
    const kill = damage >= target.hp + target.shield;
    const red = state.hero.abilities.find(c => c.color === 'dynamite');
    const charge = red ? m.countsByType.dynamite ?? 0 : 0;
    return Number(kill) * 500 + Number(m.hasExtraTurn) * 60 + damage
      + charge * 4 + (red && red.current + charge >= red.max ? 32 : 0) + m.matchedCount;
  });
  return { target, move };
}

// Attack the strongest threat. Chain turns, then seek a ready defensive cast
// when exposed, otherwise take skulls or deny the threat's nearest power.
function survival(moves: LegalMoveSummary[]) {
  const target = best(state.enemies.filter(e => e.hp > 0), e => e.atk + e.abilities.reduce(
    (n, c) => n + 10 * c.current / c.max, 0));
  const { hero } = state;
  const free = moves.filter(m => m.hasExtraTurn);
  const move = best(free.length ? free : moves, m => {
    let score = m.estimatedSkullDamage + m.matchedCount;
    for (const c of hero.abilities) {
      const count = m.countsByType[c.color] ?? 0;
      if (!count) continue;
      const need = (c.color === 'cactus' && hero.hp < 0.8 * hero.maxHp)
        || ((c.scaling.shieldFraction || c.scaling.guard || 'shield' in c.scaling) && hero.shield < target.atk);
      score += need ? (count + c.current >= c.max ? 75 : 7 * count) : count;
    }
    for (const c of target.abilities) {
      if (c.current + 3 >= c.max) score += 4 * (m.countsByType[c.color] ?? 0);
    }
    return score;
  });
  return { target, move };
}

export async function act(session: HeadlessPlaytestSession, policy: DiagnosticPolicy): Promise<boolean> {
  const attack = policy === 'lethal-first';
  if (state.phase === 'combat') {
    const moves = session.getLegalMoves();
    if (!moves.length || !state.enemies.some(e => e.hp > 0)) return false;
    const { target, move } = attack ? lethal(moves) : survival(moves);
    return (await session.stepTargetAndMove(state.enemies.indexOf(target), moves.indexOf(move))).ok;
  }
  const before = state.encounter;
  if (state.phase === 'bounty_draft') {
    const order = attack ? ['iron_sights', 'hollow_points', 'iron_constitution'] :
      ['saloon_tonic', 'iron_constitution', 'iron_sights'];
    const pick = order.map(id => state.pendingBounties.findIndex(b => b.id === id)).find(i => i >= 0);
    session.stepDraftChoice(pick ?? 0);
  } else if (state.phase === 'power_draft') {
    const tray = state.hero.abilities;
    const order = attack ? ['dynamite', 'star', 'tonic', 'cactus'] : ['cactus', 'tonic', 'dynamite', 'star'];
    const value = (card: typeof tray[number]) => card.tier * 4 + 5 - order.indexOf(card.color);
    const choices = state.pendingPowers.flatMap((card, index) =>
      legalPowerSlots(tray, card.color).map(slot => ({ index, slot, gain: value(card) - (tray[slot] ? value(tray[slot]) : 0) })));
    if (!choices.length) return false;
    const choice = best(choices, c => c.gain);
    if (tray.length === MAX_HERO_POWERS && choice.gain <= 0) session.stepDraftChoice(-1);
    else session.stepDraftChoice(choice.index, choice.slot);
  }
  return state.encounter === before + 1;
}
