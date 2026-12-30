// node pack.mjs -> raw/world.bin (props), then node shrink.mjs. The army models come from bayrak-kapma/build.
import fs from 'fs';import {Worker,isMainThread,workerData,parentPort} from 'worker_threads';import {soldier,WEAPONS,shield,bow,hand,M,J,PAR,B} from './soldiers.mjs';import {Mesh} from './mesh.mjs';
const here=new URL('.',import.meta.url).pathname,root=here+'../..';
class Pack{constructor(){this.h={};this.b=[];this.n=0}
  add(ta){while(this.n%4){this.b.push(Buffer.from([0]));this.n++}const o=this.n,b=Buffer.from(ta.buffer,ta.byteOffset,ta.byteLength);this.b.push(b);this.n+=b.length;return o}
  mesh(name,r){const n=r.v.length;let s=0;for(const v of r.v)for(const x of v.p)s=Math.max(s,Math.abs(x));const p=new Int16Array(n*4),nn=new Int8Array(n*4),c=new Uint8Array(n*4),e=new Uint8Array(n*4),b=new Uint8Array(n*4),u=new Int16Array(n*2);let uv=0;
    r.v.forEach((v,i)=>{for(let k=0;k<3;k++){p[i*4+k]=Math.round(v.p[k]/s*32767);nn[i*4+k]=Math.round(v.n[k]*127);c[i*4+k]=Math.round(Math.sqrt(Math.min(1,v.m[0][k]))*255)}c[i*4+3]=Math.round(v.ao*255);e[i*4]=v.m[1]*255;e[i*4+1]=v.m[2]*255;e[i*4+2]=(v.m[3]||0)*255;e[i*4+3]=v.uv?255:0;b[i*4]=v.b[0];b[i*4+1]=v.b[1];b[i*4+2]=Math.round(v.b[2]*255);b[i*4+3]=v.m[4]||0;if(v.uv){uv=1;u[i*2]=v.uv[0]*4096;u[i*2+1]=v.uv[1]*4096}});
    this.h[name]={n,ni:r.i.length,s,p:this.add(p),nn:this.add(nn),c:this.add(c),e:this.add(e),b:this.add(b),u:uv?this.add(u):-1,i:this.add(n>65535?new Uint32Array(r.i):new Uint16Array(r.i))}}
  save(f){let h=Buffer.from(JSON.stringify(this.h));while(h.length%4)h=Buffer.concat([h,Buffer.from(' ')]);const l=Buffer.alloc(4);l.writeUInt32LE(h.length);fs.writeFileSync(f,Buffer.concat([l,h,...this.b]));console.log(f,(this.n/1024|0)+'KB')}}
const what=isMainThread?process.argv[2]||'all':'';
// ambient occlusion is the slow part: spread it over worker threads
if(!isMainThread){const{names,file}=workerData;let L;if(file==='army')L=names.map(n=>{const k=n.slice(0,-1),q=+n.slice(-1);return[n,soldier(k,q),{ao:[18,24,32][q],ground:0}]});else{const{props}=await import('./props.mjs');L=props().filter(p=>names.includes(p[0]))}for(const[n,m,o]of L)parentPort.postMessage([n,m.build(null,o)]);parentPort.postMessage(null)}
const par=(file,names)=>{const W=Math.min(4,names.length),out={};return Promise.all([...Array(W)].map((_,w)=>new Promise((ok,no)=>{const k=new Worker(new URL(import.meta.url),{workerData:{file,names:names.filter((_,i)=>i%W===w)}});k.on('message',m=>m?out[m[0]]=m[1]:ok());k.on('error',no)}))).then(()=>out)};
if(what){const{props}=await import('./props.mjs');const P=new Pack();const t=[];const nm=props().map(p=>p[0]),R=await par('world',nm);for(const k of nm){t.push(k+' '+R[k].i.length/3);P.mesh(k,R[k])}P.save(here+'raw/world.bin');console.log(t.join('  '))}
