#!/usr/bin/env python3
"""Builds the capture-the-flag copy at bayrak/index.html from the live index.html
(Eren, 2026-12-18: "bunun bayrak kapma versiyonunu çıkaralım; 10 saniye bayrak alanında beklediğimizde
bayrak bize geçer; harita oldukça sade, rakiplerimiz oldukça akıllı olsun").
The live game is not touched: every change below is made only in the copy. Usage: python3 tools/make_bayrak.py"""
import os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
ctf_js = open(os.path.join(ROOT, 'tools', 'bayrak_ctf.js'), encoding='utf-8').read()

def rep(s, old, new, count=1):
    n = s.count(old)
    if n != count:
        sys.exit('make_bayrak: expected %d of %r, found %d' % (count, old[:90], n))
    return s.replace(old, new)

CSS = '''<style>/* capture the flag (bayrak/) */
  body.ctf #hot, body.ctf #stg, body.ctf #top { display: none !important; }
  #ctfb { left: 50%; top: 10px; transform: translateX(-50%); text-align: center; display: none; min-width: 300px; }
  body.ctf.playing #ctfb, body.ctf #ctfb.on { display: block; }
  #ctfb .sc { display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 15px; letter-spacing: 2px; }
  #ctfb .sc b { font-size: 30px; min-width: 52px; display: inline-block; }
  #ctfb .sc .bl { color: #7db6ff; } #ctfb .sc .rd { color: #ff8a7a; }
  #ctfb .fl { width: 26px; height: 26px; border-radius: 50%; border: 3px solid #fff; background: #ddd; box-shadow: 0 2px 0 rgba(0,0,0,.45); }
  #ctfb .fl.b { background: #3c8cff; } #ctfb .fl.r { background: #ff4a3a; }
  #ctfb .bar { margin: 6px auto 0; width: 260px; height: 9px; border-radius: 5px; background: rgba(0,0,0,.45); overflow: hidden; }
  #ctfb .bar i { display: block; height: 100%; width: 0; background: #fff; }
  #ctfb .bar i.b { background: #3c8cff; } #ctfb .bar i.r { background: #ff4a3a; }
  #ctfb .st { margin-top: 5px; font-size: 14px; letter-spacing: 2px; min-height: 18px; }
  #ctfb .gl { font-size: 11px; letter-spacing: 2px; opacity: .75; margin-top: 2px; }
  #ctfr { left: 50%; top: 38%; transform: translate(-50%, -50%); font-size: 30px; letter-spacing: 3px; display: none; text-align: center; }
  #ctfr.on { display: block; }
  @media (max-width: 760px), (max-height: 480px) { #ctfb { top: 4px; } #ctfb .sc b { font-size: 22px; } #ctfb .bar { width: 200px; } #ctfb .st { font-size: 12px; } }
</style>'''

HTML = ('<div id="ctfb" class="hud"><div class="sc"><span class="bl">BLUE</span><b class="bl" id="ctsb">0</b><i class="fl" id="ctfl"></i>'
        '<b class="rd" id="ctsr">0</b><span class="rd">RED</span></div><div class="bar"><i id="ctpb"></i></div>'
        '<div class="st" id="ctst"></div><div class="gl" id="ctgl"></div></div><div id="ctfr" class="hud"></div>\n')

out = src
# its own address, files from the root, kept out of search engines, and the mode switched on before anything runs
out = rep(out, '<head>', '<head><base href="../"><meta name="robots" content="noindex"><script>window.CTF_MODE = 1;</script>')
out = rep(out, '</head>', CSS + '\n</head>')
out = rep(out, '<div id="top" class="hud">', HTML + '<div id="top" class="hud">')
# no first-visit training and no stage lessons: the match starts from the menu
out = rep(out, "if (+Q.get('demo') || Q.has('wave') || Q.has('menu') || menu || done || Q.has('notut')) return;",
          "if (window.CTF_MODE || +Q.get('demo') || Q.has('wave') || Q.has('menu') || menu || done || Q.has('notut')) return;")
out = rep(out, "const done0 = () => { try {", "const done0 = () => { if (CTF.on) return true; try {")
out = rep(out, "if (!R.on) { if (!fresh || portalHold()", "if (!R.on) { if (CTF.on || !fresh || portalHold()")
# the mode's state, first thing in the module
out = rep(out, '<script type="module">', "<script type=\"module\">\nconst CTF = { on: !!window.CTF_MODE, R: 4.2, CAP: 10, WIN: 100, LV: 7, ALV: 3, BZ: 16, RESP: { p: 5, a: 7, e: 6 }, TEAM: ['soldier', 'brute', 'ninja', 'soldier'], own: 0, cap: 0, prog: 0, sb: 0, sr: 0, q: [], pT: 0, think: 0, end: 0, hk: '', g: null };   /* capture the flag (bayrak/): the match's code is the CTF block at the end of this script; it is set up here because the first reset() runs before that block is reached */")
# the waves give way to the match
out = rep(out, "if (game.over || !started || Q.has('solo') || game.explore) return; preStep(dt);",
          "if (game.over || !started || Q.has('solo') || game.explore) return; preStep(dt); if (CTF.on) { ctfStep(dt); return; }")
# a fall is a wait at the base, not the end; a fallen friend or foe comes back through a gate
out = rep(out, "  if (T.isPlayer) { game.over = true; game.overT = 0; game.goneT = -1; SAVE.fell(",
          "  if (T.isPlayer && CTF.on) ctfDown(T);\n  else if (T.isPlayer) { game.over = true; game.overT = 0; game.goneT = -1; SAVE.fell(")
