// The store cover, painted from the game's own art. One scene, composed three times: wide, tall and square.
import{makeAtlas,paint}from'../../src/atlas.js';import{thumb,rng}from'../../src/planet.js';import{WORLDS}from'../../src/levels.js';
// deeper colours than in play: the orange ship and the yellow star have to jump out at thumbnail size
Object.assign(WORLDS[0].lay.top,{c:['#d9823c','#f0a55c','#a85a2c']});Object.assign(WORLDS[0].lay.rock,{c:['#6b3bb0','#8f5fd8','#4a2488'],mot:['stones','cracks','bones']});Object.assign(WORLDS[0].lay.dense,{c:['#43208c','#6a40bd','#2c1266']});
const TAU=Math.PI*2,INK='#1c1238',{sin,cos,hypot,atan2,PI}=Math;
const lin=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>Array.isArray(v)?g.addColorStop(v[0],v[1]):g.addColorStop(i/(s.length-1),v));return g};
const rad=(c,x,y,r0,r,...s)=>{const g=c.createRadialGradient(x,y,r0,x,y,r);s.forEach((v,i)=>Array.isArray(v)?g.addColorStop(v[0],v[1]):g.addColorStop(i/(s.length-1),v));return g};
const at=(c,x,y,r,s,f)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);f(c);c.restore()};
const glow=(c,x,y,r,col,a=1)=>{c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.fillStyle=rad(c,x,y,0,r,[0,col+'ff'],[.35,col+'77'],[.7,col+'1c'],[1,col+'00']);c.fillRect(x-r,y-r,r*2,r*2);c.restore()};
const L={
 wide:{W:1920,H:1080,P:[1160,500,560],S:[1190,478,150],ship:[545,318,.27,5.3],title:{lines:['Starburrow'],x:960,y:925,size:258,arc:18},trees:[[-2.62,'tree',1.9],[-2.36,'shroom',1.8],[-1.95,'tree',2],[-1.05,'tree',2],[-.76,'flower',2.1],[-.5,'flower',2],[-.26,'tree',2.1],[.02,'shroom',1.9],[.26,'tree',1.9]],u:1},
 tall:{W:800,H:1200,P:[430,600,430],S:[485,640,120],ship:[222,322,.80,3.55],title:{lines:['Star','burrow'],x:400,y:900,size:206,lh:168,arc:10},trees:[[-2.98,'tree',1.4],[-1.42,'tree',1.45],[-1.14,'shroom',1.3],[-.86,'tree',1.4],[-.55,'flower',1.5],[-.25,'flower',1.4],[.02,'tree',1.4],[2.8,'shroom',1.3]],u:.78},
 square:{W:800,H:800,P:[470,330,385],S:[525,330,100],ship:[200,185,.42,3.0],title:{lines:['Star','burrow'],x:400,y:560,size:184,lh:146,arc:8},trees:[[-2.7,'tree',1.2],[-1.75,'tree',1.2],[-1.3,'shroom',1.2],[-.95,'tree',1.25],[-.62,'flower',1.3],[-.3,'flower',1.2],[-.08,'tree',1.25],[.25,'tree',1.2]],u:.68}};
// the same tall cover at 1080x1620, the first frame of the upright video
{const q=L.tall,k=1.35,m=a=>a.map(v=>v*k),t=q.title;L.video={W:1080,H:1620,P:m(q.P),S:m(q.S),ship:[q.ship[0]*k,q.ship[1]*k,q.ship[2],q.ship[3]*k],title:{...t,x:t.x*k,y:t.y*k,size:t.size*k,lh:t.lh*k,arc:t.arc*k},trees:q.trees.map(([a,n,z])=>[a,n,z*k]),u:q.u*k}}

