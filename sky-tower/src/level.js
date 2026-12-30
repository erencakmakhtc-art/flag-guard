// The tower, bottom to top.
import {rot} from './phys.js';
import {Level,P,RAD} from './build.js';import {GREEN,landH,woods,noise,rng} from './terrain.js';
const {sin,cos,PI}=Math;
export function makeLevel(){const L=new Level();village(L);let y=s1(L);y=s2(L,y);y=s3(L,y);y=s4(L,y);y=s5(L,y);y=s6(L,y);y=s7(L,y);s8(L,y);feathers(L);trail(L);return L}
// a piece on a circle round the middle, its front outward; ri: a beam reaches in to this radius
const plat=(L,k,a,r,y,o={})=>{const[x,z]=P(a,r);L.put(k,x,y,z,{yaw:a*RAD+(o.f||0),...o});if(o.ri)strut(L,a,o.ri,r+.35,y-(o.dy??.36));return[x,y,z]};
const strut=(L,a,r0,r1,y)=>{const[x,z]=P(a,r1);L.put('post',x,y,z,{yaw:a*RAD,rx:PI/2,s:[.85,r1-r0,.85],col:false})};
const shelf=(L,a,r,y,o={})=>plat(L,o.k||'shelf',a,r,y,o);
// a place on a square tower: side 0 front, 1 right, 2 back, 3 left; u along the wall, out from it (half its width h)
const sq=(s,u,out,h=3.6)=>{const A=s*PI/2;return[cos(A)*u+sin(A)*(h+out),-sin(A)*u+cos(A)*(h+out),A]};
const ping=(t,T,k=.16)=>{// 0..1..0 with rests at both ends
  let u=(t/T)%1;if(u<0)u+=1;u=u<.5?u*2:2-u*2;u=Math.min(1,Math.max(0,(u-k)/(1-2*k)));return u*u*(3-2*u)};
function village(L){const G=GREEN,r=rng(5);
  L.section('village',0,'village');
  const keep=[{x:0,z:0,r:22}];const house=(k,a,d,f=0,pal=4)=>{const[x,z]=P(a,d);L.put(k,x,landH(x,z)-.05,z,{yaw:a*RAD+PI+f,pal});keep.push({x,z,r:7})};
  house('house0',-62,34,.2);house('house1',-88,36,-.1);house('house2',-116,37,.15);house('house1',-142,40,.1);house('house0',168,42,-.2);house('house2',138,38,.1);house('house1',112,37,-.15);house('house0',86,35,.1);house('house2',60,37,-.2);house('house0',-36,47,.25);house('house1',36,50,-.3);house('house2',-100,58,.3);house('house0',128,60,.2);house('house1',74,58,.4);
  for(const[a,d,f]of[[-24,21,.3],[27,20,-.35],[-47,20,.2],[52,20.5,-.1]]){const[x,z]=P(a,d);L.put('stall',x,G,z,{yaw:a*RAD+PI+f,pal:a>0?6:5});keep.push({x,z,r:4})}
  {const[x,z]=P(-72,18);L.put('well',x,G,z)}
  for(const[a,d,k,o]of[[-30,16.5,'barrel',{}],[-33,17.2,'barrel',{}],[-31.5,17.9,'crate',{yaw:.4}],[34,16.6,'crate',{yaw:.2}],[37,17.4,'crate',{yaw:.7}],[42,16.4,'hay',{yaw:1}],[62,17,'cart',{yaw:-.6}],[-60,24,'hay',{yaw:.3}],[-64,23,'hay',{yaw:1.4}],[-110,20,'cart',{yaw:2}],[120,18,'hay',{yaw:.5}],[150,19,'barrel',{}],[154,19.4,'barrel',{}],[-150,20,'crate',{yaw:.3}]]){const[x,z]=P(a,d);L.put(k,x,landH(x,z),z,o)}
  for(const[a,d,yw]of[[-14,30,1.45],[-14,33.7,1.45],[14,30,1.6],[14,33.7,1.6]]){const[x,z]=P(a,d);L.put('fence',x,landH(x,z),z,{yaw:yw})}
  // bunting between posts round the green
  const N=9;for(let i=0;i<N;i++){const a=22+i*(316/(N-1)),b=a+316/(N-1),[x,z]=P(a,25);L.put('stand',x,landH(x,z),z,{yaw:a*RAD+PI,pal:4+i%3});if(i<N-1){const[u,v]=P(b,25),dx=u-x,dz=v-z,l=Math.hypot(dx,dz);L.put('bunt',(x+u)/2,G+5.1,(z+v)/2,{yaw:Math.atan2(-dz,dx),s:[l/8,1.5,1],pal:4+i%3,col:false})}}
  // rocks and the old giant's helmet out in the fields
  for(let i=0;i<40;i++){const a=r()*360,d=60+r()*120,[x,z]=P(a,d),s=.8+r()*1.8;if(noise(x*.05,z*.05)<-.1)continue;L.put('rock'+(r()*3|0),x,landH(x,z)-.25*s,z,{yaw:r()*6.28,s,col:false});keep.push({x,z,r:3})}
  L.put('titanhelm',-66,landH(-66,62)-1.2,62,{yaw:2.2,col:false});keep.push({x:-66,z:62,r:9});
  // people of the village
  const ppl=[[-20,17.6,'farmer','point'],[-16,19.6,'farmer','cheer'],[21,18,'monk','point'],[17,20.2,'farmer','laugh'],[25,17,'farmer','cheer'],[-26,18.4,'monk','idle'],[-52,16.6,'farmer','point'],[58,16.4,'farmer','idle'],[-80,19,'monk','idle'],[95,18,'farmer','point'],[130,20,'farmer','cheer'],[-130,20,'farmer','point'],[172,20,'monk','idle']];
  ppl.forEach(([a,d,k,c],i)=>{const[x,z]=P(a,d);L.npc(k,x,landH(x,z),z,a*RAD+PI,c,{pal:4+i%4,s:.94+.1*(i%3),say:['v0','v1','v2',0,0,'v3'][i]||0})});
  L.spawn={x:0,y:landH(0,21.5),z:21.5,yaw:PI};woods(keep)}
