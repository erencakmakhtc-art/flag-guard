import * as THREE from 'three';
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const hyp = (x, y) => Math.sqrt(x * x + y * y);
export const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.random() * a.length | 0];
export function rng(seed) { // mulberry32
  let s = seed >>> 0;
  return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function hash2(x, y) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), u), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v);
}
export const fbm = (x, y) => noise2(x, y) * .55 + noise2(x * 2.1 + 7, y * 2.1 + 3) * .3 + noise2(x * 4.3 + 1, y * 4.3 + 9) * .15;
export const col = h => new THREE.Color(h);
export const ease = {
  outBack: t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  outCubic: t => 1 - Math.pow(1 - t, 3),
  inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
};
// GLSL noise shared by the sand, stone and floor shaders
export const GLSL_NOISE = `
uniform sampler2D tNz;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=p-i; return texture2D(tNz,(i+f*f*(3.-2.*f)+.5)/64.).r; }
`;
let nz; // value noise lives in a small texture: one fetch instead of four hashes
export function withNoise(s) { if (!nz) { const r = rng(77), d = new Uint8Array(4096); for (let i = 0; i < 4096; i++) d[i] = r() * 256; nz = new THREE.DataTexture(d, 64, 64, THREE.RedFormat); nz.wrapS = nz.wrapT = THREE.RepeatWrapping; nz.minFilter = nz.magFilter = THREE.LinearFilter; nz.needsUpdate = true; } s.uniforms.tNz = { value: nz }; }
