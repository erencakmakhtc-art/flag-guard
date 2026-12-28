# Absurd Arena for CrazyGames with play statistics (Firebase), privacy in Settings and lighter loading on phones (2026-12-26), 2026-12-25 (Eren: "oyuncuların ne kadar süre kaldığını nerede koptuğunu anlamam lazım").
# Made from the package Eren sent to CrazyGames (flag-guard/absurd-arena-crazygames.zip, Dec 18 12:06 UTC, commit ce1c3b4); that zip and the live game are not touched.
# Run: python3 tools/make_cg_stats.py [firebase-config.json] [privacy-url]
#   firebase-config.json: the web app config from the Firebase console ({"apiKey":..., "appId":..., "measurementId":"G-...", ...}).
#   Without it the package is built with an empty config: the game runs and sends nothing; the config drops into assets/aa-config.js later.
import json, os, shutil, sys, zipfile
HERE = os.path.dirname(os.path.abspath(__file__)); ST = os.path.join(HERE, 'stats')
ESB = os.environ.get('ESBUILD', 'esbuild')   # esbuild, for the whitespace-only squeeze of the game code
BASE = '/mnt/project-files/flag-guard/absurd-arena-crazygames.zip'; OUT = '/tmp/cg-stats-build'
DOUT = '/mnt/project-files/flag-guard/absurd-arena-crazygames-26-aralik'   # the zip and the same files unpacked (index.html at the top) for a drag-in upload
ZOUT = os.path.join(DOUT, 'absurd-arena-crazygames-26-aralik.zip')
cfg = json.load(open(sys.argv[1])) if len(sys.argv) > 1 and sys.argv[1] not in ('', '-') else None
url = sys.argv[2] if len(sys.argv) > 2 else ''
if url and not url.startswith('https://'): sys.exit('privacy url must start with https://')
def rep(s, old, new):
    n = s.count(old)
    if n != 1: sys.exit(f'expected once, found {n}: {old[:70]}')
    return s.replace(old, new)
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT); zipfile.ZipFile(BASE).extractall(OUT)
shutil.copy(os.path.join(ST, 'fb.js'), os.path.join(OUT, 'assets', 'fb.js'))
keep = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId', 'measurementId']
fc = {k: cfg[k] for k in keep if cfg and k in cfg} if cfg else None
open(os.path.join(OUT, 'assets', 'aa-config.js'), 'w').write(
    "/* Absurd Arena play statistics. firebase: the web app config from the Firebase console (Project settings > Your apps > SDK setup and configuration > Config),\n"
    "   null = nothing is sent. privacyUrl: the public privacy policy page (https only), '' = the in-game panel shows no link.\n   notice: true shows a small first-open note at the edge of the screen (off: Eren wants privacy in Settings only). */\n"
    "window.AA_CFG = " + json.dumps({'firebase': fc, 'privacyUrl': url, 'notice': False}, indent=1) + ";\n")
