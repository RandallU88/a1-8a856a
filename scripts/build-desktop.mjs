// Build the desktop edition separately; the original web and mobile game stay unchanged.
import * as esbuild from 'esbuild';
import { cpSync, copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist-desktop');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

await esbuild.build({
  entryPoints: [join(root, 'src/desktop/main.js')],
  bundle: true,
  format: 'iife',
  minify: true,
  target: ['safari16', 'chrome100', 'firefox100'],
  legalComments: 'none',
  outfile: join(dist, 'game.js'),
  logLevel: 'warning',
});
for (const file of ['index.html', 'style.css']) copyFileSync(join(root, 'desktop', file), join(dist, file));
copyFileSync(join(root, 'robots.txt'), join(dist, 'robots.txt'));
cpSync(join(root, 'character'), join(dist, 'character'), { recursive: true });

// A single offline HTML file can be opened directly on any computer.
const embedded = {};
for (const name of ['survivor', 'zombie']) {
  embedded[name] = readFileSync(join(root, 'character', name + '.glb')).toString('base64');
}
const css = readFileSync(join(dist, 'style.css'), 'utf8');
const js = readFileSync(join(dist, 'game.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
let html = readFileSync(join(dist, 'index.html'), 'utf8');
html = html.replace('<link rel="stylesheet" href="style.css">', () => `<style>${css}</style>`);
html = html.replace('<script src="game.js"></script>', () => `<script>window.A1_EMBEDDED=${JSON.stringify(embedded)};</script>\n<script>${js}</script>`);
writeFileSync(join(dist, 'Area1-Desktop.html'), html);
console.log('Built dist-desktop/ and dist-desktop/Area1-Desktop.html');