// ---- 1. hay, a crate, a barrel, a house, a cheese
function s1(L){const G=GREEN;L.section('hay',G,'village');
  L.put('mound',0,G,0);
  L.put('bale',0,G+1.1,10.6);L.put('bale',2.1,G+1.1,9.9,{yaw:.3});L.put('bale',2.3,G+2.2,9.3,{yaw:.12});L.to(0,G+1.1,10.6);L.to(2.3,G+2.2,9.3);
  L.put('cart',-6.5,G,9.6,{yaw:.7});L.put('hay',6.4,G,9.6,{yaw:.4});
  const T=G+7.05;L.to(1.9,T-.6,3.7,{r:1.9});
  const cy=T-1.6;L.put('gcrate',-.4,cy,-.9,{yaw:.22});const top=cy+6;L.put('gbarrel',.3,top,-.6,{yaw:.5});const bt=top+6.4;
  const a1=shelf(L,40,5.0,T+1.6);L.to(...a1);const a2=shelf(L,78,4.9,T+3.4);L.to(...a2);const a3=shelf(L,118,5.2,cy+5.0,{ri:3.6});L.to(...a3);
  {const[ax,az]=P(160,5.2);L.put('awn',ax,top-.6,az,{yaw:160*RAD,pal:4});strut(L,160,3.2,4.2,top-.3);L.to(ax,top-.6,az,{up:1});for(let i=0;i<3;i++)L.coin(ax,top+1.6+i*1.1,az)}
  const b1=shelf(L,186,4.9,top+3.4,{ri:3});L.to(...b1);
  const b2=plat(L,'deck',222,5.5,top+4.3,{ri:3});L.to(...b2);L.flag(b2[0],b2[1],b2[2],222*RAD);L.npc('farmer',...P(222,6.3).flatMap((v,i)=>i?[top+4.3,v]:[v]),222*RAD,'point',{pal:6,say:'n_hay'});
  const b3=shelf(L,258,5.1,top+5.9,{ri:3});L.to(...b3);
  // the house on the barrel
  L.put('house1',.3,bt,-.4,{yaw:.45,pal:5});
  const c1=plat(L,'winbox',292,5.4,bt+1.4,{ri:3});L.to(...c1);const c2=shelf(L,325,5.6,bt+3.0,{ri:3});L.to(...c2);const c3=plat(L,'board',358,5.7,bt+4.6,{ri:3});L.to(...c3);
  {const[ax,az]=P(28,5.9);L.put('awn',ax,bt+4.4,az,{yaw:28*RAD,pal:6});strut(L,28,3,4.9,bt+4.7);L.to(ax,bt+4.4,az,{up:1});for(let i=0;i<3;i++)L.coin(ax,bt+6.6+i*1.1,az)}
  const c5=shelf(L,62,6.9,bt+7.9,{ri:3});L.to(...c5);
  const C=bt+8.6+2.24;L.put('cheese',0,bt+8.6,0,{yaw:.4});L.to(...P(66,4.8).flatMap((v,i)=>i?[C,v]:[v]),{r:1.6});
  return C}
// ---- 2. the windmill on the cheese: sacks, a hoist, and a ride on the sails
function s2(L,C){L.section('mill',C,'village');L.wings=C-1;
  L.put('mill',0,C,0,{yaw:.3});L.put('millcap',0,C+26,0,{});
  {const[x,z]=P(74,4.7);L.flag(x,C,z,74*RAD)}{const[x,z]=P(48,4.7);L.npc('farmer',x,C,z,48*RAD,'idle',{pal:2,say:'n_mill'})}{const[x,z]=P(20,4.6);L.put('barrel',x,C,z,{});const[u,w]=P(8,4.7);L.put('sack',u,C+1.22,w,{yaw:.3,o:{bounce:12}})}
  const p1=plat(L,'mstone',112,5.3,C+1.8);L.to(...p1);
  {const[x,z]=P(146,5.6);L.put('sack',x,C+2.6,z,{yaw:146*RAD});L.put('round',x,C+1.36,z,{});strut(L,146,3.6,5.6,C+1.0);L.to(x,C+2.6,z,{up:1})}
  const p3=shelf(L,180,6.4,C+5.2,{ri:3.6});L.to(...p3);const p4=plat(L,'board',268,6.4,C+5.4,{ri:3.6});L.to(...p4,{wing:1});L.arc(p3,p4,5,1.6);
  // the hoist
  {const[x,z]=P(306,6.6),y0=C+5.0,y1=C+10.6;const b=L.body((t,b)=>{b.x=x;b.z=z;b.y=y0+(y1-y0)*ping(t,8);b.yaw=306*RAD},add=>add('pallet',0,0,0));L.put('boom',x,C+14.9,z,{yaw:306*RAD,col:false});L.cord(()=>[x,C+14.9,z],()=>[x,b.y+2.95,z]);L.toBody(b,0,0,0,{mv:1})}
  const p6=plat(L,'deck',338,5.4,C+11.5,{ri:3.4});L.to(...p6);
  const p7=plat(L,'deck',0,4.95,C+14.2,{ri:3.3});L.to(...p7);L.flag(-1.2,C+14.2,4.7,0);
  // the wheel
  const hy=C+27.1,Rw=9,T=27,W=t=>t*2*PI/T;L.body((t,b)=>{b.x=0;b.y=hy;b.z=5.2;b.rz=W(t)},add=>add('sails',0,0,0,{pal:4}),{always:1});
  const bk=[];for(let i=0;i<4;i++){const b=L.body((t,b)=>{const a=W(t)+i*PI/2;b.x=sin(a)*Rw;b.y=hy-cos(a)*Rw-3.5;b.z=7.55;b.rz=sin(t*1.7+i)*.02},add=>add('basket',0,0,0),{always:1});bk.push(b);L.coinOn=L.coinOn||[]}
  L.way.push({many:bk.map(b=>[b,0,0,0]),sec:L.sec,mv:1,ride:{y:C+31.6}});
  for(let i=0;i<7;i++){const a=(35+i*20)*RAD;L.coin(sin(a)*Rw,hy-cos(a)*Rw-2.2,7.55)}
  const B=C+29.6;L.put('sledge',-1.3,C+31.9,4.38);L.put('sledge',1.3,C+31.9,4.38);L.to(0,C+31.9,4.38,{r:2.4});
  return B}
