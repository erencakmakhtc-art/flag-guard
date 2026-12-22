// Progress: coins, rank, armoury, banner, upgrades, daily quests.
import {portal} from './portal.js';
const K='ft_save_1';
export const WPN=[['sword',0],['falchion',250],['axe',550],['great',1100],['hammer',1800],['axe2',3000],['dawn',6000]];
export const WLEN={sword:.95,falchion:.9,axe:.72,great:1.12,hammer:.78,axe2:.72,dawn:1.02};
export const EMB_COST=[0,0,150,150,300,300,600,900];export const COLS=[['#1b5fd0',0],['#1c8f5a',200],['#6a3fc0',200],['#c98a12',300],['#0f8fa8',300],['#30343f',600]];
export const POWERS=[['titan',1],['storm',4],['legion',7]];
export const UPS=['str','vit','bow','army'];export const upCost=l=>Math.round(60*Math.pow(1.42,l)/5)*5;export const UPMAX=12;
const fresh=()=>({v:1,coins:0,xp:0,own:['sword'],w:'sword',emb:0,embOwn:[0,1],col:0,colOwn:[0],up:{str:0,vit:0,bow:0,army:0},power:'titan',battle:1,stars:{},best:0,day:'',streak:0,chest:'',q:[],set:{snd:.8,mus:.6,sens:1,inv:0,lang:'',q:-1},st:{kills:0,caps:0,wins:0,plays:0},tips:{}});
export const xpFor=l=>90+l*70;
export function level(x){let l=1;while(x>=xpFor(l)){x-=xpFor(l);l++}return{l,x,n:xpFor(l)}}
const Q=[['kill',[25,40,60],[60,90,130]],['cap',[4,6,9],[60,90,130]],['head',[3,5,8],[60,90,130]],['parry',[3,6,9],[60,90,130]],['win',[1,2,3],[70,110,150]],['best',[4,6,8],[60,90,130]],['boss',[1,1,2],[90,90,150]]];
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(K)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{}),set:{...f.set,...(s?.set||{})},up:{...f.up,...(s?.up||{})},st:{...f.st,...(s?.st||{})}};this.mend(f);this.roll()}
  // a half-broken save (cut write, older field types) must not lock the player out
  mend(f){const D=this.d,ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['set','up','st'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];D.q=D.q.filter(q=>q&&q.k&&q.n>0&&q.r>=0);if(!COLS[D.col])D.col=0;if(!(D.emb>=0&&D.emb<EMB_COST.length))D.emb=0;if(!WLEN[D.w])D.w='sword';D.own=D.own.filter(k=>WLEN[k]);if(!D.own.includes(D.w))D.own.push(D.w);if(!POWERS.some(p=>p[0]===D.power))D.power='titan';D.battle=Math.max(1,Math.round(D.battle))||1;for(const u of UPS)D.up[u]=Math.max(0,Math.min(UPMAX,Math.round(D.up[u])))||0}
  put(){portal.set(K,JSON.stringify(this.d))}
  roll(){const t=day(),D=this.d;if(D.day!==t){D.day=t;/* a finished task that was not collected still pays */for(const q of D.q)if(!q.c&&q.p>=q.n)D.coins+=q.r;const y=new Date();let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const pool=Q.map((_,i)=>i),q=[];for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;const k=pool.splice(h%pool.length,1)[0],lv=Math.min(2,(level(D.xp).l/5|0));q.push({k:Q[k][0],n:Q[k][1][lv],r:Q[k][2][lv],p:0,c:0})}D.q=q;this.put()}}
  get chestReady(){return this.d.chest!==day()}
  chest(){const D=this.d;if(!this.chestReady)return 0;const y=new Date();y.setDate(y.getDate()-1);D.streak=D.chest===day(y)?D.streak+1:1;D.chest=day();const c=40+Math.min(D.streak,7)*20;D.coins+=c;this.put();return c}
  quest(k,n,max){for(const q of this.d.q)if(q.k===k&&!q.c)q.p=max?Math.max(q.p,n):q.p+n}
  claim(i){const q=this.d.q[i];if(q.c||q.p<q.n)return 0;q.c=1;this.d.coins+=q.r;this.put();return q.r}
  get badge(){return(this.chestReady?1:0)+this.d.q.filter(q=>!q.c&&q.p>=q.n).length}
  buy(cost){if(this.d.coins<cost)return false;this.d.coins-=cost;return true}
  // battle setup grows with the campaign
  battle(n){const D=this.d,U=D.up,sk=['morning','day','sunset','storm','night','snow'][(n-1)%6],to={morning:'sunset',day:'sunset',sunset:'night',storm:'storm',night:'morning',snow:'snow'}[sk];const c=(n-1)%6;const own=n<3?[-1,-1,0,1,0,1]:n%4===0?[1,1,0,1,0,1]:n%4===2?[1,-1,0,1,0,1]:[-1,-1,0,1,0,1];
    return{n,sky:sk,sky2:to,diff:Math.max(.62,.93+Math.min(2.6,(n-1)*.105)-Math.min(4,D.row||0)*.09),blue:44+U.army,red:Math.min(60,43+n),maxAtk:Math.min(6,3+(n/3|0)),gar:Math.min(6,4+(n/4|0)),titan:n>=2,allyDmg:.86+U.army*.035,allyHp:.92+U.army*.03,owners:own,
      player:{hp:100+U.vit*9,regen:7+U.vit*.8,dmgK:1+U.str*.07,bowK:1+U.bow*.09,valK:1+(U.str+U.vit+U.bow+U.army)*.012,weapon:D.w,power:D.power,valor:n===1?70:10}}}
  finish(cfg,win,s){const D=this.d,st=s.stats;let stars=0;if(win){stars=1;if(st.deaths<=1)stars++;if(s.morale[0]>=40)stars++}const L0=level(D.xp).l;const coins=Math.round((st.kills*2+st.caps*12+st.parry*2+st.brutes*8+st.titan*50+(win?60+cfg.n*6:20)+stars*15));const xp=Math.round(st.kills*3+st.caps*14+st.parry*3+st.titan*40+(win?70:25));D.coins+=coins;D.xp+=xp;const L1=level(D.xp).l;const best=st.kills>D.best;D.best=Math.max(D.best,st.kills);D.stars[cfg.n]=Math.max(D.stars[cfg.n]||0,stars);D.st.kills+=st.kills;D.st.caps+=st.caps;D.st.plays++;D.row=win?0:(D.row||0)+1;if(win){D.st.wins++;if(cfg.n===D.battle)D.battle++}
    this.quest('kill',st.kills);this.quest('cap',st.caps);this.quest('head',st.head);this.quest('parry',st.parry);this.quest('best',st.best,1);this.quest('boss',st.titan);if(win)this.quest('win',1);this.put();return{win,stars,coins,xp,L0,L1,best,st}}
}
