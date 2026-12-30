// Draws the living: the knight with the egg on the back, the people on the tower, the goose. Chooses clips, blends them, squashes and leans.
import {Q} from './gfx.js';import {KIND} from './army.js';import {K,adiff} from './player.js';import {rot,mul} from './phys.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,{sin,cos,PI,exp,hypot,max,min,abs}=Math;
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qx=a=>[sin(a/2),0,0,cos(a/2)],qz=a=>[0,0,sin(a/2),cos(a/2)];
class Rig{constructor(row){this.row=row;this.q=new Float64Array(64);this.hp=[0,0,0];this.tq=new Float64Array(64);this.thp=[0,0,0];this.fresh=true;this.s={q:this.q,hp:this.hp,scale:1,seed:0,flash:0,team:0,sq:1}}
  blend(k){const q=this.tq,Q0=this.q;if(this.fresh)k=1;this.fresh=false;for(let b=0;b<64;b+=4){let x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];if(k<1){const e=1-k,d=x*Q0[b]+y*Q0[b+1]+z*Q0[b+2]+w*Q0[b+3]<0?-k:k;x=Q0[b]*e+x*d;y=Q0[b+1]*e+y*d;z=Q0[b+2]*e+z*d;w=Q0[b+3]*e+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}Q0[b]=x;Q0[b+1]=y;Q0[b+2]=z;Q0[b+3]=w}for(let i=0;i<3;i++)this.hp[i]+=(this.thp[i]-this.hp[i])*k}}
