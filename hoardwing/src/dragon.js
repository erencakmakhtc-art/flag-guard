// The dragon on screen: mesh, scales, and a skeleton posed by code (no clips). See rig.js for the bones.
import * as T from 'three';import {unzlibSync} from 'fflate';import {BONES,J,NB} from './rig.js';import {mat,cast,lin,U} from './core.js';import {smooth,sat,mix,clamp} from './noise.js';
export const LOOK={ // back, flank, belly, horn, wing root, wing tip, glow, eye
 ember:['#8f1a12','#d8401c','#f3b765','#f2dcb0','#e2481a','#5d0e18','#ff7a1e','#ffd23c'],
 rime:['#2f6fb0','#9fd4ee','#f3fbff','#dff3ff','#7fd0f2','#2a4fa8','#7fe6ff','#f0ffff'],
 bramble:['#1f5a2c','#5e9f35','#e3d38a','#7a4a24','#c9a637','#2d6b2c','#b7ff4a','#ffe25a'],
 tempest:['#2a1f63','#5b48c8','#c9bdf5','#f0c64c','#6a4be0','#1c1450','#ffe66b','#fff3a0'],
 obsidian:['#17131a','#33262c','#5a3a34','#c9b49a','#4a1d1a','#120d12','#ff4a12','#ff8a2a'],
 aurum:['#b9781a','#f0b93a','#fff0bd','#ffffff','#ffcf5a','#c2571c','#fff2a8','#8ff5ff']};
export const GEO={};
export function loadDragons(buf){const a=unzlibSync(new Uint8Array(buf)),b=a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength);const hl=new DataView(b).getUint32(0,true);const M=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,hl)));const o=Math.ceil((8+hl)/4)*4;
 for(const m of M){const g=new T.BufferGeometry,n=m.n,P=new Int16Array(b,o+m.P,n*4),F=new Float32Array(n*3),t=new Int16Array(b,o+m.T,n*2),uv=new Float32Array(n*2);for(let i=0;i<n;i++){F[i*3]=P[i*4]/3500;F[i*3+1]=P[i*4+1]/3500;F[i*3+2]=P[i*4+2]/3500}for(let i=0;i<n*2;i++)uv[i]=t[i]/2000;
  g.setAttribute('position',new T.BufferAttribute(F,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(b,o+m.Q,n*4),4,true));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(b,o+m.W,n*4),4,true));g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(b,o+m.J,n*4),4));g.setAttribute('ex',new T.BufferAttribute(new Uint8Array(b,o+m.A,n*4),4,true));
  g.setIndex(new T.BufferAttribute(n<65536?new Uint16Array(b,o+m.I,m.ni):new Uint32Array(b,o+m.I,m.ni),1));g.boundingSphere=new T.Sphere(new T.Vector3,9);GEO[m.id]=g}}
