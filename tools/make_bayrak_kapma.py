#!/usr/bin/env python3
"""Builds BAYRAK KAPMA, a game of its own, at bayrak-kapma/index.html from the arena game's index.html.
Eren, 2026-12-19: "gerçek bir büyük haritada olacak, sen neden taktın kaleye, bu başka bir oyun, kartları da kaldır,
gereksiz şeyleri kaldır". Earlier and still standing: 10 seconds in the flag's ring takes the flag, a plain map, smart
opponents, one map, its own link.
The arena game (index.html) and the first attempt (bayrak/) are not touched: every change below is made only in the copy.
The match and the land are in tools/bayrak_kapma.js. Usage: python3 tools/make_bayrak_kapma.py"""
import os, sys, json
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
bk_js = open(os.path.join(ROOT, 'tools', 'bayrak_kapma.js'), encoding='utf-8').read()

def rep(s, old, new, count=1):
    n = s.count(old)
    if n != count:
        sys.exit('make_bayrak_kapma: expected %d of %r, found %d' % (count, old[:90], n))
    return s.replace(old, new)

CSS = '''<style>/* BAYRAK KAPMA: what the arena game shows and this game does not need is taken off the screen (cards, stages, weapon names, the friends' list, raising the fallen) */
  body.bk #hot, body.bk #stg, body.bk #top, body.bk #hslots, body.bk #mpw, body.bk #team, body.bk #weap, body.bk #nowpn, body.bk #pick, body.bk #rais, body.bk #raisv, body.bk #tl, body.bk #savel, body.bk #ktb, body.bk #newg, body.bk #rvp, body.bk .tb[data-k=spl], body.bk #start .k .kg .kb:nth-child(3), body.bk #start .k .kg .kb:nth-child(4) p:nth-of-type(1) { display: none !important; }
  /* 2026-12-20 (Eren: "textleri kaldır, her yer dolu, oyuna odaklanmıyorum"): no words on the screen while you fight. The arena game's banners and side notes are off; the score is one slim strip at the top */
  body.bk #toast, body.bk #notes { display: none !important; }
  #bkb { left: 50%; top: 10px; transform: translateX(-50%); display: none; pointer-events: none; }
  body.bk.playing #bkb, body.bk #bkb.on { display: block; }
  #bkb .row { display: flex; align-items: center; gap: 14px; padding: 6px 14px; border-radius: 12px; background: linear-gradient(180deg, rgba(8,12,22,.52), rgba(8,12,22,.32)); box-shadow: 0 2px 10px rgba(0,0,0,.25), inset 0 0 0 1px rgba(255,255,255,.08); backdrop-filter: blur(3px); }
  #bkb .sd { display: flex; flex-direction: column; align-items: center; gap: 3px; min-width: 56px; }
  #bkb .sd b { font-size: 24px; line-height: 1; font-weight: 800; letter-spacing: 1px; text-shadow: 0 1px 2px rgba(0,0,0,.7); font-variant-numeric: tabular-nums; }
  #bkb .sd.bl b { color: #8cc0ff; } #bkb .sd.rd b { color: #ff9a8c; }
  #bkb .pg { display: block; width: 56px; height: 4px; border-radius: 2px; background: rgba(255,255,255,.14); overflow: hidden; }
  #bkb .pg i { display: block; height: 100%; width: 0; transition: width .4s; } #bkb .bl .pg i { background: #3c8cff; } #bkb .rd .pg i { background: #ff4a3a; margin-left: auto; }
  #bkfs { display: inline-flex; gap: 7px; align-items: center; }
  #bkb .fl { --o: rgba(255,255,255,.22); --c: rgba(255,255,255,.22); --p: 0; position: relative; width: 17px; height: 17px; border-radius: 50%; background: conic-gradient(var(--c) calc(var(--p) * 1turn), var(--o) 0); box-shadow: 0 0 0 2px rgba(255,255,255,.85), 0 1px 3px rgba(0,0,0,.5); transition: transform .2s; }
  #bkb .fl.hill::after { content: ''; position: absolute; left: 50%; top: -8px; margin-left: -4px; border: 4px solid transparent; border-bottom: 5px solid rgba(255,255,255,.85); border-top: 0; }
  #bkb .fl.me { transform: scale(1.3); box-shadow: 0 0 0 2px #ffd23f, 0 0 8px rgba(255,210,63,.7); }
  #bkb .fl.fight { animation: bkF .5s ease-in-out infinite alternate; } @keyframes bkF { to { box-shadow: 0 0 0 2px #ffd23f, 0 0 10px rgba(255,210,63,.9); } }
  #bkb .fl.pop { animation: bkP .6s ease-out; } @keyframes bkP { 0% { transform: scale(1.9); } 100% { transform: scale(1); } }
  #bkdot { position: fixed; left: 50%; top: 50%; width: 4px; height: 4px; margin: -2px 0 0 -2px; border-radius: 50%; background: rgba(255,255,255,.85); box-shadow: 0 0 0 1px rgba(0,0,0,.45); pointer-events: none; z-index: 4; display: none; } body.bkfp #bkdot { display: block; }
  #bkr { left: 50%; top: 62%; transform: translate(-50%, -50%); width: 54px; height: 54px; line-height: 54px; border-radius: 50%; font-size: 26px; font-weight: 800; text-align: center; display: none; color: #fff; background: rgba(8,12,22,.45); box-shadow: inset 0 0 0 2px rgba(255,255,255,.35); text-shadow: 0 1px 3px rgba(0,0,0,.7); }
  #bkr.on { display: block; }
  #bkmm { position: fixed; right: 12px; top: 12px; width: 132px; height: 132px; z-index: 4; pointer-events: none; display: none; opacity: .92; }
  body.bk:has(#bkb.on) #bkmm { display: block; }
  #bkfull { position: fixed; left: 12px; top: 12px; z-index: 70; width: 40px; height: 40px; padding: 8px; border: 0; border-radius: 10px; background: rgba(8,12,22,.45); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); cursor: pointer; pointer-events: auto; display: none; }
  body.bk #bkfull { display: block; } #bkfull svg { width: 100%; height: 100%; display: block; } #bkfull .x { display: none; } #bkfull.on .o { display: none; } #bkfull.on .x { display: inline; } #bkfull:hover { background: rgba(8,12,22,.7); }
  @media (max-width: 760px), (max-height: 480px) { #bkb { top: 4px; } #bkb .row { gap: 9px; padding: 4px 10px; } #bkb .sd b { font-size: 18px; } #bkb .sd, #bkb .pg { min-width: 40px; width: 40px; } #bkb .fl { width: 13px; height: 13px; } #bkfs { gap: 5px; } #bkmm { width: 96px; height: 96px; right: 6px; top: 6px; } #bkfull { left: 6px; top: 6px; width: 34px; height: 34px; padding: 7px; } }
</style>'''

