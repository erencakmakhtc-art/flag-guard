// Stand-in player for balance runs: goes where the fight is, strikes with human-like delay and misses.
import {adiff} from './sim.js';
export class Bot{constructor(skill=.6){this.k=skill;this.t=0;this.n=0}
  drive(s,I,dt){const p=s.p;this.t-=dt;this.n+=dt;if(p.st==='cata'){[I.yaw,I.pitch]=s.hot();if(this.n>1.2){I.fire=true;this.n=0}return}
    if(p.st!=='ground'){I.mx=I.mz=0;this.n=0;return}
    let e=null,ed=14,f=null,fd=1e9;for(const u of s.units){if(u.team===0||u.st!=='alive')continue;const d=Math.hypot(u.x-p.x,u.z-p.z);if(d<ed){ed=d;e=u}if(d<fd){fd=d;f=u}}
    I.sprint=false;I.block=false;I.atk=false;const T=e||f;if(!T){I.mz=0;return}const want=Math.atan2(T.x-p.x,T.z-p.z),m=dt*(3+5*this.k);I.yaw=p.yaw+Math.max(-m,Math.min(m,adiff(want,p.yaw)));I.pitch=-.05;
    if(e){I.mz=ed>2.1?1:-.1;I.mx=Math.sin(this.n*1.3)*.5;const th=s.tok.find(k=>k.act&&k.at>k.act.hit-.35&&k.at<k.act.hit);if(th&&(th.id*7%10)/10<this.k*.75)I.block=true;else if(ed<2.9&&this.t<=0){I.atk=true;this.t=.10+.42*(1-this.k)+(s.rnd(.22))}if(p.valor>=100&&ed<8)I.ult=true;if(ed<2.4&&s.rnd()<dt*.25)I.kick=true}
    else{I.mz=1;I.mx=0;I.sprint=fd>10}}}
