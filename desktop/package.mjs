#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import { addDirectory, content, makeEntry, readZip, writeTarGz, writeZip } from './archive.mjs';

const desktop = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(desktop);
const ELECTRON_VERSION = '45.8.2';
const APP_NAME = 'Area 1';
const EXECUTABLE = 'Area1';
const BUNDLE_ID = 'com.area1.beyondthewalls';

// Official checksums from the pinned Electron release's SHASUMS256.txt.
const targets = {
  'mac-arm64': { electron: 'darwin-arm64', sha256: '4b70082b29acbb746d1a0d4f20290ca7f988f2c07a29a2082b2b3b88bac79b1e' },
  'mac-x64': { electron: 'darwin-x64', sha256: '5f24b6b10fdc4c40ca1ff4927cc4f7f29a3743f63230a4970d10c282f5b8ab2f' },
  'win-x64': { electron: 'win32-x64', sha256: '995589212d0daceb6e37e828dcc565765c343aba9bf2b7acbc4f912c8b1be3b3' },
  'linux-x64': { electron: 'linux-x64', sha256: 'fac4e412c83c71d4fe78c098aba46486db84e76e7511bce28dfe914ee2c737a3' },
  'win-arm64': { electron: 'win32-arm64', sha256: '5d12016a128e277d8f765daccd6102ceae349f526b6f77879fb7b75fe8a55e94', optional: true },
  'linux-arm64': { electron: 'linux-arm64', sha256: '95495383472fad0dd0ad369db46ec53b59ec74b47ce44efc3f67011b8b31eecc', optional: true },
};

const help = `Usage: node desktop/package.mjs [options]

Packages dist-desktop/ into offline Electron applications in release/.

  --targets <list>  Comma-separated targets: ${Object.keys(targets).join(', ')}
                    Aliases: all, mac, win, linux
                    Default: mac-arm64,mac-x64,win-x64,linux-x64
  --input <dir>     Game build directory (default: dist-desktop)
  --output <dir>    Output directory (default: release)
  --offline         Use only previously cached Electron downloads
  --help            Show this help

Set AREA1_ELECTRON_CACHE to choose a download cache outside the repository.`;

function parseArgs(args) {
  const options = {
    targets: Object.keys(targets).filter((name) => !targets[name].optional),
    input: path.join(root, 'dist-desktop'),
    output: path.join(root, 'release'),
    offline: false,
  };
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--help' || arg === '-h') return { help: true };
    if (arg === '--offline') {
      options.offline = true;
      continue;
    }
    const eq = arg.indexOf('=');
    const key = eq < 0 ? arg : arg.slice(0, eq);
    if (!['--targets', '--input', '--output'].includes(key)) throw new Error(`Unknown option: ${arg}\n\n${help}`);
    const value = eq < 0 ? args[++i] : arg.slice(eq + 1);
    if (!value || value.startsWith('--')) throw new Error(`Missing value for ${key}`);
    if (key === '--targets') {
      const selected = [];
      for (const item of value.split(',').map((s) => s.trim())) {
        if (item === 'all') selected.push(...Object.keys(targets).filter((name) => !targets[name].optional));
        else if (item === 'mac') selected.push('mac-arm64', 'mac-x64');
        else if (item === 'win' || item === 'linux') selected.push(`${item}-x64`);
        else if (Object.hasOwn(targets, item)) selected.push(item);
        else throw new Error(`Unknown target: ${item}`);
      }
      options.targets = [...new Set(selected)];
    } else {
      options[key.slice(2)] = path.resolve(process.cwd(), value);
    }
  }
  return options;
}

function inside(parent, child) {
  const relative = path.relative(parent, child);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}

function canonical(filename) {
  let current = path.resolve(filename);
  const rest = [];
  while (!fs.existsSync(current)) {
    const parent = path.dirname(current);
    if (parent === current) break;
    rest.unshift(path.basename(current));
    current = parent;
  }
  return path.join(fs.realpathSync(current), ...rest);
}

function cacheDirectory() {
  let base;
  if (process.env.AREA1_ELECTRON_CACHE) {
    base = path.resolve(process.env.AREA1_ELECTRON_CACHE);
  } else if (process.platform === 'darwin') {
    base = path.join(os.homedir(), 'Library', 'Caches', 'area1-desktop');
  } else if (process.platform === 'win32') {
    base = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'area1-desktop');
  } else {
    base = path.join(process.env.XDG_CACHE_HOME || path.join(os.homedir(), '.cache'), 'area1-desktop');
  }
  const directory = path.join(base, ELECTRON_VERSION);
  if (inside(fs.realpathSync(root), canonical(directory))) {
    throw new Error('The Electron download cache must be outside the repository.');
  }
  return directory;
}

