// Area 1 Mac demo: third-person snowy street survival concept. three.js, runs offline from file://
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { SCENE } from '../scene_data.js';
import { TOUCH } from '../touch.js';
import { createVisuals, freeNear, isFree } from './visuals.js';
import { Sound } from './audio.js';
import { Navigation } from './navigation.js';
import { Campaign } from './campaign.js';
import { WEAPONS, ENEMIES, DIFFICULTY, STAGES } from './data.js';

TOUCH.supported = false;
import { CX, CZ, HOUSES, TREE_COLLIDERS, PROP_COLLIDERS, BOUND_R, PALETTE, hData, groundY, snowY, roadX, buildWorld, applyEnvQuality } from '../environment.js';

const V3 = THREE.Vector3, Q = THREE.Quaternion;
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const A1 = (window.__A1 = { ready: false, state: 'loading', errors: [], fps: 0, frames: 0, kills: 0, shots: 0, hits: 0 });
{
  const hideDraft = document.createElement('style');
  hideDraft.textContent = '#draftTag,html.playing #draftTag{display:none!important}.touch #ammoP{transform:scale(.82);transform-origin:top right}.touch #killsP{transform:scale(.82);transform-origin:top left}';
  document.head.appendChild(hideDraft);
  const tag = document.getElementById('draftTag');
  if (tag) tag.hidden = true;
}

function b64ToBuf(b64) { const s = atob(b64); const n = s.length; const u = new Uint8Array(n); for (let i = 0; i < n; i++) u[i] = s.charCodeAt(i); return u.buffer; }
function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- renderer
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const FOG = new THREE.Color(PALETTE.fog);
scene.fog = new THREE.Fog(FOG, 16, 92);
scene.background = FOG;
const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 600);

// Overcast cold winter: shadowed snow near #B7C3CF, lit snow near #E9EEF2, long blue shadows
const hemi = new THREE.HemisphereLight(0xc9d3dc, 0x8a96a4, 1.32); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xc5d2de, 0.88);
const SUN_DIR = new V3(-0.62, 0.26, 0.64).normalize();
sun.castShadow = true; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
const sc = sun.shadow.camera; sc.left = -22; sc.right = 22; sc.top = 22; sc.bottom = -22; sc.near = 1; sc.far = 110;
scene.add(sun, sun.target);
renderer.shadowMap.autoUpdate = false;
const fill = new THREE.DirectionalLight(0x9aabbc, 0.24); fill.position.set(0.4, 0.22, -0.6); scene.add(fill);

// sky dome: overcast blue-grey with a pale dawn band on the horizon
{
  const g = new THREE.SphereGeometry(500, 24, 12); const pos = g.attributes.position; const col = [];
  const top = new THREE.Color('#8a9aab'), hor = new THREE.Color('#C9D3DC'), dawn = new THREE.Color('#c9c2b6');
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 500; const t = clamp(y, 0, 1);
    const c = hor.clone().lerp(top, Math.pow(t, 0.55));
    if (y < 0.12) c.lerp(dawn, (0.12 - y) / 0.12 * 0.35);
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false });
  const sky = new THREE.Mesh(g, m); sky.renderOrder = -10; scene.add(sky); A1.sky = sky;
}



// ---------------------------------------------------------------- desktop state
const storage = {
  get(k, fallback = null) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  remove(k) { try { localStorage.removeItem(k); } catch (e) {} },
};
const defaults = { quality: 'medium', difficulty: 'normal', sensitivity: 1, fov: 65, volume: 0.7, music: 0.5, invertY: false, shake: true, showFps: false };
const settings = Object.assign({}, defaults, storage.get('a1desktop.settings', {}));
const sound = new Sound();
let visuals = null, campaign = null, nav = null;
let mouseHeld = false, flashlightOn = false, shake = 0, meleeCd = 0, modalReturn = null;
let gpuIntegrated = false, autoQualityDone = false, bootFpsAcc = 0, bootFpsN = 0, shadowClock = 0;
let recoilKick = 0; // temporary pitch offset; recovers — never changes FOV
let weaponModels = [];
let difficultyId = settings.difficulty;
const diff = () => DIFFICULTY[difficultyId] || DIFFICULTY.normal;

// ---------------------------------------------------------------- falling snow
let snow = null;
function buildSnow(count) {
  if (snow) { scene.remove(snow.points); snow.points.geometry.dispose(); }
  const cv = document.createElement('canvas'); cv.width = cv.height = 32; const g = cv.getContext('2d'); const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const pos = new Float32Array(count * 3), spd = new Float32Array(count); const R = rng(5);
  for (let i = 0; i < count; i++) { pos[i * 3] = (R() - 0.5) * 50; pos[i * 3 + 1] = R() * 22; pos[i * 3 + 2] = (R() - 0.5) * 50; spd[i] = 0.55 + R() * 0.7; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ size: 0.085, map: tex, transparent: true, depthWrite: false, color: 0xe9eef2, fog: true, opacity: 0.9 });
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
  const len = {}; for (const k in B) { const ch = B[k].children.find((c) => c.isBone); if (ch) len[k] = ch.position.length(); }
  return { root, skinned, B, rest, len };
}
function resetRig(rig) { for (const k in rig.B) rig.B[k].quaternion.copy(rig.rest[k]); }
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
async function characterBuffer(name) {
  const embedded = window.A1_EMBEDDED && window.A1_EMBEDDED[name];
  if (embedded) return b64ToBuf(embedded);
  const r = await fetch('character/' + name + '.glb?v=1');
  if (!r.ok) throw new Error('Could not load character/' + name + '.glb');
  return r.arrayBuffer();
}
const parseGLB = (buf) => new Promise((res, rej) => loader.parse(buf, '', res, rej));
async function survivorBuffer() {
  if (A1.droppedGLB) return A1.droppedGLB;
  A1.charSource = 'character/survivor.glb';
  return characterBuffer('survivor');
}

const player = { group: new THREE.Group(), rig: null, restMin: 0, pos: new V3(), vel: new V3(), heading: Math.PI, hp: 100, ammo: 12, reserve: 48, reloadT: 0, ph: 0, idleT: 0, aimT: 0, fireCd: 0, raiseT: 0, speed: 0, alive: true, groundOff: 0 };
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
      for (const m of mats) { if (m.transparent && m.map && /hair/i.test(m.name)) { m.alphaTest = 0.35; m.transparent = false; m.depthWrite = true; m.alphaToCoverage = true; m.needsUpdate = true; } if (m.envMapIntensity !== undefined) m.envMapIntensity = 0.7; } }
    if (/^Pistol/i.test(o.name)) pistolMesh = o; if (/^HolsterPistol|^HolsterGrip/i.test(o.name)) holsterMesh = holsterMesh || o;
  });
  A1.playerTris = Math.round(tris);
  const q = player.group.quaternion.clone(), p = player.group.position.clone(); player.group.quaternion.identity(); player.group.position.set(0, 0, 0);
  resetRig(player.rig); player.restMin = initCharacter(player.group, player.rig); player.group.quaternion.copy(q); player.group.position.copy(p);
  buildWeaponModels();
}

let zombieProto = null; const zombies = [];
async function loadZombieProto() {
  const gl = await parseGLB(await characterBuffer('zombie')); zombieProto = gl.scene;
  zombieProto.traverse((o) => { if (o.isMesh) { const m = o.material; const n = new THREE.MeshStandardMaterial({ color: m.color, roughness: 0.88 }); n.name = m.name; o.material = n; } });
}
function spawnPoints() {
  const pts = []; for (const r of SCENE.roads) for (let k = 0; k < r.pts.length - 1; k++) { const a = r.pts[k], b = r.pts[k + 1]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s < L; s += 4) { const t = s / L; const X = a[0] + (b[0] - a[0]) * t - CX, Z = a[1] + (b[1] - a[1]) * t - CZ; if (Math.hypot(X, Z) < BOUND_R - 5 && isFree(X, Z, 0.4)) pts.push([X, Z]); } }
  return pts;
}
let SPAWNS = [];
function makeZombie(i) {
  const model = skClone(zombieProto); const group = new THREE.Group(); group.add(model); group.rotation.order = 'YXZ'; scene.add(group);
  model.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.userData.baseColor = o.material.color.clone(); o.receiveShadow = true; } });
  const rig = prepRig(model);
  const z = { group, model, rig, restMin: 0, pos: new V3(), heading: 0, hp: 2, ph: Math.random() * 6, speed: 1, state: 'walk', deadT: 0, attackT: 0, flinch: 0, seed: i, reach: i % 2, kind: 'drifter', alert: false };
  z.restMin = initCharacter(group, rig); zombies.push(z); return z;
}
function chooseKind() {
  const stage = campaign ? campaign.stage : 0;
  const wave = campaign && campaign.mode === 'survival' ? campaign.wave : 0;
  if (stage === 0 && !wave) return 'drifter';
  const r = Math.random();
  if ((stage >= 3 || wave >= 2) && r < 0.10) return 'screamer';
  if ((stage >= 2 || wave >= 2) && r < 0.25) return 'frostback';
  if ((stage >= 1 || wave >= 1) && r < 0.48) return 'runner';
  return 'drifter';
}
function placeZombie(z, X, Z, kind = chooseKind()) {
  const def = ENEMIES[kind] || ENEMIES.drifter;
  const p = freeNear(X, Z, 0.35);
  z.pos.set(p.x, groundY(p.x, p.z), p.z);
  z.kind = kind; z.hp = def.hp; z.maxHp = def.hp; z.state = 'walk'; z.deadT = 0; z.attackT = 0; z.flinch = 0;
  z.alert = false; z.screamT = 0; z.screamCd = 2; z.tire = 0; z.knock = new V3();
  z.home = z.pos.clone(); z.wander = Math.random() * 6.28;
  z.group.rotation.set(0, 0, 0); z.group.visible = true;
  z.heading = Math.atan2(player.pos.x - X, player.pos.z - Z);
  z.speed = def.speed * (0.9 + Math.random() * 0.2) * diff().speed;
  z.model.scale.setScalar(def.scale * (0.97 + 0.03 * (z.seed % 3)));
  z.model.traverse((o) => {
    if (o.isMesh) {
      const m = o.material; m.transparent = false; m.opacity = 1;
      m.color.copy(m.userData.baseColor || m.color);
      if (def.color) m.color.lerp(new THREE.Color(def.color), 0.65);
      m.emissive.set(kind === 'frostback' ? '#102b3b' : '#000000');
    }
  });
}
function activeTarget() {
  if (!campaign) return 4;
  if (campaign.mode === 'survival') {
    if (campaign.waveBreak > 0) return 0;
    return Math.max(3, Math.min(14, 4 + campaign.wave + diff().count));
  }
  return Math.max(2, [2, 5, 6, 7, 10, 8][campaign.stage] + diff().count);
}
function respawnZombie(z, kind = chooseKind()) {
  z.waiting = false;
  for (let tries = 0; tries < 100; tries++) {
    const p = SPAWNS[(Math.random() * SPAWNS.length) | 0];
    const d = Math.hypot(p[0] - player.pos.x, p[1] - player.pos.z);
    if (d > 25 && d < 55) { placeZombie(z, p[0], p[1], kind); return; }
  }
  const a = Math.random() * Math.PI * 2;
  placeZombie(z, player.pos.x + Math.cos(a) * 30, player.pos.z + Math.sin(a) * 30, kind);
}
function spawnSpecial(kind) {
  let z = zombies.find((o) => o.waiting || (o.state === 'dead' && !o.group.visible));
  if (!z) z = zombies.find((o) => o.state !== 'dead' && o.kind === 'drifter' && o.pos.distanceTo(player.pos) > 20);
  if (z) respawnZombie(z, kind);
}
function alertAll() { for (const z of zombies) if (z.state !== 'dead') z.alert = true; }

