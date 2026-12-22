#!/bin/sh
# Bundle src/ into game.js and refresh index.html. Needs only bun (three.js and fflate are in src/lib).
cd "$(dirname "$0")/.." || exit 1
"${BUN:-bun}" build src/main.js --minify --format=iife --target=browser --outfile=game.js || exit 1
V=$(cat game.js data/* | cksum | cut -d' ' -f1)
sed "s#src=\"game.js\"#src=\"game.js?v=$V\"#" page.html > index.html
ls -la game.js index.html
