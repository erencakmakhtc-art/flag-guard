import * as THREE from 'three';
import {Game} from './game.js';
import {UI} from './ui.js';
import {t,setLang} from './i18n.js';
import {save,load,store} from './save.js';
import * as sdk from './sdk.js';
import {Snd} from './audio.js';
import {BREEDS,catGeometry,catMaterial} from './catlook.js';
import {levelPlan} from './city.js';
import {makeBot} from './bot.js';
const Q=new URLSearchParams(location.search),V=new THREE.Vector3();
const coarse=matchMedia('(pointer:coarse)').matches;
let g,ui,snd,mode='load',cur=1,daily=false,img=null,last=null,hush=false,paid=0;
const day=()=>{const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
const cost=(k,l)=>Math.round(60*Math.pow(1.62,l)/10)*10;
async function boot(){
  const cg=await sdk.initSdk();load(cg);const dv=sdk.device();const lang=Q.get('lang')||sdk.locale()||navigator.language;setLang(lang);
  const low=dv?dv!=='desktop':coarse&&Math.min(screen.width,screen.height)<900;
  g=new Game(document.getElementById('c'),{low});ui=new UI(act);snd=new Snd(save);
  g.on('snd',(n,v,p)=>snd.play(n,v,p));g.on('pop',(x,y,z,s,c)=>ui.pop(x,y,z,s,c));g.on('labels',l=>ui.labels(l));g.on('end',onEnd);
  g.on('join',n=>{if(n>=3)ui.toast('+'+n+' '+t('cats'),'#ffffff',1);snd.play('join',Math.min(1,.4+n*.05))});
  g.on('combo',m=>{ui.toast(t('chaos')+' x'+m,['#ffd23f','#ff9a3c','#ff5d7a'][Math.min(2,m-2)],1);snd.play('combo',1,1+m*.06)});
  g.on('toast',k=>{const c={timber:'#ff9a3c',zoom:'#ffd23f',tram:'#ff5d7a',dog:'#6affa0',hold:'#5ce0ff'}[k];ui.toast(t(k),c,k==='hold',k==='hold'?'66%':0);if(k==='timber')ui.hint(null);if(k==='zoom')document.getElementById('zf').classList.add('on')});
  g.on('gold',()=>{const l=BREEDS.map((_,i)=>i).filter(i=>!save.breeds.includes(i));if(l.length){const b=l[Math.random()*Math.min(4,l.length)|0];save.breeds.push(b);store();setTimeout(()=>{if(mode!=='play')return;pause(true);ui.newCat(b,imgs());snd.play('newcat',1)},450)}else{g.coins+=150;ui.toast(t('found'),'#ffd23f',1)}});
  addEventListener('resize',()=>{g.resize()});addEventListener('orientationchange',()=>setTimeout(()=>g.resize(),200));input();
  addEventListener('blur',()=>{if(mode==='play'&&g.moved&&!Q.has('bot'))act('pause')});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='play'&&g.moved)act('pause');snd.sleep(true)}else snd.sleep(false)});
  if(Q.has('dev'))window.G={g,ui,save,act,snd,tick,imgs,get mode(){return mode}};
  const first=!save.tut.a&&save.max===1&&!Q.has('menu');
  if(Q.has('lv')&&Q.has('dev'))start(+Q.get('lv'));else if(first)start(1);else home();
  if(Q.has('bot')&&Q.has('dev')){g.moved=true;g.auto=makeBot(g)}
  g.frame(1/60);const l=document.getElementById('ld');l.style.opacity=0;setTimeout(()=>l.remove(),450);sdk.loaded();
  let p=performance.now();const loop=n=>{requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.1,(n-p)/1000));p=n;if(hush||window.G&&window.G.freeze)return;tick(dt)};requestAnimationFrame(loop);
}
let acc=0,fr=0;
function tick(dt){
  if(mode==='pause')return;g.frame(dt);
  if(mode==='play'||mode==='end'){ui.frame(g,dt,V);if(mode==='play')tutor(dt);const z=document.getElementById('zf');if(g.zoom<=0&&z.classList.contains('on'))z.classList.remove('on');snd.level(Math.min(1,g.herd.active/90)*(mode==='play'?1:.4),g.herd.pile.on?g.herd.pile.Ht/10:0,g.bat<12&&g.moved&&mode==='play')}
  // keep it smooth on slow machines: fewer pixels first, then no shadows
  acc+=dt;fr++;if(acc>2.5){const f=fr/acc;acc=fr=0;if(!document.hidden&&!Q.has('dev')){if(f<43&&(g.q||1)>.55){g.q=(g.q||1)*.82;g.resize()}else if(f<30&&g.r.shadowMap.enabled){g.r.shadowMap.enabled=false;g.scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}}}
}
const meta=()=>({up:save.up,breeds:save.breeds,lead:save.lead});
function start(n,d){cur=n;daily=!!d;let plan=n;if(d){plan=levelPlan(8+day()%9);plan.seed=day();plan.theme=day()%5;plan.n=12}g.auto=null;g.done=false;g.won=false;paid=0;g.load(plan,meta());ui.labels(g.C.labels);mode='play';ui.show('hud');ui.lvE.textContent=d?t('daily'):t('level')+' '+n;snd.world(g.plan.theme);sdk.play(true);tut={};
  if(!save.tut.a){ui.hand.innerHTML=coarse?I2.hand:I2.mouse;ui.hand.classList.add('on')}ui.hint(n===1||!save.tut.a?t(coarse?'h1t':'h1'):null)}
