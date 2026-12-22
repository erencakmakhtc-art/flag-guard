import * as THREE from 'three';
import {CAT_HI,CAT_LO} from './catmesh.js';

export function catGeometry(lo){
  const s=lo?CAT_LO:CAT_HI,g=new THREE.InstancedBufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(s.p.map(v=>v/1000)),3));
  g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(s.n.map(v=>v/100)),3));
  g.setIndex(s.i);
  return g;
}
// Breeds: [name, base, second, pattern, eye]. Patterns: 0 plain, 1 tabby stripes, 2 white belly and paws, 3 calico patches, 4 siamese points, 5 spots, 6 galaxy, 7 bread, 8 gold, 9 skeleton glow, 10 zebra strong
export const BREEDS=[
  ['Ginger',0xf08a2e,0xc75c14,1,0x7ed957],
  ['Tuxedo',0x2b2b36,0xffffff,2,0xffd84a],
  ['Smokey',0x8c97a8,0x667084,1,0xffd84a],
  ['Snowball',0xfbf7ee,0xe8dccb,0,0x5cc4ff],
  ['Calico',0xfdf6ea,0xe88a35,3,0x7ed957],
  ['Siamese',0xf1ddbd,0x5b4336,4,0x4fb7ff],
  ['Midnight',0x24222e,0x24222e,0,0x9dff5c],
  ['Leopard',0xe8b45c,0x6d4420,5,0x7ed957],
  ['Bubblegum',0xff9cc8,0xffffff,2,0x5cc4ff],
  ['Toast',0xe3a65a,0x8a4a1d,7,0x3a2a1c],
  ['Minty',0x8ce8c6,0x3fae8c,1,0xff8f5c],
  ['Zebra',0xffffff,0x20202a,10,0xffd84a],
  ['Bones',0x1c1a2b,0xbff7ff,9,0x7dfcff],
  ['Galaxy',0x3a2a86,0xff7ae0,6,0xffffff],
  ['Lava',0x3a1712,0xff6a1a,10,0xffe14a],
  ['Royal Gold',0xffc936,0xfff0a8,8,0x42e0ff],
];
export function catMaterial(U){
  const m=new THREE.MeshLambertMaterial({color:0xffffff});
  m.onBeforeCompile=s=>{
    s.uniforms.uTime=U.time;s.uniforms.uRim=U.rim;
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      attribute vec4 aAnim; // phase, run 0..1, tail curl, seed
      attribute vec3 aCol; attribute vec3 aCol2; attribute vec3 aMisc; // pattern, darkness, blink/shock
      attribute vec3 aEye;
      uniform float uTime; varying vec3 vO; varying vec3 vCol; varying vec3 vCol2; varying vec3 vMisc; varying vec3 vEye; varying float vSeed; varying vec3 vVN; varying vec3 vVP;
      vec3 bendCat(vec3 p){
        float run=aAnim.y,ph=aAnim.x;
        // legs swing around the hip, front pair against back pair
        float leg=smoothstep(.27,.08,p.y)*step(-.5,p.z);
        float side=sign(p.x)*.45,fb=step(-.08,p.z);
        float a=sin(ph+side+fb*2.6)*run*.85;
        float dy=.27-p.y; p.z+=sin(a)*dy*leg*1.15; p.y+=(1.-cos(a))*dy*leg+max(0.,cos(ph+side+fb*2.6))*run*.07*leg;
        // gallop: the back arches and stretches
        float ar=sin(ph+.6)*run; p.y+=ar*.05*cos(p.z*4.); p.z*=1.+ar*.06;
        // tail
        float t=smoothstep(-.46,-.8,p.z)+smoothstep(.45,1.,p.y)*step(p.z,-.4);
        float sw=sin(uTime*(3.+run*5.)+aAnim.w*30.+t*1.6);
        p.x+=sw*t*.16*(1.-run*.4); p.y-=run*t*.12; p.z-=run*t*.1;
        // head looks about when idle, breathes
        float hd=smoothstep(.42,.6,p.y)*step(-.05,p.z);
        p.y+=sin(uTime*2.2+aAnim.w*40.)*.012*(1.-run)*step(.25,p.y);
        p.x+=hd*sin(uTime*1.3+aAnim.w*70.)*.03*(1.-run);
        return p; }`)
      .replace('#include <begin_vertex>',`vO=position; vCol=aCol; vCol2=aCol2; vMisc=aMisc; vEye=aEye; vSeed=aAnim.w;
        vec3 transformed=bendCat(position);`)
      .replace('#include <project_vertex>',`#include <project_vertex>
        vVN=normalize(normalMatrix*mat3(instanceMatrix)*normal); vVP=mvPosition.xyz;`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      uniform float uTime; uniform vec3 uRim; varying vec3 vO; varying vec3 vCol; varying vec3 vCol2; varying vec3 vMisc; varying vec3 vEye; varying float vSeed; varying vec3 vVN; varying vec3 vVP;
      float n3(vec3 p){return sin(p.x*1.7+vSeed*40.)*sin(p.y*2.1+vSeed*17.)*sin(p.z*1.9+vSeed*9.);}`)
      .replace('#include <color_fragment>',`
        vec3 p=vO; float ax=abs(p.x); vec3 c=vCol; float pt=vMisc.x; vec3 glow=vec3(0.);
        float face=smoothstep(.3,.36,p.z)*step(.35,p.y);
        if(pt>.5&&pt<1.5||pt>9.5){ float w=pt>9.5?.05:.32;
          float st=smoothstep(w,w+.16,sin(p.z*26.+sin(p.y*9.+vSeed*6.)*1.1)*smoothstep(.2,.34,p.y));
          float tl=smoothstep(.2,.35,sin(length(p.yz)*30.))*smoothstep(-.5,-.56,p.z);
          float fh=smoothstep(.3,.5,sin(p.x*40.+1.57))*smoothstep(.72,.78,p.y)*step(.1,p.z)*step(ax,.13);
          c=mix(c,vCol2,max(max(st*step(p.z,.12),tl),fh));
          if(pt<9.5) c=mix(c,vec3(1.,.95,.88),max(smoothstep(.09,.05,p.y),smoothstep(.115,.085,length((p-vec3(0.,.5,.52))*vec3(.75,1.,1.)))));
          if(pt>13.) glow=vec3(0.); }
        if(pt>1.5&&pt<2.5) c=mix(c,vCol2,max(max(smoothstep(.1,.07,p.y),smoothstep(.13,.1,length((p-vec3(0.,.49,.53))*vec3(.8,1.,1.)))),max(smoothstep(.05,.0,abs(p.x)-.09)*smoothstep(.36,.3,p.y)*step(.05,p.z),smoothstep(.93,.97,p.y)*step(p.z,-.4))));
        if(pt>2.5&&pt<3.5){ float a=n3(p*5.2),b=n3(p*4.7+9.); c=mix(c,vCol2,smoothstep(.12,.17,a)); c=mix(c,vec3(.17,.15,.17),smoothstep(.2,.25,b)); }
        if(pt>3.5&&pt<4.5) c=mix(c,vCol2,max(max(smoothstep(.13,.04,p.y),smoothstep(.78,.86,p.y)),max(smoothstep(-.44,-.56,p.z),smoothstep(.2,.1,length(p-vec3(0.,.55,.55))))));
        if(pt>4.5&&pt<5.5){ vec3 q=p*11.; q.x+=vSeed*7.; vec3 f=fract(q)-.5; float r=length(f); c=mix(c,vCol2,smoothstep(.36,.3,r)*smoothstep(.12,.18,r)*step(.18,p.y)); }
        if(pt>5.5&&pt<6.5){ float a=n3(p*5.)*.5+.5; c=mix(c,vCol2,smoothstep(.45,.9,a)*.8); vec3 q=p*19.; float h=fract(sin(dot(floor(q),vec3(12.9,78.2,37.7)))*4375.5); float star=smoothstep(.3,.1,length(fract(q)-.5))*step(.86,h); glow+=vec3(1.)*star*(.6+.4*sin(uTime*4.+h*90.))+vCol2*.12; }
        if(pt>6.5&&pt<7.5){ c=mix(c,vec3(1.,.9,.68),smoothstep(.2,.12,length((p-vec3(0.,.6,.5))*vec3(.62,.72,1.)))); c=mix(c,vCol2,smoothstep(.45,.56,p.y)*step(p.z,.05)*step(-.5,p.z)); }
        if(pt>7.5&&pt<8.5){ float sh=pow(max(0.,sin(uTime*2.5+p.z*3.+p.y*4.+vSeed*20.)),12.); glow+=vec3(1.,.8,.35)*(sh*.7+.12); }
        if(pt>8.5&&pt<9.5){ float rib=smoothstep(.3,.6,sin(p.z*34.))*smoothstep(.2,.26,p.y)*smoothstep(.5,.42,p.y)*step(p.z,.16)*step(-.36,p.z); float sp=smoothstep(.03,.015,ax)*step(.5,p.y)*step(p.z,.1); float sk=smoothstep(.04,.02,abs(length((p.xy-vec2(0.,.6))*vec2(.9,1.))-.2))*step(.38,p.z); float lg=smoothstep(.03,.015,abs(ax-.12))*step(p.y,.22); glow+=vCol2*max(max(rib,sp),max(sk,lg))*.85; }
        // inner ears, nose, mouth
        c=mix(c,vec3(1.,.62,.62),smoothstep(.055,.035,abs(ax-.195))*smoothstep(.74,.78,p.y)*smoothstep(.93,.88,p.y)*smoothstep(.27,.3,p.z)*step(p.y,.95));
        c=mix(c,vec3(.95,.42,.45),smoothstep(.032,.022,length((p.xy-vec2(0.,.555))*vec2(.8,1.25)))*step(.5,p.z));
        float mo=min(abs(length(p.xy-vec2(.032,.525))-.03),abs(length(p.xy-vec2(-.032,.525))-.03));
        c=mix(c,vec3(.25,.12,.12),smoothstep(.01,.004,mo)*step(p.y,.522)*step(.5,p.z));
        // eyes
        float bl=vMisc.z>.5?1.35:1.; float closed=vMisc.z<-.5?1.:step(.9965,sin(uTime*1.1+vSeed*50.));
        vec2 e=vec2(ax-.125,p.y-.635); float er=length(e*vec2(1.,.86))/bl; float inE=smoothstep(.078,.07,er)*step(.33,p.z);
        vec3 ec=mix(vec3(.05,.04,.06),vEye,smoothstep(.052,.058,er)*.0+smoothstep(.03,.05,length((e+vec2(0.,.0))*vec2(1.25,.8))/bl));
        ec=mix(ec,vec3(1.),smoothstep(.024,.016,length(e-vec2(-.018*sign(p.x)+.0,.026))));
        ec=mix(ec,vec3(.05,.04,.06),smoothstep(.062,.07,er));
        if(closed>.5){ float arc=abs(length(e+vec2(0.,-.03))-.05); inE=smoothstep(.014,.007,arc)*step(e.y,.015)*step(.33,p.z); ec=vec3(.1,.07,.09);}        
        c=mix(c,ec,inE); if(closed<.5) glow+=vEye*inE*smoothstep(.03,.05,length(e*vec2(1.25,.8))/bl)*.16;
        c*=mix(1.,.38,vMisc.y);
        diffuseColor.rgb=c;`)
      .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=glow*(1.-vMisc.y*.6);
        float fr=pow(1.-max(0.,dot(normalize(vVN),normalize(-vVP))),2.4); totalEmissiveRadiance+=uRim*fr*(.35+.65*max(0.,vVN.y))*(1.-vMisc.y*.8)*(diffuseColor.rgb*.6+.4);`);
  };
  return m;
}
