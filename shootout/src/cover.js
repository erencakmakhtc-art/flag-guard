// Behind a rock, a wall, a trunk: hidden, and with an aim one leans round the nearest edge or comes up over the top just far enough to see. Part of the Sim (mixed into it).
// Only what sticks out can be hit: the head and a shoulder.
import * as P from './phys.js';import {GUNS} from './guns.js';
const hyp=(a,b,c=0)=>Math.sqrt(a*a+b*b+c*c),cl=(x,a,b)=>x<a?a:x>b?b:x,EYE=1.64,LOW=1.10,DUCK=.30;
export const Cover={
  // height of the eye: standing, crouched, or right down behind something low
  eye(u){return u.y+(EYE-(EYE-LOW)*(u.cr||0)-DUCK*(u.dk||0))*(u.scale||1)},
  // what is in front of him, and where he could look past it. k: '' nothing, 'l' 'r' round a side, 'u' over the top; a: how far out, or how high the eye must come
  cover(u,yaw,pitch){const o=u.cv||(u.cv={k:'',a:0,low:0}),s=Math.sin(yaw),c=Math.cos(yaw),p=cl(pitch,-.5,.4),cp=Math.cos(p),sp=Math.sin(p),low=u.crouch,E=u.y+(low?LOW-.12:EYE),was=o.k;o.k='';o.low=0;
    const look=(x,y,z,m)=>P.ray(x,y,z,s*cp,sp,c*cp,m);
    // something low to sit behind
    if(low){const t=P.ray(u.x,u.y+.62,u.z,s,0,c,2),q=P.R.s;if(t<2&&(q?q.y1-u.y>.7&&q.y1-u.y<1.75:true))o.low=1}
    const t0=look(u.x,E,u.z,low?6:2.6),solid=!!P.R.s,hy=E+sp*t0-u.y;if(t0>=(low&&!solid?5.9:2.5))return o;const need=Math.min(14,t0+6);
    // over a wall just far enough to see; over the brow of a hill a little more, or the grass would fill the view
    if(low&&!solid&&was==='u'&&u.rise&&hy>.12&&p>-.45){/* once up he stays up while he aims, also when he looks down the far side */o.k='u';o.a=u.rise;return o}
    if(low&&(solid||hy>.3)){for(const h of[1.28,1.46,1.64])if(look(u.x,u.y+h,u.z,need)>=need-.01){o.k='u';o.a=solid?h:Math.min(EYE,h+.2);return o}if(!solid&&p>-.3&&look(u.x,u.y+EYE,u.z,20)>t0*2+2){o.k='u';o.a=EYE;return o}}
    if(!solid)return o;let b=0,ba=9;for(const d of was==='l'?[-1,1]:[1,-1])for(const a of[.36,.52,.68]){if(a>=ba)break;if(P.ray(u.x,E,u.z,-c*d,0,s*d,a+.24,true)<a+.22)break;if(look(u.x-c*d*a,E-.05,u.z+s*d*a,need)>=need-.01){b=d;ba=a;break}}
    if(b){o.k=b<0?'l':'r';o.a=Math.min(.74,ba+.06)}return o},
  // one tick: q.aim or q.fire brings him out, letting go brings him back. Bots give the side themselves (q.ln)
  lean(u,q,dt){let to=0,dk=0;if(u.isP){/* the next magazine goes in behind cover, even with the aim held */const on=(q.aim||q.fire||q.out)&&!(u.rl>.15&&!(GUNS[u.gun].shell&&q.fire))&&!u.run&&u.grounded&&u.slide<=0&&u.thr<=0;if((u.ct=(u.ct||0)-dt)<0||on&&!u.con){u.ct=.07;if(u.grounded&&u.spd<5.6&&!(u.titan>0))this.cover(u,q.yaw,q.pitch);else if(u.cv)u.cv.k='',u.cv.low=0}u.con=on;const c=u.cv,k=c?.k;if(on&&(k==='l'||k==='r'))to=k==='l'?-c.a:c.a;u.rise=on&&k==='u'?c.a:0;dk=u.crouch&&c?.low&&!on?1:0}
    else{to=q.ln||0;dk=q.dk?1:0}
    u.pln=u.ln||0;u.ln=(u.ln||0)+(to-(u.ln||0))*Math.min(1,dt*(to?12:15));if(Math.abs(u.ln)<.004)u.ln=0;u.dk=(u.dk||0)+(dk-(u.dk||0))*Math.min(1,dt*11);this.out(u)},
  out(u){const l=u.ln||0;u.hx=u.x-Math.cos(u.yaw)*l;u.hz=u.z+Math.sin(u.yaw)*l}
};
