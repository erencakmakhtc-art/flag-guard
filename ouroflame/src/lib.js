export const TAU=Math.PI*2,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
export const damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt)),hyp=Math.hypot;
export const adiff=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
export const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
export function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
// heading: 0 looks at +z, grows toward +x
export const dirx=h=>Math.sin(h),dirz=h=>Math.cos(h),head=(dx,dz)=>Math.atan2(dx,dz);
// tiling value noise on the cpu (islands) 
export function noise2(seed){const r=rng(seed),g=new Float32Array(65536);for(let i=0;i<65536;i++)g[i]=r();const f=t=>t*t*(3-2*t);
  const n=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=f(x-xi),fy=f(y-yi),a=(yi&255)*256,b=(yi+1&255)*256,c=xi&255,d=xi+1&255;return lerp(lerp(g[a+c],g[a+d],fx),lerp(g[b+c],g[b+d],fx),fy)};
  return(x,y,o=4)=>{let s=0,k=.5,t=0;for(let i=0;i<o;i++){s+=n(x,y)*k;t+=k;k*=.5;x=x*2.03+17.1;y=y*2.03+9.7}return s/t}}
export const inPoly=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)c=!c}return c};
export const segD=(px,pz,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,t=l?clamp(((px-ax)*dx+(pz-az)*dz)/l):0;return hyp(px-ax-dx*t,pz-az-dz*t)};
export const cross=(ax,az,bx,bz,cx,cz,dx,dz)=>{const o=(x1,z1,x2,z2,x3,z3)=>(x2-x1)*(z3-z1)-(z2-z1)*(x3-x1);return o(ax,az,bx,bz,cx,cz)*o(ax,az,bx,bz,dx,dz)<0&&o(cx,cz,dx,dz,ax,az)*o(cx,cz,dx,dz,bx,bz)<0};
export const area=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j].x*p[i].z-p[i].x*p[j].z;return s/2};
