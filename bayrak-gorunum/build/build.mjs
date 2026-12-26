// node build/build.mjs : bundles src/look.js and writes ../index.html from the live game's index.html (which is only read)
import fs from 'fs';import {createHash} from 'crypto';import {createRequire} from 'module';const rq=createRequire('/home/claude/w/');const esbuild=rq('esbuild');
const here=new URL('..',import.meta.url).pathname,root=here+'../',K=root+'bayrak-kapma/src/';
const swap=(s,a,b,f)=>{if(s.split(a).length!==2)throw Error(f+': expected once, found '+(s.split(a).length-1)+': '+a.slice(0,80));return s.replace(a,()=>b)};
const SRC={'gfx.js':s=>{s=swap(s,'pass(m,src,dst,clear){','rtSize(W,H){if(this.W===W&&this.H===H)return;this.W=W;this.H=H;if(Q.direct)return;this.rt?.dispose();this.bl?.forEach(b=>b.dispose());this.rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:Q.msaa,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false,generateMipmaps:false});this.bl=[];let a=W>>1,b=H>>1;for(let i=0;i<5;i++){this.bl.push(new T.WebGLRenderTarget(Math.max(a,2),Math.max(b,2),{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}));a>>=1;b>>=1}}\n  pass(m,src,dst,clear){','gfx');return s},
  'world.js':s=>{s=swap(s,"this.water();","",'world');s=swap(s,'rm2.renderOrder=61;this.g.scene.add(rm2)}','rm2.visible=false}','world');
    // grass inside the ring is kept short, so feet and fallen weapons stay in sight
    s=swap(s,'if(H<.012){','H*=mix(.42,1.,smoothstep(23.,27.,length(b)));if(H<.012){','world');return s}};
