// =====================================================================================================================
// CAPTURE THE FLAG (bayrak/ only; added by tools/make_bayrak.py, 2026-12-18, Eren: "bayrak kapma versiyonu; 10 saniye bayrak
// alanında beklediğimizde bayrak bize geçer; harita sade, rakipler akıllı").
// The knight and three friends (blue, south) against four foes (red, north) on the first, plain arena. The flag stands in the
// middle in a ring. A side that stands in the ring alone for 10 seconds takes the flag; both sides in it: nobody gains.
// The side holding the flag scores a point a second; first to 100 wins. The fallen come back at their own side: the knight
// after 5 s, a friend after 7 s, a foe after 6 s.
// The foes think as a team: most go for the flag, they run back the moment it is being taken from them, they hold the ring
// when it is theirs, one of them hunts the knight, they pick on the weakest near them, they wait for a second man before
// walking into a crowd, and never more than two press the knight at once.
// =====================================================================================================================
// (its settings are in the CTF object at the top of the script)
function ctfFlagBuild() { if (CTF.g) return; const C = CTF, g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.4, 10), new THREE.MeshStandardMaterial({ color: 0xd9d9d9, metalness: 0.6, roughness: 0.35 })); pole.position.y = 2.2; pole.castShadow = true; g.add(pole);
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8), new THREE.MeshStandardMaterial({ color: 0xffd23f, metalness: 0.7, roughness: 0.3 })); top.position.y = 4.45; g.add(top);
  const cg = new THREE.PlaneGeometry(1.7, 1.05, 10, 2); cg.translate(0.85, 0, 0); C.cloth = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: 0xf2f2f2, side: THREE.DoubleSide, roughness: 0.8 })); C.cloth.position.y = 3.75; C.cloth.castShadow = true; g.add(C.cloth); C.cx = cg.attributes.position.array.slice();
  const ring = new THREE.Mesh(new THREE.RingGeometry(C.R - 0.2, C.R, 72), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; g.add(ring); C.ring = ring;
  const fill = new THREE.Mesh(new THREE.CircleGeometry(C.R - 0.2, 72), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, depthWrite: false })); fill.rotation.x = -Math.PI / 2; fill.position.y = 0.035; g.add(fill); C.fill = fill;
  for (const [z, c] of [[C.BZ, 0x3c8cff], [-C.BZ, 0xff4a3a]]) { const b = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.9, 48), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55, depthWrite: false })); b.rotation.x = -Math.PI / 2; b.position.set(0, 0.03, z); scene.add(b); }   // where each side comes back
  for (const [t0, c] of [[Math.PI, 0x3c8cff], [0, 0xff4a3a]]) { const h = new THREE.Mesh(new THREE.CircleGeometry(ARENA - 0.3, 64, t0, Math.PI), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.24, depthWrite: false })); h.rotation.x = -Math.PI / 2; h.position.y = 0.031; scene.add(h); }   // each side of the field a faint wash of its team's colour
  { const m = new THREE.Mesh(new THREE.PlaneGeometry((ARENA - 0.3) * 2, 0.22), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.033; scene.add(m); }   // the half-way line
  scene.add(g); C.g = g; }
function ctfCol(k) { return k === 1 ? 0x3c8cff : k === -1 ? 0xff4a3a : 0xf2f2f2; }
function ctfFlagDraw(dt) { const C = CTF; if (!C.g) return; const col = ctfCol(C.own);
  C.cloth.material.color.setHex(col); C.ring.material.color.setHex(C.cap ? ctfCol(C.cap) : col); C.fill.material.color.setHex(C.cap ? ctfCol(C.cap) : col);
  const k = C.cap ? Math.max(0.02, C.prog) : C.own ? 1 : 0.02; C.fill.scale.setScalar(k); C.fill.material.opacity = C.cap ? 0.32 : 0.16;
  const a = C.cloth.geometry.attributes.position, t = game.time; for (let i = 0; i < a.count; i++) { const x = C.cx[i * 3]; a.array[i * 3 + 2] = Math.sin(x * 3.2 - t * 6) * 0.13 * (x / 1.7); } a.needsUpdate = true;
  C.cloth.rotation.y = Math.sin(t * 0.7) * 0.35; }
function ctfStart() { const C = CTF; Object.assign(C, { own: 0, cap: 0, prog: 0, sb: 0, sr: 0, q: [], pT: 0, think: 0, end: 0, hk: '' }); document.body.classList.add('ctf'); ctfFlagBuild();
  LD = ladder(C.LV); game.wave = C.LV; game.phase = 'fight'; game.toSpawn = []; game.restT = 0; game.gap = 0; el('ctfr').classList.remove('on');
  const p = player; p.pos.set(0, 0, C.BZ); p.yaw = Math.PI; camYaw = Math.PI; MAGIC.v = MAGIC.max;
  for (let i = 0; i < 3; i++) ctfAlly(i, true);
  C.TEAM.forEach((k, i) => ctfFoe(k, i)); }
