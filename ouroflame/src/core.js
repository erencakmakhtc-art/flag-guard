// Shared light, air and ground: every shader reads the same sun, the same haze and the same map.
import * as T from 'three';import {inflateSync} from 'fflate';import {clamp,lerp} from './lib.js';
export const S=5120,HN=1024,CELL=S/HN,SUN=new T.Vector3(-.80,.46,-.42).normalize();
const v3=(...a)=>new T.Vector3(...a);
export const U={uT:{value:0},uSun:{value:SUN.clone()},uSunC:{value:v3(4.1,3.05,1.95)},uAmb:{value:v3(.40,.55,.82)},uBnc:{value:v3(.30,.25,.17)},uHz:{value:v3(.42,.56,.78)},uHs:{value:v3(1.35,.86,.46)},uSk:{value:v3(.075,.19,.47)},uCam:{value:v3(0,0,0)},uDen:{value:1},uDark:{value:0},uFire:{value:new T.Vector4(0,-999,0,0)},uSh:{value:Array.from({length:6},()=>new T.Vector4(0,0,0,0))},uSd:{value:Array.from({length:6},()=>new T.Vector4(0,0,1,0))},tH:{value:null},tAlb:{value:null},tNrm:{value:null},tCtl:{value:null},tN:{value:null},tDet:{value:null},tScale:{value:null}};
export const COM=`precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DArray;
uniform float uT,uDen,uDark;uniform vec3 uSun,uSunC,uAmb,uBnc,uHz,uHs,uSk,uCam;uniform sampler2D tN,tH,tNrm,tCtl,tAlb;uniform vec4 uFire;
float hg(vec2 p){vec2 q=(p+${(S/2).toFixed(1)})/${CELL.toFixed(1)}-.5;q=clamp(q,vec2(0.),vec2(${(HN-1.001).toFixed(3)}));ivec2 i=ivec2(q);vec2 f=q-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
vec2 muv(vec2 p){return p/${S.toFixed(1)}+.5;}
float cloudSh(vec3 w){vec2 p=w.xz-uSun.xz/uSun.y*(820.-w.y);float n=texture(tN,p*.00019+uT*.00035).r*.65+texture(tN,p*.00053-uT*.0004).g*.35;return mix(1.,.26,smoothstep(.55,.70,n));}
vec3 skyBase(vec3 d){float h=max(d.y,0.);float s=max(dot(d,uSun),0.);vec3 c=mix(uHz*1.18,uSk,pow(smoothstep(0.,.72,h),.62));vec2 a=normalize(d.xz+1e-5),b=normalize(uSun.xz);float az=dot(a,b)*.5+.5;c=mix(c,uHs*.95,exp(-h*5.5)*az*az*.72);c+=uHs*(pow(s,6.)*.22+pow(s,42.)*.5);return c;}
vec3 sky(vec3 d){vec3 c=skyBase(d);float s=max(dot(d,uSun),0.);c+=uSunC*(smoothstep(.99935,.9997,s)*9.+pow(s,900.)*1.6);
 if(d.y>.02){vec2 q=d.xz/(d.y+.16);float n=texture(tN,q*.055+uT*.0006).r*.55+texture(tN,q*vec2(.10,.26)+uT*.001).g*.45;float k=smoothstep(.52,.86,n)*smoothstep(.02,.22,d.y)*.5;c=mix(c,uHz*1.3+uHs*(.35+.8*pow(s,4.)),k);}return c;}
vec3 air(vec3 c,vec3 w){vec3 r=w-uCam;float d=length(r);vec3 v=r/d;float y0=max(uCam.y,0.),y1=max(w.y,0.);float H=620.;float dy=(y1-y0)/H;float den=exp(-y0/H)*(abs(dy)>.002?(1.-exp(-dy))/dy:1.);float o=d*.000235*uDen*(den+.12);float f=1.-exp(-o);float s=max(dot(v,uSun),0.);vec3 col=mix(uHz,uHs,.10+.55*pow(s,5.));return mix(c*exp(-o*vec3(.6,.85,1.15)),col,f);}
vec3 fireL(vec3 w,vec3 n){vec3 r=uFire.xyz-w;float d2=dot(r,r);return vec3(9.,3.2,.7)*uFire.w*clamp(dot(n,normalize(r))*.6+.4,0.,1.)/(1.+d2*.011);}
`;
const img=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(Error(u));i.src=u});
let HF;export const land={H:null,ctl:null,h(x,z){let u=(x+S/2)/CELL-.5,v=(z+S/2)/CELL-.5;u=clamp(u,0,HN-1.001);v=clamp(v,0,HN-1.001);const i=u|0,j=v|0,f=u-i,g=v-j,a=j*HN+i;return(HF[a]*(1-f)+HF[a+1]*f)*(1-g)+(HF[a+HN]*(1-f)+HF[a+HN+1]*f)*g},n(x,z,o){const e=5,a=this.h(x-e,z)-this.h(x+e,z),b=this.h(x,z-e)-this.h(x,z+e);return o.set(a,2*e,b).normalize()},c(x,z,k){const i=clamp((x+S/2)/S*1024|0,0,1023),j=clamp((z+S/2)/S*1024|0,0,1023);return this.ctl[(j*1024+i)*4+k]/255}};
export async function loadData(base,tick,aniso){let n=0;const N=11,t=p=>p.then(x=>(tick(++n/N),x)),bin=u=>t(fetch(base+u).then(r=>{if(!r.ok)throw Error(u);return r.arrayBuffer()}));
  const[hz,alb,nrm,ctl,det,sc,noi,c0,c1,dg]=await Promise.all([bin('hgt.z'),t(img(base+'alb.webp')),t(img(base+'nrm.webp')),t(img(base+'ctl.webp')),t(img(base+'det.webp')),t(img(base+'scale.png')),t(img(base+'noise.png')),t(img(base+'cl0.webp')),t(img(base+'cl1.webp')),bin('dragon.z')]);
  const raw=inflateSync(new Uint8Array(hz)),M=HN*HN,q=new Uint16Array(M);HF=new Float32Array(M);for(let j=0;j<HN;j++)for(let i=0;i<HN;i++){const k=j*HN+i,z=raw[k]|raw[k+M]<<8,e=z>>>1^-(z&1),p=i&&j?q[k-HN]+q[k-1]-q[k-HN-1]:j?q[k-HN]:i?q[k-1]:0;q[k]=p+e&65535;HF[k]=q[k]/65535*1200-64}
  const th=new T.DataTexture(HF,HN,HN,T.RedFormat,T.FloatType);th.needsUpdate=true;U.tH.value=th;land.H=HF;
  const cv=document.createElement('canvas');cv.width=cv.height=1024;const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(ctl,0,0);land.ctl=g.getImageData(0,0,1024,1024).data;
  const tx=(i,rep,mip=1,an=aniso)=>{const x=new T.Texture(i);x.flipY=false;x.wrapS=x.wrapT=rep?T.RepeatWrapping:T.ClampToEdgeWrapping;x.minFilter=mip?T.LinearMipmapLinearFilter:T.LinearFilter;x.generateMipmaps=!!mip;x.anisotropy=an;x.needsUpdate=true;return x};
  U.tAlb.value=tx(alb);U.tNrm.value=tx(nrm);U.tCtl.value=tx(ctl);U.tScale.value=tx(sc,1);U.tN.value=tx(noi,1,1,1);
  cv.width=512;cv.height=2048;g.drawImage(det,0,0);const dd=new Uint8Array(g.getImageData(0,0,512,2048).data.buffer);const da=new T.DataArrayTexture(dd,512,512,4);da.format=T.RGBAFormat;da.wrapS=da.wrapT=T.RepeatWrapping;da.minFilter=T.LinearMipmapLinearFilter;da.magFilter=T.LinearFilter;da.generateMipmaps=true;da.anisotropy=aniso;da.needsUpdate=true;U.tDet.value=da;tick(1);
  return{cl0:tx(c0,0,1,1),cl1:tx(c1,0,1,1),dragon:inflateSync(new Uint8Array(dg)).buffer}}
