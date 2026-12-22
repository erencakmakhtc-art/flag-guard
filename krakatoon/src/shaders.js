import * as THREE from 'three';
const C = h => new THREE.Color(h);
export const U = { uT: { value: 0 }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: C(0xffffff) }, uSky: { value: C(0xffffff) }, uGnd: { value: C(0x446688) }, uFog: { value: C(0xaaddee) }, uSea: { value: C(0x118899) }, uSI: { value: 1 }, uNight: { value: 0 }, uCam: { value: new THREE.Vector3() }, uF: { value: new THREE.Vector2(80, 200) }, uK: { value: new THREE.Vector4() }, uS: { value: 1 }, uFlash: { value: 0 } };
export const LIT = `
uniform vec3 uSun,uSunC,uSky,uGnd,uFog,uSea,uCam;uniform float uSI,uNight,uS,uFlash;uniform vec2 uF;uniform vec4 uK;
vec3 shade(vec3 a,vec3 n,vec3 w,float gl,float spec){vec3 v=normalize(uCam-w);float d=smoothstep(-.2,.8,dot(n,uSun));vec3 amb=mix(uGnd,uSky,n.y*.5+.5);
 vec3 c=a*(amb*.62+uSunC*d*uSI);float r=1.-max(dot(n,v),0.);c+=uSky*pow(r,3.)*.28*(.4+.6*max(n.y,0.));if(spec>0.){vec3 h=normalize(v+uSun);c+=uSunC*spec*smoothstep(.93,.985,dot(n,h));}
 c=mix(c,a*1.35,gl*uNight);return c+uFlash*a*.6;}
vec3 sea(vec3 c,vec3 w){if(w.y<0.)c=mix(c,uSea,1.-exp(w.y*.42/pow(uS,.8)));return c;}
vec3 fogg(vec3 c,vec3 w){float d=distance(w,uCam);return mix(c,uFog,smoothstep(uF.x,uF.y,d)*.92);}
`;
export const propMat = () => new THREE.ShaderMaterial({ uniforms: U, vertexShader: `attribute vec4 col;attribute vec4 aI;varying vec3 vW,vN;varying vec4 vC;varying float vF;
void main(){mat4 m=modelMatrix;vF=0.;
#ifdef USE_INSTANCING
 m=modelMatrix*instanceMatrix;vF=aI.x;
#endif
 vec4 w=m*vec4(position,1.);vW=w.xyz;vN=mat3(m)*normal;vC=vec4(col.rgb*col.rgb,col.a);
#ifdef USE_INSTANCING
 vC.rgb=mix(vC.rgb,vC.rgb*aI.yzw,1.);
#endif
 gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: `varying vec3 vW,vN;varying vec4 vC;varying float vF;${LIT}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 c=shade(vC.rgb,n,vW,vC.a,0.);c=sea(c,vW);c=mix(c,vec3(1.),vF*.75);gl_FragColor=vec4(fogg(c,vW),1.);
#include <colorspace_fragment>
}` });
export const krakMat = () => { const u = { ...U, a: { value: C(0xff5a3c) }, b: { value: C(0xc8203f) }, und: { value: C(0xffd9a8) }, sp: { value: C(0xffb04a) }, hit: { value: 0 }, fren: { value: 0 }, gold: { value: 0 } }; return new THREE.ShaderMaterial({ uniforms: u, vertexShader: `attribute vec3 aU;varying vec3 vW,vN,vU,vO;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;vU=aU;vO=position;gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: `varying vec3 vW,vN,vU,vO;uniform vec3 a,b,und,sp;uniform float hit,fren,uT;${LIT}
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float spots(vec2 p){vec2 i=floor(p),f=fract(p);float m=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);float r=h1(i+g);vec2 o=vec2(r,fract(r*57.3));m=min(m,length(g+o-f)-(.12+.2*fract(r*91.7)));}return m;}
void main(){vec3 n=normalize(vN);vec3 c;float g=0.;
 if(vU.z>.5){float under=smoothstep(.25,.5,abs(fract(vU.y+.5)-.5)*2.);under=1.-smoothstep(.3,.42,abs(vU.y-.5)*2.);under=smoothstep(.62,.74,1.-abs(vU.y-.5)*2.);
  c=mix(b,a,smoothstep(0.,.55,vU.x));c=mix(c,a*1.12,smoothstep(.6,1.,vU.x)*.6);float s=spots(vec2(vU.x*13.,vU.y*5.+vU.z*7.));c=mix(c,sp,smoothstep(.05,-.02,s)*.75*(1.-under));
  vec2 q=vec2(fract(vU.x*17.)-.5,(abs(vU.y-.5)*2.-.13)*3.4);float k=length(q*vec2(1.,1.15));vec3 us=mix(und,und*.55,smoothstep(.36,.3,k)*smoothstep(.12,.2,k));us=mix(us,und*.35,smoothstep(.16,.1,k));c=mix(c,us,under);
 }else{c=mix(b,a,smoothstep(-.5,.7,vO.y));float s=spots(vU.xy*vec2(7.,5.));c=mix(c,sp,smoothstep(.05,-.02,s)*.8*smoothstep(-.1,.4,vO.y));c=mix(c,a*1.25,smoothstep(.8,1.6,vO.y)*.4);}
 c=shade(c,n,vW,0.,.42);c=mix(c,c*1.35+a*.12,uNight);c+=sp*uNight*.2*(vU.z<.5?1.:vU.x);c=mix(c,vec3(1.,.25,.2),hit*.7);c+=sp*fren*(.35+.25*sin(uT*18.));c=sea(c,vW);gl_FragColor=vec4(fogg(c,vW),1.);
#include <colorspace_fragment>
}` }) };
export const eyeMat = () => new THREE.ShaderMaterial({ uniforms: { ...U, e: { value: C(0xffe14a) }, look: { value: new THREE.Vector3(1, 0, 0) }, wide: { value: 0 } }, vertexShader: `varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: `varying vec3 vW,vN;uniform vec3 e,look;uniform float wide;${LIT}
void main(){vec3 n=normalize(vN);vec3 r=normalize(cross(vec3(0.,1.,0.),look)),u=cross(look,r);vec2 p=vec2(dot(n,r),dot(n,u));float f=step(0.,dot(n,look));float d=length(p);vec3 c=mix(vec3(1.),e,smoothstep(.8,.74,d)*f);c=mix(c,e*.55,smoothstep(.6,.72,d)*smoothstep(.8,.74,d)*f);
 float pu=length(p*vec2(1.,mix(1.9,1.25,wide)));c=mix(c,vec3(.03,.02,.05),smoothstep(.5,.45,pu)*f);c=shade(c,n,vW,.35,0.)*1.05;c=mix(c,vec3(1.),smoothstep(.17,.13,length(p-vec2(-.2,.3)))*f);c=mix(c,vec3(1.),smoothstep(.09,.06,length(p-vec2(.2,-.16)))*f*.8);c=sea(c,vW);gl_FragColor=vec4(fogg(c,vW),1.);
#include <colorspace_fragment>
}` });
export const seaMat = (noise, shore, W) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, tN: { value: noise }, tS: { value: shore }, deep: { value: C(0) }, mid: { value: C(0) }, shal: { value: C(0) }, foam: { value: C(0xffffff) }, uZ: { value: 1 }, W: { value: W }, lo: { value: 0 }, storm: { value: 0 } }, vertexShader: `uniform float uT;varying vec3 vW;${WAVE()}
void main(){vec4 w=modelMatrix*vec4(position,1.);w.y+=wave(w.xz);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`, fragmentShader: `varying vec3 vW;uniform float uT,uZ,W,lo,storm;uniform sampler2D tN,tS;uniform vec3 deep,mid,shal,foam;${LIT}
void main(){vec2 p=vW.xz,p0=p;float l=log2(uZ),a=floor(l),f=l-a;float s0=exp2(-a),s1=s0*.5;
 vec2 dr=vec2(uT*.35,uT*.22);vec2 wp=(texture2D(tN,p*s0*.03+uT*.006).gb-.5)*7.;p+=wp/s0;vec4 n0=mix(texture2D(tN,(p*s0+dr*1.2)*.058),texture2D(tN,(p*s1+dr*1.2)*.058),f);vec4 n1=mix(texture2D(tN,(p.yx*s0-dr)*.046),texture2D(tN,(p.yx*s1-dr)*.046),f);
 float sh=texture2D(tS,p0/(W*2.4)+.5).r*40.-8.;// metres off the shore
 float big=texture2D(tN,p0*.0045+uT*.002).g;
 vec3 c=mix(mid,deep,smoothstep(.3,.7,big));c=mix(shal,c,smoothstep(0.,11.,sh+n0.g*3.-1.5));
 float ca=n0.r*.62+n1.r*.38;float line=smoothstep(.2,.02,ca)*.5+smoothstep(.1,.02,n0.r)*.32;c=mix(c,mix(mid*1.5,foam,.5),line*(.42+.4*n1.g));
 float hi=smoothstep(.62,.8,n0.g*n1.g*2.2);c+=foam*hi*.05;
 float wv=sin(sh*1.15-uT*1.7+n0.g*3.)*.5+.5;float sf=smoothstep(4.5,0.,sh)*smoothstep(.72,.86,wv+n1.r*.25)+smoothstep(1.1,.3,sh+n1.g*.8);c=mix(c,foam,clamp(sf,0.,1.)*.88);
 vec3 v=normalize(uCam-vW);vec3 n=normalize(vec3((n0.g-.5)*.8+(n1.b-.5)*.6,1.6,(n1.g-.5)*.8+(n0.b-.5)*.6));float fr=pow(1.-max(dot(n,v),0.),6.);c=mix(c,uSky,min(fr*1.1,.75));
 vec3 h=normalize(v+uSun);float gt=smoothstep(.975,.998,dot(n,h))*smoothstep(.5,.75,n1.r)*smoothstep(.35,.6,n0.r);c+=uSunC*gt*(.5+.35*uNight)*uSI;
 float e=smoothstep(W-14.,W+22.,length(p0));c=mix(c,uFog*.55,e*.85);c+=uFlash*.35;
 float al=mix(.62,.74,smoothstep(0.,20.,sh));al=mix(al,1.,max(e,fr));gl_FragColor=vec4(fogg(c,vW),al);
#include <colorspace_fragment>
}` });
export function WAVE() { return `float wave(vec2 p){return (sin(p.x*.34+uT*1.1)+sin(p.y*.41-uT*.9+p.x*.12)+sin((p.x+p.y)*.21+uT*.7))*.11;}` }
export const wave = (x, z, t) => (Math.sin(x * .34 + t * 1.1) + Math.sin(z * .41 - t * .9 + x * .12) + Math.sin((x + z) * .21 + t * .7)) * .11;
const quad = v => `attribute vec4 aP;attribute vec4 aQ;attribute vec4 aC;attribute float aF;varying vec2 vU;varying vec4 vC;varying vec3 vW;uniform float uT;${WAVE()}
void main(){float c=cos(aQ.z),s=sin(aQ.z);vec2 q=position.xy*aQ.xy;q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);vC=aC;float g=8.;vU=(position.xy*vec2(.94)+.5+vec2(mod(aF,g),g-1.-floor(aF/g)))/g;${v}}`;
export const decMat = tex => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, t: { value: tex } }, vertexShader: quad(`vec3 w=vec3(aP.x+q.x,aP.y,aP.z+q.y);w.y+=wave(w.xz)+.07;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);gl_Position.z-=.0006*gl_Position.w*aQ.w;`), fragmentShader: `varying vec2 vU;varying vec4 vC;varying vec3 vW;uniform sampler2D t;${LIT}
void main(){vec4 x=texture2D(t,vU);float a=x.a*vC.a;if(a<.01)discard;gl_FragColor=vec4(fogg(vC.rgb*x.rgb*x.rgb,vW),a);
#include <colorspace_fragment>
}` });
export const sprMat = tex => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, t: { value: tex } }, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: quad(`vec4 m=viewMatrix*vec4(aP.xyz,1.);m.xy+=q;m.z+=aQ.w;vW=aP.xyz;gl_Position=projectionMatrix*m;`), fragmentShader: `varying vec2 vU;varying vec4 vC;varying vec3 vW;uniform sampler2D t;
void main(){vec4 x=texture2D(t,vU);float add=step(1.,vC.a-.0001);float al=add>.5?vC.a-1.:vC.a;float a=x.a*al;if(a<.004)discard;gl_FragColor=vec4(vC.rgb*x.rgb*x.rgb,1.);
#include <colorspace_fragment>
gl_FragColor.rgb*=a;gl_FragColor.a=add>.5?0.:a;}` });
export const skyMat = () => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...U, top: { value: C(0x4488cc) } }, vertexShader: `varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`, fragmentShader: `varying vec3 d;uniform vec3 top,uSun,uSunC,uFog,uSea;uniform float uNight;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);vec3 c=mix(uFog,top,smoothstep(-.02,.55,v.y));if(v.y<-.1){gl_FragColor=vec4(uSea*.55,1.);return;}float s=dot(v,uSun);c+=uSunC*(smoothstep(.9965,.9975,s)+pow(max(s,0.),24.)*.35);if(uNight>.5){vec3 q=floor(v*90.);c+=step(.994,h(q))*smoothstep(.1,.4,v.y);}gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` });
