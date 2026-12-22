// Renderer, shared light and air, the shadow pass, and the final picture (bloom, light shafts, tone).
import * as T from 'three';
export const lin=h=>new T.Color(h);
const u=v=>({value:v});
export const U={uT:u(0),uSun:u(new T.Vector3(.5,.6,.4).normalize()),uSunC:u(new T.Color(3,2.7,2.2)),uAT:u(new T.Color(.45,.6,.9)),uAB:u(new T.Color(.3,.28,.2)),
 uFC:u(new T.Color(.55,.7,.9)),uFS:u(new T.Color(1,.75,.45)),uFD:u(new T.Vector4(.00022,.0021,0,1)),uCam:u(new T.Vector3),
 uShM:u(new T.Matrix4),uShT:u(null),uShP:u(new T.Vector3(1,1/2048,0)),uHz0:u(null),uHz1:u(null),uSunA:u(new T.Vector3),uDet:u(null),uNight:u(0),uWind:u(new T.Vector2(1,.3)),uFlash:u(0),uCloudS:u(.55)};
export const LIGHT=`
uniform float uT,uNight,uFlash,uCloudS;uniform vec3 uSun,uSunC,uAT,uAB,uFC,uFS,uCam,uShP,uSunA;uniform vec4 uFD;uniform mat4 uShM;uniform highp sampler2DShadow uShT;uniform sampler2D uHz0,uHz1,uDet;
float shadowNear(vec3 w,vec3 N){if(uShP.x<.5)return 1.;vec4 q=uShM*vec4(w+N*.09,1.);vec3 p=q.xyz*.5+.5;vec2 e=abs(q.xy);float edge=max(e.x,e.y);if(edge>=1.||p.z>=1.||p.z<=0.)return 1.;float b=.0004,t=uShP.y;p.z-=b;
 float s=texture(uShT,p);
 #ifdef SOFT
 s=s*.28+.18*(texture(uShT,p+vec3(t*1.3,t*.5,0))+texture(uShT,p+vec3(-t*.5,t*1.3,0))+texture(uShT,p+vec3(-t*1.3,-t*.5,0))+texture(uShT,p+vec3(t*.5,-t*1.3,0)));
 #endif
 return mix(s,1.,smoothstep(.82,1.,edge));}
float shadowFar(vec2 xz){vec2 v=xz/5120.+.5;if(uSun.y<.0)return 0.;vec4 a=texture(uHz0,v),b=texture(uHz1,v);float A=uSunA.x;int i=int(A);float f=A-float(i);float h[9];h[0]=a.x;h[1]=a.y;h[2]=a.z;h[3]=a.w;h[4]=b.x;h[5]=b.y;h[6]=b.z;h[7]=b.w;h[8]=a.x;float t=mix(h[i],h[i+1],f)*2.;return smoothstep(t-.035,t+.05,uSunA.y);}
float cloudS(vec2 xz){float n=texture(uDet,xz/5200.+uT*vec2(.0011,.0004)).r*.65+texture(uDet,xz/1500.+uT*vec2(.003,.001)).r*.35;return 1.-uCloudS*smoothstep(.5,.72,n);}
vec3 air(vec3 c,vec3 w){vec3 d=w-uCam;float l=length(d);d/=max(l,.01);float hh=uFD.y;float a=uCam.y*hh,k=d.y*l*hh;float den=exp(-max(a,-.3))*(abs(k)>.001?(1.-exp(-k))/k:1.);float f=1.-exp(-(uFD.x*.45+uFD.x*1.1*den)*l);
 f=clamp(f*uFD.w,0.,1.);float s=max(dot(d,uSun),0.);vec3 fc=mix(uFC,uFS,pow(s,6.)*.75);return mix(c,fc,f);}
vec3 shade(vec3 alb,vec3 N,vec3 V,vec3 w,float sh,float ao,float gl,float sp){float nl=max(dot(N,uSun),0.);vec3 amb=mix(uAB,uAT,N.y*.5+.5);vec3 c=alb*(uSunC*nl*sh+amb*ao);
 if(sp>0.){vec3 H=normalize(uSun+V);float nh=max(dot(N,H),0.);c+=uSunC*sh*nl*sp*pow(nh,gl)*(gl+8.)*.03;}return c;}
`;
export const VHEAD=`varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;uniform float uT;uniform vec2 uWind;`;
export function mat(o){const v=`${VHEAD}
#include <skinning_pars_vertex>
${o.vp||''}
void main(){vec3 objectNormal=normal,transformed=position;vUv=vec2(0.);vC=vec4(1.);
${o.v0||''}
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
#ifdef USE_INSTANCING
transformed=(instanceMatrix*vec4(transformed,1.)).xyz;objectNormal=mat3(instanceMatrix)*objectNormal;
#endif
vec4 w=modelMatrix*vec4(transformed,1.);vN=normalize(mat3(modelMatrix)*objectNormal);
${o.v1||''}
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
 const f=`precision highp float;precision highp sampler2DShadow;varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;${LIGHT}
${o.fp||''}
void main(){vec3 N=normalize(vN);vec3 V=normalize(uCam-vW);${o.two?'if(!gl_FrontFacing)N=-N;':''}
${o.f}}`;
 const m=new T.ShaderMaterial({vertexShader:v,fragmentShader:f,uniforms:{...U,...(o.u||{})},defines:{...(QUAL.soft?{SOFT:1}:{}),...(o.d||{})},side:o.two?T.DoubleSide:T.FrontSide,transparent:!!o.tr,depthWrite:o.dw??!o.tr,blending:o.add?T.AdditiveBlending:T.NormalBlending});
 const dm=new T.ShaderMaterial({vertexShader:v,fragmentShader:`precision highp float;varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;${o.fdp||''}void main(){${o.fd||''}gl_FragColor=vec4(1.);}`,uniforms:{...U,...(o.u||{})},defines:{...(o.d||{}),DEPTH:1},side:T.DoubleSide,colorWrite:false});
 m.depthTwin=dm;return m}
// plain painted things: colour per corner, alpha = glow
export const PAINT={v0:'vC=vec4(color.rgb,glow);',vp:'attribute vec3 color;attribute float glow;',f:'float sh=shadowNear(vW,N)*cloudS(vW.xz);vec3 c=shade(vC.rgb,N,V,vW,sh,1.,20.,.05);c+=vC.rgb*vC.a*(2.+4.*uNight);gl_FragColor=vec4(air(c,vW),1.);'};
export const QUAL={soft:1,bloom:1,shafts:1,ms:4,sh:2048,scale:1,trees:1,grass:1,tile:32,clouds:1,name:'high'};
export const casters=new Set;export const cast=(m)=>{m.layers.enable(1);casters.add(m);return m};
export class View{
 constructor(canvas){const r=this.r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false,depth:false});r.autoClear=false;r.outputColorSpace=T.LinearSRGBColorSpace;r.toneMapping=T.NoToneMapping;r.info.autoReset=false;
  this.scene=new T.Scene;this.scene.matrixWorldAutoUpdate=true;this.cam=new T.PerspectiveCamera(60,1,.4,14000);this.sc=new T.OrthographicCamera(-1,1,1,-1,1,1400);this.sc.layers.set(1);
  this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.qs=new T.Scene;this.qs.add(this.q);this.qc=new T.Camera;
  this.px=1;this.shafts=new T.Vector3(.5,.5,0);this.fx={uHurt:u(0),uSpeed:u(0),uFade:u(0),uSat:u(1)};this.build()}
 fs(f,un){const m=new T.ShaderMaterial({vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;varying vec2 v;'+f,uniforms:un,depthTest:false,depthWrite:false});return m}
 build(){const half={type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};this.half=half;
  this.down=this.fs('uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v-vec2(p.x,-p.y)).rgb;c/=8.;if(k>0.){c=min(c,vec3(30.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.4,l);}gl_FragColor=vec4(c,1.);}',{t:u(null),p:u(new T.Vector2),k:u(0)});
  this.up=this.fs('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);c+=texture2D(t,v+vec2(-p.x*2.,0.)).rgb+texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v+vec2(0.,-p.y*2.)).rgb;c+=2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v-vec2(p.x,-p.y)).rgb);gl_FragColor=vec4(c/12.,1.);}',{t:u(null),p:u(new T.Vector2)});this.up.blending=T.AdditiveBlending;this.up.transparent=true;
  this.ray=this.fs('uniform sampler2D t;uniform vec3 s;void main(){vec2 d=(s.xy-v)/24.*.9;vec2 q=v;vec3 c=vec3(0.);float w=1.;for(int i=0;i<24;i++){q+=d;c+=texture2D(t,q).rgb*w;w*=.93;}gl_FragColor=vec4(c/24.*s.z,1.);}',{t:u(null),s:u(this.shafts)});
  this.fin=this.fs(`uniform sampler2D t,b,g;uniform float uHurt,uSpeed,uFade,uSat,uAsp;uniform vec2 kk;
vec3 tone(vec3 x){x*=.66;vec3 a=x*(2.51*x+.03),b=x*(2.43*x+.59)+.14;return clamp(a/b,0.,1.);}
void main(){vec2 q=v-.5;float r=dot(q,q);vec3 c;c=texture2D(t,v).rgb;if(uSpeed>.02){vec2 d=q*uSpeed*r*.07;c=c*.4+.2*(texture2D(t,v-d).rgb+texture2D(t,v-d*2.).rgb+texture2D(t,v-d*3.).rgb);}
 c+=texture2D(b,v).rgb*kk.x;c+=texture2D(g,v).rgb*kk.y;
 c=tone(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.09*uSat);c=mix(c,c*c*(3.-2.*c),.22);c+=vec3(.012,.004,.02)*(1.-l);c*=1.-r*.62;c=mix(c,vec3(.75,.05,.02),uHurt*smoothstep(.1,.6,r));
 c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c*(1.-uFade),1.);}`,{t:u(null),b:u(null),g:u(null),kk:u(new T.Vector2(.5,.6)),uAsp:u(1),...this.fx});this.shSize=0}
 size(w,h,dpr){const r=this.r;this.W=w;this.H=h;r.setPixelRatio(1);const s=Math.min(dpr,2)*QUAL.scale;const cap=Math.min(1,(QUAL.cap||2304)/(Math.max(w,h)*s));const W=this.w=Math.max(2,Math.round(w*s*cap)),H=this.h=Math.max(2,Math.round(h*s*cap));r.setSize(W,H,false);this.cam.aspect=w/h;
  this.rt?.dispose();this.bl?.forEach(b=>b.dispose());this.gr?.dispose();
  this.rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:QUAL.ms,depthBuffer:true,minFilter:T.LinearFilter,magFilter:T.LinearFilter});this.bl=[];let a=W,b=H;for(let i=0;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);this.bl.push(new T.WebGLRenderTarget(a,b,this.half))}this.gr=new T.WebGLRenderTarget(this.bl[1].width,this.bl[1].height,this.half)}
 shadowSize(){if(this.shSize==QUAL.sh)return;this.shSize=QUAL.sh;this.srt?.depthTexture?.dispose();this.srt?.dispose();if(!QUAL.sh){U.uShP.value.x=0;return}const n=QUAL.sh;const s=this.srt=new T.WebGLRenderTarget(n,n,{depthBuffer:true,minFilter:T.NearestFilter,magFilter:T.NearestFilter});const d=s.depthTexture=new T.DepthTexture(n,n,T.UnsignedIntType);d.compareFunction=T.LessEqualCompare;d.minFilter=d.magFilter=T.LinearFilter;U.uShT.value=d;U.uShP.value.set(1,1/n,0)}
 pass(m,to){this.q.material=m;this.r.setRenderTarget(to);this.r.render(this.qs,this.qc)}
 shadow(at,R=85){this.shadowSize();if(!QUAL.sh)return;const s=this.sc,L=U.uSun.value,n=QUAL.sh;s.left=-R;s.right=R;s.top=R;s.bottom=-R;const up=Math.abs(L.y)>.95?new T.Vector3(1,0,0):new T.Vector3(0,1,0);
  s.up.copy(up);s.position.copy(L).multiplyScalar(500);s.lookAt(0,0,0);s.updateMatrixWorld();const inv=s.matrixWorld.clone().invert();const p=at.clone().applyMatrix4(inv);const t=2*R/n;const off=new T.Vector3(Math.round(p.x/t)*t-p.x,Math.round(p.y/t)*t-p.y,0).applyMatrix4(new T.Matrix4().extractRotation(s.matrixWorld));s.position.copy(at).add(off).addScaledVector(L,500);s.updateMatrixWorld();s.updateProjectionMatrix();
  U.uShM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);U.uShT.value=null;for(const c of casters){c._m=c.material;c.material=c.material.depthTwin}this.r.setRenderTarget(this.srt);this.r.clear();this.r.render(this.scene,s);for(const c of casters)c.material=c._m;U.uShT.value=this.srt.depthTexture}
 render(at,R){const r=this.r;r.info.reset();U.uCam.value.setFromMatrixPosition(this.cam.matrixWorld);this.cam.updateProjectionMatrix();this.shadow(at,R);r.setRenderTarget(this.rt);r.setClearColor(0,1);r.clear();r.render(this.scene,this.cam);
  const F=this.fin.uniforms;F.t.value=this.rt.texture;if(QUAL.bloom){let src=this.rt;this.bl.forEach((b,i)=>{const D=this.down.uniforms;D.t.value=src.texture;D.p.value.set(1/src.width,1/src.height);D.k.value=i?0:1.5;this.pass(this.down,b);src=b});for(let i=this.bl.length-1;i>0;i--){this.up.uniforms.t.value=this.bl[i].texture;this.up.uniforms.p.value.set(.5/this.bl[i].width,.5/this.bl[i].height);this.pass(this.up,this.bl[i-1])}F.b.value=this.bl[0].texture;F.kk.value.x=.2}else F.kk.value.x=0;
  if(QUAL.shafts&&QUAL.bloom){const s=this.shafts,p=U.uSun.value.clone().multiplyScalar(1e4).add(this.cam.position).project(this.cam);const f=new T.Vector3;this.cam.getWorldDirection(f);const d=f.dot(U.uSun.value);if(d>.2){s.set(p.x*.5+.5,p.y*.5+.5,Math.min(1,(d-.2)*1.6)*Math.max(0,1-Math.max(Math.abs(p.x),Math.abs(p.y))*.45));this.ray.uniforms.t.value=this.bl[1].texture;this.pass(this.ray,this.gr);F.g.value=this.gr.texture;F.kk.value.y=.35}else F.kk.value.y=0}else F.kk.value.y=0;
  this.pass(this.fin,null)}}
