// Sculpts the dragons: a smooth distance-field body, turned into triangles, plus horns, claws, spikes and wing skins. Writes data/dragons.z
import fs from 'fs';import {deflateSync} from 'zlib';import {MeshoptSimplifier} from 'meshoptimizer';import {J,BONES,TAILEND,TIPS} from '../src/rig.js';import {mix,sat,smooth} from '../src/noise.js';
const CELL=+(process.env.CELL||.034),V=(n,s='L')=>{const j=J[n]||J[n+s];return[j.x,j.y,j.z]},len=Math.hypot;
const lerp3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
export const KINDS=[
 {id:'ember',bulk:1,snout:1,neck:1,horn:[[.13,1.76,3.55,-.1,.55,-.95,.075,.5],[.2,1.62,3.5,.18,.2,-.75,.05,.3]],spike:[.3,.85,-.55],tail:'spade',claw:1},
 {id:'rime',bulk:.9,snout:1.08,neck:.92,horn:[[.12,1.78,3.6,.02,.5,-1.05,.06,-.25],[.2,1.7,3.5,.28,.3,-.7,.045,-.2],[.25,1.52,3.55,.36,.02,-.55,.035,.0]],spike:[.42,.5,-.25],tail:'shard',claw:1},
 {id:'bramble',bulk:.95,snout:.94,neck:1.05,horn:[[.14,1.76,3.6,.35,.55,-.5,.07,.9],[.16,1.72,3.42,.1,.55,-.65,.055,.9],[.22,1.5,3.5,.4,-.1,-.4,.035,.3]],spike:[.2,1.5,-.3],tail:'leaf',claw:.9},
 {id:'tempest',bulk:.84,snout:1.14,neck:.88,horn:[[.13,1.76,3.52,-.02,.16,-1.35,.065,-.12],[.2,1.64,3.5,.14,.0,-1.0,.045,-.1]],spike:[.34,.42,-.8],tail:'fork',claw:.95},
 {id:'obsidian',bulk:1.17,snout:.96,neck:1.18,horn:[[.17,1.74,3.62,.42,.3,.35,.11,1.3],[.22,1.58,3.45,.42,-.05,-.35,.07,.8],[0,1.6,4.52,0,.3,.05,.06,.2]],spike:[.32,1.25,-.2],tail:'club',claw:1.25},
 {id:'aurum',bulk:1,snout:1.04,neck:1,horn:[[.12,1.78,3.6,.1,.75,-.85,.07,.7],[.18,1.74,3.5,.3,.5,-.75,.055,.6],[.24,1.6,3.48,.38,.18,-.62,.045,.4],[.25,1.46,3.56,.34,-.1,-.45,.032,.2]],spike:[.38,.75,-.5],tail:'fan',claw:1.05}];
