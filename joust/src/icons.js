const s=(d,o='')=>`<svg viewBox="0 0 24 24" fill="currentColor" ${o}>${d}</svg>`;
export const I={
 lance:s('<path d="M21.800 2.200l-1.100 4.200L9.600 17.500l-1.800-.300-3.700 4.300-1.600-1.600 4.300-3.700-.300-1.800L17.600 3.300zM5.800 11.700l1.500-1.500 6.500 6.500-1.500 1.500z"/>'),
 shield:s('<path d="M12 1.800c2.900 1.600 5.700 2.400 8.700 2.500.400 8.100-2.300 14.300-8.700 17.900C5.600 18.600 2.900 12.400 3.300 4.300 6.300 4.200 9.100 3.400 12 1.800zm0 3v14.200c4-2.700 5.900-6.800 6-12.200-2.100-.200-4.100-.900-6-2z" fill-rule="evenodd"/>'),
 jump:s('<path d="M12 2l7.500 8.500h-4.700v5H9.200v-5H4.500zM5 18.500h14v2.700H5z"/>'),
 saddle:s('<path d="M7.200 2.200L3.600 3.600C2 7.200 1.600 11 3 14.600c1.600 4.300 5 7 9 7s7.400-2.700 9-7c1.400-3.600 1-7.400-.600-11l-3.600-1.400-1.300 3 1.700.900c.900 2.400 1 4.700.200 7-.900 2.700-2.900 4.400-5.400 4.400s-4.500-1.700-5.400-4.400c-.800-2.300-.700-4.600.200-7l1.700-.900zM4.200 7.600h1.600v1.800H4.200zm.100 4.300h1.700v1.800H4.300zm2.200 4h1.800v1.800H6.500zm11.700-8.300h1.600v1.800h-1.600zm-.200 4.300h1.700v1.800H18zm-2.300 4h1.800v1.800h-1.800z" fill-rule="evenodd"/>'),
 crown:s('<path d="M2 6.500l5 4.300L12 3l5 7.800 5-4.300-2 12H4zM4 20h16v2H4z"/>'),
 star:s('<path d="M12 1.800l3.100 6.700 7.200.900-5.300 5 1.400 7.200L12 18l-6.400 3.600L7 14.400l-5.300-5 7.200-.900z"/>'),
 eye:s('<path d="M12 5c4.800 0 8.500 2.700 10.800 7C20.500 16.300 16.800 19 12 19S3.500 16.300 1.200 12C3.500 7.700 7.200 5 12 5zm0 2.600a4.400 4.400 0 1 0 0 8.800 4.400 4.400 0 0 0 0-8.800zm0 2.200a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400z" fill-rule="evenodd"/>'),
 next:s('<path d="M8 3.500l9 8.500-9 8.500V15l3.400-3L8 9z"/>'),
 mouse:'<svg viewBox="0 0 24 32"><rect x="5" y="5" width="14" height="22" rx="7" fill="#0008" stroke="#fff" stroke-width="2"/><path d="M12 9v5M1 16l2.500-3M1 16l2.500 3M23 16l-2.500-3M23 16l-2.500 3" stroke="#ffc83d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 stick:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="currentColor"/><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
 full:s('<path d="M2 2h7v3H5v4H2zm13 0h7v7h-3V5h-4zM2 15h3v4h4v3H2zm17 0h3v7h-7v-3h4z"/>'),
 pause:s('<path d="M5 3h5v18H5zm9 0h5v18h-5z"/>'),
 back:s('<path d="M14.500 3L6 12l8.500 9 2.300-2.200L10.300 12l6.500-6.800z"/>'),
 lock:s('<path d="M6.500 10V7.500a5.500 5.500 0 0 1 11 0V10H19v11.500H5V10zm2.700 0h5.600V7.500a2.800 2.800 0 0 0-5.600 0z"/>'),
 lmb:'<svg viewBox="0 0 24 32"><rect x="2" y="2" width="20" height="28" rx="10" fill="#0008" stroke="#fff" stroke-width="2"/><path d="M11 3.200v10H3.200V12A9 9 0 0 1 11 3.200z" fill="#ffc83d"/></svg>',
 rmb:'<svg viewBox="0 0 24 32"><rect x="2" y="2" width="20" height="28" rx="10" fill="#0008" stroke="#fff" stroke-width="2"/><path d="M13 3.200v10h7.800V12A9 9 0 0 0 13 3.200z" fill="#ffc83d"/></svg>'};
const cache={};
// the outline of a beast, a lance or a helmet, taken from its own model: for buttons and prizes
export function shape(pk,k,o={}){const id=k+(o.c||'')+(o.w||0);if(cache[id])return cache[id];const g=pk.geo(k),P=g.attributes.position,C=g.attributes.aC,E=g.attributes.aE,G2=g.attributes.aB,s=g.userData.s/32767,ix=g.index.array,w=o.w||220,h=o.h||170,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),a=o.a??.95,ca=Math.cos(a),sa=Math.sin(a);const V=i=>{const q=i*4,X=P.array[q]*s,Y=P.array[q+1]*s,Z=P.array[q+2]*s;return o.lance?[Z*.90-Y*.42,-(Y*.9+Z*.42+X*.5),X]:[X*ca-Z*sa,-Y+(X*sa+Z*ca)*.16,X*sa+Z*ca]};
  let lo=[9,9],hi=[-9,-9];const T=[];for(let i=0;i<ix.length;i+=3){const A=V(ix[i]),B=V(ix[i+1]),D=V(ix[i+2]);if(o.top!==undefined&&Math.max(A[1],B[1],D[1])>-o.top)continue;if(o.head&&!(pk.h&&G2.array[ix[i]*4]===3))continue;if(o.lance&&Math.min(A[0],B[0],D[0])<1.35)continue;for(const p of[A,B,D])for(const j of[0,1]){lo[j]=Math.min(lo[j],p[j]);hi[j]=Math.max(hi[j],p[j])}T.push([A,B,D,ix[i],A[2]+B[2]+D[2]])}T.sort((p,q)=>p[4]-q[4]);
  const S=Math.min((w-10)/(hi[0]-lo[0]),(h-10)/(hi[1]-lo[1])),X=p=>w/2+(p[0]-(lo[0]+hi[0])/2)*S,Y=p=>h/2+(p[1]-(lo[1]+hi[1])/2)*S;for(const[A,B,D,i]of T){const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1,li=.55+.55*Math.max(0,(nx*.35-ny*.75+nz*.55)/l*(nz<0?-1:1));const q=i*4,e=E.array[q+2],tm=e>200,t=o.c&&e>60&&!tm?o.c.map(v=>Math.min(1.25,Math.pow(v,1/2.2)*1.3)):tm&&o.t?o.t:[1,1,1];x.fillStyle=`rgb(${[0,1,2].map(j=>Math.min(255,C.array[q+j]*t[j]*li*1.12)|0)})`;x.strokeStyle=x.fillStyle;x.lineWidth=.7;x.beginPath();x.moveTo(X(A),Y(A));x.lineTo(X(B),Y(B));x.lineTo(X(D),Y(D));x.closePath();x.fill();x.stroke()}
  return cache[id]=c.toDataURL()}