function space(c,W,H,rnd){c.fillStyle=lin(c,0,0,W*.3,H,'#2b7fc4','#234a9e','#2a2470','#1a1450');c.fillRect(0,0,W,H);c.save();c.globalCompositeOperation='screen';
  for(let i=0;i<26;i++){const x=rnd()*W,y=rnd()*H,r=(.12+rnd()*.3)*Math.max(W,H),k=rnd();c.globalAlpha=.10+rnd()*.13;c.fillStyle=rad(c,x,y,0,r,[0,k<.4?'#7a5cff':k<.75?'#35c3ff':'#ff6fc4'],[1,'#00000000']);c.fillRect(x-r,y-r,2*r,2*r)}c.restore();
  for(let i=0;i<W*H/9500;i++){const x=rnd()*W,y=rnd()*H,s=rnd();c.globalAlpha=.35+rnd()*.6;c.fillStyle='#fff';if(s>.9)at(c,x,y,rnd(),.25+rnd()*.55,c=>paint(c,'twinkle'));else{c.beginPath();c.arc(x,y,.8+s*1.9,0,TAU);c.fill()}}c.globalAlpha=1}

// the hole the ship has drilled: from the star's chamber out through the surface
function hole(q,m){const[sx,sy,sr]=q.S,[px,py,ra]=q.ship,R=q.P[2],k=q.ship[3];const a=atan2(sy-py,sx-px),nx=-sin(a),ny=cos(a),w=k*27+m,len=hypot(sx-px,sy-py),back=len+R*.75;const p=new Path2D(),pts=[];const N=26;
  for(let i=0;i<=N;i++){const t=i/N,d=back*t;const wob=sin(i*1.7)*k*1.3+sin(i*3.1)*k*.8;pts.push([sx-cos(a)*d+nx*(w+wob),sy-sin(a)*d+ny*(w+wob)])}
  for(let i=N;i>=0;i--){const t=i/N,d=back*t,wob=sin(i*1.9+2)*k*1.3+sin(i*2.7)*k*.8;pts.push([sx-cos(a)*d-nx*(w+wob),sy-sin(a)*d-ny*(w+wob)])}
  pts.forEach((v,i)=>i?p.lineTo(...v):p.moveTo(...v));p.closePath();const c=new Path2D();for(let i=0;i<=60;i++){const b=i/60*TAU,r=sr*1.42+m+sin(b*7)*4*q.u+sin(b*11+1)*5*q.u;c.lineTo(sx+cos(b)*r,sy+sin(b)*r)}c.closePath();return[p,c]}

