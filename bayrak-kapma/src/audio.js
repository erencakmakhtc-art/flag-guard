// Sound: ElevenLabs takes only (sfx/), distance and side placement. MIX: a need without a take of its own is built from others, [name, volume, rate, delay].
import {adiff} from './sim.js';
const SET={swoosh:4,heavy:3,hit:5,hitbig:4,axhit:3,block:4,parry:3,clang:3,fall:4,step:6,xcry:4,vatk:2,pick:3,dodge:2};
const ONE=['break0','break2','hurt0','charge1','round0','round1','swap0','xhurt0','xhurt2','xhurt3','shatter0','music0'];
const MIX={
  launch:[['axhit2',.9,.55],['heavy1',1,.6,.05]],
  boom:[['fall1',1,.55],['hitbig0',.4,.6]],
  stomp:[['fall3',1,.7]],
  bow:[['axhit0',.35,1.9],['swoosh2',.7,1.5,.02]],
  horn:[['round0',1,1]],hornDn:[['round1',1,.72]],
  win:[['round0',1,1.12],['xcry1',.7,1,.15]],
  roar:[['vatk1',1.1,.5],['xcry1',.5,.55,.05]],
  coin:[['pick1',.6,1.35]],tick:[['pick1',.3,1.7]],
  heart:[['step4',.8,.62],['step4',.55,.58,.2]]};
