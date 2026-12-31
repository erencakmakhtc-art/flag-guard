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
# ---- phones (2026-12-28): an even picture on old ones, a stick that walks and runs, the stages across the top
rep("// The picture is not drawn on the canvas itself:", (S / '5_phone.js').read_text(encoding='utf-8') + "// The picture is not drawn on the canvas itself:")
rep("+Q.get('lowpr') || (TOUCH ? 1 : 0.8)", "+Q.get('lowpr') || (TOUCH ? (EZ.lv > 2 ? 0.75 : EZ.lv > 1 ? 0.85 : 1) : 0.8)")
rep("function fpsTarget() { return 60; }", "function fpsTarget() { return EZ.lv ? 30 : 60; }")
rep("const T = 1000 / fpsTarget(), R = 1000 / FC.hz;", "const T = 1000 / fpsTarget(), R = 1000 / (EZ.on ? Math.max(60, FC.hz) : FC.hz);   /* a phone too slow for its own screen must not be taken for a slow screen */")
rep("dynRes((now - last) / Math.max(1, FC.div || 1));", "if (EZ.on) ezStep(now - last); else dynRes((now - last) / Math.max(1, FC.div || 1));")
rep("const per = Q.has('lightanim') ?", "const per = Q.has('lightanim') || EZ.lv > 1 ?")
rep(".slice(0, SHMAX));", ".slice(0, EZ.lv > 2 ? 0 : EZ.lv ? 1 : SHMAX));")
rep(".slice(0, LODN));", ".slice(0, EZ.lv > 1 ? 1 : LODN));")
rep("  html.touch body.menu3d #hslots { right: calc(12px + var(--sar)); bottom: calc(8px + var(--sab)); }\n", "  html.touch body.menu3d #hslots { right: calc(12px + var(--sar)); bottom: calc(8px + var(--sab)); }\n" + (S / '6_phone.css').read_text(encoding='utf-8'))
rep("if (p.dead || !started) mx = mz = 0;", "if (STK.on) { mx = STK.x; mz = STK.z; } if (p.dead || !started) mx = mz = 0;")
rep("const sprint = (keys.ShiftLeft || keys.ShiftRight) && mz > 0 &&", "const sprint = (keys.ShiftLeft || keys.ShiftRight) && mz > (STK.on ? 0.4 : 0) &&")
rep(": mz < 0 ? (hurt ? 2.8 : 3.1) : (hurt ? 3.3 : 3.9) * limp;", ": (mz < (STK.on ? -0.4 : 0) ? (hurt ? 2.8 : 3.1) : (hurt ? 3.3 : 3.9) * limp) * (STK.on ? STK.f : 1);")
rep("""  const stickSet = (dx, dy) => { const m = Math.hypot(dx, dy), R0 = 46, k = m > R0 ? R0 / m : 1; KN.style.transform = `translate(${dx * k}px,${dy * k}px)`;
    const nx = dx / R0, ny = dy / R0, d = Math.min(1, m / R0); setK('KeyW', ny < -0.38); setK('KeyS', ny > 0.38); setK('KeyA', nx < -0.38); setK('KeyD', nx > 0.38);
    const run = d > 0.92 && ny < -0.6; setK('ShiftLeft', run); ST.classList.toggle('run', run); };""",
"""  /* AKICI 2026-12-28 (Eren: 'yürüme ve koşma arasında fark olmalı, hep koşuyor mobilde'): the stick is a real one now. Any direction, not eight; up to the inner ring the knight walks (1.3 to 2.1 m a second,
     the walking legs), past it he quickens to his usual pace (3.9), and only pushed on to the rim and forward does he run. The run holds until the thumb comes back a little, so it does not flicker at the rim. */
  const stickSet = (dx, dy) => { const m = Math.hypot(dx, dy), R0 = 50, k = m > R0 ? R0 / m : 1; KN.style.transform = `translate(${dx * k}px,${dy * k}px)`;
    const mv = m > 7, ux = mv ? dx / m : 0, uy = mv ? dy / m : 0; STK.on = mv; STK.x = ux; STK.z = -uy; const w = clamp((m - 7) / 20, 0, 1), j = clamp((m - 27) / 19, 0, 1); STK.f = (1.3 + 0.8 * w + 1.8 * j) / 3.9;
    setK('KeyW', uy < -0.38); setK('KeyS', uy > 0.38); setK('KeyA', ux < -0.38); setK('KeyD', ux > 0.38);
    const was = held.has('ShiftLeft'), run = m > (was ? 46 : 54) && uy < (was ? -0.5 : -0.6); setK('ShiftLeft', run); ST.classList.toggle('run', run); };""")