HTML = ('<div id="bkb" class="hud"><div class="row"><div class="sd bl"><b id="bksb">0</b><i class="pg"><i id="bkgb"></i></i></div>'
        '<span id="bkfs"><i class="fl hill"></i><i class="fl hill"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i></span>'
        '<div class="sd rd"><b id="bksr">0</b><i class="pg"><i id="bkgr"></i></i></div></div></div><div id="bkr" class="hud"></div><canvas id="bkmm" width="264" height="264"></canvas><i id="bkdot"></i>'
        '<button id="bkfull" aria-label="Full screen"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><g class="o"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></g><g class="x"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></g></svg></button>\n')

TR = {
    'CAPTURE THE FLAG': 'BAYRAK KAPMA', 'TWO ARMIES. SIX FLAGS.': 'İKİ ORDU. ALTI BAYRAK.',
    "Two armies, six flags, two hills. Your soldiers follow you: stand in a flag's ring to take it, and the more of you in it, the faster it falls. Every flag you hold scores: first to 100 wins.": 'İki ordu, altı bayrak, iki tepe. Askerlerin peşinden gelir: bir bayrağın halkasına gir ve al, halkada ne kadar çok kişi olursanız o kadar çabuk düşer. Elindeki her bayrak puan kazandırır: 100 puana ilk ulaşan kazanır.',
    'BLUE': 'MAVİ', 'RED': 'KIRMIZI', 'CONTESTED': 'ÇEKİŞME VAR', 'CAPTURING THE FLAG': 'BAYRAĞI ALIYORUZ', 'THEY ARE TAKING THE FLAG': 'BAYRAĞI ALIYORLAR',
    'THE FLAG IS OURS': 'BAYRAK BİZDE', 'THE FLAG IS THEIRS': 'BAYRAK ONLARDA', 'TAKE THE FLAG': 'BAYRAĞI AL', 'FIRST TO # WINS': '# PUANA İLK ULAŞAN KAZANIR',
    'BACK IN #': '# SANİYE SONRA DÖNÜYORSUN', 'WE TOOK THE FLAG': 'BAYRAĞI ALDIK', 'THEY TOOK THE FLAG': 'BAYRAĞI ALDILAR', 'VICTORY': 'ZAFER', 'DEFEAT': 'YENİLGİ', 'PLAY AGAIN': 'TEKRAR OYNA',
    'BLUE <b>#</b> · RED <b>#</b>': 'MAVİ <b>#</b> · KIRMIZI <b>#</b>', 'DEFEATED <b>#</b>': 'YENİLEN <b>#</b>', 'DEFEATED <b>#</b> · FLAG TAKEN <b>#</b> · FALLEN <b>#</b>': 'YENİLEN <b>#</b> · BAYRAK ALMA <b>#</b> · DÜŞME <b>#</b>',
    'FLAG TAKEN': 'BAYRAK ALINDI', 'THEY TOOK A FLAG': 'BİR BAYRAĞI ALDILAR', 'THEY NEED 20 POINTS': 'ONLARA 20 PUAN KALDI', 'TAKE THE FLAGS': 'BAYRAKLARI AL', 'THE TWO HILLS': 'İKİ TEPE', 'SIX FLAGS, TWO CAMPS': 'ALTI BAYRAK, İKİ KAMP',
    'THE CAMP FIRE MENDS YOU': 'KAMP ATEŞİ SENİ İYİLEŞTİRİYOR', 'HEALING DRAUGHT': 'ŞİFA İKSİRİ', 'THE MOUNTAIN': 'DAĞ',
}