// ---- 3. the clock and bell tower: cogs, the pendulum, ropes, the hand of the clock
function s3(L,B){L.section('clock',B,'noon');L.put('ctower',0,B,0);
  const at=(k,s,u,out,y,o={})=>{const[x,z,A]=sq(s,u,out);L.put(k,x,y,z,{yaw:A,...o});return[x,y,z]};
  const q1=at('sledge',0,3.1,.85,B+3.2);L.to(...q1);
  {const q=at('sledge',1,-2.6,.85,B+4.6);L.to(...q);L.flag(q[0],q[1],q[2],PI/2)}
  const cog=(s,u,out,y,w)=>{const[x,z,A]=sq(s,u,out);L.body((t,b)=>{b.x=x;b.y=y;b.z=z;b.yaw=t*w},add=>{add('cog',0,0,0);for(let i=0;i<3;i++)add('round',99,-99,0,{col:false,s:.01})},{});L.put('cogarm',x,y,z,{yaw:A,col:false});L.to(x,y,z,{r:1.7})};
  cog(1,.6,2.7,B+6.0,.6);cog(1,4.5,2.7,B+7.7,-.6);
  // the pendulum behind
  {const[x,z]=sq(2,2.6,2.6),py=B+20.4,Lr=11;const b=L.body((t,b)=>{const a=.37*sin(t*1.12);b.x=x-sin(a)*Lr*-1;b.y=py-cos(a)*Lr;b.z=z;b.rz=a},add=>add('pend',0,0,0));at('beam',2,2.6,2.6,py+.1,{col:false});L.toBody(b,0,0,0,{mv:1,r:1.5})}
  const d1=at('sledge',3,-2.7,.85,B+10.6);L.to(...d1);
  // two ropes round the corner, a small bell on each
  const rope=(x,y,z,l,yaw,o={})=>{L.put('beam',x,y,z,{yaw,col:false,...o});L.put('bells',x+Math.sin(yaw)*.0,y+.02,z,{col:false,s:.9});return L.rope(x,y-1.5,z,l,{dir:yaw+PI/2,amp:.14})};
  {const[x,z,A]=sq(3,1.6,2.9);const r=rope(x,B+18.2,z,5,A);L.way.push({rope:r,sec:L.sec});const[u,w]=P(-45,8.2);const r2=rope(u,B+18.6,w,5,-45*RAD,{s:[1,1,1.35]});L.way.push({rope:r2,sec:L.sec})}
  const e1=at('sledge',0,-2.0,.85,B+12.0);L.to(...e1);const e2=at('sledge',0,-3.9,.95,B+14.6);L.to(...e2);
  // the clock
  const cy=B+19;L.put('clockf',0,cy,3.62,{col:false});for(const s of[1,2,3]){const[x,z,A]=sq(s,0,.02);L.put('clockf',x,cy,z,{yaw:A,col:false});L.put('hand',x+Math.sin(A)*.7,cy,z+Math.cos(A)*.7,{yaw:A,rz:s*1.1,col:false,s:.95});L.put('hand',x+Math.sin(A)*.55,cy,z+Math.cos(A)*.55,{yaw:A,rz:s*2.3+1,col:false,s:[.68,.9,.8]})}
  const hd=(T,ph,s,z)=>L.body((t,b)=>{b.x=0;b.y=cy;b.z=z;b.rz=-(t*2*PI/T+ph)},add=>add('hand',0,0,0,{s}));const h1=hd(20,0,1,4.75),h2=hd(20,PI,1,4.75);L.way.push({many:[[h1,2.4,.22,0],[h2,2.4,.22,0]],sec:L.sec,mv:1,r:1.5,ride:{y:cy+1.1}});
  const e3=at('sledge',0,.8,.85,B+23.7);L.to(...e3);
  // the bell room
  L.put('belfry',0,B+26,0);const F=B+26.4;L.to(.5,F,2.6,{r:1.6});L.flag(1.7,F,1.7,0);L.npc('monk',-1.9,F,-1.4,.6,'cheer',{pal:7,say:'n_bell'});
  const bell=L.bell=L.body((t,b)=>{b.x=0;b.y=B+33.9;b.z=0;b.rz=.42*sin(t*1.5)},add=>add('bell',0,0,0,{s:.74}));
  const f1=at('shelf',1,1.9,1.05,F+2.0);L.to(...f1);const f2=at('shelf',2,-2.4,1.05,F+4.0);L.to(...f2);const f3=at('shelf',2,1.3,1.05,F+6.3);L.to(...f3);
  const W=B+36;L.to(-1.5,W,-3.2,{r:1.6});return W}
