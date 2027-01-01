// Renderer core: shared light/fog/shadow shader chunks, sky, shadow pass, bloom + tone mapping, quality tiers.
import * as T from 'three';
export {T};
const v3=(x,y,z)=>new T.Vector3(x,y,z),C=(h)=>new T.Color().setHex(h,T.SRGBColorSpace).convertSRGBToLinear?new T.Color(h):new T.Color(h);
export const U={uSun:{value:v3(.5,.5,.5).normalize()},uSunC:{value:new T.Color()},uSkyA:{value:new T.Color()},uGndA:{value:new T.Color()},uHor:{value:new T.Color()},uZen:{value:new T.Color()},uGlow:{value:new T.Color()},uCam:{value:v3(0,0,0)},uT:{value:0},uFog:{value:new T.Vector4(.004,0,0,0)},uShT:{value:null},uShM:{value:new T.Matrix4()},uShP:{value:new T.Vector4(1/2048,1,40,0)},uNoise:{value:null},uHM:{value:null},uTex:{value:null},uTeam:{value:[new T.Color(),new T.Color()]},uEmb:{value:null},uWind:{value:new T.Vector3(.8,.6,1)},uCloud:{value:new T.Vector4(.5,.5,0,0)},uWet:{value:0},uSnow:{value:0},uExp:{value:1},uLP:{value:Array.from({length:6},()=>new T.Vector4(0,-999,0,1))},uLC:{value:Array.from({length:6},()=>new T.Vector3())}};
export const HEAD=`precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler2DShadow;
uniform vec3 uSun,uSunC,uSkyA,uGndA,uHor,uZen,uGlow,uCam,uWind;uniform vec4 uFog,uShP,uCloud;uniform float uT,uWet,uSnow,uExp;uniform sampler2D uNoise;
#define sat(x) clamp(x,0.,1.)
`;
export const LIT=`uniform sampler2DShadow uShT;uniform mat4 uShM;
vec3 skyCol(vec3 d){float h=max(d.y,0.);float s=max(dot(d,uSun),0.);vec3 c=mix(uHor,uZen,pow(sat(h*1.25),.55));c+=uGlow*(pow(s,6.)*.35+pow(s,48.)*.5)*(1.-h*.6);return c;}
float cloudSh(vec3 p){return mix(1.,smoothstep(.36,.62,1.-texture(uNoise,(p.xz-uSun.xz/max(uSun.y,.2)*p.y)*.0042+uT*vec2(.0022,.0014)).g),uCloud.z);}
float shadow(vec3 p,vec3 n){
#ifdef NOSHADOW
return 1.;
#else
vec4 s=uShM*vec4(p+n*.05,1.);vec3 q=s.xyz*.5+.5;float f=smoothstep(.40,.5,max(abs(q.x-.5),abs(q.y-.5)));if(f>=1.||q.z>1.)return 1.;q.z-=.0006;float r=0.;vec2 t=vec2(uShP.x);
#ifdef SHLOW
r=texture(uShT,q);
#else
float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));
r+=texture(uShT,vec3(q.xy+m*vec2(.9,.2)*t*1.3,q.z));r+=texture(uShT,vec3(q.xy+m*vec2(-.5,.8)*t*1.3,q.z));r+=texture(uShT,vec3(q.xy+m*vec2(-.6,-.7)*t*1.3,q.z));r+=texture(uShT,vec3(q.xy+m*vec2(.3,-.4)*t*1.3,q.z));r*=.25;
#endif
return mix(r,1.,f);
#endif
}
// fires: a handful of round lights, the strongest near the eye (World.lamps)
uniform vec4 uLP[6];uniform vec3 uLC[6];
vec3 lamp(vec3 p,vec3 n){vec3 c=vec3(0.);for(int i=0;i<NLAMP;i++){vec3 d=uLP[i].xyz-p;float q=dot(d,d),r=uLP[i].w,k=sat(1.-q/(r*r));c+=uLC[i]*(k*k/(1.+q*.05)*(.25+.75*sat(dot(n,d)*inversesqrt(q+.01))));}return c;}
vec3 amb(vec3 n){return mix(uGndA,uSkyA,n.y*.5+.5);}
vec3 fogged(vec3 c,vec3 p){vec3 d=p-uCam;float L=length(d);d/=L;float h=exp(-max(0.,(p.y+uCam.y)*.5-uFog.z)*uFog.w);float f=1.-exp(-pow(L*uFog.x,1.35)*mix(1.,h,.7));d.y=max(d.y*.5,.015);vec3 fc=skyCol(normalize(d));return mix(c,fc,sat(f)*uFog.y);}
`;
export const TONE=`vec3 tone(vec3 c){c*=uExp;c=max(c,0.);vec3 a=c*(2.51*c+.03),b=c*(2.43*c+.59)+.14;c=sat(a/b);return pow(c,vec3(1./2.2));}
`;
export const OUT=`out vec4 oC;`+TONE+`void emit(vec3 c,float a){if(!(dot(abs(c),vec3(1.))<1e5))c=vec3(.2);
#ifdef DIRECT
oC=vec4(tone(c),a);
#else
oC=vec4(min(c,vec3(24.)),a);
#endif
}
`;
export const VH=HEAD+`uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position;in vec3 normal;
`;
export const Q={level:2,direct:false,shadow:2048,sh:1,grass:1,msaa:4,bloom:1,dpr:1.5,lod:1};
export const TIERS=[
  {name:'low',direct:true,shadow:0,grass:.16,msaa:0,bloom:0,dpr:.85,lod:.45,grassR:.5,trees:.5,army:.6,terr:2,px:.75},
  {name:'mid',direct:false,shadow:1024,grass:.42,msaa:0,fxaa:1,bloom:1,dpr:1.25,lod:.6,grassR:.75,trees:.8,army:.8,terr:1,shlow:1,px:1.7},
  {name:'high',direct:false,shadow:2048,grass:1,msaa:4,bloom:1,dpr:1.5,lod:1,grassR:1,trees:1,army:1,terr:1,px:3.2}];
