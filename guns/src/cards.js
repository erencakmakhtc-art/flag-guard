// =====================================================================================================================
// THE CARDS: three on the table after every wave, one is yours for good. Some are guns, the rest make the guns, the boots or the plate better
// =====================================================================================================================
Object.assign(EM, {
  g_finger: [['m', 'M6 26h34a5 5 0 0 1 0 10H28v4a4 4 0 0 1-3 7 4 4 0 0 1-3 6H12c-4 0-6-3-6-7z'], ['m', 'M14 27l6-14a4 4 0 0 1 8 2l-3 12z'], ['s', 'M8 40h14v4H8zM10 47h11v4H11z'], ['A', 'M50 31h8M48 22l7-5M48 40l7 5', 4], ['h', 'M12 29h26v2H12z']],
  g_pepper: [['m', 'M22 4h20l-3 10 3 8-4 8 6 12-3 18H23l-3-18 6-12-4-8 3-8z'], ['a', 'M19 38h26v5H19zM24 12h16v4H24z'], ['s', 'M34 4h8l-3 10 3 8-4 8 6 12-3 18H34z'], ['A', 'M48 14h8M52 10v12', 3.4], ['g', 'M12 50a2 2 0 1 0 4 0a2 2 0 1 0-4 0z'], ['g', 'M8 58a2 2 0 1 0 4 0a2 2 0 1 0-4 0z']],
  g_trumpet: [['M', 'M6 26h34M10 26c-7 0-7 14 2 14h20c9 0 9-14 0-14', 4.6], ['a', 'M38 21c10 0 14-4 20-11v32c-6-7-10-11-20-11z'], ['m', 'M17 14h4v14h-4zM24 14h4v14h-4zM31 14h4v14h-4z'], ['s', 'M38 27c10 0 14 4 20 13v2c-6-7-10-11-20-11z'], ['A', 'M8 50l12 0M26 54l14 0', 3]],
  g_fish: [['m', 'M22 32c6-11 22-11 30-2l9-9c2 7 2 15 0 22l-9-9c-8 9-24 9-30-2z'], ['a', 'M36 24l4-12 8 12zM36 40l5 8 5-8z'], ['M', 'M22 32H3', 3.6], ['s', 'M22 32h30c-8 9-24 9-30 0z'], ['d', 'M27 29a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0z'], ['h', 'M30 26c6-4 13-3 17 0-6-1-11-1-17 0z']],
  g_teapot: [['m', 'M14 32c0-10 9-14 19-14s19 4 19 14c0 13-8 20-19 20s-19-7-19-20z'], ['a', 'M24 18c0-5 18-5 18 0zM31 8a3 3 0 1 0 5 0a3 3 0 1 0-5 0z'], ['M', 'M51 26c10-3 11 14-3 16M15 34C8 34 9 24 3 22', 4.6], ['s', 'M33 18c10 0 19 4 19 14 0 13-8 20-19 20z'], ['a', 'M22 34l4-5 4 5-4 5zM35 34l4-5 4 5-4 5z'], ['h', 'M19 28c2-5 6-6 10-7-4 3-7 5-8 9z']],
  g_hive: [['a', 'M23 10h18l5 9H18zM15 21h34l4 11H11zM10 34h44l-2 11H12zM15 47h34l-6 9H21z'], ['d', 'M26 41a6 6 0 1 0 12 0a6 6 0 1 0-12 0z'], ['s', 'M32 10h9l5 9H32zM32 21h17l4 11H32z'], ['m', 'M50 12a4 3 0 1 0 8 0a4 3 0 1 0-8 0zM4 18a3.500 2.600 0 1 0 7 0a3.500 2.600 0 1 0-7 0z'], ['h', 'M17 23h12v2H16z']],
  mag: [['m', 'M12 16h9v32h-9zM27 16h9v32h-9zM42 16h9v32h-9z'], ['a', 'M12 16c0-5 2-9 4.500-10 2.500 1 4.500 5 4.500 10zM27 16c0-5 2-9 4.500-10 2.500 1 4.500 5 4.500 10zM42 16c0-5 2-9 4.500-10 2.500 1 4.500 5 4.500 10z'], ['s', 'M16.500 16H21v32h-4.500zM31.500 16H36v32h-4.500zM46.500 16H51v32h-4.500z'], ['A', 'M8 55h48', 4]],
  reload: [['M', 'M52 32a20 20 0 1 1-6-14', 5.4], ['a', 'M38 20l16 3 1-17z'], ['m', 'M29 22h6v10l8 5-3 5-11-7z']],
  target: [['M', 'M10 32a22 22 0 1 0 44 0a22 22 0 1 0-44 0', 4.4], ['A', 'M20 32a12 12 0 1 0 24 0a12 12 0 1 0-24 0', 4], ['a', 'M27 32a5 5 0 1 0 10 0a5 5 0 1 0-10 0z'], ['M', 'M32 2v12M32 50v12M2 32h12M50 32h12', 4]],
  skull: [['m', 'M10 28C10 14 20 6 32 6s22 8 22 22c0 8-3 12-8 15v9H18v-9c-5-3-8-7-8-15z'], ['d', 'M17 29a6 6 0 1 0 12 0a6 6 0 1 0-12 0zM35 29a6 6 0 1 0 12 0a6 6 0 1 0-12 0zM29 42l3-6 3 6z'], ['a', 'M24 52h3v6h-3zM30.500 52h3v6h-3zM37 52h3v6h-3z'], ['s', 'M32 6c12 0 22 8 22 22 0 8-3 12-8 15v9H32v-10z']],
  clover: [['a', 'M32 30C20 32 10 26 12 17c2-7 12-6 14 0-2-8 0-13 6-13s8 5 6 13c2-6 12-7 14 0 2 9-8 15-20 13z'], ['a', 'M31 32c-10-1-18 3-17 11 1 6 9 6 12 1-1 6 1 10 5 10z'], ['a', 'M33 32c10-1 18 3 17 11-1 6-9 6-12 1 1 6-1 10-5 10z'], ['M', 'M32 34c1 10-1 18-6 26', 4], ['h', 'M18 15c2-2 5-1 6 2-2-1-4-1-6-2z']],
  boot: [['m', 'M20 6h18v28l16 7c4 2 5 8 4 13H18z'], ['a', 'M18 52h41v6H18zM19 12h20v5H19z'], ['s', 'M31 6h7v28l16 7c4 2 5 8 4 13H40z'], ['A', 'M4 22h9M2 32h12M5 42h8', 3.6]],
  bang: [['a', 'M32 3l6 14 14-7-5 15 14 5-14 6 6 14-14-5-6 15-7-15-14 6 6-15L4 31l14-6-6-14 14 6z'], ['m', 'M32 17l4 9 9-3-4 9 8 4-9 3 2 8-8-4-3 8-4-8-8 4 3-9-8-3 9-4-4-9 9 4z'], ['g', 'M32 25L34 30L39 32L34 34L32 39L30 34L25 32L30 30z']],
  bubble: [['M', 'M8 32a24 24 0 1 0 48 0a24 24 0 1 0-48 0', 4.2], ['a', 'M32 14l13 5v11c0 9-6 16-13 19-7-3-13-10-13-19V19z'], ['s', 'M32 14l13 5v11c0 9-6 16-13 19z'], ['h', 'M14 24c2-5 5-8 9-10-4 5-6 8-7 13z']],
  spring: [['M', 'M18 56h28M18 48h28M18 40l28-4M18 32l28-4M18 24h28', 4.4], ['a', 'M32 2l12 12H36v6h-8v-6H20z']] });
