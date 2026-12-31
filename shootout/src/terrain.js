// The one map of the game as plain data: heights, masks, colliders, where every thing stands. Nothing here draws.
// An open green island in the lake of the Dragons world: wide meadow with soft hills, a shallow brook across the middle and the bones of the first
// dragon over it. Mirrored in z, so both teams have the same way to go. West (x<0) turns to red rock, east (x>0) to black stone, north to snow.
export const S=256,N=512,CELL=S/N,WATER=-.95,PX=72,PZ=92;
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
// ---- the four lands: how much a place belongs to the red west, the black east, the snowy north. The shaders use the same lines (ZONE in world.js)
export const zoneW=(x,z)=>ss(-36,-54,x+4.5*Math.sin(z*.07+1)+2.*Math.sin(z*.19)),zoneE=(x,z)=>ss(36,54,x+4.5*Math.sin(z*.065+2)+2.*Math.sin(z*.17)),zoneN=(x,z)=>ss(-34,-72,z+6.*Math.sin(x*.06)+3.*Math.sin(x*.15+1))*(1-.92*zoneW(x,z))*(1-.80*zoneE(x,z));
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),RD=new Float32Array(N*N),AO=new Float32Array(N*N);
export const BASE=1.9; // the floor of the two camps
const ROADS=[[[0,84],[1.5,66],[-4,48],[3,30],[0,14],[0,0]],[[0,68],[-20,54],[-38,38],[-49,20],[-56,4]],[[0,68],[20,55],[39,39],[49,20],[56,4]]];
const roadD=(x,z)=>{z=Math.abs(z);let m=1e9;for(const r of ROADS)for(let i=0;i+1<r.length;i++){const[a,b]=r[i],[c,d]=r[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m)m=q}return m};
export const shoreD=(x,z)=>Math.pow((Math.abs(x)/76)**4+(Math.abs(z)/96)**4,.25)+.020*noise(x*.05,z*.05)+.010*noise(x*.15,z*.15);
// soft hills, high enough to hide behind and to jump from: x, z, height, radius
const KNOLL=[[-25,42,2.7,13],[29,29,2.5,12],[-46,58,2.5,14],[47,62,2.4,13],[9,55,1.5,9],[-12,24,1.7,9],[43,14,1.6,9],[-37,17,1.6,9]];
// where a dragon waits: a broad low rock on either side of the middle
export const PERCH=[[-56,0],[56,0]];export const HIGH=3.2;
function raw(x,z){const az=Math.abs(z);let h=1.15+1.15*noise(x*.021+3,az*.021+5)+.36*noise(x*.055,az*.055)+.10*noise(x*.17,az*.17);
  for(const[a,b,q,r]of KNOLL){const d=((x-a)**2+(az-b)**2)/(r*r);if(d<4)h+=q*Math.exp(-d*1.7)*(1-d/4)}
  // the shallow brook under the bones: no deeper than an ankle
  {const m=1-ss(34,46,Math.abs(x)),w=2.2+1.1*noise(x*.07,2),f=-1.17+.06*noise(x*.3,az*.3);h+=(f-h)*(1-ss(w,w+8.5,az))*m}
  for(const[a]of PERCH){const d=Math.hypot(x-a,z)+.9*noise(x*.2,az*.2);h+=(HIGH-h)*(1-ss(7,19,d))}
  h+=(BASE-h)*ss(62,71,az)*ss(40,27,Math.abs(x));
  const s=shoreD(x,z);h+=(-4.2-h)*ss(.93,1.08,s);return h}
