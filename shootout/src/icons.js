const s=(d,o='')=>`<svg viewBox="0 0 24 24" fill="currentColor" ${o}>${d}</svg>`;
export const I={
 heart:s('<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"/>'),
 nade:s('<path d="M9 2h6v2.200l3.500 1.300 2 4-1.700.900-1.500-2.900-2.300-.800v.900c2.700 1.200 4.500 3.600 4.500 6.400 0 4.400-3.300 8-7.500 8s-7.500-3.600-7.500-8c0-2.800 1.800-5.200 4.500-6.400zm-3 11.300h12M6.300 17h11.400" /><path d="M5.200 13.200h13.600M6 17h12" stroke="#0007" stroke-width="1"/>'),
 dragon:s('<path d="M2 9.500C6 9 8.500 6.500 10 2.500c.700 2 .600 3.600 0 5 3-.200 5.500.700 7.400 2.600L22.500 12l-3 1.200c-.300 1.300-1.300 2.100-3 2.300l-1.500-1.300-2.600.200c-1.300 2.300-1 4.600.900 7-4-.600-6.800-2.700-8.200-6.400l-2.300.900.900-2.700-2.200-.300 1.900-1.700zm11.200.900a1 1 0 1 0 2 .3z" fill-rule="evenodd"/>'),
 skull:s('<path d="M12 1.800c5.500 0 9.300 3.700 9.300 8.700 0 3-1.400 5.400-3.600 6.900v3.200c0 .9-.6 1.500-1.500 1.500h-1.700v-2.600h-1.600v2.600h-1.800v-2.600H9.500v2.600H7.800c-.900 0-1.500-.6-1.500-1.500v-3.200c-2.200-1.500-3.600-3.900-3.600-6.900 0-5 3.800-8.700 9.300-8.700zM8.200 9.300a2.400 2.400 0 1 0 0 4.800 2.400 2.400 0 0 0 0-4.800zm7.600 0a2.400 2.400 0 1 0 0 4.800 2.400 2.400 0 0 0 0-4.800z" fill-rule="evenodd"/>'),
 aim:s('<path d="M11 1h2v3.100A8 8 0 0 1 19.900 11H23v2h-3.100A8 8 0 0 1 13 19.900V23h-2v-3.100A8 8 0 0 1 4.100 13H1v-2h3.100A8 8 0 0 1 11 4.100zm1 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 4.300a1.700 1.700 0 1 1 0 3.400 1.700 1.700 0 0 1 0-3.400z" fill-rule="evenodd"/>'),
 fire:s('<path d="M9 22V10.500C9 6.500 10.200 3.700 12 1.500c1.800 2.200 3 5 3 9V22zM8 18.500h8v1.700H8z"/>'),
 jump:s('<path d="M12 2l7.500 8.500h-4.700v5H9.200v-5H4.500zM5 18.500h14v2.700H5z"/>'),
 crouch:s('<path d="M12 22l-7.500-8.500h4.700v-5h5.600v5h4.700zM5 2.800h14v2.700H5z"/>'),
 rl:s('<path d="M12 3.500a8.500 8.500 0 1 1-8.300 10.300l2.700-.600A5.800 5.800 0 1 0 8 8l2.700 2.700H3V3l3 3a8.500 8.500 0 0 1 6-2.500z"/>'),
 swap:s('<path d="M7 3l1.900 1.900L6.800 7H18v2.800H6.800l2.100 2.100L7 13.800 1.700 8.400zm10 7.200l5.300 5.400-5.300 5.400-1.900-1.900 2.100-2.100H6v-2.800h11.200l-2.100-2.100z"/>'),
 off:s('<path d="M10.600 2.500h2.800v8.700h4.300L12 17.500l-5.700-6.300h4.300zM4 19h16v2.600H4z"/>'),
 next:s('<path d="M8 3.500l9 8.500-9 8.500V15l3.400-3L8 9z"/>'),
 fast:s('<path d="M12 2l7.500 7.500h-4.300L12 6.400 8.800 9.500H4.500zM12 9.200l7.500 7.500h-4.300L12 13.600l-3.200 3.100H4.500z"/>'),
 slow:s('<path d="M12 16.500L4.500 9h4.300l3.200 3.100L15.200 9h4.300z"/>'),
 mouse:'<svg viewBox="0 0 24 32"><rect x="5" y="5" width="14" height="22" rx="7" fill="#0008" stroke="#fff" stroke-width="2"/><path d="M12 9v5M1 16l2.500-3M1 16l2.500 3M23 16l-2.500-3M23 16l-2.500 3" stroke="#ffc83d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
 bike:s('<g fill="none" stroke="currentColor" stroke-width="2.100"><circle cx="5" cy="16.300" r="3.700"/><circle cx="19" cy="16.300" r="3.700"/></g><path d="M2.500 9.300h6.800l2.500-1.900h4L14.600 4.600h-2V2.700h3.500l4.900 11.800-1.900.8-2-4.700-3 5.600H9.300L7 11.800H3.400z"/>'),
 wing:s('<path d="M1.500 6.500C8 2 16.500 2.500 22.500 8.500c-2.600-.500-4.300-.200-5.700.900 1.500 1.200 2 2.700 1.700 4.700-1.700-1.700-3.500-2.200-5.500-1.600.700 1.900.400 3.700-1 5.500C10.500 12.500 7 8.500 1.500 6.500z"/>'),
 flame:s('<path d="M12.500 1.500c.600 4-4.800 6.400-6.700 10.300-2.200 4.700.700 10 6.200 10.700 5.600-.400 8.800-5.500 6.700-10.700-.700 1.500-1.600 2.300-2.800 2.500 1-4.700-.300-9.300-3.400-12.800zM12 13c2 2 3 3.700 2.300 5.700-.500 1.300-1.300 1.900-2.500 2-1.600-.200-2.700-1.400-2.600-3.200.200-1.800 1.700-2.700 2.800-4.500z" fill-rule="evenodd"/>'),
 gear:s('<path d="M10 1.500h4l.6 3 2 .9 2.600-1.700 2.800 2.800-1.700 2.600.9 2 3 .6v4l-3 .6-.9 2 1.700 2.600-2.800 2.800-2.600-1.700-2.600.9H10l-.6-3-2-.9-2.600 1.700L2 18.300l1.700-2.600-.9-2-1.800-.600V9.700l1.800-.6.9-2L2 4.500 4.800 1.700l2.600 1.700 2-.9zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" fill-rule="evenodd"/>'),
 full:s('<path d="M2 2h7v3H5v4H2zm13 0h7v7h-3V5h-4zM2 15h3v4h4v3H2zm17 0h3v7h-7v-3h4z"/>'),
 pause:s('<path d="M5 3h5v18H5zm9 0h5v18h-5z"/>'),
 back:s('<path d="M14.500 3L6 12l8.500 9 2.300-2.200L10.300 12l6.500-6.800z"/>'),
 lock:s('<path d="M6.500 10V7.500a5.500 5.500 0 0 1 11 0V10H19v11.500H5V10zm2.700 0h5.600V7.500a2.800 2.800 0 0 0-5.600 0z"/>'),
 // mouse with the left or the right button lit
 lmb:'<svg viewBox="0 0 24 32"><rect x="2" y="2" width="20" height="28" rx="10" fill="#0008" stroke="#fff" stroke-width="2"/><path d="M11 3.200v10H3.200V12A9 9 0 0 1 11 3.200z" fill="#ffc83d"/></svg>',
 rmb:'<svg viewBox="0 0 24 32"><rect x="2" y="2" width="20" height="28" rx="10" fill="#0008" stroke="#fff" stroke-width="2"/><path d="M13 3.200v10h7.800V12A9 9 0 0 0 13 3.200z" fill="#ffc83d"/></svg>'};
