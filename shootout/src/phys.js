// Walking and shooting against the plain data of the map: solids in a grid, the height field below them.
import * as W from './terrain.js';
const hyq=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c); // Math.hypot is many times slower
const {WATER}=W,C=2,GX=W.RX+4,GZ=W.RZ+4,NX=GX*2/C,NZ=GZ*2/C;let G=null;const cl=(x,a,b)=>x<a?a:x>b?b:x;
export const STEP=.5,DEEP=-1.95;
export function build(){G=Array.from({length:NX*NZ},()=>[]);W.SOL.forEach((s,id)=>{s.id=id;s.q=0;const ax=s.t?s.r:Math.abs(s.hx*s.c)+Math.abs(s.hz*s.s),az=s.t?s.r:Math.abs(s.hx*s.s)+Math.abs(s.hz*s.c);s.ax=ax;s.az=az;for(let j=cl((s.z-az+GZ)/C|0,0,NZ-1);j<=cl((s.z+az+GZ)/C|0,0,NZ-1);j++)for(let i=cl((s.x-ax+GX)/C|0,0,NX-1);i<=cl((s.x+ax+GX)/C|0,0,NX-1);i++)G[j*NX+i].push(s)})}
export const near=(x,z)=>G[cl((z+GZ)/C|0,0,NZ-1)*NX+cl((x+GX)/C|0,0,NX-1)];
// how far (x,z) is outside a solid, seen from above; negative inside. n gets the way out
const nn=[0,0];export function out(s,x,z,n=nn){const dx=x-s.x,dz=z-s.z;if(s.t){const l=hyq(dx,dz)||1e-6;n[0]=dx/l;n[1]=dz/l;return l-s.r}const a=dx*s.c-dz*s.s,b=dx*s.s+dz*s.c,u=Math.abs(a)-s.hx,v=Math.abs(b)-s.hz,sa=a<0?-1:1,sb=b<0?-1:1;let p,q,d;if(u>0&&v>0){d=hyq(u,v);p=sa*u/d;q=sb*v/d}else if(u>v){d=u;p=sa;q=0}else{d=v;p=0;q=sb}n[0]=p*s.c+q*s.s;n[1]=-p*s.s+q*s.c;return d}
// the highest thing one can stand on at (x,z) that is not above y+step
export function floor(x,z,y,r=.16,step=STEP){let h=W.landH(x,z);for(const s of near(x,z))if(s.y1<=y+step&&s.y1>h&&out(s,x,z)<r)h=s.y1;return h}
export function ceil(x,z,y,r=.2){let h=99;for(const s of near(x,z))if(s.y0>=y&&s.y0<h&&out(s,x,z)<r)h=s.y0;return h}
const N=[0,0,0];
// moves a body by (dx,dz): pushed out of walls, no climbing of cliffs, no way into deep water
export function slide(u,dx,dz,r,h){/* who was carried out over the lake comes back at the pace of the wind, never at a jump */const BX=Math.max(W.PX+3,Math.abs(u.x)),BZ=Math.max(W.PZ+3,Math.abs(u.z)),L=hyq(dx,dz),n=Math.max(1,Math.ceil(L/.22));dx/=n;dz/=n;let hit=0;for(let k=0;k<n;k++){let x=u.x+dx,z=u.z+dz;const g0=W.landH(u.x,u.z),g=W.landH(x,z);
      // steep ground: only along it
      if(u.y<g+.35&&(g>g0+.0005&&g-g0>hyq(dx,dz)*1.05)||g<DEEP&&g<g0){W.slopeN(x,z,N);const l=hyq(N[0],N[2])||1,nx=N[0]/l,nz=N[2]/l,d=dx*nx+dz*nz;x-=nx*d;z-=nz*d;const g2=W.landH(x,z);if(g2>g0+hyq(dx,dz)*1.3&&u.y<g2+.3||g2<DEEP&&g2<g0-.002){x=u.x;z=u.z}hit=1}
      for(let it=0;it<3;it++){let any=0;for(const s of near(x,z)){if(s.y1<=u.y+STEP||s.y0>=u.y+h)continue;const d=out(s,x,z);if(d<r){x+=nn[0]*(r-d);z+=nn[1]*(r-d);any=1;hit=1;u.wx=nn[0];u.wz=nn[1]}}if(!any)break}
      u.x=cl(x,-BX,BX);u.z=cl(z,-BZ,BZ)}return hit}
