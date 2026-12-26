// The ring of Absurd Arena laid out as a Capture the Flag camp: flat trodden ground inside a palisade, the war camp and the hills round it.
// It stands in for Capture the Flag's terrain.js, so the same World class draws it.
export const S=420,N=512,CELL=S/N,WATER=-60,PX=96,PZ=96,CAPR=.01,RING=24;
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
const fbm=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f+i*17,y*f-i*9);a*=.5;f*=2.03}return s};
export const streamZ=x=>x*0;
const GA=[0,1,2,3].map(k=>k*Math.PI/2+Math.PI/4),at2=(a,r)=>[Math.sin(a)*r,Math.cos(a)*r];
export const FLAGS=GA.map((a,i)=>{const[x,z]=at2(a+.155,29.5);return{k:'gate'+i,x,z,own:i%2}});
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N);
const hills=[[-64,58,42,15],[70,-52,46,17],[-74,-44,38,12],[62,66,40,13]];
const FLAT=[]; // spots levelled for buildings: x,z,r,h
let done=false;export const baked=()=>{done=true};
export function buildTerrain(){if(done)return;done=true;for(const[k,x,z,r]of BIG)FLAT.push([x,z,r]);
  const raw=(x,z)=>{const d=Math.hypot(x,z);let h=ss(29,52,d)*(1.1+2.2*fbm(x*.018,z*.018));for(const[a,b,R,q]of hills){const e=Math.hypot(x-a,z-b)*(1+.10*Math.sin(Math.atan2(z-b,x-a)*3+a));h+=q*ss(R,8,e)*ss(34,60,d)}const e=ss(98,150,d);return h+e*(14+13*(fbm(x*.02+5,z*.02)+.4))};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2;let h=raw(x,z);for(const[a,b,r]of FLAT){const k=ss(r+7,r,Math.hypot(x-a,z-b));if(k>0)h=h*(1-k)+raw(a,b)*k}H[j*N+i]=h}
  const road=(x,z)=>{let m=99;const d=Math.hypot(x,z),a=Math.atan2(x,z);if(d>20)for(const g of GA){const e=Math.sin(a-g)*d+3.5*Math.sin(d*.06+g*3)*ss(30,60,d);if(Math.cos(a-g)>0)m=Math.min(m,Math.abs(e))}return m};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i,d=Math.hypot(x,z);const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL);
    const rd=road(x,z)+1.4*noise(x*.22,z*.22)+.5*noise(x*.9,z*.9);let p=d<130?ss(3.4,1.5,rd):0;
    // the fighting ground: bare in the middle, tufts of grass toward the fence
    p=Math.max(p,ss(24.5,15,d+5*noise(x*.13,z*.13)+2*noise(x*.5,z*.5))*.97);p=Math.max(p,ss(37,31,d+3*noise(x*.2,z*.2)+2*Math.sin(Math.atan2(x,z)*4))*.62*ss(25,28,d));
    for(const[q,w,r]of FLAT)p=Math.max(p,ss(r*.9,r*.55,Math.hypot(x-q,z-w)+noise(x*.4,z*.4)*1.5)*.7);
    GM[k]=cl((1-p)*ss(1.12,.86,sl+.2*noise(x*.2,z*.2)),0,1);RD[k]=p;const wx=Math.abs(x+8)-20,wz=Math.abs(z-74)-13;WH[k]=ss(1.5,-1.5,Math.max(wx+2*noise(x*.1,z*.1),wz+2*noise(z*.1,x*.1)))*(1-p)}
  return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z);
