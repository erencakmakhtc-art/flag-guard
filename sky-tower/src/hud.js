// What stands over the climb: the height at the left edge, purse and clock, one guide line at the bottom, a bubble for whoever speaks.
import {I} from './icons.js';import {t} from './i18n.js';import {clock} from './save.js';import {T} from './gfx.js';
const $=q=>document.querySelector(q),{abs,hypot,max,min}=Math;const TOP=258;
export const GUIDE=['goose','cannon','breath','zip','rope','wing','wheel','bounce','hang','flag','move','jump','dive'];
export class Hud{
  constructor(app){this.app=app;this.h=$('#hud');$('#bfs').innerHTML=I.full;$('#bps').innerHTML=I.pause;$('#cn .i').innerHTML=I.coin;$('#ft .i').innerHTML=I.feather;$('#ck .i').innerHTML=I.clock;$('#gs').innerHTML=I.goose+'<span class="cap"></span>';$('#tA').innerHTML=I.jump;$('#tB').innerHTML=I.dive;$('#tG').innerHTML=I.goose;$('#hm .nx').innerHTML=I.nest;$('#hm .me').innerHTML=I.egg;this.gd=$('#gd');this.ttl=$('#ttl');this.sayE=$('#say');this.me=$('#hm .me');this.mt=$('#hm .mt');this.bar=$('#hm .in');this.v=new T.Vector3();this.gd.onclick=e=>{e.stopPropagation();this.skip()};this.q=0;$('#gs').onclick=e=>{e.stopPropagation();this.app.g.I.goose=true}}
  // a climb begins: marks of the stretches, the flags and the best height
  start(g){this.g=g;const L=g.level,iron=g.run.iron,pc=y=>(Math.min(TOP,y)/TOP*100).toFixed(2)+'%';$('#hm .tk').innerHTML=L.secs.slice(1).map(s=>`<b style="bottom:${pc(s.y)}"></b>`).join('')+(iron?'':L.flags.map(f=>`<u data-f="${f.id}" style="bottom:${pc(f.y)}"></u>`).join(''));this.fl=[...document.querySelectorAll('#hm .tk u')];const top=this.app.save.d.top,b=$('#hm .bs');b.style.bottom=pc(top);b.classList.toggle('hid',top<8);this.top=top;this.last={};this.gk='-';this.ttl.className='hid';$('#fb').className='hid';this.sayE.className='hid';this.sn=null;clearTimeout(this.tt);this.tk={};this.moved=0;this.jumps=0;this.h.classList.toggle('iron',!!iron);this.flags();this.coin(g.run.coins);this.fth()}
  flags(){const r=this.g.run;for(const f of this.fl)f.className=+f.dataset.f<=r.flag?'on':''}
  coin(n){$('#cn b').textContent=n;if(n&&this.last){const e=$('#cn');if(performance.now()-this.q>200){this.q=performance.now();e.animate([{transform:'scale(1)'},{transform:'scale(1.13)'},{transform:'scale(1)'}],{duration:260})}}}
  fth(){$('#ft b').textContent=this.app.save.d.fth.length+'/'+this.app.level.feathers.length}
  title(s,sub){clearTimeout(this.tt);this.ttl.innerHTML='';this.ttl.append(s);if(sub){const e=document.createElement('small');e.textContent=sub;this.ttl.append(e)}this.ttl.className='';void this.ttl.offsetWidth;this.ttl.className='on';this.tt=setTimeout(()=>this.ttl.className='hid',2800)}
  section(s){if(s.i)this.title(t('s'+s.i),Math.round(s.y)+' m')}
  // how far down it went
  fell(m){if(m<6)return;const e=$('#fb');e.textContent=t('fell',Math.round(m));e.className='';void e.offsetWidth;e.className='on'+(m>40?' xl':m>18?' lg':'');clearTimeout(this.ft);this.ft=setTimeout(()=>e.className='hid',2400)}
  begin(){}big(){}
  quiet(k){this.h.classList.toggle('mute',!!k);if(k){this.gd.className='hid';this.gk='-';this.say(null)}}
  say(n){this.sn=n;if(!n){this.sayE.className='hid';return}this.sayE.firstElementChild.textContent=t(n.say);this.sayE.className='';this.place()}
  place(){const n=this.sn;if(!n)return;const c=this.g.gfx.cam;this.v.set(n.x,n.y+2.15*n.s,n.z).project(c);const X=(this.v.x*.5+.5)*this.app.W,Y=(.5-this.v.y*.5)*this.app.H;if(this.v.z>1||X<-60||X>this.app.W+60){this.sayE.style.opacity=0;return}const w=this.sayE.offsetWidth/2+8;this.sayE.style.opacity=1;this.sayE.style.transform=`translate(${max(w,min(this.app.W-w,X)).toFixed(1)}px,${max(this.sayE.offsetHeight+10,Y).toFixed(1)}px) translate(-50%,-100%)`}
  done(k){const D=this.app.save.d;if(!D.tips[k]){D.tips[k]=1;this.app.save.put()}}
  // Enter puts the whole guide away
  skip(){if(!this.gk||this.gk==='-')return false;for(const k of GUIDE)this.app.save.d.tips[k]=1;this.app.save.put();return true}
  ev(k){this.tk[k]=(this.tk[k]||0)+1;const on={grab:'hang',bounce:'bounce',rope:'rope',zipend:'zip',goose:'goose',dive:'dive',boom:'cannon'}[k];if(on)this.done(on);if(k==='jump'&&++this.jumps>2)this.done('jump')}
  // which single line helps here and now
  want(){const g=this.g,p=g.p,D=this.app.save.d.tips,r=g.run,W=g.level.way,i=(g.wi??-1),n=W[i+1],m=W[i+2],nx=k=>n?.[k]||m?.[k],c=W[i];if(p.st==='lock'||g.fin)return'';const no=k=>!D[k];
    if(no('move')){if(this.moved>7)this.done('move');else return'move'}if(no('jump'))return'jump';
    if(no('goose')&&!r.iron&&r.flag>=0&&p.gr&&p.y<g.level.flags[r.flag].y-10)return'goose';
    if(no('hang')&&i>=0&&i<8&&n&&n.y-p.y>1.7)return'hang';if(no('bounce')&&n?.up)return'bounce';
    if(no('flag')&&r.flag>=0&&!r.iron){this.fT=(this.fT||0)+.1;if(this.fT>7)this.done('flag');else return'flag'}
    if(no('wing')&&p.wings){if(p.flT>.3)this.wg=(this.wg||0)+1;if(this.wg>8)this.done('wing');else return'wing'}
    if(no('wheel')&&n?.many&&n.ride){return'wheel'}if(c?.many&&c.ride)this.done('wheel');
    if(no('rope')&&n?.rope)return'rope';if(no('cannon')&&(n?.cannon||n?.zip?.drop))return'cannon';if(no('zip')&&n?.zip)return'zip';
    if(no('breath')&&n?.lift)return'breath';if(c?.lift)this.done('breath');
    if(no('dive')&&!no('wing')&&g.sec>=3&&p.gr){this.dT=(this.dT||0)+.1;if(this.dT>9)this.done('dive');else return'dive'}return''}
  text(k){const A=this.app,T=A.touch,K=x=>`<kbd>${x}</kbd>`,c=x=>`<kbd class="c">${x}</kbd>`,key=q=>A.key(q);const R={WASD:T?K('◉'):K(['KeyW','KeyA','KeyS','KeyD'].map(key).join('')),SP:T?c(I.jump):K('Space'),SH:T?c(I.dive):K('Shift'),R:T?c(I.goose):K(key('KeyR')),MS:T?K('↔'):`<kbd class="m"><svg viewBox="0 0 24 34" fill="none" stroke="#fff" stroke-width="2.400"><rect x="2" y="2" width="20" height="30" rx="10"/><path d="M12 7v7"/></svg></kbd>`};return t('t_'+k).replace(/\{(\w+)\}/g,(m,a)=>R[a]||m)}
  frame(dt){const g=this.g;if(!g)return;const p=g.p,L=this.last;if(p.gr&&g.act)this.moved+=hypot(p.vx,p.vz)*dt;const y=max(0,p.y),q=(min(TOP,y)/TOP*100).toFixed(1);if(L.q!==q){L.q=q;this.me.style.bottom=this.bar.style.height=q+'%'}const m=Math.round(y);if(L.m!==m){L.m=m;this.mt.textContent=m+' m';this.mt.style.bottom=q+'%'}if(p.gr&&y>this.top+.5){this.top=y;const b=$('#hm .bs');b.style.bottom=q+'%';b.classList.toggle('hid',y<8)}
    const c=clock(g.run.time);if(L.c!==c){L.c=c;$('#ck b').textContent=c}
    const r=g.run,f=r.flag>=0?g.level.flags[r.flag]:null,low=!r.iron&&g.act&&!g.gs&&!g.fin&&(f?(y<f.y-4):false),a=low?(y<f.y-9?'hot':'on'):'';if(L.a!==a){L.a=a;for(const e of[$('#gs'),$('#tG')])e.className=(e.id==='tG'?'tb ':'')+a}
    if(this.sn)this.place();this.gt=(this.gt||0)-dt;if(this.gt<0){this.gt=.1;const k=this.want();const id=k+(this.app.touch?1:0)+document.documentElement.lang;if(id!==this.gk){this.gk=k?id:'-';if(!k)this.gd.className='hid';else{this.gd.innerHTML=`<span>${this.text(k)}</span><em>${this.app.touch?I.skip:`<kbd>Enter</kbd>`}${t('skip')}</em>`;this.gd.className='';this.gd.style.animation='none';void this.gd.offsetWidth;this.gd.style.animation=''}}}}
  caps(){$('#gs .cap').textContent=this.app.key('KeyR');this.gk='-'}
}
