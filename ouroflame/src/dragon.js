// Sculpted dragons on a living spine. Every vertex hangs on a frame of the spine; wings, jaw and tail move in the shader.
import * as T from 'three';import {U,COM} from './core.js';import {TAU,lerp,clamp,damp} from './lib.js';
export const N=20,ROWS=28;const data=new Float32Array(N*2*ROWS*4),tex=new T.DataTexture(data,N*2,ROWS,T.RGBAFormat,T.FloatType);tex.minFilter=tex.magFilter=T.NearestFilter;
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],bez=(P,n)=>{const o=[];for(let i=0;i<=n;i++){let q=P;while(q.length>1)q=q.slice(1).map((p,j)=>mix(q[j],p,i/n));o.push(q[0])}return o};
// kinds: 0 hide 1 membrane 2 horn 3 eye 4 crest 5 mouth
class B{constructor(){this.p=[];this.n=[];this.s=[];this.k=[];this.t=[];this.i=[]}
  v(p,n,s,k,u=0,v=0,w=0,f=0,m=0){const l=Math.hypot(...n)||1;this.p.push(...p);this.n.push(n[0]/l,n[1]/l,n[2]/l);this.s.push(s);this.k.push(k,u,v,w);this.t.push(f,m);return this.s.length-1}
  grid(R,C,f){const b=this.s.length;for(let r=0;r<=R;r++)for(let c=0;c<=C;c++)this.v(...f(r/R,c/C));for(let r=0;r<R;r++)for(let c=0;c<C;c++){const a=b+r*(C+1)+c,d=a+C+1;this.i.push(a,d,a+1,a+1,d,d+1)}}
  tube(P,rad,seg,o={}){const n=P.length,S=o.s??0;this.grid(n-1,seg,(r,c)=>{const i=Math.round(r*(n-1)),a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...t)||1;t=t.map(x=>x/l);const u=Math.abs(t[1])>.92?[1,0,0]:[0,1,0];let x=[u[1]*t[2]-u[2]*t[1],u[2]*t[0]-u[0]*t[2],u[0]*t[1]-u[1]*t[0]];l=Math.hypot(...x);x=x.map(q=>q/l);const y=[t[1]*x[2]-t[2]*x[1],t[2]*x[0]-t[0]*x[2],t[0]*x[1]-t[1]*x[0]],A=c*TAU,ca=Math.cos(A),sa=Math.sin(A),R=rad[i],d=[x[0]*ca+y[0]*sa,x[1]*ca+y[1]*sa,x[2]*ca+y[2]*sa];return[[P[i][0]+d[0]*R,P[i][1]+d[1]*R,P[i][2]+d[2]*R],d,S,o.k??2,r,c,o.k?1:.95,o.f||0,0]})}
  sculpt(buf,off,flag){const d=new DataView(buf,off,8),nv=d.getUint32(0,true),nt=d.getUint32(4,true),a=new Int16Array(buf.slice(off+8,off+8+nv*14)),t=new Uint16Array(buf.slice(off+8+nv*14,off+8+nv*14+nt*6)),b=this.s.length;for(let i=0;i<nv;i++){const j=i*7,x=a[j]/3000,y=a[j+1]/3000,z=a[j+2]/3000;this.v([x,y,Math.max(0,z)],[a[j+3],a[j+4],a[j+5]],clamp(-z/10,0,1),0,0,0,a[j+6]/127,flag,0)}for(const q of t)this.i.push(b+q);return off+8+nv*14+nt*6}
  build(){const g=new T.InstancedBufferGeometry(),f=(n,a,k)=>g.setAttribute(n,new T.BufferAttribute(new Float32Array(a),k));f('position',this.p,3);f('normal',this.n,3);f('aS',this.s,1);f('aK',this.k,4);f('aT',this.t,2);g.setIndex(this.i);return g}}
