// Instanced crowd renderer: every soldier is posed on the CPU (16 bones, layered clips) and drawn with one call per class and detail level.
import {T,U,mat,VH,HEAD,LIT,OUT,PBR,Q} from './gfx.js';import {TRI} from './world.js';
const NB=16,ROW=NB*3;
export const KIND={rifle:0,smg:1,shotgun:2,sniper:3},KN=['rifle','smg','shotgun','sniper'];
const SV=`uniform highp sampler2D uBones;in vec4 aC,aE,aB;in vec4 iA;in vec4 iB;
mat4 bm(float b,float r){int x=int(b)*3,y=int(r);vec4 a=texelFetch(uBones,ivec2(x,y),0),c=texelFetch(uBones,ivec2(x+1,y),0),d=texelFetch(uBones,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
`;
export class Army{
  constructor(gfx,pack,max=128){this.max=max;this.pack=pack;this.gfx=gfx;this.data=new Float32Array(ROW*max*4);this.tex=new T.DataTexture(this.data,ROW,max,T.RGBAFormat,T.FloatType);this.tex.needsUpdate=true;const u={uBones:{value:this.tex},uS:{value:1},uPlHit:{value:0}};
    this.J=pack.h.J;this.PAR=pack.h.PAR;
    const vs=VH+SV+`uniform float uS;out vec3 vP,vN,vL,vLN;out vec4 vC,vE;flat out vec4 vI;flat out float vK;void main(){vec3 p=position*uS;mat4 A=bm(aB.x,iA.x);vec3 w=(A*vec4(p,1.)).xyz,n=mat3(A)*normal;if(aB.z<254.){mat4 B=bm(aB.y,iA.x);float k=aB.z/255.;w=mix((B*vec4(p,1.)).xyz,w,k);n=mix(mat3(B)*normal,n,k);}
#ifdef DEPTH
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#else
vP=w;vN=n;vC=aC;vE=aE;vL=p;vLN=normal;vK=aB.w;vI=vec4(iA.yzw,iB.x);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#endif
}`;
    // vK, the kind of surface: 1 cloth, 2 painted armour, 3 leather, 4 light in the team's colour, 5 bare steel
    const fs=HEAD+LIT+OUT+PBR+TRI+`uniform vec3 uTeam[2];in vec3 vP,vN,vL,vLN;in vec4 vC,vE;flat in vec4 vI;flat in float vK;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb;float met=vE.x,ro=vE.y,ao=vC.a;int t=int(vI.x+.5),k=int(vK+.5);vec3 V=normalize(uCam-vP);float L=length(uCam-vP),nv=sat(dot(n,V));
if(k==4){vec3 g=t==1?vec3(3.6,.42,.08):vec3(.22,1.05,3.6);emit(fogged(g*(1.05+.25*nv+1.1*smoothstep(12.,60.,L)),vP),1.);return;}
if(vE.z>.5)a*=uTeam[t]*(k==2?.80:.90);float g=texture(uNoise,vL.xy*1.9+vL.z).b;
#ifdef HQ
if(L<30.){vec3 ln=normalize(vLN);float f=smoothstep(30.,14.,L);
if(k==1||k==3){float l=k==1?11.:0.,s=k==1?3.4:5.;l=k==3?9.:l;vec3 x=trip(l,vL,ln,s);float h=dot(x,vec3(.33));a*=mix(1.,k==1?.42+h*2.1:.55+h*5.5,f);if(L<11.){float e=.0022;vec3 T1=normalize(abs(ln.y)<.9?cross(ln,vec3(0.,1.,0.)):cross(ln,vec3(1.,0.,0.))),B1=cross(ln,T1);float h1=dot(trip(l,vL+T1*e,ln,s),vec3(.33)),h2=dot(trip(l,vL+B1*e,ln,s),vec3(.33));/* the slope is known on the still body; close enough for a moving one */vec3 q=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));n=normalize(n+(q*(h-h1)+cross(n,q)*(h-h2))*(k==1?1.5:3.)*(1.-L/11.));}}
else if(k==2||k==5){/* chips and scratches down to the metal, more of them low and at the rims */float c=texture(uNoise,vL.xy*1.3+vL.z*.7).b*.72+texture(uNoise,vL.zy*4.1+vL.x*2.).b*.28,w=smoothstep(.62,.68,c+.05*smoothstep(.8,.1,vL.y))*f;float sc=smoothstep(.80,.86,texture(uNoise,vec2(vL.x*1.3+vL.y*7.,vL.z*1.3-vL.y*.5)).b)*f;if(k==2){a*=.80+.42*texture(uNoise,vL.xy*.55+vL.z*.4).r;a=mix(a,vec3(.085,.075,.075),w*.75);a=mix(a,vec3(.42,.43,.46),sc*.5);ro=mix(ro,.55,w);}else{ro=mix(ro,.60,w);a*=1.-.40*w;}}}
#endif
a*=mix(.84,1.12,g*.7+vI.z*.3);/* dust on the boots */a=mix(a,vec3(.30,.215,.13),smoothstep(.55,.02,vL.y)*.38*(.4+g));met*=1.-smoothstep(.45,.02,vL.y)*.5;
ro=mix(ro,ro*.55,uWet);
float sh=shadow(vP,n)*cloudSh(vP);vec3 c=shade(a,met,ro,mix(.16,1.,ao),n,vP,sh);
c+=vec3(1.,.85,.6)*vI.y*(.30+.70*pow(1.-nv,1.5))*.30;
/* the edge of a body carries its team's light, stronger from afar: nobody has to guess */
{float rf=1.-nv,far=smoothstep(10.,55.,L);rf*=rf;if(t==1)c+=vec3(1.,.15,.05)*(rf*(.28+1.05*far)*(.4+.6*ao)+.085*far)+a*(.07+.42*far);else c+=vec3(.12,.36,1.)*(rf*rf*.40*ao+rf*.25*far)+a*.10*far;}
emit(fogged(c,vP),1.);}`;
    const mk=(depth)=>mat({v:vs,f:depth?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:fs,u,defines:depth?{DEPTH:1}:{},side:T.DoubleSide,poly:depth?1.5:0});
    this.lods=[];for(let k=0;k<4;k++){this.lods[k]=[];for(let q=0;q<4;q++){const g0=pack.geo(q<3?KN[k]+(2-q):KN[k]+'0_f'),g=new T.BufferGeometry();for(const n in g0.attributes)g.setAttribute(n,g0.attributes[n]);g.setIndex(g0.index);const ig=new T.InstancedBufferGeometry();ig.index=g.index;ig.attributes=g.attributes;const iA=new T.InstancedBufferAttribute(new Float32Array(max*4),4),iB=new T.InstancedBufferAttribute(new Float32Array(max*4),4);iA.setUsage(T.DynamicDrawUsage);iB.setUsage(T.DynamicDrawUsage);ig.setAttribute('iA',iA);ig.setAttribute('iB',iB);ig.instanceCount=0;const m=mk(false);m.uniforms.uS={value:g0.userData.s};const me=new T.Mesh(ig,m);me.frustumCulled=false;gfx.scene.add(me);let sm=null;if(Q.shadow&&q<3){const gs=pack.geo(KN[k]+Math.max(0,1-q)),d=mk(true),sg=new T.InstancedBufferGeometry();d.uniforms.uS={value:gs.userData.s};sg.index=gs.index;for(const n in gs.attributes)sg.setAttribute(n,gs.attributes[n]);sg.setAttribute('iA',iA);sg.setAttribute('iB',iB);sg.instanceCount=0;sm=new T.Mesh(sg,d);sm.frustumCulled=false;gfx.shScene.add(sm)}this.lods[k][q]={ig,iA,iB,me,sm}}}
    this.W=new Float32Array(NB*12);this.lq=new Float32Array(NB*4);this.fr=new T.Frustum();this.pm=new T.Matrix4();this.sp=new T.Sphere(new T.Vector3(),1.6)}
  // blends clip c at time t into quaternion buffer q with weight w for bones [b0,b1)
  sample(c,t,q,hp,w,b0,b1){const n=c.n;let f=t*20;if(c.loop){f%=n;if(f<0)f+=n}else f=Math.min(Math.max(f,0),n-1.001);const i=Math.min(f|0,n-1),j=c.loop?(i+1)%n:Math.min(i+1,n-1),u=f-i,a=c.a,I=i*68,K=j*68;
    for(let b=b0;b<b1;b++){const o=b*4;let x0=a[I+o],y0=a[I+o+1],z0=a[I+o+2],w0=a[I+o+3],x1=a[K+o],y1=a[K+o+1],z1=a[K+o+2],w1=a[K+o+3];const s=x0*x1+y0*y1+z0*z1+w0*w1<0?-u:u,r=1-u;let x=x0*r+x1*s,y=y0*r+y1*s,z=z0*r+z1*s,v=w0*r+w1*s;
      if(w<1){const k=1/32767,qx=q[o],qy=q[o+1],qz=q[o+2],qw=q[o+3];const d=(x*qx+y*qy+z*qz+v*qw)<0?-w:w,e=1-w;x=qx*e+x*k*d;y=qy*e+y*k*d;z=qz*e+z*k*d;v=qw*e+v*k*d}
      const l=1/Math.sqrt(x*x+y*y+z*z+v*v);q[o]=x*l;q[o+1]=y*l;q[o+2]=z*l;q[o+3]=v*l}
    if(hp&&b0===0){const e=1-w;for(let k=0;k<3;k++){const p=(a[I+64+k]*(1-u)+a[K+64+k]*u)/8192;hp[k]=hp[k]*e+p*w}}}
  // s: {x,y,z,yaw,scale,q:Float32Array(64),hp:[3], tum:[x,y,z,w]|null}
  pose(s,row){const W=this.W,q=s.q,J=this.J,P=this.PAR,D=this.data,sc=s.scale,cy=Math.cos(s.yaw)*sc,sy=Math.sin(s.yaw)*sc;let o=row*ROW*4;
    for(let b=0;b<NB;b++){const i=b*4;const x=q[i],y=q[i+1],z=q[i+2],w=q[i+3];const a=1-2*(y*y+z*z),e=2*(x*y-z*w),f=2*(x*z+y*w),g=2*(x*y+z*w),h=1-2*(x*x+z*z),k=2*(y*z-x*w),l=2*(x*z-y*w),m=2*(y*z+x*w),n=1-2*(x*x+y*y);const p=P[b],t=b*12;let r0,r1,r2,r3,r4,r5,r6,r7,r8,tx,ty,tz;const jx=J[b][0],jy=J[b][1],jz=J[b][2];
      if(p<0){let A=cy,B=0,C=sy,DD=0,E=sc,F=0,G=-sy,H=0,I=cy;if(s.tum){const[X,Y,Z,V]=s.tum;const a1=1-2*(Y*Y+Z*Z),b1=2*(X*Y-Z*V),c1=2*(X*Z+Y*V),d1=2*(X*Y+Z*V),e1=1-2*(X*X+Z*Z),f1=2*(Y*Z-X*V),g1=2*(X*Z-Y*V),h1=2*(Y*Z+X*V),i1=1-2*(X*X+Y*Y);const c=cy,d=sy;A=a1*c-c1*d;B=b1*sc;C=a1*d+c1*c;DD=d1*c-f1*d;E=e1*sc;F=d1*d+f1*c;G=g1*c-i1*d;H=h1*sc;I=g1*d+i1*c}
        r0=A*a+B*g+C*l;r1=A*e+B*h+C*m;r2=A*f+B*k+C*n;r3=DD*a+E*g+F*l;r4=DD*e+E*h+F*m;r5=DD*f+E*k+F*n;r6=G*a+H*g+I*l;r7=G*e+H*h+I*m;r8=G*f+H*k+I*n;
        const hx=s.hp[0],hy=s.hp[1]+(s.tum?0:jy),hz=s.hp[2],cyo=s.tum?jy*sc:0;tx=s.x+A*hx+B*hy+C*hz;ty=s.y+DD*hx+E*hy+F*hz+cyo;tz=s.z+G*hx+H*hy+I*hz}
      else{const u=p*12,A=W[u],B=W[u+1],C=W[u+2],DD=W[u+4],E=W[u+5],F=W[u+6],G=W[u+8],H=W[u+9],I=W[u+10];r0=A*a+B*g+C*l;r1=A*e+B*h+C*m;r2=A*f+B*k+C*n;r3=DD*a+E*g+F*l;r4=DD*e+E*h+F*m;r5=DD*f+E*k+F*n;r6=G*a+H*g+I*l;r7=G*e+H*h+I*m;r8=G*f+H*k+I*n;const lx=jx-J[p][0],ly=jy-J[p][1],lz=jz-J[p][2];tx=W[u+3]+A*lx+B*ly+C*lz;ty=W[u+7]+DD*lx+E*ly+F*lz;tz=W[u+11]+G*lx+H*ly+I*lz}
      W[t]=r0;W[t+1]=r1;W[t+2]=r2;W[t+3]=tx;W[t+4]=r3;W[t+5]=r4;W[t+6]=r5;W[t+7]=ty;W[t+8]=r6;W[t+9]=r7;W[t+10]=r8;W[t+11]=tz;
      D[o]=r0;D[o+1]=r1;D[o+2]=r2;D[o+3]=tx-(r0*jx+r1*jy+r2*jz);D[o+4]=r3;D[o+5]=r4;D[o+6]=r5;D[o+7]=ty-(r3*jx+r4*jy+r5*jz);D[o+8]=r6;D[o+9]=r7;D[o+10]=r8;D[o+11]=tz-(r6*jx+r7*jy+r8*jz);o+=12}
    s.hx=W[3*12+3];s.hy=W[3*12+7]+.12*sc;s.hz=W[3*12+11]}
  begin(cam){this.cnt=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);this.cx=cam.position.x;this.cy=cam.position.y;this.cz=cam.position.z;this.tris=0}
  vis(s){this.sp.center.set(s.x,s.y+1,s.z);this.sp.radius=1.7*s.scale;return this.fr.intersectsSphere(this.sp)}
  slide(s,row,dx,dy,dz){if(!dx&&!dy&&!dz)return;const D=this.data;let o=row*ROW*4+3;for(let b=0;b<NB;b++,o+=12){D[o]+=dx;D[o+4]+=dy;D[o+8]+=dz}}
  put(s,row){const d=Math.hypot(s.x-this.cx,s.y-this.cy,s.z-this.cz)/s.scale/Q.lod;const q=d<7?0:d<26?1:d<58?2:3,k=s.kind,L=this.lods[k][q],c=this.cnt[k][q]++,A=L.iA.array,B=L.iB.array,i=c*4;A[i]=row;A[i+1]=s.team;A[i+2]=s.flash||0;A[i+3]=s.seed||0;B[i]=0}
  end(){for(let k=0;k<4;k++)for(let q=0;q<4;q++){const L=this.lods[k][q],n=this.cnt[k][q];L.ig.instanceCount=n;L.me.visible=n>0;if(L.sm)L.sm.geometry.instanceCount=n,L.sm.visible=n>0&&(q<2||Q.level>1);if(n){L.iA.needsUpdate=true;L.iA.clearUpdateRanges();L.iA.addUpdateRange(0,n*4)}}this.tex.needsUpdate=true}
}