// ---- 4. washing day on the crooked houses
function s4(L,W){L.section('wash',W,'noon');
  L.put('house0',.3,W,.4,{yaw:.12,pal:6});L.put('house1',0,W+5.9,0,{yaw:1.9,rx:.03,pal:5});L.put('house2',.2,W+14.7,0,{yaw:3.4,rz:-.035,pal:4});L.put('house1',-.2,W+20.5,.2,{yaw:5.1,rx:-.035,rz:.02,pal:6});L.put('house0',0,W+29.3,0,{yaw:.7,rz:.03,pal:5});
  const post=(a,r,y,h=5)=>{const[x,z]=P(a,r);L.put('wpole',x,y,z,{col:false,s:[1.2,h/5,1.2]})};
  // a sheet on four cords; the cords run to the houses
  const sheet=(k,a,r,y,v,pal)=>{const[x,z]=P(a,r);L.put('sheet'+k,x,y,z,{yaw:a*RAD,pal,o:{bounce:v}});const A=a*RAD;for(const[u,w]of[[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]]){const X=x+cos(A)*u+sin(A)*w,Z=z-sin(A)*u+cos(A)*w,l=Math.hypot(X,Z);L.line([X/l*2.6,y+(w<0?1.6:4.2),Z/l*2.6],[X,y+.35,Z])}L.to(x,y,z,{up:1,r:1.7});for(let i=0;i<3;i++)L.coin(x,y+v*v/56*(.5+i*.2)+.8,z);return[x,y,z]};
  const wash=(a,b,y,r=6.6,pal=4)=>{const[x0,z0]=P(a,r),[x1,z1]=P(b,r),dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz);L.put('wash',(x0+x1)/2,y,(z0+z1)/2,{yaw:Math.atan2(-dz,dx),s:[l/8,1,1],pal,col:false});for(const[aa,x,z]of[[a,x0,z0],[b,x1,z1]]){L.line([x,y+.02,z],[x*.38,y+1.4,z*.38])}};
  L.put('tub',-3,W,-3.1);L.put('bucket',-3.6,W,-2.0);L.npc('farmer',3.2,W,-3.3,PI,'idle',{pal:8,say:'n_wash'});
  sheet(0,238,8.0,W+1.0,19,4);sheet(1,282,8.6,W+6.0,19,5);
  const g3=plat(L,'deck',322,7.0,W+11.4,{ri:3});L.to(...g3);L.flag(g3[0],g3[1],g3[2],322*RAD);
  const g4=plat(L,'winbox',352,6.4,W+13.2,{ri:2.5});L.to(...g4);const g5=plat(L,'round',22,6.6,W+14.8,{ri:3});L.to(...g5);
  sheet(2,58,8.4,W+15.0,21.5,6);
  const g7=plat(L,'deck',98,7.0,W+21.4,{ri:3});L.to(...g7);L.flag(g7[0],g7[1],g7[2],98*RAD);
  const g8=plat(L,'chim',130,6.4,W+23.2,{});strut(L,130,2.6,5.6,W+21);L.to(...g8);const g9=plat(L,'deck',164,6.8,W+25.0,{ri:2.6});L.to(...g9);
  {const[x,z]=P(168,8.8),[u,w]=P(268,8.9);post(168,8.8,W+29.8,5);const l=L.zip([x,W+29.4,z],[u,W+24.6,w],{sag:.6,v:15});L.way.push({zip:l,sec:L.sec});L.put('beam',u,W+24.6,w,{yaw:268*RAD,col:false,s:[1,1,1.5]});for(let i=1;i<6;i++){const k=i/6;L.coin(x+(u-x)*k,W+29.4-4.8*k-1.6-.6*4*k*(1-k),z+(w-z)*k)}}
  sheet(0,287,9.4,W+20.8,21.5,4);
  const g11=plat(L,'deck',326,7.4,W+27.2,{ri:3});L.to(...g11);const g12=plat(L,'round',350,9.4,W+28.9,{ri:3});L.to(...g12);
  sheet(1,4,14.8,W+30.4,24.5,5);
  wash(28,80,W+9,6.8,4);wash(100,150,W+8,7,6);wash(150,205,W+13,7,5);wash(200,250,W+17,7,4);wash(36,84,W+23.6,7.4,5);wash(205,250,W+27.4,7,8);wash(40,95,W+30,7,4);
  return W+38.3}
