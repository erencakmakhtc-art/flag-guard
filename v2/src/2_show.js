/* ---------- THE SHOW: the crowd warms to a varied, daring fight. Five moods; the same blow again and again bores it, a blow taken cools it ---------- */
const V2R = [['BORED', 0, 1, '#9fb0cc'], ['CURIOUS', 18, 1.25, '#7fc4ff'], ['LOUD', 42, 1.5, '#8fe38f'], ['WILD', 70, 2, '#ffb02e'], ['ABSURD', 100, 3, '#ff5a3a']];
const v2rk = v => { let r = 0; for (let i = 0; i < 5; i++) if (v >= V2R[i][1]) r = i; return r; };
function v2show(n, key) { if (!v2on() || player.dead) return; if (key) { const c = V2.hist.filter(k => k === key).length; V2.hist.push(key); if (V2.hist.length > 6) V2.hist.shift(); n *= [1, 0.7, 0.4, 0.2, 0.1, 0.1, 0.1][c]; }
  n *= 0.62 * (1 + 0.08 * v2lv('showm')); if (V2.abs > 0) { V2.idle = 0; return; } V2.show = Math.min(100, V2.show + n); V2.idle = 0; V2.peak = Math.max(V2.peak, V2.show); const r = v2rk(V2.show);
  if (r > V2.rank) { V2.rank = r; CROWD.cheer.value = Math.max(CROWD.cheer.value, 0.35 + 0.16 * r); v2hud(true); if (r === 3) { v2did('wild'); if (V2.giftW !== game.wave) { V2.giftW = game.wave; v2gift(); } } if (r === 4) v2absurd(); } }
function v2cool(n) { if (V2.abs > 0) return; V2.show = Math.max(0, V2.show - n); V2.rank = v2rk(V2.show); }
function v2dodged() { if (player.dodge && game.time - V2.dn > 0.35) { V2.dn = game.time; v2show(9, 'dodge'); v2did('dodge'); player.st = Math.min(100, player.st + 10); } }
/* the top of the scale: eight golden seconds */
function v2absurd() { V2.abs = 8; upCalc(); toast('ABSURD!', 'THE CROWD LOVES YOU', '#ffb02e', 1.5, 'big'); CROWD.cheer.value = 1; document.body.classList.add('v2abs'); for (let i = 0; i < 3; i++) { const a = camYaw + (i - 1) * 0.6; fwork(_vA.set(Math.sin(a) * 15, 4.5 + i % 2, Math.cos(a) * 15)); } }
function v2absOff() { V2.abs = 0; V2.show = 55; V2.rank = v2rk(55); document.body.classList.remove('v2abs'); upCalc(); }
/* what the stands throw down when they go wild */
const GIFT = { on: false, t: 0, land: false, a: V(), b: V(), g: null };
function v2giftMake() { const w = 0x7a4a22, g = 0xffc83a, B = (x, y, z) => new THREE.BoxGeometry(x, y, z); GIFT.g = new THREE.Mesh(v2merge([[B(0.62, 0.34, 0.42), 0, 0.17, 0, w], [B(0.66, 0.16, 0.46), 0, 0.42, 0, 0x8c5528], [B(0.68, 0.05, 0.48), 0, 0.33, 0, g], [B(0.07, 0.52, 0.49), -0.2, 0.25, 0, g], [B(0.07, 0.52, 0.49), 0.2, 0.25, 0, g], [B(0.12, 0.14, 0.05), 0, 0.31, 0.24, 0xfff0b0]]), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.4, envMap: ENVT, envMapIntensity: 0.9 })); GIFT.g.scale.setScalar(1.25); GIFT.g.visible = false; scene.add(GIFT.g); }
function v2gift() { const a = camYaw + rnd(-0.5, 0.5), p = player.pos; GIFT.on = true; GIFT.land = false; GIFT.t = 0; GIFT.a.set(Math.sin(a) * (ARENA + 7), 6.5, Math.cos(a) * (ARENA + 7)); GIFT.b.set(p.x + Math.sin(a) * 4, 0, p.z + Math.cos(a) * 4); const r = Math.hypot(GIFT.b.x, GIFT.b.z), m = ARENA - 3; if (r > m) GIFT.b.multiplyScalar(m / r); note('gift', 'A GIFT FROM THE CROWD', '#ffd23f'); }
function v2giftOff() { GIFT.on = false; if (GIFT.g) GIFT.g.visible = false; }
function v2giftStep(dt) { if (!GIFT.on) return; const G = GIFT, g = G.g, p = player; G.t += dt; g.visible = !(G.t > 11 && (G.t * 8 | 0) & 1);
  if (!G.land) { const k = Math.min(1, G.t / 1.1); g.position.lerpVectors(G.a, G.b, k); g.position.y = G.a.y * (1 - k) + Math.sin(k * Math.PI) * 4; g.rotation.set(k * 6.283, k * 4, 0); if (k >= 1) { G.land = true; g.rotation.set(0, Math.random() * 6, 0); g.position.y = 0; burst(_vA.copy(G.b).setY(0.1), 0xb9a686, 14, 3.4, 0.3, 1.8, 4); sfx('fall', 0.7); sxRing(G.b.x, G.b.z, 0.3, 1.8, 0.4, 0xffc83a); } return; }
  g.position.y = 0.06 + 0.06 * Math.sin(G.t * 3); g.rotation.y += dt * 0.8; if (Math.random() < dt * 9) mote(_vA.set(G.b.x + rnd(-0.4, 0.4), 0.3, G.b.z + rnd(-0.4, 0.4)), _vB.set(0, rnd(0.8, 1.5), 0), 0xffd23f, 0.8, rnd(0.3, 0.6), 0.4);
  if (!p.dead && Math.hypot(p.pos.x - G.b.x, p.pos.z - G.b.z) < 1.35) { v2giftOff(); sfx('pick'); burst(_vA.copy(G.b).setY(0.6), 0xffd23f, 22, 5, 0.6, 1.8, 9); if (p.hp < p.hpMax * 0.7) { const h = Math.round(p.hpMax * 0.3); p.hp = Math.min(p.hpMax, p.hp + h); note('heart', '+' + h, '#8fe38f'); } else if (!CARD.on && MAGIC.v < MAGIC.max * 0.7 && slotCard()) { MAGIC.v = MAGIC.max; note('star', 'CARD READY', '#c79aff'); } else { const c = 15; v2coins(c); v2pop(G.b, 8, 0); note('star', '+' + c + ' COINS', '#ffd23f'); } }
  else if (G.t > 13) v2giftOff(); }
