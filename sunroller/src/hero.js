// The scarab and its ball.
import * as THREE from 'three';
import { Builder, mats, extrude } from './kit.js';
import { GLSL_NOISE, TAU, clamp, lerp, damp, rng } from './util.js';

export const SKINS = [
  { id: 'emerald', a: '#0fa37a', b: '#5af0ff', body: '#143c4a', rim: '#ffc642', cost: 0 },
  { id: 'lapis', a: '#1d4fd8', b: '#c46bff', body: '#141a4a', rim: '#ffc642', cost: 250 },
  { id: 'ladybug', a: '#e0261c', b: '#ff9a5a', body: '#1c1720', rim: '#2a2230', cost: 500, dots: '#1c1720' },
  { id: 'rhino', a: '#8a4a22', b: '#ffb35a', body: '#3a2016', rim: '#e8b060', cost: 900, horn: 1 },
  { id: 'amethyst', a: '#7a2bd0', b: '#ff6bd6', body: '#2a1046', rim: '#e8e2ff', cost: 1400 },
  { id: 'stag', a: '#23262e', b: '#7da2ff', body: '#15161c', rim: '#c23a2a', cost: 2000, stag: 1 },
  { id: 'rose', a: '#ff6fa3', b: '#fff0b0', body: '#7a2850', rim: '#fff2dc', cost: 2800 },
  { id: 'magma', a: '#2a1512', b: '#ff5a1c', body: '#1a0c0c', rim: '#ff7a22', cost: 3800, glow: 1, horn: 1 },
  { id: 'gold', a: '#ffb81f', b: '#fff4b8', body: '#8a5a14', rim: '#fff0b0', cost: 5500, metal: 1 },
  { id: 'pharaoh', a: '#ffc93c', b: '#4a7bff', body: '#1b2f8a', rim: '#1d4fd8', stars: 45, cost: 0, metal: 1, crown: 1 },
];

