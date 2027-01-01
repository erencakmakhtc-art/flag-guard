// What is kept between visits: settings, rank, hits with every gun and the finishes they open, how well the player shoots.
import {portal} from './portal.js';import {MAIN} from './guns.js';
const KEY='as_shootout_1',ALL=[...MAIN,'pistol'];export const FIN=[0,20,60,140,300]; // hits with a gun that open its finishes
const fresh=()=>({v:1,xp:0,gun:'rifle',k:{rifle:0,smg:0,shotgun:0,sniper:0,pistol:0},f:{rifle:0,smg:0,shotgun:0,sniper:0,pistol:0},skill:.2,st:{plays:0,wins:0,kills:0,deaths:0,heads:0,best:0},tips:0,set:{snd:.8,mus:.6,sens:1,asens:1,fov:70,inv:0,afire:1,lang:'',q:-1}});
export const need=l=>220+l*140;export function rank(x){let l=0;while(l<60&&x>=need(l)){x-=need(l);l++}return{l,x,n:need(l)}}
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(KEY)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{})};for(const g of['k','f','st','set'])this.d[g]={...f[g],...(s?.[g]||{})};
    // a half-broken save must not lock anybody out
    const ok=(a,b)=>a!=null&&typeof a===typeof b&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(this.d[k],f[k]))this.d[k]=f[k];for(const g of['k','f','st','set'])for(const k in f[g])if(!ok(this.d[g][k],f[g][k]))this.d[g][k]=f[g][k];if(!MAIN.includes(this.d.gun))this.d.gun='rifle';for(const g of ALL)this.d.f[g]=Math.max(0,Math.min(this.open(g),this.d.f[g]|0))}
  put(){portal.set(KEY,JSON.stringify(this.d))}
  // the best finish that is open for a gun
  open(g){let i=0;while(i<4&&this.d.k[g]>=FIN[i+1])i++;return i}
  // the match is over: points, records, and how strong the next opponents are
  finish(sim,by){const D=this.d,p=sim.p,w=sim.over?.win===p.team,o={r0:rank(D.xp),un:[]};const xp=Math.round(p.caps*25+p.kills*10+p.assists*4+p.heads*3+(w?60:20));for(const g in by){const a=this.open(g);D.k[g]=(D.k[g]||0)+by[g];const b=this.open(g);if(b>a){o.un.push([g,b]);D.f[g]=b}}D.xp+=xp;D.st.plays++;D.st.wins+=w?1:0;D.st.kills+=p.kills;D.st.deaths+=p.deaths;D.st.heads+=p.heads;o.rec=p.best>D.st.best&&p.best>2;D.st.best=Math.max(D.st.best,p.best);
    const q=(p.kills+p.assists*.4+p.caps*.8)/(p.deaths+1.5);D.skill=Math.max(.08,Math.min(.95,D.skill+Math.max(-.10,Math.min(.11,(q-1.25)*.065+(w?.03:-.045)))));o.xp=xp;o.r1=rank(D.xp);o.win=w;this.put();return o}
}
