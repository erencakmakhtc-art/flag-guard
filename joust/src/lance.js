// Lances: straight things held by many hands. One draw call per kind and detail; the pennant flutters, a hard run bends the shaft a little.
import {T,mat,VH,HEAD,LIT,OUT,PBR,Q} from './gfx.js';
export const NL=8;
const VS=VH+`in vec4 aC,aE,aB,iP,iD,iC;uniform float uS;out vec3 vP,vN,vL;out vec4 vC,vE;flat out float vT;void main(){vec3 p=position*uS,n=normal;vec3 z=normalize(iD.xyz),x=normalize(cross(vec3(0.,1.,0.),z)+vec3(1e-5,0.,0.)),y=cross(z,x);float c=cos(iD.w),s=sin(iD.w);vec3 X=x*c+y*s,Y=y*c-x*s;
if(aB.w>19.5&&aB.w<20.5){/* cloth: streams back, hangs a little when slow */float t=clamp((iC.w-p.z)/.80,0.,1.);float f=uT*(9.+iC.y*.9)+iC.z*40.;p.x+=sin(f-t*6.)*.085*t;p.y+=cos(f*.8-t*5.)*.05*t-t*t*.30*(1.-clamp(iC.y/9.,0.,1.));}
float b=p.z>0.?p.z*p.z:0.;vec3 w=iP.xyz+X*p.x+Y*p.y+z*p.z;w.y-=b*iP.w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#ifndef DEPTH
vP=w;vN=X*n.x+Y*n.y+z*n.z;vL=p;vC=aC;vE=aE;vT=iC.x;
#endif
}`;
const FS=HEAD+LIT+OUT+PBR+`uniform vec3 uPal[16];in vec3 vP,vN,vL;in vec4 vC,vE;flat in float vT;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb;if(vE.z>.5)a*=uPal[int(vT+.5)];float s=texture(uNoise,vec2(vL.z*.7,atan(vL.x,vL.y)*.5)).b;a*=.82+.36*s;float ro=clamp(vE.y+(s-.5)*.2,.08,1.);float sh=shadow(vP,n)*cloudSh(vP);vec3 c=shade(a,vE.x,ro,mix(.3,1.,vC.a),n,vP,sh);c+=a*uSunC*.18*max(dot(-n,uSun),0.)*sh*step(.75,vE.y);emit(fogged(c,vP),1.);}`;
export class Lances{
  constructor(gfx,pack,max=32){this.L=[];const mk=k=>{const g0=pack.geo(k),ig=(d)=>{const g=new T.InstancedBufferGeometry();g.index=g0.index;for(const n in g0.attributes)g.setAttribute(n,g0.attributes[n]);g.setAttribute('iP',d[0]);g.setAttribute('iD',d[1]);g.setAttribute('iC',d[2]);g.instanceCount=0;return g};const A=[0,1,2].map(()=>{const a=new T.InstancedBufferAttribute(new Float32Array(max*4),4);a.setUsage(T.DynamicDrawUsage);return a});const mm=d=>mat({v:VS,f:d?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:FS,u:{uS:{value:g0.userData.s}},defines:d?{DEPTH:1}:{},side:T.DoubleSide,poly:d?1.5:0});const g=ig(A),me=new T.Mesh(g,mm());me.frustumCulled=false;gfx.scene.add(me);let sm=null;if(Q.shadow){sm=new T.Mesh(g,mm(1));sm.frustumCulled=false;gfx.shScene.add(sm)}return{g,A,me,sm,n:0}};
    for(let i=0;i<NL;i++)this.L.push([mk('l'+i+'2'),mk('l'+i+'0')]);this.S=[mk('stub2'),mk('stub0')]}
  begin(cam){this.c=cam.position;for(const p of[...this.L,this.S])for(const q of p)q.n=0}
  // pos: the grip; dir: unit; roll; col; v: speed for the cloth; bend; zp: where the pennant is tied
  put(kind,x,y,z,d,roll,col,v,seed,bend=0){if(kind<-1)return;const P=kind<0?this.S:this.L[kind],l=Math.hypot(x-this.c.x,y-this.c.y,z-this.c.z)/Q.lod<34?P[0]:P[1],i=l.n++*4,[a,b,c]=l.A.map(q=>q.array);a[i]=x;a[i+1]=y;a[i+2]=z;a[i+3]=bend;b[i]=d[0];b[i+1]=d[1];b[i+2]=d[2];b[i+3]=roll;c[i]=col;c[i+1]=v;c[i+2]=seed;c[i+3]=PZ[kind]??3}
  end(){for(const p of[...this.L,this.S])for(const q of p){q.g.instanceCount=q.n;q.me.visible=q.n>0;if(q.sm)q.sm.visible=q.n>0;if(q.n)for(const a of q.A){a.clearUpdateRanges();a.addUpdateRange(0,q.n*4);a.needsUpdate=true}}}
}
const PZ=[3.43,3.23,2.28,2.03,2.88,2.71,2.73,3.39];
