// The pictures under the sand. Every motif is drawn in a -1..1 square; the floor shader turns the canvas into tiles.
import { TAU, rng } from './util.js';

const P2 = (x, pts, close = true) => { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); if (close) x.closePath(); };
const fs = (x, f, s, lw = .045) => { if (f) { x.fillStyle = f; x.fill(); } if (s) { x.strokeStyle = s; x.lineWidth = lw; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); } };
const circ = (x, cx, cy, r, f, s, lw) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); fs(x, f, s, lw); };
const ell = (x, cx, cy, a, b, rot, f, s, lw) => { x.beginPath(); x.ellipse(cx, cy, a, b, rot, 0, TAU); fs(x, f, s, lw); };
const path = (x, d, f, s, lw) => { const p = new Path2D(d); if (f) { x.fillStyle = f; x.fill(p); } if (s) { x.strokeStyle = s; x.lineWidth = lw || .045; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(p); } };
const mirror = (x, fn) => { fn(); x.save(); x.scale(-1, 1); fn(); x.restore(); };

function wing(x, p, len, h) { // feathered wing going right from the origin
  const rows = [[1, p.a], [.72, p.b], [.44, p.c]];
  rows.forEach(([k, c]) => {
    const n = Math.round(9 * k) + 2;
    for (let i = 0; i < n; i++) { const t = i / n, X = t * len * (.55 + .45 * k), w = len * .62 / n; const L = h * k * (1 - t * .45); path(x, `M${X} ${-h * .12 * (1 - t)} L${X + w * 1.6} ${-h * .1 * (1 - t)} L${X + w * 1.9} ${L * .8} Q${X + w * 1.2} ${L * 1.1} ${X + w * .4} ${L * .85} Z`, i % 2 ? c : shadeOf(c), p.ink, .018); }
  });
  path(x, `M0 ${-h * .2} Q${len * .5} ${-h * .34} ${len} ${-h * .02} L${len * .96} ${h * .1} Q${len * .5} ${-h * .1} 0 ${h * .06} Z`, p.gold, p.ink, .025);
}
const shadeOf = c => { const n = parseInt(c.slice(1), 16); const f = v => Math.min(255, Math.round(v * .78)); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };

