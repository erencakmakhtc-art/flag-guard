// The run: flying, digging, ramming, everything that lives in or around a planet.
import{M,HARD,WORLDS}from'./levels.js';import{makePlanet,dropPlanet,dens,matAt,carve,cut,regrow,sync}from'./planet.js';
import{view,sky,planet as drawPlanet,spr,flush}from'./gl.js';import{A}from'./atlas.js';import{wish,boosting}from'./input.js';import{snd}from'./audio.js';
const TAU=Math.PI*2,{sin,cos,atan2,hypot,min,max,abs,sqrt,exp,random:R0}=Math,cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>atan2(sin(a),cos(a)),rr=(a,b)=>a+R0()*(b-a);
const TIER=[[1,'gem0',[.35,1,.5]],[2,'gem1',[.3,.75,1]],[5,'gem2',[1,.35,.5]],[12,'gem3',[.75,.4,1]],[30,'gem4',[1,.8,.3]]];
export const DEBRIS=[null,...Array(7)];const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
export let G=null;export const quality={parts:520,stars:110};
export function statsFrom(up){const u=k=>up[k]||0;return{power:1+.36*u('drill'),speed:1+.055*u('drill'),ram:1+.42*u('ram'),tank:80+14*u('tank'),boost:1+.075*u('turbo'),thrift:1/(1+.11*u('turbo')),mag:58+17*u('magnet'),hull:1/(1+.24*u('hull')),luck:1+.1*u('luck')}}

export function start(L,wi,seed,st,opt={}){if(G)dropPlanet(G.P);const P=makePlanet(L,wi,seed,opt.big),rnd=P.rnd,g={P,L,W:WORLDS[wi],st,t:0,rt:0,phase:'play',ents:[],parts:[],deco:[],pops:[],worms:[],shots:[],mis:[],shield:[],gems:0,got:0,combo:0,ct:0,best:0,shards:0,batt:0,time:0,slow:1,hit:0,shake:0,flash:0,heat:0,crack:0,cam:{x:0,y:0,z:1,k:0},pow:{},opt,events:[],air:0,dive:0,tip:opt.tip||null,low:0,bigHit:0};G=g;
  const pal=P.W.lay;DEBRIS[1]=hex(pal.top.c[1]);DEBRIS[2]=hex(pal.rock.c[1]);DEBRIS[3]=hex(pal.dense.c[1]);DEBRIS[4]=[.75,.93,1];DEBRIS[5]=hex(wi===2?pal.mid.c[1]:'#ff9ad0');DEBRIS[6]=[.75,.8,.9];DEBRIS[7]=[1,.6,.2];
  const a0=-Math.PI/2-.55,d=P.R+230;g.s={x:cos(a0)*d,y:sin(a0)*d,vx:0,vy:0,h:a0+Math.PI,en:opt.en??st.tank,inv:0,stun:0,roll:0,f:0,air:true,blink:3,mood:0,sq:0,size:1,wet:0};g.s.vx=cos(g.s.h+.5)*260;g.s.vy=sin(g.s.h+.5)*260;g.s.px=g.s.x;g.s.py=g.s.y;g.s.ph=g.s.h;
  g.core={x:0,y:0,px:0,py:0,vx:0,vy:0,r:P.cr,hp:L.hp,max:L.hp,cd:0,sq:0,free:false,t:0,spit:3};
  const E=(k,x,y,o={})=>{const e={k,x,y,vx:0,vy:0,t:rnd()*9,r:20,...o};g.ents.push(e);return e};
  // treasure: veins, clusters, orbit rings
  const depthTier=dd=>{const base=wi*.55,v=(1-dd)*2.1+base*.7+rnd()*.8-.35;return cl(v|0,0,4)};let left=L.val;const gemAt=(x,y,t)=>{E('gem',x,y,{tier:t,v:TIER[t][0],r:15});left-=TIER[t][0]};
  const ring=(aa,n,h)=>{for(let i=0;i<n;i++){const a=aa+(i-(n-1)/2)*(46/(P.R+h)),q=1-((i-(n-1)/2)/((n-1)/2||1))**2;E('gem',cos(a)*(P.rim(a)+h*(.35+.65*q)),sin(a)*(P.rim(a)+h*(.35+.65*q)),{tier:-1,v:1,r:13})}};
  const rings=2+(P.R/300|0);for(let i=0;i<rings;i++)ring(a0+.9+i*TAU/rings+rnd()*.4,7,120+rnd()*90);
  let guard=0;while(left>0&&guard++<160){const a=rnd()*TAU,dd=.3+.64*sqrt(rnd()),r=P.R*dd;if(r<P.cr+60)continue;const t=depthTier(dd);const n=t>2?2+(rnd()*2|0):4+(rnd()*5|0);if(rnd()<.55){const s=rnd()<.5?-1:1,sl=(rnd()-.5)*.7;for(let i=0;i<n;i++){const aa=a+s*i*44/r,q=r+sl*i*30;if(q>P.cr+50&&q<P.rim(aa)-34)gemAt(cos(aa)*q,sin(aa)*q,t)}}else for(let i=0;i<n;i++){const q=i*2.4,w=13*sqrt(i)*1.5;gemAt(cos(a)*r+cos(q)*w,sin(a)*r+sin(q)*w,t)}}
  for(const q of P.lumps)if(q.m===M.AIR&&rnd()<.75){const t=min(4,depthTier(q.d/P.R)+1);for(let i=0;i<3;i++)gemAt(q.x+cos(i*2.1)*17,q.y+sin(i*2.1)*17,t)}
  // three pieces of the star, well apart
  const b=rnd()*TAU;for(let i=0;i<3;i++){let e;for(let k=0;k<30&&!e;k++){const a=b+i*TAU/3+(rnd()-.5)*.9,r=i===2&&L.R>600&&!L.boss?P.rim(a)+190:P.R*[.8,.5,.66][i];const x=cos(a)*r,y=sin(a)*r;if(r>P.R||P.free(x,y,26)||k>25)e=E('shard',x,y,{r:26,i})}P.spots.push({x:e.x,y:e.y,r:50})}
  for(let i=0;i<L.b;i++){const q=P.place(26,.4,.92);if(q)E('bat',q.x,q.y,{r:24})}
  const caps=['mega','rockets','magnet','turbo','saws'];for(let i=0;i<L.c;i++){const q=P.place(32,.4,.85);if(q)E('cap',q.x,q.y,{r:32,p:caps[(rnd()*5)|0]})}
  for(let i=0;i<L.bo;i++){const q=P.place(30,.3,.9);if(q)E('bomb',q.x,q.y,{r:26})}
  for(let i=0;i<L.mi;i++)E('mine',0,0,{r:26,orb:P.R+130+rnd()*230,a:rnd()*TAU,w:(rnd()<.5?-1:1)*(.10+rnd()*.12)});
  for(let i=0;i<L.ast;i++){const o=rnd()<.6?0:1;E('rock',0,0,{r:o?32:48,o,hp:o?1:2,orb:P.R+170+rnd()*260,a:rnd()*TAU,w:(rnd()<.5?-1:1)*(.05+rnd()*.08),rot:rnd()*TAU})}
  for(let i=0;i<L.tu;i++){const a=b+(i+.5)*TAU/L.tu+rnd()*.4;E('turret',cos(a)*(P.rim(a)-6),sin(a)*(P.rim(a)-6),{r:32,a,cd:1+rnd()*2,aim:0})}
  for(let i=0;i<L.w;i++){const n=9+(rnd()*4|0)+(L.boss?4:0),w={a:rnd()*TAU,w:(i&1?-1:1)*rr(.42,.55)*620/P.R,rd:P.R*(i?.5:.68),amp:P.R*.13,k:2+(rnd()*2|0),ph:rnd()*TAU,seg:[],trail:[],cd:0,dead:false};for(let j=0;j<n;j++)w.seg.push({x:0,y:0,r:26-j*.8,hp:1});g.worms.push(w)}
  for(let i=0;i<L.sh;i++)g.shield.push({a:i*TAU/L.sh,hp:3+P.wi*2.2,m:3+P.wi*2.2,hit:0});g.shR=P.cr+46;g.shW=L.sh?TAU/L.sh*.62:0;
  let a=rnd()*.3;while(a<TAU){const k=P.W.decos[rnd()*P.W.decos.length|0],s=.8+rnd()*.5;if(!g.ents.some(e=>e.k==='turret'&&abs(wrap(e.a-a))<60/P.R))g.deco.push({n:'d_'+k,a,s,fl:rnd()<.5?-1:1,r:P.rim(a),on:true,sw:rnd()*6});a+=(46+rnd()*110)/P.R}
  g.stars=[];for(let i=0;i<quality.stars;i++)g.stars.push([rnd(),rnd(),.12+rnd()*.35,.12+rnd()*rnd()*.5,rnd()*TAU]);
  g.cam.x=g.s.x;g.cam.y=g.s.y;g.cam.z=0;return g}

