// Procedural sound: no external audio files are needed for offline play.
export class Sound {
  constructor() { this.ctx = null; this.volume = 0.7; this.musicVolume = 0.5; this.tension = 0; this.nextNote = 0; this.note = 0; }
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const c = this.ctx = new AC();
      this.master = c.createGain(); this.master.gain.value = this.volume;
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5;
      this.master.connect(comp); comp.connect(c.destination);
      this.sfx = c.createGain(); this.sfx.gain.value = 0.8; this.sfx.connect(this.master);
      this.music = c.createGain(); this.music.gain.value = this.musicVolume * 0.5; this.music.connect(this.master);
      this.buffer = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
      const d = this.buffer.getChannelData(0);
      let b = 0;
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; d[i] = w; }
      // Brown-noise-like wind.
      const wb = c.createBuffer(1, c.sampleRate * 6, c.sampleRate), wd = wb.getChannelData(0);
      for (let i = 0; i < wd.length; i++) { b = (b + 0.025 * (Math.random() * 2 - 1)) / 1.025; wd[i] = b * 3.5; }
      // Fade loop boundaries to avoid clicks.
      for (let i = 0; i < 2000; i++) { wd[i] *= i / 2000; wd[wd.length - 1 - i] *= i / 2000; }
      const wind = c.createBufferSource(); wind.buffer = wb; wind.loop = true;
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 650;
      this.wind = c.createGain(); this.wind.gain.value = 0.32;
      wind.connect(f); f.connect(this.wind); this.wind.connect(this.master); wind.start();
      this.reverb = c.createConvolver();
      const ir = c.createBuffer(2, c.sampleRate * 2.2, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const a = ir.getChannelData(ch); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / a.length, 3); }
      this.reverb.buffer = ir;
      const wet = c.createGain(); wet.gain.value = 0.24;
      this.reverb.connect(wet); wet.connect(this.master);
      this.sfx.connect(this.reverb);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  setVolume(v, m) {
    this.volume = v; this.musicVolume = m;
    if (this.ctx) { this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); this.music.gain.setTargetAtTime(m * 0.5, this.ctx.currentTime, 0.05); }
  }
  out(pan = 0, gain = 1, music = false) {
    const c = this.ctx, g = c.createGain(); g.gain.value = gain;
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); p.connect(music ? this.music : this.sfx); }
    else g.connect(music ? this.music : this.sfx);
    return g;
  }
  noise(dur, vol, freq, type = 'lowpass', delay = 0, pan = 0, endFreq = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + delay;
    const s = c.createBufferSource(); s.buffer = this.buffer;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t);
    if (endFreq) f.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    const g = this.out(pan, 0);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); s.start(t, Math.random() * Math.max(0, 2.8 - dur)); s.stop(t + dur + 0.03);
  }
  tone(freq, dur, vol, type = 'sine', delay = 0, end = 0, pan = 0, music = false) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (end) o.frequency.exponentialRampToValueAtTime(end, t + dur);
    const g = this.out(pan, 0, music);
    const attack = music ? Math.min(1.2, dur * 0.3) : 0.008;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); o.start(t); o.stop(t + dur + 0.03);
  }
  play(name, intensity = 1, pan = 0) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const v = Math.max(0, Math.min(1.2, intensity));
    switch (name) {
      case 'pistol':
        this.noise(0.32, 0.65 * v, 3200, 'lowpass', 0, pan, 350); this.tone(150, 0.16, 0.45 * v, 'sine', 0, 42, pan); break;
      case 'shotgun':
        this.noise(0.65, 0.95 * v, 2200, 'lowpass', 0, pan, 180); this.tone(110, 0.3, 0.7 * v, 'sine', 0, 30, pan);
        this.noise(0.07, 0.2, 1800, 'bandpass', 0.38); this.noise(0.08, 0.22, 1200, 'bandpass', 0.52); break;
      case 'rifle':
        this.noise(0.16, 0.42 * v, 2600, 'lowpass', 0, pan, 400); this.tone(125, 0.1, 0.3 * v, 'sine', 0, 45, pan); break;
      case 'step':
        this.noise(0.13 + Math.random() * 0.06, 0.10 * v, 700 + Math.random() * 500, 'bandpass', 0, pan); break;
      case 'reload':
        this.noise(0.06, 0.25, 2400, 'bandpass'); this.tone(900, 0.04, 0.06, 'square', 0.02);
        this.noise(0.07, 0.3, 1500, 'bandpass', 0.55); this.noise(0.09, 0.3, 2800, 'bandpass', 0.95); break;
      case 'switch': this.noise(0.12, 0.18, 1300, 'bandpass'); break;
      case 'hit': this.tone(1150, 0.055, 0.08 * v, 'triangle'); this.noise(0.1, 0.15 * v, 600); break;
      case 'head': this.tone(1550, 0.09, 0.10, 'triangle'); this.tone(2100, 0.08, 0.05, 'sine', 0.03); break;
      case 'hurt': this.tone(90, 0.3, 0.4, 'sine', 0, 45); this.noise(0.25, 0.35, 500); break;
      case 'melee': this.noise(0.22, 0.25, 500, 'bandpass', 0, 0, 1800); break;
      case 'dodge': this.noise(0.35, 0.22, 900, 'lowpass', 0, 0, 250); break;
      case 'pickup': [392, 523.25, 659.25].forEach((f, i) => this.tone(f, 0.5, 0.09, 'sine', i * 0.08)); break;
      case 'heal': this.noise(0.5, 0.12, 1800, 'bandpass'); this.tone(330, 0.7, 0.1, 'sine', 0.1, 440); break;
      case 'radio': this.noise(0.35, 0.12, 1800, 'bandpass'); this.tone(740, 0.12, 0.06, 'sine', 0.1); break;
      case 'groan': {
        const f = 65 + Math.random() * 35;
        this.tone(f, 1.1, 0.13 * v, 'sawtooth', 0, f * 0.78, pan);
        this.noise(1.0, 0.12 * v, 380, 'bandpass', 0, pan, 240); break;
      }
      case 'scream':
        this.tone(620, 1.3, 0.12 * v, 'sawtooth', 0, 980, pan); this.tone(930, 1.2, 0.08 * v, 'triangle', 0, 510, pan);
        this.noise(1.2, 0.2 * v, 1600, 'bandpass', 0, pan); break;
      case 'throw': this.noise(0.25, 0.15, 1200, 'bandpass'); break;
      case 'glass':
        this.noise(0.3, 0.4 * v, 3500, 'highpass', 0, pan);
        for (let i = 0; i < 5; i++) this.tone(1800 + Math.random() * 2400, 0.18, 0.06 * v, 'sine', i * 0.035, 0, pan); break;
      case 'checkpoint': [261.63, 329.63, 392, 523.25].forEach((f, i) => this.tone(f, 1.4, 0.08, 'sine', i * 0.13)); break;
      case 'scan': this.tone(180, 2.2, 0.12, 'sawtooth', 0, 360); this.tone(880, 0.2, 0.08, 'sine', 2.1); break;
      case 'empty': this.tone(1200, 0.035, 0.08, 'square'); break;
      case 'death': [220, 207.65, 164.81, 110].forEach((f, i) => this.tone(f, 1.8, 0.12, 'sine', i * 0.25)); break;
    }
  }
  update(tension, playing) {
    if (!this.ctx) return;
    const c = this.ctx;
    this.tension += (tension - this.tension) * 0.03;
    if (c.currentTime < this.nextNote) return;
    const chords = [[146.83, 174.61, 220, 261.63], [130.81, 164.81, 196, 246.94], [116.54, 146.83, 174.61, 220], [110, 138.59, 164.81, 220]];
    const ch = chords[Math.floor(this.note / 4) % chords.length];
    if (this.note % 4 === 0) {
      this.tone(ch[0] / 2, 8, 0.16, 'sine', 0, 0, 0, true);
      ch.slice(0, 3).forEach((f) => this.tone(f, 8, 0.045, 'triangle', 0, 0, 0, true));
    }
    const melody = [0, 2, 1, 3, 2, 0, 3, 1];
    this.tone(ch[melody[this.note % 8]] * 2, 3.2, 0.055, 'sine', 0, 0, Math.sin(this.note) * 0.4, true);
    if (playing && this.tension > 0.35) {
      for (let i = 0; i < 4; i++) this.tone(55, 0.35, 0.16 * this.tension, 'sine', i * 0.5, 38, 0, true);
    }
    this.note++; this.nextNote = c.currentTime + 2;
  }
}
