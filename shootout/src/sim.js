// The match: twelve fighters, their guns, their legs and their heads. Nothing here draws or sounds; what happens is told as events.
import * as W from './terrain.js';import * as P from './phys.js';import * as N from './nav.js';import {GUNS,MAIN} from './guns.js';
export {GUNS,MAIN};export const DT=1/60;const PI=Math.PI,cl=(x,a,b)=>x<a?a:x>b?b:x,hyp=Math.hypot;export const wrap=a=>{a=(a+PI)%(2*PI);if(a<0)a+=2*PI;return a-PI};
export const EYE=1.64,LOW=1.10,GRAV=17.5;const SIZE=6,ENG={rifle:33,smg:23,shotgun:18,sniper:62,pistol:22};
export const NAMES=['Kaya','Mira','Tomo','Juno','Rook','Vega','Boran','Lio','Nadia','Orso','Pike','Selin','Ivo','Ayla','Finn','Zeki'];
export const newInput=()=>({mx:0,mz:0,yaw:PI,pitch:0,fire:false,tap:0,aim:false,run:false,jump:false,crouch:false,rl:false,slot:-1,nade:false,call:false});
// where fights happen: [x, height, z, which lane]. Mirrored for the other side
const SPOTS=[[0,1.4,2,1],[4.5,.9,14,1],[-5,.9,15,1],[3.6,.9,24,1],[-9,.9,30.5,1],[-24.6,.5,2,0],[-23,.7,12,0],[-29,.7,16,0],[-14.6,.9,24,0],[-26,.9,26,0],[-22.5,4.25,5,3],[-27,4.25,10,3],[-35,4.25,9,3],[24.5,2.75,5,2],[21,2.75,9,2],[15,.9,27,2],[34,.7,14,2],[30,.7,24,2],[37,.6,2,2],[13,.8,12,2]];
export class Sim{
  constructor(o={}){this.o=o;this.rnd=W.rng(o.seed??(Math.random()*1e9|0));this.R=()=>this.rnd();this.t=0;this.ev=[];this.units=[];this.nades=[];this.score=[0,0];this.goal=o.goal||40;this.limit=o.limit||420;this.over=null;this.skill=o.skill??.35;this.n=0;this.id=0;this.fires=[];this.noise=[];this.wait=o.wait??0;
    const nm=NAMES.slice();for(let i=nm.length-1;i>0;i--){const j=this.R()*(i+1)|0;[nm[i],nm[j]]=[nm[j],nm[i]]}const mix=[['rifle','smg','shotgun','sniper','rifle'],['rifle','smg','sniper','shotgun','rifle','smg']];
    this.p=this.unit(0,o.gun||'rifle',true,o.name||'');for(let i=0;i<(o.size||SIZE)-1;i++)this.unit(0,mix[0][i%5],false,nm.pop());for(let i=0;i<(o.size||SIZE);i++)this.unit(1,mix[1][i%6],false,nm.pop());for(const u of this.units)this.spawn(u,true)}
  unit(team,gun,isP,name){const u={id:this.id++,team,isP,name,gun0:gun,kind:MAIN.indexOf(gun),seed:this.R(),scale:1,flash:0,kills:0,deaths:0,assists:0,streak:0,best:0,heads:0,fired:0,hits:0,call:0,x:0,y:0,z:0,yaw:0,pitch:0,mzl:.6,mzx:0,mzy:0,mzz:0,st:'alive',lane:this.id%4};if(!isP){u.sk=cl(team?this.skill+(this.R()-.5)*.24:.40+(this.R()-.5)*.2,.05,1)}this.units.push(u);return u}
  // ---- coming in
  spawn(u,first){let b=null,bs=-1e9;for(const p of W.SPAWN[u.team]){let s=this.R()*3-(u.isP?Math.abs(p[0])*8:0);for(const v of this.units){if(v===u||v.st!=='alive')continue;const d=hyp(v.x-p[0],v.z-p[1]);if(d<2.2)s-=40;if(v.team!==u.team&&d<26)s-=(26-d)*2}if(s>bs){bs=s;b=p}}
    u.x=u.px=b[0];u.z=u.pz=b[1];u.y=u.py=P.floor(b[0],b[1],3);u.vx=u.vz=u.vy=0;/* facing the gate */u.yaw=Math.atan2(-u.x,(u.team?-34:34)-u.z);u.pitch=0;u.hp=100;u.st='alive';u.dead=0;u.grounded=true;u.crouch=false;u.run=false;u.spd=0;u.gun=u.gun0;u.kind=Math.max(0,MAIN.indexOf(u.gun0));u.am={[u.gun0]:GUNS[u.gun0].mag,pistol:GUNS.pistol.mag};u.nade=2;u.rl=0;u.pump=0;u.thr=0;u.cd=0;u.since=9;u.flin=9;u.sw=u.isP?GUNS[u.gun].sw:0;u.swT=GUNS[u.gun].sw;u.next=null;u.ads=0;u.bl=0;u.rp=u.ry=0;u.inv=first?1:1.6;u.hurtT=9;u.by=null;u.dmgBy=new Map();u.cheer=0;u.easy=0;u.slide=0;u.ti=0;u.foot=0;u.ammo=u.am[u.gun];
    u.ai=u.isP?null:{tgt:null,see:0,react:0,on:0,mem:null,path:null,pi:0,goal:null,hold:first?this.R()*1.2:.2,think:this.R()*.2,burst:0,pause:0,ex:0,ey:0,nx:this.R()*9,ny:this.R()*9,vy:0,vp:0,mode:'go',spot:0,stuck:0,cr:0,lx:0,lz:0,jit:0};if(!first)this.ev.push({t:'spawn',u,x:u.x,y:u.y,z:u.z});if(u.isP)this.ev.push({t:'pspawn'})}
  eye(u){return u.y+EYE-(EYE-LOW)*(u.cr||0)}
  // ---- one tick
  step(dt,I){this.t+=dt;this.n++;const go=this.wait<=0;if(this.wait>0){this.wait-=dt;if(this.wait<=0)this.ev.push({t:'go'})}if(this.over)this.over.t+=dt;
    for(const u of this.units){u.px=u.x;u.py=u.y;u.pz=u.z;u.flash=Math.max(0,u.flash-dt*5);u.since+=dt;u.flin+=dt;u.hurtT+=dt;if(u.inv>0)u.inv-=dt;if(u.st==='dead'){u.dead+=dt;if(!this.over&&u.dead>(u.isP?3.4:2.6+u.seed*1.6)&&!(u.isP&&this.hold))this.spawn(u);continue}
      if(u.st!=='alive')continue;if(u.hurtT>4.5&&u.hp<100)u.hp=Math.min(100,u.hp+dt*26);let q;if(u.isP)q=go&&!(this.over&&this.over.t>0)?I:this.rest(I);else{if(go)this.think(u,dt);q=u.q||(u.q={mx:0,mz:0})}this.move(u,q,dt);this.gun(u,q,dt)}
    this.fly(dt);this.wyrm(dt);for(let i=this.noise.length-1;i>=0;i--)if((this.noise[i].T-=dt)<0)this.noise.splice(i,1);
    if(!this.over&&go){const s=this.score;if(s[0]>=this.goal||s[1]>=this.goal||this.t>this.limit){const win=s[0]===s[1]?-1:s[0]>s[1]?0:1;this.over={win,t:0};for(const u of this.units)if(u.team===win)u.cheer=1;this.ev.push({t:'over',win})}}}
  rest(I){return this.idle=Object.assign(this.idle||newInput(),{yaw:I.yaw,pitch:I.pitch,mx:0,mz:0,fire:false,tap:0,aim:false,run:false,jump:false,crouch:false})}
  move(u,q,dt){const G=GUNS[u.gun];if(u.isP){u.yaw=q.yaw;u.pitch=q.pitch}const wet=W.landH(u.x,u.z)<W.WATER-.25&&u.y<W.WATER,busy=u.rl>0||u.thr>0;
    u.crouch=!!q.crouch&&u.slide<=0||u.crouch&&!P.free(u.x,u.z,u.y,.3,1.75);if(u.slide>0)u.crouch=true;u.cr=(u.cr||0)+((u.crouch?1:0)-(u.cr||0))*Math.min(1,dt*13);
    let mx=q.mx,mz=q.mz;const l=hyp(mx,mz);if(l>1){mx/=l;mz/=l}const fwd=mz>.55&&Math.abs(mx)<.75;u.run=!!q.run&&fwd&&!u.crouch&&!q.aim&&!(q.fire&&u.isP)&&u.thr<=0&&(u.since>.22||!u.isP)&&!wet;
    let v=(u.run?7.5:u.crouch?2.5:5.3)*G.move*(u.ads>.4?.62:1)*(wet?.62:1);if(mz<-.2)v*=.86;const s=Math.sin(u.yaw),c=Math.cos(u.yaw);let tx=(s*mz-c*mx)*v,tz=(c*mz+s*mx)*v;
    // a crouch out of a run is a slide
    if(u.isP&&q.crouch&&!u.pc&&u.wasRun&&u.grounded&&u.spd>6){u.slide=.62;u.sx=u.vx/u.spd;u.sz=u.vz/u.spd;this.ev.push({t:'slide',x:u.x,y:u.y,z:u.z})}u.pc=q.crouch;u.wasRun=u.run;if(u.slide>0){u.slide-=dt;const w=4.2+6.2*(u.slide/.62);tx=u.sx*w+tx*.15;tz=u.sz*w+tz*.15;if(q.jump||!u.grounded&&u.slide<.3)u.slide=0}
    const a=Math.min(1,dt*(u.grounded?u.slide>0?22:14:3.2));u.vx+=(tx-u.vx)*a;u.vz+=(tz-u.vz)*a;
    if(q.jump&&u.grounded&&u.cj!==1){u.vy=6.15;u.grounded=false;u.cj=1;this.ev.push({t:'jump',u,x:u.x,y:u.y,z:u.z})}if(!q.jump)u.cj=0;if(u.isP)q.jump=false;
    const h=u.crouch?1.25:1.78,x0=u.x,z0=u.z;P.slide(u,u.vx*dt,u.vz*dt,.34,h);u.spd=hyp(u.x-x0,u.z-z0)/dt;
    const f=P.floor(u.x,u.z,u.y);if(u.grounded){if(f<u.y-.55){u.grounded=false;u.vy=0}else{const k=f>u.y?1-Math.exp(-dt*24):1-Math.exp(-dt*30);u.y+=(f-u.y)*k;if(Math.abs(f-u.y)<.004)u.y=f}}
    if(!u.grounded){u.vy-=GRAV*dt;const y=u.y+u.vy*dt;if(u.vy>0&&P.ceil(u.x,u.z,u.y+.6)<y+h)u.vy=0;else u.y=y;if(u.y<=f&&u.vy<=0){const v0=-u.vy;u.y=f;u.vy=0;u.grounded=true;this.ev.push({t:'land',u,v:v0,x:u.x,y:u.y,z:u.z,m:this.under(u)});if(v0>13)this.hurt(u,null,(v0-13)*9,{gun:'fall'})}}
    if(u.grounded&&u.spd>1.2){u.foot+=u.spd*dt;const L=u.run?2.35:u.crouch?1.5:1.75;if(u.foot>L){u.foot=0;this.ev.push({t:'step',u,x:u.x,y:u.y,z:u.z,m:this.under(u),run:u.run,cr:u.crouch});if(u.run)this.hear(u,13)}}}
  under(u){if(u.y>W.landH(u.x,u.z)+.12){for(const s of P.near(u.x,u.z))if(Math.abs(s.y1-u.y)<.2&&P.out(s,u.x,u.z)<.3)return s.m;return'stone'}return P.landM(u.x,u.z)}
  hear(u,r){this.noise.push({x:u.x,z:u.z,y:u.y,team:u.team,r,T:.35,u})}
  // ---- hands and gun
  gun(u,q,dt){let G=GUNS[u.gun];u.cd-=dt;if(u.pump>0)u.pump-=dt;u.am[u.gun]=u.ammo;
    // changing guns
    if(u.sw>0){const half=u.sw>u.swT/2;u.sw-=dt;if(half&&u.sw<=u.swT/2&&u.next){u.gun=u.next;u.next=null;u.ammo=u.am[u.gun];u.pump=0;u.bl=0;u.ti=0;G=GUNS[u.gun]}}
    if(u.isP&&q.slot>=0){const g=q.slot===2?(u.gun==='pistol'||u.next==='pistol'?u.gun0:'pistol'):q.slot?'pistol':u.gun0;q.slot=-1;if(g!==(u.next||u.gun)&&u.thr<=0){if(u.sw<=0||!u.next){u.swT=GUNS[g].sw+.12;u.sw=u.swT}u.next=g;u.rl=0;u.pump=0;this.ev.push({t:'snd',k:'draw',u})}}
    // aiming
    const canAim=q.aim&&u.sw<=0&&!u.run&&u.thr<=0&&(u.rl<=0||G.shell)&&!(G.scope&&u.pump>0);u.ads=cl(u.ads+(canAim?dt:-dt)/G.adt,0,1);
    u.bl=Math.max(0,u.bl-dt*(u.since>.12?.10:.012));const rest=u.since>.07?dt:dt*.12;u.rp-=u.rp*Math.min(1,rest*8.5);u.ry-=u.ry*Math.min(1,rest*8.5);
    // bomb
    if(u.thr>0){const a=u.thr;u.thr-=dt;if(a>u.thrT*.42&&u.thr<=u.thrT*.42){this.toss(u,q);u.nade--}return}if(u.isP&&q.call){q.call=false;this.summon(u)}if((q.nade)&&u.nade>0&&u.sw<=0){q.nade=false;u.thr=u.thrT=.72;u.rl=0;this.ev.push({t:'snd',k:'pin',u});return}q.nade=false;
    // new magazine
    if(u.rl>0){u.rl-=dt;u.rlS+=dt;u.rlE-=dt;if(G.shell&&(q.fire&&u.isP&&!u.pf||q.stop)&&u.ammo>0){u.rl=0;u.cd=Math.max(u.cd,.12)}else{const k=1-u.rl/u.rlT;for(const[i,w,s]of G.shell?[[0,.55,'shell']]:G.scope?[[0,.27,'magout'],[1,.70,'magin'],[2,.86,'bolt']]:[[0,.27,'magout'],[1,.70,'magin'],[2,.87,'rack']])if(u.rs<=i&&k>=w){u.rs=i+1;this.ev.push({t:'snd',k:s,u})}
        if(u.rl<=0){if(G.shell){u.ammo++;if(u.ammo<G.mag&&!q.stop){u.rl+=G.rl;u.rlT=G.rl;u.rs=0;u.rlE=(G.mag-u.ammo)*G.rl}else{u.rl=0;if(u.rl0){u.pump=u.pumpT=.5;this.ev.push({t:'snd',k:'pump',u});u.rl0=0}}}else{u.ammo=G.mag;u.rl=0}}}}
    if((q.rl||u.ammo<=0&&u.since>.18)&&u.rl<=0&&u.ammo<G.mag&&u.sw<=0&&u.pump<=0){this.load(u,G)}q.rl=false;
    const press=u.isP?q.tap>0:q.fire;const want=G.auto?q.fire||press:press;if(want&&u.isP&&u.ammo<=0&&u.cd<=0&&!u.pf){this.ev.push({t:'snd',k:'dry',u});u.cd=.25}
    if(want&&u.cd<=0&&u.pump<=0&&u.ammo>0&&u.rl<=0&&u.sw<=0&&!(u.run&&!u.isP)){this.shoot(u,G);if(u.isP)q.tap=0}if(u.isP){q.tap=u.cd>.16||u.pump>.2?0:q.tap>0&&(q.tt=(q.tt||0)+dt)<.16?q.tap:(q.tt=0)}u.pf=q.fire;u.am[u.gun]=u.ammo}
  load(u,G=GUNS[u.gun]){u.rl=u.rlT=G.rl*(u.isP?1:1.12);u.rs=0;u.rlS=0;u.rl0=u.ammo<=0?1:0;u.rlE=G.shell?(G.mag-u.ammo)*G.rl:G.rl;u.ads=Math.min(u.ads,.6)}
  cone(u,G=GUNS[u.gun]){const a=u.ads,k=cl(u.spd/6,0,1);return(G.hip+(G.aim-G.hip)*a*a*(3-2*a))*(1+(u.isP?.55:.3)*k)*(u.crouch&&u.slide<=0?.72:1)+(u.grounded?0:.030)+u.bl*(1-.45*a)}
  shoot(u,G){u.ammo--;u.cd=Math.max(u.cd,-.02)+60/G.rpm;u.since=0;u.ti++;u.fired++;if(G.pump){u.pump=u.pumpT=G.pump;if(u.ammo<=0)u.pump=0}const y0=this.eye(u),cone=this.cone(u,G),yaw=u.yaw+u.ry,pit=u.pitch+u.rp;let any=0;
    this.ev.push({t:'shot',u,gun:u.gun,x:u.x,y:y0,z:u.z});const n=G.pel||1,sum=new Map();for(let i=0;i<n;i++){const r=(n>1?Math.sqrt((i+this.R())/n):Math.sqrt(this.R()))*cone,a=(n>1?i*2.4:0)+this.R()*(n>1?.6:6.283),p=pit+Math.sin(a)*r,w=yaw+Math.cos(a)*r,c=Math.cos(p),dx=Math.sin(w)*c,dy=Math.sin(p),dz=Math.cos(w)*c;this.bullet(u,G,u.x,y0,u.z,dx,dy,dz,sum)}
    for(const[v,h]of sum){any=1;this.hurt(v,u,h.d,{gun:u.gun,head:h.h,x:h.x,y:h.y,z:h.z})}if(any)u.hits++;
    // the view climbs, more the longer the trigger is held, and wanders to the side in a slow wave
    const k=(1-.30*u.ads)*(u.crouch?.8:1),m=Math.min(1,.55+u.ti*.09);u.rp+=G.up*k*m;u.ry+=(Math.sin(u.ti*.62+u.seed*6)*.8+(this.R()-.5)*.8)*G.side*k;u.bl=Math.min(G.max,u.bl+G.bloom);this.hear(u,G.scope?60:42)}
  // nearest thing on the way: a fighter of the other side or the world
  bullet(u,G,x,y,z,dx,dy,dz,sum){const far=P.ray(x,y,z,dx,dy,dz,150),r={...P.R};let best=far,bv=null,hd=0;for(const v of this.units){if(v.team===u.team||v.st!=='alive')continue;const ox=v.x-x,oz=v.z-z,al=ox*dx+oz*dz;if(al<-1||al>best+1)continue;const cr=v.cr||0,L=hyp(dx,dz)||1e-6;if(Math.abs(ox*dz-oz*dx)/L>.75)continue;
        const fx=Math.sin(v.yaw)*.07,fz=Math.cos(v.yaw)*.07;const h=ball(ox+fx,v.y+1.645-.50*cr-y,oz+fz,dx,dy,dz,.205),b=caps(ox,v.y-y,oz,dx,dy,dz,.30,1.36-.46*cr,.285);if(h>=0&&h<best&&(b<0||h<b+.12)){best=h;bv=v;hd=1}else if(b>=0&&b<best){best=b;bv=v;hd=0}}
    const X=x+dx*best,Y=y+dy*best,Z=z+dz*best;if(bv){if(bv.inv<=0){const f=cl((best-G.far[0])/(G.far[1]-G.far[0]),0,1),d=G.dmg*(1-f*(1-G.far[2]))*(hd?G.head:1),o=sum.get(bv);if(o){o.d+=d;o.h=o.h||hd}else sum.set(bv,{d,h:hd,x:X,y:Y,z:Z})}}
    // a near miss is felt
    const p=this.p;if(u.team!==0&&bv!==p&&p.st==='alive'){const t=cl((p.x-x)*dx+(this.eye(p)-y)*dy+(p.z-z)*dz,0,best),d=hyp(x+dx*t-p.x,y+dy*t-this.eye(p),z+dz*t-p.z);if(d<1.5&&t>3)this.ev.push({t:'whiz',x:x+dx*t,y:y+dy*t,z:z+dz*t})}
    this.ev.push({t:'tr',u,gun:u.gun,x:X,y:Y,z:Z,dx,dy,dz,d:best,hit:bv?2:best<149?1:0,nx:r.nx,ny:r.ny,nz:r.nz,m:r.m,v:bv,head:hd,s:r.s})}
  hurt(v,a,d,o={}){if(v.st!=='alive'||this.over||v.inv>0&&a)return;if(v.isP)d*=this.o.soft??1;v.hp-=d;v.hurtT=0;v.flash=1;if(v.flin>.25)v.flin=0;if(a){v.by=a;v.dmgBy.set(a,(v.dmgBy.get(a)||0)+d);if(v.ai)v.ai.hitBy={u:a,t:this.t}}const kill=v.hp<=0;if(v.isP)this.ev.push({t:'phurt',d,a,kill,x:a?.x,z:a?.z});if(a?.isP)this.ev.push({t:'hitm',d,head:o.head,kill,v,x:o.x??v.x,y:o.y??v.y+1.2,z:o.z??v.z});if(kill)this.kill(v,a,o)}
  kill(v,a,o){v.st='dead';v.dead=0;v.hp=0;v.deaths++;v.streak=0;v.ads=0;v.run=false;v.easy=0;const f=a?wrap(Math.atan2(a.x-v.x,a.z-v.z)-v.yaw):0;v.dieV=o.gun==='nade'||o.gun==='fire'?'dieSpin':o.head?(this.R()<.6?'dieBack':'dieSpin'):Math.abs(f)>1.9?'dieFront':this.R()<.42?'dieKnee':this.R()<.7?'dieBack':'dieSpin';v.dieS=.95+this.R()*.2;if(a&&a!==v){this.score[a.team]++;a.kills++;a.streak++;a.best=Math.max(a.best,a.streak);if(o.head)a.heads++;if(o.gun!=='fire'){const c=a.call;a.call=Math.min(1,a.call+(o.head?.25:.2)+1e-6);if(a.isP&&c<1&&a.call>=1)this.ev.push({t:'ready'})}}else this.score[1-v.team]++;for(const[b,d]of v.dmgBy)if(b!==a&&d>35){b.assists++;if(b.call<1)b.call=Math.min(.99,b.call+.08);if(b.isP)this.ev.push({t:'assist',v})}
    this.ev.push({t:'kill',v,a,gun:o.gun,head:o.head,x:v.x,y:v.y,z:v.z});for(const u of this.units)if(u.ai&&u.ai.tgt===v){u.ai.tgt=null;u.ai.pause=.3+this.R()*.5}}
  // ---- bombs
  toss(u,q){const y=u.yaw,p=cl(u.pitch+.16,-1,1.2),c=Math.cos(p),v=u.isP?17:q.tv||14,r=[Math.cos(y)*.25,-Math.sin(y)*.25];this.nades.push({x:u.x+r[0]+Math.sin(y)*.4,y:this.eye(u)+.05,z:u.z+r[1]+Math.cos(y)*.4,vx:Math.sin(y)*c*v+u.vx*.4,vy:Math.sin(p)*v+1.6,vz:Math.cos(y)*c*v+u.vz*.4,t:1.75,u,a:0,px:u.x,py:u.y+1.6,pz:u.z,n:0});this.ev.push({t:'toss',u,x:u.x,y:u.y+1.6,z:u.z})}
  fly(dt){for(let i=this.nades.length-1;i>=0;i--){const g=this.nades[i];g.px=g.x;g.py=g.y;g.pz=g.z;g.t-=dt;if(g.t<=0){this.nades.splice(i,1);this.boom(g);continue}g.vy-=GRAV*dt;const l=hyp(g.vx,g.vy,g.vz);g.a+=l*dt*2.2;if(l<.35&&g.rest)continue;const d=l*dt,t=P.ray(g.x,g.y,g.z,g.vx/l,g.vy/l,g.vz/l,d+.07);if(t<d+.07){const R=P.R,k=g.vx*R.nx+g.vy*R.ny+g.vz*R.nz;g.x+=g.vx/l*Math.max(0,t-.07);g.y+=g.vy/l*Math.max(0,t-.07);g.z+=g.vz/l*Math.max(0,t-.07);g.vx=(g.vx-1.42*k*R.nx)*.66;g.vy=(g.vy-1.42*k*R.ny)*.66;g.vz=(g.vz-1.42*k*R.nz)*.66;if(-k>1.5&&g.n++<6)this.ev.push({t:'clink',x:g.x,y:g.y,z:g.z,v:-k,m:R.m});g.rest=R.ny>.7&&hyp(g.vx,g.vy,g.vz)<1.2}else{g.x+=g.vx*dt;g.y+=g.vy*dt;g.z+=g.vz*dt}}}
  boom(g){this.ev.push({t:'boom',x:g.x,y:g.y,z:g.z,u:g.u});this.hear({x:g.x,y:g.y,z:g.z,team:g.u.team},55);for(const v of this.units){if(v.st!=='alive'||v.team===g.u.team&&v!==g.u)continue;const d=hyp(v.x-g.x,v.y+.9-g.y,v.z-g.z);if(d>6.4)continue;if(!P.see(g.x,g.y+.35,g.z,v.x,v.y+1.1,v.z)&&!P.see(g.x,g.y+.35,g.z,v.x,v.y+.5,v.z))continue;const k=1-Math.max(0,d-1.6)/4.8;this.hurt(v,g.u,(v===g.u?.6:1)*130*k,{gun:'nade'})}}
  // ---- the dragon: comes from behind the caller, burns a lane in front of him and is gone
  summon(u){if(u.call<1||this.drag||u.st!=='alive'||this.over)return false;u.call=0;const f=[Math.sin(u.yaw),Math.cos(u.yaw)];this.drag={t:0,u,team:u.team,x0:u.x,z0:u.z,y0:u.y,f,yaw:u.yaw,s:-78,x:0,y:60,z:0,px:0,py:60,pz:0,breath:0,lay:0};this.lane(this.drag);Object.assign(this.drag,{px:this.drag.x,py:this.drag.y,pz:this.drag.z});this.ev.push({t:'roar',u,x:u.x,z:u.z});return true}
  lane(d){const s=d.s,k=s<0?cl(-s/78,0,1):0,c=s>52?(s-52)/60:0;d.x=d.x0+d.f[0]*s;d.z=d.z0+d.f[1]*s;d.y=Math.max(d.y0,W.landH(cl(d.x,-46,46),cl(d.z,-66,66)))*.4+d.y0*.6+12.5+k*k*34+c*c*26}
  wyrm(dt){const d=this.drag;if(d){d.t+=dt;d.px=d.x;d.py=d.y;d.pz=d.z;const v=d.s<-20?34:d.s<52?25:32;d.s+=v*dt;this.lane(d);const b=d.s+11;d.breath=b>7&&b<54?1:0;if(d.breath){if(!d.on){d.on=1;this.ev.push({t:'dbreath',x:d.x,z:d.z})}d.aim=[d.x0+d.f[0]*b,0,d.z0+d.f[1]*b];d.aim[1]=P.floor(d.aim[0],d.aim[2],d.y0+3);d.lay-=dt;if(d.lay<=0){d.lay=.10;if(Math.abs(d.aim[0])<45&&Math.abs(d.aim[2])<65)this.fires.push({x:d.aim[0]+(this.R()-.5)*1.4,y:d.aim[1],z:d.aim[2]+(this.R()-.5)*1.4,r:3.3,T:3.4+this.R()*.8,t:0,u:d.u,team:d.team})}}if(d.s>170)this.drag=null}
    for(let i=this.fires.length-1;i>=0;i--){const f=this.fires[i];f.t+=dt;if(f.t>f.T)this.fires.splice(i,1)}
    if(this.fires.length)for(const u of this.units){if(u.st!=='alive')continue;let h=null;for(const f of this.fires)if(f.team!==u.team&&f.t>.12&&f.t<f.T-.5&&hyp(u.x-f.x,u.z-f.z)<f.r&&u.y<f.y+2.6&&u.y>f.y-1.5){h=f;break}u.burn=h?1:Math.max(0,(u.burn||0)-dt*.8);if(h){u.fd=(u.fd||0)+dt;if(u.fd>.12){this.hurt(u,h.u,170*u.fd,{gun:'fire'});u.fd=0}}}}
  // ==== heads of the others
  // the enemy each one deals with: seen by eye, heard, or felt
  sense(u,A){const ey=this.eye(u),s=Math.sin(u.yaw),c=Math.cos(u.yaw);let b=null,bs=1e9;for(const v of this.units){if(v.team===u.team||v.st!=='alive')continue;const dx=v.x-u.x,dz=v.z-u.z,d=hyp(dx,dz),f=(dx*s+dz*c)/(d||1);const mad=A.hitBy&&A.hitBy.u===v&&this.t-A.hitBy.t<2;if(d>(mad?70:ENG[u.gun])||f<(v===A.tgt?-.2:.35)&&!(d<6&&v.spd>3)&&!mad)continue;if(!P.see(u.x,ey,u.z,v.x,v.y+1.5-.5*(v.cr||0),v.z)&&!P.see(u.x,ey,u.z,v.x,v.y+1.05-.4*(v.cr||0),v.z))continue;const sc=d*(v===A.tgt?.62:1)*(mad?.6:1)+(v.inv>0?30:0);if(sc<bs){bs=sc;b=v}}
    if(b){if(b!==A.tgt){const far=hyp(b.x-u.x,b.z-u.z);A.on=0;A.react=(.62-.40*u.sk)*(.75+this.R()*.5)+far*.006+(b.isP&&u.team?.10+(b.st==='alive'&&far>30?.15:0):0);A.tgt=b;A.burst=0}A.see=this.t;A.mem={x:b.x,y:b.y,z:b.z,t:this.t};A.vis=true}else{A.vis=false;if(A.tgt&&this.t-A.see>2.6)A.tgt=null;if(!A.tgt)for(const n of this.noise)if(n.team!==u.team&&hyp(n.x-u.x,n.z-u.z)<n.r&&(!A.mem||this.t-A.mem.t>1.5))A.mem={x:n.x+(this.R()-.5)*4,y:n.y,z:n.z+(this.R()-.5)*4,t:this.t,h:1}}}
  go(u,A,n,o={}){const a=N.at(u.x,u.y,u.z);if(n<0||a<0){A.path=null;return false}if(this.pn===this.n&&!o.now){A.again=.05;return false}this.pn=this.n;const T=u.team;const p=N.path(a,n,m=>{let k=0;const x=N.cx(m),z=N.cz(m);if(o.fear&&A.mem){const d=hyp(x-A.mem.x,z-A.mem.z);if(d<9)k+=1.5}for(const f of this.fires)if(hyp(x-f.x,z-f.z)<f.r+1)k+=8;return k});A.path=p;A.pi=0;A.stuck=0;return!!p}
  // a place near by: cover from the threat (hide) or a view of it with something in front (fight)
  place(u,A,hide){const m=A.mem,rng=GUNS[u.gun].rng,mid=(rng[0]+rng[1])/2;let b=-1,bs=-1e9;const tries=hide?22:16;for(let k=0;k<tries;k++){const a=this.R()*6.283,r=1.5+this.R()*(hide?9:7),x=u.x+Math.sin(a)*r,z=u.z+Math.cos(a)*r,n=N.at(x,u.y,z);if(n<0)continue;const X=N.cx(n),Z=N.cz(n),Y=N.HT[n];if(Math.abs(Y-u.y)>2.5)continue;const bit=N.bit(X,Z,m.x,m.z),lo=N.CV[n]&bit,hi=N.HI[n]&bit,d=hyp(X-m.x,Z-m.z);let s=-r*.35+this.R()*1.5;if(hide){const v=P.see(X,Y+1.0,Z,m.x,m.y+1.5,m.z);if(v)s-=12;if(hi)s+=4;else if(lo)s+=3;s+=Math.min(d,20)*.1}else{if(!P.see(X,Y+1.6,Z,m.x,m.y+1.4,m.z))s-=9;if(lo&&!hi)s+=5;s-=Math.abs(d-mid)*.22}for(const v of this.units)if(v!==u&&v.st==='alive'&&hyp(v.x-X,v.z-Z)<2)s-=4;if(s>bs){bs=s;b=n}}return b}
  roam(u,A){const s=u.team?-1:1,T=this.units.filter(v=>v.team!==u.team&&v.st==='alive');A.mode='go';
    // often towards somebody, otherwise a place of one's own lane, on the enemy's half as often as on ours
    if(T.length&&this.R()<.62){const v=T.sort((a,b)=>hyp(a.x-u.x,a.z-u.z)-hyp(b.x-u.x,b.z-u.z))[this.R()*Math.min(3,T.length)|0];const a=this.R()*6.28,r=6+this.R()*8;A.goal=N.at(v.x+Math.sin(a)*r,v.y,v.z+Math.cos(a)*r)}
    else{const L=SPOTS.filter(p=>p[3]===u.lane||this.R()<.3),p=L[this.R()*L.length|0]||SPOTS[0],q=this.R()<.55?-s:s;A.goal=N.at(p[0]+(this.R()-.5)*3,p[1],p[2]*q+(this.R()-.5)*3);if(this.R()<.3)u.lane=this.R()*4|0}
    this.go(u,A,A.goal)}
  think(u,dt){const A=u.ai,q=u.q||(u.q=newInput()),G=GUNS[u.gun];A.think-=dt;if(A.think<=0){A.think=.13+this.R()*.06;this.sense(u,A)}q.mx=q.mz=0;q.run=q.crouch=q.fire=q.aim=q.jump=q.stop=false;const T=A.tgt,m=A.mem,fresh=m&&this.t-m.t<5;let face=null,pit=0;const low=u.hp<38||u.rl>0&&!G.shell||u.ammo<=0;
    // a bomb at the feet: away from it
    let flee=null;for(const g of this.nades)if(g.u.team!==u.team&&hyp(g.x-u.x,g.z-u.z)<6&&g.t<1.3-.6*u.sk)flee=g;for(const f of this.fires)if(hyp(f.x-u.x,f.z-u.z)<f.r+1.5)flee=f;
    if(A.again>0){A.again-=dt;if(A.again<=0)A.redo=1}
    if(T&&fresh){A.on+=A.vis?dt:0;
      if(A.mode!=='fight'&&A.mode!=='hide'){A.mode=low?'hide':'fight';A.mt=0;A.path=null}A.mt-=dt;
      if(A.mt<=0||A.redo){A.redo=0;const hide=low||A.mode==='fight'&&this.R()<.18+.25*u.sk&&u.hp<75;A.mode=hide?'hide':'fight';A.mt=hide?1.4+this.R()*1.2:1.3+this.R()*1.9;const n=this.place(u,A,hide);if(n>=0)this.go(u,A,n);A.cr=this.R()<.3?1:0}
      if(!A.path||A.pi>=A.path.length){// at the place: sway a little, duck between bursts where there is something to duck behind
        const n=N.at(u.x,u.y,u.z),cov=n>=0&&N.CV[n]&N.bit(u.x,u.z,m.x,m.z);if(A.mode==='hide')q.crouch=!!cov;else if(cov&&A.pause>.25)q.crouch=true;else{A.jit-=dt;if(A.jit<=0){A.jit=.35+this.R()*.8;A.jd=this.R()<.25?0:this.R()<.5?1:-1}q.mx=A.jd*(.45+.4*u.sk);q.crouch=A.cr===1&&u.gun!=='shotgun'}}
    }else if(fresh&&!T){if(A.mode!=='hunt'&&(this.R()<dt*2.5||m.h)){A.mode='hunt';A.path=null;const n=N.at(m.x,m.y,m.z);if(!m.h||this.R()<.6)this.go(u,A,n,{fear:0});else A.mode='go'}}
    if((A.mode==='fight'||A.mode==='hide')&&(!T||!fresh)){A.mode='go';A.path=null;A.hold=.2+this.R()*.7}
    if(!A.path||A.pi>=A.path.length){if(A.mode==='go'||A.mode==='hunt'){A.hold-=dt;if(A.hold<=0){A.hold=.5+this.R()*(u.gun==='sniper'?4.5:1.8);this.roam(u,A)}}}
    if(flee){const a=Math.atan2(u.x-flee.x,u.z-flee.z)-u.yaw;q.mz=Math.cos(a);q.mx=-Math.sin(a);q.run=false;q.crouch=false}
    else if(A.path&&A.pi<A.path.length){// along the way, cutting corners that are clear
      A.cut=(A.cut||0)-dt;if(A.cut<=0){A.cut=.22;const a=N.at(u.x,u.y,u.z);if(a>=0)for(let k=Math.min(A.path.length-1,A.pi+7);k>A.pi;k--)if(N.straight(a,A.path[k])){A.pi=k;break}}
      const n=A.path[A.pi],tx=N.cx(n),tz=N.cz(n),d=hyp(tx-u.x,tz-u.z);if(d<.55)A.pi++;const w=Math.atan2(tx-u.x,tz-u.z),r=wrap(w-u.yaw);q.mz=Math.cos(r);q.mx=-Math.sin(r);if(!(T&&A.vis)){face=w;const hot=fresh&&!m.h;q.run=!hot&&Math.abs(r)<.6&&A.path.length-A.pi>1&&u.rl<=0||A.mode==='hide'&&Math.abs(r)<.6}
      if(u.spd<.7&&u.grounded){A.stuck+=dt;if(A.stuck>.45)q.jump=true;if(A.stuck>1.1){A.path=null;A.hold=0;A.stuck=0}}else A.stuck=Math.max(0,A.stuck-dt*2)}
    // keep a little room between friends
    for(const v of this.units)if(v!==u&&v.st==='alive'&&v.team===u.team){const dx=u.x-v.x,dz=u.z-v.z,d=hyp(dx,dz);if(d<1.1&&Math.abs(u.y-v.y)<1.5){const a=Math.atan2(dx,dz)-u.yaw+.4,k=(1.1-d)*1.2;q.mz+=Math.cos(a)*k;q.mx-=Math.sin(a)*k}}
    // ---- eyes and gun
    let shootIt=false;if(T&&(A.vis||this.t-A.see<.9)){const X=A.vis?T.x:m.x,Z=A.vis?T.z:m.z,Y=(A.vis?T.y:m.y)+(u.gun==='sniper'||u.sk>.62&&T.id%2?1.42:1.12)-.42*(T.cr||0),dx=X-u.x,dz=Z-u.z,d=hyp(dx,dz);A.react-=dt;
      // how far off the mark: much at first, less with time; more when either side moves; more when too many aim at the player
      const crowd=T.isP?this.units.filter(v=>v.ai&&v.team&&v.st==='alive'&&v.ai.tgt===T&&v.ai.vis&&v.id<u.id).length:0,lim=this.skill>.6?3:2;const cross=Math.abs(T.vx*dz-T.vz*dx)/(d*d+1);const amp=(.0125+.050*Math.exp(-A.on/(.9-.45*u.sk)))*(1.75-1.25*u.sk)*(1+cross*2.2)*(1+cl(u.spd/6,0,1)*.5)*(crowd>=lim?2.6:1)*(T.isP&&u.team?1.15:1)*(u.gun==='sniper'?.62:1)+.10/(d+2);
      A.nx+=dt*2.1;A.ny+=dt*1.7;A.ex=(Math.sin(A.nx*1.3)+Math.sin(A.nx*2.9+u.seed*9)*.6)*amp*.75;A.ey=(Math.sin(A.ny*1.7+2)+Math.sin(A.ny*3.3)*.5)*amp*.55;face=Math.atan2(dx,dz)+A.ex;pit=Math.atan2(Y-this.eye(u),d)+A.ey;q.aim=d>9&&u.gun!=='shotgun';
      const off=hyp(wrap(face-u.yaw),pit-u.pitch);A.pause-=dt;if(A.vis&&A.react<=0&&off<Math.max(.035,.42/d)&&A.pause<=0&&!(u.gun==='shotgun'&&d>21)&&!(u.gun==='sniper'&&u.ads<.95)&&!q.crouch|0){shootIt=true}
      if(shootIt){if(A.burst<=0){A.burst=u.gun==='rifle'?(d<11?8:3+this.R()*4):u.gun==='smg'?(d<9?16:5+this.R()*6):1}if(u.cd<=0&&u.pump<=0){A.burst--;if(A.burst<=0)A.pause=(u.gun==='sniper'?.45+this.R()*.7:u.gun==='shotgun'?.05+this.R()*.25:.22+this.R()*.55)*(1.35-.6*u.sk)}}
      // a bomb for someone behind cover
      if(!A.vis&&this.t-A.see>.7&&u.nade>0&&d>9&&d<26&&this.R()<dt*(.12+.4*u.sk)&&Math.abs(wrap(Math.atan2(dx,dz)-u.yaw))<.3){q.nade=true;q.tv=Math.sqrt(GRAV*d/Math.sin(2*.62))*.94;pit=.46;u.pitch=.46;A.pause=.9}}
    else if(fresh)face=face??Math.atan2(m.x-u.x,m.z-u.z);else if(face===null){A.lt=(A.lt||0)-dt;if(A.lt<=0){A.lt=.8+this.R()*1.6;A.lw=(u.team?0:PI)+(this.R()-.5)*2.2}face=A.lw}
    u.easy=!T&&!fresh?1:0;q.fire=shootIt;
    // turning like a person: quick, but not at once
    if(face!==null){const e=wrap(face-u.yaw),k=T?46+44*u.sk:30,c=2*Math.sqrt(k)*.92,mx=T?5+5*u.sk:4.2;A.vy+=(e*k-A.vy*c)*dt;A.vy=cl(A.vy,-mx,mx);u.yaw=wrap(u.yaw+A.vy*dt);const f=pit-u.pitch;A.vp+=(f*k-A.vp*c)*dt;u.pitch=cl(u.pitch+A.vp*dt,-1.2,1.2)}
    // a fresh magazine when it is quiet
    if(!T&&u.ammo<G.mag*.55&&u.rl<=0&&!fresh)q.rl=true;if(G.shell&&u.rl>0&&T&&A.vis&&u.ammo>1)q.stop=true}
}
// ray from the origin to a ball or an upright capsule at (x,y,z): distance or -1
function ball(x,y,z,dx,dy,dz,r){const b=x*dx+y*dy+z*dz,c=x*x+y*y+z*z-r*r,D=b*b-c;if(D<0)return-1;const t=b-Math.sqrt(D);return t>0?t:c<0?0:-1}
function caps(x,y,z,dx,dy,dz,y0,y1,r){const A=dx*dx+dz*dz,B=x*dx+z*dz,C=x*x+z*z-r*r,D=B*B-A*C;let t=-1;if(A>1e-8&&D>=0){t=(B-Math.sqrt(D))/A;if(t<0&&C<0)t=0;const h=dy*t-y;if(t<0||h<y0||h>y1)t=-1}const a=ball(x,y+y0,z,dx,dy,dz,r),b=ball(x,y+y1,z,dx,dy,dz,r);if(a>=0&&(t<0||a<t))t=a;if(b>=0&&(t<0||b<t))t=b;return t}
