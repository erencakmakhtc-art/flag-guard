// Makes the island: shapes per region, water erosion, pads. Writes data/land.z and build/out/*.png previews.
import fs from 'fs';import {deflateSync} from 'zlib';import {mix,sat,smooth,clamp,noise,fbm,ridge,cell,rng,h2} from '../src/noise.js';import {WORLD,HALF,N,REG,RI,weights,VOL,PADS} from '../src/places.js';
const H=new Float32Array(N*N),soft=new Float32Array(N*N),P=WORLD/N;
const terr=(v,n,k=.16)=>{const s=v*n,f=Math.floor(s),t=s-f;return(f+smooth(.5-k,.5+k,t))/n};
function shape(id,x,z){const f=(s,o=5,k=0)=>fbm(x/s,z/s,o,k);
 switch(id){
 case'home':{const d=Math.hypot(x,z-20);const a=Math.atan2(z,x);const sp=ridge(x/330+3,z/330,5,3);return 40+330*Math.exp(-Math.pow(d/(250+40*Math.sin(a*3)),2)*1.5)*(.62+.6*sp)+90*Math.exp(-d*d/(70*70))+f(260)*25}
 case'meadow':{const h=26+f(430,4,1)*46+f(120,4,2)*9;const lake=Math.hypot((x-300)*1,(z-1330)*1.25)/235+f(160,3,8)*.35;return mix(-9,h,smooth(.72,1.35,lake))}
 case'frost':{const m=ridge(x/760+1.3,z/760+.4,6,11);return 70+m*620*smooth(0,.9,1.25-Math.hypot(x+60,z+1330)/1000)+f(200)*30}
 case'ember':{const d=Math.hypot(x-VOL.x,z-VOL.z),a=Math.atan2(z-VOL.z,x-VOL.x);const rr=VOL.rim*(1+.1*noise(a*1.5,3,4));const gul=ridge(a*3.2+7,d/900,3,6);let c=d>rr?500*Math.pow(clamp(1-(d-rr)/780),2.1)*(1-.16*(1-gul)*smooth(rr,rr+200,d)):500;if(d<rr)c=mix(VOL.lava-26,500,smooth(rr*.62,rr*1.02,d)*(1+.05*noise(a*4,1,5)));return 26+c+f(170,5,2)*26*smooth(rr,rr+200,d)+ridge(x/240,z/240,4,8)*22*smooth(rr,rr+300,d)}
 case'sand':{const v=f(520,4,21)*.5+.5+f(130,3,22)*.09;const can=Math.abs(noise(x/460+noise(z/300,2,3)*.5,z/460,24));const m=smooth(.34,.8,v);let h=34+terr(m,5,.13)*215;h=mix(20+f(90)*5,h,smooth(.03,.15,can));const dune=Math.abs(noise(x/150+z/420,z/95,31));return h+(1-dune)*9*(1-smooth(60,90,h))+f(60)*4}
 case'rose':{const v=f(480,5,41)*.5+.5;return 18+terr(sat(v),7,.3)*170+f(140)*12-34*(1-smooth(0,.09,Math.abs(noise(x/600,z/600+4,42))))}
 case'karst':{const c=cell(x/150,z/150,51,.75),c2=cell(x/74+9,z/74,52,.7);const wob=f(48,4,5)*.09;const big=c[2]>.3?(60+c[2]*190)*smooth(.4+wob+.02,.23+wob,c[0]):0;const sm=c2[2]>.55?(30+c2[2]*85)*smooth(.38+wob,.2+wob,c2[0]):0;return -9+f(330,4,7)*22+Math.max(big,sm)*(1+f(20,3,6)*.1)}
 case'sky':{const d=Math.hypot(x+1260,z+1190);const rim=Math.exp(-Math.pow((d-430)/130,2));return mix(-34,85+f(240)*40+rim*(120+150*ridge(x/300,z/300,5,61)),smooth(250,390,d+f(150)*70))}
 case'storm':{const c=cell(x/86,z/86,71,.9);const cr=ridge(x/520+z/900,z/560,5,72);const st=Math.round((c[2]*.5+cr)*14)/14;return -26+Math.pow(cr,1.4)*330+st*70*smooth(.25,.55,cr)+f(130)*18}
 }}
const w=new Float32Array(REG.length);
console.time('shape');
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*P-HALF,z=(j+.5)*P-HALF;weights(x,z,w);let h=0,s=0;for(let k=0;k<REG.length;k++)if(w[k]>.004)h+=w[k]*shape(REG[k].id,x,z);
 const d=Math.hypot(x,z)+fbm(x/700,z/700,4,81)*420+fbm(x/170,z/170,4,82)*70;const m=smooth(2230,1840,d);h=mix(-60,h,m);
 const o=cell(x/620+3.3,z/620,91,.8);const far=smooth(1950,2150,Math.hypot(x,z))*smooth(2540,2440,Math.max(Math.abs(x),Math.abs(z)));if(o[2]>.42)h=Math.max(h,-60+far*(95+o[2]*150*ridge(x/260,z/260,4,92))*smooth(.34,.02,o[0]+fbm(x/90,z/90,4,93)*.09));
 H[j*N+i]=h;soft[j*N+i]=1-.75*w[RI.karst]-.55*w[RI.sand]-.5*w[RI.storm]}
