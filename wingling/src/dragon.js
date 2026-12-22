// The dragon: one mesh and skeleton for the hero, the ten siblings and the mother; age changes the proportions.
import * as T from 'three';import {mat,U} from './mat.js';
const B=[['root',null,[0,.62,0]],['hips','root',[0,.62,-.22]],['chest','root',[0,.66,.12]],['neck','chest',[0,.76,.32]],['head','neck',[0,.96,.50]],['jaw','head',[0,.95,.62]],['t1','hips',[0,.62,-.44]],['t2','t1',[0,.62,-.74]],['t3','t2',[0,.64,-1.02]],['t4','t3',[0,.68,-1.28]],['fuL','chest',[.17,.54,.22]],['flL','fuL',[.20,.30,.25]],['buL','hips',[.19,.52,-.28]],['blL','buL',[.21,.32,-.27]],['w1L','chest',[.13,.84,.10]],['w2L','w1L',[.50,1.02,-.06]],['f0L','w2L',[.90,1.04,.10]],['f1L','w2L',[.90,1.04,.10]],['f2L','w2L',[.90,1.04,.10]],['f3L','w2L',[.90,1.04,.10]]];
const m_=s=>/L$/.test(s)?s.slice(0,-1)+'R':s;const ALL=[...B,...B.filter(b=>/L$/.test(b[0])).map(b=>[m_(b[0]),m_(b[1]),[-b[2][0],b[2][1],b[2][2]]])];
const POS=Object.fromEntries(ALL.map(b=>[b[0],b[2]]));
export const PAL=[ // body, belly, accent, iris
 ['#ff7a3d','#ffe3b0','#c4323f','#ffcf3a'],['#39b7c9','#dff7e6','#1f5fa8','#ffb03a'],['#f27aa8','#fff0ea','#a8487f','#6fd8ff'],['#f2b632','#fff3cf','#b8622a','#4ad0c0'],['#8fd0ff','#ffffff','#4a78d8','#9a6bff'],['#d8443a','#ffc98a','#3a2a3a','#ffe14a'],['#7fca4a','#f4f6c0','#3d8a4a','#ff8a3a'],['#a987f0','#f2e6ff','#5a3fae','#ffd84a'],['#4fd0a0','#eafbe0','#1f7f7a','#ff9a5a'],['#f7f0e2','#ffd9c0','#d8a24a','#3aa8ff'],['#4b5a8f','#c9d6ff','#8fe0ff','#8ff0ff']];
let bindInv=null;
const lin=h=>new T.Color(h);
export function dragonMat(p,{stone=0}={}){const un={cA:{value:lin(p[0])},cB:{value:lin(p[1])},cC:{value:lin(p[2])},uStone:{value:stone},uGlow:{value:0},uHit:{value:0}};
 const m=mat({key:'dr',vc:true,rim:1.5,un,vp:'varying vec3 vOP;',vb:'vOP=position;vC=acol;',fp:'uniform vec3 cA,cB,cC;uniform float uStone,uGlow,uHit;varying vec3 vOP;float hh(vec3 p){return fract(sin(dot(floor(p),vec3(12.9,78.2,37.7)))*43758.5);}',
  fb:`vec3 k=vC.rgb;float su=clamp(k.r+k.g+k.b,0.,1.);vec3 dc=cA*k.r+cB*k.g+cC*k.b+vec3(.05,.03,.04)*(1.-su);
  dc*=mix(vec3(1.),mix(vec3(.86,.8,.95),vec3(1.06),smoothstep(.0,.55,vOP.y)),.8);
  if(uStone>0.){vec3 q=vOP*26.;float n=hh(q)*.5+hh(q*2.7)*.5;vec3 st=mix(vec3(.30,.32,.34),vec3(.46,.47,.46),n)*(.55+.45*ao_);float ms=smoothstep(.45,.8,normalize(vNormal).y*.0+hh(vOP*9.)*.4+vOP.y*.35);st=mix(st,vec3(.24,.36,.14),ms*.55);dc=mix(dc,st,uStone);}
  dc=mix(dc,vec3(1.,.95,.8),uHit*.6);diffuseColor.rgb=dc;`,
  fe:'totalEmissiveRadiance+=cC*k.b*uGlow+vec3(1.,.8,.5)*uHit*.5;'});m.userData.un=un;return m}
