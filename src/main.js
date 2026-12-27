// Area 1 Mac demo: third-person snowy street survival concept. three.js, runs offline from file://
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { SCENE } from './scene_data.js';
import { TOUCH } from './touch.js';

const V3 = THREE.Vector3, Q = THREE.Quaternion;
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const A1 = (window.__A1 = { ready: false, state: 'loading', errors: [], fps: 0, frames: 0, kills: 0, shots: 0, hits: 0 });

function b64ToBuf(b64) { const s = atob(b64); const n = s.length; const u = new Uint8Array(n); for (let i = 0; i < n; i++) u[i] = s.charCodeAt(i); return u.buffer; }
function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- terrain + world data (real street data)
const { CX, CZ, step: STEP, x0: GX0, z0: GZ0, nx: GNX, nz: GNZ, grid: GRID } = SCENE;
function hData(x, z) {
  let fx = x / STEP - GX0, fz = z / STEP - GZ0;
  fx = clamp(fx, 0, GNX - 1.001); fz = clamp(fz, 0, GNZ - 1.001);
  const i = fx | 0, j = fz | 0, a = fx - i, b = fz - j;
  return GRID[j][i] * (1 - a) * (1 - b) + GRID[j][i + 1] * a * (1 - b) + GRID[j + 1][i] * (1 - a) * b + GRID[j + 1][i + 1] * a * b;
}
const groundY = (X, Z) => hData(X + CX, Z + CZ);
const phillips = []; for (const r of SCENE.roads) if (r.name === 'ROAD A') phillips.push(...r.pts);
phillips.sort((a, b) => a[1] - b[1]);
function roadX(z) { for (let k = 0; k < phillips.length - 1; k++) { const a = phillips[k], b = phillips[k + 1]; if (a[1] <= z && z <= b[1]) { const t = (z - a[1]) / Math.max(1e-6, b[1] - a[1]); return a[0] + (b[0] - a[0]) * t; } } return 210; }
function distToRoads(x, z) {
  let best = 1e9;
  for (const r of SCENE.roads) { const p = r.pts; for (let k = 0; k < p.length - 1; k++) {
    const ax = p[k][0], az = p[k][1], bx = p[k + 1][0], bz = p[k + 1][1]; const dx = bx - ax, dz = bz - az; const L = dx * dx + dz * dz || 1;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / L, 0, 1); const ex = ax + dx * t - x, ez = az + dz * t - z; best = Math.min(best, ex * ex + ez * ez); } }
  return Math.sqrt(best);
}
// house boxes in world coords
const HOUSES = SCENE.houses.map((h) => {
  const [x, z, w, d] = h; const cs = [hData(x, z), hData(x + w, z), hData(x, z + d), hData(x + w, z + d)];
  const gmin = Math.min(...cs), gmax = Math.max(...cs), rh = (Math.min(w, d) / 2) * 0.55;
  return { h, minX: x - CX, maxX: x + w - CX, minZ: z - CZ, maxZ: z + d - CZ, minY: gmin - 0.4, maxY: gmax + 4 + rh, gmin, gmax };
});
const BOUND_R = 85;

// ---------------------------------------------------------------- renderer
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const FOG = new THREE.Color('#C9D3DC');
scene.fog = new THREE.Fog(FOG, 16, 105);
scene.background = FOG;
const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 600);

// three.js r155+ lighting divides diffuse by pi, so intensities are scaled to land shadowed snow near #B7C3CF and lit snow near #E9EEF2
const hemi = new THREE.HemisphereLight(0xc8d1dc, 0x8d98a6, 3.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0dc, 2.0);
const SUN_DIR = new V3(-0.45, 0.62, 0.6).normalize();
sun.castShadow = true; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
const sc = sun.shadow.camera; sc.left = -24; sc.right = 24; sc.top = 24; sc.bottom = -24; sc.near = 1; sc.far = 120;
scene.add(sun, sun.target);

// sky dome
{
  const g = new THREE.SphereGeometry(500, 24, 12); const pos = g.attributes.position; const col = [];
  const top = new THREE.Color('#9DB0C6'), hor = new THREE.Color('#C9D3DC');
  for (let i = 0; i < pos.count; i++) { const t = clamp(pos.getY(i) / 500, 0, 1); const c = hor.clone().lerp(top, Math.pow(t, 0.6)); col.push(c.r, c.g, c.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false });
  const sky = new THREE.Mesh(g, m); sky.renderOrder = -10; scene.add(sky); A1.sky = sky;
}

// ---------------------------------------------------------------- ground texture (snow, cool blue drifts, two-tone roads)
function makeGroundTexture() {
  const S = 2048, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
  const W = (GNX - 1) * STEP, H = (GNZ - 1) * STEP, ox = GX0 * STEP, oz = GZ0 * STEP;
  const px = (x) => ((x - ox) / W) * S, pz = (z) => ((z - oz) / H) * S, pm = S / W;
  g.fillStyle = '#F3F6F9'; g.fillRect(0, 0, S, S);
  const R = rng(7);
  for (let k = 0; k < 900; k++) { const x = R() * S, y = R() * S, r = 6 + R() * 40; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(168,186,206,0.22)'); gr.addColorStop(1, 'rgba(168,186,206,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let k = 0; k < 9000; k++) { g.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(190,204,218,0.25)'; g.fillRect(R() * S, R() * S, 2, 2); }
  const stroke = (w, col, dash) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = w * pm; g.setLineDash(dash || []);
    for (const r of SCENE.roads) { g.beginPath(); r.pts.forEach((p, i) => (i ? g.lineTo(px(p[0]), pz(p[1])) : g.moveTo(px(p[0]), pz(p[1])))); g.stroke(); } };
  // plow banks: shadowed blue outer slope, lit crest
  stroke(12.2, '#AEBCCC');
  stroke(11.0, '#E3EAF1');
  stroke(10.5, '#D3DBE3'); // plowed snow bank edge
  stroke(7.6, '#7C858F'); // slushy asphalt
  stroke(6.4, '#68707A');
  // a pair of faint tire tracks in each lane
  for (const off of [-2.25, -1.35, 1.35, 2.25]) {
    g.lineWidth = 0.32 * pm; g.strokeStyle = 'rgba(58,64,73,0.55)';
    for (const r of SCENE.roads) { g.beginPath(); r.pts.forEach((p, i) => { const q = r.pts[Math.min(i + 1, r.pts.length - 1)], o = r.pts[Math.max(i - 1, 0)]; let dx = q[0] - o[0], dz = q[1] - o[1]; const L = Math.hypot(dx, dz) || 1; const nx = -dz / L, nz = dx / L; const X = px(p[0] + nx * off), Y = pz(p[1] + nz * off); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); }
  }
  // light snow dusting streaks on the road
  for (let k = 0; k < 2500; k++) { g.fillStyle = 'rgba(225,232,239,0.18)'; g.fillRect(R() * S, R() * S, 1 + R() * 3, 1 + R() * 6); }
  // dark under each house footprint edge (dirty snow)
  for (const hb of HOUSES) { g.fillStyle = 'rgba(150,165,182,0.35)'; g.fillRect(px(hb.minX + CX) - 4, pz(hb.minZ + CZ) - 4, (hb.maxX - hb.minX) * pm + 8, (hb.maxZ - hb.minZ) * pm + 8); }
  const t = new THREE.CanvasTexture(cv); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true;
  return t;
}

// ---------------------------------------------------------------- geometry accumulator with vertex colours
class Acc {
  constructor() { this.p = []; this.c = []; }
  tri(a, b, c, col) { this.p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z); for (let k = 0; k < 3; k++) this.c.push(col.r, col.g, col.b); }
  quad(a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); }
  mesh(mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); g.computeBoundingSphere(); return new THREE.Mesh(g, mat); }
}
const P = (x, z, y) => new V3(x - CX, y, z - CZ);
const C = (h) => new THREE.Color(h);

function buildTerrain() {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j < GNZ; j++) for (let i = 0; i < GNX; i++) { const x = (GX0 + i) * STEP, z = (GZ0 + j) * STEP; pos.push(x - CX, GRID[j][i], z - CZ); uv.push(i / (GNX - 1), j / (GNZ - 1)); }
  for (let j = 0; j < GNZ - 1; j++) for (let i = 0; i < GNX - 1; i++) { const a = j * GNX + i; idx.push(a, a + GNX, a + 1, a + 1, a + GNX, a + GNX + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: makeGroundTexture() })); m.receiveShadow = true; scene.add(m);
  // outer snow field so the data edge never shows
  const ring = new THREE.Mesh(new THREE.CircleGeometry(600, 48).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#EEF2F6' }));
  ring.position.y = Math.min(...GRID.flat()) - 0.6; scene.add(ring);
}

