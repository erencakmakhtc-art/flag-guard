// The one map of the game as plain data: heights, masks, colliders, where every thing stands. Nothing here draws.
// A small island in the lake of the Dragons world. Mirrored in z, so both teams have the same way to go:
// west (x<0) the red mesa with its cave and roof, east (x>0) the black columns and the long shore, the ribs of the first dragon in the middle.
export const S=256,N=512,CELL=S/N,WATER=-.95,PX=44,PZ=62;
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
// ---- the four lands: how much a place belongs to the red west, the black east, the snowy north. The shaders use the same lines (ZONE in world.js)
export const zoneW=(x,z)=>ss(-12.5,-18.5,x+1.7*Math.sin(z*.21+1)+.9*Math.sin(z*.53)),zoneE=(x,z)=>ss(12.5,18.5,x+1.7*Math.sin(z*.19+2)+.9*Math.sin(z*.47)),zoneN=(x,z)=>ss(-7,-24,z+2.4*Math.sin(x*.17)+1.2*Math.sin(x*.41+1))*(1-.92*zoneW(x,z))*(1-.80*zoneE(x,z));
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),RD=new Float32Array(N*N),AO=new Float32Array(N*N);
export const ROOF=4.25,BASE=2.3; // the top of the mesa, the floor of the two camps
const ROADS=[[[0,60],[0,30],[0,10],[0,0]],[[-25.5,56],[-25.5,40],[-27,26],[-27,12],[-27,0]],[[25.5,56],[25.5,40],[35,28],[36,12],[36,0]],[[-3,34],[-14,33],[-25,30]],[[3,34],[14,33],[26,33]],[[-27,20],[-37,28]]];
const roadD=(x,z)=>{z=Math.abs(z);let m=1e9;for(const r of ROADS)for(let i=0;i+1<r.length;i++){const[a,b]=r[i],[c,d]=r[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m)m=q}return m};
export const shoreD=(x,z)=>Math.pow((Math.abs(x)/(x<0?46.5:46))**4+(Math.abs(z)/66)**4,.25)+.022*noise(x*.09,z*.09)+.012*noise(x*.23,z*.23);
function raw(x,z){const az=Math.abs(z),mz=az+.0;let h=.95+.34*noise(x*.05,mz*.05)+.16*noise(x*.15,mz*.15);
  h+=(BASE-h)*ss(39,46,az)*ss(45,40,Math.abs(x));
  // the brook under the ribs
  {const bend=1.0*Math.sin(x*.23),d=Math.abs(z+bend*0),m=1-ss(15.5,21,Math.abs(x)),f=-1.38+.10*noise(x*.3,z*.3);h+=(f-h)*(1-ss(2.3,8.4,d+.35*noise(x*.2,mz*.2)))*m}
  // west: a table of red rock behind the cave, a ramp up to it from either side, a wall of cliffs at its back
  {const k=ss(-32.5,-33.5,x),r=1-ss(11.5,30,az);h+=(ROOF-h)*k*Math.min(1,r*1.06)*(1);const b=ss(-40.8,-43.2,x+.8*noise(z*.2,3))*(1-ss(33,42,az));h+=b*(4.4+2.2*noise(z*.13,5)+1.0*noise(z*.4,8))}
  // east: a causeway of black columns with a crown in the middle
  {const dx=Math.abs(x-24.5),k=ss(5.4,4.2,dx)*(1-ss(5.0,15.5,az));h+=(2.75-h)*k}
  {const s=ss(29,36,x);h+=(.62-h)*s*.8}
  const s=shoreD(x,z),w=x<-30&&az<36?ss(.985,1.05,s):ss(.90,1.10,s);h+=(-4.2-h)*w;return h}