const KD={drake:{w:1,sn:1.38,g:1,R:[[0,.26],[.06,.235],[.15,.31],[.26,.52],[.36,.6],[.46,.5],[.56,.38],[.72,.22],[.88,.105],[1,.02]],cr:1,tl:1,wg:1,horns:[[[.2,.27,-.02],[.36,.5,-.45],[.62,.5,-1.05],[.5,.86,-1.7],.12],[[.3,.12,-.12],[.55,.12,-.42],[.66,.06,-.85],.065],[[.33,-.12,-.05],[.5,-.2,-.3],[.55,-.24,-.62],.05]]},
  brute:{w:1.3,sn:1.12,g:1.43,R:[[0,.36],[.06,.36],[.15,.48],[.26,.76],[.36,.86],[.46,.72],[.56,.52],[.72,.32],[.88,.17],[1,.05]],cr:.75,tl:1.3,wg:1.08,horns:[[[.3,.26,.05],[.95,.55,-.1],[1.12,.15,.55],[.72,-.02,1.0],.17],[[.3,.3,-.15],[.6,.62,-.45],[.62,.55,-1.0],.11],[[.42,-.05,-.1],[.75,-.12,-.3],[.8,-.1,-.65],.08]]},
  king:{w:1.12,sn:1.5,g:1.13,R:[[0,.3],[.06,.27],[.15,.36],[.26,.6],[.36,.68],[.46,.55],[.56,.42],[.72,.26],[.88,.13],[1,.02]],cr:1.5,tl:1.35,wg:1.12,horns:[[[.2,.28,.0],[.45,.8,-.3],[.85,.75,-1.15],[.55,1.4,-2.1],.14],[[.3,.2,-.08],[.85,.36,-.35],[1.15,.2,-1.05],.09],[[.12,.32,.12],[.2,.75,-.15],[.2,.95,-.75],.075],[[.36,-.1,-.05],[.65,-.24,-.35],[.68,-.3,-.8],.065]]}};
