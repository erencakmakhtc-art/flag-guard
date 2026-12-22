// Dust, debris, coins, rings, light beams and floating numbers.
import * as THREE from 'three';
import { rand, TAU, clamp } from './util.js';
import { dotTexture } from './kit.js';

const D = new THREE.Object3D(), C = new THREE.Color();
export class FX {
  constructor(scene) {
    this.scene = scene; const N = this.N = 520;
    this.p = Array.from({ length: N }, () => ({ l: 0 })); this.pi = 0;
    const g = new THREE.BufferGeometry(); this.pa = new Float32Array(N * 3); this.pc = new Float32Array(N * 4); this.ps = new Float32Array(N);
    g.setAttribute('position', new THREE.BufferAttribute(this.pa, 3)); g.setAttribute('col', new THREE.BufferAttribute(this.pc, 4)); g.setAttribute('sz', new THREE.BufferAttribute(this.ps, 1));
    const m = this.dm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: dotTexture('dust') }, k: { value: 600 } },
      vertexShader: 'attribute vec4 col; attribute float sz; varying vec4 vC; uniform float k; void main(){ vC=col; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=sz*k/-p.z; }',
      fragmentShader: 'uniform sampler2D map; varying vec4 vC; void main(){ float a=texture2D(map,gl_PointCoord).a*vC.a; if(a<.01) discard; gl_FragColor=vec4(vC.rgb,a);\n#include <colorspace_fragment>\n}' });
    this.dust = new THREE.Points(g, m); this.dust.frustumCulled = false; this.dust.renderOrder = 5; scene.add(this.dust);
    const inst = (geo, mat, n) => { const o = new THREE.InstancedMesh(geo, mat, n); o.frustumCulled = false; o.castShadow = true; o.count = 0; scene.add(o); return o; };
    this.deb = []; this.debM = inst(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .9 }), 170); this.debM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(170 * 3), 3);
    this.coins = []; const cg = new THREE.CylinderGeometry(.24, .24, .07, 12).rotateX(Math.PI / 2);
    this.coinM = inst(cg, new THREE.MeshStandardMaterial({ color: 0xffc238, metalness: .9, roughness: .25, emissive: 0xff9a10, emissiveIntensity: .45, envMapIntensity: 1.5 }), 160);
    this.rings = []; const rg = new THREE.RingGeometry(.86, 1, 48).rotateX(-Math.PI / 2);
    for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); r.visible = false; r.renderOrder = 4; scene.add(r); this.rings.push({ m: r, l: 0 }); }
    this.marks = []; const pg = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    for (let i = 0; i < 14; i++) { const u = { p: { value: 0 }, k: { value: 0 }, c: { value: new THREE.Color('#ff3a1e') } }, m = new THREE.Mesh(pg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'varying vec2 v; void main(){ v=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 v; uniform float p,k; uniform vec3 c; void main(){ float d=k>.5?max(abs(v.x),abs(v.y)):length(v); if(d>1.) discard; float e=k>.5?step(v.y*.5+.5,p):step(d,p); float ed=smoothstep(.9,.96,d); gl_FragColor=vec4(c,max(ed*.95,.16+e*.3));\n#include <colorspace_fragment>\n}' })); m.visible = false; m.renderOrder = 3; scene.add(m); this.marks.push({ m, u, l: 0 }); }
    this.glowT = dotTexture('soft'); this.labels = []; this.box = document.getElementById('labels');
    for (let i = 0; i < 14; i++) { const e = document.createElement('div'); e.className = 'lb'; this.box.appendChild(e); this.labels.push({ e, l: 0 }); }
    this.onCoin = () => {}; this.shots = [];
  }
  puff(x, y, z, o = {}) {
    const p = this.p[this.pi = (this.pi + 1) % this.N], s = o.sp ?? 1; p.x = x; p.y = y; p.z = z; p.vx = (o.vx || 0) + rand(-s, s); p.vy = (o.vy ?? 1.2) + rand(0, s * .6); p.vz = (o.vz || 0) + rand(-s, s);
    p.L = p.l = rand(.7, 1.15) * (o.life ?? .7); p.s = (o.size ?? .7) * rand(.7, 1.3); p.gr = o.grow ?? 1.2; p.g = o.g ?? -1.5; p.a = o.a ?? .6; C.set(o.c ?? '#e9c07a'); const v = rand(.88, 1.1) * (o.b ?? 1); p.r = C.r * v; p.gg = C.g * v; p.bb = C.b * v; p.dr = o.drag ?? 1.6;
  }
  burst(x, y, z, n, o) { for (let i = 0; i < n; i++) this.puff(x, y, z, o); }
  debris(x, y, z, n, colors, o = {}) {
    for (let i = 0; i < n; i++) { if (this.deb.length >= 170) this.deb.shift(); const a = rand(TAU), s = rand(1, o.sp ?? 5); this.deb.push({ x: x + rand(-.4, .4), y: y + rand(0, .6), z: z + rand(-.4, .4), vx: Math.cos(a) * s + (o.vx || 0), vy: rand(2, o.up ?? 7), vz: Math.sin(a) * s + (o.vz || 0), s: rand(.12, o.size ?? .32), l: rand(.9, 1.6), rx: rand(TAU), ry: rand(TAU), w: rand(-9, 9), c: new THREE.Color(colors[Math.random() * colors.length | 0]) }); }
  }
  coin(x, y, z, n, v = 1) { for (let i = 0; i < n; i++) { if (this.coins.length >= 158) { this.onCoin(v, x, z); continue; } const a = rand(TAU), s = rand(1, 3.6); this.coins.push({ x, y: y + .3, z, vx: Math.cos(a) * s, vy: rand(4, 7), vz: Math.sin(a) * s, t: 0, d: rand(.45, .75), v, r: rand(TAU) }); } }
  ring(x, z, r, c = '#ffd36b', life = .5, y = .12, from = .15) { const o = this.rings.find(q => q.l <= 0) || this.rings[0]; o.l = o.L = life; o.R = r; o.f = from; o.m.position.set(x, y, z); o.m.material.color.set(c); o.m.visible = true; }
  mark(x, z, r, dur, line) { const o = this.marks.find(q => q.l <= 0) || this.marks[0]; o.l = o.L = dur; o.m.visible = true; o.u.k.value = line ? 1 : 0; o.m.rotation.y = line ? line.a : 0; if (line) { o.m.position.set(x + Math.sin(line.a) * line.len / 2, .95, z + Math.cos(line.a) * line.len / 2); o.m.scale.set(r, 1, line.len / 2); } else { o.m.position.set(x, .95, z); o.m.scale.set(r, 1, r); } return o; }
  label(txt, x, y, z, cls = '', life = .9) { let o = this.labels.find(q => q.l <= 0); if (!o) o = this.labels.reduce((a, b) => a.l < b.l ? a : b); o.l = o.L = life; o.x = x; o.y = y; o.z = z; o.e.textContent = txt; o.e.className = 'lb ' + cls; o.e.style.display = 'block'; }
  sprite(c, s, op = 1) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowT, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: op, toneMapped: false, fog: false })); m.scale.setScalar(s); m.renderOrder = 6; return m; }
  update(dt, target, cam, W, H) {
    let n = 0; const { pa, pc, ps } = this;
    for (const p of this.p) { if (p.l <= 0) continue; p.l -= dt; if (p.l <= 0) continue; const k = Math.exp(-p.dr * dt); p.vx *= k; p.vz *= k; p.vy = p.vy * k + p.g * dt; p.x += p.vx * dt; p.y = Math.max(.05, p.y + p.vy * dt); p.z += p.vz * dt; const t = p.l / p.L; pa[n * 3] = p.x; pa[n * 3 + 1] = p.y; pa[n * 3 + 2] = p.z; pc[n * 4] = p.r; pc[n * 4 + 1] = p.gg; pc[n * 4 + 2] = p.bb; pc[n * 4 + 3] = p.a * Math.min(1, t * 1.8); ps[n] = p.s * (1 + (1 - t) * p.gr); n++; }
    const g = this.dust.geometry; g.setDrawRange(0, n); if (n) for (const k of ['position', 'col', 'sz']) { const a = g.attributes[k]; a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; }
    this.dm.uniforms.k.value = H * .5 / Math.tan(cam.fov * Math.PI / 360) * (this.pr || 1);
    n = 0; for (let i = this.deb.length - 1; i >= 0; i--) { const d = this.deb[i]; d.l -= dt; if (d.l <= 0) { this.deb.splice(i, 1); continue; } d.vy -= 20 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; d.rx += d.w * dt; d.ry += d.w * .7 * dt; if (d.y < d.s * .5) { d.y = d.s * .5; d.vy *= -.4; d.vx *= .6; d.vz *= .6; d.w *= .5; } D.position.set(d.x, d.y, d.z); D.rotation.set(d.rx, d.ry, 0); D.scale.setScalar(d.s * Math.min(1, d.l * 3)); D.updateMatrix(); this.debM.setMatrixAt(n, D.matrix); this.debM.setColorAt(n, d.c); n++; }
    this.debM.count = n; if (n) { this.debM.instanceMatrix.needsUpdate = true; this.debM.instanceColor.needsUpdate = true; }
    n = 0; for (let i = this.coins.length - 1; i >= 0; i--) { const c = this.coins[i]; c.t += dt; c.r += dt * 9;
      if (c.t < c.d) { c.vy -= 18 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; if (c.y < .3) { c.y = .3; c.vy *= -.45; } }
      else { const dx = target.x - c.x, dy = .7 - c.y, dz = target.z - c.z, d = Math.hypot(dx, dy, dz), s = 12 + (c.t - c.d) * 46; if (d < .7 || c.t > 4) { this.onCoin(c.v, c.x, c.z); this.coins.splice(i, 1); continue; } c.x += dx / d * s * dt; c.y += dy / d * s * dt; c.z += dz / d * s * dt; }
      D.position.set(c.x, c.y, c.z); D.rotation.set(0, c.r, .3); D.scale.setScalar(1); D.updateMatrix(); this.coinM.setMatrixAt(n++, D.matrix); }
    this.coinM.count = n; if (n) this.coinM.instanceMatrix.needsUpdate = true;
    for (const r of this.rings) if (r.l > 0) { r.l -= dt; const t = 1 - r.l / r.L; if (r.l <= 0) { r.m.visible = false; continue; } r.m.scale.setScalar(r.R * (r.f + (1 - r.f) * (1 - Math.pow(1 - t, 3)))); r.m.material.opacity = (1 - t) * .9; }
    for (const q of this.marks) if (q.l > 0) { q.l -= dt; q.u.p.value = 1 - Math.max(0, q.l) / q.L; if (q.l <= 0) q.m.visible = false; }
    for (const l of this.labels) if (l.l > 0) { l.l -= dt; if (l.l <= 0) { l.e.style.display = 'none'; continue; } const t = 1 - l.l / l.L; D.position.set(l.x, l.y + t * 1.2, l.z).project(cam); l.e.style.transform = `translate(${(D.position.x * .5 + .5) * W}px,${(-D.position.y * .5 + .5) * H}px) translate(-50%,-50%) scale(${t < .15 ? .5 + t / .15 * .7 : 1.2 - Math.min(.2, t - .15)})`; l.e.style.opacity = clamp(l.l * 4, 0, 1); }
  }
  clear() { for (const p of this.p) p.l = 0; this.deb.length = 0; this.coins.length = 0; for (const r of this.rings) { r.l = 0; r.m.visible = false; } for (const q of this.marks) { q.l = 0; q.m.visible = false; } for (const l of this.labels) { l.l = 0; l.e.style.display = 'none'; } }
}
