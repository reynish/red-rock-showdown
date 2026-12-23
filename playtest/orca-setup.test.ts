import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';

const allowedConfig = [
  'scripts:',
  '  setup: |',
  '    npm ci',
  'setupAgentStartupPolicy: wait-for-setup',
];

function assertSafeSetup(config: string): void {
  // Preserve exact indentation and command text on every significant line.
  const significantLines = config.split(/\r?\n/).filter(line => !/^\s*(?:#.*)?$/.test(line));
  assert.deepEqual(significantLines, allowedConfig);
}

test('tracked Orca setup only installs locked dependencies and waits for setup', () => {
  assertSafeSetup(readFileSync(new URL('../orca.yaml', import.meta.url), 'utf8'));
  assertSafeSetup('# project config\r\n\r\n' + allowedConfig.join('\r\n') + '\r\n');
});

test('Orca setup allowlist rejects copy paths and all additional configuration', async t => {
  const fixture = mkdtempSync(join(tmpdir(), 'orca-setup-test-'));
  try {
    const root = join(fixture, 'root');
    const worktree = join(fixture, 'worktree');
    mkdirSync(worktree);

    const paths = [
      '.env',
      'nested/.env',
      'directory with spaces/.env',
      'playtest/.env',
      '.env.local',
      '.env.example',
      'existing/.env',
      'linked/.env',
    ];
    for (const relativePath of paths) {
      const source = join(root, relativePath);
      const destination = join(worktree, relativePath);
      mkdirSync(dirname(source), { recursive: true });
      mkdirSync(dirname(destination), { recursive: true });
      if (relativePath === 'linked/.env') {
        symlinkSync(join(root, '.env'), source);
      } else {
        writeFileSync(source, 'DUMMY=source\n');
      }
      if (relativePath === 'existing/.env') {
        writeFileSync(destination, 'DUMMY=destination\n');
      }

      await t.test(`rejects copying ${relativePath}`, () => {
        const copyCommand = `    cp -n "${source}" "${destination}"`;
        const mutated = [...allowedConfig.slice(0, 3), copyCommand, allowedConfig[3]].join('\n');
        assert.throws(() => assertSafeSetup(mutated), assert.AssertionError);
      });
    }

    const [scripts, setup, install, startupPolicy] = allowedConfig;
    const mutations = {
      'extra top-level key': [...allowedConfig, 'extra: true'],
      'extra script': [scripts, setup, install, '  cleanup: echo done', startupPolicy],
      'duplicate scripts block': [scripts, setup, install, ...allowedConfig],
      'duplicate setup': [scripts, setup, install, setup, install, startupPolicy],
      'duplicate startup policy': [...allowedConfig, startupPolicy],
      'startup before setup completes': [scripts, setup, install, 'setupAgentStartupPolicy: immediate'],
      'substitution': [scripts, setup, '    npm ci $(find . -name .env)', startupPolicy],
      'appended command': [scripts, setup, '    npm ci && cp -n .env ../worktree/.env', startupPolicy],
      'recursive copy': [
        scripts,
        setup,
        install,
        '    cd "$ORCA_ROOT_PATH"',
        '    find . -type f \\( -name .env -o -name ".env.*" \\) -print0 |',
        '      while IFS= read -r -d \'\' env_file; do',
        '        cp -n "$env_file" "$ORCA_WORKTREE_PATH/$env_file"',
        '      done',
        startupPolicy,
      ],
    };
    for (const [name, lines] of Object.entries(mutations)) {
      await t.test(`rejects ${name}`, () => {
        assert.throws(() => assertSafeSetup(lines.join('\n')), assert.AssertionError);
      });
    }

    assertSafeSetup(allowedConfig.join('\n'));
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});