const RAR = [['#cfd6e2', 'COMMON'], ['#4f9dff', 'RARE'], ['#ffb22e', 'EPIC']];
// id: [picture, name, first line, second line, rarity, how many can be held, what it does, its colour, only with this gun in hand]
const mulU = (k, v) => { UPG[k] = (UPG[k] || 1) * v; }, addU = (k, v) => { UPG[k] = (UPG[k] || 0) + v; };
const CARDS = {
  pepper: ['g_pepper', 'PEPPER MILL', 'Fires without a pause', 'Seven grains and they sneeze', 1, 1, 0, '#e08a4a'],
  trumpet: ['g_trumpet', 'ROYAL TRUMPET', 'One blast at close range', 'Throws them off their feet', 1, 1, 0, '#ffc93a'],
  fish: ['g_fish', 'SWORDFISH', 'Aim through its eye', 'One shot goes through four', 2, 1, 0, '#4fb0e8'],
  teapot: ['g_teapot', 'TEAPOT MORTAR', 'Lobs cups that burst', 'They bounce round corners', 2, 1, 0, '#b48cff'],
  hive: ['g_hive', 'BEEHIVE', 'The bees find the foe', 'No need to aim well', 2, 1, 0, '#ffb01e'],
  mag: ['mag', 'DEEP POCKETS', '+40% shots', 'before every reload', 0, 3, () => mulU('mag', 1.4)],
  reload: ['reload', 'QUICK HANDS', 'Reload 30% faster', 'and swap faster', 0, 3, () => mulU('reload', 1.42)],
  rof: ['flurry', 'HAPPY TRIGGER', '+18% fire rate', 'for every gun', 1, 3, () => mulU('rof', 1.18)],
  dmg: ['edge', 'HARD KNOCKS', '+20% damage', 'for every gun', 1, 4, () => mulU('dmg', 1.2)],
  head: ['target', 'SHARP EYE', 'Head shots hurt', '40% more', 0, 3, () => mulU('head', 1.4)],
  headR: ['skull', 'BIG HEADS', 'Heads are easier', 'to hit', 0, 1, () => mulU('headR', 1.35)],
  crit: ['clover', 'LUCKY CLOVER', '1 shot in 7', 'hits twice as hard', 1, 3, () => addU('crit', 0.14)],
  exec: ['sweep', 'FINISHER', '+50% damage to foes', 'who are nearly down', 0, 2, () => addU('exec', 0.5)],
  steady: ['crest', 'STEADY HAND', 'Shots stay together', 'and guns kick less', 0, 2, () => { mulU('spread', 0.68); mulU('recoil', 0.65); }],
  pierce: ['icelance', 'STRAIGHT THROUGH', 'Shots go through', 'one more foe', 1, 2, () => addU('pierce', 1)],
  chain: ['bang', 'PARTY POPPER', 'A fallen foe pops', 'and hurts those near', 2, 2, () => addU('chain', 1)],
  kick: ['boot', 'IRON BOOTS', 'Sliding into foes', 'hurts 3 times as much', 0, 2, () => mulU('kick', 3)],
  hp: ['heart', 'THICK PLATE', '+30 health', 'for good', 0, 4, () => { ply.hpMax += 30; }],
  armor: ['plate', 'STUBBORN STEEL', 'You take', '15% less damage', 1, 3, () => { ply.armor = (ply.armor || 1) * 0.85; }],
  shield: ['bubble', 'SOAP BUBBLE', 'A shield of 35', 'comes back by itself', 1, 2, () => { ply.shieldMax = (ply.shieldMax || 0) + 35; }],
  leech: ['thirst', 'SWEET TOOTH', 'Red lights heal', 'twice as much', 0, 2, () => { ply.leech = (ply.leech || 1) + 1; }],
  spd: ['swift', 'LIGHT FEET', 'You run', '10% faster', 0, 2, () => { ply.spd *= 1.1; }],
  jumps: ['spring', 'SPRING HEELS', 'Jump once more', 'in the air', 1, 1, () => { ply.jumps = (ply.jumps || 0) + 1; }],
  second: ['phoenix', 'SECOND WIND', 'Once every wave', 'you get back up', 2, 1, () => { ply.second = 1; }],
  u_finger: ['g_finger', 'GOLDEN FINGER', 'Finger gun: +70% damage', 'and through one more foe', 2, 1, () => { mulU('d_finger', 1.7); UPG.pf = 1; }, '#ffd23f', 'finger'],
  u_pepper: ['cinder', 'EXTRA HOT', 'Pepper mill: +35% damage', 'and they sneeze sooner', 2, 1, () => { mulU('d_pepper', 1.35); UPG.pepN = 4; }, '#ff7a3a', 'pepper'],
  u_trumpet: ['warcry', 'FULL ORCHESTRA', 'Royal trumpet: 6 more', 'notes in every blast', 2, 1, () => addU('pel', 6), '#ffc93a', 'trumpet'],
  u_fish: ['breaker', 'SHARPER NOSE', 'Swordfish: +45% damage', 'and 2 more shots', 2, 1, () => { mulU('d_fish', 1.45); UPG.m_fish = 2; }, '#4fb0e8', 'fish'],
  u_teapot: ['bstorm', 'BIGGER POT', 'Teapot: the burst is', '40% wider and stronger', 2, 1, () => { mulU('splash', 1.4); mulU('d_teapot', 1.4); }, '#b48cff', 'teapot'],
  u_hive: ['gale', 'QUEEN BEE', 'Beehive: two bees', 'for every shot', 2, 1, () => addU('bee', 1), '#ffb01e', 'hive'] };
