// Everything that breaks. A building is a pile of cut blocks with a memory of which block leans on which; a blow takes some out, and what has lost its footing comes down.
import {T,U,Q,mat,VH,HEAD,LIT,OUT,PBR} from './gfx.js';
const F=16,R=Math.random,rr=(a,b)=>a+(b-a)*R(),cl=(x,a,b)=>x<a?a:x>b?b:x;
// materials: texture layer (-1 none), roughness, metal, weight per m3, tint list, sound family
export const MT={};let mi=0;const M=(k,layer,ro,me,w,c,snd,o={})=>MT[k]={k,i:mi++,layer,ro,me,w,c,snd,...o};
M('stone',7,.92,0,1,[0xb9ae9c,0xa89f90,0xc4b8a2,0x9d978c,0xb0a794],'stone');
M('dark',7,.92,0,1.1,[0x5a5660,0x4c4852,0x66606a,0x544e58],'stone');
M('red',7,.9,0,.9,[0xb4694e,0xa85c44,0xc07a5a,0x9c5640],'stone');
M('wood',4,.82,0,.35,[0xc9b49a,0xb8a084,0xd8c4a6,0xa8907a],'wood');
M('woodD',4,.85,0,.35,[0x8a705a,0x7c6450,0x96806a],'wood');
M('plaster',7,.92,0,.45,[0xd9ccb4,0xcfc0a4,0xe0d5c0],'stone');
M('roof',6,.8,0,.3,[0xffffff,0xf0e0d8,0xe6d2cc],'wood');
M('slate',6,.7,0,.3,[0x7f93b8,0x8aa0c4,0x7388ac],'wood');
M('thatch',5,.95,0,.12,[0xe0b04c,0xd2a040,0xecc060],'hay');
M('cloth',5,.85,0,.05,[0xc92f24],'hay');
M('iron',-1,.45,1,1.6,[0x54565e,0x606470],'metal');
M('gold',-1,.3,1,1.2,[0xe0b04a,0xf0c05a],'metal');
M('ice',-1,.12,0,.6,[0xa8d4ee,0xbfe2f6,0x92c4e6],'ice');
M('snow',5,.95,0,.2,[0xf4f8ff,0xe8f0fa],'hay');
M('ember',-1,.6,0,.8,[0xf0420c,0xff5a12],'stone',{glow:.55});
M('bone',7,.75,0,.7,[0xe8dcc0,0xd8ccb0],'stone');
const ML=Object.values(MT);const lin=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255].map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);for(const m of ML)m.rgb=m.c.map(lin);
const qmul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qeul=(x,y,z)=>{const q=(ax,a)=>{const s=Math.sin(a/2),o=[0,0,0,Math.cos(a/2)];o[ax]=s;return o};return qmul(qmul(q(1,y),q(0,x)),q(2,z))};
const rot=(q,x,y,z)=>{const[a,b,c,w]=q,u=b*z-c*y+w*x,v=c*x-a*z+w*y,t=a*y-b*x+w*z;return[x+2*(b*t-c*v),y+2*(c*u-a*t),z+2*(a*v-b*u)]};
// ---- plans
let sd=1;const S=()=>{sd=Math.imul(sd,48271)%2147483647;if(sd<0)sd+=2147483647;return sd/2147483647},sr=(a,b)=>a+(b-a)*S();
export class Plan{
  constructor(name,seed=7,o={}){this.name=name;sd=seed*7919+13;this.L=[];Object.assign(this,o);this.fx=[]}
  // centre, size, material, {yaw,rx,rz,t: width at the top, cyl, c}
  b(x,y,z,sx,sy,sz,m,o={}){const mt=MT[m],c=o.c?lin(o.c):mt.rgb[S()*mt.rgb.length|0],k=.9+.2*S();this.L.push({p:[x,y,z],s:[sx,sy,sz],q:o.q||qeul(o.rx||0,o.yaw||0,o.rz||0),m:mt.i,t:o.t??1,sh:o.cyl?1:0,c:c.map(v=>v*k),g:o.g||0,hang:o.hang||0});return this}
  ring(X,Y,Z,r,g,h,d,m,o={}){const n=g,w=2*r*Math.tan(Math.PI/n)+.02;for(let i=0;i<n;i++){const a=(i+(o.off||0))/n*6.28319;if(o.skip?.(a,i))continue;const q=r-d/2;this.b(X+Math.cos(a)*q,Y+h/2,Z+Math.sin(a)*q,d,h,w*(o.w||1),typeof m==='function'?m(i):m,{yaw:-a,t:o.t})}return this}
  // a pointed roof of slabs leaning on one another
  cone(X,Y,Z,r,h,g,m,o={}){const L=Math.hypot(r,h),a=Math.atan2(r,h),n=o.n||2;for(let k=0;k<n;k++){const y0=k/n,y1=(k+1)/n,rm=r*(1-(y0+y1)/2),w0=2*r*(1-y0)*Math.tan(Math.PI/g)*1.04,w1=2*r*(1-y1)*Math.tan(Math.PI/g)*1.04;for(let i=0;i<g;i++){const A=(i+.5*(k&1))/g*6.28319;const q=qmul(qeul(0,-A,0),qeul(0,0,a));this.b(X+Math.cos(A)*rm,Y+h*(y0+y1)/2,Z+Math.sin(A)*rm,.24,L/n+.12,w0,m,{q,t:Math.max(.06,w1/w0),hang:1})}}return this}
  gable(X,Y,Z,W,D,H,m,o=.5,n=4,k=3){const a=Math.atan2(H,D/2),len=Math.hypot(H,D/2)+o,st=len/n;for(const s of[-1,1])for(let i=0;i<n;i++)for(let j=0;j<k;j++){const t=(i+.5)*st,w=(W+o*1.4)/k;this.b(X-(W+o*1.4)/2+(j+.5)*w,Y+H-t*Math.sin(a)+.14,Z+s*t*Math.cos(a),w+.01,.2,st*1.12,m,{rx:s*(a+.04),hang:1})}
    for(let j=0;j<k;j++)this.b(X-(W+o)/2+(j+.5)*(W+o)/k,Y+H+.2,Z,(W+o)/k,.24,.3,'woodD',{hang:1});return this}
  crenel(X,Y,Z,len,axis,m,o={}){const n=Math.max(2,Math.round(len/(o.st||2.2)));for(let i=0;i<n;i++){const t=-len/2+(i+.5)*len/n,x=axis?X+t:X,z=axis?Z:Z+t;this.b(x,Y+.6,z,axis?len/n*.58:o.th||.9,1.2,axis?o.th||.9:len/n*.58,m)}return this}
  // which block stands on which
  done(){const L=this.L,n=this.n=L.length;this.d=new Float32Array(n*F);this.vol=new Float32Array(n);this.m=new Uint8Array(n);this.sh=new Uint8Array(n);this.rad=new Float32Array(n);const B=new Float32Array(n*6);let bb=[1e9,-1e9,1e9,-1e9,1e9,-1e9];
    L.forEach((e,i)=>{const[x,y,z]=e.p,[a,b,c]=e.s;this.d.set([x,y,z,e.m,...e.q,a,b,c,e.t,...e.c,S()],i*F);this.vol[i]=a*b*c*(e.sh?.78:1)*(1+e.t)/2;this.m[i]=e.m;this.sh[i]=e.sh;this.rad[i]=Math.hypot(a,b,c)/2;
      const X=rot(e.q,a/2,0,0),Y=rot(e.q,0,b/2,0),Z=rot(e.q,0,0,c/2),h=[0,1,2].map(k=>Math.abs(X[k])+Math.abs(Y[k])+Math.abs(Z[k]));for(let k=0;k<3;k++){B[i*6+k*2]=e.p[k]-h[k];B[i*6+k*2+1]=e.p[k]+h[k];bb[k*2]=Math.min(bb[k*2],e.p[k]-h[k]);bb[k*2+1]=Math.max(bb[k*2+1],e.p[k]+h[k])}});
    this.bb=bb;this.gnd=new Uint8Array(n);for(let i=0;i<n;i++)if(B[i*6+2]<bb[2]+.25||L[i].g)this.gnd[i]=1;
    const ord=[...Array(n).keys()].sort((a,b)=>B[a*6]-B[b*6]),nb=Array.from({length:n},()=>[]),e=.14;for(let u=0;u<n;u++){const i=ord[u];for(let v=u+1;v<n;v++){const j=ord[v];if(B[j*6]>B[i*6+1]+e)break;if(B[j*6+2]>B[i*6+3]+e||B[i*6+2]>B[j*6+3]+e||B[j*6+4]>B[i*6+5]+e||B[i*6+4]>B[j*6+5]+e)continue;nb[i].push(j);nb[j].push(i)}}
    const off=this.off=new Uint32Array(n+1);let t=0;for(let i=0;i<n;i++){off[i]=t;t+=nb[i].length}off[n]=t;this.nb=new Uint16Array(t);this.cost=new Uint8Array(t);nb.forEach((l,i)=>l.forEach((j,k)=>{const dy=L[j].p[1]-L[i].p[1],h=(L[i].s[1]+L[j].s[1])*.3;this.nb[off[i]+k]=j;this.cost[off[i]+k]=dy>h?0:dy>-h?(L[j].hang||ML[L[j].m].snd==='wood'?1:2):(L[j].hang?1:3)}));
    // how much stands at each metre of height
    const hy=this.hy=Math.max(1,Math.ceil(bb[3]-bb[2]));this.lv=new Uint8Array(n);this.full=new Float32Array(hy);for(let i=0;i<n;i++){const k=this.lv[i]=cl(L[i].p[1]-bb[2]|0,0,hy-1);this.full[k]+=this.vol[i]}
    this.r=Math.hypot(bb[1]-bb[0],bb[3]-bb[2],bb[5]-bb[4])/2;this.total=this.vol.reduce((a,b)=>a+b,0);delete this.L;return this}
}
// ---- geometry: a box whose edges are cut by a fixed width whatever its size, and a drum
function boxGeo(bev){const P=[],O=[],N=[],I=[];const S2=[-1,1];const q=(v,n)=>{const b=P.length/3;for(const[p,o]of v){P.push(...p);O.push(...o);N.push(...n)}/* orientation by the normal */const at=k=>v[k][0].map((x,i)=>x*(1-(bev?.1:0))+v[k][1][i]*(bev?.1:0));const a=at(0),c=at(1),d=at(2),u=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],x=(u[1]*w[2]-u[2]*w[1])*n[0]+(u[2]*w[0]-u[0]*w[2])*n[1]+(u[0]*w[1]-u[1]*w[0])*n[2];const f=x>0;for(let k=1;k+1<v.length;k++)f?I.push(b,b+k,b+k+1):I.push(b,b+k+1,b+k)};
  const E=(ax,s)=>{const o=[0,0,0];o[ax]=s;return o};
  for(let ax=0;ax<3;ax++)for(const s of S2){const u=(ax+1)%3,v=(ax+2)%3;q([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=[0,0,0];p[ax]=s;p[u]=a;p[v]=b;return[p,E(ax,s)]}),E(ax,s))}
  if(bev){for(let ax=0;ax<3;ax++){const u=(ax+1)%3,v=(ax+2)%3;for(const a of S2)for(const b of S2){const c=t=>{const p=[0,0,0];p[ax]=t;p[u]=a;p[v]=b;return p},n=[0,0,0];n[u]=a*.7071;n[v]=b*.7071;q([[c(-1),E(u,a)],[c(1),E(u,a)],[c(1),E(v,b)],[c(-1),E(v,b)]],n)}}
    for(const x of S2)for(const y of S2)for(const z of S2)q([[[x,y,z],[x,0,0]],[[x,y,z],[0,y,0]],[[x,y,z],[0,0,z]]],[x*.577,y*.577,z*.577])}
  return{P,O,N,I}}
