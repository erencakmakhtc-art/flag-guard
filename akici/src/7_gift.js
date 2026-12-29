/* AKICI 2026-12-29 (Eren: "ilk başta eğitim biter bitmez bir kart hediye verelim ... o dönen ilk kartımız var ya onu verelim"; "hediye kartımız hani o dönen mor şeyler olacaktı"): the knight's first card, WHIRL, the
   purple turning cut, comes as a gift the moment the first training is done or skipped (06:58: "eğitimi atla deyince kartı vermedi ama"). One card, it turns over by itself (06:49: "kart hızlıca açılsın
   kendisi açmasın"), so the mouse is never let go. Until then its place at the bottom of the screen is empty and G does nothing (GIFT.w); it lands with a full bar, ready to use. The fight stands still
   behind the table and goes on where it was. The table after stage 8 stays as it is: SAVE.d.mile is not moved, and WHIRL is never written into the save (an empty hand is WHIRL). A knight who already holds
   another card gets no gift. GIFT.on: from the end of the training until a moment after the table closes, no death; the soldiers wait too (TUT.hold). */
const GIFT = { on: false, w: false, t: 0, st: 0,
  wait(v) { GIFT.w = v; document.body.classList.toggle('gwait', v); },
  begin() { if (slotCard() === 'whirl') GIFT.wait(true); },
  ask() { if (!GIFT.w) return; GIFT.on = true; GIFT.st = 1; GIFT.t = 0.4; TUT.hold = true; },
  end() { GIFT.on = false; GIFT.st = 0; TUT.hold = false; if (GIFT.w) GIFT.wait(false); },
  back() { GIFT.st = 2; GIFT.t = 1.3; TUT.hold = true; setTimeout(() => GIFT.wait(false), 40); },   /* the table is closed: the soldiers stand a moment longer, so the hands are back on the keys */
  tick() { if (GIFT.w) MAGIC.v = 0; if (!GIFT.on || game.chap || !started || !locked) return; if (game.over || game.chapQ) { GIFT.end(); return; }
    if ((GIFT.t -= 0.1) > 0) return; if (GIFT.st === 2) { GIFT.end(); return; }
    if (player.dead || game.down || portalHold() || KA.u.uKaOn.value) return;
    for (const e of enemies) if (!e.dead && e.atk) cut(e);   /* no blow hangs in the air over the table */
    deal3(0, game.wave, ['whirl'], { ph: game.phase, rt: game.restT }); } };
setInterval(GIFT.tick, 100);
{ const W = { tr: ['ANTRENMAN SONU: HEDİYE KART', 'HEDİYE KARTIN', '<b>{n}</b> ARTIK SENİN · <b>G</b> İLE KULLAN', '<b>{n}</b> ARTIK SENİN · <b>BÜYÜ</b> TUŞUYLA KULLAN'],
    es: ['TRAS EL ENTRENAMIENTO: CARTA DE REGALO', 'TU CARTA DE REGALO', '<b>{n}</b> ES TUYA · ÚSALA CON <b>G</b>', '<b>{n}</b> ES TUYA · ÚSALA CON <b>HECHIZO</b>'],
    pt: ['DEPOIS DO TREINO: CARTA DE PRESENTE', 'SUA CARTA DE PRESENTE', '<b>{n}</b> É SUA · USE COM <b>G</b>', '<b>{n}</b> É SUA · USE COM <b>MAGIA</b>'],
    de: ['NACH DEM TRAINING: GESCHENKKARTE', 'DEINE GESCHENKKARTE', '<b>{n}</b> GEHÖRT DIR · <b>G</b> SETZT SIE EIN', '<b>{n}</b> GEHÖRT DIR · <b>ZAUBER</b> SETZT SIE EIN'],
    fr: ["APRÈS L'ENTRAÎNEMENT : CARTE CADEAU", 'VOTRE CARTE CADEAU', "<b>{n}</b> EST À VOUS · <b>G</b> L'UTILISE", "<b>{n}</b> EST À VOUS · <b>SORT</b> L'UTILISE"] },
    K = ['AFTER THE TRAINING: A GIFT CARD', 'YOUR GIFT CARD', '<b>{n}</b> IS YOURS · <b>G</b> USES IT', '<b>{n}</b> IS YOURS · <b>SPELL</b> USES IT'];
  { const g = { tr: 'HEDİYE', es: 'REGALO', pt: 'PRESENTE', de: 'GESCHENK', fr: 'CADEAU' }; for (const l in g) { const D = (window.L10N_DATA || {})[l]; if (D) D.GIFT = g[l]; } }
  for (const l in W) { const D = (window.L10N_DATA || {})[l]; if (!D) continue; D[K[0]] = W[l][0]; D[K[1]] = W[l][1]; const s = D.SPELL;
    for (const c in CARDS) { const n = CARDS[c][1], t = D[n] || n; for (const i of [2, 3]) D[K[i].replace('{n}', n)] = (i === 3 && s ? W[l][3].replace(/<b>[^<{]+<\/b>/, '<b>' + s + '</b>') : W[l][i]).replace('{n}', t); } } }
