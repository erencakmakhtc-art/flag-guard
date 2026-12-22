// One tiling noise picture used everywhere: r soft clouds, g cracks/veins, b fibres, a grain. Drawn by the card at start.
import * as T from 'three';
export function makeDetail(r,n=512){const rt=new T.WebGLRenderTarget(n,n,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,depthBuffer:false});rt.texture.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());
 const m=new T.ShaderMaterial({vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`precision highp float;varying vec2 v;
vec2 h(vec2 p,float P){p=mod(p,P);vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float gn(vec2 p,float P){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
#define G(o) dot(h(i+o,P)*2.-1.,f-o)
return mix(mix(G(vec2(0,0)),G(vec2(1,0)),u.x),mix(G(vec2(0,1)),G(vec2(1,1)),u.x),u.y);}
float fb(vec2 p,float P){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*gn(p,P);p*=2.;P*=2.;a*=.52;}return s;}
float vo(vec2 p,float P){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);float d=length(g+h(i+g,P)-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void main(){float c=clamp(fb(v*4.,4.)*.95+.5,0.,1.);vec2 w=vec2(fb(v*8.+3.,8.),fb(v*8.+7.,8.));float a=1.-abs(fb(v*8.+0.,8.)*2.6);a=clamp(a,0.,1.);float k=1.-smoothstep(0.,.13,vo(v*8.+w*1.2,8.));float k2=1.-smoothstep(0.,.16,vo(v*22.+w*2.,22.));float g=clamp(a*a*a*.55+k*.5+k2*.18,0.,1.);
 float f=clamp(gn(v*vec2(96.,48.)+w*3.,96.)*.7+gn(v*vec2(192.,96.)+w*5.,192.)*.5+.5,0.,1.);float n=clamp(gn(v*128.,128.)*.8+gn(v*64.,64.)*.5+.5,0.,1.);gl_FragColor=vec4(c,g,f,n);}`,depthTest:false});
 const s=new T.Scene,q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);r.setRenderTarget(rt);r.render(s,new T.Camera);r.setRenderTarget(null);m.dispose();return rt.texture}
