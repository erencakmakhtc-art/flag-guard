// The floating island as plain data (no rendering): heights, masks, the 52 pieces it breaks into, colliders, fixed props.
export const S=204.8,N=256,CELL=S/N,PX=100,PZ=100,VOID=-60,RIM=84;
const cl=(x,a,b)=>x<a?a:x>b?b:x,TAU=Math.PI*2;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
const fbm=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f+i*17,y*f-i*9);a*=.5;f*=2.03}return s};

// ---- the pieces: rings cut into sectors along crooked lines. (ring, sector, u, v) <-> (x, z) works both ways.
export const RB=[0,15,32,49,66,84],SEC=[1,6,11,15,19];
const wob=[[0,0,0],[.9,.5,.3],[1.1,.8,.4],[1.2,.9,.5],[1.3,1.0,.6],[2.6,1.9,1.1]];
export const ringR=(i,a)=>i===0?0:RB[i]+wob[i][0]*Math.sin(a*3+i*1.7)+wob[i][1]*Math.sin(a*7+i*2.9)+wob[i][2]*Math.sin(a*17+i*4.1);
const jit={};const jt=(i,j)=>{const n=SEC[i];j=(j%n+n)%n;const k=i*100+j;return jit[k]??=(rng(k*31+7)()-.5)*.34};
// angle of the line between sector j-1 and j of ring i, at nominal radius r
export const cutA=(i,j,r)=>(j+jt(i,j)+i*.37)/SEC[i]*TAU+(Math.sin(r*.62+j*2.3+i)*.55+Math.sin(r*1.45+j*5.1)*.28)/Math.max(8,r);
export const at2=(i,j,u,v)=>{const r0=RB[i]+(RB[i+1]-RB[i])*v;let a;if(i===0)a=u*TAU;else{const a0=cutA(i,j,r0),a1=cutA(i,j+1,r0);a=a0+(a1-a0)*u}const r=ringR(i,a)*(1-v)+ringR(i+1,a)*v;return[Math.sin(a)*r,Math.cos(a)*r]};
export const CELLS=[];{let id=0;for(let i=0;i<5;i++)for(let j=0;j<SEC[i];j++){const c=i?at2(i,j,.5,.5):[0,0];CELLS.push({id:id++,i,j,x:c[0],z:c[1],nb:[]})}}
export const NC=CELLS.length;const first=[0];for(let i=0;i<5;i++)first.push(first[i]+SEC[i]);
// which piece lies under a point, and how far the nearest cut is (metres, roughly)
const _o={id:-1,e:0};
export function locate(x,z,o=_o){const r=Math.hypot(x,z);o.id=-1;o.e=0;if(r>RB[5]+7)return o;let a=Math.atan2(x,z);if(a<0)a+=TAU;let i=0;while(i<5&&r>=ringR(i+1,a))i++;if(i===5)return o;const A=ringR(i,a),B=ringR(i+1,a),v=(r-A)/(B-A);if(i===0){o.id=0;o.e=B-r;return o}
  const r0=RB[i]+(RB[i+1]-RB[i])*v,n=SEC[i];const base=Math.floor(a/TAU*n-i*.37);for(let k=base-1;k<=base+2;k++){const a0=cutA(i,k,r0),a1=cutA(i,k+1,r0);if(a>=a0&&a<a1){o.id=first[i]+(k%n+n)%n;o.e=Math.min(r-A,B-r,(a-a0)*r,(a1-a)*r);return o}}
  // the seam where the circle closes
  for(let k=base-n-1;k<=base-n+2;k++){const a0=cutA(i,k,r0)+TAU,a1=cutA(i,k+1,r0)+TAU;if(a>=a0&&a<a1){o.id=first[i]+(k%n+n)%n;o.e=Math.min(r-A,B-r,(a-a0)*r,(a1-a)*r);return o}}return o}
// lookup table: piece and distance to its edge
export const CN=512,CID=new Uint8Array(CN*CN),CED=new Uint8Array(CN*CN);
const ci=(x,z)=>{const u=(x/S+.5)*CN|0,v=(z/S+.5)*CN|0;return u<0||v<0||u>=CN||v>=CN||x<-S/2||z<-S/2?-1:v*CN+u};
export const cellAt=(x,z)=>{const k=ci(x,z);return k<0?-1:CID[k]===255?-1:CID[k]};
export const edgeAt=(x,z)=>{const k=ci(x,z);return k<0||CID[k]===255?0:CED[k]/20};
{const o={};for(let j=0;j<CN;j++)for(let i=0;i<CN;i++){locate((i+.5)/CN*S-S/2,(j+.5)/CN*S-S/2,o);const k=j*CN+i;CID[k]=o.id<0?255:o.id;CED[k]=o.id<0?0:Math.min(255,o.e*20)}
  const seen=new Set();for(let j=1;j<CN-1;j++)for(let i=1;i<CN-1;i++){const a=CID[j*CN+i];if(a===255)continue;for(const b of[CID[j*CN+i+1],CID[j*CN+CN+i]])if(b!==255&&b!==a){const k=a<b?a*100+b:b*100+a;if(!seen.has(k)){seen.add(k);CELLS[a].nb.push(b);CELLS[b].nb.push(a)}}else if(b===255)CELLS[a].rim=1}for(const c of CELLS)if(c.i===4)c.rim=1}