export const MOTIF = {
  sun(x, p) {
    for (let i = 0; i < 16; i++) { x.save(); x.rotate(i / 16 * TAU); P2(x, [[-.1, -.56], [0, i % 2 ? -.98 : -.8], [.1, -.56]]); fs(x, i % 2 ? p.gold : p.c, p.ink, .025); x.restore(); }
    circ(x, 0, 0, .56, p.gold, p.ink, .04); circ(x, 0, 0, .42, null, p.c, .05);
    mirror(x, () => { path(x, 'M.08 -.1 Q.2 -.22 .32 -.1 Q.2 -.02 .08 -.1Z', p.paper, p.ink, .03); circ(x, .2, -.1, .045, p.ink); });
    path(x, 'M-.16 .16 Q0 .3 .16 .16', null, p.ink, .045); path(x, 'M0 -.05 L-.05 .08 L.05 .08', null, p.ink, .03);
  },
  wingedSun(x, p) {
    mirror(x, () => { x.save(); x.translate(.2, -.02); x.rotate(-.12); wing(x, p, .8, .42); x.restore(); path(x, 'M.2 .16 Q.36 .3 .3 .5 Q.24 .62 .36 .66', null, p.ink, .1); path(x, 'M.2 .16 Q.36 .3 .3 .5 Q.24 .62 .36 .66', null, p.b, .06); });
    circ(x, 0, 0, .3, p.c, p.ink, .04); circ(x, 0, 0, .19, p.gold);
  },
  eye(x, p) {
    path(x, 'M-.92 -.42 Q-.2 -.86 .86 -.42 L.82 -.3 Q-.2 -.68 -.86 -.28Z', p.a, p.ink, .03);
    path(x, 'M-.92 -.02 Q-.1 -.66 .88 -.02 Q-.05 .42 -.92 -.02Z', p.paper, p.ink, .06);
    circ(x, 0, -.06, .25, p.b, p.ink, .035); circ(x, 0, -.06, .11, p.ink); circ(x, -.06, -.13, .035, p.paper);
    path(x, 'M-.2 .2 L-.08 .22 Q-.1 .5 -.3 .86 L-.36 .84 Q-.22 .5 -.2 .2Z', p.a, p.ink, .03);
    path(x, 'M.1 .2 Q.26 .66 .66 .72 Q.94 .7 .92 .46 Q.88 .28 .7 .34 Q.6 .42 .7 .52 M.1 .2 Q.3 .7 .66 .72', null, p.ink, .13);
    path(x, 'M.1 .2 Q.26 .66 .66 .72 Q.94 .7 .92 .46 Q.88 .28 .7 .34 Q.6 .42 .7 .52', null, p.gold, .075);
  },
  ankh(x, p) {
    path(x, 'M-.12 -.02 Q-.46 -.5 -.3 -.76 Q0 -1.06 .3 -.76 Q.46 -.5 .12 -.02 L.62 -.1 L.62 .2 L.12 .12 L.18 .94 L-.18 .94 L-.12 .12 L-.62 .2 L-.62 -.1Z', p.gold, p.ink, .05);
    path(x, 'M0 -.18 Q-.26 -.5 -.17 -.66 Q0 -.84 .17 -.66 Q.26 -.5 0 -.18Z', p.a, p.ink, .035);
    circ(x, 0, .05, .08, p.c, p.ink, .025); circ(x, -.46, .05, .05, p.b); circ(x, .46, .05, .05, p.b); circ(x, 0, .7, .05, p.b);
  },
  scarab(x, p) {
    mirror(x, () => { x.save(); x.translate(.22, .02); x.rotate(-.5); wing(x, p, .82, .46); x.restore(); path(x, 'M.2 .5 L.5 .66 L.46 .9 M.2 -.34 L.44 -.52 L.34 -.8', null, p.ink, .06); });
    ell(x, 0, .26, .36, .5, 0, p.b, p.ink, .045); path(x, 'M0 -.18 L0 .75', null, p.ink, .035); mirror(x, () => path(x, 'M.1 -.1 Q.26 .2 .12 .62', null, p.gold, .035));
    path(x, 'M-.34 -.16 Q-.3 -.46 0 -.46 Q.3 -.46 .34 -.16 Q0 -.04 -.34 -.16Z', p.a, p.ink, .04); circ(x, 0, -.74, .22, p.c, p.ink, .04); circ(x, 0, -.74, .12, p.gold);
  },
  lotus(x, p) {
    path(x, 'M0 .3 Q-.04 .7 0 .98', null, p.ink, .1); path(x, 'M0 .3 Q-.04 .7 0 .98', null, p.b, .055);
    mirror(x, () => { path(x, 'M0 .4 Q.5 .34 .92 -.24 Q.5 -.12 .3 .1Z', p.a, p.ink, .03); path(x, 'M0 .4 Q.5 .1 .66 -.56 Q.3 -.4 .14 -.05Z', p.c, p.ink, .03); path(x, 'M0 .9 Q.4 .9 .62 .6 Q.3 .56 0 .9Z', p.b, p.ink, .03); });
    path(x, 'M0 .4 Q-.32 -.1 0 -.84 Q.32 -.1 0 .4Z', p.gold, p.ink, .035); path(x, 'M0 .28 Q-.12 0 0 -.4 Q.12 0 0 .28Z', p.c);
  },
  cat(x, p) {
    path(x, 'M.34 .84 Q.92 .8 .8 .3 Q.74 .1 .6 .2', null, p.ink, .15); path(x, 'M.34 .84 Q.92 .8 .8 .3 Q.74 .1 .6 .2', null, p.a, .09);
    path(x, 'M-.36 .92 Q-.44 .3 -.2 -.1 L.2 -.1 Q.52 .3 .4 .92Z', p.a, p.ink, .045); path(x, 'M-.12 .92 L-.12 .3 M.14 .92 L.14 .3', null, p.ink, .03);
    path(x, 'M-.36 -.42 L-.36 -.98 L-.12 -.74 L.12 -.74 L.36 -.98 L.36 -.42 Q.24 -.06 0 -.06 Q-.24 -.06 -.36 -.42Z', p.a, p.ink, .045);
    mirror(x, () => { path(x, 'M.08 -.42 Q.18 -.56 .3 -.44 Q.2 -.32 .08 -.42Z', p.gold, p.ink, .02); circ(x, .19, -.43, .04, p.ink); });
    path(x, 'M-.05 -.28 L.05 -.28 L0 -.22Z', p.c); path(x, 'M-.24 -.08 Q0 .08 .24 -.08 L.28 .1 Q0 .28 -.28 .1Z', p.gold, p.ink, .03); circ(x, 0, .16, .07, p.c, p.ink, .02);
  },
  cobra(x, p) {
    path(x, 'M-.1 .1 Q-.5 .5 -.1 .66 Q.5 .72 .74 .5 Q.92 .8 .5 .92 Q-.3 1.02 -.56 .7 Q-.76 .4 -.36 .1Z', p.b, p.ink, .045);
    path(x, 'M0 -.92 Q.5 -.8 .46 -.3 Q.4 .1 .12 .34 L-.22 .34 Q-.46 .1 -.46 -.3 Q-.46 -.8 0 -.92Z', p.b, p.ink, .045);
    path(x, 'M0 -.6 Q.2 -.5 .2 -.2 Q.16 .1 0 .32 Q-.2 .1 -.22 -.2 Q-.2 -.5 0 -.6Z', p.gold, p.ink, .03); for (let i = 0; i < 5; i++) path(x, `M${-.18 + i * .015} ${-.36 + i * .13} L${.17 - i * .015} ${-.36 + i * .13}`, null, p.c, .035);
    mirror(x, () => { circ(x, .13, -.72, .055, p.paper, p.ink, .02); circ(x, .13, -.72, .024, p.ink); circ(x, .32, -.36, .07, p.a, p.ink, .02); }); path(x, 'M0 -.6 L0 -.5 M0 -.5 L-.04 -.45 M0 -.5 L.04 -.45', null, p.c, .025);
  },
  boat(x, p) {
    path(x, 'M-.98 -.32 Q-.86 .3 -.4 .42 L.4 .42 Q.86 .3 .98 -.32 L.84 -.3 Q.72 .08 .36 .14 L-.36 .14 Q-.72 .08 -.84 -.3Z', p.gold, p.ink, .04); path(x, 'M-.6 .27 L.6 .27', null, p.c, .05);
    circ(x, 0, -.3, .36, p.c, p.ink, .04); circ(x, 0, -.3, .24, p.gold); mirror(x, () => { path(x, 'M.5 .12 L.5 -.2 L.62 -.36 L.7 -.16 L.6 .08Z', p.a, p.ink, .03); circ(x, .91, -.38, .09, p.b, p.ink, .025); });
    for (let j = 0; j < 3; j++) { x.beginPath(); for (let i = 0; i <= 40; i++) { const X = -.95 + i * .0475, Y = .56 + j * .15 + Math.sin(i * .8 + j) * .04; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } fs(x, null, j % 2 ? p.b : p.a, .06); }
  },
  pyramids(x, p) {
    circ(x, .1, -.42, .3, p.c, p.ink, .035); circ(x, .1, -.42, .2, p.gold);
    P2(x, [[-.98, .5], [-.45, -.34], [.08, .5]]); fs(x, p.gold, p.ink, .035); P2(x, [[-.45, -.34], [.08, .5], [-.3, .5]]); fs(x, p.c, p.ink, .03);
    P2(x, [[-.1, .5], [.45, -.12], [.98, .5]]); fs(x, p.paper, p.ink, .035); P2(x, [[.45, -.12], [.98, .5], [.6, .5]]); fs(x, p.a, p.ink, .03);
    path(x, 'M-1 .5 L1 .5 L1 .62 L-1 .62Z', p.b, p.ink, .03); path(x, 'M-1 .7 Q-.5 .8 0 .7 T1 .7', null, p.a, .06);
  },
  falcon(x, p) {
    path(x, 'M-.1 -.34 Q-.52 0 -.5 .5 Q-.46 .74 -.66 .98 L-.3 .86 Q.2 .86 .36 .4 Q.46 -.04 .24 -.34Z', p.paper, p.ink, .04);
    path(x, 'M-.14 -.24 Q-.56 .1 -.52 .52 Q-.5 .72 -.62 .9 Q-.04 .56 .02 .04 Q.02 -.14 -.14 -.24Z', p.a, p.ink, .035); for (let i = 0; i < 4; i++) path(x, `M${-.44 + i * .1} ${.56 - i * .06} Q${-.3 + i * .08} ${.3 - i * .05} ${-.14 + i * .03} ${.1 - i * .06}`, null, p.gold, .03);
    path(x, 'M-.18 -.34 Q-.24 -.72 .1 -.74 Q.36 -.72 .4 -.5 Q.5 -.46 .5 -.32 Q.4 -.38 .3 -.32 Q.1 -.22 -.18 -.34Z', p.a, p.ink, .04); circ(x, .14, -.52, .075, p.gold, p.ink, .025); circ(x, .14, -.52, .03, p.ink); path(x, 'M.12 -.44 Q.08 -.34 .16 -.28', null, p.ink, .04);
    path(x, 'M-.14 -.76 L-.2 -1 L.02 -.88 L.12 -1 L.24 -.76Z', p.c, p.ink, .03); path(x, 'M.02 .82 L.06 .98 M.16 .76 L.22 .96', null, p.gold, .06);
  },
  jackal(x, p) {
    path(x, 'M-.42 .96 L-.36 .1 L.36 .1 L.42 .96Z', p.c, p.ink, .04); for (let i = 0; i < 4; i++) path(x, `M-.38 ${.32 + i * .17} L.38 ${.32 + i * .17}`, null, p.gold, .05);
    path(x, 'M-.3 .1 L-.34 -.96 L-.1 -.5 L.06 -.98 L.16 -.46 L.76 -.1 L.72 .04 L.3 .06 L.26 .1Z', p.ink, p.gold, .035); path(x, 'M-.02 -.3 Q.08 -.4 .2 -.28 Q.08 -.22 -.02 -.3Z', p.gold); path(x, 'M-.4 .06 L.36 .06 L.4 .22 L-.44 .22Z', p.a, p.ink, .03);
  },
  serpent(x, p) {
    const d = 'M-.86 .5 Q-.5 .1 -.2 .5 T.4 .5 Q.86 .5 .8 .1 Q.7 -.2 .3 -.08 Q-.1 .06 -.4 -.12 Q-.8 -.4 -.4 -.66 Q-.1 -.8 .16 -.6';
    path(x, d, null, p.ink, .28); path(x, d, null, p.b, .2); x.setLineDash([.06, .1]); path(x, d, null, p.gold, .07); x.setLineDash([]);
    path(x, 'M.06 -.76 L.4 -.82 L.7 -.58 L.4 -.4 L.08 -.44Z', p.c, p.ink, .04); circ(x, .36, -.64, .06, p.gold, p.ink, .02); path(x, 'M.7 -.58 L.92 -.62 M.92 -.62 L1 -.7 M.92 -.62 L1 -.54', null, p.c, .035);
    circ(x, -.02, .22, .16, p.gold, p.ink, .03);
  },
  fish(x, p) {
    path(x, 'M-.62 0 Q-.1 -.62 .6 -.12 L.94 -.46 L.86 .02 L.94 .5 L.6 .14 Q-.1 .62 -.62 0Z', p.a, p.ink, .045); path(x, 'M-.3 -.26 Q-.14 0 -.3 .26', null, p.gold, .06); for (let i = 0; i < 3; i++) path(x, `M${-.06 + i * .2} ${-.26 + i * .05} Q${.06 + i * .2} 0 ${-.06 + i * .2} ${.26 - i * .05}`, null, p.b, .06);
    circ(x, -.42, -.05, .06, p.paper, p.ink, .02); circ(x, -.42, -.05, .025, p.ink); path(x, 'M-.1 -.4 Q.1 -.72 .3 -.36Z', p.c, p.ink, .03); path(x, 'M-.8 -.4 Q-.7 -.5 -.6 -.4 M-.9 -.6 Q-.8 -.7 -.7 -.6', null, p.b, .04);
  },
  palm(x, p) {
    path(x, 'M-.08 .96 Q.06 .3 -.02 -.24 L.1 -.24 Q.2 .3 .14 .96Z', p.gold, p.ink, .035); for (let i = 0; i < 5; i++) path(x, `M0 ${.8 - i * .2} L.12 ${.76 - i * .2}`, null, p.c, .035);
    for (const [a, l, c] of [[-2.9, .84, p.b], [-2.35, .8, p.a], [-1.75, .74, p.b], [-1.2, .74, p.a], [-.65, .8, p.b], [-.15, .84, p.a]]) { x.save(); x.translate(.04, -.28); x.rotate(a); path(x, `M0 0 Q${l * .5} -.24 ${l} .08 Q${l * .5} .08 0 0Z`, c, p.ink, .03); x.restore(); }
    mirror(x, () => circ(x, .1, -.2, .08, p.c, p.ink, .02));
  },
};

