// The five castles: yours by the inlet and one for each clan. A square of walls, four archer towers inside it, a keep in the middle.
import * as T from 'three';import {U,COM,SUN,land} from './core.js';import {TAU,clamp,hyp,rnd,rng} from './lib.js';
const lin=h=>{const c=new T.Color().setStyle(h,T.LinearSRGBColorSpace);return new T.Vector3(c.r**2.2,c.g**2.2,c.b**2.2)};
export const SITES=[{id:'home',x:-640,z:1040,r:1.05,st:'#a89a86'},{id:'moss',x:600,z:1090,r:1.05,st:'#7f8068'},{id:'ember',x:-940,z:300,r:.7,st:'#b27a5a'},{id:'frost',x:260,z:-920,r:1.3,st:'#93a3b4',sn:1},{id:'storm',x:1150,z:-290,r:1.05,st:'#6c6c80'}];
// HW half the side of the walls, WH their height, TD where the towers stand, TH their platform, RT their radius, KT the side of the keep
const ROOF={moss:'#4f7d2f',ember:'#c03a16',frost:'#5fb4e6',storm:'#5a50c4',me:'#12c4a0'},HW=150,WH=34,TD=104,TH=92,RT=16,KT=62,TOP=188,ARW=90,MEN=8;
export const inWalls=(x,z,m=0)=>SITES.some(c=>{const dx=x-c.x,dz=z-c.z,s=Math.sin(c.r),e=Math.cos(c.r);return Math.abs(dx*e-dz*s)<HW+m&&Math.abs(dz*e+dx*s)<HW+m});
// one castle in its own space: y=0 is the yard
class B{constructor(){this.p=[];this.n=[];this.q=[];this.k=[];this.i=[];this.m=null}
  v(x,y,z,nx,ny,nz,u,w,k,ao){const l=Math.hypot(nx,ny,nz)||1;this.p.push(x,y,z);this.n.push(nx/l,ny/l,nz/l);this.q.push(u,w);this.k.push(k,ao);return this.p.length/3-1}
  quad(a,b,c,d,k,ao0=1,ao1=ao0,uv){const x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],U=Math.hypot(...x),W=Math.hypot(...y),o=uv||[0,a[1]];const i=this.v(...a,...n,o[0],o[1],k,ao0);this.v(...b,...n,o[0]+U,o[1],k,ao0);this.v(...c,...n,o[0]+U,o[1]+W,k,ao1);this.v(...d,...n,o[0],o[1]+W,k,ao1);this.i.push(i,i+1,i+2,i,i+2,i+3)}
  // a box standing at y0, turned by r; t narrows its top
  box(x,y0,z,w,h,d,k=0,r=0,t=1,ao0=.75,top=1){const c=Math.cos(r),s=Math.sin(r),P=(a,b,y,e)=>[x+(a*w/2*c+b*d/2*s)*e,y,z+(b*d/2*c-a*w/2*s)*e],y1=y0+h,C=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4];this.quad(P(...a,y0,1),P(...b,y0,1),P(...b,y1,t),P(...a,y1,t),k,ao0,1)}if(top)this.quad(P(-1,1,y1,t),P(1,1,y1,t),P(1,-1,y1,t),P(-1,-1,y1,t),k,1,1,[0,0])}
  roof(x,y,z,w,h,d,r=0,k=1){const c=Math.cos(r),s=Math.sin(r),P=(a,b)=>[x+a*w/2*c+b*d/2*s,y,z+b*d/2*c-a*w/2*s],C=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let i=0;i<4;i++){const a=P(...C[i]),b=P(...C[(i+1)%4]),t=[x,y+h,z];this.quad(a,b,t,t,k,.75,1)}}
  gable(x,y,z,w,h,d,r=0){const c=Math.cos(r),s=Math.sin(r),P=(a,b,Y)=>[x+a*w/2*c+b*d/2*s,Y,z+b*d/2*c-a*w/2*s],y1=y+h;for(const m of[1,-1])this.quad(P(-m,m,y),P(m,m,y),P(m,0,y1),P(-m,0,y1),1,.75,1);for(const m of[1,-1]){const a=P(m,m,y),b=P(m,-m,y),t=P(m,0,y1);this.quad(a,b,t,t,2,.7,.9)}}
  cyl(x,y0,z,r0,r1,h,seg,k=0,ao0=.75,ao1=1){const b=this.p.length/3,sl=(r0-r1)/h;for(let i=0;i<=seg;i++){const A=i/seg*TAU,s=Math.sin(A),c=Math.cos(A),u=A*Math.max(r0,r1);this.v(x+s*r0,y0,z+c*r0,s,sl,c,u,y0,k,ao0);this.v(x+s*r1,y0+h,z+c*r1,s,sl,c,u,y0+Math.hypot(h,r0-r1),k,ao1)}for(let i=0;i<seg;i++){const a=b+i*2;this.i.push(a,a+2,a+3,a,a+3,a+1)}}
  disc(x,y,z,r,seg,k=5,ao=1,up=1){const c=this.v(x,y,z,0,up,0,0,0,k,ao);for(let i=0;i<=seg;i++){const A=i/seg*TAU;this.v(x+Math.sin(A)*r,y,z+Math.cos(A)*r,0,up,0,Math.sin(A)*r,Math.cos(A)*r,k,ao)}for(let i=0;i<seg;i++)up>0?this.i.push(c,c+1+i,c+2+i):this.i.push(c,c+2+i,c+1+i)}
  crown(x,y,z,r,n,w,h){for(let i=0;i<n;i++){const A=(i+.5)/n*TAU;this.box(x+Math.sin(A)*r,y,z+Math.cos(A)*r,w,h,1.3,0,A,1,.95)}}
  window(x,y,z,w,h,r,d=.12){const s=Math.sin(r),c=Math.cos(r);x+=s*d;z+=c*d;const P=(a,Y)=>[x+a*c*w/2,Y,z-a*s*w/2];this.quad(P(-1,y),P(1,y),P(1,y+h),P(-1,y+h),3)}
  flag(x,y,z,h,w){this.cyl(x,y,z,.28,.2,h,5,2);for(let i=0;i<7;i++){const a=i/7,b=(i+1)/7,t=q=>.5-.18*q;const Y=y+h*.72;const P=(q,m)=>[x+.3+q*w,Y+m*w*.55*t(q)*2*.5,z];const i0=this.v(...P(a,-1),0,0,1,a,0,4,1);this.v(...P(b,-1),0,0,1,b,0,4,1);this.v(...P(b,1),0,0,1,b,1,4,1);this.v(...P(a,1),0,0,1,a,1,4,1);this.i.push(i0,i0+1,i0+2,i0,i0+2,i0+3,i0,i0+2,i0+1,i0,i0+3,i0+2)}}
  cloth(x,y,z,w,h,r,d){const s=Math.sin(r),c=Math.cos(r);x+=s*d;z+=c*d;const P=(a,Y)=>[x+a*c*w/2,Y,z-a*s*w/2],q=[[-1,y,0,1],[1,y,1,1],[1,y+h,1,0],[-1,y+h,0,0]].map(([a,Y,u,v])=>this.v(...P(a,Y),s,0,c,u,v,6,1));this.i.push(q[0],q[1],q[2],q[0],q[2],q[3])}
  geo(){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('q',new T.Float32BufferAttribute(this.q,2));g.setAttribute('k',new T.Float32BufferAttribute(this.k,2));g.setIndex(this.i);g.computeBoundingSphere();return g}}
