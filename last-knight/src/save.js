// Progress: coins, rank, armoury, banner, upgrades, daily quests.
import {portal} from './portal.js';
const K='lk_save_1';
export const WPN=[['sword',0],['falchion',250],['axe',550],['great',1100],['hammer',1800],['axe2',3000],['dawn',6000]];
export const WLEN={sword:.95,falchion:.9,axe:.72,great:1.12,hammer:.78,axe2:.72,dawn:1.02};
export const EMB_COST=[0,0,150,150,300,300,600,900];export const COLS=[['#1b5fd0',0],['#1c8f5a',200],['#6a3fc0',200],['#c98a12',300],['#0f8fa8',300],['#30343f',600]];
// the rivals' coats; the first place is the player's own colour
export const PAL=['#1b5fd0','#b3261e','#1c8f5a','#c98a12','#6a3fc0','#d9d2c0','#2b2f3a','#0f8fa8','#c4551a','#8c1f4f','#5f7a1f','#2f4aa0','#7a4a24','#d06a9a','#4a8f9a','#8a8f98'];
export const POWERS=[['titan',1],['quake',3],['storm',5]];
// gifts of the match, in the order the ranks open them: seven from the start, one more with every rank
export const GIFTS=['flame','bolt','frost','leech','heart','swift','twin','whirl','thorn','iron','slam','rage','life'];export const giftAt=i=>Math.max(1,i-5);export const giftPool=l=>GIFTS.filter((_,i)=>giftAt(i)<=l);
export const UPS=['str','vit','bow','luck'];export const upCost=l=>Math.round(60*Math.pow(1.42,l)/5)*5;export const UPMAX=12;
const fresh=()=>({v:1,coins:0,xp:0,own:['sword'],w:'sword',emb:0,embOwn:[0,1],col:0,colOwn:[0],up:{str:0,vit:0,bow:0,luck:0},power:'titan',n:1,sk:0,win:0,row:0,top:0,best:0,grudge:null,day:'',streak:0,chest:'',q:[],set:{snd:.8,mus:.6,sens:1,inv:0,lang:'',q:-1},st:{kills:0,wins:0,plays:0},tips:{}});
export const xpFor=l=>90+l*70;
export function level(x){let l=1;while(x>=xpFor(l)){x-=xpFor(l);l++}return{l,x,n:xpFor(l)}}
const Q=[['kill',[15,25,40],[60,90,130]],['top',[1,2,3],[60,90,130]],['head',[2,4,6],[60,90,130]],['parry',[3,5,8],[60,90,130]],['win',[1,1,2],[70,110,150]],['off',[1,3,5],[60,90,130]],['trap',[1,3,5],[60,90,130]],['chest',[4,7,10],[60,90,130]]];
// what is different today: one twist to a match
export const TWIST=[null,null,'axe','gold','giants','keg','quake','spikes','archers','hatch'];
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(K)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{}),set:{...f.set,...(s?.set||{})},up:{...f.up,...(s?.up||{})},st:{...f.st,...(s?.st||{})}};this.mend(f);/* the fight asks more of him since the second rules: ranks won under the old ones start lower */if(this.d.fv!==2){this.d.fv=2;this.d.sk=Math.min(this.d.sk,1)}this.roll()}
  // a half-broken save (cut write, older field types) must not lock the player out
  mend(f){const D=this.d,ok=(a,b)=>b===null||a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['set','up','st'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];D.q=D.q.filter(q=>q&&q.k&&q.n>0&&q.r>=0);if(!COLS[D.col])D.col=0;if(!(D.emb>=0&&D.emb<EMB_COST.length))D.emb=0;if(!WLEN[D.w])D.w='sword';D.own=D.own.filter(k=>WLEN[k]);if(!D.own.includes(D.w))D.own.push(D.w);if(!POWERS.some(p=>p[0]===D.power))D.power='titan';D.n=Math.max(1,Math.round(D.n))||1;D.sk=Math.max(0,+D.sk)||0;if(D.grudge&&!(D.grudge.tint>=0&&D.grudge.kind>=0&&D.grudge.kind<4))D.grudge=null;for(const u of UPS)D.up[u]=Math.max(0,Math.min(UPMAX,Math.round(D.up[u])))||0}
  put(){portal.set(K,JSON.stringify(this.d))}
  roll(){const t=day(),D=this.d;if(D.day!==t){D.day=t;/* a finished task that was not collected still pays */for(const q of D.q)if(!q.c&&q.p>=q.n)D.coins+=q.r;const y=new Date();let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const pool=Q.map((_,i)=>i),q=[];for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;const k=pool.splice(h%pool.length,1)[0],lv=Math.min(2,(level(D.xp).l/5|0));q.push({k:Q[k][0],n:Q[k][1][lv],r:Q[k][2][lv],p:0,c:0})}D.q=q;this.put()}}
  get chestReady(){return this.d.chest!==day()}
  chest(){const D=this.d;if(!this.chestReady)return 0;const y=new Date();y.setDate(y.getDate()-1);D.streak=D.chest===day(y)?D.streak+1:1;D.chest=day();const c=40+Math.min(D.streak,7)*20;D.coins+=c;this.put();return c}
  quest(k,n,max){for(const q of this.d.q)if(q.k===k&&!q.c)q.p=max?Math.max(q.p,n):q.p+n}
  claim(i){const q=this.d.q[i];if(q.c||q.p<q.n)return 0;q.c=1;this.d.coins+=q.r;this.put();return q.r}
  get badge(){return(this.chestReady?1:0)+this.d.q.filter(q=>!q.c&&q.p>=q.n).length}
  buy(cost){if(this.d.coins<cost)return false;this.d.coins-=cost;return true}
  // the match gets harder with every win and a little easier after a run of early falls
  arena(){const D=this.d,U=D.up,n=D.n,sky=['morning','day','sunset','snow','storm','night'][(n-1)%6],to={morning:'sunset',day:'sunset',sunset:'night',storm:'storm',night:'morning',snow:'snow'}[sky],r=D.sk;const tw=n<3?null:TWIST[(n*7+3)%TWIST.length]||(n%3===0?'gold':null);
    return{n,sky,sky2:to,twist:tw,first:n===1,diff:Math.min(2.4,.80+.15*r),skill:Math.min(1,.18+.08*r),maxAtk:r<2?2:r<6?3:4,close:n===1?2:3,grudge:D.grudge,
      player:{hp:100+U.vit*7,regen:3+U.vit*.5,dmgK:1+U.str*.055,bowK:1+U.bow*.07,ammo:8+U.bow,luck:U.luck,valK:1+(U.str+U.vit+U.bow+U.luck)*.01,weapon:D.w,power:D.power,emb:D.emb,boons:giftPool(level(D.xp).l),valor:n===1?45:0}}}
  finish(cfg,win,s){const D=this.d,st=s.stats,pl=win?1:st.place,L0=level(D.xp).l;const coins=Math.round((win?150:Math.max(6,(80-pl)*.9))+st.kills*3+(st.champ||0)*15+(st.off+st.trap)*5+st.chests*3+st.parry*2+(st.grudge?60:0));const xp=Math.round((win?90:Math.max(8,(80-pl)*.7))+st.kills*3+st.chests*2);D.coins+=coins;D.xp+=xp;const L1=level(D.xp).l;const best=st.kills>D.best,topn=!D.top||pl<D.top;D.best=Math.max(D.best,st.kills);D.top=D.top?Math.min(D.top,pl):pl;D.st.kills+=st.kills;D.st.plays++;D.n++;
    if(win){D.st.wins++;D.win++;D.sk=Math.min(12,D.sk+1);D.row=0;D.grudge=null}else{D.win=0;D.row++;D.sk=Math.max(0,D.sk+(pl<=5?.25:pl>=42?-.45:-.1));/* the one who struck you down comes back next time with your mark on his head */if(s.killer&&s.killer.tint!==undefined)D.grudge={tint:s.killer.tint,kind:s.killer.kind};else if(st.grudge)D.grudge=null}
    this.quest('kill',st.kills);this.quest('head',st.head);this.quest('parry',st.parry);this.quest('off',st.off);this.quest('trap',st.trap);this.quest('chest',st.chests);if(pl<=5)this.quest('top',1);if(win)this.quest('win',1);this.put();return{win,pl,coins,xp,L0,L1,got:Object.entries(s.p.b).filter(e=>e[1]).map(e=>e[0]),neu:GIFTS.filter((_,i)=>giftAt(i)>L0&&giftAt(i)<=L1),lv:level(D.xp),best,topn,st,streak:D.win,by:s.killer}}
}