// ---------------------------------------------------------------- input
const keys = {};
let mouseDX = 0, mouseDY = 0, smoothLookX = 0, smoothLookY = 0;
let mouseAim = false, wantFire = false, wantReload = false, locked = false;
let dragLook = false, lockPending = false, ignoreLookUntil = 0, lookHintEl = null, suppressLockShot = false;
function clearInput() {
  for (const k in keys) keys[k] = false;
  mouseAim = false; mouseHeld = false; wantFire = false; wantReload = false;
  mouseDX = mouseDY = 0; smoothLookX = smoothLookY = 0; dragLook = false; lockPending = false;
  player.fireBuffer = 0; recoilKick = 0;
}
function lockPointer() {
  if (!canvas.requestPointerLock) return;
  lockPending = true;
  try {
    const r = canvas.requestPointerLock({ unadjustedMovement: true });
    if (r && typeof r.then === 'function') r.catch(() => { try { canvas.requestPointerLock(); } catch (e2) {} });
  } catch (e) {
    try { canvas.requestPointerLock(); } catch (e2) {}
  }
}
function releasePointer() { if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock(); }
function updateLookHint() {
  if (!lookHintEl) lookHintEl = $('lookHint');
  if (!lookHintEl) return;
  const show = A1.state === 'play' && !locked;
  lookHintEl.classList.toggle('hidden', !show);
}
function ingestLookDelta(dx, dy) {
  if (performance.now() < ignoreLookUntil) return;
  // Reject abnormal spikes (macOS acceleration / window focus jumps).
  if (Math.abs(dx) > 80 || Math.abs(dy) > 80) return;
  mouseDX += dx;
  mouseDY += dy;
}
addEventListener('keydown', (e) => {
  if (!A1.ready) return;
  const c = e.code;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(c) && (A1.state === 'play' || A1.state === 'map')) e.preventDefault();
  if (e.repeat) { if (A1.state === 'play') keys[c] = true; return; }
  if (A1.state === 'settings' || A1.state === 'controls') {
    if (c === 'Escape') { e.preventDefault(); closeModal(); }
    return;
  }
  if (A1.state === 'map') {
    if (c === 'KeyM' || c === 'Tab' || c === 'Escape') { e.preventDefault(); closeMap(); }
    return;
  }
  if (c === 'F3') { e.preventDefault(); toggleFps(); return; }
  if (A1.state === 'play') {
    keys[c] = true;
    if (c === 'Escape' || c === 'KeyP') { e.preventDefault(); pauseGame(); return; }
    if (c === 'KeyM' || c === 'Tab') { openMap(); return; }
    if (c === 'KeyR') wantReload = true;
    if (c === 'KeyE') campaign.interact();
    if (c === 'KeyH') heal();
    if (c === 'KeyG') campaign.throwBottle();
    if (c === 'KeyC' || c === 'ControlLeft' || c === 'ControlRight') player.crouch = !player.crouch;
    if (c === 'Space') dodge();
    if (c === 'KeyV') melee();
    if (c === 'KeyL') { flashlightOn = !flashlightOn; toast(flashlightOn ? 'Flashlight on' : 'Flashlight off'); }
    if (c === 'Digit1' || c === 'Digit2' || c === 'Digit3') switchWeapon(Number(c.slice(-1)) - 1);
    return;
  }
  if ((c === 'Escape' || c === 'KeyP') && A1.state === 'paused') { e.preventDefault(); startGame(); return; }
  if (c === 'Enter' && document.activeElement && document.activeElement.tagName === 'BUTTON') return;
  if (c === 'Enter') {
    if (A1.state === 'paused') startGame();
    else if (A1.state === 'over' || A1.state === 'won') retry();
  }
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
addEventListener('blur', () => { clearInput(); if (A1.state === 'play') pauseGame(); updateLookHint(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && A1.state === 'play') pauseGame(); });
document.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('mousedown', (e) => {
  if (A1.state !== 'play') return;
  sound.init();
  if (!locked) {
    lockPointer();
    dragLook = true;
    if (e.button === 2) mouseAim = true;
    // Only the click that tries to acquire pointer lock is suppressed from firing.
    if (e.button === 0 && suppressLockShot) {
      suppressLockShot = false;
      updateLookHint();
      return;
    }
    if (e.button === 0) { wantFire = true; mouseHeld = true; }
    updateLookHint();
    return;
  }
  if (e.button === 0) { wantFire = true; mouseHeld = true; }
  if (e.button === 2) mouseAim = true;
});
addEventListener('mouseup', (e) => {
  if (e.button === 2) mouseAim = false;
  if (e.button === 0) mouseHeld = false;
  if (!locked) dragLook = false;
});
canvas.addEventListener('wheel', (e) => { if (A1.state === 'play' && Math.abs(e.deltaY) > 0) { e.preventDefault(); cycleWeapon(e.deltaY > 0 ? 1 : -1); } }, { passive: false });
addEventListener('mousemove', (e) => {
  if (A1.state !== 'play') return;
  if (locked) {
    ingestLookDelta(e.movementX || 0, e.movementY || 0);
    return;
  }
  // Pointer-lock fallback (macOS Safari file://): drag-to-look while button held.
  if (dragLook || (e.buttons & 1) || (e.buttons & 2)) {
    dragLook = true;
    ingestLookDelta(e.movementX || 0, e.movementY || 0);
  }
});
document.addEventListener('pointerlockchange', () => {
  const was = locked;
  locked = document.pointerLockElement === canvas;
  ignoreLookUntil = performance.now() + (locked ? 120 : 0);
  lockPending = false;
  if (locked) {
    A1.everLocked = true;
    dragLook = false;
    mouseDX = mouseDY = 0;
    smoothLookX = smoothLookY = 0;
  } else {
    mouseHeld = false;
    // Stay in drag-look mode instead of pausing — Safari/file:// often refuses lock.
    if (was && A1.state === 'play') dragLook = false;
  }
  updateLookHint();
});
document.addEventListener('pointerlockerror', () => {
  lockPending = false;
  dragLook = true;
  updateLookHint();
});
addEventListener('dragover', (e) => e.preventDefault());
addEventListener('drop', async (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (!f || !/\.glb$/i.test(f.name)) return; const buf = await f.arrayBuffer(); try { A1.droppedGLB = buf; await loadPlayer(buf); A1.charSource = 'dropped: ' + f.name; toast('Character loaded: ' + f.name); } catch (err) { toast('Could not load that .glb'); } });

let padPrev = {};
function stickAxis(v, dead = 0.18) {
  const a = Math.abs(v);
  if (a < dead) return 0;
  const t = (a - dead) / (1 - dead);
  // Gentle response curve keeps 8BitDo / DualShock aiming controllable.
  return Math.sign(v) * (t * t * (3 - 2 * t));
}
function readPad() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : []; let gp = null;
  for (const p of pads) if (p && p.connected) { gp = p; break; }
  A1.pad = gp ? gp.id : null; if (!gp) { padPrev = {}; return null; }
  const btn = (i) => !!(gp.buttons[i] && (gp.buttons[i].value > 0.35 || gp.buttons[i].pressed));
  const trigger = (i) => {
    const b = gp.buttons[i];
    if (!b) return false;
    return b.value > 0.25 || b.pressed;
  };
  const out = {
    mx: stickAxis(gp.axes[0] || 0, 0.16), my: stickAxis(gp.axes[1] || 0, 0.16),
    lx: stickAxis(gp.axes[2] || 0, 0.14), ly: stickAxis(gp.axes[3] || 0, 0.14),
    fire: trigger(7), aim: trigger(6), reload: btn(2), run: btn(10) || btn(11),
    start: btn(9), confirm: btn(0),
    dodge: btn(0), crouch: btn(1), interact: btn(3), prev: btn(4), next: btn(5), melee: btn(11),
    heal: btn(12), throw: btn(15), light: btn(14), map: btn(8),
  };
  out.edges = {};
  for (const k of Object.keys(out)) if (typeof out[k] === 'boolean') out.edges[k] = out[k] && !padPrev[k];
  out.fireEdge = out.edges.fire; out.reloadEdge = out.edges.reload;
  padPrev = Object.assign({}, out);
  return out;
}
function handlePad(pad) {
  if (!pad) return;
  const e = pad.edges;
  if (A1.state === 'play') {
    if (e.start) { pauseGame(); return; }
    if (e.map) { openMap(); return; }
    if (e.dodge) dodge();
    if (e.crouch) player.crouch = !player.crouch;
    if (e.interact) campaign.interact();
    if (e.prev) cycleWeapon(-1);
    if (e.next) cycleWeapon(1);
    if (e.melee) melee();
    if (e.heal) heal();
    if (e.throw) campaign.throwBottle();
    if (e.light) flashlightOn = !flashlightOn;
  } else if (A1.state === 'map') {
    if (e.map || e.crouch || e.start) closeMap();
  } else if (A1.state === 'paused') {
    if (e.start) startGame();
  } else if (A1.state === 'start') {
    if (e.start) newGame('story');
  } else if (A1.state === 'over' || A1.state === 'won') {
    if (e.start) retry();
  }
}