const C=(i,j)=>CELLS[first[i]+(j%SEC[i]+SEC[i])%SEC[i]];

// ---- live state of the pieces, written by the match: off = A + B*x + C*z added to the height; gone = no ground at all
export const ST=CELLS.map(()=>({A:0,B:0,C:0,gone:0}));export const pits=[];// open trapdoors {x,z,h}
export const calm=()=>{for(const s of ST){s.A=s.B=s.C=0;s.gone=0}pits.length=0};

// ---- landmarks sit in the middle of a piece, so they go down with it
export const MARK={helm:C(2,1),sword:C(2,7),mill:C(3,3),chapel:C(3,9),tower:C(3,13),camp:C(2,4),stones:C(0,0),oak:C(3,6),ruin:C(1,4),camp2:C(4,11)};
const HILL=[[MARK.helm,19,6.2,7],[MARK.sword,17,5.0,5.5],[MARK.tower,16,3.4,7],[MARK.chapel,18,2.2,10],[MARK.mill,16,3.0,6.5],[MARK.oak,15,2.4,5],[C(4,2),13,3.6,4],[C(4,16),14,4.2,4]];
const ROADS=[];{const ring=[];for(let k=0;k<=44;k++){const a=k/44*TAU,r=40+3.5*Math.sin(a*3+1)+2*Math.sin(a*5);ring.push([Math.sin(a)*r,Math.cos(a)*r])}ROADS.push(ring);for(const[a,b]of[[.35,.62],[1.75,1.5],[3.1,3.4],[4.55,4.3],[5.6,5.75]]){const L=[];for(let k=0;k<=12;k++){const t=k/12,r=6+t*76,q=a+(b-a)*t+.10*Math.sin(t*9+a);L.push([Math.sin(q)*r,Math.cos(q)*r])}ROADS.push(L)}for(const m of[MARK.helm,MARK.sword,MARK.mill,MARK.chapel,MARK.tower]){let b=null,bd=1e9;for(const p of ROADS[0]){const d=Math.hypot(p[0]-m.x,p[1]-m.z);if(d<bd){bd=d;b=p}}ROADS.push([b,[m.x*.9,m.z*.9]])}}
function roadD(x,z,o){let m=1e9;for(const r of ROADS)for(let i=0;i+1<r.length;i++){const[a,b]=r[i],[c,d]=r[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m){m=q;if(o){o.x=a+ex*t;o.z=b+ez*t;o.a=Math.atan2(ex,ez)}}}return m}
export const roadNear=(x,z)=>{const o={};o.d=roadD(x,z,o);return o};
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N);
function raw(x,z){let h=.4+2.3*fbm(x*.021+3,z*.021)+.35*noise(x*.11,z*.11);for(const[c,R,Hh,f]of HILL){const dx=x-c.x,dz=z-c.z,d=Math.hypot(dx,dz)*(1+.09*Math.sin(Math.atan2(dz,dx)*3+c.x)+.05*Math.sin(Math.atan2(dz,dx)*7));h+=Hh*ss(R,f,d)}
  for(const k in MARK){const c=MARK[k],d=Math.hypot(x-c.x,z-c.z),q=ss(9.5,5.5,d);if(q>0){c.h??=0;const b=(HILL.find(m=>m[0]===c)?.[2]||0)+.7;h=h*(1-q)+b*q}}
  // the land bulges a little toward the rim
  h+=1.2*ss(66,80,Math.hypot(x,z))*(.5+noise(x*.05,z*.05+8));return h}
