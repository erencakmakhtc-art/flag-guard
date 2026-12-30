// The long land: heights, roads, fields and water along the way to the king. x runs forward, z is depth (the camera stands at +z), the lane lies at z = 0, y = 0.
const fract=x=>x-Math.floor(x),cl=(x,a,b)=>x<a?a:x>b?b:x;export const sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const hs=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export function noise(x,z){const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,a=u*u*(3-2*u),b=v*v*(3-2*v);const p=hs(i,j),q=hs(i+1,j),r=hs(i,j+1),s=hs(i+1,j+1);return((p+(q-p)*a)*(1-b)+(r+(s-r)*a)*b)*2-1}
export function rng(s){s=s|0||1;return()=>{s=Math.imul(s,48271)%2147483647;if(s<0)s+=2147483647;return(s&2147483647)/2147483647}}
// the five lands and the castle. Each ends at a great wall; x1 is where that wall stands
export const LANDS=[
  {id:'meadow',x0:-400,x1:520,sky:'meadow'},
  {id:'harvest',x0:520,x1:1320,sky:'harvest'},
  {id:'lake',x0:1320,x1:2400,sky:'lake'},
  {id:'frost',x0:2400,x1:3750,sky:'frost'},
  {id:'waste',x0:3750,x1:5300,sky:'waste'},
  {id:'crown',x0:5300,x1:9000,sky:'crown'}];
export const landAt=x=>{for(let i=0;i<LANDS.length;i++)if(x<LANDS[i].x1)return i;return LANDS.length-1};
// water, ice and lava that cross the lane
export const LIQ=[[1500,1590,'water'],[1700,1840,'water'],[2010,2110,'water'],[2210,2300,'water'],[2560,2650,'ice'],[2840,3010,'ice'],[3260,3400,'ice'],[3920,3965,'lava'],[4130,4190,'lava'],[4420,4465,'lava'],[4690,4760,'lava'],[4990,5050,'lava']].map(([x0,x1,k])=>({x0,x1,k}));
export const liqAt=x=>{for(const l of LIQ)if(x>l.x0&&x<l.x1)return l.k;return null};
const cut=(x,z)=>{let c=0;for(const l of LIQ){if(x<l.x0-30||x>l.x1+30)continue;const w=l.k==='lava'?1:2.2,e=5*noise(z*.07+l.x0,3.1)*w,f=5*noise(z*.06-l.x1,7.7)*w,near=sm(3,16,Math.abs(z));c=Math.max(c,sm(-3,2,x-l.x0-e*near)*(1-sm(-2,3,x-l.x1-f*near)))}return c};
export const roadZ=x=>1.1*Math.sin(x*.021)+.7*Math.sin(x*.047+1.3);
export function H(x,z){const L=landAt(x),b=sm(15,58,-z),f=sm(13,30,z);let h=.10*noise(x*.23,z*.23);
  if(b>0){const n=noise(x*.010,z*.013+4)+.5*noise(x*.024+7,z*.029),far=sm(75,300,-z),r=1-Math.abs(noise(x*.0042+3,z*.0046));h+=b*(2.2+6.5*(n+.45))+far*(14+62*r*r*(.6+.5*noise(x*.0021+9,1.7)))}
  if(f>0)h+=f*(-1.6+1.3*noise(x*.03+2,z*.05));
  const c=cut(x,z);if(c>0){const lo=-2.1-.8*noise(x*.05,z*.05),k=c*(1-sm(70,120,-z));h=h*(1-k)+lo*k}return h}
export function masks(x,z,o){const c=cut(x,z),rd=1-sm(1.9,3.4,Math.abs(z-roadZ(x))+.7*noise(x*.35,z*.35));let g=1-rd*(1-c),w=0;g*=1-sm(.15,.6,c);
  if(x>560&&x<1300){const fx=Math.floor(x/46),fz=Math.floor((z+7)/-26),u=fract(x/46),v=fract((z+7)/-26);if((z<-8&&z>-96||z>8)&&hs(fx,fz+50)>.34){w=sm(0,.05,u)*sm(1,.95,u)*sm(0,.08,v)*sm(1,.92,v)}}
  if(x>5290){const q=sm(5290,5320,x)*(1-sm(20,40,Math.abs(z)));g*=1-q*.75}
  o[0]=g;o[1]=w;o[2]=rd}
// colours of the ground by place: rows of a small table that every ground shader reads
const hex=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255].map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
const C={//        grass dark, grass light, patch, dirt tint, rock tint, leaf a, leaf b, leaf rare, [snow, leaf rare share, blade height, ash]
  meadow:[0x3f6322,0x6b8c36,0x84873c,0xdccfba,0xf2ece2,0x38571a,0x587426,0xa8782a,[0,.16,1,0]],
  harvest:[0x5a7028,0x94963c,0xa8923e,0xf0dcb4,0xf4e6d0,0x6a6418,0x9a7a1e,0xb8541c,[0,.45,.9,0]],
  lake:[0x36622e,0x5d8a48,0x6f8a58,0xb8b09a,0xd4dcd4,0x2c5a2a,0x4d7c3a,0x8a9a4a,[0,.12,1.15,0]],
  frost:[0x5a7050,0x8a9a78,0x90a090,0xc8ccd4,0xc4ccd8,0x274636,0x3c5c46,0x4a6450,[1,.2,.5,0]],
  waste:[0x32281f,0x4a3826,0x563222,0x7c625a,0x7a6462,0x3a2a22,0x5a3a26,0x8a3a1e,[0,.4,.30,1]],
  crown:[0x4a6a22,0x86a03a,0xa09a44,0xf2e2c8,0xfff4e2,0x40601a,0x6c8628,0xc08a2c,[0,.3,.8,0]]};
export function landTable(){const W=1024,R=16,a=new Float32Array(W*R*4);for(let i=0;i<W;i++){const x=(i+.5)*8-400;let L=landAt(x),k=0,M=L;for(let j=0;j<LANDS.length-1;j++){const b=LANDS[j].x1;if(x>b-30&&x<b+90){L=j;M=j+1;k=sm(b-30,b+90,x)}}const A=C[LANDS[L].id],B=C[LANDS[M].id];for(let r=0;r<9;r++){const p=r<8?hex(A[r]):A[8],q=r<8?hex(B[r]):B[8];for(let c=0;c<4;c++)a[(r*W+i)*4+c]=(p[c]??1)*(1-k)+(q[c]??1)*k}}return{W,R,a}}
