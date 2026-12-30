// The first event explains itself: one line at the bottom, always about what is happening right now. Enter puts it away for good.
import {t,kn} from './i18n.js';
const $=q=>document.querySelector(q);
export class Guide{
  constructor(app,b,part){this.a=app;this.b=b;this.part=part;this.t=0;this.cur='';this.did={};this.x=b.sim.me?.x??0;this.z=b.sim.me?.z??0;this.q=0;this.box=$('#les');this.tx=$('#les .tx');$('#skp .st').textContent=t('skip')}
  key(c){return this.a.key(c)}
  show(k,v){if(this.cur===k)return;this.cur=k;const e=this.box;$('#hud').classList.toggle('ls',!!k);if(!k){e.classList.add('hid');return}const T=this.a.touch&&t(k+'T')!==k+'T'?k+'T':k;this.tx.textContent=t(T,v);e.classList.remove('hid','in');void e.offsetWidth;e.classList.add('in');this.q=0}
  skip(){this.done=true;this.show('');const D=this.a.save.d;if(this.part==='hide')D.tl=1;else D.ts=1;D.tl=1;D.ts=1;this.a.save.put()}
  close(){this.show('');this.done=true}
  frame(dt){if(this.done)return;this.t+=dt;this.q+=dt;const s=this.b.sim,m=s.me,d=this.did;if(this.part==='hide'){if(s.ph!=='hide'||s.st==='end'){this.show('');if(s.st==='end'){this.a.save.d.tl=1}return}
      const du=s.ks.find(k=>k.st==='inspect'&&k.ins?.h===m);if(m.mode==='bare'||m.mode==='pop'||m.mode==='tumble'){this.show('l_run',{k:this.key('KeyE')});return}
      if(du){const look=du.ins.lv||du.ins.P[du.ins.i]?.[0]==='look';this.show(look?'l_hold':'l_breathe',{k:this.a.space()});d.hold=1;return}
      if(s.st==='count'){this.show('l_go',{m:['KeyW','KeyA','KeyS','KeyD'].map(k=>this.key(k)).join(''),k:kn(m.kind)});return}
      if(!d.still){this.show('l_still');if(this.q>7)d.still=1;return}
      if(this.cur==='l_hold'||this.cur==='l_breathe'||this.cur==='l_run'){this.show('');d.w=2}
      if(d.w>0){d.w-=dt;return}
      if(!d.taunt&&d.hold){this.show('l_taunt',{k:this.key('KeyF')});if(this.q>8||m.taunts){d.taunt=1;d.w=2;this.show('')}return}
      if(!d.purse&&s.pur.length&&d.hold){this.show('l_purse');if(this.q>8||m.purses){d.purse=1;this.show('')}return}
      this.show('')}
    else{if(s.ph!=='seek'||s.st==='end'){this.show('');if(s.st==='end')this.a.save.d.ts=1;return}if(s.st==='count'||!d.a){this.show('l_seek');if(this.q>9||s.miss+s.got>0)d.a=1;return}if(!d.b){this.show('l_tell');if(this.q>7)d.b=1;return}if(!d.c){this.show('l_horn',{k:this.key('KeyQ')});if(this.q>8||s.horn>0)d.c=1;return}this.show('')}}
}
