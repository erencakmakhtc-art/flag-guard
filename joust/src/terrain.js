// The lands of the tournament as plain data: heights, masks, solids, where every thing stands. Nothing here draws.
// Every land is an open round field of the same size (R) with soft hills to leap from, a few ramps, and its own weather and landmarks.
export const S=256,N=512,CELL=S/N,R=92;
const cl=(x,a,b)=>x<a?a:x>b?b:x,PI=Math.PI;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
// sky: a name in SKIES; g: meadow colours (light, dark, dry, shade); d: bare earth; r: rock; leaf: crowns; far: the hills round it
export const LANDS=[
  {id:'fair',sky:'morning',seed:3,hills:9,hh:[1.6,3.2],a:[1.0,.34],g:[0x6f9a2c,0x9fb23c,0xb5a645,0x4c7526],d:0xa8865a,rk:0x8f8a80,leaf:[0x5d8a26,0x8fae32,0xc98a2a],far:[0x54793a,0x8a9aa0],wheat:0,snow:0,ramps:4},
  {id:'farm',sky:'sunset',seed:14,hills:8,hh:[1.5,3.0],a:[1.1,.30],g:[0xb89a3c,0xd2b04a,0xc8a050,0x8a7a30],d:0x9a7048,rk:0x8c8074,leaf:[0xb5691f,0xd08a24,0xa33f1c],far:[0x8a7434,0x9a8a90],wheat:1,snow:0,ramps:4},
  {id:'canyon',sky:'noon',seed:27,hills:7,hh:[1.8,3.6],a:[1.0,.34],g:[0xa8813e,0xbd9550,0xc28a4c,0x86682f],d:0xc07a48,rk:0xb25f38,leaf:[0x7a8a34,0x96983c,0x6a7a30],far:[0xb8683c,0xb89888],wheat:0,snow:0,ramps:5,bare:.55,mesa:1},
  {id:'frost',sky:'frost',seed:41,hills:8,hh:[1.6,3.2],a:[1.1,.34],g:[0x7d8c6a,0x98a184,0xa09a80,0x5f7058],d:0x8d7f70,rk:0x86909c,leaf:[0x3c5a44,0x4c6a50,0x5a7460],far:[0x8fa4b4,0xc8d8e8],wheat:0,snow:1,ramps:4,ice:24},
  {id:'moor',sky:'dusk',seed:58,hills:10,hh:[1.8,3.8],a:[1.3,.40],g:[0x6c7a3a,0x8c7a8a,0xa27a9a,0x4c5a30],d:0x6a5a4c,rk:0x787880,leaf:[0x46662e,0x5c7a34,0x7a5a6a],far:[0x5a6450,0x8a8aa0],wheat:0,snow:0,ramps:4,heath:1},
  {id:'night',sky:'night',seed:66,hills:8,hh:[1.5,3.0],a:[1.0,.34],g:[0x6a9a40,0x86a848,0x94a050,0x44722c],d:0x9a805c,rk:0x8c8c96,leaf:[0x4f8a34,0x78a83a,0x6a8a3a],far:[0x3a5a4a,0x6a7aa0],wheat:0,snow:0,ramps:5}];
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),RD=new Float32Array(N*N),AO=new Float32Array(N*N);
export let L=LANDS[0];export let KNOLL=[],RAMP=[];export const ICE={r:0};
// ---- solids: posts {x,z,r,y1} only; the fence round the field is a rule of its own
export const SOL=[],PLACE=[],TREES=[],SPAWN=[],CROWD=[];
// places to get up on: flat heads {x,z,r,y1}; each of them is a solid too, so from the side it is a wall. And tents, whose roofs throw everybody up again
export const PERCH=[],TENT=[];
function raw(x,z){const s=L.seed,rr=Math.hypot(x,z);let h=L.a[0]*(1.0+1.0*noise(x*.017+s,z*.017+s*.7))+L.a[1]*noise(x*.05+s,z*.05)+.07*noise(x*.19,z*.19);
  for(const[a,b,q,r]of KNOLL){const d=((x-a)**2+(z-b)**2)/(r*r);if(d<4)h+=q*Math.exp(-d*1.6)*(1-d/4)}
  if(L.ice){const d=rr+2.2*noise(x*.09,z*.09);h+=(.35-h)*(1-ss(L.ice,L.ice+12,d))}
  // outside the fence the land rises, so the field lies in a wide bowl
  if(L.mesa){const e=rr+5*noise(x*.035+4,z*.035)+2.2*noise(x*.11,z*.11);h+=9.5*ss(100,104.5,e)+6.5*ss(111,115,e)}else h+=(5.5+3.5*noise(x*.03+9,z*.03))*ss(97,128,rr);
  const t=ss(84,90,rr)*ss(99,95,rr);h+=(1.1+.5*noise(x*.02,z*.02)-h)*t*.75;
  // ramps: a smooth rise and a sharp edge to fly from
  for(const p of RAMP){const dx=x-p.x,dz=z-p.z,u=dx*p.sx+dz*p.cz,w=Math.abs(dx*p.cz-dz*p.sx);if(u<-1||u>p.l+.45||w>p.w+1.2)continue;const k=ss(p.w+1.1,p.w-.1,w),q=p.h*(u<0?0:u>p.l?cl(1-(u-p.l)/.45,0,1):Math.pow(u/p.l,1.35));h=Math.max(h,h+(p.y+q-h)*k*ss(-1,.6,u))}
  return h}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const groundH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z);
