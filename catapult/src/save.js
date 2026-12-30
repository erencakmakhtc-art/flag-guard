// Progress: gold, the six purchases, the state of the walls, challenges, settings.
import {portal} from './portal.js';import {UP} from './sim.js';
const K='as_catapult_1';export const UPS=['cata','helm','armor','wings','rocket','purse'];
const fresh=()=>({v:1,gold:0,up:{cata:0,helm:0,armor:0,wings:0,rocket:0,purse:0},dmg:[0,0,0,0,0,0],best:0,fl:0,time:0,q:[],qn:0,avg:90,won:0,ng:0,wfl:0,long:0,bestL:0,tips:{},set:{snd:.8,mus:.6,lang:'',q:-1},st:{man:0,stones:0,combo:0}});
// [kind, first amount, growth, whether it counts within one flight only, which land it needs]
const QS=[['dist',0,0,1,0],['man',20,1.35,0,0],['giant',3,1.4,0,0],['build',10,1.35,0,0],['balloon',2,1.4,0,0],['coin',15,1.35,0,0],['keg',2,1.45,0,0],['dragon',1,1.35,0,1],['perfect',2,1.3,0,0],['combo',10,1.18,1,0],['tent',6,1.35,0,0],['skip',2,1.4,0,2]];
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(K)||'null')}catch{}this.first=!s;const f=fresh();const D=this.d={...f,...(s||{}),up:{...f.up,...(s?.up||{})},set:{...f.set,...(s?.set||{})},st:{...f.st,...(s?.st||{})}};
    // a half-broken save must not lock the player out
    const ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['up','set','st'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];for(const u of UPS)D.up[u]=Math.max(0,Math.min(UP[u].max,Math.round(D.up[u])));D.dmg=[0,1,2,3,4,5].map(i=>Math.max(0,Math.min(1,+D.dmg[i]||0)));D.q=D.q.filter(q=>q&&QS.some(x=>x[0]===q.k)&&q.n>0&&q.p>=0).slice(0,3);D.gold=Math.max(0,Math.round(D.gold));this.fill()}
  put(){portal.set(K,JSON.stringify(this.d))}
  // three challenges at a time; each new one of a kind asks for a little more
  fill(){const D=this.d,land=[520,1320,2400,3750,5300].filter(x=>D.best>x).length;while(D.q.length<3){const have=D.q.map(q=>q.k),pool=QS.filter(q=>!have.includes(q[0])&&q[4]<=land&&q[0]!==D.lastq);const first=['build','tent','man','balloon'];const q=D.qn<3?QS.find(x=>x[0]===first.filter(k=>!have.includes(k))[0]):pool[Math.floor(Math.random()*pool.length)];const lv=Math.min(9,D.qn/5|0);let n;if(q[0]==='dist'){const b=Math.max(300,D.best);n=Math.round(b*1.12/50)*50;if(D.won===0&&b>5200)n=5000}else n=Math.round(q[1]*q[2]**lv);D.q.push({k:q[0],n,p:0,r:Math.round((30+D.avg*.30)/10)*10,one:q[3]});D.qn++}}
  // the counts of one flight go into the challenges; returns those that were met
  feed(c,d,combo,perfect){const D=this.d,b=(c.tower||0)+['watch','house','mill','barn','church','arch','wall','pal','crates','logs','bales','statue','ship','ice','snow','icewall','black','dwall'].reduce((a,k)=>a+(k==='tower'?0:c['b_'+k]||0),0);const v={dist:d,man:c.man,giant:c.giant,build:c.build||b,balloon:c.balloon,coin:c.coin,keg:c.keg,dragon:c.dragon,perfect:perfect?1:0,combo,tent:c.tent,skip:c.skip};const met=[];for(const q of D.q){const a=v[q.k]||0;q.p=q.one?Math.max(q.p,a):q.p+a;if(q.p>=q.n){q.p=q.n;met.push(q)}}return met}
  cost(u){const n=this.d.up[u];return n>=UP[u].max?Infinity:UP[u].cost(n)}
  buy(u){const c=this.cost(u),D=this.d;if(D.gold<c)return false;D.gold-=c;D.up[u]++;this.put();return true}
  get can(){return UPS.some(u=>this.d.gold>=this.cost(u))}
  // the end of a flight: what it earned, how far it went, what the walls have left
  land(s,time){const D=this.d,d=Math.round(s.over?.d??s.max),L=D.long;const base=15+Math.round(d*.12*s.pu),g=Math.round(s.gold)+base;const old=L?D.bestL:D.best,rec=d>old&&D.fl>0;if(L)D.bestL=Math.max(D.bestL,d);else{D.best=Math.max(D.best,d);for(const w of s.walls)D.dmg[w.i]=Math.max(D.dmg[w.i],w.done?1:Math.min(.985,1-Math.max(0,w.hp)/w.max))}D.fl++;D.wfl++;D.time+=time;D.avg=Math.round(D.avg*.6+g*.4);D.gold+=g;D.st.man+=s.cnt.man;D.st.stones+=s.cnt.blocks;D.st.combo=Math.max(D.st.combo,s.best);const met=this.feed(s.cnt,d,s.best,s.q===3);let qg=0;for(const q of met){qg+=q.r;D.lastq=q.k}D.gold+=qg;const shown=D.q.map(q=>({...q}));D.q=D.q.filter(q=>!met.includes(q));this.fill();const win=!!s.win&&!L;const r={d,g,qg,old,rec,best:L?D.bestL:D.best,cnt:s.cnt,combo:s.best,met:met.map(q=>({...q})),q:shown,win,wall:s.lastWall||null,flights:D.wfl};if(win){D.won++}this.put();return r}
  // after the castle fell
  harder(){const D=this.d;D.ng++;D.dmg=[0,0,0,0,0,0];D.long=0;D.wfl=0;D.best=0;this.put()}
  distance(on){this.d.long=on?1:0;this.put()}
  flight(){const D=this.d;return{up:{...D.up},dmg:D.long?[1,1,1,1,1,1]:[...D.dmg],ng:D.ng,best:D.long?D.bestL:D.best,cs:1.15+.06*D.up.cata,look:look(D.up),rate:3.1}}
}
export const look=u=>({helm:u.helm>=9?3:u.helm>=5?2:u.helm>=2?1:0,wing:u.wings>=7?3:u.wings>=4?2:u.wings>=1?1:0,rocket:u.rocket>0?1:0});
