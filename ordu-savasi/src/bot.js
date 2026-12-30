// Stand-in commander for test runs: gives orders from the ledge like somebody who watches the field, and strikes at whoever comes up to him.
const hy=Math.hypot;
export class Bot{constructor(skill=.6){this.k=skill;this.t=2}
  drive(s,I,dt){const p=s.p;this.t-=dt;I.atk=I.block=false;I.mx=I.mz=0;if(s.wait){if(this.t<=0)I.ord=0;return}if(this.k<=0)return;
    let e=null,d0=9;for(const u of s.units)if(u.team===1&&u.st==='alive'&&!u.gi&&Math.abs(u.y-p.y)<4){const d=hy(u.x-p.x,u.z-p.z);if(d<d0){d0=d;e=u}}if(e){I.yaw=Math.atan2(e.x-p.x,e.z-p.z);if(d0<3.6&&s.R()<.09)I.tap++;return}
    if(this.t>0)return;this.t=.4+2*(1-this.k);const k=[3,0,1,2].find(k=>s.can(k));if(k===undefined)return;let b=null,bs=0;for(const u of s.units){if(u.team!==1||u.st!=='alive'||u.g)continue;let n=0;for(const q of s.units)if(q.st==='alive'&&!q.gi&&hy(q.x-u.x,q.z-u.z)<8)n+=q.team?1:-.3;if(n>bs){bs=n;b=u}}const g=k===2&&s.giants.find(g=>g.team===1&&g.st==='alive')||b;if(g){p.aim={x:g.x,z:g.z};I.ord=k}}}
