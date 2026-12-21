import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { build } from 'vite';

test('production worker installs the complete Pages build with matching integrity', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'red-rock-offline-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  await build({ build: { outDir: dir, emptyOutDir: true }, logLevel: 'error' });

  const scope = 'https://reynish.github.io/red-rock-showdown/';
  const read = (path: string) => readFileSync(join(dir, path));
  const html = read('index.html').toString();
  assert.match(html, /rel="manifest" href="\.\/manifest\.webmanifest"/);
  const manifest = JSON.parse(read('manifest.webmanifest').toString());
  for (const key of ['id', 'start_url', 'scope']) assert.equal(new URL(manifest[key], scope).href, scope);
  assert.equal(manifest.display, 'standalone');
  for (const size of [192, 512]) {
    const icon = manifest.icons.find((item: { sizes: string }) => item.sizes === size + 'x' + size);
    const png = read(icon.src);
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
  }

  // Capture the real install requests without a browser or a live Pages deployment.
  let install!: (event: { waitUntil: (promise: Promise<void>) => void }) => void;
  let activate!: typeof install;
  let requests!: Request[];
  let active = '';
  const removed: string[] = [];
  const navigated: string[] = [];
  let ready = false;
  const old = 'red-rock-showdown:' + scope + ':' + 'a'.repeat(64);
  const newer = 'red-rock-showdown:' + scope + ':' + 'b'.repeat(64);
  runInNewContext(read('sw.js').toString(), {
    URL, Request,
    self: {
      registration: { scope },
      skipWaiting() { assert.ok(ready); },
      clients: {
        matchAll: async () => [scope, scope + 'index.html?test', scope + 'elsewhere'].map(url => ({
          url, async navigate(target: string) { navigated.push(target); },
        })),
      },
      addEventListener(type: string, handler: typeof install) {
        if (type === 'install') install = handler;
        if (type === 'activate') activate = handler;
      },
    },
    caches: {
      open: async (key: string) => {
        active = key;
        return { async addAll(files: Request[]) { requests = files; ready = true; } };
      },
      keys: async () => ['unrelated', old, old + ':other', active, newer],
      delete: async (key: string) => { removed.push(key); },
    },
  });
  await new Promise<void>(resolve => install({ waitUntil: resolve }));
  const activation: Promise<void>[] = [];
  activate({ waitUntil: promise => activation.push(promise) });
  await Promise.all(activation);
  assert.deepEqual(removed, [old]);
  assert.deepEqual(navigated, [scope, scope + 'index.html?test']);
  const expected = new Map<string, string>();
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || entry.name === 'sw.js') continue;
    const file = join(entry.parentPath, entry.name);
    const path = file.slice(dir.length + 1).replaceAll('\\', '/');
    expected.set(scope + path, 'sha256-' + createHash('sha256').update(read(path)).digest('base64'));
  }
  assert.deepEqual(new Map(requests.map(r => [r.url, r.integrity])), expected);
  assert.ok(expected.has(scope + 'art/boss.webp'));
  for (const id of ['snap_shot_t1', 'deadeye_t1', 'high_noon_t1', 'dynamite_t1', 'skull_explosion_t1', 'chain_reaction_t1', 'heal_t1', 'regeneration_t1', 'shield_t1', 'guard_t1', 'bleed_t1', 'strength_t1', 'double_attack_t1', 'weak_t1']) {
    assert.ok(expected.has(scope + `art/powers/${id}.webp`), `precaches ${id}.webp`);
  }
  for (const id of ['snap_shot', 'sawed_off', 'buckshot', 'gatling_volley', 'tonic_shield', 'firecracker']) {
    assert.ok(!expected.has(scope + `art/powers/${id}.webp`), `does not precache removed ${id}.webp`);
  }
  assert.ok([...expected.keys()].some(url => url.endsWith('.js')));
  assert.ok([...expected.keys()].some(url => url.endsWith('.css')));
});
