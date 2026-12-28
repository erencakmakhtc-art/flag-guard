// AKICI, OLD PHONES (2026-12-28, Eren: "mobilde eski telefonlarda biraz takılıyor"). A phone that cannot draw 60 pictures a second showed 40, then 25, then 50: that unevenness is what reads as a
// stutter. Here a phone that cannot hold 60 is held at an even 30, and only if that is still too much does it give up more, one step at a time and never back up in the same visit:
//   0: 60 a second.  1: an even 30, two shadows instead of three.  2: a few fewer pixels, the fighters farther off are posed every other picture, one full model near.  3: fewer pixels still, only the knight's shadow.
// The step is remembered for three days, so the next visit starts smooth; phones whose graphics chip is known to be old start at step 1.   ?ez=0..3 fixes a step, ?noez: off (the old way)
const EZ = (() => { const E = { on: TOUCH && !Q.has('noez'), lv: 0, fix: Q.has('ez'), s: 0, n: 0, k: 0, w: 0, log: [] }; if (!E.on) return E; if (E.fix) { E.lv = clamp(+Q.get('ez') || 0, 0, 3); return E; }
  if (/Mali-(4|T|G31|G51|G71|G72)|Adreno \(TM\) ([34]\d\d|50\d|51\d)|PowerVR (Rogue|SGX)/i.test(GPU.s)) E.lv = 1;
  try { const m = JSON.parse(localStorage.getItem('ka_ez') || 'null'); if (m && m.t > Date.now() - 2592e5 && m.lv > E.lv) E.lv = Math.min(3, m.lv | 0); } catch (e) { } return E; })();
function ezStep(ms) { const E = EZ; if (E.fix || E.lv >= 3 || !started || game.over || !(locked || NOLOCK) || ms > 120) { E.s = E.n = E.w = 0; return; } if (game.time < 4) return; E.s += ms; E.n++; if (ms > (E.lv ? 42 : 22)) E.w++; if (E.s < 2500) return;
  const avg = E.s / E.n, late = E.w / E.n; E.s = E.n = E.w = 0; E.k = late > 0.18 ? E.k + 1 : 0;   /* how many pictures came late, not the average: a single long one at the start of a fight says nothing about the phone */ if (E.k < 2) return; E.k = 0; E.lv++; E.log.push([E.lv, +avg.toFixed(1), +late.toFixed(2)]); try { localStorage.setItem('ka_ez', JSON.stringify({ lv: E.lv, t: Date.now() })); } catch (e) { } if (E.lv > 1) resize(); }
/* the left thumb: how far and where the stick is pushed (f: the share of a full walk) */
const STK = { on: false, x: 0, z: 0, f: 1 };
