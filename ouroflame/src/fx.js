// Fire: the ribbon a dragon leaves, the ring that bursts, sparks, shots, warnings on the sky.
import * as T from 'three';
import {TAU,clamp,rnd,hyp,lerp,hex} from './lib.js';
import {LIGHT} from './dragons.js';
const PM={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,side:T.DoubleSide,glslVersion:T.GLSL3};
const NS='uniform sampler2D uNoise;uniform float uT;';
// heat palette shared by every flame: k 0 orange, 1 gold, 2 white-blue, 3 violet (cursed)
const PAL=`vec3 fire(float f,float k){vec3 a=mix(vec3(.75,.07,.02),vec3(1.,.36,.05),smoothstep(0.,.45,f));a=mix(a,vec3(1.15,.85,.42),smoothstep(.5,1.,f));
vec3 b=mix(vec3(.85,.2,.02),vec3(1.12,.6,.12),smoothstep(0.,.45,f));b=mix(b,vec3(1.22,1.,.62),smoothstep(.5,1.,f));
vec3 c=mix(vec3(.12,.25,1.),vec3(.35,.8,1.2),smoothstep(0.,.45,f));c=mix(c,vec3(.85,1.1,1.25),smoothstep(.5,1.,f));
vec3 d=mix(vec3(.22,.03,.5),vec3(.65,.2,1.1),smoothstep(0.,.5,f));d=mix(d,vec3(1.1,.75,1.25),smoothstep(.5,1.,f));
return k<1.?mix(a,b,k):k<2.?mix(b,c,k-1.):mix(c,d,clamp(k-2.,0.,1.));}`;
export class Ribbon{ // flat flame + a standing one, from a list of points {x,z,d}
  constructor(scene,max=260){this.max=max;const g=new T.BufferGeometry(),n=max*4;this.p=new Float32Array(n*3);this.u=new Float32Array(n*4);g.setAttribute('position',new T.BufferAttribute(this.p,3).setUsage(T.DynamicDrawUsage));g.setAttribute('a',new T.BufferAttribute(this.u,4).setUsage(T.DynamicDrawUsage));const ix=[];for(let i=0;i<max-1;i++)for(const o of[0,2]){const a=i*4+o;ix.push(a,a+1,a+4,a+4,a+1,a+5)}g.setIndex(ix);this.g=g;
    this.m=new T.Mesh(g,new T.ShaderMaterial({...PM,uniforms:{...LIGHT,k:{value:0},near:{value:0}},vertexShader:'in vec4 a;out vec4 v;out vec3 w;void main(){v=a;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`precision highp float;in vec4 v;in vec3 w;out vec4 o;uniform float k,near;${NS}${PAL}
void main(){float y=v.x,s=v.y,age=v.z;float n=texture(uNoise,vec2(s*.035+uT*.1,y*.16+uT*.05)).r*.6+texture(uNoise,vec2(s*.09+uT*.35,y*.3)).g*.4;float e;
 if(v.w<.5){float q=abs(y);e=(1.-q)*1.5-(.75-n*.95)*(.6+age*1.4);}else{float q=y;e=(1.-q)*1.25-(.9-n*1.1)*(.55+age);}
 e=clamp(e,0.,1.);if(e<.01)discard;float a=smoothstep(0.,.3,e)*smoothstep(1.,.72,age);float hot=clamp(e*1.25-age*.35,0.,1.);vec3 c=fire(hot,k)*(1.+near*.6);o=vec4(c*a,a*mix(.75,.35,step(.5,v.w)));}`}));this.m.frustumCulled=false;this.m.renderOrder=6;scene.add(this.m)}
  // pts oldest first; L full length, hd head distance; w width; skip: metres right behind the head without flame
  set(pts,hd,L,w,skip,y=-.4){const n=Math.min(pts.length,this.max),o=pts.length-n,P=this.p,U=this.u;let m=0;for(let i=0;i<n;i++){const a=pts[o+i],b=pts[Math.min(pts.length-1,o+i+1)],c=pts[Math.max(0,o+i-1)];let dx=b.x-c.x,dz=b.z-c.z;const l=hyp(dx,dz)||1;dx/=l;dz/=l;const back=hd-a.d,age=clamp(back/L),t=clamp((back-skip)/6)*clamp((a.d-pts[0].d+.3)/7),ww=w*t*(1-.35*age),j=i*4;
      const q=(k,x,y,z,c0,flag)=>{const v=(j+k)*3,e=(j+k)*4;P[v]=x;P[v+1]=y;P[v+2]=z;U[e]=c0;U[e+1]=a.d;U[e+2]=age;U[e+3]=flag};
      q(0,a.x-dz*ww,y,a.z+dx*ww,-1,0);q(1,a.x+dz*ww,y,a.z-dx*ww,1,0);q(2,a.x,y-.3,a.z,0,1);q(3,a.x,y-.3+ww*1.9,a.z-ww*.3,1,1);m++}
    this.g.setDrawRange(0,Math.max(0,(m-1))*12);this.m.visible=m>1;for(const k of['position','a']){const t=this.g.attributes[k];t.clearUpdateRanges();t.addUpdateRange(0,m*4*t.itemSize);t.needsUpdate=true}}
  hide(){this.m.visible=false}}
class Burst{ // the closed ring: a wall of fire and a burning floor
  constructor(scene){const N=this.N=96;const g=new T.BufferGeometry();this.p=new Float32Array((N+1)*2*3);const u=new Float32Array((N+1)*2*2),ix=[];for(let i=0;i<=N;i++){u.set([i/N,0,i/N,1],i*4);if(i<N){const a=i*2;ix.push(a,a+1,a+2,a+2,a+1,a+3)}}g.setAttribute('position',new T.BufferAttribute(this.p,3));g.setAttribute('q',new T.BufferAttribute(u,2));g.setIndex(ix);
    const un=this.un={...LIGHT,t:{value:0},k:{value:0},L:{value:1},c:{value:new T.Vector2()},rad:{value:1}};
    this.w=new T.Mesh(g,new T.ShaderMaterial({...PM,uniforms:un,vertexShader:'in vec2 q;uniform float t;out vec2 v;void main(){v=q;vec3 p=position;float h=(1.-pow(1.-min(t*2.6,1.),3.))*11.*(1.-.25*t);p.y+=q.y*h;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:`precision highp float;in vec2 v;out vec4 o;uniform float t,k,L;${NS}${PAL}void main(){float n=texture(uNoise,vec2(v.x*L*.028,v.y*.35-uT*.9)).r*.6+texture(uNoise,vec2(v.x*L*.07,v.y*.6-uT*1.5)).g*.4;float e=clamp((1.-v.y)*1.35-(1.-n)*(.35+t*1.9)+.1*(1.-t),0.,1.);if(e<.01)discard;float a=smoothstep(0.,.35,e)*(1.-t*t);o=vec4(fire(min(1.,e*.82+.06*(1.-t)),k)*a*.98,a*.6);}`}));
    this.fg=new T.BufferGeometry();this.f=new T.Mesh(this.fg,new T.ShaderMaterial({...PM,uniforms:un,vertexShader:'in float e;out vec2 w;out float ed;void main(){w=position.xz;ed=e;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`precision highp float;in vec2 w;in float ed;out vec4 o;uniform float t,k,rad;uniform vec2 c;${NS}${PAL}void main(){vec2 q=w-c;float r=length(q)/rad,a=atan(q.y,q.x);float w1=t*2.2*(1.2-r),cs=cos(w1),sn=sin(w1);vec2 z=mat2(cs,sn,-sn,cs)*q;float n=texture(uNoise,z*.028+uT*.05).r*.6+texture(uNoise,z*.075-uT*.12).g*.4;float e=clamp(n*1.5-.25-abs(r-(1.-t*1.15))*.55+(.55-t)*.7,0.,1.);float A=smoothstep(.1,.75,e)*(1.-smoothstep(.35,.95,t))*(.3+.5*smoothstep(.35,1.,r));o=vec4(fire(e*.62,k)*A,A*.7);}`}));
    for(const m of[this.f,this.w]){m.frustumCulled=false;m.visible=false;m.renderOrder=5;scene.add(m)}this.t=9}
  fire(poly,k){const n=poly.length,N=this.N;let cx=0,cz=0,L=0;const cum=[0];for(let i=0;i<n;i++){const a=poly[i],b=poly[(i+1)%n];cx+=a.x/n;cz+=a.z/n;L+=hyp(b.x-a.x,b.z-a.z);cum.push(L)}let j=0,rad=0;for(let i=0;i<=N;i++){const d=i/N*L;while(j<n-1&&cum[j+1]<d)j++;const a=poly[j],b=poly[(j+1)%n],f=(d-cum[j])/((cum[j+1]-cum[j])||1),x=lerp(a.x,b.x,f),z=lerp(a.z,b.z,f);this.p.set([x,-1,z,x,-1,z],i*6);rad=Math.max(rad,hyp(x-cx,z-cz))}
    this.w.geometry.attributes.position.needsUpdate=true;const v=poly.map(p=>new T.Vector2(p.x,p.z));const tr=T.ShapeUtils.triangulateShape(v,[]);this.fg.setAttribute('position',new T.Float32BufferAttribute(poly.flatMap(p=>[p.x,-.9,p.z]),3));this.fg.setAttribute('e',new T.Float32BufferAttribute(poly.map(()=>1),1));this.fg.setIndex(tr.flat());this.un.c.value.set(cx,cz);this.un.rad.value=rad||1;this.un.L.value=L;this.un.k.value=k;this.t=0;this.w.visible=this.f.visible=true;return{x:cx,z:cz,r:rad}}
  update(dt){if(this.t>1){if(this.w.visible)this.w.visible=this.f.visible=false;return}this.t+=dt/.95;this.un.t.value=Math.min(1,this.t)}}
const PN=1100;
export class Fx{
  constructor(scene){this.scene=scene;this.bursts=[0,1,2,3,4].map(()=>new Burst(scene));this.bi=0;
    // sparks
    const q=new T.PlaneGeometry(1,1),mk=(n,at)=>{const g=new T.InstancedBufferGeometry();g.index=q.index;g.setAttribute('position',q.attributes.position);const o={};for(const k in at){o[k]=new T.InstancedBufferAttribute(new Float32Array(n*at[k]),at[k]).setUsage(T.DynamicDrawUsage);g.setAttribute(k,o[k])}g.instanceCount=0;return[g,o]};
    [this.pg,this.pa]=mk(PN,{a:4,b:4});this.P=[];this.pi=0;for(let i=0;i<PN;i++)this.P.push({t:9,l:1});
    this.pm=new T.Mesh(this.pg,new T.ShaderMaterial({...PM,uniforms:LIGHT,vertexShader:'in vec4 a,b;out vec2 q;out vec4 v;void main(){q=position.xy*2.;v=b;float c=cos(b.w),s=sin(b.w);vec2 p=mat2(c,s,-s,c)*position.xy*a.w;vec4 e=viewMatrix*vec4(a.xyz,1.);e.xy+=p;gl_Position=projectionMatrix*e;}',fragmentShader:`precision highp float;in vec2 q;in vec4 v;out vec4 o;${NS}${PAL}
void main(){float r=length(q);if(r>1.)discard;float ty=floor(v.x),t=v.y,k=v.z;float a;vec3 c;
 if(ty<.5){float n=texture(uNoise,q*.17+v.w*.31+t*.15).r;float e=clamp((1.-r)*1.7-(1.-n)*(.5+t*1.5),0.,1.);a=smoothstep(0.,.4,e)*(1.-t*t);c=fire(clamp(e*1.1+.15-t*.5,0.,1.),k);o=vec4(c*a,a*.55);}
 else if(ty<1.5){a=pow(1.-r,1.6)*(1.-t);c=fire(.75-.3*t,k);o=vec4(c*a*1.6,a*.2);}
 else if(ty<2.5){float n=texture(uNoise,q*.2+v.w*.2).r;a=smoothstep(1.,.2,r)*n*(1.-t)*.55;c=k>2.5?vec3(.16,.08,.26):k>1.5?vec3(.85,.93,1.):vec3(.75,.68,.72);o=vec4(c*a,a);}
 else if(ty<3.5){float s=max(1.-abs(q.x)*(5.+t*8.)-abs(q.y),1.-abs(q.y)*(5.+t*8.)-abs(q.x));a=clamp(s*2.,0.,1.)*(1.-t);c=fire(.9,k);o=vec4(c*a*1.5,a*.2);}
 else{float w=.08+.12*(1.-t);a=smoothstep(w,0.,abs(r-.86+w*.3))*(1.-t);c=fire(.8,k);o=vec4(c*a*1.2,a*.2);}}`}));this.pm.frustumCulled=false;this.pm.renderOrder=8;scene.add(this.pm);
    // warnings and target rings lying on the flight plane
    [this.dg,this.da]=mk(64,{a:4,b:4,c:4});this.D=[];this.dm=new T.Mesh(this.dg,new T.ShaderMaterial({...PM,uniforms:LIGHT,vertexShader:'in vec4 a,b,c;out vec2 q;out vec4 v,k;void main(){q=position.xy*2.;v=b;k=c;float s=sin(a.z),e=cos(a.z);vec2 p=position.xy*vec2(a.w,b.x);vec3 w=vec3(a.x+e*p.x+s*p.y,-.8,a.y-s*p.x+e*p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:`precision highp float;in vec2 q;in vec4 v,k;out vec4 o;uniform float uT;void main(){float ty=v.y,f=v.z,A=v.w;float a;
 if(ty<.5){float e=max(abs(q.x),0.);float ed=smoothstep(1.,.86,e);a=(.16+.26*step((q.y+1.)*.5,f)+.7*smoothstep(.8,.97,e))*ed*(.7+.3*step(.45,fract(q.y*6.-uT*3.)));a*=smoothstep(1.,.9,abs(q.y));}
 else if(ty<1.5){float r=length(q);if(r>1.)discard;a=smoothstep(.07,.0,abs(r-.95))+.13+.3*step(r,f);}
 else if(ty<2.5){float r=length(q);if(r>1.)discard;float an=atan(q.y,q.x);a=smoothstep(.05,.015,abs(r-.94))*step(.42,fract(an*k.w/6.2832-uT*.35))*1.1+smoothstep(.75,1.,r)*.12;}
 else if(ty<3.5){float r=length(q);if(r>1.)discard;float an=atan(q.x,q.y)/6.2832+.5;float g=smoothstep(.09,.05,abs(r-.88));a=g*(step(an,f)*.95+.3);}
 else{float r=length(q);if(r>1.)discard;a=pow(1.-r,1.5)*f;}
 a*=A;o=vec4(k.rgb*a,a*(ty>3.5?.0:.45));}`}));this.dm.frustumCulled=false;this.dm.renderOrder=3;scene.add(this.dm);
    // shots
    [this.sg,this.sa]=mk(150,{a:4,b:4});this.sm=new T.Mesh(this.sg,new T.ShaderMaterial({...PM,uniforms:LIGHT,vertexShader:'in vec4 a,b;out vec2 q;out vec4 v;void main(){q=position.xy*2.;v=b;float s=sin(a.w),c=cos(a.w);vec2 p=position.xy*vec2(1.,b.y)*a.z*2.6;p.y-=(b.y-1.)*a.z*.9;vec3 w=vec3(a.x+c*p.x+s*p.y,.4,a.y-s*p.x+c*p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:`precision highp float;in vec2 q;in vec4 v;out vec4 o;${NS}${PAL}void main(){float ty=v.x;if(ty<1.5){vec2 p=q;float hd=.45;float w=mix(.05,.8,smoothstep(-1.,hd,p.y));float d=p.y>hd?length(vec2(p.x/.8,(p.y-hd)/(1.-hd))):abs(p.x)/w;float n=texture(uNoise,vec2(p.x*.2+v.w,p.y*.15+uT*.8)).r;float e=clamp((1.-d)*1.5+n*.6-.45-smoothstep(0.,-1.,p.y)*.55,0.,1.);if(e<.01)discard;float a=smoothstep(0.,.3,e);o=vec4(fire(e,v.z)*a*1.1,a*.6);}
 else if(ty<2.5){float w=p_(q);float a=smoothstep(1.,.9,w);if(a<.01)discard;vec3 c=mix(vec3(.45,.8,1.1),vec3(1.1,1.2,1.25),step(q.x,0.)*.6+.4*smoothstep(1.,.0,w));o=vec4(c*a,a*.9);}
 else if(ty>3.5){float r=length(q)*1.5;if(r>1.5)discard;float a=smoothstep(1.,.9,r);float l=clamp(1.-length(q*1.5-vec2(-.35,.4))*.75,0.,1.);vec3 c=mix(vec3(.95,.5,.12),vec3(1.4,1.25,.85),l*l)+smoothstep(.22,.0,length(q*1.5-vec2(-.35,.42)))*.8;float g=smoothstep(1.5,.9,r)*.4;o=vec4(c*a+vec3(1.,.6,.2)*g*(1.-a),max(a,g*.3));}
 else{float r=length(q);if(r>1.)discard;float n=texture(uNoise,q*.12+v.w).r;float a=smoothstep(.95+.1*n,.82,r+n*.2);float l=.55+.45*dot(normalize(q+.001),normalize(vec2(-.5,.6)))*r;vec3 c=mix(vec3(.3,.26,.22),vec3(.68,.58,.44),l*n*1.5)+vec3(.8,.4,.9)*.22*smoothstep(.6,.95,r);o=vec4(c*a,a);}}`.replace('void main','float p_(vec2 q){return abs(q.x)*2.+abs(q.y-.1)*1.05;}void main')}));this.sm.frustumCulled=false;this.sm.renderOrder=7;scene.add(this.sm)}
  // type 0 flame 1 glow 2 smoke 3 star 4 shock ring
  p(ty,x,y,z,vx,vy,vz,s0,s1,l,k,drag=1.5){const p=this.P[this.pi=(this.pi+1)%PN];p.ty=ty;p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.s0=s0;p.s1=s1;p.l=l;p.k=k;p.t=0;p.d=drag;p.r=rnd(TAU);p.w=rnd(-2,2)}
  spray(ty,x,z,n,sp,s,l,k,y=0){for(let i=0;i<n;i++){const a=rnd(TAU),v=sp*rnd(.3,1);this.p(ty,x,y,z,Math.sin(a)*v,rnd(-.2,.6)*sp*.5,Math.cos(a)*v,s*rnd(.6,1.3),ty===2?s*2.6:0,l*rnd(.6,1.2),k)}}
  decal(ty,x,z,h,w,l,f,al,c,n=12){this.D.push([x,z,h,w,l,ty,f,al,c[0],c[1],c[2],n])}
  ring(poly,k){return this.bursts[this.bi=(this.bi+1)%5].fire(poly,k)}
  update(dt,shots){for(const b of this.bursts)b.update(dt);let n=0;const A=this.pa.a.array,B=this.pa.b.array;for(const p of this.P){if(p.t>=1)continue;p.t+=dt/p.l;if(p.t>=1)continue;const d=Math.exp(-p.d*dt);p.vx*=d;p.vy*=d;p.vz*=d;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=p.w*dt;const i=n++*4;A[i]=p.x;A[i+1]=p.y;A[i+2]=p.z;A[i+3]=lerp(p.s0,p.s1,p.ty===4?1-(1-p.t)*(1-p.t):p.t);B[i]=p.ty;B[i+1]=p.t;B[i+2]=p.k;B[i+3]=p.r}
    const up=(g,o,n)=>{g.instanceCount=n;for(const k in o){o[k].clearUpdateRanges();o[k].addUpdateRange(0,n*o[k].itemSize);o[k].needsUpdate=true}};up(this.pg,this.pa,n);this.pm.visible=n>0;
    n=0;for(const d of this.D){if(n>=64)break;const i=n++*4,a=this.da.a.array,b=this.da.b.array,c=this.da.c.array;a[i]=d[0];a[i+1]=d[1];a[i+2]=d[2];a[i+3]=d[3];b[i]=d[4];b[i+1]=d[5];b[i+2]=d[6];b[i+3]=d[7];c[i]=d[8];c[i+1]=d[9];c[i+2]=d[10];c[i+3]=d[11]}this.D.length=0;up(this.dg,this.da,n);this.dm.visible=n>0;
    n=0;for(const s of shots){if(n>=150)break;const i=n++*4,a=this.sa.a.array,b=this.sa.b.array;a[i]=s.x;a[i+1]=s.z;a[i+2]=s.r;a[i+3]=s.ty===1?Math.atan2(s.vx,s.vz):s.a||0;b[i]=s.ty;b[i+1]=s.ty===1?1.7:1;b[i+2]=s.k??3;b[i+3]=s.id*.37%1}up(this.sg,this.sa,n);this.sm.visible=n>0}
  clear(){for(const p of this.P)p.t=9;for(const b of this.bursts){b.t=9;b.w.visible=b.f.visible=false}}}