// ---- small helpers ----
const part=(o)=>{if(G.parts.length<quality.parts)G.parts.push(o)};
function burst(x,y,n,col,sp,o={}){for(let i=0;i<n;i++){const a=o.a!=null?o.a+(R0()-.5)*(o.sp||1):R0()*TAU,v=sp*(.3+R0()*.8);part({n:o.n||'chunk'+(R0()*3|0),x,y,vx:cos(a)*v+(o.vx||0),vy:sin(a)*v+(o.vy||0),rot:R0()*TAU,w:(R0()-.5)*12,s:(o.s||.8)*(.5+R0()*.7),l:0,m:(o.m||.8)*(.6+R0()*.6),c:col,add:o.add||0,g:o.g??1,dr:o.dr??.6,gr:o.gr||0})}}
const ringFx=(x,y,s,c,m=.45,add=1)=>part({n:'ring',x,y,vx:0,vy:0,rot:0,w:0,s:s*.15,gr:s/m,l:0,m,c,add,g:0,dr:0});
const glowFx=(x,y,s,c,m=.35)=>part({n:'glow',x,y,vx:0,vy:0,rot:0,w:0,s,gr:s*.6,l:0,m,c,add:1,g:0,dr:0});
export const pop=(x,y,o)=>G.pops.push({x,y,l:0,m:.9,s:1,...o});
const shake=v=>G.shake=max(G.shake,v);
const ev=(k,o)=>G.events.push([k,o]);
function hurt(d,x,y,push=420){const s=G.s;if(s.inv>0||G.phase!=='play'||G.pow.mega>0||G.opt.god)return false;const v=d*G.st.hull;s.en-=v;s.inv=1;s.mood=.7;G.flash=.35;shake(14);snd('hurt');G.combo=0;const a=atan2(s.y-y,s.x-x);s.vx+=cos(a)*push;s.vy+=sin(a)*push;s.stun=.18;burst(s.x,s.y,10,[1,.8,.4],380,{n:'dot',add:1,s:.5,m:.4});pop(s.x,s.y-40,{num:'-'+Math.round(v),c:[1,.35,.4],s:1.1});ev('hurt');return true}
function digCut(tot,x,y,rot,sp){if(tot<40)return;let b=1;for(let i=2;i<8;i++)if(cut[i]>cut[b])b=i;const n=min(2,tot/1300+R0()*.8);for(let i=0;i<n;i++)burst(x,y,1,DEBRIS[b],sp,{a:rot+Math.PI,sp:2.2,s:b===4?.6:.72,m:.6,n:b===5?'dot':undefined});return b}
function explode(x,y,r,own){const{P,s,core}=G;const t=carve(P,x,y,x,y,r);digCut(t,x,y,0,0);for(let i=0;i<8;i++)burst(x,y,2,DEBRIS[matAt(P,x+cos(i)*r*.8,y+sin(i)*r*.8)||1],520,{m:1});burst(x,y,14,[1,.75,.3],560,{n:'dot',add:1,s:.7,m:.5});burst(x,y,8,[.35,.25,.42],160,{n:'smoke',s:.9,m:.9,g:0,gr:.9,dr:2});ringFx(x,y,r/38,[1,.8,.5]);glowFx(x,y,r/38,[1,.7,.35],.3);shake(min(22,r*.12));snd('boom',{r:rr(.9,1.1)});
  for(const e of G.ents){if(e.dead||e.k==='gem'||e.k==='shard'||e.k==='bat'||e.k==='cap')continue;if(hypot(e.x-x,e.y-y)<r+e.r){if(e.k==='bomb')e.fuse=e.fuse??.12;else kill(e)}}
  for(const w of G.worms)w.seg.forEach(q=>{if(q.hp>0&&hypot(q.x-x,q.y-y)<r+q.r)segHit(w,q)});if(!own&&hypot(core.x-x,core.y-y)<r+core.r)coreHit(2.2,atan2(y-core.y,x-core.x),0)}
function kill(e){if(e.dead)return;e.dead=true;const{x,y}=e;if(e.k==='mine'){explode(x,y,95);drop(x,y,3)}else if(e.k==='rock'){burst(x,y,16,[.6,.54,.78],420,{s:1.2,m:1,g:.6});ringFx(x,y,2.2,[.8,.7,1]);snd('crush');drop(x,y,e.o?4:7);shake(9)}else if(e.k==='turret'){burst(x,y,14,[.8,.5,.6],440,{m:1});ringFx(x,y,2,[1,.6,.6]);snd('metal');drop(x,y,6);shake(9)}else if(e.k==='bomb')explode(x,y,135)}
function drop(x,y,n,tier){const base=cl(G.P.wi*.6+R0()*.9|0,0,3);for(let i=0;i<n;i++){const a=R0()*TAU,v=rr(120,380),t=tier??base;G.ents.push({k:'gem',x,y,vx:cos(a)*v,vy:sin(a)*v,t:R0()*9,r:15,tier:t,v:TIER[t][0],free:.35})}}
function segHit(w,q){q.hp=0;burst(q.x,q.y,9,G.W.worm,380,{m:.9});drop(q.x,q.y,2);snd('squish',{r:rr(.9,1.2)});ringFx(q.x,q.y,1.4,G.W.worm);if(!w.seg.some(z=>z.hp>0)&&!w.dead){w.dead=true;drop(q.x,q.y,10,min(4,1+(G.P.wi*.6|0)));pop(q.x,q.y-30,{w:'worm'});snd('power')}}
function coreHit(d,a,sp){const c=G.core;if(c.free||c.cd>0||G.phase!=='play')return;c.hp-=d;c.cd=.22;c.sq=1;const f=cl(1-c.hp/c.max,0,1);G.crack=max(G.crack,f);const big=cl(d/c.max*4,.4,1.6);shake(10+big*14);G.hit=.05+.05*big;const x=c.x+cos(a)*c.r,y=c.y+sin(a)*c.r;ringFx(x,y,1.5+big*1.6,G.P.pal.glow);glowFx(x,y,1.6+big,[1,.95,.8],.25);burst(x,y,10+big*12|0,[1,1,.92],560,{a,sp:2.6,s:1,m:.8});burst(x,y,8,G.P.pal.glow,480,{n:'dot',add:1,a,sp:2.4,s:.7,m:.6});snd(sp>900?'coreBig':'core',{r:rr(.95,1.08)+f*.18});
  const k=sp>1150?2:sp>780?1:0;pop(x+cos(a)*40,y+sin(a)*40,{num:'-'+Math.max(1,Math.round(d)),c:[[1,1,1],[1,.85,.3],[1,.45,.3]][k],s:1.2+k*.35});if(k)pop(x+cos(a)*40,y+sin(a)*40-44,{w:k===2?'mega':'great',s:.9+.2*k,m:1.1});if(sp>G.bigHit)G.bigHit=sp;ev('core',{f,sp});drop(x,y,2);
  if(c.hp<=0)freeStar()}
