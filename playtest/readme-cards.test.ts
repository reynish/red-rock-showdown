import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { getAllAbilities } from '../src/data/abilities';
import { scoreAbility } from './ability-score';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const tableHeader = '| Card and tier | Gems | Base effect | Scores |';

function checkReadmeCards(markdown: string): void {
  const lines = markdown.split(/\r?\n/).map(line => line.trim());
  const header = lines.indexOf(tableHeader);
  assert.notEqual(header, -1, 'Missing README card table');
  assert.equal(lines.lastIndexOf(tableHeader), header, 'Duplicate README card table');
  assert.match(lines[header + 1] ?? '', /^\|\s*:?-+:?\s*(\|\s*:?-+:?\s*){3}\|$/, 'Invalid card table separator');

  const catalog = getAllAbilities();
  assert.equal(catalog.length, 42);
  const expected = new Map(catalog.map(card => [`${card.name} ${card.tier}`, card]));
  assert.equal(expected.size, catalog.length, 'Catalog name and tier pairs must be unique');

  const seen = new Set<string>();
  for (let i = header + 2; lines[i]?.startsWith('|'); i++) {
    const line = lines[i];
    assert.match(line, /^\|[^|]+\|[^|]+\|[^|]+\|[^|]+\|$/, `Invalid card row on line ${i + 1}`);
    const [, name, cost, description, scores] = line.split('|').map(cell => cell.trim());
    assert.ok(!seen.has(name), `Duplicate README card: ${name}`);
    seen.add(name);

    const card = expected.get(name);
    assert.ok(card, `Unexpected README card: ${name}`);
    assert.equal(cost, String(card.max), `${name} gems`);
    assert.equal(description, card.desc, `${name} base effect`);
    const { short, pack, boss, avg } = scoreAbility(card);
    assert.match(scores, /^\d+(\s*\/\s*\d+){3}$/, `${name} score tuple format`);
    assert.deepEqual(scores.split('/').map(Number), [short, pack, boss, avg], `${name} score tuple`);
  }

  const missing = [...expected.keys()].filter(name => !seen.has(name));
  assert.deepEqual(missing, [], `Missing README cards: ${missing.join(', ')}`);
}

test('README card table matches all 42 shared cards and their diagnostic scores', () => {
  checkReadmeCards(readme);
});

test('README card table checker rejects missing, duplicate and changed rows in memory', () => {
  const firstRow = readme.split(/\r?\n/).find(line => line.startsWith('| DYNAMITE 1 |'));
  assert.ok(firstRow);

  const mutations: Array<[string, RegExp]> = [
    ['', /Missing README cards: DYNAMITE 1/],
    [`${firstRow}\n${firstRow}`, /Duplicate README card: DYNAMITE 1/],
    [firstRow.replace('DYNAMITE 1', 'DYNAMITE 4'), /Unexpected README card: DYNAMITE 4/],
    [firstRow.replace('| 7 |', '| 8 |'), /DYNAMITE 1 gems/],
    [firstRow.replace('2×2', '2×3'), /DYNAMITE 1 base effect/],
    [firstRow.replace('/ 71 |', '/ 72 |'), /DYNAMITE 1 score tuple/],
  ];
  for (const [replacement, error] of mutations) {
    assert.notEqual(replacement, firstRow, `Fixture did not change: ${error}`);
    const modified = replacement
      ? readme.replace(firstRow, replacement)
      : readme.replace(`${firstRow}\n`, '');
    assert.throws(() => checkReadmeCards(modified), error);
  }
});
