#!/bin/sh
# Makes the upload package for CrazyGames from the live build (run build/build.sh first): build/crazygames.sh out.zip
# Only this copy loads the portal's SDK and hides our own fullscreen button. Ads stay off (Basic Launch allows none); window.FT_ADS=1 turns them on for a full launch.
set -e
cd "$(dirname "$0")/.."; OUT=$1; T=$(mktemp -d); mkdir "$T/g"
cp -r game.js icon.png data fonts sfx "$T/g/"
sed 's#<!--SDK-->#<script>window.FT_PORTAL=1</script><script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>#' index.html > "$T/g/index.html"
grep -q crazygames-sdk-v3 "$T/g/index.html"
rm -f "$OUT"; (cd "$T/g" && python3 -c "
import zipfile,os,sys
z=zipfile.ZipFile(sys.argv[1],'w',zipfile.ZIP_DEFLATED,compresslevel=9)
for r,d,f in sorted(os.walk('.')):
    for n in sorted(f):
        p=os.path.relpath(os.path.join(r,n),'.');z.write(p,p)
print(len(z.namelist()),'files')" "$OUT")
ls -la "$OUT"
