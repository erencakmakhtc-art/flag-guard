// The solid world: every piece is a rounded shape with an exact distance to it. A body can move a group of shapes (sails, bells, a ship) and carry whoever stands on it.
import {landH,slopeN} from './terrain.js';
export const BOX=0,CYL=1,ELL=2,CAP=3;
export const n3=[0,1,0];// surface normal of the last distance asked for
const abs=Math.abs,hyp=Math.hypot,max=Math.max,min=Math.min,CELL=4;
// rotation matrix (rows) for yaw, then pitch, then roll
export function rot(m,yaw,rx=0,rz=0){const a=Math.cos(rx),b=Math.sin(rx),c=Math.cos(yaw),d=Math.sin(yaw),e=Math.cos(rz),f=Math.sin(rz);m[0]=c*e+d*b*f;m[1]=d*b*e-c*f;m[2]=a*d;m[3]=a*f;m[4]=a*e;m[5]=-b;m[6]=c*b*f-d*e;m[7]=d*f+c*b*e;m[8]=a*c;return m}
export const mul=(o,a,b)=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++)o[r*3+c]=a[r*3]*b[c]+a[r*3+1]*b[c+3]+a[r*3+2]*b[c+6];return o};
export class Col{
  // t shape, a b c half sizes (CYL and CAP: a radius, b half height), p place, m rotation, o: {bounce, mat, slip, soft, noGrab, on}
  constructor(t,a,b,c,p,m,o={}){this.t=t;this.a=a;this.b=b;this.c=c;this.x=p[0];this.y=p[1];this.z=p[2];this.m=m;this.o=o;this.bounce=o.bounce||0;this.mat=o.mat||'wood';this.soft=o.soft||0;this.slip=o.slip||0;this.body=null;this.off=0;this.R=t===BOX?hyp(a,b,c):t===CYL?hyp(a,b):t===ELL?max(a,b,c):a+b}
  dist(X,Y,Z){const m=this.m,dx=X-this.x,dy=Y-this.y,dz=Z-this.z,x=m[0]*dx+m[3]*dy+m[6]*dz,y=m[1]*dx+m[4]*dy+m[7]*dz,z=m[2]*dx+m[5]*dy+m[8]*dz;let d,gx=0,gy=0,gz=0;
    if(this.t===BOX){const qx=abs(x)-this.a,qy=abs(y)-this.b,qz=abs(z)-this.c,sx=x<0?-1:1,sy=y<0?-1:1,sz=z<0?-1:1;if(qx>0||qy>0||qz>0){const u=qx>0?qx:0,v=qy>0?qy:0,w=qz>0?qz:0;d=hyp(u,v,w);gx=sx*u/d;gy=sy*v/d;gz=sz*w/d}else if(qy>=qx&&qy>=qz){d=qy;gy=sy}else if(qx>qz){d=qx;gx=sx}else{d=qz;gz=sz}}
    else if(this.t===CYL){const l=hyp(x,z)||1e-6,q=l-this.a,h=abs(y)-this.b,s=y<0?-1:1;if(q>0&&h>0){d=hyp(q,h);gx=x/l*q/d;gz=z/l*q/d;gy=s*h/d}else if(h>q){d=h;gy=s}else{d=q;gx=x/l;gz=z/l}}
    else if(this.t===ELL){const A=this.a,B=this.b,C=this.c,k0=hyp(x/A,y/B,z/C),k1=hyp(x/(A*A),y/(B*B),z/(C*C))||1e-6;d=k0<.02?-min(A,B,C):k0*(k0-1)/k1;gx=x/(A*A)/k1;gy=y/(B*B)/k1;gz=z/(C*C)/k1}
    else{const h=y-max(-this.b,min(this.b,y)),l=hyp(x,h,z)||1e-6;d=l-this.a;gx=x/l;gy=h/l;gz=z/l}
    n3[0]=m[0]*gx+m[1]*gy+m[2]*gz;n3[1]=m[3]*gx+m[4]*gy+m[5]*gz;n3[2]=m[6]*gx+m[7]*gy+m[8]*gz;return d}
}
// a moving group. fn(t,b) sets b.x b.y b.z b.yaw b.rx b.rz
export class Body{
  constructor(fn,o={}){this.fn=fn;this.x=this.y=this.z=this.yaw=this.rx=this.rz=0;this.m=new Float64Array(9);this.pm=new Float64Array(9);this.px=this.py=this.pz=0;this.cols=[];this.props=[];this.R=0;this.st=o.st||null;this.o=o;this.stepOn=o.on||null;this.live=false}
  col(c){c.lx=c.x;c.ly=c.y;c.lz=c.z;c.lm=c.m;c.m=new Float64Array(9);c.body=this;this.cols.push(c);this.R=max(this.R,hyp(c.lx,c.ly,c.lz)+c.R);return c}
  move(t,first){this.pyaw=this.yaw;this.px=this.x;this.py=this.y;this.pz=this.z;this.pm.set(this.m);this.fn(t,this);rot(this.m,this.yaw,this.rx,this.rz);if(first){this.pyaw=this.yaw;this.px=this.x;this.py=this.y;this.pz=this.z;this.pm.set(this.m)}
    const m=this.m;for(const c of this.cols){c.x=this.x+m[0]*c.lx+m[1]*c.ly+m[2]*c.lz;c.y=this.y+m[3]*c.lx+m[4]*c.ly+m[5]*c.lz;c.z=this.z+m[6]*c.lx+m[7]*c.ly+m[8]*c.lz;mul(c.m,m,c.lm)}}
  // where a point that rode along during the last step is now
  carry(p){const m=this.pm,dx=p.x-this.px,dy=p.y-this.py,dz=p.z-this.pz,x=m[0]*dx+m[3]*dy+m[6]*dz,y=m[1]*dx+m[4]*dy+m[7]*dz,z=m[2]*dx+m[5]*dy+m[8]*dz,q=this.m;p.x=this.x+q[0]*x+q[1]*y+q[2]*z;p.y=this.y+q[3]*x+q[4]*y+q[5]*z;p.z=this.z+q[6]*x+q[7]*y+q[8]*z}
  toLocal(x,y,z,o){const m=this.m,dx=x-this.x,dy=y-this.y,dz=z-this.z;o[0]=m[0]*dx+m[3]*dy+m[6]*dz;o[1]=m[1]*dx+m[4]*dy+m[7]*dz;o[2]=m[2]*dx+m[5]*dy+m[8]*dz;return o}
  toWorld(x,y,z,o){const m=this.m;o[0]=this.x+m[0]*x+m[1]*y+m[2]*z;o[1]=this.y+m[3]*x+m[4]*y+m[5]*z;o[2]=this.z+m[6]*x+m[7]*y+m[8]*z;return o}
  vel(p,dt,o){const q={x:p.x,y:p.y,z:p.z};/* the point that is at p now: one step ago */const l=this.toLocal(p.x,p.y,p.z,[0,0,0]),m=this.pm;o[0]=(p.x-(this.px+m[0]*l[0]+m[1]*l[1]+m[2]*l[2]))/dt;o[1]=(p.y-(this.py+m[3]*l[0]+m[4]*l[1]+m[5]*l[2]))/dt;o[2]=(p.z-(this.pz+m[6]*l[0]+m[7]*l[1]+m[8]*l[2]))/dt;return o}
}
const LAND={mat:'grass',bounce:0,soft:0,slip:0,body:null,o:{},land:1};
export class Solid{
  constructor(){this.grid=new Map();this.bodies=[];this.cand=[];this.stamp=0;this.hit=null;this.all=[]}
  key(i,j,k){return(i+512)*1048576+(j+256)*1024+(k+512)}
  add(c){this.all.push(c);const r=c.R,ex=c.t===BOX?[0,3,6].map(k=>abs(c.m[k])*c.a+abs(c.m[k+1])*c.b+abs(c.m[k+2])*c.c):c.t===ELL?[r,r,r]:[0,3,6].map(k=>{const s=Math.sqrt(max(0,1-c.m[k+1]**2));return c.t===CYL?abs(c.m[k+1])*c.b+s*c.a:abs(c.m[k+1])*c.b+c.a});const f=v=>Math.floor(v/CELL);for(let i=f(c.x-ex[0]);i<=f(c.x+ex[0]);i++)for(let j=f(c.y-ex[1]);j<=f(c.y+ex[1]);j++)for(let k=f(c.z-ex[2]);k<=f(c.z+ex[2]);k++){const q=this.key(i,j,k);let L=this.grid.get(q);if(!L)this.grid.set(q,L=[]);L.push(c)}c.stamp=0;return c}
  // the shapes that can matter within R of a point
  near(x,y,z,R){const C=this.cand;C.length=0;const s=++this.stamp,f=v=>Math.floor(v/CELL);for(let i=f(x-R);i<=f(x+R);i++)for(let j=f(y-R);j<=f(y+R);j++)for(let k=f(z-R);k<=f(z+R);k++){const L=this.grid.get(this.key(i,j,k));if(L)for(const c of L)if(c.stamp!==s){c.stamp=s;if(!c.off)C.push(c)}}
    for(const b of this.bodies){if(!b.live)continue;const d=hyp(b.x-x,b.y-y,b.z-z);if(d>b.R+R)continue;for(const c of b.cols)if(!c.off&&hyp(c.x-x,c.y-y,c.z-z)<c.R+R)C.push(c)}this.low=landH(x,z)>y-R-4}
  // distance from a point to the nearest surface among them; n3 and hit tell which
  sdf(x,y,z,skip){let b=1e9,a=0,c=1,e=0,h=null;for(const q of this.cand){if(q===skip)continue;const d=q.dist(x,y,z);if(d<b){b=d;a=n3[0];c=n3[1];e=n3[2];h=q}}
    if(this.low){const g=landH(x,z);slopeN(x,z,n3);const d=(y-g)*n3[1];if(d<b){b=d;a=n3[0];c=n3[1];e=n3[2];h=LAND}}n3[0]=a;n3[1]=c;n3[2]=e;this.hit=h;return b}
  // a ball of radius r sent from o along d: how far it gets (len if nothing is in the way)
  trace(x,y,z,dx,dy,dz,len,r){let t=0;for(let i=0;i<40&&t<len;i++){const d=this.sdf(x+dx*t,y+dy*t,z+dz*t)-r;if(d<.004)return t;t+=max(d*.98,.012)}this.hit=null;return len}
  moveAll(t,x,y,z,R=60){for(const b of this.bodies){const L=b.o.always||hyp(b.x-x,b.y-y,b.z-z)<b.R+R;b.move(t,!b.live);b.live=L}}
}
