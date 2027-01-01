// What is kept between visits: settings, what has been won, how he looks, how strong the next rivals are.
import {portal} from './portal.js';import {CUP,BEASTS,LANCES,HELM} from './cup.js';
const KEY='as_joust_1';
const fresh=()=>({v:1,beast:'chicken',coat:{},col:0,em:0,lance:0,helm:0,have:['chicken','boar','trex'],lan:[0],open:1,cur:0,medal:CUP.map(()=>0),ad:0,tips:0,nw:'',st:{plays:0,wins:0,thr:0,m:0,best:0},set:{snd:.8,mus:.6,sens:1,fov:78,inv:0,view:1,lang:'',q:-1}});
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(KEY)||'null')}catch{}this.first=!s;const f=fresh();this.d={...f,...(s||{})};const D=this.d;for(const g of['st','set'])D[g]={...f[g],...(s?.[g]||{})};
    // a half-broken save must not lock anybody out
    const ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['st','set'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];
    const I=(v,a,b)=>Math.max(a,Math.min(b,v|0));D.have=BEASTS.filter(k=>f.have.includes(k)||D.have.includes(k));D.lan=LANCES.map((_,i)=>i).filter(i=>!i||D.lan.includes(i));D.medal=CUP.map((_,i)=>I(D.medal[i],0,3));D.open=I(D.open,1,CUP.length);D.cur=I(D.cur,0,D.open-1);if(!D.have.includes(D.beast))D.beast='chicken';if(!D.lan.includes(D.lance))D.lance=0;D.col=I(D.col,0,14);D.em=I(D.em,0,7);D.helm=I(D.helm,0,3);if(D.st.best<HELM[D.helm])D.helm=0}
  put(){portal.set(KEY,JSON.stringify(this.d))}
  // the match is over. What he won, whether the next tournament opens, and how strong the next rivals are
  finish(sim,champ){const D=this.d,p=sim.p,pl=sim.over.place,c=CUP[D.cur],o={place:pl,un:[],h:HELM.filter(h=>D.st.best>=h).length};const md=pl===1?3:pl===2?2:pl===3?1:0;o.md=md;o.up=md>D.medal[D.cur];D.medal[D.cur]=Math.max(D.medal[D.cur],md);if(champ){if(c.win&&!D.have.includes(c.win)){D.have.push(c.win);o.un.push(['b',c.win]);D.beast=D.nw=c.win}if(c.lance&&!D.lan.includes(c.lance)){D.lan.push(c.lance);o.un.push(['l',c.lance]);D.lance=c.lance}}
    D.st.plays++;D.st.wins+=pl===1?1:0;D.st.thr+=p.thr;D.st.m+=p.pts;o.rec=p.best>D.st.best&&p.best>10;D.st.best=Math.max(D.st.best,p.best);for(let i=o.h;i<4;i++)if(D.st.best>=HELM[i])o.un.push(['h',i]);o.cur=D.cur;o.next=false;if(md){D.ad=Math.min(0,D.ad+.06);if(D.cur+1<CUP.length){if(D.open<D.cur+2){D.open=D.cur+2;o.opened=true}D.cur++;o.next=true}}else D.ad=Math.max(-.30,D.ad-.07);o.all=D.medal.every(m=>m>0)&&D.cur===CUP.length-1;this.put();return o}
}
