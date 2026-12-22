// Builds one level: the grid, the houses, the things to knock over and the way to the big fish.
import * as THREE from 'three';
import {Builder,rng} from './kit.js';
import {THEMES} from './themes.js';
import {GW,OX} from './world.js';
import {heightFor,catsFor} from './herd.js';
const PI=Math.PI;
const hex=(c)=>new THREE.Color(c);
const dark=(c,k)=>new THREE.Color(c).multiplyScalar(k);

export function levelPlan(n){ // n from 1
  const T=Math.floor((n-1)/5)%THEMES.length,k=(n-1)%5,r=rng(n*7919+13);
  const fixed={1:['start','street','final'],2:['start','street','wall','final'],3:['start','market','river','final'],4:['start','street','hop','wall','final'],5:['start','guard','river','wall','final'],
    6:['start','street','wall','market','final'],7:['start','guard','hop','river','final'],8:['start','market','wall','guard','wall','final']};
  let s=fixed[n];
  if(!s){s=['start'];const len=3+Math.min(3,Math.floor(n/7))+(k===4?1:0);let last='';for(let i=0;i<len;i++){let o=i%2?['wall','river','hop']:['street','market','guard'];o=o.filter(v=>v!==last);const p=r.pick(o);s.push(p);last=p}if(len%2)s.push(r.pick(['wall','river']));s.push('final')}
  const start=n===1?9:Math.min(26,10+Math.floor(n*.8));
  return {n,theme:T,secs:s,start,seed:n*104729+7};
}
export function buildCity(W,plan,opt){
  const T=THEMES[plan.theme],R=rng(plan.seed),r2=rng(plan.seed+5);
  const LEN={start:16,street:30,market:30,wall:22,river:30,hop:34,guard:30,final:34};
  const L=plan.secs.reduce((a,s)=>a+LEN[s],0)+14;W.reset(L);
  const chunks=[];let B=new Builder(),cnt=0;const flush=()=>{chunks.push(B.build());B=new Builder()};
  const C={T,L,strays:[],props:[],towers:[],dogs:[],humans:[],boxes:[],pickups:[],pads:[],gold:null,labels:[],chunks,final:null,startZ:-9,gates:[],boats:[]};
  let avail=plan.start,group=1,b=2;const cap=opt.cap||460;
  const lx=17; // half width of dry land
  W.set(-lx,1,lx*2,L-3,0,0);
  const need=(f,min=4)=>Math.max(min,Math.floor(avail*f));
  const stray=(x,z,y,n,rad=1.4)=>{n=Math.max(2,Math.min(n,Math.round((cap-avail)*.3)));const g=group++;for(let i=0;i<n;i++){const a=i*2.4,q=rad*Math.sqrt((i+.5)/n);C.strays.push({x:x+Math.cos(a)*q,y,z:z+Math.sin(a)*q,g})}avail+=n};
  const free=(x,g,w=1,d=1)=>{for(let q=-d;q<=d;q++)for(let p=-w;p<=w;p++){const i=W.id(x+p*.9,-(g+q*.9));if(i<0||Math.abs(W.h[i])>.01)return false}return true};
  const put=(t,x,g,ry=0,col)=>{for(const p of C.props)if(p.t!=='pot'&&Math.hypot(p.x-x,p.z+g)<2.1+(t==='car'||p.t==='car'?1.6:0)+(t==='tram'||p.t==='tram'?3.5:0))return false;for(const s of C.strays)if(s.y<.5&&Math.hypot(s.x-x,s.z+g)<1.2)return false;C.props.push({t,x,z:-g,y:0,ry,col});return true};
  // ------- houses
  const house=(x0,g0,w,d,H,o={})=>{
    W.set(x0,g0,w,d,H,9);if(++cnt%14===0)flush();
    const cx=x0+w/2,cz=-(g0+d/2),front=cz+d/2,wall=o.wall||R.pick(T.walls),w2=w-.12,d2=d-.12,S=T.style;
    const dk=dark(wall,.82).getHex(),lt=T.trim;
    B.box(cx,-1.6,cz,w2,H+1.6-.02,d2,wall,{b:.07});
    B.box(cx,0,cz,w2+.16,.45,d2+.16,dark(wall,.62).getHex(),{b:.05});
    // roof terrace: floor, rim
    const fl=o.roof||R.pick(R()<.55?T.flat:T.tint||T.flat);B.box(cx,H-.22,cz,w2+.3,.22,d2+.3,lt,{b:.05});B.flat(cx,H+.012,cz,w2-.3,d2-.3,fl,0,0,-PI/2);
    if(S==='alpine')B.box(cx,H-.04,cz,w2+.24,.1,d2+.24,0xffffff,{b:.05});
    else for(const s of[-1,1]){B.box(cx+s*(w2/2),H,cz,.16,.17,d2+.2,lt,{b:.03});B.box(cx,H,cz+s*(d2/2),w2+.2,.17,.16,lt,{b:.03})}
    if((S==='balat'||S==='fair')&&w>4)for(let i=0;i<Math.floor(w2/1.2);i++){const yy=H-.42;B.geo(archT(),cx-w2/2+.6+i*1.2,yy,front+.02,T.roofs[i%T.roofs.length],0,0,0,0,0,1.1,.5,.7)}
    // windows
    const floors=Math.max(1,Math.floor((H-.6)/2.35)),fh=(H-.5)/floors;
    const sides=[[0,w2,cx,front-.06,0]];if(!o.noE)sides.push([PI/2,d2,cx+w2/2,cz,1]);if(!o.noW)sides.push([-PI/2,d2,cx-w2/2,cz,1]);
    const bay=S==='balat'&&w>=5&&floors>1&&R()<.75;const awn=R.pick(T.awn);
    for(const [ry,len,px,pz,side] of sides){
      const n=Math.max(1,Math.floor(len/1.55));B.push(px,0,pz,ry);
      for(let f=0;f<floors;f++)for(let i=0;i<n;i++){
        const x=(i-(n-1)/2)*(len/n),y=.35+f*fh+fh*.24,wh=Math.min(1.25,fh*.55);
        const door=!side&&f===0&&i===(n>>1);
        if(!side&&f===0){ // shop floor
          if(door){B.box(x,0,0,.95,1.75,.12,lt,{b:.02});B.box(x,0,.04,.74,1.62,.1,o.door||R.pick(T.door),{b:.02});B.box(x,1.2,.1,.5,.3,.02,T.glass,{b:0,em:.8})}
          else{B.box(x,.5,.0,len/n*.82,1.15,.1,lt,{b:.02});B.box(x,.58,.03,len/n*.82-.18,.98,.09,T.glass,{b:0,em:R()<.8?1:0})}
          continue}
        if(bay&&!side&&Math.abs(x)<len*.24)continue;
        const lit=R()<.62?1:.08;
        B.box(x,y-.07,0,.92,wh+.16,.09,lt,{b:.015});B.box(x,y,.03,.74,wh,.07,T.glass,{b:0,em:lit});
        B.box(x,y+wh*.5,.05,.74,.05,.05,lt,{b:0});
        if(S==='balat'&&R()<.8||S==='alpine'){const sc=awn;for(const s of[-1,1])B.box(x+s*.62,y-.03,.02,.3,wh+.06,.06,sc,{b:.01})}
        if(R()<.3&&S!=='metro'){B.box(x,y-.27,.16,.86,.2,.26,0xb5653a,{b:.03});for(let q=0;q<4;q++)B.ball(x-.3+q*.2,y-.02,.18,.13,S==='alpine'?0xffffff:R.pick([0xff5d8f,0xffd23f,0xff8a3a,T.leaf[0]]),{d:0})}
      }
      if(!side){
        if(R()<.72){const aw=len*.86,c=Math.round(aw/.42);for(let i=0;i<c;i++)B.box(-aw/2+(i+.5)*aw/c,1.9,.42,aw/c,.07,.95,i&1?0xffffff:awn,{b:0,rx:.42})}
        if(bay){const bw=len*.42,bh=fh*(floors-1)-.3;B.box(0,fh+.3,.5,bw,bh,1,dk,{b:.05});B.box(0,fh+.3+bh,.5,bw+.24,.14,1.2,lt,{b:.03});B.box(0,fh+.16,.45,bw+.1,.16,1,lt,{b:.03});for(let f=0;f<floors-1;f++)for(let i=0;i<2;i++){const xx=(i-.5)*bw*.48,yy=fh+.62+f*fh;B.box(xx,yy-.06,1,bw*.4,fh*.6+.12,.06,lt,{b:.01});B.box(xx,yy,1.02,bw*.4-.16,fh*.6,.05,T.glass,{b:0,em:R()<.7?1:.1})}}
        if(S==='market'||S==='fair'){const c=R.pick([0xff4f8b,0x27e8e0,0xffd84a,0x7dff8a]);if(R()<.75)B.box(len*.36,1.9,.42,.5,Math.min(H-2.2,2.8),.16,c,{b:.05,em:S==='market'?1.75:1.15});B.box(0,H-.6,.1,len*.6,.12,.08,R.pick([0xff4f8b,0x27e8e0,0xffd84a]),{b:.03,em:S==='market'?1.9:1.2})}
      }
      B.pop();
    }
    // things on the roof
    const n=o.bare?0:R.i(1,3);
    for(let i=0;i<n;i++){const x=cx+R.r(-.5,.5)*(w2-2.4),z=cz+R.r(-.5,.1)*(d2-2.4),q=R.i(0,S==='metro'?3:5);
      if(q===0){B.cyl(x,H,z,.5,.5,.9,0x8d98a5,{s:12,ao:.3});B.cyl(x,H+.9,z,.55,.1,.25,0x6d7885,{s:12})}
      else if(q===1){B.box(x,H,z,.62,1.15,.62,0xc0704a,{ao:.2});B.box(x,H+1.1,z,.8,.16,.8,lt,{b:.03})}
      else if(q===2){B.box(x,H,z,1.1,.6,.9,0xdadfe6,{b:.06,ao:.2});B.cyl(x,H+.6,z,.33,.33,.06,0x59626e,{s:12})}
      else if(q===3){B.cyl(x,H,z,.03,.03,1.7,0x59626e,{s:4});for(let k=0;k<3;k++)B.box(x,H+1.1+k*.25,z,.8-k*.2,.04,.04,0x59626e,{b:0})}
      else if(q===4){const ww=Math.min(3,w2-2);for(const s of[-1,1])B.cyl(cx+s*ww/2,H,z,.04,.04,1.4,0x8a6a4a,{s:5});B.box(cx,H+1.32,z,ww,.02,.02,0xffffff,{b:0});for(let k=0;k<4;k++)B.box(cx-ww/2+.4+k*ww/4.4,H+.72,z,.5,.6,.03,R.pick([0xffffff,0xff8a8a,0x8ac8ff,0xffe08a]),{b:0})}
      else{B.box(x,H,z,1.1,.3,.6,0x9a6a42,{ao:.2});for(let k=0;k<5;k++)B.ball(x-.4+k*.2,H+.42,z,.2,R.pick(T.leaf),{d:1})}}
    if(!o.nopot&&R()<.6)for(let i=0;i<R.i(1,3);i++)C.props.push({t:T.style==='alpine'?'gnome':'pot',x:cx+(R()-.5)*(w2-1),z:front-.45,y:H,ry:0});
    return {cx,cz,H,front};
  };
  const sideHouses=(g0,len,hmin,hmax,depth=8)=>{
    for(const s of[-1,1]){let g=g0;while(g<g0+len-4){const d=Math.min(R.i(6,9),g0+len-g),w=R.i(depth-2,depth);if(d<4)break;const H=R.r(hmin,hmax);
      const h=house(s<0?-lx:lx-w,g,w,d,Math.round(H*2)/2,{noE:s>0,noW:s<0});
      W.set(s<0?-lx+w:lx-w-2,g,2,d,0,1);C._roofs.push({x:h.cx,z:h.cz,H:h.H,w,d});g+=d;if(R()<.6)g+=1}}
  };C._roofs=[];
  const furnish=(g0,len,half,dens)=>{ // street furniture along both edges, cars in the middle
    const st=T.style;const small={balat:['bin','crate','barrel','bench','table','pot','sign','melon','post'],market:['vend','crate','bin','sign','table','lantern','barrel'],alpine:['snowman','gnome','bench','barrel','crate','sign','post'],fair:['popcorn','balloons','table','bench','bin','sign','melon'],metro:['news','bin','hydrant','cone','bench','post','sign']}[st];
    const big={balat:['tree','cart','lamp','tree'],market:['tree','lantern','cart','lamp'],alpine:['tree','lamp','tree','cart'],fair:['balloons','popcorn','tree','lamp'],metro:['tree','lamp','cart','hydrant']}[st];
    for(let g=g0+1;g<g0+len;g+=2)for(const s of[-1,1]){if(R()>dens)continue;const x=s*(half-R.r(.7,1.7));if(free(x,g))put(R()<.36?R.pick(big):R.pick(small),x,g+R.r(-.4,.4),R()*6.28)}
    for(let g=g0+2;g<g0+len-1;g+=3)if(R()<dens*.8){const x=R.r(-half*.62,half*.62);if(free(x,g))put(R.pick(small),x,g,R()*6.28)}
    for(let g=g0+4;g<g0+len-4;g+=7)if(R()<dens*.95){const x=(R()<.5?-1:1)*R.r(2.6,4.4);if(free(x,g,1.2,2.2))put('car',Math.round(x),Math.round(g),0,R.pick([0xf7c52e,0x4fb3e8,0xf26d5b,0xffffff,0x7ed0a0,0xc58af0]))}
  };
  const folks=(g0,len,n)=>{for(let i=0;i<n;i++){for(let k=0;k<8;k++){const x=R.r(-7,7),g=g0+R()*len;if(free(x,g)){C.humans.push({x,z:-g});break}}}};
  const strayLine=(g0,len,total,k)=>{for(let i=0;i<k;i++){const n=Math.round(total/k)+(i?0:total-Math.round(total/k)*k);for(let q=0;q<14;q++){const x=R.r(-6.5,6.5),g=g0+(i+.5)/k*len+R.r(-1.5,1.5);if(free(x,g,1.3,1.3)&&!C.props.some(p=>Math.hypot(p.x-x,p.z+g)<2.2+(p.t==='car'?1:0)+(p.t==='tram'?3:0))){stray(x,-g,0,n);break}if(q===13)stray(0,-(g0+(i+.5)/k*len),0,n)}}};
  const roofPrize=(kind)=>{const l=C._roofs.filter(q=>!q.used&&q.H<=heightFor(avail*.8,1.6)&&q.H>2.2);if(!l.length)return;const q=R.pick(l);q.used=1;if(kind==='cats'){stray(q.x,q.z,q.H,Math.max(6,Math.round(avail*.16)),Math.min(q.w,q.d)*.3)}else if(kind==='gold')C.gold={x:q.x,y:q.H,z:q.z};else C.pickups.push({k:kind,x:q.x,y:q.H,z:q.z})};
  const grow=1.32; // how much the herd can grow in each street
  for(let si=0;si<plan.secs.length;si++){
    const s=plan.secs[si],len=LEN[s],g0=b,mid=g0+len/2;C._roofs=[];
    if(s==='start'){
      sideHouses(g0,len,3,5.5,9);W.set(-6,g0+3,12,10,0,3);put('lamp',-6.5,g0+4);put('lamp',6.5,g0+4);C.startZ=-(g0+5);
      if(plan.n>1){put('bench',5,g0+11,PI);put(T.style==='alpine'?'snowman':'cart',-5.6,g0+11,.4)}
      if(plan.n===1){stray(0,-(g0+13),0,6);put('crate',3.6,g0+12);put('barrel',4.7,g0+12.6);put('bin',-4,g0+13)}
      flush();
    }else if(s==='street'||s==='guard'){
      sideHouses(g0,len,2.5,plan.n===1?5:8,8);
      const add=Math.round(avail*(grow-1)+12+plan.n*.5);
      if(s==='street'&&R()<.6&&T.style!=='market'||plan.n===1){const tx=0;if(plan.n>1)C.props.push({t:'tram',x:tx,z:-(g0+15),y:0,ry:0})}
      strayLine(g0+1,len-3,add,Math.min(5,2+Math.floor(add/9)));furnish(g0,len,9,.85);
      C.boxes.push({x:R.r(-4,4),z:-(g0+R.r(9,20)),n:Math.round(8+avail*.12)});{const q=C.boxes[C.boxes.length-1];q.n=Math.max(3,Math.min(q.n,Math.round((cap-avail)*.35)));avail+=q.n}
      if(s==='guard'){const nd=need(.42,12);C.dogs.push({x:-2.5,z:-(g0+len-7),need:nd},{x:3.5,z:-(g0+len-4),need:Math.round(nd*1.1)});}
      folks(g0,len,plan.n===1?3:5);if(plan.n>1){roofPrize('cats');roofPrize('bat')}if(!C.gold&&(plan.n===1||R()<.5))roofPrize('gold');
      flush();
    }else if(s==='market'){
      sideHouses(g0,len,3,7,7);W.set(-9,g0+4,18,22,0,3);
      for(let g=g0+6;g<g0+25;g+=6)for(const x of[-6,-1,4]){if(R()<.15)continue;W.set(x,g,3,2,1.1,9);stall(B,x+1.5,-(g+1),R,T);C.props.push({t:T.style==='alpine'?'gnome':'pot',x:x+.6,z:-(g+1),y:1.1,ry:0});if(R()<.5)C.props.push({t:'bin',x:x+2.5,z:-(g+1),y:1.1,ry:0})}
      strayLine(g0+1,len-3,Math.round(avail*.35+12),4);furnish(g0,len,10,.55);folks(g0,len,7);
      C.boxes.push({x:0,z:-(g0+15.5),n:Math.round(9+avail*.12)});{const q=C.boxes[C.boxes.length-1];q.n=Math.max(3,Math.min(q.n,Math.round((cap-avail)*.35)));avail+=q.n}roofPrize('bat');if(!C.gold)roofPrize('gold');flush();
    }else if(s==='wall'){
      const nd=need(plan.n<3?.45:.56,10),H=Math.max(2.6,Math.round(heightFor(nd,1.6)*2)/2);
      W.set(-lx,g0,lx*2,8,0,3);const ws=[6,6,10,6,6];let x=-lx;const lowAt=2;
      ws.forEach((w,i)=>{house(x,g0+9,w,7,i===lowAt?H:H+R.r(2.5,4.5)|0||H+3,{noE:i<4,noW:i>0,bare:i===lowAt,wall:i===lowAt?T.awn[2]:undefined});x+=w});
      C.gates.push({kind:'wall',x:0,z:-(g0+9),y:H,need:catsFor(H+.15,1.6)});C.labels.push({x:0,y:H+1.3,z:-(g0+9.5),need:catsFor(H+.15,1.6)});
      stray(-3,-(g0+12.5),H,Math.round(6+avail*.06),1.2);stray(3,-(g0+12.5),H,Math.round(6+avail*.06),1.2);
      furnish(g0,7,14,.7);strayLine(g0+1,5,8,1);strayLine(g0+17,4,6,1);if(plan.n>4&&R()<.7)C.pads.push({x:-9,z:-(g0+7.5),H:H+4.2});
      flush();
    }else if(s==='river'){
      const nd=need(.6,16),w=9,rb=g0+13;sideHouses(g0,9,3,6,8);sideHouses(rb+w+1,7,3,6,8);W.set(-9,g0+4,18,9,0,3);
      W.set(-lx-5,rb,(lx+5)*2,w,-9,4);
      strayLine(g0+1,7,Math.round(avail*.15+8),2);furnish(g0,10,9,.7);
      const x=R.i(-3,3);W.set(x-2,rb-5,4,4,13,9);{const t={x,z:-(rb-3),g:rb-5,H:13,need:nd,w:4,span:w};C.towers.push(t);C.labels.push(t.lab={x,y:8.5,z:-(rb-5),need:nd})}
      strayLine(rb+w+2,6,8,1);C.boats.push({x:R.r(-12,-7),z:-(rb+w/2),ry:PI/2+.2},{x:R.r(8,12),z:-(rb+w/2+1),ry:PI/2-.3});flush();
    }else if(s==='hop'){
      const nd=need(.5,12),H=Math.max(2.5,Math.min(4.5,Math.round(heightFor(nd,1.6)*2)/2));
      sideHouses(g0,7,3,6,7);W.set(-9,g0,18,8,0,3);W.set(-lx-5,g0+9,(lx+5)*2,len-15,-9,4);
      house(-5,g0+7,10,4,H,{bare:1,nopot:1,wall:T.awn[2]});C.labels.push({x:0,y:H+1.3,z:-(g0+7.5),need:catsFor(H+.15,1.6)});C.gates.push({kind:'wall',x:0,z:-(g0+7),y:H,need:catsFor(H+.15,1.6)});
      let g=g0+14,xx=0;const n=2;for(let i=0;i<n;i++){const w=6,nx=[-3,0,-4,1][R.i(0,3)]|0;house(nx-1,g,w,4,Math.max(2,H-(i+1)*.5),{bare:1,nopot:1});stray(nx+2,-(g+2),Math.max(2,H-(i+1)*.5),Math.round(5+avail*.05),1.2);if(i===0)C.pickups.push({k:'bat',x:nx+2,y:H-.5,z:-(g+2)});g+=4+3;xx=nx}
      W.set(-9,g,18,g0+len-g,0,3);C.boats.push({x:-12,z:-(g0+16),ry:.4},{x:12,z:-(g0+20),ry:-.5});furnish(g,g0+len-g,8,.8);flush();
    }else if(s==='final'){
      const nd=need(plan.n===1?.72:.66,16),H=Math.max(plan.n===1?5:5.5,heightFor(nd,1));
      W.set(-lx,g0,lx*2,len-4,0,3);sideHouses(g0+2,len-8,3,8,7);
      strayLine(g0+1,8,Math.round(avail*.12+8),2);furnish(g0,len-6,10,.45);folks(g0+8,14,7);
      C.final={x:0,z:-(g0+17),y:H+.4,need:catsFor(H-.75,1)};C.labels.push(C.final.lab={x:0,y:H+4.3,z:-(g0+17),need:C.final.need,fish:1});
      B.cyl(0,0,-(g0+17),4.2,4.2,.12,T.trim,{s:40});B.cyl(0,.1,-(g0+17),3.8,3.8,.06,T.awn[2],{s:40});B.cyl(0,.14,-(g0+17),1.6,1.6,.06,T.trim,{s:30});
      // a row of tall houses closes the city
      let x=-lx;while(x<lx){const w=Math.min(R.i(5,7),lx-x);if(w<3)break;house(x,g0+len-7,w,6,R.i(8,13),{noE:1,noW:1});x+=w}
      flush();
    }
    b+=len;
  }
  C.total=avail;C.endG=b;
  C.ground=ground(W,T,C,R);C.sea=null;
  return C;
}
let _a;function archT(){if(!_a){_a=new THREE.CylinderGeometry(.5,.5,1,8,1,false,0,PI);_a.rotateZ(PI/2);_a.rotateY(0);_a.rotateZ(PI/2)}return _a}
function stall(B,x,z,R,T){const c=R.pick(T.awn);B.box(x,0,z,2.9,.95,1.8,0xb98050,{ao:.3,b:.05});B.box(x,.95,z,3,.14,1.95,0xe8c89a,{b:.03});B.box(x,.1,z+.93,2.7,.7,.04,c,{b:.01});
  const f=R.pick([[0xff8a2e,0xff5a3a],[0x6fc04a,0xb8e05a],[0xe8403a,0xff7a6a],[0x9a5cd8,0xd88af0],[0xffd23f,0xfff0a0]]);for(let i=0;i<14;i++)B.ball(x-1.2+(i%7)*.4,1.17,z+.35+(i>6?.4:0),.17,f[i&1],{d:1})}

