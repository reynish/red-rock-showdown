import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { version } from './package.json';

function gameVersion(): string {
  if (process.env.RELEASE_BUILD !== 'true') return version + '-dev';
  const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' }).trim();
  if (git('rev-parse', '--is-shallow-repository') !== 'false') {
    throw new Error('Release builds require full Git history');
  }
  const [major, minor] = version.split('.');
  return [major, minor, git('rev-list', '--count', 'HEAD')].join('.');
}

const release = gameVersion();

export default defineConfig({
  define: { __GAME_VERSION__: JSON.stringify(release) },
  base: './',
  plugins: [tailwindcss(), {
    name: 'offline-game',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) throw new Error('Offline build requires an output directory');
      const files = readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile())
        .map(entry => relative(dir, join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
        .filter(path => path !== 'sw.js')
        .sort()
        .map(path => [path, 'sha256-' + createHash('sha256').update(readFileSync(join(dir, path))).digest('base64')]);
      const worker = readFileSync('build/sw.js', 'utf8');
      const revision = createHash('sha256').update(JSON.stringify(files)).update(worker).digest('hex');
      writeFileSync(join(dir, 'sw.js'), `const revision = '${revision}';\nconst files = ${JSON.stringify(files)};\n` + worker);
    },
  }, {
    name: 'game-version',
    transformIndexHtml() {
      const content = release;
      console.log('Red Rock Redemption v' + content);
      return [{ tag: 'meta', attrs: { name: 'game-version', content } }];
    },
  }],
});
