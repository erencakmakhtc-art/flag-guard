// The ground of one place: height, grass, wheat, bare earth, cobbles, light. The yard itself is flat; the land rises around it.
export const S=176,CELL=.5,N=S/CELL+1;
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N),CB=new Float32Array(N*N),AO=new Float32Array(N*N);
export const LN=256,LS=88,LM=new Float32Array(LN*LN*3); // lamplight, 88 m across
export const rng=s=>{let a=s>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const G2=(()=>{const r=rng(77),a=[];for(let i=0;i<512;i++){const t=r()*6.283;a.push([Math.cos(t),Math.sin(t)])}return a})(),PM=(()=>{const r=rng(9),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a.concat(a)})();
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=t=>t*t*t*(t*(t*6-15)+10),g=(i,j)=>{const q=G2[PM[(X+i&255)+PM[Y+j&255]]];return q[0]*(u-i)+q[1]*(v-j)};const a=g(0,0),b=g(1,0),c=g(0,1),d=g(1,1),p=f(u),q=f(v);return(a+(b-a)*p+(c-a)*q+(a-b-c+d)*p*q)*1.5}
const cl=(x,a,b)=>x<a?a:x>b?b:x;
export const smooth=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function at(A,x,z){const u=cl((x+S/2)/CELL,0,N-1.001),v=cl((z+S/2)/CELL,0,N-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*N+i;return(A[k]*(1-a)+A[k+1]*a)*(1-b)+(A[k+N]*(1-a)+A[k+N+1]*a)*b}
export const landH=(x,z)=>at(H,x,z);
export const grassAt=(x,z)=>at(GM,x,z);
// f(x,z) -> {h,g,w,r,c}: called once for every point when a place is laid out
export function lay(f){for(let j=0;j<N;j++)for(let i=0;i<N;i++){const o=f(i*CELL-S/2,j*CELL-S/2),k=j*N+i;H[k]=o.h||0;GM[k]=cl(o.g||0,0,1);WH[k]=cl(o.w||0,0,1);RD[k]=cl(o.r||0,0,1);CB[k]=cl(o.c||0,0,1);AO[k]=1}LM.fill(0)}
const stamp=(x,z,R,f)=>{for(let j=Math.max(0,Math.floor((z-R+S/2)/CELL));j<=Math.min(N-1,(z+R+S/2)/CELL);j++)for(let i=Math.max(0,Math.floor((x-R+S/2)/CELL));i<=Math.min(N-1,(x+R+S/2)/CELL);i++)f(j*N+i,i*CELL-S/2,j*CELL-S/2)};
// something heavy stands here: no grass under it and a soft darkness around it
export function foot(x,z,r,dark=.45,bare=1){stamp(x,z,r+1.2,(k,X,Z)=>{const d=Math.hypot(X-x,Z-z);AO[k]*=1-dark*(1-smooth(r*.6,r+1.1,d));if(bare)GM[k]*=smooth(r-.1,r+.6,d)})}
export function footBox(x,z,hw,hd,yaw,dark=.5,bare=1){const c=Math.cos(yaw),s=Math.sin(yaw),R=Math.hypot(hw,hd);stamp(x,z,R+1.6,(k,X,Z)=>{const dx=X-x,dz=Z-z,u=Math.abs(dx*c-dz*s)-hw,v=Math.abs(dx*s+dz*c)-hd,d=Math.max(u,v)>0?Math.hypot(Math.max(u,0),Math.max(v,0)):0;AO[k]*=1-dark*(1-smooth(-.2,1.5,d));if(bare)GM[k]*=smooth(0,.6,d)})}
export function lamp(x,z,r,c,k=1){const q=LN/LS;for(let j=Math.max(0,((z-r+LS/2)*q)|0);j<=Math.min(LN-1,(z+r+LS/2)*q);j++)for(let i=Math.max(0,((x-r+LS/2)*q)|0);i<=Math.min(LN-1,(x+r+LS/2)*q);i++){const d=Math.hypot(i/q-LS/2-x,j/q-LS/2-z)/r;if(d>=1)continue;const f=k*Math.pow(1-d*d,2)/(1+d*d*5);const o=(j*LN+i)*3;LM[o]+=c[0]*f;LM[o+1]+=c[1]*f;LM[o+2]+=c[2]*f}}