// stone and roof tiles drawn once, for weak machines
function bricks(){const n=256,d=new Uint8Array(n*n*4),h=(a,b)=>{const s=Math.sin(a*12.9+b*78.2)*43758.5;return s-Math.floor(s)},ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=i/n,v=j/n;let y=v*8,r=Math.floor(y),x=u*4+.5*(r%2),c=Math.floor(x)%4,fx=x%1,fy=y%1;const e=Math.min(Math.min(fx,1-fx)*3.1,Math.min(fy,1-fy)*1.45),S=.87*1.21*(.72+.5*h(c,r))*(.94+.12*h(i,j))*(1-.5*(1-ss(.03,.17,e)));x=u*8+.5*(r%2);c=Math.floor(x)%8;fx=x%1;const q=.83*(.55+.55*fy)*(.8+.35*h(c+9,r))*(1-.45*ss(.38,.5,Math.abs(fx-.5)));const k=(j*n+i)*4;d[k]=clamp(S*.8)*255;d[k+1]=clamp(q)*255;d[k+3]=255}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return t}
// the whole castle in one piece, for when it is far away
function whole(parts){const A={position:[],normal:[],q:[],k:[]},I=[],v=new T.Vector3;let o=0;for(const[g,m]of parts){const n=g.attributes.position.count,nm=new T.Matrix3().setFromMatrix4(m);for(const a in A){const s=g.attributes[a].array;if(a==='q'||a==='k')for(const x of s)A[a].push(x);else for(let i=0;i<n;i++){v.fromArray(s,i*3);a==='position'?v.applyMatrix4(m):v.applyMatrix3(nm);A[a].push(v.x,v.y,v.z)}}for(const i of g.index.array)I.push(i+o);o+=n}const g=new T.BufferGeometry;for(const a in A)g.setAttribute(a,new T.Float32BufferAttribute(A[a],a==='q'||a==='k'?2:3));g.setIndex(I);g.computeBoundingSphere();return g}
function yard(deep,seed){const b=new B,r=rng(seed);b.quad([-HW,0,HW],[HW,0,HW],[HW,0,-HW],[-HW,0,-HW],5,.9,.9,[0,0]);const sd=f=>{for(let i=0;i<4;i++){const A=i*TAU/4;f(A,Math.sin(A),Math.cos(A),i)}};
  // the walls: a broad walk behind the teeth, buttresses outside, arrow slits with light in them
  sd((A,s,c,i)=>{const X=s*HW,Z=c*HW,L=HW*2+14;b.box(X,-deep,Z,L*.9995,deep+WH-3,14,0,A,1,.55);b.box(X+s*1.2,WH-3,Z+c*1.2,L+2,3,17,0,A,1,.6);const g=i===0?3:0;for(let j=-17;j<=17;j++){if(Math.abs(j)<g)continue;const u=j*8.7;b.box(X+c*u+s*8.4,WH,Z-s*u+c*8.4,5,4.4,2.2,0,A,1,.95)}for(let j=-4;j<=4;j++){const u=j*33;if(Math.abs(u)<30&&!i)continue;b.box(X+c*u+s*8,-deep,Z-s*u+c*8,8,deep+WH-9,9,0,A,.8,.55)}for(let j=-8;j<=8;j++){if(Math.abs(j)<(i?0:2))continue;const u=j*16.5+8;b.window(X+c*u+s*7,WH-15,Z-s*u+c*7,1.3,5,A,.1)}
    // a round turret on every corner
    const cx=(s+c)*HW,cz=(c-s)*HW;b.cyl(cx,-deep,cz,15,13,deep+WH+9,14,0,.5,.9);b.cyl(cx,WH+9,cz,15.5,15.5,4,14,0,.7);b.disc(cx,WH+12,cz,15.5,14,5,.8);b.crown(cx,WH+13,cz,14.4,11,4.4,3.4)});
  // the gate
  for(const m of[-1,1]){b.cyl(m*25,-deep,HW+5,17,14,deep+56,14,0,.5,.95);b.cyl(m*25,56,HW+5,16.5,16.5,5,14,0,.7);b.cyl(m*25,61,HW+5,18.5,.1,30,14,1,.8);b.flag(m*25,90,HW+5,13,12);b.cloth(m*25,22,HW+5,9,24,0,14.6);for(let y=0;y<3;y++)b.window(m*25,12+y*15,HW+5,1.8,5.5,m*.5,14.8-y*.4)}
  b.box(0,24,HW+4,34,26,24,0);b.crown(0,50,HW+4,0,1,0,0);for(let j=-2;j<=2;j++)b.box(j*6.6,50,HW+15,4,4,2.2,0,0,1,.95);b.quad([-11,-deep,HW+16.3],[11,-deep,HW+16.3],[11,25,HW+16.3],[-11,25,HW+16.3],2,.4,.6);b.quad([11,0,HW-8.3],[-11,0,HW-8.3],[-11,25,HW-8.3],[11,25,HW-8.3],2,.4,.6);b.cloth(0,29,HW+4,12,18,0,12.2);
  // the keep, in three steps
  const K=KT/2;b.box(0,0,0,KT+14,16,KT+14,0,0,.93,.5);b.box(0,12,0,KT,72,KT,0,0,.97,.8);b.box(0,82,0,KT+6,7,KT+6,0,0,1,.5);b.box(0,86,0,KT-18,34,KT-18,0,0,.98,.7);b.box(0,118,0,KT-13,5,KT-13,0,0,1,.55);b.roof(0,123,0,KT-14,46,KT-14);b.flag(0,166,0,26,24);
  sd((A,s,c)=>{for(let j=-3;j<=3;j++)b.box(s*(K+2)+c*j*9,89,c*(K+2)-s*j*9,5,4,2,0,A,1,.95);for(let j=-2;j<=2;j++)b.box(s*(K-7.5)+c*j*8.6,123,c*(K-7.5)-s*j*8.6,4.4,3.6,2,0,A,1,.95);for(let y=0;y<5;y++)for(let u=-2;u<=2;u++)if((y>0||u)&&!(Math.abs(u)<1&&y<4))b.window(s*K*.985+c*u*11.5,22+y*12.5,c*K*.985-s*u*11.5,2.4,6.4,A,.6);for(const u of[-1,0,1])b.window(s*(K-9)*.985+c*u*11,96,c*(K-9)*.985-s*u*11,2.8,11,A,.4);b.cloth(s*K*.98,30,c*K*.98,11,40,A,1.3);
    const X=(s+c)*(K+1),Z=(c-s)*(K+1);b.cyl(X,40,Z,1,7.5,14,12,0,.55);b.cyl(X,54,Z,7.5,7.5,50,12);b.cyl(X,104,Z,8.8,8.8,4,12,0,.7);b.cyl(X,108,Z,10.5,.08,26,12,1,.8);b.flag(X,133,Z,9,8);for(let y=0;y<3;y++)b.window(X,60+y*15,Z,1.8,5,A+TAU/8,7.5);
    // a stair tower half way along each side, leading up from the yard
    b.box(s*(K+10)+c*17,0,c*(K+10)-s*17,15,34,15,0,A,.96,.55);b.roof(s*(K+10)+c*17,34,c*(K+10)-s*17,18,16,18,A);b.window(s*(K+10)+c*17,16,c*(K+10)-s*17,2,5.5,A,7.5)});
  // the people who live in there: halls and houses in rows along the walls
  const house=(x,z,w,d,a)=>{const h=7+r()*6,st=r()<.45?0:2;b.box(x,0,z,w,h,d,st,a,1,.5);b.gable(x,h-.2,z,w+2.4,d*.42+r()*3,d+3,a);const s=Math.sin(a),c=Math.cos(a);for(const u of w>17?[-.28,.28]:[0])b.window(x+s*d/2+c*u*w,2.4,z+c*d/2-s*u*w,1.8,2.6,a);if(r()<.5)b.box(x+c*w*.28,h,z-s*w*.28,2,d*.42+5,2,0,a)};
  sd((A,s,c,i)=>{for(let j=-3;j<=3;j++){const u=j*23+r()*5-2;if(!i&&Math.abs(j)<2||Math.abs(j)>2&&r()<.4)continue;const D=HW-26-r()*4;house(s*D+c*u,c*D-s*u,13+r()*9,11+r()*5,A+Math.PI+(r()-.5)*.12)}});for(const[x,z,a]of[[-66,40,1.57],[68,-34,-1.57],[-60,-62,.8],[62,56,-2.3]])house(x,z,24,15,a);b.cyl(20,0,74,5,5,2.6,10,0,.6);b.disc(20,1.6,74,4,10,3);
  return b.geo()}