// ---------------------------------------------------------------- HUD + effects
const hud = { hpFill: $('hpFill'), hpNum: $('hpNum'), ammo: $('ammoNum'), reserve: $('ammoRes'), kills: $('kills'), reticle: $('reticle'), hit: $('hitmark'), dmg: $('dmg'), reload: $('reloadMsg'), fps: $('fps') };
let hudCache = {};
function setText(el, key, v) { if (hudCache[key] !== v) { hudCache[key] = v; el.textContent = v; } }
function toast(msg) { const t = $('toast'); t.textContent = msg; t.style.opacity = 1; clearTimeout(toast.h); toast.h = setTimeout(() => (t.style.opacity = 0), 2800); }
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
const cam = { yaw: 0, pitch: -0.08, dist: 3.4 };
function camForward(out) { return out.set(-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), -Math.cos(cam.yaw) * Math.cos(cam.pitch)); }
function rayAABB(o, d, b, tMax) { let t0 = 0, t1 = tMax; for (const [oa, da, mn, mx] of [[o.x, d.x, b.minX, b.maxX], [o.y, d.y, b.minY, b.maxY], [o.z, d.z, b.minZ, b.maxZ]]) { if (Math.abs(da) < 1e-8) { if (oa < mn || oa > mx) return Infinity; continue; } let a = (mn - oa) / da, c = (mx - oa) / da; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) return Infinity; } return t0; }
function fovFix(v) { const asp = camera.aspect; return asp >= 1.3 ? v : (2 * Math.atan(Math.tan((v * Math.PI) / 360) * 1.3 / asp) * 180) / Math.PI; }
const PORTRAIT_TILT = 0.045;
const IPAD_LAND_AIM_K = 0.66;
const _camF = new V3(), _camR = new V3(), _camTgt = new V3(), _camLook = new V3(), _camNeg = new V3();
function camForwardTilt(out, extra) { const p = cam.pitch - extra; return out.set(-Math.sin(cam.yaw) * Math.cos(p), Math.sin(p), -Math.cos(cam.yaw) * Math.cos(p)); }
function updateCamera(dt) {
  // aimT is intentional ADS only (RMB / Q / pad LT) — firing must never drive this.
  const a = player.aimT; const f = camForward(_camF);
  const right = _camR.set(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
  const portrait = TOUCH.supported && camera.aspect < 1;
  // Gentle ADS: small shoulder ease + short pull-in. Hip-fire keeps the same framing.
  const side = lerp(0.48, 0.72, a) * (portrait ? 0.56 : (TOUCH.supported && camera.aspect < 1.8 ? lerp(1, IPAD_LAND_AIM_K, a) : 1));
  const tgt = _camTgt.copy(player.pos).add(_camLook.set(0, lerp(1.62, 1.55, a) - (player.crouchBlend || 0) * 0.45, 0)).addScaledVector(right, side);
  let dist = lerp(3.75, 3.25, a);
  if (A1.state === 'start') dist = 6.5;
  _camNeg.copy(f).negate();
  for (const hb of HOUSES) { const t = rayAABB(tgt, _camNeg, hb, dist); if (t < dist) dist = Math.max(0.6, t - 0.25); }
  for (const hb of PROP_COLLIDERS) { const t = rayAABB(tgt, _camNeg, hb, dist); if (t < dist) dist = Math.max(0.6, t - 0.25); }
  cam.curDist = dist; camera.position.copy(tgt).addScaledVector(f, -dist);
  const gy = groundY(camera.position.x, camera.position.z) + 0.35; if (camera.position.y < gy) camera.position.y = gy;
  const fv = portrait ? camForwardTilt(_camLook, PORTRAIT_TILT) : f;
  camera.lookAt(_camNeg.copy(camera.position).add(fv));
  // Recoverable vertical recoil kick (pitch only — never FOV).
  if (recoilKick !== 0) {
    camera.rotateX(recoilKick);
    recoilKick = lerp(recoilKick, 0, 1 - Math.exp(-(dt || 0.016) * 14));
    if (Math.abs(recoilKick) < 1e-4) recoilKick = 0;
  }
  if (settings.shake && shake > 0) {
    camera.rotation.z += (Math.random() - 0.5) * shake * 0.012;
  }
  // ADS FOV change is small and only while aiming — left click never reaches here via aimT.
  const fov = fovFix(lerp(settings.fov + (player.sprinting ? 3 : 0), settings.fov - 6, a));
  if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

// ---------------------------------------------------------------- game flow
const screens = ['overlay', 'pause', 'over', 'mapScreen', 'settings', 'controls'];
function showScreen(id) { for (const s of screens) $(s).classList.toggle('hidden', s !== id); }
function currentWeapon() { return WEAPONS[player.weapon || 0]; }
function syncWeapon() {
  if (!player.inventory) return;
  const w = player.inventory[player.weapon];
  w.ammo = player.ammo; w.reserve = player.reserve;
}
function switchWeapon(i, force = false) {
  if (!player.inventory || !player.inventory[i]) return;
  if (!player.inventory[i].unlocked) { toast(WEAPONS[i].name + ' has not been found yet'); return; }
  if (i === player.weapon && !force) return;
  syncWeapon();
  player.weapon = i; player.ammo = player.inventory[i].ammo; player.reserve = player.inventory[i].reserve;
  player.reloadT = 0; player.fireCd = Math.max(player.fireCd, 0.2);
  if (!force) sound.play('switch');
}
function cycleWeapon(dir) {
  for (let n = 1; n <= WEAPONS.length; n++) {
    const i = (player.weapon + dir * n + WEAPONS.length * 2) % WEAPONS.length;
    if (player.inventory[i].unlocked) { switchWeapon(i); return; }
  }
}
function unlock(i) {
  syncWeapon();
  if (!player.inventory[i].unlocked) {
    player.inventory[i] = { unlocked: true, ammo: WEAPONS[i].mag, reserve: WEAPONS[i].reserve };
  }
}
function giveAmmo(amount) {
  syncWeapon();
  player.inventory.forEach((w, i) => {
    if (w.unlocked) w.reserve = Math.min(WEAPONS[i].max, w.reserve + Math.ceil(WEAPONS[i].mag * amount * 1.5));
  });
  player.reserve = player.inventory[player.weapon].reserve;
}
function heal() {
  if (player.hp >= 100) { toast('Health is already full'); return; }
  if (player.medkits <= 0) { toast('No first-aid kits left'); return; }
  player.medkits--; player.hp = Math.min(100, player.hp + 50); sound.play('heal'); toast('Used first-aid kit');
}
function dodge() {
  if (player.dodgeCd > 0 || player.stamina < 22 || !player.alive) return;
  let mx = 0, my = 0;
  if (keys.KeyW || keys.ArrowUp) my--; if (keys.KeyS || keys.ArrowDown) my++;
  if (keys.KeyA || keys.ArrowLeft) mx--; if (keys.KeyD || keys.ArrowRight) mx++;
  mx += player.padX || 0; my += player.padY || 0;
  const f = new V3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)), r = new V3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
  player.dodgeDir = f.multiplyScalar(-my).addScaledVector(r, mx);
  if (player.dodgeDir.lengthSq() < 0.01) player.dodgeDir.set(-Math.sin(player.heading), 0, -Math.cos(player.heading));
  player.dodgeDir.normalize();
  player.dodgeT = 0.28; player.dodgeCd = 0.65; player.stamina -= 22; player.crouch = false;
  sound.play('dodge');
}
function damageZombie(z, amount, head = false, dir = null) {
  if (z.state === 'dead') return;
  z.hp -= amount; z.alert = true;
  z.flinch = z.kind === 'frostback' ? 0.06 : 0.22;
  if (dir) z.knock.copy(dir).setY(0).normalize().multiplyScalar(z.kind === 'frostback' ? 0.5 : 2.2);
  if (z.hp <= 0) killZombie(z);
}
function melee() {
  if (meleeCd > 0 || !player.alive || A1.state !== 'play') return;
  meleeCd = 0.65; player.meleeT = 0.3; sound.play('melee');
  const f = new V3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
  let hit = false;
  for (const z of zombies) {
    if (z.state === 'dead' || !z.group.visible) continue;
    const d = z.pos.clone().sub(player.pos); d.y = 0;
    if (d.length() < 2.3 && (d.length() < 0.8 || d.normalize().dot(f) > 0.25) && nav.clearLine(player.pos, z.pos)) {
      damageZombie(z, 2.5, false, d.lengthSq() ? d : f);
      if (z.state !== 'dead') z.flinch = 0.65;
      hit = true;
    }
  }
  if (hit) { hitT = 0.18; hud.hit.classList.remove('head'); sound.play('hit'); }
}

function resetGame(mode = 'story') {
  difficultyId = DIFFICULTY[settings.difficulty] ? settings.difficulty : 'normal';
  const sx = roadX(219) - 2.6, sz = 219;
  player.pos.copy(freeNear(sx - CX, sz - CZ, 0.4));
  Object.assign(player, { hp: 100, reloadT: 0, alive: true, heading: Math.PI, speed: 0, stamina: 100, crouch: false, crouchBlend: 0,
    dodgeT: 0, dodgeCd: 0, medkits: 2, bottles: 2, weapon: 0, fireCd: 0, raiseT: 0, aimT: 0, exhausted: false, meleeT: 0 });
  player.inventory = WEAPONS.map((w, i) => ({ unlocked: i === 0 || mode === 'survival', ammo: w.mag, reserve: w.reserve }));
  player.ammo = player.inventory[0].ammo; player.reserve = player.inventory[0].reserve;
  cam.yaw = 0; cam.pitch = -0.08; recoilKick = 0; shake = 0;
  A1.kills = 0; A1.shots = 0; A1.hits = 0; A1.time = 0; A1.headshots = 0;
  campaign.reset(mode); nav.reset();
  const starts = [[204.5, 190], [211.5, 181], [200.5, 166], [219, 174]];
  zombies.forEach((z, i) => {
    z.waiting = false;
    const initial = mode === 'survival' ? 4 : 2;
    if (i < initial) { const [x, zz] = starts[i]; placeZombie(z, x - CX, zz - CZ, 'drifter'); }
    else { placeZombie(z, 0, 0, 'drifter'); z.waiting = true; z.state = 'dead'; z.deadT = 6; z.group.visible = false; }
  });
  A1.opening = zombies.map((z) => +z.pos.distanceTo(player.pos).toFixed(1));
  clearInput();
  player.group.position.copy(player.pos); player.group.rotation.set(0, player.heading, 0);
  if (player.rig) {
    resetRig(player.rig); player.group.updateMatrixWorld(true);
    poseLegs(player, 0, 0, 0, false); poseArmsWalk(player, 0, 0, 0, 0);
    player.group.updateMatrixWorld(true);
    player.groundOff = groundRig(player);
    player.group.position.y = player.pos.y + player.groundOff;
    if (pistolMesh) pistolMesh.visible = false;
    if (holsterMesh) holsterMesh.visible = true;
  }
  tracer.visible = false; flash.visible = false; flashLight.intensity = 0;
  weaponModels.forEach((m) => { m.visible = false; });
  if (visuals) visuals.clearFootprints();
}

