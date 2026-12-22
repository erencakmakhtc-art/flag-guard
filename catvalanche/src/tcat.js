import * as THREE from 'three';
import {catGeometry,catMaterial,BREEDS} from './catlook.js';
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(1200,700);document.body.append(r.domElement);r.shadowMap.enabled=true;
const s=new THREE.Scene();s.background=new THREE.Color(0xf3d9b8);const c=new THREE.PerspectiveCamera(30,1200/700,.1,100);c.position.set(2.5,4,8.5);c.lookAt(0,.6,0);
s.add(new THREE.HemisphereLight(0xcfe4ff,0xb88a6a,1.6));const d=new THREE.DirectionalLight(0xfff0d8,2.6);d.position.set(4,8,5);d.castShadow=true;s.add(d);
const U={time:{value:1},rim:{value:new THREE.Color(.5,.45,.4)}};
const n=16,g=catGeometry(false),m=new THREE.InstancedMesh(g,catMaterial(U),n);
const A=(k,w)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(n*w),w);g.setAttribute(k,a);return a};
const an=A('aAnim',4),co=A('aCol',3),c2=A('aCol2',3),mi=A('aMisc',3),ey=A('aEye',3),M=new THREE.Matrix4(),C=new THREE.Color();
for(let i=0;i<n;i++){const b=BREEDS[i];M.makeRotationY(.5-(i%3)*.4+(i==5?2.4:0));M.setPosition((i%6-2.5)*1.25,0,(i/6|0)*1.5-1.5);m.setMatrixAt(i,M);an.setXYZW(i,i,i<6?0:.9,0,i/16);C.set(b[1]).toArray(co.array,i*3);C.set(b[2]).toArray(c2.array,i*3);mi.setXYZ(i,b[3],0,0);C.set(b[4]).toArray(ey.array,i*3)}
m.castShadow=m.receiveShadow=true;s.add(m);const f=new THREE.Mesh(new THREE.PlaneGeometry(30,30).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:0xe9c79a}));f.receiveShadow=true;s.add(f);r.render(s,c);window.ok=1;
