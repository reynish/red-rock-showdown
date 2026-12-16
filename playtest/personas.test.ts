import assert from 'node:assert/strict';
import test from 'node:test';
import { createAbility } from '../src/data/abilities';
import { SYNERGIES } from '../src/engine/synergies';
import { gemBonus, personaDraft, pickSynergy, weights } from './personas';

const cards = (...ids: string[]) => ids.map(createAbility);
const offers = cards('firecracker', 'sawed_off', 'dust_cloak');

test('generalist keeps neutral scoring and specialists favor their gems and bounties', () => {
  assert.deepEqual(weights.Generalist, {});
  assert.equal(gemBonus('Generalist', 'star', 3), 0);
  assert.ok(gemBonus('Echo Chamber', 'tonic', 3) > gemBonus('Echo Chamber', 'tonic', 1));
  assert.ok(gemBonus('Time Bomb', 'dynamite', 1) > 0);
  assert.ok(gemBonus('Survivalist', 'cactus', 1) > 0);
  assert.ok((weights.Survivalist.bounty_affinity?.saloon_tonic ?? 0) > 1);
});

test('specialists choose the requested partner, bonus or defensive card', () => {
  const tray = cards('snap_shot', 'spur_jab');
  assert.equal(personaDraft('Time Bomb', tray, offers).choiceIndex, 0);
  assert.equal(personaDraft('Echo Chamber', tray, offers).choiceIndex, 1);
  assert.equal(personaDraft('Survivalist', tray, offers).choiceIndex, 2);
  for (const name of ['Time Bomb', 'Echo Chamber'] as const) {
    assert.equal(pickSynergy(name, [...SYNERGIES]).name, name);
  }
});

test('hunter completes pairs in either order and protects them at replacement', () => {
  const tray = cards('snap_shot', 'spur_jab');
  assert.ok([0, 1].includes(personaDraft('Synergy Hunter', tray, offers).choiceIndex));
  assert.equal(personaDraft('Synergy Hunter', cards('snap_shot', 'firecracker'),
    cards('dust_cloak', 'spur_jab')).choiceIndex, 1);
  assert.equal(personaDraft('Synergy Hunter', [...tray, offers[0]],
    cards('ironclad_grit')).replaceSlotIndex, 0);
});
