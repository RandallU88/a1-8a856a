# Area 1: Beyond the Walls

Draft concept. Not a final game.

GitHub Pages currently serves the files at the repo root: `index.html`, `game.js`, `character/*.glb`, `robots.txt`, and `.nojekyll`. Those files stay in place. Search indexing is blocked (`noindex` and `robots.txt` `Disallow: /`).

Unbundled source lives in `src/`:

- `src/main.js` — game loop, world, combat, keyboard, mouse, and gamepad
- `src/touch.js` — touch controls and Safari zoom blocking
- `src/scene_data.js` — street height grid, houses, trees, and roads

Story notes: `docs/area1_story_bible.md`.

## Build

Requires Node 18 or newer.

```bash
npm install
npm run build
npm start
```

`npm run build` writes a local bundle to `dist/game.js` and copies the playable site next to it. Open http://localhost:8731/. The committed root `game.js` is the Pages bundle and is not overwritten by the build.

Controls: keyboard and mouse, touch on iPad and iPhone (landscape on phones), and an 8BitDo or other standard gamepad.
