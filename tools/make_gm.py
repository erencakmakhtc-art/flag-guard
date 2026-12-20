# Absurd Arena for GameMonetize: made from the CrazyGames package (same game as live), with the GameMonetize SDK in place of the CrazyGames one.
# The live game and the other portal packages are not touched. Run: python3 tools/make_gm.py <GameMonetize game id> [out.zip]
import os, shutil, sys, zipfile
if len(sys.argv) < 2: sys.exit('usage: make_gm.py <gameId> [out.zip]')
GAME_ID = sys.argv[1]
Z = sys.argv[2] if len(sys.argv) > 2 else '/mnt/project-files/flag-guard/absurd-arena-gamemonetize.zip'
OUT = '/tmp/gm-build'; SRC = '/tmp/gm-cgpkg'
shutil.rmtree(SRC, ignore_errors=True); zipfile.ZipFile('/mnt/project-files/flag-guard/absurd-arena-crazygames.zip').extractall(SRC)
def rep(s, old, new):
    n = s.count(old)
    if n != 1: sys.exit(f'expected once, found {n}: {old[:70]}')
    return s.replace(old, new)
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(SRC, OUT)
p = os.path.join(OUT, 'index.html'); s = open(p, encoding='utf-8').read()
head = ('<head>\n<script>window.__gmQ = []; window["SDK_OPTIONS"] = { gameId: "' + GAME_ID + '", onEvent: function (a) { if (window.__gmEv) window.__gmEv(a.name); else window.__gmQ.push(a.name); } };\n'
        "(function (a, b, c) { var d = a.getElementsByTagName(b)[0]; if (a.getElementById(c)) return; a = a.createElement(b); a.id = c; a.src = 'https://api.gamemonetize.com/sdk.js'; d.parentNode.insertBefore(a, d); }(document, 'script', 'gamemonetize-sdk'));</script>")
s = rep(s, '<head>', head)
s = rep(s, "CG.want = Q.has('cg') || /crazygames/i.test(location.hostname) || (window.top !== window && /crazygames/i.test(document.referrer + ' ' + anc));", "CG.want = false;")
gm = r'''/* GAMEMONETIZE: while an ad plays (SDK_GAME_PAUSE) the sound is off; SDK_GAME_START brings it back. An ad (showBanner) comes when the
   player chooses FIGHT AGAIN after a fall, by his own click and outside the fight; the new fight starts once the ad is over. */
const GMX = { ad: false, ok: false, wait: null };
window.__gmEv = n => { if (n === 'SDK_GAME_PAUSE') { GMX.ad = true; CG.mute = true; applyAudio(); } else if (n === 'SDK_GAME_START') { GMX.ad = false; CG.mute = false; applyAudio(); if (GMX.wait) { const f = GMX.wait; GMX.wait = null; f(); } } };
for (const n of (window.__gmQ || [])) window.__gmEv(n); window.__gmQ = [];
el('again').addEventListener('click', e => { if (GMX.ok) { GMX.ok = false; return; } const S = window.sdk; if (!S || typeof S.showBanner !== 'function') return; e.stopImmediatePropagation();
  let done = false; const go = () => { if (done) return; done = true; GMX.wait = null; if (GMX.ad) { GMX.ad = false; CG.mute = false; applyAudio(); } GMX.ok = true; el('again').click(); };
  GMX.wait = go; try { S.showBanner(); } catch (e2) { go(); }
  setTimeout(() => { if (!GMX.ad) go(); }, 4000); setTimeout(go, 60000); }, true);
'''
s = rep(s, "CG.boot.then(SDK => { if (!SDK) return; try {", gm + "CG.boot.then(SDK => { if (!SDK) return; try {")
open(p, 'w', encoding='utf-8').write(s)
with zipfile.ZipFile(Z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, dirs, files in os.walk(OUT):
        dirs.sort()
        rel = os.path.relpath(root, OUT)
        if rel != '.': zf.write(root, rel + '/')   # folder entries too: GameMonetize's unpacker may need them
        for f in sorted(files):
            fp = os.path.join(root, f); zf.write(fp, os.path.relpath(fp, OUT))
print('ok', os.path.getsize(Z))
