// The mounts on screen: one draw call per kind and detail level; legs are solved so that a foot on the ground stays where it stands.
import {T,U,mat,VH,HEAD,LIT,OUT,PBR,Q} from './gfx.js';
const NB=16,ROW=NB*3,PI=Math.PI,cl=(x,a,b)=>x<a?a:x>b?b:x,sin=Math.sin,cos=Math.cos,io=t=>t*t*(3-2*t);
const VS=VH+`uniform highp sampler2D uBones;in vec4 aC,aE,aB,iA,iB;uniform float uS;out vec3 vP,vN,vL,vLN;out vec4 vC,vE;flat out vec4 vI,vJ;flat out float vK;
mat4 bm(float b,float r){int x=int(b)*3,y=int(r);vec4 a=texelFetch(uBones,ivec2(x,y),0),c=texelFetch(uBones,ivec2(x+1,y),0),d=texelFetch(uBones,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
void main(){vec3 p=position*uS;mat4 A=bm(aB.x,iA.x);vec3 w=(A*vec4(p,1.)).xyz,n=mat3(A)*normal;if(aB.z<254.){mat4 B=bm(aB.y,iA.x);float k=aB.z/255.;w=mix((B*vec4(p,1.)).xyz,w,k);n=mix(mat3(B)*normal,n,k);}
#ifndef DEPTH
vP=w;vN=n;vL=p;vLN=normal;vC=aC;vE=aE;vI=iA;vJ=iB;vK=aB.w;
#endif
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
// surface kinds: see build/beasts.mjs
const FS=HEAD+LIT+OUT+PBR+`uniform vec3 uPal[16];in vec3 vP,vN,vL,vLN;in vec4 vC,vE;flat in vec4 vI,vJ;flat in float vK;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// feathers or scales lying over each other like tiles, tips towards +y: x how near to the tip's edge, y the quill, z its own number
vec3 tile(vec2 p){float r=floor(p.y);vec2 q=vec2(p.x+.5*mod(r-1.,2.),p.y-r+1.);float i=floor(q.x);vec2 l=vec2(fract(q.x)-.5,q.y-.52);float d=length(l*vec2(1.25,1.))/.70;if(d<1.)return vec3(d,abs(l.x),h1(vec2(i,r-1.)));q=vec2(p.x+.5*mod(r,2.),p.y-r);i=floor(q.x);l=vec2(fract(q.x)-.5,q.y-.52);return vec3(min(1.,length(l*vec2(1.25,1.))/.70)*.6,abs(l.x),h1(vec2(i,r)));}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb,L=vL,ln=normalize(vLN);float met=vE.x,ro=vE.y,ao=vC.a;int k=int(vK+.5);vec3 V=normalize(uCam-vP);float D=length(uCam-vP),nv=sat(dot(n,V)),sheen=0.,sss=0.;
if(k==7)a*=mix(vec3(1.),uPal[min(15,int(vI.y+.5))]*.92,smoothstep(.35,.65,vE.z));else a*=mix(vec3(1.),vJ.rgb,sat(vE.z*2.));
float big=texture(uNoise,L.zy*.55+L.x*.3+vI.w).r,near=smoothstep(34.,12.,D);
vec2 fl;{vec3 w=abs(ln);fl=w.y>max(w.x,w.z)*1.05?vec2(L.x,-L.z):w.z>w.x*1.25?vec2(L.x,-L.y*sign(ln.z)):vec2(L.y*.88-L.z*.40,-L.z*.88-L.y*.40);}
if(k==1){vec3 t=tile(fl*vec2(8.6,7.0));vec3 u=tile(fl*vec2(8.6,7.0)+vec2(.02,.03));a*=mix(1.,(.80+.34*t.z)*mix(1.10,.60,smoothstep(.62,1.,t.x))*(1.-.10*smoothstep(.05,.0,t.y)),near);a*=.86+.30*big;n=normalize(n+near*.34*(t.x-.5)*vec3(0.,-.6,0.)+near*.30*(u.x-t.x)*vec3(4.,2.,4.)*.3);ro=.72;sheen=.35;}
else if(k==2||k==13){float s=texture(uNoise,fl.yx*vec2(.9,8.5)+L.x*.7).b,s2=texture(uNoise,fl.yx*vec2(2.1,19.)).r;a*=mix(1.,.55+.62*s+.36*s2,.35+.65*near);a*=.78+.44*big;a*=mix(.66,1.,smoothstep(.15,.85,L.y));ro=.8;sheen=.5;}
else if(k==3){vec3 t=tile(fl*vec2(13.,13.)+texture(uNoise,L.zy*.6).rg*1.4);vec3 t2=tile(fl.yx*vec2(5.1,5.1)+3.);a*=mix(1.,(.78+.34*t.z)*mix(1.08,.62,smoothstep(.55,1.,t.x))*mix(1.05,.86,smoothstep(.7,1.,t2.x)),near);a*=.82+.36*big;if(vE.z>.05){float st=sin(L.z*5.2+big*3.2+abs(L.x)*2.4)*.5+.5;st=smoothstep(.55,.80,st)*smoothstep(.05,.75,ln.y+.35);a=mix(a,a*vec3(.34,.30,.30),st*.85*sat(vE.z*2.));}ro=.56+.12*t.x;}
else if(k==4){float s=texture(uNoise,L.zy*3.+L.x).b;a*=.84+.30*s;a=mix(a*vec3(.62,.5,.42),a,smoothstep(.0,.5,ao+.25));}
else if(k==5){float s=texture(uNoise,L.zy*5.+L.x*3.).b;a*=.78+.40*s;sss=.5;n=normalize(n+(s-.5)*.5*near);}
else if(k==7){float s=texture(uNoise,L.zy*vec2(26.,2.)+L.x*9.).b,s2=texture(uNoise,L.zy*vec2(2.,26.)).b;a*=mix(1.,.80+.24*s+.20*s2,near);}
else if(k==8){float s=texture(uNoise,L.zy*4.+L.x*3.).b;a*=.66+.66*s;ro=mix(.45,.75,s);}
else if(k==9){float s=texture(uNoise,L.xy*vec2(7.,2.)+L.z*3.).b;ro=clamp(ro+(s-.5)*.3,.1,1.);a*=.78+.4*s;}
else if(k==10){/* the spiral of the shell */float r=length(vec2(L.z+.30,L.y-1.24)),an=atan(L.y-1.24,L.z+.30),sp=r*7.2-an*1.0/6.2832*6.2832*.9+an*.0;float b=smoothstep(.1,.6,sin(r*15.-an))*.6+.3*big;a=mix(a,a*vec3(.44,.30,.20),b);a*=.86+.22*texture(uNoise,vec2(an*1.6,r*5.)).b;ro=.28+.2*big;}
else if(k==11){float s=texture(uNoise,L.zy*2.4+L.x*1.7).b,w=texture(uNoise,L.zy*7.+L.x*5.).r;a*=.72+.5*s;a=mix(a,a*vec3(.42,.46,.36),smoothstep(.60,.66,s)*.75*step(.3,vE.z));ro=.20+.20*w;n=normalize(n+(w-.5)*.35*near);sss=.25;}
else if(k==12){float s=texture(uNoise,vec2(L.z*9.,L.y*1.6)).b;a*=.45+1.0*s;ro=.8;}
if(vI.y>16.5){/* a statue, all of gold */float g=dot(a,vec3(.35,.5,.15));a=vec3(1.,.62,.15)*(.55+.9*sqrt(g));met=1.;ro=.34;sheen=0.;sss=0.;}else a=mix(a,vec3(.16,.115,.07),smoothstep(.42,.0,L.y+(texture(uNoise,L.xz*3.).r-.5)*.35)*(k==4||k==3||k==2||k==11?.45:0.));
a=mix(a,vec3(.75,.8,.88),uSnow*.10*smoothstep(.6,.95,n.y)*step(k==6?1.:0.,.5));
float sh=shadow(vP+n*.05,n)*cloudSh(vP);vec3 q=shade(a,met,ro,mix(.20,1.,ao),n,vP,sh);
q+=a*uSunC*(sss*.5*pow(1.-nv,2.)+.10*sss)*sh;q+=a*(uSkyA*.5+uSunC*.18*sh)*sheen*pow(1.-nv,3.);if(k==7)q+=a*uSunC*.16*max(dot(-n,uSun),0.)*sh;
q+=vec3(1.,.9,.7)*vI.z*(.25+.75*pow(1.-nv,1.5))*.6;
/* who rides it shows at the rim, more from afar */q+=uPal[min(15,int(vI.y+.5))]*pow(1.-nv,3.)*(.14+.30*smoothstep(14.,70.,D))*ao*step(vI.y,15.);
emit(fogged(q,vP),1.);}`;
// 2D leg geometry from the resting skeleton: angle of a link measured from straight down, turning backwards
const ang=(y,z)=>Math.atan2(-z,-y);
// how each kind moves. legs: [first bone, phase at a run, phase at a walk, knee forward or back]; A reach of a step, D share of it on the ground, lift, bob
export const GAIT={
  chicken:{bip:1,legs:[[8,0,0,1],[12,.5,.5,1]],A:[.30,.66],D:[.62,.34],lift:[.20,.46],bob:[.03,.085],roll:[.05,.085],vr:11,tuck:[.52,.10]},
  trex:{bip:1,legs:[[8,0,0,1],[12,.5,.5,1]],A:[.48,1.02],D:[.64,.42],lift:[.24,.55],bob:[.035,.10],roll:[.035,.05],vr:12,tuck:[.55,.15]},
  boar:{legs:[[4,.46,.25,1],[7,.60,.75,1],[10,0,0,-1],[13,.13,.5,-1]],A:[.24,.56],D:[.64,.34],lift:[.12,.30],bob:[.015,.085],roll:[.03,.02],vr:11,tuck:[.30,.28],pit:.085},
  ostrich:{bip:1,nk:.5,legs:[[8,0,0,1],[12,.5,.5,1]],A:[.44,1.12],D:[.62,.34],lift:[.26,.62],bob:[.03,.11],roll:[.03,.045],vr:13,tuck:[.55,.12]},
  goat:{legs:[[4,.50,.25,1],[7,.66,.75,1],[10,0,0,-1],[13,.14,.5,-1]],A:[.26,.66],D:[.64,.32],lift:[.13,.38],bob:[.015,.12],roll:[.03,.02],vr:11,tuck:[.34,.34],pit:.11},
  horse:{legs:[[4,.50,.25,1],[7,.64,.75,1],[10,0,0,-1],[13,.16,.5,-1]],A:[.34,.86],D:[.64,.32],lift:[.16,.42],bob:[.015,.11],roll:[.02,.015],vr:12,tuck:[.36,.40],pit:.075},
  frog:{hop:[.16,.62],hi:0,legs:[[4,.06,.06,1],[7,.06,.06,1],[10,0,0,1],[13,0,0,1]],A:[.34,.92],D:[.50,.25],lift:[.10,.30],bob:[0,0],roll:[0,0],vr:10,tuck:[.30,.55],pit:.10,move:(B,v,b,q,{r,m,f})=>{const t=v.t,g=Math.max(0,sin(t*3.1+(b.seed||0)*9));qe(q,1,0,0,0);qe(q,2,0,0,0);qe(q,3,v.jaw*.55+g*g*.06*(1-m*.6),0,0)}},
  snail:{hi:2,legs:[],A:[.5,.8],D:[.5,.5],lift:[0,0],bob:[.006,.022],roll:[.012,.02],vr:11,tuck:[0,0],move:(B,v,b,q,{r,m,f})=>{const t=v.t,w=sin(t*1.3+(b.seed||0)*7);qe(q,1,.10*r+.05*w*(1-m)+sin(f*2)*.03*m+v.hd*.5+v.cr*.5,v.ro*.30+w*.16*(1-m),0);qe(q,2,-.14*r-.05*w*(1-m)-v.up*.3,v.ro*.26+sin(t*.7)*.2*(1-m),0);const k=.45*r;qe(q,4,-k+sin(t*2.3)*.10+sin(f*2)*.05*m,0,-.10+sin(t*1.7)*.10);qe(q,5,-k+sin(t*2.0+1)*.10+sin(f*2+1)*.05*m,0,.10+sin(t*1.5+2)*.10);qe(q,6,sin(f*2-1)*.05*m,-v.ro*.30+sin(f)*.07*m,0);qe(q,7,sin(f*2-2)*.06*m,-v.ro*.34+sin(f-1)*.10*m,0)}}};
const qx=(q,b,a)=>{const i=b*4;q[i]=sin(a/2);q[i+1]=q[i+2]=0;q[i+3]=cos(a/2)};
// x first, then z, y last
export const qe=(q,b,x,y,z)=>{const i=b*4,a=sin(x/2),b1=sin(y/2),c=sin(z/2),A=cos(x/2),B=cos(y/2),C=cos(z/2);const w=C*A,X=C*a,Y=c*a,Z=c*A;q[i]=B*X+b1*Z;q[i+1]=B*Y+b1*w;q[i+2]=B*Z-b1*X;q[i+3]=B*w-b1*Y};
export class Beasts{
  constructor(gfx,pack,max=40){this.gx=gfx;this.max=max;this.K={};this.data=new Float32Array(ROW*max*4);this.tex=new T.DataTexture(this.data,ROW,max,T.RGBAFormat,T.FloatType);this.tex.needsUpdate=true;this.W=new Float32Array(NB*12);this.fr=new T.Frustum();this.pm=new T.Matrix4();this.sp=new T.Sphere(new T.Vector3(),1);this.P={};this.free=[...Array(max).keys()].reverse();this.rows=new Map();this.add(pack)}
  // the beasts of one file; a second file may come later
  add(pack){const gfx=this.gx,max=this.max;for(const k in pack.h.K){this.K[k]=pack.h.K[k];const J=this.K[k].J,G=GAIT[k];if(G)G.S=G.legs.map(([b,pr,pw,kn])=>{const q=[0,1,2].map(i=>{const a=J[b+i],c=i<2?J[b+i+1]:G.bip?J[b+3]:[a[0],0,a[2]+.03];return{l:Math.hypot(c[1]-a[1],c[2]-a[2]),r:ang(c[1]-a[1],c[2]-a[2])}});return{b,pr,pw,kn,q,H:J[b],F:G.bip?J[b+3]:[J[b+2][0],0,J[b+2][2]+.03]}});
      const lods=[];for(let q=0;q<4;q++){if(!pack.h[k+(3-q)])continue;const g0=pack.geo(k+(3-q)),mk=()=>{const g=new T.InstancedBufferGeometry();g.index=g0.index;for(const n in g0.attributes)g.setAttribute(n,g0.attributes[n]);return g},at=()=>{const a=new T.InstancedBufferAttribute(new Float32Array(max*4),4);a.setUsage(T.DynamicDrawUsage);return a};const g=mk(),a=at(),b=at();g.setAttribute('iA',a);g.setAttribute('iB',b);g.instanceCount=0;const mm=d=>mat({v:VS,f:d?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:FS,u:{uBones:{value:this.tex},uS:{value:g0.userData.s}},defines:d?{DEPTH:1}:{},side:T.DoubleSide,poly:d?1.5:0});const me=new T.Mesh(g,mm());me.frustumCulled=false;gfx.scene.add(me);const L={g,a,b,me,n:0};
        if(Q.shadow&&q>0){const s=mk(),sa=at();s.setAttribute('iA',sa);s.instanceCount=0;const sm=new T.Mesh(s,mm(1));sm.frustumCulled=false;gfx.shScene.add(sm);L.s={g:s,a:sa,me:sm,n:0}}lods.push(L)}this.P[k]=lods}}
  reset(){this.rows.clear();this.free=[...Array(this.max).keys()].reverse()}
  drop(b){const v=this.rows.get(b);if(v){this.rows.delete(b);this.free.push(v.row)}}
  st(b){let v=this.rows.get(b);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),ph:(b.seed||0)*7,t:(b.seed||0)*9,sp:0,run:0,m:0,air:0,ro:0,pt:0,ya:b.yaw||0,wf:0,jaw:0,up:0,cr:0,hd:0,ws:0,sx:0,seat:{x:0,y:0,z:0,q:[0,0,0,1]},R:new Float32Array(9),bob:0};for(let i=0;i<16;i++)v.q[i*4+3]=1;this.rows.set(b,v)}return v}
  begin(cam){for(const k in this.P)for(const L of this.P[k]){L.n=0;if(L.s)L.s.n=0}this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm);this.c=cam.position}
  // b: {k,x,y,z,yaw,v,vs,air,vy,seed,scale, flap, jaw, look, crouch, rear}; gh(x,z): height of the ground. Works out the pose; returns where the saddle is.
  pose(b,x,y,z,yaw,dt,gh){const v=this.st(b),K=this.K[b.k],J=K.J,G=GAIT[b.k],q=v.q,sc=b.scale||1;v.t+=dt;const fw=b.v/sc,av=Math.abs(fw),dy=Math.atan2(sin(yaw-v.ya),cos(yaw-v.ya));v.ya=yaw;const ease=(k,g,r)=>v[k]+=(g-v[k])*Math.min(1,dt*r);
    ease('ro',dt>0?cl(dy/dt/2.4,-1,1):0,6);ease('sp',fw,10);ease('m',cl(av/1.1,0,1),8);ease('run',cl((av-2.2)/(G.vr-2.2),0,1),5);ease('air',b.air?1:0,b.air?12:16);ease('wf',b.flap||0,12);ease('jaw',b.jaw||0,22);ease('cr',b.crouch||0,14);ease('hd',b.head||0,10);ease('up',b.rear||0,16);ease('ws',b.fl||b.gl?1:b.flap>.3?.45:0,9);const r=v.run,m=v.m,mix=a=>a[0]+(a[1]-a[0])*r,A=mix(G.A),Dd=mix(G.D),air=v.air;
    v.wn=b.k==='chicken';v.ph+=dt*v.sp*Dd/(2*A);const f=v.ph*2*PI,sy=sin(yaw),cy=cos(yaw);
    // the body: with the slope, rocking with the gait
    const hl=(J[0][1]*.55)*sc,gf=gh?gh(x+sy*hl,z+cy*hl):y,gb=gh?gh(x-sy*hl,z-cy*hl):y;const gp=b.air?cl(-(b.vy||0)*.045,-.42,.42):-Math.atan2(gf-gb,2*hl)*.8;ease('pt',gp,b.air?6:10);const gal=G.bip?0:r*m;let pit=v.pt+(G.pit||0)*gal*sin(f+.9)*-1+(b.pitch||0)-v.up*.55;const bob=G.bip?-cos(f*2+.5)*mix(G.bob)*m:(-cos(f*(r>.4?1:2)+.9))*mix(G.bob)*m;const roll=(G.bip?sin(f+.3)*mix(G.roll)*m:sin(f)*mix(G.roll)*m*(1-r))-v.ro*.20*cl(av/7,0,1)+(b.lean||0);const breath=sin(v.t*1.9)*.008*(1-m);
    let hopH=0;if(G.hop){const p=((v.ph%1)+1)%1,k=p<Dd?0:(p-Dd)/(1-Dd);hopH=4*k*(1-k)*mix(G.hop)*m*(1-air);v.cr2=p<Dd?sin(p/Dd*PI)*.20*m:0;pit+=-(k>0?(1-2*k)*.30:0)*r*m}const bx=0,by=J[0][1]+bob+breath-v.cr*.22+v.up*.16+hopH-(v.cr2||0),bz=J[0][2]-v.up*.10;
    const Cp=cos(pit),Sp=sin(pit);
    if(G.move)G.move(this,v,b,q,{r,m,f,dt});else if(G.bip)this.birdHead(v,b,q,{r,m,f,gal});else this.beastHead(v,b,q,{r,m,f,gal});
    // legs
    for(let i=0;i<G.S.length;i++){const L=G.S[i],p0=v.ph+L.pw+(L.pr-L.pw)*(G.bip?0:io(r)),p=((p0%1)+1)%1;let fz,lift=0;if(p<Dd)fz=A-2*A*p/Dd;else{const k=(p-Dd)/(1-Dd);fz=-A+2*A*io(k);lift=sin(k*PI)*mix(G.lift)*(1+.25*sin(k*6.28))}fz=L.F[2]+(fz+A*.06)*m;lift=lift*m+hopH*.72;
      // where the foot is, seen from the yawed but level body
      const wx=x+(cy*L.F[0]+sy*fz)*sc,wz=z+(-sy*L.F[0]+cy*fz)*sc;let fy=(gh&&!b.air?cl((gh(wx,wz)-y)/sc,-.5,.5):0)+L.F[1]+lift;if(air>.01){const T0=G.tuck,k=i%2?1:.72;fy+=(T0[0]*k-fy)*air;fz+=(L.F[2]+(L.kn>0?T0[1]:-T0[1])*(i%2?1:-.6)*1.6-fz)*air}
      // into the pitched body
      const Y=fy-by,Z=fz-bz;let ty=Y*Cp+Z*Sp+J[0][1],tz=-Y*Sp+Z*Cp+J[0][2];
      const[a1,a2,a3]=L.q,Hy=L.H[1],Hz=L.H[2];
      // the last link: its lean follows the step, rolling over the toes at the end of it
      const ph=p<Dd?p/Dd:1,sw=p<Dd?0:sin((p-Dd)/(1-Dd)*PI);let mu=a3.r+(G.bip?(.34*(ph-.42)*m+sw*.75*m):(.55*(ph-.45)*m+sw*(L.kn>0?1.15:.9)*m))*(.6+.4*r)-pit+air*(G.bip?.5:.8);let ay=ty+cos(mu)*a3.l,az=tz+sin(mu)*a3.l;
      let dy2=ay-Hy,dz=az-Hz,l=Math.hypot(dy2,dz),mx=(a1.l+a2.l)*.997;if(l>mx){dy2*=mx/l;dz*=mx/l;l=mx;ay=Hy+dy2;az=Hz+dz}l=Math.max(l,Math.abs(a1.l-a2.l)*1.05+.02);const c=cl((a1.l*a1.l+l*l-a2.l*a2.l)/(2*a1.l*l),-1,1),be=ang(dy2,dz)-L.kn*Math.acos(c);const ky=Hy-cos(be)*a1.l,kz=Hz-sin(be)*a1.l,g2=ang(ay-ky,az-kz),g3=ang(ty-ay,tz-az);
      const r1=be-a1.r,r2=g2-a2.r,r3=g3-a3.r;qx(q,L.b,r1);qx(q,L.b+1,r2-r1);qx(q,L.b+2,r3-r2);if(G.bip)qx(q,L.b+3,-pit*(1-sw)+sw*.55*m+(ph>.72&&p<Dd?-(ph-.72)*.0:0)+air*.55-r3)}
    // the matrices
    qe(q,0,pit,0,roll);this.mats(v,J,K.PAR,x,y,z,yaw,sc,bx,by,bz);
    // the saddle
    const W=this.W,S=K.seat,o=v.seat,lx=S[0]-J[0][0],ly=S[1]-J[0][1],lz=S[2]-J[0][2];o.x=W[3]+W[0]*lx+W[1]*ly+W[2]*lz;o.y=W[7]+W[4]*lx+W[5]*ly+W[6]*lz;o.z=W[11]+W[8]*lx+W[9]*ly+W[10]*lz;o.pit=pit;o.roll=roll;o.yaw=yaw;v.head=v.head||new Float32Array(12);{const h=(G.hi??(G.bip?2:3))*12;v.head.set(W.subarray(h,h+12))}v.x=x;v.y=y;v.z=z;return v}
  // head, neck, tail, arms of the two-legged
  birdHead(v,b,q,{r,m,f}){const t=v.t,chick=b.k!=='trex',nk=b.k==='ostrich'?.45:1;const look=(1-m)*(Math.round(sin(t*.9+b.seed*9)*1.6)*.35),lk=v.lk=(v.lk||0)+((b.look??look)-(v.lk||0))*.18;const nod=chick?sin(f*2+1)*(.20*(1-r)+.10*r)*m*nk:sin(f*2+1)*.05*m;const low=(b.k==='chicken'?.42:chick?.30:.16)*r*m+v.hd;
    qe(q,1,low+nod-v.up*.25+v.air*-.10,lk*.45+v.ro*.20,0);qe(q,2,-low*.85-nod*1.25-v.pt*.5+v.up*.15,lk*.55+v.ro*.22,chick?sin(t*.7+b.seed*5)*.10*(1-m):0);qe(q,3,v.jaw*(chick?.55:.62),0,0);
    if(chick){const fl=v.wf,w=b.fl?sin(b.bp*2*PI):b.gl?.35+.12*sin(t*6):sin(t*(fl>.3?38:9)),o=.10+.10*r*m+fl*1.25+(fl>.05?w*.85*fl:w*.05*r),tw=b.fl?cos(b.bp*2*PI)*.35:0;/* on the wing they stretch out wide, the tips turning with the beat */qe(q,4,tw,-.45*fl,o);qe(q,5,tw,.45*fl,-o);qe(q,6,-.10*r+sin(f*2)*.05*m-fl*.3,sin(f)*.06*m,0);qe(q,7,sin(f*2-.6)*.07*m-.22*r,sin(t*1.3)*.05,0)}
    else{const s=sin(t*5)*.10*(.3+r);qe(q,4,-.25*v.hd+s+v.jaw*.4,0,.10);qe(q,5,-.25*v.hd-s+v.jaw*.4,0,-.10);const sw=sin(f-.5)*.13*m+sin(t*1.1)*.07*(1-m)-v.ro*.22;qe(q,6,.03*sin(f*2)*m-v.hd*.10,sw,0);qe(q,7,.04*sin(f*2-.7)*m,sw*1.4,0)}}
  beastHead(v,b,q,{r,m,f}){const t=v.t,lk=(1-m)*sin(t*.55+b.seed*9)*.28,nod=sin(f*(r>.4?1:2)+1.2)*(.07+.05*r)*m,idle=(1-m)*Math.max(0,sin(t*.43+b.seed*20)-.6)*.9;qe(q,1,.10*r*m+nod+idle*.5+v.hd*.5-v.up*.2,lk*.5+v.ro*.20,0);qe(q,2,0,0,0);qe(q,3,-.02*r+nod*.5+idle*.5+v.hd*.5-v.up*.15,lk*.5+v.ro*.22,0)}
  mats(v,J,P,x,y,z,yaw,sc,bx,by,bz){const W=this.W,q=v.q,D=this.data,cy=cos(yaw)*sc,sy=sin(yaw)*sc;let o=v.row*ROW*4;
    for(let b=0;b<NB;b++){const i=b*4,X=q[i],Y=q[i+1],Z=q[i+2],w=q[i+3],a=1-2*(Y*Y+Z*Z),e=2*(X*Y-Z*w),f=2*(X*Z+Y*w),g=2*(X*Y+Z*w),h=1-2*(X*X+Z*Z),k=2*(Y*Z-X*w),l=2*(X*Z-Y*w),m=2*(Y*Z+X*w),n=1-2*(X*X+Y*Y),p=P[b],t=b*12,jx=J[b][0],jy=J[b][1],jz=J[b][2];let A,B,C,d,E,F,GG,H,I,tx,ty,tz;
      if(p<0){A=cy;B=0;C=sy;d=0;E=sc;F=0;GG=-sy;H=0;I=cy;tx=x+cy*bx+sy*bz;ty=y+by*sc;tz=z-sy*bx+cy*bz}else{const u=p*12;A=W[u];B=W[u+1];C=W[u+2];d=W[u+4];E=W[u+5];F=W[u+6];GG=W[u+8];H=W[u+9];I=W[u+10];const lx=jx-J[p][0],ly=jy-J[p][1],lz=jz-J[p][2];tx=W[u+3]+A*lx+B*ly+C*lz;ty=W[u+7]+d*lx+E*ly+F*lz;tz=W[u+11]+GG*lx+H*ly+I*lz}
      let r0=A*a+B*g+C*l,r1=A*e+B*h+C*m,r2=A*f+B*k+C*n,r3=d*a+E*g+F*l,r4=d*e+E*h+F*m,r5=d*f+E*k+F*n,r6=GG*a+H*g+I*l,r7=GG*e+H*h+I*m,r8=GG*f+H*k+I*n;if(v.ws>.01&&v.wn&&(b===4||b===5)){const p=1+v.ws*1.25,o=1+v.ws*.75;r1*=p;r4*=p;r7*=p;r2*=o;r5*=o;r8*=o}
      W[t]=r0;W[t+1]=r1;W[t+2]=r2;W[t+3]=tx;W[t+4]=r3;W[t+5]=r4;W[t+6]=r5;W[t+7]=ty;W[t+8]=r6;W[t+9]=r7;W[t+10]=r8;W[t+11]=tz;
      D[o]=r0;D[o+1]=r1;D[o+2]=r2;D[o+3]=tx-(r0*jx+r1*jy+r2*jz);D[o+4]=r3;D[o+5]=r4;D[o+6]=r5;D[o+7]=ty-(r3*jx+r4*jy+r5*jz);D[o+8]=r6;D[o+9]=r7;D[o+10]=r8;D[o+11]=tz-(r6*jx+r7*jy+r8*jz);o+=12}}
  // team: the rider's colour (16: nobody's)
  put(b,team,coat,flash=0,sh=true){const v=this.rows.get(b),sc=b.scale||1,d=Math.hypot(v.x-this.c.x,v.y+1-this.c.y,v.z-this.c.z)/sc/Q.lod,P=this.P[b.k],q=Math.min(P.length-1,d<7?0:d<19?1:d<46?2:3);this.sp.center.set(v.x,v.y+1.3*sc,v.z);this.sp.radius=3.1*sc;if(this.fr.intersectsSphere(this.sp)){const L=P[q],i=L.n++*4,A=L.a.array,B=L.b.array;A[i]=v.row;A[i+1]=team;A[i+2]=flash;A[i+3]=b.seed||0;B[i]=coat[0];B[i+1]=coat[1];B[i+2]=coat[2];B[i+3]=v.run}if(sh){const S=P[Math.min(P.length-1,Math.max(1,q))].s;if(S){const i=S.n++*4;S.a.array[i]=v.row;S.a.array[i+1]=team}}}
  end(){const up=(a,n)=>{a.clearUpdateRanges();a.addUpdateRange(0,n*4);a.needsUpdate=true};for(const k in this.P)for(const L of this.P[k]){L.g.instanceCount=L.n;L.me.visible=L.n>0;if(L.n){up(L.a,L.n);up(L.b,L.n)}if(L.s){L.s.g.instanceCount=L.s.n;L.s.me.visible=L.s.n>0;if(L.s.n)up(L.s.a,L.s.n)}}this.tex.needsUpdate=true}
}
