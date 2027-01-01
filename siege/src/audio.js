// Sound: recorded takes only (sfx/, see LICENSES.txt), distance and side placement. MIX: a need without a take of its own is built from others, [name, volume, rate, delay].
import {adiff} from './sim.js';
const SET={swoosh:4,heavy:3,hit:5,hitbig:4,axhit:3,block:4,parry:3,clang:3,fall:4,step:6,vatk:2,pick:3,dodge:2,d_roar:2,d_flap:3,d_boom:2};
const ONE=['break0','break2','hurt0','charge1','round0','round1','swap0','xhurt0','xhurt2','xhurt3','shatter0','d_l_fire','d_crack','d_rumble','music0'];
const MIX={
  launch:[['axhit2',1,.5],['hitbig0',.8,.55,.03],['fall1',.9,.6,.06],['heavy1',1.1,.55,.10]],
  gust:[['heavy',1,.42]],
  boom:[['fall1',1,.55],['hitbig0',.4,.6]],
  stomp:[['fall3',1,.7]],
  bow:[['axhit0',.35,1.9],['swoosh2',.7,1.5,.02]],
  horn:[['round0',1,1]],hornDn:[['round1',1,.72]],
  win:[['round0',1,1.12]],
  roar:[['vatk1',1.1,.5]],
  coin:[['pick1',.6,1.35]],tick:[['pick1',.3,1.7]],
  wood:[['axhit',.9,.55],['fall',.55,.8]],stone:[['hitbig',.55,.55],['break0',.3,.7]],
  smash:[['d_boom',.9,.8],['break2',.7,.6],['d_rumble',.6,1]],crack2:[['d_crack',.9,.8],['fall1',.8,.7]],
  coins:[['pick1',.35,1.5]],built:[['swap0',.5,.8],['axhit1',.4,.8,.12],['axhit0',.4,.9,.3],['pick0',.5,.9,.42]],
  dusk:[['round0',.9,.8],['round1',.5,.7,.5]],
  heart:[['step4',.8,.62],['step4',.55,.58,.2]]};
