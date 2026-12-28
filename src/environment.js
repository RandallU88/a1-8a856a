// Procedural Area 1 street: Canvas Draft 5 / storyboard Rev 3 look, batched for iPad and iPhone Safari.
import * as THREE from 'three';
import { SCENE } from './scene_data.js';

const V3 = THREE.Vector3;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export const { CX, CZ, step: STEP, x0: GX0, z0: GZ0, nx: GNX, nz: GNZ, grid: GRID } = SCENE;
export const BOUND_R = 85;
export const PALETTE = {
  litSnow: '#E9EEF2',
  shadowSnow: '#B7C3CF',
  fog: '#C9D3DC',
  warm: '#F2B35E',
  bandana: '#C8582A',
};

export function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hData(x, z) {
  let fx = x / STEP - GX0, fz = z / STEP - GZ0;
  fx = clamp(fx, 0, GNX - 1.001); fz = clamp(fz, 0, GNZ - 1.001);
  const i = fx | 0, j = fz | 0, a = fx - i, b = fz - j;
  return GRID[j][i] * (1 - a) * (1 - b) + GRID[j][i + 1] * a * (1 - b) + GRID[j + 1][i] * (1 - a) * b + GRID[j + 1][i + 1] * a * b;
}
export const groundY = (X, Z) => hData(X + CX, Z + CZ);
function lerp(a, b, t) { return a + (b - a) * t; }
function bankLift(offset) {
  const prof = [[3.7, 0.03], [4.2, 0.46], [4.85, 0.82], [5.55, 0.4], [6.45, 0.04]];
  if (offset <= prof[0][0] || offset >= prof[prof.length - 1][0]) return 0;
  for (let i = 0; i < prof.length - 1; i++) {
    const [o0, h0] = prof[i], [o1, h1] = prof[i + 1];
    if (offset >= o0 && offset <= o1) return lerp(h0, h1, (offset - o0) / (o1 - o0));
  }
  return 0;
}
function walkLift(offset) {
  if (offset < 3.42 || offset > 5.2) return 0;
  if (offset < 3.58) return 0.04;
  if (offset < 3.78) return 0.09;
  return 0.08;
}
const CAR_PADS = [];
function rawSnowY(x, z) {
  const road = nearestRoad(x, z);
  const offset = Math.hypot(x - road.x, z - road.z);
  return hData(x, z) + Math.max(walkLift(offset), bankLift(offset));
}
function padBlend(lx, lz) {
  const ax = Math.abs(lx), az = Math.abs(lz);
  const innerX = 1.48, innerZ = 2.70, outerX = 3.15, outerZ = 4.35;
  if (ax >= outerX || az >= outerZ) return 0;
  const tx = ax <= innerX ? 1 : (outerX - ax) / (outerX - innerX);
  const tz = az <= innerZ ? 1 : (outerZ - az) / (outerZ - innerZ);
  const t = Math.min(tx, tz);
  return t * t * (3 - 2 * t);
}
function padLift(x, z) {
  let lift = 0;
  for (const pad of CAR_PADS) {
    const dx = x - pad.x, dz = z - pad.z;
    const lx = dx * pad.c + dz * pad.s;
    const lz = -dx * pad.s + dz * pad.c;
    const b = padBlend(lx, lz);
    if (b <= 0) continue;
    const base = rawSnowY(x, z);
    lift = Math.max(lift, (pad.y - base) * b);
  }
  return lift;
}
export function snowSurfaceY(x, z) {
  return rawSnowY(x, z) + padLift(x, z);
}
export const snowY = (X, Z) => snowSurfaceY(X + CX, Z + CZ);

const phillips = [];
for (const r of SCENE.roads) if (r.name === 'ROAD A') phillips.push(...r.pts);
phillips.sort((a, b) => a[1] - b[1]);
export function roadX(z) {
  for (let k = 0; k < phillips.length - 1; k++) {
    const a = phillips[k], b = phillips[k + 1];
    if (a[1] <= z && z <= b[1]) {
      const t = (z - a[1]) / Math.max(1e-6, b[1] - a[1]);
      return a[0] + (b[0] - a[0]) * t;
    }
  }
  return 210;
}
export function distToRoads(x, z) {
  let best = 1e9;
  for (const r of SCENE.roads) {
    const p = r.pts;
    for (let k = 0; k < p.length - 1; k++) {
      const ax = p[k][0], az = p[k][1], bx = p[k + 1][0], bz = p[k + 1][1];
      const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / L, 0, 1);
      const ex = ax + dx * t - x, ez = az + dz * t - z;
      best = Math.min(best, ex * ex + ez * ez);
    }
  }
  return Math.sqrt(best);
}
function nearestRoad(x, z) {
  let best = 1e9, hit = { x, z, dx: 1, dz: 0 };
  for (const r of SCENE.roads) {
    const p = r.pts;
    for (let k = 0; k < p.length - 1; k++) {
      const ax = p[k][0], az = p[k][1], bx = p[k + 1][0], bz = p[k + 1][1];
      const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz || 1;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / L, 0, 1);
      const hx = ax + dx * t, hz = az + dz * t;
      const d = (hx - x) * (hx - x) + (hz - z) * (hz - z);
      if (d < best) { best = d; const len = Math.hypot(dx, dz) || 1; hit = { x: hx, z: hz, dx: dx / len, dz: dz / len }; }
    }
  }
  return hit;
}

function wallHOf(w, d) { return Math.min(w, d) < 8.2 ? 4.7 : 5.7; }
function roofHOf(w, d) { return (Math.min(w, d) / 2) * 0.62; }

export const HOUSES = SCENE.houses.map((h) => {
  const [x, z, w, d] = h;
  const cs = [hData(x, z), hData(x + w, z), hData(x, z + d), hData(x + w, z + d)];
  const gmin = Math.min(...cs), gmax = Math.max(...cs);
  const wallH = wallHOf(w, d), rh = roofHOf(w, d);
  return { h, minX: x - CX, maxX: x + w - CX, minZ: z - CZ, maxZ: z + d - CZ, minY: gmin - 0.4, maxY: gmax + wallH + rh + 0.8, gmin, gmax, wallH, rh };
});

export const TREE_COLLIDERS = [];
export const PROP_COLLIDERS = [];

const P = (x, z, y) => new V3(x - CX, y, z - CZ);
const C = (h) => new THREE.Color(h);

class Acc {
  constructor() { this.p = []; this.c = []; }
  tri(a, b, c, col) { this.p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z); for (let k = 0; k < 3; k++) this.c.push(col.r, col.g, col.b); }
  quad(a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); }
  mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals(); g.computeBoundingSphere();
    return new THREE.Mesh(g, mat);
  }
}

class AccUV {
  constructor() { this.p = []; this.u = []; this.c = []; }
  tri(a, b, c, uva, uvb, uvc, col) {
    this.p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    this.u.push(uva[0], uva[1], uvb[0], uvb[1], uvc[0], uvc[1]);
    for (let k = 0; k < 3; k++) this.c.push(col.r, col.g, col.b);
  }
  quad(a, b, c, d, uva, uvb, uvc, uvd, col) {
    this.tri(a, b, c, uva, uvb, uvc, col); this.tri(a, c, d, uva, uvc, uvd, col);
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals(); g.computeBoundingSphere();
    return new THREE.Mesh(g, mat);
  }
}

function canvasTex(draw, size, repeat) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  draw(cv.getContext('2d'), size);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.repeat.set(repeat || 1, repeat || 1);
  return t;
}

function makeSidingTex() {
  return canvasTex((g, S) => {
    g.fillStyle = '#d4d0c8'; g.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 10) {
      const shade = 188 + ((y * 13) % 22);
      g.fillStyle = `rgb(${shade + 8},${shade + 4},${shade})`;
      g.fillRect(0, y, S, 8);
      g.fillStyle = 'rgba(70,62,52,0.28)'; g.fillRect(0, y + 8, S, 2);
      g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(0, y, S, 1);
    }
    const R = rng(21);
    for (let k = 0; k < 80; k++) {
      g.fillStyle = `rgba(90,78,64,${0.04 + R() * 0.08})`;
      g.fillRect(R() * S, R() * S, 8 + R() * 30, 2 + R() * 6);
    }
    g.fillStyle = 'rgba(90,100,110,0.18)'; g.fillRect(0, S * 0.82, S, S * 0.18);
  }, 256, 1);
}
function makeBrickTex() {
  return canvasTex((g, S) => {
    g.fillStyle = '#c8b8b0'; g.fillRect(0, 0, S, S);
    const bw = 28, bh = 12;
    for (let row = 0, y = 0; y < S; row++, y += bh) {
      const ox = (row % 2) * (bw / 2);
      for (let x = -bw; x < S; x += bw) {
        const n = ((row * 17 + x) % 23);
        g.fillStyle = `rgb(${196 + n},${168 + (n % 10)},${158 + (n % 8)})`;
        g.fillRect(x + ox + 1, y + 1, bw - 2, bh - 2);
      }
    }
    g.fillStyle = 'rgba(40,30,26,0.2)'; g.fillRect(0, S * 0.86, S, S * 0.14);
  }, 256, 1);
}
function makeShingleTex() {
  return canvasTex((g, S) => {
    g.fillStyle = '#8a8680'; g.fillRect(0, 0, S, S);
    const R = rng(9);
    for (let y = 0; y < S; y += 9) {
      for (let x = (y / 9) % 2 ? 8 : 0; x < S; x += 16) {
        const n = 110 + R() * 30;
        g.fillStyle = `rgb(${n},${n - 4},${n - 8})`;
        g.fillRect(x, y, 15, 8);
        g.fillStyle = 'rgba(40,38,36,0.28)'; g.fillRect(x, y + 7, 15, 1);
      }
    }
    for (let k = 0; k < 70; k++) { g.fillStyle = 'rgba(233,238,242,0.28)'; g.fillRect(R() * S, R() * S, 12, 4); }
  }, 256, 1);
}
function makeWoodTex() {
  return canvasTex((g, S) => {
    g.fillStyle = '#6a5340'; g.fillRect(0, 0, S, S);
    for (let x = 0; x < S; x += 7) {
      g.fillStyle = `rgba(${90 + (x % 20)},${68 + (x % 12)},${48},0.55)`;
      g.fillRect(x, 0, 5, S);
    }
    g.fillStyle = 'rgba(40,30,22,0.25)';
    for (let y = 0; y < S; y += 18) g.fillRect(0, y, S, 1);
  }, 128, 1);
}
function makeAsphaltTex() {
  return canvasTex((g, S) => {
    g.fillStyle = '#5c6168'; g.fillRect(0, 0, S, S);
    const R = rng(4);
    for (let k = 0; k < 1400; k++) {
      const n = 70 + R() * 40;
      g.fillStyle = `rgba(${n},${n + 2},${n + 4},${0.18 + R() * 0.2})`;
      g.fillRect(R() * S, R() * S, 1 + R() * 3, 1 + R() * 3);
    }
    g.strokeStyle = 'rgba(40,42,46,0.55)'; g.lineWidth = 1.2;
    for (let k = 0; k < 18; k++) {
      g.beginPath(); let x = R() * S, y = R() * S; g.moveTo(x, y);
      for (let i = 0; i < 8; i++) { x += (R() - 0.5) * 40; y += (R() - 0.4) * 28; g.lineTo(x, y); }
      g.stroke();
    }
    g.fillStyle = 'rgba(210,218,226,0.16)';
    for (let k = 0; k < 220; k++) g.fillRect(R() * S, R() * S, 2 + R() * 8, 1 + R() * 3);
  }, 512, 1);
}
function makeRustTex() {
  return canvasTex((g, S) => {
    g.fillStyle = '#6a5348'; g.fillRect(0, 0, S, S);
    const R = rng(14);
    for (let k = 0; k < 90; k++) {
      g.fillStyle = R() < 0.5 ? 'rgba(140,72,42,0.45)' : 'rgba(70,78,82,0.4)';
      g.beginPath(); g.ellipse(R() * S, R() * S, 6 + R() * 18, 4 + R() * 10, R() * 3, 0, 6.28); g.fill();
    }
  }, 128, 1);
}

