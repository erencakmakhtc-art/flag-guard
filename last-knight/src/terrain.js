// The broken castle in the sky as plain data (no rendering): six lands round a stone court, the bridges between them, the pieces they fall apart into, heights, masks, colliders, fixed props.
export const S=128,N=256,CELL=S/N,PX=100,PZ=100,VOID=-60,RIM=56;
const cl=(x,a,b)=>x<a?a:x>b?b:x,TAU=Math.PI*2;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
const fbm=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f+i*17,y*f-i*9);a*=.5;f*=2.03}return s};

// ---- the plan: a court in the middle, six lands round it with clouds between, twelve bridges
export const RC=17.5,CORE=7.4,GAP=7;
export const ZK=['autumn','mill','market','forge','grave','frost'],AUT=0,MILL=1,MARKET=2,FORGE=3,GRAVE=4,FROST=5,COURT=6,BRIDGE=7;
export const BASE=[1.5,.3,1.7,3.2,1.4,3.0],HC=3.4;
const OUT=[56,53,57,52,56,53],IN=24.2,MID=38.5,ED=[-.03,.05,-.04,.04,.02,-.05];
const wrap=a=>((a%TAU)+TAU)%TAU,m6=k=>(k%6+6)%6;
// the line of the chasm between land k-1 and land k
export const chasm=k=>k/6*TAU+ED[m6(k)];
const wv=(r,p)=>.75*Math.sin(r*.42+p*2.1)+.45*Math.sin(r*1.07+p*4.7);
// side 0 and 2: the edges of land d, 1: the crack down its middle; r is the nominal radius
export const cutA=(d,s,r)=>s===1?(chasm(d)+chasm(d+1))/2+(wv(r,d+9)*.9)/r:s===0?chasm(d)+Math.asin(Math.min(.95,(GAP/2+wv(r,d))/r)):chasm(d+1)-Math.asin(Math.min(.95,(GAP/2+wv(r,d+20))/r));
const NR=(d,k)=>k===0?IN:k===1?MID:OUT[d];
const bow=(q,R)=>q>=R?0:R*(1-Math.sqrt(Math.max(0,1-(1-q/R)**2)));
export const ringR=(d,k,a)=>{const n=NR(d,k),q=Math.max(0,Math.min(a-cutA(d,0,n),cutA(d,2,n)-a))*n;const w=k===2?1.9*Math.sin(a*5+d)+1.2*Math.sin(a*13+d*2)+.5*Math.sin(a*29):k===1?.9*Math.sin(a*9+d)+.5*Math.sin(a*23):.6*Math.sin(a*11+d)+.35*Math.sin(a*31);return n+w-(k===2?bow(q,12):k===0?-bow(q,4.5):0)};
export const courtR=a=>RC+.45*Math.sin(a*7+1)+.3*Math.sin(a*19);
const coreR=a=>CORE+.35*Math.sin(a*5)+.2*Math.sin(a*17+2);
const courtCut=(j,r)=>chasm(j)+(.35*Math.sin(r*1.1+j*2))/Math.max(6,r);
export const CELLS=[];const cell=o=>{o.id=CELLS.length;o.nb=[];CELLS.push(o);return o};
cell({kind:'core',g:COURT,z:COURT});for(let j=0;j<6;j++)cell({kind:'court',g:COURT,j});for(let d=0;d<6;d++)for(let i=0;i<2;i++)for(let j=0;j<2;j++)cell({kind:'land',g:d,d,i,j});
const LAND0=7;
const landAt=(x,z,o)=>{const r=Math.hypot(x,z);o.id=-1;o.e=0;const a=wrap(Math.atan2(x,z));if(r<RC+1.2){const R=courtR(a),q=coreR(a);if(r>=R)return o;if(r<q){o.id=0;o.e=q-r;return o}for(let j=0;j<6;j++){let b=a-courtCut(j,r),w=courtCut(j+1,r)-courtCut(j,r);b=wrap(b);if(b<w){o.id=1+j;o.e=Math.min(r-q,R-r,b*r,(w-b)*r);return o}}return o}
  if(r<IN-3||r>62)return o;for(let d=0;d<6;d++){const c0=chasm(d),c1=chasm(d+1),b=c0+wrap(a-c0);if(b>c1)continue;const R0=ringR(d,0,b),R1=ringR(d,1,b),R2=ringR(d,2,b);if(r<R0||r>=R2)return o;const i=r<R1?0:1,A=i?R1:R0,B=i?R2:R1,v=(r-A)/(B-A),n=NR(d,i)+(NR(d,i+1)-NR(d,i))*v,a0=cutA(d,0,n),am=cutA(d,1,n),a1=cutA(d,2,n);if(b<a0||b>=a1)return o;const j=b<am?0:1;o.id=LAND0+d*4+i*2+j;o.e=Math.min(r-A,B-r,(j?b-am:b-a0)*r,(j?a1-b:am-b)*r);return o}return o};