const WALLS = ['#8A8F94', '#B7A98C', '#8C4B3A', '#6F8196', '#6B4A3A', '#A9A59B'];
function buildHouses(acc) {
  const roof = C('#E9EEF5'), ridge = C('#F4F7FB'), trim = C('#5A5650'), win = C('#1B2530'), lit = C('#F2B35E'), door = C('#5A3A28'), chim = C('#6E4B3C');
  const R = rng(3);
  for (const hb of HOUSES) {
    const [x, z, w, d, key] = hb.h; const wall = C(WALLS[key % WALLS.length]);
    const base = hb.gmin - 0.35, top = hb.gmax + 4.0, rh = (Math.min(w, d) / 2) * 0.55, ov = 0.45;
    const corners = [[x, z + d], [x + w, z + d], [x + w, z], [x, z]];
    for (let k = 0; k < 4; k++) { const [ax, az] = corners[k], [bx, bz] = corners[(k + 1) % 4]; acc.quad(P(ax, az, base), P(bx, bz, base), P(bx, bz, top), P(ax, az, top), wall);
      acc.quad(P(ax, az, base), P(bx, bz, base), P(bx, bz, base + 0.55), P(ax, az, base + 0.55), trim); }
    if (w >= d) {
      const zm = z + d / 2; const r0 = P(x - ov, zm, top + rh), r1 = P(x + w + ov, zm, top + rh);
      acc.quad(P(x - ov, z + d + ov, top - 0.15), P(x + w + ov, z + d + ov, top - 0.15), r1, r0, roof);
      acc.quad(P(x + w + ov, z - ov, top - 0.15), P(x - ov, z - ov, top - 0.15), r0, r1, roof);
      acc.tri(P(x, z + d, top), P(x, z, top), P(x, zm, top + rh), wall); acc.tri(P(x + w, z, top), P(x + w, z + d, top), P(x + w, zm, top + rh), wall);
      acc.quad(P(x - ov, zm + 0.5, top + rh - 0.12), P(x + w + ov, zm + 0.5, top + rh - 0.12), P(x + w + ov, zm, top + rh + 0.06), P(x - ov, zm, top + rh + 0.06), ridge);
    } else {
      const xm = x + w / 2; const r0 = P(xm, z + d + ov, top + rh), r1 = P(xm, z - ov, top + rh);
      acc.quad(P(x - ov, z + d + ov, top - 0.15), P(x - ov, z - ov, top - 0.15), r1, r0, roof);
      acc.quad(P(x + w + ov, z - ov, top - 0.15), P(x + w + ov, z + d + ov, top - 0.15), r0, r1, roof);
      acc.tri(P(x + w, z + d, top), P(x, z + d, top), P(xm, z + d, top + rh), wall); acc.tri(P(x, z, top), P(x + w, z, top), P(xm, z, top + rh), wall);
    }
    // door + windows on the south face, windows on the other faces
    const sz = z + d + 0.04, nz = z - 0.04;
    acc.quad(P(x + w / 2 - 0.55, sz, base + 0.35), P(x + w / 2 + 0.55, sz, base + 0.35), P(x + w / 2 + 0.55, sz, base + 2.3), P(x + w / 2 - 0.55, sz, base + 2.3), door);
    for (const fx of [0.2, 0.8]) { const wx = x + w * fx, c = R() < 0.18 ? lit : win; acc.quad(P(wx - 0.6, sz, base + 1.5), P(wx + 0.6, sz, base + 1.5), P(wx + 0.6, sz, base + 3), P(wx - 0.6, sz, base + 3), c); }
    for (const fx of [0.25, 0.75]) { const wx = x + w * fx; acc.quad(P(wx + 0.6, nz, base + 1.5), P(wx - 0.6, nz, base + 1.5), P(wx - 0.6, nz, base + 3), P(wx + 0.6, nz, base + 3), win); }
    const wz = z + d / 2;
    acc.quad(P(x - 0.04, wz + 0.6, base + 1.5), P(x - 0.04, wz - 0.6, base + 1.5), P(x - 0.04, wz - 0.6, base + 3), P(x - 0.04, wz + 0.6, base + 3), R() < 0.15 ? lit : win);
    acc.quad(P(x + w + 0.04, wz - 0.6, base + 1.5), P(x + w + 0.04, wz + 0.6, base + 1.5), P(x + w + 0.04, wz + 0.6, base + 3), P(x + w + 0.04, wz - 0.6, base + 3), win);
    // chimney
    const ccx = x + w / 2 + (w >= d ? w * 0.25 : 0), ccz = z + d / 2 + (w >= d ? 0 : -d * 0.2), ht = top + rh + 1.2;
    const sq = [[-0.4, -0.4], [0.4, -0.4], [0.4, 0.4], [-0.4, 0.4]];
    for (let k = 0; k < 4; k++) { const a = sq[k], b = sq[(k + 1) % 4]; acc.quad(P(ccx + a[0], ccz + a[1], top), P(ccx + b[0], ccz + b[1], top), P(ccx + b[0], ccz + b[1], ht), P(ccx + a[0], ccz + a[1], ht), chim); }
    acc.quad(P(ccx - 0.45, ccz - 0.45, ht), P(ccx + 0.45, ccz - 0.45, ht), P(ccx + 0.45, ccz + 0.45, ht), P(ccx - 0.45, ccz + 0.45, ht), ridge);
  }
}

const TREE_COLLIDERS = [];
function buildTrees(acc) {
  const R = rng(11); const green = C('#2D4A35'), green2 = C('#36573F'), snow = C('#EEF2F8'), wood = C('#4B3A30');
  const cone = (cx, cz, y0, r, h, col, seg = 7) => { const top = new V3(cx, y0 + h, cz); for (let k = 0; k < seg; k++) { const a0 = (2 * Math.PI * k) / seg, a1 = (2 * Math.PI * (k + 1)) / seg; acc.tri(new V3(cx + r * Math.cos(a0), y0, cz + r * Math.sin(a0)), top, new V3(cx + r * Math.cos(a1), y0, cz + r * Math.sin(a1)), col); } };
  const prism = (a, b, r, seg = 5) => { const d = b.clone().sub(a); d.normalize(); const up = Math.abs(d.y) < 0.9 ? new V3(0, 1, 0) : new V3(1, 0, 0); const u = d.clone().cross(up).normalize(), v = d.clone().cross(u).normalize();
    for (let k = 0; k < seg; k++) { const a0 = (2 * Math.PI * k) / seg, a1 = (2 * Math.PI * (k + 1)) / seg; const p0 = u.clone().multiplyScalar(Math.cos(a0) * r).addScaledVector(v, Math.sin(a0) * r), p1 = u.clone().multiplyScalar(Math.cos(a1) * r).addScaledVector(v, Math.sin(a1) * r);
      acc.quad(a.clone().add(p0), a.clone().add(p1), b.clone().addScaledVector(p1, 0.7), b.clone().addScaledVector(p0, 0.7), wood); } };
  let n = 0;
  for (const [x, z, ty] of SCENE.trees) {
    if (distToRoads(x, z) < 7.5) continue;
    if (HOUSES.some((hb) => x - CX > hb.minX - 1.5 && x - CX < hb.maxX + 1.5 && z - CZ > hb.minZ - 1.5 && z - CZ < hb.maxZ + 1.5)) continue;
    const X = x - CX, Z = z - CZ, Y = hData(x, z); n++;
    const hgt = ({ 2: 5.5, 3: 7.5, 4: 9.5, 5: 11.5 }[ty] || 7) * (0.85 + 0.3 * R());
    TREE_COLLIDERS.push({ x: X, z: Z, r: ty === 2 || ty === 3 ? 0.6 : 0.4 });
    if (ty === 2 || ty === 3) {
      prism(new V3(X, Y, Z), new V3(X, Y + hgt * 0.35, Z), 0.22); const rr = hgt * 0.24;
      for (let k = 0; k < 4; k++) { const y0 = Y + hgt * (0.16 + 0.2 * k); cone(X, Z, y0, rr * (1 - 0.2 * k), hgt * 0.38, k % 2 ? green2 : green); cone(X, Z, y0 + hgt * 0.09, rr * (1 - 0.2 * k) * 0.8, hgt * 0.3, snow); }
    } else {
      prism(new V3(X, Y, Z), new V3(X, Y + hgt * 0.62, Z), 0.26);
      for (let k = 0; k < 5; k++) { const a = R() * 6.28, L = hgt * (0.3 + 0.1 * R()), yb = Y + hgt * (0.38 + 0.08 * k); prism(new V3(X, yb, Z), new V3(X + L * 0.55 * Math.cos(a), yb + L * 0.6, Z + L * 0.55 * Math.sin(a)), 0.11, 4); }
    }
  }
  return n;
}

function buildPlowBanks(acc) {
  const crest = C('#EEF2F7'), slope = C('#D5DEE7'), outer = C('#C3CEDA');
  const STEPZ = 2.0;
  for (const r of SCENE.roads) {
    const pts = r.pts; const samples = [];
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(L / STEPZ));
      for (let i = 0; i < n; i++) { const t = i / n; samples.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / L, (b[1] - a[1]) / L]); }
    }
    const last = pts[pts.length - 1], prev = pts[pts.length - 2]; const Ll = Math.hypot(last[0] - prev[0], last[1] - prev[1]); samples.push([last[0], last[1], (last[0] - prev[0]) / Ll, (last[1] - prev[1]) / Ll]);
    const prof = [[4.05, 0.0], [4.55, 0.5], [5.05, 0.56], [6.1, 0.0]];
    for (const side of [-1, 1]) {
      const rows = samples.map(([x, z, dx, dz]) => { const nx = -dz * side, nz = dx * side; return prof.map(([o, h]) => { const px = x + nx * o, pz = z + nz * o; return P(px, pz, hData(px, pz) + h - (h === 0 ? 0.03 : 0)); }); });
      for (let i = 0; i < rows.length - 1; i++) {
        const A = rows[i], B = rows[i + 1];
        if (Math.hypot(samples[i][0] - CX, samples[i][1] - CZ) > 118 && Math.hypot(samples[i + 1][0] - CX, samples[i + 1][1] - CZ) > 118) continue;
        acc.quad(A[0], B[0], B[1], A[1], slope);
        acc.quad(A[1], B[1], B[2], A[2], crest);
        acc.quad(A[2], B[2], B[3], A[3], outer);
      }
    }
  }
}

function buildRoadProps(acc) {
  const yellow = C('#D2AE3C'), pole = C('#4A3A2E');
  const zA = Math.max(phillips[0][1], CZ - 115), zB = Math.min(phillips[phillips.length - 1][1], CZ + 115);
  for (let z = zA; z < zB; z += 7) {
    const za = z, zb = z + 3, xa = roadX(za), xb = roadX(zb);
    for (const off of [-0.14, 0.14]) acc.quad(P(xa + off - 0.06, za, hData(xa, za) + 0.03), P(xa + off + 0.06, za, hData(xa, za) + 0.03), P(xb + off + 0.06, zb, hData(xb, zb) + 0.03), P(xb + off - 0.06, zb, hData(xb, zb) + 0.03), yellow);
  }
  for (let z = zA + 6; z < zB; z += 34) {
    const x = roadX(z) + 8.6, y = hData(x, z), a = P(x, z, y);
    for (let k = 0; k < 6; k++) { const a0 = (2 * Math.PI * k) / 6, a1 = (2 * Math.PI * (k + 1)) / 6, r = 0.15;
      acc.quad(a.clone().add(new V3(r * Math.cos(a0), 0, r * Math.sin(a0))), a.clone().add(new V3(r * Math.cos(a1), 0, r * Math.sin(a1))), a.clone().add(new V3(r * 0.75 * Math.cos(a1), 8.2, r * 0.75 * Math.sin(a1))), a.clone().add(new V3(r * 0.75 * Math.cos(a0), 8.2, r * 0.75 * Math.sin(a0))), pole); }
    const c = a.clone().add(new V3(0, 7.4, 0));
    acc.quad(c.clone().add(new V3(-1.2, 0, -0.07)), c.clone().add(new V3(1.2, 0, -0.07)), c.clone().add(new V3(1.2, 0.14, -0.07)), c.clone().add(new V3(-1.2, 0.14, -0.07)), pole);
    acc.quad(c.clone().add(new V3(-1.2, 0.14, -0.07)), c.clone().add(new V3(1.2, 0.14, -0.07)), c.clone().add(new V3(1.2, 0.14, 0.07)), c.clone().add(new V3(-1.2, 0.14, 0.07)), pole);
    TREE_COLLIDERS.push({ x: a.x, z: a.z, r: 0.3 });
  }
}

