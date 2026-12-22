/* =====================================================================================================================
   V2: THE CROWD WANTS A SHOW. Everything new in version 2 lives in this block (v2/src/*.js, put in by v2/build.py).
   It wraps the game's own functions instead of changing them, so a fix in the live game comes into v2 with the next build.
   ===================================================================================================================== */
const V2 = { ready: false, show: 0, rank: 0, hist: [], idle: 0, multi: 0, multiT: 0, abs: 0, giftW: -1, absW: -1, peak: 0, taken: 0, lastHp: 0, run: 0, shown: -1, champ: null, champE: null, clr: 0, wave: -1, cT: 0, cPos: V(), dn: 0 };
const v2on = () => started && !game.explore && !document.body.classList.contains('ktrun');
const V2KEY = 'aa2_meta', V2MAX = 8;
const v2new = () => ({ v: 1, coins: 0, up: {}, own: ['f0', 'p0', 'b0'], on: { f: 'f0', p: 'p0', b: 'b0' }, stars: {}, champs: [], day: '', tk: [], all: false, streak: 0, kills: 0 });
var V2M = v2new();
const V2UP = {
  blade: ['SHARP EDGE', '+5% DAMAGE', 'blade'], plate: ['THICK PLATE', '-4% DAMAGE TAKEN', 'plate'], heart: ['BRAVE HEART', '+10 HEALTH', 'heart'],
  breath: ['DEEP BREATH', '+8% STAMINA', 'breath'], bros: ['BROTHERS IN ARMS', '+7% FRIEND DAMAGE', 'bros'], showm: ['SHOWMAN', '+8% COINS AND CROWD', 'showm'] };
const V2COST = [40, 70, 110, 160, 230, 310, 400, 520], v2lv = k => Math.min(V2MAX, V2M.up[k] | 0);
/* looks: [kind, name, price in coins or a condition, how it looks] */
const V2LOOK = {
  f0: ['f', 'SILVER', 0, { c: 0xf4f1e8, m: 0.75, r: 0.3 }], f1: ['f', 'BRONZE', 120, { c: 0xc98a4c, m: 0.85, r: 0.32 }], f2: ['f', 'BLACK STEEL', 260, { c: 0x747c8e, m: 0.9, r: 0.26 }], f3: ['f', 'CRIMSON', 's20', { c: 0xb8443a, m: 0.8, r: 0.32 }], f4: ['f', 'PURE GOLD', 'c3', { c: 0xffcf4a, m: 0.95, r: 0.2 }],
  p0: ['p', 'NAVY', 0, { c: 0x16307a }], p1: ['p', 'SCARLET', 50, { c: 0xc01a1a }], p2: ['p', 'EMERALD', 80, { c: 0x118a44 }], p3: ['p', 'SNOW', 's12', { c: 0xf2f4fa }], p4: ['p', 'CHAMPION', 'c1', { c: 0xe8a818 }],
  b0: ['b', 'BLUE LIGHT', 0, { c: 0x1660ff }], b1: ['b', 'GREEN LIGHT', 150, { c: 0x10e060 }], b2: ['b', 'WHITE LIGHT', 's30', { c: 0xd8e8ff }], b3: ['b', 'GOLDEN LIGHT', 'c2', { c: 0xffa810 }] };
const v2stars = () => { let n = 0; for (const k in V2M.stars) { const b = V2M.stars[k]; n += (b & 1) + (b >> 1 & 1) + (b >> 2 & 1); } return n; };
const v2has = k => V2M.own.includes(k) || (typeof V2LOOK[k][2] === 'string' && (V2LOOK[k][2][0] === 's' ? v2stars() : V2M.champs.length) >= +V2LOOK[k][2].slice(1));
function v2take(raw) { try { const o = JSON.parse(raw); if (!o || typeof o !== 'object' || Array.isArray(o)) return; const n = v => Number.isFinite(+v) ? Math.max(0, Math.min(1e7, Math.floor(+v))) : 0, m = v2new();
    m.coins = n(o.coins); m.kills = n(o.kills); m.streak = n(o.streak); m.all = !!o.all; m.day = typeof o.day === 'string' ? o.day.slice(0, 10) : '';
    for (const k in V2UP) if (o.up && n(o.up[k])) m.up[k] = Math.min(V2MAX, n(o.up[k]));
    if (Array.isArray(o.own)) for (const k of o.own) if (Object.prototype.hasOwnProperty.call(V2LOOK, k) && !m.own.includes(k)) m.own.push(k);
    for (const s of ['f', 'p', 'b']) if (o.on && Object.prototype.hasOwnProperty.call(V2LOOK, o.on[s]) && V2LOOK[o.on[s]][0] === s) m.on[s] = o.on[s];
    if (o.stars && typeof o.stars === 'object') for (const k in o.stars) if (/^\d{1,4}$/.test(k)) m.stars[k] = n(o.stars[k]) & 7;
    if (Array.isArray(o.champs)) m.champs = [...new Set(o.champs.filter(c => Number.isInteger(c) && c >= 0 && c < 6))];
    if (Array.isArray(o.tk)) m.tk = o.tk.slice(0, 3).filter(t => t && V2TASK[t.k]).map(t => ({ k: t.k, n: n(t.n), g: Math.max(1, n(t.g)), r: n(t.r), d: !!t.d }));
    V2M = m; } catch (e) {} }   /* a record that cannot be read is an empty purse, never a stopped game */
