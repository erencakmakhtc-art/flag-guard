// Plays by itself, for tests and pictures. k: how good it is, 0..1
import {KINDS} from './data.js';
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),hyp=Math.hypot;
export class Bot{
  constructor(k=.7){this.k=k;this.t=0;this.w=0;this.go=null}
  world(I,dx,dz){I.x=dx;I.z=dz}
  drive(s,I,r){this.t+=1/60;I.run=false;I.x=I.z=0;s.ph==='hide'?this.hide(s,I,r):this.seek(s,I,r)}
  walk(s,I,u,x,z,near=.5){if(!this.P||this.px!==x||this.pz!==z||this.pt<this.t){this.P=s.path(u.x,u.z,x,z);this.pi=0;this.px=x;this.pz=z;this.pt=this.t+1.2}if(hyp(u.x-x,u.z-z)<near)return true;let p=this.P[this.pi];if(!p)return true;if(hyp(p[0]-u.x,p[1]-u.z)<.45){this.pi++;p=this.P[this.pi];if(!p)return true}const d=hyp(p[0]-u.x,p[1]-u.z)||1;I.x=(p[0]-u.x)/d;I.z=(p[1]-u.z)/d;return false}
  hide(s,I){const h=s.me,k=this.k;I.hold=false;const du=h.mode==='obj'&&s.ks.some(q=>q.st==='inspect'&&q.ins?.h===h||q.st==='swing'&&q.aim===h&&q.test);if(du)this.go=null;if(!du&&(s.st==='count'||s.st==='play'&&h.mode==='obj'&&this.go)){if(!this.go){let b=null,bs=-1e9;for(let i=0;i<40;i++){const o=s.objs[Math.random()*s.objs.length|0];if(o.k!==h.kind)continue;const x=o.x+(Math.random()-.5)*2.6,z=o.z+(Math.random()-.5)*2.6,c=s.cell(x,z);if(s.low[c]||s.ocp[c])continue;const v=-hyp(x-h.x,z-h.z)*.2+Math.random()*2+z*.06;if(v>bs){bs=v;b=[x,z]}}this.go=b||[h.x,h.z+4]}
        const seen=s.st==='play'&&s.ks.some(q=>s.sees(q,h,true)||hyp(q.x-h.x,q.z-h.z)<4);if(seen){return}I.run=s.st==='count';if(this.walk(s,I,h,this.go[0],this.go[1]))this.go=s.st==='count'?this.go:null;return}
    if(h.mode==='obj'){const d=s.ks.find(q=>q.st==='inspect'&&q.ins?.h===h),w=s.ks.find(q=>q.st==='swing'&&q.aim===h&&q.test);
        // what a player sees reaches his fingers late
        const lag=.42-.24*k;this.lg=this.lg||[];const eye=d?((d.looking||0)>.5?1:0):-1;this.lg.push([this.t,eye]);while(this.lg.length>1&&this.lg[1][0]<=this.t-lag)this.lg.shift();const seen=this.lg[0][1];
        if(w){const left=w.windT-w.t;if(!this.pr){this.pr=1;this.er=(Math.random()+Math.random()-1)*(.26-.18*k);this.go1=0}I.hold=left<.10+this.er+.02;return}this.pr=0;
        if(d){if(seen===1&&!this.hh&&h.breath>.1){this.hh=1;this.slip=Math.random()<(1-k)*.12?Math.random()*1.4+.4:9;this.ho=0}if(this.hh){this.ho+=1/60;if(seen===0||this.ho>this.slip||h.gasp>0){this.hh=0}}I.hold=!!this.hh;return}this.hh=0;
        const near=s.ks.some(q=>hyp(q.x-h.x,q.z-h.z)<6),sn=s.ks.some(q=>s.sees(q,h,true));if(!sn&&!near){this.w-=1/60;const p=s.pur.map(p=>[p,hyp(p.x-h.x,p.z-h.z)]).sort((a,b)=>a[1]-b[1])[0];if(p&&p[1]<11&&k>.3){this.go=[p[0].x,p[0].z];return}if(this.w<0&&h.tcd<=0){this.w=5+Math.random()*7;I.taunt=true}}return}
    if(h.mode==='bare'){let b=this.bt;if(!b||b.dead||this.bx<this.t){let bs=-1e9;b=null;for(const o of s.objs){if(o.dead||!s.can.has(o.k))continue;const d=hyp(o.x-h.x,o.z-h.z);if(d>20)continue;let v=-d*.3;for(const q of s.ks){const kd=hyp(q.x-o.x,q.z-o.z);v+=Math.min(12,kd)*.7;const a=Math.abs(wrap(Math.atan2(o.x-h.x,o.z-h.z)-Math.atan2(q.x-h.x,q.z-h.z)));if(a<1)v-=8;if(!s.los(q.x,q.z,o.x,o.z))v+=4}if(v>bs){bs=v;b=o}}this.bt=b;this.bx=this.t+1.6}if(b&&this.walk(s,I,h,b.x,b.z,KINDS[b.k].r+.9)){I.swap=true}}}
  // looks round the yard like a player: only what moves, blinks or giggles in the picture gives itself away
  seek(s,I){const k=s.kp,K=this.k;I.hit=false;if(s.st!=='play'){this.sus=null;return}const run=s.hs.filter(h=>h.mode==='bare'||h.mode==='pop').sort((a,b)=>hyp(a.x-k.x,a.z-k.z)-hyp(b.x-k.x,b.z-k.z))[0];
    if(run&&hyp(run.x-k.x,run.z-k.z)<14)this.sus=run;else{if(this.sus&&(this.sus.h?(this.sus.mode!=='obj'&&this.sus.mode!=='bare'&&this.sus.mode!=='pop'&&this.sus.mode!=='dive'):this.sus.dead))this.sus=null;
      for(const h of s.hs)if(h.mode==='obj'&&h!==this.sus&&s.eyesOn(h)){const d=hyp(h.x-k.x,h.z-k.z);if(d>17)continue;const clue=(h.spd>.25?2.2:0)+(h.eyes>.4?1.3:0)+(h.jig>.45?1:0)+(h.sayT>0?2.5:0);if(clue&&Math.random()<clue*(1-d/22)*(.25+K)*1.1/60)this.sus=h}}
    let g=this.sus;if(!g){this.zt=(this.zt||0)-1/60;if(!this.zn||this.zt<0||hyp(this.zn.x-k.x,this.zn.z-k.z)<3){const Z=s.L.zones;this.zi=((this.zi??-1)+1+(Math.random()*2|0))%Z.length;this.zn=Z[this.zi];this.zt=7;if(Math.random()<.3-.25*K){const o=s.objs.filter(o=>!o.dead&&hyp(o.x-k.x,o.z-k.z)<6);this.sus=o[Math.random()*o.length|0]||null}}this.walk(s,I,k,this.zn.x,this.zn.z,2);}
    else{const near=hyp(g.x-k.x,g.z-k.z);if(this.walk(s,I,k,g.x,g.z,1.35)||near<1.9){const d=near||1;I.x=(g.x-k.x)/d*.3;I.z=(g.z-k.z)/d*.3;if(k.tgt===g)I.hit=true}}
    if(!run&&s.horn<=0&&Math.random()<.02)I.move=true}
}
