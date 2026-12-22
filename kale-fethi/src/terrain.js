// The battlefield as plain data (no rendering): heights, masks, roads, colliders, prop placement.
export const S=420,N=512,CELL=S/N,WATER=-.95,PX=148,PZ=150;
// The places to be won. k: what stands there, own: who holds it at the start (0 the player, 1 the lord, 2 outlaws), n: guards, r: size of the level ground, pay: men who join when it is freed
export const SITES=[
  {k:'home',x:0,z:124,own:0,n:0,r:20,pay:0,h:3.2},
  {k:'village',x:-42,z:86,own:2,n:8,r:17,pay:6,h:3.4,v:0},
  {k:'mill',x:54,z:82,own:2,n:11,r:15,pay:5,h:4.2},
  {k:'camp',x:-106,z:66,own:2,n:18,r:16,pay:8,h:5},
  {k:'tower',x:112,z:64,own:2,n:14,r:14,pay:6,h:5.5,bows:.5},
  {k:'helm',x:-62,z:20,own:2,n:20,r:13,pay:7,h:16.9},
  {k:'town',x:46,z:-34,own:2,n:27,r:21,pay:14,h:3.8,v:1},
  {k:'hamlet',x:-122,z:-18,own:2,n:12,r:15,pay:6,h:3.6,v:2},
  {k:'chapel',x:-66,z:-74,own:1,n:14,r:15,pay:6,h:4.6},
  {k:'sword',x:104,z:-66,own:1,n:17,r:13,pay:7,h:16.9}];
