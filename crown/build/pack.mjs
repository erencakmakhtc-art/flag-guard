// node pack.mjs [army|world|all] -> raw/*.bin, then node shrink.mjs
import fs from 'fs';import {Worker,isMainThread,workerData,parentPort} from 'worker_threads';import {soldier,WEAPONS,shield,bow,hand,M,J,PAR,B} from './soldiers.mjs';import {Mesh} from './mesh.mjs';import {king} from './king.mjs';import {crowns} from './crowns.mjs';import {fist,hook} from './hands.mjs';
const here=new URL('.',import.meta.url).pathname,root=here+'../..';
class Pack{constructor(){this.h={};this.b=[];this.n=0}
  add(ta){while(this.n%4){this.b.push(Buffer.from([0]));this.n++}const o=this.n,b=Buffer.from(ta.buffer,ta.byteOffset,ta.byteLength);this.b.push(b);this.n+=b.length;return o}
  mesh(name,r){const n=r.v.length;let s=0;for(const v of r.v)for(const x of v.p)s=Math.max(s,Math.abs(x));const p=new Int16Array(n*4),nn=new Int8Array(n*4),c=new Uint8Array(n*4),e=new Uint8Array(n*4),b=new Uint8Array(n*4),u=new Int16Array(n*2);let uv=0;
    r.v.forEach((v,i)=>{for(let k=0;k<3;k++){p[i*4+k]=Math.round(v.p[k]/s*32767);nn[i*4+k]=Math.round(v.n[k]*127);c[i*4+k]=Math.round(Math.sqrt(Math.min(1,v.m[0][k]))*255)}c[i*4+3]=Math.round(v.ao*255);e[i*4]=v.m[1]*255;e[i*4+1]=v.m[2]*255;e[i*4+2]=(v.m[3]||0)*255;e[i*4+3]=v.uv?255:0;b[i*4]=v.b[0];b[i*4+1]=v.b[1];b[i*4+2]=Math.round(v.b[2]*255);b[i*4+3]=v.m[4]||0;if(v.uv){uv=1;u[i*2]=v.uv[0]*4096;u[i*2+1]=v.uv[1]*4096}});
    this.h[name]={n,ni:r.i.length,s,p:this.add(p),nn:this.add(nn),c:this.add(c),e:this.add(e),b:this.add(b),u:uv?this.add(u):-1,i:this.add(n>65535?new Uint32Array(r.i):new Uint16Array(r.i))}}
  save(f){let h=Buffer.from(JSON.stringify(this.h));while(h.length%4)h=Buffer.concat([h,Buffer.from(' ')]);const l=Buffer.alloc(4);l.writeUInt32LE(h.length);fs.writeFileSync(f,Buffer.concat([l,h,...this.b]));console.log(f,(this.n/1024|0)+'KB')}}
async function clips(P){const{buildClips,FPS}=await import('./clips.mjs');const C=await buildClips(root);P.h.clips={};P.h.fps=FPS;P.h.J=J;P.h.PAR=PAR;
  for(const k in C){const c=C[k],n=c.fr.length,a=new Int16Array(n*(16*4+4));c.fr.forEach((f,i)=>{let o=i*68;f.q.forEach((q,b)=>{const s=i&&(()=>{const p=c.fr[i-1].q[b];return p.dot(q)<0})();if(s){q.set(-q.x,-q.y,-q.z,-q.w)}a[o++]=Math.round(q.x*32767);a[o++]=Math.round(q.y*32767);a[o++]=Math.round(q.z*32767);a[o++]=Math.round(q.w*32767)});for(let k=0;k<3;k++)a[o++]=Math.round(f.p[k]*8192)});P.h.clips[k]={n,o:P.add(a),loop:c.loop?1:0,dur:+c.dur.toFixed(3),speed:+c.speed.toFixed(2)}}}
