import{portal}from'./portal.js';import{sv,load,save,medals}from'./save.js';import{t,lang}from'./i18n.js';import{initGL,view,resize,sky,spr,flush}from'./gl.js';
import{makeAtlas,upload,howPics,skin,words,icon,A,SHIPS,shipIcon,atlasCanvas}from'./atlas.js';import{WORLDS,LEVELS,NAMES,deep as deepLevel}from'./levels.js';import*as game from'./game.js';import{initInput,inp,setOnKey}from'./input.js';import*as ui from'./ui.js';import*as au from'./audio.js';import{rng}from'./planet.js';
const $=q=>document.querySelector(q),cv=$('#c'),hud=$('#hud');const DEV=/[?&]dev\b/.test(location.search);
const SLOW=.0215;let mode='load',cur=0,run=null,acc=0,last=0,time=0,menuW=0,dprMax=1,dpr=1,slowN=0,fr=0,frT=0,hintOff=0,adAt=0;
// never more than about 2.6 million pixels; slower machines get fewer still
let qf=1;const setRes=()=>{dpr=Math.max(.6,Math.min(dprMax,Math.sqrt(2.6e6/(innerWidth*innerHeight)))*qf);resize(cv,dpr)};
const H=ui.H;const E={en:$('#en'),bar:$('#en .bar i'),gems:$('#gems b'),gw:$('#gems'),clock:$('#clock'),pieces:$('#pieces'),pows:$('#pows'),hint:$('#hint'),goal:$('#goal'),sh:$('#sh'),name:$('#name'),boost:$('#boost'),stick:$('#stick'),flash:$('#flash')};
const isTouch=()=>inp.touch||(portal.device?portal.device!=='desktop':matchMedia('(pointer:coarse)').matches&&!matchMedia('(any-pointer:fine)').matches);
const wordList=()=>words([['great',t('great'),'#ffd23e'],['mega',t('mega'),'#ff7a4d'],['dive',t('dive'),'#7de3ff'],['worm',t('worm'),'#9dff8a'],['p_mega',t('p_mega'),'#ff8a7a'],['p_rockets',t('p_rockets'),'#c9a8ff'],['p_magnet',t('p_magnet'),'#ffc95a'],['p_turbo',t('p_turbo'),'#7fd8ff'],['p_saws',t('p_saws'),'#86f0bb']]);
const fade=f=>{$('#fade').classList.add('on');setTimeout(()=>{f();requestAnimationFrame(()=>requestAnimationFrame(()=>$('#fade').classList.remove('on')))},230)};
function fitAll(){ui.applyScale();setRes();if(ui.screen==='map')ui.map();else ui.fit()}
// ---- starting a flight ----
// until the first star is free the tank lasts almost twice as long: holding boost all the way is how people start
function begin(i,o={}){cur=i;const[w,k]=ui.idx(i);go(LEVELS[w][k],w,4000+i*31+(o.seed||0),{tip:i===0&&!sv.lv[0]?.pop?'aim':null,easy:!sv.lv[0]?.pop?.55:1,full:i<3&&!sv.lv[i]?.pop,name:NAMES[w][k],num:i+1})}
function go(L,w,seed,o){menuW=w;run={gems:0,...(o.run||{})};const st=game.statsFrom(sv.up);game.start(L,w,seed,st,{tip:o.tip,easy:o.easy,big:isTouch()?1280:innerWidth*dprMax>1100?2048:1536,en:o.en,god:DEV&&/god/.test(location.search)});if(!DEV||!/shot/.test(location.search))mode='play';ui.clear();hud.hidden=false;sv.runs++;E.pieces.innerHTML='<img>'.repeat(3);[...E.pieces.children].forEach(e=>e.src=icon('shard_off',64));E.name.innerHTML=`<small>${o.sub||t('planet',o.num)}</small>${o.name}${o.full?'':`<em>${t('goalT')}</em>`}`;E.name.classList.remove('on');void E.name.offsetWidth;if(!o.tip)E.name.classList.add('on');E.gems.textContent=Math.floor(run.gems);E.pows.innerHTML='';E.pows._k='';inp.stick=null;inp.boostTouch=null;acc=0;hint(null);E.sh.classList.remove('on');goal(o.full);au.music(w>2?'m2':L.boss?'m2':'m1');portal.start()}
// what a planet is about and how it is done: a small card on the first planets, one line under the name later. It goes once the shell has been hit hard
const how=()=>isTouch()?'T':inp.mode==='keys'?'K':'';let goalK=null;
function goal(full){game.G.mark=full?9:2.6;goalK=null;game.G.card=full?(cur?10:16):0;E.goal.classList.toggle('on',!!full);if(full){E.en.classList.remove('look');void E.en.offsetWidth;E.en.classList.add('look')}}
function goalUp(g,dt){if(g.card>0){g.card-=dt;const k=how();if(k!==goalK){goalK=k;E.goal.innerHTML=`<b>${t('goal')}</b><p>${t('goalT')}</p><div><img src="${icon('how1',220)}" alt=""><span>${t('g1')}</span></div><div><img src="${icon('how2',220)}" alt=""><span>${t('g2'+k)}</span></div>`}if(g.card<=0||g.strong&&g.time>7||g.phase!=='play'){g.card=0;E.goal.classList.remove('on')}}
  // how much of the shell is left, right under it, for a moment after each hit
  if(g.barT>0){g.barT-=dt;const c=g.core,z=view.z/dpr,x=(c.x-view.cx)*z+innerWidth/2,y=(c.y-view.cy)*z+innerHeight/2+(c.r+44)*z;E.sh.style.transform=`translate(${x}px,${y}px) translateX(-50%)`;E.sh.firstElementChild.style.width=Math.max(0,c.hp/c.max*100)+'%';if(g.barT<=0||c.free)E.sh.classList.remove('on')}}
