// Builds the cat body as one smooth mesh from a signed distance field, then simplifies it. Writes src/catmesh.js
import {MeshoptSimplifier as S} from 'meshoptimizer';
import fs from 'fs';
await S.ready;
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const ell=(x,y,z,c,r)=>{const X=(x-c[0])/r[0],Y=(y-c[1])/r[1],Z=(z-c[2])/r[2];const k0=Math.hypot(X,Y,Z),k1=Math.hypot(X/r[0],Y/r[1],Z/r[2]);return k0<1e-6?-Math.min(...r):k0*(k0-1)/k1};
const cap=(x,y,z,a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2];const h=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return Math.hypot(px-bx*h,py-by*h,pz-bz*h)-(ra+(rb-ra)*h)};
function sdf(x,y,z){
  const ax=Math.abs(x);
  let d=ell(x,y,z,[0,.34,-.12],[.215,.2,.34]);            // body
  d=smin(d,ell(x,y,z,[0,.36,.12],[.185,.19,.2]),.12);      // chest
  d=smin(d,ell(x,y,z,[0,.335,-.32],[.2,.2,.18]),.1);       // rump
  for(const lz of [.17,-.33]) d=smin(d,cap(ax,y,z,[.115,.24,lz],[.12,.055,lz+.03],.082,.064),.05); // legs
  for(const lz of [.17,-.33]) d=smin(d,ell(ax,y,z,[.12,.045,lz+.065],[.07,.05,.085]),.03);         // paws
  let h=ell(x,y,z,[0,.6,.3],[.3,.255,.25]);                // big head
  h=smin(h,ell(ax,y,z,[.12,.52,.42],[.15,.12,.14]),.08);   // cheeks
  h=smin(h,ell(x,y,z,[0,.525,.53],[.085,.06,.05]),.05);    // muzzle
  // ears: tapered capsules flattened
  h=smin(h,cap(ax,y,(z-.27)*1.5,[.17,.76,0],[.235,.95,0],.1,.012),.05);
  d=smin(d,h,.06);
  // tail
  const T=[[0,.42,-.46],[0,.5,-.62],[0,.66,-.72],[0,.85,-.72],[0,.98,-.64]];
  for(let i=0;i<4;i++) d=smin(d,cap(x,y,z,T[i],T[i+1],.062-.002*i,.06-.002*i),.035);
  return d;
}
function build(cs,target){
  const lo=[-.45,-.06,-.95],hi=[.45,1.1,.75],n=lo.map((l,i)=>Math.ceil((hi[i]-l)/cs)+1);
  const f=new Float32Array(n[0]*n[1]*n[2]),id=(i,j,k)=>i+n[0]*(j+n[1]*k);
  for(let k=0;k<n[2];k++)for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++)f[id(i,j,k)]=sdf(lo[0]+i*cs,lo[1]+j*cs,lo[2]+k*cs);
  const vm=new Int32Array(f.length).fill(-1),P=[],I=[];
  for(let k=0;k<n[2]-1;k++)for(let j=0;j<n[1]-1;j++)for(let i=0;i<n[0]-1;i++){
    let m=0,c=[0,0,0],e=0;const v=[];
    for(let q=0;q<8;q++){const s=f[id(i+(q&1),j+(q>>1&1),k+(q>>2&1))];v.push(s);if(s<0)m|=1<<q}
    if(m===0||m===255)continue;
    for(let a=0;a<8;a++)for(const b of [1,2,4]){if(a&b)continue;const o=a|b;if((v[a]<0)===(v[o]<0))continue;const t=v[a]/(v[a]-v[o]);
      c[0]+=(a&1)+(b===1?t:0);c[1]+=(a>>1&1)+(b===2?t:0);c[2]+=(a>>2&1)+(b===4?t:0);e++}
    vm[id(i,j,k)]=P.length/3;P.push(lo[0]+(i+c[0]/e)*cs,lo[1]+(j+c[1]/e)*cs,lo[2]+(k+c[2]/e)*cs);
  }
  for(let k=1;k<n[2]-1;k++)for(let j=1;j<n[1]-1;j++)for(let i=1;i<n[0]-1;i++){
    const s=f[id(i,j,k)]<0;
    const q=(a,b,c,d,fl)=>{if(fl)I.push(a,b,c,a,c,d);else I.push(a,c,b,a,d,c)};
    if(s!==(f[id(i+1,j,k)]<0))q(vm[id(i,j-1,k-1)],vm[id(i,j,k-1)],vm[id(i,j,k)],vm[id(i,j-1,k)],s);
    if(s!==(f[id(i,j+1,k)]<0))q(vm[id(i-1,j,k-1)],vm[id(i-1,j,k)],vm[id(i,j,k)],vm[id(i,j,k-1)],s);
    if(s!==(f[id(i,j,k+1)]<0))q(vm[id(i-1,j-1,k)],vm[id(i,j-1,k)],vm[id(i,j,k)],vm[id(i-1,j,k)],s);
  }
  const pos=new Float32Array(P);let ind=new Uint32Array(I);
  const [s2]=S.simplify(ind,pos,3,target*3,.05,[]);ind=s2;
  const map=new Map(),op=[],oi=[];
  for(const a of ind){if(!map.has(a)){map.set(a,op.length/3);op.push(pos[a*3],pos[a*3+1],pos[a*3+2])}oi.push(map.get(a))}
  // normals from the field itself: smooth even on few triangles
  const nn=[];const E=.012;
  for(let i=0;i<op.length;i+=3){const [x,y,z]=[op[i],op[i+1],op[i+2]];const g=[sdf(x+E,y,z)-sdf(x-E,y,z),sdf(x,y+E,z)-sdf(x,y-E,z),sdf(x,y,z+E)-sdf(x,y,z-E)],l=Math.hypot(...g)||1;nn.push(...g.map(v=>v/l))}
  return {p:op.map(v=>Math.round(v*1000)),n:nn.map(v=>Math.round(v*100)),i:oi};
}
const hi=build(.03,1500),lo=build(.04,620);
console.log('hi',hi.p.length/3,hi.i.length/3,'lo',lo.p.length/3,lo.i.length/3);
fs.writeFileSync(new URL('../src/catmesh.js',import.meta.url),`export const CAT_HI=${JSON.stringify(hi)};\nexport const CAT_LO=${JSON.stringify(lo)};\n`);
