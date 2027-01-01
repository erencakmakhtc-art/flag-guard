// Progress: coins, rank, armoury, crowns, banner, upgrades, daily quests.
import {portal} from './portal.js';
const K='cr_save_1';
export const WPN=[['sword',0],['falchion',250],['axe',550],['great',1100],['hammer',1800],['axe2',3000],['dawn',6000]];
export const WLEN={sword:.95,falchion:.9,axe:.72,great:1.12,hammer:.78,axe2:.72,dawn:1.02};
export const EMB_COST=[0,0,150,150,300,300,600,900];export const COLS=[['#1b5fd0',0],['#1c8f5a',200],['#6a3fc0',200],['#c98a12',300],['#0f8fa8',300],['#30343f',600]];
// the rivals' coats; the first place is the player's own colour
export const PAL=['#1b5fd0','#b3261e','#1c8f5a','#c98a12','#6a3fc0','#d9d2c0','#2b2f3a','#0f8fa8','#c4551a','#8c1f4f','#5f7a1f','#2f4aa0','#7a4a24','#d06a9a','#4a8f9a','#8a8f98'];
// crowns are won, not bought: each opens after so many victories
export const CROWN=[['gold',0],['bull',1],['fire',3],['ice',6],['storm',10],['moon',15]];export const crownAt=w=>CROWN.filter(c=>c[1]<=w).map(c=>c[0]);
export const UPS=['str','hold','leap','vit'];export const upCost=l=>Math.round(60*Math.pow(1.42,l)/5)*5;export const UPMAX=12;
const LAND=['steppe','heath','frost','ember'];
const fresh=()=>({v:1,coins:0,xp:0,own:['sword'],w:'sword',emb:0,embOwn:[0,1],col:0,colOwn:[0],up:{str:0,hold:0,leap:0,vit:0},crown:'gold',seen:1,n:1,sk:0,win:0,row:0,best:0,day:'',streak:0,chest:'',q:[],set:{snd:.8,mus:.6,sens:1,inv:0,lang:'',q:-1},st:{kills:0,wins:0,plays:0,king:0}});
export const xpFor=l=>90+l*70;
export function level(x){let l=1;while(x>=xpFor(l)){x-=xpFor(l);l++}return{l,x,n:xpFor(l)}}
const Q=[['king',[60,90,130],[60,90,130]],['topple',[2,4,6],[60,90,130]],['steal',[1,2,4],[70,100,140]],['parry',[2,4,7],[60,90,130]],['win',[1,1,2],[70,110,150]],['kill',[25,45,70],[60,90,130]],['head',[3,6,10],[60,90,130]],['knelt',[2,4,6],[60,90,130]]];
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(K)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{}),set:{...f.set,...(s?.set||{})},up:{...f.up,...(s?.up||{})},st:{...f.st,...(s?.st||{})}};this.mend(f);this.roll()}
  // a half-broken save (cut write, older field types) must not lock the player out
  mend(f){const D=this.d,ok=(a,b)=>b===null||a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['set','up','st'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];D.q=D.q.filter(q=>q&&q.k&&q.n>0&&q.r>=0);if(!COLS[D.col])D.col=0;if(!(D.emb>=0&&D.emb<EMB_COST.length))D.emb=0;if(!WLEN[D.w])D.w='sword';D.own=D.own.filter(k=>WLEN[k]);if(!D.own.includes(D.w))D.own.push(D.w);if(!crownAt(D.st.wins).includes(D.crown))D.crown='gold';D.n=Math.max(1,Math.round(D.n))||1;D.sk=Math.max(0,+D.sk)||0;for(const u of UPS)D.up[u]=Math.max(0,Math.min(UPMAX,Math.round(D.up[u])))||0}
  put(){portal.set(K,JSON.stringify(this.d))}
  roll(){const t=day(),D=this.d;if(D.day!==t){D.day=t;/* a finished task that was not collected still pays */for(const q of D.q)if(!q.c&&q.p>=q.n)D.coins+=q.r;let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const pool=Q.map((_,i)=>i),q=[];for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;const k=pool.splice(h%pool.length,1)[0],lv=Math.min(2,(level(D.xp).l/5|0));q.push({k:Q[k][0],n:Q[k][1][lv],r:Q[k][2][lv],p:0,c:0})}D.q=q;this.put()}}
  get chestReady(){return this.d.chest!==day()}
  chest(){const D=this.d;if(!this.chestReady)return 0;const y=new Date();y.setDate(y.getDate()-1);D.streak=D.chest===day(y)?D.streak+1:1;D.chest=day();const c=40+Math.min(D.streak,7)*20;D.coins+=c;this.put();return c}
  quest(k,n){for(const q of this.d.q)if(q.k===k&&!q.c)q.p=Math.min(q.n,Math.floor(q.p+n))}
  claim(i){const q=this.d.q[i];if(q.c||q.p<q.n)return 0;q.c=1;this.d.coins+=q.r;this.put();return q.r}
  get badge(){return(this.chestReady?1:0)+this.d.q.filter(q=>!q.c&&q.p>=q.n).length}
  get newCrown(){return crownAt(this.d.st.wins).length>this.d.seen}
  buy(cost){if(this.d.coins<cost)return false;this.d.coins-=cost;return true}
  // the match gets harder with every win and a little easier after a run of lost ones
  arena(){const D=this.d,U=D.up,n=D.n,r=D.sk,first=n===1;return{no:n,land:LAND[(n-1)%4],first,n:30,win:first?45:60,easyP:first?.75:1,diff:first?.55:Math.min(1.9,.72+.115*r),skill:first?.1:Math.min(1,.2+.08*r),tough:first?.8:Math.min(2.2,1+.09*r),hunt:first?1.15:Math.min(2.4,1.15+.10*r),rival:first?0:Math.min(1.5,.2+.11*r),mob:r<2?1:2,mercy:r<4?1:Math.max(.45,1-(r-4)*.07),
      player:{hp:100+U.vit*9,regen:4+U.vit*.5,dmgK:1+U.str*.05,bowK:1+U.str*.02,gripK:1+U.str*.03,holdK:1+U.hold*.055,valK:1+U.leap*.075,ammo:14,weapon:D.w,crown:D.crown,emb:D.emb,valor:first?0:40}}}
  finish(cfg,win,s){const D=this.d,st=s.stats,pl=st.place,L0=level(D.xp).l,W0=D.st.wins;const coins=Math.round((win?130:pl===2?70:pl===3?50:25)+st.king*1.2+st.topples*10+st.steals*12+st.parry*3+Math.min(60,st.kills));const xp=Math.round((win?90:pl===2?55:30)+st.king*.5+st.topples*5);D.coins+=coins;D.xp+=xp;const best=st.best>D.best+.5&&D.best>0;D.best=Math.max(D.best,+st.best.toFixed(1));D.st.kills+=st.kills;D.st.plays++;D.st.king+=Math.round(st.king);D.n++;
    if(win){D.st.wins++;D.win++;D.sk=Math.min(14,D.sk+1);D.row=0}else{D.win=0;D.row++;D.sk=Math.max(0,D.sk-(pl===2?.35:D.row>1?1:.6))}
    for(const[k,v]of[['king',st.king],['topple',st.topples],['steal',st.steals],['parry',st.parry],['kill',st.kills],['head',st.head],['knelt',st.knelt],['win',win?1:0]])this.quest(k,v);this.put();const top=s.units.filter(u=>u.score>1).sort((a,b)=>b.score-a.score).slice(0,3).map(u=>({tint:u.tint,isP:u.isP?1:0,s:Math.round(u.score)}));const neu=crownAt(D.st.wins).filter(k=>!crownAt(W0).includes(k))[0]||null;return{win,pl,coins,xp,L0,L1:level(D.xp).l,lv:level(D.xp),best,st,top,neu,streak:D.win}}
}
