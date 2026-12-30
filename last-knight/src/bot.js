// Stand-in player for balance runs: runs from sinking ground, opens chests, fights with human-like delay and misses.
import {adiff} from './sim.js';import * as W from './terrain.js';
export class Bot{constructor(skill=.6){this.k=skill;this.t=0;this.n=0}
  drive(s,I,dt){const p=s.p;this.t-=dt;this.n+=dt;if(p.st==='cata'){if(this.n>1){[I.yaw,I.pitch]=s.hot();I.fire=true;this.n=0}return}if(p.st!=='ground'){I.mx=I.mz=0;this.n=0;return}
    const c=W.cellAt(p.x,p.z),hot=c<0||s.cells[c].st>0;let e=null,ed=13;for(const u of s.units){if(u.isP||u.st!=='alive')continue;const uc=W.cellAt(u.x,u.z);if(uc>=0&&s.cells[uc].st>0)continue;const d=Math.hypot(u.x-p.x,u.z-p.z);if(d<ed){ed=d;e=u}}
    let g=null,gd=45;if(hot&&s.cells[Math.max(0,c)].k>1-this.k*.8){const r=s.refuge(p.x,p.z);g=r;e=null}else{for(const q of s.chests){if(q.st||!s.safe(q.c))continue;const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<gd){gd=d;g=q}}if(!g||s.aliveN<8){let b=null,bd=1e9;for(const u of s.units)if(!u.isP&&u.st==='alive'){const d=Math.hypot(u.x-p.x,u.z-p.z);if(d<bd){bd=d;b=u}}if(b)g=b}}
    I.sprint=false;I.block=false;I.atk=false;const T=e||g;if(!T)return;let want=Math.atan2(T.x-p.x,T.z-p.z);
    if(!e||ed>4)for(const t of s.traps){if(t.st===9||t.k==='sling')continue;const d=Math.hypot(t.x-p.x,t.z-p.z),a=adiff(Math.atan2(t.x-p.x,t.z-p.z),want),R=t.k==='axe'?4.4:2.6;if(d<R+4&&Math.abs(a)<Math.atan2(R,d)&&s.rnd()<this.k*1.3)want+=(a>0?-1:1)*(Math.atan2(R,d)-Math.abs(a)+.1)}
    const m=dt*(3+5*this.k);I.yaw=p.yaw+Math.max(-m,Math.min(m,adiff(want,p.yaw)));I.pitch=-.05;const ahead=W.groundH(p.x+Math.sin(p.yaw)*1.5,p.z+Math.cos(p.yaw)*1.5);
    if(e){I.mz=ed>2.1?1:-.1;I.mx=Math.sin(this.n*1.3)*.5;const th=s.tok.find(k=>k.act&&k.at>k.act.hit-.35&&k.at<k.act.hit);if(th&&(th.id*7%10)/10<this.k*.75)I.block=true;else if(ed<2.9&&this.t<=0){I.atk=true;this.t=.10+.42*(1-this.k)+(s.rnd(.22))}if(p.valor>=100&&ed<8)I.ult=true;if(ed<2.4&&s.rnd()<dt*(s.brink(e,Math.sin(p.yaw),Math.cos(p.yaw))?3:.25))I.kick=true}
    else{const d=Math.hypot(g.x-p.x,g.z-p.z);I.mz=d>1?1:0;I.mx=0;I.sprint=d>5}if(ahead<p.y-3&&!(c>=0&&s.cells[c].st===2)){I.mz=-.4;I.mx=.8}}}
