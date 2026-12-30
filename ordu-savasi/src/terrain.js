// The battlefield as plain data (no rendering): heights, masks, roads, colliders, prop placement.
export const S=420,N=512,CELL=S/N,WATER=-.95,PX=96,PZ=140;
// level places of the land (hills, mill, chapel, oak, tower); trees and roads keep clear of them
const PADS=[{k:'helm',x:-58,z:22,own:-1,hill:1},{k:'sword',x:58,z:-22,own:-1,hill:1},{k:'mill',x:42,z:68,own:0},{k:'chapel',x:-42,z:-68,own:1},{k:'oak',x:-40,z:82,own:0},{k:'tower',x:40,z:-82,own:1}];
export const CAMP=[{x:0,z:124},{x:0,z:-124}],CATA=[{x:0,z:116},{x:0,z:-116}];
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
const fbm=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f+i*17,y*f-i*9);a*=.5;f*=2.03}return s};
export const streamZ=x=>.35*x+9*Math.sin(x*.055);
export const streamD=(x,z)=>{const s=.35+.495*Math.cos(x*.055);return Math.abs(z-streamZ(x))/Math.sqrt(1+s*s)};
const half=[[[0,124],[0,96],[-5,52],[-1,14],[0,0]],[[0,96],[20,84],[42,68]],[[0,96],[-22,92],[-40,82]],[[-5,52],[-30,42],[-46,34],[-58,22]],[[42,68],[60,44],[64,20],[58,-22]]];
export const ROADS=[...half,...half.map(r=>r.map(([x,z])=>[-x,-z]))];
function roadD(x,z){let m=1e9;for(const r of ROADS)for(let i=0;i+1<r.length;i++){const[a,b]=r[i],[c,d]=r[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m)m=q}return m}
function hill(x,z,cx,cz,R,H,f){const dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz)*(1+.10*Math.sin(Math.atan2(dz,dx)*3+cx)+.05*Math.sin(Math.atan2(dz,dx)*7));return H*ss(R,f,d)}
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N);
function raw(x,z){let h=.9+1.7*(fbm(x*.016,z*.016)+fbm(-x*.016,-z*.016));
  h+=hill(x,z,-58,22,40,15.5,9)+hill(x,z,58,-22,40,15.5,9);h+=hill(x,z,42,68,30,2.6,10)+hill(x,z,-42,-68,30,2.6,10)+hill(x,z,-40,82,26,2.2,9)+hill(x,z,40,-82,26,2.2,9);
  for(const c of CAMP){const d=Math.hypot(x-c.x,(z-c.z)*1.1),k=ss(34,16,d);h=h*(1-k)+3.2*k}
  for(const f of PADS){const d=Math.hypot(x-f.x,z-f.z),k=ss(11,6,d);if(k>0){const b=f.hill?16.9:f.own===0||f.own===1?(f.k==='mill'||f.k==='chapel'?3.7:3.3):3;h=h*(1-k)+b*k}}
  const ex=ss(PX+2,PX+42,Math.abs(x)),ez=ss(PZ+4,PZ+42,Math.abs(z)),e=Math.min(1,ex+ez);h+=e*(15+13*(fbm(x*.02+5,z*.02)+.4));
  const sd=streamD(x,z),w=3.6+.8*noise(x*.08,3);h=h*(1-ss(17,5,sd)*(1-.55*e))+(-.1)*ss(17,5,sd)*(1-.55*e);h=h*(1-ss(w+3.2,w-1.5,sd))+-1.65*ss(w+3.2,w-1.5,sd);return h}