import {I as I2} from './ui.js';
let tut={};
function tutor(dt){
  const H=g.herd;tut.t=(tut.t||0)+dt;
  if(g.moved&&!tut.m){tut.m=1;ui.hand.classList.remove('on');save.tut.a=1;if(cur===1&&!daily)ui.hint(t('h2'),5000);else ui.hint(null)}
  if(!g.moved)return;
  const near=Math.abs(H.cz-g.F.z)<13;
  if(near&&g.F.st===0){if(H.active>=g.F.need){if((cur<4||tut.t>90)&&!H.pile.on)ui.hint(t('h3'));else if(cur<4&&H.pile.on)ui.hint(t('h4'))}else if(tut.n1===undefined||tut.t-tut.n1>9){tut.n1=tut.t;ui.hint(t('h5'),4000)}}
  else if(tut.near){ui.hint(null)}tut.near=near&&g.F.st===0;
  if(!near){for(const q of g.C.gates)if(!q.told&&Math.abs(H.cz-q.z)<10&&H.cz>q.z){q.told=1;if(cur<=4)ui.hint(t('hw'),4500)}
    for(const q of g.C.towers)if(!q.told&&Math.abs(H.cz-q.z)<12){q.told=1;if(cur<=5)ui.hint(t('ht'),4500)}
    for(const q of g.C.dogs)if(!save.tut.d&&Math.abs(H.cz-q.z)<16){save.tut.d=1;ui.hint(t('hd'),4000)}
    if(g.zoomC>=1&&!save.tut.z){save.tut.z=1;ui.hint(t(coarse?'hzt':'hz'),4500)}}
}
function home(){mode='menu';sdk.play(false);cur=save.lv;daily=false;g.auto=null;g.done=false;g.won=false;g.load(levelPlan(Math.max(2,save.lv)),{...meta(),up:{...save.up,cats:8}},true);ui.showMenu(save,day());snd.world(g.plan.theme);snd.level(.25,0,false)}
function pause(quiet){mode='pause';sdk.play(false);if(!quiet)ui.pause(save);snd.level(.1,0,false)}
function onEnd(e){
  mode='end';sdk.play(false);last=e;const rec=e.height>save.best+.05&&e.height>3;if(e.height>save.best)save.best=Math.round(e.height*10)/10;save.coins+=e.coins+e.bonus;
  if(e.win){if(daily){save.daily={d:day()}}else{save.stars[cur]=Math.max(save.stars[cur]||0,e.stars);save.max=Math.max(save.max,cur+1);save.lv=cur+1}if(e.stars===3)sdk.happy()}store();
  setTimeout(async()=>{const ok=await sdk.ads();if(mode!=='end')return;ui.hint(null);ui.show('over');ui.end(e,save,{rec,ad:ok&&!paid,daily});snd.play(e.win?'tada':'lose',1)},e.win?900:700)}