function checkpoint() {
  if (!campaign || campaign.mode !== 'story' || !player.alive) return;
  syncWeapon();
  const data = {
    version: 1, difficulty: difficultyId, campaign: campaign.serialize(),
    pos: player.pos.toArray(), yaw: cam.yaw,
    hp: Math.max(60, player.hp), inventory: player.inventory.map((w) => ({ ...w })), weapon: player.weapon,
    medkits: player.medkits, bottles: player.bottles,
    kills: A1.kills, shots: A1.shots, hits: A1.hits, time: A1.time, headshots: A1.headshots || 0,
  };
  A1.checkpoint = data;
  storage.set('a1desktop.save', data);
}
function validSave(d) {
  return d && d.version === 1 && d.campaign && d.campaign.mode === 'story' &&
    Number.isInteger(d.campaign.stage) && d.campaign.stage >= 0 && d.campaign.stage < STAGES.length &&
    Array.isArray(d.pos) && d.pos.length === 3 && d.pos.every(Number.isFinite) &&
    Array.isArray(d.inventory) && d.inventory.length === WEAPONS.length &&
    d.inventory.every((w) => w && Number.isFinite(w.ammo) && Number.isFinite(w.reserve)) &&
    Number.isInteger(d.weapon) && d.weapon >= 0 && d.weapon < WEAPONS.length && d.inventory[d.weapon].unlocked;
}
function loadCheckpoint(data) {
  if (!validSave(data)) { toast('No saved game is available'); return false; }
  resetGame('story');
  difficultyId = DIFFICULTY[data.difficulty] ? data.difficulty : 'normal';
  player.pos.fromArray(data.pos); collide(player.pos, 0.35); player.pos.y = snowY(player.pos.x, player.pos.z);
  player.hp = clamp(Number(data.hp) || 100, 1, 100);
  player.inventory = data.inventory.map((w) => ({ ...w }));
  player.weapon = data.weapon; player.ammo = player.inventory[player.weapon].ammo; player.reserve = player.inventory[player.weapon].reserve;
  player.medkits = data.medkits || 0; player.bottles = data.bottles || 0;
  cam.yaw = Number(data.yaw) || 0;
  for (const k of ['kills', 'shots', 'hits', 'time', 'headshots']) A1[k] = Number(data[k]) || 0;
  campaign.restore(data.campaign);
  if (data.campaign.stage > 0) {
    zombies.forEach((z, i) => { if (i < activeTarget()) respawnZombie(z); else { z.waiting = true; z.state = 'dead'; z.deadT = 6; z.group.visible = false; } });
  }
  if (campaign.stage === 4) { spawnSpecial('screamer'); alertAll(); }
  A1.checkpoint = data;
  return true;
}
function enterPlay() {
  sound.init(); clearInput();
  suppressLockShot = true;
  A1.state = 'play'; showScreen(null); lockPointer(); updateLookHint();
}
function startGame() {
  if (!A1.ready) return;
  if (A1.state === 'start') newGame('story');
  else enterPlay();
}
function newGame(mode) {
  if (!A1.ready) return;
  resetGame(mode);
  if (mode === 'story') checkpoint();
  enterPlay(); campaign.begin();
}
function continueGame() {
  if (loadCheckpoint(storage.get('a1desktop.save'))) { enterPlay(); toast('Checkpoint restored'); }
}
function retry() {
  if (A1.state === 'won') { toMenu(); return; }
  if (campaign.mode === 'story' && validSave(A1.checkpoint)) {
    loadCheckpoint(A1.checkpoint); enterPlay(); toast('Checkpoint restored');
  } else newGame(campaign.mode);
}
function pauseGame() {
  if (A1.state !== 'play') return;
  A1.state = 'paused'; clearInput(); showScreen('pause'); releasePointer(); updateLookHint();
  $('restartChapterBtn').textContent = campaign.mode === 'story' ? 'Restart from checkpoint' : 'Restart survival';
  $('quitBtn').textContent = campaign.mode === 'story' ? 'Quit to menu' : 'End survival and quit';
}
function openMap() {
  A1.state = 'map'; clearInput(); showScreen('mapScreen'); releasePointer(); campaign.drawMap($('fullmap'), true);
}
function closeMap() { enterPlay(); }
function openModal(name) {
  modalReturn = A1.state;
  A1.state = name; clearInput(); showScreen(name);
}
function closeModal() {
  A1.state = modalReturn || 'start'; modalReturn = null;
  showScreen(A1.state === 'paused' ? 'pause' : 'overlay');
}
function refreshMenu() {
  const save = storage.get('a1desktop.save');
  $('continueBtn').classList.toggle('hidden', !validSave(save));
  if (validSave(save)) $('continueBtn').querySelector('span').textContent = STAGES[save.campaign.stage].title;
  $('bestWave').textContent = storage.get('a1desktop.bestWave', 0);
}
function toMenu() {
  resetGame('story'); A1.state = 'start'; clearInput(); releasePointer();
  showScreen('overlay'); refreshMenu(); cam.yaw = 0.35;
}
function formatTime(t) { t = Math.floor(t || 0); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
function endScreen(won) {
  clearInput(); releasePointer();
  $('overTitle').textContent = won ? 'Beyond the street' : campaign.mode === 'survival' ? 'Survival ended' : 'Overrun';
  $('overText').textContent = won
    ? 'M.A.I.O.R.: "Anomaly detected. Subject flagged as possibly immune." Toby pulls you behind the snowbank as the drone turns away. Together, you leave the street behind and head toward the Stadium.'
    : campaign.mode === 'survival' ? 'You reached wave ' + campaign.wave + '.' : 'The infected caught up with Traveler. Retry from your last checkpoint.';
  $('overKills').textContent = A1.kills; $('overTime').textContent = formatTime(A1.time);
  $('overAccuracy').textContent = (A1.shots ? Math.round(A1.hits / A1.shots * 100) : 0) + '%';
  $('restartBtn').textContent = won ? 'Return to main menu' : campaign.mode === 'story' ? 'Retry checkpoint' : 'Play again';
  $('overMenuBtn').classList.toggle('hidden', won);
  showScreen('over');
}
function gameOver() {
  if (A1.state !== 'play') return;
  A1.state = 'over'; player.alive = false; sound.play('death');
  if (campaign.mode === 'survival') storage.set('a1desktop.bestWave', Math.max(storage.get('a1desktop.bestWave', 0), campaign.wave));
  endScreen(false);
}
function win() {
  A1.state = 'won'; storage.remove('a1desktop.save'); A1.checkpoint = null;
  sound.play('checkpoint'); endScreen(true);
}
$('startBtn').addEventListener('click', () => newGame('story'));
$('continueBtn').addEventListener('click', continueGame);
$('survivalBtn').addEventListener('click', () => newGame('survival'));
$('resumeBtn').addEventListener('click', startGame);
$('restartBtn').addEventListener('click', retry);
$('restartChapterBtn').addEventListener('click', retry);
$('quitBtn').addEventListener('click', toMenu);
$('overMenuBtn').addEventListener('click', toMenu);
$('closeMapBtn').addEventListener('click', closeMap);
$('settingsBtn').addEventListener('click', () => openModal('settings'));
$('pauseSettingsBtn').addEventListener('click', () => openModal('settings'));
$('controlsBtn').addEventListener('click', () => openModal('controls'));
$('pauseControlsBtn').addEventListener('click', () => openModal('controls'));
$('closeSettingsBtn').addEventListener('click', closeModal);
$('closeControlsBtn').addEventListener('click', closeModal);
$('fullscreenBtn').addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => toast('Fullscreen is unavailable'));
});

// quality — Low/Medium/Performance skip EffectComposer for integrated GPUs
const QUALITY = {
  low: { pr: 0.75, shadow: 0, snow: 900, shadowInterval: 0, post: false, env: 'low' },
  performance: { pr: 1, shadow: 512, snow: 1400, shadowInterval: 0.2, post: false, env: 'low' },
  medium: { pr: 1, shadow: 1024, snow: 2200, shadowInterval: 0.12, post: false, env: 'medium' },
  high: { pr: 1.25, shadow: 1024, snow: 4200, shadowInterval: 0.05, post: true, env: 'high' },
  ultra: { pr: 1.5, shadow: 2048, snow: 6500, shadowInterval: 0, post: true, env: 'ultra' },
};
let quality = QUALITY[settings.quality] ? settings.quality : 'medium';
function detectIntegratedGPU() {
  try {
    const gl = renderer.getContext();
    const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
    if (!ext) return false;
    const vendor = String(gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) || '');
    const gpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
    A1.gpu = (vendor + ' | ' + gpu).trim();
    const s = (vendor + ' ' + gpu).toLowerCase();
    // Real Apple Silicon GPUs are fine; only flag software / Intel UHD-class iGPUs.
    if (/apple\s+m\d|apple gpu|radeon|geforce|nvidia|amd|adreno|mali|powervr/.test(s) && !/software|swiftshader|llvmpipe|softpipe/.test(s)) return false;
    return /intel|uhd|iris|hd graphics|swiftshader|llvmpipe|softpipe|microsoft basic|apple software|mesa offscreen|gdi generic/.test(s);
  } catch (e) { return false; }
}
function applyQuality(q, opts = {}) {
  if (!QUALITY[q]) q = 'medium';
  quality = q; settings.quality = q; const Qs = QUALITY[q];
  const prCap = gpuIntegrated ? Math.min(Qs.pr, 1) : Qs.pr;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, prCap));
  sun.castShadow = Qs.shadow > 0;
  if (Qs.shadow) {
    sun.shadow.mapSize.set(Qs.shadow, Qs.shadow);
    if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
    const span = q === 'ultra' ? 28 : q === 'high' ? 24 : 18;
    sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span;
    sc.far = q === 'ultra' ? 130 : 100;
    sc.updateProjectionMatrix();
  }
  renderer.shadowMap.enabled = Qs.shadow > 0;
  renderer.shadowMap.autoUpdate = Qs.shadow > 0 && Qs.shadowInterval === 0;
  if (Qs.shadow) renderer.shadowMap.needsUpdate = true;
  if (snow) buildSnow(Qs.snow);
  applyEnvQuality(Qs.env || q);
  if (visuals) visuals.setQuality(q);
  if (!opts.silent) syncSettings();
  resize();
  A1.quality = q;
  A1.post = !!Qs.post;
}
function syncSettings() {
  for (const k of Object.keys(defaults)) {
    const el = $(k); if (!el) continue;
    if (el.type === 'checkbox') el.checked = !!settings[k]; else el.value = settings[k];
  }
  $('sensitivityOut').textContent = Number(settings.sensitivity).toFixed(1) + '×';
  $('fovOut').textContent = settings.fov + '°';
  $('volumeOut').textContent = Math.round(settings.volume * 100) + '%';
  $('musicOut').textContent = Math.round(settings.music * 100) + '%';
  hud.fps.classList.toggle('hidden', !settings.showFps);
  sound.setVolume(Number(settings.volume), Number(settings.music));
  storage.set('a1desktop.settings', settings);
}
for (const k of Object.keys(defaults)) {
  $(k).addEventListener('input', (e) => {
    const el = e.target;
    settings[k] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
    if (k === 'quality') applyQuality(settings[k]); else syncSettings();
  });
}
function toggleFps() { settings.showFps = !settings.showFps; syncSettings(); }
function resize() {
  const host = $('game'); const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (visuals) visuals.resize();
}
addEventListener('resize', resize);

// ---------------------------------------------------------------- shooting
function buildWeaponModels() {
  for (const m of weaponModels) m.parent && m.parent.remove(m);
  weaponModels = [];
  const metal = new THREE.MeshStandardMaterial({ color: '#25292c', metalness: 0.7, roughness: 0.35 });
  const wood = new THREE.MeshStandardMaterial({ color: '#65432b', roughness: 0.65 });
  for (let i = 1; i <= 2; i++) {
    const g = new THREE.Group();
    const part = (w, h, d, z, y, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(0, y, z); m.castShadow = true; g.add(m); };
    if (i === 1) {
      part(0.055, 0.055, 0.65, 0.25, 0.03, metal);
      part(0.075, 0.09, 0.23, -0.02, 0, metal);
      part(0.085, 0.075, 0.2, 0.22, -0.015, wood);
      part(0.08, 0.12, 0.28, -0.25, -0.035, wood);
    } else {
      part(0.045, 0.045, 0.48, 0.32, 0.025, metal);
      part(0.075, 0.1, 0.32, 0.02, 0, metal);
      part(0.08, 0.075, 0.25, 0.25, 0, metal);
      part(0.05, 0.18, 0.08, 0.03, -0.12, metal);
      part(0.065, 0.11, 0.24, -0.25, -0.02, metal);
      part(0.04, 0.05, 0.12, 0.02, 0.08, metal);
    }
    g.visible = false; scene.add(g); weaponModels.push(g);
  }
}
function gunPoseT() {
  // Animation blend for raising the weapon — independent of camera ADS (aimT).
  return Math.max(player.aimT, player.raiseT > 0 ? clamp(player.raiseT * 3.5, 0, 1) : 0);
}
function updateWeaponModels() {
  const aiming = gunPoseT() > 0.35;
  if (pistolMesh) pistolMesh.visible = aiming && player.weapon === 0;
  if (holsterMesh) holsterMesh.visible = !aiming || player.weapon !== 0;
  weaponModels.forEach((m, i) => {
    m.visible = aiming && player.weapon === i + 1 && player.group.visible;
    if (!m.visible) return;
    m.position.copy(player.rig.B.hand_r.getWorldPosition(new V3()));
    m.rotation.set(-cam.pitch, cam.yaw + Math.PI, 0, 'YXZ');
  });
}