const what=isMainThread?process.argv[2]||'all':'';
// ambient occlusion is the slow part: spread it over worker threads
if(!isMainThread){const{names,file}=workerData;let L;if(file==='army')L=names.map(n=>{const k=n.slice(0,-1),q=+n.slice(-1);return[n,k==='king'?king(q):soldier(k,q),{ao:[18,24,32,32][q],ground:0}]});else{const{props}=await import('./props.mjs');L=props().filter(p=>names.includes(p[0]))}for(const[n,m,o]of L)parentPort.postMessage([n,m.build(null,o)]);parentPort.postMessage(null)}
const par=(file,names)=>{const W=Math.min(4,names.length),out={};return Promise.all([...Array(W)].map((_,w)=>new Promise((ok,no)=>{const k=new Worker(new URL(import.meta.url),{workerData:{file,names:names.filter((_,i)=>i%W===w)}});k.on('message',m=>m?out[m[0]]=m[1]:ok());k.on('error',no)}))).then(()=>out)};
if(what==='clips'){/* the meshes stay as they were, only the moves are written again */const b=fs.readFileSync(here+'raw/army.bin'),n=b.readUInt32LE(0),h=JSON.parse(b.subarray(4,4+n)),e=Math.min(...Object.values(h.clips).map(c=>c.o)),P=new Pack();P.h=h;P.b=[b.subarray(4+n,4+n+e)];P.n=e;await clips(P);P.save(here+'raw/army.bin')}
if(what&&what!=='world'&&what!=='clips'){const P=new Pack(),t=[];
  const nm=[];for(const q of[2,1,0])for(const k of['knight','spear','archer','brute','lord','king'])if(k+q!=='king2')nm.push(k+q);nm.push('king3');const R=await par('army',nm);for(const n of nm){t.push(n+' '+R[n].i.length/3);P.mesh(n,R[n])}
  const one=(n,fn,o)=>{const m=new Mesh();fn(m);const r=m.build(null,o||{ao:32});t.push(n+' '+r.i.length/3);P.mesh(n,r)};
  // first-person kit: origin at the grip
  const q3={q:2};one('w_sword',m=>WEAPONS.sword(m,0,q3));one('w_falchion',m=>WEAPONS.falchion(m,0,q3));one('w_axe',m=>WEAPONS.axe(m,0,q3));one('w_axe2',m=>WEAPONS.axe(m,0,{...q3,dbl:1,blade:M.steel}));one('w_hammer',m=>WEAPONS.hammer(m,0,q3));one('w_spear',m=>WEAPONS.spear(m,0,q3));
  one('w_great',m=>WEAPONS.sword(m,0,{q:2,len:1.02,w:.040,tip:.16,guard:M.steelD}));one('w_dawn',m=>WEAPONS.sword(m,0,{q:2,len:.92,w:.036,tip:.13,blade:M.glow}));one('shield',m=>shield(m,0,q3));one('bow',m=>bow(m,0,{string:false,fine:1}));
  one('arrow',m=>{m.loft([{c:[0,0,-.38],rx:.005},{c:[0,0,.34],rx:.005}],{axis:'z',seg:5,m:M.wood,b:0});m.loft([{c:[0,0,.33],rx:.014},{c:[0,0,.42],rx:.001}],{axis:'z',seg:4,m:M.steelD,b:0});for(let i=0;i<3;i++)m.box([Math.cos(i*2.09)*.013,Math.sin(i*2.09)*.013,-.31],[.019,.0016,.10],{m:M.team,b:0,bevel:0,rot:[0,0,i*2.09]})},{ao:0});
  // right hand + forearm for the player's own view; origin at the grip, arm toward +x
  one('fp_hand',m=>fist(m,.017));one('fp_handl',m=>m.group(()=>{const n=m.tris.length;fist(m,.020);const seen=new Set();for(let i=n;i<m.tris.length;i++){const t=m.tris[i];m.tris[i]=[t[0],t[2],t[1]];for(const v of t)if(!seen.has(v)){seen.add(v);v.p=[v.p[0],-v.p[1],v.p[2]]}}}));one('fp_hook',m=>hook(m));


  one('fp_boot',m=>{m.loft([{c:[0,.62,.06],rx:.085},{c:[0,.50,.0],rx:.082},{c:[0,.30,-.02],rx:.078},{c:[0,.10,0],rx:.060},{c:[0,.02,0],rx:.066}],{seg:14,m:M.steel,b:0});m.ball([0,.56,.05],[.095,.095,.095],{m:M.steelD,b:0,seg:12});m.loft([{c:[0,-.03,-.09],rx:.046,rz:.05},{c:[0,-.02,-.03],rx:.060,rz:.072},{c:[0,-.03,.06],rx:.064,rz:.058},{c:[0,-.045,.14],rx:.056,rz:.042},{c:[0,-.055,.20],rx:.030,rz:.026}],{seg:12,axis:'z',n:2.6,m:M.steelD,b:0,cap0:1,cap1:1})});
  for(const[n,m,o]of crowns()){const r=m.build(null,o);t.push(n+' '+r.i.length/3);P.mesh(n,r)}
  await clips(P);
  P.save(here+'raw/army.bin');console.log(t.join('  '));console.log(Object.entries(P.h.clips).map(([k,c])=>k+' '+c.dur+'s v'+c.speed).join('  '))}
if((what==='world'||what==='all')&&fs.existsSync(here+'props.mjs')){const{props}=await import('./props.mjs');const P=new Pack();const t=[];const nm=props().map(p=>p[0]),R=await par('world',nm);for(const k of nm){t.push(k+' '+R[k].i.length/3);P.mesh(k,R[k])}P.save(here+'raw/world.bin');console.log(t.join('  '))}
