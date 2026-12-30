// Sound: ElevenLabs takes only (sfx/), distance and side placement. MIX: a need without a take of its own is built from others, [name, volume, rate, delay].
import {adiff} from './sim.js';
const SET={swoosh:4,heavy:3,hit:5,hitbig:4,axhit:3,block:4,parry:3,clang:3,fall:4,step:6,pick:3,dodge:2};
const ONE=['break0','break2','hurt0','charge1','round0','round1','swap0','xhurt0','xhurt2','xhurt3','shatter0','music0'];
const MIX={
  launch:[['axhit2',1,.5],['hitbig0',.8,.55,.03],['fall1',.9,.6,.06],['heavy1',1.1,.55,.10]],
  gust:[['heavy',1,.42]],
  boom:[['fall1',1,.55],['hitbig0',.4,.6]],
  stomp:[['fall3',1,.7]],
  bow:[['axhit0',.35,1.9],['swoosh2',.7,1.5,.02]],
  horn:[['round0',1,1]],hornDn:[['round1',1,.72]],
  win:[['round0',1,1.12]],
  coin:[['pick1',.6,1.35]],tick:[['pick1',.3,1.7]],
  rumble:[['fall1',.8,.34],['fall3',.7,.42,.25],['break0',.5,.4,.1]],crack:[['break0',.8,.6],['shatter0',.4,.5,.05],['fall1',.7,.5,.08]],away:[['break0',1,.42],['fall1',1.1,.38,.05],['hitbig0',.6,.4,.12],['gust',.8,.7,.35]],
  spike:[['swoosh1',.6,1.3],['parry1',.55,1.25,.02],['clang0',.4,1.3,.05]],plate:[['clang1',.5,.7]],blade:[['heavy0',.8,.8]],hatchy:[['block1',.8,.6],['fall0',.6,.8,.12]],spring:[['axhit1',.7,.7],['heavy2',.9,.8,.04]],
  fuse:[['charge1',.7,1.7]],blast:[['hitbig0',1.1,.45],['fall1',1.2,.4,.02],['break2',.7,.55,.04]],lid:[['block2',.5,.75],['swap0',.6,.8,.09],['pick0',.5,.9,.16]],armor:[['swap0',.7,.9],['clang2',.3,.8,.05]],gulp:[['pick2',.6,.7]],quiv:[['dodge1',.6,1.2]],
  heart:[['step4',.8,.62],['step4',.55,.58,.2]]};
