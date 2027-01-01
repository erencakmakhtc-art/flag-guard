// The one map of the game as plain data: heights, masks, colliders, where every thing stands. Nothing here draws.
// An open green island in the lake of the Dragons world: wide meadow with soft hills, a shallow brook across the middle and the bones of the first
// dragon over it. Mirrored in z, so both teams have the same way to go. West (x<0) turns to red rock, east (x>0) to black stone, north to snow.
export const S=320,N=640,CELL=S/N,WATER=-.95,PX=96,PZ=122,LX=PX+1,LZ=PZ+1/* how far one can go */,RX=100,RZ=126/* the shore */;
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
// ---- the four lands: how much a place belongs to the red west, the black east, the snowy north. The shaders use the same lines (ZONE in world.js)
export const ZX=[48,72],ZN=[46,96];
export const zoneW=(x,z)=>ss(-ZX[0],-ZX[1],x+4.5*Math.sin(z*.07+1)+2.*Math.sin(z*.19)),zoneE=(x,z)=>ss(ZX[0],ZX[1],x+4.5*Math.sin(z*.065+2)+2.*Math.sin(z*.17)),zoneN=(x,z)=>ss(-ZN[0],-ZN[1],z+6.*Math.sin(x*.06)+3.*Math.sin(x*.15+1))*(1-.92*zoneW(x,z))*(1-.80*zoneE(x,z));
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),RD=new Float32Array(N*N),AO=new Float32Array(N*N);
export const BASE=1.9; // the floor of the two camps
// the seven bases, held and taken as in Capture the Flag: two of each side, one on a hill at either end of the middle and one on the little island under the bones, which belong to nobody at first. Turned about the middle, so the way is the same for both
export const FLAGS=[{k:'helm',x:-58,z:14,own:-1,hill:1},{k:'sword',x:58,z:-14,own:-1,hill:1},{k:'mill',x:46,z:70,own:0,l:[54.6,77.8,4]},{k:'chapel',x:-46,z:-70,own:1,l:[-54.8,-79.6,8.5]},{k:'oak',x:-46,z:70,own:0,l:[-53.8,76.6,3]},{k:'tower',x:46,z:-70,own:1,l:[54.4,-77,4.5]},{k:'bones',x:0,z:0,own:-1,mid:1}]/* l: where its landmark stands */;
/* the bases from the left of the map to the right, as the row of little flags shows them */export const ROW=[4,2,0,6,1,3,5];
export const CAPR=7,CAMP=[{x:0,z:104},{x:0,z:-104}],CATA=[{x:0,z:96.8},{x:0,z:-96.8}]; // the catapult the player flies from stands in the middle of his camp
// giant mushrooms: where they stand and where they throw the soldiers to (he himself flies where he looks)
export const PAD=[[17,57,7,17],[-17,-57,-7,-17],[-20,58,-47,22],[22,-57,47,-22],[68,43,62,4],[-68,-43,-62,-4],[-38,32,-9,4],[36,-33,9,-4]];
const ROADS=[[[0,110],[1.5,90],[-4,66],[3,42],[0,20],[0,0]],[[0,92],[-13,76.5],[-30,73],[-46,70],[-54,50],[-57,30],[-58,14],[-68,8],[-78,4]],[[0,92],[13,76.5],[30,73],[46,70],[54,50],[57,30],[58,14],[68,8],[78,4]]];
const roadD=(x,z)=>{z=Math.abs(z);let m=1e9;for(const r of ROADS)for(let i=0;i+1<r.length;i++){const[a,b]=r[i],[c,d]=r[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m)m=q}return m};
export const shoreD=(x,z)=>Math.pow((Math.abs(x)/RX)**4+(Math.abs(z)/RZ)**4,.25)+.020*noise(x*.05,z*.05)+.010*noise(x*.15,z*.15);
// Hills and ridges: nobody sees across the land, every way leads from one shelter to the next, and wherever one side can lie behind a crest the
// other has a crest over against it. From x, z to x, z, height, half the width. The south half; the north is the same, turned about the middle
const HILLS=[
  /* the two banks of the ford, face to face over the bones, with a gap for the road */[-33,26,-13,28.5,3.6,6.6],[10,27.5,29,26,3.6,6.6],
  /* behind them the hills that look over the banks */[-20,47,-15,44,4.6,9.4],[19,50,24,47,4.3,8.6],[-36,50,-33,53,3.5,7.2],
  /* over against the sword hill, and the ridge behind it that guards the mill */[40,15,52,14,4.2,7.8],[64,20,70,18,3.2,6.6],[36,49,49,46,3.5,6.4],[60,46,62,51,3.3,7.2],
  /* the far west */[-70,46,-68,50,3.2,7.2],[-82,26,-83,33,3.4,7.6],[-84,58,-82,64,3.2,7.4],[-67,73,-66,69,2.8,6.6],
  /* the far east */[76,32,77,38,3.3,7.4],[84,54,83,60,3.2,7.4],[69,66,70,62,2.9,6.6],
  /* half way out of the camp */[11,66,16,64,2.9,6.6],[-25,64,-20,66,2.9,6.8],
  /* before the camps, so that nobody is shot at while he comes out */[16,84,21,83,2.7,6.4],[-19,84,-24,85,2.7,6.4],[-48,90,-44,92,2.6,6.6],[46,93,50,92,2.6,6.6]];