const all=[];
export function mat(o){const def={...(o.defines||{})};if(Q.direct)def.DIRECT=1;if(!Q.shadow)def.NOSHADOW=1;if(Q.shlow)def.SHLOW=1;if(Q.level>0)def.HQ=1;def.NLAMP=[2,4,6][Q.level];const m=new T.RawShaderMaterial({glslVersion:T.GLSL3,defines:def,vertexShader:o.v,fragmentShader:o.f,uniforms:{...U,...(o.u||{})},side:o.side??T.FrontSide,transparent:!!o.transparent,depthWrite:o.depthWrite??true,depthTest:o.depthTest??true,blending:o.blending??(o.transparent?T.NormalBlending:T.NoBlending),premultipliedAlpha:!!o.pre,alphaToCoverage:!!(o.a2c&&Q.msaa&&!Q.direct),colorWrite:o.colorWrite??true});if(o.poly){m.polygonOffset=true;m.polygonOffsetFactor=o.poly;m.polygonOffsetUnits=o.poly}all.push(m);return m}
export class Pack{ // binary mesh pack
  constructor(ab){const n=new DataView(ab).getUint32(0,true);this.h=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,n)));this.ab=ab;this.o=4+n;this.g={}}
  geo(k){if(this.g[k])return this.g[k];const m=this.h[k],o=this.o,ab=this.ab,g=new T.BufferGeometry();if(!m)throw Error('mesh '+k);g.setAttribute('position',new T.BufferAttribute(new Int16Array(ab,o+m.p,m.n*4),4,true));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(ab,o+m.nn,m.n*4),4,true));g.setAttribute('aC',new T.BufferAttribute(new Uint8Array(ab,o+m.c,m.n*4),4,true));g.setAttribute('aE',new T.BufferAttribute(new Uint8Array(ab,o+m.e,m.n*4),4,true));g.setAttribute('aB',new T.BufferAttribute(new Uint8Array(ab,o+m.b,m.n*4),4,false));
    if(m.u>=0)g.setAttribute('aU',new T.BufferAttribute(new Int16Array(ab,o+m.u,m.n*2),2,false));g.setIndex(new T.BufferAttribute(m.n>65535?new Uint32Array(ab,o+m.i,m.ni):new Uint16Array(ab,o+m.i,m.ni),1));g.userData.s=m.s;g.boundingSphere=new T.Sphere(v3(0,0,0),m.s*1.8);return this.g[k]=g}
  clip(k){const c=this.h.clips[k];if(!c.a)c.a=new Int16Array(this.ab,this.o+c.o,c.n*68);return c}}
