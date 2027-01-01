// Where one can walk, in cells of a metre and a half, and which of those places give cover from where.
import * as W from './terrain.js';import * as P from './phys.js';
const hyq=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c); // Math.hypot is many times slower
export const K=1.5,NX=2*Math.ceil(W.LX/K)|0,NZ=2*Math.ceil(W.LZ/K)|0,X0=-NX*K/2,Z0=-NZ*K/2,M=NX*NZ;// node = j*NX+i
export const HT=new Float32Array(M).fill(-99),CV=new Uint8Array(M),HI=new Uint8Array(M);// height; low cover and high cover, one bit for each of 8 directions
export const cx=n=>X0+(n%NX+.5)*K,cz=n=>Z0+((n/NX|0)+.5)*K;const D8=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]];
const R=.40;
export function bake(){const N=[0,0,0];for(let n=0;n<M;n++){const x=cx(n),z=cz(n),g=W.landH(x,z);if(Math.abs(x)>W.LX||Math.abs(z)>W.LZ||g<-1.75)continue;W.slopeN(x,z,N);if(N[1]>.70&&P.free(x,z,g,R,1.7))HT[n]=g}
  // drop islands nobody can reach from the south camp
  const seen=new Uint8Array(M),q=[at(0,2,W.CAMP[0].z-6)];seen[q[0]]=1;while(q.length){const n=q.pop();each(n,m=>{if(!seen[m]){seen[m]=1;q.push(m)}})}for(let n=0;n<M;n++)if(!seen[n])HT[n]=-99;
  for(let n=0;n<M;n++){const h=HT[n];if(h<-90)continue;const x=cx(n),z=cz(n);for(let d=0;d<8;d++){const l=Math.hypot(...D8[d]),dx=D8[d][0]/l,dz=D8[d][1]/l,lo=P.ray(x,h+.62,z,dx,0,dz,1.7,true)<1.7&&P.ray(x,h+.95,z,dx,0,dz,1.7,true)<1.7,hi=lo&&P.ray(x,h+1.55,z,dx,0,dz,1.7,true)<1.7;if(lo)CV[n]|=1<<d;if(hi)HI[n]|=1<<d}}}
export function at(x,y,z){const i=Math.max(0,Math.min(NX-1,(x-X0)/K|0)),j=Math.max(0,Math.min(NZ-1,(z-Z0)/K|0));let b=-1,bs=1e9;for(let r=0;r<4&&b<0;r++)for(let q=-r;q<=r;q++)for(let p=-r;p<=r;p++){if(Math.max(Math.abs(p),Math.abs(q))!==r)continue;const I=i+p,J=j+q;if(I<0||J<0||I>=NX||J>=NZ)continue;const n=J*NX+I;if(HT[n]<-90)continue;const s=hyq(p,q);if(s<bs){bs=s;b=n}}return b}
// the neighbours of a node: gentle ground up, a drop of up to four
function link(n,i,j,h,dx,dz){const I=i+dx,J=j+dz;if(I<0||J<0||I>=NX||J>=NZ)return-1;const k=J*NX+I,g=HT[k];return g<-90||g>h+1.35||g<h-4.2?-1:k}
export function each(n,f){const i=n%NX,j=n/NX|0,h=HT[n],o=[];for(let d=0;d<8;d+=2){const m=link(n,i,j,h,D8[d][0],D8[d][1]);o[d]=m;if(m>=0)f(m,1+Math.abs(HT[m]-h)*.3,d)}for(let d=1;d<8;d+=2){if(o[d-1]<0||o[(d+1)%8]<0)continue;const m=link(n,i,j,h,D8[d][0],D8[d][1]);if(m>=0)f(m,1.414+Math.abs(HT[m]-h)*.3,d)}}
// A*, the cost of a place may be raised (danger, crowd). Answers a list of nodes, start left out
const gs=new Float32Array(M),from=new Int32Array(M*2),mark=new Int32Array(M*2),done=new Int32Array(M*2);let run=0;const heap=[],hv=[];
const push=(n,v)=>{let i=heap.length;heap.push(n);hv.push(v);while(i){const p=i-1>>1;if(hv[p]<=v)break;heap[i]=heap[p];hv[i]=hv[p];i=p}heap[i]=n;hv[i]=v};
const pop=()=>{const r=heap[0],n=heap.pop(),v=hv.pop(),L=heap.length;if(L){let i=0;for(;;){let c=i*2+1;if(c>=L)break;if(c+1<L&&hv[c+1]<hv[c])c++;if(hv[c]>=v)break;heap[i]=heap[c];hv[i]=hv[c];i=c}heap[i]=n;hv[i]=v}return r};
export function path(a,b,extra){if(a<0||b<0)return null;if(a===b)return[b];run++;heap.length=hv.length=0;const bx=cx(b),bz=cz(b),hE=n=>hyq(cx(n)-bx,cz(n)-bz)*1.15/K;gs[a]=0;mark[a]=run;from[a]=-1;push(a,hE(a));let c=0;while(heap.length){const n=pop();if(n===b){const p=[];for(let m=b;m!==a;m=from[m])p.push(m);return p.reverse()}if(done[n]===run)continue;done[n]=run;if(++c>15000)break;each(n,(m,w)=>{if(done[m]===run)return;const g=gs[n]+w*(1+(extra?extra(m):0));if(mark[m]!==run||g<gs[m]){mark[m]=run;gs[m]=g;from[m]=n;push(m,g+hE(m))}})}return null}
// can one walk straight from node a to node b?
export function straight(a,b){const ax=cx(a),az=cz(a),bx=cx(b),bz=cz(b),L=hyq(bx-ax,bz-az),n=Math.ceil(L/.6);for(let k=1;k<=n;k++){const x=ax+(bx-ax)*k/n,z=az+(bz-az)*k/n;if(HT[((z-Z0)/K|0)*NX+((x-X0)/K|0)]<-90||!P.free(x,z,W.landH(x,z),.36,1.6))return false}return true}
// the direction bit that looks from (x,z) to (X,Z)
export const bit=(x,z,X,Z)=>1<<(Math.round(Math.atan2(X-x,Z-z)/(Math.PI/4))+8)%8;
export const pack=()=>{const b=new Uint8Array(M*4);for(let n=0;n<M;n++){const v=HT[n]<-90?65535:Math.round((HT[n]+10)*500);b[n]=v&255;b[M+n]=v>>8;b[M*2+n]=CV[n];b[M*3+n]=HI[n]}return b};
export const unpack=b=>{for(let n=0;n<M;n++){const v=b[n]|b[M+n]<<8;HT[n]=v===65535?-99:v/500-10;CV[n]=b[M*2+n];HI[n]=b[M*3+n]}};
