// The mounts, sculpted as distance fields on 16 bones each (+z forward, left side at +x), with their saddles.
import {smin,smax,ss,el,rc,path,bx,n3,net,join,topOf,crest} from './sdf.mjs';import {horse as horseMesh,J as HJ,trunk as horseTrunk} from './horse.mjs';
const hy=Math.hypot,cl=(x,a,b)=>x<a?a:x>b?b:x,abs=Math.abs,sin=Math.sin,cos=Math.cos;
const hex=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255].map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
// surface kinds: 1 feathers, 2 fur, 3 scales, 4 horn beak hoof, 5 comb and bare flesh, 6 eye, 7 cloth in the rider's colours, 8 leather, 9 gold, 10 shell, 11 wet skin, 12 bristles, 13 long hair; the 4th value: 1 rider's colour, .5 the beast's own coat
const m=(h,met,ro,t,l)=>[hex(h),met,ro,t,l];
export const M={coat:l=>m(0xffffff,0,.78,.5,l),coatD:l=>m(0x8c8c8c,0,.8,.5,l),pale:l=>m(0xf3ead8,0,.8,0,l),horn:m(0xe8d9b4,0,.38,0,4),beak:m(0xf0a22a,0,.42,0,4),legY:m(0xe8a02c,0,.6,0,3),legP:m(0xd99a86,0,.6,0,3),hoof:m(0x2e2620,0,.45,0,4),claw:m(0x2b2622,0,.35,0,4),tooth:m(0xfff6e0,0,.3,0,4),comb:m(0xd8201c,0,.45,0,5),mouth:m(0x7a1f22,0,.5,0,5),tongue:m(0xe0606a,0,.35,0,5),snout:m(0xa8685a,0,.5,0,5),eyeW:m(0xfdf8ee,0,.12,0,6),eyeB:m(0x0a0706,0,.08,0,6),eyeY:m(0xffc21e,0,.12,0,6),eyeR:m(0xff7a1e,0,.12,0,6),team:m(0xf4f4f4,0,.85,1,7),teamD:m(0x8f8f8f,0,.9,1,7),lea:m(0x6a3c1c,0,.55,0,8),leaD:m(0x33200f,0,.6,0,8),gold:m(0xe0ac44,1,.30,0,9),iron:m(0x8a909a,1,.40,0,9),dark:m(0x3a3330,0,.8,0,2)};
const S=p=>[abs(p[0]),p[1],p[2]];
const two=(a,b,w)=>w>.996?[a,a,1]:w<.004?[b,b,1]:[a,b,w];
// an ellipsoid turned about the x axis
const elx=(p,c,r,a)=>{const y=p[1]-c[1],z=p[2]-c[2],C=cos(a),Z=sin(a);return el([p[0]-c[0],y*C+z*Z,z*C-y*Z],[0,0,0],r)};
const flat=(p,x0,k)=>[x0+(p[0]-x0)*k,p[1],p[2]];
// ---- what every mount carries: a saddle with a high back, a cloth in the rider's colours under it, girth and breast strap
function tack(f,o,g,q){const L=[],{y,z,w,len=.30,drop,cz=len+.10,fr=1}=o;
  const cloth=p=>smax(smax(f(p)-.034,-f(p)-.11,.004),Math.max(abs(p[2]-z)-cz-.03*sin(p[1]*16),drop+.05*abs(sin((p[2]-z)*8.5))-p[1]),.010);
  L.push(net(cloth,[[-w-.15,drop-.1,z-cz-.12],[w+.15,y+.30,z+cz+.12]],g,p=>{const e=abs(p[2]-z)>cz-.075||p[1]<drop+.115+.05*abs(sin((p[2]-z)*8.5));return e?M.gold[4]&&[hex(0xe6b64e),.35,.5,0,7]:M.team},()=>[0,0,1],{ao:.12,hide:f}));
  const sad=p0=>{const p=S(p0);let d=smax(f(p0)-.078,Math.max(abs(p[2]-z)-len*.82,y-.26-p[1]+abs(p[2]-z)*.5,p[0]-w*.74),.03);d=smin(d,rc(p,[0,y+.13,z+len*.70],[w*.34,y+.02,z+len*.66],.042,.04),.05);d=smin(d,smax(elx(p,[0,y+.02,z-len*.82],[w*.62,.30,.055],-.16),y-.10-p[1],.02),.06);return d};
  L.push(net(sad,[[-w-.05,y-.34,z-len-.14],[w+.05,y+.40,z+len+.12]],g*.92,p=>p[1]>y+.205&&p[2]<z||hy(p[0],p[1]-y-.15,p[2]-z-len*.7)<.062?M.gold:M.lea,()=>[0,0,1],{ao:.12,hide:p=>f(p)-.03}));
  if(q){for(const[c,a]of o.straps||[])L.push(net(p=>{const t=abs((p[2]-c)*cos(a)-(p[1]-y+.6)*sin(a));return smax(smax(f(p)-.026,-f(p)-.10,.004),t-.040,.006)},o.sbox||[[-w-.1,o.lo??.2,c-.5],[w+.1,y+.02,c+.5]],g*.62,p=>abs(((Math.atan2(p[0],p[1]-y+.5)*5)%1+1)%1-.5)<.10?M.gold:M.leaD,()=>[0,0,1],{ao:.06,hide:f}))
    // stirrups
    for(const s of[-1,1]){const sx=s*(w*.80+.03),sy=y-.66;L.push(net(p=>{const u=[p[0]-sx,p[1]-sy,p[2]-z-.10];return Math.min(hy(hy(u[1],u[2])-.085,u[0])-.014,rc(p,[sx,sy+.08,z+.10],[s*w*.72,y-.12,z+.05],.016))},[[sx-.14,sy-.13,z-.06],[sx+.14,y,z+.26]],g*.5,p=>p[1]<sy+.10?M.gold:M.leaD,()=>[0,0,1],{ao:.03}))}}
  return L}
// reins from both corners of the mouth to the rider's left hand
const reins=(a,b,sag,g,hd,body=0)=>net(p0=>{const p=S(p0),t=cl((p[2]-b[2])/(a[2]-b[2]),0,1),c=[a[0]*t+b[0]*(1-t)+.05*sin(t*3.14),a[1]*t+b[1]*(1-t)-sag*sin(t*3.14)];return Math.max(hy(p[0]-c[0],p[1]-c[1])-.013,abs(p[2]-(a[2]+b[2])/2)-(a[2]-b[2])/2)*.8},[[-.34,Math.min(a[1],b[1])-sag-.06,b[2]-.03],[.34,Math.max(a[1],b[1])+.06,a[2]+.03]],g,()=>M.leaD,p=>{const t=cl((p[2]-b[2])/(a[2]-b[2]),0,1);return t>.995?[hd,hd,1]:[hd,body,cl(t,.005,.995)]},{ao:.02});
const G=[.072,.048,.030];
// two-legged: 0 body 1 neck 2 head 3 jaw 4 wing or arm left 5 right 6 tail 7 tail end, then thigh shin shank toes left and right
const BIP=[-1,0,1,2,0,0,0,6,0,8,9,10,0,12,13,14];
const bipJ=(b,n,h,j,w,t,t2,L)=>{const R=q=>[-q[0],q[1],q[2]];return[b,n,h,j,w,R(w),t,t2,...L,...L.map(R)]};
// legs of the two-legged by height along the chain
const legBone=(J,p,o)=>{const l=p[0]>=0?8:12,A=J[8],K=J[9],N=J[10],F=J[11],y=p[1];if(o.toe(p))return[l+3,l+3,1];const q=S(p);
  // the nearest link decides; near a joint the two share
  const d=[[A,K],[K,N],[N,F]].map(([a,b])=>{const x=b[1]-a[1],z=b[2]-a[2],u=q[1]-a[1],w=q[2]-a[2],t=cl((u*x+w*z)/(x*x+z*z),0,1);return[hy(u-x*t,w-z*t),t]});let i=0;for(let k=1;k<3;k++)if(d[k][0]<d[i][0])i=k;const t=d[i][1],L=hy(...[[A,K],[K,N],[N,F]][i][0].map((x,k)=>x-[[A,K],[K,N],[N,F]][i][1][k])),e=o.e||.07;
  if(i>0&&t*L<e)return two(l+i,l+i-1,.5+.5*t*L/e);if(i<2&&(1-t)*L<e)return two(l+i,l+i+1,.5+.5*(1-t)*L/e);return[l+i,l+i,1]};