// surface shading shared by armour, props and weapons
export const PBR=`vec3 shade(vec3 alb,float met,float rough,float ao,vec3 n,vec3 p,float sh){
vec3 v=normalize(uCam-p);float nl=dot(n,uSun);vec3 h=normalize(v+uSun);float nv=sat(dot(n,v));
vec3 f0=mix(vec3(.04),alb,met);float a=rough*rough;float nh=sat(dot(n,h));float d=a*a/(3.1416*pow(nh*nh*(a*a-1.)+1.,2.));float k=.25/max(.1,mix(nv*nv,1.,.4)*mix(1.,sat(dot(uSun,h)),.6)+.05);
vec3 F=f0+(1.-f0)*pow(1.-sat(dot(v,h)),5.);float wrap=sat((nl+.12)/1.12);
vec3 c=alb*(1.-met)*(uSunC*wrap*sh+amb(n)*ao);
c+=uSunC*F*min(d*k,14.)*sat(nl)*sh;
vec3 r=reflect(-v,n);vec3 env=mix(uGndA*.9,skyCol(vec3(r.x,abs(r.y)*.9+.05,r.z)),smoothstep(-.25,.25,r.y));env=mix(env,amb(n)*1.1,rough*.75);
c+=env*(f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.))*ao*ao*mix(1.,1.5,met);
c+=alb*uGlow*pow(1.-nv,3.)*ao*.35*sat(dot(-v,uSun)*.5+.6)*sh;c+=alb*(1.-met*.5)*lamp(p,n)*(.35+.65*ao);return c;}
`;
export class Gfx{
  constructor(canvas,o={}){const n=()=>{};this.r=o.nul?{setPixelRatio:n,setSize:n,setRenderTarget:n,clear:n,clearDepth:n,render:n,info:{reset:n,render:{}}}:new T.WebGLRenderer({canvas,context:o.context,antialias:!!Q.direct,powerPreference:'high-performance',alpha:false,stencil:false});this.r.outputColorSpace=T.LinearSRGBColorSpace;this.r.toneMapping=T.NoToneMapping;this.r.autoClear=false;this.r.info.autoReset=false;this.r.sortObjects=true;
    this.scene=new T.Scene();this.scene.matrixWorldAutoUpdate=true;this.shScene=new T.Scene();this.vmScene=new T.Scene();this.cam=new T.PerspectiveCamera(72,1,.12,900);this.vmCam=new T.PerspectiveCamera(64,1,.02,6);this.scale=1;
    this.scene.add(this.cam);
    if(Q.shadow){const d=new T.DepthTexture(Q.shadow,Q.shadow,T.UnsignedIntType);d.compareFunction=T.LessEqualCompare;d.minFilter=d.magFilter=T.LinearFilter;this.shRT=new T.WebGLRenderTarget(Q.shadow,Q.shadow,{depthTexture:d,format:T.RedFormat,type:T.UnsignedByteType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});U.uShT.value=d;U.uShP.value.x=1/Q.shadow}
    this.shCam=new T.OrthographicCamera(-1,1,1,-1,1,260);this.shR=o.shR||34;
    const tri=new T.BufferGeometry();tri.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));tri.boundingSphere=new T.Sphere(v3(0,0,0),1e9);this.tri=tri;this.fsS=new T.Scene();this.fsM=new T.Mesh(tri);this.fsM.frustumCulled=false;this.fsS.add(this.fsM);this.fsC=new T.Camera();
    this.fx={uSrc:{value:null},uBl:{value:null},uPx:{value:new T.Vector2()},uHurt:{value:0},uSpeed:{value:0},uFlash:{value:0},uFade:{value:0},uSatu:{value:1},uTint:{value:new T.Color(1,1,1)},uFlashC:{value:new T.Color(1,1,1)},uTitan:{value:0}};
    const fv=`precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;const fm=(f,o={})=>new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:fv,fragmentShader:'precision highp float;in vec2 vU;out vec4 oC;uniform sampler2D uSrc,uBl;uniform vec2 uPx;uniform float uT,uExp,uHurt,uSpeed,uFlash,uFade,uSatu,uTitan;uniform vec3 uTint,uFlashC;\n#define sat(x) clamp(x,0.,1.)\n'+f,uniforms:{...this.fx,uT:U.uT,uExp:U.uExp},depthTest:false,depthWrite:false,blending:o.b??T.NoBlending,transparent:o.b!==undefined});
    if(!Q.direct){this.mDown=fm(`void main(){vec3 c=vec3(0.);c+=texture(uSrc,vU+uPx*vec2(-1.,-1.)).rgb;c+=texture(uSrc,vU+uPx*vec2(1.,-1.)).rgb;c+=texture(uSrc,vU+uPx*vec2(-1.,1.)).rgb;c+=texture(uSrc,vU+uPx*vec2(1.,1.)).rgb;c*=.25;oC=vec4(c,1.);}`);
      this.mPre=fm(`void main(){vec3 c=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;vec3 s=texture(uSrc,vU+uPx*o).rgb;if(!(dot(abs(s),vec3(1.))<1e5))s=vec3(0.);float k=1./(1.+max(s.r,max(s.g,s.b)));c+=s*k;w+=k;}c/=w;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.85,2.4,l);oC=vec4(min(c,vec3(6.)),1.);}`);
      this.mUp=fm(`void main(){vec3 c=texture(uSrc,vU).rgb*4.;c+=texture(uSrc,vU+uPx*vec2(-1.,0.)).rgb*2.;c+=texture(uSrc,vU+uPx*vec2(1.,0.)).rgb*2.;c+=texture(uSrc,vU+uPx*vec2(0.,-1.)).rgb*2.;c+=texture(uSrc,vU+uPx*vec2(0.,1.)).rgb*2.;c+=texture(uSrc,vU+uPx).rgb;c+=texture(uSrc,vU-uPx).rgb;c+=texture(uSrc,vU+uPx*vec2(1.,-1.)).rgb;c+=texture(uSrc,vU+uPx*vec2(-1.,1.)).rgb;oC=vec4(c/16.*.82,1.);}`,{b:T.AdditiveBlending});
      // edge smoothing in the last pass: on built-in graphics it costs a tenth of multisampling
      const FX=Q.fxaa?`vec3 cp(vec2 u){vec3 c=texture(uSrc,u).rgb;return c/(1.+max(c.r,max(c.g,c.b)));}
