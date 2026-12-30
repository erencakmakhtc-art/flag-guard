// Sound: recorded takes only (sfx/, see LICENSES.txt). MIX: a need without a take of its own is built from others, [name, volume, rate, delay].
const SET={swoosh:4,heavy:3,hit:5,hitbig:4,axhit:3,clang:3,fall:4,step:2,pick:3,dodge:2,d_roar:2,d_flap:3,d_boom:2,thud:2,coin:3};
const ONE=['break0','break2','charge1','round0','round1','swap0','xhurt0','xhurt2','xhurt3','hurt0','shatter0','d_l_fire','d_crack','d_rumble','baa','splash','l_wind','win','chest','quest','music0'];
const MIX={
  pull:[['charge1',.7,.62],['step0',.5,.6]],
  launch:[['axhit2',1,.5],['hitbig0',.9,.55,.03],['fall1',.9,.6,.06],['heavy1',1.2,.55,.10]],
  gust:[['heavy',1,.42]],
  boing:[['fall1',.8,1.25],['swoosh2',.6,.8,.03]],tent:[['heavy0',.9,.62],['swoosh1',.8,.6,.04],['step0',.7,.7]],belly:[['hitbig1',.8,.5],['fall0',1,.55],['heavy2',.9,.5,.05]],
  earth:[['fall',.9,.72],['thud',.8,.9]],
  wood:[['axhit',.8,.55],['fall',.6,.85],['break0',.35,.9]],stone:[['hitbig',.6,.55],['thud',.9,.8],['break0',.35,.7]],ice:[['shatter0',.8,.9],['break0',.4,1.3]],metal:[['clang',.9,.7],['hitbig',.6,.6]],hay:[['heavy',.6,.7],['dodge',.8,.6]],
  crash:[['d_boom',1,.8],['break2',.9,.6],['d_crack',.9,.7,.04],['d_rumble',.9,.9,.1],['fall2',.9,.5,.15]],
  slamwall:[['hitbig0',1,.55],['fall1',1,.6],['clang1',.6,.6],['thud0',1,.6,.04]],
  cave:[['d_rumble',.8,1],['thud',.8,.7,.15],['fall',.7,.6,.3]],
  boom:[['d_boom',1,1.05],['fall1',.7,.55]],rocket:[['d_boom0',.7,1.5],['heavy0',1,.6],['d_l_fire',.0,1]],
  grab:[['swap0',.6,.8],['d_flap',1,.8],['heavy1',.7,.7]],
  coins:[['coin',.55,1]],buy:[['coin1',.6,.9],['swap0',.45,.8,.06],['axhit1',.25,.9,.16]],tick:[['pick1',.3,1.7]],no:[['step0',.6,.7]],horn:[['round0',1,1]],hornDn:[['round1',1,.72]],
  record:[['round0',.8,1.12]]};