// three toes forward and one back, flat on the ground
const toes=(p,c,len,r,back=.5)=>{let d=1e9;for(const a of[-.42,0,.42]){const X=sin(a)*len,Z=cos(a)*len*(a?.92:1);d=smin(d,path(p,[[c[0],c[1]+.035,c[2],r*1.25],[c[0]+X*.55,c[1]+.045,c[2]+Z*.55,r],[c[0]+X,c[1]-.005,c[2]+Z,r*.62]],.02),.03)}if(back)d=smin(d,path(p,[[c[0],c[1]+.05,c[2],r],[c[0],c[1]+.0,c[2]-len*back,r*.55]],.02),.03);return smax(d,-p[1]+.004,.01)};
const claws=(c,len,r,g,bone,L)=>{for(const s of[-1,1])for(const a of[-.42,0,.42]){const X=s*c[0]+sin(a)*len,Z=c[2]+cos(a)*len*(a?.92:1);L.push(net(p=>path(p,[[X,c[1]+.02,Z-.01,r*.55],[X+sin(a)*r*.9,c[1]+.012,Z+cos(a)*r*1.1,r*.38],[X+sin(a)*r*1.9,c[1]-.02,Z+cos(a)*r*1.9,r*.06]],.01),[[X-r*3,-.02,Z-r*1.4],[X+r*3,c[1]+r*1.6,Z+r*3]],g,()=>M.claw,()=>[s>0?11:15,s>0?11:15,1],{ao:.03}))}};
const eyes=(c,r,g,b0,L,o={})=>{for(const s of[-1,1]){const b=b0.length?b0[s>0?0:1]:b0,x=s*c[0],f=o.f||[.55,.25,.8],l=hy(...f),n=[s*f[0]/l,f[1]/l,f[2]/l];L.push(net(p=>hy(p[0]-x,p[1]-c[1],p[2]-c[2])-r,[[x-r*1.5,c[1]-r*1.5,c[2]-r*1.5],[x+r*1.5,c[1]+r*1.5,c[2]+r*1.5]],g,(p,k)=>{const d=k[0]*n[0]+k[1]*n[1]+k[2]*n[2];return d>(o.pu||.72)?M.eyeB:d>(o.ir||.30)?(o.m||M.eyeY):(o.w||M.eyeW)},()=>[b,b,1],{ao:.05}));if(o.lid)L.push(net(p=>smax(hy(p[0]-x,p[1]-c[1],p[2]-c[2])-r*1.16,-((p[1]-c[1])*.92-(p[2]-c[2])*(o.tilt??-.38)-r*o.lid),.01),[[x-r*1.6,c[1]-r*1.6,c[2]-r*1.6],[x+r*1.6,c[1]+r*1.6,c[2]+r*1.6]],g,()=>o.lm||M.coatD(3),()=>[b,b,1],{ao:.05}))}};

