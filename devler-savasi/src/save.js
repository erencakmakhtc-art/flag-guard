// Progress: coins, rank, armoury, crest, upgrades, daily quests.
import {portal} from './portal.js';
const K='gc_save_1';
// two small armies of human soldiers underfoot: ready, but switched off
export const MEN=false;
export const WPN=[['club',0],['cleaver',250],['axe',550],['mace',1100],['hammer',1800],['anchor',3000],['rune',6000]];
export const EMB_COST=[0,0,150,150,300,300,600,900];export const COLS=[['#1b5fd0',0],['#1c8f5a',200],['#6a3fc0',200],['#c98a12',300],['#0f8fa8',300],['#30343f',600]];
export const POWERS=[['rage',1],['meteor',3],['quake',6]];
export const UPS=['str','vit','thr','ally'];export const upCost=l=>Math.round(60*Math.pow(1.42,l)/5)*5;export const UPMAX=12;
const fresh=()=>({v:1,coins:0,xp:0,own:['club'],w:'club',emb:0,embOwn:[0,1],col:0,colOwn:[0],up:{str:0,vit:0,thr:0,ally:0},power:'rage',battle:1,stars:{},best:0,day:'',streak:0,chest:'',q:[],set:{snd:.8,mus:.6,sens:1,inv:0,lang:'',q:-1},st:{kills:0,wins:0,plays:0},tips:{}});
export const xpFor=l=>90+l*70;
export function level(x){let l=1;while(x>=xpFor(l)){x-=xpFor(l);l++}return{l,x,n:xpFor(l)}}
const Q=[['kill',[5,8,12],[60,90,130]],['trees',[12,20,32],[60,90,130]],['thrown',[3,5,8],[60,90,130]],['parry',[2,4,6],[60,90,130]],['win',[1,2,3],[70,110,150]],['raze',[1,2,3],[60,90,130]],['king',[1,1,2],[90,90,150]]];
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(K)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{}),set:{...f.set,...(s?.set||{})},up:{...f.up,...(s?.up||{})},st:{...f.st,...(s?.st||{})}};this.mend(f);this.roll()}
  // a half-broken save (cut write, older field types) must not lock the player out
  mend(f){const D=this.d,ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['set','up','st'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];D.q=D.q.filter(q=>q&&q.k&&q.n>0&&q.r>=0);if(!COLS[D.col])D.col=0;if(!(D.emb>=0&&D.emb<EMB_COST.length))D.emb=0;const wk=WPN.map(w=>w[0]);if(!wk.includes(D.w))D.w='club';D.own=D.own.filter(k=>wk.includes(k));if(!D.own.includes(D.w))D.own.push(D.w);if(!POWERS.some(p=>p[0]===D.power))D.power='rage';D.battle=Math.max(1,Math.round(D.battle))||1;for(const u of UPS)D.up[u]=Math.max(0,Math.min(UPMAX,Math.round(D.up[u])))||0}
  put(){portal.set(K,JSON.stringify(this.d))}
  roll(){const t=day(),D=this.d;if(D.day!==t){D.day=t;/* a finished task that was not collected still pays */for(const q of D.q)if(!q.c&&q.p>=q.n)D.coins+=q.r;const y=new Date();let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const pool=Q.map((_,i)=>i),q=[];for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;const k=pool.splice(h%pool.length,1)[0],lv=Math.min(2,(level(D.xp).l/5|0));q.push({k:Q[k][0],n:Q[k][1][lv],r:Q[k][2][lv],p:0,c:0})}D.q=q;this.put()}}
  get chestReady(){return this.d.chest!==day()}
  chest(){const D=this.d;if(!this.chestReady)return 0;const y=new Date();y.setDate(y.getDate()-1);D.streak=D.chest===day(y)?D.streak+1:1;D.chest=day();const c=40+Math.min(D.streak,7)*20;D.coins+=c;this.put();return c}
  quest(k,n,max){for(const q of this.d.q)if(q.k===k&&!q.c)q.p=max?Math.max(q.p,n):q.p+n}
  claim(i){const q=this.d.q[i];if(q.c||q.p<q.n)return 0;q.c=1;this.d.coins+=q.r;this.put();return q.r}
  get badge(){return(this.chestReady?1:0)+this.d.q.filter(q=>!q.c&&q.p>=q.n).length}
  buy(cost){if(this.d.coins<cost)return false;this.d.coins-=cost;return true}
  // battle setup grows with the campaign
  battle(n){const D=this.d,U=D.up,sk=['morning','day','sunset','storm','night','snow'][(n-1)%6],to={morning:'sunset',day:'sunset',sunset:'night',storm:'storm',night:'morning',snow:'snow'}[sk];const c=(n-1)%6;
    const f=Math.max(.62,.80+Math.min(2.8,(n-1)*.125)-Math.min(4,D.row||0)*.08);
    // men: the two small armies underfoot; g: giants of each side in all, f: of them on the field at once
    return{n,sky:sk,sky2:to,diff:f,blue:MEN?26:0,red:MEN?26+Math.min(10,n):0,gb:Math.min(14,8+(n>>1)),gr:Math.min(20,8+n),fb:Math.min(6,4+(n/5|0)),fr:Math.min(8,4+(n/3|0)),king:n>=2,maxAtk:Math.min(3,1+(n>=3)+(n>=9)),allyDmg:.68+U.ally*.05,allyHp:1+U.ally*.05,
      player:{hp:430+U.vit*40,regen:9+U.vit*1.2,dmgK:1+U.str*.07,thrK:1+U.thr*.10,valK:1+(U.str+U.vit+U.thr+U.ally)*.012,weapon:D.w,power:D.power,valor:n===1?60:10}}}
  finish(cfg,win,s){const D=this.d,st=s.gst;let stars=0;if(win){stars=1;if(st.deaths<=1)stars++;if(s.morale[0]>=40)stars++}const L0=level(D.xp).l;const coins=Math.round(st.kills*13+st.trees*.5+st.raze*12+st.parry*3+st.king*50+(win?60+cfg.n*6:20)+stars*15);const xp=Math.round(st.kills*14+st.trees*.4+st.king*40+(win?70:25));D.coins+=coins;D.xp+=xp;const L1=level(D.xp).l;const best=st.kills>D.best;D.best=Math.max(D.best,st.kills);D.stars[cfg.n]=Math.max(D.stars[cfg.n]||0,stars);D.st.kills+=st.kills;D.st.plays++;D.row=win?0:(D.row||0)+1;if(win){D.st.wins++;if(cfg.n===D.battle)D.battle++}
    for(const k of['kill','trees','thrown','parry','raze','king'])this.quest(k,k==='kill'?st.kills:st[k]);if(win)this.quest('win',1);this.put();return{left:s.gl[0],win,stars,coins,xp,L0,L1,best,st}}
}
