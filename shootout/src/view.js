// Chooses clips for every soldier and hands the poses to the crowd renderer.
import {T,Q} from './gfx.js';import {landH} from './terrain.js';
const hyq=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c); // Math.hypot is many times slower
const cl=(x,a,b)=>x<a?a:x>b?b:x;const LEG={stand:'cstand',walk:'cwalk',back:'cback',strL:'cstrL',strR:'cstrR',run:'cwalk'};
const M4=new T.Matrix4(),QA=new T.Quaternion(),QB=new T.Quaternion(),V3=new T.Vector3(),UP=new T.Vector3(0,1,0);
export class ArmyView{
  constructor(army){this.a=army;this.rows=new Map();this.free=[];for(let i=army.max-1;i>=0;i--)this.free.push(i);this.f=0}
  reset(){this.rows.clear();this.free.length=0;for(let i=this.a.max-1;i>=0;i--)this.free.push(i)}
  st(u){let v=this.rows.get(u);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),hp:[0,0,0],fresh:true,ph:u.seed*3,s:{},tq:new Float32Array(64),thp:[0,0,0],pt:0,cr:0};this.rows.set(u,v)}return v}
  draw(sim,al,dt,cam,me){const A=this.a;this.t=sim.t;A.begin(cam);this.f++;for(const u of sim.units){if(u.isP&&!me)continue;if(u.st==='gone'||u.ride?.hid)continue;const v=this.st(u),s=v.s;const jump=hyq(u.x-u.px,u.z-u.pz)>3;s.x=jump?u.x:u.px+(u.x-u.px)*al;s.y=jump?u.y:u.py+(u.y-u.py)*al;s.z=jump?u.z:u.pz+(u.z-u.pz)*al;if(jump)v.fresh=true;if(u.ln&&!u.ride){s.x+=(u.hx-u.x)*.42;s.z+=(u.hz-u.z)*.42}s.scale=u.scale;s.tum=null;let ry=0;if(u.ride&&u.ride.m){/* sits in the frame of what he rides */const m=u.ride.m;QA.setFromRotationMatrix(m);V3.set(0,0,1).applyQuaternion(QA);ry=Math.atan2(V3.x,V3.z);QA.multiply(QB.setFromAxisAngle(UP,-ry));V3.set(0,.98,0).applyMatrix4(m);s.x=V3.x;s.y=V3.y-.98;s.z=V3.z;s.tum=v.tum||(v.tum=[0,0,0,1]);s.tum[0]=QA.x;s.tum[1]=QA.y;s.tum[2]=QA.z;s.tum[3]=QA.w}v.ry=ry;const dc=hyq(s.x-cam.position.x,s.z-cam.position.z);if(dc<.45&&cam.position.y-s.y<2.2&&cam.position.y>s.y-.2)continue;const zz=0,vis=A.vis(s);u.mzl=[.73,.47,.78,1.03][u.kind];{const z=u.scale||1,f=(.45+u.mzl)*z;u.mzx=s.x+Math.sin(u.yaw)*f;u.mzy=s.y+(1.46-.45*(u.cr||0))*z;u.mzz=s.z+Math.cos(u.yaw)*f}if(!vis&&dc>26){v.fresh=true;continue}
      s.kind=u.kind;s.team=u.team;s.seed=u.seed;s.flash=u.flash;v.dc=dc;const st=dc>70*Q.lod?2:1;v.ad=(v.ad||0)+dt;if(st===1||v.fresh||(this.f+u.id)%st===0){this.pose(u,v,s,v.ad);v.ad=0}else A.slide(s,v.row,s.x-v.lx,s.y-v.ly,s.z-v.lz);v.lx=s.x;v.ly=s.y;v.lz=s.z;A.put(s,v.row)}A.end()}
  pose(u,v,s,dt){const A=this.a,P=A.pack,q=v.tq,hp=v.thp;s.q=v.q;s.hp=v.hp;const rd=u.ride&&s.tum,sd=rd&&u.ride.k!=='bike'?'rdrag':'rbike';s.yaw=rd?v.ry:u.yaw;let rate=16;v.ph+=dt;hp[0]=hp[1]=hp[2]=0;v.cr+=((u.crouch?1:0)-v.cr)*Math.min(1,dt*11);
    if(u.st==='dead'){const c=P.clip(u.dieV||'dieBack');A.sample(c,Math.min(c.dur-.001,u.dead*(u.dieS||1)),q,hp,1,0,16);rate=26;v.pt+=(0-v.pt)*Math.min(1,dt*8)}
    else if(rd){// in the saddle: the whole body from the seat, the arms from the gun when there is something to shoot at
      A.sample(P.clip(sd),v.ph+u.seed*4,q,hp,1,0,16);const tw=Math.atan2(Math.sin(u.yaw-v.ry),Math.cos(u.yaw-v.ry)),hot=(u.since<1.1||u.ads>.1||u.rl>0||u.thr>0||u.pump>0)?1:0;v.hot=(v.hot||0)+(hot-(v.hot||0))*Math.min(1,dt*9);v.tw=(v.tw||0)+(cl(tw,-1.7,1.7)*v.hot-(v.tw||0))*Math.min(1,dt*12);if(v.hot>.02){A.sample(P.clip('aim'),v.ph,q,null,v.hot,3,10);A.sample(P.clip('aim'),v.ph,q,null,v.hot*.75,1,3)}
      const act=(k,t)=>{const c=P.clip(k);if(t<0||t>=c.dur)return;A.sample(c,t,q,null,cl(Math.min(t/.07,(c.dur-t)/.12),0,1),1,10);rate=34};if(u.rl>0){if(u.gun==='shotgun')act('shell',Math.min(.49,(1-u.rl/u.rlT)*.5));else act('reload',(1-u.rl/u.rlT)*1.98)}else if(u.thr>0)act('throw',(1-u.thr/u.thrT)*.74);if(u.since<.2){A.sample(P.clip('kick'),u.since,q,null,.6,1,10);rate=60}
      if(Math.abs(v.tw)>.01){turnY(q,4,v.tw*.5);turnY(q,8,v.tw*.5)}v.pt+=(u.pitch*v.hot-v.pt)*Math.min(1,dt*16)}
    else{const sp=u.spd/(u.scale||1);let legs,lt;if(u.st==='cata'){A.sample(P.clip('spoon'),v.ph,q,hp,1,0,16)}else if(!u.grounded){A.sample(P.clip('air'),v.ph,q,hp,1,0,16)}else{if(sp<.35){legs='stand';lt=v.ph}else{const m=Math.atan2(u.vx,u.vz)-u.yaw,f=Math.cos(m),r=Math.sin(m);const run=sp>2.7&&f>.35;legs=f>.45?(run?'run':'walk'):f<-.45?'back':r>0?'strL':'strR';const c=P.clip(legs);v.lp=(v.lp||0)+dt*cl(sp/c.speed,.5,run?2.15:3.0);lt=v.lp}
        A.sample(P.clip(legs),lt,q,hp,1,0,16);if(v.cr>.01)A.sample(P.clip(LEG[legs]),lt,q,hp,v.cr,0,16)}
      const run=u.run&&sp>3.4&&u.grounded;if(u.st==='cata')v.pt+=(0-v.pt)*Math.min(1,dt*16);else{A.sample(P.clip(u.cheer?'cheer':run?'runU':u.easy?'low':'aim'),run?(v.lp||0):v.ph+u.seed*4,q,null,1,1,10);v.pt+=((run||u.cheer?0:u.pitch)-v.pt)*Math.min(1,dt*16);}
      const act=(k,t,w=1)=>{const c=P.clip(k);if(t<0||t>=c.dur)return;A.sample(c,t,q,null,w*cl(Math.min(t/.07,(c.dur-t)/.12),0,1),1,10);rate=34};
      if(u.rl>0){if(u.gun==='shotgun')act('shell',Math.min(.49,(1-u.rl/u.rlT)*.5),1),rate=20;else act('reload',(1-u.rl/u.rlT)*1.98)}else if(u.thr>0)act('throw',(1-u.thr/u.thrT)*.74);else if(u.pump>0&&u.since>.12)act(u.gun==='shotgun'?'pump':'bolt',(1-u.pump/u.pumpT)*P.clip(u.gun==='shotgun'?'pump':'bolt').dur);
      if(u.since<.2&&!run){A.sample(P.clip('kick'),u.since,q,null,u.gun==='shotgun'||u.gun==='sniper'?1:.55,1,10);rate=60}if(u.flin<.38)act('flinch',u.flin,.85);
      if(v.cr>.01&&!run){const a=.10*v.cr;turn(q,4,a)}}
    // leaning out round an edge, and right down behind something low
    if(!rd&&u.st==='alive'){if(u.ln){const a=u.ln*.44;turnZ(q,4,a);turnZ(q,8,a);turnZ(q,12,-a*1.3)}if(u.dk>.02){turn(q,4,.60*u.dk);turn(q,8,.46*u.dk);turn(q,12,-.55*u.dk)}}
    // look up and down: half at the waist, half at the chest
    if(Math.abs(v.pt)>.002){turn(q,4,-v.pt*.42);turn(q,8,-v.pt*.58)}
    const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const Q0=v.q;for(let b=0;b<64;b+=4){let x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];if(k<1){const e=1-k,d=x*Q0[b]+y*Q0[b+1]+z*Q0[b+2]+w*Q0[b+3]<0?-k:k;x=Q0[b]*e+x*d;y=Q0[b+1]*e+y*d;z=Q0[b+2]*e+z*d;w=Q0[b+3]*e+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}Q0[b]=x;Q0[b+1]=y;Q0[b+2]=z;Q0[b+3]=w}for(let i=0;i<3;i++)v.hp[i]+=(hp[i]-v.hp[i])*k;A.pose(s,v.row);if(!rd&&u.st==='alive'&&u.grounded&&!u.fly&&(u.scale>1.5||v.dc<34))this.plant(u,v,s,dt);else v.sh=0;
    // where head, elbows and knees are drawn just now: what the player sees is what his bullets hit (sim.js, bullet)
    if(!rd&&u.st==='alive'&&(v.dc<70)){const D=A.W,e=u.see||(u.see=new Float32Array(21));const lx=u.ln?(u.hx-u.x)*.42:0,lz=u.ln?(u.hz-u.z)*.42:0;e[0]=s.hx-s.x+lx;e[1]=s.hy-s.y+(v.sh||0);e[2]=s.hz-s.z+lz;for(let i=0;i<6;i++){const o=LIMB[i]*12;e[3+i*3]=D[o+3]-s.x+lx;e[4+i*3]=D[o+7]-s.y+(v.sh||0);e[5+i*3]=D[o+11]-s.z+lz}u.seeT=this.t}
    // the muzzle, for flames and tracers: a little before the right hand, along the barrel
    const D=A.W,o=9*12;u.mzx=D[o+3]-D[o]*u.mzl;u.mzy=D[o+7]-D[o+4]*u.mzl+.09;u.mzz=D[o+11]-D[o+8]*u.mzl}
}
// feet on the ground: the body comes down until the foot that carries it touches, and where the ground is higher under the other one that knee bends
ArmyView.prototype.plant=function(u,v,s,dt){const A=this.a,D=A.W,c=u.scale||1,g0=landH(s.x,s.z),flat=s.y>g0+.12,G=[0,0];for(let i=0;i<2;i++){const o=(i?15:12)*12;let m=9;for(const z of SOLE){const x=D[o+3]-D[o+1]*.09+D[o+2]*z,y=D[o+7]-D[o+5]*.09+D[o+6]*z,w=D[o+11]-D[o+9]*.09+D[o+10]*z;m=Math.min(m,y-(flat?s.y:Math.max(landH(x,w),s.y-.5*c)))}G[i]=m}
  const mv=u.spd/c>.35,t=mv?-Math.min(G[0],G[1]):-Math.max(G[0],G[1]),to=cl(t,-.34*c,.12*c);v.sh=v.sh===undefined||v.sh===0?to:v.sh+(to-v.sh)*Math.min(1,dt*(mv?13:18));if(Math.abs(v.sh)<.004)return;s.y+=v.sh;let bent=0;Q9.set(v.q);if(!mv||c>1.5)for(let i=0;i<2;i++){const d=-(G[i]+v.sh)/c;if(d>.015){bent=1;const L=.843,q=Math.max(.45,L-d),a=Math.acos(Math.min(1,q/L));const b=i?52:40;turn(v.q,b,-a);turn(v.q,b+4,a*2);turn(v.q,b+8,-a)}}
  A.pose(s,v.row);if(bent)for(let i=0;i<64;i++)v.q[i]=Q9[i]};
const LIMB=[5,8,11,14,0,2],/* elbows, knees, hips, chest */SOLE=[-.05,.17],Q9=new Float32Array(64);
// turns bone b (offset in floats) about the x axis of its parent
function turn(q,b,a){const s=Math.sin(a/2),c=Math.cos(a/2),x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];q[b]=c*x+s*w;q[b+1]=c*y-s*z;q[b+2]=c*z+s*y;q[b+3]=c*w-s*x}
// the same about the axis that points forward
function turnZ(q,b,a){const s=Math.sin(a/2),c=Math.cos(a/2),x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];q[b]=c*x-s*y;q[b+1]=c*y+s*x;q[b+2]=c*z+s*w;q[b+3]=c*w-s*z}
// the same about the upright axis of its parent
function turnY(q,b,a){const s=Math.sin(a/2),c=Math.cos(a/2),x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];q[b]=c*x+s*z;q[b+1]=c*y+s*w;q[b+2]=c*z-s*x;q[b+3]=c*w-s*y}
