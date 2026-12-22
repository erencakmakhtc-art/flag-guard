// The giants on screen: body, head and weapon are separate instanced pieces that share one bone row per giant.
import {T,U,mat,VH,HEAD,VEIL,LIT,OUT,PBR,Q} from './gfx.js';import {Army} from './army.js';
const NB=16,ROW=NB*3;
export const PARTS=['b_giant','b_heavy','h_hero','h_horned','h_cyclops','h_king','w_club','w_cleaver','w_axe','w_mace','w_hammer','w_anchor','w_rune','w_maul','w_kaxe'];
const VS=VH+`uniform highp sampler2D uBones;in vec4 aC,aE,aB,iA,iB;uniform float uS;out vec3 vP,vN,vL,vLN;out vec4 vC,vE;flat out vec4 vI,vJ;flat out float vK;
mat4 bm(float b,float r){int x=int(b)*3,y=int(r);vec4 a=texelFetch(uBones,ivec2(x,y),0),c=texelFetch(uBones,ivec2(x+1,y),0),d=texelFetch(uBones,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
void main(){vec3 p=position*uS;mat4 A=bm(aB.x,iA.x);vec3 w=(A*vec4(p,1.)).xyz,n=mat3(A)*normal;if(aB.z<254.){mat4 B=bm(aB.y,iA.x);float k=aB.z/255.;w=mix((B*vec4(p,1.)).xyz,w,k);n=mix(mat3(B)*normal,n,k);}
#ifndef DEPTH
vP=w;vN=n;vL=p;vLN=normal;vC=aC;vE=aE;vI=iA;vJ=iB;vK=aB.w;
#endif
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const FS=HEAD+VEIL+LIT+OUT+PBR+`uniform vec3 uTeam[2];uniform sampler2DArray uTex;in vec3 vP,vN,vL,vLN;in vec4 vC,vE;flat in vec4 vI,vJ;flat in float vK;
vec3 tl(float l,vec2 u){vec3 c=texture(uTex,vec3(u,l)).rgb;return c*c;}
vec3 trip(float l,vec3 p,vec3 n,float s){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;p*=s;vec3 c=vec3(0.);if(w.x>.02)c+=w.x*tl(l,p.zy);if(w.y>.02)c+=w.y*tl(l,p.xz);if(w.z>.02)c+=w.z*tl(l,p.xy);return c;}
float g1(vec3 c){return dot(c,vec3(.33));}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;{/* whoever steps between the camera and the hero turns to a veil */if(veiled(vP))discard;float dc=length(uCam-vP);if(dc<17.){float b=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(b>smoothstep(5.,17.,dc)*1.02)discard;}}vec3 ln=normalize(vLN),L=vL;vec3 a=vC.rgb*vC.rgb;float met=vE.x,ro=vE.y,ao=vC.a,k=vK,em=0.;int t=int(vI.y+.5);float D=length(uCam-vP),ax=abs(L.x);vec3 tm=uTeam[t];float lay=5.,sc=2.4,bump=0.;vec3 ec=vec3(0.);
if(k>.5&&k<1.5||k>7.5){// skin: tone of the clan, pores and creases, war paint, eyes
float tone=vJ.x;vec3 tn=tone<.5?vec3(1.):tone<1.5?vec3(.60,.72,.78):tone<2.5?vec3(.78,.86,.52):tone<3.5?vec3(.62,.44,.40):vec3(.92,.74,.66);a*=tn;
float big=texture(uNoise,L.xy*1.7+L.z*.9+vI.w).r;a*=.80+.42*big;lay=7.;sc=5.5;bump=1.5;a=mix(a,a*vec3(.62,.50,.46),smoothstep(.45,.05,ao)*.6);
float ed=(texture(uNoise,L.xy*5.+L.z*3.).b-.5)*.020,pt=0.;
if(L.z>.03&&L.y>1.18&&L.y<1.52&&ax<.27){float q=L.y-1.375+ax*.55+ed;pt=max(pt,1.-smoothstep(.017,.022,abs(q)));pt=max(pt,1.-smoothstep(.010,.015,abs(q+.060)));}
if(ax>.30&&ax<.47){float q=ax+ed*.7;pt=max(pt,1.-smoothstep(.012,.016,abs(q-.375)));pt=max(pt,1.-smoothstep(.008,.012,abs(q-.415)));}
if(L.y>1.64&&L.y<1.75&&L.z>.02&&ax>.022&&ax<.095&&k<7.5){float q=L.y-1.716+ax*.35+ed*.4;pt=max(pt,1.-smoothstep(.006,.010,abs(q)));pt=max(pt,1.-smoothstep(.005,.008,abs(q+.022)));}
a=mix(a,tm*(.55+.35*big)+.02,pt*.88);
if(k>8.5){float e=length(vec2(L.x,L.y-1.763));if(L.z>.085&&e<.044){a=e<.013?vec3(.01):e<.027?mix(vec3(1.,.45,.05),vec3(.5,.1,.0),smoothstep(.013,.027,e)):e<.041?vec3(.85,.80,.70):vec3(.12,.05,.04);ro=.12;bump=0.;if(e<.027&&e>.013)ec=vec3(1.,.35,.05)*.5;}}
else if(k>7.5){vec2 q=vec2(ax-.041,(L.y-1.744)*1.15);float e=length(q);if(L.z>.088&&e<.0205){a=e<.0058?vec3(.01):e<.0108?vec3(.05,.17,.36):e<.0170?vec3(.86,.84,.80):vec3(.10,.04,.03);if(L.y>1.7555)a=vec3(.16,.07,.05);ro=.12;bump=0.;}}
}else if(k<2.5&&k>1.5){vec2 u=vec2(atan(L.x,L.z+.02)*2.2,L.y*1.2);float s=texture(uNoise,u*vec2(3.4,.9)).b,s2=texture(uNoise,u*vec2(9.,1.6)+.4).b;if(L.y>1.52&&t==0){/* every friend has hair of his own colour; the hero's is red */float h=vI.w;float g=g1(a);a=h>.40&&h<.44?a:h<.25?vec3(.30,.26,.24)*g*1.6:h<.5?vec3(1.25,.92,.42)*g*2.2:h<.75?vec3(.95,.92,.88)*g*2.4:vec3(.52,.33,.18)*g*2.;}a*=.42+1.05*s*(.6+.8*s2);lay=5.;sc=5.;bump=1.6;}
else if(k<3.5&&k>2.5){if(vE.z>.5)a=vC.rgb*vC.rgb*tm*1.05;lay=5.;sc=3.2;bump=.9;a*=.80+.40*texture(uNoise,L.xy*3.+L.z*2.).b;}
else if(k<4.5&&k>3.5){float s=texture(uNoise,vec2(atan(L.y-1.447,L.x+.80)*1.1,L.z*.55)).b,s2=texture(uNoise,vec2(atan(L.y-1.447,L.x+.80)*3.1,L.z*1.4)).r;a*=.38+1.15*s*(.5+s2);lay=2.;sc=1.6;bump=1.8;}
else if(k<5.5&&k>4.5){a*=.52;lay=2.;sc=1.25;bump=2.2;}
else if(k<6.5&&k>5.5){float s=texture(uNoise,L.xy*vec2(7.,2.)+L.z*3.).b;ro=sat(ro+(s-.5)*.45);a*=.62+.7*s;float r=smoothstep(.55,.75,texture(uNoise,L.zy*2.3+L.x).r);if(a.r<a.b*1.4){a=mix(a,vec3(.20,.085,.03),r*.55);met*=1.-r*.6;}lay=7.;sc=3.;bump=.6;}
else if(k>6.5){ec=a*(1.6+.5*sin(uT*3.+vI.w*20.-L.z*6.));a*=.3;}
if(vE.z>.5&&k<.5)a*=tm;
#ifdef HQ
if(bump>0.&&D<130.){vec3 tx=trip(lay,L,ln,sc);float h=g1(tx),bs=lay<2.5?.16:lay<5.5?.52:.62;a*=mix(1.,h/bs,(lay<2.5?.9:.55)*(1.-D/130.));if(D<70.){float e=.010/sc;vec3 T1=normalize(abs(ln.y)<.9?cross(ln,vec3(0.,1.,0.)):cross(ln,vec3(1.,0.,0.))),B1=cross(ln,T1);float h1=g1(trip(lay,L+T1*e,ln,sc)),h2=g1(trip(lay,L+B1*e,ln,sc));vec3 wt=normalize(dFdx(vP)*0.+cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.))),wb=cross(n,wt);n=normalize(n+(wt*(h-h1)+wb*(h-h2))*bump*1.6*(1.-D/70.));}}
#endif
// mud on the feet, wounds, snow
float md=smoothstep(.42,.02,L.y+(texture(uNoise,L.xz*4.+L.y).r-.5)*.35)*step(k,3.6);a=mix(a,vec3(.115,.080,.045),md*.75);ro=mix(ro,.95,md);
float hu=vJ.y;if(hu>.02){float w=texture(uNoise,L.xy*2.3+vec2(L.z*1.7,vI.w*7.)).b;a=mix(a,vec3(.24,.035,.02),smoothstep(.86-.30*hu,.92-.30*hu,w)*.85*step(k,1.5));}
a=mix(a,vec3(.75,.8,.88),uSnow*.55*smoothstep(.4,.9,n.y));ro=mix(ro,ro*.55,uWet);
float sh=shadow(vP+n*.25,n)*cloudSh(vP);vec3 c=shade(a,met,ro,mix(.16,1.,ao),n,vP,sh);vec3 v=normalize(uCam-vP);float fr=1.-sat(dot(n,v));
c+=ec*4.*(1.+vJ.z);c+=vec3(1.,.82,.6)*vI.z*(.25+.75*fr)*.38;c+=tm*pow(fr,3.5)*.30*ao;c+=uSunC*pow(fr,3.)*.10*sat(dot(-v,uSun)+.4)*ao*sh;
if(vJ.z>.01){float vn=smoothstep(.60,.70,texture(uNoise,L.xy*1.9+L.z*1.3).b);c+=vec3(3.4,1.05,.15)*vJ.z*(vn*.7*step(k,1.5)+pow(fr,2.5)*.9)*(.8+.2*sin(uT*9.));}
emit(fogged(c,vP),1.);}`;
export class GArmy{
  constructor(gfx,pack,max=26){this.max=max;this.pack=pack;this.data=new Float32Array(ROW*max*4);this.tex=new T.DataTexture(this.data,ROW,max,T.RGBAFormat,T.FloatType);this.tex.needsUpdate=true;this.J=pack.h.J;this.PAR=pack.h.PAR;this.W=new Float32Array(NB*12);this.fr=new T.Frustum();this.pm=new T.Matrix4();this.sp=new T.Sphere(new T.Vector3(),1);
    this.P={};for(const k of PARTS){const lods=[];for(let q=0;q<3;q++){const g0=pack.geo(k+(2-q)),mk=()=>{const g=new T.InstancedBufferGeometry();g.index=g0.index;for(const n in g0.attributes)g.setAttribute(n,g0.attributes[n]);return g};const g=mk(),a=new T.InstancedBufferAttribute(new Float32Array(max*4),4),b=new T.InstancedBufferAttribute(new Float32Array(max*4),4);a.setUsage(T.DynamicDrawUsage);b.setUsage(T.DynamicDrawUsage);g.setAttribute('iA',a);g.setAttribute('iB',b);g.instanceCount=0;const mm=(d)=>mat({v:VS,f:d?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:FS,u:{uBones:{value:this.tex},uS:{value:g0.userData.s}},defines:d?{DEPTH:1}:{},side:T.DoubleSide,poly:d?1.5:0});const me=new T.Mesh(g,mm());me.frustumCulled=false;gfx.scene.add(me);const L={g,a,b,me,n:0};
      if(Q.shadow&&q>0){const s=mk(),sa=new T.InstancedBufferAttribute(new Float32Array(max*4),4);sa.setUsage(T.DynamicDrawUsage);s.setAttribute('iA',sa);s.instanceCount=0;const sm=new T.Mesh(s,mm(1));sm.frustumCulled=false;gfx.shScene.add(sm);L.s={g:s,a:sa,me:sm,n:0}}lods.push(L)}this.P[k]=lods}}
  begin(cam){for(const k in this.P)for(const L of this.P[k]){L.n=0;if(L.s)L.s.n=0}this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);this.c=cam.position}
  put(parts,s,row,sh){const d=Math.hypot(s.x-this.c.x,s.y+s.scale-this.c.y,s.z-this.c.z)/s.scale/Q.lod,q=d<4.6?0:d<13?1:2;this.sp.center.set(s.x,s.y+s.scale,s.z);this.sp.radius=2.2*s.scale;const vis=this.fr.intersectsSphere(this.sp);for(const k of parts){if(!k)continue;if(vis){const L=this.P[k][q],i=L.n++*4,A=L.a.array,B=L.b.array;A[i]=row;A[i+1]=s.team;A[i+2]=s.flash||0;A[i+3]=s.seed;B[i]=s.tone;B[i+1]=s.hurt;B[i+2]=s.rage||0}if(sh){const S=this.P[k][q<2?1:2].s;if(S){const i=S.n++*4;S.a.array[i]=row;S.a.array[i+1]=s.team}}}}
  end(){const up=(a,n)=>{a.clearUpdateRanges();a.addUpdateRange(0,n*4);a.needsUpdate=true};for(const k in this.P)for(const L of this.P[k]){L.g.instanceCount=L.n;L.me.visible=L.n>0;if(L.n){up(L.a,L.n);up(L.b,L.n)}if(L.s){L.s.g.instanceCount=L.s.n;L.s.me.visible=L.s.n>0;if(L.s.n)up(L.s.a,L.s.n)}}this.tex.needsUpdate=true}
}
GArmy.prototype.sample=Army.prototype.sample;GArmy.prototype.pose=Army.prototype.pose;
