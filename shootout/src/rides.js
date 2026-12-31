// Draws what is ridden: motorbikes in three pieces, saddles, parachutes. One draw call for each piece.
import {T,Q} from './gfx.js';
const E=new T.Euler(),M1=new T.Matrix4(),M2=new T.Matrix4(),M3=new T.Matrix4(),V=new T.Vector3(),QT=new T.Quaternion(),ONE=new T.Vector3(1,1,1);
export const AXF=[0,.37,.86],AXR=[0,.38,-.74],HEADP=[0,.96,.46];
class Lot{ // instances of one model that move
  constructor(w,k,max,o={}){this.w=w;this.max=max;const g0=w.p.geo(k),gf=w.p.h[k+'_f']&&w.p.geo(k+'_f');const m=w.propMat(false,o),md=Q.shadow?w.propMat(true,o):null;m.uniforms.uS.value=g0.userData.s;if(md)md.uniforms.uS.value=g0.userData.s;const lay=(src,mt,sc)=>{const g=new T.InstancedBufferGeometry();g.index=src.index;for(const a in src.attributes)g.setAttribute(a,src.attributes[a]);const b=new T.InstancedInterleavedBuffer(new Float32Array(max*16),16);b.setUsage(T.DynamicDrawUsage);['i0','i1','i2'].forEach((n,i)=>g.setAttribute(n,new T.InterleavedBufferAttribute(b,4,i*4)));g.setAttribute('iT',new T.InterleavedBufferAttribute(b,2,12));g.instanceCount=0;const me=new T.Mesh(g,mt);me.frustumCulled=false;me.visible=false;sc.add(me);return{g,b,me,n:0}};
    this.a=lay(g0,m,w.g.scene);this.f=gf?lay(gf,m,w.g.scene):null;this.s=md?lay(gf||g0,md,w.g.shScene):null;this.near=o.near||24}
  begin(){for(const L of[this.a,this.f,this.s])if(L)L.n=0}
  put(m,team,tint,d){const e=m.elements,w=L=>{if(!L||L.n>=this.max)return;const a=L.b.array,o=L.n++*16;for(let r=0;r<3;r++)for(let c=0;c<4;c++)a[o+r*4+c]=e[c*4+r];a[o+12]=team;a[o+13]=tint||0};w(this.f&&d>this.near*(Q.level?1:.6)?this.f:this.a);w(this.s)}
  end(){for(const L of[this.a,this.f,this.s])if(L){L.g.instanceCount=L.n;L.me.visible=L.n>0;if(L.n){L.b.clearUpdateRanges();L.b.addUpdateRange(0,L.n*16);L.b.needsUpdate=true}}}
}
export class RideView{
  constructor(world){const D={side:T.DoubleSide};this.body=new Lot(world,'bike',12,D);this.fork=new Lot(world,'bikef',12,D);this.wheel=new Lot(world,'bikew',24);this.sad=new Lot(world,'saddle',4,D);this.chute=new Lot(world,'chute',8,{...D,def:{CLOTHLIT:1},near:60});this.all=[this.body,this.fork,this.wheel,this.sad,this.chute]}
  begin(cam){this.c=cam.position;for(const l of this.all)l.begin()}
  end(){for(const l of this.all)l.end()}
  // b: x,y,z place between the wheels, yaw, pit, roll, steer, spin, team
  bike(b){const d=Math.hypot(b.x-this.c.x,b.y-this.c.y,b.z-this.c.z);if(d>190)return;E.set(b.pit||0,b.yaw,b.roll||0,'YXZ');M1.compose(V.set(b.x,b.y,b.z),QT.setFromEuler(E),ONE);const t=b.team??2;this.body.put(M1,t,0,d);
    // the fork turns about its own leaning axis
    V.set(0,1,-.52).normalize();M2.makeTranslation(...HEADP).multiply(M3.makeRotationAxis(V,b.steer||0)).multiply(M3.makeTranslation(-HEADP[0],-HEADP[1],-HEADP[2])).premultiply(M1);this.fork.put(M2,t,0,d);
    M3.makeRotationX(b.spin||0).setPosition(...AXF);this.wheel.put(M2.multiply(M3),2,0,d);M3.makeRotationX(b.spin||0).setPosition(...AXR);this.wheel.put(M2.copy(M1).multiply(M3),2,0,d)}
  saddle(m,team){this.sad.put(m,team,0,V.setFromMatrixPosition(m).distanceTo(this.c))}
  canopy(x,y,z,yaw,sw,k,team){E.set(sw,yaw,sw*.6,'YXZ');M1.compose(V.set(x,y,z),QT.setFromEuler(E),M3.a=new T.Vector3(k,1,k));this.chute.put(M1,team,0,V.distanceTo(this.c))}
}
