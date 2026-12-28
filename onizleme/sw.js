// measuring only: serves everything in this folder through a slow line (shared bandwidth, a wait per request)
let C={rtt:150,kbps:1600},free=0;const store=new Map();
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data.cfg){C=e.data.cfg;free=0}});
const get=async u=>{const k=u.split('?')[0];if(!store.has(k)){const r=await fetch(k,{cache:'force-cache'});store.set(k,{b:new Uint8Array(await r.arrayBuffer()),t:r.headers.get('content-type'),s:r.status})}return store.get(k)};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||!/\/onizleme\/[A-Z]\//.test(u.pathname)||/warm=1/.test(u.search))return;
e.respondWith((async()=>{const f=await get(u.href);const z=/\.(js|html)$|\/$/.test(u.pathname)?.29:1;const wire=f.b.length*z;await new Promise(r=>setTimeout(r,C.rtt));let i=0;const N=Math.max(1,Math.ceil(wire/8192)),step=Math.ceil(f.b.length/N);
const s=new ReadableStream({async pull(c){if(i>=f.b.length){c.close();return}const n=Math.min(step,f.b.length-i),now=performance.now();free=Math.max(free,now)+n*z*8/C.kbps;const w=free-now;if(w>4)await new Promise(r=>setTimeout(r,w));c.enqueue(f.b.slice(i,i+n));i+=n}});
return new Response(s,{status:f.s,headers:{'content-type':f.t||'application/octet-stream','cache-control':'no-store'}})})())});
