// The land and the castle as plain data (no rendering): heights, masks, roads, walls, floors, colliders, prop placement.
export const S=420,N=512,CELL=S/N,WATER=-.95,PX=128,ZA=-46,ZB=156;
// the other castle is the same one turned round half way down the field: a point there is (-x, E-z) here
export const E=110,MID=E/2;
// the castle: half sizes to the middle of the wall, height of the yard and of the wall walk. The gate looks to +z.
export const C={w:26,d:21,h:9,gate:{x:0,z:21}},WK=C.h+6,TOP2=C.h+9.5,TOP3=C.h+9.97;
export const FIRE={x:0,z:-1};
// where dragons come from: from behind the other castle, from the west, from the east
export const LANES=[{x:0,z:142},{x:-112,z:22},{x:112,z:6}];
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
const fbm=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f+i*17,y*f-i*9);a*=.5;f*=2.03}return s};
export const streamZ=x=>-60+7*Math.sin(x*.045);
export const streamD=(x,z)=>{const s=.315*Math.cos(x*.045);return Math.abs(z-streamZ(x))/Math.sqrt(1+s*s)};
export const ROADS=[[[0,14],[0,30],[4,44],[-4,66],[0,80],[0,96]],[[40,26],[30,40],[3,50]],[[-40,84],[-30,70],[-3,60]],[[-40,26],[-26,44],[-2,57]],[[40,84],[26,66],[2,53]]];
const FARM=[[-24,50],[26,46],[44,66]],FIELDS=[[-50,58,12,9],[50,52,12,9],[-84,40,12,9],[84,70,11,9]];
function roadD(x,z){let m=1e9;for(const r of ROADS)for(let i=0;i+1<r.length;i++){const[a,b]=r[i],[c,d]=r[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m)m=q}return m}
function hill(x,z,cx,cz,R,H,f){const dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz)*(1+.10*Math.sin(Math.atan2(dz,dx)*3+cx)+.05*Math.sin(Math.atan2(dz,dx)*7));return H*ss(R,f,d)}
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N);
const yard=(x,z)=>Math.hypot(Math.max(Math.abs(x)-33,0),Math.max(Math.abs(z)-28,0));
function raw(x,z){let h=2.3+2.2*fbm(x*.016+3,z*.016)+2.6*fbm(x*.0065-7,z*.0065+2,3);
  h+=hill(x,z,-90,74,28,8,5)+hill(x,z,94,38,28,8,5)+hill(x,z,80,-28,26,5,4)+hill(x,z,-82,-24,26,5,4)+hill(x,z,82,138,26,5,4)+hill(x,z,-84,134,26,5,4);
  /* the ground between the castles stays low and easy to walk */{const k=ss(74,44,Math.abs(x))*ss(20,34,z)*ss(E-20,E-34,z);h=h*(1-k*.6)+2.6*k*.6}
  for(const o of[z,E-z]){const q=yard(x,o)*(1+.12*noise(x*.07,o*.07)),k=ss(24,0,q);h=h*(1-k)+C.h*k}
  const ex=ss(PX+2,PX+42,Math.abs(x)),ez=ss(ZB+4,ZB+44,z),eb=ss(-70,-112,z),e=Math.min(1,ex+ez+eb);h+=e*(17+14*(fbm(x*.02+5,z*.02)+.4));
  const sd=streamD(x,z),w=4.6+.9*noise(x*.08,3);h=h*(1-ss(19,6,sd)*(1-.55*ex))+(-.1)*ss(19,6,sd)*(1-.55*ex);h=h*(1-ss(w+3.2,w-1.5,sd))+-1.65*ss(w+3.2,w-1.5,sd);return h}
