// Every picture in the game is painted here, in code, once at start-up.
import{setAtlas}from'./gl.js';
const SZ=2048,SC=2,INK='#1c1238';export const A={};let cv,g,px=2,py=2,rowH=0;const painters={};
const TAU=Math.PI*2;
export function paint(ctx,name,...a){painters[name].f(ctx,...a)}
const queue=[],SOFT=new Set(['glow','halo','ring','beam','soft']);
function add(name,w,h,f,...a){const o=[name,w,h,f,a,0];queue.push(o);painters[name]={f:c=>f(c,...a),w,h};return o}
// tallest first, so the shelves pack tightly
function pack(){queue.sort((p,q)=>q[2]*(SOFT.has(q[0])?1:SC)-p[2]*(SOFT.has(p[0])?1:SC));for(const[name,w,h,f,a,oy]of queue){const k=SOFT.has(name)?1:SC,W=Math.ceil(w*k)+4,H=Math.ceil(h*k)+4;if(px+W>SZ){px=2;py+=rowH+2;rowH=0}if(py+H>SZ)throw Error('atlas full '+name);g.save();g.beginPath();g.rect(px,py,W,H);g.clip();g.translate(px+W/2,py+H/2);g.scale(k,k);g.lineJoin=g.lineCap='round';f(g,...a);g.restore();
  A[name]={u0:px/SZ,v0:py/SZ,u1:(px+W)/SZ,v1:(py+H)/SZ,w:W/k,h:H/k,x:px,y:py,W,H,oy};px+=W+2;rowH=Math.max(rowH,H)}queue.length=0}
// two small pictures for the goal card, drawn only there: the tunnel to the middle, the hard hit
const put=(c,n,x,y,r,s)=>{const p=painters[n];c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);p.f(c);c.restore()};
const burst=(c,x,y,a,b,n)=>{c.beginPath();for(let i=0;i<n*2;i++){const r=i%2?a:b,q=i*Math.PI/n;c.lineTo(x+Math.cos(q)*r,y+Math.sin(q)*r)}c.closePath()};
export function howPics(){
  painters.how1={w:200,h:200,f:c=>{circ(c,8,12,84);c.fillStyle='#c9793f';c.fill();c.lineWidth=15;c.strokeStyle='#5fd068';c.stroke();c.lineWidth=5;c.strokeStyle=INK;circ(c,8,12,92);c.stroke();circ(c,8,12,56);c.fillStyle='#a3533a';c.fill();c.lineWidth=58;c.strokeStyle='#3a1a24';c.beginPath();c.moveTo(-60,-62);c.lineTo(0,0);c.stroke();put(c,'glow',34,38,0,1.1);put(c,'star_sleep',34,38,0,.62);put(c,'shell',34,38,0,.6);put(c,'ship_ok',-50,-50,.785,1.05);put(c,'drill0',-50+38*.707,-50+38*.707,.785,1.05)}};
  painters.how2={w:200,h:200,f:c=>{const q=c.createLinearGradient(-100,0,-56,0);q.addColorStop(0,'rgba(255,120,40,0)');q.addColorStop(1,'#ffd23e');c.fillStyle=q;c.beginPath();c.moveTo(-100,0);c.lineTo(-60,-24);c.lineTo(-60,24);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=7;for(const[y,a,b]of[[-48,-96,-50],[48,-96,-50]]){c.beginPath();c.moveTo(a,y);c.lineTo(b,y);c.stroke()}
    circ(c,50,0,47);c.fillStyle='#ffb545';c.fill();put(c,'star_sleep',50,0,0,.62);put(c,'shell',50,0,0,.56);burst(c,12,0,20,44,9);c.fillStyle='#fff3b0';c.fill();c.lineWidth=4;c.strokeStyle='#ff9b2e';c.stroke();c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(24,-14);c.lineTo(44,-26);c.lineTo(52,-46);c.moveTo(28,10);c.lineTo(46,22);c.lineTo(60,44);c.stroke();put(c,'ship_ok',-36,0,0,1);put(c,'drill0',0,0,0,1)}}}
