// The eye behind the knight: follows softly, keeps the wall out of the way, swings round by itself when the hand is off it, steps back in a fall.
import {n3} from './phys.js';import {adiff} from './player.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,{sin,cos,exp,hypot,PI,max,min,abs}=Math;
// what can stand in the way of the eye: walls and floors, not small things that swing past
const near=(W,x,y,z,R)=>{W.near(x,y,z,R);const C=W.cand;let n=0;for(let i=0;i<C.length;i++){const c=C[i];if(c.R<.8||c.body&&!c.body.o.always&&c.R<3.6)continue;C[n++]=c}C.length=n};
export class Eye{
  constructor(cam){this.c=cam;this.yaw=PI;this.pitch=-.16;this.d=7.4;this.dist=7.4;this.x=this.y=this.z=0;this.ty=0;this.fov=60;this.idle=9;this.shake=0;this.sh=0;this.cut=null;this.k=0}
  look(dx,dy){this.yaw-=dx;this.pitch=cl(this.pitch+dy,-1.25,.95);this.idle=0}
  snap(p){this.x=p.x;this.y=p.y+1.55;this.z=p.z;this.ty=this.y;this.dist=this.d;this.k=1}
  bump(v){this.shake=min(.5,this.shake+v)}
  update(dt,p,al,W,o={}){const X=p.px+(p.x-p.px)*al,Y=p.py+(p.y-p.py)*al+p.off,Z=p.pz+(p.z-p.pz)*al,air=!p.gr&&p.st!=='hang'&&p.st!=='climb',falling=p.st==='tum'||p.vy<-17;
    this.idle+=dt;
    // height: small hops do not move the eye much, a floor and a fall do
    const want=Y+1.5,dy=want-this.y;let ky=p.gr||p.st==='hang'||p.st==='climb'?9:falling?16:abs(dy)>1.7?6+(abs(dy)-1.7)*5:2.6;if(p.st==='zip'||p.st==='rope'||p.st==='lock'||p.st==='fly')ky=12;this.y+=dy*(1-exp(-dt*ky));const kx=1-exp(-dt*(falling?26:20));this.x+=(X-this.x)*kx;this.z+=(Z-this.z)*kx;
    // by itself the eye stays outside the tower and looks in at it, turned a little toward the next step; a hand on the mouse or the glass always wins
    const v=hypot(p.vx,p.vz),wait=o.touch?.9:o.mouse?2.6:1.0;if(this.idle>wait&&!o.hold&&o.aim!=null&&!(this.wt>0)){const q=adiff(o.aim,this.yaw),near=this.dist<this.d*.6,R=(near?4.6:air?1.0:v>1?1.7:1.1)*(o.touch?1.15:1)*(o.rate||1),m=abs(q);this.yaw+=Math.sign(q)*min(m,(1-exp(-dt*R))*min(m,1.3));const pw=falling?-.62:o.pitch??-.14;this.pitch+=(pw-this.pitch)*(1-exp(-dt*(falling?2.4:1.0)))}
    else if(falling&&this.idle>.4)this.pitch+=(-.62-this.pitch)*(1-exp(-dt*2.2));
    const wd=(o.dist||7.4)*(falling?1.5:p.st==='zip'||p.st==='fly'?1.35:1);this.d+=(wd-this.d)*(1-exp(-dt*3));this.fov+=(((o.fov||60)+(falling?14:p.st==='zip'||p.st==='dive'||p.st==='fly'?9:cl((v-6.7)*1.2,0,8)))-this.fov)*(1-exp(-dt*5));
    const cp=cos(this.pitch),dx=-sin(this.yaw)*cp,dY=-sin(this.pitch),dz=-cos(this.yaw)*cp;
    // a little to the right and up, so the tower ahead stays in view
    near(W,this.x+dx*this.d*.5,this.y+dY*this.d*.5,this.z+dz*this.d*.5,this.d*.5+1.2);let free=W.trace(this.x,this.y,this.z,dx,dY,dz,this.d,.26);if(free<1.9)free=1.9;this.dist=free<this.dist?this.dist+(free-this.dist)*(1-exp(-dt*15)):this.dist+(free-this.dist)*(1-exp(-dt*3.2));
    // hemmed in: feel for the side with the most room and turn there
    this.ft=(this.ft||0)-dt;if(this.ft<0){this.ft=.1;if(free<this.d*.5){let b=free+.8,bo=0;for(const u of[.5,-.5,1,-1,1.6,-1.6]){const y=this.yaw+u,ax=-sin(y)*cp,az=-cos(y)*cp;near(W,this.x+ax*this.d*.5,this.y+dY*this.d*.5,this.z+az*this.d*.5,this.d*.5+1.2);const f=W.trace(this.x,this.y,this.z,ax,dY,az,this.d,.26)-abs(u)*.8;if(f>b){b=f;bo=u}}this.want=bo;this.wt=bo?.55:0}}
    if(this.wt>0){this.wt-=dt;if(this.idle>.5&&!o.hold)this.yaw+=Math.sign(this.want)*dt*3.6}
    const c=this.c;let sx=0,sy=0;if(this.shake>.001){this.sh+=dt*38;sx=sin(this.sh*1.1)*this.shake*.12;sy=sin(this.sh*1.7+1)*this.shake*.16;this.shake*=exp(-dt*7)}
    c.position.set(this.x+dx*this.dist,this.y+dY*this.dist+.15,this.z+dz*this.dist);c.rotation.order='YXZ';c.rotation.set(this.pitch+sy*.2,this.yaw+PI+sx*.2,sx*.12);if(abs(c.fov-this.fov)>.02){c.fov=this.fov;c.updateProjectionMatrix()}c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert()}
}
