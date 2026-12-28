/* STATS (2026-12-25, Eren: "oyuncuların ne kadar süre kaldığını nerede koptuğunu anlamam lazım"): how long a player stays and where they stop, sent to
   Google Analytics for Firebase. Only in the CrazyGames stats package, never on the live page. Nothing is sent when assets/aa-config.js has no Firebase
   config, when the player switches it off in the settings (ka_stats = '0'), or with ?nostats. If Firebase is blocked or fails to load, the game is untouched:
   every call is wrapped and the events are only queued (60 at most). A random id is kept in this browser (ka_cid) instead of cookies, so a player inside the
   CrazyGames frame is still counted as returning where the browser keeps no third-party cookies. No name, mail or account is ever read. */
const STAT = (() => {
  const C = window.AA_CFG || {}, F = C.firebase || null, S = { a: null, q: [], t0: 0, play: 0, w: 0, wT: performance.now(), lv: 0, over: false, chap: false, pick: null, tut: false, step: '', menu: false, ld: false, hid: false, test: false };
  try { S.off = localStorage.getItem('ka_stats') === '0'; } catch (e) { S.off = false; }
  const can = () => !!(F && F.appId && F.measurementId) && !S.off && !Q.has('nostats');
  const sec = t => Math.round((performance.now() - t) / 1000);
  S.log = (n, p) => { if (!can()) return; p = Object.assign({}, p || {}); if (Q.has('statsdebug')) p.debug_mode = true; if (S.a) { try { window.AAFB.logEvent(S.a, n, p); } catch (e) {} } else if (S.q.length < 60) S.q.push([n, p]); };
  S.load = () => { if (!can() || S.loading) return; S.loading = true; const sc = document.createElement('script'); sc.src = 'assets/fb.js'; sc.async = true;
    sc.onload = () => { try { const B = window.AAFB, app = B.initializeApp(F, 'aa-stats'); let cid = ''; try { cid = localStorage.getItem('ka_cid') || ''; } catch (e) {} if (!/^\d+\.\d+$/.test(cid)) { cid = Math.floor(Math.random() * 2147483647) + '.' + Math.floor(Date.now() / 1000); try { localStorage.setItem('ka_cid', cid); } catch (e) {} }
        S.a = B.initializeAnalytics(app, { config: { client_storage: 'none', client_id: cid, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_flags: 'SameSite=None;Secure' } });
        try { B.setUserProperties(S.a, { on_crazygames: CG.want ? 'yes' : 'no', lang: String(window.LANG || 'en') }); } catch (e) {}
        const q = S.q.splice(0); for (const [n, p] of q) try { B.logEvent(S.a, n, p); } catch (e) {} } catch (e) { S.a = null; } };
    sc.onerror = () => { S.q.length = 0; }; document.head.appendChild(sc); };
  S.setOff = off => { S.off = !!off; try { localStorage.setItem('ka_stats', off ? '0' : '1'); } catch (e) {} if (F && F.measurementId) window['ga-disable-' + F.measurementId] = !!off; if (off) S.q.length = 0; else S.load(); };
  if (F && F.measurementId && S.off) window['ga-disable-' + F.measurementId] = true;
  /* where the player is right now; this is what the leaving event carries */
  const where = () => { try { const L = el('load'), B = document.body.classList;
      if (!WAR.ok || (L && !L.classList.contains('done'))) return 'loading';
      if (B.contains('seton')) return 'settings';
      if (B.contains('ktrun') || (el('ktest') && el('ktest').style.display === 'flex')) return 'card_test';
      if (game.explore) return 'test';
      if (game.chap) return 'card_room';
      if (started && game.over) return 'fell_screen';
      if (TUT.on) return 'training';
      if (started && el('start').style.display === 'none') return 'fight';
      return 'menu'; } catch (e) { return 'unknown'; } };
  const stepNow = () => { try { const H = el('tut'); if (!TUT.on || !H || !H.classList.contains('on')) return ''; const m = /(\d+)\s*\/\s*(\d+)/.exec(H.querySelector('.th') ? H.querySelector('.th').textContent : ''); return m ? 's' + game.wave + '_' + m[1] + 'of' + m[2] : ''; } catch (e) { return ''; } };
  const lvl = w => 'stage_' + String(w).padStart(3, '0');
  S.tick = () => { try { const now = performance.now(), wh = where(), vis = document.visibilityState !== 'hidden';
      if (vis && (wh === 'fight' || wh === 'training')) S.play += 1;
      if (!S.ld && wh !== 'loading') { S.ld = true; S.log('aa_loaded', { load_sec: sec(S.t0) }); }
      if (!S.menu && wh === 'menu' && S.ld) { S.menu = true; S.log('aa_menu', {}); }
      const test = wh === 'card_test' || wh === 'test'; if (test !== S.test) S.test = test;
      if (!test) {
        const w = game.wave | 0;
        const ov = !!(started && game.over); if (ov && !S.over && S.lv) { S.log('level_end', { stage: S.lv, level_name: lvl(S.lv), success: false, stage_sec: sec(S.wT) }); S.log('aa_death', { stage: S.lv, stage_sec: sec(S.wT), play_sec: S.play }); } S.over = ov;
        const ch = !!game.chap; if (ch && !S.chap) S.log('card_room', { stage: w }); S.chap = ch;
        const pk = ch && typeof game.chap.pick === 'string' && game.chap.pick !== '-' ? game.chap.pick : null; if (pk && pk !== S.pick) S.log('card_pick', { stage: w, card: String(pk).slice(0, 40) }); S.pick = pk;
        const tu = !!TUT.on; if (tu && !S.tut && w <= 1) S.log('tutorial_begin', {}); if (!tu && S.tut) S.log(S.tw <= 1 ? 'tutorial_complete' : 'training_end', { stage: S.tw, step: S.step || 'none' }); if (tu) S.tw = w; S.tut = tu;
        const st = stepNow(); if (st && st !== S.step) { S.step = st; S.log('training_step', { stage: w, step: st }); } } } catch (e) {} };
  /* every stage start comes from startWave (a fresh stage, the next one, or the same one again after a fall); the stage before it counts as won when the new one is the next */
  S.tries = {};
  S.wave = w => { try { if (S.test || game.explore || document.body.classList.contains('ktrun')) return; if (S.lv && !S.over && w === S.lv + 1) S.log('level_end', { stage: S.lv, level_name: lvl(S.lv), success: true, stage_sec: sec(S.wT) });
      S.tries[w] = (S.tries[w] || 0) + 1; S.lv = w; S.wT = performance.now(); S.over = false; S.log('level_start', { stage: w, level_name: lvl(w), try_n: S.tries[w] }); } catch (e) {} };
  window.__aaStat = S;
  /* leaving: the tab is hidden or the page goes away (also when the tab is simply closed); Analytics sends it with the page's own send-on-leave */
  S.leave = () => { if (S.hid) return; S.hid = true; const wh = where(); S.log('aa_leave', { where: wh, stage: game.wave | 0, step: wh === 'training' ? (S.step || 'none') : '', play_sec: S.play, session_sec: sec(S.t0), stage_sec: S.lv ? sec(S.wT) : 0 }); };
  S.back = () => { if (!S.hid) return; S.hid = false; S.log('aa_back', { where: where(), stage: game.wave | 0 }); };
  document.addEventListener('visibilitychange', () => { document.visibilityState === 'hidden' ? S.leave() : S.back(); });
  addEventListener('pagehide', S.leave);
  setInterval(S.tick, 1000);
  { const w = setInterval(() => { if (WAR.ok) { clearInterval(w); setTimeout(S.load, 1500); } }, 500); }   /* 2026-12-26: Analytics loads after the game has, so it never shares the line with the models; events wait in the queue */
  return S; })();
