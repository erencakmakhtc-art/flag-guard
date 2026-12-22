#!/bin/sh
# Bundle src/ into game.js and refresh index.html. Needs: npm i three@0.188 esbuild (ESBUILD= can point at another copy).
# Music: node build/music.mjs (needs spessasynth_core and @jean-is/sounds). Balance: node build/bal.mjs
cd "$(dirname "$0")/.." || exit 1
B=${ESBUILD:-node_modules/.bin/esbuild}
"$B" src/main.js --bundle --minify --format=iife --target=es2020 --outfile=game.js --log-level=warning || exit 1
V=$(cat game.js sfx/*.mp3 | cksum | cut -d' ' -f1)
sed "s#src=\"game.js\"#src=\"game.js?v=$V\"#" page.html > index.html
ls -la game.js index.html
