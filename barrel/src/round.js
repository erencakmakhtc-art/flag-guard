// One event on the screen: runs the rules at a steady beat, moves the camera, turns what happens into dust, sound and words.
import {T,U,Q,setSky} from './gfx.js';import * as G from './terrain.js';import {build} from './places.js';import {World} from './world.js';import {Sim} from './sim.js';import {KINDS} from './data.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),R=Math.random,rr=(a,b)=>a+(b-a)*R();
const CHIP={x_wood:[.34,.21,.10],x_straw:[.86,.62,.20],x_pump:[.92,.42,.06],x_pot:[.72,.30,.14],x_flour:[.95,.90,.80],x_fruit:[.80,.14,.08],x_leaf:[.20,.36,.08],x_snow:[.95,.97,1],x_stone:[.66,.62,.54]};
let CUR=null;
export class Round{
  constructor(app,ev,o={}){this.app=app;this.gfx=app.gfx;this.fx=app.fx;this.ev=ev;this.o=o;const key=ev.place+'/'+ev.seed;
    if(!CUR||CUR.key!==key||CUR.used){CUR?.world.dispose();const L=build(ev);CUR={key,L,world:new World(app.gfx,app.pack,L)}}CUR.used=1;this.L=CUR.L;this.world=CUR.world;app.world=this.world;setSky(this.L.sky);app.view.reset(this.world);this.view=app.view;this.fx.P.length=0;this.fx.rings.length=0;
    this.sim=new Sim(ev,this.L,o);this.I={x:0,z:0,run:false,hold:false};this.acc=0;this.cy=o.yaw??0;this.cp=.62;this.cd=1;this.dz=0;this.duel=0;this.t=0;this.slow=0;this.shk=0;this.look=new T.Vector3(this.sim.me.x,1,this.sim.me.z);this.foc=new T.Vector3();this.sd=0;this.cut=null}
  // the stick or the keys, turned the way the camera looks
  input(){const I=this.I,a=this.cy,s=Math.sin(a),c=Math.cos(a),mx=I.mx||0,mz=I.mz||0;I.x=-mx*c-mz*s;I.z=mx*s-mz*c;const p=this.gfx.cam.position;I.cam={x:p.x,z:p.z,yaw:a+Math.PI,half:this.hf||.7};return I}
  update(dt){if(this.pause)dt=0;dt=Math.min(dt,.1);const s=this.sim;if(this.slow>0){this.slow-=dt;dt*=.35}this.t+=dt;U.uT.value+=dt;this.acc+=dt;const H=1/60;let n=0;while(this.acc>=H&&n++<7){const I=this.input();if(this.drive)this.drive(s,I,this);s.step(H,I);I.taunt=I.move=I.swap=I.hit=false;this.acc-=H;for(const e of s.E)this.event(e);s.E.length=0}if(n>=7)this.acc=0;const al=this.acc/H;
    this.camera(dt,al);const cam=this.gfx.cam;if(s.ph==='hide'&&!this.menu){for(const k of s.ks){if(k.st==='down'||k.st==='count'||k.st==='end'||k.st==='sleep'||k.st==='scared'||k.blind>0)continue;const x=k.px+(k.x-k.px)*al,z=k.pz+(k.z-k.pz)*al,ins=k.st==='inspect';const c='chase alarm swing gloat open'.includes(k.st)||k.mark>=1?2:k.mark>.3||ins||k.st==='hunt'?1:0;let hf=k.half,rg=k.R;if(ins){hf=.40;rg=2.7;if((k.looking||0)<.3)rg=1.5}this.fx.cone(s,k,x,z,k.pyaw+wrap(k.yaw-k.pyaw)*al+k.head,rg,hf,c)}}this.fx.conesEnd();
    this.ambient(dt);this.view.hl=s.ph==='seek'&&s.st==='play'&&s.kp.tgt&&!s.kp.tgt.h?s.kp.tgt:s.ph==='hide'?s.near2:null;this.view.camYaw=this.cy;this.view.draw(s,al,dt,cam);this.fx.update(dt,cam);this.world.update(cam,dt,this.foc)}
  target(al){const s=this.sim,u=s.ph==='seek'?s.kp:s.me;return[u.px+(u.x-u.px)*al,u.pz+(u.z-u.pz)*al,u]}
  camera(dt,al){const s=this.sim,cam=this.gfx.cam,[x,z,u]=this.target(al),tall=this.app.H>this.app.W;const E=(k)=>1-Math.exp(-dt*k);let hy=s.ph==='seek'?1.35:u.mode==='obj'?KINDS[u.kind].h*.55+.25:1.1;
    // while he sniffs at you the camera comes down between you
    let near=null;if(s.ph==='hide')for(const k of s.ks)if((k.st==='inspect'&&k.ins?.h===s.me)||(k.st==='swing'&&k.aim===s.me&&k.test))near=k;this.near=near;this.duel+=((near?1:0)-this.duel)*E(near?2.6:3.4);const q=this.duel*this.duel*(3-2*this.duel);if(near){this.nx=near.x;this.nz=near.z}
    if(this.cut){this.cutCam(dt,cam);return}
    // before the search he stands with his hands over his eyes; then the view swings round behind him
    if(s.ph==='seek'&&s.st==='count')this.cy=wrap(this.cy+wrap((s.cnt>1.9?.35:Math.PI)-this.cy)*E(s.cnt>1.9?20:3.4));
    const base=(s.ph==='seek'?(s.st==='count'&&s.cnt>1.9?5.2:8.4):9.6)*this.cd*(tall?1.25:1),d=base+(4.3-base)*q*.9,pt=this.cp+(.27-this.cp)*q*.82;
    let tx=x,tz=z,ty=hy;if(q>.01){tx+=(this.nx-x)*.36*q;tz+=(this.nz-z)*.36*q;ty+=.22*q;
      // seen from the side, so both faces are in the picture
      if(near&&!this.o.free){if(this.dk!==near){this.dk=near;this.da=this.side(x,z,near,u)}this.cy+=wrap(this.da-this.cy)*E(1.5)*q}}if(!near)this.dk=null;
    const k=E(s.ph==='seek'?11:9);this.look.x+=(tx-this.look.x)*k;this.look.z+=(tz-this.look.z)*k;this.look.y+=(ty-this.look.y)*E(6);this.dist=this.dist===undefined?d:this.dist+(d-this.dist)*E(7);this.pit=this.pit===undefined?pt:this.pit+(pt-this.pit)*E(9);
    // the first two seconds show the whole yard: who counts at the gate, who runs where
    const io=s.ph==='hide'&&!this.menu&&s.st==='count'&&this.t<3.4?1-Math.min(1,Math.max(0,(this.t-.7)/2.5)):0,iq=io*io*(3-2*io);const D=this.dist+iq*8.5,P=this.pit+iq*.02,lz=this.look.z-iq*4.5,cx=this.look.x+Math.sin(this.cy)*Math.cos(P)*D,cz=lz+Math.cos(this.cy)*Math.cos(P)*D;let cy=this.look.y+Math.sin(P)*D;cy=Math.max(cy,G.landH(cx,cz)+.5);this.shk=Math.max(0,this.shk-dt*2.2);const sh=this.shk*this.shk*.10;
    cam.fov=(tall?62:46)-3*q;cam.position.set(cx+Math.sin(this.t*51)*sh,cy+Math.sin(this.t*63)*sh,cz);cam.lookAt(this.look.x,this.look.y,lz);cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();this.hf=Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect);U.uPl.value.set(this.look.x,this.look.y+.2,this.look.z,1);const f=this.foc;f.set(this.look.x-Math.sin(this.cy)*5,0,this.look.z-Math.cos(this.cy)*5)}
  // from where are both of them best seen: beside, with as little as possible in between, and without swinging round the whole yard
  side(x,z,k,u){const s=this.sim,W=this.L.W,D=this.L.D,ax=Math.atan2(k.x-x,k.z-z),mx=x+(k.x-x)*.36,mz=z+(k.z-z)*.36,O=[...s.objs.filter(o=>!o.dead),...s.hs.filter(h=>h!==u&&h.mode==='obj').map(h=>({k:h.kind,x:h.x,z:h.z}))].filter(o=>Math.hypot(o.x-x,o.z-z)<6);let b=this.cy,bs=1e9;
    for(let i=0;i<24;i++){const a=i/24*Math.PI*2,sx=Math.sin(a),cz=Math.cos(a),R=4.1,cx=mx+sx*R,cy=mz+cz*R;let c=Math.abs(wrap(a-this.cy))*.42;const q=Math.abs(wrap(a-ax));if(q<.75)c+=(.75-q)*2.2;if(q>2.3)c+=(q-2.3)*3.2;c+=.45*(1-Math.cos(a-u.yaw));if(Math.abs(cx)>W-.4||Math.abs(cy)>D-.4)c+=1.1;
      for(const o of O){const K=KINDS[o.k],dx=o.x-x,dz=o.z-z,t=dx*sx+dz*cz;if(t<.2||t>R+.8)continue;const e=Math.abs(dx*cz-dz*sx)-K.r-.35;if(e<0)c+=(t>2.2?.9:.55)*Math.min(1.6,K.h)*Math.min(1,-e*2.5)}for(const o of this.L.cols){if(o.h<1.2)continue;const dx=o.x-x,dz=o.z-z,t=dx*sx+dz*cz;if(t>0&&t<R+o.r&&Math.abs(dx*cz-dz*sx)<o.r*.8+.3)c+=o.r<.4?.8:1.3}
      if(c<bs){bs=c;b=a}}return b}
  // a still or slowly moving view that does not follow anybody: menus, the bell, pictures
  cutCam(dt,cam){const c=this.cut;c.t=(c.t||0)+dt;const a=(c.a||0)+(c.va||0)*c.t;const tx=c.x,tz=c.z,ty=c.y??1,D=c.d,P=c.p;cam.fov=c.fov||44;cam.position.set(tx+Math.sin(a)*Math.cos(P)*D,ty+Math.sin(P)*D,tz+Math.cos(a)*Math.cos(P)*D);cam.lookAt(tx,ty,tz);if(c.shift){cam.updateMatrixWorld();const m=cam.matrixWorld.elements;cam.position.x+=m[0]*c.shift;cam.position.y+=m[1]*c.shift;cam.position.z+=m[2]*c.shift}cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();this.hf=Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect);U.uPl.value.set(tx,ty,tz,c.solid?0:1);this.foc.set(tx,0,tz)}
  orbit(dx,dy){this.cy=wrap(this.cy-dx);this.cp=cl(this.cp+dy,.24,1.12)}
  zoom(k){this.cd=cl(this.cd*k,.62,1.45)}
  // smoke, sparks, flour in the air, birds of straw
  ambient(dt){const f=this.fx,L=this.L;this.am=(this.am||0)+dt;if(this.am>.055){this.am=0;for(const[x,y,z,s]of L.flames){f.add(x+rr(-.2,.2)*s,y+rr(0,.2),z+rr(-.2,.2)*s,{ty:4,vy:rr(1,2.1)*Math.sqrt(s),s:.34*s,s1:.08*s,T:rr(.35,.7),c:[1,1,1],a:.9});if(R()<.2)f.add(x,y+.5,z,{ty:2,vx:rr(-.4,.4),vy:rr(1.5,3),vz:rr(-.4,.4),s:.03,s1:.01,T:rr(.7,1.6),c:[2.6,1.1,.3]})}
      for(const c of this.sim.clouds||[]){const C=CHIP[c.kind]||[.9,.85,.75];const a=R()*6.28,d=Math.sqrt(R())*c.r;f.add(c.x+Math.sin(a)*d,rr(.2,1.4),c.z+Math.cos(a)*d,{vy:rr(.1,.5),s:.6,s1:1.6,T:rr(.7,1.2),c:C.map(v=>v*.9),a:.55*(1-c.t/c.T)+.1,w:rr(-1,1)})}
      for(const k of this.sim.ks){if(k.bees>0)for(let i=0;i<2;i++)f.add(k.x+rr(-.5,.5),rr(1.2,2.2),k.z+rr(-.5,.5),{ty:3,vx:rr(-3,3),vy:rr(-1,1),vz:rr(-3,3),s:.03,T:.22,c:[1,.75,.1],w:20});if(k.st==='sleep'&&R()<.09)f.add(k.hx||k.x,(k.hy||1.8)+.2,k.hz||k.z,{vy:.5,vx:.2,s:.06,s1:.16,T:1.2,c:[1,1,1],a:.6});if((k.st==='chase'||k.st==='scared')&&k.spd>3&&R()<.5)f.dust(k.x,0,k.z,1,.45)}
      for(const h of this.sim.hs){if(h.spd>3&&R()<.6)f.dust(h.x,0,h.z,1,.45);else if(h.mode==='obj'&&h.spd>.8&&R()<.16)f.dust(h.x,0,h.z,1,.28)}
      if(L.snow&&Q.level)for(let i=0;i<3;i++){const c=this.gfx.cam.position;f.add(c.x+rr(-13,13),c.y+rr(-2,5),c.z+rr(-13,13),{vx:.6,vy:-1.1,vz:.3,s:.035,s1:.035,T:3.4,c:[1.3,1.35,1.4],a:.85})}
      if(this.world.pi.fountain&&Q.level)for(const p of this.world.pi.fountain.list)if(R()<.7){const a=R()*6.28;f.add(p.x+Math.sin(a)*.95,1.85,p.z+Math.cos(a)*.95,{vx:Math.sin(a)*.9,vy:rr(.1,.5),vz:Math.cos(a)*.9,g:7,s:.05,s1:.09,T:.62,c:[.8,.95,1.05],a:.5})}}}
  dstP(e){const u=this.look;return Math.hypot(e.x-u.x,e.z-u.z)}
  bits(k,x,z,v=1){const f=this.fx,F=KINDS[k].fam,c=CHIP[F],h=KINDS[k].h;f.chips(x,h*.5,z,16,c,1.1*v);f.chips(x,h*.6,z,8,c.map(q=>q*.6),.9*v);f.dust(x,.1,z,9,.95,F==='x_wood'?[.62,.50,.36]:c);if(F==='x_flour'||F==='x_snow')f.dust(x,.4,z,14,1.3,c);if(k==='hen')for(let i=0;i<14;i++)f.add(x,.6,z,{ty:3,vx:rr(-2,2),vy:rr(1,4),vz:rr(-2,2),g:2.2,k:2,s:rr(.04,.09),T:rr(1,2),c:[1,1,1],w:rr(-5,5),as:.4})}
  event(e){const s=this.sim,f=this.fx,au=this.au;this.app.onEvent?.(e,this);switch(e.t){
    case'smash':case'burst':this.bits(e.k,e.x,e.z);this.world.wreck(KINDS[e.k].fam,e.x,e.z,.95);f.ring(e.x,e.z,1.6,.35,[1.2,1,.7],.4,.6);if(e.t==='burst'&&!e.soft&&e.h?.me){this.shk=1;this.slow=.32}else if(this.dstP(e)<8)this.shk=Math.max(this.shk,.5);break;
    case'hurt':f.sparks(e.x,1.1,e.z,8,0,0,[3,2.2,.8]);f.dust(e.x,.1,e.z,8,.9);for(let i=0;i<5;i++)f.add(e.x,1.5,e.z,{ty:2,vx:rr(-2,2),vy:rr(1,3),vz:rr(-2,2),s:.10,s1:.03,T:.7,c:[2.4,1.9,.4]});if(e.h.me){this.shk=1;this.slow=.25}break;
    case'fall':f.dust(e.x,.1,e.z,12,1.1);f.ring(e.x,e.z,1.8,.4);if(this.dstP(e)<9)this.shk=Math.max(this.shk,.6);break;
    case'taunt':{for(let i=0;i<9;i++){const a=i/9*6.28;f.add(e.x+Math.sin(a)*.4,1.5,e.z+Math.cos(a)*.4,{ty:2,vx:Math.sin(a)*1.8,vy:rr(1,2),vz:Math.cos(a)*1.8,s:.07,s1:.02,T:.6,c:[2.2,1.7,.5]})}f.ring(e.x,e.z,e.h.me?11:7,.7,e.h.me?[1.3,1.05,.4]:[.7,.7,.7],.10,e.h.me?.8:.3);break}
    case'got':f.confetti(e.x,.6,e.z,[1,.8,.3]);break;
    case'clang':f.sparks(e.x,.8,e.z,16,0,0,[3,2.4,1.2]);this.shk=.7;break;
    case'squeeze':f.sparks(e.x,.7,e.z,9,0,0,[2.4,2.4,2.8]);this.shk=.5;break;
    case'gasp':f.dust(e.x,.8,e.z,5,.5,[.9,.95,1]);break;
    case'sneeze':f.dust(e.k.x+Math.sin(e.k.yaw)*.8,1.4,e.k.z+Math.cos(e.k.yaw)*.8,7,.6,[.85,.95,1]);break;
    case'ball':{const n=12;for(let i=0;i<n;i++)f.add(e.x+(e.k.x-e.x)*i/n,1.1+Math.sin(i/n*3.14)*.8,e.z+(e.k.z-e.z)*i/n,{s:.16,s1:.05,T:.15+i*.03,c:[1,1,1.1],a:.9});f.dust(e.k.x,1.2,e.k.z,10,.8,[.95,.97,1]);break}
    case'decoy':f.ring(e.x,e.z,6,.8,[.6,.9,1.3],.12);f.dust(e.x,.3,e.z,8,.7);break;
    case'horn':f.ring(e.x,e.z,13,.9,[1.4,1.0,.35],.14,1.1);this.shk=.4;break;
    case'catch':f.confetti(e.x,1.2,e.z,[.3,.7,1]);this.slow=.22;break;
    case'found':this.slow=.18;break;
    case'spot':if(e.h?.me)this.shk=.35;break;
    case'caged':f.dust(this.L.cage[0],1,this.L.cage[1],10,.9);break;
    case'endhide':case'endseek':for(const h of s.hs)if(h.mode==='dance')f.confetti(h.x,1.4,h.z,[1,.8,.3]);break}}
}
