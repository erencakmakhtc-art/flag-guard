// Sound: recordings only (sfx/, see LICENSES.txt), placed by distance and side. Feet fall when the feet on screen fall.
import {wrap} from './sim.js';import {perchAt} from './terrain.js';
const SET={break:[0,2],clang:[0,1,2],block:[0,1,2,3],hit:[0,1,2,3,4],hitbig:[0,1,2,3],fall:[0,1,2,3],heavy:[0,1],parry:[0,1,2],step:[0,1,2,3,4,5],swoosh:[0,1,2,3],round:[0,1],pick:[0,1],xhurt:[0,2,3],swap:[0],roar:[0,1],growl:[0,1],thud:[0,1],boom:[0],whiz:[0,1],flap:[0,1],frog:[0,1],sheep:[0,1],slurp:[0],hen:[0,1,2],pig:[0],rooster:[0,1],cheer:[0,1],fw:[0,1]};
// what a beast says: take, volume, rate
const CRY={chicken:['hen',.7,.82],boar:['pig',.8,.9],trex:['roar',.9,1],ostrich:['hen',.8,.58],frog:['frog',1,.8],goat:['sheep',.9,1],snail:['slurp',1,.7],/* no free recording of a horse: it speaks with its hooves */horse:['thud',.75,1.3]};
// weight of a step: volume, rate
const FOOT={chicken:[.34,1.15],boar:[.42,.85],trex:[.60,.55],ostrich:[.38,1],frog:[.5,.8],goat:[.34,1.1],snail:[0,1],horse:[.42,.9]};
const FOUR={boar:1,goat:1,horse:1};
export class Audio2{
  constructor(){this.b={};this.vs=.8;this.vm=.6;this.last={};this.lt={};this.n=0;this.sq=this.ck=this.cg=this.cr=0;this.ut=-1e9}
  // fetched and decoded while the game loads, before any click: a browser only refuses to play without one
  warm(){if(this.wm)return this.wm;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let d=null;try{d=O&&new O(1,1,44100)}catch{}
    const get=async n=>{if(this.b[n])return;try{const a=await(await fetch('sfx/'+n+'.m4a'+(window.__ver||''))).arrayBuffer(),k=this.c||d;if(k)this.b[n]=await new Promise((o,x)=>{const r=k.decodeAudioData(a,o,x);r?.then?.(o,x)});if(/^(music|l_)/.test(n))this.beds()}catch{}};
    const L=[];for(const k in SET)for(const i of SET[k])L.push(k+i);const F=L.filter(n=>/^(step|hit|cla|blo|swo|par|round0|hen|rooster|cheer0)/.test(n)),rest=['music0','l_birds','l_wind','l_crick',...L.filter(n=>!F.includes(n))];
    const all=async A=>{let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<A.length)await get(A[i++])}))};this.wm=all(F);this.wm.then(()=>all(rest));return this.wm}
  unlock(){this.ut=performance.now();if(this.c){if(this.c.state!=='running')this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.master=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-13;k.ratio.value=6;k.attack.value=.002;k.release.value=.16;this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(k);this.mus.connect(k);k.connect(this.master);this.master.connect(c.destination);this.vol(1);this.warm();c.resume();this.beds()}
  vol(now){if(!this.c)return;const t=this.c.currentTime,S=(g,v,k)=>now?g.gain.value=v:g.gain.setTargetAtTime(v,t,k);S(this.sfx,this.vs*.95,.05);S(this.mus,this.vm*.5,.1);S(this.master,this.mute?0:1,.05)}
  bed(n,out,v){const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;/* AAC puts a breath of silence at both ends */const d=s.buffer.duration;if(d>3){s.loopStart=.03;s.loopEnd=d-.03}g.gain.value=v;s.connect(g);g.connect(out);s.start();return{s,g,to:(x,k=.4)=>g.gain.setTargetAtTime(x,this.c.currentTime,k)}}
  hush(){this.wv=0;this.air?.to(0,.15)}
  // the air of the land: birds by day, crickets by night, wind in the snow
  place(sky){this.sky=sky;this.beds()}
  beds(){if(!this.c)return;if(!this.mb&&this.b.music0)this.mb=this.bed('music0',this.mus,0);if(!this.air&&this.b.l_wind)this.air=this.bed('l_wind',this.sfx,0);const n=this.sky==='night'||this.sky==='dusk'?'l_crick':'l_birds';if(this.sky&&this.b[n]&&this.an!==n){this.amb?.to(0,.6);this.an=n;this.amb=this.bed(n,this.sfx,0)}this.amb?.to(this.sky==='frost'?0:.10,.8);this.mood(this.md||'menu')}
  mood(m){this.md=m;this.mb?.to(m==='menu'?.85:m==='end'?.75:m==='res'?.5:.34,.8)}
  play(n,v=1,pan=0,rate=1,far=0){const c=this.c;if(!c||this.mute||!(v>=.012)||(c.state!=='running'&&performance.now()-this.ut>900))return;let k=n;if(SET[n]){const S=SET[n];let i;do i=Math.random()*S.length|0;while(S.length>1&&i===this.last[n]);this.last[n]=i;k=n+S[i]}const b=this.b[k],t=c.currentTime;/* never a heap of sounds: 22 at once at most, the quiet ones give way sooner, and the same kind not twice in a breath */if(!b||this.n>=(v<.2?10:v<.4?16:22)||t-(this.lt[n]??-9)<(v<.4?.05:.02))return;this.lt[n]=t;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate*(.95+Math.random()*.10);g.gain.value=v;let o=g;if(far>.12){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=11000*Math.pow(1-far,1.7)+420;g.connect(f);o=f}if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));o.connect(p);o=p}s.connect(g);o.connect(this.sfx);this.n++;s.onended=()=>{this.n--;s.disconnect();g.disconnect();o.disconnect()};s.start()}
  side(e,b){const c=b.gfx.cam,f=b.v2.set(0,0,-1).applyQuaternion(c.quaternion);return Math.sin(-wrap(Math.atan2(e.x-c.position.x,e.z-c.position.z)-Math.atan2(f.x,f.z)))}
  at(n,e,d,v,D,b,rate=1){if(d>D)return;const k=1-d/D;this.play(n,v*k*k,this.side(e,b)*Math.min(1,d/3)*.8,rate,Math.min(.85,d/D))}
  // coins one after the other, each a little higher; and something that got better
  coins(i=0){this.unlock();this.play('parry',.16,0,1.9+Math.min(i,7)*.10);this.play('pick',.30,0,1.5+Math.min(i,7)*.08)}
  grow(){this.unlock();this.play('round0',.34,0,1.25);this.play('parry',.22,0,1.45)}
  ui(n='pick',v=.4){this.unlock();this.play(n,v,0,1.35)}
  cry(k,e,d,mine,b,v=1){const c=CRY[k];if(mine)this.play(c[0],c[1]*v,0,c[2]);else this.at(c[0],e,d,c[1]*v*1.1,48,b,c[2])}
  // his rooster: a squawk when something hurts, a crow for the great moments
  squawk(v=.6,r=1.4){if(!this.c)return;const t=this.c.currentTime;if(t<this.sq)return;this.sq=t+.45;this.ck=Math.max(this.ck,t+1.2);const c=CRY[this.pk||'chicken'];this.play(c[0],v*(c[0]==='hen'?1:c[1]*.9),0,r*c[2]/.82*(c[0]==='hen'?1:.82));if(v>.6&&c[0]==='hen')this.play('flap',.4,0,1.3)}
  crow(v=.7,i=1,r=1){if(!this.c)return;const t=this.c.currentTime;if(t<this.cr)return;this.cr=t+2.5;this.ck=Math.max(this.ck,t+2.6);if(!this.pk||this.pk==='chicken')this.play('rooster'+i,v,0,r);else{const c=CRY[this.pk];this.play(c[0],Math.min(1,v*1.25*c[1]),0,c[2]*r);/* and the small roosters of his guard crow along */this.play('rooster'+i,v*.35,.3,1.18)}}
  // the stands
  crowd(v,big){const n=performance.now();if(n-(this.cw||-1e9)<(big?900:2600))return;this.cw=n;this.play('cheer',Math.min(1,v*(.82+.5*(this.love||0))),0,big?1:.94)}
  ev(e,d,s,b){if(!this.c)return;const p=s.p,R=Math.random;this.pk=p.m.k;switch(e.t){
    case'go':this.play('round0',.6);this.crow(.75,0);this.crowd(.55,1);break;
    // blows, as in Capture the Flag
    case'whoosh':this.play(e.h?'heavy':'swoosh',.5,0,e.h?.95:1.05);break;
    case'cut':if(d<26)setTimeout(()=>this.at('swoosh',e,d,e.v===p?.7:.35,26,b,e.hv?.8:1),Math.max(0,(e.w-.05)*1000));if(e.v===p)this.at('swap',e,d,.3,16,b,.9);break;
    case'swing':this.at('swoosh',e,d,.35,14,b,.9);break;case'windup':this.at('swap',e,d,.16,12,b,1.5);break;
    case'hit':e.pl?this.play('hit',.9):this.at(R()<.5?'hit':'clang',e,d,.40,34,b);break;
    case'phit':if(e.heavy||e.dead)this.play('hitbig',e.heavy?.85:.55);break;
    case'kill':if(e.pl){if(R()<.55)this.play('xhurt',.5)}else if(R()<.35)this.at('xhurt',e,d,.35,30,b);break;
    case'streak':if(e.n>=2)this.play('pick',.22+.03*Math.min(6,e.n),0,.9+Math.min(8,e.n)*.07);if(e.n===5)this.crowd(.6,1);break;
    case'block':e.pl?this.play('block',.8):this.at('clang',e,d,.35,36,b);break;case'clank':this.play('clang',.6);break;
    case'parry':e.pl?(this.play('parry',1),this.play('hitbig',.35,0,1.5)):this.at('parry',e,d,.6,40,b);break;
    case'gbreak':e.pl?this.play('break',.9):this.at('break',e,d,.7,40,b);break;case'guard':if(e.u===p)this.play('swap',.16,0,1.4);break;case'charge':if(e.u===p)this.play('swap',.35,0,.9);break;
    case'ouch':this.play('hit',.75,0,.8);this.squawk(.7,1.3+R()*.25);break;
    case'slam':this.at('boom',e,d,.9,60,b);break;case'pslam':this.play('boom',.9,0,1.1);this.play('break',.4);break;
    case'bow':this.at('whiz',e,d,.35,45,b,1.25);break;case'stick':this.at('clang',e,d,.45,34,b,1.35);break;
    case'land':if(!(this.ldT>s.t&&this.ldT<s.t+1)){this.ldT=s.t+.45;this.at('boom',e,d,.34,42,b,1.3)}break;case'fling':this.at('whiz',e,d,.5,110,b,.7);break;
    // the crown: gold ringing, and a horn when it is his
    case'take':if(e.u===p){this.cr=0;this.crow(.8,1,1.02);this.play('round0',.34,0,1.12);this.play('pick',.7,0,1);this.crowd(.8,1)}else{this.at('pick',e,d,.9,90,b,.8);if(e.team===0)this.play('pick',.35,0,1.2);else this.play('round1',.16,0,1.1)}break;
    case'drop':this.at('clang',e,d,.9,80,b,1.5);if(e.by===p){this.play('break',.6,0,1.2);this.play('pick',.6,0,.8);this.crowd(.7,1)}break;
    case'pass':this.at('swoosh',e,d,.8,60,b,.8);this.at('pick',e,d,.5,60,b,1.4);break;case'clink':this.at('clang',e,d,Math.min(.8,e.v*.08),50,b,1.7);break;
    case'sec':{const left=s.need-e.n;if(e.u===p)this.play('pick',left<=6?.38:.15,0,left<=6?1.5+.05*(6-left):1.25);else if(left<=6)this.play('step',.55,0,1.5);if(left>0&&left<=5){/* the last five: a drum under every second, and the stands wake up */this.play('thud',.34+.05*(5-left),0,.8+.05*(5-left));if(left===5)this.crowd(.6,1)}break}
    case'beat':{const v=e.v,me=v===p;if(me){this.sq=0;this.squawk(.9,.95);this.cr=this.c.currentTime+3}else if(v.team===0)this.at('hen',v.m,d,.7,40,b,1.3);else this.at('xhurt',v.m,d,e.a===p?1:.6,40,b);if(e.a===p){this.play('hitbig',.9,0,.85);this.crowd(.75,1);if(!v.gd)this.crow(.6,1,1.08)}if(me||e.a===p||d<(v.gd?16:46))setTimeout(()=>this.cry(v.m.k,v.m,d,me,b,.9),420);break}
    case'back':if(e.u===p){this.cry(e.m.k,e.m,0,1,b,.7);this.play('round0',.25,0,1.3)}break;
    /* up on a stage, and off a tent's roof */case'bound':this.at(e.b.k==='trex'?'growl':'swoosh',e.b,d,.8,40,b,.8);break;case'hopf':this.at('swoosh',e,d,.3,22,b,1.2);break;case'boing':{const m=e.b?.u===p;m?this.play('heavy',.6,0,1.7):this.at('heavy',e,d,.5,40,b,1.7);if(m)this.squawk(.7,1.5);break}
    case'hop':e.b.u===p?this.play('swoosh',.22,0,.8):0;break;
    case'hoop':{const m=e.u===p,v=m?1:Math.max(0,1-d/80)*.5;this.play('parry',.5*v,0,1.5);this.play('pick',.8*v,0,1.5);this.play('round0',.35*v,0,1.35);if(m)this.crowd(.7,.8);break}case'hoopon':if(e.team===0)this.play('pick',.28,0,1.9);break;case'lay':if(e.u===p)this.play('hen',.55,0,1.35);this.at('pick',e,d,.5,40,b,.7);break;case'tailup':this.at('growl',e.b,d,.9,50,b,.9);break;case'tail':this.at('swoosh',e.b,d,1,50,b,.6);this.at('hitbig',e.b,d,.6,50,b,.8);break;case'egg':this.at('thud',e,d,.5,40,b,1.5);break;case'burst':this.at('boom',e,d,.9,90,b,1.35);this.at('break',e,d,.8,60,b,1.4);break;case'claw':if(e.u===p){this.cr=0;this.crow(.8,1,1.1);this.play('hitbig',.6,0,1);this.crowd(1,1.2)}break;
    case'corn':this.play('pick',.5,0,.7);break;case'cornland':this.at('boom',e,d,.6,70,b,1.3);break;case'eat':{const k=e.b.k,m=e.u===p,v=m?1:Math.max(0,1-d/90);this.play(k==='trex'?'roar':k==='boar'?'growl':'hen',.9*v,0,k==='chicken'?.5:.75);this.play('boom',.6*v,0,.9);if(m){this.play('round0',.4,0,.9);this.crowd(.7,1)}break}case'shrink':if(e.u===p)this.play('hen',.4,0,1.35);else this.at('thud',e.b,d,.5,40,b,1.3);break;
    case'fly':if(e.u===p){this.play('flap',.6,0,1);this.play('hen',.5,0,1.15)}break;case'wbeat':if(e.u===p)this.play('flap',.42,0,e.b.wing<.3?1.25:1.08);break;
    case'tired':if(e.u===p)this.play('hen',.5,0,1.2);break;case'pluck':if(e.u===p)this.play('hen',.5,0,1.1);break;case'leaves':if(e.b.u===p)this.play('swoosh',.35,0,.6);break;
    case'thud':if(!e.b){this.at('fall',e,d,.6,36,b);break}if(e.b.u===p){this.play('thud',Math.min(.8,.15+e.f*.05));/* he stands on top of something: that calls for a crow */if(perchAt(p.m.x,p.m.z,p.m.y)&&s.t>(this.tp||0)){this.tp=s.t+7;this.crow(.7,0,1.05)}}else this.at('thud',e.b,d,Math.min(.8,.1+e.f*.05),30,b);break;
    case'bonk':{const v=Math.min(.9,.2+e.f*.04),m=e.b?.u===p||e.b2?.u===p;m?this.play(e.m==='body'?'hit':'heavy',v):this.at(e.m==='body'?'hit':'heavy',e,d,v,30,b);break}
    case'special':{const m=e.u===p;this.cry(e.b.k,e.b,d,m,b);const X={flap:['flap',.8,1],rage:['growl',.8,1.1],bite:['growl',.5,.9],dash:['whiz',.9,1],butt:['swoosh',.7,.7],shell:['block',.8,.6],neigh:['heavy',.9,.62],tongue:['slurp',1,1.25]}[e.k];if(X)m?this.play(X[0],X[1],0,X[2]):this.at(X[0],e.b,d,X[1],44,b,X[2]);if(m)this.play('boom',.5,0,1.2);break}
    case'stomp':this.play('boom',e.r>4?.8:.5,0,e.r>4?.95:1.3);break;case'hop2':if(e.b.u===p)this.play('swoosh',.5,0,1.2);break;
    case'butt':e.u===p?(this.play('hitbig',1,0,.8),this.play('heavy',.8,0,.9),this.crowd(.5,1)):0;break;case'lick':this.play('pick',.5,0,.7);break;case'goo':this.at('slurp',e,d,.35,22,b,1.3);break;
    case'bolt':this.at('break',e,d,.9,60,b,1.5);this.at('boom',e,d,.8,70,b,1.5);break;case'quake':this.play('boom',.8,0,1.15);break;case'bubble':this.play('parry',.8,0,1.5);this.play('break',.6,0,1.6);break;case'spike':this.play('clang',.55,0,1.3);break;
    case'works':for(let i=0;i<3;i++)setTimeout(()=>this.play('fw',.55,R()-.5),i*170);this.crowd(.8,1);break;case'mag':this.play('pick',.3,0,1.7);break;case'burn':this.at('whiz',e,d,.25,26,b,.6);break;
    case'ram':e.pl?this.play('hitbig',.6,0,.9):this.at('hitbig',e,d,.5,44,b,.8);break;
    case'snap':if(e.v){e.u===p||e.v===p?(this.play('heavy',.9,0,.7),this.play('growl',.7)):this.at('heavy',e.b,d,.9,44,b,.7)}break;
    case'over':this.play(e.win?'round0':'round1',.8,0,e.win?1.1:.85);if(e.win)setTimeout(()=>{this.cr=0;this.crow(.85,0)},900);this.crowd(.9,1);if(e.win)for(let i=0;i<4;i++)setTimeout(()=>this.play('fw',.5,R()-.5),700+i*520);this.mood('res');break}}
  tread(m,d,b){if(!this.c)return;const k=m.u===b.sim.p;if(k)this.play('thud',.34,0,.75);else this.at('thud',m,d,.75,60,b,.7)}
  // feet: one beat for every foot that comes down
  frame(s,b,dt){if(!this.c)return;const p=s.p,c=b.gfx.cam.position;for(const m of s.beasts){if(m.off)continue;const v=m.vw,f=FOOT[m.k];if(!v||!f[0])continue;const four=FOUR[m.k],n=Math.floor(v.ph*2);if(n===m.fn||m.air){m.fn=n;continue}m.fn=n;if(Math.abs(m.v)<1.2)continue;const d=Math.hypot(m.x-c.x,m.z-c.z),k=Math.min(1,.45+Math.abs(m.v)/16)*f[0];if(m.u===p){this.play('step',k*.62,0,f[1]);if(four)setTimeout(()=>this.play('step',k*.4,0,f[1]*1.06),62);if(m.k==='trex')this.play('thud',k*.16,0,1.4)}else if(d<24)this.at('step',m,d,k*.9,24,b,f[1])}
    // chickens talk all the time: his own every few seconds, sooner when he is chased or flies, and his guards about him
    {const t=this.c.currentTime;if(p.st==='ride'&&!s.over){if(t>this.ck){const w=s.cr.by===p,f=p.m.air&&p.m.wing<.98,k=p.m.k,c=CRY[k];if(this.ck&&k!=='horse')this.play(c[0],(w?.42:.32)*(k==='trex'?.55:c[1]/.7),0,((f?1.25:w?1.08:.92)+Math.random()*.16)*(k==='chicken'?1:c[2]));this.ck=t+((f?1:w?1.7:2.8)+Math.random()*(w?1.8:3.2))*(k==='chicken'?1:2)}
      if(t>this.cg){let q=null,n=0;for(const m of s.beasts){if(m.off||m.u===p||m.k!=='chicken')continue;const d=Math.hypot(m.x-c.x,m.z-c.z);if(d<26&&Math.random()<1/++n)q=m}if(q)this.at('hen',q,Math.hypot(q.x-c.x,q.z-c.z),.55,34,b,1.15+Math.random()*.3);this.cg=t+1+Math.random()*1.6}}}
    // wind of the ride
    const w=p.st==='ride'?Math.max(0,Math.hypot(p.m.vx,p.m.vz)-6)/16:0;if(Math.abs(w-(this.wv||0))>.05){this.wv=w;this.air?.to((this.sky==='frost'?.14:.04)+w*.36,.25)}
    const last=Math.max(...s.T)>s.need-10&&!s.over;if(last!==this.lf){this.lf=last;if(!s.over)this.mood(last?'end':'fight')}}
}