let done=false;
// the page loads the baked field (data/land.z); without it the same field is computed, which takes over a second
export const baked=()=>{done=true;ford();mounts()};
// ankle-deep water from bank to bank, so the lines can meet in the stream
function ford(){for(let k=0;k<N*N;k++)if(H[k]<-1.05)H[k]=-1.05+(H[k]+1.05)*.12}
// ---- the two mountains. Each side has one behind its line: a ledge for the commander at TOP metres, a rocky peak behind it, and a way down on either hand.
// Local coordinates: X to the right, Z away from the stream, so (X,Z) is (x,z) for the blue side and (-x,-z) for the red one.
export const TOP=19,LED={x:20,z0:44,z1:61},HOME=[{x:0,z:46.6},{x:0,z:-46.6}],RAMP={z:52.5,x1:57,w:3.6};
// the catapults stand at the two ends of the ledge
export const ARMS=[[{x:-16.5,z:57.5},{x:16.5,z:57.5}],[{x:16.5,z:-57.5},{x:-16.5,z:-57.5}]];
const rampH=x=>{const t=cl((Math.abs(x)-LED.x+2)/(RAMP.x1-LED.x+2),0,1);return TOP*(1-t)+1.6*t};
function mounts(){const box=(X,Z)=>Math.hypot(Math.max(0,Math.abs(X)-LED.x),Math.max(0,LED.z0-Z,Z-LED.z1)),sm=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.max(a,b)+h*h*k*.25};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,s=z>0?1:-1,X=x*s,Z=z*s;if(Math.abs(X)>66||Z<18||Z>116)continue;const k=j*N+i,h0=H[k],n1=noise(X*.09+s*3,Z*.09),n2=noise(X*.31,Z*.31+s*7),n3=noise(X*.9,Z*.9);
    // peak: a broken crest behind the ledge
    const px=X/31,pz=(Z-79)/24,d=Math.hypot(px,pz)*(1+.10*n1),cr=1-Math.abs(noise(X*.062+5*s,Z*.062+2))*1.35;let m=Math.pow(cl(1-d,0,1),.82)*(34+15*cr)+2.2*n2*ss(1,.7,d);
    // body of the ledge: steep in front, never undercut
    const q=box(X*(1+.02*n1),Z)+(n2*.9+n1*.8)*ss(.5,4,box(X,Z));const b=TOP*Math.pow(cl(1-q/14.5,0,1),1.5);m=sm(m,b,3);
    const rz=Math.abs(Z-RAMP.z)-RAMP.w,rh=rampH(X);if(Math.abs(X)>LED.x-3){const e=Math.max(0,rz)+(n2*.7)*ss(0,3,rz);m=sm(m,rh-Math.max(0,e)*1.25-Math.max(0,Math.abs(X)-RAMP.x1)*.6,2)}
    let h=sm(h0,m,2.5);if(m<h0-2.5)h=h0;
    // level ground on the ledge and the ways down
    const L=ss(1.6,0,box(X,Z)),Rm=Math.abs(X)>LED.x-3?ss(RAMP.w+1.6,RAMP.w-.6,Math.abs(Z-RAMP.z))*ss(RAMP.x1+5,RAMP.x1-4,Math.abs(X)):0;h=h*(1-L)+(TOP+.10*n3)*L;if(L<1)h=h*(1-Rm*(1-L))+(Math.max(rh,h0)+.08*n3)*Rm*(1-L);
    const on=cl((h-h0)/1.5,0,1);H[k]=h;if(on>0){const pth=Math.max(Rm*.95,L*ss(5.5,2.5,Math.hypot(X*.55,Z-49)+n2)*.9);RD[k]=RD[k]*(1-on)+pth*on;const gz=(1-pth)*ss(27,20,h+3*n1);GM[k]=GM[k]*(1-on)+gz*on;WH[k]*=1-on}}
  // steep faces carry no grass
  for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2;if(Math.abs(x)>66||Math.abs(z)<18||Math.abs(z)>116)continue;const k=j*N+i,sl=Math.hypot(H[k+1]-H[k-1],H[k+N]-H[k-N])/(2*CELL);GM[k]*=ss(1.05,.75,sl)}}
