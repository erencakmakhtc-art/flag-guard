// What stays: the climb in progress, the best ones, feathers, purse and wardrobe.
import {portal} from './portal.js';
const KEY='sky-tower-1';
// shell, spots; price in coins or in feathers
export const EGGS=[['#48c3b0','#f4ead0',0],['#e8604a','#ffe0a0',120],['#8a62d0','#f0d8ff',160],['#f0b83c','#fff6d8',200],['#6ab84a','#e6f4b0',240],['#f08ab4','#fff0f6',280],['#f4f0ea','#4a90e0',0,8],['#2c2f48','#ffcf4a',0,16],['#ffc93c','#fff2b0',0,24]];
export const CAPES=[['#1f62d8',0],['#c8322a',60],['#2f8f5a',80],['#6a48b8',100],['#e08a24',120],['#e06a9a',140],['#2a2c38',180],['#f0ece0',220]];
export const MEDAL=[[420,'gold'],[720,'silver'],[1320,'bronze']];export const medal=s=>MEDAL.find(m=>s<=m[0])?.[1]||null;
export const clock=s=>{s=Math.max(0,s);const h=s/3600|0,m=(s/60|0)%60,q=(s%60)|0;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(q).padStart(2,'0')};
export class Save{
  constructor(){let d=null;try{d=JSON.parse(portal.get(KEY)||'null')}catch{}this.first=!d;this.d=Object.assign({v:1,coins:0,run:null,best:{n:0,i:0},wins:0,top:0,fth:[],egg:0,eggs:[0],cape:0,capes:[0],tips:{},iron:0,falls:0,far:0,min:null},d||{});this.d.set=Object.assign({snd:.8,mus:.6,sens:1,q:-1,lang:''},d?.set||{})}
  put(){try{portal.set(KEY,JSON.stringify(this.d))}catch{}}
  // the climb as it stands: enough to begin again from the last flag
  keep(g){const r=g?.run,D=this.d;if(!r||g.pause===undefined)return;if(g.fin&&!r.done)return;D.run=r.done?null:{flag:r.flag,time:Math.round(r.time*10)/10,falls:r.falls,fell:Math.round(r.fell),far:Math.round(r.far),goose:r.goose,coins:r.coins,top:Math.round(r.top),wings:r.wings||0,iron:r.iron,got:g.level.coins.filter(c=>c.got).map(c=>c.id),pos:r.iron&&g.still?g.still.map(v=>+v.toFixed(2)):null};D.top=Math.max(D.top,Math.round(r.top));this.put()}
  coin(n=1){this.d.coins+=n}
  feather(id){if(!this.d.fth.includes(id)){this.d.fth.push(id);this.put();return true}return false}
  finish(r){const D=this.d,k=r.iron?'i':'n',old=D.best[k],rec=!old||r.time<old;if(rec)D.best[k]=Math.round(r.time*10)/10;D.wins++;D.falls+=r.falls;D.far=Math.max(D.far,r.far);if(D.min===null||r.falls<D.min)D.min=r.falls;D.run=null;D.top=258;const m=medal(r.time),gift={gold:200,silver:120,bronze:70}[m]||40;D.coins+=gift;this.put();return{rec,old,m,gift,...r}}
  tip(k){if(this.d.tips[k])return false;this.d.tips[k]=1;return true}
}
