// Sound: ElevenLabs takes only (sfx/), distance and side placement. MIX: a need without a take of its own is built from others, [name, volume, rate, delay].
import {adiff} from './sim.js';
const SET={swoosh:4,heavy:3,hit:5,hitbig:4,axhit:3,block:4,parry:3,clang:3,fall:4,step:6,xcry:4,vatk:2,pick:3,dodge:2};
const ONE=['break0','break2','hurt0','charge1','round0','round1','swap0','xhurt0','xhurt2','xhurt3','shatter0','music0'];
const MIX={
  launch:[['axhit2',1,.5],['hitbig0',.8,.55,.03],['fall1',.9,.6,.06],['heavy1',1.1,.55,.10]],
  boom:[['fall1',1,.55],['hitbig0',.4,.6]],
  // everything a giant does is the ordinary take slowed down and doubled with something low
  gstep:[['fall3',.75,.48],['step4',.5,.42]],
  gsmash:[['fall1',1,.42],['fall0',.7,.36,.03],['hitbig0',.5,.42]],
  gquake:[['fall1',1.1,.32],['fall2',.8,.30,.12],['fall0',.7,.34,.26],['hitbig1',.5,.36]],
  gswing:[['heavy',.9,.62]],gswingb:[['heavy',1.1,.48],['heavy',.5,.40,.05]],
  gflesh:[['hitbig',.9,.60],['fall2',.55,.55]],gsteel:[['clang',.8,.52],['block',.7,.48],['fall2',.35,.6]],
  gparry:[['parry',1,.62],['clang',.6,.45],['hitbig',.35,.8]],
  tree:[['break0',.9,.62],['break2',.55,.5,.16],['step2',.5,.5,.55]],crush:[['break0',.7,.75],['break2',.5,.7,.05]],
  ruin:[['fall1',1,.40],['break2',.8,.42,.05],['shatter0',.5,.45,.12],['fall0',.9,.36,.45],['fall2',.8,.34,.95],['break0',.6,.4,1.25],['fall3',.8,.34,1.6]],
  bow:[['axhit0',.35,1.9],['swoosh2',.7,1.5,.02]],
  horn:[['round0',1,1]],hornDn:[['round1',1,.72]],
  win:[['round0',1,1.12],['xcry1',.7,.6,.15]],
  roar:[['vatk1',1.1,.42],['xcry1',.6,.42,.04],['xcry3',.4,.36,.10]],roarK:[['vatk1',1.2,.32],['xcry0',.8,.32,.05],['fall1',.5,.3]],
  grunt:[['vatk',.8,.52]],pain:[['xhurt0',.8,.50]],death:[['xhurt2',1,.42],['hurt0',.5,.42,.1]],
  coin:[['pick1',.6,1.35]],tick:[['pick1',.3,1.7]],
  heart:[['step4',.8,.62],['step4',.55,.58,.2]]};
