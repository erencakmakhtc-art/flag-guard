// The land: height data, quick height questions, and a mesh that gets finer near the camera.
import * as T from 'three';import {unzlibSync} from 'fflate';import {U,LIGHT,QUAL} from './core.js';import {WORLD,HALF,N,REG,weights,VOL} from './places.js';import {sat,mix,smooth} from './noise.js';
export let H;const P=WORLD/N;
export function loadLand(buf){const a=unzlibSync(new Uint8Array(buf)),n=N*N;H=new Float32Array(n);const q=new Int32Array(n);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,g=a[k]|a[n+k]<<8,e=g&1?-(g+1>>1):g>>1;const l=i?q[k-1]:0,t=j?q[k-N]:0;q[k]=e+(i&&j?l+t-q[k-N-1]:i?l:t);H[k]=q[k]/8-100}}
export function hgt(x,z){let u=(x+HALF)/P-.5,v=(z+HALF)/P-.5;if(u<0||v<0||u>=N-1||v>=N-1)return -60;const i=u|0,j=v|0,f=u-i,g=v-j,k=j*N+i;return(H[k]*(1-f)+H[k+1]*f)*(1-g)+(H[k+N]*(1-f)+H[k+N+1]*f)*g}
export function nrm(x,z,o,e=4){const a=hgt(x-e,z)-hgt(x+e,z),b=hgt(x,z-e)-hgt(x,z+e);return o.set(a,2*e,b).normalize()}
// region weights on a coarse grid, for quick lookups by everything else
const RN=256;export let RW;export function regionAt(x,z){const i=Math.min(RN-1,Math.max(0,(x+HALF)/WORLD*RN|0)),j=Math.min(RN-1,Math.max(0,(z+HALF)/WORLD*RN|0));return RW.subarray((j*RN+i)*9,(j*RN+i)*9+9)}
export function topRegion(x,z){const w=regionAt(x,z);let b=0;for(let i=1;i<9;i++)if(w[i]>w[b])b=i;return b}
export const HTEX=`uniform highp sampler2D uH;float hT(vec2 xz){vec2 p=(xz+${HALF}.)/${P.toFixed(1)}-.5;vec2 i=floor(p),f=p-i;ivec2 a=ivec2(clamp(i,vec2(0.),vec2(${N-2}.)));return mix(mix(texelFetch(uH,a,0).r,texelFetch(uH,a+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,a+ivec2(0,1),0).r,texelFetch(uH,a+ivec2(1,1),0).r,f.x),f.y);}`;
export const SPOTS={value:[...Array(24)].map(()=>new T.Vector4(0,0,0,0))}; // trodden ground: x,z,r,kind
export class Land{
 constructor(view){const r=view.r;this.v=view;RW=new Float32Array(RN*RN*9);const w=new Float32Array(9),tx=[0,1,2].map(()=>new Uint8Array(RN*RN*4));for(let j=0;j<RN;j++)for(let i=0;i<RN;i++){weights((i+.5)/RN*WORLD-HALF,(j+.5)/RN*WORLD-HALF,w);const k=j*RN+i;RW.set(w,k*9);for(let q=0;q<9;q++)tx[q>>2][k*4+(q&3)]=w[q]*255}
  const dt=a=>{const t=new T.DataTexture(a,RN,RN);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t};const W=tx.map(dt);
  const h=this.h=new T.DataTexture(H,N,N,T.RedFormat,T.FloatType);h.needsUpdate=true;this.uH={value:h};
  const blit=(w,h,f,un,o={})=>{const rt=new T.WebGLRenderTarget(w,h,{depthBuffer:false,generateMipmaps:!o.nomip,minFilter:o.nomip?T.LinearFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,count:o.count||1});rt.textures.forEach(t=>t.anisotropy=8);const m=new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:'out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;in vec2 v;'+f,uniforms:un,depthTest:false});view.q.material=m;r.setRenderTarget(rt);r.render(view.qs,view.qc);m.dispose();return rt};
  this.nm=blit(1024,1024,`layout(location=0) out vec4 o;uniform highp sampler2D uH;float g(ivec2 p){return texelFetch(uH,clamp(p,ivec2(0),ivec2(${N-1})),0).r;}void main(){ivec2 p=ivec2(v*1024.);float a=g(p+ivec2(-1,0)),b=g(p+ivec2(1,0)),c=g(p+ivec2(0,-1)),d=g(p+ivec2(0,1)),m=g(p);vec3 n=normalize(vec3(a-b,10.,c-d));float cv=0.;for(int i=0;i<8;i++){float q=float(i)*.785;cv+=g(p+ivec2(vec2(cos(q),sin(q))*4.5));}cv=(cv/8.-m)/14.;o=vec4(n.xz*.5+.5,clamp(cv*.5+.5,0.,1.),1.);}`,{uH:this.uH}).texture;
  const hz=k=>blit(512,512,`layout(location=0) out vec4 o;${HTEX}float H0(vec2 p,float h,int c){float a=float(c+${k*4})*.7853982;vec2 d=vec2(cos(a),sin(a));float t=0.,s=9.;for(int i=0;i<44;i++){vec2 q=p+d*s;t=max(t,(max(hT(q),0.)-h)/s);s=s*1.11+3.;}return min(t*.5,1.);}void main(){vec2 p=(v-.5)*5120.;float h=hT(p)+1.5;o=vec4(H0(p,h,0),H0(p,h,1),H0(p,h,2),H0(p,h,3));}`,{uH:this.uH},{nomip:1}).texture;
  U.uHz0.value=hz(0);U.uHz1.value=hz(1);
  const G=blit(2048,2048,`layout(location=0) out vec4 o;layout(location=1) out vec4 o2;${HTEX}uniform sampler2D w0,w1,w2,uDet,nm;uniform vec4 sp[24];
vec3 R(int a){return vec3(float(a>>16&255),float(a>>8&255),float(a&255))/255.;}
void main(){vec2 p=(v-.5)*5120.;float h=hT(p);vec4 A=texture(w0,v),B=texture(w1,v),C=texture(w2,v);vec4 n1=texture(uDet,p/900.),n2=texture(uDet,p/210.+.3),n3=texture(uDet,p/53.);vec3 n=vec3(texture(nm,v).xy*2.-1.,0.);float sl=1.-sqrt(max(0.,1.-dot(n.xy,n.xy)));float cv=texture(nm,v).z*2.-1.;
 float a=smoothstep(.36,.64,n1.r*.55+n2.r*.45),b=smoothstep(.42,.6,n2.r*.6+n3.r*.4);
 vec3 home=mix(R(0x5a7a2e),R(0x86983a),a),mead=mix(R(0x4f8330),R(0x8fa53f),a);mead=mix(mead,R(0xd6c45e),.5*smoothstep(.62,.72,n1.r));
 float sn=smoothstep(-.12,.16,h/900.+.04+(n2.r-.5)*.3-sl*.35);vec3 frost=mix(mix(R(0x5f7d5a),R(0x8a9a74),a),mix(R(0xc3d3e4),R(0xdfe8f1),b),sn);
 vec3 emb=mix(R(0x3c342f),R(0x5a4a3c),a);float vd=length(p-vec2(${VOL.x}.,${VOL.z}.));emb=mix(emb,R(0x57702f),smoothstep(620.,980.,vd+a*160.));emb=mix(emb,R(0x2a2422),smoothstep(420.,200.,vd));
 vec3 sand=mix(R(0xc98f4c),R(0xdcb270),a);sand=mix(sand,R(0xc9763c),.55*smoothstep(60.,170.,h));
 vec3 rose=mix(R(0x648a3c),R(0x97a04c),a);rose=mix(rose,R(0xf2a9bd),.75*b*smoothstep(.42,.56,n1.r+.06));
 vec3 kar=mix(R(0x3f8a3c),R(0x7fae3a),a),sky=mix(R(0x4c8a44),R(0x8bab4c),a);vec3 sto=mix(R(0x4f6256),R(0x74805f),a);sto=mix(sto,R(0x8d86a0),.4*b);
 vec3 g=home*A.x+mead*A.y+frost*A.z+emb*A.w+sand*B.x+rose*B.y+kar*B.z+sky*B.w+sto*C.x;
 vec3 k=R(0x8b8378)*A.x+R(0x9a917c)*A.y+R(0x76829a)*A.z+R(0x40352f)*A.w+R(0xc77a45)*B.x+R(0xa88f86)*B.y+R(0x8f988b)*B.z+R(0x8a9184)*B.w+R(0x4a4a5e)*C.x;
 g*=1.+.25*clamp(-cv,-1.,1.);k*=1.+.35*clamp(-cv,-1.,1.);float isl=smoothstep(2050.,2250.,length(p));g=mix(g,mix(R(0x5fa53c),R(0x9dbb48),a),isl);k=mix(k,R(0x9b9484),isl);
 float bch=smoothstep(7.5,2.,h+(n2.r-.5)*7.+(n3.r-.5)*3.);vec3 bc=mix(mix(R(0xe9d5a0),R(0xd8bd86),b),R(0x4b4550),clamp(A.w+C.x*.8,0.,1.)*.8);bc=mix(bc,R(0xc7d3da),A.z*.8);g=mix(g,bc,bch*.95);
 float tr=0.;for(int i=0;i<24;i++){vec4 s=sp[i];if(s.z<1.)continue;float d=length(p-s.xy)/s.z+(n3.r-.5)*.5;tr=max(tr,smoothstep(1.05,.6,d));}g=mix(g,mix(R(0xb09a68),R(0x8d7a50),b),tr*.75);
 o=vec4(sqrt(g*g),sn*A.z+.0);o.a=clamp(A.z*sn*1.2,0.,1.);o2=vec4(k,clamp(B.x*1.1+B.y*.5,0.,1.));}`,{uH:this.uH,w0:{value:W[0]},w1:{value:W[1]},w2:{value:W[2]},uDet:U.uDet,nm:{value:this.nm},sp:SPOTS},{count:2});
  this.G=G;W.forEach(t=>t.dispose());
  // height bounds per node, bottom level = 80 m
  this.L=7;this.mm=[];{let n=64,mn=new Float32Array(n*n).fill(1e9),mx=new Float32Array(n*n).fill(-1e9);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const h=H[j*N+i];for(const[a,b]of[[i>>4,j>>4],[Math.min(63,i+1>>4),Math.min(63,j+1>>4)]]){const k=b*n+a;if(h<mn[k])mn[k]=h;if(h>mx[k])mx[k]=h}}this.mm.push([mn,mx]);while(n>1){const m=n>>1,a=new Float32Array(m*m),b=new Float32Array(m*m);for(let j=0;j<m;j++)for(let i=0;i<m;i++){const q=[(j*2)*n+i*2,(j*2)*n+i*2+1,(j*2+1)*n+i*2,(j*2+1)*n+i*2+1];a[j*m+i]=Math.min(...q.map(k=>mn[k]));b[j*m+i]=Math.max(...q.map(k=>mx[k]))}this.mm.push([a,b]);mn=a;mx=b;n=m}}
  this.mat=new T.ShaderMaterial({uniforms:{...U,uH:this.uH,uNm:{value:this.nm},uGA:{value:G.textures[0]},uGB:{value:G.textures[1]},uE:{value:new T.Vector4}},defines:QUAL.soft?{SOFT:1}:{},vertexShader:`attribute vec4 nd;varying vec3 vW;varying float vD;uniform vec4 uE;${HTEX}
void main(){vec2 g=position.xz;float s=nd.z,R=uE.w*exp2(nd.w);vec2 w=nd.xy+g*s;float d=length(vec3(w-uE.xy,uE.z));float k=clamp((d/R-.66)/.3,0.,1.);vec2 o=fract(g*G2)*2.*k/GN;w-=o*s*sign(vec2(1.));vec3 p=vec3(w.x,hT(w),w.y);vD=d;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`precision highp float;precision highp sampler2DShadow;varying vec3 vW;varying float vD;uniform sampler2D uNm,uGA,uGB;${LIGHT}
void main(){vec2 v=vW.xz/5120.+.5;vec4 nm=texture(uNm,v);vec3 N=vec3(nm.x*2.-1.,0.,nm.y*2.-1.);N.y=sqrt(max(.04,1.-dot(N.xz,N.xz)));vec3 V=uCam-vW;float d=length(V);V/=d;vec4 GA=texture(uGA,v),GB=texture(uGB,v);
 float nr=smoothstep(420.,60.,d);vec3 an=abs(N);vec2 side=an.x>an.z?vW.zy:vW.xy;vec4 m=texture(uDet,vW.xz/90.),n=texture(uDet,vW.xz/17.);vec4 rs=texture(uDet,side*vec2(1./70.,1./95.)),rt=texture(uDet,side*vec2(1./15.,1./19.));
 float sl=1.-N.y;float r=smoothstep(.17,.34,sl+(m.r-.5)*.34+(n.r-.5)*.14*nr-GA.a*.08);
 vec3 g=GA.rgb;g*=g;vec3 k=GB.rgb;k*=k;
 g*=mix(1.,.62+.8*n.b,nr*(1.-GA.a*.8))*(.82+.36*m.r);float cr=rs.g*.5+rt.g*.22*nr;k*=(1.12-.62*cr)*(.72+.56*rs.r);
 float st=vW.y*.16+rs.r*2.4+m.r*1.5;float bd=smoothstep(.1,.5,abs(fract(st)-.5)*2.);float bd2=fract(sin(floor(st+.5)*17.3)*41.7);k*=mix(vec3(1.),mix(vec3(.72,.66,.7),vec3(1.22,1.1,.96),bd2)*(.8+.25*bd),GB.a*.95+.12);
 vec3 c=mix(g,k,r);float sf=GA.a;
 float hh=vW.y;if(hh<3.){float wet=smoothstep(2.6,.4,hh+(m.r-.5)*1.5);c*=mix(1.,.55,wet);if(hh<0.)c=mix(c,vec3(.02,.09,.1),smoothstep(0.,-14.,hh));}
 float e=1.2;float h0=mix(n.r*.5+n.b*.2,rt.g*-.5,r);vec2 q=vec2(e/17.,0.);vec2 gr=vec2(texture(uDet,vW.xz/17.+q.xy).r-n.r,texture(uDet,vW.xz/17.+q.yx).r-n.r)*1.6;vec2 gs=vec2(texture(uDet,side/15.+q.xy).g-texture(uDet,side/15.).g,texture(uDet,side/15.+q.yx).g-texture(uDet,side/15.).g)*.45;
 vec3 dn=vec3(gr.x,0.,gr.y)*(1.-r)*(1.-sf*.6)+(an.x>an.z?vec3(0.,gs.y,gs.x):vec3(gs.x,gs.y,0.))*r;N=normalize(N-dn*nr);
 vec4 z0=texture(uHz0,v),z1=texture(uHz1,v);float ao=clamp(1.08-dot(z0+z1,vec4(.28)),.3,1.)*(1.-.35*clamp(nm.z*2.-1.,0.,1.));
 float sh=shadowFar(vW.xz)*cloudS(vW.xz)*shadowNear(vW,N);vec3 o=shade(c,N,V,vW,sh,ao,24.,mix(.03,.12,sf));
 o+=c*uSunC*pow(max(dot(-V,uSun),0.),4.)*.25*(1.-r)*sh; // grass lit from behind
 {vec2 a=vW.xz-vec2(${VOL.x}.,${VOL.z}.);float vd=length(a);if(vd<760.){float an2=atan(a.y,a.x);float riv=smoothstep(.09,.0,abs(texture(uDet,vec2(an2*.9,vd*.0011+.2)).r-.5)*1.4)*smoothstep(560.,360.,vd)*smoothstep(118.,150.,vd);riv*=smoothstep(.02,-.04,nm.z*-2.+.98);float fl=texture(uDet,vec2(an2*3.,vd/60.-uT*.05)).g;float cr2=smoothstep(.62,.9,m.g*.5+n.g*.6)*smoothstep(520.,170.,vd)*.5;float L=max(riv*(.35+fl),cr2);o+=vec3(5.,1.05,.12)*L*(1.+.3*sin(uT*.8+vd*.05));}}
 o+=uFlash*c*vec3(.7,.75,1.)*.8;
 gl_FragColor=vec4(air(o,vW),1.);}`});
  this.g=new T.InstancedBufferGeometry;this.at=new T.InstancedBufferAttribute(new Float32Array(4*600),4);this.at.setUsage(T.DynamicDrawUsage);this.g.setAttribute('nd',this.at);this.grid(QUAL.tile);
  this.m=new T.Mesh(this.g,this.mat);this.m.frustumCulled=false;view.scene.add(this.m);this.fr=new T.Frustum;this.bx=new T.Box3;this.pm=new T.Matrix4}
 grid(G){if(this.G2==G)return;this.G2=G;const p=[],ix=[];for(let j=0;j<=G;j++)for(let i=0;i<=G;i++)p.push(i/G,0,j/G);for(let j=0;j<G;j++)for(let i=0;i<G;i++){const a=j*(G+1)+i;if((i+j)%2)ix.push(a,a+G+1,a+1,a+1,a+G+1,a+G+2);else ix.push(a,a+G+1,a+G+2,a,a+G+2,a+1)}this.g.setAttribute('position',new T.Float32BufferAttribute(p,3));this.g.setIndex(ix);this.mat.defines.G2=(G/2).toFixed(1);this.mat.defines.GN=G.toFixed(1);this.mat.needsUpdate=true}
 update(cam){cam.updateProjectionMatrix();const e=this.mat.uniforms.uE.value,c=cam.position;const gy=hgt(c.x,c.z);e.set(c.x,c.z,Math.max(0,c.y-Math.max(gy,0))*.8,QUAL.tile>=32?200:170);this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);this.n=0;this.node(0,0,this.L-1);this.g.instanceCount=this.n;this.at.needsUpdate=true}
 node(i,j,l){const s=80*(1<<l),n=64>>l,x=i*s-HALF,z=j*s-HALF,[mn,mx]=this.mm[l],k=j*n+i;if(mx[k]<-26)return;const b=this.bx;b.min.set(x,mn[k],z);b.max.set(x+s,mx[k],z+s);if(!this.fr.intersectsBox(b))return;
  if(l>0){const e=this.mat.uniforms.uE.value,dx=Math.max(x-e.x,0,e.x-x-s),dz=Math.max(z-e.y,0,e.y-z-s),R=e.w*(1<<l-1);if(dx*dx+dz*dz+e.z*e.z<R*R){this.node(i*2,j*2,l-1);this.node(i*2+1,j*2,l-1);this.node(i*2,j*2+1,l-1);this.node(i*2+1,j*2+1,l-1);return}}
  if(this.n<600){this.at.array.set([x,z,s,l],this.n*4);this.n++}}
}
