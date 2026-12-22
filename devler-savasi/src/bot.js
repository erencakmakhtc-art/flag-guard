// Stand-in player for balance runs: goes where the fight is, strikes with human-like delay and misses.
import {adiff} from './sim.js';
export class GBot{constructor(skill=.6){this.k=skill;this.t=0;this.n=0;this.hd=0}
  drive(s,I,dt){const g=s.me;this.t-=dt;this.n+=dt;if(s.wait){if(this.n>2.6)s.wait=false;return}if(g.st!=='alive'||g.leap){I.mx=I.mz=0;I.atk=I.block=false;return}
    let e=null,ed=1e9;for(const u of s.gs){if(u.team===0||u.st==='dead'||u.st==='gone')continue;const d=Math.hypot(u.x-g.x,u.z-g.z)+(u.st==='down'?10:0);if(d<ed){ed=d;e=u}}I.sprint=false;I.block=false;if(!e){I.mz=0;return}
    const want=Math.atan2(e.x-g.x,e.z-g.z),m=dt*(2.2+4*this.k);I.yaw+=Math.max(-m,Math.min(m,adiff(want,I.yaw)));I.pitch=-.08;if(this.hd>0){this.hd-=dt;I.atk=true}else I.atk=false;
    const th=s.gt.find(k=>k.act&&!k.act.done&&k.act.hit&&(k.act.hit-k.act.ct)/k.act.rate<.42);if(th&&((th.id*7+(s.t*2|0)*3)%10)/10<this.k*.8){I.block=true;I.mz=0;return}
    if(g.valor>=100&&ed<30&&!(g.rgT>0))I.ult=true;if(g.hold){I.mz=ed>40?1:0;if(this.t<=0){I.tap=1;this.t=.6}return}
    if(ed>46&&ed<95&&this.t<=0&&s.rnd()<.4){I.grab=true;this.t=1.6;I.mz=0;return}I.mz=ed>13?1:.0;I.mx=Math.sin(this.n*1.1)*.35;I.sprint=ed>26;if(ed>18&&ed<42&&s.rnd()<dt*.35)I.jump=true;
    if(ed<17&&this.t<=0){if(s.rnd()<.16)I.kick=true;else{I.tap=1;if(s.rnd()<.22)this.hd=.9+.5*s.rnd()}this.t=.28+.6*(1-this.k)+s.rnd(.35)}}}