const cv=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]){let u=(x-t[i-1][0])/(t[i][0]-t[i-1][0]);u=u*u*(3-2*u);return lerp(t[i-1][1],t[i][1],u)}return t[t.length-1][1]};
function extras(b,o,hi){const w=o.w,S=o.sn,g=o.g;
  for(const m of[-1,1]){const ec=[m*.315*w,.165,.43],er=.078;b.grid(hi?8:4,hi?12:6,(r,c)=>{const t=r*Math.PI,p=c*TAU,n=[Math.sin(t)*Math.cos(p),Math.cos(t),Math.sin(t)*Math.sin(p)];return[[ec[0]+n[0]*er*.72,ec[1]+n[1]*er*.86,ec[2]+n[2]*er*1.25],n,0,3,n[2]*m*(m>0?1:-1),n[1],1]});
    for(const H of o.horns){const P=H.slice(0,-1).map(p=>[p[0]*m,p[1],p[2]]),n=hi?22:6,c=bez(P,n);b.tube(c,c.map((_,i)=>H[H.length-1]*(1-Math.pow(i/n,1.5))*(1+(hi?.09*(i%2):0))+.003),hi?9:5,{k:2})}
    if(hi)for(let i=0;i<10;i++){const f=i/9,z=lerp(.5,S-.02,f),x=lerp(.225*w,.1*w,f),L=(i===8?.17:i===4?.12:.065+.03*(i%2));b.tube([[m*x,-.07,z],[m*(x+.006),-.09-L*.6,z+.004],[m*x*.97,-.09-L,z-.02]],[.026,.018,.001],5,{k:2});const x2=x*.92;b.tube([[m*x2,-.13,z-.05],[m*x2,-.05,z-.045],[m*x2*.98,.0+L*.25,z-.06]],[.022,.015,.001],5,{k:2,f:2})}
    // cheek fins
    b.grid(3,6,(r,c)=>{const a=lerp(-.9,.75,c),L=(.26+.42*r)*(1+.18*Math.cos(c*Math.PI*6)*r),q=[(.33*w)+L*.55*Math.cos(a),-.02+L*.75*Math.sin(a),-.12-L*.95];return[[m*q[0],q[1],q[2]],[m*.7,.4,.4],0,1,r,c,.6]});
    // claws
    const claw=(x,y,z,s,L)=>{for(let j=-1;j<=1;j++)b.tube(bez([[m*(x+j*.055*g),y,z],[m*(x+j*.12*g),y-.05,z-.16*g],[m*(x+j*.13*g),y-.17*g,z-.24*g]],hi?5:2),(hi?[.05,.05,.043,.032,.018,.002]:[.05,.035,.002]).map(q=>q*L*g),hi?6:4,{k:2,s})};claw(.6*g,-.86*g,0,.4,1);claw(.55*g,-.74*g,0,.675,1.1)}
  b.grid(1,1,(r,c)=>[[(c-.5)*.4*w*(1-r*.5),-.088,.12+r*(S-.25)],[0,-1,0],0,5,r,c,.6]);b.grid(1,1,(r,c)=>[[(c-.5)*.36*w*(1-r*.5),-.118,.12+r*(S-.35)],[0,1,0],0,5,r,c,.6,2]);
  if(hi)b.grid(8,4,(r,c)=>{const x=(c-.5)*2;return[[x*.095*w*(1-r*r*.75),-.112+.035*(1-x*x)+Math.sin(r*3)*.03,.15+r*(S-.5)],[x*.4,1,0],0,5,r,c,1,2]});
  // crest: blades with a hooked edge
  const cn=hi?34:14;for(let i=0;i<cn;i++){const f=i/(cn-1),s=lerp(-.0,.965,Math.pow(f,1.05)),h=o.cr*(.13+.34*Math.sin(Math.pow(1-f,.75)*Math.PI*.96))*(i%2?.78:1)+.035,L=(.26+.12*o.cr)*(1-.55*f)*(hi?1:1.7),y=cv(o.R,s)*.94-.02,a=b.s.length;const P=[[0,y,L*.55],[0,y+h*.55,L*.12],[0,y+h,-L*.75],[0,y+h*.42,-L*.42],[0,y,-L*.45]];for(const sd of[-1,1]){for(const p of P){const e=(p[1]-y)/h;b.v([sd*.035*(1-e),p[1],p[2]],[sd,.25,.1],s,4,0,e,1)}}for(const sd of[0,5]){const q=a+sd;b.i.push(q,q+1,q+3,q+1,q+2,q+3,q,q+3,q+4)}}
  // tail blade
  const tl=o.tl;b.grid(hi?8:3,2,(r,c)=>{const wd=Math.sin(Math.pow(r,.62)*Math.PI)*.46*tl*(r<.15?.5:1);return[[(c-.5)*2*wd,c===.5?.06:0,.5-r*2*tl],[0,1,0],.985,1,r,Math.abs(c-.5)*2,.4]});
  // wings
  const at=.272,K=o.wg*1.0,dn=hi?11:4,un=hi?8:3;for(const m of[-1,1]){const S0=[.34*g,.24*g,.5],E=[1.55,.48,1.0],W=[2.85,.40,1.65],F=[[5.95,.0,.35],[5.5,-.05,-1.55],[4.35,-.05,-2.75],[2.75,-.02,-3.05]],Bd=[.44*g,.02,-2.5],sc=p=>[p[0]*m*K,p[1]*K,p[2]*K];
    const rib=(A,Z,t)=>{const p=mix(A,Z,t);p[1]+=Math.sin(t*Math.PI)*.26;p[2]+=Math.sin(t*Math.PI)*.2;return p};
    for(let j=0;j<3;j++)b.grid(dn,un,(r,c)=>{const sn=Math.sin(c*Math.PI),e=1-.22*sn*(j?1:.7),t=r*e,p=mix(rib(W,F[j],t),rib(W,F[j+1],t),c);return[sc(p),[0,1,0],at,1,r,c,sn,1,sn*Math.sin(r*Math.PI*.85)]});
    b.grid(dn,un*2,(r,c)=>{const fr=c<.5?mix(S0,E,c*2):mix(E,W,c*2-1),sn=Math.sin(c*Math.PI),bk=mix(Bd,F[3],c),p=mix(fr,bk,r*(1-.19*sn));p[1]+=Math.sin(r*Math.PI)*.22;return[sc(p),[0,1,0],at,1,r,c,sn,1,Math.sin(r*Math.PI*.8)*sn]});
    b.grid(1,un,(r,c)=>{const e=c<.5?mix(S0,E,c*2):mix(E,W,c*2-1);return[sc(r?mix([.34*g,.2,1.05],W,c):[e[0],e[1],e[2]]),[0,1,0],at,1,.2,c,.3,1,0]});
    const q=hi?9:5;b.tube(bez([S0,mix(S0,E,.6),[1.6,.52,1.02],mix(E,W,.45),W],hi?14:5).map(sc),(hi?[.24,.25,.245,.22,.19,.165,.15,.145,.15,.145,.135,.125,.12,.125,.13]:[.24,.23,.17,.15,.13,.12]).map(x=>x*K*lerp(1,g,.6)),q,{k:0,s:at,f:1});
    for(let j=0;j<4;j++){const p=[],n=hi?14:5;for(let i=0;i<=n;i++)p.push(sc(rib(W,F[j],i/n*1.015)));b.tube(p,p.map((_,i)=>K*(.098*Math.pow(1-i/n,.7)+.012+(hi&&(i===5||i===10)?.016:0))),hi?6:4,{k:0,s:at,f:1})}
    b.tube(bez([W,[3.1,.56,2.1],[3.0,.42,2.6]],hi?6:3).map(sc),(hi?[.1,.1,.085,.065,.045,.022,.002]:[.1,.07,.04,.002]).map(x=>x*K),hi?7:4,{k:2,s:at,f:1})}}
