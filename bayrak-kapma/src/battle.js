// One battle on screen: runs the sim, moves the camera, turns sim events into light, dust and sound.
import {T,U,Q,setSky} from './gfx.js';import {Sim,newInput,DT,adiff} from './sim.js';import * as W from './terrain.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,R=Math.random;const TC=[[.35,.65,1.6],[1.6,.4,.28]];
export class Battle{
  constructor(S,o){Object.assign(this,S);this.o=o;this.sim=new Sim(o);this.I=newInput();[this.I.yaw,this.I.pitch]=this.sim.hot();this.acc=0;this.time=0;this.sh=0;this.shx=this.shy=0;this.kick=0;this.roll=0;this.cy=1.7;this.bob=0;this.fov=72;this.arm=[0,0,0,0,0,0];this.armV=[0,0,0,0,0,0];this.view.reset();this.pit=0;this.dy=this.dp=0;this.ly=this.I.yaw;this.lp=this.I.pitch;this.intro=0;this.thr=[];this.sky=o.sky||'morning';this.sky2=o.sky2||'sunset';setSky(this.sky);this.tod=0;this.fires=W.PLACE.filter(p=>p.k==='brazier');this.fp.reset();this.fp.weapon(o.player?.weapon||'sword',this.sim.p.w.head,o.wlen||.95);this.dt=DT;this.simDt=Q.level===0?1/45:DT;this.heart=0;
    for(let i=0;i<this.world.cataList.length;i++)this.world.setArm(i,0)}
  shake(a){this.sh=Math.min(1.2,Math.max(this.sh,a))}
  update(rd){rd=Math.min(rd,.1);this.time+=rd;const s=this.sim,p=s.p;U.uT.value+=rd;let ts=1;if(s.slow>0){s.slow-=rd;ts=.32}if(s.hitstop>0){s.hitstop-=rd;ts*=.06}if(this.pause)ts=0;this.dy=this.I.yaw-this.ly;this.dp=this.I.pitch-this.lp;this.ly=this.I.yaw;this.lp=this.I.pitch;const h=this.simDt;this.acc+=rd*ts;let n=0;while(this.acc>=h&&n<4){this.hook?.(s,this.I,h);s.step(h,this.I);this.acc-=h;n++;if(s.ev.length){for(const e of s.ev)this.event(e);s.ev.length=0}}if(n===4)this.acc=0;const al=this.acc/h;
    // day turns to dusk as the battle runs out
    const m=Math.min(s.morale[0],s.morale[1]),k=cl((75-m)/75,0,1);this.tod+=(k-this.tod)*Math.min(1,rd*.25);setSky(this.sky,this.sky2,this.tod);
    if(s.over&&s.over.win&&s.over.t>.5&&p.st==='ground'&&!this.o.menu){if(!this.me){this.me=true;this.orb=this.I.yaw+Math.PI*.8;this.camD=4.4;p.cheer=1;p.titan=0;p.grow=0}this.orb+=rd*.22;this.I.mx=this.I.mz=0}this.camera(rd*(ts>0?Math.max(ts,.5):0),al,rd);const cam=this.gfx.cam;const foc=new T.Vector3(cam.position.x+Math.sin(p.yaw)*18,0,cam.position.z+Math.cos(p.yaw)*18);foc.y=W.landH(foc.x,foc.z);this.foc=foc;
    this.view.draw(s,al,rd*ts,cam,foc,this.me);this.fp.update(rd*Math.max(ts,.12),s,cam,this.I,{show:!this.me&&!s.over?.hide&&p.st!=='cata',dyaw:this.dy,dpitch:this.dp,land:this.landed});this.landed=0;
    this.fx.arrowsFrom(s.arrows,ts>0);this.fx.aim(p.st==='cata'&&!!p.aim&&!s.over,p,p.aim,ts>0);this.world.setFlags(s.flags);const ps=this.world.push;ps[0].set(p.x,p.z,p.titan>0?3.2:1.0,p.st==='ground'?1:0);let i=1;for(const u of s.units){if(i>5)break;if(u.isP||u.st==='wait')continue;if(Math.hypot(u.x-cam.position.x,u.z-cam.position.z)<9)ps[i++].set(u.x,u.z,u.boss?3:.95,.8)}for(;i<6;i++)ps[i].w=0;
    this.world.update(cam,rd*ts,foc);this.arms(rd);this.ambient(rd*ts,cam);this.fx.update(rd*ts,cam);const f=this.gfx.fx;f.uHurt.value=cl(Math.max((1-p.hp/p.mhp-.45)*1.5*(p.st==='ground'?1:0)*(.8+.2*Math.sin(this.time*6)),.75*(1-p.hurtT*2.6)),0,1);if(p.st==='dead')f.uHurt.value=.8;f.uSatu.value+=((p.st==='dead'?.25:1)-f.uSatu.value)*Math.min(1,rd*5);const spd=p.st==='fly'?cl(Math.hypot(p.vx,p.vy,p.vz)/45,0,1)*1.1:p.run?.22:0;f.uSpeed.value+=(spd-f.uSpeed.value)*Math.min(1,rd*5);f.uFlash.value=Math.max(0,f.uFlash.value-rd*2.2);f.uTitan.value+=((p.titan>0?.5+.2*Math.sin(this.time*5):0)-f.uTitan.value)*Math.min(1,rd*4);
    if(this.au&&ts>0)this.au.frame(s,this,rd);if(this.ui)this.ui.frame(s,this,rd)}
  camera(dt,al,rd){const s=this.sim,p=s.p,c=this.gfx.cam;this.sh=Math.max(0,this.sh-rd*2.4);const q=this.sh*this.sh,t=this.time*31;let ox=Math.sin(t*1.13)*q*.05,oy=Math.sin(t*1.71+2)*q*.05,rl=Math.sin(t*1.37+1)*q*.05;this.kick+=(0-this.kick)*Math.min(1,rd*11);this.roll+=(0-this.roll)*Math.min(1,rd*8);
    const x=p.px+(p.x-p.px)*al,y=p.py+(p.y-p.py)*al,z=p.pz+(p.z-p.pz)*al;let fov=this.base||72;if(this.gfx.w<this.gfx.h)fov=84;
    let yaw=this.I.yaw,pit=this.I.pitch;
    if(this.me){let d=this.camD||5.5;const o=this.orb;if(o!==undefined){yaw=o;pit=-.12;/* the turning camera of a won battle comes closer rather than go through a trunk, a rock or a pole */let m=d;const ux=-Math.sin(yaw),uz=-Math.cos(yaw);for(const k of W.COL){const a=k.x-x,b=k.z-z,l=a*ux+b*uz,q=k.r+.45;if(l<0||l>d+q)continue;const e=Math.abs(a*uz-b*ux);if(e<q)m=Math.min(m,l-Math.sqrt(q*q-e*e))}for(const f of s.flags){const a=f.x-x,b=f.z-z,l=a*ux+b*uz;if(l>0&&l<d+.6&&Math.abs(a*uz-b*ux)<.6)m=Math.min(m,l-.6)}m=Math.max(1.5,m);this.od=this.od===undefined?m:this.od+(m-this.od)*Math.min(1,rd*(m<this.od?9:2));d=this.od}c.position.set(x-Math.sin(yaw)*Math.cos(pit)*d,y+1.5*p.scale-Math.sin(pit)*d,z-Math.cos(yaw)*Math.cos(pit)*d);c.position.y=Math.max(c.position.y,W.landH(c.position.x,c.position.z)+.5)}
    else if(p.st==='cata'){const a=this.arm[p.cata?3:0];c.position.set(x-Math.sin(yaw)*2.0,y+1.75,z-Math.cos(yaw)*2.0+2.4);if(this.deadT===undefined)this.deadT=0}
    else if(p.st==='launch'){const k=cl(p.lt/.16,0,1);const f=p.fly;c.position.set(x+(f.x0-x)*k,y+1.8+(f.y0-y-.2)*k,z+2.4+(f.z0-z-2.4)*k);fov+=k*14}
    else if(p.st==='dead'){const k=cl(p.dead/1.0,0,1);c.position.set(x-Math.sin(yaw)*k*2.5,y+1.65-k*1.25+Math.max(0,p.dead-1.2)*3,z-Math.cos(yaw)*k*2.5);rl+=k*.5*(1-cl((p.dead-1.2),0,1))}
    else{const g=p.grow||0,eye=1.66+4.6*g;let by=0,bx=0;if(p.grounded&&p.st==='ground'&&p.spd>.8){const ph=this.fp.ph||0,a=(p.run?.050:.026)*(1+g*3);by=-Math.abs(Math.sin(ph))*a+a*.5;bx=Math.cos(ph)*a*.5}this.cy+=(0-this.cy)*Math.min(1,rd*9);this.pit+=(0-this.pit)*Math.min(1,rd*9);c.position.set(x+Math.cos(yaw)*bx,y+eye+by-this.cy,z-Math.sin(yaw)*bx);if(p.st==='fly')fov+=16;else if(p.run)fov+=7;if(p.draw>.02)fov-=18*p.draw*p.draw*(3-2*p.draw);if(g>.02)fov+=6*g;rl+=(-(this.I.mx||0)*.012)}
    this.fov+=(fov-this.fov)*Math.min(1,rd*8);c.fov=this.fov;c.updateProjectionMatrix();c.rotation.order='YXZ';c.rotation.set(cl(pit+this.kick+oy-this.pit,-1.5,1.5),yaw+Math.PI+ox,rl+this.roll);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert()}
  arms(dt){for(let i=0;i<6;i++){const v=this.armV[i];if(v>0){this.arm[i]+=v*dt;if(this.arm[i]>1.9){this.arm[i]=1.9;this.armV[i]=-.55}this.world.setArm(i,this.arm[i])}else if(v<0){this.arm[i]=Math.max(0,this.arm[i]+v*dt);if(this.arm[i]===0)this.armV[i]=0;this.world.setArm(i,this.arm[i])}}}
  ambient(dt,cam){const fx=this.fx;for(const f of this.fires){const d=Math.hypot(f.x-cam.position.x,f.z-cam.position.z);if(d<70&&R()<dt*26)fx.add(f.x+(R()-.5)*.4,f.y+1.15,f.z+(R()-.5)*.4,{ty:4,vy:1.6+R(),s:.34,s1:.12,T:.55+R()*.4,c:[1,1,1],w:1});if(d<50&&R()<dt*3)fx.add(f.x,f.y+1.5,f.z,{ty:1,vx:R()-.5,vy:1.5+R(),vz:R()-.5,g:-.6,s:.010,T:1.4,c:[2.4,1.1,.3],len:.05})}
    if(R()<dt*(U.uSnow.value>.4?90:U.uWet.value>.4?0:14)){const a=R()*6.28,r=3+R()*16,x=cam.position.x+Math.sin(a)*r,z=cam.position.z+Math.cos(a)*r;if(U.uSnow.value>.4)fx.add(x,cam.position.y+4+R()*4,z,{ty:2,vx:.8,vy:-1.6,vz:.6,s:.035,T:4,c:[1.1,1.2,1.3]});else fx.add(x,W.landH(x,z)+.4+R()*2.4,z,{ty:2,vx:.5+R()*.6,vy:.12,vz:.4,s:.016,T:3,c:[1.1,.9,.45],a:.8})}
    if(U.uWet.value>.4){this.dr=Math.min(12,(this.dr||0)+dt*(Q.level?300:120));for(;this.dr>=1;this.dr--){const a=R()*6.28,r=1.5+R()*12,x=cam.position.x+Math.sin(a)*r,z=cam.position.z+Math.cos(a)*r;fx.add(x,cam.position.y+5,z,{ty:1,vx:2,vy:-24,vz:1.4,s:.010,s1:.010,T:.3,c:[.42,.5,.6],len:.045})}}}
  event(e){const fx=this.fx,s=this.sim,p=s.p,au=this.au,cam=this.gfx.cam,dist=e.x!==undefined?Math.hypot(e.x-cam.position.x,e.z-cam.position.z):0;au?.ev(e,dist,s);this.ui?.ev(e,s);this.on?.(e);switch(e.t){
    case'hit':if(dist<60){fx.sparks(e.x,e.y,e.z,e.pl?16:5,e.dx||0,e.dz||0);if(e.pl){fx.chips(e.x,e.y,e.z,4,[.45,.46,.5],.8);fx.dust(e.x,e.y-.4,e.z,2,.5)}}break;
    case'kill':if(dist<70){if(e.pl){fx.sparks(e.x,e.y,e.z,22,e.dx,e.dz,undefined,1.25);fx.chips(e.x,e.y,e.z,9,[.5,.5,.55],1.3);fx.chips(e.x,e.y,e.z,4,e.team?[.75,.12,.08]:[.1,.3,.8],1.1)}else fx.sparks(e.x,e.y,e.z,5)}break;
    case'phit':this.shake(e.heavy?.62:e.dead?.42:.30);this.kick-=e.heavy?.030:.012;this.fp.stop=.05;break;
    case'block':if(dist<50)fx.sparks(e.x,e.y,e.z,e.pl?14:6,0,0,[2.6,2.2,1.4]);if(e.pl===1){this.shake(.4);this.fp.bk=.09}if(e.pl===2)this.shake(.3);break;
    case'parry':fx.sparks(e.x,e.y,e.z,34,0,0,[3.4,2.8,1.4],1.5);fx.add(e.x,e.y,e.z,{ty:2,s:1.6,s1:2.6,T:.22,c:[3,2.4,1.2]});this.shake(.55);this.fp.bk=.12;break;
    case'clank':fx.sparks(e.x,e.y,e.z,10);this.shake(.2);break;
    case'loose':this.kick+=.006+.012*e.d;this.roll+=(R()-.5)*.012;this.shake(.05+.12*e.d);break;
    case'whoosh':this.roll+=e.h?.0:(R()-.5)*.02;break;
    case'ouch':this.shake(.5+Math.min(.4,e.d/60));this.roll+=(R()<.5?-1:1)*.05;break;
    case'gbreak':this.shake(.8);break;
    case'slam':fx.boom(e.x,e.y,e.z,e.r);if(dist<25)this.shake(.8*(1-dist/28));break;
    case'pslam':fx.boom(e.x,e.y,e.z,e.r);this.shake(.75);break;
    case'stomp':fx.ring(e.x,e.z,e.boss?4.5:4,.4,[.9,.75,.5],.5,.6);fx.dust(e.x,e.y,e.z,7,1.6);if(dist<35)this.shake(e.boss?.6*(1-dist/40):.42);break;
    case'kick':fx.sparks(e.x,e.y,e.z,8);fx.dust(e.x,e.y-.6,e.z,6,.9);this.shake(.5);break;
    case'thud':if(dist<60)fx.dust(e.x,e.y,e.z,7,.9*e.s);break;
    case'horn':for(let i=0;i<3;i++)fx.ring(e.x,e.z,e.storm?11.5-i*3:8-i*2.4,1.6+i*.35,[2.2,1.5,.45],.16,1.1);break;
    case'land':if(e.big)fx.boom(e.x,e.y+.3,e.z,4.2,[.7,1.2,2.4]);fx.ring(e.x,e.z,3.6,.45,TC[e.team].map(x=>x*.8),.5,.9);fx.dust(e.x,e.y,e.z,10,1.2);if(dist<18)this.shake(.4*(1-dist/20));break;
    case'pland':fx.boom(e.x,e.y,e.z,e.r,[2.0,1.5,.8]);fx.ring(e.x,e.z,e.r*2,.9,[.5,.7,1.5],.25,.8);fx.sparks(e.x,e.y+.3,e.z,20,0,0,undefined,1.6);this.shake(1.1);this.cy=1.05;this.pit=-.0;this.gfx.fx.uFlash.value=.12;this.landed=1;break;
    case'plaunch':this.armV[p.cata?3:0]=15;this.shake(.7);break;
    case'fling':{const i=e.team*3+1+e.arm;this.armV[i]=15;if(dist<60)fx.dust(e.x,W.landH(e.x,e.z),e.z,8,1.2);break}
    case'pfoot':if(e.land){this.cy=Math.min(.35,Math.abs(e.v||0)*.022);this.landed=1;fx.dust(p.x,p.y,p.z,4,.7)}else if(e.wet)fx.splash(p.x,W.WATER+.05,p.z,8);else if(p.run)fx.dust(p.x,p.y,p.z,2,.45);break;
    case'titan':fx.boom(e.x,e.y,e.z,7,[2.4,1.7,.6]);for(let i=0;i<40;i++){const a=R()*6.28,r=1+R()*2.5;fx.add(e.x+Math.sin(a)*r,e.y+R()*3,e.z+Math.cos(a)*r,{ty:2,vy:3+R()*6,s:.12,s1:.02,T:.8+R()*.7,c:[2.6,1.7,.5]})}this.gfx.fx.uFlash.value=.35;this.shake(1.1);break;
    case'cap':{const c=e.team?[.8,.12,.08]:[.12,.35,.95];if(dist<120)fx.confetti(e.x,e.y+7.2,e.z,c);fx.ring(e.x,e.z,W.CAPR*2.1,1.1,TC[e.team],.35,1);if(e.mine)this.gfx.fx.uFlash.value=.10;break}
    case'boss':this.shake(.8);break;
    case'bossdie':fx.boom(e.x,e.y,e.z,11,[2.4,1.6,.6]);this.shake(1.2);break;
    case'spawn':if(dist<50)fx.dust(e.x,e.y,e.z,5,.8);break;
    case'stick':if(dist<(e.pl?50:25))fx.dust(e.x,e.y,e.z,e.pl?3:2,e.pl?.55:.3);break}}
}