/* coins: a few jump out of a fallen foe and fly to the knight */
const COIN = { L: [], m: null }; const V2KC = { soldier: 1, ninja: 1, brute: 2, reaper: 2, captain: 9, thief: 25 };
function v2pop(at, n, y = 1) { for (let i = 0; i < n && COIN.L.length < 48; i++) { const a = Math.random() * 6.283, s = rnd(1.2, 2.8); COIN.L.push({ p: at.clone().setY((at.y || 0) + y), v: V(Math.cos(a) * s, rnd(3, 5.5), Math.sin(a) * s), t: 0, w: rnd(0.45, 0.8), r: Math.random() * 6 }); } }
function v2coinStep(dt) { const L = COIN.L, m = COIN.m; if (!L.length) { if (m.count) { m.count = 0; m.visible = false; } return; } let n = 0;
  for (let i = L.length - 1; i >= 0; i--) { const c = L[i]; c.t += dt; if (c.t < c.w) { c.v.y -= 14 * dt; c.p.addScaledVector(c.v, dt); if (c.p.y < 0.12) { c.p.y = 0.12; c.v.y *= -0.45; c.v.x *= 0.6; c.v.z *= 0.6; } } else { _vA.copy(player.pos).setY(1.1).sub(c.p); const d = _vA.length(), s = (7 + (c.t - c.w) * 26) * dt; if (d < s + 0.35 || c.t > 4) { L.splice(i, 1); if (game.time - V2.cT > 0.07) { V2.cT = game.time; sfx('swap', 0.16); } continue; } c.p.addScaledVector(_vA, s / d); } }
  for (const c of L) { _vO.position.copy(c.p); _vO.rotation.set(1.3, c.r + c.t * 9, 0); _vO.scale.setScalar(1); _vO.updateMatrix(); m.setMatrixAt(n++, _vO.matrix); } m.count = n; m.visible = n > 0; m.instanceMatrix.needsUpdate = true; }
/* what a fall is worth, and what the crowd thinks of it */
function v2fell(T, A, a) { if (T.isPlayer || T.ally || !v2on()) return; const mine = A && A.isPlayer, trap = a && a.trap; V2M.kills++; if (T.K && T.K.champ) { v2champDown(T); return; }
  const mult = V2R[V2.abs > 0 ? 4 : V2.rank][2] * (1 + 0.08 * v2lv('showm')); let c = (V2KC[T.kind] ?? (T.K && T.K.poise ? 3 : 2)) * (mine ? mult : 1) + (V2.frac || 0); const w = Math.floor(c); V2.frac = c - w; if (w > 0) { v2coins(w); v2pop(T.pos, Math.min(7, Math.ceil(w)), 1); }
  v2did('kill'); if (T.kind === 'thief') { v2did('thief'); note('star', 'THIEF CAUGHT', '#ffd23f', '+' + w); v2show(18); } if (!mine) { v2show(2); return; }
  if (trap) { v2did('trap'); v2show(16, 'trap'); } else if (a && a.spell) { v2did('card'); v2show(6, 'card'); } else { if (a && a.heavy) v2did('heavy'); if (CARD.on) v2did('card'); v2show(8, 'k' + (a && a.M ? a.M.clip : '?')); }
  if (game.time - V2.multiT < 1.4) { V2.multi++; v2show(7 + 3 * V2.multi); } else V2.multi = 0; V2.multiT = game.time; }
{ const f = strike0; strike0 = function (A, T, a, at) { const h = T.hp, inv = T.inv, pr = game.parries; f(A, T, a, at); if (A.ally && T.K && T.K.champ && T.hp < h && !T.dead) T.hp += (h - T.hp) * 0.55; if (!v2on()) return;
    if (A.isPlayer && !T.ally) { if (T.hp < h) v2show(a.kick ? 5 : a.heavy ? 5 : 3.5, a.M ? a.M.clip : 'x'); }
    else if (T.isPlayer) { if (game.parries > pr) { v2show(12, 'parry'); v2did('parry'); } else if (inv > 0 && a.spell !== 99) v2dodged(); } }; }
{ const f = die; die = function (T, A, dir, a) { const was = T.dead; f(T, A, dir, a); if (!was && T.dead) v2fell(T, A, a); }; }
