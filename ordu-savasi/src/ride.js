// Horses and those who sit on them: the gaits, the rearing, the fall; and the rider's seat, laid over whatever his arms are doing.
import {T,U,VH,HEAD,LIT,OUT,PBR,Q} from './gfx.js';import {GArmy} from './garmy.js';import * as W from './terrain.js';
const PARTS=['horse','gear','capar','cape'],cl=(x,a,b)=>x<a?a:x>b?b:x,PI=Math.PI;
const VS=VH+`uniform highp sampler2D uBones;in vec4 aC,aE,aB,iA,iB;uniform float uS;out vec3 vP,vN,vL;out vec4 vC,vE;flat out vec4 vI,vJ;flat out float vK;
mat4 bm(float b,float r){int x=int(b)*3,y=int(r);vec4 a=texelFetch(uBones,ivec2(x,y),0),c=texelFetch(uBones,ivec2(x+1,y),0),d=texelFetch(uBones,ivec2(x+2,y),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
void main(){vec3 p=position*uS;float sd=iA.w*40.,gal=iB.y;
if(aB.w>10.5&&aB.w<11.5){/* the cape lifts and beats with the speed */float t=clamp((2.16-p.y)/1.,0.,1.);float f=uT*(5.+gal*5.)+sd;p.y+=t*t*(gal*.42+.05)+sin(f-t*5.)*.07*t*(1.+gal);p.x+=sin(f*.7-t*4.+p.x*3.)*.06*t;p.z-=t*t*gal*.16;}
else if(aB.w>11.5&&aB.w<12.5){float t=clamp((1.40-p.y)/1.,0.,1.);p.x+=sin(uT*2.1+sd-t*2.)*.11*t;p.z-=t*gal*.55;p.y+=t*gal*.42;}
mat4 A=bm(aB.x,iA.x);vec3 w=(A*vec4(p,1.)).xyz,n=mat3(A)*normal;if(aB.z<254.){mat4 B=bm(aB.y,iA.x);float k=aB.z/255.;w=mix((B*vec4(p,1.)).xyz,w,k);n=mix(mat3(B)*normal,n,k);}
#ifndef DEPTH
vP=w;vN=n;vL=p;vC=aC;vE=aE;vI=iA;vJ=iB;vK=aB.w;
#endif
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const FS=HEAD+LIT+OUT+PBR+`uniform vec3 uTeam[2];in vec3 vP,vN,vL;in vec4 vC,vE;flat in vec4 vI,vJ;flat in float vK;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb,L=vL;float met=vE.x,ro=vE.y,ao=vC.a,k=vK;int t=int(vI.y+.5),c=int(vJ.x+.5);
if(k<1.5&&k>.5){/* coat: by the horse, darker below, a sheen along the muscle */vec3 co=c==0?vec3(.86,.84,.80):c==1?vec3(.30,.135,.055):c==2?vec3(.052,.043,.040):c==3?vec3(.40,.19,.075):vec3(.36,.34,.33);float b=texture(uNoise,L.zy*vec2(.9,1.3)+vI.w).r,g=texture(uNoise,L.zy*vec2(7.,2.2)).b;float lt=smoothstep(.55,.95,a.r);a=mix(co*(.72+.5*b)*(.86+.28*g),a*(.75+.4*g),lt);if(c==4)a*=mix(.8,1.35,smoothstep(.45,.62,texture(uNoise,L.zy*3.1+L.x).b));a*=mix(.62,1.,smoothstep(.3,1.15,L.y))*mix(1.,.9,ao);ro=.50;}
else if(k<2.5&&k>1.5||k>11.5){vec3 co=c==0?vec3(.50,.48,.43):c==4?vec3(.20,.19,.19):c==3?vec3(.55,.36,.16):vec3(.030,.024,.022);float s=texture(uNoise,vec2(L.x*4.+L.z*3.,L.y*1.2)).b;a=(vE.z>.5?a:co)*(.45+1.1*s);ro=.7;}
else if(k>5.5&&k<6.5){float s=texture(uNoise,L.xy*vec2(7.,2.)+L.z*3.).b;ro=clamp(ro+(s-.5)*.35,.1,1.);a*=.7+.6*s;}
else{float s=texture(uNoise,L.xy*6.+L.z*5.).b;a*=.78+.44*s;}
if(vE.z>.5)a*=uTeam[t]*1.08;
float md=smoothstep(.55,.02,L.y+(texture(uNoise,L.xz*3.).r-.5)*.4)*step(k,3.5);a=mix(a,vec3(.12,.085,.05),md*.55);
a=mix(a,vec3(.75,.8,.88),uSnow*.5*smoothstep(.5,.95,n.y));ro=mix(ro,ro*.55,uWet);
float sh=shadow(vP+n*.05,n)*cloudSh(vP);vec3 q=shade(a,met,ro,mix(.18,1.,ao),n,vP,sh);
if(k>10.5&&k<11.5||vE.z>.5)q+=a*uSunC*.22*max(dot(-n,uSun),0.)*sh;
q+=vec3(1.,.85,.6)*vI.z*.4;q+=uTeam[t]*pow(1.-sat(dot(n,normalize(uCam-vP))),4.)*.22*ao;emit(fogged(q,vP),1.);}`;
const rx=(q,b,a)=>{const i=b*4,s=Math.sin(a/2);q[i]=s;q[i+1]=q[i+2]=0;q[i+3]=Math.cos(a/2)};
const rxyz=(q,b,x,y,z)=>{const i=b*4,a=Math.sin(x/2),b1=Math.sin(y/2),c=Math.sin(z/2),A=Math.cos(x/2),B=Math.cos(y/2),C=Math.cos(z/2);/* z after x, y last */const w=C*A,qx=C*a,qy=c*a,qz=c*A;q[i]=B*qx+b1*qz;q[i+1]=B*qy+b1*w;q[i+2]=B*qz-b1*qx;q[i+3]=B*w-b1*qy};
// gait: share of the ground phase, reach of the leg, phases HL HR FL FR, bounce, stride length
const GAITS=[{d:.64,a:.30,ph:[0,.5,.25,.75],b:.012,L:1.75},{d:.48,a:.44,ph:[0,.5,.5,0],b:.045,L:2.9},{d:.34,a:.68,ph:[0,.13,.46,.62],b:.085,L:5.0}];
export class Riders{
  constructor(gfx,pack,max=30){this.a=new GArmy(gfx,pack,max,PARTS,FS,VS);this.rows=new Map();this.free=[];this.reset()}
  reset(){this.rows.clear();this.free.length=0;for(let i=this.a.max-1;i>=0;i--)this.free.push(i)}
  st(u){let v=this.rows.get(u);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),hp:[0,0,0],s:{x:0,y:0,z:0,scale:1},ph:u.seed*3,sp:0,tl:0,re:0,nk:0,t:u.seed*9,ya:u.isP?u.hy:u.yaw,ro:0,tum:[0,0,0,1],seat:{x:0,y:0,z:0,tum:[0,0,0,1],yaw:0}};this.rows.set(u,v)}return v}
  begin(cam,L){for(const u of[...this.rows.keys()])if(!L.includes(u)||!u.mt||u.st==='wait'){this.free.push(this.rows.get(u).row);this.rows.delete(u)}this.a.begin(cam)}
  // places the horse under u and tells where the saddle is
  put(u,x,y,z,dt){const v=this.st(u),s=v.s,q=v.q;v.t+=dt;const yaw=u.isP?u.hy:u.yaw,dy=Math.atan2(Math.sin(yaw-v.ya),Math.cos(yaw-v.ya));v.ya=yaw;const turn=dt>0?cl(dy/dt/3,-1,1):0;v.ro+=(turn-v.ro)*Math.min(1,dt*6);const dead=u.st==='dead'||u.st==='air'&&u.hp<=0;v.sp+=((dead?0:u.spd)-v.sp)*Math.min(1,dt*8);const sp=v.sp;
    const kg=sp<2.4?0:sp<6.3?1:2,G=GAITS[v.g=(v.g===undefined?kg:kg>v.g&&sp>(kg===2?6.6:2.7)?kg:kg<v.g&&sp<(v.g===2?5.9:2.1)?kg:v.g)],m=cl(sp/1.0,0,1);v.a=v.a===undefined?G.a:v.a+(G.a-v.a)*Math.min(1,dt*7);v.d=v.d===undefined?G.d:v.d+(G.d-v.d)*Math.min(1,dt*7);v.P=v.P||[...G.ph];for(let i=0;i<4;i++){let d=G.ph[i]-v.P[i];d-=Math.round(d);v.P[i]+=d*Math.min(1,dt*7)}v.ph+=dt*sp/G.L*(v.g===0&&sp<1?.8:1);
    const act=u.act,rear=!dead&&u.isP&&act&&act.k==='K'?1:0,at=u.at||0;let re=0;if(rear){const T=act.hit;re=at<T*.62?Math.sin(cl(at/(T*.62),0,1)*PI/2):at<T?Math.cos(cl((at-T*.62)/(T*.38),0,1)*PI/2):0}else if(!dead&&u.cheerH)re=Math.max(0,Math.sin(u.cheerH*2.2));v.re+=(re-v.re)*Math.min(1,dt*(re>v.re?14:22));re=v.re;
    // body: pitch with the ground, the rocking of the gallop, the rearing
    const sy=Math.sin(yaw),cy=Math.cos(yaw),gf=W.groundH(x+sy*.8,z+cy*.8),gb=W.groundH(x-sy*.8,z-cy*.8);const air=u.isP&&!u.grounded;let pt=-Math.atan2(gf-gb,1.6)*(air?0:.85);v.pt=v.pt===undefined?pt:v.pt+(pt-v.pt)*Math.min(1,dt*9);pt=v.pt;const f=v.ph*2*PI,gal=v.g===2?m:0;v.gl=(v.gl||0)+(gal-(v.gl||0))*Math.min(1,dt*4);pt+=-.075*Math.sin(f+.6)*v.gl;const bob=(v.g===2?-Math.cos(f+.9):-Math.cos(f*2))*G.b*m;const R=re*.78;
    // legs
    for(let i=0;i<4;i++){const hind=i<2,b=(hind?10:4)+(i%2)*3,p=((v.ph+v.P[i])%1+1)%1,d=v.d,A=v.a*(hind?.92:1);let a,l=0;if(p<d)a=-A+2*A*p/d;else{const k=(p-d)/(1-d);a=A*Math.cos(k*PI);l=Math.sin(k*PI)}a*=m;l*=m*(.6+.5*v.a/.68);const idle=(1-m)*(hind&&i===(u.id&1)?1:0);
      if(air){a=hind?.55:-.75;l=.9}
      if(hind){rx(q,b,a-.42*l+R*.92-pt*.9-idle*.12);rx(q,b+1,.95*l-R*.30+idle*.34);rx(q,b+2,.55*l+R*.1+idle*.5)}else{const pw=re>.15?Math.sin(at*11+i*1.6)*.28*re:0;rx(q,b,a-.35*l-1.05*re+pw-pt*.9*(1-re));rx(q,b+1,1.25*l+1.65*re-pw*1.4);rx(q,b+2,.75*l+.6*re)}}
    // neck and head: low and long at speed, looking about when still
    v.nk+=((dead?0:1)-v.nk)*Math.min(1,dt*3);const lk=(1-m)*Math.sin(v.t*.55+u.seed*9)*.22,nod=(1-m)*Math.max(0,Math.sin(v.t*.37+u.seed*20)-.72)*1.1,nb=Math.sin(f*(v.g===2?1:2)+1.2)*(v.g===2?.10:.045)*m;const N=.26*v.gl+nb+nod*.5-re*.15+(1-v.nk)*.5;rxyz(q,1,N*.6,lk*.5+v.ro*.14,0);rxyz(q,2,N*.4,lk*.5+v.ro*.12,0);rxyz(q,3,-N*.7+nod*.3+re*.35,lk*.4,0);rx(q,0,0);
    // the whole horse turns about the hind hooves when it rears; about its middle otherwise
    const a=pt-R;let roll=-v.ro*.10*cl(sp/6,0,1);let fall=0;if(dead){fall=cl((u.dead||0)/.75,0,1);fall=fall*fall*(3-2*fall);roll=(u.seed<.5?-1:1)*1.45*fall}
    // tum = pitch about the horse's own side axis, then roll about its length
    const sx=Math.sin(a/2),ca=Math.cos(a/2),sr=Math.sin(roll/2),cr=Math.cos(roll/2);const X=cy*sx,Z=-sy*sx,rX=sy*sr,rZ=cy*sr;/* q = pitch * roll */const T0=v.tum;T0[0]=ca*rX+X*cr;T0[1]=Z*rX-X*rZ;T0[2]=ca*rZ+Z*cr;T0[3]=ca*cr-X*rX-Z*rZ;
    const J=1.22,hz=-.62;let py=J,pz=-.10;/* bone 0 relative to the hooves behind */const rl=pz-hz;const yy=py*Math.cos(a)-rl*Math.sin(a),zz=py*Math.sin(a)+rl*Math.cos(a);const kR=cl(re*1.6,0,1);py=J*(1-kR)+yy*kR;pz=pz*(1-kR)+(hz+zz)*kR;py=py*(1-fall)+.34*fall+bob-(u.sink||0)-(dead?Math.max(0,(u.dead||0)-4.6)*.4:0);
    s.x=x+sy*pz+(dead?cy*fall*.5:0);s.z=z+cy*pz-(dead?sy*fall*.5:0);s.y=y+py-J;/* Army.pose adds the height of bone 0 back */s.y=y+py-this.a.J[0][1];s.yaw=yaw;s.q=q;s.hp=v.hp;s.tum=T0;s.scale=1;s.team=u.team;s.flash=u.flash||0;s.seed=u.seed;s.tone=u.isP?0:u.cmd?2:1+(u.id%4);s.hurt=v.gl;s.rage=0;
    this.a.pose(s,v.row);this.a.put(['horse','gear',u.cmd&&'capar',u.cmd&&!dead&&'cape'],s,v.row,true);
    // the saddle, for the rider: his hips a hand above it
    const M=this.a.W,o=v.seat,lx=0,ly=1.585-J,lz=-.03+.10;o.x=M[3]+M[0]*lx+M[1]*ly+M[2]*lz;o.y=M[7]+M[4]*lx+M[5]*ly+M[6]*lz;o.z=M[11]+M[8]*lx+M[9]*ly+M[10]*lz;const e=a*.55;o.tum[0]=cy*Math.sin(e/2);o.tum[1]=0;o.tum[2]=-sy*Math.sin(e/2);o.tum[3]=Math.cos(e/2);o.yaw=yaw;return o}
  end(){this.a.end()}
}
// legs astride, laid over the pose of the clips; twist: how far the shoulders turn from the way the horse goes
export function astride(q,twist,sp){rxyz(q,10,-1.12,0,.50);rxyz(q,13,-1.12,0,-.50);rxyz(q,11,1.12,0,-.30);rxyz(q,14,1.12,0,.30);rx(q,12,-.12);rx(q,15,-.12);q[0]=q[1]=q[2]=0;q[3]=1;const h=twist*.25,s=Math.sin(h),c=Math.cos(h);for(const b of[1,2]){const i=b*4,x=q[i],y=q[i+1],z=q[i+2],w=q[i+3];q[i]=c*x+s*z;q[i+1]=c*y+s*w;q[i+2]=c*z-s*x;q[i+3]=c*w-s*y}const l=sp*.10,S=Math.sin(l/2),C=Math.cos(l/2),x=q[4],y=q[5],z=q[6],w=q[7];q[4]=C*x+S*w;q[5]=C*y-S*z;q[6]=C*z+S*y;q[7]=C*w-S*x}
