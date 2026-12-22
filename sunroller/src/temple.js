// Turns a parsed level into the temple: walls, columns, statues, water, surrounding dunes, mosaic floor.
import * as THREE from 'three';
import { Builder, mats, extrude } from './kit.js';
import { fbm, rng, noise2, GLSL_NOISE, withNoise, TAU, clamp } from './util.js';
import { paintFloor, friezeCanvas } from './art.js';

const S = 2;

export function column(b, gb, x, z, P, h = 3.7, broken = false) {
  b.box(x, 0, z, 1.35, .28, 1.35, P.cap); b.cyl(x, .28, z, .56, .22, P.stoneB, .9, 14);
  const H = broken ? h * .45 : h; b.cyl(x, .5, z, .46, H - .5, P.stone, .86, 14, 0, 0, 0, P.cap);
  if (broken) { b.cyl(x, H - .06, z, .4, .2, P.stoneB, .6, 7, .25, 1); return; }
  [[.75, P.a], [1.02, P.c], [H - .7, P.b], [H - .45, P.c]].forEach(([y, c]) => b.cyl(x, y, z, .5, .16, c, 1, 14));
  b.lathe('cap', [[.4, 0], [.44, .12], [.62, .42], [.86, .62], [.86, .7], [0, .7]], x, H - .1, z, 1, P.b, 0, P.gold, 14); b.box(x, H + .55, z, 1.1, .26, 1.1, P.cap);
}
export function palmTree(b, x, z, r, P) {
  const h = 2.9 + r() * 1.1, a = r() * TAU, lean = .35 + r() * .5; let px = x, pz = z, py = 0;
  for (let i = 0; i < 6; i++) { const t = (i + 1) / 6, nx = x + Math.cos(a) * lean * t * t * 1.6, nz = z + Math.sin(a) * lean * t * t * 1.6, ny = h * t; b.cyl(px, py, pz, .25 - i * .022, ny - py + .06, i % 2 ? '#a06d3c' : '#8a5a30', .8, 7, (nz - pz) * .8, 0, -(nx - px) * .8); px = nx; pz = nz; py = ny; }
  const leaf = () => { const g = new THREE.PlaneGeometry(.62, 2.3, 2, 7), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) / 2.3 + .5, u = p.getX(i) / .31; p.setXYZ(i, u * .34 * Math.sin(Math.min(1, v * 1.15 + .08) * 2.75), .34 * Math.sin(v * 2.4) - v * v * 1.15 - Math.abs(u) * .14, v * 2.25); } g.computeVertexNormals(); const n = g.toNonIndexed(), q = n.clone(), Q = q.attributes.position; for (let i = 0; i < Q.count; i += 3) { const X = Q.getX(i), Y = Q.getY(i), Z = Q.getZ(i); Q.setXYZ(i, Q.getX(i + 1), Q.getY(i + 1), Q.getZ(i + 1)); Q.setXYZ(i + 1, X, Y, Z); } q.computeVertexNormals(); const m = new THREE.BufferGeometry(), A = n.attributes.position.array, B = Q.array, NA = n.attributes.normal.array, NB = q.attributes.normal.array; m.setAttribute('position', new THREE.BufferAttribute(Float32Array.from([...A, ...B]), 3)); m.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from([...NA, ...NB]), 3)); return m; };
  for (let i = 0; i < 9; i++) b.geom('palmleaf', leaf, i % 2 ? '#3f9a43' : '#58b84c', px, py, pz, .8 + r() * .35, undefined, undefined, 0, i / 9 * TAU + r() * .3, 0);
  for (let i = 0; i < 3; i++) b.sph(px + Math.cos(i * 2.1) * .2, py - .12, pz + Math.sin(i * 2.1) * .2, .14, '#6b3d22');
}
export function obelisk(b, g, x, z, P, h = 4.6) {
  b.box(x, 0, z, 1.5, .35, 1.5, P.cap); b.box(x, .35, z, 1.15, .25, 1.15, P.stoneB); b.taper(x, .6, z, .85, h, .85, .62, P.stone, 0, P.cap);
  g.taper(x, .6 + h, z, .56, .62, .56, .04, '#ffc94a');
  for (let i = 0; i < 4; i++) { const w = .86 * (1 - .38 * (i * .95 + .7) / h); b.box(x, .95 + i * .95, z, w, .13, w, i % 2 ? P.c : P.a); }
}
export function catStatue(b, g, x, z, P, ry = 0, s = 1, body = '#2b2740') {
  b.push(x, 0, z, ry, s); b.box(0, 0, 0, 1.4, .5, 1.7, P.cap); b.box(0, .5, 0, 1.2, .14, 1.5, P.a);
  b.lathe('catb', [[0, 0], [.52, 0], [.56, .3], [.46, .85], [.3, 1.35], [.24, 1.6], [0, 1.62]], 0, .64, -.12, 1, body); b.sph(0, .95, .22, .26, body, .9, 1.3, 1); b.cyl(-.17, .64, .42, .11, .85, body, .9, 8); b.cyl(.17, .64, .42, .11, .85, body, .9, 8); b.sph(-.17, .7, .52, .14, body, 1, .6, 1.4); b.sph(.17, .7, .52, .14, body, 1, .6, 1.4);
  b.sph(0, 2.42, .02, .36, body, 1, .92, 1); b.sph(0, 2.32, .3, .17, body, 1, .7, 1); for (const k of [-1, 1]) b.add(cone4(), body, k * .2, 2.62, -.02, .15, .46, .1, 0, 0, -k * .12); b.tor(.5, .8, -.4, .3, .09, body, 1.4, .4, 0, .6, 14); b.pop();
  g.push(x, 0, z, ry, s); g.tor(0, 2.08, -.04, .27, .075, '#ffc94a', 1.45); for (const k of [-1, 1]) { g.sph(k * .15, 2.48, .3, .065, '#ffd866', 1, 1, .6); g.tor(k * .3, 2.72, 0, .07, .02, '#ffc94a', 0, .4, 0, 1, 10); } g.sph(0, 1.95, .24, .09, '#ffd866'); g.pop();
}
let _c4; const cone4 = () => _c4 || (_c4 = new THREE.ConeGeometry(1, 1, 5).translate(0, .5, 0));
export function anubisStatue(b, g, x, z, P, ry = 0, s = 1) {
  b.push(x, 0, z, ry, s); const k = '#2b2740'; b.box(0, 0, 0, 1.8, .6, 1.6, P.cap); b.box(0, .6, 0, 1.6, .12, 1.4, P.c); b.box(-.28, .72, .05, .36, 1.3, .5, k); b.box(.28, .72, .05, .36, 1.3, .5, k);
  b.taper(0, 1.9, 0, 1.0, .5, .62, .85, P.paper); b.taper(0, 2.35, 0, .8, 1.0, .5, 1.35, k); for (const q of [-1, 1]) { b.cyl(q * .62, 2.05, .02, .15, 1.2, k, 1.1, 8); b.sph(q * .62, 3.2, 0, .22, k); }
  b.box(0, 3.3, 0, .34, .3, .34, k); b.sph(0, 3.78, 0, .33, k, .9, 1, 1); b.taper(0, 3.6, .42, .28, .24, .6, .7, k); for (const q of [-1, 1]) b.add(cone4(), k, q * .18, 3.95, -.05, .13, .75, .09, 0, 0, -q * .08); b.pop();
  g.push(x, 0, z, ry, s); g.tor(0, 3.28, 0, .42, .11, '#ffc94a', 1.5); g.cyl(.62, .72, .4, .05, 3.2, '#ffc94a', 1, 8); g.sph(.62, 3.95, .4, .15, '#ffd866'); for (const q of [-1, 1]) g.sph(q * .14, 3.86, .28, .05, '#ffd866'); g.pop();
}