function cylGeo(g){const P=[],O=[],N=[],I=[];for(let i=0;i<g;i++){const a=i/g*6.28319,b=(i+1)/g*6.28319,A=[Math.cos(a),Math.sin(a)],B=[Math.cos(b),Math.sin(b)],k=P.length/3;for(const[c,y]of[[A,-1],[B,-1],[B,1],[A,1]]){P.push(c[0],y,c[1]);O.push(0,0,0);N.push(c[0],0,c[1])}I.push(k,k+2,k+1,k,k+3,k+2);for(const y of[-1,1]){const m=P.length/3;P.push(0,y,0,A[0],y,A[1],B[0],y,B[1]);O.push(0,0,0,0,0,0,0,0,0);N.push(0,y,0,0,y,0,0,y,0);y>0?I.push(m,m+2,m+1):I.push(m,m+1,m+2)}}return{P,O,N,I}}
const VS=(d)=>VH+`in vec3 aO;in vec4 iP,iQ,iS,iC;
${d?'':'out vec3 vP,vN,vL;flat out vec4 vC;flat out vec3 vM;out float vK;'}
uniform vec4 uMt[${ML.length}];
void main(){vec3 h=iS.xyz*.5;float b=min(.075,min(h.x,min(h.y,h.z))*.35)*uBev;vec3 l=position*(h-b)+aO*b;float k=mix(1.,iS.w,position.y*.5+.5);l.xz*=k;
vec3 w=l+2.*cross(iQ.xyz,cross(iQ.xyz,l)+iQ.w*l)+iP.xyz;
${d?'gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);':`vec3 n=normal;n.y+=(1.-iS.w)*h.x/max(iS.y,.1)*step(abs(normal.y),.9);n=normalize(n);
vP=w;vN=n+2.*cross(iQ.xyz,cross(iQ.xyz,n)+iQ.w*n);vL=l+iC.w*vec3(17.,9.,23.);vC=iC;vec4 m=uMt[int(iP.w+.5)];vM=m.xyz;vK=(dot(aO,aO)>.5&&abs(normal.x)+abs(normal.y)+abs(normal.z)>1.1?0.:1.)*(m.w>.5?-1.:1.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);`}}`.replace('uniform vec4 uMt',`uniform float uBev;uniform vec4 uMt`);
const FS=HEAD+LIT+OUT+PBR+`uniform highp sampler2DArray uTex;in vec3 vP,vN,vL;flat in vec4 vC;flat in vec3 vM;in float vK;
vec3 tl(float l,vec2 u){vec3 c=texture(uTex,vec3(u,l)).rgb;return c*c;}
void main(){vec3 n=normalize(vN),a=vC.rgb;float l=vM.x,D=length(vP-uCam);float ek=abs(vK);
if(l>-.5){float s=l<3.5?.3:l<4.5?.42:l<5.5?.5:l<6.5?.36:.21;vec3 g=normalize(cross(dFdx(vL),dFdy(vL))),w=abs(g);vec2 u=w.x>w.y&&w.x>w.z?vec2(vL.z,-vL.y):w.y>w.z?vL.xz:vec2(vL.x,-vL.y);vec3 t=tl(l,u*s);if(l>4.5&&l<5.5)t=t*1.3+.05;if(l>6.5)t*=1.18;a*=t*1.15;
if(l>6.5){float q=texture(uNoise,u*.11+vC.w).r;a*=.74+.5*q;float mo=smoothstep(.5,.75,texture(uNoise,vP.xz*.07+vP.y*.05).r)*smoothstep(3.5,0.,vP.y);a=mix(a,a*vec3(.62,.78,.42),mo*.7);}}
float sn=LD(vP.x,8.).r;a=mix(a,vec3(.74,.80,.90),sn*smoothstep(.5,.85,n.y)*.92);float ao=mix(.42,1.,ek)*mix(.62,1.,smoothstep(-.3,2.2,vP.y));
float sh=shadow(vP,n)*cloudSh(vP);vec3 c=shade(a,vM.z,vM.y,ao,n,vP,sh);if(vK<0.)c+=a*(1.6+.5*sin(uT*3.+vC.w*40.));if(l<-.5&&vM.z<.5&&vK>=0.){float f=pow(1.-sat(dot(n,normalize(uCam-vP))),3.);c+=vec3(.25,.45,.6)*f*.7+a*uSunC*.10;}
emit(fogged(c,vP),1.);}`;
class Batch{constructor(gfx,geo,m,cap,sc,bev){this.cap=cap;const g=this.g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(geo.P),3));g.setAttribute('aO',new T.BufferAttribute(new Float32Array(geo.O),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(geo.N),3));g.setIndex(geo.I);this.a=new Float32Array(cap*F);const b=this.b=new T.InstancedInterleavedBuffer(this.a,F,1);b.setUsage(T.DynamicDrawUsage);['iP','iQ','iS','iC'].forEach((k,i)=>g.setAttribute(k,new T.InterleavedBufferAttribute(b,4,i*4)));g.instanceCount=0;const me=this.me=new T.Mesh(g,m);me.frustumCulled=false;sc.add(me);this.n=0}
  put(d,o,n){const k=Math.min(n,this.cap-this.n);if(k<=0)return;this.a.set(o||k*F<d.length?d.subarray(o,o+k*F):d,this.n*F);this.n+=k}
  end(){const n=this.n;this.g.instanceCount=n;this.me.visible=n>0;if(n){this.b.clearUpdateRanges();this.b.addUpdateRange(0,n*F);this.b.needsUpdate=true}this.n=0}}
