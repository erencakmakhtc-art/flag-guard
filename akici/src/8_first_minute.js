/* AKICI 2026-12-31 (Eren: "İkisini de hazırla", then on the training "o zaman eğitimi düzeltme", "iki engelleme olsun": only the number of blocks changes, in build.py): a knight who falls in stage 1 gets up by himself where he lies, with 60% of his health and
   a moment in which nothing can hurt him: no death screen, no menu, the soldiers already beaten stay beaten. 2027-01-01 (Eren: "sadece 1 'i yap"): from stage 2 on he gets up the same way ONCE in a run. SAVE.d.up says the
   chance is used: it is kept with the place, so closing the page does not give it back; the death screen (the end of the run) and starting over do. Falls in stage 1 stay free and do not use it. The statistics still count it as a fall (aa_death), and
   aa_getup says how often it happened. */
const GU = { t: 0, on: false, last: false, n: 0, LIE: 0.75, HP: 0.6,
  can: () => (game.wave === 1 || (game.wave > 1 && !SAVE.d.up)) && started && !game.explore && !DEMO && !document.body.classList.contains('ktrun') && !Q.has('nogetup'),
  fall() { GU.last = game.wave > 1; if (GU.last) { SAVE.d.up = 1; SAVE.write(); } GU.on = true; GU.t = 0; GU.n++; game.down = true; game.rev = null; GU.log('aa_death'); GU.log('aa_getup', { n: GU.n, chance: GU.last ? 'run' : 'stage1' }); },
  log(n, p) { try { const S = window.__aaStat; if (S) S.log(n, Object.assign({ stage: Math.max(1, game.wave), stage_sec: Math.round((performance.now() - S.wT) / 1000), play_sec: S.play }, p || {})); } catch (e) {} },
  step(dt) { if (!GU.on) return; if (!game.down || !player.dead || game.over) { GU.on = false; return; } if ((GU.t += dt) < GU.LIE) return;
    GU.on = false; if (!revive(player, GU.HP)) { game.down = false; game.over = true; game.overT = 0; return; }
    const p = player; p.rise.d = 0.9; p.stag = 0.9; p.inv = 3; p.st = 100; fireTap = heavyTap = kickTap = dodgeTap = false;
    for (const e of enemies) { if (e.dead) continue; if (e.atk) cut(e); if (e.K && (e.K.huge || e.K.boss)) continue; const dx = e.pos.x - p.pos.x, dz = e.pos.z - p.pos.z, d = Math.hypot(dx, dz) || 1; if (d < 4) { e.stag = Math.max(e.stag, 1.1); e.vel.x += dx / d * 5; e.vel.z += dz / d * 5; } }   /* those over him are thrown back a step */
    if (GU.last) toast('BACK UP', 'LAST CHANCE', '#ffd23f', 2.2, 'big'); else note('heart', 'BACK UP', '#ffe08a'); } };
{ const g = { tr: 'SON ŞANSIN', es: 'ÚLTIMA OPORTUNIDAD', pt: 'ÚLTIMA CHANCE', de: 'LETZTE CHANCE', fr: 'DERNIÈRE CHANCE' }; for (const l in g) { const D = (window.L10N_DATA || {})[l]; if (D) D['LAST CHANCE'] = g[l]; } }