const skip=(buf,o,n)=>{while(n--){const d=new DataView(buf,o,8);o+=8+d.getUint32(0,true)*14+d.getUint32(4,true)*6}return o};
const VS=COM+`uniform sampler2D uSp;uniform vec4 uMe;in float aS;in vec4 aK;in vec2 aT;in vec4 iA,iB,c1,c2,c3,c4;out vec3 vP,vN,vR,vX,vF,vU;out vec4 vK,v1,v2,v3,v4;out float vW;
vec4 P(int i,int r){return texelFetch(uSp,ivec2(clamp(i,0,${N-1}),r),0);}vec4 Q(int i,int r){return texelFetch(uSp,ivec2(clamp(i,0,${N-1})+${N},r),0);}
void main(){int r=int(iA.x+.5);float u=min(aS,.9999)*${(N-1).toFixed(1)};int i=int(floor(u));float f=u-float(i);vec3 a=P(i,r).xyz,b=P(i+1,r).xyz,z=i>0?P(i-1,r).xyz:2.*a-b,w=i<${N-2}?P(i+2,r).xyz:2.*b-a;
vec3 C=.5*((2.*a)+(b-z)*f+(2.*z-5.*a+4.*b-w)*f*f+(3.*a-z-3.*b+w)*f*f*f),D=.5*((b-z)+2.*(2.*z-5.*a+4.*b-w)*f+3.*(3.*a-z-3.*b+w)*f*f);
vec3 up=mix(Q(i,r).xyz,Q(i+1,r).xyz,f);vec3 F=-normalize(D);vec3 X=normalize(cross(up,F)),Up=cross(F,X);vec3 q=position,n=normal;vec3 rest=position+vec3(0,0,-aS*10.);vW=0.;
if(aT.x>.5&&aT.x<1.5){float sw=iB.x,ax=abs(q.x),sg=sign(q.x),wr=2.85;q.z-=sw*pow(max(ax-.3,0.),1.22)*.62;ax*=1.-sw*.34;q.z+=iB.z*(1.+ax*.16);float ph=iA.z,am=iA.w,t1=am*(sin(ph)*.60+.10)  ,t2=am*(sin(ph-1.05)*.74-.06);float inn=min(ax,wr),ou=max(ax-wr,0.);float bl=-cos(ph-.5)*am;vW=bl;
#ifdef ME
q.z+=ax*uMe.w;
#endif
float y=q.y+aT.y*(.18+bl*.38);
vec2 e=vec2(cos(t1),sin(t1))*inn+vec2(cos(t1+t2),sin(t1+t2))*ou;float tt=ax>wr?t1+t2:t1;q=vec3(sg*(e.x-sin(tt)*y),e.y+cos(tt)*y,q.z+sin(ph-.3)*am*.13*ax);float cc=cos(tt),ss=sin(tt)*sg;n=vec3(n.x*cc-n.y*ss,n.x*ss+n.y*cc,n.z);
#ifdef ME
q.x+=sg*uMe.x;q.y+=uMe.y;
#endif
}
else if(aT.x>2.5){float r=iB.w;q.y+=mix(-2.6,0.,smoothstep(0.,1.,r));q.z+=mix(-1.4,.0,r)+sin(uT*7.+sign(q.x))*.015;q.x*=mix(1.5,1.,r);}
else if(aT.x>1.5){float j=iB.y*.58,cj=cos(j),sj=sin(j);vec2 o=vec2(q.y+.12,q.z-.05);q.y=o.x*cj-o.y*sj-.12;q.z=o.x*sj+o.y*cj+.05;n.yz=vec2(n.y*cj-n.z*sj,n.y*sj+n.z*cj);}
q*=iA.y;vec3 W=C+X*q.x+Up*q.y+F*q.z;vP=W;vN=X*n.x+Up*n.y+F*n.z;vR=rest;vX=X;vU=Up;vF=F;vK=aK;v1=c1;v2=c2;v3=c3;v4=c4;gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`;
const FS=COM+`uniform sampler2D tScale;in vec3 vP,vN,vR,vX,vF,vU;in vec4 vK,v1,v2,v3,v4;in float vW;out vec4 o;
void main(){float k=vK.x;vec3 V=normalize(uCam-vP),n=normalize(vN);float ds=length(uCam-vP);
#ifndef ME
if(ds<2.8&&fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)>smoothstep(1.3,2.8,ds))discard;
#endif
float ao=vK.w;vec3 b;float ro=.5,sp=.5,tr=0.;vec3 em=vec3(0);float mb=step(.5,k)*step(k,1.5);
 if(mb>.5||(k>3.5&&k<4.5)){vec3 g=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(g,V)<0.)g=-g;if(dot(n,V)<0.)n=-n;n=normalize(mix(n,g,mb>.5?.7:.85));ao=1.;}
 float hit=v1.a,glow=v3.a;
 if(k<.5){vec3 rn=normalize(cross(dFdx(vR),dFdy(vR)));float top=smoothstep(.35,.75,abs(rn.y));float big=mix(1.35,.8,smoothstep(-.4,.7,vR.z));
#ifdef ME
big*=1.9;
#endif
vec2 p1=vec2(vR.x,-vR.z)*big,p2=vec2(vR.y,-vR.z)*big;vec3 s1=texture(tScale,p1).rgb,s2=texture(tScale,p2).rgb,s=mix(s2,s1,top);
  float un=smoothstep(-.35,-.8,rn.y*sign(dot(vN,vU))*1.)*smoothstep(.2,-.6,vR.z);vec2 d=(s.xy*2.-1.)*1.05;float fd=smoothstep(130.,25.,ds);d*=fd;float hh=mix(.62,s.b,fd);float f2=smoothstep(26.,4.,ds);if(f2>.01){vec3 g1=texture(tScale,p1*3.7).rgb,g2=texture(tScale,p2*3.7).rgb,g=mix(g2,g1,top);d+=(g.xy*2.-1.)*.55*f2;hh*=mix(1.,.62+.5*g.b,f2);}
  vec3 T1=mix(vU,vX,top);n=normalize(n+T1*d.x*(1.-un)*.9-vF*d.y*.9*(1.-un));float pl=fract(-vR.z*4.2);if(un>.01){n=normalize(n+vF*(pl-.5)*.7*un*fd);hh=mix(hh,.4+.6*smoothstep(0.,.25,pl),un);}
  float bel=smoothstep(.12,-.3,dot(normalize(vN),vU));float mt=texture(tN,vR.xz*.16+vR.y*.1).r;b=mix(v1.rgb*(.45+.75*hh)*(.72+.56*mt),v2.rgb*(.55+.6*hh),bel*.9);float rdg=smoothstep(.55,1.,dot(normalize(vN),vU));b=mix(b,v4.rgb*.0+v1.rgb*.35,rdg*.55*(.4+.6*mt));
  b=mix(b,v2.rgb*.7,smoothstep(.9,1.45,vR.z)*.25);ro=mix(.42,.6,1.-hh);sp=.7;ao*=.45+.55*smoothstep(.0,.5,hh);
  em+=v4.rgb*glow*smoothstep(.30,.06,hh)*(.5+.5*sin(vR.z*2.4+uT*5.))*2.2*smoothstep(.3,-.5,dot(normalize(vN),vU));
  if(v2.a>.001){float c=texture(tN,vR.xz*.23+vec2(vR.y*.3,uT*.012)).b;em+=vec3(6.,1.1,.12)*smoothstep(.11,.02,c)*v2.a*(.6+.4*sin(uT*2.+vR.z));}
 }else if(k<1.5){float e=vK.y;float ve=texture(tN,vec2(e*.7,vK.z*.35)*1.6).b;b=mix(v3.rgb*.75,v3.rgb*1.15,e)*(.62+.7*smoothstep(.02,.3,ve));b=mix(b,v1.rgb*.55,.55*(1.-vK.w)*(1.-e*.6));b*=1.-.45*smoothstep(.93,1.,e);{float f2=smoothstep(60.,6.,ds);if(f2>.01){vec2 q=vec2(e*1.3,vK.z*.8);q+=texture(tN,q*.9).rg*.10;float r1=1.-abs(texture(tN,q*.55).r*2.-1.),r2=1.-abs(texture(tN,q*1.7+.3).g*2.-1.);float vn=max(smoothstep(.86,.99,r1),smoothstep(.88,1.,r2)*.6);b*=mix(1.,1.-.5*vn,f2);b*=mix(1.,.62+.75*texture(tN,q*3.1).b,f2*.7);n=normalize(n+(vX*(r1-.5)+vF*(r2-.5))*.28*f2);}}tr=.85;ro=.62;sp=.25;}
 else if(k<2.5){float e=vK.y;b=mix(vec3(.50,.42,.30),vec3(.055,.045,.045),smoothstep(.15,.95,e));b=mix(b,v2.rgb*.5,.15);b*=.7+.5*texture(tN,vec2(e*3.,vK.z)).b;ro=.32;sp=1.;}
 else if(k<3.5){float pu=smoothstep(.62,.5,abs(vK.y)*3.2+pow(abs(vK.z),2.)*.45);b=v4.rgb*.35;em=v4.rgb*(1.6+glow*2.)*(1.-pu*.96);ro=.08;sp=1.5;}
 else if(k<4.5){b=mix(v1.rgb*.6,v3.rgb,vK.z*.9);tr=.4;sp=.3;}
 else{b=vec3(.30,.05,.04)*(.6+.4*vK.z);ro=.25;sp=.8;em=vec3(5.,1.6,.3)*glow*smoothstep(.75,.0,vK.y);}
 float nl=dot(n,uSun),cs=cloudSh(vP);vec3 H=normalize(uSun+V);float nh=max(dot(n,H),0.),nv=max(dot(n,V),.02);float a2=ro*ro;a2*=a2;float dd=nh*nh*(a2-1.)+1.;float G=a2/(3.14*dd*dd)*.25/mix(max(nl,.05)*nv*4.,1.,.55);float Fr=.04+.96*pow(1.-max(dot(H,V),0.),5.);
 vec3 L=uSunC*max(nl*.92+.08,0.)*cs+uAmb*(.58+.42*n.y)*ao+uBnc*(.6-.6*n.y)*ao*1.3;L+=uSunC*tr*pow(max(dot(-V,uSun)*.5+.5,0.),2.)*max(-nl+.25,0.)*1.5*cs;vec3 c=b*L+b*fireL(vP,n);c+=uSunC*G*Fr*sp*step(0.,nl)*cs*ao;
 vec3 R=reflect(-V,n);c+=mix(uBnc,skyBase(R),smoothstep(-.2,.3,R.y))*(.03+.5*pow(1.-nv,5.))*sp*ao*(1.-ro*.6);c+=mix(uHs,uAmb,.4)*pow(1.-nv,4.)*.22*(mb>.5?.4:1.);
 c+=em;c=mix(c,vec3(2.6,1.1,.35)*(.5+b*2.),hit*.42);c=mix(c,b*.04,v4.a);o=vec4(air(c,vP),1.);}`;
