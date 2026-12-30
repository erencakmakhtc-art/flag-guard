// The clumsy knight: running, jumping, the egg's flutter, belly dives, ledges, ropes, lines, tumbling and landing. No drawing in here, so the same body can be run ahead of time by the test climber.
import {n3} from './phys.js';
export const K={run:6.7,acc:64,dec:50,over:13,airAcc:28,airDec:6,jump:10.4,gUp:28,gCut:72,gApex:18,gDown:37,vmax:31,vtum:39,coy:.13,buf:.16,R:.34,fl:.64,reach:2.42,hang:2.02,dive:10.8,diveUp:3.4,walk:.62};
const SPH=[[.34,.34],[.80,.34],[1.26,.34],[1.62,.30]],hyp=Math.hypot,cl=(x,a,b)=>x<a?a:x>b?b:x;
export const adiff=(a,b)=>{let d=(a-b)%6.283185;if(d>3.14159265)d-=6.283185;if(d<-3.14159265)d+=6.283185;return d};
const T3=[0,0,0],q={x:0,y:0,z:0};
const NUM=['x','y','z','vx','vy','vz','yaw','t','st','gr','cy','jb','fl','flT','fluv','dv','stT','peak','y0','gcd','lx','ly','lz','lnx','lnz','cx0','cy0','cz0','cT','rl','hx','hy','hz','zu','off','rel','jh','airT','inv','slow','landK','fallM','lastL','noctl','jT','boost'];
export class Player{
  constructor(W){this.W=W;this.on=null;this.wings=false;for(const k of NUM)this[k]=0;this.st='run';this.gb=null;this.gm='grass';this.lb=null;this.rope=null;this.zip=null;this.wy=0;this.wm=0;this.px=this.py=this.pz=this.pyaw=0}
  save(){const s={};for(const k of NUM)s[k]=this[k];s.gb=this.gb;s.gm=this.gm;s.lb=this.lb;s.rope=this.rope;s.zip=this.zip;s.wings=this.wings;s.wx=this.wx;s.wz=this.wz;s.wm=this.wm;return s}
  load(s){Object.assign(this,s)}
  place(x,y,z,yaw=this.yaw){this.x=this.px=x;this.y=this.py=y;this.z=this.pz=z;this.yaw=this.pyaw=yaw;this.vx=this.vy=this.vz=0;this.st='run';this.gr=true;this.gb=null;this.peak=this.y0=y;this.off=0;this.fl=K.fl;this.dv=1;this.rope=this.zip=this.lb=null;this.slow=0}
  ev(t,o){this.on&&this.on({t,x:this.x,y:this.y,z:this.z,...o})}
  set(st){this.st=st;this.stT=0}
  // ---- one step of the body
  step(dt,I){const W=this.W;this.px=this.x;this.py=this.y;this.pz=this.z;this.pyaw=this.yaw;this.poff=this.off;this.t+=dt;this.stT+=dt;this.gcd-=dt;this.jT+=dt;this.lastL+=dt;
    const press=I.jump;if(press){this.jb=K.buf;I.jump=false}else this.jb-=dt;if(!I.jh)this.rel=1;this.jh=I.jh?1:0;
    this.off*=Math.exp(-dt*15);
    // wish: which way the stick points in the world
    let m=hyp(I.mx,I.mz);if(this.noctl>0){this.noctl-=dt;m=0}if(m>.08){const c=Math.cos(I.yaw),s=Math.sin(I.yaw),k=Math.min(1,m)/m;this.wx=(s*I.mz-c*I.mx)*k;this.wz=(c*I.mz+s*I.mx)*k;this.wm=Math.min(1,m)}else{this.wx=this.wz=this.wm=0}
    W.near(this.x,this.y+.9,this.z,3.6);
    if(this.gb&&this.gr){const b=this.gb;q.x=this.x;q.y=this.y;q.z=this.z;b.carry(q);const dy=adiff(b.yaw,b.pyaw??b.yaw);this.x=q.x;this.y=q.y;this.z=q.z;this.yaw+=dy}
    const f=this['s_'+this.st];f.call(this,dt,I,press);
    if(this.y>this.peak)this.peak=this.y}
  s_run(dt,I,press){const air=!this.gr;if(this.slow>0)this.slow-=dt;
    // steer
    const W=this.W,sp=K.run*(this.slow>0?.45:1)*(air?1:1-.28*cl(this.rise||0,0,1));let tx=this.wx*sp,tz=this.wz*sp;let vx=this.vx,vz=this.vz;const slip=air?0:this.gslip||0;
    const dx=tx-vx,dz=tz-vz,d=hyp(dx,dz),v0=hyp(vx,vz);if(d>1e-4){let a;if(air)a=this.wm?K.airAcc:K.airDec;else a=(this.wm?K.acc:K.dec)*(1-slip);
      // faster than a run (after a dive, a launch): keep the pace as long as the stick agrees
      if(v0>sp+.2&&this.wm&&(vx*tx+vz*tz)>0){const u=Math.max(sp,v0-(air?3:K.over)*dt),tl=hyp(tx,tz)||1,ax=tx/tl*u-vx,az=tz/tl*u-vz,al=hyp(ax,az)||1,s=Math.min(1,(air?22:46)*dt/al);vx+=ax*s;vz+=az*s}else{const s=Math.min(1,a*dt/d);vx+=dx*s;vz+=dz*s}}
    this.vx=vx;this.vz=vz;if(this.wm)this.turn(Math.atan2(this.wx,this.wz),dt*(air?9:15));
    if(air){this.airT+=dt;this.cy-=dt}else this.airT=0;
    // jump
    if(this.jb>0&&(this.gr||this.cy>0)){this.doJump();return this.move(dt)}
    if(air){this.fall(dt,I,press);if(I.dive){I.dive=false;if(this.dv>0)return this.doDive(dt)}
      if(this.grab(dt))return;if(this.vy<-17&&this.peak-this.y>6.5&&!this.fluv){this.set('tum');this.ev('tumble')}}
    else if(I.dive){I.dive=false;this.doDive(dt);return}
    this.move(dt)}
  doJump(k=1){const b=this.gb;let bx=0,by=0,bz=0;if(b){b.vel(this,this.dt||1/120,T3);bx=T3[0];by=T3[1];bz=T3[2]}this.vy=K.jump*k+cl(by,-1,5);if(b){this.vx+=bx;this.vz+=bz}this.gr=false;this.gb=null;this.cy=0;this.jb=0;this.rel=0;this.jT=0;this.flT=0;this.fl=K.fl;this.airT=0;this.peak=this.y;this.y0=this.y;this.dv=1;this.ev('jump')}
  // gravity, the held jump, the flutter
  fall(dt,I,press){let g;const h=this.jh&&!this.rel;if(this.vy>0)g=this.boost>0?K.gUp:Math.abs(this.vy)<2.2&&this.jh?K.gApex:h?K.gUp:K.gCut;else g=this.vy>-2&&this.jh?K.gApex:K.gDown;if(this.boost>0){this.boost-=dt;if(this.vy<=0)this.boost=0}
    if(this.wings&&this.fl>0&&this.jh&&this.jT>.12&&(this.fluv||this.vy<(this.rel?3.2:-.6))&&!(this.boost>0&&this.vy>3.2)){if(!this.fluv){this.fluv=1;this.ev('flutter')}this.fl-=dt;this.flT+=dt;const tv=2.1-3.0*(this.flT/K.fl),a=(tv-this.vy)*13;this.vy+=cl(a,-g,this.st==='tum'?46:82)*dt;if(this.fl<=0){this.fluv=0;this.ev('flutterend')}}
    else{this.fluv=0;this.vy-=g*dt}
    const m=this.st==='tum'?K.vtum:K.vmax;if(this.vy<-m)this.vy=-m}
  doDive(dt){const y=this.wm?Math.atan2(this.wx,this.wz):this.yaw;this.yaw=y;const v=Math.max(K.dive,Math.min(14,hyp(this.vx,this.vz)+3.4));this.vx=Math.sin(y)*v;this.vz=Math.cos(y)*v;this.vy=this.gr?K.diveUp+1.4:Math.max(this.vy*.5,K.diveUp);if(this.gr){this.peak=this.y0=this.y}this.gr=false;this.gb=null;this.dv=0;this.fluv=0;this.cy=0;this.set('dive');this.ev('dive');this.move(dt)}
  s_dive(dt,I,press){I.dive=false;this.airT+=dt;const v=hyp(this.vx,this.vz);if(this.wm){const y=Math.atan2(this.wx,this.wz);this.turn(y,dt*2.6);this.vx=Math.sin(this.yaw)*v;this.vz=Math.cos(this.yaw)*v}this.vy-=(this.vy>0?26:31)*dt;if(this.vy<-K.vmax)this.vy=-K.vmax;
    // the wings pull the knight out of a dive
    if(press&&this.wings&&this.fl>0&&this.stT>.1){this.set('run');this.vx*=.78;this.vz*=.78;this.rel=1;return this.move(dt)}
    if(this.stT>.06&&this.grab(dt))return;if(this.vy<-20&&this.peak-this.y>9){this.set('tum');this.ev('tumble')}this.move(dt)}
  // on the belly over the floor
  s_slide(dt,I){I.dive=false;const v=hyp(this.vx,this.vz),n=Math.max(0,v-(this.gslip>.5?4:17)*dt);if(v>.01){this.vx*=n/v;this.vz*=n/v}if(this.wm&&v>2){this.turn(Math.atan2(this.wx,this.wz),dt*2.2);this.vx=Math.sin(this.yaw)*n;this.vz=Math.cos(this.yaw)*n}
    if(!this.gr){this.set('run');this.cy=K.coy;return this.move(dt)}if(this.jb>0){this.set('run');this.doJump(.93);return this.move(dt)}if(n<3.2||this.stT>.75){this.set('run');this.ev('upslide')}this.move(dt)}
  s_tum(dt,I,press){I.dive=false;this.airT+=dt;if(this.wm){this.vx+=this.wx*11*dt;this.vz+=this.wz*11*dt;const v=hyp(this.vx,this.vz);if(v>8){this.vx*=8/v;this.vz*=8/v}}this.fall(dt,I,press);if(this.fluv&&this.vy>-9){this.set('run');this.ev('saved');return this.move(dt)}if(this.vy>-20&&this.grab(dt))return;this.move(dt)}
  // flat on the floor
  s_down(dt,I){I.dive=false;const v=hyp(this.vx,this.vz),n=Math.max(0,v-14*dt);if(v>.01){this.vx*=n/v;this.vz*=n/v}if(!this.gr)this.vy-=K.gDown*dt;this.move(dt);if(this.stT>this.cT){this.set('run');this.slow=.18;this.ev('up')}}
  turn(a,k){const d=adiff(a,this.yaw);this.yaw+=Math.abs(d)<k?d:Math.sign(d)*k*Math.min(1,.35+Math.abs(d))}
  // ---- ledges
  ledge(dx,dz){const W=this.W,x=this.x,y=this.y,z=this.z;for(const e of[.46,.64,.80]){const X=x+dx*e,Z=z+dz*e,Y=y+K.reach;if(W.sdf(X,Y,Z)<.07)continue;const t=W.trace(X,Y,Z,0,-1,0,K.reach-.42,.05),h=W.hit;if(!h||n3[1]<.72||h.o.noGrab||h.bounce)continue;const L=Y-t-.05,rise=L-y;if(rise<.42||h.land&&rise<.6)continue;
      if(W.sdf(x,y+Math.min(2.2,rise+.3),z)<.05)continue;const sx=x+dx*(e+.24),sz=z+dz*(e+.24);if(W.sdf(sx,L+.42,sz)<.26||W.sdf(sx,L+1.0,sz)<.27||W.sdf(sx,L+1.55,sz)<.2)continue;return{L,rise,X,Z,h,sx,sz}}return null}
  grab(dt){if(this.gcd>0||this.vy>2.6)return false;let dx=this.wx,dz=this.wz;if(!this.wm){if(this.vy>-1.5&&this.st!=='dive')return false;dx=Math.sin(this.yaw);dz=Math.cos(this.yaw)}else{const l=hyp(dx,dz);dx/=l;dz/=l}
    if(this.W.ropes&&this.catchRope()||this.W.lines&&this.catchZip())return true;const g=this.ledge(dx,dz);if(!g)return false;const W=this.W;
    // face the wall under the edge
    W.sdf(this.x+dx*.12,g.L-.35,this.z+dz*.12);let nx=n3[0],nz=n3[2],l=hyp(nx,nz);if(l<.35){nx=-dx;nz=-dz;l=1}nx/=l;nz/=l;if(nx*dx+nz*dz>-.2){nx=-dx;nz=-dz}
    this.lnx=nx;this.lnz=nz;this.lb=g.h.body||null;const b=this.lb;this.cx0=g.sx;this.cy0=g.L+.01;this.cz0=g.sz;this.hit0=g.h;if(b){b.toLocal(g.sx,g.L+.01,g.sz,T3);this.lx=T3[0];this.ly=T3[1];this.lz=T3[2]}
    this.yaw=Math.atan2(-nx,-nz);this.vx=this.vy=this.vz=0;this.gr=false;this.gb=null;this.fl=K.fl;this.flT=0;this.fluv=0;this.dv=1;const drop=this.y0-this.y;this.peak=this.y;this.gm=g.h.mat;
    if(g.rise<1.2){this.startClimb(.17+.07*g.rise);this.ev('vault')}else{const y=g.L-K.hang;this.off+=this.y-y;this.y=y;this.set('hang');this.ev('grab',{mat:g.h.mat,drop})}return true}
  startClimb(T){this.hx=this.x;this.hy=this.y;this.hz=this.z;if(this.lb){this.lb.toLocal(this.x,this.y,this.z,T3);this.hx=T3[0];this.hy=T3[1];this.hz=T3[2]}this.cT=T;this.set('climb')}
  // where the edge is now
  edge(){if(this.lb){this.lb.toWorld(this.lx,this.ly,this.lz,T3);this.cx0=T3[0];this.cy0=T3[1];this.cz0=T3[2]}}
  s_hang(dt,I,press){const b=this.lb;if(b){const dy=adiff(b.yaw,b.pyaw);if(dy){const c=Math.cos(dy),s=Math.sin(dy),nx=this.lnx;this.lnx=nx*c+this.lnz*s;this.lnz=this.lnz*c-nx*s;this.yaw+=dy}q.x=this.x;q.y=this.y;q.z=this.z;b.carry(q);this.x=q.x;this.y=q.y;this.z=q.z;this.edge()}const to=-(this.wx*this.lnx+this.wz*this.lnz);
    if(this.jb>0&&to<-.45){this.jb=0;this.yaw+=Math.PI;this.leap(this.lnx*6.4,9.2,this.lnz*6.4);this.gcd=.22;return}
    if((this.jb>0||(to>.4&&this.stT>.09))){this.jb=0;this.rel=1;this.startClimb(.34);this.ev('climb');return}
    if(I.dive||(to<-.75&&this.stT>.45)){I.dive=false;this.set('run');this.gcd=.4;this.vx=this.lnx*1.2;this.vz=this.lnz*1.2;this.cy=0;this.peak=this.y;this.y0=this.y;this.ev('drop')}I.dive=false}
  s_climb(dt,I){I.dive=false;const u=Math.min(1,this.stT/this.cT);this.edge();let hx=this.hx,hy=this.hy,hz=this.hz;if(this.lb){this.lb.toWorld(hx,hy,hz,T3);hx=T3[0];hy=T3[1];hz=T3[2]}const a=cl(u/.72,0,1),b=cl((u-.45)/.55,0,1),e=1-(1-a)*(1-a),f=b*b*(3-2*b);this.y=hy+(this.cy0+.03*Math.sin(u*3.1)-hy)*e;this.x=hx+(this.cx0-hx)*f;this.z=hz+(this.cz0-hz)*f;
    if(u>=1){this.set('run');this.gr=true;this.gb=this.lb;this.lb=null;this.y0=this.peak=this.y;const w=this.wm*5.2;this.vx=this.wx*w;this.vz=this.wz*w;this.vy=0;this.ev('ontop');this.cy=K.coy}}
  leap(vx,vy,vz){this.set('run');this.gr=false;this.gb=null;this.vx=vx;this.vy=vy;this.vz=vz;this.boost=.5;this.rel=0;this.jT=0;this.fl=K.fl;this.flT=0;this.dv=1;this.cy=0;this.airT=0;this.peak=this.y0=this.y;this.ev('jump')}
  // ---- ropes: {x,y,z,L,ph,b} hang from a point (maybe on a body)
  ropeTop(r,o){if(r.b)r.b.toWorld(r.x,r.y,r.z,o);else{o[0]=r.x;o[1]=r.y;o[2]=r.z}return o}
  catchRope(){for(const r of this.W.ropes){const a=this.ropeTop(r,T3),ax=a[0],ay=a[1],az=a[2];if(Math.abs(ax-this.x)>r.L+2||Math.abs(az-this.z)>r.L+2||this.y>ay||this.y<ay-r.L-3)continue;const e=r.end(this.W.t),X=this.x,Y=this.y+1.75,Z=this.z;let u=((X-ax)*(e[0]-ax)+(Y-ay)*(e[1]-ay)+(Z-az)*(e[2]-az))/(r.L*r.L);u=cl(u,.42,1);const d=hyp(ax+(e[0]-ax)*u-X,ay+(e[1]-ay)*u-Y,az+(e[2]-az)*u-Z);if(d<.78){this.rope=r;this.rl=Math.max(u*r.L,1.2);this.hx=ax+(e[0]-ax)*u;this.hy=ay+(e[1]-ay)*u;this.hz=az+(e[2]-az)*u;this.off+=this.y-(this.hy-1.92);this.y=this.hy-1.92;this.vy*=.6;this.fl=K.fl;this.flT=0;this.dv=1;this.gr=false;this.gb=null;this.set('rope');this.ev('rope');return true}}return false}
  s_rope(dt,I){I.dive&&(I.dive=false,this.jb=0,this.rope=null,this.set('run'),this.gcd=.5,this.peak=this.y);if(!this.rope)return this.move(dt);const r=this.rope,a=this.ropeTop(r,T3),ax=a[0],ay=a[1],az=a[2];const L=this.rl;if(this.rl<r.L-.15)this.rl=Math.min(r.L-.15,this.rl+dt*1.4);
    this.vy-=23*dt;this.vx+=this.wx*10.5*dt;this.vz+=this.wz*10.5*dt;const k=Math.exp(-dt*.22);this.vx*=k;this.vy*=k;this.vz*=k;let X=this.hx+this.vx*dt,Y=this.hy+this.vy*dt,Z=this.hz+this.vz*dt;let dx=X-ax,dy=Y-ay,dz=Z-az,l=hyp(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;const vr=this.vx*dx+this.vy*dy+this.vz*dz;this.vx-=vr*dx;this.vy-=vr*dy;this.vz-=vr*dz;this.hx=ax+dx*L;this.hy=ay+dy*L;this.hz=az+dz*L;
    this.x=this.hx;this.z=this.hz;this.y=this.hy-1.92;const bx=this.x,by=this.y,bz=this.z;this.resolve(dt,true);if(hyp(this.x-bx,this.y-by,this.z-bz)>.001){this.hx+=this.x-bx;this.hy+=this.y-by;this.hz+=this.z-bz}this.gr=false;
    if(this.wm)this.turn(Math.atan2(this.wx,this.wz),dt*6);this.peak=this.y;this.y0=this.y;r.hx=this.hx;r.hy=this.hy;r.hz=this.hz;
    if(this.jb>0&&this.stT>.12){this.jb=0;this.rope=null;const s=hyp(this.vx,this.vz),u=1.12+1.2/Math.max(3,s);this.gcd=.35;this.leap(this.vx*u,Math.max(7.6,this.vy*.55+7.4),this.vz*u)}}
  // ---- lines to slide down: {a,b} two ends, a is the high one
  s_zip(dt,I){I.dive=false;const l=this.zip,dx=l.b[0]-l.a[0],dy=l.b[1]-l.a[1],dz=l.b[2]-l.a[2],L=hyp(dx,dy,dz);this.zv=Math.min(l.v||17,(this.zv||4)+dt*(9+(-dy/L)*16));this.zu+=this.zv*dt/L;const u=Math.min(1,this.zu),sg=(l.sag||0)*4*u*(1-u);this.x=l.a[0]+dx*u;this.y=l.a[1]+dy*u-sg-1.95;this.z=l.a[2]+dz*u;this.yaw=Math.atan2(dx,dz);this.vx=dx/L*this.zv;this.vz=dz/L*this.zv;this.vy=dy/L*this.zv;this.peak=this.y0=this.y;
    if(u>=1||this.jb>0&&this.stT>.2){const e=u>=1;this.jb=0;this.zip=null;this.gcd=.3;if(e&&l.drop){this.leap(this.vx*.12,1.5,this.vz*.12)}else this.leap(this.vx*(e?.72:.9),e?6.5:9,this.vz*(e?.72:.9));this.ev('zipend')}}
  // hands near the upper part of a line take hold of it
  catchZip(){for(const l of this.W.lines){const a=l.a,b=l.b,dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L2=dx*dx+dy*dy+dz*dz,X=this.x-a[0],Y=this.y+1.95-a[1],Z=this.z-a[2];const u=cl((X*dx+Y*dy+Z*dz)/L2,.02,.6),sg=(l.sag||0)*4*u*(1-u),d=hyp(X-dx*u,(Y-dy*u+sg)*.8,Z-dz*u);if(d<.95){this.off+=this.y-(a[1]+dy*u-sg-1.95);this.dv=1;this.startZip(l,u);return true}}return false}
  startZip(l,u=0){this.zip=l;this.zu=u;this.zv=5;this.gr=false;this.gb=null;this.set('zip');this.ev('zip')}
  // thrown to a place: a clean arc, the knight can only enjoy it
  s_fly(dt,I){I.dive=false;this.vy-=this.cT*dt;this.airT+=dt;this.fl=K.fl;this.dv=1;this.boost=0;if(this.stT>this.rl){this.set('run');this.vx*=.6;this.vz*=.6}else if(this.stT>this.rl*.6)this.move(dt);else{this.x+=this.vx*dt;this.y+=this.vy*dt;this.z+=this.vz*dt}this.y0=this.y;if(this.vy>0)this.peak=this.y;else this.peak=Math.min(this.peak,this.y+3)}
  throwTo(x,y,z,T,g=22){this.vx=(x-this.x)/T;this.vz=(z-this.z)/T;this.vy=(y-this.y)/T+.5*g*T;this.cT=g;this.rl=T+.1;this.gr=false;this.gb=null;this.yaw=Math.atan2(this.vx,this.vz);this.set('fly');this.ev('thrown')}
  s_lock(){}// moved from outside (the goose, the dragon, a cut scene)
  // ---- moving and bumping
  move(dt){const v=hyp(this.vx,this.vy,this.vz),n=Math.max(1,Math.ceil(v*dt/.10)),was=this.gr;this.contact=null;for(let i=0;i<n;i++){this.x+=this.vx*dt/n;this.y+=this.vy*dt/n;this.z+=this.vz*dt/n;if(this.resolve(dt,false,was))break}this.floor(dt,was)}
  resolve(dt,hang,was){const W=this.W;for(let it=0;it<4;it++){let bd=-.0015,bx=0,by=0,bz=0,bh=null,bi=0;for(let i=0;i<4;i++){const d=W.sdf(this.x,this.y+SPH[i][0],this.z)-SPH[i][1];if(d<bd){bd=d;bx=n3[0];by=n3[1];bz=n3[2];bh=W.hit;bi=i}}if(!bh)return false;
      // a walkable slope under a foot that stands: straight up, so that a climb costs no pace
      if(!hang&&by>K.walk&&(this.gr||was)&&!bh.bounce&&this.vy<=(this.gvy||0)+.8){this.y-=bd/by;this.contact=bh;if(this.vy<0)this.vy=0;continue}
      this.x-=bx*bd;this.y-=by*bd;this.z-=bz*bd;let sx=0,sy=0,sz=0;if(bh.body){q.x=this.x;q.y=this.y+SPH[bi][0];q.z=this.z;bh.body.vel(q,dt,T3);sx=T3[0];sy=T3[1];sz=T3[2]}
      // on a mover the knight's own speed is counted from its floor
      if(this.gb&&(this.gr||was)){if(bh.body===this.gb)sx=sy=sz=0;else{q.x=this.x;q.y=this.y;q.z=this.z;this.gb.vel(q,dt,T3);sx-=T3[0];sy-=T3[1];sz-=T3[2]}}
      const vn=(this.vx-sx)*bx+(this.vy-sy)*by+(this.vz-sz)*bz;if(vn>=0)continue;if(hang){this.vx-=vn*bx*1.2;this.vy-=vn*by*1.2;this.vz-=vn*bz*1.2;continue}
      if(bh.bounce&&by>.45&&(vn<-1.5||bh.o.always)){this.bouncy(bh,bx,by,bz,vn);return true}
      if(by>K.walk){if(!was||vn<-6)this.imp=Math.max(this.imp||0,-vn);this.vx-=vn*bx;this.vy-=vn*by;this.vz-=vn*bz;this.contact=bh;continue}
      const e=this.st==='tum'?1.38:1;if(this.st==='tum'&&vn<-4)this.ev('bump',{v:-vn,mat:bh.mat});
      if((this.gr||was)&&by>-.3&&by<K.walk&&this.st!=='tum'){const l=hyp(bx,bz)||1,ux=bx/l,uz=bz/l;if(this.wm&&by<.35&&-(this.wx*ux+this.wz*uz)>.25&&this.stepUp(ux,uz))return true;const w=(this.vx-sx)*ux+(this.vz-sz)*uz;if(w<0){this.vx-=w*ux;this.vz-=w*uz}}
      else{this.vx-=e*vn*bx;this.vy-=e*vn*by;this.vz-=e*vn*bz;if(by<-.3&&this.vy>0)this.vy=0;if(this.st==='dive'&&vn<-6.5&&Math.abs(by)<.4){this.vx=bx*3;this.vz=bz*3;this.vy=Math.min(this.vy,2);this.set('run');this.noctl=.18;this.ev('bonk',{v:-vn,mat:bh.mat})}}}return false}
  // a kerb, a stair, a plank on a plank
  stepUp(ux,uz){const W=this.W,x=this.x-ux*.16,z=this.z-uz*.16,H=.55;for(const[h,r]of SPH)if(W.sdf(x,this.y+H+h,z)<r-.02)return false;const t=W.trace(x,this.y+H+K.R,z,0,-1,0,H+.05,K.R-.01),h=W.hit;if(!h||n3[1]<K.walk||h.bounce)return false;const y=this.y+H-t;if(y<this.y+.015)return false;this.off+=this.y-y;this.x=x;this.z=z;this.y=y;this.contact=h;return true}
  bouncy(c,bx,by,bz,vn){const k=c.bounce*(this.jh||this.jb>0?1.13:1),b=c.body;this.vy=k*Math.max(.8,by);if(c.o.dir){this.vx=c.o.dir[0];this.vz=c.o.dir[1]}else{this.vx=this.vx*.9+bx*k*.35;this.vz=this.vz*.9+bz*k*.35}this.jb=0;this.gr=false;this.gb=null;this.fl=K.fl;this.flT=0;this.fluv=0;this.dv=1;this.cy=0;this.rel=0;this.boost=9;this.jT=0;this.set('run');this.airT=0;const drop=this.y0-this.y;this.peak=this.y0=this.y;c.hitT=this.W.t;c.hitV=-vn;this.ev('bounce',{v:-vn,mat:c.mat,c,drop})}
  // find the floor under the feet: stay on it down slopes and steps, land on it, or start to fall
  floor(dt,was){const W=this.W,up=this.vy>(this.gvy||0)+.8&&!this.contact;let h=null,ny=1,y=this.y;if(!up){const reach=was?.34:.03;W.near(this.x,this.y+.4,this.z,1.6);const t=W.trace(this.x,this.y+K.R+.03,this.z,0,-1,0,reach+.03,K.R-.012);if(W.hit&&n3[1]>K.walk&&!(W.hit.bounce)){h=W.hit;ny=n3[1];this.rise=ny<.98?-(n3[0]*this.vx+n3[2]*this.vz)/Math.max(1,hyp(this.vx,this.vz)):0;y=this.y+.03-t+.0}}
    if(!h&&this.contact&&!this.contact.bounce){h=this.contact}
    if(h){const v=this.imp||0;if(was){if(Math.abs(y-this.y)>.03)this.off+=this.y-y}this.y=y;const b=h.body||null;this.gvy=0;if(b){q.x=this.x;q.y=this.y;q.z=this.z;b.vel(q,dt,T3);if(!was){this.vx-=T3[0];this.vz-=T3[2]}this.gvy=0;if(this.gb!==b&&b.stepOn)b.stepOn(b,this)}else if(!was&&this.gb){}
      this.vy=0;this.gm=h.mat;this.gslip=h.slip||0;this.gc=h;const first=!was;this.gr=true;this.gb=b;this.cy=K.coy;if(first)this.landed(h,v)}
    else{if(was&&this.gr){// walked off an edge: take the platform's own speed along
        if(this.gb){this.gb.vel(this,dt,T3);this.vx+=T3[0];this.vz+=T3[2];this.vy=Math.min(3,T3[1])}else this.vy=Math.min(this.vy,0);this.y0=this.peak=this.y;this.jT=1;this.rel=1;this.fl=K.fl;this.flT=0;this.dv=1;this.airT=0}this.gr=false;this.gb=null}
    this.imp=0}
  landed(h,v){const drop=this.peak-this.y,fell=this.y0-this.y;this.fl=K.fl;this.flT=0;this.fluv=0;this.dv=1;this.boost=0;const st=this.st,soft=h.soft;this.lastL=0;
    if(st==='down'){return}
    if(st==='dive'&&drop<13){this.set('slide');this.ev('land',{v,drop,fell,mat:h.mat,k:1,dive:1});this.y0=this.peak=this.y;return}
    let k=0;if(drop>9&&!soft){k=3;this.set('down');this.cT=drop>30?1.25:drop>17?1.0:.72;this.vx*=.5;this.vz*=.5}else if(drop>9){k=2;this.set('down');this.cT=.5;this.vx*=.4;this.vz*=.4}else{if(st!=='run')this.set('run');if(drop>4.6){k=1;this.slow=soft?.08:.2}}
    this.ev('land',{v,drop,fell,mat:h.mat,k,soft});this.y0=this.peak=this.y}
}