const WARM = new THREE.Color('#F2B35E');
function glowTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,226,170,0.95)'); gr.addColorStop(0.25, 'rgba(242,179,94,0.55)'); gr.addColorStop(1, 'rgba(242,179,94,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function poolTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(242,179,94,0.55)'); gr.addColorStop(0.5, 'rgba(242,179,94,0.22)'); gr.addColorStop(1, 'rgba(242,179,94,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function warmPane(corners, haloAt, haloSize, pool) {
  const g = new THREE.BufferGeometry(); const [a, b, c, d] = corners;
  g.setAttribute('position', new THREE.Float32BufferAttribute([a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z], 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: WARM, side: THREE.DoubleSide, fog: true })); scene.add(m);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true }));
  halo.position.copy(haloAt); halo.scale.setScalar(haloSize); scene.add(halo);
  if (pool) { const pm = new THREE.Mesh(new THREE.PlaneGeometry(pool.r * 2, pool.r * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true })); pm.position.copy(pool.at); scene.add(pm); }
}
let glowTex = null, poolTex = null;
function houseBy(x, z) { return HOUSES.find((hb) => Math.abs(hb.h[0] - x) < 0.2 && Math.abs(hb.h[1] - z) < 0.2); }
function addWarmLights() {
  glowTex = glowTexture(); poolTex = poolTexture();
  // guiding porch light up the road ahead: east-facing wall of the house on the west side of the main road
  const g1 = houseBy(181.6, 204.1);
  if (g1) {
    const [x, z, w, d] = g1.h; const wx = x + w + 0.06, wz = z + d / 2, y0 = g1.gmin + 1.9;
    warmPane([P(wx, wz - 0.16, y0), P(wx, wz + 0.16, y0), P(wx, wz + 0.16, y0 + 0.34), P(wx, wz - 0.16, y0 + 0.34)], P(wx + 0.25, wz, y0 + 0.17), 1.9,
      { at: P(wx + 1.6, wz, groundY(wx + 1.6 - CX, wz - CZ) + 0.04), r: 3.2 });
    const fx = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.4), new THREE.MeshLambertMaterial({ color: '#2A2622' })); fx.position.copy(P(wx + 0.02, wz, y0 + 0.17)); scene.add(fx);
    A1.porch = [wx - CX, wz - CZ];
  }
  const win2 = (hb, fx) => { if (!hb) return; const [x, z, w, d] = hb.h; const wx = x + w * fx, sz = z + d + 0.07, base = hb.gmin - 0.35;
    warmPane([P(wx - 0.6, sz, base + 1.5), P(wx + 0.6, sz, base + 1.5), P(wx + 0.6, sz, base + 3.0), P(wx - 0.6, sz, base + 3.0)], P(wx, sz + 0.2, base + 2.25), 3.0, null); };
  win2(houseBy(184.6, 187.6), 0.5);
  win2(houseBy(226.6, 222.1), 0.5);
}

function buildWorld() {
  buildTerrain();
  const acc = new Acc(); buildHouses(acc); addWarmLights(); const nTrees = buildTrees(acc); buildRoadProps(acc); buildPlowBanks(acc);
  const m = acc.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  m.castShadow = true; m.receiveShadow = true; scene.add(m);
  A1.worldTris = acc.p.length / 9; A1.trees = nTrees;
}

// ---------------------------------------------------------------- falling snow
let snow = null;
function buildSnow(count) {
  if (snow) { scene.remove(snow.points); snow.points.geometry.dispose(); }
  const cv = document.createElement('canvas'); cv.width = cv.height = 32; const g = cv.getContext('2d'); const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const pos = new Float32Array(count * 3), spd = new Float32Array(count); const R = rng(5);
  for (let i = 0; i < count; i++) { pos[i * 3] = (R() - 0.5) * 50; pos[i * 3 + 1] = R() * 22; pos[i * 3 + 2] = (R() - 0.5) * 50; spd[i] = 0.7 + R() * 0.9; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ size: 0.07, map: tex, transparent: true, depthWrite: false, color: 0xffffff, fog: true });
  const points = new THREE.Points(geo, mat); points.frustumCulled = false; scene.add(points); snow = { points, pos, spd, count };
}
function updateSnow(dt, t) {
  const { pos, spd, count } = snow; const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
  for (let i = 0; i < count; i++) { const k = i * 3;
    pos[k + 1] -= spd[i] * dt; pos[k] += Math.sin(t * 0.7 + i) * 0.25 * dt + 0.35 * dt; pos[k + 2] += Math.cos(t * 0.5 + i * 1.3) * 0.2 * dt;
    if (pos[k + 1] < cy - 8) pos[k + 1] += 22; else if (pos[k + 1] > cy + 14) pos[k + 1] -= 22;
    if (pos[k] < cx - 25) pos[k] += 50; else if (pos[k] > cx + 25) pos[k] -= 50;
    if (pos[k + 2] < cz - 25) pos[k + 2] += 50; else if (pos[k + 2] > cz + 25) pos[k + 2] -= 50; }
  snow.points.geometry.attributes.position.needsUpdate = true;
}

