#!/bin/sh
# Makes the CrazyGames copy: the built game plus their SDK script, every file in one flat folder. Run build.sh first.
# Usage: crazygames.sh [output folder, default /tmp/absurd-arena-crown] [zip]; only the folder, unless the word zip is given
set -e
cd "$(dirname "$0")/.."
OUT=${1:-/tmp/absurd-arena-crown}; [ ! -e "$OUT" ] || { echo "$OUT is already there, choose a new folder"; exit 1; }; mkdir -p "$OUT"
cp sfx/*.m4a data/*.jpg data/*.png fonts/* LICENSES.txt "$OUT/"; for f in data/*.z; do cp "$f" "$OUT/$(basename "$f" .z).bin"; done
sed 's#"data/\([a-z]*\)\.z"#"\1.bin"#g;s#"data/"+#+#g;s#"data/#"#g;s#"sfx/"#""#g;s#`sfx/#`#g' game.js > "$OUT/game.js"
sed 's#fonts/##g;s#<script src="game.js#<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script><script>window.FT_PORTAL=1</script><script src="game.js#;s#<link rel="icon"[^>]*>##' index.html > "$OUT/index.html"
! grep -l 'sfx/\|data/[a-z]*\.\|fonts/\|\.z"' "$OUT/game.js" "$OUT/index.html"
ls "$OUT" | wc -l; du -sk "$OUT" | cut -f1; if [ "${2:-}" = zip ]; then (cd "$OUT" && python3 -m zipfile -c "$OUT.zip" *); ls -la "$OUT.zip"; fi