function addBox(acc, x0, y0, z0, x1, y1, z1, col, uv = 0.35) {
  const faces = [
    [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
    [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]],
    [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]],
    [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]],
    [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]],
    [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]],
  ];
  for (const f of faces) {
    const a = new V3(...f[0]), b = new V3(...f[1]), c = new V3(...f[2]), d = new V3(...f[3]);
    const u = Math.hypot(b.x - a.x, b.z - a.z) * uv, v = Math.abs(c.y - b.y) * uv || Math.hypot(c.x - b.x, c.z - b.z) * uv;
    const nu = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) / 0.7));
    const nv = Math.max(1, Math.round(Math.hypot(d.x - a.x, d.y - a.y, d.z - a.z) / 0.7));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const s0 = i / nu, s1 = (i + 1) / nu, t0 = j / nv, t1 = (j + 1) / nv;
      const p = (s, t) => a.clone().lerp(b, s).lerp(d.clone().lerp(c, s), t);
      acc.quad(p(s0, t0), p(s1, t0), p(s1, t1), p(s0, t1), [u * s0, v * t0], [u * s1, v * t0], [u * s1, v * t1], [u * s0, v * t1], col);
    }
  }
}
function addBoxC(acc, x0, y0, z0, x1, y1, z1, col) {
  const q = (a, b, c, d) => acc.quad(new V3(...a), new V3(...b), new V3(...c), new V3(...d), col);
  q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
  q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
  q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
  q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
  q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
  q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
}

function makeGroundTexture() {
  const S = 2048, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
  const W = (GNX - 1) * STEP, H = (GNZ - 1) * STEP, ox = GX0 * STEP, oz = GZ0 * STEP;
  const px = (x) => ((x - ox) / W) * S, pz = (z) => ((z - oz) / H) * S, pm = S / W;
  g.fillStyle = '#E9EEF2'; g.fillRect(0, 0, S, S);
  const R = rng(7);
  for (let k = 0; k < 1100; k++) {
    const x = R() * S, y = R() * S, r = 8 + R() * 48;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(183,195,207,0.42)'); gr.addColorStop(1, 'rgba(183,195,207,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  for (let k = 0; k < 10000; k++) { g.fillStyle = R() < 0.5 ? 'rgba(233,238,242,0.35)' : 'rgba(183,195,207,0.34)'; g.fillRect(R() * S, R() * S, 2, 2); }
  const stroke = (w, col, dash) => {
    g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = w * pm; g.setLineDash(dash || []);
    for (const r of SCENE.roads) { g.beginPath(); r.pts.forEach((p, i) => (i ? g.lineTo(px(p[0]), pz(p[1])) : g.moveTo(px(p[0]), pz(p[1])))); g.stroke(); }
  };
  stroke(13.6, '#B7C3CF');
  stroke(11.6, '#dce4ea');
  stroke(9.4, '#c9d3dc');
  stroke(7.6, '#b7c0c8');
  stroke(5.8, '#8b949c');
  for (const off of [-2.15, -1.25, 1.25, 2.15]) {
    g.lineWidth = (0.55 + (off > 0 ? 0.08 : 0)) * pm; g.strokeStyle = 'rgba(62,69,77,0.82)';
    for (const r of SCENE.roads) {
      g.beginPath();
      r.pts.forEach((p, i) => {
        const q = r.pts[Math.min(i + 1, r.pts.length - 1)], o = r.pts[Math.max(i - 1, 0)];
        let dx = q[0] - o[0], dz = q[1] - o[1]; const L = Math.hypot(dx, dz) || 1;
        const nx = -dz / L, nz = dx / L;
        const wob = Math.sin(i * 0.37 + off) * 0.18;
        const X = px(p[0] + nx * (off + wob)), Y = pz(p[1] + nz * (off + wob));
        i ? g.lineTo(X, Y) : g.moveTo(X, Y);
      });
      g.stroke();
    }
  }
  for (let k = 0; k < 420; k++) {
    const r = SCENE.roads[(R() * SCENE.roads.length) | 0];
    const p = r.pts[(R() * (r.pts.length - 1)) | 0];
    const x = px(p[0] + (R() - 0.5) * 6.4), y = pz(p[1] + (R() - 0.5) * 6.4);
    g.fillStyle = R() < 0.45 ? 'rgba(85,94,104,0.5)' : 'rgba(62,69,77,0.46)';
    g.beginPath(); g.ellipse(x, y, 6 + R() * 18, 3 + R() * 8, R() * 3, 0, 6.28); g.fill();
  }
  for (let k = 0; k < 260; k++) {
    const r = SCENE.roads[(R() * SCENE.roads.length) | 0];
    const p = r.pts[(R() * (r.pts.length - 1)) | 0];
    g.fillStyle = 'rgba(233,238,242,0.46)';
    g.beginPath(); g.ellipse(px(p[0] + (R() - 0.5) * 5), pz(p[1] + (R() - 0.5) * 5), 4 + R() * 14, 2 + R() * 6, R() * 2, 0, 6.28); g.fill();
  }
  for (let k = 0; k < 1800; k++) { g.fillStyle = 'rgba(183,195,207,0.22)'; g.fillRect(R() * S, R() * S, 1 + R() * 3, 1 + R() * 5); }
  for (const hb of HOUSES) {
    g.fillStyle = 'rgba(150,165,182,0.32)';
    g.fillRect(px(hb.minX + CX) - 6, pz(hb.minZ + CZ) - 6, (hb.maxX - hb.minX) * pm + 12, (hb.maxZ - hb.minZ) * pm + 12);
  }
  const t = new THREE.CanvasTexture(cv); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function buildTerrain(scene) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j < GNZ; j++) for (let i = 0; i < GNX; i++) {
    const x = (GX0 + i) * STEP, z = (GZ0 + j) * STEP;
    pos.push(x - CX, GRID[j][i], z - CZ); uv.push(i / (GNX - 1), j / (GNZ - 1));
  }
  for (let j = 0; j < GNZ - 1; j++) for (let i = 0; i < GNX - 1; i++) {
    const a = j * GNX + i; idx.push(a, a + GNX, a + 1, a + 1, a + GNX, a + GNX + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const asphalt = makeAsphaltTex(); asphalt.repeat.set(18, 18);
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: makeGroundTexture() }));
  m.receiveShadow = true; m.name = 'terrain'; scene.add(m);
  const ring = new THREE.Mesh(new THREE.CircleGeometry(600, 48).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: PALETTE.litSnow }));
  ring.position.y = Math.min(...GRID.flat()) - 0.6; scene.add(ring);
  return asphalt;
}

const SIDING = ['#6D776E', '#5F6E7A', '#B9B3A4', '#6D776E', '#5F6E7A', '#B9B3A4'];
const BRICKC = ['#6E322C', '#6E322C', '#6E322C'];
const TRIM = C('#CFD6DC');
const WOOD = C('#6b5340');
const DARK = C('#2A343E');
const BOARD = C('#7a6248');
const SNOW = C('#E9EEF2');
const SNOW2 = C('#E9EEF2');
const SHAD = C('#B7C3CF');
const WINTRIM = C('#CFD6DC');

function faceInfo(hb) {
  const [x, z, w, d] = hb.h;
  const cx = x + w / 2, cz = z + d / 2;
  const faces = [
    { nx: 0, nz: 1, mx: cx, mz: z + d, span: w, axis: 'x' },
    { nx: 0, nz: -1, mx: cx, mz: z, span: w, axis: 'x' },
    { nx: 1, nz: 0, mx: x + w, mz: cz, span: d, axis: 'z' },
    { nx: -1, nz: 0, mx: x, mz: cz, span: d, axis: 'z' },
  ];
  let best = faces[0], bestD = 1e9;
  for (const f of faces) {
    const r = nearestRoad(f.mx + f.nx * 2, f.mz + f.nz * 2);
    const dist = Math.hypot(r.x - f.mx, r.z - f.mz);
    if (dist < bestD) { bestD = dist; best = f; }
  }
  return best;
}

