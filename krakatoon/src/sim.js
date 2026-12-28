// The sea and everything alive in it. Knows nothing about drawing.
import { T, R, MU, scl, pw, need, mspd } from './cfg.js';
export const W = 330;
const TAU = Math.PI * 2, { sin, cos, hypot, atan2, max, min, abs, random, sqrt, exp, floor, ceil, PI } = Math;
const rnd = (a, b) => a + random() * (b - a), wrap = a => { a = (a + PI) % TAU; return (a < 0 ? a + TAU : a) - PI };
const pick = (o, ok) => { let s = 0; for (const k in o) if (ok(T[k])) s += o[k] * ok(T[k]); if (!s) return null; let r = random() * s; for (const k in o) { const w = ok(T[k]); if (w) { r -= o[k] * w; if (r <= 0) return T[k] } } return null };
export class Sim {
  constructor(reg, meta, on, opt = {}) {
    this.R = R[reg]; this.reg = reg; this.on = on; this.opt = opt; this.meta = meta; this.stars = opt.stars || 0;
    const m = k => meta[k] || 0;
    this.mu = {}; for (const k in MU) this.mu[k] = 0;
    this.base = { str: 1 + m('str') * .09, belly: 100 + m('belly') * 10, reach: 1 + m('reach') * .035, speed: 1 + m('speed') * .035, skin: 1 / (1 + m('skin') * .09), greed: 1 + m('greed') * .12, lung: 2.6 + m('lung') * .32, arms: 6 + m('arm'), luck: m('luck') };
    const L = 1 + m('start');
    this.k = { x: 0, z: 0, vx: 0, vz: 0, h: -PI / 2, L, s: scl(L), xp: 0, food: this.base.belly, air: 1, dive: 0, dv: 0, charge: 0, cd: 0, hurt: 0, chew: 0, zap: 0, fren: 0, look: null };
    this.arms = []; this.ents = []; this.shots = []; this.isl = []; this.babies = []; this.ink = [];
    this.t = 0; this.pearls = 0; this.eaten = 0; this.log = {}; this.combo = 0; this.ct = 0; this.best = 0; this.spT = 0; this.huT = 14; this.over = 0; this.boss = null; this.bossDone = 0; this.breach = 0; this.maxB = 0; this.picks = 0; this.owed = []; this.first = !!opt.first;
    this.tough = this.R.tough * (1 + .5 * this.stars); this.dmg = this.R.dmg * (1 + .3 * this.stars); this.pay = this.R.pay * (1 + .6 * this.stars);
    this.mods(); this.islands(); for (let i = 0; i < 60; i++) this.spawn(1);
    if (this.first) for (let i = 0; i < 9; i++) this.add(i % 3 ? T.crate : T.duck, cos(-PI / 2 + (i % 3 - 1) * .35) * (6 + i * 1.7), sin(-PI / 2 + (i % 3 - 1) * .35) * (6 + i * 1.7), random() * 6);
  }
  mods() { const b = this.base, u = this.mu;
    this.maxFood = b.belly * (1 + .22 * u.belly); this.reachK = b.reach * (1 + .15 * u.reach); this.str = b.str * (1 + .3 * u.grip); this.spd = b.speed * (1 + .11 * u.fins); this.greed = b.greed * (1 + .22 * u.gold);
    while (this.arms.length < b.arms + u.arm) this.arms.push({ e: null, st: 0, t: 0, i: this.arms.length }); while (this.babies.length < u.baby) this.babies.push({ x: this.k.x, z: this.k.z, h: 0, e: null, t: 0, cd: 0 }) }
  get reach() { return 5.6 * this.k.s * this.reachK } get view() { return 15 * this.k.s }
  islands() { const n = 15; for (let i = 0, g = 0; i < n && g < 900; g++) { const r = rnd(9, 25), a = random() * TAU, d = sqrt(random()) * (W - 50); const x = cos(a) * d, z = sin(a) * d; if (d < 46 + r || this.isl.some(o => hypot(o.x - x, o.z - z) < o.r + r + 26)) continue; i++;
      const o = { x, z, r, seed: random() * 99 }; this.isl.push(o);
      const c = floor(r * .75), big = r > 15; let lh = 0; for (let j = 0; j < c; j++) { let t = pick(this.R.land, t => (t.lv > 11 ? (big && lh < 2 ? 1 : 0) : 1)); if (!t) continue; if (t.lv > 11) lh++; for (let q = 0; q < 12; q++) { const aa = random() * TAU, dd = sqrt(random()) * (r * .8 - t.r * .5), ex = x + cos(aa) * dd, ez = z + sin(aa) * dd; if (this.ents.some(e => e.isl === o && hypot(e.x - ex, e.z - ez) < e.r * .8 + t.r * .9)) continue; const e = this.add(t, ex, ez, random() * TAU); e.isl = o; e.gy = 1.5 * (1 - (dd / r) ** 2) + .1; break } } } }
  add(t, x, z, h) { const e = { t, x, z, h, y: 0, gy: 0, v: 0, r: t.r, lv: t.lv, hp: 0, held: 0, st: 0, stun: 0, cd: rnd(1, 3), wt: 0, th: h, seed: random() * 100, tilt: 0, pull: 0, fl: 0, fa: 0, dead: 0, isl: null };
    e.max = e.hp = t.k * pw(t.lv) * (t.small || t.under ? 1 + (this.tough - 1) * .3 : this.tough) * (t.boss ? 1 + this.stars * .3 : 1); if (t.air) e.y = 5; if (t.under) e.y = -.55 * sqrt(t.r); this.ents.push(e); return e }
  clear(x, z, r) { if (hypot(x, z) > W - r) return false; for (const o of this.isl) if (hypot(o.x - x, o.z - z) < o.r + r + 1.5) return false; return true }
  spawn(init) { const k = this.k, L = k.L, V = this.view; let n = 0; for (const e of this.ents) if (!e.isl && !e.t.hunt && !e.t.boss) n++; if (n > 92) return;
    const t = pick(this.R.food, t => t.lv > L + 4 ? 0 : t.lv > L ? .55 : t.small && t.lv < L - 3 ? .12 : t.lv < L - 6 ? .1 : t.lv >= L - 2 ? 1.6 : 1); if (!t) return;
    const c = t.n ? ceil(rnd(.5, 1) * t.n) : 1, vh = atan2(k.vz, k.vx), mv = hypot(k.vx, k.vz) > 1;
    for (let q = 0; q < 8; q++) { const a = mv && random() < .6 && !init ? vh + rnd(-1, 1) : random() * TAU, d = init ? rnd(.35, 2.6) * V : rnd(1.5, 2.4) * V, x = k.x + cos(a) * d, z = k.z + sin(a) * d; if (!this.clear(x, z, t.r + (t.n > 1 ? 2.5 * t.r : 0))) continue; if (init && t.lv > 2 && d < V * .55) continue;
      const h = random() * TAU; for (let i = 0; i < c; i++) this.add(t, x + rnd(-1, 1) * t.r * c * .55, z + rnd(-1, 1) * t.r * c * .55, t.v ? h + rnd(-.2, .2) : random() * TAU); return } }
  hunter() { const k = this.k, L = k.L, a = random() * TAU; const ok = this.R.hunt.map(i => T[i]).filter(t => t.lv <= L + 3); if (!ok.length) return; const t = ok[floor(random() ** .6 * ok.length)];
    for (let q = 0; q < 10; q++) { const d = this.view * 2, x = k.x + cos(a + q) * d, z = k.z + sin(a + q) * d; if (t.air || this.clear(x, z, t.r)) { const e = this.add(t, x, z, atan2(k.z - z, k.x - x)); this.on('hunter', e); return } } }
  bossIn() { const k = this.k, t = T[this.R.boss]; for (let q = 0; q < 40; q++) { const a = random() * TAU, d = this.view * 1.7, x = k.x + cos(a) * d, z = k.z + sin(a) * d; if (this.clear(x, z, t.r)) { this.boss = this.add(t, x, z, atan2(k.z - z, k.x - x)); this.boss.ph = 0; this.on('boss', this.boss); return } } this.bossT = 1 }
  take(id) { this.mu[id]++; this.mods(); if (id === 'belly') this.k.food = min(this.maxFood, this.k.food + this.maxFood * .4) }
  cards(n) { const p = Object.keys(MU).filter(i => this.mu[i] < MU[i]), out = []; while (out.length < n && p.length) out.push(p.splice(floor(random() * p.length), 1)[0]); return out }
  hurt(d, x, z) { const k = this.k; if (this.over || k.inv > 0) return; d *= this.dmg * this.base.skin * (this.first ? .55 : 1); k.food -= d; k.hurt = .35; k.inv = .25; this.on('hurt', d, x, z); if (this.mu.ink && !(this.inkT > 0)) this.puff() }
  puff() { this.inkT = 4; this.ink.push({ x: this.k.x, z: this.k.z, r: this.reach * (.8 + .25 * this.mu.ink), t: 2.5 + this.mu.ink }); this.on('ink', this.k.x, this.k.z) }
  shoot(e, kind, o) { this.shots.push(Object.assign({ kind, x: e.x, z: e.z, y: 1, t: 0, e }, o)) }
  ball(e, spread = 0, T0 = 1.25, r = 1.5, d = 8) { const k = this.k, lead = rnd(0, .75), a = random() * TAU, sp = spread * k.s, tx = k.x + k.vx * T0 * lead + cos(a) * sp, tz = k.z + k.vz * T0 * lead + sin(a) * sp; this.shoot(e, 'ball', { x0: e.x, z0: e.z, y0: e.gy + e.r * .7, tx, tz, T: T0, r: r * k.s, d }); this.on('fire', e) }
  fire(e, dist, dt) { const g = e.t.gun, k = this.k; e.cd -= dt; if (e.cd > 0) return; if (!e.t.boss && this.shots.length > 7 + this.reg) { e.cd = .5; return } const rg = this.view * 1.15; if (dist > rg || k.dv > .5 && g !== 'torp' && g !== 'torp2') { e.cd = .4; return }
    for (const i of this.ink) if (hypot(i.x - e.x, i.z - e.z) < i.r + e.r) { e.cd = .8; this.on('miss', e); return }
    const A = this;
    switch (g) {
      case 'ball': A.ball(e, .4); e.cd = 3.2; break;
      case 'ball2': A.ball(e, .8); setTimeoutS(A, .28, () => e.dead || A.ball(e, 2)); e.cd = 3.4; break;
      case 'ball3': for (let i = 0; i < 3; i++) setTimeoutS(A, i * .2, () => e.dead || A.ball(e, 1 + i, 1.2, 1.5, 9)); e.cd = 3.6; break;
      case 'side': for (let i = 0; i < 4; i++) setTimeoutS(A, i * .09, () => e.dead || A.ball(e, 2.6, 1.35, 1.4, 8)); e.cd = 3.8; break;
      case 'harpoon': { const a = atan2(k.z - e.z + k.vz * .3, k.x - e.x + k.vx * .3); A.shoot(e, 'harp', { vx: cos(a) * 26 * k.s ** .7, vz: sin(a) * 26 * k.s ** .7, L: 1.5, d: 11 }); A.on('fire', e); e.cd = 3.2; break }
      case 'bomb': case 'bomb2': A.shoot(e, 'ball', { x0: e.x, z0: e.z, y0: e.y, tx: e.x + rnd(-1, 1) * k.s, tz: e.z + rnd(-1, 1) * k.s, T: .9, r: 2 * k.s, d: 10, bomb: 1 }); e.cd = g === 'bomb' ? 1.7 : 1.15; if (dist > A.reach * 1.1) { e.cd = .15; A.shots.pop() } else A.on('drop', e); break;
      case 'torp': case 'torp2': for (let i = 0; i < (g === 'torp' ? 1 : 2); i++) { const a = atan2(k.z - e.z, k.x - e.x) + (g === 'torp' ? 0 : i * .6 - .3); A.shoot(e, 'torp', { h: a, v: 11 * k.s ** .72, L: 4.2, d: 11 }) } A.on('torp', e); e.cd = 4.2; break;
      case 'laser': case 'laser3': { const a = atan2(k.z - e.z + k.vz * .8, k.x - e.x + k.vx * .8); for (let i = 0; i < (g === 'laser' ? 1 : 3); i++) A.shoot(e, 'laser', { h: a + (g === 'laser' ? 0 : (i - 1) * .28), T: 1.05, L: 1.35, len: A.view * 1.8, w: .55 * k.s, d: 13 }); A.on('aim', e); e.cd = 4.6; break }
      default: A.bossFire(e, +g.slice(4)) } }
  bossFire(e, n) { const A = this, k = this.k, f = 1 - e.hp / e.max, q = (e.seq = (e.seq || 0) + 1) % 3; const ring = (c, r, d) => { const a0 = random() * TAU; for (let i = 0; i < c; i++) { const a = a0 + i / c * TAU; A.shoot(e, 'ball', { x0: e.x, z0: e.z, y0: e.r * .5, tx: k.x + cos(a) * r * k.s, tz: k.z + sin(a) * r * k.s, T: 1.35, r: 1.5 * k.s, d }) } A.ball(e, 0, 1.35, 1.6, d); A.on('fire', e) };
    if (q === 0) { ring(4 + (n > 2), 4.8, 8); e.cd = 2.6 - f * .7 } else if (n === 3 && q === 1) { for (let i = -1; i <= 1; i++) { const a = atan2(k.z - e.z, k.x - e.x) + i * .22; A.shoot(e, 'harp', { vx: cos(a) * 24 * k.s ** .7, vz: sin(a) * 24 * k.s ** .7, L: 1.9, d: 10 }) } A.on('fire', e); e.cd = 2.4 }
    else if (n >= 4 && q === 1) { const a = atan2(k.z - e.z, k.x - e.x); for (let i = -1; i <= 1; i++) A.shoot(e, 'laser', { h: a + i * .3, T: 1.1, L: 1.45, len: A.view * 2, w: .6 * k.s, d: 12 }); A.on('aim', e); e.cd = 2.6 }
    else if (n === 5) { for (let i = 0; i < 3; i++) A.shoot(e, 'torp', { h: atan2(k.z - e.z, k.x - e.x) + (i - 1) * .5, v: 11 * k.s ** .72, L: 4.5, d: 10 }); A.on('torp', e); e.cd = 2.4 }
    else { for (let i = 0; i < 3 + n; i++) setTimeoutS(A, i * .16, () => e.dead || A.ball(e, 1.2, 1.2, 1.4, 8)); e.cd = 2.8 - f * .6 } }
  // ---- one step
  step(dt, inp) { if (this.over === 2) return; this.t += dt; const k = this.k, L = k.L;
    if (this.tm) for (let i = this.tm.length; i--;) if ((this.tm[i].t -= dt) <= 0) { const f = this.tm[i].f; this.tm.splice(i, 1); f() }
    // swim
    const S = scl(L); k.s += (S - k.s) * (1 - exp(-dt * 5)); k.inv = max(0, (k.inv || 0) - dt); k.hurt = max(0, k.hurt - dt); k.fren = max(0, k.fren - dt); k.chew = max(0, k.chew - dt); this.inkT = max(0, (this.inkT || 0) - dt);
    let ix = inp.x, iz = inp.z, m = hypot(ix, iz); if (m > 1) { ix /= m; iz /= m; m = 1 }
    const heavy = this.arms.reduce((s, a) => s + (a.st === 2 && a.e.lv >= L - 1 && !a.e.t.small ? 1 : 0), 0), sp = mspd(L) * this.spd * (k.dv > .5 ? 1.6 : 1) * (k.fren ? 1.35 : 1) * (heavy ? .72 : 1) * (this.over ? 0 : 1), ac = 1 - exp(-dt * 6);
    k.vx += (ix * sp - k.vx) * ac; k.vz += (iz * sp - k.vz) * ac; k.x += k.vx * dt; k.z += k.vz * dt; if (m > .1) k.h += wrap(atan2(iz, ix) - k.h) * (1 - exp(-dt * 7));
    const br = 1.15 * k.s; for (const o of this.isl) { const dx = k.x - o.x, dz = k.z - o.z, d = hypot(dx, dz), R0 = o.r + br * .8; if (d < R0) { k.x = o.x + dx / d * R0; k.z = o.z + dz / d * R0 } }
    { const d = hypot(k.x, k.z), M = W - 6; if (d > M) { k.x *= M / d; k.z *= M / d } }
    // dive and breach
    if (k.dive) { k.air -= dt / this.base.lung; k.charge = min(1, k.charge + dt / .9); if (!inp.dive && k.charge > .25 || k.air <= 0 || this.over) this.surface() } else { k.air = min(1, k.air + dt / 3.4); k.cd = max(0, k.cd - dt); if (inp.dive && !k.lock && k.air > .22 && k.cd <= 0 && !this.over) { k.dive = 1; k.charge = 0; for (const a of this.arms) this.drop(a); this.on('dive'); if (this.mu.ink > 1 && !(this.inkT > 0)) this.puff() } if (!inp.dive) k.lock = 0 }
    k.dv += ((k.dive ? 1 : 0) - k.dv) * (1 - exp(-dt * (k.dive ? 11 : 16)));
    // hunger
    if (this.opt.idle) k.food = this.maxFood; else if (this.first && !this.go) { if (m > .1) this.go = 1; this.t = 0; this.huT = 14 } else if (!this.over) { const dr = ((this.first && this.t < 25 ? 1.2 : 3.1) + min(12, this.t / 60 * 3)) * this.R.dr; k.food -= dr * dt * (this.boss && !this.boss.dead ? .55 : 1); if (k.food <= 0) { k.food = 0; this.over = 1; this.ot = 0; for (const a of this.arms) this.drop(a); this.on('dead') } } else if ((this.ot += dt) > 1.7) { this.over = 2; this.on('end'); return }
    // the director
    const V = this.view; for (this.spT -= dt; this.spT <= 0; this.spT += .1) this.spawn(); if (!this.opt.idle && !this.boss && (this.huT -= dt) <= 0) { let h = 0; for (const e of this.ents) if (e.t.hunt) h++; if (h < min(7, 1 + this.t / 42 + this.reg * .5)) this.hunter(); this.huT = max(2.6, 9 - this.t / 40 - this.reg * .6) }
    if (L >= this.R.bossLv && !this.boss) this.bossIn();
    this.combo && (this.ct -= dt) <= 0 && (this.combo = 0);
    // powers
    if (this.mu.shock && !k.dive && (k.zap -= dt) <= 0) { const c = this.mu.shock + 1, l = this.ents.filter(e => !e.dead && e.st < 2 && !e.t.small && hypot(e.x - k.x, e.z - k.z) < this.reach * 1.25 + e.r).sort((a, b) => hypot(a.x - k.x, a.z - k.z) - hypot(b.x - k.x, b.z - k.z)).slice(0, c); if (l.length) { for (const e of l) { this.bite(e, .7 * pw(L) * this.str); e.stun = max(e.stun, .7) } this.on('zap', l); k.zap = 2.6 } else k.zap = .3 }
    for (let i = this.ink.length; i--;) if ((this.ink[i].t -= dt) <= 0) this.ink.splice(i, 1);
    // everything afloat
    const rc = this.reach, wh = this.mu.whirl ? rc * (1.15 + .25 * this.mu.whirl) : 0;
    for (let i = this.ents.length; i--;) { const e = this.ents[i], t = e.t; if (e.dead) { this.ents.splice(i, 1); continue } const dx = k.x - e.x, dz = k.z - e.z, d = hypot(dx, dz); e.d = d; e.fl = max(0, e.fl - dt * 4); e.stun = max(0, e.stun - dt);
      if (e.st === 2) { e.gt += dt / e.gT; if (e.gt >= 1) this.eat(e); continue }
      if (!e.isl && !t.boss && !e.held && d > V * (t.hunt ? 3.6 : 2.7)) { e.dead = 1; continue }
      if (e.kx) { e.x += e.kx * dt; e.z += e.kz * dt; e.kx *= exp(-dt * 3); e.kz *= exp(-dt * 3) }
      if (t.land) { if (t.gun && e.lv < L + 5) this.fire(e, d, dt); continue }
      if (t.mine && d < br * .95 + t.r && k.dv < .5 && L < t.lv) { e.dead = 1; this.on('boom', e.x, e.z, 2.4 * k.s); this.hurt(14, e.x, e.z); continue }
      if (wh && t.small && d < wh && k.dv < .5 && e.lv <= L) { const f = (1 - d / wh) * 16 * k.s * dt; e.x += dx / d * f - dz / d * f * .6; e.z += dz / d * f + dx / d * f * .6 }
      let v = t.v * mspd(t.lv), th = e.th; const see = k.dv < .5 && d < V * 1.5;
      if (t.boss) { if (e.held) v *= .2; else if (d > V * .8) th = atan2(dz, dx); else th = atan2(dz, dx) + 1.35; v *= 1.15; const p = e.hp / e.max < .34 ? 2 : e.hp / e.max < .67 ? 1 : 0; if (p > e.ph) { e.ph = p; for (const a of this.arms) if (a.e === e) this.drop(a, .9); const kk = 26 * k.s; k.vx = -(-dx / d) * kk; k.vz = (dz / d) * kk; this.on('phase', e); for (let q = 0; q <= p; q++) this.hunter(); e.cd = 1.2 } this.fire(e, d, dt) }
      else if (t.hunt) { if (see) { const w = t.air ? .1 : .62; th = d > V * w ? atan2(dz, dx) : atan2(dz, dx) + (e.seed > 50 ? 1.7 : -1.7); if (t.air) v *= .85 } else if ((e.wt -= dt) < 0) { e.wt = rnd(2, 4); th = random() * TAU } if (!e.stun) this.fire(e, d, dt) }
      else if (v) { if (see && e.lv <= L && d < rc * 1.7) { th = atan2(-dz, -dx) + sin(this.t * 2 + e.seed) * .35; v *= 1.35 } else if ((e.wt -= dt) < 0) { e.wt = rnd(3, 7); th = e.h + rnd(-.8, .8); if (hypot(e.x, e.z) > W * .8) th = atan2(-e.z, -e.x) } if (t.gun && !e.stun) this.fire(e, d, dt) }
      e.th = th; if (e.stun) v = 0; if (e.held) v *= .25; if (v) { if (!t.air) for (const o of this.isl) { const ox = e.x - o.x, oz = e.z - o.z, od = hypot(ox, oz), rr = o.r + e.r + 3; if (od < rr) { th = atan2(oz, ox) + (wrap(e.h - atan2(oz, ox)) > 0 ? .9 : -.9); if (od < o.r + e.r * .6) { e.x += ox / od * dt * 8; e.z += oz / od * dt * 8 } } } const tr = (t.small || t.under || t.air ? 3 : t.boss ? .5 : 1.4) * dt; e.h += max(-tr, min(tr, wrap(th - e.h))); e.v += (v - e.v) * (1 - exp(-dt * 1.6)) } else e.v *= exp(-dt * 2);
      e.x += cos(e.h) * e.v * dt; e.z += sin(e.h) * e.v * dt;
      if (t.air) e.y += ((5 + 2.2 * k.s) - e.y) * dt; if (e.held && d > br + e.r * (t.boss ? .95 : .75)) { const f = min(1, e.held * pw(L) / pw(e.lv) / t.k * .9) * 7 * k.s * dt / (t.boss ? 3 : 1); e.x += dx / d * f; e.z += dz / d * f }
      if (t.len && !e.held) for (let j = i - 1; j >= 0; j--) { const o = this.ents[j]; if (!o.t.len || o.dead || o.st === 2) continue; const ox = e.x - o.x, oz = e.z - o.z, m = (e.r + o.r) * 1.05; if (abs(ox) > m || abs(oz) > m) continue; const q = hypot(ox, oz) || 1; if (q < m) { const f = (m - q) / q * min(1, dt * 3), w = e.r / (e.r + o.r); e.x += ox * f * (1 - w); e.z += oz * f * (1 - w); if (!o.held) { o.x -= ox * f * w; o.z -= oz * f * w } } }
      if (!e.held && !t.air && !t.under && d < br + e.r * .6 && k.dv < .5) { const p = (br + e.r * .6 - d); e.x -= dx / d * p; e.z -= dz / d * p } }
    this.grab(dt); this.fly(dt); this.babe(dt) }
  drop(a, cd = .12) { if (a.e) a.e.held--; a.e = null; a.st = 0; a.t = 0; a.cd = cd }
  grab(dt) { const k = this.k, L = k.L, rc = this.reach, P = pw(L) * this.str * (k.fren ? 1.6 : 1); if (this.over || this.opt.idle) return;
    for (const a of this.arms) { a.cd = (a.cd || 0) - dt; const e = a.e;
      if (e) { if (e.dead || e.st === 2 || hypot(e.x - k.x, e.z - k.z) - e.r * .7 > rc * 1.3) { this.drop(a); continue } a.t += dt; if (a.st === 1 && a.t > .17) { a.st = 2; a.t = 0; this.on('latch', e) } if (a.st === 2) this.bite(e, P * dt); continue }
      if (k.dv > .4 || a.cd > 0) continue; let b = null, bs = 1e9;
      for (const o of this.ents) { if (o.dead || o.st === 2 || o.lv > L) continue; const dx = o.x - k.x, dz = o.z - k.z, d = hypot(dx, dz) - o.r * .7; if (d > rc * (o.t.air ? .85 : 1)) continue; const w = o.t.small ? 1 : ceil(min(this.arms.length, o.hp / P / .55)); if (o.held >= w) continue; const s = d - (o.t.small ? 0 : o.lv * .25 * k.s) - (o.t.hunt ? 2 * k.s : 0) + (o.held ? -k.s : 0); if (s < bs) { bs = s; b = o } }
      if (b) { a.e = b; a.st = 1; a.t = 0; b.held++; } else a.cd = .06 } }
  bite(e, d) { if (e.st === 2 || e.dead) return; e.hp -= d; e.pull = 1; if (e.hp <= 0) this.gulp(e); }
  gulp(e) { e.st = 2; e.gt = 0; e.gT = e.t.boss ? 1.1 : e.t.small ? .24 : .3 + min(.25, e.r * .03); e.sx = e.x; e.sz = e.z; e.sy = e.y + e.gy; for (const a of this.arms) if (a.e === e) { a.e = null; a.st = 3; a.t = 0; a.cd = e.t.small ? .1 : .2; e.held-- } e.held = 0; this.on('crack', e) }
  eat(e) { const k = this.k, t = e.t; e.dead = 1; this.eaten++; this.log[t.id] = (this.log[t.id] || 0) + 1; k.chew = .22; this.combo++; this.ct = 1.7 + this.base.luck * .05; this.best = max(this.best, this.combo);
    const pr = .24 * t.p * Math.pow(1.14, t.lv - 1) * this.pay * this.greed * (1 + min(1, this.combo * .015)); this.pearls += pr;
    k.food = min(this.maxFood, k.food + t.f * Math.pow(1.16, max(-9, t.lv - k.L)) * .8); k.xp += t.x * pw(t.lv) * (this.first && k.L < 4 ? 1.7 : 1);
    if (this.mu.frenzy && this.combo % 12 === 0) { k.fren = 2.5 + this.mu.frenzy; this.on('frenzy') }
    this.on('eat', e, pr);
    if (t.boss) { this.bossDone = 1; this.over = 1; this.ot = -1.6; this.on('win', e); return }
    while (k.xp >= need(k.L) && k.L < 24) { k.xp -= need(k.L); k.L++; k.food = min(this.maxFood, k.food + this.maxFood * .12); this.on('level', k.L); if (k.L % 2 === (this.first ? 1 : 0)) { this.picks++; this.on('pick') } } }
  surface() { const k = this.k; k.dive = 0; k.cd = .35; k.lock = 1; const c = k.charge, sl = 1 + .28 * this.mu.slam, rr = this.reach * (.55 + .4 * c) * (1 + .1 * this.mu.slam); let n = 0; if (!this.over) for (const e of this.ents) { if (e.dead || e.st === 2 || e.t.air) continue; const dx = e.x - k.x, dz = e.z - k.z, d = hypot(dx, dz) || 1; if (d - e.r * .6 > rr) continue; if (e.lv <= k.L) { this.bite(e, (.9 + 1.5 * c) * pw(k.L) * this.str * sl * (1 - .4 * d / (rr + e.r))); if (e.st === 2) n++ } if (!e.isl && e.st !== 2 && !e.t.boss) { const f = 13 * k.s * (1 - d / (rr + e.r)) / (1 + max(0, e.lv - k.L)); e.kx = dx / d * f; e.kz = dz / d * f } e.stun = max(e.stun, 1.3 + c); e.fl = 1 } this.maxB = max(this.maxB, n); this.on('breach', c, rr, n) }
  fly(dt) { const k = this.k, br = 1.05 * k.s; for (let i = this.shots.length; i--;) { const s = this.shots[i]; s.t += dt; let kill = 0;
      if (s.kind === 'ball') { const f = min(1, s.t / s.T); s.x = s.x0 + (s.tx - s.x0) * f; s.z = s.z0 + (s.tz - s.z0) * f; s.y = s.y0 * (1 - f) + (s.bomb ? 0 : sin(f * PI) * 5.5 * k.s ** .8); if (f >= 1) { kill = 1; const d = hypot(s.tx - k.x, s.tz - k.z), hit = d < s.r * .8 + br * .55 && (k.dv < .5 || s.bomb); if (s.back) { const e = s.to; this.on('boom', s.x, s.z, s.r); if (!e.dead && e.st < 2) { e.lv <= k.L ? this.bite(e, 1.6 * pw(k.L) * this.str) : (e.stun = 2.5); e.fl = 1 } } else if (hit && this.mu.throwb && !s.bomb && random() < .22 * this.mu.throwb && s.e && !s.e.dead) { this.shots.push({ kind: 'ball', x0: k.x, z0: k.z, y0: 2 * k.s, tx: s.e.x, tz: s.e.z, T: .7, t: 0, r: s.r, back: 1, to: s.e, x: k.x, z: k.z, y: 2 }); this.on('back') } else { this.on('splash', s.tx, s.tz, s.r, hit); if (hit) this.hurt(s.d, s.tx, s.tz) } } }
      else if (s.kind === 'harp') { s.x += s.vx * dt; s.z += s.vz * dt; if (s.t > s.L) kill = 1; else if (k.dv < .5 && hypot(s.x - k.x, s.z - k.z) < br) { kill = 1; this.hurt(s.d, s.x, s.z); this.on('splash', s.x, s.z, k.s, 1) } }
      else if (s.kind === 'torp') { s.h += max(-1.1 * dt, min(1.1 * dt, wrap(atan2(k.z - s.z, k.x - s.x) - s.h))); s.x += cos(s.h) * s.v * dt; s.z += sin(s.h) * s.v * dt; s.y = -.4; if (hypot(s.x - k.x, s.z - k.z) < br * .9) { kill = 1; this.on('boom', s.x, s.z, 2 * k.s); this.hurt(s.d, s.x, s.z) } else if (s.t > s.L || this.isl.some(o => hypot(o.x - s.x, o.z - s.z) < o.r)) { kill = 1; this.on('boom', s.x, s.z, 1.2 * k.s) } }
      else if (s.kind === 'laser') { if (s.e.dead || s.e.st === 2 || s.e.stun > .8 && s.t < s.T) kill = 1; else { s.x = s.e.x; s.z = s.e.z; if (s.t >= s.T && !s.f) { s.f = 1; this.on('laser', s) } if (s.f && !s.hit && k.dv < .5) { const dx = k.x - s.x, dz = k.z - s.z, al = dx * cos(s.h) + dz * sin(s.h), pe = abs(-dx * sin(s.h) + dz * cos(s.h)); if (al > 0 && al < s.len && pe < s.w + br * .75) { s.hit = 1; this.hurt(s.d, k.x, k.z) } } if (s.t > s.L) kill = 1 } }
      if (kill) this.shots.splice(i, 1) } }
  babe(dt) { const k = this.k, n = this.babies.length; if (!n) return; for (let i = 0; i < n; i++) { const b = this.babies[i]; let tx, tz; if (b.e && (b.e.dead || b.e.st === 2 || k.dv > .5)) b.e = null; if (!b.e && (b.cd -= dt) < 0 && k.dv < .5 && !this.over) { b.cd = .3; let bd = this.reach * 1.9; for (const e of this.ents) { if (e.dead || e.st === 2 || e.held || e.lv > k.L - 1 && !e.t.small || e.lv > k.L || e.isl || e.t.air) continue; const d = hypot(e.x - b.x, e.z - b.z); if (hypot(e.x - k.x, e.z - k.z) < this.reach * 2 && d < bd && !this.babies.some(q => q.e === e)) { bd = d; b.e = e } } }
      if (b.e) { tx = b.e.x; tz = b.e.z; if (hypot(tx - b.x, tz - b.z) < b.e.r * .8 + .6 * k.s) { this.bite(b.e, pw(k.L) * this.str * 1.1 * dt); b.on = 1 } else b.on = 0 } else { const a = this.t * .9 + i / n * TAU; tx = k.x + cos(a) * 3.2 * k.s; tz = k.z + sin(a) * 3.2 * k.s; b.on = 0 }
      const dx = tx - b.x, dz = tz - b.z, d = hypot(dx, dz), v = min(d * 5, mspd(k.L) * this.spd * 1.75); if (d > .1) { b.h += wrap(atan2(dz, dx) - b.h) * (1 - exp(-dt * 9)); if (!b.on) { b.x += dx / d * v * dt; b.z += dz / d * v * dt } } } }
}
function setTimeoutS(s, t, f) { (s.tm = s.tm || []).push({ t, f }) }
// a simple player, for balancing and for the automatic check
export function bot(s) { const k = s.k; let b = null, bs = 1e9; for (const e of s.ents) { if (e.dead || e.st === 2 || e.lv > k.L) continue; const d = hypot(e.x - k.x, e.z - k.z) - s.reach * .6, val = e.t.boss ? 60 : e.t.x * pw(e.lv) / pw(k.L); const sc = (max(0, d) / mspd(k.L) + e.t.k * pw(e.lv - k.L + 1) / 4 + .25) / val; if (sc < bs) { bs = sc; b = e } }
  let x = 0, z = 0, dive = false; if (b) { x = b.x - k.x; z = b.z - k.z; const d = hypot(x, z); if (d < s.reach * .5) { x = z = 0 } else { x /= d; z /= d } }
  for (const o of s.isl) { const dx = k.x - o.x, dz = k.z - o.z, d = hypot(dx, dz); if (d < o.r + 3 * k.s && !(b && b.isl)) { x += -dz / d * .9 + dx / d * .5; z += dx / d * .9 + dz / d * .5 } }
  for (const q of s.shots) if (q.kind === 'ball' && !q.back && q.T - q.t < .7) { const dx = k.x - q.tx, dz = k.z - q.tz, d = hypot(dx, dz) || 1; if (d < q.r + k.s * 1.1) { if (s.opt.skill > .5) { x += dx / d * 2; z += dz / d * 2 } if (s.opt.skill > .8) dive = q.T - q.t < .4 } }
  return { x, z, dive } }