// ---------------------------------------------------------------- characters: procedural animation on the MakeHuman game_engine rig
const _a = new V3(), _b = new V3(), _q1 = new Q(), _q2 = new Q(), _q3 = new Q();
const conv = (x, y, z) => new V3(x, z, -y); // Blender armature dirs (poses.py) -> model space (+Z forward, +X = character's left)
function prepRig(root) {
  const skinned = []; root.traverse((o) => { if (o.isSkinnedMesh) { skinned.push(o); o.frustumCulled = false; o.castShadow = true; } });
  const B = {}; for (const b of skinned[0].skeleton.bones) B[b.name] = b;
  const rest = {}; for (const k in B) rest[k] = B[k].quaternion.clone();
  const restPos = {}; for (const k in B) restPos[k] = B[k].position.clone();
  const len = {}; for (const k in B) { const ch = B[k].children.find((c) => c.isBone); if (ch) len[k] = ch.position.length(); }
  return { root, skinned, B, rest, restPos, len };
}
function resetRig(rig) { for (const k in rig.B) { rig.B[k].quaternion.copy(rig.rest[k]); if (rig.restPos) rig.B[k].position.copy(rig.restPos[k]); } }
function pointW(bone, dirW) {
  bone.updateWorldMatrix(true, false); bone.getWorldQuaternion(_q1);
  _a.set(0, 1, 0).applyQuaternion(_q1); _b.copy(dirW).normalize();
  _q2.setFromUnitVectors(_a, _b).multiply(_q1);
  bone.parent.getWorldQuaternion(_q3); bone.quaternion.copy(_q3.invert().multiply(_q2)); bone.updateMatrixWorld(true);
}
function pointM(ch, name, dM) { const b = ch.rig.B[name]; if (b) pointW(b, dM.clone().applyQuaternion(ch.group.quaternion)); }
function rotLocal(ch, name, axis, ang) { const b = ch.rig.B[name]; if (b) { b.quaternion.multiply(_q1.setFromAxisAngle(axis, ang)); b.updateMatrixWorld(true); } }
function rollUp(ch, name, upW) { // twist a bone about its own Y so its local Z points as close to upW as possible
  const b = ch.rig.B[name]; b.updateWorldMatrix(true, false); b.getWorldQuaternion(_q1);
  const y = new V3(0, 1, 0).applyQuaternion(_q1), z = new V3(0, 0, 1).applyQuaternion(_q1);
  const u = upW.clone().addScaledVector(y, -upW.dot(y)).normalize(); let ang = Math.acos(clamp(z.dot(u), -1, 1)); if (new V3().crossVectors(z, u).dot(y) < 0) ang = -ang;
  b.quaternion.multiply(_q2.setFromAxisAngle(new V3(0, 1, 0), ang)); b.updateMatrixWorld(true);
}
function ik(ch, up, lo, Tm, poleM) {
  const B = ch.rig.B; const S = B[up].getWorldPosition(new V3()); const l1 = ch.rig.len[up], l2 = ch.rig.len[lo];
  const T = ch.group.localToWorld(Tm.clone()); const d = Math.min(T.distanceTo(S), l1 + l2 - 1e-3); const u = T.clone().sub(S).normalize();
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const p = ch.group.localToWorld(poleM.clone()).sub(S); p.addScaledVector(u, -p.dot(u)).normalize();
  const E = S.clone().addScaledVector(u, a).addScaledVector(p, h);
  pointW(B[up], E.clone().sub(S)); pointW(B[lo], T.clone().sub(E));
}
const XAX = new V3(1, 0, 0), ZAX = new V3(0, 0, 1);
function curl(ch, s, amt, thumb) {
  for (const f of ['index', 'middle', 'ring', 'pinky']) for (const [k, a] of [[1, 55], [2, 70], [3, 45]]) { const b = ch.rig.B[f + '_0' + k + '_' + s]; if (b) b.quaternion.multiply(_q1.setFromAxisAngle(XAX, (a * amt * Math.PI) / 180)); }
  for (const k of [2, 3]) { const b = ch.rig.B['thumb_0' + k + '_' + s]; if (b) b.quaternion.multiply(_q1.setFromAxisAngle(XAX, (25 * thumb * Math.PI) / 180)); }
}
const FWD = new V3(0, 0, 1), DOWN = new V3(0, -1, 0), LEFT = new V3(1, 0, 0);
const dirFD = (ang, lat = 0) => DOWN.clone().multiplyScalar(Math.cos(ang)).addScaledVector(FWD, Math.sin(ang)).addScaledVector(LEFT, lat);
function poseLegs(ch, ph, walk, run, zombie) {
  for (const [s, sg, off] of [['l', 1, 0], ['r', -1, Math.PI]]) {
    const A = zombie ? 0.3 * walk : 0.36 * walk + 0.34 * run;
    const sw = Math.sin(ph + off) * A;
    let k = 0.06 + (zombie ? 0.25 : 0.5 * walk + 0.75 * run) * Math.max(0, Math.cos(ph + off)) + 0.7 * run * Math.max(0, -Math.sin(ph + off));
    pointM(ch, 'thigh_' + s, dirFD(sw, sg * (zombie ? 0.08 : 0.03)));
    pointM(ch, 'calf_' + s, dirFD(sw - k, sg * 0.02));
    pointM(ch, 'foot_' + s, conv(0, -0.95, -0.3).add(new V3(0, -0.35 * Math.max(0, -Math.sin(ph + off)) * (walk + run), 0)));
  }
}
function poseArmsWalk(ch, ph, walk, run, idleT) {
  for (const [s, sg, off] of [['l', 1, 0], ['r', -1, Math.PI]]) {
    const a = -Math.sin(ph + off) * (0.28 * walk + 0.45 * run) + Math.sin(idleT * 1.6) * 0.015;
    const e = 0.18 + 0.25 * walk + 1.05 * run;
    pointM(ch, 'upperarm_' + s, dirFD(a, sg * 0.2)); pointM(ch, 'lowerarm_' + s, dirFD(a + e, sg * 0.1)); pointM(ch, 'hand_' + s, dirFD(a + e * 0.9, sg * 0.06));
  }
}
function crouchPelvis(ch, dy, sideX = 0) {
  const b = ch.rig.B.pelvis; if (!b || !ch.rig.restPos) return;
  b.position.copy(ch.rig.restPos.pelvis);
  b.parent.updateWorldMatrix(true, false);
  const inv = b.parent.getWorldQuaternion(new Q()).invert();
  b.position.add(new V3(sideX, -dy, 0).applyQuaternion(inv)); b.updateMatrixWorld(true);
}
function limitReach(ch, up, lo, target, maxFrac) {
  const hip = ch.group.worldToLocal(ch.rig.B[up].getWorldPosition(new V3()));
  const maxD = (ch.rig.len[up] + ch.rig.len[lo]) * maxFrac;
  const delta = target.clone().sub(hip); const d = delta.length();
  if (d > maxD && d > 1e-5) target.copy(hip).addScaledVector(delta, maxD / d);
  return target;
}
function posePlayerLegs(ch, ph, loco, run, fwd, side, plant, aim) {
  const move = clamp(loco, 0, 1) * (1 - 0.92 * plant);
  const fwdW = clamp(fwd, -1, 1), sideW = clamp(side, -1, 1);
  const back = fwdW < -0.12 ? 1 : 0;
  const fwdAmt = Math.abs(fwdW), sideAmt = Math.abs(sideW);
  const lateral = sideAmt > fwdAmt + 0.08;
  const stride = (lateral ? 0.14 : 0.54 + 0.28 * run) * move * (back ? 0.94 : 1) * Math.max(lateral ? 0.35 : 0.30, fwdAmt);
  const liftH = (lateral ? 0.22 + 0.10 * run : 0.28 + 0.22 * run) * move;
  const stance = 0.14 + 0.03 * plant + (lateral ? 0.04 : 0.02) * sideAmt * move + 0.02 * aim;
  const reach = move > 0.12 ? (lateral ? 0.85 : 0.80) - 0.04 * run : 0.95;
  for (const [s, sg, off] of [['l', 1, 0], ['r', -1, Math.PI]]) {
    const swing = Math.sin(ph + off);
    const lift = Math.max(0, Math.cos(ph + off));
    const lead = sideW === 0 ? 0.5 : (sg * sideW > 0 ? 1 : 0.18);
    const z = lateral
      ? 0.03 + swing * 0.06 * move
      : (back ? -1 : 1) * swing * stride + 0.04 * move + 0.02;
    const x = lateral
      ? sg * stance + sideW * (0.12 + 0.34 * lift * lead + 0.10 * (1 - lift) * (1 - lead) + 0.06 * Math.max(0, swing)) * move
      : sg * (stance + 0.04 * lift * move);
    const y = 0.062 + lift * liftH * (lateral && lead < 0.5 ? 0.62 : 1);
    const foot = limitReach(ch, 'thigh_' + s, 'calf_' + s, new V3(x, y, z), reach);
    const pole = new V3(sg * (0.36 + 0.14 * lift * move + 0.16 * sideAmt * move), 0.38, 0.58 + 0.12 * (1 - lift) * move);
    ik(ch, 'thigh_' + s, 'calf_' + s, foot, pole);
    const pitch = -0.04 + 0.58 * lift * move - 0.18 * (1 - lift) * move + 0.05 * plant;
    pointM(ch, 'foot_' + s, conv(sg * 0.04 + sideW * 0.12 * lift * move, -0.74, pitch));
  }
}
function posePlayerArms(ch, ph, loco, run, fwd, side, idleT, plant) {
  const move = clamp(loco, 0, 1) * (1 - 0.75 * plant);
  const swingAmp = (0.50 + 0.28 * run) * move * (0.72 + 0.28 * Math.max(Math.abs(fwd), 0.82 * Math.abs(side)));
  const breathe = Math.sin(idleT * 1.5) * 0.014 * (1 - move);
  for (const [s, sg, off] of [['l', 1, 0], ['r', -1, Math.PI]]) {
    const swing = -Math.sin(ph + off) * (fwd < -0.12 ? -0.90 : 1);
    const fwdHand = Math.max(0, swing), backHand = Math.max(0, -swing);
    const hand = new V3(
      sg * (0.25 + 0.02 * (1 - move) + 0.13 * backHand * move + 0.07 * fwdHand * move + 0.05 * Math.abs(side) * move),
      1.04 + breathe + 0.17 * fwdHand * move + 0.11 * run * move - 0.07 * backHand * move,
      0.02 + swing * swingAmp
    );
    const pole = new V3(sg * (0.52 + 0.12 * backHand * move + 0.06 * move), 1.12 - 0.05 * run * move, -0.08 - 0.22 * backHand * move - 0.10 * run * move);
    rotLocal(ch, 'clavicle_' + s, ZAX, sg * (0.06 + 0.06 * move + 0.05 * backHand * move));
    ik(ch, 'upperarm_' + s, 'lowerarm_' + s, limitReach(ch, 'upperarm_' + s, 'lowerarm_' + s, hand, 0.86), pole);
    const elbow = ch.group.worldToLocal(ch.rig.B['lowerarm_' + s].getWorldPosition(new V3()));
    pointM(ch, 'hand_' + s, hand.clone().sub(elbow).normalize());
  }
}
function ikLegWorld(ch, side, worldT) {
  const up = 'thigh_' + side, lo = 'calf_' + side;
  if (!ch.rig.B[up] || !ch.rig.B[lo]) return;
  const localT = ch.group.worldToLocal(worldT.clone());
  const pole = new V3(side === 'l' ? 0.18 : -0.18, 0.55, 0.42);
  ik(ch, up, lo, localT, pole);
}
const UPPER = ['spine_02', 'spine_03', 'neck_01', 'head', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'upperarm_r', 'lowerarm_l', 'lowerarm_r', 'hand_l', 'hand_r'];
const BLADE = -0.18; // about 10 degrees off the aim line: the torso is turned toward the reticle so both arms and the pistol read // body turned left of the aim line so the gun arm reads from the over-shoulder camera
const YAX = new V3(0, 1, 0);
function poseAim(ch, pitch) {
  const qp = new Q().setFromAxisAngle(YAX, -BLADE).multiply(new Q().setFromAxisAngle(XAX, -pitch)), piv = new V3(0, 1.38, 0);
  const rp = (v) => v.clone().sub(piv).applyQuaternion(qp).add(piv);
  rotLocal(ch, 'spine_02', ZAX, (-6 * Math.PI) / 180);
  rotLocal(ch, 'spine_03', XAX, -pitch * 0.35);
  ik(ch, 'upperarm_r', 'lowerarm_r', rp(conv(-0.035, -0.5, 1.405)), conv(-0.6, -0.1, 0.9));
  pointM(ch, 'hand_r', conv(0.02, -1, 0.03).applyQuaternion(qp)); rollUp(ch, 'hand_r', new V3(0, 1, 0).applyQuaternion(qp).applyQuaternion(ch.group.quaternion));
  ik(ch, 'upperarm_l', 'lowerarm_l', rp(conv(0.005, -0.47, 1.385)), conv(0.7, -0.1, 0.9));
  pointM(ch, 'hand_l', conv(-0.55, -0.8, -0.05).applyQuaternion(qp));
  rotLocal(ch, 'neck_01', XAX, -pitch * 0.3); rotLocal(ch, 'neck_01', YAX, -BLADE * 0.45); rotLocal(ch, 'head', YAX, -BLADE * 0.4);
}
function groundRig(ch) { // keep the lowest foot point on the ground
  let m = 1e9; for (const n of ['ball_l', 'ball_r', 'foot_l', 'foot_r']) { const b = ch.rig.B[n]; if (!b) continue; b.getWorldPosition(_a); m = Math.min(m, _a.y - ch.group.position.y); }
  return ch.restMin - m;
}
function initCharacter(group, rig) {
  group.updateMatrixWorld(true); let m = 1e9;
  for (const n of ['ball_l', 'ball_r', 'foot_l', 'foot_r']) { const b = rig.B[n]; if (!b) continue; b.getWorldPosition(_a); m = Math.min(m, _a.y - group.position.y); }
  return m;
}

// ---------------------------------------------------------------- assets
const loader = new GLTFLoader();
const parseGLB = (buf) => new Promise((res, rej) => loader.parse(buf, '', res, rej));
async function survivorBuffer() {
  if (A1.droppedGLB) return A1.droppedGLB;
  if (location.protocol.startsWith('http')) { try { const r = await fetch('character/survivor.glb?v=1'); if (r.ok) { A1.charSource = 'character/survivor.glb (http)'; return await r.arrayBuffer(); } } catch (e) {} }
  if (window.A1_SURVIVOR_GLB_B64) { A1.charSource = 'character/survivor.glb.js (embedded)'; return b64ToBuf(window.A1_SURVIVOR_GLB_B64); }
  throw new Error('Character file missing. Expected character/survivor.glb.js next to index.html.');
}

const player = { group: new THREE.Group(), rig: null, restMin: 0, pos: new V3(), vel: new V3(), heading: Math.PI, hp: 100, ammo: 12, reserve: 48, reloadT: 0, ph: 0, idleT: 0, aimT: 0, fireCd: 0, raiseT: 0, speed: 0, alive: true, groundOff: 0, locoF: 0, locoS: 0, plant: 0, footLock: null, footSide: 'l' };
scene.add(player.group);
let pistolMesh = null, holsterMesh = null;
async function loadPlayer(buf) {
  const gl = await parseGLB(buf);
  if (player.model) player.group.remove(player.model);
  player.model = gl.scene; player.group.add(gl.scene);
  player.rig = prepRig(gl.scene);
  pistolMesh = null; holsterMesh = null; let tris = 0;
  gl.scene.traverse((o) => {
    if (o.isMesh) { tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; o.castShadow = true;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) { if (m.transparent && m.map && /hair/i.test(m.name)) { m.alphaTest = 0.35; m.transparent = false; m.depthWrite = true; m.alphaToCoverage = true; m.needsUpdate = true; } if (m.envMapIntensity !== undefined) m.envMapIntensity = 0; } }
    if (/^Pistol/i.test(o.name)) pistolMesh = o; if (/^HolsterPistol|^HolsterGrip/i.test(o.name)) holsterMesh = holsterMesh || o;
  });
  A1.playerTris = Math.round(tris);
  const q = player.group.quaternion.clone(), p = player.group.position.clone(); player.group.quaternion.identity(); player.group.position.set(0, 0, 0);
  resetRig(player.rig); player.restMin = initCharacter(player.group, player.rig); player.group.quaternion.copy(q); player.group.position.copy(p);
}

