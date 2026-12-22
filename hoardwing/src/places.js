// The map: regions, and everything that sits at a fixed spot. x east, z south, metres.
import {fbm,noise,sat,smooth} from './noise.js';
export const WORLD=5120,HALF=2560,N=1024;
export const REG=[ // name, centre, reach
 {id:'home',x:0,z:60,r:430},{id:'meadow',x:120,z:1080,r:800},{id:'frost',x:-60,z:-1330,r:820},{id:'ember',x:1430,z:-120,r:800},{id:'sand',x:-1500,z:60,r:800},
 {id:'rose',x:1230,z:1250,r:760},{id:'karst',x:-1230,z:1330,r:800},{id:'sky',x:-1260,z:-1190,r:640},{id:'storm',x:1330,z:-1420,r:740}];
export const RI=Object.fromEntries(REG.map((r,i)=>[r.id,i]));
const W=new Float32Array(REG.length);
export function weights(x,z,out=W){const wx=x+fbm(x/520,z/520,3,5)*260,wz=z+fbm(x/520,z/520,3,9)*260;let t=0;for(let i=0;i<REG.length;i++){const r=REG[i],d=Math.hypot(wx-r.x,wz-r.z)/r.r;const w=Math.exp(-d*d*4.2);out[i]=w*w+1e-9;t+=out[i]}for(let i=0;i<out.length;i++)out[i]/=t;return out}
export const VOL={x:1430,z:-160,r:640,rim:150,lava:392};
export const LAIR={x:26,z:176,y:300,r:58};
const v=(id,x,z,r,o={})=>({id,x,z,r,...o});
export const VILLAGES=[v('greenmere',-160,1000,75,{task:'herd'}),v('rosewood',1060,1010,65,{task:'lamps'}),v('dunes',-1120,420,65,{task:'lamps'}),v('hollowfrost',-230,-1180,65,{task:'herd'})];
export const POSTS=[v('rime',-60,-1720,60),v('bramble',-1180,1120,55,{min:9}),v('tempest',1090,-1330,55,{min:12}),v('obsidian',1790,360,60)];
export const BEACONS=[v('home',230,350,16),v('meadow',430,980,16),v('frost',260,-1500,16),v('ember',1010,280,16),v('sand',-1650,-150,16),v('rose',1430,1450,16),v('karst',-960,1500,16,{min:14}),v('sky',-1260,-1190,0,{isle:1}),v('storm',1500,-1200,16,{min:14})];
export const PADS=[LAIR,...VILLAGES,...POSTS,...BEACONS.filter(b=>!b.isle)];
