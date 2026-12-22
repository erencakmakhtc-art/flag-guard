#!/bin/sh
# Makes the CrazyGames upload: the built game plus their SDK script. Run build.sh first. Output: ${1:-/tmp/starburrow-crazygames.zip}
set -e
cd "$(dirname "$0")/.."
OUT=${1:-/tmp/starburrow-crazygames.zip}; T=$(mktemp -d)
cp -r game.js style.css icon.png sfx fonts "$T/"
sed 's#<!--PORTAL-->#<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>#' index.html > "$T/index.html"
rm -f "$OUT"; (cd "$T" && python3 -m zipfile -c "$OUT" *); ls -la "$OUT"
