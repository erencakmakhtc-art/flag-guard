// The rules of the game, without a single picture: who hides in what, what the searchers see and hear, how long a man can hold his breath.
import {KINDS,BODY,HEARTS,WALK,WADDLE,RUN,MEN,RIVALS} from './data.js';import {rng} from './terrain.js';
const PI=Math.PI,TAU=PI*2,cl=(x,a,b)=>x<a?a:x>b?b:x,hyp=Math.hypot,wrap=a=>{a=(a+PI)%TAU;return a<0?a+PI:a-PI},turn=(a,b,m)=>a+cl(wrap(b-a),-m,m),ang=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),dist=(a,b)=>hyp(a.x-b.x,a.z-b.z);
const C=.5; // side of a square of the walking map
export class Sim{
  // ev: {place, seed, men:[types], rivals, hide:s, seek:s, night, kinds:[what the player can wear]}   L: the built place
  constructor(ev,L,o={}){this.ev=ev;this.L=L;this.R=rng((ev.seed||1)*7919+13);this.t=0;this.ph='hide';this.st='count';this.E=[];this.id=0;this.W=L.W;this.D=L.D;this.o=o;this.hs=[];this.ks=[];this.pur=[];this.busy=[];this.last=-99;this.objs=L.objs;this.objs.forEach(ob=>{ob.dead=false;ob.x0=ob.x;ob.z0=ob.z;ob.yaw0=ob.yaw;ob.w=this.R()*9});this.can=new Set(ev.kinds||Object.keys(KINDS));this.grid();this.setHide(o.kind||'barrel')}
  rr(a,b){return a+(b-a)*this.R()}
  pick(a){return a[this.R()*a.length|0]}
  ev_(t,o){this.E.push({t,...o})}
  say(u,k,T=2,kd){u.say=k;u.sayT=T;u.sayK=kd||(u.k?(u.did?.h?u.did.kind:u.did?.k):0);u.sayN=(u.sayN||0)+1;this.ev_('say',{u,k})}
  // ---- the place as squares: 0 free, 1 low thing, 2 tall thing nobody sees through
  grid(){const nx=this.nx=Math.ceil(this.W*2/C),nz=this.nz=Math.ceil(this.D*2/C);this.low=new Uint8Array(nx*nz);this.tall=new Uint8Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=(i+.5)*C-this.W,z=(j+.5)*C-this.D;for(const c of this.L.cols){const dx=x-c.x,dz=z-c.z;let d;if(c.hw===undefined)d=hyp(dx,dz)-c.r;else{const u=Math.abs(dx*c.c-dz*c.s)-c.hw,v=Math.abs(dx*c.s+dz*c.c)-c.hd;d=u>0||v>0?hyp(Math.max(u,0),Math.max(v,0)):Math.max(u,v)}if(d<.40)this.low[j*nx+i]=1;if(c.h>=1.5&&d<.05)this.tall[j*nx+i]=1}}
    this.ocp=new Uint8Array(nx*nz);for(const o of this.objs)this.occ(o,1);this.g=new Float32Array(nx*nz);this.from=new Int32Array(nx*nz);this.mark=new Uint32Array(nx*nz);this.mk=0;this.heap=new Int32Array(nx*nz*2);this.hf=new Float32Array(nx*nz)}
  occ(o,v){if(KINDS[o.k].alive)return;const r=KINDS[o.k].r+.12,i0=Math.floor((o.x-r+this.W)/C),i1=Math.floor((o.x+r+this.W)/C),j0=Math.floor((o.z-r+this.D)/C),j1=Math.floor((o.z+r+this.D)/C);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i<0||j<0||i>=this.nx||j>=this.nz)continue;const x=(i+.5)*C-this.W,z=(j+.5)*C-this.D;if(hyp(x-o.x,z-o.z)<r+.1)this.ocp[j*this.nx+i]=Math.max(0,this.ocp[j*this.nx+i]+v)}}
  cell(x,z){return cl((z+this.D)/C|0,0,this.nz-1)*this.nx+cl((x+this.W)/C|0,0,this.nx-1)}
  open(i,j){return i>=0&&j>=0&&i<this.nx&&j<this.nz&&!this.low[j*this.nx+i]}
  // shortest way for a man: heaps can be squeezed past, but he would rather walk round them
  path(ax,az,bx,bz){const nx=this.nx,mk=++this.mk,g=this.g,fr=this.from,H=this.heap,F=this.hf;const gi=cl((bx+this.W)/C|0,0,nx-1),gj=cl((bz+this.D)/C|0,0,this.nz-1);let s=this.cell(ax,az),n=0,best=s,bh=1e9;const h=k=>{const i=Math.abs(k%nx-gi),j=Math.abs((k/nx|0)-gj);return(i+j-.6*Math.min(i,j))};const push=(k,f)=>{let i=n++;while(i>0){const p=(i-1)>>1;if(F[p]<=f)break;F[i]=F[p];H[i]=H[p];i=p}F[i]=f;H[i]=k},pop=()=>{const r=H[0],k=H[--n],f=F[n];let i=0;for(;;){let c=i*2+1;if(c>=n)break;if(c+1<n&&F[c+1]<F[c])c++;if(F[c]>=f)break;F[i]=F[c];H[i]=H[c];i=c}F[i]=f;H[i]=k;return r};
    g[s]=0;fr[s]=-1;this.mark[s]=mk;push(s,h(s));let it=0;const goal=gj*nx+gi;while(n&&it++<5200){const k=pop(),i=k%nx,j=k/nx|0,q=h(k);if(q<bh){bh=q;best=k}if(k===goal)break;for(let a=0;a<8;a++){const di=[1,-1,0,0,1,1,-1,-1][a],dj=[0,0,1,-1,1,-1,1,-1][a],I=i+di,J=j+dj;if(!this.open(I,J))continue;if(a>3&&(!this.open(i,J)||!this.open(I,j)))continue;const m=J*nx+I,c=g[k]+(a>3?1.41:1)*(1+Math.min(2,this.ocp[m])*2.4);if(this.mark[m]!==mk||c<g[m]-1e-4){if(n>=H.length-1)break;this.mark[m]=mk;g[m]=c;fr[m]=k;push(m,c+h(m))}}}
    const P=[];let k=best;while(k>=0&&P.length<400){P.push([(k%nx+.5)*C-this.W,((k/nx|0)+.5)*C-this.D]);k=fr[k]}P.reverse();P.shift();if(best===goal&&P.length)P[P.length-1]=[bx,bz];
    // pull the string tight
    const Q=[];let p=[ax,az],i=0;while(i<P.length){let j=Math.min(P.length-1,i+9);while(j>i&&!this.straight(p[0],p[1],P[j][0],P[j][1]))j--;Q.push(P[j]);p=P[j];i=j+1}return Q}
  straight(ax,az,bx,bz){const d=hyp(bx-ax,bz-az),n=Math.ceil(d/(C*.5));for(let i=1;i<=n;i++){const k=this.cell(ax+(bx-ax)*i/n,az+(bz-az)*i/n);if(this.low[k]||this.ocp[k])return false}return true}
  // can one be seen from the other
  los(ax,az,bx,bz){const d=hyp(bx-ax,bz-az),n=Math.ceil(d/(C*.7));for(let i=1;i<n;i++)if(this.tall[this.cell(ax+(bx-ax)*i/n,az+(bz-az)*i/n)])return false;return true}
  // how far a glance reaches before a wall stops it, exact, for the picture of it on the ground
  ray(x,z,a,R){const s=Math.sin(a),c=Math.cos(a);const T=this.tc=this.tc||this.L.cols.filter(q=>q.h>=1.5&&q.r>.2);if(s>1e-4)R=Math.min(R,(this.W-x)/s);else if(s<-1e-4)R=Math.min(R,(-this.W-x)/s);if(c>1e-4)R=Math.min(R,(this.D-z)/c);else if(c<-1e-4)R=Math.min(R,(-this.D-z)/c);for(const q of T){const dx=q.x-x,dz=q.z-z,t=dx*s+dz*c;if(t<-q.r||t-q.r>R)continue;const e=dx*dx+dz*dz-t*t;if(e>q.r*q.r)continue;if(q.hw===undefined){const h=t-Math.sqrt(q.r*q.r-e);if(h>0&&h<R)R=h}else{const ox=-dx*q.c+dz*q.s,oz=-dx*q.s-dz*q.c,ux=s*q.c-c*q.s,uz=s*q.s+c*q.c;let t0=0,t1=1e9;for(const[o,d,w]of[[ox,ux,q.hw],[oz,uz,q.hd]]){if(Math.abs(d)<1e-6){if(Math.abs(o)>w)t0=2e9;continue}let m=(-w-o)/d,n=(w-o)/d;if(m>n)[m,n]=[n,m];t0=Math.max(t0,m);t1=Math.min(t1,n)}if(t0<t1&&t0>0&&t0<R)R=t0}}return Math.max(.3,R)}
  // ---- people
  hider(o){const h={id:++this.id,h:1,x:0,z:0,y:0,yaw:0,px:0,pz:0,pyaw:0,vx:0,vz:0,spd:0,mode:'obj',kind:'barrel',team:2,hearts:HEARTS,score:0,fear:0,breath:1,hold:false,gasp:0,inv:0,mt:0,cd:0,tcd:0,hop:0,jig:0,up:0,look:0,blink:this.rr(1,4),eyes:1,seen:0,sayT:0,seed:this.R(),still:0,moved:0,ai:{t:this.rr(4,9),nerve:.5},...o};this.hs.push(h);return h}
  man(type,x,z,yaw){const m=MEN[type],k={id:++this.id,k:1,type,m,kind:m.kind,scale:m.scale,x,z,px:x,pz:z,yaw,pyaw:yaw,head:0,headP:0,vx:0,vz:0,spd:0,st:'count',t:0,path:null,pi:0,wait:0,sus:new Map(),alert:0,mark:0,sayT:0,act:null,at:0,R:this.ev.night?8.2:10.5,half:.56,seed:this.R(),name:this.ks.length,cdPoke:0,down:0,zone:null,visited:[],mood:this.rr(6,16),stuck:0};this.ks.push(k);return k}
  setHide(kind){this.ph='hide';this.t=0;this.T=this.ev.hide||110;this.st='count';this.cnt=this.o.count??9;const L=this.L;
    this.me=this.hider({me:true,name:'me',kind,x:this.o.x??0,z:this.o.z??5.6,yaw:PI,team:2});this.free(this.me);
    const names=RIVALS.slice();for(let i=names.length-1;i>0;i--){const j=this.R()*(i+1)|0;[names[i],names[j]]=[names[j],names[i]]}const pool=(this.ev.pool||Object.keys(KINDS).slice(0,8)).filter(k=>KINDS[k]);
    for(let i=0;i<(this.ev.rivals??7);i++){const a=i/7*TAU+.3;const h=this.hider({name:names[i],kind:pool[(i+(this.ev.seed||0))%pool.length],x:Math.cos(a)*3.9,z:Math.sin(a)*3.9+1,yaw:0,team:3+i%5,hearts:1+(this.R()<.45?1:0)});h.ai.nerve=this.rr(.25,.9);h.ai.bold=this.rr(.1,1);h.ai.wait=this.rr(0,1.2);this.free(h);this.sendOff(h)}
    const g=L.gate||[0,-L.D+1.6];(this.ev.men||['spear','sword','spear']).forEach((m,i,A)=>{const k=this.man(m,g[0]+(i-(A.length-1)/2)*1.7,g[1],PI);k.wall=1})}
  free(u){for(let i=0;i<30;i++){let ok=true;const r=this.rad(u);for(const o of this.objs)if(!o.dead&&hyp(o.x-u.x,o.z-u.z)<KINDS[o.k].r+r+.05){ok=false;break}if(ok&&!this.low[this.cell(u.x,u.z)])break;u.x+=this.rr(-1,1);u.z+=this.rr(-1,1)}u.px=u.x;u.pz=u.z}
  rad(u){return u.k?.42:u.mode==='obj'?KINDS[u.kind].r:.34}
  // ---- moving without going through things
  slide(u,dt,r){u.x+=u.vx*dt;u.z+=u.vz*dt;const W=this.W-r,D=this.D-r;let hit=false;if(u.x>W){u.x=W;hit=true}if(u.x<-W){u.x=-W;hit=true}if(u.z>D){u.z=D;hit=true}if(u.z<-D){u.z=-D;hit=true}
    for(const c of this.L.cols){const dx=u.x-c.x,dz=u.z-c.z,R=c.r+r;if(dx*dx+dz*dz>R*R)continue;if(c.hw===undefined){const d=hyp(dx,dz)||.01;u.x=c.x+dx/d*R;u.z=c.z+dz/d*R;hit=true}else{let a=dx*c.c-dz*c.s,b=dx*c.s+dz*c.c;const ca=cl(a,-c.hw,c.hw),cb=cl(b,-c.hd,c.hd);let ex=a-ca,ez=b-cb,d=hyp(ex,ez);if(d>=r)continue;hit=true;if(d<1e-4){const p=c.hw-Math.abs(a),q=c.hd-Math.abs(b);if(p<q)a=Math.sign(a||1)*(c.hw+r);else b=Math.sign(b||1)*(c.hd+r)}else{a=ca+ex/d*r;b=cb+ez/d*r}u.x=c.x+a*c.c+b*c.s;u.z=c.z-a*c.s+b*c.c}}
    return hit}
  bump(u,r,skip){let hit=null;for(const o of this.objs){if(o.dead||o===skip)continue;const K=KINDS[o.k],dx=u.x-o.x,dz=u.z-o.z,R=K.r+r,d2=dx*dx+dz*dz;if(d2>R*R)continue;const d=Math.sqrt(d2)||.01;if(K.alive){o.x-=dx/d*(R-d)*.8;o.z-=dz/d*(R-d)*.8;o.flee=1.2;o.w=0}else{u.x+=dx/d*(R-d);u.z+=dz/d*(R-d)}hit=o}return hit}
  walk(u,tx,tz,sp,dt,near=.35){ // follow a path to a point; true when there
    if(!u.path||u.tx!==tx||u.tz!==tz){u.path=this.path(u.x,u.z,tx,tz);u.pi=0;u.tx=tx;u.tz=tz;u.stuck=0}
    const P=u.path;if(hyp(u.x-tx,u.z-tz)<near||u.pi>=P.length){u.vx=u.vz=0;return true}const p=P[u.pi],dx=p[0]-u.x,dz=p[1]-u.z,d=hyp(dx,dz);if(d<(u.pi===P.length-1?near*.8:.42)){u.pi++;return this.walk(u,tx,tz,sp,dt,near)}
    const a=Math.atan2(dx,dz);u.yaw=turn(u.yaw,a,(u.h?9:6)*dt);const k=Math.max(.25,Math.cos(wrap(a-u.yaw)));u.vx=Math.sin(a)*sp*k;u.vz=Math.cos(a)*sp*k;const x=u.x,z=u.z;this.slide(u,dt,u.k?.38:.34);this.bump(u,u.k?.30:.30,u.skip);const got=hyp(u.x-x,u.z-z);if(got<sp*k*dt*.3){u.stuck+=dt;if(u.stuck>.7){u.stuck=0;u.path=null;u.x+=this.rr(-.4,.4);u.z+=this.rr(-.4,.4);this.slide(u,0,.38);if((u.jam=(u.jam||0)+1)>3){u.jam=0;return true}}}else u.stuck=Math.max(0,u.stuck-dt);return false}
  // ---- the clock
  step(dt,inp={}){for(const u of this.hs){u.px=u.x;u.pz=u.z;u.pyaw=u.yaw}for(const u of this.ks){u.px=u.x;u.pz=u.z;u.pyaw=u.yaw}this.inp=inp;
    if(this.st==='count'){this.cnt-=dt;if(this.ph==='hide'&&!this.me.ghost)for(const k of this.ks){k.ct=(k.ct??.5+1.7*k.name)-dt;if(k.ct<0){k.ct=5.2;k.cs=(k.cs??k.name)+1;this.say(k,'k_c'+(k.cs%4+1),2.2)}}if(this.cnt<=0){this.st='play';this.ev_('go',{});for(const k of this.ks)if(k.st==='count'){this.set(k,'wake');k.t=-this.rr(0,.5)}}}
    else if(this.st==='play'){this.t+=dt;if(this.ph==='hide'){if(this.t>=this.T||this.over())this.endHide()}else if(this.t>=this.T||this.hs.every(h=>h.mode==='caged'))this.endSeek()}
    else if(this.st==='end'){this.et+=dt}
    if(this.st!=='end'||this.et<8){this.animals(dt);for(const h of this.hs)h.me?this.player(h,dt,inp):this.rival(h,dt);this.apart();if(this.ph==='hide'){this.director(dt);for(const k of this.ks)this.think(k,dt);this.purses(dt)}else this.seeker(this.kp,dt,inp);this.after(dt)}
    }
  // two disguises never stand in one another; the one that came last gives way, without looking as if it walked
  apart(){const L=this.hs;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.mode!=='obj'||b.mode!=='obj')continue;const dx=a.x-b.x,dz=a.z-b.z,R=KINDS[a.kind].r+KINDS[b.kind].r,d2=dx*dx+dz*dz;if(d2>=R*R)continue;const d=Math.sqrt(d2)||.01,m=a.me&&a.still>=b.still?b:b.me&&b.still>=a.still?a:a.still<b.still?a:b,s=m===a?1:-1,e=Math.min(R-d,.12),ux=dx/d||1,uz=dz/d;m.x+=s*ux*e;m.z+=s*uz*e;m.px+=s*ux*e;m.pz+=s*uz*e;this.bump(m,KINDS[m.kind].r)}}
  over(){return this.me.mode==='caged'||this.me.mode==='lead'&&this.me.mt>1.2}
  after(dt){for(const h of this.hs){h.mt+=dt;h.cd=Math.max(0,h.cd-dt);h.tough=Math.max(0,(h.tough||0)-dt);h.tcd=Math.max(0,h.tcd-dt);h.inv=Math.max(0,h.inv-dt);h.sayT=Math.max(0,h.sayT-dt);h.hop=Math.max(0,h.hop-dt);h.blink-=dt;if(h.blink<-.12)h.blink=this.rr(1.4,5);const s=hyp(h.x-h.px,h.z-h.pz)/dt;h.spd+=(s-h.spd)*Math.min(1,dt*14);if(h.mode==='obj'){const mv=h.spd>.25;h.up+=((mv?1:0)-h.up)*Math.min(1,dt*(mv?16:9));h.still=mv?0:h.still+dt}else h.still=0}
    for(const k of this.ks){k.sayT=Math.max(0,k.sayT-dt);const s=hyp(k.x-k.px,k.z-k.pz)/dt;k.spd+=(s-k.spd)*Math.min(1,dt*12);if(k.act){k.at+=dt;if(k.at>=k.act.dur)k.act=null}}
    for(const c of this.clouds||[])c.t+=dt;if(this.clouds)this.clouds=this.clouds.filter(c=>c.t<c.T)}
  act(k,name,dur){k.act={k:name,dur};k.at=0}
  // hens and sheep: a few steps, a peck, a few steps; they run from whoever bumps into them
  animals(dt){for(const o of this.objs){const K=KINDS[o.k];if(!K.alive||o.dead)continue;o.w-=dt;o.flee=Math.max(0,(o.flee||0)-dt);if(o.w<0){if(o.go){o.go=0;o.w=this.rr(1.2,4.5)}else{o.go=1;o.w=this.rr(.5,1.6);const b=hyp(o.x-o.x0,o.z-o.z0)>3.2;o.a=b?Math.atan2(o.x0-o.x,o.z0-o.z):this.rr(-PI,PI)}}
      if(o.herd){const d=hyp(o.herd.x-o.x,o.herd.z-o.z);o.herdT-=dt;if(o.herdT<0)o.herd=null;else if(d>1.6){o.go=1;o.w=.3;o.a=ang(o,o.herd);o.flee=.2}}
      const go=o.go||o.flee>0;o.sp=(o.sp||0)+(((go?(o.flee>0?2.6:.65):0))-(o.sp||0))*Math.min(1,dt*8);if(o.sp>.05){o.yaw=turn(o.yaw,o.a??o.yaw,dt*6);const u={x:o.x,z:o.z,vx:Math.sin(o.yaw)*o.sp,vz:Math.cos(o.yaw)*o.sp};if(this.slide(u,dt,K.r))o.a=this.rr(-PI,PI);for(const q of this.objs)if(q!==o&&!q.dead){const dx=u.x-q.x,dz=u.z-q.z,R=K.r+KINDS[q.k].r;if(dx*dx+dz*dz<R*R){const d=hyp(dx,dz)||.01;u.x+=dx/d*(R-d);u.z+=dz/d*(R-d)}}o.x=u.x;o.z=u.z}}}
  // ---- sounds travel
  noise(x,z,r,who,k=1){for(const m of this.ks){const d=hyp(m.x-x,m.z-z);if(d>r||m.deaf>0||!'patrol look goto inspect hunt'.includes(m.st))continue;if(m.st==='inspect'&&m.ins?.h&&d<4)continue;m.heard={x:x+this.rr(-1,1)*d*.12,z:z+this.rr(-1,1)*d*.12,who,k};if(m.st!=='inspect'||k>1){m.mark=.6;this.set(m,'hear');m.wait=.35+d*.04;m.lx=m.heard.x;m.lz=m.heard.z}}}
  add(h,n,why){if(this.st!=='play')return;h.score+=n;if(why==='bowl')h.bowls=(h.bowls||0)+1;if(h.me)this.ev_('pts',{n,why,x:h.x,z:h.z})}
  // ---- the player as a hider
  player(h,dt,I){if(this.ph!=='hide')return;const run=!!I.run;let mx=I.x||0,mz=I.z||0,ml=hyp(mx,mz);if(ml>1){mx/=ml;mz/=ml;ml=1}
    if(this.st==='end'){this.ending(h,dt);return}
    this.body(h,dt,mx,mz,ml,run,I);
    // holding his breath: letting go under his nose puffs, and the lungs fill quickly only while he looks away
    const eyed=h.near&&h.near.st==='inspect'&&(h.near.looking||0)>.55;h.rel=Math.max(0,(h.rel||0)-dt);if(I.hold&&!h.held)h.press=.17;h.held=!!I.hold;h.press=Math.max(0,(h.press||0)-dt);const was=h.hold;h.hold=!!I.hold&&h.mode==='obj'&&h.gasp<=0&&h.rel<=0&&(was?h.breath>0:h.breath>.08);
    if(h.hold){if(!was)this.ev_('inhale',{});h.breath-=dt/(this.ev.breath||3.2);if(h.breath<=0){h.breath=0;h.gasp=1.3;h.hold=false;this.ev_('gasp',{x:h.x,z:h.z});h.fear=Math.min(1,h.fear+.35);if(h.near?.st==='inspect'){h.near.ins.sus+=.34;this.say(h.near,'k_huh',1.2)}else this.noise(h.x,h.z,4,h)}}
    else{if(was&&h.breath>0){h.rel=.28;this.ev_('exhale',{x:h.x,z:h.z});if(eyed){h.fear=Math.min(1,h.fear+.30);h.near.ins.sus+=.07}}h.breath=Math.min(1,h.breath+dt*(eyed?.10:h.gasp>0?.45:1.0));h.gasp=Math.max(0,h.gasp-dt)}
    if(h.mode==='obj'){if(I.taunt&&h.tcd<=0)this.taunt(h);if(I.move&&h.cd<=0)this.special(h)}
    if(I.swap)this.swap(h)}
  // one step of anybody who hides
  body(h,dt,mx,mz,ml,run,I){const K=KINDS[h.kind];h.fear=Math.max(0,h.fear-dt*.35*(h.near?0:1));
    if(h.mode==='obj'){if(h.roll>0){h.roll-=dt;h.vx=Math.sin(h.ra)*9*Math.min(1,h.roll*3);h.vz=Math.cos(h.ra)*9*Math.min(1,h.roll*3);h.spin=(h.spin||0)+dt*17;if(this.slide(h,dt,K.r)&&h.roll>.15)h.roll=.15;const b=this.bump(h,K.r);if(b&&h.roll>.1){h.roll=.1;this.ev_('thud',{x:h.x,z:h.z})}for(const k of this.ks)if(k.st!=='down'&&hyp(k.x-h.x,k.z-h.z)<K.r+.6){this.knock(k,h.ra);this.add(h,60,'bowl');this.ev_('bowl',{x:k.x,z:k.z,me:h.me})}if(h.roll<=0){h.spin=0;h.vx=h.vz=0}return}
      const top=(run?WADDLE:K.v)*(h.pass>0?1.15:1);if(ml>.1){const a=Math.atan2(mx,mz);const d=Math.abs(wrap(a-h.yaw));h.yaw=turn(h.yaw,a,dt*(run?9:7));const k=h.up<.35?.12:d>1.6?.35:1;h.vx+=(mx*top*k-h.vx)*Math.min(1,dt*12);h.vz+=(mz*top*k-h.vz)*Math.min(1,dt*12);h.moved=this.t;if(run)this.loud(h,dt,5.5)}else{h.vx*=Math.exp(-dt*22);h.vz*=Math.exp(-dt*22);if(hyp(h.vx,h.vz)<.06)h.vx=h.vz=0}h.run=run&&ml>.1;h.pass=Math.max(0,(h.pass||0)-dt);if(ml>.1&&h.up<.02)h.up=.03;this.slide(h,dt,K.r);this.bump(h,K.r)}
    else if(h.mode==='bare'){const top=RUN*(h.me?1:h.ai.pace||.93);if(ml>.1){h.yaw=turn(h.yaw,Math.atan2(mx,mz),dt*12);h.vx+=(mx*top-h.vx)*Math.min(1,dt*9);h.vz+=(mz*top-h.vz)*Math.min(1,dt*9)}else{h.vx*=Math.exp(-dt*12);h.vz*=Math.exp(-dt*12)}this.slide(h,dt,.34);this.bump(h,.34,h.skip)}
    else if(h.mode==='pop'){h.vx*=Math.exp(-dt*3);h.vz*=Math.exp(-dt*3);this.slide(h,dt,.34);this.bump(h,.34);if(h.mt>.42)this.mode(h,'bare')}
    else if(h.mode==='tumble'){h.vx*=Math.exp(-dt*2.4);h.vz*=Math.exp(-dt*2.4);this.slide(h,dt,.34);this.bump(h,.34);if(h.mt>.95)this.mode(h,h.hearts>0?'bare':'lead')}
    else if(h.mode==='dive'){const o=h.into,u=cl(h.mt/.42,0,1);h.x=h.fx+(o.x-h.fx)*u;h.z=h.fz+(o.z-h.fz)*u;h.y=Math.sin(u*PI)*.95;if(o.dead){h.y=0;this.mode(h,'bare')}else if(u>=1){h.y=0;this.wear(h,o)}}
    else if(h.mode==='lead'){const g=this.L.cage;h.vx=h.vz=0;if(this.walk(h,g[0]+(h.id%3-1)*1.1,g[1]+3.5,2.7,dt,.9)||h.mt>16){this.cage(h)}}
    else h.vx=h.vz=0}
  cage(h){const g=this.L.cage,n=this.hs.filter(q=>q.mode==='caged').length;h.x=g[0]+((n%4)-1.5)*1.05;h.z=g[1]+((n>>2)-.5)*1.5;h.px=h.x;h.pz=h.z;h.yaw=this.rr(-.4,.4);h.y=.32;this.mode(h,'caged');this.ev_('caged',{h})}
  mode(h,m){h.mode=m;h.mt=0;h.path=null}
  loud(h,dt,r){h.ln=(h.ln||0)-dt;if(h.ln<=0){h.ln=.55;this.noise(h.x,h.z,r,h)}}
  // what lies within arm's reach and can be worn
  reach(h){let b=null,bd=h.mode==='bare'?2.1:1.75;const r=this.rad(h);for(const o of this.objs){if(o.dead||!this.can.has(o.k)&&h.me)continue;const d=hyp(o.x-h.x,o.z-h.z)-(h.mode==='obj'?r:0)-KINDS[o.k].r*.4;let f=d;const a=Math.abs(wrap(ang(h,o)-h.yaw));f+=a*.35;if(h.mode==='obj'&&o.k===h.kind)continue;if(d<bd&&f<bd+.5&&(!b||f<b.f))b={o,f}}return b?.o||null}
  swap(h){if(h.mode!=='bare'&&h.mode!=='obj'||h.roll>0)return false;const o=this.reach(h);if(!o){if(h.me)this.ev_('no',{});return false}
    if(h.mode==='obj'){this.leave(h)}
    h.into=o;h.fx=h.x;h.fz=h.z;h.yaw=ang(h,o);this.mode(h,'dive');this.ev_('dive',{x:h.x,z:h.z,me:h.me});
    // whoever sees it knows which one to open
    let saw=0;for(const k of this.ks)if(this.sees(k,h,true)||k.st==='chase'&&k.prey===h&&dist(k,h)<6&&this.los(k.x,k.z,h.x,h.z)){k.know=o;k.knowH=h;k.kt=this.t;saw=1}if(saw&&h.me)this.ev_('saw',{});return true}
  leave(h){const o={k:h.kind,x:h.x,z:h.z,yaw:h.yaw,x0:h.x,z0:h.z,w:3,dead:false,fresh:1,team:h.team};this.objs.push(o);this.occ(o,1);h.skip=o;this.ev_('left',{o,h})}
  wear(h,o){h.x=o.x;h.z=o.z;h.yaw=o.yaw;h.kind=o.k;h.kteam=o.team;o.dead=true;this.occ(o,-1);h.skip=null;this.mode(h,'obj');h.up=0;h.vx=h.vz=0;h.jig=.45;this.ev_('wore',{o,h});if(h.me)h.fear=0}
  smash(o,by){if(o.dead)return;o.dead=true;this.occ(o,-1);this.ev_('smash',{k:o.k,x:o.x,z:o.z,o,by})}
  // his cover is gone: out he jumps
  burst(h,by){if(h.mode!=='obj')return;this.ev_('burst',{k:h.kind,x:h.x,z:h.z,h,by});const a=by?ang(by,h):this.rr(-PI,PI);this.mode(h,'pop');h.vx=Math.sin(a)*4.6;h.vz=Math.cos(a)*4.6;h.yaw=a;h.inv=1.0;h.roll=0;h.spin=0;h.hold=false;h.fear=0;h.found=(h.found||0)+1;if(!h.me){h.ai.go=null;this.say(h,this.pick(['h_eek','h_oops','h_no']),1.4)}
    for(const k of this.ks)if(k.st!=='down'&&k!==by&&dist(k,h)<13&&this.los(k.x,k.z,h.x,h.z)){k.prey=h;this.set(k,'chase');k.lost=0;k.lx=h.x;k.lz=h.z;k.lvx=k.lvz=0}if(by){by.prey=h;by.lost=0;by.lx=h.x;by.lz=h.z;by.lvx=by.lvz=0;if(by.st!=='down')this.set(by,'gloat')}}
  hurt(h,by){if(h.inv>0||h.mode!=='bare')return;h.hearts--;const a=ang(by,h);this.mode(h,'tumble');h.vx=Math.sin(a)*6.5;h.vz=Math.cos(a)*6.5;h.yaw=a+PI;h.inv=2.2;this.ev_('hurt',{h,by,x:h.x,z:h.z});if(h.hearts<=0){this.ev_('caught',{h,by});by.lead=h}}
  knock(k,a){if(k.st==='down')return;this.set(k,'down');k.act=null;k.vx=Math.sin(a)*3.4;k.vz=Math.cos(a)*3.4;k.ins=null;this.say(k,'k_ow',1.4);this.ev_('fall',{k,x:k.x,z:k.z})}
  // ---- mischief
  taunt(h){const near=this.ks.filter(k=>dist(k,h)<12&&k.st!=='down').length,close=this.ks.some(k=>dist(k,h)<5.5&&k.st!=='down');h.tcd=2.6;h.hop=.7;const n=15+near*20+(close?40:0);this.add(h,n,'taunt');h.taunts=(h.taunts||0)+1;h.ts=(h.ts||0)+1;this.ev_('taunt',{h,n,x:h.x,z:h.z});this.say(h,this.pick(['h_t1','h_t2','h_t3','h_t4','h_t5']),1.4);for(const k of this.ks)if(k.st==='inspect'&&k.ins.h===h)k.ins.sus+=.6;this.noise(h.x,h.z,11,h,1)}
  cloud(x,z,r,T,kind){(this.clouds=this.clouds||[]).push({x,z,r,T,t:0,kind});this.ev_('cloud',{x,z,r,T,kind})}
  special(h){const K=KINDS[h.kind],m=K.move;h.cd=K.cd;h.moved=this.t;const men=r=>this.ks.filter(k=>dist(k,h)<r&&k.st!=='down');this.ev_('move',{h,m,x:h.x,z:h.z});
    if(m==='roll'||m==='dash'){h.roll=.85;h.ra=h.yaw;h.spin=0;if(!h.me){/* a rival bowls at the nearest knight */const k=men(9).sort((a,b)=>dist(a,h)-dist(b,h))[0];if(k)h.ra=h.yaw=ang(h,k)}}
    else if(m==='puff'){this.cloud(h.x,h.z,3.6,3.2,K.fam);for(const k of men(4.2)){this.set(k,'sneeze');this.add(h,30,'puff')}}
    else if(m==='throw'){let t=null;for(let i=0;i<20;i++){const a=this.rr(-PI,PI),d=this.rr(8,13),x=h.x+Math.sin(a)*d,z=h.z+Math.cos(a)*d;if(Math.abs(x)<this.W-1&&Math.abs(z)<this.D-1){t=[x,z];break}}t=t||[0,0];this.ev_('decoy',{x:t[0],z:t[1]});for(const k of this.ks)if(k.st!=='down'&&k.st!=='chase'){k.ins=null;k.mark=.6;k.lx=t[0];k.lz=t[1];k.heard={x:t[0],z:t[1]};this.set(k,'hear');k.wait=.4}}
    else if(m==='boo'){for(const k of men(7)){this.set(k,'scared');k.fa=ang(h,k);this.say(k,'k_aah',1.6);this.add(h,30,'boo')}}
    else if(m==='stew'||m==='coins'){for(const k of men(14)){k.bait={x:h.x+Math.sin(h.yaw+k.id*2.1)*1.5,z:h.z+Math.cos(h.yaw+k.id*2.1)*1.5,w:m};this.set(k,'bait')}}
    else if(m==='bees'){for(const k of men(8)){this.set(k,'scared');k.bees=4.5;k.fa=ang(h,k);this.say(k,'k_bees',1.8);this.add(h,30,'bees')}}
    else if(m==='pass'){h.pass=5}
    else if(m==='tough'){h.tough=6}
    else if(m==='flock'||m==='flutter'){for(const o of this.objs)if(!o.dead&&o.k===h.kind&&dist(o,h)<16){o.herd=h;o.herdT=7}for(const k of men(3.2)){this.set(k,'sneeze')}}
    else if(m==='spin'||m==='glove'){for(const k of men(2.7)){this.knock(k,ang(h,k));this.add(h,60,'bowl');this.ev_('bowl',{x:k.x,z:k.z,me:h.me})}}
    else if(m==='slip'){(this.slips=this.slips||[]).push({x:h.x-Math.sin(h.yaw)*1.0,z:h.z-Math.cos(h.yaw)*1.0,t:12})}
    else if(m==='snow'){const k=men(12).sort((a,b)=>dist(a,h)-dist(b,h))[0];if(k){this.ev_('ball',{x:h.x,z:h.z,k});this.knock(k,ang(h,k));this.add(h,60,'bowl')}}}
  purses(dt){this.pt=(this.pt??5)-dt;if(this.st==='play'&&this.pt<0&&this.pur.length<4){this.pt=this.rr(7,11);for(let i=0;i<40;i++){const m=this.me,a=this.rr(-PI,PI),d=this.rr(5,13),x=m.x+Math.sin(a)*d,z=m.z+Math.cos(a)*d,c=this.cell(x,z);if(Math.abs(x)>this.W-1.2||Math.abs(z)>this.D-1.2||this.low[c]||this.ocp[c]||this.pur.some(p=>hyp(p.x-x,p.z-z)<6))continue;if(!this.path(m.x,m.z,x,z).length)continue;this.pur.push({id:++this.id,x,z,t:0});this.ev_('purse',{x,z});break}}
    for(const p of this.pur){p.t+=dt;for(const h of this.hs)if((h.mode==='obj'||h.mode==='bare')&&hyp(h.x-p.x,h.z-p.z)<this.rad(h)+.45){p.got=1;h.purses=(h.purses||0)+1;this.add(h,50,'purse');this.ev_('got',{h,x:p.x,z:p.z});this.noise(p.x,p.z,3.5,h);break}}this.pur=this.pur.filter(p=>!p.got&&p.t<34);
    if(this.slips){for(const s of this.slips){s.t-=dt;for(const k of this.ks)if(k.st!=='down'&&k.spd>.5&&hyp(k.x-s.x,k.z-s.z)<.8){this.knock(k,k.yaw);s.t=0;this.add(this.me,60,'bowl');this.ev_('bowl',{x:k.x,z:k.z,me:true})}}this.slips=this.slips.filter(s=>s.t>0)}}
  // ---- what a searcher sees
  sees(k,h,wide){const d=dist(k,h);if(h.ghost||k.st==='down'||k.st==='sneeze'||k.st==='scared'||k.st==='sleep'||k.st==='count'||k.blind>0)return false;for(const c of this.clouds||[])if(hyp(c.x-h.x,c.z-h.z)<c.r||hyp(c.x-k.x,c.z-k.z)<c.r)return false;const bare=h.mode!=='obj';const R=k.R*(bare?1.55:1);if(d>R)return false;if(d<1.3&&bare)return this.los(k.x,k.z,h.x,h.z);if(Math.abs(wrap(ang(k,h)-k.yaw-k.head))>k.half+(wide?.35:0)+(bare?.25:0))return false;return this.los(k.x,k.z,h.x,h.z)}
  watch(k,dt){const calm='patrol look goto hear search wake'.includes(k.st);let mark=0;for(const h of this.hs){let s=k.sus.get(h)||0;if('caged lead tumble'.includes(h.mode)){k.sus.delete(h);continue}const v=this.sees(k,h);if(h.me&&v)this.meSeen=Math.max(this.meSeen||0,1);
      if(v&&h.mode!=='obj'&&h.mode!=='dive'){s+=dt*4;if(s>.5&&calm){this.spot(k,h)}}
      else if(v&&h.mode==='obj'&&h.spd>.2&&!(h.pass>0)){const K=KINDS[h.kind],d=dist(k,h);const rate=(.35+Math.pow(h.spd/1.8,1.35)*(1.55-d/k.R*.95))*(K.alive&&h.spd<K.v+.2?.22:1)*(h.me?1:.85);s+=rate*dt;k.lx=h.x;k.lz=h.z;k.lh=h;if(s>=1&&calm)this.spot(k,h);else if(s>.34&&k.st!=='inspect'&&k.st!=='goto'&&k.st!=='stare'&&calm){this.set(k,'stare');k.wait=this.rr(.9,1.3);k.sh=h;this.say(k,this.pick(['k_hm','k_what','k_move']),1.5);this.ev_('hm',{k,h})}}
      else s=Math.max(0,s-dt*(k.st==='stare'?.03:.10));
      if(s>0)k.sus.set(h,s);else k.sus.delete(h);if(h.me)mark=Math.max(mark,s)}k.mark=Math.max(mark,k.st==='stare'||k.st==='hear'?.5:0)}
  spot(k,h){k.sus.set(h,1);k.prey=h;k.lost=0;k.lx=h.x;k.lz=h.z;this.set(k,'alarm');this.act(k,'point',.8);this.say(k,this.pick(['k_there','k_you','k_got']),1.6);this.ev_('spot',{k,h})}
  set(k,s){k.st=s;k.t=0;k.path=null;k.wait=0;if(s!=='inspect')k.ins=null;k.vx=k.vz=0}
  // ---- what a searcher does
  think(k,dt){k.t+=dt;k.blind=Math.max(0,(k.blind||0)-dt);k.deaf=Math.max(0,(k.deaf||0)-dt);k.bees=Math.max(0,(k.bees||0)-dt);k.cdPoke=Math.max(0,k.cdPoke-dt);const m=k.m,hurry=(this.T-this.t<20?1.15:1)*(1+((this.ev.level||1)-1)*.014);if(this.st==='count'){return}if(this.st==='end'){this.baffled(k,dt);return}
    const wob=Math.sin(this.t*1.25+k.seed*9),face=(x,z,sp=5)=>{k.yaw=turn(k.yaw,Math.atan2(x-k.x,z-k.z),dt*sp)},hd=(a,s=5)=>{k.head+=(cl(a,-1.25,1.25)-k.head)*Math.min(1,dt*s)};this.watch(k,dt);
    switch(k.st){
      case'wake':hd(0);if(k.t>.5){face(0,0,4);if(k.t>1.2)this.next(k)}break;
      case'patrol':hd(wob*.62,3);if(this.walk(k,k.gx,k.gz,m.v*hurry,dt,.5)||k.t>16)this.set(k,'look'),k.wait=this.rr(1.1,2.2);k.mood-=dt;if(k.mood<0){k.mood=this.rr(13,26);const r=this.R();if(r<.34){this.set(k,'sneeze')}else if(r<.55&&!this.near(k,this.me,7)){this.set(k,'sleep');k.wait=this.rr(3,4.5)}else this.say(k,this.pick(['k_idle1','k_idle2','k_idle3','k_idle4','k_idle5']),2.4)}break;
      case'look':hd(Math.sin(k.t*2.4)*1.05,6);if(k.t>k.wait)this.next(k);break;
      case'hear':{const h=k.heard;face(k.lx,k.lz,6);hd(0);if(k.t>k.wait){this.say(k,this.pick(['k_hear1','k_hear2']),1.4);this.set(k,'goto');k.gx=k.lx;k.gz=k.lz;k.why='noise'}break}
      case'stare':face(k.lx,k.lz,7);hd(0);if(k.t>k.wait){const o=this.suspect(k,k.lx,k.lz,k.sh);if(o){this.go(k,o)}else this.next(k)}break;
      case'goto':hd(wob*.3,4);{const o=k.aim;if(o){if(o.h?!this.alive(o):o.dead){this.next(k);break}const r=(o.h?KINDS[o.kind].r:KINDS[o.k].r)+.98;const d=dist(k,o);if(d<r+.15&&this.los(k.x,k.z,o.x,o.z)){this.inspect(k,o);break}k.skip=o.h?null:o;if(this.walk(k,o.x,o.z,(k.why?m.quick:m.v*1.15)*hurry,dt,r)||k.t>13){if(d<r+1.3)this.inspect(k,o);else this.next(k)}}else if(this.walk(k,k.gx,k.gz,m.quick*hurry,dt,1.1)||k.t>12){const q=this.suspect(k,k.gx,k.gz,k.heard?.who);k.left=k.left??1;if(q)this.go(k,q);else this.next(k)}}break;
      case'inspect':this.duel(k,dt,face,hd);break;
      case'alarm':if(k.prey)face(k.prey.x,k.prey.z,9);hd(0,9);if(k.t>.42)this.set(k,'chase');break;
      case'chase':this.chase(k,dt,face,hd,hurry);break;
      case'hunt':hd(wob*.8,5);if(this.walk(k,k.gx,k.gz,m.run*.86,dt,1.0)||k.t>5){k.left=2;const q=this.suspect(k,k.gx,k.gz,k.prey,1);this.say(k,this.pick(['k_lost1','k_lost2','k_lost3']),1.8);if(q){this.go(k,q);k.why='hunt'}else this.next(k)}break;
      case'open':{const o=k.aim;const X=o.h?o:o;if(o.h?!this.alive(o)||o.mode!=='obj':o.dead){this.next(k);break}face(o.x,o.z,9);hd(0);const r=(o.h?KINDS[o.kind].r:KINDS[o.k].r)+m.reach*.62;if(dist(k,o)>r+.3){k.skip=o.h?null:o;if(this.walk(k,o.x,o.z,m.run*.9,dt,r)||k.t>6){if(dist(k,o)>r+1.2)this.next(k)}}else this.strike(k,o)}break;
      case'swing':{const o=k.aim;face(o.x,o.z,k.t<m.wind*.7?8:1);hd(0);if(!k.done&&k.t>=m.wind){k.done=1;this.land(k,o)}if(k.t>m.wind+.55&&k.st==='swing')this.afterStrike(k)}break;
      case'gloat':hd(0);if(k.prey)face(k.prey.x,k.prey.z,6);if(k.t>.55){if(k.prey&&k.prey.mode!=='caged'&&k.prey.mode!=='lead')this.set(k,'chase');else this.next(k)}break;
      case'laugh':hd(0);if(k.t>1.5){if(k.lead){this.set(k,'lead')}else this.next(k)}break;
      case'lead':{const h=k.lead;hd(0);if(!h||h.mode!=='lead'){k.lead=null;this.next(k);break}const a=h.yaw;if(this.walk(k,h.x-Math.sin(a)*1.5,h.z-Math.cos(a)*1.5,3.4,dt,.8))face(h.x,h.z);if(k.t>18){k.lead=null;this.next(k)}}break;
      case'puzzled':hd(0);if(k.t>k.wait)this.next(k);break;
      case'sneeze':hd(0);if(k.t<dt*1.5){this.act(k,'sneeze',1.2);this.say(k,'k_ah',.7)}if(k.t>.62&&!k.snz){k.snz=1;this.say(k,'k_choo',1.2);this.ev_('sneeze',{k})}if(k.t>1.5){k.snz=0;this.next(k)}break;
      case'sleep':hd(0);if(k.t<dt*1.5)this.say(k,'k_zz',k.wait);if(k.t>k.wait){this.say(k,'k_wake',1.3);this.set(k,'look');k.wait=1}break;
      case'scared':hd(0);{const a=k.fa+Math.sin(k.t*7)*.5;k.yaw=turn(k.yaw,a,dt*9);k.vx=Math.sin(k.yaw)*m.run*.85;k.vz=Math.cos(k.yaw)*m.run*.85;if(this.slide(k,dt,.38))k.fa+=dt*5;this.bump(k,.3);if(k.t>(k.bees>0?4.4:2.6)){this.say(k,'k_puh',1.3);this.set(k,'look');k.wait=1.2}}break;
      case'bait':hd(0);{const b=k.bait;if(k.ate>0){k.ate-=dt;face(this.me.x,this.me.z);if(k.ate<=0){this.next(k)}}else if(this.walk(k,b.x,b.z,m.quick,dt,.5)||k.t>7){k.ate=3.2;this.say(k,b.w==='coins'?'k_gold':'k_yum',2.4);this.add(this.me,25,'bait')}}break;
      case'down':k.vx*=Math.exp(-dt*3);k.vz*=Math.exp(-dt*3);this.slide(k,dt,.38);this.bump(k,.3);if(k.t>2.6){this.set(k,'look');k.wait=1;this.say(k,'k_who',1.6)}break}
    // two of them never stand in one another
    for(const q of this.ks)if(q!==k){const dx=k.x-q.x,dz=k.z-q.z,d=hyp(dx,dz);if(d<.85&&d>.01){k.x+=dx/d*(.85-d)*.5;k.z+=dz/d*(.85-d)*.5}}
    for(const h of this.hs)if(h.mode==='obj'&&k.st!=='down'){const dx=k.x-h.x,dz=k.z-h.z,d=hyp(dx,dz),R=KINDS[h.kind].r+.36;if(d<R&&d>.01){k.x+=dx/d*(R-d);k.z+=dz/d*(R-d)}}}
  alive(h){return h.mode==='obj'}
  near(k,h,r){return dist(k,h)<r}
  // where to next: a place in a part of the yard nobody has been to for a while, looking closely at something on the way
  next(k){const Z=this.L.zones;k.prey=null;k.know=null;if(k.left>0&&k.why){k.left--;const q=this.suspect(k,k.x,k.z,null,0);if(q&&this.R()<.75){this.go(k,q);return}}k.left=0;k.why=null;k.heard=null;
    if(k.order){const o=k.order;k.order=null;if(o.h?this.alive(o):!o.dead){this.go(k,o);return}}
    let b=null,bs=-1e9;for(const z of Z){const v=k.visited.indexOf(z),q=this.ks.some(o=>o!==k&&o.zone===z);const s=this.rr(0,8)-(v<0?0:14-v*2)-(q?9:0)-hyp(z.x-k.x,z.z-k.z)*.16;if(s>bs){bs=s;b=z}}k.zone=b;k.visited.unshift(b);k.visited.length=Math.min(k.visited.length,4);
    if(this.R()<.74){const q=this.suspect(k,b.x+this.rr(-3,3),b.z+this.rr(-3,3),null,0);if(q){this.go(k,q);return}}this.spotIn(k,b);this.set(k,'patrol')}
  spotIn(k,z){for(let i=0;i<20;i++){const x=cl(z.x+this.rr(-1,1)*z.r,-this.W+1.2,this.W-1.2),y=cl(z.z+this.rr(-1,1)*z.r,-this.D+1.2,this.D-1.2),c=this.cell(x,y);if(!this.low[c]&&!this.ocp[c]){k.gx=x;k.gz=y;return}}k.gx=0;k.gz=4}
  go(k,o){const w=k.why;this.set(k,'goto');k.aim=o;k.why=w}
  // which of the things around a point looks most suspicious
  suspect(k,x,z,who,sure){const L=[];for(const o of this.objs)if(!o.dead&&!KINDS[o.k].alive){const d=hyp(o.x-x,o.z-z);if(d<4.5)L.push([o,d+this.rr(0,3)+(k.did===o?9:0)])}for(const h of this.hs)if(h.mode==='obj'&&!h.ghost){const d=hyp(h.x-x,h.z-z);if(d<4.5)L.push([h,d+this.rr(0,3)-(h===who?2.2:h.me?0:2.8)+(k.did===h?5:0)+(h.me&&this.t-this.last<(this.ev.rest||12)&&h!==who?12:0)])}if(!L.length)return null;L.sort((a,b)=>a[1]-b[1]);return L[0][0]}
  // ---- the duel: he sniffs, you do not breathe
  inspect(k,o){this.set(k,'inspect');k.did=o;k.aim=o;const h=o.h?o:null,me=h?.me;if(me){this.last=this.t;h.near=k}const n=me?(this.R()<.45?2:3):h?2:1,P=[];for(let i=0;i<n;i++){P.push(['look',me?this.rr(1.5,2.3):h?this.rr(1,1.7):this.rr(.8,1.4)]);if(i<n-1)P.push(['away',me?this.rr(.95,1.5):this.rr(.8,1.2)])}k.ins={h,o,P,i:0,t:0,sus:k.why==='hunt'?.30:k.why==='noise'?.18:0,x:o.x,z:o.z,looks:0,mv:0};this.say(k,this.pick(['k_sniff1','k_sniff2','k_sniff3']),1.8);this.ev_('inspect',{k,o,me})}
  duel(k,dt,face,hd){const I=k.ins,o=I.o,h=I.h;if(!I){this.next(k);return}if(h?!this.alive(h):o.dead){if(h&&h.mode!=='caged'&&h.mode!=='lead'){this.spot(k,h)}else this.next(k);return}
    const X=h?h.x:o.x,Z=h?h.z:o.z,d=hyp(k.x-X,k.z-Z),mv=h?h.spd:0;I.t+=dt;const p=I.P[I.i];
    if(I.lv){ // the false farewell: off he goes, and round he spins
      I.lt+=dt;if(I.lt<I.lw){const a=ang({x:X,z:Z},k);k.yaw=turn(k.yaw,a,dt*7);hd(0);k.vx=Math.sin(a)*1.5;k.vz=Math.cos(a)*1.5;if(I.lt>.3){this.slide(k,dt,.38);this.bump(k,.3)}k.looking=0;if(h&&mv>.25)I.mv+=dt}
      else{k.yaw=turn(k.yaw,Math.atan2(X-k.x,Z-k.z),dt*14);hd(0,12);k.looking=1;if(I.lt>I.lw+.12&&!I.boo){I.boo=1;this.ev_('whirl',{k,me:h?.me})}if(h&&(mv>.2||h.up>.4)&&I.lt>I.lw+.25){this.spot(k,h);return}if(h?.me)this.tremble(k,h,dt,.8);if(I.lt>I.lw+1.25){this.say(k,'k_none',1.6);this.relief(k,h);this.next(k)}}return}
    if(!p){this.verdict(k);return}
    if(p[0]==='look'){const tel=.36;face(X,Z,6);hd(0,I.t<tel?6:10);k.looking=I.t>tel?1:I.t/tel;if(I.t<=tel&&!I.told&&I.i){I.told=1;this.ev_('turn',{k,me:h?.me})}
      if(k.looking>=1){if(h&&(mv>.22||h.up>.45)&&!(h.pass>0)){this.spot(k,h);return}if(h&&I.mv>.35){I.sus+=.28;I.mv=0;this.say(k,'k_was',1.6)}if(h?.me)this.tremble(k,h,dt,1);else if(h){h.jig=Math.max(h.jig,.12+.2*(1-h.ai.nerve))}}
      if(I.t>p[1]+tel){I.i++;I.t=0;I.told=0;I.looks++;if(I.P[I.i]){this.say(k,this.pick(['k_hm','k_smell','k_think']),1.1);this.ev_('awayturn',{k,me:h?.me});I.side=this.R()<.5?-1:1}}}
    else{hd(I.side*1.25,5);k.yaw=turn(k.yaw,Math.atan2(X-k.x,Z-k.z)+I.side*1.35,dt*4.2);k.looking=0;if(h){if(mv>.25){I.mv+=dt;I.sus+=dt*.10}if(h.me){h.fear=Math.max(0,h.fear-dt*(h.hold?.3:1.05))}}if(I.t>p[1]){I.i++;I.t=0}}
    if(h?.me&&d>3.6&&k.looking<1&&mv>.2){}
    if(I.sus>=1){this.verdict(k)}}
  tremble(k,h,dt,m){const lv=this.ev.level||1;if(h.hold)h.fear=Math.max(0,h.fear-dt*.42);else h.fear=Math.min(1,h.fear+dt*(.62+lv*.05)*m);if(h.fear>.36)k.ins.sus+=dt*(h.fear-.22)*.95;h.jig=Math.max(h.jig,h.fear>.3?h.fear:0);this.add(h,dt*(h.hold?16:8),'nerve');h.nerve=(h.nerve||0)+dt}
  relief(k,h){if(h?.me){h.near=null;this.add(h,40,'calm');h.calm=(h.calm||0)+1;this.ev_('calm',{x:h.x,z:h.z})}}
  verdict(k){const I=k.ins,o=I.o,h=I.h,lv=this.ev.level||1;k.looking=0;
    if(h?.me){if(I.sus>=.72){this.poke(k,o,0)}else if(I.sus>=.34||(!I.pk&&this.R()<.12+lv*.05)){I.pk=1;this.poke(k,o,1)}else if(this.R()<.22+lv*.06){I.lv=1;I.lt=0;I.lw=this.rr(1.3,2.1);this.say(k,'k_none',1.4);this.ev_('leave',{k,me:1,fake:1})}else{this.say(k,this.pick(['k_none','k_just','k_noth']),1.8);this.ev_('leave',{k,me:1});this.relief(k,h);this.next(k)}return}
    if(h){const bad=I.sus+(1-h.ai.nerve)*.6+this.rr(-.2,.4)+(k.why?.15:0)+Math.min(.3,this.t*.003);if(bad>.60)this.poke(k,o,0);else{this.say(k,this.pick(['k_none','k_just','k_noth']),1.6);this.next(k)}return}
    // a real thing: now and then he makes sure of it
    const lim=this.busy.filter(t=>this.t-t<14).length;if(this.R()<(k.why==='hunt'?.55:k.type==='captain'?.42:.26)&&lim<3){this.busy.push(this.t);this.poke(k,o,0)}else{this.say(k,this.pick(['k_just','k_noth','k_none']),1.5);this.next(k)}}
  // the spear comes: at the right moment you can pull in your belly
  poke(k,o,test){k.ins=null;this.set(k,'swing');k.aim=o;k.done=0;k.test=test;const m=k.m;k.windT=m.wind+(test?.42:0);k.m={...m,wind:k.windT};this.act(k,k.type==='spear'?'thrust':k.type==='sword'?'chop':'kick',1.1+(test?.42:0));k.act.slow=k.windT/m.wind;if(test&&o.me){o.near=k;this.ev_('wind',{k,T:k.windT})}}
  strike(k,o){this.poke(k,o,0)}
  land(k,o){const m=k.m;k.m=MEN[k.type];const d=dist(k,o);
    if(o.h){if(o.mode==='obj'){if(d>KINDS[o.kind].r+m.reach+.5){this.ev_('swish',{k});return}if(k.test&&o.me&&o.press>0&&!(o.gasp>0)){this.ev_('squeeze',{x:o.x,z:o.z,k});this.add(o,60,'squeeze');o.squeezes=(o.squeezes||0)+1;o.fear=0;o.near=null;k.ok=1;return}if(o.tough>0){this.ev_('clang',{x:o.x,z:o.z,k});this.add(o,60,'clang');k.ok=2;o.near=null;return}if(o.me)o.near=null;this.burst(o,k)}else if(o.mode==='bare'&&d<m.reach+.15)this.hurt(o,k);else this.ev_('swish',{k})}
    else if(!o.dead&&d<KINDS[o.k].r+m.reach+.6){k.broke=o;if(k.type==='captain'){this.ev_('kick',{k,o,a:k.yaw})}this.smash(o,k)}}
  afterStrike(k){const o=k.aim,b=k.broke;k.broke=null;if(k.st!=='swing')return;if(k.ok===2){k.ok=0;this.say(k,'k_hard',1.7);this.act(k,'stun',1.1);this.set(k,'puzzled');k.wait=1.7;return}if(k.ok){k.ok=0;this.say(k,'k_just',1.8);this.ev_('leave',{k,me:1});this.set(k,'puzzled');k.wait=.7;return}
    if(o.h&&(o.mode==='tumble'||o.mode==='lead')){this.say(k,this.pick(['k_ha1','k_ha2']),1.6);this.set(k,'laugh');return}if(o.h){this.set(k,'chase');k.prey=o;return}
    if(b){this.say(k,this.pick(['k_oops1','k_oops2','k_oops3','k_oops4']),2);this.act(k,this.R()<.5?'palm':'shrug',1.4);this.set(k,'puzzled');k.wait=1.5;return}this.next(k)}
  chase(k,dt,face,hd,hurry){const h=k.prey,m=k.m;if(!h||h.mode==='caged'||h.mode==='lead'){if(k.lead)this.set(k,'lead');else this.next(k);return}hd(0,8);const see=this.sees(k,h,true)||dist(k,h)<2.2&&this.los(k.x,k.z,h.x,h.z);
    if(h.mode==='obj'&&k.know&&k.knowH===h){k.aim=h;k.know=null;this.set(k,'open');return}
    if(see&&h.mode!=='obj'){k.lost=0;k.lx=h.x;k.lz=h.z;k.lvx=h.vx;k.lvz=h.vz}else if(see&&h.mode==='obj'&&h.spd>.6){k.aim=h;this.set(k,'open');return}else k.lost=(k.lost||0)+dt;
    if(h.mode==='obj'&&h.spd<=.6&&k.t<.3&&see){k.aim=h;this.set(k,'open');return}
    if(k.lost>(h.me?1.5:1.1)){k.gx=cl((k.lx??k.x)+(k.lvx||0)*.7,-this.W+1,this.W-1);k.gz=cl((k.lz??k.z)+(k.lvz||0)*.7,-this.D+1,this.D-1);if(h.me){this.add(h,40,'lost');this.ev_('shook',{h})}this.set(k,'hunt');k.prey=h;return}
    const d=dist(k,h);if(h.mode==='bare'&&d<m.reach*.92&&h.inv<=.25){k.aim=h;k.ins=null;this.set(k,'swing');k.done=0;k.test=0;this.act(k,k.type==='spear'?'thrust':k.type==='sword'?'slashA':'kick',1.05);return}
    if(h.mode==='tumble'||h.mode==='pop'){face(h.x,h.z,8);return}
    k.rp=(k.rp||0)-dt;const tx=k.lost>0?k.lx??h.x:h.x,tz=k.lost>0?k.lz??h.z:h.z;if(this.straight(k.x,k.z,tx,tz)){const a=Math.atan2(tx-k.x,tz-k.z);k.yaw=turn(k.yaw,a,dt*8);const sp=m.run*hurry*(k.t<.6?.7:1);k.vx=Math.sin(k.yaw)*sp;k.vz=Math.cos(k.yaw)*sp;this.slide(k,dt,.38);this.bump(k,.3);k.path=null}else{if(k.rp<0){k.rp=.35;k.path=this.path(k.x,k.z,tx,tz);k.pi=0;k.tx=tx;k.tz=tz}this.walk(k,k.tx??tx,k.tz??tz,m.run*hurry,dt,.5)}}
  // the end of the search: nobody understands anything
  baffled(k,dt){k.vx=k.vz=0;k.head*=.9;const h=this.hs.filter(h=>h.mode==='dance').sort((a,b)=>dist(a,k)-dist(b,k))[0];if(h)k.yaw=turn(k.yaw,ang(k,h),dt*5);if(!k.baf){k.baf=1;k.bt=this.rr(.2,1.2)}k.bt-=dt;if(k.bt<0){k.bt=this.rr(2,3);const a=this.pick(['palm','shrug','palm']);this.act(k,a,a==='palm'?1.6:1.1);this.say(k,this.pick(['k_end1','k_end2','k_end3']),2,h?.kind||'barrel')}}
  // keeps the pressure up: sees to it that somebody always comes by in the end
  director(dt){if(this.st!=='play')return;const h=this.me;this.meSeen=0;if(h.ghost)return;if(h.mode!=='obj')return;const gap=this.ev.gap||17;if(this.t-Math.max(this.last,this.asked||-99)>gap&&!this.ks.some(k=>k.st==='inspect'&&k.ins.h===h||k.aim===h&&k.st==='goto')){const k=this.ks.filter(k=>k.st==='patrol'||k.st==='look'||k.st==='goto'&&!k.why&&k.aim!==h).sort((a,b)=>dist(a,h)-dist(b,h))[0];if(k){this.asked=this.t;
        // first the neighbour, then you
        const q=this.suspect(k,h.x,h.z,null);if(q&&q!==h&&this.R()<.6){k.why=null;this.go(k,q);k.order=h}else this.go(k,h)}}}
  // ---- the rivals
  sendOff(h){let b=null,bs=-1e9;const A=this.objs.filter(o=>o.k===h.kind&&!o.dead);for(let i=0;i<26;i++){const o=A.length&&this.R()<.8?this.pick(A):null,x=cl((o?o.x:this.rr(-this.W,this.W))+this.rr(-1.7,1.7),-this.W+.9,this.W-.9),z=cl((o?o.z:this.rr(-this.D,this.D))+this.rr(-1.7,1.7),-this.D+.9,this.D-.9);const c=this.cell(x,z);if(this.low[c]||this.ocp[c])continue;const g=this.L.gate||[0,-this.D];let s=this.rr(0,6)-hyp(x-h.x,z-h.z)*(h.ai.far?.02:.10)+Math.min(8,hyp(x-g[0],z-g[1]))*.4;for(const q of this.hs)if(q!==h&&q.ai.go)s-=Math.max(0,6-hyp(q.ai.go[0]-x,q.ai.go[1]-z));if(this.objs.some(q=>!q.dead&&hyp(q.x-x,q.z-z)<KINDS[q.k].r+KINDS[h.kind].r-.05))s-=20;if(s>bs){bs=s;b=[x,z]}}h.ai.go=b;h.path=null}
  watched(h,r=1){return this.ph==='seek'?this.eyesOn(h):this.ks.some(k=>k.st!=='chase'&&this.sees(k,h,true)||k.st==='inspect'&&k.ins?.o===h)}
  rival(h,dt){const A=h.ai;if(this.st==='end'){this.ending(h,dt);return}if(this.st==='count'&&A.wait>0){A.wait-=dt;return}
    h.hold=false;h.fear=Math.max(0,h.fear-dt);
    if(h.mode==='obj'){h.pass=Math.max(0,(h.pass||0)-dt);if(h.roll>0){this.body(h,dt,0,0,0,false,{});return}h.breath=1;if(A.go){const near=this.watched(h);if(near&&this.st!=='count'){A.fz=(A.fz||0)+dt;if(A.fz>A.slow){h.vx=h.vz=0;h.run=false;if(this.R()<dt*.02)A.go=null;return}}else{A.fz=0;A.slow=this.rr(.12,.7)}
        const K=KINDS[h.kind],sp=this.st==='count'?(h.run=true,WADDLE*.92):(h.run=false,K.v*.95);if(h.up<.3){h.up=Math.min(1,h.up+dt*4);h.spd=Math.max(h.spd,.4);return}if(this.walkP(h,A.go[0],A.go[1],sp,dt))A.go=null;return}
      h.vx=h.vz=0;h.run=false;if(this.ph==='seek'){this.hiding(h,dt);return}if(this.st!=='play')return;A.t-=dt;if(A.t>0)return;A.t=this.rr(5,13);const r=this.R(),near=this.watched(h);
      if(near)return;if(r<.30+A.bold*.25){if(h.tcd<=0)this.taunt(h)}else if(r<.72){A.far=this.R()<.3;this.sendOff(h)}else if(r<.80&&this.pur.length){const p=this.pur.slice().sort((a,b)=>dist(a,h)-dist(b,h))[0];if(dist(p,h)<9&&dist(p,h)<dist(p,this.me))A.go=[p.x,p.z]}else if(h.cd<=0&&this.ks.some(k=>dist(k,h)<6))this.special(h)}
    else if(h.mode==='bare'){this.flee(h,dt)}
    else this.body(h,dt,0,0,0,false,{})}
  walkP(h,x,z,sp,dt){const r=KINDS[h.kind].r;const done=this.walk(h,x,z,sp,dt,.4);return done}
  // out of cover: away from whoever chases, then into the best thing nobody is looking at
  flee(h,dt){const A=h.ai;A.pace=this.ph==='seek'?.90+Math.min(.08,(this.ev.level||1)*.01):.90;const foes=this.ph==='seek'?[this.kp]:this.ks.filter(k=>k.prey===h||dist(k,h)<9);A.rt=(A.rt||0)-dt;
    if(h.path&&A.tgt&&(A.tgt.dead))A.tgt=null;if(!A.tgt||A.rt<0){A.rt=this.rr(1.2,2);let b=null,bs=-1e9;for(let i=0;i<46;i++){const o=this.pick(this.objs);if(!o||o.dead)continue;const d=dist(o,h);if(d<2.5||d>24)continue;let s=this.rr(0,5)-Math.abs(d-11)*.3;for(const k of foes){const kd=dist(k,o);s+=Math.min(12,kd)*.8-(this.los(k.x,k.z,o.x,o.z)?3:0);if(Math.abs(wrap(ang(h,o)-ang(h,k)))<.9)s-=9}if(s>bs){bs=s;b=o}}A.tgt=b;h.path=null;if(!b){A.tgt=null;return}}
    const o=A.tgt,d=dist(o,h),K=KINDS[o.k];h.skip=o;const sp=RUN*A.pace;const arrived=this.walk(h,o.x,o.z,sp,dt,K.r+.75);const seen=foes.some(k=>this.ph==='seek'?this.eyesOn(h):this.sees(k,h,true)&&dist(k,h)<9);
    if(d<K.r+1.1){if(!seen||h.mt>9||this.R()<dt*.25){h.into=o;h.fx=h.x;h.fz=h.z;h.yaw=ang(h,o);h.skip=null;this.mode(h,'dive');this.ev_('dive',{x:h.x,z:h.z});for(const k of this.ks)if(this.sees(k,h,true)){k.know=o;k.knowH=h}A.tgt=null;A.go=null;A.t=this.rr(5,10)}else{A.tgt=null;A.rt=0}}else if(arrived){A.tgt=null}}
  // ---- round two: you carry the sword
  endHide(){const h=this.me,ok='obj bare pop dive tumble'.includes(h.mode)&&h.hearts>0;this.st='end';this.et=0;this.surv=ok;for(const q of this.hs){if('obj bare pop dive tumble'.includes(q.mode)&&q.hearts>0){if(q.mode==='obj')this.ev_('burst',{k:q.kind,x:q.x,z:q.z,h:q,soft:1});q.y=0;this.mode(q,'dance');if(ok||!q.me)q.score+=150;q.sv=1}else if(q.mode!=='caged')this.cage(q)}for(const k of this.ks){k.st='end';k.act=null;k.vx=k.vz=0;k.ins=null}this.h1=this.hs.map(q=>({name:q.name,me:q.me,score:Math.round(q.score),sv:!!q.sv}));this.ev_('endhide',{ok})}
  ending(h,dt){h.vx=h.vz=0;h.jig=0;h.fear=0}
  setSeek(){this.ph='seek';this.t=0;this.T=this.ev.seek||100;this.st='count';this.cnt=this.o.count2??6.5;this.clouds=[];this.slips=[];this.pur=[];const sc=new Map(this.hs.map(h=>[h.name,h]));this.old=this.hs;this.hs=[];/* what somebody climbed out of is cleared away, everything broken stands again */for(let i=this.objs.length-1;i>=0;i--){const o=this.objs[i];if(o.fresh){if(!o.dead)this.occ(o,-1);o.dead=true;this.objs.splice(i,1)}}this.objs.forEach(o=>{if(o.dead){o.dead=false;this.occ(o,1)}o.x=o.x0;o.z=o.z0});this.me=null;const g=this.L.gate||[0,-this.D+1.6];
    this.ks=[];this.kp=this.man(this.ev.me||'sword',g[0],g[1]+1.8,0);this.kp.me=true;this.kp.st='count';this.miss=0;this.got=0;this.horn=0;this.combo=0;
    const pool=(this.ev.pool||Object.keys(KINDS).slice(0,8));this.old.filter(h=>!h.me).forEach((o,i)=>{const h=this.hider({name:o.name,team:o.team,kind:this.pick(pool),hearts:1});h.ai={t:this.rr(2,8),nerve:o.ai.nerve,bold:o.ai.bold,far:1,tell:this.rr(3,9),wait:0,type:i%4};h.score=o.score;h.x=this.rr(-4,4);h.z=this.rr(0,7);this.free(h);this.sendOff(h);const p=h.ai.go;if(p){h.x=p[0];h.z=p[1];h.ai.go=null}h.px=h.x;h.pz=h.z;h.yaw=this.rr(-PI,PI);h.eyes=0});this.ev_('seek',{})}
  // is this one on the seeker's screen
  eyesOn(h){const v=this.inp?.cam;if(!v)return false;const dx=h.x-v.x,dz=h.z-v.z,d=hyp(dx,dz);if(d>30)return false;if(d<2)return true;return Math.abs(wrap(Math.atan2(dx,dz)-v.yaw))<v.half+.12&&this.los(this.kp.x,this.kp.z,h.x,h.z)}
  hiding(h,dt){const A=h.ai,k=this.kp;if(this.st!=='play')return;const d=dist(h,k),on=this.eyesOn(h);A.tell-=dt;h.eyes=Math.max(0,(h.eyes||0)-dt*1.2);if(h.scare>0){h.scare-=dt;h.jig=Math.max(h.jig,.9);h.eyes=1}
    // what gives him away
    if(A.tell<0){A.tell=this.rr(4.5,10)*(1+A.nerve*.6);if(d<16){const r=this.R();if(r<.45){h.eyes=1.5}else if(r<.75){h.jig=.7;h.eyes=.8}else{this.say(h,this.pick(['h_hihi','h_hic','h_shh','h_yawn']),1.3);this.ev_('giggle',{h,x:h.x,z:h.z})}}}
    if(d<2.6&&Math.abs(wrap(ang(k,h)-k.yaw))<.8){A.stare=(A.stare||0)+dt;if(A.stare>.9+A.nerve*1.6)h.jig=Math.max(h.jig,.35)}else A.stare=0;
    A.t-=dt;if(A.t<0){A.t=this.rr(4,10);if(!on||this.R()<.10){if(A.type===1&&d>4&&d<16){const a=ang(k,h);A.go=this.clear(k.x+Math.sin(a)*3.4,k.z+Math.cos(a)*3.4)||null}else if(this.R()<.6)this.sendOff(h)}}}
  clear(x,z){for(let i=0;i<12;i++){const X=cl(x+this.rr(-1,1)*i*.2,-this.W+1,this.W-1),Z=cl(z+this.rr(-1,1)*i*.2,-this.D+1,this.D-1),c=this.cell(X,Z);if(!this.low[c]&&!this.ocp[c])return[X,Z]}return null}
  // what the sword would hit
  aimAt(k){let b=null,bs=1e9;const T=(o,r)=>{const d=dist(k,o)-r;if(d>1.75)return;const a=Math.abs(wrap(ang(k,o)-k.yaw));if(a>1.0&&d>.25)return;const s=d+a*1.25;if(s<bs){bs=s;b=o}};for(const o of this.objs)if(!o.dead)T(o,KINDS[o.k].r);for(const h of this.hs)if(h.mode==='obj')T(h,KINDS[h.kind].r);else if(h.mode==='bare'||h.mode==='pop'||h.mode==='dive')T(h,.75);return b}
  seeker(k,dt,I){if(!k)return;k.t+=dt;this.horn=Math.max(0,this.horn-dt);if(this.st!=='play'){k.vx=k.vz=0;if(this.st==='count'&&this.cnt<1.4){k.st='wake';k.yaw=turn(k.yaw,0,dt*4)}return}if(k.st!=='swing'&&k.st!=='down')k.st='play';
    let mx=I.x||0,mz=I.z||0,ml=hyp(mx,mz);if(ml>1){mx/=ml;mz/=ml;ml=1}const top=k.st==='swing'?1.6:I.run===false?2.2:5.3;if(k.st==='down'){ml=0;if(k.t>1.4)k.st='play'}
    if(ml>.1){k.yaw=turn(k.yaw,Math.atan2(mx,mz),dt*(k.st==='swing'?3:11));k.vx+=(mx*top-k.vx)*Math.min(1,dt*10);k.vz+=(mz*top-k.vz)*Math.min(1,dt*10)}else{k.vx*=Math.exp(-dt*14);k.vz*=Math.exp(-dt*14)}this.slide(k,dt,.36);this.bump(k,.28);for(const h of this.hs)if(h.mode==='obj'){const dx=k.x-h.x,dz=k.z-h.z,d=hyp(dx,dz),R=KINDS[h.kind].r+.30;if(d<R&&d>.01){k.x+=dx/d*(R-d);k.z+=dz/d*(R-d)}}
    if(k.st==='play'){k.tgt=this.aimAt(k);if(I.hit){k.st='swing';k.t=0;k.done=0;k.aim=k.tgt;this.act(k,this.R()<.5?'slashA':'slashB',.62);k.act.slow=.55;if(k.aim)k.yaw=ang(k,k.aim);this.ev_('swing',{k})}
      if(I.move&&this.horn<=0){this.horn=13;this.act(k,'cheer',1.3);this.ev_('horn',{x:k.x,z:k.z});for(const h of this.hs)if(h.mode==='obj'&&dist(h,k)<13){h.scare=2.4;this.ev_('scared',{h})}}}
    else if(k.st==='swing'){const o=k.aim;if(!k.done&&k.t>.24){k.done=1;let q=o;if(!q||(q.h?q.mode==='tumble':q.dead))q=this.aimAt(k);if(q){const r=q.h?(q.mode==='obj'?KINDS[q.kind].r:.8):KINDS[q.k].r;if(dist(k,q)<r+2.35){if(q.h){if(q.mode==='obj'){this.burst(q,k);k.st='swing';q.inv=.45;this.combo++;this.add2(40,'found');this.ev_('found',{h:q,x:q.x,z:q.z})}else if(q.inv<=0||q.mode==='pop'){q.hearts=0;q.mode='bare';q.inv=0;this.hurt(q,k);k.lead=null;this.got++;this.add2(100,'catch');this.ev_('catch',{h:q,x:q.x,z:q.z,n:this.got})}}else{this.smash(q,k);this.miss++;this.combo=0;this.t+=5;this.add2(-15,'wrong');this.ev_('wrong',{x:q.x,z:q.z,k:q.k});if(this.miss%3===0)this.say(k,'k_oops2',1.6)}}}}if(k.t>.46)k.st='play'}}
  add2(n,why){this.sc2=Math.max(0,(this.sc2||0)+n);this.ev_('pts',{n,why,x:this.kp.x,z:this.kp.z})}
  endSeek(){this.st='end';this.et=0;for(const q of this.hs){if(q.mode!=='caged'&&q.mode!=='lead'&&q.mode!=='tumble'){if(q.mode==='obj')this.ev_('burst',{k:q.kind,x:q.x,z:q.z,h:q,soft:1});q.y=0;this.mode(q,'dance');q.score+=150;q.sv=1}}const left=Math.max(0,this.T-this.t);if(this.got===this.hs.length)this.sc2+=Math.round(left*4);const me=this.old.find(h=>h.me);me.score+=this.sc2||0;this.ev_('endseek',{ok:this.got})}
  table(){const L=this.ph==='seek'?[...this.hs,this.old.find(h=>h.me)]:this.hs;return L.map(h=>({name:h.name,me:!!h.me,score:Math.round(h.score)})).sort((a,b)=>b.score-a.score)}
}
