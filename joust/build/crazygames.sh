#!/bin/sh
# Makes the CrazyGames upload: the built game plus their SDK script, every file in one flat folder. Run build.sh first.
# Usage: crazygames.sh [output folder, default /tmp/absurd-arena-joust]; writes the folder and a zip beside it
set -e
cd "$(dirname "$0")/.."
OUT=${1:-/tmp/absurd-arena-joust}; rm -rf "$OUT" "$OUT.zip"; mkdir -p "$OUT"
cp sfx/*.m4a data/*.jpg data/*.png fonts/* LICENSES.txt "$OUT/"; for f in data/*.z; do cp "$f" "$OUT/$(basename "$f" .z).bin"; done
sed 's#"\([a-z]*\)\.z"#"\1.bin"#g;s#"data/"+#+#g;s#"data/#"#g;s#"sfx/"+#""+#g;s#`sfx/#`#g;s#fetch(+#fetch(#g' game.js > "$OUT/game.js"
sed 's#fonts/##g;s#data/##g;s#<script src="game.js#<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script><script>window.FT_PORTAL=1</script><script src="game.js#;s#<link rel="icon"[^>]*>##;s#<meta property="og:[^>]*>##g;s#<meta name="twitter[^>]*>##g' index.html > "$OUT/index.html"
if grep -o '.\{30\}\(sfx/\|data/\|fonts/\|\.z"\).\{10\}' "$OUT/game.js" "$OUT/index.html"; then echo "left over paths"; exit 1; fi
node --check "$OUT/game.js"
(cd "$OUT" && python3 -m zipfile -c "$OUT.zip" *); ls "$OUT" | wc -l; du -sk "$OUT" | cut -f1; ls -la "$OUT.zip"
