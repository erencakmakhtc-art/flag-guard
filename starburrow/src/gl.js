// WebGL2 drawing: one sprite batch, one planet shader, one sky shader.
export let gl=null;
export const view={w:0,h:0,dpr:1,cx:0,cy:0,z:1};          // css size, pixel ratio, camera centre, css pixels per world unit
const MAXQ=5000;let prog={},vb,ib,vao,qn=0,F,U,atlasTex=null,noiseTex=null,skyVao,plVao,plVb;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
function mk(v,f,attrs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'#version 300 es\n'+v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;\n'+f));attrs.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}}
export function tex(src,{mip=false,wrap=false,w,h,fmt}={}){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!fmt);
  if(fmt){gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w,h,0,gl.RED,gl.UNSIGNED_BYTE,src)}else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  const c=wrap?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,c);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,c);return t}
export const freeTex=t=>t&&gl.deleteTexture(t);
export function subMask(t,data,W,x,y,w,h){gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_ROW_LENGTH,W);gl.pixelStorei(gl.UNPACK_SKIP_PIXELS,x);gl.pixelStorei(gl.UNPACK_SKIP_ROWS,y);
  gl.texSubImage2D(gl.TEXTURE_2D,0,x,y,w,h,gl.RED,gl.UNSIGNED_BYTE,data);gl.pixelStorei(gl.UNPACK_ROW_LENGTH,0);gl.pixelStorei(gl.UNPACK_SKIP_PIXELS,0);gl.pixelStorei(gl.UNPACK_SKIP_ROWS,0)}
// tiling noise: r soft clouds, g fine grain, b distance to cell edges (cracks), a coarse blobs
function noise(){const N=256,d=new Uint8Array(N*N*4);let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  const grid=k=>{const g=new Float32Array(k*k);for(let i=0;i<k*k;i++)g[i]=rnd();return(x,y)=>{const fx=x*k/N,fy=y*k/N,ix=fx|0,iy=fy|0,u=fx-ix,v=fy-iy,a=u*u*(3-2*u),b=v*v*(3-2*v),x1=(ix+1)%k,y1=(iy+1)%k;return(g[iy*k+ix]*(1-a)+g[iy*k+x1]*a)*(1-b)+(g[y1*k+ix]*(1-a)+g[y1*k+x1]*a)*b}};
  const a=grid(4),b=grid(8),c=grid(16),e=grid(32),f=grid(64),h=grid(128),K=7,pt=[];for(let i=0;i<K*K;i++)pt.push([(i%K+.15+rnd()*.7)*N/K,((i/K|0)+.15+rnd()*.7)*N/K]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4;let d1=1e9,d2=1e9;const gx=x*K/N|0,gy=y*K/N|0;
    for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const P=pt[((gy+q+K)%K)*K+(gx+p+K)%K];let dx=Math.abs(P[0]-x),dy=Math.abs(P[1]-y);if(dx>N/2)dx=N-dx;if(dy>N/2)dy=N-dy;const r=Math.hypot(dx,dy);if(r<d1){d2=d1;d1=r}else if(r<d2)d2=r}
    d[i]=255*(a(x,y)*.45+b(x,y)*.3+c(x,y)*.17+e(x,y)*.08);d[i+1]=255*(e(x,y)*.35+f(x,y)*.4+h(x,y)*.25);d[i+2]=Math.min(255,(d2-d1)*14);d[i+3]=255*(b(x,y)*.6+c(x,y)*.4)}
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);return t}