// ---- distance field
const rc=(p,a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],L=bx*bx+by*by+bz*bz,t=sat(((p[0]-a[0])*bx+(p[1]-a[1])*by+(p[2]-a[2])*bz)/L);return[len(p[0]-a[0]-bx*t,p[1]-a[1]-by*t,p[2]-a[2]-bz*t)-mix(ra,rb,t),t]};
const el=(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=len(x,y,z),g=len(x/r[0],y/r[1],z/r[2]);return k<1e-6?-Math.min(...r):k*(k-1)/g};
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
function flesh(K){const P=[],b=K.bulk,n=K.neck;const seg=(a,bn,ra,rb,bone,prev,next,k=.16,sy=1)=>P.push({a,b:bn,ra,rb,bone:J[bone].i,prev:J[prev??bone].i,next:J[next??bone].i,k,sy});
 const R=[.5,.385,.31,.25,.2,.155,.12,.092,.07,.045];for(let i=0;i<9;i++)seg(V('tail'+i),i<8?V('tail'+(i+1)):TAILEND,R[i]*(i<2?mix(b,1,i/2):1),R[i+1],'tail'+i,i?'tail'+(i-1):'root',i<8?'tail'+(i+1):undefined,.14);
 seg(V('root'),V('tail0'),.55*b,.5*b,'root',undefined,'tail0',.2);seg(V('root'),V('spine'),.56*b,.6*b,'root','tail0','spine',.2);seg(V('spine'),V('chest'),.6*b,.74*b,'spine','root','chest',.2);seg(V('chest'),V('neck0'),.74*b,.5*n,'chest','spine','neck0',.25);
 seg([0,-.18,.95],[0,-.12,-.2],.6*b,.46*b,'chest',undefined,'spine',.25);
 const Rn=[.48,.38,.325,.285,.26,.25];for(let i=0;i<5;i++)seg(V('neck'+i),i<4?V('neck'+(i+1)):V('head'),Rn[i]*n,Rn[i+1]*n,'neck'+i,i?'neck'+(i-1):'chest',i<4?'neck'+(i+1):'head',.15);
 for(const s of['L','R']){const v=x=>V(x,s),m=s=='L'?1:-1,S=(a,c,ra,rb,bn,pv,nx,k)=>seg(typeof a=='string'?v(a):[a[0]*m,a[1],a[2]],typeof c=='string'?v(c):[c[0]*m,c[1],c[2]],ra,rb,bn+(J[bn]?'':s),pv?pv+(J[pv]?'':s):undefined,nx?nx+(J[nx]?'':s):undefined,k);
  S([.34,.38,.75],'arm',.36*b,.27*b,'chest',undefined,'arm',.3);S('arm','fore',.235*b,.135,'arm','chest','fore',.16);S([.7,.5,.75],[1.35,.66,.5],.14,.1,'arm',undefined,undefined,.18);S('fore','hand',.135,.085,'fore','arm','hand',.08);S('hand',[3.3,.92,1.2],.1,.08,'hand',undefined,undefined,.06);
  S('hip','knee',.36*b,.21*b,'hip','root','knee',.2);S('knee','ankle',.2*b,.105,'knee','hip','ankle',.1);S('ankle','foot',.11,.095,'ankle','knee','foot',.08);
  S('sho','elb',.3*b,.165*b,'sho','chest','elb',.2);S('elb','wri',.165*b,.095,'elb','sho','wri',.1);S('wri','paw',.1,.09,'wri','elb','paw',.08);
  for(const[f,pr]of[['foot','ankle'],['paw','wri']]){const q=v(f);q[0]*=m;for(const[dx,dz]of[[-.17,.36],[0,.44],[.17,.36],[.04,-.22]])S([q[0]+dx*.3,q[1],q[2]],[q[0]+dx,-1.645,q[2]+dz*(f=='paw'?.85:1)],.075,.05,f,pr,undefined,.05)}}
 const ei=x=>J[x].i,sn=K.snout;const E=[];const e=(c,r,bone,k=.1,cut)=>E.push({c,r,bone:ei(bone),k,cut});
 e([0,1.56,3.74],[.27,.25,.36],'head',.16);
 seg([0,1.53,3.95],[0,1.47,3.95+.62*sn],.205,.135,'head',undefined,undefined,.1);seg([0,1.47,3.95+.62*sn],[0,1.455,3.95+.74*sn],.14,.115,'head',undefined,undefined,.06);
 seg([0,1.6,3.95],[0,1.55,3.95+.66*sn],.09,.075,'head',undefined,undefined,.08);
 for(const m of[1,-1]){e([.2*m,1.43,3.72],[.12,.17,.24],'head',.12);seg([.22*m,1.72,3.62],[.155*m,1.665,4.1],.07,.05,'head',undefined,undefined,.06);seg([.1*m,1.53,3.95+.6*sn],[.075*m,1.545,3.95+.75*sn],.05,.05,'head',undefined,undefined,.05);
  seg([.13*m,1.36,3.72],[.085*m,1.265,3.95+.62*sn],.075,.055,'jaw',undefined,undefined,.07);e([.235*m,1.625,4.03],[.075,.065,.095],'head',.03,1);e([.085*m,1.575,3.95+.79*sn],[.03,.025,.045],'head',.02,1)}
 seg([0,1.35,3.8],[0,1.255,3.95+.66*sn],.08,.07,'jaw',undefined,undefined,.12);
 return{P,E}}
