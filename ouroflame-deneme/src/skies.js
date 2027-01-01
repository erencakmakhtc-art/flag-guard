// Dome, lake, sea of clouds beyond the crest, cumulus lit from six sides, lava, waterfalls.
import * as T from 'three';import {U,COM,S,land,SUN} from './core.js';import {rng,TAU,hyp,clamp,lerp} from './lib.js';
const M=(o)=>new T.ShaderMaterial({glslVersion:T.GLSL3,...o,uniforms:{...U,...(o.uniforms||{})}});
export class Skies{
  constructor(scene,tx){this.scene=scene;
    this.dome=new T.Mesh(new T.SphereGeometry(1,24,16),M({side:T.BackSide,depthWrite:false,depthTest:true,vertexShader:'out vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}',fragmentShader:COM+'in vec3 d;out vec4 o;void main(){vec3 e=normalize(d);o=vec4(sky(vec3(e.x,max(e.y,0.),e.z)),1.);}'}));this.dome.frustumCulled=false;this.dome.renderOrder=5;scene.add(this.dome);
    const pl=(s,y,mat,ro)=>{const g=new T.PlaneGeometry(s,s);g.rotateX(-Math.PI/2);const m=new T.Mesh(g,mat);m.position.y=y;m.frustumCulled=false;m.renderOrder=ro;scene.add(m);return m};
    const VS='out vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
    this.lake=pl(S,0,M({vertexShader:VS,fragmentShader:COM+`in vec3 w;out vec4 o;uniform vec4 uSh[6],uSd[6];
vec2 wv(vec2 p,float ds){vec2 a=texture(tN,p*.011+uT*vec2(.006,.004)).rg-.5,b=texture(tN,p*.037-uT*vec2(.009,-.012)).gr-.5,c=texture(tN,p*.13+uT*vec2(.03,.02)).rg-.5;return a*.16+b*.13*smoothstep(1500.,200.,ds)+c*.10*smoothstep(380.,30.,ds);}
void main(){float r=length(w.xz);if(r>2150.)discard;float h=hg(w.xz);if(h>1.2)discard;float dp=max(-h,0.);vec3 v=w-uCam;float ds=length(v);v/=ds;vec3 n=normalize(vec3(wv(w.xz,ds),1.).xzy);float fr=.02+.98*pow(1.-max(dot(-v,n),0.),5.);fr=min(fr,.86);
 vec3 R=reflect(v,n);R.y=abs(R.y)+.004;vec3 rc=skyBase(normalize(R));
 #ifndef LOW
 vec3 q=w;float t=12.;bool hit=false;for(int i=0;i<18;i++){q=w+R*t;float g=hg(q.xz);if(g>q.y&&g>1.){hit=true;break;}t+=max((q.y-g)*.75,t*.13+6.);if(t>3200.||abs(q.x)>2500.||abs(q.z)>2500.)break;}
 if(hit){vec2 u=muv(q.xz);vec3 a=texture(tAlb,u).rgb;a*=a;vec3 m=texture(tNrm,u).rgb;vec3 N=vec3(m.xy*2.-1.,.5).xzy;N=normalize(N);vec3 cc=a*(uSunC*max(dot(N,uSun),0.)*m.b+uAmb*.8);rc=mix(air(cc,q),rc,smoothstep(2200.,3200.,t));}
 #else
 rc=mix(rc,uHz*.45,smoothstep(.22,.02,R.y)*.7);
 #endif
 float sh=texture(tNrm,muv(w.xz)).b*cloudSh(w);vec3 deep=mix(vec3(.055,.20,.19),vec3(.006,.045,.075),smoothstep(0.,26.,dp));vec3 bed=texture(tAlb,muv(w.xz)).rgb;bed*=bed;vec3 b=mix(bed*vec3(.45,.75,.7),deep,1.-exp(-dp*.32));b*=uSunC*.22*(.35+.65*sh)+uAmb*.75;
 vec3 c=mix(b,rc,fr);float s=max(dot(n,normalize(uSun-v)),0.);c+=uSunC*sh*(pow(s,420.)*3.2+pow(s,60.)*.10);
 float fo=smoothstep(2.4,.0,dp+(texture(tN,w.xz*.05+uT*.01).r-.5)*2.6+sin(uT*.9+dp*2.)*.35);fo*=.35+.65*texture(tN,w.xz*.11-uT*.012).b;c=mix(c,(uSunC*.26*sh+uAmb*.6),fo*.75);
 c+=fireL(w,n)*(.02+fr*.35);for(int k=0;k<6;k++){vec4 z=uSh[k];if(z.w>0.){vec2 e=w.xz-z.xy;c*=1.-.35*z.w*smoothstep(z.z*4.,z.z*1.5,length(e));}}
 o=vec4(air(c,w),smoothstep(1.2,.2,h));}`,transparent:true,depthWrite:true}),6);
    // beyond the crest there is only cloud
    /* a ring, never under the eye: seen edge on, a plane there covered the lower half of one picture with cloud */const RG=new T.RingGeometry(1800,13000,72,4);RG.rotateX(-Math.PI/2);this.sea=pl(1,205,M({transparent:true,depthWrite:false,vertexShader:VS,fragmentShader:COM+`in vec3 w;out vec4 o;float H(vec2 p){float t=uT;float a=texture(tN,p*.00033+t*.0003).r,b=texture(tN,p*.0011-t*.0004).b,c=texture(tN,p*.0031+t*.0007).r;return a*.55+b*.3+c*.15;}
void main(){float r=length(w.xz)+(texture(tN,w.xz*.0011).r-.5)*340.;float a=smoothstep(1960.,2320.,r);if(a<.01)discard;float h=H(w.xz);vec2 s=normalize(uSun.xz);float l=clamp(.5+(h-H(w.xz+s*70.))*4.6+(h-H(w.xz+s*210.))*2.2,0.,1.);float g=w.y-(abs(w.x)<2550.&&abs(w.z)<2550.?hg(w.xz):-200.);a*=smoothstep(0.,70.,g+(h-.5)*120.);vec3 c=uAmb*(.55+.75*h)+uSunC*l*(.10+.36*h);o=vec4(air(c,w),a);}`}),7);this.sea.geometry.dispose();this.sea.geometry=RG;
    // cumulus
    const q=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry();g.index=q.index;g.setAttribute('position',q.attributes.position);const r=rng(12),L=this.C=[];for(let i=0;i<84;i++){const a=r()*TAU,out=r()<.55,d=out?2300+r()*4200:Math.sqrt(r())*2300,big=r();const w=out?700+big*1100:300+big*340;L.push({x:Math.sin(a)*d,z:Math.cos(a)*d,y:out?420+r()*700:900+r()*330,w,k:r()<.8?r()*6|0:6+(r()*2|0),f:r()<.5?-1:1,v:3+r()*4})}
    L.forEach((q,i)=>q.thin=i%3===0);for(let i=0;i<26;i++){/* smoke of the black mountain */L.push({x:0,z:0,y:0,w:0,k:i%6,f:i%2?-1:1,sm:i/26})}
    this.ca=new T.InstancedBufferAttribute(new Float32Array(L.length*4),4).setUsage(T.DynamicDrawUsage);this.cb=new T.InstancedBufferAttribute(new Float32Array(L.length*4),4).setUsage(T.DynamicDrawUsage);g.setAttribute('a',this.ca);g.setAttribute('b',this.cb);g.instanceCount=L.length;
    this.cm=new T.Mesh(g,M({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{c0:{value:tx.cl0},c1:{value:tx.cl1}},vertexShader:COM+`in vec4 a,b;out vec2 u;out vec3 w,X,Y,Z;out vec4 k;void main(){vec3 C=a.xyz;Z=normalize(uCam-C);X=normalize(cross(vec3(0,1,0),Z));Y=cross(Z,X);u=(position.xy*vec2(b.y,1.)+.5);float t=b.x;u=(u*.985+.0075+vec2(mod(t,4.),1.-floor(t/4.)))/vec2(4.,2.);u.y=1.-u.y;X*=1.;k=b;w=C+(X*position.x+Y*position.y)*a.w*1.7;X*=b.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
      fragmentShader:COM+`uniform sampler2D c0,c1;in vec2 u;in vec3 w,X,Y,Z;in vec4 k;out vec4 o;void main(){vec2 q=u+(texture(tN,u*5.+uT*.002).rg-.5)*.006;vec3 A=texture(c0,q).rgb,B=texture(c1,q).rgb;float a=B.b;if(a<.004)discard;vec3 s=vec3(dot(uSun,X),dot(uSun,Y),dot(uSun,Z));float fr=(A.r+A.g+A.b)*.4+.1;float l=max(s.x,0.)*A.r+max(-s.x,0.)*A.g+max(s.y,0.)*A.b+max(-s.y,0.)*B.r+max(s.z,0.)*fr+max(-s.z,0.)*(B.g*1.25);l*=l*.45+.75;
 float up=A.b*.6+B.r*.12+.28;float dens=1.;vec3 c=uSunC*l*.40+uAmb*up*.92+uHs*.10*B.r;if(k.z>.0){float hot=smoothstep(640.,380.,w.y);c=c*vec3(.20,.17,.17)+vec3(2.4,.45,.05)*hot*B.r*(1.-A.b*.5);dens=k.w;}
 a*=dens;a*=smoothstep(0.,70.,w.y-(abs(w.x)<2550.&&abs(w.z)<2550.?hg(w.xz):0.));a*=smoothstep(40.,340.,distance(uCam,w));float d=length(w-uCam);o=vec4(air(c,mix(w,uCam+(w-uCam)*.55,step(3000.,d)))*a,a);}`}));this.cm.frustumCulled=false;this.cm.renderOrder=8;scene.add(this.cm);
    // the lake of fire
    const lg=new T.CircleGeometry(96,40);lg.rotateX(-Math.PI/2);const lm=new T.Mesh(lg,M({vertexShader:VS,fragmentShader:COM+`in vec3 w;out vec4 o;void main(){vec2 p=w.xz*.017;vec2 f=(texture(tN,p*.5+uT*.004).rg-.5)*.5;float a=texture(tN,p+f+uT*.006).b,b=texture(tN,p*2.7-f*1.5).b;float c=a*.65+b*.35;float k=smoothstep(.30,.03,c);vec3 e=mix(vec3(.05,.02,.02),vec3(3.2,.55,.05),smoothstep(.0,.6,k));e=mix(e,vec3(9.,3.6,.7),smoothstep(.55,1.,k));o=vec4(air(e,w),1.);}`}));lm.position.y=247;scene.add(lm);this.lava=lm}
  update(cam,t){const L=this.C,c=cam.position,sy=c.y-205;this.sea.position.y=Math.abs(sy)<3?c.y-(sy<0?-3:3):205;for(const q of L){if(q.sm!==undefined){const f=(q.sm+t*.011)%1;q.y=265+f*980;q.w=95+f*560;q.x=-f*f*620+Math.sin(q.sm*40+t*.05)*30*f;q.z=-f*f*260+Math.cos(q.sm*33)*30*f;q.o=Math.min(1,f*9)*(1-f)*.85}else{const X=q.x+t*q.v;q.X=((X+7000)%14000+14000)%14000-7000}const x=q.sm!==undefined?q.x:q.X;q.d=(x-c.x)**2+(q.y-c.y)**2+(q.z-c.z)**2;q.px=x}
    L.sort((a,b)=>b.d-a.d);const A=this.ca.array,B=this.cb.array;for(let i=0;i<L.length;i++){const q=L[i],j=i*4;A[j]=q.px;A[j+1]=q.y;A[j+2]=q.z;A[j+3]=q.thin&&this.few?0:q.w;B[j]=q.k;B[j+1]=q.f;B[j+2]=q.sm!==undefined?1:0;B[j+3]=q.o??1}this.ca.needsUpdate=this.cb.needsUpdate=true}
  // weak machines get a third fewer clouds
  low(v){this.few=v;for(const m of[this.lake.material])if(!!m.defines?.LOW!==v){m.defines=v?{LOW:1}:{};m.needsUpdate=true}}}
