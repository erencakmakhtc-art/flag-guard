// Where one can walk, in cells of one metre and on up to two floors, and which of those places give cover from where.
import * as W from './terrain.js';import * as P from './phys.js';
export const NX=92,NZ=132,X0=-46,Z0=-66,M=NX*NZ;// node = floor*M + j*NX+i
export const HT=new Float32Array(M*2).fill(-99),CV=new Uint8Array(M*2),HI=new Uint8Array(M*2);// height; low cover and high cover, one bit for each of 8 directions
export const cx=n=>X0+(n%M%NX)+.5,cz=n=>Z0+(n%M/NX|0)+.5;const D8=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]];
const R=.40;
export function bake(){const N=[0,0,0];for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i+.5,z=Z0+j+.5,k=j*NX+i,g=W.landH(x,z);if(Math.abs(x)>44.5||Math.abs(z)>64.5)continue;const L=[];W.slopeN(x,z,N);if(g>-1.75&&N[1]>.72)L.push(g);for(const s of P.near(x,z))if(s.y1>g-.15&&s.y1<6.5&&P.out(s,x,z)<.05&&(s.t?s.r>.9&&s.m!=='rock':Math.min(s.hx,s.hz)>.5||s.m==='stone'&&s.hx>2.5&&s.hz>.5)&&s.m!=='wood'&&s.m!=='bone'&&s.m!=='cloth'&&s.m!=='metal')L.push(s.y1);
    L.sort((a,b)=>a-b);let f=0;for(const h of L){if(f>1)break;if(f&&h-HT[(f-1)*M+k]<1.9&&h-HT[(f-1)*M+k]>.001){if(h-HT[(f-1)*M+k]<.6&&P.free(x,z,h,R,1.7))HT[(f-1)*M+k]=h;continue}if(!P.free(x,z,h,R,1.7))continue;HT[f*M+k]=h;f++}}
  // drop islands nobody can reach from the south camp
  const seen=new Uint8Array(M*2),q=[at(0,2.4,55)];seen[q[0]]=1;while(q.length){const n=q.pop();each(n,m=>{if(!seen[m]){seen[m]=1;q.push(m)}})}for(let n=0;n<M*2;n++)if(!seen[n])HT[n]=-99;
  for(let n=0;n<M*2;n++){const h=HT[n];if(h<-90)continue;const x=cx(n),z=cz(n);for(let d=0;d<8;d++){const l=Math.hypot(...D8[d]),dx=D8[d][0]/l,dz=D8[d][1]/l,lo=P.ray(x,h+.62,z,dx,0,dz,1.35,true)<1.35&&P.ray(x,h+.95,z,dx,0,dz,1.35,true)<1.35,hi=lo&&P.ray(x,h+1.55,z,dx,0,dz,1.35,true)<1.35;if(lo)CV[n]|=1<<d;if(hi)HI[n]|=1<<d}}}
