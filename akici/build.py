#!/usr/bin/env python3
"""Builds akici/index.html (Absurd Arena drawn the way Capture the Flag is) from the live index.html and akici/src. The live game is never changed.
Usage: python3 akici/build.py [source index.html] [output]   (a replacement that is not found the expected number of times stops the build)"""
import pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent; S = R / 'akici/src'
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else R / 'index.html'; OUT = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else R / 'akici/index.html'
s = SRC.read_text(encoding='utf-8')
def rep(a, b, n=1):
    global s
    c = s.count(a)
    if c != n: raise SystemExit(f'expected {n}, found {c}: {a[:90]!r}')
    s = s.replace(a, b)
if OUT.parent != SRC.parent: rep('<head>', '<head><base href="../">\n<meta name="robots" content="noindex">')
# the world's picture goes through the batch
rep("function drawWorld(camera, over) { if (!POST.rt) { renderer.render(scene, camera);", "function abR(cam) { if (AB && !AB.off) AB.render(cam); else renderer.render(scene, cam); }\nfunction drawWorld(camera, over) { if (!POST.rt) { abR(camera);")
rep("renderer.setRenderTarget(POST.rt); renderer.render(scene, camera); if (f)", "renderer.setRenderTarget(POST.rt); abR(camera); if (f)")
rep("renderer.setRenderTarget(MENU.rt); renderer.render(scene, B);", "renderer.setRenderTarget(MENU.rt); abR(B);")
rep("renderer.setRenderTarget(STSH.tiny); renderer.render(scene, camera);", "renderer.setRenderTarget(STSH.tiny); if (AB) AB.still(camera); else renderer.render(scene, camera);")
rep("try { renderer.compile(scene, camera); } catch (e) { } const keep = new Set();", "try { if (!AB) renderer.compile(scene, camera); } catch (e) { } const keep = new Set();")
rep("applyLook(mapId); worldCap(); STSH.want = true; }", "applyLook(mapId); worldCap(); try { abWorld(); if (AB) AB.compile(camera); } catch (e) { if (Q.has('dbg')) console.error(e); } STSH.want = true; }")
rep("try { renderer.compile(scene, camera); for (const c of cl)", "try { if (AB) AB.warm(true); else renderer.compile(scene, camera); for (const c of cl)")
rep("drawFrame(); } catch (e) { }\n  sxw.forEach(m => m.visible = false);", "drawFrame(); } catch (e) { if (Q.has('dbg')) console.error(e); } if (AB) AB.warm(false);\n  sxw.forEach(m => m.visible = false);")
rep("function debrisSync(dt) { if (Q.has('nodbat')) return;", "function debrisSync(dt) { if (AB || Q.has('nodbat')) return;")
rep("function warmLazy(ks) { ks", "function warmLazy(ks) { if (AB) { WARM.lazy.clear(); return; } ks")
rep("function dbWarm(meshes) { const tmp", "function dbWarm(meshes) { if (AB) return null; const tmp")
rep("if (Q.has('dbg')) window.__fg = { ", "if (Q.has('dbg')) window.__fg = { get AB() { return AB; }, abWorld, get LODW() { return LODW; }, ")
js = '\n'.join(p.read_text(encoding='utf-8') for p in sorted(S.glob('[12]_*.js')))
rep("function crowdLod(dt) { if (LODX === 0) return;", (S / '3_lod.js').read_text(encoding='utf-8') + "function crowdLod(dt) { if (LODX === 0) return;")
rep("const calm = true;", "const calm = !LODW.ok; if (LODW.ok) LODW.pump();")
rep("/* a kept climb opens in its own arena */ reset(); startUI();", "/* a kept climb opens in its own arena */ reset(); if (AB) { const nf = []; world.traverse(m => { if (m.frustumCulled && m.material) { m.frustumCulled = false; nf.push(m); } }); try { drawWorld(camera); } catch (e) { } for (const m of nf) m.frustumCulled = true; } /* akici: the arena is drawn once as the fight draws it, behind the loading screen, so its shaders are not made at the first step of the fight */ startUI();")
rep("function edgePts(sh, off) {", js + "\nfunction edgePts(sh, off) {")
rep("renderer.setPixelRatio(DR.pr); renderer.shadowMap.enabled = ", (S / '0_shadow.js').read_text(encoding='utf-8') + "renderer.setPixelRatio(DR.pr); renderer.shadowMap.enabled = ")
OUT.write_text(s, encoding='utf-8'); print(OUT, len(s.encode()))
