// What to do right now, at the right edge: the step of the journey, one small task beside it, and how near the next power is.
// A task is only handed out when it can be done where you are. Finishing one counts like a beaten dragon towards the next power.
import {land} from './core.js';import {TAU,hyp,pick} from './lib.js';
const war=G=>G.foes.some(f=>!f.tame&&(f.mode==='war'||f.boss||f.mode==='show')),deer=G=>{let b=null,m=850;for(const h of G.flora.H)if(!(h.dead>0)){const d=hyp(h.x-G.P.p.x,h.z-G.P.p.z);if(d<m){m=d;b=h}}return b};
const water=G=>{let n=0;for(let i=0;i<24;i++){const A=i/12*TAU,r=i<12?220:430;if(land.h(G.P.p.x+Math.sin(A)*r,G.P.p.z+Math.cos(A)*r)<-1)n++}return n>7};
const L=G=>G.foes.find(f=>!f.boss&&f.mode==='war')?.l.id;
// how many, how many more in later rounds, when it can be done
export const TASK={house:{n:5,g:2,ok:G=>{const q=G.sg;return!!q&&hyp(q.x-G.P.p.x,q.z-G.P.p.z)<520&&q.hs.filter(h=>!h.on).length>14}},drop:{n:2,g:1,ok:G=>{const l=G.foes.find(f=>!f.boss&&!f.raid&&f.mode==='war')?.l;return!!l&&l.left>=3&&G.castles.by[l.id]&&G.left(G.castles.by[l.id])>2}},spell:{n:2,g:1,ok:war},weak:{n:2,g:1,ok:war},dodge:{n:4,g:1,ok:G=>/moss|frost/.test(L(G)||'')&&G.foes.find(f=>f.mode==='war').l.left>2},deer:{n:1,g:1,ok:G=>!!deer(G)},boost:{n:4,g:1,ok:G=>!G.sg},low:{n:3,g:1,ok:G=>!G.sg&&water(G)}};
export const nextTask=(G,was)=>{const d=G.td;let k=d===0?'spell':null;if(!k||!TASK[k].ok(G)){let P=Object.keys(TASK).filter(q=>q!==was&&TASK[q].ok(G));/* in a fight rather something of the fight */if(war(G)){const f=P.filter(q=>/drop|spell|weak|dodge|house/.test(q));if(f.length&&Math.random()<.7)P=f}k=pick(P)||'boost'}const T=TASK[k];return{k,c:0,n:T.n+T.g*Math.min(3,d/4|0)}};
export const taskMark=G=>G.task?.k==='deer'?deer(G):null;
