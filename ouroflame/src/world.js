// The five skies: a sea of clouds, islands breaking through it, the dome, drifting wisps.
import * as T from 'three';
import {TAU,lerp,clamp,rng,noise2,hyp,sst} from './lib.js';
import {LIGHT} from './dragons.js';
export const R=92; // play radius
function noiseTex(){const S=256,a=noise2(7),d=new Uint8Array(S*S*4);// tiling by blending edges
  const t=(f,ox,oy)=>(x,y)=>{const u=x/S,v=y/S,s=(X,Y)=>a(X*f+ox,Y*f+oy,5);const A=s(u,v),B=s(u-1,v),C=s(u,v-1),D=s(u-1,v-1);return lerp(lerp(A,B,u),lerp(C,D,u),v)};
  const ch=[t(9,3,5),t(14,60,20),t(30,20,90)];const mm=[[1,0],[1,0],[1,0]],raw=ch.map(()=>new Float32Array(S*S));for(let c=0;c<3;c++){for(let y=0;y<S;y++)for(let x=0;x<S;x++){const v=ch[c](x,y);raw[c][y*S+x]=v;mm[c][0]=Math.min(mm[c][0],v);mm[c][1]=Math.max(mm[c][1],v)}}
  for(let i=0;i<S*S;i++){for(let c=0;c<3;c++)d[i*4+c]=255*(raw[c][i]-mm[c][0])/(mm[c][1]-mm[c][0]);d[i*4+3]=255}
  const x=new T.DataTexture(d,S,S,T.RGBAFormat);x.wrapS=x.wrapT=T.RepeatWrapping;x.minFilter=T.LinearMipmapLinearFilter;x.magFilter=T.LinearFilter;x.generateMipmaps=true;x.needsUpdate=true;return x}
const V3=a=>new T.Vector3(...a);
const SKYF=`uniform vec3 skT,skM,skB,uSun,uSunC;uniform vec4 kS;uniform sampler2D uNoise;uniform float uT;
vec3 sky(vec3 d){float h=d.y;vec3 c=mix(skB,skM,smoothstep(-.02,.22,h));c=mix(c,skT,smoothstep(.12,.75,h));float s=dot(d,normalize(vec3(uSun.x,.16,uSun.z)));c+=uSunC*(pow(max(s,0.),8.)*.22+pow(max(s,0.),60.)*.35);
 float dd=acos(clamp(s,-1.,1.));if(kS.z>.5){c+=vec3(1.5,.5,.2)*smoothstep(.02,.0,abs(dd-.135))*1.6+vec3(1.,.25,.1)*exp(-max(dd-.13,0.)*9.);c=mix(c,vec3(.02,.01,.03),smoothstep(.135,.128,dd));}else c+=uSunC*smoothstep(.1,.085,dd)*1.1;
 vec2 q=d.xz/(abs(d.y)+.12);float st=pow(texture(uNoise,q*1.9).b*texture(uNoise,q*3.7+.3).g,9.)*60.;c+=st*kS.x*smoothstep(.1,.45,h);
 if(kS.y>.5){float a=texture(uNoise,vec2(q.x*.12+uT*.004,uT*.006)).r;float b=exp(-pow((q.y*.35-(a-.5)*2.2),2.)*9.)*smoothstep(.08,.3,h);c+=mix(vec3(.1,.9,.6),vec3(.5,.3,1.),texture(uNoise,q*.1+uT*.003).g)*b*(.35+.5*texture(uNoise,vec2(q.x*1.5+uT*.02,.2)).b);}
 return c;}`;
