#!/bin/sh
# Makes the upload package for Poki from the live build (run build/build.sh first): build/poki.sh out.zip
# Only this copy loads Poki's SDK. The live game and the CrazyGames package stay as they are.
set -e
cd "$(dirname "$0")/.."; OUT=$1; T=$(mktemp -d); mkdir "$T/g"
cp -r game.js icon.png data fonts sfx "$T/g/"; cp build/poki-bridge.js "$T/g/poki-bridge.js"
sed 's#<!--SDK-->#<script src="https://game-cdn.poki.com/scripts/v2/poki-sdk.js"></script><script src="poki-bridge.js"></script>#' index.html > "$T/g/index.html"
grep -q poki-sdk "$T/g/index.html"
python3 -c "
import zipfile,os,sys
os.chdir(sys.argv[2]);z=zipfile.ZipFile(sys.argv[1],'w',zipfile.ZIP_DEFLATED,compresslevel=9)
for r,d,f in sorted(os.walk('.')):
    for n in sorted(f):
        p=os.path.relpath(os.path.join(r,n),'.');z.write(p,p)
print(len(z.namelist()),'files')" "$OUT" "$T/g"
ls -la "$OUT"
