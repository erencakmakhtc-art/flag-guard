// Animation clips for the 16-bone soldier: recorded locomotion retargeted from ../../assets/war/moves.glb,
// sword/shield, spear and bow work keyed by hand with two-bone IK.
import fs from 'fs';import * as T from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {J,PAR,B} from './soldiers.mjs';
globalThis.self=globalThis;
const v3=(a)=>new T.Vector3(...a),Q=()=>new T.Quaternion(),FPS=20;
const NB=16,MAP=['Hips','Spine','Spine2','Head','LeftArm','LeftForeArm','LeftForeArm','RightArm','RightForeArm','RightForeArm','LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'];
export async function buildClips(root){
  const buf=fs.readFileSync(root+'/assets/war/moves.glb');const g=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'');
  const node={};g.scene.traverse(o=>{if(o.name.startsWith('mixamorig'))node[o.name.slice(9)]=o});g.scene.updateMatrixWorld(true);
  const rest={};for(const k in node)rest[k]=node[k].getWorldQuaternion(Q()).invert();const hip0=node.Hips.getWorldPosition(new T.Vector3());
  const mix=new T.AnimationMixer(g.scene),clips={};
  // frame = {q:[16 quats local], p:[hip offset]}
  const mocap=(name,src,o={})=>{const c=g.animations.find(a=>a.name===src),a=mix.clipAction(c);mix.stopAllAction();a.reset().play();const t0=o.t0||0,t1=o.t1||c.duration,sp=o.speed||1,n=Math.max(2,Math.round((t1-t0)/sp*FPS)+(o.loop?0:1)),fr=[];let first,last;
    const at=t=>{a.time=t;mix.update(0);g.scene.updateMatrixWorld(true)};
    at(t0);first=node.Hips.getWorldPosition(new T.Vector3());at(Math.min(t1,c.duration-1e-3));last=node.Hips.getWorldPosition(new T.Vector3());const drift=last.clone().sub(first);
    for(let i=0;i<n;i++){const u=o.loop?i/n:i/(n-1);at(Math.min(c.duration-1e-3,t0+(t1-t0)*u));const D=MAP.map(k=>node[k].getWorldQuaternion(Q()).multiply(rest[k]));const h=node.Hips.getWorldPosition(new T.Vector3());
      const p=[(h.x-hip0.x-(o.inplace?drift.x*u:0))*2,(h.y-hip0.y)*2+(o.dy||0),(h.z-hip0.z-(o.inplace?drift.z*u:0))*2];
      if(o.twohand){const hr=node.RightHand.getWorldPosition(new T.Vector3()),hl=node.LeftHand.getWorldPosition(new T.Vector3());const d=hr.clone().sub(hl).normalize();D[9]=basis(d,v3([-1,0,0]).applyQuaternion(D[8]))}
      fr.push({q:D.map((q,i)=>PAR[i]<0?q.clone():D[PAR[i]].clone().invert().multiply(q)),p})}
    clips[name]={fr,loop:!!o.loop,dur:(o.loop?n:n-1)/FPS,speed:drift.length()*2/((t1-t0)/sp)};return clips[name]};
  // right hand: +z -> blade, -x -> edge
  function basis(blade,edge){const z=blade.clone().normalize(),e=edge.clone().addScaledVector(z,-edge.dot(z)).normalize(),x=e.negate(),y=new T.Vector3().crossVectors(z,x);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}
  const shB=(n,up)=>{const y=n.clone().normalize(),z=up.clone().addScaledVector(y,-up.dot(y)).normalize(),x=new T.Vector3().crossVectors(y,z);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}; // left hand: +y -> shield face, +z -> up
  const bwB=(aim,up)=>{const x=aim.clone().normalize(),z=up.clone().addScaledVector(x,-up.dot(x)).normalize(),y=new T.Vector3().crossVectors(z,x);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}; // left hand: +x -> aim
  const CH=v3(J[2]);
  function ik(side,target,handQ,pole){ // chest space; returns upper, fore quats (chest-relative) — wrist sits .055 short of the grip along the hand's own arm axis
    const s=side,S=v3(J[s?7:4]).sub(CH),ax=v3([s?-1:1,0,0]);const W=target.clone().sub(ax.clone().multiplyScalar(.055).applyQuaternion(handQ));const a=.275,b=.255;let d=W.clone().sub(S),L=d.length();const m=(a+b)*.995;if(L>m){d.multiplyScalar(m/L);L=m}
    const ca=(a*a+L*L-b*b)/(2*a*L),dir=d.clone().normalize(),pl=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize();const E=S.clone().addScaledVector(dir,a*ca).addScaledVector(pl,a*Math.sqrt(Math.max(0,1-ca*ca)));
    const fd=S.clone().add(d).sub(E).normalize(),ud=E.clone().sub(S).normalize();
    // twist: keep the bone's own 'up' (y) away from the pole side
    const mk=(dd,h)=>{const x=dd.clone().multiplyScalar(s?-1:1);const z=new T.Vector3().crossVectors(x,h).normalize();const y=new T.Vector3().crossVectors(z,x);return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))};
    const h=pl.clone().negate();return[mk(ud,h),mk(fd,h)]}
  const E=(x,y,z)=>Q().setFromEuler(new T.Euler(x,y,z,'YXZ'));
  const lerpK=(K,t,k,def)=>{let a=null,b=null;for(const q of K){if(q[k]===undefined)continue;if(q.t<=t)a=q;if(q.t>=t&&!b)b=q}if(!a&&!b)return def;if(!a)return b[k];if(!b||a===b)return a[k];let u=(t-a.t)/(b.t-a.t);const e=b.e||'io';u=e==='io'?u*u*(3-2*u):e==='in'?u*u:e==='out'?1-(1-u)*(1-u):u;return a[k].map((x,i)=>x+(b[k][i]-x)*u)};
  const base={sp:[0,0,0],ch:[0,0,0],hd:[0,0,0],hp:[0,0,0],rt:[0,0,0],rh:[-.30,-.14,.30],bl:[-.12,.78,.62],ed:[0,-.62,.78],lh:[.10,-.10,.33],sn:[.25,.05,1],su:[0,1,0],rp:[-.7,-.8,-.2],lp:[.8,-.7,-.2],lt:[0,0,0],ls:[0],rtg:[0,0,0],rs:[0],lf:[0],rf:[0]};
  const keyed=(name,K,o={})=>{const dur=K[K.length-1].t,n=Math.max(2,Math.round(dur*FPS)+(o.loop?0:1)),fr=[];const st=o.legs&&clips[o.legs];
    for(let i=0;i<n;i++){const t=o.loop?i/n*dur:i/(n-1)*dur,g=k=>lerpK(K,t,k,(o.def&&o.def[k])||base[k]);const q=[];for(let b=0;b<NB;b++)q.push(Q());
      q[1]=E(...g('sp'));q[2]=E(...g('ch'));q[3]=E(...g('hd'));q[0]=E(...g('rt'));
      const hR=basis(v3(g('bl')),v3(g('ed'))),hL=o.bow?bwB(v3(g('sn')),v3(g('su'))):o.spear?basis(v3(g('bl')),v3(g('ed'))).multiply(E(0,0,0)):shB(v3(g('sn')),v3(g('su')));
      let[u,f]=ik(1,v3(g('rh')),hR,v3(g('rp')));q[7]=u;q[8]=u.clone().invert().multiply(f);q[9]=f.clone().invert().multiply(hR);
      let hl=hL;if(o.spear){const z=v3(g('bl')).normalize();hl=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(z.clone().cross(v3([0,1,0])).normalize().multiplyScalar(-1),new T.Vector3().crossVectors(z,z.clone().cross(v3([0,1,0])).normalize().multiplyScalar(-1)),z))}
      [u,f]=ik(0,v3(g('lh')),hl,v3(g('lp')));q[4]=u;q[5]=u.clone().invert().multiply(f);q[6]=f.clone().invert().multiply(hl);
      const lt=g('lt'),rg=g('rtg');q[10]=E(...lt);q[11]=E(g('ls')[0],0,0);q[12]=E(g('lf')[0],0,0);q[13]=E(...rg);q[14]=E(g('rs')[0],0,0);q[15]=E(g('rf')[0],0,0);
      if(st&&!o.fulllegs){const s=st.fr[i%st.fr.length];for(let b=10;b<16;b++)q[b]=s.q[b].clone();q[0]=s.q[0].clone();fr.push({q,p:s.p.slice()});continue}
      fr.push({q,p:g('hp')})}
    clips[name]={fr,loop:!!o.loop,dur:(o.loop?n:n-1)/FPS,speed:0}};
  // ---- recorded
  mocap('idleM','idle',{loop:1,twohand:1});mocap('walk','walk',{loop:1,inplace:1});mocap('run','run',{loop:1,inplace:1});mocap('back','walkb',{loop:1,inplace:1});mocap('strL','walkl',{loop:1,inplace:1});mocap('strR','walkr',{loop:1,inplace:1});
  {const S=clips.idleM.fr.map(f=>({q:f.q.map((q,b)=>b>9||b===0?q.clone().slerp(Q(),b===0?.6:.56):q.clone()),p:[f.p[0]*.4,f.p[1]*.42,f.p[2]*.4]}));clips.stand={fr:S,loop:true,dur:clips.idleM.dur,speed:0}}
  mocap('runM','run',{loop:1,inplace:1,twohand:1});mocap('mSlam','atkD',{twohand:1,speed:1.35});mocap('mSweep','atkH',{twohand:1,speed:1.45});mocap('mTaunt','taunt',{twohand:1});
  // ---- sword and shield (upper body)
  const g0={};
  keyed('sIdle',[{t:0},{t:.8,ch:[.03,0,0],rh:[-.30,-.155,.30],lh:[.10,-.115,.33]},{t:1.6,ch:[0,0,0],rh:[-.30,-.14,.30],lh:[.10,-.10,.33]}],{loop:1,legs:'stand'});
  keyed('sRun',[{t:0,ch:[.14,.10,0],rh:[-.36,-.06,.10],bl:[-.25,.85,.30],lh:[.16,-.08,.30]},{t:.35,ch:[.14,-.10,0],rh:[-.33,-.10,.24],bl:[-.22,.85,.42],lh:[.18,-.12,.26]},{t:.7,ch:[.14,.10,0],rh:[-.36,-.06,.10],bl:[-.25,.85,.30],lh:[.16,-.08,.30]}],{loop:1,legs:'run'});
  const rest1={rh:base.rh,bl:base.bl,ed:base.ed,sp:[0,0,0],ch:[0,0,0],lh:base.lh,sn:base.sn};
  keyed('slashA',[{t:0,...rest1},{t:.34,sp:[-.06,-.30,0],ch:[-.05,-.55,0],rh:[-.44,.30,-.02],bl:[-.55,.62,-.52],ed:[-.75,.0,.65],lh:[.14,-.04,.30],e:'out'},{t:.42,sp:[-.06,-.32,0],ch:[-.05,-.60,0],rh:[-.46,.31,-.05],bl:[-.55,.55,-.60],ed:[-.75,.0,.65]},{t:.52,sp:[.10,.05,0],ch:[.12,.15,0],rh:[-.14,.02,.54],bl:[-.05,.12,1],ed:[1,-.35,.1],lh:[.22,-.10,.22],e:'in'},{t:.60,sp:[.10,.25,0],ch:[.14,.55,0],rh:[.22,-.16,.38],bl:[.92,-.22,.25],ed:[.2,-.3,-1],e:'lin'},{t:.72,sp:[.08,.28,0],ch:[.12,.62,0],rh:[.26,-.20,.30],bl:[.95,-.28,-.05],ed:[0,-.3,-1],e:'out'},{t:1.15,...rest1}],{legs:'stand'});
  keyed('slashB',[{t:0,...rest1},{t:.32,sp:[-.04,.28,0],ch:[-.05,.55,0],rh:[.22,.20,.24],bl:[.72,.62,-.30],ed:[.6,-.3,.7],lh:[.24,-.16,.18],rp:[-.5,-.6,.6],e:'out'},{t:.40,sp:[-.04,.30,0],ch:[-.05,.60,0],rh:[.24,.21,.20],bl:[.74,.56,-.38],ed:[.6,-.3,.7],rp:[-.5,-.6,.6]},{t:.50,sp:[.08,-.05,0],ch:[.12,-.10,0],rh:[-.12,.02,.54],bl:[.05,.05,1],ed:[-1,-.2,0],lh:[.24,-.14,.20],e:'in'},{t:.58,sp:[.06,-.22,0],ch:[.10,-.45,0],rh:[-.46,-.05,.30],bl:[-.90,-.12,.40],ed:[-.4,-.2,-.9],e:'lin'},{t:.70,sp:[.05,-.26,0],ch:[.08,-.52,0],rh:[-.50,-.08,.22],bl:[-.98,-.18,.10],ed:[0,-.2,-1],e:'out'},{t:1.10,...rest1}],{legs:'stand'});
  keyed('chop',[{t:0,...rest1},{t:.40,sp:[-.16,-.10,0],ch:[-.18,-.2,0],rh:[-.20,.46,-.04],bl:[.05,.35,-.95],ed:[0,.95,.35],lh:[.18,.02,.34],rp:[-.9,.1,.3],e:'out'},{t:.50,sp:[-.18,-.10,0],ch:[-.2,-.2,0],rh:[-.20,.48,-.08],bl:[.05,.2,-1],ed:[0,1,.2],rp:[-.9,.1,.3]},{t:.60,sp:[.22,.02,0],ch:[.28,.05,0],rh:[-.10,.04,.52],bl:[.02,-.15,1],ed:[0,-1,-.15],lh:[.24,-.14,.2],e:'in'},{t:.68,sp:[.28,.04,0],ch:[.34,.1,0],rh:[-.06,-.26,.44],bl:[.05,-.78,.65],ed:[0,-.65,-.78],e:'lin'},{t:.84,sp:[.28,.04,0],ch:[.32,.1,0],rh:[-.06,-.28,.42],bl:[.05,-.82,.58],ed:[0,-.58,-.82]},{t:1.25,...rest1}],{legs:'stand'});
  keyed('guard',[{t:0,sp:[.10,0,0],ch:[.10,-.12,0],hd:[-.12,.1,0],rh:[-.40,.0,.10],bl:[-.15,.85,.50],lh:[-.02,.06,.40],sn:[.05,.06,1]},{t:.8,sp:[.11,0,0],ch:[.11,-.12,0],hd:[-.12,.1,0],rh:[-.40,-.01,.10],bl:[-.15,.85,.50],lh:[-.02,.05,.40],sn:[.05,.06,1]},{t:1.6,sp:[.10,0,0],ch:[.10,-.12,0],hd:[-.12,.1,0],rh:[-.40,.0,.10],bl:[-.15,.85,.50],lh:[-.02,.06,.40],sn:[.05,.06,1]}],{loop:1,legs:'stand'});
  keyed('hitA',[{t:0},{t:.08,sp:[-.22,.2,0],ch:[-.30,.35,.08],hd:[-.25,.2,0],rh:[-.44,-.05,.12],bl:[-.6,.7,.2],lh:[.34,-.02,.18],e:'out'},{t:.22,sp:[-.18,.2,0],ch:[-.24,.3,.06],hd:[-.1,.1,0]},{t:.50,sp:[0,0,0],ch:[0,0,0],hd:[0,0,0],rh:base.rh,bl:base.bl,lh:base.lh}],{legs:'stand'});
  keyed('stun',[{t:0},{t:.10,sp:[-.30,0,0],ch:[-.35,-.3,0],hd:[-.3,0,0],rh:[-.52,.25,-.05],bl:[-.7,.6,-.4],lh:[.46,.05,.05],sn:[.9,.1,.3],e:'out'},{t:.35,sp:[.05,.05,.1],ch:[.12,.15,.1],hd:[.2,.1,0],rh:[-.42,-.25,.12],bl:[-.4,-.5,.7],lh:[.36,-.24,.12],sn:[.8,.2,.5]},{t:.75,sp:[.12,-.05,-.1],ch:[.16,-.1,-.08],hd:[.25,-.1,0],rh:[-.42,-.27,.10],bl:[-.4,-.5,.7],lh:[.36,-.26,.12],sn:[.8,.2,.5]},{t:1.1,sp:[0,0,0],ch:[0,0,0],hd:[0,0,0],rh:base.rh,bl:base.bl,lh:base.lh,sn:base.sn}],{legs:'stand'});
  keyed('cheer',[{t:0,...rest1},{t:.25,sp:[-.08,0,0],ch:[-.12,-.1,0],hd:[-.25,0,0],rh:[-.26,.50,.10],bl:[-.05,1,.1],ed:[0,0,1],lh:[.36,.0,.16],sn:[.8,.2,.5],rp:[-1,0,.2]},{t:.45,rh:[-.26,.42,.12],bl:[-.12,1,.15]},{t:.65,rh:[-.26,.51,.10],bl:[-.05,1,.1]},{t:.85,rh:[-.26,.42,.12]},{t:1.05,rh:[-.26,.51,.10],sp:[-.08,0,0],ch:[-.12,-.1,0],hd:[-.25,0,0]},{t:1.4,...rest1,hd:[0,0,0]}],{legs:'stand'});
  // ---- spear, both hands
  const sp0={rh:[-.20,-.16,.10],lh:[.06,-.02,.44],bl:[.36,.20,.92],ed:[0,-1,0],rp:[-.8,-.5,-.6],lp:[.7,-.8,.2],ch:[0,-.45,0]};const hold=(r,b,d)=>{const n=Math.hypot(...b);return r.map((x,i)=>x+b[i]/n*d)};
  const S=(t,r,b,o2={})=>({t,rh:r,bl:b,lh:hold(r,b,o2.d||.42),...o2});
  keyed('pIdle',[S(0,[-.20,-.16,.06],[.42,.22,.88],{ch:[0,-.4,0]}),S(.8,[-.20,-.175,.06],[.42,.22,.88],{ch:[.03,-.4,0]}),S(1.6,[-.20,-.16,.06],[.42,.22,.88],{ch:[0,-.4,0]})],{loop:1,spear:1,def:{ed:[0,-1,0],rp:[-.8,-.5,-.6],lp:[.7,-.8,.2]},legs:'stand'});
  keyed('pRun',[S(0,[-.22,-.12,.02],[.30,.45,.84],{ch:[.12,-.3,0]}),S(.35,[-.22,-.15,.08],[.34,.42,.84],{ch:[.12,-.45,0]}),S(.7,[-.22,-.12,.02],[.30,.45,.84],{ch:[.12,-.3,0]})],{loop:1,spear:1,def:{ed:[0,-1,0],rp:[-.8,-.5,-.6],lp:[.7,-.8,.2]},legs:'run'});
  keyed('thrust',[S(0,[-.20,-.16,.06],[.42,.22,.88],{ch:[0,-.4,0]}),S(.36,[-.30,.06,-.24],[.42,-.02,.9],{ch:[-.05,-.75,0],sp:[-.05,-.2,0],d:.40,e:'out'}),S(.44,[-.30,.06,-.26],[.42,-.02,.9],{ch:[-.05,-.78,0],sp:[-.05,-.2,0],d:.40}),S(.54,[-.10,.02,.34],[.10,-.03,1],{ch:[.12,.05,0],sp:[.15,.1,0],d:.22,e:'in'}),S(.66,[-.10,.01,.36],[.10,-.04,1],{ch:[.14,.08,0],sp:[.15,.1,0],d:.22}),S(1.1,[-.20,-.16,.06],[.42,.22,.88],{ch:[0,-.4,0],sp:[0,0,0]})],{spear:1,def:{ed:[0,-1,0],rp:[-.8,-.5,-.6],lp:[.7,-.8,.2]},legs:'stand'});
  // ---- bow
  const bw={ed:[0,-1,0],su:[0,1,0]};
  keyed('bIdle',[{t:0,lh:[.26,-.22,.26],sn:[.35,-.35,.85],rh:[-.26,-.22,.20],bl:[.3,.5,.8],ch:[0,0,0]},{t:.8,lh:[.26,-.235,.26],rh:[-.26,-.235,.20],ch:[.03,0,0]},{t:1.6,lh:[.26,-.22,.26],rh:[-.26,-.22,.20],ch:[0,0,0]}],{loop:1,bow:1,def:bw,legs:'stand'});
  keyed('bRun',[{t:0,lh:[.32,-.16,.10],sn:[.4,-.2,.85],rh:[-.32,-.16,.24],bl:[.2,.4,.8],ch:[.14,.12,0]},{t:.35,lh:[.32,-.16,.26],rh:[-.32,-.16,.08],ch:[.14,-.12,0]},{t:.7,lh:[.32,-.16,.10],rh:[-.32,-.16,.24],ch:[.14,.12,0]}],{loop:1,bow:1,def:bw,legs:'run'});
  const aim=[.86,.06,.50];
  keyed('shoot',[{t:0,lh:[.26,-.22,.26],sn:[.35,-.35,.85],rh:[-.26,-.22,.20],bl:[.3,.5,.8],ch:[0,0,0]},{t:.35,ch:[0,-1.0,0],hd:[0,.85,0],lh:hold([.0,.18,.05],aim,.52),sn:aim,rh:hold([.0,.18,.05],aim,.40),bl:[0,1,0],e:'io'},{t:.85,ch:[-.04,-1.05,0],hd:[0,.9,0],lh:hold([.0,.18,.05],aim,.54),sn:aim,rh:[-.10,.19,.06],bl:[0,1,0],rp:[-.9,.25,-.4]},{t:1.0,ch:[-.04,-1.05,0],hd:[0,.9,0],lh:hold([.0,.18,.05],aim,.54),sn:aim,rh:[-.11,.19,.06],rp:[-.9,.25,-.4]},{t:1.05,rh:[-.26,.20,.0],bl:[-.4,.8,0],lh:hold([.0,.18,.05],aim,.55),e:'out'},{t:1.2,ch:[-.02,-1.0,0],hd:[0,.85,0],lh:hold([.0,.16,.05],aim,.53),sn:aim},{t:1.6,ch:[0,0,0],hd:[0,0,0],lh:[.26,-.22,.26],sn:[.35,-.35,.85],rh:[-.26,-.22,.20],bl:[.3,.5,.8]}],{bow:1,def:bw,legs:'stand'});
  // ---- full body: falls, flight, landing
  const FL={fulllegs:1};
  keyed('dieBack',[{t:0,hp:[0,-.05,0]},{t:.18,rt:[-.35,0,0],hp:[0,-.05,-.15],sp:[-.2,0,0],ch:[-.25,.2,0],hd:[-.4,0,0],rh:[-.5,.25,.1],bl:[-.6,.7,-.2],lh:[.48,.2,.1],sn:[.9,.3,.2],lt:[-.5,0,0],ls:[.5],rtg:[-.2,0,0],rs:[.4],e:'out'},{t:.48,rt:[-1.45,.1,0],hp:[0,-.80,-.55],sp:[.05,0,0],ch:[0,.1,0],hd:[-.1,0,0],rh:[-.55,.2,-.05],bl:[-.9,.2,-.1],lh:[.55,.15,-.05],sn:[.3,.2,.9],lt:[-.7,0,-.1],ls:[.9],rtg:[-.35,0,.1],rs:[.7],e:'in'},{t:.58,rt:[-1.5,.1,0],hp:[0,-.76,-.58],lt:[-.55,0,-.12],ls:[.7],rtg:[-.2,0,.12],rs:[.4]},{t:.75,rt:[-1.55,.12,0],hp:[0,-.82,-.6],sp:[.02,0,0],ch:[0,.05,0],hd:[-.05,.35,0],rh:[-.56,.12,-.08],bl:[-.9,.1,.2],lh:[.55,.05,-.08],lt:[-.18,0,-.15],ls:[.22],rtg:[-.06,0,.16],rs:[.1]},{t:.9,rt:[-1.55,.12,0],hp:[0,-.83,-.6]}],FL);
  keyed('dieFront',[{t:0,hp:[0,-.05,0]},{t:.22,rt:[.25,0,0],hp:[0,-.30,.1],sp:[.2,0,0],ch:[.3,0,0],hd:[.3,0,0],rh:[-.2,-.3,.3],bl:[.3,-.6,.7],lh:[.2,-.3,.3],lt:[-.7,0,0],ls:[1.5],rtg:[-.4,0,0],rs:[1.4]},{t:.42,rt:[.6,.1,0],hp:[0,-.52,.2],sp:[.2,0,0],ch:[.2,0,0],hd:[.1,0,0],rh:[-.35,.2,.3],bl:[-.4,.2,.9],lh:[.35,.25,.3],lt:[-.6,0,0],ls:[1.9],rtg:[-.4,0,0],rs:[1.8]},{t:.66,rt:[1.5,.15,0],hp:[0,-.83,.45],sp:[0,0,0],ch:[-.05,.1,0],hd:[-.1,.5,0],rh:[-.42,.36,.12],bl:[-.5,.85,.1],lh:[.42,.34,.12],sn:[.2,.2,1],lt:[.05,0,-.1],ls:[.25],rtg:[.1,0,.12],rs:[.5],e:'in'},{t:.9,rt:[1.52,.15,0],hp:[0,-.85,.47],lt:[.02,0,-.12],ls:[.12],rtg:[.04,0,.15],rs:[.2],hd:[-.05,.6,0]}],FL);
  keyed('dieSpin',[{t:0,hp:[0,-.05,0]},{t:.2,rt:[-.15,.9,-.2],hp:[.05,-.1,0],ch:[-.1,.5,0],rh:[-.5,.2,.0],bl:[-.8,.5,-.3],lh:[.5,.2,0],lt:[-.4,0,0],ls:[.7],rtg:[.1,0,0],rs:[.3]},{t:.5,rt:[-.6,2.3,-1.0],hp:[.25,-.68,0],ch:[0,.3,0],hd:[.1,.2,0],rh:[-.5,.1,.1],bl:[-.8,.2,.4],lh:[.45,.0,.2],lt:[-.7,0,0],ls:[1.0],rtg:[-.4,0,0],rs:[.9],e:'in'},{t:.68,rt:[-.2,2.6,-1.5],hp:[.35,-.80,0],lt:[-.6,0,0],ls:[.9],rtg:[-.25,0,0],rs:[.6]},{t:.9,rt:[-.2,2.65,-1.55],hp:[.36,-.82,0],ch:[.1,.2,0],hd:[.1,.1,.2],rh:[-.35,-.1,.4],bl:[-.5,.1,.8],lh:[.3,-.1,.35],lt:[-.5,0,0],ls:[.8],rtg:[-.15,0,0],rs:[.35]}],FL);
  keyed('fly',[{t:0,sp:[-.1,0,0],ch:[-.15,.1,0],hd:[-.3,0,0],rh:[-.5,.32,.12],bl:[-.5,.8,.3],lh:[.5,.28,.10],sn:[.8,.4,.4],lt:[-.9,0,-.12],ls:[1.2],rtg:[-.2,0,.12],rs:[.9]},{t:.3,rh:[-.5,.24,.18],lh:[.5,.38,.04],lt:[-.6,0,-.12],ls:[1.0],rtg:[-.5,0,.12],rs:[1.2]},{t:.6,rh:[-.5,.32,.12],lh:[.5,.28,.10],lt:[-.9,0,-.12],ls:[1.2],rtg:[-.2,0,.12],rs:[.9]}],{...FL,loop:1});
  keyed('land',[{t:0,hp:[0,-.42,0],rt:[.35,0,0],sp:[.25,0,0],ch:[.3,.2,0],hd:[-.5,0,0],rh:[-.42,-.36,.30],bl:[-.6,-.2,.8],lh:[.40,.02,.10],sn:[.9,.3,.2],lt:[-1.5,0,-.15],ls:[1.7],lf:[-.3],rtg:[-.5,0,.15],rs:[1.6],rf:[-.3]},{t:.25,hp:[0,-.46,0]},{t:.7,hp:[0,-.03,0],rt:[0,0,0],sp:[0,0,0],ch:[0,0,0],hd:[0,0,0],rh:base.rh,bl:base.bl,lh:base.lh,sn:base.sn,lt:[-.15,0,0],ls:[.2],lf:[0],rtg:[.05,0,0],rs:[.15],rf:[0]}],FL);
  return clips}
export {FPS};