export class Actors{
  // props: the pieces that belong to the egg, already in the world's lists
  constructor(army,world,egg){this.a=army;this.w=world;this.e=egg;this.me=new Rig(0);this.rigs=new Map();this.row=2;this.gh=new Rig(1);this.lp=0;this.t=0;this.sq=1;this.sv=0;this.lean=[0,0];this.tr=0;this.wob=[0,0,0];this.wv=[0,0,0];this.pv=[0,0,0];this.bl=0;this.f=0;this.st='';this.sT=0;this.flap=0;this.eggOn=1;this.stage=0;this.pm=new Float64Array(9);this.em=new Float64Array(9)}
  hit(v){this.sv+=v}
  // p: the body, al: how far between two steps
  hero(p,al,dt,gone){const A=this.a,P=A.pack,r=this.me,s=r.s;this.t+=dt;const X=p.px+(p.x-p.px)*al,Y=p.py+(p.y-p.py)*al+(p.poff+(p.off-p.poff)*al||0),Z=p.pz+(p.z-p.pz)*al,yaw=p.pyaw+adiff(p.yaw,p.pyaw)*al;s.x=X;s.y=Y;s.z=Z;s.yaw=yaw;s.kind=KIND.hero;s.team=0;s.scale=this.big||1;
    if(p.st!==this.st){this.ps=this.st;this.st=p.st;this.sT=0}this.sT+=dt;const q=r.tq,hp=r.thp;hp[0]=hp[1]=hp[2]=0;let rate=18,tum=null;const v=hypot(p.vx,p.vz),st=p.st;let lx=0,lz=0;
    // acceleration seen from the knight, for the lean
    const ax=(p.vx-this.pv[0])/max(dt,.004),az=(p.vz-this.pv[2])/max(dt,.004);this.pv[0]=p.vx;this.pv[2]=p.vz;const fw=ax*sin(yaw)+az*cos(yaw),sd=-ax*cos(yaw)+az*sin(yaw);
    if(st==='run'&&(p.gr||p.cy>.04&&p.vy<=0&&p.airT<.08)){const land=this.landT;if(land>0){this.landT-=dt}
      if(v<.35){A.sample(P.clip('stand'),this.t,q,hp,1,0,16);A.sample(P.clip('idle'),this.t,q,null,1,1,10)}
      else{const run=v>2.6,c=P.clip(run?'run':'walk'),cad=run?cl(v/c.speed,.9,1.95):cl(v/c.speed,.6,2.2);const lp0=this.lp;this.lp+=dt*cad/c.dur;A.sample(c,this.lp*c.dur,q,hp,1,0,16);const u=P.clip(run?'runH':'walkH');A.sample(u,this.lp*u.dur,q,null,1,1,10);hp[1]-=.02;
        if((this.lp*2|0)!==(lp0*2|0)&&this.onStep)this.onStep(v,p.gm);lx=cl(.05+fw*.006,-.28,.30)+(run?.08:0);lz=cl(sd*.011,-.30,.30)}
      rate=20}
    else if(st==='run'){const f=p.fluv;if(f)A.sample(P.clip('flut'),this.t*1.15,q,hp,1,0,16),rate=22;else if(p.vy>1.5||p.jT<.12)A.sample(P.clip('up'),min(.49,p.airT),q,hp,1,0,16),rate=24;else A.sample(P.clip('fall'),this.t*cl(1+(-p.vy-6)*.05,1,2),q,hp,1,0,16),rate=13;lx=cl(p.vy*-.012,-.12,.2)*(f?0:1)+cl(v*.018,0,.14);lz=cl(sd*.008,-.25,.25)}
    else if(st==='dive'){A.sample(P.clip('dive'),min(.72,this.sT),q,hp,1,0,16);rate=30;lx=cl(-p.vy*.03,-.25,.55)}
    else if(st==='slide'){A.sample(P.clip('slide'),this.t,q,hp,1,0,16);rate=30}
    else if(st==='tum'||st==='fly'){A.sample(P.clip('tum'),this.t*1.4,q,hp,1,0,16);rate=16;this.tr+=dt*(st==='fly'?7.5:cl(5+abs(p.vy)*.22,5,13));tum=qm(qx(this.tr),qz(sin(this.t*2.3)*.5))}
    else if(st==='down'){const c=P.clip('splat'),left=p.cT-p.stT;if(left<.34)A.sample(P.clip('getup'),.34-left,q,hp,1,0,16);else A.sample(c,min(1.39,p.stT),q,hp,1,0,16);rate=left<.34?26:34}
    else if(st==='hang'){A.sample(P.clip('hang'),this.t,q,hp,1,0,16);rate=30}
    else if(st==='climb'){A.sample(P.clip('climb'),p.stT/p.cT*.39,q,hp,1,0,16);rate=30}
    else if(st==='rope'){A.sample(P.clip('rope'),this.t,q,hp,1,0,16);rate=22;if(p.rope){const a=p.ropeTop(p.rope,[0,0,0]),dx=a[0]-p.hx,dy=a[1]-p.hy,dz=a[2]-p.hz,l=hypot(dx,dy,dz)||1,f=(dx*sin(yaw)+dz*cos(yaw))/l,g=(-dx*cos(yaw)+dz*sin(yaw))/l;lx=Math.atan2(f,dy/l);lz=Math.atan2(g,dy/l);this.lean[0]=lx;this.lean[1]=lz;/* the hands stay on the rope */const h=1.92-.98;s.x+=dx/l*h-0;s.y+=(dy/l-1)*h;s.z+=dz/l*h;s.x-=0}}
    else if(st==='zip'){A.sample(P.clip('zip'),this.t,q,hp,1,0,16);rate=20}
    else if(st==='lock'){const c=this.pose||'idle';if(c==='idle')A.sample(P.clip('stand'),this.t,q,hp,1,0,16);A.sample(P.clip(c),this.t,q,c==='idle'?null:hp,1,c==='idle'?1:0,c==='idle'?10:16);rate=12}
    // lean eases, the tumble comes to rest upright
    const k=1-exp(-dt*(st==='rope'?30:9));this.lean[0]+=(lx-this.lean[0])*k;this.lean[1]+=(lz-this.lean[1])*k;
    if(!tum){if(abs(this.tr)>.01){this.tr=adiff(this.tr,0);this.tr*=exp(-dt*(st==='down'||st==='slide'?40:14))}const a=this.lean[0]+this.tr;tum=abs(a)+abs(this.lean[1])>.004?qm(qx(a),qz(this.lean[1])):null;if(tum&&st!=='rope'){/* feet stay put: turn about the soles, not the hips */const g=.98;if(p.gr){const f=sin(a)*g,b=sin(this.lean[1])*g;s.x+=sin(yaw)*f+cos(yaw)*b;s.z+=cos(yaw)*f-sin(yaw)*b;s.y-=(1-cos(a)*cos(this.lean[1]))*g}}}
    s.tum=tum;r.blend(1-exp(-dt*rate));
    // squash and stretch: a spring
    this.sv+=((1-this.sq)*420-this.sv*24)*dt;this.sq=cl(this.sq+this.sv*dt,.62,1.32);s.sq=this.sq;s.flash=max(0,(s.flash||0)-dt*3);
    A.pose(s,r.row);if(!gone)A.put(s,r.row);this.gone=gone;this.egg(p,s,dt)}
  // the egg rides on the chest bone with a spring of its own
  egg(p,s,dt){const W=this.a.W,o=24,E=this.e,J=[0,1.26,-.01],h=1/Math.sqrt(s.sq);const fix=(x,y,z)=>[s.x+(x-s.x)*h,s.y+(y-s.y)*s.sq,s.z+(z-s.z)*h];
    const cx=W[o+3],cy=W[o+7],cz=W[o+11];if(this.cp){const d=max(dt,.004);for(let i=0;i<3;i++){const c=[cx,cy,cz][i],v=(c-this.cp[i])/d,a=cl((v-this.cv[i])/d,-240,240);this.cv[i]=v;this.cp[i]=c;this.wv[i]+=(-this.wob[i]*340-this.wv[i]*17-a*.35)*dt;this.wob[i]=cl(this.wob[i]+this.wv[i]*dt,-.11,.11)}}else{this.cp=[cx,cy,cz];this.cv=[0,0,0]}
    const L=(x,y,z)=>{const q=fix(cx+W[o]*x+W[o+1]*y+W[o+2]*z,cy+W[o+4]*x+W[o+5]*y+W[o+6]*z,cz+W[o+8]*x+W[o+9]*y+W[o+10]*z);return[q[0]+this.wob[0],q[1]+this.wob[1],q[2]+this.wob[2]]};
    const M=[W[o],W[o+1],W[o+2],W[o+4],W[o+5],W[o+6],W[o+8],W[o+9],W[o+10]],put=(p,at,m,sc)=>{p.x=at[0];p.y=at[1];p.z=at[2];p.m=m;p.s=sc;p.hid=0;this.w.put(p)},t=this.t;
    const on=this.eggOn&&!this.gone,panic=p.st==='tum'||p.st==='fly',jig=panic?sin(t*47)*.05:0;const em=mul(this.em,M,rot(this.pm,0,-.10+this.wv[2]*.0,jig));const c=L(0,.10,-.46);
    if(!on){for(const k in E)if(k!=='egg'||!this.eggFree)[].concat(E[k]).forEach(q=>{if(!q.hid){q.hid=1;this.w.put(q)}});return}
    put(E.egg,c,em,.92);put(E.strap,c,em,.92);this.ec=c;this.em2=em;
    const at=(x,y,z)=>[c[0]+em[0]*x+em[1]*y+em[2]*z,c[1]+em[3]*x+em[4]*y+em[5]*z,c[2]+em[6]*x+em[7]*y+em[8]*z];
    const wing=p.wings||this.showWings;if(wing){const f=p.fluv,g=f?1:panic?1:p.gr?0:.35;this.fa=(this.fa||0)+(g-(this.fa||0))*(1-exp(-dt*14));this.flap+=dt*(f?46:panic?52:16);const a=.25-.75*(1-this.fa)+sin(this.flap)*(1.05*this.fa+.05),sc=(this.wingS=min(1,(this.wingS||0)+dt*1.6))*1.0;E.wings.forEach((w,i)=>{const sd=i?-1:1;const m=mul(new Float64Array(9),em,mul(new Float64Array(9),rot([],i?PI:0),rot([],-.35+.5*(1-this.fa)*1,0,a)));put(w,at(sd*.33,.10,-.02),m,1.25*sc)})}else E.wings.forEach(w=>{if(!w.hid){w.hid=1}});
    // eyes through the crack: they look back at whoever follows
    if(this.stage>=1){this.bl-=dt;if(this.bl<-.13)this.bl=1.2+Math.random()*3;const o=this.bl<0?max(.08,abs(this.bl+.065)/.065):1,wide=panic?1.25:p.fluv?1.1:1;const m=mul(new Float64Array(9),em,rot([],PI+sin(t*.7)*.12,.12,0));put(E.eyes,at(0,.13,-.385),m,[1.05*wide,o*1.05*wide,1.05])}else if(!E.eyes.hid)E.eyes.hid=1}
  // people on the tower; those near a falling knight look and laugh or cheer
  people(list,p,dt,cam){const A=this.a,P=A.pack;this.f++;for(const n of list){const dx=n.x-cam.position.x,dy=n.y-cam.position.y,dz=n.z-cam.position.z,d=hypot(dx,dy,dz);if(d>(Q.level?150:80))continue;const s0=this.sn||(this.sn={x:0,y:0,z:0,scale:1});s0.x=n.x;s0.y=n.y;s0.z=n.z;s0.scale=n.s;if(!A.vis(s0)){continue}let r=this.rigs.get(n.id);if(!r){if(this.row>=A.max)continue;r=new Rig(this.row++);r.ph=(n.id*1.37)%5;this.rigs.set(n.id,r)}
      const s=r.s;s.x=n.x;s.y=n.y;s.z=n.z;s.kind=KIND[n.kind];s.team=n.pal;s.scale=n.s;s.seed=(n.id*.37)%1;const px=p.x-n.x,py=p.y-n.y,pz=p.z-n.z,pd=hypot(px,pz);
      let clip=n.clip;if(n.react>0){n.react-=dt;clip=n.rc}const c=P.clip(clip);r.ph+=dt*(clip==='cheer'?.85+s.seed*.3:1);let y=n.yaw;if(!n.fix&&pd<22&&pd>.6&&abs(py)<14)y=Math.atan2(px,pz);n.cy=n.cy===undefined?y:n.cy+adiff(y,n.cy)*(1-exp(-dt*3));s.yaw=n.cy;
      if(d<34||(this.f+n.id)%3===0||r.fresh){const q=r.tq,hp=r.thp;hp[0]=hp[1]=hp[2]=0;const full=clip==='cheer'||clip==='sit'||clip==='limp';if(!full)A.sample(P.clip('stand'),r.ph,q,hp,1,0,16);A.sample(c,r.ph,q,full?hp:null,1,full?0:1,full?16:10);r.blend(1-exp(-dt*(d<34?12:30)));s.tum=null;A.pose(s,r.row)}A.put(s,r.row)}}
}
