const K='catvalanche1';const D={v:1,lv:1,max:1,stars:{},coins:0,up:{cats:0,bat:0,speed:0,climb:0,grip:0,magnet:0,zoom:0},breeds:[0,1,2,3],lead:0,best:0,mus:1,sfx:1,tut:{},daily:{}};
export const save=JSON.parse(JSON.stringify(D));let sdk=null;
const read=()=>{try{return(sdk?sdk.data:localStorage).getItem(K)}catch(e){return null}};
export function load(cg){sdk=cg&&cg.data?cg:null;try{const s=JSON.parse(read()||'null');if(s){Object.assign(save,s);save.up={...D.up,...s.up}}}catch(e){}}
export function store(){try{(sdk?sdk.data:localStorage).setItem(K,JSON.stringify(save))}catch(e){}}