function shellMat(s) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: s.metal ? .22 : .26, metalness: s.metal ? .9 : .35, envMapIntensity: 1.3 });
  m.onBeforeCompile = q => { q.uniforms.cF = { value: new THREE.Color(s.b) }; q.uniforms.uG = { value: s.glow ? .9 : 0 }; q.fragmentShader = 'uniform vec3 cF; uniform float uG;\n' + q.fragmentShader.replace('#include <opaque_fragment>', 'float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.2); outgoingLight+=cF*fr*(.75+uG); outgoingLight+=diffuseColor.rgb*.14;\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'shell'; return m;
}

export class Scarab {
  constructor() { this.g = new THREE.Group(); this.in = new THREE.Group(); this.g.add(this.in); this.phase = 0; this.wing = 0; this.blink = 2; this.setSkin(SKINS[0]); }
  setSkin(s) {
    this.skin = s; this.in.clear(); const mat = shellMat(s), body = new Builder(), b = s.body;
    const bodyMat = mats.gloss;
    body.sph(0, .5, -.12, .56, b, .92, .52, 1.12); body.sph(0, .56, .5, .4, b, 1.05, .62, .7); // abdomen, chest
    if (s.horn) body.geom('horn', () => { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, .6, 1.02), new THREE.Vector3(0, .8, 1.35), new THREE.Vector3(0, 1.2, 1.46), new THREE.Vector3(0, 1.42, 1.3)]), g = new THREE.TubeGeometry(c, 12, .1, 7), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 - (i / 8 | 0) / 13 * .8, t = (i / 8 | 0) / 12, o = c.getPoint(Math.min(1, t)); p.setXYZ(i, o.x + (p.getX(i) - o.x) * k, o.y + (p.getY(i) - o.y) * k, o.z + (p.getZ(i) - o.z) * k); } g.computeVertexNormals(); return g; }, s.rim, 0, 0, 0);
    if (s.stag) for (const k of [-1, 1]) { body.tor(k * .2, .6, 1.26, .27, .06, s.rim, Math.PI / 2, 0, k > 0 ? -.9 : 2.1, .55, 14); body.sph(k * .33, .6, 1.32, .08, s.rim); }
    this.in.add(body.mesh(bodyMat));
    const head = this.head = new THREE.Group(), hb = new Builder(), ey = new Builder(); head.position.set(0, .56, .82);
    hb.sph(0, 0, .06, .31, b, 1.1, .8, .9); for (let i = -2; i <= 2; i++) hb.taper(i * .13, -.12, .32 - Math.abs(i) * .035, .11, .22, .1, .5, b, 0); // toothed brow of a real scarab
    for (const k of [-1, 1]) { hb.cyl(k * .14, .14, .16, .025, .42, s.rim, .7, 6, .75, 0, -k * .75); hb.sph(k * .42, .4, .45, .07, s.rim); ey.sph(k * .235, .2, .1, .19, '#ffffff'); ey.sph(k * .255, .25, .235, .1, '#17131f', .9, 1, .55); ey.sph(k * .225, .3, .285, .032, '#ffffff'); }
    if (s.crown) { hb.cyl(0, .22, -.04, .24, .12, '#d2352a', 1.05, 12); hb.taper(0, .3, -.08, .34, .5, .3, .5, '#fff4dc'); hb.sph(0, .82, -.08, .11, '#fff4dc'); }
    head.add(hb.mesh(bodyMat)); this.eyes = ey.mesh(mats.gloss, false); head.add(this.eyes); this.in.add(head);
    // shield plate behind the head and the two wing cases
    const plate = new Builder(); plate.dome(0, .55, .46, .47, s.a, 1.12, .72, .72); plate.tor(0, .57, .46, .5, .035, s.rim, Math.PI / 2, 0, 0, 1, 24); plate.p.forEach((v, i) => { if (i % 3 === 2 && i >= 0) return; }); this.in.add(plate.mesh(mat));
    this.el = [-1, 1].map(k => {
      const p = new THREE.Group(); p.position.set(k * .05, .62, .26); const e = new Builder(), g = half(k); e.geom('wing' + k, () => g, s.a, 0, 0, 0);
      for (let i = 1; i < 4; i++) e.geom('rib' + k + i, () => rib(k, i / 4), s.rim, 0, 0, 0); e.geom('edge' + k, () => rib(k, .02), s.rim, 0, 0, 0, 1.0);
      if (s.dots) for (const [x, z, r] of [[.24, -.22, .1], [.36, -.56, .1], [.17, -.72, .09]]) { const y = shellY(x, z); e.sph(k * x, y, z, r, s.dots, 1, .4, 1); }
      p.add(e.mesh(mat)); this.in.add(p); return p;
    });
    this.wings = [-1, 1].map(k => { const w = new THREE.Mesh(wingGeo(), new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false })); w.position.set(k * .12, .72, .15); w.scale.x = k; w.visible = false; this.in.add(w); return w; });
    this.legs = [];
    for (let i = 0; i < 3; i++) for (const k of [-1, 1]) {
      const hip = new THREE.Group(); hip.position.set(k * .4, .42, .52 - i * .42); const a = [.75, -.05, -.7][i]; hip.userData = { a: k > 0 ? Math.PI / 2 - a : -Math.PI / 2 + a, k, i };
      const l = new Builder(); l.cyl(0, 0, 0, .085, .5, b, .8, 7, 1.15); l.cyl(0, .2, .45, .07, .62, b, .45, 7, 2.55); l.sph(0, .2, .45, .085, s.rim); hip.add(l.mesh(bodyMat)); this.in.add(hip); this.legs.push(hip);
    }
    this.mat = mat;
  }
  update(dt, speed, push, dash, hurt) {
    this.phase += dt * (3 + speed * 2.3) * (speed > .3 ? 1 : .15); const amp = Math.min(1, speed / 4);
    for (const h of this.legs) { const { a, k, i } = h.userData, ph = this.phase + ((i + (k > 0 ? 0 : 1)) % 2) * Math.PI; h.rotation.y = a + Math.sin(ph) * .42 * amp * -k; h.rotation.z = Math.max(0, Math.cos(ph)) * .3 * amp * k * 0; h.position.y = .42 + Math.max(0, Math.cos(ph)) * .1 * amp; }
    this.wing = damp(this.wing, dash ? 1 : 0, dash ? 30 : 9, dt); const w = this.wing;
    this.el.forEach((e, i) => { const k = i ? 1 : -1; e.rotation.set(w * .5, k * w * .9, k * w * .75); }); const t = performance.now() * .06;
    this.wings.forEach((m, i) => { m.visible = w > .1; m.rotation.set(Math.sin(t) * .5, 0, (i ? 1 : -1) * (.35 + Math.sin(t) * .5)); });
    this.in.position.y = Math.abs(Math.sin(this.phase)) * .06 * amp + w * .55; this.in.rotation.x = damp(this.in.rotation.x, push ? .13 : -.02, 10, dt);
    this.blink -= dt; if (this.blink < 0) this.blink = 1.5 + Math.random() * 3; this.eyes.scale.y = this.blink < .1 ? .15 : 1; this.head.rotation.y = Math.sin(this.phase * .5) * .06; this.head.position.z = .82 + (push ? .06 : 0);
    this.g.visible = !(hurt > 0 && Math.sin(hurt * 40) > .35);
  }
}
const shellY = (x, z) => { const u = x / .6, v = (z + .42) / .72; return Math.sqrt(Math.max(0, 1 - u * u * .98 - v * v * .98)) * .46; };
const _g = {};
function half(k) { return _g['h' + k] || (_g['h' + k] = (() => { const N = 10, M = 14, p = [], ix = []; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const v = -1 + 2 * j / M, w = Math.sqrt(Math.max(0, 1 - v * v)), u = i / N * w; const y = Math.sqrt(Math.max(0, w * w - u * u)); p.push(k * u * .6, y * .46, v * .72 - .42); } for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; k > 0 ? ix.push(a, c, b, b, c, d) : ix.push(a, b, c, b, d, c); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; })()); }
function rib(k, f) { return _g['r' + k + f] || (_g['r' + k + f] = (() => { const pts = []; for (let i = 0; i <= 12; i++) { const v = lerp(.9, -.97, i / 12), w = Math.sqrt(1 - v * v); const u = f * w; pts.push(new THREE.Vector3(k * u * .6, Math.sqrt(Math.max(0, w * w - u * u)) * .46 + .008, v * .72 - .42)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, f < .1 ? .026 : .014, 5); })()); }
function wingGeo() { return _g.w || (_g.w = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(.6, .5, 1.5, .4, 1.6, -.1); s.bezierCurveTo(1.5, -.7, .5, -.8, 0, -.3); return new THREE.ShapeGeometry(s, 8).rotateX(-Math.PI / 2); })()); }

