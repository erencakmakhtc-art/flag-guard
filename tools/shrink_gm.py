# GameMonetize takes no zip much over ~2.5 MB (Dec 20: 2.6 MB unpacked, 3.4 MB never arrived). Eren chose (Dec 20, "1'i yap") to shrink the
# GameMonetize package only: sounds re-encoded smaller, soldier textures saved at lower JPEG quality, redundant animation keyframes dropped
# (gltf-transform resample). The live game and the other portal packages are not touched.
# Run after make_gm.py: python3 tools/shrink_gm.py [out.zip]
import io, json, os, shutil, struct, subprocess, sys, zipfile
from PIL import Image
Z = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/flag-guard/absurd-arena-gamemonetize.zip'
SRC, OUT = '/tmp/gm-build', '/tmp/gm-small'
G = '/home/user/pw/node_modules/.bin/gltf-transform'
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(SRC, OUT)
A = os.path.join(OUT, 'assets')
for root, _, files in os.walk(A):
    for f in files:
        if not f.endswith('.m4a'): continue
        fp = os.path.join(root, f); tmp = fp + '.tmp.m4a'
        ab = ['-ac', '2', '-b:a', '48k'] if f.startswith('music') else ['-ac', '1', '-b:a', '40k']
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', fp, '-c:a', 'aac', *ab, '-movflags', '+faststart', tmp], check=True); os.replace(tmp, fp)
def jpeg_down(p, q):
    b = open(p, 'rb').read(); l = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + l])
    n = struct.unpack('<I', b[20 + l:24 + l])[0]; bin_ = b[28 + l:28 + l + n]
    imgv = {im['bufferView'] for im in j.get('images', [])}; nb = bytearray()
    for i, bv in enumerate(j['bufferViews']):
        o = bv.get('byteOffset', 0); d = bin_[o:o + bv['byteLength']]
        if i in imgv:
            s = io.BytesIO(); Image.open(io.BytesIO(d)).convert('RGB').save(s, 'JPEG', quality=q, optimize=True); d = s.getvalue()
        while len(nb) % 4: nb.append(0)
        bv['byteOffset'] = len(nb); bv['byteLength'] = len(d); nb += d
    while len(nb) % 4: nb.append(0)
    j['buffers'][0]['byteLength'] = len(nb); js = json.dumps(j, separators=(',', ':')).encode()
    while len(js) % 4: js += b' '
    open(p, 'wb').write(b'glTF' + struct.pack('<II', 2, 28 + len(js) + len(nb)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(nb)) + b'BIN\x00' + bytes(nb))
for g in ['Soldier.glb', 'war/moves.glb']:
    p = os.path.join(A, g); subprocess.run([G, 'resample', p, p], check=True, capture_output=True)
jpeg_down(os.path.join(A, 'Soldier.glb'), 58)
# GameMonetize's unpacker silently drops the whole zip when a file has no extension (vendor/three/LICENSE): give it one
for root, _, files in os.walk(OUT):
    for f in files:
        if '.' not in f: os.rename(os.path.join(root, f), os.path.join(root, f + '.txt'))
with zipfile.ZipFile(Z, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for root, dirs, files in os.walk(OUT):
        dirs.sort(); rel = os.path.relpath(root, OUT)
        if rel != '.': zf.write(root, rel + '/')
        for f in sorted(files):
            fp = os.path.join(root, f); zf.write(fp, os.path.relpath(fp, OUT))
print('ok', os.path.getsize(Z))
