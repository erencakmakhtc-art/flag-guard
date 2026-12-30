// The warhorse: sculpted as a distance field on 16 bones of its own (+z forward, left legs at +x), with tack, the commanders' caparison and cape as separate pieces.
import {smin,smax,ss,el,rc,path,bx,n3,net,join} from './sdf.mjs';
const hy=Math.hypot,cl=(x,a,b)=>x<a?a:x>b?b:x;
const hex=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255].map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
// 0 body, 1-2 neck, 3 head, then three bones to a leg: front left, front right, hind left, hind right
export const J=[[0,1.22,-.10],[0,1.36,.50],[0,1.72,.82],[0,2.00,.99],[.16,1.04,.46],[.15,.61,.47],[.15,.20,.455],[-.16,1.04,.46],[-.15,.61,.47],[-.15,.20,.455],[.17,1.12,-.58],[.17,.57,-.82],[.17,.20,-.765],[-.17,1.12,-.58],[-.17,.57,-.82],[-.17,.20,-.765]];
export const PAR=[-1,0,1,2,0,4,5,0,7,8,0,10,11,0,13,14];
// layer: 1 coat, 2 mane and tail, 3 cloth and leather, 6 metal, 11 cape, 12 tail that sways
const m=(h,met,ro,team,l)=>[hex(h),met,ro,team,l];
const M={coat:m(0xb0a090,0,.62,0,1),sock:m(0xf4f0e8,0,.7,0,1),muz:m(0x4a4038,0,.6,0,1),hoof:m(0x2a221c,0,.45,0,3),hair:m(0xffffff,0,.8,0,2),tail:m(0xffffff,0,.8,0,12),eye:m(0x0c0806,0,.12,0,3),lea:m(0x5a3318,0,.55,0,3),leaD:m(0x2f1c10,0,.6,0,3),team:m(0xf4f4f4,0,.85,1,3),teamD:m(0xa8a8a8,0,.9,1,3),gold:m(0xdca844,1,.32,0,6),iron:m(0x8a909a,1,.40,0,6),cape:m(0xf4f4f4,0,.85,1,11),capeG:m(0xd9a53c,.4,.5,0,11),fur:m(0xd8d0c2,0,1,0,2)};
const S=p=>[Math.abs(p[0]),p[1],p[2]];
function bone(p){const L=p[0]>=0,x=Math.abs(p[0]),y=p[1],z=p[2];const two=(a,b,w)=>w>.996?[a,a,1]:w<.004?[b,b,1]:[a,b,w];const f=z>-.1,o=f?(L?4:7):(L?10:13);
  if(y<.98&&x>.04&&(y<.86||(f?z>.22:z<-.34))){if(y<.27)return two(o+2,o+1,ss(.24,.15,y));if(y<(f?.72:.70))return two(o+1,o,ss(f?.68:.66,f?.54:.50,y));const w=ss(1.0,.78,y)*ss(.04,.11,x);return two(o,0,w)}
  if(z>.42){const t=(y-1.30)*.72+(z-.55)*.70;/* along the neck */if(t>.05){if(t>.72||z>1.08)return[3,3,1];if(t>.60)return two(3,2,ss(.60,.72,t));if(t>.30)return two(2,1,ss(.28,.46,t));return two(1,0,ss(.04,.24,t))}}
  if(y<1.16&&(f?z>.22:z<-.34)){return two(o,0,ss(1.16,.90,y)*ss(.05,.14,x)*.9)}
  return[0,0,1]}
