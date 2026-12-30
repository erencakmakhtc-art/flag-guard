// The five places. Each one is written down with a small builder: ground, walls, furniture (what cannot be worn) and the heaps of things that can.
import * as G from './terrain.js';import {KINDS} from './data.js';
const {rng,noise,smooth}=G,PI=Math.PI,cl=(x,a,b)=>x<a?a:x>b?b:x;
class B{
  constructor(W,D,seed){this.W=W;this.D=D;this.R=rng(seed);this.props={};this.objs=[];this.cols=[];this.trees=[];this.lights=[];this.flames=[];this.bunt=[];this.zones=[];this.feet=[];this.purse=[];this.spin=[];this.sound=[]}
  rr(a,b){return a+(b-a)*this.R()}
  p(k,x,z,yaw=0,s=1,o={}){(this.props[k]=this.props[k]||[]).push({x,y:o.y??null,z,yaw,s,team:o.team??2});return this}
  circ(x,z,r,h=2){this.cols.push({x,z,r,h});this.feet.push(['c',x,z,r]);return this}
  box(x,z,hw,hd,yaw=0,h=3,o={}){this.cols.push({x,z,hw,hd,c:Math.cos(yaw),s:Math.sin(yaw),r:Math.hypot(hw,hd),h});if(!o.air)this.feet.push(['b',x,z,hw,hd,yaw]);return this}
  // furniture with its own solid shape
  put(k,x,z,yaw=0,s=1,o={}){this.p(k,x,z,yaw,s,o);const F=FORM[k];if(!F)return this;const c=Math.cos(yaw),q=Math.sin(yaw);for(const f of F){const X=x+(f[1]*c+f[2]*q)*s,Z=z+(-f[1]*q+f[2]*c)*s;f[0]==='c'?this.circ(X,Z,f[3]*s,f[4]):this.box(X,Z,f[3]*s,f[4]*s,yaw,f[5])}if(k==='lamp'){const X=x+Math.cos(yaw)*.48*s,Z=z-Math.sin(yaw)*.48*s;this.lights.push([X,Z,7.5,[1,.55,.20],1.0,2.6*s])}if(k==='bonfire'){this.lights.push([x,z,13,[1,.5,.18],1.9,1]);this.flames.push([x,.45,z,1.5])}if(k==='brazier'){this.lights.push([x,z,7,[1,.5,.18],1.2,1.5]);this.flames.push([x,o.fy??1.25,z,.55])}return this}
  free(x,z,r,pad=.1){if(Math.abs(x)>this.W-r-.3||Math.abs(z)>this.D-r-.3)return false;for(const c of this.cols){const dx=x-c.x,dz=z-c.z;if(c.hw===undefined){if(Math.hypot(dx,dz)<c.r+r+pad)return false}else{if(Math.hypot(dx,dz)>c.r+r+pad)continue;const u=Math.max(0,Math.abs(dx*c.c-dz*c.s)-c.hw),v=Math.max(0,Math.abs(dx*c.s+dz*c.c)-c.hd);if(Math.hypot(u,v)<r+pad)return false}}for(const o of this.objs)if(Math.hypot(x-o.x,z-o.z)<KINDS[o.k].r+r+pad)return false;for(const q of this.keep||[])if(Math.hypot(x-q[0],z-q[1])<q[2]+r)return false;return true}
  obj(k,x,z,yaw){if(!this.free(x,z,KINDS[k].r,.02))return false;this.objs.push({k,x,z,yaw:yaw??this.rr(-PI,PI)});return true}
  // a heap: the first ones stand close together, the others stray from it
  heap(k,x,z,n,R=2.2,yaw=null){const r=KINDS[k].r;let done=0;for(let t=0;t<n*16&&done<n;t++){const q=Math.sqrt((done+.4)/n)*R,a=this.rr(0,2*PI),X=x+Math.cos(a)*(q+this.rr(-.3,.3)),Z=z+Math.sin(a)*(q+this.rr(-.3,.3));if(!this.free(X,Z,r,this.rr(.05,.32)))continue;this.objs.push({k,x:X,z:Z,yaw:yaw===null?this.rr(-PI,PI):yaw+this.rr(-.25,.25)});done++}return this}
  row(k,x0,z0,x1,z1,n,j=.06,yaw=null){for(let i=0;i<n;i++){const t=n>1?i/(n-1):.5,X=x0+(x1-x0)*t+this.rr(-j,j),Z=z0+(z1-z0)*t+this.rr(-j,j);if(this.free(X,Z,KINDS[k].r,-.02))this.objs.push({k,x:X,z:Z,yaw:yaw===null?this.rr(-PI,PI):yaw+this.rr(-.12,.12)})}return this}
  // strays all over the place
  stray(ks,n){for(let t=0,d=0;t<n*30&&d<n;t++){const k=ks[this.R()*ks.length|0],x=this.rr(-this.W+1.5,this.W-1.5),z=this.rr(-this.D+1.5,this.D-1.5);if(!this.free(x,z,KINDS[k].r,.7))continue;this.objs.push({k,x,z,yaw:this.rr(-PI,PI)});d++}return this}
  zone(name,x,z,r=6){this.zones.push({name,x,z,r});return this}
  tree(x,z,s=1,v){this.trees.push({x,z,s,v:v??(this.R()*4|0)});return this}
  flags(...P){this.bunt.push(P);return this}
}
// what stands in the way: ['c',x,z,r,h] or ['b',x,z,half width,half depth,h], in the thing's own frame
const FORM={house0:[['b',0,0,2.6,2.2,6]],house1:[['b',0,0,3.0,2.3,6]],house2:[['b',0,0,2.6,2.1,5]],well:[['c',0,0,1.05,2.4]],stallA:[['b',0,.42,1.6,.55,1.0]],stallB:[['b',0,.42,1.6,.55,1.0]],stallC:[['b',0,.42,1.6,.55,1.0]],table:[['b',0,0,1.3,.45,.9]],feast:[['b',0,0,2.25,.55,1.0]],bench:[['b',0,0,1.1,.2,.5]],lamp:[['c',0,0,.16,3]],fountain:[['c',0,0,2.62,2.4]],hedge:[['b',0,0,2.0,.5,1.7]],hedgep:[['b',0,0,.6,.6,2.6]],bed:[['b',0,0,1.72,.82,.5]],arch:[['b',-1.35,.3,.12,.4,2.4],['b',1.35,.3,.12,.4,2.4]],palace:[['b',0,0,13.2,3.2,9],['c',-13.6,0,2.1,9],['c',13.6,0,2.1,9]],barn:[['b',0,-.3,4.9,3.5,7],['b',-3.1,4.0,1.0,.3,3.5],['b',3.1,4.0,1.0,.3,3.5]],cask:[['b',0,0,1.0,.9,1.95]],wagon:[['b',0,0,1.15,1.75,2.3]],cart:[['b',0,0,1.0,1.4,1.3]],trough:[['b',0,0,.98,.34,.6]],logs:[['b',0,0,1.05,.95,1.2]],sign:[['c',0,0,.14,2.2]],cage:[['b',0,0,2.75,2.75,3]],bell:[['b',0,0,1.25,.5,3.4]],sled:[['b',0,.1,.5,1.15,.8]],fir0:[['c',0,0,.5,6]],fir1:[['c',0,0,.42,5]],bonfire:[['c',0,0,1.15,.8]],stage:[['b',0,0,3.05,1.75,1.0]],tent:[['c',0,0,1.9,3]],tentbig:[['c',0,0,2.9,4]],brazier:[['c',0,0,.42,1.3]],fence:[['b',0,0,1.8,.12,1.1]],mill:[['c',0,0,3.0,9]],rock0:[['c',0,0,.9,1.4]],rock1:[['c',0,0,.9,1.4]],rock2:[['c',0,0,.9,1.4]],ctower:[['c',0,0,2.6,9]]};
// castle wall from a to b, eight metres a piece
function wall(b,x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/8),a=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){const t=(i+.5)/n;b.p('cwall',x0+(x1-x0)*t,z0+(z1-z0)*t,a)}b.box((x0+x1)/2,(z0+z1)/2,L/2,.75,a,5)}
// a fence from a to b, with gaps left open where o.gap says so (0..1 along the way)
function rail(b,x0,z0,x1,z1,o={}){const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/3.45)),a=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){const t=(i+.5)/n;if(o.gap!==undefined&&Math.abs(t-o.gap)<.5/n+.01)continue;const x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;o.out?b.p('fence',x,z,a):b.put('fence',x,z,a)}}
// clipped hedges, four metres a piece
function hedge(b,x0,z0,x1,z1,o={}){const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/4)),a=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){const t=(i+.5)/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;o.out?b.p('hedge',x,z,a,o.s||1):b.put('hedge',x,z,a)}if(!o.out&&o.ends!==0)for(const[x,z]of[[x0,z0],[x1,z1]])b.put('hedgep',x,z,0,.8)}
// hills and woods outside, flat inside
const land=(b,o={})=>(x,z)=>{const d=Math.max(Math.abs(x)-b.W-(o.e||3),Math.abs(z)-b.D-(o.e||3),0),h=smooth(0,46,d)*(3.5+noise(x*.03,z*.03)*7)*(o.hill??1)+noise(x*.11,z*.11)*.25*smooth(0,6,d);const g=o.f?o.f(x,z,d):{};return{h:Math.max(-1.5,h)+(g.y||0),g:1,...g}};
const edge=(x,z,k=1)=>noise(x*.35+3,z*.35)*.9*k+noise(x*1.1,z*1.1+7)*.35*k;

