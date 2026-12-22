const K='wingling1';export const S={gems:[],fea:[],eggs:[],bea:[],best:{},tips:{},pal:0,t:.13,xp:0,mom:0,serp:0,sheep:0,vol:.8,mus:.6,q:-1,inv:0,sens:1,lang:'',play:0,imps:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
export const SG=new Set(S.gems),SF=new Set(S.fea);
let d=0;export const dirty=()=>{d=1};export function flush(force){if(!d&&!force)return;d=0;S.gems=[...SG];S.fea=[...SF];try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
export function wipe(){const k={vol:S.vol,mus:S.mus,q:S.q,inv:S.inv,sens:S.sens,lang:S.lang};try{localStorage.setItem(K,JSON.stringify(k))}catch(e){}}
