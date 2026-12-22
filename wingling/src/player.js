// The hero: running, leaping, flapping, gliding, diving; and the camera that chases.
import * as T from 'three';import {Dragon,PAL} from './dragon.js';import {height,normal} from './terrain.js';import {solidsNear} from './flora.js';import {In} from './input.js';import {U} from './mat.js';
export const LV=[0,12,32,65,110,170,245,335,440,560];
export const plats=[];// floating or moving ground: {x,z,r,top(x,z),under(x,z)|null,bounce,vx,vz,vy}
export const drafts=[];// rising air: {x,z,r,y0,y1,s}
const v=new T.Vector3(),n=new T.Vector3(),q=new T.Quaternion(),q2=new T.Quaternion(),e=new T.Euler(0,0,0,'YXZ');const D=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));const ang=(a)=>{a=(a+Math.PI)%(Math.PI*2);if(a<0)a+=Math.PI*2;return a-Math.PI};
export function support(x,z,y,st=.9){let h=height(x,z),p=null;for(const o of plats){if(o.off)continue;const dx=x-o.x,dz=z-o.z;if(dx*dx+dz*dz<o.r*o.r){const t=o.top(x,z);if(t>h&&t<=y+(o.step||st)){h=t;p=o}}}for(const o of solidsNear(x,z))if(o.top){const dx=x-o.x,dz=z-o.z;if(dx*dx+dz*dz<o.r*o.r*.8&&o.h>h&&o.h<=y+.7){h=o.h;p=o}}return [h,p]}
export class Player{
 constructor(M,scene,ev){this.ev=ev;this.d=new Dragon(M.dragon,PAL[0]);scene.add(this.d.g);this.p=new T.Vector3(0,60,-46);this.v=new T.Vector3();this.yaw=0;this.pit=0;this.rol=0;this.sp=0;this.lv=0;this.sc=1;this.feathers=0;this.st=3;this.air=false;this.at=0;this.gt=1;this.swim=false;this.flap=0;this.dive=0;this.stun=0;this.inv=0;this.boost=0;this.pl=null;this.lock=0;this.sq=0;this.hist=[];this.ht=0;this.idle=0;this.zoom=0;this.updr=0;
  this.cy=0;this.cp=-.18;this.cd=8;this.cam=new T.Vector3(0,64,-56);this.mouth=new T.Vector3();this.look=new T.Vector3().copy(this.p);this.fov=60;this.shake=0;this.cin=null;this.fireT=0}
 get max(){return 3+this.lv*.5+this.feathers*.22}
 setLv(l,quick){this.lv=l;this.tsc=1+l*.2;if(quick)this.sc=this.tsc;}
 tele(x,y,z,yaw){this.p.set(x,y,z);this.v.set(0,0,0);this.sp=0;this.yaw=yaw??this.yaw;this.cy=this.yaw+Math.PI;this.air=true;this.at=.3;this.hist.length=0;this.snap=true;this.pl=null}
 bounce(vy){this.v.y=vy;this.air=true;this.at=.2;this.sq=1;this.st=Math.min(this.max,this.st+1.2)}
 hurt(dx,dz){if(this.inv>0)return false;this.inv=2;this.stun=.7;const l=Math.hypot(dx,dz)||1;this.v.set(dx/l*11,8,dz/l*11);this.air=true;this.at=.2;this.sp=0;this.shake=.5;return true}
 update(dt){const P=this.p,V=this.v,s=this.sc;this.sc=D(this.sc,this.tsc||1,2.5,dt);this.inv-=dt;this.stun-=dt;this.boost=Math.max(0,this.boost-dt);this.gt=this.air?0:this.gt+dt;const L=this.lv;
  const mag=this.stun>0||this.lock?0:Math.hypot(In.mx,In.my);let want=this.yaw;if(mag>.12)want=Math.atan2(In.mx*Math.cos(this.cy)+In.my*Math.sin(this.cy)*1,-In.mx*Math.sin(this.cy)+In.my*Math.cos(this.cy));
  const up=In.up&&this.stun<=0&&!this.lock,dn=In.down&&this.stun<=0&&!this.lock;let tap=In.tapUp&&this.stun<=0&&!this.lock;In.tapUp=false;const turn0=this.yaw;
  // moving ground carries us
  if(this.pl&&!this.air&&this.pl.vx!==undefined){P.x+=this.pl.vx*dt;P.z+=this.pl.vz*dt;if(this.pl.yv){const dx=P.x-this.pl.x,dz=P.z-this.pl.z,a=this.pl.yv*dt;P.x=this.pl.x+dx*Math.cos(a)+dz*Math.sin(a);P.z=this.pl.z-dx*Math.sin(a)+dz*Math.cos(a);this.yaw+=a;this.cy+=a}}
  let flapE=0,dv=0;this.zoom=0;
  if(!this.air){ // ground or water
   const top=(this.swim?5.2:7.4)+L*.55;const tg=mag>.12?top*Math.min(1,mag*1.05):0;this.sp=D(this.sp,tg,tg>this.sp?5:(this.sp>top*1.3?1.6:8),dt);if(mag>.12)this.yaw+=ang(want-this.yaw)*(1-Math.exp(-(this.swim?5:9)*dt));
   normal(P.x,P.z,n);let sl=1;if(!this.pl&&!this.swim&&n.y<.74){const d=Math.sin(this.yaw)*n.x+Math.cos(this.yaw)*n.z;if(d<0)sl=Math.max(.15,1+d*2.2*(1-(n.y-.45)/.29));if(n.y<.5){V.x+=n.x*16*dt;V.z+=n.z*16*dt}}
   V.x=D(V.x,Math.sin(this.yaw)*this.sp*sl,12,dt);V.z=D(V.z,Math.cos(this.yaw)*this.sp*sl,12,dt);V.y=0;this.st=Math.min(this.max,this.st+dt*this.max*.9);
   if(tap){V.y=8.6+L*.35;this.air=true;this.at=0;this.swim=false;this.ev('jump',P);this.sq=-.6;tap=false}
  }else{this.at+=dt;const cr=(15.5+L*1.25)*(this.boost>0?1.75:1);const vmx=34+L*2.2;
   if(this.at<.22&&!up&&!this.fly){V.y-=22*dt;V.x=D(V.x,Math.sin(this.yaw)*this.sp,4,dt);V.z=D(V.z,Math.cos(this.yaw)*this.sp,4,dt)}
   else if(this.stun>0){V.y-=20*dt;this.d.tum=(this.d.tum||0)+dt*9}
   else{this.fly=true;
    const tq=mag>.12?ang(want-this.yaw):0;const tr=4.4-Math.min(1,this.sp/18)*2.0-Math.min(1,this.sp/60)*.7;this.yaw+=Math.max(-tr*dt,Math.min(tr*dt,tq*4*dt));
    let ts=mag>.12?cr*(.55+.45*mag):2.2;if(Math.abs(tq)>2&&mag>.12)ts=5;const hov=mag<=.12&&!dn;
    if(dn){dv=1;this.sp=Math.min(vmx,this.sp+(17+L)*dt);V.y=D(V.y,-(8+this.sp*.72),3.2,dt)}
    else{const ex=this.sp-ts;if(ex>0)this.sp-=(this.boost>0?0:Math.min(ex,(hov?6+ex*.9:2.2+ex*(Math.abs(tq)>2?1.2:.16))*dt));else this.sp=D(this.sp,ts,1.9,dt);
     if(up&&ex>3.5&&!hov&&this.updr<=0){this.zoom=1;V.y=D(V.y,9+ex*.75,4,dt);this.sp-=dt*(8+ex*.35);flapE=.25}
     else if(up&&this.st>0){flapE=1;this.st-=dt*(this.updr>0?.3:1);V.y=D(V.y,7.6+L*.42,3.4,dt)}
     else V.y=D(V.y,this.updr>0?V.y:-(2.1+(up?1.2:0)+(hov?1.6:0)),this.updr>0?0:(V.y>-2?1.5:3.2),dt);
     if(tap&&this.st>.1){V.y=Math.max(V.y,6.2+L*.3);this.st-=.22;this.tapF=.35;this.ev('flap',P)}if(!up)this.st=Math.min(this.max,this.st+dt*.42)}
    if((this.tapF=(this.tapF||0)-dt)>0)flapE=1;if(hov&&this.sp<8)flapE=Math.max(flapE,.55);
    V.x=D(V.x,Math.sin(this.yaw)*this.sp,5.5,dt);V.z=D(V.z,Math.cos(this.yaw)*this.sp,5.5,dt)}
   // rising air
   this.updr-=dt;for(const o of drafts){if(o.off)continue;const dx=P.x-o.x,dz=P.z-o.z,r2=dx*dx+dz*dz;if(r2<o.r*o.r&&P.y>o.y0-3&&P.y<o.y1){const k=1-Math.pow(r2/(o.r*o.r),2);const f=Math.min(1,(o.y1-P.y)/14);if(!dn)V.y=D(V.y,o.s*k*(.25+.75*f),2.6,dt);this.updr=.12;this.st=Math.min(this.max,this.st+dt*2.4)}}
   if(P.y>340)V.y=Math.min(V.y,(360-P.y)*.3)}
  if(this.push){V.addScaledVector(this.push,dt);this.push=null}
  // edge of the world: a friendly wind turns us back
  const w=1180,ox=Math.max(0,Math.abs(P.x)-w)*Math.sign(P.x),oz=Math.max(0,Math.abs(P.z)-w)*Math.sign(P.z);if(ox||oz){V.x-=ox*2.2*dt*8;V.z-=oz*2.2*dt*8;this.edge=1}else this.edge=0;
  P.addScaledVector(V,dt);
  // solid things
  const rad=.42*s;for(const o of solidsNear(P.x,P.z)){const dx=P.x-o.x,dz=P.z-o.z,rr=o.r+rad,d2=dx*dx+dz*dz;if(d2<rr*rr&&P.y<o.h-.5&&P.y+1.2*s>o.y){const d=Math.sqrt(d2)||.01,k=(rr-d)/d;P.x+=dx*k;P.z+=dz*k;if(this.air){this.sp*=Math.max(.4,1-dt*5);if(this.sp>16&&!this.kn){this.kn=.5;this.ev('bump',P)}}}}this.kn=Math.max(0,(this.kn||0)-dt);
  for(const o of plats){if(!o.under||o.off)continue;const dx=P.x-o.x,dz=P.z-o.z,d=Math.hypot(dx,dz);if(d<o.r){const t=o.top(P.x,P.z),b=o.under(P.x,P.z);if(P.y+1.1*s>b&&P.y<t-(o.step||1.4)){const dd=o.r-d,du=P.y+1.1*s-b;if(du<dd&&du<6){P.y=b-1.1*s;V.y=Math.min(V.y,-2)}else{P.x=o.x+dx/d*(o.r+.1);P.z=o.z+dz/d*(o.r+.1);this.sp*=.8}}}}
  let [h,pl]=support(P.x,P.z,P.y);const wl=-.42*s;this.gy=h;
  if(!this.air){if(h<wl-.05&&!pl){if(!this.swim)this.ev('splash',P,.6);this.swim=true;P.y=D(P.y,wl+Math.sin(U.uTime.value*2)*.05,9,dt);this.pl=null}else{this.swim=false;if(P.y-h>.55+(this.pl?.vx!==undefined?.6:0)&&P.y-h>this.sp*dt*1.3+.3){this.air=true;this.at=.05;this.fly=false;V.y=0;this.pl=null}else{P.y=h>P.y?D(P.y,h,22,dt):h;this.pl=pl}}if(pl?.bounce&&!this.lock){this.bounce(pl.bounce);this.ev('boing',P)}}
  else if(V.y<=0.01&&P.y<=Math.max(h,wl)+.02){const vy=-V.y;if(h<wl&&!pl){this.air=false;this.swim=true;P.y=wl;this.ev('splash',P,Math.min(2.4,.5+vy*.06));this.sp*=.55}
    else if(pl?.bounce){P.y=h;this.bounce(pl.bounce+(up?3:0));this.ev('boing',P)}else{P.y=h;this.air=false;this.fly=false;this.pl=pl;this.sq=Math.min(1,.35+vy*.03);this.ev('land',P,vy);if(vy>26)this.shake=.25}if(!this.air){this.fly=false;V.y=0;this.d.tum=0}}
  else if(P.y<h-.0){P.y=h;V.y=Math.max(V.y,this.sp*.18);this.sp*=Math.max(.3,1-dt*1.5)}
  if(this.air&&P.y<1.1*s+.2&&P.y>-.2&&h<-.6&&this.sp>10)this.ev('skim',P);
  // pose
  const G=this.d.g;const gs=this.air?this.sp:Math.hypot(V.x,V.z);this.flap=D(this.flap,flapE,9,dt);this.dive=D(this.dive,dv,6,dt);const yr=ang(this.yaw-turn0)/Math.max(dt,.001);this.yr=D(this.yr||0,yr,8,dt);
  let tp=0,trl=0;if(this.air){tp=-Math.atan2(V.y,Math.max(9,this.sp))*Math.min(1,.25+this.sp/12)-Math.max(0,1-this.sp/9)*.28*(this.zoom?1:.8);if(!this.fly)tp*=.4;trl=-this.yr*.42*Math.min(1,this.sp/12)}else if(!this.swim){if(this.pl)n.set(0,1,0);else normal(P.x,P.z,n);tp=Math.atan2(-(n.x*Math.sin(this.yaw)+n.z*Math.cos(this.yaw)),n.y)*-.8;trl=-this.yr*.05*(gs/8)}
  this.pit=D(this.pit,tp,7,dt);this.rol=D(this.rol,Math.max(-1.05,Math.min(1.05,trl)),6,dt);e.set(this.pit+(this.stun>0?this.d.tum||0:0),this.yaw,this.rol);G.quaternion.setFromEuler(e);
  this.sq=D(this.sq,0,8,dt);const a=1-this.sq*.22,b=1+this.sq*.12;G.scale.set(s*b,s*a,s*b);G.position.copy(P);if(this.air)G.position.y+=0;
  this.idle=(gs<.4&&!this.air&&!up)?this.idle+dt:0;
  this.d.pose(dt,{air:this.air&&this.fly||this.air&&this.at>.12,flap:this.flap,dive:this.dive,run:this.air?0:gs/s*(this.swim?.4:.62),turn:Math.max(-1,Math.min(1,this.yr*.5)),fire:this.firing,call:this.callT>0,swim:this.swim?1:0,ff:1.15-L*.05,sleep:this.sleep||0,open:this.air?1:(this.openW||0),lookX:this.lk?.[0]||0,lookY:this.lk?.[1]||0});this.callT=(this.callT||0)-dt;
  this.d.g.visible=!(this.inv>0&&this.inv<1.6&&Math.sin(this.inv*30)>.3);
  // trail for the family
  this.ht-=dt;if(this.ht<=0){this.ht=.08;this.hist.unshift({x:P.x,y:P.y,z:P.z,a:this.air,yaw:this.yaw,sp:gs});if(this.hist.length>90)this.hist.pop()}
 }
 camera(dt,cam){const P=this.p,s=this.sc,now=performance.now();if(this.cin){this.cin(dt,cam,this);this.wasC=1;return}
  if(this.wasC){this.wasC=0;this.cam.copy(cam.position)}
  this.cy-=In.lx;this.cp-=In.ly*In.inv;In.lx=In.ly=0;const man=now-In.look<(In.touch?900:1300);this.cp=Math.max(-1.25,Math.min(.75,this.cp));
  const gs=this.air?this.sp:Math.hypot(this.v.x,this.v.z);
  if(!man&&gs>1){const d=ang(this.yaw+Math.PI-this.cy);const k=(this.air?1.75:.95)*Math.min(1,gs/9)*(Math.abs(d)>2.6?.25:1);this.cy+=d*(1-Math.exp(-k*dt));const tp=this.air?-.16+Math.max(-.55,Math.min(.30,this.v.y*.017)):-.20;this.cp=D(this.cp,tp,this.air?1.3:.8,dt)}
  const want=(5.4+s*2.5)*(this.dist||1)+Math.min(5,gs*.085);this.cd=D(this.cd,want,3,dt);const f=v.set(Math.sin(this.cy)*Math.cos(this.cp),-Math.sin(this.cp),Math.cos(this.cy)*Math.cos(this.cp));
  const tx=P.x,ty=P.y+1.15*s+.5,tz=P.z;let d=this.cd;for(let i=1;i<=8;i++){const t=this.cd*i/8;const hy=height(tx+f.x*t,tz+f.z*t)+.6;if(ty+f.y*t<hy){d=Math.max(2.2,this.cd*(i-1)/8);break}}this.cc=this.snap?d:(d<(this.cc||d)?D(this.cc,d,14,dt):D(this.cc||d,d,2.5,dt));
  const lk=this.look;if(this.snap){lk.set(tx,ty,tz);this.snap=false}lk.x=D(lk.x,tx,16,dt);lk.z=D(lk.z,tz,16,dt);lk.y=D(lk.y,ty,10,dt);
  const c=cam.position;c.set(lk.x+f.x*this.cc,lk.y+f.y*this.cc,lk.z+f.z*this.cc);const hh=Math.max(height(c.x,c.z)+.55,.45);if(c.y<hh)c.y=hh;this.shake=Math.max(0,this.shake-dt*1.4);if(this.shake>0){const k=this.shake*this.shake*1.6;c.x+=(Math.random()-.5)*k;c.y+=(Math.random()-.5)*k;c.z+=(Math.random()-.5)*k}
  v.set(lk.x+Math.sin(this.yaw)*Math.min(4,gs*.1),lk.y+(cam.aspect<1?.6:.35)*s,lk.z+Math.cos(this.yaw)*Math.min(4,gs*.1));cam.lookAt(v);const roll=this.air?this.yr*.035:0;this.cr=D(this.cr||0,roll,3,dt);cam.rotateZ(this.cr);
  const tf=(cam.aspect<1?72:58)+Math.max(0,Math.min(20,(gs-16)*.75))+(this.boost>0?6:0);this.fov=D(this.fov,tf,3,dt);if(Math.abs(cam.fov-this.fov)>.02){cam.fov=this.fov;cam.updateProjectionMatrix()}}
}
