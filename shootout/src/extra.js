// What a match has beyond guns and bases: a choice of two at every level, chests that fall from the sky, strong ones and shield bearers on the other side,
// giant mushrooms that throw whoever steps on them, and a blow with the butt of the gun. Part of the Sim (mixed into it): nothing here draws or sounds.
import * as W from './terrain.js';import * as P from './phys.js';import * as N from './nav.js';
const PI=Math.PI,hyp=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c),cl=(x,a,b)=>x<a?a:x>b?b:x,wrap=a=>{a=(a+PI)%(2*PI);if(a<0)a+=2*PI;return a-PI},GRAV=17.5;
// what he may choose from, and the picture of each
export const PERK={leech:'heart',mag:'rl',air:'jump',pop:'boom',pierce:'fast',ring:'titan',bomb:'nade',mail:'shield',flag:'flag',slip:'crouch',steady:'aim'};
export const SHLD=170,BUTT=2.15;
export const Extra={
  extra0(){const p=this.p,o=this.o;p.pk={};p.offer=null;p.owe=0;p.nx=26+18;this.box=null;this.boxT=42;this.boxN=0;this.padT=W.PAD.map(()=>0);this.elN=0;
    // who is strong and who carries a shield: the ones with the right guns, never the two beside the player
    const E=o.el||[0,0,0],put=(t,k,n,ok)=>{for(const u of this.units)if(n>0&&u.team===t&&!u.isP&&!u.el&&u.sq!==0&&ok(u)){u.el=k;n--;if(k==='heavy'){u.mh=u.mhp=Math.round(u.mhp*2.5);u.dar=1.3}else{u.dar=1.4}}};
    put(1,'heavy',E[0],u=>u.gun0==='rifle'||u.gun0==='shotgun');put(1,'shield',E[1],u=>u.gun0==='smg'||u.gun0==='shotgun');put(0,'heavy',E[2],u=>u.gun0==='rifle')},
  dress(u){if(u.el==='heavy')u.scale=1.27;u.sh=u.el==='shield'?SHLD:0},
  // ---- two cards at each level; the first is taken if he does not say
  offerNext(u){if(!u.hero||u.offer||u.owe<=0)return;const L=Object.keys(PERK).filter(k=>!u.pk[k]);if(!L.length){u.owe=0;return}u.owe--;const a=L.splice(this.R()*L.length|0,1)[0],b=L.length?L[this.R()*L.length|0]:null;u.offer={k:b?[a,b]:[a],t:12};this.ev.push({t:'offer',u,k:u.offer.k})},
  take(u,i){const o=u.offer;if(!o)return;const k=o.k[i]||o.k[0];u.offer=null;u.pk[k]=1;u.pks=(u.pks||'')+k[0]+k[1];if(k==='bomb')u.nade=Math.min(u.nade+2,this.pl.nade+2);if(k==='mag'&&!(u.titan>0)){u.rl=0;u.ammo=this.gs(u).mag;u.am[u.gun]=u.ammo}this.ev.push({t:'perk',u,k})},
  // ---- one tick
  extraStep(dt,I){const p=this.p;if(this.over)return;
    if(p.hero){if(p.offer){if(p.st==='alive'&&!p.fly)p.offer.t-=dt;const q=I?.pick??-1;if(q>=0&&q<p.offer.k.length)this.take(p,q);else if(p.offer.t<=0)this.take(p,0)}else if(p.owe>0&&p.st==='alive'&&!p.fly&&(p.ow=(p.ow||0)+dt)>.5){p.ow=0;this.offerNext(p)}if(I)I.pick=-1;
      if(p.pk.bomb&&p.st==='alive'&&p.nade<this.pl.nade&&(p.nt=(p.nt||0)+dt)>11){p.nt=0;p.nade++}if(p.hotb>0&&(p.hotb-=dt)<=0)this.ev.push({t:'cool',u:p})}
    for(let i=0;i<this.padT.length;i++)if(this.padT[i]>0)this.padT[i]-=dt;
    for(const u of this.units){if(u.st!=='alive'||!u.grounded||u.fly||u.ride||u.boss||u.titan>0||this.t-(u.pdT||-9)<1)continue;const A=u.ai;if(!u.isP&&(!A||A.pad===undefined||A.pad<0))continue;for(let i=0;i<W.PAD.length;i++){const q=W.PAD[i],d=hyp(u.x-q[0],u.z-q[1]);if(d<(u.isP?1.35:1.9)&&(u.isP||A.pad===i)&&Math.abs(u.y-this.padY(i))<1.2){this.bounce(u,i);break}}}
    if(!this.o.auto&&!this.o.forever)this.boxStep(dt)},
  padY(i){const q=W.PAD[i];return q[4]??(q[4]=W.landH(q[0],q[1]))},
  // off it goes: he himself to where he looks, the others to the place it was set for
  bounce(u,i){const q=W.PAD[i];u.pdT=this.t;this.padT[i]=.5;let vx,vz,vy=15.2;if(u.isP){const mv=hyp(u.vx,u.vz)>1.5,a=u.yaw,s=19.5;vx=Math.sin(a)*s;vz=Math.cos(a)*s;if(!mv){vx*=.9;vz*=.9}}else{const dx=q[2]-u.x,dz=q[3]-u.z,h=W.landH(q[2],q[3])-u.y,T=(vy+Math.sqrt(Math.max(4,vy*vy-2*GRAV*h)))/GRAV;vx=dx/T;vz=dz/T;const A=u.ai;A.path=null;A.pad=-1;A.pdx=this.t;if(A.mode!=='hide')A.mode='go'}
    u.grounded=false;u.y+=.25;u.vx=vx;u.vz=vz;u.vy=vy;u.cj=0;u.dj=0;u.slide=0;u.va={x:vx,z:vz,t:2.4,pad:1};u.soft=this.t+4;this.ev.push({t:'pad',u,i,x:q[0],y:this.padY(i),z:q[1]})},
  // is there a mushroom that saves him the better part of the way from u to n
  viaPad(u,x,z){const d0=hyp(x-u.x,z-u.z);if(d0<34)return-1;let b=-1,bs=d0-16;for(let i=0;i<W.PAD.length;i++){const q=W.PAD[i],a=hyp(q[0]-u.x,q[1]-u.z),c=hyp(x-q[2],z-q[3]);if(a<30&&a*1.15+c*1.15+6<bs){bs=a*1.15+c*1.15+6;b=i}}return b},
  // ---- a chest out of the sky, near the fighting: whoever is there first has it
  boxStep(dt){const p=this.p,b=this.box;if(!b){if((this.boxT-=dt)>0||p.st!=='alive')return;const f=this.hot(p.team);let c=null,cs=-1e9;for(let k=0;k<26;k++){const a=this.R()*6.283,r=16+this.R()*20,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;if(Math.abs(x)>W.PX-7||Math.abs(z)>W.PZ-9)continue;const n=N.at(x,P.floor(x,z,40),z);if(n<0)continue;const X=N.cx(n),Z=N.cz(n),Y=N.HT[n];if(Math.abs(Y-W.landH(X,Z))>.4||W.landH(X,Z)<W.WATER+.1||!P.free(X,Z,Y,1,2))continue;const s=-hyp(X-f.x,Z-f.z)*.6-Math.abs(r-22)*.3+this.R()*9;if(s>cs){cs=s;c=[X,Y,Z]}}if(!c){this.boxT=3;return}this.box={x:c[0],y:c[1]+70,g:c[1],z:c[2],t:0,down:false};this.ev.push({t:'box',x:c[0],y:c[1],z:c[2]});return}
    b.t+=dt;if(!b.down){b.y-=dt*(b.y-b.g>9?34:20);if(b.y<=b.g){b.y=b.g;b.down=true;b.t=0;this.ev.push({t:'boxland',x:b.x,y:b.y,z:b.z});for(const v of this.units)if(v.st==='alive'&&hyp(v.x-b.x,v.z-b.z)<2.2&&Math.abs(v.y-b.y)<2){this.push(v,v.x-b.x,v.z-b.z,9,5);if(v.team!==p.team)this.hurt(v,p,200,{gun:'slam'})}}return}
    for(const u of this.units)if(u.st==='alive'&&!u.fly&&!u.boss&&hyp(u.x-b.x,u.z-b.z)<(u.ride?2.6:u.titan>0?2.6:1.7)&&Math.abs(u.y-b.y)<2){if(!u.isP&&b.t<(u.team===p.team?20:6))continue;this.gift(u,b);this.box=null;this.boxT=48+this.R()*14;return}
    if(b.t>40){this.box=null;this.boxT=20;this.ev.push({t:'boxgone',x:b.x,y:b.y,z:b.z})}},
  gift(u,b){if(u.hero){if(!(u.titan>0))u.hp=u.mhp;u.nade=Math.min(u.nade+1,this.pl.nade+2);this.fill(u,.34);u.hotb=13;u.rl=0;if(!(u.titan>0)){u.ammo=this.gs(u).mag;u.am[u.gun]=u.ammo}this.boxN++}else{u.hp=Math.max(u.hp,u.mhp*1.6);u.nade=3}this.ev.push({t:'gift',u,x:b.x,y:b.y,z:b.z})},
  // ---- the butt of the gun: a hard blow at arm's length
  nearest(u,r=BUTT,w=.95){let b=null,bd=9;for(const v of this.units){if(v.team===u.team||v.st!=='alive'||v.inv>0)continue;const d=hyp(v.x-u.x,v.z-u.z)-((v.scale||1)-1)*.6;if(d>r||Math.abs(v.y-u.y)>1.5||Math.abs(wrap(Math.atan2(v.x-u.x,v.z-u.z)-u.yaw))>w||d>=bd||!P.see(u.x,this.eye(u),u.z,v.x,v.y+1.2,v.z))continue;bd=d;b=v}return b},
  bash(u,v){u.mel=.62;u.cd=Math.max(u.cd,.34);this.ev.push({t:'bash',u,v,x:u.x,y:u.y+1.3,z:u.z});if(!v)return;if(v.sh>0)this.breakSh(v,u);this.push(v,v.x-u.x,v.z-u.z,8,3.6);this.hurt(v,u,v.boss?60:96,{gun:'bash',x:v.x,y:v.y+1.35*(v.scale||1),z:v.z})},
  // ---- a shield stops what comes from the front and below the chin; it breaks in the end, and at once under a bomb or a blow
  block(v,dx,dz,hy){return v.sh>0&&!v.ride&&hy-v.y<1.46&&-(dx*Math.sin(v.yaw)+dz*Math.cos(v.yaw))>.38},
  breakSh(v,a){v.sh=0;v.flin=0;if(v.ai){v.ai.pause=1.1;v.ai.sup=1}this.ev.push({t:'shbreak',v,a,x:v.x+Math.sin(v.yaw)*.5,y:v.y+.9,z:v.z+Math.cos(v.yaw)*.5})}
};
