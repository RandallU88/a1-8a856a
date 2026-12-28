'use strict';

const fs = require('node:fs');
const path = require('node:path');

const SCHEME = 'area1';
const HOST = 'game';
const ORIGIN = `${SCHEME}://${HOST}`;
const START_URL = `${ORIGIN}/index.html`;

const CSP = [
  "default-src 'none'",
  `script-src ${ORIGIN} 'wasm-unsafe-eval'`,
  `style-src ${ORIGIN} 'unsafe-inline'`,
  `img-src ${ORIGIN} data: blob:`,
  `media-src ${ORIGIN} data: blob:`,
  `font-src ${ORIGIN} data:`,
  `connect-src ${ORIGIN} data: blob:`,
  `worker-src ${ORIGIN} blob:`,
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ktx2': 'image/ktx2',
  '.basis': 'application/octet-stream',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.m4a': 'audio/mp4',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

function isLocal(value) {
  try {
    const url = new URL(value);
    return url.protocol === `${SCHEME}:` && url.hostname === HOST &&
      !url.port && !url.username && !url.password;
  } catch {
    return false;
  }
}

function isGamePage(value) {
  if (!isLocal(value)) return false;
  const url = new URL(value);
  return url.pathname === '/' || url.pathname === '/index.html';
}

function failure(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function inside(root, filename) {
  const relative = path.relative(root, filename);
  return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

function parseRequest(value) {
  if (!isLocal(value)) throw failure(403, 'Forbidden');
  // Inspect the original path because URL parsing normalizes dot segments.
  const match = /^area1:\/\/game(\/[^?#]*)?(?:[?#].*)?$/i.exec(value);
  if (!match) throw failure(403, 'Forbidden');
  const raw = match[1] || '/';
  if (raw === '/') return ['index.html'];
  const parts = raw.slice(1).split('/');
  return parts.map((part) => {
    let decoded;
    try {
      decoded = decodeURIComponent(part);
    } catch {
      throw failure(400, 'Bad request');
    }
    if (!decoded || decoded === '.' || decoded === '..' ||
        /[\/\\:\x00-\x1f\x7f]/.test(decoded)) {
      throw failure(403, 'Forbidden');
    }
    return decoded;
  });
}

function headers(extra = {}) {
  return {
    'Content-Security-Policy': CSP,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': 'no-cache',
    ...extra,
  };
}

function createHandler(directory) {
  const root = fs.realpathSync(directory);
  return async function handle(request) {
    let handle;
    try {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method not allowed', { status: 405, headers: headers({ Allow: 'GET, HEAD' }) });
      }
      const parts = parseRequest(request.url);
      let filename = root;
      for (let i = 0; i < parts.length; i++) {
        filename = path.join(filename, parts[i]);
        if (!inside(root, filename)) throw failure(403, 'Forbidden');
        const stat = await fs.promises.lstat(filename);
        if (stat.isSymbolicLink()) throw failure(403, 'Forbidden');
        if (i < parts.length - 1 && !stat.isDirectory()) throw failure(404, 'Not found');
      }
      const real = await fs.promises.realpath(filename);
      if (!inside(root, real)) throw failure(403, 'Forbidden');
      const flags = fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW || 0);
      handle = await fs.promises.open(filename, flags);
      const stat = await handle.stat();
      if (!stat.isFile()) throw failure(404, 'Not found');
      const responseHeaders = headers({
        'Content-Type': MIME[path.extname(filename).toLowerCase()] || 'application/octet-stream',
        'Content-Length': String(stat.size),
      });
      if (request.method === 'HEAD') return new Response(null, { status: 200, headers: responseHeaders });
      const data = await handle.readFile();
      return new Response(data, { status: 200, headers: responseHeaders });
    } catch (error) {
      const status = error.status || (['ENOENT', 'ENOTDIR'].includes(error.code) ? 404 : error.code === 'ELOOP' ? 403 : 500);
      const message = status === 404 ? 'Not found' : status === 403 ? 'Forbidden' : status === 400 ? 'Bad request' : 'Unable to read file';
      return new Response(request.method === 'HEAD' ? null : message, { status, headers: headers() });
    } finally {
      if (handle) await handle.close().catch(() => {});
    }
  };
}

module.exports = { SCHEME, ORIGIN, START_URL, CSP, isLocal, isGamePage, createHandler };
