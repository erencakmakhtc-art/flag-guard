// What can be built by day: at what price, where its sign hangs, and how it looks. The simulation reads the levels, the world only shows them.
import * as W from './terrain.js';
const {C,WK,DYN}=W;
// id, icon, price of each level, the place its sign points at, the ring on the ground
export const SPOTS=[
  {id:'t0',k:'tower',ic:'tower',cost:[90,190,320],x:-26,y:C.h+11,z:21,r:4.6},{id:'t1',k:'tower',ic:'tower',cost:[90,190,320],x:26,y:C.h+11,z:21,r:4.6},
  {id:'gate',k:'gate',ic:'gate',cost:[90,200,330],x:0,y:C.h+8,z:22,r:3.4},{id:'wall',k:'wall',ic:'wall',cost:[80,150,240],x:-14.6,y:C.h+4.5,z:23,r:3},
  {id:'bar',k:'bar',ic:'sword',cost:[100,200,320],x:-16.4,y:C.h+5.5,z:-6.4,r:4.4},{id:'cat',k:'cat',ic:'cata',cost:[130,230,360],x:-9.5,y:C.h+3.6,z:7.6,r:2.8},
  {id:'smith',k:'smith',ic:'anvil',cost:[110,220,360],x:17.6,y:C.h+4,z:-6.6,r:3.4},{id:'fire',k:'fire',ic:'fire',cost:[70,130,200],x:0,y:C.h+6.5,z:-1,r:3.4},
  {id:'market',k:'market',ic:'coin',cost:[90,150],x:16.4,y:C.h+3.6,z:10.6,r:3.2}];
// gold every dawn, by level
export const PAY=[0,60,120];
export const TW=[0,3,5,7],MEN=[4,8,11,14];
export const padY=s=>s.k==='wall'||s.k==='gate'||s.k==='tower'?WK+.05:C.h+.02;
// what helps against the engines of the night
export const HELP={ladders:'bar',ram:'gate',towers:'t0',cata:'cat',dragons:'t1',sappers:'wall',giant:'cat',king:'t0'};
// archers' places on a corner tower of a given level
export function perches(i,l){const c=[[-1,1],[1,1]][i],n=TW[l],L=[],r=l===1?1.75:l===2?2.75:3.9,y=l===1?W.TOP2:W.TOP3;for(let k=0;k<n;k++){const a=c[0]*.42+(k-(n-1)/2)*(l===1?.95:l===2?.62:.52);L.push([c[0]*C.w+Math.sin(a)*r,y,c[1]*C.d+Math.cos(a)*r,a])}return L}
// where ladders can stand on the front wall, and the places of the men between them: archers at the battlements, blades behind
export const SLOTS=[-20.2,-17.6,-12.9,-10.3,10.3,12.9,17.6,20.2];
// the archers of the front wall: [where he shoots, beside a tooth; where he hides, behind it]. WALLA are the ones gold brings, WALLM the townsmen who always come
const beside=(c,o)=>[c+o*.9,c+o*.3];export const WALLM=[[9.25,1],[13.95,-1],[16.55,1],[21.25,-1]].flatMap(([c,o])=>[beside(-c,-o),beside(c,o)]).concat([[-11.6],[11.6],[-18.9],[18.9]]);
export const WALLA=[[13.95,1],[16.55,-1],[21.25,1],[9.25,-1]].flatMap(([c,o])=>[beside(-c,-o),beside(c,o)]),WALLB=[-13.4,13.4,-18,18,-9,9];
// shows the castle as the levels say. rise(p) is called for whatever has just appeared
export function dress(w,s,rise){const lv=s.lv,on=(p,v)=>{if(!p)return;if(v&&p.hid)rise?.(p);w.show(p,v)},L=id=>lv[id]||0;
  for(let i=0;i<2;i++){const l=L('t'+i),[a,b,c]=DYN.corner[i];on(a,l===1);on(b,l>1);on(c,l>2)}for(let i=2;i<4;i++){const[a,b,c]=DYN.corner[i];on(a,false);on(b,true);on(c,false)}
  on(DYN.barracks.p,L('bar')>0);DYN.barrRacks.forEach((p,i)=>on(p,L('bar')>i+1));DYN.smith.forEach((p,i)=>on(p,L('smith')>i));DYN.market.forEach((p,i)=>on(p,L('market')>0&&i<=L('market')));
  on(DYN.mango,L('cat')>0);on(DYN.mangoArm,L('cat')>0);DYN.pot.forEach(p=>on(p,L('gate')>0));DYN.ballista.forEach((b,i)=>b.forEach(p=>on(p,L('gate')>(i?1:2))));
  for(const p of DYN.stakes)on(p,L('wall')>0&&W.SEGS[p.seg].side===0&&W.up[p.seg]);
  W.SEGS.forEach((g,i)=>{const d=DYN.seg[i];on(d.w,W.up[i]);for(const k of d.k)on(k,W.up[i]);w.show(d.r,!W.up[i])})}
// solid things follow the levels
export function solids(s){const L=id=>s.lv[id]||0,set=(A,v)=>{for(const c of A)c.r=v?(c.R||(c.R=c.r0||c.r)):0};set(DYN.barracks.cols,L('bar')>0);DYN.mangoC.r=L('cat')>0?1.7:0;DYN.smithC.r=L('smith')?2.4:0;DYN.marketC.forEach((c,i)=>c.r=L('market')>0&&i<=L('market')?1.4:0);DYN.farm.forEach(f=>{for(const c of f.cols)c.r=0})}