let hintK=null;function hint(k,sec=0){if(k===hintK)return;hintK=k;if(k){E.hint.textContent=t(k);E.hint.classList.add('on');hintOff=sec?time+sec:0}else E.hint.classList.remove('on')}
// ---- menu buttons ----
H.play=i=>fade(()=>begin(i));H.again=()=>fade(()=>run?.deep!=null?startDeep():begin(cur));
H.next=async()=>{const n=Math.min(24,cur+1);if(portal.ads&&performance.now()-adAt>180000){adAt=performance.now();await portal.ad('midgame',()=>au.silence(true),()=>au.silence(false))}fade(()=>{if(cur%5===4){ui.map(n/5|0);mode='map';hud.hidden=true;au.music('m0');ui.toast(t('skyDone',t('w'+(cur/5|0))))}else begin(n)})};
H.map=()=>{portal.stop();fade(()=>{mode='map';hud.hidden=true;ui.map(cur!=null&&run?.deep==null?Math.min(4,(sv.lv[cur]?.pop?ui.nextLevel():cur)/5|0):ui.curPage());au.music('m0')})};
H.world=w=>menuW=w;H.resume=()=>{ui.clear();mode='play';acc=0;portal.start();au.silence(false)};H.deep=()=>fade(startDeep);
H.lang=()=>{document.documentElement.lang=lang();wordList()};H.wiped=()=>{cur=0;run=null;skin(0);H.lang();fade(()=>begin(0))};
H.x2=async b=>{b.disabled=true;const ok=await portal.ad('rewarded',()=>au.silence(true),()=>au.silence(false));if(ok){sv.gems+=lastRes.gems;sv.total+=lastRes.gems;lastRes.gems*=2;save();snd2('power')}lastRes.x2=false;ui.refreshRes()};const snd2=n=>au.snd(n);
function startDeep(o={}){const n=o.n||0,seed=o.seed||(Math.random()*1e9|0),d=deepLevel(n+1,rng(seed));go(d,d.w,seed,{name:`#${n+1}`,sub:t('deep'),en:o.en,run:{deep:n,gems:o.gems||0}})}
let lastRes=null;
function finish(win){const g=game.G,n=Math.round(g.gems),before=medals();if(run.deep!=null){run.gems+=n;if(win){run.deep++;const en=Math.min(g.st.tank,g.s.en+g.st.tank*.55),q={n:run.deep,gems:run.gems,en};fade(()=>startDeep(q));return}}
  const total=run.deep!=null?Math.round(run.gems):n;sv.gems+=total;sv.total+=total;let best=false;if(run.deep!=null){if(run.deep>sv.deep){sv.deep=run.deep;best=true}}
  else if(win){const l=sv.lv[cur]=sv.lv[cur]||{};const L=g.L;l.pop=1;l.sh=Math.max(l.sh||0,g.shards);if(g.time<=L.T)l.fast=1;l.best=l.best?Math.min(l.best,g.time):g.time;}
  save();const m=medals(),nw=SHIPS.findIndex(s=>s.need>before&&s.need<=m);if(nw>0){au.snd('unlock');ui.toast(`<img src="${shipIcon(nw,120)}" alt="">${t('newShip',SHIPS[nw].n)}`)}
  mode='res';hud.hidden=true;portal.stop();if(win)portal.happy();
  if(win&&cur===24&&run.deep==null&&!sv.done){sv.done=1;save();ui.ending();au.music('m0');return}
  lastRes={win,i:run.deep!=null?null:cur,deep:run.deep,best,gems:total,time:g.time,crack:g.crack,x2:portal.rewarded&&total>10};ui.results(lastRes)}
