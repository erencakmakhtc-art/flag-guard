// Gifts of the dawn: after every night won the player takes one of three. Each is held once per siege.
export const BOONS=['fire','triple','vamp','slam','boot','shock','wind','iron','rage','captain','eagle','tax','mason','whirl','rise','hunger'];
export const BICON={fire:'fire',triple:'bow',vamp:'heart',slam:'jump',boot:'kick',shock:'shield',wind:'wind',iron:'iron',rage:'sword',captain:'flag',eagle:'eye',tax:'coin',mason:'wall',whirl:'whirl',rise:'star',hunger:'titan'};
export function offer(have,R,lv={}){const P=BOONS.filter(b=>!have.includes(b)&&!(b==='captain'&&!lv.bar)&&!(b==='eagle'&&!lv.t0&&!lv.t1));const o=[];while(o.length<3&&P.length)o.push(P.splice(R()*P.length|0,1)[0]);return o}
