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

## Desktop edition

The desktop edition is a separate version for Mac, Windows, and Linux. It adds enhanced lighting and materials, a story chapter with checkpoints, a survival mode, additional weapons and infected enemies, sound, and a map. Its source is in `src/desktop/` and `desktop/`.

```bash
npm run build:desktop
npm run start:desktop
```

Open http://localhost:8732/. The build also creates `dist-desktop/Area1-Desktop.html`, a single offline file that opens directly in a desktop browser.

To create downloadable desktop applications:

```bash
npm run package:desktop
```

Applications are written to `release/`. See [desktop packaging](desktop/PACKAGING.md) for platform-specific builds and launch instructions. The original web and mobile game remains the default `npm run build`.