function ruin(st, pr, gd, d, w, P, R) {
  const { x, z, v } = d, a = v * 40;
  if (v < .22) { st.box(x, -.1, z, 1.0, 1.05, .8, P.stone, a, P.cap); st.box(x + .35, -.1, z + .5, .6, .6, .5, P.stoneB, a + .7); }
  else if (v < .4) { st.cyl(x - .55, .42, z, .44, 1.3, P.stone, .95, 12, 0, 0, -Math.PI / 2 + .08); st.cyl(x + .2, .42, z, .47, .16, P.a, 1, 12, 0, 0, -Math.PI / 2 + .08); }
  else if (v < .55) { pr.lathe('jar', [[0, 0], [.22, 0], [.46, .4], [.44, .75], [.22, 1.0], [.3, 1.12], [0, 1.1]], x, -.05, z, 1, P.c, 0, P.gold, 12); pr.lathe('jar', [], x + .6, -.1, z + .35, .7, P.b, 0, P.paper, 12); }
  else if (w === 4) { for (let i = 0; i < 5; i++) pr.cyl(x + Math.cos(i * 1.3 + a) * .28, 0, z + Math.sin(i * 1.3 + a) * .28, .17, .8 + (i % 3) * .35, i % 2 ? '#5af0ff' : '#ff8ae0', .1, 5, Math.sin(i * 1.3 + a) * .35, 0, -Math.cos(i * 1.3 + a) * .35, '#ffffff'); }
  else if (w === 2 || w === 3) { pr.sph(x, .45, z, .42, '#f0e6cc', 1, .9, 1.05); pr.box(x, .02, z + .28, .42, .3, .34, '#e6d9b8'); for (const k of [-1, 1]) pr.sph(x + k * .16, .48, z + .36, .12, '#2a1a22', 1, 1.1, .5); for (let i = 0; i < 3; i++) pr.tor(x + .75, .1, z - .3 + i * .28, .36, .05, '#e6d9b8', 0, .2, 0, .5, 10); }
  else if (w === 1) { for (let i = 0; i < 9; i++) { const q = i * .7 + a, h = 1.1 + (i % 4) * .25; pr.cyl(x + Math.cos(q) * .22, 0, z + Math.sin(q) * .22, .035, h, '#4f9a3e', .7, 5, Math.sin(q) * .22, 0, -Math.cos(q) * .22); pr.sph(x + Math.cos(q) * (.22 + h * .22), h * .97, z + Math.sin(q) * (.22 + h * .22), .15, i % 2 ? '#7cc24a' : '#a5d65a', 1, .7, 1); } }
  else { pr.sph(x, .4, z, .5, '#5f9a4a', .75, 1.1, .75); for (const k of [-1, 1]) { pr.sph(x + k * .42, .62, z, .22, '#6fae54', .8, 1.5, .8); } for (let i = 0; i < 3; i++) pr.sph(x + (i - 1) * .3, .98 - Math.abs(i - 1) * .1, z + .1, .09, '#ff6a8a'); }
}
export function buildTemple(L, P) {
  const root = new THREE.Group(), st = new Builder(), pr = new Builder(), gd = new Builder(), gl = new Builder(), R = rng(L.index * 31 + 7), glows = [];
  st.ao = 0; const fr = { p: [], uv: [], i: [], n: [] };
  const solid = (i, j) => i < 0 || j < 0 || i >= L.cols || j >= L.rows || L.isWall(i, j), mass = (i, j) => { for (let a = -1; a < 2; a++) for (let c = -1; c < 2; c++) if (!solid(i + a, j + c)) return false; return true; };
  // greedy rectangles over wall tiles (without the inner mass)
  const used = new Set();
  const low = (i, j) => !solid(i, j - 1) && solid(i, j); // walls between the camera and the floor stay low
  for (let j = 0; j < L.rows; j++) for (let i = 0; i < L.cols; i++) {
    const lo = low(i, j), WH = lo ? .75 : 1.7;
    const ok = (a, c) => a < L.cols && c < L.rows && L.isWall(a, c) && !mass(a, c) && !used.has(a + c * 1000) && low(a, c) === lo; if (!ok(i, j)) continue;
    let w = 1; while (ok(i + w, j)) w++; let h = 1; if (w === 1) while (ok(i, j + h)) h++;
    for (let a = 0; a < w; a++) for (let c = 0; c < h; c++) used.add(i + a + (j + c) * 1000);
    const X = (i + w / 2) * S - L.w / 2, Z = (j + h / 2) * S - L.h / 2;
    st.box(X, -.1, Z, w * S, WH, h * S, P.stoneB, 0, P.stone); st.box(X, WH - .12, Z, w * S + .16, .26, h * S + .16, P.cap); if (!lo) gd.box(X, WH + .13, Z, w * S * .0 + (w > 1 ? w * S - .3 : .24), .04, h > 1 ? h * S - .3 : .24, P.gold);
    const n = Math.max(w, h); for (let k = 0; k < n; k++) { const cx = (i + (w > 1 ? k : 0) + .5) * S - L.w / 2, cz = (j + (h > 1 ? k : 0) + .5) * S - L.h / 2, r = R();
      if (r < .1) { pr.lathe('urn', [[0, 0], [.2, 0], [.32, .25], [.3, .5], [.16, .66], [.24, .8], [0, .8]], cx, WH + .12, cz, 1, R() < .5 ? P.a : P.c, 0, P.gold); }
      else if (r < .19) st.taper(cx, WH + .12, cz, .9, .75, .9, .05, P.stone, 0, P.gold); }
  }
  // painted band on every wall face that looks towards the camera or sideways
  const face = (x1, z1, x2, z2, nx, nz) => { const b = fr.p.length / 3, y0 = .72, y1 = 1.38, len = Math.hypot(x2 - x1, z2 - z1) / 8; fr.p.push(x1, y0, z1, x2, y0, z2, x2, y1, z2, x1, y1, z1); fr.n.push(nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz); const u = (x1 + z1) / 8; fr.uv.push(u, 0, u + len, 0, u + len, 1, u, 1); fr.i.push(b, b + 1, b + 2, b, b + 2, b + 3); };
  for (let j = 0; j < L.rows; j++) for (let i = 0; i < L.cols; i++) if (solid(i, j)) {
    const x = i * S - L.w / 2, z = j * S - L.h / 2, e = .012;
    if (low(i, j)) continue;
    if (j + 1 < L.rows && !solid(i, j + 1)) face(x, z + S + e, x + S, z + S + e, 0, 1); if (i + 1 < L.cols && !solid(i + 1, j)) face(x + S + e, z + S, x + S + e, z, 1, 0); if (i > 0 && !solid(i - 1, j)) face(x - e, z, x - e, z + S, -1, 0);
  }
  if (fr.p.length) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(fr.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(fr.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(fr.uv, 2)); g.setIndex(fr.i);
    const t = new THREE.CanvasTexture(friezeCanvas(P)); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: t })); m.receiveShadow = true; root.add(m);
  }
  for (const d of L.decor) {
    if (d.t === 'c') column(st, gd, d.x, d.z, P); else if (d.t === 'v') column(st, gd, d.x, d.z, P, 3.7, true);
    else if (d.t === 't') palmTree(pr, d.x, d.z, R, P); else if (d.t === 'O') obelisk(st, gd, d.x, d.z, P);
    else if (d.t === 'S') (L.world % 2 ? anubisStatue : catStatue)(pr, gd, d.x, d.z, P, d.x > 0 ? -.35 : .35, 1.15);
    else if (d.t === 'r') { for (let i = 0; i < 4; i++) st.sph(d.x + (R() - .5) * .9, .18, d.z + (R() - .5) * .9, .34 + R() * .34, i % 2 ? P.stone : P.stoneB, 1, .75, 1, R() * 3, R() * 3); }
    else if (d.t === 'x') ruin(st, pr, gd, d, L.world, P, R);
    else if (d.t === 'L') { pr.cyl(d.x, 0, d.z, .46, .2, P.stoneB, .8, 8); pr.cyl(d.x, .2, d.z, .16, .9, P.stone, .8, 8); gd.lathe('bowl', [[.1, 0], [.3, .08], [.5, .3], [.54, .42], [.44, .4], [0, .24]], d.x, 1.05, d.z, 1, '#ffbe45'); glows.push({ x: d.x, y: 1.55, z: d.z, s: 1 }); }
  }
  const add = (b, m, c = true) => { if (!b.empty) root.add(b.mesh(m, c)); };
  add(st, mats.stone); add(pr, mats.prop); add(gd, mats.gold); add(gl, mats.glow, false);

  // dunes outside and on thick wall masses
  const mg = 34, st2 = 1.25, nx = Math.ceil((L.w + mg * 2) / st2), nz = Math.ceil((L.h + mg * 2) / st2), dg = new THREE.PlaneGeometry(nx * st2, nz * st2, nx, nz).rotateX(-Math.PI / 2), dp = dg.attributes.position;
  for (let k = 0; k < dp.count; k++) {
    const X = dp.getX(k), Z = dp.getZ(k); let near = 9;
    const ci = Math.floor((X + L.w / 2) / S), cj = Math.floor((Z + L.h / 2) / S);
    for (let a = -4; a <= 4; a++) for (let c = -4; c <= 4; c++) if (!solid(ci + a, cj + c)) { const dx = Math.max(0, Math.abs(X - ((ci + a + .5) * S - L.w / 2)) - 1), dz = Math.max(0, Math.abs(Z - ((cj + c + .5) * S - L.h / 2)) - 1); near = Math.min(near, Math.hypot(dx, dz)); }
    const t = near - 1.7; dp.setY(k, t < 0 ? -1.5 : Math.min(1.5 + t * .34, 2.4 + Math.max(0, near - 5) * .1) + (fbm(X * .09 + 3, Z * .09) - .3) * Math.min(near, 6) * .34);
  }
  dg.computeVertexNormals();
  const dm = new THREE.MeshLambertMaterial({ color: P.sand }), shade = new THREE.Color(P.shade);
  dm.onBeforeCompile = s => { withNoise(s); s.uniforms.cS = { value: shade }; s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=position;'); s.fragmentShader = 'varying vec3 vP; uniform vec3 cS;\n' + GLSL_NOISE + s.fragmentShader.replace('#include <color_fragment>', 'float w=vn(vP.xz*.35)*4.; float rp=sin((vP.x*.5+vP.z*1.4)*1.9+w*2.); diffuseColor.rgb=mix(cS,diffuseColor.rgb,clamp(.68+rp*.1+(vn(vP.xz*1.3)-.5)*.35+(h21(floor(vP.xz*20.))-.5)*.1,0.,1.));'); }; dm.customProgramCacheKey = () => 'dune';
  const dunes = new THREE.Mesh(dg, dm); dunes.receiveShadow = true; root.add(dunes);
  // things standing in the dunes
  const far = new Builder(), farG = new Builder();
  for (let i = 0; i < 16; i++) { const side = i % 4, X = side < 2 ? (R() - .5) * (L.w + 26) : (side === 2 ? -1 : 1) * (L.w / 2 + 6 + R() * 12), Z = side < 2 ? (side ? -1 : 1) * (L.h / 2 + 5 + R() * 11) : (R() - .5) * (L.h + 20); far.push(X, 2.3, Z, R() * 3); const q = R(); if (q < .3 && L.world < 3) palmTree(far, 0, 0, R, P); else if (q < .5) column(far, farG, 0, 0, P, 3.4, true); else if (q < .7) { far.taper(0, -1, 0, 5, 4.2, 5, .02, P.stone, 0, P.cap); } else for (let k = 0; k < 3; k++) far.sph((R() - .5) * 2, .1, (R() - .5) * 2, .5 + R() * .7, P.stoneB, 1, .8, 1, R(), R()); far.pop(); }
  const big = new Builder(); for (const [X, Z, s] of [[-27, -L.h / 2 - 40, 30], [30, -L.h / 2 - 48, 40], [58, -L.h / 2 - 34, 20], [-56, -L.h / 2 - 44, 26]]) big.taper(X, -2, Z, s, s * .72, s, .02, P.stone, .3, P.gold);
  root.add(far.mesh(mats.prop)); root.add(big.mesh(mats.prop, false));

  // floor
  const art = paintFloor(L, P), tex = new THREE.CanvasTexture(art.canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
  const fg = new THREE.PlaneGeometry(L.w, L.h).rotateX(-Math.PI / 2), fm = new THREE.MeshStandardMaterial({ roughness: .55, metalness: 0, envMapIntensity: .55 });
  const uni = { tM: { value: tex }, uS: { value: new THREE.Vector2(L.w, L.h) }, cGold: { value: new THREE.Color(P.gold) }, uGlow: { value: 0 }, uWave: { value: new THREE.Vector3(0, 0, -99) }, uTime: { value: 0 } };
  fm.onBeforeCompile = s => { withNoise(s); Object.assign(s.uniforms, uni); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=position;');
    s.fragmentShader = `varying vec3 vP; uniform sampler2D tM; uniform vec2 uS; uniform vec3 cGold; uniform float uGlow; uniform vec3 uWave; uniform float uTime; float gGold; float gT;\n` + GLSL_NOISE + s.fragmentShader
      .replace('#include <color_fragment>', `
        vec2 T=vP.xz*6.6; vec2 id=floor(T); T.x+=(h21(vec2(id.y,1.))-.5)*.5; id=floor(T); vec2 f=fract(T); vec2 fw=fwidth(T);
        vec2 ctr=(id+.5); ctr.x-=(h21(vec2(id.y,1.))-.5)*.5; vec2 uv=ctr/6.6/uS+.5; uv.y=1.-uv.y;
        vec3 mc=texture2D(tM,uv).rgb; float r1=h21(id), r2=h21(id+17.3);
        gGold=1.-smoothstep(.06,.2,distance(mc,cGold)); gT=r2;
        vec2 in_=vec2(.07+r1*.05,.07+r2*.05); vec2 g=smoothstep(in_-fw,in_+fw,f)*smoothstep(in_-fw,in_+fw,1.-f); float gr=g.x*g.y; gr=mix(gr,.8,clamp(max(fw.x,fw.y)*1.3-.3,0.,1.));
        mc*=.84+.3*r1; mc=mix(mc,mc.gbr,(r2-.5)*.06);
        diffuseColor.rgb=mix(vec3(.23,.17,.14),mc,gr)*(.9+.2*vn(vP.xz*.6));`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=roughness*mix(1.,.55,gGold)+(gT-.5)*.2;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gGold*.75;')
      .replace('#include <opaque_fragment>', `float wd=length(vP.xz-uWave.xy)-uWave.z; float band=exp(-wd*wd*.16);
        float tw=step(.93,fract(gT+uTime*.12))*gGold*.5; outgoingLight+=diffuseColor.rgb*(uGlow*(.35+gGold*1.1)+band*2.2+tw)+vec3(1.,.8,.4)*band*.35;
        #include <opaque_fragment>`); };
  fm.customProgramCacheKey = () => 'floor';
  const floor = new THREE.Mesh(fg, fm); floor.receiveShadow = true; root.add(floor);

  // water
  let water = null;
  if (L.water.length) {
    const wb = new Builder(), rim = new Builder(); for (const t of L.water) { wb.box(t.x, -.02, t.z, 2, .1, 2, '#ffffff'); for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!L.isWater(t.i + a, t.j + c)) rim.box(t.x + a * .93, -.05, t.z + c * .93, a ? .22 : 2.1, .3, c ? .22 : 2.1, P.cap); }
    const wm = new THREE.MeshStandardMaterial({ color: 0x1fb0b8, roughness: .12, metalness: .1, envMapIntensity: 1.2 }); const wu = { uTime: uni.uTime };
    wm.onBeforeCompile = s => { withNoise(s); Object.assign(s.uniforms, wu); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=position;'); s.fragmentShader = 'varying vec3 vP; uniform float uTime;\n' + GLSL_NOISE + s.fragmentShader.replace('#include <color_fragment>', `float a=vn(vP.xz*1.4+uTime*.35),b2=vn(vP.xz*1.7-uTime*.3+9.); float ca=pow(1.-abs(a-b2),12.); diffuseColor.rgb=mix(vec3(.02,.26,.34),vec3(.08,.62,.62),a*.7+.2)+ca*.35;`).replace('#include <normal_fragment_maps>', `vec2 wq=vP.xz*2.2; float n0=vn(wq+uTime*.6),n1=vn(wq+vec2(.2,0)+uTime*.6),n2=vn(wq+vec2(0,.2)+uTime*.6); normal=normalize((viewMatrix*vec4(normalize(vec3((n0-n1)*1.2,1.,(n0-n2)*1.2)),0.)).xyz);`); }; wm.customProgramCacheKey = () => 'water';
    water = new THREE.Mesh(wb.build(), wm); water.receiveShadow = true; root.add(water); root.add(rim.mesh(mats.stone, false));
    const lily = new Builder(); for (const t of L.water) if (R() < .45) { const X = t.x + (R() - .5), Z = t.z + (R() - .5); lily.cyl(X, .08, Z, .34 + R() * .15, .04, '#3fae58', 1, 9); if (R() < .5) for (let k = 0; k < 6; k++) lily.sph(X + Math.cos(k * 1.05) * .1, .2, Z + Math.sin(k * 1.05) * .1, .1, '#ff9ec4', .6, 1.4, .6, Math.sin(k * 1.05) * .5, 0, -Math.cos(k * 1.05) * .5); } if (!lily.empty) root.add(lily.mesh(mats.prop, false));
  }
  return { root, uni, glows, canvas: art.canvas, dispose() { root.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && !Object.values(mats).includes(o.material)) { o.material.map?.dispose(); o.material.dispose(); } }); tex.dispose(); } };
}
