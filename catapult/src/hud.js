// What stands on the glass while the knight flies.
import {T} from './gfx.js';import {I} from './icons.js';import {t,num} from './i18n.js';import {LANDS,landAt} from './strip.js';import {WALLS} from './course.js';
const $=q=>document.querySelector(q),v=new T.Vector3(),LC=['#7fae3e','#d9ae3c','#4b9ab8','#dfeaf4','#8a4030','#caa24a'];const END=5760;const X=x=>Math.min(1,Math.max(0,x/END));
export class Hud{
  constructor(app){this.a=app;this.e={map:$('#way'),fill:$('#way .m i'),ws:$('#way .ws'),h:$('#way .h'),b:$('#way .b'),d:$('#dst span'),gold:$('#gold b'),gb:$('#gold'),chn:$('#chn'),cn:$('#chn span'),cs:$('#chn small'),wal:$('#wal'),wn:$('#wal span'),wu:$('#wal u'),wi:$('#wal i'),pops:$('#pops'),ttl:$('#ttl'),call:$('#call'),gau:$('#gau'),nd:$('#gau i'),hop:$('#hop'),hb:$('#hop b'),rk:$('#rkt'),gd:$('#gd')};
    $('#gold .i').innerHTML=I.coin;$('#hop .i').innerHTML=I.jump;$('#bps').innerHTML=I.pause;$('#bfs').innerHTML=I.full;this.e.rk.innerHTML=I.rocket+'<b></b><kbd>E</kbd>';let g='',p=0;LANDS.forEach((l,i)=>{const q=X(l.x1)*100;g+=`${LC[i]} ${p}%,${LC[i]} ${i===5?100:q}%,`;p=q});$('#way .m').style.background=`linear-gradient(90deg,${g.slice(0,-1)})`;this.P=[];this.last={}}
  start(F){const E=this.e,s=F.s,o=F.o;this.F=F;this.w=0;this.last={};E.map.classList.toggle('lng',!!o.long);E.ws.innerHTML=o.long?'':WALLS.map((x,i)=>`<span class="w ${o.dmg[i]>=1?'d':''}" style="left:${X(x)*100}%">${i<5?I.wall:I.castle}</span>`).join('');E.fill.style.transform='scaleX(0)';E.b.classList.toggle('hid',!(o.best>40));E.b.style.left=X(o.best)*100+'%';E.gold.textContent='0';E.d.textContent='0';E.chn.classList.add('off');E.wal.classList.add('off');E.hop.classList.add('off');E.ttl.classList.add('hid');E.call.className='';this.clr();this.rocket(s);this.land=-1;this.next();this.gi=null}
  clr(){for(const p of this.P)p.el.remove();this.P.length=0}
  next(){const s=this.F.s;this.e.ws.querySelectorAll('.w').forEach((w,i)=>{w.classList.toggle('d',s.walls[i].done);w.classList.toggle('n',!s.walls[i].done&&(i===0||s.walls[i-1].done))})}
  rocket(s){const r=this.e.rk;r.classList.toggle('hid',!s.rk);r.classList.toggle('no',!s.rn);r.querySelector('b').textContent=s.rn}
  // a figure or a word at a place in the world, or a call in the middle
  pop(txt,x,y,big){if(this.P.length>9)return;const el=document.createElement('div');el.className='pg'+(big?' b':'');el.textContent=txt;this.e.pops.append(el);this.P.push({el,x,y,t:0})}
  call(txt,gold){const c=this.e.call;c.className='';void c.offsetWidth;c.textContent=txt;c.className='on'+(gold?' g':'')}
  title(txt){const c=this.e.ttl;c.className='hid';void c.offsetWidth;c.textContent=txt;c.className='on'}
  bump(el){el.classList.remove('pu');void el.offsetWidth;el.classList.add('pu')}
  ev(e,F){if(this.F!==F)return;const s=F.s,E=this.e;switch(e.t){
    case'pull':E.gau.classList.add('off');this.call(t(e.q===3?'perfect':e.q===2?'good':'weak'),e.q===3);break;
    case'gold':if(e.g>0&&!e.coin||e.big)this.pop('+'+num(e.g),e.x,e.y+1,e.big||e.g>40);break;
    case'combo':E.cs.textContent=t('chain');E.chn.classList.remove('off');this.bump(E.chn);break;
    case'rocket':this.rocket(s);break;
    case'grab':this.call(t('dragon'),1);break;case'boom':if(e.x-s.h.x<4)this.call(t('boom'));break;case'fling':this.call(t('fling'));break;
    case'boing':if(e.k==='giant'&&e.d)this.call(t('giant'));break;case'skip':if(s.cnt.skip<4)this.call(t('skip'));break;
    case'best':this.call(t('newbest'),1);break;
    case'ram':{const w=e.w,m=w.hp/w.max;E.wn.textContent=t('w'+w.i);E.wu.style.transition=E.wi.style.transition='none';E.wu.style.transform=E.wi.style.transform=`scaleX(${m})`;void E.wi.offsetWidth;E.wu.style.transition=E.wi.style.transition='';E.wal.classList.remove('off');break}
    case'ramhit':this.call(t(e.q===3?'perfect':e.q===2?'good':'weak'),e.q===3);break;
    case'wallhit':E.wu.style.transform=E.wi.style.transform=`scaleX(${e.left})`;if(e.br){this.wt=1.6;this.next();setTimeout(()=>{if(this.F===F&&!F.dead){this.title(t(e.w.i===5?'win':'w'+e.w.i)+(e.w.i===5?'':' '+t('down')));this.land=landAt(s.h.x+90);this.lw=3.2}},260)}else this.wt=3;break}}
  frame(F,rd){if(this.F!==F||this.a.state==='home')return;const s=F.s,h=s.h,E=this.e,L=this.last,c=this.a.gfx.cam,W=this.a.W,H=this.a.H;
    if(s.st==='aim'&&this.a.state==='play'){E.gau.classList.remove('off');const n=s.needle();E.nd.style.transform=`translateX(${(n*E.gau.clientWidth).toFixed(1)}px)`}else if(L.g!==0){E.gau.classList.add('off')}
    const d=Math.max(0,Math.round(s.max));if(d!==L.d){L.d=d;E.d.textContent=num(d);const x=X(h.x);E.h.style.left=x*100+'%'}
    const g=Math.round(s.gold);if(g!==L.go){L.go=g;E.gold.textContent=num(g);if(g>(L.gb||0)+20){L.gb=g;this.bump(E.gb)}}
    if(s.combo!==L.c){L.c=s.combo;if(s.combo>=3){E.cn.textContent='×'+s.combo;E.cs.textContent=t('chain');E.chn.classList.remove('off');this.bump(E.chn)}else E.chn.classList.add('off')}
    const hp=h.st==='skid'&&s.hops>0&&h.vx>3&&s.gone&&!s.over;if(hp!==L.h){L.h=hp;E.hop.classList.toggle('off',!hp)}if(hp&&L.hn!==s.hops){L.hn=s.hops;E.hb.textContent='×'+s.hops}
    const pl=s.rn>0&&s.gone&&!s.over&&(h.st==='skid'||h.st==='fly'&&h.vx<24&&h.vy<0);if(pl!==L.p){L.p=pl;E.rk.classList.toggle('pls',pl)}
    if(this.wt>0){this.wt-=rd;if(this.wt<=0)E.wal.classList.add('off')}
    if(this.lw>0)this.lw-=rd;if(s.gone&&!s.over){const l=landAt(h.x);if(l!==this.land&&!(this.lw>0)&&!['ram','splat'].includes(h.st)){if(this.land>=0||h.x>60){this.land=l;this.title(t('l'+l))}}}
    for(let i=this.P.length-1;i>=0;i--){const p=this.P[i];p.t+=rd;if(p.t>1){p.el.remove();this.P.splice(i,1);continue}v.set(p.x,p.y+p.t*3.4,0).project(c);p.el.style.transform=`translate(${((v.x*.5+.5)*W).toFixed(1)}px,${((.5-v.y*.5)*H).toFixed(1)}px) translate(-50%,-50%) scale(${Math.min(1,p.t*9).toFixed(2)})`;p.el.style.opacity=v.z>1?0:p.t>.7?(1-p.t)/.3:1}}
  // one line at the bottom, and Enter to be rid of it
  guide(id){const g=this.e.gd;if(this.gi===id)return;this.gi=id;g.classList.add('hid');if(!id)return;const tc=this.a.touch,k=s=>s.replace(/\[(\w+)\]/g,'<kbd>$1</kbd>');const S=tc?t('tap'):k(t('sk')),R=tc?t('rb'):k(t('ek'));void g.offsetWidth;g.innerHTML=`<span>${t(id).replace('{S}',S).replace('{E}',R)}</span><button data-skip>${tc?'':'<kbd>Enter</kbd>'}${t('skipt')}</button>`;g.classList.remove('hid')}
}