export function coverShip(c,happy=true){// same little ship as in the game, with the detail a big picture needs
  const A='#ff7a3c';c.lineJoin=c.lineCap='round';
  const st=(w,s=INK)=>{c.strokeStyle=s;c.lineWidth=w;c.stroke()};
  // nozzle
  c.beginPath();c.roundRect(-52,-12,12,24,4);c.fillStyle=lin(c,0,-12,0,12,'#b9b4dd','#6d6799','#3b3563');c.fill();st(3);c.beginPath();c.roundRect(-43,-10,9,20,3);c.fillStyle=lin(c,0,-10,0,10,'#8f8abf','#433d6e');c.fill();st(2.6);
  for(const q of[-1,1]){c.save();c.scale(1,q);c.beginPath();c.moveTo(-12,17);c.quadraticCurveTo(-26,40,-46,40);c.quadraticCurveTo(-42,23,-34,9);c.closePath();c.fillStyle=lin(c,-12,12,-42,40,'#e2572a','#b93a22','#8c2424');c.fill();st(3.2);c.beginPath();c.moveTo(-17,20);c.quadraticCurveTo(-27,34,-40,36.5);st(2.2,'rgba(255,210,170,.6)');c.restore()}
  // body
  const body=()=>{c.beginPath();c.moveTo(-37,0);c.bezierCurveTo(-37,-20,-20,-27,-3,-27);c.bezierCurveTo(16,-27,30,-21,32,-17);c.lineTo(32,17);c.bezierCurveTo(30,21,16,27,-3,27);c.bezierCurveTo(-20,27,-37,20,-37,0);c.closePath()};
  body();c.fillStyle=lin(c,0,-27,0,27,[0,'#ffb27a'],[.3,'#ff8a48'],[.62,A],[1,'#c9431f']);c.fill();c.save();body();c.clip();
  c.fillStyle=lin(c,0,8,0,27,'#fff0d2','#ffd49c','#e39c62');c.beginPath();c.ellipse(-4,27,38,15.5,0,0,TAU);c.fill();c.beginPath();c.ellipse(-4,27,38,15.5,0,0,TAU);st(1.4,'rgba(140,50,20,.45)');
  c.beginPath();c.ellipse(-22,0,7,30,0,-PI/2,PI/2);st(1.5,'rgba(140,40,20,.5)');for(const y of[-15,-7.5,0,7.5]){c.beginPath();c.arc(-21+Math.abs(y)*-.12,y,1.15,0,TAU);c.fillStyle='rgba(120,35,20,.55)';c.fill()}
  c.fillStyle='rgba(255,255,255,.62)';c.beginPath();c.ellipse(-10,-20.5,16,3.2,-.1,0,TAU);c.fill();c.beginPath();c.arc(10.5,-22,1.8,0,TAU);c.fill();
  c.fillStyle=lin(c,-37,0,-20,0,'rgba(60,10,50,.35)','rgba(60,10,50,0)');c.fillRect(-38,-28,20,56);c.restore();body();st(3.6);
  // face
  const win=()=>{c.beginPath();c.roundRect(-7,-17,33,27,12.5)};win();c.fillStyle=INK;c.fill();st(6,'#fff3d6');win();st(2.4);c.save();win();c.clip();c.fillStyle=rad(c,10,-4,2,24,'#3a2f7a','#171036');c.fillRect(-10,-20,40,34);
  for(const x of[4.2,16.8]){c.fillStyle='#8ff6ff';c.shadowColor='#5fe8ff';c.shadowBlur=26;c.beginPath();c.ellipse(x,-5,4.1,6.2,0,0,TAU);c.fill();c.shadowBlur=0;c.fillStyle='#fff';c.beginPath();c.ellipse(x+1.2,-7.4,1.5,2,0,0,TAU);c.fill()}
  c.beginPath();c.arc(10.5,1.6,3.6,.15,PI-.15);st(2,'#8ff6ff');c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(-8,-18);c.lineTo(4,-18);c.lineTo(-6,4);c.lineTo(-10,4);c.fill();c.restore();
  // drill
  c.beginPath();c.roundRect(29,-23,9,46,4);c.fillStyle=lin(c,0,-23,0,23,'#d5d1ee','#8a84b4','#463f70');c.fill();st(3.2);
  const cone=()=>{c.beginPath();c.moveTo(37,-20.5);c.quadraticCurveTo(62,-17,83,0);c.quadraticCurveTo(62,17,37,20.5);c.closePath()};cone();c.fillStyle=lin(c,0,-20,0,20,[0,'#ffffff'],[.3,'#e3e9f7'],[.62,'#a9b4d2'],[1,'#626c94']);c.fill();c.save();cone();c.clip();
  for(let i=-1;i<5;i++){const x=38+i*11;c.beginPath();c.moveTo(x-5,-22);c.quadraticCurveTo(x+8,-2,x+7,22);c.lineTo(x+11.5,22);c.quadraticCurveTo(x+13,-2,x-.5,-22);c.closePath();c.fillStyle=lin(c,0,-20,0,20,'#7b84ab','#4b5380','#2f3260');c.fill()}
  c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(39,-15);c.quadraticCurveTo(58,-13,72,-4.6);c.quadraticCurveTo(56,-9,39,-10.6);c.fill();c.restore();cone();st(3.6)}