export const free=(x,z,y,r,h)=>{for(const s of near(x,z))if(s.y1>y+STEP&&s.y0<y+h&&out(s,x,z)<r)return false;return true};
// ---- a straight line through the world. Answers the distance; R holds what was hit
export const R={t:0,nx:0,ny:0,nz:0,m:'',s:null};let stamp=0;
function rayBox(s,x,y,z,dx,dy,dz,max){const ox=x-s.x,oz=z-s.z,a=ox*s.c-oz*s.s,b=ox*s.s+oz*s.c,da=dx*s.c-dz*s.s,db=dx*s.s+dz*s.c;let t0=0,t1=max,ax=-1,sg=0;const ax3=(o,d,lo,hi,k)=>{if(Math.abs(d)<1e-9)return o>lo&&o<hi;let u=(lo-o)/d,v=(hi-o)/d,g=-1;if(u>v){const q=u;u=v;v=q;g=1}if(u>t0){t0=u;ax=k;sg=g}if(v<t1)t1=v;return t0<t1};if(!ax3(a,da,-s.hx,s.hx,0)||!ax3(b,db,-s.hz,s.hz,2)||!ax3(y,dy,s.y0,s.y1,1)||ax<0)return-1;if(ax===1){R.nx=R.nz=0;R.ny=sg}else{const p=ax===0?sg:0,q=ax===2?sg:0;R.nx=p*s.c+q*s.s;R.nz=-p*s.s+q*s.c;R.ny=0}return t0}
function rayPost(s,x,y,z,dx,dy,dz,max){const ox=x-s.x,oz=z-s.z,A=dx*dx+dz*dz,B=ox*dx+oz*dz,c=ox*ox+oz*oz-s.r*s.r;let best=-1;if(A>1e-9){const D=B*B-A*c;if(D>0){const t=(-B-Math.sqrt(D))/A,Y=y+dy*t;if(t>0&&t<max&&Y>s.y0&&Y<s.y1){best=t;R.nx=(ox+dx*t)/s.r;R.nz=(oz+dz*t)/s.r;R.ny=0}}}for(const[Y,g]of[[s.y1,1],[s.y0,-1]])if(dy*g<0){const t=(Y-y)/dy;if(t>0&&t<max&&(best<0||t<best)){const X=ox+dx*t,Z=oz+dz*t;if(X*X+Z*Z<s.r*s.r){best=t;R.nx=R.nz=0;R.ny=g}}}return best}
export function ray(x,y,z,dx,dy,dz,max,quick){stamp++;let best=max,hs=null,n0=0,n1=0,n2=0;
  // solids, cell after cell
  let i=Math.floor((x+GX)/C),j=Math.floor((z+GZ)/C);const si=dx>0?1:-1,sj=dz>0?1:-1,td=Math.abs(C/(dx||1e-9)),te=Math.abs(C/(dz||1e-9));let ti=((i+(dx>0?1:0))*C-GX-x)/(dx||1e-9),tj=((j+(dz>0?1:0))*C-GZ-z)/(dz||1e-9),t=0;if(ti<0)ti=1e9;if(tj<0)tj=1e9;for(let g=0;g<200&&t<best;g++){if(i>=0&&j>=0&&i<NX&&j<NZ)for(const s of G[j*NX+i]){if(s.q===stamp)continue;s.q=stamp;const d=(s.t?rayPost:rayBox)(s,x,y,z,dx,dy,dz,best);if(d>=0&&d<best){best=d;hs=s;n0=R.nx;n1=R.ny;n2=R.nz;if(quick)return best}}else if(i<-1||j<-1||i>NX||j>NZ)break;if(ti<tj){t=ti;ti+=td;i+=si}else{t=tj;tj+=te;j+=sj}}
  // the ground
  let a=0,p=0;for(let g=0;g<400&&a<best;g++){const h=y+dy*a-W.landH(x+dx*a,z+dz*a);if(h<0){let lo=p,hi=a;for(let k=0;k<7;k++){const m=(lo+hi)/2;if(y+dy*m<W.landH(x+dx*m,z+dz*m))hi=m;else lo=m}if(hi<best){best=hi;hs=null;if(quick)return best;W.slopeN(x+dx*hi,z+dz*hi,N);n0=N[0];n1=N[1];n2=N[2];R.g=1;R.t=best;R.nx=n0;R.ny=n1;R.nz=n2;R.s=null;R.m=landM(x+dx*hi,z+dz*hi);return best}break}p=a;a+=Math.max(.25,Math.min(4,h*.55));if(y+dy*a>14&&dy>0)break}
  R.t=best;R.g=0;R.s=hs;R.nx=n0;R.ny=n1;R.nz=n2;R.m=hs?hs.m:best<max?'dirt':'';return best}
export const landM=(x,z)=>W.landH(x,z)<WATER-.05?'water':W.zoneN(x,z)>.55?'snow':W.zoneE(x,z)>.55?'ash':W.zoneW(x,z)>.55?'sand':W.grassAt(x,z)>.45?'grass':'dirt';
export const see=(ax,ay,az,bx,by,bz)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,l=hyq(dx,dy,dz)||1e-6;return ray(ax,ay,az,dx/l,dy/l,dz/l,l-.05,true)>=l-.06};
