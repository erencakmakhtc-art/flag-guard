#!/bin/sh
# The game's one script and its page. Models: build/pack.mjs + build/shrink.mjs, sounds: build/sounds.py
cd "$(dirname "$0")" && node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2021 --charset=utf8 --legal-comments=none --outfile=game.js --log-level=warning && v=$(cksum game.js data/* | cksum | cut -d' ' -f1) && sed "s/game\.js\"/game.js?v=$v\"/" page.html > index.html && ls -l game.js index.html
