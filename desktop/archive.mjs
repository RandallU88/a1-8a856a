import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}

export function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export const isSymlink = (entry) => (entry.mode & 0o170000) === 0o120000;
export const isDirectory = (entry) => (entry.mode & 0o170000) === 0o040000;

export function validateName(name) {
  const clean = name.endsWith('/') ? name.slice(0, -1) : name;
  if (!clean || clean.startsWith('/') || clean.includes('\\') || /[\x00-\x1f]/.test(clean) ||
      clean.split('/').some((part) => !part || part === '.' || part === '..') ||
      /^[A-Za-z]:/.test(clean)) {
    throw new Error(`Unsafe archive path: ${name}`);
  }
  return clean;
}

export function content(entry) {
  if (entry.data) return entry.data;
  let data;
  if (entry.method === 0) data = entry.compressed;
  else if (entry.method === 8) data = zlib.inflateRawSync(entry.compressed);
  else throw new Error(`Unsupported ZIP compression for ${entry.name}`);
  if (data.length !== entry.size || crc32(data) !== entry.crc) {
    throw new Error(`Corrupt ZIP entry: ${entry.name}`);
  }
  return data;
}

export function makeEntry(name, data, mode = 0o100644) {
  return { name, data: Buffer.from(data), mode };
}

export function readZip(filename) {
  const buf = fs.readFileSync(filename);
  let end = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65535); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50 && i + 22 + buf.readUInt16LE(i + 20) === buf.length) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error(`Invalid ZIP archive: ${filename}`);
  const count = buf.readUInt16LE(end + 10);
  const offset = buf.readUInt32LE(end + 16);
  if (buf.readUInt16LE(end + 4) || buf.readUInt16LE(end + 6) || count === 0xffff || offset === 0xffffffff) {
    throw new Error('Unsupported multi-disk or ZIP64 archive');
  }
  const entries = new Map();
  let p = offset;
  for (let i = 0; i < count; i++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('Invalid ZIP central directory');
    const flags = buf.readUInt16LE(p + 8);
    const method = buf.readUInt16LE(p + 10);
    const crc = buf.readUInt32LE(p + 16);
    const compressedSize = buf.readUInt32LE(p + 20);
    const size = buf.readUInt32LE(p + 24);
    const nameLength = buf.readUInt16LE(p + 28);
    const extraLength = buf.readUInt16LE(p + 30);
    const commentLength = buf.readUInt16LE(p + 32);
    const external = buf.readUInt32LE(p + 38);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nameLength);
    validateName(name);
    if (flags & 1) throw new Error(`Encrypted ZIP entry: ${name}`);
    if (compressedSize === 0xffffffff || size === 0xffffffff || local === 0xffffffff) {
      throw new Error('ZIP64 archives are not supported');
    }
    if (buf.readUInt32LE(local) !== 0x04034b50) throw new Error('Invalid ZIP local header');
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    if (start + compressedSize > buf.length) throw new Error(`Truncated ZIP entry: ${name}`);
    let mode = (external >>> 16) & 0xffff;
    if (!(mode & 0o170000)) mode |= name.endsWith('/') ? 0o040000 : 0o100000;
    if (entries.has(name)) throw new Error(`Duplicate ZIP entry: ${name}`);
    entries.set(name, {
      name, mode, crc, size, method,
      compressed: buf.subarray(start, start + compressedSize),
    });
    p += 46 + nameLength + extraLength + commentLength;
  }
  validateTree(entries);
  return entries;
}

export function addDirectory(entries, directory, prefix) {
  const stat = fs.lstatSync(directory);
  if (!stat.isDirectory() || stat.isSymbolicLink()) {
    throw new Error(`Expected a directory without symbolic links: ${directory}`);
  }
  entries.set(`${prefix}/`, makeEntry(`${prefix}/`, Buffer.alloc(0), 0o040755));
  for (const child of fs.readdirSync(directory).sort()) {
    const full = path.join(directory, child);
    const name = `${prefix}/${child}`;
    validateName(name);
    const s = fs.lstatSync(full);
    if (s.isSymbolicLink()) throw new Error(`Symbolic links are not allowed in application input: ${full}`);
    if (s.isDirectory()) addDirectory(entries, full, name);
    else if (s.isFile()) entries.set(name, makeEntry(name, fs.readFileSync(full)));
    else throw new Error(`Unsupported file type: ${full}`);
  }
}

export function validateTree(entries) {
  const links = new Set();
  for (const entry of entries.values()) {
    validateName(entry.name);
    if (isSymlink(entry)) {
      const target = content(entry).toString('utf8');
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(entry.name), target));
      if (!target || target.startsWith('/') || target.includes('\\') || target.includes('\0') ||
          resolved === '..' || resolved.startsWith('../')) {
        throw new Error(`Unsafe symbolic link: ${entry.name} -> ${target}`);
      }
      links.add(entry.name);
    }
  }
  for (const name of entries.keys()) {
    const parts = name.split('/');
    for (let i = 1; i < parts.length; i++) {
      if (links.has(parts.slice(0, i).join('/'))) {
        throw new Error(`Archive entry is nested under a symbolic link: ${name}`);
      }
    }
  }
}

function sorted(entries) {
  return [...entries.values()].sort((a, b) => Buffer.compare(Buffer.from(a.name), Buffer.from(b.name)));
}

