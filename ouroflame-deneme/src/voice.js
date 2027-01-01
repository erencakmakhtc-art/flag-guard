// The dragon you ride has a voice of its own, deeper and closer than the wild ones: it breathes, growls and roars by itself, more often in a fight,
// and answers what happens. One voice at a time. The others call from where they are.
import {rnd,pick} from './lib.js';
// how long a take lasts and what it weighs: a heavier one may cut in on the silence after a lighter one
const LEN={my_breath:2,my_snort:.9,my_growl:1.7,my_fire:1.2,my_hurt:1.1,my_roar:2.2,my_dive:2,my_big:3.3},W={my_breath:0,my_snort:0,my_growl:1,my_fire:2,my_dive:2,my_roar:3,my_hurt:4,my_big:5};
export class Voice{constructor(s){this.s=s;this.reset()}
  reset(){this.t=0;this.end=0;this.w=0;this.nx=3.2;this.far=6;this.last={};this.was=null}
  say(n,v=1,gap=0,r=1){if(this.t-(this.last[n]??-99)<gap||this.t<this.end&&W[n]<=this.w)return false;this.last[n]=this.t;this.end=this.t+LEN[n]/r;this.w=W[n];this.s.play(n,v,r*rnd(.96,1.04));if(W[n]>2)this.s.duck?.(LEN[n]);return true}
  later(n,d,v=1,r=1){this.q={n,at:this.t+d,v,r}}
  update(G,dt){const P=G.P,on=G.state==='play';if(!on){this.was=null;return}this.t+=dt;const big=G.foes.find(f=>f.boss&&!f.gone),low=P.hp<P.max*.3,n={hp:P.hp,fire:P.firing,kills:G.kills|0,rg:G.rg>0,own:G.castles.L.filter(c=>c.own).length,tows:G.tows.length,big:!!big,age:G.age,dead:!!G.dead},o=this.was;this.was=n;
    if(!o){/* off it goes */this.say('my_roar',1);this.nx=this.t+rnd(5,8);return}
    if(n.dead){if(!o.dead)this.say('my_hurt',1,0,.72);return}
    if(this.q&&this.t>=this.q.at){const q=this.q;this.q=null;this.say(q.n,q.v,0,q.r)}
    if(n.age>o.age||n.own>o.own)this.later('my_big',.9);else if(n.rg&&!o.rg)this.say('my_big',1,6,1.1);
    if(n.big&&!o.big)this.later('my_roar',1.9,1,.92);
    if(o.hp-n.hp>3.5)this.say('my_hurt',Math.min(1,.6+(o.hp-n.hp)*.03),1.3);
    if(n.fire&&!o.fire)this.say('my_fire',.9,2.6);else if(!n.fire&&o.fire&&Math.random()<.5)this.later('my_snort',.35,.9);
    if(n.kills>o.kills&&Math.random()<.45)this.later('my_roar',.5,.95);if(n.tows<o.tows&&n.tows&&Math.random()<.6)this.later('my_roar',.6,1);
    if(P.v>118&&P.f.y<-.42)this.say('my_dive',.9,11);
    const war=G.foes.some(f=>f.mode==='war'&&!f.tame&&G.far(f)<420)||G.sg&&Math.hypot(G.sg.x-P.p.x,G.sg.z-P.p.z)<520;
    /* by itself, never on the beat */if(war&&!this.war)this.nx=Math.min(this.nx,this.t+rnd(.3,1.2)),this.hot=1;this.war=war;if(this.t>=this.nx){const r=Math.random();let k;if(this.hot&&war){k='my_roar';this.hot=0}else if(war)k=r<.42?'my_growl':r<.74?'my_roar':r<.9?'my_snort':'my_breath';else k=r<(low?.8:.5)?'my_breath':r<.78?'my_growl':r<.9?'my_snort':'my_roar';if(k===this.lk&&k!=='my_growl')k='my_growl';if(P.firing&&k!=='my_roar')k='my_growl';if(this.say(k,war?1:.9,0,k==='my_breath'&&low?1.15:1)){this.lk=k;this.nx=this.t+LEN[k]+(war?rnd(3,7):rnd(7,14))}else this.nx=this.t+.6}
    // the others, from where they are
    if((this.far-=dt)<=0){const L=[...G.wing.filter(w=>!w.d.hide).map(w=>({p:w.d.p,r:w.ally?.85:1.22,v:.75})),...G.foes.filter(f=>!f.tame&&f.mode!=='show'&&!(f.stun>0)).map(f=>({p:f.d.p,r:f.boss?.8:1,v:1.05,w:1,b:f.boss}))].filter(x=>x.p.distanceTo(P.p)<520);const E=L.filter(x=>x.w),x=L.length?pick(E.length&&Math.random()<.65?E:L):null;if(x)this.s.at(x.b?'roarBig':Math.random()<.6?'roar':'growl',x.p,x.v,x.r*rnd(.92,1.08));this.far=war?rnd(2.6,5.5):rnd(8,15)}}}
