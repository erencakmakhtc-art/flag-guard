// The first match explains itself: one line at the bottom, each said once at the moment it matters, Enter puts it away for good.
import {t} from './i18n.js';
export class Guide{
  constructor(app,b){this.a=app;this.b=b;this.el=document.querySelector('#les');this.el.querySelector('.st').textContent=t('skip');this.k='';this.said={};this.T=0;this.done=false}
  text(k){const T=this.a.touch;const m=['KeyW','KeyA','KeyS','KeyD'].map(c=>this.a.key(c)).join('');return t(T&&!['l_chest','l_red','l_gift'].includes(k)?k+'T':k,{m,k:this.a.key(k==='l_ult'?'KeyQ':'KeyF')})}
  show(k){if(this.k===k)return;this.k=k;this.T=0;if(!k){this.el.classList.add('hid');return}this.said[k]=1;this.el.querySelector('.tx').textContent=this.text(k);this.el.classList.remove('hid','in');void this.el.offsetWidth;this.el.classList.add('in')}
  frame(dt){if(this.done)return;const s=this.b.sim,p=s.p;this.T+=dt;const S=this.said,hud=this.a.hud;
    if(p.st==='cata')return this.show('l_fly');if(p.st==='launch'||p.st==='fly'||p.st==='dead'||s.over)return this.show('');
    // the red ground comes before everything else
    const hot=hud.hot;if(hot&&(!S.l_red||this.k==='l_red'))return this.show('l_red');
    if(this.k==='l_red'&&!hot)this.show('');
    const full=this.a.touch&&p.valor>=100;/* on touch a full power sits on the boot's button */const near=s.units.some(u=>!u.isP&&u.st==='alive'&&Math.hypot(u.x-p.x,u.z-p.z)<9),need={l_atk:()=>this.T>7||hud.did.atk>1&&this.T>2.5,l_chest:()=>s.stats.chests>0||this.T>9,l_gift:()=>s.p.lv>0&&this.T>3||this.T>7,l_kick:()=>hud.did.kick||full||this.T>7,l_ult:()=>p.valor<100||this.T>7};
    if(this.k&&need[this.k]?.()){if(this.k==='l_kick'&&full&&!hud.did.kick&&this.T<3)S.l_kick=0;this.show('')}if(this.k)return;
    if(!S.l_atk)return this.show('l_atk');if(!S.l_gift&&s.stats.kills>2&&!near)return this.show('l_gift');if(!S.l_ult&&p.valor>=100&&near)return this.show('l_ult');if(!S.l_chest&&!near&&s.stats.chests<1)return this.show('l_chest');if(!S.l_kick&&!full&&near&&(hud.did.atk||0)>3)return this.show('l_kick');
    if(S.l_atk&&S.l_kick&&S.l_ult&&S.l_red&&(S.l_chest||s.stats.chests))this.skip()}
  skip(){this.done=true;this.show('');const D=this.a.save.d;D.tl=1;this.a.save.put()}
  close(){this.el.classList.add('hid')}
}
