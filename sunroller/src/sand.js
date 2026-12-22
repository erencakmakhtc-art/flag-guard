// The sand: a height field that is really dug, piled and slumped, plus the mesh that draws it.
import * as THREE from 'three';
import { clamp, fbm, noise2, GLSL_NOISE, withNoise } from './util.js';

export const CELL = 0.22;
const REPOSE = 0.26; // largest stable step between neighbouring cells
const FILLED = 0.05;

export class Sand {
  constructor(w, h, opts) {
    this.w = w; this.h = h;
    this.nx = Math.ceil(w / CELL) + 1; this.nz = Math.ceil(h / CELL) + 1;
    const n = this.nx * this.nz;
    this.x0 = -w / 2; this.z0 = -h / 2;
    this.H = new Float32Array(n);
    this.count = new Uint8Array(n);   // 1 = counts towards the mosaic
    this.half = new Uint16Array(n);
    this.left = 0; this.total = 1;
    this.dirty = null; this.wave = null;
    this.tex = new THREE.DataTexture(this.half, this.nx, this.nz, THREE.RedFormat, THREE.HalfFloatType);
    this.tex.minFilter = this.tex.magFilter = THREE.LinearFilter;
    this.tex.unpackAlignment = 2;
    this.buildMesh(opts);
  }
  fill(fn) { // fn(x,z) -> {h, count}
    const { nx, nz, H, count } = this; let t = 0;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, r = fn(this.x0 + i * CELL, this.z0 + j * CELL);
      H[k] = r.h; count[k] = r.count && r.h > FILLED ? 1 : 0; t += count[k];
    }
    this.total = Math.max(1, t); this.left = t;
    this.mark(0, 0, nx - 1, nz - 1);
    for (let k = 0; k < H.length; k++) this.half[k] = THREE.DataUtils.toHalfFloat(H[k]);
    this.tex.needsUpdate = true; this.dirty = null;
  }
  get cleared() { return 1 - this.left / this.total; }
  mark(a, b, c, d) {
    const D = this.dirty;
    if (!D) this.dirty = [a, b, c, d];
    else { if (a < D[0]) D[0] = a; if (b < D[1]) D[1] = b; if (c > D[2]) D[2] = c; if (d > D[3]) D[3] = d; }
  }
  heightAt(x, z) {
    const fx = clamp((x - this.x0) / CELL, 0, this.nx - 1.001), fz = clamp((z - this.z0) / CELL, 0, this.nz - 1.001);
    const i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * this.nx + i, H = this.H;
    return (H[k] * (1 - u) + H[k + 1] * u) * (1 - v) + (H[k + this.nx] * (1 - u) + H[k + this.nx + 1] * u) * v;
  }
  set(k, v) {
    if (v < .025) v = 0;
    if (this.count[k]) { const a = this.H[k] > FILLED, b = v > FILLED; if (a !== b) this.left += b ? 1 : -1; }
    this.H[k] = v;
  }
  range(x, z, r) {
    return [Math.max(0, Math.ceil((x - r - this.x0) / CELL)), Math.max(0, Math.ceil((z - r - this.z0) / CELL)),
      Math.min(this.nx - 1, Math.floor((x + r - this.x0) / CELL)), Math.min(this.nz - 1, Math.floor((z + r - this.z0) / CELL))];
  }
  // Scoop a bowl of radius R; returns the volume taken. keep = height left at the bottom.
  dig(x, z, R, berm = 0, keep = 0) {
    const [a, b, c, d] = this.range(x, z, R); if (a > c || b > d) return 0;
    let vol = 0; const { nx, H } = this, inner = R * .82;
    for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) {
      const dx = this.x0 + i * CELL - x, dz = this.z0 + j * CELL - z, dd = Math.sqrt(dx * dx + dz * dz);
      if (dd > R) continue;
      const t = keep + (dd < inner ? 0 : (dd - inner) * 1.15), k = j * nx + i, h = H[k];
      if (h > t) { vol += h - t; this.set(k, t); }
    }
    if (vol > 0) {
      vol *= CELL * CELL; this.mark(a, b, c, d);
      if (berm > 0) this.pile(x, z, R, vol * berm);
    }
    return vol;
  }
  // Push some sand onto the rim, but never onto floor that is already clean.
  pile(x, z, R, vol) {
    const R2 = R + .75, [a, b, c, d] = this.range(x, z, R2); if (a > c || b > d) return;
    const { nx, H } = this, list = this._l || (this._l = []); list.length = 0;
    for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) {
      const dx = this.x0 + i * CELL - x, dz = this.z0 + j * CELL - z, dd = dx * dx + dz * dz;
      if (dd > R * R && dd < R2 * R2 && H[j * nx + i] > .14 && H[j * nx + i] < 1.9) list.push(j * nx + i);
    }
    if (!list.length) return;
    const add = Math.min(.06, vol / (CELL * CELL) / list.length);
    for (const k of list) this.set(k, H[k] + add);
    this.mark(a, b, c, d); this.relax(a, b, c, d);
  }
  relax(a, b, c, d) {
    const { nx, H } = this;
    a = Math.max(1, a - 2); b = Math.max(1, b - 2); c = Math.min(nx - 2, c + 2); d = Math.min(this.nz - 2, d + 2);
    for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) {
      const k = j * nx + i, h = H[k]; if (h < REPOSE) continue;
      let lo = k + 1; if (H[k - 1] < H[lo]) lo = k - 1; if (H[k + nx] < H[lo]) lo = k + nx; if (H[k - nx] < H[lo]) lo = k - nx;
      const df = h - H[lo];
      if (df > REPOSE && H[lo] > .03) { const m = (df - REPOSE) * .45; this.set(k, h - m); this.set(lo, H[lo] + m); }
    }
    this.mark(a, b, c, d);
  }
  // Drop a loose heap (a ball that falls apart); also only where sand already lies.
  heap(x, z, r, vol) { this.pile(x, z, r * .2, vol); }
  // A ring that sweeps the last grains away.
  startWave(x, z) { this.wave = { x, z, r: 0 }; }
  updateWave(dt, onGrain) {
    const w = this.wave; if (!w) return;
    const r0 = w.r; w.r += dt * 26; const r1 = w.r, { nx, nz, H } = this;
    const [a, b, c, d] = this.range(w.x, w.z, r1); let any = false;
    for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) {
      const k = j * nx + i; if (!H[k]) continue;
      const x = this.x0 + i * CELL, z = this.z0 + j * CELL, dd = Math.hypot(x - w.x, z - w.z);
      if (dd < r1) { if (dd > r0 - 2 && Math.random() < .03) onGrain(x, z, H[k]); this.set(k, dd < r1 - 3 ? 0 : H[k] * .6); }
    }
    this.mark(a, b, c, d);
    if (r1 > this.w + this.h) this.wave = null;
  }
  flush(renderer) {
    const D = this.dirty; if (!D) return;
    const gl = renderer.getContext(), st = renderer.state, p = renderer.properties.get(this.tex);
    const { nx, H, half } = this, f = THREE.DataUtils.toHalfFloat;
    for (let j = D[1]; j <= D[3]; j++) for (let i = D[0]; i <= D[2]; i++) { const k = j * nx + i; half[k] = f(H[k]); }
    this.dirty = null;
    if (!p.__webglTexture || p.__version !== this.tex.version) return; // first full upload has not happened yet
    st.bindTexture(gl.TEXTURE_2D, p.__webglTexture);
    st.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); st.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    st.pixelStorei(gl.UNPACK_ALIGNMENT, 2); st.pixelStorei(gl.UNPACK_ROW_LENGTH, nx);
    st.pixelStorei(gl.UNPACK_SKIP_PIXELS, D[0]); st.pixelStorei(gl.UNPACK_SKIP_ROWS, D[1]);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, D[0], D[1], D[2] - D[0] + 1, D[3] - D[1] + 1, gl.RED, gl.HALF_FLOAT, half);
    st.pixelStorei(gl.UNPACK_ROW_LENGTH, 0); st.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0); st.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
  }
  buildMesh({ color, shade, glint }) {
    const { nx, nz } = this, pos = new Float32Array(nx * nz * 3);
    for (let j = 0, p = 0; j < nz; j++) for (let i = 0; i < nx; i++) { pos[p++] = this.x0 + i * CELL; pos[p++] = 0; pos[p++] = this.z0 + j * CELL; }
    const ix = new Uint32Array((nx - 1) * (nz - 1) * 6);
    for (let j = 0, p = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; ix[p++] = a; ix[p++] = c; ix[p++] = b; ix[p++] = b; ix[p++] = c; ix[p++] = d; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), this.w + this.h);
    const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this.uni = {
      tH: { value: this.tex }, uO: { value: new THREE.Vector4(this.x0, this.z0, 1 / (nx * CELL), 1 / (nz * CELL)) },
      uTx: { value: new THREE.Vector2(1 / nx, 1 / nz) }, cA: { value: new THREE.Color(color) }, cB: { value: new THREE.Color(shade) }, cG: { value: new THREE.Color(glint) },
      uTime: { value: 0 }, uSun: { value: new THREE.Vector4(0, 0, 1, 0) },
    };
    m.onBeforeCompile = s => {
      withNoise(s);
      Object.assign(s.uniforms, this.uni);
      const head = `uniform sampler2D tH; uniform vec4 uO; uniform vec2 uTx; varying vec3 vW;
        vec2 suv(vec2 p){ return (p-uO.xy)*uO.zw+uTx*.5; }\n`;
      s.vertexShader = head + s.vertexShader
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.,1.,0.);')
        .replace('#include <begin_vertex>', `vec3 transformed = position; float sh = texture2D(tH, suv(position.xz)).r;
          transformed.y = sh - .05; vW = transformed;`);
      s.fragmentShader = head + GLSL_NOISE + `uniform vec3 cA,cB,cG; uniform float uTime; uniform vec4 uSun; vec3 sN; float sH; float sAO;\n` + s.fragmentShader
        .replace('#include <color_fragment>', `
          vec2 q = suv(vW.xz); vec2 e = uTx;
          sH = texture2D(tH,q).r;
          float l1=texture2D(tH,q-vec2(e.x,0)).r, r1=texture2D(tH,q+vec2(e.x,0)).r, d1=texture2D(tH,q-vec2(0,e.y)).r, u1=texture2D(tH,q+vec2(0,e.y)).r;
          float far = texture2D(tH,q+e*vec2(4,3)).r+texture2D(tH,q+e*vec2(-4,3)).r+texture2D(tH,q+e*vec2(3,-4)).r+texture2D(tH,q+e*vec2(-3,-4)).r;
          float gr = h21(floor(vW.xz*34.));
          if (sH < .035 + .06*gr*vn(vW.xz*3.)) discard;
          sAO = clamp((far*.25 - sH)*.75, 0., .55);
          float w = vn(vW.xz*.55)*3.2; float rp = sin((vW.x*.55+vW.z*1.5)*2.6 + w*2.2);
          float flat_ = 1.-smoothstep(.05,.3,abs(r1-l1)+abs(u1-d1)); flat_ *= smoothstep(.2,.5,sH);
          float dr = cos((vW.x*.55+vW.z*1.5)*2.6 + w*2.2)*.16*flat_;
          sN = normalize(vec3((l1-r1)/.34 - dr*.35 + (h21(floor(vW.xz*22.))-.5)*.10, 1., (d1-u1)/.34 - dr + (h21(floor(vW.zx*22.)+7.)-.5)*.10));
          vec3 c = mix(cB, cA, clamp(.5 + rp*.13*flat_ + (vn(vW.xz*.42+3.)-.5)*.55 + (vn(vW.xz*1.7)-.5)*.3 + (gr-.5)*.13 + sH*.28 + (l1-r1)*.5 + (d1-u1)*.35, 0., 1.));
          c *= 1.-sAO; diffuseColor.rgb = c;`)
        .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix*vec4(sN,0.)).xyz);')
        .replace('#include <opaque_fragment>', `
          float sp = step(.9985, h21(floor(vW.xz*26.)+floor(vec2(dot(cameraPosition.xz,vec2(.6,.8)))*.9)));
          outgoingLight += cG*sp*.7;
          float sg = exp(-dot(vW.xz-uSun.xy, vW.xz-uSun.xy)/(uSun.z*uSun.z*7.))*uSun.w; outgoingLight += diffuseColor.rgb*vec3(1.,.62,.2)*sg*max(0.,sN.y*.5+.2+dot(normalize(vec3(uSun.x-vW.x,1.2,uSun.y-vW.z)),sN)*.7);
          #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'sand';
    this.mesh = new THREE.Mesh(g, m); this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.renderOrder = -2; // first, so the floor under it is skipped
  }
  dispose() { this.mesh.geometry.dispose(); this.mesh.material.dispose(); this.tex.dispose(); }
}

export function duneHeight(x, z, depth, seed) {
  const n = fbm(x * .11 + seed * 13.1, z * .11 + seed * 7.7), m = noise2(x * .33 + seed, z * .33);
  return Math.max(.16, depth * (.45 + n * 1.0 + (m - .5) * .25));
}