function ctfAlly(i, first) { const C = CTF, x = (i - 1) * 2.4, A = allyDrop(i === 1 ? 1 : 0, V(x, 0, C.BZ + (first ? 1.6 : rnd(-1, 1.5)))); if (!A) return false; allyUp(A, C.ALV - 1); A.hp = A.hpMax; A.ci = i; A.yaw = Math.PI; return true; }
function ctfFoe(kind, i) { const C = CTF, E = spawnEnemy(kind, 0); enemies.splice(enemies.indexOf(E), 1); E.ci = i; E.role = kind === 'ninja' ? 'hunt' : 'flag'; E.ring = rnd(2.3, 3.0);
  E.pos.set((i - 1.5) * 2.2 + rnd(-0.4, 0.4), 0, -C.BZ + rnd(-1, 1)); E.yaw = 0; const V0 = freeGate(); if (!V0) { E.g.visible = true; enemies.push(E); return E; } openDrop(E, V0, false); return E; }
// a fallen friend or foe: back through a gate at his own side after a few seconds (the giant and anything else outside the match stays down)
function ctfQ(F) { const C = CTF; if (C.end) return; if (F.ally) { if (F.ci != null) C.q.push({ t: C.RESP.a, a: 1, i: F.ci }); } else if (F.ci != null) { C.q.push({ t: C.RESP.e, a: 0, i: F.ci, k: F.kind }); if (PRE && PRE.q && KINDS[F.kind]) PRE.q.push(F.kind); } }
function ctfDown(p) { CTF.pT = CTF.RESP.p; }
function ctfUp() { const C = CTF, p = player; const i = dying.findIndex(D => D.F === p); if (i >= 0) { const D = dying[i]; for (const l of D.L || []) if (l.has) l.b.quaternion.copy(l.base); dying.splice(i, 1); }
  if (p.D) { for (const l of p.D.L) if (l.has) l.b.quaternion.copy(l.base); p.D = null; } p.g.visible = true; p.y = p.vy = 0; p.g.position.y = 0; p.R.mat.emissive.setScalar(0); p.R.bendV = 0; p.leanV.set(0, 0, 0); p.tw = p.twV = 0;
  Object.assign(p, { hp: p.hpMax, st: 100, dead: false, stag: 0, inv: 2.5, kbT: 0, leapCd: 0, atk: null, guard: false, dodge: null, cmb: 0, swQ: 0, burn: 0, spell: null, rise: null }); p.pos.set(rnd(-1.5, 1.5), 0, C.BZ); p.vel.set(0, 0, 0); p.R.one = p.R.fade = null; p.R.air = false; p.R.guard = false; p.lean.set(0, 0, 0); p.R.hold.rotation.set(0, 0, 0); p.R.hold.position.y = 0;
  for (const w of p.lost || []) w.visible = true; p.lost = null; for (const d of props) if (d.rev === p) d.gone = true; p.yaw = Math.PI; camYaw = Math.PI; MAGIC.v = MAGIC.max; equip(); flashAt(_mid.copy(p.pos).setY(1.2), 1.6, 0x6aa8ff); sfx('horn', 0.5); }
