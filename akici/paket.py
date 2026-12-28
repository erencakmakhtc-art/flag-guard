#!/usr/bin/env python3
"""CrazyGames package of the smooth version. Starts from the live package's folder (its Firebase config, privacy words, sounds, models stay as they are) and replaces only index.html:
akici/build.py on the game, then the live package's own changes read from tools/make_cg_stats.py, then the same whitespace-only squeeze.
Run: ESBUILD=... python3 akici/paket.py LIVE_FOLDER OUT_FOLDER [--kontrol]   (--kontrol: without the smooth drawing, to prove the steps give the live index.html back byte for byte)"""
import os, pathlib, re, shutil, subprocess, sys, tempfile
R = pathlib.Path(__file__).resolve().parent.parent; T = R / 'tools'; live, out = map(pathlib.Path, sys.argv[1:3]); chk = '--kontrol' in sys.argv
def rep(s, old, new):
    n = s.count(old)
    if n != 1: raise SystemExit(f'expected once, found {n}: {old[:70]}')
    return s.replace(old, new)
class NoCopy:
    @staticmethod
    def copy(*a): pass
with tempfile.TemporaryDirectory() as d:
    d = pathlib.Path(d); src = d / 'index.html'; shutil.copy(R / 'index.html', src)
    if not chk: subprocess.run([sys.executable, str(R / 'akici/build.py'), str(src), str(d / 'out.html')], check=True); src = d / 'out.html'
    s = src.read_text(encoding='utf-8'); g = (T / 'make_cg_stats.py').read_text(encoding='utf-8'); a = g.index("s = rep(s, '<script src=\"assets/l10n-data.js\">"); b = g.index("# 3. the game code without its comments")
    env = {'s': s, 'rep': rep, 'ST': str(T / 'stats'), 'os': os, 'shutil': NoCopy, 'OUT': '', 'open': open}; exec(g[a:b], env); s = env['s']
    m = list(re.finditer(r'<script type="module">(.*?)</script>', s, re.S)); assert len(m) == 1; i, o = d / 'm.js', d / 'o.js'; i.write_text(m[0].group(1), encoding='utf-8')
    subprocess.run([os.environ.get('ESBUILD', 'esbuild'), str(i), '--minify-whitespace', '--format=esm', '--target=es2022', f'--outfile={o}', '--log-level=error'], check=True)
    js = o.read_text(encoding='utf-8'); assert '</script' not in js; s = s[:m[0].start(1)] + js + s[m[0].end(1):]
if chk: print('same as live:', s == (live / 'index.html').read_text(encoding='utf-8')); sys.exit()
assert '<base ' not in s and 'noindex' not in s
shutil.rmtree(out, ignore_errors=True); shutil.copytree(live, out); (out / 'index.html').write_text(s, encoding='utf-8'); print('package', out, len(s.encode()))
