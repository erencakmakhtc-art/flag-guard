// Shared look: soft wrapped sunlight, sky bounce, rim light, distance haze, terrain self-shade. Everything in the world goes through here.
import * as T from 'three';
export const U={uTime:{value:0},uSun:{value:new T.Vector3(.5,.7,.3)},uSunC:{value:new T.Color(1,1,1)},uFogC:{value:new T.Color(.7,.85,1)},uFogS:{value:new T.Color(1,.9,.7)},uFogD:{value:.00058},
 uHz:{value:null},uHM:{value:null},uNM:{value:null},uSz:{value:2400},uWind:{value:1},uHero:{value:new T.Vector3()},uRim:{value:new T.Color(1,1,1)},uNight:{value:0},uStorm:{value:new T.Vector4(-960,60,190,0)},uHzOn:{value:0}};
const C=T.ShaderChunk;
C.fog_pars_vertex=`varying vec3 vWP;`;
C.fog_vertex=`{ vec4 wp_=vec4(transformed,1.0);
#ifdef USE_INSTANCING
 wp_=instanceMatrix*wp_;
#endif
 vWP=(modelMatrix*wp_).xyz; }`;
export const FOG=`uniform vec3 uFogC,uFogS,uSun,uSunC;uniform float uFogD,uTime,uNight;uniform vec4 uStorm;
vec3 haze(vec3 c,vec3 wp){ vec3 v=wp-cameraPosition; float d=length(v); vec3 r=v/max(d,.001);
 float hm=exp(-max(0.,min(wp.y,cameraPosition.y))*.0035); float f=1.-exp(-pow(d*uFogD*mix(.75,1.15,hm),1.55));
 float s=pow(max(0.,dot(r,uSun)),6.); vec3 fc=mix(uFogC,uFogS,s*.75);
 float sd=distance(wp.xz,uStorm.xy); float sk=uStorm.w*smoothstep(uStorm.z*1.5,uStorm.z*.6,sd)*.55; c=mix(c,c*vec3(.45,.5,.62),sk);
 return mix(c,fc,clamp(f,0.,1.)); }`;
C.fog_pars_fragment=`varying vec3 vWP;\n`+FOG+`
uniform sampler2D uHz;uniform float uSz,uHzOn;
float terrShade(vec3 wp){ if(uHzOn<.5) return 1.; vec2 uv=wp.xz/uSz+.5; vec4 h=texture2D(uHz,uv); float ht=h.b*255.+h.a*0.; float a=(uSun.x>0.?h.r:h.g)*1.4; float el=atan(uSun.y,length(uSun.xz));
 float lift=clamp((wp.y-(h.b*320.-20.))/90.,0.,1.); a*=1.-lift; return smoothstep(a-.09,a+.05,el);}`;
C.opaque_fragment=C.opaque_fragment+`\n gl_FragColor.rgb=haze(gl_FragColor.rgb,vWP);\n`;
C.fog_fragment='';
C.lights_fragment_begin=C.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[\s\S]*?: 1\.0;\s*#endif)/,`$1\n directLight.color*=terrShade(vWP);`);
if(!/terrShade/.test(C.lights_fragment_begin))console.warn('terrShade not hooked');
C.lights_lambert_pars_fragment=C.lights_lambert_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );',
 `float rl_=dot(geometryNormal,directLight.direction); float dotNL=smoothstep(-.18,1.05,rl_)*1.12;`)
 .replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
 `reflectedLight.directDiffuse += irradiance*BRDF_Lambert(material.diffuseColor);
 float rm_=pow(1.-saturate(dot(geometryNormal,geometryViewDir)),3.); reflectedLight.directDiffuse+=directLight.color*rm_*(.10+.5*pow(saturate(dot(-geometryViewDir,directLight.direction)),2.))*(material.diffuseColor*.6+.12)*RIMK;`);
C.tonemapping_pars_fragment=C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 CustomToneMapping(vec3 c){ return grade(c*toneMappingExposure); }`)
 .replace('uniform float toneMappingExposure;',`uniform float toneMappingExposure;
vec3 grade(vec3 c){ c=max(c,0.); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.12); c=max(c,0.); vec3 x=c*(1.+c*.12)/(1.+c*.62); return clamp(x*1.18,0.,1.); }`);
if(!/grade\(/.test(C.tonemapping_pars_fragment))console.warn('grade not hooked');
export const VC=`attribute vec4 acol; varying vec4 vC;`;
// hook a Lambert material: vp/vb = vertex pars / body (after begin_vertex), fp/fb = fragment pars / body (edits diffuseColor), fe = emissive edits, un = uniforms
export function mat({p={},vp='',vn='',vb='',fp='',fb='',fn='',fe='',un={},rim=1,key='',vc=true,wp=''}={}){
 const m=new T.MeshLambertMaterial(p);m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,un);
  s.vertexShader=(vc?VC:'')+`\nuniform float uTime,uWind;uniform vec3 uHero;\n`+vp+'\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n'+vn).replace('#include <begin_vertex>',`#include <begin_vertex>\n${vc?'vC=vec4(pow(acol.rgb,vec3(2.2)),acol.a);':''}\n`+vb);
  s.fragmentShader=s.fragmentShader.replace('#include <lights_lambert_pars_fragment>',`#define RIMK ${rim.toFixed(2)}\n#include <lights_lambert_pars_fragment>`).replace('#include <fog_pars_fragment>','#include <fog_pars_fragment>\n'+(vc?'varying vec4 vC;\n':'')+fp)
   .replace('#include <color_fragment>',`${vc?'diffuseColor.rgb*=vC.rgb;float ao_=vC.a;':'float ao_=1.;'}\n`+fb)
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+fn).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+fe)
   .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=ao_;reflectedLight.directDiffuse*=mix(1.,ao_,.45);');
 };m.customProgramCacheKey=()=>key+rim+vp+vb+vn+fp+fb+fn+fe+vc;return m}