const _aimO = new V3(), _aimD = new V3(), _aimHit = new V3(), _muzzle = new V3(), _shotD = new V3(), _ndc = new V3();
/** Screen-center crosshair ray in world space (Retina-safe via camera matrices). */
function crosshairRay(origin, dir) {
  // NDC (0,0) is the CSS/screen center where #reticle sits — works at any pixelRatio.
  _ndc.set(0, 0, 0.5).unproject(camera);
  origin.copy(camera.position);
  dir.copy(_ndc).sub(camera.position).normalize();
  return dir;
}
function rayWorldHit(o, d, maxRange, opts = {}) {
  let best = maxRange, hitZ = null, head = false;
  if (!opts.skipWorld) {
    for (const hb of HOUSES) { const t = rayAABB(o, d, hb, best); if (t < best) { best = t; hitZ = null; head = false; } }
    for (const hb of PROP_COLLIDERS) { const t = rayAABB(o, d, hb, best); if (t < best) { best = t; hitZ = null; head = false; } }
    for (const t of TREE_COLLIDERS) {
      const ox = o.x - t.x, oz = o.z - t.z, a = d.x * d.x + d.z * d.z;
      if (a < 1e-6) continue;
      const b = 2 * (ox * d.x + oz * d.z), c = ox * ox + oz * oz - t.r * t.r;
      const disc = b * b - 4 * a * c;
      if (disc >= 0) {
        const hit = (-b - Math.sqrt(disc)) / (2 * a);
        if (hit >= 0 && hit < best && o.y + d.y * hit < groundY(t.x, t.z) + 5) { best = hit; hitZ = null; head = false; }
      }
    }
    for (let t = 1; t < best; t += 1.5) {
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      if (y < groundY(x, z)) { best = t; hitZ = null; head = false; break; }
    }
  }
  if (!opts.skipZombies) {
    const segHit = (A, Bp, r) => {
      const u = Bp.clone().sub(A), w0 = o.clone().sub(A);
      const a = d.dot(d), b = d.dot(u), c = u.dot(u), dd = d.dot(w0), e = u.dot(w0);
      const den = a * c - b * b;
      let sc = den > 1e-8 ? (b * e - c * dd) / den : 0, tc = den > 1e-8 ? (a * e - b * dd) / den : 0;
      tc = clamp(tc, 0, 1); sc = (b * tc - dd) / a; if (sc < 0) return Infinity;
      const p1 = o.clone().addScaledVector(d, sc), p2 = A.clone().addScaledVector(u, tc);
      return p1.distanceTo(p2) < r ? sc : Infinity;
    };
    for (const z of zombies) {
      if (z.state === 'dead' || !z.group.visible) continue; const B = z.rig.B;
      const scale = z.model.scale.x;
      const hd = B.head.getWorldPosition(new V3()).add(new V3(0, 0.09 * scale, 0));
      const nk = B.neck_01.getWorldPosition(new V3()), pv = B.pelvis.getWorldPosition(new V3());
      const fl = B.foot_l.getWorldPosition(new V3()), fr = B.foot_r.getWorldPosition(new V3());
      const ft = fl.add(fr).multiplyScalar(0.5);
      const th = segHit(hd, hd, 0.16 * scale); if (th < best) { best = th; hitZ = z; head = true; }
      const tb = segHit(pv, nk, 0.25 * scale); if (tb < best) { best = tb; hitZ = z; head = false; }
      const tl = segHit(ft, pv, 0.2 * scale); if (tl < best) { best = tl; hitZ = z; head = false; }
    }
  }
  return { t: best, point: o.clone().addScaledVector(d, best), hitZ, head };
}
function faceAimNow() {
  // Snap body toward camera aim so hip-fire never leaves the gun pointing sideways.
  const blade = BLADE * (player.aimT > 0.35 ? 1 : 0.35);
  player.heading = cam.yaw + Math.PI - 0.035 + blade;
  player.group.rotation.set(0, player.heading, 0);
  player.group.updateMatrixWorld(true);
}
function shoot() {
  if (A1.state !== 'play' || !player.alive) return;
  if (player.reloadT > 0 || player.dodgeT > 0) return;
  const w = currentWeapon();
  if (player.ammo <= 0) { if (player.reserve > 0) startReload(); else { toast('Out of ammo — find supplies or use melee (V)'); sound.play('empty'); player.fireCd = 0.4; } return; }
  player.ammo--; player.fireCd = w.cooldown;
  // Raise the gun for animation only — does NOT drive camera ADS / FOV.
  player.raiseT = Math.max(player.raiseT, 0.55);
  A1.shots++;
  faceAimNow();
  // Refresh aim pose so the muzzle sits on the firing line before we measure it.
  if (player.rig) {
    const pose = gunPoseT();
    if (pose > 0.2) {
      const saved = UPPER.map((n) => player.rig.B[n] ? player.rig.B[n].quaternion.clone() : null);
      for (const n of UPPER) if (player.rig.B[n]) player.rig.B[n].quaternion.copy(player.rig.rest[n]);
      player.group.updateMatrixWorld(true); poseAim(player, cam.pitch);
      const t = pose * pose * (3 - 2 * pose);
      UPPER.forEach((n, i) => { if (saved[i]) { const aq = player.rig.B[n].quaternion.clone(); player.rig.B[n].quaternion.copy(saved[i]).slerp(aq, t); } });
      player.group.updateMatrixWorld(true);
    }
  }
  // 1) Camera → screen-center crosshair → aim point (first hit or far point).
  crosshairRay(_aimO, _aimD);
  const aimProbe = rayWorldHit(_aimO, _aimD, w.range, { skipZombies: false });
  _aimHit.copy(aimProbe.point);
  // 2) Fire from muzzle toward that aim point (not along body forward / shoulder offset).
  const hand = player.rig && player.rig.B.hand_r ? player.rig.B.hand_r.getWorldPosition(_muzzle) : _muzzle.copy(player.pos).add(new V3(0, 1.35, 0));
  _muzzle.copy(hand).addScaledVector(_aimD, player.weapon ? 0.55 : 0.28).add(new V3(0, 0.03, 0));
  _shotD.copy(_aimHit).sub(_muzzle);
  if (_shotD.lengthSq() < 1e-6) _shotD.copy(_aimD); else _shotD.normalize();

  const ads = player.aimT > 0.55;
  const moving = player.speed > 0.45;
  let spread = ads
    ? (w.pellets > 1 ? w.spread * 0.4 : 0.0012)
    : w.spread * (moving ? 1 : 0.45);
  if (player.crouch) spread *= 0.7;
  // Keep hip/ADS cone smaller than the reticle — no wild sideways drift.
  spread = Math.min(spread, ads ? 0.004 : (w.pellets > 1 ? 0.07 : 0.01));

  let anyHit = false, anyHead = false, lastPoint = null;
  const damage = new Map();
  for (let pellet = 0; pellet < w.pellets; pellet++) {
    const d = _shotD.clone();
    if (spread > 0) {
      d.x += (Math.random() - 0.5) * spread;
      d.y += (Math.random() - 0.5) * spread;
      d.z += (Math.random() - 0.5) * spread * 0.25;
      d.normalize();
    }
    // Hitscan from muzzle toward the crosshair aim point.
    const hit = rayWorldHit(_muzzle, d, w.range);
    // Prefer camera-ray zombie hit when muzzle is occluded by the player mesh/shoulder.
    let use = hit;
    if ((!hit.hitZ || hit.t < 0.35) && aimProbe.hitZ && pellet === 0 && w.pellets === 1) {
      use = { t: aimProbe.t, point: aimProbe.point, hitZ: aimProbe.hitZ, head: aimProbe.head };
    }
    if (!lastPoint || use.hitZ) lastPoint = use.point;
    if (use.hitZ) {
      anyHit = true; anyHead = anyHead || use.head;
      const falloff = w.pellets > 1 ? lerp(1, 0.45, clamp((use.t - 8) / 22, 0, 1)) : 1;
      const amount = w.damage * (use.head ? (use.hitZ.kind === 'frostback' ? 2 : 2.2) : 1) * falloff;
      const prev = damage.get(use.hitZ);
      damage.set(use.hitZ, { amount: amount + (prev ? prev.amount : 0), head: use.head || !!(prev && prev.head), dir: d });
      bloodAt(use.point);
    }
  }
  if (!lastPoint) lastPoint = _aimHit;
  tracer.geometry.setFromPoints([_muzzle.clone(), lastPoint]); tracer.visible = true; tracerT = 0.06;
  flash.position.copy(_muzzle); flash.visible = true; flash.material.rotation = Math.random() * 6;
  flashLight.position.copy(_muzzle).addScaledVector(_shotD, 0.4); flashLight.intensity = 5; flashT = 0.06;
  sound.play(w.id);
  if (settings.shake) shake = Math.min(0.8, shake + (w.pellets > 1 ? 0.45 : 0.18));
  // Tiny recoverable vertical kick only — no FOV punch, no permanent pitch drift.
  recoilKick = Math.min(0.04, recoilKick + w.recoil * (ads ? 0.5 : 0.7));
  for (const z of zombies) {
    if (z.state !== 'dead' && z.pos.distanceTo(player.pos) < w.noise) z.alert = true;
  }
  if (anyHit) {
    A1.hits++; hitT = 0.18; hud.hit.classList.toggle('head', anyHead);
    sound.play(anyHead ? 'head' : 'hit');
    for (const [z, h] of damage) {
      damageZombie(z, h.amount, h.head, h.dir);
      if (z.state === 'dead' && h.head) A1.headshots++;
    }
  }
  A1.lastShot = {
    best: +lastPoint.distanceTo(camera.position).toFixed(2),
    hit: anyHit,
    weapon: w.id,
    aimT: +player.aimT.toFixed(2),
    fov: +camera.fov.toFixed(2),
    dist: +(cam.curDist || 0).toFixed(2),
  };
  if (player.ammo === 0 && player.reserve > 0) startReload();
  syncWeapon();
}
function startReload() {
  if (A1.state !== 'play' || player.reloadT > 0 || player.ammo === currentWeapon().mag || player.reserve <= 0) return;
  player.reloadT = currentWeapon().reload; sound.play('reload');
}
function killZombie(z) {
  if (z.state === 'dead') return;
  z.state = 'dead'; z.deadT = 0; A1.kills++; z.fall = Math.random() < 0.5 ? -1 : 1;
  if (campaign) campaign.onKill(z);
}

// ---------------------------------------------------------------- update loop
let last = performance.now(), fpsAcc = 0, fpsN = 0, gameTime = 0;
function collide(p, r) {
  for (const hb of HOUSES) { const cx = clamp(p.x, hb.minX, hb.maxX), cz = clamp(p.z, hb.minZ, hb.maxZ); const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
    if (d2 < r * r) { if (d2 > 1e-8) { const d = Math.sqrt(d2); p.x = cx + (dx / d) * r; p.z = cz + (dz / d) * r; } else { const opts = [[p.x - hb.minX, -1, 0], [hb.maxX - p.x, 1, 0], [p.z - hb.minZ, 0, -1], [hb.maxZ - p.z, 0, 1]].sort((a, b) => a[0] - b[0]); p.x += opts[0][1] * (opts[0][0] + r); p.z += opts[0][2] * (opts[0][0] + r); } } }
  for (const t of TREE_COLLIDERS) { const dx = p.x - t.x, dz = p.z - t.z, rr = r + t.r, d2 = dx * dx + dz * dz; if (d2 < rr * rr && d2 > 1e-8) { const d = Math.sqrt(d2); p.x = t.x + (dx / d) * rr; p.z = t.z + (dz / d) * rr; } }
  for (const hb of PROP_COLLIDERS) { const cx = clamp(p.x, hb.minX, hb.maxX), cz = clamp(p.z, hb.minZ, hb.maxZ); const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
    if (d2 < r * r) { if (d2 > 1e-8) { const d = Math.sqrt(d2); p.x = cx + (dx / d) * r; p.z = cz + (dz / d) * r; } else { const opts = [[p.x - hb.minX, -1, 0], [hb.maxX - p.x, 1, 0], [p.z - hb.minZ, 0, -1], [hb.maxZ - p.z, 0, 1]].sort((a, b) => a[0] - b[0]); p.x += opts[0][1] * (opts[0][0] + r); p.z += opts[0][2] * (opts[0][0] + r); } } }
  const L = Math.hypot(p.x, p.z); if (L > BOUND_R) { p.x *= BOUND_R / L; p.z *= BOUND_R / L; }
}
function angLerp(a, b, t) { let d = ((b - a + Math.PI) % (2 * Math.PI)) - Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return a + d * t; }