const out=await esbuild.build({entryPoints:[here+'src/look.js'],bundle:true,minify:true,format:'esm',target:'es2021',external:['three'],write:false,outfile:here+'look.js',plugins:[{name:'arena',setup(b){b.onResolve({filter:/terrain\.js$/},()=>({path:here+'src/arena.js'}));b.onResolve({filter:/^three\/examples/},a=>({path:rq.resolve(a.path)}));b.onLoad({filter:/bayrak-kapma\/src\/\w+\.js$/},a=>{const n=a.path.split('/').pop(),s=fs.readFileSync(a.path,'utf8');return{contents:SRC[n]?SRC[n](s):s,loader:'js'}})}}]});
fs.writeFileSync(here+'look.js',out.outputFiles[0].text);const V=createHash('md5').update(out.outputFiles[0].text).update(fs.readFileSync(here+'data/fighters.z')).digest('hex').slice(0,8);
let h=fs.readFileSync(root+'index.html','utf8');const P=(a,b)=>{h=swap(h,a,b,'index.html')};const cut=(a,z,b)=>{const i=h.indexOf(a),j=h.indexOf(z,i);if(i<0||j<0||h.indexOf(a,i+1)>=0)throw Error('cut '+a);h=h.slice(0,i)+b+h.slice(j)};
const line=(start,b)=>{const i=h.indexOf('\n'+start);if(i<0||h.indexOf('\n'+start,i+1)>=0)throw Error('line '+start);const j=h.indexOf('\n',i+1);h=h.slice(0,i+1)+b+h.slice(j)};
// ---- page: its own place, its own saves
P('<meta charset="utf-8">',`<meta charset="utf-8"><base href="../"><meta name="robots" content="noindex"><script>/* this version keeps its own progress: the live game's saves are never read or written */(()=>{const mk=(S,p)=>({getItem:k=>S.getItem(p+k),setItem:(k,v)=>S.setItem(p+k,v),removeItem:k=>S.removeItem(p+k),clear(){},key:()=>null,length:0});for(const n of['localStorage','sessionStorage'])try{const S=window[n];Object.defineProperty(window,n,{value:mk(S,'bg_'),configurable:true})}catch(e){}})()</script>`);
P('<title>Absurd Arena</title>','<title>Absurd Arena (Capture the Flag görünümü)</title>');
P("import * as THREE from 'three';",`import * as THREE from 'three';\nimport { BK, Gear } from './bayrak-gorunum/look.js?v=${V}';`);
// ---- renderer
P("POST = { rt: null","BKQ = BK.tier({ touch: TOUCH, low: GPU.low, s: GPU.s, q: Q.get('q') }), POST = { rt: null");
line('const canvas = el(',"const canvas = el('c'), AAQ = null, GLX = null;");
cut('const renderer = GLX ?','\n',"const renderer = (() => { BK.tier({ touch: TOUCH, low: GPU.low, s: GPU.s, q: Q.get('q') }); return new THREE.WebGLRenderer({ canvas, antialias: !!BK.Q.direct, alpha: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: Q.has('pdb') }); })(); renderer.info.autoReset = false; renderer.debug.checkShaderErrors = Q.has('dbg');");
P("BKQ = BK.tier({ touch: TOUCH, low: GPU.low, s: GPU.s, q: Q.get('q') }), POST","POST");
P("renderer.shadowMap.enabled = !Q.has('noshadow');","renderer.shadowMap.enabled = false;");
P("camera.aspect = w / h; camera.updateProjectionMatrix(); postBuild();","camera.aspect = w / h; camera.updateProjectionMatrix(); if (BK.gfx) BK.size();");
P("scene.add(sun, sun.target);","sun.castShadow = false; scene.add(sun, sun.target); scene.background = null; await BK.load({ renderer, scene, camera, v: '?v="+V+"', progress: k => ldProg0(k) }); BK.lights(HEMI, sun);");
P("const scene = new THREE.Scene();","function ldProg0(k) { const b = document.querySelector('#load .lb i'); if (b) b.style.width = Math.min(30, 30 * k).toFixed(1) + '%'; }\nconst scene = new THREE.Scene();");
line('function drawFrame() {','function bkList() { return [player, ...enemies, ...ALLIES, ...DROPS.map(d => d.E), ...dying.map(D => D.F)].filter((F, i, L) => F && L.indexOf(F) === i); }\nfunction drawFrame() { renderer.info.reset(); if (menuDraw()) return; BK.draw(bkList()); }');
cut('function drawWorld(camera, over) {','\n// SHADOW FILTER','function drawWorld(camera) { BK.draw(bkList(), camera); }');
line('function stshBake() {','function stshBake() { STSH.want = false; }');h=h.replace(/(function stshBake\(\) \{ STSH\.want = false; \})[\s\S]*?(\n\/\/|\nconst |\nfunction |\nlet )/,'$1$2');
// ---- the land
cut('const buildMap = (() => {','\n// =====================================================================================================================\n// SOUND:',`const buildMap = (() => { const build = id => { if (!BKLAND[id]) id = 'arena'; const kept = KA.keep; KA.keep = false; mapId = id; CAGES.length = 0; mapTick = dt => { CROWD.t.value += dt; CROWD.cheer.value = Math.max(0, CROWD.cheer.value - dt * 0.45); }; if (DOME) DOME.visible = false; BK.land(id, kept); }; build.dyn = () => []; build.dropOld = () => { }; build.old = new THREE.Group(); return build; })();\n`);
P('const buildMap = (() => { const build',`const BKLAND = { arena: ['MORNING CAMP', 'WHERE THE WAR BEGINS', 0x3a8cff], forest: ['GREEN FIELD', 'TENTS, BANNERS AND A HIGH SUN', 0x5ad06a], peak: ['WINTER CAMP', 'SNOW ON THE PALISADE', 0x7cc4ff], dunes: ['SUNSET FIELD', 'THE LAST LIGHT ON THE HILLS', 0xff8a2a], harbor: ['NIGHT WATCH', 'FIRES IN THE DARK', 0x6a9cff], capital: ['STORM FIELD', 'RAIN ON STEEL', 0xa8c4e0] };\nfor (const k in BKLAND) Object.assign(REG[k], { name: BKLAND[k][0], sub: BKLAND[k][1], glow: BKLAND[k][2] });\nconst buildMap = (() => { const build`);
line('function applyLook(id) {','function applyLook() { BK.relight(); }');{const i=h.indexOf('\nfunction applyLook() { BK.relight(); }')+1,j=h.indexOf('/* v3limit: no single model above',i);h=h.slice(0,i)+'function applyLook() { BK.relight(); }\n'+h.slice(j)}
P('L.push(id); L.push(...XQS.slice(i * 5, i * 5 + 5)); });','L.push(id); });');
// ---- fighters
P("function makeRig(name, o = {}) {","function makeRig(name, o = {}) { const o0 = o; o = BK.strip(o);");
P('  root.traverse(m => { if (m.isMesh) { m.castShadow = !/visor/i.test(m.name);','  { const L = []; root.traverse(m => { if (m.isMesh) L.push(m); }); for (const m of L) m.parent.remove(m); hold.updateMatrixWorld(true); BK.men.rest(root); }\n  root.traverse(m => { if (m.isMesh) { m.castShadow = !/visor/i.test(m.name);');
P("w.add((o.split ? marks : marksS)(kind, o.team || o.armor === 'hero'));","if (w.isObject3D && w.gk) w.tm = o0.team || o0.armor === 'hero' ? 0 : 1; if (kind === 'beam') w.add(marks(kind, o0.team || o0.armor === 'hero'));");
P("w2.add(marksS(o.left, false)); bits.off = w2;","bits.off = w2;");
P("return { hold, root, mat,","return { offRev: !!o.leftRev, hold, root, mat,");
{const i=h.indexOf('  if (EG.length) { g.updateMatrixWorld(true);'),j=h.indexOf('\n}',i);const s=h.slice(i,j);h=h.slice(0,i)+s.replace('GEAR[kind] = g; return g.clone();',"if (BK.has(kind)) { const q = new Gear(kind); q.userData = g.userData; GEAR[kind] = q; return q.clone(); } GEAR[kind] = g; return g.clone();")+h.slice(j)}
if(!h.includes('const q = new Gear(kind)'))throw Error('gear');
P("GEAR[k] = bake(GEAR[kind]); } return GEAR[k].clone(); }","GEAR[k] = BK.has(kind) ? GEAR[kind] : bake(GEAR[kind]); } return GEAR[k].clone(); }");
// ---- pieces that flew off the old armour: chips of steel instead
line('function sever(F, which','function sever() { return false; }');{const a='function sever() { return false; }\n',i=h.indexOf(a)+a.length,j=h.indexOf('\nfunction shedPad(',i)+1;h=h.slice(0,i)+h.slice(j)}
line('function shedPad(F, at, dir)','function shedPad() { return false; }');{const a='function shedPad() { return false; }\n',i=h.indexOf(a)+a.length,j=h.indexOf('function shedBit(',i);h=h.slice(0,i)+h.slice(j)}
line('function wreck(T, at, big, dir)','function wreck(T, at, big, dir) { BK.chip(at, big, dir); }');{const a='BK.chip(at, big, dir); }\n',i=h.indexOf(a)+a.length,j=h.indexOf('function stumpStep(',i);h=h.slice(0,i)+h.slice(j)}
line('function shatter(F, dir) {','function shatter(F, dir) { BK.fall(F); if (F.isPlayer) sfx(\'shatter\', 0.7); }');{const a="if (F.isPlayer) sfx('shatter', 0.7); }\n",i=h.indexOf(a)+a.length,j=h.indexOf('function shardsStep(',i);h=h.slice(0,i)+h.slice(j)}
P("if (k > 0 && (rev || Q.has('dieglow')))","F.sink = rev ? 0 : k; if (k > 0 && rev)");
P("for (const sh of ['arm', 'leg', 'head']) { const o = limbPiece","for (const sh of []) { const o = limbPiece");
// ---- effects
line('function burst(pos, color, n,','function burst(pos, color, n, speed, up = 0.35, size = 1, grav = 14) { BK.burst(pos, color === 0xb9a686 ? -1 : color, n, speed, up, size, grav); }');
line('function puff(x, z, n, k) {','function puff(x, z, n, k) { BK.puff(x, z, n, k); }');
line('function sparks(pos, dir, n,','function sparks(pos, dir, n, speed, size = 1.9, spread = 0.6) { BK.sparks(pos, dir, n, speed, size, spread); }');
line('let flashI = 0; function flashAt(','function flashAt(pos, size, color = 0xffffff) { BK.flash(pos, size, color); }');
line('function mote(p, v, hex,','function mote(p, v, hex, life, s, up = 1.1, sw = 0) { BK.mote(p, v, hex, life, s, up, sw); }');
line('function ring(at, hex, n, sp)','function ring(at, hex, n, sp) { BK.ring(at, hex, n, sp); }');
{const i=h.indexOf('\nfunction fwork(pos) {')+1,j=h.indexOf('\n',i);h=h.slice(0,i)+'function fwork(pos) { BK.confetti(pos); fwSnd(); }'+h.slice(j)}
// ---- detail switching belonged to the old bodies
P("LODX = Q.has('lod') ? +Q.get('lod') : -1","LODX = 0");P("const CAPK = !Q.has('fullknight'), CAPW = !Q.has('fullarena');","const CAPK = false, CAPW = false;");
line('function capAll() {','function capAll() { }');line('function crowdShadows(dt) {','function crowdShadows() { }');{const a='function crowdShadows() { }\n',i=h.indexOf(a)+a.length,j=h.indexOf('/* 2026-12-14: FIGHTERS IN THREE LEVELS',i);h=h.slice(0,i)+h.slice(j)}
// ---- the opening screen: the knight and a friend standing in the camp
{const i=h.indexOf('\nfunction menuBuild() {')+1,j=h.indexOf('\nfunction ldShow(p)',i);h=h.slice(0,i)+`function menuBuild() { MENU.s = true; MENU.ally = Object.assign(makeFighter(ALLYK.look, ALLYK.size, 1), { ally: true, slot: 0 }); MENU.hero = makeFighter({ ...HERO, right: 'sword' }, 1, 1); MENU.hero.lookK = 'hero'; MENU.hero.menu = true;
  MENU.hero.g.position.set(0, 0, 0); MENU.hero.g.rotation.y = -0.42; MENU.ally.g.position.set(1.5, 0, -1.7); MENU.ally.g.rotation.y = 0.35; MENU.cam = new THREE.PerspectiveCamera(30, 1, 0.1, 900); MENU.t = 0; }
function menuFree() { if (!MENU.s) return; for (const F of [MENU.hero, MENU.ally]) { scene.remove(F.g); freeRig(F.R); } MENU.s = MENU.hero = MENU.ally = null; }
function menuDraw() { const st = el('start'), on = WAR.ok && !started && !game.explore && st.style.display !== 'none' && !st.classList.contains('xp') && !st.classList.contains('fight'); if (on !== MENU.on) { MENU.on = on; st.classList.toggle('menu3d', on); document.body.classList.toggle('menu3d', on); if (!on && started) menuFree(); } if (!on) return false;
  if (!MENU.s) menuBuild(); const now = performance.now(), dt = Math.min(0.05, (now - (MENU.last || now)) / 1000); MENU.last = now; MENU.t += dt; for (const F of [MENU.hero, MENU.ally]) rigStep(F.R, dt, 0, 0);
  const W = renderer.domElement.clientWidth || innerWidth, H = renderer.domElement.clientHeight || innerHeight, a = W / H, C = MENU.cam; C.aspect = a; C.fov = a < 1.3 ? 42 : 30; C.updateProjectionMatrix(); const sx = a > 1.3 ? -0.62 - 0.3 * Math.min(1, a - 1.3) : 0.1; C.position.set(sx + 0.15 * Math.sin(MENU.t * 0.25), 1.15, 5.5); C.lookAt(sx, 0.95, 0);
  const hid = [player, ...enemies].filter(F => F && F.g && F.g.visible); hid.forEach(F => F.g.visible = false); BK.draw([MENU.hero, MENU.ally], C); hid.forEach(F => F.g.visible = true); return true; }`+h.slice(j)}

