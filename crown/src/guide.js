// The first match explains itself: one line at the bottom, each said once at the moment it matters, Enter puts it away for good.
import {t} from './i18n.js';
export class Guide{
  constructor(app,b){this.a=app;this.b=b;this.el=document.querySelector('#les');this.el.querySelector('.st').textContent=t('skip');this.k='';this.said={};this.T=0;this.done=false}
  text(k){const T=this.a.touch;const m=['KeyW','KeyA','KeyS','KeyD'].map(c=>this.a.key(c)).join('');return t(T?k+'T':k,{m,k:this.a.key('KeyQ')})}
  show(k){if(this.k===k)return;this.k=k;this.T=0;if(!k){this.el.classList.add('hid');return}this.said[k]=1;this.el.querySelector('.tx').textContent=this.text(k);this.el.classList.remove('hid','in');void this.el.offsetWidth;this.el.classList.add('in')}
  frame(dt){if(this.done)return;const s=this.b.sim,p=s.p,S=this.said,hud=this.a.hud,g=s.cr.st==='worn'?s.cr.by:null,up=p.st==='ground';this.T+=dt;
    if(p.st==='cata')return this.show(S.l_king?'':'l_fly');if(s.over||p.st==='topple'||p.st==='dead')return this.show('');
    const need={l_fly:()=>p.st!=='fly'&&p.st!=='launch'||this.T>3,l_king:()=>!p.giant||hud.did.swing>2&&this.T>3.5||this.T>10,l_pow:()=>!p.giant||p.pow<.9||this.T>8,l_hunt:()=>p.giant||!g||this.T>9,l_up:()=>!(g&&g.act&&g.act.k==='gKneel')||p.st==='cling',l_hack:()=>p.st!=='cling',l_leap:()=>p.giant||p.valor<100&&p.st!=='fly'||this.T>9};
    /* a kneeling giant will not wait: this line goes before the others */const kn=g&&!g.isP&&g.act&&g.act.k==='gKneel'&&g.at<2.2&&up&&Math.hypot(g.x-p.x,g.z-p.z)<g.rad+14;if(kn&&(S.l_up||0)<3&&this.k!=='l_up'){const n=S.l_up||0;this.show('l_up');S.l_up=n+1;return}
    if(this.k&&need[this.k]?.())this.show('');if(this.k)return;
    if(p.st==='cling'&&!S.l_hack)return this.show('l_hack');if(p.giant&&!S.l_king&&p.gt2>.9)return this.show('l_king');if(p.giant&&!S.l_pow&&p.pow>=1)return this.show('l_pow');if(!p.giant&&g&&up&&!S.l_hunt)return this.show('l_hunt');if(!p.giant&&up&&!S.l_leap&&p.valor>=100)return this.show('l_leap');
    if(S.l_king&&S.l_pow&&S.l_hunt&&S.l_leap&&S.l_up)this.skip()}
  skip(){this.done=true;this.show('');const D=this.a.save.d;D.tl=1;this.a.save.put()}
  close(){this.el.classList.add('hid')}
}
