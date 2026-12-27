// Touch controls for the Area 1 web demo. Shown only on touch devices; keyboard and gamepad keep working.
// State is polled by the game loop (see patch_web.py). Pointer events + per-pointer tracking give true multi-touch.
const qs = new URLSearchParams(location.search);
const forced = qs.get('touch');
const coarse = !!(window.matchMedia && matchMedia('(any-pointer: coarse)').matches);
const hasTouch = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
export const TOUCH = {
  supported: forced === '1' ? true : forced === '0' ? false : coarse && hasTouch,
  mx: 0, my: 0, run: false, runBlend: 0, aim: false, fireHeld: false,
  _lookX: 0, _lookY: 0, _reload: false, _fireEdge: false, _lastTouch: 0, _vis: null,
  takeLook() { const o = { x: this._lookX, y: this._lookY }; this._lookX = this._lookY = 0; return o; },
  takeReload() { const r = this._reload; this._reload = false; return r; },
  takeFire() { const f = this._fireEdge; this._fireEdge = false; return f; },
  recentTouch() { return performance.now() - this._lastTouch < 900; },
  reset() { this.mx = this.my = 0; this.run = false; this.runBlend = 0; this.aim = false; this.fireHeld = false; this._lookX = this._lookY = 0; if (this._ui) this._ui.sync(); },
  setVisible(v) { if (this._vis === v) return; document.documentElement.classList.toggle('playing', v); window.dispatchEvent(new Event('resize')); const t = document.getElementById('touch'); if (t) t.classList.toggle('hidden', !v || !this.supported); if (!v) { this.mx = this.my = 0; this.run = false; this.runBlend = 0; this.fireHeld = false; if (this._ui) this._ui.clearAll(); } },
};

// debug and test hook: ?safe=left,top,bottom,right (px) pretends the device has those safe-area insets
const sp = qs.get('safe');
if (sp) { const [l, t, b, r] = sp.split(',').map((v) => parseFloat(v) || 0); const s = document.documentElement.style; s.setProperty('--sal', l + 'px'); s.setProperty('--sat', t + 'px'); s.setProperty('--sab', b + 'px'); s.setProperty('--sar', r + 'px'); }