// The screens in Capture the Flag's wood, gold and parchment: every blue of the style sheet turns warm, and the lettering is that game's
{const a=h.indexOf('<style>'),b=h.indexOf('</style>',a);let c=h.slice(a+7,b);
const warm=(r,g,bl)=>{const M=Math.max(r,g,bl)/255,m=Math.min(r,g,bl)/255,d=M-m,L=(M+m)/2;if(d<.03)return null;let H=M===r/255?((g-bl)/255/d+6)%6:M===g/255?(bl-r)/255/d+2:(r-g)/255/d+4;H*=60;let S=d/(1-Math.abs(2*L-1)+1e-6);if(H<180||H>262||S<.12)return null;
  const hh=L>.5?42:L>.3?36:28,ss=L>.8?Math.min(S,.62):L>.45?Math.min(1,S*.85):S*.52,l2=L>.45?Math.min(.93,L*1.02):L*.92,C=(1-Math.abs(2*l2-1))*ss,q=hh/60,X=C*(1-Math.abs(q%2-1)),o=l2-C/2;return[C+o,X+o,o].map(v=>Math.round(v*255))};
c=c.replace(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})([0-9a-fA-F]{2})?\b/g,(t,x,al)=>{const f=x.length===3?[...x].map(k=>k+k).join(''):x,n=parseInt(f,16),w=warm(n>>16,n>>8&255,n&255);return w?'#'+w.map(v=>v.toString(16).padStart(2,'0')).join('')+(al||''):t})
 .replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g,(t,r,g,b2)=>{const w=warm(+r,+g,+b2);return w?t.replace(/\d+\s*,\s*\d+\s*,\s*\d+/,w.join(', ')):t})
 .replace(/"Avenir Next( Condensed)?",[^;]*?sans-serif/g,'AS, system-ui, sans-serif').replace(/"Trebuchet MS", /g,'AS, ');
