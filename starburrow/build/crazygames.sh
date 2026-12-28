#!/bin/sh
# Makes the CrazyGames upload: the built game plus their SDK script, every file in one flat folder. Run build.sh first.
# Usage: crazygames.sh [output folder, default /tmp/starburrow-crazygames]; writes the folder and a zip beside it
set -e
cd "$(dirname "$0")/.."
OUT=${1:-/tmp/starburrow-crazygames}; rm -rf "$OUT" "$OUT.zip"; mkdir -p "$OUT"
cp sfx/*.mp3 fonts/*.woff2 fonts/OFL.txt LICENSES.txt icon.png "$OUT/"
sed 's#`sfx/\${#`${#g' game.js > "$OUT/game.js"; sed 's#url(fonts/#url(#g' style.css > "$OUT/style.css"
sed 's#<!--PORTAL-->#<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>#' index.html > "$OUT/index.html"
! grep -l 'sfx/\|fonts/' "$OUT"/*.js "$OUT"/*.css "$OUT"/*.html
(cd "$OUT" && python3 -m zipfile -c "$OUT.zip" *); ls "$OUT" | wc -l; du -sk "$OUT" | cut -f1; ls -la "$OUT.zip"