// banks of earth round the front of the bases: pole, distance, from and to which angle off the way to the other camp, height, half the width
const BANKS=[];for(const[k,A]of[['mill',[[-74,-20],[28,70]]],['oak',[[-70,-28],[20,74]]],['helm',[[-60,-12],[32,80],[122,168],[-150,-104]]]])BANKS.push([k,A]);
const seg=(x,z,a,b,c,d)=>{const ex=c-a,ez=d-b,l=ex*ex+ez*ez,t=l?cl(((x-a)*ex+(z-b)*ez)/l,0,1):0;return(x-a-ex*t)**2+(z-b-ez*t)**2};
const bump=t=>t<4?Math.exp(-t*1.7)*(1-t/4):0;
function hills(x,z){let h=0;for(const s of[1,-1]){const X=x*s,Z=z*s;if(Z<-14)continue;for(const[a,b,c,d,q,r]of HILLS)if(seg(X,Z,a,b,c,d)<(2*r+4)**2)h+=q*(1+.22*noise(X*.13+c,Z*.13))*bump(seg(X+1.5*noise(X*.11,Z*.11+4),Z+1.5*noise(X*.12+9,Z*.12),a,b,c,d)/(r*r))}return h}
// a broad low rock to look out from at either end of the middle
export const PERCH=[[-78,0],[78,0]];export const HIGH=3.2;
function banks(x,z){let h=0;for(const s of[1,-1]){const X=x*s,Z=z*s;for(const[k,A]of BANKS){const f=FLAGS.find(f=>f.k===k);if(!f)continue;const dx=X-f.x,dz=Z-f.z,d=Math.hypot(dx,dz);if(d>19)continue;const a=Math.atan2(dx,-dz)*57.3,R=f.hill?10.4:12.6,q=f.hill?1.15:1.75,w=f.hill?2.3:2.9;let b=0;for(const[u,v]of A){const o=a<u?(u-a):a>v?(a-v):0,t=o/57.3*R;b=Math.max(b,bump(((d-R)**2+t*t)/(w*w)))}h+=q*b}}return h}
function raw(x,z){const az=Math.abs(z);let h=1.15+1.15*noise(x*.021+3,az*.021+5)+.36*noise(x*.055,az*.055)+.10*noise(x*.17,az*.17);
  h=h*.8+hills(x,z);
  // the shallow brook under the bones: no deeper than an ankle. In the middle it widens to a pond with an island in it
  {const m=1-ss(46,60,Math.abs(x)),w=2.2+1.1*noise(x*.07,2)+10.5*Math.exp(-((x/14)**2)),f=-1.30+.06*noise(x*.3,az*.3);h+=(f-h)*(1-ss(w,w+8.5,az))*m;h+=(.12+.10*noise(x*.2,az*.2)-h)*ss(12.6,8.2,Math.hypot(x,z)+1.0*noise(x*.16+2,z*.16))}
  for(const[a]of PERCH){const d=Math.hypot(x-a,z)+.9*noise(x*.2,az*.2);h+=(HIGH-h)*(1-ss(7,19,d))}
  h+=(BASE-h)*ss(85,95,az)*ss(44,31,Math.abs(x));
  // the floor of the bases; the two in the middle lie on a hill one sees from far away
  for(const f of FLAGS){if(f.mid)continue;const d=Math.hypot(x-f.x,z-f.z);if(f.hill){h+=(4.9-h)*ss(22,8.5,d+1.2*noise(x*.13,z*.13))}else{h+=(2.25-h)*ss(15,8,d);const[a,b,r]=f.l;h+=(2.25-h)*ss(r+6,r,Math.hypot(x-a,z-b))}}
  h+=banks(x,z);
  const s=shoreD(x,z);h+=(-4.2-h)*ss(.93,1.08,s);return h}