let done=false;export const baked=()=>{done=true};
export function buildTerrain(){if(done)return;done=true;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2;H[j*N+i]=raw(x,z)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL);const r=Math.hypot(x,z);const rd=r<92?roadD(x,z)+1.1*noise(x*.22,z*.22)+.5*noise(x*.9,z*.9):99;let p=ss(2.7,1.0,rd);p=Math.max(p,ss(9.5,6.5,r+1.5*noise(x*.4,z*.4))*.9);for(const m of['mill','camp','camp2','ruin']){const c=MARK[m];p=Math.max(p,ss(8,5,Math.hypot(x-c.x,z-c.z)+2*noise(x*.4,z*.4))*.8)}
    let g=1-p;g*=ss(1.12,.86,sl+.2*noise(x*.2,z*.2));const e=edgeAt(x,z),rim=CELLS[Math.max(0,cellAt(x,z))].i===4;if(r>74)g*=ss(.3,1.6,e+.8*noise(x*.5,z*.5)+(rim&&r<78?9:0));GM[k]=cl(g,0,1);RD[k]=p;
    const q=C(3,1),w=C(4,7);const d=Math.min(Math.hypot((x-q.x)*1.0,z-q.z),Math.hypot(x-w.x,z-w.z))+2.4*noise(x*.15,z*.15);WH[k]=ss(9.5,7,d)*(1-p)}
  return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z),roadAt=(x,z)=>at(RD,x,z);
