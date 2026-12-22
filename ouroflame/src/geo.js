// Dragons built by code. Every vertex is an offset from a frame on the spine (aS: 0 skull .. 1 tail tip); the shader bends the rest.
import * as T from 'three';
import {TAU,lerp,clamp} from './lib.js';
// kinds: 0 hide, 1 membrane, 2 horn and claw, 3 eye, 4 crest, 5 mouth
class B{constructor(){this.p=[];this.n=[];this.s=[];this.k=[];this.t=[];this.i=[]}
  v(p,n,s,kind,u=0,v=0,w=0,flag=0,m=0){const l=Math.hypot(...n)||1;this.p.push(...p);this.n.push(n[0]/l,n[1]/l,n[2]/l);this.s.push(s);this.k.push(kind,u,v,w);this.t.push(flag,m);return this.s.length-1}
  grid(rows,cols,f){const b=this.s.length;for(let r=0;r<=rows;r++)for(let c=0;c<=cols;c++)this.v(...f(r/rows,c/cols));for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const a=b+r*(cols+1)+c,d=a+cols+1;this.i.push(a,d,a+1,a+1,d,d+1)}}
  // smooth normals of one patch from its triangles, in local space
  relax(from){const P=this.p,N=this.n;for(let v=from;v<this.s.length;v++)N[v*3]=N[v*3+1]=N[v*3+2]=0;for(let q=0;q<this.i.length;q+=3){const[a,b,c]=[this.i[q],this.i[q+1],this.i[q+2]];if(a<from)continue;const x1=P[b*3]-P[a*3],y1=P[b*3+1]-P[a*3+1],z1=P[b*3+2]-P[a*3+2],x2=P[c*3]-P[a*3],y2=P[c*3+1]-P[a*3+1],z2=P[c*3+2]-P[a*3+2],nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2;for(const v of[a,b,c]){N[v*3]+=nx;N[v*3+1]+=ny;N[v*3+2]+=nz}}for(let v=from;v<this.s.length;v++){const l=Math.hypot(N[v*3],N[v*3+1],N[v*3+2])||1;N[v*3]/=l;N[v*3+1]/=l;N[v*3+2]/=l}}
  tube(pts,rad,seg,o={}){const n=pts.length;const S=o.s??0,kind=o.kind??2;let up=[0,1,0];
    this.grid(n-1,seg,(r,c)=>{const i=Math.round(r*(n-1)),a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...t)||1;t=t.map(x=>x/l);let u=Math.abs(t[1])>.92?[1,0,0]:up;let x=[u[1]*t[2]-u[2]*t[1],u[2]*t[0]-u[0]*t[2],u[0]*t[1]-u[1]*t[0]];l=Math.hypot(...x);x=x.map(q=>q/l);const y=[t[1]*x[2]-t[2]*x[1],t[2]*x[0]-t[0]*x[2],t[0]*x[1]-t[1]*x[0]];const an=c*TAU,ca=Math.cos(an),sa=Math.sin(an),R=rad[i],d=[x[0]*ca+y[0]*sa,x[1]*ca+y[1]*sa,x[2]*ca+y[2]*sa];return[[pts[i][0]+d[0]*R,pts[i][1]+d[1]*R,pts[i][2]+d[2]*R],d,S,kind,r,c,0,o.flag||0,0]})}
  build(){const g=new T.InstancedBufferGeometry();const f=(n,a,k)=>g.setAttribute(n,new T.BufferAttribute(new Float32Array(a),k));f('position',this.p,3);f('normal',this.n,3);f('aS',this.s,1);f('aK',this.k,4);f('aT',this.t,2);g.setIndex(this.i);return g}}
