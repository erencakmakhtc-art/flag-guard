// Stand-in player for balance runs: takes the weakest place within reach, then storms the castle. Strikes with human-like delay and misses.
import {adiff} from './sim.js';import {CASTLE,inCastle} from './terrain.js';
const hy=Math.hypot;
export class Bot{constructor(skill=.6){this.k=skill;this.t=0;this.n=0;this.goal=null;this.gt=0}
  plan(s){const p=s.p,m=s.mine.n+4;let b=null,bs=1e9;for(const q of s.sites){if(q.owner===0)continue;const n=q.g?.n||0;if(n>m*1.25)continue;const v=hy(q.x-p.x,q.z-p.z)+n*2+(q===this.goal?-25:0);if(v<bs){bs=v;b=q}}if(s.gate.open||m>=s.cap[0]*.62||s.own>=7)b={castle:1,x:0,z:s.gate.open?CASTLE.z:CASTLE.gate.z+1.6};if(!b)b=this.goal||s.sites[1];this.goal=b}
  drive(s,I,dt){const p=s.p;this.t-=dt;this.n+=dt;this.gt-=dt;if(p.st!=='ground'){I.mx=I.mz=0;this.n=0;I.atk=false;return}if(this.gt<=0){this.gt=2;this.plan(s)}
    let e=null,ed=12;for(const u of s.units){if(u.team===0||u.st!=='alive'||u.perch)continue;if(inCastle(u.x,u.z)!==inCastle(p.x,p.z)&&!(s.gate.open&&Math.abs(p.x)<3))continue;const d=hy(u.x-p.x,u.z-p.z);if(d<ed){ed=d;e=u}}
    I.sprint=false;I.block=false;I.atk=false;const G=this.goal;let tx=G.x,tz=G.z,gate=false;if(!e&&G.castle){if(s.gate.open){if(!inCastle(p.x,p.z)&&p.z<-88&&Math.abs(p.x)>4){tx=p.x<0?-38:38;tz=Math.abs(p.x)>34?-78:p.z}else if(!inCastle(p.x,p.z)){tx=0;tz=Math.abs(p.x)<2&&p.z<-80?-100:-84}else if(s.lord){tx=s.lord.x;tz=s.lord.z}}else{if(p.z<-84&&Math.abs(p.x)>3){tz=-78}gate=hy(p.x-0,p.z-CASTLE.gate.z)<3.1}}
    const T=e||{x:tx,z:tz},want=gate?Math.PI:Math.atan2(T.x-p.x,T.z-p.z),m=dt*(3+5*this.k);let y=p.yaw+Math.max(-m,Math.min(m,adiff(want,p.yaw)));I.yaw=y;I.pitch=-.05;
    if(p.valor>=100&&(gate||ed<8))I.ult=true;
    if(gate){I.mz=0;I.mx=0;if(this.t<=0){I.atk=true;this.t=.5}}
    else if(e){I.mz=ed>2.1?1:-.1;I.mx=Math.sin(this.n*1.3)*.5;const th=s.tok.find(k=>k.act&&k.at>k.act.hit-.35&&k.at<k.act.hit);if(th&&(th.id*7%10)/10<this.k*.75)I.block=true;else if(ed<2.9&&this.t<=0){I.atk=true;this.t=.10+.42*(1-this.k)+(s.rnd(.22))}if(ed<2.4&&s.rnd()<dt*.25)I.kick=true}
    else{const d=hy(tx-p.x,tz-p.z);let far=0;for(const u of s.mine.L)far+=hy(u.x-p.x,u.z-p.z)>26?1:0;I.mz=d>2?(far>s.mine.n*.5?.35:1):0;I.mx=0;
      /* round trees and walls */const mv=hy(p.x-(this.ox??p.x-9),p.z-(this.oz||0))/dt;this.ox=p.x;this.oz=p.z;if(mv<1&&I.mz){this.stk=(this.stk||0)+dt}else this.stk=Math.max(0,(this.stk||0)-dt*.5);if(this.stk>.35)I.mx=Math.sin(this.n*.8)>0?1:-1;if(this.stk>1.5)this.bk=1.6;if((this.bk=(this.bk||0)-dt)>0){I.mz=-.8;I.mx=this.n%14>7?1:-1}I.sprint=d>20&&far<s.mine.n*.4}}}
