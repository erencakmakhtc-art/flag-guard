// Chooses clips for every soldier and hands the poses to the crowd renderer.
import {Q} from './gfx.js';
const UP=[['sIdle','sRun'],['pIdle','pRun'],['bIdle','bRun'],['idleM','runM']];const cl=(x,a,b)=>x<a?a:x>b?b:x;
export class ArmyView{
  constructor(army){this.a=army;this.rows=new Map();this.free=[];for(let i=army.max-1;i>=0;i--)this.free.push(i);this.f=0}
  reset(){this.rows.clear();this.hr=null;this.free.length=0;for(let i=this.a.max-1;i>=0;i--)this.free.push(i)}
  st(u){let v=this.rows.get(u);if(!v){const row=this.free.pop();if(row===undefined)return null;v={row,q:new Float32Array(64),hp:[0,0,0],fresh:true,ph:u.seed*3,lean:0,s:{},tq:new Float32Array(64),thp:[0,0,0]};this.rows.set(u,v)}return v}
  draw(sim,al,dt,cam,focus,me){const A=this.a;A.begin(cam);this.f++;for(const u of sim.units){if(u.isP&&!me||u.kind>3||u.hidn&&u.st!=='dead')continue;if(u.st==='wait'){/* a man who is gone gives his drawing row back */const o=this.rows.get(u);if(o){this.free.push(o.row);this.rows.delete(u)}continue}if(u.isP&&u.st==='cata')continue;const v=this.st(u),s=v?.s;if(!v)continue;s.x=u.px+(u.x-u.px)*al;s.y=u.py+(u.y-u.py)*al;s.z=u.pz+(u.z-u.pz)*al;if(Math.hypot(u.x-u.px,u.z-u.pz)>3){s.x=u.x;s.y=u.y;s.z=u.z}s.scale=u.scale;const dc=Math.hypot(s.x-cam.position.x,s.z-cam.position.z);const vis=A.vis(s);/* a friend the player walks through is not drawn from the inside */if(!me&&u.team===0&&!u.isP&&dc<.8&&Math.abs(s.y+1.6-cam.position.y)<1.6){v.fresh=true;continue}if(!vis&&dc>26){v.fresh=true;continue}
      s.kind=u.kind;s.lt=u.post?.b==='mil'?1.7:1;s.team=u.team;s.seed=u.seed;s.flash=u.flash;const st=dc>120*Q.lod?3:dc>70*Q.lod?2:1;if(st===1||v.fresh||(this.f+u.id)%st===0)this.pose(u,v,s,dt*st);else A.slide(s,v.row,s.x-v.lx,s.y-v.ly,s.z-v.lz);v.lx=s.x;v.ly=s.y;v.lz=s.z;A.put(s,v.row)}this.host(sim,dt);A.end()}
  // the stream of runners between the tents and the walls: a few poses, many men. Rows: for every kind, three headings (times two phases on a good machine), then one that stands and shakes his weapon
  host(sim,dt){const A=this.a,P=A.pack,H=sim.host;if(!H.length)return;this.ht=(this.ht||0)+dt;const ph=Q.level?2:1,N=3*ph+1;if(!this.hr)this.hr=Array.from({length:4*N},()=>({row:this.free.pop(),q:new Float32Array(64),hp:[0,0,0]}));if(this.hr.some(h=>h.row===undefined))return;
    const use=this.hu=this.hu||new Uint8Array(64);use.fill(0);const S=this.hs=this.hs||{scale:1};for(const m of H){if(m.gone)continue;const b=m.idle?N-1:(m.vx>1.5?2:m.vx<-1.5?0:1)*ph+(ph>1&&m.seed>.5?1:0);use[m.r=m.k*N+b]=1}
    for(let k=0;k<4;k++)for(let b=0;b<N;b++){if(!use[k*N+b])continue;const h=this.hr[k*N+b],idle=b===N-1,yaw=Math.PI+(idle?0:-((b/ph|0)-1)*.42),s={x:0,y:0,z:0,yaw,scale:k===3?1.38:1.08,q:h.q,hp:h.hp,tum:null};
      if(idle){A.sample(P.clip(k===3?'idleM':'stand'),this.ht+k,h.q,h.hp,1,0,16);if(k<3)A.sample(P.clip('cheer'),(this.ht*.9+k*.4)%1.35,h.q,null,1,1,10)}
      else{const c=P.clip(k===3?'runM':'run'),t=this.ht*Math.min(1.9,(k===3?5.2/1.38:6.4/1.08)/c.speed)+b*.31+k*.17;A.sample(c,t,h.q,h.hp,1,0,16);if(k<3)A.sample(P.clip(UP[k][1]),t*.93,h.q,null,1,1,10)}A.pose(s,h.row)}
    for(const m of H){if(m.gone)continue;S.x=m.x;S.y=m.y;S.z=m.z;if(A.vis(S))A.stand(m.k,this.hr[m.r].row,m.x,m.y,m.z,m.seed)}}
  pose(u,v,s,dt){const A=this.a,P=A.pack,q=v.tq,hp=v.thp;s.q=v.q;s.hp=v.hp;s.yaw=u.yaw;s.tum=u.tum;let rate=16;const UPc=UP[u.kind];v.ph+=dt;hp[0]=hp[1]=hp[2]=0;
    if(u.st==='fly'){A.sample(P.clip('fly'),v.ph,q,hp,1,0,16);const f=u.fly,k=f?cl(f.t/f.T,0,1):0;s.tum=null;const land=k>.86;if(land)A.sample(P.clip('land'),0,q,hp,(k-.86)/.14,0,16);rate=20}
    else if(u.st==='air'){A.sample(P.clip('fly'),v.ph*1.7+u.seed*3,q,hp,1,0,16);rate=14}
    else if(u.st==='climb'){v.lp=(v.lp||0)+dt*1.5*(u.stun>0?.2:1);A.sample(P.clip('run'),v.lp,q,hp,1,0,16);A.sample(P.clip('cheer'),(v.lp*1.3)%1.35,q,null,.8,1,10);s.tum=null}
    else if(u.st==='down'||u.st==='dead'){s.tum=null;const c=P.clip(u.dieV||'dieBack');A.sample(c,Math.min(c.dur-.001,u.dead),q,hp,1,0,16);rate=v.wasAir?30:22}
    else{const sp=u.spd/u.scale*(u.boss?2.6:1);let legs,lt;if(sp<.35){legs=u.kind===3?'idleM':'stand';lt=v.ph}else{const m=Math.atan2(u.vx,u.vz)-u.yaw,f=Math.cos(m),r=Math.sin(m);const run=sp>2.7&&f>.2;legs=f>.45?(run?(u.kind===3?'runM':'run'):'walk'):f<-.45?'back':r>0?'strL':'strR';const c=P.clip(legs);v.lp=(v.lp||0)+dt*cl(sp/c.speed,.5,run?2.1:2.4)*(u.boss?.8:1);lt=v.lp}
      A.sample(P.clip(legs),lt,q,hp,1,0,16);if(u.kind!==3||sp<=.35)A.sample(P.clip(sp>2.2?UPc[1]:UPc[0]),sp>2.2?lt*.7/.75:v.ph+u.seed*4,q,null,1,1,10);
      if(u.cheer)A.sample(P.clip('cheer'),(v.ph*.9)%1.35,q,null,1,1,10);if(u.guard>0){A.sample(P.clip('guard'),v.ph,q,null,1,1,10);rate=30}
      if(u.act){const a=u.act,c=u.isP?null:P.clip(a.k);if(c){const full=a.k==='land'||u.kind===3&&a.k[0]==='m';const w=cl(Math.min(u.at/.10,(a.dur-u.at)/.18),0,1);A.sample(c,cl(u.at,0,c.dur-.001),q,full?hp:null,w,full?0:1,full?16:10);rate=34}}}
    v.wasAir=u.st==='air';const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const Q0=v.q;for(let b=0;b<64;b+=4){let x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];if(k<1){const e=1-k,d=x*Q0[b]+y*Q0[b+1]+z*Q0[b+2]+w*Q0[b+3]<0?-k:k;x=Q0[b]*e+x*d;y=Q0[b+1]*e+y*d;z=Q0[b+2]*e+z*d;w=Q0[b+3]*e+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}Q0[b]=x;Q0[b+1]=y;Q0[b+2]=z;Q0[b+3]=w}for(let i=0;i<3;i++)v.hp[i]+=(hp[i]-v.hp[i])*k;
    if(s.tum){v.hp[0]=v.hp[1]=v.hp[2]=0}A.pose(s,v.row)}
}
