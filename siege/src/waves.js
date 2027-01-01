// The nights. Every night has a face of its own (its theme) and an army that stands in ranks before the walls; wave after wave leaves the ranks.
// kinds: 0 shield, 1 spear, 2 bow, 3 brute; gear: ladder, bomb, ram, cata, tower, giant, drake, king
import {castle} from './realm.js';
const cl=(x,a,b)=>x<a?a:x>b?b:x;
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const nightsOf=()=>1,STAGES=5;
// the thing a castle sends with every wave
const OWN={rams:'ram',drakes:'drake',towers:'tower',bombs:'bomb'};
// how hard battle n is
export const heat=(n,k)=>k+Math.min(6.5,(n-1)*.7);
// what a battle is about: the thing that comes with its last wave
export function themes(n){return[n===1?'ladders':['king','giant'][n&1]]}
// what will be seen tonight, as icons for the day
export function threats(n,k){const G=night(n,k,rnd(n*31+k*7)),S=new Set();for(const g of G)if(g.gear)S.add(g.gear);return['king','giant','drake','ram','tower','cata','bomb','ladder'].filter(x=>S.has(x))}
// one battle: five waves, every one with more men and heavier things than the one before. Between them it is our turn
export function night(n,k,R,K=1){const h=heat(n,0),G=[],tr=castle(n).tr,P=n===1?[['ladder'],['ladder','ladder','bomb'],['ram','ladder','drake'],['tower','cata','ladder','ladder'],['ram','tower','ladder','ladder','king']]:null,pool=['ram','tower','cata','drake','bomb'],mix=()=>{for(let i=pool.length-1;i>0;i--){const j=R()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}return pool};
  for(let i=0;i<STAGES;i++){const t=i*100,men=[],c=Math.round((140+20*i+(n===1?0:12+9*h))*(.55+.45*K)*(tr==='horde'?1.3:1)),bow=cl(.06+.02*i+h*.01,0,.2)+(tr==='bows'?.07:0),big=n===1&&i<2?0:cl(.012*i+h*.01,0,.09)+(tr==='brutes'?.05:0);for(let q=0;q<c;q++)men.push(R()<big?3:R()<bow?2:R()<.5?1:0);men.sort((a,b)=>[0,1,3,2].indexOf(a)-[0,1,3,2].indexOf(b));G.push({t,men,wave:i});
    const L=P?P[i]:[...Array(Math.min(3,1+(i>>1)))].map(()=>'ladder').concat(mix().slice(0,Math.min(4,1+(i>1)+(h>2&&i>0)+(h>4))).filter(g=>g!==OWN[tr]),OWN[tr]&&(i||tr!=='drakes')?[OWN[tr]]:[],tr==='rams'?['ram']:[],tr==='king'&&i===2?['king']:[],i===STAGES-1?[n&1?'giant':'king']:[]);
    L.forEach((g,q)=>{const o=2+q*5;if(g==='ladder')G.push({t:t+o,gear:'ladder'});else if(g==='bomb')G.push({t:t+o,gear:'bomb',c:2+(h>3?1:0)});else if(g==='tower'||g==='cata')G.push({t:t+o,gear:g,s:R()<.5?0:1});else G.push({t:t+o,gear:g,weak:n===1&&g!=='king'?1:0})})}
  return G.sort((a,b)=>a.t-b.t)}
