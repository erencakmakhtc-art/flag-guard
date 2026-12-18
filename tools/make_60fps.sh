#!/bin/sh
# Builds the 60 fps test copy at 60fps/index.html from the live index.html (Eren, 2026-12-18: "ayrı linkte 60fps").
# Same game and same save; only the frame limit is 60 instead of 30. Not part of the CrazyGames zip (cg_zip.sh takes index.html, assets, vendor).
# Usage: sh tools/make_60fps.sh
set -e
cd "$(dirname "$0")/.."
mkdir -p 60fps
sed -e '0,/<head>/s//<head><base href="..\/"><meta name="robots" content="noindex">/' \
    -e 's/^function fpsTarget() { return 30; }.*$/function fpsTarget() { return 60; }   \/* 60fps test copy, made by tools\/make_60fps.sh *\//' index.html > 60fps/index.html
grep -c 'return 60; }' 60fps/index.html
grep -c '<base href="../">' 60fps/index.html
