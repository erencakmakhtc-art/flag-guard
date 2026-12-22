// Everything that lives under the sand and minds being woken.
import * as THREE from 'three';
import { Builder, mats } from './kit.js';
import { TAU, clamp, damp, angDiff, rand, hyp, smooth } from './util.js';

const mesh = (fn, m = mats.prop, c = true) => { const b = new Builder(); fn(b); return b.mesh(m, c); };
const grp = (x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); return g; };
const eyes = (b, y, z, w, r, c = '#ffe23a') => { for (const k of [-1, 1]) { b.sph(k * w, y, z, r, c); b.sph(k * w, y, z + r * .75, r * .5, '#1a0f14'); } };

// shared looks, reused by the bosses
export function scorpionModel(c1 = '#b8431f', c2 = '#7a2416', c3 = '#ffb03a') {
  const g = grp(), M = {}; g.add(mesh(b => { b.sph(0, .38, 0, .5, c1, .95, .55, 1.15); for (let i = 0; i < 4; i++) b.tor(0, .4, -.35 + i * .22, .47 - Math.abs(i - 1.5) * .05, .04, c2, 0, 0, 0, .5, 12); b.sph(0, .4, .5, .33, c1, 1.1, .7, .8); }, mats.gloss)); g.add(mesh(b => eyes(b, .62, .66, .15, .1), mats.gloss));
  M.legs = []; for (let i = 0; i < 4; i++) for (const k of [-1, 1]) { const l = grp(k * .35, .36, .36 - i * .24); l.add(mesh(b => { b.cyl(0, 0, 0, .06, .48, c2, .8, 6, 1.0); b.cyl(0, .25, .4, .05, .55, c2, .4, 6, 2.6); }, mats.prop, false)); l.userData = { a: k * (Math.PI / 2 - .45 + i * .3), k, i }; M.legs.push(l); g.add(l); }
  M.claws = [-1, 1].map(k => { const a = grp(k * .34, .4, .62); a.add(mesh(b => { b.cyl(0, 0, 0, .09, .5, c2, .9, 7, 1.45, k * .5); b.sph(k * .22, .06, .55, .24, c1, .8, .6, 1.1); b.add(cone(), c1, k * .1, .06, .72, .11, .42, .09, 1.5, 0, 0); b.add(cone(), c1, k * .34, .06, .72, .1, .42, .09, 1.5, 0, 0); }, mats.gloss)); g.add(a); return a; });
  M.tail = []; let p = grp(0, .5, -.5); g.add(p); for (let i = 0; i < 5; i++) { const s = p; s.add(mesh(b => { if (i < 4) { b.sph(0, .14, 0, .23 - i * .022, i % 2 ? c2 : c1, 1, 1.05, 1); } else { b.sph(0, .16, 0, .24, c3); b.add(cone(), '#3a1410', 0, .26, .06, .11, .5, .11, 1.1); } }, mats.gloss)); M.tail.push(s); if (i < 4) { p = grp(0, .3, 0); s.add(p); } }
  M.walk = (t, amp) => { for (const l of M.legs) { const { a, k, i } = l.userData; l.rotation.y = a + Math.sin(t * 9 + (i % 2) * Math.PI + (k > 0 ? 0 : Math.PI)) * .35 * amp; } }; M.curl = q => M.tail.forEach((s, i) => s.rotation.x = i ? .42 + q * .28 : -.55 + q * 1.0); M.curl(0); M.g = g; return M;
}
let _c; const cone = () => _c || (_c = new THREE.ConeGeometry(1, 1, 7).translate(0, .5, 0));
export function mummyModel(cl = '#e6d9b8', dk = '#a8946a', gem = '#28d8c8') {
  const g = grp(), M = { g }; M.body = grp(); g.add(M.body);
  M.body.add(mesh(b => { b.taper(0, .55, 0, .5, .75, .34, 1.25, cl); for (let i = 0; i < 5; i++) b.box(0, .6 + i * .15, 0, .56 + i * .025, .035, .4, dk, (i % 2 - .5) * .25); b.sph(0, 1.58, 0, .33, cl, 1, 1.05, 1); for (const [y, r] of [[1.72, .3], [1.5, .1], [1.38, -.25]]) b.tor(0, y, 0, .32 - Math.abs(y - 1.56) * .3, .025, dk, Math.PI / 2 + r); b.box(0, 1.52, .22, .46, .13, .14, '#241a26'); for (const k of [-1, 1]) b.sph(k * .11, 1.59, .3, .06, gem); }));
  M.arms = [-1, 1].map(k => { const a = grp(k * .36, 1.2, 0); a.add(mesh(b => { b.box(0, -.09, .3, .17, .18, .68, cl); b.box(0, -.1, .42, .19, .2, .05, dk); b.box(0, -.12, .66, .2, .22, .16, cl); b.box(k * .02, -.42, .5, .07, .34, .03, dk, .3); })); M.body.add(a); return a; });
  M.legs = [-1, 1].map(k => { const l = grp(k * .15, .6, 0); l.add(mesh(b => { b.box(0, -.6, 0, .2, .62, .24, cl); b.box(0, -.4, 0, .22, .05, .26, dk); b.box(0, -.6, .08, .21, .13, .36, dk); })); g.add(l); return l; });
  M.walk = (t, amp) => { M.legs.forEach((l, i) => l.rotation.x = Math.sin(t * 5 + i * Math.PI) * .5 * amp); M.body.rotation.z = Math.sin(t * 5) * .1 * amp; M.arms.forEach((a, i) => a.rotation.x = -.05 + Math.sin(t * 5 + i) * .12); }; return quiet(M);
}
const quiet = M => { M.arms.concat(M.legs).forEach(o => o.traverse(q => q.castShadow = false)); return M; };
export function cobraModel(c1 = '#1f9a5b', c2 = '#ffd45a', c3 = '#0e4a3a') {
  const g = grp(), M = { g }; g.add(mesh(b => { for (let i = 0; i < 3; i++) b.tor(0, .16 + i * .2, 0, .62 - i * .14, .19, i % 2 ? c3 : c1, Math.PI / 2, 0, i, 1, 20); }, mats.gloss));
  M.neck = []; let p = grp(0, .5, -.15); g.add(p); for (let i = 0; i < 5; i++) { p.add(mesh(b => { b.cyl(0, 0, 0, .21 - i * .008, .36, i % 2 ? c3 : c1, .96, 10); b.sph(0, .36, 0, .2 - i * .008, i % 2 ? c3 : c1); if (i < 4) b.box(0, .05, .17, .22, .26, .08, c2); }, mats.gloss)); M.neck.push(p); const n = grp(0, .36, 0); p.add(n); p = n; }
  M.hood = grp(0, -.35, -.04); p.add(M.hood); M.hood.add(mesh(b => { b.sph(0, 0, 0, .55, c1, 1.0, 1.25, .2); b.sph(0, -.02, .06, .4, c2, .9, 1.2, .2); for (const k of [-1, 1]) b.sph(k * .24, .12, .13, .1, c3, 1, 1.3, .5); }, mats.gloss));
  M.head = grp(0, .1, .06); p.add(M.head); M.head.add(mesh(b => { b.sph(0, .06, .16, .29, c1, 1, .66, 1.35); b.sph(0, -.06, .18, .24, c2, 1, .4, 1.3); eyes(b, .18, .26, .17, .095, '#ff5a3a'); b.box(0, -.09, .56, .035, .02, .3, '#e0245a'); }, mats.gloss)); return M;
}
export function guardModel(k = '#2a2540', gold = '#ffc642', cloth = '#d2452e') {
  const g = grp(), M = { g }; M.body = grp(); g.add(M.body);
  M.body.add(mesh(b => { b.taper(0, .85, 0, .62, .34, .42, .85, '#f0e2c0'); b.box(0, .8, .2, .2, .4, .06, cloth); b.taper(0, 1.15, 0, .5, .75, .34, 1.5, k); b.box(0, 1.86, 0, .22, .22, .22, k); b.sph(0, 2.16, 0, .25, k, .9, 1, 1); b.taper(0, 2.03, .3, .2, .18, .46, .7, k); for (const q of [-1, 1]) { b.add(cone(), k, q * .13, 2.3, -.03, .1, .56, .07, 0, 0, -q * .1); b.sph(q * .5, 1.76, 0, .18, k); } }));
  M.body.add(mesh(b => { b.tor(0, 1.86, 0, .3, .09, gold, 1.5); for (const q of [-1, 1]) { b.tor(q * .56, 1.4, 0, .1, .035, gold, 1.57); b.sph(q * .1, 2.22, .21, .042, '#ffe58a'); } }, mats.gold));
  M.arm = grp(.52, 1.72, 0); M.body.add(M.arm); M.arm.add(mesh(b => { b.cyl(0, -.62, 0, .1, .66, k, 1.05, 7); b.cyl(0, -.62, 0, .1, .5, k, .9, 7, 1.57); })); M.arm.add(mesh(b => { b.cyl(0, -1.15, .42, .035, 2.5, gold, 1, 6); b.tor(0, 1.42, .42, .24, .055, gold, 0, 1.57, .6, .6, 14); }, mats.gold));
  M.sh = grp(-.5, 1.3, .3); M.body.add(M.sh); M.sh.add(mesh(b => { b.box(0, -.5, 0, .82, 1.0, .1, gold); b.cyl(0, .46, -.05, .41, .1, gold, 1, 16, Math.PI / 2); b.box(0, -.4, .05, .62, .85, .05, '#1c5fb8'); b.sph(0, .1, .08, .2, cloth, 1, 1, .4); for (const q of [-1, 1]) b.box(q * .2, -.28, .09, .07, .5, .02, gold); }, mats.gold));
  M.legs = [-1, 1].map(q => { const l = grp(q * .17, .9, 0); l.add(mesh(b => { b.cyl(0, -.9, 0, .1, .9, k, 1.25, 7); b.box(0, -.9, .07, .2, .1, .36, gold); })); g.add(l); return l; });
  M.walk = (t, amp) => { M.legs.forEach((l, i) => l.rotation.x = Math.sin(t * 6 + i * Math.PI) * .55 * amp); M.body.position.y = Math.abs(Math.sin(t * 6)) * .05 * amp; }; return M;
}
export function wispModel(c = '#ff7a2a') {
  const g = grp(), M = { g }; M.b = grp(0, 1, 0); g.add(M.b); M.b.add(mesh(b => { b.sph(0, 0, 0, .38, '#f4e6cc', 1, .95, 1); b.box(0, -.4, .12, .34, .2, .3, '#f4e6cc'); for (const k of [-1, 0, 1]) b.box(k * .1, -.42, .27, .03, .16, .02, '#2a1a20'); for (const k of [-1, 1]) b.sph(k * .15, -.02, .3, .12, '#1c1018', 1, 1.1, .6); }));
  M.e = mesh(b => { for (const k of [-1, 1]) b.sph(k * .15, -.02, .37, .055, '#ffe06a'); }, mats.glow); M.b.add(M.e); M.f = mesh(b => { for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; b.add(cone(), i % 2 ? c : '#ffc23a', Math.cos(a) * .22, .1, Math.sin(a) * .22 - .06, .16, .75, .16, -.35, 0, 0); } }, mats.glow); M.f.castShadow = false; M.b.add(M.f); return M;
}