// is this place on the mountain of that side, and how far up
export const onLedge=(t,x,z)=>{const s=t?-1:1;return Math.abs(x)<LED.x+3&&z*s>LED.z0-4&&z*s<LED.z1+4};
// the way up to a ledge (or down from it) for whoever walks: the next point to make for, or null when the way is free
export function climb(ax,az,bx,bz){for(const s of[1,-1]){const X=ax*s,Z=az*s,U=bx*s,V=bz*s,aX=Math.abs(X),up=V>LED.z0-3&&V<66&&Math.abs(U)<LED.x+2,on=Math.abs(Z-RAMP.z)<5.5&&aX>LED.x-1&&aX<RAMP.x1+3,here=Z>LED.z0-2.5&&Z<66&&aX<RAMP.x1-6&&groundH(ax,az)>4.5;if(!up&&!here)continue;const sg=aX>3?Math.sign(X):Math.sign(U)||1;
    if(up)return aX<LED.x+1&&Z>LED.z0-2&&Z<66?null:on?[sg*(LED.x-2)*s,(RAMP.z-.5)*s]:here&&aX>LED.x?[X*s,RAMP.z*s]:[sg*(RAMP.x1+1)*s,RAMP.z*s];
    return aX>LED.x-3&&on||aX>LED.x-3&&Math.abs(Z-RAMP.z)<3?[sg*(RAMP.x1+4)*s,RAMP.z*s]:[sg*(LED.x)*s,RAMP.z*s]}return null}
export function buildTerrain(){if(done)return;done=true;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;H[k]=raw(x,z)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL);const rd=Math.abs(x)<120&&Math.abs(z)<160?roadD(x,z)+1.5*noise(x*.22,z*.22)+.5*noise(x*.9,z*.9):99;let p=ss(3.3,1.3,rd);for(const f of PADS){const d=Math.hypot(x-f.x,z-f.z)+noise(x*.5,z*.5);p=Math.max(p,ss(6.2,4.2,d)*.85)}for(const c of CAMP)p=Math.max(p,ss(19,12,Math.hypot(x-c.x,z-c.z)+3*noise(x*.2,z*.2))*.95);
    let g=1-p;g*=ss(-.75,-.25,H[k]);g*=ss(1.12,.86,sl+.2*noise(x*.2,z*.2));GM[k]=cl(g,0,1);RD[k]=p;
    const wx=Math.abs(Math.abs(x)-66),wz=Math.abs(Math.abs(z)-80);WH[k]=x*z>0?ss(1.5,-1.5,Math.max(wx-15+2*noise(x*.1,z*.1),wz-13+2*noise(z*.1,x*.1)))*(1-p):0}
  ford();mounts();return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z);