// ------- ground: painted tiles on the dry cells, stone sides down to the water
function ground(W,T,C,R){
  const L=W.L,px=Math.min(22,Math.floor(4096/L)),cv=document.createElement('canvas');cv.width=GW*px;cv.height=L*px;const g=cv.getContext('2d');
  const at=(a,b)=>a<0||a>=GW||b<0||b>=L?-1:W.ty[a+b*GW],wet=(a,b)=>a<0||a>=GW||b<0||b>=L||W.h[a+b*GW]<-5;
  g.fillStyle=T.road;g.fillRect(0,0,cv.width,cv.height);
  const Y=b=>(L-1-b)*px;
  for(let b=0;b<L;b++)for(let a=0;a<GW;a++){
    const t=at(a,b),x=a*px,y=Y(b);let c=(a+b)%2?T.road:T.road2;
    if(t===1)c=(a+b)%2?T.walk:T.walk2;else if(t===3)c=((a>>1)+(b>>1))%2?T.plaza:T.plaza2;else if(t===9)c=T.walk2;
    g.fillStyle=c;g.fillRect(x,y,px,px);
    if(t===0){g.globalAlpha=.55;g.fillStyle=(a*7+b*13)%3?T.road:T.road2;for(let q=0;q<2;q++)for(let p=0;p<2;p++){g.fillStyle=((a*2+p)*5+(b*2+q)*3)%4<2?T.road:T.road2;g.beginPath();g.roundRect(x+p*px/2+.8,y+q*px/2+.8,px/2-1.6,px/2-1.6,px*.12);g.fill()}g.globalAlpha=1}
    if(t===1||t===3){g.strokeStyle='rgba(70,40,60,.10)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,px-1,px-1)}
  }
  // soft shade where houses and the sea edge meet the ground
  g.fillStyle='rgba(60,30,70,.16)';for(let b=0;b<L;b++)for(let a=0;a<GW;a++){if(W.h[a+b*GW]!==0)continue;const x=a*px,y=Y(b);
    const h=(p,q)=>p>=0&&p<GW&&q>=0&&q<L&&W.h[p+q*GW]>1.5;for(let k=1;k<=3;k++){const e=px*.14*k;if(h(a-1,b))g.fillRect(x,y,e,px);if(h(a+1,b))g.fillRect(x+px-e,y,e,px);if(h(a,b+1))g.fillRect(x,y,px,e);if(h(a,b-1))g.fillRect(x,y+px-e,px,e)}
    if(wet(a-1,b)||wet(a+1,b)||wet(a,b+1)||wet(a,b-1)){g.fillStyle='#'+hex(T.trim).getHexString();const e=px*.32;if(wet(a-1,b))g.fillRect(x,y,e,px);if(wet(a+1,b))g.fillRect(x+px-e,y,e,px);if(wet(a,b+1))g.fillRect(x,y,px,e);if(wet(a,b-1))g.fillRect(x,y+px-e,px,e);g.fillStyle='rgba(60,30,70,.16)'}}
  // at night every shop front and lamp leaves a pool of coloured light on the stones
  if(T.night>.3){const pool=(x,b,r,c,a)=>{const X=(x+OX)*px,Yy=(L-b)*px,q=g.createRadialGradient(X,Yy,0,X,Yy,r*px);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.globalAlpha=a*T.night;g.fillStyle=q;g.fillRect(X-r*px,Yy-r*px,r*2*px,r*2*px);g.globalCompositeOperation='source-over';g.globalAlpha=1};
    const cs=T.style==='market'?['#ff4f9b','#27c8e0','#ffb84a','#9a5cff']:['#ffb45a','#ffcf7a'];const rr=rng(L+3);
    for(const p of C.props)if(p.t==='lamp'||p.t==='lantern'||p.t==='vend')pool(p.x,-p.z,4.6,p.t==='lamp'?'#ffcf8a':cs[rr.i(0,cs.length-1)],.75);
    for(let b=3;b<L-2;b++)for(let a=1;a<GW-1;a++){if(W.h[a+b*GW]!==0)continue;if(W.h[a+(b+1)*GW]>2&&rr()<.3||(W.h[a-1+b*GW]>2||W.h[a+1+b*GW]>2)&&rr()<.1)pool(a-OX+.5,b+.4,3+rr()*2,cs[rr.i(0,cs.length-1)],.55)}}
  // paint: a trail of paw prints leads the way, plus stains, leaves, zebra crossings
  const r=rng(L*31+7);
  for(let i=0;i<L*3;i++){const a=r()*GW,b=r()*L;if(W.hRaw(a-OX,-b)!==0)continue;g.globalAlpha=.10+r()*.1;g.fillStyle=r()<.5?'#5a3a5a':'#ffffff';g.beginPath();g.ellipse(a*px,(L-b)*px,px*(.1+r()*.5),px*(.08+r()*.3),r()*3,0,7);g.fill()}g.globalAlpha=1;
  if(T.style==='metro'||T.style==='balat')for(const G of C.gates.length?[C.gates[0].z]:[]){}
  g.globalAlpha=.5;g.fillStyle='#ffffff';for(let b=6;b<C.endG-18;b+=2.3){const x0=Math.sin(b*.33)*1.6+((b/2.3|0)&1?.34:-.34);if(W.hRaw(x0,-b)!==0||W.hRaw(x0,-b-1)!==0)continue;paw(g,(x0+OX)*px,(L-b)*px,px*.3)}g.globalAlpha=1;
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;
  const P=[],U=[],N=[],I=[];const quad=(x0,x1,b0,b1)=>{const n=P.length/3;P.push(x0-OX,0,-b0,x1-OX,0,-b0,x1-OX,0,-b1,x0-OX,0,-b1);for(let i=0;i<4;i++)N.push(0,1,0);U.push(x0/GW,b0/L,x1/GW,b0/L,x1/GW,b1/L,x0/GW,b1/L);I.push(n,n+1,n+2,n,n+2,n+3)};
  for(let b=0;b<L;b++){let s=-1;for(let a=0;a<=GW;a++){const d=a<GW&&W.h[a+b*GW]>-5;if(d&&s<0)s=a;if(!d&&s>=0){quad(s,a,b,b+1);s=-1}}}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));geo.setIndex(I);
  // quay walls
  const q=new Builder();const side=(x,z,ry)=>{q.push(x,0,z,ry);q.flat(0,-.8,0,1.001,1.6,T.quay);q.flat(0,-1.1,.004,1.001,.3,dark(T.quay,.7).getHex());q.pop()};
  for(let b=0;b<L;b++)for(let a=0;a<GW;a++){if(W.h[a+b*GW]<-5)continue;const x=a-OX+.5,z=-b-.5;if(wet(a,b-1))side(x,z+.5,0);if(wet(a,b+1))side(x,z-.5,PI);if(wet(a+1,b))side(x+.5,z,PI/2);if(wet(a-1,b))side(x-.5,z,-PI/2)}
  // distance to land, for foam
  const pad=24,w=GW+pad*2,h=L+pad*2,d=new Float32Array(w*h).fill(99);for(let b=0;b<L;b++)for(let a=0;a<GW;a++)if(W.h[a+b*GW]>-5)d[a+pad+(b+pad)*w]=0;
  for(let k=0;k<2;k++){for(let y=1;y<h;y++)for(let x=1;x<w-1;x++){const i=x+y*w;d[i]=Math.min(d[i],d[i-1]+1,d[i-w]+1,d[i-w-1]+1.4,d[i-w+1]+1.4)}for(let y=h-2;y>=0;y--)for(let x=w-2;x>0;x--){const i=x+y*w;d[i]=Math.min(d[i],d[i+1]+1,d[i+w]+1,d[i+w+1]+1.4,d[i+w-1]+1.4)}}
  const u8=new Uint8Array(w*h);for(let i=0;i<u8.length;i++)u8[i]=Math.min(255,d[i]*20);const dt=new THREE.DataTexture(u8,w,h,THREE.RedFormat);dt.magFilter=dt.minFilter=THREE.LinearFilter;dt.unpackAlignment=1;dt.needsUpdate=true;
  return {geo,tex,quay:q.build(),shore:dt,shoreRect:[-OX-pad,pad,w,h]};
}
function paw(g,x,y,s){g.beginPath();g.ellipse(x,y+s*.25,s*.42,s*.36,0,0,7);g.fill();for(const [a,b] of[[-.45,-.25],[-.17,-.55],[.17,-.55],[.45,-.25]]){g.beginPath();g.ellipse(x+a*s,y+b*s,s*.17,s*.22,0,0,7);g.fill()}}

