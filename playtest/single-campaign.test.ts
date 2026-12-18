import assert from 'node:assert/strict';
import test from 'node:test';
import { createPlaytestToolController } from './pi-controller';

function extractBoardLine(text: string): string {
  const line = text.split('\n').find((entry) => entry.startsWith('Board: '));
  assert.ok(line, `expected Board line in:\n${text}`);
  return line;
}

test('DEADEYE_SINGLE_CAMPAIGN=1 blocks pre-start state lock and preserves cap and board on duplicate start', async () => {
  const prevEnv = process.env.DEADEYE_SINGLE_CAMPAIGN;
  process.env.DEADEYE_SINGLE_CAMPAIGN = '1';
  try {
    const controller = createPlaytestToolController();

    // 1. Pre-start state check rejects without locking the default cap.
    const preState = await controller.act({ action: 'state', includeBoard: true });
    assert.equal(preState.details, null);
    assert.match(preState.content[0].text, /No active campaign/i);
    assert.match(preState.content[0].text, /deadeye_new_run/);

    // 2. Subsequent newRun starts cleanly at cap 100.
    const started = await controller.newRun({ maxLevel: 100, includeBoard: true });
    assert.equal(started.details.maxLevel, 100);
    assert.match(started.content[0].text, /LV 1\/100/);
    const initialBoard = extractBoardLine(started.content[0].text);

    // 3. Duplicate newRun with a different cap is rejected and preserves both cap 100 and the exact board.
    const duplicate = await controller.newRun({ maxLevel: 15, includeBoard: true });
    assert.equal(duplicate.details.maxLevel, 100);
    assert.match(duplicate.content[0].text, /Campaign already started/);
    assert.match(duplicate.content[0].text, /LV 1\/100/);
    assert.equal(extractBoardLine(duplicate.content[0].text), initialBoard);

    // 4. Post-start state check returns the same LV 1/100 board.
    const postState = await controller.act({ action: 'state', includeBoard: true });
    assert.ok(postState.details);
    assert.equal(postState.details.maxLevel, 100);
    assert.match(postState.content[0].text, /LV 1\/100/);
    assert.equal(extractBoardLine(postState.content[0].text), initialBoard);
  } finally {
    if (prevEnv === undefined) delete process.env.DEADEYE_SINGLE_CAMPAIGN;
    else process.env.DEADEYE_SINGLE_CAMPAIGN = prevEnv;
  }
});

test('single-campaign mode rejects pre-start mutating actions without starting or locking cap 15', async () => {
  const controller = createPlaytestToolController({ isSingleCampaign: () => true });

  const preMove = await controller.act({ action: 'move', index: 0 });
  assert.equal(preMove.details, null);
  assert.match(preMove.content[0].text, /No active campaign/i);

  const started = await controller.newRun({ maxLevel: 100, includeBoard: true });
  assert.equal(started.details.maxLevel, 100);
  assert.match(started.content[0].text, /LV 1\/100/);
});

test('non-single-campaign mode allows lazy act and resetting from cap 100 to cap 15', async () => {
  const controller = createPlaytestToolController({ isSingleCampaign: () => false });

  const lazyState = await controller.act({ action: 'state', includeBoard: true });
  assert.ok(lazyState.details);
  assert.equal(lazyState.details.maxLevel, 15);

  const run100 = await controller.newRun({ maxLevel: 100, includeBoard: true });
  assert.equal(run100.details.maxLevel, 100);
  assert.match(run100.content[0].text, /LV 1\/100/);

  const run15 = await controller.newRun({ maxLevel: 15, includeBoard: true });
  assert.equal(run15.details.maxLevel, 15);
  assert.match(run15.content[0].text, /LV 1\/15/);
});