export function initGL(cv){gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.SB_SHOT});if(!gl)return false;build();return true}
export function build(){qn=0;
  prog.spr=mk(`in vec2 p;in vec2 t;in vec4 c;uniform vec4 V;out vec2 T;out vec4 C;void main(){T=t;C=c;gl_Position=vec4((p-V.xy)*V.zw,0.,1.);}`,`in vec2 T;in vec4 C;uniform sampler2D S;out vec4 o;void main(){o=texture(S,T)*C;}`,['p','t','c']);
  prog.sky=mk(`in vec2 p;out vec2 T;void main(){T=p;gl_Position=vec4(p,0.,1.);}`,`in vec2 T;uniform sampler2D N;uniform vec4 V;uniform vec3 A,B,D;uniform float t;out vec4 o;void main(){vec2 q=T*V.xy+V.zw;float a=texture(N,q*.30+t*.002).r,b=texture(N,q*.62-t*.003+a*.25).r;float m=smoothstep(.38,.85,a*.6+b*.5);vec3 c=mix(A,B,clamp(T.y*.5+.5+(a-.5)*.6,0.,1.));c+=D*m*m*.9;c*=1.-.28*dot(T,T)*.5;c+=(texture(N,gl_FragCoord.xy/256.).g-.5)*.012;o=vec4(c,1.);}`,['p']);
  prog.pl=mk(`in vec2 p;in vec2 s;uniform vec4 V;uniform float E;out vec2 T;out vec2 W;void main(){T=s/(2.*E)+.5;W=s;gl_Position=vec4((p-V.xy)*V.zw,0.,1.);}`,`
in vec2 T;in vec2 W;uniform sampler2D A,M,N;uniform float E,t,crk,R,cr,heat,edge,a0;uniform vec2 ship,sun;uniform vec3 deep,glow,lamp;out vec4 o;
void main(){vec4 al=texture(A,T);if(al.a<.01)discard;vec3 al3=al.rgb/al.a;vec4 n=texture(N,W/250.),n2=texture(N,W/84.);float r=length(W);
 float m0=texture(M,T).r;float m=m0+(n2.r-.5)*.26*(1.-abs(m0-.5)*2.);float aa=clamp(fwidth(m),.015,.25);
 float solid=smoothstep(.5-aa,.5+aa,m);float e=6./E;
 vec2 g=vec2(texture(M,T+vec2(e,0.)).r-texture(M,T-vec2(e,0.)).r,texture(M,T+vec2(0.,e)).r-texture(M,T-vec2(0.,e)).r);float gn=length(g);vec2 nn=gn>.01?-g/gn:vec2(0.);
 float lit=dot(nn,normalize(vec2(-.5,-.85)));
 float depth=1.-clamp(r/R,0.,1.);
 vec3 gr=al3*(.90+.40*n2.g);
 float rim=(1.-smoothstep(.5,.80,m))*step(.02,gn);
 gr=mix(gr,gr*(1.+.75*max(lit,0.))+.10*max(lit,0.),rim);gr*=1.-.35*rim*max(-lit,0.);
 float sh=smoothstep(.35,.8,texture(M,T+vec2(-9.,-15.)/(2.*E)).r);
 vec3 bk=mix(al3*.36,deep,.42)*(.82+.36*n.r);bk*=1.-.45*sh;
 float ol=smoothstep(.30,.42,m)*(1.-solid);bk=mix(bk,deep*.35,ol*.92);
 vec3 c=mix(bk,gr,solid);
 float ds=length(W-ship);float L=exp(-ds*ds/46000.);
 float amb=mix(1.02,.60,smoothstep(.05,.85,depth));
 c*=amb+(1.12-amb*.7)*L*lamp;c+=lamp*L*.05*(1.-solid);
 float cd=r-cr;float cg=exp(-max(cd,0.)/(90.+crk*160.));c+=glow*cg*(.30+.55*crk)*(1.-.35*solid);
 if(crk>.001){float zone=1.-smoothstep(cr+crk*R*.35,cr+crk*R*1.05+20.,r+(n.r-.5)*220.);float brk=smoothstep(.40,.60,texture(N,W/170.+.37).a+crk*.22);float ln=1.-smoothstep(.0,.05+.13*crk,texture(N,W/420.+(n2.rg-.5)*.05).b);
 c+=(glow*1.35+.12)*ln*brk*zone*min(.25+crk,1.15)*(.75+.25*sin(t*7.+n.r*20.));}
 float s2=dot(W/max(r,1.),sun);c*=mix(1.,.80+.30*s2,smoothstep(.55,1.,r/R)*(1.-heat));
 c=mix(c,vec3(1.,.95,.8)*1.2,heat);
 o=vec4(c*al.a,al.a)*a0;}`,['p','s']);
  noiseTex=noise();
  vao=gl.createVertexArray();gl.bindVertexArray(vao);vb=gl.createBuffer();F=new Float32Array(MAXQ*20);U=new Uint32Array(F.buffer);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,F.byteLength,gl.DYNAMIC_DRAW);
  ib=gl.createBuffer();const I=new Uint16Array(MAXQ*6);for(let i=0;i<MAXQ;i++){const k=i*6,v=i*4;I[k]=v;I[k+1]=v+1;I[k+2]=v+2;I[k+3]=v;I[k+4]=v+2;I[k+5]=v+3}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,8);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,20,16);
  skyVao=gl.createVertexArray();gl.bindVertexArray(skyVao);const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  plVao=gl.createVertexArray();gl.bindVertexArray(plVao);plVb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,plVb);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,16,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,16,8);
  gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
