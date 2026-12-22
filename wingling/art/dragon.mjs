import {Model,mesh,merge,V,noise3} from './sdf.mjs';
const B=[1,0,0],G=[0,1,0],A=[0,0,1],K=[.0,.0,.0],B2=[.72,0,0];
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const BONES=[
 ['root',null,[0,.62,0]],['hips','root',[0,.62,-.22]],['chest','root',[0,.66,.12]],['neck','chest',[0,.76,.32]],['head','neck',[0,.96,.50]],['jaw','head',[0,.95,.62]],
 ['t1','hips',[0,.62,-.44]],['t2','t1',[0,.62,-.74]],['t3','t2',[0,.64,-1.02]],['t4','t3',[0,.68,-1.28]],
 ['fuL','chest',[.17,.54,.22]],['flL','fuL',[.20,.30,.25]],['buL','hips',[.19,.52,-.28]],['blL','buL',[.21,.32,-.27]],
 ['w1L','chest',[.13,.84,.10]],['w2L','w1L',[.50,1.02,-.06]],['f0L','w2L',[.90,1.04,.10]],['f1L','w2L',[.90,1.04,.10]],['f2L','w2L',[.90,1.04,.10]],['f3L','w2L',[.90,1.04,.10]],
].flatMap(b=>[b]);
const mirB=BONES.filter(b=>/L$/.test(b[0])).map(b=>[b[0].slice(0,-1)+'R',/L$/.test(b[1])?b[1].slice(0,-1)+'R':b[1],[-b[2][0],b[2][1],b[2][2]]]);
export const ALL=[...BONES,...mirB];
const bones=ALL.map(b=>({n:b[0]}));
const P=Object.fromEntries(ALL.map(b=>[b[0],b[2]]));
export function dragon({body=5200,wing=900,n=150}={}){
 const m=new Model();m.bones=bones;
 m.add('ell',{c:[0,.64,.14],r:[.205,.215,.25],col:B,bone:'chest',soft:.08});
 m.add('ell',{c:[0,.595,-.08],r:[.215,.205,.26],col:B,k:.1,bone:'root',soft:.08});
 m.add('ell',{c:[0,.62,-.30],r:[.19,.19,.21],col:B,k:.1,bone:'hips',soft:.08});
 m.add('cap',{a:[0,.74,.28],b:[0,.96,.50],r:.155,r2:.13,col:B,k:.1,bone:'neck',soft:.07});
 // tail
 m.add('cap',{a:[0,.62,-.42],b:P.t2,r:.15,r2:.105,col:B,k:.08,bone:'t1',soft:.07});
 m.add('cap',{a:P.t2,b:P.t3,r:.105,r2:.075,col:B,k:.03,bone:'t2',soft:.07});
 m.add('cap',{a:P.t3,b:P.t4,r:.075,r2:.05,col:B,k:.03,bone:'t3',soft:.07});
 m.add('cap',{a:P.t4,b:[0,.76,-1.54],r:.05,r2:.028,col:B,k:.02,bone:'t4',soft:.05});
 // spade
 m.add('ell',{c:[0,.80,-1.63],r:[.135,.035,.11],rot:[.35,0,0],col:A,k:.03,bone:'t4'});
 m.add('cap',{a:[0,.82,-1.68],b:[0,.87,-1.83],r:.05,r2:.008,col:A,k:.05,bone:'t4'});
 // head
 m.add('ell',{c:[0,1.075,.57],r:[.235,.21,.235],col:B,k:.07,bone:'head',soft:.05});
 m.add('ell',{c:[0,1.01,.78],r:[.15,.10,.175],col:B,k:.09,bone:'head',soft:.05});
 m.mir('ell',{c:[.13,.985,.66],r:[.10,.09,.12],col:B,k:.06,bone:'head'});
 m.mir('ell',{c:[.062,1.078,.905],r:[.036,.03,.04],col:B,k:.03,bone:'head'});
 m.add('ell',{c:[0,.918,.745],r:[.125,.05,.165],col:G,k:.012,kc:.012,bone:'jaw',soft:.012});
 m.add('ell',{c:[0,.90,.60],r:[.13,.07,.1],col:G,k:.05,bone:'head',soft:.03});
 // eye sockets
 m.mir('ell',{c:[.188,1.105,.70],r:[.09,.112,.085],col:B2,sub:true,k:.03});
 // brows
 m.mir('cap',{a:[.10,1.245,.735],b:[.235,1.19,.62],r:.022,r2:.026,col:B2,k:.04,bone:'head'});
 // horns
 m.mir('cap',{a:[.115,1.22,.50],b:[.165,1.36,.40],r:.052,r2:.038,col:A,k:.02,kc:.01,bone:'head'});
 m.mir('cap',{a:[.165,1.36,.40],b:[.185,1.49,.25],r:.038,r2:.010,col:A,k:.02,bone:'head'});
 // ear fins
 m.mir('ell',{c:[.31,1.10,.44],r:[.15,.075,.022],rot:[0,.75,.25],col:B,k:.03,bone:'head'});
 m.mir('ell',{c:[.33,1.105,.435],r:[.115,.045,.024],rot:[0,.75,.25],col:A,k:.005,bone:'head'});
 m.mir('cap',{a:[.21,1.0,.50],b:[.36,.985,.36],r:.035,r2:.008,col:A,k:.03,bone:'head'});
 // back spikes
 const sp=[[0,1.29,.53,.085,'head'],[0,1.23,.40,.095,'head'],[0,1.09,.31,.09,'neck'],[0,.96,.20,.10,'chest'],[0,.90,.04,.115,'chest'],[0,.86,-.14,.12,'root'],[0,.83,-.32,.11,'hips'],[0,.78,-.50,.095,'t1'],[0,.745,-.67,.08,'t1'],[0,.73,-.83,.07,'t2'],[0,.725,-.98,.058,'t2'],[0,.735,-1.13,.05,'t3']];
 for(const [x,y,z,h,b] of sp)m.add('cap',{a:[x,y-.05,z],b:[x,y+h*.72,z-h*.75],r:h*.42,r2:.010,col:A,k:.018,kc:.01,bone:b});
 // front legs
 m.mir('cap',{a:[.165,.54,.22],b:[.205,.31,.25],r:.105,r2:.075,col:B,k:.06,bone:'fuL',soft:.05});
 m.mir('cap',{a:[.205,.31,.25],b:[.205,.09,.27],r:.075,r2:.066,col:B,k:.03,bone:'flL',soft:.05});
 m.mir('ell',{c:[.205,.058,.315],r:[.085,.058,.115],col:B,k:.04,bone:'flL'});
 // back legs
 m.mir('ell',{c:[.185,.47,-.27],r:[.115,.175,.16],rot:[.15,0,0],col:B,k:.06,bone:'buL',soft:.05});
 m.mir('cap',{a:[.215,.33,-.26],b:[.215,.10,-.36],r:.085,r2:.062,col:B,k:.04,bone:'blL',soft:.05});
 m.mir('ell',{c:[.215,.058,-.30],r:[.088,.058,.13],col:B,k:.04,bone:'blL'});
 for(const dx of [-.048,0,.048]){m.mir('cap',{a:[.205+dx,.045,.405],b:[.205+dx*1.15,.022,.455],r:.024,r2:.008,col:[.12,.45,.1],k:.008,bone:'flL'});m.mir('cap',{a:[.215+dx,.045,-.185],b:[.215+dx*1.15,.022,-.135],r:.024,r2:.008,col:[.12,.45,.1],k:.008,bone:'blL'})}
 // belly
 m.col(G,(p,g)=>{if(Math.abs(p[0])>.2||p[1]<.3||p[2]>.62||p[2]<-1.2)return 0;const s=g[1]*-.85+g[2]*.55;const w=ss(.30,.5,s)*ss(.19,.13,Math.abs(p[0]));return w*(p[1]>.4&&!(p[1]<.42&&Math.abs(p[0])>.1)?1:0)});
 m.col([0,.78,0],(p,g)=>{if(Math.abs(p[0])>.15||p[1]<.4||p[2]>.55||p[2]<-1)return 0;const s=g[1]*-.85+g[2]*.55;const q=(p[2]*.8+p[1]*-.6)*11;const f=Math.abs(q-Math.round(q));return ss(.4,.6,s)*ss(.16,.06,f)*.8});
 // soft spots on back
 m.col([.74,0,0],(p,g)=>{if(g[1]<.1||p[1]<.5)return 0;const n=noise3(p[0]*9+3,p[1]*9,p[2]*9);return ss(.18,.42,n)*ss(.1,.5,g[1])*(Math.abs(p[0])>.05?1:0)*(p[2]>.72?0:1)});
 // snout under / nostrils
 m.col(K,(p)=>ss(.024,.016,V.len(V.sub([Math.abs(p[0]),p[1],p[2]],[.07,1.09,.94]))));
 const main=mesh(m,{lo:[-.52,-.02,-1.9],hi:[.52,1.56,1.02],n,tris:body,ao:.22,err:.01});
 // wing arms
 const wg=(sgn)=>{const S=sgn>0?'L':'R',f=v=>[v[0]*sgn,v[1],v[2]];const sh=[.10,.80,.10],el=[.50,1.02,-.06],wr=[.90,1.04,.10],
  T=[[1.72,1.02,-.12],[1.60,.985,-.62],[1.22,.96,-.92],[.78,.93,-.95]],bd=[.12,.74,-.40];
  const w=new Model();w.bones=bones;
  w.add('cap',{a:f(sh),b:f(el),r:.062,r2:.042,col:B,k:.03,bone:'w1'+S,soft:.03});
  w.add('cap',{a:f(el),b:f(wr),r:.042,r2:.036,col:B,k:.03,bone:'w2'+S,soft:.03});
  w.add('cap',{a:f(wr),b:f([.98,1.13,.20]),r:.026,r2:.006,col:A,k:.02,bone:'w2'+S});
  T.forEach((t,i)=>w.add('cap',{a:f(wr),b:f(t),r:.032,r2:.010,col:B2,k:.015,bone:'f'+i+S,soft:.012}));
  const xs=sgn>0?[.0,1.80]:[-1.80,0];
  const arm=mesh(w,{lo:[xs[0],.66,-1.02],hi:[xs[1],1.2,.28],n:130,tris:wing,ao:.08,err:.012,aoStr:.5});
  // membrane
  const bi=Object.fromEntries(bones.map((b,i)=>[b.n,i]));const o={pos:[],nor:[],col:[],idx:[],si:[],sw:[]};
  const patch=(nu,nv,fp,fw,fc)=>{for(const side of [1,-1]){const base=o.pos.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=fp(u,v),e=.01;const du=V.sub(fp(Math.min(1,u+e),v),fp(Math.max(0,u-e),v)),dv=V.sub(fp(u,Math.min(1,v+e)),fp(u,Math.max(0,v-e)));let g=V.nrm(V.cross(du,dv));if(g[1]<0)g=V.mul(g,-1);if(!isFinite(g[0])||V.len(g)<.5)g=[0,1,0];
     o.pos.push(...f(V.add(p,V.mul(g,.006*side))));o.nor.push(...f(V.mul(g,side)));o.col.push(...fc(u,v),side>0?1:.82);const ws=fw(u,v).filter(x=>x[1]>.001).sort((a,b)=>b[1]-a[1]).slice(0,4);while(ws.length<4)ws.push(['root',0]);const s=ws.reduce((a,b)=>a+b[1],0);o.si.push(...ws.map(x=>bi[x[0]==='root'||x[0]==='chest'||x[0]==='hips'?x[0]:x[0]+S]));o.sw.push(...ws.map(x=>x[1]/s))}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=base+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;const A0=o.pos.slice(a*3,a*3+3),B0=o.pos.slice(d*3,d*3+3),C0=o.pos.slice(c*3,c*3+3);const n=V.cross(V.sub(B0,A0),V.sub(C0,A0));const N=o.nor.slice(d*3,d*3+3);if(V.dot(n,N)>0)o.idx.push(a,d,c,a,b,d);else o.idx.push(a,c,d,a,d,b)}}};
  const memb=(u,v)=>{const e=Math.pow(Math.abs(2*v-1),3);const t=.18+.0*e;return [0,.0+.30*(1-u)*0,1-(0)].map((x,i)=>i===2?.55+.45*u-.12*(1-Math.abs(2*v-1)):i===1?0:0)};
  for(let k=0;k<3;k++){const a=T[k],b=T[k+1];patch(6,5,(u,v)=>{const arc=Math.sin(Math.PI*v);let t=V.mix(a,b,v);const mid=V.mix(wr,t,1);const out=1+.10*arc-.20*arc;const p=V.mix(wr,mid,u*out);p[1]-=.05*arc*u;return p},(u,v)=>[['f'+k,1-v],['f'+(k+1),v]],memb)}
  patch(6,6,(u,v)=>{const top=v<.5?V.mix(wr,el,v*2):V.mix(el,sh,v*2-1);const arc=Math.sin(Math.PI*v);const tr=V.mix(T[3],bd,v);tr[2]+=.17*arc;const p=V.mix(top,tr,u);p[1]-=.05*arc*u;return p},(u,v)=>{const t=v<.5?[['w2',1-v*.8],['w1',v*.8]]:[['w2',Math.max(0,.6-(v-.5)*2)],['w1',.4+Math.min(.6,(v-.5)*1.4)*(1-Math.max(0,v-.8)*5*.5)],['chest',Math.max(0,v-.8)*2.5]];const r={};for(const [b,w] of t)r[b]=(r[b]||0)+w*(1-u);r.f3=(r.f3||0)+(1-v)*u;r.chest=(r.chest||0)+v*u*.5;r.hips=v*u*.5;return Object.entries(r)},memb);
  return merge(arm,o)};
 return merge(main,wg(1),wg(-1));
}