let done=false;
// the page loads the baked field (data/land.z); without it the same field is computed, which takes over a second
export const baked=()=>{done=true};
export function buildTerrain(){if(done)return;done=true;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;H[k]=raw(x,z)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL);const rd=Math.abs(x)<140&&z>0&&z<120?roadD(x,z)+1.5*noise(x*.22,z*.22)+.5*noise(x*.9,z*.9):99;let p=ss(3.4,1.3,rd);
    for(const o of[z,E-z]){const q=Math.max(Math.abs(x)-C.w,Math.abs(o)-C.d)+1.6*noise(x*.3,z*.3);p=Math.max(p,ss(3.4,1,q)*.97)}
    let g=1-p;g*=ss(-.75,-.25,H[k]);g*=ss(1.12,.86,sl+.2*noise(x*.2,z*.2));GM[k]=cl(g,0,1);RD[k]=p;
    let wh=0;for(const[fx,fz,a1,b1]of FIELDS)wh=Math.max(wh,ss(1.5,-1.5,Math.max(Math.abs(x-fx)-a1+2*noise(x*.1,z*.1),Math.abs(z-fz)-b1+2*noise(z*.1,x*.1))));WH[k]=wh*(1-p)}
  return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z);
export function slopeN(x,z,o){const e=.6,a=landH(x+e,z)-landH(x-e,z),b=landH(x,z+e)-landH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}

// ---- walls. Each stretch can fall on its own; everything a body, an arrow or the camera can bump into is a box {x0,x1,z0,z1,y,top}
export const SEGS=[];// {i,x,z,yaw,side}: 0 front, 1 west, 2 east, 3 back (the back is never attacked)
export const BOX=[];// boxes; b.seg / b.gate tie one to a wall that can break
export const STAIRS=[];// {x0,x1,z,w,dir}: rises along x (ax 0) or z (ax 1) from a to b
{const seg=(x,z,yaw,side)=>{const s={i:SEGS.length,x,z,yaw,side};SEGS.push(s);const a=Math.abs(Math.sin(yaw))>.5;s.ax=a;s.nx=Math.round(Math.sin(yaw));s.nz=Math.round(Math.cos(yaw));BOX.push({x0:x-(a?1.6:4),x1:x+(a?1.6:4),z0:z-(a?4:1.6),z1:z+(a?4:1.6),y:C.h-2,top:WK,seg:s.i})};
  for(const x of[-18.9,-11.6,11.6,18.9])seg(x,C.d,0,0);for(const z of[-16,-8,0,8,16]){seg(-C.w,z,-Math.PI/2,1);seg(C.w,z,Math.PI/2,2)}for(const x of[-20,-12,-4,4,12,20])seg(x,-C.d,Math.PI,3);
  for(const s of[-1,1]){BOX.push({x0:s*5.2-2.7,x1:s*5.2+2.7,z0:C.d-1.7,z1:C.d+3.3,y:C.h-2,top:WK});for(const q of[-1,1])BOX.push({x0:s*C.w-3.4,x1:s*C.w+3.4,z0:q*C.d-3.4,z1:q*C.d+3.4,y:C.h-2,top:WK,cor:1})}
  BOX.push({x0:-2.55,x1:2.55,z0:C.d-.5,z1:C.d+.5,y:C.h-2,top:WK,gate:1});
  BOX.push({x0:-9,x1:9,z0:-20,z1:-9.4,y:C.h-2,top:C.h+11},{x0:-11,x1:11,z0:-20,z1:-16.4,y:C.h-2,top:C.h+14})}
