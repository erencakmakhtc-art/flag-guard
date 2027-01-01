// node build/men.mjs -> data/men.z: the foot soldiers of Absurd Arena: Capture the Flag with their clips, bow and arrows, and the golden crown of Absurd Arena: Crown, taken as they are from the finished packs of those games.
import fs from 'fs';import zlib from 'zlib';import {mesh} from '../src/zip.js';
const here=new URL('.',import.meta.url).pathname,ab=b=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length);
const open=async f=>{const o=Buffer.from(await mesh(ab(fs.readFileSync(here+f)))),n=o.readUInt32LE(0);return{h:JSON.parse(o.subarray(4,4+n)),d:o.subarray(4+n)}};
const A=await open('../../bayrak-kapma/data/army.z'),C=await open('../../crown/data/army.z');
const P=[];let N=0;const put=b=>{while(N%4){P.push(Buffer.from([0]));N++}const o=N;P.push(Buffer.from(b));N+=b.length;return o};
const H={clips:{},fps:A.h.fps,J:A.h.J,PAR:A.h.PAR},F=[];
const take=(S,k,n=k)=>{const m=S.h[k],c=(o,l)=>S.d.subarray(o,o+l),r={n:m.n,ni:m.ni,s:m.s};const g=(q,ch,b)=>{r[q]=put(c(m[q],m.n*ch*b));F.push([r[q],m.n,ch,b])};g('p',4,2);g('nn',4,1);g('c',4,1);g('e',4,1);g('b',4,1);if(m.u>=0)g('u',2,2);else r.u=-1;r.i=put(c(m.i,m.ni*2));F.push([r.i,m.ni,1,2]);H[n]=r};
for(const k of['knight','spear','archer','brute'])for(const q of['2','1','0','0_f'])take(A,k+q);for(const k of['shield','bow','arrow','fp_hand','fp_handl','fp_hook'])take(A,k);take(C,'cr_gold');
for(const k in A.h.clips){if(k==='mTaunt')continue;const c=A.h.clips[k],o=put(A.d.subarray(c.o,c.o+c.n*136));H.clips[k]={...c,o};F.push([o,c.n,68,2])}
const D=Buffer.concat(P),ref=Buffer.from(D);for(const[o,n,c,b]of F){const s=Buffer.from(D.subarray(o,o+n*c*b));for(let k=0;k<c;k++){let v=0;for(let i=0;i<n;i++){if(b===1){const x=s[i*c+k];D[o+k*n+i]=x-v&255;v=x}else{const x=s.readUInt16LE((i*c+k)*2);let d=x-v&65535;if(d>32767)d-=65536;v=x;const z=(d<<1^d>>31)&65535;D[o+k*n*2+i]=z&255;D[o+k*n*2+n+i]=z>>8}}}}
H.F=F;let h=Buffer.from(JSON.stringify(H));while(h.length%4)h=Buffer.concat([h,Buffer.from(' ')]);const l=Buffer.alloc(4);l.writeUInt32LE(h.length);const z=zlib.deflateRawSync(Buffer.concat([l,h,D]),{level:9,memLevel:9});fs.writeFileSync(here+'../data/men.z',z);
if(!Buffer.from(await mesh(ab(z))).subarray(4+h.length).equals(ref))throw Error('round trip');console.log('men.z',(z.length/1024|0)+'KB',Object.keys(H).length,Object.keys(H.clips).join(' '));
