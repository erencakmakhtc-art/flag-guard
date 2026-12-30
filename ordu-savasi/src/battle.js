// One battle on screen: runs the sim, moves the camera, turns sim events into light, dust and sound.
import {T,U,Q,setSky} from './gfx.js';import {Sim,newInput,DT,adiff,CD} from './sim.js';import * as W from './terrain.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,R=Math.random;const TC=[[.35,.65,1.6],[1.6,.4,.28]];
export class Battle{
  constructor(S,o){Object.assign(this,S);this.o=o;this.sim=new Sim(o);this.I=newInput();this.I.yaw=Math.PI;this.I.pitch=-.27;this.acc=0;this.time=0;this.shR0=this.gfx.shR0=this.gfx.shR0||this.gfx.shR;this.gfx.shR=this.shR0;this.sh=0;this.shx=this.shy=0;this.kick=0;this.roll=0;this.cy=1.7;this.bob=0;this.fov=72;this.arm=[0,0,0,0];this.armV=[0,0,0,0];this.view.reset();this.pit=0;this.dy=this.dp=0;this.ly=this.I.yaw;this.lp=this.I.pitch;this.intro=0;this.thr=[];this.sky=o.sky||'morning';this.sky2=o.sky2||'sunset';setSky(this.sky);this.tod=0;this.fires=W.PLACE.filter(p=>p.k==='brazier');this.fp.reset();this.fp.weapon(o.player?.weapon||'sword',this.sim.p.w.head,o.wlen||.95);this.me=true;this.cd=7;this.zm=0;this.mk=[];this.cam0=null;this.dt=DT;this.simDt=Q.level<2?1/45:DT;this.heart=0;this.fly=null;
    for(let i=0;i<this.world.cataList.length;i++)this.world.setArm(i,0)}
  // only what happens to the rider himself, or right beside him, moves the eye
  shake(a){a*=.45;this.sh=Math.min(1.2,Math.max(this.sh,a))}
  update(rd){rd=Math.min(rd,.1);this.time+=rd;const s=this.sim,p=s.p;U.uT.value+=rd;let ts=1;if(s.slow>0){s.slow-=rd;ts=.32}if(s.hitstop>0){s.hitstop-=rd;ts*=.06}if(this.pause)ts=0;this.dy=this.I.yaw-this.ly;this.dp=this.I.pitch-this.lp;this.ly=this.I.yaw;this.lp=this.I.pitch;const h=this.simDt;this.acc+=rd*ts;let n=0;while(this.acc>=h&&n<4){this.hook?.(s,this.I,h);s.step(h,this.I);this.acc-=h;n++;if(s.ev.length){for(const e of s.ev)this.event(e);s.ev.length=0}}if(n===4)this.acc=0;const al=this.acc/h;
    // day turns to dusk as the battle runs out
    const m=Math.min(s.morale[0],s.morale[1]),k=cl((85-m)/85,0,1);this.tod+=(k-this.tod)*Math.min(1,rd*.25);setSky(this.sky,this.sky2,this.tod);
    if(s.over&&s.over.win&&s.over.t>.5&&!this.o.menu){if(this.orb===undefined){this.orb=this.I.yaw+Math.PI*.8;this.camD=6.4;p.cheer=1;p.cheerH=0}this.orb+=rd*.22;p.cheerH+=rd;this.I.mx=this.I.mz=0}this.camera(rd*(ts>0?Math.max(ts,.5):0),al,rd);const cam=this.gfx.cam;/* from the ledge the eye takes in the whole valley, so the shadows reach over it; in the thick of it they stay close and sharp */const hi=this.lv||0;this.hi=hi;if(!this.o.menu){const far=18+hi*30;const foc=new T.Vector3(cam.position.x+Math.sin(p.yaw)*far,0,cam.position.z+Math.cos(p.yaw)*far);foc.y=W.landH(foc.x,foc.z);this.foc=foc;this.gfx.shR=this.shR0+hi*24}const foc=this.foc=this.foc||new T.Vector3(p.x,p.y,p.z);
    this.view.draw(s,al,rd*ts,cam,foc,this.me);this.drakes?.draw(s.drags,al,rd*ts,cam);this.breath(rd*ts,cam);this.fp.update(rd*Math.max(ts,.12),s,cam,this.I,{show:!this.me,dyaw:this.dy,dpitch:this.dp,land:this.landed});this.landed=0;
    this.fx.arrowsFrom(s.arrows,ts>0);this.fx.dots.visible=false;if(!this.o.menu&&!s.over)this.aimMark(ts>0);const ps=this.world.push;ps[0].set(p.x,p.z,1.3,1);let i=1;for(const u of s.units){if(i>5)break;if(u.isP||u.st==='wait')continue;if(Math.hypot(u.x-cam.position.x,u.z-cam.position.z)<9)ps[i++].set(u.x,u.z,u.gi?2.6:.95,.8)}for(;i<6;i++)ps[i].w=0;
    this.world.update(cam,rd*ts,foc);this.arms(rd);this.ambient(rd*ts,cam);this.fx.update(rd*ts,cam);const f=this.gfx.fx;f.uHurt.value=cl(Math.max((1-p.hp/p.mhp-.45)*1.5*(p.st==='ground'?1:0)*(.92+.08*Math.sin(this.time*4)),.42*(1-p.hurtT*2.6)),0,1);if(p.st==='dead')f.uHurt.value=.8;f.uSatu.value+=((p.st==='dead'?.25:1)-f.uSatu.value)*Math.min(1,rd*5);const spd=cl((p.spd-9)/5,0,1)*.42;f.uSpeed.value+=(spd-f.uSpeed.value)*Math.min(1,rd*5);f.uFlash.value=Math.max(0,f.uFlash.value-rd*2.2);f.uTitan.value=0;
    if(this.au&&ts>0)this.au.frame(s,this,rd);if(this.ui)this.ui.frame(s,this,rd)}
  camera(dt,al,rd){const s=this.sim,p=s.p,c=this.gfx.cam;if(this.camFn){this.camFn(c);c.updateProjectionMatrix();c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();return}this.sh=Math.max(0,this.sh-rd*2.4);const q=this.sh*this.sh,t=this.time*31;let ox=Math.sin(t*1.13)*q*.05,oy=Math.sin(t*1.71+2)*q*.05,rl=Math.sin(t*1.37+1)*q*.05;this.kick+=(0-this.kick)*Math.min(1,rd*11);this.roll+=(0-this.roll)*Math.min(1,rd*8);
    const x=p.px+(p.x-p.px)*al,y=p.py+(p.y-p.py)*al,z=p.pz+(p.z-p.pz)*al;let fov=this.base||72;if(this.gfx.w<this.gfx.h)fov=84;
    let yaw=this.I.yaw,pit=this.I.pitch;
    // the winner's turn round the rider; otherwise behind the saddle, a little to the right, so horse, guard and valley are all in view
    const tall=this.gfx.w<this.gfx.h;const L0=W.high(x,z)&&z>0?1:0;this.lv=this.lv===undefined?L0:this.lv+(L0-this.lv)*Math.min(1,rd*1.8);const lv=this.lv;/* on the rise the eye stands higher, so the whole valley shows over the edge */let d=(tall?8.2:7)-.5*lv,h=2.55+1.75*lv,sd=tall?.25:.95+.35*lv;const o=this.orb;if(o!==undefined){yaw=o;pit=-.13;d=this.camD;h=1.9;sd=0}else if(p.st==='dead'){const k=cl(p.dead/1.4,0,1);d+=k*2.5;h+=k*1.2;pit=pit*(1-k)-.42*k}
    this.zm+=((this.zoom&&o===undefined?1:0)-this.zm)*Math.min(1,rd*9);fov=(tall?78:62)-(tall?8:11)*lv+cl((p.spd-8)/6,0,1)*9*(1-this.zm);fov+=(22-fov)*this.zm;
    const cp=Math.cos(pit),sy=Math.sin(yaw),cy=Math.cos(yaw);/* looking up, the eye sinks behind the horse; looking down, it rises over the rider's head */const up=h+Math.max(0,-pit)*2.4;let bx=x-sy*cp*d-cy*sd,bz=z-cy*cp*d+sy*sd,by=y+up-Math.sin(pit)*d*.42;
    if(this.zm>.01){/* the spyglass: from the rider's eye */const k=this.zm*this.zm*(3-2*this.zm);bx+=(x+sy*.9-bx)*k;bz+=(z+cy*.9-bz)*k;by+=(y+3.0-by)*k}
    // neither rock nor trunk between the eye and the rider
    const hx=x,hy=y+2.4,hz=z;let m=1;for(let i=1;i<=8;i++){const k=i/8,q=W.landH(hx+(bx-hx)*k,hz+(bz-hz)*k)+.45;if(hy+(by-hy)*k<q){m=Math.min(m,(i-1)/8+.02);break}}const L=Math.hypot(bx-hx,bz-hz)||1,ux=(bx-hx)/L,uz=(bz-hz)/L;for(const k of W.COL){if(k.h<5||k.r<.7)continue;const a=k.x-hx,b=k.z-hz,l=a*ux+b*uz,q=k.r+.4;if(l<.8||l>L+q||(k.top!==undefined&&k.top<hy))continue;const e=Math.abs(a*uz-b*ux);if(e<q)m=Math.min(m,Math.max(.25,(l-Math.sqrt(q*q-e*e))/L))}
    this.cm=this.cm===undefined?m:this.cm+(m-this.cm)*Math.min(1,rd*(m<this.cm?12:2.5));m=this.cm;const X=hx+(bx-hx)*m,Y=hy+(by-hy)*m,Z=hz+(bz-hz)*m;/* the eye follows with a little weight */const c0=this.cam0;if(!c0||Math.hypot(c0[0]-X,c0[2]-Z)>14)this.cam0=[X,Y,Z];else{const k=Math.min(1,rd*(this.zm>.3?30:16));c0[0]+=(X-c0[0])*k;c0[1]+=(Y-c0[1])*Math.min(1,k*.7);c0[2]+=(Z-c0[2])*k}
    c.position.set(...this.cam0);c.position.y=Math.max(c.position.y,W.landH(c.position.x,c.position.z)+.4);
    // where the eye rests: the spot the orders go to
    if(o===undefined){const dx=sy*cp,dz=cy*cp,dy=Math.sin(pit);let a=null,X1=c.position.x,Y1=c.position.y,Z1=c.position.z;for(let i=0;i<170;i++){const st=i<40?.6:1.2;X1+=dx*st;Y1+=dy*st;Z1+=dz*st;if((i>14||Y1<y)&&Y1<W.groundH(X1,Z1)){a=[X1,Z1];break}if(Math.abs(X1)>W.PX||Math.abs(Z1)>W.PZ)break}if(!a||Math.hypot(a[0]-p.x,a[1]-p.z)<9){const q=a?Math.max(9,Math.hypot(a[0]-p.x,a[1]-p.z)):60;a=[p.x+sy*q,p.z+cy*q]}p.aim={x:cl(a[0],-W.PX+6,W.PX-6),z:cl(a[1],-62,62)}}
    this.fov+=(fov-this.fov)*Math.min(1,rd*8);c.fov=this.fov;c.updateProjectionMatrix();c.rotation.order='YXZ';c.rotation.set(cl(pit+this.kick+oy-this.pit,-1.5,1.5),yaw+Math.PI+ox,rl+this.roll*.6);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert()}
  // a quiet ring where the order would land, and the marks of the orders that stand
  aimMark(go){const s=this.sim,p=s.p,fx=this.fx,a=p.aim;if(!go||!a)return;const n=this.time;if(!(this.ma>n)){this.ma=n+.5;const near=Math.hypot(a.x-p.x,a.z-p.z)<14;let q=near?a:s.snap(a);const o=this.aq;if(o&&!near&&Math.hypot(q.x-o.x,q.z-o.z)<9)q={x:o.x+(q.x-o.x)*.25,z:o.z+(q.z-o.z)*.25};this.aq=q;if(!near&&(s.can(0)||s.can(1)||s.can(2)||s.can(3)))fx.ring(q.x,q.z,6.2,1.0,[1.0,.8,.4],.11,.45)}if(!(this.mb>n)){this.mb=n+.8;for(let q=1;q<=5;q++){const m=s.marks[q];if(m)fx.ring(m.x,m.z,5,1.2,[.3,.6,1.7],.3,.8)}for(const g of s.giants)if(g.team===0&&g.mark)fx.ring(g.mark[0],g.mark[1],7,1.2,[.3,.6,1.7],.25,.8);for(const m of s.storm)fx.ring(m.x,m.z,10,1.2,m.team?[2.2,.4,.25]:[.4,.8,2],.2,1)}}
  // fire from the jaws down to the ground, and what it leaves burning there; the standards go up and down their poles
  breath(dt,cam){const fx=this.fx,s=this.sim;if(dt>0){for(const u of s.drags){const d=this.drakes?.list.get(u);if(d&&d.flap!==u.fl){u.fl=d.flap;if(d.flap)this.au?.wing(u,Math.hypot(u.x-cam.position.x,u.y-cam.position.y,u.z-cam.position.z))}if(!u.fire||u.gx===undefined)continue;const m=this.drakes?.mouth(u,this.mv=this.mv||new T.Vector3());if(!m)continue;this.fa=(this.fa||0)+dt*(Q.level?95:45);const X=u.gx-m.x,Y=u.gy+.6-m.y,Z=u.gz-m.z,L=Math.hypot(X,Y,Z)||1,v=34,Tm=L/v;for(;this.fa>=1;this.fa--){const q=1.6+R()*1.5,j=R()*dt;fx.add(m.x+u.fx*j*20,m.y,m.z+u.fz*j*20,{ty:4,vx:X/L*v+(R()-.5)*5,vy:Y/L*v+(R()-.5)*4,vz:Z/L*v+(R()-.5)*5,s:.35,s1:q*.9,T:Tm*(.9+R()*.25),c:[.30,1,1],w:2})}}
      const B=this.scar=this.scar||[];for(let i=B.length-1;i>=0;i--){const b=B[i];b.t-=dt;if(b.t<=0){B.splice(i,1);continue}const k=Math.min(1,b.t/2.2);if(R()<dt*(Q.level?13:6)*k)fx.add(b.x+(R()-.5)*3.6,b.y+.35,b.z+(R()-.5)*3.6,{ty:4,vy:1.6+R()*1.6,vx:.5,s:.9*k+.25,s1:.25,T:.5+R()*.45,c:[.6,1,1],w:1});if(R()<dt*1.6)fx.add(b.x+(R()-.5)*2,b.y+1.2,b.z+(R()-.5)*2,{vx:.9,vy:1.8+R(),vz:.6,s:.8,s1:2.6,T:1.6+R(),c:[.16,.14,.13],a:.34,k:.4})}}
    if(this.o.menu)return;const F=this.fly=this.fly||s.flag.map(o=>({o,h:o<0?0:1}));for(let k=0;k<3;k++){const f=F[k],o=s.flag[k];if(f.o!==o){f.h-=dt*1.3;if(f.h<=0){f.h=0;f.o=o}}else if(o>=0&&f.h<1)f.h=Math.min(1,f.h+dt*.8);this.world.standard(k,f.o,f.o<0?0:Math.max(.02,f.h))}}
  arms(dt){for(let i=0;i<4;i++){const v=this.armV[i];if(v>0){this.arm[i]+=v*dt;if(this.arm[i]>1.9){this.arm[i]=1.9;this.armV[i]=-.55}this.world.setArm(i,this.arm[i])}else if(v<0){this.arm[i]=Math.max(0,this.arm[i]+v*dt);if(this.arm[i]===0)this.armV[i]=0;this.world.setArm(i,this.arm[i])}}}
  ambient(dt,cam){const fx=this.fx;for(const f of this.fires){const d=Math.hypot(f.x-cam.position.x,f.z-cam.position.z);if(d<70&&R()<dt*26)fx.add(f.x+(R()-.5)*.4,f.y+1.15,f.z+(R()-.5)*.4,{ty:4,vy:1.6+R(),s:.34,s1:.12,T:.55+R()*.4,c:[1,1,1],w:1});if(d<50&&R()<dt*3)fx.add(f.x,f.y+1.5,f.z,{ty:1,vx:R()-.5,vy:1.5+R(),vz:R()-.5,g:-.6,s:.010,T:1.4,c:[2.4,1.1,.3],len:.05})}
    if(R()<dt*(U.uSnow.value>.4?90:U.uWet.value>.4?0:14)){const a=R()*6.28,r=3+R()*16,x=cam.position.x+Math.sin(a)*r,z=cam.position.z+Math.cos(a)*r;if(U.uSnow.value>.4)fx.add(x,cam.position.y+4+R()*4,z,{ty:2,vx:.8,vy:-1.6,vz:.6,s:.035,T:4,c:[1.1,1.2,1.3]});else fx.add(x,W.landH(x,z)+.4+R()*2.4,z,{ty:2,vx:.5+R()*.6,vy:.12,vz:.4,s:.016,T:3,c:[1.1,.9,.45],a:.8})}
    if(U.uWet.value>.4){this.dr=Math.min(12,(this.dr||0)+dt*(Q.level?300:120));for(;this.dr>=1;this.dr--){const a=R()*6.28,r=1.5+R()*12,x=cam.position.x+Math.sin(a)*r,z=cam.position.z+Math.cos(a)*r;fx.add(x,cam.position.y+5,z,{ty:1,vx:2,vy:-24,vz:1.4,s:.010,s1:.010,T:.3,c:[.42,.5,.6],len:.045})}}}
  event(e){const fx=this.fx,s=this.sim,p=s.p,au=this.au,cam=this.gfx.cam,dist=e.x!==undefined?Math.hypot(e.x-cam.position.x,e.z-cam.position.z):0;au?.ev(e,dist,s);this.ui?.ev(e,s);this.on?.(e);switch(e.t){
    case'hit':if(dist<60){fx.sparks(e.x,e.y,e.z,e.pl?16:5,e.dx||0,e.dz||0);if(e.pl){fx.chips(e.x,e.y,e.z,4,[.45,.46,.5],.8);fx.dust(e.x,e.y-.4,e.z,2,.5)}}break;
    case'kill':if(dist<70){if(e.pl){fx.sparks(e.x,e.y,e.z,22,e.dx,e.dz,undefined,1.25);fx.chips(e.x,e.y,e.z,9,[.5,.5,.55],1.3);fx.chips(e.x,e.y,e.z,4,e.team?[.75,.12,.08]:[.1,.3,.8],1.1)}else fx.sparks(e.x,e.y,e.z,5)}break;
    case'phit':this.shake(e.heavy?.40:e.dead?.28:.18);break;
    case'block':if(dist<50)fx.sparks(e.x,e.y,e.z,e.pl?14:6,0,0,[2.6,2.2,1.4]);if(e.pl===1){this.shake(.4);}if(e.pl===2)this.shake(.3);break;
    case'parry':fx.sparks(e.x,e.y,e.z,34,0,0,[3.4,2.8,1.4],1.5);fx.add(e.x,e.y,e.z,{ty:2,s:1.6,s1:2.6,T:.22,c:[3,2.4,1.2]});this.shake(.55);break;
    case'clank':fx.sparks(e.x,e.y,e.z,10);this.shake(.2);break;
    case'whoosh':this.roll+=e.h?.0:(R()-.5)*.02;break;
    case'ouch':this.shake(.5+Math.min(.4,e.d/60));this.roll+=(R()<.5?-1:1)*.05;break;
    case'gbreak':this.shake(.8);break;
    case'slam':fx.boom(e.x,e.y,e.z,e.r);if(dist<25)this.shake(.8*(1-dist/28));break;
    case'pslam':fx.boom(e.x,e.y,e.z,e.r);this.shake(.75);break;
    case'gstep':fx.dust(e.x,e.y,e.z,6,1.7);if(dist<70)fx.ring(e.x,e.z,3.4,.4,[.8,.68,.48],.5,.5);if(dist<14)this.shake(.3*(1-dist/14));break;
    case'gslam':fx.boom(e.x,e.y,e.z,e.r);if(dist<24)this.shake(.8*(1-dist/24));break;
    case'gland':fx.boom(e.x,e.y+.3,e.z,e.r*1.1,TC[e.team].map(x=>x*1.2));fx.ring(e.x,e.z,e.r*2.2,.9,TC[e.team].map(x=>x*.9),.25,.9);if(dist<30)this.shake(1-dist/30);break;
    case'gcall':fx.dust(e.x,e.y,e.z,14,3);break;
    case'gfall':fx.boom(e.x,e.y,e.z,e.s*1.1);if(dist<30)this.shake(1-dist/30);break;
    case'ghit':fx.sparks(e.x,e.y,e.z,e.big?26:14,e.dx,e.dz,[3.2,1.6,.6],2.2);fx.add(e.x,e.y,e.z,{ty:2,s:1.2,s1:1.8,T:.12,c:[1.2,.75,.35]});break;
    case'gsweep':fx.dust(e.x,e.y-.8,e.z,8,1.6);break;
    case'gkill':fx.boom(e.x,W.landH(e.x,e.z),e.z,8,[2.4,1.6,.6]);break;
    case'trample':fx.dust(e.x,e.y-.6,e.z,6,.9);fx.sparks(e.x,e.y+.2,e.z,8);this.shake(.3);break;
    case'rear':break;
    case'order':{const C=TC[e.team];if(e.k===2)for(let i=0;i<2;i++)fx.ring(e.x,e.z,12-i*4,1.6+i*.3,C.map(x=>x*1.3),.14,1);else for(let i=0;i<3;i++)fx.ring(e.x,e.z,(e.k?11:9)-i*2.6,1.5+i*.35,e.k?[2.2,1.5,.45]:C.map(x=>x*1.3),.16,1.1);break}
    case'burn':{const B=this.scar=this.scar||[];if(B.length>42)B.shift();B.push({x:e.x,y:e.y,z:e.z,t:3.6+R()*1.6});fx.add(e.x,e.y+1,e.z,{ty:2,s:3.4,s1:5,T:.2,c:[.55,.2,.05]});if(R()<.35)fx.ring(e.x,e.z,5,.35,[2.4,.9,.2],.6,.7);if(dist<16)this.shake(.4*(1-dist/16));break}
    case'dcall':{const C=TC[e.team];for(let i=0;i<3;i++)fx.ring(e.X,e.Z,24-i*6,3.2+i*.4,e.team?[2.6,.5,.2]:C.map(x=>x*1.4),.10,1.1);break}
    case'flag':fx.ring(0,e.z,6,1.1,TC[e.team].map(x=>x*1.3),.25,1);fx.dust(0,W.landH(0,e.z),e.z,8,1);break;
    case'pback':this.cam0=null;this.lv=1;this.I.pitch=-.27;break;
    case'cmddie':fx.boom(e.x,e.y,e.z,7,[2.4,1.6,.6]);this.shake(.6);break;
    case'thud':if(dist<60)fx.dust(e.x,e.y,e.z,7,.9*e.s);break;
    case'land':if(e.big)fx.boom(e.x,e.y+.3,e.z,4.2,[.7,1.2,2.4]);fx.ring(e.x,e.z,3.6,.45,TC[e.team].map(x=>x*.8),.5,.9);fx.dust(e.x,e.y,e.z,10,1.2);if(dist<18)this.shake(.4*(1-dist/20));break;
    case'fling':{const i=e.team*2+e.arm;this.armV[i]=15;if(dist<60)fx.dust(e.x,W.landH(e.x,e.z),e.z,8,1.2);break}
    case'pfoot':if(e.land){this.shake(.25);fx.dust(p.x,p.y,p.z,8,1)}else if(e.wet)fx.splash(p.x,W.WATER+.05,p.z,12);else if(p.hs>4)fx.dust(p.x-Math.sin(p.hy)*.6,p.y,p.z-Math.cos(p.hy)*.6,p.run?3:2,p.run?.75:.5);break;
    case'spawn':if(dist<90)fx.dust(e.x,e.y,e.z,5,.8);break;
    case'stick':if(dist<(e.pl?50:25))fx.dust(e.x,e.y,e.z,e.pl?3:2,e.pl?.55:.3);break}}
}
