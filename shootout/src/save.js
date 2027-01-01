// What is kept between visits: settings, rank, coins, the battle one has got to, marks of the guns, training, tasks of the day, hits with every gun and the finishes they open, how well the player shoots.
import {portal} from './portal.js';import {MAIN} from './guns.js';
const KEY='as_shootout_1',ALL=[...MAIN,'pistol'];export const FIN=[0,20,60,140,300]; // hits with a gun that open its finishes
// marks of a gun, and the four lines of training: what the next step costs
export const MK=[120,200,330,540,880],UPS=['vit','nad','pow','army'],UPMAX=10,upCost=l=>Math.round(60*Math.pow(1.42,l)/5)*5;
// what the ring calls, and the rank that opens it
export const POWERS=[['titan',0],['storm',3],['legion',6]];
// tasks of the day: three of these, a little longer for those who have come far
const QST=[['kill',[30,50,80],[60,90,130]],['cap',[3,5,8],[60,90,130]],['head',[6,10,16],[60,90,130]],['win',[1,2,3],[70,110,150]],['best',[5,7,9],[60,90,130]],['boss',[1,1,2],[70,90,140]],['nade',[3,5,8],[60,90,130]]];
const day=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
export const SKY=['morning','noon','sunset','storm','night','snow'];
const fresh=()=>({v:2,coins:0,battle:1,stars:{},row:0,mk:{rifle:0,smg:0,shotgun:0,sniper:0,pistol:0},up:{vit:0,nad:0,pow:0,army:0},power:'titan',day:'',streak:0,chest:'',q:[],xp:0,gun:'rifle',k:{rifle:0,smg:0,shotgun:0,sniper:0,pistol:0},f:{rifle:0,smg:0,shotgun:0,sniper:0,pistol:0},skill:.2,st:{plays:0,wins:0,kills:0,deaths:0,heads:0,best:0},tips:0,set:{snd:.8,mus:.6,sens:1,asens:1,fov:70,inv:0,afire:1,lang:'',q:-1}});
export const need=l=>220+l*140;export function rank(x){let l=0;while(l<60&&x>=need(l)){x-=need(l);l++}return{l,x,n:need(l)}}
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(KEY)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{})};for(const g of['k','f','st','set','mk','up'])this.d[g]={...f[g],...(s?.[g]||{})};
    // a half-broken save must not lock anybody out
    const ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(this.d[k],f[k]))this.d[k]=f[k];for(const g of['k','f','st','set','mk','up'])for(const k in f[g])if(!ok(this.d[g][k],f[g][k]))this.d[g][k]=f[g][k];if(!MAIN.includes(this.d.gun))this.d.gun='rifle';for(const g of ALL)this.d.f[g]=Math.max(0,Math.min(this.open(g),this.d.f[g]|0));
    const D=this.d;D.coins=Math.max(0,Math.round(D.coins));D.battle=Math.max(1,Math.round(D.battle));D.q=D.q.filter(q=>q&&q.k&&q.n>0&&q.r>=0);for(const g of ALL)D.mk[g]=Math.max(0,Math.min(MK.length,D.mk[g]|0));for(const u of UPS)D.up[u]=Math.max(0,Math.min(UPMAX,D.up[u]|0));if(!POWERS.some(p=>p[0]===D.power&&rank(D.xp).l>=p[1]))D.power='titan';this.roll()}
  // a new day brings three new tasks; one that was done but not collected still pays
  roll(){const t=day(),D=this.d;if(D.day===t)return;D.day=t;for(const q of D.q)if(!q.c&&q.p>=q.n)D.coins+=q.r;let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;const pool=QST.map((_,i)=>i),q=[],lv=Math.min(2,rank(D.xp).l/5|0);for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;const k=pool.splice((h>>>8)%pool.length,1)[0];q.push({k:QST[k][0],n:QST[k][1][lv],r:QST[k][2][lv],p:0,c:0})}D.q=q;this.put()}
  get chestReady(){return this.d.chest!==day()}
  // the chest of the day is worth more each day in a row
  nextChest(){const D=this.d,y=new Date();y.setDate(y.getDate()-1);const s=D.chest===day(y)?D.streak+1:D.chest===day()?D.streak:1;return{s,c:40+Math.min(s,7)*20}}
  openChest(){if(!this.chestReady)return 0;const D=this.d,n=this.nextChest();D.streak=n.s;D.chest=day();D.coins+=n.c;this.put();return n.c}
  claim(i){const q=this.d.q[i];if(!q||q.c||q.p<q.n)return 0;q.c=1;this.d.coins+=q.r;this.put();return q.r}
  get todo(){return(this.chestReady?1:0)+this.d.q.filter(q=>!q.c&&q.p>=q.n).length}
  pay(c){if(this.d.coins<c)return false;this.d.coins-=c;return true}
  mkCost(g){return MK[this.d.mk[g]]||0}
  // the next thing worth buying: the mark of the gun in hand first, else the cheapest training
  offer(){const D=this.d,L=[];const m=this.mkCost(D.gun);if(m)L.push(['mk',D.gun,m]);for(const u of UPS)if(D.up[u]<UPMAX)L.push(['up',u,upCost(D.up[u])]);const ok=L.filter(q=>q[2]<=D.coins);return ok[0]||null}
  buy(k,x){const D=this.d;if(k==='mk'){const c=this.mkCost(x);if(!c||!this.pay(c))return false;D.mk[x]++}else{if(D.up[x]>=UPMAX||!this.pay(upCost(D.up[x])))return false;D.up[x]++}this.put();return true}
  // the battle one has got to: another sky each time, other bases to begin with, and bit by bit a few more on the other side
  setup(tier,n=this.d.battle){const D=this.d,U=D.up,i=(n-1)%6,sky=SKY[i],to={morning:'noon',noon:'sunset',sunset:'night',storm:'storm',night:'morning',snow:'snow'}[sky];
    const own=n<3?[-1,-1,0,1,0,1,-1]:n%4===0?[1,1,0,1,0,1,-1]:n%4===3?[-1,-1,0,1,0,1,1]:n%4===2?[1,-1,0,1,0,1,-1]:[-1,-1,0,1,0,1,-1];const size=[[13,15],[16,18],[18,20]][tier];
    return{n,sky,sky2:to,owners:own,skill:D.skill,soft:.52+.48*Math.min(1,D.skill/.7)+.012*Math.min(25,Math.max(0,n-6)),el:[n<2?0:Math.min(4,1+(n-2)/3|0),n<3?0:Math.min(4,1+(n-3)/3|0),U.army>6?2:U.army>2?1:0],size:[size[0]+(U.army/3|0),size[1]+(n<2?-1:Math.min(3,n/5|0))],army:U.army,pl:{hp:150+U.vit*8,regen:55+U.vit*4,mk:{...D.mk},nade:2+(U.nad>2?1:0)+(U.nad>6?1:0),blast:1+.05*U.nad,fill:1+.06*U.pow,T:13+.5*U.pow,power:D.power,call:n===1?.45:0}}}
  put(){portal.set(KEY,JSON.stringify(this.d))}
  // the best finish that is open for a gun
  open(g){let i=0;while(i<4&&this.d.k[g]>=FIN[i+1])i++;return i}
  // the match is over: points, records, and how strong the next opponents are
  finish(sim,by){const D=this.d,p=sim.p,w=sim.over?.win===p.team,o={r0:rank(D.xp),un:[],n:D.battle};const xp=Math.round(p.caps*25+p.kills*5+p.assists*2+p.heads*2+(w?60:20));for(const g in by){const a=this.open(g);D.k[g]=(D.k[g]||0)+by[g];const b=this.open(g);if(b>a){o.un.push([g,b]);D.f[g]=b}}
    o.stars=w?1+(p.deaths<=3?1:0)+(sim.morale[p.team]>=40?1:0):0;o.coins=Math.round(p.kills*2+(sim.elN||0)*4+p.caps*12+p.heads+(sim.bossK||0)*40+(w?60+Math.min(20,D.battle)*5:25)+o.stars*15);D.coins+=o.coins;D.stars[D.battle]=Math.max(D.stars[D.battle]||0,o.stars);
    D.xp+=xp;D.st.plays++;D.st.wins+=w?1:0;D.st.kills+=p.kills;D.st.deaths+=p.deaths;D.st.heads+=p.heads;o.rec=p.best>D.st.best&&p.best>2;D.st.best=Math.max(D.st.best,p.best);
    const add=(k,v,top)=>{for(const q of D.q)if(q.k===k&&!q.c)q.p=top?Math.max(q.p,v):q.p+v};o.q0=D.q.map(q=>q.p);add('kill',p.kills);add('cap',p.caps);add('head',p.heads);add('best',p.best,1);add('boss',sim.bossK||0);add('nade',sim.nadeK||0);if(w)add('win',1);
    const q=(p.kills+p.assists*.4+p.caps*.8)/(p.deaths+1.5);D.skill=Math.max(.08,Math.min(.95,D.skill+Math.max(-.10,Math.min(.11,(q-5)*.012+(w?.05:-.07)))));if(w){D.battle++;D.row=0}else D.row++;o.xp=xp;o.r1=rank(D.xp);o.win=w;o.pw=POWERS.filter(x=>x[1]>o.r0.l&&x[1]<=o.r1.l).map(x=>x[0]);this.put();return o}
}