// ---------------------------------------------------------------- the chicken
const chicken=(()=>{const J=bipJ([0,1.18,-.05],[0,1.55,.42],[0,2.20,.66],[0,2.24,.80],[.44,1.50,.22],[0,1.52,-.66],[0,2.0,-1.12],[[.21,.98,-.02],[.22,.74,.15],[.22,.42,-.12],[.22,.08,.02]]);
  const body=p0=>{const p=S(p0);let d=elx(p,[0,1.20,-.06],[.505,.47,.70],-.16);d=smin(d,el(p,[0,1.20,.34],[.43,.46,.40]),.18);d=smin(d,elx(p,[0,1.46,-.62],[.27,.28,.40],-.5),.22);d=smin(d,path([p[0]*1.04,p[1],p[2]],[[0,1.45,.40,.335],[0,1.78,.58,.235],[0,2.08,.665,.185]],.12),.16);d=smin(d,el(p,[0,2.27,.70],[.185,.20,.215]),.09);return d};
  const ruff=p=>.016*n3(p[0]*7,p[1]*7,p[2]*7)+(p[1]>1.45&&p[2]>.2&&p[1]<2.1?.014*sin(p[1]*26+2*n3(p[0]*6,0,p[2]*6)):0);
  const thigh=p0=>{const p=S(p0);return smin(elx(p,[.225,.86,.03],[.175,.27,.215],.35),rc(p,[.22,.74,.14],[.22,.56,-.0],.12,.07),.06)};
  const leg=p0=>{const p=S(p0);let d=rc(p,[.22,.66,.08],[.22,.42,-.12],.058,.050);d=smin(d,rc(p,[.22,.42,-.12],[.22,.085,.02],.050,.046),.03);return smin(d,toes(p,[.22,.0,.02],.34,.046,.55),.03)};
  const flesh=p=>smin(body(p),thigh(p),.08);
  const nb=p=>{const t=(p[1]-1.42)*.9+(p[2]-.40)*.42;if(p[2]<.1||t<=.02)return[0,0,1];if(p[1]>2.16)return[2,2,1];if(p[1]>1.98)return two(2,1,ss(1.98,2.16,p[1]));return two(1,0,ss(.02,.34,t))};
  const bone=p=>{if(p[1]<.98&&abs(p[0])>.05){const w=ss(1.04,.84,p[1])*ss(.04,.13,abs(p[0]));if(p[1]>.74)return two(p[0]>=0?8:12,0,w);return legBone(J,p,{toe:p=>p[1]<.10,e:.06})}return nb(p)};
  return{J,PAR:BIP,parts(q){const g=G[q],L=[];
    L.push(net(p=>flesh(p)-ruff(p),[[-.66,.50,-1.16],[.66,2.56,1.06]],g,(p,n)=>{if(p[1]>2.13&&p[2]>.72&&abs(p[0])>.05&&hy(abs(p[0])-.15,p[1]-2.29,p[2]-.80)<.115)return M.comb;if(p[1]<.66)return M.coatD(1);return M.coat(1)},bone,{ao:.24}));
    L.push(net(leg,[[-.48,-.03,-.34],[.48,.76,.48]],g*.72,()=>M.legY,p=>legBone(J,p,{toe:p=>p[1]<.085,e:.06}),{ao:.1}));
    if(q)claws([.22,.0,.02],.34,.046,g*.42,0,L);
    // wings: folded, with fingers at the end
    for(const s of[-1,1]){const w=p0=>{const p=[p0[0]*s,p0[1],p0[2]],f=flat(p,.50,2.9);let d=elx(f,[.50,1.36,-.02],[.24,.235,.37],-.35);const F=[[1.42,-.62],[1.26,-.70],[1.10,-.66],[.97,-.54]];for(const[y,z]of F)d=smin(d,rc(flat(p,.515,2.2),[.51,1.34,-.05],[.53,y,z],.13,.060),.045);return d*.42-.006*sin(p[1]*30+p[2]*18)*.4};L.push(net(w,[[s>0?.30:-.72,.84,-.86],[s>0?.72:-.30,1.74,.46]],g*.85,(p,n)=>p[2]<-.44||p[1]<1.08?M.coatD(1):M.coat(1),()=>[s>0?4:5,s>0?4:5,1],{ao:.12}))}
    // comb, wattles, beak
    L.push(net(p=>{const f=flat(p,0,3.0);let d=1e9;for(const[z,y,r]of[[.90,2.44,.060],[.80,2.53,.082],[.68,2.58,.098],[.55,2.56,.092],[.44,2.49,.074]])d=smin(d,smin(el(f,[0,y,z],[.13,r*1.25,r*.72]),el(f,[0,y-.10,z],[.15,.10,.07]),.05),.035);return d*.45},[[-.11,2.28,.32],[.11,2.76,1.02]],g*.62,()=>M.comb,()=>[2,2,1],{ao:.06}));
    L.push(net(p0=>{const p=S(p0);return elx(p,[.062,2.03,.885],[.038,.118,.062],-.1)},[[-.13,1.86,.78],[.13,2.18,.99]],g*.6,()=>M.comb,()=>[3,3,1],{ao:.05}));
    L.push(net(p=>{const f=flat(p,0,1.12);return path(f,[[0,2.285,.86,.088],[0,2.265,.98,.060],[0,2.205,1.10,.016]],.03)},[[-.13,2.14,.80],[.13,2.42,1.16]],g*.5,()=>M.beak,()=>[2,2,1],{ao:.05}));
    L.push(net(p=>path(flat(p,0,1.05),[[0,2.215,.85,.062],[0,2.19,.96,.040],[0,2.175,1.04,.012]],.02),[[-.10,2.10,.78],[.10,2.30,1.10]],g*.5,p=>p[1]>2.222?M.mouth:M.beak,()=>[3,3,1],{ao:.05}));
    eyes([.150,2.335,.815],.052,g*.42,2,L,{f:[.95,.1,.42],m:M.eyeR,pu:.80,ir:.35,lid:q?.45:0,lm:M.comb,tilt:.5});
    // the great tail: sickles one over the other
    L.push(net(p0=>{let d=1e9;const p=p0;for(const[x,h,b,r]of[[0,2.44,1.34,.125],[.085,2.30,1.46,.115],[-.085,2.30,1.46,.115],[.15,2.08,1.48,.11],[-.15,2.08,1.48,.11],[.17,1.82,1.36,.10],[-.17,1.82,1.36,.10]]){const f=flat(p,x*(1+(-p[2]-.6)*.5),3.4);const X=x*(1+(-p[2]-.6)*.5);d=Math.min(d,path(f,[[X,1.50,-.58,r*.8],[X,1.50+(h-1.5)*.78,-.60-(b-.6)*.40,r],[X,h,-.60-(b-.6)*.80,r*.95],[X,h-.10,-b-.06,r*.66],[X,h-.36,-b-.13,r*.12]],.05))}return d*.36},[[-.42,1.30,-1.72],[.42,2.64,-.42]],g*.88,(p,n)=>M.coatD(1),p=>{const t=cl((-p[2]-.62)/.5,0,1);return t<.02?[6,0,ss(.3,.62,-p[2])]:two(7,6,t)},{ao:.14}));
    L.push(...tack(flesh,{y:1.645,z:-.10,w:.46,len:.27,drop:1.05,cz:.34,straps:[[.02,.0]],lo:.66},g*.95,q));
    if(q>1)L.push(reins([.085,2.22,.90],[.10,2.02,.22],.16,g*.5,2));return join(...L)},seat:[0,1.70,-.10],eye:[0,0,0]}})();

