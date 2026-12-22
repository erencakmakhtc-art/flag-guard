#!/bin/sh
# Bundle src/ into game.js and refresh index.html. Needs node_modules with three and esbuild next to this folder or linked here.
cd "$(dirname "$0")/.." || exit 1
node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=game.js --log-level=warning || exit 1
V=$(cat game.js snd/* 2>/dev/null | cksum | cut -d' ' -f1)
sed "s#src=\"game.js\"#src=\"game.js?v=$V\"#" page.html > index.html
ls -la game.js index.html