const K=30;// per flying block: 16 drawn floats, velocity 3, spin 3, delay, rest, half height, volume, age, structure tag, material, shape
export class Blocks{
  constructor(gfx,ground){this.ground=ground;const hi=Q.level,cap=[1500,2600,4200][hi],mu={uMt:{value:ML.map(m=>new T.Vector4(m.layer,m.ro,m.me,m.glow||0))}},mk=(b,d)=>mat({v:VS(d),f:d?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:FS,u:{...mu,uBev:{value:b}},poly:d?1.5:0});
    const near=boxGeo(1),far=boxGeo(0),cy=cylGeo(hi?12:8);const A=mk(1),B=mk(0);this.near=hi?new Batch(gfx,near,A,[0,900,2200][hi],gfx.scene):null;this.far=new Batch(gfx,far,B,cap,gfx.scene);this.cyl=new Batch(gfx,cy,B,360,gfx.scene);
    if(Q.shadow){const D=mk(0,1);this.sh=new Batch(gfx,far,D,cap,gfx.shScene);this.sc=new Batch(gfx,cylGeo(6),D,300,gfx.shScene)}
    this.L=[];this.max=[260,560,1100][hi];this.D=new Float32Array(this.max*K);this.dn=0;this.ev=[];this.pile=new Map();this.fr=new T.Frustum();this.pm=new T.Matrix4();this.sp=new T.Sphere()}
  clear(){this.L.length=0;this.dn=0;this.pile.clear();this.ev.length=0}
  add(p,x,y,z,yaw=0,o={}){const s={p,x,y,z,yaw,n:p.n,d:new Float32Array(p.d),id:new Uint16Array(p.n),at:new Int16Array(p.n),have:Float32Array.from(p.full),hits:0,left:1,...o};const c=Math.cos(yaw),n=Math.sin(yaw),q=[0,Math.sin(yaw/2),0,Math.cos(yaw/2)],d=s.d;for(let i=0;i<p.n;i++){const k=i*F,X=d[k],Z=d[k+2];d[k]=x+X*c+Z*n;d[k+1]+=y;d[k+2]=z-X*n+Z*c;if(yaw){const r=qmul(q,[d[k+4],d[k+5],d[k+6],d[k+7]]);d[k+4]=r[0];d[k+5]=r[1];d[k+6]=r[2];d[k+7]=r[3]}s.id[i]=i;s.at[i]=i}
    const b=p.bb,hx=Math.abs(c)*(b[1]-b[0])/2+Math.abs(n)*(b[5]-b[4])/2,mx=x+(b[0]+b[1])/2*c+(b[4]+b[5])/2*n;s.x0=mx-hx;s.x1=mx+hx;s.y1=y+b[3];s.y0=y+b[2];s.cz=z-(b[0]+b[1])/2*n+(b[4]+b[5])/2*c;s.cx=mx;s.cy=y+(b[2]+b[3])/2;this.L.push(s);return s}
  del(s){const i=this.L.indexOf(s);if(i>=0)this.L.splice(i,1)}
  // block i of building s leaves the standing pile and starts to fly
  loose(s,i,vx,vy,vz,wx,wy,wz,delay=0){const k=s.at[i];if(k<0)return;const p=s.p,o=k*F;let e;if(this.dn<this.max)e=this.dn++;else{/* full: the oldest one lying behind makes room */let b=-1,bs=-1;for(let t=0;t<24;t++){const j=R()*this.max|0,a=this.D[j*K+26]+(this.D[j*K+23]?6:0);if(a>bs){bs=a;b=j}}e=b}
    const D=this.D,E=e*K;for(let j=0;j<F;j++)D[E+j]=s.d[o+j];D[E+16]=vx;D[E+17]=vy;D[E+18]=vz;D[E+19]=wx;D[E+20]=wy;D[E+21]=wz;D[E+22]=delay;D[E+23]=0;D[E+24]=0;D[E+25]=p.vol[i];D[E+26]=0;D[E+27]=0;D[E+28]=p.m[i];D[E+29]=p.sh[i];
    const n=--s.n,j=s.id[n];if(k!==n){s.d.copyWithin(o,n*F,n*F+F);s.id[k]=j;s.at[j]=k}s.at[i]=-1;s.have[p.lv[i]]-=p.vol[i]}
  // everything within r of the path (x0,y0)-(x1,y1) at depth z is thrown forward. Returns what was hit
  hit(s,x0,y0,x1,y1,z,r,vx,vy,o={}){const p=s.p,d=s.d,L=[],J=[];const X=x1-x0,Y=y1-y0,LL=X*X+Y*Y||1e-6,sp=Math.hypot(vx,vy)||1;for(let k=0;k<s.n;k++){const o=k*F,i=s.id[k],cx=d[o],cy=d[o+1],cz=d[o+2],rad=p.rad[i];const t=cl(((cx-x0)*X+(cy-y0)*Y)/LL,0,1),dx=x0+X*t-cx,dy=y0+Y*t-cy,dz=z-cz,ds=Math.sqrt(dx*dx+dy*dy+dz*dz);if(ds>rad+r*1.75)continue;const q=[-d[o+4],-d[o+5],-d[o+6],d[o+7]],l=rot(q,dx,dy,dz),a=Math.max(0,Math.abs(l[0])-d[o+8]/2),b=Math.max(0,Math.abs(l[1])-d[o+9]/2),c=Math.max(0,Math.abs(l[2])-d[o+10]/2),g=Math.sqrt(a*a+b*b+c*c);if(g<r)L.push(i);else if(g<r*1.75)J.push(i)}
    if(!L.length)return null;const out={n:L.length,vol:0,m:0,w:0,s,big:0},fam={};const th=o.throw??1;for(const i of L){const k=s.at[i]*F,mt=ML[p.m[i]],v=p.vol[i];out.vol+=v;out.w+=v*mt.w;fam[mt.snd]=(fam[mt.snd]||0)+v;const dy=d[k+1]-(y0+y1)/2,dz=d[k+2]-z,h=Math.hypot(dy,dz)||1,f=rr(.45,1.05)*th/(1+v*mt.w*.05),u=(3+sp*.13)*rr(.4,1.2);this.loose(s,i,vx*f,vy*f*.5+dy/h*u+rr(1,4),dz/h*u+rr(-1,1),rr(-7,7),rr(-5,5),rr(-9,3))}
    for(const i of J)if(R()<(o.jolt??.55)){const k=s.at[i];if(k<0)continue;const O=k*F,dy=d[O+1]-(y0+y1)/2,dz=d[O+2]-z,h=Math.hypot(dy,dz)||1,u=(2+sp*.07)*R();this.loose(s,i,vx*rr(.08,.35)*th,dy/h*u+rr(0,3),dz/h*u,rr(-4,4),rr(-3,3),rr(-5,2));out.n++}
    out.snd=Object.entries(fam).sort((a,b)=>b[1]-a[1])[0][0];s.hits++;out.fell=this.settle(s,Math.sign(vx)||1,sp,(y0+y1)/2,(x0+x1)/2);s.left=s.n/p.n;return out}
  // what still has a way down to the ground through its neighbours stays; the rest falls
  settle(s,dir,sp,hy,hx){const p=s.p,n=p.n;if(!s.n)return 0;let cutY=1e9;if(p.topple)for(let k=0;k<p.hy-1;k++)if(p.full[k]>.01&&s.have[k]<p.full[k]*p.topple){cutY=k+p.bb[2]+s.y;break}
    const lim=p.lim??7,best=this._b&&this._b.length>=n?this._b:this._b=new Uint8Array(Math.max(n,1500));best.fill(99,0,n);const q=[[],[],[],[]];for(let i=0;i<n;i++)if(p.gnd[i]&&s.at[i]>=0){best[i]=0;q[0].push(i)}
    let left=q[0].length,c=0;const B=Array.from({length:lim+4},()=>[]);B[0]=q[0];for(c=0;c<=lim;c++){const Lc=B[c];for(let h=0;h<Lc.length;h++){const i=Lc[h];if(best[i]!==c)continue;for(let e=p.off[i];e<p.off[i+1];e++){const j=p.nb[e];if(s.at[j]<0)continue;const w=c+p.cost[e];if(w<=lim&&w<best[j]){best[j]=w;B[w].push(j)}}}}
    let f=0;const F2=[];for(let i=0;i<n;i++)if(s.at[i]>=0){const y=s.d[s.at[i]*F+1];if(best[i]===99||y>cutY+.3)F2.push(i)}
    const w=cl(sp*.012,.12,.75)*rr(.8,1.2);for(const i of F2){const o=s.at[i]*F,y=s.d[o+1],x=s.d[o],top=y>cutY,dy=Math.max(0,y-(top?cutY:hy)),dx=x-hx;this.loose(s,i,top?dir*w*dy*rr(.85,1.15)+dir*sp*.05*R():rr(-.6,.6)+dir*sp*.03*R(),top?-Math.abs(w*dx)*.25*rr(.5,1):rr(-.5,.5),rr(-.5,.5)+(top?rr(-.05,.05)*dy:0),rr(-.6,.6),rr(-.4,.4),top?-dir*w*rr(.6,1.4):rr(-1,1),top?dy*.012+R()*.05:R()*.10+Math.max(0,y-hy)*.018);f++}
    if(f>12)this.ev.push({t:'fall',x:s.cx,y:Math.min(s.y1,hy+4),z:s.cz,n:f,s});return f}
  step(dt,g=26){const D=this.D,gr=this.ground,q=[0,0,0,0];for(let e=0;e<this.dn;e++){const E=e*K;D[E+26]+=dt;if(D[E+23])continue;if(D[E+22]>0){D[E+22]-=dt;continue}
      const sx=D[E+8],sy=D[E+9],sz=D[E+10];D[E+17]-=g*dt;const dr=Math.exp(-dt*.12);D[E+16]*=dr;D[E+18]*=dr;D[E]+=D[E+16]*dt;D[E+1]+=D[E+17]*dt;D[E+2]+=D[E+18]*dt;
      let a=D[E+4],b=D[E+5],c=D[E+6],w=D[E+7];const wx=D[E+19],wy=D[E+20],wz=D[E+21],h=dt*.5;let A=a+h*(wx*w+wy*c-wz*b),B=b+h*(wy*w+wz*a-wx*c),C=c+h*(wz*w+wx*b-wy*a),W=w-h*(wx*a+wy*b+wz*c);const l=1/Math.sqrt(A*A+B*B+C*C+W*W);A*=l;B*=l;C*=l;W*=l;D[E+4]=A;D[E+5]=B;D[E+6]=C;D[E+7]=W;
      const r0=2*(A*B+C*W),r1=1-2*(A*A+C*C),r2=2*(B*C-A*W),hh=(Math.abs(r0)*sx+Math.abs(r1)*sy+Math.abs(r2)*sz)/2,x=D[E],z=D[E+2],key=(x*.55|0)*4096+(z*.55+2000|0),pl=this.pile.get(key)||0,G=gr(x,z)+Math.min(1.8,pl*.55);
      if(D[E+1]-hh<G){const v=-D[E+17];D[E+1]=G+hh;const vol=D[E+25];if(v>3){if(!D[E+24]&&v>9&&vol>.5)this.ev.push({t:'thud',x,y:G,z,v,vol,m:D[E+28]});D[E+24]=1;D[E+17]=v*rr(.12,.32);D[E+16]*=.62;D[E+18]*=.62;D[E+19]=D[E+18]*.7+rr(-2,2);D[E+21]=-D[E+16]*.45+rr(-2,2);D[E+20]*=.5}
        else{D[E+17]=0;const fr=Math.exp(-dt*7);D[E+16]*=fr;D[E+18]*=fr;/* lies down on its nearest face, a flat piece rather on its flat side */const m0=Math.abs(r0)/(sx+.25),m1=Math.abs(r1)/(sy+.25),m2=Math.abs(r2)/(sz+.25);let ux,uy,uz,sg;if(m0>=m1&&m0>=m2){sg=Math.sign(r0);ux=1-2*(B*B+C*C);uy=r0;uz=2*(A*C-B*W)}else if(m1>=m2){sg=Math.sign(r1);ux=2*(A*B-C*W);uy=r1;uz=2*(B*C+A*W)}else{sg=Math.sign(r2);ux=2*(A*C+B*W);uy=r2;uz=1-2*(A*A+B*B)}
          const tx=-uz*sg,tz=ux*sg,k=dt*60,f2=Math.exp(-dt*9);D[E+19]=D[E+19]*f2+tx*k;D[E+21]=D[E+21]*f2+tz*k;D[E+20]*=f2;if(Math.abs(D[E+16])+Math.abs(D[E+18])<.35&&Math.abs(tx)+Math.abs(tz)<.06){D[E+23]=1;this.pile.set(key,pl+vol*.42);D[E+19]=D[E+20]=D[E+21]=0}}}
      }}
  // make room: nothing lies within the box
  sweep(x0,x1,z0,z1){for(let e=this.dn-1;e>=0;e--){const E=e*K,D=this.D;if(D[E]>x0&&D[E]<x1&&D[E+2]>z0&&D[E+2]<z1){const n=--this.dn;if(e!==n)D.copyWithin(E,n*K,n*K+K)}}}
  // forget what lies far behind
  trim(x){for(let e=this.dn-1;e>=0;e--){const E=e*K;if(this.D[E]<x||this.D[E+1]<-30){const n=--this.dn;if(e!==n)this.D.copyWithin(E,n*K,n*K+K)}}for(let i=this.L.length-1;i>=0;i--)if(this.L[i].x1<x)this.L.splice(i,1);if(this.pile.size>1500)for(const k of this.pile.keys())if((k/4096)/.55<x)this.pile.delete(k)}
  draw(cam,foc,Rs){this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);const N=this.near,Z=this.far,C=this.cyl,cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,nd=Q.level>1?95:55;
    for(const s of this.L){if(!s.n)continue;this.sp.center.set(s.cx,s.cy,s.cz);this.sp.radius=s.p.r+1;const vis=this.fr.intersectsSphere(this.sp),d=Math.hypot(s.cx-cx,s.cy-cy,s.cz-cz)-s.p.r,sh=this.sh&&Math.hypot(s.cx-foc.x,s.cz-foc.z)<Rs*1.4+s.p.r;if(!vis&&!sh)continue;const B=N&&d<nd&&N.n+s.n<N.cap?N:Z;if(s.p.cyls===undefined)s.p.cyls=s.p.sh.some(v=>v);if(!s.p.cyls){if(vis)B.put(s.d,0,s.n);if(sh)this.sh.put(s.d,0,s.n)}else for(let k=0;k<s.n;k++){const c=s.p.sh[s.id[k]];if(vis)(c?C:B).put(s.d,k*F,1);if(sh)(c?this.sc:this.sh).put(s.d,k*F,1)}}
    const D=this.D;for(let e=0;e<this.dn;e++){const E=e*K,d=Math.hypot(D[E]-cx,D[E+1]-cy,D[E+2]-cz),c=D[E+29];(c?C:N&&d<nd&&N.n<N.cap?N:Z).put(D,E,1);if(this.sh&&Math.hypot(D[E]-foc.x,D[E+2]-foc.z)<Rs*1.3)(c?this.sc:this.sh).put(D,E,1)}
    N?.end();Z.end();C.end();this.sh?.end();this.sc?.end()}
}
export {ML};