export const lin=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255].map(x=>Math.pow(x,2.2))};
export class Dragons{
  constructor(buf,scenes){this.list=[];this.free=[...Array(ROWS).keys()].reverse();U.uSp={value:tex};U.uMe={value:new T.Vector4(1.4,-.5,0,.5)};this.mat=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:U,vertexShader:VS,fragmentShader:FS,side:T.DoubleSide});this.matMe=this.mat.clone();this.matMe.uniforms=U;this.matMe.defines={ME:1};this.k={};let off=0;const gs={};for(const k in KD)for(const l of['hi','lo']){const b=gs[k+l]=new B();off=b.sculpt(buf,off,0);off=b.sculpt(buf,off,0);off=b.sculpt(buf,off,2);extras(b,KD[k],l==='hi')}
    const mk=(key,b,cap,sc)=>{const g=b.build(),at={};for(const n of['iA','iB','c1','c2','c3','c4']){at[n]=new T.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(T.DynamicDrawUsage);g.setAttribute(n,at[n])}g.instanceCount=0;const m=new T.Mesh(g,key==='me'?this.matMe:this.mat);m.frustumCulled=false;m.renderOrder=1;sc.add(m);this.k[key]={g,at,cap,m,n:0}};
    for(const k in KD){mk(k+'hi',gs[k+'hi'],8,scenes[0]);mk(k+'lo',gs[k+'lo'],20,scenes[0])}{const b=new B();b.sculpt(buf,0,0);let o=skip(buf,0,1);b.sculpt(buf,o,0);o=skip(buf,o,1);b.sculpt(buf,o,2);extras(b,KD.drake,true);arms(b);mk('me',b,1,scenes[1])}}
  add(d){d.row=this.free.pop()??-1;this.list.push(d);return d}
  del(d){const i=this.list.indexOf(d);if(i<0)return;this.list.splice(i,1);if(d.row>=0)this.free.push(d.row);d.row=-1}
  flush(cam,near){for(const k in this.k)this.k[k].n=0;for(const d of this.list){if(d.row<0||d.hide)continue;const ds=d.p.distanceTo(cam.position)/d.sc;const K=this.k[d.me?'me':d.kind+(ds<near?'hi':'lo')];if(K.n>=K.cap)continue;const i=K.n++*4,A=K.at;d.write(data,d.row*N*8);const s=(a,x,y,z,w)=>{const q=A[a].array;q[i]=x;q[i+1]=y;q[i+2]=z;q[i+3]=w};
      s('iA',d.row,d.sc,d.phase,d.amp);s('iB',d.sweep,d.jaw,d.wz||0,d.reach||0);s('c1',...d.col[0],clamp(d.flash));s('c2',...d.col[1],d.lava||0);s('c3',...d.col[2],d.glow);s('c4',...d.col[3],d.burn||0)}
    for(const k in this.k){const K=this.k[k];K.g.instanceCount=K.n;K.m.visible=K.n>0;if(K.n)for(const a in K.at){K.at[a].clearUpdateRanges();K.at[a].addUpdateRange(0,K.n*4);K.at[a].needsUpdate=true}}tex.needsUpdate=true}}
