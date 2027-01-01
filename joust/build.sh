#!/bin/sh
# The game's one script and its page. Models: build/kit.mjs and build/bpack.mjs, sounds: build/audio.py
cd "$(dirname "$0")" && node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2021 --legal-comments=none --outfile=game.js --log-level=warning && v=$(cksum game.js data/* sfx/* | cksum | cut -d' ' -f1) && sed "s/game\.js\"/game.js?v=$v\"/;s/data\/t\([0-9]\)\.jpg/data\/t\1.jpg?v=$v/g" page.html > index.html && ls -l game.js index.html
