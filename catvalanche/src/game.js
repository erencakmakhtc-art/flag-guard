import * as THREE from 'three';
import {Builder,cityMaterial,rng} from './kit.js';
import {Herd,ST,G,heightFor,catsFor} from './herd.js';
import {World,GW} from './world.js';
import {buildCity,levelPlan,towerGeo,fishGeo} from './city.js';
import {PROPS} from './props.js';
import {BREEDS} from './catlook.js';
import {Fx} from './fx.js';
const PI=Math.PI,V=THREE.Vector3,tmp=new V(),tmp2=new V(),M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),E=new THREE.Euler(),S1=new V(1,1,1),COL=new THREE.Color();
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;

export class Game{
  constructor(canvas,opt){
    this.opt=opt;this.low=opt.low;
    const r=this.r=new THREE.WebGLRenderer({canvas,antialias:!opt.low||devicePixelRatio<2,powerPreference:'high-performance'});
    r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;
    this.scene=new THREE.Scene();this.cam=new THREE.PerspectiveCamera(38,1,.5,400);
    this.U={time:{value:0},night:{value:0},rim:{value:new THREE.Color()}};
    this.hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1);this.sun=new THREE.DirectionalLight(0xffffff,2);this.sun.castShadow=true;const sh=this.sun.shadow;sh.mapSize.set(opt.low?1024:2048,opt.low?1024:2048);sh.camera.near=5;sh.camera.far=120;sh.bias=-.0006;sh.normalBias=.05;sh.radius=2.5;
    this.scene.add(this.hemi,this.sun,this.sun.target);
    this.mat=cityMaterial(this.U);this.matD=cityMaterial(this.U);
    this.W=new World();this.herd=new Herd(this.scene,this.U,opt.low?260:520,opt.low);this.fx=new Fx(this.scene);this.herd.W=this.W;
    this.W.splash=(x,z)=>{this.fx.burst(0,x,-.8,z,5,{c:0xeafcff,sp:2.5,up:6,s:.35,T:.6});this.snd('splash',.5)};
    this.D={x:0,y:0,z:-9,nx:0,nz:0,wall:false,gy:0,vx:0};this.hit={};this.ndc={x:0,y:.1};this.locked=null;
    this.S={time:0,speed:9.6,climb:1,grip:1,ring:2};this.sky();this.laser();this.water();this.weather();
    this.world=new THREE.Group();this.scene.add(this.world);
    this.shake=0;this.slow=1;this.state='idle';this.time=0;this.camP=new V(0,24,10);this.focus=new V(0,0,-10);this.dist=26;this.ev={};this.floodT=0;this.ray=new THREE.Raycaster();
    this.resize();
  }
  on(k,f){this.ev[k]=f} emit(k,...a){this.ev[k]&&this.ev[k](...a)} snd(n,v,p){this.emit('snd',n,v,p)}
  resize(){const w=innerWidth,h=innerHeight;let pr=Math.min(devicePixelRatio||1,this.low?1.4:2,Math.sqrt((this.low?1.5e6:3.4e6)/(w*h)))*(this.q||1);this.r.setPixelRatio(pr);this.r.setSize(w,h,false);this.cam.aspect=w/h;this.port=w<h;this.cam.fov=this.port?52:38;this.cam.updateProjectionMatrix()}
  sky(){const c=this.skyC=document.createElement('canvas');c.width=4;c.height=256;this.skyT=new THREE.CanvasTexture(c);this.skyT.colorSpace=THREE.SRGBColorSpace;this.scene.background=this.skyT}
  laser(){
    const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.12,'rgba(255,200,205,1)');q.addColorStop(.2,'rgba(255,40,60,.95)');q.addColorStop(.42,'rgba(255,20,50,.32)');q.addColorStop(1,'rgba(255,0,40,0)');g.fillStyle=q;g.fillRect(0,0,128,128);
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
    this.dot=new THREE.Sprite(new THREE.SpriteMaterial({map:t,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,depthTest:false,fog:false,toneMapped:false}));this.dot.renderOrder=20;this.scene.add(this.dot);
    this.core=new THREE.Mesh(new THREE.SphereGeometry(.2,14,10),new THREE.MeshBasicMaterial({color:0xff2038,toneMapped:false,fog:false,depthTest:false,transparent:true}));this.core.renderOrder=21;this.scene.add(this.core);
    this.core2=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false,fog:false,depthTest:false,transparent:true}));this.core2.renderOrder=22;this.scene.add(this.core2);
    const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(12),3));bg.setAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,1,0,1,1,0,1]),2));bg.setIndex([0,1,2,0,2,3]);
    this.beam=new THREE.Mesh(bg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{t:this.U.time},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float t;void main(){float d=abs(u.x-.5)*2.;float a=pow(max(0.,1.-d),2.2)*.35+smoothstep(.22,.0,d)*.75;a*=.55+.45*u.y;a*=.9+.1*sin(t*40.+u.y*50.);gl_FragColor=vec4(1.,.1+smoothstep(.12,0.,d)*.5,.16+smoothstep(.12,0.,d)*.5,a*.8);}'}));
    this.beam.frustumCulled=false;this.beam.renderOrder=19;this.scene.add(this.beam);
    this.pl=new THREE.PointLight(0xff2a40,14,7,1.6);this.scene.add(this.pl);
  }
  water(){
    this.wm=new THREE.ShaderMaterial({uniforms:{t:this.U.time,a:{value:new THREE.Color()},b:{value:new THREE.Color()},f:{value:new THREE.Color()},sh:{value:null},rc:{value:new THREE.Vector4()},fog:{value:new THREE.Color()},fr:{value:new THREE.Vector2()},ngt:this.U.night,cp:{value:new V()}},
      vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:`varying vec3 w;uniform float t,ngt;uniform vec3 a,b,f,fog,cp;uniform sampler2D sh;uniform vec4 rc;uniform vec2 fr;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      void main(){vec2 p=w.xz;vec2 u=vec2((p.x-rc.x)/rc.z,(-p.y+rc.y)/rc.w);float d=texture2D(sh,u).r*12.75;
      float wv=n(p*.35+t*.25)+n(p*.8-t*.35)*.5;vec3 c=mix(a,b,smoothstep(.0,7.,d)*.75+wv*.18);
      float r=n(p*1.3+vec2(t*.6,-t*.4))-n(p*1.5-vec2(t*.5,t*.3));c=mix(c,f,smoothstep(.45,.62,abs(r))*.0+smoothstep(.03,.0,abs(r-.02))*.2*smoothstep(.55,.85,n(p*.2+t*.08)));
      float e=d+sin(t*1.6+p.x*.7+p.y*.5)*.22+n(p*2.)*.5;c=mix(c,f,smoothstep(.95,.7,e)*.95);c=mix(c,f,smoothstep(.13,.0,abs(e-1.75-.3*sin(t*.9)))*.55);
      c+=ngt*.13*vec3(1.,.4,.8)*pow(n(vec2(p.x*1.2,p.y*.18+t*.2)),3.);
      float dist=distance(w,cp);c=mix(c,fog,smoothstep(fr.x,fr.y,dist));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`});
    this.sea=new THREE.Mesh(new THREE.PlaneGeometry(600,900).rotateX(-PI/2),this.wm);this.sea.position.y=-1.05;this.scene.add(this.sea);
  }
  weather(){this.wx=[];}
  // ------------------------------------------------------------------ level
  load(n,meta,menu=false){
    this.unload();const plan=typeof n==='object'?n:levelPlan(n);this.plan=plan;this.meta=meta;this.menu=menu;
    const up=meta.up;plan.start+=up.cats*3;
    const C=this.C=buildCity(this.W,plan,{cap:this.low?225:440}),T=this.T=C.T;
    const g=this.skyC.getContext('2d'),q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,T.sky[0]);q.addColorStop(.62,'#'+COL.set(T.fog).getHexString());q.addColorStop(1,T.sky[1]);g.fillStyle=q;g.fillRect(0,0,4,256);this.skyT.needsUpdate=true;
    this.scene.fog=new THREE.Fog(T.fog,T.fogR[0],T.fogR[1]);this.hemi.color.set(T.hemi[0]);this.hemi.groundColor.set(T.hemi[1]);this.hemi.intensity=T.hemiI;this.sun.color.set(T.sun);this.sun.intensity=T.sunI;this.U.night.value=T.night;this.U.rim.value.setRGB(...T.rim);
    const u=this.wm.uniforms;u.a.value.set(T.water[0]);u.b.value.set(T.water[1]);u.f.value.set(T.water[2]);u.sh.value=C.ground.shore;u.rc.value.set(...C.ground.shoreRect);u.fog.value.set(T.fog);u.fr.value.set(...T.fogR);
    const add=(geo,mat=this.mat,cs=true)=>{geo.computeBoundingSphere();const m=new THREE.Mesh(geo,mat);m.castShadow=cs;m.receiveShadow=true;this.world.add(m);return m};
    for(const c of C.chunks)add(c);add(C.ground.quay,this.mat,false);
    this.gm=new THREE.MeshLambertMaterial({map:C.ground.tex});add(C.ground.geo,this.gm,false);
    // props, one instanced mesh for each kind
    this.kinds={};const cnt={};for(const p of C.props)cnt[p.t]=(cnt[p.t]||0)+1;
    for(const t in cnt){const P=PROPS[t],b=new Builder();P.f(b,T,rng(plan.seed+t.length));const geo=b.build();const m=new THREE.InstancedMesh(geo,this.matD,cnt[t]);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;this.world.add(m);this.kinds[t]={m,n:0}}
    for(const p of C.props){const P=PROPS[p.t],K=this.kinds[p.t];p.i=K.n++;p.P=P;p.st=0;p.need=Math.max(1,Math.round(P.need*.62));p.q=new THREE.Quaternion().setFromEuler(E.set(0,p.ry,0));p.s=1;p.jig=0;if(p.col!==undefined)K.m.setColorAt(p.i,COL.set(p.col));else if(p.t==='car')K.m.setColorAt(p.i,COL.set(0xffffff));
      if(P.block){const[w,l,h]=P.block;const x0=Math.round(p.x)-w/2,g0=Math.round(-p.z)-l/2;p.x=x0+w/2;p.z=-(g0+l/2);p.cells=[x0,g0,w,l];this.W.set(x0,g0,w,l,h)}
      this.setProp(p)}
    for(const t in this.kinds){const m=this.kinds[t].m;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
    for(const t of C.towers){const geo=towerGeo(T,t.H,plan.seed);t.m=new THREE.Group();const m=new THREE.Mesh(geo,this.matD);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;t.m.add(m);m.position.z=2;t.m.position.set(t.x,0,t.z-2);this.world.add(t.m);t.st=0;t.pr=0;t.a=0;t.va=0}
    // the fish
    {const F=this.F=C.final;const m=F.m=new THREE.Group();const b=new THREE.Mesh(fishGeo(),this.matD);b.castShadow=true;b.frustumCulled=false;m.add(b);F.b=b;m.position.set(F.x,F.y+1.9,F.z);this.world.add(m);F.pr=0;F.st=0;
      const rp=new Builder();for(const [x,z]of[[-3.6,-1.8],[3.6,-1.8],[0,3.2]]){const h=F.y+1.4,l=Math.hypot(x,h,z);rp.push(x*.6,h*.5,z*.6);rp.m.multiply(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),new V(-x*.8,h,-z*.8).normalize())));rp.cyl(0,-l*.5,0,.05,.05,l*.99,0xfff2d8,{s:5});rp.pop();rp.cyl(x,0,z,.22,.18,.35,T.awn[1],{s:10})}
      F.rope=new THREE.Mesh(rp.build(),this.matD);F.rope.position.set(F.x,0,F.z);this.world.add(F.rope)}
    this.buildActors(T,plan);
    // cats
    const H=this.herd;H.clear();const own=meta.breeds&&meta.breeds.length?meta.breeds:[0,1,2,3];this.own=own;const common=[0,0,1,2,2,3,4,5,6,0,1];
    const pick=()=>Math.random()<.3?own[Math.random()*own.length|0]:common[Math.random()*common.length|0];this.pickBreed=pick;
    for(let i=0;i<plan.start;i++){const a=i*2.4,q=.55*Math.sqrt(i);H.add(Math.cos(a)*q,0,C.startZ+Math.sin(a)*q,ST.RUN,i===0&&meta.lead!==undefined?meta.lead:pick())}
    this.leadI=0;H.scale[0]=1.3;
    this.nStray=0;for(const s of C.strays){if(H.add(s.x,s.y,s.z,ST.SLEEP,pick(),s.g)>=0)this.nStray++}
    this.total=plan.start+this.nStray+C.boxes.reduce((a,b)=>a+b.n,0);
    this.best=0;this.coins=0;this.knocked=0;this.propN=C.props.length;this.comboN=0;this.comboT=0;this.maxH=0;this.zoom=0;this.zoomC=0;this.goldGot=null;this.maxCats=plan.start;
    const TT={start:8,street:21,market:23,wall:25,river:28,hop:29,guard:25,final:30};this.batMax=plan.secs.reduce((a,s)=>a+TT[s],0)*(plan.n<4?1:.7)+up.bat*6;this.bat=this.batMax;
    this.S.speed=9.6*(1+up.speed*.05);this.S.climb=1+up.climb*.08;this.S.grip=1+up.grip*.035;this.S.time=0;
    Object.assign(this.D,{x:0,y:0,z:C.startZ-3,wall:false,nx:0,nz:0,gy:0});this.locked=menu?null:{x:0,y:0,z:C.startZ-2.5};this.moved=false;
    this.herd.cx=0;this.herd.cz=C.startZ;this.focus.set(0,0,C.startZ-3);this.dist=menu?17:22;this.W._C=null;this.W.climb=null;this.W.lastKey=-1;this.floodT=0;this.state='play';this.endT=0;this.fx.clear();
    this.emit('labels',C.labels);
  }
  unload(){for(const c of[...this.world.children]){this.world.remove(c);c.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose()})}if(this.gm){this.gm.map.dispose();this.gm.dispose()}}
  buildActors(T,plan){
    const C=this.C;const mk=(f)=>{const b=new Builder();f(b);const m=new THREE.Mesh(b.build(),this.matD);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m};
    this.dogG=mk(b=>{const c=0xc9823f,w=0xfff3e0;b.ball(0,1,-.1,.85,c,{sx:.95,sy:.85,sz:1.2,d:3,ao:.2});b.ball(0,.85,.55,.7,w,{sx:.95,sy:.9,sz:.7,d:2});b.ball(0,1.75,.95,.78,c,{sx:1.08,sy:.92,sz:.9,d:3});b.ball(0,1.5,1.5,.46,w,{sx:1.25,sy:.85,sz:.7,d:2});b.ball(0,1.72,1.82,.16,0x2a1c1c,{sx:1.3,d:1});
      for(const s of[-1,1]){b.ball(s*.34,1.98,1.52,.13,0x1c1414,{d:1});b.ball(s*.36,2.03,1.62,.045,0xffffff,{d:1,em:1.4});b.box(s*.33,2.16,1.5,.32,.08,.12,0x7a4a22,{b:.02,rz:s*-.4});b.ball(s*.8,1.95,.85,.32,0x8a5426,{sx:.5,sy:1.1,d:1});for(const z of[-.75,.65]){b.cyl(s*.5,0,z,.26,.28,.75,c,{s:10});b.ball(s*.5,.14,z+.12,.28,w,{sy:.55,d:1})}b.box(s*.2,1.22,1.76,.1,.17,.08,0xffffff,{b:.02})}
      b.cyl(0,1.25,.62,.72,.72,.2,0xe8303f,{s:18,rx:.35});for(let i=0;i<10;i++){const a=i/10*6.28;b.cyl(Math.cos(a)*.74,1.35+Math.sin(a)*.25,.62+Math.sin(a)*.7,.06,.0,.18,0xe8ecf3,{s:5})}b.cyl(0,1.5,-1.1,.12,.06,.6,c,{s:7,rx:-.9})}).geometry;
    for(const d of C.dogs){d.m=new THREE.Mesh(this.dogG,this.matD);d.m.castShadow=true;d.m.frustumCulled=false;d.m.position.set(d.x,0,d.z);d.x0=d.x;d.z0=d.z;d.st=0;d.t=Math.random()*2;d.ry=0;d.m.scale.setScalar(1.25);this.world.add(d.m);C.labels.push(d.lab={x:d.x,y:4.2,z:d.z,need:d.need,dog:1})}
    const skin=[0xffd0a8,0xd99a6c,0x9a6240,0xf5c49a],sh=[0xf26d5b,0x4fb3bf,0xf7b538,0x8a6ad8,0x5fae6a,0xff7ab0,0xffffff],hr=[0x3a2620,0x7a4a26,0xe0b060,0x222228,0xb8462a];
    for(const [i,h] of C.humans.entries()){h.m=mk(b=>{const s=skin[i%4],c=sh[(i*3+plan.n)%7],p=[0x3f4f7a,0x5a4a3f,0x2f3a4a][i%3],hc=hr[i%5];for(const q of[-1,1])b.cyl(q*.15,0,0,.13,.14,.6,p,{s:8});b.cyl(0,.55,0,.34,.24,.75,c,{s:12});b.ball(0,1.28,0,.26,c,{sy:.6,d:1});b.ball(0,1.68,0,.34,s,{d:2});b.ball(0,1.8,-.06,.36,hc,{sy:.8,d:2});b.ball(0,1.7,.33,.05,s,{d:1});for(const q of[-1,1]){b.ball(q*.12,1.72,.31,.045,0x241a1a,{d:1});b.cyl(q*.36,.95,0,.08,.07,.62,c,{s:7,rz:q*(i%2?2.4:.35)});}if(i%3===0){b.cyl(0,1.95,0,.42,.42,.05,0xffe08a,{s:14});b.cyl(0,1.98,0,.25,.22,.2,0xffe08a,{s:12})}});h.m.position.set(h.x,0,h.z);h.m.scale.setScalar(1.12);h.x0=h.x;h.z0=h.z;h.st=0;h.t=Math.random()*6;h.a=Math.random()*6.28;h.y=0;h.vy=0;this.world.add(h.m)}
    const bx=new Builder();{const c=0xd9a05f,c2=0xc08844;bx.box(0,0,0,1.9,1.35,1.5,c,{b:.04,ao:.25});bx.box(0,.55,.76,1.9,.22,.02,0xf5e3b8,{b:0});for(const s of[-1,1]){bx.box(s*1.15,1.28,0,.75,.05,1.5,c2,{b:.01,rz:s*-.55});bx.box(0,1.3,s*.95,1.9,.05,.6,c2,{b:.01,rx:s*.6})}bx.ball(-.4,.28,.77,.12,0x6a4424,{sz:.1,d:1});for(const q of[-.14,-.05,.05,.14])bx.ball(-.4+q,.45-Math.abs(q)*.4,.77,.05,0x6a4424,{sz:.2,d:1});bx.ball(.45,.32,.77,.2,0x6a4424,{sz:.06,d:2});}
    const bg=bx.build();for(const b of C.boxes){b.m=new THREE.Mesh(bg,this.matD);b.m.castShadow=b.m.receiveShadow=true;b.m.position.set(b.x,0,b.z);b.m.scale.setScalar(1.25);b.st=0;b.t=Math.random()*2;this.world.add(b.m);C.labels.push(b.lab={x:b.x,y:3,z:b.z,box:b.n})}
    for(const p of C.pickups){p.m=mk(b=>{b.cyl(0,.2,0,.42,.42,1.1,0x35c46a,{s:16,em:.4});b.cyl(0,1.3,0,.2,.2,.2,0xe8ecf3,{s:12});b.cyl(0,.12,0,.45,.45,.18,0x23303a,{s:16});b.box(.0,.55,.42,.12,.5,.06,0xffffff,{em:1.5,b:.01});b.box(0,.74,.42,.4,.12,.06,0xffffff,{em:1.5,b:.01})});p.m.position.set(p.x,p.y+.5,p.z);this.world.add(p.m)}
    for(const p of C.pads){p.m=mk(b=>{for(let i=0;i<6;i++)b.ball(-1.5+i*.6,.42,0,.46,i&1?0x3f9a4a:0x57b85a,{d:2,sx:1.1});for(let i=0;i<9;i++)b.ball(-1.5+(i*1.7)%3.1,.8,(i%3-1)*.22,.06,0xc4f0a0,{d:0});b.cyl(1.9,.42,0,.12,.08,.5,0x8a6a3a,{s:6,rz:-1.3})});p.m.position.set(p.x,0,p.z);this.world.add(p.m);p.t=0}
    if(C.gold){const p=C.gold;p.m=mk(b=>{b.box(0,0,0,1.5,1,1.3,0xffc936,{b:.08,em:.35});b.box(0,1,0,1.62,.28,1.42,0xffde7a,{b:.06,em:.35});b.box(0,.02,0,.28,1.28,1.36,0xff4f7f,{b:.02});b.box(0,.02,0,1.56,1.28,.28,0xff4f7f,{b:.02});for(const s of[-1,1])b.ball(s*.3,1.46,0,.28,0xff4f7f,{sy:.65,d:2})});p.m.position.set(p.x,p.y,p.z);this.world.add(p.m)}
    for(const p of C.boats){const m=mk(b=>{const c=T.awn[(p.x|0)&1];b.geo(hull(),0,0,0,c,0,.2);b.box(0,.95,0,1.7,.1,4.6,0xc98a52,{b:.02});b.box(0,1,-.7,1.3,1.1,1.5,0xffffff,{b:.06});b.box(0,2.05,-.7,1.6,.12,1.9,c,{b:.04});b.box(0,1.45,.07,.9,.45,.04,T.glass,{em:1,b:0});b.cyl(0,1,1.2,.05,.04,2.2,0x8a5a3a,{s:5})});m.position.set(p.x,-1.4,p.z);m.rotation.y=p.ry;p.m=m;this.world.add(m)}
  }
  setProp(p){M4.compose(tmp.set(p.x,p.y,p.z),p.q,tmp2.setScalar(p.s));this.kinds[p.t].m.setMatrixAt(p.i,M4)}
  // ------------------------------------------------------------------ laser input
  aim(){
    const D=this.D;if(this.auto){this.auto(D);return this.after()}
    if(this.locked){D.x=this.locked.x;D.z=this.locked.z;D.y=this.locked.y;D.wall=!!this.locked.wall;D.nx=this.locked.nx||0;D.nz=this.locked.nz||0;return this.after()}
    this.ray.setFromCamera(this.ndc,this.cam);const o=this.ray.ray.origin,d=this.ray.ray.direction;const F=this.F;
    let h=null;
    if(F&&F.st===0){const t=tmp.set(F.x,F.y+1.6,F.z).sub(o).dot(d);const q=tmp2.copy(o).addScaledVector(d,t);const e=Math.hypot(q.x-F.x,(q.y-(F.y+1.4))*.9,q.z-F.z);if(e<2.9&&t<90)h={x:F.x,y:F.y,z:F.z,wall:false,nx:0,nz:0,fish:true}}
    if(!h){h=this.W.ray(o,d,this.hit);if(!h)return this.after();h.fish=false;
      if(h.wall&&h.y>h.top-1.1){h.x=h.wx;h.z=h.wz;h.y=h.top;h.wall=false;h.nx=h.nz=0}}
    const k=1-Math.exp(-this.dt*26);const jump=Math.hypot(h.x-D.x,h.y-D.y,h.z-D.z)>9;const kk=jump?.55:k;
    D.x+=(h.x-D.x)*kk;D.z+=(h.z-D.z)*kk;D.y+=(h.y-D.y)*kk;D.wall=h.wall;D.nx=h.nx;D.nz=h.nz;D.fish=h.fish;if(!h.fish&&!h.wall){const y=this.W.hRaw(D.x,D.z);D.y=y>-5?y:-.5}
    if(h.wall){if(h.nx)D.x=h.x;if(h.nz)D.z=h.z}
    this.after();
  }
  after(){const D=this.D,y=this.W.hRaw(D.x+D.nx*.5,D.z+D.nz*.5);D.gy=y>-5?y:-.5}
  touch(x,y){this.locked=null;this.ndc.x=x;this.ndc.y=y;this.moved=true}
  release(){const D=this.D;this.locked={x:D.x,y:D.y,z:D.z,wall:D.wall,nx:D.nx,nz:D.nz}}
  zoomies(){if(this.zoomC<1||this.zoom>0||this.state!=='play')return false;this.zoomC=0;this.zoom=5+this.meta.up.zoom*.8;this.snd('zoom',1);this.emit('toast','zoom');for(let i=0;i<this.herd.n;i++)if(this.herd.st[i]===ST.RUN){this.herd.shock[i]=2;if(Math.random()<.5)this.herd.vy[i]+=4}return true}
  // ------------------------------------------------------------------ frame
  frame(dt){
    dt=Math.max(1e-4,Math.min(dt,.05));this.time+=dt;this.U.time.value=this.time;
    const real=dt;if(this.slowT>0){this.slowT-=real;dt*=.35}
    this.dt=dt;
    if(this.state==='play'||this.state==='end'){
      const n=dt>.026?2:1;for(let i=0;i<n;i++)this.step(dt/n);
    }
    this.view(real);this.herd.lookX=this.cam.position.x;this.herd.lookZ=this.cam.position.z;
    if(this.state!=='pause')this.herd.draw(dt,this.time);this.fx.update(this.state==='pause'?0:dt);
    this.r.render(this.scene,this.cam);
  }
  step(dt){
    const H=this.herd,W=this.W,D=this.D,S=this.S;S.time+=dt;
    if(this.state==='play'&&!this.menu)this.aim();else if(this.menu)this.menuAim();
    S.ring=Math.min(5.5,.45*Math.sqrt(H.active)*.86+.4);
    const z=this.zoom>0;if(z){this.zoom-=dt;if(Math.random()<.5){const i=Math.random()*H.n|0;if(H.st[i]===ST.RUN)this.fx.p(1,H.x[i],H.y[i]+.6,H.z[i],{c:[0xffe14a,0xff7ad0,0x7affea][i%3],s:.4,s2:.1,T:.5,vy:2})}}
    const sp=S.speed,cl=S.climb;if(z){S.speed*=1.45;S.climb*=1.5;S.grip*=1.12}
    this.floodT-=dt;if(this.floodT<=0){this.floodT=.13;const v=[];const st=Math.max(1,Math.floor(H.n/26));for(let i=Math.random()*st|0;i<H.n;i+=st)if(H.st[i]===ST.RUN&&!H.climbing[i]&&Math.abs(H.z[i]-H.cz)<18)v.push([H.x[i],H.z[i]]);if(H.pile.on)for(let k=0;k<Math.min(8,H.pile.raw/8|0);k++)v.push([H.pile.x,H.pile.z]);W.flood(D,H.cx,H.cz,v)}
    H.step(dt,W,D,S);if(z){S.speed=sp;S.climb=cl;S.grip/=1.12}
    this.things(dt);
  }
  menuAim(){const t=this.time,D=this.D,C=this.C;const a=t*.5;D.x=Math.sin(a)*4.5;D.z=C.startZ-1.5+Math.sin(a*2)*2.2;D.y=0;D.wall=false;D.nx=D.nz=0;if(t%16>9){D.x=0;D.z=C.startZ-1;D.y=4.2}this.after()}
  cry(x,y,z,txt,c){this.emit('pop',x,y,z,txt,c)}
  gain(c,x,y,z){this.comboT=1.9;this.comboN++;const m=1+Math.min(9,Math.floor(this.comboN/6));const v=c*m;this.coins+=v;this.zoomC=Math.min(1,this.zoomC+c*.006);this.cry(x,y,z,'+'+v,m>1?1:0);if(this.comboN%6===0&&m>1)this.emit('combo',m)}
  things(dt){
    const H=this.herd,C=this.C,fx=this.fx,W=this.W,D=this.D,cz=H.cz;
    // a cat that is stuck far from the herd is put back into it
    this.lostT=(this.lostT||0)-dt;if(this.lostT<=0){this.lostT=1;for(let i=0;i<H.n;i++){if(H.st[i]!==ST.RUN&&H.st[i]!==ST.AIR)continue;const far=Math.hypot(H.x[i]-H.cx,H.z[i]-H.cz)>17&&Math.hypot(H.x[i]-D.x,H.z[i]-D.z)>9;if(far&&Math.hypot(H.vx[i],H.vz[i])<2||H.y[i]<-3){H.lost[i]++;if(H.lost[i]>2||H.y[i]<-3){H.lost[i]=0;let j=-1;for(let k=0;k<40&&j<0;k++){const q=Math.random()*H.n|0;if(H.st[q]===ST.RUN&&Math.abs(H.z[q]-H.cz)<8)j=q}if(j>=0){H.x[i]=H.x[j];H.y[i]=H.y[j]+.6;H.z[i]=H.z[j];H.vx[i]=H.vz[i]=0}}}else H.lost[i]=0}}
    // sleeping cats wake when the herd or the dot comes near
    for(let i=0;i<H.n;i++){if(H.st[i]!==ST.SLEEP||Math.abs(H.z[i]-cz)>45)continue;let hit=false;const r=1.5+this.meta.up.magnet*.3;H.near(H.x[i],H.z[i],r,(j)=>{if(H.st[j]!==ST.SLEEP&&H.st[j]!==ST.BOX&&Math.abs(H.y[j]-H.y[i])<1.4)hit=true});if(!hit&&Math.hypot(D.x-H.x[i],D.z-H.z[i])<.8&&Math.abs(D.y-H.y[i])<1&&this.moved&&Math.hypot(H.cx-H.x[i],H.cz-H.z[i])<14)hit=true;
      if(hit){H.wake(i);fx.p(2,H.x[i],H.y[i]+1.1,H.z[i],{c:0xff5d8f,s:.5,s2:.7,vy:2.2,T:.8,r:0});this.joinN=(this.joinN||0)+1;this.joinT=.35;this.snd('meow',.5);this.zoomC=Math.min(1,this.zoomC+.004)}
      else if(Math.random()<dt*.22&&!(i%3))fx.p(7,H.x[i],H.y[i]+1,H.z[i],{c:0xffffff,s:.25,s2:.5,vy:.9,vx:.3,T:1.4,r:0,a:.8})}
    if(this.joinT>0){this.joinT-=dt;if(this.joinT<=0){this.emit('join',this.joinN);this.joinN=0}}
    this.maxCats=Math.max(this.maxCats,H.active);
    // tower record
    if(H.pile.on&&H.pile.raw>6&&H.topY-H.pile.y0>this.maxH&&H.topI>=0)this.maxH=H.topY-H.pile.y0;
    // props
    if(this.comboT>0){this.comboT-=dt;if(this.comboT<=0)this.comboN=0}
    for(const p of C.props){
      if(p.st===3)continue;
      if(p.st===0){
        if(Math.abs(p.z-cz)>34)continue;let n=0;const r=p.P.r+.35;let vx=0,vz=0;
        H.near(p.x,p.z,r,(j)=>{const s=H.st[j];if(s!==ST.SLEEP&&s!==ST.BOX&&Math.abs(H.y[j]-p.y)<Math.max(1.3,p.P.h)){n++;vx+=H.vx[j];vz+=H.vz[j]}});
        if(n>0&&p.jig<=0&&n>=p.need*.4){p.jig=.4}
        if(p.jig>0){p.jig-=dt;Q2.setFromEuler(E.set(Math.sin(p.jig*40)*.08*p.jig,p.ry,Math.cos(p.jig*37)*.1*p.jig));p.q.copy(Q2);this.setProp(p);this.kinds[p.t].m.instanceMatrix.needsUpdate=true}
        if(n>=p.need)this.knock(p,vx/n,vz/n);
      }else if(p.st===1){
        p.t0+=dt;p.vy-=22*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const fl=W.hRaw(p.x,p.z),r=Math.min(.6,p.P.h*.3);const gy=(fl>-5?fl:-9)+0;
        if(p.y<gy+r*.6&&fl>-5){if(p.vy<-2.5){fx.dust(p.x,gy,p.z,p.P.need>8?8:3,p.P.need>8?1.4:.7);this.snd(p.P.need>8?'crash':'thud',p.P.need>8?.9:.4)}p.y=gy+r*.6;p.vy*=-.32;p.vx*=.6;p.vz*=.6;p.w*=.5;if(p.t==='pot'&&p.t0>.1){p.t0=9;fx.burst(4,p.x,gy+.3,p.z,8,{cs:[0xd9704a,0xb5553a,T0(this)],sp:3,up:4,s:.3,T:.7,floor:gy+.1});this.snd('smash',.5)}}
        if(p.y<-1.4&&fl<=-5&&!p.wet){p.wet=1;W.splash(p.x,p.z);p.t0=9}
        Q2.setFromAxisAngle(tmp.set(p.ax,0,p.az),p.w*dt);p.q.premultiply(Q2);
        if(p.t0>1.7)p.s=Math.max(0,p.s-dt*3.5);if(p.s<=0){p.st=3;fx.dust(p.x,p.y,p.z,3,.6)}
        this.setProp(p);this.kinds[p.t].m.instanceMatrix.needsUpdate=true;
      }
    }
    // boxes full of kittens
    for(const b of C.boxes){if(b.st)continue;b.t+=dt;const hop=Math.max(0,Math.sin(b.t*7))*(Math.sin(b.t*1.1)>.2?1:0);b.m.position.y=hop*.35;b.m.rotation.z=Math.sin(b.t*14)*.05*hop;let n=0;H.near(b.x,b.z,1.9,j=>{if(H.st[j]===ST.RUN)n++});
      if(n>=3){b.st=1;b.m.visible=false;b.lab.off=1;fx.burst(4,b.x,1,b.z,22,{cs:[0xd9a05f,0xc08844,0xf5e3b8],sp:6,up:9,s:.6,T:1.2,floor:.1});fx.burst(1,b.x,1.4,b.z,10,{c:0xffe14a,sp:5,up:8,s:.5});this.snd('box',1);this.shake=Math.max(this.shake,.25);
        for(let k=0;k<b.n;k++){const a=k*2.4;const i=H.add(b.x+Math.cos(a)*.6,.8+k*.04,b.z+Math.sin(a)*.6,ST.AIR,this.pickBreed());if(i<0)break;H.active++;H.vx[i]=Math.cos(a)*4;H.vz[i]=Math.sin(a)*4;H.vy[i]=8+Math.random()*6;H.shock[i]=2}
        this.emit('join',b.n);this.gain(5,b.x,2.5,b.z);this.snd('meow',1)}}
    for(const p of C.pickups){if(p.got)continue;p.m.rotation.y+=dt*2;p.m.position.y=p.y+.5+Math.sin(this.time*3)*.15;let n=0;H.near(p.x,p.z,1.4,j=>{if(H.st[j]!==ST.SLEEP&&Math.abs(H.y[j]-p.y)<1.2)n++});if(n){p.got=1;p.m.visible=false;this.bat=Math.min(this.batMax+20,this.bat+15);fx.burst(1,p.x,p.y+1,p.z,14,{c:0x6affa0,sp:4,up:7});this.cry(p.x,p.y+2,p.z,'+15s',2);this.snd('power',1)}}
    if(C.gold&&!C.gold.got){const p=C.gold;p.m.rotation.y=Math.sin(this.time*2)*.25;p.m.position.y=p.y+Math.abs(Math.sin(this.time*3))*.2;if(Math.random()<dt*5)fx.p(1,p.x+(Math.random()-.5)*1.6,p.y+1+Math.random(),p.z,{c:0xffe89a,s:.3,s2:0,T:.7,vy:1});let n=0;H.near(p.x,p.z,1.7,j=>{if(H.st[j]!==ST.SLEEP&&Math.abs(H.y[j]-p.y)<1.2)n++});if(n){p.got=1;p.m.visible=false;fx.burst(1,p.x,p.y+1,p.z,26,{cs:[0xffe14a,0xff4f7f,0xffffff],sp:6,up:10,s:.6,T:1.4});this.snd('gold',1);this.goldGot=true;this.emit('gold',p)}}
    for(const p of C.pads){p.t-=dt;H.near(p.x,p.z,1.7,j=>{if(H.st[j]===ST.RUN&&H.y[j]<1.2){H.st[j]=ST.AIR;H.t[j]=0;H.shock[j]=2;const h=p.H+1.6;H.vy[j]=Math.sqrt(2*G*h);const T=2*H.vy[j]/G*.62;H.vx[j]=(Math.random()-.5)*3;H.vz[j]=-5.6/T*1.25;if(p.t<=0){p.t=.25;this.snd('boing',.7)}}})}
    this.towers(dt);this.dogs(dt);this.people(dt);this.finale(dt);
    for(const b of C.boats)b.m.position.y=-1.4+Math.sin(this.time*1.3+b.x)*.1,b.m.rotation.z=Math.sin(this.time+b.x)*.05;
    // clock
    if(this.state==='play'&&!this.menu&&this.moved){this.bat-=dt;if(this.bat<=0){this.bat=0;this.finish(false)}}
  }
  knock(p,vx,vz){
    p.st=1;p.t0=0;const v=Math.hypot(vx,vz)||1,big=p.P.need>8;const ux=vx/v,uz=vz/v;p.vx=ux*(big?3:5)+(Math.random()-.5)*2;p.vz=uz*(big?3:5)+(Math.random()-.5)*2;p.vy=big?6.5:5.5+Math.random()*3;p.w=(big?3.2:7)*(1+Math.random()*.5);p.ax=uz;p.az=-ux;
    if(p.cells)W0(this,p.cells);
    this.knocked++;this.gain(p.P.coin,p.x,p.y+p.P.h+.4,p.z);this.fx.dust(p.x,p.y,p.z,big?9:4,big?1.3:.7);this.snd(big?'bonk':'tock',big?1:.6);if(big)this.shake=Math.max(this.shake,.3);
    if(p.t==='tram'){this.shake=.7;this.emit('toast','tram')}
    if(p.P.spout){this.spouts=(this.spouts||[]);this.spouts.push({x:p.x,z:p.z,t:5})}
  }
  towers(dt){
    const H=this.herd,fx=this.fx,W=this.W;
    for(const t of this.C.towers){
      if(t.st===0){let n=0;if(Math.abs(H.cz-t.z)<26)H.near(t.x,t.z,4.6,j=>{if(H.climbing[j]||H.y[j]>.8&&H.st[j]===ST.RUN)n++});
        const ok=n>=t.need*.86;t.n=n;t.pr=clamp(t.pr+(ok?dt/1.15:-dt*.8),0,1);t.m.rotation.x=-t.pr*.11-Math.sin(this.time*33)*.012*(t.pr>0?1:0);if(ok&&Math.random()<dt*14)fx.dust(t.x+(Math.random()-.5)*4,0,t.z+2,1,1);if(ok&&!t.cr){t.cr=1;this.snd('creak',1)}if(!ok&&t.pr<=0)t.cr=0;
        if(t.pr>=1){t.st=1;t.a=.11;t.va=.35;W.set(t.x-2,t.g,4,4,0,3);t.lab&&(t.lab.off=1);this.snd('fall',1);this.shake=.4;this.emit('toast','timber')}
      }else if(t.st===1){
        t.va+=(1.2+Math.sin(t.a)*5.2)*dt;t.a+=t.va*dt;t.m.rotation.x=-t.a;
        H.near(t.x,t.z,5,j=>{if(H.y[j]>1.5){H.st[j]=ST.AIR;H.t[j]=0;H.vz[j]=-(2+H.y[j]*.8);H.vy[j]=5+Math.random()*3;H.shock[j]=2}});
        if(t.a>=PI/2-.02){t.a=PI/2-.02;t.st=2;t.m.rotation.x=-t.a;t.m.position.y=-.55;this.shake=1.1;this.slowT=.35;this.snd('boom',1);const z0=t.z-2;for(let k=0;k<t.H;k+=1.2)fx.dust(t.x,.3,z0-k,5,2,0xfff3e0,5);fx.burst(4,t.x,1,z0-t.H*.6,30,{cs:[0xe3c9a0,0xc9a581,0xffffff],sp:9,up:11,s:.55,T:1.3});
          // the bridge
          const g0=Math.floor(-z0);W.set(t.x-2,g0,4,Math.min(13,t.span+4),1.0,9);W.set(t.x-3,g0,1,1,0);this.gain(50,t.x,4,t.z-6);
          for(let i=0;i<H.n;i++)if(Math.abs(H.x[i]-t.x)<2.4&&-H.z[i]>g0&&-H.z[i]<g0+t.H&&H.y[i]<1)H.y[i]=1.05;
          this.floodT=0}
      }
    }
  }
  dogs(dt){
    const H=this.herd,fx=this.fx;
    for(const d of this.C.dogs){if(d.st===2)continue;d.t+=dt;
      if(d.st===0){
        let n=0;H.near(d.x,d.z,9.5,j=>{if(H.st[j]===ST.RUN||H.st[j]===ST.AIR)n++});d.n=n;
        if(n>=d.need){d.st=1;d.t=0;d.lab.off=1;this.snd('whine',1);this.gain(25,d.x,4,d.z);this.emit('toast','dog');fx.burst(1,d.x,3,d.z,12,{c:0xffe14a,up:8});continue}
        let tx=d.x0+Math.sin(this.time*.7+d.x0)*3,tz=d.z0;if(n>0){let bx=0,bd=99;H.near(d.x,d.z,9,(j,dx,dz)=>{const q=Math.hypot(dx,dz);if(q<bd&&H.st[j]===ST.RUN){bd=q;bx=j}});if(bd<9){tx=H.x[bx];tz=Math.min(d.z0+7,Math.max(d.z0-4,H.z[bx]))}
          if(d.t>1.5&&bd<5.5){d.t=0;d.bark=.35;this.snd('bark',1);fx.p(5,d.x,1.6,d.z,{s:1,s2:11,T:.4,c:0xffffff,a:.6,r:0});this.shake=Math.max(this.shake,.18);H.near(d.x,d.z,5.2,(j,dx,dz)=>H.scare(j,dx,dz,6))}}
        const dx=tx-d.x,dz=tz-d.z,l=Math.hypot(dx,dz);if(l>.3){const v=Math.min(n?4.2:1.4,l*2);const nx=d.x+dx/l*v*dt,nz=d.z+dz/l*v*dt;if(Math.abs(this.W.hRaw(nx,nz))<.1){d.x=nx;d.z=nz}d.ry=lerpA(d.ry,Math.atan2(dx,dz),dt*6)}
      }else{d.z-=13*dt;d.ry=lerpA(d.ry,PI,dt*9);if(d.t>.1&&Math.random()<dt*18)fx.dust(d.x,0,d.z+1,1,.9);if(d.t>2.2){d.st=2;d.m.visible=false}}
      d.bark=Math.max(0,(d.bark||0)-dt);d.m.position.set(d.x,Math.abs(Math.sin(this.time*(d.st?22:7)))*(d.st?.4:.12)+d.bark*1.4,d.z);d.m.rotation.set(-d.bark*.7,d.ry,0);d.lab.x=d.x;d.lab.z=d.z;d.lab.have=d.n;
    }
  }
  people(dt){
    const H=this.herd;
    for(const h of this.C.humans){if(Math.abs(h.z-H.cz)>40)continue;h.t+=dt;
      let n=0,vx=0,vz=0,ty=0;H.near(h.x,h.z,1.35,j=>{if(H.st[j]===ST.RUN||H.st[j]===ST.AIR){n++;vx+=H.vx[j];vz+=H.vz[j];ty=Math.max(ty,H.y[j])}});
      if(h.st===0){h.a+=Math.sin(h.t*.6+h.x0)*dt*1.2;const nx=h.x+Math.sin(h.a)*1.1*dt,nz=h.z+Math.cos(h.a)*1.1*dt;if(Math.abs(this.W.hRaw(nx,nz))<.1&&Math.hypot(nx-h.x0,nz-h.z0)<5){h.x=nx;h.z=nz}else h.a+=PI*.8*dt*6;h.m.position.set(h.x,Math.abs(Math.sin(h.t*7))*.07,h.z);h.m.rotation.set(0,h.a,Math.sin(h.t*7)*.05);
        if(n>=5){h.st=1;h.t=0;h.y=.4;h.life=4.5+Math.random()*3;this.gain(8,h.x,3,h.z);this.fx.burst(2,h.x,2,h.z,9,{c:0xff5d8f,sp:2.5,up:6,g:5,s:.5});this.snd('wow',.8)}
      }else if(h.st===1){ // carried away on a sea of cats
        if(n){h.x+=(vx/n)*dt*.95;h.z+=(vz/n)*dt*.95;H.near(h.x,h.z,2.4,(j,dx,dz)=>{if(H.st[j]===ST.RUN){h.x+=dx*dt*.25;h.z+=dz*dt*.25}})}
        const g=Math.max(0,this.W.hRaw(h.x,h.z));h.y=lerp(h.y,Math.max(g,ty)+.75,Math.min(1,dt*10));h.m.position.set(h.x,h.y+Math.sin(h.t*13)*.08,h.z+0);h.m.rotation.set(-1.45+Math.sin(h.t*9)*.12,h.t*.9,0,'YXZ');if(Math.random()<dt*3)this.fx.p(2,h.x,h.y+.5,h.z,{c:0xff5d8f,s:.35,s2:.5,vy:2,T:.8,r:0});
        if(h.t>h.life||n<2&&h.t>1){h.st=2;h.t=0;h.y=g}
      }else{h.m.rotation.set(0,h.a,0);h.m.position.set(h.x,Math.abs(Math.sin(h.t*6))*.35+Math.max(0,this.W.hRaw(h.x,h.z)),h.z)}
    }
  }
  finale(dt){
    const F=this.F,H=this.herd,fx=this.fx;if(!F)return;const t=this.time;
    if(F.st===0){
      F.m.position.y=F.y+1.9+Math.sin(t*1.4)*.12;F.m.rotation.y=Math.sin(t*.6)*.35+ (F.pr>0?Math.sin(t*30)*.06:0);
      const on=H.topI>=0&&H.pile.on&&!H.pile.roof&&Math.hypot(H.pile.x-F.x,H.pile.z-F.z)<1.6&&H.topY>F.y-(F.pr>0?1.7:1.15);F.pr=clamp(F.pr+(on?dt/.9:-dt*.4),0,1);F.on=on;
      if(on&&!F.g){F.g=1;this.snd('catch',1);this.emit('toast','hold')}if(!on&&F.pr<=0)F.g=0;
      if(F.pr>=1){F.st=1;F.t=0;this.snd('win',1);this.slowT=.7;this.shake=.6;F.rope.visible=false;F.lab&&(F.lab.off=1);this.won=true;this.state='end';this.maxH=Math.max(this.maxH,F.y+1);fx.burst(1,F.x,F.y+1.5,F.z,40,{cs:[0xffe14a,0xff4f7f,0x5ce0ff,0xffffff],sp:9,up:10,s:.7,T:1.8})}
    }else{
      F.t+=dt;const y=Math.max(1.6,F.y+1.9-F.t*F.t*3.2);F.m.position.y=y;F.m.rotation.z=Math.sin(F.t*9)*.12;F.m.rotation.y+=dt*1.2;if(y<=1.65&&!F.land){F.land=1;this.shake=1;this.snd('boom',.8);fx.dust(F.x,0,F.z,26,2.4,0xffffff,8);H.near(F.x,F.z,4.5,(j,dx,dz)=>{if(H.st[j]!==ST.SLEEP){H.st[j]=ST.AIR;H.t[j]=0;H.vy[j]=7+Math.random()*7;H.vx[j]=dx*2.6;H.vz[j]=dz*2.6}});this.D.x=F.x;this.D.z=F.z+3.8;this.D.y=0;this.after()}
      if(!F.land){this.D.y=y;this.floodT=0}else{this.D.x=F.x+Math.sin(t*1.6)*5;this.D.z=F.z+Math.cos(t*1.6)*4.4;this.after();if(Math.random()<dt*24)fx.p(6,F.x+(Math.random()-.5)*14,9+Math.random()*3,F.z+(Math.random()-.4)*12,{c:[0xffb52e,0xff8a5c,0xffe08a][Math.random()*3|0],s:.7,T:2.4,vy:-2,g:5,vr:3,floor:.2});const i=Math.random()*H.n|0;if(H.st[i]===ST.RUN&&Math.random()<dt*50)H.vy[i]=8}
      if(F.t>3.2&&!this.done)this.finish(true)
    }
  }
  finish(win){if(this.done)return;this.done=true;this.state='end';this.won=win;const cats=this.herd.active,tot=this.total;
    const s=win?1+(cats>=tot*.8?1:0)+(this.knocked>=Math.ceil(this.propN*.28)?1:0):0;const left=win?Math.round(this.bat):0;
    this.emit('end',{win,stars:s,cats,tot,knocked:this.knocked,props:this.propN,coins:Math.round(this.coins),left,bonus:win?left*2+cats+this.plan.n*5:0,height:this.maxH,fishNear:!win&&Math.abs(this.herd.cz-this.F.z)<16,prog:clamp((this.C.startZ-this.herd.cz)/(this.C.startZ-this.F.z),0,1)})}
  view(dt){
    const H=this.herd,D=this.D,P=H.pile,c=this.cam;
    const h=P.on?P.Ht:0,near=this.state==='end'&&this.won;
    this.hh=lerp(this.hh||0,h,1-Math.exp(-dt*2.2));
    const want=this.menu?(this.port?21:15):(this.port?24:20.5)+Math.sqrt(H.active)*.42+this.hh*1.22+(near?-3:0);this.dist=lerp(this.dist,want,1-Math.exp(-dt*1.8));
    const bx=this.locked?.3:.22;const fx=clamp(H.cx*(1-bx)+D.x*bx,-10,10),fz=H.cz*(1-bx)+D.z*bx-3.6,fy=H.cy*.4+this.hh*.46+Math.max(0,Math.min(H.cy,20))*.3;
    const k=1-Math.exp(-dt*3.2);this.focus.x+=(fx-this.focus.x)*k;this.focus.y+=(fy-this.focus.y)*k;this.focus.z+=(fz-this.focus.z)*k;
    const pit=this.menu?.5:(.8-Math.min(.34,this.hh*.034)),yaw=this.menu?Math.sin(this.time*.12)*.35:0;
    const f=this.focus;if(this.shake>0)this.shake=Math.max(0,this.shake-dt*1.7);const s=this.shake*this.shake*.9;
    c.position.set(f.x+Math.sin(yaw)*Math.cos(pit)*this.dist+(Math.random()-.5)*s,f.y+Math.sin(pit)*this.dist+(Math.random()-.5)*s,f.z+Math.cos(yaw)*Math.cos(pit)*this.dist);
    if(this.menu){c.lookAt(f.x+(this.port?0:-4.4),f.y+(this.port?2.2:1.2),f.z)}else c.lookAt(f.x,f.y+.5,f.z);c.updateMatrixWorld();
    const T=this.T;if(T){this.sun.target.position.set(f.x,0,f.z-3);this.sun.position.set(f.x+17,34,f.z+13);const e=Math.min(46,this.dist*1.02+4),sc=this.sun.shadow.camera;if(Math.abs((this._e||0)-e)>2){this._e=e;sc.left=-e*.95;sc.right=e*.95;sc.top=e*.85;sc.bottom=-e*.7;sc.updateProjectionMatrix()}}
    this.sea.position.x=0;this.sea.position.z=f.z;this.wm.uniforms.cp.value.copy(c.position);
    // laser
    const p=1+Math.sin(this.time*18)*.08,sz=Math.max(1.7,this.dist*.085)*p;const y=Math.max(D.y,-.5)+.12;this.dot.position.set(D.x,y,D.z);this.dot.scale.setScalar(sz);this.core.position.copy(this.dot.position);this.core2.position.copy(this.dot.position);const q=this.dist*.034;this.core.scale.setScalar(q);this.core2.scale.setScalar(q);this.pl.position.set(D.x+D.nx*.6,y+.9,D.z+D.nz*.6);
    const a=tmp.set(this.port?.35:.55,-1.25,.2).unproject(c),b=this.dot.position,vd=tmp2.copy(b).sub(a);const A=this.beam.geometry.attributes.position.array;const n=vd.clone().normalize().cross(b.clone().sub(c.position).normalize()).normalize();const w0=.012,w1=.12*this.dist/24;
    A[0]=a.x-n.x*w0;A[1]=a.y-n.y*w0;A[2]=a.z-n.z*w0;A[3]=a.x+n.x*w0;A[4]=a.y+n.y*w0;A[5]=a.z+n.z*w0;A[6]=b.x+n.x*w1;A[7]=b.y+n.y*w1;A[8]=b.z+n.z*w1;A[9]=b.x-n.x*w1;A[10]=b.y-n.y*w1;A[11]=b.z-n.z*w1;this.beam.geometry.attributes.position.needsUpdate=true;
    const off=this.bat<=0&&!this.menu&&!this.won;this.dot.visible=this.core.visible=this.core2.visible=this.beam.visible=!off;this.pl.visible=!off;
    this.ambient(dt);
  }
  ambient(dt){const T=this.T;if(!T||T.fx==='none')return;const f=this.focus,fx=this.fx;const n=T.fx==='snow'?26:T.fx==='firefly'?9:6;if(Math.random()<dt*n){const x=f.x+(Math.random()-.5)*34,z=f.z+(Math.random()-.5)*30+3;
    if(T.fx==='snow')fx.p(3,x,14,z,{c:0xffffff,s:.35,T:4.5,vy:-3,vx:-1,dr:0,a:.9});else if(T.fx==='petal')fx.p(4,x+6,10,z,{c:[0xffb8d0,0xffe0ea,0xfff2c0][Math.random()*3|0],s:.22,T:5,vy:-1.6,vx:-1.7,dr:0,vr:3});else if(T.fx==='firefly')fx.p(3,x,1+Math.random()*7,z,{c:[0xffe07a,0xff8ad8,0x7af0ff][Math.random()*3|0],s:.5,s2:.1,T:2.6,vy:.6,vx:Math.random()-.5,dr:0});else fx.p(4,x,12,z,{c:[0xff4058,0xffc145,0x34c3c9,0xb765e0][Math.random()*4|0],s:.26,T:5,vy:-2.4,vx:.6,dr:0,vr:7})}}
}
const lerpA=(a,b,t)=>{let d=b-a;d-=Math.round(d/6.2832)*6.2832;return a+d*Math.min(1,t)};
const T0=g=>g.T.leaf[0],W0=(g,c)=>{g.W.set(c[0],c[1],c[2],c[3],0);g.floodT=0};
let _h;function hull(){if(_h)return _h;const g=new THREE.BoxGeometry(2,1,5.4,2,1,8);const p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const t=Math.abs(z)/2.7;x*=(1-Math.pow(t,3)*.9)*(y<0?.62:1);y+=.5+t*t*.45;p.setXYZ(i,x,y,z)}g.computeVertexNormals();return _h=g}
