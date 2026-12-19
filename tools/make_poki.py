# Absurd Arena for Poki: made from the CrazyGames package (same game as live), with the Poki SDK in place of the CrazyGames one.
# The live game and the CrazyGames package are not touched. Run: python3 make_poki.py
import os, shutil, sys, zipfile
OUT = '/tmp/poki-build'; SRC = '/tmp/poki-cgpkg'
shutil.rmtree(SRC, ignore_errors=True); zipfile.ZipFile('/mnt/project-files/flag-guard/absurd-arena-crazygames.zip').extractall(SRC)
def rep(s, old, new):
    n = s.count(old)
    if n != 1: sys.exit(f'expected once, found {n}: {old[:70]}')
    return s.replace(old, new)
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(SRC, OUT)
p = os.path.join(OUT, 'index.html'); s = open(p, encoding='utf-8').read()
s = rep(s, '<head>', '<head>\n<script src="https://game-cdn.poki.com/scripts/v2/poki-sdk.js"></script>')
# the CrazyGames SDK is never loaded here
s = rep(s, "CG.want = Q.has('cg') || /crazygames/i.test(location.hostname) || (window.top !== window && /crazygames/i.test(document.referrer + ' ' + anc));",
        "CG.want = false;")
# Poki: start the SDK, tell it when loading ends and when play starts and stops; an ad break when the player starts again after a fall
poki = r'''/* POKI: the SDK is started at once; whether it starts or not, the game goes on. Loading finished = the fighters are in.
   gameplayStart/Stop follow the same rule as on CrazyGames (playing = the fight is on screen, not over, no menu, no card table).
   An ad break (commercialBreak) comes when the player chooses FIGHT AGAIN after a fall: sound is off while it plays. */
const PK = { sdk: null, pl: null, ad: false };
(() => { const S = window.PokiSDK; if (!S) return; const go = () => { PK.sdk = S;
    { const w = setInterval(() => { if (WAR.ok) { clearInterval(w); try { S.gameLoadingFinished(); } catch (e) {} } }, 300); }
    setInterval(() => { const pl = !PK.ad && started && !game.over && el('start').style.display === 'none' && !game.chap; if (pl !== PK.pl) { PK.pl = pl; try { pl ? S.gameplayStart() : S.gameplayStop(); } catch (e) {} } }, 300); };
  try { S.init().then(go).catch(go); } catch (e) {} })();
el('again').addEventListener('click', e => { if (!PK.sdk || PK.ad || PK.ok) { PK.ok = false; return; } e.stopImmediatePropagation(); PK.ad = true; CG.mute = true; applyAudio();
  const back = () => { PK.ad = false; CG.mute = false; applyAudio(); PK.ok = true; el('again').click(); };
  try { PK.sdk.commercialBreak(() => { CG.mute = true; applyAudio(); }).then(back, back); } catch (e2) { back(); } }, true);
'''
s = rep(s, "CG.boot.then(SDK => { if (!SDK) return; try {", poki + "CG.boot.then(SDK => { if (!SDK) return; try {")
open(p, 'w', encoding='utf-8').write(s)
z = '/mnt/project-files/flag-guard/absurd-arena-poki.zip'
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, _, files in os.walk(OUT):
        for f in sorted(files):
            fp = os.path.join(root, f); zf.write(fp, os.path.relpath(fp, OUT))
print('ok', os.path.getsize(z))
