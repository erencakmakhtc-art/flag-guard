// The player's own hands and gun, animated in view space: sway, recoil, aiming down the sight, new magazines, bolts and pumps.
import {T,U,Q,mat,VH,HEAD,LIT,OUT,PBR} from './gfx.js';
const V=a=>new T.Vector3(...a),io=t=>t*t*(3-2*t),cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t;
// where each gun rests. p: the grip in view space, r: pitch, yaw, roll. k: how it kicks (back, up, pitch, roll). ad: distance of the sight when aiming
export const HOLD={
  rifle:{p:[.122,-.166,-.385],r:[.012,.045,.0],k:[.034,.007,.030,.022],ad:.195,rl:'mag'},
  smg:{p:[.117,-.154,-.385],r:[.012,.050,.0],k:[.022,.005,.022,.028],ad:.185,rl:'mag'},
  shotgun:{p:[.125,-.161,-.380],r:[.018,.048,.0],k:[.085,.022,.120,.040],ad:.250,rl:'shell'},
  sniper:{p:[.128,-.174,-.370],r:[.010,.040,.0],k:[.095,.020,.095,.030],ad:.120,rl:'mag'},
  pistol:{p:[.103,-.126,-.440],r:[.010,.040,.0],k:[.040,.012,.115,.030],ad:.400,rl:'mag'}};