vec3 aa(vec2 u){const vec3 L=vec3(.3,.59,.11);vec3 m=cp(u);float a=dot(cp(u+uPx*vec2(-1.,-1.)),L),b=dot(cp(u+uPx*vec2(1.,-1.)),L),c=dot(cp(u+uPx*vec2(-1.,1.)),L),d=dot(cp(u+uPx),L),e=dot(m,L),lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));vec3 r=m;
if(hi-lo>max(.018,hi*.10)){vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=1./(min(abs(q.x),abs(q.y))+max((a+b+c+d)*.03125,.004));q=clamp(q*k,-6.,6.)*uPx;vec3 A=.5*(cp(u-q*.1667)+cp(u+q*.1667)),B=A*.5+.25*(cp(u-q*.5)+cp(u+q*.5));float l=dot(B,L);r=l<lo||l>hi?A:B;}return r/max(1.-max(r.r,max(r.g,r.b)),.02);}
`:'vec3 aa(vec2 u){return texture(uSrc,u).rgb;}\n';this.mFin=fm(TONE.replace('sat','sat')+FX+`void main(){vec2 u=vU;vec2 q=u-.5;vec3 c;float s=uSpeed;if(s>.01){c=vec3(0.);float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);for(int i=0;i<6;i++){float k=(float(i)+n)/6.;c+=texture(uSrc,.5+q*(1.-k*s*.09*smoothstep(.12,.7,length(q)))).rgb;}c/=6.;}else c=aa(u);
c+=texture(uBl,u).rgb*.42;c=tone(c);float v=dot(q,q);c*=1.-v*.55;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,uSatu*1.10);c=mix(c,c*c*(3.-2.*c),.22);c*=uTint;
c=mix(c,vec3(.55,.03,.02)*(.35+l),sat(uHurt*smoothstep(.10,.55,v)*1.7));c+=vec3(1.,.72,.25)*uTitan*smoothstep(.12,.6,v)*.5;c=mix(c,uFlashC,uFlash);c*=1.-uFade;c+=(fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;oC=vec4(c,1.);}`)}
    this.mFade=fm(`void main(){float v=dot(vU-.5,vU-.5);vec4 a=vec4(.55,.03,.02,sat(uHurt*smoothstep(.10,.55,v)*1.2));a=mix(a,vec4(1.,.72,.25,.35),uTitan*smoothstep(.12,.6,v)*.6);a=mix(a,vec4(uFlashC,1.),uFlash);a=mix(a,vec4(0.,0.,0.,1.),uFade);oC=a;}`,{b:T.NormalBlending})}
  // The canvas keeps its size; only the picture behind it is drawn smaller on a slow machine and stretched in the last pass. Giving a canvas a new size wipes it, and that showed as a flash. Must be called right before a frame is drawn.
  size(w,h,dpr){this.w=w;this.h=h;if(Q.px)dpr=Math.min(dpr,Math.sqrt(Q.px*1e6/Math.max(1,w*h)));this.r.setPixelRatio(1);const R=k=>[Math.max(2,Math.round(w*dpr*k)),Math.max(2,Math.round(h*dpr*k))],[W,H]=R(this.scale),[CW,CH]=Q.direct?[W,H]:R(1);if(this.CW!==CW||this.CH!==CH){this.CW=CW;this.CH=CH;this.r.setSize(CW,CH,false)}this.cam.aspect=this.vmCam.aspect=w/h;if(this.W===W&&this.H===H)return;this.W=W;this.H=H;
    if(!Q.direct){this.rt?.dispose();this.bl?.forEach(b=>b.dispose());this.rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:Q.msaa,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,resolveDepthBuffer:false,resolveStencilBuffer:false});this.bl=[];let a=W>>1,b=H>>1;for(let i=0;i<5;i++){this.bl.push(new T.WebGLRenderTarget(Math.max(a,2),Math.max(b,2),{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false}));a>>=1;b>>=1}}}
  pass(m,src,dst,clear){this.fsM.material=m;this.fx.uSrc.value=src;if(src?.image)this.fx.uPx.value.set(1/src.image.width,1/src.image.height);this.r.setRenderTarget(dst);this.r.render(this.fsS,this.fsC)}
  shadowPass(focus){const R=this.shR,c=this.shCam,s=U.uSun.value;c.left=c.bottom=-R;c.right=c.top=R;const up=Math.abs(s.y)>.95?v3(0,0,1):v3(0,1,0);c.up.copy(up);c.position.copy(focus).addScaledVector(s,120);c.lookAt(focus);c.updateMatrixWorld();
    const t=2*R/Q.shadow,m=c.matrixWorld.elements,x=v3(m[0],m[1],m[2]),y=v3(m[4],m[5],m[6]);const px=c.position.dot(x),py=c.position.dot(y);c.position.addScaledVector(x,Math.round(px/t)*t-px).addScaledVector(y,Math.round(py/t)*t-py);c.updateMatrixWorld();c.updateProjectionMatrix();c.matrixWorldInverse.copy(c.matrixWorld).invert();U.uShM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);
    this.r.setRenderTarget(this.shRT);this.r.clear(true,true,false);this.r.render(this.shScene,c)}
  // Build every shader and upload every mesh behind the loading screen, so nothing stalls the first time it is seen.
  async warm(tick){const r=this.r;if(!r.compileAsync)return;const jobs=[[this.scene,this.cam,Q.direct?null:this.rt],[this.vmScene,this.vmCam,Q.direct?null:this.rt]];if(Q.shadow)jobs.push([this.shScene,this.shCam,this.shRT]);for(const[s,c,t]of jobs){r.setRenderTarget(t);const p=r.compileAsync(s,c);r.setRenderTarget(null);await Promise.race([p,new Promise(o=>setTimeout(o,6000))]);tick?.()}
    const off=[],cu=[];for(const[s]of jobs)s.traverse(o=>{if(o.frustumCulled){o.frustumCulled=false;cu.push(o)}if(!o.visible){o.visible=true;off.push(o)}const g=o.geometry;if(g?.isInstancedBufferGeometry&&!g.instanceCount){g.instanceCount=1;off.push(g)}});this.shF=null;const a=this.vmScene.visible;this.vmScene.visible=true;this.render(new T.Vector3());this.vmScene.visible=a;for(const o of cu)o.frustumCulled=true;for(const o of off)o.isInstancedBufferGeometry?o.instanceCount=0:o.visible=false;/* that picture held everything at once: a clean one goes over it before anybody can see it */this.shF=null;this.render(this.lf||new T.Vector3())}
  render(focus){this.lf=focus;const r=this.r;r.info.reset();this.cam.updateMatrixWorld();U.uCam.value.setFromMatrixPosition(this.cam.matrixWorld);if(Q.shadow&&!(Q.shlow&&(this.fr=(this.fr||0)+1)&1&&this.shF&&this.shF.distanceToSquared(focus)<9)){this.shadowPass(focus);(this.shF=this.shF||new T.Vector3()).copy(focus)}
    r.setRenderTarget(Q.direct?null:this.rt);r.clear(true,true,true);r.render(this.scene,this.cam);
    if(this.vmScene.visible){r.clearDepth();r.render(this.vmScene,this.vmCam)}
    if(!Q.direct){if(Q.bloom){this.pass(this.mPre,this.rt.texture,this.bl[0]);for(let i=1;i<this.bl.length;i++)this.pass(this.mDown,this.bl[i-1].texture,this.bl[i]);for(let i=this.bl.length-2;i>=0;i--)this.pass(this.mUp,this.bl[i+1].texture,this.bl[i])}this.fx.uBl.value=this.bl[0].texture;this.pass(this.mFin,this.rt.texture,null)}
    else{const f=this.fx;if(f.uHurt.value+f.uFlash.value+f.uFade.value+f.uTitan.value>.01)this.pass(this.mFade,null,null)}}
}
// Sky dome with two lit cloud layers, sun disc and stars
export function sky(){const m=mat({side:T.BackSide,depthWrite:false,v:VH+`out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
  f:HEAD+LIT+OUT+`in vec3 vD;float cl(vec2 p,float t){vec4 a=texture(uNoise,p*.16+t*.006),b=texture(uNoise,p*.43-t*.004+.3),c=texture(uNoise,p*1.3+t*.01);return a.g*.62+b.g*.28+c.r*.12;}
void main(){vec3 d=normalize(vD);vec3 c=skyCol(d);float s=max(dot(d,uSun),0.);
float y=max(d.y,0.);if(d.y>.0){vec2 p=d.xz/(y+.16)*1.15;float n=cl(p,uT);float cov=1.-uCloud.x;float k=smoothstep(cov,cov+.20,n);vec2 l=uSun.xz*.09/(uSun.y+.3);float n2=cl(p+l,uT);float lit=sat((n-n2)*3.2+.55);float th=smoothstep(cov+.02,cov+.34,n);
vec3 cc=mix(uSkyA*1.05+uHor*.28,uSunC*.30+uHor*.62,lit*(1.-th*.45));cc+=uGlow*pow(s,10.)*(1.-th)*1.1;c=mix(c,cc,k*smoothstep(.0,.16,y)*uCloud.y);c+=uSunC*smoothstep(.99955,.9998,s)*3.2*(1.-k);
if(uFog.y<0.)c+=1.;float st=step(.9965,texture(uNoise,d.xz/(1.+d.y)*3.7).b)*uCloud.w*(1.-k);c+=st*.6;}
emit(c,1.);}`});
  const g=new T.IcosahedronGeometry(1,4),q=new T.Mesh(g,m);q.frustumCulled=false;q.renderOrder=50;return q}
