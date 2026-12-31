// The player's own gloved hands. The right one is built in the gun's space (it never leaves the grip), the left one round a bar along z through 0.
import {V,hex} from './mesh.mjs';import {tube} from './soldiers.mjs';
export const H={gl:[hex(0x6a4a30),0,.58,0,30],glD:[hex(0x3a281b),0,.68,0,30],pad:[hex(0x2a2d33),.1,.5,0],plate:[hex(0x6f7783),.95,.34,0],edge:[hex(0xb9c1cb),1,.26,0],slv:[hex(0xf2f2f2),0,.85,1,6],slvD:[hex(0xa8a8a8),0,.9,1,6],br:[hex(0xe0ae4c),1,.3,0],und:[hex(0x23262c),0,.9,0]};
// finger: rounded tube with a pad of darker leather over each joint and a stitched tip
const F=(m,P,r,o={})=>{const n=P.length,L=[];for(let i=0;i<n;i++)L.push({c:P[i],rx:r[Math.min(i,r.length-1)]});const e=P[n-1],d=P[n-2],k=Math.hypot(e[0]-d[0],e[1]-d[1],e[2]-d[2])||1,q=r[Math.min(n-1,r.length-1)];L.push({c:e.map((x,i)=>x+(x-d[i])/k*q*.62),rx:q*.74},{c:e.map((x,i)=>x+(x-d[i])/k*q*.95),rx:q*.2});tube(m,L,H.gl,0,o.seg||11);
  for(const j of o.cuffs||[]){const a=P[j],b=P[j+1],l=V.len(V.sub(b,a)),R=r[Math.min(j,r.length-1)];tube(m,[{c:V.lerp(a,b,.5-.0016/l),rx:R*1.045},{c:V.lerp(a,b,.5+.0016/l),rx:R*1.045}],H.glD,0,o.seg||11)}};
// builds in a frame of its own: X runs along dir, Y as near to up as it can
function frame(m,O,dir,up,fn){const X=V.norm(dir),Z=V.norm(V.cross(X,up)),Y=V.cross(Z,X),n=m.tris.length;fn();const s=new Set();for(let i=n;i<m.tris.length;i++)for(const v of m.tris[i])if(!s.has(v)){s.add(v);const p=v.p;v.p=[0,1,2].map(k=>O[k]+X[k]*p[0]+Y[k]*p[1]+Z[k]*p[2])}}
// wrist, glove cuff, strap, sleeve with folds and a plate along the top
function forearm(m,W,dir,up){frame(m,W,dir,up,()=>{const X=(x,a,b,mm)=>({c:[x,0,0],rx:a,rz:b??a,m:mm});
  m.loft([X(-.012,.026,.030),X(.012,.0285,.0325),X(.040,.034,.037),X(.062,.0395,.0425),X(.070,.0410,.0440),X(.074,.0385,.0410)],{seg:20,axis:'x',m:H.gl,b:0});
  m.loft([X(.016,.0305,.0345),X(.019,.0325,.0365),X(.033,.0350,.0390),X(.036,.0335,.0375)],{seg:20,axis:'x',m:H.glD,b:0});m.box([.0265,.0365,0],[.022,.006,.022],{m:H.br,e:H.br,b:0,bevel:.0018});m.box([.0265,.0382,0],[.011,.005,.011],{m:H.glD,b:0,bevel:.001});
  const L=[];const n=22;for(let i=0;i<=n;i++){const t=i/n,x=.060+t*.44,f=Math.sin(t*31)*.0011+Math.sin(t*17+1)*.0014,r=.0405+.030*Math.min(1,t*1.25)+f*(1+t);L.push({c:[x,-.002,0],rx:r*.97,rz:r*1.02,f:(a,u,w)=>[u*(1+.018*Math.sin(a*3+t*26)),w*(1+.018*Math.sin(a*4-t*19))]})}
  m.loft([X(.066,.036,.038),X(.058,.0415,.0435),X(.060,.0455,.0470),X(.080,.0470,.0485),X(.084,.0445,.0460)],{seg:22,axis:'x',m:H.slvD,b:0});m.loft(L,{seg:22,axis:'x',m:H.slv,b:0});
  // three overlapping plates on the outside
  for(let i=0;i<3;i++){const x=.112+i*.070,r=.0520+i*.0050;m.loft([X(x,r+.0010),X(x+.004,r+.0060),X(x+.066,r+.0105),X(x+.072,r+.0065)].map(q=>({...q,rz:q.rx*1.03,n:2.5})),{seg:14,axis:'x',a0:-.95,a1:.95,m:H.plate,b:0});m.loft([X(x+.060,r+.0106),X(x+.0655,r+.0117),X(x+.071,r+.0070)].map(q=>({...q,rz:q.rx*1.03,n:2.5})),{seg:14,axis:'x',a0:-.95,a1:.95,m:H.edge,b:0});for(const a of[-.72,.72])m.ball([x+.018,Math.cos(a)*(r+.0085),Math.sin(a)*(r+.0085)*1.03],.0038,{m:H.br,b:0,seg:8,stacks:5})}
  for(const x of[.135,.275])m.loft([X(x,.0545+(x-.1)*.09),X(x+.002,.0565+(x-.1)*.09),X(x+.016,.0575+(x-.1)*.09),X(x+.018,.0555+(x-.1)*.09)],{seg:22,axis:'x',m:H.glD,b:0})})}
