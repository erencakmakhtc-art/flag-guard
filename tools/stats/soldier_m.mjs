import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { prune, quantize, dedup } from '@gltf-transform/functions';
import fs from 'fs'; import { execFileSync } from 'child_process';
const [inp, out, size = '512', q = 'yes'] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(inp);
const root = doc.getRoot();
for (const a of root.listAnimations()) if (a.getName() !== 'TPose') a.dispose();
for (const [i, t] of root.listTextures().entries()) {
  fs.writeFileSync(`/tmp/tx${i}.jpg`, Buffer.from(t.getImage()));
  execFileSync('python3', ['-I', '-c', `from PIL import Image; im=Image.open('/tmp/tx${i}.jpg'); im=im.resize((${size},${size}), Image.LANCZOS); im.save('/tmp/tx${i}s.jpg', quality=88, optimize=True, progressive=False)`]);
  t.setImage(new Uint8Array(fs.readFileSync(`/tmp/tx${i}s.jpg`)));
}
await doc.transform(dedup(), prune({ keepLeaves: true, keepAttributes: true, keepExtras: true }), ...(q === 'yes' ? [quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12, quantizeWeight: 8 })] : []));
await io.write(out, doc);
console.log(out, fs.statSync(out).size);