export const SKIES={ // sun or moon elevation/azimuth(deg), colours are linear multipliers of sRGB picks
  dawn:{el:14,az:-62,sun:0xffc890,si:3.3,zen:0x5a86c8,hor:0xffd0a4,glow:0xff9a5a,sky:0x9db4e0,gnd:0x6b5a44,ai:.90,fog:[.0030,.96,4,.02],cl:[.50,.92,.6,0],exp:.98},
  morning:{el:34,az:-48,sun:0xffe2b4,si:3.6,zen:0x4d8fd6,hor:0xf3dcb4,glow:0xffb45e,sky:0x9cc3ee,gnd:0x6f6a44,ai:.95,fog:[.0024,.96,4,.02],cl:[.50,.92,.75,0],exp:.92},
  sunset:{el:9,az:64,sun:0xff9a4a,si:3.9,zen:0x4a5fa8,hor:0xffb56b,glow:0xff7a2a,sky:0x9a9cd0,gnd:0x6b4d3a,ai:.80,fog:[.0030,.96,3,.02],cl:[.55,.95,.5,0],exp:1.0},
  night:{el:38,az:36,sun:0x8fb0ff,si:1.45,zen:0x0c1a40,hor:0x34508a,glow:0x5f7fc0,sky:0x4c6cc0,gnd:0x1e2848,ai:.72,fog:[.0028,.96,3,.02],cl:[.42,.7,.5,1],exp:1.5},
  dusk:{el:12,az:58,sun:0xffb48a,si:1.9,zen:0x26346c,hor:0xb88098,glow:0xff8a5a,sky:0x7c8ccc,gnd:0x343a4c,ai:.86,fog:[.0028,.96,3,.02],cl:[.52,.9,.5,.4],exp:1.22},
  blood:{el:34,az:30,sun:0xff9a7a,si:1.05,zen:0x1c1026,hor:0x7a3030,glow:0xe05a3a,sky:0x74506e,gnd:0x2a1c22,ai:.80,fog:[.0040,.96,3,.02],cl:[.50,.8,.5,1],exp:1.32},
  greyday:{el:40,az:-40,sun:0xd8dfe6,si:2.0,zen:0x5a6a7e,hor:0xaab6c2,glow:0x9fb4c8,sky:0x9fb2c6,gnd:0x4c5044,ai:1.05,fog:[.0045,1,3,.015],cl:[.72,1,.4,0],exp:.98,wet:.5},
  gale:{el:42,az:30,sun:0x8fa6d8,si:.80,zen:0x10182a,hor:0x34435c,glow:0x5a74a0,sky:0x46587a,gnd:0x1a2028,ai:.90,fog:[.0065,1,3,.015],cl:[.80,1,.3,0],exp:1.38,wet:1},
  snowday:{el:28,az:-50,sun:0xffe9d0,si:2.8,zen:0x6d9acb,hor:0xe4ecf4,glow:0xffe2b8,sky:0xb4cdea,gnd:0x9fb0c4,ai:.9,fog:[.0045,1,4,.018],cl:[.60,.9,.5,0],exp:.80,snow:1},
  snowset:{el:10,az:60,sun:0xffb080,si:2.9,zen:0x5a74b0,hor:0xf0c0a8,glow:0xff9a6a,sky:0xa0a8d8,gnd:0x8088a4,ai:.85,fog:[.0048,1,4,.018],cl:[.60,.9,.5,0],exp:.88,snow:1},
  frost:{el:40,az:36,sun:0xa8c4ff,si:.95,zen:0x14264a,hor:0x44608c,glow:0x7f9fd8,sky:0x5474a8,gnd:0x3a4a68,ai:.75,fog:[.0050,1,4,.018],cl:[.50,.8,.5,1],exp:1.12,snow:1}};
