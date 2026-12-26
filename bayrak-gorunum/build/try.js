// Opens a not-yet-published copy of this version from its branch, for checks: (sha) => Promise
(async S=>{const R='https://raw.githubusercontent.com/erencakmakhtc-art/flag-guard/'+S+'/';
let h=await (await fetch(R+'bayrak-gorunum/index.html')).text();const js=await (await fetch(R+'bayrak-gorunum/look.js')).text();
const u=URL.createObjectURL(new Blob([js],{type:'text/javascript'}));
h=h.replace(/'\.\/bayrak-gorunum\/look\.js[^']*'/,"'"+u+"'").replace('<base href="../">','<base href="/flag-guard/"><script>window.__err=[];addEventListener("error",e=>__err.push(String(e.message)+" "+e.lineno+":"+e.colno+" "+(e.error&&e.error.stack||"").slice(0,500)));addEventListener("unhandledrejection",e=>__err.push("rej "+(e.reason&&e.reason.stack||e.reason)));{const e0=console.error;console.error=(...a)=>{__err.push("ce "+a.map(x=>x&&x.stack||String(x)).join(" ").slice(0,1500));e0(...a)};const f=window.fetch;window.fetch=(q,...a)=>f(typeof q==="string"&&q.startsWith("bayrak-gorunum/")?"'+R+'"+q:q,...a)}</scr'+'ipt>');
document.open();document.write(h);document.close();return 'ok '+h.length})