export function setAtlas(cv){freeTex(atlasTex);atlasTex=tex(cv,{mip:true})}
export function resize(cv,dpr){view.w=innerWidth;view.h=innerHeight;view.dpr=dpr;const w=Math.max(1,Math.round(view.w*dpr)),h=Math.max(1,Math.round(view.h*dpr));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h)}
const V=()=>[view.cx,view.cy,2*view.z/view.w,-2*view.z/view.h];
export function sky(p,t){gl.useProgram(prog.sky.p);const u=prog.sky.u,a=view.w/view.h;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,noiseTex);gl.uniform1i(u.N,0);gl.uniform4f(u.V,a,-1,view.cx*.00022,view.cy*.00022);gl.uniform3fv(u.A,p.a);gl.uniform3fv(u.B,p.b);gl.uniform3fv(u.D,p.d);gl.uniform1f(u.t,t);gl.disable(gl.BLEND);gl.bindVertexArray(skyVao);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.BLEND)}
export function planet(P,o,verts){flush();gl.useProgram(prog.pl.p);const u=prog.pl.u;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,P.alb);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,P.maskTex);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,noiseTex);gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(u.A,0);gl.uniform1i(u.M,1);gl.uniform1i(u.N,2);gl.uniform4fv(u.V,V());gl.uniform1f(u.E,P.E);gl.uniform1f(u.R,P.R);gl.uniform1f(u.cr,o.cr);gl.uniform1f(u.t,o.t);gl.uniform1f(u.crk,o.crack);gl.uniform1f(u.heat,o.heat||0);gl.uniform1f(u.a0,o.a??1);gl.uniform2f(u.ship,o.x,o.y);gl.uniform2f(u.sun,-.5,-.86);gl.uniform3fv(u.deep,P.pal.deep);gl.uniform3fv(u.glow,P.pal.glow);gl.uniform3fv(u.lamp,P.pal.lamp);
  const E=P.E;if(!verts)verts=new Float32Array([-E,-E,-E,-E,E,-E,E,-E,E,E,E,E,-E,-E,-E,-E,E,E,E,E,-E,E,-E,E]);gl.bindVertexArray(plVao);gl.bindBuffer(gl.ARRAY_BUFFER,plVb);gl.bufferData(gl.ARRAY_BUFFER,verts,gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,verts.length/4)}
// sprite: s={u0,v0,u1,v1,w,h}; add 1 = light, 0 = paint
export function spr(s,x,y,rot=0,sx=1,sy=sx,r=1,g=1,b=1,a=1,add=0){if(a<=.003||!s)return;if(qn>=MAXQ)flush();const c=Math.cos(rot),n=Math.sin(rot);if(s.oy){x+=n*s.oy*sy;y-=c*s.oy*sy}const hw=s.w*sx*.5,hh=s.h*sy*.5,ax=c*hw,ay=n*hw,bx=-n*hh,by=c*hh;let k=qn*20;
  const A=a>1?1:a,q=v=>v<=0?0:v>=1?255:v*255|0,col=(q(A*(1-add))<<24|q(b*A)<<16|q(g*A)<<8|q(r*A))>>>0;
  F[k]=x-ax-bx;F[k+1]=y-ay-by;F[k+2]=s.u0;F[k+3]=s.v0;U[k+4]=col;k+=5;F[k]=x+ax-bx;F[k+1]=y+ay-by;F[k+2]=s.u1;F[k+3]=s.v0;U[k+4]=col;k+=5;F[k]=x+ax+bx;F[k+1]=y+ay+by;F[k+2]=s.u1;F[k+3]=s.v1;U[k+4]=col;k+=5;F[k]=x-ax+bx;F[k+1]=y-ay+by;F[k+2]=s.u0;F[k+3]=s.v1;U[k+4]=col;qn++}
export function flush(){if(!qn)return;gl.useProgram(prog.spr.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,atlasTex);gl.uniform1i(prog.spr.u.S,0);gl.uniform4fv(prog.spr.u.V,V());gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,F,0,qn*20);gl.drawElements(gl.TRIANGLES,qn*6,gl.UNSIGNED_SHORT,0);qn=0}