export function buildTerrain(){for(let j=0;j<N;j++)for(let i=0;i<N;i++){H[j*N+i]=raw((i+.5)*CELL-S/2,(j+.5)*CELL-S/2)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL);const s=shoreD(x,z);
    const rd=s<1.05?roadD(x,z)+1.2*noise(x*.16,z*.16)+.45*noise(x*.7,z*.7):99;let p=ss(2.7,.9,rd)*.92;p=Math.max(p,ss(9.5,6.5,Math.hypot(x,Math.abs(z)-78)+2.5*noise(x*.2,z*.2))*.85);for(const[a]of PERCH)p=Math.max(p,ss(9.5,6.,Math.hypot(x-a,z)+1.6*noise(x*.25,z*.25)));
    const W=zoneW(x,z),E=zoneE(x,z);let g=1-p;g*=ss(-.78,-.30,H[k]);g*=ss(1.0,.7,sl+.2*noise(x*.2,z*.2));const c=.5+.5*noise(x*.11+7,z*.11);g*=1-W*(1-.42*ss(.45,.75,c));g*=1-E*(1-.40*ss(.45,.78,c));GM[k]=cl(g,0,1);RD[k]=p}
  contact();return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z);
export function slopeN(x,z,o){const e=.4,a=landH(x+e,z)-landH(x-e,z),b=landH(x,z+e)-landH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
// ---- solids. box: {t:0,x,z,y0,y1,hx,hz,c,s} turned by yaw; post: {t:1,x,z,r,y0,y1}. m: what it is made of (sound and dust of a hit)
export const SOL=[];export const PLACE=[];export const TREES=[];
export const box=(x,z,hx,hz,y0,y1,yaw=0,m='stone',o)=>{const b={t:0,x,z,hx,hz,y0,y1,c:Math.cos(yaw),s:Math.sin(yaw),r:Math.hypot(hx,hz),m,...o};SOL.push(b);return b};
export const post=(x,z,r,y0,y1,m='stone',o)=>{const b={t:1,x,z,r,y0,y1,m,...o};SOL.push(b);return b};
// soft dark round everything that stands on the ground
function contact(){const A=new Float32Array(N*N);for(const s of SOL){if(s.soft)continue;const R=s.r+1.6,i0=Math.max(0,((s.x-R+S/2)/CELL)|0),i1=Math.min(N-1,((s.x+R+S/2)/CELL)|0),j0=Math.max(0,((s.z-R+S/2)/CELL)|0),j1=Math.min(N-1,((s.z+R+S/2)/CELL)|0);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)*CELL-S/2-s.x,z=(j+.5)*CELL-S/2-s.z,k=j*N+i,g=H[k];if(s.y1<g+.25||s.y0>g+3.2)continue;let d;if(s.t)d=Math.hypot(x,z)-s.r;else{const u=Math.abs(x*s.c-z*s.s)-s.hx,v=Math.abs(x*s.s+z*s.c)-s.hz;d=u>0&&v>0?Math.hypot(u,v):Math.max(u,v)}const up=s.y0>g+1?.75:1,q=Math.min(1,(s.y1-g)/1.2)*up*ss(1.5,-.2,d)*.62;if(q>A[k])A[k]=q}}for(let k=0;k<N*N;k++){AO[k]=1-A[k];if(A[k]>.35)GM[k]*=1-ss(.45,.60,A[k])*.55}}
// ---- the things of the map: few, and each of them good for something. The meadow itself stays free
export const SPAWN=[[],[]];export const CRY=[]; // where the violet stones give light
export const BIKES=[]; // where the motorbikes stand: x, z, yaw, whose side
export const BONES=1.75; // the first dragon is this much bigger than its model
export function populate(){if(PLACE.length)return;const r=rng(77),g=(x,z)=>raw(x,z);const add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,...o};p.y=(o.y??g(x,z))+(o.dy||0);PLACE.push(p);return p};
  const two=f=>{f(1);f(-1)}; // f(s): s=1 the south (blue) half, s=-1 the north (red)
  const yw=(a,s)=>s>0?a:Math.PI-a; // a yaw seen in the mirror
  // --- the middle: the bones of the first dragon lie along the brook, wide enough to ride through
  const q=BONES,st=2.55*q,spY=u=>12.4-.0040*u*u;for(let i=-4;i<=4;i++){add('vert',i*st,0,{y:spY(i*st),yaw:Math.PI/2,s:q*(1-.018*Math.abs(i)),rx:-.0080*i*st*-1});box(i*st,0,st/2+.05,.85,spY(i*st)-1.0,spY(i*st)+1.3,0,'bone');}
  for(let i=-4;i<=4;i+=2){const u=i*st,k=q*(1-.035*Math.abs(i));for(const s of[-1,1]){add('rib',u,0,{y:spY(u),yaw:s>0?-Math.PI/2:Math.PI/2,s:k});for(const[a,y]of RIB){const Z=s*a*k,Y=spY(u)+y*k;if(Y<4)post(u,Z,.42,Y-.95*q,Y+.95*q,'bone')}}}
  {const x=27.5,k=1.45,y=-.95;add('skull',x,0,{yaw:Math.PI/2,s:k,y});box(x-.2*k,0,2.7*k,1.75*k,-2,y+4.1*k,0,'bone');box(x+3.7*k,0,1.35*k,1.1*k,-2,y+2.4*k,0,'bone')}
  two(s=>{const Z=z=>z*s,tm=s>0?0:1;const wall=(k,x,z,L,h,yaw=0,th=.42,o={})=>{const y=g(x,Z(z));add(k,x,Z(z),{yaw:yw(yaw,s),dy:-.06,...o});return box(x,Z(z),L/2,th,y-.6,y+h-.06,yw(yaw,s),'stone')};const crate=(x,z,q=1.15,yaw=0,dy=0)=>{const y=g(x,Z(z))+dy;add('crate',x,Z(z),{yaw:yw(yaw,s),s:q,dy,team:tm});box(x,Z(z),.52*q,.52*q,y-.1,y+1.02*q,yw(yaw,s),'wood')};const bags=(x,z,yaw)=>{const y=g(x,Z(z));add('bags',x,Z(z),{yaw:yw(yaw,s)});box(x,Z(z),1.35,.38,y-.3,y+1.08,yw(yaw,s),'sand')};const acase=(x,z,yaw,dy=0)=>{const y=g(x,Z(z))+dy;add('acase',x,Z(z),{yaw:yw(yaw,s),dy,team:tm});box(x,Z(z),.66,.38,y,y+.72,yw(yaw,s),'metal')};
    // the camp: open to the field, tents at its back, two banners in front
    add('tentbig',0,Z(87.5),{yaw:s>0?Math.PI:0,team:tm});post(0,Z(87.5),3.5,1,7,'cloth');for(const[x,z,a]of[[-13.5,85.5,2.7],[13.5,85.5,-2.7]]){add('tent',x,Z(z),{yaw:yw(a,s),team:tm});post(x,Z(z),2.2,1,6,'cloth')}
    for(const x of[-15,15]){add('stand',x,Z(69.5),{yaw:s>0?Math.PI:0,team:tm,s:1.35});post(x,Z(69.5),.14,1,8,'wood')}
    for(const[x,z,a]of[[-6.8,82.6,.5],[6.8,82.6,-.5]]){add('grack',x,Z(z),{yaw:yw(a,s),team:tm});box(x,Z(z),.95,.3,1.5,3.4,yw(a,s),'wood')}for(const x of[-19.5,19.5]){add('brazier',x,Z(76.5),{});post(x,Z(76.5),.42,1.5,3.2,'metal')}
    acase(-4.4,84.0,.3);crate(18.4,81.5,1.15,.2);crate(-18.6,81.8,1.15,-.3);
    for(let i=0;i<10;i++)SPAWN[tm].push([(i%5-2)*4.4+(i>4?2.0:0),Z(75.4+(i>4?2.8:0))]);
    for(const[x,z,a]of[[-10.5,71.5,0],[10.5,71.5,0],[-14.2,73.2,.12],[-31,33,.6],[33.5,47,-.5]])BIKES.push([x,Z(z),s>0?Math.PI-a:a,tm]);
    // cover in the field, far apart: boulders, low walls one can look over, sandbags
    const boul=(k,x,z,q,yaw,tint=0,R=1.18,h=1.55)=>{add(k,x,Z(z),{s:q,yaw:yw(yaw,s),tint,dy:-.22*q});post(x,Z(z),R*q,-2,g(x,Z(z))+h*q-.22*q,'rock')};
    boul('rock0',-13.5,51.5,1.6,.4);boul('rock2',19.5,42.5,1.7,1.2);boul('rock1',14.8,17.5,1.7,.9);boul('rock0',37.5,55.0,1.7,2.4,2);boul('rock1',-32.5,49.5,1.5,2.0);boul('mrock',-46.5,33.5,1.35,.8,1,1.36,2.4);boul('mrock',-41.5,8.6,1.25,2.2,1,1.36,2.4);boul('rock2',47.5,30.5,1.8,3.0,2);
    wall('lowwall',-4.2,38.5,4.4,1.12,.14,.36);wall('lowwall',31.5,12.5,4.4,1.12,-.55,.36);wall('lowwall',-24.5,12.8,4.4,1.12,.35,.36);bags(8.6,31.5,-.2);bags(-20.5,32.2,.3);bags(3.2,61.0,.05);
    // the rim: black columns in the east, red rock in the west, two great crystals
    const col=(k,x,z,h,R,yaw=0,q=1)=>{add(k,x,Z(z),{yaw:yw(yaw,s),s:q,dy:-.3*q,tint:2});post(x,Z(z),R*q,-4,g(x,Z(z))+h*q-.3*q,'rock')};
    col('bas2',67.5,15.5,4.6,1.55,1.2,1.5);col('bas1',69.6,20.5,2.75,1.32,.4,1.4);col('bas2',67.0,44.0,4.6,1.55,2.4,1.3);col('bas0',64.4,47.6,1.42,1.40,2.7,1.3);
    add('cry2',68.5,Z(9.5),{yaw:s*3,s:1.1});post(68.5,Z(9.5),1.4,-3,6,'glass');CRY.push([68,g(68.5,Z(9.5))+2,Z(9.5)]);add('cry1',50.8,Z(9.8),{yaw:s*2,s:1.2});CRY.push([50.8,g(50.8,Z(9.8))+1,Z(9.8)]);
    for(const[x,z,q]of[[-69.5,30,1.9],[-68,44,1.5],[-70.5,60,1.6]])boul('mrock',x,z,q,z,1,1.3,2.0)});
  // the red arch over the western dragon's rock
  add('march',-66.5,0,{yaw:Math.PI/2,s:1.35,y:-1.4,tint:1});post(-66.5,8.1*1.35,2.4*1.3,-4,9,'rock');post(-66.5,-11.2*1.35,1.4*1.3,-4,9,'rock');
  const free=(x,z,m)=>{for(const s of SOL)if(Math.hypot(x-s.x,z-s.z)<s.r+m)return false;return true};
  for(let i=0,k=0;i<54&&k<4000;k++){const a=r()*6.283,q=1.012+r()*.045,f=Math.pow(Math.abs(Math.cos(a))**4+Math.abs(Math.sin(a))**4,-.25),x=Math.cos(a)*76*q*f,z=Math.sin(a)*96*q*f;if(!free(x,z,.8))continue;const v=.45+r()*.95;add('rock'+(r()*3|0),x,z,{yaw:r()*6.28,s:v,dy:-.2*v,tint:zoneE(x,z)>.5?2:zoneW(x,z)>.5?1:0});if(v>.6)post(x,z,1.0*v,-4,g(x,z)+.8*v,'rock',{soft:1});i++}
  // trees: along the rim and by the tents, never in the way
  for(const[x,z,q,v]of[[-24.5,86,1.1,0],[25,87,1.05,1],[-33,80,1.15,2],[35,81,1.1,0],[-52,74,1.2,1],[53,75,1.2,2],[-60,66,1.0,0],[62,64,1.1,1],[59,31,.95,0],[-58,46,1.0,2],[-7.5,90.5,1.0,2],[22,63,1.05,0],[-53.5,24.5,.9,1],[-37,68,1.1,0]])two(s=>{const X=x,Zz=z*s;if(shoreD(X,Zz)>1.0||!free(X,Zz,.8))return;TREES.push({x:X,z:Zz,s:q,v,y:g(X,Zz)-.05});post(X,Zz,.34*q,-1,g(X,Zz)+3.2*q,'wood')});
}
// the curve of one rib: distance from the spine and height below it, used by the model and by the solids
export const RIB=[[4.9,-1.15],[6.35,-2.85],[6.95,-4.6],[6.75,-6.3],[6.2,-7.7]];