export class World{
  constructor(scene){this.scene=scene;this.noise=noiseTex();LIGHT.uNoise.value=this.noise;const u=this.u={...LIGHT,skT:{value:V3([0,0,0])},skM:{value:V3([0,0,0])},skB:{value:V3([0,0,0])},kS:{value:new T.Vector4()},cHi:{value:V3([0,0,0])},cMid:{value:V3([0,0,0])},cLo:{value:V3([0,0,0])},cDeep:{value:V3([0,0,0])},uBolt:{value:new T.Vector4(0,0,0,0)},uC:{value:new T.Vector2()},uEdge:{value:R}};
    this.dome=new T.Mesh(new T.SphereGeometry(900,32,20),new T.ShaderMaterial({glslVersion:T.GLSL3,side:T.BackSide,depthWrite:false,uniforms:u,vertexShader:'out vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',fragmentShader:`precision highp float;in vec3 d;out vec4 o;${SKYF}void main(){o=vec4(sky(normalize(d)),1.);}`}));this.dome.frustumCulled=false;this.dome.renderOrder=-2;scene.add(this.dome);
    const g=new T.PlaneGeometry(1,1,1,1);g.rotateX(-Math.PI/2);
    this.sea=new T.Mesh(g,new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:u,vertexShader:'out vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`precision highp float;in vec3 w;out vec4 o;uniform vec3 cHi,cMid,cLo,cDeep,uCam,uFog;uniform vec4 uBolt;uniform float uEdge;${SKYF}
float bi(float n){n=n*2.-1.;return sqrt(n*n+.012);}

float H(vec2 p){float t=uT;float h=texture(uNoise,p*.0031+t*.0007).r*.46+bi(texture(uNoise,p*.0064+t*.0012).r)*.42+bi(texture(uNoise,p*.0145-t*.0014).r)*.25;
#ifndef LOW
h+=(bi(texture(uNoise,p*.034+t*.003).r)-.45)*.11+(texture(uNoise,p*.09-t*.004).g-.5)*.035;
#endif
return h;}
void main(){vec3 V=normalize(uCam-w);vec2 p=w.xz;float h=H(p);
#ifndef LOW
p-=V.xz/max(V.y,.3)*(h-.4)*5.;h=H(p);
#endif

 vec2 s=normalize(uSun.xz);float h1=H(p+s*3.2),h2=H(p+s*11.);float lit=clamp(.46+(h-h1)*3.3+(h-h2)*1.5,0.,1.);
 float hh=smoothstep(.12,.72,h);vec3 c=mix(cDeep,cLo,smoothstep(0.,.35,hh));c=mix(c,cMid,smoothstep(.25,.7,hh));c=mix(c,cHi,smoothstep(.42,1.12,hh*.5+lit*.66));c*=.82+.3*lit;
 float bl=uBolt.w*exp(-length(w.xz-uBolt.xy)*.022);c+=vec3(.6,.6,1.)*bl*(.35+.9*(1.-hh));
 float r=length(w.xz);c=mix(c,cDeep*.7,smoothstep(uEdge+4.,uEdge+70.,r)*.35);
 float d=length(uCam-w);c=mix(c,uFog,smoothstep(110.,420.,d)*.6);if(d>300.){vec3 fc=sky(normalize(vec3(w.x-uCam.x,8.,w.z-uCam.z)));c=mix(c,fc,smoothstep(300.,820.,d));}o=vec4(c,1.);}`}));this.sea.scale.set(1900,1,1900);this.sea.position.y=-20.6;this.sea.frustumCulled=false;scene.add(this.sea);
    // land: one mesh with vertex colours
    this.lm=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:u,vertexColors:true,vertexShader:`in float aE;out vec3 w,n,c;out float e;void main(){vec4 p=modelMatrix*vec4(position,1.);if(aE<-.5){p.x+=sin(uT*1.4+p.x+p.z)*.12;}w=p.xyz;n=normal;c=color;e=aE;gl_Position=projectionMatrix*viewMatrix*p;}`.replace('in float','uniform float uT;in float'),fragmentShader:`precision highp float;in vec3 w,n,c;in float e;out vec4 o;uniform vec3 uSun,uSunC,uAmb,uBnc,uCam,uFog,cMid,cLo,cHi;uniform vec4 uFire,kS;uniform float uT;uniform sampler2D uNoise;
void main(){vec3 N=normalize(n);float nl=dot(N,uSun),d=clamp(nl*.8+.2,0.,1.);vec3 L=uAmb*(.55+.45*N.y)+uBnc*clamp(.35-N.y*.5,0.,1.)*.6+uSunC*d;vec3 f=uFire.xyz-w;L+=vec3(1.3,.55,.16)*uFire.w/(1.+dot(f,f)*.008)*.8;
 float g=texture(uNoise,w.xz*.05+w.y*.04).g;float gr=smoothstep(.75,.95,N.y);vec3 al=c*(.8+.4*g);if(gr>0.){float q=texture(uNoise,w.xz*.045).r*.6+texture(uNoise,w.xz*.16).g*.4;al=mix(al,c*mix(vec3(.62,.6,.7),vec3(1.32,1.28,1.05),smoothstep(.3,.72,q)),gr);}vec3 col=al*L;if(e>.01)col+=c*e*(1.1+.35*sin(uT*2.+w.x));
 if(kS.z>.5&&c.r<.4){float q=texture(uNoise,vec2(w.x+w.z,w.y*1.3)*.04+N.xz*.05).r,q2=texture(uNoise,w.xz*.03+w.y*.02).g;col+=vec3(1.5,.42,.1)*smoothstep(.035,0.,abs(q-.5+.25*(q2-.5)))*(.6+.4*sin(uT*1.5+w.x*.3))*smoothstep(1.,.2,N.y);}col=min(col,vec3(.93));if(e>.01)col+=c*e*.6;float k=smoothstep(-13.5,-21.,w.y+(texture(uNoise,w.xz*.021+uT*.004).r-.5)*7.);col=mix(col,mix(cMid,cHi,.45),k);float dd=length(uCam-w);col=mix(col,uFog,smoothstep(120.,420.,dd)*.75);o=vec4(col,1.);}`});
    // wisps close to the flight plane
    const pg=new T.InstancedBufferGeometry();pg.index=new T.PlaneGeometry(1,1).index;pg.setAttribute('position',new T.PlaneGeometry(1,1).attributes.position);const n=46,a=new Float32Array(n*4),r=rng(5);for(let i=0;i<n;i++){a[i*4]=r()*300-150;a[i*4+1]=i<34?-15-r()*5:9+r()*7;a[i*4+2]=r()*300-150;a[i*4+3]=i<34?26+r()*30:22+r()*16}pg.setAttribute('i',new T.InstancedBufferAttribute(a,4));pg.instanceCount=n;
    this.wisp=new T.Mesh(pg,new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:u,transparent:true,depthWrite:false,vertexShader:`in vec4 i;uniform float uT;uniform vec2 uC;out vec2 q;out float hi;out float sd;void main(){vec3 c=i.xyz;c.x+=uT*(i.y>0.?3.:1.2);c.xz=mod(c.xz-uC+150.,300.)-150.+uC;hi=step(0.,i.y);sd=i.x;q=position.xy;vec3 p=c+vec3(position.x*i.w*1.9,0.,-position.y*i.w);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp float;in vec2 q;in float hi,sd;out vec4 o;uniform sampler2D uNoise;uniform float uT;uniform vec3 cHi,cMid,uSunC;void main(){float r=1.-length(q)*2.;if(r<=0.)discard;float n=texture(uNoise,q*vec2(.5,.3)+sd*.013+uT*.004).r*.65+texture(uNoise,q*1.1+sd*.02).g*.35;float a=smoothstep(.38,.8,n*(.45+r*.75))*smoothstep(0.,.35,r);o=vec4(mix(cMid,cHi,.35+.65*n)+uSunC*.05*n,a*mix(.75,.13,hi));}`}));this.wisp.frustumCulled=false;this.wisp.renderOrder=3;scene.add(this.wisp)}
  set(P,seed,o={}){this.P=P;const u=this.u,c=(k,v)=>u[k].value.set?.(...v);const s=Math.hypot(...P.sun);LIGHT.uSun.value.set(P.sun[0]/s,P.sun[1]/s,P.sun[2]/s);LIGHT.uSunC.value.setRGB(...P.sunC);LIGHT.uAmb.value.setRGB(...P.amb);LIGHT.uBnc.value.setRGB(...P.bounce);LIGHT.uFog.value.setRGB(...P.fog);LIGHT.uShC.value.setRGB(...P.cDeep.map(x=>x*.45));
    c('skT',P.skyT);c('skM',P.skyM);c('skB',P.skyB);c('cHi',P.cHi);c('cMid',P.cMid);c('cLo',P.cLo);c('cDeep',P.cDeep);u.kS.value.set(P.star||0,P.aur||0,P.ecl||0,0);this.land(P,seed,o)}
  land(P,seed,o){if(this.mesh){this.scene.remove(this.mesh);this.mesh.geometry.dispose()}const r=rng(seed*131+7),ns=noise2(seed+3),pos=[],nor=[],col=[],em=[];const E=0;
    const tri=(a,b,c,k,e=0)=>{const x1=b[0]-a[0],y1=b[1]-a[1],z1=b[2]-a[2],x2=c[0]-a[0],y2=c[1]-a[1],z2=c[2]-a[2];let n=[y1*z2-z1*y2,z1*x2-x1*z2,x1*y2-y1*x2];const l=Math.hypot(...n)||1;n=n.map(q=>q/l);pos.push(...a,...b,...c);nor.push(...n,...n,...n);col.push(...k,...k,...k);em.push(e,e,e)};
    const vary=(k,a=.1)=>{const f=1+(r()-.5)*2*a;return k.map(x=>x*f)};
    const cone=(x,y,z,rad,h,seg,k,e=0,lean=0,tw=0)=>{const t=[x+lean*h,y+h,z+lean*h*.4];for(let i=0;i<seg;i++){const a=i/seg*TAU+tw,b=(i+1)/seg*TAU+tw;tri([x+Math.cos(b)*rad,y,z+Math.sin(b)*rad],[x+Math.cos(a)*rad,y,z+Math.sin(a)*rad],t,vary(k,.07),e)}};
    const cyl=(x,y,z,r1,r2,h,seg,k,e=0,cap=1)=>{for(let i=0;i<seg;i++){const a=i/seg*TAU,b=(i+1)/seg*TAU,A=[x+Math.cos(a)*r1,y,z+Math.sin(a)*r1],B=[x+Math.cos(b)*r1,y,z+Math.sin(b)*r1],C=[x+Math.cos(a)*r2,y+h,z+Math.sin(a)*r2],D=[x+Math.cos(b)*r2,y+h,z+Math.sin(b)*r2],q=vary(k,.05);tri(A,C,B,q,e);tri(B,C,D,q,e);if(cap)tri(C,[x,y+h,z],D,q,e)}};
    const blob=(x,y,z,rad,k,sy=.8,e=0)=>{const g=blob.g||(blob.g=new T.IcosahedronGeometry(1,1).attributes.position.array),j=r()*9;const p=i=>{const a=g[i],b=g[i+1],c=g[i+2],q=1+.22*Math.sin(a*5+j)*Math.cos(c*4+j*2+b*3);return[x+a*rad*q,y+b*rad*sy*q,z+c*rad*q]};for(let i=0;i<g.length;i+=9)tri(p(i),p(i+3),p(i+6),vary(k,.09),e)};
    const box=(x,y,z,w,h,d,k,rot=0)=>{const c=Math.cos(rot),s=Math.sin(rot),p=(a,b,e)=>[x+a*w*c-e*d*s,y+b*h,z+a*w*s+e*d*c];const q=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.5,1,-.5],[.5,1,-.5],[.5,1,.5],[-.5,1,.5]].map(v=>p(...v));for(const[a,b,e,f]of[[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]){const kk=vary(k,.04);tri(q[a],q[b],q[e],kk);tri(q[a],q[e],q[f],kk)}};
    const tree=(x,y,z,s)=>{const t=P.prop;if(t==='maple'){cyl(x,y-.3,z,.16*s,.1*s,1.5*s,5,P.rock2,0,0);const k=r()<.45?P.tree2:P.tree;blob(x,y+1.9*s,z,1.15*s,k,.8);blob(x+.7*s,y+1.4*s,z+.3*s,.7*s,k,.8)}
      else if(t==='ice'){if(r()<.5)for(let i=0;i<3;i++)cone(x+(r()-.5)*1.3*s,y-.3,z+(r()-.5)*1.3*s,.42*s,(1.6+r()*2.4)*s,5,[.62,.9,1],.12,(r()-.5)*.5);else{cyl(x,y-.2,z,.13*s,.1*s,.7*s,5,P.rock2,0,0);cone(x,y+.4*s,z,1*s,1.6*s,6,P.tree);cone(x,y+1.2*s,z,.8*s,1.5*s,6,P.tree2)}}
      else if(t==='rod'){if(r()<.3){cyl(x,y-.3,z,.3*s,.12*s,4.2*s,5,P.rock2);blob(x,y+4.4*s,z,.42*s,P.tree,1,.9)}else{cone(x,y-.4,z,.6*s,(1.2+r()*2)*s,5,r()<.5?P.tree2:P.rock,r()<.4?.25:0,(r()-.5)*.6)}}
      else if(t==='jungle'){if(r()<.28){cyl(x,y-.3,z,.24*s,.16*s,2.3*s,6,[.9,.86,.7],0,0);cone(x,y+1.9*s,z,1.7*s,1*s,9,r()<.5?[.95,.42,.32]:P.tree2)}else{cyl(x,y-.3,z,.18*s,.12*s,1.7*s,5,P.rock2,0,0);const k=r()<.3?P.tree2:P.tree;blob(x,y+2*s,z,1.3*s,k,.7);blob(x-.8*s,y+1.6*s,z-.3*s,.8*s,k,.7)}}
      else{cone(x,y-.4,z,.62*s,(1.8+r()*3.2)*s,4,P.rock2,0,(r()-.5)*.8,r()*3);if(r()<.35)blob(x+.8*s,y+.1,z,.34*s,P.tree,.6,1)}};
    this.tops=[];
    // an island: rings of rock pulled by noise, a flat crown
    const isle=(x,z,rad,top,o2={})=>{const seg=Math.max(11,Math.round(rad*2.3)),lv=11,pt=[];const sd=r()*50;for(let i=0;i<=lv;i++){const f=i/lv,y=lerp(-24,top,f),row=[];for(let j=0;j<seg;j++){const a=j/seg*TAU,n=ns(Math.cos(a)*1.3+sd,Math.sin(a)*1.3+f*2.2+sd,3);const rr=rad*(1.28-.28*Math.pow(f,.7)+(i%3===1?.07:0)-(i===lv?.1:0))*(.62+.76*n);row.push([x+Math.cos(a)*rr,y+(i===lv?(n-.5)*.7:(ns(j*.7+sd,i,2)-.5)*1.7),z+Math.sin(a)*rr])}pt.push(row)}
      for(let i=0;i<lv;i++)for(let j=0;j<seg;j++){const a=pt[i][j],b=pt[i][(j+1)%seg],c=pt[i+1][j],d=pt[i+1][(j+1)%seg];const lava=false,k=lava?P.tree:i>=lv-1?vary(P.top2.map((v,q)=>lerp(v,P.rock[q],.45)),.1):vary(P.rock.map((v,q)=>lerp(v,P.rock2[q],.5+.5*Math.sin(i*2.3+ns(j*.5,i*.3+sd,2)*6))),.08);tri(a,c,b,k,lava?.8:0);tri(b,c,d,lava?k:vary(k,.05),lava?.8:0)}
      const cr=pt[lv],ce=[x,top+.35,z];const inr=cr.map(p=>[lerp(p[0],x,.42),top+.32,lerp(p[2],z,.42)]);for(let j=0;j<seg;j++){const a=cr[j],b=cr[(j+1)%seg],c=inr[j],d=inr[(j+1)%seg];const k=P.top,k2=P.top.map((v,q)=>lerp(v,P.top2[q],.35));tri(a,c,b,k);tri(b,c,d,k);tri(c,ce,d,k2)}
      if(P.prop==='jungle'&&rad>6&&r()<.6){const a=r()*TAU;for(let i=0;i<3;i++){const b=a+i*.09,X=x+Math.cos(b)*rad*.98,Z=z+Math.sin(b)*rad*.98;tri([X,top+.2,Z],[X+Math.cos(b)*2.4,-22,Z+Math.sin(b)*2.4],[X-Math.sin(b)*1.1,top+.2,Z+Math.cos(b)*1.1],[.75,.95,1],.12);}}
      if(!o2.bare){const n=Math.round(rad*rad*.2+2);for(let i=0;i<n;i++){const a=r()*TAU,q=Math.sqrt(r())*rad*.68;tree(x+Math.cos(a)*q,top+.3,z+Math.sin(a)*q,.8+r()*.75)}
        if(rad>7&&r()<.75){// old dragon temple
          const n2=5+(r()*3|0),qr=rad*.36;for(let i=0;i<n2;i++){const a=i/n2*TAU;const X=x+Math.cos(a)*qr,Z=z+Math.sin(a)*qr,h=1.6+r()*2.2;cyl(X,top,Z,.42,.36,h,7,[.86,.8,.72].map((v,q)=>lerp(v,P.rock[q],.3)));if(r()<.6)box(X,top+h,Z,1.1,.3,1.1,[.86,.8,.72].map((v,q)=>lerp(v,P.rock[q],.3)),a)}}}
      return top};
    const spots=[];const far=(x,z,d)=>spots.every(s=>hyp(s[0]-x,s[1]-z)>s[2]+d);
    for(const f of o.fixed||[]){spots.push([f.x,f.z,f.r+2]);isle(f.x,f.z,f.r,f.top,{bare:1});if(f.beacon){const y=f.top;cyl(f.x,y,f.z,2.1,1.7,1.1,8,P.rock);cyl(f.x,y+1.1,f.z,1.1,.85,3.2,8,[.8,.74,.68].map((v,q)=>lerp(v,P.rock[q],.35)));cyl(f.x,y+4.3,f.z,1.0,1.75,.9,8,P.rock2);for(let i=0;i<5;i++){const a=i/5*TAU;cone(f.x+Math.cos(a)*2.9,y,f.z+Math.sin(a)*2.9,.5,1.8,4,P.rock2,0,0,a)}}
      if(f.nest){const y=f.top;for(let i=0;i<46;i++){const a=i/46*TAU+r()*.2,q=3.4+r()*.9;box(f.x+Math.cos(a)*q,y+.2+r()*.9,f.z+Math.sin(a)*q,.35,.3,2.6+r()*1.3,vary([.5,.34,.2],.2),-a+(r()-.5)*.7)}for(let i=0;i<9;i++){const a=r()*TAU,q=6+r()*2.4;tree(f.x+Math.cos(a)*q,y+.3,f.z+Math.sin(a)*q,.8)}}}
    for(let i=0,n=0;i<420&&n<34;i++){const a=r()*TAU,q=Math.sqrt(r())*(R+95),x=Math.cos(a)*q,z=Math.sin(a)*q,big=r()<.34,rad=big?8+r()*7:2.6+r()*4;if(!far(x,z,rad*1.35+5))continue;if(q<16&&o.clear!==0)continue;const top=q>R+22?-13+r()*(big?22:10):-14.5+r()*(big?6:5.5);spots.push([x,z,rad*1.2]);isle(x,z,rad,top);n++}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('aE',new T.Float32BufferAttribute(em,1));this.mesh=new T.Mesh(g,this.lm);this.mesh.frustumCulled=false;this.scene.add(this.mesh);this.tris=pos.length/9;this.boltT=2}
  low(v){const m=this.sea.material;if(!!m.defines?.LOW===v)return;m.defines=v?{LOW:1}:{};m.needsUpdate=true}
  bolt(x,z,w=.8){const b=this.u.uBolt.value;b.set(x,z,0,Math.max(b.w*.5,w))}
  update(dt,cam,x,z){LIGHT.uCam.value.copy(cam.position);this.u.uC.value.set(x,z);this.sea.position.x=x;this.sea.position.z=z;const b=this.u.uBolt.value;b.w=Math.max(0,b.w-dt*2.2);if(this.P?.bolt&&(this.boltT-=dt)<0){this.boltT=1.5+Math.random()*4;this.bolt(x+Math.random()*160-80,z+Math.random()*160-110)}}}
