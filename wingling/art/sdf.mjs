// Small modelling kit: smooth-blended solids -> mesh with colour, ambient shade and bone weights.
import {MeshoptSimplifier} from 'meshoptimizer';
await MeshoptSimplifier.ready;
export const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len:a=>Math.hypot(a[0],a[1],a[2]),
 nrm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]};
export const hex=h=>{h=parseInt(h.slice(1),16);return [(h>>16&255)/255,(h>>8&255)/255,(h&255)/255]};
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export function h3(x,y,z){let n=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(z|0,2147483647-1274126177);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296}
export function noise3(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
 const L=(a,b,t)=>a+(b-a)*t;return L(L(L(h3(X,Y,Z),h3(X+1,Y,Z),u),L(h3(X,Y+1,Z),h3(X+1,Y+1,Z),u),v),L(L(h3(X,Y,Z+1),h3(X+1,Y,Z+1),u),L(h3(X,Y+1,Z+1),h3(X+1,Y+1,Z+1),u),v),w)*2-1}
export const fbm3=(x,y,z,o=3)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise3(x,y,z);x=x*2.03+17;y=y*2.03+9;z=z*2.03+5;a*=.5}return s};
export function rng(s){return ()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
// solids
function rot(o,p){ // inverse rotate by euler o.rot (radians, applied X then Y then Z)
 let [x,y,z]=p;const r=o.rot;if(!r)return p;let c,s,t;
 c=Math.cos(-r[2]);s=Math.sin(-r[2]);t=x*c-y*s;y=x*s+y*c;x=t;
 c=Math.cos(-r[1]);s=Math.sin(-r[1]);t=x*c+z*s;z=-x*s+z*c;x=t;
 c=Math.cos(-r[0]);s=Math.sin(-r[0]);t=y*c-z*s;z=y*s+z*c;y=t;return [x,y,z]}
export const D={
 cap(o,p){const a=o.a,bx=o.b[0]-a[0],by=o.b[1]-a[1],bz=o.b[2]-a[2],x=p[0]-a[0],y=p[1]-a[1],z=p[2]-a[2];const t=cl((x*bx+y*by+z*bz)/(bx*bx+by*by+bz*bz||1));
  return Math.hypot(x-bx*t,y-by*t,z-bz*t)-(o.r+((o.r2??o.r)-o.r)*t)},
 ell(o,p){const q=rot(o,V.sub(p,o.c)),r=o.r;const k0=Math.hypot(q[0]/r[0],q[1]/r[1],q[2]/r[2]),k1=Math.hypot(q[0]/r[0]**2,q[1]/r[1]**2,q[2]/r[2]**2);return k1<1e-9?-Math.min(...r):k0*(k0-1)/k1},
 box(o,p){const q=rot(o,V.sub(p,o.c)),e=o.e??0;const x=Math.abs(q[0])-o.r[0]+e,y=Math.abs(q[1])-o.r[1]+e,z=Math.abs(q[2])-o.r[2]+e;return Math.hypot(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(Math.max(x,y,z),0)-e},
 cyl(o,p){const q=rot(o,V.sub(p,o.c)),e=o.e??0;const t=cl(q[1]/(2*o.h)+.5);const R=o.r+((o.r2??o.r)-o.r)*t;const x=Math.hypot(q[0],q[2])-R+e,y=Math.abs(q[1])-o.h+e;return Math.min(Math.max(x,y),0)+Math.hypot(Math.max(x,0),Math.max(y,0))-e},
 tor(o,p){const q=rot(o,V.sub(p,o.c));return Math.hypot(Math.hypot(q[0],q[2])-o.r,q[1])-o.r2},
 fn(o,p){return o.f(p)}
};
export class Model{
 constructor(){this.p=[];this.paint=[];this.bones=[];this.disp=null;this.post=null}
 add(type,o){o.type=type;o.col=typeof o.col==='string'?hex(o.col):o.col;this.p.push(o);return this}
 mir(type,o){this.add(type,{...o});const m=v=>v&&[-v[0],v[1],v[2]];const q={...o,a:m(o.a),b:m(o.b),c:m(o.c)};if(o.rot)q.rot=[o.rot[0],-o.rot[1],-o.rot[2]];if(o.bone?.endsWith?.('L'))q.bone=o.bone.slice(0,-1)+'R';return this.add(type,q)}
 col(c,f){this.paint.push({c:typeof c==='string'?hex(c):c,f});return this}
 d(p,wantCol){let d=1e9,c=null;for(const o of this.p){const e=D[o.type](o,p);
   if(o.sub){const k=o.k??.02,h=cl(.5-.5*(d+e)/k);d=d+(-e-d)*h+k*h*(1-h);if(wantCol&&o.col)c=V.mix(c,o.col,h);continue}
   const k=o.k??.04;if(d>1e8){d=e;if(wantCol)c=o.col;continue}
   const h=cl(.5+.5*(d-e)/k);d=d+(e-d)*h-k*h*(1-h);if(wantCol){const kc=o.kc??k,hc=cl(.5+.5*(D0(o,d,e,h,k)-e)/kc);c=V.mix(c,o.col,o.kc?hc:h)}}
  if(this.disp)d+=this.disp(p,d);this._c=c;return d}
 grad(p,e){return V.nrm([this.d([p[0]+e,p[1],p[2]])-this.d([p[0]-e,p[1],p[2]]),this.d([p[0],p[1]+e,p[2]])-this.d([p[0],p[1]-e,p[2]]),this.d([p[0],p[1],p[2]+e])-this.d([p[0],p[1],p[2]-e])])}
}
function D0(o,d,e,h,k){return h>0&&h<1?(d+k*h*(1-h)-e*h)/(1-h||1e-6):h>=1?1e3:d}
// mesh by surface nets
export function mesh(m,{lo,hi,n=64,tris=2000,ao=.25,ground=false,err=.02,flat=false,aoStr=1}){
 const s=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/n;const N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1);const [nx,ny,nz]=N;const F=new Float32Array(nx*ny*nz);const id=(x,y,z)=>x+nx*(y+ny*z);
 // coarse skip
 for(let z=0;z<nz;z+=4)for(let y=0;y<ny;y+=4)for(let x=0;x<nx;x+=4){const c=m.d([lo[0]+(x+1.5)*s,lo[1]+(y+1.5)*s,lo[2]+(z+1.5)*s]);const skip=Math.abs(c)>s*7;for(let k=z;k<Math.min(z+4,nz);k++)for(let j=y;j<Math.min(y+4,ny);j++)for(let i=x;i<Math.min(x+4,nx);i++)F[id(i,j,k)]=skip?c:m.d([lo[0]+i*s,lo[1]+j*s,lo[2]+k*s])}
 const vi=new Int32Array(nx*ny*nz).fill(-1),P=[];
 for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){let mask=0,a=[0,0,0],c=0;const g=[];for(let i=0;i<8;i++){const v=F[id(x+(i&1),y+(i>>1&1),z+(i>>2))];g[i]=v;if(v<0)mask|=1<<i}if(mask===0||mask===255)continue;
  for(let i=0;i<8;i++)for(const b of [1,2,4]){const j=i|b;if(j===i)continue;if((g[i]<0)!==(g[j]<0)){const t=g[i]/(g[i]-g[j]);a[0]+=(i&1)+(b===1?t:0);a[1]+=(i>>1&1)+(b===2?t:0);a[2]+=(i>>2&1)+(b===4?t:0);c++}}
  vi[id(x,y,z)]=P.length;P.push([lo[0]+(x+a[0]/c)*s,lo[1]+(y+a[1]/c)*s,lo[2]+(z+a[2]/c)*s])}
 let I=[];const q=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const v=F[id(x,y,z)]<0;
  if(v!==(F[id(x+1,y,z)]<0))q(vi[id(x,y-1,z-1)],vi[id(x,y,z-1)],vi[id(x,y,z)],vi[id(x,y-1,z)],v);
  if(v!==(F[id(x,y+1,z)]<0))q(vi[id(x-1,y,z-1)],vi[id(x-1,y,z)],vi[id(x,y,z)],vi[id(x,y,z-1)],v);
  if(v!==(F[id(x,y,z+1)]<0))q(vi[id(x-1,y-1,z)],vi[id(x,y-1,z)],vi[id(x,y,z)],vi[id(x-1,y,z)],v)}
 const e=s*.4;for(const p of P)for(let k=0;k<2;k++){const d=m.d(p),g=m.grad(p,e);const t=Math.max(-s,Math.min(s,d))*.8;p[0]-=g[0]*t;p[1]-=g[1]*t;p[2]-=g[2]*t}
 const pos=new Float32Array(P.flat());let idx=new Uint32Array(I);
 const nr=new Float32Array(P.length*3),cc=new Float32Array(P.length*3);const info=P.map((p,i)=>{const g=m.grad(p,e);nr.set(g,i*3);m.d(p,true);let c=m._c||[1,1,1];for(const t of m.paint){const w=t.f(p,g);if(w>0)c=V.mix(c,t.c,Math.min(1,w))}cc.set(c,i*3);return c});
 if(idx.length/3>tris){const at=new Float32Array(P.length*6);for(let i=0;i<P.length;i++){at.set(nr.subarray(i*3,i*3+3),i*6);at.set(cc.subarray(i*3,i*3+3),i*6+3)}
  idx=MeshoptSimplifier.simplifyWithAttributes(idx,pos,3,at,6,[.25,.25,.25,1,1,1],null,tris*3,err,[])[0]}
 const map=new Map(),out={pos:[],nor:[],col:[],idx:[]};for(const i of idx){let j=map.get(i);if(j===undefined){j=map.size;map.set(i,j);const p=P[i],g=[nr[i*3],nr[i*3+1],nr[i*3+2]];
   let o=0;for(let k=1;k<=5;k++){const h=ao*k/5;let d=m.d([p[0]+g[0]*h,p[1]+g[1]*h,p[2]+g[2]*h]);if(ground)d=Math.min(d,p[1]+g[1]*h+.02);o+=Math.max(0,h-d)/h/(1+k*.35)}
   const A=cl(1-o*.42*aoStr,.25,1);out.pos.push(...p);out.nor.push(...g);out.col.push(...info[i],A)}out.idx.push(j)}
 if(m.bones.length)skin(m,out);return out}
