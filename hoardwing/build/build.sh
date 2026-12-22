#!/bin/sh
# Bundle src/ into game.js and refresh index.html. Needs: npm i three@0.188 esbuild fflate (plus meshoptimizer for the models).
#   build/build.sh             live build
#   node build/terrain.mjs     only when the map changes      node build/dragons.mjs   only when the dragons change
#   python3 build/music.py, python3 build/sfx.py              sounds (needs fluidsynth, fluid-soundfont-gm, ffmpeg)
cd "$(dirname "$0")/.." || exit 1
B=${ESBUILD:-node_modules/.bin/esbuild}
V=$(cat src/*.js data/* | cksum | cut -d' ' -f1)
"$B" src/main.js --bundle --minify --format=iife --target=es2020 --outfile=game.js --log-level=warning || exit 1
sed -i "s/__V__/$V/g" game.js
sed "s#src=\"game.js\"#src=\"game.js?v=$V\"#" page.html > index.html
ls -la game.js index.html