// ---------------------------------------------------------------- the tyrant lizard
const trex=(()=>{const J=bipJ([0,1.72,-.10],[0,1.98,.78],[0,2.42,1.20],[0,2.27,1.33],[.36,1.70,.86],[0,1.84,-.92],[0,1.84,-1.75],[[.33,1.58,-.12],[.37,1.08,.24],[.37,.56,-.24],[.37,.13,.06]]);
  const body=p0=>{const p=S(p0);let d=elx(p,[0,1.74,-.10],[.50,.545,.92],.02);d=smin(d,el(p,[0,1.68,.56],[.40,.47,.44]),.20);d=smin(d,path(p,[[0,1.84,-.60,.44],[0,1.80,-1.20,.315],[0,1.80,-1.85,.205],[0,1.90,-2.50,.115],[0,2.06,-3.05,.030]],.15),.20);d=smin(d,path([p[0]*1.05,p[1],p[2]],[[0,1.90,.66,.37],[0,2.18,1.00,.29],[0,2.36,1.20,.245]],.12),.16);return d};
  const skull=p0=>{const p=S(p0);let d=bx(p,[0,2.50,1.33],[.245,.215,.27],.13);d=smin(d,smax(bx(p,[0,2.47,1.76],[.168,.185,.35],.095),(p[1]-2.655)+(p[2]-1.62)*.20,.06),.10);d=smin(d,rc(p,[.165,2.70,1.26],[.140,2.655,1.58],.060,.034),.05);/* brow */d=smin(d,el(p,[.085,2.575,2.04],[.052,.036,.07]),.04);d=smax(d,-el(p,[.095,2.545,2.115],[.026,.022,.034]),.012);d=smax(d,-el(p,[.25,2.50,1.70],[.05,.06,.15]),.06);d=smax(d,2.315-p[1]+.05*ss(1.9,1.3,p[2]),.02);return d};
  // the head is made larger than life
  const HS=1.24,HC=[0,2.44,1.16],hs=p=>p.map((x,i)=>(x-HC[i])/HS+HC[i]),hu=m=>{for(const q of m.v)q.p=q.p.map((x,i)=>(x-HC[i])*HS+HC[i]);return m},hp=p=>p.map((x,i)=>(x-HC[i])*HS+HC[i]),SK=p=>skull(hs(p))*HS;
  const jaw=p0=>{const p=S(p0);let d=smax(bx(p,[0,2.20,1.66],[.158,.085,.44],.06),p[1]-2.285,.02);return smin(d,el(p,[.17,2.30,1.32],[.06,.13,.12]),.06)};
  const thigh=p0=>{const p=S(p0);let d=elx(p,[.345,1.42,-.02],[.225,.46,.34],.42);return smin(d,rc(p,[.37,1.10,.22],[.37,.60,-.20],.175,.098),.09)};
  const shank=p0=>{const p=S(p0);let d=rc(p,[.37,.60,-.22],[.37,.15,.05],.100,.094);return smin(d,toes(p,[.37,.01,.06],.46,.082,.36),.05)};
  const flesh=p=>smin(body(p),thigh(p),.10);
  const bone=p=>{const x=abs(p[0]),y=p[1],z=p[2];if(y<1.62&&x>.10&&z>-.62&&z<.62){const w=ss(1.70,1.24,y)*ss(.10,.30,x);if(y>1.06)return two(p[0]>=0?8:12,0,w);return legBone(J,p,{toe:p=>p[1]<.13,e:.12})}if(z<-.70)return z<-1.5?two(7,6,ss(-1.5,-2.0,z)):two(6,0,ss(-.70,-1.25,z));const t=(y-1.85)*.55+(z-.70)*.83;if(z>.5&&t>.0)return t>.50?[2,2,1]:t>.34?two(2,1,ss(.34,.50,t)):two(1,0,ss(0,.26,t));return[0,0,1]};
  const back=p=>{/* darker above, a pale belly */const y=1.62+(p[2]>.5?(p[2]-.5)*.95:0)+(p[2]<-.7?.10:0);return ss(y+.10,y-.14,p[1])*ss(1.02,1.16,p[1])*ss(.42,.26,abs(p[0]))};
  // from the pale belly to the coat
  const fade=t=>{const a=hex(0xe9dcc0);return[a.map(x=>x+(1-x)*t),0,.78,.5*t,3]};
  return{J,PAR:BIP,parts(q){const g=G[q]*1.16,L=[];
    L.push(net(p=>smin(flesh(p),SK(p),.07)-.010*n3(p[0]*9,p[1]*9,p[2]*9),[[-.66,.50,-3.16],[.66,2.96,2.46]],g,(p,n)=>{if(p[2]>1.15&&p[1]>2.2){const q=hs(p);if(hy(abs(q[0])-.095,q[1]-2.545,q[2]-2.10)<.030)return M.mouth;return fade(ss(2.335,2.40,q[1]))}return fade(1-ss(.30,-.35,n[1])*back(p))},bone,{ao:.28}));
    L.push(net(shank,[[-.68,-.03,-.40],[.68,.70,.66]],g*.80,()=>M.coatD(3),p=>legBone(J,p,{toe:p=>p[1]<.15,e:.09}),{ao:.14}));claws([.37,.01,.06],.46,.082,g*(q?.42:.6),0,L);
    L.push(hu(net(jaw,[[-.28,2.04,1.10],[.28,2.46,2.20]],g*.60,(p,n)=>n[1]>.6&&p[2]>1.34&&abs(p[0])<.13?M.mouth:fade(ss(2.14,2.21,p[1])*ss(2.275,2.235,p[1])),()=>[3,3,1],{ao:.1})));
    if(q)L.push(hu(net(p=>elx(p,[0,2.285,1.66],[.085,.035,.30],.08),[[-.14,2.20,1.3],[.14,2.40,2.02]],g*.55,()=>M.tongue,()=>[3,3,1],{ao:.05})));
    // teeth: two rows
    if(q){const T=[];for(const s of[-1,1])for(let i=0;i<(q>1?9:5);i++){const n=q>1?9:5,t=i/(n-1),z=1.42+t*.68,x=s*(.160-.03*t*t),h=.075+.035*sin(i*2.3)**2;T.push(net(p=>rc(p,[x,2.325,z],[x,2.325-h,z+.012],.024,.004),[[x-.04,2.325-h-.02,z-.04],[x+.04,2.37,z+.05]],.015+(q<2?.008:0),()=>M.tooth,()=>[2,2,1],{ao:.03}));if(i<n-1){const z2=z+.04,x2=s*(.145-.03*t*t);T.push(net(p=>rc(p,[x2,2.275,z2],[x2,2.275+h*.8,z2+.01],.021,.004),[[x2-.04,2.24,z2-.04],[x2+.04,2.30+h,z2+.05]],.015+(q<2?.008:0),()=>M.tooth,()=>[3,3,1],{ao:.03}))}}L.push(...T.map(hu))}
    {const E=[];eyes([.212,2.575,1.475],.060,g*.34,2,E,{f:[.85,.10,.60],m:M.eyeY,pu:.86,ir:-.3,lid:.30,lm:M.coatD(3),tilt:.55});L.push(...E.map(hu))}
    // arms, far too small
    for(const s of[-1,1])L.push(net(p0=>{const p=[p0[0]*s,p0[1],p0[2]];let d=path(p,[[.33,1.72,.82,.085],[.40,1.52,.92,.060],[.38,1.44,1.12,.044]],.03);for(const a of[-.03,.035])d=smin(d,path(p,[[.38,1.44,1.12,.030],[.38+a,1.40,1.20,.020],[.38+a*1.3,1.34,1.235,.006]],.01),.02);return d},[[s>0?.22:-.52,1.28,.70],[s>0?.52:-.22,1.84,1.28]],g*.62,(p)=>p[2]>1.185?M.claw:M.coat(3),()=>[s>0?4:5,s>0?4:5,1],{ao:.08}));
    // plates along the back
    {const ov=p=>smin(flesh(p),SK(p),.07),T=topOf(ov,-3.0,1.25,1.2,3.0,140),saw=z=>{const k=z*4.6,t=k-Math.floor(k);return t<.72?1-t/.72:0},H=z=>(ss(1.22,.95,z)*ss(.30,.42,z)*.8+ss(-.50,-.62,z)*ss(-2.95,-2.0,z))*(.035+.15*saw(z))+.001;L.push(net(crest(T,H,.060),[[-.10,1.6,-3.0],[.10,2.9,1.26]],g*.60,()=>M.coatD(3),p=>bone([0,Math.max(1.8,p[1]-.12),p[2]]),{ao:.07,hide:ov}))}
    L.push(...tack(flesh,{y:2.275,z:-.12,w:.47,len:.28,drop:1.66,cz:.38,straps:[[.10,0]],lo:1.1,sbox:[[-.6,1.05,-.2],[.6,2.3,.4]]},g*.86,q));
    if(q>1)L.push(reins([.205,2.29,1.66],[.10,2.66,.22],.06,g*.45,2));return join(...L)},seat:[0,2.33,-.12]}})();