function ctfIn(F) { return Math.hypot(F.pos.x, F.pos.z) < CTF.R; }
function ctfStep(dt) { const C = CTF; if (C.end) return; game.gap -= dt; game.phase = 'fight';
  // the fallen come back
  if (C.pT > 0 && (C.pT -= dt) <= 0) ctfUp();
  for (let i = C.q.length - 1; i >= 0; i--) { const q = C.q[i]; if ((q.t -= dt) > 0) continue; if (q.a ? ctfAlly(q.i, false) : ctfFoe(q.k, q.i)) C.q.splice(i, 1); else q.t = 0.5; }
  // the ring: who stands in it
  const p = player, blues = (p.dead ? [] : [p]).concat(ALLIES.filter(a => !a.dead)), reds = enemies.filter(e => !e.dead && !e.race), bi = blues.filter(ctfIn).length, ri = reds.filter(ctfIn).length;
  if (bi && ri) C.st = 'contest';
  else if (bi && C.own !== 1) { if (C.cap !== 1) { C.cap = 1; C.prog = 0; } C.prog += dt / C.CAP; C.st = 'bcap'; if (C.prog >= 1) { C.own = 1; C.cap = 0; C.prog = 0; toast('WE TOOK THE FLAG', '', '#7db6ff', 1.8, 'big'); sfx('horn', 0.8); CROWD.cheer.value = 1; } }
  else if (ri && C.own !== -1) { if (C.cap !== -1) { C.cap = -1; C.prog = 0; } C.prog += dt / C.CAP; C.st = 'rcap'; if (C.prog >= 1) { C.own = -1; C.cap = 0; C.prog = 0; toast('THEY TOOK THE FLAG', '', '#ff8a7a', 1.8, 'big'); sfx('horn', 0.8); } }
  else { if (C.cap) { C.prog = Math.max(0, C.prog - dt / C.CAP * 0.5); if (!C.prog) C.cap = 0; } C.st = C.own === 1 ? 'ours' : C.own === -1 ? 'theirs' : 'free'; }
  if (C.own === 1) C.sb += dt; else if (C.own === -1) C.sr += dt;
  if (C.sb >= C.WIN || C.sr >= C.WIN) { C.end = C.sb >= C.WIN ? 1 : -1; game.won = C.end === 1; game.over = true; game.overT = 0; game.goneT = 0; for (const e of enemies) { e.tok = false; e.goal = null; } if (C.end === 1) { toast('VICTORY', '', '#ffd23f', 2.4, 'big'); CROWD.cheer.value = 1; } sfx('horn', 1); return; }
  // the friends: to the flag (or round it, on the side the foes come from, once it is ours); E calls them to the knight as always
  { const AL = ALLIES.filter(a => !a.dead); AL.forEach((A, k) => { const hold = C.own === 1 && !ri, a = hold ? Math.PI + (k - (AL.length - 1) / 2) * 0.8 : k * Math.PI * 2 / Math.max(1, AL.length) + 0.4, r = hold ? C.R * 0.75 : C.R * 0.45; A.post = V(Math.sin(a) * r, 0, Math.cos(a) * r); }); }
  // the foes think a few times a second
  if ((C.think -= dt) > 0) return; C.think = 0.35; const tN = new Map(), urgent = bi > 0 && (C.own !== -1 ? C.prog > 0.15 || C.own === 1 : true), late = C.cap === 1 && C.prog > 0.55;
  const lowB = b => b.hp / b.hpMax < 0.35, near = (E, b) => Math.hypot(b.pos.x - E.pos.x, b.pos.z - E.pos.z);
  reds.forEach((E, k) => { E.foe = null; E.goal = null; const dZ = Math.hypot(E.pos.x, E.pos.z);
    // whoever is close is fought, the weak and the ones in the ring first, never more than two on the knight and two on a friend
    let best = null, bs = 1e9; for (const b of blues) { const d = near(E, b); if (d > 6.5) continue; const s = d - (lowB(b) ? 2.5 : 0) - (ctfIn(b) ? 1.5 : 0) + (tN.get(b) || 0) * 2.2; if ((tN.get(b) || 0) >= 2) continue; if (s < bs) { bs = s; best = b; } }
    const onZ = urgent && dZ > C.R + 1 && !(best && ctfIn(best));   // the flag is being taken: a fight away from it is left for the ring
    if (best && !(onZ && (late || near(E, best) > 3))) { E.foe = best; tN.set(best, (tN.get(best) || 0) + 1); }
    if (E.foe) { if (ctfIn(E.foe) || dZ < C.R) E.goal = V(E.foe.pos.x, 0, E.foe.pos.z); return; }
    // the hunter goes for the knight while the flag is safe
    if (E.role === 'hunt' && !p.dead && !urgent && (tN.get(p) || 0) < 2 && near(E, p) < 18) { E.foe = p; tN.set(p, (tN.get(p) || 0) + 1); return; }
    // the flag: theirs, they stand round it facing our side; not theirs, they go in (one alone waits for a second man before walking into a crowd)
    if (C.own === -1 && !bi) { const a = (k - (reds.length - 1) / 2) * 0.9, r = C.R * 0.6; E.goal = V(Math.sin(a) * r, 0, Math.cos(a) * r); return; }
    const mates = reds.filter(o => o !== E && near(E, o) < 5).length + 1, soon = C.q.some(q => !q.a && q.t < 3);
    if (bi >= mates + 2 && !late && soon && dZ > C.R + 3) { const a = Math.atan2(E.pos.x, E.pos.z); E.goal = V(Math.sin(a) * (C.R + 5), 0, Math.cos(a) * (C.R + 5)); return; }
    const a = k * 1.9; E.goal = V(Math.sin(a) * C.R * 0.35, 0, Math.cos(a) * C.R * 0.35);
    { let t = null, td = 9; for (const b of blues) if (ctfIn(b) && near(E, b) < td && (tN.get(b) || 0) < 2) { td = near(E, b); t = b; } if (t) { E.foe = t; tN.set(t, (tN.get(t) || 0) + 1); } } });
  // who may swing: the nearest two on each one they are after
  const by = new Map(); for (const E of reds) if (E.foe) { if (!by.has(E.foe)) by.set(E.foe, []); by.get(E.foe).push(E); } for (const E of reds) if (!E.foe) E.tok = false;
  for (const [b, L] of by) { L.sort((x, y) => near(x, b) - near(y, b)); L.forEach((E, i) => { if (i >= 2) E.tok = false; else if (!E.tok && E.tokCd <= 0 && near(E, b) < 8) { E.tok = true; E.swings = 0; } }); }
}
// a foe on his way: walks to his spot unless he is in the fight already
function ctfWalk(E, dt) { const g = E.goal; if (!g || E.atk || E.un || E.drop || E.race || E.statue || E.roar > 0 || E.dead) return false; const f = E.foe && !E.foe.dead ? E.foe : null, r = Math.hypot(E.pos.x - g.x, E.pos.z - g.z);
  if (f) { const df = Math.hypot(f.pos.x - E.pos.x, f.pos.z - E.pos.z); if (df < 3.4 || (E.tok && df < 9) || r < 1.4) return false; } else if (r < 0.6) { E.vel.x = damp(E.vel.x, 0, 8, dt); E.vel.z = damp(E.vel.z, 0, 8, dt); E.yaw += clamp(angDiff(Math.atan2(-E.pos.x, CTF.BZ - E.pos.z), E.yaw), -4 * dt, 4 * dt); E.cd -= dt; E.tokCd -= dt; E.stag = Math.max(0, E.stag - dt); E.guard = E.R.guard = false; return true; }
  E.stag = Math.max(0, E.stag - dt); E.open = Math.max(0, E.open - dt); E.cd -= dt; E.tokCd -= dt; E.back -= dt; E.leapCd -= dt; E.guard = E.R.guard = false;
  let vx = 0, vz = 0; if (E.stag <= 0) { _mw.set(g.x - E.pos.x, 0, g.z - E.pos.z); const dl = _mw.length() || 1e-3, s = E.speed * (dl > 5 ? 1.5 : 1); vx = _mw.x / dl * s; vz = _mw.z / dl * s; E.yaw += clamp(angDiff(Math.atan2(_mw.x, _mw.z), E.yaw), -7 * dt, 7 * dt); }
  E.fly = Math.max(0, (E.fly || 0) - dt); const k = E.fly > 0 ? 2.2 : 8; E.vel.x = damp(E.vel.x, vx, k, dt); E.vel.z = damp(E.vel.z, vz, k, dt); return true; }