const GCOL = { finger: '#7ab8ff', pepper: '#e08a4a', trumpet: '#ffc93a', fish: '#4fb0e8', teapot: '#b48cff', hive: '#ffb01e' }; const GEM = { finger: 'g_finger', pepper: 'g_pepper', trumpet: 'g_trumpet', fish: 'g_fish', teapot: 'g_teapot', hive: 'g_hive' };
const RUN9 = { cards: [], wave: 1, rank: 0 }; let kcN = 0;
const cardN = k => RUN9.cards.reduce((m, c) => m + (c === k), 0);
// the hand is counted from nothing every time it changes, so a card can never count twice
function upCalc() { for (const k in UPG) delete UPG[k]; Object.assign(ply, { hpMax: 100, armor: 1, shieldMax: 0, leech: 1, spd: 1, jumps: 0, second: 0 }); for (const k of RUN9.cards) { const c = CARDS[k]; if (c && c[6]) c[6](); } ply.hp = Math.min(ply.hp, ply.hpMax); }
const ownedGuns = () => ['finger', ...GORD.filter(g => g !== 'finger' && RUN9.cards.includes(g))];
function cardOffer(w) { const own = ownedGuns(), pool = Object.keys(CARDS).filter(k => { const c = CARDS[k]; return cardN(k) < c[5] && (!c[8] || own.includes(c[8])) && !(c[8] === 'finger' && w < 3); }), out = [], guns = pool.filter(k => GUNS[k]); let epic = 0; const take = k => { pool.splice(pool.indexOf(k), 1); out.push(k); if (CARDS[k][4] === 2) epic++; };
  // the first table always holds two guns, so the second gun is in hand from wave two; later tables hold one while there are any left, most of the time
  if (w === 1) { take('pepper'); take('trumpet'); } else if (guns.length && (own.length <= 2 ? w >= 3 : w % 2 === 1 || Math.random() < 0.3)) take(guns[Math.random() * guns.length | 0]);
  while (out.length < 3 && pool.length) { const ws = pool.map(k => GUNS[k] ? 0 : CARDS[k][4] === 2 && epic ? 0.4 : [9, 7, 4][CARDS[k][4]] * (CARDS[k][8] ? 1.6 : 1)), tot = ws.reduce((a, b) => a + b, 0); if (!tot) break; let r = Math.random() * tot, i = 0; for (; i < ws.length - 1; i++) { r -= ws[i]; if (r < 0) break; } take(pool[i]); } return out; }
