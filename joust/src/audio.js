// Sound: recordings only (sfx/, see LICENSES.txt), placed by distance and side. Feet fall when the feet on screen fall.
import {wrap} from './sim.js';
const SET={break:[0,2],clang:[0,1,2],block:[0,1,2,3],hit:[0,1,2,3,4],hitbig:[0,1,2,3],fall:[0,1,2,3],heavy:[0,1],parry:[0,1,2],step:[0,1,2,3,4,5],swoosh:[0,1,2,3],round:[0,1],pick:[0,1],hurt:[0],xhurt:[0,2,3],swap:[0],roar:[0,1],growl:[0,1],thud:[0,1],boom:[0],whiz:[0,1],flap:[0,1],hen:[0,1,2],rooster:[0],pig:[0],sheep:[0,1],slurp:[0],gasp:[0],laugh:[0,1,2],cheer:[0,1],frog:[0,1],fw:[0,1]};
// what a beast says: take, volume, rate
const CRY={chicken:['hen',.7,.82],boar:['pig',.8,.9],trex:['roar',.9,1],goat:['sheep',.8,1],ostrich:['hen',.7,.6],snail:['slurp',.9,.7],frog:['frog',1,.8],horse:['gasp',.8,1]};
// weight of a step: volume, rate
const FOOT={chicken:[.34,1.15],boar:[.42,.85],trex:[.60,.55],goat:[.34,1.1],ostrich:[.36,1],snail:[0,1],frog:[.5,.8],horse:[.42,.9]};
export class Audio2{
  constructor(){this.b={};this.vs=.8;this.vm=.6;this.last={};this.n=0;this.ut=-1e9}
  // fetched and decoded while the game loads, before any click: a browser only refuses to play without one
  warm(){if(this.wm)return this.wm;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let d=null;try{d=O&&new O(1,1,44100)}catch{}
    const get=async n=>{if(this.b[n])return;try{const a=await(await fetch('sfx/'+n+'.m4a'+(window.__ver||''))).arrayBuffer(),k=this.c||d;if(k)this.b[n]=await new Promise((o,x)=>{const r=k.decodeAudioData(a,o,x);r?.then?.(o,x)});if(/^(music|l_)/.test(n))this.beds()}catch{}};
    const L=[];for(const k in SET)for(const i of SET[k])L.push(k+i);const F=L.filter(n=>/^(step|hit|cla|blo|swo|par|round0|hen|cheer0)/.test(n)),rest=['music0','l_birds','l_wind','l_crick',...L.filter(n=>!F.includes(n))];
    const all=async A=>{let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<A.length)await get(A[i++])}))};this.wm=all(F);this.wm.then(()=>all(rest));return this.wm}
  unlock(){this.ut=performance.now();if(this.c){if(this.c.state!=='running')this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.master=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-13;k.ratio.value=6;k.attack.value=.002;k.release.value=.16;this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(k);this.mus.connect(k);k.connect(this.master);this.master.connect(c.destination);this.vol(1);this.warm();c.resume();this.beds()}
  vol(now){if(!this.c)return;const t=this.c.currentTime,S=(g,v,k)=>now?g.gain.value=v:g.gain.setTargetAtTime(v,t,k);S(this.sfx,this.vs*.95,.05);S(this.mus,this.vm*.5,.1);S(this.master,this.mute?0:1,.05)}
  bed(n,out,v){const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;/* AAC puts a breath of silence at both ends */const d=s.buffer.duration;if(d>3){s.loopStart=.03;s.loopEnd=d-.03}g.gain.value=v;s.connect(g);g.connect(out);s.start();return{s,g,to:(x,k=.4)=>g.gain.setTargetAtTime(x,this.c.currentTime,k)}}
  hush(){this.wv=0;this.air?.to(0,.15)}
  // the air of the land: birds by day, crickets by night, wind in the snow
  place(sky){this.sky=sky;this.beds()}
  beds(){if(!this.c)return;if(!this.mb&&this.b.music0)this.mb=this.bed('music0',this.mus,0);if(!this.air&&this.b.l_wind)this.air=this.bed('l_wind',this.sfx,0);const n=this.sky==='night'||this.sky==='dusk'?'l_crick':'l_birds';if(this.sky&&this.b[n]&&this.an!==n){this.amb?.to(0,.6);this.an=n;this.amb=this.bed(n,this.sfx,0)}this.amb?.to(this.sky==='frost'?0:.10,.8);this.mood(this.md||'menu')}
  mood(m){this.md=m;this.mb?.to(m==='menu'?.85:m==='end'?.75:m==='res'?.5:.34,.8)}
  play(n,v=1,pan=0,rate=1,far=0){const c=this.c;if(!c||this.mute||!(v>=.012)||(c.state!=='running'&&performance.now()-this.ut>900))return;let k=n;if(SET[n]){const S=SET[n];let i;do i=Math.random()*S.length|0;while(S.length>1&&i===this.last[n]);this.last[n]=i;k=n+S[i]}const b=this.b[k];if(!b||this.n>30&&v<.4)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate*(.95+Math.random()*.10);g.gain.value=v;let o=g;if(far>.12){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=11000*Math.pow(1-far,1.7)+420;g.connect(f);o=f}if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));o.connect(p);o=p}s.connect(g);o.connect(this.sfx);this.n++;s.onended=()=>{this.n--;s.disconnect();g.disconnect();o.disconnect()};s.start()}
  side(e,b){const c=b.gfx.cam,f=b.v2.set(0,0,-1).applyQuaternion(c.quaternion);return Math.sin(-wrap(Math.atan2(e.x-c.position.x,e.z-c.position.z)-Math.atan2(f.x,f.z)))}
  at(n,e,d,v,D,b,rate=1){if(d>D)return;const k=1-d/D;this.play(n,v*k*k,this.side(e,b)*Math.min(1,d/3)*.8,rate,Math.min(.85,d/D))}
  ui(n='pick',v=.4){this.unlock();this.play(n,v,0,1.35)}
  cry(k,e,d,mine,b,v=1){const c=CRY[k];if(mine)this.play(c[0],c[1]*v,0,c[2]);else this.at(c[0],e,d,c[1]*v*1.1,48,b,c[2])}
  // the stands
  crowd(v,big){const n=performance.now();if(n-(this.cw||-1e9)<(big?900:2600))return;this.cw=n;this.play('cheer',v,0,big?1:.94)}
  ev(e,d,s,b){if(!this.c)return;const p=s.p,R=Math.random,mine=e=>e.a===p||e.v===p;switch(e.t){
    case'go':this.play('round0',.8);this.crowd(.55,1);break;
    case'swing':{const h=e.k==='O'||e.k==='H';if(e.u===p)this.play('swoosh',h?.55:.42,0,(h?.82:1.12)+R()*.1);else if(d<26)setTimeout(()=>this.at('swoosh',e.u.m,d,e.v===p?.7:.35,26,b,h?.8:1),Math.max(0,(e.w-.05)*1000));break}
    case'hit':{if(e.ram)break;const m=e.a===p||e.v===p,k=Math.min(1,.4+e.d/50),big=e.hv||e.cg||e.rip;if(m){this.play('hit',.85*k,0,e.v===p?.86:1);if(big)this.play('hitbig',.85*k);else this.play('clang',.20,0,1.1);if(e.v===p&&R()<.45)this.play('hurt0',.4,0,.95+R()*.1)}else this.at(big?'hitbig':'hit',e,d,.7*k,40,b);break}
    case'clash':mine(e)?(this.play('clang',.95,0,.95),this.play('parry',.45,0,1.1)):this.at('clang',e,d,.8,52,b);break;
    case'parry':mine(e)?(this.play('parry',1),this.play('clang',.5,0,1.15)):this.at('parry',e,d,.8,46,b);break;
    case'block':mine(e)?this.play('block',.9,0,e.shell?.7:.95):this.at('block',e,d,.7,38,b,e.shell?.7:1);break;
    case'gbreak':mine(e)?(this.play('break',.85),this.play('heavy',.8)):this.at('break',e,d,.8,42,b);break;
    case'guard':if(e.u===p)this.play('swap0',.22,0,1.3);break;
    case'charge':if(e.u===p)this.play('swap0',.35,0,.9);break;
    case'stick':this.at('clang',e,d,.45,34,b,1.35);break;
    case'beat':{const v=e.v,me=v===p;if(me){this.play('hurt0',.6);this.play('gasp',.5)}else this.at('xhurt',v.m,d,e.a===p?1:.6,40,b);if(e.a===p){this.play('hitbig',.9,0,.85);this.crowd(.75,1);this.play('pick0',.45,0,1+Math.min(.5,(e.a.run||1)*.08));if(R()<.45)this.play('laugh',.26)}if(me||e.a===p||d<46)setTimeout(()=>this.cry(v.m.k,v.m,d,me,b,.9),420);break}
    case'back':if(e.u===p){this.cry(e.m.k,e.m,0,1,b,.7);this.play('round0',.25,0,1.3)}break;
    case'hop':e.b.u===p?this.play('swoosh',.22,0,.8):0;break;
    case'thud':if(e.b.u===p)this.play('thud',Math.min(.8,.15+e.f*.05));else this.at('thud',e.b,d,Math.min(.8,.1+e.f*.05),30,b);break;
    case'bonk':{const v=Math.min(.9,.2+e.f*.04),m=e.b?.u===p||e.b2?.u===p;m?this.play(e.m==='body'?'hit':'heavy',v):this.at(e.m==='body'?'hit':'heavy',e,d,v,30,b);break}
    case'special':{const m=e.u===p;this.cry(e.b.k,e.b,d,m,b);const X={flap:['flap',.8,1],rage:['growl',.8,1.1],dash:['whiz',.7,1],butt:['swoosh',.6,.7],leap:['swoosh',.7,.6],shell:['block',.6,.6],neigh:['laugh',.5,1],bite:['growl',.5,.9]}[e.k];if(X)m?this.play(X[0],X[1],0,X[2]):this.at(X[0],e.b,d,X[1],44,b,X[2]);break}
    case'ram':e.u===p||e.v===p?this.play('hitbig',1,0,.8):this.at('hitbig',e,d,.9,44,b,.8);break;
    case'snap':if(e.v){e.u===p||e.v===p?(this.play('heavy',.9,0,.7),this.play('growl',.7)):this.at('heavy',e.b,d,.9,44,b,.7)}else if(e.u===p)this.play('swoosh',.5,0,.6);break;
    case'quake':e.u===p?(this.play('boom0',.55),this.play('thud',.8)):this.at('boom0',e.b,d,.8,60,b);break;
    case'champ':this.play('round0',.95);this.play('rooster0',.35,0,.8);this.crowd(.8,1);break;
    case'rank':this.play('pick',.5,0,e.up?1.3:.7);break;case'tick':this.play('step',.5,0,1.6);break;
    case'over':this.play('round1',.9);this.crowd(.9,1);if(e.place<=3)for(let i=0;i<4;i++)setTimeout(()=>this.play('fw',.5,R()-.5),700+i*520);this.mood('res');break}}
  // feet: one beat for every foot that comes down
  frame(s,b,dt){if(!this.c)return;const p=s.p,c=b.gfx.cam.position;for(const m of s.beasts){if(m.off)continue;const v=m.vw,f=FOOT[m.k];if(!v||!f[0])continue;const four=!(m.k==='chicken'||m.k==='trex'||m.k==='ostrich'),n=Math.floor(v.ph*(m.k==='frog'?1:2));if(n===m.fn||m.air){m.fn=n;continue}m.fn=n;if(Math.abs(m.v)<1.2)continue;const d=Math.hypot(m.x-c.x,m.z-c.z),k=Math.min(1,.45+Math.abs(m.v)/16)*f[0];if(m.u===p){this.play('step',k*.62,0,f[1]);if(four)setTimeout(()=>this.play('step',k*.4,0,f[1]*1.06),62);if(m.k==='trex')this.play('thud',k*.16,0,1.4)}else if(d<24)this.at('step',m,d,k*.9,24,b,f[1])}
    // wind of the ride
    const w=p.st==='ride'?Math.max(0,Math.hypot(p.m.vx,p.m.vz)-6)/16:0;if(Math.abs(w-(this.wv||0))>.05){this.wv=w;this.air?.to((this.sky==='frost'?.14:.04)+w*.36,.25)}
    const last=s.left()<30&&!s.over&&!(s.wait>0);if(last!==this.lf){this.lf=last;if(!s.over)this.mood(last?'end':'fight')}}
}