export const CAPR=6.5;
// the lord's castle: middle of the yard, half sizes to the middle of the wall, the gate faces the player's side
export const CASTLE={x:0,z:-112,w:26,d:21,h:12,gate:{x:0,z:-91},wh:6.1};
export const inCastle=(x,z,m=0)=>Math.abs(x-CASTLE.x)<CASTLE.w+m&&Math.abs(z-CASTLE.z)<CASTLE.d+m;
export const CAMP=[{x:0,z:124},{x:0,z:-104}];
const PADS=SITES.slice(1);
const cl=(x,a,b)=>x<a?a:x>b?b:x;export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const P=new Uint8Array(512);{const r=rng(11),a=[...Array(256).keys()];for(let i=255;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}for(let i=0;i<512;i++)P[i]=a[i&255]}
export function noise(x,y){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,f=u*u*u*(u*(u*6-15)+10),g=v*v*v*(v*(v*6-15)+10);const G=(i,j,a,b)=>{const h=P[P[(X+i)&255]+((Y+j)&255)]/256*6.2832;return Math.cos(h)*a+Math.sin(h)*b};const a=G(0,0,u,v),b=G(1,0,u-1,v),c=G(0,1,u,v-1),d=G(1,1,u-1,v-1);return(a+(b-a)*f+(c+(d-c)*f-a-(b-a)*f)*g)*1.5}
const fbm=(x,y,o=4)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f+i*17,y*f-i*9);a*=.5;f*=2.03}return s};
export const streamZ=x=>.35*x+9*Math.sin(x*.055);
export const streamD=(x,z)=>{const s=.35+.495*Math.cos(x*.055);return Math.abs(z-streamZ(x))/Math.sqrt(1+s*s)};
export const ROADS=[[[0,124],[0,100],[-6,54],[-1,14],[0,0],[0,-14],[3,-40],[0,-62],[0,-91],[0,-112]],[[-1,98],[-20,95],[-42,86]],[[0,100],[24,92],[54,82]],[[-42,86],[-74,80],[-106,66]],[[54,82],[84,78],[112,64]],[[-42,86],[-46,58],[-62,20]],[[3,-24],[22,-32],[46,-34]],[[-106,66],[-124,34],[-122,-18]],[[112,64],[112,20],[92,-14],[46,-34]],[[46,-34],[76,-48],[104,-66]],[[-122,-18],[-104,-50],[-66,-74]],[[-66,-74],[-34,-70],[0,-62]],[[-62,20],[-86,4],[-122,-18]]];
function roadD(x,z){let m=1e9;for(const r of ROADS)for(let i=0;i+1<r.length;i++){const[a,b]=r[i],[c,d]=r[i+1],ex=c-a,ez=d-b,t=cl(((x-a)*ex+(z-b)*ez)/(ex*ex+ez*ez),0,1),q=Math.hypot(x-a-ex*t,z-b-ez*t);if(q<m)m=q}return m}
const FIELDS=[[78,98,15,11],[-70,104,13,10],[24,72,9,10],[74,-10,15,11],[14,-58,8,9],[-96,-32,11,10],[-88,40,10,11],[36,112,10,8]];
function hill(x,z,cx,cz,R,H,f){const dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz)*(1+.10*Math.sin(Math.atan2(dz,dx)*3+cx)+.05*Math.sin(Math.atan2(dz,dx)*7));return H*ss(R,f,d)}
export const H=new Float32Array(N*N),GM=new Float32Array(N*N),WH=new Float32Array(N*N),RD=new Float32Array(N*N);
function raw(x,z){let h=2.2+2.6*fbm(x*.016+3,z*.016)+4.2*fbm(x*.0065-7,z*.0065+2,3);
  h+=hill(x,z,-62,20,40,15,9)+hill(x,z,104,-66,40,15,9)+hill(x,z,-30,-18,20,3.4,2)+hill(x,z,84,20,30,6,4)+hill(x,z,-128,102,34,9,4)+hill(x,z,20,52,17,3,2)+hill(x,z,130,108,34,10,4)+hill(x,z,-24,54,14,2.4,2);
  // the castle rock, with a ramp for the road
  {const c=CASTLE,q=Math.hypot(Math.max(Math.abs(x-c.x)-34,0),Math.max(Math.abs(z-c.z)-29,0))*(1+.10*noise(x*.07,z*.07)),k=ss(15,0,q);h=h*(1-k)+c.h*k;const r=ss(15,7,Math.abs(x+1.5*Math.sin(z*.1)*ss(-84,-70,z)))*ss(-40,-48,z)*ss(-96,-84,z);h=h*(1-r)+(3+9*ss(-46,-85,z))*r}
  for(const f of SITES){const d=Math.hypot(x-f.x,z-f.z)*(1+.06*noise(x*.09,z*.09)),R=f.r,k=ss(R+(f.h>10?3:11),R-3,d);if(k>0)h=h*(1-k)+f.h*k}
  const ex=ss(PX+2,PX+40,Math.abs(x)),ez=ss(PZ+2,PZ+38,Math.abs(z)),e=Math.min(1,ex+ez);h+=e*(16+13*(fbm(x*.02+5,z*.02)+.4));
  const sd=streamD(x,z),w=3.6+.8*noise(x*.08,3);h=h*(1-ss(17,5,sd)*(1-.55*e))+(-.1)*ss(17,5,sd)*(1-.55*e);h=h*(1-ss(w+3.2,w-1.5,sd))+-1.65*ss(w+3.2,w-1.5,sd);return h}