/* the settings' privacy rows, the privacy panel and the first-open notice (off unless AA_CFG.notice; Eren 2026-12-25: "ayarlarda olsun sadece") */
{ const C = window.AA_CFG || {}, url = /^https:\/\//.test(C.privacyUrl || '') ? C.privacyUrl : '';
  const sb = el('stsb'), draw = () => { if (sb) sb.classList.toggle('on', !STAT.off); };
  if (sb) sb.addEventListener('click', e => { e.stopPropagation(); STAT.setOff(!STAT.off); draw(); });
  const P = el('prvp'), open = on => { if (!P) return; P.style.display = on ? 'block' : 'none'; if (on && !NOLOCK && document.exitPointerLock) try { document.exitPointerLock(); } catch (e) {} };
  if (P) { P.addEventListener('click', e => e.stopPropagation()); P.addEventListener('pointerdown', e => e.stopPropagation()); el('prvx').addEventListener('click', () => open(false)); const a = el('prvl'); if (url) a.href = url; else a.parentNode.style.display = 'none'; }
  if (el('prvb')) el('prvb').addEventListener('click', e => { e.stopPropagation(); open(true); });
  addEventListener('keydown', e => { if (e.code === 'Escape' && P && P.style.display === 'block') open(false); });
  draw();
  let seen = false; try { seen = !!localStorage.getItem('ka_note'); } catch (e) {}
  if (C.notice && !seen && !DEMO) { const w = setInterval(() => { const L = el('load'); if (!WAR.ok || (L && !L.classList.contains('done'))) return; clearInterval(w);
      const N = document.createElement('div'); N.id = 'prvn'; N.innerHTML = '<span>We count how long people play and where they stop, to make the game better.</span><button id="prvnp">PRIVACY</button><button id="prvnk">OK</button>'; document.body.appendChild(N);
      const bye = () => { N.classList.add('out'); setTimeout(() => N.remove(), 400); try { localStorage.setItem('ka_note', '1'); } catch (e) {} };
      N.addEventListener('click', e => e.stopPropagation()); N.addEventListener('pointerdown', e => e.stopPropagation());
      el('prvnk').addEventListener('click', bye); el('prvnp').addEventListener('click', () => { open(true); bye(); }); setTimeout(bye, 14000); }, 500); } }
