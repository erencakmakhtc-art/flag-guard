// node land.mjs : bakes only the height field to ../data/land.z (after a change of the land in src/terrain.js)
import fs from 'fs';import zlib from 'zlib';import * as W from '../src/terrain.js';import {mesh,land,STEP} from '../src/zip.js';
const here=new URL('.',import.meta.url).pathname;const pk=u=>zlib.deflateRawSync(u,{level:9,memLevel:9});
W.buildTerrain();const N=W.N,M=N*N,u=Buffer.alloc(M*5),v=Int32Array.from(W.H,x=>Math.round(x*STEP));for(let k=0;k<M;k++){const x=k%N,l=x?v[k-1]:0,t=k>=N?v[k-N]:0,q=x&&k>=N?v[k-N-1]:0,d=v[k]-(x&&k>=N?l+t-q:x?l:t),z=(d<<1^d>>31)&65535;u[k]=z&255;u[M+k]=z>>8}
[W.GM,W.WH,W.RD].forEach((a,j)=>{const b=Uint8Array.from(a,x=>Math.round(x*255));for(let k=0;k<M;k++){const x=k%N,p=x?b[k-1]:k>=N?b[k-N]:0;u[(2+j)*M+k]=b[k]-p&255}});
const z=pk(u);fs.writeFileSync(here+'../data/land.z',z);const h=new Float32Array(M),A=[0,1,2].map(()=>new Float32Array(M));await land(z,N,h,A);let e=0;for(let k=0;k<M;k++)e=Math.max(e,Math.abs(h[k]-W.H[k]),Math.abs(A[0][k]-W.GM[k])*.3);console.log('land.z',(z.length/1024|0)+'KB, largest error',e.toFixed(4));