function cardEl(id, i) { const c = CARDS[id], [rc, rn] = RAR[c[4]], d = document.createElement('div'), have = cardN(id); d.className = 'kc r' + c[4]; const ac = c[7] || (c[4] ? rc : '#9fc0f0'); d.style.setProperty('--rc', c[7] || rc); d.style.setProperty('--i', i); d.style.setProperty('--ac', ac); let pp = ''; for (let j = 0; j < c[5]; j++) pp += `<i${j < have ? ' class="on"' : ''}></i>`; const u = ++kcN; let sp = ''; for (let j = 0; j < 14; j++) { const a = j / 14 * 6.283 + (j % 3) * 0.21, r0 = 34 + (j % 4) * 6, r1 = 105 + ((j * 7) % 5) * 22; sp += `<i class="sp" style="--x0:${(Math.cos(a) * r0 * 0.09).toFixed(2)}em;--y0:${(Math.sin(a) * r0 * 0.13).toFixed(2)}em;--x1:${(Math.cos(a) * r1 * 0.062).toFixed(2)}em;--y1:${(Math.sin(a) * r1 * 0.062 - 5.5).toFixed(2)}em;--t:${(0.8 + (j % 5) * 0.12).toFixed(2)}s;--dl:${((j % 4) * 0.05).toFixed(2)}s"></i>`; }
  const nm = tt(c[1]), a = tt(c[2]), b = tt(c[3]), fit = (s, m) => s.length > m ? ` style="font-size:${(0.95 * m / s.length).toFixed(2)}em"` : '';
  d.innerHTML = `<i class="rg"></i><i class="rg"></i><div class="fl"><i class="qgw"><i></i></i><div class="in"><div class="bk">${kArt(c[4], ac, 'crest', 'b' + u, 1)}</div><div class="face">${kArt(c[4], ac, c[0], u)}<div class="qr">${tt(GUNS[id] ? 'NEW GUN' : rn)}</div><div class="qn${nm.length > 12 ? ' lg' : ''}"><span${nm.length > 16 ? ` style="font-size:${(0.92 * 16 / nm.length).toFixed(2)}em"` : ''}>${nm}</span></div><div class="qd"><b${fit(a, 23)}>${a}</b><i${fit(b, 26)}>${b}</i></div>${c[5] > 1 ? '<div class="qh">' + pp + '</div>' : ''}<i class="gl"></i><i class="sh"></i></div></div></div>${sp}`;
  if (!TOUCH) { d.addEventListener('pointermove', e => { if (!d.classList.contains('open') || d.classList.contains('picked')) return; const b = d.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; d.style.setProperty('--ry', ((x - 0.5) * 16).toFixed(1) + 'deg'); d.style.setProperty('--rx', ((0.5 - y) * 12).toFixed(1) + 'deg'); d.style.setProperty('--mx', (100 - x * 100).toFixed(0) + '%'); d.style.setProperty('--my', (y * 100).toFixed(0) + '%'); }); d.addEventListener('pointerleave', () => { d.style.setProperty('--rx', '0deg'); d.style.setProperty('--ry', '0deg'); }); } return d; }