rep("const stickOff = () => { stick = null;", "const stickOff = () => { stick = null; STK.on = false; STK.f = 1;")
rep("get LODW() { return LODW; }, ", "get LODW() { return LODW; }, EZ, STK, ")
# ---- 2026-12-29: the first spinning cards come as a gift the moment the first training ends (7_gift.js)
rep("if (T.isPlayer && TUT.on) { T.hp", "if (T.isPlayer && (TUT.on || GIFT.on)) { T.hp")
rep("function deal3(k, w, offer) {", (S / '7_gift.js').read_text(encoding='utf-8') + "function deal3(k, w, offer, gift) {")
rep("pick: null, here: true }; game.restT = 99;", "pick: null, here: true, gift }; game.restT = 99;")
rep("' CLEARED'; el('chaph').textContent = 'CHOOSE ONE CARD';", "' CLEARED'; el('chaph').textContent = gift ? 'YOUR GIFT CARD' : 'CHOOSE ONE CARD';")
rep("if (H) H.innerHTML = '<b>' + c[1] + '</b> IS YOURS &nbsp;\\u00b7&nbsp; FILL THE CARD, <b>G</b> USES IT'; }", "if (H) H.innerHTML = '<b>' + c[1] + '</b> IS YOURS &nbsp;\\u00b7&nbsp; ' + (ch.gift ? (TOUCH ? '<b>SPELL</b>' : '<b>G</b>') + ' USES IT' : 'FILL THE CARD, <b>G</b> USES IT'); }")
rep("if (ch.here) { game.phase = 'rest'; game.restT = 1.6; }", "if (ch.gift) { game.phase = ch.gift.ph; game.restT = ch.gift.rt; GIFT.back(); } else if (ch.here) { game.phase = 'rest'; game.restT = 1.6; }")
rep("fire = blockHeld = false; if (!NOLOCK && document.exitPointerLock) document.exitPointerLock();\n  const rays = document.createElement('i'); rays.className = 'pkr'; C.appendChild(rays); const hint", "fire = blockHeld = false; if (!gift && !NOLOCK && document.exitPointerLock) document.exitPointerLock();\n  const rays = document.createElement('i'); rays.className = 'pkr'; C.appendChild(rays); const hint")
rep("setTimeout(() => { if (game.chap === ch) hint.classList.add('on'); }, 700);\n  if (DEMO) setTimeout", "if (gift) { S[0].style.pointerEvents = 'none'; setTimeout(() => { if (game.chap === ch) S[0].firstChild.click(); }, 620); } else setTimeout(() => { if (game.chap === ch) hint.classList.add('on'); }, 700);\n  if (DEMO && !gift) setTimeout")
rep("else chapGo(); } }, 1100); }", "else chapGo(); } }, ch.gift ? 1500 : 1100); if (ch.gift) { const H = el('cards').querySelector('.pkh'); if (H) H.classList.add('on', 'gf'); } }")
rep("if (NOLOCK) locked = true; else grab();\n  el('chap').classList.remove('d3');", "if (NOLOCK) locked = true; else if (!ch.gift) grab();   /* the gift never let the mouse go */\n  el('chap').classList.remove('d3');")
rep("const finish = skip => { T.on", "const finish = skip => { if (T.ok && T.i >= STEPS.length - 1) skip = false;   /* the last lesson is done: Enter now is no skip */ T.on")
rep("if (!skip) { toast('TRAINING COMPLETE', '', '#ffd23f', 1.6); sfx('horn', 0.5); } };\n    const thaw", "if (!skip) { toast('TRAINING COMPLETE', '', '#ffd23f', 1.6); sfx('horn', 0.5); } GIFT.ask(); };\n    const thaw")
rep("""</div>` : ''}</div><div class="tn">${TOUCH ? 'SKIP TRAINING' : 'ENTER: SKIP TRAINING'}</div>`; };
    const step = ()""", """</div>` : ''}<div class="tw"><i></i><span>AFTER THE TRAINING: A GIFT CARD</span></div></div><div class="tn">${TOUCH ? 'SKIP TRAINING' : 'ENTER: SKIP TRAINING'}</div>`; };
    const step = ()""")
rep("if (!SOFT || performance.now() < lockWait) return; grab(); };", "if (!SOFT || game.chap || performance.now() < lockWait) return; grab(); };")
rep("  #tut .tn { margin: 7px 0 0 12px;", """  #tut .tw { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 10px -8px 0; padding-top: 8px; border-top: 1px solid rgba(255,210,63,.3); font-size: 12.5px; font-weight: 800; letter-spacing: .06em; line-height: 1.2; color: #ffd23f; }
  #tut .tw i { flex: none; width: 12px; height: 17px; border-radius: 3px; border: 1.5px solid #ffd23f; background: linear-gradient(135deg, #8a4bff, #3c1a8a); box-shadow: 0 0 8px rgba(255,210,63,.6); transform: rotate(-8deg); } html.touch #tut .tw { margin: 6px -12px 0; padding-top: 5px; gap: 5px; font-size: 10px; letter-spacing: 0; } html.touch #tut .tw i { width: 9px; height: 13px; }
  .pkh.gf { letter-spacing: .1em; text-indent: 0; white-space: nowrap; font-size: max(12px, calc(var(--ch) / 18)); animation: none !important; opacity: 1 !important; }
  #tut .tn { margin: 7px 0 0 12px;""")
