// Taking castles and keeping them. Burn the four archer towers, beat the elder who then comes, and the castle is yours: it heals you, its archers
// shoot for you and you wake there after a fall. Now and then a clan comes to take one of yours back.
import * as T from 'three';import {U,land} from './core.js';import {TAU,clamp,hyp,rnd,pick} from './lib.js';import {PLAT,ARC} from './castle.js';
const V=()=>new T.Vector3,a=V(),b=V(),c=V(),RED='#ff4a36';
export const RANGE=430;
export const Siege={
  // towers that can be burnt now: those of the enemy castles around you
  scan(){const P=this.P,o=[];if(!this.calm)for(const q of this.castles.L)if(!q.own&&hyp(q.x-P.p.x,q.z-P.p.z)<1000)for(const t of q.tw)if(!t.dead&&!q.up)o.push(t);this.tows=o},
  prey(){return this.tows.length?[...this.foes,...this.tows]:[...this.foes]},
  left(q){return q.tw.reduce((n,t)=>n+(t.dead?0:1),0)},
  lair(q){return this.lairs.find(l=>l.id===q.id)},
  towerHp(q){return 190*(1+this.power*.14+this.diff*.3)*(1+this.picks*.04)*(q.by?.7:1)},
  // every castle as it stands at the start of a game or after loading one
  castlesReset(){for(const q of this.castles.L){const l=this.lair(q);q.own=!l||l.st===3;q.by=null;q.up=null;for(const t of q.tw){this.castles.raise(t,this.towerHp(q));t.gone=0;t.cd=rnd(1,3)}this.castles.paint(q)}this.raid=null;this.rq=0;this.rt=0;this.raids=0;this.tows=[]},
  hitTower(t,n){const q=t.c;if(q.own||t.dead)return;t.hp-=n;t.hot=Math.min(1,(t.hot||0)+.16);if(t.hp>0)return;this.castles.fall(t,0,this.P.p);t.gone=1;a.set(t.x,t.y+PLAT,t.z);this.fx.boom(a,4.6,0);this.fx.boom(b.set(t.x,t.y+PLAT-26,t.z),3,0);this.snd.at('boom',a,1.3,.8);this.snd.at('rumble',a,.7,1.2);this.shake=Math.max(this.shake,.7);const k=this.left(q);this.gain();this.did('tower');this.ev('tower',{k:4-k,n:4});if(k)return;
    const l=this.lair(q);if(l&&l.st<3){/* the rest of the clan gives up the walls, the elder comes */for(const f of[...this.foes])if(f.l===l&&!f.boss){this.foes.splice(this.foes.indexOf(f),1);this.falls.push({d:f.d,v:f.vel.clone(),t:0,bow:1})}l.left=0;l.st=2;l.w=3}else this.capture(q,'retake')},
  capture(q,why){q.own=true;q.by=null;this.castles.paint(q);q.up=.9;q.ui=0;this.P.hp=this.P.max;if(why){this.snd.play('win',.9);this.ev(why,q);this.gain()}},
  // arrows: a short volley with a little lead, high enough to see them coming
  volley(t,tg,own){const pw=Math.min(4,this.power+this.diff),n=own?2:2+(pw>1?1:0),sp=own?215:190+pw*6;a.set(t.x,t.y+PLAT+3,t.z);const D=a.distanceTo(tg.p||tg.d.p),tt=D/sp;c.copy(tg.p||tg.d.p).addScaledVector(tg.vel,tt*rnd(.8,1.05)).sub(a);const A=Math.atan2(c.x,c.z);for(let i=0;i<n;i++){const s=D*.035+2.5;b.copy(c);b.x+=rnd(-s,s);b.y+=rnd(-s,s)+.5*14*tt*tt;b.z+=rnd(-s,s);b.divideScalar(tt);const B=A+(i-1)*.4;this.shots.push({p:V().set(t.x+Math.sin(B)*ARC,t.y+PLAT+4,t.z+Math.cos(B)*ARC),v:b.clone(),l:tt+1.2,dmg:own?7+pw*2:3+pw*.55,sz:.34,c:0,own:own?1:0,ar:1,g:14,trail:0,d0:i*.07})}this.snd.at('whiz',a,.7,1.5)},
  archer(t){const q=t.c,tg=q.own?t.tg:this.P;if(!tg)return null;const p=tg.p||tg.d?.p;return p?Math.atan2(p.x-t.x,p.z-t.z):null},
  siege(dt){const P=this.P,C=this.castles,play=this.state==='play'&&!this.dead&&!this.calm;
    for(const q of C.L){const D=hyp(q.x-P.p.x,q.z-P.p.z);
      if(q.up!=null){/* new roofs over the burnt towers, one after the other */q.up-=dt;if(q.up<=0){const t=q.tw[q.ui++];if(t){C.raise(t,this.towerHp(q));t.gone=0;a.set(t.x,t.y+PLAT+4,t.z);this.fx.burst(1,a,20,40,1.4,.9,5,6);this.fx.burst(2,a,9,22,13,1.6,0,0,28);this.snd.at('thud',a,.8);q.up=.3}if(q.ui>3)q.up=null}}
      if(D>1300&&!(this.raid?.c===q))continue;
      for(const t of q.tw){if(t.dead){if(D<900&&Math.random()<dt*5){const s=Math.random();this.fx.p(s<.45?0:2,t.x+rnd(-10,10),t.y+PLAT-8,t.z+rnd(-10,10),rnd(-2,2),rnd(10,20),rnd(-2,2),s<.45?8:11,s<.45?18:40,s<.45?.9:2.6,0,.4)}continue}
        t.cd-=dt;if(q.own){/* your archers look after the sky around them */if(t.cd<=0){let m=RANGE,g=null;for(const f of this.foes)if(!f.tame&&f.mode!=='show'){const d=hyp(f.d.p.x-t.x,f.d.p.y-t.y-PLAT,f.d.p.z-t.z);if(d<m){m=d;g=f}}t.tg=g;if(g&&play)this.volley(t,g,1);t.cd=g?rnd(1.8,2.6):.7}}
        else if(play&&!(this.rest>0)&&!this.pick&&!P.rush&&D<RANGE+160&&t.cd<=0){const d=hyp(P.p.x-t.x,P.p.y-t.y-PLAT,P.p.z-t.z);if(d<RANGE&&d>26){this.volley(t,P,0);t.cd=rnd(2.3,3.7)/(1+Math.min(4,this.power)*.07)}else t.cd=.4}}
      // over your own walls wounds close
      if(q.own&&D<350&&P.p.y<q.top+170&&play&&this.t-(P.hurtT||-9)>2.5&&P.hp<P.max){P.hp=Math.min(P.max,P.hp+dt*11);if(Math.random()<dt*9){X3.set(rnd(-9,9),rnd(-5,5),rnd(-9,9)).add(P.p).addScaledVector(P.f,26);this.fx.p(1,X3.x,X3.y,X3.z,P.vel.x,P.vel.y+6,P.vel.z,.7,.1,.7,5,.2,.4)}this.ev('heal')}}
    this.raiding(dt,play)},
  // ---------- a clan comes for one of your castles ----------
  raidNext(dt,play){if(!play||this.pick||this.rest>0||this.lairs[4].st>=2&&this.lairs[4].st<3)return;const own=this.castles.L.filter(q=>q.own);/* not in the middle of taking a castle */if(this.tows.length&&this.left(this.tows[0].c)<4||this.lairs.some(l=>l.st>=2&&l.st<3))return;if(this.rq>0){if(this.foes.some(f=>f.boss))return;this.rq-=dt;if(this.rq<=0)this.startRaid(own);return}
    if(this.cleared.size&&!this.foes.some(f=>f.mode==='war')&&!this.tows.length){this.rt+=dt;if(this.rt>(this.cleared.has('king')?80:130))this.startRaid(own)}},
  startRaid(own){this.rq=0;this.rt=0;if(!own.length||this.raid)return;const P=this.P,far=q=>hyp(q.x-P.p.x,q.z-P.p.z);let L=own.filter(q=>q!==this.lastR);if(!L.length)L=own;/* not the far side of the map */L.sort((x,y)=>far(x)-far(y));const q=this.raids?pick(L.slice(0,2)):own.find(q=>q.id==='home')||L[0];this.lastR=q;this.raids++;
    const W=this.lairs.filter(l=>l.id!=='king'&&l.id!==q.id&&l.st<3),s=pick(W.length?W:this.lairs.filter(l=>l.id!=='king'&&l.id!==q.id)),n=Math.min(4,2+Math.min(2,this.power)),l={id:s.id,c:s.c,x:q.x,z:q.z,y:q.y+200,p:V().set(q.x,q.y+200,q.z),st:9,left:n,tot:n,raid:1,col:s.col,boss:'drake'};
    this.raid={c:q,l,n,str:100,t:0,k:0};const A=Math.atan2(s.x-q.x,s.z-q.z);for(let i=0;i<n;i++){const f=this.spawn(l);a.set(q.x+Math.sin(A+(i-1)*.12)*(960+i*30),0,q.z+Math.cos(A+(i-1)*.12)*(960+i*30));a.y=Math.max(q.y+230,this.castles.over(a.x,a.z)+70)+i*12;b.set(q.x-a.x,0,q.z-a.z).normalize();f.d.place(a,b);f.raid=1;f.v=90}
    this.snd.play('horn',1);this.ev('raid',q)},
  raiding(dt,play){const R=this.raid;if(!R){this.raidNext(dt,play);return}if(this.pick)return;R.t+=dt;const q=R.c,L=this.foes.filter(f=>f.l===R.l);
    if(!L.length){this.raid=null;this.rt=0;for(const t of q.tw)if(t.dead){q.up=.4;q.ui=0;break}this.P.hp=Math.min(this.P.max,this.P.hp+50);this.gain();this.did('tower',0);this.snd.play('ok');this.ev('saved',q);return}
    // those you do not keep busy burn it down
    let k=0;for(const f of L)if(f.mode==='idle'&&!(f.stun>0)&&hyp(f.d.p.x-q.x,f.d.p.z-q.z)<480)k++;if(!this.dead)R.str-=dt*1.15*k/R.n;const want=R.str<25?3:R.str<50?2:R.str<75?1:0;if(R.k<want){const t=q.tw[R.k++];this.castles.fall(t);t.gone=1;this.fx.boom(a.set(t.x,t.y+PLAT,t.z),4.4,0);this.snd.at('boom',a,1.2)}
    if(R.str<=0){/* lost: the castle, not the game */this.raid=null;this.rt=0;q.own=false;q.by=R.l.id;for(const t of q.tw){this.castles.raise(t,this.towerHp(q));t.gone=0}this.castles.paint(q);for(const f of L){this.foes.splice(this.foes.indexOf(f),1);this.falls.push({d:f.d,v:f.vel.clone(),t:0,bow:1})}this.snd.play('rumble',1);this.ev('lost',q)}},
  // a raider over your castle: circles it and breathes fire at the roofs
  raidFly(f,dt,o){const q=this.raid?.c;if(!q)return false;const d=f.d,D=hyp(d.p.x-q.x,d.p.z-q.z);if(D>420){o.set(q.x-d.p.x,q.y+190-d.p.y,q.z-d.p.z).normalize();this.steer(f,o,dt,1.2);this.fly(f,dt,92);return true}const A=Math.atan2(d.p.x-q.x,d.p.z-q.z)+.5,R=190+f.id%3*20;o.set(q.x+Math.sin(A)*R,q.y+150+Math.sin(this.t*.6+f.ph)*16,q.z+Math.cos(A)*R).sub(d.p).normalize();this.steer(f,o,dt,1.3);this.fly(f,dt,62);
    const w=(this.t+f.id*1.7)%3.4;let t=null,m=150;for(const e of q.tw)if(!e.dead){const L=hyp(e.x-d.p.x,e.z-d.p.z);if(L<m){m=L;t=e}}if(w<1.7&&t){{d.glow=1;d.jaw=1;d.mouth(a,1.45);b.set(t.x,t.y+PLAT,t.z).sub(a).normalize();this.fx.jet(a,b,f.vel,dt,.9,f.c,.9);t.hot=Math.min(.9,(t.hot||0)+dt*3);if(!(f.js>this.t)){f.js=this.t+3;this.snd.at('jet',d.p,.9)}}}else{d.glow=0;d.jaw=0}return true},
  marks(){const o=this.castles.L.map(q=>({id:q.id,x:q.x,z:q.z,cs:1,st:0,col:q.own?(this.raid?.c===q&&this.t%1<.5?RED:'#19f5c4'):this.lair(q)?.col||RED})),k=this.lairs[4];if(k.st>=2)o.push(k);return o},
  // what is to be done next, for the arrow in the view and the goal at the right
  aim(){const P=this.P,K=this.lairs[4];if(K.st>=2&&K.st<3)return K;const R=this.raid;if(R)return{...R.l,id:R.c.id,p:R.l.p,col:RED,cs:1,raid:1};let o=null,m=1e9;const act=this.lairs.find(l=>l.id!=='king'&&l.st>=2&&l.st<3);if(act)return{...act,cs:1};for(const l of this.lairs)if(l.id!=='king'&&l.st<3){const D=hyp(l.x-P.p.x,l.z-P.p.z)*(l.id==='moss'&&!this.cleared.size?.4:1)*(l.id===this.tgt?.75:1);if(D<m){m=D;o=l}}for(const q of this.castles.L)if(!q.own&&q.by){const D=hyp(q.x-P.p.x,q.z-P.p.z)*(q.id==='home'&&o?1.6:1);if(D<m){m=D;o={id:q.id,x:q.x,z:q.z,p:a.clone().set(q.x,q.y+200,q.z),col:RED,cs:1,lost:1}}}this.tgt=o?.id;return o&&{...o,cs:1}}
};
const X3=V();
