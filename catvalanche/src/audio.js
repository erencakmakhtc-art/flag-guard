import MAP from './sndmap.json';
const TR=['chase','neon','snow','chase','metro'],GAP={meow:.085,tock:.05,thud:.07,smash:.09,splash:.09,crash:.12,boing:.15,join:.18,bark:.2,creak:.8,wow:.2},VOL={meow:.5,join:.5,bark:.85,boom:1,crash:.75,tock:.5,thud:.6,smash:.45,click:.5,combo:.55,power:.6,splash:.35,creak:.7,fall:.8,win:.85,tada:.7,lose:.7,wow:.35,boing:.55,zoom:.8,box:.75,bonk:.8,gold:.8,newcat:.8,catch:.7,whine:.7};
export class Snd{
  constructor(s){this.s=s;this.last={};this.cur=null;this.want=null;this.lv=.3;this.buf={};this.n=0}
  start(){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=this.c=new C();this.out=c.createDynamicsCompressor();this.out.threshold.value=-14;this.out.ratio.value=5;this.out.connect(c.destination);this.fx=c.createGain();this.fx.connect(this.out);this.mu=c.createGain();this.mu.connect(this.out);this.apply();
    this.get('fx');if(this.want)this.world(this.want.i);
  }
  async get(n){if(this.buf[n])return this.buf[n];return this.buf[n]=(async()=>{try{const a=await(await fetch('snd/'+n+'.m4a')).arrayBuffer();const b=await new Promise((r,j)=>this.c.decodeAudioData(a,r,j));this.buf['_'+n]=b;return b}catch(e){return null}})()}
  unlock(){if(!this.c)this.start();if(this.c&&this.c.state!=='running'&&!this.asleep)this.c.resume().catch(()=>{})}
  apply(){if(!this.c)return;const t=this.c.currentTime;this.fx.gain.setTargetAtTime(this.s.sfx?.9:0,t,.03);this.mu.gain.setTargetAtTime(this.s.mus?.5:0,t,.08)}
  sleep(v){this.asleep=v;if(this.c){if(v)this.c.suspend().catch(()=>{});else this.c.resume().catch(()=>{})}}
  play(n,v=1,p){const b=this.buf._fx,l=MAP.fx[n];if(!b||!l||!this.s.sfx)return;const c=this.c,t=c.currentTime;if(t-(this.last[n]||-9)<(GAP[n]||.03)||this.n>22)return;this.last[n]=t;const q=l[Math.random()*l.length|0],s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=(p||1)*(n==='meow'?.92+Math.random()*.42:GAP[n]?.92+Math.random()*.18:1);g.gain.value=v*(VOL[n]??.7);s.connect(g);g.connect(this.fx);s.start(t,q[0],q[1]);this.n++;s.onended=()=>{this.n--;g.disconnect()}}
  // two layers of the same tune: the second one comes in as the herd grows
  async world(i){this.want={i};if(!this.c)return;const n=TR[i%TR.length];if(this.cur&&this.cur.n===n)return;const old=this.cur;const me=this.cur={n};const [a,b]=await Promise.all([this.get(n+'_a'),this.get(n+'_b')]);if(this.cur!==me||!a||!b)return;
    const c=this.c,t=c.currentTime+.06;if(old&&old.g){old.g.gain.setTargetAtTime(0,t,.25);setTimeout(()=>{try{old.a.stop();old.b.stop()}catch(e){}},1500)}
    me.g=c.createGain();me.g.gain.value=1;me.g.connect(this.mu);const mk=(buf,v)=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=buf;s.loop=true;s.loopStart=.1;s.loopEnd=.1+MAP[n];g.gain.value=v;s.connect(g);g.connect(me.g);s.start(t,.1);return[s,g]};[me.a,me.ga]=mk(a,1);[me.b,me.gb]=mk(b,0)}
  level(v,h,low){if(!this.c)return;const t=this.c.currentTime;if(this.cur&&this.cur.gb&&Math.abs(v-this.lv)>.03){this.lv=v;this.cur.gb.gain.setTargetAtTime(Math.max(0,v-.12)*1.05,t,.6);this.cur.ga.gain.setTargetAtTime(1-.35*v,t,.6)}
    if(low&&t-(this.tk||0)>1){this.tk=t;this.play('tick',.8)}if(this.s.sfx&&v>.1&&t>(this.nm||0)){this.nm=t+.7+Math.random()*2.2;this.play('meow',.28)}}
}