# the gift is WHIRL, the purple turning cut
rep("const S = offer.map((id, i) => { const wr = document.createElement('div'), r = CARDS[id][4]; wr.className = 'pkw tap t' + r; wr.style.setProperty('--rc', RAR[r][0]); const d = cardEl(id, i); d.classList.add('dealt'); wr.appendChild(d);", "C.dataset.rc = gift ? cardCol(offer[0]) : ''; const S = offer.map((id, i) => { const wr = document.createElement('div'), r = CARDS[id][4]; wr.className = 'pkw tap t' + r; wr.style.setProperty('--rc', C.dataset.rc || RAR[r][0]); const d = cardEl(id, i); d.classList.add('dealt'); if (gift) { d.classList.add('gfc'); d.style.setProperty('--rc', C.dataset.rc); d.style.setProperty('--glc', C.dataset.rc); d.querySelector('.qr').textContent = 'GIFT'; } wr.appendChild(d);")
rep("for (const o of S) o.classList.remove('tap'); rays.style.setProperty('--rc', RAR[r][0]); rays.classList.add('on'); pkTurn(C, wr, d, r, rays);", "for (const o of S) o.classList.remove('tap'); rays.style.setProperty('--rc', C.dataset.rc || RAR[r][0]); rays.classList.add('on'); pkTurn(C, wr, d, gift ? 1 : r, rays);")
rep("d.classList.add('open'); const col = RAR[r][0]; sfx('pick', 0.6);", "d.classList.add('open'); const col = C.dataset.rc || RAR[r][0]; sfx('pick', 0.6);")
rep("if (R) R.style.setProperty('--rc', RAR[c[4]][0]);", "if (R) R.style.setProperty('--rc', ch.gift ? cardCol(id) : RAR[c[4]][0]);")
rep("cardOff(true); SAVE.d.cards = [id]; SAVE.d.mile", "cardOff(true); SAVE.d.cards = id === 'whirl' ? [] : [id]; SAVE.d.mile")
rep("setTimeout(() => { if (!CARD.on) MAGIC.v = MAGIC.max; }, 2400);", "setTimeout(() => { if (!CARD.on) MAGIC.v = MAGIC.max; }, ch.gift ? 1100 : 2400);")
rep("if (spellTap) { spellTap = false; p.spellK = spellK;", "if (GIFT.w) spellTap = false; if (spellTap) { spellTap = false; p.spellK = spellK;")
rep("T.go = performance.now(); T.on = TUT.on = TUT.hold = true; G.remove(); el('start').click();", "T.go = performance.now(); T.on = TUT.on = TUT.hold = true; G.remove(); el('start').click(); GIFT.begin();")
rep("  .kc .bk, .kc .face { position: absolute;", """  .kc.gfc.open .qgw { opacity: .95; }
  body.gwait #hslots .hsc > * { visibility: hidden !important; } body.gwait #hslots .hsc { animation: none !important; filter: none !important; clip-path: polygon(10% 0, 90% 0, 100% 7%, 100% 93%, 90% 100%, 10% 100%, 0 93%, 0 7%); background: linear-gradient(180deg, rgba(110,60,200,.28), rgba(8,16,40,.6)); box-shadow: inset 0 0 0 1px rgba(176,112,255,.4); }
  body.gwait #hslots .hsc::before { content: '?'; position: absolute; inset: 0; display: grid; place-items: center; font: 300 calc(var(--ch) * .34) "Avenir Next", "Segoe UI", sans-serif; color: rgba(200,160,255,.55); }
  .kc .bk, .kc .face { position: absolute;""")
