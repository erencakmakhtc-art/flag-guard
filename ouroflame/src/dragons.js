// One instanced draw per kind. Spines live in a float texture, one row per dragon.
import * as T from 'three';
import {TAU,lerp,clamp,damp,hyp,hex,dirx,dirz} from './lib.js';
import {dragonGeo,KINDS} from './geo.js';
export const N=20,ROWS=84;
const spine=new Float32Array(N*ROWS*4),tex=new T.DataTexture(spine,N,ROWS,T.RGBAFormat,T.FloatType);tex.minFilter=tex.magFilter=T.NearestFilter;
export const LIGHT={uT:{value:0},uSun:{value:new T.Vector3(0,1,0)},uSunC:{value:new T.Color()},uAmb:{value:new T.Color()},uBnc:{value:new T.Color()},uFog:{value:new T.Color()},uCam:{value:new T.Vector3()},uNoise:{value:null},uFire:{value:new T.Vector4(0,0,0,0)},uCl:{value:-20}};
const VS=(shadow)=>`precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D uSp;uniform vec3 uSun;uniform float uCl;uniform mat4 viewMatrix,projectionMatrix;
in vec3 position,normal;in float aS;in vec4 aK;in vec2 aT;in vec4 iA,iB,c1,c2,c3,c4;
${shadow?'out float vA;':'out vec3 vP,vN,vL;out vec4 vK;out vec4 v1,v2,v3,v4;out float vBil;'}
vec4 P(int i,int r){return texelFetch(uSp,ivec2(clamp(i,0,${N-1}),r),0);}
void main(){int r=int(iA.x+.5);float u=min(aS,.9999)*${(N-1).toFixed(1)};int i=int(floor(u));float f=u-float(i);
vec4 a=P(i,r),b=P(i+1,r),z=i>0?P(i-1,r):2.*a-b,w=i<${N-2}?P(i+2,r):2.*b-a;
vec3 C=.5*((2.*a.xyz)+(b.xyz-z.xyz)*f+(2.*z.xyz-5.*a.xyz+4.*b.xyz-w.xyz)*f*f+(3.*a.xyz-z.xyz-3.*b.xyz+w.xyz)*f*f*f);
vec3 D=.5*((b.xyz-z.xyz)+2.*(2.*z.xyz-5.*a.xyz+4.*b.xyz-w.xyz)*f+3.*(3.*a.xyz-z.xyz-3.*b.xyz+w.xyz)*f*f);
vec3 F=-normalize(D+vec3(0,0,1e-5)),X=normalize(cross(vec3(0,1,0),F)),U=cross(F,X);float ro=mix(a.w,b.w,f),cr=cos(ro),sr=sin(ro);vec3 X2=X*cr+U*sr,U2=U*cr-X*sr;
vec3 q=position,n=normal;float bil=0.;
if(aT.x>.5&&aT.x<1.5){float sw=iB.x,ax=abs(q.x),sg=sign(q.x),wr=2.75;q.z-=sw*pow(max(ax-.3,0.),1.25)*.62;ax*=1.-sw*.3;
 float ph=iA.z,am=iA.w,t1=am*(sin(ph)*.62+.1),t2=am*(sin(ph-1.05)*.72-.04);float inn=min(ax,wr),ou=max(ax-wr,0.);
 bil=-cos(ph-.5)*am;float y=q.y+aT.y*(.16+bil*.34);
 vec2 e=vec2(cos(t1),sin(t1))*inn+vec2(cos(t1+t2),sin(t1+t2))*ou;float tt=ax>wr?t1+t2:t1;q=vec3(sg*(e.x-sin(tt)*y),e.y+cos(tt)*y,q.z+sin(ph-.3)*am*.1*ax);
 float cc=cos(tt),ss=sin(tt)*sg;n=vec3(n.x*cc-n.y*ss,n.x*ss+n.y*cc,n.z);}
else if(aT.x>1.5){float j=iB.y*.62,cj=cos(j),sj=sin(j);vec2 o=vec2(q.y+.1,q.z-.1);q.y=o.x*cj-o.y*sj-.1;q.z=o.x*sj+o.y*cj+.1;n.yz=vec2(n.y*cj-n.z*sj,n.y*sj+n.z*cj);}
else if(aT.x<.5&&aS>0.02&&aS<.98)q.xy*=iB.w;
q*=iA.y;vec3 W=C+X2*q.x+U2*q.y+F*q.z;
${shadow?`float h=W.y-uCl;W-=uSun*(h/uSun.y);W.y=uCl+.35;vA=c4.a;`:`vP=W;vN=X2*n.x+U2*n.y+F*n.z;vL=vec3(n.y,q.y,ro);vK=aK;v1=c1;v2=c2;v3=c3;v4=vec4(c4.rgb,c4.a);v1.a=iB.z;vBil=bil;`}
gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`;
const FS=`precision highp float;uniform vec3 uSun,uSunC,uAmb,uBnc,uFog,uCam;uniform float uT;uniform sampler2D uNoise;uniform vec4 uFire;
in vec3 vP,vN,vL;in vec4 vK,v1,v2,v3,v4;in float vBil;out vec4 o;
void main(){float k=vK.x;vec3 n=normalize(vN),V=normalize(uCam-vP);
 if(k>.5&&k<1.5||k>3.5){vec3 fx=dFdx(vP),fy=dFdy(vP);vec3 g=normalize(cross(fx,fy));if(dot(g,V)<0.)g=-g;n=k>3.5?normalize(g+vec3(0,.6,0)):normalize(mix(dot(n,V)<0.?-n:n,g,.5));}
 float curse=v2.a,glow=v3.a,hit=v1.a;vec3 b;float spec=.25,trans=0.;vec3 em=vec3(0);
 if(k<.5||k>4.5&&k<5.5&&false){ // hide with overlapping scales
  float belly=smoothstep(.05,-.55,vK.w);vec2 g=vec2(vK.z*20.,vK.y*62.);float fw=clamp(max(fwidth(vK.y*62.),fwidth(g.x))*1.5,0.,1.);float row=floor(g.y);vec2 c=vec2(fract(g.x+mod(row,2.)*.5)-.5,fract(g.y));float d=length(vec2(c.x*1.1,c.y*.92));float sc;if(d<.56)sc=1.-smoothstep(.36,.56,d)*.75+(.3-d)*.25;else{c=vec2(fract(g.x+mod(row+1.,2.)*.5)-.5,c.y-1.);d=length(vec2(c.x*1.1,c.y*.92));sc=.42+.3*smoothstep(1.,.5,d);}sc=mix(sc,.8,fw);
  b=mix(v1.rgb*(.62+.55*sc),v2.rgb,belly*.85);
  b*=mix(.8+.2*smoothstep(0.,.3,abs(fract(vK.y*46.)-.5)),1.,max(fw,1.-belly));b=mix(b,v1.rgb*1.25+.04,smoothstep(.5,1.,vK.w)*.35);spec=.5*sc;
 }else if(k<1.5){ // membrane
  float e=vK.y;b=mix(v3.rgb*.72,v3.rgb*1.12,smoothstep(0.,1.,e));b*=.86+.14*sin(vK.z*25.+e*6.);b=mix(b,v1.rgb,.28*(1.-vK.w)*smoothstep(1.,.6,e));trans=.75;spec=.1;b=mix(b,v2.rgb,smoothstep(.9,1.,e)*.5);
 }else if(k<2.5){b=mix(vec3(.93,.85,.68),vec3(.3,.2,.2),smoothstep(.75,.0,vK.y));b=mix(b,v2.rgb,.18);spec=.6;}
 else if(k<3.5){b=v4.rgb*.6;em=v4.rgb*1.5;}
 else if(k<4.5){b=mix(v1.rgb*.8,v3.rgb*1.15,vK.y);spec=.2;}
 else{b=vec3(.5,.08,.08);em=v4.rgb*glow*.8;}
 // the ash curse: dark hide with moving violet cracks
 if(curse>.001){vec2 cu=k<.5?vec2(vK.y*2.6,abs(vK.z-.5)*.5):k<1.5?vK.yz*vec2(.35,.3):vK.yz*.2;float c=texture(uNoise,cu+vec2(uT*.012,v1.r)).r,d=texture(uNoise,cu*2.7-uT*.02).g;float cr=smoothstep(.055,.0,abs(c-.5+.2*(d-.5)))*(.55+.45*sin(uT*2.+vK.y*9.));vec3 dk=mix(vec3(.075,.05,.12),b*.32,.35);if(k<2.5||k>3.5){b=mix(b,dk+(k>.5&&k<1.5?v4.rgb*.09:vec3(0)),curse);em+=v4.rgb*cr*curse*(k<1.5&&k>.5?.34:1.15);}}
 float nl=dot(n,uSun),df=clamp(nl*.72+.28,0.,1.);df=mix(df,smoothstep(.12,.72,df),.45);
 vec3 L=uAmb*(.62+.38*n.y)+uBnc*clamp(-n.y*.6+.25,0.,1.)*.55+uSunC*df*.95;
 L+=uSunC*trans*clamp(-nl,0.,1.)*.75;
 vec3 fd=uFire.xyz-vP;float fl=uFire.w/(1.+dot(fd,fd)*.012);L+=vec3(1.3,.55,.16)*fl*(.45+.55*clamp(dot(n,normalize(fd)),0.,1.));
 vec3 col=b*L;vec3 Hh=normalize(uSun+V);col+=uSunC*pow(clamp(dot(n,Hh),0.,1.),34.)*spec*.7;
 float rim=pow(1.-clamp(dot(n,V),0.,1.),3.);col+=mix(uSunC*.55,v4.rgb*.9,curse)*rim*(.35+.65*clamp(n.y+.3,0.,1.))*(k>.5&&k<1.5?.25:.75)*(1.+curse*.6);
 em+=v4.rgb*glow*(k<.5?(.35+.65*sin(vK.y*26.-uT*7.))*smoothstep(-.1,-.7,vK.w)*1.6+pow(rim,1.)*.8:(k>3.5&&k<4.5?vK.y*.9:0.));
 col+=em;col=mix(col,vec3(1.35,1.2,1.05),hit);
 float dd=length(uCam-vP);col=mix(col,uFog,clamp((dd-150.)/330.,0.,.85));
 if(v4.a<.999){vec2 s=floor(gl_FragCoord.xy);if(fract(52.98*fract(dot(s,vec2(.0671,.00584))))>v4.a)discard;}
 o=vec4(col,1.);}`;