const a_=new T.Vector3,b_=new T.Vector3;
// skull at p, looking along f with up u; the spine trails behind it
export class Dragon{constructor(kind,sc,col,o={}){this.kind=kind;this.sc=sc;this.col=col.map(lin);this.L=10*sc/(N-1);this.p=new T.Vector3;this.f=new T.Vector3(0,0,1);this.u=new T.Vector3(0,1,0);this.n=Array.from({length:N},()=>new T.Vector3);this.up=Array.from({length:N},()=>new T.Vector3(0,1,0));this.phase=Math.random()*6;this.amp=1;this.sweep=0;this.jaw=0;this.flash=0;this.glow=0;this.eff=.5;this.brk=0;this.w=0;Object.assign(this,o)}
  place(p,f){this.p.copy(p);this.f.copy(f).normalize();this.u.set(0,1,0);for(let i=0;i<N;i++){this.n[i].copy(p).addScaledVector(this.f,-this.L*i);this.up[i].copy(this.u)}return this}
  // eff: how hard it beats its wings 0..1, dive: folded 0..1
  step(dt,eff,dive=0){this.eff=damp(this.eff,eff,3,dt);this.sweep=damp(this.sweep,dive,3.5,dt);const sp=(2.3+this.eff*6.5)/Math.pow(this.sc/2.4,.42);this.phase+=dt*sp*(1-.8*this.sweep);this.amp=damp(this.amp,(.32+.85*this.eff)*(1-.8*this.sweep),4,dt);this.flash=Math.max(0,this.flash-dt*3.5);const n=this.n;n[0].copy(this.p);const st=1-Math.exp(-dt*9);for(let i=1;i<N;i++){// the first joints follow the skull stiffly, the tail is loose
      const k=i<7?1-i/9:.0;b_.copy(this.p).addScaledVector(this.f,-this.L*i);a_.copy(n[i]);if(k>0)a_.lerp(b_,k*k*Math.min(1,dt*11));if(this.me)a_.copy(b_);else if(this.stiff)a_.lerp(b_,this.stiff*(i<9?1:.4));a_.sub(n[i-1]);const l=a_.length()||1;n[i].copy(n[i-1]).addScaledVector(a_,this.L/l)}
    this.up[0].copy(this.u);for(let i=1;i<N;i++)this.me?this.up[i].copy(this.u):this.up[i].lerp(this.up[i-1],1-Math.exp(-dt*(16-i*.5))).normalize()}
  write(a,o){const w=this.sc*.16*(1-this.sweep*.7);for(let i=0;i<N;i++){const f=i/(N-1),q=this.n[i],u=this.up[i],b=(Math.sin(this.phase-2.6-f*4.2)*(f<.15?.35*f/.15:.35+f*1.9)+(i<8?-Math.sin(this.phase)*.35*this.amp:0))*w,s=Math.sin(this.phase*.5-f*6)*f*f*w*3.2;a_.subVectors(this.n[Math.max(0,i-1)],this.n[Math.min(N-1,i+1)]).cross(u).normalize();const j=o+i*4,k=o+(N+i)*4;a[j]=q.x+u.x*b-a_.x*s;a[j+1]=q.y+u.y*b-a_.y*s;a[j+2]=q.z+u.z*b-a_.z*s;a[j+3]=0;a[k]=u.x;a[k+1]=u.y;a[k+2]=u.z;a[k+3]=0}}
  mouth(o,d=1.5){return o.copy(this.p).addScaledVector(this.f,d*this.sc).addScaledVector(this.u,-.1*this.sc)}
  chest(o){return o.copy(this.n[6])}}