// an archer tower: the shaft stays when it burns, the top comes down
const ring=(b,y,R,h)=>{b.cyl(0,y,0,R-.6,R+.8,h*.5,16,0,.6);b.cyl(0,y+h*.5,0,R+.8,R-.6,h*.5,16,0,1)};
function shaft(){const b=new B;b.cyl(0,-6,0,RT+6,RT+1,22,16,0,.45,.85);b.cyl(0,16,0,RT+1,RT*.9,TH-26,16,0,.8,.95);b.disc(0,TH-10.1,0,RT*.88,16,2,.5);ring(b,36,RT+.2,2.6);ring(b,62,RT-.6,2.6);for(let i=0;i<9;i++){const A=i*TAU/9*2+.4;b.window(0,18+i*6.6,0,1.8,5.6,A,RT+1.15-i*.24)}for(let i=0;i<4;i++)b.cloth(0,38,0,6.5,21,i*TAU/4+.8,RT+.9);return b.geo()}
function stump(){const b=new B,r=rng(7);/* broken teeth of wall where the top was */for(let i=0;i<15;i++){const A=i/15*TAU,h=4+r()*18*(i%3?.6:1);b.box(Math.sin(A)*RT*.82,TH-11,Math.cos(A)*RT*.82,6.4,h,3,0,A+.1*(r()-.5),.8,.6)}for(let i=0;i<8;i++){const A=r()*TAU;b.box(Math.sin(A)*7,TH-10,Math.cos(A)*7,1.5,9+r()*10,1.5,2,r()*3,.5,.5)}return b.geo()}
function top(){const b=new B,P=RT+6;b.cyl(0,TH-10,0,RT*.9,P,10,16,0,.4,.7);b.cyl(0,TH,0,P,P,3.4,16,0,.9);b.disc(0,TH+.8,0,P-.2,16,2,.8);b.crown(0,TH+3.4,0,P-1,15,5,3.4);for(let i=0;i<8;i++){const A=(i+.5)/8*TAU;b.box(Math.sin(A)*(RT+1),TH+.8,Math.cos(A)*(RT+1),1.5,18,1.5,2,A)}b.cyl(0,TH+18,0,P+2.5,RT*.5,18,16,1,.75);b.cyl(0,TH+36,0,RT*.5,.1,20,16,1,1);b.disc(0,TH+18.1,0,P+2.3,16,2,.35,-1);b.flag(0,TH+54,0,14,14);return b.geo()}
// an archer with a bow, a little larger than life so that you can make them out
function archer(){const b=new B;for(const s of[-1,1])b.box(s*.2,0,0,.28,1,.34,2,0,.9);b.box(0,.95,0,.78,.95,.46,1,0,1.05);b.box(0,1.95,0,.42,.44,.42,6,0,.9);b.roof(0,2.15,0,.62,.55,.66);b.box(.34,1.35,.42,.2,.2,.95,1);b.box(-.34,1.35,.2,.2,.2,.6,1);for(let i=0;i<6;i++){const a=(i-2.5)*.42;b.box(.36,1.3+Math.sin(a)*1.15,.55+Math.cos(a)*.38,.07,.52,.1,2,0)}return b.geo()}
const SHD=`uniform vec4 uCy[5];uniform vec3 uBx;float shd(vec3 w){vec2 d=normalize(uSun.xz);float te=uSun.y/length(uSun.xz),s=1.;for(int i=0;i<5;i++){if(uCy[i].w<w.y)continue;vec2 r=uCy[i].xy-w.xz;float t=dot(r,d);if(t>0.){float e=abs(r.x*d.y-r.y*d.x),h=w.y+t*te;s*=1.-(1.-smoothstep(uCy[i].z*.82,uCy[i].z*1.12,e))*(1.-smoothstep(uCy[i].w-9.,uCy[i].w+9.,h))*smoothstep(uCy[i].z,uCy[i].z*1.3,t);}}return s;}`;
export class Castles{
  constructor(scene){this.scene=scene;/* on weak machines haze and cloud shadow are worked out at the corners only */const V=COM+`in vec2 q,k;out vec3 w,n;out vec2 vq,vk;
#ifdef LOW
out vec3 vm,va;out float vc;
#endif
void main(){vec3 p=position;if(k.x>3.5&&k.x<4.5){float a=q.x*q.x;p.z+=sin(uT*4.-q.x*6.)*a*2.4+a*sin(uT*1.7)*2.;p.y-=a*1.5;}vec4 m=modelMatrix*vec4(p,1.);w=m.xyz;n=mat3(modelMatrix)*normal;vq=q;vk=k;
#ifdef LOW
va=air(vec3(0.),w);vm=air(vec3(1.),w)-va;vc=cloudSh(w);
#endif
gl_Position=projectionMatrix*viewMatrix*m;}`;
    this.F=COM+SHD+`in vec3 w,n;in vec2 vq,vk;
#ifdef LOW
in vec3 vm,va;in float vc;
#endif
out vec4 o;uniform sampler2DArray tDet;uniform sampler2D tBr;uniform vec3 uSt,uRo;uniform vec4 uB;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
void main(){vec3 N=normalize(n),V=normalize(uCam-w);float dc=length(uCam-w),k=vk.x,ao=vk.y;if(!gl_FrontFacing)N=-N;vec3 an=abs(N);vec2 tq=an.y>.7?w.xz:an.x>an.z?w.zy:w.xy;float nr=smoothstep(560.,90.,dc);
 #ifdef LOW
 const vec3 D=vec3(.5);const float big=.55;
 #else
 vec3 D=dc<900.?texture(tDet,vec3(tq*.085,0.)).rgb:vec3(.5);float big=texture(tN,tq*.006+w.y*.002).r;
 #endif
 vec3 b,em=vec3(0.);float sp=.06;
 #ifdef LOW
 if(k<1.5||k>4.5&&k<5.5){vec2 t=texture(tBr,vq*vec2(.0806,.0862)).rg;b=k>.5&&k<1.5?uRo*t.g:uSt*(k>4.5?t.r*1.06:t.r*1.25);}
 #else
 if(k<.5||k>4.5&&k<5.5){vec2 s=k<.5?vec2(3.1,1.45):vec2(2.3,2.3),g=vq/s;float row=floor(g.y);g.x+=.5*mod(row,2.);vec2 f=fract(g);vec2 e2=min(f,1.-f)*s;float e=min(e2.x,e2.y),t=h1(floor(g)),mo=1.-smoothstep(.03,.17,e);b=uSt*(.62+.5*D.z)*mix(1.,.72+.5*t,nr)*(.78+.5*big);b*=1.-.5*mo*nr;N=normalize(N+(an.y>.7?vec3(D.x-.5,0.,D.y-.5):an.x>an.z?vec3(0.,D.y-.5,D.x-.5):vec3(D.x-.5,D.y-.5,0.))*(.35+.5*nr)+vec3(0.,(f.y-.5)*.22*nr*step(k,.5),0.));
  /* rain marks and growth */
 #ifndef LOW
 float st=smoothstep(.45,.75,texture(tN,vec2(vq.x*.03,vq.y*.004)).g)*nr;b*=1.-.28*st;
 #endif
 if(uB.w<.5)b=mix(b,vec3(.045,.07,.018),smoothstep(.62,.85,big+.25*(1.-ao))*.7);if(k>4.5)b*=.85;}
 else if(k<1.5){float r=vq.y/1.25,f=fract(r),c=fract(vq.x/1.5+.5*mod(floor(r),2.));float t=h1(vec2(floor(vq.x/1.5+.5*mod(floor(r),2.)),floor(r)));b=uRo*(.55+.55*D.z)*mix(.9,(.55+.55*f)*(.8+.35*t)*(1.-.45*smoothstep(.42,.5,abs(c-.5))),nr);sp=.12;}
 #endif
 else if(k<2.5){float g=texture(tN,vec2(vq.x*.25,vq.y*.03)+w.xz*.01).r;b=vec3(.10,.058,.030)*(.5+1.1*g)*mix(1.,.6+.4*smoothstep(.0,.12,fract(vq.x/.9)),nr);}
 else if(k<3.5){float e=abs(vq.x/max(.01,1.)-.0);b=vec3(.02);em=vec3(3.2,1.35,.32)*(.55+.45*sin(uT*3.+w.x*3.+w.z))*(.35+.65*texture(tN,w.xy*.1+uT*.02).r)*(1.-uB.x);}
 else if(k<4.5){b=uRo*1.25;float m=abs(vq.x-.36)*1.5+abs(vq.y-.5);b=mix(b,vec3(.85,.8,.68),step(m,.34)*step(.17,m)*.92+step(vq.x,.06)*.9);N=vec3(N.x,.25,N.z);}
 else{float m=abs(vq.x-.5)+abs(vq.y-.45)*2.2;b=uRo*(.75+.3*D.z)*(.85+.15*sin(vq.x*14.));b=mix(b,vec3(.85,.8,.68),step(m,.36)*step(.2,m)*.9+step(.455,abs(vq.x-.5))*.8);if(vq.y>.9-.18*abs(1.-2.*fract(vq.x*2.)))b*=.55;}
 if(uB.w>.5){float s=smoothstep(.45,.8,n.y+(big-.5)*.5);if(k<3.)b=mix(b,vec3(.74,.80,.90),s*(k<2.5?.92:0.));}
 /* burnt: soot and glowing cracks */if(uB.x>0.){b*=mix(1.,.16,uB.x);float c=texture(tN,tq*.05).b*.6+texture(tN,tq*.14).b*.4;em+=vec3(5.,1.1,.12)*smoothstep(.24,.06,c)*uB.x*(.5+.5*sin(uT*1.6+w.y*.3));}
 if(uB.y>.01)em+=vec3(3.,.9,.12)*uB.y*(.3+texture(tN,tq*.05+uT*.15).r);
 #ifdef LOW
 float s=1.;
 #else
 float s=dot(N,uSun)>0.||k>3.5?dc<2200.?shd(w+N*.6):.8:0.;
 #endif
 float nl=max(dot(N,uSun),0.);if(k>3.5&&k<4.5)nl=.35+.65*abs(dot(N,uSun));
 #ifdef LOW
 vec3 L=uSunC*(nl*vc)+uAmb*((.62+.38*N.y)*ao)+uBnc*((.9-.5*N.y)*ao);if(uFire.w>.01)L+=fireL(w,N)*1.3;o=vec4((b*L+em)*vm+va,1.);
 #else
 vec3 L=uSunC*nl*s*cloudSh(w)+uAmb*(.62+.38*N.y)*ao+uBnc*(.9-.5*N.y)*ao;vec3 c=b*L+b*fireL(w,N)*1.3+em;c+=uSunC*pow(max(dot(N,normalize(uSun+V)),0.),30.)*sp*s;o=vec4(air(c,w),1.);
 #endif
 }`;
    this.V=V;const gs=shaft(),gp=stump(),gt=top();this.L=SITES.map((s,i)=>{let lo=1e9,hi=-1e9;const sn=Math.sin(s.r),cs=Math.cos(s.r),to=(x,z)=>[s.x+x*cs+z*sn,s.z+z*cs-x*sn];for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){const h=Math.max(-30,land.h(...to(a*HW/8.6,b*HW/8.6)));lo=Math.min(lo,h);hi=Math.max(hi,h)}const y=hi+2.5,c={...s,i,y,top:y+TOP,own:s.id==='home'};
      const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),s.r);c.q=q;c.m=this.mesh(yard(y-lo+8,i+2),c);c.m.position.set(s.x,y,s.z);c.m.quaternion.copy(q);c.tw=[];for(const[a,b]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const[x,z]=to(a*TD,b*TD),t={c,tower:1,x,z,y,i:c.tw.length,hp:1,max:1,dead:0,cd:rnd(1,3),a:0,vel:new T.Vector3,sf:0,id:-1-i*4-c.tw.length,p:new T.Vector3(x,y+TH-4,z)};
        /* fire, spells and the aim treat it like a dragon */const pt=[26,46,64,80,TH+2,TH+16].map(h=>new T.Vector3(x,y+h,z));t.d={p:t.p,n:Array.from({length:20},(_,i)=>pt[Math.min(5,i>>1)]),sc:5,flash:0,chest:o=>o.copy(t.p)};t.s=this.mesh(gs,c);t.r=this.mesh(gp,c);t.t=this.mesh(gt,c);for(const m of[t.s,t.r,t.t]){m.position.set(x,y,z);m.rotation.y=i+c.tw.length}t.r.visible=false;c.tw.push(t)}
      c.m.material.uniforms.uCy.value.forEach((v,j)=>j?v.set(c.tw[j-1].x,c.tw[j-1].z,RT+3,y+TH+34):v.set(s.x,s.z,KT/2+2,y+132));{c.m.updateMatrix();const iv=c.m.matrix.clone().invert(),P=[[c.m.geometry,new T.Matrix4]];for(const t of c.tw)for(const m of[t.s,t.t]){m.updateMatrix();P.push([m.geometry,iv.clone().multiply(m.matrix)])}c.w=this.mesh(whole(P),c);c.w.position.copy(c.m.position);c.w.quaternion.copy(q);c.w.visible=false}c.g=this.ground(c);this.paint(c);return c});this.by={};for(const c of this.L)this.by[c.id]=c;this.men();this.arrows()}
  mesh(g,c){const m=new T.Mesh(g,new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,tBr:{value:this.br||(this.br=bricks())},uSt:{value:lin(c.st)},uRo:{value:new T.Vector3},uB:{value:new T.Vector4(0,0,0,c.sn?1:0)},uCy:{value:c.ucy||(c.ucy=Array.from({length:5},()=>new T.Vector4))},uBx:{value:new T.Vector3}},vertexShader:this.V,fragmentShader:this.F,side:T.FrontSide}));this.scene.add(m);(this.ms||(this.ms=[])).push(m);return m}
  low(v){for(const m of this.ms){if(!!m.material.defines?.LOW===v)continue;m.material.defines=v?{LOW:1}:{};m.material.needsUpdate=true}}
  // the long shadow on the land around it
  ground(c){const n=84,S=1000,P=[],I=[],K=[],d=Math.hypot(SUN.x,SUN.z),ux=SUN.x/d,uz=SUN.z/d,te=SUN.y/d,ox=c.x-ux*230,oz=c.z-uz*230,sn=Math.sin(c.r),cs=Math.cos(c.r),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=ox+(i/n-.5)*S,z=oz+(j/n-.5)*S,y=Math.max(0,land.h(x,z));P.push(x,y+.5,z);let s=1;for(const q of c.ucy){const rx=q.x-x,rz=q.y-z,t=rx*ux+rz*uz;if(t<0)continue;const e=Math.abs(rx*uz-rz*ux);s*=1-(1-sm(q.z*.7,q.z*1.35,e))*(1-sm(q.w-22,q.w+4,y+t*te))}let bx=0;for(let t=4;t<330;t+=9){if(y+t*te>c.y+WH)break;const a=x+ux*t-c.x,b=z+uz*t-c.z;bx=Math.max(bx,1-sm(HW,HW+14,Math.max(Math.abs(a*cs-b*sn),Math.abs(b*cs+a*sn))))}const a=x-c.x,b=z-c.z,f=Math.max(Math.abs(a*cs-b*sn),Math.abs(b*cs+a*sn))-HW-6,ed=1-sm(.42,.5,Math.max(Math.abs(i/n-.5),Math.abs(j/n-.5)));K.push(Math.max((1-s*(1-bx))*.62,.5*Math.exp(-Math.max(f,0)*.09))*ed)}
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;if(K[a]+K[a+1]+K[a+n+1]+K[a+n+2]>.02)I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('s',new T.Float32BufferAttribute(K,1));g.setIndex(I);g.computeBoundingSphere();
    const m=new T.Mesh(g,new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:U,transparent:true,depthWrite:false,vertexShader:COM+`in float s;out float a;void main(){vec3 v=uCam-position;float d=length(v);a=s*exp(-d*.0004);gl_Position=projectionMatrix*viewMatrix*vec4(position+v/d*min(d*.02+1.,d*.3),1.);}`,fragmentShader:COM+`in float a;out vec4 o;void main(){o=vec4(uHz*.02,a);}`}));m.renderOrder=2;this.scene.add(m);return m}
  // whose roofs and flags these are
  paint(c){const v=lin(ROOF[c.own?'me':c.by||c.id]);for(const m of[c.m,c.w,...c.tw.flatMap(t=>[t.s,t.r,t.t])])m.material.uniforms.uRo.value.copy(v)}
  men(){const g=new T.InstancedBufferGeometry,o=archer();for(const k in o.attributes)g.setAttribute(k,o.attributes[k]);g.setIndex(o.index);const n=this.L.length*4*MEN;this.ma=new T.InstancedBufferAttribute(new Float32Array(n*4),4).setUsage(T.DynamicDrawUsage);this.mb=new T.InstancedBufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);g.setAttribute('a',this.ma);g.setAttribute('c',this.mb);g.instanceCount=0;this.mg=g;const m=new T.Mesh(g,new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:U,side:T.DoubleSide,vertexShader:COM+'in vec2 k;in vec4 a;in vec3 c;out vec3 w,n,b;void main(){float s=sin(a.w),e=cos(a.w);vec3 p=position*1.9;p=vec3(p.x*e+p.z*s,p.y,p.z*e-p.x*s);n=vec3(normal.x*e+normal.z*s,normal.y,normal.z*e-normal.x*s);w=p+a.xyz;b=k.x<1.5?c:k.x<2.5?vec3(.07,.045,.03):vec3(.5,.3,.2);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:COM+'in vec3 w,n,b;out vec4 o;void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 L=uSunC*max(dot(N,uSun)*.8+.2,0.)*.7+uAmb*.7;o=vec4(air(b*L+b*fireL(w,N),w),1.);}'}));m.frustumCulled=false;this.scene.add(m)}
  arrows(){const b=new B;b.box(0,0,0,.14,3.4,.14,2);b.roof(0,3.4,0,.42,.9,.42,0,3);for(const r of[0,1.57])b.box(0,.1,0,.6,.7,.04,4,r);const o=b.geo(),g=new T.InstancedBufferGeometry;g.setAttribute('position',o.attributes.position);g.setAttribute('k',o.attributes.k);g.setIndex(o.index);this.aa=new T.InstancedBufferAttribute(new Float32Array(ARW*3),3).setUsage(T.DynamicDrawUsage);this.ab=new T.InstancedBufferAttribute(new Float32Array(ARW*3),3).setUsage(T.DynamicDrawUsage);g.setAttribute('a',this.aa);g.setAttribute('d',this.ab);g.instanceCount=0;this.ag=g;const m=new T.Mesh(g,new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:U,side:T.DoubleSide,vertexShader:COM+'in vec2 k;in vec3 a,d;out vec3 w,b;void main(){vec3 y=d,x=normalize(cross(abs(y.y)>.95?vec3(1.,0.,0.):vec3(0.,1.,0.),y)),z=cross(x,y);vec3 p=position;w=a+x*p.x+y*(p.y-3.4)+z*p.z;b=k.x>2.5&&k.x<3.5?vec3(5.,1.9,.3):k.x>3.5?vec3(.7,.66,.58):vec3(.16,.09,.04);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:COM+'in vec3 w,b;out vec4 o;void main(){o=vec4(air(b*(uSunC*.3+uAmb*.5),w),1.);}'}));m.frustumCulled=false;this.scene.add(m)}
  near(x,z,R){for(const c of this.L)if(hyp(x-c.x,z-c.z)<R)return c;return null}
  // the ground as something that flies has to see it: yard, towers and keep included
  loc(c,x,z){const dx=x-c.x,dz=z-c.z,s=Math.sin(c.r),e=Math.cos(c.r);return[dx*e-dz*s,dz*e+dx*s]}
  h(x,z,y=1e9){const g=land.h(x,z);for(const c of this.L){if(Math.abs(x-c.x)>225||Math.abs(z-c.z)>225)continue;const[a,b]=this.loc(c,x,z),m=Math.max(Math.abs(a),Math.abs(b));if(m<HW+8)return Math.max(g,y<c.y-7?-99:c.y+(m>HW-9&&y>c.y+WH-3?WH+1:1))}return g}
  // the height a wild dragon keeps over a castle: low over the yard, high over what stands in it
  over(x,z){const g=land.h(x,z);for(const c of this.L){if(Math.abs(x-c.x)>225||Math.abs(z-c.z)>225)continue;const[a,b]=this.loc(c,x,z),A=Math.abs(a),B2=Math.abs(b);if(Math.max(A,B2)>HW+20)continue;return Math.max(g,c.y+(Math.max(A,B2)<KT/2+30?TOP:hyp(A-TD,B2-TD)<RT+28?TH+62:WH+26))}return g}
  // stone is hard: slide around it. Gives how deep you were in it
  push(p){let k=0;for(const c of this.L){if(hyp(p.x-c.x,p.z-c.z)>235||p.y>c.top+10)continue;const s=Math.sin(c.r),e=Math.cos(c.r),out=(a,b,h)=>{/* out of a square of half side h, by the shortest way */const A=Math.abs(a),B2=Math.abs(b),d=h-Math.max(A,B2),X=A>B2?Math.sign(a)*d:0,Z=A>B2?0:Math.sign(b)*d;p.x+=X*e+Z*s;p.z+=Z*e-X*s;k=Math.max(k,Math.min(4,Math.abs(d)))};let[a,b]=this.loc(c,p.x,p.z),m=Math.max(Math.abs(a),Math.abs(b));
      if(p.y<c.y+WH-3&&m<HW+13&&(m>HW-13||p.y<c.y-7))out(a,b,m>HW||p.y<c.y-7?HW+13:HW-13);[a,b]=this.loc(c,p.x,p.z);m=Math.max(Math.abs(a),Math.abs(b));const y=p.y-c.y,kh=y<14?KT/2+12:y<94?KT/2+9:y<124?KT/2-3:y<172?(KT/2-5)*(172-y)/48+6:0;if(m<kh)out(a,b,kh);
      for(const t of c.tw){const dx=p.x-t.x,dz=p.z-t.z,D=hyp(dx,dz)||.01,R=t.dead?y<TH+4?RT+6:0:y<TH-12?RT+6:y<TH+20?RT+13:y<TH+58?(RT+9)*(TH+58-y)/38+5:0;if(D<R){p.x+=dx/D*(R-D);p.z+=dz/D*(R-D);k=Math.max(k,Math.min(4,R-D))}}}return k}
  // burnt down: the top breaks off and falls
  fall(t,now=0,from=null){t.dead=1;t.ft=now?9:0;t.fa=from?Math.atan2(t.x-from.x,t.z-from.z)+rnd(-.5,.5):rnd(TAU);t.hp=0;t.r.visible=true;t.t.visible=!now}
  raise(t,hp){t.dead=0;t.hp=t.max=hp;t.ft=0;t.burn=0;t.r.visible=false;t.t.visible=true;t.t.position.set(t.x,t.y,t.z);t.t.quaternion.copy(t.s.quaternion);t.up=1}
  update(dt,cam,shots,aim){const ax=new T.Vector3,Q=new T.Quaternion;let n=0;const A=this.ma.array,C=this.mb.array,c0=cam.position;
    for(const c of this.L){const D=hyp(c.x-c0.x,c.z-c0.z);c.g.visible=D<1900;/* what is near is drawn first, so that nothing behind it has to be worked out */const one=D>900&&c.tw.every(t=>!t.dead&&!t.burn&&!(t.hot>0)&&t.hp>=t.max);c.w.visible=one;c.m.visible=!one;c.m.renderOrder=c.w.renderOrder=-900+D*.1;for(const t of c.tw){const far=one,ro=-900+hyp(t.x-c0.x,t.z-c0.z)*.1-4;t.s.renderOrder=t.r.renderOrder=t.t.renderOrder=ro;t.s.visible=!far;if(t.dead){t.r.visible=!far;if(t.ft<4.6){t.ft+=dt;const f=t.ft;ax.set(Math.cos(t.fa),0,-Math.sin(t.fa));Q.setFromAxisAngle(ax,Math.min(2.4,f*f*.3));t.t.quaternion.copy(t.s.quaternion).premultiply(Q);/* it turns about the edge it breaks at */const px=Math.sin(t.fa)*RT*.6,pz=Math.cos(t.fa)*RT*.6,o=new T.Vector3(-px,-(TH-8),-pz).applyQuaternion(Q);t.t.position.set(t.x+px+o.x+Math.sin(t.fa)*f*f*2,t.y+TH-8+o.y-Math.max(0,f-.8)**2*13,t.z+pz+o.z+Math.cos(t.fa)*f*f*2);if(f>=4.6)t.t.visible=false}}else t.t.visible=!far;
        t.burn=clamp((t.burn||0)+(t.dead?dt*.9:-dt));t.hot=Math.max(0,(t.hot||0)-dt*2.2);const dm=t.dead?1:clamp(1-t.hp/t.max)*.55;for(const m of[t.s,t.r,t.t]){const u=m.material.uniforms.uB.value;u.x=Math.max(t.burn*.9,dm);u.y=Math.min(1,t.hot)*.9}
        if(D<950&&!t.dead){const w=aim(t);if(w!=null)t.a=w;const R=ROOFL[c.own?'me':c.by||c.id];for(let i=0;i<MEN;i++){const B=t.a+(i-MEN/2+.5)*.42,j=n*4;A[j]=t.x+Math.sin(B)*(RT+3.4);A[j+1]=t.y+TH+.8;A[j+2]=t.z+Math.cos(B)*(RT+3.4);A[j+3]=t.a;C[n*3]=R.x;C[n*3+1]=R.y;C[n*3+2]=R.z;n++}}}}
    this.mg.instanceCount=n;this.ma.needsUpdate=this.mb.needsUpdate=true;let m=0;const P=this.aa.array,V=this.ab.array;for(const s of shots)if(s.ar&&m<ARW){const l=s.v.length()||1;P[m*3]=s.p.x;P[m*3+1]=s.p.y;P[m*3+2]=s.p.z;V[m*3]=s.v.x/l;V[m*3+1]=s.v.y/l;V[m*3+2]=s.v.z/l;m++}this.ag.instanceCount=m;this.aa.needsUpdate=this.ab.needsUpdate=true}}
const ROOFL=Object.fromEntries(Object.entries(ROOF).map(([k,v])=>[k,lin(v)]));
export const PLAT=TH,ARC=RT+4;