const quiet=v=>{hush=v;snd.sleep(v)};
async function act(a,v){
  switch(a){
    case'click':snd.unlock();snd.play('click',1);break;
    case'play':start(save.lv);break;case'daily':start(12,true);break;case'lv':save.lv=+v;ui.close();start(+v);break;
    case'pause':if(mode==='play')pause();break;
    case'resume':ui.close();mode='play';sdk.play(true);if(g.moved&&!coarse)g.locked=null;break;
    case'zoom':if(mode==='play')g.zoomies();break;
    case'retry':ui.close();start(daily?12:cur,daily);break;
    case'home':ui.close();home();break;
    case'next':ui.close();if(daily){home();break}if(cur>=3)await sdk.ad('midgame',quiet);start(cur+1);break;
    case'dbl':if(await sdk.ad('rewarded',quiet)){paid=1;save.coins+=last.coins+last.bonus;last.coins*=2;last.bonus*=2;store();snd.play('gold',1)}else paid=1;ui.end(last,save,{ad:false,daily});break;
    case'more':if(await sdk.ad('rewarded',quiet)){paid=1;save.coins-=last.coins;ui.close();g.done=false;g.state='play';g.bat=30;mode='play';ui.show('hud');sdk.play(true)}else{paid=1;ui.end(last,save,{ad:false,daily})}break;
    case'shop':ui.shop(save,cost,mode==='menu'?'closeMenu':'back');break;case'back':ui.end(last,save,{ad:false,daily});break;
    case'buy':{const c=cost(v,save.up[v]);if(save.coins>=c&&save.up[v]<8){save.coins-=c;save.up[v]++;store();snd.play('power',1);ui.shop(save,cost,mode==='menu'?'closeMenu':'back')}break}
    case'album':ui.album(save,imgs());break;case'lead':save.lead=+v;store();snd.play('meow',1);ui.album(save,imgs());g.herd.setBreed(0,+v);break;
    case'map':ui.map(save);break;case'closeMenu':ui.close();ui.showMenu(save,day());break;
    case'mus':save.mus=save.mus?0:1;store();snd.apply();redraw();break;case'sfx':save.sfx=save.sfx?0:1;store();snd.apply();redraw();break;
  }
}
const redraw=()=>{if(mode==='menu')ui.showMenu(save,day());else ui.pause(save)};
function input(){
  const c=document.getElementById('c');const nd=(e,o=0)=>g.touch(e.clientX/innerWidth*2-1,-((e.clientY-o)/innerHeight*2-1));const off=()=>Math.min(90,innerHeight*.1);let id=null;
  const on=()=>mode==='play';
  addEventListener('pointermove',e=>{if(!on())return;if(e.pointerType==='mouse')nd(e);else if(e.pointerId===id)nd(e,off())});
  c.addEventListener('pointerdown',e=>{snd.unlock();if(!on())return;if(e.pointerType==='mouse'){nd(e);return}if(id===null||true){id=e.pointerId;nd(e,off())}});
  const up=e=>{snd.unlock();if(e.pointerId===id){id=null;if(on())g.release()}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
  addEventListener('touchend',()=>snd.unlock());addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());
  addEventListener('wheel',e=>{if(!e.target.closest||!e.target.closest('.grid'))e.preventDefault()},{passive:false});
  addEventListener('keydown',e=>{snd.unlock();if(e.code==='Space'){e.preventDefault();if(mode==='menu'&&!ui.over.classList.contains('on'))act('play');else act('zoom')}else if(e.code==='KeyP'||e.code==='Escape'){if(mode==='play')act('pause');else if(mode==='pause')act('resume')}else if(e.code==='KeyM'){const v=save.mus||save.sfx?0:1;save.mus=save.sfx=v;store();snd.apply()}else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()});
}
// small portraits of every breed, drawn once with the same model as the game
function imgs(){
  if(img)return img;const W=260,H=210,s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,W/H,.1,20);cam.position.set(.8,1.05,2.3);cam.lookAt(0,.5,.05);s.add(new THREE.HemisphereLight(0xffffff,0xd8a884,1.7));const d=new THREE.DirectionalLight(0xfff0d8,2.4);d.position.set(2,4,3);s.add(d);
  const geo=catGeometry(false),U={time:{value:.4},rim:{value:new THREE.Color(.5,.45,.4)}},m=new THREE.InstancedMesh(geo,catMaterial(U),1),M=new THREE.Matrix4();const A=(k,v)=>geo.setAttribute(k,new THREE.InstancedBufferAttribute(new Float32Array(v),v.length));m.frustumCulled=false;s.add(m);M.makeRotationY(.15);m.setMatrixAt(0,M);
  const rt=new THREE.WebGLRenderTarget(W,H,{samples:4,colorSpace:THREE.SRGBColorSpace}),px=new Uint8Array(W*H*4),cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),C=new THREE.Color();img=[];const r=g.r,tm=r.toneMapping,sh=r.shadowMap.enabled;
  for(const [i,b]of BREEDS.entries()){A('aAnim',[1,0,0,.31]);A('aCol',C.set(b[1]).toArray());A('aCol2',C.set(b[2]).toArray());A('aEye',C.set(b[4]).toArray());A('aMisc',[b[3],0,1]);r.setRenderTarget(rt);r.setClearColor(0,0);r.clear();r.render(s,cam);r.readRenderTargetPixels(rt,0,0,W,H,px);const im=x.createImageData(W,H);for(let y=0;y<H;y++)im.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);x.putImageData(im,0,0);img.push(cv.toDataURL())}
  r.setRenderTarget(null);rt.dispose();geo.dispose();return img;
}
boot();
