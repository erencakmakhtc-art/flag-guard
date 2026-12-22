#!/bin/sh
# src/ -> game.js (needs: npm i three esbuild)
cd "$(dirname "$0")" || exit 1
node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=out/game.js --log-level=warning || exit 1
cp style.css out/; V=$(cat out/game.js out/style.css | cksum | cut -d' ' -f1)
sed "s#game.js#game.js?v=$V#;s#style.css#style.css?v=$V#" page.html > out/index.html
ls -la out/game.js