function addWindow(trim, glass, boards, origin, right, up, ww, wh, boarded, warmPanes, warm) {
  const o = origin, r = right, u = up;
  const p = (sx, sy, n = 0.03) => o.clone().addScaledVector(r, sx).addScaledVector(u, sy).add(new V3(origin._nx * n, 0, origin._nz * n));
  const fr = 0.13, reveal = C('#8d969e');
  // Open frame only: a filled trim quad was covering the glass and reading as a blank pale rectangle.
  trim.quad(p(-ww / 2 - fr, -fr, 0.1), p(ww / 2 + fr, -fr, 0.1), p(ww / 2 + fr, -0.01, 0.1), p(-ww / 2 - fr, -0.01, 0.1), WINTRIM);
  trim.quad(p(-ww / 2 - fr, wh + 0.01, 0.1), p(ww / 2 + fr, wh + 0.01, 0.1), p(ww / 2 + fr, wh + fr, 0.1), p(-ww / 2 - fr, wh + fr, 0.1), WINTRIM);
  trim.quad(p(-ww / 2 - fr, -0.01, 0.1), p(-ww / 2 - 0.01, -0.01, 0.1), p(-ww / 2 - 0.01, wh + 0.01, 0.1), p(-ww / 2 - fr, wh + 0.01, 0.1), WINTRIM);
  trim.quad(p(ww / 2 + 0.01, -0.01, 0.1), p(ww / 2 + fr, -0.01, 0.1), p(ww / 2 + fr, wh + 0.01, 0.1), p(ww / 2 + 0.01, wh + 0.01, 0.1), WINTRIM);
  trim.quad(p(-ww / 2 - 0.14, -0.24, 0.14), p(ww / 2 + 0.14, -0.24, 0.14), p(ww / 2 + 0.14, -0.05, 0.14), p(-ww / 2 - 0.14, -0.05, 0.14), WINTRIM);
  trim.quad(p(-ww / 2 - 0.14, -0.05, 0.14), p(ww / 2 + 0.14, -0.05, 0.14), p(ww / 2 + 0.14, -0.05, 0.04), p(-ww / 2 - 0.14, -0.05, 0.04), WINTRIM);
  trim.quad(p(-ww / 2, 0, 0.02), p(-ww / 2, 0, 0.08), p(-ww / 2, wh, 0.08), p(-ww / 2, wh, 0.02), reveal);
  trim.quad(p(ww / 2, 0, 0.08), p(ww / 2, 0, 0.02), p(ww / 2, wh, 0.02), p(ww / 2, wh, 0.08), reveal);
  trim.quad(p(-ww / 2, wh, 0.08), p(ww / 2, wh, 0.08), p(ww / 2, wh, 0.02), p(-ww / 2, wh, 0.02), reveal);
  trim.quad(p(-ww / 2, 0, 0.08), p(ww / 2, 0, 0.08), p(ww / 2, 0, 0.02), p(-ww / 2, 0, 0.02), reveal);
  if (boarded) {
    boards.quad(p(-ww / 2, 0, 0.05), p(ww / 2, 0, 0.05), p(ww / 2, wh, 0.05), p(-ww / 2, wh, 0.05), BOARD);
    boards.quad(p(-ww / 2, wh * 0.28, 0.07), p(ww / 2, wh * 0.42, 0.07), p(ww / 2, wh * 0.52, 0.07), p(-ww / 2, wh * 0.38, 0.07), C('#5a4634'));
    boards.quad(p(-ww / 2, wh * 0.62, 0.07), p(ww / 2, wh * 0.74, 0.07), p(ww / 2, wh * 0.84, 0.07), p(-ww / 2, wh * 0.72, 0.07), C('#5a4634'));
  } else {
    glass.quad(p(-ww / 2, 0, 0.035), p(ww / 2, 0, 0.035), p(ww / 2, wh, 0.035), p(-ww / 2, wh, 0.035), DARK);
    trim.quad(p(-0.03, 0.02, 0.055), p(0.03, 0.02, 0.055), p(0.03, wh - 0.02, 0.055), p(-0.03, wh - 0.02, 0.055), WINTRIM);
    trim.quad(p(-ww / 2 + 0.02, wh / 2 - 0.03, 0.055), p(ww / 2 - 0.02, wh / 2 - 0.03, 0.055), p(ww / 2 - 0.02, wh / 2 + 0.03, 0.055), p(-ww / 2 + 0.02, wh / 2 + 0.03, 0.055), WINTRIM);
    if (warm) warmPanes.push([p(-ww / 2 + 0.05, 0.05, 0.04), p(ww / 2 - 0.05, 0.05, 0.04), p(ww / 2 - 0.05, wh - 0.05, 0.04), p(-ww / 2 + 0.05, wh - 0.05, 0.04)]);
  }
}

