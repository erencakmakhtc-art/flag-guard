# Absurd Arena for GamePix: the CrazyGames package with the CrazyGames SDK switched off and no other SDK (GamePix allows SDK-free games
# and bans third-party SDKs). The live game and the other portal packages are not touched. Run: python3 tools/make_gpx.py
import os, shutil, sys, zipfile
OUT = '/tmp/gpx-build'; Z = '/mnt/project-files/flag-guard/absurd-arena-gamepix.zip'
shutil.rmtree(OUT, ignore_errors=True); zipfile.ZipFile('/mnt/project-files/flag-guard/absurd-arena-crazygames.zip').extractall(OUT)
p = os.path.join(OUT, 'index.html'); s = open(p, encoding='utf-8').read()
old = "CG.want = Q.has('cg') || /crazygames/i.test(location.hostname) || (window.top !== window && /crazygames/i.test(document.referrer + ' ' + anc));"
if s.count(old) != 1: sys.exit('CG.want line not found once')
open(p, 'w', encoding='utf-8').write(s.replace(old, 'CG.want = false;'))
with zipfile.ZipFile(Z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, dirs, files in os.walk(OUT):
        dirs.sort(); rel = os.path.relpath(root, OUT)
        if rel != '.': zf.write(root, rel + '/')
        for f in sorted(files):
            fp = os.path.join(root, f); zf.write(fp, os.path.relpath(fp, OUT))
print('ok', os.path.getsize(Z))
