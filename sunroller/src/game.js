import * as THREE from 'three';
import { Sand, duneHeight, CELL } from './sand.js';
import { WORLDS } from './worlds.js';
import { parseLevel, LEVELS } from './levels.js';
import { buildTemple } from './temple.js';
import { Scarab, Ball, SKINS, volOf, radOf } from './hero.js';
import { Foe } from './foes.js';
import { Boss } from './bosses.js';
import { FX } from './fx.js';
import { Builder, mats } from './kit.js';
import { clamp, lerp, damp, smooth, angDiff, rand, hyp, TAU, pick, col, ease, rng } from './util.js';

const V = new THREE.Vector3(), CA = new THREE.Color(), CB = new THREE.Color();
export const UP = { speed: 8, grip: 8, size: 8, kick: 8, shell: 4, gold: 6 };

export class Game {
  constructor(renderer, ev) {
    this.R = renderer; this.ev = ev; this.snd = (n, x, z, v) => ev.sound(n, x === undefined ? 0 : clamp((x - this.cam.position.x) / 16, -1, 1), v);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(38, 1.6, 1, 260); this.look = new THREE.Vector3(); this.scene.fog = new THREE.Fog(0, 48, 150);
    this.sun = new THREE.DirectionalLight(0xffffff, 2); this.sun.castShadow = true; const sh = this.sun.shadow; sh.mapSize.set(1280, 1280); sh.camera.near = 5; sh.camera.far = 90; sh.bias = -.0006; sh.normalBias = .05; sh.radius = 3; this.scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); this.scene.add(this.hemi);
    this.pl = [0, 1].map(() => { const l = new THREE.PointLight('#ffa24a', 0, 15, 1.6); this.scene.add(l); return l; });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(220, 24, 14), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() } }, vertexShader: 'varying float y; void main(){ y=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float y; uniform vec3 a,b; void main(){ gl_FragColor=vec4(mix(b,a,smoothstep(-.01,.13,y)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); this.scene.add(this.sky);
    this.fx = new FX(this.scene); this.fx.onCoin = (v) => { this.addCoins(v); if (this.held && Math.random() < .5) this.held.gold++; };
    this.scarab = new Scarab(); this.scene.add(this.scarab.g); this.balls = [];
    this.bigSun = this.fx.sprite('#ff8a2e', 40, 0); this.bigSun2 = this.fx.sprite('#ffc45a', 17, 0); this.rays = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { t: { value: 0 }, o: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; uniform float t,o; void main(){ float a=atan(v.y,v.x),r=length(v); float s=.5+.5*sin(a*14.+t*.6); s=mix(s,.5+.5*sin(a*9.-t*.4),.5); gl_FragColor=vec4(1.,.82,.45,o*pow(s,2.)*smoothstep(1.,.1,r)*.8); }' })); this.disc = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), new THREE.MeshBasicMaterial({ color: '#fff2b8', fog: false, toneMapped: false })); this.disc.visible = false; this.scene.add(this.bigSun, this.bigSun2, this.rays, this.disc);
    // arrow that points at the next goal
    const ab = new Builder(); ab.add(new THREE.ConeGeometry(.3, .7, 3).rotateX(Math.PI / 2).scale(1, .35, 1), '#ffd24a', 0, 0, 0); this.arrow = ab.mesh(mats.glow, false, false); this.scene.add(this.arrow); this.arrow.visible = false;
    this.input = { x: 0, z: 0, kick: false, dash: false }; this.up = {}; this.time = 0; this.sk = 0; this.stopT = 0; this.slow = 0; this.mode = 'idle'; this.W = 1; this.H = 1; this.timers = []; this.shotsMesh();
  }
  shotsMesh() { const m = this.shotM = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ toneMapped: false }), 90); m.frustumCulled = false; m.count = 0; m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(270), 3); this.scene.add(m); this.shots = []; }
  resize(w, h) { this.W = w; this.H = h; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  setSkin(id) { this.scarab.setSkin(SKINS.find(s => s.id === id) || SKINS[0]); }
  setUpgrades(u) { this.up = u; this.cap = Math.max(1.55 + (u.size || 0) * .1, (this.L ? Math.max(this.L.great.need, ...this.L.altars.map(a => a.need)) : 0) + .1); this.maxHp = 3 + (u.shell || 0); this.grip = .3 * (1 + (u.grip || 0) * .16); this.spd = 7.4 + (u.speed || 0) * .38; this.kickV = 20 + (u.kick || 0) * 1.4; this.greed = 1 + (u.gold || 0) * .15; }

  // ------------------------------------------------------------------ level
  load(index, def) {
    this.unload(); const L = this.L = parseLevel(index, def, def?.world), P = this.P = WORLDS[L.world], S = this.scene; this.index = index; this.def = def;
    this.T = buildTemple(L, P); S.add(this.T.root);
    this.sand = new Sand(L.w, L.h, { color: P.sand, shade: P.shade, glint: P.glint }); S.add(this.sand.mesh);
    const near = (x, z) => { const i = Math.floor((x + L.w / 2) / 2), j = Math.floor((z + L.h / 2) / 2); if (L.isWater(i, j)) return { h: 0, count: 0 }; let open = !L.isWall(i, j), edge = false; for (const [a, b] of [[.55, 0], [-.55, 0], [0, .55], [0, -.55]]) { const p = Math.floor((x + a + L.w / 2) / 2), q = Math.floor((z + b + L.h / 2) / 2); if (L.isWall(p, q)) edge = true; else open = true; if (L.isWater(p, q)) return { h: .1, count: 0 }; }
      if (!open) return { h: 0, count: 0 }; let h = duneHeight(x, z, L.depth, index + 1), c = !edge; const ds = hyp(x - L.start.x, z - L.start.z); h *= smooth(.8, 4, ds) * .75 + .25; for (const v of L.vents) if (Math.abs(x - v.x) < 1.15 && Math.abs(z - v.z) < 1.15) return { h: .0, count: 0 };
      for (const s of this.solids) if (hyp(x - s.x, z - s.z) < s.r + .55) c = false; const all = [...L.altars, L.great]; for (const a of all) { const d = hyp(x - a.x, z - a.z); if (d < a.need + 1.4) h *= smooth(a.need * .5, a.need + 1.4, d); if (d < a.need + .5) c = false; } return { h, count: c }; };
    this.solids = []; for (const d of L.decor) this.solids.push({ x: d.x, z: d.z, r: { c: .62, v: .62, t: .38, O: .72, S: 1.05, L: .5, r: .8, x: .55 }[d.t] });
    this.dyn = new Map(); this.buildThings(); this.sand.fill(near);
    this.foes = L.foes.flatMap(f => f.t === 'm' ? Array.from({ length: L.world < 1 ? 5 : 6 }, (_, i) => new Foe(this, 'm', f.x + ((i % 3) - 1) * 1.35, f.z + ((i / 3 | 0) - .5) * 1.5)) : [new Foe(this, f.t, f.x, f.z)]);
    this.boss = L.bossAt ? new Boss(this, L.boss, L.bossAt.x, L.bossAt.z) : null; this.bossOn = false;
    this.balls = Array.from({ length: 5 }, () => { const b = new Ball(P.sand, P.shade); S.add(b.g); return b; });
    this.hero = { x: L.start.x, z: L.start.z, a: Math.PI, vx: 0, vz: 0, dash: 0, dashCd: 0, inv: 0, hp: 3, noBall: 0, moved: 0 }; this.held = null; this.setUpgrades(this.up); this.hero.hp = this.maxHp;
    Object.assign(this, { lit: 0, idols: 0, kills: 0, deaths: 0, coins: 0, dawn: 0, dawnT: 0, mosaic: false, alive: true, down: 0, t: 0, power: { sun: 0, speed: 0, grow: 0 }, check: { x: L.start.x, z: L.start.z }, sandGold: 0, combo: 0, comboT: 0, sk: 0, stopT: 0, slow: 0, cine: null, seen: {}, play: false, mode: 'ready' });
    this.timers.length = 0; this.shots.length = 0; this.snapCam(); this.light(true); this.scarab.g.position.set(this.hero.x, 0, this.hero.z);
  }
  unload() { if (!this.L) return; const S = this.scene; S.remove(this.T.root, this.sand.mesh); this.T.dispose(); this.sand.dispose(); this.foes.forEach(f => S.remove(f.g)); this.boss?.dispose(); this.balls.forEach(b => { S.remove(b.g); b.mesh.material.dispose(); }); S.remove(this.things); this.things.traverse(o => { if (o.geometry && !o.geometry.userData.keep) o.geometry.dispose(); }); this.fx.clear(); this.bigSun.material.opacity = this.bigSun2.material.opacity = 0; this.rays.material.uniforms.o.value = 0; this.disc.visible = false; this.L = null; }
  buildThings() {
    const L = this.L, P = this.P, g = this.things = new THREE.Group(); this.scene.add(g);
    const key = o => o.i + o.j * 1000;
    // cracked walls and doors
    for (const c of L.cracked) { const b = new Builder(); b.box(-.5, 0, 0, .98, .8, 1.9, P.stoneB); b.box(.5, 0, .1, .96, .85, 1.7, P.stone); b.box(0, .8, 0, 1.2, .6, 1.8, P.stone, .06); b.box(-.75, .78, .1, .5, .5, 1.5, P.cap, -.1); b.box(.78, .86, 0, .44, .5, 1.4, P.cap, .12); b.sph(.2, 1.45, .2, .28, P.stoneB, 1, .7, 1); b.sph(-.4, 1.4, -.3, .3, P.cap, 1, .6, 1); for (const [x, y, r] of [[-.3, .3, .5], [.1, .55, -.6], [.35, .2, .4], [-.1, .9, .9]]) b.add(new THREE.BoxGeometry(.06, .55, .03), '#2a1a18', x, y, .97, 1, 1, 1, 0, 0, r); const m = b.mesh(mats.prop); m.position.set(c.x, 0, c.z); g.add(m); this.dyn.set(key(c), { ...c, t: 'X', on: true, m }); }
    const dc = ['#ffc642', '#28c8d8', '#ff5a7a', '#a06bff'];
    for (const c of L.doors) { const b = new Builder(), q = new Builder(); b.box(0, 0, 0, 2, 1.9, .9, P.a); b.box(0, 1.75, 0, 2.05, .25, 1, P.gold); b.box(0, 0, 0, 2.05, .2, 1, P.gold); q.cyl(0, 1.0, .44, .5, .12, dc[c.k], 1, 20, Math.PI / 2); q.cyl(0, 1.0, -.56, .5, .12, dc[c.k], 1, 20, Math.PI / 2); q.box(0, 2.0, 0, 1.2, .05, .5, dc[c.k]); const m = new THREE.Group(); m.add(b.mesh(mats.prop), q.mesh(mats.glow, false)); const side = (this.L.isWall(c.i, c.j - 1) || this.L.isWall(c.i, c.j + 1)) && !(this.L.isWall(c.i - 1, c.j) || this.L.isWall(c.i + 1, c.j)); if (side) m.rotation.y = Math.PI / 2; m.position.set(c.x, 0, c.z); g.add(m); this.dyn.set(key(c), { ...c, t: 'D', on: true, m }); }
    // altars
    const mkAltar = (a, great) => {
      const o = { ...a, great, lit: false, fill: 0 }, b = new Builder(), gb = new Builder(), R = a.need, G = o.g = new THREE.Group(); G.position.set(a.x, 0, a.z);
      b.lathe('alt' + R + great, [[0, .05], [R * .55, .05], [R * .8, .12], [R * .95, .3], [R + .28, .3], [R + .42, .12], [R + .5, 0]], 0, 0, 0, 1, P.cap, 0, undefined, 36); gb.tor(0, .31, 0, R + .12, .06, '#ffc642', Math.PI / 2, 0, 0, 1, 40); const n = great ? 12 : 8; for (let i = 0; i < n; i++) { const q = i / n * TAU; gb.taper(Math.cos(q) * (R + .85), .0, Math.sin(q) * (R + .85), .22, .16, .5, .2, great ? '#ffc642' : dc[a.k ?? 0], -q + Math.PI / 2); }
      G.add(b.mesh(mats.prop, false), gb.mesh(mats.gold, false));
      const c = new THREE.Color(great ? '#ffd24a' : dc[a.k ?? 0]); o.c = c;
      o.gm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: c.clone() }, t: { value: 0 }, o: { value: 1 } }, vertexShader: 'varying vec3 n,v; varying float y; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; v=-p.xyz; y=position.y; gl_Position=projectionMatrix*p; }', fragmentShader: 'varying vec3 n,v; varying float y; uniform vec3 c; uniform float t,o; void main(){ float f=1.-abs(dot(normalize(n),normalize(v))); float l=step(.72,fract(y*3.-t*.5))*.16; gl_FragColor=vec4(c*(pow(f,2.)*1.25+.09+l)*o,1.); }' });
      o.ghost = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), o.gm); o.ghost.scale.setScalar(R); o.ghost.position.y = R + .05; G.add(o.ghost);
      o.am = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { f: { value: 0 }, c: { value: c.clone() }, o: { value: 1 } }, vertexShader: 'varying vec2 p; void main(){ p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 p; uniform float f,o; uniform vec3 c; void main(){ float a=atan(p.x,p.y)/6.28318+.5; gl_FragColor=vec4(a<f?c*1.5:vec3(.06,.04,.1),(a<f?.95:.5)*o);\n#include <colorspace_fragment>\n}' });
      o.gauge = new THREE.Mesh(new THREE.RingGeometry(R + .3, R + .62, 56).rotateX(-Math.PI / 2), o.am); o.gauge.position.y = .95; o.gauge.renderOrder = 3; G.add(o.gauge);
      o.beam = new THREE.Mesh(beamGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color('#ffc24a') }, o: { value: 0 } }, vertexShader: 'varying float y; varying vec3 n,v; void main(){ y=position.y; vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; v=-p.xyz; gl_Position=projectionMatrix*p; }', fragmentShader: 'varying float y; varying vec3 n,v; uniform vec3 c; uniform float o; void main(){ float f=abs(dot(normalize(n),normalize(v))); gl_FragColor=vec4(c*o*(1.-y)*f*f*.8,1.); }' })); o.beam.scale.set(R * .8, 13, R * .8); o.beam.visible = false; G.add(o.beam); g.add(G); return o;
    };
    this.altars = L.altars.map(a => mkAltar(a, false)); this.great = mkAltar(L.great, true); this.great.on = false; this.great.ghost.visible = this.great.gauge.visible = false;
    // pots, chests, idols
    this.pots = L.pots.map((o, k) => { const b = new Builder(), c = [P.c, P.a, P.b][k % 3]; b.lathe('pot', [[0, 0], [.3, 0], [.5, .35], [.52, .6], [.36, .92], [.27, 1.02], [.38, 1.14], [.3, 1.14], [.2, 1.0]], 0, 0, 0, 1, c, 0, P.gold, 14); for (const y of [.42, .66]) b.tor(0, y, 0, .52, .035, P.paper, Math.PI / 2, 0, 0, 1, 16); const m = b.mesh(mats.gloss); m.position.set(o.x, 0, o.z); m.scale.setScalar(.95); g.add(m); const p = { x: o.x, z: o.z, r: .5, on: true, m, pot: 1, c }; this.solids.push(p); return p; });
    this.chests = L.chests.map(o => { const b = new Builder(), q = new Builder(); b.box(0, 0, 0, 1.35, .62, .95, '#1c4fb0'); b.cyl(-.675, .62, 0, .475, 1.35, '#2360cc', 1, 14, 0, 0, -Math.PI / 2); for (const k of [-.5, 0, .5]) { q.box(k, 0, 0, .13, .64, 1.0, '#ffc642'); q.tor(k, .62, 0, .475, .05, '#ffc642', 0, Math.PI / 2, 0, .5, 14); } q.box(0, .5, .48, .3, .3, .1, '#ffe08a'); const m = new THREE.Group(); m.add(b.mesh(mats.gloss), q.mesh(mats.gold)); m.position.set(o.x, 0, o.z); g.add(m); const p = { x: o.x, z: o.z, r: .75, on: true, m, chest: 1 }; this.solids.push(p); return p; });
    this.idolsL = L.idols.map(o => { const q = new Builder(); q.lathe('idb', [[0, 0], [.34, 0], [.36, .2], [.28, .55], [.18, .85], [0, .9]], 0, 0, 0, 1, '#ffc642'); q.sph(0, 1.02, .04, .24, '#ffd05a'); for (const k of [-1, 1]) q.add(new THREE.ConeGeometry(.09, .3, 5).translate(0, .15, 0), '#ffc642', k * .14, 1.16, 0); q.sph(0, .72, .2, .08, '#28c8d8'); const m = q.mesh(mats.gold); m.position.set(o.x, -.5, o.z); m.rotation.y = .3; g.add(m); return { x: o.x, z: o.z, m, got: false, t: 0 }; });
    this.goldL = L.gold.map(o => ({ x: o.x, z: o.z, got: false }));
    // vents
    const fire = L.world > 2; this.vents = L.vents.map((o, k) => { const b = new Builder(); b.box(0, -.02, 0, 1.94, .08, 1.94, P.stoneB); b.box(0, .0, 0, 1.7, .08, 1.7, '#2a1f28'); for (let i = 0; i < 4; i++) { b.box(-.6 + i * .4, .02, 0, .1, .1, 1.7, fire ? '#6a3a2a' : P.stone); } const m = b.mesh(mats.prop, false); m.position.set(o.x, 0, o.z); g.add(m); let sp = null; if (!fire) { const q = new Builder(); for (let a = 0; a < 4; a++) for (let c = 0; c < 4; c++) q.add(new THREE.ConeGeometry(.12, 1.05, 5).translate(0, .52, 0), '#e8e2ee', -.6 + a * .4, 0, -.6 + c * .4, 1, 1, 1, 0, 0, 0, '#ffffff'); sp = q.mesh(mats.gloss); sp.position.set(o.x, -1.1, o.z); g.add(sp); } return { x: o.x, z: o.z, sp, t: ((o.i + o.j) % 2 ? 1.6 : 0) + (o.i > L.cols / 2 ? .8 : 0), up: 0 }; }); this.fire = fire;
    this.torch = this.T.glows.map(o => { const s = this.fx.sprite('#ff9a3a', 2.6, .85); s.position.set(o.x, o.y + .25, o.z); g.add(s); return { ...o, s }; });
  }
  start() { this.mode = 'play'; this.play = true; }

  // ------------------------------------------------------------------ geometry helpers
  tile(x, z) { return [Math.floor((x + this.L.w / 2) / 2), Math.floor((z + this.L.h / 2) / 2)]; }
  solid(i, j, water) { const L = this.L; if (L.isWall(i, j)) return true; if (water && L.isWater(i, j)) return true; const d = this.dyn.get(i + j * 1000); return !!(d && d.on); }
  sees(x1, z1, x2, z2) { const d = hyp(x2 - x1, z2 - z1), n = Math.ceil(d / .7); for (let k = 1; k < n; k++) { const t = k / n, [i, j] = this.tile(lerp(x1, x2, t), lerp(z1, z2, t)); if (this.solid(i, j)) return false; } return true; }
  // pushes a circle out of tiles and pillars; returns the last thing touched
  collide(o, r, water, cb, skipLow) {
    const L = this.L; let hit = null;
    for (let it = 0; it < 2; it++) {
      const [ci, cj] = this.tile(o.x, o.z), n = Math.ceil(r / 2) + 1;
      for (let j = cj - n; j <= cj + n; j++) for (let i = ci - n; i <= ci + n; i++) if (this.solid(i, j, water)) {
        const x = i * 2 - L.w / 2, z = j * 2 - L.h / 2, px = clamp(o.x, x, x + 2), pz = clamp(o.z, z, z + 2); let dx = o.x - px, dz = o.z - pz, d2 = dx * dx + dz * dz; if (d2 >= r * r) continue;
        let nx, nz, p; if (d2 > 1e-6) { const d = Math.sqrt(d2); nx = dx / d; nz = dz / d; p = r - d; } else { const l = o.x - x, q = x + 2 - o.x, t = o.z - z, b = z + 2 - o.z, m = Math.min(l, q, t, b); nx = m === l ? -1 : m === q ? 1 : 0; nz = nx ? 0 : m === t ? -1 : 1; p = m + r; }
        // ignore inner edges between two solid tiles
        if (nx && Math.abs(nx) > .99 && this.solid(i + Math.sign(nx), j, water) || nz && Math.abs(nz) > .99 && this.solid(i, j + Math.sign(nz), water)) continue;
        o.x += nx * p; o.z += nz * p; hit = { nx, nz, d: this.dyn.get(i + j * 1000), wall: 1 }; cb && cb(hit);
      }
      for (const s of this.solids) { if (s.on === false || (skipLow && (s.pot || s.chest))) continue; const dx = o.x - s.x, dz = o.z - s.z, m = r + s.r, d2 = dx * dx + dz * dz; if (d2 < m * m) { const d = Math.sqrt(d2) || 1, nx = dx / d, nz = dz / d; o.x += nx * (m - d); o.z += nz * (m - d); hit = { nx, nz, s }; cb && cb(hit); } }
    } return hit;
  }

  // ------------------------------------------------------------------ actions
  addCoins(v) { const q = v * this.greed; this.cf = (this.cf || 0) + q; const n = Math.floor(this.cf); this.cf -= n; this.coins += n; this.snd('coin'); this.ev.coins(this.coins); }
  shake(v) { this.sk = Math.min(1.2, this.sk + v); } stop(t) { this.stopT = Math.max(this.stopT, t); } later(t, f) { this.timers.push({ t, f }); }
  freeBall() { return this.balls.find(b => b.state === 'off') || this.balls.filter(b => b.state === 'free').sort((a, b) => b.t - a.t)[0]; }
  kick() {
    const b = this.held, H = this.hero; if (!b || b.r < .4) { return; } this.held = null; b.state = 'free'; b.t = 0; b.hits = 0; let a = H.a, best = .34; const aim = (x, z, w = 1) => { const dx = x - H.x, dz = z - H.z, d = hyp(dx, dz); if (d > 17 || d < 1) return; const q = Math.abs(angDiff(H.a, Math.atan2(dx, dz))) * w; if (q < best && this.sees(H.x, H.z, x - dx / d * 1.6, z - dz / d * 1.6)) { best = q; a = Math.atan2(dx, dz); } };
    for (const f of this.foes) if (!f.dead && f.st !== 'sleep') aim(f.x, f.z); if (this.boss && this.bossOn) for (const p of this.boss.parts()) aim(p.x, p.z, .8); for (const d of this.dyn.values()) if (d.on && d.t === 'X') aim(d.x, d.z, 1.4); for (const o of this.altars) if (!o.lit && b.r >= o.need) aim(o.x, o.z, 1.2); for (const p of [...this.pots, ...this.chests]) if (p.on) aim(p.x, p.z, 1.6);
    const v = this.kickV; b.vx = Math.sin(a) * v; b.vz = Math.cos(a) * v; b.squash = 1; if (this.power.sun > 0) b.sun = 3; H.noBall = -.25; this.combo = 0; this.kicks = (this.kicks || 0) + 1; this.snd('kick', b.x, b.z); this.shake(.18 + b.r * .1); this.fx.burst(b.x - Math.sin(a) * b.r, .4, b.z - Math.cos(a) * b.r, 10, { c: this.P.sand, sp: 2.4, vx: -Math.sin(a) * 4, vz: -Math.cos(a) * 4 }); this.fx.ring(H.x, H.z, 2, '#fff0c0', .3);
  }
  dash() {
    const H = this.hero; if (H.dashCd > 0 || !this.play || !this.alive) return; H.dash = .26; H.dashCd = 1.7; if (this.held) { const b = this.held; b.state = 'free'; b.t = 0; b.vx = H.vx * .4; b.vz = H.vz * .4; this.held = null; } const I = this.input, m = hyp(I.x, I.z); if (m > .2) H.a = Math.atan2(I.x, I.z); H.inv = Math.max(H.inv, .34); H.noBall = -.3; this.snd('dash', H.x, H.z); this.fx.burst(H.x, .4, H.z, 9, { c: this.P.sand, sp: 2 }); this.dashes = (this.dashes || 0) + 1;
  }
  hurt(x, z) {
    const H = this.hero; if (H.inv > 0 || H.dash > 0 || !this.play || !this.alive) return; H.hp--; H.inv = 1.4; const dx = H.x - x, dz = H.z - z, d = hyp(dx, dz) || 1; H.kx = dx / d * 13; H.kz = dz / d * 13; if (this.held) { this.held.state = 'free'; this.held.t = 0; this.held.vx = -dx / d * 3; this.held.vz = -dz / d * 3; this.held = null; } H.noBall = -.5; this.shake(.6); this.stop(.07); this.snd('hurt'); this.fx.burst(H.x, .7, H.z, 12, { c: '#ff6a5a', size: .5, sp: 4 }); this.ev.hurt(); if (H.hp <= 0) { this.alive = false; this.down = 0; this.deaths++; this.snd('down'); }
  }
  respawn() { const H = this.hero; H.x = this.check.x; H.z = this.check.z; H.vx = H.vz = H.kx = H.kz = 0; H.hp = this.maxHp; H.inv = 2.5; H.noBall = 0; this.alive = true; this.shots.forEach(s => s.l = 0); if (this.boss && this.boss.alive) this.boss.hp = Math.min(this.boss.max, this.boss.hp + 2); this.fx.ring(H.x, H.z, 4, '#ffe08a', .7); this.snd('power'); for (const f of this.foes) if (!f.dead && f.t !== 'k' && hyp(f.x - H.x, f.z - H.z) < 6) { f.x = f.hx; f.z = f.hz; } }
  shoot(x, z, a, v, k) { if (this.shots.length < 88) this.shots.push({ x, z, y: 1.1, vx: Math.sin(a) * v, vz: Math.cos(a) * v, l: 3, k }); }
  explode(x, z, r, src) {
    this.fx.ring(x, z, r * 1.3, '#ffcf6a', .45, .3); this.fx.burst(x, .8, z, 18, { c: '#ff9a3a', sp: 5, size: 1.1, vy: 2, a: .9 }); this.fx.burst(x, .8, z, 12, { c: '#4a3a3a', sp: 3, size: 1.4, life: 1.1 }); this.shake(.6); this.snd('explode', x, z); this.sand.dig(x, z, r * .8, .3); if (hyp(this.hero.x - x, this.hero.z - z) < r + .3) this.hurt(x, z);
    for (const f of this.foes) if (f !== src && !f.dead && f.st !== 'sleep') { const dx = f.x - x, dz = f.z - z, d = hyp(dx, dz); if (d < r + f.r) f.hit(2, dx / (d || 1), dz / (d || 1)); } for (const p of this.solids) if (p.on && hyp(p.x - x, p.z - z) < r + p.r) this.smash(p); for (const d of this.dyn.values()) if (d.on && d.t === 'X' && hyp(d.x - x, d.z - z) < r + 1) this.breakWall(d, 0, 0);
    if (this.boss && this.bossOn) for (const p of this.boss.parts()) if (hyp(p.x - x, p.z - z) < r + p.r) { this.boss.hit(1, 0, 0, { r: 2 }, p); break; }
  }
  smash(p) {
    if (!p.on) return; p.on = false; p.m.visible = false; this.fx.debris(p.x, .4, p.z, p.pot ? 9 : 14, p.pot ? [p.c, this.P.gold] : ['#1c4fb0', '#ffc642'], { sp: 5 }); this.fx.burst(p.x, .5, p.z, 6, { c: this.P.sand });
    if (p.pot) { this.snd('pot', p.x, p.z); this.fx.coin(p.x, .5, p.z, 4 + (Math.random() * 4 | 0)); if (this.hero.hp < this.maxHp && Math.random() < .4) this.heal(p.x, p.z); }
    else { this.snd('chest', p.x, p.z); this.fx.coin(p.x, .8, p.z, 26); const k = pick(['sun', 'speed', 'grow']); this.power[k] = 14; if (k === 'sun' && this.held) this.held.setVol(volOf(this.cap)); this.snd('power'); this.ev.power(k); this.fx.ring(p.x, p.z, 5, '#ffe08a', .7); }
  }
  heal(x, z) { this.hero.hp = Math.min(this.maxHp, this.hero.hp + 1); this.fx.label('+♥', x, 1.6, z, 'lg heart'); this.snd('heal'); }
  breakWall(d, nx, nz) { if (!d.on) return; d.on = false; d.m.visible = false; const P = this.P; this.fx.debris(d.x, .8, d.z, 16, [P.stone, P.stoneB, P.cap], { sp: 6, up: 8, size: .55, vx: nx * 5, vz: nz * 5 }); this.fx.burst(d.x, .8, d.z, 12, { c: P.cap, size: 1.2, sp: 2.5 }); this.snd('wall', d.x, d.z); this.shake(.5); this.walls = (this.walls || 0) + 1; for (const e of this.dyn.values()) if (e.on && e.t === 'X' && Math.abs(e.i - d.i) + Math.abs(e.j - d.j) === 1) this.later(.07, () => this.breakWall(e, nx, nz)); }
  lightAltar(a, b) {
    if (this.held === b) { this.held = null; this.hero.noBall = -.4; } a.lit = true; a.ball = b; b.state = 'altar'; b.sun = 1e9; b.bx = b.x; b.bz = b.z; b.t = 0; a.gauge.visible = false; a.ghost.visible = false; a.beam.visible = true; this.fx.ring(a.x, a.z, 9, '#ffe08a', .8); this.fx.ring(a.x, a.z, 5, '#ffffff', .5); this.fx.burst(a.x, 1, a.z, 24, { c: '#ffd36b', sp: 5, vy: 4, size: .7, a: .9 }); this.shake(.5); this.stop(.1);
    if (a.great) { this.win(); return; }
    this.lit++; this.check = { x: a.x, z: a.z + a.need + 1.6 }; { const o = { ...this.check }; this.collide(o, .6, 1); this.check = o; } this.snd('altar', a.x, a.z); this.fx.coin(a.x, 2, a.z, 15); this.dawnT = this.lit / (this.altars.length + 1) * .62; this.ev.altar(this.lit, this.altars.length); if (this.hero.hp < this.maxHp) this.heal(a.x, a.z);
    let any = false; for (const d of this.dyn.values()) if (d.t === 'D' && d.k === a.k && d.on) { d.open = .001; any = true; } if (any) this.later(.5, () => this.snd('door'));
    if (this.lit === this.altars.length) this.later(1.1, () => this.openGreat());
  }
  openGreat() { const g = this.great; if (g.on) return; g.on = true; g.ghost.visible = g.gauge.visible = true; this.fx.ring(g.x, g.z, 14, '#ffd24a', 1.1); this.fx.burst(g.x, .6, g.z, 20, { c: '#ffd36b', sp: 4, vy: 5, a: .9 }); this.snd('great'); this.shake(.3); this.ev.great(); }
  bossWake() { this.bossOn = true; this.snd('roar'); this.ev.boss(this.boss); }
  bossDown() { this.bossOn = false; this.dawnT = .6; this.ev.bossDown(); this.openGreat(); this.kills++; }
  win() {
    this.play = false; this.mode = 'win'; const g = this.great; this.cine = { t: 0, x: g.x, z: g.z, p: this.cam.position.clone(), l: this.look.clone() }; this.T.uni.uWave.value.set(g.x, g.z, 0); this.waveOn = true; this.shots.forEach(s => s.l = 0); for (const f of this.foes) if (!f.dead && f.st !== 'sleep') f.die(rand(-1, 1), rand(-1, 1)); this.foes.forEach(f => { if (f.st === 'sleep') { f.gone = true; this.scene.remove(f.g); } }); this.snd('win'); this.ev.winStart();
  }

  // ------------------------------------------------------------------ frame
  update(raw) {
    if (!this.L) return; raw = Math.min(raw, .1); if (this.stopT > 0) { this.stopT -= raw; raw *= .06; } if (this.slow > 0) { this.slow -= raw; raw *= .35; }
    if (this.mode !== 'paused') { const n = Math.max(1, Math.ceil(raw / .012)), dt = raw / n; for (let k = 0; k < n; k++) this.step(dt); }
    this.after(raw);
  }
  step(dt) {
    this.time += dt; if (this.mode === 'play') this.t += dt; for (let i = this.timers.length - 1; i >= 0; i--) { const q = this.timers[i]; if ((q.t -= dt) <= 0) { this.timers.splice(i, 1); q.f(); } }
    this.stepHero(dt); this.stepBalls(dt); for (let i = this.foes.length - 1; i >= 0; i--) { const f = this.foes[i]; f.update(dt); if (f.gone) this.foes.splice(i, 1); } if (this.boss && !this.boss.gone) this.boss.update(dt); this.stepThings(dt); this.stepShots(dt);
  }
  stepHero(dt) {
    const H = this.hero, I = this.input, b = this.held; H.inv -= dt; H.dashCd -= dt; for (const k in this.power) if (this.power[k] > 0) this.power[k] -= dt;
    if (!this.alive) { this.down += dt; if (this.down > 1.7) this.respawn(); H.vx = damp(H.vx, 0, 5, dt); H.vz = damp(H.vz, 0, 5, dt); return; }
    let ix = this.play ? I.x : 0, iz = this.play ? I.z : 0; const m = Math.min(1, hyp(ix, iz)), slow = b ? 1 - clamp((b.r - .8) * .13, 0, .16) : 1, top = this.spd * slow * (this.power.speed > 0 ? 1.45 : 1);
    if (H.dash > 0) { H.dash -= dt; H.vx = Math.sin(H.a) * 23; H.vz = Math.cos(H.a) * 23; if (H.dash <= 0) { H.vx *= .35; H.vz *= .35; } if (Math.random() < .5) this.fx.puff(H.x, .5, H.z, { c: '#fff0c8', size: .5, sp: .5, vy: .3 }); }
    else { if (m > .12) { const want = Math.atan2(ix, iz), turn = b ? lerp(9, 5.2, clamp((b.r - .4) / 1.6, 0, 1)) : 12; H.a += clamp(angDiff(H.a, want), -turn * dt, turn * dt); const f = .45 + .55 * Math.max(0, Math.cos(angDiff(H.a, want))); H.sp = damp(H.sp || 0, top * m * f, 9, dt); } else H.sp = damp(H.sp || 0, 0, 11, dt); H.vx = Math.sin(H.a) * H.sp; H.vz = Math.cos(H.a) * H.sp; }
    H.kx = damp(H.kx || 0, 0, 7, dt); H.kz = damp(H.kz || 0, 0, 7, dt); const ox = H.x, oz = H.z; H.x += (H.vx + H.kx) * dt; H.z += (H.vz + H.kz) * dt; const jump = H.dash > 0; this.collide(H, .55, jump ? 0 : 1); if (!jump && this.L.isWater(...this.tile(H.x, H.z))) { H.x = ox; H.z = oz; this.escapeWater(H); }
    if (b) { // the ball rides in front
      const dx = Math.sin(H.a), dz = Math.cos(H.a), reach = .82 + b.r, px = b.x, pz = b.z; let tx = H.x + dx * reach, tz = H.z + dz * reach; const o = { x: tx, z: tz }; const cr = Math.min(b.r, 1.7); this.collide(o, cr, 1, h => { if (h.s && (h.s.pot || (h.s.chest && b.r > 1)) && hyp(H.vx, H.vz) > 2.5) this.smash(h.s); });
      const ex = o.x - tx, ez = o.z - tz, e = hyp(ex, ez); if (e > .001) { H.x += ex; H.z += ez; this.collide(H, .55, 1); const rx = H.x + dx * reach - o.x, rz = H.z + dz * reach - o.z, q = hyp(rx, rz); if (q > .12) { b.setVol(b.vol * Math.exp(-1.6 * dt * Math.min(3, q * 6))); if (Math.random() < .2) this.fx.puff(o.x, .5, o.z, { c: this.P.sand, size: .5 }); } }
      b.x = H.x + dx * reach; b.z = H.z + dz * reach; const mx = b.x - px, mz = b.z - pz; if (hyp(mx, mz) < 3) b.roll(mx, mz); b.vx = H.vx; b.vz = H.vz;
      const mv = hyp(H.vx, H.vz); if (mv > .6 || hyp(mx, mz) > .02) { const v = this.sand.dig(b.x, b.z, b.r * .92 + .42, .16); this.gain(b, v, dt); } if (this.power.sun > 0) { b.sun = .2; if (b.r < this.cap) b.setVol(Math.min(volOf(this.cap), b.vol + dt * 9)); }
    }
    const under = this.sand.dig(H.x, H.z, .78, .1); if (hyp(H.vx, H.vz) > 1 && under > .001 && Math.random() < dt * 22) this.fx.puff(H.x - Math.sin(H.a) * .6, .2, H.z - Math.cos(H.a) * .6, { c: this.P.sand, size: .55, a: .45 });
    if (!b && this.play) { H.noBall += dt; if (H.noBall > .22 && H.dash <= 0 && (under > .0015 || this.sand.heightAt(H.x + Math.sin(H.a) * 1.1, H.z + Math.cos(H.a) * 1.1) > .1) && H.sp > 1.5) { const n = this.freeBall(); if (n) { n.reset(); n.state = 'held'; n.x = H.x + Math.sin(H.a); n.z = H.z + Math.cos(H.a); this.held = n; H.noBall = 0; } } }
    H.moved += hyp(H.x - ox, H.z - oz); if (I.kick) { I.kick = false; if (this.play) this.kick(); } if (I.dash) { I.dash = false; this.dash(); }
  }
  escapeWater(H) { let best = null, bd = 1e9; const [ci, cj] = this.tile(H.x, H.z); if (!this.L.isWater(ci, cj)) return; for (let a = -4; a <= 4; a++) for (let c = -4; c <= 4; c++) if (!this.solid(ci + a, cj + c, 1)) { const x = (ci + a + .5) * 2 - this.L.w / 2, z = (cj + c + .5) * 2 - this.L.h / 2, d = hyp(x - H.x, z - H.z); if (d < bd) { bd = d; best = { x, z }; } } if (best) { H.x = best.x; H.z = best.z; this.fx.burst(H.x, .3, H.z, 14, { c: '#bff8ff', vy: 4, sp: 2 }); this.snd('splash', H.x, H.z); } }
  gain(b, v, dt) {
    if (v <= 0) return; const cap = volOf(this.cap); this.dug = (this.dug || 0) + v; const was = b.r; if (b.vol < cap) b.setVol(Math.min(cap, b.vol + v * this.grip * (this.power.grow > 0 ? 2.2 : 1)));
    this.sandGold += v * .085; if (this.sandGold > 1) { this.sandGold -= 1; this.fx.coin(b.x, .5, b.z, 1); if (b.gold < 30) b.gold++; } if (Math.random() < v * 5) { const a = this.hero.a + (Math.random() < .5 ? 1.2 : -1.2), R = b.r; this.fx.puff(b.x + Math.sin(a) * R, .25, b.z + Math.cos(a) * R, { c: this.P.sand, size: .5 + R * .3, vx: Math.sin(a) * 2, vz: Math.cos(a) * 2, vy: 1.4, a: .5 }); }
    this.rub = Math.min(1, (this.rub || 0) + v * 3); if (was < this.cap - .001 && b.r >= this.cap - .001) { this.fx.ring(b.x, b.z, 3, '#ffd36b', .4); this.snd('max'); }
  }
  stepBalls(dt) {
    const H = this.hero;
    for (const b of this.balls) {
      if (b.state === 'off' || b.state === 'held') { if (b.state === 'held' && b.sun > 0) b.sun -= dt; continue; } b.t += dt;
      if (b.state === 'altar') { const a = this.altars.find(q => q.ball === b) || this.great; const k = smooth(0, .5, b.t); if (!(a.great && this.cine)) { b.x = lerp(b.bx, a.x, k); b.z = lerp(b.bz, a.z, k); b.y = b.r + .06 + Math.sin(b.t * 1.6) * .06; } b.g.rotation.y += dt * .5; continue; }
      if (b.sun > 0) b.sun -= dt; const sp = hyp(b.vx, b.vz), ox = b.x, oz = b.z; let k = Math.exp(-.5 * dt); const drop = 3.2 * dt; if (sp > 0) { const f = Math.max(0, sp * k - drop) / sp; b.vx *= f; b.vz *= f; }
      b.x += b.vx * dt; b.z += b.vz * dt; let bounced = false; const o = { x: b.x, z: b.z };
      this.collide(o, Math.min(b.r, 1.7), 0, h => {
        const vn = b.vx * h.nx + b.vz * h.nz; if (h.s && (h.s.pot || h.s.chest) && sp > 3) { this.smash(h.s); return; } if (h.d && h.d.t === 'X' && sp > 5 && b.r > .45) { this.breakWall(h.d, -h.nx, -h.nz); b.vx *= .8; b.vz *= .8; return; }
        if (vn < 0) { b.vx -= 1.62 * vn * h.nx; b.vz -= 1.62 * vn * h.nz; if (-vn > 3) { bounced = true; b.squash = 1; this.fx.burst(b.x - h.nx * b.r, .6, b.z - h.nz * b.r, 7, { c: this.P.sand, sp: 2.4 }); this.snd('bounce', b.x, b.z, clamp(-vn / 18, .2, 1)); this.shake(-vn * .012); b.setVol(b.vol * .96); } }
      }); b.x = o.x; b.z = o.z; b.roll(b.x - ox, b.z - oz); if (sp > 1) this.gain(b, this.sand.dig(b.x, b.z, b.r * .92 + .4, .2), dt);
      const [ti, tj] = this.tile(b.x, b.z); if (this.L.isWater(ti, tj)) { b.sink = (b.sink || 0) + dt; b.y = b.r - b.sink * 5; b.vx *= .96; b.vz *= .96; if (b.sink > .1 && !b.sp) { b.sp = 1; this.fx.burst(b.x, .3, b.z, 20, { c: '#bff8ff', vy: 5, sp: 3 }); this.fx.ring(b.x, b.z, 3, '#8ff0ff', .5); this.snd('splash', b.x, b.z); } if (b.y < -b.r) { b.reset(); b.sink = 0; b.sp = 0; } continue; } else { b.sink = 0; b.sp = 0; b.y = null; }
      if (sp > 4) this.ballHits(b, sp);
      // roll back into the scarab's arms
      if (b.t > .4 && sp < 11 && this.alive && H.dash <= 0) { const dx = b.x - H.x, dz = b.z - H.z, d = hyp(dx, dz); if (d < b.r + 1.05 && (!this.held || this.held.r < b.r * .8)) { if (this.held) this.crumble(this.held); H.a = Math.abs(angDiff(H.a, Math.atan2(dx, dz))) < 1.6 ? Math.atan2(dx, dz) : H.a; b.state = 'held'; this.held = b; this.snd('grab'); continue; } }
      if (sp < .4 && b.t > 5 || b.t > 11) this.crumble(b);
    }
    // altars
    for (const a of [...this.altars, this.great]) { if (a.lit || (a.great && !a.on)) continue; for (const b of this.balls) { if (b.state !== 'held' && b.state !== 'free') continue; const d = hyp(b.x - a.x, b.z - a.z); if (d < Math.max(1.15, b.r * .7)) { if (b.r >= a.need * .985) { this.lightAltar(a, b); break; } else if (b.state === 'held' && !(a.deny > 0)) { a.deny = 1.6; this.snd('deny'); this.ev.small(); } } } if (a.deny > 0) a.deny -= dt; }
  }
  crumble(b) { this.fx.burst(b.x, b.r, b.z, 12, { c: this.P.sand, sp: 1.8, size: .9 }); this.fx.debris(b.x, b.r, b.z, 6, [this.P.sand, this.P.shade], { sp: 2.5, up: 3 }); this.snd('crumble', b.x, b.z); if (b === this.held) this.held = null; b.reset(); }
  ballHits(b, sp) {
    const dmg = (b.r < .85 ? 1 : b.r < 1.35 ? 2 : 3) + (b.sun > 0 ? 2 : 0), vx = b.vx / sp, vz = b.vz / sp;
    for (const f of this.foes) { if (f.dead || f.st === 'sleep' || f.lastB === b && f.lastT > this.time - .3) continue; const dx = f.x - b.x, dz = f.z - b.z; if (hyp(dx, dz) < b.r + f.r + .15) { f.lastB = b; f.lastT = this.time; const res = f.hit(dmg, vx, vz, b); if (res === 'block') { b.vx = -b.vx * .6; b.vz = -b.vz * .6; b.squash = 1; } else if (res) { this.stop(f.dead ? .035 : .05); this.shake(.16); if (f.dead) { this.combo++; b.vx *= .96; b.vz *= .96; if (this.combo > 1) { this.fx.label(this.combo >= 5 ? 'STRIKE x' + this.combo : 'x' + this.combo, f.x, 2.6, f.z, this.combo >= 5 ? 'lg hot' : 'lg'); this.fx.coin(f.x, 1, f.z, this.combo); this.snd('combo' + Math.min(6, this.combo)); if (this.combo === 5) this.ev.strike(); } } else { b.vx *= .5; b.vz *= .5; } } } }
    if (this.boss && this.bossOn && !(b.bt > this.time)) for (const p of this.boss.parts()) { const dx = b.x - p.x, dz = b.z - p.z, d = hyp(dx, dz) || 1; if (d < b.r + p.r) { b.bt = this.time + .5; const res = this.boss.hit(dmg, vx, vz, b, p); const s = sp * .55; b.vx = dx / d * s; b.vz = dz / d * s; b.squash = 1; if (res === true) { b.setVol(b.vol * .55); if (b.r < .75) this.crumble(b); } break; } }
  }
  stepShots(dt) {
    const H = this.hero; for (let i = this.shots.length - 1; i >= 0; i--) { const s = this.shots[i]; s.l -= dt; s.x += s.vx * dt; s.z += s.vz * dt; const [a, c] = this.tile(s.x, s.z); let end = s.l <= 0 || this.solid(a, c); if (!end) for (const b of this.balls) if ((b.state === 'held' || b.state === 'free') && b.r > .4 && hyp(b.x - s.x, b.z - s.z) < b.r + .25) { end = true; if (b.sun <= 0) b.setVol(b.vol * .95); break; } if (!end && this.alive && hyp(H.x - s.x, H.z - s.z) < .72 && H.dash <= 0) { end = true; this.hurt(s.x - s.vx, s.z - s.vz); } if (end) { this.fx.burst(s.x, s.y, s.z, 4, { c: s.k === 'venom' ? '#8af05a' : '#ff7ad8', size: .4, sp: 1.6 }); this.shots.splice(i, 1); } }
  }
  stepThings(dt) {
    const H = this.hero, S = this.sand;
    for (const o of this.idolsL) { if (o.got) { o.t += dt; o.m.position.y = -.5 + ease.outCubic(Math.min(1, o.t * 1.5)) * 2.4; o.m.rotation.y += dt * 7; const k = clamp(1.7 - o.t * 1.3, 0, 1); o.m.scale.setScalar(k * 1.25 + .001); if (o.t > 1.4) o.m.visible = false; continue; } if ((o.t -= dt) < 0) { o.t = rand(.9, 1.7); if (hyp(H.x - o.x, H.z - o.z) < 16) this.fx.puff(o.x + rand(-.4, .4), S.heightAt(o.x, o.z) + .3, o.z + rand(-.4, .4), { c: '#fff2a8', size: .5, vy: 1.4, sp: .1, a: 1, g: 0 }); } if (S.heightAt(o.x, o.z) < .22 && hyp(H.x - o.x, H.z - o.z) < 5.5) { o.got = true; o.t = 0; this.idols++; this.snd('idol'); this.fx.ring(o.x, o.z, 3.5, '#ffe58a', .6); this.fx.coin(o.x, 1, o.z, 10); this.fx.label(this.idols + '/' + this.idolsL.length, o.x, 3, o.z, 'lg'); this.ev.idol(this.idols); } }
    for (const o of this.goldL) if (!o.got && S.heightAt(o.x, o.z) < .25) { o.got = true; this.fx.coin(o.x, .4, o.z, 11); this.snd('treasure', o.x, o.z); this.fx.ring(o.x, o.z, 2.2, '#ffd36b', .4); }
    for (const d of this.dyn.values()) if (d.open && d.open < 1) { d.open += dt * .9; if (d.open > .55) d.on = false; d.m.position.y = -2.4 * ease.inOut(Math.min(1, d.open)); if (Math.random() < .2) this.fx.puff(d.x + rand(-1, 1), .2, d.z + rand(-.6, .6), { c: this.P.cap, size: .7 }); if (d.open >= 1) d.m.visible = false; }
    for (const v of this.vents) { v.t += dt; const c = v.t % 3.3, warn = c > 1.5 && c < 2.2, on = c > 2.2 && c < 3.1; if (v.sp) v.sp.position.y = damp(v.sp.position.y, on ? .02 : warn ? -.82 + Math.sin(v.t * 50) * .03 : -1.12, on ? 34 : 12, dt); else if (on) { if (Math.random() < dt * 60) this.fx.puff(v.x + rand(-.6, .6), .2, v.z + rand(-.6, .6), { c: pick(['#ff7a1e', '#ffc23a', '#ff4a1a']), size: .75, grow: .2, vy: 6, sp: .4, g: 0, life: .5, a: .95, b: 1.6 }); } else if (warn && Math.random() < dt * 14) this.fx.puff(v.x + rand(-.6, .6), .2, v.z + rand(-.6, .6), { c: '#ffb84a', size: .3, vy: 1.6, g: 0 }); if (on && !v.on && hyp(v.x - H.x, v.z - H.z) < 12) this.snd(this.fire ? 'fire' : 'spike', v.x, v.z, .35); v.on = on; if (on) { if (Math.abs(H.x - v.x) < 1.3 && Math.abs(H.z - v.z) < 1.3) this.hurt(v.x, v.z); for (const f of this.foes) if (!f.dead && (f.t === 's' || f.t === 'm') && f.st !== 'sleep' && Math.abs(f.x - v.x) < 1.1 && Math.abs(f.z - v.z) < 1.1) f.hit(1, 0, 0); } }
    if (this.mode === 'play' && !this.mosaic && !(this.boss && this.boss.alive) && S.cleared >= .9) { this.mosaic = true; S.startWave(H.x, H.z); this.fx.label('✦', H.x, 3, H.z, 'lg'); this.snd('mosaic'); this.fx.coin(H.x, 1, H.z, 40); this.glowT = 1; this.ev.mosaic(); this.T.uni.uWave.value.set(H.x, H.z, 0); this.waveOn = true; }
    S.updateWave(dt, (x, z, h) => this.fx.puff(x, h, z, { c: this.P.sand, size: .9, vy: 2.5, sp: 2 })); if (this.waveOn) { const w = this.T.uni.uWave.value; w.z += dt * 24; if (w.z > 130) { this.waveOn = false; w.z = -99; } }
  }
  // visuals once per frame
  after(dt) {
    const H = this.hero, L = this.L, T = this.time, c = this.cam; this.scarab.g.position.set(H.x, 0, H.z); this.scarab.g.rotation.y = H.a; const sp = hyp(H.vx, H.vz); this.scarab.update(dt, this.mode === 'paused' ? 0 : sp, !!this.held && sp > .5, H.dash > 0, this.alive ? H.inv : 0); this.scarab.in.rotation.z = damp(this.scarab.in.rotation.z, this.alive ? 0 : Math.PI, 9, dt); if (!this.alive) this.scarab.in.position.y = .9 * Math.min(1, this.down * 4);
    for (const b of this.balls) b.sync(dt, this.cap, T); this.T.uni.uTime.value = T; this.sand.uni.uTime.value = T; this.glowT = damp(this.glowT || 0, this.mode === 'win' || this.mosaic ? .55 : 0, 1.4, dt); this.T.uni.uGlow.value = this.glowT;
    const hb = this.held; for (const a of [...this.altars, this.great]) { if (!a.lit) { const vis = !a.great || a.on; if (vis) { const near = hb && hyp(H.x - a.x, H.z - a.z) < 15, f = hb ? clamp(hb.r / a.need, 0, 1) : 0; a.fill = damp(a.fill, f, 10, dt); a.am.uniforms.f.value = a.fill; const ok = hb && hb.r >= a.need * .985; a.am.uniforms.c.value.set(a.deny > 1 ? '#ff3a2a' : ok ? '#5dff8a' : '#ffc642'); a.gm.uniforms.c.value.copy(a.deny > 1 ? CA.set('#ff3a2a') : ok ? CA.set('#5dff8a') : a.c); a.gm.uniforms.t.value = T; a.gm.uniforms.o.value = damp(a.gm.uniforms.o.value, near ? 1 : .7, 4, dt); a.ghost.position.y = a.need + .05 + Math.sin(T * 2) * .06; } } else { const u = a.beam.material.uniforms.o; u.value = damp(u.value, a.great ? 0 : .55 + Math.sin(T * 3) * .06, 4, dt); } }
    // shots
    let n = 0; for (const s of this.shots) { D.position.set(s.x, s.y + Math.sin(T * 9 + s.x) * .08, s.z); D.scale.setScalar(s.k === 'venom' ? .27 : .32); D.updateMatrix(); this.shotM.setMatrixAt(n, D.matrix); this.shotM.setColorAt(n, s.k === 'venom' ? CA.set('#a8ff5a') : CA.set('#ff6ad8')); n++; } this.shotM.count = n; if (n) { this.shotM.instanceMatrix.needsUpdate = true; this.shotM.instanceColor.needsUpdate = true; }
    // arrow
    const goal = this.goal(); this.arrow.visible = false; if (goal && this.play && this.alive) { const dx = goal.x - H.x, dz = goal.z - H.z, d = hyp(dx, dz); if (d > 10) { const a = Math.atan2(dx, dz), q = 2.6 + (hb ? hb.r * 1.9 : 0) + Math.sin(T * 5) * .15; this.arrow.visible = true; this.arrow.position.set(H.x + Math.sin(a) * q, 1.7, H.z + Math.cos(a) * q); this.arrow.rotation.y = a; } }
    this.fx.update(this.mode === 'paused' ? 0 : dt, H, c, this.W, this.H); this.camera(dt); this.light(false, dt); this.lamps(); this.sand.flush(this.R); this.rub = Math.max(0, (this.rub || 0) - dt * 4);
  }
  goal() { if (this.mode !== 'play') return null; if (this.boss && !this.boss.gone) return this.bossOn ? null : this.boss; if (this.great.on) return this.great; let best = null, bd = 1e9; for (const a of this.altars) if (!a.lit) { let d = hyp(a.x - this.hero.x, a.z - this.hero.z) + a.need * 60; if (d < bd) { bd = d; best = a; } } return best; }
  camPose() { const H = this.hero, b = this.held, asp = this.cam.aspect; let dist = 25.5 + (b ? b.r * 2.6 : 1) + (this.bossOn ? 6 : 0); dist = Math.max(dist, Math.min(43, 19 / (2 * Math.tan(this.cam.fov * Math.PI / 360) * asp))); let tx = H.x + H.vx * .28, tz = H.z + H.vz * .28; if (this.bossOn) { tx = lerp(tx, this.boss.x, .28); tz = lerp(tz, this.boss.z, .28); } const L = this.L, mx = Math.max(0, L.w / 2 - 9), mz = Math.max(0, L.h / 2 - 7); tx = clamp(tx, -mx, mx); tz = clamp(tz, -mz, mz + 1); const p = .93; return { l: [tx, .6, tz], p: [tx, dist * Math.sin(p), tz + dist * Math.cos(p)] }; }
  snapCam() { const q = this.camPose(); this.cam.position.set(...q.p); this.look.set(...q.l); this.cam.lookAt(this.look); }
  camera(dt) {
    const c = this.cam;
    if (this.mode === 'ready' && this.orbit) { this.oa = (this.oa || 0) + dt * .07; const r = Math.max(24, this.L.h * .62) * (c.aspect < 1 ? 1.35 : 1), a = Math.sin(this.oa) * .55; V.set(this.great.x + Math.sin(a) * r, r * .72, this.great.z + 6 + Math.cos(a) * r); c.position.lerp(V, 1 - Math.exp(-2 * dt)); this.look.lerp(V.set(this.great.x, 0, this.great.z + 4), 1 - Math.exp(-2 * dt)); c.lookAt(this.look); return; }
    if (this.cine) {
      const q = this.cine; q.t += dt; const k = ease.inOut(clamp(q.t / 2.2, 0, 1)), g = this.great, up = smooth(.5, 3.4, q.t), por = c.aspect < 1 ? 1.35 : 1; V.set(q.x, 15 * por, q.z + 27 * por); c.position.lerpVectors(q.p, V, k); V.set(q.x, lerp(1, 4.2, up), q.z - 18); this.look.lerpVectors(q.l, V, k); c.lookAt(this.look);
      const b = g.ball; if (b) { b.x = q.x; b.z = q.z - ease.inOut(up) * (this.L.h / 2 + q.z + 66); b.y = b.r + ease.inOut(up) * 15.5; b.g.scale.multiplyScalar(1 + up * 7); b.g.visible = up < .35; } const S = this.bigSun, s2 = this.bigSun2, R = this.rays; S.position.set(q.x, b ? b.y : 20, b ? b.z - 6 : -60); s2.position.copy(S.position); R.position.copy(S.position); R.lookAt(c.position); S.scale.setScalar(12 + up * 52); s2.scale.setScalar(5 + up * 34); this.disc.visible = up > .3; this.disc.position.copy(S.position); this.disc.scale.setScalar(b ? b.r * (1 + up * 6) : 9); R.scale.setScalar(20 + up * 150); S.material.opacity = Math.min(.6, q.t); s2.material.opacity = Math.min(.45, q.t); R.material.uniforms.t.value = q.t; R.material.uniforms.o.value = up * .3; this.dawnT = .62 + .38 * smooth(.6, 2.6, q.t);
      if (q.t > .3 && Math.random() < dt * 14) this.fx.burst(q.x + rand(-9, 9), .4, q.z + rand(-7, 5), 3, { c: pick(['#ffe58a', '#ffd36b', '#ffb84a']), vy: 5, sp: 1, size: .5, a: 1, life: 1.4 }); if (q.t > 4 && !q.done) { q.done = true; this.ev.win(); } return;
    }
    const q = this.camPose(), k = 1 - Math.exp(-5 * dt); c.position.lerp(V.set(...q.p), k); this.look.lerp(V.set(...q.l), k); c.lookAt(this.look); if (this.sk > 0) { this.sk = Math.max(0, this.sk - dt * 2.4); const s = this.sk * this.sk * .8; c.position.x += rand(-s, s); c.position.y += rand(-s, s); c.rotation.z += rand(-s, s) * .02; }
  }
  light(now, dt = 0) {
    const P = this.P, a = P.dusk, b = P.day; if (this.boss && !this.boss.gone && this.mode !== 'win') this.dawnT = (1 - this.boss.hp / this.boss.max) * .3; this.dawn = now ? this.dawnT : damp(this.dawn, this.dawnT, 1.3, dt); const t = this.dawn, mix = (x, y) => CA.set(x).lerp(CB.set(y), t);
    this.scene.fog.color.copy(mix(a.fog, b.fog)); this.R.setClearColor(CA); this.sky.material.uniforms.b.value.copy(CA); this.sky.material.uniforms.a.value.copy(mix(a.sky, this.L.world === 4 ? '#e27fc4' : '#f6924a')); this.sky.position.copy(this.cam.position); this.sun.color.copy(mix(a.sun, b.sun)); this.sun.intensity = lerp(a.si, b.si, t); this.hemi.color.copy(mix(a.hemiA, b.hemiA)); this.hemi.groundColor.copy(mix(a.hemiB, b.hemiB)); this.hemi.intensity = lerp(a.hi, b.hi, t) * 1.22; if (this.scene.environment) this.scene.environmentIntensity = lerp(.45, 1, t);
    const l = this.look, w = Math.max(15, Math.min(30, 14 * Math.max(1, this.cam.aspect))) + (this.bossOn ? 4 : 0) + (this.cine || this.mode === 'ready' ? 8 : 0), cs = this.sun.shadow.camera; if (Math.abs(cs.right - w) > .6) { cs.left = -w; cs.right = w; cs.top = w; cs.bottom = -w; cs.updateProjectionMatrix(); } const st = w * 2 / 1280 * 4, x = Math.round(l.x / st) * st, z = Math.round((l.z - 2) / st) * st; this.sun.target.position.set(x, 0, z); this.sun.position.set(x - 17, lerp(19, 32, t), z + lerp(15, 9, t));
  }
  lamps() {
    const T = this.time, H = this.hero, src = []; for (const t of this.torch) { const f = .85 + Math.sin(T * 11 + t.x) * .1 + Math.sin(T * 23 + t.z) * .06; t.s.scale.setScalar(2.5 * f); src.push([t.x, t.y + .6, t.z, 26 * f, hyp(t.x - this.look.x, t.z - this.look.z)]); if (Math.random() < .12 && this.mode !== 'paused') this.fx.puff(t.x + rand(-.15, .15), t.y + .1, t.z + rand(-.15, .15), { c: pick(['#ff8a2a', '#ffc23a']), size: .42, vy: 2, sp: .15, g: .5, life: .5, a: .9, b: 1.5 }); } for (const b of this.balls) if (b.state !== 'off' && b.heat > .05) src.push([b.x, Math.max(1.6, b.r * 2 + .7), b.z, 60 * b.heat * b.r, hyp(b.x - this.look.x, b.z - this.look.z) * .5]); src.sort((a, b) => a[4] - b[4]); const dim = lerp(1, .45, this.dawn); this.pl.forEach((l, i) => { const s = src[i]; if (s) { l.position.set(s[0], s[1], s[2]); l.intensity = s[3] * dim; } else l.intensity = 0; }); const u = this.sand.uni.uSun.value; u.w = damp(u.w, this.held ? this.held.heat * .8 : 0, 6, .016); if (this.held) u.set(this.held.x, this.held.z, 1 + this.held.r * .4, u.w);
  }
  render() { this.R.render(this.scene, this.cam); }
}
const D = new THREE.Object3D(), beamGeo = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, .5, 0); beamGeo.userData.keep = true;
