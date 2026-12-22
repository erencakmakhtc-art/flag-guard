// Floors: what is under a point (land, sea, sky islands, ice, the great serpent's back).
import * as T from 'three';import {hgt,nrm} from './terrain.js';import {ISLES,isleTop,isleBot} from './isles.js';
export const EX=[]; // extra floors: fn(x,z,y)=>height or null
export const SOLID=[]; // round things to bump into: x,z,r,y0,y1
export function bump(p,r){let hit=false;for(const s of SOLID){const dx=p.x-s.x,dz=p.z-s.z,R=s.r+r;if(dx>R||dx<-R||dz>R||dz<-R||s.off||p.y<s.y0-2||p.y>s.y1+r)continue;const d=Math.hypot(dx,dz)||.01;if(d<R){p.x+=dx/d*(R-d);p.z+=dz/d*(R-d);hit=true}}return hit}
export const F={y:0,w:false,isle:null};
export function floorAt(x,z,y=1e4){const h=hgt(x,z);let g=h,w=false;if(h<0){g=0;w=true}let isle=null;if(y>250)for(const I of ISLES){if(Math.abs(x-I.x)>I.r*1.4||Math.abs(z-I.z)>I.r*1.4)continue;const t=isleTop(I,x,z);if(t!=null&&t>g&&y>t-7){g=t;w=false;isle=I}}for(const f of EX){const t=f(x,z,y);if(t!=null&&t>g){g=t;w=false}}F.y=g;F.w=w;F.isle=isle;return g}
export function floorN(x,z,y,o,e=2.5){const a=floorAt(x-e,z,y)-floorAt(x+e,z,y),b=floorAt(x,z-e,y)-floorAt(x,z+e,y);o.set(a,2*e,b);if(Math.abs(a)>12||Math.abs(b)>12)o.set(0,1,0);return o.normalize()}
// push a point out of a sky island's underside
export function underIsle(p,r){for(const I of ISLES){const dx=p.x-I.x,dz=p.z-I.z;if(dx*dx+dz*dz>I.r*I.r*1.8)continue;const t=isleTop(I,p.x,p.z);if(t==null||p.y>t-6)continue;const b=isleBot(I,p.x,p.z);if(p.y+r>b){return{y:b-r,I}}}return null}
export function ray(o,d,max,step=5){const p=new T.Vector3;for(let s=2;s<max;s+=step){p.copy(o).addScaledVector(d,s);if(p.y<floorAt(p.x,p.z,p.y+6)+.3){p.y=Math.max(0,floorAt(p.x,p.z,p.y+6));return{p,s,w:F.w}}}return null}