// ---- 5. the sleeping giant
function s5(L,Y){L.section('giant',Y,'cloud');L.giant=Y;const pal=9;
  L.put('pillow',0,Y,0,{pal:4});L.put('glegs',0,Y,0,{pal});
  L.to(5.4,Y-.55,9.4,{r:2.6,dyOK:1.1});L.put('book',6.5,Y-.1,9.6,{yaw:.5,pal:4});L.put('book',6.4,Y+.45,9.6,{yaw:.1,pal:5});L.to(6.3,Y+.45,9.6,{r:1.3});L.flag(8.6,Y-.7,7.4,0);
  // feet and wiggling toes
  const foot=(x,y,z,yaw)=>{L.put('gfoot',x,y,z,{yaw});const c=cos(yaw),s=sin(yaw);for(let i=0;i<5;i++){const lx=2.35-(i>2?.12*(i-2):0),lz=-1.0+i*.5;const b=L.body((t,b)=>{b.x=x+c*lx+s*lz;b.y=y-.22;b.z=z-s*lx+c*lz;b.yaw=yaw;b.rz=.16+.22*Math.max(0,sin(t*2.1+i*.55+yaw))**2},add=>add('gtoe',0,0,0,{s:i===(yaw>1?4:0)?1.15:.86}));}};
  foot(1.9,Y+1.75,9.7,0);foot(-1.7,Y+3.3,9.4,PI);L.to(2.4,Y+1.75,9.7,{r:1.5});L.to(-1.2,Y+3.3,9.4,{r:1.5});
  // the breath of a sleeper: 6 s, first in, then out
  const T=6.2,br=t=>.5-.5*cos(t*2*PI/T);L.breath=t=>{const u=(t/T)%1;return u>.5?sin((u-.5)*2*PI):0};
  const belly=L.belly=L.body((t,b)=>{const k=br(t);b.x=0;b.y=Y+.32*k;b.z=.30*k},add=>{add('gbelly',0,0,0,{pal});for(const[x,y]of[[1.7,4.2],[-1.7,6.6],[1.7,9]])add('gbutton',x,y,6.55,{s:[1,1,1.5]});for(const[x,y,z]of[[-1.7,4.2,5.35],[1.7,6.6,6.05]])add('gbutton',x,y,z,{s:[1,1,.8],col:false});add('garm',-.9,.5,0,{pal});add('ghand',-2.55,13.2,8.0,{yaw:-1.2})},{always:1});
  L.put('garm2',0,Y,0,{pal});
  L.toBody(belly,1.7,5.3,7.0,{r:1.2});L.toBody(belly,-1.7,7.7,7.0,{r:1.2});L.toBody(belly,1.7,10.1,7.0,{r:1.2});L.toBody(belly,-2.4,13.2,8.3,{r:1.9});
  // head, cap, moustache
  const hy=Y+19.4;const head=L.body((t,b)=>{b.x=0;b.y=hy+.2*br(t-.4);b.z=0;b.rx=-.16-.03*br(t)},add=>{add('ghead',0,0,0);add('gcap',0,6.2,.2,{pal,s:.92,rx:-.06});add('pompon',-8.9*.92,6.2+.9,.0,{pal})},{always:1});L.head=head;
  for(const s of[-1,1])L.body((t,b)=>{const o=[0,0,0];head.toWorld(s*.15,2.35,4.75,o);b.x=o[0];b.y=o[1];b.z=o[2];b.yaw=s>0?0:PI;b.rx=0;b.rz=.55*L.breath(t)*(1+.25*sin(t*31))},add=>add('gmou',0,0,0,{s:1}),{always:1});
  // the updraught in front of his face
  L.zones.push({kind:'breath',x:-1.9,y0:Y+12.6,y1:Y+29.5,z:8.8,r:2.7,step(h,p,t,g){const k=L.breath(t);if(k<.05||p.y<this.y0||p.y>this.y1)return;const d=Math.hypot(p.x-this.x,p.z-this.z);if(d>this.r+.9)return;if(p.st!=='run'&&p.st!=='tum'&&p.st!=='dive')return;const f=Math.min(1,(this.r+.9-d)/.9);const top=Math.min(1,(this.y1-p.y)/3),v=13.5*f*top;if(p.gr){if(k>.25){p.leap(p.vx,7,p.vz);p.boost=0;g?.snd?.('whoosh')}return}if(p.vy<v)p.vy+=(v-p.vy)*Math.min(1,h*(6+k*8))+37*h*f;p.y0=p.peak=p.y;p.fl=.64;if(p.st==='tum')p.set('run');p.vx+=(this.x-p.x)*h*2.2;p.vz+=(this.z+(p.y>this.y0+9?-1.5:0)-p.z)*h*2.2}});
  for(let i=0;i<6;i++)L.coin(-1.9+sin(i)*.5,Y+15.5+i*2.1,8.6+cos(i)*.4);
  L.toBody(head,-.8,6.85,4.3,{r:1.8,wait:T,lift:1});L.flag(1.9,hy+6.95,4.75,0);
  L.toBody(head,-8.9*.92,7.2,0,{up:1,r:1.4});L.toBody(head,-3.0,11.7,-.2,{r:1.6});
  return hy+12.4}
