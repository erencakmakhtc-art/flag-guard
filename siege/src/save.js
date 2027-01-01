// Progress: crowns, rank, armoury, banner, upgrades, daily quests, and the siege that is under way.
import {portal} from './portal.js';import {nightsOf} from './waves.js';import {SPOTS} from './castle.js';import {BOONS} from './boons.js';import {castle} from './realm.js';
const K='as_siege_1';
export const WPN=[['sword',0],['falchion',250],['axe',550],['great',1100],['hammer',1800],['axe2',3000],['dawn',6000]];
export const WLEN={sword:.95,falchion:.9,axe:.72,great:1.12,hammer:.78,axe2:.72,dawn:1.02};
export const EMB_COST=[0,0,150,150,300,300,600,900];export const COLS=[['#1b5fd0',0],['#1c8f5a',200],['#6a3fc0',200],['#c98a12',300],['#0f8fa8',300],['#30343f',600]];
export const POWERS=[['titan',1],['storm',6],['legion',10]];
export const UPS=['str','vit','bow','army'];export const upCost=l=>Math.round(60*Math.pow(1.42,l)/5)*5;export const UPMAX=12;
const fresh=()=>({v:1,coins:0,xp:0,own:['sword'],w:'sword',emb:0,embOwn:[0,1],col:0,colOwn:[0],up:{str:0,vit:0,bow:0,army:0},power:'titan',battle:1,run:null,stars:{},best:0,got:[],pow:[],wday:'',day:'',streak:0,chest:'',q:[],set:{snd:.8,mus:.6,sens:1,inv:0,lang:'',q:-1},st:{kills:0,built:0,dragons:0,wins:0,plays:0},tips:{}});
export const xpFor=l=>90+l*70;
export function level(x){let l=1;while(x>=xpFor(l)){x-=xpFor(l);l++}return{l,x,n:xpFor(l)}}
const Q=[['kill',[25,40,60],[60,90,130]],['build',[4,6,9],[60,90,130]],['head',[3,5,8],[60,90,130]],['parry',[3,6,9],[60,90,130]],['night',[3,5,7],[70,110,150]],['best',[4,6,8],[60,90,130]],['dragon',[2,3,5],[90,120,160]]];
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(K)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{}),set:{...f.set,...(s?.set||{})},up:{...f.up,...(s?.up||{})},st:{...f.st,...(s?.st||{})}};this.mend(f);/* two castles now: these two lines say something new */if(this.d.duel!==1){this.d.duel=1;delete this.d.tips.goal;delete this.d.tips.calm}for(let n=1;n<this.d.battle;n++)if(!this.d.got.includes(n))this.prize(n);this.roll()}
  // a half-broken save (cut write, older field types) must not lock the player out
  mend(f){const r=this.d.run;this.d.run=null;const D=this.d,ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(k!=='run'&&!ok(D[k],f[k]))D[k]=f[k];for(const g of['set','up','st'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];D.q=D.q.filter(q=>q&&q.k&&q.n>0&&q.r>=0);if(!COLS[D.col])D.col=0;if(!(D.emb>=0&&D.emb<EMB_COST.length))D.emb=0;if(!WLEN[D.w])D.w='sword';D.own=D.own.filter(k=>WLEN[k]);if(!D.own.includes(D.w))D.own.push(D.w);if(!POWERS.some(p=>p[0]===D.power))D.power='titan';D.battle=Math.max(1,Math.round(D.battle))||1;D.pow=D.pow.filter(k=>POWERS.some(p=>p[0]===k));for(const u of UPS)D.up[u]=Math.max(0,Math.min(UPMAX,Math.round(D.up[u])))||0;
    if(r&&typeof r==='object'&&r.n===D.battle&&r.day>0&&r.day<nightsOf(r.n)&&r.gold>=0&&r.lv&&Array.isArray(r.boons)){const lv={};for(const s of SPOTS){const l=Math.round(+r.lv[s.id])||0;if(l>0)lv[s.id]=Math.min(s.cost.length,l)}D.run={n:r.n,day:Math.round(r.day),gold:Math.round(r.gold),lv,boons:r.boons.filter(b=>BOONS.includes(b)),stats:r.stats&&typeof r.stats==='object'?r.stats:{},valor:+r.valor||0}}}
  put(){portal.set(K,JSON.stringify(this.d))}
  roll(){const t=day(),D=this.d;if(D.day!==t){D.day=t;/* a finished task that was not collected still pays */for(const q of D.q)if(!q.c&&q.p>=q.n)D.coins+=q.r;const y=new Date();let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const pool=Q.map((_,i)=>i),q=[];for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;const k=pool.splice(h%pool.length,1)[0],lv=Math.min(2,(level(D.xp).l/5|0));q.push({k:Q[k][0],n:Q[k][1][lv],r:Q[k][2][lv],p:0,c:0})}D.q=q;this.put()}}
  get chestReady(){return this.d.chest!==day()}
  chest(){const D=this.d;if(!this.chestReady)return 0;const y=new Date();y.setDate(y.getDate()-1);D.streak=D.chest===day(y)?D.streak+1:1;D.chest=day();const c=40+Math.min(D.streak,7)*20;D.coins+=c;this.put();return c}
  quest(k,n,max){for(const q of this.d.q)if(q.k===k&&!q.c)q.p=max?Math.max(q.p,n):q.p+n}
  claim(i){const q=this.d.q[i];if(q.c||q.p<q.n)return 0;q.c=1;this.d.coins+=q.r;this.put();return q.r}
  get badge(){return(this.chestReady?1:0)+this.d.q.filter(q=>!q.c&&q.p>=q.n).length}
  buy(cost){if(this.d.coins<cost)return false;this.d.coins-=cost;return true}
  // every siege starts a little harder; whoever keeps losing meets a slightly weaker army
  battle(n){const D=this.d,U=D.up,r=D.run&&D.run.n===n?D.run:null;
    return{n,weather:(n-1)%3,diff:Math.max(.62,.96+Math.min(2,(n-1)*.075)-Math.min(4,D.row||0)*.07),maxAtk:Math.min(5,2+(n/2|0)),allyDmg:1+U.army*.05,allyHp:1+U.army*.06,wallK:1+U.army*.03,
      goldK:castle(n).tr==='stone'?1.3:1,gold:n>1?Math.min(1100,180+110*(n-1)):0,...(r?{day:r.day,gold:r.gold,lv:{...r.lv},boons:[...r.boons],stats:{...r.stats}}:{}),
      player:{hp:100+U.vit*9,regen:8+U.vit*.8,dmgK:1+U.str*.07,bowK:1+U.bow*.09,valK:1+(U.str+U.vit+U.bow+U.army)*.012,weapon:D.w,power:D.power,valor:r?r.valor:n===1?30:10}}}
  // the state at dawn: a siege can be left and taken up again, and a lost night be fought again
  keep(s){this.d.run={n:s.n,day:s.day,gold:s.gold,lv:{...s.lv},boons:[...s.boons],stats:{...s.stats},valor:Math.round(s.p.valor)};this.quest('night',1);this.put()}
  drop(){this.d.run=null;this.put()}
  // what a fallen castle leaves: a weapon, a power, a banner or a colour; whoever has it already gets crowns
  prize(n){const D=this.d,c=castle(n),[k,v]=c.rw;D.got.push(n);if(c.r===0){if(k==='w'&&!D.own.includes(v)){D.own.push(v);if(WPN.findIndex(w=>w[0]===v)>WPN.findIndex(w=>w[0]===D.w))D.w=v;return[k,v]}if(k==='p'&&!this.hasPow(v)){D.pow.push(v);D.power=v;return[k,v]}if(k==='e'&&!D.embOwn.includes(v)){D.embOwn.push(v);return[k,v]}if(k==='c'&&!D.colOwn.includes(v)){D.colOwn.push(v);return[k,v]}}const q=250+40*Math.min(30,n);D.coins+=q;return['$',q]}
  // the treasure castle n still holds for this player
  left(n){const D=this.d,c=castle(n),[k,v]=c.rw;return c.r||(k==='w'?D.own.includes(v):k==='p'?this.hasPow(v):k==='e'?D.embOwn.includes(v):D.colOwn.includes(v))?['$',250+40*Math.min(30,n)]:c.rw}
  hasPow(k){return this.d.pow.includes(k)||level(this.d.xp).l>=POWERS.find(p=>p[0]===k)[1]}
  get firstWin(){return this.d.wday!==day()}
  finish(cfg,win,s){const D=this.d,st=s.stats,b=D.run&&D.run.n===s.n?D.run.stats:{},df=k=>Math.max(0,(st[k]||0)-(b[k]||0));const got=[win,win&&st.deaths<=2,win&&s.fire.hp>=s.fire.mhp*.5],stars=got.filter(Boolean).length;const L0=level(D.xp).l;
    const val=f=>f('kills')*2+f('parry')*2+f('brutes')*6+f('gear')*8+f('dragon')*20+f('titan')*30+f('ladder')*4+f('tasks')*10;
    // a lost night pays for that night alone, a won siege for all of it
    const coins=Math.round(win?val(k=>st[k]||0)*.6+60+cfg.n*10+stars*20:Math.min(90,val(df)*.4)+8),xp=Math.round(win?90+cfg.n*12+stars*15+(st.kills||0)*.8:12+df('kills')*.6);const dbl=win&&D.wday!==day();if(dbl){D.wday=day()}const coinsT=coins*(dbl?2:1);D.coins+=coinsT;D.xp+=xp;/* the first time a castle falls, its treasure is yours */const prize=win&&!D.got.includes(cfg.n)?this.prize(cfg.n):null;const ch=this.chestReady?this.chest():0,tm=40+Math.min(D.streak+1,7)*20;const L1=level(D.xp).l;const best=st.kills>D.best;D.best=Math.max(D.best,st.kills);D.stars[cfg.n]=Math.max(D.stars[cfg.n]||0,stars);D.st.kills+=df('kills');D.st.built+=df('built');D.st.dragons+=df('dragon');D.st.plays++;D.row=win?0:(D.row||0)+1;if(win){D.st.wins++;D.run=null;if(cfg.n===D.battle)D.battle++;this.quest('night',1)}
    this.quest('kill',df('kills'));this.quest('build',df('built'));this.quest('head',df('head'));this.quest('parry',df('parry'));this.quest('best',st.best,1);this.quest('dragon',df('dragon'));this.put();return{win,got,n:cfg.n,prize,dbl,ch,tm,why:win?'':s.cause(),stars,coins:coinsT,xp,L0,L1,best,st,day:s.day,nights:s.nights}}
}
