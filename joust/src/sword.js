// Swords, and the white cloth of the beaten: one draw call per kind and detail. An edge that has just been struck glows for a moment.
import {T,mat,VH,HEAD,LIT,OUT,PBR,Q} from './gfx.js';
export const NS=8,FLAG=8;
// the roll that turns the edge of a blade along d towards e
export const rollTo=(d,e)=>{let x=d[2],z=-d[0];const l=Math.hypot(x,z)||1;x/=l;z/=l;/* x0 = up x d, y0 = d x x0 */const y0=[d[1]*z,d[2]*x-d[0]*z,-d[1]*x];return Math.atan2(-(e[0]*x+e[2]*z),e[0]*y0[0]+e[1]*y0[1]+e[2]*y0[2])};
const VS=VH+`in vec4 aC,aE,aB,iP,iD,iC;uniform float uS;out vec3 vP,vN,vL;out vec4 vC,vE;flat out float vT,vG;void main(){vec3 p=position*uS,n=normal;vec3 z=normalize(iD.xyz),x=normalize(cross(vec3(0.,1.,0.),z)+vec3(1e-5,0.,0.)),y=cross(z,x);float c=cos(iD.w),s=sin(iD.w);vec3 X=x*c+y*s,Y=y*c-x*s;
if(aB.w>20.5&&aB.w<21.5){/* cloth on a stick */float t=clamp(p.y/.95,0.,1.),f=uT*11.+iC.z*40.;p.x+=sin(f-t*5.)*.13*t;p.z+=cos(f*.7-t*4.)*.05*t-t*t*.10;}
vec3 w=iP.xyz+X*p.x+Y*p.y+z*p.z;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#ifndef DEPTH
vP=w;vN=X*n.x+Y*n.y+z*n.z;vL=p;vC=aC;vE=aE;vT=iC.x;vG=iP.w;
#endif
}`;
const FS=HEAD+LIT+OUT+PBR+`uniform vec3 uPal[16];in vec3 vP,vN,vL;in vec4 vC,vE;flat in float vT,vG;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb;if(vE.z>.5)a*=uPal[int(vT+.5)];float s=texture(uNoise,vec2(vL.z*.7,atan(vL.x,vL.y)*.5)).b;a*=.82+.36*s;float ro=clamp(vE.y+(s-.5)*.2,.08,1.);float sh=shadow(vP,n)*cloudSh(vP);vec3 c=shade(a,vE.x,ro,mix(.3,1.,vC.a),n,vP,sh);c+=a*uSunC*.18*max(dot(-n,uSun),0.)*sh*step(.75,vE.y);/* a mirror in the sun must not dazzle */c=min(c,vec3(1.1));/* struck or charged: the blade takes fire */c+=vec3(1.5,.95,.45)*vG*smoothstep(.1,.5,vL.z)*(.35+.65*pow(1.-max(dot(n,normalize(uCam-vP)),0.),2.));emit(fogged(c,vP),1.);}`;
export class Swords{
  constructor(gfx,pack,max=40){const mk=k=>{const g0=pack.geo(k),ig=(d)=>{const g=new T.InstancedBufferGeometry();g.index=g0.index;for(const n in g0.attributes)g.setAttribute(n,g0.attributes[n]);g.setAttribute('iP',d[0]);g.setAttribute('iD',d[1]);g.setAttribute('iC',d[2]);g.instanceCount=0;return g};const A=[0,1,2].map(()=>{const a=new T.InstancedBufferAttribute(new Float32Array(max*4),4);a.setUsage(T.DynamicDrawUsage);return a});const mm=d=>mat({v:VS,f:d?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:FS,u:{uS:{value:g0.userData.s}},defines:d?{DEPTH:1}:{},side:T.DoubleSide,poly:d?1.5:0});const g=ig(A),me=new T.Mesh(g,mm());me.frustumCulled=false;gfx.scene.add(me);let sm=null;if(Q.shadow){sm=new T.Mesh(g,mm(1));sm.frustumCulled=false;gfx.shScene.add(sm)}return{g,A,me,sm,n:0}};
    this.L=[];for(let i=0;i<NS;i++)this.L.push([mk('w'+i+'2'),mk('w'+i+'0')]);this.L.push([mk('flag2'),mk('flag0')])}
  begin(cam){this.c=cam.position;for(const p of this.L)for(const q of p)q.n=0}
  // x,y,z: the grip; d: unit, where the point looks; roll; col; seed; glow
  put(kind,x,y,z,d,roll,col,seed,glow=0){const P=this.L[kind];if(!P)return;const l=Math.hypot(x-this.c.x,y-this.c.y,z-this.c.z)/Q.lod<26?P[0]:P[1],i=l.n++*4,[a,b,c]=l.A.map(q=>q.array);a[i]=x;a[i+1]=y;a[i+2]=z;a[i+3]=glow;b[i]=d[0];b[i+1]=d[1];b[i+2]=d[2];b[i+3]=roll;c[i]=col;c[i+1]=0;c[i+2]=seed;c[i+3]=0}
  end(){for(const p of this.L)for(const q of p){q.g.instanceCount=q.n;q.me.visible=q.n>0;if(q.sm)q.sm.visible=q.n>0;if(q.n)for(const a of q.A){a.clearUpdateRanges();a.addUpdateRange(0,q.n*4);a.needsUpdate=true}}}
}
