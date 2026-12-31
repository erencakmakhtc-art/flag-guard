// =====================================================================================================================
// THE PLAYER: a pair of eyes at 1.62 m, quick on his feet. Run, jump, slide; the slide keeps the speed it was begun with, and a jump out of it keeps it too
// =====================================================================================================================
const EYE = 1.62, CROUCH = 0.95, PR = 0.36, RUN = 7.4;
const ply = { isPlayer: true, pos: new THREE.Vector3(0, 0, 14), vel: new THREE.Vector3(), g: null, dead: false, hp: 100, hpMax: 100, inv: 0, ground: true, eye: EYE, yaw: Math.PI, pitch: 0, slide: 0, slideCd: 0, jumpBuf: 0, coyote: 0, air2: 0, landK: 0, landV: 0, bobT: 0, bobA: 0, roll: 0, step: 0, smoothY: 0, lastHurt: -9, regenT: 0, r: PR, zoom: 0, kick: new THREE.Vector2(), kickV: new THREE.Vector2(), knock: new THREE.Vector3(), shield: 0, spd: 1, dashes: 0, streak: 0 };
const player = ply;
const IN = { x: 0, z: 0, jump: false, slide: false, fire: false, fireTap: false, aim: false, reload: false, dyaw: 0, dpitch: 0 };
const _wd = new THREE.Vector3(), _pn = new THREE.Vector3();
function plyReset() { Object.assign(ply, { dead: false, hp: ply.hpMax, inv: 1.2, ground: true, eye: EYE, slide: 0, slideCd: 0, landK: 0, landV: 0, roll: 0, zoom: 0, lastHurt: -9, streak: 0, shield: ply.shieldMax || 0 }); ply.vel.set(0, 0, 0); ply.knock.set(0, 0, 0); ply.kick.set(0, 0); ply.kickV.set(0, 0); }
function plySpawn() { ply.pos.set(-1.5, 0, 13.0); ply.yaw = Math.atan2(-ply.pos.x, -ply.pos.z); ply.pitch = 0.02; plyReset(); }
const plyFwd = (o, pitch = true) => { const cp = pitch ? Math.cos(ply.pitch) : 1; return o.set(Math.sin(ply.yaw) * cp, pitch ? Math.sin(ply.pitch) : 0, Math.cos(ply.yaw) * cp); };
function plyStep(dt) { const p = ply; if (p.dead) { p.deadT += dt; p.eye = damp(p.eye, 0.32, 6, dt); p.roll = damp(p.roll, 0.55, 4, dt); p.vel.multiplyScalar(Math.exp(-6 * dt)); p.pos.addScaledVector(p.vel, dt); return; }
  p.inv = Math.max(0, p.inv - dt); p.slideCd -= dt; p.jumpBuf = IN.jump ? 0.13 : p.jumpBuf - dt; IN.jump = false; p.coyote = p.ground ? 0.1 : p.coyote - dt;
  const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw); let ix = IN.x, iz = IN.z; const il = Math.hypot(ix, iz); if (il > 1) { ix /= il; iz /= il; }
  _wd.set(sy * iz - cy * ix, 0, cy * iz + sy * ix); const wl = Math.min(1, il), sp = Math.hypot(p.vel.x, p.vel.z), run = RUN * p.spd * GUN.move() * (p.zoom > 0.5 ? 0.62 : 1) * (iz < -0.3 ? 0.88 : 1);
  // the slide: begun on the ground with some speed; it lends a push and then bleeds away
  if (IN.slide && p.slide <= 0 && p.slideCd <= 0 && p.ground && wl > 0.2) { p.slide = 0.78; p.slideCd = 0.35; const v = Math.max(sp, run) * 1.42, l = Math.hypot(_wd.x, _wd.z) || 1; p.vel.x = _wd.x / l * Math.min(v, 12.5); p.vel.z = _wd.z / l * Math.min(v, 12.5); sfx('slide', 0.7); puffAt(p.pos, 6, 1.3); p.slid = new Set(); }
  if (p.slide > 0) { p.slide -= dt; if (!IN.slide && p.slide < 0.5) p.slide = 0; if (p.slide <= 0) p.slideCd = 0.3; if (p.ground && Math.random() < dt * 26) puffAt(p.pos, 1, 0.9); }
  const crouch = p.slide > 0 || (IN.slide && p.ground);
  if (p.ground) { if (p.slide > 0) { const f = Math.exp(-0.9 * dt); p.vel.x = p.vel.x * f + _wd.x * 5 * dt; p.vel.z = p.vel.z * f + _wd.z * 5 * dt; } else { const top = crouch ? run * 0.5 : run, k = wl > 0.05 ? 13 : 11, tx = _wd.x * top, tz = _wd.z * top; const over = sp > top * 1.05 && wl > 0.05; const kk = over ? 5 : k; p.vel.x = damp(p.vel.x, tx, kk, dt); p.vel.z = damp(p.vel.z, tz, kk, dt); } }
  else { const ac = 34 * dt, dx = _wd.x * run, dz = _wd.z * run, cur = p.vel.x * _wd.x + p.vel.z * _wd.z; if (wl > 0.05 && cur < run) { p.vel.x += _wd.x * ac; p.vel.z += _wd.z * ac; const s2 = Math.hypot(p.vel.x, p.vel.z), lim = Math.max(run, sp); if (s2 > lim) { p.vel.x *= lim / s2; p.vel.z *= lim / s2; } } void dx; void dz; }
  if (p.jumpBuf > 0 && (p.coyote > 0 || p.air2 > 0)) { if (p.coyote <= 0) { p.air2--; ringFx(p.pos, 0x7ab8ff, 0.9); } p.vel.y = 7.7; p.ground = false; p.coyote = 0; p.jumpBuf = 0; p.landV -= 1.1; sfx('jump', 0.5); if (p.slide > 0) p.slide = 0; }
  if (p.ground) p.air2 = p.jumps || 0;
  p.vel.y -= (p.vel.y > 0 ? 20 : 24) * dt; if (p.vel.y < -28) p.vel.y = -28; const y0 = p.pos.y, vy0 = p.vel.y;
  const n = Math.max(1, Math.ceil(Math.hypot(p.vel.x + p.knock.x, p.vel.y, p.vel.z + p.knock.z) * dt / 0.22)); let hitW = false; for (let i = 0; i < n; i++) { const h = dt / n; p.pos.x += (p.vel.x + p.knock.x) * h; p.pos.z += (p.vel.z + p.knock.z) * h; p.pos.y += p.vel.y * h; if (pushOut(p.pos, PR, crouch ? 1.1 : 1.75, p.ground ? 0.55 : 0.3, _pn)) { hitW = true; const vn = p.vel.x * _pn.x + p.vel.z * _pn.z; if (vn < 0) { p.vel.x -= _pn.x * vn; p.vel.z -= _pn.z * vn; } }
    const fl = floorAt(p.pos.x, p.pos.z, p.pos.y, p.ground ? 0.55 : 0.3, 0.1); if (p.pos.y <= fl + 0.001 || (p.ground && p.vel.y <= 0 && p.pos.y - fl < 0.5)) { if (!p.ground && p.vel.y < -2) { p.landV += clamp(-p.vel.y * 0.34, 0.5, 4.2); if (vy0 < -5) { sfx('land', clamp(-vy0 / 16, 0.3, 0.9)); if (vy0 < -8) puffAt(p.pos, 5, 1.1); } } p.pos.y = fl; if (p.vel.y < 0) p.vel.y = 0; p.ground = true; } else p.ground = false; }
  p.knock.multiplyScalar(Math.exp(-6 * dt));
  // the head never jerks: a stair or a ledge is climbed by the body at once and by the eye over a few frames
  { const d = p.pos.y - y0; if (p.ground && Math.abs(d) > 0.02 && Math.abs(d) < 0.7) p.smoothY -= d; p.smoothY = damp(p.smoothY, 0, 14, dt); }
  p.eye = damp(p.eye, crouch ? CROUCH : EYE, 15, dt); p.landV += (-p.landK * 190 - p.landV * 19) * dt; p.landK += p.landV * dt; p.roll = damp(p.roll, p.slide > 0 ? 0.045 : -IN.x * 0.012, 9, dt);
  for (const q of PADS) if (p.vel.y <= 0.1 && Math.hypot(p.pos.x - q.x, p.pos.z - q.z) < 0.95 && p.pos.y < 0.4 && !(q.t > 0)) { const T = 2 * q.v / 22, dx = q.tx - p.pos.x, dz = q.tz - p.pos.z; p.vel.set(dx / T, q.v, dz / T); p.ground = false; p.slide = 0; q.t = 0.5; q.k = 1; sfx('spring', 0.8); ringFx(_mid.set(q.x, 0.25, q.z), 0x7ab8ff, 1.4); }
  // steps: heard by the ground covered, never by the clock
  if (p.ground && p.slide <= 0 && sp > 1.5) { p.step += sp * dt; if (p.step > 2.5) { p.step = 0; sfx('step', 0.34 * clamp(sp / RUN, 0.4, 1.1)); } } const bob = p.ground && p.slide <= 0 ? clamp(sp / RUN, 0, 1.2) : 0; p.bobA = damp(p.bobA, bob, 9, dt); p.bobT += dt * (5.2 + sp * 0.78);
  if (p.hp > 0 && p.hp < p.hpMax && game.time - p.lastHurt > 6) p.hp = Math.min(Math.max(p.hp, 50), p.hp + 4 * dt * (p.hp < 50 ? 1 : 0)); if (p.shieldMax && game.time - p.lastHurt > 5) p.shield = Math.min(p.shieldMax, (p.shield || 0) + 14 * dt);
}
// the eye: where it stands, where it looks. The recoil is a spring laid over the look: it climbs and comes back by itself, smooth, never a shudder
const CAM = { fov: 78, base: 78, y: 0 };
function camStep(raw) { const p = ply; p.kickV.x += (-p.kick.x * 160 - p.kickV.x * 20) * raw; p.kickV.y += (-p.kick.y * 160 - p.kickV.y * 20) * raw; p.kick.x += p.kickV.x * raw; p.kick.y += p.kickV.y * raw;
  camera.position.set(p.pos.x, p.pos.y + p.eye + p.smoothY - Math.max(-0.05, p.landK) * 0.5, p.pos.z); _e1.set(clamp(p.pitch + p.kick.y, -1.5, 1.5), p.yaw + Math.PI + p.kick.x, p.roll, 'YXZ'); camera.quaternion.setFromEuler(_e1);
  const z = GUN.zoomFov(), sp = Math.hypot(p.vel.x, p.vel.z), want = lerp(CAM.base + (OPT.wide ? 0 : clamp((sp - 8) * 1.2, 0, 5)), z, p.zoom); CAM.fov = damp(CAM.fov, want, 14, raw); if (Math.abs(camera.fov - CAM.fov) > 0.02) { camera.fov = CAM.fov; camera.updateProjectionMatrix(); } camera.updateMatrixWorld(); }
