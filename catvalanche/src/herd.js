// The herd: hundreds of soft balls with a cat drawn on each. They chase one point, and when that point is high they become the ladder.
import * as THREE from 'three';
import {catGeometry,catMaterial,BREEDS} from './catlook.js';
export const R=.42,G=24,STEP=1.45,VOL=.235;
export const ST={RUN:0,SLEEP:1,AIR:2,SCARED:3,BOX:4,GONE:5};
export const heightFor=(n,f=1,grip=1)=>{const k=Math.min(5.6,2.1+n/85)*grip;return Math.cbrt(3*n*VOL*f*k*k/Math.PI)};
export const catsFor=(h,f=1,grip=1)=>{let n=4;while(heightFor(n,f,grip)<h&&n<900)n++;return n};
const col=new THREE.Color();
export class Herd{
  constructor(scene,U,max,lo,rand){
    this.max=max;this.U=U;this.rand=rand||Math.random;this.n=0;
    const f=()=>new Float32Array(max);
    this.x=f();this.y=f();this.z=f();this.vx=f();this.vy=f();this.vz=f();this.yaw=f();this.pit=f();this.rol=f();this.ph=f();this.run=f();this.seed=f();this.spd=f();this.t=f();this.dark=f();this.sq=f();this.shock=f();this.lx=f();this.lz=f();this.ly=f();this.scale=f();this.lost=f();
    this.st=new Uint8Array(max);this.sup=new Uint8Array(max);this.sup2=new Uint8Array(max);this.breed=new Uint8Array(max);this.climbing=new Uint8Array(max);this.group=new Int16Array(max);
    const g=catGeometry(lo);this.mesh=new THREE.InstancedMesh(g,catMaterial(U),max);this.mesh.count=0;this.mesh.frustumCulled=false;this.mesh.castShadow=true;this.mesh.receiveShadow=true;
    const A=(k,w,d)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(max*w),w);if(d)a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,a);return a};
    this.aAnim=A('aAnim',4,1);this.aCol=A('aCol',3);this.aCol2=A('aCol2',3);this.aMisc=A('aMisc',3,1);this.aEye=A('aEye',3);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(this.mesh);
    this.head=new Int32Array(1);this.next=new Int32Array(max);
    this.pile={on:false,x:0,z:0,y0:0,top:0,Ht:0,n:0,free:1,max:0};
    this.cx=0;this.cz=0;this.cy=0;this.active=0;this.topY=0;this.leader=-1;
  }
  clear(){this.n=0;this.pile.on=false;this.pile.Ht=0;this.active=0;this.mesh.count=0}
  add(x,y,z,st,breed,group=0){
    if(this.n>=this.max)return -1;const i=this.n++,r=this.rand;
    this.x[i]=x;this.y[i]=y;this.z[i]=z;this.vx[i]=this.vy[i]=this.vz[i]=0;this.yaw[i]=r()*6.28;this.pit[i]=this.rol[i]=0;this.ph[i]=r()*6;this.run[i]=0;this.seed[i]=r();this.spd[i]=.88+r()*.26;this.t[i]=0;this.dark[i]=0;this.sq[i]=0;this.shock[i]=0;this.scale[i]=.95+r()*.16;
    this.st[i]=st;this.sup[i]=1;this.climbing[i]=0;this.group[i]=group;this.lx[i]=x;this.lz[i]=z;this.ly[i]=y;
    this.lost[i]=0;if(this.W){this.W.back[i*3]=x;this.W.back[i*3+1]=Math.max(0,this.W.hAt(x,z));this.W.back[i*3+2]=z}
    this.setBreed(i,breed);if(st===ST.RUN)this.active++;return i;
  }
  setBreed(i,b){this.breed[i]=b;const B=BREEDS[b];col.set(B[1]).toArray(this.aCol.array,i*3);col.set(B[2]).toArray(this.aCol2.array,i*3);col.set(B[4]).toArray(this.aEye.array,i*3);this.aCol.needsUpdate=this.aCol2.needsUpdate=this.aEye.needsUpdate=true}
  wake(i,W){if(this.st[i]!==ST.SLEEP&&this.st[i]!==ST.BOX)return false;this.st[i]=ST.RUN;this.vy[i]=6;this.shock[i]=1;this.active++;this.t[i]=0;return true}
  hash(){
    const W=this.gw=64,m=this.gm=Math.max(64,(this._len||200)+8);if(this.head.length!==W*m)this.head=new Int32Array(W*m);this.head.fill(-1);
    for(let i=0;i<this.n;i++){if(this.st[i]===ST.GONE)continue;const a=Math.max(0,Math.min(W-1,(this.x[i]+32)|0)),b=Math.max(0,Math.min(m-1,(4-this.z[i])|0)),k=a+b*W;this.next[i]=this.head[k];this.head[k]=i}
  }
  near(x,z,r,f){const a0=Math.max(0,(x-r+32)|0),a1=Math.min(this.gw-1,(x+r+32)|0),b0=Math.max(0,(4-z-r)|0),b1=Math.min(this.gm-1,(4-z+r)|0),r2=r*r;
    for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++)for(let j=this.head[a+b*this.gw];j>=0;j=this.next[j]){const dx=this.x[j]-x,dz=this.z[j]-z;if(dx*dx+dz*dz<r2)f(j,dx,dz)}}
  // W: world (height grid + flow field), D: the dot
  step(dt,W,D,S){
    this._len=W.L;this.hash();
    const {x,y,z,vx,vy,vz,st,sup,sup2,t}=this,P=this.pile,C=W.climb;
    // --- the pile: where it stands and how high it may grow
    if(C){
      const moved=Math.hypot(C.x-P.x,C.z-P.z)>1.2||Math.abs(C.y0-P.y0)>.8;
      if(!P.on||moved){P.on=true;P.Ht=.6;P.max=0;P.reached=0;P.hold=0}
      P.x+=(C.x-P.x)*(moved?1:.2);P.z+=(C.z-P.z)*(moved?1:.2);P.y0=C.y0;P.top=C.y1;P.free=C.free;P.nx=C.nx;P.nz=C.nz;P.roof=C.roof;
    }else{P.on=false;P.Ht=0}
    let nP=0;const k=Math.min(5.6,2.1+P.n/85)*S.grip,want=P.on?P.top-P.y0+(P.roof?.15:.1):0;
    if(P.on){
      const cap=heightFor(P.n,P.free,S.grip);P.cap=cap;
      const goal=P.reached?want:Math.min(want,cap);
      P.Ht+=Math.max(-9*dt,Math.min(4.2*dt*S.climb,goal-P.Ht));P.Ht=Math.max(.5,P.Ht);
    }
    const Rb=P.Ht/k+.75;P.Rb=Rb;P.k=k;let topY=-9,topI=-1,pTop=-9,pTopI=-1;
    let sx=0,sy=0,sz=0,sn=0;
    for(let i=0;i<this.n;i++){
      const s=st[i];if(s===ST.GONE||s===ST.SLEEP||s===ST.BOX){this.run[i]*=.9;continue}
      t[i]+=dt;if(this.shock[i]>0)this.shock[i]-=dt*1.5;
      const gy=W.hAt(x[i],z[i],y[i]),floor=gy;let onG=y[i]-floor<.06&&vy[i]<=.01;
      this.climbing[i]=0;
      if(s===ST.SCARED){
        vx[i]+=(this.lx[i]*13-vx[i])*Math.min(1,dt*8);vz[i]+=(this.lz[i]*13-vz[i])*Math.min(1,dt*8);vy[i]-=G*dt;
        if(t[i]>1.5){st[i]=ST.RUN;t[i]=0}
      }else if(s===ST.AIR){
        vy[i]-=G*dt;if((onG||sup[i]&&vy[i]<0)&&t[i]>.12){st[i]=ST.RUN;t[i]=0;this.sq[i]=.35}
      }else{
        // where to?
        const ddx=D.x-x[i],ddz=D.z-z[i],dd=Math.hypot(ddx,ddz);let tx=0,tz=0,far=dd,sp=S.speed*this.spd[i];
        const below=P.on&&y[i]<P.top-.35&&floor<P.top-.7;
        const px=P.x-x[i],pz=P.z-z[i],pd=Math.hypot(px,pz);
        if(below&&pd<Rb+1.3&&Math.abs(floor-P.y0)<1.6||below&&pd<Rb&&y[i]>P.y0+1){
          nP++;this.climbing[i]=1;if(y[i]>pTop){pTop=y[i];pTopI=i}
          const rel=y[i]-P.y0,wob=Math.sin(S.time*2.1+rel*.35)*.03*rel,ax=px+wob,az=pz,ad=Math.hypot(ax,az)||1e-4;
          let allow=P.Ht*(1-Math.min(1,ad/Rb))+.1,rd=0;
          // two thirds of the cats fill the body of the tower, the rest race for the top
          if(!P.roof&&this.seed[i]>.34){const u=(this.seed[i]-.34)/.66,h=1-Math.cbrt(u);allow=Math.min(allow,h*P.Ht+.35);rd=Math.sqrt(this.seed[i]*37%1)*Rb*(1-Math.min(1,Math.max(0,rel)/Math.max(1,P.Ht)))*.92}
          const inS=ad>rd?Math.min(5.5,(ad-rd)*5):-Math.min(1.5,(rd-ad)*2);tx=ax/ad*inS;tz=az/ad*inS;
          const swirl=(this.seed[i]>.5?1:-1)*Math.min(1.6,ad*1.6);tx+=-az/ad*swirl;tz+=ax/ad*swirl;
          const lad=P.reached&&P.roof&&ad<1.9;if(lad){tx=ax*3;tz=az*3}
          if(sup[i]||onG||lad){
            const up=lad?6.5*this.spd[i]:rel<allow-.25?S.climb*4.6*this.spd[i]:rel<allow+.2?0:-3.5;
            vy[i]+=(up-vy[i])*Math.min(1,dt*14);
            vx[i]+=(tx-vx[i])*Math.min(1,dt*9);vz[i]+=(tz-vz[i])*Math.min(1,dt*9);
          }else{vy[i]-=G*.8*dt;vx[i]+=(tx-vx[i])*dt*2;vz[i]+=(tz-vz[i])*dt*2}
          // at the lip of the roof: jump on
          if(P.roof&&rel>P.top-P.y0-.55&&ad<1.5&&(P.reached||P.Ht>want-1.1)){P.reached=1;vx[i]=P.nx*(4.5+this.seed[i]*2);vz[i]=P.nz*(4.5+this.seed[i]*2);vy[i]=5.4;st[i]=ST.AIR;t[i]=0;this.climbing[i]=0}
          far=9;
        }else{
          const f=W.flow(x[i],z[i],y[i]);
          const direct=dd<1.2||(W.los&&dd<7&&Math.abs(floor-D.gy)<1.2&&W.clear(x[i],z[i],D.x,D.z,floor));
          if(direct){tx=ddx/(dd||1);tz=ddz/(dd||1)}else if(f){tx=f[0];tz=f[1]}else{tx=ddx/(dd||1);tz=ddz/(dd||1)}
          const room=Math.max(.5,S.ring);const slow=direct?Math.min(1,Math.max(0,(dd-room*.55))/2.2+.12):1;
          sp*=slow;tx*=sp;tz*=sp;
          if(direct&&dd<room*1.1&&onG){tx+=Math.sin(S.time*5+this.seed[i]*60)*1.6;tz+=Math.cos(S.time*4.3+this.seed[i]*47)*1.6;
            if(this.seed[i]*1.0>.35&&Math.random()<dt*.7){vy[i]=5+Math.random()*3.5;tx+=ddx*1.5;tz+=ddz*1.5}}
          const acc=onG||sup[i]?11:2.2;
          vx[i]+=(tx-vx[i])*Math.min(1,dt*acc);vz[i]+=(tz-vz[i])*Math.min(1,dt*acc);vy[i]-=G*dt;
          // a leap over water or a gap
          if(onG&&vx[i]*vx[i]+vz[i]*vz[i]>9){const g=W.gap(x[i],z[i],floor,vx[i],vz[i]);if(g){const T=Math.max(.42,g.d/8.4+.12);vx[i]=g.dx/T;vz[i]=g.dz/T;vy[i]=G*T/2+(g.dy)/T+.4;st[i]=ST.AIR;t[i]=0}}
        }
      }
      // integrate with the city
      let nx=x[i]+vx[i]*dt,nz=z[i]+vz[i]*dt;const yy=y[i];
      const hop=(hh)=>{const dh=hh-yy;if(dh<=STEP&&(onG||sup[i])&&st[i]!==ST.AIR){vy[i]=Math.max(vy[i],Math.sqrt(2*G*(dh+.3)))}};
      let hx=W.hRaw(nx,z[i]);if(hx>yy+.35||hx<-5&&st[i]!==ST.AIR&&!this.climbing[i]&&onG){if(hx>-5)hop(hx);nx=x[i]}
      let hz=W.hRaw(nx,nz);if(hz>yy+.35||hz<-5&&st[i]!==ST.AIR&&!this.climbing[i]&&onG){if(hz>-5)hop(hz);nz=z[i]}
      x[i]=nx;z[i]=nz;y[i]+=vy[i]*dt;
      const g2=W.hAt(nx,nz,y[i]);
      if(g2>-5){if(y[i]<=g2){if(vy[i]<-7)this.sq[i]=.4;y[i]=g2;vy[i]=Math.max(0,vy[i])}else if(y[i]-g2<.5&&vy[i]<=0&&!this.climbing[i])y[i]=Math.max(g2,y[i]-dt*6);
        if(y[i]-g2<.05){W.back[i*3]=nx;W.back[i*3+1]=g2;W.back[i*3+2]=nz}}
      else if(y[i]<W.waterY){W.splash(nx,nz);const bx=W.back[i*3],bz=W.back[i*3+2],by=W.back[i*3+1],T=.75;vx[i]=(bx-nx)/T;vz[i]=(bz-nz)/T;vy[i]=G*T/2+(by-W.waterY)/T;y[i]=W.waterY+.02;st[i]=ST.AIR;t[i]=0;this.shock[i]=1.6}
      if(st[i]!==ST.SCARED){sx+=x[i];sy+=y[i];sz+=z[i];sn++}
      if(y[i]>topY){topY=y[i];topI=i}
    }
    P.n+=(nP-P.n)*Math.min(1,dt*6);P.raw=nP;this.topY=pTop;this.topI=pTopI;
    if(sn){this.cx=sx/sn;this.cy=sy/sn;this.cz=sz/sn}
    this.solve(dt,W);if(P.on)this.solve(dt,W);
    const q=this.sup;this.sup=this.sup2;this.sup2=q;
  }
  solve(dt,W){
    const {x,y,z,vx,vy,vz,st}=this,D2=R*1.86,DD=D2*D2,s1=this.sup,s2=this.sup2,gw=this.gw,gm=this.gm;
    this.hash();
    for(let i=0;i<this.n;i++){
      if(st[i]===ST.GONE)continue;
      let sp=0,ab=0;const xi=x[i],zi=z[i];
      if(y[i]-W.hAt(xi,zi,y[i])<.06)sp=1;
      const a=(xi+32)|0,b=(4-zi)|0;
      for(let bb=Math.max(0,b-1);bb<=Math.min(gm-1,b+1);bb++)for(let aa=Math.max(0,a-1);aa<=Math.min(gw-1,a+1);aa++)
        for(let j=this.head[aa+bb*gw];j>=0;j=this.next[j]){
          if(j===i)continue;const dx=x[j]-x[i],dy=y[j]-y[i],dz=z[j]-z[i],d=dx*dx+dy*dy+dz*dz;
          if(d>DD*1.35)continue;
          if(dy<-.12&&s1[j])sp=1;else if(dy>.15)ab++;
          if(j<i||d>=DD)continue;
          const l=Math.sqrt(d)||1e-3,cl=this.climbing[i]&&this.climbing[j],pu=(D2-l)/l*(cl?.34:.3),fy=cl?1:.55;
          const fi=st[i]===ST.SLEEP||st[i]===ST.BOX?0:1,fj=st[j]===ST.SLEEP||st[j]===ST.BOX?0:1,w=fi+fj||1;
          const mx=dx*pu,my=dy*pu*fy,mz=dz*pu;
          if(fi)this.nudge(i,-mx*2/w*.5,-my*2/w*.5,-mz*2/w*.5,W);if(fj)this.nudge(j,mx*2/w*.5,my*2/w*.5,mz*2/w*.5,W);
        }
      s2[i]=sp;const dk=Math.min(1,ab*.16);this.dark[i]+=(dk-this.dark[i])*Math.min(1,dt*10);
    }
  }
  nudge(i,a,b,c,W){
    const nx=this.x[i]+a,nz=this.z[i]+c,y=this.y[i];
    const h1=W.hRaw(nx,this.z[i]);if(h1<=y+.35&&(h1>-5||this.st[i]===ST.AIR))this.x[i]=nx;
    const h2=W.hRaw(this.x[i],nz);if(h2<=y+.35&&(h2>-5||this.st[i]===ST.AIR))this.z[i]=nz;
    const g=W.hAt(this.x[i],this.z[i],y);this.y[i]=Math.max(g>-5?g:y+b,y+b);
  }
  scare(i,dx,dz,up=5){if(this.st[i]===ST.SLEEP||this.st[i]===ST.BOX||this.st[i]===ST.GONE)return;const l=Math.hypot(dx,dz)||1;this.st[i]=ST.SCARED;this.t[i]=Math.random()*.5;this.lx[i]=dx/l;this.lz[i]=dz/l;this.vy[i]=up+Math.random()*3;this.shock[i]=2}
  draw(dt,time){
    const M=this.mesh.instanceMatrix.array,A=this.aAnim.array,Q=this.aMisc.array;let n=0;
    for(let i=0;i<this.n;i++){
      const o=i*16,s=this.st[i];
      if(s===ST.GONE){for(let k=0;k<16;k++)M[o+k]=0;M[o+15]=1;continue}
      const v=Math.hypot(this.vx[i],this.vz[i]);let run=Math.min(1,v/7),yaw=this.yaw[i],pit=0,rol=0;
      if(s===ST.SLEEP||s===ST.BOX){run=0}
      else if(this.climbing[i]&&this.y[i]>this.pile.y0+.2){
        const ty=Math.atan2(this.pile.x-this.x[i],this.pile.z-this.z[i])+(this.seed[i]-.5)*1.6;yaw=ty;pit=-.55-.5*Math.min(1,Math.max(0,this.vy[i])/4)+(this.seed[i]-.5)*.7;rol=(this.seed[i]*7%1-.5)*.8;run=Math.min(1,.25+Math.abs(this.vy[i])/4+v/5);
        if(i===this.topI){pit=-.9;rol=0;yaw=Math.atan2(this.lookX-this.x[i],this.lookZ-this.z[i])}
      }else{if(v>.8)yaw=Math.atan2(this.vx[i],this.vz[i]);pit=Math.max(-.9,Math.min(.8,-this.vy[i]*.07));if(this.y[i]>.3&&s!==ST.AIR&&!this.sup2[i])run=.4}
      let dy=yaw-this.yaw[i];dy-=Math.round(dy/6.2832)*6.2832;const r=Math.min(1,dt*11);
      this.yaw[i]+=dy*r;this.pit[i]+=(pit-this.pit[i])*r;this.rol[i]+=(rol-this.rol[i])*r;this.run[i]+=(run-this.run[i])*Math.min(1,dt*9);this.ph[i]+=dt*(6+v*2.1)*(this.run[i]>.05?1:0);
      if(this.sq[i]>0)this.sq[i]=Math.max(0,this.sq[i]-dt*1.8);
      const sc=this.scale[i],sq=1-Math.sin(this.sq[i]/.4*3.14)*.3*(this.sq[i]>0?1:0),wd=sc*(2-sq);
      const cy=Math.cos(this.yaw[i]),sy=Math.sin(this.yaw[i]),cp=Math.cos(this.pit[i]),sp=Math.sin(this.pit[i]),cr=Math.cos(this.rol[i]),sr=Math.sin(this.rol[i]);
      // R = Ry * Rx * Rz
      const m00=cy*cr+sy*sp*sr,m01=-cy*sr+sy*sp*cr,m02=sy*cp,m10=cp*sr,m11=cp*cr,m12=-sp,m20=-sy*cr+cy*sp*sr,m21=sy*sr+cy*sp*cr,m22=cy*cp;
      const hs=sc*sq;
      M[o]=m00*wd;M[o+1]=m10*wd;M[o+2]=m20*wd;M[o+3]=0;M[o+4]=m01*hs;M[o+5]=m11*hs;M[o+6]=m21*hs;M[o+7]=0;M[o+8]=m02*wd;M[o+9]=m12*wd;M[o+10]=m22*wd;M[o+11]=0;
      // turn around the belly, not the paws
      const pv=.3*sc;M[o+12]=this.x[i]-m01*pv;M[o+13]=this.y[i]+pv-m11*pv-(s===ST.SLEEP?.12:0);M[o+14]=this.z[i]-m21*pv;M[o+15]=1;
      A[i*4]=this.ph[i];A[i*4+1]=this.run[i];A[i*4+3]=this.seed[i];
      Q[i*3]=BREEDS[this.breed[i]][3];Q[i*3+1]=this.dark[i];Q[i*3+2]=s===ST.SLEEP?-1:this.shock[i]>.1?1:0;
      n=i+1;
    }
    this.mesh.count=this.n;this.mesh.instanceMatrix.needsUpdate=this.aAnim.needsUpdate=this.aMisc.needsUpdate=true;
  }
}