// ---- bridges: a straight deck whose ends follow the broken edges they rest on
export const BR=[];const HW=2.55,BN=8;
const span=(x,z,a,o)=>{const dx=Math.sin(a),dz=Math.cos(a),px=dz,pz=-dx,q={},b={...o,x,z,a,dx,dz,px,pz,s0:[],s1:[]};for(let i=0;i<=BN;i++){const t=(i/BN*2-1)*HW;for(const[k,sg]of[['s0',-1],['s1',1]]){let s=0;while(Math.abs(s)<11&&landAt(x+px*t+dx*s,z+pz*t+dz*s,q).id<0)s+=sg*.04;b[k].push(s+sg*.10)}}const c=cell({kind:'bridge',g:BRIDGE,b,x,z});b.id=c.id;BR.push(b);return b};
export const SPOKE=[];for(let d=0;d<6;d++){const a=(chasm(d)+chasm(d+1))/2+(d%2?.19:-.19),r=(RC+IN)/2+.4;SPOKE.push(span(Math.sin(a)*r,Math.cos(a)*r,a,{spoke:1,d}))}
export const RINGB=[];const RR=[43,34,45,36,42,33];for(let k=0;k<6;k++){const a=chasm(k),r=RR[k];RINGB.push(span(Math.sin(a)*r,Math.cos(a)*r,a+Math.PI/2,{d:k,d0:m6(k-1)}))}
const lerpA=(L,t)=>{const f=Math.max(0,Math.min(BN-.0001,(t/HW+1)/2*BN)),i=f|0;return L[i]+(L[i+1]-L[i])*(f-i)};
// (u,v) in the unit square -> a point of the piece
export const at2=(c,u,v)=>{let a,r;if(c.kind==='core'){a=u*TAU;r=coreR(a)*v}else if(c.kind==='court'){const n=CORE+(RC-CORE)*v,a0=courtCut(c.j,n),a1=courtCut(c.j+1,n);a=a0+(a1-a0)*u;r=coreR(a)*(1-v)+courtR(a)*v}else if(c.kind==='land'){const n=NR(c.d,c.i)+(NR(c.d,c.i+1)-NR(c.d,c.i))*v,a0=cutA(c.d,c.j,n),a1=cutA(c.d,c.j+1,n);a=a0+(a1-a0)*u;r=ringR(c.d,c.i,a)*(1-v)+ringR(c.d,c.i+1,a)*v}else{const b=c.b,t=(u*2-1)*HW,s=lerpA(b.s0,t)*(1-v)+lerpA(b.s1,t)*v;return[b.x+b.px*t+b.dx*s,b.z+b.pz*t+b.dz*s]}return[Math.sin(a)*r,Math.cos(a)*r]};
for(const c of CELLS)if(c.x===undefined){const p=c.kind==='core'?[0,0]:at2(c,.5,.5);c.x=p[0];c.z=p[1]}
for(const c of CELLS){c.rim=c.kind==='core'?0:1;const l=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);c.lu=c.kind==='core'?CORE*TAU:l(at2(c,0,.5),at2(c,.5,.5))+l(at2(c,.5,.5),at2(c,1,.5));c.lv=c.kind==='core'?CORE:l(at2(c,.5,0),at2(c,.5,1))}
export const NC=CELLS.length;const _o={id:-1,e:0};
export function locate(x,z,o=_o){landAt(x,z,o);if(o.id>=0)return o;for(const b of BR){const X=x-b.x,Z=z-b.z,t=X*b.px+Z*b.pz;if(Math.abs(t)>=HW)continue;const s=X*b.dx+Z*b.dz;if(s<lerpA(b.s0,t)||s>lerpA(b.s1,t))continue;o.id=b.id;o.e=HW-Math.abs(t);return o}return o}
export const zoneOf=c=>c<0?-1:CELLS[c].kind==='bridge'?BRIDGE:CELLS[c].g;
// lookup table: piece and distance to its edge
export const CN=512,CID=new Uint8Array(CN*CN),CED=new Uint8Array(CN*CN);
const ci=(x,z)=>{const u=(x/S+.5)*CN|0,v=(z/S+.5)*CN|0;return u<0||v<0||u>=CN||v>=CN||x<-S/2||z<-S/2?-1:v*CN+u};
export const cellAt=(x,z)=>{const k=ci(x,z);return k<0?-1:CID[k]===255?-1:CID[k]};
export const edgeAt=(x,z)=>{const k=ci(x,z);return k<0||CID[k]===255?0:CED[k]/20};
// where two pieces meet: the middle of the seam, for whoever has to walk from one to the other
export const PORT=new Map();export const pk=(a,b)=>a<b?a*100+b:b*100+a;
{const o={};for(let j=0;j<CN;j++)for(let i=0;i<CN;i++){locate((i+.5)/CN*S-S/2,(j+.5)/CN*S-S/2,o);const k=j*CN+i;CID[k]=o.id<0?255:o.id;CED[k]=o.id<0?0:Math.min(255,o.e*20)}
  for(let j=1;j<CN-3;j++)for(let i=1;i<CN-3;i++){const a=CID[j*CN+i];if(a===255)continue;for(const[di,dj]of[[1,0],[0,1],[2,0],[0,2]]){const b=CID[(j+dj)*CN+i+di];if(b===255||b===a)continue;const k=pk(a,b);let p=PORT.get(k);if(!p)PORT.set(k,p={x:0,z:0,n:0});p.x+=(i+.5+di/2)/CN*S-S/2;p.z+=(j+.5+dj/2)/CN*S-S/2;p.n++}}
  for(const[k,p]of PORT){if(p.n<4){PORT.delete(k);continue}p.x/=p.n;p.z/=p.n;const a=k/100|0,b=k%100;CELLS[a].nb.push(b);CELLS[b].nb.push(a)}}
