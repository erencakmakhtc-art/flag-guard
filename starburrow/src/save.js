import{portal}from'./portal.js';
const K='starburrow1',base=()=>({gems:0,up:{},lv:{},skin:0,music:.7,sfx:.9,deep:0,runs:0,total:0,seen:{},done:0,lang:null});
export let sv=base();
export function load(){try{const d=JSON.parse(portal.get(K)||'null');if(d&&typeof d==='object')sv=Object.assign(base(),d)}catch{}return sv}
export function save(){portal.set(K,JSON.stringify(sv))}
export function wipe(){const{music,sfx,lang}=sv;sv=Object.assign(base(),{music,sfx,lang});save()}
export const medals=()=>Object.values(sv.lv).reduce((n,l)=>n+(l.pop?1:0)+(l.sh>=3?1:0)+(l.fast?1:0),0);