const ez=(p,k)=>[p[0]*k,p[1],p[2]];
const trunk=p0=>{const p=S(p0);let d=el(p,[0,1.17,.34],[.265,.345,.35]);d=smin(d,el(p,[0,1.13,-.10],[.285,.315,.52]),.12);d=smin(d,el(p,[0,1.24,-.56],[.265,.30,.34]),.14);d=smin(d,el(p,[.10,1.27,-.60],[.155,.24,.27]),.08);d=smin(d,rc(p,[0,1.43,.36],[0,1.42,.02],.095,.08),.10);
  d=smin(d,el(p,[.095,1.12,.56],[.12,.17,.13]),.07);
  // neck, narrower than deep
  d=smin(d,path(ez(p,1.42),[[0,1.27,.50,.265],[0,1.55,.72,.205],[0,1.80,.89,.165],[0,1.97,.97,.135]],.10)*.80,.10);return d};
const headD=p0=>{const p=S(p0);let d=path(ez(p,1.12),[[0,1.985,.985,.128],[0,1.88,1.135,.112],[0,1.755,1.30,.078],[0,1.715,1.35,.072]],.05)*.92;d=smin(d,el(p,[.045,1.865,1.055],[.062,.115,.105]),.05);d=smin(d,el(p,[0,1.70,1.365],[.070,.066,.078]),.04);d=smin(d,rc(p,[0,1.665,1.325],[0,1.76,1.16],.040,.050),.03);
  d=smin(d,el(p,[.078,1.950,1.090],[.030,.030,.036]),.025);d=smax(d,-el(p,[.045,1.715,1.432],[.016,.021,.020]),.012);d=smax(d,-rc(p,[0,1.672,1.44],[.07,1.695,1.335],.006,.004),.008);
  d=smin(d,smax(rc(p,[.050,2.075,.945],[.074,2.225,.965],.036,.004),-rc(p,[.058,2.10,.985],[.078,2.20,.995],.020,.004),.008),.02);return d};
