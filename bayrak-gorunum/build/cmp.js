// Side-by-side check of the live game and this version: speed (cpu ms per frame, frame gaps, draw calls) and the bot's fights. (sha,{who,wave,touch,w,h,left,sec}) => Promise of figures
(async(S,o)=>{const q='?dev&dbg=1&nosave&nosnd&nolock&demo=1&wave='+(o.wave||3)+'&notut&nolesson'+(o.touch?'&touch':''),f=document.createElement('iframe');
f.id=o.id||'f_'+o.who;document.getElementById(f.id)?.remove();f.style.cssText=`position:fixed;z-index:99999;left:${o.left||0}px;top:${o.top||0}px;width:${o.w||844}px;height:${o.h||390}px;border:0;background:#000`;
f.src='/flag-guard/'+(o.who==='new'?'sesler.html':'')+q;(document.body||document.documentElement).append(f);await new Promise(r=>f.onload=r);const zz=ms=>new Promise(r=>setTimeout(r,ms));
if(o.who==='new'){const t=await (await fetch('https://raw.githubusercontent.com/erencakmakhtc-art/flag-guard/'+S+'/bayrak-gorunum/build/try.js')).text();f.contentWindow.eval('('+t.slice(t.indexOf('(async'))+')("'+S+'")')}
let w=f.contentWindow;for(let i=0;i<240&&!(w=f.contentWindow).__fg;i++)await zz(250);await zz(3000);
const gl=w.__fg.renderer.getContext();let nc=0;for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const g=gl[k].bind(gl);gl[k]=(...a)=>{nc++;return g(...a)}}
const raf=w.requestAnimationFrame.bind(w),px=new Uint8Array(4),gp=[],tri=[],cpu=[],gap=[],cl=[];let on=false,lt=0;w.requestAnimationFrame=cb=>raf(t=>{const a=w.performance.now(),n0=nc;cb(t);if(on&&o.sync&&nc-n0>5){const b=w.performance.now();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);gp.push(w.performance.now()-b);tri.push(w.__fg.renderer.info.render.triangles)}if(on){cpu.push(w.performance.now()-a);cl.push(nc-n0);if(lt)gap.push(t-lt);lt=t}});
w.document.querySelector('#startp').click();await zz(4000);on=true;
const g=w.__fg,seen=new Set(),al=new Map(),st=[],T0=w.performance.now();let cur={w:g.game.wave,t:g.game.time,n:0,hp:0,lost:0,k:{}},lh=g.player.hp;
for(let i=0;i<(o.sec||20)*20;i++){await zz(50);if(g.game.wave!==cur.w){cur.t=+(g.game.time-cur.t).toFixed(1);cur.lost=Math.round(cur.lost);if(cur.n)st.push(cur);cur={w:g.game.wave,t:g.game.time,n:0,hp:0,lost:0,k:{}}}
for(const E of g.enemies)if(!seen.has(E)||E._sw!==cur.w){seen.add(E);E._sw=cur.w;cur.n++;cur.hp+=E.hpMax;cur.k[E.kind]=(cur.k[E.kind]||0)+1}
if(g.player.hp<lh)cur.lost+=lh-g.player.hp;if(o.god&&g.player.hp<g.player.hpMax*.6)g.player.hp=g.player.hpMax;lh=g.player.hp;for(const A of g.ALLIES){const q=al.get(A)??A.hp;if(A.hp<q)cur.al=(cur.al||0)+q-A.hp;al.set(A,A.hp)}if(g.game.over||(o.n&&st.length>=o.n))break}
const s=a=>{a.sort((x,y)=>x-y);return a.length?{avg:+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2),p95:+a[a.length*.95|0].toFixed(1)}:0};
return{who:o.who,frames:cpu.length,sec:+((w.performance.now()-T0)/1000).toFixed(1),cpu:s(cpu),gap:s(gap),calls:s(cl),gpuWait:s(gp),tri:s(tri),res:[gl.drawingBufferWidth,gl.drawingBufferHeight],stages:st,cur:{...cur,lost:Math.round(cur.lost)},over:g.game.over,err:(w.__err||[]).slice(0,4)}})