let zombieProto = null; const zombies = [];
async function loadZombieProto() {
  const gl = await parseGLB(await (await fetch('character/zombie.glb?v=1')).arrayBuffer()); zombieProto = gl.scene;
  zombieProto.traverse((o) => { if (o.isMesh) { const m = o.material; const n = new THREE.MeshLambertMaterial({ color: m.color }); o.material = n; } });
}
function spawnPoints() { // road samples to spawn on
  const pts = []; for (const r of SCENE.roads) for (let k = 0; k < r.pts.length - 1; k++) { const a = r.pts[k], b = r.pts[k + 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s < L; s += 4) { const t = s / L; const X = a[0] + (b[0] - a[0]) * t - CX, Z = a[1] + (b[1] - a[1]) * t - CZ; if (Math.hypot(X, Z) < BOUND_R - 5) pts.push([X, Z]); } }
  return pts;
}
let SPAWNS = [];
function makeZombie(i) {
  const model = skClone(zombieProto); const group = new THREE.Group(); group.add(model); group.rotation.order = 'YXZ'; scene.add(group);
  const s = 0.94 + 0.05 * (i % 3); model.scale.setScalar(s);
  const rig = prepRig(model); model.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); } });
  const z = { group, model, rig, restMin: 0, pos: new V3(), heading: 0, hp: 2, ph: Math.random() * 6, speed: 0.5 + Math.random() * 0.35, state: 'walk', deadT: 0, attackT: 0, flinch: 0, seed: i, reach: i % 2 };
  z.restMin = initCharacter(group, rig); zombies.push(z); return z;
}
function placeZombie(z, X, Z) {
  z.pos.set(X, groundY(X, Z), Z); z.hp = 2; z.state = 'walk'; z.deadT = 0; z.attackT = 0; z.flinch = 0; z.group.rotation.set(0, 0, 0); z.group.visible = true;
  z.heading = Math.atan2(player.pos.x - X, player.pos.z - Z); z.speed = (0.26 + Math.random() * 0.12) * difficulty();
  z.model.traverse((o) => { if (o.isMesh) { o.material.transparent = false; o.material.opacity = 1; } });
}
function difficulty() { return 1 + 0.45 * clamp(A1.kills / 6, 0, 1); } // opening is slow; full pace after 6 kills
function activeTarget() { return 4 + Math.min(4, Math.floor(A1.kills / 2)); } // 4 zombies at the start, up to 8
function respawnZombie(z) {
  z.waiting = false;
  for (let tries = 0; tries < 60; tries++) { const p = SPAWNS[(Math.random() * SPAWNS.length) | 0]; const d = Math.hypot(p[0] - player.pos.x, p[1] - player.pos.z); if (d > 30 && d < 65) { placeZombie(z, p[0] + (Math.random() - 0.5) * 3, p[1] + (Math.random() - 0.5) * 3); return; } }
  placeZombie(z, player.pos.x + 40, player.pos.z - 40);
}

// ---------------------------------------------------------------- input
const keys = {}; let mouseDX = 0, mouseDY = 0, mouseAim = false, wantFire = false, wantReload = false, locked = false;
addEventListener('keydown', (e) => { keys[e.code] = true; if (e.code === 'KeyR') wantReload = true; if (e.code === 'KeyF') toggleFps(); if (e.code === 'KeyG') cycleQuality(); if (e.code === 'Enter' && (A1.state === 'start' || A1.state === 'over' || A1.state === 'paused')) startGame(); if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); });
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouseAim = false; });
canvas.addEventListener('contextmenu', (e) => e.preventDefault()); document.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('mousedown', (e) => {
  if (TOUCH.supported && TOUCH.recentTouch()) return;
  if (A1.state !== 'play') return;
  if (!locked && canvas.requestPointerLock) { try { const r = canvas.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (err) {} }
  if (e.button === 0) wantFire = true; if (e.button === 2) mouseAim = true;
});
addEventListener('mouseup', (e) => { if (e.button === 2) mouseAim = false; });
let lockAt = 0;
addEventListener('mousemove', (e) => { if (!locked || performance.now() - lockAt < 150) return; mouseDX += clamp(e.movementX || 0, -150, 150); mouseDY += clamp(e.movementY || 0, -150, 150); });
document.addEventListener('pointerlockchange', () => { locked = document.pointerLockElement === canvas; lockAt = performance.now(); mouseDX = mouseDY = 0; if (!locked && A1.state === 'play' && A1.everLocked) pauseGame(); if (locked) A1.everLocked = true; });
// drag a new character .glb onto the window to try it live
addEventListener('dragover', (e) => e.preventDefault());
addEventListener('drop', async (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (!f || !/\.glb$/i.test(f.name)) return; const buf = await f.arrayBuffer(); try { A1.droppedGLB = buf; await loadPlayer(buf); A1.charSource = 'dropped: ' + f.name; toast('Character loaded: ' + f.name); } catch (err) { toast('Could not load that .glb'); } });
let padPrev = {};
function readPad() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : []; let gp = null; for (const p of pads) if (p && p.connected) { gp = p; break; }
  A1.pad = gp ? gp.id : null; if (!gp) return null;
  const dz = (v) => (Math.abs(v) < 0.15 ? 0 : (v - Math.sign(v) * 0.15) / 0.85);
  const btn = (i) => (gp.buttons[i] ? gp.buttons[i].value > 0.4 || gp.buttons[i].pressed : false);
  const out = { mx: dz(gp.axes[0] || 0), my: dz(gp.axes[1] || 0), lx: dz(gp.axes[2] || 0), ly: dz(gp.axes[3] || 0), fire: btn(7), aim: btn(6), reload: btn(2), run: btn(4) || btn(10), start: btn(9) || btn(0) };
  const edge = (k) => out[k] && !padPrev[k]; out.fireEdge = edge('fire'); out.reloadEdge = edge('reload'); out.startEdge = edge('start');
  padPrev = { fire: out.fire, reload: out.reload, start: out.start }; return out;
}

// ---------------------------------------------------------------- HUD + effects
const hud = { hpFill: $('hpFill'), hpNum: $('hpNum'), ammo: $('ammoNum'), reserve: $('ammoRes'), kills: $('kills'), elev: $('elev'), reticle: $('reticle'), hit: $('hitmark'), dmg: $('dmg'), reload: $('reloadMsg'), fps: $('fps') };
let hudCache = {};
function setText(el, key, v) { if (hudCache[key] !== v) { hudCache[key] = v; el.textContent = v; } }
function toast(msg) { const t = $('toast'); t.textContent = msg; t.style.opacity = 1; clearTimeout(toast.h); toast.h = setTimeout(() => (t.style.opacity = 0), 2200); }
const tracer = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new V3(), new V3()]), new THREE.LineBasicMaterial({ color: 0xffe3a0, transparent: true, opacity: 0.9, fog: false }));
tracer.frustumCulled = false; tracer.visible = false; scene.add(tracer);
function spriteTex(inner, outer) { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; }
const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex('rgba(255,240,200,1)', 'rgba(255,160,40,0)'), blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
flash.scale.setScalar(0.28); flash.visible = false; scene.add(flash);
const flashLight = new THREE.PointLight(0xffc070, 0, 5, 2); scene.add(flashLight);
const puffs = []; const puffMat = new THREE.SpriteMaterial({ map: spriteTex('rgba(70,10,8,0.95)', 'rgba(70,10,8,0)'), depthWrite: false, transparent: true });
for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(puffMat.clone()); s.visible = false; scene.add(s); puffs.push({ s, t: 0, v: new V3() }); }
function bloodAt(p) { for (let k = 0; k < 4; k++) { const pf = puffs.find((x) => !x.s.visible) || puffs[0]; pf.s.visible = true; pf.t = 0; pf.s.position.copy(p); pf.v.set((Math.random() - 0.5) * 1.2, Math.random() * 1.2, (Math.random() - 0.5) * 1.2); pf.s.scale.setScalar(0.12); } }
let tracerT = 0, flashT = 0, hitT = 0, dmgT = 0;

