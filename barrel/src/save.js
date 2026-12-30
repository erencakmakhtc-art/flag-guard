// Progress: coins, disguises, stars of every event, daily chest and quests.
import {portal} from './portal.js';import {KINDS,ORDER} from './data.js';import {rng} from './terrain.js';
const K='br_save_1';export const PLACE_ORDER=['market','farm','garden','feast','winter'];
export const PER=4,NEED=[0,5,12,20,29]; // events in a place, stars that open it
const BASE={market:['barrel','crate','hay','pumpkin','sack','basket','pot','hen','barrow'],farm:['hay','pumpkin','barrel','sack','sheep','scarecrow','beehive','hen','barrow'],garden:['topball','topcone','statue','beehive','crate','basket','pot','barrow'],feast:['barrel','crate','cauldron','chest','armour','cake','pot','basket'],winter:['snowman','gift','barrel','crate','sack','hay','dummy']};
const MEN=[['spear','sword'],['spear','sword','spear'],['captain','spear','sword'],['captain','spear','sword','spear']];
// event n (0..19): the four of a place get harder one after another
export function event(n,D,re=0){const p=Math.floor(n/PER)%PLACE_ORDER.length,i=n%PER,place=PLACE_ORDER[p],lv=Math.min(6,1+Math.floor(p*.8)+i);const first=n===0;const men=MEN[i].slice();if(p>=2&&i>=2)men.push('sword');
  return{n,place,seed:11+n*17+re*101,men,level:lv,hide:first?80:[95,105,115,125][i],seek:first?95:[100,105,110,115][i],rivals:7,night:place==='feast',pool:BASE[place],kinds:D.own.slice(),goal:{catch:[3,4,4,5][i],score:Math.round((first?420:[650,800,950,1100][i]+p*60)/10)*10},gap:first?13:Math.max(9,15-lv),breath:first?4.2:Math.max(2.7,3.6-lv*.14),rest:Math.max(8,14-lv),me:['sword','spear','sword','sword'][i],first}}
const fresh=()=>({v:1,coins:0,own:ORDER.filter(k=>!KINDS[k].cost),k:'barrel',ev:0,st:[],bs:[],tl:0,ts:0,day:'',streak:0,chest:'',q:[],n:0,set:{snd:.8,mus:.55,sens:1,lang:'',q:-1}});
const Q=[['calm',[3,5,8],[60,90,130]],['purse',[3,5,8],[60,90,130]],['taunt',[8,12,18],[60,90,130]],['catch',[5,8,12],[60,90,130]],['surv',[1,2,3],[70,100,140]],['bowl',[2,4,6],[60,90,130]],['squeeze',[1,2,3],[60,90,130]],['star',[2,3,4],[70,100,140]]];
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(K)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{}),set:{...f.set,...(s?.set||{})}};this.mend(f);this.roll()}
  // a half-broken save must not lock the player out
  mend(f){const D=this.d,ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const k in f.set)if(!ok(D.set[k],f.set[k]))D.set[k]=f.set[k];D.own=[...new Set([...f.own,...D.own.filter(k=>KINDS[k])])];if(!D.own.includes(D.k))D.k='barrel';D.q=D.q.filter(q=>q&&q.k&&q.n>0&&q.r>=0);D.coins=Math.max(0,Math.round(D.coins));D.ev=Math.max(0,Math.min(PLACE_ORDER.length*PER-1,Math.round(D.ev)));D.st=D.st.map(v=>v&7||0);D.bs=D.bs.map(v=>+v||0)}
  put(){portal.set(K,JSON.stringify(this.d))}
  wipe(){const s=this.d.set;this.d={...fresh(),set:s,tl:1,ts:1};this.roll();this.put()}
  count(b){let n=0;for(;b;b>>=1)n+=b&1;return n}
  get stars(){return this.d.st.reduce((a,b)=>a+this.count(b||0),0)}
  open(p){return this.stars>=NEED[p]}
  can(n){const p=n/PER|0;return this.open(p)&&(n%PER===0||(this.d.st[n-1]||0)>0||(this.d.bs[n-1]||0)>0)}
  roll(){const t=day(),D=this.d;if(D.day!==t){D.day=t;/* a finished task that was not collected still pays */for(const q of D.q)if(!q.c&&q.p>=q.n)D.coins+=q.r;let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const R=rng(h),pool=Q.map((_,i)=>i);D.q=[];for(let i=0;i<3;i++){const k=pool.splice(R()*pool.length|0,1)[0],lv=Math.min(2,this.stars/14|0);D.q.push({k:Q[k][0],n:Q[k][1][lv],r:Q[k][2][lv],p:0,c:0})}this.put()}}
  get chestReady(){return this.d.chest!==day()}
  chest(){const D=this.d;if(!this.chestReady)return 0;const y=new Date();y.setDate(y.getDate()-1);D.streak=D.chest===day(y)?D.streak+1:1;D.chest=day();const c=40+Math.min(D.streak,7)*20;D.coins+=c;this.put();return c}
  quest(k,n){if(n>0)for(const q of this.d.q)if(q.k===k&&!q.c)q.p+=n}
  claim(i){const q=this.d.q[i];if(!q||q.c||q.p<q.n)return 0;q.c=1;this.d.coins+=q.r;this.put();return q.r}
  get badge(){return(this.chestReady?1:0)+this.d.q.filter(q=>!q.c&&q.p>=q.n).length}
  // something in the shop can be had
  get afford(){return ORDER.some(k=>!this.d.own.includes(k)&&KINDS[k].cost<=this.d.coins)}
  buy(k){const D=this.d,c=KINDS[k].cost;if(D.own.includes(k)||D.coins<c)return false;D.coins-=c;D.own.push(k);D.k=k;this.put();return true}
  finish(ev,s){const D=this.d,me=s.old.find(h=>h.me),T=s.table(),pl=T.findIndex(r=>r.me)+1,score=Math.round(me.score),surv=!!me.sv,got=s.got;let b=(surv?1:0)|(got>=ev.goal.catch?2:0)|(score>=ev.goal.score?4:0);const was=D.st[ev.n]||0,now=was|b,fresh=this.count(now)-this.count(was);D.st[ev.n]=now;const best=score>(D.bs[ev.n]||0);D.bs[ev.n]=Math.max(D.bs[ev.n]||0,score,1);D.n++;
    const coins=Math.round(20+score*.08+got*6+(surv?25:0)+fresh*25+(pl===1?30:pl<=3?12:0));D.coins+=coins;this.quest('calm',me.calm||0);this.quest('purse',me.purses||0);this.quest('taunt',me.taunts||0);this.quest('catch',got);this.quest('surv',surv?1:0);this.quest('bowl',me.bowls||0);this.quest('squeeze',me.squeezes||0);this.quest('star',fresh);if(ev.n+1<PLACE_ORDER.length*PER&&this.can(ev.n+1))D.ev=ev.n+1;this.put();return{b,now,was,fresh,coins,score,pl,surv,got,best,T,ev}}
}