function freeStar(){const g=G,c=g.core;c.free=true;c.t=0;g.phase='pop';g.pt=0;g.slow=.22;g.flash=.9;g.crack=1;shake(30);snd('crack');snd('star');ringFx(c.x,c.y,9,[1,1,.9],.9);for(const e of g.ents)if(e.k!=='gem'&&e.k!=='shard'&&e.k!=='bat'&&e.k!=='cap')e.off=true;ev('pop')}
function shatter(){const g=G,P=g.P;g.broken=true;const V=[];
  const R=P.R*1.1,sh=(pts)=>{let cx=0,cy=0;pts.forEach(p=>{cx+=p[0];cy+=p[1]});cx/=pts.length;cy/=pts.length;const a=atan2(cy,cx),d=hypot(cx,cy)/R,v=rr(260,520)*(.6+d);V.push({pts,cx,cy,x:cx,y:cy,vx:cos(a)*v,vy:sin(a)*v,rot:0,w:(R0()-.5)*1.7})};
  const jag=(r,k,m,s)=>{const a=(k%m)/m*TAU+sin(k%m*5.3+s)*.16,q=r*(1+sin((k%m)*7.7+s)*.09);return[cos(a)*q,sin(a)*q]};
  for(let j=0;j<6;j++)sh([[0,0],jag(R*.4,j,6,1),jag(R*.4,j+1,6,1)]);for(let j=0;j<6;j++){const a=jag(R*.4,j,6,1),b=jag(R*.4,j+1,6,1),c=jag(R*.74,j*2,12,2),d=jag(R*.74,j*2+1,12,2),e=jag(R*.74,j*2+2,12,2);sh([a,c,d]);sh([a,d,e,b])}
  for(let j=0;j<12;j++){const a=jag(R*.74,j,12,2),b=jag(R*.74,j+1,12,2);const o=k=>{const q=k/24*TAU;return[cos(q)*R*1.02,sin(q)*R*1.02]};sh([a,o(j*2-.2),o(j*2+1)]);sh([a,o(j*2+1),o(j*2+1.8),b])}
  g.frag=V;explosionFx()}
function explosionFx(){const g=G,P=g.P;shake(38);g.flash=1;snd('planet');snd('win');for(let i=0;i<7;i++){const a=R0()*TAU,d=P.R*rr(.2,.9);glowFx(cos(a)*d,sin(a)*d,rr(3,6),i&1?P.pal.glow:[1,.9,.6],.7)}ringFx(0,0,P.R/30,[1,.95,.8],1);ringFx(0,0,P.R/22,P.pal.glow,1.5);for(let i=0;i<70;i++){const a=R0()*TAU,d=P.R*R0();burst(cos(a)*d,sin(a)*d,1,DEBRIS[1+(R0()*3|0)],800,{a,sp:.7,s:1.5,m:2.2,g:.1,dr:.4})}for(let i=0;i<50;i++){const a=R0()*TAU;burst(cos(a)*60,sin(a)*60,1,i&1?[1,.95,.6]:P.pal.glow,1300,{a,sp:.2,n:'twinkle',add:1,s:.8,m:1.8,g:0,dr:1.1})}
  g.deco.forEach(d=>d.on&&flyDeco(d,700));for(const e of g.ents)if(e.off&&!e.dead){e.dead=true;if(e.k==='gem')continue;burst(e.x,e.y,4,[1,.7,.5],400,{m:1})}g.worms.forEach(w=>w.seg.forEach(q=>{if(q.hp>0){q.hp=0;burst(q.x,q.y,5,g.W.worm,400,{m:1})}}));
  // the reward rains out of the middle
  const val=Math.round(g.L.val*.35),t=val>900?3:val>300?2:val>90?1:0,n=cl(val/TIER[t][0]|0,8,46);for(let i=0;i<n;i++){const a=R0()*TAU,v=rr(200,900);g.ents.push({k:'gem',x:cos(a)*30,y:sin(a)*30,vx:cos(a)*v,vy:sin(a)*v,t:R0()*9,r:15,tier:t,v:val/n,free:rr(.6,1.1),fly:1})}
  for(const e of g.ents)if(e.k==='gem'&&!e.fly&&!e.dead){const d=hypot(e.x,e.y)||1;e.vx=e.x/d*rr(100,420);e.vy=e.y/d*rr(100,420);if(R0()<.5){e.fly=1;e.free=rr(.4,1.1);e.v*=.5}else e.fade=rr(.8,1.8)}else if(e.k!=='gem')e.fade=.8}
function flyDeco(d,v=420){d.on=false;const a=d.a+(R0()-.5)*.8;part({n:d.n,x:cos(d.a)*d.r,y:sin(d.a)*d.r,vx:cos(a)*v*rr(.6,1.2),vy:sin(a)*v*rr(.6,1.2),rot:d.a+Math.PI/2,w:(R0()-.5)*12,s:d.s,l:0,m:1.3,c:[1,1,1],add:0,g:.8,dr:.3,gr:0})}
function take(e){const g=G,s=g.s;e.dead=true;if(e.k==='gem'){g.combo++;g.ct=1.7;g.best=max(g.best,g.combo);const m=(g.combo>=20?2:1),v=e.v*m*g.st.luck*(e.tier<0?1+g.P.wi*.9:1);g.gems+=v;g.got++;const c=e.tier<0?[1,.85,.35]:TIER[e.tier][2];glowFx(e.x,e.y,.55,c,.22);if(R0()<.6)burst(e.x,e.y,2,c,200,{n:'twinkle',add:1,s:.35,m:.35,g:0});snd('gem',{step:min(g.combo,24)+max(0,e.tier)});if(g.combo===20){pop(s.x,s.y-56,{num:'x'+2,c:[1,.85,.3],s:1.4});snd('combo',{r:1+g.combo/90});ev('combo')}}
  else if(e.k==='bat'){s.en=min(g.st.tank,s.en+16+g.st.tank*.09);g.batt++;ringFx(e.x,e.y,1.6,[.4,1,.6]);burst(e.x,e.y,10,[.5,1,.65],320,{n:'twinkle',add:1,s:.5,m:.5,g:0});snd('bat');g.greenF=.4}
  else if(e.k==='shard'){g.shards++;ringFx(e.x,e.y,2.6,[1,.9,.4],.6);burst(e.x,e.y,18,[1,.9,.5],460,{n:'twinkle',add:1,s:.7,m:.8,g:0});snd('shard',{r:1+(g.shards-1)*.12});pop(e.x,e.y-34,{num:g.shards+'',ic:'shard',c:[1,.9,.4],s:1.3,m:1.2});ev('shard');g.hit=.05}
  else if(e.k==='cap'){const d={mega:8,rockets:10,magnet:12,turbo:9,saws:13}[e.p];g.pow[e.p]=d;g.powM=g.powM||{};g.powM[e.p]=d;ringFx(e.x,e.y,3,[1,1,1],.6);glowFx(e.x,e.y,2.4,[1,.9,.7],.4);snd('power');pop(e.x,e.y-40,{w:'p_'+e.p,s:1.15,m:1.4});g.hit=.07;shake(12);ev('cap')}}

