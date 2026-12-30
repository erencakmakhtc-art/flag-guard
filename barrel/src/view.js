// Turns the state of the game into poses: who bends down, who trembles, whose legs show under which barrel.
import {KINDS} from './data.js';import {landH} from './terrain.js';import {T} from './gfx.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),lerp=(a,b,t)=>a+(b-a)*t;
const KNIGHT=0,SPEAR=1,BRUTE=2,HIDER=3,LEGS=4;
// when the blow lands in each recording
const HIT={thrust:.54,chop:.60,slashA:.55,slashB:.52,kick:.48};
const qa=new T.Quaternion(),qb=new T.Quaternion(),E=new T.Euler();
export class View{
  constructor(army,world,fx){this.a=army;this.w=world;this.fx=fx;this.rows=new Map();this.free=[];for(let i=army.max-1;i>=0;i--)this.free.push(i);this.slots={}}
  reset(world){if(world)this.w=world;this.rows.clear();this.free.length=0;for(let i=this.a.max-1;i>=0;i--)this.free.push(i);this.slots={}}
  st(u,n=0){const key=n?u.id+1000*n:u.id;let v=this.rows.get(key);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),hp:[0,0,0],fresh:true,ph:u.seed*3,lp:0,s:{},tq:new Float32Array(64),thp:[0,0,0]};this.rows.set(key,v)}return v}
  row(it){for(let i=it.list.length-1;i>=0;i--){const w=it.list[i].own;if(!w||w.dead)return i}return-1}
  // the wearable things that were moved, worn or broken since the last picture
  things(sim){const W=this.w;for(const o of sim.objs){/* rows of broken things are handed on to new ones */if(o.p&&o.p.own!==o){if(o.dead)continue;o.p=null}if(!o.p){if(o.dead)continue;const it=W.ob[o.k],i=this.row(it);if(i<0)continue;const p=it.list[i];o.row=i;o.p=p;p.own=o;p.s=p.sx=p.sy=1;p.rx=p.rz=0;p.off=undefined;p.team=o.team??p.team}
        const p=o.p,it=W.ob[o.k];const off=!!o.dead,K=KINDS[o.k];let y=landH(o.x,o.z),rz=0;if(K.alive&&!off){const g=o.sp||0;o.gt=(o.gt||0)+g*.09;y+=Math.abs(Math.sin(o.gt*5))*.05*Math.min(1,g);rz=Math.sin(o.gt*5)*.07*Math.min(1,g);p.rx=g<.1&&o.k==='hen'&&Math.sin(sim.t*3+o.w*0+o.x*9)>.55?.55:g<.1&&o.k==='sheep'&&Math.sin(sim.t*.9+o.x*5)>.3?.22:0}
        const hl=o===this.hl?1:0;if(p.off!==off||p.x!==o.x||p.z!==o.z||p.yaw!==o.yaw||p.hl!==hl||p.rz!==rz||K.alive){p.off=off;p.x=o.x;p.z=o.z;p.y=y;p.yaw=o.yaw;p.hl=hl;p.rz=rz;W.place(it,o.row)}}}
  // the thing a hider wears has a row of its own among the real ones, so nothing tells it apart
  prop(h,kind){const W=this.w,k=h.id;let s=this.slots[k];if(s&&s.k!==kind){s.p.off=true;s.p.own=null;W.ob[s.k].dirty=true;s=null;delete this.slots[k]}if(!kind)return null;if(!s){const it=W.ob[kind];const i=this.row(it);if(i<0)return null;it.list[i].rx=0;s=this.slots[k]={k:kind,it,i,p:it.list[i]};s.p.own=h}s.p.off=false;return s}
  draw(sim,al,dt,cam){const A=this.a,W=this.w;A.begin(cam);this.ne=0;this.things(sim);for(const h of sim.hs)this.hider(sim,h,al,dt,cam);for(const k of sim.ks)this.man(sim,k,al,dt,cam);for(let i=this.ne;i<(this.pe||0);i++){W.eye.list[i].off=true;W.pup.list[i].off=true;W.eye.dirty=W.pup.dirty=true}this.pe=this.ne;const P=W.pur;P.list.forEach((p,i)=>{const q=sim.pur[i];if(!q){if(!p.off){p.off=true;P.dirty=true}return}p.off=false;p.x=q.x;p.z=q.z;p.y=.10+.09*Math.abs(Math.sin(sim.t*3+q.id));p.yaw=sim.t*1.6+q.id;p.s=1.15*sm(0,.25,q.t)*(q.t>30?.7+.3*Math.sin(q.t*14):1);p.hl=.35+.25*Math.sin(sim.t*5);W.place(P,i)});A.end()}
  eyes(h,kind,x,y,z,yaw,s,rx,rz,sq,look,sim,v,dt,n){const K=KINDS[kind],W=this.w;let e=K.eye;if(this.ne+2>W.eye.list.length)return;
    // on round things the eyes wander to the side that matters; on square ones they jump from face to face
    let ey=yaw;if(K.rd){let want=n?n.a:yaw;if(h.me&&sim.ph==='hide'){const c=this.camYaw||0;want=c+cl(n?wrap(n.a-c)*.75:wrap(yaw-c)*.45,-.85,.85)}if(K.rd===1){v.ey=v.ey===undefined||v.ek!==kind?want:v.ey+wrap(want-v.ey)*Math.min(1,dt*7);v.ek=kind;ey=v.ey}else{const r=wrap(want-yaw),f=v.ef??0;if(v.ek!==kind||Math.abs(wrap(r-f*Math.PI/2))>.98){const g=((Math.round(r/(Math.PI/2))%4)+4)%4;if(g!==f&&v.ek===kind)h.blink=-.01;v.ef=g;v.ek=kind}ey=yaw+(v.ef||0)*Math.PI/2;if(v.ef%2)e=[e[0],K.side,e[2],e[3]]}look=n?[wrap(n.a-ey)*1.1,look[1]]:look}
    E.set(rx,yaw,rz,'YXZ');qa.setFromEuler(E);if(ey!==yaw){E.set(0,ey-yaw,0,'YXZ');qa.multiply(qb.setFromEuler(E))}yaw=ey;let op=h.blink<0?.08:1;if(sim.ph==='seek')op=Math.min(op,sm(0,.35,h.eyes));if(h.scare>0||h.fear>.5)op*=1.15;if(h.hold)op*=.55;if(op<.05)return;
    for(const d of[-1,1]){const i=this.ne++,p=W.eye.list[i],q=W.pup.list[i],v=new T.Vector3(d*e[2]*s,e[0]*s*sq,e[1]*s).applyQuaternion(qa),k=e[3]*s;const sz=k*1.0;p.off=q.off=false;p.x=x+v.x;p.y=y+v.y;p.z=z+v.z;p.yaw=yaw+d*.10;p.rx=rx;p.rz=rz;p.s=sz;p.sx=1;p.sy=op;W.place(W.eye,i);
      const lx=cl(look[0],-1,1)*.036,ly=cl(look[1],-1,1)*.036,f=new T.Vector3((d*e[2]+lx*e[3])*s,(e[0]*sq+ly*e[3]*Math.min(1,op))*s,(e[1]+.046*e[3])*s).applyQuaternion(qa);q.x=x+f.x;q.y=y+f.y;q.z=z+f.z;q.yaw=yaw+d*.10+lx*4;q.rx=rx;q.rz=rz;q.s=k*(h.fear>.4||h.scare>0?.72:1);q.sx=1;q.sy=Math.min(1,op*1.2);W.place(W.pup,i)}}
  hider(sim,h,al,dt,cam){if(h.demo!==undefined){h.spd=h.demo===2?3.7:h.demo===1?KINDS[h.kind].v*.9:0;h.run=h.demo===2;h.up+=((h.demo?1:0)-h.up)*Math.min(1,dt*9)}const W=this.w,x=h.px+(h.x-h.px)*al,z=h.pz+(h.z-h.pz)*al,yaw=h.pyaw+wrap(h.yaw-h.pyaw)*al,g=landH(x,z);const v=this.st(h),o=h.mode==='obj';v.r=(v.r||0)+((o&&h.run?1:0)-(v.r||0))*Math.min(1,dt*13);v.p=(v.p||0)+((h.hop>0?1:0)-(v.p||0))*Math.min(1,dt*(h.hop>0?17:11));
    if(!o){this.prop(h,null);v.r=0;v.p=0;let y=g;const mt=h.mt;let c='hIdle',full=1,t=v.ph,up=null,rate=15,s=1;v.ph+=dt;switch(h.mode){
        case'pop':c='fly';y+=Math.sin(cl(mt/.42,0,1)*Math.PI)*1.15;break;case'tumble':c='dieSpin';t=mt<.5?mt*1.35:Math.max(0,.68-(mt-.5)*1.5);y+=Math.sin(cl(mt/.35,0,1)*Math.PI)*.5;rate=26;break;case'dive':c='dive';t=mt;y+=h.y;rate=30;s=1-.55*sm(.26,.42,mt);break;
        case'lead':c='walk';up='handsup';t=v.lp=v.lp+dt*(h.spd/1.09)*.75;if(h.spd<.3)c='stand';break;case'caged':c='sulk';y+=h.y;if(mt<1.1){c='fly';y+=1.6*(1-sm(0,.5,mt))}break;case'dance':c=h.id%3===1?'rump':'dance';y+=Math.abs(Math.sin(v.ph*6.28))*.07;break;
        default:if(h.spd>.6){c=h.spd>2.6?'run':'walk';t=v.lp=v.lp+dt*h.spd/(h.spd>2.6?2.63:1.09)*(h.spd>2.6?.72:1);up=h.spd>2.6?'panic':'hRun'}else c='hIdle',up=null}
      this.pose(v,h,HIDER,x,y,z,yaw,s,c,t,up,up==='panic'?v.ph*1.15:v.ph,rate,dt,cam,[0,0]);W.shade(x,z,.55*s,.42*(1-cl((y-g)*.6,0,.7)));return}
    // inside something
    const kind=h.kind,K=KINDS[kind],slot=this.prop(h,kind);if(!slot)return;const p=slot.p;const r=v.r,up=h.roll>0?0:h.up,ph=v.lp;let lift=up*K.up,s=1,rx=0,rz=0,y=g,sx=1,sy=1,ex=0,ez=0;if(h.wx===undefined||h.wk!==kind){h.wk=kind}
    const step=h.spd/(K.v*.8);v.lp+=dt*(h.spd/(1.75*K.legs));const wob=Math.sin(v.lp/.4*Math.PI*2);rz+=wob*.075*up*(1-r);y+=Math.abs(Math.cos(v.lp/.4*Math.PI*2))*.035*up;
    if(r>.01){const w=Math.sin(v.lp*9);lift=lerp(lift,K.run[0],r);s=lerp(1,K.run[1],r);rz+=w*.09*r;rx+=.10*r;y+=Math.abs(w)*.06*r}
    // the lid pops: up jumps a head, waves and is gone again
    const hop=h.hop>0?1-h.hop/.7:0;if(v.p>.02){const q=Math.abs(Math.sin(hop*Math.PI*2));y+=q*.30*v.p*(1-r);sy*=1+(.16*q-.10)*v.p;sx*=1-.06*q*v.p;rz+=Math.sin(hop*19)*.13*v.p}
    if(h.jig>0){const j=Math.min(1,h.jig),n=sim.t*47+h.id*9;ex=Math.sin(n)*.020*j+Math.sin(n*1.7)*.008*j;ez=Math.cos(n*1.3)*.016*j;rz+=Math.sin(n*.9)*.034*j;h.jig=Math.max(0,h.jig-dt*1.6)}
    if(h.hold){const q=1-sm(0,.18,1-h.breath);v.hb=lerp(v.hb||0,1,Math.min(1,dt*14))}else v.hb=lerp(v.hb||0,0,Math.min(1,dt*9));sx*=1-.055*(v.hb||0);sy*=1+.05*(v.hb||0);if(!h.hold&&up<.05&&!(h.me===undefined&&sim.ph==='seek')){const b=Math.sin(sim.t*2.6+h.id*2)*.006*(sim.ph==='seek'?0:1);sy*=1+b}
    if(h.gasp>0){const q=Math.sin(cl((1.5-h.gasp)/.35,0,1)*Math.PI);sx*=1+.13*q;sy*=1-.10*q}
    if(h.roll>0){rx=h.spin;y+=K.r*.98;ex=0;ez=0}
    p.x=x+ex;p.z=z+ez;p.y=y+lift;p.yaw=yaw;p.rx=rx;p.rz=rz;p.s=s;p.sx=sx;p.sy=sy;p.team=h.kteam??h.team;p.hl=h.me&&sim.ph==='hide'?(this.meHl||0):0;
    if(h.roll>0){/* on its side: the middle of the thing is the axle */const c=Math.cos(rx),q=Math.sin(rx),m=K.h/2;p.x-=Math.sin(yaw)*q*m;p.z-=Math.cos(yaw)*q*m;p.y=g+K.r*1.02+Math.max(0,Math.abs(c))*(m-K.r)*.9-c*m}
    W.place(slot.it,slot.i);
    if(!(h.roll>0)){const n=this.near(sim,h);const lk=n?[wrap(n.a-yaw)*1.1,n.d<4?.35:.1]:[Math.sin(sim.t*.7+h.id)*.7,0];this.eyes(h,kind,p.x,p.y,p.z,yaw,s,rx,rz,sy,lk,sim,v,dt,n)}
    W.shade(x,z,K.r*1.35,.50*(1-.4*r));if(h.me&&!h.ghost&&sim.ph==='hide'&&sim.st!=='end')W.shade(x,z,K.r*1.55+.16,-1);
    if(r>.35){const v2=this.st(h,1);v2.lp=(v2.lp||0)+dt*h.spd/2.63*.80;v2.ph+=dt;this.pose(v2,h,HIDER,x,g,z,yaw,1,'run',v2.lp,'panic',v2.ph,18,dt,cam,[0,-.05])}
    else if(v.p>.05){const v2=this.st(h,2);v2.ph+=dt;const q=v.p;this.pose(v2,h,HIDER,x,g-lerp(1.25,Math.max(-.02,.02+(K.h-1.05)*.9),q)+(K.h>1.2?(K.h-1.2)*q:0),z,yaw,.94,'hIdle',0,'wave',v2.ph,20,dt,cam,[Math.sin(v2.ph*9)*.5,-.2]);if(K.h<1&&q>.4);}
    else if(up>.04&&!(h.roll>0)){const v2=this.st(h,1);v2.ph+=dt;const f=.40+.60*sm(0,.8,up);this.pose(v2,h,LEGS,x,g,z,yaw,K.legs*f,'sneak',v.lp,null,0,30,dt,cam,[0,0])}}
  near(sim,h){let b=null;if(sim.ph==='seek'&&!sim.kp)return null;for(const k of sim.ks){const d=Math.hypot(k.x-h.x,k.z-h.z);if(d<14&&(!b||d<b.d))b={d,a:Math.atan2(k.x-h.x,k.z-h.z)}}return b}
  man(sim,k,al,dt,cam){const x=k.px+(k.x-k.px)*al,z=k.pz+(k.z-k.pz)*al,yaw=k.pyaw+wrap(k.yaw-k.pyaw)*al,g=landH(x,z),v=this.st(k),S=k.type==='sword'?'S':'P',sp=k.spd/k.scale;v.ph+=dt;let c='stand',t=v.ph,up,ut=v.ph+k.seed*4,rate=14,full=null,ft=0,w=1,y=g;
    if(sp>.3){const run=sp>2.45;c=run?(k.type==='captain'&&k.st!=='scared'?'runM':'run'):'walk';v.lp+=dt*sp/(run?2.63:1.09)*(run?.74:.86);t=v.lp;up=k.st==='scared'?'panic':k.type==='sword'?(run?'sRun':'sIdle'):k.type==='spear'?(run?'pRun':'holdW'):run?null:'holdW';if(up==='sRun'||up==='pRun')ut=t*.93;if(up==='holdW')ut=t*.77}
    else up=k.type==='sword'?'sIdle':'hold';
    const st=k.st;let look=[k.head||0,.04];
    if(st==='count'&&!k.me||st==='count'&&k.me){full='count'+S;ft=v.ph;look=[0,0]}
    else if(st==='inspect'&&k.ins){const q=k.looking||0;v.pk=lerp(v.pk||0,q,Math.min(1,dt*9));if(k.ins.lv&&k.ins.lt<k.ins.lw)v.pk=lerp(v.pk,0,Math.min(1,dt*9));else if(v.pk<.5&&sp<.3){up='scratch'+S;ut=v.ph}if(v.pk>.03){full='peer'+S;ft=v.ph;w=sm(0,1,v.pk)}look=[k.head*(1-v.pk),.04]}
    else v.pk=0;
    if(st==='sleep'){full=null;up='sleep'+S;ut=k.t;look=[0,0]}
    if(st==='laugh'){up='laugh'+S;look=[0,-.1]}
    if(st==='down'){full='dieBack';ft=k.t<1.7?Math.min(k.t,.899):Math.max(0,.899-(k.t-1.7)*1.0);rate=24;look=[0,0]}
    if(st==='wake'&&k.t<.5){full='count'+S;ft=v.ph}
    let act=null,at=0,aw=1;if(k.act&&st!=='down'){const a=k.act,n=/^(point|palm|shrug|sneeze|salute)$/.test(a.k)?a.k+S:a.k;act=n;const C=this.a.pack.clip(n),h=HIT[a.k];at=h?(a.slow&&k.type?((q)=>k.at<q?h*Math.pow(k.at/q,.9):h+(k.at-q))(k.me?.24:(k.windT||.45)):k.at):k.at;if(C.loop)at=k.at;aw=cl(Math.min(k.at/.10,(a.dur-k.at)/.18),0,1);look=[look[0]*.3,0]}
    this.pose(v,k,k.kind,x,y,z,yaw,k.scale,c,t,up,ut,rate,dt,cam,look,full,ft,w,act,at,aw);this.w.shade(x,z,.62*k.scale,st==='down'?.3:.45)}
  // blends legs, arms, a gesture of the whole body and a blow, then hands the bones over
  pose(v,u,kind,x,y,z,yaw,scale,c,t,up,ut,rate,dt,cam,look,full,ft,w=1,act,at,aw){const A=this.a,P=A.pack,q=v.tq,hp=v.thp,s=v.s;s.x=x;s.y=y;s.z=z;s.scale=scale;s.yaw=yaw;s.kind=kind;s.team=u.team??1;if(u.k)s.team=u.me?0:1;s.seed=u.seed;s.flash=0;s.tum=null;if(!A.vis(s)&&Math.hypot(x-cam.position.x,z-cam.position.z)>16){v.fresh=true;return}hp[0]=hp[1]=hp[2]=0;A.sample(P.clip(c),t,q,hp,1,0,16);if(up)A.sample(P.clip(up),ut,q,null,1,1,10);if(full){const C=P.clip(full);A.sample(C,C.loop?ft:Math.min(ft,C.dur-.001),q,hp,w,0,16)}if(act){const C=P.clip(act),F=act==='kick';A.sample(C,C.loop?at:cl(at,0,C.dur-.001),q,F?hp:null,aw,F?0:1,F?16:10);rate=34}
    if(look&&(look[0]||look[1])){for(const[b,k]of[[3,.62],[2,.30]]){E.set(look[1]*k,look[0]*k,0,'YXZ');qb.setFromEuler(E);const i=b*4;qa.set(q[i],q[i+1],q[i+2],q[i+3]).multiply(qb);q[i]=qa.x;q[i+1]=qa.y;q[i+2]=qa.z;q[i+3]=qa.w}}
    s.q=v.q;s.hp=v.hp;const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const Q0=v.q;for(let b=0;b<64;b+=4){let X=q[b],Y=q[b+1],Z=q[b+2],V=q[b+3];if(k<1){const e=1-k,d=X*Q0[b]+Y*Q0[b+1]+Z*Q0[b+2]+V*Q0[b+3]<0?-k:k;X=Q0[b]*e+X*d;Y=Q0[b+1]*e+Y*d;Z=Q0[b+2]*e+Z*d;V=Q0[b+3]*e+V*d;const l=1/Math.sqrt(X*X+Y*Y+Z*Z+V*V);X*=l;Y*=l;Z*=l;V*=l}Q0[b]=X;Q0[b+1]=Y;Q0[b+2]=Z;Q0[b+3]=V}for(let i=0;i<3;i++)v.hp[i]+=(hp[i]-v.hp[i])*k;A.pose(s,v.row);A.put(s,v.row);u.hx=s.hx;u.hy=s.hy;u.hz=s.hz}
}
