import {STAGES,UPS,ELDERS,SKINS} from './stages.js';
const K='ouroflame_1',mem={};const get=()=>{try{return localStorage.getItem(K)}catch{return mem[K]}},put=v=>{try{localStorage.setItem(K,v)}catch{mem[K]=v}};
const F=()=>({open:1,stars:{},pearls:0,up:{trail:0,heat:0,wing:0,heart:0},skin:'alaz',mates:[],mate:'',best:0,wave:0,set:{snd:.8,mus:.5,q:-1,lang:''}});
export class Save{constructor(){const f=F();let s={};try{s=JSON.parse(get()||'{}')||{}}catch{}const num=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):d;const d=this.d=f;d.open=num(s.open,1,STAGES.length+1,1)|0;for(let i=0;i<STAGES.length;i++)if(s.stars?.[i]>0)d.stars[i]=Math.min(7,s.stars[i]|0);d.pearls=num(s.pearls,0,1e7,0)|0;for(const k in UPS)d.up[k]=num(s.up?.[k],0,UPS[k],0)|0;d.mates=ELDERS.filter(e=>s.mates?.includes?.(e));d.mate=d.mates.includes(s.mate)?s.mate:'';d.skin=SKINS.some(k=>k.id===s.skin)?s.skin:'alaz';d.best=num(s.best,0,1e9,0)|0;d.wave=num(s.wave,0,999,0)|0;d.set.snd=num(s.set?.snd,0,1,.8);d.set.mus=num(s.set?.mus,0,1,.5);d.set.q=num(s.set?.q,-1,2,-1);d.set.lang=['tr','en'].includes(s.set?.lang)?s.set.lang:''}
  put(){put(JSON.stringify(this.d))}
  // stars are kept as three separate marks (bits), so each one can be earned on its own flight
  get stars(){let n=0;for(const k in this.d.stars)n+=[1,2,4].filter(b=>this.d.stars[k]&b).length;return n}}