export function buildTerrain(){for(let j=0;j<N;j++)for(let i=0;i<N;i++){H[j*N+i]=raw((i+.5)*CELL-S/2,(j+.5)*CELL-S/2)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL);const s=shoreD(x,z);
    const rd=s<1.05?roadD(x,z)+1.2*noise(x*.16,z*.16)+.45*noise(x*.7,z*.7):99;let p=ss(2.7,.9,rd)*.92;p=Math.max(p,ss(9.5,6.5,Math.hypot(x,Math.abs(z)-104)+2.5*noise(x*.2,z*.2))*.85);for(const f of FLAGS)p=Math.max(p,ss(6.8,4.4,Math.hypot(x-f.x,z-f.z)+1.3*noise(x*.35,z*.35))*.80);for(const[a]of PERCH)p=Math.max(p,ss(9.5,6.,Math.hypot(x-a,z)+1.6*noise(x*.25,z*.25)));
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
// a rock stops bullets where it is seen to be: five rings one over the other, each as wide as the stone is there. sy: how much taller than its model it stands
const RK={rock0:{sy:1.32,b:[[.4,.03,-.18,1.06],[.73,-.1,-.17,.98],[.99,-.23,-.11,.84],[1.25,-.41,-.09,.62],[1.54,-.58,-.02,.32]]},rock1:{sy:1.75,b:[[.35,-.19,-.06,1.02],[.67,-.13,-.1,.98],[.96,-.1,-.14,.87],[1.19,-.1,-.12,.74],[1.49,.29,0,.34]]},rock2:{sy:1.4,b:[[.42,-.03,.04,.91],[.73,.06,.03,.86],[.98,.03,.03,.78],[1.23,-.08,.06,.64],[1.54,-.22,.02,.35]]},mrock:{sy:1,b:[[.7,.02,-.03,1.45],[1.3,0,-.01,1.37],[1.8,0,-.02,1.19],[2.2,-.01,-.01,.94],[2.6,-.03,0,.45]]}};
const rock=(k,x,z,q,yaw,y)=>{const c=Math.cos(yaw),s=Math.sin(yaw);let a=-4;for(const[h,u,v,w]of RK[k].b){post(x+(u*c+v*s)*q,z+(v*c-u*s)*q,w*q,a,y+h*q,'rock');a=y+h*q}};
const sack=(x,z,y,yaw)=>{box(x,z,1.42,.38,y-1.1,y+.56,yaw,'sand');box(x,z,1.32,.24,y+.56,y+1.08,yaw,'sand')};
// ---- the things of the map: few, and each of them good for something. The meadow itself stays free
export const SPAWN=[[],[]];export const CRY=[]; // where the violet stones give light
export const BEASTS=[]; // and the animals one can ride: x, z, yaw, whose side, which
export const BIKES=[]; // where the motorbikes stand: x, z, yaw, whose side
export const BONES=1.75; // the first dragon is this much bigger than its model
export function populate(){if(PLACE.length)return;const r=rng(77),g=(x,z)=>raw(x,z);const add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,...o};p.y=(o.y??g(x,z))+(o.dy||0);PLACE.push(p);return p};
  /* how much deeper a rock sits on a slope, so that no side of it hangs over the ground */const sink=(x,z,R,a)=>{const y=g(x,z);let lo=y;for(let i=0;i<10;i++)lo=Math.min(lo,g(x+Math.sin(i*.6283)*R,z+Math.cos(i*.6283)*R));return Math.max(0,Math.min(R*.5,y-lo-a))};
  const two=f=>{f(1);f(-1)}; // f(s): s=1 the south (blue) half, s=-1 the north (red)
  const yw=(a,s)=>s>0?a:Math.PI-a; // a yaw seen in the mirror
  // --- the middle: the bones of the first dragon lie along the brook, wide enough to ride through
  const q=BONES,st=2.55*q,spY=u=>12.4-.0040*u*u;for(let i=-4;i<=4;i++){add('vert',i*st,0,{y:spY(i*st),yaw:Math.PI/2,s:q*(1-.018*Math.abs(i)),rx:-.0080*i*st*-1});box(i*st,0,st/2+.05,.85,spY(i*st)-1.0,spY(i*st)+1.3,0,'bone');}
  for(let i=-4;i<=4;i+=2){const u=i*st,k=q*(1-.035*Math.abs(i));for(const s of[-1,1]){add('rib',u,0,{y:spY(u),yaw:s>0?-Math.PI/2:Math.PI/2,s:k});for(const[a,y]of RIB){const Z=s*a*k,Y=spY(u)+y*k;if(Y<4)post(u,Z,.42,Y-.95*q,Y+.95*q,'bone')}}}
  {const x=27.5,k=1.45,y=-.95;add('skull',x,0,{yaw:Math.PI/2,s:k,y});box(x-1.25*k,0,1.65*k,1.75*k,-2,y+4.1*k,0,'bone');box(x+1.45*k,0,1.05*k,1.75*k,-2,y+2.9*k,0,'bone');box(x+3.7*k,0,1.35*k,1.1*k,-2,y+2.4*k,0,'bone')}
  const clear=(x,z,m=12.5)=>FLAGS.every(f=>Math.hypot(x-f.x,z-f.z)>m);
  bases(add,g);
  two(s=>{const Z=z=>z*s,tm=s>0?0:1;const wall=(k,x,z,L,h,yaw=0,th=.42,o={})=>{if(!clear(x,Z(z)))return;const y=g(x,Z(z));add(k,x,Z(z),{yaw:yw(yaw,s),dy:-.06,...o});return box(x,Z(z),L/2,th,y-.6,y+h-.06,yw(yaw,s),'stone')};const crate=(x,z,q=1.15,yaw=0,dy=0)=>{const y=g(x,Z(z))+dy;add('crate',x,Z(z),{yaw:yw(yaw,s),s:q,dy,team:tm});box(x,Z(z),.52*q,.52*q,y-.1,y+1.02*q,yw(yaw,s),'wood')};const bags=(x,z,yaw)=>{if(!clear(x,Z(z)))return;const y=g(x,Z(z));add('bags',x,Z(z),{yaw:yw(yaw,s)});sack(x,Z(z),y,yw(yaw,s))};const acase=(x,z,yaw,dy=0)=>{const y=g(x,Z(z))+dy;add('acase',x,Z(z),{yaw:yw(yaw,s),dy,team:tm});box(x,Z(z),.66,.38,y,y+.72,yw(yaw,s),'metal')};
    // the camp: open to the field, tents at its back, two banners in front
    add('tentbig',0,Z(113.5),{yaw:s>0?Math.PI:0,team:tm});post(0,Z(113.5),3.8,1,BASE+2.2,'cloth');post(0,Z(113.5),2.4,BASE+2.2,BASE+4,'cloth');for(const[x,z,a]of[[-13.5,111.5,2.7],[13.5,111.5,-2.7]]){add('tent',x,Z(z),{yaw:yw(a,s),team:tm});post(x,Z(z),2.35,1,BASE+1.8,'cloth');post(x,Z(z),1.3,BASE+1.8,BASE+3,'cloth')}
    for(const x of[-15,15]){add('stand',x,Z(95.5),{yaw:s>0?Math.PI:0,team:tm,s:1.35});post(x,Z(95.5),.14,1,8,'wood')}
    for(const[x,z,a]of[[-6.8,110,.5],[6.8,110,-.5]]){add('grack',x,Z(z),{yaw:yw(a,s),team:tm});box(x,Z(z),.95,.3,1.5,3.4,yw(a,s),'wood',{see:1})}for(const x of[-19.5,19.5]){add('brazier',x,Z(102.5),{});post(x,Z(102.5),.42,1.5,3.2,'metal')}
    acase(-4.4,110.6,.3);crate(18.4,107.5,1.15,.2);crate(-18.6,107.8,1.15,-.3);
    for(const x of[0,-7.9,7.9]){add('cata',x,Z(96.8),{yaw:s>0?Math.PI:0});box(x,Z(96.8),1.35,2.6,0,g(x,Z(96.8))+2.6,0,'wood',{see:1}/* nothing to hide behind: one looks through it */)}
    for(let i=0;i<24;i++){const r=i>>3;SPAWN[tm].push([(i%8-3.5)*3.8+(r&1?1.9:0),Z(101.6+r*2.6)])}
    for(const[x,z,a]of[[-12,97.5,0],[12,97.5,0],[30,86.5,-.5],[36.5,62.5,.2],[-71,3.5,-1.2]])BIKES.push([x*s,Z(z),s>0?Math.PI-a:-a,tm]);
    for(const[x,z,a,k]of[[-4.6,93.5,.25,'chicken'],[4.8,93.2,-.2,'ostrich'],[21,96.5,-.3,'trex'],[-30.5,86.5,.5,'ostrich'],[-37,62,.3,'chicken'],[-79,0,-1.57,'trex']])BEASTS.push([x*s,Z(z),s>0?Math.PI-a:-a,tm,k]);
    const boul=(k,x,z,q,yaw,tint=0,R=1.18,h=1.55)=>{if(!clear(x,Z(z)))return;const d=.22*q+sink(x,Z(z),R*q*.92,(k==='mrock'?.10:.20)*q);add(k,x,Z(z),{s:q,sy:RK[k].sy,yaw:yw(yaw,s),tint,dy:-d});rock(k,x,Z(z),q,yw(yaw,s),g(x,Z(z))-d)};
    // the rim: black columns in the east, red rock in the west, two great crystals
    const col=(k,x,z,h,R,yaw=0,q=1)=>{add(k,x,Z(z),{yaw:yw(yaw,s),s:q,dy:-.3*q,tint:2});post(x,Z(z),R*q,-4,g(x,Z(z))+h*q-.3*q,'rock')};
    col('bas2',91.5,20.5,4.6,1.55,1.2,1.5);col('bas1',93.4,26.5,2.75,1.32,.4,1.4);col('bas2',91.0,58.5,4.6,1.55,2.4,1.3);col('bas0',88.2,62.6,1.42,1.40,2.7,1.3);col('bas1',91.0,82,2.75,1.32,1.6,1.3);
    add('cry2',92.3,Z(12),{yaw:s*3,s:1.1});post(92.3,Z(12),1.4,-3,6,'glass');CRY.push([91.8,g(92.3,Z(12))+2,Z(12)]);add('cry1',71.5,Z(13.2),{yaw:s*2,s:1.2});post(71.5,Z(13.2),.72,-2,g(71.5,Z(13.2))+.85,'glass');CRY.push([71.5,g(71.5,Z(13.2))+1,Z(13.2)]);
    for(const[x,z,q]of[[-93,40,1.9],[-91.5,58,1.5],[-92.5,78,1.6],[-90.5,20,1.4]])boul('mrock',x,z,q,z,1,1.3,2.0)});
  // shelter in the field, where the ways of the two sides meet: on the crests, in the gaps between them and along the slopes. Turned about the middle like the hills
  for(const s of[1,-1]){const yaw0=s>0?0:Math.PI,T=(x,z)=>zoneE(x,z)>.5?2:zoneW(x,z)>.5?1:0;
    const boul=(k,x,z,q,yaw,R=1.18,h=1.55)=>{x*=s;z*=s;if(!clear(x,z,10.5))return;const d=.22*q+sink(x,z,R*q*.92,(k==='mrock'?.10:.20)*q);add(k,x,z,{s:q,sy:RK[k].sy,yaw:yaw+yaw0,tint:T(x,z),dy:-d});rock(k,x,z,q,yaw+yaw0,g(x,z)-d)};
    // what is long lies level: as deep in the ground as its lowest end asks for
    const long=(k,x,z,yaw,hx,hz,h,m)=>{x*=s;z*=s;yaw+=yaw0;const c=Math.cos(yaw),q=Math.sin(yaw),y=g(x,z);let lo=y;for(const a of[-1,1])for(const b of[-1,1])lo=Math.min(lo,g(x+a*hx*c+b*hz*q,z-a*hx*q+b*hz*c));const d=Math.min(.45,Math.max(0,y-lo-.05));add(k,x,z,{yaw,dy:-d-.04});if(k==='lowwall'){box(x,z,hx,hz,y-1.2,y+.72-d-.04,yaw,m);box(x+.35*c,z-.35*q,1.85,hz,y+.72-d-.04,y+h-d-.04,yaw,m)}else sack(x,z,y-d-.04,yaw)};
    const wall=(x,z,yaw)=>long('lowwall',x,z,yaw,2.2,.36,1.12,'stone'),bags=(x,z,yaw)=>long('bags',x,z,yaw,1.35,.38,1.08,'sand');
    /* the banks of the ford */bags(-28,26.9,-.12);wall(-20,27.8,-.12);boul('rock2',-9.6,24.6,1.25,.6);boul('rock1',-36,23.2,1.4,1.1);bags(14.5,27.3,.08);boul('rock1',21.4,26.7,1.35,.9);wall(27.6,26.2,.08);
    /* by the water */boul('rock0',-26,8.8,1.5,2.1);boul('rock2',21,13.2,1.3,.3);boul('rock1',8.2,21.4,1.15,2.4);boul('rock0',-12.8,18.6,1.2,1.0);
    /* the hollow behind the banks, and the hills */boul('rock0',-4.6,38.4,1.45,1.4);wall(9.5,39.6,-.3);bags(-17.2,44.2,.5);boul('rock2',21.5,47.8,1.45,1.2);boul('rock1',-30.5,39.5,1.6,2.0);boul('rock0',33.5,37.5,1.6,.4);bags(-34.4,51.2,-.75);
    /* before the sword hill and round the helmet hill */wall(44.5,14.4,.08);boul('rock2',35.4,9.6,1.4,2.2);bags(67,19.3,.3);boul('rock1',-43.2,4.6,1.5,.7);boul('mrock',-62,32.6,1.3,.8,1.36,2.4);boul('mrock',-57,1.2,1.2,2.2,1.36,2.4);boul('rock0',-73.5,16,1.5,1.2);
    /* the ridge before the mill and the land behind it */bags(41.2,47.8,.23);wall(47.4,46.3,.23);boul('rock2',61,40.8,1.7,3.0);boul('rock1',70.4,27.2,1.5,.5);bags(76.6,35,1.35);boul('rock0',78,48,1.7,2.4);boul('rock0',83.4,57,1.5,.9);boul('rock1',69.4,64,1.5,1.9);
    /* the outer ways in the west */bags(-69,48,-1.1);boul('rock1',-78.5,44.5,1.6,2.6);boul('mrock',-82.4,29.4,1.4,.4,1.36,2.4);boul('rock0',-76,58,1.6,1.7);wall(-83,61.4,-1.3);
    /* half way out of the camp */bags(13.4,65.2,.38);boul('rock0',-16.5,58.8,1.6,.4);wall(3.4,54.4,.1);bags(-22.6,65.0,-.4);boul('rock1',29.5,62.8,1.5,2.0);boul('rock2',-7.5,72.8,1.3,2.9);
    /* behind the hills before the camp */boul('rock1',25.6,76.2,1.5,2.0);boul('rock0',-33.5,79.4,1.5,.4);bags(3.4,79.8,-.2);boul('rock2',-45.6,88.8,1.5,1.5);boul('rock0',58,90.5,1.6,.3)}
  // the red arch over the western lookout
  add('march',-88.5,0,{yaw:Math.PI/2,s:1.35,y:-1.4,tint:1});post(-88.5,8.1*1.35,2.4*1.3,-4,9,'rock');post(-88.5,-11.2*1.35,1.4*1.3,-4,9,'rock');
  const free=(x,z,m)=>{for(const s of SOL)if(Math.hypot(x-s.x,z-s.z)<s.r+m)return false;return true};
  for(let i=0,k=0;i<72&&k<6000;k++){const a=r()*6.283,q=1.012+r()*.045,f=Math.pow(Math.abs(Math.cos(a))**4+Math.abs(Math.sin(a))**4,-.25),x=Math.cos(a)*RX*q*f,z=Math.sin(a)*RZ*q*f;if(!free(x,z,.8))continue;const v=.45+r()*.95;add('rock'+(r()*3|0),x,z,{yaw:r()*6.28,s:v,dy:-.2*v,tint:zoneE(x,z)>.5?2:zoneW(x,z)>.5?1:0});if(v>.6)post(x,z,1.0*v,-4,g(x,z)+.8*v,'rock',{soft:1});i++}
  // trees: along the rim and by the tents, never in the way
  for(const[x,z,q,v]of[[-24.5,112,1.1,0],[25,113,1.05,1],[-38,106,1.15,2],[41,107,1.1,0],[-62,98,1.2,1],[64,99,1.2,2],[-78,86,1.0,0],[80,85,1.1,1],[82,42,.95,0],[-78,70,1.0,2],[-7.5,116.5,1.0,2],[32,80,1.05,0],[-73,37,.9,1],[-52,86,1.1,0],[66,83,1.1,0],[88,72,1.0,2],[-88,48,1.0,1],[-36,98,.95,2],[54,62,.9,0],[56,106,1.1,1],[-34,61.5,.9,2]])two(s=>{const X=x,Zz=z*s;if(shoreD(X,Zz)>.985||!free(X,Zz,.8)||!clear(X,Zz,9.5))return;TREES.push({x:X,z:Zz,s:q,v,y:g(X,Zz)-.05});post(X,Zz,.36*q,-1,g(X,Zz)+.5*q,'wood');post(X,Zz,.27*q,g(X,Zz)+.5*q,g(X,Zz)+3.2*q,'wood')});
}
// every base has a landmark of its own, seen from far away, and a little to duck behind round its pole; the rest stays open
function bases(add,g){const loc=(f,yaw)=>{const c=Math.cos(yaw),s=Math.sin(yaw);return(a,b)=>[f.x+a*c+b*s,f.z-a*s+b*c]};
  const bag=(x,z,yaw)=>{const y=g(x,z);add('bags',x,z,{yaw});sack(x,z,y,yaw)},crate=(x,z,q,yaw,tm,dy=0)=>{const y=g(x,z)+dy;add('crate',x,z,{yaw,s:q,dy,team:tm});box(x,z,.52*q,.52*q,y-.1,y+1.02*q,yaw,'wood')},hay=(x,z,yaw)=>{const y=g(x,z);add('hay',x,z,{yaw,dy:-.05});box(x,z,.64,.78,y-.2,y+1.58,yaw,'sand')},low=(x,z,yaw)=>{const y=g(x,z);add('lowwall',x,z,{yaw,dy:-.06});box(x,z,2.2,.36,y-.6,y+.68,yaw,'stone');box(x+.35*Math.cos(yaw),z-.35*Math.sin(yaw),1.85,.36,y+.68,y+1.06,yaw,'stone')},mega=(i,x,z,q,yaw)=>{const y=g(x,z);add('mega'+i,x,z,{s:q,yaw,dy:-.35});box(x,z,.74*q,.44*q,y-.5,y+(i?2.6:3.6)*q-.35,yaw,'rock')};
  for(const f of FLAGS){const y=g(f.x,f.z);post(f.x,f.z,.16,y+.4,y+8,'wood');post(f.x,f.z,.92,y-.4,y+.20,'stone');const F=f.hill?(f.x<0?0:Math.PI):f.own?0:Math.PI,L=loc(f,F)/* a: to the side, b: to the front, where the other camp lies */,at=(a,b,fn,...o)=>fn(...L(a,b),...o);
    if(f.k==='helm'){const[x,z]=L(-7.6,8.2),h=g(x,z);add('titanhelm',x,z,{yaw:F+2.3,dy:-2.05,tint:1});{const Q=loc({x,z},F+2.3);for(const[a,b,w]of[[-.4,-.4,3.75],[-.4,1.9,3.5]]){const[X,Z]=Q(a,b);post(X,Z,w,h-2,h+8,'rock')}}}
    if(f.k==='sword'){const[x,z]=L(-7.2,7.4),h=g(x,z);add('titansword',x,z,{yaw:F+.9,dy:-.5,tint:2});post(x,z,1.7,h-1,h+.75,'rock');{const Q=loc({x,z},F+.9);{const[X,Z]=Q(-.4,0);box(X,Z,.5,.16,h,h+4.6,F+.9,'metal')}{const[X,Z]=Q(-.85,0);box(X,Z,.5,.16,h+4.6,h+10,F+.9,'metal')}}}
    if(f.hill){for(const[a,b,i,q,w]of[[8.3,4.6,0,.92,1.1],[-8.4,-3.9,1,1.0,-1.2],[5.2,-7.8,0,.82,.5],[-2.6,-9.0,1,.9,-.2]]){const[x,z]=L(a,b);mega(i,x,z,q,F+w)}bagAt(3.9,4.4,-.25);bagAt(-3.6,-4.4,2.9)}
    if(f.mid)/* the island under the bones: its fallen pieces are the shelter, the same on both sides */for(const t of[0,Math.PI]){const Q=loc(f,t),a=(u,v,fn,...o)=>fn(...Q(u,v),...o);{const[x,z]=Q(8.4,2.6),h=g(x,z),w=t+1.15;add('vert',x,z,{yaw:w,y:Math.max(h,-.6)+.72,s:BONES,rx:.10});box(x,z,2.15,1.1,h-1,Math.max(h,-.6)+1.8,w-Math.PI/2,'bone');box(x-Math.sin(w)*.25,z-Math.cos(w)*.25,.36,2.6,h-1,Math.max(h,-.6)+1.3,w-Math.PI/2,'bone');box(x,z,.8,.32,Math.max(h,-.6)+1.8,Math.max(h,-.6)+4.2,w-Math.PI/2,'bone')}
      a(3.7,5.2,bag,t-.35);{const[x,z]=Q(-7.4,7.0),h=g(x,z);add('rock2',x,z,{s:1.3,sy:RK.rock2.sy,yaw:t+.8,dy:-.25});rock('rock2',x,z,1.3,t+.8,h-.25)}{const[x,z]=Q(-3.4,10.4);mega(1,x,z,.85,t+.3)}}
    if(f.k==='mill'){const[x,z]=f.l,h=g(x,z);/* the sails look at the pole */const w=Math.atan2(f.x-x,f.z-z);add('mill',x,z,{yaw:w});add('blades',x+Math.sin(w)*3.0,z+Math.cos(w)*3.0,{yaw:w,y:h+8.1,dyn:1});post(x,z,2.95,h-1,h+7.6,'wood');at(7.6,-2.4,hay,.5);at(6.0,-5.2,hay,1.8);at(-3.5,4.5,bag,F+.3);at(4.4,3.9,bag,F-.45)}
    if(f.k==='oak'){const[x,z]=f.l,h=g(x,z);TREES.push({x,z,s:2.15,v:3,y:h-.1});post(x,z,.86,h-1,h+6,'wood');at(3.6,4.5,low,F-.3);at(-4.6,4.2,bag,F+.5);at(-6.4,-3.6,crate,1.2,F+.3,f.own);at(-7.5,-3.1,crate,1.0,F+.9,f.own)}
    if(f.k==='chapel'){/* a ruin one can walk through: a gate in front, a gap in the side */const w=F+.62,[x,z]=f.l,h=g(x,z),q=loc({x,z},w);add('chapel',x,z,{yaw:w,y:h+.02});const wl=(a0,b0,a1,b1,hi)=>{const[X,Z]=q((a0+a1)/2,(b0+b1)/2),al=Math.abs(a1-a0)>Math.abs(b1-b0);box(X,Z,al?Math.abs(a1-a0)/2:.38,al?.42:Math.abs(b1-b0)/2,h-1,h+hi,w,'stone')};
      wl(-4,-7.4,-4,-1.6,4.3);wl(-4,-1.6,-4,7.4,2.5);wl(4,-7.4,4,-1.3,4.5);wl(4,-1.3,4,1.8,.72);wl(4,1.8,4,7.4,3.5);wl(-4.3,-7.4,4.3,-7.4,5.6);wl(-4.3,7.4,-1.1,7.4,4.9);wl(1.1,7.4,4.3,7.4,2.2);{const[X,Z]=q(0,-5.6);box(X,Z,1.1,.55,h-.5,h+1.0,w,'stone')}
      at(-3.8,4.4,low,F+.3);at(4.6,3.8,bag,F-.5)}
    if(f.k==='tower'){const[x,z]=f.l,h=g(x,z);add('tower',x,z,{yaw:F+2.2});post(x,z,3.5,h-1,h+10.5,'stone');at(3.7,4.4,bag,F-.3);at(-4.3,4.3,low,F+.45);at(-6.6,-3.2,crate,1.2,F+.2,f.own);at(-6.2,-4.5,crate,1.0,F+.8,f.own)}
    function bagAt(a,b,w){at(a,b,bag,F+w)}}}
// the curve of one rib: distance from the spine and height below it, used by the model and by the solids
export const RIB=[[4.9,-1.15],[6.35,-2.85],[6.95,-4.6],[6.75,-6.3],[6.2,-7.7]];