const cache={};
// the outline of a gun, taken from its own model: one picture for the lists, the feed and the cards
export function gunIcon(pk,k,color='#fff'){const id=k+color;if(cache[id])return cache[id];const w=300,h=k==='pistol'?190:110,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=color;let lo=[9,9],hi=[-9,-9];const L=[];for(const p of['','_b','_m']){if(k==='shotgun'&&p==='_m')continue;const g=pk.geo('g_'+k+p),P=g.attributes.position,s=g.userData.s/32767,ix=g.index.array,m=p==='_m'?pk.h.info[k].mag:[0,0,0];for(let i=0;i<ix.length;i+=3){const t=[];for(let j=0;j<3;j++){const q=ix[i+j]*4,z=P.array[q+2]*s+m[2],y=P.array[q+1]*s+m[1];t.push(z,y);lo=[Math.min(lo[0],z),Math.min(lo[1],y)];hi=[Math.max(hi[0],z),Math.max(hi[1],y)]}L.push(t)}}
  const S=Math.min((w-8)/(hi[0]-lo[0]),(h-8)/(hi[1]-lo[1])),X=z=>w/2+(z-(lo[0]+hi[0])/2)*S,Y=y=>h/2-(y-(lo[1]+hi[1])/2)*S;for(const t of L){const a=(t[2]-t[0])*(t[5]-t[1])-(t[4]-t[0])*(t[3]-t[1]);if(Math.abs(a)<1e-8)continue;x.beginPath();x.moveTo(X(t[0]),Y(t[1]));x.lineTo(X(t[2]),Y(t[3]));x.lineTo(X(t[4]),Y(t[5]));x.closePath();x.fill()}
  return cache[id]=c.toDataURL()}
