// What stands along the way. Set pieces are laid ahead of the knight, a different mix in every land and a new order in every flight.
import {LANDS,LIQ,liqAt,rng,roadZ} from './strip.js';import {plan} from './plans.js';
export const WALLS=[520,1320,2400,3750,5300,5600];
const P={ // piece: [weight, ...] by land
  meadow:{squad:26,camp:16,tents:10,fence:8,watch:12,tower:12,house:8,crates:8,bales:7,giant:7,kegs:6,sheep:7,pal:6,cata:2},
  harvest:{squad:20,bales:15,barn:12,mill:14,house:16,sheep:9,camp:8,giant:9,kegs:7,tower:7,watch:6,crates:6,church:5,cata:3},
  lake:{squad:18,ship:14,arch:13,tower:14,camp:9,giant:11,kegs:8,house:9,church:7,wall:9,crates:5,logs:6,tents:6,cata:4},
  frost:{squad:20,ice:18,snow:13,icewall:9,watch:9,giant:13,kegs:8,logs:9,camp:8,tower:7,house:6,cata:4},
  waste:{squad:20,black:20,dwall:12,giant:14,kegs:13,pal:8,camp:7,skull:7,arch:5,cata:4},
  crown:{squad:34,statue:20,giant:16,kegs:8,tents:8}};
