// Seven flags, two morale bars: the rules of Capture the Flag, carried over to guns and wheels. Part of the Sim (mixed into it): nothing here draws or sounds.
// Who stands at a pole takes it, the more the faster; an enemy beside it slows that down or stops it. Falls, lost flags and, above all, holding fewer flags wear the morale down. At nothing it is over.
import * as W from './terrain.js';import * as P from './phys.js';import * as N from './nav.js';
const PI=Math.PI,hyp=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c),cl=(x,a,b)=>x<a?a:x>b?b:x,wrap=a=>{a=(a+PI)%(2*PI);if(a<0)a+=2*PI;return a-PI};
export const FLAGS=W.FLAGS,CAPR=W.CAPR;export const LOSS={fall:.20,mine:.35,cap:2.4,myCap:4.5,hold:.078,champ:10};
export const Flags={
  flags0(){this.flags=FLAGS.map((f,i)=>({i,k:f.k,x:f.x,z:f.z,y:W.landH(f.x,f.z),hill:!!f.hill,mid:!!f.mid,owner:this.o.owners?.[i]??f.own,prog:0,taker:-1,h:(this.o.owners?.[i]??f.own)<0?.15:1,glow:0,n:[0,0],s:[0,0],contest:false,pIn:false,since:0}));this.morale=[100,100];this.cnt=[0,1].map(t=>this.flags.filter(f=>f.owner===t).length);this.lead=0;this.cmdT=[0,0];this.scanT=0;this.sq=[[],[]];this.here=-1;
    for(const t of[0,1]){const L=this.units.filter(u=>u.team===t&&!u.isP),size=t===0&&this.p.isP?[2,3,3,3,2,3,2,3]:[3,3,3,3,2,3,2,3];let q=0,n=0;for(const u of L){/* the first two of the own side go with the player */u.sq=q;if(++n>=(size[q]||2)){n=0;q++}}this.sq[t]=Array.from({length:q+(n?1:0)},()=>({goal:-1,x:0,z:0,n:0,lock:0,t:0}));if(t===0&&this.p.isP)this.sq[0][0].esc=1}},
  // whoever counts at a pole: on foot or in the saddle
  counts(u){return u.st==='alive'},
  flagStep(dt){const F=this.flags,p=this.p;this.here=-1;for(const f of F){f.n[0]=f.n[1]=0;f.pIn=false;f.glow=Math.max(0,f.glow-dt*1.2);f.since+=dt}
    for(const u of this.units){if(!this.counts(u))continue;for(const f of F)if(hyp(u.x-f.x,u.z-f.z)<CAPR&&Math.abs(u.y-f.y)<4.5){f.n[u.team]+=u.isP?u.pk?.flag?3:1.5:1;if(u===p){f.pIn=true;this.here=f.i}}}
    if(this.over)return;this.seek(dt);for(const f of F){const a=f.n[0],b=f.n[1],t=a>b?0:b>a?1:-1;f.contest=a>0&&b>0;
      if(t>=0&&t!==f.owner){if(f.taker!==t){f.prog-=dt*.6;if(f.prog<=0){f.prog=0;f.taker=t;this.ev.push({t:'take',i:f.i,team:t,was:f.owner,x:f.x,y:f.y,z:f.z})}}else f.prog+=dt*(f.pIn&&t===p.team?p.pk?.flag?2:1.3:1)*cl(.075+.035*Math.abs(a-b),.1,.26)*(f.contest?.40:1)*(f.owner<0?1.35:1)}
      else if(f.prog>0){f.prog-=dt*(t<0?.05:.22);if(f.prog<=0){f.prog=0;f.taker=-1}}
      const th=f.owner<0?(f.prog>0?f.prog:.15):f.prog>0?1-f.prog*.85:1;f.h+=(th-f.h)*Math.min(1,dt*3);
      if(f.prog>=1){const was=f.owner,T=f.taker,mine=p.isP&&T===p.team&&f.pIn;f.owner=T;f.prog=0;f.taker=-1;f.glow=1;f.h=.15;f.since=0;if(was>=0||mine)this.wear(1-T,mine?LOSS.myCap:LOSS.cap);for(const u of this.units)if(u.team===T&&this.counts(u)&&hyp(u.x-f.x,u.z-f.z)<CAPR){if(!u.caps)u.caps=0;u.caps++;if(u.hero){this.fill(u,.25);this.earn(u,2)}}this.ev.push({t:'cap',i:f.i,team:T,mine,was,x:f.x,y:f.y,z:f.z});}}
    const c=[0,0];for(const f of F)if(f.owner>=0)c[f.owner]++;this.cnt=c;const l=this.lead=c[0]-c[1];if(l)this.wear(l>0?1:0,dt*LOSS.hold*(1+Math.max(0,this.t-150)/90)*(Math.abs(l)+(c[l>0?1:0]===0?3:0)))},
  wear(t,v){/* an easy match forgives the own side a little; whoever is far behind bleeds slower and whoever is far ahead a little faster, so that it stays open to the end */if(this.p.isP&&t===this.p.team)v*=Math.min(1,.84+.3*this.skill);if(!this.o.auto){const g=this.morale[1-t]-this.morale[t];v*=g>6?Math.max(.42,1-(g-6)/44):g<-6?Math.min(1.9,1+(-g-6)/34):1}this.morale[t]=Math.max(0,this.morale[t]-v)},
  // ---- coming back: at an own base near the work, when no enemy is about; else in the camp
  base(u){const T=u.team,p=this.p,g=u.isP?this.hot():this.sq[T][u.sq].esc&&p.st==='alive'?p:this.flags[this.goalOf(u)]||this.hot(T);let b=null,bs=hyp(W.CAMP[T].x-g.x,W.CAMP[T].z-g.z)-6;for(const f of this.flags){if(f.owner!==T||f.n[1-T]>0||f.taker===1-T)continue;const d=hyp(f.x-g.x,f.z-g.z);if(d<12&&!u.isP||d>=bs)continue;let safe=true;for(const v of this.units)if(v.team!==T&&v.st==='alive'&&hyp(v.x-f.x,v.z-f.z)<27){safe=false;break}if(safe){bs=d;b=f}}return b},
  spawnAt(u,f){const T=u.team,back=Math.atan2(W.CAMP[T].x-f.x,W.CAMP[T].z-f.z);let b=null,bs=-1e9;for(let k=0;k<16;k++){const a=back+(this.R()-.5)*2.6,r=8.5+this.R()*5.5,n=N.at(f.x+Math.sin(a)*r,f.y,f.z+Math.cos(a)*r);if(n<0)continue;const x=N.cx(n),z=N.cz(n),y=N.HT[n];if(!P.free(x,z,y,.5,1.8))continue;let s=this.R()*2-Math.abs(wrap(a-back));for(const v of this.units){if(v===u||v.st!=='alive')continue;const d=hyp(v.x-x,v.z-z);if(d<2)s-=30;if(v.team!==T&&d<70&&P.see(v.x,v.y+1.6,v.z,x,y+1.2,z))s-=12}if(s>bs){bs=s;b=[x,z,y]}}return bs>-20?b:null},
  // the flag that needs somebody most, seen from where the player stands
  hot(T=0){const u=T===this.p.team?this.p:null,X=u?u.x:W.CAMP[T].x,Z=u?u.z:W.CAMP[T].z,e=1-T;let b=this.flags[0],bs=-1e9;for(const f of this.flags){let v=-hyp(f.x-X,f.z-Z)*.035-hyp(f.x-W.CAMP[T].x,f.z-W.CAMP[T].z)*.02;if(f.owner!==T)v+=4;if(f.contest)v+=2;if(f.owner===T&&f.taker===e)v+=5;if(f.owner===T&&!f.n[e])v-=7;else v+=Math.min(1.8,f.s[e]*.45)/* where somebody is to be met */;if(v>bs){bs=v;b=f}}return b},
  // ---- the head of each side: who is where, how strong is each base, which squad goes to which
  // they come back in twos and threes: whoever fell first waits a little for the next one
  ready(u){if(u.dead>6.6)return true;for(const v of this.units)if(v!==u&&v.team===u.team&&!v.isP&&v.st==='dead'&&v.dead>2)return true;return false},
  // those who come back together are one squad from then on; the two beside the player are filled up first
  wave(u){const T=u.team,S=this.sq[T],p=this.p,L=[u];for(const v of this.units)if(v!==u&&v.team===T&&!v.isP&&v.st==='dead'&&v.dead>2&&L.length<3)L.push(v);const n=S.map(()=>0);for(const v of this.units)if(v.team===T&&!v.isP&&v.st==='alive')n[v.sq]++;
    const own=T===p.team&&p.isP&&p.st==='alive';if(own&&n[0]<2){const v=L.shift();v.sq=0;n[0]++;this.spawn(v);if(!L.length)return}
    let q=-1;for(let i=own||T===p.team&&p.isP?1:0;i<S.length;i++)if(q<0||n[i]<n[q])q=i;S[q].n=0;S[q].x=W.CAMP[T].x;S[q].z=W.CAMP[T].z;S[q].t=-99;const k=L[0].sq;if(k!==q)S[q].goal=S[k].goal;for(const v of L){v.sq=q;this.spawn(v)}this.cmdT[T]=Math.min(this.cmdT[T],.35)},
  // his place in the squad: 0, 1, 2
  nth(u){let n=0;for(const v of this.units){if(v===u)return n;if(v.team===u.team&&v.sq===u.sq&&!v.isP)n++}return n},
  goalOf(u){return this.sq[u.team]?.[u.sq]?.goal??-1},
  scan(){const F=this.flags;for(const f of F)f.s=[0,0];for(const u of this.units){if(u.st!=='alive')continue;for(const f of F)if(hyp(u.x-f.x,u.z-f.z)<24)f.s[u.team]+=1}
    for(const t of[0,1])this.sq[t].forEach((c,q)=>{let x=0,z=0,n=0;for(const u of this.units)if(u.team===t&&!u.isP&&u.sq===q&&u.st==='alive'){x+=u.x;z+=u.z;n++}c.n=n;if(n){c.x=x/n;c.z=z/n}else{c.x=W.CAMP[t].x;c.z=W.CAMP[t].z}})},
  // What a side knows of the other: its own flags tell of whoever stands at them; of the rest it knows only what somebody sees
  known(t,f){const e=1-t;if(f.owner===t||f.n[t]>0)return f.s[e];let n=f.owner===e?.6:0;for(const u of this.units)if(u.team===t&&u.ai&&u.st==='alive'&&u.ai.tgt&&u.ai.vis&&hyp(u.ai.tgt.x-f.x,u.ai.tgt.z-f.z)<24)n+=.6;return Math.min(n,f.s[e]+1)},
  command(t){const F=this.flags,e=1-t,S=this.sq[t],load=F.map(()=>0),men=F.map(()=>0),own=this.cnt[t],sk=.5+.5*this.skill,p=this.p,wit=cl(.35+sk,0,1);const order=S.map((_,i)=>i).sort((a,b)=>S[b].n-S[a].n);
    /* the other side sends its men to where the player is: two or three squads for the base beside him, whether it is theirs or his */let pf=null;if(t!==p.team&&p.isP){let d0=62;const q=p.st==='alive'&&!p.fly?p:p.aim||p;for(const f of F){const d=hyp(f.x-q.x,f.z-q.z);if(d<d0){d0=d;pf=f}}}
    for(const q of order){const c=S[q];if(c.esc&&p.isP){/* the two beside the player: where he goes; while he is down, far off or stands about they see to the nearest work */if(p.st==='alive'&&hyp(c.x-p.x,c.z-p.z)<(c.goal<0?40:26)&&!(p.an&&this.t-p.an[2]>12&&p.since>6)){c.goal=-1;continue}}
      let best=null,bs=-1e9;for(const f of F){const d=hyp(f.x-c.x,f.z-c.z),near=d<20,foe=this.known(t,f),us=f.s[t]-(near?c.n:0)+men[f.i];let v=-d*.050;
        if(f.owner===t){v+=f.taker===e?5.8:f.n[e]>0?4.6:foe>1?2.6:-3.2;if(foe>0&&us>foe+2)v-=3.5}
        else{v+=f.owner===e?3.0:4.3;if(f.taker===t)v+=1.6;if(own<=2)v+=1;const gap=foe-us-c.n;v-=gap>0?Math.min(4,gap*.75)*wit:Math.max(-1.2,gap*.2)}
        if(t===p.team&&p.isP&&p.st==='alive'&&f.owner!==t&&hyp(p.x-f.x,p.z-f.z)<18)v+=1.6;if(f===pf)v+=2.1+(f.owner===t&&f.taker!==e?3:0)+(c.goal===f.i?1:0);v-=f===pf?(load[f.i]<2?.4:load[f.i]*1.1):load[f.i]*(foe>us+2?.9:2.6);v+=this.R()*1.3;if(c.goal===f.i)v+=this.t-c.t<14?2.4:.9;if(v>bs){bs=v;best=f}}
      if(c.goal!==best.i){c.goal=best.i;c.t=this.t}load[best.i]++;men[best.i]+=c.n}
    // somebody stays at the flags the other side will come for first
    const G=own<2?0:own>3?2:1,want=Math.round(G*cl(.45+sk,0,1)+.2),L=this.units.filter(u=>u.team===t&&u.ai&&u.guard!==undefined);for(const u of L)if(F[u.guard].owner!==t||u.st!=='alive'||this.t-u.gt>34&&F[u.guard].s[e]<1)u.guard=undefined;
    let have=L.filter(u=>u.guard!==undefined).length;if(have<want){const M=F.filter(f=>f.owner===t&&f.since>2&&!this.units.some(u=>u.team===t&&u.guard===f.i)).map(f=>{let d=1e9;for(const g of F)if(g.owner!==t)d=Math.min(d,hyp(g.x-f.x,g.z-f.z));return[d+(f.hill?-14:0),f]}).sort((a,b)=>a[0]-b[0]);if(M.length){const f=M[0][1];let b=null,bd=34;for(const u of this.units)if(u.team===t&&u.ai&&u.st==='alive'&&u.guard===undefined&&!u.ride&&!(S[u.sq].esc)&&S[u.sq].goal!==f.i){const d=hyp(u.x-f.x,u.z-f.z)+(u.gun==='sniper'?-10:u.gun==='shotgun'||u.gun==='smg'?-6:0);if(d<bd){bd=d;b=u}}if(b){b.guard=f.i;b.gt=this.t}}}},
  // nobody is left standing about in peace: when no enemy has had him in sight for a while, the nearest three who have nothing better to do come and look for him
  seek(dt){const p=this.p;if(!p.isP||this.o.forever||p.st!=='alive'||p.fly||p.titan>0){this.calm=0;return}if(p.hurtT<.1||this.units.some(u=>u.team!==p.team&&u.ai&&u.st==='alive'&&u.ai.tgt===p&&u.ai.vis)){this.calm=0;return}if((this.calm=(this.calm||0)+dt)<6)return;this.calm=-5;
    const L=[];for(const u of this.units)if(u.team!==p.team&&u.ai&&u.st==='alive'&&!u.boss&&!u.ride&&!u.fly&&u.guard===undefined&&(u.ai.mode==='go'||u.ai.mode==='post')&&!(u.ai.tgt&&u.ai.vis)){const d=hyp(u.x-p.x,u.z-p.z);if(d<115)L.push([d,u])}L.sort((a,b)=>a[0]-b[0]);const n=N.at(p.x,p.y,p.z);if(n<0)return;for(const[d,u]of L.slice(0,this.skill>.5?4:3)){const A=u.ai;A.mode='hunt';A.plan=4+d/6;A.pad=-1;this.go(u,A,n,{veil:.5})}},
  // from where trouble comes for side t at flag f: the nearest base that is not its own, else the other camp
  threat(t,f){let b=null,bd=1e9;for(const g of this.flags)if(g!==f&&g.owner!==t){const d=hyp(g.x-f.x,g.z-f.z);if(d<bd){bd=d;b=g}}const c=W.CAMP[1-t];return b&&bd<88?[b.x*.6+c.x*.4,b.z*.6+c.z*.4]:[c.x,c.z]}
};
