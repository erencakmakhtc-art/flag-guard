// Sample player: one AudioContext, decoded clips, looping sand and crossfading music.
export class Sound {
  constructor() { this.buf = {}; this.on = 1; this.mus = 1; this.muted = false; this.hold = false; this.last = {}; this.song = null; this.base = 'sfx/'; }
  init() {
    if (this.c) { if (this.c.state !== 'running') this.c.resume().catch(() => {}); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = this.c = new A(); this.out = c.createGain(); const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; this.out.connect(cp); cp.connect(c.destination); this.sg = c.createGain(); this.sg.connect(this.out); this.mg = c.createGain(); this.mg.connect(this.out); this.apply();
    for (const e of ['touchend', 'click', 'keydown']) addEventListener(e, () => { if (c.state !== 'running' && !document.hidden) c.resume().catch(() => {}); }, { passive: true });
    this.load(); if (this.want) this.music(this.want);
  }
  async load() { const list = await fetch(this.base + 'list.json').then(r => r.json()).catch(() => ({ clips: [], loops: {} })); this.loops = list.loops; if (this.song?.s) this.span(this.song.s, this.song.n); await Promise.all(list.clips.map(async n => { try { this.buf[n] = await this.dec(n); if (n === 'sand') this.startSand(); } catch {} })); }
  // the files carry a little extra at both ends, so any encoder delay stays out of the loop
  span(s, n) { const L = this.loops?.[n]; if (L) { s.loopStart = .12; s.loopEnd = .12 + L; } }
  dec(n) { return fetch(this.base + n + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => this.c.decodeAudioData(b, ok, no))); }
  startSand() { const s = this.c.createBufferSource(); s.buffer = this.buf.sand; s.loop = true; this.span(s, 'sand'); this.sf = this.c.createBiquadFilter(); this.sf.type = 'lowpass'; this.sf.frequency.value = 900; this.sv = this.c.createGain(); this.sv.gain.value = 0; s.connect(this.sf); this.sf.connect(this.sv); this.sv.connect(this.sg); s.start(); }
  sand(v, size) { if (!this.sv) return; const t = this.c.currentTime; this.sv.gain.setTargetAtTime(v * .55, t, .06); this.sf.frequency.setTargetAtTime(2600 - size * 850, t, .1); }
  play(name, pan = 0, vol = 1) {
    const c = this.c; if (!c || !this.on || this.quiet()) return; const now = c.currentTime; let rate = .95 + Math.random() * .1; if (name === 'coin') { if (now - (this.last.coin || 0) < .045) return; this.cc = now - (this.last.coin || 0) < .35 ? Math.min(14, (this.cc || 0) + 1) : 0; rate = Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 24, 24, 24, 24][this.cc] / 24); vol *= .5; } else if (now - (this.last[name] || 0) < .06) return;
    let key = name; const m = /^combo(\d)$/.exec(name); if (m) { key = 'combo'; rate = Math.pow(2, [0, 0, 2, 4, 7, 9, 12][+m[1]] / 12); } const b = this.buf[key]; if (!b) return; this.last[name] = now; const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; const g = c.createGain(); g.gain.value = vol; let n = s; if (c.createStereoPanner && pan) { const p = c.createStereoPanner(); p.pan.value = pan * .7; s.connect(p); n = p; } n.connect(g); g.connect(this.sg); s.start();
  }
  quiet() { return this.muted || this.hold; }
  apply() { if (!this.c) return; const t = this.c.currentTime, q = this.quiet(); this.sg.gain.setTargetAtTime(this.on && !q ? .9 : 0, t, .03); this.mg.gain.setTargetAtTime(this.mus && !q ? .42 : 0, t, .12); }
  async music(n) { this.want = n; if (!this.c || this.song?.n === n) return; const old = this.song; const me = this.song = { n }; if (old?.g) { const t = this.c.currentTime; old.g.gain.setTargetAtTime(0, t, .4); setTimeout(() => { try { old.s.stop(); } catch {} }, 2500); } try { const b = this.buf['m_' + n] || (this.buf['m_' + n] = await this.dec('m_' + n)); if (this.song !== me) return; me.s = this.c.createBufferSource(); me.s.buffer = b; me.s.loop = true; this.span(me.s, n); me.g = this.c.createGain(); me.g.gain.value = 0; me.g.gain.setTargetAtTime(1, this.c.currentTime, .5); me.s.connect(me.g); me.g.connect(this.mg); me.s.start(0, .12); } catch { if (this.song === me) this.song = null; } }
  duck(s) { if (!this.song?.g) return; const g = this.song.g.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(.25, t, .1); g.setTargetAtTime(1, t + s, .6); }
}
