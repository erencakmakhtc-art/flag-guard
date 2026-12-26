// Absurd Arena drawn with Capture the Flag's renderer. The fight itself (rigs, blows, timing) is Absurd Arena's own and is only read here.
import * as THREE from 'three';
import {U,Q,TIERS,Pack,Gfx,sky,setSky,mat,VH,HEAD,LIT,OUT,PBR} from '../../bayrak-kapma/src/gfx.js';import {textures,emblems} from '../../bayrak-kapma/src/tex.js';import {World} from '../../bayrak-kapma/src/world.js';import {Fx} from '../../bayrak-kapma/src/fx.js';import * as Zip from '../../bayrak-kapma/src/zip.js';import * as W from './arena.js';
const T=THREE,R=Math.random,rr=(a,b)=>a+(b-a)*R(),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
let gfx,world,fx,men,gears,ren,scene,cam,pack,last=0,blob=null,HEMI,sun;
const col=h=>new T.Color(h);
// each kind: cloth, armour, sides. Foes wear reds and dark colours, the knight and his friends blue
const LOOKS={hero:[0x2f6fe4,0xffffff,0],ally1:[0x4f9dff,0xf4f7ff,0],ally2:[0x3f8cf0,0xe8ecf4,0],ally3:[0x2a5ad0,0xfff0c8,0],
  soldier:[0xc4231c,0xb0b2b8,1],brute:[0x8a2a12,0x8a7a6a,1],ninja:[0x2a2430,0x606068,1],reaper:[0x22301f,0x505850,1],captain:[0xb01208,0x6a6670,1],
  pike:[0xd0691a,0xc0c4cc,1],bulwark:[0x7a1220,0x7a808c,1],twin:[0xc89a28,0x8a5048,1],headsman:[0x6a0f12,0x6a6058,1],herald:[0xc81a12,0xd8b878,1],ronin:[0x7a1230,0x4a4e68,1],duelist:[0x6a1238,0x7a6070,1],berserker:[0xa03a18,0x8a7060,1],crusher:[0x8a8078,0xd0d4dc,1],hoplite:[0xc02418,0xe8b868,1],warden:[0xe0d4c0,0xf0f2f8,1]};
