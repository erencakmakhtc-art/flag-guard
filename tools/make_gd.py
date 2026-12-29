#!/usr/bin/env python3
"""Absurd Arena for GameDistribution, from the smooth version (akici) that is live on CrazyGames since 2026-12-29, with the GD SDK and an ad break on every button between fights:
PLAY, FIGHT AGAIN / CONTINUE after a fall, NEXT STAGE (a stage-cleared panel, only in this package), MAIN MENU. No CrazyGames SDK, no Firebase. The live game and the other packages are not touched.
Run: ESBUILD=... python3 tools/make_gd.py CRAZYGAMES_PACKAGE_FOLDER OUT.zip      (the folder gives the sounds, models and words; its index.html is not used)"""
import os, pathlib, re, shutil, subprocess, sys, tempfile, zipfile
GAME_ID = 'fc5473646c334d9bac6910f9661dc3cb'   # Absurd Arena in the GameDistribution developer panel (2026-12-20)
R = pathlib.Path(__file__).resolve().parent.parent; T = R / 'tools'; base, z = map(pathlib.Path, sys.argv[1:3])
def rep(s, old, new):
    n = s.count(old)
    if n != 1: raise SystemExit(f'expected once, found {n}: {old[:80]}')
    return s.replace(old, new)
with tempfile.TemporaryDirectory() as d:
    d = pathlib.Path(d); out = d / 'pkg'; shutil.copytree(base, out)
    for f in ('fb.js', 'aa-config.js'): (out / 'assets' / f).unlink()
    shutil.copy(R / 'index.html', d / 'index.html')
    subprocess.run([sys.executable, str(R / 'akici/build.py'), str(d / 'index.html'), str(d / 'out.html')], check=True)
    s = (d / 'out.html').read_text(encoding='utf-8')
    # phones load the lighter soldier (the step of make_cg_stats.py)
    g = (T / 'make_cg_stats.py').read_text(encoding='utf-8'); a = g.index("s = rep(s, '<link rel=\"preload\" as=\"fetch\" crossorigin href=\"assets/Soldier.glb\">'"); b = g.index('# 3. the game code without its comments')
    env = {'s': s, 'rep': rep}; exec(g[a:b], env); s = env['s']
    # the CrazyGames SDK is out, the GD one in
    a = s.index("(() => { let anc = '';"); b = s.index('OPT.fps = false;', a); s = s[:a] + 'CG.synced = true; CG.boot = Promise.resolve(null);\n' + s[b:]
    s = rep(s, '<head>', '<head>\n<script>window.__gdQ = []; window["GD_OPTIONS"] = { gameId: "' + GAME_ID + '", onEvent: function (e) { if (window.__gdEv) window.__gdEv(e.name); else window.__gdQ.push(e.name); } };\n'
        "(function (d, s, id) { var js, fjs = d.getElementsByTagName(s)[0]; if (d.getElementById(id)) return; js = d.createElement(s); js.id = id; js.src = 'https://html5.api.gamedistribution.com/main.min.js'; fjs.parentNode.insertBefore(js, fjs); }(document, 'script', 'gamedistribution-jssdk'));</script>")
    s = rep(s, "CG.boot.then(SDK => { if (!SDK) return; try {", (T / 'gd.js').read_text(encoding='utf-8') + "CG.boot.then(SDK => { if (!SDK) return; try {")
    s = rep(s, "  last = now; if (!WAR.ok) { drawFrame(); return; }", "  last = now; if (GDX.hold) return; if (!WAR.ok) { drawFrame(); return; }")
    # PLAY on the menu; the same click on the pause screen (a fight in progress) asks for nothing
    s = rep(s, "el('start').addEventListener('click', () => { if (!WAR.ok) return; if (!started", "el('start').addEventListener('click', () => { if (!WAR.ok) return; if (!started && !game.explore && !GDX.pass) { GDX.br(ad => { GDX.pass = true; el('start').click(); GDX.pass = false; if (ad) GDX.mouse(); }); return; } if (!started")
    # a first visit: the training waits for a click on PLAY
    s = rep(s, "else if (CG.synced || performance.now() - CG.t0 > 6000) go(); } return; }", """else if (!T.ask) { T.ask = 1; const B = G.querySelector('b'); B.textContent = TOUCH ? 'TAP TO PLAY' : 'CLICK TO PLAY'; G.classList.remove('wait'); G.classList.add('gdp');
        G.addEventListener('click', e => { e.stopPropagation(); audioOn(); if (!T.go) GDX.br(() => { if (T.go) return; GDX.pass = true; go(); GDX.pass = false; }); }); } } return; }""")
    s = rep(s, "const mh = document.createElement('div'); mh.id = 'mh'; mh.textContent = 'CLICK TO USE THE MOUSE'; document.body.appendChild(mh);", "const mh = el('mh');")   # gd.js has made it
    # REPLAY and MENU
    s = rep(s, "el('again').addEventListener('click', () => { begin(); el('over').style.display = 'none'; if (NOLOCK) locked = true; else grab(); });",
        "el('again').addEventListener('click', () => GDX.br(ad => { begin(); el('over').style.display = 'none'; if (ad) GDX.mouse(); else if (NOLOCK) locked = true; else grab(); }));")
    s = rep(s, "el('quitb').addEventListener('click', e => { e.stopPropagation(); try { sessionStorage.setItem('ka_menu', '1'); } catch (e2) {} location.reload(); });", "el('quitb').addEventListener('click', e => gdMenu(e));")
    MB = ' class="qbt dk sm gdm"><span><b>MAIN MENU</b></span></button>'
    s = rep(s, '<button id="again">FIGHT AGAIN</button></div>', '<button id="again">FIGHT AGAIN</button></div><button id="gdom"' + MB)
    # NEXT: every cleared stage ends on a panel
    s = rep(s, '<div id="chap" class="ov qbg">', '<div id="gdn" class="ov qbg"><h1 id="gdnh"></h1><button id="gdnb" class="qbt gd"><span><b>NEXT STAGE</b></span></button><button id="gdnm"' + MB + '</div>\n<div id="gdw">LOADING…</div>\n<div id="chap" class="ov qbg">')
    s = rep(s, "if (game.phase === 'rest') { game.restT -= dt; if (game.restT <= 0) { if (!game.chapQ)", "if (game.phase === 'rest') { game.restT -= dt; if (game.restT <= 0) { if (GDN.ask()) return; if (!game.chapQ)")
    s = rep(s, "else if (!game.toSpawn.length && !alive) { game.phase = 'rest';", "else if (!game.toSpawn.length && !alive) { game.phase = 'rest'; GDN.w = DEMO || document.body.classList.contains('ktrun') ? 0 : game.wave;")
    s = rep(s, "function begin(from) {", "function begin(from) { GDN.w = 0;")
    s = rep(s, '</style>\n<script type="importmap">', """  #gdn { display: none; } #gdn h1 { font: italic 900 clamp(34px, 8vh, 72px) var(--qfont); margin: 0 0 34px; color: #fff; letter-spacing: 1px; text-shadow: 0 3px 0 rgba(0,0,0,.35), 0 0 30px rgba(60,140,255,.55); }
  #gdn .qbt { justify-content: center; } .gdm { margin-top: 22px !important; } @media (max-height: 480px) { #gdn h1 { margin-bottom: 16px; } #gdn #gdnb { height: 52px; } .gdm { margin-top: 10px !important; height: 42px !important; } }
  #gdw { display: none; position: fixed; inset: 0; z-index: 90; place-items: end center; padding-bottom: 14vh; box-sizing: border-box; background: rgba(4,8,20,.72); color: #fff; font: 800 16px var(--qfont, sans-serif); letter-spacing: .2em; } body.gdhold #gdw { display: grid; }
  #tutgo.gdp { cursor: pointer; } #tutgo.gdp b { animation: mhp 1.6s ease-in-out infinite; }
</style>
<script type="importmap">""")
    m = list(re.finditer(r'<script type="module">(.*?)</script>', s, re.S)); assert len(m) == 1; i, o = d / 'm.js', d / 'o.js'; i.write_text(m[0].group(1), encoding='utf-8')
    subprocess.run([os.environ.get('ESBUILD', 'esbuild'), str(i), '--minify-whitespace', '--format=esm', '--target=es2022', f'--outfile={o}', '--log-level=error'], check=True)
    js = o.read_text(encoding='utf-8'); assert '</script' not in js; s = s[:m[0].start(1)] + js + s[m[0].end(1):]
    for w in ('sdk.crazygames.com', '__cgBoot', 'firebase', '<base ', 'noindex', 'aa-config'): assert w not in s, w
    (out / 'index.html').write_text(s, encoding='utf-8')
    with open(out / 'assets/l10n-data.js', 'a', encoding='utf-8') as f:
        f.write('\n/* GameDistribution: the button between two stages */\n')
        for l, t in {'tr': 'SONRAKİ BÖLÜM', 'es': 'SIGUIENTE FASE', 'pt': 'PRÓXIMA FASE', 'de': 'NÄCHSTE STUFE', 'fr': 'ÉTAPE SUIVANTE'}.items(): f.write(f"window.L10N_DATA.{l}['NEXT STAGE'] = {t!r};\n")
    z.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for root, dirs, files in os.walk(out):
            dirs.sort()
            for fn in sorted(files): fp = os.path.join(root, fn); zf.write(fp, os.path.relpath(fp, out))
print('ok', z, z.stat().st_size)