// ---------------------------------------------------------------- four-legged: bones as the horse has them
export const QUAD=[-1,0,1,2,0,4,5,0,7,8,0,10,11,0,13,14];
const quadJ=(b,n1,n2,h,F,H)=>{const R=q=>[-q[0],q[1],q[2]];return[b,n1,n2,h,...F,...F.map(R),...H,...H.map(R)]};
function quadBone(o){const{J,zf=-.1,ny,top,kF,kH,aF,aH,neck,ff=.2,fz=.80,hh=-.3}=o;return p=>{const Lf=p[0]>=0,x=abs(p[0]),y=p[1],z=p[2],f=z>zf,k=f?(Lf?4:7):(Lf?10:13),kn=f?kF:kH,an=f?aF:aH;if(y<top&&x>.04&&(f?z>ff&&z<fz:z<hh)){if(y<an+.035)return two(k+2,k+1,ss(an+.035,an-.045,y));if(y<kn+.06)return two(k+1,k,ss(kn+.06,kn-.06,y));return two(k,0,ss(top,top*.80,y)*ss(.04,.12,x))}return neck(p)}}
const boar=(()=>{const J=quadJ([0,.95,-.10],[0,1.02,.62],[0,.98,.86],[0,.94,.98],[[.25,.78,.48],[.25,.42,.50],[.25,.15,.48]],[[.25,.82,-.58],[.25,.44,-.72],[.25,.15,-.66]]);
  const trunk=p0=>{const p=S(p0);let d=elx(p,[0,.95,-.12],[.415,.44,.82],.03);d=smin(d,elx(p,[0,1.06,.40],[.375,.455,.46],.15),.18);d=smin(d,el(p,[0,.96,-.64],[.35,.38,.34]),.14);return d};
  const head=p0=>{const p=S(p0);let d=path([p[0],p[1],p[2]],[[0,1.02,.72,.36],[0,.95,.98,.285],[0,.82,1.28,.185],[0,.74,1.50,.140]],.12);d=smin(d,el(p,[.13,.90,1.06],[.12,.16,.18]),.10);d=smin(d,elx(p,[0,.745,1.53],[.135,.120,.12],-.25),.04);d=smax(d,-rc(p,[0,.64,1.60],[.15,.70,1.20],.008,.012),.018);/* brow */return smin(d,rc(p,[.10,1.13,1.16],[.22,1.17,1.04],.045,.040),.05)};
  const earD=p0=>{const p=S(p0);return smax(path([p[0],p[1],(p[2]-.86)*1.0+.86],[[.20,1.20,.84,.085],[.29,1.36,.83,.070],[.33,1.50,.80,.014]],.03),-path(p,[[.235,1.24,.91,.050],[.30,1.38,.885,.040],[.33,1.47,.84,.006]],.02),.012)};
  const legs=p0=>{const p=S(p0);let a=smin(elx(p,[.25,.78,.46],[.145,.30,.19],0),rc(p,[.25,.66,.48],[.25,.17,.48],.100,.062),.08);let b=smin(elx(p,[.25,.80,-.60],[.165,.34,.25],.2),rc(p,[.25,.62,-.66],[.25,.42,-.72],.120,.072),.08);b=smin(b,rc(p,[.25,.42,-.72],[.25,.16,-.66],.070,.060),.04);const hf=z=>smax(rc(p,[.25,.12,z],[.25,-.02,z+.025],.066,.088),.004-p[1],.008);return Math.min(smin(a,hf(.48),.02),smin(b,hf(-.66),.02))};
  const flesh=p=>{let d=smin(trunk(p),head(p),.14);return smin(d,legs(p),.07)};
  const neck=p=>{const t=p[2]-.48;if(t<.02||p[1]<.35)return[0,0,1];if(t>.52)return[3,3,1];if(t>.38)return two(3,1,ss(.38,.52,t));return two(1,0,ss(.02,.32,t))};
  const bone=quadBone({J,zf:-.05,top:.78,kF:.42,kH:.44,aF:.15,aH:.15,neck,ff:.22,hh:-.36});
  return{J,PAR:QUAD,parts(q){const g=G[q],L=[];
    L.push(net(p=>Math.min(flesh(p),q?earD(p):1e9)-.014*n3(p[0]*10,p[1]*10,p[2]*6),[[-.60,-.03,-1.06],[.60,1.62,1.72]],g,(p,n)=>{if(p[1]<.10)return M.hoof;if(p[1]<.40)return M.dark;return M.coat(2)},bone,{ao:.24}));
    if(!q)L.push(net(earD,[[-.42,1.12,.70],[.42,1.56,1.0]],g*.8,()=>M.coatD(2),()=>[3,3,1],{ao:.1}));
    // the snout: a disc with two holes, turned up a little
    L.push(net(p0=>{const p=S(p0),q=[p[0],p[1]-.20*(p[2]-1.62),p[2]-.25*(p[1]-.75)];let d=smax(rc([q[0],q[1]-.755,0],[0,0,0],[0,.02,0],.150),abs(q[2]-1.625)-.040,.035);d=smin(d,elx(p,[0,.80,1.60],[.10,.10,.07],0),.03);return smax(d,-el(q,[.058,.765,1.668],[.030,.046,.045]),.014)},[[-.20,.55,1.48],[.20,.98,1.78]],g*.34,(p,n)=>hy((abs(p[0])-.058)/.030,(p[1]-.765)/.046)<.95&&n[2]<.93&&p[2]<1.685?M.mouth:M.snout,()=>[3,3,1],{ao:.06}));
    // tusks: two great ones, two behind
    L.push(net(p0=>{const p=S(p0);return Math.min(path(p,[[.125,.72,1.36,.046],[.215,.74,1.47,.046],[.262,.86,1.56,.036],[.262,1.02,1.58,.007]],.03),path(p,[[.13,.70,1.24,.032],[.20,.74,1.29,.030],[.225,.84,1.32,.006]],.02))},[[-.34,.60,1.16],[.34,1.10,1.68]],g*.6,()=>M.tooth,()=>[3,3,1],{ao:.06}));
    // the crest of bristles from the brow to the saddle and behind it
    {const ov=p=>smin(trunk(p),head(p),.14),T=topOf(ov,-.95,1.16,.5,1.8),saw=z=>{const k=z*7.5+.3*sin(z*23),t=k-Math.floor(k);return 1-t},H=z=>{const e=ss(1.14,.95,z)*ss(.20,.30,z)+ss(-.50,-.60,z)*ss(-.94,-.72,z)*.75;return e*(.10+.15*saw(z))+.001};L.push(net(crest(T,H,.062),[[-.10,.9,-.96],[.10,1.86,1.18]],g*.62,()=>M.coatD(12),p=>neck(p),{ao:.08,hide:ov}))}
    eyes([.212,1.070,1.135],.050,g*.36,3,L,{f:[.75,.1,.66],m:M.eyeY,pu:.80,ir:-.2,lid:.22,lm:M.coatD(2),tilt:.6});
    L.push(net(p=>path(p,[[0,1.10,-.92,.035],[.03,1.16,-1.02,.026],[.09,1.10,-1.07,.022],[.06,1.01,-1.06,.020],[-.02,1.04,-1.10,.024],[-.03,.94,-1.13,.034],[-.03,.84,-1.12,.010]],.02),[[-.14,.78,-1.20],[.18,1.24,-.84]],g*.62,()=>M.coatD(2),()=>[0,0,1],{ao:.05}));
    L.push(...tack(p=>smin(trunk(p),legs(p),.07),{y:1.395,z:-.12,w:.41,len:.27,drop:.80,cz:.36,straps:[[.10,0]],lo:.48},g*.95,q));
    if(q>1)L.push(reins([.17,.84,1.30],[.10,1.74,.20],-.02,g*.5,3));return join(...L)},seat:[0,1.445,-.12]}})();