p = os.path.join(OUT, 'index.html'); s = open(p, encoding='utf-8').read()
s = rep(s, '<script src="assets/l10n-data.js"></script>', '<script src="assets/aa-config.js"></script><script src="assets/l10n-data.js"></script>')
css = """#prvp { display: none; position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 33; width: min(520px, 92vw); max-height: 90vh; overflow: auto; padding: 22px 28px 20px; box-sizing: border-box; background: #0a1638; border: 1px solid rgba(120,160,255,.28); border-radius: 14px; box-shadow: 0 0 0 100vmax rgba(2,6,20,.62), 0 10px 40px rgba(0,0,0,.5); font-family: var(--qfont, sans-serif); color: #e8ecf4; text-align: left; }
#prvp h2 { margin: 0 0 10px; font-size: 22px; letter-spacing: 5px; color: #ffd23f; }
#prvp p { margin: 0 0 12px; font-size: 14px; line-height: 1.5; letter-spacing: .3px; }
#prvp .pl a { color: #ffd23f; font-weight: 800; font-size: 12px; letter-spacing: 1.5px; }
#prvn { position: fixed; right: 14px; bottom: 14px; z-index: 34; display: flex; align-items: center; gap: 10px; max-width: min(420px, calc(100vw - 28px)); padding: 10px 12px; box-sizing: border-box; background: rgba(10,22,56,.92); border: 1px solid rgba(120,160,255,.3); border-radius: 10px; color: #e8ecf4; font: 700 12px/1.35 var(--qfont, sans-serif); letter-spacing: .3px; transition: opacity .35s; }
#prvn.out { opacity: 0; } #prvn span { flex: 1; }
#prvn button { flex: none; padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(255,210,63,.55); background: rgba(255,210,63,.08); color: #ffd23f; font: 800 11px var(--qfont, sans-serif); letter-spacing: 1.2px; cursor: pointer; }
#prvn #prvnk { background: #ffd23f; color: #0a1638; }
html.touch #prvn { right: auto; bottom: auto; left: 10px; top: 62px; width: 250px; max-width: calc(100vw - 20px); flex-wrap: wrap; justify-content: flex-end; font-size: 11px; padding: 7px 9px; gap: 6px; }
html.touch #prvn span { flex: 1 1 100%; }
html.touch #prvp { max-height: 94vh; padding: 12px 20px 12px; }
html.touch #prvp h2 { font-size: 17px; margin-bottom: 6px; }
html.touch #prvp p { font-size: 12px; line-height: 1.35; margin-bottom: 7px; }
html.touch #prvp .pl { margin-bottom: 8px; }
"""
s = rep(s, '</style>\n<script type="importmap">', css + '</style>\n<script type="importmap">')
s = rep(s, '  <div class="sg mo">PROGRESS</div>', '  <div class="sg">PRIVACY</div>\n  <div class="sr"><span>SHARE PLAY STATISTICS</span><button class="tg" id="stsb"></button></div>\n  <div class="sr"><span>PRIVACY POLICY</span><button class="sbt" id="prvb">READ</button></div>\n  <div class="sg mo">PROGRESS</div>')
panel = """<div id="prvp"><h2>PRIVACY</h2>
<p>To make Absurd Arena better, the game counts how long people play, which stage they reach, where they fall and where they stop playing.</p>
<p>This goes to Google Analytics for Firebase with a random number kept in this browser, your device and browser type and your rough location (country or city). The game never reads your name, email or CrazyGames account.</p>
<p>You can switch it off in the settings under SHARE PLAY STATISTICS. CrazyGames keeps its own data under its own privacy policy.</p>
<p class="pl"><a id="prvl" target="_blank" rel="noopener">READ THE FULL PRIVACY POLICY</a></p>
<button id="prvx" class="qbt gd sm"><span><b>DONE</b></span></button></div>
"""
s = rep(s, '<div id="fpsv" class="hud"></div>', panel + '<div id="fpsv" class="hud"></div>')
s = rep(s, 'function startWave() {\n  game.wave++;', 'function startWave() {\n  game.wave++; try { window.__aaStat && window.__aaStat.wave(game.wave); } catch (e) {}')
s = rep(s, "Object.assign(game, { wave: 1, phase: 'fight' });", "Object.assign(game, { wave: 1, phase: 'fight' }); try { window.__aaStat && window.__aaStat.wave(1); } catch (e) {}")   # stage 1 starts here, not in startWave
s = rep(s, "CG.boot.then(SDK => { if (!SDK) return; try {", open(os.path.join(ST, 'stats.js')).read() + "CG.boot.then(SDK => { if (!SDK) return; try {")

