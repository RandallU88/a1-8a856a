# Desktop packaging

`desktop/package.mjs` packages the game in `dist-desktop/` into portable, offline Electron applications. The packaged game runs in its own window and does not need a web server or an internet connection.

## Requirements

- Node.js 18 or newer.
- A desktop game build in `dist-desktop/` containing `index.html`, `game.js`, `character/survivor.glb`, `character/zombie.glb`, and `robots.txt`. Any additional files in that directory are also included.
- Internet access for the first download of each Electron binary.

The script uses only Node.js built-in modules and can build all target platforms from Linux, macOS, or Windows. It does not add Electron to the root dependencies.

The runtime is pinned to **Electron 45.8.2**, the latest stable release when this packaging was created. Official binaries for macOS (Apple Silicon and Intel), Windows x64, and Linux x64 were confirmed available for this version. Downloads come from the [official Electron release](https://github.com/electron/electron/releases/tag/v45.8.2), and the script verifies each download against a SHA-256 checksum stored in `desktop/package.mjs`.

## Build

After building the desktop game into `dist-desktop/`, run from the repository root:

```bash
node desktop/package.mjs
```

By default, this creates four archives:

| Target | Output |
| --- | --- |
| macOS, Apple Silicon | `release/Area1-<version>-mac-arm64.zip` |
| macOS, Intel | `release/Area1-<version>-mac-x64.zip` |
| Windows, x64 | `release/Area1-<version>-win-x64.zip` |
| Linux, x64 | `release/Area1-<version>-linux-x64.tar.gz` |

The version comes from the root `package.json`. Each archive has a corresponding `.sha256` file. Rebuilding a target replaces that target's previous archive.

Select specific targets to reduce download and build time:

```bash
node desktop/package.mjs --targets linux-x64
node desktop/package.mjs --targets mac-arm64,mac-x64
node desktop/package.mjs --targets win-x64
```

The aliases `mac`, `win`, `linux`, and `all` are also supported. Optional ARM builds are available as `win-arm64` and `linux-arm64`.

Other options:

```bash
node desktop/package.mjs --input /path/to/game --output /path/to/output
node desktop/package.mjs --offline
node desktop/package.mjs --help
```

Relative paths passed to `--input` and `--output` are resolved from the current working directory. The default directories are always relative to the repository root. `--offline` fails if a required Electron download is missing or corrupted.

### Download cache

Electron downloads are cached outside the repository:

- Linux: `${XDG_CACHE_HOME:-$HOME/.cache}/area1-desktop/<electron-version>/`
- macOS: `~/Library/Caches/area1-desktop/<electron-version>/`
- Windows: `%LOCALAPPDATA%\area1-desktop\<electron-version>\`

Set `AREA1_ELECTRON_CACHE` to use a different cache directory outside the repository. The script appends the Electron version to that directory.

Archives use fixed timestamps and sorted file entries, so repeated builds with the same inputs and Node.js/zlib version produce identical output. Do not commit `release/`; add it to `.gitignore` when integrating the desktop edition.

## Run

Verify an archive before extracting it if desired. On Linux or macOS:

```bash
cd release
sha256sum -c Area1-0.1.0-linux-x64.tar.gz.sha256   # Linux
shasum -a 256 -c Area1-0.1.0-mac-arm64.zip.sha256  # macOS
```

On Windows PowerShell, compare the result with the value in the `.sha256` file:

```powershell
Get-FileHash .\Area1-0.1.0-win-x64.zip -Algorithm SHA256
```

### macOS

Use `mac-arm64` for Apple Silicon and `mac-x64` for Intel. Electron 45 requires macOS 13 or newer.

Extract the ZIP with Finder, or use Terminal to preserve symbolic links and executable permissions:

```bash
ditto -x -k Area1-0.1.0-mac-arm64.zip .
```

Drag **Area 1.app** into Applications and open it.

These packages are not signed with an Apple Developer ID and are not notarized. If macOS blocks the app:

1. Try to open **Area 1.app**, then dismiss the warning.
2. Open **System Settings → Privacy & Security**.
3. Scroll to the security section and choose **Open Anyway** for Area 1, then confirm. On older macOS versions, you can also Control-click the app in Finder and choose **Open**.

Only do this for a copy you trust. If macOS reports that the app is damaged or cannot be verified, you can create a local ad-hoc signature on the Mac. This requires Apple's Command Line Tools:

```bash
codesign --force --deep --sign - "/Applications/Area 1.app"
codesign --verify --deep --strict "/Applications/Area 1.app"
```

As a last resort, for a trusted copy, remove the download quarantine attribute:

```bash
xattr -dr com.apple.quarantine "/Applications/Area 1.app"
```

The outer bundle and its displayed metadata are named Area 1. The internal executable and helper bundles retain their original Electron filenames so that Electron can locate its helper processes. The main executable is therefore `Area 1.app/Contents/MacOS/Electron`.

For public distribution, sign and notarize the app with an Apple Developer ID on a Mac.

### Windows

Extract the entire Windows ZIP and run `Area1.exe`. Keep the executable together with the other extracted files. Windows SmartScreen may warn about the unsigned executable; for a trusted copy, choose **More info → Run anyway**.

### Linux

```bash
tar -xzf release/Area1-0.1.0-linux-x64.tar.gz
./Area1-0.1.0-linux-x64/Area1
```

If the system prevents Chromium's sandbox from starting, enable unprivileged user namespaces or configure the bundled sandbox helper:

```bash
sudo chown root:root ./Area1-0.1.0-linux-x64/chrome-sandbox
sudo chmod 4755 ./Area1-0.1.0-linux-x64/chrome-sandbox
```

On a machine without a usable GPU, WebGL may be unavailable. To allow software rendering for troubleshooting, launch with `--enable-unsafe-swiftshader`. Software rendering is considerably slower.

## Controls and pausing

- **F11** or **Control + Command + F** toggles fullscreen.
- macOS provides the standard application, Game, Edit, View, and Window menus. On Windows and Linux, press Alt to show the menu bar.
- The game pauses when the window loses focus, is minimized or hidden, or when the system suspends or locks. The pointer lock is released. Returning to the window does not resume the game automatically.
- Use **Game → Pause** to pause manually.

The desktop runtime notifies the game by dispatching an `area1:pause` event on `window`, dispatching a `blur` event to clear held input, and calling `window.__A1.pause()` if that function exists.

## Security and game integration

The game is served from the privileged, secure URL `area1://game/index.html`. Use relative URLs for assets, such as `fetch('character/survivor.glb')`, and allow this custom protocol in any code that checks `location.protocol`.

The protocol handler serves only regular files inside the packaged game directory. It accepts GET and HEAD requests and rejects path traversal, other hosts, and symbolic links.

The renderer uses context isolation and sandboxing, with Node.js integration disabled. New windows, webviews, and navigation away from the game are blocked. External network requests are blocked, and a Content Security Policy restricts the game to bundled resources and local `data:` and `blob:` resources. Bundle any scripts, styles, fonts, and other assets with the game. Inline scripts are blocked by the policy; inline styles are allowed. The only permissions granted to the game are pointer lock and fullscreen.

The runtime files are in `desktop/app/`. The packaging script copies that directory into every application and places the game in its `game/` subdirectory.