const BASE = { s: { hp: 1, sp: 3.5, r: .6, coin: 4, sight: 10 }, m: { hp: 1, sp: 1.75, r: .45, coin: 3, sight: 13 }, k: { hp: 2, sp: 0, r: .75, coin: 7, sight: 13 }, n: { hp: 4, sp: 2.5, r: .65, coin: 12, sight: 11 }, w: { hp: 1, sp: 3.1, r: .5, coin: 5, sight: 11 } };
export class Foe {
  constructor(G, t, x, z, awake = false) {
    this.G = G; this.t = t; Object.assign(this, BASE[t]); this.x = x; this.z = z; this.hx = x; this.hz = z; this.a = rand(TAU); this.vx = this.vz = 0; this.st = awake ? 'rise' : 'sleep'; this.tm = 0; this.time = rand(9); this.cd = rand(1, 2); this.flash = 0; this.dead = false; this.stun = 0; this.lvl = G.L.world;
    const W = G.L.world; this.M = t === 's' ? scorpionModel(...[['#c4501f', '#7a2416', '#ffb03a'], ['#2a9a8a', '#0e4a50', '#ffd45a'], ['#5a5ad0', '#26265e', '#7af0ff'], ['#3a2028', '#1c0e14', '#ff5a2a'], ['#8a3ad0', '#3a1466', '#4af0e0']][W]) : t === 'm' ? mummyModel(...(W > 2 ? ['#d8c0c8', '#8a6878', '#ff5ab0'] : [])) : t === 'k' ? cobraModel(...(W > 2 ? ['#7a2a9a', '#ffb84a', '#3a1050'] : [])) : t === 'n' ? guardModel() : wispModel(W === 4 ? '#8a5aff' : '#ff7a2a');
    this.g = this.M.g; this.s = t === 'k' ? 1.05 : t === 's' ? 1.05 : 1; this.g.scale.setScalar(this.s); this.g.visible = false; G.scene.add(this.g); if (awake) this.wake();
  }
  wake() { this.st = 'rise'; this.tm = 0; this.g.visible = true; this.G.fx.burst(this.x, .3, this.z, 9, { c: this.G.P.sand, vy: 3, sp: 1.6, size: .8 }); this.G.snd('emerge', this.x, this.z, .5); }
  hit(d, dx, dz, ball) {
    if (this.dead || this.st === 'sleep') return false; const G = this.G;
    if (this.t === 'n' && ball && ball.r < 1.3 && !ball.sun) { const f = Math.sin(this.a) * dx + Math.cos(this.a) * dz; if (f < -.25) { G.snd('clang', this.x, this.z); G.fx.burst(this.x - dx * .6, 1.2, this.z - dz * .6, 6, { c: '#ffe08a', size: .3, sp: 3 }); G.fx.label('🛡', this.x, 2.8, this.z); this.vx += dx * 4; this.vz += dz * 4; return 'block'; } }
    this.hp -= d; this.flash = .14; this.vx += dx * 7; this.vz += dz * 7; this.stun = .45; if (this.st === 'fuse') this.st = 'go';
    if (this.hp <= 0) this.die(dx, dz, ball); else { G.snd('hit', this.x, this.z); G.fx.burst(this.x, 1, this.z, 6, { c: '#fff2c8', size: .4, sp: 3 }); } return true;
  }
  die(dx = 0, dz = 0) {
    const G = this.G; this.dead = true; this.dx = dx; this.dz = dz; this.st = 'die'; this.tm = 0; this.vy = rand(7, 11); this.vx = dx * rand(9, 14) + rand(-3, 3); this.vz = dz * rand(9, 14) + rand(-3, 3); this.spin = rand(-12, 12);
    const col = { s: ['#c4501f', '#7a2416'], m: ['#e6d9b8', '#a8946a'], k: ['#1f9a5b', '#ffd45a'], n: ['#2a2540', '#ffc642'], w: ['#f4e6cc', '#ff7a2a'] }[this.t]; G.fx.debris(this.x, .8, this.z, this.t === 'n' ? 14 : 7, col, { vx: dx * 5, vz: dz * 5 }); G.fx.coin(this.x, .8, this.z, this.coin); G.snd('kill', this.x, this.z); G.kills++;
    if (this.t === 'w') this.boom();
  }
  boom() { const G = this.G; G.explode(this.x, this.z, 2.8, this); this.g.visible = false; }
  update(dt) {
    const G = this.G, S = G.hero, M = this.M; this.time += dt; if (this.flash > 0) this.flash -= dt;
    const dx = S.x - this.x, dz = S.z - this.z, d = hyp(dx, dz) || 1;
    if (this.st === 'sleep') { if (d < (this.t === 'k' ? 11 : 9.5) && G.sees(this.x, this.z, S.x, S.z)) this.wake(); return; }
    if (this.st === 'die') { this.tm += dt; this.vy -= 26 * dt; this.x += this.vx * dt; this.z += this.vz * dt; this.g.position.set(this.x, Math.max(-3, this.g.position.y + this.vy * dt), this.z); this.g.rotation.x += this.spin * dt; this.g.rotation.z += this.spin * .6 * dt; this.g.scale.setScalar(this.s * Math.max(.01, 1 - this.tm * .8)); if (this.tm > 1.1) { this.gone = true; G.scene.remove(this.g); } return; }
    if (this.st === 'rise') { this.tm += dt * 1.6; const k = Math.min(1, this.tm); this.g.position.set(this.x, (k - 1) * 1.9, this.z); this.g.rotation.y = this.a = Math.atan2(dx, dz); if (this.t === 'k') this.pose(dt); if (this.t === 's') M.curl(0); if (k >= 1) this.st = 'go'; return; }
    let amp = 0; if (this.stun > 0) this.stun -= dt;
    const k = Math.exp(-5 * dt); this.vx *= k; this.vz *= k; const sees = d < this.sight + 4 && G.sees(this.x, this.z, S.x, S.z) && G.alive;
    if (this.stun <= 0 && G.play) {
      const face = (sp) => { this.a += clamp(angDiff(this.a, Math.atan2(dx, dz)), -sp * dt, sp * dt); };
      if (this.t === 's') {
        if (this.st === 'wind') { this.tm -= dt; face(3); M.curl(1 - this.tm / .55 + .2); if (this.tm <= 0) { this.st = 'lunge'; this.tm = .28; this.vx = Math.sin(this.a) * 14; this.vz = Math.cos(this.a) * 14; G.snd('swing', this.x, this.z); } }
        else if (this.st === 'lunge') { this.tm -= dt; M.curl(-.9); if (this.tm <= 0) { this.st = 'go'; this.cd = 1.5; } }
        else { M.curl(Math.sin(this.time * 2) * .12); this.cd -= dt; if (sees && d < 3.6 && this.cd <= 0) { this.st = 'wind'; this.tm = .55; G.fx.ring(this.x, this.z, 1.3, '#ff5a3a', .5); } else if (sees && d > 1.2) { face(4); amp = 1; this.move(Math.sin(this.a), Math.cos(this.a), this.sp, dt); } else amp = this.stroll(dt); }
        M.walk(this.time, amp);
      } else if (this.t === 'm') { if (sees) { face(2.4); amp = 1; this.move(Math.sin(this.a), Math.cos(this.a), this.sp * (1 + this.lvl * .08), dt); } else amp = this.stroll(dt) * .7; M.walk(this.time, amp || .1); }
      else if (this.t === 'k') { face(5); this.cd -= dt; if (sees && this.cd < .5 && !this.w) { this.w = 1; } if (this.cd <= 0) { if (sees) { G.shoot(this.x + Math.sin(this.a) * .8, this.z + Math.cos(this.a) * .8, this.a, 7.5 + this.lvl * .5, 'venom'); G.snd('spit', this.x, this.z); this.lash = .25; } this.cd = 2.5 - this.lvl * .15; this.w = 0; } this.pose(dt); }
      else if (this.t === 'n') {
        if (this.st === 'wind') { this.tm -= dt; face(1.6); M.arm.rotation.x = -1.9 * (1 - this.tm / .7); if (this.tm <= 0) { this.st = 'cut'; this.tm = .3; this.vx = Math.sin(this.a) * 9; this.vz = Math.cos(this.a) * 9; G.snd('swing', this.x, this.z); G.fx.ring(this.x + Math.sin(this.a) * 1.7, this.z + Math.cos(this.a) * 1.7, 1.5, '#ffd36b', .35); this.did = 0; } }
        else if (this.st === 'cut') { this.tm -= dt; M.arm.rotation.x = .5; if (!this.did && hyp(S.x - this.x - Math.sin(this.a) * 1.6, S.z - this.z - Math.cos(this.a) * 1.6) < 1.7) { this.did = 1; G.hurt(this.x, this.z); } if (this.tm <= 0) { this.st = 'go'; this.cd = 1.4; } }
        else { M.arm.rotation.x = damp(M.arm.rotation.x, 0, 8, dt); this.cd -= dt; if (sees && d < 3.2 && this.cd <= 0) { this.st = 'wind'; this.tm = .7; } else if (sees && d > 2) { face(2.6); amp = 1; this.move(Math.sin(this.a), Math.cos(this.a), this.sp, dt); } else if (!sees) amp = this.stroll(dt); else face(2.6); } M.walk(this.time, amp);
      } else if (this.t === 'w') {
        if (this.st === 'fuse') { this.tm -= dt; if (this.tm <= 0) { this.hp = 0; this.die(0, 0); return; } }
        else if (sees) { face(5); this.move(Math.sin(this.a), Math.cos(this.a), this.sp, dt); if (d < 2.1) { this.st = 'fuse'; this.tm = .85; G.snd('fuse', this.x, this.z); G.fx.ring(this.x, this.z, 2.8, '#ff6a2a', .85); } } else this.stroll(dt);
        M.b.position.y = 1 + Math.sin(this.time * 3) * .15; M.f.rotation.y = this.time * 3; M.f.scale.y = 1 + Math.sin(this.time * 17) * .2;
      }
    }
    this.x += this.vx * dt; this.z += this.vz * dt; const o = { x: this.x, z: this.z }; G.collide(o, this.r, 1); this.x = o.x; this.z = o.z;
    const fz = this.st === 'fuse' ? 1 + Math.sin(this.tm * 38) * .13 : 1; this.g.position.set(this.x, 0, this.z); this.g.rotation.set(0, this.a, 0); this.g.scale.setScalar(this.s * fz * (this.flash > 0 ? 1.12 : 1));
    if (this.t !== 'w' && this.st !== 'fuse' && d < this.r + .55 && G.play) G.hurt(this.x, this.z);
  }
  move(x, z, s, dt) { this.x += x * s * dt; this.z += z * s * dt; for (const f of this.G.foes) if (f !== this && !f.dead && f.st !== 'sleep') { const a = this.x - f.x, b = this.z - f.z, q = a * a + b * b, m = this.r + f.r; if (q < m * m && q > 1e-4) { const l = Math.sqrt(q), p = (m - l) * .5; this.x += a / l * p; this.z += b / l * p; } } }
  stroll(dt) { this.wt = (this.wt || 0) - dt; if (this.wt < 0) { this.wt = rand(1.5, 3.5); this.wa = hyp(this.x - this.hx, this.z - this.hz) > 5 ? Math.atan2(this.hx - this.x, this.hz - this.z) : rand(TAU); this.wg = Math.random() < .6; } if (!this.wg || this.t === 'k') return 0; this.a += clamp(angDiff(this.a, this.wa), -3 * dt, 3 * dt); this.move(Math.sin(this.a), Math.cos(this.a), this.sp * .4, dt); return .5; }
  pose(dt) { this.lash = Math.max(0, (this.lash || 0) - dt); const t = this.time, back = this.w ? -.16 : 0, l = this.lash * 3; this.M.neck.forEach((n, i) => { n.rotation.x = damp(n.rotation.x, [-.25, -.1, .12, .1, .08][i] + back + l * .3 + Math.sin(t * 2 + i * .6) * .04, 14, dt); n.rotation.z = Math.sin(t * 1.6 - i * .7) * .09; }); this.M.head.rotation.x = .15 + l * .4; const h = this.w ? 1.2 : 1; this.M.hood.scale.x = damp(this.M.hood.scale.x, h, 12, dt); }
}
