// What can be built by day: where, at what price, and how it looks. The simulation reads the levels, the world only shows them.
import * as W from './terrain.js';
const {C,WK,DYN}=W;
// id, icon, first day it is offered, price of each level, the ring on the ground, height of its sign
export const SPOTS=[
  {id:'t0',k:'tower',ic:'tower',day:0,cost:[50,85,140],x:-19.6,z:14.0},{id:'t1',k:'tower',ic:'tower',day:0,cost:[50,85,140],x:19.6,z:14.0},
  {id:'bar',k:'bar',ic:'sword',day:0,cost:[60,80,120],x:-11.6,z:-6.4},{id:'f0',k:'farm',ic:'house',day:0,cost:[40,70],x:-24+6.8,z:50-5.2},
  {id:'gate',k:'gate',ic:'gate',day:1,cost:[60,110,150],x:0,z:14.6},{id:'cat',k:'cat',ic:'cata',day:1,cost:[90,110,150],x:-9.5,z:2.6},
  {id:'market',k:'market',ic:'coin',day:1,cost:[60,90,130],x:14.2,z:5.6},{id:'f1',k:'farm',ic:'house',day:1,cost:[40,70],x:26-6.8,z:46-5.2},
  {id:'smith',k:'smith',ic:'anvil',day:1,cost:[70,110,160],x:12.6,z:-4.4},{id:'wall',k:'wall',ic:'wall',day:2,cost:[70,110,160],x:6.2,z:11.4},
  {id:'fire',k:'fire',ic:'fire',day:2,cost:[60,100,150],x:0,z:4.6},{id:'t2',k:'tower',ic:'tower',day:2,cost:[50,85,140],x:-19.4,z:-13.6},
  {id:'t3',k:'tower',ic:'tower',day:2,cost:[50,85,140],x:19.4,z:-13.6},{id:'mill',k:'farm',ic:'mill',day:2,cost:[70,110],x:44-6.2,z:66-6.4}];
export const FARMI={f0:0,f1:1,mill:2};
// gold every dawn, by level
export const PAY={farm:[0,22,40],mill:[0,34,58],market:[0,25,48,75]};
export const TW=[0,2,4,6],MEN=[0,5,8,12];
const y0=(x,z)=>W.landH(x,z);
export const padY=s=>Math.abs(s.x)<C.w&&Math.abs(s.z)<C.d?C.h+.02:y0(s.x,s.z);
// archers' places on a corner tower of a given level
export function perches(i,l){const c=[[-1,1],[1,1],[-1,-1],[1,-1]][i],n=TW[l],L=[],r=l===1?1.75:l===2?2.75:3.9,y=l===1?W.TOP2:W.TOP3;const a0=Math.atan2(c[0],c[1]);for(let k=0;k<n;k++){const a=a0+(k-(n-1)/2)*(l===1?1.3:l===2?.85:.78);L.push([c[0]*C.w+Math.sin(a)*r,y,c[1]*C.d+Math.cos(a)*r,a])}return L}
// shows the castle as the levels say. rise(p) is called for whatever has just appeared
export function dress(w,s,rise){const lv=s.lv,on=(p,v)=>{if(!p)return;if(v&&p.hid)rise?.(p);w.show(p,v)},L=id=>lv[id]||0;
  for(let i=0;i<4;i++){const l=L('t'+i),[a,b,c]=DYN.corner[i];on(a,l===1);on(b,l>1);on(c,l>2)}
  on(DYN.barracks.p,L('bar')>0);DYN.barrRacks.forEach((p,i)=>on(p,L('bar')>i+1));DYN.smith.forEach((p,i)=>on(p,L('smith')>i));DYN.market.forEach((p,i)=>on(p,L('market')>i));
  on(DYN.mango,L('cat')>0);on(DYN.mangoArm,L('cat')>0);DYN.pot.forEach(p=>on(p,L('gate')>0));DYN.ballista.forEach((b,i)=>b.forEach(p=>on(p,L('gate')>i+1)));
  for(const p of DYN.stakes)on(p,L('wall')>0&&W.up[p.seg]);
  DYN.farm.forEach((f,i)=>{const l=L(['f0','f1','mill'][i]),dead=s.farms[i].hp<=0;f.L1.forEach(p=>on(p,l>0&&!dead));on(f.bl,l>0&&!dead);f.L2.forEach(p=>on(p,l>1&&!dead));on(f.ruin,l>0&&dead)});
  W.SEGS.forEach((g,i)=>{const d=DYN.seg[i];on(d.w,W.up[i]);w.show(d.r,!W.up[i])})}
// solid things follow the levels
export function solids(s){const L=id=>s.lv[id]||0,set=(A,v)=>{for(const c of A)c.r=v?(c.R||(c.R=c.r0||c.r)):0};set(DYN.barracks.cols,L('bar')>0);DYN.mangoC.r=L('cat')>0?1.7:0;DYN.smithC.r=L('smith')?2.4:0;DYN.marketC.forEach((c,i)=>c.r=L('market')>i?1.4:0);DYN.farm.forEach((f,i)=>{const v=L(['f0','f1','mill'][i])>0&&s.farms[i].hp>0;for(const c of f.cols)c.r=v?(i===2?3.3:2.55):0})}
