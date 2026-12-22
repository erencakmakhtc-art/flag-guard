import fs from 'fs';import {zlibSync} from 'fflate';
export function pack(models,file){let off=0;const H={},bufs=[];const put=t=>{const b=Buffer.from(t.buffer,t.byteOffset,t.byteLength);const p=(4-b.length%4)%4;bufs.push(b,Buffer.alloc(p));const o=off;off+=b.length+p;return o};
 for(const [n,m] of Object.entries(models)){const nv=m.pos.length/3;let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<m.pos.length;i++){lo[i%3]=Math.min(lo[i%3],m.pos[i]);hi[i%3]=Math.max(hi[i%3],m.pos[i])}
  const s=Math.max(...hi.map((h,i)=>Math.max(Math.abs(h),Math.abs(lo[i]))));const P=new Int16Array(nv*4),N=new Int8Array(nv*4),C=new Uint8Array(nv*4);for(let i=0;i<nv;i++){for(let k=0;k<3;k++){P[i*4+k]=Math.round(m.pos[i*3+k]/s*32767);N[i*4+k]=Math.round(m.nor[i*3+k]*127)}for(let k=0;k<4;k++)C[i*4+k]=Math.round(Math.min(1,Math.max(0,m.col[i*4+k]))*255)}
  const h={nv,ni:m.idx.length,s,lo,hi,p:put(P),n:put(N),c:put(C),i:put(new Uint16Array(m.idx))};if(nv>65535)throw n+' too big';
  if(m.si){h.si=put(new Uint8Array(m.si));const w=new Uint8Array(m.sw.length);for(let i=0;i<nv;i++){let r=255;for(let k=1;k<4;k++){w[i*4+k]=Math.round(m.sw[i*4+k]*255);r-=w[i*4+k]}w[i*4]=r}h.sw=put(w)}
  if(m.ex)h.ex=m.ex;H[n]=h;console.log(n.padEnd(14),nv,'v',m.idx.length/3,'t')}
 const hj=Buffer.from(JSON.stringify(H));const l=Buffer.alloc(4);l.writeUInt32LE(hj.length);const pad=Buffer.alloc((4-hj.length%4)%4,32);l.writeUInt32LE(hj.length+pad.length);const z=zlibSync(Buffer.concat([l,hj,pad,...bufs]),{level:9});fs.writeFileSync(file,z);console.log(file,(z.length/1024|0)+' KB')}
