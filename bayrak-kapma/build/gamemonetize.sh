#!/bin/sh
# Makes the upload package for GameMonetize from the live build (run build/build.sh first): build/gamemonetize.sh <gameId> out.zip
# Their panel drops zips much over 2.6 MB, so this copy alone gets smaller sounds and a more compressed texture sheet.
# It also drops, without a word, a zip that holds a packed data file it can not read, a font file or a file without an extension: so the
# models travel as base64 text (gm-bridge.js hands them to the game as they were) and the fonts inside the page. The live game and the other packages stay as they are.
set -e
cd "$(dirname "$0")/.."; GID=$1; OUT=$2; T=$(mktemp -d); mkdir "$T/g"
cp -r game.js icon.png data fonts sfx "$T/g/"; cp build/gm-bridge.js "$T/g/gm-bridge.js"
python3 -c "
import base64,glob,os,sys
for f in glob.glob(sys.argv[1]+'/data/*.z'):open(f[:-2]+'.txt','wb').write(base64.b64encode(open(f,'rb').read()));os.remove(f)" "$T/g"
for f in "$T"/g/sfx/*.m4a; do case "$f" in */music*) a="-ac 2 -b:a 56k";; *) a="-ac 1 -b:a 48k";; esac
 ffmpeg -v error -y -i "$f" -c:a aac $a -movflags +faststart "$T/t.m4a" </dev/null; if [ "$(stat -c%s "$T/t.m4a")" -lt "$(stat -c%s "$f")" ]; then mv "$T/t.m4a" "$f"; fi; done
${PY:-python3} -c "
import sys;from PIL import Image
p=sys.argv[1]+'/data/tex.jpg';Image.open(p).convert('RGB').save(p,'JPEG',quality=int(sys.argv[2]),optimize=True,progressive=True)" "$T/g" "${Q:-62}"
${PY:-python3} -c "
import sys,hashlib
s=open('index.html',encoding='utf8').read();n='<!--SDK-->';assert s.count(n)==1
k='''<style>#dbl{display:none!important}</style><script>window.__gmQ=[];window.SDK_OPTIONS={gameId:'%s',onEvent:function(a){if(window.__gmEv)window.__gmEv(a.name);else window.__gmQ.push(a.name)}};(function(a,b,c){var d=a.getElementsByTagName(b)[0];if(a.getElementById(c))return;a=a.createElement(b);a.id=c;a.src='https://api.gamemonetize.com/sdk.js';d.parentNode.insertBefore(a,d)}(document,'script','gamemonetize-sdk'));</script><script src=\"gm-bridge.js?v=%s\"></script>'''%(sys.argv[2],hashlib.md5(open('build/gm-bridge.js','rb').read()).hexdigest()[:8])
import re,base64,os,shutil
g=sys.argv[1];s=s.replace(n,k)
s,c=re.subn(r'url\\([^)]*?(fonts/[a-z0-9-]+\\.woff2)[^)]*\\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode(open(m.group(1),'rb').read()).decode()+')',s);assert c==4,c;s=re.sub('<link rel=.preload.[^>]*woff2[^>]*>','',s)
open(g+'/index.html','w',encoding='utf8').write(s)
for f in os.listdir(g+'/fonts'):
    if f.endswith('.woff2'):os.remove(g+'/fonts/'+f)" "$T/g" "$GID"
python3 -c "
import zipfile,os,sys
os.chdir(sys.argv[2]);z=zipfile.ZipFile(sys.argv[1],'w',zipfile.ZIP_DEFLATED,compresslevel=9)
for r,d,f in sorted(os.walk('.')):
    d.sort()
    if r!='.':z.write(r,os.path.relpath(r,'.')+'/')
    for n in sorted(f):
        assert '.' in n;p=os.path.relpath(os.path.join(r,n),'.');z.write(p,p)
print(len(z.namelist()),'entries')" "$OUT" "$T/g"
echo "$T/g"; ls -la "$OUT"