export const BR={len:9.6,w:2.6,yaw:Math.atan2(-.0,1)}; // bridge along z over the stream
export function groundH(x,z){const h=at(H,x,z);if(Math.abs(x)<BR.w&&Math.abs(z)<BR.len){const b=1.55*(1-(z/BR.len)**2)+.18;return b>h?b:h}return h}
export function slopeN(x,z,o){const e=.6,a=landH(x+e,z)-landH(x-e,z),b=landH(x,z+e)-landH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
export const COL=[]; // circles {x,z,r,h}
export const FLAGS=[]; // war banners {x,z,team}
export const PLACE=[]; // props {k,x,z,y,yaw,s,team,ry}
export const TREES=[]; // {x,z,s,v,far}
export const cataAt=t=>CATA[t];
// how high an arrow is stopped by the low things of the field; everything else counts as tall
const ROCKH=[1.17,.85,1.10],TOPS={hay:1.7,cart:1.7,barrel:1.3,crate:1.2,brazier:1.6,rack:2,stake:2.6,cata:3.4,tent:4.6,tentbig:6.4};let lk='';
export function populate(){if(PLACE.length)return;const r=rng(77),add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,...o};p.y=(o.abs?0:landH(x,z))+(o.dy||0);PLACE.push(p);lk=k;return p},col=(x,z,q,h=9,tp)=>{const t=tp??TOPS[lk];COL.push({x,z,r:q,h,...(t?{top:landH(x,z)+t}:{})})};
  const sym=f=>{f(1,0);f(-1,1)};
  // landmarks
  add('titanhelm',-64,13,{yaw:.7,s:1,dy:-1.2});col(-64,13,4.6);add('titansword',64,-13,{yaw:-.5,dy:-.5});col(64,-13,1.5);
  for(let i=0;i<7;i++){const a=i/7*6.283+.3;const x=-58+Math.cos(a)*11.2,z=22+Math.sin(a)*11.2;if(Math.hypot(x+64,z-13)<7)continue;const m=add('mega'+(i%2),x,z,{yaw:-a+1.57+r()*.3,s:.8+r()*.4,dy:-.4});col(x,z,.8,9,(i%2?2.6:3.6)*m.s-.4);const u=58+Math.cos(a+3.14)*11.2,v=-22+Math.sin(a+3.14)*11.2;if(Math.hypot(u-64,v+13)>4){const m=add('mega'+(1-i%2),u,v,{yaw:-a+r()*.3,s:.8+r()*.4,dy:-.4});col(u,v,.8,9,(i%2?3.6:2.6)*m.s-.4)}}
  add('mill',50,76,{yaw:-2.35});col(50,76,3.3);add('blades',50,76,{yaw:-2.35,dyn:1});
  add('hay',36,77,{yaw:.4});col(36,77,.9);add('hay',38.5,78,{yaw:1.7});col(38.5,78,.9);add('cart',34,63,{yaw:.8});col(34,63,1.3);add('barrel',46,79.5);add('barrel',45,80.2,{yaw:1});add('crate',53,71,{yaw:.3});col(53,71,.7);
  add('chapel',-49,-75,{yaw:.70});for(const[a,b]of[[-4.2,-6],[-4.2,-3],[-4.2,0],[-4.2,3],[-4.2,6],[4.2,-6],[4.2,-3],[4.2,3],[4.2,6],[-2.6,-7.5],[0,-7.5],[2.6,-7.5],[-3.2,7.5],[3.2,7.5]]){const c=Math.cos(.7),s=Math.sin(.7);col(-49+a*c+b*s,-75-a*s+b*c,1.0)}
  add('tower',48,-90,{yaw:.4});col(48,-90,4.0);add('crate',42,-90,{yaw:.7});col(42,-90,.7);add('crate',43.2,-91,{yaw:.2,s:.8});add('barrel',36,-88);col(36,-88,.5);
  add('bridge',0,0,{abs:1});for(const s of[-1,1])for(let i=-8;i<=8;i+=1)COL.push({x:s*3.0,z:i,r:.42,h:9,top:1.55*(1-(i/BR.len)**2)+1.25});
  // camps
  sym((s,t)=>{const c=CAMP[t],R=(x,z)=>[x*s,c.z+z*s],yw=s>0?0:Math.PI;const put=(k,x,z,o={},q=0)=>{const[a,b]=R(x,z);add(k,a,b,{team:t,...o,yaw:(o.yaw||0)+yw});if(q)col(a,b,q)};
    put('tent',-13,8,{yaw:2.3},3.0);put('tent',13,8,{yaw:-2.3},3.0);put('tent',-19,-2,{yaw:1.8,s:.85},2.6);put('tent',19,-2,{yaw:-1.8,s:.85},2.6);put('tentbig',0,14,{yaw:Math.PI},4.4);
    for(let i=-9;i<=9;i++){const a=i/9*2.3;put('stake',Math.sin(a)*27,6+Math.cos(a)*21,{yaw:a},1.1)}
    for(const x of[-7,7]){put('brazier',x,-10,{},.5);}put('rack',-8,4,{yaw:.5},.8);put('rack',8,4,{yaw:-.5},.8);put('barrel',-5.5,9,{},.5);put('barrel',-6.5,9.6);put('crate',6,9.4,{yaw:.4},.7);
    });
  // the ledges: two catapults, braziers at the edge, banners behind the commander, broken rock at the foot of the peak
  for(const t of[0,1]){const s=t?-1:1,yw=t?0:Math.PI;ARMS[t].forEach((a,i)=>{add('cata',a.x,a.z,{yaw:yw+(i?-.10:.10),npc:1,team:t});col(a.x,a.z,1.6)});for(const x of[-10.5,10.5]){add('brazier',x*s,45.4*s,{team:t});col(x*s,45.4*s,.5)}
    for(const x of[-6.2,6.2,-19,19]){const z=Math.abs(x)>10?46:54.5;add('pole',x*s,z*s,{yaw:0,team:t});col(x*s,z*s,.25);FLAGS.push({x:x*s,z:z*s,team:t})}
    for(const[x,z,q,k]of[[-8.5,60.5,1.7,0],[4,61.5,2.1,1],[9.5,60,1.3,2],[-2.5,61.5,1.2,2],[-14,62,1.5,1],[21,59.5,1.6,0],[-21.5,60,1.4,1]]){add('rock'+k,x*s,z*s,{yaw:x*1.7,s:q,dy:-.3*q});col(x*s,z*s,1.1*q)}
    for(const[x,z,q]of[[-33,36,1.5],[12,31,1.8],[-9,32,1.3],[36,38,1.7],[24,33,1.1]]){const X=x*s,Z=z*s;add('rock'+((x*x|0)%3),X,Z,{yaw:x,s:q,dy:-.35*q});col(X,Z,1.1*q)}
    add('rack',-13.2*s,51*s,{yaw:yw+1.2,team:t});col(-13.2*s,51*s,.8);add('crate',12.8*s,55.5*s,{yaw:.4,team:t});col(12.8*s,55.5*s,.7);add('barrel',13.9*s,54.3*s,{team:t})}
  // field
  for(const[x,z,y]of[[28,57,.3],[31.5,56,.25],[56,57,-.9],[58,54,-1.1]]){add('fence',x,z,{yaw:y});add('fence',-x,-z,{yaw:y+Math.PI})}
  for(const[x,z]of[[14,38],[-20,60],[24,14],[-26,-2],[76,40],[-82,52],[-80,-30],[20,100],[-72,0]])for(const s of[1,-1]){const k='rock'+(r()*3|0),q=.8+r()*1.3;add(k,x*s,z*s,{yaw:r()*6.28,s:q,dy:-.25*q});col(x*s,z*s,1.15*q,1.6*q,(ROCKH[k[4]]-.25)*q)}
  for(let i=0;i<26;i++){const x=(r()*2-1)*200*.45,z0=streamZ(x),sg=r()<.5?-1:1,z=z0+sg*(4.4+r()*2.2);if(Math.abs(x)<6)continue;const q=.3+r()*.55;const v=r()*3|0;add('rock'+v,x,z,{yaw:r()*6.28,s:q,dy:-.15});if(q>.6)col(x,z,.9*q,1.4*q,ROCKH[v]*q-.15)}
  // trees: clumps inside, forest outside
  const free=(x,z,m)=>{{const s=z>0?1:-1,X=Math.abs(x),Z=z*s;if(X<LED.x+4&&Z>26&&Z<104||X<62&&Z>40&&Z<64||X<34&&Z>26&&Z<100)return false}for(const f of PADS)if(Math.hypot(x-f.x,z-f.z)<(f.hill?20:13)+m)return false;for(const c of CAMP)if(Math.hypot(x-c.x,z-c.z)<30+m)return false;if(at(RD,x,z)>.02||streamD(x,z)<8)return false;for(const p of PLACE)if(Math.hypot(x-p.x,z-p.z)<4+m)return false;return true};
  TREES.push({x:-47,z:88,s:2.6,v:3,y:landH(-47,88)});col(-47,88,1.5);
  for(const[cx,cz,n]of[[-14,34,3],[20,44,3],[-78,66,6],[74,96,5],[-20,104,3],[84,8,5],[-88,28,5],[-62,56,3],[24,28,2],[-36,58,3]])for(const s of[1,-1])for(let i=0,k=0;i<n&&k<40;k++){const x=(cx+(r()-.5)*20)*s,z=(cz+(r()-.5)*20)*s;if(!free(x,z,0)||Math.abs(x)>PX-2)continue;if(TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.2))continue;const q=.85+r()*.55;TREES.push({x,z,s:q,v:r()*3|0,y:landH(x,z)});col(x,z,.55*q);i++}
  for(let i=0,k=0;i<420&&k<9000;k++){const x=(r()*2-1)*196,z=(r()*2-1)*200;const e=Math.max(Math.abs(x)-PX,Math.abs(z)-PZ);if(e<2||streamD(x,z)<7)continue;if(r()>ss(80,0,e)*.9+.1)continue;if(TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.6))continue;TREES.push({x,z,s:.9+r()*.8,v:r()*3|0,y:landH(x,z)-.2,far:e>16?1:0});i++}
}