export const PLACE=[],TREES=[],FIRES=[];
// the big things on the skyline: key, x, z, levelled radius, yaw
const BIG=[['mill',10,56,7,Math.PI+.2],['tower',-52,-6,8,1.2],['chapel',50,-16,11,-1.1],['titanhelm',-22,-58,7,.45],['titansword',34,40,4,-2.4]];
export function populate(){if(PLACE.length)return;const r=rng(77),add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,...o};p.y=landH(x,z)+(o.dy||0);PLACE.push(p);return p};
  for(const[k,x,z,,yaw]of BIG){add(k,x,z,{yaw,dy:k==='titanhelm'?-1.2:k==='titansword'?-.5:0});if(k==='mill')add('blades',x,z,{yaw})}
  // the palisade, open at four gates
  const n=58;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(GA.some(g=>Math.abs(Math.atan2(Math.sin(a-g),Math.cos(a-g)))<.105))continue;const[x,z]=at2(a,26.5+.12*Math.sin(i*7));add('stake',x,z,{yaw:a+.03*Math.sin(i*5),s:.86+.05*Math.sin(i*3.1),dy:-.05})}
  GA.forEach((g,i)=>{for(const s of[-1,1]){const[x,z]=at2(g+s*.098,26.2);add('stand',x,z,{yaw:g+Math.PI,team:i%2});const[u,v]=at2(g+s*.135,25.6);FIRES.push(add('brazier',u,v,{yaw:g}))}const[x,z]=at2(g,31);add('fence',x+Math.cos(g)*5.4,z-Math.sin(g)*5.4,{yaw:g});add('fence',x-Math.cos(g)*5.4,z+Math.sin(g)*5.4,{yaw:g+.1})});
  // banners along the fence
  for(let i=0;i<16;i++){const a=(i+.5)/16*Math.PI*2;if(GA.some(g=>Math.abs(Math.atan2(Math.sin(a-g),Math.cos(a-g)))<.17))continue;const[x,z]=at2(a,27.4);add('stand',x,z,{yaw:a+Math.PI,team:i>>2&1,s:1.05})}
  // the camp between the gates: blue tents on two sides, red on the other two
  for(let k=0;k<4;k++){const c=k*Math.PI/2,t=k%2,put=(q,da,R,o={})=>{const[x,z]=at2(c+da,R);return add(q,x,z,{team:t,...o,yaw:c+da+Math.PI+(o.yaw||0)})};
    put('tentbig',0,41,{yaw:.1});put('tent',-.24,36.5,{yaw:.5});put('tent',.25,37,{yaw:-.5});put('tent',-.40,44,{yaw:.4,s:.9});put('tent',.42,45,{yaw:-.3,s:.95});
    put('rack',-.11,30.5,{yaw:.2});put('rack',.12,30.8,{yaw:-.2});put('barrel',.18,31);put('barrel',.205,31.5,{yaw:1});put('crate',-.19,31.2,{yaw:.4});put('crate',-.215,32,{yaw:1,s:.8});put(k%2?'cart':'hay',-.31,33,{yaw:.9});if(!(k%2))put('hay',-.35,34,{yaw:2});
    put('cata',k%2?.33:-.52,k%2?33.5:37,{yaw:Math.PI+.1,s:1})}
  for(let i=0;i<6;i++){const a=i/6*6.283+.3,x=70+Math.cos(a)*9,z=-52+Math.sin(a)*9;add('mega'+(i%2),x,z,{yaw:-a+1.57,s:.9+r()*.4,dy:-.4})}
  const busy=(x,z,m)=>{const d=Math.hypot(x,z);if(d<48)return true;const a=Math.atan2(x,z);for(const g of GA)if(Math.cos(a-g)>0&&Math.abs(Math.sin(a-g)*d+3.5*Math.sin(d*.06+g*3)*ss(30,60,d))<6+m)return true;for(const[k,bx,bz,br]of BIG)if(Math.hypot(x-bx,z-bz)<br+4+m)return true;return at(WH,x,z)>.1};
  for(let i=0,k=0;i<34&&k<900;k++){const a=r()*6.283,R=46+r()*56,x=Math.sin(a)*R,z=Math.cos(a)*R;if(busy(x,z,1))continue;const q=.6+r()*1.7;add('rock'+(r()*3|0),x,z,{yaw:r()*6.28,s:q,dy:-.25*q});i++}
  TREES.push({x:-30,z:47,s:2.3,v:3,y:landH(-30,47)});
  for(let c=0;c<15;c++){const a=r()*6.283,R=52+r()*36,cx=Math.sin(a)*R,cz=Math.cos(a)*R;for(let i=0,k=0;i<4&&k<30;k++){const x=cx+(r()-.5)*18,z=cz+(r()-.5)*18;if(busy(x,z,2)||TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.2))continue;TREES.push({x,z,s:.85+r()*.6,v:r()*3|0,y:landH(x,z)});i++}}
  for(let i=0,k=0;i<300&&k<7000;k++){const x=(r()*2-1)*190,z=(r()*2-1)*190,d=Math.hypot(x,z);if(d<96||d>186||busy(x,z,1)||r()>ss(180,100,d)*.9+.1)continue;if(TREES.some(t=>Math.hypot(t.x-x,t.z-z)<5))continue;TREES.push({x,z,s:.9+r()*.8,v:r()*3|0,y:landH(x,z)-.2,far:d>118?1:0});i++}
}
