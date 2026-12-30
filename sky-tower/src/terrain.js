// The valley as plain data (no rendering): heights, masks, roads, river, fields, woods and the village around the tower.
export const S=600,N=512,CELL=S/N,WATER=-1.1;
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
const fbm=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f+i*17,y*f-i*9);a*=.5;f*=2.03}return s};
export const GREEN=2.2;// height of the village green
// the river comes down from the north-west, runs round the village and fills a lake in the east
const RIV=[[-300,-150],[-190,-128],[-120,-74],[-92,-8],[-84,58],[-36,100],[34,104],[92,82],[138,40]];
export const LAKE={x:172,z:18,r:52};
export const ROADS=[[[0,26],[2,50],[-4,78],[2,104],[10,140],[-6,200]],[[-8,14],[-40,24],[-64,18],[-88,20],[-130,34],[-190,22]],[[16,6],[48,-6],[84,-34],[120,-80],[150,-140]],[[-10,-14],[-30,-48],[-22,-96],[-60,-160]],[[48,-6],[78,14],[116,14]]];
const FIELDS=[[60,-70,20,14,.4],[92,-96,16,20,.2],[36,-104,17,12,-.3],[-128,70,20,13,.3],[-150,-10,16,20,-.2],[-46,150,22,15,.1],[44,150,18,14,-.2],[100,132,20,14,.5],[-110,130,16,18,-.4],[150,110,16,13,.3],[-64,-120,16,12,.5]];
const segD=(L,x,z)=>{let m=1e9;for(let i=0;i+1<L.length;i++){const[a,b]=L[i],[c,d]=L[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m)m=q}return m};
// smooth the river's corners once
const RV=(()=>{let L=RIV;for(let k=0;k<3;k++){const o=[L[0]];for(let i=0;i+1<L.length;i++){const a=L[i],b=L[i+1];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(L[L.length-1]);L=o}return L})();
const RD2=ROADS.map(L=>{for(let k=0;k<2;k++){const o=[L[0]];for(let i=0;i+1<L.length;i++){const a=L[i],b=L[i+1];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(L[L.length-1]);L=o}return L});
export const riverD=(x,z)=>Math.min(segD(RV,x,z)-6,(Math.hypot(x-LAKE.x,(z-LAKE.z)*1.15)*(1+.13*noise(x*.03,z*.03))-LAKE.r));
const roadD=(x,z)=>{let m=1e9;for(const r of RD2)m=Math.min(m,segD(r,x,z));return m};
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N);
function raw(x,z){const r=Math.hypot(x,z);let h=4+5*fbm(x*.011+3,z*.011)+3.4*fbm(x*.03-7,z*.03+2,3);h=h*(1-.35)+GREEN*.35;
  const k=ss(74,38,r*(1+.10*noise(x*.03,z*.03)));h=h*(1-k)+GREEN*k;
  const e=ss(170,300,r+26*fbm(x*.012,z*.012));h+=e*(34+30*fbm(x*.017+5,z*.017));
  const d=riverD(x,z);h=h*(1-ss(20,2,d))+.35*ss(20,2,d);h=h*(1-ss(3.4,-2.2,d))-3.2*ss(3.4,-2.2,d);
  // the bridges keep the banks up
  return h}
let done=false;export const baked=()=>{done=true};
export function buildTerrain(){if(done)return;done=true;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2;H[j*N+i]=raw(x,z)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i,a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL),r=Math.hypot(x,z);
    const rd=roadD(x,z)+1.5*noise(x*.22,z*.22)+.5*noise(x*.9,z*.9);let p=ss(3.6,1.4,rd);
    p=Math.max(p,ss(15.5,10,r+2.4*noise(x*.24,z*.24)+.8*noise(x*.7,z*.7))*.95);
    let g=1-p;g*=ss(-.95,-.3,H[k]);g*=ss(1.12,.86,sl+.2*noise(x*.2,z*.2));GM[k]=cl(g,0,1);RD[k]=p;
    let wh=0;for(const[fx,fz,a1,b1,w]of FIELDS){const c=Math.cos(w),s=Math.sin(w),u=(x-fx)*c+(z-fz)*s,v=-(x-fx)*s+(z-fz)*c;wh=Math.max(wh,ss(1.5,-1.5,Math.max(Math.abs(u)-a1+1.4*noise(x*.1,z*.1),Math.abs(v)-b1+1.4*noise(z*.1,x*.1)))*(Math.abs(((u+100)%7)-3.5)>.35?1:.25))}WH[k]=wh*(1-p)*ss(2,6,riverD(x,z))}
  return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z);
export function slopeN(x,z,o){const e=.6,a=landH(x+e,z)-landH(x-e,z),b=landH(x,z+e)-landH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
export const TREES=[];
// where woods may stand; keep: circles that must stay free [{x,z,r}]
export function woods(keep){const r=rng(77),free=(x,z,m)=>{if(at(RD,x,z)>.02||at(WH,x,z)>.05||riverD(x,z)<4)return false;for(const k of keep)if(Math.hypot(k.x-x,k.z-z)<k.r+m)return false;return true};
  const tree=(x,z,s,v)=>TREES.push({x,z,s,v,y:landH(x,z)-.1});const apart=(x,z,d)=>!TREES.some(t=>Math.abs(t.x-x)<d&&Math.abs(t.z-z)<d&&Math.hypot(t.x-x,t.z-z)<d);
  for(const[x,z,s]of[[-27,-17,1.9],[30,17,1.7],[-52,52,2.1],[64,34,2.0],[24,-46,1.9],[-70,-30,2.1]])if(free(x,z,1))tree(x,z,s,3);
  for(let i=0,k=0;i<70&&k<4000;k++){const a=r()*6.283,q=34+r()*76,x=Math.sin(a)*q,z=Math.cos(a)*q;if(!free(x,z,3)||!apart(x,z,6))continue;tree(x,z,.8+r()*.6,r()*3|0);i++}
  for(let i=0,k=0;i<620&&k<16000;k++){const x=(r()*2-1)*280,z=(r()*2-1)*280,q=Math.hypot(x,z);if(q<80||q>285)continue;const d=noise(x*.021+40,z*.021)+.35*noise(x*.07,z*.07+9)+ss(150,240,q)*.55;if(d<.12&&r()>.03||!free(x,z,3)||!apart(x,z,5.2))continue;tree(x,z,.95+r()*.9,r()*3|0);i++}}