export class Course{
  constructor(sim,seed){this.s=sim;this.R=rng(seed);this.x=36;this.last='';this.coinX=70;this.airX=150;this.drX=420+this.R()*300;this.n=0}
  rr(a,b){return a+(b-a)*this.R()}
  free(x0,x1){for(const w of WALLS)if(x1>w-26&&x0<w+42)return w+44;return 0}
  to(X){const s=this.s;while(this.x<X){const L=LANDS.find(l=>this.x<l.x1)||LANDS[5],b=this.free(this.x,this.x+14);if(b){this.x=b;continue}if(this.x>5600){if(this.x<5720)this.x=5720;this.wild();continue}this.piece(L)}
    while(this.coinX<X){this.coins(this.coinX);this.coinX+=this.rr(46,88)}
    while(this.airX<X){const y=this.rr(17,40);if(!this.free(this.airX-10,this.airX+10))s.ent('balloon',this.airX,y,0,{r:3.6,team:this.R()<.5?0:1});this.airX+=this.rr(150,300)}
    while(this.drX<X){if(!this.free(this.drX-60,this.drX+160))s.ent('dragon',this.drX,this.rr(15,24),0,{r:5});this.drX+=this.rr(620,1050)}}
  wild(){this.x+=this.rr(2,8);this.piece(LANDS[5])}
  piece(L){const W=P[L.id];let k,g=0;do{let t=0;for(const n in W)t+=W[n];let r=this.R()*t;for(const n in W){r-=W[n];if(r<=0){k=n;break}}}while(k===this.last&&g++<4);this.last=k;this.n++;
    // the first steps are always the same kind of easy: men, a tent, something to break
    if(this.n===1)k='squad';else if(this.n===2)k='tents';else if(this.n===3)k='crates';else if(this.n===4)k='squad';else if(this.n===5)k='watch';
    const x=this.x,q=liqAt(x+4)||liqAt(x+16);if(q==='water'&&!['ship','arch'].includes(k))k=this.R()<.55?'ship':'raft';if(q==='lava'&&!['black','dwall'].includes(k))k='stones';
    const len=this[k](x,L);this.x+=len+this.rr(7,15)+x*.0016}
  men(x,n,o={}){const R=this.R;for(let i=0;i<n;i++){const row=o.rows||2;this.s.ent('man',x+(i/row|0)*2.3+this.rr(-.3,.3),0,(i%row-(row-1)/2)*2.2+this.rr(-.3,.3),{r:1.5,kind:o.kind??(R()<.62?1:R()<.6?2:0),yaw:-Math.PI/2+this.rr(-.4,.4),flee:R()<.3,...o.e})}}
  squad(x,L){const n=4+this.R()*6|0,r=this.R()<.4?3:2;this.men(x,n,{rows:r});if(this.R()<.5)this.s.ent('banner',x-1.5,0,-3.4,{deco:1});return Math.ceil(n/r)*2.3}
  camp(x){this.s.ent('tent',x+3,0,-.4,{r:3});this.men(x+7,3);this.s.ent('tentbig',x+15,0,.2,{r:4.4});this.s.ent('brazier',x+9.5,0,-3.6,{deco:1});if(this.R()<.6)this.men(x+20,2);return 21}
  tents(x){this.s.ent('tent',x+3,0,0,{r:3});if(this.R()<.6){this.s.ent('tentbig',x+11,0,-.3,{r:4.4});return 15}return 6}
  fence(x){for(let i=0;i<3;i++)this.s.ent('fence',x+i*4,0,this.rr(-.5,.5),{r:1.2,yaw:Math.PI/2,h:1.2});this.men(x+13,3);return 17}
  st(k,x,o={}){const v=o.v??(this.R()*9|0),p=plan(k,v),w=p.bb[1]-p.bb[0];this.s.build(p,x+w/2,o.z||0,k);return w}
  watch(x){const w=this.st('watch',x);if(this.R()<.5)this.men(x+w+3,2);return w+4}
  tower(x){const w=this.st('tower',x);if(this.R()<.45)this.men(x+w+3,3);return w+5}
  house(x){let w=0;const n=2+(this.R()*2|0);for(let i=0;i<n;i++)w+=this.st('house',x+w)+3.2;return w}
  crates(x){this.st('crates',x);this.men(x+6,2);return 9}
  logs(x){return this.st('logs',x)+1}
  bales(x){const w=this.st('bales',x);if(this.R()<.5)this.s.ent('hay',x+w+4,0,.3,{r:1.8});return w+4}
  giant(x){this.s.ent('giant',x+3,0,0,{r:3.4,h:7,scale:3.4,yaw:-Math.PI/2});return 8}
  kegs(x){this.s.ent('keg',x+1,0,0,{r:2.6});if(this.R()<.45){this.st('watch',x+5);return 12}return 4}
  sheep(x){const n=5+this.R()*5|0;for(let i=0;i<n;i++)this.s.ent('sheep',x+this.rr(0,12),0,this.rr(-3,3),{r:1.4,yaw:this.rr(0,6)});return 13}
  pal(x){const w=this.st('pal',x);this.men(x+w+3,3);return w+6}
  cata(x){this.s.ent('cata',x+4,0,0,{r:3.4});this.men(x-1,2);return 10}
  barn(x){return this.st('barn',x)}
  mill(x){return this.st('mill',x)+1}
  church(x){return this.st('church',x)}
  arch(x){return this.st('arch',x)+1}
  wall(x){return this.st('wall',x)+2}
  ship(x){return this.st('ship',x)+3}
  raft(x){const n=1+this.R()*2|0;for(let i=0;i<n;i++){this.s.ent('raft',x+2+i*9,-.4,0,{r:3.2})}return n*9}
  ice(x){let w=this.st('ice',x)+4;w+=this.st('ice',x+w);return w}
  snow(x){return this.st('snow',x)+1}
  icewall(x){return this.st('icewall',x)+1}
  black(x){return this.st('black',x)+1}
  dwall(x){return this.st('dwall',x)+2}
  skull(x){this.s.ent('skull',x+4,0,0,{r:3.4,yaw:Math.PI});return 8}
  stones(x){this.s.ent('raft',x+3,-.5,0,{r:3,rock:1});return 6}
  statue(x){return this.st('statue',x)+3}
  coins(x){if(this.free(x-5,x+30))return;const n=5+this.R()*4|0,t=this.R();const y0=t<.3?this.rr(3,7):this.rr(8,26),a=t<.3?0:this.rr(2,7);for(let i=0;i<n;i++){const u=i/(n-1);this.s.ent('coin',x+i*3.4,y0+a*Math.sin(u*Math.PI),0,{r:2.1,i})}}
}
