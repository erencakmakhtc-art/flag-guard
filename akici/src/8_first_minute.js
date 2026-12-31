/* AKICI 2026-12-31 (Eren: "İkisini de hazırla"): two things for the first minute. 1 the training's block lesson asks for one blow met instead of three, and C blocks beside the right mouse button (the fall-off was
   largest there: many play on a laptop's touch pad). 2 a knight who falls in stage 1 gets up by himself where he lies, with 60% of his health and a moment in which nothing can hurt him: no death screen, no menu,
   the soldiers already beaten stay beaten. From stage 2 on a fall is a fall, as before. The statistics still count it as a fall (aa_death), and aa_getup says how often it happened. */
const GU = { t: 0, on: false, n: 0, LIE: 0.75, HP: 0.6,
  can: () => game.wave === 1 && started && !game.explore && !DEMO && !document.body.classList.contains('ktrun') && !Q.has('nogetup'),
  fall() { GU.on = true; GU.t = 0; GU.n++; game.down = true; game.rev = null; GU.log('aa_death'); GU.log('aa_getup', { n: GU.n }); },
  log(n, p) { try { const S = window.__aaStat; if (S) S.log(n, Object.assign({ stage: 1, stage_sec: Math.round((performance.now() - S.wT) / 1000), play_sec: S.play }, p || {})); } catch (e) {} },
  step(dt) { if (!GU.on) return; if (!game.down || !player.dead || game.over) { GU.on = false; return; } if ((GU.t += dt) < GU.LIE) return;
    GU.on = false; if (!revive(player, GU.HP)) { game.down = false; game.over = true; game.overT = 0; return; }
    const p = player; p.rise.d = 0.9; p.stag = 0.9; p.inv = 3; p.st = 100; fireTap = heavyTap = kickTap = dodgeTap = false;
    for (const e of enemies) { if (e.dead) continue; if (e.atk) cut(e); const dx = e.pos.x - p.pos.x, dz = e.pos.z - p.pos.z, d = Math.hypot(dx, dz) || 1; if (d < 4) { e.stag = Math.max(e.stag, 1.1); e.vel.x += dx / d * 5; e.vel.z += dz / d * 5; } }   /* those over him are thrown back a step */
    note('heart', 'BACK UP', '#ffe08a'); } };