// eyes: a glossy ball drawn in the shader
const eyeG=new T.SphereGeometry(1,20,14);
export function eyeMat(iris){const un={cI:{value:lin(iris)},uLid:{value:0},cL:{value:lin('#ff7a3d')},uSt:{value:0}};const m=mat({key:'eye',vc:false,rim:.4,un,vp:'varying vec3 vE;',vb:'vE=position;',fp:'uniform vec3 cI,cL;uniform float uLid,uSt;varying vec3 vE;',
 fb:`vec3 e=normalize(vE);float r=length(vec2(e.x,e.y*.86));vec3 ec=mix(vec3(.015,.012,.02),cI*mix(.55,1.35,smoothstep(.55,-.5,e.y)),smoothstep(.40,.46,length(vec2(e.x*1.25,e.y))));
 ec=mix(ec,vec3(.03,.02,.03),smoothstep(.74,.80,r));float hl=smoothstep(.24,.19,length(e.xy-vec2(.25,.36)))+.75*smoothstep(.12,.08,length(e.xy-vec2(-.25,-.24)));
 float lid=step(1.-uLid*2.05,e.y);ec=mix(ec,cL*.8,lid);hl*=1.-lid;ec=mix(ec,vec3(.4),uSt);hl*=1.-uSt;diffuseColor.rgb=ec;`,fe:'totalEmissiveRadiance+=ec*.35+vec3(hl*1.2);'});m.userData.un=un;return m}
