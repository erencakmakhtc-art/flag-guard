// A small box of building blocks: shapes painted corner by corner and welded into one mesh.
import * as T from 'three';import {noise,mix,rng} from './noise.js';import {lin} from './core.js';
const V=new T.Vector3,N=new T.Vector3,M3=new T.Matrix3;
export class Kit{constructor(){this.p=[];this.n=[];this.c=[];this.g=[];this.st=[new T.Matrix4]}
 get m(){return this.st[this.st.length-1]}
 push(x=0,y=0,z=0,ry=0,s=1,rx=0,rz=0){const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),typeof s=='number'?new T.Vector3(s,s,s):new T.Vector3(...s));this.st.push(this.m.clone().multiply(m));return this}
 pop(){this.st.pop();return this}
 // colour: hex, or [bottom, top], or fn(position, normal, out)
 add(geo,col,o={}){let g=geo;if(o.at||o.s||o.r){g=geo.clone();const m=new T.Matrix4().compose(new T.Vector3(...(o.at||[0,0,0])),new T.Quaternion().setFromEuler(new T.Euler(...(o.r||[0,0,0]),'YXZ')),new T.Vector3(...(o.s?(typeof o.s=='number'?[o.s,o.s,o.s]:o.s):[1,1,1])));g.applyMatrix4(m)}
  if(o.warp){const a=g.attributes.position;for(let i=0;i<a.count;i++){V.fromBufferAttribute(a,i);const w=o.warp,f=o.wf||1;V.x+=noise(V.y*f+7,V.z*f,1)*w;V.y+=noise(V.x*f,V.z*f+3,2)*w;V.z+=noise(V.x*f+5,V.y*f,3)*w;a.setXYZ(i,V.x,V.y,V.z)}g.computeVertexNormals()}
  if(!o.smooth){g=g.index?g.toNonIndexed():g;g.computeVertexNormals()}const P=g.attributes.position,Q=g.attributes.normal,I=g.index;g.computeBoundingBox();const y0=g.boundingBox.min.y,y1=g.boundingBox.max.y;const a=Array.isArray(col)?col.map(lin):typeof col=='function'?null:lin(col),C=new T.Color;M3.getNormalMatrix(this.m);const cnt=I?I.count:P.count;const J=o.jit??.06;
  for(let k=0;k<cnt;k++){const i=I?I.getX(k):k;V.fromBufferAttribute(P,i);N.fromBufferAttribute(Q,i);if(!a)col(V,N,C);else if(a.length)C.lerpColors(a[0],a[1],(V.y-y0)/(y1-y0||1));else C.copy(a);const v=1+J*noise(V.x*1.7+V.y*.9,V.z*1.7-V.y*1.3,4);this.c.push(C.r*v,C.g*v,C.b*v);this.g.push(o.glow||0);V.applyMatrix4(this.m);N.applyMatrix3(M3).normalize();this.p.push(V.x,V.y,V.z);this.n.push(N.x,N.y,N.z)}return this}
 box(w,h,d,c,o){return this.add(new T.BoxGeometry(w,h,d),c,o)}cyl(a,b,h,c,o={}){return this.add(new T.CylinderGeometry(a,b,h,o.n||8,1,!!o.open),c,o)}cone(r,h,c,o={}){return this.add(new T.ConeGeometry(r,h,o.n||8),c,o)}
 ball(r,c,o={}){return this.add(new T.IcosahedronGeometry(r,o.d??1),c,{smooth:1,...o})}lathe(pts,c,o={}){return this.add(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),o.n||12),c,o)}
 tube(pts,r,c,o={}){const cv=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),sg=o.seg||pts.length*4,n=o.n||6,g=new T.TubeGeometry(cv,sg,r,n);if(o.taper){const a=g.attributes.position;for(let i=0;i<=sg;i++){const q=cv.getPointAt(i/sg),k=1+(o.taper-1)*Math.pow(i/sg,o.tp||1);for(let j=0;j<=n;j++){V.fromBufferAttribute(a,i*(n+1)+j).sub(q).multiplyScalar(k).add(q);a.setXYZ(i*(n+1)+j,V.x,V.y,V.z)}}}return this.add(g,c,{smooth:1,...o})}
 torus(R,r,c,o={}){return this.add(new T.TorusGeometry(R,r,o.n||8,o.seg||24,o.arc||Math.PI*2),c,{smooth:1,...o})}
 geo(){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('glow',new T.Float32BufferAttribute(this.g,1));g.computeBoundingSphere();return g}}
// smooth normals for welded blobs
export function blob(r,d,warp,seed,sq=1){const g=new T.IcosahedronGeometry(r,d);const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){V.fromBufferAttribute(p,i);const k=1+warp*noise(V.x/r*1.6+seed,V.y/r*1.6+V.z/r*1.3+seed*2,seed);V.multiplyScalar(k);V.y*=sq;p.setXYZ(i,V.x,V.y,V.z)}return g}