const legF=p=>{let d=smin(el(p,[.165,1.12,.45],[.105,.26,.165]),rc(p,[.165,1.0,.465],[.150,.64,.475],.098,.055),.06);d=smin(d,el(p,[.150,.605,.480],[.052,.070,.056]),.03);d=smin(d,rc(p,[.150,.56,.465],[.150,.23,.452],.040,.034),.02);return foot(p,d,.150,.452)};
const legH=p=>{let d=smin(el(p,[.165,1.12,-.60],[.135,.28,.235]),rc(p,[.180,.98,-.50],[.172,.63,-.785],.135,.056),.07);d=smin(d,rc(p,[.172,.60,-.86],[.172,.72,-.80],.034,.030),.03);d=smin(d,el(p,[.171,.565,-.825],[.046,.075,.058]),.03);d=smin(d,rc(p,[.170,.52,-.820],[.170,.23,-.768],.043,.035),.02);return foot(p,d,.170,-.768)};
function foot(p,d,x,z){d=smin(d,el(p,[x,.195,z-.006],[.043,.050,.048]),.02);d=smin(d,rc(p,[x,.17,z+.005],[x,.10,z+.045],.034,.043),.02);d=smin(d,smax(rc(p,[x,.085,z+.052],[x,.0,z+.078],.052,.074),.004-p[1],.006),.008);return d}
const flesh=p0=>{const p=S(p0);let d=smin(trunk(p0),headD(p0),.05);d=smin(d,legF(p),.06);return smin(d,legH(p),.06)};
const strand=(p,k)=>Math.sin(p[1]*k+p[2]*k*.6+3*n3(p[0]*9,p[1]*5,p[2]*5));
const skin=(p,n)=>{const y=p[1],z=p[2],x=Math.abs(p[0]);if(y<.088)return M.hoof;const e=hy(x-.094,(y-1.950)*1.1,z-1.095);if(e<.026&&x>.082)return M.eye;if(z>1.30&&y<1.80&&(z-1.30)*.9+(1.80-y)>.075)return M.muz;if(z>1.12&&x<.030+.012*n3(y*9,z*9,1)&&n[1]+n[2]>.7&&y<2.0)return M.sock;const sk=.30+.05*n3(p[0]*14,y*8,z*14);if(y<(z>0?sk-.03:sk+.03))return M.sock;return M.coat};
const worn=(f,t,g,k=.012)=>p=>smax(f(p)-t,g(p),k);
const G=[.066,.044,.0265],BX=[[-.42,-.02,-1.02],[.42,2.28,1.50]];
export function horse(q){const L=[net(flesh,BX,G[q],skin,bone,{ao:.2})];
  // mane falling to the right, forelock, feathers at the fetlocks
  L.push(net(p=>{const c=path(p,[[0,2.10,.965,.050],[-.01,2.03,.86,.058],[-.015,1.80,.66,.062],[-.015,1.58,.47,.055],[-.01,1.47,.34,.03]],.04);const f=path([p[0]+.02,p[1],p[2]],[[-.045,2.00,.88,.050],[-.105,1.84,.80,.050],[-.125,1.66,.71,.040],[-.14,1.52,.62,.012]],.03),f2=path([p[0]+.02,p[1],p[2]],[[-.06,1.80,.66,.055],[-.135,1.62,.62,.055],[-.165,1.46,.56,.045],[-.18,1.33,.52,.010]],.03),f3=path([p[0]+.02,p[1],p[2]],[[-.05,1.62,.50,.050],[-.15,1.48,.48,.05],[-.19,1.36,.44,.012]],.03);const k=path(p,[[0,2.12,.99,.034],[.012,2.02,1.105,.034],[.016,1.92,1.18,.010]],.03);return smin(Math.min(c,k),Math.min(f,f2,f3),.05)-.010*strand(p,44)},[[-.32,1.26,.26],[.14,2.22,1.24]],G[q]*.95,(p)=>M.hair,p=>{const b=bone([Math.min(-.02,p[0]*.3),Math.max(p[1],1.5),p[2]]);return b},{ao:.1}));
  L.push(net(p=>path([p[0]*1.1,p[1],p[2]],[[0,1.42,-.86,.050],[0,1.40,-.98,.060],[0,1.18,-1.09,.085],[0,.86,-1.10,.092],[0,.56,-1.06,.060],[0,.40,-1.03,.008]],.05)-.012*strand([p[0]*3,p[1]*.35,p[2]*2.4],50),[[-.2,.34,-1.3],[.2,1.52,-.78]],G[q]*1.05,()=>M.tail,()=>[0,0,1],{ao:.1}));
  if(q)L.push(net(p0=>{const p=S(p0);return Math.min(path(p,[[.150,.24,.425,.030],[.150,.15,.41,.034],[.150,.07,.43,.008]],.02),path(p,[[.170,.24,-.80,.030],[.170,.15,-.815,.034],[.170,.07,-.79,.008]],.02))-.005*strand(p0,70)},[[-.24,.03,-.90],[.24,.30,.50]],G[q]*.9,()=>M.sock,bone,{ao:.05}));
  return join(...L)}