// ---------------------------------------------------------------- the goat
const goat=(()=>{const J=quadJ([0,1.02,-.10],[0,1.20,.50],[0,1.52,.72],[0,1.78,.86],[[.20,.88,.42],[.20,.48,.44],[.20,.15,.42]],[[.21,.92,-.52],[.21,.50,-.72],[.21,.15,-.66]]);
  const trunk=p0=>{const p=S(p0);let d=elx(p,[0,1.05,-.10],[.345,.365,.72],0);d=smin(d,el(p,[0,1.10,.34],[.31,.39,.38]),.16);d=smin(d,el(p,[0,1.06,-.54],[.32,.34,.32]),.14);d=smin(d,path([p[0]*1.12,p[1],p[2]],[[0,1.22,.48,.28],[0,1.52,.72,.20],[0,1.74,.84,.165]],.12),.14);return d};
  const head=p0=>{const p=S(p0);let d=path([p[0]*1.05,p[1],p[2]],[[0,1.83,.87,.175],[0,1.76,1.10,.135],[0,1.65,1.34,.098],[0,1.62,1.42,.085]],.08);d=smin(d,el(p,[.075,1.86,.98],[.075,.08,.10]),.05);d=smax(d,-el(p,[.045,1.655,1.50],[.016,.026,.03]),.012);return smax(d,-rc(p,[0,1.575,1.50],[.09,1.60,1.30],.005,.007),.012)};
  const ears=p0=>{const p=S(p0);return path([p[0],p[1],p[2]*1.0],[[.11,1.87,.84,.045],[.27,1.84,.80,.062],[.42,1.72,.78,.022]],.04)};
  const legs=p0=>{const p=S(p0);let a=smin(elx(p,[.19,.90,.40],[.125,.28,.18],0),rc(p,[.20,.80,.43],[.20,.18,.42],.085,.048),.07);let b=smin(elx(p,[.19,.90,-.54],[.15,.32,.24],.25),rc(p,[.21,.72,-.60],[.21,.50,-.72],.11,.062),.07);b=smin(b,rc(p,[.21,.50,-.72],[.21,.18,-.66],.060,.046),.04);const hf=z=>smax(rc(p,[.20,.12,z],[.20,-.02,z+.03],.052,.072),.004-p[1],.008);return Math.min(smin(a,hf(.42),.02),smin(b,hf(-.66),.02))};
  const shag=p=>.020*n3(p[0]*16,p[1]*3.2,p[2]*16);
  const flesh=p=>smin(smin(trunk(p),head(p),.08),legs(p),.06);
  const neck=p=>{const t=(p[1]-1.18)*.80+(p[2]-.46)*.60;if(p[2]<.36||t<.02||p[1]<.9)return[0,0,1];if(t>.62)return[3,3,1];if(t>.48)return two(3,2,ss(.48,.62,t));if(t>.24)return two(2,1,ss(.24,.40,t));return two(1,0,ss(.02,.20,t))};
  const bone=quadBone({J,zf:-.05,top:.84,kF:.48,kH:.50,aF:.15,aH:.15,neck,ff:.18,hh:-.32});
  return{J,PAR:QUAD,parts(q){const g=G[q],L=[];
    L.push(net(p=>Math.min(flesh(p)-shag(p),q?ears(p):1e9),[[-.60,-.03,-1.02],[.60,2.12,1.60]],g,(p,n)=>{if(p[1]<.10)return M.hoof;if(p[2]>1.38)return M.dark;const x=abs(p[0]);if(p[2]>.95&&x<.05+.02*n3(p[1]*9,1,p[2]*6)&&n[1]+n[2]>.5)return M.pale(2);if(p[1]<.42)return M.dark;return M.coat(2)},bone,{ao:.24}));
    // a skirt of long hair, and the beard
    L.push(net(p0=>{const p=S(p0);const k=ss(1.12,.66,p[1]);let d=smax(trunk(p0)-(.085+.035*abs(sin(p[2]*13+p[1]*3)))*k+.03*(1-k),.50+.10*sin(p[2]*11)+.06*sin(p[2]*23)-p[1],.03);d=smax(d,-(trunk(p0)+.10),.01);return d*.75},[[-.60,.32,-.98],[.60,1.14,.84]],g*.8,()=>M.coat(13),p=>neck(p),{ao:.1,hide:trunk}));
    L.push(net(p=>path([p[0]*1.3,p[1],p[2]],[[0,1.60,1.26,.060],[0,1.44,1.26,.072],[0,1.24,1.20,.050],[0,1.06,1.16,.008]],.04)-.012*sin(p[1]*30+p[0]*40),[[-.14,1.02,1.06],[.14,1.66,1.38]],g*.55,()=>M.pale(13),()=>[3,3,1],{ao:.06}));
    // horns: back, round and out again
    L.push(net(p0=>{const p=S(p0),P=[];for(let i=0;i<=18;i++){const t=i/18,a=-.35+t*5.0,r=.30*(1-.30*t);P.push([.10+.30*t*t+.05*t,1.90+.10+sin(a+1.1)*r-.02,.74-cos(a+1.1)*r+.06,.082*(1-t)**.75+.008])}return path(p,P,.06)-.006*sin(Math.atan2(p[1]-2.0,p[2]-.78)*26)},[[-.60,1.52,.28],[.60,2.48,1.24]],g*.56,()=>m(0x6a5540,0,.5,0,9),()=>[3,3,1],{ao:.08}));
    eyes([.118,1.865,1.045],.050,g*.34,3,L,{f:[.92,.06,.4],m:M.eyeY,pu:.80,ir:-.1,lid:.35,lm:M.coatD(2),tilt:.2});
    L.push(net(p=>path(p,[[0,1.28,-.78,.055],[0,1.42,-.90,.062],[0,1.50,-.94,.012]],.03),[[-.12,1.18,-1.04],[.12,1.58,-.70]],g*.6,()=>M.coatD(13),()=>[0,0,1],{ao:.05}));
    L.push(...tack(p=>smin(trunk(p),legs(p),.06)-.014,{y:1.425,z:-.12,w:.36,len:.27,drop:.86,cz:.35,straps:[[.08,0]],lo:.55},g*.95,q));
    if(q>1)L.push(reins([.11,1.64,1.30],[.10,1.76,.20],.06,g*.5,3));return join(...L)},seat:[0,1.475,-.12]}})();