export function slopeN(x,z,o){const e=.6,a=landH(x+e,z)-landH(x-e,z),b=landH(x,z+e)-landH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
// what a boot meets: the land with the sinking of its piece, or nothing
export function groundH(x,z){const c=cellAt(x,z);if(c<0)return VOID;const s=ST[c];if(s.gone)return VOID;for(const p of pits)if(Math.abs(x-p.x)<p.h&&Math.abs(z-p.z)<p.h)return VOID;return at(H,x,z)+s.A+s.B*x+s.C*z}
export const COL=[];// circles {x,z,r,h,top,c}
export const PLACE=[];// props {k,x,z,y,yaw,s,team,c}
export const TREES=[];
// ten rock needles round the island: a catapult and three knights on each
export const SPIRE=Array.from({length:10},(_,i)=>{const a=(i+.5)/10*TAU,r=121+4*Math.sin(i*2.4);return{x:Math.sin(a)*r,z:Math.cos(a)*r,y:6+3.2*Math.sin(i*1.9+.6),a}});
const ROCKH=[1.17,.85,1.10],TOPS={hay:1.7,cart:1.7,barrel:1.3,crate:1.2,brazier:1.6,rack:2,stake:2.6,cata:3.4,tent:4.6,tentbig:6.4};let lk='';
export function populate(){if(PLACE.length)return;const r=rng(77),add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:99,...o};p.c=o.c??cellAt(x,z);p.y=o.y??(landH(x,z)+(o.dy||0));PLACE.push(p);lk=k;return p},col=(x,z,q,h=9,tp)=>{const t=tp??TOPS[lk];COL.push({x,z,r:q,h,c:cellAt(x,z),...(t?{top:landH(x,z)+t}:{})})};
  let m=MARK.helm;add('titanhelm',m.x,m.z,{yaw:Math.atan2(-m.x,-m.z),dy:-1.2});col(m.x,m.z,4.6);
  m=MARK.sword;add('titansword',m.x,m.z,{yaw:-.5,dy:-.5});col(m.x,m.z,1.5);
  m=MARK.mill;{const yw=Math.atan2(-m.x,-m.z);add('mill',m.x,m.z,{yaw:yw});col(m.x,m.z,3.3);add('blades',m.x+Math.sin(yw)*3,m.z+Math.cos(yw)*3,{yaw:yw,y:landH(m.x,m.z)+8.1,c:m.id,dyn:1});for(const[a,b,k,q]of[[-5,3.5,'hay',.9],[-6.2,1.2,'hay',.9],[5.2,3.4,'cart',1.3],[3.9,4.8,'barrel',.5]]){const x=m.x+Math.cos(yw)*a+Math.sin(yw)*b,z=m.z-Math.sin(yw)*a+Math.cos(yw)*b;add(k,x,z,{yaw:r()*6});col(x,z,q)}}
  m=MARK.chapel;{const yw=Math.atan2(m.x,m.z)+Math.PI/2;add('chapel',m.x,m.z,{yaw:yw});const c=Math.cos(yw),s=Math.sin(yw);for(const[a,b]of[[-4.2,-6],[-4.2,-3],[-4.2,0],[-4.2,3],[-4.2,6],[4.2,-6],[4.2,-3],[4.2,3],[4.2,6],[-2.6,-7.5],[0,-7.5],[2.6,-7.5],[-3.2,7.5],[3.2,7.5]])col(m.x+a*c+b*s,m.z-a*s+b*c,1.0)}
  m=MARK.tower;add('tower',m.x,m.z,{yaw:.4});col(m.x,m.z,4.0);
  for(let i=0;i<8;i++){const a=i/8*TAU+.2,x=Math.sin(a)*11.2,z=Math.cos(a)*11.2,q=.85+r()*.35;const p=add('mega'+(i%2),x,z,{yaw:a,s:q,dy:-.4});col(x,z,.8,9,(i%2?2.6:3.6)*p.s-.4)}
  const tents=(m,n)=>{const a0=Math.atan2(m.x,m.z);[[0,5.6,'tentbig',4.4,1],[-6.5,1,'tent',2.6,.85],[6.5,1,'tent',2.6,.85]].forEach(([u,v,k,q,s],i)=>{const x=m.x+Math.cos(a0)*u+Math.sin(a0)*v*.7,z=m.z-Math.sin(a0)*u+Math.cos(a0)*v*.7;add(k,x,z,{yaw:a0+Math.PI,s,team:n+i});col(x,z,q)});for(const u of[-3.4,3.4]){const x=m.x+Math.cos(a0)*u-Math.sin(a0)*4,z=m.z-Math.sin(a0)*u-Math.cos(a0)*4;add('brazier',x,z);col(x,z,.5)}const x=m.x-Math.cos(a0)*6-Math.sin(a0)*4,z=m.z+Math.sin(a0)*6-Math.cos(a0)*4;add('rack',x,z,{yaw:a0});col(x,z,.8)};tents(MARK.camp,2);tents(MARK.camp2,6);
  // a ruined yard of low walls near the middle
  m=MARK.ruin;for(const[a,b,y]of[[-5,-3,0],[5,2.5,0],[-1.5,5.5,1.57],[2.5,-5.5,1.57]]){const x=m.x+a,z=m.z+b;add('lowwall',x,z,{yaw:y+1.57,dy:-.1});for(const k of[-1.5,-.5,.5,1.5])col(x+(y?k:0),z+(y?0:k),.55,1.4,1.25)}
  // a wooden rail here and there at the rim, and stakes
  for(let i=0;i<12;i++){const a=(i+.3)/12*TAU,R=ringR(5,a)-2.4,x=Math.sin(a)*R,z=Math.cos(a)*R;if(edgeAt(x,z)<1.9)continue;add('fence',x,z,{yaw:a+(r()-.5)*.3})}
  const free=(x,z,q)=>{if(cellAt(x,z)<0||edgeAt(x,z)<1.3+q*.6)return false;for(const k in MARK){const c=MARK[k];if(Math.hypot(x-c.x,z-c.z)<(k==='oak'?4:9.2)+q)return false}if(at(RD,x,z)>.05)return false;for(const p of PLACE)if(Math.hypot(x-p.x,z-p.z)<2.6+q)return false;return true};
  for(let i=0,k=0;i<26&&k<3000;k++){const a=r()*TAU,R=16+Math.sqrt(r())*66,x=Math.sin(a)*R,z=Math.cos(a)*R,q=.7+r()*1.1;if(!free(x,z,q))continue;const v=r()*3|0;add('rock'+v,x,z,{yaw:r()*6.28,s:q,dy:-.25*q});col(x,z,1.15*q,1.6*q,(ROCKH[v]-.25)*q);i++}
  for(let i=0,k=0;i<9&&k<900;k++){const a=r()*TAU,R=18+Math.sqrt(r())*58,x=Math.sin(a)*R,z=Math.cos(a)*R;if(!free(x,z,1))continue;const g=r()<.5?'crate':r()<.6?'barrel':'hay';add(g,x,z,{yaw:r()*6});col(x,z,g==='hay'?.9:g==='crate'?.7:.5);i++}
  m=MARK.oak;TREES.push({x:m.x,z:m.z,s:2.3,v:3,y:landH(m.x,m.z),c:m.id});col(m.x,m.z,1.4);
  for(let i=0,k=0;i<66&&k<9000;k++){const a=r()*TAU,R=17+Math.sqrt(r())*65,x=Math.sin(a)*R,z=Math.cos(a)*R;if(noise(x*.035+4,z*.035)<.02||!free(x,z,.8))continue;if(TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.0))continue;const q=.8+r()*.55;TREES.push({x,z,s:q,v:r()*3|0,y:landH(x,z),c:cellAt(x,z)});col(x,z,.55*q);i++}
  for(const s of SPIRE){const o={c:-1};PLACE.push({k:'spire',x:s.x,z:s.z,y:s.y,yaw:s.a*3,s:1,team:99,...o});const yw=s.a+Math.PI;PLACE.push({k:'cata',x:s.x,z:s.z,y:s.y,yaw:yw,s:1,team:99,...o});for(const u of[-3.6,3.6])PLACE.push({k:'stand',x:s.x+Math.cos(s.a)*u+Math.sin(s.a)*1.6,z:s.z-Math.sin(s.a)*u+Math.cos(s.a)*1.6,y:s.y-.1,yaw:yw,s:1,team:(SPIRE.indexOf(s)*3+(u>0?1:0))%16,...o})}
}