let done=false;
// the page loads the baked field (data/land.z); without it the same field is computed, which takes over a second
export const baked=()=>{done=true;ford()};
// ankle-deep water from bank to bank, so the lines can meet in the stream
function ford(){for(let k=0;k<N*N;k++)if(H[k]<-1.05)H[k]=-1.05+(H[k]+1.05)*.12}
export function buildTerrain(){if(done)return;done=true;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;H[k]=raw(x,z)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*CELL-S/2,z=(j+.5)*CELL-S/2,k=j*N+i;const a=H[j*N+Math.min(N-1,i+1)]-H[j*N+Math.max(0,i-1)],b=H[Math.min(N-1,j+1)*N+i]-H[Math.max(0,j-1)*N+i],sl=Math.hypot(a,b)/(2*CELL);const rd=Math.abs(x)<160&&Math.abs(z)<160?roadD(x,z)+1.5*noise(x*.22,z*.22)+.5*noise(x*.9,z*.9):99;let p=ss(3.3,1.3,rd);for(const f of PADS){const d=Math.hypot(x-f.x,z-f.z)+1.6*noise(x*.3,z*.3)+noise(x*.8,z*.8),q=f.k==='town'?13:f.k==='village'||f.k==='camp'?9.5:f.k==='hamlet'?8:6;p=Math.max(p,ss(q+2,q-1.5,d)*.9)}p=Math.max(p,ss(19,12,Math.hypot(x-CAMP[0].x,z-CAMP[0].z)+3*noise(x*.2,z*.2))*.95);{const c=CASTLE,q=Math.max(Math.abs(x-c.x)-c.w,Math.abs(z-c.z)-c.d)+1.5*noise(x*.3,z*.3);p=Math.max(p,ss(2.5,.5,q)*.97)}
    let g=1-p;g*=ss(-.75,-.25,H[k]);g*=ss(1.12,.86,sl+.2*noise(x*.2,z*.2));GM[k]=cl(g,0,1);RD[k]=p;
    /* fields of ripe wheat */let wh=0;for(const[fx,fz,a,b]of FIELDS)wh=Math.max(wh,ss(1.5,-1.5,Math.max(Math.abs(x-fx)-a+2*noise(x*.1,z*.1),Math.abs(z-fz)-b+2*noise(z*.1,x*.1))));WH[k]=wh*(1-p)}
  ford();return true}
