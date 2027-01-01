#!/bin/sh
# Makes the CrazyGames upload: the built game plus their SDK script, every file in one flat folder. Run build.sh first.
# Usage: crazygames.sh [output folder, default /tmp/absurd-arena-shootout]; writes the folder and a zip beside it
set -e
cd "$(dirname "$0")/.."
OUT=${1:-/tmp/absurd-arena-shootout}; if [ -e "$OUT" ] || [ -e "$OUT.zip" ]; then echo "$OUT is there already: give a new name"; exit 1; fi; mkdir -p "$OUT"
cp sfx/*.m4a data/*.jpg data/*.png data/*.webp fonts/* LICENSES.txt "$OUT/"; for f in data/*.z; do cp "$f" "$OUT/$(basename "$f" .z).bin"; done
sed 's#"data/beasts\.z"#"beasts.bin"#g;s#"\([a-z]*\)\.z"#"\1.bin"#g;s#fetch("data/"+#fetch(#g;s#fetch("sfx/"+#fetch(#g' game.js > "$OUT/game.js"
sed 's#fonts/##g;s#<!--SDK-->#<script>window.FT_PORTAL=1</script><script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>#;s#<link rel="icon"[^>]*>##' index.html > "$OUT/index.html"
if grep -l 'sfx/\|"data/\|fonts/\|[a-z]\.z"' "$OUT/game.js" "$OUT/index.html"; then echo "a folder name is left"; exit 1; fi
grep -q crazygames-sdk-v3 "$OUT/index.html"
(cd "$OUT" && python3 -m zipfile -c "$OUT.zip" *); ls "$OUT" | wc -l; du -sk "$OUT" | cut -f1; ls -la "$OUT.zip"
