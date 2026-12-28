#!/bin/sh
# Makes the CrazyGames upload: a portal build (their SDK, no full screen button, no test helpers), every file in one flat folder, plus a zip.
# Usage: ESBUILD=/path/esbuild build/pack.sh [output folder, default /tmp/krakatoon-crazygames]. HELPERS=1 keeps the ?dev test helpers (never upload that one).
set -e
cd "$(dirname "$0")/.."
B=${ESBUILD:-node_modules/.bin/esbuild}; OUT=${1:-/tmp/krakatoon-crazygames}; mkdir -p "$OUT"
[ -n "$HELPERS" ] && N= || N=--define:NODEV=true
"$B" src/main.js --bundle --minify --format=iife --target=es2020 --define:PORTAL=true $N --outfile="$OUT/game.js" --log-level=warning
cp sfx/*.mp3 sfx/*.txt fonts/*.woff2 fonts/*.txt LICENSES.txt icon.png "$OUT/"
sed -e 's#fonts/##g' -e 's#<!--SDK-->#<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>#' page.html > "$OUT/index.html"
if grep -l "sfx/\|fonts/" "$OUT/game.js" "$OUT/index.html"; then echo "a path still points into a folder"; exit 1; fi
rm -f "$OUT.zip"; (cd "$OUT" && python3 -m zipfile -c "$OUT.zip" *); ls "$OUT" | wc -l; du -sk "$OUT" | cut -f1; ls -la "$OUT.zip"
