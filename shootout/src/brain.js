// The heads of everyone but the player. Part of the Sim (mixed into it): nothing here draws or sounds.
// Each one has a duty from the head of his side (take a base, hold it, guard it, stay by the player), goes there with his squad, and deals with whom he meets on the way:
// out of cover and back into it, one of a squad round the side, away when hurt and back when healed. He knows only what he sees, hears, or is told by somebody near who sees it.
// How well he aims and how quick he is (sk) goes with the strength of the match; how he thinks (wt) is never far below good, and some are bolder than others (dar).
import * as W from './terrain.js';import * as P from './phys.js';import * as N from './nav.js';import {GUNS} from './guns.js';
const PI=Math.PI,hyp=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c),cl=(x,a,b)=>x<a?a:x>b?b:x,wrap=a=>{a=(a+PI)%(2*PI);if(a<0)a+=2*PI;return a-PI},CAPR=W.CAPR,GRAV=17.5;
const ENG={rifle:58,smg:40,shotgun:28,sniper:95,pistol:34};
export const Brain={
  brain(u,first){return{tgt:null,see:-9,react:0,on:0,mem:null,path:null,pi:0,goal:-1,think:this.R()*.2,wait:first?this.R()*.8:0,burst:0,pause:0,ex:0,ey:0,nx:this.R()*9,ny:this.R()*9,vy:0,vp:0,mode:'go',stuck:0,jit:0,jd:0,post:-1,key:'',plan:0,sup:0,at:this.t,pk:'',home:-1,edge:null,up:0,ut:0,hot:0,D:{k:'',f:null,x:0,z:0}}},
  // ---- eyes and ears
  sense(u,A){const ey=this.eye(u),ex=u.hx,ez=u.hz,s=Math.sin(u.yaw),c=Math.cos(u.yaw),far=ENG[u.gun];let b=null,bs=1e9;const mad0=A.hitBy&&this.t-A.hitBy.t<2?A.hitBy.u:null;
    for(const v of this.units){if(v.team===u.team||v.st!=='alive')continue;const dx=v.x-u.x,dz=v.z-u.z,d=hyp(dx,dz),f=(dx*s+dz*c)/(d||1),mad=mad0===v,old=v===A.tgt;
      if(d>(mad?100:far)||f<(old?-.2:.35)&&!(d<6&&v.spd>3)&&!mad)continue;const cr=v.cr||0,dk=(v.isP?.3:.14)*(v.dk||0),chest=P.see(ex,ey,ez,v.x,v.y+1.05-.4*cr-dk*.6,v.z);if(!chest&&!P.see(ex,ey,ez,v.hx,v.y+1.6-.5*cr-dk,v.hz))continue;
      let sc=d*(old?.62:1)*(mad?.6:1)+(v.inv>0?30:0);if(u.sk>.3&&v.hp<45)sc*=.85;if(sc<bs){bs=sc;b=v;A.part=chest?0:1}}
    if(b){const d=hyp(b.x-u.x,b.z-u.z);if(b!==A.tgt){A.on=0;/* quicker when he knew where to look */const knew=A.mem&&this.t-A.mem.t<3&&hyp(A.mem.x-b.x,A.mem.z-b.z)<7;A.react=((.62-.40*u.sk)*(.75+this.R()*.5)+d*.006+(b.cr>.5?.12:0)+(b.isP&&u.team?.10+(d>30?.15:0):0))*(knew?.7:1);A.tgt=b;A.burst=0;A.tell=this.t+.25+.7*(1-u.wt)}
      A.see=this.t;A.mem={x:b.x,y:b.y,z:b.z,vx:b.vx||0,vz:b.vz||0,t:this.t,u:b};A.vis=true;
      if(A.tell&&this.t>A.tell){/* a shout to those near */A.tell=this.t+1.1;for(const v of this.units)if(v!==u&&v.ai&&v.team===u.team&&v.st==='alive'&&!v.ride&&!v.ai.tgt&&(v.sq===u.sq||hyp(v.x-u.x,v.z-u.z)<26)&&(!v.ai.mem||this.t-v.ai.mem.t>.9)&&hyp(v.x-b.x,v.z-b.z)<60)v.ai.mem={x:b.x+(this.R()-.5)*3,y:b.y,z:b.z+(this.R()-.5)*3,vx:0,vz:0,t:this.t,told:1}}}
    else{A.vis=false;if(A.tgt&&this.t-A.see>2.4)A.tgt=null;
      if(!A.tgt)for(const n of this.noise){if(n.team===u.team)continue;const d=hyp(n.x-u.x,n.z-u.z);if(d<n.r&&(!A.mem||this.t-A.mem.t>1.4)){const k=(.05+.10*(1-u.wt))*d;A.mem={x:n.x+(this.R()-.5)*2*k,y:n.y,z:n.z+(this.R()-.5)*2*k,vx:0,vz:0,t:this.t,h:1}}}}},
  // ---- ways
  // which places somebody at m looks onto, found out as they are asked for, on a coarse grid
  veil(m){const S=new Map(),K=4.5;return(x,z)=>{const i=Math.floor(x/K),j=Math.floor(z/K),k=i*512+j;let v=S.get(k);if(v===undefined){const X=(i+.5)*K,Z=(j+.5)*K;v=hyp(X-m.x,Z-m.z)<46&&P.see(m.x,m.y+1.5,m.z,X,W.landH(X,Z)+1.1,Z)?1:0;S.set(k,v)}return v}},
  go(u,A,n,o={}){const a=N.at(u.x,u.y,u.z);if(n<0||a<0){A.path=null;return false}if(this.pn===this.n){A.again=.04;A.ask=[n,o];return false}this.pn=this.n;A.ask=null;const m=A.mem&&this.t-A.mem.t<8?A.mem:null,veil=o.veil&&m?this.veil(m):null;
    A.path=N.path(a,n,m?k=>{let c=0;const x=N.cx(k),z=N.cz(k),d=hyp(x-m.x,z-m.z);if(o.fear&&d<9)c+=1.5;if(veil)c+=veil(x,z)*o.veil*(d<30?1:.6);return c}:null);A.pi=0;A.stuck=0;A.goal=n;return!!A.path},
  // ---- orders, as they stand now
  duty(u,A){const D=A.D,t=u.team,p=this.p,c=this.sq[t][u.sq];let f=null,k='';
    if(u.guard!==undefined){f=this.flags[u.guard];k='guard'}
    else if(c.esc&&c.goal<0){let bd=13;for(const g of this.flags){const d=hyp(g.x-p.x,g.z-p.z);if(d<bd){bd=d;f=g}}if(!f){k='escort';D.x=p.x;D.z=p.z}}
    else f=this.flags[Math.max(0,c.goal)];
    if(f){if(!k)k=f.owner===t&&f.n[1-t]===0&&f.taker!==1-t?'hold':'take';D.x=f.x;D.z=f.z}D.k=k;D.f=f;return D},
  // a place of his own for that duty
  spot(u,A,D){const t=u.team,e=1-t,T=this.units;if(D.k==='escort'){const p=this.p,i=u.id%2?1:-1,a=p.yaw+PI+i*.95+(this.R()-.5)*.4,r=4.5+this.R()*3;A.px=p.x;A.pz=p.z;A.pt=this.t;return N.at(p.x+Math.sin(a)*r,p.y,p.z+Math.cos(a)*r)}
    const f=D.f,th=this.threat(t,f),sn=u.gun==='sniper',d0=hyp(u.x-f.x,u.z-f.z),busy=f.s[e]>0||f.owner===e&&f.owner!==t;A.pt=this.t;A.th=th;let r0=1.6,r1=CAPR-1.3,see=false,ca=0,cw=PI;
    A.far=false;if(D.k==='guard'){r0=3;r1=sn?17:11.5;see=true}else if(D.k==='hold'){r0=2.6;r1=9.5}else if(sn&&busy&&f.n[t]>0===false&&d0>13&&u.wt>.2){/* the one with the long gun first looks down on it from his own side */r0=19;r1=36;see=true;A.far=true;ca=Math.atan2(u.x-f.x,u.z-f.z);cw=.75}
    let b=-1,bs=-1e9;for(let k=0;k<(A.far?30:22);k++){const a=ca+(this.R()*2-1)*cw,r=r0+(r1-r0)*Math.sqrt(this.R()),n=N.at(f.x+Math.sin(a)*r,f.y,f.z+Math.cos(a)*r);if(n<0)continue;const X=N.cx(n),Z=N.cz(n),Y=N.HT[n],q=hyp(X-f.x,Z-f.z);if(q>r1+.6||D.k==='take'&&!A.far&&q>CAPR-.9)continue;const bit=N.bit(X,Z,A.far?f.x:th[0],A.far?f.z:th[1]);let s=this.R()*2-hyp(X-u.x,Z-u.z)*(A.far?.12:.05);if(N.CV[n]&bit)s+=N.HI[n]&bit?1.2:4;if(D.k!=='take'||A.far)s+=cl(Y-f.y,-1,4)*.6;
      for(const v of T)if(v!==u&&v.team===t&&v.ai&&v.st==='alive'&&v.ai.post>=0){const w=hyp(N.cx(v.ai.post)-X,N.cz(v.ai.post)-Z);if(w<3.2)s-=(3.2-w)*2.2}if(see&&s>bs&&!P.see(X,Y+1.5,Z,f.x,f.y+1.6,f.z))s-=7;if(s>bs){bs=s;b=n}}return b>=0?b:N.at(f.x+2,f.y,f.z)},
  // the spot beside an edge where he himself is hidden and his head, leaned out, is not
  edge(X,Y,Z,m,my){const w=Math.atan2(m.x-X,m.z-Z),rx=-Math.cos(w),rz=Math.sin(w),D=this.R()<.5?[1,-1]:[-1,1];for(const k of D)for(let o=.3;o<=2.4;o+=.3){const x=X+rx*k*o,z=Z+rz*k*o;if(!P.free(x,z,Y,.30,1.7))break;if(P.see(m.x,my,m.z,x,Y+1.55,z)){const h=Math.max(0,o-.52),hx=X+rx*k*h,hz=Z+rz*k*h;if(!P.free(hx,hz,Y,.34,1.7)||P.see(m.x,my,m.z,hx+rx*k*.2,Y+1.1,hz+rz*k*.2))break;return[hx,hz,rx*k,rz*k]}}return null},
  // a place near by against the one he deals with: something to duck behind with a view over or past it (fight), or no view at all (hide)
  // the others who can hurt him here and whom he knows of: they have just fired on him, or a friend near has them in his eyes
  others(u,A){const L=[];for(const v of this.units){if(v.team===u.team||v.st!=='alive'||v===A.tgt)continue;const d=hyp(v.x-u.x,v.z-u.z);if(d>58)continue;const me=v.since<2&&((u.dmgBy.get(v)||0)>0||A.sup>.4&&v.ai?.tgt===u);if(me||this.units.some(w=>w!==u&&w.team===u.team&&w.ai?.tgt===v&&w.ai.vis&&hyp(w.x-u.x,w.z-u.z)<22))L.push([me?d*.6:d,v])}return L.sort((a,b)=>a[0]-b[0]).slice(0,hyp(1,1)*1.5+u.wt|0).map(q=>q[1])},
  place(u,A,hide,circ){const O=this.others(u,A),m=A.mem,rng=GUNS[u.gun].rng,mid=(rng[0]+rng[1])/2,my=m.y+1.5,L=[],wide=hide?11:circ?5.5:8.5;
    for(let k=0;k<30;k++){const a=this.R()*6.283,r=(k<3?.5:1.3)+this.R()*wide,n=N.at(u.x+Math.sin(a)*r,u.y,u.z+Math.cos(a)*r);if(n<0)continue;const X=N.cx(n),Z=N.cz(n),Y=N.HT[n];if(Math.abs(Y-u.y)>3)continue;const bit=N.bit(X,Z,m.x,m.z),d=hyp(X-m.x,Z-m.z);let s=this.R()*1.5-hyp(X-u.x,Z-u.z)*(hide?.45:.3);if(N.CV[n]&bit)s+=3;if(hide)s+=Math.min(d,32)*.14;else s-=Math.abs(d-mid)*(d>mid?.20:.34);if(circ&&hyp(X-circ.x,Z-circ.z)>CAPR-.7)s-=6;for(const v of this.units)if(v!==u&&v.st==='alive'&&v.team===u.team&&hyp(v.x-X,v.z-Z)<2)s-=4;L.push([s,n,X,Y,Z])}
    L.sort((a,b)=>b[0]-a[0]);let b=null,bs=-1e9;const tr=Math.min(L.length,7+(7*u.wt|0));for(let i=0;i<tr;i++){let[s,n,X,Y,Z]=L[i],pk='',q=null;const hi=P.see(m.x,my,m.z,X,Y+1.55,Z),lo=hi&&P.see(m.x,my,m.z,X,Y+.9,Z);
        if(!hi){q=this.edge(X,Y,Z,m,my);if(q){pk='side';s+=hide?9:6}else s+=hide?8:-7}
        else if(!lo){pk='low';s+=hide?5:6}else if(hide)s-=10;for(const v of O){const h=this.eye(v);if(P.see(v.x,h,v.z,X,Y+.9,Z))s-=hide?6:2.6;else if(pk!=='low'&&P.see(v.x,h,v.z,X,Y+1.5,Z))s-=hide?1.2:1}if(s>bs){bs=s;b=[n,pk,q,O.length]}}
    if(!b)return false;A.pk=b[1];A.home=b[0];A.edge=b[2];A.many=b[3];A.up=0;A.ut=.15+this.R()*.3;return this.go(u,A,b[0],hide?{veil:.8}:{})},
  // ---- what to do next, several times a second
  mind(u,A,el){const G=GUNS[u.gun],T=A.tgt,m=A.mem,age=m?this.t-m.t:99,D=this.duty(u,A),f=D.f,t=u.team,key=D.k+(f?f.i:''),inC=f&&hyp(u.x-f.x,u.z-f.z)<CAPR;A.plan-=el;A.sup=Math.max(0,A.sup-el*.5);A.inC=inC;
    if(key!==A.key){const same=A.key.slice(-1)===key.slice(-1)&&f;A.key=key;if(!same||D.k!=='take')A.post=-1;if(A.mode==='go'||A.mode==='post'){A.mode='go';A.path=null}}
    if(u.hp>70)A.wk=0;else if(u.hp<(38+22*u.wt)/u.dar+A.sup*12&&!A.wk){A.wk=1;/* the better he is the sooner he thinks of his skin */A.flee=this.R()<.35+.75*u.wt}
    if(T&&age<2.6){const d=hyp(T.x-u.x,T.z-u.z);if(!A.hot){A.hot=1;A.plan=0;A.t0=this.t;if(A.mode!=='hide'&&A.mode!=='flank')A.path=A.mode==='go'?A.path:null}
      const safe=A.mode==='hide',sq=this.sq[t][u.sq];
      if(A.flee&&A.wk&&!safe&&!(d<7&&u.ammo>3)){A.mode='hide';A.ht=this.t;A.plan=7+this.R()*3;/* already behind something: down, and stay there */if(A.pk&&A.home>=0&&hyp(N.cx(A.home)-u.x,N.cz(A.home)-u.z)<2.4&&!P.see(m.x,m.y+1.5,m.z,u.x,u.y+(A.pk==='low'?.85:1.4),u.z)){A.up=0;A.path=null;return}if(!this.place(u,A,true))A.mode=A.again>0?'hide':'fight';return}
      if(safe&&u.hp<70&&A.plan>0){if(!A.vis)return;/* found: whoever is near gets a fight, from afar he looks for a better place */if(d>13&&this.t-A.ht<1.6)return;if(d>13&&u.hp<45){A.ht=this.t;this.place(u,A,true);return}A.flee=0}
      if(A.mode==='flank'&&A.path&&A.pi<A.path.length&&!(A.vis&&d<16))return;
      if(A.plan>0&&A.mode!=='go'&&A.mode!=='post'&&A.mode!=='hunt')return;
      const camp=T.an&&this.t-T.an[2]>6;// one of a squad goes round while the others keep him busy
      if(u.wt>.22&&u.gun!=='sniper'&&d>13&&d<46&&!inC&&this.t-A.t0>(camp?.5:1.2)&&(!sq.fl||this.t>sq.fl)&&this.R()<.25+.5*u.wt+(camp?.3:0)+(G.rng[1]<20?.25:0)&&this.units.some(v=>v!==u&&v.team===t&&v.st==='alive'&&v.ai?.tgt===T&&hyp(v.x-u.x,v.z-u.z)<24)){const a0=Math.atan2(u.x-T.x,u.z-T.z),sd=this.R()<.5?1:-1;for(const s of[sd,-sd]){const a=a0+s*(1.25+this.R()*.5),r=11+this.R()*6,n=N.at(T.x+Math.sin(a)*r,T.y,T.z+Math.cos(a)*r);if(n>=0&&Math.abs(N.cx(n))<W.PX-2&&Math.abs(N.cz(n))<W.PZ-2){sq.fl=this.t+(camp?6:11);A.mode='flank';A.plan=8;this.go(u,A,n,{veil:1.6});return}}}
      const run=D.k==='take'&&!inC&&f&&!A.far,near=f?hyp(u.x-f.x,u.z-f.z):99,pals=f?f.n[t]:0;
      // the base comes first: on towards it, shooting as he goes, when the other one is far or friends already stand there
      if(run&&u.hp>45&&(d>G.rng[1]*1.25||d>24&&this.R()<(.45+.3*u.wt)*u.dar||near<20&&pals>0&&this.R()<.6)){A.mode='push';A.plan=1.6+this.R()*1.8;if(A.post<0)A.post=this.spot(u,A,D);/* who has a short gun does not cross the open in plain sight */if(G.rng[1]<20&&d>20){this.go(u,A,A.post,{veil:1.1});return}if(!A.path||A.goal!==A.post)this.go(u,A,A.post,{fear:0});return}
      A.mode='fight';A.plan=(A.pk?3.5:2)+this.R()*3;this.place(u,A,false,inC&&D.k!=='hold'?f:null);return}
    // ---- nobody in sight
    if(A.hot){A.hot=0;const d=m?hyp(m.x-u.x,m.z-u.z):99,gone=m?.u&&m.u.st!=='alive';
      if(A.mode==='hide'&&u.hp<70&&A.plan>0){}
      else if(m&&!gone&&age<7&&!inC&&D.k!=='guard'&&u.hp>50&&d<34&&!A.far&&this.R()<(.25+.55*u.wt)*u.dar){/* after him, to where he was going */A.mode='hunt';A.plan=5;const k=.9+.6*u.wt;this.go(u,A,N.at(cl(m.x+m.vx*k,-W.PX+1,W.PX-1),m.y,cl(m.z+m.vz*k,-W.PZ+1,W.PZ-1)),{veil:.5})}
      else{A.mode='go';A.path=null;A.wait=this.R()*.5}}
    if(A.mode==='fight'||A.mode==='push'){A.mode='go';if(A.goal!==A.post)A.path=null}
    if(A.mode==='hide'){if(u.hp<78&&A.plan>-5&&u.hurtT<9)return;A.mode='go';A.path=null}
    if(A.mode==='hunt'||A.mode==='flank'){if(A.path&&A.pi<A.path.length&&A.plan>-3||A.again>0)return;if(A.mode==='flank'&&m&&age<12&&this.R()<.6){A.mode='hunt';A.plan=2;this.go(u,A,N.at(m.x,m.y,m.z),{});return}A.mode='go';A.path=null;A.wait=.5+this.R()*.6}
    if(D.k==='escort'){const p=this.p,d=hyp(u.x-p.x,u.z-p.z);if(A.post<0||hyp(p.x-A.px,p.z-A.pz)>(d>14?4:5.5)&&this.t-A.pt>.5){A.post=this.spot(u,A,D);A.path=null;A.mode='go'}}
    else if(A.post<0||A.far&&(f.n[t]>0&&f.s[1-t]===0||this.t-A.pt>16)||A.mode==='post'&&this.t-A.pt>(A.rest||12)){A.post=this.spot(u,A,D);A.rest=9+this.R()*9;A.path=null;A.mode='go'}
    if(A.mode==='go'&&!A.path&&!(A.again>0)&&!u.va?.pad){const X=N.cx(A.post),Z=N.cz(A.post),d=hyp(X-u.x,Z-u.z);if(d<1.3){A.mode='post';return}if(A.wait>0){A.wait-=el;return}if(d>38&&D.k!=='escort'&&this.wantRide(u,A))return;
      /* whoever comes second takes the other side of a base that is held */
      let g=A.post;if(f&&D.k==='take'&&f.s[1-t]>0&&this.nth(u)===1&&u.wt>.3&&d>30&&this.t-(A.vt||-99)>20){A.vt=this.t;const a=Math.atan2(u.x-f.x,u.z-f.z)+(u.seed<.5?1:-1)*1.35,n=N.at(f.x+Math.sin(a)*17,f.y,f.z+Math.cos(a)*17);if(n>=0&&Math.abs(N.cx(n))<W.PX-2&&Math.abs(N.cz(n))<W.PZ-2)g=n}
      /* a mushroom on the way saves the walk */A.pad=-1;if(!(m&&m.u&&this.t-m.t<5)&&this.t-(A.pdx||-9)>8&&u.el!=='heavy'&&(u.seed*7%1)<.7){const i=this.viaPad(u,N.cx(g),N.cz(g));if(i>=0){const n=N.at(W.PAD[i][0],this.padY(i),W.PAD[i][1]);if(n>=0&&this.go(u,A,n,{fear:1})){A.pad=i;return}}}
      this.go(u,A,g,{fear:1,veil:m&&m.u&&u.wt>.4?.35:0})}
    else if(A.mode==='go'&&A.path&&A.pi>=A.path.length){const d=hyp(N.cx(A.post)-u.x,N.cz(A.post)-u.z);if(d<1.5)A.mode='post';else A.path=null}
    else if(A.mode==='post'&&hyp(N.cx(A.post)-u.x,N.cz(A.post)-u.z)>2.4){A.mode='go';A.path=null}},
  // ---- every tick: legs, eyes, finger
  think(u,dt){const A=u.ai,q=u.q,G=GUNS[u.gun];if(u.ride){A.think-=dt;if(A.think<=0){A.think=.2;this.duty(u,A)}this.rideAI(u,q,dt);return}
    q.mx=q.mz=0;q.run=q.crouch=q.fire=q.aim=q.jump=q.stop=q.dk=false;q.ln=0;
    if(A.mode==='mount'){const r=A.want;if(!r||r.drv||r.shell||r.state==='flee'||A.tgt&&A.vis&&hyp(A.tgt.x-u.x,A.tgt.z-u.z)<24){A.mode='go';A.path=null}else if(this.nearRide(u)===r){A.path=null;A.mode='go';A.post=-1;this.mount(u,r);A.rt=0;A.pc=0;return}else if((!A.path||A.pi>=A.path.length)&&!(A.again>0)){A.mode='go';A.path=null}}
    A.think-=dt;if(A.think<=0){const el=this.t-A.at;A.at=this.t;A.think=.13+this.R()*.06;this.sense(u,A);if(A.mode!=='mount')this.mind(u,A,el)}
    if(u.va?.pad)A.stuck=0;if(A.again>0){A.again-=dt;if(A.again<=0&&A.ask)this.go(u,A,A.ask[0],A.ask[1])}
    const T=A.tgt,m=A.mem,age=m?this.t-m.t:99,fresh=age<(m?.h?2.2:4.5),busy=A.path&&A.pi<A.path.length;let face=null,pit=0;
    // a bomb at the feet, a giant: away from it
    let flee=null;{const B=this.p.titan>0&&this.p.team!==u.team?this.p:this.boss&&this.boss.team!==u.team?this.boss:null;if(B&&!B.fly&&hyp(B.x-u.x,B.z-u.z)<(B.boss?8:9+6*u.seed))flee=B}for(const g of this.nades)if(g.u.team!==u.team&&hyp(g.x-u.x,g.z-u.z)<6&&g.t<1.3-.6*u.sk)flee=g;
    const to=(x,z,k=1)=>{const r=wrap(Math.atan2(x-u.x,z-u.z)-u.yaw);q.mz=Math.cos(r)*k;q.mx=-Math.sin(r)*k;return r};
    if(flee){to(2*u.x-flee.x,2*u.z-flee.z)}
    else if(busy){// along the way, cutting corners that are clear
      A.cut=(A.cut||0)-dt;if(A.cut<=0){A.cut=.2+.04*(u.id%3);const a=N.at(u.x,u.y,u.z);if(a>=0)for(let k=Math.min(A.path.length-1,A.pi+7);k>A.pi;k--)if(N.straight(a,A.path[k])){A.pi=k;break}}
      const n=A.path[A.pi],tx=N.cx(n),tz=N.cz(n),d=hyp(tx-u.x,tz-u.z);if(d<(A.pi<A.path.length-1?.9:.5))A.pi++;const r=to(tx,tz);
      const dash=T&&A.vis&&G.rng[1]<20&&A.mode!=='hide'&&hyp(T.x-u.x,T.z-u.z)>G.rng[1]*1.6;if(!(T&&A.vis)||dash||A.mode==='hide'&&!(A.pause<=0&&hyp(T.x-u.x,T.z-u.z)<9)){const left=A.path.length-A.pi,near=fresh&&m&&hyp(m.x-u.x,m.z-u.z)<26&&(A.mode==='go'||A.mode==='hunt');face=near&&!m.h&&A.mode!=='hide'?Math.atan2(m.x-u.x,m.z-u.z):u.yaw+r;
        // together: whoever is ahead of his squad lets the others come up
        let lag=false;if(A.mode==='go'&&A.D.f&&!A.far){const c=this.sq[u.team][u.sq];if(c.n>1&&c.goal>=0){const a=hyp(c.x-A.D.x,c.z-A.D.z),b=hyp(u.x-A.D.x,u.z-A.D.z);lag=b<a-7&&b>12&&a<60}}
        const esc=A.D.k==='escort'&&A.mode==='go'&&hyp(u.x-this.p.x,u.z-this.p.z)<9&&!this.p.run;q.run=(!near||dash)&&!lag&&!esc&&Math.abs(r)<.6&&left>1&&u.rl<=0||A.mode==='hide'&&Math.abs(r)<.6||A.mode==='flank'&&!A.vis&&Math.abs(r)<.6}
      if(u.spd<.7&&u.grounded){A.stuck+=dt;if(A.stuck>.45)q.jump=true;if(A.stuck>1.1){A.path=null;A.stuck=0;if((A.sn=(A.sn||0)+1)>2){A.post=-1;A.sn=0}}}else A.stuck=Math.max(0,A.stuck-dt*2)}
    else if(u.grounded&&!(T&&A.vis)&&N.at(u.x,u.y,u.z)<0){/* in the lake or on a rock no way leads to: towards the middle of the field */face=Math.atan2(-u.x,-u.z);to(0,0);A.stuck+=u.spd<.7?dt:-A.stuck;if(A.stuck>.4)q.jump=true}
    else if(A.mode==='fight'||A.mode==='hide'){// at the place: up or out for a burst, back behind it for the next magazine
      A.ut-=dt;const dry=u.ammo<=0||u.rl>0&&!G.shell;if(A.up&&(dry||A.sup>.9&&u.wt>.3))A.ut=Math.min(A.ut,0);if(A.mode==='hide')A.up=0;else if(A.ut<=0){if(A.up){A.up=0;A.ut=(.55+this.R()*.9)*(1+A.sup*.6)*(1.25-.5*u.wt)}else if(!dry){A.up=1;A.ut=(1.0+this.R()*1.1)*(u.gun==='sniper'?1.25:1)*(1-.3*A.sup)}}
      if(A.pk==='low'){q.crouch=q.dk=!A.up}else if(A.pk==='side'&&A.edge){const E=A.edge,d=hyp(E[0]-u.x,E[1]-u.z);if(d>.12)to(E[0],E[1],Math.min(1,d*1.5));/* out to the side and back */if(A.up)q.ln=(-Math.cos(u.yaw)*E[2]+Math.sin(u.yaw)*E[3])*.70;else if(A.mode==='hide'&&A.many)q.crouch=true}
      else if(A.mode==='fight'&&T){A.jit-=dt;if(A.jit<=0){A.jit=.35+this.R()*.8;A.jd=this.R()<.25?0:this.R()<.5?1:-1}q.mx=A.jd*(.45+.45*u.sk);q.crouch=u.gun!=='shotgun'&&u.seed<.35&&A.pause>0}else if(A.mode==='hide')q.crouch=q.dk=true}
    else if(A.mode==='post'&&!T){const n=A.post;if(n>=0){const d=hyp(N.cx(n)-u.x,N.cz(n)-u.z);if(d>.5)to(N.cx(n),N.cz(n),Math.min(1,d))}}
    // keep a little room between friends
    for(const v of this.units)if(v!==u&&v.st==='alive'&&v.team===u.team&&!v.ride){const dx=u.x-v.x,dz=u.z-v.z,d=hyp(dx,dz);if(d<1.1&&Math.abs(u.y-v.y)<1.5){const a=Math.atan2(dx,dz)-u.yaw+.4,k=(1.1-d)*1.2;q.mz+=Math.cos(a)*k;q.mx-=Math.sin(a)*k}}
    // ---- eyes and gun
    let shootIt=false;if(T&&(A.vis||this.t-A.see<1.1)&&!(A.mode==='hide'&&busy&&face!==null)){const ld=.05*u.sk,hd=A.vis&&A.part,X=A.vis?(hd?T.hx:T.x)+(T.vx||0)*ld:m.x,Z=A.vis?(hd?T.hz:T.z)+(T.vz||0)*ld:m.z,Y=(A.vis?T.y:m.y)+(hd?1.55:u.gun==='sniper'||u.sk>.62&&T.id%2?1.42:1.12)-.42*(T.cr||0)-(hd?.3*(T.dk||0):0)+((T.scale||1)-1)*1.25,dx=X-u.hx,dz=Z-u.hz,d=hyp(dx,dz);A.react-=dt;/* whoever goes back behind his wall must be found again */if(A.vis){A.on+=dt;A.bl=-1}else{A.on=Math.max(0,A.on-dt*1.1);/* some keep firing at the edge where he went down, so that he stays there */if(A.bl<0)A.bl=u.ammo>9&&GUNS[u.gun].auto&&A.mode!=='hide'&&this.R()<.35+.35*u.dar?.5+this.R()*.9:0;A.bl-=dt}
      // how far off the mark: much at first, less with time; more when either side moves, when bullets pass, when too many aim at the player
      const crowd=T.isP?this.units.filter(v=>v.ai&&v.team&&v.st==='alive'&&v.ai.tgt===T&&v.ai.vis&&v.id<u.id).length:0,lim=this.skill>.6?3:2;const cross=Math.abs((T.vx||0)*dz-(T.vz||0)*dx)/(d*d+1);const amp=(.0125+.050*Math.exp(-A.on/(.9-.45*u.sk)))*(1.75-1.25*u.sk)*(1+cross*2.2)*(1+cl(u.spd/6,0,1)*.5)*(1+A.sup*.5)*(crowd>=lim?2.6:1)*(T.isP&&u.team?1.15:1)*(u.gun==='sniper'?.62:1)*(hd?1.22:1)*(T.isP&&u.team&&Math.abs(wrap(Math.atan2(u.x-T.x,u.z-T.z)-T.yaw))>1.05?1.7:1)/* from where he can't see it a shot is mostly a warning */+.10/(d+2);
      A.nx+=dt*2.1;A.ny+=dt*1.7;A.ex=(Math.sin(A.nx*1.3)+Math.sin(A.nx*2.9+u.seed*9)*.6)*amp*.75;A.ey=(Math.sin(A.ny*1.7+2)+Math.sin(A.ny*3.3)*.5)*amp*.55;face=Math.atan2(dx,dz)+A.ex;pit=Math.atan2(Y-this.eye(u),d)+A.ey;q.aim=d>9&&u.gun!=='shotgun'&&!q.run;
      const off=hyp(wrap(face-u.yaw),pit-u.pitch);A.pause-=dt;if((A.vis||A.bl>0&&d>8&&d<48)&&A.react<=0&&off<Math.max(.035,.42/d)&&A.pause<=0&&!(u.gun==='shotgun'&&d>21)&&!(u.gun==='sniper'&&u.ads<.95)&&!q.crouch&&!q.run)shootIt=true;
      if(shootIt){if(A.burst<=0){A.burst=u.gun==='rifle'?(d<11?8:3+this.R()*4):u.gun==='smg'?(d<9?16:5+this.R()*6):1}if(u.cd<=0&&u.pump<=0){A.burst--;if(A.burst<=0)A.pause=(u.gun==='sniper'?.45+this.R()*.7:u.gun==='shotgun'?.05+this.R()*.25:.22+this.R()*.55)*(1.35-.6*u.sk)}}
      // a bomb for someone who stays behind something, and for two at a pole
      const two=u.nade>0&&d>9&&d<26?this.units.reduce((n,v)=>n+(v.st==='alive'&&!v.ride&&hyp(v.x-m.x,v.z-m.z)<5?v.team===u.team?-9:1:0),0):0;if(two>0&&(!A.vis&&this.t-A.see>.5||A.part&&A.on>.8||two>1)&&this.R()<dt*(.05+.34*u.wt)*(two>1?1.6:1)*(T.an&&this.t-T.an[2]>6?2.4:A.part?.6:1)&&Math.abs(wrap(Math.atan2(dx,dz)-u.yaw))<.3){/* not against the rock he stands behind */const el=d<14?.9:.68,w=Math.atan2(dx,dz);if(P.ray(u.x,this.eye(u)+.1,u.z,Math.sin(w)*Math.cos(el),Math.sin(el),Math.cos(w)*Math.cos(el),4)>3.9){q.nade=true;A.pause=1}}}
    else if(face===null){if(fresh&&m)face=Math.atan2(m.x-u.x,m.z-u.z);else{/* outward, from the pole or along with the player, and a look round now and then */A.lt=(A.lt||0)-dt;if(A.lt<=0){A.lt=1.1+this.R()*2;const D=A.D;let w;if(D.f){const th=A.th||this.threat(u.team,D.f);w=A.far?Math.atan2(D.f.x-u.x,D.f.z-u.z):this.R()<.65?Math.atan2(th[0]-u.x,th[1]-u.z):Math.atan2(u.x-D.f.x,u.z-D.f.z);A.cv=N.at(u.x,u.y,u.z)}else w=this.p.yaw;A.lw=w+(this.R()-.5)*(A.far?.3:1.3)}face=A.lw;if(A.mode==='post'&&A.cv>=0&&u.seed<.75&&N.CV[A.cv]&N.bit(u.x,u.z,u.x+Math.sin(face),u.z+Math.cos(face)))q.crouch=true}}
    u.easy=!T&&!fresh?1:0;q.fire=shootIt;
    // turning like a person: quick, but not at once
    if(face!==null){const e=wrap(face-u.yaw),k=T?46+44*u.sk:30,c=2*Math.sqrt(k)*.92,mx=T?5+5*u.sk:4.4;A.vy+=(e*k-A.vy*c)*dt;A.vy=cl(A.vy,-mx,mx);u.yaw=wrap(u.yaw+A.vy*dt);const f=pit-u.pitch;A.vp+=(f*k-A.vp*c)*dt;u.pitch=cl(u.pitch+A.vp*dt,-1.2,1.2)}
    // a fresh magazine when it is quiet
    if(!(T&&A.vis)&&u.ammo<G.mag*(T||fresh?.3:.6)&&u.rl<=0)q.rl=true;if(G.shell&&u.rl>0&&T&&A.vis&&u.ammo>1)q.stop=true},
  // bullets that pass close keep heads down
  near(u,x,y,z,dx,dy,dz,best){for(const v of this.units){if(!v.ai||v.team===u.team||v.st!=='alive')continue;const t=cl((v.x-x)*dx+(v.y+1.3-y)*dy+(v.z-z)*dz,0,best);if(t<4)continue;if(hyp(x+dx*t-v.x,y+dy*t-v.y-1.3,z+dz*t-v.z)<1.4){v.ai.sup=Math.min(1,v.ai.sup+.22);if(!v.ai.tgt&&(!v.ai.mem||this.t-v.ai.mem.t>.8))v.ai.mem={x:x+(this.R()-.5)*4,y:y-1.5,z:z+(this.R()-.5)*4,vx:0,vz:0,t:this.t,h:1}}}}
};