out = rep(out, "  else if (T.ally) { note('down', 'ALLY DOWN'", "  else if (T.ally) { if (CTF.on) ctfQ(T); note('down', 'ALLY DOWN'")
out = rep(out, "  else { game.kills++; T.tok = false;", "  else { if (CTF.on) ctfQ(T); game.kills++; T.tok = false;")
# every match starts at stage 1's arena with nothing saved; no opening race for the weapons
out = rep(out, "function begin(from) { START = Math.max(1, from ?? SAVE.cont());", "function begin(from) { START = CTF.on ? 1 : Math.max(1, from ?? SAVE.cont());")
out = rep(out, "if (PORTAL_ON && game.wave === 0 && !game.explore", "if (!CTF.on && PORTAL_ON && game.wave === 0 && !game.explore")
out = rep(out, "if (START > 1 && !Q.has('wave') && !game.explore) kit(START);", "if (START > 1 && !CTF.on && !Q.has('wave') && !game.explore) kit(START); if (CTF.on) ctfStart();")
out = rep(out, "{ const id = arenaOf(+Q.get('wave') || SAVE.cont()); if (id !== mapId) setMap(id); }   /* a kept climb", "{ const id = arenaOf(CTF.on ? 1 : +Q.get('wave') || SAVE.cont()); if (id !== mapId) setMap(id); }   /* a kept climb")
# foes walk to the flag before they fight; friends fight near the flag or near themselves
out = rep(out, "  const p = E.foe && !E.foe.dead ? E.foe : player; E.stag = Math.max(0, E.stag - dt);",
          "  if (CTF.on && !E.ally && ctfWalk(E, dt)) return;\n  const p = E.foe && !E.foe.dead ? E.foe : player; E.stag = Math.max(0, E.stag - dt);")
out = rep(out, "for (const e of enemies) { if (e.dead || e.race) continue; const dK = e.pos.distanceTo(p.pos);",
          "for (const e of enemies) { if (e.dead || e.race) continue; if (CTF.on && !H && e.pos.distanceTo(A.pos) > 10 && Math.hypot(e.pos.x, e.pos.z) > CTF.R + 4) continue; const dK = e.pos.distanceTo(p.pos);")
# the end screen and the menu line
out = rep(out, "function overUI() {", "function overUI() { if (CTF.on) { ctfOver(); return; }")
out = rep(out, "el('startp').innerHTML = c > 1 ? 'CLICK TO CONTINUE · STAGE ' + c : 'CLICK TO PLAY';",
          "el('startp').innerHTML = CTF.on ? 'CLICK TO PLAY · CAPTURE THE FLAG' : c > 1 ? 'CLICK TO CONTINUE · STAGE ' + c : 'CLICK TO PLAY';")
out = rep(out, "el('newg').style.display = c > 1 ? '' : 'none';", "el('newg').style.display = c > 1 && !CTF.on ? '' : 'none';")
out = rep(out, "document.body.classList.toggle('cont0', !started && c > 1);", "document.body.classList.toggle('cont0', !started && c > 1 && !CTF.on);")
# the scoreboard is drawn with the rest of the screen
out = rep(out, "  txt('wave', 'STAGE ' + Math.max(1, game.wave)); hudS();", "  if (CTF.on) ctfHud(); txt('wave', 'STAGE ' + Math.max(1, game.wave)); hudS();")
# the match's own ground: one plain field, used for every match and nowhere else (2026-12-18 Eren: "Tek bir Map olsun mapi ayrı çalış")
out = rep(out, "['li', 2], ['strings', 0x9ab8ff, 0xfff0c0]]);\n}",
          "['li', 2], ['strings', 0x9ab8ff, 0xfff0c0]]);\n"
          "  if (window.CTF_MODE) { X('FLAG FIELD', 'ONE FLAG, TWO SIDES', [0xe9e5da, 0x2e3a52, 0x3a4256, 0xe0b840, 0xffd23a, 0xe6dfcc, 0xcfc4ac], 'star', "
          "{ hs: 0xe6f0ff, hg: 0x8f9a7a, hi: 1.6, sc: 0xfff4e2, si: 3.3, fog: 0xc6d8ec, fn: 90, ff: 600, bg: 0xc6d8ec, ex: 1.06, dome: 0xffffff }, null, "
          "[['ring', 0x6f9a44, 37, 1], ['far', 'hill', 0x5a8a3a, 0x7aa050, 0x9ab870, 20, 190], ['clouds', 9, 0xffffff, 70, 120, 190, 300, 311], ['bunting', 0x2c6ae0, 0xf2efe6, 0xe0402e, 0xf2efe6]]); "
          "REG.bayrak = REG['xq' + String(n).padStart(2, '0')]; delete REG['xq' + String(n).padStart(2, '0')]; }\n}")
out = rep(out, "const XQS = Object.keys(REG).filter(k => REG[k].x);", "const XQS = Object.keys(REG).filter(k => REG[k].x && k !== 'bayrak');")
out = rep(out, "arenaOf = w => ARENAS[", "arenaOf = w => CTF.on ? 'bayrak' : ARENAS[")
out = rep(out, "\nsetMap('arena');", "\nsetMap(window.CTF_MODE ? 'bayrak' : 'arena');")
# the match's own code, at the end of the module
i = out.rindex('</script>')
out = out[:i] + '\n' + ctf_js + '\n' + out[i:]

os.makedirs(os.path.join(ROOT, 'bayrak'), exist_ok=True)
open(os.path.join(ROOT, 'bayrak', 'index.html'), 'w', encoding='utf-8').write(out)
print('bayrak/index.html', len(out))