function skin(m,out){const bi=Object.fromEntries(m.bones.map((b,i)=>[b.n,i]));out.si=[];out.sw=[];for(let i=0;i<out.pos.length;i+=3){const p=out.pos.slice(i,i+3);const w=new Map();let mn=1e9;const ds=[];for(const o of m.p){if(!o.bone||o.sub)continue;const d=D[o.type](o,p);ds.push([o,d]);mn=Math.min(mn,d)}
  for(const [o,d] of ds){const s=o.soft??.05;const v=Math.exp(-(d-mn)/s);if(v<.02)continue;const add=(b,x)=>{const k=bi[b];if(k===undefined)throw 'bone '+b;w.set(k,Math.max(w.get(k)||0,x))};
   if(o.bone2){const a=o.a,b=o.b,bx=V.sub(b,a),t=cl(V.dot(V.sub(p,a),bx)/V.dot(bx,bx));const u=t*t*(3-2*t);add(o.bone,v*(1-u));add(o.bone2,v*u)}else add(o.bone,v)}
  const L=[...w].sort((a,b)=>b[1]-a[1]).slice(0,4);while(L.length<4)L.push([0,0]);const S=L.reduce((a,b)=>a+b[1],0);out.si.push(...L.map(x=>x[0]));out.sw.push(...L.map(x=>x[1]/S))}}
export function merge(...ms){const o={pos:[],nor:[],col:[],idx:[]};if(ms.some(m=>m.si)){o.si=[];o.sw=[]}for(const m of ms){const b=o.pos.length/3;for(const k of ['pos','nor','col'])for(const x of m[k])o[k].push(x);for(const i of m.idx)o.idx.push(i+b);if(o.si){if(!m.si)throw 'skin';for(const x of m.si)o.si.push(x);for(const x of m.sw)o.sw.push(x)}}return o}
