# Absurd Arena for GameDistribution: made from the CrazyGames package (same game as live), with the GD SDK in place of the CrazyGames one.
# The live game and the CrazyGames / Poki packages are not touched. Run: python3 tools/make_gd.py
import os, shutil, sys, zipfile
GAME_ID = 'fc5473646c334d9bac6910f9661dc3cb'   # Absurd Arena in the GameDistribution developer panel (2026-12-20)
OUT = '/tmp/gd-build'; SRC = '/tmp/gd-cgpkg'
shutil.rmtree(SRC, ignore_errors=True); zipfile.ZipFile('/mnt/project-files/flag-guard/absurd-arena-crazygames.zip').extractall(SRC)
def rep(s, old, new):
    n = s.count(old)
    if n != 1: sys.exit(f'expected once, found {n}: {old[:70]}')
    return s.replace(old, new)
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(SRC, OUT)
p = os.path.join(OUT, 'index.html'); s = open(p, encoding='utf-8').read()
head = ('<head>\n<script>window.__gdQ = []; window["GD_OPTIONS"] = { gameId: "' + GAME_ID + '", onEvent: function (e) { if (window.__gdEv) window.__gdEv(e.name); else window.__gdQ.push(e.name); } };\n'
        "(function (d, s, id) { var js, fjs = d.getElementsByTagName(s)[0]; if (d.getElementById(id)) return; js = d.createElement(s); js.id = id; js.src = 'https://html5.api.gamedistribution.com/main.min.js'; fjs.parentNode.insertBefore(js, fjs); }(document, 'script', 'gamedistribution-jssdk'));</script>")
s = rep(s, '<head>', head)
s = rep(s, "CG.want = Q.has('cg') || /crazygames/i.test(location.hostname) || (window.top !== window && /crazygames/i.test(document.referrer + ' ' + anc));", "CG.want = false;")
gd = r'''/* GAMEDISTRIBUTION: while an ad plays (SDK_GAME_PAUSE) the sound is off; SDK_GAME_START brings it back. An ad break (showAd) comes when the
   player chooses FIGHT AGAIN after a fall, by his own click and outside the fight; the new fight starts once the ad is over. */
const GDX = { ad: false, ok: false, wait: null };
window.__gdEv = n => { if (n === 'SDK_GAME_PAUSE') { GDX.ad = true; CG.mute = true; applyAudio(); } else if (n === 'SDK_GAME_START') { GDX.ad = false; CG.mute = false; applyAudio(); if (GDX.wait) { const f = GDX.wait; GDX.wait = null; f(); } } };
for (const n of (window.__gdQ || [])) window.__gdEv(n); window.__gdQ = [];
el('again').addEventListener('click', e => { if (GDX.ok) { GDX.ok = false; return; } const S = window.gdsdk; if (!S || typeof S.showAd !== 'function') return; e.stopImmediatePropagation();
  let done = false; const go = () => { if (done) return; done = true; GDX.wait = null; if (GDX.ad) { GDX.ad = false; CG.mute = false; applyAudio(); } GDX.ok = true; el('again').click(); };
  GDX.wait = go; try { const pr = S.showAd(); if (pr && pr.then) pr.then(() => setTimeout(() => { if (!GDX.ad) go(); }, 300), go); } catch (e2) { go(); }
  setTimeout(() => { if (!GDX.ad) go(); }, 4000); setTimeout(go, 60000); }, true);
'''
s = rep(s, "CG.boot.then(SDK => { if (!SDK) return; try {", gd + "CG.boot.then(SDK => { if (!SDK) return; try {")
open(p, 'w', encoding='utf-8').write(s)
z = '/mnt/project-files/flag-guard/absurd-arena-gamedistribution.zip'
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, _, files in os.walk(OUT):
        for f in sorted(files):
            fp = os.path.join(root, f); zf.write(fp, os.path.relpath(fp, OUT))
print('ok', os.path.getsize(z))
