import * as T from 'three';import {U,COM,S,HN,CELL,land} from './core.js';import {clamp,hyp} from './lib.js';
const G=32;
export class Terrain{
  constructor(scene){const g=new T.InstancedBufferGeometry(),p=[],ix=[];for(let j=0;j<=G;j++)for(let i=0;i<=G;i++)p.push(i/G,0,j/G);for(let j=0;j<G;j++)for(let i=0;i<G;i++){const a=j*(G+1)+i;(i+j)&1?ix.push(a,a+G+1,a+1,a+1,a+G+1,a+G+2):ix.push(a,a+G+1,a+G+2,a,a+G+2,a+1)}
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);this.a=new T.InstancedBufferAttribute(new Float32Array(1400*3),3).setUsage(T.DynamicDrawUsage);g.setAttribute('i',this.a);g.instanceCount=0;this.g=g;this.k=1.9;this.uk={value:1.9};
    this.mat=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,uk:this.uk},vertexShader:COM+`in vec3 i;uniform float uk;out vec3 w;void main(){vec2 p=i.xy+position.xz*i.z;float d=distance(vec3(p.x,hg(p),p.y),uCam);float m=clamp((d/(i.z*uk*2.)-.72)/.24,0.,1.);vec2 f=fract(position.xz*${G/2}.)*${(2/G).toFixed(5)};p-=f*i.z*m;w=vec3(p.x,hg(p),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
      fragmentShader:COM+`in vec3 w;out vec4 o;uniform sampler2DArray tDet;uniform vec4 uSh[6],uSd[6];