const FINS=[[0,0,0],[.50,.27,.12],[.035,.12,.46],[.86,.55,.15],[.3,.03,.02]];
const key=(L,t)=>{let i=0;while(i<L.length-2&&t>L[i+1][0])i++;const a=L[i],b=L[i+1],u=io(cl((t-a[0])/(b[0]-a[0]||1),0,1));return a.slice(1).map((q,k)=>q.map((x,j)=>x+(b[k+1][j]-x)*u))};
// the whole gun while the magazine is changed: offset and turn
const RG=[[0,[0,0,0],[0,0,0]],[.14,[-.040,.045,.01],[.20,-.16,-.52]],[.30,[-.036,.030,.01],[.15,-.15,-.58]],[.60,[-.040,.045,.01],[.21,-.17,-.55]],[.70,[-.040,.066,.005],[.27,-.16,-.50]],[.76,[-.036,.044,.01],[.17,-.14,-.42]],[.86,[-.016,.016,.02],[.07,.02,-.16]],[.91,[-.016,.014,.038],[.09,.03,-.18]],[1,[0,0,0],[0,0,0]]];
const mul=(m,p,r)=>{const e=new T.Euler(r[0],r[1],r[2],'YXZ');return m.compose(V(p),new T.Quaternion().setFromEuler(e),new T.Vector3(1,1,1))};
class Spring{constructor(k,c){this.k=k;this.c=c;this.x=0;this.v=0}step(dt){for(let n=Math.max(1,Math.ceil(dt/.006)),h=dt/n;n--;){this.v+=(-this.k*this.x-this.c*this.v)*h;this.x+=this.v*h}return this.x}}
export class FP{
  constructor(g,pack){this.g=g;this.pk=pack;this.inf=pack.h.info;this.root=new T.Group();this.root.matrixAutoUpdate=false;g.vmScene.add(this.root);
    const vs=VH+`in vec4 aC,aE,aB;uniform float uS;out vec3 vP,vN,vL;out vec4 vC;out vec3 vE;flat out float vK;void main(){vec4 w=modelMatrix*vec4(position*uS,1.);vP=w.xyz;vL=position*uS;vN=mat3(modelMatrix)*normal;vC=aC;vE=aE.xyz;vK=aB.w;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fs=HEAD+LIT+OUT+PBR+`uniform vec3 uTeam[2];uniform sampler2DArray uTex;uniform float uTm,uFl;uniform vec4 uFin;in vec3 vP,vN,vL;in vec4 vC;in vec3 vE;flat in float vK;
vec3 bump(vec3 n,float h){vec3 a=dFdx(vP),b=dFdy(vP);float x=dFdx(h),y=dFdy(h);vec3 r=cross(b,n),s=cross(n,a);float d=dot(a,r);return normalize(abs(d)*n-sign(d)*(x*r+y*s));}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb;float me=vE.x,ro=vE.y;int l=int(vK+.5);if(vE.z>.5)a*=uTeam[int(uTm+.5)];
vec3 L=vL;float fin=0.;float s1=texture(uNoise,L.zy*vec2(1.6,17.)+L.x*3.).b,g1=texture(uNoise,L.zy*2.6+L.x*1.7).r;
if(l==20){emit(a*3.2,1.);return;}
if(uFin.w>.5&&(l==7||l==5)){float q=smoothstep(.02,.45,dot(a,vec3(.33)));a=uFin.rgb*(l==5?1.:mix(.72,1.55,q));l=0;fin=1.;if(uFin.w<1.5){me=1.;ro=.34;}else if(uFin.w<2.5){me=.35;ro=.26;}else if(uFin.w<3.5){me=1.;ro=.20;}else{vec2 w=vec2(L.z*62.+floor(L.y*74.)*.5,L.y*74.);vec2 c=fract(w)-vec2(.5,.15);float s=length(c*vec2(1.,.86));float h=smoothstep(.62,.05,s);a=mix(vec3(.022,.006,.008),vec3(.40,.035,.018),h*h);me=.45;ro=mix(.55,.22,h);
#ifdef HQ
n=bump(n,h*.0011);
#endif
}}
if(l==5){vec3 t=texture(uTex,vec3(L.z*1.9+.13,L.y*2.1+L.x*.9,4.)).rgb;a*=t*t*1.25*vec3(1.05,.80,.60);ro=.30+.22*s1;
#ifdef HQ
n=bump(n,dot(t,vec3(.33))*.0011);
#endif
}else if(l==6){vec3 q=abs(normalize(vN));vec2 u=q.y>.5?L.xz:L.zy;vec3 t=texture(uTex,vec3(u*5.5+L.x*.7,5.)).rgb;float w=texture(uTex,vec3(L.xy*8.+L.z*6.,11.)).g;a*=.55+.62*t.r*(.72+.5*w);
#ifdef HQ
n=bump(n,(t.r*.0030+w*.0011));
#endif
}else if(l==30){float h=texture(uNoise,L.xy*5.+L.z*4.).b,k=texture(uNoise,L.zx*1.3+L.y).r;a*=.62+.55*h+.35*(k-.4);ro=sat(ro+(h-.5)*.3);
#ifdef HQ
n=bump(n,h*.0007);
#endif
}else if(l==21){vec3 v=normalize(uCam-vP),r=reflect(-v,n);float f=.04+.96*pow(1.-sat(dot(n,v)),4.);vec3 c=vec3(.004,.010,.018)+skyCol(vec3(r.x,abs(r.y),r.z))*(f*.9+.05)*vec3(.6,.8,1.15);emit(c,1.);return;}
else if(me>.5){ro=sat(ro+(s1-.5)*.20+(g1-.5)*.26);a*=.80+.22*s1+.20*g1;}else{float h=texture(uNoise,L.zy*21.+L.x*13.).b;a*=.88+.24*g1;ro=sat(ro+(h-.5)*.22);
#ifdef HQ
n=bump(n,h*.00022);
#endif
}
float ao=mix(.16,1.,vC.a*vC.a*.35+vC.a*.65);float sh=mix(shadow(vP,vec3(0.,1.,0.)),1.,.12)*mix(1.,cloudSh(uCam),.8);sh*=mix(.55,1.,vC.a);vec3 c=shade(a,me,ro,ao,n,vP,sh);
if(me>.5&&fin<.5)c=mix(vec3(dot(c,vec3(.33,.45,.22))),c,.52)*.90;c+=a*vec3(3.4,2.0,.9)*uFl*(.25+.75*sat(dot(n,normalize(vec3(uSkyA.r*0.,.4,0.)+normalize(uCam-vP)*-.6))))*ao;emit(c,1.);}`;
    this.u={uTm:{value:0},uFl:{value:0},uFin:{value:new T.Vector4(0,0,0,0)}};const mk=n=>{const g0=pack.geo(n),m=mat({side:T.FrontSide,u:{uS:{value:g0.userData.s},...this.u},v:vs,f:fs}),q=new T.Mesh(g0,m);q.frustumCulled=false;q.matrixAutoUpdate=false;q.visible=false;this.root.add(q);return q};
    this.gun={};for(const k in HOLD)this.gun[k]={b:mk('g_'+k),m:mk('g_'+k+'_m'),s:mk('g_'+k+'_b')};this.hr=mk('h_r');this.hl=mk('h_l');this.nd=mk('nade');this.hr.visible=this.hl.visible=true;
    // the light point of the ring sight, a muzzle flame of three petals
    const quad=new T.BufferGeometry();quad.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));quad.setIndex([0,1,2,0,2,3]);const add=(f,u={})=>{const m=mat({side:T.DoubleSide,transparent:true,depthWrite:false,pre:true,blending:T.CustomBlending,u,v:VH.replace('in vec3 normal;','')+`out vec2 vU;void main(){vU=position.xy;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}`,f:HEAD+OUT+`in vec2 vU;`+f});m.blendSrc=T.OneFactor;m.blendDst=T.OneMinusSrcAlphaFactor;const q=new T.Mesh(quad,m);q.frustumCulled=false;q.matrixAutoUpdate=false;q.visible=false;q.renderOrder=5;this.root.add(q);return q};
    this.dot=add(`void main(){float d=length(vU);float k=smoothstep(.46,.32,d),g=exp(-d*d*7.)*.5*smoothstep(1.,.6,d);vec3 c=vec3(2.6,.035,.02)*k+vec3(.9,.03,.02)*g*(1.-k);
#ifdef DIRECT
c=vec3(1.,.10,.06)*k+vec3(.6,.03,.02)*g*(1.-k);
#endif
oC=vec4(c,min(1.,k+g*.7));}`);this.fu={uK:{value:0},uR:{value:0}};
    this.fl=[0,1,2].map(i=>add(i?`uniform float uK,uR;void main(){float y=vU.y*.5+.5,x=abs(vU.x);float n=texture(uNoise,vec2(vU.x*.35+uR,y*.45+uR*3.)).r;float w=(.62*sin(min(1.,y*1.25+.05)*3.05)*(1.-y*.45)+.04)*(.7+.7*n);float k=smoothstep(w,w*.12,x)*smoothstep(1.,.55,y+(n-.5)*.5);oC=vec4(mix(vec3(3.2,1.05,.18),vec3(4.2,3.0,1.5),smoothstep(.45,.95,k))*k*uK*1.5,0.);}`:`uniform float uK,uR;void main(){float d=length(vU),a=atan(vU.y,vU.x);float n=texture(uNoise,vec2(a*.35+uR*5.,uR)).r;float s=pow(abs(cos(a*2.5+uR*9.)),3.)*.55+n*.5;float k=smoothstep(.25+s*.75,.0,d);oC=vec4((mix(vec3(2.4,.75,.12),vec3(3.4,2.3,1.0),smoothstep(.45,.95,k))*k*k*1.25+vec3(1.2,.42,.08)*exp(-d*d*5.)*.5*(1.-d))*uK,0.);}`,this.fu));
    this.kz=new Spring(420,30);this.ky=new Spring(260,22);this.kp=new Spring(300,22);this.kr=new Spring(260,18);this.lag=[new Spring(120,16),new Spring(120,16)];this.M=new T.Matrix4();this.id='rifle';this.reset()}
  reset(){for(const s of[this.kz,this.ky,this.kp,this.kr,...this.lag])s.x=s.v=0;this.t=0;this.ph=0;this.st=9;this.fk=0;this.run=0;this.land=0;this.dn=1;this.sx=this.sy=0;this.air=0;this.ck=0}
  finish(i){const F=FINS[i]||FINS[0];this.u.uFin.value.set(F[0],F[1],F[2],i)}
  // the gun alone, turning slowly, for the menu: at (x,y,z) of the view, about its middle
  inspect(id,t,x,y,z,s=1){const G=this.g,c=G.vmCam,cam=G.cam;this.root.visible=G.vmScene.visible=true;c.position.copy(cam.position);c.quaternion.copy(cam.quaternion);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();this.root.matrix.copy(cam.matrixWorld);this.id=id;const I=this.inf[id],mid=[0,id==='pistol'?0:.03,(I.muzzle[2]-(id==='pistol'?.02:id==='smg'?.27:.36))/2],M=this.M,A=new T.Matrix4();M.makeTranslation(x,y,z).multiply(A.makeRotationX(.10+.05*Math.sin(t*.7))).multiply(A.makeRotationY(Math.PI+1.42+.42*Math.sin(t*.45))).multiply(A.makeScale(s,s,s)).multiply(A.makeTranslation(-mid[0],-mid[1],-mid[2]));for(const k in this.gun){const g=this.gun[k],on=k===id;g.b.visible=g.s.visible=on;g.m.visible=on&&!I.pump;if(on){g.b.matrix.copy(M);g.s.matrix.copy(M);g.m.matrix.copy(M).multiply(A.makeTranslation(...I.mag))}}this.hr.visible=this.hl.visible=this.nd.visible=this.dot.visible=false;for(const f of this.fl)f.visible=false;this.u.uFl.value=0;for(const q of this.root.children)q.matrixWorldNeedsUpdate=true;this.root.matrixWorldNeedsUpdate=true}
  // one shot leaves the barrel
  fire(id,ads){const k=HOLD[id].k,q=1-.45*ads,r=Math.random;this.kz.v+=k[0]*26*(1-.25*ads);this.ky.v+=k[1]*18*q;this.kp.v+=k[2]*22*q*(1-.35*ads);this.kr.v+=(r()-.5)*2*k[3]*20*q;this.st=0;this.fk=1;this.fu.uR.value=r();this.fs=.8+r()*.5;this.fa=r()*6.28}
  // a blow with the butt: the gun swings across and back
  bash(){this.bt=1}
  // a point of the gun in the world, seen at the same spot of the screen as it is on the view model
  world(p,o=new T.Vector3()){o.set(...p).applyMatrix4(this.M);const c=this.g.cam,k=Math.tan(c.fov*Math.PI/360)/Math.tan(this.g.vmCam.fov*Math.PI/360);o.x*=k;o.y*=k;return o.applyMatrix4(c.matrixWorld)}
  update(dt,p,cam,o){const G=this.g,vis=o.show;this.root.visible=G.vmScene.visible=vis;if(!vis)return;this.t+=dt;this.st+=dt;const c=G.vmCam;c.position.copy(cam.position);c.quaternion.copy(cam.quaternion);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();this.root.matrix.copy(cam.matrixWorld);this.root.matrixWorldNeedsUpdate=true;
    const id=this.id=p.gun,H=HOLD[id],I=this.inf[id],ads=io(cl(p.ads,0,1));this.u.uTm.value=p.team;
    // walking, breathing, turning
    const go=p.grounded?cl(p.spd/5.6,0,1):0;this.run+=((p.run&&p.grounded&&p.spd>3?1:0)-this.run)*(1-Math.exp(-dt*11));const run=this.run*(1-ads);this.ph+=dt*(p.run?10.6:4.2+p.spd*1.05)*(go>.05?1:0);const ph=this.ph,amp=go*(1-.86*ads);
    const bx=Math.cos(ph)*.0085*amp*(1+run*1.6),by=-(Math.sin(ph)**2)*.0105*amp*(1+run*.9)+Math.sin(this.t*1.55)*.0016*(1-ads*.85);
    this.sx+=(cl(o.dyaw/Math.max(dt,.004)*.0060,-.055,.055)-this.sx)*Math.min(1,dt*13);this.sy+=(cl(o.dpitch/Math.max(dt,.004)*.0055,-.045,.045)-this.sy)*Math.min(1,dt*13);const lk=1-.80*ads;
    if(o.land)this.land=Math.min(.06,o.land*.010);this.land+=(0-this.land)*Math.min(1,dt*9);this.air+=((p.grounded?0:cl(-p.vy*.006,-.03,.035))-this.air)*Math.min(1,dt*10);
    const kz=this.kz.step(dt),ky=this.ky.step(dt),kp=this.kp.step(dt),kr=this.kr.step(dt);
    // hidden while guns are changed: it sinks and turns away
    const sw=p.sw>0?p.sw/p.swT:0,d=sw>.5?io((1-sw)*2):io(sw*2);let P=H.p.slice(),R=H.r.slice();
    // aiming: the sight comes in front of the eye
    const aP=[-I.sight[0],-I.sight[1],I.sight[2]-H.ad];for(let i=0;i<3;i++){P[i]=mix(P[i],aP[i],ads);R[i]*=1-ads}P[1]+=.012*Math.sin(ads*Math.PI);R[2]+=.10*Math.sin(ads*Math.PI);
    // running: the gun swings across the body
    if(run>.001){const q=Math.sin(ph);P[0]+=run*(-.030+q*.012);P[1]+=run*(-.030);P[2]+=run*.045;R[0]+=run*(-.16+q*q*.05);R[1]+=run*(.62+q*.05);R[2]+=run*(-.18+q*.05)}
    // in cover: the gun close to the body, its muzzle up
    if(o.tuck>.001){const k=o.tuck*(1-ads)*(p.rl>0||p.thr>0||p.sw>0?.25:1)*(1-run);P[0]+=.035*k;P[1]+=-.055*k;P[2]+=.05*k;R[0]+=.50*k;R[1]+=.02*k;R[2]+=.10*k}
    P[0]+=bx-this.sx*.42*lk;P[1]+=by+this.sy*.40*lk-this.land-this.air-d*.26+ky;P[2]+=kz+d*.05;R[0]+=kp-this.sy*.9*lk-d*.9+this.land*1.4;R[1]+=this.sx*1.0*lk+d*.25;R[2]+=kr-this.sx*1.1*lk+(p.mx||0)*-.028*lk+d*.35;
    // ---- hands at work
    let hP=[I.fore[0],I.fore[1],I.fore[2]],hR=[0,0,0],mP=I.mag.slice(),mR=[0,0,0],mV=!I.pump,bolt=0,lh=1;if(id==='pistol'){hP=[.004,-.050,.012];hR=[-1.02,.10,-.10]}
    const cyc=I.pump?.46:.62;const auto=!I.pump&&id!=='sniper';if(auto){const q=this.st/.10;if(q<1)bolt=Math.sin(q*Math.PI)*I.bolt;if(id==='pistol'&&p.ammo===0&&!p.rl)bolt=I.bolt*.92}
    if(I.pump&&p.pump>0){const u=1-p.pump/p.pumpT,q=cl((u-.18)/.62,0,1),b=q<.45?io(q/.45):1-io((q-.45)/.55);bolt=b*.075;const w=Math.sin(cl(u,0,1)*Math.PI);R[0]+=.10*w;R[2]+=.10*w;P[1]-=.012*w;P[2]+=.014*b;hP[2]-=bolt}
    if(id==='sniper'&&p.pump>0){const u=1-p.pump/p.pumpT,A=[.064,.060,-.082],e=[-.80,-.15,.55];const to=io(cl((u-.10)/.24,0,1))*(1-io(cl((u-.78)/.22,0,1))),q=cl((u-.36)/.40,0,1);bolt=(q<.45?io(q/.45):1-io((q-.45)/.55))*I.bolt;const w=Math.sin(cl(u,0,1)*Math.PI);R[0]+=.10*w;R[2]-=.20*w;P[2]+=.02*w;P[1]-=.01*w;for(let i=0;i<3;i++){hP[i]=mix(hP[i],A[i]-(i===2?bolt:0),to);hR[i]=mix(hR[i],e[i],to)}}
    if(p.rl>0){const u=cl(1-p.rl/p.rlT,0,1);
      if(H.rl==='mag'){const[gp,gr]=key(RG,u);const pk=id==='pistol'?.7:1;for(let i=0;i<3;i++){P[i]+=gp[i]*pk;R[i]+=gr[i]*pk}const at=[mP[0]+.004,mP[1]-(id==='sniper'?.030:id==='pistol'?.085:.088),mP[2]+(id==='rifle'?.018:0)],aR=[-.62,.0,-.12],off=[at[0]+.10,at[1]-.40,at[2]-.10],bA=id==='pistol'?[.032,.052,-.030]:id==="sniper"?[.066,.060,-.082]:[.056,I.sight?(.092):.09,(id==='smg'?.150:-.020)],bR=[-.80,-.15,.55],F0=hP.slice(),F1=hR.slice();
        const L=[[0,F0,F1],[.10,F0,F1],[.21,at,aR],[.27,at,aR],[.34,[at[0]+.012,at[1]-.10,at[2]-.012],aR],[.43,off,[-.8,.2,-.2]],[.50,off,[-.8,.2,-.2]],[.62,[at[0]+.010,at[1]-.085,at[2]-.006],aR],[.69,[at[0],at[1]-.006,at[2]],aR],[.72,at,aR],[.76,at,aR],[.845,bA,bR],[.865,bA,bR],[.905,[bA[0],bA[1],bA[2]-I.bolt*(id==='pistol'?.8:1)],bR],[.925,[bA[0]+.03,bA[1]+.004,bA[2]-I.bolt],bR],[1,F0,F1]];[hP,hR]=key(L,u);
        if(u>.27&&u<.72){const k=key(L,u)[0];for(let i=0;i<3;i++)mP[i]+=k[i]-at[i];mR=[(k[1]-at[1])*-.6,0,0]}if(u>.47&&u<.49)mV=false;if(u>.865&&u<.93)bolt=I.bolt*(u<.905?(u-.865)/.04:1-(u-.905)/.025);else if(id==='pistol'&&p.ammo===0&&u<.9)bolt=I.bolt*.92}
      else{const W=io(cl(Math.min(p.rlS/.18,p.rlE/.2),0,1));P[0]-=.045*W;P[1]+=.050*W;R[0]+=.24*W;R[1]-=.16*W;R[2]-=.62*W;const a=[.004,-.028,.094],lo=[.10,-.36,.0],F0=hP.slice();const v=u;[hP,hR]=key([[0,a,[-.70,0,-.1]],[.10,a,[-.7,0,-.1]],[.42,lo,[-.9,.2,-.2]],[.78,[.004,-.075,.080],[-.70,0,-.1]],[.90,a,[-.70,0,-.1]],[1,a,[-.70,0,-.1]]],v);if(W<1)for(let i=0;i<3;i++){hP[i]=mix(F0[i],hP[i],W);hR[i]*=W}mV=v>.42&&v<.93;mP=[hP[0]-.004,hP[1]+.040,hP[2]+.012];mR=[-.10,0,0];R[0]+=.03*Math.sin(cl((v-.82)/.18,0,1)*Math.PI)}}
    // a bomb is thrown with the left hand
    if(p.thr>0){const u=1-p.thr/p.thrT;const K=[[0,hP,hR],[.18,[.20,-.20,-.10],[-.6,.2,-.3]],[.42,[.27,.20,-.04],[-1.2,.2,-.4]],[.52,[.27,.24,-.08],[-1.4,.2,-.4]],[.66,[.12,.12,.50],[-.1,.1,-.2]],[.80,[.10,-.20,.42],[.1,.1,-.2]],[1,hP,hR]];const[a,b]=key(K,u);hP=a;hR=b;this.nd.visible=u>.16&&u<.60;R[1]-=.10*Math.sin(u*Math.PI);R[2]-=.12*Math.sin(u*Math.PI);P[1]-=.03*Math.sin(u*Math.PI)}else this.nd.visible=false;
    if(this.bt>0){this.bt=Math.max(0,this.bt-dt/.42);const u=1-this.bt,a=u<.28?io(u/.28):1-io((u-.28)/.72),w=Math.sin(Math.min(1,u/.5)*Math.PI);P[0]-=.15*a;P[1]+=.05*a;P[2]-=.20*a-.06*w*(u<.15?1:0);R[1]+=1.05*a;R[0]+=.18*a;R[2]+=.42*a}
    // ---- put it together. The gun looks along -z of the view, so it is turned round once
    const M=mul(this.M,P,[R[0],R[1],R[2]]);M.multiply(new T.Matrix4().makeRotationY(Math.PI));const scope=I.sight&&id==='sniper'&&ads>.86;for(const k in this.gun){const g=this.gun[k],on=k===id&&!scope;g.b.visible=g.s.visible=on;g.m.visible=on&&mV}
    const g=this.gun[id];g.b.matrix.copy(M);const t=new T.Matrix4();g.s.matrix.copy(M).multiply(t.makeTranslation(0,0,-bolt));g.m.matrix.copy(M).multiply(mul(new T.Matrix4(),mP,mR));this.hr.visible=this.hl.visible=!scope;this.hr.matrix.copy(M);this.hl.matrix.copy(M).multiply(mul(new T.Matrix4(),hP,hR));if(this.nd.visible)this.nd.matrix.copy(this.hl.matrix).multiply(t.makeTranslation(0,.0,.0));
    for(const q of this.root.children)q.matrixWorldNeedsUpdate=true;
    // the dot sits where the eye looks, if the ring is before it
    const s=V(I.sight).applyMatrix4(M),ring=id==='rifle'||id==='smg';this.dot.visible=ring&&!scope&&Math.hypot(s.x,s.y)<.0165&&sw<=0&&s.z<-.05;if(this.dot.visible)this.dot.matrix.makeScale(.0029,.0029,1).setPosition(0,0,s.z);
    // flame
    this.fk=Math.max(0,this.fk-dt/(I.pump||id==='sniper'?.075:.050));const fk=this.fk;this.u.uFl.value=fk*fk*.55;this.fu.uK.value=fk>0?(.55+fk*.6)*(1-.72*ads):0;const z0=I.muzzle,big=(1-.62*ads)*(id==='shotgun'?1.25:id==='sniper'?1.25:id==='pistol'?.8:id==='smg'?.8:.95)*(this.fs||1);this.fl.forEach((f,i)=>{f.visible=fk>0&&!scope;if(!f.visible)return;const m=f.matrix.copy(M).multiply(t.makeTranslation(z0[0],z0[1],z0[2]+(i?.0:.012)));if(i){m.multiply(t.makeRotationZ(this.fa+i*1.57)).multiply(t.makeRotationX(Math.PI/2)).multiply(t.makeScale(.040*big,.085*big,1)).multiply(t.makeTranslation(0,1,0))}else m.multiply(t.makeRotationZ(this.fa)).multiply(t.makeScale(.062*big,.062*big,1))})}
}