export class Audio2{
  constructor(){this.b={};this.on=false;this.vs=.8;this.vm=.6;this.last={};this.n=0;this.ut=-1e9;this.cd={}}
  // The takes are fetched and decoded while the game loads, before any click: a browser only refuses to play without one.
  warm(){if(this.wm)return this.wm;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let d=null;try{d=O&&new O(1,1,44100)}catch{}
    const get=async n=>{if(this.b[n])return;try{const a=await(await fetch('sfx/'+n+'.m4a'+(window.__ver||''))).arrayBuffer(),k=this.c||d;if(k)this.b[n]=await new Promise((o,x)=>{const r=k.decodeAudioData(a,o,x);r?.then?.(o,x)});if(n==='music0')this.music();if(n==='d_l_fire'||n==='l_wind')this.beds()}catch{}};
    const F=['axhit2','hitbig0','fall1','heavy1','charge1','step0','swoosh1','swoosh2','heavy0','coin0','coin1','coin2','thud0','fall0','fall2','break0'],L=[];for(const k in SET)for(let i=0;i<SET[k];i++)L.push(k+i);const rest=[...L,...ONE].filter(n=>!F.includes(n));
    const all=async A=>{let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<A.length)await get(A[i++])}))};this.wm=all(F);this.wm.then(()=>all(['music0','l_wind',...rest.filter(n=>n!=='music0'&&n!=='l_wind')]));return this.wm}
  unlock(){this.ut=performance.now();if(this.c){if(this.c.state!=='running')this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.master=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;k.attack.value=.004;k.release.value=.18;this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(k);this.mus.connect(k);k.connect(this.master);this.master.connect(c.destination);this.vol(1);this.warm();c.resume();this.music();this.beds()}
  vol(now){if(!this.c)return;const t=this.c.currentTime,S=(g,v,k)=>now?g.gain.value=v:g.gain.setTargetAtTime(v,t,k);S(this.sfx,this.vs*.9,.05);S(this.mus,this.vm*.36,.1);S(this.master,this.mute?0:1,.05)}
  loop(n,v=0){if(!this.b[n])return null;const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;g.gain.value=v;s.connect(g);return{s,g,to:(x,k=.2)=>g.gain.setTargetAtTime(x,this.c.currentTime,k)}}
  music(){if(this.ms||!this.c||!this.b.music0)return;const m=this.ms=this.loop('music0',0);if(m){m.s.loopEnd=56;m.g.connect(this.mus);m.s.start();m.to(.8,.3)}}
  // two beds under everything: the rush of air and the burning of a rocket
  beds(){if(!this.c)return;if(!this.wd&&this.b.l_wind){this.wd=this.loop('l_wind',0);this.wd.g.connect(this.sfx);this.wd.s.start(0,Math.random()*4)}if(!this.fr&&this.b.d_l_fire){this.fr=this.loop('d_l_fire',0);this.fr.g.connect(this.sfx);this.fr.s.start(0,Math.random()*2)}}
  play(n,v=1,pan=0,rate=1,far=0){const c=this.c;if(!c||this.mute||(c.state!=='running'&&performance.now()-this.ut>900))return;if(MIX[n]){for(const[m,q,r,w]of MIX[n])if(q)w?setTimeout(()=>this.play(m,v*q,pan,rate*r,far),w*1000/rate):this.play(m,v*q,pan,rate*r,far);return}let k=n;if(SET[n]){let i;do i=Math.random()*SET[n]|0;while(SET[n]>1&&i===this.last[n]);this.last[n]=i;k=n+i}const b=this.b[k];if(!b||this.n>26&&v<.5)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate*(.95+Math.random()*.1);g.gain.value=v;let o=g;if(far>.15){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=9000*(1-far)+500;g.connect(f);o=f}if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));o.connect(p);o=p}s.connect(g);o.connect(this.sfx);this.n++;s.onended=()=>{this.n--;s.disconnect();g.disconnect();o.disconnect()};s.start()}
  // the same sound twice within a moment is heard once
  one(k,gap,n,...a){const t=performance.now();if(t-(this.cd[k]||-1e9)<gap*1000)return;this.cd[k]=t;this.play(n,...a)}
  at(n,e,d,k){if(!this.c||d>130)return;const q=1-d/130,f=Math.min(.9,d/120);if(n==='thud'){const v=Math.min(1,.18+e.vol*.10)*q*q;if(v>.06)this.one('th',.045,k==='wood'?'fall':k==='ice'?'shatter0':k==='hay'?'dodge':'thud',v,0,k==='wood'?1:.9,f)}else this.one('cv',.3,'cave',(.5+Math.min(.6,e.n*.01))*q,0,1,f)}
  ui(n,v=.5){this.unlock();this.play(n,v)}
  ev(e,F){if(!this.c)return;const R=Math.random,h=F.s.h;switch(e.t){
    case'pull':this.play('pull',.8);break;case'throw':this.play('launch',1);if(e.q===3)this.play('horn',.35,0,1.1);break;
    case'dive':this.one('dv',.12,'swoosh',.55,0,.8);break;case'hop':this.play('boing',.7,0,1.2);break;case'rocket':this.play('rocket',1);break;
    case'coin':this.one('co',.03,'coins',.8,0,.9+.05*Math.min(8,e.i||0));break;
    case'combo':this.play('pick',.35,0,.9+Math.min(12,e.n)*.04);break;
    case'boing':{const k=e.k;if(k==='sheep')this.play('boing',.6);else if(k==='tent'||k==='balloon')this.play('tent',e.d?1:.6);else if(k==='giant'){this.play('belly',1);this.play('xhurt2',.35,0,.62)}else if(k==='skull')this.play('wood',.7,0,.7);else this.play(k==='raft'?'wood':'boing',e.d?.9:.55);break}
    case'baa':this.one('ba',.16,'baa',.55,0,.85+R()*.4);break;case'man':this.one('mn',.07,'hit',.6,0,.9);if(R()<.22)this.one('mg',.3,'xhurt'+[0,2,3][R()*3|0],.3);break;
    case'break':{const v=Math.min(1,.4+e.w*.07);this.one('br'+e.snd,.06,e.snd||'stone',v);break}
    case'wallhit':this.play(e.br?'crash':'slamwall',1);if(e.br)this.play('horn',.55,0,1.05);break;case'ramhit':this.play('pick',.6,0,e.q===3?1.5:1.1);break;case'ram':this.play('gust',.7,0,1.2);break;
    case'earth':this.play('earth',Math.min(1,.35+e.v*.02));if(e.v>30)this.one('ou',1.2,'clang',.35,0,.7);break;case'thud':this.one('td',.1,'thud',.3);break;
    case'skip':this.play('splash',.5,0,1.4);break;case'plunge':this.play('splash',1);break;case'lava':this.play('boom',.6,0,1.3);this.play('hurt0',.4,0,1.1);break;
    case'boom':this.play('boom',1);break;case'pop':this.play('shatter0',.3,0,1.6);break;case'fling':this.play('launch',.8,0,1.15);break;case'hay':this.play('hay',.8);break;
    case'grab':this.play('grab',1);this.play('d_roar',.8,0,1.05);break;case'let':this.play('swoosh',.8,0,.7);break;case'splat':this.play('hurt0',.45,0,.9);break;
    case'win':this.play('win',.9);this.play('cave',1);break;case'best':this.play('record',.7);break}}
  frame(F,dt){if(!this.c)return;const s=F.s,h=s.h,v=Math.hypot(h.vx,h.vy),fly=s.gone&&!s.over&&!F.pause;if(!this.wd||!this.fr)this.beds();this.wd?.to(fly?Math.min(1,.12+v/95)*(h.st==='skid'?.4:1):.05,.15);if(this.wd)this.wd.s.playbackRate.setTargetAtTime(.8+Math.min(.9,v/90),this.c.currentTime,.2);this.fr?.to(fly&&(h.rt>0||h.fire>.1||h.burn>0)?.8:0,.08);
    for(const e of s.E)if(e.k==='dragon'&&Math.abs(e.x-h.x)<70){this.fp=(this.fp||0)-dt*(e.used?1.5:.9);if(this.fp<0){this.fp=.72;this.play('d_flap',e.used?.7:.4*(1-Math.abs(e.x-h.x)/80))}break}
    if(!this.ms){this.music();return}this.ms.to(F.s.over?.55:.8,.6)}
  calm(){this.wd?.to(.03);this.fr?.to(0);this.ms?.to(.7)}
}