function field(F,p,info){let d=9,bestI=null;const c=[];for(const q of F.P){const[v,t]=rc(p,q.a,q.b,q.ra,q.rb);d=smin(d,v,q.k);if(info)c.push([v,q,t])}
 for(const q of F.E){const v=el(p,q.c,q.r);if(q.cut){const h=Math.max(q.k-Math.abs(-v-d),0)/q.k;d=Math.max(d,-v)+h*h*q.k*.25}else{d=smin(d,v,q.k);if(info)c.push([v,q,.5])}}
 // the mouth: a thin wedge between the jaws
 if(p[2]>3.86&&p[1]>1.15&&p[1]<1.6){const z=(p[2]-3.86)/.85,y=1.375-.05*z,w=.012+.03*z;const g=Math.max(Math.abs(p[1]-y)-w,3.86-p[2]);d=Math.max(d,-g)}
 if(info)info.c=c;return d}
const NEI=[];for(let e=0;e<8;e++)NEI.push([e&1,e>>1&1,e>>2&1]);const EDG=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
function mesh(F){const lo=[-3.55,-1.8,-7.5],n=[Math.ceil(7.1/CELL),Math.ceil(3.9/CELL),Math.ceil(12.6/CELL)];const S=1<<21,B=8;const D=new Float32Array((n[0]+1)*(n[1]+1)*(n[2]+1)).fill(1);const id=(x,y,z)=>(z*(n[1]+1)+y)*(n[0]+1)+x;
 const br=B*CELL*.95;const done=[];for(let z=0;z<n[2];z+=B)for(let y=0;y<n[1];y+=B)for(let x=0;x<n[0];x+=B){const c=[lo[0]+(x+B/2)*CELL,lo[1]+(y+B/2)*CELL,lo[2]+(z+B/2)*CELL];const d=field(F,c);if(Math.abs(d)>br*1.25)continue;done.push([x,y,z]);for(let k=0;k<=B;k++)for(let j=0;j<=B;j++)for(let i=0;i<=B;i++){const X=x+i,Y=y+j,Z=z+k;if(X>n[0]||Y>n[1]||Z>n[2])continue;const q=id(X,Y,Z);if(D[q]===1)D[q]=field(F,[lo[0]+X*CELL,lo[1]+Y*CELL,lo[2]+Z*CELL])}}
 const vid=new Map,pos=[],idx=[];const cellv=(x,y,z)=>{const k=id(x,y,z);let v=vid.get(k);if(v!==undefined)return v;let sx=0,sy=0,sz=0,c=0;const d=NEI.map(o=>D[id(x+o[0],y+o[1],z+o[2])]);for(const[a,b]of EDG)if(d[a]<0!=d[b]<0){const t=d[a]/(d[a]-d[b]);sx+=mix(NEI[a][0],NEI[b][0],t);sy+=mix(NEI[a][1],NEI[b][1],t);sz+=mix(NEI[a][2],NEI[b][2],t);c++}v=pos.length/3;pos.push(lo[0]+(x+sx/c)*CELL,lo[1]+(y+sy/c)*CELL,lo[2]+(z+sz/c)*CELL);vid.set(k,v);return v};
 for(const[bx,by,bz]of done)for(let z=bz;z<bz+B;z++)for(let y=by;y<by+B;y++)for(let x=bx;x<bx+B;x++){if(x<1||y<1||z<1||x>=n[0]||y>=n[1]||z>=n[2])continue;const d0=D[id(x,y,z)];
  const q=(d1,a,b,c,d)=>{if(d0<0==d1<0)return;const v=[cellv(...a),cellv(...b),cellv(...c),cellv(...d)];if(d0<0)idx.push(v[0],v[1],v[2],v[0],v[2],v[3]);else idx.push(v[0],v[2],v[1],v[0],v[3],v[2])};
  q(D[id(x+1,y,z)],[x,y-1,z-1],[x,y,z-1],[x,y,z],[x,y-1,z]);q(D[id(x,y+1,z)],[x-1,y,z-1],[x-1,y,z],[x,y,z],[x,y,z-1]);q(D[id(x,y,z+1)],[x-1,y-1,z],[x,y-1,z],[x,y,z],[x-1,y,z])}
 return{pos:new Float32Array(pos),idx:new Uint32Array(idx)}}