# ---- 2026-12-26 lighter loading on phones (Eren: "mobilde gerçekten çok uzun sürüyor yüklenme süresi ... gereksiz assetleri ya da önemsiz olanları düşür"). Desktop looks and play stay the same.
# 1. the CrazyGames SDK starts as the page opens, not after the 600 KB game code has arrived and run, so their loading bar and loadingStart come seconds sooner
early = '''<script>/* 2026-12-26: on CrazyGames the SDK starts here, as the page opens (the game code picks it up from window.__cgBoot) */
(() => { let anc = ''; try { anc = [...(location.ancestorOrigins || [])].join(' '); } catch (e) {} const q = new URLSearchParams(location.search);
  if (!(q.has('cg') || /crazygames/i.test(location.hostname) || (window.top !== window && /crazygames/i.test(document.referrer + ' ' + anc)))) return;
  window.__cgBoot = new Promise(res => { const sc = document.createElement('script'); sc.src = 'https://sdk.crazygames.com/crazygames-sdk-v3.js'; sc.onload = async () => { try { const SDK = window.CrazyGames.SDK; await SDK.init(); try { SDK.game.loadingStart(); } catch (e) {} res(SDK); } catch (e) { res(null); } }; sc.onerror = () => res(null); document.head.appendChild(sc); }); })();
</script>'''
s = rep(s, '<body>', '<body>' + early)
s = rep(s, "CG.boot = new Promise(res => { const sc = document.createElement('script'); sc.src = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';",
        "CG.boot = window.__cgBoot ? window.__cgBoot.then(SDK => { if (SDK) { CG.sdk = SDK; CG.on = true; } return SDK; }) : new Promise(res => { const sc = document.createElement('script'); sc.src = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';")
# 2. phones load a lighter soldier: the same mesh and bones, textures at 512 px instead of 1024, without the three walk/run clips the game never plays (moves.glb has its own); made by stats/soldier_m.mjs
shutil.copy(os.path.join(ST, 'Soldier_m.glb'), os.path.join(OUT, 'assets', 'Soldier_m.glb'))
s = rep(s, '<link rel="preload" as="fetch" crossorigin href="assets/Soldier.glb">',
        '''<script>/* 2026-12-26: phones (the same test as the game's TOUCH) fetch the lighter soldier */ (() => { const q = new URLSearchParams(location.search), t = q.has('touch') || (!q.has('notouch') && (/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || (!!window.matchMedia && matchMedia('(pointer: coarse)').matches && !matchMedia('(hover: hover)').matches)));
  window.__aaSoldier = t ? 'assets/Soldier_m.glb' : 'assets/Soldier.glb'; const l = document.createElement('link'); l.rel = 'preload'; l.as = 'fetch'; l.crossOrigin = 'anonymous'; l.href = window.__aaSoldier; document.head.appendChild(l); })();</script>''')
s = rep(s, "L.loadAsync('assets/Soldier.glb', e => ldProg(1, e)", "L.loadAsync(window.__aaSoldier || 'assets/Soldier.glb', e => ldProg(1, e)")
# 3. the game code without its comments and spacing (names and code unchanged): 294 KB -> 220 KB over the wire
import re, subprocess
m = list(re.finditer(r'<script type="module">(.*?)</script>', s, re.S)); assert len(m) == 1
open('/tmp/cg-mod.js', 'w', encoding='utf-8').write(m[0].group(1))
subprocess.run([ESB, '/tmp/cg-mod.js', '--minify-whitespace', '--format=esm', '--target=es2022', '--outfile=/tmp/cg-mod.min.js', '--log-level=error'], check=True)
s = s[:m[0].start(1)] + open('/tmp/cg-mod.min.js', encoding='utf-8').read() + s[m[0].end(1):]
open(p, 'w', encoding='utf-8').write(s)
add = json.load(open(os.path.join(ST, 'l10n-add.json')))
with open(os.path.join(OUT, 'assets', 'l10n-data.js'), 'a', encoding='utf-8') as f:
    f.write('\n/* 2026-12-25: privacy notice and settings words (CrazyGames stats package only) */\n')
    for l, d in add.items(): f.write('Object.assign(window.L10N_DATA[%s], %s);\n' % (json.dumps(l), json.dumps(d, ensure_ascii=False)))
shutil.rmtree(DOUT, ignore_errors=True); os.makedirs(DOUT)
shutil.copytree(OUT, os.path.join(DOUT, 'dosyalar'))
with zipfile.ZipFile(ZOUT, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, _, files in os.walk(OUT):
        for fn in sorted(files):
            fp = os.path.join(root, fn); zf.write(fp, os.path.relpath(fp, OUT))
print('ok', ZOUT, os.path.getsize(ZOUT), 'config' if fc else 'NO CONFIG', url or 'no privacy url')
