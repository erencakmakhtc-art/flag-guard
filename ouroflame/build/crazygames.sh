#!/bin/sh
# Makes the CrazyGames upload: the built game plus their SDK script, every file in one flat folder. Run build.sh first.
# Usage: crazygames.sh [output folder, default /tmp/absurd-arena-dragons]; writes the folder and a zip beside it
set -e
cd "$(dirname "$0")/.."
OUT=${1:-/tmp/absurd-arena-dragons}; rm -rf "$OUT" "$OUT.zip"; mkdir -p "$OUT"
cp sfx/*.m4a data/*.webp data/*.png fonts/* LICENSES.txt "$OUT/"; for f in data/*.z; do b=$(basename "$f" .z); cp "$f" "$OUT/$b.bin"; done
sed 's#"data/"#""#g;s#"sfx/m_"#"m_"#g;s#"sfx/"#""#g;s#"\(hgt\|dragon\|staff\)\.z"#"\1.bin"#g' game.js > "$OUT/game.js"
sed 's#fonts/##g;s#<script src="game.js#<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script><script src="game.js#;/og:title/d;/rel="icon"/s#<link rel="icon"[^>]*><link rel="apple-touch-icon"[^>]*>##' index.html > "$OUT/index.html"
! grep -l '"sfx/\|"data/\|fonts/\|\.z"' "$OUT/game.js" "$OUT/index.html"
(cd "$OUT" && python3 -m zipfile -c "$OUT.zip" *); ls "$OUT" | wc -l; du -sk "$OUT" | cut -f1; ls -la "$OUT.zip"