// a picture of one sprite for the menus
const icons={};export function icon(name,size=96){const k=name+size;if(icons[k])return icons[k];const p=painters[name],c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),s=size/Math.max(p.w,p.h);x.translate(size/2,size/2);x.scale(s,s);x.lineJoin=x.lineCap='round';p.f(x);return icons[k]=c.toDataURL()}
const lin=(c,y0,y1,...s)=>{const q=c.createLinearGradient(0,y0,0,y1);s.forEach((v,i)=>q.addColorStop(i/(s.length-1),v));return q};
const rad=(c,x,y,r,...s)=>{const q=c.createRadialGradient(x,y,0,x,y,r);s.forEach((v,i)=>q.addColorStop(i/(s.length-1),v));return q};
const poly=(c,p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
const circ=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,TAU)};
const ell=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU)};
const fs=(c,f,s=INK,w=3)=>{c.fillStyle=f;c.fill();if(w){c.strokeStyle=s;c.lineWidth=w;c.stroke()}};
const shade=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,k>0?v+(255-v)*k:v*(1+k)))|0;return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
function star(c,r,k=.5,n=5,rot=-Math.PI/2,x=0,y=0){c.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,q=i&1?r*k:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()}
function gem(c,p,col,facets){poly(c,p);fs(c,lin(c,-14,14,shade(col,.55),col,shade(col,-.35)),INK,3);c.save();poly(c,p);c.clip();facets(c);c.restore();poly(c,p);c.strokeStyle=INK;c.lineWidth=3;c.stroke()}
export const SHIPS=[
 {n:'Pip',a:'#ff7a3c',b:'#ffd9a8',d:'#d9e2f2',need:0},{n:'Minty',a:'#2fd3a5',b:'#d8fff0',d:'#ffe08a',x:'leaf',need:5},{n:'Buzz',a:'#ffc928',b:'#3a2a55',d:'#cfd8ea',x:'bee',need:10},
 {n:'Finn',a:'#4a9cff',b:'#eaf5ff',d:'#f4f7ff',x:'shark',need:16},{n:'Miso',a:'#f3eee6',b:'#ffb0c0',d:'#ffb347',x:'cat',need:23},{n:'Bubblegum',a:'#ff6fb5',b:'#ffe3f2',d:'#a6f0ff',x:'bow',need:30},
 {n:'Shade',a:'#4b3f72',b:'#ff4d6d',d:'#c4b8ff',x:'ninja',need:38},{n:'Draco',a:'#6ac23b',b:'#fff0a0',d:'#ff8b5c',x:'horns',need:47},{n:'Frosty',a:'#9fe8ff',b:'#ffffff',d:'#6fb6ff',x:'scarf',need:56},{n:'Goldie',a:'#ffb800',b:'#fff3b0',d:'#fff1c2',x:'crown',need:66}];
const BOX=[104,92];
export function ship(c,i,mood){const s=SHIPS[i],x=s.x;c.save();c.translate(-10,4);
  if(x==='scarf'){c.beginPath();c.moveTo(-18,8);c.quadraticCurveTo(-36,2,-44,14);c.lineTo(-38,22);c.quadraticCurveTo(-28,14,-12,18);c.closePath();fs(c,'#ff5a5f')}
  // fins
  for(const q of[-1,1]){c.save();c.scale(1,q);c.beginPath();c.moveTo(-6,14);c.quadraticCurveTo(-20,34,-36,33);c.quadraticCurveTo(-32,20,-26,8);c.closePath();fs(c,shade(s.a,-.28));c.restore()}
  c.beginPath();c.roundRect(-39,-10,12,20,4);fs(c,lin(c,-10,10,'#8a86ad','#4f4a78'));
  // body
  c.beginPath();c.ellipse(0,0,32,24,0,0,TAU);fs(c,lin(c,-24,24,shade(s.a,.35),s.a,shade(s.a,-.3)),INK,3.5);c.save();c.beginPath();c.ellipse(0,0,30.4,22.4,0,0,TAU);c.clip();c.fillStyle=s.b;c.globalAlpha=.95;c.beginPath();c.ellipse(2,24,30,15,0,0,TAU);c.fill();c.globalAlpha=1;
  if(x==='bee'){c.fillStyle='#3a2a55';c.fillRect(-24,-26,8,52);c.fillRect(-9,-26,7,52)}if(x==='ninja'){c.fillStyle='#ff4d6d';c.fillRect(-34,-13,70,7)}
  c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(-6,-17,15,4,-.12,0,TAU);c.fill();c.restore();
  // face window
  c.beginPath();c.roundRect(-3,-15,28,23,11);fs(c,lin(c,-15,8,'#2b2358','#120d2e'),INK,3);const E=mood==='hurt'?'#ffb3b3':'#8ff6ff';c.fillStyle=c.strokeStyle=E;c.lineWidth=3;
  for(const q of[6,17]){if(mood==='blink'){c.beginPath();c.moveTo(q-3,-4);c.lineTo(q+3,-4);c.stroke()}else if(mood==='happy'){c.beginPath();c.arc(q,-2,3.6,Math.PI,0);c.stroke()}else if(mood==='hurt'){c.lineWidth=2.6;c.beginPath();c.moveTo(q-3,-7);c.lineTo(q+3,-1);c.moveTo(q+3,-7);c.lineTo(q-3,-1);c.stroke()}else{ell(c,q,-4,3,4.8);c.fill()}}
  c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(2,-11,5,1.8,-.3,0,TAU);c.fill();
  // extras
  if(x==='leaf'){c.beginPath();c.moveTo(-6,-22);c.quadraticCurveTo(-6,-40,-24,-40);c.quadraticCurveTo(-24,-24,-6,-22);fs(c,'#8be04e')}
  if(x==='bee'){for(const q of[-.5,.3]){c.beginPath();c.ellipse(-12+q*14,-30,7,12,q,0,TAU);fs(c,'rgba(220,245,255,.85)',INK,2.5)}}
  if(x==='shark'){c.beginPath();c.moveTo(-18,-20);c.quadraticCurveTo(-18,-40,-28,-42);c.quadraticCurveTo(-4,-40,4,-22);c.closePath();fs(c,shade(s.a,-.15))}
  if(x==='cat'){for(const q of[-16,6]){poly(c,[[q-6,-18],[q+1,-37],[q+10,-20]]);fs(c,s.a);poly(c,[[q-1,-22],[q+1.5,-31],[q+5.5,-22]]);c.fillStyle='#ffb0c0';c.fill()}}
  if(x==='bow'){for(const q of[-1,1]){c.beginPath();c.moveTo(-8,-26);c.lineTo(-8+q*15,-36);c.lineTo(-8+q*15,-18);c.closePath();fs(c,'#8a5bff')}circ(c,-8,-26,4);fs(c,'#ffe14a',INK,2.5)}
  if(x==='ninja'){c.beginPath();c.moveTo(-30,-10);c.lineTo(-48,-20);c.lineTo(-44,-8);c.lineTo(-50,2);c.lineTo(-30,-4);c.closePath();fs(c,'#ff4d6d')}
  if(x==='horns'){for(const q of[-16,2]){c.beginPath();c.moveTo(q,-20);c.quadraticCurveTo(q-10,-30,q-6,-40);c.quadraticCurveTo(q+8,-36,q+10,-22);c.closePath();fs(c,'#fff0a0')}}
  if(x==='crown'){poly(c,[[-22,-20],[-25,-39],[-15,-30],[-8,-42],[-1,-30],[9,-38],[6,-20]]);fs(c,'#ffe45e');circ(c,-8,-26,3);c.fillStyle='#ff4d6d';c.fill()}
  c.restore()}