const ring=(z,x,y,rx,ry)=>({c:[x,y,z],rx,rz:ry,n:2.5});
// right hand: palm along the right of the grip, three fingers round its front, thumb over the back, one finger on the trigger
export function gripHand(m){
  m.loft([ring(-.098,-.019,-.050,.021,.027),ring(-.078,-.022,-.044,.0225,.033),ring(-.050,-.0245,-.037,.0195,.0405),ring(-.022,-.0265,-.033,.0160,.0425),ring(.004,-.0275,-.031,.0130,.0410),ring(.014,-.0270,-.031,.0085,.0365)],{seg:18,axis:'z',m:H.gl,b:0,cap0:1,cap1:1});
  tube(m,[{c:[-.020,-.020,-.066],rx:.017},{c:[-.012,-.004,-.046],rx:.0165},{c:[-.004,.003,-.034],rx:.0130}],H.gl,0,12);
  // back of the hand: a moulded shield with a bright rim
  m.group(()=>{m.box([0,0,0],[.008,.058,.050],{m:H.pad,e:H.edge,b:0,bevel:.0030});for(let i=0;i<3;i++)m.box([-.0042,-.018+i*.018,0],[.004,.006,.036],{m:H.plate,e:H.edge,b:0,bevel:.0014})},[0,-.08,0],[0,0,0],[-.0425,-.033,-.028]);
  const cz=y=>.004+(y-.022)*.29,el=(y,deg,g=0)=>{const a=deg*Math.PI/180;return[Math.cos(a)*(.0158+.0105+g),y,cz(y)+Math.sin(a)*(.0220+.0100+g)]};
  for(const[y,r,tip]of[[-.0135,.0114,2],[-.0355,.0112,6],[-.0570,.0104,16]]){const L=[];for(const[d,g,dy]of[[208,.0045,.004],[186,.0035,.003],[160,.0020,.002],[133,.0010,.001],[108,.0005,0],[82,.0002,0],[56,0,0],[32,0,0],[tip,0,0]])L.push(el(y+dy,d,g));F(m,L,[r*1.06,r*1.08,r*1.05,r*1.0,r*1.04,r*1.0,r*.98,r*.95,r*.90],{cuffs:[2,5]});const k=el(y+.004,200,.0085);m.ball(k,[.0085,.0098,.0115],{m:H.pad,b:0,seg:10,stacks:6})}
  F(m,[[-.0300,-.0040,-.006],[-.0315,.0010,.014],[-.0275,.0000,.032],[-.0170,-.0060,.0455],[-.0040,-.0098,.0500],[.0060,-.0104,.0500]],[.0120,.0121,.0114,.0108,.0103,.0096],{cuffs:[1,3]});m.ball([-.0385,.0010,.010],[.0080,.0095,.0115],{m:H.pad,b:0,seg:10,stacks:6});
  F(m,[[-.0180,-.010,-.066],[-.0080,.0085,-.048],[.0085,.0155,-.0330],[.0215,.0130,-.0130],[.0262,.0092,.0080],[.0258,.0070,.0220]],[.0165,.0155,.0140,.0128,.0118,.0108],{cuffs:[2,4]});
  forearm(m,[-.0215,-.054,-.104],[-.26,-.40,-.88],[-.45,.85,-.2])}
// left hand under the fore-end: palm below, thumb along the near side, four fingers up the far side. R: radius of what it holds
export function foreHand(m,R=.0285){const P=(x,y,z,a,b)=>({c:[x,y,z],rx:a,rz:b});const d=R-.0285;
  tube(m,[P(.066,-.078-d,-.048,.027,.0205),P(.046,-.067-d,-.030,.034,.0225),P(.024,-.0575-d,-.012,.0405,.0205),P(.002,-.0500-d,0,.0430,.0165),P(-.016,-.0440-d,.003,.0415,.0125),P(-.024,-.0400-d,.003,.0360,.0070)],H.gl,0,18,{ref:[0,0,1]});
  const Rf=R+.0112;for(const[z,r,tip]of[[.0375,.0112,133],[.0138,.0116,126],[-.0100,.0114,128],[-.0330,.0104,140]]){const L=[];for(const[a,g,dz]of[[248,.0050,-.004],[230,.0035,-.002],[208,.0020,0],[188,.0010,0],[168,.0004,0],[150,0,0],[tip,0,0]]){const t=a*Math.PI/180;L.push([Math.cos(t)*(Rf+g),Math.sin(t)*(Rf+g),z+dz])}F(m,L,[r*1.06,r*1.08,r*1.04,r,r*1.03,r*.98,r*.90],{cuffs:[2,4]});const t=226*Math.PI/180;m.ball([Math.cos(t)*(Rf+.0105),Math.sin(t)*(Rf+.0105),z-.002],[.0088,.0088,.0108],{m:H.pad,b:0,seg:10,stacks:6})}
  F(m,[[.0560,-.0560-d,-.0260],[.0500+d,-.0360,-.0050],[.0445+d,-.0130,.0170],[.0400+d,.0040,.0340],[.0360+d,.0140,.0480]],[.0170,.0160,.0140,.0126,.0112],{cuffs:[1,3]});
  forearm(m,[.0690,-.0810-d,-.0520],[.40,-.56,-.73],[.7,.6,-.1])}
