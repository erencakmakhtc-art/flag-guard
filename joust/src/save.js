// What is kept between visits: settings, what has been won and bought, the tasks of the day, how strong the next rivals are.
import {portal} from './portal.js';import {CUP,PLACES,FREE,PRICE,UPMAX,cost,cup} from './cup.js';import {fansOf,SHARE,levelOf} from './fame.js';import {CARDS,IDS,deal} from './cards.js';import {MOUNT,MPRICE} from './mounts.js';import {COAT,own} from './view.js';
const KEY='as_joust_1';
const fresh=()=>({v:5,em:0,coat:0,sword:0,helm:0,mount:'chicken',mc:{},have:{l:[...FREE.l],h:[...FREE.h],c:[...FREE.c],m:['chicken'],x:{}},open:1,cur:0,star:CUP.map(()=>0),ad:0,tips:0,tip2:0,tipm:[],co:0,fans:0,cards:{},offer:[],owed:0,gold:0,gon:0,up:[0,0,0,0,0],day:'',q:[],egg:'',run:0,st:{plays:0,wins:0,kills:0,hold:0,steal:0,best:0},set:{snd:.8,mus:.6,sens:1,fov:78,inv:0,view:1,lang:'',q:-1}});
// the tasks of a day: what to do, how often (easy, middle, hard), what it pays
const TASK=[['kills',[40,70,120]],['hold',[90,150,240]],['steal',[6,10,16]],['win',[1,2,3]],['corn',[3,5,7]],['fly',[15,25,40]],['star',[2,3,4]]],PAY=[60,90,130];
const key=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export const EGG=[50,70,90,110,130,160,300];
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(KEY)||'null')}catch{}if(typeof s!=='object')s=null;this.first=!s;/* the earlier games of this name had other matches: only the settings stay */if(s&&s.v===3){s.star=(Array.isArray(s.medal)?s.medal:[]).map(m=>m?1:0);s.co=60*(s.st?.wins|0);delete s.medal}else if(s&&s.v!==4&&s.v!==5)s={set:s.set,auto:s.auto,sc:s.sc,scq:s.scq,em:s.em};/* before the road of fame there were twelve matches and levels: everything he has won there counts, and the cards he would have had wait for him */const old=s&&s.v!==5;if(old){const o=Math.max(1,Math.min(PLACES,s.open|0)),st=Array.isArray(s.star)?s.star:[];s.star=CUP.map((_,i)=>i<o-1?Math.max(1,st[i]|0):st[i]|0);s.fans=s.star.reduce((a,b,i)=>a+Math.round(fansOf(i)*(SHARE[Math.min(3,b)]||0)),0)+Math.min(900,s.xp|0);s.owed=Math.min(12,s.star.filter(q=>q>0).length);delete s.xp}const f=fresh();this.d={...f,...(s||{}),v:5};const D=this.d;for(const g of['st','set','have'])D[g]={...f[g],...(s?.[g]&&typeof s[g]==='object'?s[g]:{})};
    // a half-broken save must not lock anybody out
    const ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));if(D.have&&Array.isArray(s?.have?.x))D.have.x={};for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['st','set','have'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];
    const I=(v,a,b)=>Math.max(a,Math.min(b,v|0)),H=D.have;for(const[k,n]of[['l',8],['h',4],['c',10]])H[k]=[...Array(n).keys()].filter(i=>FREE[k].includes(i)||H[k].includes(i));D.star=CUP.map((_,i)=>I(D.star[i],0,3));H.m=MOUNT.filter(k=>k==='chicken'||H.m.includes(k));{const X={};for(const k of MOUNT)if(k!=='chicken')X[k]=[...Array(COAT[k].length-own(k)).keys()].filter(i=>!i||Array.isArray(H.x[k])&&H.x[k].includes(i));H.x=X;const C={};for(const k of MOUNT)if(X[k])C[k]=X[k].includes(D.mc[k])?D.mc[k]:0;D.mc=C;const K={};for(const k of IDS){const n=I(D.cards[k],0,CARDS[k][1]);if(n)K[k]=n}D.cards=K}/* whatever lies behind him on the road is his */for(let i=0;i<PLACES;i++)if(D.star[i]>0)this.give(CUP[i].win,1);if(!H.m.includes(D.mount))D.mount='chicken';D.tipm=D.tipm.filter(k=>MOUNT.includes(k));D.owed=I(D.owed,0,40);D.offer=D.offer.filter(k=>CARDS[k]&&(D.cards[k]|0)<CARDS[k][1]).slice(0,3);D.fans=I(D.fans,0,2e9);D.up=f.up.map((_,i)=>I(D.up[i],0,UPMAX));D.co=I(D.co,0,9999999);D.run=I(D.run,0,9999);D.tip2=I(D.tip2,0,7);D.gold=D.gold?1:0;D.q=D.q.filter(q=>q&&TASK[q.k]&&q.n>0&&q.r>=0&&q.p>=0);D.open=I(D.open,1,999);D.cur=I(D.cur,0,D.open-1);D.em=I(D.em,0,7);if(!H.l.includes(D.sword))D.sword=0;if(!H.h.includes(D.helm))D.helm=0;if(!H.c.includes(D.coat))D.coat=0;/* a number outside its range would break the picture or the sound */const F=(o,k,a,b)=>o[k]=Math.max(a,Math.min(b,o[k])),T=D.set;F(T,'snd',0,1);F(T,'mus',0,1);F(T,'sens',.2,3);F(T,'fov',60,100);T.q=I(T.q,-1,2);T.view=T.view===2?2:1;T.inv=T.inv?1:0;F(D,'ad',-.36,.24);if(D.auto!==undefined)D.auto=I(D.auto,0,2);this.roll()}
  put(){portal.set(KEY,JSON.stringify(this.d))}
  // a new day brings three new tasks; the hundredth player of the day gets the same three
  roll(){const D=this.d,t=key();if(D.day===t&&D.q.length===3)return;D.day=t;let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const L=levelOf(D.fans).l,g=L<2?0:L<5?1:2,pool=TASK.map((_,i)=>i);D.q=[];while(D.q.length<3){h=(h*1103515245+12345)>>>0;const k=pool.splice((h>>>8)%pool.length,1)[0];D.q.push({k,n:TASK[k][1][g],r:PAY[g],p:0})}this.put()}
  get eggReady(){return this.d.egg!==key()}
  // the golden egg of the day: every day in a row it holds more, the seventh is the big one
  egg(){const D=this.d;if(!this.eggReady)return 0;const y=new Date();y.setDate(y.getDate()-1);D.run=D.egg===key(y)?D.run+1:1;D.egg=key();const c=EGG[(D.run-1)%7];D.co+=c;this.put();return c}
  // the day of the row that the next egg belongs to, 0..6
  get eggDay(){const D=this.d,y=new Date();if(!this.eggReady)return(D.run-1)%7;y.setDate(y.getDate()-1);return D.egg===key(y)?D.run%7:0}
  price(i){return cost(this.d.up[i])}
  can(i){return this.d.up[i]<UPMAX&&this.d.co>=this.price(i)}
  buy(i){if(!this.can(i))return false;this.d.co-=this.price(i);this.d.up[i]++;this.put();return true}
  // a prize goes into his bags; quiet: it is not put on. Returns whether it was new
  give(w,quiet){const D=this.d,H=D.have,[k,a,b]=w||[];if(k==='g'){if(!quiet)D.co+=a;return!quiet}if(k==='x'){const L=H.x[a]=H.x[a]||[0];if(L.includes(b))return false;L.push(b);L.sort((p,q)=>p-q);if(!quiet)D.mc[a]=b;return true}const L=H[k];if(!L||L.includes(a))return false;L.push(a);if(!quiet){if(k==='l')D.sword=a;else if(k==='h')D.helm=a;else if(k==='c')D.coat=a;else if(k==='m'){H.x[a]=H.x[a]||[0];D.mc[a]=D.mc[a]||0}}return true}
  got(w){const H=this.d.have,[k,a,b]=w;return k==='g'?false:k==='x'?!!H.x[a]?.includes(b):H[k].includes(a)}
  // the coat of what he rides, as the view counts them
  get hide(){const D=this.d,k=D.mount;return k==='chicken'?D.coat:own(k)+(D.mc[k]|0)}
  // the other colours of a mount
  dye(k,i){const D=this.d,c=MPRICE[i];if(!c||D.co<c||D.have.x[k].includes(i))return false;D.co-=c;D.have.x[k].push(i);D.mc[k]=i;this.put();return true}
  ride(k){if(!this.d.have.m.includes(k))return;this.d.mount=k;this.put()}
  // three cards lie on the table until he has taken one
  get cards(){const D=this.d;if(!D.offer.length&&D.owed>0){D.offer=deal(D.cards,IDS.reduce((a,k)=>a+(D.cards[k]|0),0));if(!D.offer.length)D.owed=0;this.put()}return D.offer}
  pick(k){const D=this.d;if(!D.offer.includes(k))return false;D.cards[k]=Math.min(CARDS[k][1],(D.cards[k]|0)+1);D.offer=[];D.owed=Math.max(0,D.owed-1);this.put();return true}
  coat(i){const D=this.d,c=PRICE[i];if(!c||D.co<c||D.have.c.includes(i))return false;D.co-=c;D.have.c.push(i);D.coat=i;this.put();return true}
  // something waits for him on the start screen
  get news(){return this.d.up.some((_,i)=>this.can(i))}
  // the match is over: what he has won and earned, whether the next one opens, and how strong the next rivals are
  finish(sim){const D=this.d,S=sim.stats,win=sim.over.win===0,i=D.cur,C=cup(i),w=C.win,o={win,team:sim.over.win,un:null,cur:i,next:false,opened:false,star:0,ns:0,done:[],fa:0,f0:D.fans,l0:levelOf(D.fans).l};D.st.plays++;D.st.wins+=win?1:0;D.st.kills+=S.kills;D.st.hold+=Math.round(S.hold);D.st.steal+=S.steal;o.rec=S.best>D.st.best&&S.best>3;D.st.best=Math.max(D.st.best,S.best);
    if(win){/* three stars: no rival has had the crown for thirty seconds; two: none for sixty */const r=Math.max(sim.T[1],sim.T[2])/sim.need;o.star=r<1/3?3:r<2/3?2:1;const s0=i<PLACES?D.star[i]:0;if(i<PLACES){o.ns=Math.max(0,o.star-s0);D.star[i]=Math.max(s0,o.star)}o.fa=Math.round(fansOf(i)*(i<PLACES?SHARE[Math.max(s0,o.star)]-SHARE[s0]:SHARE[o.star]*.5));/* whoever wins with all three stars again and again meets stronger ones */D.ad=o.star===3?Math.min(.24,D.ad+.05):D.ad>0?o.star===2?D.ad:D.ad*.5:Math.min(0,D.ad+.06);if(w&&!(w[0]==='g'&&s0)&&this.give(w))o.un=w;if(D.open<i+2){D.open=Math.min(999,i+2);o.opened=true;if(IDS.some(k=>(D.cards[k]|0)<CARDS[k][1]))D.owed++;else{o.full=150}}D.cur=Math.min(998,i+1);o.next=true}else D.ad=D.ad>0?0:Math.max(-.36,D.ad-.09);
    // coins: for the match, for every second under the crown, every man down, every crown struck off, every new star
    const m=Math.min(i,25);o.pay=[['cup',win?40+m*5:12+m*2],['crown',Math.round(S.hold)],['sword',S.kills*2],['crownx',S.steal*5],['star',o.ns*40]];if(o.full)o.pay.push(['cards',o.full]);o.co=o.pay.reduce((a,b)=>a+b[1],0);/* his fame: the people of the place, and whoever liked what he did. Nobody leaves without a few more */o.fd=Math.round(fansOf(Math.min(i,PLACES+4))*Math.min(.22,(win?.05:.03)+S.deed*.0011)/5)*5;D.fans+=o.fa+o.fd;o.f1=D.fans;o.l1=levelOf(D.fans).l;if(o.l1>o.l0){o.lv=0;for(let l=o.l0+1;l<=o.l1;l++)o.lv+=40+20*Math.min(l,20);o.co+=o.lv;if(o.l0<10&&o.l1>=10)D.gold=1}
    const got=[S.kills,Math.round(S.hold),S.steal,win?1:0,S.corn,S.fly,o.star];for(const q of D.q){if(q.p>=q.n)continue;q.p=Math.min(q.n,q.p+got[q.k]);if(q.p>=q.n){o.co+=q.r;o.done.push(q)}}D.co+=o.co;
    o.all=win&&i===PLACES-1&&o.opened;this.put();return o}
}
export const TASKS=TASK.map(t=>t[0]);