// a wooden walk on the yard side of the front wall and the gate, this deep, so that there is room to stand and fight; the stairs come up in front of it
export const WX=2.4,STZ=C.d-2.95-2.2;
STAIRS.push({ax:0,a:8.6,b:18.2,c:STZ,w:1.05},{ax:0,a:-8.6,b:-18.2,c:STZ,w:1.05},{ax:1,a:3,b:-6.6,c:23.05,w:1.05},{ax:1,a:3,b:-6.6,c:-23.05,w:1.05});
// the stone teeth on the walls. The models have narrow, low ones close together: most of them go, two on every stretch grow taller than a man, and the gaps between them are wide. None stands over the gate: who comes to it must be seen from the whole gatehouse
export const TOOTH=2.12,TX=2.35;const GT=[[-8,.7,1],[-7.55,2.25],[-6.35,3.3,1],[-4.8,3.5],[-3.35,2.8],[-2.45,1.5],[-1.72,1.4],[0,1.4],[1.72,1.4],[2.4,.7],[2.85,2.25],[4.05,3.3],[5.6,3.5],[7.05,2.8,1],[7.95,1.5]],CT=[[-2.85,2.3,1],[-1.55,3.3],[0,3.7,1],[1.55,3.3],[2.85,2.3,1],[3.55,.8],[3.55,-.8,1],[2.85,-2.3]];
// moves one point of a wall model (its own metres) that belongs to a tooth; false: it belongs to none. c: the middle of the stone the point is part of, where it is known
export function tooth(k,v,c){const[x,y,z]=v;if(y<5.8||y>7.45)return false;const up=(h)=>y>6.5?6.06+(y-6.06)*h:y;
  if(k==='wall'){if(z<.93||z>1.78||Math.abs(x)>3.78||y>6.02&&y<6.5)return false;const i=Math.round(x/1.6);if(Math.abs(x-i*1.6)>.56)return false;if(i&1||!i){v[1]=5.8;return true}v[0]=i*TX/2+(x-i*1.6);v[1]=up(TOOTH/1.1);return true}
  if(!c){/* the far models melt neighbours together: all their teeth just grow */if(y<6.5||Math.abs(x)<5.5&&k==='gateh')return false;v[1]=up(TOOTH/1.2);return true}
  if(y>6.02&&y<6.5&&k==='gateh')return false;let b=null,bd=.5;for(const t of k==='gateh'?GT:CT){const d=Math.hypot(c[0]-t[0],c[1]-t[1]);if(d<bd){bd=d;b=t}}if(!b||y<6.5&&b[2])return false;v[1]=b[2]?up(TOOTH/1.24):y<6.5?y:6.1;return true}
// the same teeth for arrows: {x,z,a,b: half sizes, r: or a round one, seg}
export const TEETH=[];
for(const s of SEGS)for(const i of[-1,1]){const o=i*TX;TEETH.push(s.ax?{x:s.x+s.nx*1.35,z:s.z+o,a:.36,b:.54,seg:s.i}:{x:s.x+o,z:s.z+s.nz*1.35,a:.54,b:.36,seg:s.i})}
for(const t of GT)if(t[2])TEETH.push({x:t[0],z:C.d+t[1],r:.6});for(const[i,j]of[[-1,1],[1,1]])for(const t of CT)if(t[2]){const[x,z]=i>0?[t[0],t[1]]:[-t[1],t[0]];TEETH.push({x:i*C.w+x,z:j*C.d+z,r:.6})}
export function toothAt(x,y,z){return z>MID?there(()=>toothC(-x,y,E-z)):toothC(x,y,z)}
function toothC(x,y,z){if(y<WK||y>WK+TOOTH)return false;for(const t of TEETH){const a=x-t.x,b=z-t.z;if(a>1||a<-1||b>1||b<-1||t.seg!==undefined&&!cu[t.seg])continue;if(t.r?a*a+b*b<t.r*t.r:Math.abs(a)<t.a&&Math.abs(b)<t.b)return true}return false}
export const inside=(x,z,m=0)=>Math.abs(x)<C.w+m&&Math.abs(z)<C.d+m;
// which wall stretches still stand; the simulation owns the values
export const up=SEGS.map(()=>1);export const ups={gate:1};
// the same for the other castle; `cu` and `cg` are those of the castle being asked about right now
const UP2=SEGS.map(()=>1);export const ups2={gate:1};let cu=up,cg=ups;
const there=(f)=>{cu=UP2;cg=ups2;const r=f();cu=up;cg=ups;return r};
// a body in the other castle is turned into this one, treated as if it stood here, and turned back
export const flip=u=>{u.x=-u.x;u.z=E-u.z;u.vx=-u.vx;u.vz=-u.vz};
export function asHere(u,f){if(u.z<=MID)return f(u);cu=UP2;cg=ups2;flip(u);const r=f(u);flip(u);cu=up;cg=ups;return r}
export const isUp=i=>cu[i],gateUp=()=>cg.gate;
// the ring of the wall walk: is there a floor at 6 m here?
function walkC(x,z){const a=Math.abs(x),b=Math.abs(z);if(a>C.w+4||b>C.d+4)return false;
  if(Math.hypot(a-C.w,b-C.d)<3.5)return true;if(z>0&&Math.hypot(a-5.2,z-C.d-.7)<2.75)return true;
  if(z>0&&a<7.9&&z>C.d-1.7-WX&&z<C.d+1.35)return true;if(z>0&&z>C.d-1.7-WX&&z<C.d-1.5&&a<24.4&&a>=22.5)return!!cu[x<0?0:3];
  if(b>C.d-1.7-(z>0?WX:0)&&b<C.d+1.35&&a<C.w){for(const s of SEGS)if(!s.ax&&(s.z>0)===(z>0)&&Math.abs(x-s.x)<=4.02&&cu[s.i])return true;return false}
  if(a>C.w-1.7&&a<C.w+1.35&&b<C.d){for(const s of SEGS)if(s.ax&&(s.x>0)===(x>0)&&Math.abs(z-s.z)<=4.02)return!!cu[s.i]}return false}