const BONES=['Hips','Spine','Spine2','Head','LeftArm','LeftForeArm','LeftHand','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'];
const NB=16,ROW=48,MAX=96,GR=[-.80,1.447,-.01];
const SV=`uniform highp sampler2D uBones;in vec4 aC,aE,aB;in vec2 aU;in vec4 iA,iB,iC;
mat4 bm(float b,float r){int x=int(b)*3,y=int(r);vec4 a=texelFetch(uBones,ivec2(x,y),0),c=texelFetch(uBones,ivec2(x+1,y),0),d=texelFetch(uBones,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
`;
class Men{ // instanced fighters: bones come straight from the game's own skeletons
  constructor(){this.data=new Float32Array(ROW*4*MAX);this.tex=new T.DataTexture(this.data,ROW,MAX,T.RGBAFormat,T.FloatType);this.tex.needsUpdate=true;const u={uBones:{value:this.tex}};this.J=pack.h.J;
    const vs=VH+SV+`uniform float uS;out vec3 vP,vN;out vec4 vC,vE;out vec2 vU;flat out vec4 vI,vK;flat out vec3 vA;void main(){vec3 p=position*uS;mat4 A=bm(aB.x,iA.x);vec3 w=(A*vec4(p,1.)).xyz,n=mat3(A)*normal;if(aB.z<254.){mat4 B=bm(aB.y,iA.x);float k=aB.z/255.;w=mix((B*vec4(p,1.)).xyz,w,k);n=mix(mat3(B)*normal,n,k);}
#ifdef DEPTH
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#else
vP=w;vN=n;vC=aC;vE=aE;vU=aU/4096.;vI=iA;vK=iB;vA=iC.rgb;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#endif
}`;
    const fs=HEAD+LIT+OUT+PBR+`uniform sampler2D uEmb;in vec3 vP,vN;in vec4 vC,vE;in vec2 vU;flat in vec4 vI,vK;flat in vec3 vA;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb;float met=vE.x,ro=vE.y,ao=vC.a;float t=vI.y;
if(vE.w>.5){vec4 e=texture(uEmb,vec2((vU.x+t)*.5,vU.y));a=mix(vK.rgb,e.rgb*e.rgb,e.a);ro=.5;}else if(vE.z>.5)a*=vK.rgb;
if(met>.5&&!(a.r>a.b*1.9)){float q=floor(vK.w/65536.),g=floor((vK.w-q*65536.)/256.),b=vK.w-q*65536.-g*256.;vec3 m=vec3(q,g,b)/255.;a*=m*m;}
float g=texture(uNoise,vU*2.+vN.xy*.35).b;a*=mix(.86,1.1,g*.7+vI.w*.3);
#ifdef HQ
a=mix(a,vec3(.16,.12,.08),.45*smoothstep(.55,.05,vC.a)*step(.01,vC.a)*.5);
#endif
a=mix(a,vec3(.75,.8,.88),uSnow*.5*smoothstep(.4,.9,n.y));ro=mix(ro,ro*.55,uWet);
float sh=shadow(vP,n)*cloudSh(vP);vec3 c=shade(a,met,ro,mix(.18,1.,ao),n,vP,sh);float rim=1.-sat(dot(n,normalize(uCam-vP)));
if(vC.b>.98&&vC.g>.9&&vC.r<.85&&met<.1&&vE.y<.25)c=vI.y>.5?vec3(6.,1.1,.25):vec3(1.,2.4,6.);
c+=vA*(.35+.65*pow(rim,1.5));
#ifdef HQ
c+=(vI.y>.5?vec3(.55,.05,.03):vec3(.06,.2,.7))*pow(rim,4.)*.35*ao;
#endif
emit(fogged(c,vP),1.);}`;
    const mk=d=>mat({v:vs,f:d?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:fs,u,defines:d?{DEPTH:1}:{},side:T.DoubleSide,poly:d?1.5:0});this.L={};
    for(const k in LOOKS){this.L[k]=[2,1,0].map((lv,q)=>{const iA=new T.InstancedBufferAttribute(new Float32Array(32*4),4),iB=new T.InstancedBufferAttribute(new Float32Array(32*4),4),iC=new T.InstancedBufferAttribute(new Float32Array(32*4),4);for(const a of[iA,iB,iC])a.setUsage(T.DynamicDrawUsage);
      const lay=(n,d,sc)=>{const g0=pack.geo(k+n),g=new T.InstancedBufferGeometry();g.index=g0.index;for(const a in g0.attributes)g.setAttribute(a,g0.attributes[a]);if(!g0.attributes.aU){g.setAttribute('aU',new T.BufferAttribute(new Int16Array(g0.attributes.position.count*2),2))}g.setAttribute('iA',iA);g.setAttribute('iB',iB);g.setAttribute('iC',iC);g.instanceCount=0;const m=mk(d);m.uniforms.uS={value:g0.userData.s};const me=new T.Mesh(g,m);me.frustumCulled=false;me.visible=false;me.matrixAutoUpdate=false;sc.add(me);return me};
      return{iA,iB,iC,me:lay(lv,false,scene),sm:Q.shadow?lay(q<1?1:0,true,gfx.shScene):null,n:0}})}
    this.fr=new T.Frustum();this.pm=new T.Matrix4();this.sp=new T.Sphere(V(),1);this.m=new T.Matrix4();this.b=new Float32Array(12)}
  // bind pose of the game's skeleton against the soldiers' own
  rest(root){if(this.RI)return;const J=this.J;this.RI=[];this.LL=[];const g=n=>root.getObjectByName('mixamorig'+n),p=n=>g(n).getWorldPosition(V());const P=BONES.map(p);const aff=(A,B,sx,sy,sz,shy=0)=>new T.Matrix4().set(sx,0,0,B.x-A[0]*sx,0,sy,0,B.y-A[1]*sy,0,shy,sz,B.z-A[2]*sz-A[1]*shy,0,0,0,1);
    const len=(a,b)=>P[a].distanceTo(P[b]),jl=(a,b)=>Math.hypot(J[a][0]-J[b][0],J[a][1]-J[b][1],J[a][2]-J[b][2]);
    const y0=P[10].y+.05,y1=P[4].y,sy=(y1-y0)/(J[4][1]-.98),zt=P[4].z+.01,tor=aff([0,.98,0],V(0,y0,P[0].z),1,sy,1,zt/(J[4][1]-.98));
    const arm=(a,b)=>{const s=len(a,b)/jl(a,b);return aff(J[a],P[a],s,1,1)},leg=(a,b)=>{const s=(P[a].y-P[b].y)/(J[a][1]-J[b][1]);return aff(J[a],P[a],1,s,1)},foot=(b)=>aff([J[b][0],0,J[b][2]],V(P[b].x,.002,P[b].z),1,P[b].y/.10,1.05);
    const hand=(a,f)=>aff(J[a],P[a],1,1,1);
    this.LL=[tor,tor,tor,aff(J[3],V(P[3].x,P[3].y-.012,P[3].z+.03),.97,.97,.97),arm(4,5),arm(5,6),hand(6),arm(7,8),arm(8,9),hand(9),leg(10,11),leg(11,12),foot(12),leg(13,14),leg(14,15),foot(15)];
    BONES.forEach((n,i)=>{this.RI[i]=g(n).matrixWorld.clone().invert().multiply(this.LL[i])})}
  bones(Rg){return Rg.bk||(Rg.bk=BONES.map(n=>Rg.root.getObjectByName('mixamorig'+n)))}
  begin(){for(const k in this.L)for(const l of this.L[k])l.n=0;this.row=0;cam.updateMatrixWorld();this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.pm)}
  hand(out,w,side,off,s){const e=w.matrixWorld.elements,n=(i)=>{const l=Math.hypot(e[i],e[i+1],e[i+2])||1;return[e[i]/l,e[i+1]/l,e[i+2]/l]},X=n(0),Y=n(4),Z=n(8),O=[e[12]+Y[0]*off,e[13]+Y[1]*off,e[14]+Y[2]*off];let a,b,c;if(side<0){a=[-X[0],-X[1],-X[2]];b=Z;c=Y}else if(side>1){a=X;b=Z;c=[-Y[0],-Y[1],-Y[2]]}else{a=X;b=[-Z[0],-Z[1],-Z[2]];c=Y}
    const g=[side<0?GR[0]:-GR[0],GR[1],GR[2]];for(let i=0;i<3;i++){out[i*4]=a[i]*s;out[i*4+1]=b[i]*s;out[i*4+2]=c[i]*s;out[i*4+3]=O[i]-s*(a[i]*g[0]+b[i]*g[1]+c[i]*g[2])}}
  put(F,k,yo){const Rg=F.R,s=Rg.k||1,x=F.g.position.x,y=F.g.position.y,z=F.g.position.z;this.sp.center.set(x,y+1.1*s,z);this.sp.radius=2.2*s;const see=this.fr.intersectsSphere(this.sp),d=Math.hypot(x-cam.position.x,z-cam.position.z)/s/Q.lod;if(!see&&(d>22||!Q.shadow))return;const L0=this.L[k]||this.L.soldier;let q=F.isPlayer&&Q.level?0:d<(Q.level>1?8:6)?0:d<24?1:2;if(!Q.level&&q<1)q=1;const L=L0[q];if(L.n>=32||this.row>=MAX)return;
    const B=this.bones(Rg),D=this.data,row=this.row++,m=this.m;let o=row*ROW*4;const w=F.isPlayer?Rg.weapons[F.arm]:Rg.weapons[0],off=Rg.bits.off;
    for(let i=0;i<NB;i++){if(i===9&&w){this.hand(this.b,w,-1,w.userData.kind==='sword'||w.userData.kind==='blade'?.1*s:0,s);D.set(this.b,o)}else if(i===6&&off){this.hand(this.b,off,Rg.offRev?2:1,0,s);D.set(this.b,o)}else{const e=m.multiplyMatrices(B[i].matrixWorld,this.RI[i]).elements;D[o]=e[0];D[o+1]=e[4];D[o+2]=e[8];D[o+3]=e[12];D[o+4]=e[1];D[o+5]=e[5];D[o+6]=e[9];D[o+7]=e[13];D[o+8]=e[2];D[o+9]=e[6];D[o+10]=e[10];D[o+11]=e[14]}if(yo){D[o+7]-=yo}o+=12}
    const lk=LOOKS[k]||LOOKS.soldier,c=lk.c||(lk.c=col(lk[0])),i=L.n++*4,A=L.iA.array,C=L.iB.array,E=L.iC.array;F.sd=F.sd??R();A[i]=row;A[i+1]=lk[2];A[i+2]=0;A[i+3]=F.sd;C[i]=c.r;C[i+1]=c.g;C[i+2]=c.b;C[i+3]=lk[1];const em=Rg.mat.emissive,g=(Rg.mat.emissiveIntensity??1)*1.5;let gl=Rg.glowT>0?.5:0;E[i]=em.r*g+gl;E[i+1]=em.g*g+gl*.6;E[i+2]=em.b*g+gl*.15;if(blob)blob.put(x,z,s,y)}
  end(){for(const k in this.L)for(const l of this.L[k]){const n=l.n;l.me.geometry.instanceCount=n;l.me.visible=n>0;if(l.sm){l.sm.geometry.instanceCount=n;l.sm.visible=n>0}if(n)for(const a of[l.iA,l.iB,l.iC]){a.clearUpdateRanges();a.addUpdateRange(0,n*4);a.needsUpdate=true}}this.tex.needsUpdate=true}
}
// weapons and shields: plain objects in the game's scene, gathered into one draw per kind
const REGI=new Set();
export class Gear extends THREE.Group{constructor(k,tm=1){super();this.gk=k;this.tm=tm;REGI.add(new WeakRef(this))}copy(s,r){super.copy(s,r);this.gk=s.gk;this.tm=s.tm;return this}}
class Gears{constructor(){const vs=VH+`in vec4 aC,aE,i0,i1,i2;in vec2 aU,iT;uniform float uS;out vec3 vP,vN;out vec4 vC,vE;out vec2 vU;flat out vec2 vI;void main(){vec4 q=vec4(position*uS,1.);vec3 w=vec3(dot(i0,q),dot(i1,q),dot(i2,q));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
#ifndef DEPTH
vP=w;vN=normalize(vec3(dot(i0.xyz,normal),dot(i1.xyz,normal),dot(i2.xyz,normal)));vC=aC;vE=aE;vU=aU/4096.;vI=iT;
#endif
}`,fs=HEAD+LIT+OUT+PBR+`uniform vec3 uTeam[2];uniform sampler2D uEmb;in vec3 vP,vN;in vec4 vC,vE;in vec2 vU;flat in vec2 vI;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb;float ro=vE.y;int t=int(vI.x+.5);if(vE.w>.5){vec4 e=texture(uEmb,vec2((vU.x+float(t))*.5,vU.y));a=mix(uTeam[t],e.rgb*e.rgb,e.a);ro=.5;}else if(vE.z>.5)a*=uTeam[t];
float g=texture(uNoise,vP.xy*.7+vP.z).b;a*=mix(.9,1.08,g);a=mix(a,vec3(.75,.8,.88),uSnow*.35*smoothstep(.5,.95,n.y));ro=mix(ro,ro*.55,uWet);float sh=shadow(vP,n)*cloudSh(vP);vec3 c=shade(a,vE.x,ro,mix(.25,1.,vC.a),n,vP,sh);float rim=1.-sat(dot(n,normalize(uCam-vP)));c+=(t==1?vec3(.9,.08,.04):vec3(.08,.3,1.))*pow(rim,3.)*.35*vE.x;emit(fogged(c,vP),1.);}`;this.K={};
    for(const n in pack.h)if(n.startsWith('g_')){const g0=pack.geo(n),buf=new T.InstancedInterleavedBuffer(new Float32Array(48*16),16,1);buf.setUsage(T.DynamicDrawUsage);const lay=(d,sc)=>{const g=new T.InstancedBufferGeometry();g.index=g0.index;for(const a in g0.attributes)g.setAttribute(a,g0.attributes[a]);if(!g0.attributes.aU)g.setAttribute('aU',new T.BufferAttribute(new Int16Array(g0.attributes.position.count*2),2));[['i0',4,0],['i1',4,4],['i2',4,8],['iT',2,12]].forEach(([a,k,o])=>g.setAttribute(a,new T.InterleavedBufferAttribute(buf,k,o)));g.instanceCount=0;const m=mat({v:vs,f:d?`precision highp float;out vec4 o;void main(){o=vec4(1.);}`:fs,defines:d?{DEPTH:1}:{},side:T.DoubleSide,poly:d?1.5:0,u:{uS:{value:g0.userData.s}}}),me=new T.Mesh(g,m);me.frustumCulled=false;me.visible=false;me.matrixAutoUpdate=false;sc.add(me);return me};this.K[n.slice(2)]={buf,me:lay(false,scene),sm:Q.shadow?lay(true,gfx.shScene):null,n:0}}}
  run(){for(const k in this.K)this.K[k].n=0;for(const r of REGI){const o=r.deref();if(!o){REGI.delete(r);continue}const K=this.K[o.gk];if(!K||!o.visible)continue;let p=o.parent,ok=true;while(p&&p!==scene){if(!p.visible){ok=false;break}p=p.parent}if(!ok||!p||K.n>=48)continue;const e=o.matrixWorld.elements,a=K.buf.array,i=K.n++*16;for(let r=0;r<3;r++)for(let c=0;c<4;c++)a[i+r*4+c]=e[c*4+r];a[i+7]-=o.sink||0;a[i+12]=o.tm}
    for(const k in this.K){const K=this.K[k],n=K.n;K.me.geometry.instanceCount=n;K.me.visible=n>0;if(K.sm){K.sm.geometry.instanceCount=n;K.sm.visible=n>0}if(n){K.buf.clearUpdateRanges();K.buf.addUpdateRange(0,n*16);K.buf.needsUpdate=true}}}
}
class Shade{constructor(){const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(12),3));g.setIndex([0,2,1,0,3,2]);this.a=new T.InstancedBufferAttribute(new Float32Array(96*4),4);this.a.setUsage(T.DynamicDrawUsage);g.setAttribute('iA',this.a);g.instanceCount=0;const m=mat({transparent:true,depthWrite:false,v:VH+`in vec4 iA;out vec2 vU;out float vK;void main(){vU=position.xz;vK=iA.w;gl_Position=projectionMatrix*viewMatrix*vec4(iA.x+position.x*iA.z-uSun.x*.25,.025,iA.y+position.z*iA.z-uSun.z*.25,1.);gl_Position.z-=.0008*gl_Position.w;}`,f:`precision highp float;in vec2 vU;in float vK;out vec4 oC;void main(){float d=length(vU);oC=vec4(.03,.025,.03,smoothstep(1.,.15,d)*.62*vK);}`});this.g=g;const me=new T.Mesh(g,m);me.frustumCulled=false;me.renderOrder=61;me.matrixAutoUpdate=false;scene.add(me);this.n=0}
  put(x,z,s,y){if(this.n>=96)return;const i=this.n++*4,a=this.a.array;a[i]=x;a[i+1]=z;a[i+2]=.72*s;a[i+3]=Math.max(.15,1-y*.35)}end(){this.g.instanceCount=this.n;this.a.needsUpdate=true;this.n=0}}
