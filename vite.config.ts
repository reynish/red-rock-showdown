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

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), {
    name: 'game-version',
    transformIndexHtml() {
      const content = gameVersion();
      console.log('Red Rock Redemption v' + content);
      return [{ tag: 'meta', attrs: { name: 'game-version', content } }];
    },
  }],
});