export class Audio2{
  constructor(){this.b={};this.on=false;this.vs=.8;this.vm=.6;this.last={};this.n=0;this.ut=-1e9}
  // The takes are fetched and decoded while the game loads, before any click: a browser only refuses to play without one. The first click used to start the download, and it is also the click that fires the catapult, so the flight was silent.
  warm(){if(this.wm)return this.wm;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let d=null;try{d=O&&new O(1,1,44100)}catch{}
    const get=async n=>{if(this.b[n])return;try{const a=await(await fetch('sfx/'+n+'.m4a'+(window.__ver||''))).arrayBuffer(),k=this.c||d;if(k)this.b[n]=await new Promise((o,x)=>{const r=k.decodeAudioData(a,o,x);r?.then?.(o,x)});if(n==='music0')this.music();if(n==='d_l_fire')this.fires()}catch{}};
    const F=['heavy0','heavy1','heavy2','axhit2','hitbig0','hitbig1','round0','vatk0','vatk1','fall1','break0','swoosh0','swoosh2'],L=[];for(const k in SET)for(let i=0;i<SET[k];i++)L.push(k+i);const rest=[...L,...ONE].filter(n=>!F.includes(n));
    const all=async A=>{let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<A.length)await get(A[i++])}))};this.wm=all(F);this.wm.then(()=>all(['music0',...rest.filter(n=>n!=='music0')]));return this.wm}
  unlock(){this.ut=performance.now();if(this.c){if(this.c.state!=='running')this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.master=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.attack.value=.004;k.release.value=.18;this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(k);this.mus.connect(k);k.connect(this.master);this.master.connect(c.destination);this.vol(1);this.warm();c.resume();this.music();this.fires()}
  vol(now){if(!this.c)return;const t=this.c.currentTime,S=(g,v,k)=>now?g.gain.value=v:g.gain.setTargetAtTime(v,t,k);S(this.sfx,this.vs*.9,.05);S(this.mus,this.vm*.36,.1);S(this.master,this.mute?0:1,.05)}
  loop(n,v=0){if(!this.b[n])return null;const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;g.gain.value=v;s.connect(g);return{s,g,to:(x,k=.2)=>g.gain.setTargetAtTime(x,this.c.currentTime,k)}}
  music(){if(this.ms||!this.c||!this.b.music0)return;const m=this.ms=this.loop('music0',0);if(m){m.s.loopEnd=56;m.g.connect(this.mus);m.s.start();m.to(.8,.3)}}
  // one bed of fire for everything that burns nearby, one for the breath of a dragon
  fires(){if(this.fa||!this.c||!this.b.d_l_fire)return;this.fa=this.loop('d_l_fire',0);this.fb=this.loop('d_l_fire',0);for(const f of[this.fa,this.fb]){f.g.connect(this.sfx);f.s.start(0,Math.random()*2)}this.fb.s.playbackRate.value=.72}
  play(n,v=1,pan=0,rate=1,far=0){const c=this.c;if(!c||this.mute||(c.state!=='running'&&performance.now()-this.ut>900))return;if(MIX[n]){for(const[m,q,r,w]of MIX[n])w?setTimeout(()=>this.play(m,v*q,pan,rate*r,far),w*1000/rate):this.play(m,v*q,pan,rate*r,far);return}let k=n;if(SET[n]){let i;do i=Math.random()*SET[n]|0;while(SET[n]>1&&i===this.last[n]);this.last[n]=i;k=n+i}const b=this.b[k];if(!b||this.n>26&&v<.5||this.n>40)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate*(.95+Math.random()*.1);g.gain.value=v;let o=g;if(far>.15){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=9000*(1-far)+500;g.connect(f);o=f}if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));o.connect(p);o=p}s.connect(g);o.connect(this.sfx);this.n++;s.onended=()=>{this.n--;s.disconnect();g.disconnect();o.disconnect()};s.start()}
  at(n,e,d,v,R=45,rate=1){if(d>R)return;const k=1-d/R,p=this.sim?.p;const a=p?-adiff(Math.atan2(e.x-p.x,e.z-p.z),p.yaw):0;this.play(n,v*k*k,Math.sin(a)*Math.min(1,d/4)*.8,rate,Math.min(.9,d/R))}
  // the string being drawn: one take held for as long as the arm pulls, rising with it, cut short when the arrow goes
  pull(d){const c=this.c;if(d>0&&!this.dw){const b=this.b.charge1;if(!b||c.state!=='running'||this.mute)return;const s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=b;s.playbackRate.value=.5;f.type='lowpass';f.frequency.value=1500;g.gain.value=0;s.connect(f);f.connect(g);g.connect(this.sfx);s.start(0,0,.95);this.dw={s,g,f};this.play('dodge',.16,.15,.7)}
    const w=this.dw;if(!w)return;const t=c.currentTime;if(d<=0){w.g.gain.setTargetAtTime(0,t,.018);try{w.s.stop(t+.12)}catch{}this.dw=null;return}w.s.playbackRate.setTargetAtTime(.5+.28*d,t,.04);w.f.frequency.setTargetAtTime(1400+2200*d,t,.04);w.g.gain.setTargetAtTime(d<1?.45+.75*d:.16,t,d<1?.03:.16)}
  ui(n,v=.5){this.unlock();this.play(n,v)}
  ev(e,d,s){this.sim=s;if(!this.c)return;const R=Math.random;switch(e.t){
    case'whoosh':this.play(e.h?'heavy':'swoosh',e.ti?.9:.5,0,e.ti?.6:e.h?.95:1.05);if(e.h&&R()<.55)this.play('vatk',.5);break;
    case'hit':e.pl?this.play(e.arrow?'axhit':e.k===3?'axhit':'hit',.9,0,e.head?1.2:1):this.at(R()<.5?'hit':'axhit',e,d,.42,34);break;
    case'phit':if(e.heavy||e.dead)this.play('hitbig',e.heavy?.85:.55);break;
    case'kill':if(e.pl){if(R()<.55)this.play('xhurt'+[0,2,3][R()*3|0],.55);if(e.head)this.play('shatter0',.5,0,1.3)}else if(R()<.4)this.at('xhurt'+[0,2,3][R()*3|0],e,d,.35,30);break;
    case'coin':if(d<40)this.play('coins',.35);break;
    case'streak':if(e.n>=2)this.play('pick',.22+.03*Math.min(6,e.n),0,.9+Math.min(8,e.n)*.07);break;
    case'swing':this.at('swoosh',e,d,.35,14,.9);break;case'windup':this.at('dodge',e,d,.35,12,.8);break;
    case'block':e.pl?this.play('block',.8):this.at('clang',e,d,.35,36);break;case'clank':this.play('clang',.6);break;
    case'parry':this.play('parry',1);this.play('hitbig',.35,0,1.5);break;case'gbreak':this.play('break2',.9);break;case'guard':this.play('swap0',.14,0,1.4);break;
    case'ouch':this.play('hit',.75,0,.8);if(R()<.6)this.play('hurt0',.55);break;case'pdead':this.play('hurt0',.8,0,.85);this.play('fall',.9);this.play('hornDn',.3);break;
    case'thud':this.at('fall',e,d,.7,36);break;case'land':this.at('boom',e,d,.6,60,1.2);break;case'pland':this.play('boom',1.1);this.play('break0',.45);break;
    case'plaunch':this.play('launch',.75);this.play('horn',.42);this.play('vatk',.6,0,1.05);this.gt=.25;break;case'fling':this.at('launch',e,d,.7,110);break;case'dive':this.play('heavy',.8,0,.7);break;
    case'slam':this.at('boom',e,d,.9,60);break;case'pslam':this.play('boom',.95,0,1.1);this.play('break0',.4);break;case'stomp':e.boss?this.at('stomp',e,d,1.2,80,.8):this.play('stomp',.9);break;case'kick':this.play('fall',.8,0,1.2);this.play('hitbig',.5);break;
    case'pfoot':this.play('step',e.land?.5:.17,0,e.wet?.7:1);break;case'jump':this.play('dodge',.3);break;case'swap':this.play('swap0',.4);break;case'loose':this.play('bow',.8,0,1.1-.2*e.d);break;case'bow':this.at('bow',e,d,.4,50);break;case'command':this.play('horn',.3,0,1.25);for(let i=0;i<7;i++)setTimeout(()=>this.play('bow',.5,(Math.random()-.5)*1.2,.75+Math.random()*.3,.6),280+i*60+(i>3?380:0));setTimeout(()=>this.play('swoosh2',.35,0,.6,.4),700);break;case'volley':for(let i=0;i<4;i++)setTimeout(()=>this.play('bow',.34,(Math.random()-.5)*.9,.72+Math.random()*.2,.6),i*70);setTimeout(()=>this.play('swoosh2',.3,0,.7,.4),1150);break;case'headshot':this.play('pick',.5,0,1.5);break;case'stick':if(e.pl)this.at('step',e,d,.35,40);break;
    case'charge':this.play('charge1',.35);break;case'titan':this.play('roar',1,0,.9);this.play('boom',1,0,.7);this.play('horn',.45,0,.85);break;case'titanend':this.play('dodge',.5,0,.6);break;case'horn':this.play('horn',.7);break;case'ready':this.play('charge1',.45);break;
    case'boss':e.k==='king'?this.play('d_roar',1.1,0,.62):this.play('roar',1.1,0,.6);this.play('hornDn',.6);break;case'champ':this.play('hornDn',.4,0,1.2);break;case'champdie':this.at('boom',e,d,1,90,.9);if(e.pl)this.play('win',.3,0,1.3);break;case'bossdie':this.play('roar',.9,0,.75);this.at('boom',e,d,1.3,120,.6);break;
    case'struct':if(e.pl){this.play('stone',.95,0,.9+R()*.2);break}if(e.d<20&&R()<.6)break;this.at(e.k==='gate'||e.k==='farm'?'wood':'stone',e,d,e.d>30?1:.45,80,e.d>30?.8:1);if(e.k==='fire'&&!e.foe&&!(this.fw>0)){this.fw=5;this.play('hornDn',.4,0,1.2)}break;
    case'crack':this.at(e.st>2?'smash':'crack2',e,d,1.4,150);if(e.st>2)this.at('d_rumble',e,d,1,150);break;case'ram':this.at('wood',e,d,1.4,95,.6);break;case'wallbreak':this.at('smash',e,d+0,1.3,150);this.play('d_rumble',.35);break;case'enter2':this.play('win',.35,0,1.25);break;case'push':this.play('horn',.75);break;case'wave':if(e.i)this.play('hornDn',.55);break;case'lord':this.at('roar',e,d,1,150,.8);break;case'enter1':this.play('hornDn',.4);break;case'farmburn':this.at('crack2',e,d,1.1,130,.8);break;
    case'blast':this.at('d_boom',e,d,1.3,130);break;case'crash':this.at('smash',e,d,1,110,1.1);break;case'wreck':this.at('crack2',e,d,1.2,100);this.at('boom',e,d,.7,80);break;case'hurl':this.at('launch',e,d,.6,110);break;
    case'ladder':this.at('swoosh',e,d,.5,50,.6);break;case'ladup':this.at('wood',e,d,.7,60,1.1);break;case'topple':this.play('fall',.8,0,.8);this.play('hitbig',.4,0,.8);break;case'dock':this.at('wood',e,d,1,80,.6);break;case'over_':this.at('step',e,d,.5,30,.8);break;
    case'oil':this.at('d_boom',e,d,.6,60,1.4);break;case'bolt':this.at('bow',e,d,.8,60,.6);break;case'rope':this.play('step',.25,0,.7);break;
    case'horn2':if(!(this.al>0)){this.al=10;this.play('hornDn',.34,0,1.1)}break;case'dragon':this.play('d_roar',.5,0,1.05);break;
    case'roar':this.at('d_roar',e,d,e.atk?1.1:.9,120,e.hurt?1.25:1);break;case'growl':this.at('d_roar',e,d,.5,40,1.5);break;case'bite':this.at('hitbig',e,d,.8,40,.7);break;case'breath':this.at('d_boom',e,d,.45,80,1.5);break;case'dhit':e.pl?this.play('axhit',.8,0,e.head?1.2:.9):this.at('axhit',e,d,.3,60);if(e.pl&&e.head)this.play('pick',.4,0,1.4);break;
    case'dkill':this.play('d_roar',.9,0,.8);if(e.pl)this.play('win',.3,0,1.3);break;case'dcrash':this.at('smash',e,d,1.4,150,.7);break;case'dland':this.at('boom',e,d,1.1,80,.7);break;
    case'pour':this.play('coin',.5);this.play('swap0',.2);break;case'nogold':this.play('block',.25,0,.7);break;case'built':case'mend':this.play('built',.9);break;case'order':if(e.id!=='gate')this.play('coin',.6);break;case'blow':this.play('horn',.5);break;case'nightfall':this.play('dusk',.8);break;
    case'dawn':this.play('win',.8);break;case'morning':if(e.g)this.play('coin',.7);break;case'rout':this.play('horn',.4,0,1.1);break;case'risen':this.play('roar',.8,0,1);this.play('boom',.9);break;case'prise':this.play('swap0',.4);break;case'pcata':this.play('axhit',.35,0,.6);break;
    case'over':this.play(e.win?'win':'hornDn',.9);break}}
  frame(s,b,dt){this.sim=s;if(!this.c)return;const p=s.p;this.pull(p.st==='ground'&&p.bow?p.draw:0);if(this.al>0)this.al-=dt;if(this.fw>0)this.fw-=dt;
    if(!this.fa)this.fires();else{let q=.16*Math.max(0,1-Math.hypot(p.x,p.y-9,p.z+1)/26)*(s.fire.hp>0?1:0);for(const f of s.burns){const d=Math.hypot(f.x-p.x,f.z-p.z);if(d<22)q=Math.max(q,.34*(1-d/22))}s.farms.forEach(()=>{});let r=0;for(const d of s.drag){const l=Math.hypot(d.x-p.x,d.y-p.y,d.z-p.z);if(d.breath>0)r=Math.max(r,.95*Math.max(0,1-l/75));if(d.hp>0&&l<60&&d.st!=='perch'){d.fp=(d.fp||0)-dt*(.7+d.eff);if(d.fp<0){d.fp=.72;this.at('d_flap',d,l,.7,60,d.kind==='king'?.7:1)}}}this.fa.to(q,.15);this.fb.to(r,.08)}
    // the air rushing past in flight: slow heavy swings laid over one another, louder with speed
    if(p.st==='fly'||p.st==='launch'){this.gt=(this.gt||0)-dt;if(this.gt<=0){const v=Math.min(1,Math.hypot(p.vx,p.vy,p.vz)/42);this.gt=.30;this.play('gust',.10+.24*v,Math.random()*.8-.4,.85+.35*v)}}
    if(!this.ms){this.music();return}this.ms.to(s.over?.35:.8,.6);if(p.st==='ground'&&p.hp/p.mhp<.35){this.ht=(this.ht||0)-dt;if(this.ht<=0){this.ht=.85;this.play('heart',.9)}}}
  calm(){if(this.c)this.pull(0);this.fa?.to(0);this.fb?.to(0);this.ms?.to(.7)}
}