const at=(A,x,z)=>{let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=cl(u,0,N-1.001);v=cl(v,0,N-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+N]*(1-f)+A[k+N+1]*f)*g};
export const landH=(x,z)=>at(H,x,z),grassAt=(x,z)=>at(GM,x,z);
export const BR={len:9.6,w:2.6,yaw:Math.atan2(-.0,1)}; // bridge along z over the stream
export function groundH(x,z){const h=at(H,x,z);if(Math.abs(x)<BR.w&&Math.abs(z)<BR.len){const b=1.55*(1-(z/BR.len)**2)+.18;return b>h?b:h}return h}
export function slopeN(x,z,o){const e=.6,a=landH(x+e,z)-landH(x-e,z),b=landH(x,z+e)-landH(x,z-e),l=1/Math.hypot(a,2*e,b);o[0]=-a*l;o[1]=2*e*l;o[2]=-b*l;return o}
export const COL=[]; // circles {x,z,r,h}
export const PLACE=[]; // props {k,x,z,y,yaw,s,team,ry}
export const TREES=[]; // {x,z,s,v,far}
// how high an arrow is stopped by the low things of the field; everything else counts as tall
const ROCKH=[1.17,.85,1.10],TOPS={hay:1.7,cart:1.7,barrel:1.3,crate:1.2,brazier:1.6,rack:2,stake:2.6,tent:4.6,tentbig:6.4,well:2.9,stall:2.7,cwall:5.6};let lk='';
export const DOORS=SITES.map(()=>[]);// where freed men come out
export const PERCH=[];// where the lord's bowmen stand on the wall
export function populate(){if(PLACE.length)return;const r=rng(77),add=(k,x,z,o={})=>{const p={k,x,z,yaw:0,s:1,team:2,...o};p.y=(o.abs??landH(x,z))+(o.dy||0);PLACE.push(p);lk=k;return p},col=(x,z,q,h=9,tp)=>{const t=tp??TOPS[lk];COL.push({x,z,r:q,h,...(t?{top:landH(x,z)+t}:{})})};
  const rot=(x,z,yaw,a,b)=>[x+a*Math.cos(yaw)+b*Math.sin(yaw),z-a*Math.sin(yaw)+b*Math.cos(yaw)];
  const house=(i,x,z,yaw,v,site)=>{const y=Math.min(...[[-3,-2],[3,-2],[-3,2],[3,2],[0,0]].map(([a,b])=>landH(...rot(x,z,yaw,a,b))));add('house'+v,x,z,{yaw,abs:y,site});for(const a of v===1?[-1.7,0,1.7]:[-2.4,-.8,.8,2.4])col(...rot(x,z,yaw,a,0),2.55,9,y+7);DOORS[i].push(rot(x,z,yaw,v===0?.2:v===1?-.9:-1.4,4.2))};
  const S_=k=>SITES.findIndex(s=>s.k===k);
  // houses round a green, all looking at it
  const round=(i,L)=>{const s=SITES[i];for(const[a,d,v,t=0]of L){const x=s.x+Math.sin(a)*d,z=s.z+Math.cos(a)*d;house(i,x,z,a+Math.PI+t,v,i)}};
  const at_=(i,k,a,d,o={},q=0)=>{const s=SITES[i],x=s.x+Math.sin(a)*d,z=s.z+Math.cos(a)*d;add(k,x,z,{site:i,...o,yaw:o.yaw??a+Math.PI+(o.t||0)});if(q)col(x,z,q)};
  {const i=S_('village');round(i,[[.35,14.5,0],[1.15,15,2],[2.75,14.5,1],[3.65,15,0,.1],[4.75,14.5,2,-.1],[5.55,15,1]]);at_(i,'well',3.2,6.2,{},1.25);at_(i,'stall',1.75,9.5,{team:0},1.5);at_(i,'hay',4.2,9.4,{},.9);at_(i,'hay',4.0,11,{t:1},.9);at_(i,'cart',2.15,11,{t:1.2},1.3);at_(i,'barrel',.7,10,{},.45);at_(i,'barrel',.78,10.4,{});at_(i,'crate',5.2,10.6,{},.7);for(const a of[2.2,2.42,4.25])at_(i,'fence',a,19,{},0)}
  {const i=S_('town');round(i,[[.1,18.5,1],[.72,19,0],[1.35,18.5,1],[2.05,19,2],[2.7,18.5,1],[3.35,18.5,0],[4.0,19,1],[5.1,18.5,0],[5.75,19,1]]);at_(i,'well',.9,7.5,{},1.25);for(const[a,t]of[[2.2,0],[2.9,1],[3.7,0],[5.3,1]])at_(i,'stall',a,11,{team:t},1.5);at_(i,'cart',4.5,12,{t:.9},1.3);at_(i,'crate',4.75,9.8,{},.7);at_(i,'crate',4.85,10.3,{s:.8});at_(i,'barrel',1.6,11.5,{},.45);at_(i,'barrel',1.68,11.9,{});at_(i,'hay',.4,12.5,{},.9);for(const a of[1.75,3.05,5.45])at_(i,'brazier',a,8.4,{},.5)}
  {const i=S_('hamlet');round(i,[[.5,13.5,2],[2.0,13.5,0],[3.3,13.5,2,.1],[5.2,13.5,0]]);at_(i,'well',4.3,6,{},1.25);at_(i,'hay',1.2,8.5,{},.9);at_(i,'hay',1.35,10,{t:.7},.9);at_(i,'cart',2.7,9,{t:1.4},1.3);at_(i,'barrel',5.8,9.5,{},.45);for(const a of[1.25,1.5,4.2,4.45])at_(i,'fence',a,16,{})}
  {const i=S_('mill'),s=SITES[i];add('mill',s.x+9,s.z+7,{yaw:-2.35,site:i});col(s.x+9,s.z+7,3.3);add('blades',s.x+9,s.z+7,{yaw:-2.35});house(i,s.x-11,s.z+8,2.2,2,i);house(i,s.x+3,s.z-13,.1,0,i);DOORS[i].push([s.x+6,s.z+3]);for(const[a,d]of[[-6,-7],[-4,-8.5],[-8,-6]]){add('hay',s.x+a,s.z+d,{yaw:a});col(s.x+a,s.z+d,.9)}at_(i,'cart',1.9,9.5,{t:.8},1.3);at_(i,'barrel',.2,9.5,{},.45);at_(i,'crate',.35,10,{},.7);for(const a of[1.4,2.0,4.2,4.45,4.7])at_(i,'fence',a,15,{})}
  const tents=(i,L)=>{for(const[a,d,b]of L){at_(i,b?'tentbig':'tent',a,d,{team:2,own:1},b?4.4:3);const s=SITES[i];DOORS[i].push([s.x+Math.sin(a)*(d-5),s.z+Math.cos(a)*(d-5)])}};
  {const i=S_('camp');tents(i,[[2.6,13.5,1],[1.7,13],[3.6,13],[4.6,13],[.95,13.5]]);for(let k=-8;k<=8;k++){const a=2.75+k/8*2.2;at_(i,'stake',a,19.5,{yaw:a},1.1)}at_(i,'brazier',.3,7.5,{},.5);at_(i,'brazier',5.7,7.5,{},.5);at_(i,'rack',2.2,8,{},.8);at_(i,'rack',3.9,8,{},.8);at_(i,'barrel',3.1,8,{},.45);at_(i,'crate',5.15,9.5,{},.7);at_(i,'cart',5.3,12,{t:.7},1.3)}
  {const i=S_('tower'),s=SITES[i];add('tower',s.x+9,s.z-7,{yaw:.4,site:i});col(s.x+9,s.z-7,4);tents(i,[[4.4,11],[5.3,11.5]]);at_(i,'crate',2.9,8,{},.7);at_(i,'barrel',3.1,8.4,{},.45);at_(i,'brazier',.6,7.5,{},.5);at_(i,'rack',3.7,9,{},.8);for(let k=0;k<4;k++)at_(i,'stake',.4+k*.17,14.5,{yaw:.4+k*.17},1.1)}
  {const i=S_('chapel'),s=SITES[i],X=s.x-11,Z=s.z-7;add('chapel',X,Z,{yaw:.70,site:i});for(const[a,b]of[[-4.2,-6],[-4.2,-3],[-4.2,0],[-4.2,3],[-4.2,6],[4.2,-6],[4.2,-3],[4.2,3],[4.2,6],[-2.6,-7.5],[0,-7.5],[2.6,-7.5],[-3.2,7.5],[3.2,7.5]]){const c=Math.cos(.7),q=Math.sin(.7);col(X+a*c+b*q,Z-a*q+b*c,1)}tents(i,[[1.9,12],[1.0,12.5]]);DOORS[i].push([s.x-6,s.z-2]);at_(i,'brazier',.2,7.5,{},.5);at_(i,'barrel',2.6,8,{},.45);at_(i,'crate',2.75,8.5,{},.7)}
  for(const[k,w]of[['helm','titanhelm'],['sword','titansword']]){const i=S_(k),s=SITES[i],X=s.x+(k==='helm'?-7:5),Z=s.z+(k==='helm'?-8:-9);k==='helm'?(add(w,X,Z,{yaw:.7,dy:-1.2,site:i}),col(X,Z,4.6)):(add(w,X,Z,{yaw:-.5,dy:-.5,site:i}),col(X,Z,1.5));for(let j=0;j<7;j++){const a=j/7*6.283+.3,x=s.x+Math.cos(a)*11.5,z=s.z+Math.sin(a)*11.5;if(Math.hypot(x-X,z-Z)<7)continue;const m=add('mega'+(j%2),x,z,{yaw:-a+1.57+r()*.3,s:.8+r()*.4,dy:-.4});col(x,z,.8,9,(j%2?2.6:3.6)*m.s-.4)}at_(i,'tent',.9,7.8,{team:2,s:.85},2.6);at_(i,'brazier',2.0,7,{},.5);at_(i,'rack',.1,8,{},.8);DOORS[i].push([s.x+3,s.z+5],[s.x-3,s.z+6])}
  // the player's own camp
  {const c=CAMP[0],put=(k,x,z,o={},q=0)=>{add(k,x,c.z+z,{team:0,site:0,...o});if(q)col(x,c.z+z,q)};put('tent',-13,8,{yaw:2.3},3);put('tent',13,8,{yaw:-2.3},3);put('tent',-19,-2,{yaw:1.8,s:.85},2.6);put('tent',19,-2,{yaw:-1.8,s:.85},2.6);put('tentbig',0,14,{yaw:Math.PI},4.4);
    for(let i=-9;i<=9;i++){const a=i/9*2.3;put('stake',Math.sin(a)*27,6+Math.cos(a)*18,{yaw:a},1.1)}for(const x of[-7,7])put('brazier',x,-10,{},.5);put('rack',-8,4,{yaw:.5},.8);put('rack',8,4,{yaw:-.5},.8);put('barrel',-5.5,9,{},.5);put('barrel',-6.5,9.6);put('crate',6,9.4,{yaw:.4},.7);put('cart',-15,-12,{yaw:.5},1.3);put('hay',15,-11,{yaw:.8},.9);DOORS[0].push([-10,c.z+4],[10,c.z+4],[0,c.z+8])}
  // the castle
  {const c=CASTLE,y=c.h,w=c.w,d=c.d,own={team:1},wall=(x,z,yaw)=>{add('cwall',x,z,{yaw,abs:y});for(let a=-3.6;a<=3.61;a+=1.2)COL.push({x:x+a*Math.cos(yaw),z:z-a*Math.sin(yaw),r:1.35,h:9,top:y+5.6});for(const a of[-2,2])if(yaw!==Math.PI)PERCH.push([x+a*Math.cos(yaw),z-a*Math.sin(yaw),yaw])};
    for(const s of[-1,1]){for(const x of[11.6,18.6])wall(c.x+s*x,c.z+d,0);for(let i=0;i<5;i++)wall(c.x+s*w,c.z-d+5+i*8,s*Math.PI/2);for(const x of[4,12,20])wall(c.x+s*x,c.z-d,Math.PI);for(const q of[-1,1]){add('ctower',c.x+s*w,c.z+q*d,{abs:y,yaw:s*q});COL.push({x:c.x+s*w,z:c.z+q*d,r:3.7,h:20})}COL.push({x:c.x+s*5,z:c.z+d+.4,r:2.75,h:20});for(const z of[-1.2,0,1.2])COL.push({x:c.x+s*3.1,z:c.z+d+z,r:.5,h:20})}
    add('cgate',c.x,c.z+d,{abs:y,team:1});for(const s of[-1,1])add('leaf',c.x+s*2.48,c.z+d-.6,{abs:y,yaw:s>0?Math.PI:0,s:1});
    add('keep',c.x,c.z-14.5,{abs:y,team:1});for(let x=-8;x<=8;x+=2)for(const z of[-21,-18.5,-14.5,-11])COL.push({x:c.x+x,z:c.z+z,r:2,h:20});for(const s of[-1,1])COL.push({x:c.x+s*8.6,z:c.z-18.9,r:2.5,h:20});
    house(0,c.x-18,c.z-2,Math.PI/2,1);house(0,c.x+18.4,c.z-3,-Math.PI/2,0);DOORS[0].length=3;for(const s of[-1,1]){const q=(k,x,z,o={},n=0)=>{add(k,c.x+s*x,c.z+z,{abs:y,...own,...o});if(n)COL.push({x:c.x+s*x,z:c.z+z,r:n,h:3,top:y+1.6})};q('stand',5,-8,{},.3);q('stand',9.5,15.5,{yaw:0},.3);q('brazier',3.4,-7.5,{},.5);q('brazier',7,16,{},.5);q('rack',16,13,{yaw:s*.6},.8);q('barrel',20.5,8,{},.5);q('barrel',21.2,7.2,{});q('crate',20.4,5.4,{yaw:.3},.7);q('stand',9,24.5,{},.3);q('brazier',6.2,29,{},.5)}
    add('hay',c.x+13,c.z+6,{abs:y,yaw:.4});COL.push({x:c.x+13,z:c.z+6,r:.9,h:3,top:y+1.6});add('cart',c.x-13,c.z+7,{abs:y,yaw:.9});COL.push({x:c.x-13,z:c.z+7,r:1.3,h:3,top:y+1.6})}
  add('bridge',0,0,{abs:0});for(const s of[-1,1])for(let i=-8;i<=8;i+=1)COL.push({x:s*3.0,z:i,r:.42,h:9,top:1.55*(1-(i/BR.len)**2)+1.25});
  // field
  const clear=(x,z,m=0)=>{for(const f of SITES)if(Math.hypot(x-f.x,z-f.z)<f.r+5+m)return false;return!inCastle(x,z,9+m)};
  for(let i=0,k=0;i<34&&k<900;k++){const x=(r()*2-1)*PX,z=(r()*2-1)*PZ;if(!clear(x,z)||at(RD,x,z)>.02||streamD(x,z)<9)continue;const v=r()*3|0,q=.8+r()*1.5;add('rock'+v,x,z,{yaw:r()*6.28,s:q,dy:-.25*q});col(x,z,1.15*q,1.6*q,(ROCKH[v]-.25)*q);if(r()<.5){const u=x+(r()-.5)*5,w=z+(r()-.5)*5,g=.35+r()*.4;add('rock'+(r()*3|0),u,w,{yaw:r()*6.28,s:g,dy:-.1})}i++}
  // rocks at the foot of the castle rock
  for(let i=0;i<30;i++){const a=r()*6.283,c=CASTLE,x=c.x+Math.sin(a)*(44+r()*8),z=c.z+Math.cos(a)*(40+r()*7);if(Math.abs(x)<14&&z>c.z||z<-PZ-4)continue;const q=1.2+r()*1.8,v=r()*3|0,yw=r()*6.28;/* no notch between two rocks for a man to be caught in */if(COL.some(k=>k.r>.6&&Math.hypot(k.x-x,k.z-z)<k.r+1.15*q+1.7))continue;add('rock'+v,x,z,{yaw:yw,s:q,dy:-.35*q});col(x,z,1.15*q,1.6*q,(ROCKH[v]-.25)*q)}
  for(let i=0;i<44;i++){const x=(r()*2-1)*PX,z0=streamZ(x),sg=r()<.5?-1:1,z=z0+sg*(4.4+r()*2.4);if(Math.abs(x)<7)continue;const q=.3+r()*.6,v=r()*3|0;add('rock'+v,x,z,{yaw:r()*6.28,s:q,dy:-.15});if(q>.6)col(x,z,.9*q,1.4*q,ROCKH[v]*q-.15)}
  for(const[x,z,y,n]of[[62,100,0,3],[-56,108,.1,3],[60,-14,.2,3],[16,66,1.5,2],[-88,-26,1.2,2],[27,113,1.4,2]])for(let i=0;i<n;i++)add('fence',x+Math.cos(y)*3.6*i,z-Math.sin(y)*3.6*i,{yaw:y});
  // trees: a big oak, woods inside, forest outside
  const free=(x,z,m)=>{if(!clear(x,z,m)||at(RD,x,z)>.02||at(WH,x,z)>.05||streamD(x,z)<8)return false;for(const p of PLACE)if(Math.abs(p.x-x)<4+m&&Math.abs(p.z-z)<4+m)return false;return true};
  const tree=(x,z,q,v=r()*3|0)=>{TREES.push({x,z,s:q,v,y:landH(x,z)});col(x,z,.55*q)};
  for(const[x,z,q]of[[-20,72,2.1],[30,18,2.3],[-96,18,2.2],[84,-86,2.0],[-38,-44,2.2]])if(free(x,z,0)){TREES.push({x,z,s:q,v:3,y:landH(x,z)});col(x,z,.6*q)}
  for(let i=0,k=0;i<250&&k<9000;k++){const x=(r()*2-1)*(PX-2),z=(r()*2-1)*(PZ-2),d=noise(x*.030+40,z*.030)+.35*noise(x*.09,z*.09+9);if(d<.24&&r()>.05)continue;if(!free(x,z,0)||TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.4))continue;tree(x,z,.85+r()*.6);i++}
  for(let i=0,k=0;i<430&&k<9000;k++){const x=(r()*2-1)*206,z=(r()*2-1)*206;const e=Math.max(Math.abs(x)-PX,Math.abs(z)-PZ);if(e<2||streamD(x,z)<7)continue;if(TREES.some(t=>Math.hypot(t.x-x,t.z-z)<4.6))continue;TREES.push({x,z,s:.9+r()*.8,v:r()*3|0,y:landH(x,z)-.2,far:e>16?1:0});i++}
}