export function buildTerrain(){for(let j=0;j<N;j++)for(let i=0;i<N;i++){H[j*N+i]=raw((i+.5)*CELL-S/2,(j+.5)*CELL-S/2)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL);const s=shoreD(x,z);
    const rd=s<1.05?roadD(x,z)+1.3*noise(x*.22,z*.22)+.5*noise(x*.9,z*.9):99;let p=ss(2.5,.7,rd);p=Math.max(p,ss(45,49,Math.abs(z))*ss(26,18,Math.abs(x)+3*noise(x*.2,z*.2))*.9);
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
// ---- the things of the map
export const SPAWN=[[],[]];export const CRY=[]; // where the violet stones give light
export function populate(){if(PLACE.length)return;const r=rng(77),g=(x,z)=>raw(x,z);const add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,...o};p.y=(o.y??g(x,z))+(o.dy||0);PLACE.push(p);return p};
  const two=f=>{f(1);f(-1)}; // f(s): s=1 the south (blue) half, s=-1 the north (red)
  const yw=(a,s)=>s>0?a:Math.PI-a; // a yaw seen in the mirror
  // --- the middle: bridge, ribs, skull
  add('bridge',0,0,{y:0});{const B=(z)=>.95*(1-(z/9)**2)+.55;for(let i=-8;i<=8;i++){const z=i*1.06,y=B(z);box(0,z,2.9,.54,Math.max(-1.6,y-.42-(Math.abs(i)>3?3:0)),y,0,'stone');for(const s of[-1,1])box(s*2.75,z,.22,.54,y-.2,y+.88,0,'stone')}for(const s of[-1,1])for(const z of[-9.1,-3.9,3.9,9.1])box(s*2.75,z,.42,.42,-2,B(z)+1.35,0,'stone')}
  const spY=z=>7.2-.0052*z*z;for(let i=-6;i<=6;i++)add('vert',0,i*2.55,{y:spY(i*2.55),yaw:0,s:1-.018*Math.abs(i),rx:-.0104*i*2.55});
  for(let i=-6;i<=6;i++){if(i===0)continue;const z=i*2.55,k=1-.030*Math.abs(i);for(const s of[-1,1]){add('rib',0,z,{y:spY(z),yaw:s>0?0:Math.PI,s:k});for(const[q,y]of RIB){const X=s*q*k,Y=spY(z)+y*k;post(X,z,.34,Y-.85,Y+.85,'bone')}}}
  add('skull',0,22.2,{yaw:Math.PI,s:1});box(0,22.5,1.9,2.7,0,4.1,0,'bone');box(0,18.6,1.2,1.5,0,2.4,0,'bone');add('skull',0,-22.2,{yaw:0,s:1});box(0,-22.5,1.9,2.7,0,4.1,0,'bone');box(0,-18.6,1.2,1.5,0,2.4,0,'bone');
  two(s=>{const Z=z=>z*s;const wall=(k,x,z,L,h,yaw=0,th=.42,o={})=>{const y=g(x,Z(z));add(k,x,Z(z),{yaw:yw(yaw,s),...o});return box(x,Z(z),L/2,th,y-.6,y+h,yw(yaw,s),'stone')};const crate=(x,z,q=1.15,yaw=0,dy=0)=>{const y=g(x,Z(z))+dy;add('crate',x,Z(z),{yaw:yw(yaw,s),s:q,dy,team:s>0?0:1});box(x,Z(z),.52*q,.52*q,y-.1,y+1.02*q,yw(yaw,s),'wood')};const barrel=(x,z)=>{const y=g(x,Z(z));add('barrel',x,Z(z),{yaw:r()*6,s:1.05});post(x,Z(z),.42,y,y+1.05,'wood')};const bags=(x,z,yaw)=>{const y=g(x,Z(z));add('bags',x,Z(z),{yaw:yw(yaw,s)});box(x,Z(z),1.35,.38,y-.3,y+1.08,yw(yaw,s),'sand')};const acase=(x,z,yaw,dy=0)=>{const y=g(x,Z(z))+dy;add('acase',x,Z(z),{yaw:yw(yaw,s),dy,team:s>0?0:1});box(x,Z(z),.66,.38,y,y+.72,yw(yaw,s),'metal')};
    // the camp: a rampart with a gate and two gaps, tents, banners, guns on racks
    for(const x of[-12.8,12.8]){wall('rampart',x,44,16,3.5,0,.62)}for(const x of[-35,35]){wall('rampart2',x,44,11,3.5,0,.62)}
    {const y=g(0,Z(44));add('gate',0,Z(44),{yaw:yw(0,s),team:s>0?0:1});for(const q of[-1,1])box(q*4.35,Z(44),.95,1.0,y-1,y+5.0,0,'stone');box(0,Z(44),3.6,.8,y+4.05,y+5.6,0,'stone')}
    const tm=s>0?0:1;add('tentbig',0,Z(58.6),{yaw:s>0?Math.PI:0,team:tm});post(0,Z(58.6),3.5,2,7,'cloth');for(const[x,z,a]of[[-12.5,57,2.7],[12.5,57,-2.7]]){add('tent',x,Z(z),{yaw:yw(a,s),team:tm});post(x,Z(z),2.2,2,6,'cloth')}for(const x of[-6.4,6.4]){add('stand',x,Z(46.6),{yaw:s>0?Math.PI:0,team:tm,s:1.1});post(x,Z(46.6),.12,2,7,'wood')}
    for(const[x,z,a]of[[-6.8,53,.5],[6.8,53,-.5]]){add('grack',x,Z(z),{yaw:yw(a,s),team:tm});box(x,Z(z),.95,.3,2,3.6,yw(a,s),'wood')}for(const x of[-18.4,18.4]){add('brazier',x,Z(46.9),{});post(x,Z(46.9),.42,2,3.4,'metal')}
    acase(-3.6,55.4,.3);acase(-3.6,55.4,.3,.72);acase(3.8,54.6,-.5);crate(16.6,51,1.15,.2);crate(-16.8,51.5,1.15,-.3);barrel(18.0,51.8);barrel(-18.3,50.5);bags(-25.5,49.6,.05);bags(25.5,49.6,-.05);
    for(let i=0;i<8;i++)SPAWN[tm].push([(i%4-1.5)*3.4+(i>3?1.2:0),Z(50.6+(i>3?2.4:0))]);
    // the way to the middle
    bags(-4.6,37.5,.12);bags(4.9,33.6,-.18);wall('lowwall',-9.2,29.5,4.4,1.12,.10,.36);wall('lowwall',9.4,26.6,4.4,1.12,-.12,.36);
    crate(8.9,36.6,1.25,.25);crate(8.9,36.6,1.0,.6,1.28);crate(10.5,36.2,1.0,-.2);crate(-7.2,24.2,1.2,.4);barrel(-8.5,24.8);barrel(5.8,23.6);acase(6.4,16.4,.9);
    // ruins between the middle and the two sides
    const rw=(x,z,yaw)=>{const y=g(x,Z(z)),a=yw(yaw,s),C=Math.cos(a),Sn=Math.sin(a);add('ruin',x,Z(z),{yaw:a});const pt=(u)=>[x+u*C,Z(z)-u*Sn];for(const[u,L,a0,a1]of[[0,3.5,-.6,1.02],[-3.0,.5,1.02,3.1],[0,.55,1.02,3.1],[3.0,.5,1.02,2.5],[-1.5,1.0,2.25,3.1]]){const[X,Q]=pt(u);box(X,Q,L,.36,y+a0,y+a1,a,'stone')}};
    rw(-15.6,23.5,Math.PI/2);rw(15.8,28.0,Math.PI/2-.08);
    // big things that cut the long views: broken walls, field tents, boulders
    rw(-7.6,34.2,.10);rw(10.6,30.6,-.14);rw(-2.6,28.6,-.32);
    const boul=(k,x,z,q,yaw,tint=0,R=1.18,h=1.55)=>{add(k,x,Z(z),{s:q,yaw:yw(yaw,s),tint,dy:-.22*q});post(x,Z(z),R*q,-2,g(x,Z(z))+h*q-.22*q,'rock')};
    boul('rock0',-10.8,18.2,1.75,.4);boul('rock2',11.6,15.4,1.6,1.2);boul('rock1',-13.6,9.2,1.45,2.0);boul('rock1',12.2,7.6,1.35,.9);boul('mrock',-27.2,30.4,1.55,.8,1,1.36,2.4);boul('mrock',-35.6,24.6,1.35,2.2,1,1.36,2.4);boul('mrock',-16.4,12.4,1.05,1.2,1,1.36,2.4);
    {const x=17.6,z=36.4;add('tent',x,Z(z),{yaw:yw(-2.4,s),team:s>0?0:1,s:.94});post(x,Z(z),2.1,0,g(x,Z(z))+4,'cloth')}{const x=-17.2,z=33.6;add('tent',x,Z(z),{yaw:yw(2.4,s),team:s>0?0:1,s:.94});post(x,Z(z),2.1,0,g(x,Z(z))+4,'cloth')}
    // --- west: the cave under the mesa
    add('mpillar',-21.3,Z(9.4),{s:1,tint:1,y:0.20});post(-21.3,Z(9.4),1.35,-1,3.6,'rock');add('mpillar',-21.4,Z(3.9),{s:.92,yaw:2,tint:1,y:0.51});post(-21.4,Z(3.9),1.2,-2,3.6,'rock');add('mpillar',-26.2,Z(5.2),{s:.95,yaw:4,tint:1,y:0.40});post(-26.2,Z(5.2),1.25,-1,3.6,'rock');
    add('mrock',-31.2,Z(15.6),{s:1.15,yaw:yw(.6,s),tint:1});post(-31.2,Z(15.6),1.55,0,3.0,'rock');add('mrock',-19.4,Z(16.8),{s:.85,yaw:yw(2.2,s),tint:1});post(-19.4,Z(16.8),1.15,0,2.4,'rock');
    crate(-23.0,14.2,1.2,.3);crate(-30.6,8.0,1.1,.1);crate(-30.6,6.7,1.1,-.15);crate(-30.6,7.3,.9,.4,1.12);barrel(-22.4,8.6);acase(-28.0,1.7,1.2);wall('lowwall',-26.6,24.4,4.4,1.12,.05,.36,{tint:1});add('mrock',-22.4,Z(31.6),{s:1.0,yaw:yw(1,s),tint:1});post(-22.4,Z(31.6),1.35,0,2.8,'rock');bags(-31,34.6,-.3);
    // on the roof: rocks to hide behind at the edge that looks over the middle
    for(const[x,z,q]of[[-20.6,9.0,.62],[-20.4,3.2,.55],[-27.5,8.6,.72],[-35.6,6.4,.80],[-37.4,14.5,.7]]){const y=x>-33?ROOF:g(x,Z(z));add('mrock',x,Z(z),{y,s:q,yaw:yw(x+z,s),tint:1,dy:-.12});post(x,Z(z),1.36*q,y-.2,y+2.35*q,'rock')}
    // --- east: columns along the shore
    const col=(k,x,z,h,R,yaw=0,q=1)=>{add(k,x,Z(z),{yaw:yw(yaw,s),s:q,dy:-.25});post(x,Z(z),R*q,-1,g(x,Z(z))+h*q-.25,'rock')};
    col('bas1',33.4,10.2,2.75,1.32,.4);col('bas2',28.6,33.2,4.6,1.55,1.2);col('bas2',37.4,12.8,4.6,1.55,.6,.85);col('bas1',26.6,20.6,2.75,1.32,2.8,1.2);col('bas1',31.2,15.2,2.75,1.32,.1);col('bas0',37.6,17.6,1.42,1.40,1.1);col('bas2',31.6,22.6,4.6,1.55,2);col('bas0',38.4,28.4,1.42,1.40,.2);col('bas1',34.0,34.8,2.75,1.32,1.7);col('bas0',36.9,4.3,1.42,1.40,2.7);col('bas0',27.0,29.6,1.42,1.40,.8);col('bas1',20.0,18.2,2.75,1.32,2.2);
    crate(27.6,37.6,1.2,.4);barrel(28.8,38.2);bags(22.6,37.2,.2);acase(21.6,24.2,.5);
    add('cry1',31.6,Z(24.9),{yaw:s});CRY.push([31.6,g(31.6,Z(24.9))+1,Z(24.9)]);add('cry0',18.4,Z(12.6),{yaw:s*2,s:.9});post(18.4,Z(12.6),.8,0,2.6,'glass');CRY.push([18.4,g(18.4,Z(12.6))+1.2,Z(12.6)]);
    add('cry2',41.6,Z(8),{yaw:s*3});add('cry1',40.8,Z(34),{yaw:s*4,s:1.3})});
  // the crown of the causeway
  add('basstep',0,0,{y:0});add('cry0',24.5,0,{yaw:.6,s:1.35});post(24.5,0,1.15,2,6.4,'glass');CRY.push([24.5,4.0,0]);for(const z of[-3.8,3.8]){add('bas0',22.0,z,{y:2.55,s:.62,yaw:z});post(22.0,z,.86,2,3.45,'rock');add('bas0',27.2,z*1.15,{y:2.55,s:.62,yaw:z+1});post(27.2,z*1.15,.86,2,3.45,'rock')}
  // the roof of the cave, a light hole in it, the arch over it
  add('mroof',0,0,{y:0,tint:1});for(const[x0,x1,z0,z1]of[[-33.6,-28.2,-11.4,11.4],[-28.2,-24.2,-11.4,-2.2],[-28.2,-24.2,2.2,11.4],[-24.2,-19.2,-11.4,11.4]])box((x0+x1)/2,(z0+z1)/2,(x1-x0)/2,(z1-z0)/2,3.35,ROOF,0,'rock');box(-33.6,0,.5,11,0,ROOF-.02,0,'rock');
  add('march',-31.5,0,{y:ROOF-.3,tint:1});post(-39.6,0,1.9,3,12,'rock');post(-20.3,0,1.0,3,10,'rock');
  // the back of the mesa and the edge of the water: loose rocks, for the eye and as a border
  two(s=>{for(const[x,z,q]of[[-42.6,38,1.5],[-41,46,1.1],[42.4,40,1.0],[41.5,52,1.2],[-40.5,55,1.0]]){const w=x<0&&z<44;add(w?'mrock':'rock'+(z%3),x,s*z,{s:q,yaw:z,dy:-.3*q,tint:w?1:x>0?2:0});post(x,s*z,1.3*q,-3,g(x,s*z)+1.4*q,'rock')}});
  const free=(x,z,m)=>{for(const s of SOL)if(Math.hypot(x-s.x,z-s.z)<s.r+m)return false;return true};
  for(let i=0,k=0;i<70&&k<4000;k++){const a=r()*6.283,q=.93+r()*.10,x=Math.cos(a)*46*q*Math.pow(Math.abs(Math.cos(a))**4+Math.abs(Math.sin(a))**4,-.25),z=Math.sin(a)*66*q*Math.pow(Math.abs(Math.cos(a))**4+Math.abs(Math.sin(a))**4,-.25);if(x<-30&&Math.abs(z)<36||!free(x,z,.6))continue;const v=.35+r()*.75;add('rock'+(r()*3|0),x,z,{yaw:r()*6.28,s:v,dy:-.2*v,tint:zoneE(x,z)>.5?2:zoneW(x,z)>.5?1:0});if(v>.6)post(x,z,1.0*v,-3,g(x,z)+.8*v,'rock',{soft:1});i++}
  for(let i=0,k=0;i<60&&k<4000;k++){const x=(r()*2-1)*42,z=(r()*2-1)*60;if(!free(x,z,.7)||roadD(x,z)<2.2||shoreD(x,z)>.9)continue;const v=.12+r()*.22;add('rock'+(r()*3|0),x,z,{yaw:r()*6.28,s:v,dy:-.03,tint:zoneE(x,z)>.5?2:zoneW(x,z)>.5?1:0});i++}
  // trees: green round the south camp, autumn at the edges, bare of leaves nowhere
  for(const[x,z,q,v]of[[-9.8,38.6,1.0,0],[12.6,40.2,.95,1],[-20.0,37.6,.9,2],[-33,57,1.15,1],[-26.5,60,1.0,0],[26,59.5,1.1,2],[34,55.5,1.2,0],[19.5,61.5,.95,1],[-18.5,61.4,1.05,2],[13.2,19.6,.85,0],[-13.6,14.4,.8,1],[38.5,45.5,.9,2],[-38,49.5,.95,0]])two(s=>{const X=x,Zz=z*s;if(shoreD(X,Zz)>1.01)return;TREES.push({x:X,z:Zz,s:q,v,y:g(X,Zz)-.05});post(X,Zz,.34*q,-1,g(X,Zz)+3.2*q,'wood')});
}
// the curve of one rib: distance from the spine and height below it, used by the model and by the solids
export const RIB=[[4.9,-1.15],[6.35,-2.85],[6.95,-4.6],[6.75,-6.3],[6.2,-7.7]];
