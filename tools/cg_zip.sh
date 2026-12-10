#!/bin/sh
# Builds the zip to upload to CrazyGames: only what the game loads (index.html, assets, vendor).
# Usage: sh tools/cg_zip.sh   ->  dist/knight-arena-crazygames.zip
set -e
cd "$(dirname "$0")/.."
mkdir -p dist
rm -f dist/knight-arena-crazygames.zip
zip -rq dist/knight-arena-crazygames.zip index.html assets vendor -x '*.DS_Store'
ls -lh dist/knight-arena-crazygames.zip
