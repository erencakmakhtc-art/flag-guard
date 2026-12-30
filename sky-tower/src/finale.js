// The end of the climb: the egg goes into the nest, opens, the mother wakes and flies the knight home round the whole tower.
import {T,U} from './gfx.js';import {adiff} from './player.js';import {landH} from './terrain.js';import {n3} from './phys.js';
const {sin,cos,PI,exp,min,max,hypot,abs}=Math,cl=(x,a,b)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},v=new T.Vector3,v2=new T.Vector3,v3=new T.Vector3,UP=new T.Vector3(0,1,0);
export class Finale{
  constructor(g){this.g=g;this.t=0;this.st='egg';const p=g.p,N=g.level.nest;this.N=N;p.set('lock');p.vx=p.vy=p.vz=0;g.actors.pose='idle';/* the side away from the mother's head, where nothing stands before the eye */this.a=.85;this.x0=[p.x,p.y,p.z];g.hud?.quiet?.(1);g.snd('home');this.cam=g.gfx.cam;this.sh=0;this.c0=this.cam.position.clone();this.l0=new T.Vector3(p.x,p.y+1.5,p.z);this.pz=0}
  skip(){if(this.st==='egg'&&this.t>1){this.hatch();this.t=9;this.fly()}else if(this.st==='fly'&&this.t>1.5)this.land()}
  hatch(){if(this.baby)return;const g=this.g,N=this.N;const col=g.eggCol||['#48c3b0','#f4ead0'];this.baby=new g.Dragon('drake',.24,[col[0],col[1],'#f0a040','#ffe27a']);this.baby.place(v.set(0,N.y+.95,-.2),v2.set(sin(this.a),.25,cos(this.a)));g.dl.add(this.baby);g.actors.eggOn=0;this.eggGone=1;g.snd('hatch');g.snd('baby');g.fx.confetti(0,N.y+1,-.2,[.6,1.5,1.4]);g.fx.sparks(0,N.y+.9,-.2,26,0,0,[2.6,2.4,1.4],.9)}
  look(px,py,pz,tx,ty,tz,f){const c=this.cam;c.position.set(px,py,pz);if(abs(c.fov-f)>.05){c.fov=f;c.updateProjectionMatrix()}c.up.set(0,1,0);c.lookAt(tx,ty,tz);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert()}
  update(dt){const g=this.g;this.t+=dt;g.t+=dt;g.acc+=dt;const H=1/120;let n=0;while(g.acc>=H&&n++<14){g.acc-=H;g.W.t+=H;const p=g.p;g.W.moveAll(g.W.t,p.x,p.y,p.z)}this[this.st](dt);g.draw(dt,g.acc/H)}
  // in the nest
  egg(dt){const g=this.g,p=g.p,N=this.N,t=this.t,A=g.actors,E=A.e,sa=sin(this.a),ca=cos(this.a);
    const k=ss(0,1.1,t);p.px=p.x=this.x0[0]+(sa*1.9-this.x0[0])*k;p.pz=p.z=this.x0[2]+(ca*1.9-this.x0[2])*k;p.py=p.y=this.x0[1]+(N.y-this.x0[1])*k+.0;p.vx=p.vz=0;p.yaw+=adiff(this.a+PI,p.yaw)*(1-exp(-dt*8));p.pyaw=p.yaw;p.gr=true;A.pose=t<1.1?'idle':t<2.6?'give':t<5?'idle':'cheer';
    // the egg leaves the back and settles in the straw, shakes, and opens
    if(t>1.3&&!this.eggGone){if(!this.eg){this.eg=1;A.eggOn=0;A.eggFree=1;g.snd('pop')}const u=ss(1.3,2.1,t),j=t>2.6?sin(t*46)*.10*ss(2.6,4.4,t):0,q=E.egg;q.hid=0;q.x=p.x+(-p.x)*u;q.z=p.z+(-.2-p.z)*u;q.y=N.y+1.2+(-.62)*u+sin(u*PI)*.8;const c=cos(j),s=sin(j);q.m=[c,-s,0,s,c,0,0,0,1];q.s=.92;g.world.put(q);if(t>2.6){this.tk=(this.tk||0)-dt;if(this.tk<0){this.tk=.42-.06*(t-2.6);g.snd('crack');g.fx.chips(0,N.y+1,-.2,4,[.7,1,1],.5)}}}
    if(t>4.5&&!this.baby){this.hatch()}if(this.eggGone&&!E.egg.hid){A.eggFree=0;E.egg.hid=1;g.world.put(E.egg)}
    if(this.baby){const b=this.baby,q=t-4.5;b.p.set(sin(t*1.1)*.5,N.y+.9+abs(sin(t*4.5))*.35,-.2+cos(t*1.3)*.3);b.f.set(sa+sin(t*2)*.4,.2,ca+cos(t*2.3)*.4).normalize();b.step(dt,.8);b.jaw=.4+.4*sin(t*9)}
    // the mother lifts her head
    if(t>5.4&&!g.awake){g.awake=1;g.mom.col[3]=[1,.62,.10];g.mom.glow=.0;g.snd('mother')}
    if(g.awake){const m=g.mom,k=ss(5.4,7.4,t),P=g.level.dragon.pts;g.momSleep(g.t);m.sweep=1.7;const d0=m.n[0].distanceTo(m.n[1]),UPL=[0,4.6,4.5,3.6,2.4,1.2,.4];for(let i=1;i<7;i++){m.n[i].y+=UPL[i]*k;m.n[i].x*=1-.12*k*(1-i/7);m.n[i].z*=1-.12*k*(1-i/7)}v.set(0,N.y+.7,0).sub(m.n[1]).normalize();v3.subVectors(m.n[1],m.n[2]).normalize();v3.lerp(v,k*.85).normalize();const h=sin(t*1.3)*.12*k;v3.x+=h*cos(this.a);v3.z-=h*sin(this.a);v3.normalize();m.n[0].copy(m.n[1]).addScaledVector(v3,d0);for(let i=0;i<4;i++)m.up[i].lerp(UP,k).normalize();m.p.copy(m.n[0]);m.f.copy(v3);m.jaw=.1+.35*ss(6.2,6.8,t)*(1-ss(7.6,8.2,t))}
    const D=8.6,w=ss(0,2,t),ca2=this.a+.70+t*.05,tx=sin(this.a)*.6,tz=cos(this.a)*.6,q=ss(5.2,7,t);const X=sin(ca2)*(D+q*7),Z=cos(ca2)*(D+q*7),Y=N.y+3.4+q*2.6;v.set(X,Y,Z).lerp(this.c0,1-w);v2.set(tx,N.y+1.1+q*1.6,tz).lerp(this.l0,1-w);this.look(v.x,v.y,v.z,v2.x,v2.y,v2.z,58+(1-w)*4);
    if(t>8.8)this.fly1()}
  fly1(){this.fly0=1;this.st='fly';this.t=0;this.start()}
  start(){const g=this.g,N=this.N,m=g.mom;g.awake=1;m.col[3]=[1,.62,.10];if(!this.baby)this.hatch();g.actors.pose='ride';g.actors.big=1.35;g.actors.eggOn=0;g.snd('ride');g.au?.song?.('ride');this.T=25;this.ph=this.a;m.sweep=0;m.amp=.8;m.place(this.at(0,v),this.dir(0,v2));this.fl=0;g.hud?.quiet?.(2)}
  // round the tower, wide and falling
  at(u,o){const N=this.N,G=landH(0,34),e=u<.06?u*.5:u,a=this.ph+PI*.5+e*PI*2*2.9;const r=11+27*ss(0,.10,u)-8*ss(.80,1,u),y=N.y+3+6*sin(min(1,u/.10)*PI)*.8-(N.y+3-G-3.2)*(ss(.05,1,u)*.45+cl((u-.05)/.95,0,1)*.55);return o.set(sin(a)*r,y,cos(a)*r)}
  dir(u,o){const a=this.at(max(0,u-.004),new T.Vector3),b=this.at(min(1,u+.004),o);return o.sub(a).normalize()}
  fly(dt){if(dt===undefined)return this.fly1();const g=this.g,p=g.p,m=g.mom,u=min(1,this.t/this.T);this.at(u,v);m.p.copy(v);this.dir(u,v2);m.f.lerp(v2,1-exp(-dt*6)).normalize();v3.set(-v.x,0,-v.z).normalize();m.u.set(v3.x*.16,1,v3.z*.16).normalize();m.step(dt,.35+.4*sin(this.t*.9)**2,ss(.10,.2,u)*.25*(1-ss(.8,.9,u)));const wing=sin(m.phase);if(this.lw>0&&wing<=0)g.snd('flap',{big:1});this.lw=wing;
    // the knight on her neck, the little one beside
    const q=m.n[4],U1=m.up[4],R=.42*m.sc;p.px=p.x=q.x+U1.x*R;p.py=p.y=q.y+U1.y*R-.55;p.pz=p.z=q.z+U1.z*R;v3.subVectors(m.n[3],m.n[5]);p.yaw=p.pyaw=Math.atan2(v3.x,v3.z);p.vx=v3.x*4;p.vz=v3.z*4;p.vy=0;p.gr=false;
    const b=this.baby;if(b){v.copy(m.p).addScaledVector(m.f,-6-2*sin(this.t*.6)).addScaledVector(m.u,3.4+sin(this.t*1.3));v3.crossVectors(m.f,UP).normalize();v.addScaledVector(v3,5.5*sin(this.t*.45+1));v3.subVectors(v,b.p);if(v3.length()>25)b.place(v,m.f);b.p.lerp(v,1-exp(-dt*4));b.f.lerp(m.f,1-exp(-dt*5)).normalize();b.u.copy(UP);b.step(dt,1)}
    // wide shots: from outside, from behind, from above, from the village
    const a=Math.atan2(m.p.x,m.p.z),S=[[0,.40,24,13],[.22,-.50,22,14],[.46,.22,36,3],[.70,-.34,21,14]];let k=0;for(let i=0;i<S.length;i++)if(u>=S[i][0])k=i;const s=S[k];if(k!==this.k){this.k=k;this.cc=null}const A=a+s[1],r=hypot(m.p.x,m.p.z)+s[2];v.set(sin(A)*r,m.p.y+s[3],cos(A)*r);const gy=landH(v.x,v.z)+2.5;if(v.y<gy)v.y=gy;if(!this.cc)this.cc=v.clone();this.cc.lerp(v,1-exp(-dt*3));v2.copy(m.p).multiplyScalar(.80);v2.y=m.p.y-1.5;this.look(this.cc.x,this.cc.y,this.cc.z,v2.x,v2.y,v2.z,60);
    if(u>=.985)this.land()}
  // on the green, among everybody
  land(){const g=this.g,p=g.p,m=g.mom;this.st='green';this.t=0;const x=0,z=20.5,y=landH(x,z);p.place(x,y,z,0);p.set('lock');p.gr=true;g.actors.pose='cheer';g.actors.big=1;const mx=-9,mz=12.5,my=landH(mx,mz);m.sweep=1;for(let i=0;i<20;i++){const f=i/19,a=.5+f*3.0,r=9.5*f+.0;const X=mx-sin(a)*r*.9+f*3,Z=mz-cos(a)*r*.8,G=landH(X,Z);m.n[i].set(X,G+[4.6,4.4,4.0,3.5,3.0,2.7,2.5,2.4,2.3,2.1,1.9,1.6,1.3,1.1,.9,.7,.6,.5,.4,.3][i],Z);m.up[i].set(0,1,0)}m.p.copy(m.n[0]);m.f.set(.55,-.12,.8).normalize();m.u.copy(UP);this.mn=m.n.map(q=>q.clone());
    if(!this.baby)this.hatch();for(const n of g.level.npcs)if(n.y<20){n.react=40;n.rc='cheer';n.r0=n.r0||[n.x,n.z,n.yaw]}g.snd('win');g.now=null;g.setSkyNow(true);g.gather=()=>{};for(let i=0;i<3;i++)g.fx.confetti(-3+i*3,y+3,z-1,[[1.6,.4,.3],[.4,.8,1.8],[1.5,1.2,.3]][i]);g.hud?.quiet?.(0);this.sh=1}
  green(dt){const g=this.g,t=this.t,m=g.mom,p=g.p,b=this.baby;for(let i=0;i<20;i++){m.n[i].copy(this.mn[i]);m.n[i].y+=.08*sin(t*1.4-i*.3)*(1-i/19)}m.p.copy(m.n[0]);m.sweep=1.3;m.amp=.10;m.phase=1.2;m.jaw=.12+.10*sin(t*1.7);
    if(b){const a=t*1.5;v.set(p.x+sin(a)*2.2,p.y+2.4+.4*sin(t*2.3),p.z+cos(a)*1.6);b.f.subVectors(v,b.p).normalize();if(b.p.distanceTo(v)>12)b.place(v,UP);b.p.copy(v);b.f.set(cos(a),.1,-sin(a)).normalize();b.step(dt,1)}
    this.cf=(this.cf||0)-dt;if(this.cf<0){this.cf=1.6;g.fx.confetti(-5+Math.random()*10,p.y+4,p.z-2+Math.random()*4,[[1.6,.4,.3],[.4,.8,1.8],[1.5,1.2,.3]][Math.random()*3|0])}
    const k=ss(0,5,t);this.look(7.5-k*2,p.y+2.6+k*3.5,p.z+11+k*4,-1.6,p.y+2.4+k*5,p.z-6,58);if(t>2.4&&!this.told){this.told=1;g.onHome?.()}}
}