function updatePlayer(dt, pad) {
  let mx = 0, my = 0;
  if (keys.KeyW || keys.ArrowUp) my -= 1; if (keys.KeyS || keys.ArrowDown) my += 1; if (keys.KeyA || keys.ArrowLeft) mx -= 1; if (keys.KeyD || keys.ArrowRight) mx += 1;
  let run = keys.ShiftLeft || keys.ShiftRight; let aim = mouseAim || keys.KeyQ || A1.forceAim;
  if (pad) {
    mx += pad.mx; my += pad.my; run = run || pad.run; aim = aim || pad.aim;
    const lookScale = (aim ? 1.55 : 2.85) * settings.sensitivity;
    const ySign = settings.invertY ? -1 : 1;
    cam.yaw -= pad.lx * lookScale * dt;
    cam.pitch -= pad.ly * lookScale * 0.72 * dt * ySign;
    if (pad.fireEdge || (pad.fire && currentWeapon().auto)) wantFire = true;
    if (pad.reloadEdge) wantReload = true;
  }
  player.padX = pad ? pad.mx : 0; player.padY = pad ? pad.my : 0;
  // Light exponential smoothing keeps aim crisp without macOS acceleration spikes.
  const blend = 1 - Math.exp(-dt * 42);
  smoothLookX = lerp(smoothLookX, mouseDX, blend);
  smoothLookY = lerp(smoothLookY, mouseDY, blend);
  mouseDX = mouseDY = 0;
  const sens = (aim ? 0.00155 : 0.00255) * settings.sensitivity;
  cam.yaw -= smoothLookX * sens;
  cam.pitch -= smoothLookY * sens * (settings.invertY ? -1 : 1);
  smoothLookX *= 1 - blend;
  smoothLookY *= 1 - blend;
  cam.pitch = clamp(cam.pitch, -0.75, 0.65);
  const mag = Math.min(1, Math.hypot(mx, my)); const reloading = player.reloadT > 0;
  if (run && mag > 0.01 && !aim) player.crouch = false;
  if (player.stamina <= 0) player.exhausted = true;
  if (player.stamina > 25) player.exhausted = false;
  player.sprinting = !!(run && mag > 0.01 && !aim && !player.exhausted && player.stamina > 0);
  if (player.sprinting) player.stamina = Math.max(0, player.stamina - dt * 17);
  else if (player.dodgeT <= 0) player.stamina = Math.min(100, player.stamina + dt * (mag > 0 ? 12 : 19));
  const target = mag * (aim ? 1.8 : player.crouch ? 1.25 : player.sprinting ? 5.4 : 2.8);
  player.speed = lerp(player.speed, target, 1 - Math.exp(-dt * 10));
  if (player.dodgeT > 0) {
    player.dodgeT -= dt;
    player.pos.addScaledVector(player.dodgeDir, 10 * dt);
  } else if (mag > 0.01) {
    const f = new V3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)), r = new V3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
    const dir = f.multiplyScalar(-my).addScaledVector(r, mx).normalize();
    player.pos.addScaledVector(dir, player.speed * dt);
    if (!aim && player.raiseT <= 0) player.heading = angLerp(player.heading, Math.atan2(dir.x, dir.z), 1 - Math.exp(-dt * 10));
  }
  player.dodgeCd = Math.max(0, player.dodgeCd - dt);
  meleeCd = Math.max(0, meleeCd - dt); player.meleeT = Math.max(0, player.meleeT - dt);
  player.crouchBlend = lerp(player.crouchBlend, player.crouch ? 1 : 0, 1 - Math.exp(-dt * 12));
  // Camera ADS only while RMB / Q / pad aim is held — never from left-click / raiseT.
  player.aimT = clamp(player.aimT + (aim && !reloading ? dt * 8 : -dt * 7), 0, 1);
  if (aim || player.raiseT > 0) {
    const blade = BLADE * clamp(Math.max(player.aimT, player.raiseT > 0 ? 0.45 : 0) * 1.5, 0, 1);
    player.heading = angLerp(player.heading, cam.yaw + Math.PI - 0.035 + blade, 1 - Math.exp(-dt * 18));
  }
  collide(player.pos, 0.35); player.pos.y = snowY(player.pos.x, player.pos.z);
  player.fireCd -= dt; player.raiseT -= dt;
  if (mouseHeld && currentWeapon().auto) wantFire = true;
  if (wantFire) player.fireBuffer = Math.max(player.fireBuffer || 0, 0.35);
  // Keep the buffer while cooling down so low-FPS / click timing still registers the shot.
  if (player.fireBuffer > 0 && player.fireCd <= 0) {
    shoot(); player.fireBuffer = 0;
  } else if (!wantFire && player.fireCd <= 0) {
    player.fireBuffer = Math.max(0, (player.fireBuffer || 0) - dt);
  }
  wantFire = false; if (wantReload) startReload(); wantReload = false;
  if (player.reloadT > 0) {
    player.reloadT -= dt;
    if (player.reloadT <= 0) { player.reloadT = 0; const need = currentWeapon().mag - player.ammo, take = Math.min(need, player.reserve); player.ammo += take; player.reserve -= take; syncWeapon(); }
  }
  // animation
  const walk = clamp(player.speed / 1.7, 0, 1), runA = clamp((player.speed - 1.7) / 2.6, 0, 1);
  const cycle = lerp(1.35, 2.3, runA); player.ph += (dt * player.speed / cycle) * Math.PI * 2; player.idleT += dt;
  const g = player.group; g.position.copy(player.pos); g.rotation.set(0, player.heading, 0); g.updateMatrixWorld(true);
  const rig = player.rig; resetRig(rig); g.updateMatrixWorld(true);
  rotLocal({ rig, group: g }, 'spine_01', XAX, ((5 + 9 * runA) * Math.PI) / 180 * walk);
  poseLegs(player, player.ph, walk, runA, false);
  if (player.crouchBlend > 0.01 || player.dodgeT > 0) {
    const c = Math.max(player.crouchBlend, player.dodgeT > 0 ? 0.7 : 0);
    for (const [side, sg] of [['l', 1], ['r', -1]]) {
      const sw = Math.sin(player.ph + (sg > 0 ? 0 : Math.PI)) * 0.2 * walk;
      pointM(player, 'thigh_' + side, dirFD(lerp(sw, 1.0 + sw, c), sg * 0.06));
      pointM(player, 'calf_' + side, dirFD(lerp(sw, -0.65 + sw, c), sg * 0.03));
    }
    rotLocal(player, 'spine_01', XAX, 0.25 * c);
  }
  poseArmsWalk(player, player.ph, walk, runA, player.idleT);
  const poseT = gunPoseT();
  if (poseT > 0.001) {
    const saved = UPPER.map((n) => rig.B[n] ? rig.B[n].quaternion.clone() : null);
    for (const n of UPPER) if (rig.B[n]) rig.B[n].quaternion.copy(rig.rest[n]);
    g.updateMatrixWorld(true); poseAim(player, cam.pitch);
    const t = poseT * poseT * (3 - 2 * poseT);
    UPPER.forEach((n, i) => { if (saved[i]) { const aq = rig.B[n].quaternion.clone(); rig.B[n].quaternion.copy(saved[i]).slerp(aq, t); } });
  }
  curl(player, 'r', poseT > 0.3 ? 0.9 : 0.45, 0.4); curl(player, 'l', poseT > 0.3 ? 0.8 : 0.45, 0.4);
  if (reloading) { rotLocal(player, 'hand_l', XAX, Math.sin(player.reloadT * 9) * 0.3); }
  if (player.meleeT > 0) pointM(player, 'upperarm_r', dirFD(1.5, -0.1));
  g.updateMatrixWorld(true); const off = groundRig(player); player.groundOff = lerp(player.groundOff, off, 1 - Math.exp(-dt * 20)); g.position.y = player.pos.y + player.groundOff;
  g.updateMatrixWorld(true); updateWeaponModels();
}

function prepareCompanion(group, model) {
  const rig = prepRig(model);
  const t = { group, model, rig, pos: new V3(), heading: 0, ph: 0 };
  t.restMin = initCharacter(group, rig);
  return t;
}
function animateCompanion(t, dt, moving) {
  t.ph += dt * moving * 3.5;
  t.group.position.copy(t.pos); t.group.rotation.set(0, t.heading, 0); t.group.updateMatrixWorld(true);
  resetRig(t.rig); t.group.updateMatrixWorld(true);
  const walk = clamp(moving / 1.7, 0, 1), run = clamp((moving - 1.7) / 2.6, 0, 1);
  poseLegs(t, t.ph, walk, run, false); poseArmsWalk(t, t.ph, walk, run, performance.now() / 1000);
  t.group.updateMatrixWorld(true); t.group.position.y = t.pos.y + groundRig(t);
  t.group.updateMatrixWorld(true);
}