console.timeEnd('shape');
// droplet erosion
console.time('erode');{const R=rng(7),B=[];const rad=3;let bt=0;for(let q=-rad;q<=rad;q++)for(let p=-rad;p<=rad;p++){const v=rad-Math.hypot(p,q);if(v>0){B.push([q*N+p,v]);bt+=v}}for(const b of B)b[1]/=bt;
 const DROPS=+(process.env.DROPS||900000);for(let n=0;n<DROPS;n++){let px=4+R()*(N-9),py=4+R()*(N-9),dx=0,dy=0,sp=1,wa=1,sd=0;for(let l=0;l<70;l++){const ix=px|0,iy=py|0,k=iy*N+ix,u=px-ix,v=py-iy;const a=H[k],b=H[k+1],c=H[k+N],d=H[k+N+1];const gx=(b-a)*(1-v)+(d-c)*v,gy=(c-a)*(1-u)+(d-b)*u;const h=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v;dx=dx*.12-gx*.88;dy=dy*.12-gy*.88;const L=Math.hypot(dx,dy);if(L<1e-5)break;dx/=L;dy/=L;px+=dx;py+=dy;if(px<4||py<4||px>N-6||py>N-6)break;
  const jx=px|0,jy=py|0,K=jy*N+jx,U=px-jx,V=py-jy;const nh=H[K]*(1-U)*(1-V)+H[K+1]*U*(1-V)+H[K+N]*(1-U)*V+H[K+N+1]*U*V;const dh=nh-h;const cap=Math.max(-dh,.02)*sp*wa*3.2;
  if(sd>cap||dh>0){const dep=dh>0?Math.min(dh,sd):(sd-cap)*.28;sd-=dep;H[k]+=dep*(1-u)*(1-v);H[k+1]+=dep*u*(1-v);H[k+N]+=dep*(1-u)*v;H[k+N+1]+=dep*u*v}
  else{const er=Math.min((cap-sd)*.3,-dh)*soft[k];for(const[o,q]of B)H[k+o]-=er*q;sd+=er}
  sp=Math.sqrt(Math.max(.01,sp*sp-dh*.35));if(sp>4)sp=4;wa*=.985;if(h<-6)break}}}
console.timeEnd('erode');
{ // the lava lake and the pads
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*P-HALF,z=(j+.5)*P-HALF;const d=Math.hypot(x-VOL.x,z-VOL.z);if(d<VOL.rim*.62)H[j*N+i]=mix(VOL.lava-12,H[j*N+i],smooth(VOL.rim*.45,VOL.rim*.62,d))}
 for(const p of PADS){let y=p.y;if(y==null){let s=0,c=0;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*P-HALF,z=(j+.5)*P-HALF;if(Math.hypot(x-p.x,z-p.z)<p.r*.7){s+=H[j*N+i];c++}}y=Math.max(p.min??5,s/c)}p.Y=y;const e=p.edge??1.7;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i+.5)*P-HALF,z=(j+.5)*P-HALF;const d=Math.hypot(x-p.x,z-p.z)/p.r;if(d<e)H[j*N+i]=mix(y,H[j*N+i],smooth(1,e,d))}}}
let mn=1e9,mx=-1e9;for(let k=0;k<H.length;k++){H[k]=clamp(H[k],-70,760);mn=Math.min(mn,H[k]);mx=Math.max(mx,H[k])}console.log('range',mn,mx);
// 0.1 m steps, second-order prediction, zigzag, split bytes
{const q=new Int32Array(N*N);for(let k=0;k<q.length;k++)q[k]=Math.round((H[k]+100)*8);const lo=Buffer.alloc(N*N),hi=Buffer.alloc(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,a=i?q[k-1]:0,b=j?q[k-N]:0,c=i&&j?q[k-N-1]:0;const p=i&&j?a+b-c:i?a:b;const e=q[k]-p,g=e>=0?e*2:-e*2-1;lo[k]=g&255;hi[k]=g>>8}
 const out=deflateSync(Buffer.concat([lo,hi]),{level:9});fs.writeFileSync(new URL('../data/land.z',import.meta.url),out);console.log('land.z',out.length)}
console.log(PADS.map(p=>(p.id||'lair')+' '+p.Y.toFixed(1)).join(', '));fs.mkdirSync('/tmp/ter',{recursive:true});fs.writeFileSync('/tmp/ter/h.f32',Buffer.from(H.buffer));