export function rosette(x, r, p, seed = 0) {
  const R = rng(seed * 97 + 5), n = 8 + (R() * 3 | 0) * 4, cs = [p.a, p.c, p.b];
  circ(x, 0, 0, r, p.paper, p.ink, r * .03); circ(x, 0, 0, r * .95, cs[seed % 3], p.ink, r * .02); circ(x, 0, 0, r * .84, p.gold); circ(x, 0, 0, r * .78, p.paper);
  for (let i = 0; i < n; i++) { x.save(); x.rotate(i / n * TAU); path(x, `M0 ${-r * .24} Q${r * 1.9 / n} ${-r * .55} 0 ${-r * .76} Q${-r * 1.9 / n} ${-r * .55} 0 ${-r * .24}Z`, cs[(i + seed) % 3], p.ink, r * .014); circ(x, 0, -r * .895, r * .035, p.paper); x.restore(); }
  circ(x, 0, 0, r * .24, p.gold, p.ink, r * .02); circ(x, 0, 0, r * .13, p.c);
}

// Paint the whole floor. L is a parsed level.
export function paintFloor(L, p) {
  const PX = Math.min(24, 2048 / Math.max(L.w, L.h)), c = document.createElement('canvas'); c.width = Math.round(L.w * PX); c.height = Math.round(L.h * PX);
  const x = c.getContext('2d'); x.scale(PX, PX); x.translate(L.w / 2, L.h / 2);
  x.fillStyle = p.a; x.fillRect(-L.w / 2, -L.h / 2, L.w, L.h);
  const S = 2, cell = (i, j) => [(i) * S - L.w / 2, (j) * S - L.h / 2];
  // the field is a night sky: deep tiles with a gold star in each, like the ceilings of the tombs
  const star = (r, f) => { x.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU - Math.PI / 2, q = k % 2 ? r * .36 : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fillStyle = f; x.fill(); };
  for (let j = 0; j < L.rows; j++) for (let i = 0; i < L.cols; i++) {
    const [X, Y] = cell(i, j); if ((i + j) % 2) { x.fillStyle = shadePaper(p.a, .74); x.fillRect(X, Y, S, S); }
    x.save(); x.translate(X + 1, Y + 1); star(.72, (i + j) % 2 ? p.gold : p.paper); circ(x, 0, 0, .15, p.c); x.restore();
  }
  // coloured border that follows the walls
  const open = (i, j) => i >= 0 && j >= 0 && i < L.cols && j < L.rows && !L.solidArt(i, j);
  for (let j = 0; j < L.rows; j++) for (let i = 0; i < L.cols; i++) if (open(i, j)) {
    const [X, Y] = cell(i, j), N = !open(i, j - 1), So = !open(i, j + 1), W = !open(i - 1, j), E = !open(i + 1, j), B = 1.4;
    const band = (a, b, w, h, hor) => {
      x.fillStyle = p.b; x.fillRect(a, b, w, h);
      x.fillStyle = p.gold; if (hor) { x.fillRect(a, b + .18, w, .16); x.fillRect(a, b + h - .34, w, .16); } else { x.fillRect(a + .18, b, .16, h); x.fillRect(a + w - .34, b, .16, h); }
      for (let k = 0; k < 2; k++) { x.save(); if (hor) x.translate(a + .5 + k, b + h / 2); else { x.translate(a + w / 2, b + .5 + k); x.rotate(Math.PI / 2); } path(x, 'M-.4 .3 L0 -.3 L.4 .3Z', k ? p.c : p.paper, null); x.restore(); }
    };
    if (N) band(X, Y, S, B, true); if (So) band(X, Y + S - B, S, B, true); if (W) band(X, Y, B, S, false); if (E) band(X + S - B, Y, B, S, false);
    const cor = (a, b) => { x.fillStyle = p.c; x.fillRect(a, b, B, B); x.fillStyle = p.gold; x.fillRect(a + .22, b + .22, B - .44, B - .44); circ(x, a + B / 2, b + B / 2, .3, p.a); };
    const nw = N && W || (!N && !W && !open(i - 1, j - 1)), ne = N && E || (!N && !E && !open(i + 1, j - 1)), sw = So && W || (!So && !W && !open(i - 1, j + 1)), se = So && E || (!So && !E && !open(i + 1, j + 1));
    if (nw) cor(X, Y); if (ne) cor(X + S - B, Y); if (sw) cor(X, Y + S - B); if (se) cor(X + S - B, Y + S - B);
  }
  // pictures
  const blocks = []; for (let j = 0; j < L.rows; j++) for (let i = 0; i < L.cols; i++) if (!open(i, j)) blocks.push([(i + .5) * S - L.w / 2, (j + .5) * S - L.h / 2]);
  const discs = [...L.altars.map(a => [a.x, a.z, a.need + 2]), ...(L.great ? [[L.great.x, L.great.z, 4.6]] : [])];
  const room = (X, Y) => { let d = 99; for (const [a, b] of blocks) d = Math.min(d, Math.hypot(Math.max(0, Math.abs(X - a) - 1), Math.max(0, Math.abs(Y - b) - 1)) - 1.3); for (const [a, b, r] of discs) d = Math.min(d, Math.hypot(X - a, Y - b) - r); return d; };
  for (const [name, ci, cj, size0, frame] of L.art || []) {
    let X = ci * S - L.w / 2, Y = cj * S - L.h / 2, size = size0; const need = size0 * (frame === 0 ? .8 : 1.22);
    if (!L.boss) { let best = -1e9, bx = X, by = Y; for (let a = -8; a <= 8; a += .5) for (let b = -8; b <= 8; b += .5) { const sc = Math.min(room(X + a, Y + b), need) - Math.hypot(a, b) * .12; if (sc > best) { best = sc; bx = X + a; by = Y + b; } } X = bx; Y = by; size = size0 * Math.min(1, Math.max(.35, room(X, Y) / need)); }
    x.save(); x.translate(X, Y);
    if (frame !== 0) {
      circ(x, 0, 0, size * 1.22, p.ink); circ(x, 0, 0, size * 1.19, p.gold); circ(x, 0, 0, size * 1.12, p.c);
      const n = Math.round(size * 7); for (let i = 0; i < n; i++) { x.save(); x.rotate(i / n * TAU); circ(x, 0, -size * 1.075, size * .03, i % 2 ? p.paper : p.gold); x.restore(); }
      circ(x, 0, 0, size * 1.03, p.gold); circ(x, 0, 0, size, p.paper); for (let i = 0; i < 24; i++) { x.save(); x.rotate(i / 24 * TAU); P2(x, [[0, 0], [-size * .066, -size * .98], [size * .066, -size * .98]]); fs(x, i % 2 ? shadePaper(p.paper, .9) : null); x.restore(); }
    }
    x.scale(size * .8, size * .8); MOTIF[name](x, p); x.restore();
  }
  L.altars.forEach((a, i) => { x.save(); x.translate(a.x, a.z); rosette(x, a.need + 1.9, p, i + L.index); x.restore(); });
  if (L.great) { x.save(); x.translate(L.great.x, L.great.z); for (let i = 0; i < 20; i++) { x.save(); x.rotate(i / 20 * TAU); P2(x, [[-.6, -3], [0, i % 2 ? -5.4 : -4.6], [.6, -3]]); fs(x, i % 2 ? p.gold : p.c, p.ink, .1); x.restore(); } rosette(x, 3.7, p, 1); x.restore(); }
  return { canvas: c, px: PX };
}
const shadePaper = (c, f) => { const n = parseInt(c.slice(1), 16); return `rgb(${(n >> 16) * f | 0},${(n >> 8 & 255) * f | 0},${(n & 255) * f | 0})`; };

// painted band for the walls
export function friezeCanvas(p) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = p.a; x.fillRect(0, 0, 512, 128); x.fillStyle = p.gold; x.fillRect(0, 0, 512, 10); x.fillRect(0, 118, 512, 10); x.fillStyle = p.c; x.fillRect(0, 14, 512, 7); x.fillRect(0, 107, 512, 7);
  ['eye', 'ankh', 'lotus', 'scarab', 'cat', 'sun', 'falcon', 'lotus'].forEach((m, i) => { x.save(); x.translate(32 + i * 64, 64); x.scale(30, 36); MOTIF[m](x, { ...p, a: p.paper, ink: p.ink }); x.restore(); });
  return c;
}