// the table: three cards turned up over the stopped arena. A click, a tap or the keys 1 2 3 take one
const TBL = { on: false, L: [], sel: -1 };
function tableOpen(w) { const L = RUN9.offer && RUN9.offer.w === w ? RUN9.offer.L : cardOffer(w); if (!L.length) return void waveNext(); RUN9.offer = { w, L }; saveRun(); game.phase = 'cards'; TBL.on = true; document.body.classList.add('tabon'); TBL.L = L; TBL.pick = null; IN.fire = false; unlockMouse(); const C = el('cards'); C.innerHTML = ''; el('tabw').textContent = tt('WAVE {n} CLEARED').replace('{n}', w); el('tabh').textContent = tt('TAKE ONE CARD'); el('table').classList.add('on'); L.forEach((id, i) => { const d = cardEl(id, i); C.appendChild(d); if (!TOUCH) { const k = document.createElement('kbd'); k.className = 'kk'; k.textContent = i + 1; d.appendChild(k); } d.addEventListener('click', () => tableTake(i)); setTimeout(() => { d.classList.add('dealt'); sfx('card', 0.8); }, 90 + i * 130); setTimeout(() => d.classList.add('open'), 420 + i * 130); }); TBL.t0 = performance.now(); }
function tableTake(i) { if (!TBL.on || TBL.pick != null || !TBL.L[i] || performance.now() - TBL.t0 < 650) return; const id = TBL.L[i]; TBL.pick = i; const E = [...el('cards').children]; E.forEach((d, j) => d.classList.add(j === i ? 'picked' : 'gone')); sfx('take', 0.9); RUN9.cards.push(id); RUN9.offer = null; upCalc(); ply.hp = ply.hpMax; if (GUNS[id]) { GUN.give(id); RUN9.gun = id; } setTimeout(() => { el('table').classList.remove('on'); document.body.classList.remove('tabon'); TBL.on = false; if (GUNS[id]) GUN.swap(id); GUN.refill(); waveNext(); lockMouse(); }, 820); }