// saddle, cloth under it, girth, breast strap, bridle and reins
export function gear(q){const g=G[q]*.92,L=[],occ=flesh;
  const cloth=worn(trunk,.022,p=>Math.max(Math.abs(p[2]+.05+.10*(1.2-p[1]))-.335,.93+.06*Math.abs(Math.sin(p[2]*9))-p[1]),.012);
  L.push(net(cloth,[[-.40,.84,-.50],[.40,1.66,.40]],g,(p,n)=>{const z=Math.abs(p[2]+.05+.10*(1.2-p[1]));return z>.285||p[1]<1.02?M.gold:M.team},()=>[0,0,1],{occ,ao:.1}));
  L.push(net(p0=>{const p=S(p0);let d=smax(trunk(p0)-.060,Math.max(Math.abs(p[2]+.03)-.245,1.16-p[1]+Math.abs(p[2]+.03)*.6),.03);d=smin(d,rc(p,[0,1.63,.185],[.105,1.55,.165],.040,.036),.05);d=smin(d,smax(el(p,[0,1.54,-.255],[.205,.185,.050]),1.45-p[1],.02),.05);return d},[[-.40,1.02,-.36],[.40,1.80,.28]],g,(p,n)=>p[1]>1.668&&p[2]<-.2||p[1]>1.625&&p[2]>.15?M.gold:Math.abs(p[1]-1.22)<.02?M.leaD:M.lea,()=>[0,0,1],{ao:.1}));
  if(q<1)return join(...L);
  const strap=(f,w,box,mt=M.leaD,b=bone)=>L.push(net(worn(f==='h'?headD:trunk,.014,w,.006),box,g*.8,mt instanceof Function?mt:()=>mt,b,{ao:.05}));
  strap('t',p=>Math.abs(p[2]-.10)-.034,[[-.34,.72,.02],[.34,1.10,.20]]);
  strap('t',p=>{const y=1.16+(.62-p[2])*.30;return Math.max(Math.abs(p[1]-y)-.032,.12-p[2])},[[-.36,.98,.08],[.36,1.44,.80]],p=>Math.abs(((Math.atan2(p[0],p[2])*7)%1+1)%1-.5)<.16?M.gold:M.lea);
  strap('h',p=>Math.min(Math.abs((p[2]-1.265)*.80-(p[1]-1.785)*.60)-.013,Math.max(Math.abs((p[2]-1.05)*.78-(p[1]-1.965)*.62)-.013,-1)),[[-.17,1.60,.86],[.17,2.10,1.46]]);
  L.push(net(p0=>{const p=S(p0);let d=rc(p,[.110,1.93,1.00],[.086,1.745,1.30],.011);d=Math.min(d,hy(hy(p[1]-1.735,p[2]-1.315)-.030,p[0]-.082)-.009);return d},[[-.15,1.68,.92],[.15,1.99,1.38]],g*.55,p=>p[2]>1.265?M.gold:M.leaD,()=>[3,3,1],{ao:.03}));
  if(q<2)return join(...L);
  // the reins hang from the bit to the rider's left hand
  const ra=[.085,1.725,1.31],rb=[.10,1.80,.40];L.push(net(p0=>{const p=S(p0),t=cl((p[2]-rb[2])/(ra[2]-rb[2]),0,1),c=[ra[0]*t+rb[0]*(1-t)+.055*Math.sin(t*3.14),ra[1]*t+rb[1]*(1-t)-.20*Math.sin(t*3.14),p[2]];return Math.max(hy(p[0]-c[0],p[1]-c[1])-.012,Math.abs(p[2]-.855)-.455)*.8},[[-.22,1.44,.36],[.22,1.86,1.36]],g*.55,()=>M.leaD,p=>{const t=cl((p[2]-.40)/.91,0,1);return t>.995?[3,3,1]:[3,0,cl(t,.005,.995)]},{ao:.02}));
  return join(...L)}