// ---- 6. the ship on his head
function s6(L,Y){L.section('ship',Y,'gold');const yaw=-1.0,c=cos(yaw),s=sin(yaw);
  const S=L.ship=L.body((t,b)=>{b.x=0;b.y=Y+.10*sin(t*.7);b.z=0;b.yaw=yaw;b.rx=.016*sin(t*.55);b.rz=.012*sin(t*.43+1)},add=>{add('hull',0,0,0,{pal:4});add('mast',1,6,0);add('mast',-11.4,9.1,0,{s:[.7,.62,.7]});add('yard',1,12.6,0);add('yard',1,18.4,0,{s:[1,1,.74]});add('ssail',1.1,18.3,0,{s:[.8,.62,.72],pal:0,col:false});add('crow',1,21.9,0);add('fflag',1,26.6,0,{pal:4,col:false,s:1.3});add('ssail',-11.3,20.0,0,{s:[.7,.8,.5],pal:0,col:false});add('wheelS',-8.2,9.1,0);add('crate',-4.6,6.2,-2.2,{yaw:.3});add('crate',-4.4,7.2,-2.3,{yaw:.7,s:.8});add('crate',-3.4,6.1,-2.4,{yaw:.1});add('barrel',4.4,6.2,-2.0);add('barrel',5.2,6.3,-1.7);add('gcannon',12.4,7.9,0,{s:.94});add('board',2.35,15.3,1.2,{yaw:PI/2,s:[.62,1,1]})},{always:1});
  const w=(x,y,z)=>S.toWorld(x,y,z,[0,0,0]);
  // wings of sailcloth
  for(const q of[1,-1])L.body((t,b)=>{const p=w(-5.5,5.6,q*3.2);b.x=p[0];b.y=p[1];b.z=p[2];b.yaw=yaw+(q<0?PI:0);b.rx=-.12+.30*sin(t*1.3)},add=>add('swing',0,0,0,{pal:0,s:[q,1,1].map(v=>Math.abs(v)*1.05),col:false}),{always:1});
  // oars that row
  const oar=(x,y,ph,rt)=>{const b=L.body((t,b)=>{const a=t*1.15+ph,p=w(x+.7*sin(a),y+.55*cos(a),6.0);b.x=p[0];b.y=p[1];b.z=p[2];b.yaw=yaw},add=>add('oar',0,0,0));if(rt)L.toBody(b,0,0,0,{mv:1,r:1.3})};
  oar(-2.0,1.7,0,1);oar(.9,3.2,1.2,1);oar(3.8,4.7,2.4,1);oar(6.4,5.2,3.6,0);
  for(let i=0;i<4;i++)L.body((t,b)=>{const a=t*1.15+i*1.2,p=w(-2+i*2.9+.7*sin(a),2.2+.55*cos(a),-6.0);b.x=p[0];b.y=p[1];b.z=p[2];b.yaw=yaw+PI},add=>add('oar',0,0,0));
  L.toBody(S,3.4,6.1,1.2,{r:2.2});{const f=w(5.6,6.3,0);L.flag(f[0],f[1],f[2],yaw+PI/2)}
  L.npc('brute',0,0,0,0,'cheer',{pal:0,b:S,l:[7.6,6.6,-.6],ly:-1.2,say:'n_ship',s:.95});L.npc('farmer',0,0,0,0,'idle',{pal:0,b:S,l:[-8.9,9.1,0],ly:PI/2,s:1});L.npc('brute',0,0,0,0,'laugh',{pal:3,b:S,l:[-1.8,6.05,-1.6],ly:.6,s:.92});
  L.toBody(S,-7.1,8.58,1.9,{r:.9});L.toBody(S,-8.4,9.1,1.6,{r:1.6});
  // stay between the masts, a rope to swing on
  L.cord(()=>w(-11.4,20.6,0),()=>w(1,19.6,0),1.2);const r=L.rope(-3.3,20.0,.6,9.2,{b:S,dir:yaw+PI/2,amp:.12});L.way.push({rope:r,sec:L.sec});
  L.toBody(S,1,12.6,2.6,{r:1.5});L.toBody(S,2.35,15.3,1.2,{r:1.1});L.toBody(S,1,18.4,2.4,{r:1.4});L.toBody(S,1.0,21.9,1.1,{r:1.3});L.crow={b:S,l:[1,21.9,0]};
  {const f=w(1,21.9,0);L.flag(f[0],f[1],f[2]+.2,yaw)}
  // line from the crow's nest into the mouth of the cannon
  {const a=w(2.7,24.5,0),b=w(11.6,13.2,0);L.put('post',...w(2.6,24.9,0),{s:[.7,2.9,.7],col:false});const l=L.zip(a,b,{v:16,sag:.5});l.drop=1;L.way.push({zip:l,sec:L.sec});for(let i=1;i<6;i++){const k=i/6;L.coin(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-1.7-2*k*(1-k),a[2]+(b[2]-a[2])*k)}}
  const Y7=Y+35;const mouth=w(12.4,7.9+2.45,0);const Z={kind:'cannon',x:mouth[0],y:mouth[1],z:mouth[2],T:0,step(h,p,t,g){if(p.st==='fly'){return}const d=Math.hypot(p.x-this.x,p.z-this.z);if(this.T>0){this.T-=h;p.x=this.x;p.z=this.z;p.y=this.y-1.2;p.vx=p.vy=p.vz=0;p.st='lock';if(this.T<=0){p.y=this.y+.3;p.peak=p.y0=p.y;p.throwTo(5.2,Y7+.1,4.4,3.1,22);g?.boom?.(this)}return}if(d<1.75&&p.y<this.y+1.9&&p.y>this.y-1.2&&(p.st==='run'||p.st==='tum'||p.st==='dive')){this.T=1.0;p.gr=false;p.gb=null;p.set('lock');g?.fuse?.(this)}}};L.zones.push(Z);L.cannon=Z;
  L.way.push({cannon:1,x:5.2,y:Y7,z:4.4,r:3,sec:L.sec});
  return Y7}