# THE MOUNTAIN is put on in the vertex shader (see bkH in tools/bayrak_kapma.js; BK_GLSL is its twin and the two must stay the same): every vertex of everything is lifted by the
# height of the ground under it, in three's own shaders (project_vertex, worldpos_vertex, the sprite) and in the arena game's own (every modelViewMatrix * vec4(...) is rewritten as it is compiled).
# The camera is really up on the mountain while everything's own bounds are still on flat ground, so three's "is it in view" test would throw away what is in view: it is switched off (the scene is small).
BK_GLSL = "float bkSm(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); } float bkHill(vec2 p, float ph) { float d = length(p); float a = d > 0.001 ? atan(p.x, p.y) : 0.0; return 12.0 * (1.0 - bkSm(9.0, 30.0, d / (1.0 + 0.07 * sin(3.0 * a + ph)))); } float bkH(vec2 p) { float r = length(p); float t = r > 0.001 ? atan(p.x, p.y) : 0.0; return bkHill(p + vec2(40.0, 0.0), 0.6) + bkHill(p - vec2(40.0, 0.0), 2.1) + (4.5 + 3.0 * sin(4.0 * t + 1.3)) * bkSm(100.0, 150.0, r) + (40.0 + 24.0 * sin(3.0 * t + 1.0) + 14.0 * sin(7.0 * t + 2.3) + 34.0 * (1.0 - abs(sin(2.0 * t + 0.4)))) * bkSm(210.0, 470.0, r); } vec4 bkW(vec4 w) { w.y += bkH(w.xz); return w; }"
WARP = """if (BK.on) { const G = '""" + BK_GLSL + """\\n', C = THREE.ShaderChunk, one = (k, a, b) => { if (!C[k].includes(a)) console.warn('bk: shader piece not found', k); C[k] = C[k].replace(a, b); };
  C.common = G + C.common; one('project_vertex', 'mvPosition = modelViewMatrix * mvPosition;', 'mvPosition = viewMatrix * bkW(modelMatrix * mvPosition);'); one('worldpos_vertex', 'worldPosition = modelMatrix * worldPosition;', 'worldPosition = bkW(modelMatrix * worldPosition);');
  { const S = THREE.ShaderLib.sprite, a = 'vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );'; if (!S.vertexShader.includes(a)) console.warn('bk: sprite shader piece not found'); S.vertexShader = S.vertexShader.replace(a, 'vec4 mvPosition = viewMatrix * bkW(modelMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ));'); }
  const fix = src => { if (src.includes('bkW(')) return src; const re = /modelViewMatrix\\s*\\*\\s*(instanceMatrix\\s*\\*\\s*)?vec4\\s*\\(/g; let out = '', i = 0, m; while ((m = re.exec(src))) { let d = 1, j = re.lastIndex; while (j < src.length && d) { const c = src[j++]; if (c === '(') d++; else if (c === ')') d--; } out += src.slice(i, m.index) + 'viewMatrix * bkW(modelMatrix * ' + (m[1] || '') + 'vec4(' + src.slice(re.lastIndex, j) + ')'; i = j; re.lastIndex = j; } if (!i) return src; out += src.slice(i); return out.includes('#include <common>') ? out : G + out; };
  THREE.ShaderMaterial.prototype.onBeforeCompile = function (sh) { if (!this.isRawShaderMaterial) sh.vertexShader = fix(sh.vertexShader); };
  THREE.Frustum.prototype.intersectsObject = THREE.Frustum.prototype.intersectsSprite = THREE.Frustum.prototype.intersectsSphere = THREE.Frustum.prototype.intersectsBox = () => true; }"""

