// Chooses clips for every soldier and hands the poses to the crowd renderer.
import {Q} from './gfx.js';import {ACTS,adiff} from './sim.js';
const UP=[['sIdle','sRun'],['pIdle','pRun'],['bIdle','bRun'],['idleM','runM']];const cl=(x,a,b)=>x<a?a:x>b?b:x;
export class ArmyView{
  constructor(army){this.a=army;this.rows=new Map();this.free=[];for(let i=army.max-1;i>=0;i--)this.free.push(i);this.f=0}
  reset(){this.rows.clear();this.free.length=0;for(let i=this.a.max-1;i>=0;i--)this.free.push(i)}
  st(u){let v=this.rows.get(u);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),hp:[0,0,0],fresh:true,ph:u.seed*3,lean:0,s:{},tq:new Float32Array(64),thp:[0,0,0]};this.rows.set(u,v)}return v}
  draw(sim,al,dt,cam,focus,me){const A=this.a;A.begin(cam);this.f++;for(const u of sim.units){if(u.isP&&!me)continue;if(u.st==='wait'){const v=this.rows.get(u);if(v)v.gone=1;continue}const v=this.st(u),s=v.s;if(v.gone){v.gone=0;v.fresh=true}s.x=u.px+(u.x-u.px)*al;s.y=u.py+(u.y-u.py)*al;s.z=u.pz+(u.z-u.pz)*al;if(Math.hypot(u.x-u.px,u.z-u.pz)>3){s.x=u.x;s.y=u.y;s.z=u.z}s.scale=u.isP?1.05+2.45*(u.grow||0):u.scale;const dc=Math.hypot(s.x-cam.position.x,s.z-cam.position.z);const vis=u.isP||A.vis(s);if(!u.isP&&dc<(me?1.7:1.9)*(u.scale>2?0:1)){v.fresh=true;continue}if(!vis&&dc>26){v.fresh=true;continue}
      s.kind=u.isP?4:u.lord?5:u.kind;s.team=u.team;s.seed=u.seed;s.flash=u.isP?u.flash*.35:u.flash;const st=dc>95*Q.lod?3:dc>50*Q.lod?2:1;if(st===1||v.fresh||(this.f+u.id)%st===0){this.pose(u,v,s,dt*st);if(u.isP)this.grip(v)}A.put(s,v.row)}A.end()}
  // the right hand of the man posed last, as a matrix for things held in it
  grip(v){const W=this.a.W,o=9*12,j=this.a.J[9],h=this.hand=this.hand||new Float32Array(12);for(let r=0;r<3;r++){const q=o+r*4;h[r*4]=W[q];h[r*4+1]=W[q+1];h[r*4+2]=W[q+2];h[r*4+3]=W[q+3]-(W[q]*j[0]+W[q+1]*j[1]+W[q+2]*j[2])}}
  // the hero runs where he goes and turns to where he looks when he strikes, blocks or aims
  face(u,v,dt){const busy=u.act||u.guard>0||u.chg>.12||u.draw>0||!u.grounded,w=busy||u.st==='dead'?u.yaw:u.spd>1?Math.atan2(u.vx,u.vz):v.by??u.yaw;if(v.by===undefined||v.fresh)v.by=w;const m=(busy?26:11)*dt;v.by+=cl(adiff(w,v.by),-m,m);return v.by}
  hero(u,q,hp){const A=this.a,P=A.pack,a=u.act;if(!u.grounded&&!(a&&a.T)){A.sample(P.clip('fly'),u.at,q,hp,.55,0,16)}
    if(u.slam||a&&a.k==='S'){A.sample(P.clip('chop'),.42,q,null,1,1,10);return}
    if(a&&a.k==='K'){/* a kick: the right leg swings up and out */const k=Math.sin(Math.min(1,u.at/a.dur*1.08)*Math.PI),t=-1.55*k,s=Math.sin(t/2),c=Math.cos(t/2);for(const[b,f]of[[13,1]]){const i=b*4,x=q[i],y=q[i+1],z=q[i+2],w=q[i+3];q[i]=s*w+c*x;q[i+1]=c*y-s*z;q[i+2]=c*z+s*y;q[i+3]=c*w-s*x}return}
    if(a&&a.T){const n={A:'slashA',B:'slashB',O:'chop',H:'slashB'}[a.k]||'chop',c=P.clip(n),h=ACTS[n].hit,t=u.at<a.hit?h*(.34+.66*u.at/a.hit):h+(u.at-a.hit)/(a.dur-a.hit)*(c.dur-h)*.8;A.sample(c,Math.min(c.dur-.001,t),q,null,cl(Math.min(u.at/.045+.3,(a.dur-u.at)/.10),0,1),1,10);return}
    if(u.chg>.12&&!(u.guard>0))A.sample(P.clip('slashB'),.16,q,null,cl((u.chg-.12)/.2,0,1),1,10)}
  pose(u,v,s,dt){const A=this.a,P=A.pack,q=v.tq,hp=v.thp;s.q=v.q;s.hp=v.hp;s.yaw=u.isP?this.face(u,v,dt):u.yaw;s.tum=u.isP?null:u.tum;let rate=16;const UPc=UP[u.kind];v.ph+=dt;hp[0]=hp[1]=hp[2]=0;
    if(u.st==='fly'){A.sample(P.clip('fly'),v.ph,q,hp,1,0,16);const f=u.fly,k=f?cl(f.t/f.T,0,1):0;s.tum=null;const land=k>.86;if(land)A.sample(P.clip('land'),0,q,hp,(k-.86)/.14,0,16);rate=20}
    else if(u.st==='air'){A.sample(P.clip('fly'),v.ph*1.7+u.seed*3,q,hp,1,0,16);rate=14}
    else if(u.st==='down'||u.st==='dead'){s.tum=null;const c=P.clip(u.dieV||'dieBack');A.sample(c,Math.min(c.dur-.001,u.dead),q,hp,1,0,16);rate=v.wasAir?30:22}
    else{const sp=u.isP?u.spd/(1+1.3*(u.grow||0)):u.spd/u.scale*(u.boss?2.6:1);let legs,lt;if(sp<.35){legs=u.kind===3?'idleM':'stand';lt=v.ph}else{const m=Math.atan2(u.vx,u.vz)-s.yaw,f=Math.cos(m),r=Math.sin(m);const run=sp>2.7&&f>.2;legs=f>.45?(run?(u.kind===3?'runM':'run'):'walk'):f<-.45?'back':r>0?'strL':'strR';const c=P.clip(legs);v.lp=(v.lp||0)+dt*cl(sp/c.speed,.5,run?2.1:2.4)*(u.boss?.8:1);lt=v.lp}
      A.sample(P.clip(legs),lt,q,hp,1,0,16);if(u.kind!==3||sp<=.35)A.sample(P.clip(sp>2.2?UPc[1]:UPc[0]),sp>2.2?lt*.7/.75:v.ph+u.seed*4,q,null,1,1,10);
      if(u.cheer)A.sample(P.clip('cheer'),(v.ph*.9)%1.35,q,null,1,1,10);if(u.guard>0){A.sample(P.clip('guard'),v.ph,q,null,1,1,10);rate=30}
      if(u.isP&&!u.cheer){this.hero(u,q,hp);rate=u.act?46:22}else if(u.act){const a=u.act,c=u.isP?null:P.clip(a.k);if(c){const full=a.k==='land'||u.kind===3&&a.k[0]==='m';const w=cl(Math.min(u.at/.10,(a.dur-u.at)/.18),0,1);A.sample(c,cl(u.at,0,c.dur-.001),q,full?hp:null,w,full?0:1,full?16:10);rate=34}}}
    v.wasAir=u.st==='air';const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const Q0=v.q;for(let b=0;b<64;b+=4){let x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];if(k<1){const e=1-k,d=x*Q0[b]+y*Q0[b+1]+z*Q0[b+2]+w*Q0[b+3]<0?-k:k;x=Q0[b]*e+x*d;y=Q0[b+1]*e+y*d;z=Q0[b+2]*e+z*d;w=Q0[b+3]*e+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}Q0[b]=x;Q0[b+1]=y;Q0[b+2]=z;Q0[b+3]=w}for(let i=0;i<3;i++)v.hp[i]+=(hp[i]-v.hp[i])*k;
    if(s.tum){v.hp[0]=v.hp[1]=v.hp[2]=0}A.pose(s,v.row)}
}
