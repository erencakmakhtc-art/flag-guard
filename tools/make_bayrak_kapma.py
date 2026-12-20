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
  #bkb { left: 50%; top: 10px; transform: translateX(-50%); text-align: center; display: none; min-width: 300px; }
  body.bk.playing #bkb, body.bk #bkb.on { display: block; }
  #bkb .sc { display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 15px; letter-spacing: 2px; }
  #bkb .sc b { font-size: 30px; min-width: 52px; display: inline-block; }
  #bkb .sc .bl { color: #7db6ff; } #bkb .sc .rd { color: #ff8a7a; }
  #bkfs { display: inline-flex; gap: 5px; align-items: center; } #bkb .fl.me { transform: scale(1.35); border-color: #ffd23f; }
  #bkb .fl { width: 15px; height: 15px; border-radius: 50%; border: 2px solid #fff; background: #ddd; box-shadow: 0 2px 0 rgba(0,0,0,.45); }
  #bkb .fl.b { background: #3c8cff; } #bkb .fl.r { background: #ff4a3a; }
  #bkb .bar { margin: 6px auto 0; width: 260px; height: 9px; border-radius: 5px; background: rgba(0,0,0,.45); overflow: hidden; }
  #bkb .bar i { display: block; height: 100%; width: 0; background: #fff; }
  #bkb .bar i.b { background: #3c8cff; } #bkb .bar i.r { background: #ff4a3a; }
  #bkb .st { margin-top: 5px; font-size: 14px; letter-spacing: 2px; min-height: 18px; text-shadow: 0 1px 3px rgba(0,0,0,.8); }
  #bkb .gl { font-size: 11px; letter-spacing: 2px; opacity: .8; margin-top: 2px; text-shadow: 0 1px 3px rgba(0,0,0,.8); }
  #bkr { left: 50%; top: 38%; transform: translate(-50%, -50%); font-size: 30px; letter-spacing: 3px; display: none; text-align: center; text-shadow: 0 2px 6px rgba(0,0,0,.8); }
  #bkr.on { display: block; }
  #bkmm { position: fixed; right: 12px; top: 12px; width: 132px; height: 132px; z-index: 4; pointer-events: none; display: none; }
  body.bk:has(#bkb.on) #bkmm { display: block; }
  @media (max-width: 760px), (max-height: 480px) { #bkb { top: 4px; } #bkb .sc b { font-size: 22px; } #bkb .bar { width: 200px; } #bkb .st { font-size: 12px; } #bkmm { width: 96px; height: 96px; right: 6px; top: 6px; } }
</style>'''

HTML = ('<div id="bkb" class="hud"><div class="sc"><span class="bl">BLUE</span><b class="bl" id="bksb">0</b><span id="bkfs"><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i><i class="fl"></i></span>'
        '<b class="rd" id="bksr">0</b><span class="rd">RED</span></div><div class="bar"><i id="bkpb"></i></div>'
        '<div class="st" id="bkst"></div><div class="gl" id="bkgl"></div></div><div id="bkr" class="hud"></div><canvas id="bkmm" width="264" height="264"></canvas>\n')

TR = {
    'CAPTURE THE FLAG': 'BAYRAK KAPMA', 'SIX FLAGS. TWO HILLS.': 'ALTI BAYRAK. İKİ TEPE.',
    "Six flags stand on the field, two of them on the hill tops. Stand in a flag's ring for 5 seconds to take it. Every flag you hold scores: first to 100 wins.": 'Sahada altı bayrak var, ikisi tepelerin üstünde. Bir bayrağın halkasında 5 saniye dur, bayrak senin olsun. Elindeki her bayrak puan kazandırır: 100 puana ilk ulaşan kazanır.',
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
BK_GLSL = "float bkSm(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); } float bkHill(vec2 p, float ph) { float d = length(p); float a = d > 0.001 ? atan(p.x, p.y) : 0.0; return 9.0 * (1.0 - bkSm(7.0, 22.0, d / (1.0 + 0.07 * sin(3.0 * a + ph)))); } float bkH(vec2 p) { float r = length(p); float t = r > 0.001 ? atan(p.x, p.y) : 0.0; return bkHill(p + vec2(26.0, 0.0), 0.6) + bkHill(p - vec2(26.0, 0.0), 2.1) + (3.5 + 2.5 * sin(4.0 * t + 1.3)) * bkSm(64.0, 100.0, r) + (34.0 + 20.0 * sin(3.0 * t + 1.0) + 12.0 * sin(7.0 * t + 2.3) + 30.0 * (1.0 - abs(sin(2.0 * t + 0.4)))) * bkSm(140.0, 330.0, r); } vec4 bkW(vec4 w) { w.y += bkH(w.xz); return w; }"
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
out = rep(out, 'THE CROWD WANTS A SHOW.', 'SIX FLAGS. TWO HILLS.')
out = rep(out, 'One knight, one weapon. Climb as far as you can: a fall takes you back to the start of that stage.',
          "Six flags stand on the field, two of them on the hill tops. Stand in a flag's ring for 5 seconds to take it. Every flag you hold scores: first to 100 wins.")
out = rep(out, '<div id="top" class="hud">', HTML + '<div id="top" class="hud">')
# no first-visit training and no stage lessons: the match starts from the menu
out = rep(out, "if (+Q.get('demo') || Q.has('wave') || Q.has('menu') || menu || done || Q.has('notut')) return;",
          "if (window.BK_MODE || +Q.get('demo') || Q.has('wave') || Q.has('menu') || menu || done || Q.has('notut')) return;")
out = rep(out, "const done0 = () => { try {", "const done0 = () => { if (BK.on) return true; try {")
out = rep(out, "if (!R.on) { if (!fresh || portalHold()", "if (!R.on) { if (BK.on || !fresh || portalHold()")
# the game's settings, first thing in the module (the first reset() runs before the code at the end of the script is reached)
out = rep(out, '<script type="module">', "<script type=\"module\">\nconst BK = { on: !!window.BK_MODE, R: 4, CAP: 5, CAPR: 9, WIN: 100, RATE: 0.15, FL: [[-26, 0], [26, 0], [-20, 30], [20, 30], [-20, -30], [20, -30]], LV: 7, ALV: 1, AHP: 0.7, ADM: 0.45, FHP: 1.3, FDM: 1.2, BZ: 46, ALLIES: 0, RESP: { p: 5, a: 8, e: 8 }, TEAM: ['soldier', 'brute', 'ninja'], own: 0, cap: 0, prog: 0, sb: 0, sr: 0, q: [], pT: 0, think: 0, end: 0, hk: '', g: null, col: null, tN: new Map(), tm: {} };   /* BAYRAK KAPMA: the match and its land are the block at the end of this script */\n" + WARP)
# the land: a valley 62 m to its edge in place of the 24 m ring, built by bkMapBuild; nothing of the arena (walls, stands, gates, crowd) is built
out = rep(out, "const ARENA = 24,", "const ARENA = window.BK_MODE ? 62 : 24,")
out = rep(out, "B.arena(); if (DRESS[id]) DRESS[id](); else if (TH.x) DRESSX(); if (TH.wx) weather(TH.wx);",
          "if (BK.on) bkMapBuild(); else { B.arena(); if (DRESS[id]) DRESS[id](); else if (TH.x) DRESSX(); if (TH.wx) weather(TH.wx); }")
out = rep(out, "const XQS = Object.keys(REG).filter(k => REG[k].x);",
          "if (window.BK_MODE) REG.vadi = Object.assign({}, REG.arena, { name: 'THE TWO HILLS', sub: 'SIX FLAGS, TWO CAMPS', dust: 0x9a8a5a, look: { hs: 0xcfe2ff, hg: 0x74834a, hi: 1.0, sc: 0xffe6bc, si: 2.9, fog: 0xcfe0ee, fn: 80, ff: 560, bg: 0xcfe0ee, ex: 1.0, dome: 0xffffff, env: 1 } });\n"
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
out = rep(out, "  txt('wave', 'STAGE ' + Math.max(1, game.wave)); hudS();", "  if (BK.on) bkHud(); txt('wave', 'STAGE ' + Math.max(1, game.wave)); hudS();")
# the game's own code, at the end of the module
i = out.rindex('</script>')
out = out[:i] + '\n' + bk_js + '\n' + out[i:]

os.makedirs(os.path.join(ROOT, 'bayrak-kapma'), exist_ok=True)
open(os.path.join(ROOT, 'bayrak-kapma', 'index.html'), 'w', encoding='utf-8').write(out)
print('bayrak-kapma/index.html', len(out))