export function at(x,y,z){const i=Math.max(0,Math.min(NX-1,x-X0|0)),j=Math.max(0,Math.min(NZ-1,z-Z0|0));let b=-1,bs=1e9;for(let r=0;r<4&&b<0;r++)for(let q=-r;q<=r;q++)for(let p=-r;p<=r;p++){if(Math.max(Math.abs(p),Math.abs(q))!==r)continue;const I=i+p,J=j+q;if(I<0||J<0||I>=NX||J>=NZ)continue;for(let f=0;f<2;f++){const n=f*M+J*NX+I;if(HT[n]<-90)continue;const s=Math.abs(HT[n]-y)*2+Math.hypot(p,q);if(s<bs){bs=s;b=n}}}return b}
// the neighbours of a node: a step up of half a metre, a drop of up to four
function link(n,i,j,h,dx,dz){const I=i+dx,J=j+dz;if(I<0||J<0||I>=NX||J>=NZ)return-1;const k=J*NX+I;let b=-1,bh=-99;for(let f=0;f<2;f++){const g=HT[f*M+k];if(g<-90||g>h+.58||g<h-4.2)continue;if(g>bh){bh=g;b=f*M+k}}return b}
export function each(n,f){const k=n%M,i=k%NX,j=k/NX|0,h=HT[n],o=[];for(let d=0;d<8;d+=2){const m=link(n,i,j,h,D8[d][0],D8[d][1]);o[d]=m;if(m>=0)f(m,1+(HT[m]<h-.7?1.5:0),d)}for(let d=1;d<8;d+=2){if(o[d-1]<0||o[(d+1)%8]<0)continue;const m=link(n,i,j,h,D8[d][0],D8[d][1]);if(m>=0&&Math.abs(HT[m]-h)<.6)f(m,1.414,d)}}
// A*, the cost of a place may be raised (danger, crowd). Answers a list of nodes, start left out
const gs=new Float32Array(M*2),from=new Int32Array(M*2),mark=new Int32Array(M*2),done=new Int32Array(M*2);let run=0;const heap=[],hv=[];
const push=(n,v)=>{let i=heap.length;heap.push(n);hv.push(v);while(i){const p=i-1>>1;if(hv[p]<=v)break;heap[i]=heap[p];hv[i]=hv[p];i=p}heap[i]=n;hv[i]=v};
const pop=()=>{const r=heap[0],n=heap.pop(),v=hv.pop(),L=heap.length;if(L){let i=0;for(;;){let c=i*2+1;if(c>=L)break;if(c+1<L&&hv[c+1]<hv[c])c++;if(hv[c]>=v)break;heap[i]=heap[c];hv[i]=hv[c];i=c}heap[i]=n;hv[i]=v}return r};
export function path(a,b,extra){if(a<0||b<0)return null;if(a===b)return[b];run++;heap.length=hv.length=0;const bx=cx(b),bz=cz(b),hE=n=>Math.hypot(cx(n)-bx,cz(n)-bz)*1.15;gs[a]=0;mark[a]=run;from[a]=-1;push(a,hE(a));let c=0;while(heap.length){const n=pop();if(n===b){const p=[];for(let m=b;m!==a;m=from[m])p.push(m);return p.reverse()}if(done[n]===run)continue;done[n]=run;if(++c>9000)break;each(n,(m,w)=>{if(done[m]===run)return;const g=gs[n]+w*(1+(extra?extra(m):0));if(mark[m]!==run||g<gs[m]){mark[m]=run;gs[m]=g;from[m]=n;push(m,g+hE(m))}})}return null}
// can one walk straight from node a to node b?
export function straight(a,b){const ax=cx(a),az=cz(a),bx=cx(b),bz=cz(b),L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/.5);let h=HT[a];for(let k=1;k<=n;k++){const x=ax+(bx-ax)*k/n,z=az+(bz-az)*k/n,I=x-X0|0,J=z-Z0|0;let g=-99;for(let f=0;f<2;f++){const q=HT[f*M+J*NX+I];if(q>-90&&Math.abs(q-h)<.6)g=q}if(g<-90||!P.free(x,z,g,.36,1.6))return false;h=g}return Math.abs(h-HT[b])<.6}
// the direction bit that looks from (x,z) to (X,Z)
export const bit=(x,z,X,Z)=>1<<(Math.round(Math.atan2(X-x,Z-z)/(Math.PI/4))+8)%8;
export const pack=()=>{const b=new Uint8Array(M*8);for(let n=0;n<M*2;n++){const v=HT[n]<-90?65535:Math.round((HT[n]+10)*500);b[n]=v&255;b[M*2+n]=v>>8;b[M*4+n]=CV[n];b[M*6+n]=HI[n]}return b};
export const unpack=b=>{for(let n=0;n<M*2;n++){const v=b[n]|b[M*2+n]<<8;HT[n]=v===65535?-99:v/500-10;CV[n]=b[M*4+n];HI[n]=b[M*6+n]}};