// ---- one step of the world (dt is fixed) ----
export function step(dt){const g=G;if(!g)return;const{P,s,core:c,st,L}=g;g.rt+=dt;if(g.hit>0){g.hit-=dt;s.px=s.x;s.py=s.y;s.ph=s.h;return}
  const sl=g.slow;dt*=sl;g.t+=dt;const play=g.phase==='play';if(g.mark>0)g.mark-=dt;s.px=s.x;s.py=s.y;s.ph=s.h;c.px=c.x;c.py=c.y;
  if(play)g.time+=dt;for(const k in g.pow)if(g.pow[k]>0)g.pow[k]-=dt;g.ct-=dt;if(g.ct<=0&&g.combo){g.combo=0;ev('combo')}
  const mega=g.pow.mega>0,turbo=g.pow.turbo>0;s.size=lerp(s.size,mega?2.3:1,1-exp(-dt*8));
  // ship
  const r=hypot(s.x,s.y)||1,hx=cos(s.h),hy=sin(s.h),sz=s.size;let f=0;if(!g.broken){f=(dens(P,s.x+hx*20*sz,s.y+hy*20*sz)>.45?1:0)+(dens(P,s.x+hy*16,s.y-hx*16)>.5?.5:0)+(dens(P,s.x-hy*16,s.y+hx*16)>.5?.5:0);f=min(1,f/1.5)}
  s.f=lerp(s.f,f,1-exp(-dt*22));const gr=s.f,mt=gr>.05?matAt(P,s.x+hx*30*sz,s.y+hy*30*sz)||1:0;s.mt=mt;let sp=hypot(s.vx,s.vy);
  const live=play&&s.en>0,want=live?wish(view.w/2+(s.x-view.cx)*view.z,view.h/2+(s.y-view.cy)*view.z):null;s.stun-=dt;
  if(want!=null&&s.stun<=0){const d=wrap(want-s.h),mx=(gr>.3?7:9.5)*dt;s.h=wrap(s.h+cl(d*.35,-mx,mx));s.roll=lerp(s.roll,d,.1)}
  const bo=(live&&(boosting()||turbo))||(g.phase==='pop'&&false);s.bo=bo;
  if(live&&!g.opt.free){let dr=gr>.2?3:1.4;if(bo&&!turbo)dr+=6*st.thrift;s.en-=dr*dt*(g.opt.easy||1);if(mt===M.LAVA&&gr>.3){s.en-=17*st.hull*dt;s.hotT=(s.hotT||0)+dt;if(s.hotT>.25){s.hotT=0;snd('sizzle');burst(s.x,s.y,4,[1,.6,.2],260,{n:'dot',add:1,s:.6,m:.5});shake(5)}}}
  if(gr>.12){const h=mega?.5:HARD[mt]||1,vt=305*st.speed*cl(Math.pow(st.power/h,.6),.2,1.3)*(bo?1.62*st.boost:1)*(mega?1.35:1)*(mt===M.ICE?1.18:1);const al=1-exp(-dt*lerp(2,10,gr)*(s.stun>0?.1:1)),cx=cos(s.h)*sp,cy=sin(s.h)*sp;if(s.stun<=0){s.vx=lerp(s.vx,cx,al);s.vy=lerp(s.vy,cy,al)}sp=hypot(s.vx,s.vy)||1;let k=(sp>vt?1.8+.8*h/st.power:5.5)*gr;if(sp>vt&&bo)k*=.62;if(mt===M.METAL&&!mega&&sp>vt){k*=2.2;if(R0()<.4)burst(s.x+hx*30,s.y+hy*30,1,[1,.9,.5],420,{n:'dot',add:1,s:.4,m:.3,a:s.h+Math.PI,sp:2})}const ns=sp+(vt-sp)*(1-exp(-dt*k));s.vx*=ns/sp;s.vy*=ns/sp;sp=ns}
  const ag=1-gr;if(ag>.02){let G0=640*(r<P.R?max(.12,r/P.R):r>P.R+520?1+(r-P.R-520)/260:1);if(g.phase==='pop')G0*=g.broken?0:.2;const ux=-s.x/r,uy=-s.y/r;s.vx+=ux*G0*ag*dt;s.vy+=uy*G0*ag*dt;if(live&&s.stun<=0){const th=(bo?1080*st.boost:430)*ag;s.vx+=cos(s.h)*th*dt;s.vy+=sin(s.h)*th*dt;sp=hypot(s.vx,s.vy)||1;const da=wrap(s.h-atan2(s.vy,s.vx)),t=cl(da,-2.1*dt*ag,2.1*dt*ag);const ca=cos(t),sa=sin(t),nx=s.vx*ca-s.vy*sa;s.vy=s.vx*sa+s.vy*ca;s.vx=nx}
    const q=exp(-dt*(sp>1500?1.6:.32)*ag);s.vx*=q;s.vy*=q}
  if(want==null&&s.stun<=0&&gr<.3){const d=wrap(atan2(s.vy,s.vx)-s.h);s.h=wrap(s.h+d*min(1,dt*3))}
  sp=hypot(s.vx,s.vy);s.sp=sp;s.x+=s.vx*dt;s.y+=s.vy*dt;s.inv-=dt;s.mood-=dt;s.blink-=dt;if(s.blink<-.13)s.blink=rr(1.5,4);
  // leaving and entering the ground
  const air=gr<.1&&hypot(s.x,s.y)>P.rim(atan2(s.y,s.x))-10&&!g.broken;if(air&&!s.air){s.air=true;g.air=0;if(sp>330){const a=atan2(s.vy,s.vx);burst(s.x,s.y,18,DEBRIS[1],sp*.75,{a,sp:1.2,s:1.1,m:1.1});burst(s.x,s.y,5,DEBRIS[1],120,{n:'smoke',s:.7,m:.6,g:0,gr:1,dr:2});snd('exit',{r:cl(sp/700,.8,1.3)});shake(7);ringFx(s.x,s.y,1.8,G.P.W.halo)}}else if(!air&&s.air){s.air=false;if(g.air>.5&&sp>420){g.dive=.55;const a=atan2(s.vy,s.vx);burst(s.x,s.y,22,DEBRIS[1],sp*.55,{a:a+Math.PI,sp:2.2,s:1.2,m:1});ringFx(s.x,s.y,2.8,[1,.9,.7],.5);snd('dive',{r:cl(sp/900,.75,1.2)});shake(cl(sp/60,8,22));if(sp>950)pop(s.x,s.y-50,{w:'dive',s:1,m:.8})}}if(air)g.air+=dt;g.dive-=dt;
  if(!g.broken){const cr=(24+8*cl((sp-500)/700,0,1)+(g.dive>0?13:0))*sz+min(8,(st.power-1)*2.2),t=carve(P,s.px+hx*8,s.py+hy*8,s.x+hx*16*sz,s.y+hy*16*sz,cr);g.dug=t;const b=digCut(t,s.x+hx*26*sz,s.y+hy*26*sz,s.h,sp*.6+120);if(b===M.JELLY&&R0()<.05)snd('squish',{v:.4});regrow(P,dt,s.x,s.y)}
  g.digA=lerp(g.digA||0,cl(gr*1.3*(sp/360),0,1.2),.15);
  // power-ups that act by themselves
  if(g.pow.rockets>0&&play){g.rk=(g.rk||0)-dt;if(g.rk<=0){g.rk=.3;for(const q of[-1,1])if(g.mis.length<14){const a=s.h+q*rr(.5,1.1);g.mis.push({x:s.x,y:s.y,a,v:420,t:0,q})}snd('shoot',{v:.5})}}
  if(g.pow.saws>0&&!g.broken)for(let i=0;i<3;i++){const a=g.t*4.2+i*TAU/3,x=s.x+cos(a)*98,y=s.y+sin(a)*98,t=carve(P,x,y,x,y,20);if(t>90&&R0()<.5)digCut(t,x,y,a,300)}
  for(const m of g.mis){m.t+=dt;m.a+=sin(m.t*6+m.q)*dt*1.4;m.v=min(760,m.v+700*dt);const ox=m.x,oy=m.y;m.x+=cos(m.a)*m.v*dt;m.y+=sin(m.a)*m.v*dt;if(!g.broken){const t=carve(P,ox,oy,m.x,m.y,13);if(t>30&&R0()<.3)digCut(t,m.x,m.y,m.a,240)}let hit=false;for(const e of g.ents)if(!e.dead&&(e.k==='mine'||e.k==='rock'||e.k==='turret'||e.k==='bomb')&&hypot(e.x-m.x,e.y-m.y)<e.r+14){kill(e);hit=true;break}if(!hit&&!c.free&&hypot(c.x-m.x,c.y-m.y)<c.r+12){coreHit(.9*st.ram,atan2(m.y-c.y,m.x-c.x),0);hit=true}if(hit||m.t>1.5){m.dead=true;if(!g.broken)carve(P,m.x,m.y,m.x,m.y,46);burst(m.x,m.y,6,[1,.7,.4],320,{n:'dot',add:1,s:.6,m:.4});ringFx(m.x,m.y,1.2,[1,.8,.6],.3);snd('pop',{v:.5})}}g.mis=g.mis.filter(m=>!m.dead);
  // things to take or to avoid
  const mag=(g.pow.magnet>0?360:st.mag)*(mega?1.4:1),pull=play||(g.phase==='pop'&&g.broken);
  for(const e of g.ents){if(e.dead)continue;e.t+=dt;if(e.fade!=null){e.fade-=dt;if(e.fade<=0){e.dead=true;continue}}
    if(e.orb){e.a+=e.w*dt;e.x=cos(e.a)*e.orb;e.y=sin(e.a)*e.orb}
    const dx=s.x-e.x,dy=s.y-e.y,d=hypot(dx,dy)||1;
    if(e.k==='gem'||e.k==='bat'||e.k==='shard'||e.k==='cap'){if(e.free>0){e.free-=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;const q=exp(-dt*2.4);e.vx*=q;e.vy*=q}else if(pull&&(play||e.k==='gem')){const big=e.k==='gem'?mag:mag*.55+20;if(e.fly||d<big+e.r){e.sp=min(2400,(e.sp||120)+(e.fly?2600:1900)*dt/sl*(.4+.6*sl));e.x+=dx/d*e.sp*dt;e.y+=dy/d*e.sp*dt}else if(e.sp)e.sp=0}
      if(pull&&(play||e.k==='gem')&&!(e.free>0)&&d<e.r+26*sz+(e.sp||0)*dt)take(e);continue}
    if(e.off)continue;
    if(e.k==='bomb'){if(e.fuse!=null){e.fuse-=dt;if(e.fuse<=0){e.dead=true;explode(e.x,e.y,140)}}else if(play&&d<e.r+24*sz){e.dead=true;explode(e.x,e.y,140);if(!mega){const a=atan2(dy,dx);s.vx+=cos(s.h)*520;s.vy+=sin(s.h)*520;hurt(5,e.x,e.y,120)}}}
    else if(e.k==='mine'){if(play&&d<e.r+24*sz){if(sp>850||mega)kill(e);else{hurt(13,e.x,e.y);kill(e)}}}
    else if(e.k==='rock'){e.rot+=e.w*dt*4;if(play&&d<e.r+22*sz){if(e.cd>0)continue;e.cd=.3;e.hp-=sp>700||mega?2:1;if(e.hp<=0)kill(e);else{burst(e.x,e.y,8,[.6,.54,.78],320);snd('crush',{r:1.2});const a=atan2(dy,dx);s.vx=cos(a)*max(300,sp*.6);s.vy=sin(a)*max(300,sp*.6);s.stun=.15;shake(8)}}if(e.cd>0)e.cd-=dt}
    else if(e.k==='turret'){const up=e.a;if(dens(P,cos(up)*(hypot(e.x,e.y)-26),sin(up)*(hypot(e.x,e.y)-26))<.3){kill(e);continue}const ta=atan2(dy,dx),rel=cl(wrap(ta-up),-1.35,1.35);e.aim=lerp(e.aim,rel,1-exp(-dt*4));const see=play&&s.air&&d<760&&abs(wrap(ta-up))<1.5;e.cd-=dt;e.hot=see&&e.cd<.45;if(see&&e.cd<=0){e.cd=2.3;const a=up+e.aim;g.shots.push({x:e.x+cos(a)*40,y:e.y+sin(a)*40,vx:cos(a)*330,vy:sin(a)*330,t:0});snd('shoot',{r:.8});e.kick=1}else if(!see)e.cd=max(e.cd,.7);e.kick=(e.kick||0)*exp(-dt*9);if(play&&d<e.r+24*sz)kill(e)}}
  g.ents=g.ents.filter(e=>!e.dead);
  for(const q of g.shots){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.t>(q.life||4.5))q.dead=true;if(play&&hypot(q.x-s.x,q.y-s.y)<34*sz){q.dead=true;hurt(10,q.x,q.y,260)}if(q.dead)burst(q.x,q.y,5,[1,.5,.8],220,{n:'dot',add:1,s:.5,m:.3})}g.shots=g.shots.filter(q=>!q.dead);if(!play&&g.shots.length)g.shots.forEach(q=>q.t+=dt*8);
  // worms swim along a wavy ring and leave a tunnel
  for(const w of g.worms){if(w.dead)continue;w.a+=w.w*dt*(play?1:.2);w.cd-=dt;const rad=w.rd+sin(w.a*w.k+w.ph)*w.amp,x=cos(w.a)*rad,y=sin(w.a)*rad;w.trail.unshift([x,y]);let j=0,acc=0,need=0;let px=x,py=y;const S=w.seg;S[0].x=x;S[0].y=y;for(let i=1;i<S.length;i++){need=i*35;while(j<w.trail.length-1&&acc<need){j++;acc+=hypot(w.trail[j][0]-px,w.trail[j][1]-py);[px,py]=w.trail[j]}S[i].x=px;S[i].y=py}if(w.trail.length>j+30)w.trail.length=j+20;const l=w.last||[x,y];if(!g.broken){const t=carve(P,l[0],l[1],x,y,27);if(t>60&&R0()<.3)digCut(t,x,y,atan2(y-l[1],x-l[0]),180)}w.last=[x,y];
    if(play)for(let i=0;i<S.length;i++){const q=S[i];if(q.hp<=0)continue;const d=hypot(q.x-s.x,q.y-s.y);if(d<q.r+24*sz){if(mega||(sp>560&&(i>0||!S.some((z,k)=>k&&z.hp>0)))){segHit(w,q);G.hit=.03;shake(8)}else if(w.cd<=0){w.cd=.7;hurt(i?7:14,q.x,q.y,480)}}}}
  // the core
  c.t+=dt;c.cd-=dt;c.sq*=exp(-dt*7);if(L.mv&&!c.free){const e=1-c.hp/c.max,k=L.mv*(.55+e*.5),R=P.R*.3;const x=sin(c.t*.31*k*1.7)*R,y=sin(c.t*.23*k*1.7+.8)*R-sin(.8)*R;const ox=c.x,oy=c.y;c.x=lerp(c.x,x,1-exp(-dt*1.2));c.y=lerp(c.y,y,1-exp(-dt*1.2));carve(P,ox,oy,c.x,c.y,c.r+10)}
  if(L.spit&&play&&!c.free&&g.time>4){c.spit-=dt;if(c.spit<=0){c.spit=L.spit>1?3.1:4.2;const n=L.spit>1?9:6,o=R0()*TAU;for(let i=0;i<n;i++)g.shots.push({x:c.x+cos(o+i*TAU/n)*c.r,y:c.y+sin(o+i*TAU/n)*c.r,vx:cos(o+i*TAU/n)*175,vy:sin(o+i*TAU/n)*175,t:0,life:4.2});c.sq=.7;snd('shoot',{r:.55});ringFx(c.x,c.y,2.4,[1,.5,.8])}}
  if(play&&!c.free){const dx=s.x-c.x,dy=s.y-c.y,d=hypot(dx,dy)||1,a=atan2(dy,dx);
    for(const q of g.shield){q.a+=dt*(.75+P.wi*.08);q.hit-=dt;if(q.hp<=0)continue;const lo=g.shR-20,hi=g.shR+22+24*sz;if(d>lo&&d<hi&&abs(wrap(a-q.a))<g.shW/2+.12){const vn=-(s.vx*dx+s.vy*dy)/d;if(vn>0&&q.hit<=0){q.hit=.25;q.hp-=(mega?3:1)*st.ram*cl(vn/520,.3,2.6);burst(s.x-dx/d*24,s.y-dy/d*24,9,[1,.95,.7],420,{n:'dot',add:1,s:.5,m:.35,a,sp:2.4});snd('metal',{r:rr(.95,1.1)});shake(9);if(q.hp<=0){burst(cos(q.a)*g.shR+c.x,sin(q.a)*g.shR+c.y,16,[.85,.85,1],480,{m:1.1});snd('crack',{v:.6});g.hit=.05;drop(s.x,s.y,4)}else{s.vx=cos(a)*max(330,vn*.6);s.vy=sin(a)*max(330,vn*.6);s.stun=.2;s.h=wrap(s.h)}}}}
    if(d<c.r+26*sz){const vn=-(s.vx*dx+s.vy*dy)/d;if(vn>30&&c.cd<=0){coreHit(st.ram*Math.pow(max(vn,190)/400,1.35)*(mega?1.8:1),a,vn);if(!c.free){const v=max(360,vn*.62);s.vx=cos(a)*v;s.vy=sin(a)*v;s.stun=.24;s.x=c.x+cos(a)*(c.r+28*sz);s.y=c.y+sin(a)*(c.r+28*sz)}}else if(vn>0){s.vx+=dx/d*vn*1.2;s.vy+=dy/d*vn*1.2}}}
  // phases
  if(play){const lo=s.en<st.tank*.22;if(lo){g.low-=dt;if(g.low<=0){g.low=.9;snd('low')}}g.minE=min(g.minE??1,s.en/st.tank);if(s.en<=0){s.en=0;if(!s.out){s.out=.9;snd('down')}s.out-=dt;if(R0()<.5)burst(s.x,s.y,1,[.35,.3,.4],60,{n:'smoke',s:.5,m:.8,g:0,gr:.6,dr:1});if(s.out<=0){g.phase='fail';g.pt=0;ev('fail');snd('fail')}}else s.out=0}
  else if(g.phase==='pop'){g.pt+=dt/sl;const t=g.pt;if(!g.broken){g.slow=.22;g.crack=1+t*.35;g.heat=cl((t-.8)/.55,0,.82);if(R0()<.35){const a=R0()*TAU,q=P.R*rr(.3,1);burst(cos(a)*q,sin(a)*q,2,P.pal.glow,300,{n:'dot',add:1,s:.7,m:.5})}shake(6+t*10);if(t>1.35)shatter()}else{g.slow=lerp(g.slow,1,.03);g.heat=max(0,g.heat-dt*1.6);const q=1-exp(-dt*1.4);s.vx*=1-q;s.vy*=1-q;s.h=wrap(s.h+wrap(atan2(c.y-s.y,c.x-s.x)-s.h)*q);const tx=s.x+cos(g.t*1.4)*92,ty=s.y+sin(g.t*1.4)*70-20;if(t>1.9){c.x=lerp(c.x,tx,1-exp(-dt*3));c.y=lerp(c.y,ty,1-exp(-dt*3))}for(const f of g.frag){f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=f.w*dt;f.vx*=1-dt*.35;f.vy*=1-dt*.35}g.fragA=cl(1-(t-2.6)/1.5,0,1);if(t>4.6&&!g.over){g.over=true;ev('win')}}}
  else if(g.phase==='fail'){g.pt+=dt;s.vx*=.985;s.vy*=.985;if(g.pt>1.1&&!g.over){g.over=true;ev('lose')}}
  // surface things that lost their ground
  for(const d of g.deco){if(!d.on||g.broken)continue;const x=cos(d.a)*(d.r+18),y=sin(d.a)*(d.r+18);if((x-s.x)**2+(y-s.y)**2<(44*sz)**2){flyDeco(d,max(300,sp*.8));snd('leaf',{r:rr(.9,1.2)});g.smash=(g.smash||0)+1}else if((d.ck=(d.ck||R0()*20|0)+1)%20===0&&dens(P,cos(d.a)*(d.r-16),sin(d.a)*(d.r-16))<.35)flyDeco(d,200)}
  // sparks
  if(s.en>0||s.air){const n=bo?2:1;for(let i=0;i<n;i++)if(R0()<(bo?.9:.45)){const bx=s.x-hx*40*sz,by=s.y-hy*40*sz;part({n:'soft',x:bx+rr(-6,6),y:by+rr(-6,6),vx:-hx*(140+sp*.15)+rr(-40,40),vy:-hy*(140+sp*.15)+rr(-40,40),rot:0,w:0,s:(bo?.85:.5)*sz,gr:-.5,l:0,m:bo?.42:.3,c:bo?[1,.62,.22]:[1,.8,.45],add:1,g:0,dr:1})}}
  if(sp>950&&gr<.5&&R0()<.7)part({n:'streak',x:s.x+rr(-90,90),y:s.y+rr(-90,90),vx:s.vx*.2,vy:s.vy*.2,rot:atan2(s.vy,s.vx),w:0,s:rr(.6,1.2),gr:0,l:0,m:.3,c:[1,.95,.85],add:1,g:0,dr:0,a:.5});
  for(const p of g.parts){p.l+=dt;if(p.g){const q=hypot(p.x,p.y)||1;p.vx-=p.x/q*520*p.g*dt;p.vy-=p.y/q*520*p.g*dt}if(p.dr){const q=1-p.dr*dt;p.vx*=q;p.vy*=q}p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.w*dt;p.s+=p.gr*dt}g.parts=g.parts.filter(p=>p.l<p.m&&p.s>.02);
  for(const p of g.pops){p.l+=dt/sl*.9;p.y-=46*dt}g.pops=g.pops.filter(p=>p.l<p.m)}

