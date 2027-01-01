// The field as plain data (no rendering): a wide round steppe under six stone kings. Heights, masks, colliders, prop placement.
export const S=420,N=512,CELL=S/N,PX=70,PZ=70,R=78,RK=106;
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
const fbm=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f+i*17,y*f-i*9);a*=.5;f*=2.03}return s};

const TAU=Math.PI*2;
// six kings look down on the field; six catapults stand between them
export const KINGS=Array.from({length:6},(_,i)=>{const a=i*TAU/6;return{x:Math.sin(a)*RK,z:Math.cos(a)*RK,a,v:i===1||i===4?'B':'A'}});
export const CATA=Array.from({length:6},(_,i)=>{const a=(i+.5)*TAU/6;return{x:Math.sin(a)*71,z:Math.cos(a)*71,a,yaw:a+Math.PI}});
// what has fallen from them: the only great things on the field
export const HEAD_={x:-36,z:20,yaw:2.0},FIST={x:33,z:27,yaw:-2.3},RING={x:6,z:-41,yaw:.5};
export const SLING=[{x:-14,z:31},{x:36,z:-4},{x:22,z:-22},{x:-20,z:-26},{x:-41,z:-8},{x:14,z:52},{x:-52,z:34},{x:46,z:-40}];
const steps=r=>r<3.4?.9:r<4.3?.6:r<5.2?.3:0;
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N);
function raw(x,z){const r=Math.hypot(x,z),out=ss(82,150,r);let h=1.4*ss(8,30,r)*(.55+fbm(x*.017+3,z*.017-1)+.25*fbm(x*.05,z*.05,2));
  h+=out*(15+12*(fbm(x*.018+5,z*.018)+.35))+ss(150,205,r)*10;
  for(const k of KINGS){const d=Math.hypot(x-k.x,z-k.z),q=ss(24,13,d);if(q>0)h=h*(1-q)+4.6*q}
  for(const c of CATA){const d=Math.hypot(x-c.x,z-c.z),q=ss(9.5,4.5,d);if(q>0)h=h*(1-q)+1.9*q}
  for(const c of SLING){const d=Math.hypot(x-c.x,z-c.z),q=ss(5,1.6,d);if(q>0)h=h*(1-q)+(.55+.5*ss(20,40,Math.hypot(c.x,c.z)))*q}
  return h}
let done=false;
// the page loads the baked field (data/land.z); without it the same field is computed, which takes over a second
export const baked=()=>{done=true};
export function buildTerrain(){if(done)return;done=true;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2;H[j*N+i]=raw(x,z)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL),r=Math.hypot(x,z),n=noise(x*.22,z*.22)*1.5+.5*noise(x*.9,z*.9);
    // bare earth round the middle stone, and worn ways from the catapults to it
    let p=ss(9.2,6.2,r+n*.8);for(const c of CATA){const t=cl((x*c.x+z*c.z)/(c.x*c.x+c.z*c.z),0,1),d=Math.hypot(x-c.x*t,z-c.z*t)+n;p=Math.max(p,ss(2.7,.9,d)*(.55+.4*ss(30,60,r)),ss(5.8,4,Math.hypot(x-c.x,z-c.z)+n*.5)*.9)}for(const c of SLING)p=Math.max(p,ss(2.4,1.3,Math.hypot(x-c.x,z-c.z)+n*.4)*.9);for(const c of KINGS)p=Math.max(p,ss(17,12,Math.hypot(x-c.x,z-c.z)+n)*.8);
    let g=1-p;g*=ss(1.05,.80,sl+.2*noise(x*.2,z*.2));GM[k]=cl(g,0,1);RD[k]=p;
    // drifts of tall feather grass out on the plain
    WH[k]=ss(.18,.42,noise(x*.045+7,z*.045-2)+.25*noise(x*.16,z*.16))*ss(14,24,r)*(1-p)*ss(112,96,r)}
  return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z);