// what carries somebody who is at height y: the ground, or the head of whatever he stands on
export const topH=(x,z,y)=>{let h=groundH(x,z);for(const p of PERCH){if(y<p.y1-.6||p.y1<h)continue;const a=x-p.x,b=z-p.z;if(a*a+b*b<p.r*p.r)h=p.y1}return h};
// the place he stands on, or flies over at less than four metres
export const perchAt=(x,z,y)=>{for(const p of PERCH){const a=x-p.x,b=z-p.z;if(a*a+b*b<p.r*p.r&&y>p.y1-.6&&y<p.y1+4)return p}return null};
// the roof of a round tent at r metres from its pole
const ROOF=[[3.95,2.62],[2.6,3.5],[1.3,4.75],[.35,6.1],[0,6.9]];export const roofH=r=>{for(let i=1;i<ROOF.length;i++)if(r>=ROOF[i][0]){const[a,b]=ROOF[i-1],[c,d]=ROOF[i];return d+(b-d)*cl((r-c)/(a-c),0,1)}return 6.9};
export function slopeN(x,z,o){const e=.5,a=groundH(x+e,z)-groundH(x-e,z),b=groundH(x,z+e)-groundH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
export const iceAt=(x,z)=>L.ice?1-ss(L.ice-1,L.ice+1.5,Math.hypot(x,z)+2.2*noise(x*.09,z*.09)):0;
const post=(x,z,r,y1,m='wood')=>{const s={x,z,r,y1,m};SOL.push(s);return s};
export function build(i){L=LANDS[i];SOL.length=PLACE.length=TREES.length=SPAWN.length=CROWD.length=PERCH.length=TENT.length=0;KNOLL=[];RAMP=[];const r=rng(L.seed*97+5);
  // hills, well apart from each other
  for(let k=0;k<4000&&KNOLL.length<L.hills;k++){const a=r()*6.283,d=Math.sqrt(r())*74,x=Math.sin(a)*d,z=Math.cos(a)*d,q=13+r()*8;if(L.ice&&d<L.ice+18)continue;if(KNOLL.some(n=>Math.hypot(n[0]-x,n[1]-z)<(n[3]+q)*.92))continue;KNOLL.push([x,z,L.hh[0]+(L.hh[1]-L.hh[0])*r(),q])}
  const base=(x,z)=>raw(x,z);const R0=[];for(let k=0;k<4000&&R0.length<L.ramps;k++){const a=(R0.length+.5*r())/L.ramps*6.283+.4,d=(L.ice?40:26)+r()*36,x=Math.sin(a)*d,z=Math.cos(a)*d;if(KNOLL.some(n=>Math.hypot(n[0]-x,n[1]-z)<n[3]*.72))continue;const yaw=a+PI/2*(r()<.5?1:-1)+(r()-.5)*.9,l=8.5,sx=Math.sin(yaw),cz=Math.cos(yaw);R0.push({x,z,yaw,sx,cz,l,w:3.1,h:2.3+r()*.5,y:Math.min(base(x,z),base(x+sx*l,z+cz*l))})}RAMP=R0;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)H[j*N+i]=raw((i+.5)*CELL-S/2,(j+.5)*CELL-S/2);
  place(r);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i,a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL),rr=Math.hypot(x,z);
    // the track inside the fence, and a worn cross through the middle
    let p=ss(3.6,1.2,Math.abs(rr-88.5)+1.3*noise(x*.13,z*.13))*.9;const c=Math.min(Math.abs(x*.94+z*.34+6*noise(z*.02,3)),Math.abs(z*.94-x*.34+6*noise(x*.02,7)));if(!L.ice)p=Math.max(p,ss(2.6,.5,c+1.4*noise(x*.16,z*.16)+.5*noise(x*.7,z*.7))*ss(92,80,rr)*.8);
    for(const q of RAMP){const dx=x-q.x,dz=z-q.z,u=dx*q.sx+dz*q.cz,w=Math.abs(dx*q.cz-dz*q.sx);if(u>-2&&u<q.l+1&&w<q.w+1.4)p=Math.max(p,ss(q.w+1.4,q.w,w)*ss(-2,0,u))}
    let g=1-p;g*=ss(1.0,.7,sl+.2*noise(x*.2,z*.2));if(L.bare)g*=1-L.bare*ss(.30,.62,.5+.5*noise(x*.06+7,z*.06));if(L.ice)g*=1-iceAt(x,z);GM[k]=cl(g,0,1);RD[k]=p}
  contact()}
