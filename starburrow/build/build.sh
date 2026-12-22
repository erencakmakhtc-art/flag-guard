#!/bin/sh
# Bundles src/ into game.js. Needs esbuild on the path (npm i -g esbuild) or ESBUILD=/path/to/esbuild
set -e
cd "$(dirname "$0")/.."
"${ESBUILD:-esbuild}" src/main.js --bundle --minify --format=esm --target=es2020 --charset=utf8 --outfile=game.js --log-level=warning
V=$(cat game.js style.css sfx/*.mp3 index.src.html | sha1sum | cut -c1-8)
sed "s/__V__/$V/g" index.src.html > index.html
ls -la game.js index.html | awk '{print $5,$9}'