// ---------------------------------------------------------------- camera
const cam = { yaw: 0, pitch: -0.08, dist: 3.4, follow: new V3(), followVel: new V3(), followReady: false };
function dampAxis(cur, tgt, vel, dt, smoothTime) {
  const omega = 2 / Math.max(0.0001, smoothTime);
  const x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = cur - tgt;
  const temp = (vel + omega * change) * dt;
  const nextVel = (vel - omega * temp) * exp;
  return [tgt + (change + temp) * exp, nextVel];
}
function camForward(out) { return out.set(-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), -Math.cos(cam.yaw) * Math.cos(cam.pitch)); }
function rayAABB(o, d, b, tMax) { let t0 = 0, t1 = tMax; for (const [oa, da, mn, mx] of [[o.x, d.x, b.minX, b.maxX], [o.y, d.y, b.minY, b.maxY], [o.z, d.z, b.minZ, b.maxZ]]) { if (Math.abs(da) < 1e-8) { if (oa < mn || oa > mx) return Infinity; continue; } let a = (mn - oa) / da, c = (mx - oa) / da; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) return Infinity; } return t0; }
function fovFix(v) { const asp = camera.aspect; return asp >= 1.3 ? v : (2 * Math.atan(Math.tan((v * Math.PI) / 360) * 1.3 / asp) * 180) / Math.PI; }
const PORTRAIT_TILT = 0.045;
const IPAD_LAND_AIM_K = 0.66;
function camForwardTilt(out, extra) { const p = cam.pitch - extra; return out.set(-Math.sin(cam.yaw) * Math.cos(p), Math.sin(p), -Math.cos(cam.yaw) * Math.cos(p)); }
function updateCamera(dt) {
  const a = player.aimT; const f = camForward(new V3());
  const right = new V3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
  const portrait = TOUCH.supported && camera.aspect < 1;
  if (!cam.followReady || dt <= 0) { cam.follow.copy(player.pos); cam.followVel.set(0, 0, 0); cam.followReady = true; }
  else {
    const st = 0.11;
    let nx, nvx, ny, nvy, nz, nvz;
    [nx, nvx] = dampAxis(cam.follow.x, player.pos.x, cam.followVel.x, dt, st);
    [ny, nvy] = dampAxis(cam.follow.y, player.pos.y, cam.followVel.y, dt, st);
    [nz, nvz] = dampAxis(cam.follow.z, player.pos.z, cam.followVel.z, dt, st);
    cam.follow.set(nx, ny, nz); cam.followVel.set(nvx, nvy, nvz);
  }
  const tgt = cam.follow.clone().add(new V3(0, lerp(1.62, 1.5, a), 0)).addScaledVector(right, lerp(0.45, 1.35, a) * (portrait ? 0.56 : (TOUCH.supported && camera.aspect < 1.8 ? lerp(1, IPAD_LAND_AIM_K, a) : 1)));
  let dist = lerp(3.4, 2.5, a);
  for (const hb of HOUSES) { const t = rayAABB(tgt, f.clone().negate(), hb, dist); if (t < dist) dist = Math.max(0.6, t - 0.25); }
  cam.curDist = dist; camera.position.copy(tgt).addScaledVector(f, -dist);
  const gy = groundY(camera.position.x, camera.position.z) + 0.35; if (camera.position.y < gy) camera.position.y = gy;
  const fv = portrait ? camForwardTilt(new V3(), PORTRAIT_TILT) : f;
  camera.lookAt(camera.position.clone().add(fv));
  const fov = fovFix(lerp(62, 50, a)); if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

// ---------------------------------------------------------------- game flow
function resetGame() {
  TOUCH.reset();
  const sx = roadX(219) - 2.6, sz = 219; player.pos.set(sx - CX, hData(sx, sz), sz - CZ); player.hp = 100; player.ammo = 12; player.reserve = 48; player.reloadT = 0; player.alive = true; player.heading = Math.PI; player.speed = 0;
  player.vel.set(0, 0, 0); player.locoF = 0; player.locoS = 0; player.plant = 0; player.footLock = null;
  cam.yaw = 0; cam.pitch = -0.15; cam.followReady = false; // chase camera tilted down about 4 degrees (Canvas note)
  A1.kills = 0; A1.shots = 0; A1.hits = 0; A1.time = 0;
  // opening wave: 4 zombies spread out along the road, the rest wait until kills ramp the wave up
  const starts = [[204.5, 181], [211.5, 166], [200.5, 152], [219, 190]];
  zombies.forEach((z, i) => { z.waiting = false; if (i < starts.length) { const [x, zz] = starts[i]; placeZombie(z, x - CX, zz - CZ); } else { placeZombie(z, 0, 0); z.waiting = true; z.state = 'dead'; z.deadT = 6; z.group.visible = false; } });
  A1.opening = zombies.map((z) => +z.pos.distanceTo(player.pos).toFixed(1));
}
function startGame() {
  if (!A1.ready) return; if (A1.state === 'over' || A1.state === 'start') resetGame();
  A1.state = 'play'; $('overlay').classList.add('hidden'); $('pause').classList.add('hidden'); $('over').classList.add('hidden');
  if (canvas.requestPointerLock) { try { const r = canvas.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
}
function pauseGame() { A1.state = 'paused'; $('pause').classList.remove('hidden'); }
function gameOver() { A1.state = 'over'; player.alive = false; if (document.exitPointerLock) document.exitPointerLock(); $('overKills').textContent = A1.kills; $('overTime').textContent = Math.floor(A1.time) + ' s'; $('over').classList.remove('hidden'); }
$('startBtn').addEventListener('click', startGame); $('resumeBtn').addEventListener('click', startGame); $('restartBtn').addEventListener('click', startGame);

// quality
const QUALITY = TOUCH.supported ? { low: { pr: 1, shadow: 0, snow: 900 }, medium: { pr: 2, shadow: 1024, snow: 1600 }, high: { pr: 2, shadow: 2048, snow: 2600 } } : { low: { pr: 0.75, shadow: 0, snow: 1200 }, medium: { pr: 1, shadow: 1024, snow: 2500 }, high: { pr: 1.5, shadow: 2048, snow: 4000 } };
let quality = 'medium'; try { quality = localStorage.getItem('a1q') || 'medium'; } catch (e) {}
function applyQuality(q) {
  quality = q; const Qs = QUALITY[q]; try { localStorage.setItem('a1q', q); } catch (e) {}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Qs.pr));
  sun.castShadow = Qs.shadow > 0; if (Qs.shadow) { sun.shadow.mapSize.set(Qs.shadow, Qs.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  renderer.shadowMap.enabled = Qs.shadow > 0; scene.traverse((o) => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach((m) => (m.needsUpdate = true)); } });
  if (snow) buildSnow(Qs.snow); resize();
  document.querySelectorAll('[data-q]').forEach((b) => b.classList.toggle('on', b.dataset.q === q)); setText($('qLabel'), 'q', 'Graphics');
}
function cycleQuality() { const order = ['low', 'medium', 'high']; applyQuality(order[(order.indexOf(quality) + 1) % 3]); toast('Graphics: ' + quality); }
document.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); applyQuality(b.dataset.q); }));
function toggleFps() { hud.fps.classList.toggle('hidden'); }
function resize() { const host = $('game'); const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener('resize', resize);

// ---------------------------------------------------------------- shooting
function shoot() {
  if (player.reloadT > 0) return; if (player.ammo <= 0) { if (player.reserve > 0) startReload(); else toast('Out of ammo'); return; }
  player.ammo--; player.fireCd = 0.2; player.raiseT = 0.7; A1.shots++;
  const spread = player.aimT > 0.8 ? 0 : 0.03;
  const d = camForward(new V3()); d.x += (Math.random() - 0.5) * spread; d.y += (Math.random() - 0.5) * spread; d.normalize();
  const o = camera.position.clone().addScaledVector(d, Math.max(0, (cam.curDist || 0) - 0.3)); // start the ray beside the player so nothing behind him blocks it
  let best = 60, hitZ = null, head = false;
  for (const hb of HOUSES) { const t = rayAABB(o, d, hb, best); if (t < best) best = t; }
  const segHit = (A, Bp, r) => { // ray vs capsule (approx)
    const u = Bp.clone().sub(A), w0 = o.clone().sub(A); const a = d.dot(d), b = d.dot(u), c = u.dot(u), dd = d.dot(w0), e = u.dot(w0); const den = a * c - b * b;
    let sc = den > 1e-8 ? (b * e - c * dd) / den : 0, tc = den > 1e-8 ? (a * e - b * dd) / den : 0; tc = clamp(tc, 0, 1); sc = (b * tc - dd) / a; if (sc < 0) return Infinity;
    const p1 = o.clone().addScaledVector(d, sc), p2 = A.clone().addScaledVector(u, tc); return p1.distanceTo(p2) < r ? sc : Infinity; };
  for (const z of zombies) {
    if (z.state === 'dead' || !z.group.visible) continue; const B = z.rig.B;
    const hd = B.head.getWorldPosition(new V3()).add(new V3(0, 0.09, 0)), nk = B.neck_01.getWorldPosition(new V3()), pv = B.pelvis.getWorldPosition(new V3());
    const fl = B.foot_l.getWorldPosition(new V3()), fr = B.foot_r.getWorldPosition(new V3()), ft = fl.add(fr).multiplyScalar(0.5);
    const th = segHit(hd, hd, 0.15); if (th < best) { best = th; hitZ = z; head = true; }
    const tb = segHit(pv, nk, 0.24); if (tb < best) { best = tb; hitZ = z; head = false; }
    const tl = segHit(ft, pv, 0.2); if (tl < best) { best = tl; hitZ = z; head = false; }
  }
  const hitP = o.clone().addScaledVector(d, best); A1.lastShot = { best: +best.toFixed(2), hit: !!hitZ, yaw: +cam.yaw.toFixed(4), pitch: +cam.pitch.toFixed(4), aimT: +player.aimT.toFixed(2) };
  const muzzle = player.rig.B.hand_r.getWorldPosition(new V3()).addScaledVector(d, 0.3).add(new V3(0, 0.04, 0));
  tracer.geometry.setFromPoints([muzzle, hitP]); tracer.visible = true; tracerT = 0.06;
  flash.position.copy(muzzle); flash.visible = true; flash.material.rotation = Math.random() * 6; flashLight.position.copy(muzzle).addScaledVector(d, 0.4); flashLight.intensity = 2.5; flashT = 0.06;
  if (hitZ) { A1.hits++; bloodAt(hitP); hitT = 0.18; hud.hit.classList.toggle('head', head); hitZ.hp -= head ? 2 : 1; hitZ.flinch = 0.25; if (hitZ.hp <= 0) killZombie(hitZ); }
  if (player.ammo === 0 && player.reserve > 0) setTimeout(() => startReload(), 250);
}
function startReload() { if (player.reloadT > 0 || player.ammo === 12 || player.reserve <= 0) return; player.reloadT = 1.4; }
function killZombie(z) { z.state = 'dead'; z.deadT = 0; A1.kills++; z.fall = Math.random() < 0.5 ? -1 : 1; }

// ---------------------------------------------------------------- update loop
let last = performance.now(), fpsAcc = 0, fpsN = 0, gameTime = 0;
function collide(p, r) {
  for (const hb of HOUSES) { const cx = clamp(p.x, hb.minX, hb.maxX), cz = clamp(p.z, hb.minZ, hb.maxZ); const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
    if (d2 < r * r) { if (d2 > 1e-8) { const d = Math.sqrt(d2); p.x = cx + (dx / d) * r; p.z = cz + (dz / d) * r; } else { const opts = [[p.x - hb.minX, -1, 0], [hb.maxX - p.x, 1, 0], [p.z - hb.minZ, 0, -1], [hb.maxZ - p.z, 0, 1]].sort((a, b) => a[0] - b[0]); p.x += opts[0][1] * (opts[0][0] + r); p.z += opts[0][2] * (opts[0][0] + r); } } }
  for (const t of TREE_COLLIDERS) { const dx = p.x - t.x, dz = p.z - t.z, rr = r + t.r, d2 = dx * dx + dz * dz; if (d2 < rr * rr && d2 > 1e-8) { const d = Math.sqrt(d2); p.x = t.x + (dx / d) * rr; p.z = t.z + (dz / d) * rr; } }
  const L = Math.hypot(p.x, p.z); if (L > BOUND_R) { p.x *= BOUND_R / L; p.z *= BOUND_R / L; }
}
function angLerp(a, b, t) { let d = ((b - a + Math.PI) % (2 * Math.PI)) - Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return a + d * t; }

function updatePlayer(dt, pad) {
  let mx = 0, my = 0;
  if (keys.KeyW || keys.ArrowUp) my -= 1; if (keys.KeyS || keys.ArrowDown) my += 1; if (keys.KeyA || keys.ArrowLeft) mx -= 1; if (keys.KeyD || keys.ArrowRight) mx += 1;
  let runBlend = (keys.ShiftLeft || keys.ShiftRight) ? 1 : 0; let aim = mouseAim || keys.KeyQ || A1.forceAim;
  if (pad) { mx += pad.mx; my += pad.my; runBlend = Math.max(runBlend, pad.run ? 1 : 0); aim = aim || pad.aim; cam.yaw -= pad.lx * 2.6 * dt * (aim ? 0.55 : 1); cam.pitch -= pad.ly * 1.8 * dt * (aim ? 0.55 : 1); if (pad.fireEdge) wantFire = true; if (pad.reloadEdge) wantReload = true; }
  if (TOUCH.supported) {
    mx += TOUCH.mx; my += TOUCH.my; runBlend = Math.max(runBlend, TOUCH.runBlend || 0); aim = aim || TOUCH.aim;
    const tl = TOUCH.takeLook(); const ts = aim ? 0.0036 : 0.0055; cam.yaw -= tl.x * ts; cam.pitch -= tl.y * ts;
    if (TOUCH.fireHeld) wantFire = true; if (TOUCH.takeReload()) wantReload = true;
  }
  const sens = aim ? 0.0013 : 0.0022; cam.yaw -= mouseDX * sens; cam.pitch -= mouseDY * sens; mouseDX = mouseDY = 0; cam.pitch = clamp(cam.pitch, -0.6, 0.5);
  const mag = Math.min(1, Math.hypot(mx, my)); const reloading = player.reloadT > 0;
  const maxSpd = aim ? 1.25 : lerp(1.7, 4.3, runBlend);
  const targetSpd = mag * maxSpd;
  let desX = 0, desZ = 0;
  if (mag > 0.01) {
    const f = new V3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)), r = new V3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
    const dir = f.multiplyScalar(-my).addScaledVector(r, mx); const L = dir.length() || 1;
    desX = (dir.x / L) * targetSpd; desZ = (dir.z / L) * targetSpd;
  }
  const accel = mag > 0.01 ? 10.5 : 7.2;
  const kAcc = 1 - Math.exp(-dt * accel);
  player.vel.x = lerp(player.vel.x, desX, kAcc); player.vel.z = lerp(player.vel.z, desZ, kAcc);
  if (mag < 0.01 && Math.hypot(player.vel.x, player.vel.z) < 0.03) { player.vel.x = 0; player.vel.z = 0; }
  const prevX = player.pos.x, prevZ = player.pos.z;
  player.pos.x += player.vel.x * dt; player.pos.z += player.vel.z * dt;
  player.aimT = clamp(player.aimT + ((aim || player.raiseT > 0) && !reloading ? dt * 7 : -dt * 6), 0, 1);
  const face = (aim || player.raiseT > 0) ? cam.yaw + Math.PI - 0.035 + BLADE * clamp(player.aimT * 1.5, 0, 1) : cam.yaw + Math.PI;
  player.heading = angLerp(player.heading, face, 1 - Math.exp(-dt * ((aim || player.raiseT > 0) ? 18 : 11)));
  collide(player.pos, 0.35); player.pos.y = groundY(player.pos.x, player.pos.z);
  const dx = player.pos.x - prevX, dz = player.pos.z - prevZ, disp = Math.hypot(dx, dz);
  const want = Math.hypot(player.vel.x, player.vel.z) * dt;
  if (want > 1e-4 && disp < want * 0.45) { player.vel.x = dx / Math.max(dt, 1e-5); player.vel.z = dz / Math.max(dt, 1e-5); }
  const gaitSpeed = dt > 1e-5 ? disp / dt : 0;
  player.speed = gaitSpeed;
  const hx = Math.sin(player.heading), hz = Math.cos(player.heading), rx = Math.cos(player.heading), rz = -Math.sin(player.heading);
  const locF = disp > 1e-4 ? (dx * hx + dz * hz) / disp : 0;
  const locS = disp > 1e-4 ? (dx * rx + dz * rz) / disp : 0;
  const kLoco = 1 - Math.exp(-dt * 9);
  player.locoF = lerp(player.locoF, locF, kLoco); player.locoS = lerp(player.locoS, locS, kLoco);
  const plantTgt = (gaitSpeed < 0.12 && mag < 0.01) ? 1 : 0;
  player.plant = lerp(player.plant, plantTgt, 1 - Math.exp(-dt * (plantTgt ? 12 : 8)));
  if (player.plant < 0.25) player.footLock = null;
  // weapon
  player.fireCd -= dt; player.raiseT -= dt;
  if (wantFire && player.fireCd <= 0) { if (player.aimT < 0.5) player.raiseT = 0.7; shoot(); }
  wantFire = false; if (wantReload) startReload(); wantReload = false;
  if (player.reloadT > 0) { player.reloadT -= dt; if (player.reloadT <= 0) { const need = 12 - player.ammo, take = Math.min(need, player.reserve); player.ammo += take; player.reserve -= take; } }
  // animation from actual ground speed
  const walk = clamp(gaitSpeed / 1.7, 0, 1), runA = clamp((gaitSpeed - 1.7) / 2.6, 0, 1);
  const cycle = lerp(1.48, 1.92, runA);
  if (gaitSpeed > 0.08) player.ph += (dt * gaitSpeed / cycle) * Math.PI * 2;
  player.idleT += dt;
  const g = player.group; g.position.copy(player.pos); g.rotation.set(0, player.heading, 0); g.updateMatrixWorld(true);
  const rig = player.rig; resetRig(rig); g.updateMatrixWorld(true);
  const loco = clamp(walk + runA, 0, 1);
  const bob = (0.020 + 0.018 * runA) * loco * Math.abs(Math.sin(player.ph));
  crouchPelvis(player, 0.054 + 0.072 * loco + 0.040 * runA + 0.024 * player.aimT + 0.010 * player.plant + bob, player.locoS * 0.060 * loco);
  g.updateMatrixWorld(true);
  rotLocal({ rig, group: g }, 'spine_01', XAX, ((10 + 14 * runA) * Math.PI) / 180 * loco * Math.max(0.25, Math.abs(player.locoF)));
  rotLocal({ rig, group: g }, 'spine_01', ZAX, Math.sin(player.ph) * 0.08 * loco - player.locoS * 0.14 * loco);
  rotLocal({ rig, group: g }, 'spine_02', YAX, -Math.sin(player.ph) * 0.14 * loco);
  rotLocal({ rig, group: g }, 'spine_01', XAX, Math.sin(player.idleT * 1.5) * 0.012 * (1 - loco));
  posePlayerLegs(player, player.ph, loco, runA, player.locoF, player.locoS, player.plant, player.aimT);
  posePlayerArms(player, player.ph, loco, runA, player.locoF, player.locoS, player.idleT, player.plant);
  if (player.aimT > 0.001) {
    const saved = UPPER.map((n) => rig.B[n] ? rig.B[n].quaternion.clone() : null);
    for (const n of UPPER) if (rig.B[n]) rig.B[n].quaternion.copy(rig.rest[n]);
    g.updateMatrixWorld(true); poseAim(player, cam.pitch);
    const t = player.aimT * player.aimT * (3 - 2 * player.aimT);
    UPPER.forEach((n, i) => { if (saved[i]) { const aq = rig.B[n].quaternion.clone(); rig.B[n].quaternion.copy(saved[i]).slerp(aq, t); } });
  }
  if (player.plant > 0.35 && rig && rig.B.foot_l && rig.B.foot_r) {
    g.updateMatrixWorld(true);
    const fl = rig.B.foot_l.getWorldPosition(new V3()), fr = rig.B.foot_r.getWorldPosition(new V3());
    if (!player.footLock) {
      player.footSide = fl.y <= fr.y ? 'l' : 'r';
      const src = player.footSide === 'l' ? fl : fr;
      player.footLock = new V3(src.x, src.y, src.z);
    }
    ikLegWorld(player, player.footSide, player.footLock);
  }
  curl(player, 'r', player.aimT > 0.3 ? 0.9 : 0.38, 0.35); curl(player, 'l', player.aimT > 0.3 ? 0.8 : 0.38, 0.35);
  if (reloading) { rotLocal(player, 'hand_l', XAX, Math.sin(player.reloadT * 9) * 0.3); }
  g.updateMatrixWorld(true); const off = groundRig(player); player.groundOff = lerp(player.groundOff, off, 1 - Math.exp(-dt * 20)); g.position.y = player.pos.y + player.groundOff;
  if (pistolMesh) pistolMesh.visible = player.aimT > 0.35; if (holsterMesh) holsterMesh.visible = player.aimT <= 0.35;
}

