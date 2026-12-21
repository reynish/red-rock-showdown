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
  const tray = cards('snap_shot_t1');
  const offers = cards('dynamite_t2', 'strength_t1', 'heal_t1');
  assert.equal(personaDraft('Time Bomb', tray, offers).choiceIndex, 0);
  assert.equal(personaDraft('Echo Chamber', tray, offers).choiceIndex, 1);
  assert.equal(personaDraft('Survivalist', tray, offers).choiceIndex, 2);
});

test('personas prefer higher tiers of unowned colours and keep a strong full tray', () => {
  assert.equal(personaDraft('Generalist', cards('dynamite_t1'),
    cards('shield_t1', 'strength_t1')).choiceIndex >= 0, true);
  const tray = cards('dynamite_t3', 'bleed_t1', 'shield_t3');
  assert.equal(personaDraft('Echo Chamber', tray, cards('dynamite_t1', 'heal_t1', 'snap_shot_t1')).choiceIndex, -1);
});

test('generalist replaces a lower-tier matching colour when offered a higher tier on a full tray', () => {
  assert.deepEqual(personaDraft('Generalist', cards('dynamite_t1', 'heal_t1', 'strength_t1'),
    cards('dynamite_t2')), { choiceIndex: 0, replaceSlotIndex: 0 });
});