export function groundH(x,z){const h=at(H,x,z),r2=x*x+z*z;return r2<27.1?h+steps(Math.sqrt(r2)):h}
export function slopeN(x,z,o){const e=.6,a=landH(x+e,z)-landH(x-e,z),b=landH(x,z+e)-landH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
export const COL=[]; // circles {x,z,r,h,top}: nothing passes; big ones stop a giant too
export const PLACE=[]; // props {k,x,z,y,yaw,s,team,ry}
export const TREES=[]; // {x,z,s,v,far}
const ROCKH=[1.17,.85,1.10];
export function populate(){if(PLACE.length)return;const r=rng(77),add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,...o};p.y=(o.abs?0:landH(x,z))+(o.dy||0);PLACE.push(p);return p},col=(x,z,q,t)=>COL.push({x,z,r:q,h:9,...(t?{top:landH(x,z)+t}:{})});
  add('dais',0,0);
  for(const k of KINGS)add('king'+k.v,k.x,k.z,{yaw:k.a+Math.PI,dy:-1.3});
  {const h=HEAD_;add('kinghead',h.x,h.z,{yaw:h.yaw,dy:-.9});col(h.x,h.z,3.9,5)}
  {const h=FIST;add('kingfist',h.x,h.z,{yaw:h.yaw,dy:-.4});col(h.x,h.z,2.9,6)}
  {const h=RING;add('kingcrown',h.x,h.z,{yaw:h.yaw});for(let i=0;i<22;i++){const a=i/22*TAU,x=Math.cos(a)*4.9,z=Math.sin(a)*4.9*.82+.9;if(Math.sin(a)>.25&&Math.abs(Math.cos(a))<.9)continue;const c=Math.cos(h.yaw),s=Math.sin(h.yaw);col(h.x+x*c+z*s,h.z-x*s+z*c,.62,Math.max(.8,1.6-Math.sin(a)*3.4))}}
  CATA.forEach((c,i)=>{add('cata',c.x,c.z,{yaw:c.yaw,i});const q=(f,s)=>[c.x+Math.sin(c.a)*f+Math.cos(c.a)*s,c.z+Math.cos(c.a)*f-Math.sin(c.a)*s];for(const f of[-1.6,0,1.6])col(...q(f,0),1.35,2.6);for(const s of[-1,1]){const[x,z]=q(-.5,s*4.6);add('stand',x,z,{yaw:c.yaw,team:i%2});col(x,z,.25)}});
  for(let i=0;i<4;i++){const a=(i+.5)/4*TAU,x=Math.sin(a)*6.6,z=Math.cos(a)*6.6;add('brazier',x,z);col(x,z,.5,1.6)}
  const slings=SLING;const free=(x,z,m)=>{for(const p of[...slings,...CATA,HEAD_,FIST,RING])if(Math.hypot(x-p.x,z-p.z)<9+m)return false;return true};
  // boulders: a few at the edge of the field, more on the slopes
  for(let i=0,k=0;i<9&&k<400;k++){const a=r()*TAU,d=56+r()*24,x=Math.sin(a)*d,z=Math.cos(a)*d;if(!free(x,z,2)||COL.some(c=>Math.hypot(c.x-x,c.z-z)<9))continue;const q=1.2+r()*1.3,v=r()*3|0;add('rock'+v,x,z,{yaw:r()*6.28,s:q,dy:-.25*q});col(x,z,1.12*q,(ROCKH[v]-.25)*q);i++}
  for(let i=0;i<46;i++){const a=r()*TAU,d=86+r()*60,x=Math.sin(a)*d,z=Math.cos(a)*d;if(KINGS.some(c=>Math.hypot(c.x-x,c.z-z)<15))continue;const q=1+r()*2.6;add('rock'+(r()*3|0),x,z,{yaw:r()*6.28,s:q,dy:-.3*q})}
  // woods on the hills behind, never in front of a king
  for(let i=0,k=0;i<330&&k<9000;k++){const a=r()*TAU,d=89+Math.sqrt(r())*112,x=Math.sin(a)*d,z=Math.cos(a)*d;let ok=Math.abs(x)<200&&Math.abs(z)<200;for(const c of KINGS){const w=Math.abs(Math.atan2(Math.sin(a-c.a),Math.cos(a-c.a)));if(w*d<(d<RK+4?15:13-(d-RK)*.06))ok=false}if(!ok||r()>ss(88,120,d)*.85+.15||TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.7))continue;TREES.push({x,z,s:1+r()*.9,v:r()*3|0,y:landH(x,z)-.2,far:d>112?1:0});i++}
}