function updateZombies(dt) {
  for (const z of zombies) {
    const g = z.group;
    if (z.state === 'dead') {
      z.deadT += dt; const t = clamp(z.deadT / 0.6, 0, 1); g.rotation.x = -z.fall * (Math.PI / 2) * (t * t) * 0.97; g.position.y = z.pos.y + 0.1 * t;
      if (z.deadT > 4) { const s = clamp((z.deadT - 4) / 1.5, 0, 1); g.position.y = z.pos.y - s * 0.5; }
      if (z.deadT > 5.5) { g.visible = false; if (z.deadT > 8) { const live = zombies.filter((o) => o !== z && o.state !== 'dead' && !o.waiting).length; if (live < activeTarget()) respawnZombie(z); else { z.waiting = true; z.deadT = 6; } } }
      g.updateMatrixWorld(true); continue;
    }
    const dx = player.pos.x - z.pos.x, dz = player.pos.z - z.pos.z, d = Math.hypot(dx, dz);
    let moving = 0;
    if (A1.state === 'play' && player.alive && d > 1.05 && z.flinch <= 0) { const sp = z.speed * (d < 12 ? 1.25 : 1); z.pos.x += (dx / d) * sp * dt; z.pos.z += (dz / d) * sp * dt; moving = 1; z.heading = angLerp(z.heading, Math.atan2(dx, dz), 1 - Math.exp(-dt * 3)); }
    for (const o of zombies) { if (o === z || o.state === 'dead' || o.waiting) continue; const ex = z.pos.x - o.pos.x, ez = z.pos.z - o.pos.z, e2 = ex * ex + ez * ez; if (e2 < 0.64 && e2 > 1e-6) { const e = Math.sqrt(e2), push = (0.8 - e) * 0.5; z.pos.x += (ex / e) * push; z.pos.z += (ez / e) * push; } }
    collide(z.pos, 0.3); z.pos.y = groundY(z.pos.x, z.pos.z);
    if (player.alive && d < 1.25 && A1.state === 'play') { z.attackT += dt; if (z.attackT > 1.2) { z.attackT = 0; player.hp = Math.max(0, player.hp - 12); dmgT = 0.35; if (player.hp <= 0) gameOver(); } } else z.attackT = Math.min(z.attackT, 0.6);
    z.flinch -= dt; z.ph += dt * z.speed * 3.2 * (moving ? 1 : 0.3);
    g.position.copy(z.pos); g.rotation.set(z.flinch > 0 ? -0.18 : 0, z.heading, 0); g.updateMatrixWorld(true);
    // shamble pose
    const ch = z; resetRig(z.rig); g.updateMatrixWorld(true);
    rotLocal(ch, 'spine_02', XAX, (14 * Math.PI) / 180); rotLocal(ch, 'spine_01', ZAX, Math.sin(z.ph) * 0.08);
    poseLegs(ch, z.ph, 1, 0, true);
    for (const [s, sg] of [['l', 1], ['r', -1]]) { const reach = (z.reach + (s === 'l' ? 1 : 0)) % 2 ? 0.6 : 0.15; const w = reach + Math.sin(z.ph * 0.5 + sg) * 0.1 + (d < 3 ? 0.4 : 0);
      pointM(ch, 'upperarm_' + s, conv(sg * 0.25, -w, -1)); pointM(ch, 'lowerarm_' + s, conv(sg * 0.05, -0.5 - w, -0.6)); }
    rotLocal(ch, 'neck_01', ZAX, 0.2 * Math.sin(z.seed + z.ph * 0.3)); rotLocal(ch, 'head', XAX, 0.15);
    g.updateMatrixWorld(true); g.position.y = z.pos.y + groundRig(z); g.updateMatrixWorld(true);
  }
}