// ---------------------------------------------------------------- the ostrich
const ostrich=(()=>{const J=bipJ([0,1.60,-.08],[0,1.78,.44],[0,2.36,.74],[0,2.84,1.02],[.46,1.80,.20],[0,1.80,-.66],[0,1.95,-1.0],[[.19,1.34,-.04],[.21,.98,.24],[.21,.52,-.16],[.21,.10,.02]]);
  const body=p0=>{const p=S(p0);let d=elx(p,[0,1.62,-.10],[.47,.44,.72],-.08);d=smin(d,el(p,[0,1.60,.30],[.38,.40,.36]),.18);d=smin(d,elx(p,[0,1.74,-.62],[.30,.28,.32],-.3),.2);return d};
  const neckD=p0=>{const p=S(p0);return path(p,[[0,1.72,.42,.20],[0,1.98,.64,.125],[0,2.34,.74,.090],[0,2.66,.84,.082],[0,2.84,.94,.085]],.10)};
  const headD=p0=>{const p=S(p0);return smin(el(p,[0,2.89,1.02],[.135,.120,.175]),el(p,[.07,2.93,1.03],[.085,.08,.09]),.04)};
  const thigh=p0=>{const p=S(p0);return smin(elx(p,[.20,1.24,.03],[.165,.30,.20],.5),rc(p,[.21,1.0,.20],[.21,.66,-.06],.115,.060),.06)};
  const shank=p0=>{const p=S(p0);let d=rc(p,[.21,.66,-.06],[.21,.50,-.16],.058,.056);d=smin(d,rc(p,[.21,.52,-.16],[.21,.10,.0],.054,.050),.03);for(const[a,l]of[[.10,.40],[-.55,.24]]){const X=sin(a)*l,Z=cos(a)*l;d=smin(d,path(p,[[.21,.055,.0,.060],[.21+X*.5,.05,Z*.5,.052],[.21+X,.0,Z,.030]],.02),.03)}return smax(d,.004-p[1],.01)};
  const puff=p=>.040*abs(sin(p[0]*9+2*n3(p[1]*4,p[2]*4,1)))*abs(sin(p[2]*8.5+p[1]*7));
  const flesh=p=>smin(body(p),thigh(p),.07);
  const nb=p=>{const t=(p[1]-1.74)*.80+(p[2]-.42)*.60;if(p[2]<.22||t<.0)return[0,0,1];if(t>.66)return[2,2,1];if(t>.38)return two(2,1,ss(.38,.66,t));return two(1,0,ss(0,.24,t))};
  const bone=p=>{if(p[1]<1.44&&abs(p[0])>.05&&p[2]<.5){const w=ss(1.48,1.12,p[1])*ss(.04,.14,abs(p[0]));if(p[1]>.98)return two(p[0]>=0?8:12,0,w);return legBone(J,p,{toe:p=>p[1]<.10,e:.07})}return nb(p)};
  const BK=m(0xffffff,0,.85,.5,1),WH=m(0xf6f0e6,0,.85,0,1),PK=m(0xd89a88,0,.6,0,5);
  return{J,PAR:BIP,parts(q){const g=G[q],L=[];
    L.push(net(p=>body(p)-puff(p),[[-.66,1.0,-1.16],[.66,2.14,.84]],g,()=>BK,p=>[0,0,1],{ao:.26}));L.push(net(thigh,[[-.48,.56,-.34],[.48,1.60,.48]],g*.8,()=>PK,bone,{ao:.14}));L.push(net(shank,[[-.52,-.03,-.36],[.52,.72,.56]],g*.72,()=>PK,p=>legBone(J,p,{toe:p=>p[1]<.09,e:.07}),{ao:.1}));
    L.push(net(p=>smin(neckD(p),headD(p),.06),[[-.26,1.5,.14],[.26,3.10,1.28]],g*.70,(p,n)=>p[1]<1.96-.1*(p[2]-.6)?WH:PK,nb,{ao:.14}));
    L.push(net(p=>path([p[0]*.72,p[1],p[2]],[[0,2.885,1.14,.072],[0,2.86,1.30,.050],[0,2.83,1.40,.014]],.03),[[-.16,2.76,1.06],[.16,2.99,1.45]],g*.44,()=>M.beak,()=>[2,2,1],{ao:.05}));L.push(net(p=>path([p[0]*.72,p[1],p[2]],[[0,2.825,1.12,.050],[0,2.81,1.26,.034],[0,2.80,1.34,.010]],.02),[[-.14,2.74,1.04],[.14,2.88,1.38]],g*.44,p=>p[1]>2.835?M.mouth:M.beak,()=>[3,3,1],{ao:.05}));
    eyes([.118,2.945,1.055],.058,g*.36,2,L,{f:[.92,.05,.42],m:m(0x6a3a1a,0,.12,0,6),pu:.62,ir:.40,lid:q?.42:0,lm:PK,tilt:.1});
    // a tuft on the head that will not lie down
    if(q)L.push(net(p=>{let d=1e9;for(const[a,b,h]of[[-.10,-.10,.22],[.0,-.16,.27],[.10,-.08,.21],[.05,.03,.18]])d=Math.min(d,rc(p,[a*.3,2.98,.98],[a,2.98+h,.94+b],.022,.005));return d},[[-.18,2.92,.70],[.18,3.30,1.06]],g*.42,()=>BK,()=>[2,2,1],{ao:.03}));
    // wings: black with great white plumes
    for(const s of[-1,1]){const w=p0=>{const p=[p0[0]*s,p0[1],p0[2]],f=flat(p,.52,2.6);return(elx(f,[.52,1.72,-.02],[.25,.25,.42],-.28)-.02*abs(sin(p[2]*16)))*.44};L.push(net(w,[[s>0?.34:-.74,1.38,-.60],[s>0?.74:-.34,2.04,.48]],g*.85,()=>BK,()=>[s>0?4:5,s>0?4:5,1],{ao:.12}));const f2=p0=>{const p=[p0[0]*s,p0[1],p0[2]],f=flat(p,.55,2.0);let d=1e9;for(const[y,z]of[[1.72,-.84],[1.56,-.88],[1.40,-.80],[1.28,-.62]])d=smin(d,rc(f,[.54,1.66,-.22],[.57,y,z],.09,.075),.03);return(d-.02*abs(sin(p[1]*21+p[2]*12)))*.5};L.push(net(f2,[[s>0?.36:-.78,1.12,-1.04],[s>0?.78:-.36,1.90,-.1]],g*.85,()=>WH,()=>[s>0?4:5,s>0?4:5,1],{ao:.12}))}
    L.push(net(p0=>{const p=S(p0);let d=1e9;for(const[x,y,z]of[[0,2.16,-1.02],[.16,2.06,-1.10],[.24,1.88,-1.08],[.08,1.92,-1.20],[.16,1.70,-1.06]])d=smin(d,rc(p,[x*.4,1.78,-.66],[x,y,z],.12,.095),.05);return(d-.03*abs(sin(p[0]*17+p[1]*15)))*.7},[[-.44,1.48,-1.36],[.44,2.34,-.54]],g*.88,()=>WH,p=>two(7,6,ss(-.8,-1.1,p[2])),{ao:.14}));
    L.push(...tack(p=>flesh(p)-.02,{y:2.03,z:-.10,w:.43,len:.27,drop:1.42,cz:.34,straps:[[.02,0]],lo:1.05},g*.95,q));
    if(q>1)L.push(reins([.085,2.84,1.12],[.10,2.38,.24],.22,g*.5,2));return join(...L)},seat:[0,2.085,-.10]}})();

// ---------------------------------------------------------------- the snail; its spiral is drawn by the shader round (y 1.24, z -.30)
const SNAIL=[-1,0,1,2,2,2,0,6,0,8,9,10,0,12,13,14];
const snail=(()=>{const J=bipJ([0,.45,-.10],[0,.55,.72],[0,.95,1.18],[0,.90,1.45],[.14,1.16,1.32],[0,.38,-.95],[0,.25,-1.55],[[.2,.3,0],[.2,.2,0],[.2,.1,0],[.2,.02,0]]);J[5]=[-.14,1.16,1.32];
  const foot=p0=>{const p=S(p0);let d=path([p[0]*.74,p[1]*1.5,p[2]],[[0,.34,.90,.33],[0,.36,.20,.44],[0,.34,-.60,.40],[0,.20,-1.30,.24],[0,.08,-1.95,.05]],.25)*.78;d=smin(d,path(p,[[0,.42,.70,.36],[0,.72,1.02,.27],[0,.98,1.26,.215],[0,.98,1.40,.17]],.16),.18);d=smin(d,el(p,[0,.56,-.25],[.48,.42,.75]),.2);return smax(d,.006-p[1]+.02*abs(sin(p[2]*9))*ss(.45,.60,p[0]),.03)};
  const shell=p0=>{const p=S(p0),y=p[1]-1.24,z=p[2]+.30,r=hy(y,z),a=Math.atan2(y,z);/* the coil: thick in the middle, rounded at the sides, a step where it goes round */const R=1.00-.045*a,x=p[0];let d=hy(Math.max(0,r-.28)*1.0,x*1.55)-(R-.28);d+=.030*Math.pow(abs(sin((r*7.2-a*.5)*1.0)),6)*ss(.1,.4,x);return d*.64};
  const bone=p=>{const z=p[2];if(z>.55){const t=(z-.55)*.8+(p[1]-.5)*.5;if(t>.56)return[2,2,1];if(t>.34)return two(2,1,ss(.34,.56,t));return two(1,0,ss(0,.26,t))}if(z<-.75)return z<-1.3?two(7,6,ss(-1.3,-1.7,z)):two(6,0,ss(-.75,-1.15,z));return[0,0,1]};
  const SK=t=>[[1,1,1],0,.3,.5,11],SH=m(0xd8904a,0,.3,0,10);
  return{J,PAR:SNAIL,parts(q){const g=G[q],L=[];L.push(net(p=>foot(p)-.012*n3(p[0]*11,p[1]*11,p[2]*11),[[-.72,-.03,-2.05],[.72,1.34,1.72]],g,SK,bone,{ao:.26}));L.push(net(shell,[[-.72,.20,-1.44],[.72,2.34,.84]],g,()=>SH,()=>[0,0,1],{ao:.3}));
    for(const s of[-1,1]){const b=s>0?4:5;L.push(net(p=>path(p,[[s*.10,1.08,1.34,.062],[s*.20,1.42,1.46,.046],[s*.25,1.72,1.52,.042]],.03),[[s>0?0:-.38,1.0,1.2],[s>0?.38:0,1.80,1.66]],g*.6,SK,p=>two(b,2,ss(1.12,1.24,p[1])),{ao:.06}));if(q)L.push(net(p=>path(p,[[s*.08,.86,1.52,.034],[s*.16,.80,1.70,.026]],.02),[[s>0?0:-.24,.72,1.42],[s>0?.24:0,.94,1.78]],g*.5,SK,()=>[2,2,1],{ao:.04}))}
    eyes([.26,1.80,1.54],.112,g*.5,[4,5],L,{f:[.30,.02,.95],m:M.eyeY,pu:.84,ir:.45,lid:.42,lm:SK(),tilt:0});
    L.push(...tack(p=>shell(p),{y:2.20,z:-.30,w:.36,len:.26,drop:1.66,cz:.34,straps:[[-.28,0]],lo:.70,sbox:[[-.66,.65,-.75],[.66,2.3,.2]]},g*.95,q));
    if(q>1)L.push(reins([.14,1.04,1.44],[.10,2.52,.02],.10,g*.5,2));return join(...L)},seat:[0,2.255,-.30]}})();