function title(c,o,u){c.save();c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';o.lines.forEach((t,li)=>{const f=o.size;c.font=`700 ${f}px DynaPuff`;const ws=[...t].map(ch=>c.measureText(ch).width*.965),tot=ws.reduce((a,b)=>a+b,0);let x=o.x-tot/2;const y0=o.y+li*(o.lh||0)+f*.3,G=[...t].map((ch,i)=>{const cx=x+ws[i]/2;x+=ws[i];const v=(cx-o.x)/(tot/2);return{ch,cx,y:y0+v*v*o.arc+(i%2?1:-1)*f*.014,r:v*.045+(i%2?.018:-.018)}});
   const pass=fn=>G.forEach(g=>{c.save();c.translate(g.cx,g.y);c.rotate(g.r);fn(g.ch);c.restore()});
   c.save();c.shadowColor='rgba(12,6,40,.75)';c.shadowBlur=f*.16;c.shadowOffsetY=f*.05;pass(ch=>{c.lineWidth=f*.21;c.strokeStyle=INK;c.strokeText(ch,0,0)});c.restore();
   pass(ch=>{c.lineWidth=f*.21;c.strokeStyle=INK;c.strokeText(ch,0,f*.055)});pass(ch=>{c.lineWidth=f*.05;c.strokeStyle='#b3470c';c.fillStyle='#b3470c';for(let k=5;k>0;k--){c.strokeText(ch,0,f*.011*k);c.fillText(ch,0,f*.011*k)}});
   pass(ch=>{c.lineWidth=f*.03;c.strokeStyle='#fff6cf';c.strokeText(ch,0,0);c.fillStyle=lin(c,0,-f*.74,0,f*.08,[0,'#fff7b8'],[.42,'#ffd83f'],[.62,'#ffb41f'],[1,'#ff8a1c']);c.fillText(ch,0,0)});
   // a clean shine on the upper part of every letter
   pass(ch=>{const cv=document.createElement('canvas'),s=Math.ceil(f*1.3);cv.width=cv.height=s;const g=cv.getContext('2d',{willReadFrequently:true});g.font=c.font;g.textAlign='center';g.translate(s/2,s*.85);g.fillText(ch,0,0);g.globalCompositeOperation='source-in';g.fillStyle=lin(g,0,-f*.74,0,-f*.32,'rgba(255,255,255,.75)','rgba(255,255,255,.12)');g.beginPath();g.ellipse(0,-f*.78,f*.62,f*.42,0,0,TAU);g.fill();g.globalCompositeOperation='destination-in';g.beginPath();g.ellipse(0,-f*.78,f*.62,f*.42,0,0,TAU);g.fill();c.drawImage(cv,-s/2,-s*.85)})});c.restore()}