function buildHouses(siding, brick, roof, wood, trim, glass, boards, warmPanes, porchLights) {
  const R = rng(3);
  HOUSES.forEach((hb, hi) => {
    const [x, z, w, d, key] = hb.h;
    const brickHouse = key % 5 === 2;
    const wallCol = C(brickHouse ? BRICKC[key % BRICKC.length] : SIDING[key % SIDING.length]);
    const wallAcc = brickHouse ? brick : siding;
    const base = hb.gmin - 0.28, top = hb.gmax + hb.wallH, rh = hb.rh, ov = 0.58;
    const x0 = x - CX, x1 = x + w - CX, z0 = z - CZ, z1 = z + d - CZ;
    addBox(wallAcc, x0, base, z0, x1, top, z1, wallCol, brickHouse ? 0.55 : 0.42);
    addBoxC(trim, x0 - 0.02, base, z0 - 0.02, x1 + 0.02, base + 0.42, z1 + 0.02, C('#6a6258'));

    if (w >= d) {
      const zm = (z0 + z1) / 2;
      roof.quad(new V3(x0 - ov, top - 0.18, z1 + ov), new V3(x1 + ov, top - 0.18, z1 + ov), new V3(x1 + ov, top + rh, zm), new V3(x0 - ov, top + rh, zm), [0, 0], [w * 0.4, 0], [w * 0.4, 1.2], [0, 1.2], SNOW);
      roof.quad(new V3(x1 + ov, top - 0.18, z0 - ov), new V3(x0 - ov, top - 0.18, z0 - ov), new V3(x0 - ov, top + rh, zm), new V3(x1 + ov, top + rh, zm), [0, 0], [w * 0.4, 0], [w * 0.4, 1.2], [0, 1.2], SHAD);
      trim.tri(new V3(x0 - ov, top + 0.02, z1 + ov), new V3(x1 + ov, top + 0.02, z1 + ov), new V3(x1 + ov, top + rh + 0.08, zm), SNOW);
      trim.tri(new V3(x0 - ov, top + 0.02, z1 + ov), new V3(x1 + ov, top + rh + 0.08, zm), new V3(x0 - ov, top + rh + 0.08, zm), SNOW);
      trim.tri(new V3(x1 + ov, top + 0.02, z0 - ov), new V3(x0 - ov, top + 0.02, z0 - ov), new V3(x0 - ov, top + rh + 0.08, zm), SNOW2);
      trim.tri(new V3(x1 + ov, top + 0.02, z0 - ov), new V3(x0 - ov, top + rh + 0.08, zm), new V3(x1 + ov, top + rh + 0.08, zm), SNOW2);
      wallAcc.tri(new V3(x0, top, z1), new V3(x0, top, z0), new V3(x0, top + rh, zm), [0, 0], [d * 0.4, 0], [d * 0.2, 1], wallCol);
      wallAcc.tri(new V3(x1, top, z0), new V3(x1, top, z1), new V3(x1, top + rh, zm), [0, 0], [d * 0.4, 0], [d * 0.2, 1], wallCol);
      addBoxC(trim, x0 - ov, top + rh - 0.08, zm - 0.12, x1 + ov, top + rh + 0.16, zm + 0.12, SNOW2);
    } else {
      const xm = (x0 + x1) / 2;
      roof.quad(new V3(x0 - ov, top - 0.18, z1 + ov), new V3(x0 - ov, top - 0.18, z0 - ov), new V3(xm, top + rh, z0 - ov), new V3(xm, top + rh, z1 + ov), [0, 0], [d * 0.4, 0], [d * 0.4, 1.2], [0, 1.2], SNOW);
      roof.quad(new V3(x1 + ov, top - 0.18, z0 - ov), new V3(x1 + ov, top - 0.18, z1 + ov), new V3(xm, top + rh, z1 + ov), new V3(xm, top + rh, z0 - ov), [0, 0], [d * 0.4, 0], [d * 0.4, 1.2], [0, 1.2], SHAD);
      trim.tri(new V3(x0 - ov, top + 0.02, z1 + ov), new V3(x0 - ov, top + 0.02, z0 - ov), new V3(xm, top + rh + 0.08, z0 - ov), SNOW);
      trim.tri(new V3(x0 - ov, top + 0.02, z1 + ov), new V3(xm, top + rh + 0.08, z0 - ov), new V3(xm, top + rh + 0.08, z1 + ov), SNOW);
      trim.tri(new V3(x1 + ov, top + 0.02, z0 - ov), new V3(x1 + ov, top + 0.02, z1 + ov), new V3(xm, top + rh + 0.08, z1 + ov), SNOW2);
      trim.tri(new V3(x1 + ov, top + 0.02, z0 - ov), new V3(xm, top + rh + 0.08, z1 + ov), new V3(xm, top + rh + 0.08, z0 - ov), SNOW2);
      wallAcc.tri(new V3(x1, top, z1), new V3(x0, top, z1), new V3(xm, top + rh, z1), [0, 0], [w * 0.4, 0], [w * 0.2, 1], wallCol);
      wallAcc.tri(new V3(x0, top, z0), new V3(x1, top, z0), new V3(xm, top + rh, z0), [0, 0], [w * 0.4, 0], [w * 0.2, 1], wallCol);
      addBoxC(trim, xm - 0.12, top + rh - 0.08, z0 - ov, xm + 0.12, top + rh + 0.16, z1 + ov, SNOW2);
    }
    // snow blanket on eaves
    addBoxC(trim, x0 - ov, top - 0.08, z0 - ov, x1 + ov, top + 0.08, z0 - ov + 0.22, SNOW);
    addBoxC(trim, x0 - ov, top - 0.08, z1 + ov - 0.22, x1 + ov, top + 0.08, z1 + ov, SNOW);
    addBoxC(trim, x0 - ov, top - 0.22, z0 - ov, x1 + ov, top - 0.08, z0 - ov + 0.1, C('#8a8176'));
    addBoxC(trim, x0 - ov, top - 0.22, z1 + ov - 0.1, x1 + ov, top - 0.08, z1 + ov, C('#8a8176'));
    addBoxC(trim, x0 - ov, top - 0.22, z0 - ov, x0 - ov + 0.1, top - 0.08, z1 + ov, C('#8a8176'));
    addBoxC(trim, x1 + ov - 0.1, top - 0.22, z0 - ov, x1 + ov, top - 0.08, z1 + ov, C('#8a8176'));

    const face = faceInfo(hb);
    const porchW = Math.min(face.span * 0.78, 6.4), porchD = 1.85;
    const deckY = hb.gmin + 0.42;
    let px0, pz0, px1, pz1;
    if (face.axis === 'x') {
      px0 = face.mx - CX - porchW / 2; px1 = face.mx - CX + porchW / 2;
      if (face.nz > 0) { pz0 = face.mz - CZ; pz1 = face.mz - CZ + porchD; }
      else { pz1 = face.mz - CZ; pz0 = face.mz - CZ - porchD; }
    } else {
      pz0 = face.mz - CZ - porchW / 2; pz1 = face.mz - CZ + porchW / 2;
      if (face.nx > 0) { px0 = face.mx - CX; px1 = face.mx - CX + porchD; }
      else { px1 = face.mx - CX; px0 = face.mx - CX - porchD; }
    }
    addBox(wood, px0, deckY - 0.12, pz0, px1, deckY, pz1, WOOD, 0.7);
    const posts = face.axis === 'x'
      ? [[px0 + 0.12, pz0 + (face.nz > 0 ? porchD - 0.12 : 0.12)], [px1 - 0.12, pz0 + (face.nz > 0 ? porchD - 0.12 : 0.12)], [(px0 + px1) / 2, pz0 + (face.nz > 0 ? porchD - 0.12 : 0.12)]]
      : [[px0 + (face.nx > 0 ? porchD - 0.12 : 0.12), pz0 + 0.12], [px0 + (face.nx > 0 ? porchD - 0.12 : 0.12), pz1 - 0.12], [px0 + (face.nx > 0 ? porchD - 0.12 : 0.12), (pz0 + pz1) / 2]];
    for (const [px, pz] of posts) {
      const gy = groundY(px, pz);
      addBox(wood, px - 0.09, gy - 0.04, pz - 0.09, px + 0.09, deckY + 2.38, pz + 0.09, WOOD, 0.9);
    }
    addBox(wood, px0, deckY + 2.35, pz0, px1, deckY + 2.48, pz1, WOOD, 0.6);
    addBoxC(trim, px0 - 0.08, deckY + 2.48, pz0 - 0.08, px1 + 0.08, deckY + 2.62, pz1 + 0.08, SNOW);
    // porch railings
    if (face.axis === 'x') {
      const rz = face.nz > 0 ? pz1 - 0.08 : pz0 + 0.08;
      addBox(wood, px0 + 0.1, deckY + 0.85, rz - 0.04, px1 - 0.1, deckY + 0.95, rz + 0.04, WOOD, 0.8);
      for (let i = 0; i < 5; i++) {
        const rx = px0 + 0.2 + i * ((px1 - px0 - 0.4) / 4);
        addBox(wood, rx - 0.03, deckY, rz - 0.03, rx + 0.03, deckY + 0.9, rz + 0.03, WOOD, 0.9);
      }
    } else {
      const rx = face.nx > 0 ? px1 - 0.08 : px0 + 0.08;
      addBox(wood, rx - 0.04, deckY + 0.85, pz0 + 0.1, rx + 0.04, deckY + 0.95, pz1 - 0.1, WOOD, 0.8);
      for (let i = 0; i < 5; i++) {
        const rz = pz0 + 0.2 + i * ((pz1 - pz0 - 0.4) / 4);
        addBox(wood, rx - 0.03, deckY, rz - 0.03, rx + 0.03, deckY + 0.9, rz + 0.03, WOOD, 0.9);
      }
    }
    // corner boards
    addBoxC(trim, x0 - 0.06, base, z0 - 0.06, x0 + 0.08, top, z0 + 0.08, C('#6a6258'));
    addBoxC(trim, x1 - 0.08, base, z0 - 0.06, x1 + 0.06, top, z0 + 0.08, C('#6a6258'));
    addBoxC(trim, x0 - 0.06, base, z1 - 0.08, x0 + 0.08, top, z1 + 0.06, C('#6a6258'));
    addBoxC(trim, x1 - 0.08, base, z1 - 0.08, x1 + 0.06, top, z1 + 0.06, C('#6a6258'));
    // steps toward street
    for (let s = 0; s < 3; s++) {
      const t = (s + 1) / 3, sy = hb.gmin + 0.08 + (deckY - hb.gmin - 0.08) * (1 - t);
      if (face.axis === 'x') {
        const sz0 = face.nz > 0 ? pz1 + s * 0.28 : pz0 - (s + 1) * 0.28;
        addBox(wood, (px0 + px1) / 2 - 0.7, sy, sz0, (px0 + px1) / 2 + 0.7, sy + 0.12, sz0 + 0.28, WOOD, 0.8);
      } else {
        const sx0 = face.nx > 0 ? px1 + s * 0.28 : px0 - (s + 1) * 0.28;
        addBox(wood, sx0, sy, (pz0 + pz1) / 2 - 0.7, sx0 + 0.28, sy + 0.12, (pz0 + pz1) / 2 + 0.7, WOOD, 0.8);
      }
    }
    // porch collision
    PROP_COLLIDERS.push({
      minX: Math.min(px0, px1), maxX: Math.max(px0, px1), minZ: Math.min(pz0, pz1), maxZ: Math.max(pz0, pz1),
      minY: hb.gmin - 0.2, maxY: deckY + 2.6,
    });
    hb.minX = Math.min(hb.minX, px0); hb.maxX = Math.max(hb.maxX, px1);
    hb.minZ = Math.min(hb.minZ, pz0); hb.maxZ = Math.max(hb.maxZ, pz1);
    hb.maxY = Math.max(hb.maxY, deckY + 2.7);

    // door on street face
    const doorW = 0.95, doorH = 2.15;
    const doorO = new V3(face.mx - CX, deckY, face.mz - CZ);
    doorO._nx = face.nx; doorO._nz = face.nz;
    const right = face.axis === 'x' ? new V3(1, 0, 0) : new V3(0, 0, 1);
    const up = new V3(0, 1, 0);
    const d0 = doorO.clone().addScaledVector(right, -doorW / 2);
    trim.quad(
      d0.clone().add(new V3(face.nx * 0.04, 0, face.nz * 0.04)),
      d0.clone().addScaledVector(right, doorW).add(new V3(face.nx * 0.04, 0, face.nz * 0.04)),
      d0.clone().addScaledVector(right, doorW).add(new V3(face.nx * 0.04, doorH, face.nz * 0.04)),
      d0.clone().add(new V3(face.nx * 0.04, doorH, face.nz * 0.04)),
      C('#4a3428'),
    );

    const nearStreet = Math.hypot((hb.minX + hb.maxX) / 2, (hb.minZ + hb.maxZ) / 2) < 42;
    const warmHouse = nearStreet && (hi % 3 !== 2);
    const faces = [
      { nx: 0, nz: 1, mx: x + w / 2, mz: z + d, span: w, axis: 'x' },
      { nx: 0, nz: -1, mx: x + w / 2, mz: z, span: w, axis: 'x' },
      { nx: 1, nz: 0, mx: x + w, mz: z + d / 2, span: d, axis: 'z' },
      { nx: -1, nz: 0, mx: x, mz: z + d / 2, span: d, axis: 'z' },
    ];
    for (const f of faces) {
      const count = f.span > 12 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const t = (i + 1) / (count + 1);
        const along = (t - 0.5) * f.span * 0.72;
        if (f.nx === face.nx && f.nz === face.nz && Math.abs(along) < 0.7) continue;
        const origin = new V3(f.mx - CX + (f.axis === 'x' ? along : 0), base + 1.35, f.mz - CZ + (f.axis === 'z' ? along : 0));
        origin._nx = f.nx; origin._nz = f.nz;
        const rgt = f.axis === 'x' ? new V3(1, 0, 0) : new V3(0, 0, 1);
        const boarded = R() < 0.22;
        const warm = warmHouse && f.nx === face.nx && f.nz === face.nz && i < 2 && !boarded;
        addWindow(trim, glass, boards, origin, rgt, up, 1.05, 1.35, boarded, warmPanes, warm);
        if (!boarded) {
          const sh = C('#4a4036');
          const sL = origin.clone().addScaledVector(rgt, -0.72);
          const sR = origin.clone().addScaledVector(rgt, 0.72);
          trim.quad(sL.clone().add(new V3(f.nx * 0.05, 0, f.nz * 0.05)), sL.clone().addScaledVector(rgt, 0.16).add(new V3(f.nx * 0.05, 0, f.nz * 0.05)), sL.clone().addScaledVector(rgt, 0.16).add(new V3(f.nx * 0.05, 1.35, f.nz * 0.05)), sL.clone().add(new V3(f.nx * 0.05, 1.35, f.nz * 0.05)), sh);
          trim.quad(sR.clone().add(new V3(f.nx * 0.05, 0, f.nz * 0.05)), sR.clone().addScaledVector(rgt, 0.16).add(new V3(f.nx * 0.05, 0, f.nz * 0.05)), sR.clone().addScaledVector(rgt, 0.16).add(new V3(f.nx * 0.05, 1.35, f.nz * 0.05)), sR.clone().add(new V3(f.nx * 0.05, 1.35, f.nz * 0.05)), sh);
        }
        if (hb.wallH > 5.2) {
          const origin2 = origin.clone(); origin2.y += 2.15; origin2._nx = f.nx; origin2._nz = f.nz;
          addWindow(trim, glass, boards, origin2, rgt, up, 0.95, 1.2, R() < 0.18, warmPanes, warmHouse && f.nx === face.nx && f.nz === face.nz && i === 1);
        }
      }
    }

    if (nearStreet || hi % 3 !== 2) {
      const lx = face.mx - CX + face.nx * 0.12 + (face.axis === 'x' ? porchW * 0.28 : 0);
      const lz = face.mz - CZ + face.nz * 0.12 + (face.axis === 'z' ? porchW * 0.28 : 0);
      porchLights.push({ x: lx, y: deckY + 2.05, z: lz, nx: face.nx, nz: face.nz });
    }

    const ccx = (w >= d ? x + w * 0.72 : x + w / 2) - CX;
    const ccz = (w >= d ? z + d / 2 : z + d * 0.28) - CZ;
    const ht = top + rh + 1.15;
    addBoxC(trim, ccx - 0.32, top, ccz - 0.32, ccx + 0.32, ht, ccz + 0.32, C('#6E4B3C'));
    addBoxC(trim, ccx - 0.38, ht, ccz - 0.38, ccx + 0.38, ht + 0.12, ccz + 0.38, SNOW2);
  });
}