const stairAt=(x,z)=>{for(const s of STAIRS){const u=s.ax?z:x,v=s.ax?x:z;if(Math.abs(v-s.c)>s.w)continue;const t=(u-s.a)/(s.b-s.a);if(t>=-.02&&t<=1.02)return C.h+6*cl(t,0,1)}return-1e9};
// the floor under feet at height y: the highest one not more than a step above them. step: how high this body can step
export function floorAt(x,z,y,step=.75){const f=landH(x,z);return z>MID?(z<E-27?f:there(()=>floorC(-x,E-z,y,step,f))):floorC(x,z,y,step,f)}
function floorC(x,z,y,step,f){if(Math.abs(x)<32&&Math.abs(z)<27){if(Math.abs(x)<C.w-1&&Math.abs(z)<C.d-1&&f>C.h-1)f=C.h+.02;const s=stairAt(x,z);if(s>f&&s<=y+step)f=s;if(WK<=y+step&&WK>f&&walkC(x,z))f=WK;
    for(const q of SEGS)if(!cu[q.i]){const a=q.ax?z-q.z:x-q.x,b=q.ax?x-q.x:z-q.z;if(Math.abs(a)<4&&Math.abs(b)<3.4){const h=C.h+1.15*(1-Math.abs(b)/3.4);if(h>f)f=h}}}return f}