// ---- picture ----
export function draw(al,dt,time){const g=G;if(!g)return;const{P,s,core:c,st}=g,sx=lerp(s.px,s.x,al),sy=lerp(s.py,s.y,al),sh=s.ph+wrap(s.h-s.ph)*al,cx=lerp(c.px,c.x,al),cy=lerp(c.py,c.y,al),cam=g.cam,sp=s.sp||0;
  // camera
  const por=view.h>view.w,base=por?view.w/600:view.h/860,rad=hypot(sx,sy),out=cl((rad-P.R)/420,0,1),wantZ=base*(g.phase==='pop'?(g.broken?.62:.8):lerp(1,.68,max(out*.9,cl((sp-600)/1100,0,1)*.7)))*(s.size>1.3?.85:1);
  const la=g.phase==='play'?.22:0;let tx=sx+s.vx*la,ty=sy+s.vy*la;if(out>0){tx=lerp(tx,tx*.68,out);ty=lerp(ty,ty*.68,out)}if(g.phase==='pop'){const k=g.broken?.35:.7;tx=lerp(sx,cx,k);ty=lerp(sy,cy,k)}
  if(!cam.z){cam.z=base*.72;cam.x=tx*.6;cam.y=ty*.6}const q=1-exp(-dt*5.5);cam.x+=(tx-cam.x)*q;cam.y+=(ty-cam.y)*q;cam.z+=(wantZ-cam.z)*(1-exp(-dt*2.4));g.shake*=exp(-dt*7);const sk=g.shake*(g.opt.calm?.4:1);view.cx=cam.x+sin(time*71)*sk;view.cy=cam.y+cos(time*83)*sk;view.z=cam.z;
  const z=view.z,vw=view.w/2/z+60,vh=view.h/2/z+60,see=(x,y,r)=>abs(x-view.cx)<vw+r&&abs(y-view.cy)<vh+r;
  sky(g.W.sky,time);for(const t of g.stars){const wx=vw*2.2,wy=vh*2.2,x=((t[0]*wx-view.cx*t[2]*.5)%wx+wx)%wx-wx/2+view.cx,y=((t[1]*wy-view.cy*t[2]*.5)%wy+wy)%wy-wy/2+view.cy,b=.45+.55*sin(time*1.6+t[4]);spr(t[3]>.36?A.twinkle:A.soft,x,y,0,t[3]*(t[3]>.36?.8+.3*b:.5)/z*base,undefined,.85,.92,1,.35+.6*b,1)}
  const pl=P.pal,crk=g.crack;
  if(!g.broken){const k=P.R*2*1.62/250;spr(A.halo,0,0,0,k,k,...P.W.halo,.5+.06*sin(time*1.3),1);spr(A.glow,0,0,0,P.R/60*2.3,undefined,...P.W.halo,.16,1);
    for(const d of g.deco){if(!d.on)continue;const x=cos(d.a)*(d.r-5),y=sin(d.a)*(d.r-5);if(see(x,y,120))spr(A[d.n],x,y,d.a+Math.PI/2+sin(time*1.4+d.sw)*.035,d.s*d.fl,d.s)}
    for(const e of g.ents)if(e.k==='turret'&&see(e.x,e.y,80)){const a=e.a+(e.aim||0);spr(A.barrel,e.x+cos(a)*(22-8*(e.kick||0))+cos(e.a)*6,e.y+sin(a)*(22-8*(e.kick||0))+sin(e.a)*6,a);spr(A.turret,e.x+cos(e.a)*4,e.y+sin(e.a)*4,e.a+Math.PI/2);if(e.hot)spr(A.glow,e.x+cos(a)*46,e.y+sin(a)*46,0,.5,undefined,1,.4,.6,.8,1)}
    flush();sync(P);drawPlanet(P,{cr:c.r,t:time,crack:crk,x:sx,y:sy,heat:g.heat})}
  else if(g.fragA>0){const V=g.frag;let n=0;for(const f of V)n+=(f.pts.length-2)*12;const b=g.fb&&g.fb.length===n?g.fb:g.fb=new Float32Array(n);let i=0;for(const f of V){const ca=cos(f.rot),sa=sin(f.rot),put=p=>{const x=p[0]-f.cx,y=p[1]-f.cy;b[i++]=f.x+x*ca-y*sa;b[i++]=f.y+x*sa+y*ca;b[i++]=p[0];b[i++]=p[1]};for(let k=1;k<f.pts.length-1;k++){put(f.pts[0]);put(f.pts[k]);put(f.pts[k+1])}}flush();drawPlanet(P,{cr:c.r,t:time,crack:.7,x:1e5,y:1e5,heat:g.heat*.8,a:g.fragA},b)}
  for(const q of P.lumps)if(q.m===M.LAVA&&!g.broken&&see(q.x,q.y,120))spr(A.glow,q.x,q.y,0,q.r/60*2.6,undefined,1,.42,.12,.42+.1*sin(time*3+q.x),1);
  // core
  if(see(cx,cy,300)){const k=c.r/78,sq=c.sq,w=sin(time*2.2)*.025;if(!c.free){spr(A.glow,cx,cy,0,c.r/60*3.6*(1+.06*sin(time*3)),undefined,...pl.glow,.55+.35*crk,1);
      if(g.shield.length)for(const q of g.shield){if(q.hp<=0)continue;const n=max(2,Math.round(g.shW*g.shR/58));for(let i=0;i<n;i++){const a=q.a+((i+.5)/n-.5)*g.shW,f=q.hit>.1?1.5:1,d=.55+.45*q.hp/q.m;spr(A.shield,cx+cos(a)*g.shR,cy+sin(a)*g.shR,a+Math.PI/2,.92,1,.86*d*f,.88*d*f,1*f,1)}}
      spr(A.star_sleep,cx,cy,sin(time*1.1)*.08,k*.84*(1+w-sq*.12));const f=1-c.hp/c.max,C=P.W.shell;spr(A.shell,cx,cy,time*.12,k*.8*(1+sq*.13),undefined,...C,.95);if(f>.12)spr(A['crack'+(f>.7?3:f>.4?2:1)],cx,cy,time*.12,k*.8*(1+sq*.13),undefined,1,1,1,1);if(sq>.1)spr(A.glow,cx,cy,0,k*3*sq,undefined,1,1,.9,sq*.9,1);
      const N=26,on=Math.ceil(N*c.hp/c.max);for(let i=0;i<N;i++){const a=-Math.PI/2+i*TAU/N,R=c.r+17,l=i<on;spr(A.dot,cx+cos(a)*R,cy+sin(a)*R,0,l?.5:.36,undefined,l?1:.2,l?.92:.12,l?.55:.3,l?1:.7)}}
    else{const t=g.pt;for(let i=0;i<12&&!g.broken;i++){const a=i*TAU/12+time*.35,l=cl(t*1.3-.1*(i%4),0,1)*P.R/90;spr(A.beam,cx+cos(a)*120*l,cy+sin(a)*120*l,a+Math.PI/2,1.6+l*.5,l,...pl.glow,.6,1)}spr(A.glow,cx,cy,0,4.4+sin(time*5)*.3,undefined,1,.85,.45,.75,1);const j=g.broken?cl((t-1.9)/1,0,1):0,z=k*lerp(1,.42,j)*(1+.05*sin(time*8));spr(t>1.3?A.star_joy:A.star_happy,cx,cy,sin(time*4)*.16,z)}}
  // buried and floating things
  for(const e of g.ents){if(!see(e.x,e.y,70))continue;const a=e.fade!=null?min(1,e.fade*2):1,b=sin(e.t*3)*.06;
    if(e.k==='gem'){if(e.tier<0){spr(A.glow,e.x,e.y,0,.42,undefined,1,.8,.35,.5*a,1);spr(A.dust,e.x,e.y,e.t*.8,1+b,undefined,1,1,1,a)}else{const T=TIER[e.tier];spr(A.glow,e.x,e.y,0,.5+e.tier*.14,undefined,...T[2],(.4+.16*sin(e.t*2.4))*a,1);spr(A[T[1]],e.x,e.y,sin(e.t*1.3)*.12,1+b,undefined,1,1,1,a);if(sin(e.t*1.7+e.x)>.985)spr(A.twinkle,e.x-6,e.y-7,0,.5,undefined,1,1,1,1,1)}}
    else if(e.k==='bat'){spr(A.glow,e.x,e.y,0,.95+b*2,undefined,.3,1,.55,.6*a,1);spr(A.bat,e.x,e.y,sin(e.t*2)*.14,1+b,undefined,1,1,1,a)}
    else if(e.k==='shard'){spr(A.glow,e.x,e.y,0,1.5+b*3,undefined,1,.82,.3,.7*a,1);spr(A.ring,e.x,e.y,0,.55+.1*sin(e.t*2.5),undefined,1,.9,.5,.55*a,1);spr(A.shard,e.x,e.y,sin(e.t*1.5)*.22,1+b,undefined,1,1,1,a)}
    else if(e.k==='cap'){spr(A.glow,e.x,e.y,0,1.4+b*3,undefined,1,1,1,.42*a,1);spr(A['cap_'+e.p],e.x,e.y,sin(e.t*2)*.08,1+b,undefined,1,1,1,a)}
    else if(e.k==='bomb'){const f=e.fuse!=null;spr(A.glow,e.x+20,e.y-26,0,.4+.12*sin(e.t*20),undefined,1,.7,.2,.9,1);spr(A.bomb,e.x,e.y,sin(e.t*4)*.06,f?1.2:1,undefined,1,f?.6:1,f?.6:1)}
    else if(e.k==='mine'){spr(A.glow,e.x,e.y,0,1+.15*sin(e.t*5),undefined,1,.25,.35,.5*a,1);spr(A.mine,e.x,e.y,sin(e.t)*.3,1,undefined,1,1,1,a)}
    else if(e.k==='rock')spr(A['rock'+e.o],e.x,e.y,e.rot,1,undefined,1,1,1,a)}
  for(const w of g.worms){const S=w.seg,C=P.W.worm;for(let i=S.length-1;i>=0;i--){const q=S[i];if(q.hp<=0||!see(q.x,q.y,60))continue;if(i===0||!S.slice(0,i).some(z=>z.hp>0)){const nx=S[min(S.length-1,i+1)],a=atan2(q.y-nx.y,q.x-nx.x);spr(A.whead,q.x,q.y,a,1,sin(time*9)*.06+1,...C)}else spr(A.wseg,q.x,q.y,atan2(S[i-1].y-q.y,S[i-1].x-q.x),q.r/26*(1+.05*sin(time*7+i)),undefined,...(i&1?C:C.map(v=>v*.82)))}}
  for(const q of g.shots){spr(A.glow,q.x,q.y,0,.75,undefined,1,.35,.65,.7,1);spr(A.shot,q.x,q.y,0,1+.1*sin(time*16))}
  for(const p of g.parts)if(p.n==='smoke'&&see(p.x,p.y,60))spr(A.smoke,p.x,p.y,p.rot,p.s,undefined,...p.c,.55*(1-p.l/p.m));
  // ship
  if(!g.hideShip){const S=s.size,ca=cos(sh),sa=sin(sh),fl=ca<-.08?-1:ca>.08?1:(s.fl||1);s.fl=fl;const jit=g.digA>.3&&g.phase==='play'?rr(-1.4,1.4):0,X=sx-sa*jit,Y=sy+ca*jit,fr=((time*(12+sp*.03))|0)%6,bl=s.inv>0&&(time*14|0)%2;
    if(g.pow.magnet>0){const k=(time*1.6)%1;spr(A.ring,X,Y,0,4.6*(1-k)+.3,undefined,1,.75,.3,.5*k,1)}
    if(g.phase==='play'&&(s.en>0))spr(A.flame,X-ca*(58+(s.bo?16:0))*S,Y-sa*(58+(s.bo?16:0))*S,sh,(s.bo?1.25:.62)*S*rr(.85,1.15),(s.bo?1.15:.75)*S*rr(.9,1.1),1,1,1,.95,.5);
    spr(A.glow,X,Y,0,1.7*S,undefined,...pl.lamp,.20,1);
    const hot=cl((sp-820)/380,0,1);if(hot>0)spr(A.cone,X+ca*14*S,Y+sa*14*S,atan2(s.vy,s.vx),(1+.3*hot)*S,(1+.1*rr(-1,1))*S,1,.9,.8,hot*.85,1);
    const a=bl?.45:1,mood=s.mood>0||s.en<=0?'hurt':g.phase==='pop'?'happy':s.blink<0?'blink':sp>1000||g.combo>16?'happy':'ok';spr(A['drill'+fr],X+ca*36*S,Y+sa*36*S,sh,S,undefined,1,1,1,a);spr(A['ship_'+mood],X,Y,sh,S*(1+cl(sp/9000,0,.1)),S*fl,1,bl?.7:1,bl?.7:1,a);
    if(g.pow.saws>0)for(let i=0;i<3;i++){const q=time*4.2+i*TAU/3;spr(A.saw,X+cos(q)*98,Y+sin(q)*98,time*16,1)}}
  for(const m of g.mis){spr(A.glow,m.x-cos(m.a)*18,m.y-sin(m.a)*18,0,.5,undefined,1,.6,.2,.9,1);spr(A.missile,m.x,m.y,m.a)}
  for(const p of g.parts){if(p.n==='smoke'||!see(p.x,p.y,80*p.s+20))continue;const k=p.l/p.m,big=p.n==='ring'||p.n==='glow';spr(A[p.n],p.x,p.y,p.rot,p.s,undefined,p.c[0],p.c[1],p.c[2],(p.a||1)*(big?(1-k)**1.4:k>.65?(1-k)/.35:1),p.add)}
  // numbers and words stay the same size on screen
  const u=base/z;for(const p of g.pops){const k=p.l/p.m,S=p.s*u*(k<.14?.5+k/.14*.75:k<.24?1.25-(k-.14)*2.5:1),a=k>.7?(1-k)/.3:1;if(p.w){const w=A['w_'+p.w];if(w)spr(w,p.x,p.y,0,S*1.3,undefined,1,1,1,a)}else{const n=p.num,W=19*S;let x=p.x-(n.length-1)*W/2-(p.ic?16*S:0);for(const ch of n){spr(A['c_'+ch],x,p.y,0,S,undefined,...p.c,a);x+=W}if(p.ic)spr(A[p.ic],x+12*S,p.y,0,S*.62,undefined,1,1,1,a)}}
  // where the core is, when it is off screen
  if(g.phase==='play'&&!c.free){const dx=cx-view.cx,dy=cy-view.cy,hw=view.w/2/z-46*u,hh=view.h/2/z-60*u,k=max(abs(dx)/hw,abs(dy)/hh);if(k>1.05){const x=view.cx+dx/k,y=view.cy+dy/k,a=atan2(dy,dx),b=1+.08*sin(time*6);spr(A.glow,x,y,0,1.1*u,undefined,...pl.glow,.7,1);spr(A.star_sleep,x,y,0,.36*u*b);spr(A.gem0,x+cos(a)*36*u,y+sin(a)*36*u,a+Math.PI/2,.7*u,.8*u,1,.95,.4)}}
  // where the goal is: rings and an arrow on the star while a planet begins
  if(g.phase==='play'&&!c.free&&g.mark>0&&!g.strong){const m=min(1,g.mark/.5)*min(1,g.time/.3);for(let i=0;i<2;i++){const q=(time*.75+i*.5)%1;spr(A.ring,cx,cy,0,(c.r/80)*(1.1+q*1.7),undefined,1,.88,.4,.85*(1-q)*m,1)}spr(A.arrow,cx,cy-c.r-86-Math.abs(sin(time*4.2))*26,0,1.25*m,undefined,1,1,1,m)}
  if(g.phase==='play')guide(sx,sy,sh,u,time);
  flush()}
