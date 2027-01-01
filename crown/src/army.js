// Instanced crowd renderer: every soldier is posed on the CPU (16 bones, layered clips) and drawn with one call per class and detail level.
import {T,U,mat,VH,HEAD,LIT,OUT,PBR,Q} from './gfx.js';
const NB=16,ROW=NB*3;
export const KIND={knight:0,spear:1,archer:2,brute:3,lord:4,king:5},KN=['knight','spear','archer','brute','lord','king'];
const MESH=(k,q)=>q===3?KN[k]+'0_f':k===5?['king3','king1','king0'][q]:KN[k]+(2-q);
const SV=`uniform highp sampler2D uBones;in vec4 aC,aE,aB;in vec2 aU;in vec4 iA;in vec4 iB;
mat4 bm(float b,float r){int x=int(b)*3,y=int(r);vec4 a=texelFetch(uBones,ivec2(x,y),0),c=texelFetch(uBones,ivec2(x+1,y),0),d=texelFetch(uBones,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
`;
export class Army{
  constructor(gfx,pack,max=128){this.max=max;this.pack=pack;this.gfx=gfx;this.data=new Float32Array(ROW*max*4);this.tex=new T.DataTexture(this.data,ROW,max,T.RGBAFormat,T.FloatType);this.tex.needsUpdate=true;const u={uBones:{value:this.tex},uS:{value:1},uPlHit:{value:0}};
    this.J=pack.h.J;this.PAR=pack.h.PAR;
    const vs=VH+SV+`uniform float uS;out vec3 vP,vN,vL;out vec4 vC,vE;out vec2 vU;flat out vec4 vI;void main(){vec3 p=position*uS;mat4 A=bm(aB.x,iA.x);vec3 w=(A*vec4(p,1.)).xyz,n=mat3(A)*normal;if(aB.z<254.){mat4 B=bm(aB.y,iA.x);float k=aB.z/255.;w=mix((B*vec4(p,1.)).xyz,w,k);n=mix(mat3(B)*normal,n,k);}
#ifdef DEPTH
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#else
vP=w;vN=n;vL=p;vC=aC;vE=aE;vU=aU/4096.;vI=vec4(iA.yzw,iB.x);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#endif
}`;
    const fs=HEAD+LIT+OUT+PBR+`uniform vec3 uPal[16];uniform sampler2D uEmA;in vec3 vP,vN,vL;in vec4 vC,vE;in vec2 vU;flat in vec4 vI;void main(){
#ifdef NEAR
// a giant's cloth right before the eye thins out, so that it never covers the view; only in the king's own program, because a discard costs phones their early depth test
if(vI.w>1.9&&vE.z>.2&&vE.w<.5){float d=distance(vP,uCam);if(d<3.&&smoothstep(1.,3.,d)<fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))*.98+.01)discard;}
#endif
vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb;float met=vE.x,ro=vE.y,ao=vC.a;int tt=int(vI.x+.5),t=tt&15,eb=tt>>4;
if(vE.w>.5){vec4 e=texture(uEmA,vec2((clamp(vU.x,.004,.996)+float(eb&3))*.25,(clamp(vU.y,.004,.996)+1.-float(eb>>2))*.5));a=mix(uPal[t],e.rgb*e.rgb,e.a);ro=.5;}else if(vE.z>.5)a*=uPal[t];
float g=texture(uNoise,vU*2.+vP.xz*.0+vN.xy*.35).b;a*=mix(.86,1.1,g*.7+vI.z*.3);
if(vI.w>1.9){float k=smoothstep(1.9,3.2,vI.w);float n1=texture(uNoise,vec2(vL.x+vL.z*.7,vL.y)*1.9).r,n2=texture(uNoise,vec2(vL.x-vL.z*.6,vL.y*.35)*9.).b,n3=texture(uNoise,vec2(vL.x*.9+vL.z,vL.y*1.1)*26.).b;
if(met>.5){a*=mix(1.,.74+.42*n1+.16*n3,k);ro=sat(ro+k*((n2-.5)*.34+(n1-.5)*.22));float sc=smoothstep(.79,.83,texture(uNoise,vec2(vL.y*.8+vL.x,vL.z+vL.x*2.3)*3.1).b);a*=1.+.35*sc*k;}else{float wv=sin(vL.y*620.)*sin((vL.x+vL.z)*620.);a*=mix(1.,.72+.36*n2+.20*n3+.05*wv*step(.5,vE.z),k);}}
#ifdef HQ
a=mix(a,vec3(.16,.12,.08),(1.-met)*.0+.45*smoothstep(.55,.05,vC.a)*step(.01,vC.a)*.5);
#endif
a=mix(a,vec3(.75,.8,.88),uSnow*.5*smoothstep(.4,.9,n.y));ro=mix(ro,ro*.55,uWet);
float sh=shadow(vP,n)*cloudSh(vP);vec3 c=shade(a,met,ro,mix(.18,1.,ao),n,vP,sh);
c+=vec3(1.,.85,.6)*vI.y*(.35+.65*pow(1.-sat(dot(n,normalize(uCam-vP))),1.5))*.42;
#ifdef HQ
c+=uPal[t]*pow(1.-sat(dot(n,normalize(uCam-vP))),4.)*.35*ao;
#endif
emit(fogged(c,vP),1.);}`;
    const mk=(depth,near)=>mat({v:vs,f:depth?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:fs,u,defines:depth?{DEPTH:1}:near?{NEAR:1}:{},side:T.DoubleSide,poly:depth?1.5:0});
    this.lods=[];for(let k=0;k<6;k++){this.lods[k]=[];for(let q=0;q<4;q++){const g0=pack.geo(MESH(k,q)),g=new T.BufferGeometry();for(const n in g0.attributes)g.setAttribute(n,g0.attributes[n]);g.setIndex(g0.index);const ig=new T.InstancedBufferGeometry();ig.index=g.index;ig.attributes=g.attributes;const iA=new T.InstancedBufferAttribute(new Float32Array(max*4),4),iB=new T.InstancedBufferAttribute(new Float32Array(max*4),4);iA.setUsage(T.DynamicDrawUsage);iB.setUsage(T.DynamicDrawUsage);ig.setAttribute('iA',iA);ig.setAttribute('iB',iB);ig.instanceCount=0;const m=mk(false,KN[k]==='king');m.uniforms.uS={value:g0.userData.s};const me=new T.Mesh(ig,m);me.frustumCulled=false;gfx.scene.add(me);let sm=null;if(Q.shadow&&q<3){const gs=pack.geo(KN[k]+Math.max(0,1-q)),d=mk(true),sg=new T.InstancedBufferGeometry();d.uniforms.uS={value:gs.userData.s};sg.index=gs.index;for(const n in gs.attributes)sg.setAttribute(n,gs.attributes[n]);sg.setAttribute('iA',iA);sg.setAttribute('iB',iB);sg.instanceCount=0;sm=new T.Mesh(sg,d);sm.frustumCulled=false;gfx.shScene.add(sm)}this.lods[k][q]={ig,iA,iB,me,sm}}}
    this.W=new Float32Array(NB*12);this.lq=new Float32Array(NB*4);this.fr=new T.Frustum();this.pm=new T.Matrix4();this.sp=new T.Sphere(new T.Vector3(),1.6)}
  // blends clip c at time t into quaternion buffer q with weight w for bones [b0,b1)
  sample(c,t,q,hp,w,b0,b1){const n=c.n;let f=t*20;if(c.loop){f%=n;if(f<0)f+=n}else f=Math.min(Math.max(f,0),n-1.001);const i=Math.min(f|0,n-1),j=c.loop?(i+1)%n:Math.min(i+1,n-1),u=f-i,a=c.a,I=i*68,K=j*68;
    for(let b=b0;b<b1;b++){const o=b*4;let x0=a[I+o],y0=a[I+o+1],z0=a[I+o+2],w0=a[I+o+3],x1=a[K+o],y1=a[K+o+1],z1=a[K+o+2],w1=a[K+o+3];const s=x0*x1+y0*y1+z0*z1+w0*w1<0?-u:u,r=1-u;let x=x0*r+x1*s,y=y0*r+y1*s,z=z0*r+z1*s,v=w0*r+w1*s;
      if(w<1){const k=1/32767,qx=q[o],qy=q[o+1],qz=q[o+2],qw=q[o+3];const d=(x*qx+y*qy+z*qz+v*qw)<0?-w:w,e=1-w;x=qx*e+x*k*d;y=qy*e+y*k*d;z=qz*e+z*k*d;v=qw*e+v*k*d}
      const l=1/Math.sqrt(x*x+y*y+z*z+v*v);q[o]=x*l;q[o+1]=y*l;q[o+2]=z*l;q[o+3]=v*l}
    if(hp&&b0===0){const e=1-w;for(let k=0;k<3;k++){const p=(a[I+64+k]*(1-u)+a[K+64+k]*u)/8192;hp[k]=hp[k]*e+p*w}}}
  // s: {x,y,z,yaw,scale,q:Float32Array(64),hp:[3], tum:[x,y,z,w]|null}
  // the same pose carried to where the man stands now
  slide(s,row,dx,dy,dz){if(!dx&&!dy&&!dz)return;const D=this.data;let o=row*ROW*4+3;for(let b=0;b<NB;b++,o+=12){D[o]+=dx;D[o+4]+=dy;D[o+8]+=dz}}
  pose(s,row){const W=this.W,q=s.q,J=this.J,P=this.PAR,D=this.data,sc=s.scale,cy=Math.cos(s.yaw)*sc,sy=Math.sin(s.yaw)*sc;let o=row*ROW*4;
    for(let b=0;b<NB;b++){const i=b*4;const x=q[i],y=q[i+1],z=q[i+2],w=q[i+3];const a=1-2*(y*y+z*z),e=2*(x*y-z*w),f=2*(x*z+y*w),g=2*(x*y+z*w),h=1-2*(x*x+z*z),k=2*(y*z-x*w),l=2*(x*z-y*w),m=2*(y*z+x*w),n=1-2*(x*x+y*y);const p=P[b],t=b*12;let r0,r1,r2,r3,r4,r5,r6,r7,r8,tx,ty,tz;const jx=J[b][0],jy=J[b][1],jz=J[b][2];
      if(p<0){let A=cy,B=0,C=sy,DD=0,E=sc,F=0,G=-sy,H=0,I=cy;if(s.tum){const[X,Y,Z,V]=s.tum;const a1=1-2*(Y*Y+Z*Z),b1=2*(X*Y-Z*V),c1=2*(X*Z+Y*V),d1=2*(X*Y+Z*V),e1=1-2*(X*X+Z*Z),f1=2*(Y*Z-X*V),g1=2*(X*Z-Y*V),h1=2*(Y*Z+X*V),i1=1-2*(X*X+Y*Y);const c=cy,d=sy;A=a1*c-c1*d;B=b1*sc;C=a1*d+c1*c;DD=d1*c-f1*d;E=e1*sc;F=d1*d+f1*c;G=g1*c-i1*d;H=h1*sc;I=g1*d+i1*c}
        r0=A*a+B*g+C*l;r1=A*e+B*h+C*m;r2=A*f+B*k+C*n;r3=DD*a+E*g+F*l;r4=DD*e+E*h+F*m;r5=DD*f+E*k+F*n;r6=G*a+H*g+I*l;r7=G*e+H*h+I*m;r8=G*f+H*k+I*n;
        const hx=s.hp[0],hy=s.hp[1]+(s.tum?0:jy),hz=s.hp[2],cyo=s.tum?jy*sc:0;tx=s.x+A*hx+B*hy+C*hz;ty=s.y+DD*hx+E*hy+F*hz+cyo;tz=s.z+G*hx+H*hy+I*hz}
      else{const u=p*12,A=W[u],B=W[u+1],C=W[u+2],DD=W[u+4],E=W[u+5],F=W[u+6],G=W[u+8],H=W[u+9],I=W[u+10];r0=A*a+B*g+C*l;r1=A*e+B*h+C*m;r2=A*f+B*k+C*n;r3=DD*a+E*g+F*l;r4=DD*e+E*h+F*m;r5=DD*f+E*k+F*n;r6=G*a+H*g+I*l;r7=G*e+H*h+I*m;r8=G*f+H*k+I*n;const lx=jx-J[p][0],ly=jy-J[p][1],lz=jz-J[p][2];tx=W[u+3]+A*lx+B*ly+C*lz;ty=W[u+7]+DD*lx+E*ly+F*lz;tz=W[u+11]+G*lx+H*ly+I*lz}
      W[t]=r0;W[t+1]=r1;W[t+2]=r2;W[t+3]=tx;W[t+4]=r3;W[t+5]=r4;W[t+6]=r5;W[t+7]=ty;W[t+8]=r6;W[t+9]=r7;W[t+10]=r8;W[t+11]=tz;
      D[o]=r0;D[o+1]=r1;D[o+2]=r2;D[o+3]=tx-(r0*jx+r1*jy+r2*jz);D[o+4]=r3;D[o+5]=r4;D[o+6]=r5;D[o+7]=ty-(r3*jx+r4*jy+r5*jz);D[o+8]=r6;D[o+9]=r7;D[o+10]=r8;D[o+11]=tz-(r6*jx+r7*jy+r8*jz);o+=12}
    if(s.hm)for(let i=0;i<12;i++)s.hm[i]=W[36+i];s.hx=W[3*12+3];s.hy=W[3*12+7]+.12*sc;s.hz=W[3*12+11]}
  begin(cam){this.cnt=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);this.cx=cam.position.x;this.cy=cam.position.y;this.cz=cam.position.z;this.tris=0}
  vis(s){this.sp.center.set(s.x,s.y+s.scale,s.z);this.sp.radius=1.7*s.scale;return this.fr.intersectsSphere(this.sp)}
  put(s,row){const d=Math.hypot(s.x-this.cx,s.y-this.cy,s.z-this.cz)/s.scale/Q.lod;const q=d<7?0:d<26?1:d<58?2:3,k=s.kind,L=this.lods[k][q],c=this.cnt[k][q]++,A=L.iA.array,B=L.iB.array,i=c*4;A[i]=row;A[i+1]=s.team;A[i+2]=s.flash||0;A[i+3]=s.seed||0;B[i]=s.scale}
  end(){for(let k=0;k<6;k++)for(let q=0;q<4;q++){const L=this.lods[k][q],n=this.cnt[k][q];L.ig.instanceCount=n;L.me.visible=n>0;if(L.sm)L.sm.geometry.instanceCount=n,L.sm.visible=n>0&&(q<2||Q.level>1);if(n){for(const b of[L.iA,L.iB]){b.needsUpdate=true;b.clearUpdateRanges();b.addUpdateRange(0,n*4)}}}this.tex.needsUpdate=true}
}