export const COL={me:['#4a2c22','#b88a58','#74361f','#ffb648'],moss:['#3d4a2a','#b9a878','#52662e','#c8f05a'],ember:['#a3361a','#e6b070','#e8782c','#ffc13a'],frost:['#7fa3bd','#eef4f8','#8fd0ee','#9fe8ff'],storm:['#2b2a4c','#8f86b8','#6a5ad0','#f4e85a'],king:['#17141a','#4a3a3c','#5a1614','#ff5a1a']};
// what a dragon sees of itself when it reaches out: two arms with open talons (skull space, flag 3)
export function arms(b){for(const m of[-1,1]){const A=bez([[m*.85,-1.35,-.6],[m*1.35,-1.05,.5],[m*1.0,-.62,1.5],[m*.55,-.5,2.15]],16);b.tube(A,A.map((_,i)=>{const t=i/16;return .30-.13*t+.05*Math.sin(t*Math.PI*2.2)+(t>.93?.03:0)}),14,{k:0,f:3});
  for(let j=0;j<4;j++){const th=j===3,sx=th?-.62:(j-1)*.42,o=[m*(.55+(th?-.02:(j-1)*.09)),-.5+(th?-.05:.03),2.12],P=th?[o,[o[0]-m*.18,-.62,2.3],[o[0]-m*.22,-.60,2.55]]:[o,[o[0]+m*sx*.32,-.36+(1-Math.abs(j-1))*.04,2.42],[o[0]+m*sx*.52,-.40,2.75]];const f=bez(P,8);b.tube(f,f.map((_,i)=>.095-.028*i/8+(i===4?.018:0)),9,{k:0,f:3});const e=f[8],c=bez([e,[e[0]+m*sx*.1,e[1]+.06,e[2]+.2],[e[0]+m*sx*.12,e[1]-.16,e[2]+.42]],9);b.tube(c,c.map((_,i)=>.072*Math.pow(1-i/9,.75)+.002),8,{k:2,f:3})}}}
