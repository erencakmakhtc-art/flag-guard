// Puts the riders in their saddles: legs astride, the lance under the right arm, the shield on the left; and lets them fly, roll, get up and run.
import {Q} from './gfx.js';import * as W from './terrain.js';
const sin=Math.sin,cos=Math.cos,cl=(x,a,b)=>x<a?a:x>b?b:x,hy=Math.hypot,PI=Math.PI;
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],qc=q=>[-q[0],-q[1],-q[2],q[3]],qx=a=>[sin(a/2),0,0,cos(a/2)],qy=a=>[0,sin(a/2),0,cos(a/2)],qz=a=>[0,0,sin(a/2),cos(a/2)];
export const rot=(q,v)=>{const[x,y,z,w]=q,tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return[v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx]};
const nr=v=>{const l=hy(...v)||1;return[v[0]/l,v[1]/l,v[2]/l]},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// the turn that takes the axes X,Y,Z (orthonormal columns) from the identity
const qb=(X,Y,Z)=>{const t=X[0]+Y[1]+Z[2];let q;if(t>0){const s=.5/Math.sqrt(t+1);q=[(Y[2]-Z[1])*s,(Z[0]-X[2])*s,(X[1]-Y[0])*s,.25/s]}else if(X[0]>Y[1]&&X[0]>Z[2]){const s=2*Math.sqrt(1+X[0]-Y[1]-Z[2]);q=[.25*s,(Y[0]+X[1])/s,(Z[0]+X[2])/s,(Y[2]-Z[1])/s]}else if(Y[1]>Z[2]){const s=2*Math.sqrt(1+Y[1]-X[0]-Z[2]);q=[(Y[0]+X[1])/s,.25*s,(Z[1]+Y[2])/s,(Z[0]-X[2])/s]}else{const s=2*Math.sqrt(1+Z[2]-X[0]-Y[1]);q=[(Z[0]+X[2])/s,(Z[1]+Y[2])/s,.25*s,(X[1]-Y[0])/s]}return q};
const GOLD=[.95,.56,.09];
const U1=.275,U2=.255+.055;
export class Crowd{
  constructor(army,beasts,lances,pack){this.a=army;this.b=beasts;this.l=lances;this.p=pack;this.rows=new Map();this.reset()}
  reset(){this.rows.clear();this.free=[...Array(this.a.max).keys()].reverse();this.b.reset()}
  st(u){let v=this.rows.get(u);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),t:new Float32Array(64),hp:[0,0,0],s:{q:null,hp:null,x:0,y:0,z:0,yaw:0,scale:1,tum:null},fresh:true,ph:u.seed*3,lp:0,br:0,tw:0,ln:0,sw:0,g:[0,0,0],d:[0,0,1]};v.s.q=v.q;v.s.hp=v.hp;this.rows.set(u,v)}return v}
  set(q,b,a){const i=b*4;q[i]=a[0];q[i+1]=a[1];q[i+2]=a[2];q[i+3]=a[3]}
  // an arm of two links from the shoulder to H, the elbow towards P; all in the rider's own space. side -1: the right one
  arm(q,Qc,S,H,P,side,hand){const d=[H[0]-S[0],H[1]-S[1],H[2]-S[2]],L=cl(hy(...d),.14,(U1+U2)*.995),n=nr(d),c=cl((U1*U1+L*L-U2*U2)/(2*U1*L),-1,1),s=Math.sqrt(1-c*c),k=dt3(P,n),p=nr([P[0]-n[0]*k,P[1]-n[1]*k,P[2]-n[2]*k]),e=[S[0]+(n[0]*c+p[0]*s)*U1,S[1]+(n[1]*c+p[1]*s)*U1,S[2]+(n[2]*c+p[2]*s)*U1],u1=nr([e[0]-S[0],e[1]-S[1],e[2]-S[2]]),u2=nr([S[0]+n[0]*L-e[0],S[1]+n[1]*L-e[1],S[2]+n[2]*L-e[2]]);
    // the arm of the resting figure points along x; its bend shows forward
    const fr=u=>{const X=[u[0]*side,u[1]*side,u[2]*side];let Y=cr(p,X);/* keep the plate on top of the arm */Y=nr(cr(cr(X,[0,1,.25]),X));const Z=cr(X,Y);return qb(X,Y,Z)};const g1=fr(u1),g2=fr(u2),b=side<0?7:4;this.set(q,b,qm(qc(Qc),g1));this.set(q,b+1,qm(qc(g1),g2));const gh=hand?hand:g2;this.set(q,b+2,qm(qc(g2),gh))}
  seated(u,v,dt,seat,ld,yaw){const q=v.t,A=this.a;A.sample(this.p.clip('stand'),v.ph+=dt,q,v.hp,1,0,16);v.hp[0]=v.hp[1]=v.hp[2]=0;const m=u.m,f=cl(hy(m.vx,m.vz)/13,0,1);
    const k=m.K.r/.85*1.02;this.set(q,10,qm(qz(.50*k),qx(-1.02)));this.set(q,13,qm(qz(-.50*k),qx(-1.02)));this.set(q,11,qm(qx(1.15),qz(-.24)));this.set(q,14,qm(qx(1.15),qz(.24)));this.set(q,12,qx(-.18));this.set(q,15,qx(-.18));
    const e=Math.min(1,dt*14),tw=cl(Math.atan2(sin(Math.atan2(ld[0],ld[2])-yaw),cos(Math.atan2(ld[0],ld[2])-yaw)),-1.35,1.35);v.tw+=(tw-v.tw)*e;v.br+=((u.br?1:0)-v.br)*Math.min(1,dt*18);v.sw+=((u.sw||0)-v.sw)*Math.min(1,dt*20);u.sw=Math.max(0,(u.sw||0)-dt*2.4);const jolt=v.sw,lx=(u.sx||0)*jolt,lz=(u.sz||0)*jolt,cy=cos(yaw),sy=sin(yaw),jf=lx*sy+lz*cy,js=lx*cy-lz*sy;
    // he bends low over the neck at speed, and is thrown back by a blow
    const fwd=.10+.26*f-(u.th>0?-.16:0)+jf*.9-seat.pit*.55,sd=-js*.8-seat.roll*.5+v.tw*.06;const Q0=[0,0,0,1],q1=qm(qy(v.tw*.34),qm(qx(fwd*.5),qz(sd*.5))),q2=qm(qy(v.tw*.34),qm(qx(fwd*.5),qz(sd*.5)));this.set(q,0,Q0);this.set(q,1,q1);this.set(q,2,q2);const Qc=qm(q1,q2);
    const hx=cl(-Math.asin(cl(ld[1],-.9,.9)),-.6,.6)-fwd*.85;this.set(q,3,qm(qc(Qc),qm(qy(v.tw*.92),qx(hx+fwd*.3))));
    // joints after the trunk has bent
    const J=A.J,pt=(o,b0,b1)=>[J[b1][0]-J[b0][0],J[b1][1]-J[b0][1],J[b1][2]-J[b0][2]],c1=J[1],c2=rot(q1,pt(0,1,2)).map((x,i)=>x+c1[i]),sR=rot(Qc,pt(0,2,7)).map((x,i)=>x+c2[i]),sL=rot(Qc,pt(0,2,4)).map((x,i)=>x+c2[i]);
    // the grip: under the arm, a little ahead of the ribs; pushed out with a thrust. In his own space: x to his left, z forward
    const lo=[ld[0]*cy-ld[2]*sy,ld[1],ld[0]*sy+ld[2]*cy],th=u.th>0?sin(cl((.30-u.th)/.30,0,1)*PI):0;v.th=(v.th||0)+(th-(v.th||0))*Math.min(1,dt*40);const hold=u.st==='ride'&&!u.up?1:0;const g=[sR[0]-.055+lo[0]*(.16+.30*v.th),sR[1]-.30+lo[1]*.18+.03*v.th,sR[2]+.13+lo[2]*(.10+.32*v.th)];
    // while he covers himself the lance goes up
    const up=v.br;const D=nr([lo[0]*(1-up*.8)-.10*up,lo[1]*(1-up)+up*.95,lo[2]*(1-up*.75)]);g[1]+=.05*up;g[0]-=.06*up;
    {const z=D,X=nr(cr([0,1,0],z));let hx0=nr([g[0]-sR[0]-.2,-.55,g[2]-sR[2]-.35]);/* x of the fist runs back along the forearm */const fore=nr([.10,.55,-.55]);const k0=dt3(fore,z),x0=nr([fore[0]-z[0]*k0,fore[1]-z[1]*k0,fore[2]-z[2]*k0]),y0=cr(z,x0);this.arm(q,Qc,sR,g,[-.75,-.45,-.55],-1,qb(x0,y0,z))}
    v.g=g;v.d=D;
    // the left arm: the shield before the chest, high when he covers
    const b=v.br,h=[.20-.10*b+.0,sL[1]-.30+.30*b,sL[2]+.34+.10*b];const fL=qm(qy(-.10+.06*b-.0),qm(qx(-1.30+.02*b),qz(.55-.45*b)));this.arm(q,Qc,sL,h,[.8,-.55,.1],1,fL);if(u.cheer>0&&!u.br&&u.lance!==1){}
    return 26}
  // where a point of the rider's own space is in the world
  out(s,p){const t=s.tum,c=cos(s.yaw)*s.scale,n=sin(s.yaw)*s.scale;let x=p[0],y=(p[1]-this.a.J[0][1])*s.scale,z=p[2];const X=c*x+n*z,Z=-n*x+c*z;let v=[X,y,Z];if(t)v=rot(t,v);return[s.x+v[0],s.y+this.a.J[0][1]*s.scale+v[1],s.z+v[2]]}
  draw(sim,al,dt,cam,o={}){const A=this.a,B=this.b,L=this.l,lp=(a,b)=>a+(b-a)*al;A.begin(cam);B.begin(cam);L.begin(cam);const gh=W.groundH;
    for(const m of sim.beasts){const x=lp(m.px,m.x),y=lp(m.py,m.y),z=lp(m.pz,m.z),dy=Math.atan2(sin(m.yaw-m.pyaw),cos(m.yaw-m.pyaw)),yaw=m.pyaw+dy*al;m.rx=x;m.ry=y;m.rz=z;m.ryaw=yaw;const dc=hy(x-cam.position.x,z-cam.position.z);const sv=m.v;/* turning on the spot still moves the feet */m.v=sv+(Math.abs(sv)<1?Math.min(1.6,Math.abs(m.wv||0))*.8:0);const v=B.pose(m,x,y,z,yaw,dt,gh);m.v=sv;m.vw=v;B.put(m,m.u?m.u.col:m.home?m.home.col:15,m.gold?GOLD:COAT[m.k][(m.coatI??m.id)%COAT[m.k].length],m.u&&m.u.safe>0&&m.u.safe<1.9?.35*(.5+.5*sin(sim.t*16)):m.fx||0)}
    for(const u of sim.units){const v=this.st(u),s=v.s;s.kind=u.kind??(u.i%4);s.team=u.col|u.em<<4;s.seed=u.seed;s.flash=u.safe>0&&u.safe<1.9&&!u.isP?.3*(.5+.5*sin(sim.t*16)):(u.hitT<.12?.9:0);s.scale=u.sc||1;s.nf=u.isP?o.nf||0:0;s.tum=null;let rate=20;
      if(u.st==='ride'){const m=u.m,o2=m.vw.seat,yaw=m.ryaw;const e=o2.pit*.7,c=cos(yaw),n=sin(yaw),se=sin(e/2),ce=cos(e/2),sr=sin(o2.roll*.6/2),crr=cos(o2.roll*.6/2);s.tum=qm([c*se,0,-n*se,ce],[n*sr,0,c*sr,crr]);s.x=o2.x;s.z=o2.z;s.y=o2.y+.03-A.J[0][1];s.yaw=yaw;rate=this.seated(u,v,dt,o2,u.ld,yaw)}
      else{const q=v.t,hp=v.hp,x=lp(u.px,u.x),y=lp(u.py,u.y),z=lp(u.pz,u.z);s.x=x;s.y=y;s.z=z;s.yaw=u.yaw;v.ph+=dt;v.br=v.th=v.sw=0;const P=this.p;if(u.st==='fly'||u.st==='slide'||u.st==='grab'){A.sample(P.clip('fly'),v.ph*1.5+u.seed*3,q,null,1,0,16);hp[0]=hp[1]=hp[2]=0;s.y=u.st==='grab'?y-.9:y-.35;if(u.st==='grab'){const a=u.tum*.8+PI/2;s.tum=qm(qy(u.yaw),qm(qz(a),qy(-u.yaw)))}else{const a=(u.tum-u.spin*(1-al)/60)/2,S=sin(a);s.tum=[u.ax*S,0,u.az*S,cos(a)];if(u.st==='slide')s.y=y-.62}rate=18}
        else if(u.st==='down'){const c=P.clip(u.isP||u.seed>.5?'dieBack':'dieFront');A.sample(c,c.dur-.001-Math.max(0,u.down-.55)*.9,q,hp,1,0,16);rate=16}
        else{const sp=hy(u.vx,u.vz),c=P.clip(sp>3?'run':sp>.5?'walk':'stand');v.lp+=dt*(c.speed?cl(sp/c.speed,.5,2.1):1);A.sample(c,v.lp,q,hp,1,0,16);A.sample(P.clip(sp>2?'sRun':'sIdle'),v.lp*.9,q,null,1,1,10);rate=14}}
      const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const a=v.q,b=v.t;for(let i=0;i<64;i+=4){let x=b[i],y=b[i+1],z=b[i+2],w=b[i+3];if(k<1){const e=1-k,d=x*a[i]+y*a[i+1]+z*a[i+2]+w*a[i+3]<0?-k:k;x=a[i]*e+x*d;y=a[i+1]*e+y*d;z=a[i+2]*e+z*d;w=a[i+3]*e+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}a[i]=x;a[i+1]=y;a[i+2]=z;a[i+3]=w}
      u.rx=s.x;u.ry=s.y;u.rz=s.z;if(u.isP&&o.hide){/* seen from his own eyes: only his lance */u.vg=null}
      else if(A.vis(s)||hy(s.x-cam.position.x,s.z-cam.position.z)<30){A.pose(s,v.row);A.put(s,v.row)}
      if(u.st==='ride'&&!(u.isP&&o.hide)){const g=this.out(s,v.g),c=cos(s.yaw),n=sin(s.yaw);let d=[v.d[0]*c+v.d[2]*n,v.d[1],-v.d[0]*n+v.d[2]*c];if(s.tum){}u.vg=g;L.put(u.lance===1?u.lk??(u.i%8):-1,g[0],g[1],g[2],d,0,u.col,hy(u.m.vx,u.m.vz),u.seed,.0035+.004*v.sw)}}
    if(o.mine)o.mine(L);A.end();B.end();L.end()}
}
export const COAT={chicken:[[.47,.44,.39],[.34,.13,.045],[.055,.05,.06],[.58,.36,.12],[.40,.40,.44]],trex:[[.17,.29,.10],[.36,.17,.06],[.13,.20,.30],[.30,.27,.14],[.24,.10,.26]],boar:[[.20,.12,.07],[.07,.055,.05],[.33,.18,.09],[.28,.25,.23]],goat:[[.38,.34,.29],[.10,.075,.06],[.30,.17,.085],[.22,.21,.21]],ostrich:[[.05,.045,.05],[.16,.115,.085],[.11,.12,.16]],snail:[[.30,.24,.13],[.16,.17,.10],[.30,.14,.10]],frog:[[.15,.34,.06],[.06,.22,.30],[.42,.20,.04],[.34,.30,.07]],horse:[[.28,.125,.05],[.07,.045,.035],[.44,.40,.36],[.36,.22,.10]]};
