#!/bin/sh
# Bundle src/ into game.js and refresh index.html. Needs three@0.180 and esbuild: NM=/path/to/node_modules build/build.sh
cd "$(dirname "$0")/.." || exit 1
NM=${NM:-node_modules}
NODE_PATH="$NM" "$NM/.bin/esbuild" src/main.js --bundle --minify --format=iife --target=es2020 --outfile=game.js --log-level=warning || exit 1
V=$(cat game.js data/* | cksum | cut -d" " -f1)
sed "s#src=\"game.js\"#src=\"game.js?v=$V\"#" page.html > index.html
ls -la game.js index.html