// ------- the tower that falls and becomes a bridge
export function towerGeo(T,H,seed){
  const b=new Builder(),R=rng(seed),st=T.style;
  if(st==='balat'||st==='alpine'){
    const s=st==='alpine'?0xb9c4d6:0xe3c9a0,s2=dark(s,.84).getHex();b.cyl(0,0,0,2,1.85,.9,s2,{s:18,ao:.2});b.cyl(0,.9,0,1.75,1.62,H-4.4,s,{s:18});
    for(let y=1.6;y<H-4;y+=.8)for(let i=0;i<9;i++)if(R()<.5){const a=(i+(y*1.25|0)%2*.5)/9*6.283;b.box(Math.cos(a)*1.66,y,Math.sin(a)*1.66,.2,.34,.62,R()<.5?s2:dark(s,1.06).getHex(),{b:.03,ry:-a})}
    for(let k=0;k<3;k++)for(let i=0;i<6;i++){const a=i/6*6.283+.3;b.box(Math.cos(a)*1.66,2.6+k*2.3,Math.sin(a)*1.66,.22,.9,.42,T.glass,{b:.05,ry:-a,em:1})}
    b.cyl(0,H-3.6,0,1.7,2.1,.45,T.trim,{s:18});b.cyl(0,H-3.15,0,1.75,1.75,1.5,s,{s:18});for(let i=0;i<10;i++){const a=i/10*6.283;b.box(Math.cos(a)*1.7,H-2.95,Math.sin(a)*1.7,.2,1,.45,T.glass,{b:.05,ry:-a,em:1});b.cyl(Math.cos(a)*2.02,H-3.15,Math.sin(a)*2.02,.05,.05,.5,T.trim,{s:5})}
    b.cyl(0,H-1.65,0,2.15,.06,3,st==='alpine'?0xffffff:T.roofs[1],{s:18});b.cyl(0,H-1.7,0,2.2,2.2,.14,T.trim,{s:18});b.ball(0,H+1.5,0,.2,0xffd23f,{em:.6});b.cyl(0,H+1.5,0,.04,.03,.9,0xffd23f,{s:5});
  }else if(st==='market'){
    b.box(0,0,0,3.7,1,3.7,0x3d3570,{ao:.2});for(let k=0;k<5;k++){const w=3.2-k*.28,y=1+k*2.25;b.box(0,y,0,w,1.8,w,k&1?0x8a3f6f:0x5b4a9c,{b:.06});for(let i=0;i<3;i++)for(const s of[1,-1]){b.box((i-1)*w*.3,y+.45,s*w/2,w*.2,.9,.06,0xffd27a,{em:1.7,b:.01});b.box(s*w/2,y+.45,(i-1)*w*.3,.06,.9,w*.2,0xffd27a,{em:1.7,b:.01})}b.cyl(0,y+1.75,0,w*.95,w*.55,.55,0xff4f8b,{s:4,ry:PI/4,em:.5});for(const a of[1,-1])for(const c of[1,-1])b.ball(a*w*.62,y+1.6,c*w*.62,.16,0xffd84a,{em:1.9,d:1})}b.cyl(0,H-.8,0,.5,.02,1.8,0xffd84a,{s:8,em:1.5});
  }else if(st==='fair'){
    for(let k=0;k<9;k++)b.cyl(0,k*1.25,0,1.5-k*.05,1.45-k*.05,1.27,k&1?0xffffff:0xff4058,{s:20});b.cyl(0,H-1.8,0,2,2,.3,0xffc145,{s:20});for(let i=0;i<12;i++){const a=i/12*6.283;b.ball(Math.cos(a)*2,H-1.65,Math.sin(a)*2,.16,0xfff2a0,{em:1.9,d:1})}b.cyl(0,H-1.5,0,1.7,.05,2.4,0x34c3c9,{s:20});b.ball(0,H+1.1,0,.35,0xffd23f,{em:1.4});b.cyl(0,0,0,2,2,.8,0xb765e0,{s:20});
  }else{
    for(const x of[-1,1])for(const z of[-1,1])b.box(x*1.3,0,z*1.3,.24,H-3.6,.24,0xf2a92c,{b:.03});for(let k=0;k<5;k++){const y=.6+k*1.8;for(const s of[-1,1]){b.box(0,y,s*1.3,2.6,.16,.16,0xf2a92c,{b:.02});b.box(s*1.3,y,0,.16,.16,2.6,0xf2a92c,{b:.02});b.box(0,y+.85,s*1.3,.12,.12,3,0xd98f1c,{b:.01,rz:.6*(k&1?1:-1),ry:PI/2*0,rx:0})}}
    b.cyl(0,H-3.6,0,1.95,1.95,3,0xe8ecf3,{s:22,ao:.15});b.cyl(0,H-2.9,0,1.97,1.97,.9,0xe8483f,{s:22});b.cyl(0,H-.6,0,2.05,.2,1.1,0x7f8aa3,{s:22});b.cyl(0,H-3.8,0,2.1,2.1,.22,0x7f8aa3,{s:22});
  }
  return b.build();
}
export function fishGeo(){ // the big prize: a fat golden fish balloon
  const b=new Builder(),g=0xffb52e,g2=0xff8a1f;
  b.ball(0,0,0,1.55,g,{sx:1.45,sy:1,sz:.92,d:4,em:.18});b.ball(1.0,-.12,0,1.12,0xffd36a,{sx:1.1,sy:.86,sz:.9,d:3,em:.18});
  for(const s of[-1,1]){b.ball(1.35,.42,s*.98,.36,0xffffff,{d:2,em:.3});b.ball(1.5,.44,s*1.17,.2,0x1c1626,{d:2});b.ball(1.58,.52,s*1.3,.07,0xffffff,{d:1,em:1.5});
    b.geo(fin(),-.1,-.35,s*1.32,g2,.2,0,0,s*.7,0,1,1,1);
    for(let i=0;i<9;i++)b.ball(-.35-(i%3)*.45,.5-(i/3|0)*.48,s*(1.36-(i%3)*.17-Math.abs(.5-(i/3|0)*.48)*.24),.2,g2,{sz:.28,d:1,em:.2})}
  b.geo(fin(),-.1,1.35,0,g2,.2,0,0,0,.2,1.5,1.3,1);b.geo(fin(),-2.3,.5,0,g2,.2,0,0,0,1.2,1.5,1.7,1);b.geo(fin(),-2.3,-.5,0,g2,.2,0,0,0,2.1,1.5,1.7,1);
  b.geo(new THREE.TorusGeometry(.26,.1,8,16),2.42,-.2,0,0xff6a5a,.2,0,PI/2);
  for(let i=-2;i<=2;i++)b.geo(new THREE.TorusGeometry(1.52*Math.cos(i*.26)*1.0,.035,6,40),i*.55,0,0,0xfff0c0,.4,0,PI/2,0,0,.92/1,1,1);
  return b.build();
}
let _f;function fin(){if(!_f){const s=new THREE.Shape();s.moveTo(-.5,0);s.quadraticCurveTo(-.7,.75,.05,.95);s.quadraticCurveTo(.25,.45,.5,0);s.closePath();_f=new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2,steps:1});_f.translate(0,0,-.07);_f.computeVertexNormals()}return _f}
