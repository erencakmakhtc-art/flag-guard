// The whole game without a picture: beasts, riders, lances, flights, rivals. 60 steps a second; the view reads the state and the events.
import * as W from './terrain.js';
const PI=Math.PI,cl=(x,a,b)=>x<a?a:x>b?b:x,hy=Math.hypot,sin=Math.sin,cos=Math.cos;export const wrap=a=>{a%=2*PI;return a>PI?a-2*PI:a<-PI?a+2*PI:a};
export const G=17;
// v top speed, acc, turn radians a second, mass how hard it hits and how hard it is to shove, seat height, r body, hop, bal grip of whoever sits on it
export const KINDS={
  chicken:{v:13.8,acc:11,turn:2.7,mass:.95,seat:1.70,r:.80,hop:7.6,bal:112,sp:'flap',cd:6.5,tall:2.6,eye:3.02,back:.34},
  boar:{v:13.2,acc:11.5,turn:2.25,mass:1.15,seat:1.445,r:.90,hop:5.8,bal:105,sp:'rage',cd:9,tall:1.7,eye:2.42,back:.20},
  trex:{v:11.8,acc:8,turn:1.85,mass:1.75,seat:2.33,r:1.05,hop:5.4,bal:125,sp:'bite',cd:10,tall:2.9,eye:3.42,back:.25},
  goat:{v:13.3,acc:12,turn:2.55,mass:1.0,seat:1.475,r:.82,hop:8.6,bal:100,sp:'butt',cd:7,tall:2.3,eye:2.74,back:.28},
  ostrich:{v:14.6,acc:9.5,turn:2.35,mass:.85,seat:2.085,r:.85,hop:6.4,bal:92,sp:'dash',cd:8,tall:3.1,eye:3.22,back:.30},
  snail:{v:12.0,acc:9,turn:2.2,mass:1.45,seat:2.255,r:1.0,hop:5.0,bal:135,sp:'shell',cd:10,tall:2.4,eye:3.32,back:.25},
  frog:{v:13.0,acc:13,turn:2.9,mass:1.05,seat:1.455,r:.95,hop:9.4,bal:100,sp:'leap',cd:8,tall:1.8,eye:2.82,back:.35},
  horse:{v:14.0,acc:11,turn:2.45,mass:1.2,seat:1.515,r:.80,hop:7.2,bal:115,sp:'neigh',cd:9,tall:2.2,eye:2.56,back:.20}};