function faceSnow(a, b, c, lit, under, snow) {
  const n = b.clone().sub(a).cross(c.clone().sub(a));
  const L = n.length() || 1; n.multiplyScalar(1 / L);
  // Dust the upward needle faces. Do not turn whole cards into separate white patches.
  if (n.y > 0.62) return lit.clone().lerp(snow, clamp((n.y - 0.62) / 0.5, 0.06, 0.22));
  return n.y < -0.05 ? under : lit;
}
function snowTri(acc, a, b, c, lit, under, snow) {
  acc.tri(a, b, c, faceSnow(a, b, c, lit, under, snow));
}
function snowQuad(acc, a, b, c, d, lit, under, snow) {
  snowTri(acc, a, b, c, lit, under, snow); snowTri(acc, a, c, d, lit, under, snow);
}
function limb(acc, a, b, r0, r1, col, seg = 5) {
  const d = b.clone().sub(a); const len = d.length() || 1; d.multiplyScalar(1 / len);
  const up = Math.abs(d.y) < 0.9 ? new V3(0, 1, 0) : new V3(1, 0, 0);
  const u = d.clone().cross(up).normalize(), v = d.clone().cross(u).normalize();
  for (let k = 0; k < seg; k++) {
    const a0 = (2 * Math.PI * k) / seg, a1 = (2 * Math.PI * (k + 1)) / seg;
    const p0 = u.clone().multiplyScalar(Math.cos(a0)).addScaledVector(v, Math.sin(a0));
    const p1 = u.clone().multiplyScalar(Math.cos(a1)).addScaledVector(v, Math.sin(a1));
    acc.quad(a.clone().addScaledVector(p0, r0), a.clone().addScaledVector(p1, r0), b.clone().addScaledVector(p1, r1), b.clone().addScaledVector(p0, r1), col);
  }
}
function needleFan(acc, origin, dir, side, len, hang, lit, under, snow, blades) {
  for (let i = 0; i < blades; i++) {
    const a = (i / Math.max(1, blades - 1) - 0.5) * 1.15;
    const d = dir.clone().multiplyScalar(Math.cos(a)).addScaledVector(side, Math.sin(a)).normalize();
    const tip = origin.clone().addScaledVector(d, len * (0.72 + 0.28 * Math.cos(a)));
    tip.y -= hang * (0.85 + 0.2 * Math.abs(a));
    const across = new V3(-d.z, 0, d.x);
    const half = 0.045 + len * 0.07;
    const left = origin.clone().addScaledVector(across, half); left.y += 0.01;
    const right = origin.clone().addScaledVector(across, -half); right.y += 0.01;
    snowTri(acc, left, tip, right, lit, under, snow);
  }
}
function addBough(acc, origin, ang, length, droop, width, lit, under, snow, segs) {
  const dir = new V3(Math.cos(ang), 0, Math.sin(ang));
  const side = new V3(-Math.sin(ang), 0, Math.cos(ang));
  const mid = origin.clone().addScaledVector(dir, length * 0.46); mid.y -= droop * 0.22;
  const tipB = origin.clone().addScaledVector(dir, length); tipB.y -= droop;
  limb(acc, origin, mid, 0.05, 0.03, C('#3b2d24'), 4);
  limb(acc, mid, tipB, 0.03, 0.012, C('#3b2d24'), 4);
  const blades = segs > 2 ? 5 : 3;
  for (let i = 0; i < segs; i++) {
    const t = (i + 0.35) / segs;
    const c = origin.clone().addScaledVector(dir, length * t);
    c.y -= droop * t * t;
    const hang = 0.12 + droop * 0.55 * t;
    const spray = width * (1.15 - 0.25 * t);
    needleFan(acc, c, dir, side, spray, hang, lit, under, snow, blades);
    needleFan(acc, c.clone().addScaledVector(side, width * 0.18), dir, side, spray * 0.82, hang * 1.05, lit, under, snow, Math.max(3, blades - 1));
    needleFan(acc, c.clone().addScaledVector(side, -width * 0.18), dir, side, spray * 0.82, hang * 1.05, lit, under, snow, Math.max(3, blades - 1));
  }
}

function buildTrees(acc, quality) {
  const R = rng(11);
  const litN = C('#263B32'), underN = C('#192923');
  const snow = C('#E9EEF2'), wood = C('#4a382c'), wood2 = C('#3b2d24');
  const skipFar = quality === 'low';
  let n = 0;
  for (const [x, z, ty] of SCENE.trees) {
    if (distToRoads(x, z) < 7.5) continue;
    if (HOUSES.some((hb) => x - CX > hb.minX - 1.5 && x - CX < hb.maxX + 1.5 && z - CZ > hb.minZ - 1.5 && z - CZ < hb.maxZ + 1.5)) continue;
    const X = x - CX, Z = z - CZ, Y = hData(x, z);
    const dist = Math.hypot(X, Z);
    if (dist > 78 && (n % 2 === 0)) continue;
    if (quality === 'low' && dist > 55 && (n % 2 === 0)) continue;
    const far = dist > 48;
    n++;
    const pine = ty === 2 || ty === 3;
    const hgt = ({ 2: 5.8, 3: 7.8, 4: 9.2, 5: 11.2 }[ty] || 7) * (0.85 + 0.3 * R());
    TREE_COLLIDERS.push({ x: X, z: Z, r: pine ? 0.62 : 0.42 });
    if (pine) {
      const leanX = (R() - 0.5) * 0.16, leanZ = (R() - 0.5) * 0.16;
      const trunkTop = new V3(X + leanX, Y + hgt * 0.96, Z + leanZ);
      limb(acc, new V3(X, Y, Z), trunkTop, 0.18 + R() * 0.04, 0.05, wood, 6);
      const tiers = far || quality === 'low' ? 5 : 7;
      const boughs = far || quality === 'low' ? 6 : 9;
      for (let k = 0; k < tiers; k++) {
        const t = k / (tiers - 1);
        const y = Y + hgt * (0.18 + 0.72 * t);
        const cx = X + leanX * t, cz = Z + leanZ * t;
        const spread = hgt * (0.26 - 0.16 * t) * (0.9 + R() * 0.18);
        const rot = k * 0.61 + R() * 0.4;
        for (let b = 0; b < boughs; b++) {
          if (R() < 0.06) continue;
          const ang = rot + (b / boughs) * Math.PI * 2 + (R() - 0.5) * 0.22;
          const len = spread * (0.78 + R() * 0.32);
          const droop = len * (0.42 + 0.22 * (1 - t) + R() * 0.08);
          addBough(acc, new V3(cx, y + 0.08, cz), ang, len, droop, 0.34 + (1 - t) * 0.16, litN, underN, snow, far || quality === 'low' ? 2 : 4);
        }
      }
    } else {
      const trunkTopY = Y + hgt * 0.78;
      limb(acc, new V3(X, Y - 0.04, Z), new V3(X, trunkTopY, Z), 0.22, 0.07, wood, 6);
      const branches = quality === 'low' ? 6 : 8;
      for (let k = 0; k < branches; k++) {
        const a = (k / branches) * 6.28 + R() * 0.4;
        const t = k / Math.max(1, branches - 1);
        const yb = Y + hgt * (0.34 + 0.4 * t);
        const trunkR = 0.22 - 0.15 * ((yb - Y) / (trunkTopY - Y));
        const start = new V3(X + Math.cos(a) * (trunkR - 0.08), yb, Z + Math.sin(a) * (trunkR - 0.08));
        const L = hgt * (0.26 + 0.16 * R());
        const tip = new V3(X + L * 0.82 * Math.cos(a), yb + L * (0.16 + R() * 0.16), Z + L * 0.82 * Math.sin(a));
        limb(acc, start, tip, 0.07 - 0.02 * t, 0.028, wood2, 4);
        const twigs = quality === 'low' ? 2 : 3;
        for (let tw = 0; tw < twigs; tw++) {
          const a2 = a + (tw - 1) * 0.48 + (R() - 0.5) * 0.2;
          const overlap = 0.07;
          const from = tip.clone().add(new V3(-Math.cos(a) * overlap, -overlap * 0.3, -Math.sin(a) * overlap));
          const tip2 = tip.clone().add(new V3(L * 0.34 * Math.cos(a2), L * (0.1 + R() * 0.14), L * 0.34 * Math.sin(a2)));
          limb(acc, from, tip2, 0.026, 0.012, wood2, 3);
          const a3 = a2 + (R() - 0.5) * 0.5;
          const from2 = tip2.clone().add(new V3(-Math.cos(a2) * 0.06, -0.02, -Math.sin(a2) * 0.06));
          const tip3 = tip2.clone().add(new V3(L * 0.16 * Math.cos(a3), L * 0.08, L * 0.16 * Math.sin(a3)));
          limb(acc, from2, tip3, 0.012, 0.006, wood2, 3);
          if (tw !== 1) acc.quad(
            tip2.clone().add(new V3(-0.06, 0.01, -0.06)), tip2.clone().add(new V3(0.06, 0.01, -0.06)),
            tip2.clone().add(new V3(0.06, 0.05, 0.06)), tip2.clone().add(new V3(-0.06, 0.05, 0.06)), snow,
          );
        }
      }
    }
  }
  return n;
}