out = src
# its own page: files from the root, its own name, its own words, and the game switched on before anything runs
out = rep(out, '<head>', '<head><base href="../"><meta name="robots" content="noindex"><script>window.BK_MODE = 1;</script>')
out = rep(out, '<title>Absurd Arena</title>', '<title>Bayrak Kapma</title>')
out = rep(out, '<script src="assets/l10n-data.js"></script><script src="assets/l10n.js"></script>',
          '<script src="assets/l10n-data.js"></script><script>(function () { var T = (window.L10N_DATA = window.L10N_DATA || {}).tr = window.L10N_DATA.tr || {}, M = '
          + json.dumps(TR, ensure_ascii=False) + '; for (var k in M) if (!(k in T)) T[k] = M[k]; })();</script><script src="assets/l10n.js"></script>')
out = rep(out, '</head>', CSS + '\n</head>')
out = rep(out, '<body>', '<body class="bk">')
out = rep(out, '<h1>ABSURD ARENA</h1>', '<h1>CAPTURE THE FLAG</h1>', 2)
out = rep(out, '<h1>ABSURD<br>ARENA</h1>', '<h1>CAPTURE<br>THE FLAG</h1>')
out = rep(out, 'THE CROWD WANTS A SHOW.', 'TWO ARMIES. SIX FLAGS.')
out = rep(out, 'One knight, one weapon. Climb as far as you can: a fall takes you back to the start of that stage.',
          "Two armies, six flags, two hills. Your soldiers follow you: stand in a flag's ring to take it, and the more of you in it, the faster it falls. Every flag you hold scores: first to 100 wins.")
out = rep(out, '<div id="top" class="hud">', HTML + '<div id="top" class="hud">')
# no first-visit training and no stage lessons: the match starts from the menu
out = rep(out, "if (+Q.get('demo') || Q.has('wave') || Q.has('menu') || menu || done || Q.has('notut')) return;",
          "if (window.BK_MODE || +Q.get('demo') || Q.has('wave') || Q.has('menu') || menu || done || Q.has('notut')) return;")
out = rep(out, "const done0 = () => { try {", "const done0 = () => { if (BK.on) return true; try {")
out = rep(out, "if (!R.on) { if (!fresh || portalHold()", "if (!R.on) { if (BK.on || !fresh || portalHold()")
# the game's settings, first thing in the module (the first reset() runs before the code at the end of the script is reached)
out = rep(out, '<script type="module">', "<script type=\"module\">\nconst BK = { on: !!window.BK_MODE, R: 4.5, CAP: 6, CAPR: 8, WIN: 100, RATE: 0.15, HX: 40, FL: [[-40, 0], [40, 0], [-30, 48], [30, 48], [-30, -48], [30, -48]], LV: 7, ALV: 1, AHP: 0.9, ADM: 0.7, FHP: 1.0, FDM: 1.0, BZ: 82, ALLIES: 14, RESP: { p: 6, a: 9, e: 9 }, TEAM: ['soldier', 'soldier', 'brute', 'ninja', 'soldier', 'brute', 'soldier', 'soldier', 'soldier', 'ninja', 'soldier', 'brute', 'soldier', 'soldier', 'soldier', 'brute', 'soldier', 'soldier'], own: 0, cap: 0, prog: 0, sb: 0, sr: 0, q: [], pT: 0, think: 0, end: 0, hk: '', g: null, col: null, tN: new Map(), tm: {} };   /* BAYRAK KAPMA: the match and its land are the block at the end of this script */\n" + WARP)
# the land: a valley 62 m to its edge in place of the 24 m ring, built by bkMapBuild; nothing of the arena (walls, stands, gates, crowd) is built
out = rep(out, "const ARENA = 24,", "const ARENA = window.BK_MODE ? 98 : 24,")
out = rep(out, "B.arena(); if (DRESS[id]) DRESS[id](); else if (TH.x) DRESSX(); if (TH.wx) weather(TH.wx);",
          "if (BK.on) bkMapBuild(); else { B.arena(); if (DRESS[id]) DRESS[id](); else if (TH.x) DRESSX(); if (TH.wx) weather(TH.wx); }")
