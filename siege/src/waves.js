// The nights. Every night has a face of its own (its theme) and an army that stands in ranks before the walls; wave after wave leaves the ranks.
// kinds: 0 shield, 1 spear, 2 bow, 3 brute; gear: ladder, bomb, ram, cata, tower, giant, drake, king
const cl=(x,a,b)=>x<a?a:x>b?b:x;
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const nightsOf=n=>n===1?4:n<7?5:6;
// how hard night k (from 0) of siege n is; every new siege starts a little higher
export const heat=(n,k)=>k+Math.min(6,(n-1)*.45);
// the themes of a siege, night by night. The last one is always a fight with something big
export function themes(n){if(n===1)return['ladders','ram','towers','king'];if(n===2)return['sappers','cata','dragons','ram','giant'];const R=rnd(n*7919),P=['ladders','ram','towers','cata','dragons','sappers'],L=[],m=nightsOf(n);while(L.length<m-1){const p=P.splice(R()*P.length|0,1)[0];L.push(p)}L.push(n&1?'king':'giant');return L}
// what will be seen tonight, as icons for the day
export function threats(n,k){const G=night(n,k,rnd(n*31+k*7)),S=new Set();for(const g of G)if(g.gear)S.add(g.gear);return['king','giant','drake','ram','tower','cata','bomb','ladder'].filter(x=>S.has(x))}
export function night(n,k,R,K=1){const h=heat(n,k),th=themes(n)[k],last=k===nightsOf(n)-1,G=[],pick=a=>a[R()*a.length|0];
  const W=(n===1&&k===0?4:5)+(h>3?1:0),total=(n===1?[390,540,640,700][k]:Math.min(860,3.9*(120+17*h)*[.7,.95,1.12,1.25,1.35,1.4][k]))*K,bow=n===1&&k===0?.08:cl((k?.13:.07)+h*.012,0,.22),big=h<1?0:cl(.015+h*.012,0,.10);
  const add=(t,o)=>G.push({t,...o}),gap=n===1&&k===0?17:cl(18-h*.35,14,18);let t=5;
  for(let i=0;i<W;i++){const c=Math.round(total/W*(.72+.56*i/(W-1))),men=[];for(let q=0;q<c;q++)men.push(R()<big?3:R()<bow?2:R()<.5?1:0);/* bowmen on top of that, who stay back and shoot at the wall */for(let q=Math.round(c*.13)+1;q>0;q--)men.push(2);men.sort((a,b)=>[0,1,3,2].indexOf(a)-[0,1,3,2].indexOf(b));add(t,{men,wave:i});
    const nl=(th==='ladders'?2:1)+(i>0?1:0)+(i>1?1:0)+(h>2.5&&k?1:0);for(let q=0;q<nl;q++)add(t+.4+q*1.3,{gear:'ladder',wave:i});
    if(th==='sappers'&&i>0||h>=3&&R()<.4)add(t+3,{gear:'bomb',c:th==='sappers'?2+(h>3?1:0):1});t+=gap}
  const T=t-gap,at=f=>5+(T-5)*f;
  switch(th){case'ram':add(at(.22),{gear:'ram'});if(h>2)add(at(.85),{gear:'ram'});add(at(.6),{gear:'drake'});break;
    case'towers':add(at(.12),{gear:'tower',s:0});add(at(.55),{gear:'tower',s:1});if(h>3.5)add(at(.95),{gear:'tower',s:0});add(at(.35),{gear:'cata',s:0});add(at(.75),{gear:'drake'});break;
    case'cata':add(3,{gear:'cata',s:0});add(5,{gear:'cata',s:1});add(at(.6),{gear:'ram'});add(at(.8),{gear:'drake'});break;
    case'dragons':for(let i=0;i<2+(h>3?1:0);i++)add(at(.08+i*.38),{gear:'drake'});break;
    case'sappers':add(at(.5),{gear:'ram'});add(at(.85),{gear:'drake'});break;
    case'king':add(at(1)+2,{gear:'king'});add(at(.15),{gear:'ram'});add(at(.5),{gear:'drake'});if(h>4)add(at(.7),{gear:'drake'});if(n>=5)add(at(.75),{gear:'giant'});break;
    case'giant':add(at(1)+2,{gear:'giant'});add(at(.15),{gear:'cata',s:1});if(n>=4)add(at(.5),{gear:'giant'});add(at(.7),{gear:'drake'});break;
    default:add(at(1),{gear:'drake',weak:n===1?1:0});if(h>2)add(at(.5),{gear:'ram'})}
  if(h>=4.5&&th!=='cata'&&th!=='towers')add(at(.3),{gear:'cata',s:0});
  return G.sort((a,b)=>a.t-b.t)}