// ---- output streams
function Out(){return{p:[],n:[],u:[],w:[],j:[],a:[],k:[],i:[]}} // k: part 0 skin 1 horn 2 wing skin 3 eye 4 mouth 5 tooth
const push=(O,p,n,u,W,a,k)=>{const t=[...W].sort((x,y)=>y[1]-x[1]).slice(0,4);let s=0;for(const x of t)s+=x[1];O.p.push(...p);O.n.push(...n);O.u.push(...u);for(let q=0;q<4;q++){O.j.push(t[q]?t[q][0]:0);O.w.push(t[q]?t[q][1]/s:0)}O.a.push(a);O.k.push(k);return O.p.length/3-1};
const spineL=[TAILEND,...Array.from({length:9},(_,i)=>V('tail'+(8-i))),V('root'),V('spine'),V('chest'),...Array.from({length:5},(_,i)=>V('neck'+i)),V('head'),[0,1.45,4.9]];const spineS=[0];for(let i=1;i<spineL.length;i++)spineS.push(spineS[i-1]+len(...spineL[i].map((v,k)=>v-spineL[i-1][k])));
const spineB=['tail8','tail7','tail6','tail5','tail4','tail3','tail2','tail1','tail0','root','root','spine','chest','neck0','neck1','neck2','neck3','neck4','head','head'];
function onSpine(p){let b=9,s=0,y=0,z=0,k=0,T=0;for(let i=0;i<spineL.length-1;i++){const[d,t]=rc(p,spineL[i],spineL[i+1],0,0);if(d<b){b=d;s=mix(spineS[i],spineS[i+1],t);const q=lerp3(spineL[i],spineL[i+1],t);y=q[1];z=q[2];k=i;T=t}}return{s,y,z,k,T}}
function atSpine(s){let i=1;while(i<spineS.length-1&&spineS[i]<s)i++;const t=(s-spineS[i-1])/(spineS[i]-spineS[i-1]);const a=spineL[i-1],b=spineL[i];const d=[0,b[1]-a[1],b[2]-a[2]],l=len(...d);return{p:lerp3(a,b,t),t:[0,d[1]/l,d[2]/l],W:[[J[spineB[i]].i,t],[J[spineB[i-1]].i,1-t]]}}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=len(...a)||1;return a.map(v=>v/l)},sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// curved tapered horn / tube along a centre line
function tube(O,pts,rad,W,part,sides=6,flat=1,up=[0,1,0],closeTip=true){const base=O.p.length/3;let pr=null;for(let i=0;i<pts.length;i++){const t=nrm(sub(pts[Math.min(i+1,pts.length-1)],pts[Math.max(i-1,0)]));let x=nrm(cross(up,t));if(!isFinite(x[0])||len(...cross(up,t))<.05)x=pr||[1,0,0];const y=cross(t,x);pr=x;for(let s=0;s<sides;s++){const a=s/sides*Math.PI*2,c=Math.cos(a),q=Math.sin(a);const r=rad[i];push(O,pts[i].map((v,k)=>v+(x[k]*c*flat+y[k]*q)*r),nrm(x.map((v,k)=>v*c/flat+y[k]*q)),[i/(pts.length-1),s/sides],typeof W=='function'?W(i/(pts.length-1)):W,mix(.65,1,i/(pts.length-1)),part)}}
 for(let i=0;i<pts.length-1;i++)for(let s=0;s<sides;s++){const a=base+i*sides+s,b=base+i*sides+(s+1)%sides,c=a+sides,d=b+sides;O.i.push(a,b,d,a,d,c)}}