const curve=(tab,x)=>{for(let i=1;i<tab.length;i++)if(x<=tab[i][0]){const a=tab[i-1],b=tab[i];let t=(x-a[0])/(b[0]-a[0]);t=t*t*(3-2*t);return lerp(a[1],b[1],t)}return tab[tab.length-1][1]};
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const bez=(P,n)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n;let q=P.map(p=>[...p]);while(q.length>1)q=q.slice(1).map((p,j)=>mix(q[j],p,t));o.push(q[0])}return o};
export function dragonGeo(o={}){
  const b=new B(),q=o.q??1,W=o.wing??1,rows=Math.round((o.rows??44)*q),seg=Math.round(12*Math.max(.6,q));
  const R=o.r||[[0,.27],[.06,.25],[.16,.36],[.27,.66],[.36,.7],[.46,.56],[.56,.4],[.72,.24],[.88,.12],[1,.02]],flat=o.flat??.92;
  // hide
  b.grid(rows,seg,(r,c)=>{const s=r,rr=curve(R,s),a=c*TAU+Math.PI/2,x=Math.cos(a),y=Math.sin(a),e=.004,dr=(curve(R,Math.min(1,s+e))-curve(R,Math.max(0,s-e)))/(2*e)/10;return[[x*rr,y*rr*flat*(y<0?.9:1),0],[x,y/flat,dr],s,0,s,c,y]});
  // skull
  const hs=o.head??1,sec=o.skull||[[-.35,.24,.22,-.22],[-.05,.38,.34,-.22],[.25,.45,.4,-.14],[.5,.37,.34,-.07],[.75,.25,.21,-.05],[1.05,.235,.19,-.05],[1.3,.2,.17,-.04],[1.45,.12,.1,-.02],[1.5,.01,.03,0]];
  const loft=(sc,flag,kind=0)=>{const from=b.s.length,hseg=Math.max(8,seg);b.grid(sc.length-1,hseg,(r,c)=>{const z=sc[Math.round(r*(sc.length-1))],a=c*TAU+Math.PI/2,x=Math.cos(a),y=Math.sin(a),px=Math.sign(x)*Math.pow(Math.abs(x),.8);return[[px*z[1]*hs,(y>0?z[2]*Math.pow(y,.85):-z[3]*y)*hs,z[0]*hs],[x,y,0],0,kind,.02+r*.05,c,y,flag,0]});b.relax(from);for(let v=from;v<b.s.length;v++){/* outward */const i=v*3;if(b.n[i]*b.p[i]+b.n[i+1]*(b.p[i+1])<0){b.n[i]*=-1;b.n[i+1]*=-1;b.n[i+2]*=-1}}};
  loft(sec,0);
  loft(o.jaw||[[.05,.3,-.08,-.3],[.4,.3,-.1,-.29],[.75,.2,-.1,-.22],[1.05,.17,-.09,-.19],[1.27,.1,-.08,-.14],[1.32,.01,-.09,-.1]],2);
  // mouth lining
  b.grid(1,1,(r,c)=>[[(c-.5)*.42*hs*(1-r*.45),-.085*hs,(.2+r*1.05)*hs],[0,1,0],0,5,r,c,0,2,0]);
  for(const m of[-1,1]){
    // eyes, brows
    const ec=[m*.375*hs,.17*hs,.4*hs],er=(o.eye??.085)*hs;b.grid(6,8,(r,c)=>{const t=r*Math.PI,p=c*TAU,n=[Math.sin(t)*Math.cos(p),Math.cos(t),Math.sin(t)*Math.sin(p)];return[[ec[0]+n[0]*er*.75,ec[1]+n[1]*er,ec[2]+n[2]*er*1.5],n,0,3,r,c]});
    b.tube(bez([[m*.3,.3,.72],[m*.45,.36,.45],[m*.5,.36,.12],[m*.52,.5,-.22]].map(p=>p.map(x=>x*hs)),5),[.03,.085,.1,.08,.05,.005].map(x=>x*hs),5,{kind:2});
    b.tube(bez([[m*.1,.16,1.2],[m*.12,.24,1.28],[m*.12,.17,1.4]].map(p=>p.map(x=>x*hs)),3),[.02,.055,.05,.01].map(x=>x*hs),5,{kind:0});
    // horns
    for(const H of o.horns||[[[.24,.3,.02],[.42,.6,-.35],[.62,.62,-1.05],[.5,.95,-1.7],.125],[[.36,.1,-.05],[.6,.12,-.35],[.7,.1,-.75],.07]]){const p=H.slice(0,-1).map(p=>[p[0]*m*hs,p[1]*hs,p[2]*hs]),n=Math.max(4,Math.round(8*q)),c=bez(p,n);b.tube(c,c.map((_,i)=>H[H.length-1]*hs*(1-Math.pow(i/n,1.4))*(1+(i%2?.09:0))+.004),q<.7?5:7,{kind:2})}
    // cheek fins
    for(const F of o.cheek??[[.0,.55],[-.12,.42]])b.grid(1,2,(r,c)=>{const P=[[.32,-.02+F[0],.1],[.34,.14+F[0],-.1],[.62+F[1]*.35,.1+F[0]*1.6,-.35-F[1]*.7]];const p=r?P[2]:mix(P[0],P[1],c);return[[p[0]*m*hs,p[1]*hs,p[2]*hs],[m*.5,.8,.2],0,1,r,c,1]});
    // teeth
    if(q>=1)for(let i=0;i<5;i++){const z=.62+i*.16,x=lerp(.27,.17,i/4);b.tube([[m*x*hs,-.03*hs,z*hs],[m*x*hs,-.16*hs-(i===4?.05:0),z*hs+.01]],[.032*hs,.001],4,{kind:2})}
    // limbs, tucked under the belly
    if(o.legs!==0)for(const L of[[.25,.5,.75],[.5,.42,.95]]){const c=[m*L[1],-.34,0];b.tube([[m*.22,-.2,.25*L[2]],[c[0]*1.1,-.42,-.1],[c[0]*1.15,-.5,-.55*L[2]],[c[0]*1.05,-.6,-.95*L[2]]],[.2*L[2],.21*L[2],.11,.075],6,{kind:0,s:L[0]});for(let j=-1;j<=1;j++)b.tube([[c[0]*1.05+j*.06,-.6,-.93*L[2]],[c[0]*1.05+j*.13,-.68,-1.25*L[2]]],[.045,.002],4,{kind:2,s:L[0]})}
  }
  // crest along the back
  const cr=o.crest??1,cn=o.crestN??26;for(let i=0;i<cn;i++){const s=lerp(.02,.95,i/(cn-1)),h=cr*(.2+.38*Math.sin(Math.pow(1-s,.8)*Math.PI*.95))*(i%2?.72:1)+.05,w=(o.crestW??.42)*(1-.6*s),rr=curve(R,s)*flat;const f=b.s.length;for(const x of[-1,1]){b.v([x*.05,rr*.9,w*.5],[x,.3,.2],s,4,0,0);b.v([x*.05,rr*.9,-w*.6],[x,.3,-.2],s,4,0,1);b.v([0,rr+h,-w*.95],[x,.5,0],s,4,1,.5)}b.i.push(f,f+1,f+2,f+3,f+5,f+4)}
  // tail blade
  if(o.tail!==0){const tl=o.tail??1;b.grid(6,2,(r,c)=>{const w=Math.sin(Math.pow(r,.7)*Math.PI)*.42*tl*(r<.2?.6:1);return[[(c-.5)*2*w,(c===.5?.05:0),.35-r*1.7*tl],[0,1,0],.985,1,r,Math.abs(c-.5)*2,.6]});b.grid(4,1,(r,c)=>[[0,c*Math.sin(r*Math.PI)*.4*tl,.3-r*1.4*tl],[1,0,0],.985,1,r,c,.6])}
  // side frill (sea-born and storm-born kinds)
  if(o.frill)for(const m of[-1,1])b.grid(48,2,(r,c)=>{const s=lerp(.05,.97,r),w=o.frill*(.25+.75*Math.sin(r*Math.PI))*(.8+.2*Math.cos(r*48*Math.PI)),rr=curve(R,s);return[[m*(rr*.85+c*w),-.02-c*.12,-c*w*.55],[0,1,0],s,1,c,r*24%1,.8,0,c*.3]});
  // wings
  const wing=(at,k,sweepZ=0)=>{for(const m of[-1,1]){const S=[.3,.32,.55],E=[1.55,.42,1.05+sweepZ],Wr=[2.75,.38,1.6+sweepZ],F=[[5.7,.0,.55],[5.35,-.05,-1.35],[4.2,-.05,-2.55],[2.55,-.02,-2.75]],Bd=[.42,.1,-2.15];const sc=p=>[p[0]*m*k,p[1]*k,p[2]*k],dn=q<.7?4:7,un=q<.7?3:6;
      const rib=(A,Z,t)=>{const p=mix(A,Z,t);p[1]+=Math.sin(t*Math.PI)*.22;p[2]+=Math.sin(t*Math.PI)*.16;return p};
      for(let j=0;j<3;j++)b.grid(dn,un,(r,c)=>{const e=1-.2*Math.sin(c*Math.PI)*(j?1:.75),t=r*e,p=mix(rib(Wr,F[j],t),rib(Wr,F[j+1],t),c);return[sc(p),[0,1,0],at,1,r,c,j===0&&c===0?0:Math.sin(c*Math.PI),1,Math.sin(c*Math.PI)*Math.sin(r*Math.PI*.85)]});
      b.grid(dn,un*2,(r,c)=>{const fr=c<.5?mix(S,E,c*2):mix(E,Wr,c*2-1),e=1-.17*Math.sin(c*Math.PI),bk=mix(Bd,F[3],c);let p=mix(fr,bk,r*e);p[1]+=Math.sin(r*Math.PI)*.2;return[sc(p),[0,1,0],at,1,r,c,Math.sin(c*Math.PI),1,Math.sin(r*Math.PI*.8)*Math.sin(c*Math.PI)]});
      b.grid(1,4,(r,c)=>{const e=c<.5?mix(S,E,c*2):mix(E,Wr,c*2-1),str=mix([.3,.25,.95],Wr,c);return[sc(r?mix(str,e,1-.0):e.map((x,i)=>i===2?x+.28*Math.sin(c*Math.PI):x)),[0,1,0],at,1,.3,c,.3,1,0]});
      const sg=q<.7?4:6;b.tube([S,mix(S,E,.5),E,mix(E,Wr,.5),Wr].map(sc),[.2,.16,.13,.115,.12].map(x=>x*k),sg,{kind:0,s:at,flag:1});
      for(let j=0;j<4;j++){const p=[];for(let i=0;i<=6;i++)p.push(sc(rib(Wr,F[j],i/6*1.02)));b.tube(p,[.1,.08,.07,.058,.045,.03,.004].map(x=>x*k),q<.7?4:5,{kind:j?0:2,s:at,flag:1})}
      b.tube([Wr,[2.95,.55,2.0+sweepZ],[2.9,.5,2.35+sweepZ]].map(sc),[.1*k,.07*k,.002],5,{kind:2,s:at,flag:1})}};
  if(W)wing(o.wingAt??.27,W);if(o.wing2)wing(o.wing2At??.5,o.wing2);
  // whiskers
  if(o.whisk)for(const m of[-1,1])b.tube(bez([[m*.2,.0,1.3],[m*.9,.15,1.4],[m*1.1,.1,.2],[m*1.5,.2,-1.2]].map(p=>p.map(x=>x*hs)),10),Array.from({length:11},(_,i)=>.045*(1-i/10.5)),4,{kind:1});
  // rock plates
  if(o.plates)for(let i=0;i<o.plates;i++){const s=lerp(.06,.8,i/(o.plates-1)),rr=curve(R,s);for(const m of[-1,0,1]){const f=b.s.length,w=rr*(m?.62:.7),x=m*rr*.72,y=rr*flat*(m?.62:.95),h=.34*Math.sin((1-s)*2.6)+.06;const P=[[x-w*.5,y-.05,.3],[x+w*.5,y-.05,.3],[x+w*.42,y-.05,-.42],[x-w*.42,y-.05,-.42],[x*1.12,y+h,-.2]];for(const[a,c,d]of[[0,1,4],[1,2,4],[2,3,4],[3,0,4]]){const n=P[a].map((_,z)=>0);const u=P[c].map((z,j)=>z-P[a][j]),v=P[d].map((z,j)=>z-P[a][j]);n[0]=u[1]*v[2]-u[2]*v[1];n[1]=u[2]*v[0]-u[0]*v[2];n[2]=u[0]*v[1]-u[1]*v[0];if(n[1]<0)n[0]*=-1,n[1]*=-1,n[2]*=-1;const e=b.s.length;for(const z of[a,c,d])b.v(P[z],n,s,2,.3,.5);b.i.push(e,e+1,e+2)}}}
  return b.build()}
