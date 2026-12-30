// The nights. A night is a list of groups: when they come, from which side, who they are.
// kinds: 0 shield, 1 spear, 2 bow, 3 brute; gear: ladder, bomb, ram, cata, tower, giant, drake, king
const cl=(x,a,b)=>x<a?a:x>b?b:x;
export const nightsOf=n=>Math.min(7,n===1?4:n<4?5:n<7?6:7);
// how hard night k (from 0) of siege n is; every new siege starts a little higher
export const heat=(n,k)=>k+(n-1)*.85;
// what is new tonight, for the signs at the camps: [lanes, gear]
export function night(n,k,R,K=1){const h=heat(n,k),last=k===nightsOf(n)-1,G=[],rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0];
  const lanes=h<1?[0]:h<2?[0,1+(n+k&1)]:[0,1,2];const men=(c,bow=.2,big=0)=>Array.from({length:Math.max(1,Math.round(c*K))},()=>R()<big?3:R()<bow?2:R()<.45?1:0);
  const total=9+h*5.2+(last?4:0),parts=3+Math.min(3,h*.6|0);let t=1.5;const bow=h<1?0:cl(.12+h*.03,0,.28),big=h<2?0:cl((h-1.4)*.028,0,.16);
  const add=(t,lane,o)=>G.push({t,lane,...o});
  for(let i=0;i<parts;i++){const w=.7+.6*i/(parts-1||1),c=total/parts*w,lane=i===0?0:lanes[i%lanes.length];add(t,lane,{men:men(c,i?bow:bow*.5,i?big:0),near:h===0&&!i});
    // the gear that comes with the group
    if(i>=1&&(h>=0)){const nl=h<1?1:h<3?1:2;if(i===1||i===parts-1||R()<.5)for(let q=0;q<nl;q++)add(t+1+q*3,q?pick(lanes):lane,{gear:'ladder'})}
    if(h>=1&&i>=1&&R()<.35+.08*h)add(t+4,pick(lanes),{gear:'bomb',c:h<3?1:2});
    t+=h<1?15:cl(17-h*.4,12,17)}
  if(h>=2)add(11,0,{gear:'ram'});if(h>=5.5)add(t*.65,0,{gear:'ram'});
  if(h>=2.7){add(6,pick(lanes.slice(1).concat(0)),{gear:'cata'});if(h>=5)add(t*.5,pick(lanes),{gear:'cata'})}
  if(h>=3.8)add(8,pick([1,2]),{gear:'tower'});if(h>=6.5)add(t*.55,pick([0,1,2]),{gear:'tower'});
  // dragons: the first on the second night, a pair later on
  if(h>=1){const c=h<2.6?1:h<5?2:3;for(let i=0;i<c;i++)add(h<2?14:9+i*t*.38,pick([0,1,2]),{gear:'drake'})}
  if(last){if((n&1)===1)add(t*.45,0,{gear:'giant'});else add(t*.35,0,{gear:'king'});if(n>=3)add(t*.7,pick([1,2]),{gear:n&1?'king':'giant'});if(n>=5)add(t*.2,pick([1,2]),{gear:'giant'})}
  else if(h>=4.6&&k%2===1)add(t*.5,pick([1,2]),{gear:'giant'});
  return G.sort((a,b)=>a.t-b.t)}
