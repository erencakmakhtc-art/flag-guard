// Sound: the takes of build/sounds.py, placed by distance and side. A shot far away is another take, not a quieter one.
import {wrap} from './sim.js';
const SET={s_rifle:3,s_smg:3,s_shotgun:2,s_sniper:2,s_pistol:3,far:3,farbig:2,shell:2,case:3,i_stone:3,i_dirt:3,i_wood:2,i_metal:2,i_glass:2,i_water:2,body:2,whiz:3,st_dirt:4,st_stone:4,st_snow:3,st_water:3,clink:2,boom:2,crash:2};
const ONE=['magout','magin','rack','bolt','pump','draw','dry','pin','toss','hitm','headm','killm','hurt','heart','jump','land','slide','fall','boomfar','roar0','roar1','flap','fire','air','theme','go','win','lose','beep','lead','lost','ui','pickup','ready','engine','breath','nitro','kick','spring'];
const GR={stone:'i_stone',rock:'i_stone',bone:'i_wood',wood:'i_wood',sand:'i_dirt',dirt:'i_dirt',grass:'i_dirt',snow:'i_dirt',ash:'i_dirt',cloth:'i_dirt',metal:'i_metal',glass:'i_glass',water:'i_water'},ST={stone:'st_stone',rock:'st_stone',bone:'st_stone',wood:'st_stone',metal:'st_stone',snow:'st_snow',water:'st_water'};
export class Audio2{
  constructor(){this.b={};this.vs=.8;this.vm=.6;this.last={};this.n=0;this.ut=-1e9;this.lt={}}
  // fetched and decoded while the game loads, before any click: a browser only refuses to play without one
  warm(){if(this.wm)return this.wm;const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let d=null;try{d=O&&new O(1,1,44100)}catch{}
    const get=async n=>{if(this.b[n])return;try{const a=await(await fetch('sfx/'+n+'.m4a'+(window.__ver||''))).arrayBuffer(),k=this.c||d;if(k)this.b[n]=await new Promise((o,x)=>{const r=k.decodeAudioData(a,o,x);r?.then?.(o,x)});if(n==='theme'||n==='air')this.beds()}catch{}};
    const L=[];for(const k in SET)for(let i=0;i<SET[k];i++)L.push(k+i);const F=L.filter(n=>/^(s_|far|body|i_st|i_di|st_d)/.test(n)).concat(['magout','magin','rack','hitm','headm','killm','go','draw']),rest=[...L,...ONE].filter(n=>!F.includes(n));
    const all=async A=>{let i=0;await Promise.all(Array.from({length:8},async()=>{while(i<A.length)await get(A[i++])}))};this.wm=all(F);this.wm.then(()=>all(['air','theme',...rest.filter(n=>n!=='theme'&&n!=='air')]));return this.wm}
  unlock(){this.ut=performance.now();if(this.c){if(this.c.state!=='running')this.c.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A();this.master=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-13;k.ratio.value=6;k.attack.value=.002;k.release.value=.16;this.sfx=c.createGain();this.mus=c.createGain();this.sfx.connect(k);this.mus.connect(k);k.connect(this.master);this.master.connect(c.destination);this.vol(1);this.warm();c.resume();this.beds()}
  vol(now){if(!this.c)return;const t=this.c.currentTime,S=(g,v,k)=>now?g.gain.value=v:g.gain.setTargetAtTime(v,t,k);S(this.sfx,this.vs*.95,.05);S(this.mus,this.vm*.5,.1);S(this.master,this.mute?0:1,.05)}
  bed(n,out,v){const s=this.c.createBufferSource(),g=this.c.createGain();s.buffer=this.b[n];s.loop=true;/* AAC puts a breath of silence at both ends */const d=s.buffer.duration;if(d>5){s.loopStart=.03;s.loopEnd=d-.03}g.gain.value=v;s.connect(g);g.connect(out);s.start();return{s,g,to:(x,k=.4)=>g.gain.setTargetAtTime(x,this.c.currentTime,k)}}
  // a loop with an exact period: the turn of an engine, a dragon's breath
  hum(n){if(!this.b[n])return null;const c=this.c,s=c.createBufferSource(),g=c.createGain(),p=c.createStereoPanner?.();s.buffer=this.b[n];s.loop=true;s.loopStart=.25;s.loopEnd=2.25;g.gain.value=0;s.connect(g);if(p){g.connect(p);p.connect(this.sfx)}else g.connect(this.sfx);s.start();let was=0;return{get was(){return was},to:(v,r=1,q=0)=>{const t=c.currentTime;if(v<.004&&was<.004)return;was=v;g.gain.setTargetAtTime(v,t,.06);s.playbackRate.setTargetAtTime(r,t,.07);p?.pan.setTargetAtTime(Math.max(-.8,Math.min(.8,q)),t,.08)}}}
  // nothing goes on humming in a menu or while the match is held
  hush(){for(const k in this.hm2)this.hm2[k]?.to(0,.7,0);this.fb?.to(0,.08);this.fv=0;if(this.wv){this.wv=0;this.ab?.to(this.md==='menu'?.12:.30,.2)}}
  // the two motorbikes that matter: the own one and the nearest other; breath and wind of a flight
  motors(s,b,dt){const p=s.p,c=b.gfx.cam.position,L=this.hm2=this.hm2||{};const own=p.st==='alive'&&p.ride?.k==='bike'?p.ride:null;let o=null,od=52;for(const r of s.rides)if(r.k==='bike'&&r.drv&&r!==own){const d=Math.hypot(r.x-c.x,r.z-c.z);if(d<od){od=d;o=r}}const S=(k,n,v,r,q)=>{const h=L[k]||(v>.004?L[k]=this.hum(n):null);h?.to(v,r,q)};
    const rate=r=>{const v=Math.abs(r.v),g=v<8?v/8:v<14.5?(v-8)/6.5*.55+.42:(v-14.5)/10*.55+.55;/* three gears */r.rv=(r.rv||0)+(g-(r.rv||0))*Math.min(1,dt*7);return .62+r.rv*.78+(r.boost?.16:0)+(r.grounded?0:.12)};const k=s.over?Math.max(0,.45-s.over.t*.12):1;if((this.mt=(this.mt||0)+dt)<.045)return;dt=this.mt;this.mt=0;
    S('own','engine',own?(.30+Math.min(.16,Math.abs(own.v)*.010)+(own.boost?.08:0))*k:0,own?rate(own):.7,0);S('oth','engine',o?.42*(1-od/52)**2*k:0,o?rate(o):.7,o?this.side(o,b)*Math.min(1,od/5):0);
    let B=0,bq=0;for(const r of s.rides)if(r.breath){const d=Math.hypot(r.x-c.x,r.z-c.z),v=Math.max(0,1-d/70);if(v>B){B=v;bq=r.drv===p?0:this.side(r,b)*.7}}S('br','breath',B*B*.85,1,bq);
    const w=p.st==='alive'?p.ride?Math.min(1,Math.abs(p.ride.v)/24):p.chute?.5:0:0;if(this.md!=='menu'&&Math.abs(w-(this.wv||0))>.04){this.wv=w;this.ab?.to(.30+w*.85,.3)}}
  beds(){if(!this.c)return;if(!this.ab&&this.b.air)this.ab=this.bed('air',this.sfx,0);if(!this.mb&&this.b.theme)this.mb=this.bed('theme',this.mus,0);this.mood(this.md||'menu')}
  // music belongs to the menu; in the match there is wind, and the drums come back for the last few points
  mood(m){this.md=m;this.mb?.to(m==='menu'?.8:m==='end'?.42:0,m==='menu'?.5:.9);this.ab?.to(m==='menu'?.12:.30,.6)}
  play(n,v=1,pan=0,rate=1,far=0){const c=this.c;if(!c||this.mute||!(v>=.012)||(c.state!=='running'&&performance.now()-this.ut>900))return;let k=n;if(SET[n]){let i;do i=Math.random()*SET[n]|0;while(SET[n]>1&&i===this.last[n]);this.last[n]=i;k=n+i}const b=this.b[k];if(!b||this.n>30&&v<.4)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate*(.96+Math.random()*.08);g.gain.value=v;let o=g;if(far>.12){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=11000*Math.pow(1-far,1.7)+420;g.connect(f);o=f}if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));o.connect(p);o=p}s.connect(g);o.connect(this.sfx);this.n++;s.onended=()=>{this.n--;s.disconnect();g.disconnect();o.disconnect()};s.start()}
  side(e,b){const c=b.gfx.cam;return Math.sin(-wrap(Math.atan2(e.x-c.position.x,e.z-c.position.z)-(c.rotation.y-Math.PI)))}
  at(n,e,d,v,D,b,rate=1){if(d>D)return;const k=1-d/D;this.play(n,v*k*k,this.side(e,b)*Math.min(1,d/3)*.8,rate,Math.min(.85,d/D))}
  ui(n='ui',v=.5){this.unlock();this.play(n,v)}
  ev(e,d,s,b){if(!this.c)return;const p=s.p,mine=e.u===p,R=Math.random;switch(e.t){
    case'shot':{const g=e.gun,big=g==='sniper'||g==='shotgun';if(mine){this.play('s_'+g,g==='shotgun'||g==='sniper'?1:g==='rifle'?.80:.72);break}// others: the near take fades into the far one
      if(d<38)this.play('s_'+g,(1-d/38)**1.6*.85,this.side(e,b)*Math.min(1,d/4)*.8,.98,Math.min(.75,d/44));if(d>13)this.play(big?'farbig':'far',Math.min(1,(d-13)/16)*Math.max(.05,1-d/150)*(big?.75:.48),this.side(e,b)*.6,1,Math.min(.55,d/170));break}
    case'tr':if(e.hit===1&&d<32){const k=e.gun==='shotgun'?.35:1;if(e.gun==='shotgun'&&R()<.7)break;this.at(GR[e.m]||'i_dirt',e,d,.8*k,32,b)}else if(e.hit===2&&e.u!==p&&d<24)this.at('body',e,d,.45,24,b);break;
    case'hitm':if(e.kill){this.play('killm',1);if(e.head)this.play('headm',.95)}else if(e.head)this.play('headm',1.1);else if(performance.now()-(this.hm||0)>40){this.hm=performance.now();this.play('hitm',1.3,0,.96+Math.min(.2,e.d*.002))}break;
    case'phurt':this.play('hurt',.5+Math.min(.4,e.d*.01));this.play('body',.6);break;
    case'whiz':if(performance.now()-(this.wz||0)>90){this.wz=performance.now();this.at('whiz',e,Math.max(1,d),.95,10,b)}break;
    case'snd':{const v={magout:.55,magin:.62,rack:.6,bolt:.62,pump:.75,shell:.6,draw:.5,dry:.5,pin:.55}[e.k]||.5;if(mine)this.play(e.k,v);else this.at(e.k,{x:e.u.x,z:e.u.z},Math.hypot(e.u.x-b.gfx.cam.position.x,e.u.z-b.gfx.cam.position.z),v*.7,13,b);break}
    case'step':{const n=ST[e.m]||'st_dirt';if(mine)this.play(n,e.cr?.10:e.run?.34:.22);else this.at(n,e,d,e.u.team!==p.team?(e.cr?.12:e.run?1.05:.6):.16,e.u.team!==p.team?19:10,b);break}
    case'case':this.play('case',.10+R()*.08,.3);break;
    case'jump':if(mine)this.play('jump',.3);break;case'land':if(mine)this.play('land',Math.min(.7,.15+e.v*.04));else this.at('land',e,d,.4,14,b);break;case'slide':this.play('slide',.6);break;
    case'toss':mine?this.play('toss',.5):this.at('toss',e,d,.5,18,b);break;case'clink':this.at('clink',e,d,.7*Math.min(1,e.v/5),26,b);break;
    case'boom':if(d<45)this.at('boom',e,d,1.25,70,b);if(d>22)this.play('boomfar',Math.max(.15,1-d/130)*.8,this.side(e,b)*.5);break;
    case'kill':this.at('fall',e,d,e.v===p?.9:.5,26,b);break;
    case'go':this.play('go',.8);break;case'over':setTimeout(()=>{this.play(e.win===p.team?'win':'lose',.95)},500);this.mood('menu');break;
    case'mount':if(e.r.k==='bike')mine?this.play('kick',.8):this.at('kick',e,d,.6,34,b);else mine?this.play('roar1',.9):this.at('roar1',e,d,.9,90,b);break;case'leave':if(mine)this.play('slide',.35);break;
    case'crash':case'ram':{const q=Math.min(1,.35+(e.t==='ram'?e.s:e.v)*.03);e.r.drv===p?this.play('crash',q):this.at('crash',e,d,q,40,b);break}case'bland':e.r.drv===p?this.play('spring',Math.min(.8,.2+e.v*.05)):this.at('spring',e,d,.5,24,b);break;case'hop':if(e.r.drv===p)this.play('jump',.4);break;case'nitro':e.r.drv===p?this.play('nitro',.7):this.at('nitro',e,d,.6,40,b);break;
    case'breathe':this.at('roar1',e,d,.55,80,b,.9);break;case'down':this.at('roar0',e,Math.min(d,60),1.1,120,b,.85);break;case'fell':this.at('boom',e,Math.min(d,50),.9,90,b);break;case'tired':if(mine)this.play('roar1',.5,0,.7);break;
    case'roar':this.play('roar0',1);break;case'dbreath':this.play('roar1',.8,0,.8);break;case'flap':this.at('flap',e,d,1,80,b);break;case'ready':this.play('ready',.8);break;case'bell':this.play(e.good?'lead':'lost',.5);break;case'beep':this.play('beep',.4);break}}
  frame(s,b,dt){if(!this.c)return;const p=s.p;this.motors(s,b,dt);if(p.st==='alive'&&p.hp<34){this.ht=(this.ht||0)-dt;if(this.ht<=0){this.ht=.95;this.play('heart',.75*(1-p.hp/50))}}
    // the bed of the dragon's fire
    let f=0;if(!s.over)for(const q of s.fires)f=Math.max(f,1-Math.hypot(q.x-b.gfx.cam.position.x,q.z-b.gfx.cam.position.z)/40);if(f>0&&!this.fb&&this.b.fire)this.fb=this.bed('fire',this.sfx,0);if(this.fb&&Math.abs((this.fv||0)-f)>.03){this.fv=f;this.fb.to(Math.max(0,f)*.8,.12)}
    const last=Math.max(...s.score)>=s.goal-5&&!s.over;if(last!==this.lastF){this.lastF=last;if(!s.over)this.mood(last?'end':'fight')}}
}
