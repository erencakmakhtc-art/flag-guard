// The knight himself: a rag doll of fifteen points held in a pose by muscle that can be strong (diving, ramming) or gone (tumbling). His bones are read off the points.
import {T,U,mat,VH,HEAD,LIT,OUT} from './gfx.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a,b)=>x<a?a:x>b?b:x;
// pelvis chest head | shoulder elbow hand (left, right) | hip knee foot (left, right): rest pose, facing +z
const REST=[[0,.98,0],[0,1.34,0],[0,1.74,.01],[.215,1.455,-.01],[.49,1.455,-.01],[.80,1.455,-.01],[-.215,1.455,-.01],[-.49,1.455,-.01],[-.80,1.455,-.01],[.105,.93,0],[.115,.5,.0],[.12,.07,-.0],[-.105,.93,0],[-.115,.5,.0],[-.12,.07,-.0]];
const LINK=[[0,1],[1,2],[0,3],[0,6],[1,3],[1,6],[3,6],[0,9],[0,12],[9,12],[3,9],[6,12],[3,12],[6,9],[2,3],[2,6],[2,0,.6],[3,4],[4,5],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14]].map(([a,b,k])=>({a,b,k:k||1,l:Math.hypot(REST[a][0]-REST[b][0],REST[a][1]-REST[b][1],REST[a][2]-REST[b][2])}));
// poses: where hands, elbows, knees and feet want to be, in the body's own frame (left side; the right is its mirror)
const P=(o)=>{const p=REST.map(r=>[...r]);const s=(i,j,v)=>{p[i]=[v[0],v[1],v[2]];p[j]=[-v[0],v[1],v[2]]};if(o.e)s(4,7,o.e);if(o.h)s(5,8,o.h);if(o.k)s(10,13,o.k);if(o.f)s(11,14,o.f);if(o.hd)p[2]=o.hd;if(o.e2)p[7]=o.e2;if(o.h2)p[8]=o.h2;if(o.k2)p[13]=o.k2;if(o.f2)p[14]=o.f2;return p};
export const POSE={
  sit:P({e:[.40,1.22,.14],h:[.27,1.05,.42],k:[.20,1.02,.40],f:[.20,.62,.52],hd:[0,1.73,.05]}),
  glide:P({e:[.46,1.50,-.10],h:[.76,1.46,-.12],k:[.15,.52,-.06],f:[.20,.10,-.16],hd:[0,1.70,.14]}),
  dive:P({e:[.27,1.18,-.12],h:[.22,.90,-.20],k:[.09,.50,-.02],f:[.08,.06,-.05],hd:[0,1.755,.03]}),
  ram:P({e:[.30,1.20,-.14],h:[.24,.92,-.24],k:[.10,.52,-.10],f:[.09,.12,-.24],e2:[-.20,1.72,.12],h2:[-.12,2.02,.14],hd:[0,1.74,.08]}),
  ball:P({e:[.34,1.18,.22],h:[.14,.98,.38],k:[.15,1.05,.38],f:[.13,.70,.24],hd:[0,1.66,.16]}),
  limp:P({e:[.42,1.32,.06],h:[.62,1.18,.18],k:[.20,.58,.12],f:[.26,.20,-.06],hd:[0,1.73,.06]}),
  splat:P({e:[.46,1.66,.02],h:[.68,1.92,.04],k:[.36,.66,.02],f:[.58,.34,.02],hd:[.05,1.74,.0]}),
  hang:P({e:[.20,1.72,.05],h:[.09,2.02,.04],k:[.13,.55,.06],f:[.14,.14,-.12],hd:[0,1.70,.10]}),
  cheer:P({e:[.38,1.68,.02],h:[.44,1.98,.05],k:[.16,.50,.02],f:[.22,.07,.0],hd:[0,1.74,.02]})};
