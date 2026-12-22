// Player hands for first person: gloved fingers as rounded tubes, steel on the back of the hand.
// Local space: +x to the elbow, +z the thumb side, +y the back of the hand (right hand); the grip axis is the z axis through 0.
import {tube,M} from './soldiers.mjs';
const F=(m,P,r,o={})=>{const n=P.length,L=[];for(let i=0;i<n;i++)L.push({c:P[i],rx:r[Math.min(i,r.length-1)],m:o.m});const e=P[n-1],d=P[n-2],k=Math.hypot(e[0]-d[0],e[1]-d[1],e[2]-d[2])||1,q=r[Math.min(n-1,r.length-1)];L.push({c:e.map((x,i)=>x+(x-d[i])/k*q*.62),rx:q*.72},{c:e.map((x,i)=>x+(x-d[i])/k*q*.95),rx:q*.2});tube(m,L,M.leather,0,9)};
const arc=(R,a,b,n,z)=>Array.from({length:n},(_,i)=>{const t=(a+(b-a)*i/(n-1))*Math.PI/180;return[Math.cos(t)*R,Math.sin(t)*R,z]});
function cuff(m,dx){const y=.008,z=0,X=(x,a,b)=>({c:[x+.80+dx,y,z],rx:a,rz:b??a});
  m.loft([X(-.775,.030,.040),X(-.752,.040,.046),X(-.730,.046,.048),X(-.706,.050)],{seg:18,axis:'x',m:M.leatherD,b:0});
  m.loft([X(-.722,.052,.054),X(-.71,.060),X(-.688,.062),X(-.680,.058)],{seg:18,axis:'x',m:M.gold,b:0});m.loft([X(-.69,.054),X(-.62,.066),X(-.54,.076),X(-.46,.080)],{seg:18,axis:'x',m:M.steel,b:0});m.loft([X(-.555,.081),X(-.54,.084),X(-.525,.081)],{seg:18,axis:'x',m:M.steelD,b:0});m.loft([X(-.47,.076),X(-.36,.086),X(-.2,.095)],{seg:14,axis:'x',m:M.mail,b:0})}
const plate=(m,P)=>m.loft(P.map(p=>({c:p[0],rx:p[1],rz:p[2],n:3.2})),{seg:16,axis:'x',m:M.steel,b:0,cap0:1,cap1:1});
// closed fist round a grip of radius r
export function fist(m,r=.019){const R=r+.0115;
  m.loft([{c:[.100,.010,0],rx:.024,rz:.034},{c:[.070,.017,0],rx:.027,rz:.040},{c:[.038,.025,0],rx:.024,rz:.045},{c:[.008,.030,0],rx:.018,rz:.045},{c:[-.008,.029,0],rx:.012,rz:.043}].map(q=>({...q,n:2.6})),{seg:16,axis:'x',m:M.leather,b:0,cap1:1});
  plate(m,[[[.082,.034,.002],.008,.026],[[.050,.042,.002],.009,.034],[[.018,.046,.002],.008,.038],[[.004,.045,.002],.005,.037]]);
  for(let i=0;i<4;i++){const z=.034-i*.0225,k=i===3?.9:1;F(m,[[.004,.030,z],[-.012,.0315,z],...arc(R,122,292,6,z)],[.0118*k,.0122*k,.0120*k,.0118*k,.0116*k,.0112*k,.0106*k,.0098*k]);m.ball([-.010,.0375,z],[.012,.0085,.0098],{m:M.steelD,b:0,seg:8,stacks:4})}
  F(m,[[.066,-.002,.030],[.044,-.013,.043],[.018,-.025,.048],[-.004,-.0325,.043],[-.021,-.031,.032]],[.0165,.0155,.0138,.0126,.0112]);cuff(m,.012)}
// three fingers hooked round a string on the z axis, the arrow between the first two, thumb and little finger folded in
export function hook(m){const sh=x=>x>.02?.02+(x-.02)*.80:x,S=P=>P.map(p=>[sh(p[0]),p[1],p[2]]);
  m.loft([{c:[.150,.012,-.002],rx:.024,rz:.034},{c:[.122,.016,-.002],rx:.026,rz:.040},{c:[.092,.018,-.002],rx:.021,rz:.044},{c:[.068,.018,-.002],rx:.016,rz:.043},{c:[.058,.017,-.002],rx:.011,rz:.041}].map(q=>({...q,c:S([q.c])[0],n:2.6})),{seg:16,axis:'x',m:M.leather,b:0,cap1:1});
  plate(m,[[[.134,.036,0],.008,.026],[[.104,.041,0],.008,.034],[[.074,.038,0],.007,.037],[[.062,.034,0],.004,.035]].map(q=>[S([q[0]])[0],q[1],q[2]]));
  for(const[z,z1,k]of[[.031,.0245,1],[.009,.001,1.03],[-.013,-.0205,.98]]){F(m,S([[.066,.018,z],[.046,.0185,z+(z1-z)*.4],[.024,.0165,z1],[.004,.0140,z1],[-.0115,.0065,z1],[-.0135,-.0065,z1],[-.0030,-.0150,z1]]),[.0126*k,  .0126*k,.0120*k,.0114*k,.0109*k,.0104*k,.0098*k]);m.ball([.050,.0275,z],[.013,.0075,.0102],{m:M.steelD,b:0,seg:8,stacks:4})}
  F(m,S([[.070,.014,-.034],[.050,.009,-.0375],[.034,-.006,-.038],[.040,-.020,-.036],[.056,-.022,-.034]]),[.0110,.0108,.0102,.0096,.0088]);
  F(m,S([[.108,-.004,.026],[.086,-.018,.031],[.062,-.0255,.022],[.044,-.0270,.008]]),[.0160,.0145,.0128,.0112]);for(const[z1,k]of[[.0245,1],[.001,1.03],[-.0205,.98]])m.loft([{c:[.036,.0205,z1],rx:.0090*k,rz:.0108*k},{c:[.027,.0245,z1],rx:.0066*k,rz:.0104*k},{c:[.012,.0215,z1],rx:.0062*k,rz:.0090*k}].map(q=>({...q,n:2.4})),{seg:10,axis:'x',m:M.steelD,b:0,cap0:1,cap1:1});cuff(m,.040)}