export async function writeZip(filename, entries) {
  validateTree(entries);
  const file = await fs.promises.open(filename, 'w');
  let offset = 0;
  const central = [];
  async function write(buffer) {
    let written = 0;
    while (written < buffer.length) {
      const result = await file.write(buffer, written, buffer.length - written, offset);
      written += result.bytesWritten;
      offset += result.bytesWritten;
    }
  }
  try {
    for (const entry of sorted(entries)) {
      let { method, compressed, crc, size } = entry;
      if (entry.data) {
        size = entry.data.length;
        crc = crc32(entry.data);
        if (isSymlink(entry) || isDirectory(entry) || size === 0) {
          method = 0;
          compressed = entry.data;
        } else {
          const deflated = zlib.deflateRawSync(entry.data, { level: 6 });
          method = deflated.length < size ? 8 : 0;
          compressed = method === 8 ? deflated : entry.data;
        }
      }
      const name = Buffer.from(entry.name);
      const localOffset = offset;
      if (offset + compressed.length >= 0xffffffff || size >= 0xffffffff) {
        throw new Error('Output archive exceeds the 4 GiB ZIP limit');
      }
      const local = Buffer.alloc(30);
      local.writeUInt32LE(0x04034b50, 0);
      local.writeUInt16LE(20, 4);
      local.writeUInt16LE(0x0800, 6);
      local.writeUInt16LE(method, 8);
      local.writeUInt16LE(0, 10);
      local.writeUInt16LE(0x0021, 12); // 1980-01-01, for reproducible output
      local.writeUInt32LE(crc, 14);
      local.writeUInt32LE(compressed.length, 18);
      local.writeUInt32LE(size, 22);
      local.writeUInt16LE(name.length, 26);
      await write(local);
      await write(name);
      await write(compressed);

      const header = Buffer.alloc(46 + name.length);
      header.writeUInt32LE(0x02014b50, 0);
      header.writeUInt16LE((3 << 8) | 20, 4); // Unix metadata preserves symlinks and permissions
      header.writeUInt16LE(20, 6);
      header.writeUInt16LE(0x0800, 8);
      header.writeUInt16LE(method, 10);
      header.writeUInt16LE(0, 12);
      header.writeUInt16LE(0x0021, 14);
      header.writeUInt32LE(crc, 16);
      header.writeUInt32LE(compressed.length, 20);
      header.writeUInt32LE(size, 24);
      header.writeUInt16LE(name.length, 28);
      const directory = isDirectory(entry);
      header.writeUInt32LE((((entry.mode & 0xffff) << 16) | (directory ? 0x10 : 0)) >>> 0, 38);
      header.writeUInt32LE(localOffset, 42);
      name.copy(header, 46);
      central.push(header);
    }
    if (central.length >= 0xffff) throw new Error('Too many files for ZIP output');
    const centralOffset = offset;
    for (const header of central) await write(header);
    const end = Buffer.alloc(22);
    end.writeUInt32LE(0x06054b50, 0);
    end.writeUInt16LE(central.length, 8);
    end.writeUInt16LE(central.length, 10);
    end.writeUInt32LE(offset - centralOffset, 12);
    end.writeUInt32LE(centralOffset, 16);
    await write(end);
  } finally {
    await file.close();
  }
}

function tarHeader(name, size, mode, type, link = '') {
  const header = Buffer.alloc(512);
  let prefix = '';
  let base = name;
  if (Buffer.byteLength(name) > 100) {
    for (let i = name.indexOf('/'); i !== -1; i = name.indexOf('/', i + 1)) {
      const a = name.slice(0, i);
      const b = name.slice(i + 1);
      if (Buffer.byteLength(a) <= 155 && Buffer.byteLength(b) <= 100) {
        prefix = a;
        base = b;
      }
    }
  }
  if (Buffer.byteLength(base) > 100 || Buffer.byteLength(link) > 100) {
    throw new Error(`Tar path is too long: ${name}`);
  }
  header.write(base, 0, 100, 'utf8');
  const octal = (value, start, length) => {
    const text = value.toString(8).padStart(length - 1, '0') + '\0';
    if (text.length > length) throw new Error('Tar field overflow');
    header.write(text, start, length, 'ascii');
  };
  octal(mode & 0o7777, 100, 8);
  octal(0, 108, 8);
  octal(0, 116, 8);
  octal(size, 124, 12);
  octal(0, 136, 12);
  header.fill(0x20, 148, 156);
  header.write(type, 156, 1, 'ascii');
  header.write(link, 157, 100, 'utf8');
  header.write('ustar\0', 257, 6, 'ascii');
  header.write('00', 263, 2, 'ascii');
  header.write(prefix, 345, 155, 'utf8');
  let sum = 0;
  for (const byte of header) sum += byte;
  header.write(sum.toString(8).padStart(6, '0') + '\0 ', 148, 8, 'ascii');
  return header;
}

export async function writeTarGz(filename, entries) {
  validateTree(entries);
  function* generate() {
    for (const entry of sorted(entries)) {
      if (isDirectory(entry)) {
        yield tarHeader(entry.name, 0, entry.mode, '5');
      } else if (isSymlink(entry)) {
        yield tarHeader(entry.name, 0, entry.mode, '2', content(entry).toString('utf8'));
      } else {
        const data = content(entry);
        yield tarHeader(entry.name, data.length, entry.mode, '0');
        yield data;
        if (data.length % 512) yield Buffer.alloc(512 - (data.length % 512));
      }
    }
    yield Buffer.alloc(1024);
  }
  await pipeline(Readable.from(generate()), zlib.createGzip({ level: 6 }), fs.createWriteStream(filename));
}