# 2026-12-29 (Eren: "kart açılırken kartın sağında böyle bir şey kapatıyor kartı"): the glow is a flat sheet standing in the same 3D space as the turning card, so while the card turned, the half that swung
# behind it was covered by the glow. The glow now comes only once the turn (.8 s) is over.
rep(".kc.open .qgw { opacity: .95; }", ".kc.open .qgw { opacity: .95; transition: opacity .3s .82s; }")
rep("get LODW() { return LODW; }, EZ, STK, ", "get LODW() { return LODW; }, EZ, STK, GIFT, ")
# ---- 2026-12-31: one block instead of three with C as a second key, and getting up by himself after a fall in stage 1 (8_first_minute.js)
rep("function deal3(k, w, offer, gift) {", (S / '8_first_minute.js').read_text(encoding='utf-8') + "function deal3(k, w, offer, gift) {")
rep("if (T.isPlayer) { game.over = true; game.overT = 0; game.goneT = -1; SAVE.fell(Math.max(1, game.wave)); }", "if (T.isPlayer) { if (GU.can()) GU.fall(); else { game.over = true; game.overT = 0; game.goneT = -1; SAVE.fell(Math.max(1, game.wave)); } }")
rep("  if (game.over) { game.overT += raw;", "  GU.step(raw); if (game.over) { game.overT += raw;")
rep("else if (p.dead && game.down && p.D) {", "else if (p.dead && game.down && p.D && !GU.on) {")
rep("if (T.bn >= 3) { done(); return; }", "if (T.bn >= 1) { done(); return; }")
rep("""${S[3] === 'blk' ? `<div class="tc">${[0, 1, 2].map(n => `<i${n < T.bn ? ' class="on"' : ''}></i>`).join('')}</div>` : ''}""", "")
rep("[TOUCH ? 'HOLD BLOCK' : 'RIGHT CLICK'], 'blk'],", "TOUCH ? ['HOLD BLOCK'] : ['RIGHT CLICK', '', 'C'], 'blk'],")
rep("${S[2].map(k => `<kbd>${k}</kbd>`).join('')}</div><div class=\"tw\">", "${S[2].map(k => k ? `<kbd>${k}</kbd>` : '<span class=\"tor\">OR</span>').join('')}</div><div class=\"tw\">")
rep("  #tut .tw { display: flex;", "  #tut .tor { align-self: center; margin: 0 7px; font-size: 12px; font-weight: 800; color: rgba(255,255,255,.75); }\n  #tut .tw { display: flex;")
rep("if (e.code === 'KeyF' && T.frz === 'hv') { thaw(); heavyTap = true; } });", "if (e.code === 'KeyF' && T.frz === 'hv') { thaw(); heavyTap = true; } if (e.code === 'KeyC' && !e.repeat && T.frz === 'blk') { met(); blockHeld = true; T.gh = game.time + 0.7; } });")
rep("addEventListener('mouseup', e => { if (e.button === 2) T.rb = 0; });", "addEventListener('mouseup', e => { if (e.button === 2) T.rb = keys.KeyC ? 1 : 0; }); addEventListener('keydown', e => { if (e.code === 'KeyC') T.rb = 1; }); addEventListener('keyup', e => { if (e.code === 'KeyC') T.rb = rbDown ? 1 : 0; });")
rep("addEventListener('keyup', e => { keys[e.code] = false; });", "let rbDown = false; addEventListener('keydown', e => { if (e.code === 'KeyC' && !e.repeat && locked && !game.explore) blockHeld = true; }); addEventListener('keyup', e => { keys[e.code] = false; if (e.code === 'KeyC') blockHeld = rbDown; });   /* C holds the guard as the right button does */")
rep("if (e.button === 2) blockHeld = true; if (e.button === 1)", "if (e.button === 2) blockHeld = rbDown = true; if (e.button === 1)")
rep("if (e.button === 2) blockHeld = false; });", "if (e.button === 2) { rbDown = false; blockHeld = !!keys.KeyC && !game.explore; } });")
rep("for (const k in keys) keys[k] = false; fire = blockHeld = false; });", "for (const k in keys) keys[k] = false; fire = blockHeld = rbDown = false; });")
rep("<path d=\"M12 3h1a9 9 0 0 1 8 9v1h-9z\" fill=\"#0b1430\"/></svg></kbd></span><em>block, or parry", "<path d=\"M12 3h1a9 9 0 0 1 8 9v1h-9z\" fill=\"#0b1430\"/></svg></kbd><kbd>C</kbd></span><em>block, or parry")
rep("skip = false;   /* the last lesson is done: Enter now is no skip */", "skip = false;   /* the last lesson is done: Enter now is no skip */ if (skip) try { const S = window.__aaStat; if (S) S.log('training_skip', { stage: 1, step: 's1_' + (T.i + 1) + 'of' + STEPS.length }); } catch (e) {}   /* tells a skip from a finish; tutorial_complete counts both */")
rep("  { const g = { tr: 'HEDİYE'", "  { const g = { tr: 'YA DA', es: 'O', pt: 'OU', de: 'ODER', fr: 'OU' }; for (const l in g) { const D = (window.L10N_DATA || {})[l]; if (D) D.OR = g[l]; } }\n  { const g = { tr: 'HEDİYE'")
rep("get LODW() { return LODW; }, EZ, STK, GIFT, ", "get LODW() { return LODW; }, EZ, STK, GIFT, GU, ")
OUT.write_text(s, encoding='utf-8'); print(OUT, len(s.encode()))
