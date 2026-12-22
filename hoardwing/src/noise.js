// Value/gradient noise and small maths helpers shared by the build tools and the game.
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, mix=(a,b,t)=>a+(b-a)*t, sat=x=>x<0?0:x>1?1:x;
export const smooth=(a,b,x)=>{const t=sat((x-a)/(b-a));return t*t*(3-2*t)};
export const h2=(x,y,s=0)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
export const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const G=[];for(let i=0;i<64;i++){const a=i/64*Math.PI*2;G.push(Math.cos(a),Math.sin(a))}
const g=(ix,iy,fx,fy,s)=>{const k=(h2(ix,iy,s)*64|0)*2;return G[k]*fx+G[k+1]*fy};
export function noise(x,y,s=0){const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,u=fx*fx*fx*(fx*(fx*6-15)+10),v=fy*fy*fy*(fy*(fy*6-15)+10);
 return 1.5*mix(mix(g(ix,iy,fx,fy,s),g(ix+1,iy,fx-1,fy,s),u),mix(g(ix,iy+1,fx,fy-1,s),g(ix+1,iy+1,fx-1,fy-1,s),u),v)}
export function fbm(x,y,o=5,s=0,r=.5){let a=1,f=1,n=0,t=0;for(let i=0;i<o;i++){n+=a*noise(x*f,y*f,s+i*17);t+=a;a*=r;f*=2.03}return n/t}
export function ridge(x,y,o=5,s=0){let a=1,f=1,n=0,t=0,p=1;for(let i=0;i<o;i++){let v=1-Math.abs(noise(x*f,y*f,s+i*31))*1.6;v=v<0?0:v*v;n+=a*v*p;t+=a;p=v;a*=.5;f*=2.07}return n/t}
// nearest and second nearest cell point: [d1,d2,id hash,cx,cy]
export function cell(x,y,s=0,j=.8){const ix=Math.floor(x),iy=Math.floor(y);let a=9,b=9,id=0,cx=0,cy=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const X=ix+p,Y=iy+q,px=X+.5+(h2(X,Y,s)-.5)*j,py=Y+.5+(h2(X,Y,s+7)-.5)*j,d=Math.hypot(px-x,py-y);if(d<a){b=a;a=d;id=h2(X,Y,s+13);cx=px;cy=py}else if(d<b)b=d}return[a,b,id,cx,cy]}
