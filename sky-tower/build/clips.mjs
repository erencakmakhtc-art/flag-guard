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
  const base={sp:[0,0,0],ch:[0,0,0],hd:[0,0,0],hp:[0,0,0],rt:[0,0,0],rh:[-.30,-.14,.30],bl:[-.12,.78,.62],ed:[0,-.62,.78],lh:[.10,-.10,.33],sn:[.25,.05,1],su:[0,1,0],rp:[-.7,-.8,-.2],lp:[.8,-.7,-.2],lt:[0,0,0],ls:[0],rtg:[0,0,0],rs:[0],lf:[0],rf:[0],lb:[0,0,1],le:[0,-1,0]};const FL={fulllegs:1};
  const keyed=(name,K,o={})=>{const dur=K[K.length-1].t,n=Math.max(2,Math.round(dur*FPS)+(o.loop?0:1)),fr=[];const st=o.legs&&clips[o.legs];
    for(let i=0;i<n;i++){const t=o.loop?i/n*dur:i/(n-1)*dur,g=k=>lerpK(K,t,k,(o.def&&o.def[k])||base[k]);const q=[];for(let b=0;b<NB;b++)q.push(Q());
      q[1]=E(...g('sp'));q[2]=E(...g('ch'));q[3]=E(...g('hd'));q[0]=E(...g('rt'));
      const lbv=v3(g('lb')),hR=basis(v3(g('bl')),v3(g('ed'))),hL=o.free?shB(new T.Vector3().crossVectors(lbv,v3(g('le'))),lbv):o.bow?bwB(v3(g('sn')),v3(g('su'))):o.spear?basis(v3(g('bl')),v3(g('ed'))).multiply(E(0,0,0)):shB(v3(g('sn')),v3(g('su')));
      let[u,f]=ik(1,v3(g('rh')),hR,v3(g('rp')));q[7]=u;q[8]=u.clone().invert().multiply(f);q[9]=f.clone().invert().multiply(hR);
      let hl=hL;if(o.spear){const z=v3(g('bl')).normalize();hl=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(z.clone().cross(v3([0,1,0])).normalize().multiplyScalar(-1),new T.Vector3().crossVectors(z,z.clone().cross(v3([0,1,0])).normalize().multiplyScalar(-1)),z))}
      [u,f]=ik(0,v3(g('lh')),hl,v3(g('lp')));q[4]=u;q[5]=u.clone().invert().multiply(f);q[6]=f.clone().invert().multiply(hl);
      const lt=g('lt'),rg=g('rtg');q[10]=E(...lt);q[11]=E(g('ls')[0],0,0);q[12]=E(g('lf')[0],0,0);q[13]=E(...rg);q[14]=E(g('rs')[0],0,0);q[15]=E(g('rf')[0],0,0);
      if(st&&!o.fulllegs){const s=st.fr[i%st.fr.length];for(let b=10;b<16;b++)q[b]=s.q[b].clone();q[0]=s.q[0].clone();fr.push({q,p:s.p.slice()});continue}
      fr.push({q,p:g('hp')})}
    clips[name]={fr,loop:!!o.loop,dur:(o.loop?n:n-1)/FPS,speed:0}};
  // ---- recorded
  mocap('idleM','idle',{loop:1,twohand:1});mocap('walk','walk',{loop:1,inplace:1});mocap('run','run',{loop:1,inplace:1});
  {const S=clips.idleM.fr.map(f=>({q:f.q.map((q,b)=>b>9||b===0?q.clone().slerp(Q(),b===0?.6:.56):q.clone()),p:[f.p[0]*.4,f.p[1]*.42,f.p[2]*.4]}));clips.stand={fr:S,loop:true,dur:clips.idleM.dur,speed:0}}
  // ---- bare hands: rh/lh hand places (chest space), ed/le where the hand points, bl/lb its thumb side
  const D={rh:[-.30,-.36,.07],lh:[.30,-.36,.07],ed:[-.1,-1,.12],le:[.1,-1,.12],bl:[0,.1,1],lb:[0,.1,1],rp:[-.5,-.2,-1],lp:[.5,-.2,-1]};
  const free=(n,K,o={})=>keyed(n,K,{...o,free:1,def:{...D,...(o.def||{})}});
  // mirror of a hand key
  const both=(r,ed,bl)=>({rh:r,lh:[-r[0],r[1],r[2]],...(ed?{ed,le:[-ed[0],ed[1],ed[2]]}:{}),...(bl?{bl,lb:[-bl[0],bl[1],bl[2]]}:{})});
  free('idle',[{t:0,...both([-.31,-.33,.08])},{t:.9,ch:[.035,0,0],hd:[-.03,.10,0],...both([-.32,-.345,.09])},{t:1.8,ch:[0,0,0],hd:[0,0,0],...both([-.31,-.33,.08])},{t:2.7,ch:[.035,0,0],hd:[-.03,-.14,.04],...both([-.32,-.345,.09])},{t:3.6,ch:[0,0,0],hd:[0,0,0],...both([-.31,-.33,.08])}],{loop:1,legs:'stand'});
  const pump=(s)=>[{t:0,sp:[.10,0,0],ch:[.12,.34*s,.07],hd:[-.16,-.26*s,0],rh:[-.33,-.10,.36],ed:[.25,.55,.8],bl:[.2,.8,-.5],lh:[.36,-.26,-.22],le:[.1,-.65,-.7],lb:[0,-.6,.7]},{t:.35,ch:[.12,-.34*s,-.07],hd:[-.16,.26*s,0],rh:[-.36,-.26,-.22],ed:[-.1,-.65,-.7],bl:[0,-.6,.7],lh:[.33,-.10,.36],le:[-.25,.55,.8],lb:[-.2,.8,-.5]},{t:.7,ch:[.12,.34*s,.07],hd:[-.16,-.26*s,0],rh:[-.33,-.10,.36],ed:[.25,.55,.8],bl:[.2,.8,-.5],lh:[.36,-.26,-.22],le:[.1,-.65,-.7],lb:[0,-.6,.7]}];
  free('runH',pump(1),{loop:1,legs:'run'});
  free('walkH',pump(.4).map((k,i)=>({...k,t:k.t/.7*clips.walk.dur,sp:[.03,0,0],ch:[.04,(i%2?-.14:.14),0],hd:[0,0,0],rh:i%2?[-.33,-.33,-.12]:[-.32,-.28,.24],lh:i%2?[.32,-.28,.24]:[.33,-.33,-.12],ed:[0,-1,i%2?-.3:.5],le:[0,-1,i%2?.5:-.3],bl:[0,.2,1],lb:[0,.2,1]})),{loop:1,legs:'walk'});
  free('up',[{t:0,sp:[.1,0,0],ch:[.1,0,0],...both([-.36,-.1,.2],[-.4,.5,.7],[0,.7,-.6]),lt:[-.9,0,0],ls:[1.1],rtg:[.2,0,0],rs:[.4],lf:[.3],rf:[.6]},{t:.14,sp:[-.06,0,0],ch:[-.14,0,0],hd:[-.2,0,0],rh:[-.30,.56,.12],ed:[-.1,1,.1],bl:[0,0,1],lh:[.42,.34,.10],le:[.5,.8,.1],lb:[0,0,1],lt:[-1.25,0,-.08],ls:[1.5],rtg:[.12,0,.05],rs:[.35],lf:[.4],rf:[.7]},{t:.5,rh:[-.34,.48,.10],lh:[.45,.26,.08],lt:[-1.0,0,-.1],ls:[1.3],rtg:[.0,0,.08],rs:[.6]}],FL);
  // in the air on the way down: arms wheel, legs look for the floor
  free('fall',[{t:0,ch:[.10,0,0],hd:[.12,0,0],rh:[-.52,.22,.02],ed:[-1,.4,0],bl:[0,0,1],lh:[.52,.02,.10],le:[1,-.1,0],lb:[0,0,1],lt:[-.75,0,-.1],ls:[.9],rtg:[.1,0,.1],rs:[.7]},{t:.14,rh:[-.52,.02,.10],lh:[.52,.22,.02],lt:[-.3,0,-.1],ls:[.8],rtg:[-.35,0,.1],rs:[.8]},{t:.28,rh:[-.52,.22,.02],lh:[.52,.02,.10],lt:[-.75,0,-.1],ls:[.9],rtg:[.1,0,.1],rs:[.7]}],{...FL,loop:1});
  // carried by the egg's little wings: hanging in the straps, paddling
  free('flut',[{t:0,rt:[-.10,0,0],ch:[-.08,0,.05],hd:[-.28,0,0],rh:[-.44,-.16,.24],ed:[-.5,-.4,.8],bl:[0,.8,.4],lh:[.44,-.05,.26],le:[.5,-.1,.9],lb:[0,.9,.1],lt:[-1.0,0,-.05],ls:[1.3],rtg:[-.35,0,.05],rs:[.9],lf:[.5],rf:[.5]},{t:.10,ch:[-.08,0,-.05],rh:[-.44,-.05,.26],lh:[.44,-.16,.24],lt:[-.35,0,-.05],ls:[.9],rtg:[-1.0,0,.05],rs:[1.3]},{t:.20,ch:[-.08,0,.05],rh:[-.44,-.16,.24],lh:[.44,-.05,.26],lt:[-1.0,0,-.05],ls:[1.3],rtg:[-.35,0,.05],rs:[.9]}],{...FL,loop:1});
  free('tum',[{t:0,rt:[0,0,0],ch:[-.3,.2,0],hd:[-.3,.2,0],...both([-.50,.34,.02],[-.7,.7,0],[0,0,1]),lt:[-.9,0,-.35],ls:[1.1],rtg:[.3,0,.35],rs:[.9]},{t:.16,ch:[.2,-.2,.2],hd:[.2,-.2,0],rh:[-.52,.02,-.08],lh:[.40,.46,.08],lt:[.25,0,-.3],ls:[.7],rtg:[-.9,0,.4],rs:[1.2]},{t:.32,ch:[-.3,.2,0],hd:[-.3,.2,0],...both([-.50,.34,.02]),lt:[-.9,0,-.35],ls:[1.1],rtg:[.3,0,.35],rs:[.9]}],{...FL,loop:1});
  const dv={rt:[1.32,0,0],hp:[0,-.36,0],sp:[-.12,0,0],ch:[-.16,0,0],hd:[-.62,0,0],...both([-.20,.60,.10],[-.1,1,.1],[0,0,-1]),lt:[.10,0,-.10],ls:[.25],rtg:[.10,0,.10],rs:[.25],lf:[.9],rf:[.9]};
  free('dive',[{t:0,rt:[.5,0,0],hp:[0,-.1,0],...both([-.34,.2,.3],[-.2,.6,.7],[0,0,-1]),lt:[-.4,0,0],ls:[.8],rtg:[.2,0,0],rs:[.8]},{t:.13,...dv},{t:.33,...dv,lt:[.0,0,-.14],rtg:[.16,0,.14]},{t:.53,...dv,lt:[.16,0,-.14],rtg:[.0,0,.14]},{t:.73,...dv}],FL);
  const sl={rt:[1.50,0,0],hp:[0,-.80,0],sp:[-.12,0,0],ch:[-.22,0,0],hd:[-.70,0,0],...both([-.24,.58,.04],[-.1,1,.0],[0,0,-1]),lt:[-.02,0,-.12],ls:[.5],rtg:[-.02,0,.12],rs:[.3],lf:[.6],rf:[.6]};
  free('slide',[{t:0,...sl},{t:.12,...sl,ls:[1.1],rs:[.2],ch:[-.30,.08,0]},{t:.24,...sl,ls:[.2],rs:[1.1],ch:[-.22,-.08,0]},{t:.36,...sl}],{...FL,loop:1});
  // face down after a long fall, then up on the knees
  free('splat',[{t:0,rt:[1.2,0,0],hp:[0,-.60,.1],...both([-.5,.3,.1],[-.8,.5,.1],[0,0,-1]),lt:[-.4,0,-.3],ls:[1.0],rtg:[.3,0,.3],rs:[1.4],hd:[-.3,0,0]},{t:.09,rt:[1.57,0,0],hp:[0,-.88,.1],ch:[.02,0,0],hd:[.12,0,0],...both([-.55,.30,-.02],[-.9,.5,0],[0,0,-1]),lt:[.02,0,-.42],ls:[.10],rtg:[.02,0,.42],rs:[.10]},{t:.20,rt:[1.5,0,0],hp:[0,-.76,.1],ls:[.9],rs:[.7],hd:[-.1,0,0]},{t:.32,rt:[1.57,0,0],hp:[0,-.88,.1],ls:[.08],rs:[.12],hd:[.10,.3,0]},{t:.7,rt:[1.57,0,0],hp:[0,-.88,.1],ls:[.05],rs:[.55],hd:[.06,.55,0]},{t:1.4,rt:[1.57,0,0],hp:[0,-.88,.1],ls:[.45],rs:[.05],hd:[.06,-.4,0]}],FL);
  free('getup',[{t:0,rt:[1.45,0,0],hp:[0,-.82,.1],ch:[-.1,0,0],hd:[-.3,0,0],...both([-.30,.05,.40],[0,0,1],[0,1,0]),lt:[-.2,0,-.1],ls:[.5],rtg:[-.2,0,.1],rs:[.5]},{t:.16,rt:[.85,0,0],hp:[0,-.52,-.02],...both([-.26,-.2,.44],[0,-.3,1],[0,1,0]),lt:[-1.6,0,-.1],ls:[1.9],rtg:[-.6,0,.1],rs:[1.7]},{t:.34,rt:[.1,0,0],hp:[0,-.14,0],ch:[.1,0,0],hd:[0,0,0],...both([-.31,-.33,.08],[0,-1,.1],[0,0,1]),lt:[-.5,0,0],ls:[.7],rtg:[-.1,0,0],rs:[.4]}],FL);
  const hg={ch:[-.10,0,0],hd:[-.42,0,0],...both([-.20,.66,.17],[0,1,.3],[-.2,0,-1]),rp:[-1,-.2,-.3],lp:[1,-.2,-.3]};
  free('hang',[{t:0,...hg,lt:[-.12,0,-.06],ls:[.30],rtg:[.06,0,.06],rs:[.45],lf:[.6],rf:[.6]},{t:.4,...hg,lt:[-.35,0,-.06],ls:[.7],rtg:[.10,0,.06],rs:[.25]},{t:.8,...hg,lt:[.04,0,-.06],ls:[.35],rtg:[-.28,0,.06],rs:[.7]},{t:1.2,...hg,lt:[-.12,0,-.06],ls:[.30],rtg:[.06,0,.06],rs:[.45]}],{...FL,loop:1});
  free('climb',[{t:0,...hg,lt:[-.2,0,-.06],ls:[.5],rtg:[0,0,.06],rs:[.4]},{t:.17,sp:[.25,0,0],ch:[.30,0,0],hd:[-.30,0,0],...both([-.30,.04,.42],[0,-.2,1],[-.3,1,0]),lt:[-1.3,0,-.15],ls:[1.6],rtg:[-.2,0,.1],rs:[.8]},{t:.28,sp:[.35,0,0],ch:[.30,.1,0],hd:[-.35,0,0],...both([-.32,-.34,.22],[0,-1,.2],[0,.2,1]),hp:[0,-.30,0],lt:[-1.75,0,-.15],ls:[1.9],rtg:[-.9,0,.1],rs:[1.6]},{t:.40,sp:[.05,0,0],ch:[.05,0,0],hd:[0,0,0],...both([-.31,-.33,.08],[0,-1,.1],[0,0,1]),hp:[0,-.03,0],lt:[-.3,0,0],ls:[.4],rtg:[.0,0,0],rs:[.2]}],FL);
  const rp={ch:[-.06,0,0],hd:[-.30,0,0],rh:[-.06,.70,.12],lh:[.05,.52,.16],ed:[.3,1,.1],le:[-.3,1,.1],bl:[0,0,-1],lb:[0,0,-1]};
  free('rope',[{t:0,...rp,lt:[-.9,0,.05],ls:[1.35],rtg:[-.75,0,-.05],rs:[1.2],lf:[.5],rf:[.5]},{t:.5,...rp,lt:[-1.0,0,.05],ls:[1.2],rtg:[-.6,0,-.05],rs:[1.35]},{t:1.0,...rp,lt:[-.9,0,.05],ls:[1.35],rtg:[-.75,0,-.05],rs:[1.2]}],{...FL,loop:1});
  free('zip',[{t:0,rt:[-.25,0,0],hd:[-.2,0,0],...both([-.09,.70,.10],[.1,1,.1],[0,0,-1]),lt:[-.5,0,-.12],ls:[.35],rtg:[-.2,0,.12],rs:[.6]},{t:.3,rt:[-.32,0,0],lt:[-.25,0,-.12],ls:[.6],rtg:[-.55,0,.12],rs:[.35]},{t:.6,rt:[-.25,0,0],lt:[-.5,0,-.12],ls:[.35],rtg:[-.2,0,.12],rs:[.6]}],{...FL,loop:1});
  // held by the scruff
  free('limp',[{t:0,rt:[.12,0,0],ch:[.18,0,0],hd:[.35,0,.1],...both([-.27,-.33,.20],[0,-1,.2],[0,.2,1]),lt:[-.35,0,-.05],ls:[.5],rtg:[-.2,0,.05],rs:[.35],lf:[.6],rf:[.6]},{t:.45,rt:[.16,0,.05],lt:[-.2,0,-.05],ls:[.35],rtg:[-.4,0,.05],rs:[.55],hd:[.35,.2,-.1]},{t:.9,rt:[.12,0,0],hd:[.35,0,.1],lt:[-.35,0,-.05],ls:[.5],rtg:[-.2,0,.05],rs:[.35]}],{...FL,loop:1});
  free('sit',[{t:0,hp:[0,-.50,0],sp:[.05,0,0],...both([-.24,-.30,.30],[0,-.5,1],[0,1,0]),lt:[-1.45,0,-.12],ls:[1.35],rtg:[-1.45,0,.12],rs:[1.35]},{t:1.2,hp:[0,-.50,0],sp:[.09,0,0],hd:[.05,.2,0]},{t:2.4,hp:[0,-.50,0],sp:[.05,0,0],hd:[0,0,0]}],{...FL,loop:1});
  free('cheer',[{t:0,ch:[-.05,0,0],hd:[-.3,0,0],...both([-.36,.50,.08],[-.3,1,0],[0,0,-1]),hp:[0,-.10,0],lt:[-.4,0,-.05],ls:[.7],rtg:[-.4,0,.05],rs:[.7]},{t:.18,...both([-.30,.62,.08]),hp:[0,.14,0],lt:[-.05,0,-.1],ls:[.15],rtg:[-.05,0,.1],rs:[.15],lf:[.5],rf:[.5]},{t:.40,...both([-.36,.48,.10]),hp:[0,-.10,0],lt:[-.4,0,-.05],ls:[.7],rtg:[-.4,0,.05],rs:[.7],lf:[0],rf:[0]}],{...FL,loop:1});
  free('laugh',[{t:0,sp:[.3,0,0],ch:[.25,0,0],hd:[-.1,0,0],rh:[-.10,-.22,.26],ed:[1,-.2,.2],bl:[0,1,0],lh:[.10,-.18,.26],le:[-1,-.2,.2],lb:[0,1,0]},{t:.13,sp:[.36,0,0],ch:[.30,0,0],hd:[-.35,0,0]},{t:.26,sp:[.3,0,0],ch:[.25,0,0],hd:[-.1,0,0]}],{loop:1,legs:'stand'});
  free('point',[{t:0,ch:[-.05,-.25,0],hd:[-.35,.1,0],rh:[-.34,.52,.30],ed:[-.2,.9,.5],bl:[0,.4,-.9]},{t:.5,ch:[-.05,-.2,0],rh:[-.33,.56,.28]},{t:1.0,ch:[-.05,-.25,0],rh:[-.34,.52,.30]}],{loop:1,legs:'stand'});
  // holding the egg out in both hands
  free('give',[{t:0,sp:[.05,0,0],ch:[.05,0,0],...both([-.21,-.05,.42],[.1,.1,1],[.3,1,0])},{t:.8,ch:[.08,0,0],...both([-.21,-.04,.42])},{t:1.6,ch:[.05,0,0],...both([-.21,-.05,.42])}],{loop:1,legs:'stand'});
  free('ride',[{t:0,hp:[0,-.42,0],sp:[.22,0,0],ch:[.12,0,0],hd:[-.3,0,0],...both([-.16,-.16,.42],[.1,-.2,1],[0,1,0]),lt:[-1.25,0,-.55],ls:[1.25],rtg:[-1.25,0,.55],rs:[1.25]},{t:.5,hp:[0,-.38,0],sp:[.26,0,0]},{t:1.0,hp:[0,-.42,0],sp:[.22,0,0]}],{...FL,loop:1});
  for(const k of['back','strL','strR','idleM','runM'])delete clips[k];
  return clips}
export {FPS};
