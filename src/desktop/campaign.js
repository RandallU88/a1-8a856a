import * as THREE from 'three';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { SCENE } from '../scene_data.js';
import { CX, CZ, HOUSES, BOUND_R, roadX, snowY } from '../environment.js';
import { freeNear, glowTex } from './visuals.js';
import { STAGES, WEAPONS, ENEMIES } from './data.js';

const $ = (id) => document.getElementById(id);
export const roadPoint = (z, offset = 0) => freeNear(roadX(z) - CX + offset, z - CZ, 0.8);

export class Campaign {
  constructor(ctx) {
    this.c = ctx;
    this.mode = 'story'; this.stage = 0; this.progress = 0; this.hold = 0;
    this.wave = 1; this.waveKills = 0; this.waveBreak = 0;
    this.items = []; this.dialogues = []; this.dialogueT = 0;
    this.group = new THREE.Group(); ctx.scene.add(this.group);
    this.lure = null; this.projectiles = [];
    this.drone = this.makeDrone(); ctx.scene.add(this.drone);
    this.scanT = 0;
    this.buildItems();
  }

  makeDrone() {
    const g = new THREE.Group();
    const dark = new THREE.MeshStandardMaterial({ color: '#252c33', metalness: 0.7, roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.65, 20, 12), dark); body.scale.set(1, 0.45, 1.25); g.add(body);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 0.25, 0.12) }));
    eye.position.set(0, -0.08, 0.72); g.add(eye);
    g.userData.rotors = [];
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.12), dark);
      arm.position.set(x * 0.55, 0, z * 0.45); arm.rotation.y = Math.atan2(-z * 0.45, x * 0.55); g.add(arm);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 8, 24), dark);
      ring.rotation.x = Math.PI / 2; ring.position.set(x * 1.15, 0.08, z * 0.9); g.add(ring);
      const rotor = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.025, 0.09), dark);
      rotor.position.copy(ring.position); g.add(rotor); g.userData.rotors.push(rotor);
    }
    const beam = new THREE.Mesh(new THREE.ConeGeometry(2.2, 7, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#ff4030', transparent: true, opacity: 0.10, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    beam.position.y = -3.5; g.add(beam);
    g.visible = false; return g;
  }

  marker(color) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.65, 0.82, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.06; g.add(ring);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 5, 24, 1, true), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { color: { value: new THREE.Color(color) } },
      vertexShader: 'varying float h; void main(){h=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: 'uniform vec3 color; varying float h; void main(){gl_FragColor=vec4(color, (1.0-h)*0.10);}',
    }));
    beam.position.y = 2.5; g.add(beam);
    return g;
  }

  addItem(type, pos, label, stage = -1) {
    const colors = { cache: '#f2b35e', ammo: '#e8c77d', health: '#8ed6a0', bottle: '#8fc6e8', toby: '#f2b35e', phone: '#f2b35e', exit: '#8ed6a0' };
    const g = new THREE.Group(); g.position.copy(pos);
    const marker = this.marker(colors[type]); g.add(marker);
    const wood = new THREE.MeshStandardMaterial({ color: '#6c5138', roughness: 0.85 });
    const dark = new THREE.MeshStandardMaterial({ color: '#30383b', metalness: 0.4, roughness: 0.6 });
    const box = (w, h, d, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    if (type === 'cache') {
      box(1.15, 0.65, 0.75, wood, 0, 0.34, 0);
      box(1.2, 0.1, 0.8, dark, 0, 0.7, 0);
      for (const x of [-0.38, 0.38]) box(0.09, 0.7, 0.79, dark, x, 0.35, 0);
      box(0.8, 0.035, 0.5, new THREE.MeshStandardMaterial({ color: '#e8edf0' }), 0, 0.77, 0);
    } else if (type === 'ammo' || type === 'health') {
      const mat = new THREE.MeshStandardMaterial({ color: type === 'health' ? '#d9ded5' : '#596044', roughness: 0.6 });
      box(0.48, 0.3, 0.34, mat, 0, 0.22, 0);
      if (type === 'health') {
        const red = new THREE.MeshBasicMaterial({ color: '#b84435' });
        box(0.25, 0.015, 0.08, red, 0, 0.38, 0); box(0.08, 0.015, 0.25, red, 0, 0.38, 0);
      }
    } else if (type === 'bottle') {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.32, 12), new THREE.MeshStandardMaterial({ color: '#6f9f91', roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.8 }));
      b.position.y = 0.2; g.add(b);
    } else if (type === 'phone') {
      box(0.65, 0.9, 0.45, dark, 0, 0.45, 0);
      const p = box(0.22, 0.06, 0.38, new THREE.MeshStandardMaterial({ color: '#111820', emissive: '#6da9c9', emissiveIntensity: 1.5 }), 0, 0.94, 0);
      p.rotation.y = 0.3;
    }
    if (stage < 0) marker.children[1].visible = false;
    this.group.add(g);
    const item = { id: this.items.length, type, pos: g.position, group: g, marker, label, stage, taken: false };
    this.items.push(item); return item;
  }

  buildItems() {
    this.caches = [
      this.addItem('cache', roadPoint(190, -2.7), 'Search supply cache', 1),
      this.addItem('cache', roadPoint(164, 2.7), 'Search supply cache', 1),
      this.addItem('cache', roadPoint(207, 2.8), 'Search supply cache', 1),
    ];
    this.toby = this.addItem('toby', roadPoint(178, -3.0), 'Call out to Toby', 2);
    this.phone = this.addItem('phone', roadPoint(153, -2.5), 'Answer the phone', 3);
    this.exit = this.addItem('exit', roadPoint(137, 0), 'Reach the meeting point', 5);
    const extras = [
      ['ammo', 216, 1.8], ['health', 198, 2.5], ['bottle', 201, -1.5],
      ['ammo', 181, 1.5], ['health', 171, -2.4], ['ammo', 157, 2.4],
      ['bottle', 145, -2], ['health', 143, 2.5], ['ammo', 228, -2],
      ['health', 240, 2], ['ammo', 250, -2], ['bottle', 235, -1],
      ['ammo', 265, 2], ['health', 275, -2],
    ];
    for (const [t, z, o] of extras) this.addItem(t, roadPoint(z, o), t === 'ammo' ? 'Take ammunition' : t === 'health' ? 'Take first-aid kit' : 'Take glass bottles');
  }

  makeToby() {
    if (this.companion || !this.c.zombieProto()) return;
    const model = skClone(this.c.zombieProto());
    model.traverse((o) => {
      if (o.isMesh) {
        const name = o.material.name || '';
        const color = /Z_Body/.test(name) ? '#b58c70' : /Jeans/.test(name) ? '#354454' : '#b66b32';
        o.material = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
        o.castShadow = true; o.frustumCulled = false;
      }
    });
    model.scale.setScalar(0.68);
    const group = new THREE.Group(); group.add(model); this.c.scene.add(group);
    this.companion = this.c.prepareCompanion(group, model);
    group.visible = false;
  }

  reset(mode = this.mode) {
    this.mode = mode; this.stage = 0; this.progress = 0; this.hold = 0;
    this.wave = 1; this.waveKills = 0; this.waveBreak = 0; this.scanT = 0;
    this.lure = null; this.dialogues = []; this.dialogueT = 0;
    for (const p of this.projectiles) this.c.scene.remove(p.mesh);
    this.projectiles = [];
    for (const it of this.items) it.taken = false;
    this.drone.visible = false;
    this.makeToby();
    if (this.companion) this.companion.group.visible = false;
    this.refresh();
  }

  begin() {
    if (this.mode === 'story') {
      this.say('Traveler', 'Last winter, one of them bit me. I never turned. Nobody out here can know that.', 6);
      this.say('Traveler', 'Two of the infected are coming up the street. I can stay quiet, or clear a way through.', 5);
    } else {
      this.say('Blackout radio', 'Traveler, the whole street is moving. Hold out as long as you can.', 5);
    }
  }

  say(who, text, duration = 5) { this.dialogues.push({ who, text, duration }); }

  refresh() {
    for (const it of this.items) {
      let visible = !it.taken;
      if (it.stage >= 0) visible = visible && this.mode === 'story' && this.stage === it.stage;
      if (it.type === 'phone' && this.mode === 'story' && this.stage === 4) visible = true;
      it.group.visible = visible;
    }
  }

  serialize() {
    return { mode: this.mode, stage: this.stage, progress: this.progress, taken: this.items.filter((i) => i.taken).map((i) => i.id), wave: this.wave };
  }
  restore(s) {
    this.mode = s.mode || 'story'; this.stage = s.stage || 0; this.progress = s.progress || 0;
    this.wave = s.wave || 1; this.waveKills = 0; this.hold = 0; this.scanT = 0;
    for (const it of this.items) it.taken = (s.taken || []).includes(it.id);
    if (this.companion) {
      this.companion.group.visible = this.mode === 'story' && this.stage >= 3;
      this.companion.pos.copy(this.c.player.pos).add(new THREE.Vector3(1, 0, 1));
    }
    this.refresh();
  }

  advance() {
    this.stage++; this.progress = 0;
    const c = this.c;
    if (this.stage === 1) {
      this.say('Traveler', 'The neighbors left supplies by the road. I need enough to get through the morning.');
    } else if (this.stage === 2) {
      c.sound.play('radio');
      this.say('Traveler', 'Someone is knocking. Three knocks, then a pause. That is not one of the infected.');
    } else if (this.stage === 3) {
      this.say('Toby', 'Your arm... you were bitten. Why are you still you?', 5);
      this.say('Traveler', 'I don’t know. Keep that between us, Toby.', 4);
      this.say('Toby', 'I promise. There’s a phone ringing up the street. Nothing has worked for weeks.', 5);
    } else if (this.stage === 4) {
      this.hold = 0;
      this.say('M.A.I.O.R.', 'Good morning. Grid Nine has warm rooms available. Have you ever been bitten?', 6);
      this.say('Traveler', 'Who is this?', 3);
      this.say('Toby', 'Traveler! They’re coming from both ends of the street!', 4);
      c.spawnSpecial('screamer'); c.spawnSpecial('runner');
      c.alertAll();
    } else if (this.stage === 5) {
      this.say('Traveler', 'The line’s dead. Toby, stay close. We’ll head north and find the others.');
      c.spawnSpecial('frostback');
    }
    this.refresh(); c.sound.play('checkpoint');
    c.toast(this.stage < STAGES.length ? STAGES[this.stage].title : 'Mission complete');
    c.checkpoint();
  }

  onKill(z) {
    const c = this.c;
    if (this.mode === 'story') {
      if (this.stage === 0) { this.progress++; if (this.progress >= 2) this.advance(); }
    } else {
      this.waveKills++;
      if (this.waveKills >= this.waveSize()) {
        this.wave++; this.waveKills = 0; this.waveBreak = 5;
        c.giveAmmo(0.6);
        c.player.medkits = Math.min(5, c.player.medkits + 1);
        c.toast('Wave cleared. Wave ' + this.wave + ' is coming.');
        c.sound.play('checkpoint');
        for (const it of this.items) if (it.stage < 0) it.taken = false;
        this.refresh();
      }
    }
    // Occasional ammunition drops keep longer encounters sustainable.
    if (c.A1.kills % 4 === 0) { c.giveAmmo(0.3); }
  }
  waveSize() { return 6 + this.wave * 3; }

  targets() {
    if (this.mode !== 'story') return [];
    if (this.stage === 1) return this.caches.filter((i) => !i.taken);
    if (this.stage === 2) return [this.toby];
    if (this.stage === 3 || this.stage === 4) return [this.phone];
    if (this.stage === 5) return [this.exit];
    return [];
  }

  nearest() {
    const p = this.c.player.pos;
    let best = null, bd = 2.8;
    for (const it of this.items) {
      if (!it.group.visible || it.taken) continue;
      const d = Math.hypot(it.pos.x - p.x, it.pos.z - p.z);
      if (d < bd) { bd = d; best = it; }
    }
    return best;
  }

  interact() {
    const it = this.nearest(); if (!it) return false;
    const c = this.c, p = c.player;
    if (it.type === 'health' && p.medkits >= 5) { c.toast('You are carrying as many first-aid kits as you can.'); return false; }
    if (it.type === 'exit') { this.startScan(); return true; }
    it.taken = true;
    if (it.type === 'cache') {
      this.progress++;
      c.giveAmmo(0.7);
      p.medkits = Math.min(5, p.medkits + 1);
      p.bottles = Math.min(6, p.bottles + 1);
      if (this.progress === 1) { c.unlock(1); c.toast('Shotgun found — press 2 to equip'); }
      else if (this.progress === 2) { c.unlock(2); c.toast('Carbine found — press 3 to equip'); }
      else c.toast('Supplies collected');
      c.sound.play('pickup');
      if (this.progress >= 3) this.advance(); else c.checkpoint();
    } else if (it.type === 'ammo') { c.giveAmmo(0.7); c.sound.play('pickup'); c.toast('Ammunition collected'); }
    else if (it.type === 'health') { p.medkits++; c.sound.play('pickup'); c.toast('First-aid kit collected — press H to heal'); }
    else if (it.type === 'bottle') { p.bottles = Math.min(6, p.bottles + 2); c.sound.play('pickup'); c.toast('Glass bottles collected — press G to distract infected'); }
    else if (it.type === 'toby') {
      this.makeToby();
      if (this.companion) { this.companion.pos.copy(it.pos); this.companion.group.visible = true; }
      this.advance();
    } else if (it.type === 'phone') { c.sound.play('radio'); this.advance(); }
    this.refresh(); return true;
  }

  startScan() {
    if (this.scanT > 0) return;
    this.scanT = 0.001;
    const p = this.c.player.pos;
    this.drone.position.set(p.x + 8, p.y + 12, p.z - 12);
    this.drone.visible = true;
    this.c.sound.play('scan');
    this.dialogues = []; this.dialogueT = 0;
    this.say('M.A.I.O.R.', 'Area 1. Remain where you are. Biometric scan in progress.', 4);
  }

  throwBottle() {
    const c = this.c, p = c.player;
    if (p.bottles <= 0) { c.toast('No bottles left'); return; }
    p.bottles--;
    const dir = new THREE.Vector3(-Math.sin(c.cam.yaw), 0, -Math.cos(c.cam.yaw));
    let target = p.pos.clone();
    for (let d = 1; d <= 16; d++) {
      const x = p.pos.x + dir.x * d, z = p.pos.z + dir.z * d;
      if (!c.nav.clearLine(p.pos, { x, z })) break;
      target.set(x, snowY(x, z), z);
    }
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.25, 8), new THREE.MeshStandardMaterial({ color: '#8bb5a5', roughness: 0.2 }));
    const start = p.pos.clone().add(new THREE.Vector3(0, 1.5, 0)); mesh.position.copy(start); c.scene.add(mesh);
    this.projectiles.push({ mesh, start, target, t: 0 });
    c.sound.play('throw');
  }

  update(dt) {
    const c = this.c, p = c.player;
    this.time = (this.time || 0) + dt;
    for (const it of this.items) if (it.group.visible) {
      it.marker.children[0].scale.setScalar(1 + Math.sin(this.time * 3 + it.id) * 0.08);
    }
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const b = this.projectiles[i]; b.t += dt / 0.75;
      b.mesh.position.lerpVectors(b.start, b.target, Math.min(1, b.t));
      b.mesh.position.y += Math.sin(Math.min(1, b.t) * Math.PI) * 3;
      b.mesh.rotation.x += dt * 12;
      if (b.t >= 1) {
        c.scene.remove(b.mesh); b.mesh.geometry.dispose(); b.mesh.material.dispose();
        this.projectiles.splice(i, 1);
        this.lure = { x: b.target.x, y: b.target.y, z: b.target.z, t: 7 };
        c.nav.reset(); c.sound.play('glass');
      }
    }
    if (this.lure) { this.lure.t -= dt; if (this.lure.t <= 0) this.lure = null; }
    if (this.mode === 'story' && this.stage === 4) {
      this.hold += dt;
      if (this.hold >= 35) this.advance();
    }
    if (this.mode === 'story' && this.stage === 5 && Math.hypot(p.pos.x - this.exit.pos.x, p.pos.z - this.exit.pos.z) < 2.5) this.startScan();
    if (this.scanT > 0) {
      this.scanT += dt;
      const desired = new THREE.Vector3(p.pos.x - Math.sin(c.cam.yaw) * 4, p.pos.y + 4.2, p.pos.z - Math.cos(c.cam.yaw) * 4);
      this.drone.position.lerp(desired, 1 - Math.exp(-dt * 2));
      this.drone.lookAt(p.pos.x, this.drone.position.y, p.pos.z);
      this.drone.userData.rotors.forEach((r) => r.rotation.y += dt * 40);
      if (this.scanT > 4.5) { this.scanT = 0; c.win(); }
    }
    if (this.waveBreak > 0) this.waveBreak -= dt;

    const t = this.companion;
    if (t && t.group.visible) {
      const dx = p.pos.x - t.pos.x, dz = p.pos.z - t.pos.z, d = Math.hypot(dx, dz);
      let moving = 0;
      if (d > 22) { t.pos.copy(freeNear(p.pos.x + 1.2, p.pos.z + 1.2)); }
      else {
        const side = new THREE.Vector3(
          p.pos.x - Math.cos(c.cam.yaw) * 1.5 - Math.sin(c.cam.yaw) * 0.8,
          p.pos.y,
          p.pos.z + Math.sin(c.cam.yaw) * 1.5 - Math.cos(c.cam.yaw) * 0.8,
        );
        const useSide = c.nav.clearLine(p.pos, side);
        const target = useSide ? side : p.pos;
        const td = Math.hypot(target.x - t.pos.x, target.z - t.pos.z);
        if (td > (useSide ? 0.8 : 2.2) && (d > 2.2 || t.reposition)) {
          t.reposition = true;
          const dir = c.nav.clearLine(t.pos, target)
            ? { x: (target.x - t.pos.x) / td, z: (target.z - t.pos.z) / td }
            : c.nav.direction(t.pos, p.pos);
          const sp = Math.min(5.2, 1.5 + td * 0.65);
          t.pos.x += dir.x * Math.min(td, sp * dt); t.pos.z += dir.z * Math.min(td, sp * dt);
          t.heading = Math.atan2(dir.x, dir.z); moving = sp;
        } else t.reposition = false;
      }
      t.pos.y = snowY(t.pos.x, t.pos.z);
      c.animateCompanion(t, dt, moving);
    }
    if (this.stage === 2 && this.mode === 'story') {
      this.knock = (this.knock || 0) - dt;
      if (this.knock <= 0) {
        this.knock = 3.5;
        const d = p.pos.distanceTo(this.toby.pos);
        for (let k = 0; k < 3; k++) c.sound.tone(180, 0.12, Math.max(0.03, 0.25 * (1 - d / 60)), 'triangle', k * 0.22);
      }
    }
  }

  updateDialogue(dt) {
    const el = $('subtitle');
    if (this.dialogueT > 0) { this.dialogueT -= dt; return; }
    const next = this.dialogues.shift();
    if (next) {
      $('speaker').textContent = next.who; $('speech').textContent = next.text;
      el.classList.remove('hidden'); this.dialogueT = next.duration;
    } else el.classList.add('hidden');
  }

  objective() {
    if (this.mode === 'survival') return {
      title: 'Survival — Wave ' + this.wave,
      text: this.waveBreak > 0 ? 'Next wave in ' + Math.ceil(this.waveBreak) + ' seconds' : 'Defeat the infected: ' + this.waveKills + ' / ' + this.waveSize(),
    };
    const s = STAGES[Math.min(this.stage, STAGES.length - 1)];
    let text = s.text;
    if (this.stage === 0) text += ' (' + this.progress + '/2)';
    if (this.stage === 1) text += ' (' + this.progress + '/3)';
    if (this.stage === 4) text = 'Survive for ' + Math.max(0, Math.ceil(35 - this.hold)) + ' more seconds.';
    if (this.scanT > 0) text = 'A Warden drone is scanning you.';
    return { title: s.title, text };
  }

  drawMap(canvas, full = false) {
    const c = this.c, p = c.player, g = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    g.clearRect(0, 0, w, h);
    g.fillStyle = 'rgba(13,22,29,0.88)'; g.fillRect(0, 0, w, h);
    const scale = full ? Math.min(w, h) / (BOUND_R * 2 + 8) : w / 76;
    const cx = full ? 0 : p.pos.x, cz = full ? 0 : p.pos.z;
    const rot = full ? 0 : c.cam.yaw;
    g.save(); g.translate(w / 2, h / 2); g.rotate(rot); g.scale(scale, scale); g.translate(-cx, -cz);
    g.strokeStyle = '#46535b'; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
    for (const r of SCENE.roads) {
      g.beginPath(); r.pts.forEach((pt, i) => i ? g.lineTo(pt[0] - CX, pt[1] - CZ) : g.moveTo(pt[0] - CX, pt[1] - CZ)); g.stroke();
    }
    g.fillStyle = '#78858b';
    for (const b of HOUSES) g.fillRect(b.minX, b.minZ, b.maxX - b.minX, b.maxZ - b.minZ);
    if (full) { g.strokeStyle = 'rgba(220,230,235,.25)'; g.lineWidth = 1 / scale; g.beginPath(); g.arc(0, 0, BOUND_R, 0, Math.PI * 2); g.stroke(); }
    const dot = (x, z, color, r) => { g.fillStyle = color; g.beginPath(); g.arc(x, z, r / scale, 0, Math.PI * 2); g.fill(); };
    for (const it of this.items) if (it.group.visible && it.stage < 0) dot(it.pos.x, it.pos.z, it.type === 'health' ? '#8ed6a0' : '#b7c5cc', full ? 3 : 2.5);
    for (const z of c.zombies) if (z.state !== 'dead' && z.group.visible && (z.alert || z.pos.distanceTo(p.pos) < 18)) dot(z.pos.x, z.pos.z, z.kind === 'screamer' ? '#d6a0ef' : '#e36d59', full ? 3.5 : 3);
    if (this.companion && this.companion.group.visible) dot(this.companion.pos.x, this.companion.pos.z, '#8fc6e8', 4);
    for (const t of this.targets()) {
      let x = t.pos.x, z = t.pos.z;
      if (!full) {
        const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz), max = 32;
        if (d > max) { x = cx + dx / d * max; z = cz + dz / d * max; }
      }
      g.fillStyle = '#f2b35e'; g.beginPath();
      const r = 6 / scale; g.moveTo(x, z - r); g.lineTo(x + r, z); g.lineTo(x, z + r); g.lineTo(x - r, z); g.closePath(); g.fill();
    }
    g.translate(p.pos.x, p.pos.z); g.rotate(Math.PI - p.heading);
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(0, -7 / scale); g.lineTo(5 / scale, 5 / scale); g.lineTo(0, 2 / scale); g.lineTo(-5 / scale, 5 / scale); g.closePath(); g.fill();
    g.restore();
  }
}
