// What is kept between visits: settings, what has been won, how he looks, how strong the next rivals are.
import {portal} from './portal.js';import {CUP,FREE} from './cup.js';
const KEY='as_joust_1';
const fresh=()=>({v:3,em:0,coat:0,sword:0,helm:0,have:{l:[...FREE.l],h:[...FREE.h],c:[...FREE.c]},open:1,cur:0,medal:CUP.map(()=>0),ad:0,tips:0,st:{plays:0,wins:0,kills:0,hold:0,steal:0,best:0},set:{snd:.8,mus:.6,sens:1,fov:78,inv:0,view:1,lang:'',q:-1}});
export class Save{
  constructor(){let s=null;try{s=JSON.parse(portal.get(KEY)||'null')}catch{}this.first=!s;/* the earlier games of this name had other matches: only the settings stay */if(s&&s.v!==3)s={v:3,set:s.set,auto:s.auto,sc:s.sc,scq:s.scq,em:s.em};const f=fresh();this.d={...f,...(s||{})};const D=this.d;for(const g of['st','set','have'])D[g]={...f[g],...(s?.[g]&&typeof s[g]==='object'?s[g]:{})};
    // a half-broken save must not lock anybody out
    const ok=(a,b)=>a!=null&&typeof a===typeof b&&Array.isArray(a)===Array.isArray(b)&&(typeof a!=='number'||Number.isFinite(a));for(const k in f)if(!ok(D[k],f[k]))D[k]=f[k];for(const g of['st','set','have'])for(const k in f[g])if(!ok(D[g][k],f[g][k]))D[g][k]=f[g][k];
    const I=(v,a,b)=>Math.max(a,Math.min(b,v|0)),H=D.have;for(const[k,n]of[['l',8],['h',4],['c',5]])H[k]=[...Array(n).keys()].filter(i=>FREE[k].includes(i)||H[k].includes(i));D.medal=CUP.map((_,i)=>I(D.medal[i],0,1));D.open=I(D.open,1,CUP.length);D.cur=I(D.cur,0,D.open-1);D.em=I(D.em,0,7);if(!H.l.includes(D.sword))D.sword=0;if(!H.h.includes(D.helm))D.helm=0;if(!H.c.includes(D.coat))D.coat=0;/* a number outside its range would break the picture or the sound */const F=(o,k,a,b)=>o[k]=Math.max(a,Math.min(b,o[k])),T=D.set;F(T,'snd',0,1);F(T,'mus',0,1);F(T,'sens',.2,3);F(T,'fov',60,100);T.q=I(T.q,-1,2);T.view=T.view===2?2:1;T.inv=T.inv?1:0;F(D,'ad',-.36,0);if(D.auto!==undefined)D.auto=I(D.auto,0,2)}
  put(){portal.set(KEY,JSON.stringify(this.d))}
  // the match is over: what he won, whether the next one opens, and how strong the next rivals are
  finish(sim){const D=this.d,S=sim.stats,win=sim.over.win===0,w=CUP[D.cur].win,o={win,team:sim.over.win,un:null,cur:D.cur,next:false,opened:false};D.st.plays++;D.st.wins+=win?1:0;D.st.kills+=S.kills;D.st.hold+=Math.round(S.hold);D.st.steal+=S.steal;o.rec=S.best>D.st.best&&S.best>3;D.st.best=Math.max(D.st.best,S.best);
    if(win){D.ad=Math.min(0,D.ad+.06);D.medal[D.cur]=1;const H=D.have[w[0]];if(!H.includes(w[1])){H.push(w[1]);o.un=w;if(w[0]==='l')D.sword=w[1];else if(w[0]==='h')D.helm=w[1];else D.coat=w[1]}if(D.cur+1<CUP.length){if(D.open<D.cur+2){D.open=D.cur+2;o.opened=true}D.cur++;o.next=true}}else D.ad=Math.max(-.36,D.ad-.09);o.all=win&&D.medal.every(m=>m>0)&&o.cur===CUP.length-1;this.put();return o}
}
