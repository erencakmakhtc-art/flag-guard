// Keyboard, mouse and touch.
export class Input {
  constructor(el, out) {
    this.o = out; this.k = {}; this.touch = false; this.last = 'key'; this.onPause = () => {}; this.onAny = () => {}; this.labels = { up: 'W', left: 'A', down: 'S', right: 'D' };
    navigator.keyboard?.getLayoutMap?.().then(m => { for (const [k, c] of [['up', 'KeyW'], ['left', 'KeyA'], ['down', 'KeyS'], ['right', 'KeyD']]) { const v = m.get(c); if (v) this.labels[k] = v.toUpperCase(); } }).catch(() => {});
    const MOVE = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'];
    addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; this.last = 'key'; if (MOVE.includes(e.code) || e.code === 'Space') e.preventDefault(); if (e.repeat) return; this.onAny(e); this.k[e.code] = 1; if (e.code === 'Space' || e.code === 'KeyJ') out.kick = true; if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyK' || e.code === 'KeyE') out.dash = true; if (e.code === 'KeyP') this.onPause(); });
    addEventListener('keyup', e => { this.k[e.code] = 0; }); addEventListener('blur', () => { this.k = {}; this.joy = null; });
    el.addEventListener('contextmenu', e => e.preventDefault());
    this.j = document.getElementById('joy'); this.jn = document.getElementById('nub');
    el.addEventListener('pointerdown', e => { this.onAny(e); if (e.pointerType === 'mouse') { this.last = 'key'; if (e.button === 0) out.kick = true; if (e.button === 2) out.dash = true; return; }
      this.setTouch(); if (!this.joy && e.clientX < innerWidth * .6) { this.joy = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; this.j.style.display = 'block'; this.j.style.left = e.clientX + 'px'; this.j.style.top = e.clientY + 'px'; this.jn.style.transform = ''; try { el.setPointerCapture(e.pointerId); } catch {} } else out.kick = true; });
    const mv = e => { const j = this.joy; if (!j || e.pointerId !== j.id) return; let x = e.clientX - j.x, y = e.clientY - j.y; const d = Math.hypot(x, y), M = 52; if (d > M * 1.6) { j.x += x * (1 - M * 1.6 / d); j.y += y * (1 - M * 1.6 / d); this.j.style.left = j.x + 'px'; this.j.style.top = j.y + 'px'; } const k = Math.min(1, d / M); j.dx = d ? x / d * k : 0; j.dy = d ? y / d * k : 0; this.jn.style.transform = `translate(${j.dx * 40}px,${j.dy * 40}px)`; };
    const up = e => { if (this.joy && e.pointerId === this.joy.id) { this.joy = null; this.j.style.display = 'none'; } }; el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    for (const [id, k] of [['bKick', 'kick'], ['bDash', 'dash']]) document.getElementById(id).addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (e.pointerType !== 'mouse') this.setTouch(); this.onAny(e); out[k] = true; });
  }
  setTouch() { if (!this.touch) { this.touch = true; document.body.classList.add('touch'); } this.last = 'touch'; }
  update() { const k = this.k; let x = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0), z = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0); if (this.joy) { x = this.joy.dx; z = this.joy.dy; } const d = Math.hypot(x, z); if (d > 1) { x /= d; z /= d; } this.o.x = x; this.o.z = z; }
  clear() { this.k = {}; this.joy = null; this.j.style.display = 'none'; this.o.x = this.o.z = 0; this.o.kick = this.o.dash = false; }
}
