import * as T from 'three';import {unzlibSync} from 'fflate';
export async function fetchBin(url,onp){const r=await fetch(url);if(!r.ok)throw new Error(url+' '+r.status);if(!r.body||!onp)return new Uint8Array(await r.arrayBuffer());const rd=r.body.getReader(),L=[];let n=0;for(;;){const {done,value}=await rd.read();if(done)break;L.push(value);n+=value.length;onp(n)}const o=new Uint8Array(n);let k=0;for(const a of L){o.set(a,k);k+=a.length}return o}
export const unz=b=>unzlibSync(b);
export function parseModels(raw){const u=unzlibSync(raw);const dv=new DataView(u.buffer,u.byteOffset);const hl=dv.getUint32(0,true);const H=JSON.parse(new TextDecoder().decode(u.subarray(4,4+hl)));const base=4+hl,out={};
 const buf=u.byteOffset%4===0?u:u.slice();const B=(C,o,n)=>new C(buf.buffer,buf.byteOffset+base+o,n);
 for(const [k,h] of Object.entries(H)){const g=new T.BufferGeometry();const P=B(Int16Array,h.p,h.nv*4),pf=new Float32Array(h.nv*3);for(let i=0;i<h.nv;i++)for(let j=0;j<3;j++)pf[i*3+j]=P[i*4+j]/32767*h.s;
  g.setAttribute('position',new T.BufferAttribute(pf,3));g.setAttribute('normal',new T.BufferAttribute(B(Int8Array,h.n,h.nv*4),4,true));g.setAttribute('acol',new T.BufferAttribute(B(Uint8Array,h.c,h.nv*4),4,true));
  g.setIndex(new T.BufferAttribute(B(Uint16Array,h.i,h.ni),1));if(h.si!==undefined){g.setAttribute('skinIndex',new T.BufferAttribute(B(Uint8Array,h.si,h.nv*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(B(Uint8Array,h.sw,h.nv*4),4,true))}
  g.boundingBox=new T.Box3(new T.Vector3(...h.lo),new T.Vector3(...h.hi));g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());g.userData=h;out[k]=g}
 return out}