out = rep(out, "const XQS = Object.keys(REG).filter(k => REG[k].x);",
          "if (window.BK_MODE) REG.vadi = Object.assign({}, REG.arena, { name: 'THE TWO HILLS', sub: 'SIX FLAGS, TWO CAMPS', dust: 0x9a8a5a, look: { hs: 0xcfe2ff, hg: 0x74834a, hi: 1.0, sc: 0xffe6bc, si: 2.9, fog: 0xcfe0ee, fn: 110, ff: 720, bg: 0xcfe0ee, ex: 1.0, dome: 0xffffff, env: 1 } });\n"
          "const XQS = Object.keys(REG).filter(k => REG[k].x);")
out = rep(out, "arenaOf = w => ARENAS[", "arenaOf = w => BK.on ? 'vadi' : ARENAS[")
out = rep(out, "\nsetMap('arena');", "\nsetMap(window.BK_MODE ? 'vadi' : 'arena');")
# the arena game thins every model above 3 thousand triangles; this land's own sheets (ground, camps, trees) are built light already and are left as they are
out = rep(out, "if (!m.isMesh || m.isBatchedMesh", "if (!m.isMesh || m.userData.bk || m.isBatchedMesh")
out = rep(out, "okMesh = m => m.isMesh && !m.isBatchedMesh", "okMesh = m => m.isMesh && !m.userData.bk && !m.isBatchedMesh")
# the arena's change-of-land show (columns of light, the ground turning) has no place here
out = rep(out, "function landIn(wait = 0) { if (!started ||", "function landIn(wait = 0) { if (BK.on || !started ||")
# the opening menu's two cameras (the knights, and the land behind them) stand on the mountain top
out = rep(out, "C.position.set(sx + 0.15 * Math.sin(MENU.t * 0.25), 1.05, 5.5); C.lookAt(sx, 0.78, 0);", "C.position.set(sx + 0.15 * Math.sin(MENU.t * 0.25), 1.05, 5.5); C.lookAt(sx, 0.78, 0); if (BK.on) { const hh = bkH(0, 0); C.position.y += hh; C.lookAt(sx, 0.78 + hh, 0); }")
out = rep(out, "B.position.set(Math.sin(an) * MENU.rad, MENU.hgt, Math.cos(an) * MENU.rad); B.lookAt(0, MENU.look, 0);", "B.position.set(Math.sin(an) * MENU.rad, MENU.hgt, Math.cos(an) * MENU.rad); B.lookAt(0, MENU.look, 0); if (BK.on) { const hh = bkH(0, 0); B.position.y += hh; B.lookAt(0, MENU.look + hh, 0); }", 2)
# nothing is kept between visits and nothing of the arena game's kept climb is read or written
out = rep(out, "on: (!DEMO || Q.has('save')) && !Q.has('wave') && !Q.has('nosave')", "on: !window.BK_MODE && (!DEMO || Q.has('save')) && !Q.has('wave') && !Q.has('nosave')")
# the waves give way to the match
out = rep(out, "if (game.over || !started || Q.has('solo') || game.explore) return; preStep(dt);",
          "if (game.over || !started || Q.has('solo') || game.explore) return; preStep(dt); if (BK.on) { bkStep(dt); return; }")
# a fall is a wait at the camp, not the end; a fallen friend or foe comes back at his camp
out = rep(out, "  if (T.isPlayer) { game.over = true; game.overT = 0; game.goneT = -1; SAVE.fell(",
          "  if (T.isPlayer && BK.on) bkDown(T);\n  else if (T.isPlayer) { game.over = true; game.overT = 0; game.goneT = -1; SAVE.fell(")