// ---------------------------------------------------------------- the frog: bones as a four-legged one, the throat on the third neck bone's place
const FROG=[-1,0,0,0,0,4,5,0,7,8,0,10,11,0,13,14];
const frog=(()=>{const J=quadJ([0,.92,-.16],[0,1.0,.30],[0,1.0,.5],[0,.98,.34],[[.44,.84,.40],[.56,.46,.52],[.58,.10,.44]],[[.40,.78,-.62],[.74,.98,.14],[.70,.20,-.58]]);
  const body=p0=>{const p=S(p0);let d=elx(p,[0,.95,-.22],[.60,.50,.86],-.28);d=smin(d,elx(p,[0,1.12,.46],[.60,.38,.56],.06),.22);/* the eyes' bumps */d=smin(d,el(p,[.34,1.50,.52],[.205,.22,.21]),.10);/* the corners of a mouth from ear to ear */d=smax(d,-rc(p,[0,1.02,1.06],[.56,1.10,.42],.010,.012),.02);return d};
  const jaw=p0=>{const p=S(p0);return smax(elx(p,[0,.95,.44],[.55,.26,.53],.04),p[1]-1.035-.10*(.9-p[2])*.9,.02)};
  const fl=p0=>{const p=S(p0);let d=smin(rc(p,[.42,.86,.36],[.56,.48,.52],.14,.088),rc(p,[.56,.46,.52],[.58,.12,.46],.082,.060),.04);for(const a of[-.5,0,.5])d=smin(d,path(p,[[.58,.07,.46,.05],[.58+sin(a)*.17,.04,.46+cos(a)*.17,.034],[.58+sin(a)*.26,.028,.46+cos(a)*.26,.050]],.02),.025);return smax(d,.004-p[1],.01)};
  const hl=p0=>{const p=S(p0);let d=rc(p,[.42,.76,-.58],[.72,.94,.12],.235,.155);d=smin(d,rc(p,[.74,.92,.12],[.70,.22,-.56],.145,.072),.05);d=smin(d,rc(p,[.70,.20,-.58],[.74,.07,-.22],.070,.055),.04);for(const a of[-.42,.05,.52])d=smin(d,path(p,[[.74,.06,-.24,.055],[.74+sin(a)*.30,.04,-.24+cos(a)*.30,.034],[.74+sin(a)*.46,.030,-.24+cos(a)*.46,.055]],.02),.03);return smax(d,.004-p[1],.01)};
  const legb=(f)=>p=>{const s=p[0]>=0?0:3,b=(f?4:10)+s,q=S(p),A=J[f?4:10],K=J[f?5:11],N=J[f?6:12];const near=(a,b)=>{const x=[0,1,2].map(i=>b[i]-a[i]),u=[0,1,2].map(i=>q[i]-a[i]),t=cl((u[0]*x[0]+u[1]*x[1]+u[2]*x[2])/(x[0]**2+x[1]**2+x[2]**2),0,1);return[hy(...u.map((w,i)=>w-x[i]*t)),t]};const a=near(A,K),c=near(K,N);if(p[1]<N[1]+.03)return p[1]>N[1]-.05?two(b+2,b+1,ss(N[1]+.03,N[1]-.05,p[1])):[b+2,b+2,1];if(a[0]<c[0])return a[1]>.88?two(b,b+1,.5+(1-a[1])*4):a[1]<.25?two(b,0,.35+a[1]*2.6):[b,b,1];return c[1]<.12?two(b+1,b,.5+c[1]*4):[b+1,b+1,1]};
  const SK=m(0xffffff,0,.3,.5,11),BL=m(0xe8e6b8,0,.35,0,11),flesh=p=>body(p);
  return{J,PAR:FROG,parts(q){const g=G[q]*1.05,L=[];
    L.push(net(p=>smax(body(p),-(jaw(p)+.03),.02)-.010*n3(p[0]*8,p[1]*8,p[2]*8),[[-.76,.34,-1.16],[.76,1.80,1.12]],g,(p,n)=>p[1]<.72+.25*ss(-.2,.5,p[2])&&n[1]<.1?BL:SK,()=>[0,0,1],{ao:.3}));L.push(net(jaw,[[-.66,.62,-.16],[.66,1.20,1.06]],g*.85,(p,n)=>n[1]>.75?M.mouth:BL,()=>[3,3,1],{ao:.12}));
    L.push(net(fl,[[-.94,-.03,.16],[.94,1.06,.84]],g*.75,()=>SK,legb(1),{ao:.14}));L.push(net(hl,[[-1.10,-.03,-.92],[1.10,1.20,.34]],g*.85,()=>SK,legb(0),{ao:.18}));
    eyes([.375,1.60,.585],.158,g*.5,0,L,{f:[.62,.18,.76],m:m(0xf0b81c,0,.1,0,6),w:m(0xf0b81c,0,.1,0,6),pu:.80,ir:-1,lid:.50,lm:SK,tilt:-.1});
    L.push(...tack(p=>Math.min(flesh(p),hl(p)+.06),{y:1.395,z:-.24,w:.47,len:.27,drop:.84,cz:.34,straps:[[-.18,0]],lo:.44,sbox:[[-.72,.40,-.5],[.72,1.42,.2]]},g*.9,q));
    if(q>1)L.push(reins([.42,1.10,.72],[.10,1.74,.10],.02,g*.5,0));return join(...L)},seat:[0,1.455,-.24]}})();
// ---------------------------------------------------------------- a horse. Just a horse
const horse=(()=>({J:HJ,PAR:QUAD,parts(q){const g=G[q],L=[horseMesh(q)];L.push(...tack(horseTrunk,{y:1.465,z:-.06,w:.30,len:.27,drop:1.02,cz:.34,straps:[[.10,0]],lo:.72},g*.95,q));if(q>1)L.push(reins([.07,1.74,1.30],[.10,1.80,.26],.06,g*.5,3));return join(...L)},seat:[0,1.515,-.06]}))();
export const BEASTS={chicken,boar,trex,ostrich,goat,frog,snail,horse};
