#!/usr/bin/env python3
"""The trial page of the smooth version: akici/build.py, then the changes the live CrazyGames package carries (privacy rows in the settings, play statistics, lighter loading on phones), read from
tools/make_cg_stats.py itself so the two cannot drift apart. The trial has NO Firebase config: it sends nothing, so trial plays never reach the live numbers.
Run: ESBUILD=/path/to/esbuild python3 akici/deneme.py"""
import json, os, pathlib, re, subprocess, sys, tempfile
R = pathlib.Path(__file__).resolve().parent.parent; T = R / 'tools'; EK = R / 'akici/ek'; EK.mkdir(exist_ok=True)
subprocess.run([sys.executable, str(R / 'akici/build.py')], check=True)
s = (R / 'akici/index.html').read_text(encoding='utf-8')
def rep(s, old, new):
    n = s.count(old)
    if n != 1: raise SystemExit(f'expected once, found {n}: {old[:70]}')
    return s.replace(old, new)
src = (T / 'make_cg_stats.py').read_text(encoding='utf-8'); a = src.index("s = rep(s, '<script src=\"assets/l10n-data.js\">"); b = src.index("# 3. the game code without its comments")
class NoCopy:
    @staticmethod
    def copy(*a): pass
env = {'s': s, 'rep': rep, 'ST': str(T / 'stats'), 'os': os, 'shutil': NoCopy, 'OUT': '', 'open': open}; exec(src[a:b], env); s = env['s']
s = s.replace('src="assets/aa-config.js"', 'src="akici/ek/aa-config.js"').replace('assets/Soldier_m.glb', 'tools/stats/Soldier_m.glb')
s = rep(s, '<script src="assets/l10n-data.js"></script>', '<script src="assets/l10n-data.js"></script><script src="akici/ek/l10n-ek.js"></script>')
(EK / 'aa-config.js').write_text('/* trial page: no Firebase config, nothing is sent */\nwindow.AA_CFG = ' + json.dumps({'firebase': None, 'privacyUrl': '', 'notice': False}) + ';\n')
# 2026-12-29: the trial keeps its own place, so an earlier trial's place is not touched
s = s.replace("'ka_tut'", "'dk_tut'").replace("'knight-arena-climb-1'", "'dk-climb'")
# 2027-01-01: the trial of the one get-up opens at stage 5 with the training behind it, once; after that it keeps its place like the live game, so a reload can be tried
s = rep(s, '<base href="../">', '<base href="../"><script>try { if (!localStorage.getItem("dk_bir")) { localStorage.setItem("dk_bir", "1"); for (const k of ["dk_tut", "dk_tut3", "dk_tut5"]) localStorage.setItem(k, "1"); localStorage.setItem("dk-climb", JSON.stringify({ best: 5, at: 5, mile: 0, cards: [] })); } } catch (e) {}</script>')
add = json.load(open(T / 'stats/l10n-add.json')); (EK / 'l10n-ek.js').write_text(''.join('Object.assign(window.L10N_DATA[%s], %s);\n' % (json.dumps(l), json.dumps(d, ensure_ascii=False)) for l, d in add.items()), encoding='utf-8')
m = list(re.finditer(r'<script type="module">(.*?)</script>', s, re.S)); assert len(m) == 1
with tempfile.TemporaryDirectory() as d:
    i, o = pathlib.Path(d) / 'm.js', pathlib.Path(d) / 'o.js'; i.write_text(m[0].group(1), encoding='utf-8')
    subprocess.run([os.environ.get('ESBUILD', 'esbuild'), str(i), '--minify-whitespace', '--format=esm', '--target=es2022', f'--outfile={o}', '--log-level=error'], check=True)
    js = o.read_text(encoding='utf-8')
assert '</script' not in js
s = s[:m[0].start(1)] + js + s[m[0].end(1):]; (R / 'akici/index.html').write_text(s, encoding='utf-8'); print('trial', len(s.encode()))
