// Sculpting kit: distance fields -> even, smooth-shaded quads (surface nets), occlusion baked straight from the field.
const hy=Math.hypot,cl=(x,a,b)=>x<a?a:x>b?b:x;
export const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
export const ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export const el=(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k0=hy(x,y,z),k1=hy(x/r[0],y/r[1],z/r[2]);return k1<1e-9?-Math.min(...r):k0*(k0-1)/k1};
export const rc=(p,a,b,ra,rb=ra)=>{const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=p[0]-a[0],v=p[1]-a[1],w=p[2]-a[2],t=cl((u*x+v*y+w*z)/(x*x+y*y+z*z||1),0,1);return hy(u-x*t,v-y*t,w-z*t)-(ra+(rb-ra)*t)};
export const path=(p,L,k=0)=>{let d=1e9;for(let i=0;i+1<L.length;i++){const q=rc(p,L[i],L[i+1],L[i][3],L[i+1][3]);d=k?smin(d,q,k):Math.min(d,q)}return d};
export const bx=(p,c,h,r=0)=>{const x=Math.abs(p[0]-c[0])-h[0]+r,y=Math.abs(p[1]-c[1])-h[1]+r,z=Math.abs(p[2]-c[2])-h[2]+r;return hy(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(Math.max(x,y,z),0)-r};
const H=(a,b,c)=>{let h=Math.imul(a,374761393)^Math.imul(b,668265263)^Math.imul(c,1274126177);h=Math.imul(h^h>>>13,1103515245);return((h^h>>>16)>>>0)/4294967296};
export const n3=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const L=(a,b,t)=>a+(b-a)*t;return L(L(L(H(X,Y,Z),H(X+1,Y,Z),u),L(H(X,Y+1,Z),H(X+1,Y+1,Z),u),v),L(L(H(X,Y,Z+1),H(X+1,Y,Z+1),u),L(H(X,Y+1,Z+1),H(X+1,Y+1,Z+1),u),v),w)*2-1};
// f: distance, box: [lo,hi], g: cell size; mat(p,n)->material, bone(p)->[i,j,w]
export function net(f,[lo,hi],g,mat,bone,o={}){const N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/g)+1),[A,B,C]=N,D=new Float32Array(A*B*C),at=(i,j,k)=>(k*B+j)*A+i;
  for(let k=0;k<C;k++)for(let j=0;j<B;j++)for(let i=0;i<A;i++)D[at(i,j,k)]=f([lo[0]+i*g,lo[1]+j*g,lo[2]+k*g]);
  const id=new Int32Array(A*B*C).fill(-1),v=[],idx=[],e=o.e||g*.22,gr=p=>{const x=f([p[0]+e,p[1],p[2]])-f([p[0]-e,p[1],p[2]]),y=f([p[0],p[1]+e,p[2]])-f([p[0],p[1]-e,p[2]]),z=f([p[0],p[1],p[2]+e])-f([p[0],p[1],p[2]-e]),l=hy(x,y,z)||1;return[x/l,y/l,z/l]};
  for(let k=0;k+1<C;k++)for(let j=0;j+1<B;j++)for(let i=0;i+1<A;i++){const c=[];let m=0;for(let q=0;q<8;q++){const d=D[at(i+(q&1),j+(q>>1&1),k+(q>>2))];c.push(d);if(d<0)m|=1<<q}if(!m||m===255)continue;let n=0;const P=[0,0,0];for(const[a,b]of[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]){if((c[a]<0)===(c[b]<0))continue;const t=c[a]/(c[a]-c[b]);n++;for(let x=0;x<3;x++){const u=a>>x&1,w=b>>x&1;P[x]+=u+(w-u)*t}}
    let p=[lo[0]+(i+P[0]/n)*g,lo[1]+(j+P[1]/n)*g,lo[2]+(k+P[2]/n)*g];const p0=p;for(let s=0;s<2;s++){const q=gr(p),d=cl(f(p),-g*.5,g*.5);p=p.map((x,a)=>cl(x-q[a]*d,p0[a]-g*.6,p0[a]+g*.6))}const nn=gr(p);let ao=0,wt=0;
    // occlusion: how much closer the field is than open space along a cone round the normal
    const R=o.ao||.16;const up=Math.abs(nn[1])<.9?[0,1,0]:[1,0,0],tx=[up[1]*nn[2]-up[2]*nn[1],up[2]*nn[0]-up[0]*nn[2],up[0]*nn[1]-up[1]*nn[0]],tl=hy(...tx),T=tx.map(x=>x/tl),Q=[nn[1]*T[2]-nn[2]*T[1],nn[2]*T[0]-nn[0]*T[2],nn[0]*T[1]-nn[1]*T[0]];for(let s=0;s<7;s++){const a=s*1.0472,k0=s<6?.72:0,dx=[0,1,2].map(x=>nn[x]*Math.sqrt(1-k0*k0)+(T[x]*Math.cos(a)+Q[x]*Math.sin(a))*k0);for(const r of[.12,.3,.6,1]){const h=R*r;ao+=cl((o.occ||f)(p.map((x,y)=>x+dx[y]*h+nn[y]*.004))/h,0,1);wt++}}
    id[at(i,j,k)]=v.length;v.push({p,n:nn,m:mat(p,nn),b:bone(p),ao:Math.pow(cl(ao/wt*1.12,0,1),1.25)})}
  const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;const P=[a,b,c,d].map(i=>v[i].p),s=(x,y)=>hy(x[0]-y[0],x[1]-y[1],x[2]-y[2]);const T=s(P[0],P[2])<s(P[1],P[3])?[a,b,c,a,c,d]:[a,b,d,b,c,d];if(fl)for(let i=0;i<6;i+=3)[T[i+1],T[i+2]]=[T[i+2],T[i+1]];idx.push(...T)};
  for(let k=1;k+1<C;k++)for(let j=1;j+1<B;j++)for(let i=1;i+1<A;i++){const d=D[at(i,j,k)]<0;if(d!==D[at(i+1,j,k)]<0)quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)],!d);if(d!==D[at(i,j+1,k)]<0)quad(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)],!d);if(d!==D[at(i,j,k+1)]<0)quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)],!d)}
  // triangles buried in what lies under them are thrown away
  let I=idx;if(o.hide){const u=v.map(q=>o.hide(q.p)<-(o.deep??.022)),k=[];for(let t=0;t<idx.length;t+=3)if(!(u[idx[t]]&&u[idx[t+1]]&&u[idx[t+2]]))k.push(idx[t],idx[t+1],idx[t+2]);I=k}
  return{v,i:I}}
// the top of a body along its middle: z -> y
export const topOf=(f,z0,z1,lo,hi,n=90)=>{const Y=[];for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;let y=hi;while(y>lo&&f([0,y,z])>0)y-=.006;Y.push(y)}return z=>{const t=cl((z-z0)/(z1-z0),0,1)*n,i=Math.min(n-1,t|0);return Y[i]+(Y[i+1]-Y[i])*(t-i)}};
// a jagged crest standing on that line; h(z) its height
export const crest=(top,h,w)=>p=>{const y=top(p[2]),H=h(p[2]),t=cl((p[1]-y+.05)/(H+.05),0,1);return Math.max(Math.abs(p[0])-w*(1-.86*t),p[1]-y-H,y-.10-p[1])*.55};
export function join(...L){const v=[],i=[];for(const m of L){const o=v.length;for(const q of m.v)v.push(q);for(const q of m.i)i.push(q+o)}return{v,i}}