const SFS=`precision highp float;in float vA;uniform vec3 uShC;out vec4 o;void main(){o=vec4(uShC,.33*vA);}`;
const HH=h=>typeof h==='string'?hex(h):h;
export class Dragons{
  constructor(scene,cap={hero:3,drake:22,serpent:10,brute:5,king:4,whelp:26}){this.k={};this.list=[];this.free=[...Array(ROWS).keys()].reverse();LIGHT.uSp={value:tex};LIGHT.uShC={value:new T.Color(.1,.06,.2)};
    const m=new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:VS(0),fragmentShader:FS,uniforms:LIGHT,side:T.DoubleSide});
    const sm=new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:VS(1),fragmentShader:SFS,uniforms:LIGHT,side:T.DoubleSide,transparent:true,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp});
    for(const k in cap){const g=dragonGeo(KINDS[k]);const at={};for(const n of['iA','iB','c1','c2','c3','c4']){at[n]=new T.InstancedBufferAttribute(new Float32Array(cap[k]*4),4).setUsage(T.DynamicDrawUsage);g.setAttribute(n,at[n])}g.instanceCount=0;const a=new T.Mesh(g,m),s=new T.Mesh(g,sm);a.frustumCulled=s.frustumCulled=false;s.renderOrder=2;a.renderOrder=4;scene.add(s,a);this.k[k]={g,at,cap:cap[k],a,s}}}
  add(d){d.row=this.free.pop()??-1;this.list.push(d);return d}
  del(d){const i=this.list.indexOf(d);if(i<0)return;this.list.splice(i,1);if(d.row>=0)this.free.push(d.row);d.row=-1}
  clear(){for(const d of[...this.list])this.del(d)}
  flush(){for(const k in this.k)this.k[k].n=0;
    for(const d of this.list){const K=this.k[d.kind];if(d.row<0||d.hide||K.n>=K.cap)continue;const i=K.n++*4,A=K.at;d.write(spine,d.row*N*4);
      const s=(a,x,y,z,w)=>{const q=A[a].array;q[i]=x;q[i+1]=y;q[i+2]=z;q[i+3]=w};
      s('iA',d.row,d.sc,d.phase,d.amp);s('iB',d.sweep,d.jaw,clamp(d.flash),d.girth);s('c1',...d.col[0],0);s('c2',...d.col[1],d.curse);s('c3',...d.col[2],d.glow);s('c4',...(d.curse>.5?d.curseC:d.col[3]),d.alpha)}
    for(const k in this.k){const K=this.k[k];K.g.instanceCount=K.n;K.a.visible=K.s.visible=K.n>0;if(K.n)for(const a in K.at){K.at[a].clearUpdateRanges();K.at[a].addUpdateRange(0,K.n*4);K.at[a].needsUpdate=true}}tex.needsUpdate=true}}