export const REACH=3.9,LONG=1.0,RT=W.R+.6;
let ID=1;
export class Beast{constructor(k,x,z,yaw,seed){Object.assign(this,{id:ID++,k,K:KINDS[k],x,z,y:W.groundH(x,z),yaw,v:0,vx:0,vz:0,vy:0,air:false,u:null,home:null,seed,free:0,cd:0,sp:0,spT:0,flap:0,jaw:0,head:0,crouch:0,rear:0,pitch:0,lean:0,fl:0,wy:yaw,wt:0,scale:1});this.px=this.x;this.py=this.y;this.pz=this.z;this.pyaw=yaw}}
export class Sim{
  // o: {kind, land built already, n, skill 0..1, soft: how hard rivals hit the player, limit seconds, champ:{k,name,skill}, names, rnd}
  constructor(o){this.o=o;this.rnd=o.rnd||W.rng(o.seed??(Math.random()*1e9|0));this.t=0;this.ev=[];this.units=[];this.beasts=[];this.over=null;this.wait=o.wait??3;this.limit=o.limit??180;this.slow=0;
    const n=o.n||14,R=this.rnd,kinds=o.kinds||['chicken','boar','trex'],cols=[...Array(15).keys()].filter(c=>c!==(o.col??0));for(let i=cols.length-1;i>0;i--){const j=R()*(i+1)|0;[cols[i],cols[j]]=[cols[j],cols[i]]}
    for(let i=0;i<n;i++){const s=W.SPAWN[Math.round(i*20/n)%20],P=i===0;const k=P?o.kind||'chicken':kinds[(i+(R()*2|0))%kinds.length];const u=this.rider(P,i,P?o.col??0:cols[(i-1)%14]);if(P){u.lk=o.lance??0;u.kind=o.helm??0}else u.name=o.names?.[i-1]||'';const m=this.beast(k,s[0],s[1],s[2]);if(P)m.coatI=o.coat??0;this.sit(u,m,1)}
    for(let i=0;i<(o.spare??3);i++){const a=R()*6.28,d=20+R()*35;this.beast(kinds[i%kinds.length],sin(a)*d,cos(a)*d,R()*6.28)}this.p=this.units[0]}
  // half way through, the champion rides in by the gate; who throws him gets the metres twice, and may take his golden beast
  enter(){const c=this.o.champ,s=W.SPAWN[0],u=this.rider(false,this.units.length,15);u.champ=true;u.name=c.name||'';u.ai.sk=c.sk??.8;u.kind=c.r??2;u.lk=c.lance??0;let x=s[0],z=s[1];const m=this.beast(c.k||'chicken',x,z,Math.atan2(-x,-z));m.gold=1;m.scale=1.16;this.sit(u,m,1);u.bal=m.K.bal*(c.hp??1.5);u.safe=1.5;this.chu=u;this.ev.push({t:'champ',u,m})}
  // the one who stands for the picture on the start screen, out of everybody's reach
  hero(k,o){if(this.he){const m=this.he.m;this.beasts.splice(this.beasts.indexOf(m),1);this.units.splice(this.units.indexOf(this.he),1)}const s=W.SPAWN[o.spot??10],u=this.rider(false,0,o.col);Object.assign(u,{show:1,em:o.em,lk:o.lance,kind:o.helm,name:''});const m=this.beast(k,s[0]*.97,s[1]*.97,s[2]+PI+.62);m.show=1;m.coatI=o.coat;this.sit(u,m,1);u.safe=1e9;this.he=u;return u}
  rider(isP,i,col){const R=this.rnd,sk=this.o.skill??.5;const u={id:ID++,isP,i,col,em:isP?this.o.em??0:(i*5+2)%8,seed:R(),name:'',st:'ride',m:null,x:0,y:0,z:0,px:0,py:0,pz:0,yaw:0,pitch:0,vx:0,vy:0,vz:0,bal:100,hitT:9,lance:1,lc:0,th:0,br:0,brT:9,safe:0,pts:0,thr:0,fell:0,best:0,tum:0,ax:0,az:0,down:0,roll:0,by:null,look:0,c:{yaw:0,ay:0,ap:0,mz:0,mx:0,th:false,br:false,jump:false,sp:false},ai:{g:null,ph:'go',t:0,re:0,sk:cl(sk+(R()-.5)*.34,.05,1),er:R()*9,th:false,bk:false},cheer:0,ld:[0,0,1]};this.units.push(u);return u}
  beast(k,x,z,yaw){const b=new Beast(k,x,z,yaw,this.rnd());this.beasts.push(b);return b}
  sit(u,m,first){if(m.u)return;u.m=m;m.u=u;m.home=u;m.free=0;u.st='ride';u.bal=m.K.bal;u.safe=first?.5:2;u.lance=1;u.lc=0;u.th=0;u.yaw=m.yaw;u.c.yaw=u.c.ay=m.yaw;u.ai.ph='go';u.ai.g=null;u.ai.re=0;if(!first)this.ev.push({t:'mount',u,m});if(m.gold)u.bal*=1.2;this.carry(u)}
  carry(u){const m=u.m;u.px=m.px;u.pz=m.pz;u.py=m.py+m.K.seat*m.scale;u.x=m.x;u.z=m.z;u.y=m.y+m.K.seat*m.scale}
  // who still stands in the saddle is measured by metres thrown
  rank(){return[...this.units].sort((a,b)=>b.pts-a.pts||a.i-b.i)}
  step(dt){this.t+=dt;if(this.wait>0){this.wait-=dt;if(this.wait<=0)this.ev.push({t:'go'})}const run=this.wait<=0&&!this.over;
    for(const b of this.beasts){b.px=b.x;b.py=b.y;b.pz=b.z;b.pyaw=b.yaw}
    for(const u of this.units){if(u.st!=='ride'){u.px=u.x;u.py=u.y;u.pz=u.z}u.hitT+=dt;u.brT+=dt;u.safe=Math.max(0,u.safe-dt);u.cheer=Math.max(0,u.cheer-dt);if(u.th>0)u.th=Math.max(0,u.th-dt);if(u.lc>0){u.lc-=dt;if(u.lc<=0){u.lance=1;if(u.isP)this.ev.push({t:'lance',u})}}if(u.st==='ride'&&u.hitT>2.6&&u.bal<u.m.K.bal)u.bal=Math.min(u.m.K.bal,u.bal+dt*8);if(u.show){u.c.mz=0;u.c.yaw=u.m.yaw;u.c.ay=u.m.yaw-.25;u.c.ap=.34}else if(!u.isP)this.think(u,dt,run);else if(!run){u.c.mz=u.c.mx=0;u.c.th=u.c.br=u.c.sp=u.c.jump=false}}
    for(const b of this.beasts)b.u?this.drive(b,b.u,dt):this.loose(b,dt);this.shove();for(const u of this.units)if(u.st==='ride')this.arms(u,dt);if(run)this.joust();for(const u of this.units){if(u.st==='ride')this.carry(u);else this.body(u,dt)}
    if(run&&this.o.champ&&!this.chu&&this.left()<this.limit*(1-(this.o.champ.at??.42)))this.enter();if(run&&this.t>=this.limit+(this.o.wait??3)){if(!this.units.some(u=>u.st==='fly'&&u.by))this.finish()}}
  finish(){const r=this.rank();this.over={place:r.indexOf(this.p)+1,rank:r};this.ev.push({t:'over',place:this.over.place})}
  left(){return Math.max(0,this.limit-Math.max(0,this.t-(this.o.wait??3)))}
  // ---- a beast under its rider
  drive(b,u,dt){const K=b.K,c=u.c,ice=W.iceAt(b.x,b.z);b.cd=Math.max(0,b.cd-dt);let vmax=K.v*(u.br?.74:1),acc=K.acc;const sp=b.spT>0;if(sp){b.spT-=dt;if(K.sp==='rage'){vmax=K.v*1.42;acc=26}else if(K.sp==='flap')vmax=K.v*1.12;else if(K.sp==='dash'){vmax=K.v*1.55;acc=30}else if(K.sp==='butt'){vmax=K.v*1.45;acc=40}else if(K.sp==='shell')vmax=K.v*.72;if(b.spT<=0){b.sp=0;if(K.sp==='rage'||K.sp==='shell')this.ev.push({t:'spend',b})}}if(b.gold)vmax*=1.05;
    // heading: towards where he looks, set off to the side by the side keys
    const mov=Math.abs(b.v)>1||c.mz,want=c.yaw-c.mx*.95*(c.mz<0?-.4:1),d=wrap(want-b.yaw),rate=K.turn*(1.25-.5*Math.min(1,Math.abs(b.v)/K.v))*(ice?.75:1)*(b.air?.55:1)*(mov?1:.62);const tu=cl(d*5.5,-rate,rate);b.wv=(b.wv||0)+(tu-(b.wv||0))*Math.min(1,dt*11);b.yaw=wrap(b.yaw+b.wv*dt);
    let tg=c.mz>0?vmax*Math.max(.35,c.mz):c.mz<0?-3.2:c.mx?vmax*.5:0;if(sp&&(K.sp==='rage'||K.sp==='butt'||K.sp==='dash'))tg=vmax;if(u.daze>0){u.daze-=dt;tg*=.45}/* uphill costs, downhill gives */const fx=sin(b.yaw),fz=cos(b.yaw);if(!b.air){const g=(W.groundH(b.x+fx*1.2,b.z+fz*1.2)-W.groundH(b.x-fx*1.2,b.z-fz*1.2))/2.4;b.slope=g;if(tg>0)tg*=1-cl(g*.55,-.16,.35)}
    /* a hard turn takes a little off the speed */if(tg>0)tg*=1-.20*Math.min(1,Math.abs(b.wv)/K.turn)*(1-ice);
    const dv=tg-b.v;if(!b.air)b.v+=cl(dv,-(c.mz<0&&b.v>0?20:6.5)*dt*(ice?.5:1),acc*dt*(b.v<4?1.35:1)*(ice?.6:1));this.move(b,dt,ice?1.5:7.5);
    if(c.jump&&!b.air){b.vy=K.hop;b.air=true;this.ev.push({t:'hop',b})}c.jump=false;if(c.sp){c.sp=false;this.special(b,u)}
    // the look of what it does
    b.flap=K.sp==='flap'&&sp?1:b.air?.45:0;if(K.sp==='bite'){const q=b.bt||0;if(b.bt>0){b.bt-=dt;b.jaw=q>.30?1:q>.16?cl((q-.16)/.14,0,1):0;b.head=q>.42?-.35:q>.1?.38:0;if(q>.24&&b.bt<=.24)this.snap(b,u)}else if(b.prey){b.jaw=.28;b.head=.05}else{b.jaw=b.v>7?.18+.12*sin(this.t*9+b.seed*9):0;b.head=0}}
    if(K.sp==='rage'){b.head=sp?.34:0;if(sp)this.trample(b,u)}else if(K.sp==='butt'){b.head=sp?.75:0;if(sp)this.trample(b,u)}else if(K.sp==='shell'){b.crouch=Math.max(b.crouch,sp?1:0)}else if(K.sp==='neigh'){b.rear=Math.max(0,(b.rear||0)-dt*1.5)}else if(K.sp==='leap'&&b.slam&&!b.air){b.slam=0;this.quake(b,u)}if(b.prey)this.chew(b,u,dt)}
  move(b,dt,gr){const fx=sin(b.yaw),fz=cos(b.yaw),k=b.air?.6:gr,e=Math.min(1,dt*k);b.vx+=(fx*b.v-b.vx)*e;b.vz+=(fz*b.v-b.vz)*e;let nx=b.x+b.vx*dt,nz=b.z+b.vz*dt;
    // trees and posts, steep walls, the fence
    for(const s of W.SOL){const dx=nx-s.x,dz=nz-s.z,d=hy(dx,dz),m=s.r+b.K.r*.72;if(d<m&&b.y<s.y1){const q=d||1,ux=dx/q,uz=dz/q;nx=s.x+ux*m;nz=s.z+uz*m;const vn=b.vx*ux+b.vz*uz;if(vn<0){b.vx-=ux*vn*1.25;b.vz-=uz*vn*1.25;if(vn<-6){b.v*=.45;this.ev.push({t:'bonk',x:s.x+ux*s.r,y:b.y+1,z:s.z+uz*s.r,b,f:-vn,m:s.m})}}}}
    const r=hy(nx,nz),lim=W.R-b.K.r;if(r>lim){const ux=nx/r,uz=nz/r,vn=b.vx*ux+b.vz*uz;nx=ux*lim;nz=uz*lim;if(vn>0){b.vx-=ux*vn*1.2;b.vz-=uz*vn*1.2;if(vn>7){b.v*=.6;this.ev.push({t:'bonk',x:ux*W.R,y:b.y+1,z:uz*W.R,b,f:vn,m:'wood'})}else b.v*=1-Math.min(.5,vn*dt*.5)}}
    b.x=nx;b.z=nz;const g=W.groundH(nx,nz);if(b.air){const gl=b.K.sp==='flap'&&b.spT>0&&b.vy<1.5;b.vy-=(gl?4.2:G)*dt;if(gl)b.vy=Math.max(b.vy,-3.4);b.y+=b.vy*dt;b.at=(b.at||0)+dt;if(b.y<=g){const f=-b.vy;b.y=g;b.air=false;b.vy=0;b.sq=Math.min(1,f*.07);if(f>3)this.ev.push({t:'thud',b,f,far:b.at});b.at=0}}
    else{const up=(g-b.y)/dt,vy=b.vy-G*dt;if(b.y+vy*dt>g+.03&&b.vy>1.6&&hy(b.vx,b.vz)>6){b.air=true;b.at=0;b.vy=Math.min(b.vy*1.12+.6,9);b.y+=b.vy*dt;if(b.vy>4)this.ev.push({t:'leap',b})}else{b.vy+=(cl(up,-20,14)-b.vy)*Math.min(1,dt*22);b.y=g}}
    b.sq=Math.max(0,(b.sq||0)-dt*3.2);b.crouch=b.sq}
  // a beast nobody sits on runs on a little, then comes back to whoever fell off it
  loose(b,dt){b.free+=dt;b.flap=b.free<.8&&b.k==='chicken'?1:0;b.head=0;b.jaw=0;b.cd=Math.max(0,b.cd-dt);b.spT=0;b.sp=0;b.prey=null;b.bt=0;const o=b.home;let tv=0,ty=b.wy;if(o&&o.st!=='ride'&&o.st!=='grab'&&b.free>.9){const dx=o.x-b.x,dz=o.z-b.z,d=hy(dx,dz);if(d<70){ty=Math.atan2(dx,dz);tv=d>12?9:d>2.2?Math.min(7.5,d*1.5):0;if(d<1.9)ty=b.yaw}}else if(b.free<1){tv=6;ty=b.yaw}else{b.wt-=dt;if(b.wt<=0){b.wt=1.5+this.rnd()*4;b.go=this.rnd()<.6;b.wy=wrap(b.yaw+(this.rnd()-.5)*2.4);if(hy(b.x,b.z)>70)b.wy=Math.atan2(-b.x,-b.z)}tv=b.go?2:0;ty=b.wy}
    b.yaw=wrap(b.yaw+cl(wrap(ty-b.yaw)*4,-2.6,2.6)*dt);b.v+=cl(tv-b.v,-7*dt,9*dt);this.move(b,dt,7)}
  // bodies push each other apart, the heavier one less
  shove(){const B=this.beasts.filter(b=>!b.show);for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dz=b.z-a.z,m=a.K.r+b.K.r,d2=dx*dx+dz*dz;if(d2>m*m||Math.abs(a.y-b.y)>1.9||!a.u&&a.free<.7||!b.u&&b.free<.7)continue;const d=Math.sqrt(d2)||.01,ux=dx/d,uz=dz/d,wa=b.K.mass/(a.K.mass+b.K.mass),p=(m-d)*.55;a.x-=ux*p*wa;a.z-=uz*p*wa;b.x+=ux*p*(1-wa);b.z+=uz*p*(1-wa);const rv=(a.vx-b.vx)*ux+(a.vz-b.vz)*uz;if(rv>0){a.vx-=ux*rv*wa;a.vz-=uz*rv*wa;b.vx+=ux*rv*(1-wa);b.vz+=uz*rv*(1-wa);if(rv>8){a.v*=1-.35*wa;b.v*=1-.35*(1-wa);if((a.bk||0)<this.t){a.bk=b.bk=this.t+.5;this.ev.push({t:'bonk',x:(a.x+b.x)/2,y:a.y+1.2,z:(a.z+b.z)/2,b:a,b2:b,f:rv,m:'body'})}}}}
    // whoever is on foot is bowled over
    for(const u of this.units){if(u.st!=='foot'||u.safe>0)continue;for(const b of B){if(!b.u||b.u===u||hy(b.vx,b.vz)<7)continue;if(hy(b.x-u.x,b.z-u.z)<b.K.r+.45&&Math.abs(b.y-u.y)<1.5){const s=hy(b.vx,b.vz);this.launch(u,null,b.vx/s,b.vz/s,8.5,'trample');break}}}}
  // ---- lances
  arms(u,dt){const c=u.c,m=u.m;if(c.br&&u.lance!==2){if(!u.br){u.br=1;u.brT=0}}else u.br=0;if(c.th&&u.lance===1&&u.th<=0&&(u.tc||0)<this.t&&!u.br){u.th=.30;u.tc=this.t+.62;this.ev.push({t:'thrust',u})}c.th=false;
    // the lance reaches as far to the side as an arm allows
    const a=cl(wrap(c.ay-m.yaw),-1.35,1.35)+m.yaw,p=cl(c.ap,-.7,.5),q=u.ld,cp=cos(p),tx=sin(a)*cp,ty=sin(p),tz=cos(a)*cp,k=Math.min(1,dt*(u.isP?22:12));q[0]+=(tx-q[0])*k;q[1]+=(ty-q[1])*k;q[2]+=(tz-q[2])*k;const l=hy(...q)||1;q[0]/=l;q[1]/=l;q[2]/=l;u.yaw=a}
  // the grip of the lance under the right arm
  grip(u,o){const m=u.m,s=sin(m.yaw),c=cos(m.yaw);o[0]=m.x-c*.40+s*.12;o[1]=m.y+m.K.seat*m.scale+.30;o[2]=m.z+s*.40+c*.12;return o}
  reach(u){return REACH+(u.th>0?LONG*Math.min(1,(.30-u.th)/.06+.2):0)}
  joust(){const g=this._g||(this._g=[0,0,0]),H=[];for(const u of this.units){if(u.st!=='ride'||u.lance!==1||u.br||u.m.prey)continue;const q=u.ld,L=this.reach(u);this.grip(u,g);for(const v of this.units){if(v===u||v.st!=='ride'||v.safe>0)continue;const M=v.m,cx=M.x-g[0],cz=M.z-g[2];if(cx*cx+cz*cz>42)continue;
      // the nearest the lance comes to his trunk
      const y0=M.y+M.K.seat*M.scale-.05,cy=y0+.45-g[1];let t=cl(cx*q[0]+cy*q[1]+cz*q[2],1.2,L);const dx=cx-q[0]*t,dz=cz-q[2]*t,y=g[1]+q[1]*t,dy=y<y0?y0-y:y>y0+.95?y-y0-.95:0,R=(u.isP?.80:.58+.20*(u.ai.sk||0));if(dx*dx+dz*dz+dy*dy*.7>R*R)continue;
      const rel=(u.m.vx-M.vx)*q[0]+(u.m.vz-M.vz)*q[2]+(u.m.vy*(u.m.air?1:0))*q[1];if(rel<3.2)continue;H.push([u,v,rel,g[0]+q[0]*t,y,g[2]+q[2]*t])}}
    for(const[a,v,rel,x,y,z]of H){if(a.lance!==1||v.st!=='ride'&&!v.now)continue;this.strike(a,v,rel,x,y,z)}for(const u of this.units)u.now=0}
  strike(a,v,rel,x,y,z){const ka=a.m?.K||KINDS.boar,th=a.th>0?1:0,air=a.m&&a.m.air?1:0,mf=Math.pow(ka.mass/1.1,.30);let F=rel*mf*(th?1.38:1)*(air?1.28:1),q=a.ld;const s=v.ld,front=v.m?-(q[0]*sin(v.yaw)+q[2]*cos(v.yaw)):0;
    if(v.m&&v.m.spT>0&&v.m.K.sp==='shell'){/* into the shell: the lance breaks and he who held it shakes */a.lance=0;a.lc=1.5;a.hitT=0;this.ev.push({t:'parry',a,v,x,y,z,shell:1});if(a.m)a.m.v*=.35;this.sway(a,v,42,rel,-q[0],-q[2],x,y,z,1);return}
    if(v.br&&front>-.1){const perf=v.brT<.30;a.lance=0;a.lc=1.5;if(perf){this.ev.push({t:'parry',a,v,x,y,z});a.hitT=0;if(a.m)a.m.v*=.35;this.sway(a,v,46,rel,-q[0],-q[2],x,y,z,1);return}F*=.34;this.ev.push({t:'block',a,v,x,y,z,f:F})}
    const hard=F>10;a.lance=0;a.lc=hard?1.45:.55;if(a.m)a.m.v*=.93;let d=F*3.5;if(v.isP)d*=this.o.soft??1;if(a.isP&&this.o.sharp)d*=this.o.sharp;this.ev.push({t:'hit',a,v,f:F,th,air,hard,x,y,z});this.sway(v,a,d,F,q[0],q[2],x,y,z)}
  // he loses his grip; when it is gone he flies
  sway(v,a,d,F,dx,dz,x,y,z,par){if(v.st!=='ride'||v.safe>0&&!par)return;v.hitT=0;v.bal-=d;/* only the player can unseat the champion: the prize must not be snatched by somebody else */if(v.champ&&!a?.isP&&v.bal<8)v.bal=8;v.sx=(dx);v.sz=(dz);v.sw=Math.min(1,F/26);if(v.bal<=0){v.now=1;this.launch(v,a,dx,dz,6.2+F*.47,par?'parry':'lance')}else if(v.m){v.m.vx+=dx*F*.10/v.m.K.mass;v.m.vz+=dz*F*.10/v.m.K.mass;if(F>12)v.m.v*=.72}}
  launch(v,by,dx,dz,sp,how){const m=v.m;if(m){if(m.prey){const w=m.prey;m.prey=null;this.launch(w,null,dx,dz,7,'drop')}m.u=null;m.free=0;m.wy=m.yaw;v.m=null}const l=hy(dx,dz)||1;dx/=l;dz/=l;const e=(v.up?1.0:.70)-.10*Math.min(1,sp/40),ch=cos(e),sh=sin(e);if(by&&by.m){/* he keeps a part of what both were doing */}v.st='fly';v.air=0;v.vx=dx*sp*ch;v.vz=dz*sp*ch;v.vy=sp*sh;v.fx=v.x;v.fz=v.z;v.by=by&&by!==v?by:null;v.how=how;v.bounce=0;v.ax=dz;v.az=-dx;v.spin=(5+this.rnd()*5)*(this.rnd()<.25?-1:1);v.tum=0;v.fell++;v.br=0;v.th=0;v.bal=0;v.y+=.35;v.dist=0;if(v.by){by.thr++;by.cheer=1.6;by.last=v}this.ev.push({t:'off',v,a:v.by,sp,how})}
  // ---- a rider without a beast
  body(u,dt){if(u.st==='fly'){u.air+=dt;u.vy-=G*dt;u.x+=u.vx*dt;u.y+=u.vy*dt;u.z+=u.vz*dt;u.tum+=u.spin*dt;const r=hy(u.x,u.z);if(r>112){const ux=u.x/r,uz=u.z/r,vn=u.vx*ux+u.vz*uz;u.x=ux*112;u.z=uz*112;if(vn>0){u.vx-=ux*vn*1.4;u.vz-=uz*vn*1.4}}
      for(const s of W.SOL){const dx=u.x-s.x,dz=u.z-s.z,d=hy(dx,dz);if(d<s.r+.3&&u.y<s.y1&&d>0){const vn=(u.vx*dx+u.vz*dz)/d;if(vn<0){u.vx-=dx/d*vn*1.5;u.vz-=dz/d*vn*1.5;this.ev.push({t:'bonk',x:s.x,y:u.y+.5,z:s.z,f:-vn,m:s.m})}}}
      const g=W.groundH(u.x,u.z);u.dist=hy(u.x-u.fx,u.z-u.fz);if(u.y<=g&&u.vy<0){u.y=g;if(u.bounce<1&&u.vy<-5){u.bounce++;this.ev.push({t:'fall',u,f:-u.vy,n:u.bounce});u.vy*=-.34;u.vx*=.62;u.vz*=.62;u.spin*=.7}else{u.st='slide';u.vy=0;this.ev.push({t:'fall',u,f:3,n:2})}}}
    else if(u.st==='slide'){const g=W.groundH(u.x,u.z),s=hy(u.vx,u.vz),q=Math.max(0,s-(W.iceAt(u.x,u.z)?4:15)*dt);u.vx*=q/(s||1);u.vz*=q/(s||1);u.x+=u.vx*dt;u.z+=u.vz*dt;u.y=W.groundH(u.x,u.z);u.dist=hy(u.x-u.fx,u.z-u.fz);/* the turning ends on his back or on his face */if(q<.6){u.st='down';u.down=0;u.yaw=Math.atan2(u.ax*0+u.vx||u.ax,u.vz||u.az);this.landed(u)}}
    else if(u.st==='down'){u.down+=dt;u.y=W.groundH(u.x,u.z);if(u.down>(u.isP?.85:1.25)){u.st='foot';u.safe=1;u.v=0;u.vx=u.vz=0;u.c.yaw=u.isP?u.c.yaw:u.yaw}}
    else if(u.st==='foot'){const c=u.c;let fx=0,fz=0;const s=sin(c.yaw),k=cos(c.yaw);fx=s*c.mz-k*c.mx;fz=k*c.mz+s*c.mx;const l=hy(fx,fz);if(l>1){fx/=l;fz/=l}const V=7.2,e=Math.min(1,dt*9);u.vx+=(fx*V-u.vx)*e;u.vz+=(fz*V-u.vz)*e;u.x+=u.vx*dt;u.z+=u.vz*dt;for(const s of W.SOL){const dx=u.x-s.x,dz=u.z-s.z,d=hy(dx,dz),m=s.r+.35;if(d<m&&d>0){u.x=s.x+dx/d*m;u.z=s.z+dz/d*m}}const r=hy(u.x,u.z);if(r>112){u.x*=112/r;u.z*=112/r}u.y=W.groundH(u.x,u.z);const sp=hy(u.vx,u.vz);if(sp>.5)u.yaw+=wrap(Math.atan2(u.vx,u.vz)-u.yaw)*Math.min(1,dt*12);c.jump=c.sp=c.th=false;
      // a touch is enough to mount
      for(const b of this.beasts)if(!b.u&&b.free>.5&&!b.air&&hy(b.x-u.x,b.z-u.z)<b.K.r+.75&&hy(b.vx,b.vz)<10){this.sit(u,b);break}}
    else if(u.st==='grab'){/* held in the jaws: see chew */}}
  landed(u){const a=u.by;u.by=null;if(!a)return;let d=Math.round(u.dist);if(d<1)d=1;const x=u.champ?2:1;if(u.champ)u.champ=false;a.pts+=d*x;const rec=d>a.best;if(rec)a.best=d;this.ev.push({t:'land',u,a,d,x,rec})}
  // ---- what each beast can do besides running
  special(b,u){if(b.cd>0||b.spT>0||b.bt>0||b.prey)return;const k=b.K.sp;b.cd=b.K.cd;this.ev.push({t:'special',b,u,k});if(k==='flap'){b.spT=1.9;b.vy=9.6;b.air=true;b.at=0;b.v=Math.max(b.v,11)}else if(k==='rage'){b.spT=1.7;b.hits=0}else if(k==='bite'){b.bt=.52}else if(k==='dash'){b.spT=2.3}else if(k==='butt'){b.spT=.85;b.hits=0;if(!b.air){b.vy=4.6;b.air=true;b.at=0}b.v=Math.max(b.v,13)}else if(k==='shell'){b.spT=2.6}else if(k==='leap'){b.vy=12.5;b.air=true;b.at=0;b.slam=1;b.v=Math.max(b.v,12)}else if(k==='neigh'){/* nobody here has ever seen a horse */b.rear=1;for(const v of this.units){if(v===u||v.st!=='ride'||v.safe>0)continue;const d=hy(v.x-b.x,v.z-b.z);if(d>19)continue;v.daze=2.2;v.br=0;v.ai.bk=false;v.ai.bt=0;v.ai.ph='out';v.ai.t=1.8;v.ai.wy=v.m.yaw;v.ai.g=null;v.hitT=0;v.bal=Math.max(8,v.bal-34*(v.isP?(this.o.soft??1):1));v.sw=.5;v.sx=sin(b.yaw);v.sz=cos(b.yaw);this.ev.push({t:'daze',v,u})}}}
  // the frog comes down
  quake(b,u){this.ev.push({t:'quake',b,u});for(const v of this.units){if(v===u||v.safe>0||v.st!=='ride'&&v.st!=='foot')continue;const dx=v.x-b.x,dz=v.z-b.z,d=hy(dx,dz);if(d>8.5||Math.abs(v.y-b.y)>4)continue;const ux=dx/(d||1),uz=dz/(d||1),k=1-d/11;if(v.st==='foot'){this.launch(v,u,ux,uz,9,'quake');continue}if(!v.m.air){v.m.vx+=ux*9*k/v.m.K.mass;v.m.vz+=uz*9*k/v.m.K.mass;v.m.vy=4*k;v.m.air=true}this.sway(v,u,(62*k+14)*(v.isP?(this.o.soft??1):1),16*k,ux,uz)}}
  snap(b,u){let best=null,bd=6.4;for(const v of this.units){if(v===u||v.safe>0||v.st!=='ride'&&v.st!=='foot'||v.champ&&!u.isP)continue;const dx=v.x-b.x,dz=v.z-b.z,d=hy(dx,dz);if(d>bd||Math.abs(v.y-b.y-1.4)>3.2)continue;if(Math.abs(wrap(Math.atan2(dx,dz)-b.yaw))>.25+2.6/Math.max(1.5,d))continue;best=v;bd=d}this.ev.push({t:'snap',b,u,v:best});if(!best){b.cd=Math.min(b.cd,3.5);return}if(best.m){best.m.u=null;best.m.free=0;best.m.wy=best.m.yaw;best.m=null}best.st='grab';best.fell++;best.br=best.th=0;b.prey=best;b.pt=.75}
  chew(b,u,dt){const v=b.prey;b.pt-=dt;const s=sin(b.yaw),c=cos(b.yaw),q=sin(b.pt*26)*.5,hy0=b.y+2.55*b.scale;v.px=v.x;v.py=v.y;v.pz=v.z;v.x=b.x+s*2.25-c*q;v.z=b.z+c*2.25+s*q;v.y=hy0;v.tum=q;b.look=q*.9;if(b.pt<=0){b.prey=null;b.look=undefined;v.fell--;v.y+=.4;const k=13.5+Math.max(0,b.v)*.45;this.launch(v,u,s+c*(this.rnd()-.5)*.5,c-s*(this.rnd()-.5)*.5,k,'bite')}}
  trample(b,u){const butt=b.K.sp==='butt';for(const v of this.units){if(v===u||v.st!=='ride'||v.safe>0||v.rt>this.t)continue;const m=v.m,dx=m.x-b.x,dz=m.z-b.z,d=hy(dx,dz);if(d>b.K.r+m.K.r+(butt?1.0:.55)||Math.abs(m.y-b.y)>2.2)continue;const s=hy(b.vx,b.vz)||1,f=(dx*b.vx+dz*b.vz)/(s*(d||1));if(f<.35||s<9)continue;if(m.spT>0&&m.K.sp==='shell'){b.spT=0;b.v=0;this.ev.push({t:'parry',a:u,v,x:m.x,y:m.y+1.2,z:m.z,shell:1});this.sway(u,v,42,14,-dx/d,-dz/d);return}v.rt=this.t+.8;m.vx+=dx/d*(butt?5:9)/m.K.mass;m.vz+=dz/d*(butt?5:9)/m.K.mass;if(!m.air){m.vy=4.5;m.air=true}this.ev.push({t:'ram',b,u,v,x:(m.x+b.x)/2,y:b.y+1.2,z:(m.z+b.z)/2});v.up=butt?1:0;this.sway(v,u,(butt?92:60)*(v.isP?(this.o.soft??1):1),butt?17:13,b.vx/s*.8+dx/d*.5,b.vz/s*.8+dz/d*.5);v.up=0;if(++b.hits>=(butt?1:3)){b.spT=butt?.12:.01;if(butt)b.v*=.6}}}
  // ---- rivals
  think(u,dt,run){const a=u.ai,c=u.c;c.mx=0;if(u.st!=='ride'){if(u.st!=='foot'){c.mz=0;return}/* to the nearest beast nobody has */let b=null,bd=1e9;for(const q of this.beasts){if(q.u)continue;const d=hy(q.x-u.x,q.z-u.z)*(q.home===u?.7:1);if(d<bd){bd=d;b=q}}if(!b){c.mz=0;return}c.yaw=Math.atan2(b.x+b.vx*.4-u.x,b.z+b.vz*.4-u.z);c.mz=1;return}
    const m=u.m;if(!run){c.mz=0;c.yaw=m.yaw;c.ay=m.yaw;c.ap=.12;return}a.t-=dt;a.re-=dt;a.er+=dt*.9;let g=a.g;
    if(g&&(g.st!=='ride'||g.safe>.3)){g=a.g=null;if(a.ph==='go'){a.ph='out';a.t=.3}}
    if(a.ph==='out'){if(a.t<=0){a.ph='go';a.g=g=null}}
    if(a.ph==='go'&&(!g||a.re<0)){const n=this.pick(u);if(n!==g){a.g=g=n;a.th=this.rnd()<.25+.65*a.sk;a.bk=this.rnd()<.10+.45*a.sk;a.jit=(this.rnd()-.5)}a.re=1.2+this.rnd()}
    let yaw=m.yaw,mz=1,lx=null;const V=Math.max(4,hy(m.vx,m.vz));
    if(a.ph==='go'&&g){const M=g.m,dx=M.x-m.x,dz=M.z-m.z,d=hy(dx,dz),ux=dx/(d||1),uz=dz/(d||1),clo=Math.max(5,(m.vx-M.vx)*ux+(m.vz-M.vz)*uz),T=cl(d/clo,0,1.5),px=dx+M.vx*T*.8,pz=dz+M.vz*T*.8;yaw=Math.atan2(px,pz)-Math.atan2(1.35,Math.max(5,d));const fac=wrap(Math.atan2(dx,dz)-m.yaw);if(d<5.5&&Math.abs(fac)>1.0||d<2.2){a.ph='out';a.t=.9+this.rnd()*1.0;a.wy=wrap(m.yaw+(this.rnd()-.5)*.8);a.last=g;a.g=null}
      // too near to turn into him: ride on and come again with speed
      else if(d<13&&Math.abs(fac)>1.25){a.ph='out';a.t=.8+this.rnd()*.8;a.wy=m.yaw}
      if(a.g){const e=(1-a.sk)*1.25*W.noise(a.er,u.id*3.7)+(a.jit||0)*(1-a.sk)*.9,ta=Math.atan2(dx,dz),L=Math.max(2,d);lx=ta+Math.atan2(e,L);c.ap=Math.atan2(M.y+M.K.seat*M.scale+.45-(m.y+m.K.seat*m.scale+.30),L);const tc=(d-REACH)/clo;if(a.th&&tc<.10+.10*(1-a.sk)&&tc>-.1&&Math.abs(fac)<1.2){c.th=true;a.th=false}
        const S=K_sp(m),gs=g.isP?.5:1;if((S==='rage'||S==='dash')&&m.cd<=0&&d<20&&d>6&&Math.abs(fac)<.25&&this.rnd()<dt*.40*gs)c.sp=true;if(S==='butt'&&m.cd<=0&&d<9&&d>4&&Math.abs(fac)<.25&&this.rnd()<dt*1.2*gs)c.sp=true;if(S==='leap'&&m.cd<=0&&!m.air&&d<15&&d>9&&Math.abs(fac)<.4&&this.rnd()<dt*.5*gs)c.sp=true;if(S==='neigh'&&m.cd<=0&&d<12&&this.rnd()<dt*.3*gs)c.sp=true;if(K_sp(m)==='bite'&&m.cd<=0&&d<5.4&&Math.abs(fac)<.5&&this.rnd()<dt*(1+3*a.sk)*(g.isP?.4:1))c.sp=true}}
    if(K_sp(m)==='flap'&&m.cd<=0&&!m.air&&this.rnd()<dt*.10)c.sp=true;
    if(a.ph==='out'){yaw=a.wy??m.yaw}
    // shield up when somebody comes at him with speed
    let br=false;if(a.bk){for(const v of this.units){if(v===u||v.st!=='ride'||v.lance!==1)continue;const dx=m.x-v.m.x,dz=m.z-v.m.z,d=hy(dx,dz);if(d>15)continue;const cv=((v.m.vx-m.vx)*dx+(v.m.vz-m.vz)*dz)/(d||1);if(cv<7||Math.abs(wrap(Math.atan2(dx,dz)-Math.atan2(v.ld[0],v.ld[2])))>.16)continue;const tt=(d-REACH)/cv;if(tt<.42&&tt>-.05){br=true;a.bt=.35}}}if(K_sp(m)==='shell'&&m.cd<=0&&u.bal<m.K.bal*.6&&this.rnd()<dt*.7)c.sp=true;if(a.bt>0){a.bt-=dt;br=true;if(a.bt<=0)a.bk=false}c.br=br;
    // the fence and the trees
    const r=hy(m.x,m.z);if(r>W.R-16){const out=Math.atan2(m.x,m.z),q=wrap(yaw-out);if(Math.abs(q)<1.75){const s=q>=0?1:-1;yaw=out+s*(1.75+.5*W.ss(W.R-10,W.R-4,r))}}
    let bd=10;for(const s of W.SOL){const dx=s.x-m.x,dz=s.z-m.z,d=hy(dx,dz);if(d>bd)continue;const q=wrap(Math.atan2(dx,dz)-yaw),w=Math.asin(Math.min(.95,(s.r+1.5)/Math.max(1.6,d)));if(Math.abs(q)<w&&Math.abs(wrap(Math.atan2(dx,dz)-m.yaw))<1.5){yaw+=q>0?q-w:q+w;bd=d}}
    for(const o of this.beasts){if(o===m||g&&o===g.m)continue;const dx=o.x-m.x,dz=o.z-m.z,d=hy(dx,dz);if(d>6)continue;const q=wrap(Math.atan2(dx,dz)-yaw);if(Math.abs(q)<.5)yaw+=q>0?-.45:.45}
    c.yaw=yaw;c.ay=lx??m.yaw;if(lx===null)c.ap=.16;const tn=Math.abs(wrap(yaw-m.yaw));c.mz=mz*(tn>1.3?.55:tn>.8?.8:1)*(.86+.14*a.sk)}
  // whom to ride at: somebody far enough to gather speed, rather in front, rather the one who leads; never too many at the same rider
  pick(u){const m=u.m;let b=null,bs=1e9;for(const v of this.units){if(v===u||v.st!=='ride'||v.safe>.3)continue;const dx=v.m.x-m.x,dz=v.m.z-m.z,d=hy(dx,dz),f=Math.abs(wrap(Math.atan2(dx,dz)-m.yaw));let n=0;for(const o of this.units)if(o!==u&&!o.isP&&o.ai.g===v&&o.ai.ph==='go')n++;const cap=v.isP?this.o.press??2:2;let s=Math.abs(d-24)*.9+f*13+n*12+(v===u.ai.last?14:0)+this.rnd()*16-(v===u.ai.g?8:0);if(n>=cap)s+=60;if(v.isP)s-=(this.o.heat??4)+(u.champ?10:0);if(v.champ)s+=14;if(s<bs){bs=s;b=v}}return b}
}
const K_sp=m=>m.K.sp;
