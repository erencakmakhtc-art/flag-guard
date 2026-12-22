// Turns the packed images into GPU textures. load(name)->ImageData-like, mk(w,h)->2D canvas
import {T,U} from './gfx.js';import {drawEmblem} from './emblem.js';
const wrap=(t,o={})=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;Object.assign(t,o);t.needsUpdate=true;return t};
export async function textures(load,mk){const[a,n,l]=await Promise.all([load('tex.jpg'),load('noise.png'),load('leaf.png')]);
  const L=a.height/a.width;U.uTex.value=wrap(new T.DataArrayTexture(new Uint8Array(a.data.buffer,a.data.byteOffset,a.data.length),a.width,a.width,L),{anisotropy:4});U.uNoise.value=wrap(new T.DataTexture(new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.length),n.width,n.height));
  // keep leaf coverage in the small mips: boost alpha
  const d=new Uint8Array(l.data);for(let i=3;i<d.length;i+=4)d[i]=Math.min(255,d[i]*1.25);U.uLeafT=wrap(new T.DataTexture(d,l.width,l.height),{wrapS:T.ClampToEdgeWrapping,wrapT:T.ClampToEdgeWrapping});
  U.mk=mk;const t=new T.DataTexture(new Uint8Array(1536*512*4),1536,512);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;U.uEmb.value=t;emblems(0,1)}
// three shields side by side: the player's, the lord's, the outlaws'
export function emblems(mine,foe,out=6,c0='#ffc64d',c1='#f3e6cf',c2='#1c1712'){const c=U.mk(1536,512),x=c.getContext('2d');[[mine,c0],[foe,c1],[out,c2]].forEach(([e,k],i)=>drawEmblem(x,e,256+512*i,256,208,k));const d=x.getImageData(0,0,1536,512).data,o=U.uEmb.value.image.data;for(let y=0;y<512;y++)for(let i=0;i<6144;i++)o[(511-y)*6144+i]=d[y*6144+i];U.uEmb.value.needsUpdate=true}
