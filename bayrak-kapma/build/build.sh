#!/bin/sh
# Bundle src/ into game.js and refresh index.html. Needs: npm i three@0.188 esbuild (run from anywhere).
#   build/build.sh            live build
#   node build/pack.mjs       only when models change (writes build/raw/*.bin), then node build/shrink.mjs (writes data/*.z); python3 build/textures.py for textures
cd "$(dirname "$0")/.." || exit 1
B=${ESBUILD:-node_modules/.bin/esbuild}
"$B" src/main.js --bundle --minify --format=iife --target=es2020 --outfile=game.js --log-level=warning
V=$(cat game.js page.html data/* | cksum | cut -d' ' -f1)
sed "s#src=\"game.js\"#src=\"game.js?v=$V\"#;s#const V=''#const V='?v=$V'#" page.html > index.html
ls -la game.js index.html