export const groundH=(x,z)=>floorAt(x,z,-1e3);
// is the straight line between two points free of standing walls?
export function clear(x0,y0,z0,x1,y1,z1){return clearC(x0,y0,z0,x1,y1,z1)&&(z0<MID&&z1<MID||there(()=>clearC(-x0,y0,E-z0,-x1,y1,E-z1)))}
function clearC(x0,y0,z0,x1,y1,z1){const dx=x1-x0,dz=z1-z0;for(const b of BOX){if(b.seg!==undefined&&!cu[b.seg]||b.gate&&!cg.gate)continue;let a=0,c=1;for(const[o,d,l,h]of[[x0,dx,b.x0,b.x1],[z0,dz,b.z0,b.z1]]){if(Math.abs(d)<1e-6){if(o<l||o>h){a=2;break}continue}let t0=(l-o)/d,t1=(h-o)/d;if(t0>t1)[t0,t1]=[t1,t0];if(t0>a)a=t0;if(t1<c)c=t1;if(a>c)break}if(a>c)continue;const t=(a+c)/2,y=y0+(y1-y0)*t;if(y<b.top-.1)return false}return true}
export const COL=[]; // round things {x,z,r,h,top}
export const PLACE=[]; // props {k,x,z,y,yaw,s,team,hid}
export const TREES=[]; // {x,z,s,v,far}
export const DOORS=[];// where men step out of the tents: {x,z}
export const DYN={};// props the game moves, shows and hides, by name
const ROCKH=[1.17,.85,1.10],TOPS={hay:1.7,cart:1.7,barrel:1.3,crate:1.2,brazier:1.6,rack:2,stake:2.6,cata:3.4,tent:4.6,tentbig:6.4,well:2.9,stall:2.7,forge:3};let lk='';
export function populate(){if(PLACE.length)return;const r=rng(77),add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,...o};p.y=(o.abs??landH(x,z))+(o.dy||0);PLACE.push(p);lk=k;return p},col=(x,z,q,h=9,tp)=>{const t=tp??TOPS[lk],c={x,z,r:q,h,...(t?{top:landH(x,z)+t}:{})};COL.push(c);return c};
  const y=C.h,own={team:0,abs:y};
  // the castle itself
  DYN.seg=SEGS.map((s,i)=>({k:s.side?[]:[s.x,...(i%3?[]:[s.x+1.62*Math.sign(s.x)])].map((x,j)=>add('deck',x,s.z,{...own,dy:-j*.02})),w:add('wall',s.x,s.z,{...own,yaw:s.yaw}),r:add('rubble',s.x,s.z,{...own,yaw:s.yaw,hid:1})}));
  DYN.corner=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([a,b])=>{const x=a*C.w,z=b*C.d,yaw=a>0?(b>0?0:Math.PI/2):(b>0?-Math.PI/2:Math.PI);add('corner',x,z,{...own,yaw});return['turret','spire','gallery'].map(k=>add(k,x,z,{...own,yaw,hid:1}))});
  add('gateh',0,C.d,own);for(const s of[-1,1])add('deck',s*3.9,C.d,{...own,dy:-.01});DYN.leaf=[-1,1].map(s=>add('leaf',s*2.48,C.d-.35,{abs:y,yaw:s>0?Math.PI:0}));
  for(const s of STAIRS){const m=(s.a+s.b)/2;s.ax?add('stairs',s.c,m,{abs:y,yaw:s.a>s.b?Math.PI/2:-Math.PI/2}):add('stairs',m,s.c,{abs:y,yaw:s.b>s.a?0:Math.PI})}
  add('keep',0,-14.5,own);add('beacon',FIRE.x,FIRE.z,own);COL.push({x:FIRE.x,z:FIRE.z,r:2.5,h:9,top:y+4.5,ar:1.75,ay:y+1.1});
  const put=(k,x,z,o={},q=0,h=1.6)=>{const p=add(k,x,z,{abs:y,...o});if(q)COL.push({x,z,r:q,h:3,top:y+h});return p};
  for(const s of[-1,1]){put('brazier',s*4.4,15.6,{},.5);put('stand',s*5.2,-7.6,{team:0},.3,5);put('brazier',s*4.6,-8.4,{},.5);put('brazier',s*21.3,-16.4,{},.5);add('brazier',s*C.w,C.d+0,{abs:WK,dy:.02,s:.8,lamp:1});add('brazier',s*C.w,-C.d,{abs:WK,dy:.02,s:.8,lamp:1});add('brazier',s*7,C.d+2.2,{abs:WK,dy:.02,s:.7,lamp:1})}
  put('well',-7.5,-5.2,{},1.25,2.9);put('barrel',12.6,-16.8,{},.45);put('barrel',13.4,-17.2);put('crate',12.4,-15.4,{yaw:.4},.7);put('hay',-13.4,-17,{yaw:.3},.9);put('cart',20.6,.8,{yaw:.2},1.2);put('rack',9.6,-7.4,{yaw:-.3},.8);put('barrel',-21.6,9.6,{},.45);put('crate',-21.4,11.0,{yaw:.2},.7);
  // the hero's catapult always stands ready
  DYN.hero=put('cata',9.5,7.6,{yaw:0},1.7,3.4);DYN.heroArm=put('cataarm',9.5,7.6,{yaw:0,dy:1.35});
  const c0=COL.length;// what stands in every castle from the start
  // what can be built
  DYN.mango=put('cata',-9.5,7.6,{yaw:0,hid:1});DYN.mangoArm=put('cataarm',-9.5,7.6,{yaw:0,dy:1.35,hid:1});DYN.mangoC={x:-9.5,z:7.6,r:0,h:3,top:y+3.4};COL.push(DYN.mangoC);
  const house=(k,v,x,z,yaw,o={})=>({p:add(k,x,z,{yaw,abs:o.abs??landH(x,z)-.05,hid:1,team:0}),cols:(v===1?[-1.7,0,1.7]:[-2.4,-.8,.8,2.4]).map(a=>{const c={x:x+a*Math.cos(yaw),z:z-a*Math.sin(yaw),r:0,R:2.55,h:9,top:(o.abs??landH(x,z))+6.5};COL.push(c);return c})});
  DYN.barracks=house('house1',1,-17.4,-6.4,Math.PI/2,{abs:y});DYN.barrRacks=[put('rack',-13.6,-9.8,{yaw:1.4,hid:1}),put('rack',-13.6,-3.2,{yaw:1.7,hid:1})];
  DYN.smith=[put('forge',17.6,-6.6,{yaw:-Math.PI/2,hid:1}),put('rack',14.6,-10.2,{yaw:-1.4,hid:1})];DYN.smithC={x:18.2,z:-6.6,r:0,R:2.4,h:3,top:y+3};COL.push(DYN.smithC);
  DYN.market=[put('stall',16.8,11.2,{yaw:Math.PI*.9,team:0,hid:1}),put('stall',12.6,12.4,{yaw:Math.PI*1.05,team:0,hid:1}),put('stall',19.6,7.6,{yaw:-Math.PI*.6,team:0,hid:1})];DYN.marketC=DYN.market.map(p=>{const c={x:p.x,z:p.z,r:0,R:1.4,h:3,top:y+2.7};COL.push(c);return c});
  DYN.plot={};DYN.farm=FARM.map(([x,z],i)=>{const m=i===2,q=m?null:house('house2',2,x,z,i?-2.6:2.5),e=m?null:add('house0',x+(i?7.6:-7.6),z+1.5,{yaw:i?-2.9:2.9,team:0,hid:1});
    return m?{x,z,L1:[add('mill',x,z,{yaw:-2.5,hid:1})],bl:add('blades',x,z,{yaw:-2.5,hid:1}),L2:[add('hay',x-5,z+3,{yaw:.4,hid:1}),add('hay',x-6,z+1,{yaw:1.5,hid:1}),add('cart',x-1,z-6.2,{yaw:1.2,hid:1})],cols:[(()=>{const c={x,z,r:0,R:3.3,h:9,top:landH(x,z)+9};COL.push(c);return c})()],ruin:add('ruin',x,z,{yaw:.4,hid:1})}:{x,z,L1:[q.p],L2:[e,add('hay',x+(i?4:-4.2),z-5,{yaw:.7,hid:1})],cols:q.cols,ruin:add('ruin',x,z,{yaw:i?-2.6:2.5,hid:1})}});
  DYN.gbow=[add('ballista',0,C.d-.1,{abs:WK}),add('ballistah',0,C.d-.1,{abs:WK,dy:1.36})];DYN.ballista=[-1,1].map(s=>[add('ballista',s*5.2,C.d+.6,{abs:WK,hid:1}),add('ballistah',s*5.2,C.d+.6,{abs:WK,dy:1.36,hid:1})]);DYN.pot=[-1,1].map(s=>add('cauldron',s*2.75,C.d+.9,{abs:WK,dy:.02,hid:1}));
  DYN.stakes=[];for(const s of SEGS)if(s.side<3)for(const a of[-2,2]){const x=s.x+s.nx*4.6+(s.ax?0:a),z=s.z+s.nz*4.6+(s.ax?a:0);DYN.stakes.push(add('stake',x,z,{yaw:s.yaw,rx:.55,s:.72,hid:1,seg:s.i}))}
  // the enemy's gear, kept out of sight until it is needed
  const pool=(k,n,o={})=>Array.from({length:n},()=>add(k,0,300,{abs:-50,hid:1,dyn:1,...o}));
  DYN.ram=pool('ram',2,{team:1});DYN.ramlog=pool('ramlog',2);DYN.stower=pool('stower',3,{team:1});DYN.bridge=pool('bridge',3);DYN.ecata=pool('cata',3);DYN.earm=pool('cataarm',3);DYN.ladder=pool('ladder',12);DYN.keg=pool('barrel',10,{s:.75});DYN.stone=pool('rock0',10);DYN.std=pool('stand',8,{team:1});
  // the other castle: everything of this one that never moves, turned round, in the enemy's colours
  {const cols=COL.slice(0,c0),KEEP=new Set(['deck','wall','corner','gateh','stairs','keep','beacon','brazier','stand','well','barrel','crate','hay','cart','rack','ballista','ballistah']),n=PLACE.length,put=(k,x,z,o)=>{const p={k,x:-x,z:E-z,yaw:0,s:1,...o,team:1};p.y=o.y;PLACE.push(p);return p};
    for(let i=0;i<n;i++){const p=PLACE[i];if(p.dyn||p.hid||!KEEP.has(p.k)||Math.abs(p.x)>33||Math.abs(p.z)>27||p.s===.75)continue;const q=put(p.k,p.x,p.z,{yaw:p.yaw+Math.PI,s:p.s,y:p.y,lamp:p.lamp,foe:p.k==='brazier'?1:undefined});if(p.k==='ballistah')DYN.gbow2=q}
    DYN.leaf2=[-1,1].map(s=>put('leaf',s*2.48,C.d-.35,{y,yaw:(s>0?Math.PI:0)+Math.PI}));
    for(const[a,b]of[[-1,1],[1,1],[-1,-1],[1,-1]]){const yaw=(a>0?(b>0?0:Math.PI/2):(b>0?-Math.PI/2:Math.PI))+Math.PI;for(const k of b>0?['gallery']:['spire'])put(k,a*C.w,b*C.d,{y,yaw})}
    for(const c of cols)if(c.r&&Math.abs(c.x)<27&&Math.abs(c.z)<22&&!(Math.abs(c.x-9.5)<.1&&c.z===7.6))COL.push({...c,x:-c.x,z:E-c.z})}
  // tents on both sides of each castle: whoever does not come through the gate comes out of these
  for(const[x,z,b]of[[38,20,0],[47,15,1],[41,8,0]])for(const s of[-1,1])for(const t of[0,1]){const X=x*s,Z=t?E-z:z,yaw=Math.atan2(X*.6,Z-MID)+Math.PI;add(b?'tentbig':'tent',X,Z,{yaw,team:t,s:b?.85:.95});col(X,Z,b?3.6:2.5);if(!b||1)DOORS.push({x:X+Math.sin(yaw)*(b?4.4:3.1),z:Z+Math.cos(yaw)*(b?4.4:3.1),t})}
  for(const s of[-1,1])for(const t of[0,1]){const X=33.5*s,Z=t?E-25:25;add('brazier',X,Z,{lamp:1,foe:t});col(X,Z,.5)}
  DOORS.push({x:0,z:C.d+1.5,t:0,gate:1},{x:0,z:C.d+1.5,t:0,gate:1},{x:0,z:E-C.d-1.5,t:1,gate:1},{x:0,z:E-C.d-1.5,t:1,gate:1},{x:0,z:E-C.d-1.5,t:1,gate:1});
  // old giants' things left on the field
  add('titanhelm',-62,-8,{yaw:1.1,dy:-1.2});col(-62,-8,4.6);add('titansword',66,46,{yaw:-.5,dy:-.5});col(66,46,1.5);for(let i=0;i<5;i++){const a=i/5*6.283+.4,x=66+Math.cos(a)*9.5,z=46+Math.sin(a)*9.5;if(landH(x,z)<0)continue;const m=add('mega'+(i%2),x,z,{yaw:-a+1.57+r()*.3,s:.8+r()*.4,dy:-.4});col(x,z,.8,9,(i%2?2.6:3.6)*m.s-.4)}
  for(const[x,z,yw,n]of[[-70,47,.2,3],[72,38,-.3,3],[-77,66,1.3,2]])for(let i=0;i<n;i++)add('fence',x+Math.cos(yw)*3.6*i,z-Math.sin(yw)*3.6*i,{yaw:yw});
  // nothing grows or stands between the walls and the place where the army gathers
  const free=(x,z,m)=>{if(yard(x,z)<13+m||yard(x,E-z)<13+m)return false;if(Math.abs(x)<62&&z>4&&z<E-4)return false;if(at(RD,x,z)>.02||at(WH,x,z)>.05||streamD(x,z)<9)return false;for(const p of PLACE)if(!p.dyn&&Math.abs(p.x-x)<4+m&&Math.abs(p.z-z)<4+m)return false;return true};
  for(let i=0,k=0;i<26&&k<900;k++){const x=(r()*2-1)*PX,z=ZA+r()*(ZB-ZA);if(!free(x,z,1))continue;const v=r()*3|0,q=.8+r()*1.5;add('rock'+v,x,z,{yaw:r()*6.28,s:q,dy:-.25*q});col(x,z,1.15*q,1.6*q,(ROCKH[v]-.25)*q);i++}
  for(let i=0;i<40;i++){const x=(r()*2-1)*150,z0=streamZ(x),z=z0+(r()<.5?-1:1)*(5.4+r()*2.6),q=.4+r()*.9,v=r()*3|0;add('rock'+v,x,z,{yaw:r()*6.28,s:q,dy:-.15});if(q>.6)col(x,z,.9*q,1.4*q,ROCKH[v]*q-.15)}
  const tree=(x,z,q,v=r()*3|0)=>{TREES.push({x,z,s:q,v,y:landH(x,z)});col(x,z,.55*q)};
  for(const[x,z,q]of[[-40,30,1.9],[52,18,2.1],[-66,30,2.0],[24,84,2.2]])if(free(x,z,0)){TREES.push({x,z,s:q,v:3,y:landH(x,z)});col(x,z,.6*q)}
  for(let i=0,k=0;i<96&&k<7000;k++){const x=(r()*2-1)*(PX-2),z=ZA+r()*(ZB-ZA-2),d=noise(x*.034+40,z*.034)+.35*noise(x*.09,z*.09+9);if(d<.26&&r()>.03)continue;if(!free(x,z,2)||TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.6))continue;tree(x,z,.85+r()*.6);i++}
  for(let i=0,k=0;i<430&&k<9000;k++){const x=(r()*2-1)*200,z=(r()*2-1)*200,e=Math.max(Math.abs(x)-PX,z-ZB,-66-z);if(e<2||streamD(x,z)<8)continue;if(r()>ss(70,0,e)*.85+.15)continue;if(TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.6))continue;TREES.push({x,z,s:.9+r()*.8,v:r()*3|0,y:landH(x,z)-.2,far:e>16?1:0});i++}
}
