// Turns the packed images into GPU textures. load(name)->ImageData-like, mk(w,h)->2D canvas
import {T,U} from './gfx.js';import {drawEmblem} from './emblem.js';
const wrap=(t,o={})=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;Object.assign(t,o);t.needsUpdate=true;return t};
export async function textures(load,mk){const[a,n,l]=await Promise.all([load('tex.jpg'),load('noise.png'),load('leaf.png')]);
  const L=a.height/a.width;U.uTex.value=wrap(new T.DataArrayTexture(new Uint8Array(a.data.buffer,a.data.byteOffset,a.data.length),a.width,a.width,L),{anisotropy:4});U.uNoise.value=wrap(new T.DataTexture(new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.length),n.width,n.height));
  // keep leaf coverage in the small mips: boost alpha
  const d=new Uint8Array(l.data);for(let i=3;i<d.length;i+=4)d[i]=Math.min(255,d[i]*1.25);U.uLeafT=wrap(new T.DataTexture(d,l.width,l.height),{wrapS:T.ClampToEdgeWrapping,wrapT:T.ClampToEdgeWrapping});
  U.mk=mk;const t=new T.DataTexture(new Uint8Array(1024*512*4),1024,512);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;U.uEmb.value=t;emblems(0)}
// the player's own banner fills the first half of uEmb (his hands and shield are drawn from it); uEmA holds all eight for the crowd, four by two
export function emblems(mine,c0='#ffc64d'){const c=U.mk(1024,512),x=c.getContext('2d');drawEmblem(x,mine,256,256,208,c0);const put=(u)=>{const d=x.getImageData(0,0,1024,512).data,o=u.value.image.data;for(let y=0;y<512;y++)for(let i=0;i<4096;i++)o[(511-y)*4096+i]=d[y*4096+i];u.value.needsUpdate=true};put(U.uEmb);
  if(!U.uEmA.value){const t=new T.DataTexture(new Uint8Array(1024*512*4),1024,512);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;U.uEmA.value=t;x.clearRect(0,0,1024,512);for(let i=0;i<8;i++)drawEmblem(x,i,128+(i%4)*256,128+(i>>2)*256,102,'#ffe2a0');put(U.uEmA)}}
