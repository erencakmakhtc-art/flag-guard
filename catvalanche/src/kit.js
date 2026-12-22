// Mesh builder: everything in the city is one merged geometry with vertex colours, so a whole street is one draw call.
import * as THREE from 'three';
const C=new THREE.Color(),V=new THREE.Vector3(),N=new THREE.Vector3(),NM=new THREE.Matrix3();
export class Builder{
  constructor(){this.p=[];this.n=[];this.c=[];this.e=[];this.i=[];this.m=new THREE.Matrix4();this.stack=[]}
  push(x,y,z,ry=0,s=1,rx=0,rz=0){this.stack.push(this.m.clone());const t=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(s,s,s));this.m.multiply(t);return this}
  pop(){this.m=this.stack.pop();return this}
  geo(g,x,y,z,col,em=0,ao=0,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1){
    this.stack.push(this.m.clone());
    this.m.multiply(new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz)));
    NM.getNormalMatrix(this.m);
    const P=g.attributes.position,Q=g.attributes.normal,b=this.p.length/3;C.set(col);
    let lo=1e9,hi=-1e9;for(let i=0;i<P.count;i++){const v=P.getY(i);if(v<lo)lo=v;if(v>hi)hi=v}
    for(let i=0;i<P.count;i++){
      V.fromBufferAttribute(P,i);const t=(V.y-lo)/Math.max(1e-5,hi-lo);V.applyMatrix4(this.m);N.fromBufferAttribute(Q,i).applyMatrix3(NM).normalize();
      this.p.push(V.x,V.y,V.z);this.n.push(N.x,N.y,N.z);const k=1-ao*(1-t);this.c.push(C.r*k,C.g*k,C.b*k);this.e.push(em);
    }
    if(g.index)for(const a of g.index.array)this.i.push(a+b);else for(let i=0;i<P.count;i++)this.i.push(i+b);
    this.m=this.stack.pop();return this;
  }
  // box standing on y, with small bevels that catch the light
  box(x,y,z,w,h,d,col,{b=.05,em=0,ao=0,ry=0,rx=0,rz=0}={}){b=Math.min(b,w*.45,h*.45,d*.45);return this.geo(bevelBox(w,h,d,b),x,y+h/2,z,col,em,ao,ry,rx,rz)}
  flat(x,y,z,w,h,col,em=0,ry=0,rx=0,rz=0){return this.geo(PL,x,y,z,col,em,0,ry,rx,rz,w,h,1)}
  cyl(x,y,z,r0,r1,h,col,{s=12,em=0,ao=0,rx=0,rz=0,ry=0,open=false}={}){return this.geo(cy(s,r1/r0,open),x,y+(rx||rz?0:h/2),z,col,em,ao,ry,rx,rz,r0,h,r0)}
  ball(x,y,z,r,col,{em=0,ao=0,sy=1,sx=1,sz=1,d=2}={}){return this.geo(ic(d),x,y,z,col,em,ao,0,0,0,r*sx,r*sy,r*sz)}
  prism(x,y,z,w,h,d,col,{ry=0,ao=0}={}){return this.geo(PR,x,y,z,col,0,ao,ry,0,0,w,h,d)}
  build(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('aEm',new THREE.Float32BufferAttribute(this.e,1));g.setIndex(this.p.length/3>65535?new THREE.Uint32BufferAttribute(this.i,1):this.i);return g}
}
const PL=new THREE.PlaneGeometry(1,1);
const cache=new Map();
const cy=(s,t,open)=>{const k='c'+s+'_'+t.toFixed(3)+open;if(!cache.has(k))cache.set(k,new THREE.CylinderGeometry(t,1,1,s,1,open));return cache.get(k)};
const ic=d=>{const k='i'+d;if(!cache.has(k)){const g=new THREE.IcosahedronGeometry(1,d);const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){V.fromBufferAttribute(p,i).normalize();n.setXYZ(i,V.x,V.y,V.z)}cache.set(k,g)}return cache.get(k)};
const PR=(()=>{const g=new THREE.BufferGeometry();const v=[[-.5,0,.5],[.5,0,.5],[0,1,.5],[.5,0,-.5],[-.5,0,-.5],[0,1,-.5],
  [.5,0,.5],[.5,0,-.5],[0,1,-.5],[.5,0,.5],[0,1,-.5],[0,1,.5],[-.5,0,-.5],[-.5,0,.5],[0,1,.5],[-.5,0,-.5],[0,1,.5],[0,1,-.5]];
  g.setAttribute('position',new THREE.Float32BufferAttribute(v.flat(),3));g.computeVertexNormals();return g})();