function updateHUD(dt) {
  const hideHud = A1.state !== 'play' && A1.state !== 'paused';
  TOUCH.setVisible(A1.state === 'play');
  if (hudCache.hh !== hideHud) { hudCache.hh = hideHud; for (const id of ['hpP', 'ammoP', 'killsP', 'elevP', 'reticle', 'reloadMsg']) $(id).classList.toggle('hidden', hideHud); }
  hud.hpFill.style.width = player.hp + '%'; setText(hud.hpNum, 'hp', String(Math.ceil(player.hp)));
  setText(hud.ammo, 'am', String(player.ammo)); setText(hud.reserve, 'rs', '/ ' + player.reserve); setText(hud.kills, 'k', 'Zombies down: ' + A1.kills);
  const ft = Math.round((SCENE.base + SCENE.HREF + player.pos.y) * 3.28084); setText(hud.elev, 'e', 'AREA 1  |  Elev ' + ft + ' ft');
  hud.reticle.classList.toggle('aim', player.aimT > 0.6); hud.reload.style.opacity = player.reloadT > 0 ? 1 : player.ammo === 0 ? 0.9 : 0;
  setText(hud.reload, 'rl', player.reloadT > 0 ? 'Reloading' : player.reserve + player.ammo === 0 ? 'Out of ammo' : 'Press R to reload');
  hitT -= dt; hud.hit.style.opacity = hitT > 0 ? 1 : 0; dmgT -= dt; hud.dmg.style.opacity = Math.max(0, dmgT * 2.2) + (player.hp < 30 ? 0.25 : 0);
}

function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - last) / 1000, dt = Math.min(0.05, rawDt); last = now; fpsAcc += rawDt; fpsN++; A1.frames++; const tU = performance.now();
  if (fpsAcc >= 1) { A1.fps = Math.round((fpsN / fpsAcc) * 10) / 10; fpsN = 0; fpsAcc = 0; setText(hud.fps, 'fps', A1.fps + ' fps'); }
  if (!A1.ready) return;
  const pad = readPad();
  if (pad && pad.startEdge && A1.state !== 'play') startGame();
  if (A1.state === 'play') { gameTime += dt; A1.time += dt; updatePlayer(dt, pad); updateZombies(dt); }
  else { if (A1.state === 'start') cam.yaw += dt * 0.05; updatePlayer(dt, null); updateZombies(dt); }
  updateCamera(dt); updateSnow(dt, now / 1000); updateHUD(dt);
  if (A1.fxHold) { tracerT = 0.08; flashT = 0.08; hitT = 0.08; tracer.visible = true; flash.visible = true; flashLight.intensity = 2.5; }
  if (tracerT > 0) { tracerT -= dt; if (tracerT <= 0) tracer.visible = false; }
  if (flashT > 0) { flashT -= dt; if (flashT <= 0) { flash.visible = false; flashLight.intensity = 0; } }
  for (const pf of puffs) if (pf.s.visible) { pf.t += dt; pf.s.position.addScaledVector(pf.v, dt); pf.v.y -= dt * 3; pf.s.scale.setScalar(0.12 + pf.t * 0.5); pf.s.material.opacity = Math.max(0, 1 - pf.t * 2.5); if (pf.t > 0.4) pf.s.visible = false; }
  sun.position.copy(player.pos).addScaledVector(SUN_DIR, 60); sun.target.position.copy(player.pos); sun.target.updateMatrixWorld();
  const tR = performance.now(); A1.updMs = lerp(A1.updMs || 0, tR - tU, 0.1);
  renderer.render(scene, camera); A1.calls = renderer.info.render.calls; A1.tris = renderer.info.render.triangles;
  A1.player = { x: +player.pos.x.toFixed(2), z: +player.pos.z.toFixed(2), hp: player.hp, ammo: player.ammo, reserve: player.reserve, aimT: +player.aimT.toFixed(2) };
}

// test helpers (used by the automated checks; harmless in play)
A1.lookAtZombie = (i = 0) => { const live = zombies.filter((z) => z.state !== 'dead' && z.group.visible); live.sort((a, b) => a.pos.distanceTo(player.pos) - b.pos.distanceTo(player.pos)); const z = A1._target && A1._target.state !== 'dead' ? A1._target : live[i]; if (!z) return false;
  const tgt = z.rig.B.spine_03.getWorldPosition(new V3()); for (let k = 0; k < 6; k++) { updateCamera(0); const d = tgt.clone().sub(camera.position); cam.yaw = Math.atan2(-d.x, -d.z); cam.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); } return true; };
A1.placeZombieAhead = (dist = 9, side = 0) => { const live = zombies.filter((z) => z.state !== 'dead'); const z = live[0]; const f = new V3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)), r = new V3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
  const X = player.pos.x + f.x * dist + r.x * side, Z = player.pos.z + f.z * dist + r.z * side; placeZombie(z, X, Z); z.speed = 0.3; A1._target = z; return true; };
A1._player = player; A1.setHP = (v) => { player.hp = v; }; A1._V3 = V3;
A1.proj = () => { const out = {}; const W = canvas.clientWidth; for (const n of ['pelvis', 'head', 'spine_03', 'hand_r', 'hand_l', 'upperarm_r', 'upperarm_l']) { const b = player.rig.B[n]; if (!b) continue; const v = b.getWorldPosition(new V3()).project(camera); out[n] = [+((v.x + 1) / 2 * 100).toFixed(1), +((1 - v.y) / 2 * 100).toFixed(1)]; } out.aimT = +player.aimT.toFixed(2); out.heading = +player.heading.toFixed(3); out.yaw = +cam.yaw.toFixed(3); return out; };
A1.camYP = () => [+cam.yaw.toFixed(4), +cam.pitch.toFixed(4)];
A1.fire = () => { wantFire = true; };
A1.zombieStates = () => zombies.map((z) => ({ state: z.state, hp: z.hp, d: +z.pos.distanceTo(player.pos).toFixed(1) }));
A1.setQuality = applyQuality;
A1.bodyBox = () => { player.group.updateMatrixWorld(true); camera.updateMatrixWorld(true); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const v = new V3(); player.group.traverse((o) => { if (!o.isMesh && !o.isSkinnedMesh) return; const p = o.geometry.attributes.position; const st = Math.max(1, Math.floor(p.count / 3000)); for (let i = 0; i < p.count; i += st) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(p, i); v.applyMatrix4(o.matrixWorld).project(camera); const sx = (v.x + 1) / 2 * 100, sy = (1 - v.y) / 2 * 100; x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); } }); return { x0: +x0.toFixed(1), x1: +x1.toFixed(1), top: +y0.toFixed(1), bot: +y1.toFixed(1) }; };
A1.bodyBoxX = () => { player.group.updateMatrixWorld(true); camera.updateMatrixWorld(true); const xs = [], ys = []; const v = new V3(); player.group.traverse((o) => { if (!o.isMesh && !o.isSkinnedMesh) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(p, i); v.applyMatrix4(o.matrixWorld).project(camera); xs.push((v.x + 1) / 2 * 100); ys.push((1 - v.y) / 2 * 100); } }); xs.sort((a, b) => a - b); ys.sort((a, b) => a - b); const q = (arr, f) => +arr[Math.min(arr.length - 1, Math.floor(f * arr.length))].toFixed(1); return { n: xs.length, min: q(xs, 0), p01: q(xs, 0.001), p1: q(xs, 0.01), p99: q(xs, 0.99), p999: q(xs, 0.999), max: +xs[xs.length - 1].toFixed(1), ymin: q(ys, 0), ymax: +ys[ys.length - 1].toFixed(1) }; };
A1.meshX = () => { player.group.updateMatrixWorld(true); const out = []; const v = new V3(); player.group.traverse((o) => { if (!o.isMesh && !o.isSkinnedMesh) return; const p = o.geometry.attributes.position; let a = 1e9, b = -1e9; for (let i = 0; i < p.count; i++) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(p, i); v.applyMatrix4(o.matrixWorld).project(camera); const sx = (v.x + 1) / 2 * 100; a = Math.min(a, sx); b = Math.max(b, sx); } out.push([o.name || o.parent.name, p.count, +a.toFixed(1), +b.toFixed(1)]); }); return out; };
A1.horizon = () => { const cam2 = camera; const d = new V3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)).multiplyScalar(5000).add(camera.position).project(camera); return +(((1 - d.y) / 2) * 100).toFixed(1); };
A1.pause = () => { if (A1.state === 'play') pauseGame(); };
A1.touchState = () => ({ supported: TOUCH.supported, mx: TOUCH.mx, my: TOUCH.my, run: TOUCH.run, aim: TOUCH.aim, fire: TOUCH.fireHeld });
A1.limbs = () => {
  const B = player.rig.B, g = player.group; g.updateMatrixWorld(true);
  const loc = (n) => { const p = g.worldToLocal(B[n].getWorldPosition(new V3())); return [+p.x.toFixed(3), +p.y.toFixed(3), +p.z.toFixed(3)]; };
  const bend = (a, b, c) => { const A = B[a].getWorldPosition(new V3()), C = B[b].getWorldPosition(new V3()), D = B[c].getWorldPosition(new V3()); const u = C.clone().sub(A).normalize(), v = D.clone().sub(C).normalize(); return +(180 - Math.acos(clamp(u.dot(v), -1, 1)) * 180 / Math.PI).toFixed(1); };
  return { elbowL: bend('upperarm_l', 'lowerarm_l', 'hand_l'), elbowR: bend('upperarm_r', 'lowerarm_r', 'hand_r'), kneeL: bend('thigh_l', 'calf_l', 'foot_l'), kneeR: bend('thigh_r', 'calf_r', 'foot_r'), handL: loc('hand_l'), handR: loc('hand_r'), footL: loc('foot_l'), footR: loc('foot_r'), aimT: +player.aimT.toFixed(2), loco: +clamp(player.speed / 1.7, 0, 1).toFixed(2), plant: +player.plant.toFixed(2) };
};

// ---------------------------------------------------------------- boot
(async function boot() {
  try {
    resize(); setText($('loadMsg'), 'lm', 'Building the street');
    buildWorld(); SPAWNS = spawnPoints();
    setText($('loadMsg'), 'lm', 'Loading the survivor');
    await loadPlayer(await survivorBuffer());
    await loadZombieProto(); for (let i = 0; i < 8; i++) makeZombie(i);
    buildSnow(QUALITY[quality] ? QUALITY[quality].snow : 2500); applyQuality(QUALITY[quality] ? quality : 'medium');
    setText($('loadMsg'), 'lm', 'Preparing shaders'); updateCamera(0); try { renderer.compile(scene, camera); } catch (e) {}
    resetGame(); cam.yaw = 0.35; cam.pitch = -0.12;
    A1.ready = true; A1.state = 'start'; $('loading').classList.add('hidden'); $('startPanel').classList.remove('hidden');
  } catch (err) { console.error(err); A1.errors.push(String(err && err.message || err)); setText($('loadMsg'), 'lm', 'Could not load: ' + (err && err.message)); }
})();
requestAnimationFrame(frame);