export class Dragon{
 constructor(geo,pal=PAL[0],{stone=0}={}){this.g=new T.Group();const bs={},list=[];for(const [n,p,c] of ALL){const b=new T.Bone();b.name=n;const q=p?POS[p]:[0,0,0];b.position.set(c[0]-q[0],c[1]-q[1],c[2]-q[2]);b.userData.p=b.position.clone();bs[n]=b;list.push(b);if(p)bs[p].add(b)}
  this.b=bs;if(!bindInv)bindInv=ALL.map(b=>new T.Matrix4().makeTranslation(-b[2][0],-b[2][1],-b[2][2]));
  this.sk=new T.Skeleton(list,bindInv);this.mat=dragonMat(pal,{stone});this.mesh=new T.SkinnedMesh(geo,this.mat);this.mesh.add(bs.root);this.mesh.bindMode='attached';this.mesh.bind(this.sk,new T.Matrix4());this.mesh.castShadow=true;this.mesh.receiveShadow=true;this.mesh.frustumCulled=false;this.g.add(this.mesh);
  this.eye=eyeMat(pal[3]);this.eye.userData.un.cL.value.set(pal[0]);this.eyes=[1,-1].map(s=>{const e=new T.Mesh(eyeG,this.eye);e.scale.set(.086,.110,.055);e.position.set(.172*s,1.105-.96,.722-.50);e.rotation.set(-.08,.62*s,0);bs.head.add(e);return e});
  this.stone=stone;this.eye.userData.un.uSt.value=stone;this.r={};for(const n in bs)this.r[n]=[0,0,0];this.ph=0;this.wk=0;this.t=Math.random()*9;this.air=0;this.bl=2;this.lid=0;this.jaw=0;this.lx=0;this.ly=0;this.flap=0;this.age(0)}
 setPal(p){const u=this.mat.userData.un;u.cA.value.set(p[0]);u.cB.value.set(p[1]);u.cC.value.set(p[2]);this.eye.userData.un.cI.value.set(p[3]);this.eye.userData.un.cL.value.set(p[0])}
 age(a){this.a=a;const b=this.b,L=(x,y)=>x+(y-x)*a;const hs=L(1.12,.74);b.head.scale.setScalar(hs);b.neck.position.copy(b.neck.userData.p);b.head.position.copy(b.head.userData.p).multiplyScalar(L(.92,1.55));const w=L(.78,1.22);b.w1L.scale.setScalar(w);b.w1R.scale.setScalar(w);const t=L(.86,1.18);b.t1.scale.set(L(.95,1.02),L(.95,1.02),t);const lg=L(.94,1.06);for(const n of ['fuL','fuR','buL','buR'])b[n].scale.set(1,lg,1)}
 // s: {air,flap(0..1 effort),dive,run(m/s in own size),turn,pitch,fire,swim,sleep,lookX,lookY,fold}
 pose(dt,s){const R=this.r,b=this.b;this.t+=dt;const t=this.t;this.air+=((s.air?1:0)-this.air)*Math.min(1,dt*9);const A=this.air,G=1-A;
  const run=s.run||0,mv=Math.min(1,run/1.2),gal=Math.min(1,Math.max(0,(run-3)/3));this.wk+=dt*(2.2+run*2.1)*mv;const w=this.wk;const S=Math.sin,Cc=Math.cos;
  const fe=s.flap||0;this.flap+=(fe-this.flap)*Math.min(1,dt*7);const F=this.flap,D=s.dive||0;this.ph+=dt*(5.2+F*8.5*(s.ff||1));const p=this.ph;
  const br=S(t*2.1)*.02,sl=s.sleep||0,sw=s.swim||0;const set=(n,x,y,z)=>{const r=R[n];r[0]=x;r[1]=y;r[2]=z};
  const tr=s.turn||0;this.lx+=((s.lookX||0)-this.lx)*Math.min(1,dt*6);this.ly+=((s.lookY||0)-this.ly)*Math.min(1,dt*6);
  // body
  const bob=mv*(S(w*2)*.03*(1-gal)+S(w)*.07*gal);const fl=A*F*S(p-.6)*.05;b.root.position.y=.62+(bob+br*.4-sl*.30-sw*.12)*G+fl;b.root.position.z=0;
  set('root',(-gal*mv*.10*S(w+.8)+0)*G,0,(S(w)*.04*mv*(1-gal))*G);
  set('chest',br+gal*mv*.16*S(w)*G+A*(.03-F*.05*S(p)),tr*.12,0);set('hips',-gal*mv*.2*S(w)*G+A*.05,-tr*.10,0);
  set('neck',(-.02+br+gal*.1)*G+A*(.42-D*.12+F*.05*S(p+.4))+sl*.95-this.ly*.35,this.lx*.45+tr*.22,0);
  set('head',(.05+S(w*2)*.03*mv)*G+A*(-.36+D*.1-F*.05*S(p+.2))-sl*.25-this.ly*.4,this.lx*.5+tr*.2,this.lx*.12+S(t*.7)*.03*G);
  this.jaw+=((s.fire?.62:s.call?.42:0)-this.jaw)*Math.min(1,dt*14);set('jaw',this.jaw,0,0);
  // tail
  for(let i=1;i<5;i++){const k=i*.55;set('t'+i,(i===1?.10:-.06)*G+A*(.02+F*.10*S(p-k-.6)-D*.03)+sl*.12+S(t*1.7-k)*.03,(S(t*1.6-k)*.13*(1-mv*.4)+S(w-k)*.11*mv)*G+A*S(t*2.1-k)*.06-tr*.20+sl*.55,0)}
  // legs
  const leg=(u,l,ph,si,bk)=>{const q=w+ph,sg=S(q),lf=Math.max(0,Cc(q));const am=.42+gal*.38;const gu=mv*sg*-am+(bk?-.03:.02),gl=mv*lf*(bk?.7:.85)*(bk?1:1);const au=bk?1.15:.95,al=bk?.35:.75;set(u,gu*G+A*au+(sw*(.4+S(t*7+ph)*.5)+sl*(bk?-.8:-1.05))*G,0,si*(.04*G-.05*A+sl*.15));set(l,(gl*(bk?1:1)+(bk?.0:0))*G+A*al+sl*(bk?1.35:1.25)*G,0,0)};
  leg('fuL','flL',0,1,0);leg('fuR','flR',Math.PI*(1-gal*.82),-1,0);leg('buL','blL',Math.PI*(1-gal*.1)+gal*.0,1,1);leg('buR','blR',gal*2.6,-1,1);
  // wings
  const op=Math.max(A,s.open||0),fo=1-op;const up=S(p),tuck=D*.75;
  const a1=op*(.10+(1-D)*(.0+F*.80*up+(1-F)*.05*S(t*1.9))+.0),a2=op*(-.06+F*.46*S(p-.85)+(1-F)*.04*S(t*1.9-.5)),a3=op*(-.04+F*.38*S(p-1.45));
  const fl1=1.08*fo+tuck*.62*op+F*op*.12*Cc(p),fl2=-2.25*fo-tuck*1.05*op-F*op*.22*Math.max(0,up),ff=[2.55,2.12,1.62,1.12];
  for(const [Sx,k] of [['L',1],['R',-1]]){const bk=tr*k;set('w1'+Sx,fo*-.18+op*F*.16*Cc(p),k*fl1,k*(a1+bk*.18*op+fo*.10+br*2*fo));set('w2'+Sx,0,k*fl2,k*(a2+fo*-.10));for(let i=0;i<4;i++)set('f'+i+Sx,0,k*(ff[i]*fo+tuck*(1.05-i*.22)*op),k*(a3*(.6+i*.18)+fo*-.02*i))}
  if(this.stone<1){const e=Math.min(1,dt*22);for(const n in b){const r=b[n].rotation,q=R[n];r.x+=(q[0]-r.x)*e;r.y+=(q[1]-r.y)*e;r.z+=(q[2]-r.z)*e}}else for(const n in b){const q=R[n];b[n].rotation.set(q[0],q[1],q[2])}
  this.bl-=dt;if(this.bl<0)this.bl=1.5+Math.random()*3.5;const bk=this.bl<.14?1:0;this.lid+=((Math.max(bk,sl,s.squint||0))-this.lid)*Math.min(1,dt*28);this.eye.userData.un.uLid.value=this.lid;
 }
 mouth(v){return this.b.head.localToWorld(v.set(0,.02,.52))}
}
