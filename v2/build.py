#!/usr/bin/env python3
"""Builds v2/index.html from the live index.html and v2/src. The live game is never changed.
Usage: python3 v2/build.py      (each replacement must be found the expected number of times, or the build stops)"""
import re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; S = R / 'v2/src'
s = (R / 'index.html').read_text(encoding='utf-8')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c < 1 or (n and c != n): raise SystemExit(f'expected {n}, found {c}: {a[:80]!r}')
    s = s.replace(a, b)
# saves of its own: the live game's records are read once as a starting point and never written
rep('knight-arena-climb-1', 'aa2_climb'); rep("'aa_cards'", "'aa2_cards'", 0)
for k in ['ka_opt', 'ka_tut', 'ka_menu', 'ka_gpu']:
    s = re.sub(r"(['\"])" + k + r"(?=['\"])", r"\1" + k.replace('ka_', 'aa2_'), s)
left = [m for m in re.findall(r"['\"](ka_\w+|aa_\w+)['\"]", s) if m not in ('ka_lang',)]
if left: raise SystemExit(f'old save keys left: {left}')
rep("for (const k of [SAVE.key, 'aa2_cards', 'aa2_opt', 'aa2_tut'])", "for (const k of [SAVE.key, 'aa2_cards', 'aa2_opt', 'aa2_tut', 'aa2_meta'])")
rep("if (k === 'aa2_opt') { try { Object.assign", "if (k === 'aa2_meta') { v2take(cv); v2dress(); } if (k === 'aa2_opt') { try { Object.assign")
rep('<head>', '<head><base href="../">\n<meta name="robots" content="noindex">')
SEED = "<script>/* v2: a first visit starts from the live game's records (read only) */ try { if (localStorage.getItem('aa2_climb') == null && localStorage.getItem('aa2_seed') == null) { for (const [a, b] of [['knight-arena-climb-1','aa2_climb'],['aa_cards','aa2_cards'],['ka_opt','aa2_opt'],['ka_tut','aa2_tut'],['ka_tut3','aa2_tut3'],['ka_tut5','aa2_tut5'],['ka_tut7','aa2_tut7']]) { const v = localStorage.getItem(a); if (v != null) localStorage.setItem(b, v); } localStorage.setItem('aa2_seed', '1'); } } catch (e) {}</script>\n"
rep('<body>\n', '<body>\n' + SEED)
i = s.index('</style>\n<script type="importmap">'); s = s[:i] + (S / 'v2.css').read_text(encoding='utf-8') + s[i:]
m = re.search(r'<script src="(?:\./)?assets/l10n-data\.js[^"]*"[^>]*></script>', s)
if not m: raise SystemExit('l10n-data script not found')
s = s[:m.end()] + '<script src="v2/l10n2.js"></script>' + s[m.end():]
js = '\n'.join(p.read_text(encoding='utf-8') for p in sorted(S.glob('[0-9]_*.js')))
rep('\nrequestAnimationFrame(frame);\n</script>', '\n' + js + '\nrequestAnimationFrame(frame);\n</script>')
(R / 'v2/index.html').write_text(s, encoding='utf-8'); print('v2/index.html', len(s.encode()))