const F='bayrak-kapma/fonts/',U1='U+0100-02FF,U+1E00-1EFF',U2='U+0000-00FF,U+0131,U+2000-206F',ff=(n,f,u)=>`@font-face{font-family:${n};src:url(${F}${f}.woff2) format('woff2');unicode-range:${u};font-display:swap}`;
c=ff('GG','gg-latin-ext',U1)+ff('GG','gg-latin',U2)+ff('AS','as-latin-ext',U1)+ff('AS','as-latin',U2)+c+`
  .ov h1, #chap h1, #load h1, #start.menu3d h1, #start.fight h1::after, #over.qbg h1 { font-family: GG, serif !important; font-style: normal !important; font-weight: 800 !important; letter-spacing: 0 !important; color: #f6cf6a !important; text-shadow: 0 3px 0 #6c420c, 0 6px 22px rgba(0,0,0,.65) !important; }
  #over.qbg h1 { color: #f07a62 !important; text-shadow: 0 3px 0 #5c0e08, 0 6px 22px rgba(0,0,0,.65) !important; }
  #toast { font-family: GG, serif !important; font-style: normal !important; font-weight: 800 !important; letter-spacing: 0 !important; color: #ffe9b0 !important; text-shadow: 0 2px 0 #4a2c08, 0 0 18px rgba(0,0,0,.7) !important; }
`;
h=h.slice(0,a+7)+c+h.slice(b)}
fs.writeFileSync(here+'index.html',h);console.log('index.html',h.length>>10,'KB  look.js',out.outputFiles[0].text.length>>10,'KB  v='+V);