function buildPlowBanks(acc) {
  const crest = C('#E9EEF2'), slope = C('#B7C3CF'), outer = C('#B7C3CF');
  const STEPZ = 1.35;
  const R = rng(19);
  for (const r of SCENE.roads) {
    const pts = r.pts; const samples = [];
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(L / STEPZ));
      for (let i = 0; i < n; i++) { const t = i / n; samples.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / L, (b[1] - a[1]) / L]); }
    }
    const last = pts[pts.length - 1], prev = pts[pts.length - 2]; const Ll = Math.hypot(last[0] - prev[0], last[1] - prev[1]);
    samples.push([last[0], last[1], (last[0] - prev[0]) / Ll, (last[1] - prev[1]) / Ll]);
    for (const side of [-1, 1]) {
      const rows = samples.map(([x, z, dx, dz], i) => {
        const nx = -dz * side, nz = dx * side;
        const wobble = 0.22 * Math.sin(i * 0.29) + 0.14 * Math.sin(i * 0.81) + 0.08 * R();
        const prof = [[3.7, 0.03], [4.2, 0.42 + wobble * 0.5], [4.85, 0.78 + wobble], [5.55, 0.36 + wobble * 0.3], [6.45, 0.04]];
        return prof.map(([o, h]) => { const px = x + nx * o, pz = z + nz * o; return P(px, pz, hData(px, pz) + h); });
      });
      for (let i = 0; i < rows.length - 1; i++) {
        const A = rows[i], B = rows[i + 1];
        if (Math.hypot(samples[i][0] - CX, samples[i][1] - CZ) > 118 && Math.hypot(samples[i + 1][0] - CX, samples[i + 1][1] - CZ) > 118) continue;
        acc.quad(A[0], B[0], B[1], A[1], slope);
        acc.quad(A[1], B[1], B[2], A[2], crest);
        acc.quad(A[2], B[2], B[3], A[3], outer);
        acc.quad(A[3], B[3], B[4], A[4], SHAD);
      }
    }
  }
}

function buildCurbsAndWalks(acc) {
  const curb = C('#8b949c'), walk = C('#B7C3CF'), walkSnow = C('#E9EEF2');
  const STEPZ = 1.6;
  for (const r of SCENE.roads) {
    const pts = r.pts; const samples = [];
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(L / STEPZ));
      for (let i = 0; i < n; i++) { const t = i / n; samples.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / L, (b[1] - a[1]) / L]); }
    }
    for (const side of [-1, 1]) {
      const rows = samples.map(([x, z, dx, dz]) => {
        const nx = -dz * side, nz = dx * side;
        return [3.42, 3.58, 3.78, 5.2].map((o, idx) => {
          const px = x + nx * o, pz = z + nz * o;
          const y = hData(px, pz) + (idx === 0 ? 0.015 : idx === 1 ? 0.07 : idx === 2 ? 0.11 : 0.08);
          return P(px, pz, y);
        });
      });
      for (let i = 0; i < rows.length - 1; i++) {
        if (Math.hypot(samples[i][0] - CX, samples[i][1] - CZ) > 100) continue;
        const A = rows[i], B = rows[i + 1];
        acc.quad(A[0], B[0], B[1], A[1], curb);
        acc.quad(A[1], B[1], B[2], A[2], SHAD);
        acc.quad(A[2], B[2], B[3], A[3], i % 3 === 0 ? walkSnow : walk);
      }
    }
  }
}

function buildPolesAndWires(props, wires, quality) {
  const pole = C('#4A3A2E'), arm = C('#3d3128'), wire = C('#2a2c30');
  const zA = Math.max(phillips[0][1], CZ - 115), zB = Math.min(phillips[phillips.length - 1][1], CZ + 115);
  const poles = [];
  for (let z = zA + 6; z < zB; z += quality === 'low' ? 42 : 32) {
    const x = roadX(z) + 8.6, y = hData(x, z), a = P(x, z, y);
    for (let k = 0; k < 6; k++) {
      const a0 = (2 * Math.PI * k) / 6, a1 = (2 * Math.PI * (k + 1)) / 6, r = 0.15;
      props.quad(a.clone().add(new V3(r * Math.cos(a0), 0, r * Math.sin(a0))), a.clone().add(new V3(r * Math.cos(a1), 0, r * Math.sin(a1))), a.clone().add(new V3(r * 0.72 * Math.cos(a1), 8.4, r * 0.72 * Math.sin(a1))), a.clone().add(new V3(r * 0.72 * Math.cos(a0), 8.4, r * 0.72 * Math.sin(a0))), pole);
    }
    const c = a.clone().add(new V3(0, 7.55, 0));
    props.quad(c.clone().add(new V3(-1.35, 0, -0.07)), c.clone().add(new V3(1.35, 0, -0.07)), c.clone().add(new V3(1.35, 0.12, -0.07)), c.clone().add(new V3(-1.35, 0.12, -0.07)), arm);
    props.quad(c.clone().add(new V3(-1.35, 0.12, -0.07)), c.clone().add(new V3(1.35, 0.12, -0.07)), c.clone().add(new V3(1.35, 0.12, 0.07)), c.clone().add(new V3(-1.35, 0.12, 0.07)), arm);
    TREE_COLLIDERS.push({ x: a.x, z: a.z, r: 0.32 });
    poles.push(a);
  }
  if (quality !== 'low') {
    for (let i = 0; i < poles.length - 1; i++) {
      const a = poles[i], b = poles[i + 1];
      for (const ox of [-1.05, 0, 1.05]) {
        const segs = 6;
        let prev = null;
        for (let s = 0; s <= segs; s++) {
          const t = s / segs;
          const p = a.clone().lerp(b, t);
          p.y = a.y + 7.62 - Math.sin(t * Math.PI) * 0.55;
          p.x += ox * 0.15;
          if (prev) {
            const n = new V3(0.045, 0.012, 0);
            wires.quad(prev.clone().add(n), p.clone().add(n), p.clone().sub(n), prev.clone().sub(n), wire);
          }
          prev = p;
        }
      }
    }
  }
}

function subQuad(acc, P, a, b, c, d, col, nu = 2, nv = 2) {
  const pt = (s, t) => {
    const ab = [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s];
    const dc = [d[0] + (c[0] - d[0]) * s, d[1] + (c[1] - d[1]) * s, d[2] + (c[2] - d[2]) * s];
    return P(ab[0] + (dc[0] - ab[0]) * t, ab[1] + (dc[1] - ab[1]) * t, ab[2] + (dc[2] - ab[2]) * t);
  };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const s0 = i / nu, s1 = (i + 1) / nu, t0 = j / nv, t1 = (j + 1) / nv;
    acc.quad(pt(s0, t0), pt(s1, t0), pt(s1, t1), pt(s0, t1), col);
  }
}

function addClosedTire(rust, P, wx, wz) {
  const segs = 32, r = 0.34, hw = 0.16, cy = 0.34, rimR = 0.22, hubR = 0.105, capR = 0.068;
  const tread = C('#1c2026'), rubber = C('#2c323a'), rim = C('#e4ebf0'), hub = C('#7d8792'), cap = C('#f7fafc');
  const ring = (rad, a) => [cy + Math.sin(a) * rad, wz + Math.cos(a) * rad];
  const disk = (x, rad, col) => {
    for (let k = 0; k < segs; k++) {
      const a0 = (k / segs) * Math.PI * 2, a1 = ((k + 1) / segs) * Math.PI * 2;
      const [y0, z0] = ring(rad, a0), [y1, z1] = ring(rad, a1);
      rust.tri(P(x, cy, wz), P(x, y0, z0), P(x, y1, z1), col);
    }
  };
  for (let k = 0; k < segs; k++) {
    const a0 = (k / segs) * Math.PI * 2, a1 = ((k + 1) / segs) * Math.PI * 2;
    const [y0, z0] = ring(r, a0), [y1, z1] = ring(r, a1);
    rust.quad(P(wx - hw, y0, z0), P(wx + hw, y0, z0), P(wx + hw, y1, z1), P(wx - hw, y1, z1), tread);
  }
  for (const side of [-1, 1]) {
    const x = wx + side * hw;
    disk(x, r, rubber);
    disk(x + side * 0.014, rimR, rim);
    disk(x + side * 0.024, hubR, hub);
    disk(x + side * 0.034, capR, cap);
  }
}

function addCarPad(snowAcc, x, z, yaw, padY) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const nx = 12, nz = 16;
  const x0 = -3.15, x1 = 3.15, z0 = -4.35, z1 = 4.35;
  const pt = (lx, lz) => {
    const wx = x + lx * c - lz * s;
    const wz = z + lx * s + lz * c;
    const base = rawSnowY(wx, wz);
    const y = Math.max(base, lerp(base, padY, padBlend(lx, lz))) + 0.008;
    return P(wx, wz, y);
  };
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const lx0 = lerp(x0, x1, i / nx), lx1 = lerp(x0, x1, (i + 1) / nx);
    const lz0 = lerp(z0, z1, j / nz), lz1 = lerp(z0, z1, (j + 1) / nz);
    snowAcc.quad(pt(lx0, lz0), pt(lx1, lz0), pt(lx1, lz1), pt(lx0, lz1), C('#D7E0E8'));
  }
}