let ballGeo; const BITS = 30, D = new THREE.Object3D(), AX = new THREE.Vector3(), QT = new THREE.Quaternion();
export const volOf = r => 4.18879 * r * r * r, radOf = v => Math.cbrt(Math.max(v, 0) / 4.18879);
export class Ball {
  constructor(sand, shade) {
    if (!ballGeo) { ballGeo = new THREE.IcosahedronGeometry(1, 12); const p = ballGeo.attributes.position, R = rng(5), bumps = Array.from({ length: 26 }, () => { const a = R() * TAU, z = R() * 2 - 1, q = Math.sqrt(1 - z * z); return [q * Math.cos(a), q * Math.sin(a), z, .3 + R() * .35, (R() - .4) * .09]; }); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); let k = 1; for (const b of bumps) { const d = Math.hypot(x - b[0], y - b[1], z - b[2]); if (d < b[3]) k += b[4] * (1 - (d / b[3]) ** 2); } p.setXYZ(i, x * k, y * k, z * k); } ballGeo.computeVertexNormals(); }
    this.uni = { uHeat: { value: 0 }, uTime: { value: 0 }, cS: { value: new THREE.Color(shade) } };
    const m = new THREE.MeshStandardMaterial({ color: sand, roughness: .95, envMapIntensity: .4 });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, this.uni); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=position;');
      s.fragmentShader = 'varying vec3 vP; uniform float uHeat,uTime; uniform vec3 cS; float gC;\n' + GLSL_NOISE + s.fragmentShader.replace('#include <color_fragment>', `float n=vn(vP.xy*3.+vP.z*2.)*.5+vn(vP.yz*5.+vP.x*3.)*.5; float gr=h21(floor(vP.xy*42.)+floor(vP.zz*42.)); diffuseColor.rgb=mix(cS,diffuseColor.rgb,clamp(.35+n*.8+(gr-.5)*.25,0.,1.)); diffuseColor.rgb*=1.-uHeat*.35; float ck=abs(vn(vP.xy*2.6+vP.z*1.7)-.5)+abs(vn(vP.zx*2.9+vP.y*1.3)-.5)*.5; gC=1.-smoothstep(.02,.03+uHeat*.34,ck);`)
        .replace('#include <opaque_fragment>', 'float pu=.85+.15*sin(uTime*6.); outgoingLight=mix(outgoingLight, vec3(2.1,.72,.07)*pu, gC*smoothstep(0.,.25,uHeat)); outgoingLight+=vec3(1.,.38,.03)*uHeat*uHeat*.32;\n#include <opaque_fragment>'); };
    m.customProgramCacheKey = () => 'ball'; this.mesh = new THREE.Mesh(ballGeo, m); this.mesh.castShadow = true; this.mesh.receiveShadow = true;
    this.bits = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), mats.goldFlat || (mats.goldFlat = new THREE.MeshStandardMaterial({ color: 0xffc238, metalness: .9, roughness: .25, emissive: 0xff9a10, emissiveIntensity: .4, envMapIntensity: 1.5 })), BITS); this.bits.count = 0; this.bits.castShadow = true;
    const R = rng(9); this.bp = Array.from({ length: BITS }, () => { const a = R() * TAU, z = R() * 2 - 1, q = Math.sqrt(1 - z * z); return [q * Math.cos(a), z, q * Math.sin(a), .75 + R() * .6]; });
    this.g = new THREE.Group(); this.g.add(this.mesh, this.bits); this.reset();
  }
  reset() { this.state = 'off'; this.r = .3; this.vol = volOf(.3); this.vx = this.vz = 0; this.x = this.z = 0; this.y = null; this.gold = 0; this.t = 0; this.heat = 0; this.sun = 0; this.hits = 0; this.g.visible = false; this.squash = 0; }
  setVol(v) { this.vol = Math.max(v, volOf(.28)); this.r = radOf(this.vol); }
  roll(dx, dz) { const d = Math.hypot(dx, dz); if (d < 1e-5) return; AX.set(dz / d, 0, -dx / d); this.mesh.parent && this.g.quaternion.premultiply(QT.setFromAxisAngle(AX, d / this.r)); }
  sync(dt, cap, time) {
    this.g.visible = this.state !== 'off'; if (!this.g.visible) return; const target = this.sun > 0 ? 1 : clamp((this.r / cap - .72) * 1.5, 0, .4); this.heat = damp(this.heat, target, 6, dt); this.uni.uHeat.value = this.heat; this.uni.uTime.value = time; this.squash = damp(this.squash, 0, 9, dt);
    const s = this.r * (1 + this.squash * .12); this.g.position.set(this.x, this.y ?? this.r * .97, this.z); this.g.scale.setScalar(s);
    const n = Math.min(BITS, this.gold); this.bits.count = n; for (let i = 0; i < n; i++) { const b = this.bp[i]; D.position.set(b[0], b[1], b[2]); D.scale.setScalar(Math.min(.2, .12 * b[3] / this.r)); D.rotation.set(i, i * 2, 0); D.updateMatrix(); this.bits.setMatrixAt(i, D.matrix); } this.bits.instanceMatrix.needsUpdate = true;
  }
}
