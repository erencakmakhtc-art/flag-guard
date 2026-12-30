// The flight: one knight, thrown, falling, bouncing, breaking. x forward, y up; everything that counts happens at z = 0.
import {H,liqAt,landAt,LANDS,roadZ} from './strip.js';import {Course,WALLS} from './course.js';import {plan} from './plans.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x,R=Math.random,rr=(a,b)=>a+(b-a)*R(),PI=Math.PI;
export {WALLS};
export const G=27,DIVE=88,HR=1.7;
// what the six purchases do at level n
export const UP={
  cata:{max:12,v:n=>38+6.9*n,cost:n=>Math.round(90*1.60**n/10)*10},
  helm:{max:12,v:n=>1+.42*n,cost:n=>Math.round(100*1.60**n/10)*10},
  armor:{max:10,v:n=>n,cost:n=>Math.round(90*1.62**n/10)*10},
  wings:{max:10,v:n=>n,cost:n=>Math.round(120*1.64**n/10)*10},
  rocket:{max:8,v:n=>n,cost:n=>Math.round(180*1.78**n/10)*10},
  purse:{max:10,v:n=>1+.12*n,cost:n=>Math.round(110*1.62**n/10)*10}};
export const WHP=[360,880,2100,4000,5800,7200];
const h0=s=>s.h.x;
export class Sim{
  constructor(o){this.o=o;this.B=o.blocks;this.ev=[];this.E=[];this.t=0;this.seed=o.seed||(R()*1e9|0);const u=o.up;this.pw=UP.cata.v(u.cata);this.hm=UP.helm.v(u.helm);this.ar=u.armor;this.wg=u.wings;this.rk=u.rocket;this.pu=UP.purse.v(u.purse)*(1+.5*(o.ng||0));this.whp=WHP.map(h=>h*(1+(o.ng||0)*.9));
    this.h={x:-7.6,y:3.6,vx:0,vy:0,a:PI/2,w:0,roll:0,st:'seat',px:-7.6,py:3.6,t:0,dive:false,fire:0};this.st='aim';this.m=0;this.mt=0;this.arm=0;this.gold=0;this.combo=0;this.best=0;this.max=0;this.rn=this.rk;this.hops=Math.floor((this.ar+1)/2);this.cnt={man:0,giant:0,tent:0,tower:0,dragon:0,coin:0,keg:0,balloon:0,blocks:0,sheep:0,wall:0,skip:0,ember:0,cata:0,house:0,build:0};this.C=new Course(this,this.seed);
    this.walls=WALLS.map((x,i)=>({x,i,hp:this.whp[i]*(1-(o.dmg?.[i]||0)),max:this.whp[i],s:null,done:(o.dmg?.[i]||0)>=1}));this.wi=0;this.C.to(430);this.wallsTo(560)}
  ent(k,x,y,z,o={}){const e={k,x,y:y||0,z,r:1,st:'on',t:0,id:this.id=(this.id||0)+1,seed:R(),...o};e.px=x;e.py=e.y;e.pz=z;this.E.push(e);return e}
  build(p,x,z,k){return this.B.add(p,x,0,z,0,{k})}
  wallsTo(X){while(this.wi<this.walls.length&&WALLS[this.wi]<X+60){const w=this.walls[this.wi++],p=w.i<5?plan('great',w.i):plan('keep',0);w.s=this.B.add(p,w.x,0,0,0,{k:'great',wall:w.i});
      const d=1-w.hp/w.max;if(d>0){/* the wall remembers */const s=w.s;for(let i=0;i<p.n;i++){const o=s.at[i]*16;if(s.at[i]<0)continue;const y=s.d[o+1],z=s.d[o+2],q=((Math.imul(i+7,2654435761)>>>0)%1000)/1000;if(w.done?Math.abs(z)<4.9+q*1.4&&!(y<1.6&&q<.35):Math.hypot((y-5.5)*.8,z)<d*5.2+(q-.5)*2&&s.d[o]<w.x+(d>.6?9:0))this.drop(s,i)}s.left=s.n/p.n}}}
  drop(s,i){const k=s.at[i],n=--s.n,F=16,j=s.id[n];if(k!==n){s.d.copyWithin(k*F,n*F,n*F+F);s.id[k]=j;s.at[j]=k}s.at[i]=-1;s.have[s.p.lv[i]]-=s.p.vol[i]}
  emit(t,o={}){this.ev.push({t,x:this.h.x,y:this.h.y,z:0,...o})}
  // where the needle stands, 0..1; the gold is in the middle
  needle(){return .5-.5*Math.cos(this.mt*this.o.rate||this.mt*3.3)}
  press(){const h=this.h;if(this.win)return;if(this.st==='aim'){const n=this.needle(),d=Math.abs(n-.5)*2;this.q=d<.13?3:d<.38?2:d<.70?1:0;this.qk=1-.42*Math.max(0,d-.10)/.90;this.st='swing';this.t0=0;this.emit('pull',{q:this.q});return}
    if(this.st==='fly'){if(h.st==='ram'){if(!h.hit){const k=h.k;h.hit=1;const d=Math.abs(k-.90);h.rate=d<.045?3:d<.12?2:1;this.emit('ramhit',{q:h.rate})}return}if(h.st==='ride'){this.letgo();return}if(h.st==='skid'&&this.hops>0&&h.vx>3){this.hops--;h.st='fly';h.vy=10+this.ar*.7;h.vx+=2.5;h.w=-9;this.emit('hop');return}h.dive=true;if(!h.dv){h.dv=1;this.emit('dive')}}}
  release(){this.h.dive=false;this.h.dv=0}
  rocket(){const h=this.h;if(this.win||this.st!=='fly'||this.rn<=0||h.rt>0||!['fly','skid'].includes(h.st))return;this.rn--;h.rt=.62;h.st='fly';if(h.vy<4)h.vy=4;h.dive=false;this.emit('rocket')}
  add(g,x,y,o={}){g=g*this.pu*(1+.15*Math.min(6,Math.floor(this.combo/3)));this.gold+=g;this.emit('gold',{g:Math.round(g),x,y,...o})}
  hitCombo(){this.combo++;this.best=Math.max(this.best,this.combo);if(this.combo>=3&&this.combo%3===0)this.emit('combo',{n:this.combo})}
  // bounce off something soft or someone hard
  boing(up,push,k){/* beyond the castle every bounce gives a little less, so that a flight for distance has an end */if(h0(this)>5700){const f=(this.h.x-5700)*.0028;push-=f;up-=Math.min(9,f*1.1);this.h.vx*=1-Math.min(.10,f*.012)}const h=this.h,d=h.dive||h.vy<-32;const v=Math.abs(h.vy);h.vy=(up+Math.min(20,v*.26))*(d?1:.66);h.vx=Math.max(h.vx+(d?push:-.8),12);h.dive=false;h.dv=0;h.st='fly';h.w=-(5+R()*7);h.spin=.55;h.a0=0;this.hitCombo();this.emit('boing',{k,d,v});return d}
  step(dt){this.t+=dt;const h=this.h;h.px=h.x;h.py=h.y;h.t+=dt;for(const e of this.E){e.px=e.x;e.py=e.y;e.pz=e.z}
    if(this.st==='aim'){this.mt+=dt;this.seat()}
    else if(this.st==='swing'){this.t0+=dt;const t=this.t0;/* the arm winds back a touch, then whips over */if(t<.16)this.arm=-.10*Math.sin(t/.16*PI/2);else{const k=cl((t-.16)/.30,0,1);this.arm=-.10+1.62*k*k*k*.55+1.62*.45*k*k;if(k>.80&&!this.gone)this.throw()}if(!this.gone)this.seat();if(t>.46){this.arm=1.52;this.st='fly'}}
    if(this.gone){if(this.armV===undefined)this.armV=0;if(this.st==='fly'){this.armV+=(-(this.arm-1.35)*90-this.armV*7)*dt;this.arm+=this.armV*dt}this.fly(dt)}
    this.ents(dt);if(this.gone){this.C.to(h.x+430);this.wallsTo(h.x+520)}}
  seat(){const h=this.h,a=this.arm,c=Math.cos(a),s=Math.sin(a),L=7.3*this.o.cs,u=1.05*this.o.cs;h.x=-L*c+u*s;h.y=3.1*this.o.cs+L*s+u*c;h.a=PI/2-a*.9}
  throw(){const h=this.h;this.gone=1;const v=this.pw*this.qk*(this.q===3?1.10:1),A=(43-13*cl((this.pw-38)/85,0,1))*PI/180;h.vx=v*Math.cos(A);h.vy=v*Math.sin(A);h.st='fly';h.w=0;h.spin=0;h.a=A;this.v0=v;this.emit('throw',{q:this.q,v})}
  drag(h){return .0011*(1-.045*this.wg)}
  fly(dt){const h=this.h;if(this.over)return;
    if(h.st==='ram')return this.ram(dt);if(h.st==='ride')return this.ride(dt);if(h.st==='splat')return this.splat(dt);
    if(h.st==='skid')this.skid(dt);
    else{let g=G,ax=-this.drag(h)*h.vx*Math.abs(h.vx)-.25;if(h.rt>0){h.rt-=dt;const p=52+this.rk*4;ax+=p;g=G-46;h.fire=1}else if(h.dive){g=G+DIVE;if(h.vy>0)g+=60;ax+=5}else if(h.vy<0)g=G*(1-.052*this.wg);
      h.vx+=ax*dt;h.vy=cl(h.vy-g*dt,-78,90);h.x+=h.vx*dt;h.y+=h.vy*dt;
      // the body points where it goes, unless it is still tumbling from the last knock
      const A=Math.atan2(h.vy,h.vx);if(h.spin>0&&!h.dive&&!(h.rt>0)){h.spin-=dt;h.a+=h.w*dt}else{let d=A-h.a;d=Math.atan2(Math.sin(d),Math.cos(d));h.a+=d*Math.min(1,dt*(h.dive?22:9));h.spin=0}
      if(h.fire>0)h.fire-=dt*.9;if(h.burn>0)h.burn-=dt;
      this.touch(dt);if(h.st!=='ram')this.ground(dt)}
    this.max=Math.max(this.max,h.x);
    // the next wall that still stands draws the knight in
    const w=this.walls.find(w=>!w.done&&w.x>h.x-4);if(w&&h.st==='fly'){const D=Math.max(46,h.vx*1.25);if(h.x>w.x-D&&h.vx>9){h.st='ram';h.wl=w;h.k=0;h.x0=h.x;h.y0=h.y;h.hit=0;h.rate=0;h.v=Math.hypot(h.vx,Math.min(0,h.vy)*.5);h.dive=false;h.dv=0;h.rt=0;this.emit('ram',{w})}}}
  // the last stretch before a great wall: the knight steadies and goes for it
  ram(dt){const h=this.h,w=h.wl,X=w.x-(w.i<5?2.6:11.2);const D=X-h.x0;h.k+=h.v/D*dt;const k=Math.min(1,h.k),y1=w.i<5?6.2:7.5,nx=h.x0+D*k,ar=Math.min(9,D*.07),e=k*k*(3-2*k),ny=h.y0+(y1-h.y0)*e+ar*4*k*(1-k)*(1-k*.4);h.vx=(nx-h.x)/dt;h.vy=(ny-h.y)/dt;h.x=nx;h.y=ny;const A=Math.atan2(h.vy,h.vx);h.a+=Math.atan2(Math.sin(A-h.a),Math.cos(A-h.a))*Math.min(1,dt*14);h.fire=h.hit?1:h.fire;this.mow(h.x,h.y,2.2);
    const br=this.B.L;for(const s of br)if(s!==w.s&&s.x1>h.x-2&&s.x0<h.x+2&&s.n)this.B.hit(s,h.px,h.py,h.x,h.y,0,HR,h.v,0);
    if(k>=1){const rate=[1,1.15,1.45,1.9][h.rate],dmg=h.v*this.hm*rate*(1+.03*Math.min(15,this.combo));w.hp-=dmg;const br=w.hp<=0;this.cnt.wall+=br?1:0;const r=br?(w.i<5?5.2:8.5):cl(1.6+dmg/w.max*3.4,1.7,4);const o=this.B.hit(w.s,h.x-6,h.y,h.x+(br?(w.i<5?9:26):1.4),h.y,0,r,br?h.v*.9:14,0,{throw:br?1.05:.35,jolt:br?.8:.35});this.lastWall={i:w.i,br,dmg,q:h.rate,left:Math.max(0,w.hp/w.max),was:Math.min(1,(w.hp+dmg)/w.max)};this.emit('wallhit',{w,dmg,br,q:h.rate,v:h.v,n:o?.n||0,left:Math.max(0,w.hp/w.max),x:w.x,y:h.y});this.hitCombo();
      const share=Math.min(1,dmg/w.max);this.add((br?90+w.i*110:0)+share*(60+w.i*90),w.x,h.y+3,{big:br});
      if(br){w.done=true;h.st='fly';const ex=cl(-w.hp/w.max,0,1);h.vx=h.v*(.62+.3*ex);h.vy=9;h.spin=.0;h.fire=1.2;if(w.i===5){this.win=true;h.vx=Math.min(h.vx,30);h.vy=13;this.rn=0;this.emit('win')}}else{h.st='splat';h.t2=0;h.vx=h.vy=0;h.x=w.x-(w.i<5?2.9:11.6);h.a=PI/2;this.emit('splat')}}}
  splat(dt){const h=this.h;h.t2+=dt;if(h.t2<.62){h.y-=dt*.25}else if(h.y>.9){h.vy-=(h.t2<1.25?5:G)*dt;h.y+=h.vy*dt;h.x-=dt*(h.t2<1.25?.1:2.2);if(h.t2>1.25)h.a+=dt*2.6}else{h.y=.62;if(!this.over){this.finish()}}}
  finish(){const h=this.h;if(this.over)return;h.st='rest';h.vx=h.vy=0;this.over={t:0,d:Math.max(0,this.max)};this.emit('stop')}
  // sliding and rolling along the ground
  skid(dt){const h=this.h,q=liqAt(h.x);h.sk=(h.sk||0)+dt;if(q==='water'){h.vx*=Math.exp(-dt*2.6);h.y+=(-.6-h.y)*Math.min(1,dt*6);h.w=-1}else{const f=(q==='ice'?1.6:15.5)-this.ar*.95;h.vx-=(this.win?12:Math.max(q==='ice'?1:5.5,f))*dt;h.w=-h.vx*.42;const g=H(h.x,0)+.62;h.y+=(g-h.y)*Math.min(1,dt*18)}h.a+=h.w*dt;h.x+=h.vx*dt;if(q==='lava'){this.lava();return}if(!this.win)this.mow(h.x,h.y,1.9);if(!this.win)for(const s of this.B.L)if(s.n&&s.x1>h.x-1&&s.x0<h.x+1.8&&!s.wall&&s.wall!==0){const o=this.B.hit(s,h.px,1,h.x+.8,1.2,0,1.3,h.vx,2);if(o){h.vx*=Math.max(.2,1-o.w*.16/this.hm);this.broke(o,s)}}
    if(h.vx<1.2||(q==='water'&&h.vx<4)){this.finish()}}
  lava(){const h=this.h;h.st='fly';h.vy=21+R()*4;h.vx=Math.max(14,h.vx*.86);h.w=-11;h.spin=.7;h.burn=2.2;h.dive=false;this.cnt.ember++;this.emit('lava')}
  ground(dt){const h=this.h;if(this.win&&h.y<=H(h.x,0)+.8){/* the last landing: one slide out of the dust */h.st='skid';h.vy=0;h.vx=Math.min(h.vx,24);this.emit('earth',{v:18,d:1});return}const g=Math.max(H(h.x,0),liqAt(h.x)?-.5:-9);if(h.y>g+.75||h.vy>0)return;const q=liqAt(h.x),v=-h.vy,wet=q==='water'&&H(h.x,0)<-.9;h.y=g+.75;
    if(q==='lava'&&H(h.x,0)<-.8)return this.lava();
    if(wet){const flat=h.vx/Math.max(1,v);if(flat>1.25&&h.vx>15){h.vy=Math.min(15,v*.52+3.5);h.vx*=.93;h.spin=.3;h.w=-4;h.dive=false;h.dv=0;this.cnt.skip++;this.emit('skip',{v});this.add(2,h.x,2)}else{h.vx*=.42;h.st='skid';h.vy=0;this.combo=0;this.emit('plunge',{v})}return}
    const d=h.dive;this.combo=0;const keep=q==='ice'?.95:cl(.70+.022*this.ar-(d?.10:0),.5,.94);h.vx*=keep;const up=v*(.30+.012*this.ar)*(d?.62:1);h.dive=false;h.dv=0;this.emit('earth',{v,d});if(up>4.6&&h.vx>5){h.vy=Math.min(20,up);h.w=-rr(8,14)*(h.vx>20?1:.6);h.spin=9}else{h.vy=0;h.st='skid'}}
  // men and beasts on the lane near a point are thrown aside
  mow(x,y,r){let n=0;for(const e of this.E){if((e.k==='man'||e.k==='sheep')&&e.st!=='air'&&e.st!=='down'&&Math.abs(e.x-x)<r+.6&&y<3.2&&Math.abs(e.z)<4){this.fling(e,1);n++}}return n}
  fling(e,k=1,sx){const h=this.h;e.st='air';e.t=0;const v=Math.max(12,h.vx);e.vx=(sx??v*rr(.45,.95))*k;e.vy=rr(9,19)*k;e.vz=(e.z+rr(-1,1))*rr(1,3);e.sp=[rr(-9,9),rr(-5,5),rr(-9,9)];e.q=[0,0,0,1];this.cnt[e.k]++;this.add(e.k==='man'?2.2:3,e.x,2.2);this.emit(e.k==='man'?'man':'baa',{x:e.x,y:1})}
  broke(o,s){this.cnt.blocks+=o.n;if(!s.paid){s.paid=1;this.cnt.build++;this.hitCombo();this.cnt[s.k]=(this.cnt[s.k]||0)+1;if(['tower','mill','church','black','ship','statue'].includes(s.k))this.cnt.tower+=s.k==='tower'?0:1;this.add(4+Math.min(26,s.p.total*.10),(s.x0+s.x1)/2,Math.min(s.y1,this.h.y+4))}this.emit('break',{n:o.n,w:o.w,snd:o.snd,fell:o.fell,k:s.k,big:s.p.big})}
  touch(dt){const h=this.h;if(this.win&&h.x>5600)return;
    for(const s of this.B.L){if(!s.n||s.x1<h.x-3||s.x0>h.x+3||h.y>s.y1+2)continue;if(s.wall!==undefined&&!this.walls[s.wall].done)continue;const o=this.B.hit(s,h.px,h.py,h.x+1,h.y,0,HR+(h.dive?.25:0),h.vx,h.vy);if(!o)continue;const sp=Math.hypot(h.vx,h.vy),c=cl(o.w*(h.fire>0?.35:1)*.62/(this.hm*(10+sp*.32)),0,.5);h.vx*=1-c;h.vy=h.vy*(1-c*1.4)+(h.vy<0&&!h.dive?2.2:0);this.broke(o,s);s.in=1;if(h.vx<7.5){h.vx=Math.max(3,h.vx);if(!h.stuck){h.stuck=1;this.emit('stuck')}}}
    for(const e of this.E){if(e.st!=='on'&&e.st!=='run')continue;const dx=e.x-h.x,D=e.r+HR*.55;if(dx>D+6||dx<-D-2)continue;const pull=h.dive?1.35:1;
      if(e.k==='coin'){if(Math.abs(dx)<D&&Math.abs(e.y-h.y)<D){e.st='off';this.cnt.coin++;this.add(3,e.x,e.y,{coin:1});this.emit('coin',{x:e.x,y:e.y,i:e.i})}continue}
      if(e.k==='balloon'){if(Math.hypot(dx,(e.y+3-h.y)*.9)<e.r+HR||Math.hypot(dx,e.y-2.4-h.y)<1.9){e.st='pop';e.t=0;this.cnt.balloon++;this.boing(17,3,'balloon');this.add(10,e.x,e.y+3);this.emit('pop',{x:e.x,y:e.y+3})}continue}
      if(e.k==='dragon'){if(!e.used&&Math.abs(dx+3)<7&&Math.abs(e.y-h.y)<6.5&&!h.rt){e.used=1;h.st='ride';h.rd=e;h.t2=0;h.dive=false;h.dv=0;this.hitCombo();this.cnt.dragon++;this.add(14,e.x,e.y+3);this.emit('grab',{x:e.x,y:e.y});return}continue}
      if(h.vy>6)continue;const top=e.k==='giant'?6.2:e.k==='tentbig'?4.4:e.k==='tent'?3.2:e.k==='cata'?2.6:e.k==='skull'?2.6:e.k==='raft'?.9:e.k==='man'?2.1:1.4;
      if(Math.abs(dx)<D*pull&&h.y<top+1.0){switch(e.k){
        case'man':{const d=this.boing(18,3.4,'man');this.slam(h.x,d?4.6:2.2);break}
        case'sheep':this.boing(22,2.6,'sheep');this.fling(e,1);this.slam(h.x,3);break;
        case'giant':{const d=h.dive;this.boing(31,8,'giant');h.vx=Math.max(h.vx,24);e.st='fall';e.t=0;this.cnt.giant++;this.add(16,e.x,6);if(d)this.slam(e.x,6);break}
        case'tent':case'tentbig':this.boing(e.k==='tent'?22:26,3.2,'tent');e.st='squash';e.t=0;this.cnt.tent++;this.add(4,e.x,4);break;
        case'hay':this.boing(21,2.4,'hay');e.st='off';this.add(3,e.x,2);this.emit('hay',{x:e.x,y:1});break;
        case'raft':this.boing(e.rock?18:20,2.4,'raft');e.st='sink';e.t=0;this.add(3,e.x,2);break;
        case'skull':this.boing(25,4,'skull');e.st='squash';e.t=0;this.add(6,e.x,3);break;
        case'keg':this.boom(e);break;
        case'cata':h.st='fly';this.boing(20,0,'cata');e.st='fire';e.t=0;h.vx=Math.max(h.vx,30)+15;h.vy=30;this.cnt.cata++;this.add(8,e.x,4);this.emit('fling',{x:e.x});break;
        case'fence':e.st='off';this.emit('break',{n:4,w:1,snd:'wood',x:e.x,y:.8});this.B&&(h.vx*=.985);break}
        if(e.k!=='fence')return}}
    if(h.y<3)this.mow(h.x,h.y,1.7)}
  boom(e){const h=this.h;e.st='off';this.cnt.keg++;h.dive=false;h.dv=0;h.vy=Math.max(h.vy,0)+29;h.vx+=15;h.st='fly';h.w=-14;h.spin=.6;h.fire=.7;this.hitCombo();this.add(8,e.x,3);this.emit('boom',{x:e.x,y:1.2});this.slam(e.x,8);for(const s of this.B.L)if(s.n&&s.wall===undefined&&s.x1>e.x-6&&s.x0<e.x+8){const o=this.B.hit(s,e.x-2,1.5,e.x+7,3,0,2.6,30,14);if(o)this.broke(o,s)}for(const k of this.E)if(k!==e&&k.k==='keg'&&k.st==='on'&&Math.abs(k.x-e.x)<9){k.st='off';this.emit('boom',{x:k.x,y:1.2});this.cnt.keg++}}
  slam(x,r){for(const e of this.E)if((e.k==='man'||e.k==='sheep')&&(e.st==='on'||e.st==='run')&&Math.abs(e.x-x)<r)this.fling(e,Math.abs(e.x-x)<1.8?1:.7,rr(-4,14));this.emit('slam',{r})}
  ride(dt){const h=this.h,e=h.rd;h.t2+=dt;const v=Math.max(34,h.vx);h.vx+=(Math.max(46,h.vx)-h.vx)*dt*.8;e.x+=h.vx*dt;const Y=20+14*Math.sin(Math.min(1,h.t2/2.6)*PI*.62);e.y+=(Y-e.y)*Math.min(1,dt*1.1);h.x+=h.vx*dt+(e.x-10.2-h.x)*Math.min(1,dt*7);h.y+=(e.y-1.5+Math.sin(h.t2*9)*.6-h.y)*Math.min(1,dt*9);let d=.1+Math.sin(h.t2*8)*.25-h.a;h.a+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,dt*7);this.max=Math.max(this.max,h.x);const w=this.walls.find(w=>!w.done&&w.x>h.x);if(h.t2>2.9||(w&&h.x>w.x-95))this.letgo()}
  letgo(){const h=this.h;if(h.t2<.35)return;h.st='fly';h.vy=11;h.vx=Math.max(h.vx,44);h.rd.st='away';h.rd.t=0;h.spin=.5;h.w=-9;this.emit('let')}
  ents(dt){const h=this.h,E=this.E;for(let i=E.length-1;i>=0;i--){const e=E[i];if(e.x<h.x-75&&e.st!=='away'&&this.gone){E.splice(i,1);continue}e.t+=dt;
      if(e.st==='air'){e.vy-=G*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.z+=e.vz*dt;const g=H(e.x,e.z);if(e.y<g&&e.vy<0){if(e.vy<-12&&!e.bn){e.bn=1;e.vy*=-.32;e.vx*=.6;e.vz*=.6;this.emit('thud',{x:e.x,y:g,z:e.z})}else{e.y=g;e.st='down';e.t=0;e.vx*=.5}}}
      else if(e.st==='down'){e.vx*=Math.exp(-dt*4);e.x+=e.vx*dt;e.y=H(e.x,e.z)}
      else if(e.k==='man'&&e.st==='on'&&this.gone&&e.flee&&e.x-h.x<62&&e.x>h.x){e.st='run'}
      else if(e.st==='run'){e.x+=4.6*dt;e.yaw=PI/2;e.z+=Math.sin(e.seed*40+e.t*3)*dt}
      else if(e.k==='dragon'&&(e.st==='on')&&!e.used){if(e.x-h.x<130){e.x+=17*dt;/* it drifts to the height the knight comes at, so a grab is worth going for */e.y+=(cl(h.y+3,10,27)-e.y)*Math.min(1,dt*.55)+Math.sin(e.t*1.3)*dt*1.6}}
      else if(e.st==='away'){e.x+=38*dt;e.y+=16*dt;if(e.t>7)E.splice(i,1)}
      else if(e.st==='pop'){e.y-=dt*(4+e.t*14);if(e.y<-4)E.splice(i,1)}
      else if(e.k==='balloon')e.y+=Math.sin(this.t*.9+e.seed*9)*dt*.5}
    if(this.over)this.over.t+=dt}
  // where a dive begun now would come down, and on what
  aimAt(){const h=this.h;if(h.st!=='fly'||this.st!=='fly')return null;const a=G+DIVE+(h.vy>0?60*.0:0);let y=h.y-.75,vy=h.vy;if(vy>0){const b=G+DIVE+60,t1=vy/b;y+=vy*vy/(2*b);var T=t1+Math.sqrt(2*Math.max(0,y)/a)}else T=(vy+Math.sqrt(vy*vy+2*a*Math.max(0,y)))/a;const x=h.x+h.vx*T+2.5*T*T;let on=null;for(const e of this.E){if((e.st!=='on'&&e.st!=='run')||e.k==='coin'||e.k==='balloon'||e.k==='dragon'||e.deco||e.k==='fence')continue;if(Math.abs(e.x+(e.st==='run'?4.6*T:0)-x)<(e.r+HR*.55)*1.3){on=e;break}}return{x,T,on}}
}
