/* AKICI 2026-12-29 (Eren: "ilk başta eğitim biter bitmez bir kart hediye verelim ... o dönen ilk kartımız var ya onu verelim"): the three face-down cards that first came after stage 8 come once the moment
   the first training is done (not when it is skipped). The fight stands still behind them and goes on where it was. The table after stage 8 stays as it is: SAVE.d.mile is not moved by the gift.
   GIFT.on: from the end of the training until a moment after the table closes, no death; the soldiers wait too (TUT.hold). */
const GIFT = { on: false, t: 0, st: 0,
  ask() { GIFT.on = true; GIFT.st = 1; GIFT.t = 0.9; TUT.hold = true; },
  end() { GIFT.on = false; GIFT.st = 0; TUT.hold = false; },
  back() { GIFT.st = 2; GIFT.t = 1.3; TUT.hold = true; },   /* the table is closed: the soldiers stand a moment longer, so the hands are back on the keys */
  tick() { if (!GIFT.on || game.chap || !started || !locked) return; if (game.over || game.chapQ) { GIFT.end(); return; }
    if ((GIFT.t -= 0.1) > 0) return; if (GIFT.st === 2) { GIFT.end(); return; }
    if (player.dead || game.down || portalHold() || KA.u.uKaOn.value) return;
    const o = cardOffer(); if (!o.length) { GIFT.end(); return; }
    for (const e of enemies) if (!e.dead && e.atk) cut(e);   /* no blow hangs in the air over the table */
    deal3(0, game.wave, o, { ph: game.phase, rt: game.restT }); } };
setInterval(GIFT.tick, 100);
{ const W = { tr: ['ANTRENMANI BİTİR, KART KAZAN', 'HEDİYEN: BİR KART SEÇ', '<b>{n}</b> ARTIK SENİN · <b>G</b> İLE KULLAN', '<b>{n}</b> ARTIK SENİN · <b>BÜYÜ</b> TUŞUYLA KULLAN'],
    es: ['TERMINA EL ENTRENAMIENTO Y GANA UNA CARTA', 'TU REGALO: ELIGE UNA CARTA', '<b>{n}</b> ES TUYA · ÚSALA CON <b>G</b>', '<b>{n}</b> ES TUYA · ÚSALA CON <b>HECHIZO</b>'],
    pt: ['TERMINE O TREINO E GANHE UMA CARTA', 'SEU PRESENTE: ESCOLHA UMA CARTA', '<b>{n}</b> É SUA · USE COM <b>G</b>', '<b>{n}</b> É SUA · USE COM <b>MAGIA</b>'],
    de: ['TRAINING BEENDEN, KARTE GEWINNEN', 'DEIN GESCHENK: WÄHLE EINE KARTE', '<b>{n}</b> GEHÖRT DIR · <b>G</b> SETZT SIE EIN', '<b>{n}</b> GEHÖRT DIR · <b>ZAUBER</b> SETZT SIE EIN'],
    fr: ["FINISSEZ L'ENTRAÎNEMENT, GAGNEZ UNE CARTE", 'VOTRE CADEAU : CHOISISSEZ UNE CARTE', "<b>{n}</b> EST À VOUS · <b>G</b> L'UTILISE", "<b>{n}</b> EST À VOUS · <b>SORT</b> L'UTILISE"] },
    K = ['FINISH THE TRAINING, WIN A CARD', 'YOUR GIFT: CHOOSE ONE CARD', '<b>{n}</b> IS YOURS · <b>G</b> USES IT', '<b>{n}</b> IS YOURS · <b>SPELL</b> USES IT'];
  for (const l in W) { const D = (window.L10N_DATA || {})[l]; if (!D) continue; D[K[0]] = W[l][0]; D[K[1]] = W[l][1]; const s = D.SPELL;
    for (const c in CARDS) { const n = CARDS[c][1], t = D[n] || n; for (const i of [2, 3]) D[K[i].replace('{n}', n)] = (i === 3 && s ? W[l][3].replace(/<b>[^<{]+<\/b>/, '<b>' + s + '</b>') : W[l][i]).replace('{n}', t); } } }