// what only a commander's horse wears: long cloth in the colours of the army, a gilded plate and a plume on the head
export function capar(q){const g=G[q]*1.0,L=[];
  const skirt=(z0,s)=>(u,w)=>{const a=(u-.5)*3.3,t=w*(1+.06*Math.abs(Math.sin(a*6.5))),y=1.33-.62*t,q=1+.035*Math.sin(a*13)*w,rx=(.285+.10*t)*q,rz=(.41+.10*t)*q;return[Math.sin(a)*rx*(s>0?1:-1),y,z0+s*Math.cos(a)*rz]};
  const top=p=>smax(trunk(p)-.030,Math.max(1.18-p[1],p[2]>0?.33-p[2]:p[2]+.36,p[2]-.82+(p[1]-1.3)*.9),.012);
  const wb=p=>{const f=p[2]>0,l=p[0]>=0,o=f?(l?4:7):(l?10:13),w=ss(1.15,.75,p[1])*ss(.03,.16,Math.abs(p[0]))*.34;return w<.01?[0,0,1]:[o,0,w]};
  const N=[[14,4],[30,7],[56,12]][q],sm=(u,w)=>w>.90?M.gold:w>.60&&w<.80&&Math.abs(u*7%1-.5)<.13?M.gold:M.team;
  for(const[z,s]of[[.36,1],[-.46,-1]])L.push(sheet(skirt(z,s),N[0],N[1],sm,wb));
  L.push(net(top,[[-.40,1.10,-1.02],[.40,1.66,.86]],g,(p,n)=>Math.abs(p[2]-.36)<.03||Math.abs(p[2]+.39)<.03?M.gold:M.team,bone,{ao:.12}));
  // crinet and chanfron
  L.push(net(p0=>{const p=S(p0);let d=smax(headD(p0)-.020,Math.max(-(p[2]-1.0)*.55-(p[1]-1.93)*.83+.0,p[0]-.082,1.80-p[1]+(1.24-p[2])*.8),.01);return smax(d,-el(p,[.092,1.95,1.10],[.030,.034,.044]),.006)},[[-.14,1.72,.92],[.14,2.12,1.40]],g*.62,(p,n)=>Math.abs(p[0])<.014||Math.abs(p[0])>.068?M.gold:M.iron,()=>[3,3,1],{ao:.05}));
  L.push(net(p=>path(p,[[0,2.08,1.03,.020],[0,2.24,1.00,.040],[0,2.36,.90,.050],[0,2.34,.76,.040],[0,2.24,.68,.008]],.03)-.007*Math.sin(p[1]*60+p[2]*50),[[-.09,2.04,.60],[.09,2.46,1.10]],g*.9,p=>p[1]<2.12&&p[2]>.98?M.gold:M.teamD,()=>[3,3,1],{ao:.06}));
  return join(...L)}
// the cape in the rider's place on the saddle: from the shoulders over the back of the horse
export function cape(q){const g=G[q]*.95,N=[[6,6],[12,10],[24,20]][q];const cl2=(u,t)=>{const x=(u-.5)*2,w=.205+.25*Math.pow(t,.8);return[-x*w,2.16-(.95+.03*Math.sin(x*11))*t,-.165-.80*Math.sin(Math.min(1,t*1.25)*1.5708)-.05*Math.cos(x*1.5)+.040*Math.sin(x*w*24/(1+t))*t+.13*x*x*(1-t*.6)]};
  const collar=p=>{const a=Math.atan2(p[2]+.02,p[0]),r=hy(p[0]/1.22,p[2]+.02);return hy(r-.170,(p[1]-2.165+.035*Math.sin(a)))-.052-.010*n3(p[0]*30,p[1]*30,p[2]*30)};
  return join(sheet((u,w)=>cl2(u,Math.max(0,w)),N[0],N[1],(u,w)=>Math.abs(u-.5)>.455||w>.945?M.capeG:M.cape,()=>[0,0,1]),net(collar,[[-.32,2.04,-.28],[.32,2.28,.24]],g*.9,()=>M.fur,()=>[0,0,1],{ao:.06}))}
// thin cloth is a plain grid of points: a field would tear it at the coarse levels
function sheet(f,nu,nv,mt,b){const v=[],i=[],e=.004,D=(a,c)=>a.map((x,k)=>x-c[k]);for(let r=0;r<=nv;r++)for(let c=0;c<=nu;c++){const u=c/nu,w=r/nv,p=f(u,w),A=D(f(u+e,w),f(u-e,w)),B=D(f(u,w+e),f(u,w-e)),n=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],l=hy(...n)||1;v.push({p,n:n.map(x=>-x/l),m:mt(u,w,p),b:b(p),ao:1})}const W=nu+1;for(let r=0;r<nv;r++)for(let c=0;c<nu;c++){const a=r*W+c;i.push(a,a+W,a+1,a+1,a+W,a+W+1)}return{v,i}}
export const PARTS={horse,gear,capar,cape};