// A flying body: the skull leads, the spine follows its path.
export class Dragon{
  constructor(kind,sc,col,o={}){this.kind=kind;this.sc=sc;this.col=col.map(HH);this.len=(o.len??10)*sc;this.nx=new Float32Array(N);this.nz=new Float32Array(N);this.ny=new Float32Array(N);this.nr=new Float32Array(N);this.phase=Math.random()*6;this.amp=1;this.sweep=0;this.jaw=0;this.flash=0;this.girth=1;this.curse=0;this.curseC=HH(o.curseC||'#b14bff');this.glow=0;this.alpha=1;this.x=0;this.z=0;this.y=0;this.h=0;this.turn=0;this.roll=0;this.spin=0;this.fl=o.flap??1;this.t=Math.random()*9;this.wave=o.wave??1;this.hide=false;this.effort=0}
  place(x,z,h,y=0){this.x=x;this.z=z;this.h=h;this.y=y;const s=this.len/(N-1);for(let i=0;i<N;i++){this.nx[i]=x-dirx(h)*s*i;this.nz[i]=z-dirz(h)*s*i;this.ny[i]=y;this.nr[i]=0}return this}
  // turn: rad/s right now, sp: speed 0..1.6 of cruise, used by the wings
  animate(dt,turn,sp=1){this.t+=dt;this.turn=damp(this.turn,turn,8,dt);const s=this.len/(N-1);this.nx[0]=this.x;this.nz[0]=this.z;const by=this.y;
    for(let i=1;i<N;i++){let dx=this.nx[i]-this.nx[i-1],dz=this.nz[i]-this.nz[i-1],l=hyp(dx,dz)||1e-4;this.nx[i]=this.nx[i-1]+dx/l*s;this.nz[i]=this.nz[i-1]+dz/l*s}
    if(this.spin>0)this.spin=Math.max(0,this.spin-dt*2.1);const ro=clamp(this.turn*.3,-.95,.95);this.roll=damp(this.roll,ro,9,dt);
    const w=this.wave*this.sc;for(let i=0;i<N;i++){const f=i/(N-1),bob=Math.sin(this.phase*.999-f*5.2)*(.1+f*.55)*w*(1-this.sweep*.6);this.ny[i]=damp(this.ny[i],by,i?14-f*9:30,dt);this._y=this._y||new Float32Array(N);this._y[i]=this.ny[i]+bob;this.nr[i]=damp(this.nr[i],this.roll*(1-f*.75),16-f*10,dt)}
    const e=this.fl*(3.1+Math.abs(this.turn)*.9+this.effort*7)/Math.pow(this.sc,.38);this.phase+=dt*e*(this.sweep>.6?.35:1);this.amp=damp(this.amp,this.sweep>.5?.22:.62+.38*clamp(this.effort+Math.abs(this.turn)*.25),6,dt);this.flash=Math.max(0,this.flash-dt*4)}
  write(a,o){const sp=this.spin;for(let i=0;i<N;i++){const f=i/(N-1);a[o++]=this.nx[i];a[o++]=this._y?this._y[i]:this.ny[i];a[o++]=this.nz[i];const k=clamp((1-sp)*1.5-f*.5);a[o++]=this.nr[i]+(sp>0?k*k*(3-2*k)*TAU*this.spinD:0)}}
  fwd(d){return[this.x+dirx(this.h)*d,this.z+dirz(this.h)*d]}}
Dragon.prototype.spinD=1;