if (TOUCH.supported) {
  document.documentElement.classList.add('touch');
  const $ = (id) => document.getElementById(id);
  // ---- block zoom, callout, selection, pull-to-refresh, double-tap zoom
  const stop = (e) => { if (e.cancelable) e.preventDefault(); };
  for (const ev of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(ev, stop, { passive: false });
  document.addEventListener('touchmove', stop, { passive: false });
  document.addEventListener('touchstart', (e) => { TOUCH._lastTouch = performance.now(); if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchend', (e) => { TOUCH._lastTouch = performance.now(); if (e.cancelable && e.target && e.target.closest && !e.target.closest('button')) e.preventDefault(); }, { passive: false });
  document.addEventListener('dblclick', stop, { passive: false });
  document.addEventListener('selectstart', stop);
  document.addEventListener('contextmenu', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden && window.__A1 && window.__A1.pause) window.__A1.pause(); });
  const checkOrient = () => { const portraitPhone = innerHeight > innerWidth && Math.min(innerWidth, innerHeight) < 600; document.documentElement.classList.toggle('rotate', portraitPhone); if (portraitPhone && window.__A1 && window.__A1.pause) window.__A1.pause(); };
  addEventListener('resize', checkOrient); addEventListener('orientationchange', checkOrient); checkOrient();
  // try fullscreen from the start tap (iPad Safari allows it, iPhone Safari ignores it)
  for (const id of ['startBtn']) { const b = $(id); if (b) b.addEventListener('click', () => { try { const el = document.documentElement; const f = el.requestFullscreen || el.webkitRequestFullscreen; if (f && !document.fullscreenElement) { const p = f.call(el); if (p && p.catch) p.catch(() => {}); } } catch (e) {} }); }

  // ---- stick (left half), look (right half), buttons
  const game = $('game'), stick = $('stick'), knob = $('stickKnob'), base = $('stickBase');
  const moveZone = $('moveZone'), lookZone = $('lookZone');
  let movePtr = null, lookPtr = null, lookLast = null, mc = { x: 0, y: 0 }; // stick centre (px, game coords)
  const RADIUS = 56;
  const gpos = (e) => { const r = game.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const home = () => { const bs = base.getBoundingClientRect(), r = game.getBoundingClientRect(); return { x: bs.left - r.left + bs.width / 2, y: bs.top - r.top + bs.height / 2 }; };
  let homePos = null;
  const placeStick = (p) => { stick.style.setProperty('--sx', p.x + 'px'); stick.style.setProperty('--sy', p.y + 'px'); stick.classList.add('free'); };
  const updStick = (e) => {
    const p = gpos(e); let dx = p.x - mc.x, dy = p.y - mc.y; const L = Math.hypot(dx, dy); const k = L > RADIUS ? RADIUS / L : 1; dx *= k; dy *= k;
    knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    const m = Math.min(1, Math.hypot(dx, dy) / RADIUS); const dead = 0.12; const mag = m < dead ? 0 : (m - dead) / (1 - dead);
    const ang = Math.atan2(dy, dx); TOUCH.mx = Math.cos(ang) * mag; TOUCH.my = Math.sin(ang) * mag;
    TOUCH.runBlend = m <= 0.68 ? 0 : Math.min(1, (m - 0.68) / 0.32);
    TOUCH.run = TOUCH.runBlend > 0.55;
    stick.classList.toggle('run', TOUCH.run);
  };
  const endStick = () => { movePtr = null; TOUCH.mx = TOUCH.my = 0; TOUCH.run = false; TOUCH.runBlend = 0; knob.style.transform = 'translate(0,0)'; stick.classList.remove('free', 'run'); stick.style.removeProperty('--sx'); stick.style.removeProperty('--sy'); };
  moveZone.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || movePtr !== null) return; movePtr = e.pointerId; try { moveZone.setPointerCapture(e.pointerId); } catch (x) {} mc = gpos(e); placeStick(mc); updStick(e); e.preventDefault(); });
  moveZone.addEventListener('pointermove', (e) => { if (e.pointerId === movePtr) { updStick(e); e.preventDefault(); } });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) moveZone.addEventListener(ev, (e) => { if (e.pointerId === movePtr) endStick(); });
  const touchLayer = $('touch');
  const onButton = (x, y) => ['bAim', 'bShoot', 'bReload'].some((id) => { const r = $(id).getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; return Math.hypot(x - cx, y - cy) <= r.width / 2 + 8; });
  TOUCH.onButton = onButton;
  touchLayer.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || lookPtr !== null) return; if (e.target && e.target.closest && e.target.closest('.tbtn')) return; const gr = game.getBoundingClientRect(); if (e.clientX - gr.left < gr.width / 2) return; if (onButton(e.clientX, e.clientY)) return; lookPtr = e.pointerId; lookLast = { x: e.clientX, y: e.clientY }; try { touchLayer.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
  touchLayer.addEventListener('pointermove', (e) => { if (e.pointerId === lookPtr) { TOUCH._lookX += e.clientX - lookLast.x; TOUCH._lookY += e.clientY - lookLast.y; lookLast = { x: e.clientX, y: e.clientY }; e.preventDefault(); } });
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) touchLayer.addEventListener(ev, (e) => { if (e.pointerId === lookPtr) { lookPtr = null; lookLast = null; } });

  const bAim = $('bAim'), bShoot = $('bShoot'), bReload = $('bReload');
  const press = (btn, on, off) => { let id = null; btn.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || id !== null) return; id = e.pointerId; try { btn.setPointerCapture(e.pointerId); } catch (x) {} btn.classList.add('down'); on(e); e.preventDefault(); e.stopPropagation(); });
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) btn.addEventListener(ev, (e) => { if (e.pointerId === id) { id = null; btn.classList.remove('down'); if (off) off(e); } }); return () => { id = null; btn.classList.remove('down'); }; };
  const clr = [];
  clr.push(press(bAim, () => { TOUCH.aim = !TOUCH.aim; ui.sync(); }));
  clr.push(press(bShoot, () => { TOUCH.fireHeld = true; TOUCH._fireEdge = true; }, () => { TOUCH.fireHeld = false; }));
  clr.push(press(bReload, () => { TOUCH._reload = true; }));
  const ui = { sync() { bAim.classList.toggle('on', TOUCH.aim); bAim.setAttribute('aria-pressed', TOUCH.aim ? 'true' : 'false'); bAim.textContent = TOUCH.aim ? 'AIM ON' : 'AIM'; }, clearAll() { endStick(); lookPtr = null; clr.forEach((f) => f()); } };
  TOUCH._ui = ui; ui.sync();
}