// each siege has a weather of its own: the day, the evening and the night
// the light a night is fought in, by its theme (clear weather only)
export const LIGHT={ladders:'sunset',ram:'night',towers:'dusk',cata:'sunset',dragons:'night',sappers:'dusk',giant:'blood',king:'blood'};
export const WEATHER=[['morning','sunset','night'],['greyday','sunset','gale'],['snowday','snowset','frost']];
const tmp=new T.Color();
export function setSky(a,b=a,t=0){const L=(x,y)=>x+(y-x)*t,A=SKIES[a],Z=SKIES[b];const el=L(A.el,Z.el)*Math.PI/180,az=L(A.az,Z.az)*Math.PI/180;U.uSun.value.set(Math.cos(el)*Math.sin(az),Math.sin(el),Math.cos(el)*Math.cos(az));const c=(u,k,m=1)=>{u.value.set(A[k]);tmp.set(Z[k]);u.value.lerp(tmp,t).multiplyScalar(m)};
  c(U.uSunC,'sun',L(A.si,Z.si));c(U.uZen,'zen');c(U.uHor,'hor');c(U.uGlow,'glow');c(U.uSkyA,'sky',L(A.ai,Z.ai));c(U.uGndA,'gnd',L(A.ai,Z.ai)*.8);U.uFog.value.set(...A.fog.map((x,i)=>L(x,Z.fog[i])));U.uCloud.value.set(...A.cl.map((x,i)=>L(x,Z.cl[i])));U.uExp.value=L(A.exp,Z.exp);U.uWet.value=L(A.wet||0,Z.wet||0);U.uSnow.value=L(A.snow||0,Z.snow||0)}
