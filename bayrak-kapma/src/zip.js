// Compact game data: arrays are stored as per-channel differences split into byte planes, repeats further back than deflate can see are taken out, then deflated.
import {inflateSync} from 'three/examples/jsm/libs/fflate.module.js';
export async function inflate(u8){if(typeof DecompressionStream!=='undefined')try{return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}catch{}return inflateSync(u8)}
// section: [byte offset, elements, channels, bytes per value]
export function unfilter(u,[o,n,c,b]){const L=n*c*b,s=u.slice(o,o+L);if(b===1){for(let k=0,q=0;k<c;k++){let v=0;for(let i=0;i<n;i++){v=v+s[q++]&255;u[o+i*c+k]=v}}return}
  const w=new Uint16Array(u.buffer,u.byteOffset+o,n*c);for(let k=0;k<c;k++){let v=0;const lo=k*n*2,hi=lo+n;for(let i=0;i<n;i++){const z=s[lo+i]|s[hi+i]<<8;v=v+(z&1?~(z>>1):z>>1)&65535;w[i*c+k]=v}}}
// [length, runs, then per run: plain bytes, copied bytes, how far back], plain bytes last
export function unrun(z){const D=new DataView(z.buffer,z.byteOffset),u=new Uint8Array(D.getUint32(0,true)),n=D.getUint32(4,true);let q=8+n*12,o=0;for(let i=0;i<n;i++){const a=D.getUint32(8+i*4,true),b=D.getUint32(8+(n+i)*4,true),c=D.getUint32(8+(2*n+i)*4,true);u.set(z.subarray(q,q+a),o);q+=a;o+=a;if(b){u.copyWithin(o,o-c,o-c+b);o+=b}}return u}
// rest: called between pieces of work, so a pack that arrives while the game runs does not hold it up
export async function mesh(buf,rest){const u=unrun(await inflate(new Uint8Array(buf))),n=new DataView(u.buffer,u.byteOffset).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(u.subarray(4,4+n)));const q=u.byteOffset%4?u.slice():u;let w=0;for(const s of h.F){unfilter(q,[s[0]+4+n,s[1],s[2],s[3]]);if(rest&&(w+=s[1]*s[2])>6e4){w=0;await rest()}}return q.byteLength===q.buffer.byteLength?q.buffer:q.buffer.slice(q.byteOffset,q.byteOffset+q.byteLength)}
// height field: 16 bit heights (1/STEP m) and three 8 bit masks, each predicted from its left, upper and upper-left neighbours
export const STEP=200;
export async function land(buf,N,H,A){const u=await inflate(new Uint8Array(buf)),M=N*N,v=new Int32Array(M);for(let k=0;k<M;k++){const z=u[k]|u[M+k]<<8,d=z&1?~(z>>1):z>>1,x=k%N,l=x?v[k-1]:0,t=k>=N?v[k-N]:0,q=x&&k>=N?v[k-N-1]:0;v[k]=d+(x&&k>=N?l+t-q:x?l:t);H[k]=v[k]/STEP}
  A.forEach((a,j)=>{const o=(2+j)*M,w=new Uint8Array(M);for(let k=0;k<M;k++){const x=k%N,p=x?w[k-1]:k>=N?w[k-N]:0;w[k]=p+u[o+k]&255;a[k]=w[k]/255}})}
