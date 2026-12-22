// The lesson before the first battle: walk to the mark, strike two men. Its name on top, pictures of keys below, and it can be skipped at any moment.
import * as W from './terrain.js';import {t} from './i18n.js';
const hy=Math.hypot;
export const LESSON={tut:1,blue:8,red:3,guard:0,limit:1e9,owners:[-1,-1,0,1,0,1],titan:false};
export class Lesson{
  constructor(app,b,end){this.a=app;this.b=b;this.end=end;this.i=-1;this.k='';this.t=0;this.gap=.35;this.goal=null;this.flag=-1;this.L=[];this.over=false;const s=this.s=b.sim,p=s.p;s.wait=false;s.waves=()=>{};s.command=()=>{};
    p.st='ground';p.x=p.px=0;p.z=p.pz=106;p.y=p.py=W.groundH(p.x,p.z);p.inv=1.5;p.valor=0;b.I.yaw=p.yaw=Math.PI;b.I.pitch=-.06;
    let i=0;for(const u of s.units){if(u.isP)continue;if(u.team){u.st='wait';u.wait=1e9;continue}const q=i++,x=(q%2?1:-1)*(6.6+(q>>1)%2*1.5),z=105-(q>>1)*2.3;u.x=u.px=x;u.z=u.pz=z;u.y=u.py=W.groundH(x,z);u.yaw=q%2?-1.57:1.57;if(u.kind===2)u.kind=0;s.fresh(u);u.drill=0}
    const men=(n,k,d,hp,dist,sp=2.2)=>{const c=this.spot(dist);this.L=[];for(let j=0;j<n;j++){const a=c[2]+Math.PI/2,o=(j-(n-1)/2)*sp;this.L.push(this.drop(k,c[0]+Math.sin(a)*o,c[1]+Math.cos(a)*o,d,hp))}},dead=()=>this.L.every(u=>u.st==='dead'||u.st==='wait'||u.hp<=0),at=(x,z)=>{this.goal={x,z,ring:1}},here=()=>this.goal&&hy(p.x-this.goal.x,p.z-this.goal.z)<2.4;
    this.steps=[
      {k:'move',in:()=>at(-1.5,96),ok:here},
      {k:'atk',in:()=>men(2,1,0,26,5.5,2.4),ok:dead}];
    this.tag=document.querySelector('#les');this.tag.classList.remove('hid');this.tag.querySelector('.tm').textContent=t('tmode');this.tag.querySelector('.st').textContent=t('skip');this.tag.querySelector('.dt').innerHTML=this.steps.map(()=>'<b></b>').join('');this.dots=[...this.tag.querySelectorAll('.dt b')]}
  // open ground a given distance ahead of the player, as straight ahead as trees and water allow
  spot(d){const p=this.s.p,free=(x,z)=>Math.abs(x)<W.PX-5&&z<W.PZ-8&&W.landH(x,z)>-.6&&!W.COL.some(c=>hy(c.x-x,c.z-z)<c.r+1.8);for(const o of[0,.25,-.25,.5,-.5,.8,-.8,1.2,-1.2,1.7,-1.7,2.4,-2.4,3.1])for(const k of[1,.85]){const a=p.yaw+o,x=p.x+Math.sin(a)*d*k,z=p.z+Math.cos(a)*d*k;if(free(x,z)&&free((x+p.x)/2,(z+p.z)/2))return[x,z,a]}return[p.x+Math.sin(p.yaw)*d,p.z+Math.cos(p.yaw)*d,p.yaw]}
  drop(kind,x,z,drill,hp){const s=this.s,u=s.units.find(u=>u.team===1&&u.st==='wait')||s.units.find(u=>u.team===1&&u.st==='dead');if(!u)return{st:'dead',hp:0};u.kind=kind;s.fresh(u);u.hp=u.mhp=hp;u.drill=drill;u.rc=1e9;const g=20,T=.85+s.rnd(.25),a=Math.atan2(x-s.p.x,z-s.p.z),x0=x+Math.sin(a)*13,z0=z+Math.cos(a)*13,y0=W.groundH(x0,z0)+7;u.st='fly';u.x=u.px=x0;u.z=u.pz=z0;u.y=u.py=y0;u.fly={t:0,T,x0,y0,z0,x1:x,z1:z,vx:(x-x0)/T,vz:(z-z0)/T,vy:(W.groundH(x,z)-y0)/T+.5*g*T,g};return u}
  frame(dt){const s=this.s,p=s.p;s.morale[0]=s.morale[1]=100;p.valor=0;if(this.over)return;const S=this.steps[this.i];
    if(this.gap>0){this.gap-=dt;this.k='';if(this.gap<=0){this.i++;if(this.i>=this.steps.length)return this.done(1);this.goal=null;this.steps[this.i].in();this.t=0;this.dots[this.i].className='on'}return}
    this.t+=dt;
    if(S.ok()){this.dots[this.i].className='ok';this.goal=null;this.k='';this.a.au.play('pick',.6,0,1.1);for(const u of s.units)if(!u.isP&&!u.team&&u.st==='alive'){u.act={k:'cheer',dur:1.4};u.at=-u.seed*.3}this.gap=this.i===this.steps.length-1?1:.3;if(this.i===this.steps.length-1)this.a.au.play('win',.8);return}
    this.k=S.k;if(!this.goal?.ring){let b=null,bd=1e9;for(const u of this.L){if(u.hp<=0||u.st==='dead'||u.st==='wait')continue;const d=hy(u.x-p.x,u.z-p.z);if(d<bd){bd=d;b=u}}this.goal=b&&p.titan<=0?{x:b.x,z:b.z,y:b.y+2.5*b.scale}:null}
    if(this.goal?.ring){this.rt=(this.rt||0)-dt;if(this.rt<=0){this.rt=.42;this.b.fx.ring(this.goal.x,this.goal.z,3.4,.95,[1.7,1.2,.35],.2,1.25)}}}
  skip(){if(!this.over)this.done(0)}
  done(w){this.over=true;this.close();this.end(w)}
  close(){this.over=true;this.k='';this.tag.classList.add('hid')}
}