export function drill(c,col,f){c.save();c.translate(0,0);const L=38,H=20;c.beginPath();c.roundRect(-L/2-4,-H-1,8,H*2+2,4);fs(c,lin(c,-H,H,'#8a86ad','#4f4a78'));const p=()=>{c.beginPath();c.moveTo(-L/2+3,-H+1);c.quadraticCurveTo(6,-H+4,L/2+3,0);c.quadraticCurveTo(6,H-4,-L/2+3,H-1);c.closePath()};p();fs(c,lin(c,-H,H,shade(col,.7),col,shade(col,-.4)),INK,3.5);c.save();p();c.clip();c.strokeStyle='rgba(28,18,56,.55)';c.lineWidth=4;for(let i=-3;i<5;i++){const q=-L/2+(i+f)*13;c.beginPath();c.moveTo(q,-H);c.quadraticCurveTo(q+10,0,q+13,H);c.stroke()}c.restore();c.restore()}
const DR='drill0';
export function skin(i,up=true){const redo=(n,f)=>{const a=A[n];g.save();g.beginPath();g.rect(a.x,a.y,a.W,a.H);g.clip();g.clearRect(a.x,a.y,a.W,a.H);g.translate(a.x+a.W/2,a.y+a.H/2);g.scale(SC,SC);g.lineJoin=g.lineCap='round';f(g);g.restore()};
  for(const m of['ok','blink','happy','hurt'])redo('ship_'+m,c=>ship(c,i,m));for(let k=0;k<6;k++)redo('drill'+k,c=>drill(c,SHIPS[i].d,k/6));if(up)setAtlas(cv)}
export function shipIcon(i,size=160){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),s=size/112;x.translate(size*.425,size*.55);x.scale(s,s);x.rotate(-.18);x.lineJoin=x.lineCap='round';x.save();x.translate(37,3);drill(x,SHIPS[i].d,.3);x.restore();ship(x,i,'ok');return c.toDataURL()}
// words that pop up in the world
const wordKeys=[];export function words(list){for(const[k,t,col]of list){if(A['w_'+k]){const a=A['w_'+k];g.clearRect(a.x,a.y,a.W,a.H);drawWord(a,t,col)}else{const W=440,H=76;if(px+W>SZ){px=2;py+=rowH+2;rowH=0}const a=A['w_'+k]={x:px,y:py,W,H,u0:px/SZ,v0:py/SZ,u1:(px+W)/SZ,v1:(py+H)/SZ,w:W/SC,h:H/SC};px+=W+2;rowH=Math.max(rowH,H);drawWord(a,t,col);wordKeys.push(k)}}setAtlas(cv)}
function drawWord(a,t,col){g.save();g.beginPath();g.rect(a.x,a.y,a.W,a.H);g.clip();g.translate(a.x+a.W/2,a.y+a.H/2+3);g.textAlign='center';g.textBaseline='middle';let f=52;g.font=`${f}px DynaPuff`;const m=g.measureText(t).width;if(m>a.W-26)f*=(a.W-26)/m;g.font=`${f}px DynaPuff`;g.lineJoin='round';g.lineWidth=13;g.strokeStyle=INK;g.strokeText(t,0,0);g.fillStyle=lin(g,-24,22,'#ffffff',col);g.fillText(t,0,0);g.restore()}

