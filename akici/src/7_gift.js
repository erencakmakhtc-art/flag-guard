/* AKICI 2026-12-29 (Eren: "ilk başta eğitim biter bitmez bir kart hediye verelim ... o dönen ilk kartımız var ya onu verelim"): the spinning card that first came after stage 8 comes once the moment
   the first training is done or skipped (06:58: "eğitimi atla deyince kartı vermedi ama"): one card, and it turns over by itself (06:49: "kart hızlıca açılsın kendisi açmasın"), so the mouse is never let go. The fight stands still behind them and goes on where it was. The table after stage 8 stays as it is: SAVE.d.mile is not moved by the gift.
   GIFT.on: from the end of the training until a moment after the table closes, no death; the soldiers wait too (TUT.hold). */
const GIFT = { on: false, t: 0, st: 0,
  ask() { GIFT.on = true; GIFT.st = 1; GIFT.t = 0.4; TUT.hold = true; },
  end() { GIFT.on = false; GIFT.st = 0; TUT.hold = false; },
  back() { GIFT.st = 2; GIFT.t = 1.3; TUT.hold = true; },   /* the table is closed: the soldiers stand a moment longer, so the hands are back on the keys */
  tick() { if (!GIFT.on || game.chap || !started || !locked) return; if (game.over || game.chapQ) { GIFT.end(); return; }
    if ((GIFT.t -= 0.1) > 0) return; if (GIFT.st === 2) { GIFT.end(); return; }
    if (player.dead || game.down || portalHold() || KA.u.uKaOn.value) return;
    const L = cardOffer(), o = [L.find(k => DMGK[k]) || L[0]]; if (!o[0]) { GIFT.end(); return; }   /* one that strikes, where the draw holds one */
    for (const e of enemies) if (!e.dead && e.atk) cut(e);   /* no blow hangs in the air over the table */
    deal3(0, game.wave, o, { ph: game.phase, rt: game.restT }); } };
setInterval(GIFT.tick, 100);
{ const W = { tr: ['ANTRENMAN SONU: HEDİYE KART', 'HEDİYE KARTIN', '<b>{n}</b> ARTIK SENİN · <b>G</b> İLE KULLAN', '<b>{n}</b> ARTIK SENİN · <b>BÜYÜ</b> TUŞUYLA KULLAN'],
    es: ['TRAS EL ENTRENAMIENTO: CARTA DE REGALO', 'TU CARTA DE REGALO', '<b>{n}</b> ES TUYA · ÚSALA CON <b>G</b>', '<b>{n}</b> ES TUYA · ÚSALA CON <b>HECHIZO</b>'],
    pt: ['DEPOIS DO TREINO: CARTA DE PRESENTE', 'SUA CARTA DE PRESENTE', '<b>{n}</b> É SUA · USE COM <b>G</b>', '<b>{n}</b> É SUA · USE COM <b>MAGIA</b>'],
    de: ['NACH DEM TRAINING: GESCHENKKARTE', 'DEINE GESCHENKKARTE', '<b>{n}</b> GEHÖRT DIR · <b>G</b> SETZT SIE EIN', '<b>{n}</b> GEHÖRT DIR · <b>ZAUBER</b> SETZT SIE EIN'],
    fr: ["APRÈS L'ENTRAÎNEMENT : CARTE CADEAU", 'VOTRE CARTE CADEAU', "<b>{n}</b> EST À VOUS · <b>G</b> L'UTILISE", "<b>{n}</b> EST À VOUS · <b>SORT</b> L'UTILISE"] },
    K = ['AFTER THE TRAINING: A GIFT CARD', 'YOUR GIFT CARD', '<b>{n}</b> IS YOURS · <b>G</b> USES IT', '<b>{n}</b> IS YOURS · <b>SPELL</b> USES IT'];
  for (const l in W) { const D = (window.L10N_DATA || {})[l]; if (!D) continue; D[K[0]] = W[l][0]; D[K[1]] = W[l][1]; const s = D.SPELL;
    for (const c in CARDS) { const n = CARDS[c][1], t = D[n] || n; for (const i of [2, 3]) D[K[i].replace('{n}', n)] = (i === 3 && s ? W[l][3].replace(/<b>[^<{]+<\/b>/, '<b>' + s + '</b>') : W[l][i]).replace('{n}', t); } } }
