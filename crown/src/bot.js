// A stand-in for the player's hands, for tests and for the picture behind the address words of the page.
import {adiff} from './sim.js';import {groundH} from './terrain.js';
const hy=Math.hypot,cl=(x,a,b)=>x<a?a:x>b?b:x;
export class Bot{
  constructor(skill=.7){this.k=skill;this.t=0;this.wy=0;this.n=0}
  look(I,y,p,dt){const r=(4+7*this.k)*dt;I.yaw+=cl(adiff(y,I.yaw),-r,r);I.pitch+=cl(p-I.pitch,-r*.7,r*.7)}
  drive(s,I,dt){const p=s.p,R=s.rb=s.rb||(()=>Math.random());this.t-=dt;I.mx=I.mz=0;I.sprint=false;I.block=false;if(this.rel>0){this.rel-=dt;if(this.rel<=0)I.atk=false}
    const c=s.crownAt(),dc=hy(c[0]-p.x,c[2]-p.z),g=s.cr.st==='worn'?s.cr.by:null,go=(x,z,m=1,run)=>{const a=Math.atan2(x-p.x,z-p.z)-I.yaw;I.mz=Math.cos(a)*m;I.mx=-Math.sin(a)*m;I.sprint=run&&Math.cos(a)>.5};
    if(p.st==='cata'){const[y,q]=s.hot();this.look(I,y,q,dt);if(p.ct>1.2-.8*this.k&&Math.abs(adiff(y,I.yaw))<.05)I.fire=true;return}
    if(p.st==='cling'){if(this.t<=0){I.tap++;this.t=.36+(1-this.k)*.2}return}
    if(p.st!=='ground')return;
    if(p.giant){/* the biggest crowd in front, then swing; stomp when they are at the feet */let b=null,bd=1e9,nc=0,cl2=0,ex=0,ez=0;for(const e of s.units){if(e===p)continue;if(e.st==='cling')cl2++;if(!s.alive(e))continue;const d=hy(e.x-p.x,e.z-p.z);if(d<p.rad+3.2)nc++;if(d<26){ex+=(e.x-p.x)/(d+4);ez+=(e.z-p.z)/(d+4)}const v=d+Math.abs(adiff(Math.atan2(e.x-p.x,e.z-p.z),I.yaw))*4+(e.eng>0?-4:0);if(v<bd){bd=v;b=e}}
      if(b){const d=hy(b.x-p.x,b.z-p.z),y=Math.atan2(b.x-p.x,b.z-p.z);this.look(I,y,-Math.atan2(1.5*p.scale,Math.max(d,3))*.7,dt);const r=hy(p.x,p.z);if(p.grip<55||nc>3){let a=Math.atan2(-ex,-ez);if(r>45)a=Math.atan2(-p.x,-p.z);go(p.x+Math.sin(a),p.z+Math.cos(a),1,true)}else if(d>p.scale*1.7)go(b.x,b.z,.8);
        if(this.t<=0){if(p.pow>=1&&(nc>4||cl2&&p.grip<70)){I.ult=true;this.t=.5}else if(nc>=3&&R()<.8){I.jump=true;this.t=1.0-.2*this.k}else if(d<p.scale*2.1&&Math.abs(adiff(y,I.yaw))<.6||cl2){I.tap++;this.t=.55+(1-this.k)*.7}}}return}
    if(!g){/* loose: run for it, or leap */this.look(I,Math.atan2(c[0]-p.x,c[2]-p.z),-.1,dt);go(c[0],c[2],1,true);if(p.valor>=100&&dc>7&&dc<34&&s.cr.t>.5)I.ult=true;let n=null,nd=3;for(const e of s.units)if(e!==p&&s.alive(e)){const d=hy(e.x-p.x,e.z-p.z);if(d<nd&&Math.abs(adiff(Math.atan2(e.x-p.x,e.z-p.z),I.yaw))<.7){nd=d;n=e}}if(n&&this.t<=0){I.tap++;this.t=.4}return}
    const d=hy(g.x-p.x,g.z-p.z),y=Math.atan2(g.x-p.x,g.z-p.z),A=g.act;if(p.valor>=100&&d<30&&d>5&&this.k>.3){this.look(I,y,.1,dt);I.ult=true;return}
    if(A&&A.k==='gKneel'&&g.at<2.3){this.look(I,y,.1,dt);go(g.x,g.z,1,true);if(d<g.rad+5)I.jump=true;return}
    /* the blow is coming: shield up, or jump the stomp */if(A&&A.hit&&!A.done&&d<s.reach(g,A.k)+1){const left=A.hit-g.at;this.look(I,y,.1,dt);if(A.k==='gStomp'){if(left<.18&&this.k>.4)I.jump=true}else if(left<.15+.3*(1-this.k)&&left>-.05&&this.k>.25)I.block=true;if(A.k==='gChop'&&left>.2)go(p.x+Math.cos(y)*4,p.z-Math.sin(y)*4,1);if(I.block)return}
    const back=g.yaw+Math.PI;let a=y+Math.PI;const q=adiff(a,back);if(Math.abs(q)>1)a-=Math.sign(q)*.6;const rr=g.rad+1.5;this.look(I,y,d<6?.05:-.02,dt);if(d>g.rad+2.1)go(g.x+Math.sin(a)*rr,g.z+Math.cos(a)*rr,1,d>8);else if(this.t<=0){if(R()<.3*this.k){I.atk=true;I.tap++;this.rel=.5;this.t=.95}else{I.tap++;this.t=.42+(1-this.k)*.25}}}
}