export const KINDS={
  hero:{q:1.25,crestN:30},
  drake:{q:.8,crestN:18,horns:[[[.24,.3,.02],[.5,.55,-.3],[.75,.4,-.9],[.95,.75,-1.25],.12]],wing:.92},
  serpent:{q:.8,wing:.62,legs:0,frill:.55,whisk:1,crest:.75,crestW:.5,rows:60,tail:1.5,r:[[0,.27],[.06,.26],[.16,.36],[.3,.46],[.5,.44],[.7,.33],[.88,.17],[1,.02]],horns:[[[.2,.3,0],[.3,.75,-.4],[.35,.7,-1],[.3,1.0,-1.5],.09],[[.25,.32,-.1],[.6,.6,-.4],[.7,.75,-.9],.06]]},
  brute:{q:.8,wing:.86,crest:.0,crestN:2,plates:13,head:1.25,tail:1.25,r:[[0,.42],[.08,.44],[.18,.62],[.3,.98],[.4,1.0],[.52,.78],[.66,.48],[.85,.26],[1,.08]],horns:[[[.3,.3,.1],[.85,.55,-.1],[1.0,.2,.5],[.72,.0,.95],.17],[[.3,.35,-.1],[.55,.7,-.4],[.6,.6,-.9],.1]],cheek:[]},
  king:{q:1,wing:1.05,wing2:.62,crest:1.3,crestN:26,frill:.3,whisk:1,horns:[[[.22,.32,.0],[.5,.8,-.3],[.8,.7,-1.1],[.55,1.3,-2.0],.14],[[.3,.25,-.05],[.8,.35,-.3],[1.1,.2,-.9],.09],[[.12,.36,.1],[.2,.8,-.1],[.2,1.0,-.7],.07]]},
  whelp:{q:.5,rows:22,crestN:9,crest:.8,head:1.55,eye:.13,wing:.8,tail:1.3,horns:[[[.24,.3,-.05],[.36,.5,-.25],[.4,.55,-.5],.09]],cheek:[[0,.5]],legs:0,r:[[0,.34],[.08,.34],[.2,.5],[.32,.64],[.44,.56],[.6,.36],[.8,.2],[1,.04]]}};