export function cover(kind){const q=L[kind],{W,H,u}=q,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true}),rnd=rng(77),[px,py,R]=q.P,[sx,sy,sr]=q.S,[hx,hy,ha,hs]=q.ship;c.lineJoin=c.lineCap='round';
  space(c,W,H,rnd);const dir=atan2(sy-hy,sx-hx);
  // air around the planet
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=rad(c,px,py,R*.9,R*1.34,[0,'#7dffd2aa'],[.28,'#5fe0ff66'],[.65,'#4a9cff22'],[1,'#4a9cff00']);c.fillRect(0,0,W,H);c.restore();
  for(const[a,n,s]of q.trees)at(c,px+cos(a)*(R-6*u),py+sin(a)*(R-6*u),a+PI/2,s,c=>paint(c,'d_'+n));
  // the cut-open planet
  const PS=2600,pl=thumb(0,1,{R:560,l:[['top',1],['rock',.80],['dense',.52]]},PS,.008),D=R*2*1.12;
  const lay=document.createElement('canvas');lay.width=W;lay.height=H;const g=lay.getContext('2d',{willReadFrequently:true});g.lineJoin='round';
  const ink=document.createElement('canvas');ink.width=ink.height=PS/2;const k=ink.getContext('2d',{willReadFrequently:true});k.drawImage(pl,0,0,PS/2,PS/2);k.globalCompositeOperation='source-in';k.fillStyle=INK;k.fillRect(0,0,PS,PS);for(let i=0;i<32;i++){const a=i/32*TAU,w=9*u;g.drawImage(ink,px-D/2+cos(a)*w,py-D/2+sin(a)*w,D,D)}
  g.drawImage(pl,px-D/2,py-D/2,D,D);
  g.globalCompositeOperation='source-atop';// everything below stays on the planet
  g.fillStyle=rad(g,px-R*.35,py-R*.45,R*.2,R*1.7,[0,'rgba(255,240,200,.14)'],[.4,'rgba(255,240,200,0)'],[.7,'rgba(20,8,60,.12)'],[1,'rgba(20,8,60,.5)']);g.fillRect(0,0,W,H);
  // drilled hole with an inked edge
  const O=hole(q,9*u),I=hole(q,0);for(const p of O){g.fillStyle=INK;g.fill(p)}const hs2=hole(q,-1);g.save();const clip=new Path2D();I.forEach(p=>clip.addPath(p));g.clip(clip);g.fillStyle=rad(g,sx,sy,0,hypot(sx-hx,sy-hy)*1.5,[0,'#5a1f66'],[.3,'#2c1050'],[1,'#180a34']);g.fillRect(0,0,W,H);g.restore();
  g.save();g.clip(clip);g.lineWidth=26*u;g.strokeStyle='rgba(12,4,34,.5)';g.translate(5*u,9*u);I.forEach(p=>g.stroke(p));g.restore();
  // light breaking out of the middle
  g.globalCompositeOperation='source-atop';const crack=(a,l,w)=>{const p=[];let r=sr*.7,b=a;p.push([r,b]);while(r<sr*1.2+l){r+=(26+rnd()*34)*u;b+=(rnd()-.5)*.24;p.push([r,b])}const f=(lw,s)=>{g.fillStyle=s;g.beginPath();p.forEach(([r,b],i)=>{const h=lw*(1-i/(p.length-1));g.lineTo(sx+cos(b)*r-sin(b)*h,sy+sin(b)*r+cos(b)*h)});[...p].reverse().forEach(([r,b],j)=>{const i=p.length-1-j,h=lw*(1-i/(p.length-1));g.lineTo(sx+cos(b)*r+sin(b)*h,sy+sin(b)*r-cos(b)*h)});g.fill()};g.save();g.shadowColor='#ffb02e';g.shadowBlur=34*u;f(w*1.5,'#ff9a2c');g.restore();f(w,'#fff3a8')};
  for(let i=0;i<9;i++){const a=dir+PI+.62+i*(TAU-1.24)/8+(rnd()-.5)*.12;crack(a,R*(.24+rnd()*.24),(6.5+rnd()*4)*u);if(i%2)crack(a+.12+rnd()*.1,R*.16,4*u)}
  g.globalCompositeOperation='lighter';g.fillStyle=rad(g,sx,sy,sr*.5,sr*4,[0,'#ffb84a99'],[.35,'#ff8a3c30'],[1,'#ff7a2c00']);g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';c.drawImage(lay,0,0);
  // treasure in the ground
  const gems=[[.76,.42,3,2.2,.2],[.70,.98,2,2.1,-.3],[.74,-.18,1,2.3,.1],[.72,-.72,3,2,.3],[.60,-1.18,2,1.9,-.2],[.77,1.75,1,2.1,.2],[.66,2.3,4,1.9,0],[.80,2.75,2,1.9,.3]];for(const[d,a,t,s,r]of gems){const x=px+cos(a)*R*d,y=py+sin(a)*R*d;if(x<30||x>W-30||y<20||y>H)continue;if(hypot(x-hx,y-hy)<hs*70)continue;glow(c,x,y,86*u,['#36d96b','#33b5ff','#ff3f6c','#b04dff','#ffc21a'][t],.55);for(const[ox,oy,k]of[[-26,12,.72],[27,8,.66],[0,-6,1]])at(c,x+ox*u*s*.62,y+oy*u*s*.62,r+ox*.012,s*u*k*1.12,c=>paint(c,'gem'+t))}
  // the star
  c.save();c.globalCompositeOperation='lighter';c.translate(sx,sy);for(let i=0;i<14;i++){const a=i*TAU/14+.1,l=sr*(1.9+(i%2)*.75);c.save();c.rotate(a);c.fillStyle=lin(c,sr*.6,0,l,0,'rgba(255,236,150,.62)','rgba(255,190,80,0)');c.beginPath();c.moveTo(sr*.5,-sr*.05);c.lineTo(l,-sr*.2);c.lineTo(l,sr*.2);c.lineTo(sr*.5,sr*.05);c.fill();c.restore()}c.restore();glow(c,sx,sy,sr*2.1,'#ffc24a',.85);
  at(c,sx,sy,.1,sr/56,c=>paint(c,'star_happy'));
  // broken pieces of its crystal cage
  for(const[a,d,s,r]of[[.55,1.42,1,.3],[1.35,1.5,.8,1.2],[2.25,1.4,.95,2],[-.5,1.46,.85,-.6],[-1.35,1.42,1,.4],[2.95,1.5,.7,1]])at(c,sx+cos(a)*sr*d,sy+sin(a)*sr*d,r+a,sr*.0058*s,c=>{c.beginPath();c.moveTo(-30,-16);c.lineTo(2,-26);c.lineTo(30,-4);c.lineTo(10,22);c.lineTo(-22,16);c.closePath();c.fillStyle=lin(c,0,-26,0,22,'#ffffff','#ffeaa6','#ffc766');c.fill();c.strokeStyle=INK;c.lineWidth=7;c.stroke();c.beginPath();c.moveTo(-18,-10);c.lineTo(2,-17);c.lineTo(-4,4);c.fillStyle='rgba(255,255,255,.85)';c.fill()});
  // earth thrown up where it broke in, and off the drill
  const cols=[['#c9793f','#e9a55f','#8f4d2c'],['#7a5a86','#a886b6','#4d3a62'],['#6fd943','#a6f25e','#3a9e35']];const chunk=(x,y,s,r,k)=>at(c,x,y,r,s,c=>{const n=6,p=[];for(let i=0;i<n;i++){const a=i/n*TAU+(rnd()-.5)*.5,d=17*(.78+rnd()*.4);p.push([cos(a)*d,sin(a)*d])}c.beginPath();p.forEach(v=>c.lineTo(...v));c.closePath();c.fillStyle=lin(c,0,-18,0,18,cols[k][1],cols[k][0],cols[k][2]);c.fill();c.strokeStyle=INK;c.lineWidth=4.4;c.stroke();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-4,-7,6,3,-.4,0,TAU);c.fill()});
  const ea=atan2(hy-py,hx-px);for(let i=0;i<26;i++){const s=i%2?1:-1,b=ea+s*(.20+rnd()*.26),d=R*(.99+rnd()*.24),x=px+cos(b)*d,y=py+sin(b)*d;chunk(x,y,(.8+rnd()*1.5)*u*1.35,rnd()*6,i%5===0?2:0)}
  // flame and the ship
  const bx=cos(ha),by=sin(ha),tail=(d,n)=>[hx-bx*d*hs-by*n*hs,hy-by*d*hs+bx*n*hs];glow(c,...tail(74,0),hs*78,'#ff8a2c',.95);
  const fl=(k,w,cols)=>at(c,hx,hy,ha,hs,c=>{c.beginPath();c.moveTo(-46,-w);c.bezierCurveTo(-70,-w*1.7,-46-40*k,-w*1.1,-46-88*k,-2);c.bezierCurveTo(-46-52*k,-1,-46-60*k,5,-46-70*k,w*.8);c.bezierCurveTo(-46-40*k,w*.9,-70,w*1.7,-46,w);c.closePath();c.fillStyle=lin(c,-46,0,-46-88*k,0,...cols);c.fill()});
  fl(1.0,15,['#ff7a1c','#ff4f2c',[1,'rgba(255,60,60,.25)']]);fl(.74,11,['#ffc52e','#ff9a1f']);fl(.46,7,['#fffbe0','#ffe36a']);
  at(c,hx,hy,ha,hs,c=>{c.save();c.shadowColor='rgba(255,220,150,.9)';c.shadowBlur=46*u;coverShip(c);c.restore();coverShip(c)});
  const nose=[hx+bx*84*hs,hy+by*84*hs];for(let i=0;i<13;i++){const s=i%2?1:-1,a=ha+PI+s*(.55+rnd()*.75),d=hs*(26+rnd()*42);chunk(nose[0]+cos(a)*d,nose[1]+sin(a)*d,(.75+rnd()*.95)*u*1.35,rnd()*6,1)}
  glow(c,...nose,hs*17,'#fff0b0',.8);at(c,...nose,.3,hs*.5,c=>paint(c,'twinkle'));
  // vignette, then the name
  c.fillStyle=lin(c,0,H*.6,0,H,'rgba(20,10,60,0)','rgba(20,10,60,.62)');c.fillRect(0,0,W,H);title(c,q.title,u);return cv}
async function go(){await Promise.all([document.fonts.load('700 40px DynaPuff','Star')]);makeAtlas();window.COVER=k=>cover(k).toDataURL('image/png');window.READY=1}go();
