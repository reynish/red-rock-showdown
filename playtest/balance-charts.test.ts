import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { renderBalanceCharts } from './balance-charts';

const measurements = JSON.parse(
  readFileSync(new URL('./curve-measurements.json', import.meta.url), 'utf8'),
) as unknown[];

const EXPECTED_FILES = [
  'enemy-atk-vs-player.svg',
  'enemy-hp-vs-player-damage.svg',
  'pressure-turns-risk.svg',
  'reach-sample-bias.svg',
];

const committedSvg = (name: string): string =>
  readFileSync(new URL(`../docs/balance/${name}`, import.meta.url), 'utf8');

test('balance charts are byte-identical across runs and match committed SVGs', () => {
  const first = renderBalanceCharts(measurements);
  const second = renderBalanceCharts(measurements);
  assert.deepEqual(Object.keys(first), EXPECTED_FILES);
  for (const name of EXPECTED_FILES) {
    assert.equal(typeof first[name], 'string');
    assert.equal(first[name], second[name], `${name} differs between two runs`);
    assert.equal(first[name], committedSvg(name), `${name} is stale; run npx tsx playtest/balance-charts.ts`);
  }
});

test('balance charts carry required structure, labels and no NaN or undefined', () => {
  const charts = renderBalanceCharts(measurements);
  for (const name of EXPECTED_FILES) {
    const svg = charts[name];
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" role="img" viewBox="0 0 900 440" /);
    assert.ok(svg.includes('<title>') && svg.includes('</title>'));
    assert.ok(svg.includes('<desc>') && svg.includes('</desc>'));
    assert.ok(svg.includes('</svg>'));
    assert.ok(svg.includes('fill="#ffffff"'));
    assert.ok(svg.includes('font-family="system-ui, sans-serif"'));
    assert.ok(!svg.includes('NaN'), `${name} contains NaN`);
    assert.ok(!svg.includes('undefined'), `${name} contains undefined`);
    assert.ok(svg.includes('>L28<'), `${name} missing L28 marker`);
    assert.ok(svg.includes('>L33<'), `${name} missing L33 marker`);
    assert.ok(svg.includes('>Level<'), `${name} missing x axis title`);
    for (const match of svg.matchAll(/font-size="([^"]+)"/g)) {
      assert.ok(Number(match[1]) >= 10, `${name} has font-size below 10px: ${match[1]}`);
    }
  }
  assert.ok(charts['enemy-atk-vs-player.svg'].includes('ATK — base hit strength (not damage per turn)'));
  assert.ok(charts['enemy-atk-vs-player.svg'].includes('stage finale (every 5th level)'));
  const logChart = charts['enemy-hp-vs-player-damage.svg'];
  assert.ok(logChart.includes('log scale'));
  assert.ok(logChart.includes('60 × 2.25 = 135'));
  assert.ok(charts['pressure-turns-risk.svg'].includes('extrapolates baseline kappa to the current curve'));
  assert.ok(charts['reach-sample-bias.svg'].includes('conditioned on reaching the level'));
});

test('renderBalanceCharts throws on malformed measurement input', () => {
  assert.throws(() => renderBalanceCharts([]));
  assert.throws(() => renderBalanceCharts(measurements.slice(0, 99)));
  assert.throws(() => renderBalanceCharts([...measurements, measurements[0]]));
  assert.throws(() => renderBalanceCharts({ length: 100 } as unknown as unknown[]));

  const badField = structuredClone(measurements);
  (badField[10] as { pdmg_per_turn_med: number }).pdmg_per_turn_med = Number.NaN;
  assert.throws(() => renderBalanceCharts(badField));

  const badLevel = structuredClone(measurements);
  (badLevel[5] as { level: number }).level = 7;
  assert.throws(() => renderBalanceCharts(badLevel));

  const zeroPool = structuredClone(measurements);
  (zeroPool[0] as { hero_maxhp_med: number }).hero_maxhp_med = 0;
  assert.throws(() => renderBalanceCharts(zeroPool));
});
