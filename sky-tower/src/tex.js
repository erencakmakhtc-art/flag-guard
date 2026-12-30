// Turns the packed images into GPU textures. load(name)->ImageData-like, mk(w,h)->2D canvas
import {T,U} from './gfx.js';
const wrap=(t,o={})=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;Object.assign(t,o);t.needsUpdate=true;return t};
export async function textures(load,mk){const[a,n,l]=await Promise.all([load('tex.jpg'),load('noise.png'),load('leaf.png')]);
  const L=a.height/a.width;U.uTex.value=wrap(new T.DataArrayTexture(new Uint8Array(a.data.buffer,a.data.byteOffset,a.data.length),a.width,a.width,L),{anisotropy:4});U.uNoise.value=wrap(new T.DataTexture(new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.length),n.width,n.height));
  // keep leaf coverage in the small mips: boost alpha
  const d=new Uint8Array(l.data);for(let i=3;i<d.length;i+=4)d[i]=Math.min(255,d[i]*1.25);U.uLeafT=wrap(new T.DataTexture(d,l.width,l.height),{wrapS:T.ClampToEdgeWrapping,wrapT:T.ClampToEdgeWrapping});}