function hurtPly(d, from, o = {}) { const p = ply; if (p.dead || p.inv > 0 || game.phase === 'won' || game.phase === 'cards') return false; d *= (p.armor || 1) * game.dmgK; p.lastHurt = game.time; if (p.shield > 0) { const a = Math.min(p.shield, d); p.shield -= a; d -= a; sfx('shield', 0.5); } if (o.knock && from) { _v3.set(p.pos.x - from.x, 0, p.pos.z - from.z).normalize(); p.knock.addScaledVector(_v3, o.knock); if (o.up) { p.vel.y = Math.max(p.vel.y, o.up); p.ground = false; } }
  if (d > 0) { p.hp -= d; game.took = (game.took || 0) + d; HUD.hurt(from, d); sfx('hurt', 0.75); p.kickV.x += rnd(-0.25, 0.25); } if (p.hp <= 0) { if (p.second && !p.secondUsed) { p.secondUsed = true; p.hp = p.hpMax * 0.4; p.inv = 2; ringFx(p.pos, 0xffd23f, 2.4); HUD.toast('SECOND WIND', '#ffd23f'); blastPush(p.pos, 7); sfx('horn', 0.7); return true; } p.hp = 0; p.dead = true; p.deadT = 0; game.over = true; sfx('fall', 1); GUN.lower(); } return true; }
function healPly(n) { if (ply.dead) return; ply.hp = Math.min(ply.hpMax, ply.hp + n * (ply.leech || 1)); }