function place(r){const g=(x,z)=>groundH(x,z),add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,tint:0,...o};p.y=(o.y??g(x,z))+(o.dy||0);PLACE.push(p);return p};const free=(x,z,m)=>{for(const s of SOL)if(Math.hypot(x-s.x,z-s.z)<s.r+m)return false;for(const q of RAMP){const dx=x-q.x,dz=z-q.z,u=dx*q.sx+dz*q.cz,w=Math.abs(dx*q.cz-dz*q.sx);if(u>-16&&u<q.l+18&&w<q.w+m+1)return false}return true};
  // where the riders begin: a wide ring looking at the middle
  for(let i=0;i<20;i++){const a=i/20*6.283;SPAWN.push([Math.sin(a)*66,Math.cos(a)*66,a+PI])}
  // the fence, with its gate in the north
  const nr=Math.round(2*PI*(R+.7)/4.02);for(let i=0;i<nr;i++){const a=(i+.5)/nr*2*PI;if(Math.abs(a-PI)<.075)continue;const x=Math.sin(a)*(R+.7),z=Math.cos(a)*(R+.7);add('rail',x,z,{yaw:a+PI,team:[0,15,1,15,2,15,3,15][i>>1&7]})}
  add('gateW',0,-(R+1.4),{yaw:0,team:0,y:g(0,-R-1.4)-.3});
  const ring=(a,d)=>[Math.sin(a)*d,Math.cos(a)*d];
  // stands with their people, pavilions behind, banners all round
  const ST=[.62,2.35,4.02,5.62];ST.forEach((a,k)=>{const[x,z]=ring(a,R+5.2),y=g(...ring(a,R+3.5))-.15;add('stand',x,z,{yaw:a+PI,team:[1,3,2,4][k],y});const c=Math.cos(a+PI),s=Math.sin(a+PI);for(let i=0;i<5;i++)for(let j=0;j<16;j++){if(r()<.13)continue;const u=-6.9+j*.92+(r()-.5)*.25,v=-i*1.05-.05;CROWD.push([x+c*u+s*v,y+.97+i*.62,z-s*u+c*v,a+PI+(r()-.5)*.5,r()*15|0,r()])}});
  for(let i=0;i<30;i++){const a=(i+.5)/30*2*PI;if(ST.some(s=>Math.abs(((a-s+PI*3)%(2*PI))-PI)<.13)||Math.abs(a-PI)<.10)continue;const[x,z]=ring(a,R+2.0);add('pole',x,z,{yaw:a+PI,team:i%9})}
  const near=(a,w)=>ST.some(s=>Math.abs(((a-s+PI*3)%(2*PI))-PI)<w)||Math.abs(a-PI)<.13;
  for(let i=0,k=0;i<15&&k<400;k++){const a=r()*6.283,d=R+10+r()*11;if(near(a,.17))continue;const[x,z]=ring(a,d);if(PLACE.some(p=>p.k[0]==='t'&&Math.hypot(p.x-x,p.z-z)<10.5))continue;add(i%5<2?'tentR':'tentS',x,z,{yaw:a+PI+(r()-.5)*.6,team:i%9,s:.95+r()*.2,dy:-.25});i++}
  for(let i=0;i<(L.sky==='night'?7:5);i++){const a=i*1.31+.5,d=120+((i*37)%5)*42;const[x,z]=ring(a,d);PLACE.push({k:'balloon',x,z,y:46+((i*23)%4)*13,yaw:i,s:.9+(i%3)*.25,team:[0,2,1,4,5,6,3][i],tint:i*.137})}
  for(const q of RAMP)PLACE.push({k:'lip',x:q.x+q.sx*(q.l-.05),z:q.z+q.cz*(q.l-.05),y:q.y+q.h+.02,yaw:q.yaw,s:.98,team:0,tint:0});
  // what one can get up on: a stage in the middle of the field, three more round it, and two tents to bounce off. Not in front of where the riders begin
  {const q=rng(L.seed*53+9),start=[0,1,2].map(i=>[Math.sin(i*2*PI/3)*43,Math.cos(i*2*PI/3)*43]),flat=(x,z,w)=>{let a=1e9,b=-1e9;for(let i=0;i<12;i++){const t=i/12*6.283,h=g(x+Math.sin(t)*w,z+Math.cos(t)*w);a=Math.min(a,h);b=Math.max(b,h)}return b-a},H1={podium:2.77,rick:2.90,slab:2.90},R1={podium:4.55,rick:4.25,slab:4.45};
    const up=(k,x,z,s,i)=>{const y=g(x,z);add(k,x,z,{yaw:q()*6.28,s,team:[1,3,2,4,5][i%5]});const t=post(x,z,R1[k]*s,y+H1[k]*s,k==='slab'?'rock':k==='rick'?'hay':'wood');t.top=1;PERCH.push(t)};
    up('podium',0,0,1.12,0);const KS={fair:['podium','rick','slab'],farm:['rick','podium','rick'],canyon:['slab','slab','podium'],frost:['slab','podium','slab'],moor:['slab','podium','slab'],night:['podium','rick','slab']}[L.id],far=(x,z,m,w)=>!start.some(s=>Math.hypot(s[0]-x,s[1]-z)<14)&&!SOL.some(s=>Math.hypot(s.x-x,s.z-z)<s.r+m)&&!SPAWN.some(s=>Math.hypot(s[0]-x,s[1]-z)<w+7)&&!RAMP.some(p=>Math.hypot(p.x+p.sx*4-x,p.z+p.cz*4-z)<w+11)&&!(L.id==='moor'&&Math.abs(Math.hypot(x,z)-31)<w+4);
    KS.forEach((k,i)=>{let b=null,bs=-1e9;for(let n=0;n<260;n++){const a=(i+.5)/3*2*PI+(q()-.5)*1.5,d=(L.ice?40:24)+q()*(L.ice?20:32),x=Math.sin(a)*d,z=Math.cos(a)*d;if(!far(x,z,18,5))continue;const s=-flat(x,z,4.6)*3-Math.abs(d-36)*.03+q();if(s>bs){bs=s;b=[x,z]}}if(b)up(k,...b,1,i+1)});
    for(let i=0;i<2;i++){let b=null,bs=-1e9;for(let n=0;n<260;n++){const a=(i+.15)/2*2*PI+(q()-.5)*2.2,d=(L.ice?38:30)+q()*30,x=Math.sin(a)*d,z=Math.cos(a)*d;if(!far(x,z,13,5))continue;const s=-flat(x,z,4)*3+q();if(s>bs){bs=s;b=[x,z]}}if(!b)continue;const[x,z]=b,y=g(x,z);add('tentR',x,z,{yaw:q()*6.28,team:[2,4][i],s:1,dy:-.15});const t=post(x,z,3.55,y+2.5,'wood');t.tent=1;t.y0=y-.15;TENT.push(t)}}
  // each land's own things
  const some=(n,d0,d1,m,f)=>{for(let i=0,k=0;i<n&&k<4000;k++){const a=r()*6.283,d=d0+Math.sqrt(r())*(d1-d0),[x,z]=ring(a,d);if(!free(x,z,m)||SPAWN.some(s=>Math.hypot(s[0]-x,s[1]-z)<7.5))continue;f(x,z,i);i++}};
  if(L.id==='farm'){some(7,16,80,7,(x,z,i)=>{add('bales',x,z,{yaw:r()*6.28});post(x,z,1.75,g(x,z)+3,'hay')});some(5,20,82,5,(x,z)=>{add('pumpk',x,z,{yaw:r()*6.28,s:1.1});post(x,z,1.15,g(x,z)+1.2,'hay')});for(const a of[1.35,4.75]){const[x,z]=ring(a,R+17),y=g(x,z)-.3;add('mill',x,z,{yaw:a+PI,y});PLACE.push({k:'blades',x:x-Math.sin(a)*3.1,z:z-Math.cos(a)*3.1,y:y+8.1,yaw:a+PI,s:1,team:15,tint:0})}}
  if(L.id==='canyon'){some(12,16,84,4,(x,z)=>{const q=.85+r()*.4;add('cactus',x,z,{yaw:r()*6.28,s:q});post(x,z,.42*q,g(x,z)+3.5*q,'hay')});some(4,30,72,9,(x,z)=>{const q=.62+r()*.25;add('mesa',x,z,{yaw:r()*6.28,s:q,dy:-.4});post(x,z,4.1*q,g(x,z)+9*q,'rock')})}
  if(L.id==='frost'){some(5,34,82,5,(x,z)=>{add('snowman',x,z,{yaw:r()*6.28,team:r()*9|0});post(x,z,.85,g(x,z)+3,'snow')});some(6,36,84,6,(x,z)=>{const q=.8+r()*.5;add('shard',x,z,{yaw:r()*6.28,s:q,dy:-.2});post(x,z,1.25*q,g(x,z)+4*q,'ice')})}
  if(L.id==='moor'){/* the ring is wide, so that the middle stays open to ride in */for(let i=0;i<8;i++){const[x,z]=ring(i/8*6.283+.2,31);add('mega0',x,z,{yaw:i/8*6.283+.2,s:1.25,dy:-.2});post(x,z,1.2,g(x,z)+4.2,'rock')}some(4,44,84,7,(x,z)=>{add('mega0',x,z,{yaw:r()*6.28,s:.8+r()*.5,dy:-.2});post(x,z,.85,g(x,z)+3,'rock')})}
  if(L.id==='night'||L.id==='moor'){for(let i=0;i<20;i++){const[x,z]=ring((i+.25)/20*6.283,R-3.2);add('lamp',x,z,{yaw:(i+.25)/20*6.283});post(x,z,.16,g(x,z)+3.9)}some(L.id==='night'?10:0,18,74,6,(x,z)=>{add('lamp',x,z,{yaw:r()*6});post(x,z,.16,g(x,z)+3.9)})}
  some(L.id==='canyon'?8:5,20,84,5,(x,z,i)=>{const q=.9+r()*.9;add('rock'+(i%3),x,z,{yaw:r()*6.28,s:q,dy:-.25*q});post(x,z,1.15*q,g(x,z)+1.1*q,'rock')});
  for(let i=0,k=0;i<(L.id==='canyon'?3:L.id==='moor'?7:12)&&k<3000;k++){const a=r()*6.283,d=18+Math.sqrt(r())*66,x=Math.sin(a)*d,z=Math.cos(a)*d;if(!free(x,z,7)||SPAWN.some(s=>Math.hypot(s[0]-x,s[1]-z)<7.5))continue;if(L.ice&&d<L.ice+6)continue;const s=.85+r()*.35;TREES.push({x,z,s,v:r()*3|0,y:g(x,z)-.05});post(x,z,.42*s,g(x,z)+3.2*s).tr=s;i++}
  for(let i=0,k=0;i<(L.mesa?26:130)&&k<9000;k++){const a=r()*6.283,d=101+Math.pow(r(),.8)*22,x=Math.sin(a)*d,z=Math.cos(a)*d;if(Math.max(Math.abs(x),Math.abs(z))>122)continue;if(TREES.some(t=>Math.hypot(t.x-x,t.z-z)<3.4)||PLACE.some(p=>p.k!=='rail'&&p.k!=='balloon'&&Math.hypot(p.x-x,p.z-z)<(p.k==='stand'?9.5:p.k==='pole'?1.5:6))||near(a,.09))continue;const s=.9+r()*.55;TREES.push({x,z,s,v:r()*4|0,y:g(x,z)-.05,far:1});i++}
}
// soft dark round everything that stands on the ground
function contact(){const A=new Float32Array(N*N);for(const s of SOL){const q0=s.r+1.6,i0=Math.max(0,((s.x-q0+S/2)/CELL)|0),i1=Math.min(N-1,((s.x+q0+S/2)/CELL)|0),j0=Math.max(0,((s.z-q0+S/2)/CELL)|0),j1=Math.min(N-1,((s.z+q0+S/2)/CELL)|0);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=Math.hypot((i+.5)*CELL-S/2-s.x,(j+.5)*CELL-S/2-s.z)-s.r,q=ss(1.5,-.2,d)*.6,k=j*N+i;if(q>A[k])A[k]=q}}for(let k=0;k<N*N;k++){AO[k]=1-A[k];if(A[k]>.35)GM[k]*=1-ss(.45,.60,A[k])*.55}}
