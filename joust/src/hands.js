// What the rider sees of himself: the arm with the lance, the hand with the reins, the shield when he covers. They stand in the world, not on the glass.
import {T,mat,VH,HEAD,LIT,OUT,PBR} from './gfx.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export class Hands{
  constructor(g,pack){const mk=n=>{const g0=pack.geo(n),m=mat({side:T.DoubleSide,u:{uS:{value:g0.userData.s*(n==='shield'?1:.86)},uK:{value:new T.Vector2()}},v:VH+`in vec4 aC,aE;in vec2 aU;uniform float uS;out vec3 vP,vN,vL;out vec4 vC,vE;out vec2 vU;void main(){vec4 w=modelMatrix*vec4(position*uS,1.);vP=w.xyz;vL=position*uS;vN=mat3(modelMatrix)*normal;vC=aC;vE=aE;vU=aU/4096.;gl_Position=projectionMatrix*viewMatrix*w;}`,f:HEAD+LIT+OUT+PBR+`uniform vec3 uPal[16];uniform sampler2D uEmA;uniform sampler2DArray uTex;uniform vec2 uK;in vec3 vP,vN,vL;in vec4 vC,vE;in vec2 vU;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 a=vC.rgb*vC.rgb,pc=uPal[int(uK.x+.5)];float ro=vE.y;if(vE.w>.5){int eb=int(uK.y+.5);vec4 e=texture(uEmA,vec2((clamp(vU.x,.004,.996)+float(eb&3))*.25,(clamp(vU.y,.004,.996)+1.-float(eb>>2))*.5));a=mix(pc,e.rgb*e.rgb,e.a);}else if(vE.z>.5)a*=pc;
float s1=texture(uNoise,vL.xz*2.2+vL.y).b,s2=texture(uNoise,vL.zy*vec2(1.3,9.)+vL.x*3.).b;if(vE.x>.5){ro=sat(ro+(s2-.5)*.20+(s1-.5)*.1);a*=.86+.26*s1;}else{a*=.72+.55*s1;if(a.r>a.b*1.6&&vC.r>.44&&vE.w<.5){vec3 t=texture(uTex,vec3(vL.z*1.4,vL.x*1.4+vL.y,4.)).rgb;a=t*t*1.25;}}
float sh=mix(1.,shadow(uCam+vec3(0.,.3,0.),vec3(0.,1.,0.)),.85)*cloudSh(uCam);emit(shade(a,vE.x,ro,mix(.25,1.,vC.a),n,vP,sh),1.);}`}),q=new T.Mesh(g0,m);q.frustumCulled=false;q.matrixAutoUpdate=false;q.visible=false;g.scene.add(q);return q};this.R=mk('fp_hand');this.L=mk('fp_handl');this.S=mk('shield');this.b=0;this.th=0;this.re=0;this.sx=this.sy=0;this.m=new T.Matrix4();this.t=0}
  hide(){this.R.visible=this.L.visible=this.S.visible=false}
  paint(col,em){for(const q of[this.R,this.L,this.S])q.material.uniforms.uK.value.set(col,em)}
  // fist at P round the axis b, the forearm along e. P is given in the eye's own space: x right, y up, z back
  fist(q,P,b,e){const z=b.clone().normalize(),x=e.clone().sub(P);x.addScaledVector(z,-x.dot(z)).normalize();const y=V(0,0,0).crossVectors(z,x);this.m.makeBasis(x,y,z).setPosition(P);q.matrix.multiplyMatrices(this.cam,this.m);q.matrixWorldNeedsUpdate=true}
  // returns where the lance is and where it points, in the world
  update(dt,u,cam,o){this.cam=cam.matrixWorld;this.t+=dt;const k=(a,g,r)=>this[a]+=(g-this[a])*Math.min(1,dt*r);k('b',u.br?1:0,16);k('sx',Math.max(-.12,Math.min(.12,(o.dyaw||0)*1.4)),9);k('sy',Math.max(-.1,Math.min(.1,(o.dpitch||0)*1.4)),9);const th=u.th>0?Math.sin(Math.min(1,(.30-u.th)/.28)*Math.PI):0;this.th+=(th-this.th)*Math.min(1,dt*45);k('re',u.lance===1?0:u.lc>1.1?.35:u.lc>.25?1:.3,u.lance===1?9:7);const b=this.b,bob=o.bob||0;
    const P=V(.40-this.sx*.35-.05*b,-.40+bob*.5-this.sy*.2-.50*this.re-.04*b,-.42-.42*this.th+.10*Math.max(0,1-(u.hitT||9)/.25));
    // where it points: at the mark far ahead; upright behind the shield
    const inv=this.m.copy(this.cam).invert(),F=V(...o.at).applyMatrix4(inv).sub(P).normalize();F.lerp(V(.28,.95,-.35),b*.85).normalize();F.lerp(V(.1,.75,-.6),this.re*.7).normalize();
    this.R.visible=true;this.fist(this.R,P,F,V(P.x+.34,P.y-.30,P.z+.50));const wp=P.clone().applyMatrix4(this.cam),d=F.clone().transformDirection(this.cam);
    // left: the reins low in front of the saddle, the shield up when he covers
    const SP=V(-.62+.50*b-this.sx*.3,-.84+.58*b+bob*.5,-.62-.02*b),sn=V(-.35+.37*b,.05,-.93).normalize(),su=V(.10,1,-.05);{const y=sn,z=su.clone().addScaledVector(y,-su.dot(y)).normalize(),x=V(0,0,0).crossVectors(y,z);this.m.makeBasis(x,y,z).setPosition(SP);this.S.matrix.multiplyMatrices(this.cam,this.m);this.S.matrixWorldNeedsUpdate=true}this.S.visible=b>.03||true;this.L.visible=true;const LP=V(SP.x+.05,SP.y-.02,SP.z+.075);this.fist(this.L,LP,V(.35,.90,0),V(LP.x-.45,LP.y-.75,LP.z+.35));
    return{p:[wp.x,wp.y,wp.z],d:[d.x,d.y,d.z]}}
}
