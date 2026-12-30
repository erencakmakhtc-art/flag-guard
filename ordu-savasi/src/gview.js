// Chooses the giants' clips and blends them; keeps where hands and feet are, so things can be held and dust can rise from the right spot.
const cl=(x,a,b)=>x<a?a:x>b?b:x;
// act -> clip, whole body or only the upper half
export const GC={A:['gA'],B:['gB'],O:['gO',1],K:['gKick',1],T:['gStamp',1],slam:['mSlam',1],sweep:['mSweep',1],grab:['gGrab',1],throw:['gThrow',1],roar:['gRoar',1],stag:['gStag',1],land:['land',1],tackle:['gTackle']};
const LOOK={0:['b_giant','h_hero'],1:['b_heavy','h_horned'],2:['b_giant','h_cyclops'],3:['b_heavy','h_king'],4:['b_giant','h_horned'],5:['b_heavy','h_hero']};
export class GiantView{
  constructor(g){this.a=g;this.rows=new Map();this.free=[];this.reset()}
  reset(){this.rows.clear();this.free.length=0;for(let i=this.a.max-1;i>=0;i--)this.free.push(i)}
  st(u){let v=this.rows.get(u);if(!v){v={row:this.free.pop()??0,q:new Float32Array(64),hp:[0,0,0],tq:new Float32Array(64),thp:[0,0,0],ph:u.seed*3,mv:0,up:0,fresh:true,s:{},hand:[0,0,0],rh:[0,0,0],lhand:[0,0,0],lm:new Float32Array(12),fl:[0,0,0],fr:[0,0,0]};this.rows.set(u,v)}return v}
  drop(u){const v=this.rows.get(u);if(v){this.rows.delete(u);this.free.push(v.row)}}
  draw(L,al,dt,cam,hide){const A=this.a;for(const u of[...this.rows.keys()])if(u.st==='gone'||!L.includes(u))this.drop(u);A.begin(cam);for(const u of L){if(u.st==='gone')continue;const v=this.st(u),s=v.s;s.x=u.px+(u.x-u.px)*al;s.y=u.py+(u.y-u.py)*al;s.z=u.pz+(u.z-u.pz)*al;if(Math.hypot(u.x-u.px,u.z-u.pz)>12){s.x=u.x;s.y=u.y;s.z=u.z}s.y-=u.sink||0;s.scale=u.scale;s.team=u.team;s.seed=u.seed;s.flash=u.flash;s.tone=u.tone;s.hurt=cl(1-u.hp/u.mhp,0,1)*.8;s.rage=(u.rg||0)*.38;this.pose(u,v,s,dt);const l=LOOK[u.look];A.put([l[0],l[1],u.w&&'w_'+u.w],s,v.row,true)}A.end()}
  pose(u,v,s,dt){const A=this.a,P=A.pack,q=v.tq,hp=v.thp,C=k=>P.clip(k);s.q=v.q;s.hp=v.hp;s.yaw=u.yaw;s.tum=null;let rate=12;v.ph+=dt;hp[0]=hp[1]=hp[2]=0;
    if(u.st==='down'||u.st==='dead'){const f=u.dieV==='dieFront',c=C(f?'dieFront':'dieBack');if(u.st==='down'&&u.rise>0){const r=C(f?'gRiseF':'gRiseB');A.sample(r,cl(u.rise/u.riseT,0,1)*(r.dur-.001),q,hp,1,0,16)}else A.sample(c,Math.min(c.dur-.001,u.dead*.60),q,hp,1,0,16);rate=22}
    else if(u.leap){const f=u.leap;if(f.t<0)A.sample(C('land'),.02,q,hp,1,0,16);else A.sample(C('gLeap'),v.ph%1,q,hp,1,0,16);rate=11}
    else{const sp=u.spd/u.scale,m=cl(sp/.45,0,1);v.mv+=(m-v.mv)*Math.min(1,dt*7);const two=u.w==='maul'||u.w==='kaxe';A.sample(C(two?'idleM':'gIdle'),v.ph*(two?.7:1),q,hp,1,0,16);
      if(v.mv>.02){const a=Math.atan2(u.vx,u.vz)-u.yaw,f=Math.cos(a),r=Math.sin(a);const run=u.run&&f>.3,k=f>.40?(run?'run':'walk'):f<-.40?'back':r>0?'strL':'strR',c=C(k);A.sample(c,(u.gait%1)*c.dur,q,hp,v.mv,0,16);const up=two?'idleM':f>.40?(run?'gRun':'gWalk'):'gIdle',o=C(up);A.sample(o,up==='gRun'||up==='gWalk'?(u.gait%1)*o.dur:v.ph,q,null,v.mv,1,10)}
      v.up+=((u.guard>0?1:0)-v.up)*Math.min(1,dt*12);if(u.hold&&(!u.act||u.act.k!=='throw'))A.sample(C('gHold'),v.ph%1.6,q,null,1,1,10);if(v.up>.02&&!u.act)A.sample(C('gGuard'),v.ph%1.8,q,null,v.up,1,10);
      if(u.act){const a=u.act,g=GC[a.k];if(g){const c=C(g[0]),full=g[1],t=a.ct,w=cl(Math.min(u.at/(a.in||.12),(a.dur-u.at)/.22),0,1);A.sample(c,c.loop?t%c.dur:cl(t,0,c.dur-.001),q,full?hp:null,w,full?0:1,full?16:10);rate=26}}}
    const k=v.fresh?1:1-Math.exp(-dt*rate);v.fresh=false;const O=v.q;for(let b=0;b<64;b+=4){let x=q[b],y=q[b+1],z=q[b+2],w=q[b+3];if(k<1){const e=1-k,d=x*O[b]+y*O[b+1]+z*O[b+2]+w*O[b+3]<0?-k:k;x=O[b]*e+x*d;y=O[b+1]*e+y*d;z=O[b+2]*e+z*d;w=O[b+3]*e+w*d;const l=1/Math.sqrt(x*x+y*y+z*z+w*w);x*=l;y*=l;z*=l;w*=l}O[b]=x;O[b+1]=y;O[b+2]=z;O[b+3]=w}for(let i=0;i<3;i++)v.hp[i]+=(hp[i]-v.hp[i])*k;
    A.pose(s,v.row);const W=A.W,g=(b,x,y,z,o)=>{const t=b*12,J=A.J[b];o[0]=W[t+3]+W[t]*x+W[t+1]*y+W[t+2]*z;o[1]=W[t+7]+W[t+4]*x+W[t+5]*y+W[t+6]*z;o[2]=W[t+11]+W[t+8]*x+W[t+9]*y+W[t+10]*z};g(9,-.055,-.01,1.0,v.hand);g(9,-.055,-.01,.30,v.rh);g(6,.055,-.01,0,v.lhand);g(12,.0,-.05,.05,v.fl);g(15,0,-.05,.05,v.fr);v.lm.set(W.subarray(72,84));v.head=[s.hx,s.hy,s.hz]}
}
