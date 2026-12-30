#!/usr/bin/env python3
"""Borbit for GameDistribution: the same game with their SDK, a title page with PLAY (pre-roll), and an ad break on every button between flights
(planet on the map, next, try again, play again, restart, star map, Deep Sky). After an ad the flight waits for the player's click. No other portal's SDK in it.
src/ is only read; the live game and the other package are not touched.
Run: ESBUILD=/path/to/esbuild python3 build/gamedistribution.py OUT.zip [--dev]"""
import os, pathlib, re, shutil, subprocess, sys, tempfile, zipfile
GAME_ID = '063038a9055d429088feae06f8e25ee8'  # Borbit in the GameDistribution developer panel (2026-12-30)
R = pathlib.Path(__file__).resolve().parent.parent; Z = pathlib.Path(sys.argv[1]).resolve(); DEV = '--dev' in sys.argv
def rep(s, a, b):
    if s.count(a) != 1: raise SystemExit(f'expected once, found {s.count(a)}: {a[:90]}')
    return s.replace(a, b)
with tempfile.TemporaryDirectory() as d:
    d = pathlib.Path(d); src = d / 'src'; out = d / 'out'; shutil.copytree(R / 'src', src); out.mkdir(); shutil.copy(R / 'build/gd/portal.js', src / 'portal.js')
    m = (src / 'main.js').read_text(encoding='utf-8')
    if not DEV: m = rep(m, "const DEV=/[?&]dev\\b/.test(location.search);", "const DEV=false;")
    m = rep(m, "H.play=i=>fade(()=>begin(i));H.again=()=>fade(()=>run?.deep!=null?startDeep():begin(cur));",
        "const br=f=>portal.br(ad=>fade(()=>{f();if(!document.hidden)au.silence(false);if(ad&&mode==='play')ready()}));const ready=()=>{hudUp(game.G,0);mode='pause';au.flow(0,0,1,true);ui.ready()};"
        "H.start=()=>br(()=>{if(sv.lv[0]?.pop){ui.map(ui.nextLevel()/5|0)}else begin(0)});"
        "H.play=i=>br(()=>begin(i));H.again=()=>{const f=()=>run?.deep!=null?startDeep():begin(cur);mode==='play'?fade(f):br(f)};")
    a = m.index("H.next=async()=>"); b = m.index("H.map=()=>", a)
    m = m[:a] + "H.next=()=>{const n=Math.min(24,cur+1);br(()=>{if(cur%5===4){ui.map(n/5|0);mode='map';hud.hidden=true;au.music('m0');ui.toast(t('skyDone',t('w'+(cur/5|0))))}else begin(n)})};\n" + m[b:]
    m = rep(m, "H.map=()=>{portal.stop();fade(()=>{", "H.map=()=>{(mode==='map'?fade:br)(()=>{")
    m = rep(m, "H.deep=()=>fade(startDeep);", "H.deep=()=>br(()=>startDeep());")
    m = rep(m, "function tick(dt){if(mode==='freeze')return;", "function tick(dt){if(mode==='freeze'||portal.hold)return;")
    m = rep(m, "portal.onMute=()=>au.levels();", "portal.onMute=()=>au.levels();portal.onAd=pause;")
    m = rep(m, "if(sv.lv[0]?.pop){mode='map';ui.map(ui.nextLevel()/5|0);au.music('m0')}else begin(0);", "mode='map';ui.title();au.music('m0');")
    m = rep(m, "setOnKey((c)=>{", "setOnKey((c)=>{if(portal.hold)return;if((c==='Enter'||c==='NumpadEnter'||c==='Space')&&(ui.screen==='title'||ui.screen==='ready')){$('.btn.go')?.click();return}")
    (src / 'main.js').write_text(m, encoding='utf-8')
    u = (src / 'ui.js').read_text(encoding='utf-8')
    u = rep(u, "({play:()=>H.play(+v),", "({start:()=>H.start(),play:()=>H.play(+v),")
    u = rep(u, "// ---- star map ----", """// ---- GameDistribution: the first page, and the wait after an ad ----
export function title(){show('title',`<div class="scr"><div class="ttlp"><div class="logo">Borbit</div><div class="tag">${t('tag')}</div><button class="btn go p" data-a="start">${t('play')}</button><select class="btn" aria-label="${t('lang')}">${LANGS.map(([k,n])=>`<option value="${k}"${lang()===k?' selected':''}>${n}</option>`).join('')}</select></div></div>`);
  ui().querySelector('select').onchange=e=>{sv.lang=e.target.value;save();H.lang();title()}}
export const ready=()=>show('ready',`<div class="scr dim"><div class="ttlp"><button class="btn go p" data-a="resume">${t('cont')}</button></div></div>`);
// ---- star map ----""")
    (src / 'ui.js').write_text(u, encoding='utf-8')
    subprocess.run([os.environ.get('ESBUILD', 'esbuild'), str(src / 'main.js'), '--bundle', '--minify', '--format=esm', '--target=es2020', '--charset=utf8', f'--outfile={out / "game.js"}', '--log-level=warning'], check=True)
    for f in [*(R / 'sfx').glob('*.mp3'), *(R / 'fonts').glob('*.woff2'), R / 'fonts/OFL.txt', R / 'icon.png']: shutil.copy(f, out)
    g = (out / 'game.js').read_text(encoding='utf-8'); (out / 'game.js').write_text(rep(g, '`sfx/${', '`${'), encoding='utf-8')
    c = (R / 'style.css').read_text(encoding='utf-8').replace('url(fonts/', 'url(') + """
.ttlp{margin:auto;display:flex;flex-direction:column;align-items:center;gap:1.5rem;text-align:center}.ttlp .logo{font-size:6.4rem}.ttlp .tag{font-size:1.4rem;color:#d6ccff;text-shadow:0 .1rem 0 var(--ink)}.ttlp .go{font-size:2rem}.ttlp select,.set select{color:#fff;font-family:inherit}select option{background:#2c2260;color:#fff}
body.gdhold::after{content:'';position:fixed;inset:0;z-index:90;background:rgba(14,10,40,.72)}body.gdhold::before{content:'';position:fixed;left:50%;top:50%;width:3rem;height:3rem;margin:-1.5rem;z-index:91;border-radius:50%;border:.4rem solid rgba(255,255,255,.25);border-top-color:#ffd23e;animation:gdsp 1s linear infinite}@keyframes gdsp{to{transform:rotate(1turn)}}
"""
    (out / 'style.css').write_text(c, encoding='utf-8')
    l = (R / 'LICENSES.txt').read_text(encoding='utf-8')
    l = rep(l, "CrazyGames SDK v3 is loaded from CrazyGames' own server under their terms.", "The GameDistribution SDK is loaded from GameDistribution's own server under their terms.")
    l = rep(l, 'PICTURES, PLANETS, ICONS, SHIPS, STORE COVER', 'PICTURES, PLANETS, ICONS, SHIPS'); l = rep(l, 'src/gl.js, build/cover/cover.js). No outside pictures, no image generator.', 'src/gl.js). No outside pictures.')
    (out / 'LICENSES.txt').write_text(l, encoding='utf-8')
    h = (R / 'index.src.html').read_text(encoding='utf-8')
    h = rep(h, '<!--PORTAL-->', """<script>window.__gdQ=[];window["GD_OPTIONS"]={"gameId":"%s","onEvent":function(e){if(window.__gdEv)window.__gdEv(e.name);else window.__gdQ.push(e.name)}};
(function(d,s,id){var js,fjs=d.getElementsByTagName(s)[0];if(d.getElementById(id))return;js=d.createElement(s);js.id=id;js.onerror=function(){window.__gdFail=1};js.src='https://html5.api.gamedistribution.com/main.min.js';fjs.parentNode.insertBefore(js,fjs)}(document,'script','gamedistribution-jssdk'));</script>""" % GAME_ID)
    import hashlib
    v = hashlib.sha1(b''.join((out / n).read_bytes() for n in sorted(os.listdir(out))) + h.encode()).hexdigest()[:8]
    (out / 'index.html').write_text(h.replace('__V__', v), encoding='utf-8')
    for f in out.iterdir():
        if f.suffix in ('.js', '.css', '.html', '.txt'):
            s = f.read_text(encoding='utf-8'); assert not re.search('crazygames|sfx/|fonts/', s, re.I) or f.name in ('LICENSES.txt', 'OFL.txt') and 'crazygames' not in s.lower(), f.name
    Z.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(Z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for f in sorted(out.iterdir()): z.write(f, f.name)
print('ok', Z, Z.stat().st_size)