function pause(){if(mode!=='play')return;mode='pause';portal.stop();au.flow(0,0,1,true);ui.settings(true)}
// ---- one frame ----
const STEP=1/60;let hid=false;// a covered window draws once a second; that says nothing about the machine
function frame(now){requestAnimationFrame(frame);let dt=(now-last)/1000;last=now;hid=dt>.25;if(hid)dt=.05;if(!(dt>0))return;time+=dt;tick(dt)}
function tick(dt){if(mode==='freeze')return;const g=game.G;
  // slower machines get fewer pixels, never a slower game
  if(mode==='play'&&!DEV&&!hid){fr++;frT+=dt;if(fr>=45){const a=frT/fr;fr=frT=0;if(a>SLOW){if(++slowN>=2&&dpr>.62){qf*=.82;setRes();game.quality.parts=Math.max(180,game.quality.parts*.75|0);slowN=0}}else slowN=Math.max(0,slowN-1)}}
  if(mode==='play'||mode==='res'){acc=Math.min(acc+dt,.1);while(acc>=STEP){acc-=STEP;game.step(STEP);if(g.events.length)events(g)}}
  if((mode==='play'||mode==='res'||mode==='pause')&&g){if(!(DEV&&window.SB_NODRAW))game.draw(mode==='pause'?1:acc/STEP,dt,time);if(mode==='play')hudUp(g,dt)}else menuSky(dt);if(mode!=='play'){E.boost.hidden=true;E.stick.hidden=true}
  const F=g&&mode!=='map'?Math.max(0,g.flash):0;if(g)g.flash-=dt*2.2;E.flash.className=g&&g.phase==='play'?'r':'';E.flash.style.opacity=Math.min(.85,F)}
const mst=[...Array(130)].map(()=>[Math.random(),Math.random(),Math.random(),Math.random()*6]);
function menuSky(){view.cx+=.25;view.cy=0;view.z=Math.min(innerWidth,innerHeight)/800;sky(WORLDS[menuW].sky,time);const w=view.w/view.z,h=view.h/view.z;for(const s of mst){const x=((s[0]*w-view.cx*s[2]*.6)%w+w)%w-w/2+view.cx,y=s[1]*h-h/2;spr(s[2]>.8?A.twinkle:A.soft,x,y,0,s[2]>.8?.5+.25*Math.sin(time*2+s[3]):.1+s[2]*.22,undefined,.85,.92,1,.4+.5*Math.sin(time*1.4+s[3])**2,1)}flush()}
function events(g){for(const[k,o]of g.events){if(k==='win')finish(true);else if(k==='lose')finish(false);else if(k==='shard'){const e=E.pieces.children[g.shards-1];if(e){e.src=icon('shard',64);e.className='n'}}else if(k==='core'){g.hits=(g.hits||0)+1;g.barT=2.6;E.sh.classList.add('on');if(o.sp>430&&g.s.bo)g.strong=1;
    if(g.tip==='core'){g.tip=null;hint('h_fast',5)}
    // a soft touch hardly scratches it: say why, on the planets where people still learn that
    if(o.sp>0&&o.sp<=430&&cur<5&&run.deep==null&&!sv.lv[cur]?.pop&&(g.slowN=(g.slowN||0)+1)<4)hint(g.s.bo?'h_fast':'h_slow'+how(),4)}}g.events.length=0}
