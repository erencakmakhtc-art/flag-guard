// Puts the riders in their saddles: legs astride, the sword in the right hand, the shield on the left arm; winds up, strikes, covers, staggers, and waves the white cloth.
import {Q} from './gfx.js';import * as W from './terrain.js';import {rollTo,FLAG} from './sword.js';
const sin=Math.sin,cos=Math.cos,cl=(x,a,b)=>x<a?a:x>b?b:x,hy=Math.hypot,PI=Math.PI;
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],qc=q=>[-q[0],-q[1],-q[2],q[3]],qx=a=>[sin(a/2),0,0,cos(a/2)],qy=a=>[0,sin(a/2),0,cos(a/2)],qz=a=>[0,0,sin(a/2),cos(a/2)];
export const rot=(q,v)=>{const[x,y,z,w]=q,tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return[v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx]};
const nr=v=>{const l=hy(...v)||1;return[v[0]/l,v[1]/l,v[2]/l]},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// the turn that takes the axes X,Y,Z (orthonormal columns) from the identity
const qb=(X,Y,Z)=>{const t=X[0]+Y[1]+Z[2];let q;if(t>0){const s=.5/Math.sqrt(t+1);q=[(Y[2]-Z[1])*s,(Z[0]-X[2])*s,(X[1]-Y[0])*s,.25/s]}else if(X[0]>Y[1]&&X[0]>Z[2]){const s=2*Math.sqrt(1+X[0]-Y[1]-Z[2]);q=[.25*s,(Y[0]+X[1])/s,(Z[0]+X[2])/s,(Y[2]-Z[1])/s]}else if(Y[1]>Z[2]){const s=2*Math.sqrt(1+Y[1]-X[0]-Z[2]);q=[(Y[0]+X[1])/s,.25*s,(Z[1]+Y[2])/s,(Z[0]-X[2])/s]}else{const s=2*Math.sqrt(1+Z[2]-X[0]-Y[1]);q=[(Z[0]+X[2])/s,(Z[1]+Y[2])/s,.25*s,(X[1]-Y[0])/s]}return q};
// The sword arm. h: the hand, seen from the shoulder; b: where the blade points; e: where its edge looks; t: turn of the trunk; f: how far he leans in; s: to the side. x left, y up, z at the rival.
const K=(h,b,e,t,f,s=0)=>[...h,...b,...e,t,f,s];
const REST=K([-.12,-.26,.33],[-.16,.80,.57],[0,-.55,.80],-.10,.06),RIDE=K([-.20,-.30,.20],[-.46,.80,-.38],[.1,.4,.9],-.06,.10),GUARD=K([.06,-.10,.38],[.66,.72,.20],[.1,-.2,1],.08,-.02),BACK=K([-.38,.16,.02],[-.62,.66,-.42],[.6,.1,.8],-.50,-.20),LIMP=K([-.32,-.44,.10],[-.55,-.62,.55],[0,0,1],-.25,.16,.14),HAIL=K([-.14,.46,.12],[-.10,.97,.12],[1,0,0],.0,-.06),SHOW=K([-.20,-.20,.34],[-.30,.94,.16],[0,0,1],-.1,0);
const SWING={ // wound up, at the rival, gone through
  A:[K([-.44,.20,-.10],[-.60,.52,-.60],[.75,.05,.66],-.62,-.06,-.06),K([.0,.02,.55],[.10,.02,.99],[1,-.12,0],.16,.50,.02),K([.36,-.16,.34],[.92,-.20,.32],[.3,-.1,-.95],.52,.36,.06)],
  B:[K([.30,.20,.20],[.80,.52,-.28],[-.8,.05,.6],.52,.02,.06),K([.02,.02,.56],[-.06,.04,.99],[-1,-.10,0],-.02,.50,0),K([-.46,-.08,.24],[-.93,-.14,.34],[-.3,-.1,-.95],-.50,.34,-.06)],
  O:[K([-.16,.50,-.04],[-.14,.56,-.82],[0,.82,.56],-.24,-.18),K([-.04,.14,.56],[.02,.06,1],[0,-1,.05],.06,.56),K([.08,-.34,.44],[.12,-.66,.74],[0,-.74,-.66],.14,.66)],
  H:[K([-.22,.54,-.10],[-.30,.28,-.91],[.1,.95,.28],-.52,-.26),K([-.02,.16,.56],[.04,.04,1],[.15,-1,.04],.16,.66),K([.16,-.36,.42],[.26,-.70,.66],[.1,-.70,-.70],.34,.76)]};
