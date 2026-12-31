// Tiny modelling kit: lofts, domes, bevelled boxes -> smooth-shaded, bone-weighted, AO-baked meshes.
export const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(...a),norm:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},lerp:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
export const hex=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255].map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
export class Mesh{
  constructor(){this.tris=[];this.crease=Math.cos(48*Math.PI/180)}
  // vertex: {p, m(material), b:[i,j,w], uv, s(smoothing group)}
  tri(a,b,c){this.tris.push([a,b,c])}
  quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d)}
  grid(rows,closed,flip){for(let i=0;i+1<rows.length;i++){const A=rows[i],B=rows[i+1],n=A.length;for(let j=0;j<(closed?n:n-1);j++){const k=(j+1)%n;if(flip)this.quad(A[j],B[j],B[k],A[k]);else this.quad(A[j],A[k],B[k],B[j])}}}
  // rings: {c:[x,y,z], rx, rz, n?, sq?, tilt?}; axis 'y' (default), 'x' or 'z'. bone: number | fn(p)->[i,j,w]
  loft(rings,o={}){const seg=o.seg||12,ax=o.axis||'y',a0=o.a0??0,a1=o.a1??Math.PI*2,open=a1-a0<Math.PI*2-1e-3,rows=[];
    for(const r of rings){const e=2/(r.n||2),row=[];const cnt=open?seg+1:seg;for(let j=0;j<cnt;j++){const t=a0+(a1-a0)*j/seg,cs=Math.cos(t),sn=Math.sin(t);let u=Math.sign(cs)*Math.abs(cs)**e*r.rx,w=Math.sign(sn)*Math.abs(sn)**e*(r.rz??r.rx);let dy=0;if(r.tilt)dy=w*r.tilt;if(r.tiltx)dy+=u*r.tiltx;if(r.f){const q=r.f(t,u,w);u=q[0];w=q[1];dy+=q[2]||0}
      let p=ax==='y'?[u,dy,w]:ax==='x'?[dy,u,w]:[u,w,dy];p=V.add(p,r.c);row.push(this.v(p,r.m??o.m,o.b,o.uv?o.uv(p,t):null))}rows.push(row)}
    const fl=ax==='y'?true:false,up=V.sub(rings[rings.length-1].c,rings[0].c);const pos=(ax==='y'?up[1]:ax==='x'?up[0]:up[2]);let flip=ax==='y'?pos>=0:ax==='x'?pos<0:pos<0;if(o.flip)flip=!flip;
    this.grid(rows,!open,flip);if(o.two)this.grid(rows.map(r=>r.map(v=>({...v,p:V.lerp(v.p,o.ctr||rings[0].c,.0)}))),!open,!flip);
    const cap=(row,f)=>{const c=row.reduce((s,v)=>V.add(s,v.p),[0,0,0]).map(x=>x/row.length),cv={...row[0],p:c};for(let j=0;j<row.length-(open?1:0);j++){const k=(j+1)%row.length;f?this.tri(cv,row[k],row[j]):this.tri(cv,row[j],row[k])}};
    if(o.cap0)cap(rows[0].map(v=>({...v})),!flip);if(o.cap1)cap(rows[rows.length-1].map(v=>({...v})),flip);return rows}
  v(p,m,b,uv){const w=typeof b==='function'?b(p):typeof b==='number'?[b,b,1]:b;return{p,m,b:w,uv}}
  dome(c,rx,ry,rz,o={}){const st=o.stacks||4,R=[];const a=o.from??0,z=o.to??Math.PI/2;for(let i=0;i<=st;i++){const t=a+(z-a)*i/st;R.push({c:[c[0],c[1]+Math.sin(t)*ry,c[2]],rx:Math.max(Math.cos(t)*rx,1e-4),rz:Math.max(Math.cos(t)*rz,1e-4)})}return this.xf(o.rot,c,()=>this.loft(R,{seg:o.seg||10,...o}))}
  ball(c,r,o={}){const q=Array.isArray(r)?r:[r,r,r];return this.dome(c,q[0],q[1],q[2],{from:-Math.PI/2,stacks:o.stacks||6,...o})}
  box(c,s,o={}){const b=o.bevel??Math.min(...s)*.12;return this.xf(o.rot,c,()=>{const[h,k,d]=s.map(x=>x/2);const tp=o.taper||1;const f=(ax,sg)=>{const P=[];const[u,v,w]=ax===0?[1,2,0]:ax===1?[2,0,1]:[0,1,2];const H=[h,k,d];for(const[a,e]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[u]=a*(H[u]-b);p[v]=e*(H[v]-b);p[w]=sg*H[w];P.push(p)}if(sg<0)P.reverse();return P};
      const T=p=>{const q=p[1]>0?tp:1;return V.add([p[0]*q,p[1],p[2]*q],c)};const mk=(p,e)=>this.v(T(p),e&&o.e||o.m,o.b);
      for(let ax=0;ax<3;ax++)for(const sg of[-1,1]){const P=f(ax,sg).map(mk);this.quad(P[0],P[1],P[2],P[3])}
      if(b>1e-5){const S=[-1,1],H=[h,k,d];for(let ax=0;ax<3;ax++){const u=(ax+1)%3,v=(ax+2)%3;for(const su of S)for(const sv of S){const g=(t,A)=>{const p=[0,0,0];p[ax]=t*(H[ax]-b);if(A){p[u]=su*H[u];p[v]=sv*(H[v]-b)}else{p[u]=su*(H[u]-b);p[v]=sv*H[v]}return mk(p,1)};const q=[g(-1,1),g(1,1),g(1,0),g(-1,0)];su*sv>0?this.quad(q[3],q[2],q[1],q[0]):this.quad(q[0],q[1],q[2],q[3])}}
        for(const x of S)for(const y of S)for(const z of S){const a=mk([x*h,y*(k-b),z*(d-b)],1),e=mk([x*(h-b),y*k,z*(d-b)],1),q=mk([x*(h-b),y*(k-b),z*d],1);x*y*z>0?this.tri(a,e,q):this.tri(a,q,e)}}})}
  prism(pts,x0,x1,o={}){const n=pts.length;let A=0;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1]}/* make it run so that the +x cap faces +x: (z,y) with x to the viewer is clockwise in (z,y) */const P=A>0?pts.slice().reverse():pts.slice(),b=o.bevel??.002;
    const inset=P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],d1=[p[0]-a[0],p[1]-a[1]],d2=[c[0]-p[0],c[1]-p[1]],l1=Math.hypot(...d1)||1,l2=Math.hypot(...d2)||1,n1=[d1[1]/l1,-d1[0]/l1],n2=[d2[1]/l2,-d2[0]/l2];let m=[n1[0]+n2[0],n1[1]+n2[1]];const k=Math.max(.35,1+n1[0]*n2[0]+n1[1]*n2[1]);return[p[0]+m[0]/k*b,p[1]+m[1]/k*b]});
    const T=tri2(inset),e=o.e||o.m,V3=(q,x,m)=>this.v([x,q[1],q[0]],m,o.b);
    for(const[i,j,k]of T){this.tri(V3(inset[i],x1,o.m),V3(inset[j],x1,o.m),V3(inset[k],x1,o.m));this.tri(V3(inset[i],x0,o.m),V3(inset[k],x0,o.m),V3(inset[j],x0,o.m))}
    for(let i=0;i<n;i++){const j=(i+1)%n;this.quad(V3(inset[i],x1,e),V3(P[i],x1-b,e),V3(P[j],x1-b,e),V3(inset[j],x1,e));this.quad(V3(P[i],x1-b,o.s||o.m),V3(P[i],x0+b,o.s||o.m),V3(P[j],x0+b,o.s||o.m),V3(P[j],x1-b,o.s||o.m));this.quad(V3(P[i],x0+b,e),V3(inset[i],x0,e),V3(inset[j],x0,e),V3(P[j],x0+b,e))}}
  xf(rot,c,fn){if(!rot)return fn();const n=this.tris.length,r=fn();const seen=new Set(),M=euler(rot);for(let i=n;i<this.tris.length;i++)for(const v of this.tris[i])if(!seen.has(v)){seen.add(v);v.p=V.add(c,apply(M,V.sub(v.p,c)))}return r}
  group(fn,rot,pivot,move){const n=this.tris.length;fn();const seen=new Set(),M=euler(rot||[0,0,0]);for(let i=n;i<this.tris.length;i++)for(const v of this.tris[i])if(!seen.has(v)){seen.add(v);v.p=V.add(V.add(pivot||[0,0,0],apply(M,V.sub(v.p,pivot||[0,0,0]))),move||[0,0,0])}}
  mirrorX(fn,bm){const n=this.tris.length;fn();const e=this.tris.length;const map=new Map();for(let i=n;i<e;i++){const t=this.tris[i].map(v=>{if(!map.has(v))map.set(v,{...v,p:[-v.p[0],v.p[1],v.p[2]],b:[bm[v.b[0]],bm[v.b[1]],v.b[2]],uv:v.uv});return map.get(v)});this.tris.push([t[0],t[2],t[1]])}}
  build(mats,o={}){ // -> indexed arrays with smooth normals, split at creases/materials
    const T=this.tris.filter(t=>V.len(V.cross(V.sub(t[1].p,t[0].p),V.sub(t[2].p,t[0].p)))>1e-9);const key=p=>p.map(x=>Math.round(x*2e4)).join();
    const fn=T.map(t=>V.norm(V.cross(V.sub(t[1].p,t[0].p),V.sub(t[2].p,t[0].p)))),at=new Map();T.forEach((t,i)=>t.forEach((v,k)=>{const q=key(v.p);if(!at.has(q))at.set(q,[]);at.get(q).push([i,k])}));
    const out=[],idx=[],dd=new Map();const cr=this.crease;
    T.forEach((t,i)=>t.forEach((v,k)=>{let n=[0,0,0];for(const[j]of at.get(key(v.p)))if(V.dot(fn[i],fn[j])>cr){const u=T[j],q=u.findIndex(z=>key(z.p)===key(v.p)),a=V.norm(V.sub(u[(q+1)%3].p,u[q].p)),b=V.norm(V.sub(u[(q+2)%3].p,u[q].p)),w=Math.acos(Math.max(-1,Math.min(1,V.dot(a,b))));n=V.add(n,V.mul(fn[j],w))}n=V.norm(n);
      const id=key(v.p)+'|'+n.map(x=>Math.round(x*60)).join()+'|'+v.m+'|'+v.b.join()+(v.uv?'|'+v.uv.map(x=>x.toFixed(3)).join():'');let x=dd.get(id);if(x===undefined){x=out.length;dd.set(id,x);out.push({p:v.p,n,m:v.m,b:v.b,uv:v.uv,ao:1})}idx.push(x)}));
    if(o.ao!==0)bakeAO(out,idx,o.ao||48,o.aoDist||.45,o.ground);return{v:out,i:idx}}
}
export function euler([x,y,z]){const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);return[c*e,-c*f,d,a*f+b*e*d,a*e-b*f*d,-b*c,b*f-a*e*d,b*e+a*f*d,a*c]}
export const apply=(m,p)=>[m[0]*p[0]+m[1]*p[1]+m[2]*p[2],m[3]*p[0]+m[4]*p[1]+m[5]*p[2],m[6]*p[0]+m[7]*p[1]+m[8]*p[2]];
function bakeAO(v,idx,N,dist,ground){ // grid-accelerated hemisphere rays
  const n=idx.length/3,cs=dist/3,G=new Map(),k=(x,y,z)=>x+','+y+','+z;const A=[];for(let i=0;i<n;i++){const a=v[idx[i*3]].p,b=v[idx[i*3+1]].p,c=v[idx[i*3+2]].p;A.push([a,V.sub(b,a),V.sub(c,a)]);const lo=[0,1,2].map(q=>Math.floor(Math.min(a[q],b[q],c[q])/cs)),hi=[0,1,2].map(q=>Math.floor(Math.max(a[q],b[q],c[q])/cs));for(let x=lo[0];x<=hi[0];x++)for(let y=lo[1];y<=hi[1];y++)for(let z=lo[2];z<=hi[2];z++){const q=k(x,y,z);if(!G.has(q))G.set(q,[]);G.get(q).push(i)}}
  const D=[];for(let i=0;i<N;i++){const t=(i+.5)/N,r=Math.sqrt(t),f=i*2.39996;D.push([r*Math.cos(f),Math.sqrt(1-t),r*Math.sin(f)])}
  const hit=(o,d)=>{const s=new Set();let best=dist;for(let t=0;t<=dist;t+=cs*.5){const L=G.get(k(Math.floor((o[0]+d[0]*t)/cs),Math.floor((o[1]+d[1]*t)/cs),Math.floor((o[2]+d[2]*t)/cs)));if(L)for(const i of L){if(s.has(i))continue;s.add(i);const[a,e1,e2]=A[i],h=V.cross(d,e2),q=V.dot(e1,h);if(Math.abs(q)<1e-9)continue;const f=1/q,w=V.sub(o,a),u=f*V.dot(w,h);if(u<0||u>1)continue;const g=V.cross(w,e1),b=f*V.dot(d,g);if(b<0||u+b>1)continue;const tt=f*V.dot(e2,g);if(tt>1e-4&&tt<best)best=tt}if(best<t)break}return best};
  for(const q of v){const up=Math.abs(q.n[1])<.9?[0,1,0]:[1,0,0],tx=V.norm(V.cross(up,q.n)),tz=V.cross(q.n,tx),o=V.add(q.p,V.mul(q.n,.006));let s=0;for(const d of D){const w=[0,1,2].map(i=>tx[i]*d[0]+q.n[i]*d[1]+tz[i]*d[2]);let t=hit(o,w);if(ground!==undefined&&w[1]<0){const g=(o[1]-ground)/-w[1];if(g<t)t=g}s+=t/dist}q.ao=Math.pow(s/N,1.15)}}

// ear clipping of a simple polygon given clockwise in (z,y); returns triangles facing +x
export function tri2(P){const n=P.length,I=[...Array(n).keys()],out=[];const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let g=0;while(I.length>3&&g++<999){let best=-1,bs=-1;for(let k=0;k<I.length;k++){const a=I[(k+I.length-1)%I.length],b=I[k],c=I[(k+1)%I.length];if(cr(P[a],P[b],P[c])>=-1e-12)continue;let ok=1;for(const q of I){if(q===a||q===b||q===c)continue;const p=P[q];if(cr(P[a],P[b],p)<=1e-12&&cr(P[b],P[c],p)<=1e-12&&cr(P[c],P[a],p)<=1e-12){ok=0;break}}if(!ok)continue;/* prefer fat ears */const l=Math.hypot(P[a][0]-P[c][0],P[a][1]-P[c][1]),s=-cr(P[a],P[b],P[c])/(l*l+1e-9);if(s>bs){bs=s;best=k}}if(best<0)break;const k=best;out.push([I[(k+I.length-1)%I.length],I[k],I[(k+1)%I.length]]);I.splice(k,1)}out.push([I[0],I[1],I[2]]);return out}