export class Audio2{
  constructor(){this.b={};this.on=false;this.vs=.8;this.vm=.6;this.last={};this.n=0;this.ut=-1e9}
  // The takes are fetched and decoded while the game loads, before any click: a browser only refuses to play without one. The first click used to start the download, and it is also the click that fires the catapult, so the flight was silent.
  warm(){if(this.wm)return this.wm;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let d=null;try{d=O&&new O(1,1,44100)}catch{}
    const get=async n=>{if(this.b[n])return;try{const a=await(await fetch('sfx/'+n+'.m4a'+(window.__ver||''))).arrayBuffer(),k=this.c||d;if(k)this.b[n]=await new Promise((o,x)=>{const r=k.decodeAudioData(a,o,x);r?.then?.(o,x)});if(n==='music0')this.music()}catch{}};
    const F=['heavy0','heavy1','heavy2','axhit2','hitbig0','hitbig1','round0','xcry0','xcry1','xcry2','xcry3','vatk0','vatk1','fall1','break0','swoosh0','swoosh2'],L=[];for(const k in SET)for(let i=0;i<SET[k];i++)L.push(k+i);const rest=[...L,...ONE].filter(n=>!F.includes(n));
    const all=async A=>{let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<A.length)await get(A[i++])}))};this.wm=all(F);this.wm.then(()=>all(['music0',...rest.filter(n=>n!=='music0')]));return this.wm}
  unlock(){this.ut=performance.now();if(this.c){if(this.c.state!=='running')this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.master=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.attack.value=.004;k.release.value=.18;this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(k);this.mus.connect(k);k.connect(this.master);this.master.connect(c.destination);this.vol(1);this.warm();c.resume();this.music()}
  vol(now){if(!this.c)return;const t=this.c.currentTime,S=(g,v,k)=>now?g.gain.value=v:g.gain.setTargetAtTime(v,t,k);S(this.sfx,this.vs*.9,.05);S(this.mus,this.vm*.36,.1);S(this.master,this.mute?0:1,.05)}
  loop(n,v=0){if(!this.b[n])return null;const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;g.gain.value=v;s.connect(g);return{s,g,to:(x,k=.2)=>g.gain.setTargetAtTime(x,this.c.currentTime,k)}}
  music(){if(this.ms||!this.c||!this.b.music0)return;const m=this.ms=this.loop('music0',0);if(m){m.s.loopEnd=56;m.g.connect(this.mus);m.s.start();m.to(.8,.3)}}
  play(n,v=1,pan=0,rate=1,far=0){const c=this.c;if(!c||this.mute||(c.state!=='running'&&performance.now()-this.ut>900))return;if(MIX[n]){for(const[m,q,r,w]of MIX[n])w?setTimeout(()=>this.play(m,v*q,pan,rate*r,far),w*1000/rate):this.play(m,v*q,pan,rate*r,far);return}let k=n;if(SET[n]){let i;do i=Math.random()*SET[n]|0;while(SET[n]>1&&i===this.last[n]);this.last[n]=i;k=n+i}const b=this.b[k];if(!b||this.n>26&&v<.5)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate*(.95+Math.random()*.1);g.gain.value=v;let o=g;if(far>.15){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=9000*(1-far)+500;g.connect(f);o=f}if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));o.connect(p);o=p}s.connect(g);o.connect(this.sfx);this.n++;s.onended=()=>{this.n--;s.disconnect();g.disconnect();o.disconnect()};s.start()}
  at(n,e,d,v,R=45,rate=1){if(d>R)return;const k=1-d/R,p=this.sim?.me,y=this.yaw??0;const a=p?-adiff(Math.atan2(e.x-p.x,e.z-p.z),y):0;this.play(n,v*k*k,Math.sin(a)*Math.min(1,d/12)*.8,rate,Math.min(.9,d/R))}
  ui(n,v=.5){this.unlock();this.play(n,v)}
  ev(e,d,s){this.sim=s;if(!this.c)return;const R=Math.random,z=e.s||1;switch(e.t){
    case'gstep':if(e.me)this.play('gstep',e.run?.62:.42,0,e.wet?.85:1);else this.at('gstep',e,d,(e.run?.9:.7)*z,85,.95/z);break;
    case'gwhoosh':e.me?this.play(e.big?'gswingb':'gswing',.8):this.at(e.big?'gswingb':'gswing',e,d,.7,70);if(e.me&&R()<.45)this.play('grunt',.5,0,.95+R()*.1);break;
    case'gwind':if(e.you)this.at('grunt',e,d,.55,60,e.k===3?.75:.9);break;
    case'ghit':if(e.me){this.play('gflesh',e.heavy?1.1:.85);if(e.heavy)this.play('gsmash',.6)}else if(e.you){this.play('gflesh',.9,0,.85);if(R()<.6)this.play('pain',.5,0,1.08)}else this.at('gflesh',e,d,.7,95,.92);if(e.me&&R()<.4)this.at('pain',e,d,.6,70);break;
    case'gblock':e.me||e.you?this.play('gsteel',.85):this.at('gsteel',e,d,.7,80);break;case'gparry':e.me?this.play('gparry',1):this.at('gparry',e,d,.6,80);break;case'gbreak':this.play('break2',.9,0,.6);this.play('pain',.7);break;case'guard':this.play('swap0',.25,0,.7);break;
    case'gbump':this.at('gsmash',e,d,.6,80,1.2);break;case'gstag':this.at('pain',e,d,.5,70);break;
    case'gfall':e.me?this.play('gquake',1.1):this.at('gquake',e,d,1.2,150);break;case'gkill':this.at('death',e,d,1,120,e.k===3?.75:1);break;
    case'gslam':e.me?this.play('gsmash',1):this.at('gsmash',e,d,.95,110);break;case'gleap':this.at('gsmash',e,d,.5,80,1.25);this.at('gswingb',e,d,.7,90,.9);break;case'gland':e.me?this.play('gquake',1.1,0,1.1):this.at('gquake',e,d,1.1,140,1.05);break;
    case'tackle':this.play('gswingb',.8);this.play('grunt',.7);break;case'charge':this.play('charge1',.35,0,.6);break;case'ready1':this.play('pick',.35,0,.8);break;case'tired':this.play('dodge',.4,0,.6);break;
    case'brk':if(d>150)break;this.at(e.how==='fell'?'tree':e.how==='collapse'?'ruin':'crush',e,d,e.how==='collapse'?1.3:e.how==='fell'?.75:.55,e.how==='collapse'?170:75,e.b.k.startsWith('tent')?.8:1);break;case'brkhit':this.at('gsmash',e,d,.9,100,.95);this.at('break2',e,d,.7,90,.5);break;
    case'grab':this.at(e.k==='tree'?'tree':'crush',e,d,.9,80,.85);this.at('grunt',e,d,.6,60);break;case'gthrow':this.at('gswingb',e,d,.9,90);if(e.me)this.play('grunt',.7);break;case'pboom':this.at('gquake',e,d,1.1,140,1.15);this.at(e.q.k==='tree'?'tree':'shatter0',e,d,.6,90,e.q.k==='tree'?1:.5);break;
    case'groar':e.me?this.play('roar',.9):this.at('roar',e,d,.8,120);break;case'rage':this.play('roar',1.1,0,.9);this.play('gquake',.8);this.play('horn',.4,0,.8);break;case'rageend':this.play('dodge',.5,0,.5);break;case'horn':this.play('roar',.8);this.play('horn',.6,0,.8);break;case'quake':this.play('gquake',1.3,0,.85);this.play('ruin',.6);break;
    case'ready':this.play('charge1',.45);break;case'gspawn':this.at('hornDn',e,120,.5,260,1.2);break;case'boss':this.play('roarK',1.2);this.play('hornDn',.7);break;case'bossdie':this.play('roarK',.9,0,.8);break;case'pdead':this.play('death',1);this.play('hornDn',.35);break;case'pback':this.play('horn',.45,0,.9);break;
    case'swing':this.at('swoosh',e,d,.18,26,1);break;case'hit':this.at(R()<.5?'hit':'axhit',e,d,.22,40,1.05);break;case'block':this.at('clang',e,d,.18,40);break;case'kill':if(R()<.5)this.at('xhurt'+[0,2,3][R()*3|0],e,d,.32,45,1.1);break;case'thud':this.at('fall',e,d,.28,40,1.1);break;case'land':this.at('fall',e,d,.35,60);break;case'fling':this.at('launch',e,d,.5,110);break;case'slam':this.at('boom',e,d,.35,60,1.2);break;case'bow':this.at('bow',e,d,.18,45);break;
    case'over':this.play(e.win?'win':'hornDn',.9);if(e.win)setTimeout(()=>this.play('roar',.8),900);break}}
  frame(s,b,dt){this.sim=s;this.yaw=b.I.yaw;if(!this.c)return;const p=s.me;if(!this.ms){this.music();return}this.ms.to(s.over?.35:.8,.6);if(p.st==='alive'&&p.hp/p.mhp<.3){this.ht=(this.ht||0)-dt;if(this.ht<=0){this.ht=.95;this.play('heart',.9,0,.8)}}}
  calm(){this.ms?.to(.7)}
}
