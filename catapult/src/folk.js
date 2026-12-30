// Men, giants and beasts: picks clips and hands the poses to the crowd renderer.
import {Q} from './gfx.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x;const UP=[['sIdle','sRun'],['pIdle','pRun'],['bIdle','bRun'],['idleM','runM']];const DIE=['dieBack','dieFront','dieSpin'];
export class Folk{
  constructor(army){this.a=army;this.rows=new Map();this.free=[];for(let i=army.max-1;i>0;i--)this.free.push(i);this.f=0}
  reset(){this.rows.clear();this.free.length=0;for(let i=this.a.max-1;i>0;i--)this.free.push(i)}
  st(e){let v=this.rows.get(e);if(!v){if(!this.free.length)return null;v={row:this.free.pop(),q:new Float32Array(64),hp:[0,0,0],tq:new Float32Array(64),thp:[0,0,0],s:{},ph:e.seed*5,fresh:true};this.rows.set(e,v)}return v}
  sweep(E){const S=new Set(E);for(const[e,v]of this.rows)if(!S.has(e)){this.free.push(v.row);this.rows.delete(e)}}
  draw(E,al,dt,cam,hx,hy){const A=this.a;this.f++;if(this.f%20===0)this.sweep(E);for(const e of E){if(e.k!=='man'&&e.k!=='giant')continue;const x=e.px+(e.x-e.px)*al,y=e.py+(e.y-e.py)*al,z=e.pz+(e.z-e.pz)*al,s0={x,y,z,scale:e.scale||1.45};const d=Math.hypot(x-cam.position.x,y-cam.position.y,z-cam.position.z);if(d>230||!A.vis(s0))continue;const v=this.st(e);if(!v)continue;const s=v.s;s.x=x;s.y=y;s.z=z;s.scale=s0.scale;s.kind=e.k==='giant'?3:e.kind;s.team=e.team??1;s.seed=e.seed;s.flash=0;this.pose(e,v,s,dt,hx,hy);A.put(s,v.row)}}
  pose(e,v,s,dt,hx,hy){const A=this.a,P=A.pack,q=v.tq,hp=v.thp;s.q=v.q;s.hp=v.hp;s.yaw=e.yaw||0;s.tum=null;let rate=16;v.ph+=dt;hp[0]=hp[1]=hp[2]=0;const near=e.x-hx<45&&e.x>hx-20;
    if(e.st==='air'){A.sample(P.clip('fly'),v.ph*1.9+e.seed*3,q,hp,1,0,16);rate=14;/* spins about its middle */const w=e.sp,h=dt*.5;let[a,b,c,d]=e.q;const na=a+h*(w[0]*d+w[1]*c-w[2]*b),nb=b+h*(w[1]*d+w[2]*a-w[0]*c),nc=c+h*(w[2]*d+w[0]*b-w[1]*a),nd=d-h*(w[0]*a+w[1]*b+w[2]*c),l=1/Math.hypot(na,nb,nc,nd);e.q=[na*l,nb*l,nc*l,nd*l];s.tum=e.q}
    else if(e.st==='down'){const c=P.clip(DIE[e.id%3]);A.sample(c,Math.min(c.dur-.001,.42+e.t),q,hp,1,0,16);rate=26}
    else if(e.st==='fall'){const c=P.clip('dieBack');A.sample(c,Math.min(c.dur-.001,e.t*.62),q,hp,1,0,16);rate=24}
    else if(e.k==='giant'){A.sample(P.clip('idleM'),v.ph*.7,q,hp,1,0,16);if(near){const c=P.clip('mTaunt');A.sample(c,(v.ph*.8)%c.dur,q,hp,.85,0,16)}}
    else if(e.st==='run'){A.sample(P.clip('run'),v.ph*1.15,q,hp,1,0,16);A.sample(P.clip('cheer'),(v.ph*1.6)%1.35,q,null,.75,1,10);rate=20}
    else{const U=UP[e.kind];A.sample(P.clip('stand'),v.ph,q,hp,1,0,16);A.sample(P.clip(U[0]),v.ph+e.seed*4,q,null,1,1,10);if(e.cheer)A.sample(P.clip('cheer'),(v.ph*(.9+e.seed*.3)+e.seed)%1.35,q,null,1,1,10);else if(near&&hy<30)A.sample(P.clip(e.kind===1?'guard':e.kind===2?'cheer':'guard'),v.ph,q,null,cl((45-(e.x-hx))/20,0,1),1,10)}
    const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const O=v.q;for(let b=0;b<64;b+=4){let x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];if(k<1){const r=1-k,d=x*O[b]+y*O[b+1]+z*O[b+2]+w*O[b+3]<0?-k:k;x=O[b]*r+x*d;y=O[b+1]*r+y*d;z=O[b+2]*r+z*d;w=O[b+3]*r+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}O[b]=x;O[b+1]=y;O[b+2]=z;O[b+3]=w}for(let i=0;i<3;i++)v.hp[i]+=(hp[i]-v.hp[i])*k;if(s.tum)v.hp[0]=v.hp[1]=v.hp[2]=0;A.pose(s,v.row)}
}
