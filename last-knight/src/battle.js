// One match on screen: runs the sim, moves the camera, draws the traps and turns sim events into light, dust and sound.
import {T,U,Q,setSky} from './gfx.js';import {Sim,newInput,DT,adiff,axeAng,AXE,WEAP,RAR} from './sim.js';import {WLEN} from './save.js';import * as W from './terrain.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,R=Math.random;const TC=[[.35,.65,1.6],[1.6,.4,.28]];
export class Battle{
  constructor(S,o){Object.assign(this,S);this.o=o;this.sim=new Sim(o);this.I=newInput();if(!o.menu)[this.I.yaw,this.I.pitch]=this.sim.hot();this.acc=0;this.time=0;this.sh=0;this.shx=this.shy=0;this.kick=0;this.roll=0;this.cy=1.7;this.bob=0;this.fov=72;this.arm=Array(10).fill(0);this.armV=Array(10).fill(0);this.view.reset();this.pit=0;this.dy=this.dp=0;this.ly=this.I.yaw;this.lp=this.I.pitch;this.intro=0;this.thr=[];this.sky=o.sky||'morning';this.sky2=o.sky2||'sunset';setSky(this.sky);this.tod=0;this.fires=W.PLACE.filter(p=>p.k==='brazier');this.fp.reset();this.fp.weapon(o.player?.weapon||'sword',this.sim.p.w.head,o.wlen||.95);this.dt=DT;this.simDt=Q.level===0?1/45:DT;this.heart=0;this.last=0;this.world.fresh(this.sim.flats());
    for(let i=0;i<this.world.cataList.length;i++)this.world.setArm(i,0)}
  // only what happens to the player, or right beside him, moves the eye
  shake(a){a*=.55;this.sh=Math.min(1.2,Math.max(this.sh,a))}
  update(rd){rd=Math.min(rd,.1);this.time+=rd;const s=this.sim,p=s.p;U.uT.value+=rd;let ts=1;if(s.slow>0){s.slow-=rd;ts=.32}if(s.hitstop>0){s.hitstop-=rd;ts*=.06}if(this.pause)ts=0;this.dy=this.I.yaw-this.ly;this.dp=this.I.pitch-this.lp;this.ly=this.I.yaw;this.lp=this.I.pitch;const h=this.simDt;this.acc+=rd*ts;let n=0;while(this.acc>=h&&n<4){this.hook?.(s,this.I,h);s.step(h,this.I);this.acc-=h;n++;if(s.ev.length){for(const e of s.ev)this.event(e);s.ev.length=0}}if(n===4)this.acc=0;const al=this.acc/h;
    // the light changes as the island grows smaller
    const k=cl((s.t-70)/150,0,1);this.tod+=(k-this.tod)*Math.min(1,rd*.25);setSky(this.sky,this.sky2,this.tod);
    if(s.over&&s.over.win&&s.over.t>.5&&p.st==='ground'&&!this.o.menu){if(!this.me){this.me=true;this.orb=this.I.yaw+Math.PI*.8;this.camD=4.8;p.cheer=1;p.titan=0;p.grow=0}this.orb+=rd*.22;this.I.mx=this.I.mz=0}this.camera(rd*(ts>0?Math.max(ts,.5):0),al,rd);const cam=this.gfx.cam;const foc=new T.Vector3(cam.position.x+Math.sin(p.yaw)*18,0,cam.position.z+Math.cos(p.yaw)*18);foc.y=p.st==='cata'?p.y:W.landH(foc.x,foc.z);this.foc=foc;
    this.view.draw(s,al,rd*ts,cam,foc,this.me);this.fp.update(rd*Math.max(ts,.12),s,cam,this.I,{show:!this.me&&!s.over?.hide&&p.st!=='cata',dyaw:this.dy,dpitch:this.dp,land:this.landed});this.landed=0;
    this.fx.arrowsFrom(s.arrows,ts>0);this.fx.aim(p.st==='cata'&&!!p.aim&&!s.over,s.org,p.aim,ts>0);this.world.setCells(s.cells);this.gear(s,rd*ts);const ps=this.world.push;ps[0].set(p.x,p.z,p.titan>0?3.2:1.0,p.st==='ground'?1:0);let i=1;for(const u of s.units){if(i>5)break;if(u.isP||u.st==='gone'||u.st==='perch')continue;if(Math.hypot(u.x-cam.position.x,u.z-cam.position.z)<9)ps[i++].set(u.x,u.z,u.kind===3?1.4:.95,.8)}for(;i<6;i++)ps[i].w=0;
    this.world.update(cam,rd*ts,foc);this.arms(rd);this.ambient(rd*ts,cam);this.fx.update(rd*ts,cam);const f=this.gfx.fx;f.uHurt.value=cl(Math.max((1-p.hp/p.mhp-.45)*1.5*(p.st==='ground'?1:0)*(.92+.08*Math.sin(this.time*4)),.5*(1-p.hurtT*2.6)),0,1);if(p.st==='dead')f.uHurt.value=s.over?.t>2.45?0:p.off?.3:.8;f.uSatu.value+=((p.st==='dead'&&!(s.over?.t>2.45)?.25:1)-f.uSatu.value)*Math.min(1,rd*5);const spd=p.st==='fly'?cl(Math.hypot(p.vx,p.vy,p.vz)/45,0,1)*1.1:p.run?.22:0;f.uSpeed.value+=(spd-f.uSpeed.value)*Math.min(1,rd*5);f.uFlash.value=Math.max(0,f.uFlash.value-rd*2.2);f.uTitan.value+=((p.titan>0?.5+.2*Math.sin(this.time*5):0)-f.uTitan.value)*Math.min(1,rd*4);
    if(this.au&&ts>0)this.au.frame(s,this,rd);if(this.ui)this.ui.frame(s,this,rd)}
  camera(dt,al,rd){const s=this.sim,p=s.p,c=this.gfx.cam;this.sh=Math.max(0,this.sh-rd*2.4);const q=this.sh*this.sh,t=this.time*31;let ox=Math.sin(t*1.13)*q*.05,oy=Math.sin(t*1.71+2)*q*.05,rl=Math.sin(t*1.37+1)*q*.05;this.kick+=(0-this.kick)*Math.min(1,rd*11);this.roll+=(0-this.roll)*Math.min(1,rd*8);
    const x=p.px+(p.x-p.px)*al,y=p.py+(p.y-p.py)*al,z=p.pz+(p.z-p.pz)*al;let fov=this.base||72;if(this.gfx.w<this.gfx.h)fov=84;
    let yaw=this.I.yaw,pit=this.I.pitch;
    if(this.me){let d=this.camD||5.5;const o=this.orb;if(o!==undefined){yaw=o;pit=-.24;/* the turning camera of a won match comes closer rather than go through a trunk or a rock */let m=d;const ux=-Math.sin(yaw),uz=-Math.cos(yaw);for(const k of W.COL){if(k.c>=0&&W.ST[k.c].gone)continue;const a=k.x-x,b=k.z-z,l=a*ux+b*uz,q=k.r+.45;if(l<0||l>d+q)continue;const e=Math.abs(a*uz-b*ux);if(e<q)m=Math.min(m,l-Math.sqrt(q*q-e*e))}m=Math.max(1.5,m);this.od=this.od===undefined?m:this.od+(m-this.od)*Math.min(1,rd*(m<this.od?9:2));d=this.od}c.position.set(x-Math.sin(yaw)*Math.cos(pit)*d,y+1.5*p.scale-Math.sin(pit)*d,z-Math.cos(yaw)*Math.cos(pit)*d);c.position.y=Math.max(c.position.y,W.groundH(c.position.x,c.position.z)+1.15)}
    else if(p.st==='cata'){const F=s.fwd;c.position.set(x-Math.sin(yaw)*2.0-F[0]*2.4,y+1.75,z-Math.cos(yaw)*2.0-F[1]*2.4)}
    else if(p.st==='launch'){const k=cl(p.lt/.16,0,1);const f=p.fly;{const F=s.fwd;c.position.set(x-F[0]*2.4*(1-k)+(f.x0-x)*k,y+1.8+(f.y0-y-.2)*k,z-F[1]*2.4*(1-k)+(f.z0-z)*k)}fov+=k*14}
    else if(p.st==='dead'&&this.sim.over&&this.sim.over.t>2.45){/* behind the results the match goes on: the view circles over what is left of the island */const e=this.sim.eye||{x:0,z:0},a=this.oa=(this.oa??(yaw+Math.PI))+rd*.07,D=62;c.position.set(e.x+Math.sin(a)*D,30,e.z+Math.cos(a)*D);yaw=a+Math.PI;pit=-.42;rl=0;ox=oy=0;fov=58;this.fov=58}
    else if(p.st==='dead'&&p.off){/* over the edge: the view stays on the island as he drops away from it */c.position.set(x,y+1.65,z);pit=Math.min(1.2,pit+p.dead*.75);rl+=p.dead*.25}
    else if(p.st==='dead'){const k=cl(p.dead/1.0,0,1);c.position.set(x-Math.sin(yaw)*k*2.5,y+1.65-k*1.25+Math.max(0,p.dead-1.2)*3,z-Math.cos(yaw)*k*2.5);rl+=k*.5*(1-cl((p.dead-1.2),0,1))}
    else{const g=p.grow||0,eye=1.66+4.6*g;let by=0,bx=0;if(p.grounded&&p.st==='ground'&&p.spd>.8){const ph=this.fp.ph||0,a=(p.run?.050:.026)*(1+g*3);by=-Math.abs(Math.sin(ph))*a+a*.5;bx=Math.cos(ph)*a*.5}this.cy+=(0-this.cy)*Math.min(1,rd*9);this.pit+=(0-this.pit)*Math.min(1,rd*9);c.position.set(x+Math.cos(yaw)*bx,y+eye+by-this.cy,z-Math.sin(yaw)*bx);if(p.st==='fly')fov+=16;else if(p.run)fov+=7;if(p.draw>.02)fov-=18*p.draw*p.draw*(3-2*p.draw);if(g>.02)fov+=6*g;rl+=(-(this.I.mx||0)*.012)}
    this.fov+=(fov-this.fov)*Math.min(1,rd*8);c.fov=this.fov;c.updateProjectionMatrix();c.rotation.order='YXZ';c.rotation.set(cl(pit+this.kick+oy-this.pit,-1.5,1.5),yaw+Math.PI+ox,rl+this.roll);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert()}
  arms(dt){for(let i=0;i<10;i++){const v=this.armV[i];if(v>0){this.arm[i]+=v*dt;if(this.arm[i]>1.9){this.arm[i]=1.9;this.armV[i]=-.55}this.world.setArm(i,this.arm[i])}else if(v<0){this.arm[i]=Math.max(0,this.arm[i]+v*dt);if(this.arm[i]===0)this.armV[i]=0;this.world.setArm(i,this.arm[i])}}}
  ambient(dt,cam){const fx=this.fx;for(const f of this.fires){if(f.off)continue;const d=Math.hypot(f.x-cam.position.x,f.z-cam.position.z);if(d<70&&R()<dt*26)fx.add(f.x+(R()-.5)*.4,f.y+1.15,f.z+(R()-.5)*.4,{ty:4,vy:1.6+R(),s:.34,s1:.12,T:.55+R()*.4,c:[1,1,1],w:1});if(d<50&&R()<dt*3)fx.add(f.x,f.y+1.5,f.z,{ty:1,vx:R()-.5,vy:1.5+R(),vz:R()-.5,g:-.6,s:.010,T:1.4,c:[2.4,1.1,.3],len:.05})}
    if(R()<dt*(U.uSnow.value>.4?90:U.uWet.value>.4?0:14)){const a=R()*6.28,r=3+R()*16,x=cam.position.x+Math.sin(a)*r,z=cam.position.z+Math.cos(a)*r;if(U.uSnow.value>.4)fx.add(x,cam.position.y+4+R()*4,z,{ty:2,vx:.8,vy:-1.6,vz:.6,s:.035,T:4,c:[1.1,1.2,1.3]});else if(W.cellAt(x,z)>=0&&!W.ST[W.cellAt(x,z)].gone)fx.add(x,W.landH(x,z)+.4+R()*2.4,z,{ty:2,vx:.5+R()*.6,vy:.12,vz:.4,s:.016,T:3,c:[1.1,.9,.45],a:.8})}
    if(U.uWet.value>.4){this.dr=Math.min(12,(this.dr||0)+dt*(Q.level?300:120));for(;this.dr>=1;this.dr--){const a=R()*6.28,r=1.5+R()*12,x=cam.position.x+Math.sin(a)*r,z=cam.position.z+Math.cos(a)*r;fx.add(x,cam.position.y+5,z,{ty:1,vx:2,vy:-24,vz:1.4,s:.010,s1:.010,T:.3,c:[.42,.5,.6],len:.045})}}}
  // traps, chests and things lying about, placed from the sim's state
  gear(s,dt){const w=this.world,T=U.uT.value,fx=this.fx,cam=this.gfx.cam;for(const t of s.traps){const o=t.o||0,y=t.y+o,i=t.i,off=t.st===9&&(W.ST[t.c].gone||o<-40);const P=w.pc[t.c].P;
      if(t.k==='axe'){if(off){w.hide('axegate',i);w.hide('axeblade',i);continue}w.put('axegate',i,t.x,y,t.z,t.yaw);w.put('axeblade',i,t.x,y+AXE.h,t.z,t.yaw,1,0,axeAng(t,s.t+this.acc))}
      else if(t.k==='spikes'){if(off){w.hide('spikeplate',i);w.hide('spikes',i);continue}t.up=t.up||0;const g=t.st===2?1:t.st===1?.06:0;t.up+=(g-t.up)*Math.min(1,dt*(t.st===2?34:7));w.put('spikeplate',i,t.x,y+.05-(t.st===1?.05:0),t.z);w.put('spikes',i,t.x,y+.06+t.up*1.22,t.z)}
      else if(t.k==='hatch'){if(off){P.z=0;w.hide('hatchrim',i);w.hide('hatchleaf',i*2);w.hide('hatchleaf',i*2+1);continue}t.op=t.op||0;const g=t.st===2?1:t.st===1?.05:0;t.op+=(g-t.op)*Math.min(1,dt*(t.st===2?13:6));w.put('hatchrim',i,t.x,y+.03,t.z);const a=-1.62*t.op;w.put('hatchleaf',i*2,t.x-1.66,y+.10,t.z,0,1,0,a);w.put('hatchleaf',i*2+1,t.x+1.66,y+.10,t.z,Math.PI,1,0,a);P.set(t.x,t.z,t.op>.02?1.64:0,0)}
      else{if(off){w.hide('sling',i);w.hide('slingtop',i);continue}w.put('sling',i,t.x,y,t.z,t.yaw);const q=t.st===2?Math.exp(-t.t*3.2)*Math.cos(t.t*21)*.55:0;w.put('slingtop',i,t.x,y+.44+Math.max(-.12,q),t.z,t.yaw,1,-.16-q*.5)}}
    for(const k of s.kegs){if(k.st===9){w.hide('keg',k.i);continue}const y=k.y+(k.st===2?0:(k.o||0));w.put('keg',k.i,k.x,y,k.z,k.yaw+(k.st===1?Math.sin(T*60)*.05:0),1,k.rx||0);if(k.st>0&&dt>0&&R()<dt*60)fx.sparks(k.x+.15,y+1.4,k.z,2,0,0,[3.4,1.8,.5],.45)}
    let b=0;for(const c of s.chests){const o=c.o||0,i=c.i;if(c.st===9||i>=44||(c.st&&c.t>14)){w.hide('chest',i);w.hide('chestlid',i);continue}const f=c.fallT>0?c.fallT*24:0,y=c.y+o+f,k=c.st?Math.min(1,c.t*5):0,q=c.st?-(1.9*k-.25*Math.exp(-c.t*4)*Math.sin(c.t*26)):0,S=c.g?1.3:1,sn=Math.sin(c.yaw),cs=Math.cos(c.yaw);w.put('chest',i,c.x,y,c.z,c.yaw,S);w.put('chestlid',i,c.x-sn*.36*S,y+.60*S,c.z-cs*.36*S,c.yaw,S,q);
      if(c.g&&!c.st){w.beam(b++,c.x,y,c.z);if(dt>0&&R()<dt*(f?60:9))fx.add(c.x+(R()-.5)*1.6,y+.3+R()*.8,c.z+(R()-.5)*1.6,{ty:2,vy:f?9:1.4,s:f?.35:.07,s1:.01,T:f?.6:1.1,c:[2.6,1.7,.5]})}else if(!c.st&&dt>0&&R()<dt*1.6&&Math.hypot(c.x-cam.position.x,c.z-cam.position.z)<30)fx.add(c.x+(R()-.5),y+.4+R()*.5,c.z+(R()-.5),{ty:2,vy:.5,s:.05,s1:.01,T:1,c:[2.2,1.6,.6]})}for(;b<3;b++)w.beam(b,0,-900,0);
    const n={flask:0,plate:0,quiver:0};for(const m of s.items){const i=n[m.k]++,h=m.t<.45?Math.sin(m.t/.45*Math.PI)*1.1:0;w.put(m.k,i,m.x,m.y+(m.o||0)+.22+h+Math.sin(T*2.6+m.s*6)*.07,m.z,T*1.6+m.s*6,m.k==='flask'?1:1.05);if(dt>0&&R()<dt*3)fx.add(m.x+(R()-.5)*.5,m.y+.3,m.z+(R()-.5)*.5,{ty:2,vy:.9,s:.05,s1:.01,T:.8,c:m.k==='flask'?[2.6,.5,.4]:m.k==='plate'?[.8,1.3,2.4]:[2.2,1.6,.7]})}for(const k in n){const L=w.tp[k].list;for(let i=n[k];i<L.length;i++)w.hide(k,i)}
    // the crown goes to whoever has felled the most
    const u=s.boss&&s.inPlay(s.boss)?s.boss:s.lead,v=u&&!u.isP&&u.st==='alive'?this.view.rows.get(u):null;if(v&&v.s.hy){const H=v.s;w.put('crown',0,H.hx,H.hy+.30*u.scale,H.hz,T*.7,1.15*u.scale)}else w.hide('crown',0);
    // dust runs along the cuts of a piece that is about to go
    if(dt>0)for(let i=0;i<s.cells.length;i++){const c=s.cells[i];if(c.st!==1||c.t<c.due-3.5||R()>dt*16)continue;const C=W.CELLS[i],d=Math.hypot(C.x-cam.position.x,C.z-cam.position.z);if(d>75)continue;const[u0,v0]=R()<.5?[R()<.5?0:1,R()]:[R(),R()<.5?0:1],q=W.at2(C.i,C.j,u0,v0);fx.dust(q[0],W.landH(q[0],q[1]),q[1],2,.9);}}
  event(e){const fx=this.fx,s=this.sim,p=s.p,au=this.au,cam=this.gfx.cam,dist=e.x!==undefined?Math.hypot(e.x-cam.position.x,e.z-cam.position.z):0;au?.ev(e,dist,s);this.ui?.ev(e,s);this.on?.(e);switch(e.t){
    case'hit':if(dist<60){fx.sparks(e.x,e.y,e.z,e.pl?16:5,e.dx||0,e.dz||0);if(e.pl){fx.chips(e.x,e.y,e.z,4,[.45,.46,.5],.8);fx.dust(e.x,e.y-.4,e.z,2,.5)}}break;
    case'kill':if(dist<70){if(e.pl){fx.sparks(e.x,e.y,e.z,22,e.dx,e.dz,undefined,1.25);fx.chips(e.x,e.y,e.z,9,[.5,.5,.55],1.3);fx.chips(e.x,e.y,e.z,4,[.72,.66,.5],1.1)}else fx.sparks(e.x,e.y,e.z,5)}break;
    case'phit':this.shake(e.heavy?.62:e.dead?.42:.30);this.kick-=e.heavy?.030:.012;this.fp.stop=.05;break;
    case'block':if(dist<50)fx.sparks(e.x,e.y,e.z,e.pl?14:6,0,0,[2.6,2.2,1.4]);if(e.pl===1){this.shake(.4);this.fp.bk=.09}if(e.pl===2)this.shake(.3);break;
    case'parry':fx.sparks(e.x,e.y,e.z,34,0,0,[3.4,2.8,1.4],1.5);fx.add(e.x,e.y,e.z,{ty:2,s:1.6,s1:2.6,T:.22,c:[3,2.4,1.2]});this.shake(.55);this.fp.bk=.12;break;
    case'clank':fx.sparks(e.x,e.y,e.z,10);this.shake(.2);break;
    case'loose':this.kick+=.006+.012*e.d;this.roll+=(R()-.5)*.012;this.shake(.05+.12*e.d);break;
    case'whoosh':this.roll+=e.h?.0:(R()-.5)*.02;break;
    case'ouch':this.shake(.5+Math.min(.4,e.d/60));this.roll+=(R()<.5?-1:1)*.05;break;
    case'gbreak':this.shake(.8);break;
    case'slam':fx.boom(e.x,e.y,e.z,e.r);if(dist<16)this.shake(.8*(1-dist/18));break;
    case'pslam':fx.boom(e.x,e.y,e.z,e.r);this.shake(.75);break;
    case'stomp':fx.ring(e.x,e.z,e.boss?4.5:4,.4,[.9,.75,.5],.5,.6);fx.dust(e.x,e.y,e.z,7,1.6);if(dist<14)this.shake(e.boss?.6*(1-dist/16):.42);break;
    case'kick':fx.sparks(e.x,e.y,e.z,8);fx.dust(e.x,e.y-.6,e.z,6,.9);this.shake(.5);break;
    case'thud':if(dist<60)fx.dust(e.x,e.y,e.z,7,.9*e.s);break;
    case'horn':for(let i=0;i<3;i++)fx.ring(e.x,e.z,e.storm?11.5-i*3:8-i*2.4,1.6+i*.35,[2.2,1.5,.45],.16,1.1);break;
    case'land':if(e.big)fx.boom(e.x,e.y+.3,e.z,4.2,[1.4,1.1,.7]);fx.ring(e.x,e.z,3.6,.45,[1.1,.9,.6],.5,.9);fx.dust(e.x,e.y,e.z,10,1.2);if(dist<18)this.shake(.4*(1-dist/20));break;
    case'pland':fx.boom(e.x,e.y,e.z,e.r,[2.0,1.5,.8]);fx.ring(e.x,e.z,e.r*2,.9,[.5,.7,1.5],.25,.8);fx.sparks(e.x,e.y+.3,e.z,20,0,0,undefined,1.6);this.shake(1.1);this.cy=1.05;this.pit=-.0;this.gfx.fx.uFlash.value=.12;this.landed=1;break;
    case'plaunch':this.armV[e.arm]=15;this.shake(.7);break;
    case'fling':{this.armV[e.arm]=15;if(dist<60)fx.dust(e.x,e.y-4,e.z,8,1.2);break}
    case'pfoot':if(e.land){this.cy=Math.min(.35,Math.abs(e.v||0)*.022);this.landed=1;fx.dust(p.x,p.y,p.z,4,.7)}else if(p.run)fx.dust(p.x,p.y,p.z,2,.45);break;
    case'titan':fx.boom(e.x,e.y,e.z,7,[2.4,1.7,.6]);for(let i=0;i<40;i++){const a=R()*6.28,r=1+R()*2.5;fx.add(e.x+Math.sin(a)*r,e.y+R()*3,e.z+Math.cos(a)*r,{ty:2,vy:3+R()*6,s:.12,s1:.02,T:.8+R()*.7,c:[2.6,1.7,.5]})}this.gfx.fx.uFlash.value=.35;this.shake(1.1);break;
    case'break':{const C=W.CELLS[e.i],n=Q.level?26:12;for(let k=0;k<n;k++){const a=k/n,[u0,v0]=a<.25?[a*4,0]:a<.5?[1,a*4-1]:a<.75?[a*4-2,1]:[0,a*4-3],q=W.at2(C.i,C.j,u0,v0);fx.dust(q[0],W.landH(q[0],q[1]),q[1],2,1.8);if(dist<60)fx.chips(q[0],W.landH(q[0],q[1])+.2,q[1],2,[.34,.27,.18],1.2)}if(dist<30)this.shake(1-dist/34);break}
    case'sunk':for(let k=0;k<(Q.level?14:7);k++){const a=R()*6.28,r=R()*9;fx.add(e.x+Math.sin(a)*r,-34+R()*3,e.z+Math.cos(a)*r,{vx:Math.sin(a)*4,vy:3+R()*4,vz:Math.cos(a)*4,k:1.2,s:4,s1:10,T:1.8+R(),c:[1.2,1.2,1.25],a:.5})}break;
    case'click':if(dist<30)fx.dust(e.x,e.y,e.z,3,.5);break;
    case'spikes':if(dist<60){fx.sparks(e.x,e.y+.4,e.z,8);fx.dust(e.x,e.y,e.z,5,.8)}break;
    case'hatch':case'shut':if(dist<60)fx.dust(e.x,e.y,e.z,6,.9);break;
    case'snare':fx.sparks(e.x,e.y,e.z,14);if(dist<14)this.shake(.4);break;
    case'sling':fx.ring(e.x,e.z,3,.4,[1.6,1.2,.5],.4,.9);fx.dust(e.x,e.y,e.z,10,1.2);if(e.pl){this.shake(.7);this.gfx.fx.uFlash.value=.06}break;
    case'fuse':fx.sparks(e.x,e.y+1.4,e.z,8,0,0,[3.4,1.8,.5],.7);break;
    case'blast':fx.boom(e.x,e.y+.2,e.z,e.r*1.25,[2.6,1.4,.4]);for(let k=0;k<(Q.level?30:14);k++){const a=R()*6.28,r=R()*1.6,v=3+R()*7;fx.add(e.x+Math.sin(a)*r,e.y+.4+R()*1.6,e.z+Math.cos(a)*r,{ty:4,vx:Math.sin(a)*v,vy:2+R()*7,vz:Math.cos(a)*v,k:2.6,s:.8+R()*.6,s1:.2,T:.45+R()*.4,c:[1.6,1,1],w:2})}fx.add(e.x,e.y+1,e.z,{ty:2,s:5,s1:8,T:.18,c:[4,2.4,1]});if(dist<26)this.shake(1.15*(1-dist/30));break;
    case'chest':if(dist<40){fx.sparks(e.x,e.y+.8,e.z,e.g?26:12,0,0,[2.8,2.0,.7],e.g?1.3:.9);if(e.g)fx.ring(e.x,e.z,5,.8,[2.4,1.7,.5],.3,1)}break;
    case'loot':if(e.w){this.fp.weapon(e.k,WEAP[e.k].head,WLEN[e.k]);this.fp.dip=.34}break;
    case'take':break;
    case'gift':break;
    case'giftland':fx.boom(e.x,e.y,e.z,4,[2.4,1.7,.5]);if(dist<16)this.shake(.6*(1-dist/18));break;
    case'fallen':if(dist<50)fx.dust(e.x,e.y,e.z,3,.6);break;
    case'sunder':this.shake(1);fx.ring(e.x,e.z,13,1.4,[2.6,.9,.2],.2,1.1);break;
    case'duel':this.gfx.fx.uFlash.value=.10;fx.ring(e.x,e.z,6,1.1,[2.2,1.5,.45],.3,1);break;
    case'bossdie':fx.boom(e.x,Math.max(e.y,-30),e.z,6,[2.4,1.6,.6]);this.shake(1.2);break;
        case'stick':if(dist<(e.pl?50:25))fx.dust(e.x,e.y,e.z,e.pl?3:2,e.pl?.55:.3);break}}
}
