// Five guardians, one per world.
import * as THREE from 'three';
import { Builder, mats } from './kit.js';
import { TAU, clamp, damp, angDiff, rand, hyp, lerp, pick } from './util.js';
import { scorpionModel, cobraModel, mummyModel, guardModel, Foe } from './foes.js';

const HP = { scorpion: 18, cobra: 22, pharaoh: 26, anubis: 28, apophis: 38 };
export class Boss {
  constructor(G, kind, x, z) {
    this.G = G; this.kind = kind; this.x = this.hx = x; this.z = this.hz = z; this.hp = this.max = HP[kind]; this.a = 0; this.vx = this.vz = 0; this.y = 0; this.time = 0; this.st = 'sleep'; this.tm = 0; this.cd = 1.5; this.flash = 0; this.n = 0; this.inv = 0; this.shock = [];
    const g = this.g = new THREE.Group(); G.scene.add(g); g.visible = false;
    if (kind === 'scorpion') { this.M = scorpionModel('#d2571f', '#6a1e18', '#ffcf4a'); this.s = 2.9; this.r = 1.75; }
    if (kind === 'cobra') { this.M = cobraModel('#148a72', '#ffd45a', '#0a3f48'); this.s = 2.7; this.r = 1.7; }
    if (kind === 'pharaoh') { this.M = mummyModel('#efe0b4', '#2f55d0', '#ff5a3a'); this.s = 2.4; this.r = 1.2; const b = new Builder(), c = new Builder(); for (let i = 0; i < 7; i++) b.tor(0, 1.95 - i * .13, -.05 - Math.abs(3 - i) * .02, .4 + i * .035, .06, i % 2 ? '#1d4fd8' : '#ffc642', Math.PI / 2 - .25, 0, 0, 1, 18); c.sph(0, 1.98, .28, .1, '#ffc642'); c.geom('uraeus', () => new THREE.ConeGeometry(.07, .34, 7), '#ffc642', 0, 2.1, .33, 1, 1, 1, .3); b.box(0, .9, .32, .16, .5, .12, '#ffc642'); this.M.body.add(b.mesh(mats.gloss), c.mesh(mats.gold)); const st = new Builder(); st.cyl(.5, -.5, .72, .04, 2.6, '#ffc642', 1, 7); st.tor(.5, 2.2, .72, .16, .05, '#ffc642', 0, 0, 0, 1, 14); st.sph(.5, 2.2, .72, .09, '#ff5a3a'); this.M.body.add(st.mesh(mats.gold)); }
    if (kind === 'anubis') { this.M = guardModel('#241f3c', '#ffc642', '#e2341d'); this.s = 2.7; this.r = 1.55; }
    if (kind === 'apophis') { this.s = 1; this.r = 1.35; this.buildSerpent(); } else { g.add(this.M.g); this.M.g.scale.setScalar(this.s); }
    if (kind === 'cobra') this.holes = [[0, 0], [-1, -.62], [1, -.62], [-1, .62], [1, .62]].map(([a, b]) => [x + a * 13, z + b * 11]);
  }
  buildSerpent() {
    const c1 = '#6a2ad0', c2 = '#2ad0c8', n = this.N = 15; this.seg = []; this.path = [];
    for (let i = 0; i < n; i++) { const b = new Builder(), k = i ? 1.25 * (1 - Math.pow(i / n, 2) * .62) : 1.35; if (!i) { b.sph(0, 1.1, .2, 1.2, c1, 1.05, .78, 1.35); b.sph(0, .72, .3, 1.05, '#ffd24a', .95, .42, 1.32); for (const q of [-1, 1]) { b.sph(q * .72, 1.62, .75, .34, '#ffe23a'); b.sph(q * .8, 1.68, 1.0, .17, '#1a0f14', .5, 1.2, .6); b.add(new THREE.ConeGeometry(1, 1, 7).translate(0, .5, 0), '#ff7d4d', q * .55, 1.75, -.2, .2, 1.1, .2, -.8, 0, -q * .35); b.add(new THREE.ConeGeometry(1, 1, 7).translate(0, .5, 0), '#fff4dc', q * .45, .75, 1.55, .12, .5, .12, Math.PI, 0, 0); } }
      else { b.sph(0, k * .8, 0, k, i % 2 ? c1 : '#5420b0', 1, .86, 1); b.tor(0, k * .8, 0, k * .92, .13, c2, 0, 0, 0, 1, 20); b.add(new THREE.ConeGeometry(1, 1, 5).translate(0, .5, 0), '#ff7d4d', 0, k * 1.5, 0, .2, .7, .34, -.3); }
      const m = b.mesh(mats.gloss); this.g.add(m); this.seg.push({ m, x: this.x, z: this.z + i * 1.5, y: 0, r: k }); }
    this.sunG = this.G.fx.sprite('#ffb43a', 5, .9); this.g.add(this.sunG); for (let i = 0; i < 400; i++) this.path.push([this.x, this.z + i * .3, -4]);
  }
  get alive() { return this.hp > 0; }
  parts() { return this.kind === 'apophis' ? this.seg.filter(s => s.y > -1.1).map((s, i) => ({ x: s.x, z: s.z, r: s.r, head: s === this.seg[0] })) : this.y > -1.2 && this.g.visible ? [{ x: this.x, z: this.z, r: this.r, head: true }] : []; }
  hit(d, dx, dz, ball, part) {
    if (!this.alive || this.inv > 0 || this.st === 'sleep' || this.st === 'rise') return false; const G = this.G;
    if (this.kind === 'anubis' && this.st !== 'tired' && ball.r < 1.35 && !ball.sun && Math.sin(this.a) * dx + Math.cos(this.a) * dz < -.3) { G.snd('clang', this.x, this.z); G.fx.label('🛡', this.x, 5, this.z, 'lg'); G.shake(.3); return 'block'; }
    if (this.st === 'tired') d += 1; if (part && !part.head) d = Math.max(1, d - 1);
    this.hp = Math.max(0, this.hp - d); this.flash = .22; this.inv = .35; this.vx += dx * 3; this.vz += dz * 3; G.fx.label('-' + d, part.x, 4.6, part.z, 'lg hot'); G.fx.debris(part.x, 1.6, part.z, 12, ['#ffd36b', '#fff2c8', G.P.sand], { sp: 8, up: 10 }); G.fx.ring(part.x, part.z, 4, '#ffe9b0', .4, 1.2); G.snd('bosshit', part.x, part.z); G.shake(.55); G.stop(.09); G.fx.coin(part.x, 2, part.z, 4);
    if (this.hp <= 0) this.die(); return true;
  }
  die() { const G = this.G; this.st = 'die'; this.tm = 0; G.slow = 1.3; G.snd('bossdie'); G.foes.forEach(f => { if (!f.dead) { f.st === 'sleep' ? (f.gone = true, G.scene.remove(f.g)) : f.die(rand(-1, 1), rand(-1, 1)); } }); G.shots.forEach(s => s.l = 0); this.shock.length = 0; }
  go(st, t = 0) { this.st = st; this.tm = t; this.did = 0; }
  spawn(t, n, R = 5) { for (let i = 0; i < n; i++) { const a = rand(TAU), o = { x: clamp(this.x + Math.cos(a) * R, -this.G.L.w / 2 + 5, this.G.L.w / 2 - 5), z: clamp(this.z + Math.sin(a) * R, -this.G.L.h / 2 + 5, this.G.L.h / 2 - 5) }; this.G.collide(o, .6, 1); if (this.G.foes.filter(f => !f.dead).length < 9) this.G.foes.push(new Foe(this.G, t, o.x, o.z, true)); } }
  slam(x, z, r) { const G = this.G; G.fx.ring(x, z, r * 1.25, '#ffd9a0', .45); G.fx.burst(x, .4, z, 22, { c: G.P.sand, sp: 5, vy: 3, size: 1.1 }); G.sand.dig(x, z, r * .55, .5, .2); G.shake(.5); G.snd('slam', x, z); if (hyp(G.hero.x - x, G.hero.z - z) < r + .3) G.hurt(x, z); }
  update(dt) {
    const G = this.G, S = G.hero; this.time += dt; if (this.flash > 0) this.flash -= dt; if (this.inv > 0) this.inv -= dt;
    let dx = S.x - this.x, dz = S.z - this.z, d = hyp(dx, dz) || 1; const rage = this.hp < this.max * .5, aim = Math.atan2(dx, dz), turn = q => { this.a += clamp(angDiff(this.a, aim), -q * dt, q * dt); };
    if (this.st === 'sleep') { if (d < 17 && G.play) { this.go('rise'); this.g.visible = true; G.bossWake(); this.y = -5; } else return; }
    if (this.st === 'die') return this.dying(dt);
    const k = Math.exp(-4 * dt); this.vx *= k; this.vz *= k; this.x += this.vx * dt; this.z += this.vz * dt;
    if (this.st === 'rise') { this.tm += dt; this.y = Math.min(0, -5 + this.tm * 3.4); G.shake(.12); if (Math.random() < .6) G.fx.puff(this.x + rand(-2, 2), .3, this.z + rand(-2, 2), { c: G.P.sand, vy: 4, size: 1.1 }); turn(9); if (this.tm > 1.7) { this.go('idle'); this.cd = 1; } }
    else if (G.play) this[this.kind](dt, d, aim, turn, rage);
    for (let i = this.shock.length - 1; i >= 0; i--) { const s = this.shock[i], h = hyp(S.x - s.x, S.z - s.z); s.r += dt * 9.5; s.m.scale.set(s.r, 1, s.r); s.m.material.opacity = Math.min(1, (17 - s.r) * .25); if (!s.did && Math.abs(h - s.r) < .55) { if (S.dash <= 0) G.hurt(s.x, s.z); s.did = 1; } if (Math.random() < .7) { const a = rand(TAU); G.fx.puff(s.x + Math.cos(a) * s.r, .3, s.z + Math.sin(a) * s.r, { c: G.P.sand, size: .7, vy: 2 }); } if (s.r > 17) { G.scene.remove(s.m); this.shock.splice(i, 1); } }
    if (this.kind === 'apophis') return this.drawSerpent(dt);
    const o = { x: this.x, z: this.z }; if (this.kind !== 'cobra') { this.wall = G.collide(o, this.r, 1); this.x = o.x; this.z = o.z; }
    this.g.position.set(this.x, this.y, this.z); this.g.rotation.y = this.a; this.g.scale.setScalar(this.flash > 0 ? 1.07 : 1); if (this.y > -1 && d < this.r + .55 && this.st !== 'tired') G.hurt(this.x, this.z);
  }
  // --- first world: charges, gets dizzy on walls; slams its tail
  scorpion(dt, d, aim, turn, rage) {
    const M = this.M, G = this.G; let amp = 0; const mv = s => { this.x += Math.sin(this.a) * s * dt; this.z += Math.cos(this.a) * s * dt; };
    if (this.st === 'idle') { turn(2.4); if (d > 4) { mv(rage ? 3.1 : 2.3); amp = 1; } M.curl(Math.sin(this.time * 2) * .1); if ((this.cd -= dt) < 0) { if (d > 6.5 && this.n % 2 === 0 || d > 11) { this.go('aim', rage ? .75 : 1); G.fx.mark(this.x, this.z, 1.7, this.tm, { a: this.a = aim, len: 17 }); G.snd('growl', this.x, this.z); } else { this.go('tail', rage ? .7 : .9); this.tx = G.hero.x + G.hero.vx * .25; this.tz = G.hero.z + G.hero.vz * .25; G.fx.mark(this.tx, this.tz, 3, this.tm); } this.n++; } }
    else if (this.st === 'aim') { M.curl(.3); if ((this.tm -= dt) <= 0) { this.go('charge', .85); G.snd('charge', this.x, this.z); } }
    else if (this.st === 'charge') { mv(21); amp = 3; M.curl(-.4); G.sand.dig(this.x, this.z, 1.5, .4, .12); if (Math.random() < .8) G.fx.puff(this.x, .4, this.z, { c: G.P.sand, size: 1.2, sp: 2, vy: 2 }); if ((this.tm -= dt) <= 0 || (this.wall && this.tm < .75)) { if (this.wall) { G.shake(.8); G.snd('slam', this.x, this.z); G.fx.debris(this.x, 1, this.z, 14, [G.P.stone, G.P.cap]); this.go('tired', 2.6); } else { this.go('idle'); this.cd = .8; } } }
    else if (this.st === 'tired') { M.curl(-.3 + Math.sin(this.time * 9) * .08); this.g.children[0].rotation.z = Math.sin(this.time * 7) * .1; this.stars(dt, 3.4); if ((this.tm -= dt) <= 0) { this.g.children[0].rotation.z = 0; this.go('idle'); this.cd = 1; } }
    else if (this.st === 'tail') { M.curl(1.1 - this.tm * .7); if ((this.tm -= dt) <= 0) { this.slam(this.tx, this.tz, 3); if (rage && this.did < 2) { const n = this.did + 1; this.tm = .55; this.did = n; this.tx = G.hero.x; this.tz = G.hero.z; G.fx.mark(this.tx, this.tz, 3, .55); } else { if (rage && Math.random() < .5) this.spawn('s', 2); this.go('idle'); this.cd = rage ? 1 : 1.5; } } }
    M.walk(this.time, amp);
  }
  stars(dt, h) { if (Math.random() < dt * 9) this.G.fx.puff(this.x + rand(-1.4, 1.4), h, this.z + rand(-1.4, 1.4), { c: '#ffe26a', size: .45, vy: .6, sp: .4, a: 1 }); }
  // --- oasis: pops out of holes and spits fans of venom
  cobra(dt, d, aim, turn, rage) {
    const M = this.M, G = this.G; turn(3); let back = 0;
    if (this.st === 'idle') { if ((this.cd -= dt) < 0) { if (d < 6 && Math.random() < .8) { this.go('lash', .8); this.tx = G.hero.x; this.tz = G.hero.z; G.fx.mark(this.tx, this.tz, 2.7, .8); } else { this.go('spit', .6); this.did = 0; } } }
    else if (this.st === 'spit') { back = -.17; if ((this.tm -= dt) <= 0) { const n = rage ? 7 : 5; for (let i = 0; i < n; i++) G.shoot(this.x + Math.sin(this.a) * 2, this.z + Math.cos(this.a) * 2, this.a + (i - (n - 1) / 2) * .24 + (this.did % 2 ? .12 : 0), 8.5, 'venom'); G.snd('spit', this.x, this.z); back = .4; if (++this.did >= (rage ? 3 : 2)) { this.go('tired', rage ? 2 : 2.6); } else this.tm = .65; } }
    else if (this.st === 'lash') { back = -.2; if ((this.tm -= dt) <= 0) { back = .7; this.slam(this.tx, this.tz, 2.7); this.go('tired', 2.2); } }
    else if (this.st === 'tired') { back = .16; this.stars(dt, 5); if ((this.tm -= dt) <= 0) this.go('dive'); }
    else if (this.st === 'dive') { this.y -= dt * 8; if (Math.random() < .7) G.fx.puff(this.x + rand(-1.5, 1.5), .3, this.z + rand(-1.5, 1.5), { c: G.P.sand, vy: 3, size: 1 }); if (this.y < -6) { const h = this.holes.filter(q => hyp(q[0] - this.x, q[1] - this.z) > 3 && hyp(q[0] - G.hero.x, q[1] - G.hero.z) > 4.5); const q = pick(h.length ? h : this.holes); this.x = q[0]; this.z = q[1]; this.vx = this.vz = 0; this.go('up', .9); G.fx.mark(this.x, this.z, 2.4, .9); if (rage && Math.random() < .5) this.spawn('s', 2, 6); } }
    else if (this.st === 'up') { if ((this.tm -= dt) < 0) { this.y = Math.min(0, this.y + dt * 14); if (this.y >= 0) { this.slam(this.x, this.z, 2.2); this.go('idle'); this.cd = .5; } } }
    M.neck.forEach((n, i) => { n.rotation.x = damp(n.rotation.x, [-.25, -.1, .1, .1, .05][i] + back, 12, dt); n.rotation.z = Math.sin(this.time * 1.5 - i * .7) * .1; }); M.head.rotation.x = .2 + back;
  }
  // --- tombs: blinks around, calls rows of mummies and rings of cursed orbs
  pharaoh(dt, d, aim, turn, rage) {
    const M = this.M, G = this.G; turn(4); this.y = .55 + Math.sin(this.time * 2) * .2; M.walk(this.time * .3, .3); const up = this.st === 'cast' ? -1.4 : 0; M.arms.forEach(a => a.rotation.x = damp(a.rotation.x, up, 10, dt));
    if (this.st === 'idle') { if (d > 7) { this.x += Math.sin(this.a) * 1.6 * dt; this.z += Math.cos(this.a) * 1.6 * dt; } if ((this.cd -= dt) < 0) { this.go('cast', .8); this.k = this.n++ % 3; G.snd('magic', this.x, this.z); G.fx.ring(this.x, this.z, 3, '#ff5a3a', .8, 1); } }
    else if (this.st === 'cast') { if ((this.tm -= dt) <= 0) {
      if (this.k === 0) { const a = aim + Math.PI / 2, n = rage ? 5 : 4; for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * 1.5, o = { x: this.x + Math.sin(aim) * 3 + Math.sin(a) * q, z: this.z + Math.cos(aim) * 3 + Math.cos(a) * q }; G.collide(o, .5, 1); if (G.foes.filter(f => !f.dead).length < 12) G.foes.push(new Foe(G, 'm', o.x, o.z, true)); } }
      else if (this.k === 1) { const n = rage ? 16 : 12; for (let i = 0; i < n; i++) G.shoot(this.x, this.z, i / n * TAU + this.time, 6.5, 'orb'); if (rage) this.again = .45; G.snd('spit', this.x, this.z); }
      else { for (let i = 0; i < (rage ? 4 : 3); i++) { const o = i * .35; this.q = this.q || []; this.q.push({ t: o + .01, x: 0 }); } }
      this.go('tired', rage ? 2 : 2.6); } }
    else if (this.st === 'tired') { this.stars(dt, 5); this.y = .15; if (this.again > 0 && (this.again -= dt) <= 0) for (let i = 0; i < 16; i++) G.shoot(this.x, this.z, (i + .5) / 16 * TAU + this.time, 6.5, 'orb'); if ((this.tm -= dt) <= 0) this.go('blink', .5); }
    else if (this.st === 'blink') { const s = Math.max(.02, this.tm / .5); this.M.g.scale.set(this.s * s, this.s * (2 - s), this.s * s); if ((this.tm -= dt) <= 0) { G.fx.burst(this.x, 2, this.z, 14, { c: '#7a9bff', size: .8, sp: 3 }); for (let t = 0; t < 30; t++) { const x = this.hx + rand(-15, 15), z = this.hz + rand(-9, 9); if (hyp(x - G.hero.x, z - G.hero.z) > 7) { this.x = x; this.z = z; break; } } G.fx.burst(this.x, 2, this.z, 14, { c: '#7a9bff', size: .8, sp: 3 }); G.snd('magic', this.x, this.z); this.M.g.scale.setScalar(this.s); this.go('idle'); this.cd = rage ? .5 : 1; } }
    if (this.q) for (const q of this.q) if (q.t > 0 && (q.t -= dt) <= 0) { const x = G.hero.x + G.hero.vx * .5, z = G.hero.z + G.hero.vz * .5; G.fx.mark(x, z, 2.1, .9); G.later(.9, () => { if (this.alive) this.slam(x, z, 2.1); }); }
  }
  // --- crimson: shielded giant; ball must be big, or wait until it kneels
  anubis(dt, d, aim, turn, rage) {
    const M = this.M, G = this.G; let amp = 0; const arm = q => { M.arm.rotation.x = damp(M.arm.rotation.x, q, 12, dt); };
    if (this.st === 'idle') { turn(1.7); arm(0); if (d > 4.5) { this.x += Math.sin(this.a) * 2.7 * dt; this.z += Math.cos(this.a) * 2.7 * dt; amp = 1; } if ((this.cd -= dt) < 0) { if (d < 6 && this.n % 3 !== 2) { this.go('wind', rage ? .65 : .85); this.tx = this.x + Math.sin(aim) * 3.6; this.tz = this.z + Math.cos(aim) * 3.6; this.a = aim; G.fx.mark(this.tx, this.tz, 3, this.tm); } else { this.go('jump', .95); this.tx = G.hero.x; this.tz = G.hero.z; this.sx = this.x; this.sz = this.z; this.jt = .95; G.fx.mark(this.tx, this.tz, 3.2, .95); G.snd('growl', this.x, this.z); } this.n++; } }
    else if (this.st === 'wind') { arm(-2.2); if ((this.tm -= dt) <= 0) { M.arm.rotation.x = .6; this.slam(this.tx, this.tz, 3); if (rage && this.did < 1) { this.did = 1; this.tm = .55; this.tx = G.hero.x; this.tz = G.hero.z; if (hyp(this.tx - this.x, this.tz - this.z) > 6) { this.go('idle'); this.cd = .5; } else G.fx.mark(this.tx, this.tz, 3, .55); } else { this.go('idle'); this.cd = 1.1; } } }
    else if (this.st === 'jump') { this.tm -= dt; const t = clamp(1 - this.tm / this.jt, 0, 1); this.x = lerp(this.sx, this.tx, t); this.z = lerp(this.sz, this.tz, t); this.y = Math.sin(t * Math.PI) * 6; arm(-2); if (this.tm <= 0) { this.y = 0; this.slam(this.x, this.z, 3.2); this.wave(); if (rage) G.later(.55, () => this.alive && this.wave()); this.go('tired', rage ? 2.4 : 3); } }
    else if (this.st === 'tired') { this.y = -.75; arm(.5); this.stars(dt, 6.4); if ((this.tm -= dt) <= 0) { this.y = 0; if (rage) this.spawn('w', 2, 7); this.go('idle'); this.cd = .8; } }
    M.walk(this.time, amp);
  }
  wave() { const G = this.G, m = new THREE.Mesh(waveGeo, new THREE.MeshBasicMaterial({ color: '#ffb04a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); m.position.set(this.x, .1, this.z); G.scene.add(m); this.shock.push({ m, x: this.x, z: this.z, r: 1.6 }); G.snd('charge', this.x, this.z); }
  // --- duat: the sun-eater itself
  apophis(dt, d, aim, turn, rage) {
    const G = this.G, H = this.seg[0], sp = rage ? 9.5 : 7.8; const mv = s => { this.x += Math.sin(this.a) * s * dt; this.z += Math.cos(this.a) * s * dt; };
    if (this.st === 'idle') { const w = Math.sin(this.time * 2.2) * .75; this.a += clamp(angDiff(this.a, aim + w), -1.9 * dt, 1.9 * dt); mv(sp); this.y = damp(this.y, 0, 5, dt); if ((this.cd -= dt) < 0) { this.n++; if (this.n % 3 === 0) { this.go('spit', .7); } else this.go('dive', 1.1); } }
    else if (this.st === 'dive') { mv(sp); this.y -= dt * 5; if ((this.tm -= dt) < -1.9) { this.x = clamp(G.hero.x + G.hero.vx * .3, -G.L.w / 2 + 5, G.L.w / 2 - 5); this.z = clamp(G.hero.z + G.hero.vz * .3, -G.L.h / 2 + 5, G.L.h / 2 - 5); this.go('mark', 1.05); G.fx.mark(this.x, this.z, 3, 1.05); G.snd('growl', this.x, this.z); this.path = this.path.map((p, i) => [this.x, this.z, -4 - i * .1]); } }
    else if (this.st === 'mark') { this.y = -4; G.shake(.08); if ((this.tm -= dt) <= 0) { this.slam(this.x, this.z, 3); this.a = rand(TAU); this.go('leap', .9); } }
    else if (this.st === 'leap') { mv(8); this.y = Math.sin((1 - this.tm / .9) * Math.PI) * 3.4; if ((this.tm -= dt) <= 0) { this.y = 0; this.go('tired', rage ? 1.7 : 2.4); G.shake(.4); if (rage) this.spawn('w', 2, 8); } }
    else if (this.st === 'tired') { mv(1.3); this.a += Math.sin(this.time * 3) * dt; this.stars(dt, 3); if ((this.tm -= dt) <= 0) { this.go('idle'); this.cd = rage ? 2.6 : 3.4; } }
    else if (this.st === 'spit') { this.a += clamp(angDiff(this.a, aim), -4 * dt, 4 * dt); mv(2); if ((this.tm -= dt) <= 0) { const n = 6; for (let i = 0; i < n; i++) G.shoot(this.x + Math.sin(this.a) * 2, this.z + Math.cos(this.a) * 2, this.a + (i - (n - 1) / 2) * .26 + (this.did % 2) * .13, 9, 'orb'); G.snd('spit', this.x, this.z); if (++this.did >= (rage ? 4 : 3)) { this.go('idle'); this.cd = 3; } else this.tm = .5; } }
    const e = 3.2, W = G.L.w / 2 - e - 2, Q = G.L.h / 2 - e - 2; if (Math.abs(this.x) > W || Math.abs(this.z) > Q) { this.x = clamp(this.x, -W, W); this.z = clamp(this.z, -Q, Q); if (this.st === 'idle') this.a += angDiff(this.a, Math.atan2(-this.x, -this.z)) * Math.min(1, dt * 5); }
    if (this.y > -.8) G.sand.dig(this.x, this.z, 1.3, .5, .15);
  }
  drawSerpent(dt) {
    const p = this.path, G = this.G; let l = p[0]; let need = hyp(this.x - l[0], this.z - l[1]) + Math.abs(this.y - l[2]) * .6; while (need > .2) { const t = .2 / need; l = [lerp(l[0], this.x, t), lerp(l[1], this.z, t), lerp(l[2], this.y, t)]; p.unshift(l); need -= .2; } p.length = Math.min(p.length, 400);
    let k = 0; this.seg.forEach((s, i) => { const q = p[Math.min(p.length - 1, Math.round(k))]; if (!i) { s.x = this.x; s.z = this.z; s.y = this.y; } else { s.x = q[0]; s.z = q[1]; s.y = q[2]; } k += (s.r + (this.seg[i + 1]?.r || 0)) * .62 / .2 * (i ? 1 : 1.15); s.m.position.set(s.x, s.y, s.z); const f = i ? this.seg[i - 1] : { x: this.x + Math.sin(this.a), z: this.z + Math.cos(this.a) }; if (hyp(f.x - s.x, f.z - s.z) > .02) s.m.rotation.y = Math.atan2(f.x - s.x, f.z - s.z); s.m.scale.setScalar(this.flash > 0 ? 1.1 : 1); s.m.visible = s.y > -3;
      if (s.y > -1 && this.st !== 'tired' && G.play && hyp(G.hero.x - s.x, G.hero.z - s.z) < s.r + .45) G.hurt(s.x, s.z); if (s.y < -.2 && s.y > -2 && Math.random() < .12) G.fx.puff(s.x, .3, s.z, { c: G.P.sand, vy: 3, size: 1.1 }); });
    const b = this.seg[4]; this.sunG.position.set(b.x, b.y + 1.2, b.z); this.sunG.scale.setScalar(5 + Math.sin(this.time * 5)); this.sunG.visible = b.y > -1.5;
  }
  dying(dt) {
    const G = this.G; this.tm += dt; const parts = this.kind === 'apophis' ? this.seg : [this]; if (Math.random() < dt * 16) { const s = pick(parts); G.fx.burst(s.x + rand(-1, 1), rand(.5, 3), s.z + rand(-1, 1), 8, { c: pick(['#ffd36b', '#ffffff', G.P.sand]), size: 1, sp: 4, vy: 3 }); G.fx.coin(s.x, 1.5, s.z, 2); G.shake(.3); G.snd('hit', s.x, s.z); }
    if (this.kind === 'apophis') this.seg.forEach((s, i) => { const k = clamp(1 - (this.tm * 7 - i) * .3, 0, 1); s.m.scale.setScalar(k); if (k > 0 && k < .2 && !s.pop) { s.pop = 1; G.fx.debris(s.x, 1, s.z, 8, ['#6a2ad0', '#2ad0c8'], { sp: 7, up: 9 }); } });
    else { this.g.rotation.z = this.tm * .25 * Math.sin(this.tm * 22) * .5; this.g.position.y = -this.tm * .5; this.g.scale.setScalar(Math.max(.01, 1 - Math.max(0, this.tm - 1.4) * 2)); }
    if (this.tm > 2 && !this.gone) { this.gone = true; const c = this.kind === 'apophis' ? this.seg[4] : this; G.fx.debris(c.x, 1.5, c.z, 40, ['#ffd36b', '#fff2c8', '#d2571f', '#7a2416'], { sp: 11, up: 14, size: .5 }); G.fx.ring(c.x, c.z, 12, '#ffe9b0', .9); G.fx.coin(c.x, 2, c.z, 40); G.shake(1.1); G.snd('explode'); G.scene.remove(this.g); G.bossDown(c.x, c.z); }
  }
  dispose() { this.G.scene.remove(this.g); this.shock.forEach(s => this.G.scene.remove(s.m)); }
}
const waveGeo = (() => { const g = new THREE.CylinderGeometry(1, 1, 1.1, 64, 1, true).translate(0, .55, 0).toNonIndexed(), r = new THREE.RingGeometry(.9, 1, 64).rotateX(-Math.PI / 2).translate(0, .85, 0).toNonIndexed(), a = [...g.attributes.position.array, ...r.attributes.position.array], o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return o; })();