function addCar(rust, snowAcc, x, z, yaw, buried, tone) {
  const X = x - CX, Z = z - CZ;
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const sample = (lx, lz) => rawSnowY(x + lx * c - lz * s, z + lx * s + lz * c);
  const wheelAt = [[-1.12, 1.38], [1.12, 1.38], [-1.12, -1.38], [1.12, -1.38]];
  // Level pad under the footprint so every tire can sit in the snow to about mid-wheel.
  let hi = -1e9;
  for (let i = 0; i <= 6; i++) for (let j = 0; j <= 8; j++) {
    hi = Math.max(hi, sample(lerp(-1.35, 1.35, i / 6), lerp(-2.45, 2.45, j / 8)));
  }
  const padY = hi + 0.03;
  CAR_PADS.push({ x, z, yaw, y: padY, c, s });
  addCarPad(snowAcc, x, z, yaw, padY);
  const pitch = 0;
  const tireR = 0.34;
  // Sit the tires about mid-wheel. The hub cap stays mostly above the snow line.
  const tireBottom = padY - tireR * 0.96;
  const y = tireBottom;
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const xf = (lx, ly, lz) => {
    const y2 = ly * cp - lz * sp;
    const z2 = ly * sp + lz * cp;
    return new V3(X + lx * c - z2 * s, y + y2, Z + lx * s + z2 * c);
  };
  const body = C(tone), glass = C('#2A343E'), plate = C('#e4e7ea');
  const bumper = C('#2a3036'), lamp = C('#9a3438'), head = C('#e2d09a'), grille = C('#171b20');
  const P = (lx, ly, lz) => xf(lx, ly, lz);
  const q = (a, b, d, e, col, acc = rust, nu = 2, nv = 2) => subQuad(acc, P, a, b, d, e, col, nu, nv);
  const box = (x0, y0, z0, x1, y1, z1, col) => {
    q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], col);
    q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], col);
    q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], col);
    q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], col);
    q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], col);
    q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], col);
  };
  // Closed sedan stations: z, half-width, rocker, belt, roof, roof half-width.
  // Sides stay solid down to the rocker. Wheels sit outside the body.
  const st = [
    [2.22, 0.80, 0.42, 0.70, 0.78, 0.72],
    [1.78, 0.90, 0.40, 0.76, 0.84, 0.80],
    [1.28, 0.92, 0.40, 0.84, 0.92, 0.82],
    [0.62, 0.92, 0.40, 0.90, 1.24, 0.74],
    [0.08, 0.90, 0.40, 0.92, 1.46, 0.70],
    [-0.48, 0.90, 0.40, 0.92, 1.48, 0.70],
    [-1.02, 0.91, 0.40, 0.90, 1.26, 0.74],
    [-1.48, 0.92, 0.40, 0.84, 1.00, 0.80],
    [-1.92, 0.90, 0.40, 0.80, 0.94, 0.78],
    [-2.22, 0.84, 0.42, 0.76, 0.88, 0.74],
  ];
  const ringOf = (station) => {
    const [, w, rocker, belt, roof, rw] = station;
    return [[-w, rocker], [-w, belt], [-rw, roof], [rw, roof], [w, belt], [w, rocker]];
  };
  const cap = (ring, zz, col) => {
    const cy = ring.reduce((sum, p) => sum + p[1], 0) / ring.length;
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length];
      rust.tri(P(0, cy, zz), P(a[0], a[1], zz), P(b[0], b[1], zz), col);
    }
  };
  for (let i = 0; i < st.length - 1; i++) {
    const z0 = st[i][0], z1 = st[i + 1][0];
    const r0 = ringOf(st[i]), r1 = ringOf(st[i + 1]);
    for (let e = 0; e < r0.length; e++) {
      const n = (e + 1) % r0.length;
      q([r0[e][0], r0[e][1], z0], [r1[e][0], r1[e][1], z1], [r1[n][0], r1[n][1], z1], [r0[n][0], r0[n][1], z0], body);
    }
  }
  cap(ringOf(st[0]), st[0][0], body);
  cap(ringOf(st[st.length - 1]), st[st.length - 1][0], body);
  // Cabin glass sits on the closed shell so a side or rear view never opens the body.
  q([-0.91, 0.94, 0.50], [-0.91, 0.94, -0.92], [-0.72, 1.40, -0.92], [-0.72, 1.40, 0.50], glass, rust, 2, 2);
  q([0.91, 0.94, -0.92], [0.91, 0.94, 0.50], [0.72, 1.40, 0.50], [0.72, 1.40, -0.92], glass, rust, 2, 2);
  q([-0.62, 0.96, 0.58], [0.62, 0.96, 0.58], [0.52, 1.28, 0.16], [-0.52, 1.28, 0.16], glass, rust, 3, 2);
  q([-0.56, 1.40, -0.78], [0.56, 1.40, -0.78], [0.62, 1.02, -1.42], [-0.62, 1.02, -1.42], glass, rust, 3, 2);
  box(-0.78, 0.40, 2.18, 0.78, 0.58, 2.40, bumper);
  box(-0.78, 0.40, -2.40, 0.78, 0.58, -2.18, bumper);
  q([-0.32, 0.58, 2.235], [0.32, 0.58, 2.235], [0.32, 0.74, 2.235], [-0.32, 0.74, 2.235], grille, rust, 2, 1);
  q([-0.74, 0.58, 2.232], [-0.42, 0.58, 2.232], [-0.42, 0.74, 2.232], [-0.74, 0.74, 2.232], head, rust, 1, 1);
  q([0.42, 0.58, 2.232], [0.74, 0.58, 2.232], [0.74, 0.74, 2.232], [0.42, 0.74, 2.232], head, rust, 1, 1);
  q([-0.22, 0.60, -2.232], [0.22, 0.60, -2.232], [0.22, 0.76, -2.232], [-0.22, 0.76, -2.232], plate, rust, 1, 1);
  q([-0.76, 0.60, -2.232], [-0.46, 0.60, -2.232], [-0.46, 0.78, -2.232], [-0.76, 0.78, -2.232], lamp, rust, 1, 1);
  q([0.46, 0.60, -2.232], [0.76, 0.60, -2.232], [0.76, 0.78, -2.232], [0.46, 0.78, -2.232], lamp, rust, 1, 1);
  for (const [wx, wz] of wheelAt) addClosedTire(rust, P, wx, wz);
  const snowBand = (z0, hw0, y0, z1, hw1, y1) => {
    const crown0 = y0 + 0.05, crown1 = y1 + 0.05;
    snowAcc.quad(P(-hw0 * 0.4, crown0, z0), P(hw0 * 0.4, crown0, z0), P(hw1 * 0.4, crown1, z1), P(-hw1 * 0.4, crown1, z1), SNOW);
    snowAcc.quad(P(-hw0, y0, z0), P(-hw0 * 0.4, crown0, z0), P(-hw1 * 0.4, crown1, z1), P(-hw1, y1, z1), SNOW);
    snowAcc.quad(P(hw0 * 0.4, crown0, z0), P(hw0, y0, z0), P(hw1, y1, z1), P(hw1 * 0.4, crown1, z1), SNOW);
  };
  snowBand(1.95, 0.58, 0.82, 0.70, 0.70, 1.10);
  snowBand(0.70, 0.62, 1.10, 0.10, 0.54, 1.42);
  snowBand(0.10, 0.54, 1.42, -0.70, 0.54, 1.44);
  snowBand(-0.70, 0.54, 1.44, -1.20, 0.60, 1.08);
  PROP_COLLIDERS.push({ minX: X - 1.25, maxX: X + 1.25, minZ: Z - 2.45, maxZ: Z + 2.45, minY: y - 0.05, maxY: y + 1.8 });
}

function parkOffset(z, side) {
  // Park past the plow-bank toe so a level car can sit with its tires in the snow.
  return roadX(z) + side * 8.85;
}

function buildCars(rust, snowAcc) {
  const R = rng(27);
  const tones = ['#4A5560', '#6B3438', '#7A6B5C'];
  const spots = [];
  const placed = [
    [parkOffset(208, -1), 208],
    [parkOffset(226, 1), 226],
    [parkOffset(188, -1), 188],
  ];
  addCar(rust, snowAcc, placed[0][0], 208, Math.PI, true, tones[0]);
  addCar(rust, snowAcc, placed[1][0], 226, 0.05, true, tones[1]);
  addCar(rust, snowAcc, placed[2][0], 188, Math.PI + 0.04, false, tones[2]);
  for (let z = CZ - 70; z < CZ + 70; z += 16 + R() * 10) {
    const side = R() < 0.5 ? -1 : 1;
    const x = parkOffset(z, side) + side * R() * 0.2;
    if (HOUSES.some((hb) => x - CX > hb.minX - 1 && x - CX < hb.maxX + 1 && z - CZ > hb.minZ - 1 && z - CZ < hb.maxZ + 1)) continue;
    // Keep random cars off the three hero spots so two bodies never occupy the same curb.
    if (placed.some((p) => Math.hypot(p[0] - x, p[1] - z) < 8)) continue;
    spots.push([x, z, side > 0 ? 0.04 : Math.PI + 0.03, R() < 0.55, tones[(R() * 3) | 0]]);
    placed.push([x, z]);
  }
  for (const s of spots) addCar(rust, snowAcc, s[0], s[1], s[2], s[3], s[4]);
  return spots.length;
}

function buildMailboxes(props) {
  const post = C('#4a4036'), box = C('#5a5348'), flag = C('#C8582A');
  let n = 0;
  for (const hb of HOUSES) {
    const [x, z, w, d] = hb.h;
    const cx = x + w / 2, cz = z + d / 2;
    if (distToRoads(cx, cz) > 22) continue;
    if (Math.hypot(cx - CX, cz - CZ) > 78) continue;
    const road = nearestRoad(cx, cz);
    const mx = road.x + (cx - road.x) * 0.28, mz = road.z + (cz - road.z) * 0.28;
    const y = hData(mx, mz);
    const X = mx - CX, Z = mz - CZ;
    addBoxC(props, X - 0.05, y, Z - 0.05, X + 0.05, y + 1.05, Z + 0.05, post);
    addBoxC(props, X - 0.16, y + 0.95, Z - 0.22, X + 0.16, y + 1.22, Z + 0.22, box);
    if (n % 4 === 0) addBoxC(props, X + 0.16, y + 1.05, Z - 0.02, X + 0.28, y + 1.18, Z + 0.02, flag);
    n++;
  }
  return n;
}

