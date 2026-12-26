// Bundle src/ into dist/ for local play. Root GitHub Pages files are left unchanged.
import * as esbuild from 'esbuild';
import { cpSync, copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

await esbuild.build({
  entryPoints: [join(root, 'src/main.js')],
  bundle: true,
  format: 'iife',
  minify: true,
  target: 'safari15',
  legalComments: 'none',
  outfile: join(dist, 'game.js'),
  logLevel: 'warning',
});

for (const file of ['index.html', 'robots.txt', '.nojekyll']) {
  copyFileSync(join(root, file), join(dist, file));
}
cpSync(join(root, 'character'), join(dist, 'character'), { recursive: true });

console.log('Built dist/game.js from src/main.js');