const FRAG=`uniform vec3 cB,cS,cL,cH,cM,cN,cG,cE;uniform vec4 uP;varying vec3 vE;
float scl(vec2 p,out float id){float r=floor(p.y);p.x+=.5*mod(r,2.);id=fract(sin(dot(vec2(floor(p.x),r),vec2(12.7,78.2)))*437.5);vec2 f=vec2(fract(p.x),fract(p.y)-.5);return 1.-smoothstep(.2,.62,length(vec2(max(.55-f.x,0.)*1.1,f.y*1.15)))*(1.)-(f.x)*.35;}`;
const FMAIN=`float k=vE.y*255.;float sh=shadowNear(vW,N);vec3 c=vec3(0.);float glow=uP.x;
if(k>1.5&&k<2.5){ // wing skin
 float rib=min(fract(vUv.x),1.-fract(vUv.x));vec2 q=vUv*vec2(5.,7.);float vein=texture(uDet,vec2(vUv.x*.9+vUv.y*.35,vUv.y*.5)).g;float n2=texture(uDet,vUv*.35).r;
 vec3 a=mix(cM,cN,smoothstep(.25,1.02,vUv.y+(n2-.5)*.5));a*=.72+.5*vein;a=mix(a*.55,a,smoothstep(0.,.13,rib));a*=mix(1.,.5,smoothstep(.93,1.,vUv.y));
 if(uP.w>.5){float w=texture(uDet,vUv*vec2(.6,.4)+uT*.01).g;a+=cG*.5*smoothstep(.72,.95,w)*uP.y;}
 c=shade(a,N,V,vW,sh,.9,24.,.12);float bk=max(-dot(N,uSun),0.);c+=a*a*1.6*uSunC*bk*(.35+.65*sh)+a*.12*uSunC*pow(max(dot(-V,uSun),0.),3.);
}else{
 vec3 a;float sp=.35,g=26.,ao=vE.x;
 if(k<.5||k>3.5&&k<4.5){float d=length(uCam-vW);float id;float th=vUv.y;vec2 q=vec2(vUv.x*8.5,th*(15.+3.*sin(vUv.x*.9)));float belly=smoothstep(.66,.74,th+.02*sin(vUv.x*30.));float s=scl(q,id);float fade=1.-smoothstep(18.,60.,d);
  float bs=fract(vUv.x*3.1);float bb=smoothstep(0.,.12,bs)*(1.-.35*bs);s=mix(s,bb,belly);
  a=mix(cB,cS,smoothstep(.1,.52,th+(texture(uDet,vec2(vUv.x*.12,th*.5)).r-.5)*.5));float bar=smoothstep(.52,.6,texture(uDet,vec2(vUv.x*.21,th*.25+.3)).r);a=mix(a,cB*.7,bar*.55*(1.-belly));a=mix(a,cL,belly);a*=mix(1.,.8+.35*id,fade);a*=mix(.85,.45+.75*s,fade);
  vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vUv),uy=dFdy(vUv);vec3 tg=dx*uy.y-dy*ux.y,bt=dy*ux.x-dx*uy.x;float dj=ux.x*uy.y-ux.y*uy.x;tg=normalize(tg*sign(dj)+1e-6);bt=normalize(bt*sign(dj)+1e-6);
  float ro=floor(q.y);vec2 f=vec2(fract(q.x+.5*mod(ro,2.)),fract(q.y)-.5);vec2 gd=mix(vec2(.42-.5*smoothstep(.5,0.,f.x),f.y*1.5),vec2(.5*(bs-.45),0.),belly);N=normalize(N+(tg*-gd.x+bt*gd.y)*.62*fade);sp=.34;g=30.;
  if(k>3.5)a=vec3(.35,.05,.05);
  if(uP.w>1.5){float w=texture(uDet,vW.xz*0.+vec2(vUv.x*.35,th*1.3)).g;float cr=smoothstep(.66,.9,w)*(1.-belly*.4);c=cG*cr*(1.5+1.5*uP.y+.6*sin(uT*2.+vUv.x));a*=1.-cr*.6;}
  if(uP.w>2.5)sp=1.6;
 }else if(k<1.5){a=mix(cH*.45,cH,vUv.x);a*=.8+.2*sin(vUv.x*60.);sp=.6;g=40.;if(uP.w>.5&&uP.w<1.5)c+=cG*uP.y*.6*smoothstep(.5,1.,vUv.x);}
 else if(k<3.5){float r=length(vUv);a=cE;float pu=smoothstep(.16,.1,abs(vUv.x)+.12*abs(vUv.y));c=cE*(1.6+uNight*2.)*(1.-pu);a=mix(cE*.5,vec3(0.),pu);sp=2.;g=120.;}
 else{a=vec3(.95,.9,.78);}
 vec3 e=c;float rim=pow(1.-max(dot(N,V),0.),3.);c=shade(a,N,V,vW,sh,ao,g,sp)+rim*uAT*.3*ao+rim*uSunC*.12*max(dot(-V,uSun)+.4,0.)*sh;c+=e;
 float thr=smoothstep(2.6,4.4,vE.z)*smoothstep(.5,.75,vUv.y);if(k<.5)c+=cG*glow*3.*thr*(.7+.3*sin(uT*30.));if(k>3.5&&k<4.5)c+=cG*(glow*8.+.12);
}
c+=cG*uP.z;gl_FragColor=vec4(air(c,vW),1.);`;
export function dragonMat(id){const L=LOOK[id].map(lin);const sp={ember:0,rime:0,bramble:0,tempest:1,obsidian:2,aurum:3}[id];
 return mat({two:1,vp:'attribute vec4 ex;varying vec3 vE;uniform vec2 uB;',v0:'vUv=uv;vE=vec3(ex.xy,position.z);if(ex.y*255.>1.5&&ex.y*255.<2.5){float b=ex.x;transformed.y+=b*uB.x+b*sin(uT*17.+uv.x*6.+uv.y*5.)*uB.y*uv.y;}',fp:FRAG,f:FMAIN,u:{cB:{value:L[0]},cS:{value:L[1]},cL:{value:L[2]},cH:{value:L[3]},cM:{value:L[4]},cN:{value:L[5]},cG:{value:L[6]},cE:{value:L[7]},uP:{value:new T.Vector4(0,.3,0,sp)},uB:{value:new T.Vector2}}})}
