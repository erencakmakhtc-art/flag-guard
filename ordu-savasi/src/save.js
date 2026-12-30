// Progress: coins, rank, armoury, crest, upgrades, daily quests.
import {portal} from './portal.js';import {LANDS,HOMELAND} from './realm.js';
const K='wt_save_2',OLD='wt_save_1';
export const WPN=[['sword',0],['falchion',250],['axe',550],['great',1100],['hammer',1800],['axe2',3000],['dawn',6000]];
export const WLEN={sword:.95,falchion:.9,axe:.72,great:1.12,hammer:.78,axe2:.72,dawn:1.02};
export const EMB_COST=[0,0,150,150,300,300,600,900];export const COLS=[['#1b5fd0',0],['#1c8f5a',200],['#6a3fc0',200],['#c98a12',300],['#0f8fa8',300],['#30343f',600]];
export const UPS=['str','vit','cmd','army'];export const upCost=l=>Math.round(60*Math.pow(1.42,l)/5)*5;export const UPMAX=12;
const fresh=()=>({v:1,coins:0,xp:0,own:['sword'],w:'sword',emb:0,embOwn:[0,1],col:0,colOwn:[0],up:{str:0,vit:0,cmd:0,army:0},land:[HOMELAND],won:0,ends:0,mid:{},best:0,day:'',streak:0,chest:'',q:[],set:{snd:.8,mus:.6,sens:1,inv:0,lang:'',q:-1},st:{kills:0,wins:0,plays:0},tips:{}});
export const xpFor=l=>90+l*70;
export function level(x){let l=1;while(x>=xpFor(l)){x-=xpFor(l);l++}return{l,x,n:xpFor(l)}}
const Q=[['kill',[25,45,70],[60,90,130]],['cmd',[1,1,2],[80,110,150]],['order',[8,14,20],[60,90,130]],['parry',[3,6,9],[60,90,130]],['win',[1,2,3],[70,110,150]],['best',[4,6,8],[60,90,130]],['boss',[1,2,3],[90,110,150]]];
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(K)||'null')}catch{}this.first=!s;/* the purse, rank and arms of the version before the campaign stay; its battles do not */if(!s)try{const o=JSON.parse(portal.get(OLD)||'null');if(o)s={coins:o.coins,xp:o.xp,own:o.own,w:o.w,emb:o.emb,embOwn:o.embOwn,col:o.col,colOwn:o.colOwn,set:o.set,up:{str:o.up?.str,vit:o.up?.vit,cmd:o.up?.bow,army:o.up?.army}}}catch{}const f=fresh();this.d={...f,...(s||{}),set:{...f.set,...(s?.set||{})},up:{...f.up,...(s?.up||{})},st:{...f.st,...(s?.st||{})}};this.mend(f);this.roll()}
  // a half-broken save (cut write, older field types) must not lock the player out
  mend(f){const D=this.d,ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['set','up','st'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];D.q=D.q.filter(q=>q&&Q.some(k=>k[0]===q.k)&&q.n>0&&q.r>=0);if(!COLS[D.col])D.col=0;if(!(D.emb>=0&&D.emb<EMB_COST.length))D.emb=0;if(!WLEN[D.w])D.w='sword';D.own=D.own.filter(k=>WLEN[k]);if(!D.own.includes(D.w))D.own.push(D.w);D.land=[...new Set([HOMELAND,...D.land.filter(i=>Number.isInteger(i)&&i>=0&&i<LANDS.length)])];for(const u of UPS)D.up[u]=Math.max(0,Math.min(UPMAX,Math.round(D.up[u])))||0}
  put(){portal.set(K,JSON.stringify(this.d))}
  roll(){const t=day(),D=this.d;if(D.day!==t){D.day=t;/* a finished task that was not collected still pays */for(const q of D.q)if(!q.c&&q.p>=q.n)D.coins+=q.r;const y=new Date();let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const pool=Q.map((_,i)=>i),q=[];for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;const k=pool.splice(h%pool.length,1)[0],lv=Math.min(2,(level(D.xp).l/5|0));q.push({k:Q[k][0],n:Q[k][1][lv],r:Q[k][2][lv],p:0,c:0})}D.q=q;this.put()}}
  get chestReady(){return this.d.chest!==day()}
  chest(){const D=this.d;if(!this.chestReady)return 0;const y=new Date();y.setDate(y.getDate()-1);D.streak=D.chest===day(y)?D.streak+1:1;D.chest=day();const c=40+Math.min(D.streak,7)*20;D.coins+=c;this.put();return c}
  quest(k,n,max){for(const q of this.d.q)if(q.k===k&&!q.c)q.p=max?Math.max(q.p,n):q.p+n}
  claim(i){const q=this.d.q[i];if(q.c||q.p<q.n)return 0;q.c=1;this.d.coins+=q.r;this.put();return q.r}
  get badge(){return(this.chestReady?1:0)+this.d.q.filter(q=>!q.c&&q.p>=q.n).length}
  buy(cost){if(this.d.coins<cost)return false;this.d.coins-=cost;return true}
  // the campaign: one land for every battle won. The map is the score, and holding all of it is the end.
  get full(){return this.d.land.length>=LANDS.length}
  get battleNo(){return Math.min(this.d.land.length,LANDS.length-1)}
  has(i){return this.d.land.includes(i)}
  // lands that can be fought for now: neighbours of ours; the enemy's capital only when nothing else is left to him
  open(){const o=[];for(let i=0;i<LANDS.length;i++){if(this.has(i))continue;const L=LANDS[i];if(L.k==='capital'?this.d.land.length===LANDS.length-1:L.n.some(j=>this.has(j)))o.push(i)}return o}
  battle(i){const L=LANDS[i],n=this.battleNo;return{...campaign(n,this.d.up,this.d.w,Math.min(4,this.d.row||0),L.k==='fort'||L.k==='capital'),land:i,field:L.f,sky:L.sky,sky2:L.sky2,mid:this.mid(i)}}
  // a battle broken off by closing the page is taken up again where it stood
  mid(i){const M=this.d.mid;return M&&M.land===i&&Array.isArray(M.army)&&M.army.length===2&&M.army.every(x=>x>0&&x<9999)&&Math.abs(M.pos)<4&&M.rn>0&&Array.isArray(M.flag)&&Array.isArray(M.loss)&&M.stats?M:null}
  keepMid(land,s){this.d.mid=s?{land,t:+s.t.toFixed(1),army:s.army.map(x=>Math.round(x)),pos:s.pos,rn:s.rd.n,flag:[...s.flag],loss:[...s.loss],drg:+s.p.drg.toFixed(3),stats:{...s.stats}}:{};this.put()}
  finish(cfg,win,s){this.d.mid={};const D=this.d,st=s.stats;let stars=0;if(win){stars=1;if(s.p.hp/s.p.mhp>=.5)stars++;if(s.morale[0]>=40)stars++}const L0=level(D.xp).l;const coins=Math.round(st.kills*1.6+(win?s.morale[0]*.4:0)+st.parry*2+st.titan*15+st.cmd*40+s.loss[1]*.25+(win?110+cfg.n*16:40)+stars*15);const xp=Math.round(st.kills*2+(win?s.morale[0]*.4:0)+st.parry*3+st.titan*20+st.cmd*40+(win?150:50));D.coins+=coins;D.xp+=xp;const L1=level(D.xp).l;const best=st.kills>D.best;D.best=Math.max(D.best,st.kills);D.st.kills+=st.kills;D.st.plays++;D.row=win?0:(D.row||0)+1;let gain=-1;if(win){D.st.wins++;if(cfg.land!==undefined&&!this.has(cfg.land)){D.land.push(cfg.land);gain=cfg.land;D.won++}}
    this.quest('kill',st.kills);this.quest('cmd',st.cmd);this.quest('order',st.ord);this.quest('parry',st.parry);this.quest('best',st.best,1);this.quest('boss',st.titan);if(win)this.quest('win',1);this.put();return{left:s.left[0],felled:s.loss[1],time:s.t,win,stars,coins,xp,L0,L1,best,st,gain}}
  // a new campaign keeps rank, purse and arms
  again(){const D=this.d;D.mid={};D.land=[HOMELAND];D.won=0;D.row=0;D.ends++;this.put()}
}
// Battle n of the campaign (1..11). Both armies keep about eighty men in the field in every battle, and the fallen are replaced; what grows is the enemy's quality: harder soldiers, more big ones among them, a quicker commander, more riders sent for you, more giants on both sides, and from the third battle a dragon of his own.
export function campaign(n,U,w='sword',row=0,strong=false){const gi=n<4?1:n<8?2:3,f=80;
  return{n,strong,diff:Math.max(.7,1.0+(n-1)*.057-row*.08),men:400,menR:Math.round(395+n*8-row*15),blue:f,red:f,gi:[gi,gi],gi0:n<8?1:2,giT:0,guard:8,guardR:strong?10:6,brR:.03+n*.004,maxAtk:Math.min(5,2+(n/3|0)),raid:n<2?55:42,drag:n<3?0:230-n*8,allyDmg:1+U.army*.025,allyHp:1+U.army*.025,player:{hp:160+U.vit*14,regen:6+U.vit*.8,dmgK:1+U.str*.07,ordK:1+U.cmd*.06,weapon:w}}}