const MAPS={
  // a day market inside the castle: cobbles, coloured awnings, a fountain, barrels everywhere
  market(b,ev){const{W,D}=b;
    b.sky='day';const pl=(x,z)=>smooth(1.4,-.8,Math.hypot(x,z)-9.2+edge(x,z)*1.3);const lane=(x,z)=>Math.max(smooth(1.1,-.6,Math.abs(z-Math.sin(x*.12)*1.5)-2.3+edge(x,z)),smooth(1.1,-.6,Math.abs(x+Math.sin(z*.2)*.9)-2.1+edge(x,z)));
    b.ground=land(b,{f:(x,z,d)=>{if(d>0)return{g:1};const c=Math.max(pl(x,z),lane(x,z)),n=noise(x*.13+9,z*.13);return{g:(1-c)*smooth(.02,.45,n+.12-smooth(4,0,Math.min(W-Math.abs(x),D-Math.abs(z)))*.1)*.8,c,r:1}}});
    wall(b,-W-1,-D-1,-7,-D-1);wall(b,7,-D-1,W+1,-D-1);b.p('cgate',0,-D-1.2,0,1);b.box(0,-D-1.2,7.2,1.6,0,8);wall(b,-W-1,D+1,W+1,D+1);
    for(const s of[-1,1]){wall(b,s*(W+1),-D-1,s*(W+1),D+1);for(const q of[-1,1])b.put('ctower',s*(W+1.3),q*(D+1.3),q>0?PI:0)}
    b.p('keep',-3,-D-30,0,1.15);
    b.put('fountain',0,0,.2);b.keep=[[0,-D+4,3],[0,0,3.3]];
    // houses against the walls
    b.put('house0',-W+3.2,-11.5,PI/2);b.put('house1',-W+3.4,1.5,PI/2);b.put('house2',-W+3.0,12.5,PI/2);b.put('house1',W-3.4,-8.5,-PI/2);b.put('house2',W-3.0,4.0,-PI/2);b.put('house0',W-3.2,14.0,-PI/2);
    b.put('cage',-12.5,-D+4.2,0);b.put('bell',9.2,-D+2.4,0);b.cage=[-12.5,-D+4.2];
    const st=ev.seed%2;b.put('stallA',-8.6,-7.6,st?0:.25);b.put('stallB',-14.2,-4.4,.5);b.put('stallC',-9.6,7.8,PI-.2);b.put('stallA',8.8,-7.2,-.3);b.put('stallC',14.2,-1.6,-PI/2-.2);b.put('stallB',9.2,8.2,PI+.25);b.put('stallA',0,13.6,PI);b.put('stallC',-3.4,-12.2,.1);
    b.put('well',15.2,9.6,.4);b.put('cart',-15.6,7.4,2.2);b.put('wagon',17.4,-14.2,.35);b.put('table',-16.6,14.6,.3);b.put('cask',-19.0,6.9,PI/2);b.put('cask',-19.0,-5.4,PI/2);b.put('logs',5.2,-15.6,0);b.put('trough',20.6,-2.2,PI/2);b.put('table',4.4,16.4,.1);
    for(const[x,z,a]of[[-6.2,-3.8,2.6],[6.2,3.8,-.5],[-6.4,4.2,3.6],[6.4,-4.4,.6]])b.put('lamp',x,z,a);
    b.tree(-20.4,17.6,.85,3).tree(20.8,18.2,.7,0).tree(11.6,15.4,.75,3);for(const t of b.trees)b.circ(t.x,t.z,.35*t.s+.1,4);
    b.flags([-6.2,3.3,-3.8],[6.4,3.3,-4.4]).flags([6.4,3.3,-4.4],[6.2,3.3,3.8]).flags([-6.4,3.3,4.2],[6.2,3.3,3.8]).flags([-6.2,3.3,-3.8],[-6.4,3.3,4.2]).flags([-6.2,3.3,-3.8],[-W+5.2,4.8,-9.5]).flags([6.4,3.3,-4.4],[W-5.4,4.8,-6.5]).flags([-6.4,3.3,4.2],[-W+5.4,4.8,3.0]).flags([6.2,3.3,3.8],[W-5.2,4.6,5.4]);
    b.heap('barrel',-17.8,9.8,9,2.6).heap('barrel',12.4,-11.6,8,2.4).heap('barrel',-4.6,16.4,6,2).heap('barrel',3.6,-6.8,5,1.7).row('barrel',-W+1.1,-4.6,-W+1.1,-2.0,3);
    b.heap('crate',17.8,-4.8,7,2.4).heap('crate',-8.8,-14.6,7,2.3).heap('crate',14.6,13.4,6,2.2).heap('crate',-12.2,2.8,5,1.8);
    b.heap('hay',14.0,-16.4,7,2.6).heap('hay',-19.6,17.8,5,2.2).heap('hay',20.4,-15.4,4,1.8);
    b.heap('pumpkin',-10.8,11.4,8,2.2).heap('pumpkin',9.0,4.6,6,1.9).heap('pumpkin',-5.6,-9.6,5,1.6).heap('sack',-15.8,-8.6,7,2.0).heap('sack',10.2,11.6,6,1.9).heap('sack',4.2,-16.4,4,1.6).heap('pot',16.8,1.6,7,1.9).heap('pot',-12.6,16.8,5,1.7).heap('basket',-11.6,-7.0,5,1.6).heap('basket',3.2,11.2,5,1.7).heap('basket',11.4,-4.6,4,1.4);
    b.heap('hen',-3.4,9.2,6,3.4).heap('hen',18.2,17.4,3,2).heap('barrow',-19.4,-15.6,2,1.7).heap('barrow',7.6,14.4,2,1.8).stray(['barrel','crate','sack','pumpkin','barrel','basket'],17).stray(['cauldron','dummy','chest'],3);
    b.zone('gate',0,-14,7).zone('fountain',0,0,7).zone('tavern',-17,9,7).zone('stalls',-10,-8,7).zone('stable',15,-13,7).zone('potter',15,1,7).zone('south',0,14,7).zone('store',14,13,7).zone('stalls',10,-6,6);
    b.sound=['crowd']},

  // a farm in the morning: a red barn, a turning mill, pumpkins in rows, sheep, wheat all round
  farm(b,ev){const{W,D}=b;b.sky='morning';b.wood=46;
    const tr=(x,z)=>Math.max(smooth(1.0,-.7,Math.abs(x-Math.sin(z*.16)*1.6)-1.9+edge(x,z)),z<2?smooth(1,-.7,Math.abs(z+8.6-Math.sin(x*.14)*1.2)-1.8+edge(x,z)):0,smooth(1.2,-.6,Math.hypot(x+15,z+8.4)-4.6+edge(x,z)),smooth(1.2,-.6,Math.hypot(x-16,z+10)-4.2+edge(x,z)),smooth(1.2,-.6,Math.hypot(x-15,z-10.4)-3.0+edge(x,z)));
    const pp=(x,z)=>x>-24&&x<-8&&z>4.4&&z<17.6?1:0;
    b.ground=land(b,{hill:.8,e:26,f:(x,z,d)=>{const X=Math.abs(x),Z=Math.abs(z);const out=Math.max(X-W,Z-D);if(out>1.2){const lane=smooth(3.2,2,Math.abs(x-Math.sin(z*.05)*2))*(z<0?1:0);const w=out<22&&!lane?smooth(1.2,2.2,out)*smooth(22,20,out):0;return{g:1-lane*.95,w,r:lane}}
      const r=pp(x,z)*smooth(.35,-.25,Math.abs(((z-5)%3+3)%3-1.5)-.75+edge(x,z,.4)),t=tr(x,z);return{g:cl(1-Math.max(t,r),0,1)*(.55+.4*noise(x*.2,z*.2)),r:1}}});
    rail(b,-W-.6,-D-.6,-4,-D-.6,{out:1});rail(b,4,-D-.6,W+.6,-D-.6,{out:1});rail(b,-W-.6,D+.6,W+.6,D+.6,{out:1});for(const q of[-1,1])rail(b,q*(W+.6),-D-.6,q*(W+.6),D+.6,{out:1});
    b.keep=[[0,-D+3,3],[0,2,2.6]];
    b.put('barn',-17,-14.8,.12,1.12);const m=[19.6,-15.4],my=-.75;b.put('mill',m[0],m[1],my);b.p('blades',m[0]+Math.sin(my)*3,m[1]+Math.cos(my)*3,my,1,{y:8.1});b.put('house2',20.6,13.6,-PI/2-.25,1.05);b.put('house0',-23.4,-1.2,PI/2);
    b.put('cage',9.6,-17.2,0);b.cage=[9.6,-17.2];b.put('well',4.6,7.4,.2);b.put('wagon',-8.4,-15.6,.6);b.put('cart',9.4,-7.2,2.3);b.put('cart',24.2,-4.6,.3);b.put('logs',-7.2,-5.0,.3);b.put('logs',24.6,6.4,PI/2);b.put('trough',9.0,3.6,.1);b.put('trough',16.8,3.2,.2);b.put('table',14.4,17.6,.1);b.put('bench',14.4,18.9,.1);b.put('rock1',-4.6,18.6,1,1.1);b.put('sign',3.4,-16.8,.4);
    // the sheep's field and the patch have low fences with a way in
    rail(b,6.6,1.6,20.4,1.6,{gap:.375});rail(b,6.6,1.6,6.6,-4.2);rail(b,-25,3.6,-7.6,3.6,{gap:.5});rail(b,-7.2,3.8,-7.2,17.6,{gap:.375});
    b.tree(23.6,-9.6,.9,3).tree(-24.2,18.6,.9,1).tree(8.6,16.2,1,2).tree(-9.6,-1.2,.8,0).tree(25,18.8,.8,1).tree(-3.4,12.2,.75,3);for(const t of b.trees)b.circ(t.x,t.z,.35*t.s+.1,4);
    for(let i=0;i<4;i++)b.row('pumpkin',-23.2,6.4+i*3,-9.6,6.4+i*3,7,.45);b.heap('scarecrow',-16.4,7.9,1,.6,.4).heap('scarecrow',-12.0,13.8,1,.6,-.5).heap('scarecrow',-21.0,14.0,1,.6,.8).heap('scarecrow',12.0,-1.4,1,.5,0);
    b.heap('hay',-11.6,-10.4,8,2.6).heap('hay',-21.4,-7.6,6,2.1).heap('hay',14.4,-12.0,6,2.2).heap('hay',2.6,14.0,5,2.2).row('hay',-2.8,-1.6,-2.8,4.0,3,.3,PI/2).heap('hay',22.6,1.6,4,1.7);
    b.heap('sheep',13.4,-1.8,8,3.4).heap('sheep',-6.2,8.8,3,2.0).heap('hen',-14.4,-7.4,7,3.0).heap('hen',17.2,9.4,5,2.4);
    for(let i=0;i<4;i++)b.obj('beehive',W-1.6,-1.2+i*2.0,-PI/2);b.heap('beehive',-2.6,17.0,4,1.8).heap('beehive',11.4,13.4,2,1.2);
    b.heap('barrel',-10.6,-17.4,6,2.0).heap('barrel',17.6,-10.4,6,2).heap('barrel',5.4,4.4,4,1.5).heap('barrel',-20.4,1.6,4,1.6).heap('crate',15.4,-18.4,5,1.8).heap('crate',4.6,-12.6,5,1.8).heap('sack',14.6,-7.4,8,2.2).heap('sack',-24.8,-9.6,5,1.8).heap('sack',18.0,17.8,4,1.6).heap('barrow',-5.0,2.0,2,1.6).heap('barrow',7.6,-14.0,2,1.6).heap('barrow',-9.2,16.2,2,1.3).heap('pumpkin',5.8,10.8,5,1.8).heap('pumpkin',-3.6,-11.6,4,1.6).stray(['hay','sack','barrel','pumpkin','barrow'],14);
    b.zone('gate',0,-15,6).zone('barn',-14,-8,7).zone('patch',-16,10,8).zone('sheep',13,-2,7).zone('mill',16,-10,6).zone('well',5,8,6).zone('house',16,14,7).zone('south',-2,15,6).zone('middle',0,-2,6).zone('house',-20,0,5)},

  // the palace garden at sunset: hedges, clipped trees, statues along the way, flower beds
  garden(b,ev){const{W,D}=b;b.sky='sunset';b.wood=60;
    const path=(x,z)=>{const q=(a,w)=>smooth(.7,-.5,a-w+edge(x,z,.35));return Math.max(q(Math.abs(x),2.3),q(Math.abs(z-1.5),1.9),q(Math.abs(Math.hypot(x,z-1.5)-7.0),1.5),z<-15?q(Math.abs(z+17.4),2.3):0,q(Math.abs(Math.abs(x)-15.5),1.1)*(Math.abs(z)<17.6?1:0),q(Math.abs(z-15.6),1.1)*(Math.abs(x)<16.4?1:0))};
    b.ground=land(b,{hill:.7,f:(x,z,d)=>{if(d>0)return{g:.9};const c=path(x,z);const m=Math.max(smooth(.7,-.5,Math.abs(x)-2.1+edge(x,z,.3)),smooth(.7,-.5,Math.abs(Math.hypot(x,z-1.5)-7.0)-1.4+edge(x,z,.3)));return{g:(1-c)*.85+.0,c:m,r:c>.05?1:.2}}});
    b.p('palace',0,-D-3.6,0);wall(b,-W-1,-D-.8,-15,-D-.8);wall(b,15,-D-.8,W+1,-D-.8);hedge(b,-W-.9,-D,-W-.9,D+1,{out:1});hedge(b,W+.9,-D,W+.9,D+1,{out:1});hedge(b,-W-.5,D+.9,W+.5,D+.9,{out:1});
    b.gate=[0,-D+1.5];b.keep=[[0,-D+3,3],[0,1.5,3.6],[0,8.4,1.6]];
    b.put('fountain',0,1.5,0);
    // four garden rooms round the fountain
    for(const s of[-1,1]){hedge(b,s*5.2,-12.6,s*13.2,-12.6);hedge(b,s*18,-12.6,s*22,-12.6);hedge(b,s*13.2,-12.6,s*13.2,-4.6);hedge(b,s*18.2,-5.0,s*18.2,3.0);hedge(b,s*5.6,12.6,s*13.6,12.6);hedge(b,s*18.6,8.0,s*18.6,16.0);hedge(b,s*11.6,5.4,s*11.6,9.4);
      b.put('bed',s*8.6,-9.0,0).put('bed',s*22.2,-8.6,PI/2).put('bed',s*22.4,-1.4,PI/2).put('bed',s*4.4,-14.9,0).put('bench',s*4.0,10.6,PI/2).put('bench',s*16.8,-9.0,PI/2).put('lamp',s*3.4,-9.0,s>0?0:PI).put('lamp',s*3.4,13.2,s>0?0:PI);b.put('arch',s*15.6,-12.6,0);b.put('arch',s*15.8,13.4,0)}
    b.put('table',9.4,16.6,.05);b.put('table',-21.6,12.4,PI/2);b.put('cage',-20.6,-16.6,0);b.cage=[-20.6,-16.6];b.put('stage',20.4,18.0,PI+.0);
    b.tree(-23,3.6,.8,1).tree(23,5.6,.8,3).tree(-9.2,17.4,.8,3).tree(-23.2,18.6,.8,2);for(const t of b.trees)b.circ(t.x,t.z,.35*t.s+.1,4);
    // the avenue
    for(const z of[-12.2,-6.8,6.6,9.4,17.4])for(const s of[-1,1])b.obj('statue',s*3.6,z,-s*PI/2);for(const s of[-1,1]){b.row('topcone',s*8.6,-17.8,s*21.0,-17.8-.2,s>0?6:4,.1);b.row('topball',s*14.4,-1.0,s*14.4,8.8,5,.08);b.row('topcone',s*5.6,14.4,s*12.8,14.4,4,.06);b.obj('statue',s*8.6,-5.2,s>0?-2.4:2.4);b.obj('statue',s*15.6,-2.6,-s*PI/2);b.obj('statue',s*20.6,6.2,-s*PI/2)}
    for(let i=0;i<10;i++){const a=(i+.5)/10*2*PI;b.obj('topball',Math.cos(a)*9.4,1.5+Math.sin(a)*9.4)}
    b.heap('topball',-9.6,-1.8,4,2.0).heap('topball',9.8,-1.4,4,2.0).heap('topcone',-20.8,2.2,4,1.6).heap('topcone',21.0,1.4,4,1.6);
    b.heap('beehive',-8.8,9.6,4,1.7).heap('beehive',21.8,10.6,5,1.8).heap('beehive',10.4,-10.8,3,1.4).heap('pot',8.6,9.0,7,2.0).heap('pot',-9.6,-6.8,6,1.8).heap('pot',22.6,-12.6+1.6,4,1.4).heap('pot',-15.8,16.6,5,1.7).heap('basket',10.6,18.0,5,1.7).heap('basket',-21.8,8.4,4,1.4).heap('basket',-6.4,4.6,3,1.2).heap('crate',-13.0,18.2,5,1.8).heap('crate',21.6,-15.6,5,1.8).heap('crate',-21.2,-11.0,3,1.3).heap('barrow',-19.4,16.6,2,1.4).heap('barrow',16.6,10.0,2,1.4).heap('barrow',7.4,-7.0,2,1.2).heap('hen',4.8,17.4,5,2.4).stray(['pot','basket','topball','topcone','crate','barrow'],14);
    b.zone('gate',0,-16,6).zone('fountain',0,1,8).zone('nw',-9,-8,6).zone('ne',9,-8,6).zone('west',-20,0,6).zone('east',20,0,6).zone('sw',-9,10,6).zone('se',9,10,6).zone('south',0,16,6).zone('corner',18,15,6).zone('corner',-18,15,6)},

  // the great feast at night: a fire in the middle, long tables, lanterns, tents, treasure
  feast(b,ev){const{W,D}=b;b.sky='night';b.wood=60;
    const pl=(x,z)=>Math.max(smooth(1.4,-.8,Math.hypot(x*.8,z-1)-11+edge(x,z)*1.4),smooth(1.1,-.6,Math.abs(x+Math.sin(z*.2)*.8)-2.4+edge(x,z)));
    b.ground=land(b,{f:(x,z,d)=>{if(d>0)return{g:1};const c=pl(x,z);return{g:(1-c)*smooth(-.2,.4,noise(x*.13+3,z*.13+1))*.7,c,r:1}}});
    wall(b,-W-1,-D-1,-7,-D-1);wall(b,7,-D-1,W+1,-D-1);b.p('cgate',0,-D-1.2,0,1);b.box(0,-D-1.2,7.2,1.6,0,8);wall(b,-W-1,D+1,W+1,D+1);for(const s of[-1,1]){wall(b,s*(W+1),-D-1,s*(W+1),D+1);for(const q of[-1,1])b.put('ctower',s*(W+1.3),q*(D+1.3),q>0?PI:0)}b.p('keep',4,-D-28,0,1.15);
    b.keep=[[0,-D+4,3],[0,0,2.2],[0,6,1.6]];b.put('bonfire',0,.6,0,1.25);
    for(const[x,z,a]of[[-8.4,-4.6,.08],[8.4,-4.6,-.08],[-8.6,6.0,-.06],[8.6,6.0,.06]]){b.put('feast',x,z,a);b.put('bench',x-1.15,z+1.25,a).put('bench',x+1.15,z+1.25,a).put('bench',x-1.15,z-1.25,a).put('bench',x+1.15,z-1.25,a)}
    b.put('stage',0,D-3.2,PI,1.15);b.put('tentbig',-W+4.2,D-4.6,2.2,.95);b.put('tent',W-3.4,D-3.8,-2.4,1.1);b.put('tent',-W+3.2,-D+9.4,1.4);b.put('stallA',14.2,-13.6,-.2);b.put('stallB',-14.6,-13.4,.15);b.put('stallC',W-2.6,3.6,-PI/2);b.put('cask',-W+1.6,1.2,PI/2).put('cask',-W+1.6,4.0,PI/2).put('cask',-W+1.6,-1.6,PI/2);b.put('table',-15.4,.4,PI/2+.1);b.put('table',15.4,9.8,PI/2);b.put('cage',W-4.4,-D+4.2,0);b.cage=[W-4.4,-D+4.2];b.put('bell',-8.4,-D+2.4,0);b.put('logs',6.0,-D+2.6,0);
    for(const[x,z,a]of[[-4.6,-7.4,2.4],[4.6,-7.4,.7],[-13.2,-6.6,2.8],[13.4,-7.4,.2],[-4.8,9.8,3.9],[4.8,9.8,-.8],[-14.0,8.4,3.4],[13.6,3.0,-.2],[-6.6,-14.4,2.8],[18.6,-6.8,0],[-18.6,-4.6,PI]])b.put('lamp',x,z,a);for(const[x,z]of[[-3.6,-D+1.8],[3.6,-D+1.8],[-4.4,D-1.6],[4.4,D-1.6],[-11.0,1.0],[11.0,.8]])b.put('brazier',x,z,0);
    b.flags([-4.6,3.3,-7.4],[4.6,3.3,-7.4]).flags([4.6,3.3,-7.4],[13.4,3.3,-7.4]).flags([-4.6,3.3,-7.4],[-13.2,3.3,-6.6]).flags([-4.8,3.3,9.8],[4.8,3.3,9.8]).flags([-4.8,3.3,9.8],[-14,3.3,8.4]).flags([4.8,3.3,9.8],[13.6,3.3,3]).flags([-13.2,3.3,-6.6],[-14,3.3,8.4]).flags([13.4,3.3,-7.4],[13.6,3.3,3]);
    for(let i=0;i<7;i++)b.obj('armour',W-1.2,-9.6+i*1.7,-PI/2);for(let i=0;i<4;i++){b.obj('armour',-6.4+i*1.5,-D+1.3-.0,0);}for(const s of[-1,1])b.obj('armour',s*5.6,D-1.3,PI);
    b.heap('barrel',-18.4,6.8,7,2.0).heap('barrel',10.0,-11.0,6,2.0).heap('barrel',-10.6,-10.4,6,2.0).heap('barrel',4.6,13.6,4,1.5).heap('barrel',-3.6,3.6,3,1.4);b.heap('crate',17.4,-11.0,6,2.0).heap('crate',-12.6,13.4,6,2.0).heap('crate',9.6,15.4,5,1.8).heap('crate',-19.6,-14.6,4,1.7);
    b.heap('chest',14.6,14.6,6,1.9).heap('chest',-6.8,13.8,4,1.5).heap('chest',18.6,7.6,4,1.6).heap('cauldron',-15.6,4.2,5,1.7).heap('cauldron',4.4,-3.4,4,1.7).heap('cauldron',11.4,-14.8,3,1.4);
    b.heap('cake',-12.8,3.0,4,1.5).heap('cake',12.4,-1.6,4,1.6).heap('cake',4.8,5.2,3,1.3);b.heap('pot',-17.0,-10.2,6,1.9).heap('pot',17.0,-3.2,5,1.7).heap('basket',-5.0,-11.6,5,1.6).heap('basket',13.4,6.4,4,1.5).heap('sack',-8.2,-15.0,4,1.6).heap('sack',-9.4,10.0,5,1.7).stray(['barrel','crate','pot','basket','cauldron'],14).stray(['chest','cake','armour'],4);
    b.zone('gate',0,-13,6).zone('fire',0,1,7).zone('tables',-9,-5,6).zone('tables',9,-5,6).zone('tables',-9,6,6).zone('tables',9,6,6).zone('stage',0,14,6).zone('tents',-17,12,6).zone('treasure',16,13,6).zone('cage',17,-10,6).zone('stall',-15,-12,6)},

  // a village in the snow: a great fir with presents, snowmen everywhere, sledges, smoke from the chimneys
  winter(b,ev){const{W,D}=b;b.sky='snow';b.snow=1;b.wood=64;
    const lane=(x,z)=>Math.max(smooth(1.2,-.6,Math.hypot(x,z)-6.4+edge(x,z)),smooth(1.1,-.6,Math.abs(x-Math.sin(z*.18)*1.4)-2.0+edge(x,z)),smooth(1.1,-.6,Math.abs(z-1-Math.sin(x*.15)*1.4)-1.9+edge(x,z)));
    b.ground=land(b,{hill:1.1,f:(x,z,d)=>{if(d>0)return{g:.25};const c=lane(x,z);return{g:(1-c)*.10,c:c*.85,r:1}}});
    rail(b,-W-.6,-D-.6,-4,-D-.6,{out:1});rail(b,4,-D-.6,W+.6,-D-.6,{out:1});rail(b,-W-.6,D+.6,W+.6,D+.6,{out:1});for(const q of[-1,1])rail(b,q*(W+.6),-D-.6,q*(W+.6),D+.6,{out:1});
    b.keep=[[0,-D+3,3],[0,5.6,1.8]];
    b.put('fir0',0,0,.4,1.55);b.lights.push([0,0,9,[1,.8,.4],.5]);
    b.put('house0',-19.6,-13.4,.7);b.put('house1',19.4,-12.8,-.7);b.put('house2',-21.6,1.2,PI/2);b.put('house1',21.0,3.6,-PI/2);b.put('house0',-18.2,14.6,2.3);b.put('house2',18.8,15.0,-2.3);b.put('house1',0,D-1.8,PI);
    b.put('cage',9.8,-D+4,0);b.cage=[9.8,-D+4];b.put('stallA',-9.4,-6.8,.5);b.put('stallC',9.6,-7.0,-.5);b.put('stallB',-9.2,8.6,PI-.5);b.put('stallA',9.4,8.8,PI+.5);b.put('well',13.6,1.0,.3);b.put('bonfire',-13.4,-.6,0);b.put('bench',-13.4,-2.8,0).put('bench',-13.4,1.6,0).put('bench',-15.8,-.6,PI/2);b.put('sled',5.6,-12.6,.5).put('sled',-6.4,15.0,-.9).put('sled',14.8,-4.4,1.6).put('sled',-16.6,7.4,2.2);b.put('logs',-10.8,-15.8,.2).put('logs',15.6,10.6,1.4).put('wagon',-4.8,-14.0,-.4).put('rock0',23.2,-6.2,.5,1.2).put('rock2',-23.4,8.6,1.5,1.1);
    for(const[x,z,a]of[[-5.6,-5.6,2.4],[5.6,-5.6,.7],[-5.6,5.6,3.9],[5.6,5.6,-.8],[-14.6,-7.6,2.6],[14.8,-8.4,.4],[13.4,5.6,-.4],[-14.2,4.8,3.4]])b.put('lamp',x,z,a);
    for(const[x,z,k,q]of[[-23,-17.8,0,1],[-14.2,-18.6,1,1],[23.2,-18.2,1,1.1],[15.2,-18.4,0,.8],[-23.2,19,1,1],[23.4,19,0,1],[-9.8,18.2,1,.9],[9.4,18.0,0,.8],[23.6,9.6,1,.9],[-23.8,-6.6,0,.9]])b.put('fir'+k,x,z,x,q);for(let i=0;i<46;i++){const a=b.R()*2*PI,d=5+b.R()*34,x=Math.cos(a)*(W+d),z=Math.sin(a)*(D+d);if(Math.abs(x)>W+3||Math.abs(z)>D+3)if(!(Math.abs(x)<5&&z<0))b.p('fir'+(i&1),x,z,a,.9+b.R()*.7)}
    b.flags([-5.6,3.3,-5.6],[5.6,3.3,-5.6]).flags([5.6,3.3,-5.6],[5.6,3.3,5.6]).flags([5.6,3.3,5.6],[-5.6,3.3,5.6]).flags([-5.6,3.3,5.6],[-5.6,3.3,-5.6]);
    for(let i=0;i<11;i++){const a=i/11*2*PI+.2;b.obj('gift',Math.cos(a)*(2.4+(i%3)*.75),Math.sin(a)*(2.4+(i%3)*.75))}b.heap('gift',-8.8,11.6,5,1.8).heap('gift',11.4,-10.6,5,1.8).heap('gift',7.2,14.2,4,1.6).heap('gift',-15.6,-10.6,3,1.3);
    b.heap('snowman',-3.4,10.6,5,2.6).heap('snowman',10.6,2.8,5,2.4).heap('snowman',-9.6,-11.4,5,2.4).heap('snowman',17.2,-7.0,4,2.1).heap('snowman',-18.6,6.4,4,2.0).heap('snowman',3.4,-9.4,3,1.8);
    b.heap('barrel',-12.0,5.0,6,2.0).heap('barrel',13.2,-13.2,6,2.0).heap('barrel',14.4,8.0,5,1.7).heap('barrel',-19.4,-7.4,5,1.8).heap('crate',-13.6,11.4,6,2.0).heap('crate',7.0,-15.4,5,1.7).heap('crate',19.8,9.2,5,1.7).heap('crate',-7.6,-3.4,4,1.5).heap('sack',7.4,4.6,5,1.7).heap('sack',-16.4,-16.4,4,1.6).heap('sack',10.8,12.4,5,1.7).heap('hay',19.6,-2.0,5,1.9).heap('hay',-12.8,17.4,5,1.9).heap('dummy',-6.8,1.8,3,1.8).heap('dummy',12.6,17.6,3,1.6).stray(['snowman','gift','barrel','crate','sack','snowman'],16);
    b.zone('gate',0,-15,6).zone('fir',0,0,7).zone('fire',-13,0,6).zone('stalls',-10,-8,6).zone('stalls',10,-8,6).zone('west',-18,8,6).zone('sw',-9,11,6).zone('se',10,11,6).zone('well',14,2,6).zone('ne',14,-12,6)},
};
export const PLACES=Object.keys(MAPS);
export function build(ev){const dim={market:[24,20],farm:[27,21],garden:[25,21],feast:[23,19],winter:[25,20]}[ev.place];const b=new B(...dim,ev.seed||1);MAPS[ev.place](b,ev);b.place=ev.place;
  G.lay(b.ground);for(const f of b.feet)f[0]==='c'?G.foot(f[1],f[2],f[3]):G.footBox(f[1],f[2],f[3],f[4],f[5]);for(const o of b.objs)G.foot(o.x,o.z,KINDS[o.k].r,.30,!KINDS[o.k].alive);for(const l of b.lights)G.lamp(l[0],l[1],l[2],l[3],l[4]);
  for(const k in b.props)for(const p of b.props[k])if(p.y===null)p.y=G.landH(p.x,p.z);for(const t of b.trees)t.y=G.landH(t.x,t.z);
  // woods and a few houses outside, so the yard stands somewhere
  const R=rng(41);for(let i=0,t=0;i<(b.wood??70)&&t<900;t++){const a=R()*2*PI,d=R(),x=Math.cos(a)*(b.W+10+d*48),z=Math.sin(a)*(b.D+10+d*48);if(Math.abs(x)<b.W+6&&Math.abs(z)<b.D+6)continue;if(Math.abs(x)>84||Math.abs(z)>84)continue;b.trees.push({x,z,y:G.landH(x,z),s:.9+R()*.6,v:R()*4|0,far:1});i++}
  return b}