let groanTimer = 3;
function spatial(pos) {
  const dx = pos.x - player.pos.x, dz = pos.z - player.pos.z, d = Math.hypot(dx, dz);
  const pan = d > 0.01 ? (dx * Math.cos(cam.yaw) - dz * Math.sin(cam.yaw)) / d : 0;
  return { v: clamp(1 - d / 40, 0, 1), pan };
}
function updateZombies(dt) {
  nav.update(dt, player.pos, campaign.lure);
  groanTimer -= dt;
  if (groanTimer <= 0) {
    groanTimer = 2.5 + Math.random() * 4;
    const live = zombies.filter((z) => z.state !== 'dead' && z.group.visible);
    if (live.length) {
      const z = live[(Math.random() * live.length) | 0], sp = spatial(z.pos);
      if (sp.v > 0) sound.play('groan', sp.v, sp.pan);
    }
  }
  for (const z of zombies) {
    const g = z.group;
    if (z.state === 'dead') {
      if (z.waiting) {
        z.deadT += dt;
        if (z.deadT > 7) {
          z.deadT = 6;
          const live = zombies.filter((o) => o.state !== 'dead' && !o.waiting).length;
          if (live < activeTarget()) respawnZombie(z);
        }
        continue;
      }
      z.deadT += dt; const t = clamp(z.deadT / 0.6, 0, 1); g.rotation.x = -z.fall * (Math.PI / 2) * (t * t) * 0.97; g.position.y = z.pos.y + 0.1 * t;
      if (z.deadT > 4) { const s = clamp((z.deadT - 4) / 1.5, 0, 1); g.position.y = z.pos.y - s * 0.5; }
      if (z.deadT > 5.5) {
        g.visible = false;
        if (z.deadT > 8) {
          const live = zombies.filter((o) => o !== z && o.state !== 'dead' && !o.waiting).length;
          if (live < activeTarget()) respawnZombie(z); else { z.waiting = true; z.deadT = 6; }
        }
      }
      g.updateMatrixWorld(true); continue;
    }
    const dx = player.pos.x - z.pos.x, dz = player.pos.z - z.pos.z, d = Math.hypot(dx, dz);
    // Relocate enemies left far behind, outside the player's immediate view.
    if (d > 75) { respawnZombie(z, z.kind); continue; }
    const detect = player.crouch ? 7 : player.sprinting ? 25 : flashlightOn ? 23 : 17;
    if (d < detect && (d < 4 || nav.clearLine(z.pos, player.pos))) z.alert = true;
    if (campaign.mode === 'survival' && d < 40) z.alert = true;
    if (z.alert && d > 48 && campaign.mode === 'story') z.alert = false;

    const def = ENEMIES[z.kind];
    let moving = 0, sp = 0;
    let target = null;
    if (campaign.lure && Math.hypot(campaign.lure.x - z.pos.x, campaign.lure.z - z.pos.z) < 45) target = campaign.lure;
    else if (z.alert) target = player.pos;

    if (z.kind === 'screamer' && z.alert && !campaign.lure) {
      z.screamCd -= dt;
      if (z.screamCd <= 0 && d < 30) {
        z.screamT = 1.2; z.screamCd = 12;
        const a = spatial(z.pos); sound.play('scream', Math.max(0.3, a.v), a.pan);
        alertAll(); toast('A Screamer alerted the infected nearby');
      }
    }
    if (z.screamT > 0) z.screamT -= dt;
    if (A1.state === 'play' && player.alive && z.flinch <= 0 && z.screamT <= 0 && campaign.scanT <= 0) {
      let dir = null;
      if (target) {
        const td = Math.hypot(target.x - z.pos.x, target.z - z.pos.z);
        const stop = target === player.pos ? (z.kind === 'screamer' ? 6 : 1.05) : 1.2;
        if (td > stop) {
          dir = nav.direction(z.pos, target, target === player.pos ? 'player' : 'lure');
          sp = z.speed;
          if (z.kind === 'runner') {
            z.tire += dt;
            if (z.tire % 5 > 3.2) sp *= 0.4;
          }
        }
      } else {
        z.wander += (Math.random() - 0.5) * dt * 2;
        const nx = z.pos.x + Math.sin(z.wander) * 1.5, nz = z.pos.z + Math.cos(z.wander) * 1.5;
        if (z.pos.distanceTo(z.home) > 5) z.wander = Math.atan2(z.home.x - z.pos.x, z.home.z - z.pos.z);
        if (isFree(nx, nz, 0.35)) { dir = { x: Math.sin(z.wander), z: Math.cos(z.wander) }; sp = 0.3; }
        else z.wander += Math.PI * 0.7;
      }
      if (dir) {
        z.pos.x += dir.x * sp * dt; z.pos.z += dir.z * sp * dt; moving = 1;
        z.heading = angLerp(z.heading, Math.atan2(dir.x, dir.z), 1 - Math.exp(-dt * 5));
      }
    }
    if (z.knock && z.knock.lengthSq() > 0.001) { z.pos.addScaledVector(z.knock, dt); z.knock.multiplyScalar(Math.exp(-dt * 8)); }
    for (const o of zombies) {
      if (o === z || o.state === 'dead' || o.waiting) continue;
      const ex = z.pos.x - o.pos.x, ez = z.pos.z - o.pos.z, e2 = ex * ex + ez * ez;
      if (e2 < 0.64 && e2 > 1e-6) { const e = Math.sqrt(e2), push = (0.8 - e) * 0.5; z.pos.x += ex / e * push; z.pos.z += ez / e * push; }
    }
    collide(z.pos, 0.3); z.pos.y = groundY(z.pos.x, z.pos.z);
    if (player.alive && d < (z.kind === 'frostback' ? 1.55 : 1.25) && A1.state === 'play' && campaign.scanT <= 0) {
      z.attackT += dt;
      if (z.attackT > 1.1) {
        z.attackT = 0;
        if (player.dodgeT <= 0) {
          player.hp = Math.max(0, player.hp - def.damage * diff().damage);
          dmgT = 0.35; shake = 0.8; sound.play('hurt');
          if (player.hp <= 0) gameOver();
        }
      }
    } else z.attackT = Math.min(z.attackT, 0.6);
    z.flinch -= dt; z.ph += dt * Math.max(0.5, sp) * 2.8 * (moving ? 1 : 0.3);
    g.position.copy(z.pos); g.rotation.set(z.flinch > 0 ? -0.18 : 0, z.heading, 0); g.updateMatrixWorld(true);
    const ch = z; resetRig(z.rig); g.updateMatrixWorld(true);
    rotLocal(ch, 'spine_02', XAX, ((z.kind === 'runner' ? 25 : 14) * Math.PI) / 180);
    rotLocal(ch, 'spine_01', ZAX, Math.sin(z.ph) * 0.08);
    poseLegs(ch, z.ph, 1, z.kind === 'runner' && moving ? 0.6 : 0, true);
    for (const [side, sg] of [['l', 1], ['r', -1]]) {
      const reach = (z.reach + (side === 'l' ? 1 : 0)) % 2 ? 0.6 : 0.15;
      const w = reach + Math.sin(z.ph * 0.5 + sg) * 0.1 + (d < 3 ? 0.4 : 0);
      pointM(ch, 'upperarm_' + side, conv(sg * 0.25, -w, -1));
      pointM(ch, 'lowerarm_' + side, conv(sg * 0.05, -0.5 - w, -0.6));
    }
    rotLocal(ch, 'neck_01', ZAX, 0.2 * Math.sin(z.seed + z.ph * 0.3));
    rotLocal(ch, 'head', XAX, z.screamT > 0 ? -0.4 : 0.15);
    g.updateMatrixWorld(true); g.position.y = z.pos.y + groundRig(z); g.updateMatrixWorld(true);
  }
}

let mapTimer = 0;
function updateHUD(dt) {
  const visible = ['play', 'paused', 'map'].includes(A1.state) || (modalReturn === 'paused');
  $('hud').classList.toggle('hidden', !visible);
  if (!visible) return;
  hud.hpFill.style.width = player.hp + '%'; setText(hud.hpNum, 'hp', String(Math.ceil(player.hp)));
  $('vitals').classList.toggle('low', player.hp < 30);
  $('staminaFill').style.width = player.stamina + '%';
  setText($('medkits'), 'med', String(player.medkits)); setText($('bottles'), 'bot', String(player.bottles));
  setText($('stance'), 'stance', player.dodgeT > 0 ? 'Dodging' : player.crouch ? 'Crouching' : player.sprinting ? 'Sprinting' : 'Standing');
  setText(hud.ammo, 'am', String(player.ammo)); setText(hud.reserve, 'rs', '/ ' + player.reserve);
  setText($('weaponName'), 'wn', currentWeapon().name);
  const slots = WEAPONS.map((w, i) => `<div class="slot ${i === player.weapon ? 'active' : ''} ${player.inventory[i].unlocked ? '' : 'locked'}">${i + 1} &nbsp; ${player.inventory[i].unlocked ? w.name : 'Locked'}</div>`).join('');
  if (hudCache.slots !== slots) { hudCache.slots = slots; $('weaponSlots').innerHTML = slots; }
  setText(hud.kills, 'k', A1.kills + ' infected down');
  const ob = campaign.objective();
  setText($('objectiveTitle'), 'ot', ob.title); setText($('objectiveText'), 'ox', ob.text);
  setText($('chapter'), 'ch', campaign.mode === 'story' ? 'ACT I · ' + Math.min(campaign.stage + 1, STAGES.length) + ' / ' + STAGES.length : 'MASSILLON, OHIO');
  $('holdBar').classList.toggle('hidden', !(campaign.mode === 'story' && campaign.stage === 4));
  $('holdBar').firstElementChild.style.width = clamp(campaign.hold / 35, 0, 1) * 100 + '%';
  const near = campaign.nearest();
  $('interaction').classList.toggle('hidden', !near || A1.state !== 'play');
  if (near) setText($('interactionText'), 'it', near.label);
  hud.reticle.classList.toggle('aim', player.aimT > 0.6);
  setText(hud.reload, 'rl', player.reloadT > 0 ? 'Reloading…' : player.ammo === 0 ? (player.reserve > 0 ? 'Press R to reload' : 'Out of ammo') : '');
  hitT -= dt; hud.hit.style.opacity = hitT > 0 ? 1 : 0;
  dmgT -= dt; hud.dmg.style.opacity = Math.max(0, dmgT * 2.2) + (player.hp < 30 ? 0.25 : 0);

  const angle = ((-cam.yaw * 180 / Math.PI) % 360 + 360) % 360;
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  setText($('compassDir'), 'dir', dirs[Math.round(angle / 45) % 8]);

  let targets = campaign.targets();
  if (campaign.mode === 'story' && campaign.stage === 0) targets = zombies.filter((z) => z.state !== 'dead' && z.group.visible);
  let target = null, best = Infinity;
  for (const t of targets) { const d = t.pos.distanceTo(player.pos); if (d < best) { best = d; target = t; } }
  const wp = $('waypoint');
  if (target) {
    camera.updateMatrixWorld();
    const v = target.pos.clone().add(new V3(0, 2.2, 0)).project(camera);
    let x = (v.x + 1) / 2, y = (1 - v.y) / 2;
    if (v.z > 1) { x = 1 - x; y = 0.8; }
    x = clamp(x, 0.06, 0.94); y = clamp(y, 0.12, 0.78);
    wp.style.left = x * 100 + '%'; wp.style.top = y * 100 + '%';
    setText($('waypointText'), 'wp', Math.round(best) + ' m');
    wp.classList.remove('hidden');
  } else wp.classList.add('hidden');
  mapTimer -= dt;
  if (mapTimer <= 0) { mapTimer = 0.1; campaign.drawMap($('minimap')); }
}

let lastRenderError = false;
const _padQuiet = { fireEdge: false, reloadEdge: false, edges: {} };
function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = (now - last) / 1000; last = now;
  fpsAcc += rawDt; fpsN++; A1.frames++;
  if (fpsAcc >= 1) { A1.fps = Math.round((fpsN / fpsAcc) * 10) / 10; fpsN = 0; fpsAcc = 0; setText(hud.fps, 'fps', A1.fps + ' fps'); }
  if (!A1.ready) return;
  const pad = readPad(); handlePad(pad);
  // Preserve real-time movement at lower frame rates with bounded substeps.
  const elapsed = Math.min(rawDt, 0.25);
  const steps = Math.max(1, Math.ceil(elapsed / 0.05));
  const dt = elapsed / steps;
  for (let i = 0; i < steps; i++) {
    if (A1.state === 'play') {
      gameTime += dt; A1.time += dt;
      let padStep = null;
      if (pad) {
        if (i === 0) padStep = pad;
        else {
          Object.assign(_padQuiet, pad);
          _padQuiet.fireEdge = false;
          _padQuiet.reloadEdge = false;
          _padQuiet.edges = pad.edges;
          padStep = _padQuiet;
        }
      }
      updatePlayer(dt, padStep);
      if (A1.state === 'play') { updateZombies(dt); campaign.update(dt); campaign.updateDialogue(dt); }
    }
  }
  if (A1.state === 'start') {
    cam.yaw += elapsed * 0.035;
    player.group.position.copy(player.pos);
  }
  shake = Math.max(0, shake - elapsed * 4);
  updateCamera(elapsed);
  const playing = A1.state === 'play';
  if (playing || A1.state === 'start') updateSnow(elapsed, now / 1000);
  updateHUD(playing ? elapsed : 0);
  if (tracerT > 0 && playing) { tracerT -= elapsed; if (tracerT <= 0) tracer.visible = false; }
  if (flashT > 0 && playing) { flashT -= elapsed; if (flashT <= 0) { flash.visible = false; flashLight.intensity = 0; } }
  for (const pf of puffs) if (pf.s.visible && playing) {
    pf.t += elapsed; pf.s.position.addScaledVector(pf.v, elapsed); pf.v.y -= elapsed * 3;
    pf.s.scale.setScalar(0.12 + pf.t * 0.5); pf.s.material.opacity = Math.max(0, 1 - pf.t * 2.5);
    if (pf.t > 0.4) pf.s.visible = false;
  }
  sun.position.copy(player.pos).addScaledVector(SUN_DIR, 60); sun.target.position.copy(player.pos); sun.target.updateMatrixWorld();
  const Qs = QUALITY[quality] || QUALITY.medium;
  if (Qs.shadow > 0 && Qs.shadowInterval > 0) {
    shadowClock -= elapsed;
    if (shadowClock <= 0) {
      shadowClock = Qs.shadowInterval;
      renderer.shadowMap.needsUpdate = true;
    }
  } else if (Qs.shadow > 0 && Qs.shadowInterval === 0) {
    renderer.shadowMap.needsUpdate = true;
  }
  visuals.update(playing || A1.state === 'start' ? elapsed : 0, playing, flashlightOn, () => sound.play('step', player.crouch ? 0.35 : player.sprinting ? 1.2 : 0.8));
  let near = 0;
  for (const z of zombies) if (z.state !== 'dead' && z.alert && z.pos.distanceToSquared(player.pos) < 225) near++;
  sound.update(Math.min(1, near / 4), playing);
  try { visuals.render(elapsed); }
  catch (err) {
    if (!lastRenderError) { console.error(err); A1.errors.push(String(err)); lastRenderError = true; }
    renderer.render(scene, camera);
  }
  // Auto step-down on sustained low FPS during the first ~2s of play (integrated GPUs).
  if (!autoQualityDone && playing) {
    bootFpsAcc += elapsed; bootFpsN++;
    if (bootFpsAcc >= 2) {
      autoQualityDone = true;
      const avg = bootFpsN / bootFpsAcc;
      A1.bootFps = Math.round(avg * 10) / 10;
      if (avg < 35 && (quality === 'ultra' || quality === 'high' || quality === 'medium')) {
        const next = gpuIntegrated || quality === 'medium' ? 'performance' : 'medium';
        applyQuality(next);
        toast('Graphics lowered for smoother play (' + Math.round(avg) + ' fps)');
        settings.showFps = true; syncSettings();
      }
    }
  }
  A1.calls = renderer.info.render.calls; A1.tris = renderer.info.render.triangles;
  A1.player = { x: +player.pos.x.toFixed(2), z: +player.pos.z.toFixed(2), hp: player.hp, ammo: player.ammo, reserve: player.reserve, aimT: +player.aimT.toFixed(2), weapon: currentWeapon().id };
}