const v2keep = () => SAVE.on || (KT.orig && KT.was);
function v2save() { if (v2keep()) kvSave(V2KEY, JSON.stringify(V2M)); }
/* ---------- today's three tasks ---------- */
const V2TASK = { kill: ['DEFEAT # FOES', [25, 40, 60]], parry: ['PARRY # BLOWS', [3, 5, 8]], dodge: ['DODGE # BLOWS AT THE LAST MOMENT', [3, 5, 8]], trap: ['DEFEAT # FOES WITH FIRE DRUMS OR SPIKES', [3, 5, 8]], wild: ['MAKE THE CROWD GO WILD # TIMES', [2, 3, 5]], star: ['EARN # STARS', [5, 8, 12]], heavy: ['DEFEAT # FOES WITH HEAVY CUTS', [6, 10, 15]], thief: ['CATCH # THIEF', [1, 1, 1]], champ: ['BEAT # CHAMPION', [1, 1, 1]], card: ['DEFEAT # FOES WITH YOUR CARD', [5, 8, 12]] };
const v2day = () => { const t = new Date(); return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); };
function v2tasks() { const d = v2day(); if (V2M.day === d && V2M.tk.length === 3) return; let s = 7; for (const c of d) s = (s * 31 + c.charCodeAt(0)) % 2147483647; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; R();
  const y = new Date(); y.setDate(y.getDate() - 1); const ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0'); if (!(V2M.day === ys && V2M.all)) V2M.streak = 0;
  const pool = Object.keys(V2TASK).filter(k => k !== 'champ' || SAVE.d.best >= 6), lv = SAVE.d.best >= 16 ? 2 : SAVE.d.best >= 8 ? 1 : 0; V2M.tk = []; V2M.all = false; V2M.day = d;
  for (let i = 0; i < 3; i++) { const k = i === 0 ? pool.splice(pool.indexOf('kill'), 1)[0] : pool.splice(R() * pool.length | 0, 1)[0]; V2M.tk.push({ k, n: 0, g: V2TASK[k][1][lv], r: [30, 45, 60][i], d: false }); } }
function v2did(k, n = 1) { if (!V2.ready || !v2on()) return; for (const t of V2M.tk) if (t.k === k && !t.d) { t.n = Math.min(t.g, t.n + n); if (t.n >= t.g) { t.d = true; v2coins(t.r); note('star', 'TASK DONE', '#ffd23f', '+' + t.r); if (!V2M.all && V2M.tk.every(q => q.d)) { V2M.all = true; V2M.streak++; const b = 40 + 10 * Math.min(6, V2M.streak); v2coins(b); note('star', 'ALL TASKS DONE', '#ffd23f', '+' + b, 'tall'); } v2save(); } } }
function v2coins(n) { V2M.coins += n; V2.run += n; }
/* ---------- small tools ---------- */
function v2merge(L) { let n = 0; const G = L.map(([g, x = 0, y = 0, z = 0, c = 0xffffff, rx = 0, rz = 0]) => { g = g.index ? g.toNonIndexed() : g; if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); n += g.attributes.position.count; return [g, new THREE.Color(c)]; });
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let o = 0; for (const [g, c] of G) { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); for (let i = 0; i < g.attributes.position.count; i++) C.set([c.r, c.g, c.b], (o + i) * 3); o += g.attributes.position.count; g.dispose(); }
  const B = new THREE.BufferGeometry(); B.setAttribute('position', new THREE.BufferAttribute(P, 3)); B.setAttribute('normal', new THREE.BufferAttribute(N, 3)); B.setAttribute('color', new THREE.BufferAttribute(C, 3)); return B; }
const _vO = new THREE.Object3D(), _vA = V(), _vB = V(), _vC = V(), _vD = V(), _vK = new THREE.Color();
const v2inst = (geo, mat, n, sh) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.count = 0; for (let i = 0; i < n; i++) m.setColorAt(i, _vK.setHex(0xffffff)); if (sh) { m.castShadow = true; m.customDepthMaterial = DEPTH_IN; } scene.add(m); return m; };
/* a wound that no blade gave: a drum, a spike, a champion's wave */
function v2hitP(dmg, dir, by, k = 7) { const p = player; if (p.dead || TUT.on && p.hp < 40) return false; if (p.inv > 0) { v2dodged(); return false; } p.hp -= dmg * HURT * UP.armor; hurtFx = 1; hitFx = Math.max(hitFx, 0.2); sfx('hurt'); cut(p); p.dodge = null; p.stag = Math.max(p.stag, 0.35); p.kbT = 0.3; if (dir) { p.vel.addScaledVector(dir, k); p.leanV.addScaledVector(dir, 5); } flinch(p, 'reactG', 1.1, 0.8); p.inv = Math.max(p.inv, 0.25); if (p.hp <= 0) die(p, by || enemies.find(e => !e.dead) || p, dir || null, {}); return true; }
function v2hitE(T, dmg, dir, k, a) { if (T.dead) return; const big = !!(T.K && T.K.champ), poise = T.K && T.K.poise; T.hp -= dmg * (big ? 0.5 : 1); T.lastHit = game.time; T.flash = 0.08; if (!big) { T.vel.addScaledVector(dir, poise ? k * 0.55 : k); T.fly = Math.max(T.fly || 0, 0.3); T.leanV.addScaledVector(dir, 7); cut(T); T.guard = false; T.stag = Math.max(T.stag, poise ? 0.6 : 1.0); flinch(T, 'reactG', 1.1, 0.9); } if (T.hp <= 0) die(T, player, dir, a); }