const curve=(a,dir,bend,n=6)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n;o.push([a[0]+dir[0]*t+bend[0]*t*t,a[1]+dir[1]*t+bend[1]*t*t,a[2]+dir[2]*t+bend[2]*t*t])}return o};
await MeshoptSimplifier.ready;
function make(K){const F=flesh(K),M=mesh(F),O=Out();const target=(+process.env.TRI||9500)*3;let[ix]=MeshoptSimplifier.simplify(M.idx,M.pos,3,target,.02,[]);
 const map=new Map;const N=p=>{const e=.012;return nrm([field(F,[p[0]+e,p[1],p[2]])-field(F,[p[0]-e,p[1],p[2]]),field(F,[p[0],p[1]+e,p[2]])-field(F,[p[0],p[1]-e,p[2]]),field(F,[p[0],p[1],p[2]+e])-field(F,[p[0],p[1],p[2]-e])])};
 const vert=k=>{if(map.has(k))return map.get(k);const p=[M.pos[k*3],M.pos[k*3+1],M.pos[k*3+2]];const n=N(p);const I={};field(F,p,I);const m=Math.min(...I.c.map(c=>c[0]));const w=new Map;for(const[d,q,t]of I.c){const v=Math.exp(-(d-m)/.05);if(v<.02)continue;const nx=q.next!=null?smooth(.72,1.28,t)*(q.next!==q.bone?1:0):0,pv=q.prev!=null?smooth(.28,-.28,t)*(q.prev!==q.bone?1:0):0;const A=(b,x)=>x>0&&w.set(b,(w.get(b)||0)+x);A(q.bone,v*(1-nx-pv));if(nx)A(q.next,v*nx);if(pv)A(q.prev,v*pv)}
  let ao=0;for(const s of[.06,.14,.3])ao+=sat(field(F,p.map((v,i)=>v+n[i]*s))/s);ao=sat(ao/3*1.15);const S=onSpine(p);const limb=Math.abs(p[0])>.8||(p[1]<-.75);const th=Math.atan2(Math.abs(p[0]),p[1]-S.y)/Math.PI;const mouth=p[2]>3.9&&p[1]>1.29&&p[1]<1.42&&Math.abs(n[1])>.75&&Math.abs(p[0])<.19?4:0;
  const v=push(O,p,n,limb?[p[2]*.9+p[1]*1.3+Math.abs(p[0])*.8,.36]:[S.s,th],w,ao,mouth);map.set(k,v);return v};
 for(const k of ix)O.i.push(vert(k));const bodyTri=O.i.length/3;const surf=(o,d,mx=2)=>{let t=mx;for(let i=0;i<60;i++){const q=field(F,o.map((v,k)=>v+d[k]*t));if(Math.abs(q)<.004)break;t-=q}return o.map((v,k)=>v+d[k]*t)};
 const HD=[[J.head.i,1]],JW=[[J.jaw.i,1]];
 for(const h of K.horn)for(const m of h[0]?[1,-1]:[1]){const[x,y,z,dx,dy,dz,r,b]=h;const n=8,L=len(dx,dy,dz);const pts=curve([x*m,y-.05,z],[dx*m,dy*(1-b*.4),dz*(1+b*.25)],[-dx*m*b*.35,dy*b*.35+Math.abs(b)*L*.16,-dz*b*.45],n);tube(O,pts,pts.map((_,i)=>r*(1.15-1.12*Math.pow(i/n,1.25))+.004),HD,1,7)}
 // cheek fringe, chin
 for(const m of[1,-1])for(let i=0;i<4;i++)tube(O,curve([(.23+.02*i)*m,1.5-.09*i,3.62-.03*i],[.13*m,-.02-.03*i,-.3+.05*i],[.02*m,.05,-.05],3),[.045,.034,.018,.002],HD,1,5);
 tube(O,curve([0,1.2,4.35],[0,-.13,-.02],[0,0,-.06],3),[.035,.026,.014,.002],JW,1,5);
 // teeth
 for(const m of[1,-1])for(let i=0;i<8;i++){const t=i/7,z=mix(4.05,3.95+.7*K.snout,t),w=mix(.165,.085,t);const L=i==6?.13:.05+.035*((i*3)%3)/2;tube(O,[[w*m,1.4-.04*t,z],[w*m*1.02,1.4-.04*t-L*.6,z+.005],[w*m*.98,1.4-.04*t-L,z+.012]],[.02,.014,.001],HD,5,4);tube(O,[[w*m*.9,1.315-.055*t,z-.03],[w*m*.92,1.315-.055*t+L*.55,z-.03],[w*m*.92,1.315-.055*t+L*.9,z-.03]],[.017,.012,.001],JW,5,4)}
 // eyes
 for(const m of[1,-1]){const c=[.2*m,1.622,4.03],r=.072,b=O.p.length/3;for(let i=0;i<=6;i++)for(let j=0;j<=8;j++){const a=i/6*Math.PI,q=j/8*Math.PI*2;const n=[Math.cos(a)*m,Math.sin(a)*Math.cos(q),Math.sin(a)*Math.sin(q)];push(O,c.map((v,k)=>v+n[k]*r),n,[n[2],n[1]],HD,1,3)}for(let i=0;i<6;i++)for(let j=0;j<8;j++){const a=b+i*9+j;if(m>0)O.i.push(a,a+9,a+10,a,a+10,a+1);else O.i.push(a,a+10,a+9,a,a+1,a+10)}}
 // spikes along the back: blades that lean back
 {const S0=spineS[1]-.1,S1=spineS[spineS.length-2]-.12,[h,wid,lean]=K.spike,cnt=30;for(let i=0;i<cnt;i++){const s=mix(S0,S1,i/(cnt-1)),q=atSpine(s);const up=nrm(cross(q.t,[1,0,0]));const g=Math.pow(Math.sin(Math.PI*sat((s-spineS[0])/(S1+.8))),.7)*(i%2?.8:1);const H=h*g*(1+.5*smooth(6.5,8.5,s)*(1-smooth(9.4,10.3,s)));const o=surf(q.p,up,1.1).map((v,k)=>v-up[k]*.05);const r=H*.24*wid+.03;tube(O,curve(o,up.map((v,k)=>v*H+q.t[k]*lean*H*.6),q.t.map(v=>v*lean*H*.7),4),[r*1.5,r*1.15,r*.75,r*.36,.003],q.W,1,6,.36,q.t)}}
 // tail tip
 {const W=[[J.tail8.i,1]],e=TAILEND,t=K.tail;const blade=(a,d,b,r,fl,up=[0,1,0])=>tube(O,curve(a,d,b,5),r,W,1,6,fl,up);
  if(t=='spade'){for(const m of[1,-1])blade([0,e[1],e[2]+.25],[.42*m,.02,-.1],[-.12*m,0,-.45],[.07,.11,.1,.075,.04,.003],.35);blade([0,e[1],e[2]+.1],[0,0,-.8],[0,.05,0],[.07,.1,.085,.06,.03,.003],.5)}
  if(t=='shard')for(const[a,b,c]of[[.35,.1,-.5],[-.35,.1,-.5],[0,.35,-.55],[0,0,-1],[.22,-.15,-.6],[-.22,-.15,-.6]])blade([0,e[1],e[2]+.15],[a,b,c],[0,0,-.1],[.05,.075,.06,.04,.02,.002],.6);
  if(t=='leaf')for(let i=0;i<4;i++)for(const m of[1,-1])blade([0,e[1],e[2]+.9-i*.28],[.3*m,.04,-.12],[.02*m,.04,-.3],[.03,.09,.1,.07,.035,.003],.3);
  if(t=='fork')for(const m of[1,-1])blade([0,e[1],e[2]+.15],[.3*m,.04,-.6],[.2*m,.1,-.55],[.06,.07,.055,.04,.022,.002],.6);
  if(t=='club'){for(let i=0;i<11;i++){const a=i*2.4,y=1-i/5;const r=Math.sqrt(Math.max(0,1-y*y*.8));const d=[Math.cos(a)*r,y*.9,Math.sin(a)*r];tube(O,curve([d[0]*.15,e[1]+d[1]*.15,e[2]-.05+d[2]*.15],d.map(v=>v*.3),[0,0,-.06],3),[.1,.07,.035,.003],W,1,5)}tube(O,curve([0,e[1],e[2]+.4],[0,0,-.85],[0,0,0],6),[.06,.2,.29,.31,.28,.17,.01],W,1,8)}
  if(t=='fan')for(let i=-3;i<4;i++)blade([0,e[1],e[2]+.2],[i*.17,.05*Math.abs(i),-.75+.05*i*i],[i*.05,.1,-.15],[.03,.07,.085,.07,.035,.003],.32)}
 // claws
 for(const s of['L','R']){const m=s=='L'?1:-1;for(const f of['foot','paw']){const q=V(f,s),k=f=='paw'?.85:1,W=[[J[f+s].i,1]];for(const[dx,dz]of[[-.17,.36],[0,.44],[.17,.36],[.04,-.22]]){const a=[q[0]+dx*m,-1.635,q[2]+dz*k];const g=Math.sign(dz)*K.claw;tube(O,curve([a[0],a[1]+.02,a[2]-.03*g],[dx*.25*m,.03,.2*g],[0,-.12,.02*g],4),[.05,.045,.034,.018,.002].map(v=>v*K.claw),W,1,5)}}
  const w=V('hand',s);tube(O,curve(w,[.05*m,.12,.3],[.02*m,-.14,.12],4),[.07,.06,.045,.025,.002],[[J['hand'+s].i,1]],1,5)}
 // wings
 const B=n=>J[n].i;for(const s of['L','R']){const m=s=='L'?1:-1,v=n=>V(n,s),b=n=>J[n+s].i;const wr=v('hand');
  const rib=f=>{const a=v(f),mid=v(f+'2'),e=[TIPS[f][0]*m,TIPS[f][1],TIPS[f][2]];const c=[0,1,2].map(k=>2*mid[k]-.5*(a[k]+e[k]));const at=t=>[0,1,2].map(k=>(1-t)*(1-t)*a[k]+2*t*(1-t)*c[k]+t*t*e[k]);const W=t=>{const h=smooth(.12,-.05,t),q=smooth(.34,.66,t);return[[b('hand'),h],[b(f),(1-h)*(1-q)],[b(f+'2'),(1-h)*q]]};return{at,W}};
  const R={};for(const f of['fa','fb','fc','fd']){const r=R[f]=rib(f),n=9,r0=f=='fa'?.075:.055;tube(O,Array.from({length:n+1},(_,i)=>r.at(i/n)),Array.from({length:n+1},(_,i)=>r0*(1-.82*Math.pow(i/n,.8))+(i%4==0?.008:0)),t=>r.W(t),0,6);const e=r.at(1),d=nrm(sub(e,r.at(.9)));if(f=='fa'||f=='fb')tube(O,curve(e,d.map(x=>x*.22),[0,-.03,-.04],3),[.022,.018,.01,.001],r.W(1),1,4)}
  const grid=(nu,nv,fn)=>{const o=O.p.length/3,pp=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)pp.push(fn(i/nu,j/nv));for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const g=(a,c)=>pp[Math.min(nv,Math.max(0,c))*(nu+1)+Math.min(nu,Math.max(0,a))].p;let n=nrm(cross(sub(g(i+1,j),g(i-1,j)),sub(g(i,j+1),g(i,j-1))));if(!isFinite(n[1])||len(...n)<.5)n=[0,1,0];if(n[1]<0)n=n.map(x=>-x);const q=pp[j*(nu+1)+i];push(O,q.p,n,q.u,q.W,q.b,2)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i;O.i.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1)}};
  const mw=(A,B,s)=>{const w=new Map;for(const[k,x]of A)w.set(k,(w.get(k)||0)+x*(1-s));for(const[k,x]of B)w.set(k,(w.get(k)||0)+x*s);return w};
  const pan=(A,B,off,sc)=>grid(7,11,(s,t)=>{const q=4*s*(1-s);const T=t*(1-sc*q*t);const p=lerp3(R[A].at(T),R[B].at(T),s);p[1]+=q*.1*Math.sin(Math.PI*Math.min(1,T*1.1)*.8)-.012;return{p,u:[off+s,T],W:mw(R[A].W(T),R[B].W(T),s),b:q*T}});
  pan('fa','fb',0,.13);pan('fb','fc',1,.17);pan('fc','fd',2,.2);
  // inner skin: arm line down to the flank
  const arm=[wr,v('fore'),v('arm'),[.36*m,.5,.6]],armW=t=>{const x=t*3;return x<1?[[b('hand'),smooth(.35,0,x)],[b('fore'),1-smooth(.35,0,x)*1-smooth(.65,1.2,x)*.6],[b('arm'),smooth(.65,1.2,x)*.6]]:x<2?[[b('fore'),smooth(1.4,.9,x)*.5],[b('arm'),1-smooth(1.4,.9,x)*.5-smooth(1.7,2.2,x)*.5],[B('chest'),smooth(1.7,2.2,x)*.5]]:[[b('arm'),smooth(2.4,1.8,x)*.5],[B('chest'),1-smooth(2.4,1.8,x)*.5]]};
  const armAt=t=>{const x=Math.min(2.9999,t*3),i=x|0;return lerp3(arm[i],arm[i+1],x-i)};const flank=[.34*m,.3,-1.75];const fl=t=>[mix(.36,.34,t)*m*(1+.6*Math.sin(Math.PI*t)),mix(.5,.3,t),mix(.6,-1.75,t)];const flW=t=>{const x=t*2.2;return[[B('chest'),Math.max(0,1-x)],[B('spine'),Math.max(0,1-Math.abs(x-1))],[B('root'),Math.max(0,x-1)]]};
  grid(14,11,(s,t)=>{const q=4*s*(1-s),sc=.17;const T=t*(1-sc*q*t);const L=R.fd.at(T),Rr=fl(T),top=armAt(s),bot=lerp3(R.fd.at(1),fl(1),s);const p=[0,1,2].map(k=>(1-s)*L[k]+s*Rr[k]+(1-T)*top[k]+T*bot[k]-((1-s)*(1-T)*wr[k]+s*(1-T)*fl(0)[k]+(1-s)*T*bot[k]*0+(1-s)*T*R.fd.at(1)[k]+s*T*fl(1)[k]));p[1]+=q*.12*Math.sin(Math.PI*T*.8)-.012;
   const side=mw(R.fd.W(T),flW(T),s),W=new Map;const kt=(1-T)*(1-T);for(const[k,x]of side)W.set(k,(W.get(k)||0)+x*(1-kt));for(const[k,x]of armW(s))W.set(k,(W.get(k)||0)+x*kt);return{p,u:[3+s*1.4,T],W,b:q*T}});
  // front skin: shoulder to wrist
  grid(8,3,(s,t)=>{const top=armAt(s*.95),A=wr,C=[.42*m,.5,1.25];const ed=lerp3(A,C,s);ed[2]-=.26*4*s*(1-s);ed[1]+=.02;const p=lerp3(top,ed,t);return{p,u:[5+s,1-t*.5],W:mw(armW(s*.95),[[b('hand'),smooth(.45,0,s)],[b('arm'),smooth(.1,.6,s)*(1-smooth(.75,1,s))+.05],[b('fore'),.25*(1-s)],[B('chest'),smooth(.7,1,s)]],t),b:0}})}
 console.log(K.id,'body',bodyTri,'all',O.i.length/3,'verts',O.p.length/3);return O}