export const SKY={arena:'morning',forest:'day',peak:'snow',dunes:'sunset',harbor:'night',capital:'storm'};
export const BK={U,Q,
  tier(o){let t=+(o.q??-1);if(!(t>=0&&t<3))t=o.touch||o.low?0:/apple|nvidia|geforce|rtx|gtx|radeon (rx|pro)|arc/i.test(o.s||'')?2:1;Object.assign(Q,TIERS[t],{level:t});return Q},
  async load(o){ren=o.renderer;scene=o.scene;cam=o.camera;this.o=o;const base=o.base||'bayrak-gorunum/',cb='bayrak-kapma/',v=o.v||'';const F=[base+'data/fighters.z',cb+'data/world.z',cb+'data/tex.jpg',cb+'data/noise.png',cb+'data/leaf.png'],got=F.map(()=>0),tot=2.5e6;
    const get=async(u,i)=>{for(let k=0;;k++)try{const r=await fetch(u+v);if(!r.ok)throw Error(u+' '+r.status);const b=new Uint8Array(await r.arrayBuffer());got[i]=b.length;o.progress?.(got.reduce((a,b)=>a+b)/tot);return b}catch(e){if(k>3)throw e;await new Promise(r=>setTimeout(r,500*2**k))}};
    const B=await Promise.all(F.map(get)),[pf,pw]=await Promise.all([Zip.mesh(B[0].buffer),Zip.mesh(B[1].buffer)]);const img=async n=>{const i=F.findIndex(f=>f.endsWith(n)),url=URL.createObjectURL(new Blob([B[i]],{type:n.endsWith('jpg')?'image/jpeg':'image/png'})),m=new Image();m.src=url;await m.decode();const c=document.createElement('canvas');c.width=m.naturalWidth;c.height=m.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0);URL.revokeObjectURL(url);return x.getImageData(0,0,c.width,c.height)};
    gfx=this.gfx=new Gfx(null,{shR:30,nul:true});gfx.r=ren;gfx.scene=scene;gfx.cam=cam;gfx.vmScene.visible=false;await textures(img,(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c});
    U.uTeam.value[0].set(0x2f6fe4);U.uTeam.value[1].set(0xc4231c);emblems(0,3);pack=new Pack(pf);scene.add(sky());world=this.world=new World(gfx,new Pack(pw));world.setFlags(W.FLAGS.map(f=>({owner:f.own,h:.75,taker:-1})));men=this.men=new Men();gears=this.gears=new Gears();if(!pack.h.arrow)pack.h.arrow=pack.h.g_arrow;fx=this.fx=new Fx(gfx,pack);if(!Q.shadow)blob=new Shade();setSky('morning');this.cur='morning';this.size();last=performance.now()},
  size(){const c=ren.domElement;gfx.rtSize(c.width,c.height)},
  lights(h,s){HEMI=h;sun=s;this.relight()},
  // the few plain materials left (gates of light, spells, pick-ups) are lit by the same sky
  relight(){if(!HEMI)return;const k=c=>Math.max(c.r,c.g,c.b,.001),set=(l,p,c,m)=>{const q=k(c);l[p].copy(c).multiplyScalar(1/q);return q*m};sun.intensity=set(sun,'color',U.uSunC.value,Math.PI);const a=k(U.uSkyA.value);HEMI.color.copy(U.uSkyA.value).multiplyScalar(1/a);HEMI.groundColor.copy(U.uGndA.value).multiplyScalar(1/a);HEMI.intensity=a*Math.PI;sun.position.copy(U.uSun.value).multiplyScalar(60);if(scene.fog)scene.fog.color.copy(U.uHor.value);ren.toneMappingExposure=U.uExp.value*1.1},
  land(id,slow){const s=SKY[id]||'day';if(slow&&s!==this.cur){this.sk={a:this.cur,b:s,t:0};this.cur=s}else{this.sk=null;setSky(s);this.cur=s;this.relight()}},
  strip(o){const n={...o};for(const k of['plume','horns','crest','cape','mantle','tabard','banner','skirt','flag','sash','scarf','band','armor'])delete n[k];return n},
  kind(F){return F.isPlayer?'hero':F.ally||F.ally3?'ally'+((F.slot|0)+1):F.kind||F.preK||F.lookK||'soldier'},
  draw(list,view,dt0){const now=performance.now(),dt=dt0??Math.min(.05,(now-last)/1000);last=now;U.uT.value+=dt;if(this.sk){this.sk.t=Math.min(1,this.sk.t+dt/2.8);const e=this.sk.t;setSky(this.sk.a,this.sk.b,e*e*(3-2*e));this.relight();if(e>=1)this.sk=null}
    const c0=cam;cam=view||cam;gfx.cam=cam;scene.updateMatrixWorld();men.begin();let P=null;const push=world.push;let pi=0;for(const F of list){if(!F||!F.g||!F.g.visible||F.g.parent!==scene)continue;if(F.isPlayer)P=F;men.put(F,this.kind(F),F.sink?F.sink*F.sink*1.1:0);if(pi<6&&Math.hypot(F.g.position.x-cam.position.x,F.g.position.z-cam.position.z)<14)push[pi++].set(F.g.position.x,F.g.position.z,.75*(F.R.k||1),.9)}for(;pi<6;pi++)push[pi].w=0;men.end();gears.run();blob?.end();
    const f=(P||{g:{position:cam.position}}).g.position,foc=this.foc=this.foc||V();foc.set(f.x*.6,0,f.z*.6);this.air(dt);world.grassUpdateK=0;world.update(cam,dt,foc);fx.update(dt,cam);const ac=ren.autoClear;ren.autoClear=false;scene.matrixWorldAutoUpdate=false;gfx.render(foc);scene.matrixWorldAutoUpdate=true;ren.autoClear=ac;cam=c0;gfx.cam=cam},
  air(dt){for(const f of W.FIRES){const d=Math.hypot(f.x-cam.position.x,f.z-cam.position.z);if(d<60&&R()<dt*(Q.level?22:12))fx.add(f.x+(R()-.5)*.4,f.y+1.15,f.z+(R()-.5)*.4,{ty:4,vy:1.6+R(),s:.34,s1:.12,T:.55+R()*.4,c:[1,1,1],w:1});if(d<40&&R()<dt*2)fx.add(f.x,f.y+1.5,f.z,{ty:1,vx:R()-.5,vy:1.5+R(),vz:R()-.5,g:-.6,s:.010,T:1.4,c:[2.4,1.1,.3],len:.05})}
    const q=cam.position;if(U.uWet.value>.4){this.dr=Math.min(12,(this.dr||0)+dt*(Q.level?300:110));for(;this.dr>=1;this.dr--){const a=R()*6.28,r=1.5+R()*12;fx.add(q.x+Math.sin(a)*r,q.y+5,q.z+Math.cos(a)*r,{ty:1,vx:2,vy:-24,vz:1.4,s:.010,s1:.010,T:.3,c:[.42,.5,.6],len:.045})}}
    if(U.uSnow.value>.4){this.sn=Math.min(8,(this.sn||0)+dt*(Q.level?70:26));for(;this.sn>=1;this.sn--){const a=R()*6.28,r=1.5+R()*11;fx.add(q.x+Math.sin(a)*r,q.y+4,q.z+Math.cos(a)*r,{ty:3,vx:.7*(R()-.3),vy:-1.5-R(),vz:.5*(R()-.5),s:.018,s1:.018,T:3,c:[1.6,1.7,1.9],a:.9,w:2})}}},
  // effects, in Capture the Flag's own particles
  _c(h){const c=this.cc=this.cc||{};return c[h]||(c[h]=col(h).toArray())},
  dust(x,y,z,n,s,v=1){const sn=U.uSnow.value,c=sn>.5?[.9,.94,1]:[.62,.50,.36],m=Q.level?n:Math.ceil(n*.5);for(let i=0;i<m;i++){const a=R()*6.28,q=rr(.3,1)*v;fx.add(x,y+.1,z,{vx:Math.sin(a)*q,vy:rr(.2,.7)*Math.min(1.6,v*.6),vz:Math.cos(a)*q,k:2.6,s:.16*s,s1:rr(.45,.85)*s,T:rr(.45,.95),c,a:.36,w:rr(-1,1)})}},
  burst(p,h,n,sp,up,size,grav){if(h===-1){this.dust(p.x,p.y,p.z,Math.min(12,Math.ceil(n*.45)),.55*size,sp*.55);if(n>=14&&p.y<.4)fx.ring(p.x,p.z,.45*sp,.45,[.9,.7,.45],.5,.6);return}const c=this._c(h),k=Math.max(...c);
    if(h===0x8a1010){fx.chips(p.x,p.y,p.z,Math.min(6,n),[.30,.05,.03],.7);return}
    const m=Math.max(1,Math.round(n*(Q.level?.8:.5)));if(grav<0){for(let i=0;i<m;i++)fx.add(p.x+rr(-.06,.06),p.y,p.z+rr(-.06,.06),{ty:c[2]>c[0]?2:4,vx:rr(-.3,.3)*sp,vy:rr(.4,1.4)*Math.max(.6,sp),vz:rr(-.3,.3)*sp,g:-1,s:.15*size,s1:.05*size,T:rr(.3,.6),c:c[2]>c[0]?[c[0]*1.2+.1,c[1]*1.2+.2,c[2]*1.6+.3]:[1,1,1],w:1});return}
    const e=2.2/Math.max(.35,k),g=[c[0]*e+.15,c[1]*e+.15,c[2]*e+.15];for(let i=0;i<m;i++){const a=R()*6.28,q=sp*rr(.35,1);fx.add(p.x,p.y,p.z,{ty:1,vx:Math.sin(a)*q*.8,vy:q*(rr(-.4,1)+up)*.7,vz:Math.cos(a)*q*.8,g:Math.min(14,grav),k:.8,s:.016*size,s1:.004,T:rr(.22,.55),c:g,len:.05})}},
  sparks(p,d,n,sp,size,spread){const m=Math.max(1,Math.round(n*(Q.level?.9:.55)));for(let i=0;i<m;i++){const q=sp*rr(.4,1.15);fx.add(p.x,p.y,p.z,{ty:1,vx:(d.x+rr(-spread,spread))*q,vy:(d.y+rr(-spread,spread)+.25)*q,vz:(d.z+rr(-spread,spread))*q,g:14,k:.7,s:.010*size,s1:.003,T:rr(.16,.42),c:[3.4,2.1,.8],len:.045})}},
  puff(x,z,n,k){this.dust(x,.06,z,n,.62*k,.45*k)},
  flash(p,s,h){const c=this._c(h),e=1.9/Math.max(.3,Math.max(...c));fx.add(p.x,p.y,p.z,{ty:2,s:.42*s,s1:.75*s,T:.13,c:[c[0]*e+.5,c[1]*e+.45,c[2]*e+.35]})},
  mote(p,v,h,life,s,up,sw){const c=this._c(h),e=1.7/Math.max(.3,Math.max(...c));fx.add(p.x,p.y,p.z,{ty:2,vx:v.x,vy:v.y,vz:v.z,g:-up*.9,k:1.6,s:.13*s,s1:.05*s,T:life,c:[c[0]*e+.08,c[1]*e+.08,c[2]*e+.08]})},
  ring(p,h,n,sp){const c=this._c(h),e=1.5/Math.max(.3,Math.max(...c));fx.ring(p.x,p.z,sp*.62,.6,[c[0]*e+.1,c[1]*e+.1,c[2]*e+.1],.35,1)},
  // a plate cracks: a few chips of steel fly, the man stays whole
  chip(p,big,d){fx.chips(p.x,p.y,p.z,big?7:3,[.42,.44,.48],.8);if(big)fx.chips(p.x,p.y,p.z,3,[.30,.19,.10],.7)},
  fall(F){const p=F.g.position,s=F.R.k||1;this.dust(p.x,.05,p.z,9,.8*s,1.3);for(let i=0;i<8;i++)fx.add(p.x+rr(-.5,.5)*s,.15,p.z+rr(-.5,.5)*s,{ty:2,vy:rr(.5,1.5),g:-.4,s:.05,s1:.02,T:rr(.6,1.1),c:F.isPlayer||F.ally?[.4,.9,2.2]:[1.8,.9,.3]})},
  confetti(p){for(const c of[[.16,.42,1.4],[1.3,.2,.12]])fx.confetti(p.x,p.y+.6,p.z,c);fx.boom(p.x,0,p.z,2.6)},
  Gear,has:k=>!!(pack&&pack.h['g_'+k]),lens:{}};