function buildFences(props) {
  const wood = C('#6a5846'), snow = SNOW;
  let n = 0;
  for (let i = 0; i < HOUSES.length; i++) {
    const hb = HOUSES[i];
    if (Math.hypot((hb.minX + hb.maxX) / 2, (hb.minZ + hb.maxZ) / 2) > 70) continue;
    if (i % 2) continue;
    const face = faceInfo(hb);
    const z0 = face.mz + face.nz * 4.6;
    const x0 = face.mx + face.nx * 4.6;
    const len = Math.min(face.span * 0.9, 8);
    const posts = [];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6;
      const x = face.axis === 'x' ? face.mx - len / 2 + len * t : x0;
      const z = face.axis === 'z' ? face.mz - len / 2 + len * t : z0;
      if (distToRoads(x, z) < 4.2) continue;
      const y = snowSurfaceY(x, z);
      addBoxC(props, x - CX - 0.05, y - 0.04, z - CZ - 0.05, x - CX + 0.05, y + 0.95, z - CZ + 0.05, wood);
      posts.push([x, z, y]);
    }
    for (let k = 0; k < posts.length - 1; k++) {
      const [ax, az, ay] = posts[k], [bx, bz, by] = posts[k + 1];
      if (Math.hypot(bx - ax, bz - az) > 2.2) continue;
      for (const h of [0.38, 0.72]) {
        const y0 = ay + h, y1 = by + h;
        props.quad(
          new V3(ax - CX, y0, az - CZ), new V3(bx - CX, y1, bz - CZ),
          new V3(bx - CX, y1 + 0.06, bz - CZ), new V3(ax - CX, y0 + 0.06, az - CZ), wood,
        );
        props.quad(
          new V3(ax - CX, y0 + 0.06, az - CZ), new V3(bx - CX, y1 + 0.06, bz - CZ),
          new V3(bx - CX, y1, bz - CZ), new V3(ax - CX, y0, az - CZ), wood,
        );
      }
    }
    n++;
  }
  return n;
}

function buildSkyline(props) {
  const brick = C('#6d625c'), roof = C('#d5dee6'), steel = C('#8b9096'), dark = C('#4d555c');
  // distant Massillon-like brick blocks, unmarked
  const blocks = [[-92, -70, 10, 8, 7], [-78, -82, 8, 7, 9], [88, -64, 12, 9, 8], [102, -78, 9, 8, 6], [-60, 96, 11, 8, 7], [70, 98, 10, 7, 8]];
  for (const [x, z, w, d, h] of blocks) {
    const y = -6;
    addBoxC(props, x, y, z, x + w, y + h, z + d, brick);
    addBoxC(props, x - 0.3, y + h, z - 0.3, x + w + 0.3, y + h + 0.35, z + d + 0.3, roof);
  }
  // fictional Tin Man silhouette, generic, not a real Massillon tower
  const tx = -108, tz = 42, ty = -4;
  for (const [ox, oz] of [[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]]) {
    addBoxC(props, tx + ox - 0.12, ty, tz + oz - 0.12, tx + ox + 0.12, ty + 11, tz + oz + 0.12, steel);
  }
  addBoxC(props, tx - 2.3, ty + 11, tz - 2.3, tx + 2.3, ty + 15.2, tz + 2.3, steel);
  addBoxC(props, tx - 2.5, ty + 15.2, tz - 2.5, tx + 2.5, ty + 16.4, tz + 2.5, dark);
  addBoxC(props, tx - 0.4, ty + 16.4, tz - 0.4, tx + 0.4, ty + 18.2, tz + 0.4, steel);
}

function glowTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,226,170,0.72)'); gr.addColorStop(0.18, 'rgba(242,179,94,0.38)'); gr.addColorStop(0.55, 'rgba(242,179,94,0.12)'); gr.addColorStop(1, 'rgba(242,179,94,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function poolTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(242,179,94,0.55)'); gr.addColorStop(0.5, 'rgba(242,179,94,0.22)'); gr.addColorStop(1, 'rgba(242,179,94,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function addWarmLights(scene, warmPanes, porchLights, A1) {
  const WARM = new THREE.Color(PALETTE.warm);
  const glowTex = glowTexture(), poolTex = poolTexture();
  const pane = (corners, haloAt, haloSize, pool) => {
    const g = new THREE.BufferGeometry(); const [a, b, c, d] = corners;
    g.setAttribute('position', new THREE.Float32BufferAttribute([a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z], 3));
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: WARM, side: THREE.DoubleSide, fog: true })));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: true }));
    halo.position.copy(haloAt); halo.scale.setScalar(haloSize); scene.add(halo);
    if (pool) {
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(pool.r * 2, pool.r * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true }));
      pm.position.copy(pool.at); scene.add(pm);
    }
  };
  const warmLights = [];
  for (const corners of warmPanes) {
    const mid = corners[0].clone().add(corners[2]).multiplyScalar(0.5);
    pane(corners, mid.clone().add(new V3(0, 0, 0.28)), 3.4, null);
    if (warmLights.length < 10) {
      const light = new THREE.PointLight(WARM, 1.7, 11, 1.35);
      light.position.copy(mid).add(new V3(0, 0.05, 0.55));
      scene.add(light); warmLights.push(light);
    }
  }
  porchLights.slice(0, 8).forEach((L, i) => {
    const a = new V3(L.x - 0.12, L.y, L.z), b = new V3(L.x + 0.12, L.y, L.z), c = new V3(L.x + 0.12, L.y + 0.28, L.z), d = new V3(L.x - 0.12, L.y + 0.28, L.z);
    pane([a, b, c, d], new V3(L.x + L.nx * 0.28, L.y + 0.14, L.z + L.nz * 0.28), 2.4, i < 4 ? { at: new V3(L.x + L.nx * 1.5, snowY(L.x, L.z) + 0.05, L.z + L.nz * 1.5), r: 3.4 } : null);
    const fx = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.22), new THREE.MeshLambertMaterial({ color: '#2A2622' }));
    fx.position.set(L.x, L.y + 0.14, L.z); scene.add(fx);
    if (warmLights.length < 14) {
      const light = new THREE.PointLight(WARM, 1.45, 12, 1.35);
      light.position.set(L.x + L.nx * 0.7, L.y + 0.12, L.z + L.nz * 0.7);
      scene.add(light); warmLights.push(light);
    }
  });
  if (porchLights[0]) A1.porch = [porchLights[0].x, porchLights[0].z];

  // Grid Nine: low pale glow on the northeast horizon
  const gcv = document.createElement('canvas'); gcv.width = 256; gcv.height = 64; const gg = gcv.getContext('2d');
  const ggr = gg.createLinearGradient(0, 64, 0, 0);
  ggr.addColorStop(0, 'rgba(201,211,220,0)'); ggr.addColorStop(0.45, 'rgba(220,228,236,0.35)'); ggr.addColorStop(1, 'rgba(233,238,242,0)');
  gg.fillStyle = ggr; gg.fillRect(0, 0, 256, 64);
  const gtex = new THREE.CanvasTexture(gcv); gtex.colorSpace = THREE.SRGBColorSpace;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: gtex, transparent: true, depthWrite: false, fog: false, opacity: 0.85 }));
  glow.position.set(120, 8, -130); glow.scale.set(70, 10, 1); scene.add(glow);
}

function lambert(map) {
  return new THREE.MeshLambertMaterial({ map, vertexColors: true, side: THREE.DoubleSide });
}
function lambertC() {
  return new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
}

let wireMesh = null;
export function applyEnvQuality(q) {
  if (wireMesh) wireMesh.visible = q !== 'low';
}

export function buildWorld(scene, A1, quality = 'medium') {
  TREE_COLLIDERS.length = 0; PROP_COLLIDERS.length = 0; CAR_PADS.length = 0;
  buildTerrain(scene);
  const siding = new AccUV(), brick = new AccUV(), roof = new AccUV(), wood = new AccUV(), rust = new Acc();
  const trim = new Acc(), glass = new Acc(), boards = new Acc(), props = new Acc(), trees = new Acc(), banks = new Acc(), walks = new Acc(), wires = new Acc(), snowM = new Acc();
  const warmPanes = [], porchLights = [];
  buildHouses(siding, brick, roof, wood, trim, glass, boards, warmPanes, porchLights);
  addWarmLights(scene, warmPanes, porchLights, A1);
  const nTrees = buildTrees(trees, quality);
  buildPolesAndWires(props, wires, quality);
  const nCars = buildCars(rust, snowM);
  const nMail = buildMailboxes(props);
  const nFence = buildFences(props);
  buildSkyline(props);
  buildCurbsAndWalks(walks);
  buildPlowBanks(banks);

  const add = (mesh, shadow = true) => { mesh.castShadow = shadow; mesh.receiveShadow = true; scene.add(mesh); return mesh; };
  const named = (name, mesh, shadow = true) => { mesh.name = name; return add(mesh, shadow); };
  if (siding.p.length) named('siding', siding.mesh(lambert(makeSidingTex())));
  if (brick.p.length) named('brick', brick.mesh(lambert(makeBrickTex())));
  if (roof.p.length) named('roof', roof.mesh(lambert(makeShingleTex())));
  if (wood.p.length) named('wood', wood.mesh(lambert(makeWoodTex())));
  if (rust.p.length) named('cars', rust.mesh(lambertC()));
  named('trim', trim.mesh(lambertC()));
  named('glass', glass.mesh(lambertC()), false);
  named('boards', boards.mesh(lambertC()));
  named('props', props.mesh(lambertC()));
  named('trees', trees.mesh(lambertC()));
  named('banks', banks.mesh(lambertC()), false);
  named('walks', walks.mesh(lambertC()), false);
  named('snow', snowM.mesh(lambertC()), false);
  if (wires.p.length) {
    const wm = wires.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    wireMesh = add(wm, false); wireMesh.visible = quality !== 'low';
  }

  A1.worldTris = (siding.p.length + brick.p.length + roof.p.length + wood.p.length + rust.p.length + trim.p.length + glass.p.length + boards.p.length + props.p.length + trees.p.length + banks.p.length + walks.p.length + snowM.p.length + wires.p.length) / 9;
  A1.trees = nTrees; A1.cars = nCars; A1.mailboxes = nMail; A1.fences = nFence;
}