async function sha256(filename) {
  const hash = createHash('sha256');
  for await (const chunk of fs.createReadStream(filename)) hash.update(chunk);
  return hash.digest('hex');
}

async function getElectron(target, cache, offline) {
  const filename = `electron-v${ELECTRON_VERSION}-${target.electron}.zip`;
  const cached = path.join(cache, filename);
  if (fs.existsSync(cached)) {
    if (await sha256(cached) === target.sha256) {
      console.log(`Using cached ${filename}`);
      return cached;
    }
    console.warn(`Cached ${filename} failed checksum verification.`);
  }
  if (offline) throw new Error(`No verified cached download for ${filename} in ${cache}`);
  fs.mkdirSync(cache, { recursive: true });
  const url = `https://github.com/electron/electron/releases/download/v${ELECTRON_VERSION}/${filename}`;
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const temp = `${cached}.${randomUUID()}.tmp`;
    try {
      console.log(`Downloading ${url}`);
      const response = await fetch(url, { signal: AbortSignal.timeout(10 * 60 * 1000) });
      if (!response.ok || !response.body) throw new Error(`Download failed: HTTP ${response.status} for ${url}`);
      const hash = createHash('sha256');
      const hashing = new Transform({
        transform(chunk, encoding, callback) {
          hash.update(chunk);
          callback(null, chunk);
        },
      });
      await pipeline(Readable.fromWeb(response.body), hashing, fs.createWriteStream(temp, { flags: 'wx' }));
      const actual = hash.digest('hex');
      if (actual !== target.sha256) throw new Error(`SHA-256 mismatch for ${filename}: expected ${target.sha256}, received ${actual}`);
      fs.renameSync(temp, cached);
      return cached;
    } catch (error) {
      lastError = error;
      fs.rmSync(temp, { force: true });
      if (attempt < 3) {
        console.warn(`${error.message}; retrying (${attempt}/3)`);
        await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
      }
    } finally {
      fs.rmSync(temp, { force: true });
    }
  }
  throw lastError;
}

function xml(value) {
  return String(value).replace(/[<>&"']/g, (c) => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
  })[c]);
}

function updatePlist(source, version) {
  let plist = source;
  const values = {
    CFBundleDisplayName: APP_NAME,
    CFBundleName: APP_NAME,
    CFBundleIdentifier: BUNDLE_ID,
    CFBundleShortVersionString: version,
    CFBundleVersion: version,
    LSApplicationCategoryType: 'public.app-category.games',
  };
  for (const [key, value] of Object.entries(values)) {
    const pattern = new RegExp(`(<key>${key}</key>\\s*)<string>[^<]*</string>`);
    const replacement = `<string>${xml(value)}</string>`;
    if (pattern.test(plist)) {
      plist = plist.replace(pattern, (_, prefix) => prefix + replacement);
    } else {
      plist = plist.replace(/<\/dict>\s*<\/plist>\s*$/, `\t<key>${key}</key>\n\t${replacement}\n</dict>\n</plist>\n`);
    }
  }
  plist = plist.replace(/\s*<key>ElectronAsarIntegrity<\/key>\s*<dict>[\s\S]*?<\/dict>\s*<\/dict>/, '');
  plist = plist.replace(/\s*<key>NSAppTransportSecurity<\/key>\s*<dict>[\s\S]*?<\/dict>/, '');
  return plist;
}

function requireEntry(entries, name) {
  if (!entries.has(name)) throw new Error(`Electron distribution is missing ${name}`);
  return entries.get(name);
}

