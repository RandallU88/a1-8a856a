import { BOUND_R } from '../environment.js';
import { isFree } from './visuals.js';

// Shared navigation grid and a flow field toward the player.
export class Navigation {
  constructor() {
    this.cell = 1.5;
    this.min = -BOUND_R;
    this.n = Math.ceil((BOUND_R * 2) / this.cell) + 1;
    this.blocked = new Uint8Array(this.n * this.n);
    for (let j = 0; j < this.n; j++) for (let i = 0; i < this.n; i++) {
      const x = this.min + i * this.cell, z = this.min + j * this.cell;
      this.blocked[j * this.n + i] = isFree(x, z, 0.32) ? 0 : 1;
    }
    this.fields = new Map();
  }
  index(x, z) {
    const i = Math.round((x - this.min) / this.cell), j = Math.round((z - this.min) / this.cell);
    if (i < 0 || j < 0 || i >= this.n || j >= this.n) return -1;
    return j * this.n + i;
  }
  point(k) { return { x: this.min + (k % this.n) * this.cell, z: this.min + Math.floor(k / this.n) * this.cell }; }
  nearest(k) {
    if (k >= 0 && !this.blocked[k]) return k;
    if (k < 0) return -1;
    const n = this.n, ci = k % n, cj = Math.floor(k / n);
    for (let r = 1; r <= 4; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
      const x = ci + i, y = cj + j;
      if (x >= 0 && y >= 0 && x < n && y < n && !this.blocked[y * n + x]) return y * n + x;
    }
    return -1;
  }
  build(target) {
    const n = this.n, dist = new Int32Array(n * n).fill(-1);
    const start = this.nearest(this.index(target.x, target.z));
    if (start < 0) return dist;
    const q = new Int32Array(n * n); let head = 0, tail = 0;
    dist[start] = 0; q[tail++] = start;
    while (head < tail) {
      const k = q[head++], i = k % n, j = (k / n) | 0;
      for (let d = 0; d < 4; d++) {
        const x = i + (d === 0 ? 1 : d === 1 ? -1 : 0), y = j + (d === 2 ? 1 : d === 3 ? -1 : 0);
        if (x < 0 || y < 0 || x >= n || y >= n) continue;
        const t = y * n + x;
        if (this.blocked[t] || dist[t] >= 0) continue;
        dist[t] = dist[k] + 1; q[tail++] = t;
      }
    }
    return dist;
  }
  update(dt, player, lure) {
    this.timer = (this.timer || 0) - dt;
    if (this.timer > 0 && this.fields.has('player')) return;
    this.timer = 0.6;
    this.fields.set('player', this.build(player));
    if (lure) this.fields.set('lure', this.build(lure)); else this.fields.delete('lure');
  }
  reset() { this.fields.clear(); this.timer = 0; }
  clearLine(a, b) {
    const d = Math.hypot(b.x - a.x, b.z - a.z), steps = Math.ceil(d / 0.75);
    for (let s = 1; s <= steps; s++) {
      const t = s / steps, k = this.index(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t);
      if (k < 0 || this.blocked[k]) return false;
    }
    return true;
  }
  direction(pos, target, key = 'player') {
    let tx = target.x, tz = target.z;
    if (!this.clearLine(pos, target)) {
      const f = this.fields.get(key);
      if (f) {
        const k = this.nearest(this.index(pos.x, pos.z));
        if (k >= 0 && f[k] >= 0) {
          let best = k, score = f[k];
          const n = this.n, i = k % n, j = (k / n) | 0;
          for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
            if (!x && !y) continue;
            const X = i + x, Y = j + y;
            if (X < 0 || Y < 0 || X >= n || Y >= n) continue;
            const t = Y * n + X;
            if (f[t] < 0 || this.blocked[t]) continue;
            if (x && y && (this.blocked[j * n + X] || this.blocked[Y * n + i])) continue;
            const s = f[t] + (x && y ? 0.15 : 0);
            if (s < score) { score = s; best = t; }
          }
          const p = this.point(best); tx = p.x; tz = p.z;
        }
      }
    }
    const dx = tx - pos.x, dz = tz - pos.z, d = Math.hypot(dx, dz);
    return d > 1e-5 ? { x: dx / d, z: dz / d } : { x: 0, z: 0 };
  }
}
