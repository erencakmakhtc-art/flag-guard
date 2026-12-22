#!/bin/sh
# Bundle src/ into game.js and refresh index.html (npm install once before the first build).
# Models: ART=1 build/build.sh  re-makes data/m.bin and data/w.bin from art/ first (about a minute).
cd "$(dirname "$0")/.." || exit 1
if [ -n "$ART" ]; then mkdir -p cache && node art/build.mjs data/m.bin && node art/world.mjs data/w.bin || exit 1; fi
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=game.js --log-level=warning || exit 1
V=$(cat game.js data/* | cksum | cut -d' ' -f1)
sed "s#game.js\"#game.js?v=$V\"#" page.html > index.html
ls -la game.js index.html