const m3=()=>[1,0,0,0,1,0,0,0,1];const X=V(),Y=V(),Z=V(),A=V(),B=V(),Q1=new T.Quaternion(),Q2=new T.Quaternion(),M=new T.Matrix4();
export class Hero{
  constructor(scale,ground){this.S=scale;this.gr=ground;this.p=REST.map(r=>V(r[0]*scale,r[1]*scale,r[2]*scale));this.o=this.p.map(v=>v.clone());this.tg=REST.map(r=>[...r]);this.q=new T.Quaternion();this.R=Array.from({length:16},()=>new T.Quaternion());this.J=Array.from({length:16},()=>V());this.mt=Array.from({length:16},()=>new T.Matrix4());this.mus=1;this.c=V()}
  // body turned so that its spine points along angle a in the flight plane, face down; roll about the spine
  orient(a,roll=0,face=1){const c=Math.cos(a),s=Math.sin(a);Y.set(c,s,0);Z.set(s*face,-c*face,0);X.crossVectors(Y,Z);M.makeBasis(X,Y,Z);this.q.setFromRotationMatrix(M);if(roll){Q1.setFromAxisAngle(Y.set(c,s,0),roll);this.q.premultiply(Q1)}return this}
  place(x,y,z,pose){const S=this.S,P=POSE[pose];for(let i=0;i<15;i++){this.p[i].set(P[i][0]*S,(P[i][1]-1.15)*S,P[i][2]*S).applyQuaternion(this.q);this.p[i].x+=x;this.p[i].y+=y;this.p[i].z+=z;this.o[i].copy(this.p[i]);this.tg[i]=[...P[i]]}this.c.set(x,y,z)}
  // x,y,z: the middle of the body; muscle 0..1; v: speed, for the wind on loose limbs
  step(dt,x,y,z,pose,mus,vx,vy,o={}){if(dt<=0)return;const S=this.S,P=POSE[pose],p=this.p,q=this.o,n=Math.max(1,Math.min(4,Math.ceil(dt*90))),h=dt/n;this.mus+=(mus-this.mus)*Math.min(1,dt*10);const m=this.mus;const cx=this.c.x,cy=this.c.y,cz=this.c.z;
    const wind=o.wind??1;for(let s=1;s<=n;s++){const u=s/n,bx=cx+(x-cx)*u,by=cy+(y-cy)*u,bz=cz+(z-cz)*u;for(let i=0;i<15;i++){for(let k=0;k<3;k++)this.tg[i][k]+=(P[i][k]-this.tg[i][k])*Math.min(1,h*9);const a=p[i],b=q[i],lx=a.x-b.x,ly=a.y-b.y,lz=a.z-b.z,e=h/(this.lh||h),dr=Math.exp(-h*1.2);b.copy(a);a.x+=lx*e*dr;a.y+=ly*e*dr-22*h*h;a.z+=lz*e*dr;
          if(i>2&&i!==3&&i!==6&&i!==9&&i!==12){const f=wind*.012*h*(i%3===2?1.4:1);a.x-=vx*f*Math.min(6,Math.abs(vx)*.06);a.y-=vy*f*Math.min(6,Math.abs(vy)*.06)}
          // trunk follows the flight exactly, limbs as far as the muscle goes
          const t=this.tg[i];A.set(t[0]*S,(t[1]-1.15)*S,t[2]*S).applyQuaternion(this.q);A.x+=bx;A.y+=by;A.z+=bz;const core=i<2||i===3||i===6||i===9||i===12,k=core?1-Math.exp(-h*(60+140*m)):i===2?1-Math.exp(-h*(10+60*m)):1-Math.exp(-h*70*m*m);a.lerp(A,k)}
      this.lh=h;
      for(let it=0;it<6;it++){for(const L of LINK){const a=p[L.a],b=p[L.b];A.subVectors(b,a);const d=A.length()||1e-4,w=(d-L.l*S)/d*.5*L.k;const ca=L.a<2||L.a%3===0,cb=L.b<2||L.b%3===0;const wa=ca&&!cb?.15:1,wb=cb&&!ca?.15:1,f=2/(wa+wb);a.addScaledVector(A,w*wa*f);b.addScaledVector(A,-w*wb*f)}
        // knees and elbows do not pass through the trunk, heads do not sink in it
        for(const[a,b,r]of[[2,5,.24],[2,8,.24],[5,8,.14],[11,14,.12],[10,13,.13],[2,10,.35],[2,13,.35],[0,5,.22],[0,8,.22]]){A.subVectors(p[b],p[a]);const d=A.length()||1e-4;if(d<r*S){A.multiplyScalar((r*S-d)/d*.5);p[a].sub(A);p[b].add(A)}}
        if(this.gr&&o.ground!==false)for(let i=0;i<15;i++){const g=this.gr(p[i].x,p[i].z)+(i===2?.20:.11)*S;if(p[i].y<g){p[i].y=g;q[i].x+=(p[i].x-q[i].x)*.35;q[i].z+=(p[i].z-q[i].z)*.35}}
        if(o.wallX!==undefined)for(let i=0;i<15;i++)if(p[i].x>o.wallX)p[i].x=o.wallX}}
    this.c.set(x,y,z)}
  bones(J){const p=this.p,S=this.S,R=this.R,W=this.J;const frame=(up,l,r,q)=>{Y.copy(up).normalize();X.subVectors(l,r);X.addScaledVector(Y,-X.dot(Y)).normalize();Z.crossVectors(X,Y);M.makeBasis(X,Y,Z);q.setFromRotationMatrix(M)};
    A.subVectors(p[1],p[0]);frame(A,p[9],p[12],R[0]);A.subVectors(p[1],p[0]);frame(A,p[3],p[6],R[2]);R[1].copy(R[0]).slerp(R[2],.5);
    // head: turned from the chest towards where the head point is
    B.set(0,1,0).applyQuaternion(R[2]);A.subVectors(p[2],p[1]).normalize();Q1.setFromUnitVectors(B,A);R[3].copy(Q1).multiply(R[2]);
    const limb=(b,par,i,j,rx,ry)=>{B.set(rx,ry,0).applyQuaternion(R[par]);A.subVectors(p[j],p[i]).normalize();Q1.setFromUnitVectors(B,A);R[b].copy(Q1).multiply(R[par])};
    limb(4,2,3,4,1,0);limb(5,4,4,5,1,0);R[6].copy(R[5]);limb(7,2,6,7,-1,0);limb(8,7,7,8,-1,0);R[9].copy(R[8]);limb(10,0,9,10,0,-1);limb(11,10,10,11,0,-1);R[12].copy(R[11]);limb(13,0,12,13,0,-1);limb(14,13,13,14,0,-1);R[15].copy(R[14]);
    const PAR=[-1,0,1,2,2,4,5,2,7,8,0,10,11,0,13,14];W[0].copy(p[0]);for(let b=1;b<16;b++){const a=PAR[b];A.set(J[b][0]-J[a][0],J[b][1]-J[a][1],J[b][2]-J[a][2]).multiplyScalar(S).applyQuaternion(R[a]);W[b].copy(W[a]).add(A)}
    for(let b=0;b<16;b++){Q2.copy(R[b]);A.set(-J[b][0],-J[b][1],-J[b][2]).multiplyScalar(S).applyQuaternion(Q2).add(W[b]);this.mt[b].compose(A,Q2,B.set(S,S,S))}return this.mt}
  // hands the bones to the crowd renderer
  write(army,row){const D=army.data;let o=row*16*3*4;for(let b=0;b<16;b++,o+=12){const m=this.mt[b].elements;for(let r=0;r<3;r++)for(let c=0;c<4;c++)D[o+r*4+c]=m[c*4+r]}}
}
// a cloak of cloth points hanging from the shoulders
export class Cape{
  constructor(gfx,S){this.S=S;const W=this.W=6,Hh=this.H=9;this.p=[];this.o=[];for(let i=0;i<W*Hh;i++){this.p.push(V());this.o.push(V())}const g=this.g=new T.BufferGeometry();this.pa=new Float32Array(W*Hh*3);g.setAttribute('position',new T.BufferAttribute(this.pa,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(W*Hh*3),3).setUsage(T.DynamicDrawUsage));const uv=[],ix=[];for(let j=0;j<Hh;j++)for(let i=0;i<W;i++)uv.push(i/(W-1),j/(Hh-1));g.setAttribute('aT',new T.BufferAttribute(new Float32Array(uv),2));for(let j=0;j<Hh-1;j++)for(let i=0;i<W-1;i++){const a=j*W+i;ix.push(a,a+W,a+1,a+1,a+W,a+W+1)}g.setIndex(ix);
    const v=d=>VH+`in vec2 aT;out vec3 vP,vN;out vec2 vU;void main(){vP=position;vN=normal;vU=aT;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;this.m=mat({side:T.DoubleSide,u:{uC:{value:new T.Color(0xc92f24)}},v:v(),f:HEAD+LIT+OUT+`uniform vec3 uC;in vec3 vP,vN;in vec2 vU;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float e=max(step(.93,abs(vU.x*2.-1.)),step(.955,vU.y));vec3 a=mix(uC,vec3(.86,.55,.12),e*.9);a*=.82+.35*texture(uNoise,vU*vec2(.8,1.3)).b;float sh=shadow(vP,n)*cloudSh(vP);vec3 c=a*(uSunC*(max(dot(n,uSun),0.)*sh+.22*max(dot(-n,uSun),0.)*sh)+amb(n)*1.05);emit(fogged(c,vP),1.);}`});
    const me=this.me=new T.Mesh(g,this.m);me.frustumCulled=false;gfx.scene.add(me);if(gfx.shRT){const d=mat({side:T.DoubleSide,poly:1.5,v:v(),f:`precision highp float;out vec4 o;void main(){o=vec4(1.);}`}),s=this.ms=new T.Mesh(g,d);s.frustumCulled=false;gfx.shScene.add(s)}this.fresh=1}
  // anchors: chest matrix. wx,wy: air that passes
  step(dt,mt,wx,wy,t,gr){if(dt<=0)return;const{W,H,p,o,S}=this,L=.115*S,m=mt[2];const an=[];for(let i=0;i<W;i++){const u=i/(W-1)*2-1;an.push(V(u*.185,1.49-.02*u*u,-.135-.02*(1-u*u)).applyMatrix4(m))}if(this.fresh){this.fresh=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){p[j*W+i].copy(an[i]);p[j*W+i].y-=j*L;p[j*W+i].x-=j*L*.4;o[j*W+i].copy(p[j*W+i])}}
    const n=Math.max(1,Math.min(4,Math.ceil(dt*100))),h=dt/n,c=V(0,1.15,0).applyMatrix4(m),hp=V(0,.75,0).applyMatrix4(mt[0]);const a0=this.a0||an;for(let s=1;s<=n;s++){for(let k=0;k<W*H;k++){const a=p[k],b=o[k],e=h/(this.lh||h),j=k/W|0,i=k%W;if(!j){a.lerpVectors(a0[i],an[i],s/n);b.copy(a);continue}const d=Math.exp(-h*2.2),x=(a.x-b.x)*e*d,y=(a.y-b.y)*e*d,z=(a.z-b.z)*e*d;b.copy(a);const f=Math.sin(t*13+j*1.1+i*.7)*.5+Math.sin(t*21-j*1.7+i*1.3)*.35,sp=Math.hypot(wx,wy);a.x+=x+(wx*2.6-(x/h)*1.4)*h*h*1.6;a.y+=y+(wy*2.6-(y/h)*1.4-14)*h*h*1.0+f*sp*.75*h*h;a.z+=z+f*sp*1.15*h*h}
        this.lh=h;for(let it=0;it<5;it++){for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i;const pull=(q,l,wq)=>{A.subVectors(p[q],p[k]);const d=A.length()||1e-4,w=(d-l)/d;if(d<l&&wq>1)return;const ta=j?.5:0,tb=(q/W|0)?1-ta:0;p[k].addScaledVector(A,w*ta);p[q].addScaledVector(A,-w*(j?.5:1)*(tb?1:0))};if(j<H-1)pull(k+W,L,1);if(i<W-1)pull(k+1,.078*S*(1+j*.075),1);if(j<H-2)pull(k+2*W,L*1.7,2)}
          for(let k=W;k<W*H;k++){for(const[q,r]of[[c,.21*S],[hp,.19*S]]){A.subVectors(p[k],q);const d=A.length();if(d<r)p[k].addScaledVector(A,(r-d)/(d||1))}if(gr){const g=gr(p[k].x,p[k].z)+.05;if(p[k].y<g)p[k].y=g}}}}
    this.a0=an;const P=this.pa;p.forEach((v,k)=>{P[k*3]=v.x;P[k*3+1]=v.y;P[k*3+2]=v.z});this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals();this.g.attributes.normal.needsUpdate=true}
}
