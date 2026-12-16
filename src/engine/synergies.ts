import type { AbilityColor, HeroAbility } from '../types';
import { showCallout, spawnFloatText } from '../ui/fx';
import { renderEnemies, renderHeroHUD } from '../ui/hud';
import { dealDamageToEnemy } from './actions';
import { getTargetEnemy, state } from './state';

export const SYNERGIES = [
  { name: 'Echo Chamber', color: 'tonic', desc: 'Repeat the volley at 40% damage when paired with a Star extra turn.' },
  { name: 'Snake Oil', color: 'tonic', desc: 'Every 5 volley hits bank a free move. One payout per Star cast.' },
  { name: 'Double Trouble', color: 'tonic', desc: 'Your next skull hit strikes every enemy.' },
  { name: 'Time Thief', color: 'tonic', desc: 'Drain each enemy power by 2 charge per volley target.' },
  { name: 'Mirage', color: 'tonic', desc: 'A Star extra turn converts 30% of volley damage into healing.' },
  { name: 'Long Fuse', color: 'dynamite', desc: 'Before enemies move, hit all for 25% of blast damage plus 15% per extra move (max 70%).' },
  { name: 'Chain Reaction', color: 'dynamite', desc: 'Two kills from ordinary attacks or powers bank a free move. Once per fight.' },
  { name: 'Borrowed Time', color: 'dynamite', desc: 'Each earned extra move adds 25% blast damage to the target (max 75%).' },
  { name: 'Déjà Boom', color: 'dynamite', desc: 'Repeat the blast hit at full strength on a random living enemy.' },
  { name: 'Time Bomb', color: 'dynamite', desc: 'Before enemies move, burst for 40% of damage dealt on extra moves (max 3× ATK).' },
] as const;

export type Synergy = typeof SYNERGIES[number];

export function availableSynergies(cards: HeroAbility[]) {
  const colors = new Set(cards.map(a => a.color));
  return SYNERGIES.filter(s => colors.has('star') && colors.has(s.color));
}

function emptyBank() {
  return { star: false, hit: 0, total: 0, targets: 0, hits: 0, kills: 0,
    extras: 0, stored: 0, spread: false, paid: false, reactionSpent: false };
}

export let activeSynergy: Synergy | undefined;
export let synergyTriggers = 0;
let bank = emptyBank();

export function resetSynergy(choice: Synergy | undefined) {
  activeSynergy = choice;
  synergyTriggers = 0;
  bank = emptyBank();
  display();
}

function display(message?: string) {
  if (typeof document === 'undefined') return;
  const el = document.getElementById('hero-synergy');
  if (!el) return;
  const s = activeSynergy;
  el.hidden = !s;
  if (!s) return;
  const progress = [
    bank.star && '★', bank.hit && s.color, bank.spread && 'All targets',
    s.name === 'Snake Oil' && bank.hits + '/5',
    s.name === 'Chain Reaction' && (bank.reactionSpent ? 'Spent' : bank.kills + '/2'),
    s.name === 'Time Bomb' && Math.round(bank.stored * 0.4) + ' dmg',
    (s.name === 'Long Fuse' || s.name === 'Borrowed Time') && bank.extras + '/3',
  ].filter(Boolean);
  el.textContent = [s.name, ...progress].join(' · ');
  el.title = s.desc + " Activations this fight: " + synergyTriggers;
  if (message) showCallout(message, 'text-cyan-200');
}

// Only wrap original attacks. Bonus hits never feed another bank or cast.
export function beforeAttack() {
  return activeSynergy ? state.enemies.map(e => e.hp) : [];
}

export function recordAttack(before: number[], color: AbilityColor | 'skull') {
  const s = activeSynergy;
  if (!s || !before.length) return;
  const damage = before.map((hp, i) => hp - state.enemies[i].hp);
  const total = damage.reduce((a, b) => a + b, 0);
  bank.kills = Math.min(2, bank.kills + damage.filter((d, i) => d > 0 && d === before[i]).length);
  if (state.ap > 1) bank.stored = Math.min(state.hero.atk * 7.5, bank.stored + total);
  if (color === 'star') bank.star = true;
  if (color === s.color && total > 0) {
    bank.hit = Math.max(...damage);
    bank.total = total;
    bank.targets = damage.filter(d => d > 0).length;
    bank.hits = Math.min(5, bank.hits + bank.targets);
  }
  display();
}

export function skullAttack(damage: number) {
  const target = getTargetEnemy();
  if (!target) return;
  const before = beforeAttack();
  if (bank.spread) {
    bank.spread = false;
    for (const e of state.enemies) dealDamageToEnemy(e, damage);
    display('DOUBLE TROUBLE');
  } else dealDamageToEnemy(target, damage);
  recordAttack(before, 'skull');
}

// Run once after all refill passes, before giving control to the other side.
export function finishPlayerMove(extra: boolean): boolean {
  const s = activeSynergy;
  if (!s) return extra;
  if (extra) bank.extras = Math.min(3, bank.extras + 1);
  let fired = false;
  if (bank.star && bank.hit) {
    const living = state.enemies.filter(e => e.hp > 0);
    const target = getTargetEnemy();
    if (!target) return extra;
    fired = true;
    switch (s.name) {
      case 'Echo Chamber':
        living.forEach(e => dealDamageToEnemy(e, bank.hit * 0.4));
        break;
      case 'Mirage': {
        const h = state.hero;
        const heal = Math.min(h.maxHp - h.hp, Math.round(bank.total * 0.3));
        h.hp += heal;
        spawnFloatText('hero-stage', '+' + heal + ' HP', 'text-emerald-300');
        renderHeroHUD();
        break;
      }
      case 'Double Trouble':
        bank.spread = true;
        break;
      case 'Time Thief':
        for (const e of living) for (const a of e.abilities)
          a.current = Math.max(0, a.current - 2 * bank.targets);
        renderEnemies();
        break;
      case 'Snake Oil':
      case 'Chain Reaction': {
        const snake = s.name === 'Snake Oil';
        const ready = snake ? bank.hits >= 5 : bank.kills >= 2 && !bank.reactionSpent;
        if (!ready || extra || bank.paid) { fired = false; break; }
        extra = true;
        bank.paid = true;
        if (!snake) bank.reactionSpent = true;
        break;
      }
      case 'Long Fuse':
        if (extra) { fired = false; break; }
        living.forEach(e => dealDamageToEnemy(e, bank.hit * (25 + 15 * bank.extras) / 100));
        break;
      case 'Borrowed Time':
        dealDamageToEnemy(target, bank.hit * bank.extras / 4);
        break;
      case 'Déjà Boom':
        dealDamageToEnemy(living[Math.floor(Math.random() * living.length)], bank.hit);
        break;
      case 'Time Bomb':
        if (extra || !bank.stored) { fired = false; break; }
        dealDamageToEnemy(target, bank.stored * 0.4);
        break;
    }
    if (fired) {
      synergyTriggers++;
      bank.star = false;
      bank.hit = bank.hits = bank.extras = bank.stored = 0;
    }
  }
  if (!extra) bank.paid = false;
  display(fired ? s.name : undefined);
  return extra;
}
