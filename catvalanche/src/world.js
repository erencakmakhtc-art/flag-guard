// The city grid: heights, water, the way cats find a point, and what the laser hits.
import {STEP} from './herd.js';
export const GW=44,OX=22;
const DX=[1,-1,0,0,1,1,-1,-1],DZ=[0,0,1,-1,1,-1,1,-1];
export class World{
  constructor(){this.back=new Float32Array(900*3);this.splash=()=>{};this.waterY=-1.1;this.f2=[0,0];this.los=true;this.gapO={dx:0,dz:0,dy:0,d:0}}
  reset(L){this.L=L;const n=GW*L;this.n=n;this.h=new Float32Array(n).fill(-9);this.ty=new Uint8Array(n);this.cost=new Float32Array(n);this.nxt=new Int32Array(n).fill(-1);this.kind=new Uint8Array(n);this.heap=new Int32Array(n*6);this.hk=new Float32Array(n*6);this.climb=null;this.avoid=new Uint8Array(n)}
  id(x,z){const a=Math.floor(x+OX),b=Math.floor(-z);return a<0||a>=GW||b<0||b>=this.L?-1:a+b*GW}
  hRaw(x,z){const i=this.id(x,z);return i<0?-9:this.h[i]}
  hAt(x,z){const i=this.id(x,z);return i<0?-9:this.h[i]}
  cx(i){return i%GW-OX+.5} cz(i){return -((i/GW)|0)-.5}
  set(x0,b0,w,d,h,t){for(let b=b0;b<b0+d;b++)for(let a=x0;a<x0+w;a++){const A=a+OX;if(A<0||A>=GW||b<0||b>=this.L)continue;const i=A+b*GW;this.h[i]=h;if(t!==undefined)this.ty[i]=t}}
  clear(x0,z0,x1,z1,h){const d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/.6);for(let k=1;k<n;k++){const t=k/n,q=this.hRaw(x0+(x1-x0)*t,z0+(z1-z0)*t);if(Math.abs(q-h)>.5)return false}return true}
  // where the laser lands: a walk through the height grid
  ray(o,d,out,max=140){
    let t=0;if(o.y>24)t=(o.y-24)/-d.y;const st=.2;let px=o.x+d.x*t,py=o.y+d.y*t,pz=o.z+d.z*t;
    for(;t<max;t+=st){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;let h=this.hRaw(x,z);const wat=h<-5;if(wat)h=-.55;
      if(y<=h){
        const ph=this.hRaw(px,pz);
        if(!wat&&h-Math.max(ph,-.55)>1.5&&py<h-.25){ // a wall
          let nx=0,nz=0;const a=Math.floor(x),b=Math.floor(px),c=Math.floor(z),e=Math.floor(pz);if(a!==b)nx=b-a;if(c!==e)nz=e-c;if(nx&&nz){if(this.hRaw(px,z)>=h-.1)nx=0;else nz=0}
          out.x=nx?Math.floor(px)+(nx>0?.02:.98):x;out.z=nz?Math.floor(pz)+(nz>0?.02:.98):z;out.y=Math.max(y,.05);out.nx=nx;out.nz=nz;out.wall=true;out.top=h;out.wx=x-nx*.4;out.wz=z-nz*.4;return out}
        out.x=x;out.z=z;out.y=h;out.nx=out.nz=0;out.wall=false;out.top=h;return out}
      px=x;py=y;pz=z;
    }
    return null;
  }
  // One flood from the dot: every cell learns its next step (walk, climb or leap)
  flood(D,hx,hz,vote){
    const {h,cost,nxt,kind,heap,hk,L}=this;
    let goal=this.id(D.x+(D.wall?D.nx*.5:0),D.z+(D.wall?D.nz*.5:0));if(goal<0)return;
    let up=false;
    if(h[goal]<-5){ // dot on the water: the nearest dry cell
      let best=-1,bd=1e9;const a=goal%GW,b=(goal/GW)|0;for(let q=Math.max(0,b-9);q<=Math.min(L-1,b+9);q++)for(let p=Math.max(0,a-9);p<=Math.min(GW-1,a+9);p++){const i=p+q*GW;if(h[i]>-5){const d=(p-a)**2+(q-b)**2+((this.cx(i)-hx)**2+(this.cz(i)-hz)**2)*.02+Math.max(0,h[i])*4;if(d<bd){bd=d;best=i}}}if(best<0)return;goal=best;
    }else if(D.y>h[goal]+1.5)up=true;
    this.goal=goal;
    const r0=Math.max(0,Math.min((goal/GW)|0,Math.floor(-hz))-22),r1=Math.min(L-1,Math.max((goal/GW)|0,Math.floor(-hz))+22);
    for(let i=r0*GW;i<(r1+1)*GW;i++){cost[i]=1e9;nxt[i]=-1;kind[i]=0}
    let n=0;const push=(i,c)=>{let k=n++;while(k>0){const p=(k-1)>>1;if(hk[p]<=c)break;hk[k]=hk[p];heap[k]=heap[p];k=p}hk[k]=c;heap[k]=i};
    const pop=()=>{const r=heap[0];this._c=hk[0];n--;if(n>0){const c=hk[n],i=heap[n];let k=0;for(;;){let q=2*k+1;if(q>=n)break;if(q+1<n&&hk[q+1]<hk[q])q++;if(hk[q]>=c)break;hk[k]=hk[q];heap[k]=heap[q];k=q}hk[k]=c;heap[k]=i}return r};
    cost[goal]=0;push(goal,0);
    while(n){
      const v=pop(),c=this._c;if(c>cost[v]+1e-4)continue;const va=v%GW,vb=(v/GW)|0,hv=h[v];
      for(let q=0;q<8;q++){
        const a=va-DX[q],b=vb-DZ[q];if(a<0||a>=GW||b<r0||b>r1)continue;const u=a+b*GW,hu=h[u];if(hu<-5)continue;const dh=hv-hu;let w=1,kd=0;
        if(q>3){if(Math.abs(dh)>.4||Math.abs(h[a+vb*GW]-hu)>.4||Math.abs(h[va+b*GW]-hu)>.4)continue;w=1.414}
        else if(dh>STEP){w=6+dh*2.2;kd=1}else if(dh>.4)w=2.2;else if(dh<-1)w=1.5;
        w+=this.avoid[u]*3;
        if(c+w<cost[u]){if(n>=heap.length-2)break;cost[u]=c+w;nxt[u]=v;kind[u]=kd;push(u,c+w)}
      }
      for(let q=0;q<4;q++)for(let k=2;k<=5;k++){
        const a=va-DX[q]*k,b=vb-DZ[q]*k;if(a<0||a>=GW||b<r0||b>r1)break;const u=a+b*GW,m=(a+DX[q])+(b+DZ[q])*GW,hu=h[u];
        const hm=h[va-DX[q]*(k-1)+(vb-DZ[q]*(k-1))*GW];
        if(hm>hv-1.6)break; // the cells between must be a real gap
        if(hu<-5||hv-hu>1.3||hv-hu<-4||hu-h[m]<1.6)continue;
        const w=k*1.3+1.5;if(c+w<cost[u]){cost[u]=c+w;nxt[u]=v;kind[u]=2;push(u,c+w)}
      }
    }
    // the climb most of the herd meets first
    const seen=new Map();let best=null,bs=0;
    for(const [x,z] of vote){let u=this.id(x,z),g=0;if(u<0||h[u]<-5)continue;while(u!==goal&&nxt[u]>=0&&kind[u]!==1&&g++<260)u=nxt[u];
      let key=u===goal?(up?'g':null):kind[u]===1?u:null;if(key===null)continue;const s=(seen.get(key)||0)+1+(this.lastKey===key?.35:0);seen.set(key,s);if(s>bs){bs=s;best=key}}
    // stay on the old climb while it is nearly as good
    if(best!==null&&best!=='g'&&this.lastKey>=0&&best!==this.lastKey&&kind[this.lastKey]===1&&nxt[this.lastKey]>=0&&Math.abs(cost[this.lastKey]-cost[best])<3&&this.climb&&this.climb.roof&&Math.hypot(this.cx(this.lastKey)-this.cx(best),this.cz(this.lastKey)-this.cz(best))<4)best=this.lastKey;
    this.lastKey=best===null?-1:best==='g'?-1:best;
    if(best===null){this.climb=null;return}
    const u=best==='g'?goal:best;let bl=0;const a=u%GW,b=(u/GW)|0,y0=h[u];for(let q=0;q<8;q++){const p=a+DX[q],r=b+DZ[q];if(p>=0&&p<GW&&r>=0&&r<L&&h[p+r*GW]>y0+3)bl++}
    const C=this._C||(this._C={});C.y0=y0;C.free=8/(8-Math.min(4,bl));C.key=best;
    if(best==='g'){C.x=D.x+(D.wall?D.nx*.42:0);C.z=D.z+(D.wall?D.nz*.42:0);C.y1=D.y;C.roof=false;C.nx=C.nz=0}
    else{const v=nxt[u];C.nx=v%GW-a;C.nz=-(((v/GW)|0)-b);C.x=this.cx(u)+C.nx*.1;C.z=this.cz(u)+C.nz*.1;C.y1=h[v];C.roof=true}
    this.climb=C;
  }
  flow(x,z){
    const u=this.id(x,z);if(u<0)return null;let v=this.nxt[u];const o=this.f2;
    if(v<0){if(u===this.goal)return null;return null}
    if(this.kind[u]===0){let w=v;for(let k=0;k<2;k++){if(this.kind[w]===0&&this.nxt[w]>=0&&Math.abs(this.h[this.nxt[w]]-this.h[u])<.4)w=this.nxt[w];else break}v=w}
    const dx=this.cx(v)-x,dz=this.cz(v)-z,l=Math.hypot(dx,dz)||1;o[0]=dx/l;o[1]=dz/l;return o;
  }
  gap(x,z,y,vx,vz){const u=this.id(x,z);if(u<0||this.kind[u]!==2)return null;const v=this.nxt[u];if(v<0)return null;const g=this.gapO;g.dx=this.cx(v)-x+(Math.random()-.5)*.9;g.dz=this.cz(v)-z+(Math.random()-.5)*.9;g.dy=this.h[v]-y;g.d=Math.hypot(g.dx,g.dz);return g}
}