// first flight: pictures instead of sentences
function guide(x,y,h,u,time){const g=G,t=g.tip;if(!t)return;const S=u;if(t==='aim'){const a=g.time*2.2,X=x+cos(a)*120*S,Y=y+sin(a)*120*S;for(let i=0;i<26;i++)spr(A.dot,x+cos(i*TAU/26+time*.3)*120*S,y+sin(i*TAU/26+time*.3)*120*S,0,.26*S,undefined,1,1,1,.55);spr(A.glow,X,Y,0,.8*S,undefined,1,.9,.5,.8,1);spr(A.dot,X,Y,0,1.1*S)}
  else if(t==='core'||t==='fast'||t==='bat'){let c=g.core;const bt=t==='bat';if(bt){let m=1e9;for(const e of g.ents)if(e.k==='bat'&&!e.dead){const q=hypot(e.x-x,e.y-y);if(q<m){m=q;c=e}}if(m===1e9)return;spr(A.glow,c.x,c.y,0,1.7+.4*sin(time*7),undefined,.4,1,.6,.9,1)}
    const dx=c.x-x,dy=c.y-y,d=hypot(dx,dy),a=atan2(dy,dx),n=min(7,(d-c.r-70)/46|0);for(let i=0;i<n;i++){const q=70+i*46+(time*70%46);spr(A.gem0,x+cos(a)*q,y+sin(a)*q,a+Math.PI/2,bt?.85:.62,bt?.85:.62,bt?.4:1,bt?1:.95,bt?.6:.35,.85*min(1,(n-i)/2))}}}
