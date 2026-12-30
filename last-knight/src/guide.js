// The first match explains itself: one line at the bottom, each said once at the moment it matters, Enter puts it away for good.
import {t} from './i18n.js';
export class Guide{
  constructor(app,b){const old=app.save.d.tl===1;this.a=app;this.b=b;this.el=document.querySelector('#les');this.el.querySelector('.st').textContent=t('skip');this.k='';this.said=old?{l_atk:1,l_chest:1,l_ult:1,l_red:1,l_gift:1}:{};this.T=0;this.done=false}
  text(k){const T=this.a.touch;const m=['KeyW','KeyA','KeyS','KeyD'].map(c=>this.a.key(c)).join('');return t(T&&!['l_chest','l_red','l_gift','l_side','l_breath','l_brute'].includes(k)?k+'T':k,{m,k:this.a.key(k==='l_ult'?'KeyQ':'KeyF')})}
  show(k){if(this.k===k)return;this.k=k;this.T=0;if(!k){this.el.classList.add('hid');return}this.said[k]=1;this.el.querySelector('.tx').textContent=this.text(k);this.el.classList.remove('hid','in');void this.el.offsetWidth;this.el.classList.add('in')}
  frame(dt){if(this.done)return;const s=this.b.sim,p=s.p;this.T+=dt;const S=this.said,hud=this.a.hud;
    if(p.st==='cata')return this.show('l_fly');if(p.st==='launch'||p.st==='fly'||p.st==='dead'||s.over)return this.show('');
    // the red ground comes before everything else
    const hot=hud.hot;if(hot&&(!S.l_red||this.k==='l_red'))return this.show('l_red');
    if(this.k==='l_red'&&!hot)this.show('');
    const near=s.units.some(u=>!u.isP&&u.st==='alive'&&Math.hypot(u.x-p.x,u.z-p.z)<9),need={l_atk:()=>this.T>7||hud.did.atk>1&&this.T>2.5,l_chest:()=>s.stats.chests>0||this.T>9,l_gift:()=>s.p.lv>0&&this.T>3||this.T>7,l_kick:()=>hud.did.kick||this.T>7,l_ult:()=>p.valor<100||p.titan>0||this.T>7,l_side:()=>(s.stats.clean||0)>2&&this.T>3.5||this.T>9,l_breath:()=>!p.wind&&this.T>3||this.T>7,l_par:()=>s.stats.parry>0&&this.T>2||this.T>8,l_brute:()=>p.foe?.kind!==3&&this.T>3||this.T>7};
    if(this.k&&need[this.k]?.())this.show('');if(this.k)return;
    if(!S.l_atk)return this.show('l_atk');const f=p.foe,fd=f?Math.hypot(f.x-p.x,f.z-p.z):9;if(f&&p.titan<=0){const cv=s.cover(f);if(!S.l_side&&fd<6&&(cv===1||cv===-1))return this.show('l_side');if(!S.l_breath&&p.wind)return this.show('l_breath');if(!S.l_brute&&f.kind===3&&S.l_side)return this.show('l_brute');if(!S.l_kick&&f.kind===0&&cv===2)return this.show('l_kick');if(!S.l_par&&S.l_side&&(s.stats.shut||0)+(p.hurtT<2?2:0)>2)return this.show('l_par')}
    if(!S.l_gift&&s.stats.kills>2&&!near)return this.show('l_gift');if(!S.l_ult&&p.valor>=100&&near)return this.show('l_ult');if(!S.l_chest&&!near&&s.stats.chests<1)return this.show('l_chest');if(!S.l_kick&&near&&(hud.did.atk||0)>14&&S.l_side)return this.show('l_kick');
    if(S.l_atk&&S.l_kick&&S.l_side&&S.l_breath&&S.l_par&&S.l_brute&&S.l_ult&&S.l_red&&(S.l_chest||s.stats.chests))this.skip()}
  skip(){this.done=true;this.show('');const D=this.a.save.d;D.tl=2;this.a.save.put()}
  close(){this.el.classList.add('hid')}
}
