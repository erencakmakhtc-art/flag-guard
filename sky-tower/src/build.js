// The builder: puts pieces, their solid shapes, movers, coins, feathers, flags and the climbing route into one list the game can run and draw.
import {Solid,Col,Body,rot,mul,BOX,CYL,ELL,CAP} from './phys.js';import {SHAPES} from './shapes.js';
const TY={b:BOX,c:CYL,e:ELL,k:CAP};
export const RAD=Math.PI/180;
// place on a circle around the tower: a degrees (0 is the village side, +90 to the right), r metres
export const P=(a,r)=>[Math.sin(a*RAD)*r,Math.cos(a*RAD)*r];
function shapes(k,s,over){const S=SHAPES[k];if(!S)return[];const sx=s[0]||s,sy=s[1]||s,sz=s[2]||s;return S.map(([t,h,p,o={}])=>{const a=t==='b'||t==='e'?[h[0]*sx,h[1]*sy,h[2]*sz]:o.rx>1?[h[0]*Math.max(sx,sy),h[1]*sz,0]:o.rz>1?[h[0]*Math.max(sy,sz),h[1]*sx,0]:[h[0]*Math.max(sx,sz),h[1]*sy,0];return{t:TY[t],a,p:[p[0]*sx,p[1]*sy,p[2]*sz],m:o.m||rot([],o.ry||0,o.rx||0,o.rz||0),o:over?{...o,...over}:o}})}
export class Level{
  constructor(){this.W=new Solid();this.W.ropes=[];this.W.lines=[];this.W.t=0;this.props=[];this.dyn=[];this.coins=[];this.feathers=[];this.flags=[];this.way=[];this.npcs=[];this.zones=[];this.lines=[];this.cords=[];this.puffs=[];this.sec=0;this.secs=[]}
  // k piece, place of its origin, o: yaw rx rz s pal hl col (false: nothing solid) o (changes to its shapes)
  put(k,x,y,z,o={}){const m=rot(new Float64Array(9),o.yaw||0,o.rx||0,o.rz||0),s=o.s||1,p={k,x,y,z,m,s,pal:o.pal||0,hl:o.hl||0,sec:this.sec};this.props.push(p);if(o.col!==false)p.cols=shapes(k,s,o.o).map(q=>{const w=m,P=[x+w[0]*q.p[0]+w[1]*q.p[1]+w[2]*q.p[2],y+w[3]*q.p[0]+w[4]*q.p[1]+w[5]*q.p[2],z+w[6]*q.p[0]+w[7]*q.p[1]+w[8]*q.p[2]];return this.W.add(new Col(q.t,...q.a,P,mul(new Float64Array(9),w,q.m),q.o))});return p}
  // an unseen solid shape
  solid(t,h,p,o={}){return this.W.add(new Col(TY[t],h[0],h[1],h[2]||0,p,rot(new Float64Array(9),o.ry||o.yaw||0,o.rx||0,o.rz||0),o))}
  // an unseen capsule from p to q
  solidCap(p,q,r,o={}){const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],l=Math.hypot(dx,dy,dz)||1;return this.W.add(new Col(CAP,r,l/2,0,[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],along(dx/l,dy/l,dz/l),o))}
  // a mover: fn(t,b) sets b.x b.y b.z b.yaw b.rx b.rz; fill(add) puts pieces on it in its own space
  body(fn,fill,o={}){const b=new Body(fn,o);this.W.bodies.push(b);const add=(k,x,y,z,o={})=>{const m=rot(new Float64Array(9),o.yaw||0,o.rx||0,o.rz||0),s=o.s||1,p={k,x:0,y:0,z:0,lx:x,ly:y,lz:z,lm:m,m:new Float64Array(9),s,pal:o.pal||0,hl:0,b,sec:this.sec};this.props.push(p);b.props.push(p);if(o.col!==false)p.cols=shapes(k,s,o.o).map(q=>{const w=m,P=[x+w[0]*q.p[0]+w[1]*q.p[1]+w[2]*q.p[2],y+w[3]*q.p[0]+w[4]*q.p[1]+w[5]*q.p[2],z+w[6]*q.p[0]+w[7]*q.p[1]+w[8]*q.p[2]];return b.col(new Col(q.t,...q.a,P,mul(new Float64Array(9),w,q.m),q.o))});return p};add.solid=(t,h,p,o={})=>b.col(new Col(TY[t],h[0],h[1],h[2]||0,p,rot(new Float64Array(9),o.ry||0,o.rx||0,o.rz||0),o));fill(add,b);b.move(0,true);b.move(0,true);return b}
  coin(x,y,z){this.coins.push({x,y,z,sec:this.sec,id:this.coins.length})}
  // n coins from a to b, h: how high the arc between them rises
  arc(a,b,n,h=0,y=1){for(let i=0;i<n;i++){const t=n>1?i/(n-1):.5;this.coin(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+y+h*4*t*(1-t),a[2]+(b[2]-a[2])*t)}}
  feather(x,y,z){this.feathers.push({x,y,z,sec:this.sec,id:this.feathers.length})}
  flag(x,y,z,yaw=0){const f={x,y,z,yaw,sec:this.sec,id:this.flags.length};this.flags.push(f);this.put('fpole',x-Math.cos(yaw)*1.1,y,z+Math.sin(yaw)*1.1,{});return f}
  npc(kind,x,y,z,yaw,clip,o={}){if(o.b){const q=o.b.toWorld(...o.l,[0,0,0]);x=q[0];y=q[1];z=q[2];yaw=o.b.yaw+o.ly}this.npcs.push({kind,x,y,z,yaw,clip,pal:4,s:1,...o,sec:this.sec,id:this.npcs.length})}
  // the climbing route, for the test climber and the camera: a place, or a function of time for a mover. o: r how near, wait, hold
  to(x,y,z,o={}){this.way.push({x,y,z,sec:this.sec,...o});return[x,y,z]}
  toBody(b,x,y,z,o={}){const q=[0,0,0];this.way.push({b,lx:x,ly:y,lz:z,at:()=>b.toWorld(x,y,z,q),sec:this.sec,...o})}
  // a rope hanging from a point; it sways a little by itself
  rope(x,y,z,L,o={}){const r={x,y,z,L,ph:o.ph||(x*1.7+z),b:o.b||null,hx:0,hy:0,hz:0,amp:o.amp??.10,dir:o.dir??0,held:0,end(t){const q=[0,0,0];if(this.b)this.b.toWorld(x,y,z,q);else{q[0]=x;q[1]=y;q[2]=z}if(this.sw){q[0]+=this.sw[0];q[1]+=this.sw[1];q[2]+=this.sw[2];return q}const a=Math.sin(t*1.25+this.ph)*this.amp;q[0]+=Math.sin(this.dir)*Math.sin(a)*L;q[2]+=Math.cos(this.dir)*Math.sin(a)*L;q[1]-=Math.cos(a)*L;return q}};this.W.ropes.push(r);return r}
  // a taut cord between two still points
  line(a,b,w=1){const dx=a[0]-b[0],dy=a[1]-b[1],dz=a[2]-b[2],l=Math.hypot(dx,dy,dz)||1,m=along(dx/l,dy/l,dz/l),p={k:'ropeu',x:a[0],y:a[1],z:a[2],m,s:[w,l,w],pal:0,hl:0,sec:this.sec};this.props.push(p);return p}
  // a cord whose ends move: fa and fb give the points
  cord(fa,fb,w=1){const p={k:'ropeu',x:0,y:0,z:0,m:new Float64Array(9),s:[w,1,w],pal:0,hl:0,sec:this.sec};this.props.push(p);this.cords.push({fa,fb,p,w});return p}
  // a line to slide down; the knight takes it when his hands come near its upper part
  zip(a,b,o={}){const l={a,b,...o};this.lines.push(l);this.W.lines.push(l);this.line(a,b,1.3);return l}
  section(name,y,sky){this.sec=this.secs.length;this.secs.push({name,y,sky,i:this.sec});return this.sec}
}
// rotation whose y axis points along (x,y,z)
export function along(x,y,z){const u=Math.abs(y)<.95?[0,1,0]:[0,0,1];let a=[u[1]*z-u[2]*y,u[2]*x-u[0]*z,u[0]*y-u[1]*x];const k=Math.hypot(...a);a=a.map(v=>v/k);const c=[a[1]*z-a[2]*y,a[2]*x-a[0]*z,a[0]*y-a[1]*x];return Float64Array.of(a[0],x,c[0],a[1],y,c[1],a[2],z,c[2])}