function ctfHud() { const C = CTF, B = el('ctfb'); B.classList.toggle('on', started && !game.explore); ctfFlagDraw(0); if (!started) return;
  const sb = Math.floor(C.sb), sr = Math.floor(C.sr), st = C.st || 'free', pr = C.cap ? Math.round(C.prog * 100) : 0, rs = C.pT > 0 ? Math.ceil(C.pT) : 0, key = [sb, sr, C.own, C.cap, st, pr, rs].join(':'); if (key === C.hk) return; C.hk = key;
  el('ctsb').textContent = sb; el('ctsr').textContent = sr; el('ctfl').className = 'fl' + (C.own === 1 ? ' b' : C.own === -1 ? ' r' : '');
  const bar = el('ctpb'); bar.style.width = pr + '%'; bar.className = C.cap === 1 ? 'b' : C.cap === -1 ? 'r' : '';
  const S = { contest: 'CONTESTED', bcap: 'CAPTURING THE FLAG', rcap: 'THEY ARE TAKING THE FLAG', ours: 'THE FLAG IS OURS', theirs: 'THE FLAG IS THEIRS', free: 'TAKE THE FLAG' }; const t = el('ctst'); t.textContent = S[st]; t.style.color = st === 'rcap' || st === 'theirs' ? '#ff8a7a' : st === 'bcap' || st === 'ours' ? '#7db6ff' : st === 'contest' ? '#ffd23f' : '#fff';
  el('ctgl').textContent = 'FIRST TO ' + C.WIN + ' WINS'; const R = el('ctfr'); R.classList.toggle('on', rs > 0 && !C.end); if (rs > 0) R.textContent = 'BACK IN ' + rs; }
function ctfOver() { const C = CTF, o = el('over'), win = C.end === 1; o.querySelector('h1').textContent = win ? 'VICTORY' : 'DEFEAT'; el('overp').innerHTML = `BLUE <b>${Math.floor(C.sb)}</b> &nbsp;\u00b7&nbsp; RED <b>${Math.floor(C.sr)}</b>`; el('overc').style.display = 'none';
  el('overs').innerHTML = `DEFEATED <b>${game.kills}</b>`; el('again').style.display = ''; el('again').textContent = 'PLAY AGAIN'; el('newo').style.display = 'none'; el('ctfr').classList.remove('on'); }