// ---- 7. the library on a carpet
function s7(L,Y){L.section('books',Y,'dusk');
  L.put('carpet',0,Y,0,{pal:7});L.put('bbook',0,Y+1.5,0,{yaw:.32,pal:4});L.put('bbook',.1,Y+3,.1,{yaw:-.22,pal:0});for(let i=0;i<5;i++)L.put('case',(i%2?.12:-.1),Y+3+i*5.2,(i%2?-.08:.1),{yaw:i*.7});
  L.flag(6.9,Y,2.2,1.0);L.npc('monk',-6.4,Y,3.8,.6,'idle',{pal:7,say:'n_book'});L.put('candle',6.9,Y,-4.6);L.put('candle',-6.9,Y,-4.4);L.put('candle',-6.8,Y,4.8);L.put('book',-5.6,Y+.55,-4.6,{yaw:.6,pal:5});L.put('book',-5.5,Y+1.1,-4.5,{yaw:.2,pal:6});
  L.candles=[[6.9,Y+2.3,-4.6],[-6.9,Y+2.3,-4.4],[-6.8,Y+2.3,4.8]];
  L.to(...P(69,4.6).flatMap((v,i)=>i?[Y+1.5,v]:[v]),{r:1.1});L.to(...P(38,4.6).flatMap((v,i)=>i?[Y+3,v]:[v]),{r:1.1});
  // books that slide out of the shelves in turn
  const slide=(a,y,T,ph,pal)=>{const b=L.body((t,b)=>{const u=ping(t+ph,T,.35),r=2.35+2.65*u;b.x=sin(a*RAD)*r;b.z=cos(a*RAD)*r;b.y=y;b.yaw=a*RAD},add=>add('book',0,0,0,{pal}));L.toBody(b,0,0,.3,{mv:1,r:1.3,out:1})};
  slide(62,Y+4.5,6,0,4);slide(98,Y+6.1,6,-1.1,0);slide(134,Y+7.7,6,-2.2,6);
  const h0=shelf(L,172,4.7,Y+9.2,{ri:3});L.to(...h0);
  // the ladder rolls round the case
  {const b=L.body((t,b)=>{const a=(205+82*ping(t,10,.12))*RAD;b.x=sin(a)*4.3;b.z=cos(a)*4.3;b.y=Y+10.4;b.yaw=a},add=>add('ladder',0,0,0));L.toBody(b,0,0,.55,{mv:1,r:1.2,ride:{ang:270}})}
  // open books that float
  const fl=(a,r,y,ph,w,pal)=>{const[x,z]=P(a,r),b=L.body((t,b)=>{b.x=x;b.z=z;b.y=y+.32*sin(t*1.2+ph)+(b.dn||0);b.yaw=a*RAD+w*sin(t*.6+ph);b.rz=.04*sin(t*1.6+ph)},add=>add('obook',0,0,0,{pal}));L.toBody(b,0,0,0,{mv:1,r:1.3})};
  fl(306,6.3,Y+12.0,0,.3,4);fl(342,7.2,Y+13.6,1.6,.4,5);fl(16,7.2,Y+15.2,3.1,.3,0);
  // the book whose page throws you
  {const a=82,[x,z]=P(a,7.0),y=Y+16.4;L.put('obook',x,y,z,{yaw:a*RAD+PI/2,s:1.5,pal:7});strut(L,a,3,5.2,y-.6);const to=P(150,6.2),A=a*RAD+PI/2;const Z={kind:'page',x,y,z,T:-1,k:0,step(h,p,t,g){if(this.T>=0){this.T+=h;if(this.T>1.4)this.T=-1;return}const lx=cos(A)*(p.x-x)-sin(A)*(p.z-z);if(p.gr&&Math.abs(p.y-y)<.6&&Math.hypot(p.x-x,p.z-z)<3.0&&p.stT>.18){this.T=0;p.throwTo(to[0],Y+22.6,to[1],1.55,24);g?.snd?.('page')}}};L.zones.push(Z);L.body((t,b)=>{const T=Z.T,k=T<0?0:T<.35?T/.35:Math.max(0,1-(T-.7)/.6);b.x=x;b.y=y+.05;b.z=z;b.yaw=A;b.rz=k*k*(3-2*k)*2.6},add=>add('page',0,0,0,{s:.95,col:false}));L.to(x,y,z,{r:2,page:1})}
  {const[x,z]=P(150,6.2);L.put('deck',x,Y+22.4,z,{yaw:150*RAD,s:1.2});strut(L,150,3,6.6,Y+22);L.to(x,Y+22.4,z,{r:2});L.flag(x,Y+22.4,z,150*RAD);const[u,w]=P(164,7.0);L.put('candle',u,Y+22.4,w,{s:.7});L.candles.push([u,Y+24,w]);const[u2,w2]=P(140,6.4);L.npc('monk',u2,Y+22.4,w2,150*RAD,'laugh',{pal:5})}
  slide(188,Y+23.8,5.4,0,8);slide(224,Y+25.3,5.4,-1.3,6);
  {const[x,z]=P(260,6.9);L.put('cushion',x,Y+26.0,z,{yaw:260*RAD,pal:7,o:{bounce:20}});const b=L.put('obook',x,Y+25.2,z,{yaw:260*RAD,pal:4,col:false});L.to(x,Y+26,z,{up:1,r:1.3});for(let i=0;i<3;i++)L.coin(x,Y+28.6+i*1.2,z)}
  return Y+29}
