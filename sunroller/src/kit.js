// Small modelling kit: builds merged, vertex-coloured geometry, and the stone / gold materials.
import * as THREE from 'three';
import { GLSL_NOISE } from './util.js';

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(), N3 = new THREE.Matrix3(), C = new THREE.Color();
const cache = new Map();
const geo = (key, make) => { let g = cache.get(key); if (!g) cache.set(key, g = make()); return g; };

export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.st = [new THREE.Matrix4()]; this.ao = 0; }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) {
    const m = new THREE.Matrix4().compose(V.set(x, y, z), Q.setFromEuler(EU.set(rx, ry, rz)), S.set(s, s, s));
    this.st.push(this.st[this.st.length - 1].clone().multiply(m)); return this;
  }
  pop() { this.st.pop(); return this; }
  add(g, color, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, colorTop) {
    M.compose(V.set(x, y, z), Q.setFromEuler(EU.set(rx, ry, rz)), S.set(sx, sy, sz)).premultiply(this.st[this.st.length - 1]);
    N3.getNormalMatrix(M);
    const P = g.attributes.position, N = g.attributes.normal, base = this.p.length / 3; C.set(color);
    const r = C.r, gr = C.g, b = C.b; let r2, g2, b2, y0, y1;
    if (colorTop) { C.set(colorTop); r2 = C.r; g2 = C.g; b2 = C.b; g.computeBoundingBox(); y0 = g.boundingBox.min.y; y1 = g.boundingBox.max.y; }
    for (let i = 0; i < P.count; i++) {
      V.fromBufferAttribute(P, i); const ly = V.y; V.applyMatrix4(M); this.p.push(V.x, V.y, V.z);
      const f = this.ao ? 1 - this.ao * Math.max(0, 1 - V.y / 1.1) : 1;
      if (colorTop) { const t = (ly - y0) / (y1 - y0); this.c.push((r + (r2 - r) * t) * f, (gr + (g2 - gr) * t) * f, (b + (b2 - b) * t) * f); }
      else this.c.push(r * f, gr * f, b * f);
      V.fromBufferAttribute(N, i).applyMatrix3(N3).normalize(); this.n.push(V.x, V.y, V.z);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.i.push(base + g.index.getX(i)); else for (let i = 0; i < P.count; i++) this.i.push(base + i);
    return this;
  }
  // box standing on y
  box(x, y, z, w, h, d, color, ry = 0, top) { return this.add(geo('b', () => new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0)), color, x, y, z, w, h, d, 0, ry, 0, top); }
  // tapered block (top is t times as wide)
  taper(x, y, z, w, h, d, t, color, ry = 0, top) {
    return this.add(geo('t' + t, () => { const g = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0).toNonIndexed(), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > .5) { p.setX(i, p.getX(i) * t); p.setZ(i, p.getZ(i) * t); } g.computeVertexNormals(); return g; }), color, x, y, z, w, h, d, 0, ry, 0, top);
  }
  cyl(x, y, z, r, h, color, t = 1, seg = 12, rx = 0, ry = 0, rz = 0, top) { return this.add(geo('c' + t + '_' + seg, () => new THREE.CylinderGeometry(t, 1, 1, seg).translate(0, .5, 0)), color, x, y, z, r, h, r, rx, ry, rz, top); }
  sph(x, y, z, r, color, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, top) { return this.add(geo('s', () => new THREE.SphereGeometry(1, 16, 12)), color, x, y, z, r * sx, r * sy, r * sz, rx, ry, rz, top); }
  dome(x, y, z, r, color, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) { return this.add(geo('d', () => new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2)), color, x, y, z, r * sx, r * sy, r * sz, rx, ry, rz); }
  tor(x, y, z, r, t, color, rx = Math.PI / 2, ry = 0, rz = 0, arc = 1, seg = 28) { return this.add(geo('o' + (t / r).toFixed(3) + '_' + arc + '_' + seg, () => new THREE.TorusGeometry(1, t / r, 8, seg, Math.PI * 2 * arc)), color, x, y, z, r, r, r, rx, ry, rz); }
  lathe(key, pts, x, y, z, s, color, ry = 0, top, seg = 16) { return this.add(geo('l' + key, () => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg)), color, x, y, z, s, s, s, 0, ry, 0, top); }
  geom(key, make, color, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0, top) { return this.add(geo(key, make), color, x, y, z, sx, sy, sz, rx, ry, rz, top); }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g;
  }
  mesh(mat, cast = true, receive = true) { const m = new THREE.Mesh(this.build(), mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
  get empty() { return !this.p.length; }
}

export function extrude(pts, depth, bevel = .04) {
  const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 6 });
  g.translate(0, 0, -depth / 2); return g;
}

export const mats = {};
export function initMaterials() {
  mats.prop = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, metalness: 0, envMapIntensity: .5 });
  mats.gloss = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .32, metalness: .15, envMapIntensity: 1 });
  mats.gold = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .28, metalness: .95, envMapIntensity: 1.5, emissive: 0xffa010, emissiveIntensity: .12 });
  mats.glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  mats.stone = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92, metalness: 0, envMapIntensity: .4 });
  mats.stone.onBeforeCompile = s => {
    s.vertexShader = 'varying vec3 vP; varying vec3 vNo;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vP=(modelMatrix*vec4(position,1.)).xyz; vNo=normalize(mat3(modelMatrix)*normal);');
    s.fragmentShader = 'varying vec3 vP; varying vec3 vNo;\n' + GLSL_NOISE + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 an=abs(vNo); float top=step(.7,an.y);
        vec2 uv = an.y>.7 ? vP.xz : (an.x>an.z ? vP.zy : vP.xy);
        vec2 bs = mix(vec2(1.05,.56), vec2(1.,1.), top); vec2 b=uv/bs; float row=floor(b.y); b.x+=mod(row,2.)*.5*(1.-top);
        vec2 id=floor(b), f=fract(b); vec2 w=fwidth(b)*1.1+.022;
        float ln = min(smoothstep(0.,w.x+.02,min(f.x,1.-f.x)*bs.x), smoothstep(0.,w.y+.02,min(f.y,1.-f.y)*bs.y));
        float v=h21(id+3.7); float nz=vn(uv*5.)*.6+vn(uv*17.)*.4;
        diffuseColor.rgb *= mix(.62,1.,ln)*(.88+.2*v)*(.86+.26*nz);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(1.12,1.02,.86), smoothstep(.6,.9,vn(uv*.7+id*.1))*.5);
        diffuseColor.rgb *= mix(1., smoothstep(-.35,.7,vP.y), .45*(1.-top)); }`);
  };
  mats.stone.customProgramCacheKey = () => 'stone';
}

// soft round sprite for glows and dust
export function dotTexture(kind = 'soft') {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  if (kind === 'soft') { g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); }
  else { g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.55, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); }
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