const E=new T.Euler,Q=new T.Quaternion;const lerp=(a,b,t)=>a+(b-a)*t;
export class Dragon{
 constructor(id,o={}){this.id=id;this.o=new T.Object3D;this.bones=BONES.map((n,i)=>{const b=new T.Bone,j=J[n];const p=j.p&&J[j.p];b.position.set(j.x-(p?p.x:0),j.y-(p?p.y:0),j.z-(p?p.z:0));return b});BONES.forEach((n,i)=>{const p=J[n].p;if(p)this.bones[J[p].i].add(this.bones[i])});this.rest=this.bones.map(b=>b.position.clone());
  this.mat=dragonMat(id);this.m=new T.SkinnedMesh(GEO[id],this.mat);this.m.add(this.bones[0]);this.m.updateMatrixWorld(true);this.m.bind(new T.Skeleton(this.bones));this.m.frustumCulled=false;this.o.add(this.m);if(o.shadow!==false)cast(this.m);
  this.ph=0;this.ga=0;this.fold=0;this.tail=[...Array(9)].map(()=>({x:0,y:0}));this.s={flap:1,amp:1,ground:0,run:0,bank:0,pitch:0,turn:0,brake:0,dive:0,breath:0,grab:0,look:0,lookp:0,sleep:0,swim:0,roar:0};this.c={...this.s};this.idle=Math.random()*9}
 setKind(id){if(id==this.id)return;this.id=id;this.m.geometry=GEO[id];const g=this.mat.uniforms.uP.value;this.mat=dragonMat(id);this.mat.uniforms.uP.value.x=g.x;this.m.material=this.mat}
 b(n){return this.bones[J[n].i]}
 r(n,x,y=0,z=0){this.bones[J[n].i].rotation.set(x,y,z)}
 two(n,x,y,z){this.bones[J[n+'L'].i].rotation.set(x,y,z,'ZYX');this.bones[J[n+'R'].i].rotation.set(x,-y,-z,'ZYX')}
 // s: targets set by the caller; this blends to them and writes the bones
 pose(dt){const c=this.c,s=this.s;for(const k in s){const f=k=='bank'||k=='pitch'?7:k=='flap'||k=='ground'?6:k=='roar'||k=='breath'?14:5;c[k]+=(s[k]-c[k])*(1-Math.exp(-dt*f))}
  const g=c.ground,air=1-g,t=(this.idle+=dt),sl=c.sleep;const rate=mix(5.2,9.5,sat(s.flap-1))*(.35+.65*Math.min(1,c.flap+.25));this.ph+=dt*rate;const p=this.ph,A=c.flap*c.amp*air;
  // ---- wings
  const dn=Math.sin(p),up=Math.max(0,Math.cos(p));const gl=1-Math.min(1,c.flap);const flex=A*up*.42+c.dive*.75*air+c.brake*.1;const fo=sat(g*(1-c.roar*.75)+flex*(1-g));
  const lift=(.1*gl+.06*Math.sin(t*1.3)*gl)*air;
  for(const S of['L','R']){const m=S=='L'?1:-1;const bk=c.bank*m;const F=sat(fo+Math.max(0,-bk)*.12*air);const w=(n,x,y,z)=>this.bones[J[n+S].i].rotation.set(x,y*m,z*m,'ZYX');
   const gr=g*(1-c.roar);const a0=lift+A*.62*dn-.1*A+c.brake*.14*air+c.roar*.5*g+gr*.62-c.dive*.12*air;
   w('arm',c.brake*-.42*air-A*.12*Math.cos(p)+gr*.25,F*.72,a0);
   w('fore',0,-F*1.5,A*.36*Math.sin(p-.7)+gl*.03*air-gr*.25);w('hand',0,F*.62,A*.42*Math.sin(p-1.25)+gl*.05*air-gr*.3);
   const tip=A*.32*Math.sin(p-1.8)+gl*.09*air;const sp=c.brake*.12;w('fa',0,F*1.32-sp,tip*.5);w('fa2',0,F*.12,tip);w('fb',0,F*.9,tip*.45);w('fb2',0,F*.1,tip*.8);w('fc',0,F*.44,tip*.3);w('fc2',0,0,tip*.5);w('fd',0,F*.02,0);w('fd2',0,0,tip*.2)}
  this.mat.uniforms.uB.value.set(air*(gl*.22-A*dn*0.-A*Math.cos(p)*.3),air*(.012+.03*c.dive+.02*c.brake));
  // ---- trunk
  const bob=A*-.13*Math.sin(p-.35);const run=c.run,gp=(this.ga+=dt*(run>0?mix(5,11.5,sat(run-1)):0)*Math.min(1,run*1.4));const wk=g*Math.min(1,run),ru=g*sat(run-1);
  const br=Math.sin(t*1.7)*.5+.5;const root=this.bones[0];root.position.copy(this.rest[0]);root.position.y+=bob*air+g*(br*.03-.02)+wk*Math.sin(gp*2)*.05*(1-ru)+ru*Math.max(0,Math.sin(gp))*.3-sl*1.02-c.swim*.35;
  this.r('root',A*.05*Math.cos(p)+ru*Math.cos(gp)*.14+c.roar*-.12*g-c.brake*.0,0,0);this.r('spine',-A*.04*Math.cos(p)-ru*Math.cos(gp+.4)*.16,c.turn*.12,-c.bank*.05);this.r('chest',ru*Math.sin(gp+.9)*.12-c.roar*.18,c.turn*.12,0);
  // ---- neck: straight ahead in the air, raised on the ground
  const nu=g*(1-ru*.55)*(1-sl),nk=[-.42,-.26,-.02,.2,.28];const lk=c.look,lp=c.lookp;for(let i=0;i<5;i++){const x=air*(.02+(i<2?.06:i>2?-.05:0)*(1+c.dive)-c.pitch*.05-A*.03*Math.cos(p-.5-i*.3))+nu*(nk[i]+.02*Math.sin(t*1.7-i*.5))+lp*.16+c.breath*(i<2?-.1:.1)-c.roar*(i<3?.12:-.12)+sl*[.3,.16,.02,-.06,-.16][i]+c.swim*-.1;const y=(lk+c.turn*.5)*.2+sl*.42+nu*.03*Math.sin(t*.6+i*.4);this.r('neck'+i,x,y,-c.bank*.05*air)}
  this.r('head',air*(-.02+A*.05*Math.cos(p-1.8))+nu*.36+lp*.2-sl*.18-c.roar*.2,(lk+c.turn*.4)*.25+sl*.2,-c.bank*.16*air+nu*.05*Math.sin(t*.43));this.r('jaw',c.breath*.52+c.roar*.72+(1-sl)*.02*br);
  // ---- tail: each link follows the one before, late
  const tx=air*(-c.pitch*.09+A*.05*Math.sin(p-1))+g*(1-sl)*.0,ty=c.turn*.2+(air*.03+g*.09)*Math.sin(t*(1.1+run*.8))+sl*.36;let px=tx,py=ty;for(let i=0;i<9;i++){const q=this.tail[i];const k=1-Math.exp(-dt*(9-i*.62));q.x+=(px-q.x)*k;q.y+=(py-q.y)*k;px=q.x*1.03;py=q.y*1.02+(g*.03+air*.012)*Math.sin(t*1.6-i*.55)*(1-sl);const gx=g*(1-sl)*[-.16,-.12,-.02,.08,.1,.08,.05,.02,0][i]+sl*[.16,.04,-.05,-.08,-.04,0,0,0,0][i];this.r('tail'+i,q.x+gx,q.y,-c.bank*.03*air)}
  // ---- legs
  const st=(ph)=>{const q=((ph/(Math.PI*2))%1+1)%1;return q<.6?[mix(.5,-.5,q/.6),0]:[mix(-.5,.5,(q-.6)/.4),Math.sin((q-.6)/.4*Math.PI)]};
  for(const S of['L','R']){const m=S=='L'?0:1;const off=mix(Math.PI*m,m*.7,ru);const h=st(-gp+off+Math.PI*.5),f=st(-gp+off+(ru>.5?Math.PI:Math.PI*1.0)+Math.PI);const w=(n,x,y=0,z=0)=>this.bones[J[n+S].i].rotation.set(x,m?-y:y,m?-z:z);
   const ln=mix(.75,1.15,ru)*wk;const fl=air*(1-c.grab*.0),reach=c.grab*air,b=c.brake*air;const lg=1-sl;
   w('hip',fl*(1.25-b*1.1-reach*.9)-h[0]*ln*.85-h[1]*wk*.35-sl*.95+c.swim*.5*g,sl*.3,air*.06+sl*.35);w('knee',fl*(-.35+b*.5+reach*.5)+h[1]*wk*.9+sl*1.75);w('ankle',fl*(.85-b*.7-reach*.5)-h[1]*wk*.7+h[0]*ln*.3-sl*1.35);w('foot',fl*(.5-b*.9-reach*.4)+h[0]*ln*.6*lg+h[1]*wk*.5+sl*.6);
   w('sho',fl*(.75-b*.8-reach*1.3)-f[0]*ln*.8-f[1]*wk*.35-sl*.9,0,air*.02+sl*.3);w('elb',fl*(-1.7+b*.9+reach*1.2)-f[1]*wk*.8-sl*.45);w('wri',fl*(1.1-b*.7-reach*.6)+f[1]*wk*.9+f[0]*ln*.3+sl*1.1);w('paw',fl*(.7-b*.6+reach*.2)+f[0]*ln*.5*lg+sl*.3)}
  this.mat.uniforms.uP.value.x=Math.max(c.breath,c.roar*.3);this.mat.uniforms.uP.value.y=.35+.35*Math.sin(t*2.1)+c.breath}
 mouth(out,dir){const h=this.b('head');h.updateWorldMatrix(true,false);out.set(0,-.12,1.15).applyMatrix4(h.matrixWorld);if(dir)dir.set(0,-.05,1).transformDirection(h.matrixWorld);return out}
 at(n,out,x=0,y=0,z=0){const b=this.b(n);b.updateWorldMatrix(true,false);return out.set(x,y,z).applyMatrix4(b.matrixWorld)}
}
