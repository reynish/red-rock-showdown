import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { gemBonus, personaDraft, weights } from './personas';

const cards = (...ids: string[]) => ids.map(createAbility);

test('generalist keeps neutral scoring and specialists favor their gems and bounties', () => {
  assert.deepEqual(weights.Generalist, {});
  assert.equal(gemBonus('Generalist', 'star', 3), 0);
  assert.ok(gemBonus('Echo Chamber', 'dynamite', 3) > gemBonus('Echo Chamber', 'dynamite', 1));
  assert.ok(gemBonus('Time Bomb', 'dynamite', 1) > 0);
  assert.ok(gemBonus('Survivalist', 'cactus', 1) > 0);
  assert.ok((weights.Survivalist.bounty_affinity?.saloon_tonic ?? 0) > 1);
});

test('specialists favor their direct powers when filling an open slot', () => {
  const tray = cards('sawed_off');
  const offers = cards('dynamite_toss', 'spur_jab', 'dust_cloak');
  assert.equal(personaDraft('Time Bomb', tray, offers).choiceIndex, 0);
  assert.equal(personaDraft('Echo Chamber', tray, offers).choiceIndex, 1);
  assert.equal(personaDraft('Survivalist', tray, offers).choiceIndex, 2);
});

test('hunter values compatible support and can keep a strong full tray', () => {
  assert.equal(personaDraft('Synergy Hunter', cards('firecracker'),
    cards('sawed_off_dynamite', 'dust_cloak_tonic')).choiceIndex, 0);
  const tray = cards('dynamite_toss', 'spur_jab', 'buckshot_dynamite');
  assert.equal(personaDraft('Synergy Hunter', tray, cards('firecracker_tonic')).choiceIndex, -1);
});

test('the generalist recognizes a stat boost even without a direct effect or support', () => {
  assert.equal(personaDraft('Generalist', cards('firecracker'),
    cards('sawed_off_dynamite', 'spur_jab_boost_atk')).choiceIndex, 1);
});