out = rep(out, "  else if (T.ally) { note('down', 'ALLY DOWN'", "  else if (T.ally) { if (BK.on) bkQ(T); note('down', 'ALLY DOWN'")
out = rep(out, "  else { game.kills++; T.tok = false;", "  else { if (BK.on) bkQ(T); game.kills++; T.tok = false;")
# every match starts fresh; no opening race for the weapons
out = rep(out, "function begin(from) { START = Math.max(1, from ?? SAVE.cont());", "function begin(from) { START = BK.on ? 1 : Math.max(1, from ?? SAVE.cont());")
out = rep(out, "if (PORTAL_ON && game.wave === 0 && !game.explore", "if (!BK.on && PORTAL_ON && game.wave === 0 && !game.explore")
out = rep(out, "if (START > 1 && !Q.has('wave') && !game.explore) kit(START);", "if (START > 1 && !BK.on && !Q.has('wave') && !game.explore) kit(START); if (BK.on) bkStart();")
out = rep(out, "{ const id = arenaOf(+Q.get('wave') || SAVE.cont()); if (id !== mapId) setMap(id); }   /* a kept climb", "{ const id = arenaOf(BK.on ? 1 : +Q.get('wave') || SAVE.cont()); if (id !== mapId) setMap(id); }   /* a kept climb")
# no cards: the card key does nothing (the bar is kept empty in bkStep and its place on the screen is hidden)
out = rep(out, "if (spellTap) { spellTap = false;", "if (BK.on) spellTap = false; if (spellTap) { spellTap = false;")
# both sides walk to where their side's thinking sends them before they fight; a friend fights whom his side picked for him
out = rep(out, "  const p = E.foe && !E.foe.dead ? E.foe : player; E.stag = Math.max(0, E.stag - dt);",
          "  if (BK.on && !E.ally && bkWalk(E, dt)) return;\n  const p = E.foe && !E.foe.dead ? E.foe : player; E.stag = Math.max(0, E.stag - dt);")
out = rep(out, "  if (H && A.foe && !A.foe.dead && A.foe.pos.distanceTo(p.pos) > 8.5",
          "  if (BK.on && !H && bkWalk(A, dt)) return;\n  if (H && A.foe && !A.foe.dead && A.foe.pos.distanceTo(p.pos) > 8.5")
out = rep(out, "for (const e of enemies) { if (e.dead || e.race) continue; const dK = e.pos.distanceTo(p.pos);",
          "for (const e of enemies) { if (e.dead || e.race) continue; if (BK.on && !H && e.pos.distanceTo(A.pos) > 9) continue; const dK = e.pos.distanceTo(p.pos);")
# trees, rocks, tents, walls and the pond are solid
out = rep(out, "for (const F of all) if (!F.dead) poseBody(F, dt);", "if (BK.on) bkCollide(all); for (const F of all) if (!F.dead) poseBody(F, dt);")
# the end screen and the menu line
out = rep(out, "function overUI() {", "function overUI() { if (BK.on) { bkOver(); return; }")
out = rep(out, "el('startp').innerHTML = c > 1 ? 'CLICK TO CONTINUE · STAGE ' + c : 'CLICK TO PLAY';",
          "el('startp').innerHTML = BK.on ? 'CLICK TO PLAY' : c > 1 ? 'CLICK TO CONTINUE · STAGE ' + c : 'CLICK TO PLAY';")
out = rep(out, "el('newg').style.display = c > 1 ? '' : 'none';", "el('newg').style.display = c > 1 && !BK.on ? '' : 'none';")
out = rep(out, "document.body.classList.toggle('cont0', !started && c > 1);", "document.body.classList.toggle('cont0', !started && c > 1 && !BK.on);")
# the scoreboard and the little map are drawn with the rest of the screen
out = rep(out, "const fovWant = (Math.hypot(p.vel.x, p.vel.z) > 5.5 ? 66 : 60) - 8 * bowK;", "const fovWant = (Math.hypot(p.vel.x, p.vel.z) > 5.5 ? 66 : 60) + (BK.on && BK.fp && !p.dead ? 12 : 0) - 8 * bowK;")
out = rep(out, "  txt('wave', 'STAGE ' + Math.max(1, game.wave)); hudS();", "  if (BK.on) bkHud(); txt('wave', 'STAGE ' + Math.max(1, game.wave)); hudS();")
# the game's own code, at the end of the module
i = out.rindex('</script>')
out = out[:i] + '\n' + bk_js + '\n' + out[i:]

os.makedirs(os.path.join(ROOT, 'bayrak-kapma'), exist_ok=True)
open(os.path.join(ROOT, 'bayrak-kapma', 'index.html'), 'w', encoding='utf-8').write(out)
print('bayrak-kapma/index.html', len(out))