export const cellsOf=g=>CELLS.filter(c=>c.g===g);const LC=(d,i,j)=>CELLS[LAND0+d*4+i*2+j];

// ---- live state of the pieces, written by the match: off = A + B*x + C*z added to the height; gone = no ground at all
export const ST=CELLS.map(()=>({A:0,B:0,C:0,gone:0}));export const pits=[];// open trapdoors {x,z,h}
export const calm=()=>{for(const s of ST){s.A=s.B=s.C=0;s.gone=0}pits.length=0};

// ---- landmarks sit in the middle of a piece, so they go down with it
export const MARK={sword:CELLS[0],helm:LC(AUT,1,0),oak:LC(AUT,1,1),mill:LC(MILL,1,1),hay:LC(MILL,1,0),camp:LC(MARKET,1,0),camp2:LC(MARKET,1,1),forge:LC(FORGE,1,0),lava:LC(FORGE,0,FORGE%2?0:1),chapel:LC(GRAVE,1,1),yard:LC(GRAVE,1,0),tower:LC(FROST,1,1),ice:LC(FROST,1,0)};
// footpaths: from bridge to bridge
const ROADS=[];const end=(b,k)=>{const s=k?lerpA(b.s1,0)+1.2:lerpA(b.s0,0)-1.2;return[b.x+b.dx*s,b.z+b.dz*s]};
for(let d=0;d<6;d++){const a=end(SPOKE[d],1),l=end(RINGB[d],1),r=end(RINGB[m6(d+1)],0),am=(chasm(d)+chasm(d+1))/2,m=[Math.sin(am)*36,Math.cos(am)*36],o=[Math.sin(am)*47,Math.cos(am)*47];ROADS.push([a,m],[l,m],[r,m],[m,o])}
function roadD(x,z,o){let m=1e9;for(const r of ROADS)for(let i=0;i+1<r.length;i++){const[a,b]=r[i],[c,d]=r[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m){m=q;if(o){o.x=a+ex*t;o.z=b+ez*t;o.a=Math.atan2(ex,ez)}}}return m}
export const roadNear=(x,z)=>{const o={};o.d=roadD(x,z,o);return o};
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N);
const HILL=[[MARK.helm,10,1.6,4],[MARK.oak,10,2.0,3],[MARK.mill,11,1.9,5],[MARK.chapel,11,1.2,9],[MARK.tower,11,2.2,5],[MARK.forge,10,1.3,6]];
function raw(x,z,flat){const r=Math.hypot(x,z),a=wrap(Math.atan2(x,z));let d=0,b=a;for(let k=0;k<6;k++){const q=chasm(k)+wrap(a-chasm(k));if(q<chasm(k+1)){d=k;b=q;break}}
  // the level of the land, easing over to the next one across the chasm
  const dl=(b-chasm(d))*r,dr=(chasm(d+1)-b)*r;let h=BASE[d];const q=Math.min(dl,dr),n=dl<dr?m6(d-1):m6(d+1),w=.5*ss(6.5,-6.5,q)*2;h=h*(1-w*.5)+BASE[n]*w*.5;
  if(q<6.5){const t=.5+.5*q/6.5;h=BASE[n]+(BASE[d]-BASE[n])*(t*t*(3-2*t))}
  let u=.55*fbm(x*.045+3,z*.045)+.18*noise(x*.16,z*.16);
  for(const[c,R,Hh,f]of HILL)u+=Hh*ss(R,f,Math.hypot(x-c.x,z-c.z)*(1+.08*Math.sin(Math.atan2(z-c.z,x-c.x)*3)));
  // the ends of the bridges are level ground
  let lv=1;for(const B of BR){const X=x-B.x,Z=z-B.z,t=Math.abs(X*B.px+Z*B.pz),s=Math.abs(X*B.dx+Z*B.dz);lv=Math.min(lv,Math.max(ss(3,6,t),ss(5,9,s)))}u*=lv;
  h+=u*ss(20,27,r);const k=ss(17,24.6,r);h=HC*(1-k)+h*k;h+=.42*ss(CORE+.3,CORE-.3,r)+.10*noise(x*.5,z*.5)*(1-k);
  // a bridge is a straight slope from one end to the other
  if(!flat)for(const B of BR){const X=x-B.x,Z=z-B.z,t=Math.abs(X*B.px+Z*B.pz),s=X*B.dx+Z*B.dz;if(t>HW+1.6)continue;const a=lerpA(B.s0,0),e=lerpA(B.s1,0);if(s<a-1.5||s>e+1.5)continue;B.h0??=raw(B.x+B.dx*a,B.z+B.dz*a,1);B.h1??=raw(B.x+B.dx*e,B.z+B.dz*e,1);const f=cl((s-a)/(e-a),0,1),w=ss(HW+1.6,HW+.5,t)*Math.min(ss(a-1.5,a,s),ss(e+1.5,e,s));h=h*(1-w)+(B.h0+(B.h1-B.h0)*f)*w}return h}