let lastG=-1,lastC='';
function hudUp(g,dt){const s=g.s,f=Math.max(0,s.en/g.st.tank);E.bar.style.width=f*100+'%';g.greenF=(g.greenF||0)-dt;for(const[c,v]of[['lo',f<.22],['mid',f>=.22&&f<.5],['chg',g.greenF>0]])E.en.classList.toggle(c,v);E.en.style.width=`min(${15+Math.min(12,(g.st.tank-80)/14*.9)}rem,${innerHeight>innerWidth?80:46}vw)`;const n=Math.floor(run.gems+g.gems);if(n!==lastG){lastG=n;E.gems.textContent=n}
  const c=g.phase==='play'&&run.deep==null?g.time.toFixed(0)+' / '+g.L.T:'';if(c!==lastC){lastC=c;E.clock.textContent=c;E.clock.className=g.time>g.L.T?'late':''}
  let k='';for(const p in g.pow)if(g.pow[p]>0)k+=p;if(k!==E.pows._k){E.pows._k=k;E.pows.innerHTML=Object.keys(g.pow).filter(p=>g.pow[p]>0).map(p=>`<div data-p="${p}"><img src="${icon('cap_'+p,96)}"></div>`).join('')}for(const e of E.pows.children)e.style.setProperty('--p',Math.max(0,g.pow[e.dataset.p]/g.powM[e.dataset.p]*100)+'%');
  const tc=isTouch();E.boost.hidden=!tc||g.phase!=='play';const q=inp.stick;E.stick.hidden=!q;if(q){E.stick.style.left=q.ox+'px';E.stick.style.top=q.oy+'px';E.stick.firstChild.style.transform=`translate(${(q.x-q.ox)*.8}px,${(q.y-q.oy)*.8}px)`}
  goalUp(g,dt);
  if(hintOff&&time>hintOff){hintOff=0;hint(null)}
  // the first flight teaches by doing
  // the first time the tank runs low, say what the green batteries are for and point at the nearest one
  if(f<.5&&!g.lowTip&&cur<4&&run.deep==null&&(sv.seen.bat||0)<2&&g.phase==='play'&&g.ents.some(e=>e.k==='bat'&&!e.dead)){g.lowTip=1;g.tip='bat';g.tb=g.batt;g.tt=g.time;hint('h_bat')}
  if(g.tip==='bat'){if(g.batt>g.tb)sv.seen.bat=(sv.seen.bat||0)+1;if(g.batt>g.tb||g.time-g.tt>9||g.phase!=='play'){g.tip=null;hint(null);if(!g.hits&&!sv.lv[0]?.pop)hint('h_core',5)}}
  else if(g.tip){if(g.tip==='aim'){hint(tc?'h_touch':'h_mouse');if(inp.seen&&g.time>2.4){g.tip='boost';g.tb=0}}else if(g.tip==='boost'){hint(tc?'h_boostT':inp.mode==='keys'?'h_boostK':'h_boost');if(s.bo)g.tb+=dt;if(g.tb>.5||g.time>11){if(g.hits>1){g.tip=null;hint('h_fast',5)}else{g.tip='core';hint('h_core',6)}}}}
  const under=s.f>.4;au.flow(g.phase==='play'&&s.en>0?Math.min(1,g.digA||0):0,Math.min(1,Math.max(0,((s.sp||0)-350)/1100))*(under?.3:1),.75+Math.min(.7,(s.sp||0)/900)+(s.bo?.12:0)-(s.mt>1&&s.mt<4?.12:0),under&&g.phase==='play')}

async function boot(){ui.applyScale();const bar=$('#load .bar i'),p=v=>{bar.style.width=v+'%';return new Promise(r=>setTimeout(r,0))};await p(10);await portal.init();portal.loadStart();load();document.documentElement.lang=lang();portal.onMute=()=>au.levels();
  if(!initGL(cv)){$('#load').innerHTML=`<p style="font-size:1.3rem;padding:2rem;text-align:center">${t('nogl')}</p>`;return}
  await p(30);try{await Promise.race([Promise.all([document.fonts.load('700 40px DynaPuff','Aa9'),document.fonts.load('700 40px DynaPuff','ğşİ')]),new Promise(r=>setTimeout(r,4000))])}catch{}
  makeAtlas();upload();howPics();if(sv.skin)skin(sv.skin);wordList();await p(70);dprMax=Math.min(devicePixelRatio||1,isTouch()?1.5:2);if(isTouch())game.quality.parts=320;
  $('#gi').src=icon('gem1',96);$('#ei').src=icon('bat',128);E.boost.querySelector('img').src=icon('cap_turbo',240);
  initInput(cv,E.boost,()=>mode==='play');au.preload();for(const e of['pointerdown','pointerup','touchend','keydown'])addEventListener(e,()=>au.wake(),{passive:true});
  setOnKey((c)=>{if((c==='Escape'&&!portal.on)||c==='KeyP'){if(mode==='play')pause();else if(mode==='pause')H.resume()}else if((c==='Enter'||c==='Space')&&mode==='res'&&ui.screen==='res'){$('.btn.go')?.click()}else if(c==='KeyR'&&mode==='play')H.again()});
  $('#pz').onclick=()=>{au.snd('click');pause()};addEventListener('resize',fitAll);addEventListener('orientationchange',()=>setTimeout(fitAll,200));
  document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();au.silence(true);save()}else if(mode!=='pause')au.silence(false)});addEventListener('blur',()=>{if(!DEV)pause()});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();save()});cv.addEventListener('webglcontextrestored',()=>location.reload());
  setRes();await p(100);portal.loadStop();
  if(sv.lv[0]?.pop){mode='map';ui.map(ui.nextLevel()/5|0);au.music('m0')}else begin(0);
  if(DEV)window.SB={t,cv:atlasCanvas,at:{icon,shipIcon},game,ui,sv,save,inp,begin,startDeep,tick,view,A,setMode:m=>mode=m,mode:()=>mode,finish,H,set time(v){time=v}};
  last=performance.now();requestAnimationFrame(frame);$('#load').classList.add('off');setTimeout(()=>$('#load').remove(),500)}
boot().catch(e=>{console.error(e);const l=$('#load');if(l)l.innerHTML='<p style="font-size:1.2rem;padding:2rem">'+String(e.message||e)+'</p>'});