const parts=[],want=process.env.ONLY?KINDS.filter(k=>process.env.ONLY.includes(k.id)):KINDS;const meta=[];let off=0;const put=b=>{const o=off;const pad=(4-b.length%4)%4;parts.push(b,Buffer.alloc(pad));off+=b.length+pad;return o};
for(const K of want){const O=make(K),n=O.p.length/3;const P=new Int16Array(n*4),Q=new Int8Array(n*4),U=new Float32Array(0),T=new Int16Array(n*2),W=new Uint8Array(n*4),JJ=new Uint8Array(O.j),A=new Uint8Array(n*4);
 for(let i=0;i<n;i++){for(let k=0;k<3;k++){P[i*4+k]=Math.round(O.p[i*3+k]*3500);Q[i*4+k]=Math.round(Math.max(-1,Math.min(1,O.n[i*3+k]))*127)}T[i*2]=Math.round(O.u[i*2]*2000);T[i*2+1]=Math.round(O.u[i*2+1]*2000);let s=0;for(let k=1;k<4;k++){W[i*4+k]=Math.round(O.w[i*4+k]*255);s+=W[i*4+k]}W[i*4]=255-s;A[i*4]=Math.round(O.a[i]*255);A[i*4+1]=O.k[i]}
 const I=n<65536?new Uint16Array(O.i):new Uint32Array(O.i);const B=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);meta.push({id:K.id,n,ni:I.length,P:put(B(P)),Q:put(B(Q)),T:put(B(T)),W:put(B(W)),J:put(B(JJ)),A:put(B(A)),I:put(B(I))})}
const head=Buffer.from(JSON.stringify(meta));const h=Buffer.alloc(8);h.writeUInt32LE(head.length,0);const pad=Buffer.alloc((4-(8+head.length)%4)%4);const all=Buffer.concat([h,head,pad,...parts]);const z=deflateSync(all,{level:9});fs.writeFileSync(new URL('../data/dragons.z',import.meta.url),z);console.log('dragons.z',z.length,'raw',all.length);