let done=false;export const baked=()=>{done=true};
export function buildTerrain(){if(done)return;done=true;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2;H[j*N+i]=raw(x,z)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i,c=cellAt(x,z),Z=zoneOf(c),n1=noise(x*.4,z*.4),n2=noise(x*.13,z*.13);
    const rd=roadD(x,z)+.7*noise(x*.22,z*.22)+.4*noise(x*.9,z*.9);let p=ss(2.3,.9,rd),g=1,w=0;const md=(m,R)=>ss(R,R-3,Math.hypot(x-m.x,z-m.z)+1.6*n1);
    if(Z===COURT){p=0;g=ss(.30,.62,n2+.35*n1)*.8*ss(1.5,3,Math.abs(Math.hypot(x,z)-CORE-1))}else if(Z===BRIDGE){p=1;g=0}
    else{if(Z===MILL){p=Math.max(p,md(MARK.mill,6.5)*.9);w=ss(-.35,.0,n2+.25*n1)*(1-p)*(1-md(MARK.mill,8))}
      else if(Z===MARKET){p=Math.max(p,ss(.35,-.1,n2),md(MARK.camp,8),md(MARK.camp2,8))}else if(Z===FORGE){p=1;g=0;const m=MARK.lava,q=Math.hypot((x-m.x)*1.0,z-m.z)+.9*n1+.5*noise(x*1.1,z*1.1);w=ss(3.9,3.2,q)}
      else if(Z===GRAVE)p=Math.max(p,ss(.1,-.35,n2)*.7,md(MARK.chapel,8)*.8);else if(Z===FROST)p*=.8;else if(Z===AUT)p*=.95;g*=1-p;const e=edgeAt(x,z);if(CELLS[Math.max(0,c)].i===1&&Math.hypot(x,z)>48)g*=ss(.2,1.0,e+.5*n1)}
    GM[k]=cl(g,0,1);RD[k]=p;WH[k]=w}
  return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z),roadAt=(x,z)=>at(RD,x,z);
