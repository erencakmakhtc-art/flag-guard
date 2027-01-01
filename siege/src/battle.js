// One siege on screen: runs the sim, moves the camera and the castle's moving parts, turns sim events into light, dust and sound.
import {T,U,Q,setSky,WEATHER,LIGHT} from './gfx.js';import {Sim,newInput,DT,adiff,ROPES,UK,zone,FIRE2,GZ} from './sim.js';import * as W from './terrain.js';import {dress,SPOTS,padY} from './castle.js';import {Dragon,DCOL} from './dragon.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,R=Math.random,PI=Math.PI;const TC=[[.35,.65,1.6],[1.6,.4,.28]],{DYN,C,WK,FIRE}=W;
const GOLD=[1.9,1.25,.3],GREY=[.55,.52,.46],BLUE=[.4,.8,1.9];
export class Battle{
  constructor(S,o){Object.assign(this,S);this.o=o;this.sim=new Sim(o);this.I=newInput();this.acc=0;this.time=0;this.sh=0;this.kick=0;this.roll=0;this.cy=0;this.fov=72;this.view.reset();this.pit=0;this.dy=this.dp=0;this.ly=this.I.yaw;this.lp=this.I.pitch;this.fp.reset();this.fp.weapon(o.player?.weapon||'sword',this.sim.p.w.head,o.wlen||.95);this.simDt=Q.level===0?1/45:DT;
    this.wth=WEATHER[o.weather||0];this.sq=[];this.sky=[this.wth[0],this.wth[0]];this.st=1;this.sT=1;setSky(...this.sky,1);
    this.fires=W.PLACE.filter(p=>p.k==='brazier').map(p=>({x:p.x,y:p.y+1.15*p.s,z:p.z,s:p.s,L:{x:p.x,y:p.y+1.9*p.s,z:p.z,r:p.foe?11:9.5,c:p.foe?[2.3,.8,.22]:[2.2,1.15,.42],p:p.lamp?1:.8}}));this.beac={x:FIRE.x,y:C.h+5.5,z:FIRE.z,r:19,c:[3.2,1.6,.55],p:2.2};this.beac2={x:FIRE2.x,y:C.h+5.5,z:FIRE2.z,r:19,c:[3.2,1.2,.35],p:2};
    this.dv=new Map();this.rs=new Map();this.leafA=1;this.heroA=0;this.heroV=0;this.mstone=[];this.dir=1;for(const k in DYN)for(const p of[DYN[k]].flat(3))if(p&&p.it){p.sy=1}
    this.dragons?.clear();for(const p of[...DYN.ram,...DYN.ramlog,...DYN.stower,...DYN.bridge,...DYN.ecata,...DYN.earm,...DYN.ladder,...DYN.keg,...DYN.stone,...DYN.std])this.world.show(p,false);dress(this.world,this.sim)}
  // only what happens to the player, or close by, moves the eye
  shake(a){a*=.6;this.sh=Math.min(1.2,Math.max(this.sh,a))}
  // the sky moves through a queue of [from, to, seconds]
  skies(dt){this.sT+=dt;const q=this.sky,d=q[2]||.01,k=cl(this.sT/d,0,1);setSky(q[0],q[1],k*k*(3-2*k));if(k>=1&&this.sq.length){this.sky=this.sq.shift();this.sT=0}}
  goSky(...L){this.sq=L;if(this.sT<(this.sky[2]||0))this.sT=this.sky[2]}
  get dark(){return U.uSunC.value.r}
  update(rd){rd=Math.min(rd,.1);this.time+=rd;const s=this.sim,p=s.p;U.uT.value+=rd;let ts=1;if(s.slow>0){s.slow-=rd;ts=.32}if(s.hitstop>0){s.hitstop-=rd;ts*=.06}if(this.pause)ts=0;this.dy=this.I.yaw-this.ly;this.dp=this.I.pitch-this.lp;if(this.shot>0){this.shot-=rd*(ts>0?1:0);const I=this.I;I.mx=I.mz=0;I.atk=I.block=false;I.tap=0}const h=this.simDt;this.acc+=rd*ts;let n=0;while(this.acc>=h&&n<4){this.hook?.(s,this.I,h);s.step(h,this.I);this.acc-=h;n++;if(s.ev.length){for(const e of s.ev.splice(0))this.event(e)}}if(n===4)this.acc=0;const al=this.acc/h;this.al=al;if(Math.abs(this.I.yaw-this.ly-this.dy)>.01)this.dy=0;this.ly=this.I.yaw;this.lp=this.I.pitch;
    if(ts>0)this.skies(rd);
    if(0){if(!this.me){this.me=true;this.orb=this.I.yaw+PI*.8;this.camD=4.8;p.cheer=1;p.titan=0;p.grow=0}this.orb+=rd*.22;this.I.mx=this.I.mz=0}
    this.camera(rd*(ts>0?Math.max(ts,.5):0),al,rd);const cam=this.gfx.cam;const foc=s.phase==='day'&&!this.o.menu?new T.Vector3(0,0,8):this.shot>0?new T.Vector3(cam.position.x*.5,0,cam.position.z-30):new T.Vector3(cam.position.x+Math.sin(p.yaw)*18,0,cam.position.z+Math.cos(p.yaw)*18);foc.y=W.landH(foc.x,foc.z);this.foc=foc;
    this.view.draw(s,al,rd*ts,cam,foc,this.me);this.fp.update(rd*Math.max(ts,.12),s,cam,this.I,{show:!this.me&&p.st!=='cata'&&p.st!=='rope'&&!this.free&&!p.bal&&!(this.shot>0)&&s.phase!=='day',dyaw:this.dy,dpitch:this.dp,land:this.landed});this.landed=0;
    this.fx.arrowsFrom(s.arrows,ts>0,cam.position);this.fx.aim(p.st==='cata'&&!!p.aim&&!s.over,p,p.aim,ts>0);const ps=this.world.push;ps[0].set(p.x,p.z,p.titan>0?3.2:1.0,p.st==='ground'?1:0);let i=1;for(const u of s.units){if(i>5)break;if(u.isP||u.st==='wait')continue;if(Math.hypot(u.x-cam.position.x,u.z-cam.position.z)<9)ps[i++].set(u.x,u.z,u.boss?3:.95,.8)}for(;i<6;i++)ps[i].w=0;
    this.parts(rd*ts,al);this.wyrms(rd*ts,al,cam);this.ambient(rd*ts,cam);this.rings();this.world.update(cam,rd*ts,foc);this.fx.update(rd*ts,cam);
    const f=this.gfx.fx;f.uHurt.value=cl(Math.max((1-p.hp/p.mhp-.45)*1.5*(p.st==='ground'?1:0)*(.92+.08*Math.sin(this.time*4)),.42*(1-p.hurtT*2.6)),0,1);if(p.st==='dead')f.uHurt.value=.8;f.uSatu.value+=((p.st==='dead'?.25:1)-f.uSatu.value)*Math.min(1,rd*5);const spd=p.st==='fly'?cl(Math.hypot(p.vx,p.vy,p.vz)/45,0,1)*1.1:p.run?.22:0;f.uSpeed.value+=(spd-f.uSpeed.value)*Math.min(1,rd*5);f.uFlash.value=Math.max(0,f.uFlash.value-rd*2.2);f.uTitan.value+=((p.titan>0?.5+.2*Math.sin(this.time*5):0)-f.uTitan.value)*Math.min(1,rd*4);
    if(this.au&&ts>0)this.au.frame(s,this,rd);if(this.ui)this.ui.frame(s,this,rd)}
  // a camera behind someone comes closer rather than go through a wall, a trunk or the ground
  back(x,y,z,yaw,pit,d){const ux=-Math.sin(yaw)*Math.cos(pit),uy=-Math.sin(pit),uz=-Math.cos(yaw)*Math.cos(pit);let m=.6;for(;m<d;m+=.25){const X=x+ux*m,Y=y+uy*m,Z=z+uz*m;if(this.sim.wallAt(X,Y-.3,Z)||Y<W.floorAt(X,Z,Y+.2)+.35)break;let hit=false;for(const k of W.COL)if(k.r&&Math.abs(k.x-X)<k.r+.5&&Math.abs(k.z-Z)<k.r+.5&&Y<(k.top??99)+.3&&Math.hypot(k.x-X,k.z-Z)<k.r+.45){hit=true;break}if(hit)break}return Math.max(.8,m-.25)}
  camera(dt,al,rd){const s=this.sim,p=s.p,c=this.gfx.cam;this.sh=Math.max(0,this.sh-rd*2.4);const q=this.sh*this.sh,t=this.time*31;let ox=Math.sin(t*1.13)*q*.05,oy=Math.sin(t*1.71+2)*q*.05,rl=Math.sin(t*1.37+1)*q*.05;this.kick+=(0-this.kick)*Math.min(1,rd*11);this.roll+=(0-this.roll)*Math.min(1,rd*8);
    const x=p.px+(p.x-p.px)*al,y=p.py+(p.y-p.py)*al,z=p.pz+(p.z-p.pz)*al;let fov=this.base||72;if(this.gfx.w<this.gfx.h)fov=84;
    let yaw=this.I.yaw,pit=this.I.pitch;
    if(this.view3!=null){/* the start screen looks at the castle from the field, with the castle in the free half of the picture */const w=this.gfx.w>this.gfx.h,A=.50+Math.sin(this.view3*.07)*.16,D=w?66:84;c.position.set(Math.sin(A)*D,20+Math.sin(this.view3*.11)*1.2,Math.cos(A)*D+4);c.fov=w?42:56;c.rotation.order='YXZ';c.rotation.set(w?-.045:-.10,A+(w?.22:0),0);this.look(c);return}
    // by day the lord looks down on his castle
    if(s.phase==='day'&&!this.o.menu){const k=this.dayT=(this.dayT||0)+rd,e=1-Math.exp(-k*2.2),A=.16*Math.sin(k*.16)-.30*(1-e),as=this.gfx.w/this.gfx.h,D=(as<1.9?62:56)+22*(1-e),el=.66+.12*(1-e);c.position.set(Math.sin(A)*Math.cos(el)*D,C.h+Math.sin(el)*D,3+Math.cos(A)*Math.cos(el)*D);c.fov=this.fov=46;c.rotation.order='YXZ';c.rotation.set(-el-.035,A,0);this.look(c);return}this.dayT=0;
    // the battle begins with one look from their wall across the field at ours
    if(this.shot>0){const k=1-this.shot/this.shotT,X=-20+3.5*k,Z=100-3*k;c.position.set(X,WK+6.2-1.2*k,Z);c.fov=this.fov=46;c.rotation.order='YXZ';c.rotation.set(-.125,Math.atan2(X-3,Z-21),0);this.look(c);return}
    // the battle ends where it was decided: at the fire that went out
    if(s.over&&!this.o.menu&&s.over.t>.35){const F=s.over.win?FIRE2:FIRE,a=this.la=(this.la??(s.over.win?PI-.5:Math.atan2(x-F.x,z-F.z)))+rd*.12,D=s.over.win?15:11.5;this.free=true;p.titan=0;p.grow=0;c.position.set(F.x+Math.sin(a)*D+ox*4,C.h+5.4+(s.over.win?1.4:0),F.z+Math.cos(a)*D);c.fov=this.fov=60;c.rotation.order='YXZ';c.rotation.set(-.20+oy,a,0);this.look(c);return}
    if(this.me){const o=this.orb;let d=this.camD||5.5;if(o!==undefined){yaw=o;pit=-.12;const m=this.back(x,y+1.5,z,yaw,pit,d);this.od=this.od===undefined?m:this.od+(m-this.od)*Math.min(1,rd*(m<this.od?9:2));d=this.od}c.position.set(x-Math.sin(yaw)*Math.cos(pit)*d,y+1.5*p.scale-Math.sin(pit)*d,z-Math.cos(yaw)*Math.cos(pit)*d)}
    else if(p.bal){const cp=Math.cos(pit);c.position.set(-Math.sin(yaw)*cp*1.55,WK+2.42-Math.sin(pit)*1.3,C.d-.1-Math.cos(yaw)*cp*1.55);fov=66}
    else if(p.st==='cata')c.position.set(x-Math.sin(yaw)*2.0,y+1.75,z-Math.cos(yaw)*2.0);
    else if(p.st==='launch'){const k=cl(p.lt/.16,0,1),f=p.fly;c.position.set(x-Math.sin(yaw)*2*(1-k)+(f.x0-x)*k,y+1.8+(f.y0-y-.2)*k,z-Math.cos(yaw)*2*(1-k)+(f.z0-z)*k);fov+=k*14}
    else if(p.st==='dead'){const k=cl(p.dead/1.0,0,1),D=k*2.5+Math.max(0,p.dead-1.2)*1.6;pit=pit*(1-k)-.35*k;const m=Math.min(D,this.back(x,y+1.2,z,yaw,pit,Math.max(D,1)));c.position.set(x-Math.sin(yaw)*Math.cos(pit)*m,y+1.65-k*.6-Math.sin(pit)*m,z-Math.cos(yaw)*Math.cos(pit)*m)}
    else if(p.st==='rope'){const r=p.rp;c.position.set(x+r.nx*.75,y+1.6,z+r.nz*.75)}
    else{const g=p.grow||0,eye=1.66+4.6*g;let by=0,bx=0;if(p.grounded&&p.st==='ground'&&p.spd>.8){const ph=this.fp.ph||0,a=(p.run?.050:.026)*(1+g*3);by=-Math.abs(Math.sin(ph))*a+a*.5;bx=Math.cos(ph)*a*.5}this.cy+=(0-this.cy)*Math.min(1,rd*9);this.pit+=(0-this.pit)*Math.min(1,rd*9);c.position.set(x+Math.cos(yaw)*bx,y+eye+by-this.cy,z-Math.sin(yaw)*bx);if(p.st==='fly')fov+=16;else if(p.run)fov+=7;if(p.draw>.02)fov-=18*p.draw*p.draw*(3-2*p.draw);if(g>.02)fov+=6*g;rl+=(-(this.I.mx||0)*.012)}
    this.fov+=(fov-this.fov)*Math.min(1,rd*8);c.fov=this.fov;c.rotation.order='YXZ';c.rotation.set(cl(pit+this.kick+oy-this.pit,-1.5,1.5),yaw+PI+ox,rl+this.roll);this.look(c)}
  look(c){c.updateProjectionMatrix();c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert()}
  // whatever is new grows out of the ground
  rise(p){this.rs.set(p,this.rs.size*.05);p.sy=.02;this.world.put(p)}
  place(p,x,y,z,yaw,o){p.x=x;p.y=y;p.z=z;p.yaw=yaw;p.rx=o?.rx||0;p.rz=o?.rz||0;if(o?.s)p.s=o.s;this.world.show(p,true);this.world.put(p)}
  parts(dt,al){const s=this.sim,w=this.world,L=(u,k)=>u['p'+k]+(u[k]-u['p'+k])*al;dress(w,s,this.o.menu||this.time<.2?null:p=>this.rise(p));
    for(const[p,t]of this.rs){const n=t+dt;this.rs.set(p,n);const k=cl((n-.05)/.62,0,1),e=1-Math.pow(1-k,3)*Math.cos(k*7)*(1-k*.15);p.sy=Math.max(.02,k>=1?1:e);w.put(p);if(k>=1)this.rs.delete(p)}
    // the leaves of both gates stand open
    this.leaf2(dt,s);const go=1;this.leafA+=((go===3?1:go)-this.leafA)*Math.min(1,dt*(go?(s.phase==='night'?5:1.6):3.4));DYN.leaf.forEach((p,i)=>{const q=i?1:-1;if(go===3){if(!p.dn){p.dn=1;p.rx=-1.5;p.y=C.h+.22;p.x=q*1.5;p.z=C.d-3.0+i*.7;p.yaw=(q>0?PI:0)+q*.35;w.put(p)}return}if(p.dn){p.dn=0;p.rx=0;p.y=C.h;p.x=q*2.48;p.z=C.d-.35;p.la=undefined}const a=this.leafA+s.gate.sh*.03*Math.sin(this.time*60);if(p.la===undefined||Math.abs(p.la-a)>.0005){p.la=a;p.yaw=(q>0?PI:0)+(q>0?-1:1)*a*1.45*-1;w.put(p)}});
    for(let i=0;i<s.segs.length;i++){const q=s.segs[i],p=DYN.seg[i].w;if(q.sh>0||p.jit){const k=q.sh>0?Math.sin(this.time*70+i)*.035*q.sh:0,g=W.SEGS[i];p.x=g.x+g.nx*k;p.z=g.z+g.nz*k;p.jit=q.sh>0;w.put(p)}}
    // the hero's catapult and the castle's own
    const pl=s.p,at=pl.st==='cata'||pl.st==='launch';if(this.heroV>0){this.heroA+=this.heroV*dt;if(this.heroA>1.9){this.heroA=1.9;this.heroV=-.6}}else if(this.heroV<0){this.heroA=Math.max(0,this.heroA+this.heroV*dt);if(!this.heroA)this.heroV=0}const hy=at?pl.yaw:DYN.hero.yaw;if(at||this.heroV||DYN.heroArm.la!==this.heroA){DYN.heroArm.la=this.heroA;DYN.hero.yaw=hy;w.put(DYN.hero);const q=DYN.heroArm;q.yaw=hy;q.rx=this.heroA;w.put(q)}
    if(!DYN.mango.hid){const c=s.guns.cat;DYN.mango.yaw=c.yaw;DYN.mangoArm.yaw=c.yaw;DYN.mangoArm.rx=c.arm;if(!this.rs.has(DYN.mango)){w.put(DYN.mango);w.put(DYN.mangoArm)}}
    DYN.ballista.forEach(([a,b],i)=>{if(b.hid)return;const g=s.guns.bal[i];b.yaw=g.yaw;b.rx=-g.p;if(!this.rs.has(b))w.put(b)});
    {const g=s.bal,A=DYN.gbow[1],r=Math.max(0,(g.cd-.75)/.3);A.yaw=g.yaw;A.rx=-g.p;A.x=-Math.sin(g.yaw)*r*.22;A.z=C.d-.1-Math.cos(g.yaw)*r*.22;w.put(A)}
    // the enemy's engines
    let nr=0,nt=0,nc=0,nk=0;for(const u of s.units){if(u.kind<4||u.st==='wait'){continue}const x=L(u,'x'),z=L(u,'z'),dk=u.st==='dead'?u.dead:0,y=L(u,'y')-dk*dk*.25,tl=Math.min(.5,dk*.8),j=u.flash>.3?Math.sin(this.time*80)*.03:0,sn=Math.sin(u.yaw),cs=Math.cos(u.yaw);
      if(u.kind===4&&nr<2){DYN.ram[nr].team=u.team;this.place(DYN.ram[nr],x,y,z,u.yaw,{rz:tl*.5+j,rx:-tl*.3});const t=u.swing>0?1.1-u.swing:0,o=u.swing>0?(t<.45?-1.1*Math.sin(t/.45*1.57):t<.68?-1.1+2.3*(t-.45)/.23:1.2-1.2*(t-.68)/.42):0;this.place(DYN.ramlog[nr],x+sn*o,y+1.6+Math.abs(o)*.12,z+cs*o,u.yaw,{rz:tl*.5});nr++}
      else if(u.kind===5&&nt<3){this.place(DYN.stower[nt],x,y,z,u.yaw,{rz:tl*1.2+j*.4});const b=DYN.bridge[nt],a=-1.5*(1-(u.dock||0))**2;this.place(b,x+sn*2.2,y+(WK-C.h)+.35+0*a,z+cs*2.2,u.yaw,{rx:a,rz:tl*1.2});nt++}
      else if(u.kind===6&&nc<3){this.place(DYN.ecata[nc],x,y,z,u.yaw,{rz:tl+j});this.place(DYN.earm[nc],x,y+1.35,z,u.yaw,{rx:u.arm||0,rz:tl});nc++}}
    for(;nr<2;nr++){w.show(DYN.ram[nr],0);w.show(DYN.ramlog[nr],0)}for(;nt<3;nt++){w.show(DYN.stower[nt],0);w.show(DYN.bridge[nt],0)}for(;nc<3;nc++){w.show(DYN.ecata[nc],0);w.show(DYN.earm[nc],0)}
    let nl=0;for(const l of s.lad){if(l.tower||nl>11)continue;const p=DYN.ladder[nl++],lean=Math.atan2(hyp(l.foot[0]-l.top[0],l.foot[1]-l.top[1]),WK+.9-l.fy);if(l.st==='carry')this.place(p,l.x-Math.sin(l.cy)*l.len*.5,l.y,l.z-Math.cos(l.cy)*l.len*.5,l.cy,{rx:PI/2});
      else if(l.st==='rise'){const k=cl(l.t/.9,0,1),e=k*k*(3-2*k);this.place(p,l.foot[0],l.fy+.05,l.foot[1],l.yaw,{rx:-(1.45-(1.45+lean)*e)})}else if(l.st==='fall'){const k=l.drop?1:cl(l.t/1.15,0,1),sk=l.t>1.8?(l.t-1.8)*.5:0;this.place(p,l.drop?l.x:l.foot[0],(l.drop?W.groundH(l.x,l.z)+.1:l.fy+.05)-sk,l.drop?l.z:l.foot[1],l.drop?(l.cy||0):l.yaw,{rx:l.drop?PI/2:lean-(lean+1.5)*k*k})}else this.place(p,l.foot[0],l.fy+.05,l.foot[1],l.yaw,{rx:lean})}for(;nl<12;nl++)w.show(DYN.ladder[nl],0);
    for(const u of s.units)if(u.role==='bomb'&&u.st==='alive'&&nk<10){const y=L(u,'y')+1.62;this.place(DYN.keg[nk++],L(u,'x')-Math.sin(u.yaw)*.18,y,L(u,'z')-Math.cos(u.yaw)*.18,u.yaw,{rz:PI/2,rx:0});if(R()<dt*40)this.fx.add(L(u,'x'),y+.25,L(u,'z'),{ty:1,vx:R()*2-1,vy:1+R()*2,vz:R()*2-1,g:6,s:.012,T:.3,c:[3,1.6,.5],len:.05})}for(const k of s.kegs)if(nk<10)this.place(DYN.keg[nk++],k.x,k.y+.02,k.z,k.x,{rz:0,rx:0});for(;nk<10;nk++)w.show(DYN.keg[nk],0);
    let ns=0;for(const q of s.stones){if(ns>9)break;q.a=(q.a||0)+dt*5;this.place(DYN.stone[ns++],q.x,q.y-.35,q.z,q.a,{rx:q.a*1.3,s:.62});if(R()<dt*22)this.fx.add(q.x,q.y,q.z,{ty:0,s:.3,s1:.9,T:.7,c:[.4,.36,.3],a:.25})}for(;ns<10;ns++)w.show(DYN.stone[ns],0)}
  leaf2(dt,s){const w=this.world,b=0;DYN.leaf2.forEach((p,i)=>{const q=i?1:-1;if(b){if(!p.dn){p.dn=1;p.rx=-1.5;p.y=C.h+.22;p.x=-q*1.5;p.z=W.E-C.d+3-i*.7;p.yaw=(q>0?PI:0)+q*.35+PI;w.put(p)}return}if(p.dn){p.dn=0;p.rx=0;p.y=C.h;p.x=-q*2.48;p.z=W.E-C.d+.35;p.la=undefined}const a=1;if(p.la===undefined||Math.abs(p.la-a)>.0005){p.la=a;p.yaw=(q>0?PI:0)+PI+(q>0?1:-1)*a*1.45;w.put(p)}})}
  // dragons: the drawn body follows the sim's chest and heading
  wyrms(dt,al,cam){const s=this.sim,D=this.dragons;if(!D)return;const f=new T.Vector3(),seen=new Set();for(const d of s.drag){let v=this.dv.get(d);seen.add(d);const F=s.dfwd(d);f.set(...F);const x=d.px+(d.x-d.px)*al,y=d.py+(d.y-d.py)*al,z=d.pz+(d.z-d.pz)*al,hd=3.1*d.sc;
      if(!v){v=new Dragon(d.kind,d.sc,DCOL[d.col]||DCOL.ember,{lava:d.kind==='king'?.55:0});v.place(new T.Vector3(x+F[0]*hd,y+F[1]*hd,z+F[2]*hd),f);D.add(v);this.dv.set(d,v)}
      v.p.set(x+F[0]*hd,y+F[1]*hd,z+F[2]*hd);const gr=d.st==='perch'||d.st==='down',bt=d.bite>0?Math.sin(cl(1-d.bite/.85,0,1)*PI):0;if(d.st==='perch'){v.p.y+=.55*d.sc-bt*.95*d.sc;v.p.x+=F[0]*bt*.7*d.sc;v.p.z+=F[2]*bt*.7*d.sc}v.f.lerp(f,Math.min(1,dt*10)).normalize();const r=d.roll||0;v.u.set(Math.cos(d.yaw)*Math.sin(r),Math.cos(r),-Math.sin(d.yaw)*Math.sin(r));v.step(dt,d.eff,d.dive);v.jaw=d.jaw;v.glow=d.breath>0?1:d.st==='run'&&d.wn&&!d.pas?.6:0;v.flash=d.flash;v.burn=d.ash||0;
      if(gr)for(let i=7;i<v.n.length;i++){const q=v.n[i],g=W.floorAt(q.x,q.z,d.y)+.42*d.sc*(1-(i-7)/16);q.y+=(g-q.y)*Math.min(1,dt*6)}
      // fire out of the mouth
      if(d.breath>0&&d.aim&&dt>0){const m=v.mouth(new T.Vector3,1.35),n=Q.level?2:1;for(let i=0;i<n;i++){const t=.42+R()*.12,j=1.1;this.fx.add(m.x,m.y,m.z,{ty:4,vx:(d.aim[0]-m.x)/t+(R()-.5)*j*2,vy:(d.aim[1]+.4-m.y)/t+(R()-.5)*j,vz:(d.aim[2]-m.z)/t+(R()-.5)*j*2,s:.35*d.sc*.6,s1:1.7+d.sc*.3,T:t,c:[1,1,0],w:R()*4-2})}}
      if(d.st==='fall'&&R()<dt*30)this.fx.add(x,y,z,{ty:0,s:.8,s1:2.6,T:1.2,c:[.10,.09,.09],a:.5});if(d.burnT>0&&R()<dt*20)this.fx.add(x+(R()-.5)*d.sc*2,y,z+(R()-.5)*d.sc*2,{ty:4,vy:2,s:.6,s1:.2,T:.5,c:[1,1,1]})}
    for(const[d,v]of this.dv)if(!seen.has(d)){D.del(v);this.dv.delete(d)}D.flush(cam)}
  // gold rings where something can be built, a blue one at the hero's catapult and where the ropes hang
  rings(){const s=this.sim,L=[],b=.8+.2*Math.sin(this.time*3.2);if(!this.o.menu&&!s.over){if(s.phase==='day'&&this.sel){const q=this.sel;L.push({x:q.x,y:padY(q)+.06,z:q.z,r:q.r,k:0,c:GOLD.map(v=>v*1.3*b),a:.95})}
      const h=DYN.hero;if(s.phase==='night'&&s.p.st==='ground'&&!s.p.bal&&s.p.y>WK-1)L.push({x:0,y:WK+.09,z:C.d-.1,r:1.45,k:0,c:BLUE.map(v=>v*(s.balN?1.5:.75*b)),a:.85});if(s.p.st==='ground'&&(s.cataN||s.phase==='night'))L.push({x:h.x,y:C.h+.07,z:h.z,r:2.75,k:0,c:BLUE.map(v=>v*(s.cataN?1.4:.7*b)),a:.8});
      if(zone(s.p)===0&&s.phase==='night')for(const r of ROPES)L.push({x:r.x+r.nx*.5,y:W.groundH(r.x,r.z)+.08,z:r.z+r.nz*.5,r:1.05,k:0,c:BLUE.map(v=>v*b),a:.9})}this.world.setMarks(L)}
  flameAt(x,y,z,s,dt,n=26,k=1){if(R()<dt*n)this.fx.add(x+(R()-.5)*.45*s,y,z+(R()-.5)*.45*s,{ty:4,vy:(1.4+R())*Math.sqrt(s),s:.36*s,s1:.12*s,T:.5+R()*.4,c:[k<1?1:k,1,k<1?0:1],w:1})}
  ambient(dt,cam){const fx=this.fx,s=this.sim,X=cam.position.x,Z=cam.position.z,dk=s.phase==='night'||this.sky[1]==='night',lamps=[],near=Q.level?80:55;
    for(const f of this.fires){const d=Math.hypot(f.x-X,f.z-Z);if(d<near)this.flameAt(f.x,f.y,f.z,(f.s<1?.78:.95)*f.s,dt,d<40?26:14);if(d<40&&R()<dt*3)fx.add(f.x,f.y+.35,f.z,{ty:1,vx:R()-.5,vy:1.5+R(),vz:R()-.5,g:-.6,s:.010,T:1.4,c:[2.4,1.1,.3],len:.05});if(d<120)lamps.push(f.L)}
    // the great fire shows how the castle is doing
    this.beacons(s,dt||.016);const k=s.fire.hp/s.fire.mhp,fs=.55+1.35*k,bf=.95+.03*Math.sin(this.time*5)+.02*Math.sin(this.time*8.3);if(k>0){for(let i=0;i<3;i++)this.flameAt(FIRE.x+(R()-.5)*1.1*fs,C.h+4.15+R()*.5,FIRE.z+(R()-.5)*1.1*fs,1.5*fs,dt,20);if(R()<dt*9)fx.add(FIRE.x+(R()-.5),C.h+4.9,FIRE.z+(R()-.5),{ty:1,vx:(R()-.5)*2,vy:3+R()*3,vz:(R()-.5)*2,g:-.4,s:.014,T:2.2,c:[2.6,1.2,.3],len:.06});if(R()<dt*2.4)fx.add(FIRE.x,C.h+6.9,FIRE.z,{ty:0,vx:1,vy:2.4,vz:.5,s:.8,s1:3.2,T:3,c:[.16,.15,.15],a:.28})}else if(R()<dt*8)fx.add(FIRE.x+(R()-.5)*2,C.h+3,FIRE.z+(R()-.5)*2,{ty:0,vy:2,s:.7,s1:3,T:2.6,c:[.09,.08,.08],a:.5});
    {const k=s.fire2.hp/s.fire2.mhp,fs=.55+1.35*k,near=Math.hypot(FIRE2.x-X,FIRE2.z-Z)<150;if(k>0){if(near)for(let i=0;i<3;i++)this.flameAt(FIRE2.x+(R()-.5)*1.1*fs,C.h+4.15+R()*.5,FIRE2.z+(R()-.5)*1.1*fs,1.7*fs,dt,18);if(R()<dt*2.4)fx.add(FIRE2.x,C.h+6.9,FIRE2.z,{ty:0,vx:1,vy:2.4,vz:.5,s:.8,s1:3.4,T:3,c:[.16,.13,.12],a:.3});this.beac2.r=13+9*fs;this.beac2.c=[2.8*fs*bf,1.05*fs*bf,.3*fs*bf];lamps.push(this.beac2)}else if(R()<dt*12)fx.add(FIRE2.x+(R()-.5)*2,C.h+3,FIRE2.z+(R()-.5)*2,{ty:0,vy:2.4,s:.8,s1:3.4,T:2.8,c:[.09,.08,.08],a:.55})}
    this.beac.r=13+9*fs;this.beac.c=[2.6*fs*bf,1.3*fs*bf,.45*fs*bf];lamps.push(this.beac);
    for(const b of s.burns){const e=Math.min(1,(b.T-b.t)*1.4);if(R()<dt*(Q.level?34:16))this.flameAt(b.x+(R()-.5)*b.r*1.6,b.y+.35,b.z+(R()-.5)*b.r*1.6,(1.6+R()*1.5)*e,1,99,.62);if(b.i===undefined)b.i=R();if(b.i<.45)lamps.push({id:b,x:b.x,y:b.y+1.4,z:b.z,r:9,c:[2.8*e,1.1*e,.25*e],p:1.3})}
    for(const d of s.drag)if(d.breath>0&&d.aim)lamps.push({id:d,x:d.aim[0],y:d.aim[1]+2.4,z:d.aim[2],r:16,c:[4,1.7,.4],p:3});
    DYN.farm.forEach((f,i)=>{if(f.ruin.hid)return;const y=W.landH(f.x,f.z),a=s.phase==='night';if(a&&R()<dt*20)this.flameAt(f.x+(R()-.5)*4,y+.8+R(),f.z+(R()-.5)*4,1.7,1,99);if(R()<dt*4)fx.add(f.x+(R()-.5)*3,y+2,f.z+(R()-.5)*3,{ty:0,vx:.7,vy:2.4,s:1,s1:4,T:3.4,c:[.09,.08,.08],a:.42});if(a)lamps.push({id:f,x:f.x,y:y+2.5,z:f.z,r:15,c:[2.8,1.1,.25],p:1.2})});
    // some men carry a light, so an army at night is a string of torches
    // fires carried by the ranks that wait
    if(s.host.length){const H=this.ti=(this.ti||0);let i=0;for(const m of s.host){if(m.gone||m.seed>.16)continue;const d=Math.hypot(m.x-X,m.z-Z);if(R()<dt*(Q.level?13:7))fx.add(m.x+.4+(R()-.5)*.25,m.y+2.15,m.z-.2+(R()-.5)*.25,{ty:4,vy:1.6+R(),s:.42+Math.min(.5,d*.007),s1:.12,T:.45+R()*.3,c:[1,1,0],w:1});if(++i%4===0&&i<30)lamps.push({id:m,x:m.x,y:m.y+2.6,z:m.z,r:11,c:[2.2,.9,.25],p:.8})}}
    let n=0;for(const u of s.units){if(u.st!=='alive'||u.isP)continue;if(u.burn>0&&R()<dt*16)this.flameAt(u.x,u.y+1,u.z,1.1*u.scale,1,99);if(!dk||u.team===0||u.kind>3||u.role==='carry')continue;if(u.id%5===0){const x=u.x+Math.cos(u.yaw)*.45,z=u.z-Math.sin(u.yaw)*.45,y=u.y+2.05*u.scale,d=Math.hypot(x-X,z-Z);if(d<near*1.4)this.flameAt(x,y,z,.55+(d>50?.35:0),dt,18);if(++n<9)lamps.push({id:u,x,y:y+.3,z,r:7.5,c:[2,.8,.22],p:.7})}}
    this.world.lamps(lamps,cam,dt||.016);
    const sn=U.uSnow.value,wt=U.uWet.value;if(R()<dt*(sn>.4?90:wt>.4?0:14)){const a=R()*6.28,r=3+R()*16,x=X+Math.sin(a)*r,z=Z+Math.cos(a)*r;if(sn>.4)fx.add(x,cam.position.y+4+R()*4,z,{ty:2,vx:.8,vy:-1.6,vz:.6,s:.035,T:4,c:[1.1,1.2,1.3]});else fx.add(x,cam.position.y-1+R()*2.4,z,{ty:2,vx:.5+R()*.6,vy:.12,vz:.4,s:.016,T:3,c:dk?[1.6,.7,.2]:[1.1,.9,.45],a:.8})}
    if(wt>.4){this.dr=Math.min(12,(this.dr||0)+dt*(Q.level?300:120));for(;this.dr>=1;this.dr--){const a=R()*6.28,r=1.5+R()*12;fx.add(X+Math.sin(a)*r,cam.position.y+5,Z+Math.cos(a)*r,{ty:1,vx:2,vy:-24,vz:1.4,s:.010,s1:.010,T:.3,c:[.42,.5,.6],len:.045})}}}
  // the two fire towers: every blow rocks them, cracks grow in the stone, they lean, and at the end they come down
  beacons(s,dt){for(const p of this.world.pi.beacon.list){const q=p.team===1?s.fire2:s.fire,i=p.team===1?1:0,S=this.bst=this.bst||[{j:0},{j:0}],b=S[i];if(b.p!==p){b.p=p;b.y=p.y;b.x=p.x;b.k=-1;b.t=0;b.j=0}const k=Math.max(0,q.hp/q.mhp);if(k<=0)b.t+=dt;else b.t=0;if(b.j<=0&&Math.abs(k-b.k)<.004&&!(b.t>0&&b.t<2.2))continue;b.j=Math.max(0,b.j-dt*3.2);b.k=k;const f=Math.min(1,b.t/1.1),g=f*f,w=b.j*b.j*Math.sin(this.time*62);p.hl=1-k;p.x=b.x+w*.07;p.y=b.y-g*2.3;p.rz=(1-k)**2*.06*(i?1:-1)+w*.014+g*.30*(i?1:-1);p.rx=w*.010-g*.16;this.world.put(p);if(b.t>0&&b.t<1.2&&R()<dt*16)this.crumble(p.x,C.h+1,p.z,4.5,5,2)}}
  crumble(x,y,z,r,n=26,d=14){const fx=this.fx;for(let i=0;i<n;i++)fx.chips(x+(R()-.5)*r,y+R()*4,z+(R()-.5)*r,1,[.52,.49,.44],2);for(let i=0;i<d;i++)fx.add(x+(R()-.5)*r,y+R()*4,z+(R()-.5)*r,{ty:0,vx:(R()-.5)*5,vy:R()*2.5,vz:(R()-.5)*5,k:1.6,s:1,s1:3.4+R()*2,T:1.6+R()*1.4,c:[.62,.57,.48],a:.55})}
  event(e){const fx=this.fx,s=this.sim,p=s.p,au=this.au,cam=this.gfx.cam,dist=e.x!==undefined?Math.hypot(e.x-cam.position.x,e.z-cam.position.z):0;au?.ev(e,dist,s);this.ui?.ev(e,s);this.on?.(e);const near=r=>1-dist/r;switch(e.t){
    case'hit':if(dist<60){fx.sparks(e.x,e.y,e.z,e.pl?16:5,e.dx||0,e.dz||0);if(e.eg)fx.chips(e.x,e.y,e.z,5,[.36,.24,.13],1);else if(e.pl){fx.chips(e.x,e.y,e.z,4,[.45,.46,.5],.8);fx.dust(e.x,e.y-.4,e.z,2,.5)}}break;
    case'kill':if(dist<70&&!e.eg){if(e.pl){fx.sparks(e.x,e.y,e.z,22,e.dx,e.dz,undefined,1.25);fx.chips(e.x,e.y,e.z,9,[.5,.5,.55],1.3);fx.chips(e.x,e.y,e.z,4,e.team?[.75,.12,.08]:[.1,.3,.8],1.1)}else fx.sparks(e.x,e.y,e.z,5)}break;
    case'coin':if(dist<60)for(let i=0;i<Math.min(9,1+e.v/3);i++)fx.add(e.x,e.y,e.z,{ty:3,vx:R()*4-2,vy:3+R()*3,vz:R()*4-2,g:12,s:.055,T:.8,c:[2.2,1.4,.25],w:R()*20-10});break;
    case'phit':this.shake(e.heavy?.62:e.dead?.42:.30);this.kick-=e.heavy?.030:.012;this.fp.stop=.05;break;
    case'block':if(dist<50)fx.sparks(e.x,e.y,e.z,e.pl?14:6,0,0,[2.6,2.2,1.4]);if(e.pl===1){this.shake(.4);this.fp.bk=.09}if(e.pl===2)this.shake(.3);break;
    case'parry':fx.sparks(e.x,e.y,e.z,34,0,0,[3.4,2.8,1.4],1.5);fx.add(e.x,e.y,e.z,{ty:2,s:1.6,s1:2.6,T:.22,c:[3,2.4,1.2]});this.shake(.55);this.fp.bk=.12;break;
    case'clank':fx.sparks(e.x,e.y,e.z,10);this.shake(.2);break;
    case'loose':this.kick+=.006+.012*e.d;this.roll+=(R()-.5)*.012;this.shake(.05+.12*e.d);break;
    case'whoosh':this.roll+=e.h?.0:(R()-.5)*.02;break;
    case'ouch':this.shake(.5+Math.min(.4,e.d/60));this.roll+=(R()<.5?-1:1)*.05;break;
    case'gbreak':this.shake(.8);break;
    case'slam':fx.boom(e.x,e.y,e.z,e.r);if(dist<25)this.shake(.8*near(28));break;
    case'pslam':fx.boom(e.x,e.y,e.z,e.r);this.shake(.75);break;
    case'stomp':fx.ring(e.x,e.z,e.boss?4.5:4,.4,[.9,.75,.5],.5,.6,e.y);fx.dust(e.x,e.y,e.z,7,1.6);if(dist<16)this.shake(.45*near(16));break;
    case'kick':fx.sparks(e.x,e.y,e.z,8);fx.dust(e.x,e.y-.6,e.z,6,.9);this.shake(.5);break;
    case'thud':if(dist<60)fx.dust(e.x,e.y,e.z,e.soft?3:7,.9*e.s);break;
    case'horn':for(let i=0;i<3;i++)fx.ring(e.x,e.z,e.storm?11.5-i*3:8-i*2.4,1.6+i*.35,[2.2,1.5,.45],.16,1.1,W.groundH(e.x,e.z));break;
    case'land':if(e.big)fx.boom(e.x,e.y+.3,e.z,4.2,[.7,1.2,2.4]);fx.ring(e.x,e.z,3.6,.45,TC[e.team].map(x=>x*.8),.5,.9,e.y);fx.dust(e.x,e.y,e.z,10,1.2);if(dist<18)this.shake(.4*near(20));break;
    case'pland':fx.boom(e.x,e.y,e.z,e.r,[2.0,1.5,.8]);fx.ring(e.x,e.z,e.r*2,.9,[.5,.7,1.5],.25,.8,e.y);fx.sparks(e.x,e.y+.3,e.z,20,0,0,undefined,1.6);this.shake(1.1);this.cy=1.05;this.gfx.fx.uFlash.value=.12;this.landed=1;break;
    case'plaunch':if(!e.leap)this.heroV=15;this.shake(.7);break;
    case'pfoot':if(e.land){this.cy=Math.min(.35,Math.abs(e.v||0)*.022);this.landed=1;fx.dust(p.x,p.y,p.z,4,.7)}else if(e.wet)fx.splash(p.x,W.WATER+.05,p.z,8);else if(p.run)fx.dust(p.x,p.y,p.z,2,.45);break;
    case'titan':case'risen':{const q=e.t==='risen'?p:e;fx.boom(q.x,q.y,q.z,7,[2.4,1.7,.6]);for(let i=0;i<40;i++){const a=R()*6.28,r=1+R()*2.5;fx.add(q.x+Math.sin(a)*r,q.y+R()*3,q.z+Math.cos(a)*r,{ty:2,vy:3+R()*6,s:.12,s1:.02,T:.8+R()*.7,c:[2.6,1.7,.5]})}this.gfx.fx.uFlash.value=.35;this.shake(1.1);break}
    case'boss':this.shake(.8);break;
    case'champdie':fx.boom(e.x,e.y,e.z,5,[2.2,1.6,.6]);fx.sparks(e.x,e.y+1.4,e.z,30,0,0,[3,2.2,.7],1.6);this.shake(.6*near(40));break;
    case'bossdie':fx.boom(e.x,e.y,e.z,11,[2.4,1.6,.6]);this.shake(1.2);break;
    case'spawn':if(dist<50)fx.dust(e.x,e.y,e.z,5,.8);break;
    case'stick':if(dist<(e.pl?50:25))fx.dust(e.x,e.y,e.z,e.pl?3:2,e.pl?.55:.3);break;
    // the castle under attack
    case'struct':if(dist<90){if(e.k==='gate'||e.k==='farm')fx.chips(e.x,e.y,e.z,e.d>30?14:4,[.36,.24,.13],e.d>30?1.6:1);else if(e.k==='seg')fx.chips(e.x,e.y,e.z,e.d>30?16:4,[.55,.52,.47],e.d>30?1.8:1);else{const P=e.pl?1:0,F=e.foe?FIRE2:FIRE,l=Math.hypot(e.x-F.x,e.z-F.z)||1,b=this.bst?.[e.foe?1:0];if(b)b.j=Math.max(b.j,P?1:.4);if(P){for(let i=0;i<(Q.level?15:8);i++)fx.add(e.x,e.y,e.z,{vx:(e.x-F.x)/l*(1+R()*4)+(R()-.5)*3,vy:1+R()*5,vz:(e.z-F.z)/l*(1+R()*4)+(R()-.5)*3,g:15,s:.02+R()*.045,T:.6+R()*.7,ty:3,c:[.42,.38,.32],as:.5+R()*.5,w:R()*28-14});fx.sparks(e.x,e.y,e.z,16,(e.x-F.x)/l,(e.z-F.z)/l)}else{fx.chips(e.x,e.y,e.z,4,[.55,.52,.47],1);fx.sparks(e.x,e.y,e.z,4,0,0,[3,1.4,.4])}}fx.dust(e.x,e.y-.4,e.z,e.d>30&&e.k!=='fire'?8:2,e.d>30?1.6:.7);if(e.d>30&&dist<28)this.shake(.32*near(30))}break;
    case'crack':{this.crumble(e.x,C.h+1.5,e.z,4.5,Q.level?34:14,7);for(let i=0;i<(Q.level?26:12);i++)fx.add(e.x+(R()-.5)*2,C.h+3,e.z+(R()-.5)*2,{ty:1,vx:(R()-.5)*9,vy:3+R()*7,vz:(R()-.5)*9,g:9,s:.022,T:1+R(),c:[3,1.3,.3],len:.06});const b=this.bst?.[e.foe?1:0];if(b)b.j=1.6;if(e.st>2)fx.ring(e.x,e.z,9,.6,[1.6,1.1,.6],.5,1,C.h+.3);if(dist<60)this.shake((e.st>2?1.3:.8)*near(60))}break;
    case'wallbreak':this.crumble(e.x,e.y+1,e.z,7,Q.level?34:18);fx.boom(e.x,e.y,e.z,7);this.shake(1.1*near(45));break;
    case'gatebreak':this.crumble(e.x,e.y+1,e.z,4,8);fx.boom(e.x,e.y,e.z,6);fx.chips(e.x,e.y+2,e.z,40,[.36,.24,.13],2);this.shake(1*near(45));break;
    case'gate2break':this.crumble(e.x,e.y+1,e.z,4,8);fx.boom(e.x,e.y,e.z,7);fx.chips(e.x,e.y+2,e.z,46,[.36,.24,.13],2.2);this.shake(1*near(70));break;
    case'farmburn':fx.boom(e.x,e.y,e.z,6,[2.4,1.2,.3]);for(let i=0;i<14;i++)this.flameAt(e.x+(R()-.5)*5,e.y+1+R()*2,e.z+(R()-.5)*5,2.6,1,99);break;
    case'blast':for(let i=0;i<(Q.level?20:10);i++){const a=R()*6.28,v=R()*5;fx.add(e.x,e.y+.8,e.z,{ty:4,vx:Math.sin(a)*v,vy:1+R()*4,vz:Math.cos(a)*v,k:2,s:.8,s1:2.4,T:.5+R()*.4,c:[1.5,1,1]})}fx.boom(e.x,e.y,e.z,6,[3,1.6,.5]);fx.add(e.x,e.y+1,e.z,{ty:2,s:5,s1:8,T:.18,c:[4,2.6,1]});fx.sparks(e.x,e.y+1,e.z,30,0,0,undefined,2);if(dist<30)this.shake(1.1*near(30));break;
    case'crash':fx.boom(e.x,e.y,e.z,e.r*1.3);this.crumble(e.x,e.y,e.z,2,10);if(dist<28)this.shake(.9*near(28));break;
    case'ram':fx.sparks(e.x,e.y,e.z,14);fx.chips(e.x,e.y,e.z,10,[.36,.24,.13],1.6);if(dist<30)this.shake(.4*near(32));break;
    case'wreck':fx.chips(e.x,e.y+1.5,e.z,40,[.36,.24,.13],2.2);fx.boom(e.x,e.y,e.z,5);if(dist<24)this.shake(.6*near(24));break;
    case'topple':fx.dust(e.x,e.y,e.z,8,1);fx.chips(e.x,e.y,e.z,8,[.36,.24,.13],1);this.shake(.45*near(20));break;
    case'ladup':case'dock':if(dist<50)fx.dust(e.x,e.y,e.z,8,1);break;
    case'oil':for(let i=0;i<26;i++){const a=R()*6.28,r=R()*3.2;fx.add(e.x+(R()-.5)*3,e.y,e.z+.6,{ty:4,vx:Math.sin(a)*r,vy:-4-R()*4,vz:1+R()*3,g:8,s:.5,s1:1.6,T:.7,c:[1.2,1,1]})}break;
    case'bolt':if(dist<40)fx.dust(e.x,e.y,e.z,3,.6);break;
    case'mend':dress(this.world,s);
    case'built':this.crumble(e.x,e.y,e.z,e.r||3,4);fx.ring(e.x,e.z,(e.r||4)*1.6,.9,[2.2,1.5,.45],.2,1.1,e.y);for(let i=0;i<26;i++){const a=R()*6.28,r=.5+R()*2;fx.add(e.x+Math.sin(a)*r,e.y+.2,e.z+Math.cos(a)*r,{ty:2,vy:2+R()*4,s:.09,s1:.02,T:.7+R()*.6,c:[2.4,1.6,.4]})}this.shake(.25);break;
    // dragons
    case'dhit':fx.sparks(e.x,e.y,e.z,e.pl?18:6,0,0,[3,1.6,.6],1.2);if(e.pl)fx.chips(e.x,e.y,e.z,6,[.2,.07,.04],1.2);break;
    case'dkill':fx.sparks(e.x,e.y,e.z,40,0,0,[3.4,1.8,.6],2);this.shake(.5*near(40));if(e.pl)s.slow=Math.max(s.slow,.2);break;
    case'dcrash':fx.boom(e.x,e.y,e.z,e.k==='king'?13:8,[1.8,1.3,.8]);this.crumble(e.x,e.y,e.z,5,12);this.shake(1.2*near(45));break;
    case'dland':fx.boom(e.x,e.y,e.z,e.k==='king'?9:6);if(dist<35)this.shake(.8*near(35));break;
    case'bite':fx.dust(e.x,e.y,e.z,6,1);if(dist<14)this.shake(.4);break;
    // the hours
    case'nightfall':{const c=this.o.weather?this.wth[1+(e.k&1)]:'sunset';this.goSky([c,c,.01]);this.shot=this.shotT=this.noShot?0:this.o.first&&s.n===1?2.3:3;break}
    case'wave':/* the light goes out of the sky while the night wears on */if(!this.o.weather&&!this.o.menu&&this.sky[1]==='sunset'&&e.i===1)this.goSky([this.sky[1],'dusk',14]);else if(!this.o.weather&&!this.o.menu&&this.sky[1]==='dusk'&&e.i>1)this.goSky(['dusk','night',16]);break;
    case'burst':fx.dust(e.x,e.y,e.z,5,1);break;
    case'dawn':this.goSky([this.sky[1],'dawn',2.2]);break;
    case'morning':this.goSky([this.sky[1],this.wth[0],3]);break;
    case'over':if(e.win)this.goSky([this.sky[1],'dawn',3]);break}}
}
const hyp=(a,b)=>Math.sqrt(a*a+b*b);