const U1=.275,U2=.255+.055;
export class Crowd{
  constructor(army,beasts,swords,pack){this.a=army;this.b=beasts;this.l=swords;this.p=pack;this.rows=new Map();this.reset()}
  reset(){this.rows.clear();this.free=[...Array(this.a.max).keys()].reverse();this.b.reset()}
  st(u){let v=this.rows.get(u);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),t:new Float32Array(64),hp:[0,0,0],s:{q:null,hp:null,x:0,y:0,z:0,yaw:0,scale:1,tum:null},fresh:true,ph:u.seed*3,br:0,tw:0,sw:0,g:[0,0,0],d:[0,0,1],e:[0,0,1],sp:new Float32Array(12),tg:new Float32Array(12)};v.s.q=v.q;v.s.hp=v.hp;this.rows.set(u,v)}return v}
  set(q,b,a){const i=b*4;q[i]=a[0];q[i+1]=a[1];q[i+2]=a[2];q[i+3]=a[3]}
  // an arm of two links from the shoulder to H, the elbow towards P; all in the rider's own space. side -1: the right one
  arm(q,Qc,S,H,P,side,hand){const d=[H[0]-S[0],H[1]-S[1],H[2]-S[2]],L=cl(hy(...d),.14,(U1+U2)*.995),n=nr(d),c=cl((U1*U1+L*L-U2*U2)/(2*U1*L),-1,1),s=Math.sqrt(1-c*c),k=dt3(P,n),p=nr([P[0]-n[0]*k,P[1]-n[1]*k,P[2]-n[2]*k]),e=[S[0]+(n[0]*c+p[0]*s)*U1,S[1]+(n[1]*c+p[1]*s)*U1,S[2]+(n[2]*c+p[2]*s)*U1],u1=nr([e[0]-S[0],e[1]-S[1],e[2]-S[2]]),u2=nr([S[0]+n[0]*L-e[0],S[1]+n[1]*L-e[1],S[2]+n[2]*L-e[2]]);
    // the arm of the resting figure points along x; its bend shows forward
    const fr=u=>{const X=[u[0]*side,u[1]*side,u[2]*side];let Y=cr(p,X);/* keep the plate on top of the arm */Y=nr(cr(cr(X,[0,1,.25]),X));const Z=cr(X,Y);return qb(X,Y,Z)};const g1=fr(u1),g2=fr(u2),b=side<0?7:4;this.set(q,b,qm(qc(Qc),g1));this.set(q,b+1,qm(qc(g1),g2));const gh=hand?hand:g2;this.set(q,b+2,qm(qc(g2),gh))}
  // how the sword arm stands at this moment, and how fast it gets there
  sword(u,v,dt){const a=u.act,T=u.at,mix=(A,B,t)=>{for(let i=0;i<12;i++)v.tg[i]=A[i]+(B[i]-A[i])*t};let r=12,S=REST;if(u.show){S=SHOW;r=8}else if(a&&a.k==='S'){S=SWING.H[0];r=30}else if(u.st==='beat')S=u.bt<.5?BACK:HAIL,r=u.bt<.5?24:9;else if(a&&a.k!=='R'){const P=SWING[a.k];if(T<a.w){S=P[0];r=u.isP?70:17}else if(T<a.hit){const q=(T-a.w)/(a.hit-a.w);mix(P[0],P[1],q*q);S=null;r=90}else if(T<a.hit+.12){const q=(T-a.hit)/.12;mix(P[1],P[2],q*(2-q));S=null;r=80}else if(T<a.hit+.20){S=P[2];r=30}else r=9}else if(a){S=BACK;r=T<.18?34:10}else if(u.stun>.05){S=LIMP;r=13}else if(u.hr){S=SWING.H[0];r=16}else if(u.br){S=GUARD;r=28}else if(u.cheer>.3){S=HAIL;r=9}else if(u.m&&!(u.m.fg>.3)&&Math.abs(u.m.v)>7.5)S=RIDE,r=7;
    if(S)for(let i=0;i<12;i++)v.tg[i]=S[i];const k=v.fresh?1:1-Math.exp(-dt*r),C=v.sp;for(let i=0;i<12;i++)C[i]+=(v.tg[i]-C[i])*k;return C}
  seated(u,v,dt,seat,ld,yaw){const q=v.t,A=this.a;A.sample(this.p.clip('stand'),v.ph+=dt,q,v.hp,1,0,16);v.hp[0]=v.hp[1]=v.hp[2]=0;const m=u.m,f=cl(hy(m.vx,m.vz)/13,0,1)*(1-.6*(m.fg||0)),C=this.sword(u,v,dt),beat=u.st==='beat';
    const k=Math.min(1.3,m.K.r/.85*1.02);this.set(q,10,qm(qz(.50*k),qx(-1.02)));this.set(q,13,qm(qz(-.50*k),qx(-1.02)));this.set(q,11,qm(qx(1.15),qz(-.24)));this.set(q,14,qm(qx(1.15),qz(.24)));this.set(q,12,qx(-.18));this.set(q,15,qx(-.18));
    const e=Math.min(1,dt*14),tw=beat?0:cl(Math.atan2(sin(Math.atan2(ld[0],ld[2])-yaw),cos(Math.atan2(ld[0],ld[2])-yaw)),-1.5,1.5);v.tw+=(tw-v.tw)*(v.fresh?1:e);v.br+=((u.br?1:0)-v.br)*Math.min(1,dt*20);v.sw+=((u.sw||0)-v.sw)*Math.min(1,dt*24);u.sw=Math.max(0,(u.sw||0)-dt*2.6);const jolt=v.sw,lx=(u.sx||0)*jolt,lz=(u.sz||0)*jolt,cy=cos(yaw),sy=sin(yaw),jf=lx*sy+lz*cy,js=lx*cy-lz*sy;
    // he bends low over the neck at speed, leans into a blow, and is thrown back by one. Whoever has lost hangs over the neck of his beast
    const wob=u.stun>.05&&!u.act?sin(v.ph*9)*.10:0,slump=beat?cl(u.bt*2.5-.3,0,1)*(.34+.10*sin(v.ph*7)):0;/* the lean goes where he strikes, so it is split between forward and sideways */const ln=C[10],ct=cos(v.tw),st=sin(v.tw),fwd=.06+.24*f+ln*ct*.80+jf*.95-seat.pit*.55+slump,sd=-js*.85-seat.roll*.5-ln*st*.70+C[11]+wob;const Q0=[0,0,0,1],tt=v.tw*.62+C[9]*.9,q1=qm(qx(fwd*.5),qm(qz(sd*.5),qy(tt*.5)));this.set(q,0,Q0);this.set(q,1,q1);this.set(q,2,q1);const Qc=qm(q1,q1);
    const hx=cl(-Math.asin(cl(ld[1],-.9,.9)),-.6,.6)-fwd*.75+(beat?.5:0);this.set(q,3,qm(qc(Qc),qm(qy(v.tw*.96),qx(hx+fwd*.25))));
    // joints after the trunk has bent
    const J=A.J,pt=(b0,b1)=>[J[b1][0]-J[b0][0],J[b1][1]-J[b0][1],J[b1][2]-J[b0][2]],c1=J[1],c2=rot(q1,pt(1,2)).map((x,i)=>x+c1[i]),sR=rot(Qc,pt(2,7)).map((x,i)=>x+c2[i]),sL=rot(Qc,pt(2,4)).map((x,i)=>x+c2[i]);
    // out of the rival's direction into his own space: x to his left, z forward
    const ry=(x,y,z)=>[x*ct+z*st,y,-x*st+z*ct];const sh=beat&&u.bt>.5?sin(v.ph*8.5)*.42:0,h=ry(C[0],C[1],C[2]),D=nr(ry(C[3]+sh,C[4],C[5])),E=ry(C[6],C[7],C[8]),g=[sR[0]+h[0],sR[1]+h[1],sR[2]+h[2]];
    {const z=D,fo=nr(ry(.14,.50,-.62)),k0=dt3(fo,z),x0=nr([fo[0]-z[0]*k0,fo[1]-z[1]*k0,fo[2]-z[2]*k0]),y0=cr(z,x0);this.arm(q,Qc,sR,g,ry(-.75,-.50,-.50),-1,qb(x0,y0,z));/* an arm is only so long */const L=hy(h[0],h[1],h[2]),M=(U1+U2)*.995;if(L>M)for(let i=0;i<3;i++)g[i]=sR[i]+h[i]*M/L}
    v.g=g;v.d=D;v.e=E;
    // the left arm: the reins, or the shield before the chest and high when he covers
    const b=v.br,p0=[.20,sL[1]-.30,sL[2]+.34],p1=ry(.10,0,.46),hl=[p0[0]+(sL[0]-.16+p1[0]-p0[0])*b,p0[1]+(sL[1]-.02-p0[1])*b,p0[2]+(sL[2]-.06+p1[2]-p0[2])*b];const fL=qm(qy(-.10+(v.tw*.75+.06)*b),qm(qx(-1.30+.02*b),qz(.55-.45*b)));this.arm(q,Qc,sL,hl,[.8,-.55,.1],1,fL)}
  // where a point of the rider's own space is in the world
  out(s,p){const t=s.tum,c=cos(s.yaw)*s.scale,n=sin(s.yaw)*s.scale;let x=p[0],y=(p[1]-this.a.J[0][1])*s.scale,z=p[2];const X=c*x+n*z,Z=-n*x+c*z;let v=[X,y,Z];if(t)v=rot(t,v);return[s.x+v[0],s.y+this.a.J[0][1]*s.scale+v[1],s.z+v[2]]}
  // the same for a direction
  way(s,p){const c=cos(s.yaw),n=sin(s.yaw),v=[c*p[0]+n*p[2],p[1],-n*p[0]+c*p[2]];return s.tum?rot(s.tum,v):v}
  draw(sim,al,dt,cam,o={}){const A=this.a,B=this.b,L=this.l,lp=(a,b)=>a+(b-a)*al;A.begin(cam);B.begin(cam);L.begin(cam);const gh=W.groundH;
    for(const m of sim.beasts){if(m.off)continue;const x=lp(m.px,m.x),y=lp(m.py,m.y),z=lp(m.pz,m.z),dy=Math.atan2(sin(m.yaw-m.pyaw),cos(m.yaw-m.pyaw)),yaw=m.pyaw+dy*al+(m.spin||0);m.rx=x;m.ry=y;m.rz=z;m.ryaw=yaw;const sv=m.v,g1=m.fg||0;/* turning on the spot and stepping aside move the feet too */let pv=sv;if(g1>.05)pv=sv*(1-g1)+g1*((m.vx*sin(yaw)+m.vz*cos(yaw))+Math.sign(m.vx*sin(yaw)+m.vz*cos(yaw)+.01)*Math.abs(m.vx*cos(yaw)-m.vz*sin(yaw))*.8);m.v=pv+(Math.abs(pv)<1?Math.min(1.6,Math.abs(m.wv||0))*.8:0);const v=B.pose(m,x,y,z,yaw,dt,gh);m.v=sv;m.vw=v;B.put(m,m.u.col,COAT[m.k][(m.coatI??0)%COAT[m.k].length],m.u.safe>0&&m.u.safe<2.3?.35*(.5+.5*sin(sim.t*16)):m.u.hitT<.10?.12:0)}
    for(const u of sim.leads){if(u.m.off){u.vg=null;u.hx=undefined;continue}const v=this.st(u),s=v.s,m=u.m,o2=m.vw.seat,yaw=m.ryaw;s.kind=u.hk;s.team=u.col|u.em<<4;s.seed=u.seed;s.flash=u.safe>0&&u.safe<2.3&&!u.isP?.3*(.5+.5*sin(sim.t*16)):(u.hitT<.10?.45:0);s.scale=1;s.nf=u.isP?o.nf||0:0;const e=o2.pit*.7,c=cos(yaw),n=sin(yaw),se=sin(e/2),ce=cos(e/2),sr=sin(o2.roll*.6/2),crr=cos(o2.roll*.6/2);s.tum=qm([c*se,0,-n*se,ce],[n*sr,0,c*sr,crr]);s.x=o2.x;s.z=o2.z;s.y=o2.y+.03+(m.scale-1)*.55-A.J[0][1];s.yaw=yaw;this.seated(u,v,dt,o2,u.ld,yaw);v.fresh=false;
      /* the arm and the blade must agree, so nothing is smoothed again here */v.q.set(v.t);u.rx=s.x;u.ry=s.y;u.rz=s.z;if(u.isP&&o.hide){/* seen from his own eyes: only his own hands */u.vg=null;u.hx=undefined;continue}
      if(A.vis(s)||hy(s.x-cam.position.x,s.z-cam.position.z)<30){A.pose(s,v.row);A.put(s,v.row);u.hx=s.hx;u.hy=s.hy;u.hz=s.hz}else u.hx=undefined
      const g=this.out(s,v.g),d=this.way(s,v.d),ed=this.way(s,v.e),a=u.act;u.vg=g;u.vd=d;if(u.st==='ride'){/* the blade glints while it hangs in the air: the sign to cover oneself */const gl=u.hr||a?.hv&&!a.done?.9:a&&!a.done&&a.k!=='R'&&!u.isP?.55*cl(u.at/a.w,0,1):u.rip>0?.35:0;L.put(u.lk,g[0],g[1],g[2],d,rollTo(d,ed),u.col,u.seed,gl)}else if(u.bt>.5){const w=hy(m.vx,m.vz)||1;L.put(FLAG,g[0],g[1],g[2],d,rollTo(d,[-m.vx/w,0,-m.vz/w]),u.col,u.seed)}}
    if(o.more)o.more(L);A.end();B.end();L.end()}
}
// the three beasts; the chicken's feathers are the player's to choose
export const COAT={chicken:[[.52,.46,.38],[.34,.13,.045],[.055,.05,.06],[.62,.36,.10],[.40,.40,.44],[.07,.26,.60],[.66,.17,.33],[.03,.34,.15],[.20,.06,.42],[.80,.44,.03]],trex:[[.17,.29,.10]],boar:[[.20,.12,.07]]};