export const lavaAt=(x,z)=>{const m=MARK.lava;return Math.abs(x-m.x)<6&&Math.abs(z-m.z)<6&&at(WH,x,z)>.5};
export function slopeN(x,z,o){const e=.5,a=landH(x+e,z)-landH(x-e,z),b=landH(x,z+e)-landH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
// what a boot meets: the land with the sinking of its piece, or nothing
// one more floor outside the lands, for the scene behind the menu
export const floor={r:0,x:0,z:0,y:0};
export function groundH(x,z){const c=cellAt(x,z);if(c<0)return floor.r&&Math.hypot(x-floor.x,z-floor.z)<floor.r?floor.y:VOID;const s=ST[c];if(s.gone)return VOID;for(const p of pits)if(Math.abs(x-p.x)<p.h&&Math.abs(z-p.z)<p.h)return VOID;return at(H,x,z)+s.A+s.B*x+s.C*z}
export const COL=[];// circles {x,z,r,h,top,c}
export const PLACE=[];// props {k,x,z,y,yaw,s,team,c}
export const TREES=[];
// ten rock needles round the castle: a catapult and three knights on each
export const SPIRE=Array.from({length:10},(_,i)=>{const a=(i+.5)/10*TAU,r=94+4*Math.sin(i*2.4);return{x:Math.sin(a)*r,z:Math.cos(a)*r,y:9+3.2*Math.sin(i*1.9+.6),a}});
const ROCKH=[1.17,.85,1.10],TOPS={hay:1.7,cart:1.7,barrel:1.3,crate:1.2,brazier:1.6,rack:2,stake:2.6,cata:3.4,tent:4.6,tentbig:6.4,grave:1.3,anvil:1.3};let lk='';
export function populate(){if(PLACE.length)return;const r=rng(77),add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:99,...o};p.c=o.c??cellAt(x,z);p.y=o.y??(landH(x,z)+(o.dy||0));PLACE.push(p);lk=k;return p},col=(x,z,q,h=9,tp)=>{const t=tp??TOPS[lk];COL.push({x,z,r:q,h,c:cellAt(x,z),...(t?{top:landH(x,z)+t}:{})})};
  const loc=(m,yw)=>(a,b)=>[m.x+Math.cos(yw)*a+Math.sin(yw)*b,m.z-Math.sin(yw)*a+Math.cos(yw)*b],inw=m=>Math.atan2(-m.x,-m.z);
  // the court: the sword of the giants, a gate at every bridge, fires, broken walls between
  let m=MARK.sword;add('titansword',0,0,{yaw:-.5,dy:-.7,s:1.75});col(0,0,2.3);
  for(let d=0;d<6;d++){const b=SPOKE[d],R=14.6,x=Math.sin(b.a)*R,z=Math.cos(b.a)*R;add('gate',x,z,{yaw:b.a,team:[8,3,1,12,4,7][d]});for(const s of[-1,1]){col(x+b.px*3.35*s,z+b.pz*3.35*s,.95,9,6);const X=Math.sin(b.a)*12+b.px*5.2*s,Z=Math.cos(b.a)*12+b.pz*5.2*s;if(s>0){add('brazier',X,Z);col(X,Z,.5)}}const a=chasm(d)+.02,q=15.6;const wx=Math.sin(a)*q,wz=Math.cos(a)*q;add('lowwall',wx,wz,{yaw:a+Math.PI*0,dy:-.1,c:1+d});for(const k of[-1.5,-.5,.5,1.5])col(wx+Math.cos(a)*k,wz-Math.sin(a)*k,.55,1.4,1.25)}
  for(const b of BR){const a=lerpA(b.s0,0),e=lerpA(b.s1,0),q=(a+e)/2,x=b.x+b.dx*q,z=b.z+b.dz*q,h0=landH(b.x+b.dx*a,b.z+b.dz*a),h1=landH(b.x+b.dx*e,b.z+b.dz*e);add('span',x,z,{yaw:b.a,y:(h0+h1)/2,rx:-Math.atan2(h1-h0,e-a),c:b.id})}
  // posts with banners where the bridges between the lands begin, in the colours of the land they lead to
  for(const b of RINGB)for(const k of[0,1]){const e=end(b,k),t=[8,3,1,12,4,7][k?b.d0:b.d];for(const s of[-1,1]){const x=e[0]+b.px*3.3*s,z=e[1]+b.pz*3.3*s;if(cellAt(x,z)<0||edgeAt(x,z)<.3)continue;add('stand',x,z,{yaw:b.a+(k?0:Math.PI),team:t});col(x,z,.25)}}
  // autumn: the helmet of a giant and an old oak
  m=MARK.helm;add('titanhelm',m.x,m.z,{yaw:inw(m),dy:-1.2,s:.86});col(m.x,m.z,4.0);
  m=MARK.oak;TREES.push({x:m.x,z:m.z,s:2.1,v:3,y:landH(m.x,m.z),c:m.id});col(m.x,m.z,1.3);
  // the mill
  m=MARK.mill;{const yw=inw(m),L=loc(m,yw);add('mill',m.x,m.z,{yaw:yw});col(m.x,m.z,3.3);add('blades',m.x+Math.sin(yw)*3,m.z+Math.cos(yw)*3,{yaw:yw,y:landH(m.x,m.z)+8.1,c:m.id,dyn:1});for(const[a,b,k,q]of[[-5,3.5,'hay',.9],[-6.2,1.2,'hay',.9],[5.2,3.4,'cart',1.3],[3.9,4.8,'barrel',.5]]){const[x,z]=L(a,b);add(k,x,z,{yaw:r()*6});col(x,z,q)}const h=MARK.hay,Q=loc(h,inw(h));for(const[a,b,k,q]of[[0,0,'hay',.95],[1.7,.6,'hay',.95],[-1,2,'hay',.95],[-5,-2,'cart',1.3]]){const[x,z]=Q(a,b);add(k,x,z,{yaw:r()*6});col(x,z,q)}}
  // the market of tents
  for(const[M,n]of[[MARK.camp,2],[MARK.camp2,6]]){const L=loc(M,inw(M));for(const[u,v,k,q,s,i]of[[0,-3.4,'tentbig',4.2,.95,0],[-6.2,.8,'tent',2.5,.85,1],[6.0,1.2,'tent',2.5,.85,2]]){const[x,z]=L(u,v);if(edgeAt(x,z)<.2||cellAt(x,z)<0)continue;add(k,x,z,{yaw:inw(M),s,team:n+i});col(x,z,q)}for(const[u,v,k,q]of[[-3.2,4.2,'brazier',.5],[3.4,4.4,'crate',.7],[4.3,3.4,'barrel',.5],[-2.2,5.6,'rack',.8]]){const[x,z]=L(u,v);add(k,x,z,{yaw:r()*6});col(x,z,q)}}{const M=LC(MARKET,0,1),L=loc(M,inw(M));for(const[u,v,k,q]of[[2,3,'cart',1.3],[3.8,1,'crate',.7],[-3,3.6,'barrel',.5],[-3.9,3,'barrel',.5]]){const[x,z]=L(u,v);add(k,x,z,{yaw:r()*6});col(x,z,q)}}
  // the forge: a furnace, anvils, fires round a pool of molten iron
  m=MARK.forge;{const yw=inw(m),L=loc(m,yw);add('forge',m.x,m.z,{yaw:yw});col(m.x,m.z,2.9);for(const[a,b,k,q]of[[-1.2,5.4,'anvil',.6],[4.6,2.6,'rack',.8],[-4.8,2.8,'brazier',.5],[5,-1,'barrel',.5]]){const[x,z]=L(a,b);add(k,x,z,{yaw:yw+(r()-.5)});col(x,z,q)}const M=LC(FORGE,1,1),Q=loc(M,inw(M));for(const[a,b,k,q]of[[0,-1,'rock0',1.9],[-4.5,2,'anvil',.6],[4,2.4,'brazier',.5],[2,4.5,'crate',.7]]){const[x,z]=Q(a,b);add(k,x,z,{yaw:r()*6,s:k==='rock0'?1.7:1,dy:k==='rock0'?-.4:0});col(x,z,q)}const l=MARK.lava;for(let i=0;i<9;i++){const a=i/9*TAU+.2,R=4.5+.5*Math.sin(i*2.7),x=l.x+Math.sin(a)*R,z=l.z+Math.cos(a)*R;if(cellAt(x,z)<0||roadD(x,z)<2)continue;const v=i%3,s=.5+.25*Math.sin(i*3.1)**2;add('rock'+v,x,z,{yaw:i*2,s,dy:-.2});col(x,z,1.05*s,1.4*s,.8*s)}}
  // the graveyard round the ruined chapel
  m=MARK.chapel;{const yw=Math.atan2(m.x,m.z)+Math.PI/2;add('chapel',m.x,m.z,{yaw:yw,s:.86});const L=loc(m,yw);for(const[a,b]of[[-4.2,-6],[-4.2,-3],[-4.2,0],[-4.2,3],[-4.2,6],[4.2,-6],[4.2,-3],[4.2,3],[4.2,6],[-2.6,-7.5],[0,-7.5],[2.6,-7.5],[-3.2,7.5],[3.2,7.5]]){const[x,z]=L(a*.86,b*.86);col(x,z,.9)}}
  {const y=MARK.yard,L=loc(y,inw(y));for(let i=0;i<16;i++){const[x,z]=L(-6.6+(i%4)*4.3+(r()-.5)*.8,-5+(i/4|0)*3.1+(r()-.5)*.7);if(cellAt(x,z)<0||edgeAt(x,z)<1||roadD(x,z)<2.2)continue;add('grave'+(i*7%3),x,z,{yaw:inw(y)+(r()-.5)*.4,dy:-.06,rz:(r()-.5)*.16});col(x,z,.5,1.3,1.1)}for(const[a,b]of[[8,3.5],[-8,-3]]){const[x,z]=L(a,b);if(cellAt(x,z)>=0&&edgeAt(x,z)>1){TREES.push({x,z,s:1.25,v:1,y:landH(x,z),c:cellAt(x,z),dead:1});col(x,z,.6)}}}
  // the frozen watch tower and a ring of standing stones
  m=MARK.tower;add('tower',m.x,m.z,{yaw:inw(m)+1.2});col(m.x,m.z,4.0);m=MARK.ice;for(let i=0;i<7;i++){const a=i/7*TAU+.2,x=m.x+Math.sin(a)*5.2,z=m.z+Math.cos(a)*5.2,q=.85+r()*.35;if(edgeAt(x,z)<.8||roadD(x,z)<1.6)continue;const p=add('mega'+(i%2),x,z,{yaw:a,s:q,dy:-.4});col(x,z,.8,9,(i%2?2.6:3.6)*p.s-.4)}
  const free=(x,z,q)=>{const c=cellAt(x,z);if(c<0||CELLS[c].kind!=='land'||edgeAt(x,z)<1.1+q*.6)return false;for(const k in MARK){if(k==='sword')continue;const c=MARK[k];if(Math.hypot(x-c.x,z-c.z)<({oak:3.6,helm:6,yard:5,hay:5,ice:6,lava:5.4,tower:6}[k]??7.4)+q)return false}if(roadD(x,z)<2.3+q*.5)return false;for(const p of PLACE)if(Math.hypot(x-p.x,z-p.z)<2.2+q)return false;return true};
  const pt=()=>{const a=r()*TAU,R=25+Math.sqrt(r())*31;return[Math.sin(a)*R,Math.cos(a)*R]};
  for(let i=0,k=0;i<20&&k<3000;k++){const[x,z]=pt(),q=.6+r()*.9;if(!free(x,z,q))continue;const v=r()*3|0;add('rock'+v,x,z,{yaw:r()*6.28,s:q,dy:-.25*q});col(x,z,1.15*q,1.6*q,(ROCKH[v]-.25)*q);i++}
  // trees by land: many in the orchard and the snow, bare trunks among the graves, none at the forge
  const WT=[26,4,3,0,7,15],cnt=[0,0,0,0,0,0];for(let k=0;k<12000;k++){const[x,z]=pt();if(!free(x,z,.7))continue;const d=CELLS[cellAt(x,z)].d;if(cnt[d]>=WT[d]||TREES.some(t=>Math.hypot(t.x-x,t.z-z)<3.3))continue;cnt[d]++;const q=.72+r()*.45;TREES.push({x,z,s:q,v:r()*3|0,y:landH(x,z),c:cellAt(x,z),...(d===GRAVE&&cnt[d]%7?{dead:1}:{})});col(x,z,.5*q)}
  for(const s of SPIRE){const o={c:-1};PLACE.push({k:'spire',x:s.x,z:s.z,y:s.y,yaw:s.a*3,s:1,team:99,...o});const yw=s.a+Math.PI;PLACE.push({k:'cata',x:s.x,z:s.z,y:s.y,yaw:yw,s:1,team:99,...o});for(const u of[-3.6,3.6])PLACE.push({k:'stand',x:s.x+Math.cos(s.a)*u+Math.sin(s.a)*1.6,z:s.z-Math.sin(s.a)*u+Math.cos(s.a)*1.6,y:s.y-.1,yaw:yw,s:1,team:(SPIRE.indexOf(s)*3+(u>0?1:0))%16,...o})}
}