export class Audio2{
  constructor(){this.b={};this.on=false;this.vs=.8;this.vm=.6;this.last={};this.n=0;this.ut=-1e9}
  // The takes are fetched and decoded while the game loads, before any click: a browser only refuses to play without one. The first click used to start the download, and it is also the click that fires the catapult, so the flight was silent.
  warm(){if(this.wm)return this.wm;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let d=null;try{d=O&&new O(1,1,44100)}catch{}
    const get=async n=>{if(this.b[n])return;try{const a=await(await fetch('sfx/'+n+'.m4a'+(window.__ver||''))).arrayBuffer(),k=this.c||d;if(k)this.b[n]=await new Promise((o,x)=>{const r=k.decodeAudioData(a,o,x);r?.then?.(o,x)});if(n==='music0')this.music()}catch{}};
    const F=['heavy0','heavy1','heavy2','axhit2','hitbig0','hitbig1','round0','fall1','break0','swoosh0','swoosh2'],L=[];for(const k in SET)for(let i=0;i<SET[k];i++)L.push(k+i);const rest=[...L,...ONE].filter(n=>!F.includes(n));
    const all=async A=>{let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<A.length)await get(A[i++])}))};this.wm=all(F);this.wm.then(()=>all(['music0',...rest.filter(n=>n!=='music0')]));return this.wm}
  unlock(){this.ut=performance.now();if(this.c){if(this.c.state!=='running')this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.master=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.attack.value=.004;k.release.value=.18;this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(k);this.mus.connect(k);k.connect(this.master);this.master.connect(c.destination);this.vol(1);this.warm();c.resume();this.music()}
  vol(now){if(!this.c)return;const t=this.c.currentTime,S=(g,v,k)=>now?g.gain.value=v:g.gain.setTargetAtTime(v,t,k);S(this.sfx,this.vs*.9,.05);S(this.mus,this.vm*.36,.1);S(this.master,this.mute?0:1,.05)}
  loop(n,v=0){if(!this.b[n])return null;const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;g.gain.value=v;s.connect(g);return{s,g,to:(x,k=.2)=>g.gain.setTargetAtTime(x,this.c.currentTime,k)}}
  music(){if(this.ms||!this.c||!this.b.music0)return;const m=this.ms=this.loop('music0',0);if(m){m.s.loopEnd=56;m.g.connect(this.mus);m.s.start();m.to(.8,.3)}}
  play(n,v=1,pan=0,rate=1,far=0){const c=this.c;if(!c||this.mute||(c.state!=='running'&&performance.now()-this.ut>900))return;if(MIX[n]){for(const[m,q,r,w]of MIX[n])w?setTimeout(()=>this.play(m,v*q,pan,rate*r,far),w*1000/rate):this.play(m,v*q,pan,rate*r,far);return}let k=n;if(SET[n]){let i;do i=Math.random()*SET[n]|0;while(SET[n]>1&&i===this.last[n]);this.last[n]=i;k=n+i}const b=this.b[k];if(!b||this.n>26&&v<.5)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate*(.95+Math.random()*.1);g.gain.value=v;let o=g;if(far>.15){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=9000*(1-far)+500;g.connect(f);o=f}if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));o.connect(p);o=p}s.connect(g);o.connect(this.sfx);this.n++;s.onended=()=>{this.n--;s.disconnect();g.disconnect();o.disconnect()};s.start()}
  at(n,e,d,v,R=45,rate=1){if(d>R)return;const k=1-d/R,p=this.sim?.p;const a=p?-adiff(Math.atan2(e.x-p.x,e.z-p.z),p.yaw):0;this.play(n,v*k*k,Math.sin(a)*Math.min(1,d/4)*.8,rate,Math.min(.9,d/R))}
  // the string being drawn: one take held for as long as the arm pulls, rising with it, cut short when the arrow goes
  pull(d){const c=this.c;if(d>0&&!this.dw){const b=this.b.charge1;if(!b||c.state!=='running'||this.mute)return;const s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();s.buffer=b;s.playbackRate.value=.5;f.type='lowpass';f.frequency.value=1500;g.gain.value=0;s.connect(f);f.connect(g);g.connect(this.sfx);s.start(0,0,.95);this.dw={s,g,f};this.play('dodge',.16,.15,.7)}
    const w=this.dw;if(!w)return;const t=c.currentTime;if(d<=0){w.g.gain.setTargetAtTime(0,t,.018);try{w.s.stop(t+.12)}catch{}this.dw=null;return}w.s.playbackRate.setTargetAtTime(.5+.28*d,t,.04);w.f.frequency.setTargetAtTime(1400+2200*d,t,.04);w.g.gain.setTargetAtTime(d<1?.45+.75*d:.16,t,d<1?.03:.16)}
  ui(n,v=.5){this.unlock();this.play(n,v)}
  ev(e,d,s){this.sim=s;if(!this.c)return;const R=Math.random;switch(e.t){
    case'whoosh':this.play(e.h?'heavy':'swoosh',e.ti?.9:.5,0,e.ti?.6:e.h?.95:1.05);break;
    case'hit':e.pl?this.play(e.arrow?'axhit':e.k===3?'axhit':'hit',.9,0,e.head?1.2:1):this.at(R()<.5?'hit':'axhit',e,d,.42,34);break;
    case'phit':if(e.heavy||e.dead)this.play('hitbig',e.heavy?.85:.55);break;
    case'kill':if(e.pl){if(R()<.55)this.play('xhurt'+[0,2,3][R()*3|0],.55);if(e.head)this.play('shatter0',.5,0,1.3)}else if(R()<.4)this.at('xhurt'+[0,2,3][R()*3|0],e,d,.35,30);break;
    case'streak':if(e.n>=2)this.play('pick',.22+.03*Math.min(6,e.n),0,.9+Math.min(8,e.n)*.07);break;
    case'swing':this.at('swoosh',e,d,.35,14,.9);break;case'windup':this.at('dodge',e,d,.35,12,.8);break;
    case'clash':this.play('clang',1);this.play('parry',.5,0,.82);break;case'open':this.at('axhit',e,d,.5,14,.75);break;case'winded':this.play('dodge',.6,0,.55);break;case'nobreath':this.play('step',.3,0,.7);break;case'block':e.pl?this.play(e.pl===2?'clang':'block',.8):this.at('clang',e,d,.35,36);break;case'clank':this.play('clang',.6);break;
    case'parry':this.play('parry',1);this.play('hitbig',.35,0,1.5);break;case'gbreak':this.play('break2',.9);break;case'guard':this.play('swap0',.14,0,1.4);break;
    case'ouch':this.play('hit',.75,0,.8);if(R()<.6)this.play('hurt0',.55);break;case'pdead':this.play('hurt0',.8,0,.85);this.play('fall',.9);this.play('hornDn',.3);break;
    case'thud':this.at('fall',e,d,.7,36);break;case'land':this.at('boom',e,d,.6,60,1.2);break;case'pland':this.play('boom',1.1);this.play('break0',.45);break;
    case'plaunch':this.play('launch',.75);this.play('horn',.42);this.gt=.25;break;case'fling':this.at('launch',e,d,.7,110);break;case'dive':this.play('heavy',.8,0,.7);break;
    case'slam':this.at('boom',e,d,.9,60);break;case'pslam':this.play('boom',.95,0,1.1);this.play('break0',.4);break;case'stomp':e.boss?this.at('stomp',e,d,1.2,80,.8):this.play('stomp',.9);break;case'kick':this.play('fall',.8,0,1.2);this.play('hitbig',.5);break;
    case'pfoot':this.play('step',e.land?.5:.17,0,e.wet?.7:1);break;case'jump':this.play('dodge',.3);break;case'swap':this.play('swap0',.4);break;case'loose':this.play('bow',.8,0,1.1-.2*e.d);break;case'bow':this.at('bow',e,d,.4,50);break;case'headshot':this.play('pick',.5,0,1.5);break;case'stick':if(e.pl)this.at('step',e,d,.35,40);break;
    case'charge':this.play('charge1',.35);break;case'titan':this.play('rumble',1,0,.8);this.play('boom',1,0,.7);this.play('horn',.45,0,.85);break;case'titanend':this.play('dodge',.5,0,.6);break;case'horn':this.play('horn',e.storm?.75:.6);if(e.storm)this.play('rumble',.8);break;case'ready':this.play('charge1',.45);break;
    case'warn':this.play('hornDn',.34,0,1.2);this.play('rumble',.55);break;case'break':this.at('away',e,d,1.15,130);this.play('rumble',.35,0,.8);break;
    case'giftland':this.at('boom',e,d,.8,90,.9);this.at('pick',e,d,.6,60);break;case'gift':this.play('pick',.4,0,.8);break;
    case'click':this.at('plate',e,d,.7,18);break;case'spikes':this.at('spike',e,d,.8,34);break;case'hatch':this.at('hatchy',e,d,.9,36);break;case'shut':this.at('hatchy',e,d,.4,22,1.3);break;case'axe':this.at('blade',e,d,.42,17);break;case'snare':this.at('hit',e,d,.9,30);break;
    case'sling':this.at('spring',e,d,1,46);break;case'fuse':this.at('fuse',e,d,.8,30);break;case'blast':this.at('blast',e,d,1.5,110);break;
    case'chest':this.at('lid',e,d,1,30);break;case'loot':this.play(e.k==='flask'?'gulp':e.k==='quiver'?'quiv':e.k==='plate'?'armor':'swap',.8);if(e.w)this.play('pick',.3+.15*e.rar,0,1+.18*e.rar);break;
    case'crown':if(e.pl)this.play('win',.4,0,1.15);break;case'count':this.play('tick',.8,0,.9);break;case'duel':this.play('horn',.7,0,.85);this.play('rumble',.4);break;case'avenged':this.play('win',.45,0,.95);break;
    case'boon':this.play('pick',.6,0,.9);this.play('charge1',.45,0,1.2);break;case'champ':this.play('win',.5,0,1.1);break;case'bolt':this.at('blast',e,d,.8,60,1.5);this.at('shatter0',e,d,.5,50,.7);break;case'ice':this.at('shatter0',e,d,.6,40,1.5);break;case'burn':if(e.big)this.at('fuse',e,d,.8,30);break;case'thorn':this.at('clang',e,d,.6,20,1.4);break;case'life':this.play('win',.7,0,.8);this.play('boom',.8);break;case'wind':this.play('gust',1.2,0,1.1);this.play('charge1',.6,0,.8);break;
    case'empty':this.play('plate',.4,0,1.5);break;case'armbreak':this.play('shatter0',.5,0,.9);break;case'fallen':this.play('gust',.9,0,.7);break;case'bossdie':this.at('boom',e,d,1.3,120,.6);break;
    case'over':this.play(e.win?'win':'hornDn',.9);break}}
  frame(s,b,dt){this.sim=s;if(!this.c)return;const p=s.p;this.pull(p.st==='ground'&&p.bow?p.draw:0);if(this.al>0)this.al-=dt;
    // the air rushing past in flight: slow heavy swings laid over one another, louder with speed
    if(p.st==='fly'||p.st==='launch'){this.gt=(this.gt||0)-dt;if(this.gt<=0){const v=Math.min(1,Math.hypot(p.vx,p.vy,p.vz)/42);this.gt=.30;this.play('gust',.10+.24*v,Math.random()*.8-.4,.85+.35*v)}}
    if(!this.ms){this.music();return}this.ms.to(s.over?.35:.8,.6);if(p.st==='ground'&&p.hp/p.mhp<.35){this.ht=(this.ht||0)-dt;if(this.ht<=0){this.ht=.85;this.play('heart',.9)}}}
  calm(){if(this.c)this.pull(0);this.ms?.to(.7)}
}
