import * as THREE from 'three';
import { Game } from './game.js';
import { UI } from './ui.js';
import { Input } from './input.js';
import { Sound } from './audio.js';
import { initMaterials } from './kit.js';
import { platform, save, loadSave, store, setLang, t } from './platform.js';
import { LEVELS, dailyLevel } from './levels.js';

const q = new URLSearchParams(location.search), wait = ms => new Promise(r => setTimeout(r, ms));
async function boot() {
  const bar = document.getElementById('lb'); const pr = v => bar.style.width = v + '%'; pr(12);
  await platform.init(); platform.loadStart(); loadSave(); save.lang = save.lang || ''; setLang(save.lang); pr(30); await (document.fonts?.load('20px Lilita') || 0); pr(42);
  const cv = document.getElementById('c'), small = Math.min(innerWidth, innerHeight) < 500; let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: devicePixelRatio < 1.5, powerPreference: 'high-performance' }); } catch { document.getElementById('load').innerHTML = '<p>WebGL 2</p>'; return; }
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; initMaterials();
  // light probe for gold and shells
  { const s = new THREE.Scene(), m = (c, i) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.BackSide }); s.add(new THREE.Mesh(new THREE.SphereGeometry(10, 16, 8), m('#7a6a8a', .7))); const b = (x, y, z, w, h, c, i) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); o.position.set(x, y, z); o.lookAt(0, 0, 0); s.add(o); }; b(0, 8, 0, 9, 9, '#fff3dc', 3.2); b(-7, 4, 5, 6, 5, '#ffcf8a', 5); b(8, 2, -2, 5, 6, '#8fb8ff', 2); b(0, -7, 0, 14, 14, '#c98a4a', .8); const g = new THREE.PMREMGenerator(R); game_env = g.fromScene(s, .04).texture; g.dispose(); }
  pr(60);
  const snd = new Sound(); snd.on = save.sound; snd.mus = save.music;
  let ui, inp, running = false, paused = false, cur = 0, daily = false, busy = false;
  const seen = k => { if (save.seen[k]) return false; save.seen[k] = 1; return true; };
  const G = new Game(R, {
    sound: (n, p, v) => snd.play(n, p, v), coins() {}, hurt() { ui.flash(); }, power: k => ui.banner('p_' + k),
    altar(n, m) { ui.hint(null); snd.duck(1.2); if (n < m && G.L.doors.length && seen('door')) ui.hint('h_door', inp, null, 5); }, great() { ui.hint('h_great', inp, null, 6); }, small() { ui.hint('h_small', inp, null, 3.5); }, mosaic() { ui.banner('mosaic', 'c'); platform.happy(); }, idol() {}, strike() { ui.banner('strike', 'c'); },
    boss(b) { ui.boss(b); ui.title('', t('b_' + b.kind)); snd.music('boss'); if (seen('boss')) ui.hint('h_boss', inp, 'kick', 6); }, bossDown() { ui.boss(null); snd.music('play'); platform.happy(); }, winStart() { ui.hint(null); ui.hud(false); snd.duck(4); platform.stop(); }, win: () => finish(),
  });
  G.scene.environment = game_env; inp = new Input(cv, G.input);
  const bank = () => { if (G.coins) { save.coins += G.coins; G.coins = 0; } store(); };
  const begin = async (n, def, instant) => {
    if (busy) return; busy = true; snd.init(); ui.fade(true); await wait(instant ? 0 : 260); cur = n; daily = !!def; if (n) document.getElementById('intro').classList.add('go'); G.orbit = false; G.setUpgrades(save.up); if (G.index !== n || G.def !== def || G.mode !== 'ready' || !G.L) G.load(n, def); G.setUpgrades(save.up); G.hero.hp = G.maxHp; G.snapCam(); G.start(); inp.clear(); ui.show(''); ui.hud(true); ui.boss(null); running = true; paused = false; platform.start(); platform.context({ level: daily ? 'daily' : n + 1 }); snd.music('play'); await wait(60); ui.fade(false); busy = false;
    if (n > 0) ui.title(daily ? t('daily') : t('level') + ' ' + (n + 1), t('w' + G.L.world)); lastGoal = 0;
  };
  const finish = () => {
    const bits = 1 | (G.mosaic ? 2 : 0) | (G.idols >= G.idolsL.length ? 4 : 0), s = Math.floor(G.t), old = daily ? 0 : save.stars[cur] || 0; let c = G.coins; if (daily) { const d = Math.floor(Date.now() / 864e5); save.daily.streak = save.daily.day === d - 1 ? save.daily.streak + 1 : 1; save.daily.day = d; c += 100 + Math.min(5, save.daily.streak) * 25; } else { for (let i = 0; i < 3; i++) if ((bits & ~old) >> i & 1) c += 30; save.stars[cur] = old | bits; save.open = Math.max(save.open, Math.min(LEVELS.length - 1, cur + 1)); platform.progress(Math.round(Object.values(save.stars).filter(b => b & 1).length / LEVELS.length * 100)); }
    save.coins += c; G.coins = 0; store(); running = false; snd.music('menu'); ui.result({ bits, pct: G.mosaic ? 1 : G.sand.cleared, idols: G.idols + '/' + G.idolsL.length, time: (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0'), coins: c, canvas: G.T.canvas, daily, last: !daily && cur === LEVELS.length - 1 });
  };
  const ad = async () => { if (!platform.ads) return; ui.fade(true); await platform.ad('midgame', () => { snd.hold = true; snd.apply(); }, () => { snd.hold = false; snd.apply(); }); ui.fade(false); };
  const home = async () => { if (busy) return; busy = true; ui.fade(true); await wait(220); running = false; paused = false; ui.hud(false); ui.boss(null); const n = Math.min(save.open, LEVELS.length - 1); G.load(n); G.orbit = true; ui.show('home'); snd.music('menu'); await wait(60); ui.fade(false); busy = false; };
  const pause = v => { if (!running || G.mode === 'win' || busy) return; if (v === undefined) v = !paused; if (v === paused) return; paused = v; if (v) { G.mode = 'paused'; G.play = false; inp.clear(); ui.show('pause'); platform.stop(); } else { G.mode = 'play'; G.play = true; inp.clear(); ui.show(''); platform.start(); } };
  ui = new UI({
    click() { snd.init(); snd.play('click'); }, sfx: n => snd.play(n), bought() { snd.play('buy'); }, audio() { snd.on = save.sound; snd.mus = save.music; snd.apply(); }, atHome() {}, skin: id => G.setSkin(id),
    play: () => begin(Math.min(save.open, LEVELS.length - 1)), level: n => begin(n), daily: () => begin(100, dailyLevel(Math.floor(Date.now() / 864e5))), resume: () => pause(false), restart: () => { bank(); const d = G.def; G.mode = 'x'; begin(cur, daily ? d : undefined); }, quit: () => { bank(); home(); },
    next: async () => { if (daily) return home(); if (cur >= 1) await ad(); begin(Math.min(cur + 1, LEVELS.length - 1)); }, again: async () => { if (daily) return home(); if (cur >= 1) await ad(); G.mode = 'x'; begin(cur); },
  });
  document.getElementById('bPause').addEventListener('click', () => { snd.init(); pause(true); }); inp.onPause = () => pause(); inp.onAny = e => { snd.init(); if (e.type === 'keydown' && (e.code === 'Enter' || e.code === 'Space') && performance.now() - ui.at > 700) { const b = document.querySelector('#menu.on .big, #menu.on .main'); if (b && document.activeElement?.tagName !== 'BUTTON') b.click(); } };
  platform.onMute = v => { snd.muted = v; snd.apply(); }; platform.call(s => { snd.muted = !!s.game.settings?.muteAudio; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (running && !paused) pause(true); snd.c?.suspend?.(); } else snd.c?.resume?.().catch(() => {}); });
  if (platform.mobile()) inp.setTouch(); G.setSkin(save.skin); G.setUpgrades(save.up);

  // resolution follows the frame rate
  let W = 0, H = 0, pr_ = Math.min(devicePixelRatio, small ? 1.6 : 1.75), lvl = 1, acc = 0, cnt = 0, slowN = 0, lastGoal = 0;
  const size = () => { W = innerWidth; H = innerHeight; if (!W || !H) return; pr_ = Math.min(devicePixelRatio, small ? 1.6 : 1.75, Math.sqrt(2.5e6 / (W * H))); R.setPixelRatio(pr_ * lvl); R.setSize(W, H, false); G.resize(W, H); G.fx.pr = pr_ * lvl; }; addEventListener('resize', size); size();
  // drop resolution only while it really helps; if the frame rate does not move, the limit is elsewhere
  let tried = 0, hold = 0; const tune = dt => { if (document.hidden || dt > .25) return; acc += dt; if (++cnt < 50) return; const f = cnt / acc; acc = cnt = 0; if (hold > 0) { hold--; return; }
    if (tried) { if (f < tried * 1.06) { lvl = Math.min(1, lvl / .82); hold = 25; size(); } tried = 0; slowN = 0; return; }
    if (f < 52 && lvl > .5) { if (++slowN >= 2) { tried = f; lvl *= .82; slowN = 0; size(); } } else slowN = 0; };
  const hints = () => { const s = save.seen; if (!running || paused || G.mode !== 'play') return; if (cur === 0 && !daily) { if (!s.move) { ui.hint('h_move', inp, 'move', 99); if (G.hero.moved > 1.5) document.getElementById('intro').classList.add('go'); if (G.hero.moved > 6) { s.move = 1; ui.hint(null); store(); } } else if (!s.kick) { const w = [...G.dyn.values()].find(d => d.t === 'X' && d.on), near = w && G.hero.z - w.z < 11 && G.lit; if (near && G.held) ui.hint('h_kick', inp, 'kick', 99); if (G.walls) { s.kick = 1; ui.hint(null); store(); } else if (!G.lit && !s.al && G.held && G.held.r > .5) { s.al = 1; ui.hint('h_altar', inp, null, 7); } } }
    else if (!s.dash && G.foes.some(f => !f.dead && f.st === 'go' && Math.hypot(f.x - G.hero.x, f.z - G.hero.z) < 7)) { ui.hint('h_dash', inp, 'dash', 6); s.dash = 1; store(); } };
  // first visit drops straight into the first temple
  pr(75); if (!save.seen.start) { save.seen.start = 1; G.load(0); } else { G.load(Math.min(save.open, LEVELS.length - 1)); G.orbit = true; } pr(90); R.compile(G.scene, G.cam); G.update(.001); G.render(); await wait(30); pr(100);
  const L0 = document.getElementById('load'); L0.classList.add('off'); setTimeout(() => L0.remove(), 700); platform.loadStop();
  if (save.stars[0] || G.orbit) { ui.show('home'); snd.want = 'menu'; } else { snd.want = 'play'; await begin(0, undefined, true); document.getElementById('intro').className = 'on'; }
  let last = performance.now(); const manual = q.has('manual');
  const frame = now => { const dt = Math.min(.1, (now - last) / 1000); last = now; inp.update(); if (!manual) { G.update(dt); G.render(); tune(dt); } if (running) { ui.tick(G, inp); hints(); } snd.sand(running && !paused ? G.rub : 0, G.held ? G.held.r : .5); requestAnimationFrame(frame); }; requestAnimationFrame(frame);
  if (q.has('dev')) window.dbg = { G, ui, save, snd, begin, home, R, THREE, step: (s, n = 1) => { for (let i = 0; i < n; i++) G.update(s); }, draw: () => G.render(), finish };
}
let game_env; boot();