vec3 lin(vec3 c){return c*c*(c*.305+.682)+c*.0125;}
void main(){vec2 uv=muv(w.xz);vec3 nm=texture(tNrm,uv).rgb;vec3 al=lin(texture(tAlb,uv).rgb);vec3 ct=texture(tCtl,uv).rgb;vec3 n;n.xz=nm.xy*2.-1.;n.y=sqrt(max(1.-dot(n.xz,n.xz),.02));float ds=length(uCam-w);
 float st=smoothstep(.86,.62,n.y),sn=ct.b,sun=nm.b;
 // close ground: four layers of baked relief
 float nr=1.-smoothstep(500.,1500.,ds);vec3 D=vec3(0.,0.,.5);
 #ifndef LOW
 vec3 an=abs(n);vec2 qs=an.x>an.z?w.zy:w.xy;float far=smoothstep(60.,420.,ds);
 vec3 rk=mix(texture(tDet,vec3(qs*.062,0.)).rgb,texture(tDet,vec3(qs*.0135,0.)).rgb,.35+.5*far);
 vec3 gr=mix(texture(tDet,vec3(w.xz*.14,mix(1.,3.,step(.5,1.-ct.g)))).rgb,texture(tDet,vec3(w.xz*.023,1.)).rgb,.3+.6*far);
 vec3 sw=texture(tDet,vec3(w.xz*.028,2.)).rgb;D=mix(mix(gr,rk,st),sw,sn*(1.-st*.6));
 vec2 dn=(D.xy*2.-1.)*mix(mix(.75,1.25,st),.6,sn);if(st>.01){vec3 t=an.x>an.z?vec3(0.,dn.y,dn.x):vec3(dn.x,dn.y,0.);n=normalize(n+mix(vec3(dn.x,0.,dn.y),t,st)*(.30+.70*nr));}else n=normalize(n+vec3(dn.x,0.,dn.y)*(.2+.8*nr));
 al*=mix(1.,.55+.95*D.z,.45+.4*nr);
 #else
 D=texture(tDet,vec3(w.xz*.05,st>.5?0.:1.)).rgb;n=normalize(n+vec3(D.x*2.-1.,0.,D.y*2.-1.)*.6*nr);al*=.6+.85*D.z;
 #endif
 // forest seen from afar: round crowns
 float fo=ct.g*smoothstep(300.,900.,ds)*(1.-st);if(fo>.02){float a=texture(tN,w.xz*.021).b,b=texture(tN,(w.xz+uSun.xz*5.)*.021).b;al=mix(al,al*(.55+1.1*a),fo);n=normalize(n+vec3(0.,0.,0.)+uSun*(a-b)*fo*3.);}
 float sh=sun*cloudSh(w);for(int k=0;k<6;k++){vec4 q=uSh[k];if(q.w>0.){vec2 r=w.xz-q.xy;float s=q.z;if(dot(r,r)<s*s*110.){vec2 f=uSd[k].xy;vec2 e=vec2(dot(r,vec2(f.y,-f.x)),dot(r,f))/s;float b=max(abs(e.x)*2.4,abs(e.y+3.)*.21);float wg=abs(e.x)*.19+abs(e.y+1.8-abs(e.x)*.12)*.55*(.7+abs(e.x)*.12);sh*=1.-q.w*(1.-smoothstep(.8,1.12,min(b,wg)));}}}
 float nl=max(dot(n,uSun),0.);float ao=ct.r;vec3 L=uSunC*nl*sh+uAmb*(.55+.45*n.y)*ao+uBnc*(1.-n.y*.5)*ao*(.4+.6*sun);
 vec3 V=normalize(uCam-w);float wet=smoothstep(3.,.2,w.y);vec3 c=al*L;c+=al*fireL(w,n);
 float sp=pow(max(dot(n,normalize(uSun+V)),0.),mix(18.,60.,wet+sn))*(sn*.35+wet*.6+.03*(1.-ct.g));c+=uSunC*sp*sh*.35;
 if(sn>.1)c+=uAmb*sn*.10*ao;
 // embers in the throat of the black mountain
 float vr=length(w.xz);if(vr<420.){float cr=texture(tN,w.xz*.016).b*.6+texture(tN,w.xz*.045).b*.4;float k=smoothstep(.17,.03,cr)*smoothstep(330.,120.,vr+uDark*-160.);c+=vec3(5.,1.0,.12)*k*(.55+.45*sin(uT*.8+vr*.05))*(1.+uDark);c+=al*vec3(3.4,.8,.12)*smoothstep(170.,70.,vr)*smoothstep(520.,240.,w.y)*1.6;}
 c=air(c,w);o=vec4(c,1.);}`});
    this.m=new T.Mesh(g,this.mat);this.m.frustumCulled=false;scene.add(this.m);
    // highest and lowest ground of every tile, for culling
    this.mm=[];let n=64,A=new Float32Array(n*n*2);const st=HN/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){let a=1e9,b=-1e9;for(let y=0;y<=st;y+=2)for(let x=0;x<=st;x+=2){const h=land.H[Math.min(HN-1,j*st+y)*HN+Math.min(HN-1,i*st+x)];if(h<a)a=h;if(h>b)b=h}A[(j*n+i)*2]=a-4;A[(j*n+i)*2+1]=b+4}this.mm.unshift(A);while(n>1){const m=n>>1,B=new Float32Array(m*m*2);for(let j=0;j<m;j++)for(let i=0;i<m;i++){let a=1e9,b=-1e9;for(const[y,x]of[[0,0],[0,1],[1,0],[1,1]]){const k=((j*2+y)*n+i*2+x)*2;a=Math.min(a,A[k]);b=Math.max(b,A[k+1])}B[(j*m+i)*2]=a;B[(j*m+i)*2+1]=b}this.mm.unshift(B);A=B;n=m}
    this.fr=new T.Frustum;this.pm=new T.Matrix4;this.bx=new T.Box3}
  low(v){const m=this.mat;if(!!m.defines?.LOW!==v){m.defines=v?{LOW:1}:{};m.needsUpdate=true}this.uk.value=this.k=v?1.15:1.9}
  update(cam){this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));let n=0;const A=this.a.array,c=cam.position,k=this.k;const go=(l,i,j)=>{const N=1<<l,s=S/N,x=i*s-S/2,z=j*s-S/2,q=this.mm[l],a=(j*N+i)*2;this.bx.min.set(x,q[a],z);this.bx.max.set(x+s,q[a+1],z+s);if(!this.fr.intersectsBox(this.bx))return;const dx=Math.max(x-c.x,0,c.x-x-s),dy=Math.max(q[a]-c.y,0,c.y-q[a+1]),dz=Math.max(z-c.z,0,c.z-z-s);if(l<6&&hyp(dx,dy,dz)<s*k){for(let y=0;y<2;y++)for(let e=0;e<2;e++)go(l+1,i*2+e,j*2+y);return}if(n<1400){A[n*3]=x;A[n*3+1]=z;A[n*3+2]=s;n++}};go(0,0,0);this.g.instanceCount=n;this.a.clearUpdateRanges();this.a.addUpdateRange(0,n*3);this.a.needsUpdate=true;this.n=n}}
