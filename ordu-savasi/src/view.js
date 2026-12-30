// Chooses clips for every soldier and hands the poses to the crowd renderer.
import {Q} from './gfx.js';import {astride} from './ride.js';
const UP=[['sIdle','sRun'],['pIdle','pRun'],['bIdle','bRun'],['idleM','runM']];const cl=(x,a,b)=>x<a?a:x>b?b:x,ad=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// the hero's blows as clips: name and the moment of contact in it
const PA={A:['slashA',.52],B:['slashB',.50],O:['chop',.60],H:['chop',.60]};
export class ArmyView{
  constructor(army,riders,giants){this.a=army;this.h=riders;this.g=giants;this.rows=new Map();this.free=[];for(let i=army.max-1;i>=0;i--)this.free.push(i);this.f=0}
  reset(){this.h.reset();this.g.reset();this.rows.clear();this.free.length=0;for(let i=this.a.max-1;i>=0;i--)this.free.push(i)}
  st(u){let v=this.rows.get(u);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),hp:[0,0,0],fresh:true,ph:u.seed*3,lean:0,s:{},tq:new Float32Array(64),thp:[0,0,0]};this.rows.set(u,v)}return v}
  draw(sim,al,dt,cam,focus,me){const A=this.a;A.begin(cam);this.h.begin(cam,sim.units);this.f++;for(const u of sim.units){if(u.isP&&!me||u.gi)continue;if(u.st==='wait'||u.st==='gone'){this.drop(u);continue}const v=this.st(u),s=v.s;s.x=u.px+(u.x-u.px)*al;s.y=u.py+(u.y-u.py)*al;s.z=u.pz+(u.z-u.pz)*al;if(Math.hypot(u.x-u.px,u.z-u.pz)>3){s.x=u.x;s.y=u.y;s.z=u.z}s.scale=u.scale;if(u.mt){/* a fallen rider leaves the horse where it was hit */const m=v.m=v.m||{x:0,y:0,z:0};if(u.st==='alive'||u.isP&&u.st==='ground'){m.x=s.x;m.y=s.y;m.z=s.z}const o=this.h.put(u,m.x,m.y,m.z,dt);if(u.st==='alive'||u.isP&&u.st==='ground'){s.x=o.x;s.y=o.y-.98*u.scale;s.z=o.z;v.seat=o}else v.seat=null}else v.seat=null;const dc=Math.hypot(s.x-cam.position.x,s.z-cam.position.z);const vis=A.vis(s);if(!vis&&dc>26){v.fresh=true;continue}
      s.kind=u.kind;s.team=u.team;s.seed=u.seed;s.flash=u.flash;const st=dc>120*Q.lod?3:dc>70*Q.lod?2:1;if(st===1||v.fresh||(this.f+u.id)%st===0)this.pose(u,v,s,dt*st);else if(u.mt)A.pose(s,v.row);else A.slide(s,v.row,s.x-v.lx,s.y-v.ly,s.z-v.lz);v.lx=s.x;v.ly=s.y;v.lz=s.z;A.put(s,v.row)}A.end();this.h.end();this.g.draw(sim.giants,al,dt,cam)}
  drop(u){const v=this.rows.get(u);if(v){this.rows.delete(u);this.free.push(v.row)}}
  pose(u,v,s,dt){const A=this.a,P=A.pack,q=v.tq,hp=v.thp;s.q=v.q;s.hp=v.hp;s.yaw=v.seat?v.seat.yaw:u.yaw;s.tum=v.seat?v.seat.tum:u.tum;let rate=16;const UPc=UP[u.kind];v.ph+=dt;hp[0]=hp[1]=hp[2]=0;
    if(u.st==='fly'){A.sample(P.clip('fly'),v.ph,q,hp,1,0,16);const f=u.fly,k=f?cl(f.t/f.T,0,1):0;s.tum=null;const land=k>.86;if(land)A.sample(P.clip('land'),0,q,hp,(k-.86)/.14,0,16);rate=20}
    else if(u.st==='air'){A.sample(P.clip('fly'),v.ph*1.7+u.seed*3,q,hp,1,0,16);rate=14}
    else if(u.st==='down'||u.st==='dead'){s.tum=null;const c=P.clip(u.dieV||'dieBack');A.sample(c,Math.min(c.dur-.001,u.dead),q,hp,1,0,16);rate=v.wasAir?30:22}
    else{const sp=v.seat?0:u.spd/u.scale;let legs,lt;if(sp<.35){legs=u.kind===3?'idleM':'stand';lt=v.ph}else{const m=Math.atan2(u.vx,u.vz)-u.yaw,f=Math.cos(m),r=Math.sin(m);const run=sp>2.7&&f>.2;legs=f>.45?(run?(u.kind===3?'runM':'run'):'walk'):f<-.45?'back':r>0?'strL':'strR';const c=P.clip(legs);v.lp=(v.lp||0)+dt*cl(sp/c.speed,.5,run?2.1:2.4);lt=v.lp}
      A.sample(P.clip(legs),lt,q,hp,1,0,16);if(u.kind!==3||sp<=.35)A.sample(P.clip(sp>2.2?UPc[1]:UPc[0]),sp>2.2?lt*.7/.75:v.ph+u.seed*4,q,null,1,1,10);
      if(u.cheer)A.sample(P.clip('cheer'),(v.ph*.9)%1.35,q,null,1,1,10);if(u.sign>0)A.sample(P.clip('chop'),.40,q,null,Math.min(1,u.sign*4),1,10);if(u.guard>0){A.sample(P.clip('guard'),v.ph,q,null,1,1,10);rate=30}
      if(u.isP&&u.heavyRdy&&!u.act)A.sample(P.clip('chop'),.34,q,null,1,1,10);if(u.isP&&u.act){const a=u.act,m=PA[a.k];if(m){const c=P.clip(m[0]),t=u.at<a.hit?u.at/a.hit*m[1]:m[1]+(u.at-a.hit)/Math.max(.01,a.dur-a.hit)*(c.dur-m[1]);A.sample(c,cl(t,0,c.dur-.001),q,null,cl(Math.min(u.at/.05,(a.dur-u.at)/.14),0,1),1,10);rate=46}}
      if(u.act&&!u.isP){const a=u.act,c=P.clip(a.k);if(c){const full=!v.seat&&(a.k==='land'||u.kind===3&&a.k[0]==='m');const w=cl(Math.min(u.at/.10,(a.dur-u.at)/.18),0,1);A.sample(c,cl(u.at,0,c.dur-.001),q,full?hp:null,w,full?0:1,full?16:10);rate=34}}}
    if(v.seat){hp[0]=hp[1]=hp[2]=0;astride(q,u.isP?cl(ad(u.yaw,u.hy),-1.25,1.25):0,cl(u.spd/12,0,1))}v.wasAir=u.st==='air';const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const Q0=v.q;for(let b=0;b<64;b+=4){let x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];if(k<1){const e=1-k,d=x*Q0[b]+y*Q0[b+1]+z*Q0[b+2]+w*Q0[b+3]<0?-k:k;x=Q0[b]*e+x*d;y=Q0[b+1]*e+y*d;z=Q0[b+2]*e+z*d;w=Q0[b+3]*e+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}Q0[b]=x;Q0[b+1]=y;Q0[b+2]=z;Q0[b+3]=w}for(let i=0;i<3;i++)v.hp[i]+=(hp[i]-v.hp[i])*k;
    if(s.tum){v.hp[0]=v.hp[1]=v.hp[2]=0}A.pose(s,v.row)}
}