async function build(targetName, options, cache, version) {
  const target = targets[targetName];
  const archive = await getElectron(target, cache, options.offline);
  const original = readZip(archive);
  const mac = targetName.startsWith('mac-');
  const windows = targetName.startsWith('win-');
  const base = `Area1-${version}-${targetName}`;
  const entries = new Map();

  for (const entry of original.values()) {
    let name;
    if (mac) {
      if (entry.name.startsWith('Electron.app/')) {
        name = `${APP_NAME}.app/${entry.name.slice('Electron.app/'.length)}`;
      } else {
        name = entry.name;
      }
    } else {
      name = `${base}/${entry.name}`;
      if (entry.name === (windows ? 'electron.exe' : 'electron')) {
        name = `${base}/${EXECUTABLE}${windows ? '.exe' : ''}`;
      }
    }
    entries.set(name, { ...entry, name });
  }

  const resources = mac ? `${APP_NAME}.app/Contents/Resources` : `${base}/resources`;
  entries.delete(`${resources}/default_app.asar`);
  const appDir = `${resources}/app`;

  if (mac) {
    requireEntry(entries, `${APP_NAME}.app/Contents/MacOS/Electron`);
    const plistPath = `${APP_NAME}.app/Contents/Info.plist`;
    const plist = requireEntry(entries, plistPath);
    entries.set(plistPath, makeEntry(plistPath, updatePlist(content(plist).toString('utf8'), version)));
    for (const entry of [...entries.values()]) {
      const match = entry.name.match(/\/Frameworks\/(Electron Helper(?: \([^)]+\))?)\.app\/Contents\/Info\.plist$/);
      if (!match) continue;
      const suffix = match[1].slice('Electron Helper'.length).toLowerCase().replace(/[^a-z]/g, '');
      const identifier = `${BUNDLE_ID}.helper${suffix ? `.${suffix}` : ''}`;
      const text = content(entry).toString('utf8')
        .replace(/(<key>CFBundleIdentifier<\/key>\s*)<string>[^<]*<\/string>/, `$1<string>${identifier}</string>`)
        .replace(/(<key>CFBundleName<\/key>\s*)<string>[^<]*<\/string>/, `$1<string>${APP_NAME} Helper${match[1].slice('Electron Helper'.length)}</string>`);
      entries.set(entry.name, makeEntry(entry.name, text));
    }
  } else {
    requireEntry(entries, `${base}/${EXECUTABLE}${windows ? '.exe' : ''}`);
  }

  addDirectory(entries, path.join(desktop, 'app'), appDir);
  addDirectory(entries, options.input, `${appDir}/game`);
  entries.delete(`${appDir}/game/Area1-Desktop.html`);
  const manifest = {
    name: 'area1-beyond-the-walls',
    productName: APP_NAME,
    version,
    description: 'Area 1: Beyond the Walls',
    main: 'main.cjs',
  };
  entries.set(`${appDir}/package.json`, makeEntry(`${appDir}/package.json`, JSON.stringify(manifest, null, 2) + '\n'));

  const extension = mac || windows ? '.zip' : '.tar.gz';
  const output = path.join(options.output, base + extension);
  const temp = path.join(options.output, `.${base}.${randomUUID()}.tmp`);
  try {
    console.log(`Packaging ${targetName}...`);
    if (extension === '.zip') await writeZip(temp, entries);
    else await writeTarGz(temp, entries);
    fs.renameSync(temp, output);
  } finally {
    fs.rmSync(temp, { force: true });
  }
  const digest = await sha256(output);
  const checksum = `${digest}  ${path.basename(output)}\n`;
  const checksumTemp = `${output}.sha256.${randomUUID()}.tmp`;
  try {
    fs.writeFileSync(checksumTemp, checksum);
    fs.renameSync(checksumTemp, `${output}.sha256`);
  } finally {
    fs.rmSync(checksumTemp, { force: true });
  }
  console.log(`Created ${output} (${(fs.statSync(output).size / 1024 / 1024).toFixed(1)} MiB)`);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log(help);
    return;
  }
  const required = ['index.html', 'game.js', 'character/survivor.glb', 'character/zombie.glb', 'robots.txt'];
  const missing = required.filter((name) => {
    try {
      return !fs.lstatSync(path.join(options.input, name)).isFile();
    } catch {
      return true;
    }
  });
  if (missing.length) {
    throw new Error(`Missing game files in ${options.input}: ${missing.join(', ')}. Build the desktop game first.`);
  }
  const input = canonical(options.input);
  const output = canonical(options.output);
  if (inside(input, output) || inside(output, input) || inside(output, canonical(root)) || inside(output, canonical(desktop))) {
    throw new Error('The output directory must be separate from the game input and cannot contain the repository.');
  }
  const cache = cacheDirectory();
  if (inside(output, canonical(cache)) || inside(input, canonical(cache))) {
    throw new Error('The Electron cache must be separate from the input and output directories.');
  }
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const version = pkg.version || '0.1.0';
  if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) throw new Error(`Invalid application version: ${version}`);
  fs.mkdirSync(options.output, { recursive: true });
  for (const target of options.targets) await build(target, options, cache, version);
}

main().catch((error) => {
  console.error(`Packaging failed: ${error.message}`);
  process.exitCode = 1;
});
