import * as THREE from 'three';
const MAX=700;
export class Fx{
  constructor(scene){
    const g=new THREE.InstancedBufferGeometry();const q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);
    this.a=new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4);this.b=new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4);this.c=new THREE.InstancedBufferAttribute(new Float32Array(MAX*2),2);
    for(const x of[this.a,this.b,this.c])x.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aP',this.a);g.setAttribute('aC',this.b);g.setAttribute('aK',this.c);
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uMap:{value:atlas()}},
      vertexShader:`attribute vec4 aP;attribute vec4 aC;attribute vec2 aK;varying vec2 vU;varying vec4 vC;void main(){vC=aC;float k=aK.x;vU=(uv+vec2(mod(k,4.),1.-floor(k/4.)))/vec2(4.,2.);vec4 m=modelViewMatrix*vec4(aP.xyz,1.);float c=cos(aK.y),s=sin(aK.y);m.xy+=mat2(c,s,-s,c)*position.xy*aP.w;m.z+=.4;gl_Position=projectionMatrix*m;}`,
      fragmentShader:`uniform sampler2D uMap;varying vec2 vU;varying vec4 vC;void main(){vec4 t=texture2D(uMap,vU);if(t.a*vC.a<.01)discard;gl_FragColor=vec4(vC.rgb*t.rgb,t.a*vC.a);\n#include <colorspace_fragment>\n}`});
    this.mesh=new THREE.Mesh(g,m);this.mesh.frustumCulled=false;this.mesh.renderOrder=5;scene.add(this.mesh);this.g=g;this.l=[];this.col=new THREE.Color();
  }
  clear(){this.l.length=0}
  // k: 0 puff 1 star 2 heart 3 spark 4 paper 5 ring 6 fish 7 note
  p(k,x,y,z,o={}){if(this.l.length>=MAX)this.l.shift();this.col.set(o.c??0xffffff);this.l.push({k,x,y,z,vx:o.vx||0,vy:o.vy||0,vz:o.vz||0,g:o.g||0,dr:o.dr??1.5,s:o.s||.6,s2:o.s2??o.s??.6,t:0,T:o.T||.7,r:o.r??Math.random()*6.28,vr:o.vr||0,R:this.col.r,G:this.col.g,B:this.col.b,a:o.a??1,floor:o.floor})}
  dust(x,y,z,n=6,s=1,c=0xffffff,sp=2){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=sp*(.4+Math.random());this.p(0,x+Math.cos(a)*.3*s,y+.2,z+Math.sin(a)*.3*s,{vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:.6+Math.random()*1.4,s:.5*s,s2:1.5*s,T:.5+Math.random()*.5,c,a:.75,dr:3,vr:(Math.random()-.5)*2})}}
  burst(k,x,y,z,n,o={}){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(o.sp||5)*(.4+Math.random()*.8);const cs=o.cs;this.p(k,x,y,z,{...o,c:cs?cs[i%cs.length]:o.c,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:(o.up||6)*(.5+Math.random()*.7),g:o.g??14,s:(o.s||.45)*(.7+Math.random()*.6),T:(o.T||1)*(.7+Math.random()*.6),vr:(Math.random()-.5)*12,dr:.6})}}
  update(dt){
    const A=this.a.array,B=this.b.array,C=this.c.array;let n=0;const l=this.l;let w=0;
    for(let i=0;i<l.length;i++){const p=l[i];p.t+=dt;if(p.t>=p.T)continue;const d=Math.exp(-p.dr*dt);p.vx*=d;p.vz*=d;p.vy=p.vy*(p.g?1:d)-p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=p.vr*dt;if(p.floor!==undefined&&p.y<p.floor){p.y=p.floor;p.vy*=-.4;p.vx*=.6;p.vz*=.6}
      const t=p.t/p.T,o=n*4;A[o]=p.x;A[o+1]=p.y;A[o+2]=p.z;A[o+3]=p.s+(p.s2-p.s)*(1-(1-t)*(1-t));B[o]=p.R;B[o+1]=p.G;B[o+2]=p.B;B[o+3]=p.a*(p.k===0||p.k===5?1-t:t>.75?(1-t)*4:1);C[n*2]=p.k;C[n*2+1]=p.r;n++;l[w++]=p}
    l.length=w;this.g.instanceCount=n;this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=true;
  }
}
function atlas(){
  const S=128,c=document.createElement('canvas');c.width=S*4;c.height=S*2;const g=c.getContext('2d');
  const at=(i,f)=>{g.save();g.translate((i%4)*S+S/2,(i>>2)*S+S/2);f();g.restore()};
  at(0,()=>{const q=g.createRadialGradient(0,-6,8,0,0,58);q.addColorStop(0,'#fff');q.addColorStop(.7,'rgba(255,255,255,.95)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;for(const[x,y,r]of[[0,0,40],[-22,10,26],[22,10,26],[0,-18,28]]){const p=g.createRadialGradient(x,y,r*.5,x,y,r);p.addColorStop(0,'rgba(255,255,255,1)');p.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=p;g.beginPath();g.arc(x,y,r,0,7);g.fill()}});
  const star=(n,r,q)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-1.57,d=i&1?q:r;g.lineTo(Math.cos(a)*d,Math.sin(a)*d)}g.closePath()};
  at(1,()=>{g.fillStyle='#fff';g.lineJoin='round';star(5,46,22);g.fill();g.lineWidth=8;g.strokeStyle='#fff';g.stroke()});
  at(2,()=>{g.fillStyle='#fff';g.beginPath();g.moveTo(0,42);g.bezierCurveTo(-70,-8,-34,-54,0,-20);g.bezierCurveTo(34,-54,70,-8,0,42);g.fill();g.fillStyle='rgba(255,255,255,.5)'});
  at(3,()=>{const q=g.createRadialGradient(0,0,0,0,0,56);q.addColorStop(0,'#fff');q.addColorStop(.25,'rgba(255,255,255,.8)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,58,0,7);g.fill()});
  at(4,()=>{g.fillStyle='#fff';g.beginPath();g.roundRect(-30,-18,60,36,6);g.fill()});
  at(5,()=>{g.strokeStyle='#fff';g.lineWidth=9;g.beginPath();g.arc(0,0,50,0,7);g.stroke()});
  at(6,()=>{g.fillStyle='#fff';g.beginPath();g.ellipse(8,0,34,20,0,0,7);g.fill();g.beginPath();g.moveTo(-20,0);g.lineTo(-48,-20);g.lineTo(-48,20);g.fill();g.fillStyle='#24303a';g.beginPath();g.arc(24,-5,5,0,7);g.fill()});
  at(7,()=>{g.fillStyle='#fff';g.beginPath();g.ellipse(-14,28,16,12,-.3,0,7);g.fill();g.fillRect(-2,-38,7,66);g.beginPath();g.moveTo(5,-38);g.quadraticCurveTo(38,-24,24,6);g.quadraticCurveTo(24,-14,5,-16);g.fill()});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