// test helpers (used by the automated checks; harmless in play)
A1.lookAtZombie = (i = 0) => { const live = zombies.filter((z) => z.state !== 'dead' && z.group.visible); live.sort((a, b) => a.pos.distanceTo(player.pos) - b.pos.distanceTo(player.pos)); const z = A1._target && A1._target.state !== 'dead' ? A1._target : live[i]; if (!z) return false;
  const tgt = z.rig.B.spine_03.getWorldPosition(new V3()); for (let k = 0; k < 6; k++) { updateCamera(0); const d = tgt.clone().sub(camera.position); cam.yaw = Math.atan2(-d.x, -d.z); cam.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); } return true; };
A1.placeZombieAhead = (dist = 9, side = 0) => { const live = zombies.filter((z) => z.state !== 'dead'); const z = live[0]; if (!z) return false; const f = new V3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)), r = new V3(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
  const X = player.pos.x + f.x * dist + r.x * side, Z = player.pos.z + f.z * dist + r.z * side; placeZombie(z, X, Z); z.speed = 0; z.alert = false; A1._target = z; return true; };
A1._player = player; A1.setHP = (v) => { player.hp = v; }; A1._V3 = V3;
A1.proj = () => { const out = {}; const W = canvas.clientWidth; for (const n of ['pelvis', 'head', 'spine_03', 'hand_r', 'hand_l', 'upperarm_r', 'upperarm_l']) { const b = player.rig.B[n]; if (!b) continue; const v = b.getWorldPosition(new V3()).project(camera); out[n] = [+((v.x + 1) / 2 * 100).toFixed(1), +((1 - v.y) / 2 * 100).toFixed(1)]; } out.aimT = +player.aimT.toFixed(2); out.heading = +player.heading.toFixed(3); out.yaw = +cam.yaw.toFixed(3); return out; };
A1.camYP = () => [+cam.yaw.toFixed(4), +cam.pitch.toFixed(4)];
A1.fire = () => { wantFire = true; };
A1.camFrame = () => ({ fov: +camera.fov.toFixed(3), dist: +(cam.curDist || 0).toFixed(3), yaw: +cam.yaw.toFixed(4), pitch: +cam.pitch.toFixed(4), aimT: +player.aimT.toFixed(3), raiseT: +player.raiseT.toFixed(3), recoilKick: +recoilKick.toFixed(4) });
A1.crosshairHit = () => {
  crosshairRay(_aimO, _aimD);
  const hit = rayWorldHit(_aimO, _aimD, 80);
  const p = hit.point.clone().project(camera);
  return {
    ndcX: +p.x.toFixed(4), ndcY: +p.y.toFixed(4),
    screenX: +((p.x + 1) / 2 * 100).toFixed(2),
    screenY: +((1 - p.y) / 2 * 100).toFixed(2),
    t: +hit.t.toFixed(2),
    zombie: !!(hit.hitZ),
  };
};
A1.zombieStates = () => zombies.map((z) => ({ state: z.state, hp: z.hp, d: +z.pos.distanceTo(player.pos).toFixed(1) }));
A1.setQuality = applyQuality;
A1.bodyBox = () => { player.group.updateMatrixWorld(true); camera.updateMatrixWorld(true); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const v = new V3(); player.group.traverse((o) => { if (!o.isMesh && !o.isSkinnedMesh) return; const p = o.geometry.attributes.position; const st = Math.max(1, Math.floor(p.count / 3000)); for (let i = 0; i < p.count; i += st) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(p, i); v.applyMatrix4(o.matrixWorld).project(camera); const sx = (v.x + 1) / 2 * 100, sy = (1 - v.y) / 2 * 100; x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); } }); return { x0: +x0.toFixed(1), x1: +x1.toFixed(1), top: +y0.toFixed(1), bot: +y1.toFixed(1) }; };
A1.bodyBoxX = () => { player.group.updateMatrixWorld(true); camera.updateMatrixWorld(true); const xs = [], ys = []; const v = new V3(); player.group.traverse((o) => { if (!o.isMesh && !o.isSkinnedMesh) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(p, i); v.applyMatrix4(o.matrixWorld).project(camera); xs.push((v.x + 1) / 2 * 100); ys.push((1 - v.y) / 2 * 100); } }); xs.sort((a, b) => a - b); ys.sort((a, b) => a - b); const q = (arr, f) => +arr[Math.min(arr.length - 1, Math.floor(f * arr.length))].toFixed(1); return { n: xs.length, min: q(xs, 0), p01: q(xs, 0.001), p1: q(xs, 0.01), p99: q(xs, 0.99), p999: q(xs, 0.999), max: +xs[xs.length - 1].toFixed(1), ymin: q(ys, 0), ymax: +ys[ys.length - 1].toFixed(1) }; };
A1.meshX = () => { player.group.updateMatrixWorld(true); const out = []; const v = new V3(); player.group.traverse((o) => { if (!o.isMesh && !o.isSkinnedMesh) return; const p = o.geometry.attributes.position; let a = 1e9, b = -1e9; for (let i = 0; i < p.count; i++) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(p, i); v.applyMatrix4(o.matrixWorld).project(camera); const sx = (v.x + 1) / 2 * 100; a = Math.min(a, sx); b = Math.max(b, sx); } out.push([o.name || o.parent.name, p.count, +a.toFixed(1), +b.toFixed(1)]); }); return out; };
A1.horizon = () => { const cam2 = camera; const d = new V3(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)).multiplyScalar(5000).add(camera.position).project(camera); return +(((1 - d.y) / 2) * 100).toFixed(1); };
A1.pause = () => { if (A1.state === 'play') pauseGame(); };
A1.touchState = () => ({ supported: TOUCH.supported, mx: TOUCH.mx, my: TOUCH.my, run: TOUCH.run, aim: TOUCH.aim, fire: TOUCH.fireHeld });
A1.setView = (x, z, yaw, pitch) => { player.pos.set(x, snowY(x, z), z); cam.yaw = yaw; cam.pitch = pitch; updateCamera(0); };
A1.worldInfo = () => ({ tris: A1.worldTris, trees: A1.trees, cars: A1.cars, mailboxes: A1.mailboxes, fences: A1.fences, fps: A1.fps, calls: A1.calls, quality, post: !!(visuals && visuals.usesPost && visuals.usesPost()), locked, integrated: gpuIntegrated, gpu: A1.gpu || null });
A1.isLocked = () => locked;
A1.ingestLook = (dx, dy) => ingestLookDelta(dx, dy);
A1.setDragLook = (v) => { dragLook = !!v; };
A1.armLockClick = () => { suppressLockShot = true; dragLook = false; };

// ---------------------------------------------------------------- boot
(async function boot() {
  try {
    resize(); setText($('loadMsg'), 'lm', 'Building the street');
    await new Promise((r) => setTimeout(r, 30));
    gpuIntegrated = detectIntegratedGPU();
    A1.integrated = gpuIntegrated;
    // Prefer Medium (or Performance on known iGPUs). On integrated GPUs, auto-step High/Ultra down.
    if (!storage.get('a1desktop.settings')) {
      quality = gpuIntegrated ? 'performance' : 'medium';
      settings.quality = quality;
      if (gpuIntegrated) settings.showFps = true;
    } else if (!QUALITY[settings.quality]) {
      quality = 'medium'; settings.quality = 'medium';
    } else {
      quality = settings.quality;
      if (gpuIntegrated && (quality === 'high' || quality === 'ultra')) {
        quality = 'medium';
        settings.quality = 'medium';
        settings.showFps = true;
      }
    }
    const worldQ = (QUALITY[quality] && QUALITY[quality].env) || (gpuIntegrated ? 'medium' : 'medium');
    buildWorld(scene, A1, worldQ === 'ultra' || worldQ === 'high' ? worldQ : 'medium'); SPAWNS = spawnPoints();
    scene.userData.oldSky = A1.sky;
    setText($('loadMsg'), 'lm', 'Preparing winter lighting');
    visuals = createVisuals({ renderer, scene, camera, sun, hemi, player: Object.assign(player, { flashLight: flashLight }) });
    nav = new Navigation();
    setText($('loadMsg'), 'lm', 'Loading the survivor');
    await loadPlayer(await survivorBuffer());
    await loadZombieProto();
    for (let i = 0; i < 16; i++) makeZombie(i);
    campaign = new Campaign({
      scene, player, cam, A1, sound, zombies, nav,
      zombieProto: () => zombieProto, prepareCompanion, animateCompanion,
      spawnSpecial, alertAll, giveAmmo, unlock, toast, checkpoint, win,
    });
    buildSnow(QUALITY[quality].snow);
    resetGame('story');
    applyQuality(quality);
    setText($('loadMsg'), 'lm', 'Preparing shaders');
    updateCamera(0);
    try { renderer.compile(scene, camera); } catch (e) {}
    cam.yaw = 0.35; cam.pitch = -0.06;
    A1.ready = true; A1.state = 'start';
    $('loading').classList.add('hidden'); $('startPanel').classList.remove('hidden');
    refreshMenu();
    if (gpuIntegrated) toast('Mac / integrated GPU profile ready — Medium/Performance recommended');
  } catch (err) {
    console.error(err); A1.errors.push(String(err && err.message || err));
    setText($('loadMsg'), 'lm', 'Could not load: ' + (err && err.message || err));
  }
})();
A1.desktop = {
  get campaign() { return campaign; }, get nav() { return nav; },
  settings, sound, zombies, switchWeapon, newGame, continueGame, retry, toMenu,
  checkpoint, openMap, closeMap, heal, dodge, melee,
  simulate(seconds) {
    const n = Math.ceil(seconds / 0.05);
    for (let i = 0; i < n && A1.state === 'play'; i++) {
      const dt = 0.05; gameTime += dt; A1.time += dt;
      updatePlayer(dt, null);
      if (A1.state === 'play') { updateZombies(dt); campaign.update(dt); campaign.updateDialogue(dt); }
    }
    updateCamera(0); updateHUD(0);
  },
};
requestAnimationFrame(frame);
