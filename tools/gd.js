/* GAMEDISTRIBUTION (2026-12-29, after GD's review: "midroll ads ... between game sessions ... on non-gameplay buttons like Replay, Next, and Menu").
   GDX.br(fn): an ad break on the player's own click, always outside the fight. The game stands still and is silent from the click on; fn (the button's own work) runs once the ad is over,
   or at once when there is no SDK (blocked), it refuses, or no ad has begun in 8 s. How often an ad really shows is the SDK's own business; every break asks.
   An ad that begins late still stops the game (SDK_GAME_PAUSE) and gives it back (SDK_GAME_START). */
const GDX = { hold: false, ad: false, fn: null, t: 0, g: 0, z: -999, pass: false,
  still(on) { if (GDX.hold === on) return; GDX.hold = on; CG.mute = on; document.body.classList.toggle('gdhold', on); fire = blockHeld = false; for (const k in keys) keys[k] = false; applyAudio();
    if (AC) try { if (on) AC.suspend(); else if (!document.hidden) AC.resume(); } catch (e) { } },
  go() { const f = GDX.fn; GDX.fn = null; clearTimeout(GDX.t); clearTimeout(GDX.g); GDX.ad = false; GDX.still(false); if (f) f(true); },
  br(fn) { if (GDX.fn || GDX.hold || performance.now() - GDX.z < 300) return; GDX.z = performance.now();   /* a double click is one click */ const S = window.gdsdk; if (!S || typeof S.showAd !== 'function') { fn(false); return; }
    GDX.fn = fn; GDX.still(true); const mine = () => GDX.fn === fn; GDX.t = setTimeout(() => { if (mine() && !GDX.ad) GDX.go(); }, 8000);
    try { const pr = S.showAd(); if (pr && pr.then) pr.then(() => setTimeout(() => { if (mine() && !GDX.ad) GDX.go(); }, 300), () => { if (mine()) GDX.go(); }); } catch (e) { if (mine()) GDX.go(); } },
  ev(n) { if (n === 'SDK_GAME_PAUSE') { GDX.ad = true; GDX.still(true); clearTimeout(GDX.g); GDX.g = setTimeout(() => { if (GDX.ad) GDX.go(); }, 180000); } else if (n === 'SDK_GAME_START') { if (GDX.ad || GDX.fn) GDX.go(); } },
  /* after an ad the browser may not hand the mouse over without a new click: the fight goes on with the keys and the next click or key takes the mouse, as in the first training */
  mouse() { if (NOLOCK) { locked = true; return; } grab(); if (TOUCH) return; SOFT = true; locked = true; const m = el('mh'); if (m) m.classList.add('on'); } };
window.__gdEv = GDX.ev; for (const n of (window.__gdQ || [])) GDX.ev(n); window.__gdQ = [];
if (!el('mh')) { const m = document.createElement('div'); m.id = 'mh'; m.textContent = 'CLICK TO USE THE MOUSE'; document.body.appendChild(m); }
{ const w = e => { if (e.code === 'Escape' || !SOFT || GDX.hold || game.chap || performance.now() < lockWait) return; grab(); }; addEventListener('mousedown', w, true); addEventListener('keydown', w, true); }
const gdMenu = e => { e.stopPropagation(); GDX.br(() => { try { sessionStorage.setItem('ka_menu', '1'); } catch (e2) { } location.reload(); }); };
/* between two stages: STAGE n CLEARED with NEXT STAGE and MAIN MENU. True while the next stage has to wait */
const GDN = { w: 0,
  ask() { if (!GDN.w) return false; if (game.down || player.dead || portalHold()) return true;
    const ch = game.chap = { gd: true, pick: null }; el('gdnh').textContent = 'STAGE ' + GDN.w + ' CLEARED'; el('gdnm').style.display = game.chapQ ? 'none' : '';   /* a card waits: first the card */ if (!game.chapQ) SAVE.reach(GDN.w + 1);   /* MAIN MENU here keeps the cleared stage */ GDN.w = 0; toastT = 0; TQ.length = 0; el('toast').style.opacity = 0; document.body.classList.remove('tban'); document.body.classList.add('chapon'); el('gdn').style.display = 'flex';
    fire = blockHeld = false; SOFT = false; { const m = el('mh'); if (m) m.classList.remove('on'); } if (!NOLOCK && document.exitPointerLock) document.exitPointerLock(); GDN.ch = ch; return true; },
  next(ad) { if (!GDN.ch || game.chap !== GDN.ch) return; GDN.ch = game.chap = null; el('gdn').style.display = 'none'; document.body.classList.remove('chapon'); game.phase = 'rest'; game.restT = 0.8; if (ad) GDX.mouse(); else if (NOLOCK) locked = true; else grab(); } };
el('gdnb').addEventListener('click', e => { e.stopPropagation(); GDX.br(ad => GDN.next(ad)); });
el('gdnm').addEventListener('click', gdMenu); el('gdom').addEventListener('click', gdMenu);