// ---- 8. the dragon's rock and the nest
function s8(L,Y){L.section('nest',Y,'night');L.put('mstone',0,Y+1.3,0,{s:[4.7,3.0,4.7]});L.props[L.props.length-1].cols.length=1;
  const B=Y+1.3;L.put('spire',0,B-.3,0,{s:[1,1.06,1]});L.to(...P(278,5.2).flatMap((v,i)=>i?[B,v]:[v]),{r:1.4});{const[x,z]=P(296,5.1);L.flag(x,B,z,296*RAD)}
  for(const[a,r,s]of[[330,5.2,1],[20,5.0,.8],[60,5.3,1.1],[118,5.1,.9]]){const[x,z]=P(a,r);L.put('gold',x,B,z,{s,yaw:a})}{const[x,z]=P(354,5.1);L.put('bones',x,B,z,{yaw:1,col:false});const[u,w]=P(240,5.0);L.put('bones',u,B,w,{yaw:2.4,col:false})}
  const rl=(a,r,y,o={})=>{const q=plat(L,'rledge',a,r,y);L.to(...q,o);return q};
  rl(316,5.0,B+1.7);rl(352,5.0,B+3.4);rl(28,4.9,B+5.0);rl(80,5.6,B+5.4,{wing:1});
  // the mother lies round the rock, tail down, head on the nest
  const N=20,sc=3.5,len=10*sc,pts=[];const top=B+25.4;{let a=196*RAD,y=top+1.4,r=6.4;const st=len/19;for(let i=0;i<N;i++){pts.push([sin(a)*r,y,cos(a)*r]);const f=i/19;const dy=i<3?.55:i<16?.98:.62;const h=Math.sqrt(Math.max(.1,st*st-dy*dy));a+=h/r;y-=dy;const R=4.0-(y-B)/24*1.3;const rt=i<2?6.2:R+2.35*(1-f*.42)*(1-.25*f);r+=(rt-r)*.5}}
  L.dragon={pts,sc};const RK=[[0,.3],[.06,.27],[.15,.36],[.26,.6],[.36,.68],[.46,.55],[.56,.42],[.72,.26],[.88,.13],[1,.05]];const rad=s=>{for(let i=1;i<RK.length;i++)if(s<=RK[i][0]){const u=(s-RK[i-1][0])/(RK[i][0]-RK[i-1][0]);return(RK[i-1][1]+(RK[i][1]-RK[i-1][1])*u)*sc}return .1};
  for(let i=0;i<N-1;i++){const p=pts[i],q=pts[i+1],s=(i+.5)/19,r=Math.max(.26,Math.min(rad(i/19),rad((i+1)/19))*.93-.10);const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d);L.solidCap(p,q,r,{mat:'soft',noGrab:0,dragon:1})}
  // a flat strip along her spine, so that feet find a hold on the round back
  {const tp=i=>[pts[i][0],pts[i][1]+Math.max(.34,rad(i/19)*.93)+.03,pts[i][2]];for(let i=18;i>2;i--){const p=tp(i),q=tp(i-1),d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d),w=Math.max(.45,Math.min(1.0,rad(i/19)*.66)),yaw=Math.atan2(d[0],d[2]),rx=-Math.asin(d[1]/l),n=rot([],yaw,rx);const cx=(p[0]+q[0])/2,cz=(p[2]+q[2])/2,cr=Math.hypot(cx,cz),put=(hw,inw,dn)=>L.solid('b',[hw,.15,l/2+.16],[cx-n[1]*.15-cx/cr*inw,(p[1]+q[1])/2-n[4]*.15-dn,cz-n[7]*.15-cz/cr*inw],{yaw,rx,mat:'soft',dragon:1});put(w+.2,.2,0);put(1.2,1.35,.48)}}
  const tail=pts[18];rl(Math.atan2(pts[19][0],pts[19][2])/RAD-22,6.0,pts[19][1]-1.5);
  for(const i of[17,15,13,11,9,7,6,5,4,3]){const p=pts[i],r=Math.max(.34,rad(i/19)*.93);L.to(p[0],p[1]+r,p[2],{r:2})}
  const nt=B+26.3;L.put('nest',0,nt,0,{});L.nest={x:0,y:nt-.45,z:0};L.to(0,nt-.45,0,{r:2.6,end:1});
  L.goal={x:0,y:nt-.45,z:0}}
// coins between the still points of the route
function trail(L){const W=L.way;for(let i=0;i+1<W.length;i++){const a=W[i],b=W[i+1];if(a.x===undefined||b.x===undefined||a.b||b.b||a.up||b.up||a.page||b.wing||b.cannon||a.sec!==b.sec&&0)continue;const d=Math.hypot(b.x-a.x,b.z-a.z);if(d<1.8)continue;L.sec=a.sec;const n=d>4?3:2;for(let k=1;k<=n;k++){const t=k/(n+1),h=Math.max(0,b.y-a.y)*.35+.7;L.coin(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t+.95+h*4*t*(1-t),a.z+(b.z-a.z)*t)}}}
// golden feathers, three to a stretch, off the straight way
function feathers(L){const S=L.secs.map(s=>s.y),f=(i,x,y,z)=>{L.sec=i;L.feather(x,y,z)},p=(i,a,r,y)=>{const[x,z]=P(a,r);f(i,x,y,z)},G=GREEN,w=(x,y,z)=>L.ship.toWorld(x,y,z,[0,0,0]);
  p(1,-72,18,G+4.9);p(1,200,5.4,G+6.3);p(1,52,20.5,G+6.0);
  {const C=S[2];p(2,250,4.7,C+1.1);p(2,8,4.7,C+4.4);p(2,306,9.0,C+12.2)}
  {const B=S[3];const q=sq(2,2.6,5.3);f(3,q[0],B+10.9,q[1]);f(3,3.1,B+21.6,4.9);f(3,-2.0,B+29.3,-2.0)}
  {const W=S[4];p(4,238,8.0,W+9.4);p(4,164,9.6,W+26.6);p(4,98,9.8,W+22.8)}
  {const Y=S[5];f(5,-3.5,Y+.6,-8.6);f(5,8.9,Y+6.9,5.8);const q=L.head.toWorld(0,7.9,-4.6,[0,0,0]);f(5,...q)}
  f(6,...w(13.4,11.2,1.2));f(6,...w(1,13.8,-5.4));f(6,...w(-12.2,10.3,-2.3));
  {const Y=S[7];f(7,-7,Y+1.1,-3.2);p(7,206,5.3,Y+11.9);p(7,342,10.0,Y+15.0)}
  {const B=S[8]+1.3,t=L.dragon.pts[19];p(8,96,5.2,B+1.2);f(8,t[0]*1.12,t[1]+1.7,t[2]*1.12);{const n=L.nest;f(8,n.x-3.5,n.y+1.9,n.z-3.3)}}}