function bevelBox(w,h,d,b){
  const k='b'+w.toFixed(2)+'_'+h.toFixed(2)+'_'+d.toFixed(2)+'_'+b.toFixed(3);if(cache.has(k))return cache.get(k);
  const p=[],n=[];const X=w/2,Y=h/2,Z=d/2,x=X-b,y=Y-b,z=Z-b;
  const q=(A,B,CC,D)=>{const e1=[0,1,2].map(i=>B[i]-A[i]),e2=[0,1,2].map(i=>CC[i]-A[i]);let m=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const l=Math.hypot(...m)||1;m=m.map(v=>v/l);for(const t of D?[A,B,CC,A,CC,D]:[A,B,CC]){p.push(...t);n.push(...m)}};
  q([-x,-y,Z],[x,-y,Z],[x,y,Z],[-x,y,Z]);q([x,-y,-Z],[-x,-y,-Z],[-x,y,-Z],[x,y,-Z]);
  q([X,-y,z],[X,-y,-z],[X,y,-z],[X,y,z]);q([-X,-y,-z],[-X,-y,z],[-X,y,z],[-X,y,-z]);
  q([-x,Y,z],[x,Y,z],[x,Y,-z],[-x,Y,-z]);
  if(b>.001){
    q([x,-y,Z],[X,-y,z],[X,y,z],[x,y,Z]);q([-X,-y,z],[-x,-y,Z],[-x,y,Z],[-X,y,z]);q([X,-y,-z],[x,-y,-Z],[x,y,-Z],[X,y,-z]);q([-x,-y,-Z],[-X,-y,-z],[-X,y,-z],[-x,y,-Z]);
    q([-x,y,Z],[x,y,Z],[x,Y,z],[-x,Y,z]);q([x,y,-Z],[-x,y,-Z],[-x,Y,-z],[x,Y,-z]);q([X,y,z],[X,y,-z],[x,Y,-z],[x,Y,z]);q([-X,y,-z],[-X,y,z],[-x,Y,z],[-x,Y,-z]);
    q([x,y,Z],[X,y,z],[x,Y,z]);q([-X,y,z],[-x,y,Z],[-x,Y,z]);q([X,y,-z],[x,y,-Z],[x,Y,-z]);q([-x,y,-Z],[-X,y,-z],[-x,Y,-z]);
    // skirt so the box closes at the floor
    q([-x,-Y,Z],[x,-Y,Z],[x,-y,Z],[-x,-y,Z]);q([x,-Y,-Z],[-x,-Y,-Z],[-x,-y,-Z],[x,-y,-Z]);q([X,-Y,z],[X,-Y,-z],[X,-y,-z],[X,-y,z]);q([-X,-Y,-z],[-X,-Y,z],[-X,-y,z],[-X,-y,-z]);
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));cache.set(k,g);return g;
}
export function cityMaterial(U){
  const m=new THREE.MeshLambertMaterial({vertexColors:true,shadowSide:THREE.FrontSide});
  m.onBeforeCompile=s=>{s.uniforms.uNight=U.night;s.uniforms.uRim=U.rim;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aEm;varying float vEm;varying vec3 vWp;').replace('#include <begin_vertex>','#include <begin_vertex>\nvEm=aEm;\n#ifdef USE_INSTANCING\nvWp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;\n#else\nvWp=(modelMatrix*vec4(position,1.)).xyz;\n#endif');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNight;varying float vEm;varying vec3 vWp;')
      .replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=mix(.72,1.,smoothstep(-.2,2.2,vWp.y));')
      .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(vEm>1.?vEm-1.:vEm*uNight);');
  };
  return m;
}
export const rng=s=>{let a=s>>>0;const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};f.i=(a,b)=>a+Math.floor(f()*(b-a+1));f.r=(a,b)=>a+f()*(b-a);f.pick=l=>l[Math.floor(f()*l.length)];return f};
