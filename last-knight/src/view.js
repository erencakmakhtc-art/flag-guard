// Chooses clips for every soldier and hands the poses to the crowd renderer.
import {Q} from './gfx.js';
const UP=[['sIdle','sRun'],['pIdle','pRun'],['bIdle','bRun'],['idleM','runM']];const cl=(x,a,b)=>x<a?a:x>b?b:x;
export class ArmyView{
  constructor(army){this.a=army;this.rows=new Map();this.free=[];for(let i=army.max-1;i>=0;i--)this.free.push(i);this.f=0}
  reset(){this.rows.clear();this.free.length=0;for(let i=this.a.max-1;i>=0;i--)this.free.push(i)}
  st(u){let v=this.rows.get(u);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),hp:[0,0,0],fresh:true,ph:u.seed*3,lean:0,s:{},tq:new Float32Array(64),thp:[0,0,0]};this.rows.set(u,v)}return v}
  draw(sim,al,dt,cam,focus,me){const A=this.a;A.begin(cam);this.f++;for(const u of sim.units){if(u.isP&&!me)continue;if(u.st==='gone'||(u.isP&&(u.st==='cata'||u.st==='launch')))continue;const v=this.st(u),s=v.s;s.x=u.px+(u.x-u.px)*al;s.y=u.py+(u.y-u.py)*al;s.z=u.pz+(u.z-u.pz)*al;if(Math.hypot(u.x-u.px,u.z-u.pz)>3){s.x=u.x;s.y=u.y;s.z=u.z}s.scale=u.scale;const dc=Math.hypot(s.x-cam.position.x,s.z-cam.position.z);const vis=A.vis(s);if(!vis&&dc>26){v.fresh=true;continue}
      s.kind=u.kind;s.team=u.tint;s.seed=u.seed;s.flash=u.flash;const st=dc>120*Q.lod?3:dc>70*Q.lod?2:1;if(st===1||v.fresh||(this.f+u.id)%st===0)this.pose(u,v,s,dt*st);else A.slide(s,v.row,s.x-v.lx,s.y-v.ly,s.z-v.lz);v.lx=s.x;v.ly=s.y;v.lz=s.z;A.put(s,v.row)}A.end()}
  pose(u,v,s,dt){const A=this.a,P=A.pack,q=v.tq,hp=v.thp;s.q=v.q;s.hp=v.hp;s.yaw=u.yaw;s.tum=u.tum;let rate=16;const UPc=UP[u.kind];v.ph+=dt;hp[0]=hp[1]=hp[2]=0;
    if(u.st==='fly'){A.sample(P.clip('fly'),v.ph,q,hp,1,0,16);const f=u.fly,k=f?cl(f.t/f.T,0,1):0;s.tum=null;const land=k>.86;if(land)A.sample(P.clip('land'),0,q,hp,(k-.86)/.14,0,16);rate=20}
    else if(u.st==='air'){A.sample(P.clip('fly'),v.ph*1.7+u.seed*3,q,hp,1,0,16);rate=14}
    else if(u.st==='down'||u.st==='dead'){if(v.wasAir&&v.lt){/* he meets the ground as he was turning: carry the turn into the pose and let it settle from there */const[a,b,c,d]=v.lt,h=v.lw/2,S=Math.sin(h),C=Math.cos(h),m=(p,q)=>[p[3]*q[0]+p[0]*q[3]+p[1]*q[2]-p[2]*q[1],p[3]*q[1]-p[0]*q[2]+p[1]*q[3]+p[2]*q[0],p[3]*q[2]+p[0]*q[1]-p[1]*q[0]+p[2]*q[3],p[3]*q[3]-p[0]*q[0]-p[1]*q[1]-p[2]*q[2]],Y=[0,S,0,C],Z=[0,-Math.sin(u.yaw/2),0,Math.cos(u.yaw/2)],R=m(m(m(Z,[a,b,c,d]),Y),v.q.slice(0,4));for(let i=0;i<4;i++)v.q[i]=R[i];v.hp[0]=v.hp[2]=0;v.hp[1]=(v.ly-s.y)/u.scale;v.lt=null}s.tum=null;const c=P.clip(u.dieV||'dieBack');A.sample(c,Math.min(c.dur-.001,u.dead),q,hp,1,0,16);v.gr=v.wasAir?0:(v.gr??9)+dt;rate=v.gr<.4?11:22}
    else{const sp=u.spd/u.scale;let legs,lt;if(sp<.35){legs=u.kind===3?'idleM':'stand';lt=v.ph}else{const m=Math.atan2(u.vx,u.vz)-u.yaw,f=Math.cos(m),r=Math.sin(m);const run=sp>2.7&&f>.2;legs=f>.45?(run?(u.kind===3?'runM':'run'):'walk'):f<-.45?'back':r>0?'strL':'strR';const c=P.clip(legs);v.lp=(v.lp||0)+dt*cl(sp/c.speed,.5,run?2.1:2.4);lt=v.lp}
      A.sample(P.clip(legs),lt,q,hp,1,0,16);if(u.kind!==3||sp<=.35)A.sample(P.clip(sp>2.2?UPc[1]:UPc[0]),sp>2.2?lt*.7/.75:v.ph+u.seed*4,q,null,1,1,10);
      if(u.cheer)A.sample(P.clip('cheer'),(v.ph*.9)%1.35,q,null,1,1,10);if(u.guard>0){A.sample(P.clip('guard'),v.ph,q,null,1,1,10);rate=30}
      if(u.act){const a=u.act,c=u.isP?null:P.clip(a.k);if(c){const full=a.k==='land'||u.kind===3&&a.k[0]==='m';const w=cl(Math.min(u.at/.10,(a.dur-u.at)/.18),0,1);A.sample(c,cl(u.at,0,c.dur-.001),q,full?hp:null,w,full?0:1,full?16:10);rate=34}}}
    v.wasAir=u.st==='air';const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const Q0=v.q;for(let b=0;b<64;b+=4){let x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];if(k<1){const e=1-k,d=x*Q0[b]+y*Q0[b+1]+z*Q0[b+2]+w*Q0[b+3]<0?-k:k;x=Q0[b]*e+x*d;y=Q0[b+1]*e+y*d;z=Q0[b+2]*e+z*d;w=Q0[b+3]*e+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}Q0[b]=x;Q0[b+1]=y;Q0[b+2]=z;Q0[b+3]=w}for(let i=0;i<3;i++)v.hp[i]+=(hp[i]-v.hp[i])*k;
    if(u.st==='air'){v.lt=u.tum&&u.tum.slice();v.lw=u.yaw}
    if(s.tum){v.hp[0]=v.hp[1]=v.hp[2]=0}A.pose(s,v.row)}
}