export function makeAtlas(){cv=document.createElement('canvas');cv.width=cv.height=SZ;g=cv.getContext('2d');
  add('glow',120,120,c=>{c.fillStyle=rad(c,0,0,60,'rgba(255,255,255,1)','rgba(255,255,255,.42)','rgba(255,255,255,.14)','rgba(255,255,255,.03)','rgba(255,255,255,0)');c.fillRect(-60,-60,120,120)});
  add('halo',250,250,c=>{const q=c.createRadialGradient(0,0,60,0,0,125);[[0,0],[.58,0],[.62,.75],[.72,.4],[.86,.12],[1,0]].forEach(([k,a])=>q.addColorStop(k,`rgba(255,255,255,${a})`));c.fillStyle=q;c.fillRect(-125,-125,250,250)});
  add('ring',160,160,c=>{const q=c.createRadialGradient(0,0,50,0,0,80);[[0,0],[.55,.12],[.82,1],[.9,.9],[1,0]].forEach(([k,a])=>q.addColorStop(k,`rgba(255,255,255,${a})`));c.fillStyle=q;c.fillRect(-80,-80,160,160)});
  add('arrow',104,120,c=>{c.lineJoin='round';poly(c,[[-19,-46],[19,-46],[19,-2],[41,-2],[0,44],[-41,-2],[-19,-2]]);c.lineWidth=17;c.strokeStyle=INK;c.stroke();const q=c.createLinearGradient(0,-46,0,44);q.addColorStop(0,'#fff6c8');q.addColorStop(.5,'#ffd23e');q.addColorStop(1,'#ff9b2e');c.fillStyle=q;c.lineWidth=5;c.strokeStyle=q;c.stroke();c.fill()});
  add('dot',24,24,c=>{circ(c,0,0,10);c.fillStyle='#fff';c.fill()});
  add('soft',40,40,c=>{c.fillStyle=rad(c,0,0,20,'rgba(255,255,255,1)','rgba(255,255,255,.7)','rgba(255,255,255,0)');c.fillRect(-20,-20,40,40)});
  add('streak',90,10,c=>{const q=c.createLinearGradient(-45,0,45,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.75,'#fff');q.addColorStop(1,'rgba(255,255,255,.2)');c.fillStyle=q;ell(c,0,0,44,3.6);c.fill()});
  add('beam',40,240,c=>{const q=c.createLinearGradient(0,120,0,-120);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;poly(c,[[-4,120],[4,120],[19,-120],[-19,-120]]);c.fill()});
  add('twinkle',40,40,c=>{c.fillStyle='#fff';c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i&1?2.6:19;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill()});
  add('smoke',56,56,c=>{for(const[x,y,r]of[[-9,3,15],[8,5,14],[0,-9,15],[0,3,17]]){circ(c,x,y,r);c.fillStyle='#fff';c.fill()}});
  add('flame',70,34,c=>{const q=c.createLinearGradient(35,0,-35,0);q.addColorStop(0,'#fff');q.addColorStop(.3,'#ffe27a');q.addColorStop(.65,'#ff7a2c');q.addColorStop(1,'rgba(255,60,40,0)');c.fillStyle=q;c.beginPath();c.moveTo(33,-13);c.quadraticCurveTo(0,-19,-34,0);c.quadraticCurveTo(0,19,33,13);c.quadraticCurveTo(38,0,33,-13);c.fill()});
  add('cone',120,110,c=>{const q=c.createLinearGradient(55,0,-60,0);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.25,'rgba(255,214,120,.75)');q.addColorStop(.6,'rgba(255,120,60,.35)');q.addColorStop(1,'rgba(255,80,60,0)');c.fillStyle=q;c.beginPath();c.moveTo(56,0);c.quadraticCurveTo(44,-34,-58,-52);c.quadraticCurveTo(0,-26,22,0);c.quadraticCurveTo(0,26,-58,52);c.quadraticCurveTo(44,34,56,0);c.fill()});
  // debris, tinted by the ground it came from
  [[[-9,-7],[4,-11],[11,-1],[6,9],[-7,8]],[[-10,0],[-2,-10],[9,-6],[8,6],[-4,10]],[[-6,-9],[8,-7],[10,4],[0,10],[-10,3]]].forEach((p,i)=>add('chunk'+i,28,28,c=>{poly(c,p);fs(c,lin(c,-10,10,'#fff','#b9b9b9'),'#3a3048',2.6)}));
  // treasure
  const wh='rgba(255,255,255,';
  add('gem0',32,32,c=>gem(c,[[-10,-7],[0,-13],[10,-7],[10,7],[0,13],[-10,7]],'#36d96b',c=>{c.fillStyle=wh+'.45)';poly(c,[[-10,-7],[0,-13],[0,0]]);c.fill();c.fillStyle=wh+'.2)';poly(c,[[0,-13],[10,-7],[0,0]]);c.fill()}));
  add('gem1',36,36,c=>gem(c,[[-15,-4],[-8,-13],[8,-13],[15,-4],[0,15]],'#33b5ff',c=>{c.fillStyle=wh+'.5)';poly(c,[[-8,-13],[0,-4],[-15,-4]]);c.fill();c.fillStyle=wh+'.25)';poly(c,[[0,-4],[8,-13],[15,-4],[0,15]]);c.fill()}));
  add('gem2',38,38,c=>gem(c,[[-12,-12],[12,-12],[16,0],[12,12],[-12,12],[-16,0]],'#ff3f6c',c=>{c.fillStyle=wh+'.4)';poly(c,[[-12,-12],[12,-12],[7,-5],[-7,-5]]);c.fill();c.fillStyle=wh+'.18)';poly(c,[[-7,-5],[7,-5],[7,5],[-7,5]]);c.fill()}));
  add('gem3',44,44,c=>gem(c,[[0,-19],[14,-9],[16,6],[0,19],[-16,6],[-14,-9]],'#b04dff',c=>{c.fillStyle=wh+'.5)';poly(c,[[0,-19],[-14,-9],[-4,-2]]);c.fill();c.fillStyle=wh+'.28)';poly(c,[[0,-19],[14,-9],[-4,-2],[0,19]]);c.fill()}));
  add('gem4',52,52,c=>{gem(c,[[-20,-6],[-11,-18],[11,-18],[20,-6],[0,22]],'#ffc21a',c=>{c.fillStyle=wh+'.65)';poly(c,[[-11,-18],[0,-6],[-20,-6]]);c.fill();c.fillStyle=wh+'.35)';poly(c,[[0,-6],[11,-18],[20,-6],[0,22]]);c.fill()});c.fillStyle='#fff';star(c,7,.25,4,0,-9,-11);c.fill()});
  add('dust',26,26,c=>{star(c,11,.5,5);fs(c,lin(c,-11,11,'#fff6c0','#ffc83a'),INK,2.6)});
  add('bat',46,54,c=>{c.beginPath();c.roundRect(-6,-24,12,10,3);fs(c,'#cfd6ea');c.beginPath();c.roundRect(-15,-17,30,40,8);fs(c,lin(c,-17,23,'#7dffb0','#19c36b'),INK,3.5);poly(c,[[3,-11],[-9,5],[-1,5],[-4,17],[9,0],[1,0]]);fs(c,'#fff',INK,2)});
  add('shard',60,60,c=>{c.save();star(c,26,.5,5);fs(c,lin(c,-24,24,'#fffbe0','#ffd23e','#ff9a1f'),INK,4);star(c,26,.5,5);c.clip();c.fillStyle='rgba(255,255,255,.55)';poly(c,[[0,-28],[-30,-8],[-8,0]]);c.fill();c.restore();c.strokeStyle='rgba(28,18,56,.5)';c.lineWidth=2.4;c.beginPath();c.moveTo(4,-10);c.lineTo(-2,0);c.lineTo(6,6);c.lineTo(1,14);c.stroke()});
  add('shard_off',60,60,c=>{star(c,25,.5,5);fs(c,'rgba(20,12,44,.55)','rgba(255,255,255,.55)',3.5)});
  const cap=(k,col,f)=>add('cap_'+k,66,66,c=>{circ(c,0,0,28);fs(c,rad(c,-8,-10,40,shade(col,.6),col,shade(col,-.45)),INK,4);c.fillStyle=c.strokeStyle='#fff';c.lineWidth=4.5;f(c);c.fillStyle=wh+'.5)';ell(c,-9,-18,9,4,-.5);c.fill()});
  cap('mega','#ff5a4d',c=>{for(const a of[0,1,2,3]){c.save();c.rotate(a*Math.PI/2+Math.PI/4);c.beginPath();c.moveTo(4,0);c.lineTo(15,0);c.moveTo(9,-6);c.lineTo(16,0);c.lineTo(9,6);c.stroke();c.restore()}});
  cap('rockets','#8a5bff',c=>{for(const q of[-9,0,9]){c.save();c.translate(q,q?4:-2);poly(c,[[0,-13],[4.5,-4],[4.5,8],[-4.5,8],[-4.5,-4]]);c.fill();c.restore()}});
  cap('magnet','#ffb01f',c=>{c.lineWidth=8;c.lineCap='butt';c.beginPath();c.arc(0,-1,10,Math.PI,0,true);c.moveTo(-10,-1);c.lineTo(-10,-14);c.moveTo(10,-1);c.lineTo(10,-14);c.stroke()});
  cap('turbo','#28b8ff',c=>{poly(c,[[4,-17],[-12,3],[-1,3],[-5,17],[12,-4],[1,-4]]);c.fill()});
  cap('saws','#28cf8a',c=>{c.beginPath();for(let i=0;i<20;i++){const a=i*TAU/20,r=i&1?11:17;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();circ(c,0,0,5);c.fillStyle='#28cf8a';c.fill()});
  // dangers
  add('bomb',64,70,c=>{c.strokeStyle='#caa46a';c.lineWidth=4;c.beginPath();c.moveTo(6,-20);c.quadraticCurveTo(12,-33,22,-27);c.stroke();circ(c,0,4,24);fs(c,rad(c,-8,-6,36,'#7a6cae','#3b2f66','#221845'),INK,4);c.beginPath();c.roundRect(-8,-26,16,10,3);fs(c,'#8a7dbb');c.fillStyle='#ff5a4d';star(c,11,.45,5,-Math.PI/2,0,6);c.fill();c.fillStyle=wh+'.6)';ell(c,-10,-7,6,3.5,-.6);c.fill()});
  add('mine',66,66,c=>{for(let i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4);poly(c,[[-6,-18],[6,-18],[0,-32]]);fs(c,'#d9d3ee');c.restore()}circ(c,0,0,21);fs(c,rad(c,-6,-8,30,'#ff9b8a','#e8334a','#8f1640'),INK,4);c.fillStyle='#fff';for(const q of[-7,7]){ell(c,q,-1,4.6,5.6);c.fill()}c.fillStyle=INK;for(const q of[-6,6]){circ(c,q,0,2.4);c.fill()}c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(-13,-10);c.lineTo(-4,-7);c.moveTo(13,-10);c.lineTo(4,-7);c.stroke()});
  add('shot',34,34,c=>{circ(c,0,0,13);fs(c,rad(c,0,0,14,'#fff','#ff9bd0','#ff2f7d'),INK,2.6)});
  add('rock0',110,104,c=>{poly(c,[[-46,-10],[-30,-40],[8,-46],[42,-26],[48,8],[26,42],[-14,44],[-42,22]]);fs(c,lin(c,-46,46,'#c9bfe0','#8b7fb0','#584b80'),INK,4.5);for(const[x,y,r]of[[-14,-14,10],[16,8,13],[-20,18,7],[18,-24,6]]){circ(c,x,y,r);c.fillStyle='rgba(40,25,80,.35)';c.fill();c.beginPath();c.arc(x,y,r,.4,2.4);c.strokeStyle=wh+'.35)';c.lineWidth=2.5;c.stroke()}});
  add('rock1',70,66,c=>{poly(c,[[-28,-8],[-14,-27],[14,-26],[30,-6],[22,22],[-8,28],[-29,12]]);fs(c,lin(c,-28,28,'#c9bfe0','#8b7fb0','#584b80'),INK,4);for(const[x,y,r]of[[-6,-8,7],[10,8,6]]){circ(c,x,y,r);c.fillStyle='rgba(40,25,80,.35)';c.fill()}});
  add('whead',86,80,c=>{for(const q of[-1,1]){c.save();c.scale(1,q);c.beginPath();c.moveTo(16,8);c.quadraticCurveTo(40,12,40,30);c.quadraticCurveTo(28,34,8,24);c.closePath();fs(c,'#fff2d0',INK,3.5);c.restore()}circ(c,-4,0,30);fs(c,rad(c,-10,-12,46,'#fff','#d8d8d8','#8c8c8c'),INK,4.5);c.fillStyle='#fff';for(const q of[-13,13]){circ(c,8,q,8.5);fs(c,'#fff',INK,3)}c.fillStyle='#e8334a';for(const q of[-12,12]){circ(c,11,q,4);c.fill()}c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(-3,-24);c.lineTo(14,-17);c.moveTo(-3,24);c.lineTo(14,17);c.stroke()});
  add('wseg',66,66,c=>{circ(c,0,0,26);fs(c,rad(c,-8,-10,42,'#fff','#d8d8d8','#8c8c8c'),INK,4.5);c.beginPath();c.arc(0,0,17,-.9,.9);c.strokeStyle='rgba(28,18,56,.35)';c.lineWidth=5;c.stroke()});
  add('turret',70,64,c=>{c.beginPath();c.roundRect(-28,8,56,22,6);fs(c,lin(c,8,30,'#9a93c4','#575088'),INK,4);c.beginPath();c.arc(0,10,21,Math.PI,0);c.closePath();fs(c,lin(c,-12,10,'#ff9b8a','#e8334a'),INK,4);circ(c,0,0,6);fs(c,'#fff6c0',INK,2.5)});
  add('barrel',52,22,c=>{c.beginPath();c.roundRect(-22,-7,38,14,4);fs(c,lin(c,-7,7,'#b9b3dc','#5d568f'),INK,3.5);c.beginPath();c.roundRect(12,-10,11,20,4);fs(c,'#e8334a',INK,3)});
  add('shield',74,44,c=>{c.beginPath();c.roundRect(-33,-16,66,32,12);fs(c,lin(c,-16,16,'#fff','#c4c4d6','#7d7d99'),INK,4.5);for(const q of[-21,21]){circ(c,q,0,4.5);fs(c,'#8f8fae',INK,2.4)}c.fillStyle='rgba(28,18,56,.25)';c.fillRect(-10,-13,20,26)});
  add('missile',44,24,c=>{c.beginPath();c.moveTo(-14,-7);c.lineTo(6,-7);c.quadraticCurveTo(19,-4,19,0);c.quadraticCurveTo(19,4,6,7);c.lineTo(-14,7);c.closePath();fs(c,lin(c,-7,7,'#fff','#a68cff'),INK,3);c.fillStyle='#ff5a4d';c.fillRect(-12,-5,5,10)});
  add('saw',56,56,c=>{c.beginPath();for(let i=0;i<28;i++){const a=i*TAU/28,r=i&1?18:25;c.lineTo(Math.cos(a+(i&1?0:.12))*r,Math.sin(a+(i&1?0:.12))*r)}c.closePath();fs(c,rad(c,-6,-6,28,'#fff','#c9d6ea','#7f8db0'),INK,3.5);circ(c,0,0,6);fs(c,'#28cf8a',INK,3)});
  // the captive star and its cage
  const face=(c,m)=>{c.fillStyle=c.strokeStyle='#5a2a10';c.lineWidth=4;for(const q of[-15,15]){if(m==='sleep'){c.beginPath();c.arc(q,-2,7,.15,Math.PI-.15);c.stroke()}else if(m==='happy'){ell(c,q,-3,5.5,8);c.fill();c.fillStyle='#fff';circ(c,q+2,-6,2.4);c.fill();c.fillStyle='#5a2a10'}else{c.beginPath();c.arc(q,2,7,Math.PI,0);c.stroke()}}c.beginPath();if(m==='sleep')c.arc(0,16,4,0,TAU);else c.arc(0,9,9,.1,Math.PI-.1);if(m==='happy'){c.closePath();c.fillStyle='#ff5a6a';c.fill()}c.stroke();c.fillStyle='rgba(255,90,90,.4)';for(const q of[-27,27]){ell(c,q,9,7,4.5);c.fill()}};
  const rs=(c,r)=>{c.beginPath();for(let i=0;i<=80;i++){const a=i/80*TAU-Math.PI/2,q=r*(1+.24*Math.cos((a+Math.PI/2)*5));c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath()};
  for(const m of['sleep','happy','joy'])add('star_'+m,150,150,c=>{rs(c,56);fs(c,rad(c,-12,-18,86,'#fffdf0','#ffe766','#ffb52e','#ff8f1f'),'#a3480c',5);c.fillStyle='rgba(255,255,255,.6)';ell(c,-20,-32,13,6,-.7);c.fill();face(c,m)});
  add('shell',216,216,c=>{const p=[];for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;p.push([Math.cos(a)*100,Math.sin(a)*100])}poly(c,p);c.fillStyle=rad(c,0,0,102,'rgba(255,255,255,.04)','rgba(255,255,255,.12)','rgba(255,255,255,.62)');c.fill();c.strokeStyle='#fff';c.lineWidth=11;c.stroke();c.lineWidth=5;c.globalAlpha=.75;for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*98,Math.sin(a)*98);c.lineTo(Math.cos(a+.39)*66,Math.sin(a+.39)*66);c.lineTo(Math.cos(a+.785)*98,Math.sin(a+.785)*98);c.stroke()}c.globalAlpha=.8;c.fillStyle='#fff';poly(c,[[-62,-70],[-30,-86],[-70,-34]]);c.fill()});
  let q=11;const rnd=()=>(q=(q*16807)%2147483647)/2147483647;for(let k=1;k<=3;k++)add('crack'+k,216,216,c=>{c.strokeStyle='#fff';for(let i=0;i<k*4+1;i++){let a=rnd()*TAU,r=98;c.lineWidth=6;c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);while(r>98-26*k){r-=10+rnd()*8;a+=(rnd()-.5)*.5;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.stroke()}});
  // things standing on the surface; feet at the bottom edge
  const D=(n,w,h,f)=>{add('d_'+n,w,h+12,c=>{c.translate(0,h/2-2);f(c)})[5]=h/2-2};// origin on the ground line, picture above it
  D('tree',84,100,c=>{c.beginPath();c.roundRect(-7,-46,14,52,5);fs(c,'#9b5a34',INK,4);for(const[x,y,r]of[[-18,-56,19],[18,-54,18],[0,-74,22]]){circ(c,x,y,r);fs(c,'#59c23d',INK,4)}for(const[x,y,r]of[[-18,-56,17],[18,-54,16],[0,-74,20],[0,-58,20]]){circ(c,x,y,r);c.fillStyle='#59c23d';c.fill()}c.fillStyle='#8fe35c';for(const[x,y,a,b]of[[-6,-84,11,6],[-24,-62,7,4]]){ell(c,x,y,a,b,-.4);c.fill()}});
  D('pine',72,104,c=>{c.beginPath();c.roundRect(-6,-20,12,26,4);fs(c,'#7a5136',INK,4);[[-30,-14,30],[-25,-40,25],[-18,-64,18]].forEach(([x,y,w],i)=>{poly(c,[[x,y],[0,y-36],[w,y]]);fs(c,'#2f9c78',INK,4);poly(c,[[x*.55,y-17],[0,y-36],[w*.55,y-17],[w*.2,y-13],[0,y-19],[-w*.25,y-13]]);c.fillStyle='#f4fdff';c.fill()})});
  D('flower',38,52,c=>{c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(5,-14,0,-28);c.stroke();c.strokeStyle='#58c13c';c.lineWidth=4;c.stroke();for(let i=0;i<5;i++){const a=i*TAU/5;circ(c,Math.cos(a)*9,-34+Math.sin(a)*9,7);fs(c,'#ff8ac4',INK,3)}circ(c,0,-34,6);fs(c,'#ffe14a',INK,2.5)});
  D('shroom',64,60,c=>{c.beginPath();c.roundRect(-9,-28,18,33,7);fs(c,'#fff1dc',INK,4);c.beginPath();c.moveTo(-28,-24);c.quadraticCurveTo(-26,-56,0,-56);c.quadraticCurveTo(26,-56,28,-24);c.quadraticCurveTo(0,-16,-28,-24);fs(c,lin(c,-56,-20,'#ff7a6b','#e23a4e'),INK,4);c.fillStyle='#fff';for(const[x,y,r]of[[-12,-36,5],[6,-44,6],[16,-30,4]]){circ(c,x,y,r);c.fill()}});
  D('house',84,80,c=>{c.beginPath();c.roundRect(-26,-40,52,46,5);fs(c,'#fff1dc',INK,4);poly(c,[[-38,-36],[0,-72],[38,-36]]);fs(c,lin(c,-72,-36,'#ff8f5c','#e2543a'),INK,4);c.beginPath();c.roundRect(-8,-22,16,28,7);fs(c,'#8b5cc7',INK,3)});
  D('icicle',54,86,c=>{for(const[x,h,w,a]of[[-12,48,10,-.25],[12,42,9,.3],[0,78,13,0]]){c.save();c.translate(x,4);c.rotate(a);poly(c,[[-w,0],[-w*.7,-h*.6],[0,-h],[w*.7,-h*.55],[w,0]]);fs(c,lin(c,-h,0,'#ffffff','#8fe4ff','#4aa9ee'),INK,3.6);c.fillStyle=wh+'.6)';poly(c,[[-w*.5,0],[-w*.4,-h*.55],[0,-h*.92],[-w*.05,0]]);c.fill();c.restore()}});
  D('snowman',52,78,c=>{circ(c,0,-14,20);fs(c,'#f4fbff',INK,4);circ(c,0,-44,15);fs(c,'#fff',INK,4);c.fillStyle=INK;circ(c,-5,-47,2.2);c.fill();circ(c,5,-47,2.2);c.fill();poly(c,[[0,-43],[13,-40],[0,-39]]);fs(c,'#ff8f3c',INK,2);c.beginPath();c.roundRect(-12,-72,24,14,3);fs(c,'#ff5a5f',INK,3.5)});
  D('cane',50,92,c=>{const p=()=>{c.beginPath();c.moveTo(-8,4);c.lineTo(-8,-58);c.arc(6,-58,14,Math.PI,.1)};p();c.strokeStyle=INK;c.lineWidth=18;c.stroke();p();c.strokeStyle='#fff';c.lineWidth=11;c.stroke();p();c.strokeStyle='#ff4d6d';c.setLineDash([9,11]);c.lineCap='butt';c.stroke();c.setLineDash([])});
  D('lolly',60,96,c=>{c.beginPath();c.roundRect(-4,-44,8,50,3);fs(c,'#fff',INK,3.5);circ(c,0,-62,24);fs(c,'#ff8ac4',INK,4);c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();for(let i=0;i<46;i++){const a=i*.32,r=i*.44;c.lineTo(Math.cos(a)*r,-62+Math.sin(a)*r)}c.stroke();circ(c,0,-62,24);c.strokeStyle=INK;c.lineWidth=4;c.stroke()});
  D('cupcake',66,66,c=>{poly(c,[[-20,-26],[20,-26],[14,5],[-14,5]]);fs(c,'#6fd6ff',INK,4);c.strokeStyle='rgba(28,18,56,.35)';c.lineWidth=3;for(const x of[-8,0,8]){c.beginPath();c.moveTo(x*1.2,-24);c.lineTo(x,3);c.stroke()}for(const[y,w]of[[-30,25],[-42,18],[-53,11]]){ell(c,0,y,w,10);fs(c,'#ffd3ea',INK,3.6)}circ(c,0,-62,6);fs(c,'#ff3f5c',INK,3)});
  D('vent',84,62,c=>{poly(c,[[-36,6],[-16,-40],[-8,-36],[8,-36],[16,-40],[36,6]]);fs(c,lin(c,-40,6,'#7b5a70','#46324f'),INK,4);ell(c,0,-38,15,6);fs(c,'#ffb02e',INK,3.5);c.strokeStyle='#ff7a2c';c.lineWidth=6;c.beginPath();c.moveTo(-6,-34);c.quadraticCurveTo(-14,-20,-10,-10);c.moveTo(8,-34);c.lineTo(12,-18);c.stroke()});
  D('spike',56,84,c=>{poly(c,[[-20,6],[-14,-30],[-2,-74],[10,-34],[20,6]]);fs(c,lin(c,-74,6,'#8a6aa8','#3c2856'),INK,4);c.fillStyle=wh+'.28)';poly(c,[[-14,4],[-9,-30],[-2,-66],[-1,4]]);c.fill()});
  D('dead',70,92,c=>{const p=()=>{c.beginPath();c.moveTo(0,4);c.lineTo(0,-44);c.lineTo(-18,-66);c.moveTo(0,-44);c.lineTo(16,-76);c.moveTo(0,-26);c.lineTo(20,-44)};p();c.strokeStyle=INK;c.lineWidth=15;c.stroke();p();c.strokeStyle='#8a5a5e';c.lineWidth=8;c.stroke()});
  D('dish',74,80,c=>{poly(c,[[-14,6],[-4,-34],[4,-34],[14,6]]);fs(c,'#8f8fae',INK,4);c.save();c.translate(0,-44);c.rotate(-.5);c.beginPath();c.arc(0,0,27,.1,Math.PI-.1);c.closePath();fs(c,'#e8edf8',INK,4);c.beginPath();c.moveTo(0,4);c.lineTo(0,-20);c.stroke();circ(c,0,-22,5);fs(c,'#ff5a4d',INK,3);c.restore()});
  D('pipe',56,84,c=>{c.beginPath();c.roundRect(-13,-58,26,64,4);fs(c,lin(c,-58,4,'#b2bbd2','#69749a'),INK,4);c.beginPath();c.roundRect(-19,-70,38,17,5);fs(c,'#ffb01f',INK,4);c.fillStyle='rgba(28,18,56,.3)';c.fillRect(-13,-34,26,6)});
  D('lamp',46,90,c=>{c.beginPath();c.roundRect(-4,-56,8,62,3);fs(c,'#8f8fae',INK,3.6);circ(c,0,-68,14);fs(c,rad(c,-3,-72,18,'#fff','#7dffd8','#1fc9a4'),INK,4)});
  for(const m of['ok','blink','happy','hurt'])add('ship_'+m,...BOX,c=>ship(c,0,m));for(let k=0;k<6;k++)add('drill'+k,58,50,c=>drill(c,SHIPS[0].d,k/6));
  const ch='0123456789+x%-!';for(const k of ch)add('c_'+k,30,42,c=>{c.font='36px DynaPuff';c.textAlign='center';c.textBaseline='middle';c.lineWidth=8;c.strokeStyle=INK;c.strokeText(k,0,2);c.fillStyle='#fff';c.fillText(k,0,2)});
  pack();return cv}
export const upload=()=>setAtlas(cv);export const atlasCanvas=()=>cv;