export class Audio2{
  constructor(){this.b={};this.on=false;this.vs=.8;this.vm=.6;this.last={};this.n=0}
  unlock(){if(this.c){if(this.c.state!=='running')this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.master=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.attack.value=.004;k.release.value=.18;this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(k);this.mus.connect(k);k.connect(this.master);this.master.connect(c.destination);this.vol();this.load();c.resume()}
  vol(){if(!this.c)return;const t=this.c.currentTime;this.sfx.gain.setTargetAtTime(this.vs*.9,t,.05);this.mus.gain.setTargetAtTime(this.vm*.55,t,.1);this.master.gain.setTargetAtTime(this.mute?0:1,t,.05)}
  async load(){const L=[];for(const k in SET)for(let i=0;i<SET[k];i++)L.push(k+i);const get=async n=>{try{const r=await fetch('sfx/'+n+'.m4a');const a=await r.arrayBuffer();this.b[n]=await new Promise((o,x)=>this.c.decodeAudioData(a,o,x))}catch{}};for(let i=0;i<L.length;i+=8)await Promise.all(L.slice(i,i+8).map(get));for(const n of ONE)await get(n);this.music()}
  loop(n,v=0){if(!this.b[n])return null;const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;g.gain.value=v;s.connect(g);return{s,g,to:(x,k=.2)=>g.gain.setTargetAtTime(x,this.c.currentTime,k)}}
  music(){if(this.ms)return;const m=this.ms=this.loop('music0',0);if(m){m.s.loopEnd=56;m.g.connect(this.mus);m.s.start();m.to(.8,1)}}
  play(n,v=1,pan=0,rate=1,far=0){const c=this.c;if(!c||c.state!=='running'||this.mute)return;if(MIX[n]){for(const[m,q,r,w]of MIX[n])w?setTimeout(()=>this.play(m,v*q,pan,rate*r,far),w*1000/rate):this.play(m,v*q,pan,rate*r,far);return}let k=n;if(SET[n]){let i;do i=Math.random()*SET[n]|0;while(SET[n]>1&&i===this.last[n]);this.last[n]=i;k=n+i}const b=this.b[k];if(!b||this.n>26&&v<.5)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate*(.95+Math.random()*.1);g.gain.value=v;let o=g;if(far>.15){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=9000*(1-far)+500;g.connect(f);o=f}if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));o.connect(p);o=p}s.connect(g);o.connect(this.sfx);this.n++;s.onended=()=>{this.n--;s.disconnect();g.disconnect();o.disconnect()};s.start()}
  at(n,e,d,v,R=45,rate=1){if(d>R)return;const k=1-d/R,p=this.sim?.p;const a=p?-adiff(Math.atan2(e.x-p.x,e.z-p.z),p.yaw):0;this.play(n,v*k*k,Math.sin(a)*Math.min(1,d/4)*.8,rate,Math.min(.9,d/R))}
  ui(n,v=.5){this.unlock();this.play(n,v)}
  ev(e,d,s){this.sim=s;if(!this.c)return;const R=Math.random;switch(e.t){
    case'whoosh':this.play(e.h?'heavy':'swoosh',e.ti?.9:.5,0,e.ti?.6:e.h?.95:1.05);if(e.h&&R()<.55)this.play('vatk',.5);break;
    case'hit':e.pl?this.play(e.arrow?'axhit':e.k===3?'axhit':'hit',.9,0,e.head?1.2:1):this.at(R()<.5?'hit':'axhit',e,d,.42,34);break;
    case'phit':if(e.heavy||e.dead)this.play('hitbig',e.heavy?.85:.55);break;
    case'kill':if(e.pl){if(R()<.55)this.play('xhurt'+[0,2,3][R()*3|0],.55);if(e.head)this.play('shatter0',.5,0,1.3)}else if(R()<.4)this.at('xhurt'+[0,2,3][R()*3|0],e,d,.35,30);break;
    case'streak':if(e.n>=2)this.play('pick',.22+.03*Math.min(6,e.n),0,.9+Math.min(8,e.n)*.07);break;
    case'swing':this.at('swoosh',e,d,.35,14,.9);break;case'windup':this.at('dodge',e,d,.35,12,.8);break;
    case'block':e.pl?this.play('block',.8):this.at('clang',e,d,.35,36);break;case'clank':this.play('clang',.6);break;
    case'parry':this.play('parry',1);this.play('hitbig',.35,0,1.5);break;case'gbreak':this.play('break2',.9);break;case'guard':this.play('swap0',.14,0,1.4);break;
    case'ouch':this.play('hit',.75,0,.8);if(R()<.6)this.play('hurt0',.55);break;case'pdead':this.play('hurt0',.8,0,.85);this.play('fall',.9);this.play('hornDn',.3);break;
    case'thud':this.at('fall',e,d,.7,36);break;case'land':this.at('boom',e,d,.6,60,1.2);break;case'pland':this.play('boom',1.1);this.play('break0',.45);break;
    case'plaunch':this.play('launch',1);this.play('vatk',.6,0,1.05);break;case'fling':this.at('launch',e,d,.7,110);break;case'dive':this.play('heavy',.8,0,.7);break;
    case'slam':this.at('boom',e,d,.9,60);break;case'pslam':this.play('boom',.95,0,1.1);this.play('break0',.4);break;case'stomp':e.boss?this.at('stomp',e,d,1.2,80,.8):this.play('stomp',.9);break;case'kick':this.play('fall',.8,0,1.2);this.play('hitbig',.5);break;
    case'pfoot':this.play('step',e.land?.5:.17,0,e.wet?.7:1);break;case'jump':this.play('dodge',.3);break;case'swap':this.play('swap0',.4);break;case'loose':this.play('bow',.8,0,1.1-.2*e.d);break;case'bow':this.at('bow',e,d,.4,50);break;case'headshot':this.play('pick',.5,0,1.5);break;case'stick':if(e.pl)this.at('step',e,d,.35,40);break;
    case'charge':this.play('charge1',.35);break;case'titan':this.play('roar',1,0,.9);this.play('boom',1,0,.7);this.play('horn',.45,0,.85);break;case'titanend':this.play('dodge',.5,0,.6);break;case'horn':this.play('horn',.7);break;case'ready':this.play('charge1',.45);break;
    case'cap':e.team===0?this.play(e.mine?'win':'horn',e.mine?.6:.25):this.play('hornDn',.32);break;
    case'stand':this.play('horn',.7,0,e.team?.8:1);break;case'boss':this.play('roar',1.1,0,.6);this.play('hornDn',.6);break;case'bossdie':this.play('roar',.9,0,.75);this.at('boom',e,d,1.3,120,.6);break;
    case'over':this.play(e.win?'win':'hornDn',.9);if(e.win)setTimeout(()=>this.play('xcry',.6),900);break}}
  frame(s,b,dt){if(!this.c||!this.ms)return;const p=s.p;this.ms.to(s.over?.35:.8,.6);if(p.st==='ground'&&p.hp/p.mhp<.35){this.ht=(this.ht||0)-dt;if(this.ht<=0){this.ht=.85;this.play('heart',.9)}}}
  calm(){this.ms?.to(.7)}
}
