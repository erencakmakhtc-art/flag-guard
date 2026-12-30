(()=>{var Cm=Object.defineProperty;var Im=(n,e)=>{for(var t in e)Cm(n,t,{get:e[t],enumerable:!0})};var kt={fish:{lv:1,k:.12,x:1,f:1.5,p:1,v:.45,r:.55,n:7,small:1,under:1},crate:{lv:1,k:.2,x:1.4,f:1.6,p:1,v:0,r:.8,n:3,small:1},barrel:{lv:1,k:.2,x:1.4,f:1.6,p:1,v:0,r:.75,n:3,small:1},duck:{lv:1,k:.25,x:1.8,f:2,p:2,v:.05,r:.9,n:2,small:1},buoy:{lv:2,k:.4,x:2,f:2.4,p:2,v:0,r:.9,n:1,small:1},chest:{lv:2,k:.5,x:1.6,f:1.5,p:14,v:0,r:.9,n:1,small:1},tuna:{lv:4,k:.25,x:1.1,f:1.8,p:1.2,v:.55,r:1.1,n:6,small:1,under:1},shark:{lv:7,k:.7,x:2.2,f:4,p:2,v:.6,r:1.9,n:2,under:1},whalefish:{lv:12,k:1.3,x:3,f:6,p:2.4,v:.5,r:4,n:1,under:1},rowboat:{lv:3,k:.9,x:3.4,f:5,p:3,v:.3,r:1.5,len:3.6,crew:1},jetski:{lv:4,k:.8,x:3.4,f:5,p:3,v:.75,r:1.3,len:2.8,crew:1},fisher:{lv:5,k:1.6,x:4,f:7,p:3.4,v:.35,r:2.4,len:6,crew:2},sail:{lv:7,k:1.7,x:4,f:7,p:3.6,v:.45,r:2.8,len:7,crew:2},yacht:{lv:9,k:2,x:4.4,f:8,p:5,v:.5,r:3.8,len:10,crew:3},tug:{lv:10,k:2.6,x:4.6,f:9,p:4,v:.35,r:3.8,len:9,crew:2},trawler:{lv:12,k:2.6,x:5,f:10,p:4.4,v:.35,r:5.4,len:15,crew:4},ferry:{lv:14,k:3.2,x:5.4,f:12,p:5,v:.35,r:7,len:21,crew:6},guard:{lv:5,k:1.8,x:4.2,f:7,p:4,v:.8,r:2.1,len:5.4,gun:"ball",hunt:1,crew:2},cutter:{lv:10,k:3,x:5,f:9,p:5,v:.62,r:4.2,len:12,gun:"ball2",hunt:1,crew:3},steamer:{lv:15,k:46,x:30,f:60,p:170,v:.3,r:11,len:34,gun:"boss1",boss:1,crew:10},raft:{lv:3,k:.8,x:3.2,f:5,p:3,v:.12,r:1.5,len:3,crew:1},longboat:{lv:4,k:1.1,x:3.6,f:6,p:3.2,v:.35,r:1.9,len:5,crew:3},sloop:{lv:6,k:1.7,x:4,f:7,p:3.8,v:.5,r:2.6,len:6.6,crew:2},merchant:{lv:10,k:2.6,x:4.8,f:9,p:6,v:.38,r:4.6,len:12,crew:4},manowar:{lv:14,k:3.6,x:5.6,f:12,p:6,v:.35,r:7,len:19,gun:"side",crew:6},brig:{lv:7,k:2.2,x:4.6,f:8,p:4.6,v:.62,r:3.3,len:8.6,gun:"ball2",hunt:1,crew:3},galleon:{lv:12,k:3.4,x:5.4,f:11,p:6,v:.5,r:5.8,len:15.5,gun:"side",hunt:1,crew:5},ghost:{lv:16,k:56,x:30,f:60,p:180,v:.38,r:12,len:36,gun:"boss2",boss:1,crew:0},kayak:{lv:3,k:.8,x:3.2,f:5,p:3,v:.4,r:1.4,len:3.8,crew:1},floe:{lv:4,k:1,x:3.4,f:5.5,p:3,v:.06,r:2,crew:0},igloo:{lv:6,k:1.5,x:4,f:7,p:4,v:.05,r:2.8,crew:1},crabber:{lv:6,k:1.7,x:4,f:7,p:3.6,v:.35,r:2.7,len:7,crew:2},research:{lv:9,k:2.3,x:4.6,f:9,p:5,v:.38,r:4,len:11,crew:3},coldcargo:{lv:12,k:2.8,x:5,f:10,p:5,v:.33,r:6,len:17,crew:4},icebreaker:{lv:14,k:3.6,x:5.6,f:12,p:6,v:.4,r:7,len:20,crew:5},whaler:{lv:7,k:2.3,x:4.6,f:8,p:5,v:.7,r:3.2,len:8.6,gun:"harpoon",hunt:1,crew:3},frostcutter:{lv:12,k:3.4,x:5.4,f:11,p:6,v:.55,r:5.2,len:14,gun:"ball3",hunt:1,crew:4},titanice:{lv:17,k:64,x:30,f:60,p:190,v:.34,r:13,len:40,gun:"boss3",boss:1,crew:10},taxi:{lv:3,k:.9,x:3.4,f:5,p:3.2,v:.55,r:1.6,len:4,crew:2},party:{lv:6,k:1.7,x:4.1,f:7.5,p:4.4,v:.3,r:2.8,len:7,crew:5},carferry:{lv:11,k:2.7,x:5,f:10,p:5.4,v:.35,r:5,len:14,crew:4},container:{lv:13,k:3.2,x:5.4,f:12,p:6.4,v:.32,r:7.2,len:22,crew:3},tanker:{lv:15,k:3.8,x:6,f:13,p:7,v:.28,r:8.4,len:27,crew:3},police:{lv:5,k:1.9,x:4.4,f:7,p:4.6,v:.88,r:2.1,len:5.6,gun:"ball2",hunt:1,crew:2},heli:{lv:9,k:1.6,x:5,f:9,p:7,v:.8,r:2.6,gun:"bomb",hunt:1,air:1,crew:1},swat:{lv:12,k:3.4,x:5.4,f:11,p:6.6,v:.6,r:5,len:14,gun:"laser",hunt:1,crew:4},cruise:{lv:18,k:74,x:30,f:60,p:200,v:.32,r:15,len:48,gun:"boss4",boss:1,crew:16},mine:{lv:9,k:.3,x:2.4,f:3,p:4,v:0,r:1.3,mine:1,small:1},dinghy:{lv:3,k:.9,x:3.4,f:5,p:3.2,v:.6,r:1.5,len:3.8,crew:2},landing:{lv:6,k:1.8,x:4.2,f:7.5,p:4.2,v:.35,r:2.7,len:7,crew:4},supply:{lv:11,k:2.8,x:5,f:10,p:5.6,v:.35,r:5,len:14,crew:4},hospital:{lv:13,k:3,x:5.4,f:12,p:6,v:.35,r:6.6,len:19,crew:4},torpboat:{lv:6,k:2,x:4.6,f:8,p:5,v:.88,r:2.4,len:6.6,gun:"torp",hunt:1,crew:2},sub:{lv:10,k:3,x:5.2,f:10,p:6.4,v:.5,r:4.4,len:12,gun:"torp2",hunt:1,crew:2},gunship:{lv:10,k:1.8,x:5.2,f:9,p:7.4,v:.85,r:2.8,gun:"bomb2",hunt:1,air:1,crew:1},destroyer:{lv:14,k:4,x:6,f:13,p:7.6,v:.5,r:7,len:21,gun:"laser3",hunt:1,crew:6},carrier:{lv:19,k:88,x:30,f:60,p:230,v:.28,r:18,len:58,gun:"boss5",boss:1,crew:12},parasol:{lv:2,k:.3,x:1.8,f:2.2,p:2,v:0,r:.9,land:1,small:1},palm:{lv:4,k:.7,x:2.4,f:3,p:2,v:0,r:1.1,land:1},pine:{lv:4,k:.7,x:2.4,f:3,p:2,v:0,r:1.1,land:1},rock:{lv:6,k:1,x:2.4,f:1,p:2,v:0,r:1.4,land:1},hut:{lv:7,k:1.5,x:4,f:7,p:4,v:0,r:2,land:1,crew:2},house:{lv:9,k:2,x:4.4,f:8,p:5,v:0,r:2.4,land:1,crew:3},tall:{lv:10,k:2.2,x:4.8,f:9,p:6,v:0,r:2.3,land:1,crew:4},tower:{lv:9,k:2.2,x:4.6,f:8,p:6,v:0,r:2,land:1,gun:"ball2",crew:1},crane:{lv:12,k:2.6,x:5,f:9,p:6,v:0,r:2.8,land:1},lighthouse:{lv:12,k:2.8,x:5.4,f:12,p:9,v:0,r:2.6,land:1,crew:1},bunker:{lv:12,k:3,x:5.4,f:10,p:8,v:0,r:2.6,land:1,gun:"ball3",crew:2},wheel:{lv:15,k:3.6,x:6,f:13,p:12,v:0,r:5,land:1,crew:6}};for(let n in kt)kt[n].id=n,kt[n].k*=1;var Ni=[{id:"bay",boss:"steamer",bossLv:14,tough:1,dmg:1,pay:1,dr:1,food:{fish:5,tuna:3,shark:2,whalefish:2,crate:3,barrel:2,duck:2,buoy:2,rowboat:4,jetski:3,fisher:4,sail:4,yacht:3,tug:3,trawler:3,ferry:3},hunt:["guard","cutter"],land:{parasol:5,palm:7,hut:3,house:2,rock:2,lighthouse:1},isl:"sand",sky:12577535,fog:11461874,deep:890811,mid:2410191,shal:8382674,sun:16774102,amb:10473704,gnd:4161420,si:1.15,sd:[.45,.8,.35],foam:16777215},{id:"pirate",boss:"ghost",bossLv:15,tough:1.45,dmg:1.3,pay:2.2,dr:1.06,food:{fish:5,tuna:3,shark:3,whalefish:2,barrel:4,crate:2,chest:2.2,raft:4,longboat:4,sloop:4,merchant:4,manowar:3},hunt:["brig","galleon"],land:{palm:6,rock:3,hut:4,tower:2,house:1},isl:"jungle",sky:16752234,fog:16164226,deep:806022,mid:1542054,shal:8378048,sun:16763024,amb:12622536,gnd:5917320,si:1.2,sd:[-.6,.5,.3],foam:16772829},{id:"north",boss:"titanice",bossLv:16,tough:2.1,dmg:1.6,pay:4.2,dr:1.14,food:{fish:5,tuna:3,shark:2,whalefish:3,crate:2,barrel:2,floe:4,kayak:3,igloo:3,crabber:4,research:4,coldcargo:3,icebreaker:3},hunt:["whaler","frostcutter"],land:{pine:8,rock:3,hut:3,lighthouse:1},isl:"snow",sky:13624310,fog:12901616,deep:2257574,mid:5222607,shal:13891578,sun:16777215,amb:11849194,gnd:7114672,si:1.05,sd:[.3,.6,-.5],foam:16777215},{id:"neon",boss:"cruise",bossLv:17,tough:2.9,dmg:1.95,pay:7.5,dr:1.23,food:{fish:5,tuna:3,shark:2,whalefish:1,crate:3,duck:2,buoy:3,taxi:4,jetski:3,party:4,yacht:3,carferry:3,container:4,tanker:3},hunt:["police","heli","swat"],land:{palm:3,tall:7,house:2,crane:3,wheel:1,lighthouse:1},isl:"city",night:1,sky:3811960,fog:4403354,deep:1513579,mid:2312120,shal:6257648,sun:10466559,amb:8019920,gnd:12602010,si:.95,sd:[-.4,.75,-.35],foam:11071743},{id:"iron",boss:"carrier",bossLv:18,tough:3.9,dmg:2.3,pay:10,dr:1.33,food:{fish:5,tuna:3,shark:3,whalefish:2,crate:4,barrel:3,mine:3,dinghy:4,landing:4,supply:4,hospital:3,tanker:2},hunt:["torpboat","gunship","sub","destroyer"],land:{rock:3,house:2,tower:2,bunker:4,crane:2,pine:2},isl:"rock",sky:9413542,fog:8361368,deep:1856867,mid:3638922,shal:9420968,sun:16771520,amb:9348780,gnd:4151902,si:1,sd:[.5,.55,.4],foam:15267056}],es={str:{max:25,c:30,g:1.55},belly:{max:18,c:25,g:1.55},reach:{max:14,c:40,g:1.7},speed:{max:10,c:35,g:1.65},skin:{max:18,c:45,g:1.6},greed:{max:18,c:60,g:1.65},lung:{max:8,c:50,g:1.75},start:{max:6,c:120,g:2.6},arm:{max:2,c:600,g:9},luck:{max:5,c:150,g:2.4}},To=(n,e)=>Math.round(es[n].c*Math.pow(es[n].g,e)/5)*5,gr={arm:4,reach:5,grip:5,fins:4,belly:4,ink:3,shock:4,whirl:3,slam:4,baby:3,gold:4,frenzy:3,throwb:3},ai=[{id:"coral",a:16734780,b:13115455,u:16767400,s:16756810,e:16769354},{id:"grape",a:10771711,b:5907128,u:16173311,s:6287615,e:10354522,need:["lv",10]},{id:"moss",a:7327562,b:2062922,u:15925184,s:16187238,e:16756782,need:["boss",1]},{id:"bone",a:16051416,b:10129286,u:16777215,s:7012296,e:4063152,need:["boss",2]},{id:"frost",a:9430271,b:2781142,u:16777215,s:16777215,e:12580095,need:["boss",3]},{id:"neon",a:2825054,b:1182256,u:16732120,s:3536383,e:16732120,need:["boss",4]},{id:"magma",a:3810080,b:1444878,u:16742943,s:16757279,e:16734751,need:["boss",5]},{id:"gold",a:16764735,b:12614160,u:16774856,s:16777215,e:16727898,need:["eat",5e3]}],Pm=1.3,Eo=n=>Math.pow(1.115,n-1),Xn=n=>Math.pow(Pm,n-1),ca=n=>9.5*Xn(n)*(1+n*.34),ha=n=>8.6*Math.pow(Eo(n),.72);var Hs=330,Dn=Math.PI*2,{sin:_n,cos:Ln,hypot:Mt,atan2:tn,max:un,min:Tn,abs:rh,random:Yt,sqrt:ah,exp:ts,floor:oh,ceil:Af,PI:xr}=Math,Nn=(n,e)=>n+Yt()*(e-n),ua=n=>(n=(n+xr)%Dn,(n<0?n+Dn:n)-xr),Rf=(n,e)=>{let t=0;for(let s in n)e(kt[s])&&(t+=n[s]*e(kt[s]));if(!t)return null;let i=Yt()*t;for(let s in n){let r=e(kt[s]);if(r&&(i-=n[s]*r,i<=0))return kt[s]}return null},fa=class{constructor(e,t,i,s={}){this.R=Ni[e],this.reg=e,this.on=i,this.opt=s,this.meta=t,this.stars=s.stars||0;let r=o=>t[o]||0;this.mu={};for(let o in gr)this.mu[o]=0;this.base={str:1+r("str")*.09,belly:100+r("belly")*10,reach:1+r("reach")*.035,speed:1+r("speed")*.035,skin:1/(1+r("skin")*.09),greed:1+r("greed")*.12,lung:2.6+r("lung")*.32,arms:6+r("arm"),luck:r("luck")};let a=1+r("start");this.k={x:0,z:0,vx:0,vz:0,h:xr/2,L:a,s:Eo(a),xp:0,food:this.base.belly,air:1,dive:0,dv:0,charge:0,cd:0,hurt:0,chew:0,zap:0,fren:0,look:null},this.arms=[],this.ents=[],this.shots=[],this.isl=[],this.babies=[],this.ink=[],this.t=0,this.pearls=0,this.eaten=0,this.log={},this.combo=0,this.ct=0,this.best=0,this.spT=0,this.huT=14,this.over=0,this.boss=null,this.bossDone=0,this.breach=0,this.maxB=0,this.picks=0,this.owed=[],this.first=!!s.first,this.tough=this.R.tough*(1+.5*this.stars),this.dmg=this.R.dmg*(1+.3*this.stars),this.pay=this.R.pay*(1+.6*this.stars),this.mods(),this.islands();for(let o=0;o<60;o++)this.spawn(1);if(this.first)for(let o=0;o<9;o++)this.add(o%3?kt.crate:kt.duck,Ln(-xr/2+(o%3-1)*.35)*(6+o*1.7),_n(-xr/2+(o%3-1)*.35)*(6+o*1.7),Yt()*6)}mods(){let e=this.base,t=this.mu;for(this.maxFood=e.belly*(1+.22*t.belly),this.reachK=e.reach*(1+.15*t.reach),this.str=e.str*(1+.3*t.grip),this.spd=e.speed*(1+.11*t.fins),this.greed=e.greed*(1+.22*t.gold);this.arms.length<e.arms+t.arm;)this.arms.push({e:null,st:0,t:0,i:this.arms.length});for(;this.babies.length<t.baby;)this.babies.push({x:this.k.x,z:this.k.z,h:0,e:null,t:0,cd:0})}get reach(){return 5.6*this.k.s*this.reachK}get view(){return 15*this.k.s}islands(){for(let t=0,i=0;t<15&&i<900;i++){let s=Nn(9,25),r=Yt()*Dn,a=ah(Yt())*(Hs-50),o=Ln(r)*a,l=_n(r)*a;if(a<46+s||this.isl.some(u=>Mt(u.x-o,u.z-l)<u.r+s+26))continue;t++;let c={x:o,z:l,r:s,seed:Yt()*99};this.isl.push(c);let h=oh(s*.75),m=s>15,p=0;for(let u=0;u<h;u++){let d=Rf(this.R.land,_=>_.lv>11?m&&p<2?1:0:1);if(d){d.lv>11&&p++;for(let _=0;_<12;_++){let g=Yt()*Dn,f=ah(Yt())*(s*.8-d.r*.5),v=o+Ln(g)*f,b=l+_n(g)*f;if(this.ents.some(E=>E.isl===c&&Mt(E.x-v,E.z-b)<E.r*.8+d.r*.9))continue;let S=this.add(d,v,b,Yt()*Dn);S.isl=c,S.gy=1.5*(1-(f/s)**2)+.1;break}}}}}add(e,t,i,s){let r={t:e,x:t,z:i,h:s,y:0,gy:0,v:0,r:e.r,lv:e.lv,hp:0,held:0,st:0,stun:0,cd:Nn(1,3),wt:0,th:s,seed:Yt()*100,tilt:0,pull:0,fl:0,fa:0,dead:0,isl:null};return r.max=r.hp=e.k*Xn(e.lv)*(e.small||e.under?1+(this.tough-1)*.3:this.tough)*(e.boss?1+this.stars*.3:1),e.air&&(r.y=5),e.under&&(r.y=-.55*ah(e.r)),this.ents.push(r),r}clear(e,t,i){if(Mt(e,t)>Hs-i)return!1;for(let s of this.isl)if(Mt(s.x-e,s.z-t)<s.r+i+1.5)return!1;return!0}spawn(e){let t=this.k,i=t.L,s=this.view,r=0;for(let h of this.ents)!h.isl&&!h.t.hunt&&!h.t.boss&&r++;if(r>92)return;let a=Rf(this.R.food,h=>h.lv>i+4?0:h.lv>i?.55:h.small&&h.lv<i-3?.12:h.lv<i-6?.1:h.lv>=i-2?1.6:1);if(!a)return;let o=a.n?Af(Nn(.5,1)*a.n):1,l=tn(t.vz,t.vx),c=Mt(t.vx,t.vz)>1;for(let h=0;h<8;h++){let m=c&&Yt()<.6&&!e?l+Nn(-1,1):Yt()*Dn,p=e?Nn(.35,2.6)*s:Nn(1.5,2.4)*s,u=t.x+Ln(m)*p,d=t.z+_n(m)*p;if(!this.clear(u,d,a.r+(a.n>1?2.5*a.r:0))||e&&a.lv>2&&p<s*.55)continue;let _=Yt()*Dn;for(let g=0;g<o;g++)this.add(a,u+Nn(-1,1)*a.r*o*.55,d+Nn(-1,1)*a.r*o*.55,a.v?_+Nn(-.2,.2):Yt()*Dn);return}}hunter(){let e=this.k,t=e.L,i=Yt()*Dn,s=this.R.hunt.map(a=>kt[a]).filter(a=>a.lv<=t+3);if(!s.length)return;let r=s[oh(Yt()**.6*s.length)];for(let a=0;a<10;a++){let o=this.view*2,l=e.x+Ln(i+a)*o,c=e.z+_n(i+a)*o;if(r.air||this.clear(l,c,r.r)){let h=this.add(r,l,c,tn(e.z-c,e.x-l));this.on("hunter",h);return}}}bossIn(){let e=this.k,t=kt[this.R.boss];for(let i=0;i<40;i++){let s=Yt()*Dn,r=this.view*1.7,a=e.x+Ln(s)*r,o=e.z+_n(s)*r;if(this.clear(a,o,t.r)){this.boss=this.add(t,a,o,tn(e.z-o,e.x-a)),this.boss.ph=0,this.on("boss",this.boss);return}}this.bossT=1}take(e){this.mu[e]++,this.mods(),e==="belly"&&(this.k.food=Tn(this.maxFood,this.k.food+this.maxFood*.4))}cards(e){let t=Object.keys(gr).filter(s=>this.mu[s]<gr[s]),i=[];for(;i.length<e&&t.length;)i.push(t.splice(oh(Yt()*t.length),1)[0]);return i}hurt(e,t,i){let s=this.k;this.over||s.inv>0||(e*=this.dmg*this.base.skin*(this.first?.55:1),s.food-=e,s.hurt=.35,s.inv=.25,this.on("hurt",e,t,i),this.mu.ink&&!(this.inkT>0)&&this.puff())}puff(){this.inkT=4,this.ink.push({x:this.k.x,z:this.k.z,r:this.reach*(.8+.25*this.mu.ink),t:2.5+this.mu.ink}),this.on("ink",this.k.x,this.k.z)}shoot(e,t,i){this.shots.push(Object.assign({kind:t,x:e.x,z:e.z,y:1,t:0,e},i))}ball(e,t=0,i=1.25,s=1.5,r=8){let a=this.k,o=Nn(0,.75),l=Yt()*Dn,c=t*a.s,h=a.x+a.vx*i*o+Ln(l)*c,m=a.z+a.vz*i*o+_n(l)*c;this.shoot(e,"ball",{x0:e.x,z0:e.z,y0:e.gy+e.r*.7,tx:h,tz:m,T:i,r:s*a.s,d:r}),this.on("fire",e)}fire(e,t,i){let s=e.t.gun,r=this.k;if(e.cd-=i,e.cd>0)return;if(!e.t.boss&&this.shots.length>7+this.reg){e.cd=.5;return}let a=this.view*1.15;if(t>a||r.dv>.5&&s!=="torp"&&s!=="torp2"){e.cd=.4;return}for(let l of this.ink)if(Mt(l.x-e.x,l.z-e.z)<l.r+e.r){e.cd=.8,this.on("miss",e);return}let o=this;switch(s){case"ball":o.ball(e,.4),e.cd=3.2;break;case"ball2":o.ball(e,.8),Ao(o,.28,()=>e.dead||o.ball(e,2)),e.cd=3.4;break;case"ball3":for(let l=0;l<3;l++)Ao(o,l*.2,()=>e.dead||o.ball(e,1+l,1.2,1.5,9));e.cd=3.6;break;case"side":for(let l=0;l<4;l++)Ao(o,l*.09,()=>e.dead||o.ball(e,2.6,1.35,1.4,8));e.cd=3.8;break;case"harpoon":{let l=tn(r.z-e.z+r.vz*.3,r.x-e.x+r.vx*.3);o.shoot(e,"harp",{vx:Ln(l)*26*r.s**.7,vz:_n(l)*26*r.s**.7,L:1.5,d:11}),o.on("fire",e),e.cd=3.2;break}case"bomb":case"bomb2":o.shoot(e,"ball",{x0:e.x,z0:e.z,y0:e.y,tx:e.x+Nn(-1,1)*r.s,tz:e.z+Nn(-1,1)*r.s,T:.9,r:2*r.s,d:10,bomb:1}),e.cd=s==="bomb"?1.7:1.15,t>o.reach*1.1?(e.cd=.15,o.shots.pop()):o.on("drop",e);break;case"torp":case"torp2":for(let l=0;l<(s==="torp"?1:2);l++){let c=tn(r.z-e.z,r.x-e.x)+(s==="torp"?0:l*.6-.3);o.shoot(e,"torp",{h:c,v:11*r.s**.72,L:4.2,d:11})}o.on("torp",e),e.cd=4.2;break;case"laser":case"laser3":{let l=tn(r.z-e.z+r.vz*.8,r.x-e.x+r.vx*.8);for(let c=0;c<(s==="laser"?1:3);c++)o.shoot(e,"laser",{h:l+(s==="laser"?0:(c-1)*.28),T:1.05,L:1.35,len:o.view*1.8,w:.55*r.s,d:13});o.on("aim",e),e.cd=4.6;break}default:o.bossFire(e,+s.slice(4))}}bossFire(e,t){let i=this,s=this.k,r=1-e.hp/e.max,a=(e.seq=(e.seq||0)+1)%3,o=(l,c,h)=>{let m=Yt()*Dn;for(let p=0;p<l;p++){let u=m+p/l*Dn;i.shoot(e,"ball",{x0:e.x,z0:e.z,y0:e.r*.5,tx:s.x+Ln(u)*c*s.s,tz:s.z+_n(u)*c*s.s,T:1.35,r:1.5*s.s,d:h})}i.ball(e,0,1.35,1.6,h),i.on("fire",e)};if(a===0)o(4+(t>2),4.8,8),e.cd=2.6-r*.7;else if(t===3&&a===1){for(let l=-1;l<=1;l++){let c=tn(s.z-e.z,s.x-e.x)+l*.22;i.shoot(e,"harp",{vx:Ln(c)*24*s.s**.7,vz:_n(c)*24*s.s**.7,L:1.9,d:10})}i.on("fire",e),e.cd=2.4}else if(t>=4&&a===1){let l=tn(s.z-e.z,s.x-e.x);for(let c=-1;c<=1;c++)i.shoot(e,"laser",{h:l+c*.3,T:1.1,L:1.45,len:i.view*2,w:.6*s.s,d:12});i.on("aim",e),e.cd=2.6}else if(t===5){for(let l=0;l<3;l++)i.shoot(e,"torp",{h:tn(s.z-e.z,s.x-e.x)+(l-1)*.5,v:11*s.s**.72,L:4.5,d:10});i.on("torp",e),e.cd=2.4}else{for(let l=0;l<3+t;l++)Ao(i,l*.16,()=>e.dead||i.ball(e,1.2,1.2,1.4,8));e.cd=2.8-r*.6}}step(e,t){if(this.over===2)return;this.t+=e;let i=this.k,s=i.L;if(this.tm){for(let g=this.tm.length;g--;)if((this.tm[g].t-=e)<=0){let f=this.tm[g].f;this.tm.splice(g,1),f()}}let r=Eo(s);i.s+=(r-i.s)*(1-ts(-e*5)),i.inv=un(0,(i.inv||0)-e),i.hurt=un(0,i.hurt-e),i.fren=un(0,i.fren-e),i.chew=un(0,i.chew-e),this.inkT=un(0,(this.inkT||0)-e);let a=t.x,o=t.z,l=Mt(a,o);l>1&&(a/=l,o/=l,l=1);let c=this.arms.reduce((g,f)=>g+(f.st===2&&f.e.lv>=s-1&&!f.e.t.small?1:0),0),h=ha(s)*this.spd*(i.dv>.5?1.6:1)*(i.fren?1.35:1)*(c?.72:1)*(this.over?0:1),m=1-ts(-e*6);i.vx+=(a*h-i.vx)*m,i.vz+=(o*h-i.vz)*m,i.x+=i.vx*e,i.z+=i.vz*e,l>.1&&(i.h+=ua(tn(o,a)-i.h)*(1-ts(-e*7)));let p=1.15*i.s;for(let g of this.isl){let f=i.x-g.x,v=i.z-g.z,b=Mt(f,v),S=g.r+p*.8;b<S&&(i.x=g.x+f/b*S,i.z=g.z+v/b*S)}{let g=Mt(i.x,i.z),f=Hs-6;g>f&&(i.x*=f/g,i.z*=f/g)}if(i.dive)i.air-=e/this.base.lung,i.charge=Tn(1,i.charge+e/.9),(!t.dive&&i.charge>.25||i.air<=0||this.over)&&this.surface();else{if(i.air=Tn(1,i.air+e/3.4),i.cd=un(0,i.cd-e),t.dive&&!i.lock&&i.air>.22&&i.cd<=0&&!this.over){i.dive=1,i.charge=0;for(let g of this.arms)this.drop(g);this.on("dive"),this.mu.ink>1&&!(this.inkT>0)&&this.puff()}t.dive||(i.lock=0)}if(i.dv+=((i.dive?1:0)-i.dv)*(1-ts(-e*(i.dive?11:16))),this.opt.idle)i.food=this.maxFood;else if(this.first&&!this.go)l>.1&&(this.go=1),this.t=0,this.huT=14;else if(this.over){if((this.ot+=e)>1.7){this.over=2,this.on("end");return}}else{let g=((this.first&&this.t<25?1.2:3.1)+Tn(12,this.t/60*3))*this.R.dr;if(i.food-=g*e*(this.boss&&!this.boss.dead?.55:1),i.food<=0){i.food=0,this.over=1,this.ot=0;for(let f of this.arms)this.drop(f);this.on("dead")}}let u=this.view;for(this.spT-=e;this.spT<=0;this.spT+=.1)this.spawn();if(!this.opt.idle&&!this.boss&&(this.huT-=e)<=0){let g=0;for(let f of this.ents)f.t.hunt&&g++;g<Tn(7,1+this.t/42+this.reg*.5)&&this.hunter(),this.huT=un(2.6,9-this.t/40-this.reg*.6)}if(s>=this.R.bossLv&&!this.boss&&this.bossIn(),this.combo&&(this.ct-=e)<=0&&(this.combo=0),this.mu.shock&&!i.dive&&(i.zap-=e)<=0){let g=this.mu.shock+1,f=this.ents.filter(v=>!v.dead&&v.st<2&&!v.t.small&&Mt(v.x-i.x,v.z-i.z)<this.reach*1.25+v.r).sort((v,b)=>Mt(v.x-i.x,v.z-i.z)-Mt(b.x-i.x,b.z-i.z)).slice(0,g);if(f.length){for(let v of f)this.bite(v,.7*Xn(s)*this.str),v.stun=un(v.stun,.7);this.on("zap",f),i.zap=2.6}else i.zap=.3}for(let g=this.ink.length;g--;)(this.ink[g].t-=e)<=0&&this.ink.splice(g,1);let d=this.reach,_=this.mu.whirl?d*(1.15+.25*this.mu.whirl):0;for(let g=this.ents.length;g--;){let f=this.ents[g],v=f.t;if(f.dead){this.ents.splice(g,1);continue}let b=i.x-f.x,S=i.z-f.z,E=Mt(b,S);if(f.d=E,f.fl=un(0,f.fl-e*4),f.stun=un(0,f.stun-e),f.st===2){f.gt+=e/f.gT,f.gt>=1&&this.eat(f);continue}if(!f.isl&&!v.boss&&!f.held&&E>u*(v.hunt?3.6:2.7)){f.dead=1;continue}if(f.kx&&(f.x+=f.kx*e,f.z+=f.kz*e,f.kx*=ts(-e*3),f.kz*=ts(-e*3)),v.land){v.gun&&f.lv<s+5&&this.fire(f,E,e);continue}if(v.mine&&E<p*.95+v.r&&i.dv<.5&&s<v.lv){f.dead=1,this.on("boom",f.x,f.z,2.4*i.s),this.hurt(14,f.x,f.z);continue}if(_&&v.small&&E<_&&i.dv<.5&&f.lv<=s){let C=(1-E/_)*16*i.s*e;f.x+=b/E*C-S/E*C*.6,f.z+=S/E*C+b/E*C*.6}let T=v.v*ha(v.lv),x=f.th,y=i.dv<.5&&E<u*1.5;if(v.boss){f.held?T*=.2:E>u*.8?x=tn(S,b):x=tn(S,b)+1.35,T*=1.15;let C=f.hp/f.max<.34?2:f.hp/f.max<.67?1:0;if(C>f.ph){f.ph=C;for(let L of this.arms)L.e===f&&this.drop(L,.9);let A=26*i.s;i.vx=-(-b/E)*A,i.vz=S/E*A,this.on("phase",f);for(let L=0;L<=C;L++)this.hunter();f.cd=1.2}this.fire(f,E,e)}else if(v.hunt){if(y){let C=v.air?.1:.62;x=E>u*C?tn(S,b):tn(S,b)+(f.seed>50?1.7:-1.7),v.air&&(T*=.85)}else(f.wt-=e)<0&&(f.wt=Nn(2,4),x=Yt()*Dn);f.stun||this.fire(f,E,e)}else T&&(y&&f.lv<=s&&E<d*1.7?(x=tn(-S,-b)+_n(this.t*2+f.seed)*.35,T*=1.35):(f.wt-=e)<0&&(f.wt=Nn(3,7),x=f.h+Nn(-.8,.8),Mt(f.x,f.z)>Hs*.8&&(x=tn(-f.z,-f.x))),v.gun&&!f.stun&&this.fire(f,E,e));if(f.th=x,f.stun&&(T=0),f.held&&(T*=.25),T){if(!v.air)for(let A of this.isl){let L=f.x-A.x,U=f.z-A.z,P=Mt(L,U),F=A.r+f.r+3;P<F&&(x=tn(U,L)+(ua(f.h-tn(U,L))>0?.9:-.9),P<A.r+f.r*.6&&(f.x+=L/P*e*8,f.z+=U/P*e*8))}let C=(v.small||v.under||v.air?3:v.boss?.5:1.4)*e;f.h+=un(-C,Tn(C,ua(x-f.h))),f.v+=(T-f.v)*(1-ts(-e*1.6))}else f.v*=ts(-e*2);if(f.x+=Ln(f.h)*f.v*e,f.z+=_n(f.h)*f.v*e,v.air&&(f.y+=(5+2.2*i.s-f.y)*e),f.held&&E>p+f.r*(v.boss?.95:.75)){let C=Tn(1,f.held*Xn(s)/Xn(f.lv)/v.k*.9)*7*i.s*e/(v.boss?3:1);f.x+=b/E*C,f.z+=S/E*C}if(v.len&&!f.held)for(let C=g-1;C>=0;C--){let A=this.ents[C];if(!A.t.len||A.dead||A.st===2)continue;let L=f.x-A.x,U=f.z-A.z,P=(f.r+A.r)*1.05;if(rh(L)>P||rh(U)>P)continue;let F=Mt(L,U)||1;if(F<P){let V=(P-F)/F*Tn(1,e*3),X=f.r/(f.r+A.r);f.x+=L*V*(1-X),f.z+=U*V*(1-X),A.held||(A.x-=L*V*X,A.z-=U*V*X)}}if(!f.held&&!v.air&&!v.under&&E<p+f.r*.6&&i.dv<.5){let C=p+f.r*.6-E;f.x-=b/E*C,f.z-=S/E*C}}this.grab(e),this.fly(e),this.babe(e)}drop(e,t=.12){e.e&&e.e.held--,e.e=null,e.st=0,e.t=0,e.cd=t}grab(e){let t=this.k,i=t.L,s=this.reach,r=Xn(i)*this.str*(t.fren?1.6:1);if(!(this.over||this.opt.idle))for(let a of this.arms){a.cd=(a.cd||0)-e;let o=a.e;if(o){if(o.dead||o.st===2||Mt(o.x-t.x,o.z-t.z)-o.r*.7>s*1.3){this.drop(a);continue}a.t+=e,a.st===1&&a.t>.17&&(a.st=2,a.t=0,this.on("latch",o)),a.st===2&&this.bite(o,r*e);continue}if(t.dv>.4||a.cd>0)continue;let l=null,c=1e9;for(let h of this.ents){if(h.dead||h.st===2||h.lv>i)continue;let m=h.x-t.x,p=h.z-t.z,u=Mt(m,p)-h.r*.7;if(u>s*(h.t.air?.85:1))continue;let d=h.t.small?1:Af(Tn(this.arms.length,h.hp/r/.55));if(h.held>=d)continue;let _=u-(h.t.small?0:h.lv*.25*t.s)-(h.t.hunt?2*t.s:0)+(h.held?-t.s:0);_<c&&(c=_,l=h)}l?(a.e=l,a.st=1,a.t=0,l.held++):a.cd=.06}}bite(e,t){e.st===2||e.dead||(e.hp-=t,e.pull=1,e.hp<=0&&this.gulp(e))}gulp(e){e.st=2,e.gt=0,e.gT=e.t.boss?1.1:e.t.small?.24:.3+Tn(.25,e.r*.03),e.sx=e.x,e.sz=e.z,e.sy=e.y+e.gy;for(let t of this.arms)t.e===e&&(t.e=null,t.st=3,t.t=0,t.cd=e.t.small?.1:.2,e.held--);e.held=0,this.on("crack",e)}eat(e){let t=this.k,i=e.t;e.dead=1,this.eaten++,this.log[i.id]=(this.log[i.id]||0)+1,t.chew=.22,this.combo++,this.ct=1.7+this.base.luck*.05,this.best=un(this.best,this.combo);let s=.24*i.p*Math.pow(1.14,i.lv-1)*this.pay*this.greed*(1+Tn(1,this.combo*.015));if(this.pearls+=s,t.food=Tn(this.maxFood,t.food+i.f*Math.pow(1.16,un(-9,i.lv-t.L))*.8),t.xp+=i.x*Xn(i.lv)*(this.first&&t.L<4?1.7:1),this.mu.frenzy&&this.combo%12===0&&(t.fren=2.5+this.mu.frenzy,this.on("frenzy")),this.on("eat",e,s),i.boss){this.bossDone=1,this.over=1,this.ot=-1.6,this.on("win",e);return}for(;t.xp>=ca(t.L)&&t.L<24;)t.xp-=ca(t.L),t.L++,t.food=Tn(this.maxFood,t.food+this.maxFood*.12),this.on("level",t.L),t.L%2===(this.first?1:0)&&(this.picks++,this.on("pick"))}surface(){let e=this.k;e.dive=0,e.cd=.35,e.lock=1;let t=e.charge,i=1+.28*this.mu.slam,s=this.reach*(.55+.4*t)*(1+.1*this.mu.slam),r=0;if(!this.over)for(let a of this.ents){if(a.dead||a.st===2||a.t.air)continue;let o=a.x-e.x,l=a.z-e.z,c=Mt(o,l)||1;if(!(c-a.r*.6>s)){if(a.lv<=e.L&&(this.bite(a,(.9+1.5*t)*Xn(e.L)*this.str*i*(1-.4*c/(s+a.r))),a.st===2&&r++),!a.isl&&a.st!==2&&!a.t.boss){let h=13*e.s*(1-c/(s+a.r))/(1+un(0,a.lv-e.L));a.kx=o/c*h,a.kz=l/c*h}a.stun=un(a.stun,1.3+t),a.fl=1}}this.maxB=un(this.maxB,r),this.on("breach",t,s,r)}fly(e){let t=this.k,i=1.05*t.s;for(let s=this.shots.length;s--;){let r=this.shots[s];r.t+=e;let a=0;if(r.kind==="ball"){let o=Tn(1,r.t/r.T);if(r.x=r.x0+(r.tx-r.x0)*o,r.z=r.z0+(r.tz-r.z0)*o,r.y=r.y0*(1-o)+(r.bomb?0:_n(o*xr)*5.5*t.s**.8),o>=1){a=1;let l=Mt(r.tx-t.x,r.tz-t.z),c=l<r.r*.8+i*.55&&(t.dv<.5||r.bomb);if(r.back){let h=r.to;this.on("boom",r.x,r.z,r.r),!h.dead&&h.st<2&&(h.lv<=t.L?this.bite(h,1.6*Xn(t.L)*this.str):h.stun=2.5,h.fl=1)}else c&&this.mu.throwb&&!r.bomb&&Yt()<.22*this.mu.throwb&&r.e&&!r.e.dead?(this.shots.push({kind:"ball",x0:t.x,z0:t.z,y0:2*t.s,tx:r.e.x,tz:r.e.z,T:.7,t:0,r:r.r,back:1,to:r.e,x:t.x,z:t.z,y:2}),this.on("back")):(this.on("splash",r.tx,r.tz,r.r,c),c&&this.hurt(r.d,r.tx,r.tz))}}else if(r.kind==="harp")r.x+=r.vx*e,r.z+=r.vz*e,r.t>r.L?a=1:t.dv<.5&&Mt(r.x-t.x,r.z-t.z)<i&&(a=1,this.hurt(r.d,r.x,r.z),this.on("splash",r.x,r.z,t.s,1));else if(r.kind==="torp")r.h+=un(-1.1*e,Tn(1.1*e,ua(tn(t.z-r.z,t.x-r.x)-r.h))),r.x+=Ln(r.h)*r.v*e,r.z+=_n(r.h)*r.v*e,r.y=-.4,Mt(r.x-t.x,r.z-t.z)<i*.9?(a=1,this.on("boom",r.x,r.z,2*t.s),this.hurt(r.d,r.x,r.z)):(r.t>r.L||this.isl.some(o=>Mt(o.x-r.x,o.z-r.z)<o.r))&&(a=1,this.on("boom",r.x,r.z,1.2*t.s));else if(r.kind==="laser")if(r.e.dead||r.e.st===2||r.e.stun>.8&&r.t<r.T)a=1;else{if(r.x=r.e.x,r.z=r.e.z,r.t>=r.T&&!r.f&&(r.f=1,this.on("laser",r)),r.f&&!r.hit&&t.dv<.5){let o=t.x-r.x,l=t.z-r.z,c=o*Ln(r.h)+l*_n(r.h),h=rh(-o*_n(r.h)+l*Ln(r.h));c>0&&c<r.len&&h<r.w+i*.75&&(r.hit=1,this.hurt(r.d,t.x,t.z))}r.t>r.L&&(a=1)}a&&this.shots.splice(s,1)}}babe(e){let t=this.k,i=this.babies.length;if(i)for(let s=0;s<i;s++){let r=this.babies[s],a,o;if(r.e&&(r.e.dead||r.e.st===2||t.dv>.5)&&(r.e=null),!r.e&&(r.cd-=e)<0&&t.dv<.5&&!this.over){r.cd=.3;let p=this.reach*1.9;for(let u of this.ents){if(u.dead||u.st===2||u.held||u.lv>t.L-1&&!u.t.small||u.lv>t.L||u.isl||u.t.air)continue;let d=Mt(u.x-r.x,u.z-r.z);Mt(u.x-t.x,u.z-t.z)<this.reach*2&&d<p&&!this.babies.some(_=>_.e===u)&&(p=d,r.e=u)}}if(r.e)a=r.e.x,o=r.e.z,Mt(a-r.x,o-r.z)<r.e.r*.8+.6*t.s?(this.bite(r.e,Xn(t.L)*this.str*1.1*e),r.on=1):r.on=0;else{let p=this.t*.9+s/i*Dn;a=t.x+Ln(p)*3.2*t.s,o=t.z+_n(p)*3.2*t.s,r.on=0}let l=a-r.x,c=o-r.z,h=Mt(l,c),m=Tn(h*5,ha(t.L)*this.spd*1.75);h>.1&&(r.h+=ua(tn(c,l)-r.h)*(1-ts(-e*9)),r.on||(r.x+=l/h*m*e,r.z+=c/h*m*e))}}};function Ao(n,e,t){(n.tm=n.tm||[]).push({t:e,f:t})}function Ro(n){let e=n.k,t=null,i=1e9;for(let o of n.ents){if(o.dead||o.st===2||o.lv>e.L)continue;let l=Mt(o.x-e.x,o.z-e.z)-n.reach*.6,c=o.t.boss?60:o.t.x*Xn(o.lv)/Xn(e.L),h=(un(0,l)/ha(e.L)+o.t.k*Xn(o.lv-e.L+1)/4+.25)/c;h<i&&(i=h,t=o)}let s=0,r=0,a=!1;if(t){s=t.x-e.x,r=t.z-e.z;let o=Mt(s,r);o<n.reach*.5?s=r=0:(s/=o,r/=o)}for(let o of n.isl){let l=e.x-o.x,c=e.z-o.z,h=Mt(l,c);h<o.r+3*e.s&&!(t&&t.isl)&&(s+=-c/h*.9+l/h*.5,r+=l/h*.9+c/h*.5)}for(let o of n.shots)if(o.kind==="ball"&&!o.back&&o.T-o.t<.7){let l=e.x-o.tx,c=e.z-o.tz,h=Mt(l,c)||1;h<o.r+e.s*1.1&&(n.opt.skill>.5&&(s+=l/h*2,r+=c/h*2),n.opt.skill>.8&&(a=o.T-o.t<.4))}return{x:s,z:r,dive:a}}var Qu={};Im(Qu,{F:()=>Ye,K:()=>Yu,Q:()=>xn,calm:()=>Ju,cam:()=>Nt,camOpt:()=>Xt,frame:()=>Ri,fx:()=>Us,gl:()=>Vn,groundAt:()=>Ku,init:()=>$u,load:()=>kc,pace:()=>Zu,pic:()=>Ji,resize:()=>cr,scene:()=>hi,solid:()=>Zi,toScreen:()=>Qr,warm:()=>Vc,warmStep:()=>ju});var td=0,Oh=1,nd=2;var za=1,id=2,kr=3,Es=0,yn=1,Qn=2,tr=0,Vr=1,zh=2,Bh=3,kh=4,Fl=5;var nr=100,sd=101,rd=102,ad=103,od=104,ld=200,Ol=201,cd=202,hd=203,Vh=204,Ba=205,ud=206,fd=207,dd=208,pd=209,md=210,gd=211,xd=212,vd=213,_d=214,il=0,sl=1,rl=2,Nr=3,al=4,ol=5,ll=6,cl=7,Gh=0,yd=1,Md=2,Hi=0,Hh=1,Wh=2,Xh=3,qh=4,$h=5,Yh=6,Zh=7;var Jh=300,hs=301,As=302,ka=303,Va=304,Dr=1e3,Fi=1001,hl=1002,Gt=1003,zl=1004;var Kh=1005;var fn=1006,Sd=1007;var Wi=1008;var ei=1009,jh=1010,Qh=1011,Gr=1012,Bl=1013,yi=1014,ti=1015,Mi=1016,kl=1017,Vl=1018,ir=1020,eu=35902,tu=35899,nu=1021,iu=1022,Si=1023,zi=1026,Xi=1027,Hr=1028,Gl=1029,Rs=1030,Hl=1031;var Wl=1033,Ga=33776,Ha=33777,Wa=33778,Xa=33779,Xl=35840,ql=35841,$l=35842,Yl=35843,Zl=36196,Jl=37492,Kl=37496,jl=37488,Ql=37489,qa=37490,ec=37491,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,vc=36283,_c=36284,$a=36285,yc=36286;var _a=2300,ul=2301,tl=2302,Ph=2303,Lh=2400,Nh=2401,Dh=2402;var bd=3200;var su=0,wd=1,bi="",Kn="srgb",ya="srgb-linear",Ma="linear",St="srgb";var nl=7680;var Td=519,Ed=512,Ad=513,Rd=514,ru=515,Cd=516,Id=517,au=518,ou=519,Pd=35044,sr=35048;var lu="300 es",li=2e3,Sa=2001;function Lm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nm.Float16Array=Float16Array);function Dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ld(){let n=ba("canvas");return n.style.display="block",n}var Cf={},Ur=null;function cu(...n){let e="THREE."+n.shift();Ur?Ur("log",e,...n):console.log(e,...n)}function Nd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Nd(n);let e="THREE."+n.shift();if(Ur)Ur("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ge(...n){n=Nd(n);let e="THREE."+n.shift();if(Ur)Ur("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oi(...n){let e=n.join(" ");e in Cf||(Cf[e]=!0,qe(...n))}function Dd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ud={[il]:il,[rl]:ll,[al]:al,[Nr]:ol,[sl]:sl,[ll]:rl,[cl]:cl,[ol]:Nr},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lh=Math.PI/180,fl=180/Math.PI;function Ya(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Um(n,e){return(n%e+e)%e}function ch(n,e,t){return(1-t)*n+t*e}function Mc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Om(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var mu=class mu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mu.prototype.isVector2=!0;var nt=mu,qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],m=i[s+3],p=r[a+0],u=r[a+1],d=r[a+2],_=r[a+3];if(m!==_||l!==p||c!==u||h!==d){let g=l*p+c*u+h*d+m*_;g<0&&(p=-p,u=-u,d=-d,_=-_,g=-g);let f=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);f=Math.sin(f*v)/b,o=Math.sin(o*v)/b,l=l*f+p*o,c=c*f+u*o,h=h*f+d*o,m=m*f+_*o}else{l=l*f+p*o,c=c*f+u*o,h=h*f+d*o,m=m*f+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=v,c*=v,h*=v,m*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],m=r[a],p=r[a+1],u=r[a+2],d=r[a+3];return e[t]=o*d+h*m+l*u-c*p,e[t+1]=l*d+h*p+c*m-o*u,e[t+2]=c*d+h*u+o*p-l*m,e[t+3]=h*d-o*m-l*p-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),m=o(r/2),p=l(i/2),u=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*m+c*u*d,this._y=c*u*m-p*h*d,this._z=c*h*d+p*u*m,this._w=c*h*m-p*u*d;break;case"YXZ":this._x=p*h*m+c*u*d,this._y=c*u*m-p*h*d,this._z=c*h*d-p*u*m,this._w=c*h*m+p*u*d;break;case"ZXY":this._x=p*h*m-c*u*d,this._y=c*u*m+p*h*d,this._z=c*h*d+p*u*m,this._w=c*h*m-p*u*d;break;case"ZYX":this._x=p*h*m-c*u*d,this._y=c*u*m+p*h*d,this._z=c*h*d-p*u*m,this._w=c*h*m+p*u*d;break;case"YZX":this._x=p*h*m+c*u*d,this._y=c*u*m+p*h*d,this._z=c*h*d-p*u*m,this._w=c*h*m-p*u*d;break;case"XZY":this._x=p*h*m-c*u*d,this._y=c*u*m-p*h*d,this._z=c*h*d+p*u*m,this._w=c*h*m+p*u*d;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],p=i+o+m;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>m){let u=2*Math.sqrt(1+i-o-m);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>m){let u=2*Math.sqrt(1+o-i-m);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+m-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gu=class gu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(If.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(If.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+l*c+a*m-o*h,this.y=i+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hh.copy(this).projectOnVector(e),this.sub(hh)}reflect(e){return this.sub(hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gu.prototype.isVector3=!0;var O=gu,hh=new O,If=new qn,xu=class xu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],m=i[7],p=i[2],u=i[5],d=i[8],_=s[0],g=s[3],f=s[6],v=s[1],b=s[4],S=s[7],E=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*g+o*b+l*T,r[6]=a*f+o*S+l*x,r[1]=c*_+h*v+m*E,r[4]=c*g+h*b+m*T,r[7]=c*f+h*S+m*x,r[2]=p*_+u*v+d*E,r[5]=p*g+u*b+d*T,r[8]=p*f+u*S+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,p=o*l-h*r,u=c*r-a*l,d=t*m+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=m*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=p*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xu.prototype.isMatrix3=!0;var $e=xu,uh=new $e,Pf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let n={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ya]:{primaries:e,whitePoint:i,transfer:Ma,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),n}var ut=zm();function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vr,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vr===void 0&&(vr=ba("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(os(t[i]/255)*255):t[i]=os(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ya(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fh(s[a].image)):r.push(fh(s[a]))}else r=fh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function fh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var km=0,dh=new O,Fn=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=fn,a=Wi,o=Si,l=ei,c=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ya(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Jh;Fn.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],m=l[8],p=l[1],u=l[5],d=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(u+1)/2,E=(f+1)/2,T=(h+p)/4,x=(m+_)/4,y=(d+g)/4;return b>S&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=x/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=y/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-d)*(g-d)+(m-_)*(m-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(m-_)/v,this.z=(p-h)/v,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var Rt=vu,pl=class extends Bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wa=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ul=class Ul{constructor(e,t,i,s,r,a,o,l,c,h,m,p,u,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,m,p,u,d,_,g)}set(e,t,i,s,r,a,o,l,c,h,m,p,u,d,_,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=p,f[3]=u,f[7]=d,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ul().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,u=a*m,d=o*h,_=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=u+d*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=d+u*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,u=l*m,d=c*h,_=c*m;t[0]=p+_*o,t[4]=d*o-u,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=u*o-d,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,u=l*m,d=c*h,_=c*m;t[0]=p-_*o,t[4]=-a*m,t[8]=d+u*o,t[1]=u+d*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,u=a*m,d=o*h,_=o*m;t[0]=l*h,t[4]=d*c-u,t[8]=p*c+_,t[1]=l*m,t[5]=_*c+p,t[9]=u*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,u=a*c,d=o*l,_=o*c;t[0]=l*h,t[4]=_-p*m,t[8]=d*m+u,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*m+d,t[10]=p-_*m}else if(e.order==="XZY"){let p=a*l,u=a*c,d=o*l,_=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=p*m+_,t[5]=a*h,t[9]=u*m-d,t[2]=d*m-u,t[6]=o*h,t[10]=_*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Gm)}lookAt(e,t,i){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),gs.crossVectors(i,Zn),gs.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),gs.crossVectors(i,Zn)),gs.normalize(),Co.crossVectors(Zn,gs),s[0]=gs.x,s[4]=Co.x,s[8]=Zn.x,s[1]=gs.y,s[5]=Co.y,s[9]=Zn.y,s[2]=gs.z,s[6]=Co.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],m=i[5],p=i[9],u=i[13],d=i[2],_=i[6],g=i[10],f=i[14],v=i[3],b=i[7],S=i[11],E=i[15],T=s[0],x=s[4],y=s[8],C=s[12],A=s[1],L=s[5],U=s[9],P=s[13],F=s[2],V=s[6],X=s[10],G=s[14],j=s[3],W=s[7],K=s[11],_e=s[15];return r[0]=a*T+o*A+l*F+c*j,r[4]=a*x+o*L+l*V+c*W,r[8]=a*y+o*U+l*X+c*K,r[12]=a*C+o*P+l*G+c*_e,r[1]=h*T+m*A+p*F+u*j,r[5]=h*x+m*L+p*V+u*W,r[9]=h*y+m*U+p*X+u*K,r[13]=h*C+m*P+p*G+u*_e,r[2]=d*T+_*A+g*F+f*j,r[6]=d*x+_*L+g*V+f*W,r[10]=d*y+_*U+g*X+f*K,r[14]=d*C+_*P+g*G+f*_e,r[3]=v*T+b*A+S*F+E*j,r[7]=v*x+b*L+S*V+E*W,r[11]=v*y+b*U+S*X+E*K,r[15]=v*C+b*P+S*G+E*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],p=e[10],u=e[14],d=e[3],_=e[7],g=e[11],f=e[15],v=l*u-c*p,b=o*u-c*m,S=o*p-l*m,E=a*u-c*h,T=a*p-l*h,x=a*m-o*h;return t*(_*v-g*b+f*S)-i*(d*v-g*E+f*T)+s*(d*b-_*E+f*x)-r*(d*S-_*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],p=e[10],u=e[11],d=e[12],_=e[13],g=e[14],f=e[15],v=t*o-i*a,b=t*l-s*a,S=t*c-r*a,E=i*l-s*o,T=i*c-r*o,x=s*c-r*l,y=h*_-m*d,C=h*g-p*d,A=h*f-u*d,L=m*g-p*_,U=m*f-u*_,P=p*f-u*g,F=v*P-b*U+S*L+E*A-T*C+x*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(o*P-l*U+c*L)*V,e[1]=(s*U-i*P-r*L)*V,e[2]=(_*x-g*T+f*E)*V,e[3]=(p*T-m*x-u*E)*V,e[4]=(l*A-a*P-c*C)*V,e[5]=(t*P-s*A+r*C)*V,e[6]=(g*S-d*x-f*b)*V,e[7]=(h*x-p*S+u*b)*V,e[8]=(a*U-o*A+c*y)*V,e[9]=(i*A-t*U-r*y)*V,e[10]=(d*T-_*S+f*v)*V,e[11]=(m*S-h*T-u*v)*V,e[12]=(o*C-a*L-l*y)*V,e[13]=(t*L-i*C+s*y)*V,e[14]=(_*b-d*E-g*v)*V,e[15]=(h*E-m*b+p*v)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,p=r*c,u=r*h,d=r*m,_=a*h,g=a*m,f=o*m,v=l*c,b=l*h,S=l*m,E=i.x,T=i.y,x=i.z;return s[0]=(1-(_+f))*E,s[1]=(u+S)*E,s[2]=(d-b)*E,s[3]=0,s[4]=(u-S)*T,s[5]=(1-(p+f))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(d+b)*x,s[9]=(g-v)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,h=1/o,m=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=m,pi.elements[9]*=m,pi.elements[10]*=m,t.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=li,l=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(i-s),p=(t+e)/(t-e),u=(i+s)/(i-s),d,_;if(l)d=r/(a-r),_=a*r/(a-r);else if(o===li)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Sa)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li,l=!1){let c=this.elements,h=2/(t-e),m=2/(i-s),p=-(t+e)/(t-e),u=-(i+s)/(i-s),d,_;if(l)d=1/(a-r),_=a/(a-r);else if(o===li)d=-2/(a-r),_=-(a+r)/(a-r);else if(o===Sa)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ul.prototype.isMatrix4=!0;var bt=Ul,_r=new O,pi=new bt,Vm=new O(0,0,0),Gm=new O(1,1,1),gs=new O,Co=new O,Zn=new O,Nf=new bt,Df=new qn,ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],p=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Df.setFromEuler(this),this.setFromQuaternion(Df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hm=0,Uf=new O,yr=new qn,ns=new bt,Io=new O,da=new O,Wm=new O,Xm=new qn,Ff=new O(1,0,0),Of=new O(0,1,0),zf=new O(0,0,1),Bf={type:"added"},qm={type:"removed"},Mr={type:"childadded",child:null},ph={type:"childremoved",child:null},mh=!0,gh=!0,ki=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new ci,i=new qn,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new $e}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=mh,this.matrixWorldAutoUpdate=gh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Ff,e)}rotateY(e){return this.rotateOnAxis(Of,e)}rotateZ(e){return this.rotateOnAxis(zf,e)}translateOnAxis(e,t){return Uf.copy(e).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ff,e)}translateY(e){return this.translateOnAxis(Of,e)}translateZ(e){return this.translateOnAxis(zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Io.copy(e):Io.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(da,Io,this.up):ns.lookAt(Io,da,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(ns),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),ph.child=e,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),u=a(e.animations),d=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh=e}};ki.DEFAULT_UP=new O(0,1,0);var _i=class extends ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=h.position.distanceTo(m.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($m)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _i;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function xh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Um(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xh(a,r,e+1/3),this.g=xh(a,r,e),this.b=xh(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Kn){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){let i=Fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return ut.workingToColorSpace(An.copy(this),e),Math.round(ft(An.r*255,0,255))*65536+Math.round(ft(An.g*255,0,255))*256+Math.round(ft(An.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(An.copy(this),t);let i=An.r,s=An.g,r=An.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Kn){ut.workingToColorSpace(An.copy(this),e);let t=An.r,i=An.g,s=An.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Ws),mi.s===0&&(mi.h=Ws.h),Ws.s===0&&(Ws.h=mi.h);let i=ch(mi.h,Ws.h,t),s=ch(mi.s,Ws.s,t),r=ch(mi.l,Ws.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new st;st.NAMES=Fd;var zr=class extends ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new O,is=new O,vh=new O,ss=new O,Sr=new O,br=new O,kf=new O,_h=new O,yh=new O,Mh=new O,Sh=new Rt,bh=new Rt,wh=new Rt,Ea=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),is.subVectors(i,t),vh.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(is),l=gi.dot(vh),c=is.dot(is),h=is.dot(vh),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,u=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-u-d,d,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Sh.setScalar(0),bh.setScalar(0),wh.setScalar(0),Sh.fromBufferAttribute(e,t),bh.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sh,r.x),a.addScaledVector(bh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),is.subVectors(e,t),gi.cross(is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),gi.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,i),br.subVectors(r,i),_h.subVectors(e,i);let l=Sr.dot(_h),c=br.dot(_h);if(l<=0&&c<=0)return t.copy(i);yh.subVectors(e,s);let h=Sr.dot(yh),m=br.dot(yh);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Sr,a);Mh.subVectors(e,r);let u=Sr.dot(Mh),d=br.dot(Mh);if(d>=0&&u<=d)return t.copy(r);let _=u*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(br,o);let g=h*d-u*m;if(g<=0&&m-h>=0&&u-d>=0)return kf.subVectors(r,s),o=(m-h)/(m-h+(u-d)),t.copy(s).addScaledVector(kf,o);let f=1/(g+_+p);return a=_*f,o=p*f,t.copy(i).addScaledVector(Sr,a).addScaledVector(br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),Lo.subVectors(this.max,pa),wr.subVectors(e.a,pa),Tr.subVectors(e.b,pa),Er.subVectors(e.c,pa),!Th(Ym,wr,Tr,Er,Lo)))return!1;xs.subVectors(Tr,wr),vs.subVectors(Er,Tr),Xs.subVectors(wr,Er);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-Xs.z,Xs.y,xs.z,0,-xs.x,vs.z,0,-vs.x,Xs.z,0,-Xs.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-Xs.y,Xs.x,0];return Th(t,wr,Tr,Er,Lo)?(No.crossVectors(xs,vs),t=[No.x,No.y,No.z],Th(t,wr,Tr,Er,Lo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,Po=new Vi,wr=new O,Tr=new O,Er=new O,xs=new O,vs=new O,Xs=new O,pa=new O,Lo=new O,No=new O,qs=new O,Ym=[1,0,0,0,1,0,0,0,1];function Th(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qs.fromArray(n,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new O,Do=new nt,Zm=0,Un=class extends Bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pd,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Om(e,this.array)}};var Zs=class extends Un{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Js=class extends Un{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ks=class extends Un{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends Un{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jm=new Vi,ma=new O,Eh=new O,ys=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Eh)),this.expandByPoint(ma.copy(e.center).sub(Eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Km=0,oi=new bt,Ah=new ki,Ar=new O,Jn=new Vi,ga=new Vi,Di=new O,Uo=new O,Fo=new O,dn=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lm(e)?Ks:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Uo.addVectors(this.boundingBox.min,Jn.min),Fo.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Uo),this.boundingBox.expandByPoint(Fo)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Uo.addVectors(Jn.min,ga.min),Fo.addVectors(Jn.max,ga.max),Jn.expandByPoint(Uo),Jn.expandByPoint(Fo)):(Jn.expandByPoint(ga.min),Jn.expandByPoint(ga.max))}Jn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Di.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Di.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),Di.add(Ar)),s=Math.max(s,i.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let h=new O,m=new O,p=new O,u=new nt,d=new nt,_=new nt,g=new O,f=new O;function v(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(i,C),m.fromBufferAttribute(i,A),p.fromBufferAttribute(i,L),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,A),_.fromBufferAttribute(r,L),m.sub(h),p.sub(h),d.sub(u),_.sub(u);let U=1/(d.x*_.y-_.x*d.y);isFinite(U)&&(g.copy(m).multiplyScalar(_.y).addScaledVector(p,-d.y).multiplyScalar(U),f.copy(p).multiplyScalar(d.x).addScaledVector(m,-_.x).multiplyScalar(U),o[C].add(g),o[A].add(g),o[L].add(g),l[C].add(f),l[A].add(f),l[L].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,A=b.length;C<A;++C){let L=b[C],U=L.start,P=L.count;for(let F=U,V=Math.min(e.count,U+P);F<V;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new O,E=new O,T=new O,x=new O;function y(C){T.fromBufferAttribute(s,C),x.copy(T);let A=o[C];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),E.crossVectors(x,A);let U=E.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,U)}for(let C=0,A=i.count;C<A;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,m=new O;if(e)for(let p=0,u=e.count;p<u;p+=3){let d=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=t.count;p<u;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,m=o.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let f=0;f<h;f++)p[d++]=c[u++]}return new Un(p,h,m)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let p=c[h],u=e(p,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,p=c.length;m<p;m++){let u=c[m];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let p=0,u=m.length;p<u;p++)h.push(m[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rh=new O,jm=new O,Qm=new $e,vi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rh.subVectors(i,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qm.getNormalMatrix(e),s=this.coplanarPoint(Rh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},e0=0,js=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Ya(),this.name="",this.type="Material",this.blending=Vr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Ba,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var as=new O,Ch=new O,Oo=new O,zo=new O,gl=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ch.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(Ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Oo),o=zo.dot(this.direction),l=-zo.dot(Oo),c=zo.lengthSq(),h=Math.abs(1-a*a),m,p,u,d;if(h>0)if(m=a*l-o,p=a*o-l,d=r*h,m>=0)if(p>=-d)if(p<=d){let _=1/h;m*=_,p*=_,u=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;else p<=-d?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+p*(p+2*l)+c):p<=d?(m=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+p*(p+2*l)+c);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),u=-m*m+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ch).addScaledVector(Oo,p),u}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-a.x,p=e.y-a.y,u=e.z-a.z,d=t.x-a.x,_=t.y-a.y,g=t.z-a.z,f=i.x-a.x,v=i.y-a.y,b=i.z-a.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(h),x,y,C,A,L,U,P,F,V,X,G,j;if(S>=E&&S>=T?(C=l,U=m,V=d,j=f,l>=0?(x=c,y=h,A=p,L=u,P=_,F=g,X=v,G=b):(x=h,y=c,A=u,L=p,P=g,F=_,X=b,G=v)):E>=T?(C=c,U=p,V=_,j=v,c>=0?(x=h,y=l,A=u,L=m,P=g,F=d,X=b,G=f):(x=l,y=h,A=m,L=u,P=d,F=g,X=f,G=b)):(C=h,U=u,V=g,j=b,h>=0?(x=l,y=c,A=m,L=p,P=d,F=_,X=f,G=v):(x=c,y=l,A=p,L=m,P=_,F=d,X=v,G=f)),C===0)return null;let W=x/C,K=y/C,_e=1/C,we=A-W*U,Ke=L-K*U,$=P-W*V,pe=F-K*V,Se=X-W*j,Le=G-K*j,ne=Se*pe-Le*$,ye=we*Le-Ke*Se,je=$*Ke-pe*we;if(s){if(ne<0||ye<0||je<0)return null}else if((ne<0||ye<0||je<0)&&(ne>0||ye>0||je>0))return null;let Te=ne+ye+je;if(Te===0)return null;let Qe=_e*(ne*U+ye*V+je*j);return(Te>0?Qe<0:Qe>0)?null:this.at(Qe/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xl=class extends js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vf=new bt,$s=new gl,Bo=new ys,Gf=new O,ko=new O,Vo=new O,Go=new O,Hf=new O,Wf=new O,Xf=new O,Ho=new nt,Wo=new nt,Xo=new nt,Ih=new Rt,qo=new Rt,qf=new O,$o=new O,Ht=class extends ki{constructor(e=new dn,t=new xl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){qo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(Ih.fromBufferAttribute(a[c],t),o?qo.addScaledVector(Ih,m):qo.addScaledVector(Ih.sub(i),m))}i.add(qo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(Bo.containsPoint($s.origin)===!1&&($s.intersectSphere(Bo,Gf)===null||$s.origin.distanceToSquared(Gf)>(e.far-e.near)**2))&&(Vf.copy(r).invert(),$s.copy(e.ray).applyMatrix4(Vf),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=p.length;d<_;d++){let g=p[d],f=a[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,E=b;S<E;S+=3){let T=o.getX(S),x=o.getX(S+1),y=o.getX(S+2);s=Yo(this,f,e,i,c,h,m,T,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let g=d,f=_;g<f;g+=3){let v=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=Yo(this,a,e,i,c,h,m,v,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=p.length;d<_;d++){let g=p[d],f=a[g.materialIndex],v=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,E=b;S<E;S+=3){let T=S,x=S+1,y=S+2;s=Yo(this,f,e,i,c,h,m,T,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let d=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=d,f=_;g<f;g+=3){let v=g,b=g+1,S=g+2;s=Yo(this,a,e,i,c,h,m,v,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function t0(n,e,t,i,s,r,a,o){let l;if(e.side===yn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Es,o),l===null)return null;$o.copy(o),$o.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:n}}function Yo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ko),n.getVertexAttribute("position",l,Vo),n.getVertexAttribute("position",c,Go);let h=t0(n,e,t,i,ko,Vo,Go,qf);if(h){let m=new O;Ea.getBarycoord(qf,ko,Vo,Go,m),s&&(n.getVertexAttribute("uv",o,Ho),n.getVertexAttribute("uv",l,Wo),n.getVertexAttribute("uv",c,Xo),h.uv=new nt().addScaledVector(Ho,m.x).addScaledVector(Wo,m.y).addScaledVector(Xo,m.z)),r&&(n.getVertexAttribute("uv1",o,Ho),n.getVertexAttribute("uv1",l,Wo),n.getVertexAttribute("uv1",c,Xo),h.uv1=new nt().addScaledVector(Ho,m.x).addScaledVector(Wo,m.y).addScaledVector(Xo,m.z)),a&&(n.getVertexAttribute("normal",o,Hf),n.getVertexAttribute("normal",l,Wf),n.getVertexAttribute("normal",c,Xf),h.normal=new O().addScaledVector(Hf,m.x).addScaledVector(Wf,m.y).addScaledVector(Xf,m.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new O,materialIndex:0};Ea.getNormal(ko,Vo,Go,p.normal),h.face=p,h.barycoord=m}return h}var Ms=class extends Fn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Gt,h=Gt,m,p){super(null,a,o,l,c,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends Un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new bt,$f=new bt,Zo=[],Yf=new Vi,n0=new bt,xa=new Ht,va=new ys,Aa=class extends Ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),Yf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),va.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),e.ray.intersectsSphere(va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),$f.multiplyMatrices(i,Rr),xa.matrixWorld=$f,xa.raycast(e,Zo);for(let a=0,o=Zo.length;a<o;a++){let l=Zo[a];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,Hr,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new ys,i0=new nt(.5,.5),Jo=new O,Qs=class{constructor(e=new vi,t=new vi,i=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],p=r[6],u=r[7],d=r[8],_=r[9],g=r[10],f=r[11],v=r[12],b=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,u-h,f-d,E-v).normalize(),s[1].setComponents(c+a,u+h,f+d,E+v).normalize(),s[2].setComponents(c+o,u+m,f+_,E+b).normalize(),s[3].setComponents(c-o,u-m,f-_,E-b).normalize(),i)s[4].setComponents(l,p,g,S).normalize(),s[5].setComponents(c-l,u-p,f-g,E-S).normalize();else if(s[4].setComponents(c-l,u-p,f-g,E-S).normalize(),t===li)s[5].setComponents(c+l,u+p,f+g,E+S).normalize();else if(t===Sa)s[5].setComponents(l,p,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=i0.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new bt,vl=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qs),i[s].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ra=class extends Fn{constructor(e=[],t=hs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends Fn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends Fn{constructor(e,t,i=yi,s,r,a,o=Gt,l=Gt,c,h=zi,m=1){if(h!==zi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:m};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends ls{constructor(e,t=yi,i=hs,s,r,a=Gt,o=Gt,l,c=zi){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cs=class n extends dn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],p=0,u=0;d("z","y","x",-1,-1,i,t,e,a,r,0),d("z","y","x",1,-1,i,t,-e,a,r,1),d("x","z","y",1,1,e,i,t,s,a,2),d("x","z","y",1,-1,e,i,-t,s,a,3),d("x","y","z",1,-1,e,t,i,s,r,4),d("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(m,2));function d(_,g,f,v,b,S,E,T,x,y,C){let A=S/x,L=E/y,U=S/2,P=E/2,F=T/2,V=x+1,X=y+1,G=0,j=0,W=new O;for(let K=0;K<X;K++){let _e=K*L-P;for(let we=0;we<V;we++){let Ke=we*A-U;W[_]=Ke*v,W[g]=_e*b,W[f]=F,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[f]=T>0?1:-1,h.push(W.x,W.y,W.z),m.push(we/x),m.push(1-K/y),G+=1}}for(let K=0;K<y;K++)for(let _e=0;_e<x;_e++){let we=p+_e+V*K,Ke=p+_e+V*(K+1),$=p+(_e+1)+V*(K+1),pe=p+(_e+1)+V*K;l.push(we,Ke,pe),l.push(Ke,$,pe),j+=6}o.addGroup(u,j,C),u+=j,p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var La=class n extends dn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],p=[],u=[],d=0,_=[],g=i/2,f=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(p,3)),this.setAttribute("uv",new vt(u,2));function v(){let S=new O,E=new O,T=0,x=(t-e)/i;for(let y=0;y<=r;y++){let C=[],A=y/r,L=A*(t-e)+e;for(let U=0;U<=s;U++){let P=U/s,F=P*l+o,V=Math.sin(F),X=Math.cos(F);E.x=L*V,E.y=-A*i+g,E.z=L*X,m.push(E.x,E.y,E.z),S.set(V,x,X).normalize(),p.push(S.x,S.y,S.z),u.push(P,1-A),C.push(d++)}_.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let A=_[C][y],L=_[C+1][y],U=_[C+1][y+1],P=_[C][y+1];(e>0||C!==0)&&(h.push(A,L,P),T+=3),(t>0||C!==r-1)&&(h.push(L,U,P),T+=3)}c.addGroup(f,T,0),f+=T}function b(S){let E=d,T=new nt,x=new O,y=0,C=S===!0?e:t,A=S===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,g*A,0),p.push(0,A,0),u.push(.5,.5),d++;let L=d;for(let U=0;U<=s;U++){let F=U/s*l+o,V=Math.cos(F),X=Math.sin(F);x.x=C*X,x.y=g*A,x.z=C*V,m.push(x.x,x.y,x.z),p.push(0,A,0),T.x=V*.5+.5,T.y=X*.5*A+.5,u.push(T.x,T.y),d++}for(let U=0;U<s;U++){let P=E+U,F=L+U;S===!0?h.push(F,F+1,P):h.push(F+1,F,P),y+=3}c.addGroup(f,y,S===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _l=class n extends dn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new O,S=new O,E=new O;for(let T=0;T<t.length;T+=3)u(t[T+0],b),u(t[T+1],S),u(t[T+2],E),l(b,S,E,v)}function l(v,b,S,E){let T=E+1,x=[];for(let y=0;y<=T;y++){x[y]=[];let C=v.clone().lerp(S,y/T),A=b.clone().lerp(S,y/T),L=T-y;for(let U=0;U<=L;U++)U===0&&y===T?x[y][U]=C:x[y][U]=C.clone().lerp(A,U/L)}for(let y=0;y<T;y++)for(let C=0;C<2*(T-y)-1;C++){let A=Math.floor(C/2);C%2===0?(p(x[y][A+1]),p(x[y+1][A]),p(x[y][A])):(p(x[y][A+1]),p(x[y+1][A+1]),p(x[y+1][A]))}}function c(v){let b=new O;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(v),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){let v=new O;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let S=g(v)/2/Math.PI+.5,E=f(v)/Math.PI+.5;a.push(S,1-E)}d(),m()}function m(){for(let v=0;v<a.length;v+=6){let b=a[v+0],S=a[v+2],E=a[v+4],T=Math.max(b,S,E),x=Math.min(b,S,E);T>.9&&x<.1&&(b<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function u(v,b){let S=v*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function d(){let v=new O,b=new O,S=new O,E=new O,T=new nt,x=new nt,y=new nt;for(let C=0,A=0;C<r.length;C+=9,A+=6){v.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),T.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),E.copy(v).add(b).add(S).divideScalar(3);let L=g(E);_(T,A+0,v,L),_(x,A+2,b,L),_(y,A+4,S,L)}}function _(v,b,S,E){E<0&&v.x===1&&(a[b]=v.x-1),S.x===0&&S.z===0&&(a[b]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Na=class n extends _l{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var er=class n extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,m=e/o,p=t/l,u=[],d=[],_=[],g=[];for(let f=0;f<h;f++){let v=f*p-a;for(let b=0;b<c;b++){let S=b*m-r;d.push(S,-v,0),_.push(0,0,1),g.push(b/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let b=v+c*f,S=v+c*(f+1),E=v+1+c*(f+1),T=v+1+c*f;u.push(b,S,T),u.push(S,E,T)}this.setIndex(u),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gi=class n extends dn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new O,p=new O,u=[],d=[],_=[],g=[];for(let f=0;f<=i;f++){let v=[],b=f/i,S=a+b*o,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E),x=0;f===0&&a===0?x=.5/t:f===i&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let C=y/t,A=s+C*r;m.x=-T*Math.cos(A),m.y=E,m.z=T*Math.sin(A),d.push(m.x,m.y,m.z),p.copy(m).normalize(),_.push(p.x,p.y,p.z),g.push(C+x,1-b),v.push(c++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<t;v++){let b=h[f][v+1],S=h[f][v],E=h[f+1][v],T=h[f+1][v+1];(f!==0||a>0)&&u.push(b,S,T),(f!==i-1||l<Math.PI)&&u.push(S,E,T)}this.setIndex(u),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Da=class n extends dn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],m=[],p=new O,u=new O,d=new O;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let f=0;f<=s;f++){let v=f/s*r;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),c.push(u.x,u.y,u.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),m.push(f/s),m.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let f=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,b=(s+1)*(_-1)+g,S=(s+1)*_+g;l.push(f,v,S),l.push(v,b,S)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Jf(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Jf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=rr(n[t]);for(let s in i)e[s]=i[s]}return e}function Jf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function s0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function uu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Od={clone:rr,merge:Cn},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yl=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ml=class extends js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:r=e,o=2*t-i;break;case Dh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=e,l=2*i-t;break;case Dh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(i-t)/(s-t),_=d*d,g=_*d,f=-p*g+2*p*_-p*d,v=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*d+1,b=(-1-u)*g+(1.5+u)*_+.5*d,S=u*g-u*_;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+v*a[c+E]+b*a[l+E]+S*a[m+E];return r}},wl=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*h;return r}},Tl=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let d=(i-t)/(s-t),_=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*d;return r}let p=o*2,u=e-1;for(let d=0;d!==o;++d){let _=a[c+d],g=a[l+d],f=u*p+d*2,v=m[f],b=m[f+1],S=e*p+d*2,E=h[S],T=h[S+1],x=l0(i,t,v,E,s);r[d]=zd(x,_,b,T,g)}return r}};function zd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function o0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function l0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=zd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=o0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cr(t,this.TimeBufferType),this.values=Cr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Cr(e.times,Array),values:Cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ko(e.settings)&&(i.settings={inTangents:Cr(e.settings.inTangents,Array),outTangents:Cr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case Ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ko(this.settings)&&(Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ko(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*i,p=m-i,u=m+i;for(let d=0;d!==i;++d){let _=t[m+d];if(_!==t[p+d]||_!==t[u+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*i,p=a*i;for(let u=0;u!==i;++u)t[p+u]=t[m+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function jf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=ul;var ws=class extends jn{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=_a;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};Al.prototype.ValueTypeName="color";var Rl=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};Rl.prototype.ValueTypeName="number";var Cl=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ua=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends jn{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=_a;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends jn{constructor(e,t,i,s){super(e,t,i,s)}};Il.prototype.ValueTypeName="vector";var Pl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=c.length;m<p;m+=2){let u=c[m],d=c[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bd=new Pl,Ll=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=new O,Qo=new qn,Ui=new O,Fa=class extends ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,Qo,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(jo,Qo,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new O,Qf=new nt,ed=new nt,Rn=class extends Fa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Qf,ed),t.subVectors(ed,Qf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Nl=class extends Fa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Oa=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ir=-90,Pr=1,Br=class extends ki{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let a=new Rn(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let o=new Rn(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let l=new Rn(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,p,u),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Dl=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",c0=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",h0="[^"+fu.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",du),f0=/(WCOD+)?/.source.replace("WCOD",h0),d0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),m0=new RegExp("^"+u0+f0+d0+p0+"$"),g0=["material","materials","bones","map"],el=["__proto__","constructor","prototype"],Uh=class{constructor(e,t,i){let s=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(e){let t=m0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(el.includes(i)||el.includes(t.objectIndex)||el.includes(s)||el.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Uh;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W1=new Float32Array(1);var _u=class _u{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};_u.prototype.isMatrix2=!0;var Fh=_u;function pu(n,e,t,i){let s=x0(i);switch(t){case nu:return n*e;case Hr:return n*e/s.components*s.byteLength;case Gl:return n*e/s.components*s.byteLength;case Rs:return n*e*2/s.components*s.byteLength;case Hl:return n*e*2/s.components*s.byteLength;case iu:return n*e*3/s.components*s.byteLength;case Si:return n*e*4/s.components*s.byteLength;case Wl:return n*e*4/s.components*s.byteLength;case Ga:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ql:case Yl:return Math.max(n,16)*Math.max(e,8)/4;case Xl:case $l:return Math.max(n,8)*Math.max(e,8)/2;case Zl:case Jl:case jl:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kl:case qa:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $a:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x0(n){switch(n){case ei:case jh:return{byteLength:1,components:1};case Gr:case Qh:case Mi:return{byteLength:2,components:1};case kl:case Vl:return{byteLength:2,components:4};case yi:case Bl:case ti:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function op(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _0(n){let e=new WeakMap;function t(l,c){let h=l.array,m=l.usage,p=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,m),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let m=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,m);else{p.sort(s);let u=0;for(let d=1;d<p.length;d++){let _=p[u],g=p[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,p[u]=g)}p.length=u+1;for(let d=0,_=p.length;d<_;d++){let g=p[d];n.bufferSubData(h,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,N0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,D0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,W0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ug=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,vg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,px=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ex=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ax=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Dx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ox=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:b0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:E0,aomap_pars_fragment:A0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:N0,bumpmap_pars_fragment:D0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:z0,color_fragment:B0,color_pars_fragment:k0,color_pars_vertex:V0,color_vertex:G0,common:H0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:$0,emissivemap_pars_fragment:Y0,colorspace_fragment:Z0,colorspace_pars_fragment:J0,envmap_fragment:K0,envmap_common_pars_fragment:j0,envmap_pars_fragment:Q0,envmap_pars_vertex:eg,envmap_physical_pars_fragment:ug,envmap_vertex:tg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:fg,lights_toon_pars_fragment:dg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:xg,lights_fragment_begin:vg,lights_fragment_maps:_g,lights_fragment_end:yg,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Tg,map_fragment:Eg,map_pars_fragment:Ag,map_particle_fragment:Rg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Ng,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ug,morphtarget_vertex:Fg,normal_fragment_begin:Og,normal_fragment_maps:zg,normal_pars_fragment:Bg,normal_pars_vertex:kg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:$g,packing:Yg,premultiplied_alpha_fragment:Zg,project_vertex:Jg,dithering_fragment:Kg,dithering_pars_fragment:jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:tx,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:lx,specularmap_fragment:cx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:fx,transmission_fragment:dx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:xx,worldpos_vertex:vx,background_vert:_x,background_frag:yx,backgroundCube_vert:Mx,backgroundCube_frag:Sx,cube_vert:bx,cube_frag:wx,depth_vert:Tx,depth_frag:Ex,distance_vert:Ax,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Ix,linedashed_vert:Px,linedashed_frag:Lx,meshbasic_vert:Nx,meshbasic_frag:Dx,meshlambert_vert:Ux,meshlambert_frag:Fx,meshmatcap_vert:Ox,meshmatcap_frag:zx,meshnormal_vert:Bx,meshnormal_frag:kx,meshphong_vert:Vx,meshphong_frag:Gx,meshphysical_vert:Hx,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:$x,points_frag:Yx,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:Kx,sprite_frag:jx},Ka=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new cs(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:tr});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=fn),new Br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Br(1,10,null),this._boxMesh=new Ht(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===hs||e.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tc(n,e,t){return new Ka(n,{minFilter:Wi,generateMipmaps:e,type:Mi,colorSpace:ya,depthBuffer:t})}function Xr(n,e,t){return new pn({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:yn,blending:tr,depthTest:!1,depthWrite:!1})}function kd(n){return Xr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vd(n){return Xr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qx=256,Gd=256,ev=512,Su=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Mc(6/r),16),Qx),o=Math.min(2*a,Gd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Tc(a,!1,!1),i.texture.minFilter=fn);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tv());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(m.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===hs||e.mapping===As?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Mc(s),Gd),ev);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function tv(){return Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ve={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},$i={basic:{uniforms:Cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Cn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Cn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Cn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new st(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Cn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Cn([ve.points,ve.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Cn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Cn([ve.common,ve.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Cn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Cn([ve.sprite,ve.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Cn([ve.common,ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Cn([ve.lights,ve.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};$i.physical={uniforms:Cn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Sc={r:0,b:0,g:0},nv=new bt,lp=new $e;lp.set(-1,0,0,0,1,0,0,0,1);function iv(n,e,t,i,s,r){let a=new st(0),o=s===!0?0:1,l,c,h=null,m=0,p=null,u=new WeakMap,d=null;function _(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let x=T.mapping;(x===hs||x===As||x===ka||x===Va)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(E):T=e.get(T)}return T}function g(E){let T=E.background,x=u.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(E,x));let y=E.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==y){let C=T.image;if(!(C&&(T.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new Su(n)),x.renderTarget=d.fromTexture(T,y,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function f(E){let T=!1,x=_(E);x===null?b(a,o):x&&x.isColor&&(b(x,1),T=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new Ht(new cs(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:rr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lp),c.material.toneMapped=ut.getTransfer(x.colorSpace)!==St,(h!==x||m!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,m=x.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ht(new er(2,2),new pn({name:"BackgroundMaterial",uniforms:rr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||m!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,m=x.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,T){E.getRGB(Sc,uu(n)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:f,addToRenderList:v,dispose:S}}function sv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(L,U,P,F,V){let X=!1,G=m(L,F,P,U);r!==G&&(r=G,c(r.object)),X=u(L,F,P,V),X&&d(L,F,P,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(L,U,P,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function m(L,U,P,F){let V=F.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let G=L.isInstancedMesh===!0?L.id:0,j=X[G];j===void 0&&(j={},X[G]=j);let W=j[P.id];W===void 0&&(W={},j[P.id]=W);let K=W[V];return K===void 0&&(K=p(l()),W[V]=K),K}function p(L){let U=[],P=[],F=[];for(let V=0;V<t;V++)U[V]=0,P[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:F,object:L,attributes:{},index:null}}function u(L,U,P,F){let V=r.attributes,X=U.attributes,G=0,j=P.getAttributes();for(let W in j)if(j[W].location>=0){let _e=V[W],we=X[W];if(we===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(we=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(we=L.instanceColor)),_e===void 0||_e.attribute!==we||we&&_e.data!==we.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function d(L,U,P,F){let V={},X=U.attributes,G=0,j=P.getAttributes();for(let W in j)if(j[W].location>=0){let _e=X[W];_e===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(_e=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(_e=L.instanceColor));let we={};we.attribute=_e,_e&&_e.data&&(we.data=_e.data),V[W]=we,G++}r.attributes=V,r.attributesNum=G,r.index=F}function _(){let L=r.newAttributes;for(let U=0,P=L.length;U<P;U++)L[U]=0}function g(L){f(L,0)}function f(L,U){let P=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;P[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),V[L]!==U&&(n.vertexAttribDivisor(L,U),V[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let P=0,F=U.length;P<F;P++)U[P]!==L[P]&&(n.disableVertexAttribArray(P),U[P]=0)}function b(L,U,P,F,V,X,G){G===!0?n.vertexAttribIPointer(L,U,P,V,X):n.vertexAttribPointer(L,U,P,F,V,X)}function S(L,U,P,F){_();let V=F.attributes,X=P.getAttributes(),G=U.defaultAttributeValues;for(let j in X){let W=X[j];if(W.location>=0){let K=V[j];if(K===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let _e=K.normalized,we=K.itemSize,Ke=e.get(K);if(Ke===void 0)continue;let $=Ke.buffer,pe=Ke.type,Se=Ke.bytesPerElement,Le=pe===n.INT||pe===n.UNSIGNED_INT||K.gpuType===Bl;if(K.isInterleavedBufferAttribute){let ne=K.data,ye=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,je=K.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Te=0;Te<W.locationSize;Te++)f(W.location+Te,ne.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Te=0;Te<W.locationSize;Te++)g(W.location+Te);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Te=0;Te<W.locationSize;Te++)b(W.location+Te,we/W.locationSize,pe,_e,ye*Se,(je+we/W.locationSize*Te)*Se,Le)}else{if(K.isInstancedBufferAttribute){for(let ne=0;ne<W.locationSize;ne++)f(W.location+ne,K.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ne=0;ne<W.locationSize;ne++)g(W.location+ne);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ne=0;ne<W.locationSize;ne++)b(W.location+ne,we/W.locationSize,pe,_e,we*Se,we/W.locationSize*ne*Se,Le)}}else if(G!==void 0){let _e=G[j];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(W.location,_e);break;case 3:n.vertexAttrib3fv(W.location,_e);break;case 4:n.vertexAttrib4fv(W.location,_e);break;default:n.vertexAttrib1fv(W.location,_e)}}}}v()}function E(){C();for(let L in i){let U=i[L];for(let P in U){let F=U[P];for(let V in F){let X=F[V];for(let G in X)h(X[G].object),delete X[G];delete F[V]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let P in U){let F=U[P];for(let V in F){let X=F[V];for(let G in X)h(X[G].object),delete X[G];delete F[V]}}delete i[L.id]}function x(L){for(let U in i){let P=i[U];for(let F in P){let V=P[F];if(V[L.id]===void 0)continue;let X=V[L.id];for(let G in X)h(X[G].object),delete X[G];delete V[L.id]}}}function y(L){for(let U in i){let P=i[U],F=L.isInstancedMesh===!0?L.id:0,V=P[F];if(V!==void 0){for(let X in V){let G=V[X];for(let j in G)h(G[j].object),delete G[j];delete V[X]}delete P[F],Object.keys(P).length===0&&delete i[U]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function rv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function av(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Si&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ei&&x!==ti&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:T}}function ov(n){let e=this,t=null,i=0,s=!1,r=!1,a=new vi,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let u=m.length!==0||p||i!==0||s;return s=p,i=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,u){let d=m.clippingPlanes,_=m.clipIntersection,g=m.clipShadows,f=n.get(m);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,b=v*4,S=f.clippingState||null;l.value=S,S=h(d,p,b,u);for(let E=0;E!==b;++E)S[E]=t[E];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,p,u,d){let _=m!==null?m.length:0,g=null;if(_!==0){if(g=l.value,d!==!0||g===null){let f=u+_*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,S=u;b!==_;++b,S+=4)a.copy(m[b]).applyMatrix4(v,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Hd=256,lv=3,cv=20,cp=256,hp=16,hv=3,uv=new O,fv=new st,Ec=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=uv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(fv));let g=new Br(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hd,Mc(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===As?this._setSize(e.image.length===0?Hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Tc(e,!1,!1),i=Math.log2(e)-lv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=pv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-hv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function dv(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pv(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mv(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===ka||u===Va)if(e.has(p)){let d=e.get(p).texture;return o(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let _=new Ka(d.height);return _.fromEquirectangularTexture(n,p),e.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===ka||u===Va,_=u===hs||u===As;if(d||_){let g=t.get(p),f=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new Ec(n)),g=d?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),g.texture;if(g!==void 0)return g.texture;{let v=p.image;return d&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Ec(n)),g=d?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function o(p,u){return u===ka?p.mapping=hs:u===Va&&(p.mapping=As),p}function l(p){let u=0,d=6;for(let _=0;_<d;_++)p[_]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function xv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oi("WebGLRenderer: "+i+" extension not supported."),s}}}function vv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let _=r.get(d);_&&(e.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(d){let _=d.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function m(d){let _=d.index,g=d.attributes.position,f=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,b=g.count>=65535?Ks:Js,S=new b(Math.ceil(v/3)*6,1),E=S.array;if(_!==null){let x=_.array;f=_.version;for(let y=0,C=0;y<v;y+=3){let A=x[y+0],L=x[y+1],U=x[y+2];E[C++]=A,E[C++]=L,E[C++]=L,E[C++]=U,E[C++]=U,E[C++]=A}}else{f=g.version;for(let x=0,y=0;x<v;x+=3){let C=x+0,A=x+1,L=x+2;E[y++]=C,E[y++]=A,E[y++]=A,E[y++]=L,E[y++]=L,E[y++]=C}}S.version=f;let T=r.get(d);T&&e.remove(T),r.set(d,S)}function p(d){let _=r.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&m(d)}else m(d);return r.get(d)}function u(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function _v(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){n.drawElements(i,p,r,m*a),t.update(p,i,1)}function c(m,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,m*a,u),t.update(p,i,u))}function h(m,p,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,u);let _=0;for(let g=0;g<u;g++)_+=p[g];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Mv(n,e,t){let i=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==m){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;u===!0&&(b=1),d===!0&&(b=2),_===!0&&(b=3);let S=o.attributes.position.count*b,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*E*4*m),x=new wa(T,S,E,m);x.type=ti,x.needsUpdate=!0;let y=b*4;for(let A=0;A<m;A++){let L=g[A],U=f[A],P=v[A],F=S*E*4*A;for(let V=0;V<L.count;V++){let X=V*y;u===!0&&(s.fromBufferAttribute(L,V),T[F+X+0]=s.x,T[F+X+1]=s.y,T[F+X+2]=s.z,T[F+X+3]=0),d===!0&&(s.fromBufferAttribute(U,V),T[F+X+4]=s.x,T[F+X+5]=s.y,T[F+X+6]=s.z,T[F+X+7]=0),_===!0&&(s.fromBufferAttribute(P,V),T[F+X+8]=s.x,T[F+X+9]=s.y,T[F+X+10]=s.z,T[F+X+11]=P.itemSize===4?s.w:1)}}p={count:m,texture:x,size:new nt(S,E)},i.set(o,p),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Sv(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,p=e.get(c,m);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var bv={[Hh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[qh]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[$h]:"CUSTOM_TONE_MAPPING"};function wv(n,e,t,i,s,r){let a=new On(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dn;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let m=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Ht(h,m),u=new Nl(-1,1,1,-1,0,1),d=null,_=null,g=!1,f,v=null,b=[],S=!1,E=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let y=0;y<b.length;y++){let C=b[y];C.setSize&&C.setSize(T,x)}},this.setEffects=function(T){b=T,S=b.length>0&&b[0].isRenderPass===!0;let x=a.width,y=a.height;b.length>0&&o===null&&(o=new On(x,y,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new On(x,y,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ls(x,y),r===!0&&(c.format=Xi,c.type=ir)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let L=b[A];L.setSize&&L.setSize(x,y),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===Hi&&b.length===0)return!1;if(v=x,x!==null){let y=x.width,C=x.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return S===!1&&T.setRenderTarget(a),f=T.toneMapping,T.toneMapping=Hi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=f,g=!0;let x=performance.now(),y=(x-E)/1e3;E=x;let C=a,A=o;for(let L=0;L<b.length;L++){let U=b[L];U.enabled!==!1&&(U.render(T,A,C,y),U.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(d!==T.outputColorSpace||_!==T.toneMapping){d=T.outputColorSpace,_=T.toneMapping,m.defines={},ut.getTransfer(d)===St&&(m.defines.SRGB_TRANSFER="");let L=bv[_];L&&(m.defines[L]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,T.setRenderTarget(v),T.render(p,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var up=new Fn,fp=new ls(1,1),dp=new Ia(1),pp=new wa,mp=new ml,gp=new Ra,Wd=[],Xd=[],qd=new Float32Array(16),$d=new Float32Array(9),Yd=new Float32Array(4);function qr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rc(n,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function Cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Yd.set(i),n.uniformMatrix2fv(this.addr,!1,Yd),on(t,i)}}function Iv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;$d.set(i),n.uniformMatrix3fv(this.addr,!1,$d),on(t,i)}}function Pv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;qd.set(i),n.uniformMatrix4fv(this.addr,!1,qd),on(t,i)}}function Lv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function Fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Cc(n){return n.version===0&&(n.compareFunction=ou,n.needsUpdate=!0),n}function kv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Cc(fp):r=up,t.setTexture2D(e||r,s)}function Vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||mp,s)}function Gv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Cc(dp):r=gp,t.setTextureCube(e||r,s)}function Hv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||pp,s)}function Wv(n){switch(n){case 5126:return Tv;case 35664:return Ev;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Nv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return zv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Xv(n,e){n.uniform1fv(this.addr,e)}function qv(n,e){let t=qr(e,this.size,2);n.uniform2fv(this.addr,t)}function $v(n,e){let t=qr(e,this.size,3);n.uniform3fv(this.addr,t)}function Yv(n,e){let t=qr(e,this.size,4);n.uniform4fv(this.addr,t)}function Zv(n,e){let t=qr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jv(n,e){let t=qr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Kv(n,e){let t=qr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jv(n,e){n.uniform1iv(this.addr,e)}function Qv(n,e){n.uniform2iv(this.addr,e)}function e_(n,e){n.uniform3iv(this.addr,e)}function t_(n,e){n.uniform4iv(this.addr,e)}function n_(n,e){n.uniform1uiv(this.addr,e)}function i_(n,e){n.uniform2uiv(this.addr,e)}function s_(n,e){n.uniform3uiv(this.addr,e)}function r_(n,e){n.uniform4uiv(this.addr,e)}function a_(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Cc(fp):a=up;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function o_(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mp,r[a])}function l_(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Cc(dp):a=gp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function c_(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pp,r[a])}function h_(n){switch(n){case 5126:return Xv;case 35664:return qv;case 35665:return $v;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return jv;case 35667:case 35671:return Qv;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}},wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Zd(n,e){n.seq.push(e),n.map[e.id]=e}function u_(n,e,t){let i=n.name,s=i.length;for(yu.lastIndex=0;;){let r=yu.exec(i),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zd(t,c===void 0?new bu(o,n,e):new wu(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new Tu(o),Zd(t,m)),t=m}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);u_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Jd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var f_=37297,d_=0;function p_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Kd=new $e;function m_(n){ut._getMatrix(Kd,ut.workingColorSpace,n);let e=`mat3( ${Kd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ma:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+p_(n.getShaderSource(e),o)}else return r}function g_(n,e){let t=m_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x_={[Hh]:"Linear",[Wh]:"Reinhard",[Xh]:"Cineon",[qh]:"ACESFilmic",[Yh]:"AgX",[Zh]:"Neutral",[$h]:"Custom"};function v_(n,e){let t=x_[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new O;function __(){ut.getLuminanceCoefficients(bc);let n=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function M_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function S_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ja(n){return n!==""}function Qd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ep(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(n){return n.replace(b_,w_)}function w_(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eu(t)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(n){return n.replace(T_,E_)}function E_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var A_={[za]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function R_(n){return A_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[As]:"ENVMAP_MODE_REFRACTION"};function I_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[Gh]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[Md]:"ENVMAP_BLENDING_ADD"};function L_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":P_[n.combine]||"ENVMAP_BLENDING_NONE"}function N_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=R_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=I_(t),m=L_(t),p=y_(t),u=M_(r),d=s.createProgram(),_,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ja).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ja).join(`
`),g.length>0&&(g+=`
`)):(_=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),g=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,g_("linearToOutputTexel",t.outputColorSpace),__(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),a=Eu(a),a=Qd(a,t),a=ep(a,t),o=Eu(o),o=Qd(o,t),o=ep(o,t),a=tp(a),o=tp(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=f+_+a,b=f+g+o,S=Jd(s,s.VERTEX_SHADER,v),E=Jd(s,s.FRAGMENT_SHADER,b);s.attachShader(d,S),s.attachShader(d,E),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(d)||"",U=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(E)||"",F=L.trim(),V=U.trim(),X=P.trim(),G=!0,j=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,S,E);else{let W=jd(s,S,"vertex"),K=jd(s,E,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+K)}else F!==""?qe("WebGLProgram: Program Info Log:",F):(V===""||X==="")&&(j=!1);j&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:V,prefix:_},fragmentShader:{log:X,prefix:g}})}s.deleteShader(S),s.deleteShader(E),x=new Wr(s,d),y=S_(s,d)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,f_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=E,this}var D_=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ru(e),t.set(e,i)),i}},Ru=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};function U_(n){return n===Rs||n===qa||n===$a}function F_(n,e,t,i,s,r){let a=new Ta,o=new Au,l=new Set,c=[],h=new Map,m=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,y,C,A,L,U){let P=A.fog,F=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||V,X),j=p[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,_e=K!==void 0?K.length:0,we=0;F.morphAttributes.position!==void 0&&(we=1),F.morphAttributes.normal!==void 0&&(we=2),F.morphAttributes.color!==void 0&&(we=3);let Ke,$,pe,Se;if(j){let xe=$i[j];Ke=xe.vertexShader,$=xe.fragmentShader}else{Ke=x.vertexShader,$=x.fragmentShader;let xe=o.getVertexShaderStage(x),it=o.getFragmentShaderStage(x);o.update(x,xe,it),pe=xe.id,Se=it.id}let Le=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),ye=L.isInstancedMesh===!0,je=L.isBatchedMesh===!0,Te=!!x.map,Qe=!!x.matcap,et=!!G,Ne=et&&G.isPMREMTexture===!0,Je=!!x.aoMap,Oe=!!x.lightMap,ct=!!x.bumpMap&&x.wireframe===!1,ze=!!x.normalMap,pt=!!x.displacementMap,gt=!!x.emissiveMap,Ft=!!x.metalnessMap,qt=!!x.roughnessMap,Jt=x.anisotropy>0,D=x.clearcoat>0,Vt=x.diffuseRoughness>0,Et=x.dispersion>0,wt=x.retroreflectivity>0,le=x.iridescence>0,Pt=x.sheen>0,De=x.transmission>0,We=Jt&&!!x.anisotropyMap,R=D&&!!x.clearcoatMap,M=D&&!!x.clearcoatNormalMap,z=D&&!!x.clearcoatRoughnessMap,Q=Vt&&!!x.diffuseRoughnessMap,J=le&&!!x.iridescenceMap,ce=le&&!!x.iridescenceThicknessMap,ue=Pt&&!!x.sheenColorMap,Y=Pt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,he=!!x.specularColorMap,Ee=!!x.specularIntensityMap,I=De&&!!x.transmissionMap,q=De&&!!x.thicknessMap,ee=!!x.gradientMap,ae=!!x.alphaMap,me=x.alphaTest>0,ge=!!x.alphaHash,Ve=!!x.extensions,te=Hi;x.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(te=n.toneMapping);let tt=Ne?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ie={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ke,fragmentShader:$,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:je,batchingColor:je&&L._colorsTexture!==null,instancing:ye,instancingColor:ye&&L.instanceColor!==null,instancingMorph:ye&&L.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Te,matcap:Qe,envMap:et,envMapMode:et&&G.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?tt.length-1:null,envMapSize:Ne?tt[0].width:null,aoMap:Je,lightMap:Oe,bumpMap:ct,normalMap:ze,displacementMap:pt,emissiveMap:gt,normalMapObjectSpace:ze&&x.normalMapType===wd,normalMapTangentSpace:ze&&x.normalMapType===su,packedNormalMap:ze&&x.normalMapType===su&&U_(x.normalMap.format),metalnessMap:Ft,roughnessMap:qt,anisotropy:Jt,anisotropyMap:We,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:Vt,diffuseRoughnessMap:Q,dispersion:Et,retroreflection:wt,iridescence:le,iridescenceMap:J,iridescenceThicknessMap:ce,sheen:Pt,sheenColorMap:ue,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:he,specularIntensityMap:Ee,transmission:De,transmissionMap:I,thicknessMap:q,gradientMap:ee,opaque:x.transparent===!1&&x.blending===Vr&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:me,alphaHash:ge,combine:x.combine,mapUv:Te&&u(x.map.channel),aoMapUv:Je&&u(x.aoMap.channel),lightMapUv:Oe&&u(x.lightMap.channel),bumpMapUv:ct&&u(x.bumpMap.channel),normalMapUv:ze&&u(x.normalMap.channel),displacementMapUv:pt&&u(x.displacementMap.channel),emissiveMapUv:gt&&u(x.emissiveMap.channel),metalnessMapUv:Ft&&u(x.metalnessMap.channel),roughnessMapUv:qt&&u(x.roughnessMap.channel),anisotropyMapUv:We&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&u(x.sheenRoughnessMap.channel),specularMapUv:Z&&u(x.specularMap.channel),specularColorMapUv:he&&u(x.specularColorMap.channel),specularIntensityMapUv:Ee&&u(x.specularIntensityMap.channel),transmissionMapUv:I&&u(x.transmissionMap.channel),thicknessMapUv:q&&u(x.thicknessMap.channel),alphaMapUv:ae&&u(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ze||Jt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Te||ae),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ze===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ne,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:we,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:Te&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:gt&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qn,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)y.push(C),y.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(y,x),f(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function f(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=p[x.type],C;if(y){let A=$i[y];C=Od.clone(A.uniforms)}else C=x.uniforms;return C}function b(x,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new N_(n,y,x,s),c.push(C),h.set(y,C)),C}function S(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function O_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function z_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ip(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,d,_,g,f){let v=n[e];return v===void 0?(v={id:p.id,object:p,geometry:u,material:d,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:g,group:f},n[e]=v):(v.id=p.id,v.object=p,v.geometry=u,v.material=d,v.materialVariant=a(p),v.groupOrder=_,v.renderOrder=p.renderOrder,v.z=g,v.group=f),e++,v}function l(p,u,d,_,g,f,v){v.reversedDepth===!0&&(g=-g);let b=o(p,u,d,_,g,f);d.transmission>0?i.push(b):d.transparent===!0?s.push(b):t.push(b)}function c(p,u,d,_,g,f){let v=o(p,u,d,_,g,f);d.transmission>0?i.unshift(v):d.transparent===!0?s.unshift(v):t.unshift(v)}function h(p,u){t.length>1&&t.sort(p||z_),i.length>1&&i.sort(u||ip),s.length>1&&s.sort(u||ip)}function m(){for(let p=e,u=n.length;p<u;p++){let d=n[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function B_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new sp,n.set(i,[a])):s>=r.length?(a=new sp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function k_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new st};break;case"SpotLight":t={position:new O,direction:new O,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function V_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var G_=0;function H_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function W_(n){let e=new k_,t=V_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new bt,a=new bt;function o(c){let h=0,m=0,p=0,u=0,d=0,_=0,g=0,f=0,v=0,b=0,S=0,E=0,T=0,x=0,y=0,C=0;c.sort(H_);for(let L=0,U=c.length;L<U;L++){let P=c[L],F=P.color,V=P.intensity,X=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Rs?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*V,m+=F.g*V,p+=F.b*V;else if(P.isSunLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,K=t.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[d]=K,i.sunShadowMap[d]=G;let _e=W.getViewportCount();for(let we=0;we<_e;we++)i.sunShadowMatrix[_+we]=W.getMatrix(we),i.sunShadowCascade[_+we]=W._cascadeData[we];_+=_e,d++}i.sun[u]=j,u++}else if(P.isDirectionalLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,K=t.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=j,g++}else if(P.isSpotLight){let j=e.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(F).multiplyScalar(V),j.distance=X,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[v]=j;let W=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,W.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[v]=W.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=G,x++}v++}else if(P.isRectAreaLight){let j=e.get(P);j.color.copy(F).multiplyScalar(V),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=j,b++}else if(P.isPointLight){let j=e.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let W=P.shadow,K=t.get(P);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,i.pointShadow[f]=K,i.pointShadowMap[f]=G,i.pointShadowMatrix[f]=P.shadow.matrix,T++}i.point[f]=j,f++}else if(P.isHemisphereLight){let j=e.get(P);j.skyColor.copy(P.color).multiplyScalar(V),j.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[S]=j,S++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=p;let A=i.hash;(A.sunLength!==u||A.directionalLength!==g||A.pointLength!==f||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==S||A.numSunShadows!==d||A.numDirectionalShadows!==E||A.numPointShadows!==T||A.numSpotShadows!==x||A.numSpotMaps!==y)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=b,i.point.length=f,i.hemi.length=S,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,A.sunLength=u,A.directionalLength=g,A.pointLength=f,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=S,A.numSunShadows=d,A.numDirectionalShadows=E,A.numPointShadows=T,A.numSpotShadows=x,A.numSpotMaps=y,i.version=G_++)}function l(c,h){let m=0,p=0,u=0,d=0,_=0,g=0,f=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let S=c[v];if(S.isSunLight){let E=i.sun[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),m++}else if(S.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),p++}else if(S.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(S.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),u++}else if(S.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function rp(n){let e=new W_(n),t=[],i=[],s=[];function r(m){h.camera=m,t.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){i.push(m)}function l(){e.setup(t),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rp(n),e.set(s,[o])):r>=a.length?(o=new rp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Y_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Z_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ap=new bt,Za=new O,Mu=new O;function J_(n,e,t){let i=new Qs,s=new nt,r=new nt,a=new Rt,o=new Ml,l=new Sl,c={},h=t.maxTextureSize,m={[Es]:yn,[yn]:Es,[Qn]:Qn},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:q_,fragmentShader:$_}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new dn;d.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let f=this.type;this.render=function(T,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===id&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(tr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=f!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=T.length;F<V;F++){let X=T[F],G=X.shadow;if(G===void 0){qe("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===kr){if(X.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new On(s.x,s.y,{format:Rs,type:Mi,minFilter:fn,magFilter:fn,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new ls(s.x,s.y,ti),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=zi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Gt,G.map.depthTexture.magFilter=Gt}else X.isPointLight?(G.map=new Ka(s.x),G.map.depthTexture=new Ia(s.x,yi)):(G.map=new On(s.x,s.y),G.map.depthTexture=new ls(s.x,s.y,yi)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=zi,this.type===za?(G.map.depthTexture.compareFunction=W?au:ru,G.map.depthTexture.minFilter=fn,G.map.depthTexture.magFilter=fn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Gt,G.map.depthTexture.magFilter=Gt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,y);let _e=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let we=0;we<K;we++){let Ke=G.getCamera(we);if(X.isPointLight){let $=G.camera,pe=G.matrix,Se=X.distance||$.far;Se!==$.far&&($.far=Se,$.updateProjectionMatrix()),Za.setFromMatrixPosition(X.matrixWorld),$.position.copy(Za),Mu.copy($.position),Mu.add(Y_[we]),$.up.copy(Z_[we]),$.lookAt(Mu),$.updateMatrixWorld(),pe.makeTranslation(-Za.x,-Za.y,-Za.z),ap.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ap,$.coordinateSystem,$.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,we),n.clear();else{we===0&&(n.setRenderTarget(G.map),n.clear());let $=G.getViewport(we);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}i=G.getFrustum(we),S(x,y,Ke,X,_e,this.type)}G.isPointLightShadow!==!0&&this.type===kr&&v(G,y),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(C,A,L)};function v(T,x){let y=e.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new On(s.x,s.y,{format:Rs,type:Mi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,y,p,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,y,u,_,null)}function b(T,x,y,C){let A=null,L=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=y.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,P=x.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let V=F[P];V===void 0&&(V=A.clone(),F[P]=V,x.addEventListener("dispose",E)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,C===kr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:m[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=y}return A}function S(T,x,y,C,A,L){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===kr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let F=e.update(T),V=T.material;if(Array.isArray(V)){let X=F.groups;for(let G=0,j=X.length;G<j;G++){let W=X[G],K=V[W.materialIndex];if(K&&K.visible){let _e=b(T,K,C,L);T.onBeforeShadow(n,T,x,y,F,_e,W),n.renderBufferDirect(y,null,F,_e,T,W),T.onAfterShadow(n,T,x,y,F,_e,W)}}}else if(V.visible){let X=b(T,V,C,L);T.onBeforeShadow(n,T,x,y,F,X,null),n.renderBufferDirect(y,null,F,X,T,null),T.onAfterShadow(n,T,x,y,F,X,null)}}let P=T.children;for(let F=0,V=P.length;F<V;F++)S(P[F],x,y,C,A,L)}function E(T){T.target.removeEventListener("dispose",E);for(let y in c){let C=c[y],A=T.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function K_(n,e){function t(){let I=!1,q=new Rt,ee=null,ae=new Rt(0,0,0,0);return{setMask:function(me){ee!==me&&!I&&(n.colorMask(me,me,me,me),ee=me)},setLocked:function(me){I=me},setClear:function(me,ge,Ve,te,tt){tt===!0&&(me*=te,ge*=te,Ve*=te),q.set(me,ge,Ve,te),ae.equals(q)===!1&&(n.clearColor(me,ge,Ve,te),ae.copy(q))},reset:function(){I=!1,ee=null,ae.set(-1,0,0,0)}}}function i(){let I=!1,q=!1,ee=null,ae=null,me=null;return{setReversed:function(ge){if(q!==ge){let Ve=e.get("EXT_clip_control");ge?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),q=ge;let te=me;me=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(ge){ge?ne(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ge){ee!==ge&&!I&&(n.depthMask(ge),ee=ge)},setFunc:function(ge){if(q&&(ge=Ud[ge]),ae!==ge){switch(ge){case il:n.depthFunc(n.NEVER);break;case sl:n.depthFunc(n.ALWAYS);break;case rl:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case al:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case ll:n.depthFunc(n.GREATER);break;case cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=ge}},setLocked:function(ge){I=ge},setClear:function(ge){me!==ge&&(me=ge,q&&(ge=1-ge),n.clearDepth(ge))},reset:function(){I=!1,ee=null,ae=null,me=null,q=!1}}}function s(){let I=!1,q=null,ee=null,ae=null,me=null,ge=null,Ve=null,te=null,tt=null;return{setTest:function(Ie){I||(Ie?ne(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Ie){q!==Ie&&!I&&(n.stencilMask(Ie),q=Ie)},setFunc:function(Ie,xe,it){(ee!==Ie||ae!==xe||me!==it)&&(n.stencilFunc(Ie,xe,it),ee=Ie,ae=xe,me=it)},setOp:function(Ie,xe,it){(ge!==Ie||Ve!==xe||te!==it)&&(n.stencilOp(Ie,xe,it),ge=Ie,Ve=xe,te=it)},setLocked:function(Ie){I=Ie},setClear:function(Ie){tt!==Ie&&(n.clearStencil(Ie),tt=Ie)},reset:function(){I=!1,q=null,ee=null,ae=null,me=null,ge=null,Ve=null,te=null,tt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},m={},p={},u=new WeakMap,d=[],_=null,g=!1,f=null,v=null,b=null,S=null,E=null,T=null,x=null,y=new st(0,0,0),C=0,A=!1,L=null,U=null,P=null,F=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let K=null,_e={},we=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),$=new Rt().fromArray(we),pe=new Rt().fromArray(Ke);function Se(I,q,ee,ae){let me=new Uint8Array(4),ge=n.createTexture();n.bindTexture(I,ge),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<ee;Ve++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(q+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ge}let Le={};Le[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc(Nr),ze(!1),pt(Oh),ne(n.CULL_FACE),Oe(tr);function ne(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function ye(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function je(I,q){return I===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===q&&p[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),p[n.DRAW_FRAMEBUFFER]=q,p[n.READ_FRAMEBUFFER]=q,!0):p[I]===q?!1:(n.bindFramebuffer(I,q),p[I]=q,!0)}function Te(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),p[I]||null}function Qe(I,q){let ee=d,ae=!1;if(I){ee=u.get(q),ee===void 0&&(ee=[],u.set(q,ee));let me=I.textures;if(ee.length!==me.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Ve=me.length;ge<Ve;ge++)ee[ge]=n.COLOR_ATTACHMENT0+ge;ee.length=me.length,ae=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ee)}function et(I){return _!==I?(n.useProgram(I),_=I,!0):!1}let Ne={[nr]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[rd]:n.FUNC_REVERSE_SUBTRACT};Ne[ad]=n.MIN,Ne[od]=n.MAX;let Je={[ld]:n.ZERO,[Ol]:n.ONE,[cd]:n.SRC_COLOR,[Vh]:n.SRC_ALPHA,[md]:n.SRC_ALPHA_SATURATE,[dd]:n.DST_COLOR,[ud]:n.DST_ALPHA,[hd]:n.ONE_MINUS_SRC_COLOR,[Ba]:n.ONE_MINUS_SRC_ALPHA,[pd]:n.ONE_MINUS_DST_COLOR,[fd]:n.ONE_MINUS_DST_ALPHA,[gd]:n.CONSTANT_COLOR,[xd]:n.ONE_MINUS_CONSTANT_COLOR,[vd]:n.CONSTANT_ALPHA,[_d]:n.ONE_MINUS_CONSTANT_ALPHA};function Oe(I,q,ee,ae,me,ge,Ve,te,tt,Ie){if(I===tr){g===!0&&(ye(n.BLEND),g=!1);return}if(g===!1&&(ne(n.BLEND),g=!0),I!==Fl){if(I!==f||Ie!==A){if((v!==nr||E!==nr)&&(n.blendEquation(n.FUNC_ADD),v=nr,E=nr),Ie)switch(I){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zh:n.blendFunc(n.ONE,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ge("WebGLState: Invalid blending: ",I);break}else switch(I){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bh:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",I);break}b=null,S=null,T=null,x=null,y.set(0,0,0),C=0,f=I,A=Ie}return}me=me||q,ge=ge||ee,Ve=Ve||ae,(q!==v||me!==E)&&(n.blendEquationSeparate(Ne[q],Ne[me]),v=q,E=me),(ee!==b||ae!==S||ge!==T||Ve!==x)&&(n.blendFuncSeparate(Je[ee],Je[ae],Je[ge],Je[Ve]),b=ee,S=ae,T=ge,x=Ve),(te.equals(y)===!1||tt!==C)&&(n.blendColor(te.r,te.g,te.b,tt),y.copy(te),C=tt),f=I,A=!1}function ct(I,q){I.side===Qn?ye(n.CULL_FACE):ne(n.CULL_FACE);let ee=I.side===yn;q&&(ee=!ee),ze(ee),I.blending===Vr&&I.transparent===!1?Oe(tr):Oe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ae=I.stencilWrite;o.setTest(ae),ae&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function pt(I){I!==td?(ne(n.CULL_FACE),I!==U&&(I===Oh?n.cullFace(n.BACK):I===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),U=I}function gt(I){I!==P&&(G&&n.lineWidth(I),P=I)}function Ft(I,q,ee){I?(ne(n.POLYGON_OFFSET_FILL),(F!==q||V!==ee)&&(F=q,V=ee,a.getReversed()&&(q=-q,ee=-ee),n.polygonOffset(q,ee))):ye(n.POLYGON_OFFSET_FILL)}function qt(I){I?ne(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function Jt(I){I===void 0&&(I=n.TEXTURE0+X-1),K!==I&&(n.activeTexture(I),K=I)}function D(I,q,ee){ee===void 0&&(K===null?ee=n.TEXTURE0+X-1:ee=K);let ae=_e[ee];ae===void 0&&(ae={type:void 0,texture:void 0},_e[ee]=ae),(ae.type!==I||ae.texture!==q)&&(K!==ee&&(n.activeTexture(ee),K=ee),n.bindTexture(I,q||Le[I]),ae.type=I,ae.texture=q)}function Vt(){let I=_e[K];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function le(){try{n.texSubImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function M(){try{n.texStorage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function z(){try{n.texImage2D(...arguments)}catch(I){Ge("WebGLState:",I)}}function Q(){try{n.texImage3D(...arguments)}catch(I){Ge("WebGLState:",I)}}function J(I){return m[I]!==void 0?m[I]:n.getParameter(I)}function ce(I,q){m[I]!==q&&(n.pixelStorei(I,q),m[I]=q)}function ue(I){$.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Y(I){pe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function Z(I,q){let ee=c.get(q);ee===void 0&&(ee=new WeakMap,c.set(q,ee));let ae=ee.get(I);ae===void 0&&(ae=n.getUniformBlockIndex(q,I.name),n.uniformBlockBinding(q,ae,ae),ee.set(I,ae))}function he(I,q,ee){let me=c.get(q).get(I);l[me]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,ee),l[me]=ee)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},m={},K=null,_e={},p={},l={},u=new WeakMap,d=[],_=null,g=!1,f=null,v=null,b=null,S=null,E=null,T=null,x=null,y=new st(0,0,0),C=0,A=!1,L=null,U=null,P=null,F=null,V=null,$.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:ye,bindFramebuffer:je,getBoundFramebuffer:Te,drawBuffers:Qe,useProgram:et,setBlending:Oe,setMaterial:ct,setFlipSided:ze,setCullFace:pt,setLineWidth:gt,setPolygonOffset:Ft,setScissorTest:qt,activeTexture:Jt,bindTexture:D,unbindTexture:Vt,compressedTexImage2D:Et,compressedTexImage3D:wt,texImage2D:z,texImage3D:Q,pixelStorei:ce,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:he,texStorage2D:R,texStorage3D:M,texSubImage2D:le,texSubImage3D:Pt,compressedTexSubImage2D:De,compressedTexSubImage3D:We,scissor:ue,viewport:Y,reset:Ee}}function j_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,m=new Set,p,u=new WeakMap,d=new Set,_=new FinalizationRegistry(R=>d.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,M){return g?new OffscreenCanvas(R,M):ba("canvas")}function v(R,M,z){let Q=1,J=We(R);if((J.width>z||J.height>z)&&(Q=z/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(Q*J.width),ue=Math.floor(Q*J.height);p===void 0&&(p=f(ce,ue));let Y=M?f(ce,ue):p;return Y.width=ce,Y.height=ue,Y.getContext("2d").drawImage(R,0,0,ce,ue),qe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ce+"x"+ue+")."),Y}else return"data"in R&&qe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function b(R){return R.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,M,z,Q,J,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ue;Q&&(ue=e.get("EXT_texture_norm16"),ue||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8),z===n.UNSIGNED_SHORT&&ue&&(Y=ue.R16_EXT),z===n.SHORT&&ue&&(Y=ue.R16_SNORM_EXT)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),M===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8),z===n.UNSIGNED_SHORT&&ue&&(Y=ue.RG16_EXT),z===n.SHORT&&ue&&(Y=ue.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),M===n.RGB&&(z===n.UNSIGNED_SHORT&&ue&&(Y=ue.RGB16_EXT),z===n.SHORT&&ue&&(Y=ue.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),M===n.RGBA){let Z=ce?Ma:ut.getTransfer(J);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=Z===St?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ue&&(Y=ue.RGBA16_EXT),z===n.SHORT&&ue&&(Y=ue.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(R,M){let z;return R?M===null||M===yi||M===ir?z=n.DEPTH24_STENCIL8:M===ti?z=n.DEPTH32F_STENCIL8:M===Gr&&(z=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===yi||M===ir?z=n.DEPTH_COMPONENT24:M===ti?z=n.DEPTH_COMPONENT32F:M===Gr&&(z=n.DEPTH_COMPONENT16),z}function y(R,M){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gt&&R.minFilter!==fn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){let M=new WeakRef(R);i.get(R).__ref=M,d.add(M),_.register(R,M,M)}function A(R){let M=i.get(R).__ref;M!==void 0&&(d.delete(M),_.unregister(M))}function L(R){P(R.target)}function U(R){F(R.target)}function P(R){R.removeEventListener("dispose",L),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&m.delete(R)}function F(R){R.removeEventListener("dispose",U),A(R),j(R)}function V(){for(let R of d){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):P(M))}d.clear(),m.clear()}function X(R){let M=i.get(R);if(M.__webglInit===void 0)return;let z=R.source,Q=u.get(z);if(Q){let J=Q[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(R),Object.keys(Q).length===0&&u.delete(z)}i.remove(R)}function G(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let z=R.source,Q=u.get(z);delete Q[M.__cacheKey],a.memory.textures--}function j(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&P(z),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ce=0;ce<M.__webglFramebuffer[J].length;ce++)n.deleteFramebuffer(M.__webglFramebuffer[J][ce]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q=R.textures;for(let J=0,ce=Q.length;J<ce;J++){let ue=i.get(Q[J]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(Q[J])}i.remove(R)}let W=0;function K(){W=0}function _e(){return W}function we(R){W=R}function Ke(){let R=W;return R>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function $(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function pe(R,M){let z=i.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let Q=R.image;if(Q===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(z,R,M);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function Se(R,M){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Oe(z,R,M);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function Le(R,M){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Oe(z,R,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function ne(R,M){let z=i.get(R);if(R.version>0&&z.__version!==R.version){ct(z,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}let ye={[Dr]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[hl]:n.MIRRORED_REPEAT},je={[Gt]:n.NEAREST,[zl]:n.NEAREST_MIPMAP_NEAREST,[Kh]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Sd]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},Te={[Ed]:n.NEVER,[ou]:n.ALWAYS,[Ad]:n.LESS,[ru]:n.LEQUAL,[Rd]:n.EQUAL,[au]:n.GEQUAL,[Cd]:n.GREATER,[Id]:n.NOTEQUAL};function Qe(R,M){let z=M.magFilter,Q=M.minFilter;if(M.type===ti&&M.format!==zi&&M.format!==Xi&&e.has("OES_texture_float_linear")===!1&&((z!==Gt||Q!==Gt&&Q!==zl)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Gt,Q=Q!==Gt&&Q!==fn&&M.mipmaps.length>0?zl:Gt),n.texParameteri(R,n.TEXTURE_WRAP_S,ye[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ye[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ye[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,je[z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,je[Q]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gt||M.minFilter!==Kh&&M.minFilter!==Wi||M.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function et(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L),C(M));let Q=M.source,J=u.get(Q);J===void 0&&(J={},u.set(Q,J));let ce=$(M);if(ce!==R.__cacheKey){J[ce]===void 0&&(J[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[ce].usedTimes++;let ue=J[R.__cacheKey];ue!==void 0&&(J[R.__cacheKey].usedTimes--,ue.usedTimes===0&&G(M)),R.__cacheKey=ce,R.__webglTexture=J[ce].texture}return z}function Ne(R,M,z){return Math.floor(Math.floor(R/z)/M)}function Je(R,M,z,Q){let ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,z,Q,M.data);else{ce.sort((Ee,I)=>Ee.start-I.start);let ue=0;for(let Ee=1;Ee<ce.length;Ee++){let I=ce[ue],q=ce[Ee],ee=I.start+I.count,ae=Ne(q.start,M.width,4),me=Ne(I.start,M.width,4);q.start<=ee+1&&ae===me&&Ne(q.start+q.count-1,M.width,4)===ae?I.count=Math.max(I.count,q.start+q.count-I.start):(++ue,ce[ue]=q)}ce.length=ue+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ee=0,I=ce.length;Ee<I;Ee++){let q=ce[Ee],ee=Math.floor(q.start/4),ae=Math.ceil(q.count/4),me=ee%M.width,ge=Math.floor(ee/M.width),Ve=ae,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,me,ge,Ve,te,z,Q,M.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Oe(R,M,z){let Q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=n.TEXTURE_3D);let J=et(R,M),ce=M.source;t.bindTexture(Q,R.__webglTexture,n.TEXTURE0+z);let ue=i.get(ce);if(ce.version!==ue.__version||J===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let te=ut.getPrimaries(ut.workingColorSpace),tt=M.colorSpace===bi?null:ut.getPrimaries(M.colorSpace),Ie=M.colorSpace===bi||te===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=v(M.image,!1,s.maxTextureSize);Z=De(M,Z);let he=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),I=T(M.internalFormat,he,Ee,M.normalized,M.colorSpace,M.isVideoTexture);Qe(Q,M);let q,ee=M.mipmaps,ae=M.isVideoTexture!==!0,me=ue.__version===void 0||J===!0,ge=ce.dataReady,Ve=y(M,Z);if(M.isDepthTexture)I=x(M.format===Xi,M.type),me&&(ae?t.texStorage2D(n.TEXTURE_2D,1,I,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,I,Z.width,Z.height,0,he,Ee,null));else if(M.isDataTexture)if(ee.length>0){ae&&me&&t.texStorage2D(n.TEXTURE_2D,Ve,I,ee[0].width,ee[0].height);for(let te=0,tt=ee.length;te<tt;te++)q=ee[te],ae?ge&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,q.width,q.height,he,Ee,q.data):t.texImage2D(n.TEXTURE_2D,te,I,q.width,q.height,0,he,Ee,q.data);M.generateMipmaps=!1}else ae?(me&&t.texStorage2D(n.TEXTURE_2D,Ve,I,Z.width,Z.height),ge&&Je(M,Z,he,Ee)):t.texImage2D(n.TEXTURE_2D,0,I,Z.width,Z.height,0,he,Ee,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,I,ee[0].width,ee[0].height,Z.depth);for(let te=0,tt=ee.length;te<tt;te++)if(q=ee[te],M.format!==Si)if(he!==null)if(ae){if(ge)if(M.layerUpdates.size>0){let Ie=pu(q.width,q.height,M.format,M.type);for(let xe of M.layerUpdates){let it=q.data.subarray(xe*Ie/q.data.BYTES_PER_ELEMENT,(xe+1)*Ie/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,xe,q.width,q.height,1,he,it)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Z.depth,he,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,I,q.width,q.height,Z.depth,0,q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Z.depth,he,Ee,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,I,q.width,q.height,Z.depth,0,he,Ee,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&me&&t.texStorage2D(n.TEXTURE_2D,Ve,I,ee[0].width,ee[0].height);for(let te=0,tt=ee.length;te<tt;te++)q=ee[te],M.format!==Si?he!==null?ae?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,q.width,q.height,he,q.data):t.compressedTexImage2D(n.TEXTURE_2D,te,I,q.width,q.height,0,q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ge&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,q.width,q.height,he,Ee,q.data):t.texImage2D(n.TEXTURE_2D,te,I,q.width,q.height,0,he,Ee,q.data)}else if(M.isDataArrayTexture)if(ae){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,I,Z.width,Z.height,Z.depth),ge)if(M.layerUpdates.size>0){let te=pu(Z.width,Z.height,M.format,M.type);for(let tt of M.layerUpdates){let Ie=Z.data.subarray(tt*te/Z.data.BYTES_PER_ELEMENT,(tt+1)*te/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,Z.width,Z.height,1,he,Ee,Ie)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,he,Ee,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,he,Ee,Z.data);else if(M.isData3DTexture)ae?(me&&t.texStorage3D(n.TEXTURE_3D,Ve,I,Z.width,Z.height,Z.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,he,Ee,Z.data)):t.texImage3D(n.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,he,Ee,Z.data);else if(M.isFramebufferTexture){if(me)if(ae)t.texStorage2D(n.TEXTURE_2D,Ve,I,Z.width,Z.height);else{let te=Z.width,tt=Z.height;for(let Ie=0;Ie<Ve;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,I,te,tt,0,he,Ee,null),te>>=1,tt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let te=n.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==te){te.appendChild(Z),m.add(M),te.onpaint=it=>{let en=it.changedElements;for(let fi of m)en.includes(fi.image)&&(fi.needsUpdate=!0)},te.requestPaint();return}let tt;try{tt=te.getElementImageDefaultSize(Z)}catch(it){if(it.name!=="InvalidStateError")throw it;te.requestPaint();return}let Ie=Math.ceil(tt.width),xe=Math.ceil(tt.height);if(Ie===0||xe===0)return;(me||R.__width!==Ie||R.__height!==xe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ie,xe,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ie,R.__height=xe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Ie,height:xe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ae&&me){let te=We(ee[0]);t.texStorage2D(n.TEXTURE_2D,Ve,I,te.width,te.height)}for(let te=0,tt=ee.length;te<tt;te++)q=ee[te],ae?ge&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,he,Ee,q):t.texImage2D(n.TEXTURE_2D,te,I,he,Ee,q);M.generateMipmaps=!1}else if(ae){if(me){let te=We(Z);t.texStorage2D(n.TEXTURE_2D,Ve,I,te.width,te.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Ee,Z)}else t.texImage2D(n.TEXTURE_2D,0,I,he,Ee,Z);b(M)&&M.mipmapsAutoUpdate===!0&&S(Q),ue.__version=ce.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ct(R,M,z){if(M.image.length!==6)return;let Q=et(R,M),J=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let ce=i.get(J);if(J.version!==ce.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);let ue=ut.getPrimaries(ut.workingColorSpace),Y=M.colorSpace===bi?null:ut.getPrimaries(M.colorSpace),Z=M.colorSpace===bi||ue===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,Ee=M.image[0]&&M.image[0].isDataTexture,I=[];for(let xe=0;xe<6;xe++)!he&&!Ee?I[xe]=v(M.image[xe],!0,s.maxCubemapSize):I[xe]=Ee?M.image[xe].image:M.image[xe],I[xe]=De(M,I[xe]);let q=I[0],ee=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),me=T(M.internalFormat,ee,ae,M.normalized,M.colorSpace),ge=M.isVideoTexture!==!0,Ve=ce.__version===void 0||Q===!0,te=J.dataReady,tt=y(M,q);Qe(n.TEXTURE_CUBE_MAP,M);let Ie;if(M.isDepthTexture){if(me=x(M.format===Xi,M.type),Ve)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,q.width,q.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,q.width,q.height,0,ee,ae,null)}else if(he){ge&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,me,q.width,q.height);for(let xe=0;xe<6;xe++){Ie=I[xe].mipmaps;for(let it=0;it<Ie.length;it++){let en=Ie[it];M.format!==Si?ee!==null?ge?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,en.width,en.height,ee,en.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,me,en.width,en.height,0,en.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,en.width,en.height,ee,ae,en.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,me,en.width,en.height,0,ee,ae,en.data)}}}else{if(Ie=M.mipmaps,ge&&Ve){Ie.length>0&&tt++;let xe=We(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Ee){ge?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,I[xe].width,I[xe].height,ee,ae,I[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,I[xe].width,I[xe].height,0,ee,ae,I[xe].data);for(let it=0;it<Ie.length;it++){let fi=Ie[it].image[xe].image;ge?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,fi.width,fi.height,ee,ae,fi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,me,fi.width,fi.height,0,ee,ae,fi.data)}}else{ge?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ee,ae,I[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,ee,ae,I[xe]);for(let it=0;it<Ie.length;it++){let en=Ie[it];ge?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,ee,ae,en.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,me,ee,ae,en.image[xe])}}}b(M)&&M.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ce.__version=J.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ze(R,M,z,Q,J,ce){let ue=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),Z=T(z.internalFormat,ue,Y,z.normalized,z.colorSpace),he=i.get(M),Ee=i.get(z);if(Ee.__renderTarget=M,!he.__hasExternalTextures){let I=Math.max(1,M.width>>ce),q=Math.max(1,M.height>>ce);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,ce,Z,I,q,M.depth,0,ue,Y,null):t.texImage2D(J,ce,Z,I,q,0,ue,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),le(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,J,Ee.__webglTexture,0,wt(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,J,Ee.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(R,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let Q=M.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,ce=x(M.stencilBuffer,J),ue=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(M),ce,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(M),ce,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ce,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,R)}else{let Q=M.textures;for(let J=0;J<Q.length;J++){let ce=Q[J],ue=r.convert(ce.format,ce.colorSpace),Y=r.convert(ce.type),Z=T(ce.internalFormat,ue,Y,ce.normalized,ce.colorSpace);le(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(M),Z,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(M),Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(R,M,z){let Q=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);J.__renderTarget=M;let ce=Q?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||ce.width!==M.width||ce.height!==M.height)&&(ce.width=M.width,ce.height=M.height,M.depthTexture.needsUpdate=!0),Q?ne(M.depthTexture,0):pe(M.depthTexture,0);let ue=J.__webglTexture,Y=wt(M),Z=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,he=M.depthTexture.format===Xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===zi)le(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Z,ue,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,he,Z,ue,0);else if(M.depthTexture.format===Xi)le(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,Z,ue,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,he,Z,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(R){let M=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=Q}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let Q=0;Q<6;Q++)gt(M.__webglFramebuffer[Q],R,Q);else R.texture.mipmaps.length>0?gt(M.__webglFramebuffer[0],R,0):gt(M.__webglFramebuffer,R,0);else if(z){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=n.createRenderbuffer(),pt(M.__webglDepthbuffer[Q],R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),pt(M.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(R,M,z){let Q=i.get(R);M!==void 0&&ze(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ft(R)}function Jt(R){let M=R.texture,z=i.get(R),Q=i.get(M);R.addEventListener("dispose",U),C(R);let J=R.textures,ce=R.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(ue||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=M.version,a.memory.textures++),ce){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let Z=0;Z<M.mipmaps.length;Z++)z.__webglFramebuffer[Y][Z]=n.createFramebuffer()}else z.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)z.__webglFramebuffer[Y]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ue)for(let Y=0,Z=J.length;Y<Z;Y++){let he=i.get(J[Y]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&le(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let Z=J[Y];z.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let he=r.convert(Z.format,Z.colorSpace),Ee=r.convert(Z.type),I=T(Z.internalFormat,he,Ee,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),q=wt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)ze(z.__webglFramebuffer[Y][Z],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ze(z.__webglFramebuffer[Y],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Y=0,Z=J.length;Y<Z;Y++){let he=J[Y],Ee=i.get(he),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Ee.__webglTexture),Qe(I,he),ze(z.__webglFramebuffer,R,he,n.COLOR_ATTACHMENT0+Y,I,0),b(he)&&S(I)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,Q.__webglTexture),Qe(Y,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)ze(z.__webglFramebuffer[Z],R,M,n.COLOR_ATTACHMENT0,Y,Z);else ze(z.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,Y,0);b(M)?S(Y):M.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ft(R)}function D(R){let M=R.textures;for(let z=0,Q=M.length;z<Q;z++){let J=M[z];if(b(J)&&J.mipmapsAutoUpdate===!0){let ce=E(R),ue=i.get(J).__webglTexture;t.bindTexture(ce,ue),S(ce),t.unbindTexture()}}}let Vt=[];function Et(R){if(R.samples>0){if(le(R)===!1){let M=R.textures,z=R.width,Q=R.height,J=n.COLOR_BUFFER_BIT,ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(R),Y=M.length>1;if(Y)for(let he=0;he<M.length;he++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let he=0;he<M.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[he]);let Ee=i.get(M[he]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ee,0)}n.blitFramebuffer(0,0,z,Q,0,0,z,Q,J,n.NEAREST),l===!0&&(Vt.length=0,Vt.push(n.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Vt.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let he=0;he<M.length;he++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ue.__webglColorRenderbuffer[he]);let Ee=i.get(M[he]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,Ee,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function wt(R){return Math.min(s.maxSamples,R.samples)}function le(R){let M=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function De(R,M){let z=R.colorSpace,Q=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==ya&&z!==bi&&(ut.getTransfer(z)===St?(Q!==Si||J!==ei)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",z)),M}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ke,this.resetTextureUnits=K,this.getTextureUnits=_e,this.setTextureUnits=we,this.setTexture2D=pe,this.setTexture2DArray=Se,this.setTexture3D=Le,this.setTextureCube=ne,this.rebindTextures=qt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=le,this.dispose=V}function Q_(n,e){function t(i,s=bi){let r,a=ut.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===Si)return n.RGBA;if(i===zi)return n.DEPTH_COMPONENT;if(i===Xi)return n.DEPTH_STENCIL;if(i===Hr)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===Rs)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===Ga||i===Ha||i===Wa||i===Xa)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===ql||i===$l||i===Yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===qa||i===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zl||i===Jl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jl)return r.COMPRESSED_R11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return r.COMPRESSED_RG11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===gc||i===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===_c||i===$a||i===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pn({vertexShader:e1,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,p=null,u=null,d=null,_=typeof XRWebGLBinding<"u",g=new Cu,f={},v=t.getContextAttributes(),b=null,S=null,E=[],T=[],x=new nt,y=null,C=null,A=new Rn;A.viewport=new Rt;let L=new Rn;L.viewport=new Rt;let U=[A,L],P=new Dl,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=E[$];return pe===void 0&&(pe=new Or,E[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=E[$];return pe===void 0&&(pe=new Or,E[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=E[$];return pe===void 0&&(pe=new Or,E[$]=pe),pe.getHandSpace()};function X($){let pe=T.indexOf($.inputSource);if(pe===-1)return;let Se=E[pe];Se!==void 0&&(Se.update($.inputSource,$.frame,c||a),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let $=0;$<E.length;$++){let pe=T[$];pe!==null&&(T[$]=null,E[$].disconnect(pe))}F=null,V=null,g.reset();for(let $ in f)delete f[$];if(e.setRenderTarget(b),u=null,p=null,m=null,s=null,S=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Le=null,ne=null;v.depth&&(ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Xi:zi,Le=v.stencil?ir:yi);let ye={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(ye),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new On(p.textureWidth,p.textureHeight,{format:Si,type:ei,depthTexture:new ls(p.textureWidth,p.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new On(u.framebufferWidth,u.framebufferHeight,{format:Si,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ke.setContext(s),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j($){for(let pe=0;pe<$.removed.length;pe++){let Se=$.removed[pe],Le=T.indexOf(Se);Le>=0&&(T[Le]=null,E[Le].disconnect(Se))}for(let pe=0;pe<$.added.length;pe++){let Se=$.added[pe],Le=T.indexOf(Se);if(Le===-1){for(let ye=0;ye<E.length;ye++)if(ye>=T.length){T.push(Se),Le=ye;break}else if(T[ye]===null){T[ye]=Se,Le=ye;break}if(Le===-1)break}let ne=E[Le];ne&&ne.connect(Se)}}function W($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let pe=$.near,Se=$.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),P.near=L.near=A.near=pe,P.far=L.far=A.far=Se,(F!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,V=P.far),P.layers.mask=$.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Le=$.parent,ne=P.cameras;W(P,Le);for(let ye=0;ye<ne.length;ye++)W(ne[ye],Le);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),K($,P,Le)};function K($,pe,Se){Se===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=fl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return f[$]};let _e=null;function we($,pe){if(h=pe.getViewerPose(c||a),d=pe,h!==null){let Se=h.views;u!==null&&(e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S));let Le=!1;Se.length!==P.cameras.length&&(P.cameras.length=0,Le=!0);for(let Te=0;Te<Se.length;Te++){let Qe=Se[Te],et=null;if(u!==null)et=u.getViewport(Qe);else{let Je=m.getViewSubImage(p,Qe);et=Je.viewport,Te===0&&(e.setRenderTargetTextures(S,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(S))}let Ne=U[Te];Ne===void 0&&(Ne=new Rn,Ne.layers.enable(Te),Ne.viewport=new Rt,U[Te]=Ne),Ne.matrix.fromArray(Qe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Qe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(et.x,et.y,et.width,et.height),Te===0&&(P.matrix.copy(Ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Le===!0&&P.cameras.push(Ne)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();let Te=m.getDepthInformation(Se[0]);Te&&Te.isValid&&Te.texture&&g.init(Te,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),m=i.getBinding();for(let Te=0;Te<Se.length;Te++){let Qe=Se[Te].camera;if(Qe){let et=f[Qe];et||(et=new Pa,f[Qe]=et);let Ne=m.getCameraImage(Qe);et.sourceTexture=Ne}}}}for(let Se=0;Se<E.length;Se++){let Le=T[Se],ne=E[Se];Le!==null&&ne!==void 0&&ne.update(Le,pe,c||a)}_e&&_e($,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),d=null}let Ke=new op;Ke.setAnimationLoop(we),this.setAnimationLoop=function($){_e=$},this.dispose=function(){}}},n1=new bt,xp=new $e;xp.set(-1,0,0,0,1,0,0,0,1);function i1(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,uu(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,v,b,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),m(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&u(g,f,S)):f.isMeshMatcapMaterial?(r(g,f),d(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,v,b):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===yn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===yn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=e.get(f),b=v.envMap,S=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xp),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=b*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function m(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function u(g,f,v){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===yn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s1(n,e,t,i){let s={},r={};function a(v,b){let S=b.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,b){let S=s[v.id];S===void 0&&(d(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let E=b.program;i.updateUBOMapping(v,E);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let b=n.createBuffer(),S=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],S=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,x=S.length;T<x;T++){let y=S[T];if(Array.isArray(y))for(let C=0,A=y.length;C<A;C++)h(y[C],T,C,E);else h(y,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,S,E){if(p(v,b,S,E)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let C=0;C<x.length;C++){let A=x[C],L=_(A,!0);m(A,v.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function m(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function p(v,b,S,E){let T=v.value,x=b+"_"+S;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let y=E[x],C=!1;for(let A=0;A<T.length;A++)u(T[A],y,A)===!0&&(C=!0);return C}return u(T,E,x)}function u(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let E=b[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function d(v){let b=v.uniforms,S=0,E=16;for(let x=0,y=b.length;x<y;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,L=C.length;A<L;A++){let U=C[A],P=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(b[x])||Array.isArray(U.value),V=S;for(let G=0,j=P.length;G<j;G++){let W=P[G],K=_(W,F),_e=S%E,we=_e%K.boundary,Ke=_e+we;S+=we,Ke!==0&&E-Ke<K.storage&&(S+=E-Ke),G===0&&(V=S),S+=K.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((S-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let T=S%E;return T>0&&(S+=E-T),v.__size=S,v.__cache={},this}function _(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let b=v.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function a1(){return qi===null&&(qi=new Ms(r1,16,16,Rs,Mi),qi.name="DFG_LUT",qi.minFilter=fn,qi.magFilter=fn,qi.wrapS=Fi,qi.wrapT=Fi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Ac=class{constructor(e={}){let{canvas:t=Ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:u=ei}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let _=u,g=new Set([Wl,Hl,Gl]),f=new Set([ei,yi,Gr,ir,kl,Vl]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,x=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,P=null,F=null,V=null;this._outputColorSpace=Kn;let X=0,G=0,j=null,W=-1,K=null,_e=new Rt,we=new Rt,Ke=null,$=new st(0),pe=0,Se=t.width,Le=t.height,ne=1,ye=null,je=null,Te=new Rt(0,0,Se,Le),Qe=new Rt(0,0,Se,Le),et=!1,Ne=new Qs,Je=new vl,Oe=!1,ct=!1,ze=new bt,pt=new O,gt=new Rt,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Jt(){return j===null?ne:1}let D=i;function Vt(w,N){return t.getContext(w,N)}let Et,wt,le,Pt,De,We,R,M,z,Q,J,ce,ue,Y,Z,he,Ee,I,q,ee,ae,me,ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",xe,!1),D===null){let N="webgl2";if(D=Vt(N,w),D===null)throw Vt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(w){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ge("WebGLRenderer: "+w.message),w}function Ve(){Et=new xv(D),Et.init(),ae=new Q_(D,Et),wt=new av(D,Et,e,ae),le=new K_(D,Et),wt.reversedDepthBuffer&&p&&le.buffers.depth.setReversed(!0),P=D.createFramebuffer(),F=D.createFramebuffer(),V=D.createFramebuffer(),Pt=new yv(D),De=new O_,We=new j_(D,Et,le,De,wt,ae,Pt),R=new gv(A),M=new _0(D),me=new sv(D,M),z=new vv(D,M,Pt,me),Q=new Sv(D,z,M,me,Pt),I=new Mv(D,wt,We),Z=new ov(De),J=new F_(A,R,Et,wt,me,Z),ce=new i1(A,De),ue=new B_,Y=new X_(Et),Ee=new iv(A,R,le,Q,d,l),he=new J_(A,Q,wt),ge=new s1(D,Pt,wt,le),q=new rv(D,Et,Pt),ee=new _v(D,Et,Pt),Pt.programs=J.programs,A.capabilities=wt,A.extensions=Et,A.properties=De,A.renderLists=ue,A.shadowMap=he,A.state=le,A.info=Pt}_!==ei&&(C=new wv(_,t.width,t.height,o,s,r));let te=new Iu(A,D);this.xr=te,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Et.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Et.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(w){w===void 0||w===ne||(ne=w,this.setSize(Se,Le,!1))},this.getSize=function(w){return w.set(Se,Le)},this.setSize=function(w,N,H=!0){if(te.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=w,Le=N,t.width=Math.floor(w*ne),t.height=Math.floor(N*ne),H===!0&&(t.style.width=w+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Se*ne,Le*ne).floor()},this.setDrawingBufferSize=function(w,N,H){Se=w,Le=N,ne=H,t.width=Math.floor(w*H),t.height=Math.floor(N*H),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===ei){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(_e)},this.getViewport=function(w){return w.copy(Te)},this.setViewport=function(w,N,H,B){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,N,H,B),le.viewport(_e.copy(Te).multiplyScalar(Jt()).round())},this.getScissor=function(w){return w.copy(Qe)},this.setScissor=function(w,N,H,B){w.isVector4?Qe.set(w.x,w.y,w.z,w.w):Qe.set(w,N,H,B),le.scissor(we.copy(Qe).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(w){le.setScissorTest(et=w)},this.setOpaqueSort=function(w){ye=w},this.setTransparentSort=function(w){je=w},this.getClearColor=function(w){return w.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,H=!0){let B=0;if(w){let k=!1;if(j!==null){let fe=j.texture.format;k=g.has(fe)}if(k){let fe=j.texture.type,Ae=f.has(fe),de=Ee.getClearColor(),Me=Ee.getClearAlpha(),Pe=de.r,Xe=de.g,ht=de.b;Ae?(v[0]=Pe,v[1]=Xe,v[2]=ht,v[3]=Me,D.clearBufferuiv(D.COLOR,0,v)):(b[0]=Pe,b[1]=Xe,b[2]=ht,b[3]=Me,D.clearBufferiv(D.COLOR,0,b))}else B|=D.COLOR_BUFFER_BIT}N&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),C!==null&&C.dispose(),Ee.dispose(),ue.dispose(),Y.dispose(),We.dispose(),De.dispose(),R.dispose(),Q.dispose(),z.dispose(),me.dispose(),ge.dispose(),J.dispose(),te.dispose(),te.removeEventListener("sessionstart",xf),te.removeEventListener("sessionend",vf),ks.stop()};function tt(w){w.preventDefault(),cu("WebGLRenderer: Context Lost."),L=!0}function Ie(){cu("WebGLRenderer: Context Restored."),L=!1;let w=Pt.autoReset,N=he.enabled,H=he.autoUpdate,B=he.needsUpdate,k=he.type;Ve(),Pt.autoReset=w,he.enabled=N,he.autoUpdate=H,he.needsUpdate=B,he.type=k}function xe(w){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){let N=w.target;N.removeEventListener("dispose",it),en(N)}function en(w){fi(w),De.remove(w)}function fi(w){let N=De.get(w).programs;N!==void 0&&(N.forEach(function(H){J.releaseProgram(H)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,B,k,fe){N===null&&(N=Ft);let Ae=k.isMesh&&k.matrixWorld.determinantAffine()<0,de=Em(w,N,H,B,k);le.setMaterial(B,Ae);let Me=H.index,Pe=1;if(B.wireframe===!0){if(Me=z.getWireframeAttribute(H),Me===void 0)return;Pe=2}let Xe=H.drawRange,ht=H.attributes.position,Ce=Xe.start*Pe,ot=(Xe.start+Xe.count)*Pe;fe!==null&&(Ce=Math.max(Ce,fe.start*Pe),ot=Math.min(ot,(fe.start+fe.count)*Pe)),Me!==null?(Ce=Math.max(Ce,0),ot=Math.min(ot,Me.count)):ht!=null&&(Ce=Math.max(Ce,0),ot=Math.min(ot,ht.count));let $t=ot-Ce;if($t<0||$t===1/0)return;me.setup(k,B,de,H,Me);let Lt,At=q;if(Me!==null&&(Lt=M.get(Me),At=ee,At.setIndex(Lt)),k.isMesh)B.wireframe===!0?(le.setLineWidth(B.wireframeLinewidth*Jt()),At.setMode(D.LINES)):At.setMode(D.TRIANGLES);else if(k.isLine){let bn=B.linewidth;bn===void 0&&(bn=1),le.setLineWidth(bn*Jt()),k.isLineSegments?At.setMode(D.LINES):k.isLineLoop?At.setMode(D.LINE_LOOP):At.setMode(D.LINE_STRIP)}else k.isPoints?At.setMode(D.POINTS):k.isSprite&&At.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))At.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let bn=k._multiDrawStarts,Re=k._multiDrawCounts,Pn=k._multiDrawCount,yt=Me?M.get(Me).bytesPerElement:1,Vs=De.get(B).currentProgram.getUniforms();for(let wn=0;wn<Pn;wn++)Vs.setValue(D,"_gl_DrawID",wn),At.render(bn[wn]/yt,Re[wn])}else if(k.isInstancedMesh)At.renderInstances(Ce,$t,k.count);else if(H.isInstancedBufferGeometry){let bn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Re=Math.min(H.instanceCount,bn);At.renderInstances(Ce,$t,Re)}else At.render(Ce,$t)};function gf(w,N,H,B){U!==null&&w.isNodeMaterial&&U.setObject(B,w),Oe===!0&&Z.setState(w,H,!1),w.transparent===!0&&w.side===Qn&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,la(w,N,B),w.side=Es,w.needsUpdate=!0,la(w,N,B),w.side=Qn):la(w,N,B)}this.compile=function(w,N,H=null){H===null&&(H=w),U!==null&&U.renderStart(w,N,H),T=Y.get(H),T.init(N),y.push(T),H.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),w!==H&&w.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),ct=this.localClippingEnabled,Oe=Z.init(this.clippingPlanes,ct),Oe===!0&&Z.setGlobalState(this.clippingPlanes,N),U!==null&&he.render(T.state.shadowsArray,H,N);let B=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let fe=k.material;if(fe)if(Array.isArray(fe))for(let Ae=0;Ae<fe.length;Ae++){let de=fe[Ae];gf(de,H,N,k),B.add(de)}else gf(fe,H,N,k),B.add(fe)}),T=y.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(w,N,H=null){let B=this.compile(w,N,H);return new Promise(k=>{function fe(){if(B.forEach(function(Ae){let Me=De.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&B.delete(Ae)}),B.size===0){k(w);return}setTimeout(fe,10)}Et.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ih=null;function wm(w){ih&&ih(w)}function xf(){ks.stop()}function vf(){ks.start()}let ks=new op;ks.setAnimationLoop(wm),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(w){ih=w,te.setAnimationLoop(w),w===null?ks.stop():ks.start()},te.addEventListener("sessionstart",xf),te.addEventListener("sessionend",vf),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(w,N);let H=te.enabled===!0&&te.isPresenting===!0,B=C!==null&&(j===null||H)&&C.begin(A,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(N),N=te.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,N,j),T=Y.get(w,y.length),T.init(N),T.state.textureUnits=We.getTextureUnits(),y.push(T),ze.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Je.setFromArrayCamera(N):Ne.setFromProjectionMatrix(ze,li,N.reversedDepth),ct=this.localClippingEnabled,Oe=Z.init(this.clippingPlanes,ct),E=ue.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Ae=A.xr.getDepthSensingMesh();Ae!==null&&sh(Ae,N,-1/0,A.sortObjects)}sh(w,N,0,A.sortObjects),E.finish(),U!==null&&U.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(ye,je),qt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,qt&&Ee.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Z.beginShadows();let k=T.state.shadowsArray;if(he.render(k,w,N),Oe===!0&&Z.endShadows(),(B&&C.hasRenderPass())===!1){let Ae=E.opaque,de=E.transmissive;if(T.setupLights(),N.isArrayCamera){let Me=N.cameras;if(de.length>0)for(let Pe=0,Xe=Me.length;Pe<Xe;Pe++){let ht=Me[Pe];yf(Ae,de,w,ht)}qt&&Ee.render(w);for(let Pe=0,Xe=Me.length;Pe<Xe;Pe++){let ht=Me[Pe];_f(E,w,ht,ht.viewport)}}else de.length>0&&yf(Ae,de,w,N),qt&&Ee.render(w),_f(E,w,N)}j!==null&&G===0&&(We.updateMultisampleRenderTarget(j),We.updateRenderTargetMipmap(j)),B&&C.end(A),w.isScene===!0&&w.onAfterRender(A,w,N),me.resetDefaultState(),W=-1,K=null,y.pop(),y.length>0?(T=y[y.length-1],We.setTextureUnits(T.state.textureUnits),Oe===!0&&Z.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function sh(w,N,H,B){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ae=N.isArrayCamera?Je:Ne;if(!w.frustumCulled||w.intersectsFrustum(Ae)){B&&gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ze);let de=Q.update(w),Me=w.material;Me.visible&&E.push(w,de,Me,H,gt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=N.isArrayCamera?Je:Ne;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let de=Q.update(w),Me=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),gt.copy(w.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),gt.copy(de.boundingSphere.center)),gt.applyMatrix4(w.matrixWorld).applyMatrix4(ze)),Array.isArray(Me)){let Pe=de.groups;for(let Xe=0,ht=Pe.length;Xe<ht;Xe++){let Ce=Pe[Xe],ot=Me[Ce.materialIndex];ot&&ot.visible&&E.push(w,de,ot,H,gt.z,Ce,N)}}else Me.visible&&E.push(w,de,Me,H,gt.z,null,N)}}}let fe=w.children;for(let Ae=0,de=fe.length;Ae<de;Ae++)sh(fe[Ae],N,H,B)}function _f(w,N,H,B){let{opaque:k,transmissive:fe,transparent:Ae}=w;T.setupLightsView(H),Oe===!0&&Z.setGlobalState(A.clippingPlanes,H),B&&le.viewport(_e.copy(B)),k.length>0&&bo(k,N,H),fe.length>0&&bo(fe,N,H),Ae.length>0&&bo(Ae,N,H),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function yf(w,N,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Ce=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new On(1,1,{generateMipmaps:!0,type:Ce?Mi:ei,minFilter:Wi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let fe=T.state.transmissionRenderTarget[B.id],Ae=B.viewport||_e;fe.setSize(Ae.z*A.transmissionResolutionScale,Ae.w*A.transmissionResolutionScale);let de=A.getRenderTarget(),Me=A.getActiveCubeFace(),Pe=A.getActiveMipmapLevel();A.setRenderTarget(fe),A.getClearColor($),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),qt&&Ee.render(H);let Xe=A.toneMapping;A.toneMapping=Hi;let ht=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),Oe===!0&&Z.setGlobalState(A.clippingPlanes,B),bo(w,H,B),We.updateMultisampleRenderTarget(fe),We.updateRenderTargetMipmap(fe),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let ot=0,$t=N.length;ot<$t;ot++){let Lt=N[ot],{object:At,geometry:bn,material:Re,group:Pn}=Lt;if(Re.side===Qn&&At.layers.test(B.layers)){let yt=Re.side;Re.side=yn,Re.needsUpdate=!0,Mf(At,H,B,bn,Re,Pn),Re.side=yt,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(We.updateMultisampleRenderTarget(fe),We.updateRenderTargetMipmap(fe))}A.setRenderTarget(de,Me,Pe),A.setClearColor($,pe),ht!==void 0&&(B.viewport=ht),A.toneMapping=Xe}function bo(w,N,H){let B=N.isScene===!0?N.overrideMaterial:null;for(let k=0,fe=w.length;k<fe;k++){let Ae=w[k],{object:de,geometry:Me,group:Pe}=Ae,Xe=Ae.material;Xe.allowOverride===!0&&B!==null&&(Xe=B),de.layers.test(H.layers)&&Mf(de,N,H,Me,Xe,Pe)}}function Mf(w,N,H,B,k,fe){U!==null&&k.isNodeMaterial&&U.setObject(w,k),w.onBeforeRender(A,N,H,B,k,fe),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(A,N,H,B,w,fe),k.transparent===!0&&k.side===Qn&&k.forceSinglePass===!1?(k.side=yn,k.needsUpdate=!0,A.renderBufferDirect(H,N,B,k,w,fe),k.side=Es,k.needsUpdate=!0,A.renderBufferDirect(H,N,B,k,w,fe),k.side=Qn):A.renderBufferDirect(H,N,B,k,w,fe),w.onAfterRender(A,N,H,B,k,fe)}function Sf(w){let N=0;for(let H of w)H.texture!==null&&N++;return N}function la(w,N,H){N.isScene!==!0&&(N=Ft);let B=De.get(w),k=T.state.lights,fe=T.state.shadowsArray,Ae=k.state.version,de=J.getParameters(w,k.state,fe,N,H,T.state.lightProbeGridArray),Me=J.getProgramCacheKey(de),Pe=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let Xe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=R.get(w.envMap||B.environment,Xe),B.envMapRotation=B.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",it),Pe=new Map,B.programs=Pe,B.programVariants=new Map);let ht=Pe.get(Me);if(ht!==void 0){if(B.currentProgram===ht&&B.lightsStateVersion===Ae)return wf(w,de),ht}else de.uniforms=J.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,H,de),w.onBeforeCompile(de,A),ht=J.acquireProgram(de,Me),Pe.set(Me,ht),B.uniforms=de.uniforms;let Ce=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=Z.uniform),wf(w,de),B.needsLights=Rm(w),B.lightsStateVersion=Ae,B.needsLights&&(Ce.ambientLightColor.value=k.state.ambient,Ce.sunLights.value=k.state.sun,Ce.sunLightShadows.value=k.state.sunShadow,Ce.directionalLights.value=k.state.directional,Ce.directionalLightShadows.value=k.state.directionalShadow,Ce.spotLights.value=k.state.spot,Ce.spotLightShadows.value=k.state.spotShadow,Ce.rectAreaLights.value=k.state.rectArea,Ce.ltc_1.value=k.state.rectAreaLTC1,Ce.ltc_2.value=k.state.rectAreaLTC2,Ce.pointLights.value=k.state.point,Ce.pointLightShadows.value=k.state.pointShadow,Ce.hemisphereLights.value=k.state.hemi,Ce.sunShadowMatrix.value=k.state.sunShadowMatrix,Ce.sunShadowCascade.value=k.state.sunShadowCascade,Ce.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ce.spotLightMatrix.value=k.state.spotLightMatrix,Ce.spotLightMap.value=k.state.spotLightMap,Ce.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=Sf(T.state.lightProbeGridArray),B.currentProgram=ht,B.uniformsList=null,ht}function Tm(w,N,H,B,k){let fe=De.get(w),Ae=fe.currentProgram.id+","+B+","+k,de=fe.programVariants.get(Ae);return de===void 0?(de=la(w,N,H),fe.programVariants.set(Ae,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=B,fe.toneMapping=k),de}function bf(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Wr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function wf(w,N){let H=De.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Em(w,N,H,B,k){N.isScene!==!0&&(N=Ft),We.resetTextureUnits();let fe=N.fog,Ae=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,de=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ut.workingColorSpace,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pe=R.get(B.envMap||Ae,Me),Xe=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ht=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!H.morphAttributes.position,ot=!!H.morphAttributes.normal,$t=!!H.morphAttributes.color,Lt=Hi;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Lt=A.toneMapping);let At=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bn=At!==void 0?At.length:0,Re=De.get(B),Pn=T.state.lights;if(Oe===!0&&(ct===!0||w!==K)){let Ot=w===K&&B.id===W;Z.setState(B,w,Ot)}let yt=!1,Vs=!1;B.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Pn.state.version||k.isBatchedMesh&&Re.batching===!1||!k.isBatchedMesh&&Re.batching===!0||k.isBatchedMesh&&Re.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Re.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Re.instancing===!1||!k.isInstancedMesh&&Re.instancing===!0||k.isSkinnedMesh&&Re.skinning===!1||!k.isSkinnedMesh&&Re.skinning===!0||k.isInstancedMesh&&Re.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Re.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Re.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Re.instancingMorph===!1&&k.morphTexture!==null||Re.envMap!==Pe||B.fog===!0&&Re.fog!==fe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Z.numPlanes||Re.numIntersection!==Z.numIntersection)||Re.vertexAlphas!==Xe||Re.vertexTangents!==ht||Re.morphTargets!==Ce||Re.morphNormals!==ot||Re.morphColors!==$t||Re.morphTargetsCount!==bn||Re.numLightProbeGrids!==Sf(T.state.lightProbeGridArray)?yt=!0:(Re.outputColorSpace!==de||Re.toneMapping!==Lt)&&(Vs=!0):(yt=!0,Re.__version=B.version);let wn=Re.currentProgram;(yt===!0||Vs===!0)&&(wn=Vs===!0?Tm(B,N,k,de,Lt):la(B,N,k),U&&B.isNodeMaterial&&U.onUpdateProgram(B,wn,Re));let wo=!1,ms=!1,Gs=!1,xt=wn.getUniforms(),hn=Re.uniforms;if(le.useProgram(wn.program)&&(wo=!0,ms=!0,Gs=!0),B.id!==W&&(W=B.id,ms=!0),wo||K!==w){le.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(D,"projectionMatrix",w.projectionMatrix),xt.setValue(D,"viewMatrix",w.matrixWorldInverse);let rn=xt.map.cameraPosition;rn!==void 0&&rn.setValue(D,pt.setFromMatrixPosition(w.matrixWorld)),wt.logarithmicDepthBuffer&&xt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&xt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,ms=!0,Gs=!0)}if(Re.needsLights&&(Pn.state.sunShadowMap.length>0&&xt.setValue(D,"sunShadowMap",Pn.state.sunShadowMap,We),Pn.state.directionalShadowMap.length>0&&xt.setValue(D,"directionalShadowMap",Pn.state.directionalShadowMap,We),Pn.state.spotShadowMap.length>0&&xt.setValue(D,"spotShadowMap",Pn.state.spotShadowMap,We),Pn.state.pointShadowMap.length>0&&xt.setValue(D,"pointShadowMap",Pn.state.pointShadowMap,We)),k.isSkinnedMesh){xt.setOptional(D,k,"bindMatrix"),xt.setOptional(D,k,"bindMatrixInverse");let Ot=k.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),xt.setValue(D,"boneTexture",Ot.boneTexture,We))}k.isBatchedMesh&&(xt.setOptional(D,k,"batchingTexture"),xt.setValue(D,"batchingTexture",k._matricesTexture,We),xt.setOptional(D,k,"batchingIdTexture"),xt.setValue(D,"batchingIdTexture",k._indirectTexture,We),xt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&xt.setValue(D,"batchingColorTexture",k._colorsTexture,We));let di=H.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&I.update(k,H,wn),(ms||Re.receiveShadow!==k.receiveShadow)&&(Re.receiveShadow=k.receiveShadow,xt.setValue(D,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(hn.envMapIntensity.value=N.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=a1()),ms){if(xt.setValue(D,"toneMappingExposure",A.toneMappingExposure),Re.needsLights&&Am(hn,Gs),fe&&B.fog===!0&&ce.refreshFogUniforms(hn,fe),ce.refreshMaterialUniforms(hn,B,ne,Le,T.state.transmissionRenderTarget[w.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Ot=S,rn=0;for(let Li of T.state.lightProbeGridArray)Li.texture!==null&&(Ot.textures[rn]=Li.texture,Ot.min[rn]=Li.boundingBox.min,Ot.max[rn]=Li.boundingBox.max,Ot.resolution[rn]=Li.resolution,Ot.intensity[rn]=Li.intensity,rn++);for(let Li in Ot)Ot[Li].length=rn;hn.probesSH.value=Ot.textures,hn.probesMin.value=Ot.min,hn.probesMax.value=Ot.max,hn.probesResolution.value=Ot.resolution,hn.probesIntensity.value=Ot.intensity}Wr.upload(D,bf(Re),hn,We)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Wr.upload(D,bf(Re),hn,We),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&xt.setValue(D,"center",k.center),xt.setValue(D,"modelViewMatrix",k.modelViewMatrix),xt.setValue(D,"normalMatrix",k.normalMatrix),xt.setValue(D,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let Ot=B.uniformsGroups;for(let rn=0,Li=Ot.length;rn<Li;rn++){let Ef=Ot[rn];ge.update(Ef,wn),ge.bind(Ef,wn)}}return wn}function Am(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Rm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,N,H){let B=De.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),De.get(w.texture).__webglTexture=N,De.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let H=De.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,H=0){j=w,X=N,G=H;let B=null,k=!1,fe=!1;if(w){let de=De.get(w);if(de.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),_e.copy(w.viewport),we.copy(w.scissor),Ke=w.scissorTest,le.viewport(_e),le.scissor(we),le.setScissorTest(Ke),W=-1;return}else if(de.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(de.__hasExternalTextures)We.rebindTextures(w,De.get(w.texture).__webglTexture,De.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xe=w.depthTexture;if(de.__boundDepthTexture!==Xe){if(Xe!==null&&De.has(Xe)&&(w.width!==Xe.image.width||w.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let Pe=De.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pe[N])?B=Pe[N][H]:B=Pe[N],k=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?B=De.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?B=Pe[H]:B=Pe,_e.copy(w.viewport),we.copy(w.scissor),Ke=w.scissorTest}else _e.copy(Te).multiplyScalar(ne).round(),we.copy(Qe).multiplyScalar(ne).round(),Ke=et;if(H!==0&&(B=P),le.bindFramebuffer(D.FRAMEBUFFER,B)&&le.drawBuffers(w,B),le.viewport(_e),le.scissor(we),le.setScissorTest(Ke),k){let de=De.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,H)}else if(fe){let de=N;for(let Me=0;Me<w.textures.length;Me++){let Pe=De.get(w.textures[Me]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,H,de)}}else if(w!==null&&H!==0){let de=De.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,H)}W=-1};function Tf(w){let N=De.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=wt.textureFormatReadable(w.format),N.__typeReadable=wt.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,H,B,k,fe,Ae,de=0){if(!(w&&w.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me){let Pe=le.getBoundFramebuffer(D.READ_FRAMEBUFFER);le.bindFramebuffer(D.READ_FRAMEBUFFER,Me);try{let Xe=w.textures[de],ht=Xe.format,Ce=Xe.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let ot=Tf(Xe);if(ot.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-B&&H>=0&&H<=w.height-k&&D.readPixels(N,H,B,k,ae.convert(ht),ae.convert(Ce),fe)}finally{le.bindFramebuffer(D.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,B,k,fe,Ae,de=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=De.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me)if(N>=0&&N<=w.width-B&&H>=0&&H<=w.height-k){let Pe=le.getBoundFramebuffer(D.READ_FRAMEBUFFER);le.bindFramebuffer(D.READ_FRAMEBUFFER,Me);let Xe=w.textures[de],ht=Xe.format,Ce=Xe.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let ot=Tf(Xe);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),D.readPixels(N,H,B,k,ae.convert(ht),ae.convert(Ce),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(D.READ_FRAMEBUFFER,Pe);let Lt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dd(D,Lt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer($t),D.deleteSync(Lt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,H=0){let B=Math.pow(2,-H),k=Math.floor(w.image.width*B),fe=Math.floor(w.image.height*B),Ae=N!==null?N.x:0,de=N!==null?N.y:0;We.setTexture2D(w,0),le.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,Ae,de,k,fe),le.unbindTexture()},this.copyTextureToTexture=function(w,N,H=null,B=null,k=0,fe=0){let Ae,de,Me,Pe,Xe,ht,Ce,ot,$t,Lt=w.isCompressedTexture?w.mipmaps[fe]:w.image;if(H!==null)Ae=H.max.x-H.min.x,de=H.max.y-H.min.y,Me=H.isBox3?H.max.z-H.min.z:1,Pe=H.min.x,Xe=H.min.y,ht=H.isBox3?H.min.z:0;else{let xt=Math.pow(2,-k);Ae=Math.floor(w.width*xt),de=Math.floor(w.height*xt),w.isDataArrayTexture?Me=Lt.depth:w.isData3DTexture?Me=Math.floor(Lt.depth*xt):Me=1,Pe=0,Xe=0,ht=0}B!==null?(Ce=B.x,ot=B.y,$t=B.z):(Ce=0,ot=0,$t=0);let At=ae.convert(N.format),bn=ae.convert(N.type),Re;N.isData3DTexture?(We.setTexture3D(N,0),Re=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(We.setTexture2DArray(N,0),Re=D.TEXTURE_2D_ARRAY):(We.setTexture2D(N,0),Re=D.TEXTURE_2D),le.activeTexture(D.TEXTURE0),le.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),le.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),le.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Pn=le.getParameter(D.UNPACK_ROW_LENGTH),yt=le.getParameter(D.UNPACK_IMAGE_HEIGHT),Vs=le.getParameter(D.UNPACK_SKIP_PIXELS),wn=le.getParameter(D.UNPACK_SKIP_ROWS),wo=le.getParameter(D.UNPACK_SKIP_IMAGES);le.pixelStorei(D.UNPACK_ROW_LENGTH,Lt.width),le.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Lt.height),le.pixelStorei(D.UNPACK_SKIP_PIXELS,Pe),le.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),le.pixelStorei(D.UNPACK_SKIP_IMAGES,ht);let ms=w.isDataArrayTexture||w.isData3DTexture,Gs=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let xt=De.get(w),hn=De.get(N),di=De.get(xt.__renderTarget),Ot=De.get(hn.__renderTarget);le.bindFramebuffer(D.READ_FRAMEBUFFER,di.__webglFramebuffer),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let rn=0;rn<Me;rn++)ms&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.get(w).__webglTexture,k,ht+rn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.get(N).__webglTexture,fe,$t+rn)),D.blitFramebuffer(Pe,Xe,Pe+Ae,Xe+de,Ce,ot,Ce+Ae,ot+de,D.DEPTH_BUFFER_BIT,D.NEAREST);le.bindFramebuffer(D.READ_FRAMEBUFFER,null),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||De.has(w)){let xt=De.get(w),hn=De.get(N);le.bindFramebuffer(D.READ_FRAMEBUFFER,F),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let di=0;di<Me;di++)ms?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xt.__webglTexture,k,ht+di):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xt.__webglTexture,k),Gs?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,fe,$t+di):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,fe),k!==0?D.blitFramebuffer(Pe,Xe,Pe+Ae,Xe+de,Ce,ot,Ce+Ae,ot+de,D.COLOR_BUFFER_BIT,D.NEAREST):Gs?D.copyTexSubImage3D(Re,fe,Ce,ot,$t+di,Pe,Xe,Ae,de):D.copyTexSubImage2D(Re,fe,Ce,ot,Pe,Xe,Ae,de);le.bindFramebuffer(D.READ_FRAMEBUFFER,null),le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Gs?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Re,fe,Ce,ot,$t,Ae,de,Me,At,bn,Lt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,fe,Ce,ot,$t,Lt.width,Lt.height,Me,At,Lt.data):D.texSubImage3D(Re,fe,Ce,ot,$t,Ae,de,Me,At,bn,Lt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,Ce,ot,Ae,de,At,bn,Lt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,Ce,ot,Lt.width,Lt.height,At,Lt.data):D.texSubImage2D(D.TEXTURE_2D,fe,Ce,ot,Ae,de,At,bn,Lt);le.pixelStorei(D.UNPACK_ROW_LENGTH,Pn),le.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt),le.pixelStorei(D.UNPACK_SKIP_PIXELS,Vs),le.pixelStorei(D.UNPACK_SKIP_ROWS,wn),le.pixelStorei(D.UNPACK_SKIP_IMAGES,wo),fe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(Re),le.unbindTexture()},this.initRenderTarget=function(w){De.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),le.unbindTexture()},this.resetState=function(){X=0,G=0,j=null,le.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var{PI:Be,sin:zn,cos:ni,sqrt:o1,max:Ps,min:vp,abs:Qa,pow:Ic}=Math,Lu=new bt,_p=new qn,yp=new ci,Yi=new O,Cs=new st,Mp=new O(1,1,1),Sp=new $e,bp={},$r=(n,e)=>bp[n]||(bp[n]=e()),Fu=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}add(e,t,i,s,r,a={}){yp.set(a.rx||0,a.ry||0,a.rz||0),_p.setFromEuler(yp),Yi.set(t,i,s),Mp.set(a.sx??1,a.sy??1,a.sz??1),Lu.compose(Yi,_p,Mp),Sp.getNormalMatrix(Lu);let o=e.attributes.position,l=e.attributes.normal,c=this.p.length/3;Cs.set(r);let h=a.glow||0;for(let p=0;p<o.count;p++)Yi.fromBufferAttribute(o,p).applyMatrix4(Lu),this.p.push(Yi.x,Yi.y,Yi.z),Yi.fromBufferAttribute(l,p).applyMatrix3(Sp).normalize(),this.n.push(Yi.x,Yi.y,Yi.z),this.c.push(Cs.r,Cs.g,Cs.b,h);let m=e.index;if(m)for(let p=0;p<m.count;p++)this.i.push(c+m.getX(p));else for(let p=0;p<o.count;p++)this.i.push(c+p);return this}box(e,t,i,s,r,a,o,l={}){let c;return l.tp?c=$r("tb"+l.tp,()=>{let h=new cs(1,1,1).toNonIndexed(),m=h.attributes.position;for(let p=0;p<m.count;p++)m.getY(p)>0&&(m.setX(p,m.getX(p)*l.tp),m.setZ(p,m.getZ(p)*l.tp));return h.computeVertexNormals(),h}):c=$r("b",()=>new cs(1,1,1)),this.add(c,s,r+t/2,a,o,{...l,sx:e,sy:t,sz:i})}cyl(e,t,i,s,r,a,o,l={}){let c=l.seg||12,h=$r("c"+c+"_"+(t/Ps(e,.001)).toFixed(3)+(e?"":"z"),()=>new La(e?t/e:1,e?1:0,1,c)),m=e||t;return l.rz||l.rx?this.add(h,s,r,a,o,{...l,sx:m,sy:i,sz:m}):this.add(h,s,r+i/2,a,o,{...l,sx:m,sy:i,sz:m})}sph(e,t,i,s,r,a={}){let o=$r("s"+(a.lo?1:0),()=>new Gi(1,a.lo?8:14,a.lo?6:10));return this.add(o,t,i,s,r,{...a,sx:e*(a.sx||1),sy:e*(a.sy||1),sz:e*(a.sz||1)})}ico(e,t,i,s,r,a={}){let o=$r("i",()=>{let l=new Na(1,0);return l.computeVertexNormals(),l});return this.add(o,t,i,s,r,{...a,sx:e*(a.sx||1),sy:e*(a.sy||1),sz:e*(a.sz||1)})}tor(e,t,i,s,r,a,o={}){let l=$r("t"+(t/e).toFixed(2),()=>new Da(1,t/e,7,16));return this.add(l,i,s,r,a,{rx:Be/2,...o,sx:e,sy:e,sz:e})}quad(e,t,i,s,r,a=0){let o=this.p.length/3,l=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],h=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],m=Math.hypot(...h);if(m<1e-9){let p=[i[0]-e[0],i[1]-e[1],i[2]-e[2]];h=[l[1]*p[2]-l[2]*p[1],l[2]*p[0]-l[0]*p[2],l[0]*p[1]-l[1]*p[0]],m=Math.hypot(...h)||1}Cs.set(r);for(let p of[e,t,i,s])this.p.push(...p),this.n.push(h[0]/m,h[1]/m,h[2]/m),this.c.push(Cs.r,Cs.g,Cs.b,a);return this.i.push(o,o+1,o+2,o,o+2,o+3),this}hull(e,t,i,s={}){let a=s.dr??i*.55,o=s.st??.7,l=s.bw??2.2,c=s.sh??.35,h=s.col??16777215,m=s.bot??11680302,p=s.str??h,u=s.deck??13212258,d=s.fl??.82,_=s.rk??.12,g=[];for(let b=0;b<=12;b++){let S=b/12,E=t/2*(S<.45?o+(1-o)*zn(S/.45*Be/2):Ps(.015,1-Ic((S-.45)/.55,l))),T=i+i*c*(Ic(Ps(0,S-.4)/.6,2)+.35*Ic(Ps(0,.35-S)/.35,2)),x=(S-.5)*e,y=C=>x+(S>.5?1:-.35)*_*e*.5*(C/i)*Ic(Qa(S-.5)*2,3);g.push([[y(-a),-a,E*.4],[y(0),0,E*d],[y(T*.5),T*.5,E*.94],[y(T*.72),T*.72,E*.97],[y(T),T,E],[y(T),T,E*.9],[y(T-i*.16),T-i*.16,E*.88]])}let f=[m,h,p,h,s.rail??h,s.rail??h];for(let b=0;b<12;b++)for(let S=0;S<6;S++){let E=g[b][S],T=g[b+1][S],x=g[b+1][S+1],y=g[b][S+1],C=(A,L)=>[A[0],A[1],A[2]*L];this.quad(C(E,1),C(T,1),C(x,1),C(y,1),f[S]),this.quad(C(y,-1),C(x,-1),C(T,-1),C(E,-1),f[S])}for(let b=0;b<12;b++){let S=g[b][6],E=g[b+1][6];this.quad([S[0],S[1],S[2]],[E[0],E[1],E[2]],[E[0],E[1],-E[2]],[S[0],S[1],-S[2]],u)}let v=g[0];for(let b=0;b<4;b++)this.quad([v[b][0],v[b][1],-v[b][2]],[v[b][0],v[b][1],v[b][2]],[v[b+1][0],v[b+1][1],v[b+1][2]],[v[b+1][0],v[b+1][1],-v[b+1][2]],f[b]);return this.quad([v[6][0],v[6][1],v[6][2]],[v[6][0],v[6][1],-v[6][2]],[v[5][0],v[5][1],-v[5][2]],[v[5][0],v[5][1],v[5][2]],h),this}sail(e,t,i,s,r,a,o={}){let c=o.b??.22,h=o.tw??.8,m=[];for(let u=0;u<=5;u++){let d=[];for(let _=0;_<=5;_++){let g=_/5-.5,f=u/5;d.push([i+zn(f*Be)*ni(g*Be)*e*c,s+f*t,r+g*e*(1+(h-1)*f)])}m.push(d)}let p=o.st;for(let u=0;u<5;u++)for(let d=0;d<5;d++){let _=p&&d%2?p:a,g=m[u][d],f=m[u][d+1],v=m[u+1][d+1],b=m[u+1][d];this.quad(g,b,v,f,_),this.quad(g,f,v,b,_)}return this}tri(e,t,i,s,r={}){let o=r.b??.5,l=(c,h)=>{let m=e[0]+(t[0]-e[0])*c*(1-h)+(i[0]-e[0])*h,p=e[1]+(t[1]-e[1])*c*(1-h)+(i[1]-e[1])*h;return[m,p,e[2]+zn(c*Be)*(1-h)*o]};for(let c=0;c<6;c++)for(let h=0;h<6;h++){let m=[l(h/6,c/6),l((h+1)/6,c/6),l((h+1)/6,(c+1)/6),l(h/6,(c+1)/6)],p=r.st&&c===(r.r??2)?r.st:s;this.quad(m[0],m[1],m[2],m[3],p),this.quad(m[3],m[2],m[1],m[0],p)}return this}mast(e,t,i,s,r=.1,a=8016434){return this.cyl(r,r*.7,s,e,t,i,a,{seg:7})}flag(e,t,i,s,r){return this.box(s,s*.6,.05,e-s/2,t,i,r)}cabin(e,t,i,s,r,a,o,l={}){this.box(e,t,i,s,r,a,o),this.box(e*1.02,t*.34,i*1.02,s,r+t*.45,a,l.win??2574699,{glow:l.glow??.8});let c=Ps(2,Math.round(e/t*1.6)),h=Ps(2,Math.round(i/t*1.6));for(let m=0;m<=c;m++)this.box(t*.12,t*.36,i*1.04,s-e/2+e*m/c,r+t*.44,a,o);for(let m=0;m<=h;m++)this.box(e*1.04,t*.36,t*.12,s,r+t*.44,a-i/2+i*m/h,o);return this.box(e*1.1,t*.12,i*1.1,s,r+t,a,l.roof??16777215)}ports(e,t,i,s,r,a,o=2574699){for(let l=0;l<e;l++){let c=t+(i-t)*(e>1?l/(e-1):.5);for(let h of[1,-1])this.cyl(a,a,.06,c,s,r*h,o,{rx:Be/2,seg:8,glow:.8})}return this}funnel(e,t,i,s,r,a,o){return this.cyl(e,e*.85,t*.62,i,s,r,a),this.cyl(e*.87,e*.84,t*.22,i,s+t*.62,r,o),this.cyl(e*.85,e*.8,t*.16,i,s+t*.84,r,2237739)}gun(e,t,i,s,r=6122360,a=0){this.cyl(s*.55,s*.5,s*.35,e,t,i,r),this.box(s,s*.6,s*.85,e,t+s*.3,i,r,{ry:a,tp:.8});for(let o of[-.2,.2])this.cyl(s*.1,s*.09,s*1.3,e+ni(a)*s*.9+zn(a)*o*s,t+s*.65,i-zn(a)*s*.9+ni(a)*o*s,2896957,{rz:Be/2,ry:a,seg:7});return this}man(e,t,i,s,r=1){return this.cyl(.2*r,.16*r,.48*r,e,t,i,s,{seg:7}),this.sph(.19*r,e,t+.62*r,i,15907210,{lo:1}),this.cyl(.2*r,.12*r,.12*r,e,t+.72*r,i,16777215,{seg:7})}ring(e,t,i,s){return this.tor(s,s*.3,e,t,i,16734780)}geo(){let e=new dn;return e.setAttribute("position",new vt(this.p,3)),e.setAttribute("normal",new vt(this.n,3)),e.setAttribute("col",new Zs(this.c.map((t,i)=>i%4===3?vp(255,t*255):255*o1(Ps(0,vp(1,t)))),4,!0)),e.setIndex(this.p.length/3>65535?new Ks(this.i,1):new Js(this.i,1)),e.computeBoundingSphere(),e}},ie=16777215,Is=12089925,ja=9067060;var at=14826805,mt=16762161,Nu=2078632,Du=8885923,Zt=4871778,Pc=(n,e,t,i,s={})=>{n.sph(e*.5,0,0,0,t,{sy:.42,sz:.3}),n.sph(e*.46,0,-e*.05,0,i,{sy:.36,sz:.29}),n.box(e*.3,e*.42,e*.05,-e*.55,-e*.21,0,t,{rz:0,tp:1}),n.box(e*.22,e*.2,e*.05,0,e*.14,0,t,{tp:.4});for(let r of[1,-1])n.box(e*.16,e*.03,e*.24,e*.1,-e*.06,r*e*.18,t);for(let r of[1,-1])n.sph(e*.045,e*.32,e*.07,r*e*.11,1118481,{lo:1});return n},Uu=(n,e,t,i,s,r,a,o,l)=>{let c=o||[14829629,3114710,15903035,3124858,16052710,9067472],h=7;for(let m=0;m<e;m++)for(let p=0;p<l;p++){let u=1+(m*5+p*3)%a;for(let d=0;d<u;d++){h=(h*31+11)%97;let _=(i-t)/e,g=r/l;n.box(_*.94,_*.42,g*.94,t+(m+.5)*_,s+d*_*.43,-r/2+(p+.5)*g,c[h%c.length])}}return n},Yr=(n,e,t)=>{let i=t.y,s=t.m||3;for(let r=0;r<s;r++){let a=e*(-.28+.56*r/Ps(1,s-1)),o=e*(t.h||.62)*(r===1||s<3?1:.86);n.mast(a,i,0,o*1.12,e*.013,t.mast??7030057);let l=e*(t.w||.4)*(r===1||s<3?1:.88),c=t.rows||2;for(let h=0;h<c;h++){let m=o*.82/c,p=i+o*.18+h*m;n.sail(l*(1-h*.2),m*.9,a+e*.015,p,0,t.sail,{st:t.st,b:.16,tw:.84}),n.cyl(e*.008,e*.008,l*(1-h*.2)*1.08,a,p+m*.92,0,7030057,{rx:Be/2,seg:6})}n.flag(a,i+o*1.06,0,e*.07,t.flag??at)}return n.cyl(e*.014,e*.008,e*.24,e*.56,i+e*.07,0,7030057,{rz:-Be/2+.3,seg:6}),n.tri([e*.3,i+e*.06,0],[e*.64,i+e*.1,0],[e*.3,i+e*.44,0],t.sail,{b:e*.04}),n},l1={fish:n=>Pc(n,1.1,16751164,16769704),tuna:n=>Pc(n,2,4161488,14675708),shark:n=>(Pc(n,3.7,7177623,15266036),n.box(.9,.95,.12,-.1,.6,0,6124677,{tp:.35}),n),whalefish:n=>(Pc(n,8,3956638,13623540),n),crate:n=>{n.box(1.15,1.1,1.15,0,-.5,0,13209426);for(let e of[-.5,.5])n.box(1.24,.2,1.24,0,e-.02-(e<0?0:.1),0,9395760);for(let e of[-.52,.52])for(let t of[-.52,.52])n.box(.18,1.12,.18,e,-.5,t,9395760);return n},barrel:n=>{n.cyl(.5,.5,1.25,0,0,0,11891002,{rz:Be/2}),n.cyl(.56,.56,.4,0,0,0,12615237,{rz:Be/2});for(let e of[-.45,-.24,.24,.45])n.cyl(.565,.565,.09,e,0,0,5067868,{rz:Be/2});return n},duck:n=>{n.tor(.62,.28,0,.05,0,16764719),n.sph(.34,.62,.55,0,16764719),n.sph(.17,.95,.5,0,16742954,{sy:.5});for(let e of[1,-1])n.sph(.06,.84,.66,e*.18,1118481,{lo:1});return n},buoy:n=>(n.cyl(.72,.62,.5,0,-.2,0,at),n.cyl(.5,.3,.7,0,.3,0,ie),n.cyl(.31,.2,.5,0,1,0,at),n.sph(.2,0,1.62,0,mt,{glow:1}),n),chest:n=>{n.box(1.3,.6,.9,0,-.25,0,10115883),n.cyl(.45,.45,1.3,0,.36,0,11758901,{rz:Be/2});for(let e of[-.45,0,.45])n.cyl(.48,.48,.14,e,.36,0,mt,{rz:Be/2});return n.box(.26,.3,.1,0,.18,.46,16769658,{glow:.5}),n},rowboat:n=>{n.hull(3.6,1.7,.62,{col:Nu,str:ie,st:.6,deck:ja,sh:.3,bot:1344890});for(let e of[-.8,.3])n.box(.3,.1,1.35,e,.5,0,Is);for(let e of[1,-1])n.cyl(.05,.05,2,.1,.72,e*1.2,Is,{rx:Be/2-.3*e,seg:6});return n.man(-.5,.5,0,at,1.15)},kayak:n=>(n.hull(3.8,1.05,.5,{col:16753198,st:.2,deck:16761963,bw:1.7,sh:.35}),n.man(-.2,.4,0,3108816,1.1),n.cyl(.04,.04,2.6,.25,1,0,3357252,{rx:Be/2-.2,seg:6})),dinghy:n=>(n.hull(3.8,1.8,.55,{col:3884626,st:.8,deck:2831164,str:5859450}),n.box(.5,.7,.5,-1.7,.3,0,2106925),n.man(-.7,.4,.35,6058054),n.man(.3,.4,-.3,6058054)),raft:n=>{for(let e=-2;e<=2;e++)n.cyl(.28,.28,3,0,.1,e*.5,e%2?12089925:10840632,{rz:Be/2,seg:8});return n.mast(-.2,.3,0,2.4,.07),n.sail(1.6,1.3,-.15,1,0,16773840,{b:.2}),n.man(-.9,.35,.4,8015808)},jetski:n=>(n.hull(2.8,1.05,.55,{col:16727918,str:ie,st:.7,deck:2831164,sh:.4}),n.box(1.1,.35,.4,-.4,.5,0,2238513),n.box(.1,.5,.7,.45,.55,0,2238513,{rz:.4}),n.man(-.35,.75,0,mt)),taxi:n=>(n.hull(4,1.55,.6,{col:2303277,str:mt,st:.7,deck:Is}),n.cabin(1.7,.8,1.15,-.2,.5,0,mt,{roof:2303277}),n.box(.5,.2,.5,-.2,1.42,0,16777215,{glow:1})),fisher:n=>(n.hull(6,2.5,1,{col:3114710,str:ie,rail:ie}),n.cabin(1.5,1.35,1.5,.5,.85,0,ie,{roof:at}),n.mast(-1,.8,0,3,.09),n.cyl(.05,.05,2.5,-1.9,2.6,0,ja,{rz:1,seg:6}),n.box(1,.55,1.2,-1.9,.8,0,15245902),n.flag(-1,3.5,0,.7,at),n.man(-.9,.85,.7,mt)),sail:n=>(n.hull(7,2.2,.85,{col:ie,str:3114710,st:.55,bw:1.8,deck:Is}),n.mast(.3,.7,0,7.4,.09,15133164),n.tri([.18,1.35,0],[-3,1.45,0],[.2,7.9,0],ie,{b:.7,st:16734780}),n.tri([.5,1.2,0],[3.3,1.2,0],[.4,6.9,0],16742972,{b:-.6,st:ie}),n.box(1.5,.4,1.1,-.4,.8,0,15921906),n.man(-2.2,.7,0,3108816)),yacht:n=>(n.hull(10,3.2,1.35,{col:ie,str:2045264,bw:2,sh:.28,deck:14264944}),n.cabin(4.4,1.15,2.3,-.6,1.2,0,ie,{win:1846336}),n.cabin(2.6,.95,1.8,-.9,2.45,0,ie,{win:1846336}),n.mast(-1.4,3.4,0,1.4,.07,ie),n.box(1.3,.12,.3,-1.4,4.2,0,ie),n.box(1.6,.1,2,-3.9,1.35,0,5230824,{glow:.7}),n.man(-3.2,1.2,1,16734858),n.man(3,1.25,.4,mt)),tug:n=>{n.hull(9,3.7,1.6,{col:2306109,str:at,st:.85,bw:2.8,sh:.5,deck:11891002}),n.cabin(2.6,1.7,2.3,.8,1.35,0,16765562,{roof:ie}),n.cabin(1.7,1.2,1.7,.9,3.2,0,ie,{roof:at}),n.funnel(.6,2.5,-1.4,1.4,0,at,ie);for(let e=-2;e<=2;e++)n.tor(.42,.17,e*1.4,.95,1.75-Qa(e)*.08,1382428,{rx:0}),n.tor(.42,.17,e*1.4,.95,-1.75+Qa(e)*.08,1382428,{rx:0});return n.man(-3,1.4,.6,mt,1.2)},trawler:n=>{n.hull(15,4.7,2.2,{col:1937276,str:ie,sh:.4}),n.cabin(3.4,2.1,3,3,2,0,ie,{roof:at}),n.cabin(2.2,1.4,2.4,3.2,4.3,0,ie,{roof:at});for(let e of[-3.2,-5.6])n.mast(e,1.8,0,5.2,.14,mt),n.cyl(.09,.09,4.4,e,5.2,1.7,mt,{rx:.9,seg:6}),n.cyl(.09,.09,4.4,e,5.2,-1.7,mt,{rx:-.9,seg:6});return n.box(3,1,2.6,-1.2,1.9,0,15245902),n.sph(1.2,-4.4,2.4,0,13095786,{sy:.7}),n.man(0,1.9,1.7,mt,1.4)},ferry:n=>{n.hull(21,6.4,2.4,{col:ie,str:2064336,st:.85,bw:3,sh:.2,bot:1855368}),n.cabin(14,1.7,5.2,-.8,2.1,0,ie),n.cabin(11,1.5,4.6,-1,4,0,ie),n.cabin(3,1.4,4,3,5.7,0,ie,{roof:at}),n.funnel(.95,3,-3.6,5.6,0,mt,2064336);for(let e of[-5,0,4])for(let t of[1,-1])n.box(1.8,.6,.55,e,3.9,t*2.75,16742972);return n.ports(9,-7,6,1.3,3.05,.28)},guard:n=>(n.hull(5.4,2.05,.85,{col:ie,str:16734762,sh:.4,deck:Du}),n.cabin(1.6,1.05,1.4,-.1,.72,0,ie,{roof:16734762}),n.gun(1.5,.85,0,.75),n.sph(.2,-.1,2.1,0,3842303,{glow:1}),n.box(.5,.7,.9,-2.5,.45,0,2831164)),cutter:n=>(n.hull(12,3.5,1.7,{col:ie,str:16734762,sh:.42,deck:Du}),n.cabin(3.6,1.6,2.5,-.4,1.5,0,ie,{roof:16734762}),n.cabin(2,1.2,2,0,3.3,0,ie,{roof:16734762}),n.gun(3.3,1.7,0,1.25),n.gun(-3.6,1.5,0,1,Du,Be),n.mast(-.6,4.5,0,2.2,.1,Zt),n.sph(.28,.2,4.9,0,3842303,{glow:1})),steamer:n=>{n.hull(34,9.5,3.4,{col:ie,str:at,st:.85,bw:2.8,sh:.18,bot:9051930,deck:14264944}),n.cabin(24,2.4,7.6,-1.6,3,0,16774368,{roof:ie}),n.cabin(20,2.2,6.6,-1.6,5.7,0,16774368,{roof:ie}),n.cabin(6,2,5,4,8.2,0,ie,{roof:at});for(let e of[1,-1]){n.cyl(4.6,4.6,1.6,-5,2.6,e*5.3,at,{rx:Be/2,seg:18}),n.cyl(3.6,3.6,1.75,-5,2.6,e*5.3,mt,{rx:Be/2,seg:18});for(let t=0;t<6;t++)n.box(7.4,.4,1.8,-5,2.4,e*5.3,at,{rz:t*Be/6});n.funnel(1.1,6.5,-.5,8,e*1.8,2306109,mt)}n.gun(12.4,3.6,0,2.6,at),n.gun(-14.5,3.2,0,2.2,at,Be);for(let e=0;e<7;e++)n.sph(.32,-11+e*3,8.4,3.4,mt,{glow:1,lo:1}),n.sph(.32,-11+e*3,8.4,-3.4,mt,{glow:1,lo:1});return n.flag(-15.5,7,0,3,at)},longboat:n=>{n.hull(5,1.75,.7,{col:10115883,str:13209426,st:.5,sh:.5,deck:ja});for(let e=0;e<3;e++)for(let t of[1,-1])n.cyl(.05,.05,1.9,-1.2+e,.7,t*1.4,Is,{rx:Be/2-.25*t,seg:6});for(let e=0;e<3;e++)n.man(-1.2+e,.55,e%2?.25:-.25,[at,3108816,3124858][e]);return n},sloop:n=>(n.hull(6.6,2.4,1.1,{col:10839087,str:mt,st:.75,sh:.55,deck:Is}),Yr(n,6.6,{y:.95,m:1,sail:16773840,h:.95,w:.5,flag:3124858})),brig:n=>(n.hull(8.6,2.9,1.45,{col:5910306,str:1842210,st:.8,sh:.6,deck:ja}),n.ports(3,-2,1.8,.85,1.42,.2,1118481),Yr(n,8.6,{y:1.2,m:2,sail:2762544,st:at,h:.72,w:.42,flag:1118481})),merchant:n=>(n.hull(12,4.2,2,{col:13208138,str:3114710,st:.85,sh:.5,deck:Is}),n.box(2.4,1.4,3,-4.4,1.9,0,13208138),n.ports(4,-4,2.5,1.1,2.05,.22,3876374),Yr(n,12,{y:1.75,m:2,sail:ie,st:8373488,h:.66,w:.44,flag:3114710})),galleon:n=>(n.hull(15.5,5.2,2.7,{col:4859424,str:mt,st:.85,sh:.6,deck:ja}),n.box(3.4,2.2,4,-5.6,2.6,0,5910306),n.box(.12,.9,3,-7.35,3.3,0,mt,{glow:.9}),n.ports(6,-5,4,1.45,2.55,.32,1118481),Yr(n,15.5,{y:2.3,m:3,sail:2367787,st:11542570,h:.6,w:.4,flag:1118481})),manowar:n=>(n.hull(19,6.2,3.3,{col:14200944,str:2045264,st:.88,sh:.5,deck:Is}),n.box(4,2.6,4.8,-7,3.1,0,2045264),n.box(.14,1.1,3.6,-9.05,4,0,mt,{glow:.9}),n.ports(7,-6,5.4,1.2,3,.34,1118481),n.ports(7,-6,5.4,2.2,3.12,.34,1118481),Yr(n,19,{y:2.9,m:3,sail:16774882,h:.6,w:.42,rows:3,flag:3108816})),ghost:n=>{n.hull(36,10.5,5.8,{col:2375743,str:4173459,st:.88,sh:.62,deck:3494476,bot:1585199}),n.box(8,4.6,8,-13,5.4,0,2903113),n.box(.3,2,6,-17.1,7,0,4846256,{glow:1}),n.ports(9,-11,9,2.4,5.1,.55,4846256),n.ports(9,-11,9,4.1,5.25,.55,4846256),Yr(n,36,{y:5,m:3,sail:10475718,st:6269077,h:.56,w:.4,rows:3,flag:4846256,mast:2044721}),n.sph(1.7,18.6,7.6,0,15267556,{sx:1.2});for(let t of[1,-1])n.sph(.5,20,8,t*.8,4846256,{glow:1});return n.box(1.6,.9,1.5,19.4,5.6,0,15267556)},floe:n=>(n.cyl(2.2,1.95,.8,0,-.45,0,15333631,{seg:7}),n.ico(.7,-.6,.6,.3,12576506,{sy:1.3}),n.cyl(.3,.22,.8,.7,.35,-.3,2239027,{seg:8}),n.sph(.25,.7,1.2,-.3,2239027),n.sph(.2,.78,.7,-.3,ie,{sy:1.4}),n.box(.25,.08,.12,.98,1.15,-.3,16753198)),igloo:n=>(n.cyl(3,2.8,.9,0,-.45,0,15333631,{seg:9}),n.sph(1.6,-.3,.35,0,16777215),n.cyl(.75,.75,1.3,1.1,.5,0,14479867,{rz:Be/2}),n.cyl(.5,.5,.1,1.78,.5,0,3828618,{rz:Be/2,glow:.6}),n.mast(-1.4,.4,1.5,1.8,.05),n.flag(-1.4,1.9,1.5,.8,at),n.man(1.9,.45,1.2,at,1.3)),crabber:n=>{n.hull(7,2.8,1.2,{col:at,str:ie,rail:ie}),n.cabin(1.8,1.5,1.8,1.2,1,0,ie,{roof:2306109});for(let e=0;e<3;e++)for(let t=0;t<2;t++)n.box(.75,.6,.85,-2.2+e*.85,1+(e%2?.62:0),-.5+t,15245902);return n.mast(-.1,1,0,3,.1,mt)},research:n=>(n.hull(11,3.7,1.8,{col:16742954,str:ie,sh:.42}),n.cabin(4,1.6,2.8,.4,1.6,0,ie),n.cabin(2.2,1.2,2.3,1,3.4,0,ie),n.sph(.9,-.8,4.2,0,ie),n.cyl(1.5,1.5,.14,-4,1.7,0,3124858),n.box(1.3,.04,.3,-4,1.86,0,ie),n.mast(1.1,4.7,0,1.6,.08,ie)),coldcargo:n=>(n.hull(17,5.1,2.4,{col:2837099,str:16742954,sh:.35}),n.cabin(2.8,3,4,-6,2.1,0,ie,{roof:16742954}),n.funnel(.6,2,-7,5.2,0,16742954,ie),Uu(n,4,-3.8,5.4,2.1,4,2,0,2),n.mast(6.6,2.4,0,2.6,.12,mt)),icebreaker:n=>{n.hull(20,6.3,3.3,{col:14168620,str:1842210,st:.9,bw:3.2,sh:.35,bot:1842210}),n.cabin(6,2.6,5,-1.5,3,0,ie,{roof:16751150}),n.cabin(3.6,2,5.6,-.4,5.8,0,ie,{roof:16751150}),n.funnel(1.1,3,-4,5.6,0,14168620,ie),n.cyl(1.9,1.9,.16,-8,3.1,0,3124858);for(let e of[1.7,-1.7])n.box(3,1,.9,5,3.2,e,mt);return n.mast(-.6,8,0,2.6,.12,ie)},whaler:n=>(n.hull(8.6,2.9,1.45,{col:2042422,str:5879513,sh:.6}),n.cabin(1.9,1.5,1.8,-.8,1.2,0,13622244,{roof:5879513}),n.box(1.1,.6,1.1,2.9,1.75,0,Zt),n.cyl(.16,.12,1.9,3.7,2.5,0,2304303,{rz:-Be/2+.1,seg:7}),n.cyl(0,.26,.6,4.9,2.6,0,15003380,{rz:-Be/2,seg:6}),n.mast(-1.4,2.7,0,2,.08,Zt)),frostcutter:n=>(n.hull(14,4.2,2.1,{col:12177373,str:3108816,sh:.5,bot:2045264}),n.cabin(3.8,1.9,3,-.8,1.9,0,14477552,{roof:3108816}),n.cabin(2.2,1.4,2.4,-.4,4,0,14477552,{roof:3108816}),n.gun(3.8,2.1,0,1.5,8361896),n.gun(-4.4,1.8,0,1.3,8361896,Be),n.mast(-1.2,5.4,0,2.4,.11,Zt)),titanice:n=>{n.hull(40,12,6,{col:13183530,str:1447966,st:.92,bw:3.4,sh:.4,bot:1447966}),n.cabin(13,4,10,-4,5.6,0,ie,{roof:16751150}),n.cabin(9,3.4,11.4,-2.4,10,0,ie,{roof:16751150});for(let e of[1,-1])n.funnel(1.6,5,-8,10,e*2.4,13183530,ie),n.gun(10,6.4,e*2.8,2.2,Zt);n.gun(14,7.4,0,2.6,Zt),n.cyl(4,4,.3,-16,5.4,0,3124858),n.box(3.4,.1,.8,-16,5.72,0,ie),n.mast(-2,13.6,0,5,.25,ie);for(let e=0;e<6;e++)n.ico(1.2,17-e*1.8,.5,(e%2?1:-1)*(1.5+e*.8),14677247);return n.ports(10,-14,12,2.4,5.7,.5)},party:n=>{n.hull(7,3,1,{col:7023568,str:16732120,st:.8}),n.box(4,.16,2.6,-.4,2.5,0,16732120,{glow:.5});for(let e of[-2.2,1.4])for(let t of[1.1,-1.1])n.mast(e,.9,t,1.6,.06,ie);for(let e=0;e<5;e++)n.sph(.16,-2.2+e*.9,2.42,1.3,[mt,3536383,16732120][e%3],{glow:1,lo:1}),n.sph(.16,-2.2+e*.9,2.42,-1.3,[3536383,mt,16732120][e%3],{glow:1,lo:1});return n.man(-1.4,.85,.5,mt),n.man(-.2,.85,-.4,3536383),n.man(.8,.85,.3,at)},carferry:n=>{n.hull(14,5,1.7,{col:2778057,str:ie,st:.95,bw:4,sh:.12});for(let e=0;e<4;e++)for(let t of[1.25,-1.25]){let i=[at,mt,Nu,ie,16742972,9067472,3124858,3524095][(e*2+(t>0))%8];n.box(1.6,.5,.95,-4+e*2.2,1.65,t,i),n.box(.9,.4,.85,-4.1+e*2.2,2.15,t,2574699)}return n.box(2,3,5,5,1.5,0,ie),n.box(11,.2,.5,-.8,4.3,2.2,ie),n.cabin(2.2,1.3,3,5,4.5,0,ie,{roof:at})},container:n=>(n.hull(22,6.4,2.9,{col:2043755,str:3524095,st:.92,bw:3,sh:.3}),n.cabin(2.4,5,5.2,-7.8,2.6,0,ie,{roof:3524095}),n.funnel(.7,2,-9.4,5,0,3524095,ie),Uu(n,6,-6,8,2.6,5.6,4,0,3)),tanker:n=>{n.hull(27,7.6,2.9,{col:2895674,str:14829629,st:.92,bw:3.4,sh:.22,deck:11880508}),n.cabin(3.4,5,6,-10,2.7,0,ie,{roof:14829629}),n.funnel(.9,2.6,-12,5,0,14829629,ie);for(let e=0;e<4;e++)n.sph(2.2,-5+e*4.4,3.6,0,16765562,{sy:.85});return n.box(17,.3,.5,1.4,5.6,0,ie)},police:n=>(n.hull(5.6,2.1,.85,{col:1780309,str:ie,sh:.42,deck:Zt}),n.cabin(1.7,1,1.4,-.1,.75,0,ie,{roof:1780309}),n.box(.26,.24,.55,-.1,1.95,.38,16722492,{glow:1}),n.box(.26,.24,.55,-.1,1.95,-.38,2784255,{glow:1}),n.gun(1.6,.85,0,.7,Zt)),swat:n=>(n.hull(14,4,1.9,{col:2239044,str:16732120,sh:.4,deck:Zt}),n.box(5,1.7,3,-1,1.7,0,2963287,{tp:.75}),n.box(2.4,1.3,2,-1,3.3,0,3753582,{tp:.75}),n.cyl(.9,.8,.6,3.6,1.9,0,Zt),n.cyl(.34,.28,2.6,4.6,2.9,0,13621482,{rz:-Be/2,seg:8}),n.sph(.36,5.9,2.9,0,16726618,{glow:1})),heli:n=>{n.sph(1.35,.3,0,0,1780309,{sx:1.35}),n.sph(1.05,1.05,.12,0,8378623,{sx:1.1,glow:.4}),n.box(3.2,.5,.5,-2.6,.1,0,1780309),n.box(.6,1.3,.14,-4.1,.2,0,16732120);for(let e of[1,-1])n.cyl(.09,.09,2.8,.2,-1.6,e*.9,Zt,{rz:Be/2,seg:6}),n.box(.1,.9,.1,.2,-1.5,e*.8,Zt);return n.cyl(.14,.14,.6,.2,1.2,0,Zt),n.sph(.2,.4,-1.3,0,16769658,{glow:1})},gunship:n=>{n.box(3.4,1.5,1.4,.4,-.8,0,6058054,{tp:.8}),n.box(1.3,.9,1.1,2,-.4,0,2574699,{glow:.4}),n.box(3.6,.5,.5,-3,0,0,6058054),n.box(.7,1.5,.16,-4.7,.1,0,4609590);for(let e of[1,-1])n.box(1,.16,1.6,.2,-.2,e*1.3,4609590),n.cyl(.3,.3,1.3,.3,-.5,e*1.9,Zt,{rz:Be/2});return n.cyl(.16,.16,.6,.2,.6,0,Zt)},cruise:n=>{n.hull(48,12,5.4,{col:ie,str:3536383,st:.9,bw:2.6,sh:.22,bot:8006608}),n.cabin(36,2.4,10.4,-3,5,0,ie,{win:16767370,glow:1}),n.cabin(32,2.3,9.6,-3.4,7.7,0,ie,{win:16767370,glow:1}),n.cabin(27,2.2,8.8,-4,10.3,0,ie,{win:16767370,glow:1}),n.cabin(5,2,10,10,10.2,0,ie,{win:3536383,glow:1}),n.box(9,.3,4,-6,12.8,0,3536383,{glow:1}),n.funnel(2,6,-14,12.5,0,16732120,3536383),n.tor(1.9,.5,1.5,14.4,0,mt,{rx:0,glow:1});for(let e of[1,-1]){for(let t=0;t<8;t++)n.box(2.4,.9,.8,-16+t*3.8,7.4,e*5.3,16742972);n.gun(17,6,e*2.6,2,8006608)}return n.gun(-20,5.4,0,2.6,8006608,Be),n.ports(14,-20,14,2.6,5.85,.45,16767370)},mine:n=>{n.sph(.95,0,0,0,2896957);for(let e=0;e<8;e++){let t=e/8*Be*2;n.cyl(.13,.1,.5,ni(t)*1.05,.1,zn(t)*1.05,at,{rz:-Be/2,ry:-t,seg:6})}return n.cyl(.14,.1,.5,0,.9,0,at,{seg:6}),n},landing:n=>(n.hull(7,3,1.3,{col:6058054,str:4609590,st:.98,bw:9,sh:.05,deck:Zt,bot:2896957}),n.box(1.5,1.2,2.2,-2.5,1.1,0,7045458),n.box(2.6,.8,1.5,.5,1.1,0,8229984),n.cyl(.14,.12,1.8,2,2,0,Zt,{rz:-Be/2,seg:7}),n.sph(.7,.4,1.9,0,8229984,{sy:.6}),n),supply:n=>(n.hull(14,4.6,2,{col:5925496,str:ie}),n.cabin(2.6,2.4,3.6,-4.8,1.8,0,11451076,{roof:6058054}),Uu(n,4,-3,5,1.8,3.6,2,[6058054,8229984,4609590,13083482],2)),hospital:n=>{n.hull(19,5.6,2.5,{col:ie,str:3124858,sh:.3}),n.cabin(9,2,4.6,-1.5,2.2,0,ie),n.cabin(5,1.8,4,-.5,4.5,0,ie),n.box(1.8,.1,.6,6,2.6,0,at),n.box(.6,.12,1.8,6,2.6,0,at);for(let e of[1,-1])n.box(1.8,.55,.1,-1.5,1.5,e*2.85,at),n.box(.55,1.6,.12,-1.5,.95,e*2.85,at);return n.funnel(.7,2,-4.6,4.3,0,ie,3124858)},torpboat:n=>{n.hull(6.6,2.2,.95,{col:5925496,str:4016468,sh:.4,deck:Zt}),n.cabin(1.5,1,1.4,-.2,.8,0,8359836,{roof:4016468});for(let e of[1,-1])n.cyl(.24,.24,2.6,.2,1.05,e*.92,3124858,{rz:Be/2});return n.mast(-.8,1.9,0,1.2,.06,Zt)},sub:n=>(n.sph(1,0,0,0,3095366,{sx:6,sy:1.5,sz:1.6}),n.box(2.4,1.9,1,.6,.9,0,4016468,{tp:.8}),n.mast(1,2.7,0,1.3,.1,Zt),n.box(.4,.16,.16,1.15,3.9,0,16726618,{glow:1}),n.box(1.1,.12,4.2,-5,0,0,3095366),n.box(1.1,1.7,.14,-5.2,-.3,0,3095366),n.box(8,.1,1.1,-.6,1.42,0,5859450)),destroyer:n=>(n.hull(21,5,2.7,{col:7701903,str:4016468,st:.85,bw:1.9,sh:.4,deck:5859450}),n.box(6,2.2,3.6,-1,2.5,0,9675436,{tp:.85}),n.cabin(3,1.6,3,0,4.7,0,9675436,{roof:5859450}),n.gun(6,2.8,0,1.9,5859450),n.gun(3.4,3.6,0,1.6,5859450),n.gun(-7,2.4,0,1.8,5859450,Be),n.funnel(.8,2.4,-3.2,4.6,0,7701903,at),n.mast(-.4,6.4,0,3,.14,Zt),n.box(.2,.8,2,-.4,8.2,0,13621482)),carrier:n=>{n.hull(58,13,6,{col:6583165,str:4871778,st:.95,bw:3,sh:.1,deck:3884109}),n.box(57,.8,17,.4,6,0,3884109),n.box(50,.06,.5,0,6.82,2,ie);for(let e=0;e<10;e++)n.box(2.4,.07,.35,-22+e*5,6.82,-3,mt);n.box(9,3,3.6,3,6.8,6.4,8885923,{tp:.9}),n.cabin(5.4,2.4,3.4,3.4,9.8,6.4,9675436,{roof:4871778}),n.mast(2.4,12.4,6.4,5,.3,Zt),n.cyl(1.6,1.6,.3,2.4,15.8,6.4,ie,{rx:1.2});for(let e=0;e<5;e++){let t=-20+e*6,i=-5.8;n.box(3.6,.6,.8,t,7.2,i,11451076),n.box(1.2,.14,4,t-.4,7.4,i,9675436),n.box(.6,1,.14,t-1.6,7.6,i,at),n.sph(.42,t+.9,7.8,i,2574699)}for(let e of[1,-1])n.gun(24,6.8,e*5.6,2.2,6058054),n.gun(-25,6.8,e*5.6,2.2,6058054,Be);return n.ports(12,-24,20,3,6.4,.5)},parasol:n=>{n.mast(0,0,0,1.9,.05,ie);for(let e=0;e<8;e++){let t=e/8*Be*2,i=(e+1)/8*Be*2;n.quad([0,2.1,0],[ni(i)*1.2,1.5,zn(i)*1.2],[ni(i)*1.2,1.5,zn(i)*1.2],[ni(t)*1.2,1.5,zn(t)*1.2],e%2?ie:16734780)}return n.box(1.5,.14,.6,.3,.05,.9,3524095)},palm:n=>{let e=0;for(let t=0;t<5;t++)n.cyl(.24-t*.02,.2-t*.02,.8,e,t*.74,0,t%2?10512956:9395250,{seg:7}),e+=.08+t*.04;for(let t=0;t<7;t++){let i=t/7*Be*2,s=ni(i),r=zn(i),a=(l,c,h)=>[e+s*l-r*c,3.7+h,r*l+s*c],o=t%2?3650125:2857544;n.quad(a(0,-.12,0),a(0,.12,0),a(1,.34,.28),a(1,-.34,.28),o),n.quad(a(1,-.34,.28),a(1,.34,.28),a(2.1,.06,-.55),a(2.1,-.06,-.55),o),n.quad(a(0,.12,0),a(0,-.12,0),a(1,-.34,.26),a(1,.34,.26),2062906),n.quad(a(1,.34,.26),a(1,-.34,.26),a(2.1,-.06,-.57),a(2.1,.06,-.57),2062906)}for(let t=0;t<3;t++)n.sph(.17,e+ni(t*2)*.25,3.5,zn(t*2)*.25,7028511,{lo:1});return n},pine:n=>{n.cyl(.22,.16,1,0,0,0,8016434,{seg:7});for(let e=0;e<3;e++)n.cyl(1.25-e*.3,.12,1.4,0,.7+e*.85,0,2783834,{seg:8}),n.cyl(.8-e*.2,.1,.75,0,1.38+e*.85,0,16055295,{seg:8});return n},rock:n=>(n.ico(1.4,0,.4,0,8358546,{sy:.9}),n.ico(.8,1,.1,.5,7174016)),hut:n=>{n.box(2.6,1.6,2.4,0,.2,0,14727034),n.cyl(2.2,.1,1.6,0,1.75,0,13208122,{seg:8}),n.box(.12,1.1,.7,1.3,.2,0,5913122),n.box(.12,.5,.5,1.3,.9,.85,16769658,{glow:1});for(let e of[-1.1,1.1])for(let t of[-1,1])n.mast(e,-.8,t,1.2,.1);return n},house:n=>{n.box(3,2.2,2.6,0,0,0,16773336);for(let e of[1,-1])n.box(3.4,.2,2,0,2.6,e*.78,14833725,{rx:e*.72});n.box(2.9,1.1,1.3,0,2.05,0,16773336,{tp:.55}),n.box(.14,1.2,.7,1.5,0,0,3114710);for(let e of[-.85,.85])n.box(.14,.6,.5,1.5,.9,e,16769658,{glow:1});for(let e of[-.8,.8])for(let t of[1,-1])n.box(.6,.7,.14,e,.9,t*1.3,16769658,{glow:1});return n.box(.5,1.2,.5,-.8,2.8,.4,11884604)},tower:n=>{n.cyl(1.6,1.3,3.6,0,0,0,11116687,{seg:9}),n.cyl(1.7,1.7,.5,0,3.6,0,9406070,{seg:9});for(let e=0;e<8;e++)n.box(.5,.5,.4,ni(e/8*Be*2)*1.5,4,zn(e/8*Be*2)*1.5,11116687,{ry:-e/8*Be*2});return n.cyl(.3,.24,1.9,.9,4.5,0,2304303,{rz:-Be/2+.15,seg:8}),n.mast(-.5,4,0,2,.06),n.flag(-.5,5.5,0,1,at)},tall:n=>{n.box(3.4,7.5,3,0,0,0,4012664);for(let e=0;e<4;e++)for(let t=0;t<3;t++){let i=(e*3+t*5)%4?16769162:3536383;for(let s of[1,-1])n.box(.62,.8,.1,-1+t,.9+e*1.7,s*1.5,i,{glow:1}),n.box(.1,.8,.55,s*1.7,.9+e*1.7,-.9+t*.9,i,{glow:1})}return n.box(3.7,.3,3.3,0,7.5,0,16732120,{glow:1}),n.box(1.2,1,1,-.4,7.8,0,5723038),n.mast(.9,7.8,.6,2,.07,ie),n.sph(.18,.9,9.9,.6,16726618,{glow:1,lo:1})},bunker:n=>(n.cyl(2.7,2.3,1.7,0,0,0,8359055,{seg:8}),n.box(.6,.4,2.4,2.1,.9,0,1843494),n.gun(0,1.7,0,2,6058054),n),crane:n=>{for(let e of[-1,1])for(let t of[-1,1])n.box(.3,5.4,.3,e,0,t,mt);return n.box(2.6,.4,2.6,0,5.2,0,mt),n.box(9,.5,.6,1.8,5.7,0,mt),n.box(1.5,1.2,1.4,-.4,4.2,0,ie),n.box(.08,2.4,.08,4.8,3.3,0,2304303),n.box(1.6,.9,1.1,4.8,2.4,0,14829629),n.sph(.2,6.2,6.3,0,16722492,{glow:1,lo:1})},lighthouse:n=>{n.cyl(2.3,2.1,.8,0,0,0,9406070);for(let e=0;e<5;e++)n.cyl(1.6-e*.16,1.44-e*.16,1.6,0,.8+e*1.6,0,e%2?ie:at);return n.cyl(1.25,1.25,.3,0,8.8,0,2306109),n.cyl(.7,.7,1.1,0,9.1,0,16773280,{glow:1}),n.cyl(1.05,.1,.9,0,10.2,0,at)},wheel:n=>{for(let e of[1,-1])n.box(.4,9,.4,-2,0,e*1.2,ie,{rz:-.24}),n.box(.4,9,.4,2,0,e*1.2,ie,{rz:.24});n.tor(6,.28,0,8.4,.5,16732120,{rx:0,glow:1}),n.tor(6,.28,0,8.4,-.5,3536383,{rx:0,glow:1});for(let e=0;e<8;e++){let t=e/8*Be*2;n.box(12,.14,.14,0,8.33,0,ie,{rz:t/2}),n.sph(.75,ni(t)*6,8.4+zn(t)*6,0,[mt,at,Nu,9067472][e%4],{glow:.5})}return n},cav:n=>n.sph(.5,0,0,0,4852248,{sx:.62,sy:.62,sz:1.02}),teethU:n=>{for(let e=-2;e<=2;e++)n.cyl(0,.1,.24,.29-Qa(e)*.05,-.05,e*.19,16776168,{seg:7});return n},teethD:n=>{for(let e=-1.5;e<=1.5;e++)n.cyl(.1,0,.22,.28-Qa(e)*.05,-.05,e*.2,16776168,{seg:7});return n},rotor:n=>(n.box(7,.07,.4,0,0,0,2896957),n.box(.4,.07,7,0,0,0,2896957)),man:n=>(n.man(0,-.2,0,16734780,1.1),n.tor(.42,.16,0,0,0,ie)),plank:n=>n.box(1.2,.16,.34,0,-.08,0,13209426),scrap:n=>n.box(.7,.1,.6,0,0,0,16777215,{tp:.7}),ball:n=>n.sph(.5,0,0,0,2304303),harp:n=>(n.cyl(.09,.09,2.6,0,0,0,9067060,{rz:Be/2,seg:6}),n.cyl(.3,0,.8,1.6,0,0,15003380,{rz:Be/2,seg:6})),torp:n=>(n.cyl(.3,.3,2.2,0,0,0,4871778,{rz:Be/2,seg:9}),n.sph(.32,1.15,0,0,at)),gull:n=>{n.sph(.22,0,0,0,ie,{sx:2});for(let e of[1,-1])n.quad([.22,0,e*.1],[-.2,0,e*.1],[-.25,.28,e*.9],[.1,.28,e*.9],ie),n.quad([.1,.28,e*.9],[-.25,.28,e*.9],[.2,.1,e*1.6],[.2,.1,e*1.6],3818576);return n},baby:n=>{n.sph(.62,0,.3,0,16777215,{sy:1.1});for(let e=0;e<6;e++){let t=e/6*Be*2+.5;n.sph(.2,ni(t)*.6,-.05,zn(t)*.6,15921906,{lo:1}),n.sph(.13,ni(t)*.95,.08,zn(t)*.95,15921906,{lo:1})}for(let e of[1,-1])n.sph(.21,.42,.5,e*.27,16776672,{glow:.6}),n.sph(.12,.57,.53,e*.28,1118481,{glow:.01});return n}},wp={},ar=n=>wp[n]||(wp[n]=l1[n](new Fu).geo());var Bn=n=>new st(n),ke={uT:{value:0},uSun:{value:new O(0,1,0)},uSunC:{value:Bn(16777215)},uSky:{value:Bn(16777215)},uGnd:{value:Bn(4482696)},uFog:{value:Bn(11197934)},uSea:{value:Bn(1149081)},uSI:{value:1},uNight:{value:0},uCam:{value:new O},uF:{value:new nt(80,200)},uK:{value:new Rt},uS:{value:1},uFlash:{value:0}},eo=`
uniform vec3 uSun,uSunC,uSky,uGnd,uFog,uSea,uCam;uniform float uSI,uNight,uS,uFlash;uniform vec2 uF;uniform vec4 uK;
vec3 shade(vec3 a,vec3 n,vec3 w,float gl,float spec){vec3 v=normalize(uCam-w);float d=smoothstep(-.2,.8,dot(n,uSun));vec3 amb=mix(uGnd,uSky,n.y*.5+.5);
 vec3 c=a*(amb*.62+uSunC*d*uSI);float r=1.-max(dot(n,v),0.);c+=uSky*pow(r,3.)*.28*(.4+.6*max(n.y,0.));if(spec>0.){vec3 h=normalize(v+uSun);c+=uSunC*spec*smoothstep(.93,.985,dot(n,h));}
 c=mix(c,a*1.35,gl*uNight);return c+uFlash*a*.6;}
vec3 sea(vec3 c,vec3 w){if(w.y<0.)c=mix(c,uSea,1.-exp(w.y*.42/pow(uS,.8)));return c;}
vec3 fogg(vec3 c,vec3 w){float d=distance(w,uCam);return mix(c,uFog,smoothstep(uF.x,uF.y,d)*.92);}
`,Tp=()=>new pn({uniforms:ke,vertexShader:`attribute vec4 col;attribute vec4 aI;varying vec3 vW,vN;varying vec4 vC;varying float vF;
void main(){mat4 m=modelMatrix;vF=0.;
#ifdef USE_INSTANCING
 m=modelMatrix*instanceMatrix;vF=aI.x;
#endif
 vec4 w=m*vec4(position,1.);vW=w.xyz;vN=mat3(m)*normal;vC=vec4(col.rgb*col.rgb,col.a);
#ifdef USE_INSTANCING
 vC.rgb=mix(vC.rgb,vC.rgb*aI.yzw,1.);
#endif
 gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW,vN;varying vec4 vC;varying float vF;${eo}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 c=shade(vC.rgb,n,vW,vC.a,0.);c=sea(c,vW);c=mix(c,vec3(1.),vF*.75);gl_FragColor=vec4(fogg(c,vW),1.);
#include <colorspace_fragment>
}`}),Ep=()=>{let n={...ke,a:{value:Bn(16734780)},b:{value:Bn(13115455)},und:{value:Bn(16767400)},sp:{value:Bn(16756810)},hit:{value:0},fren:{value:0},gold:{value:0}};return new pn({uniforms:n,vertexShader:"attribute vec3 aU;varying vec3 vW,vN,vU,vO;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;vU=aU;vO=position;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vW,vN,vU,vO;uniform vec3 a,b,und,sp;uniform float hit,fren,uT;${eo}
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float spots(vec2 p){vec2 i=floor(p),f=fract(p);float m=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);float r=h1(i+g);vec2 o=vec2(r,fract(r*57.3));m=min(m,length(g+o-f)-(.12+.2*fract(r*91.7)));}return m;}
void main(){vec3 n=normalize(vN);vec3 c;float g=0.;
 if(vU.z>.5){float under=smoothstep(.25,.5,abs(fract(vU.y+.5)-.5)*2.);under=1.-smoothstep(.3,.42,abs(vU.y-.5)*2.);under=smoothstep(.62,.74,1.-abs(vU.y-.5)*2.);
  c=mix(b,a,smoothstep(0.,.55,vU.x));c=mix(c,a*1.12,smoothstep(.6,1.,vU.x)*.6);float s=spots(vec2(vU.x*13.,vU.y*5.+vU.z*7.));c=mix(c,sp,smoothstep(.05,-.02,s)*.75*(1.-under));
  vec2 q=vec2(fract(vU.x*17.)-.5,(abs(vU.y-.5)*2.-.13)*3.4);float k=length(q*vec2(1.,1.15));vec3 us=mix(und,und*.55,smoothstep(.36,.3,k)*smoothstep(.12,.2,k));us=mix(us,und*.35,smoothstep(.16,.1,k));c=mix(c,us,under);
 }else{c=mix(b,a,smoothstep(-.5,.7,vO.y));float s=spots(vU.xy*vec2(7.,5.));c=mix(c,sp,smoothstep(.05,-.02,s)*.8*smoothstep(-.1,.4,vO.y));c=mix(c,a*1.25,smoothstep(.8,1.6,vO.y)*.4);}
 c=shade(c,n,vW,0.,.42);c=mix(c,c*1.35+a*.12,uNight);c+=sp*uNight*.2*(vU.z<.5?1.:vU.x);c=mix(c,vec3(1.,.25,.2),hit*.7);c+=sp*fren*(.35+.25*sin(uT*18.));c=sea(c,vW);gl_FragColor=vec4(fogg(c,vW),1.);
#include <colorspace_fragment>
}`})},Ap=()=>new pn({uniforms:{...ke,e:{value:Bn(16769354)},look:{value:new O(1,0,0)},wide:{value:0}},vertexShader:"varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vW,vN;uniform vec3 e,look;uniform float wide;${eo}
void main(){vec3 n=normalize(vN);vec3 r=normalize(cross(vec3(0.,1.,0.),look)),u=cross(look,r);vec2 p=vec2(dot(n,r),dot(n,u));float f=step(0.,dot(n,look));float d=length(p);vec3 c=mix(vec3(1.),e,smoothstep(.8,.74,d)*f);c=mix(c,e*.55,smoothstep(.6,.72,d)*smoothstep(.8,.74,d)*f);
 float pu=length(p*vec2(1.,mix(1.9,1.25,wide)));c=mix(c,vec3(.03,.02,.05),smoothstep(.5,.45,pu)*f);c=shade(c,n,vW,.35,0.)*1.05;c=mix(c,vec3(1.),smoothstep(.17,.13,length(p-vec2(-.2,.3)))*f);c=mix(c,vec3(1.),smoothstep(.09,.06,length(p-vec2(.2,-.16)))*f*.8);c=sea(c,vW);gl_FragColor=vec4(fogg(c,vW),1.);
#include <colorspace_fragment>
}`}),Rp=(n,e,t)=>new pn({transparent:!0,depthWrite:!1,uniforms:{...ke,tN:{value:n},tS:{value:e},deep:{value:Bn(0)},mid:{value:Bn(0)},shal:{value:Bn(0)},foam:{value:Bn(16777215)},uZ:{value:1},W:{value:t},lo:{value:0},storm:{value:0}},vertexShader:`uniform float uT;varying vec3 vW;${Cp()}
void main(){vec4 w=modelMatrix*vec4(position,1.);w.y+=wave(w.xz);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vW;uniform float uT,uZ,W,lo,storm;uniform sampler2D tN,tS;uniform vec3 deep,mid,shal,foam;${eo}
void main(){vec2 p=vW.xz,p0=p;float l=log2(uZ),a=floor(l),f=l-a;float s0=exp2(-a),s1=s0*.5;
 vec2 dr=vec2(uT*.35,uT*.22);vec2 wp=(texture2D(tN,p*s0*.03+uT*.006).gb-.5)*7.;p+=wp/s0;vec4 n0=mix(texture2D(tN,(p*s0+dr*1.2)*.058),texture2D(tN,(p*s1+dr*1.2)*.058),f);vec4 n1=mix(texture2D(tN,(p.yx*s0-dr)*.046),texture2D(tN,(p.yx*s1-dr)*.046),f);
 float sh=texture2D(tS,p0/(W*2.4)+.5).r*40.-8.;// metres off the shore
 float big=texture2D(tN,p0*.0045+uT*.002).g;
 vec3 c=mix(mid,deep,smoothstep(.3,.7,big));c=mix(shal,c,smoothstep(0.,11.,sh+n0.g*3.-1.5));
 float ca=n0.r*.62+n1.r*.38;float line=smoothstep(.2,.02,ca)*.5+smoothstep(.1,.02,n0.r)*.32;c=mix(c,mix(mid*1.5,foam,.5),line*(.42+.4*n1.g));
 float hi=smoothstep(.62,.8,n0.g*n1.g*2.2);c+=foam*hi*.05;
 float wv=sin(sh*1.15-uT*1.7+n0.g*3.)*.5+.5;float sf=smoothstep(4.5,0.,sh)*smoothstep(.72,.86,wv+n1.r*.25)+smoothstep(1.1,.3,sh+n1.g*.8);c=mix(c,foam,clamp(sf,0.,1.)*.88);
 vec3 v=normalize(uCam-vW);vec3 n=normalize(vec3((n0.g-.5)*.8+(n1.b-.5)*.6,1.6,(n1.g-.5)*.8+(n0.b-.5)*.6));float fr=pow(1.-max(dot(n,v),0.),6.);c=mix(c,uSky,min(fr*1.1,.75));
 vec3 h=normalize(v+uSun);float gt=smoothstep(.975,.998,dot(n,h))*smoothstep(.5,.75,n1.r)*smoothstep(.35,.6,n0.r);c+=uSunC*gt*(.5+.35*uNight)*uSI;
 float e=smoothstep(W-14.,W+22.,length(p0));c=mix(c,uFog*.55,e*.85);c+=uFlash*.35;
 float al=mix(.62,.74,smoothstep(0.,20.,sh));al=mix(al,1.,max(e,fr));gl_FragColor=vec4(fogg(c,vW),al);
#include <colorspace_fragment>
}`});function Cp(){return"float wave(vec2 p){return (sin(p.x*.34+uT*1.1)+sin(p.y*.41-uT*.9+p.x*.12)+sin((p.x+p.y)*.21+uT*.7))*.11;}"}var to=(n,e,t)=>(Math.sin(n*.34+t*1.1)+Math.sin(e*.41-t*.9+n*.12)+Math.sin((n+e)*.21+t*.7))*.11,Ip=n=>`attribute vec4 aP;attribute vec4 aQ;attribute vec4 aC;attribute float aF;varying vec2 vU;varying vec4 vC;varying vec3 vW;uniform float uT;${Cp()}
void main(){float c=cos(aQ.z),s=sin(aQ.z);vec2 q=position.xy*aQ.xy;q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);vC=aC;float g=8.;vU=(position.xy*vec2(.94)+.5+vec2(mod(aF,g),g-1.-floor(aF/g)))/g;${n}}`,Pp=n=>new pn({transparent:!0,depthWrite:!1,uniforms:{...ke,t:{value:n}},vertexShader:Ip("vec3 w=vec3(aP.x+q.x,aP.y,aP.z+q.y);w.y+=wave(w.xz)+.07;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);gl_Position.z-=.0006*gl_Position.w*aQ.w;"),fragmentShader:`varying vec2 vU;varying vec4 vC;varying vec3 vW;uniform sampler2D t;${eo}
void main(){vec4 x=texture2D(t,vU);float a=x.a*vC.a;if(a<.01)discard;gl_FragColor=vec4(fogg(vC.rgb*x.rgb*x.rgb,vW),a);
#include <colorspace_fragment>
}`}),Lp=n=>new pn({transparent:!0,depthWrite:!1,uniforms:{...ke,t:{value:n}},blending:Fl,blendSrc:Ol,blendDst:Ba,vertexShader:Ip("vec4 m=viewMatrix*vec4(aP.xyz,1.);m.xy+=q;m.z+=aQ.w;vW=aP.xyz;gl_Position=projectionMatrix*m;"),fragmentShader:`varying vec2 vU;varying vec4 vC;varying vec3 vW;uniform sampler2D t;
void main(){vec4 x=texture2D(t,vU);float add=step(1.,vC.a-.0001);float al=add>.5?vC.a-1.:vC.a;float a=x.a*al;if(a<.004)discard;gl_FragColor=vec4(vC.rgb*x.rgb*x.rgb,1.);
#include <colorspace_fragment>
gl_FragColor.rgb*=a;gl_FragColor.a=add>.5?0.:a;}`}),Np=()=>new pn({side:yn,depthWrite:!1,uniforms:{...ke,top:{value:Bn(4491468)}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 top,uSun,uSunC,uFog,uSea;uniform float uNight;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);vec3 c=mix(uFog,top,smoothstep(-.02,.55,v.y));if(v.y<-.1){gl_FragColor=vec4(uSea*.55,1.);return;}float s=dot(v,uSun);c+=uSunC*(smoothstep(.9965,.9975,s)+pow(max(s,0.),24.)*.35);if(uNight>.5){vec3 q=floor(v*90.);c+=step(.994,h(q))*smoothstep(.1,.4,v.y);}gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});var{PI:mn,sin:oe,cos:He,sqrt:Fc,max:gn,min:Dt,abs:no,exp:us,hypot:ii,atan2:Ns,random:Kt,floor:Ei,pow:Mn}=Math,Ct=mn*2,Ue=(n,e)=>n+Kt()*(e-n),oo=(n,e,t)=>(t=gn(0,Dt(1,(t-n)/(e-n))),t*t*(3-2*t)),In=(n,e,t)=>n+(e-n)*t,Gu=n=>(n=(n+mn)%Ct,(n<0?n+Ct:n)-mn),sn=n=>{let e=new st(n);return[e.r,e.g,e.b]},Dp=new bt,Up=new qn,Fp=new ci(0,0,0,"YXZ"),Ai=new O,Op=new O,Vn,Nt,hi,jr,or={},Zr,so,zp=[],si,dt,Wt,lr,Ou,Jr=[1,1,1],xn={px:1,max:1,auto:1,shake:1};function c1(){let e=new Uint8Array(262144),t=[],i=7,s=()=>(i=i*16807%2147483647)/2147483647,r=9;for(let c=0;c<r*r;c++)t.push([(c%r+.15+s()*.7)/r,(Ei(c/r)+.15+s()*.7)/r]);let a=[4,8,16].map(c=>{let h=[];for(let m=0;m<c*c;m++)h.push(s());return[c,h]}),o=(c,h,m)=>{let p=0,u=.55;for(let[d,_]of a){let g=c*d+m,f=h*d+m*1.7,v=Ei(g),b=Ei(f),S=g-v,E=f-b,T=S*S*(3-2*S),x=E*E*(3-2*E),y=(C,A)=>_[(A%d+d)%d*d+(C%d+d)%d];p+=u*In(In(y(v,b),y(v+1,b),T),In(y(v,b+1),y(v+1,b+1),T),x),u*=.5}return p/.96};for(let c=0;c<256;c++)for(let h=0;h<256;h++){let m=h/256,p=c/256,u=9,d=9,_=Ei(m*r),g=Ei(p*r);for(let v=-2;v<=2;v++)for(let b=-2;b<=2;b++){let S=(_+b+r)%r,E=(g+v+r)%r,T=t[E*r+S],x=T[0]+(_+b-S)/r,y=T[1]+(g+v-E)/r,C=ii(x-m,y-p)*r;C<u?(d=u,u=C):C<d&&(d=C)}let f=(c*256+h)*4;e[f]=Dt(255,(d-u)*255),e[f+1]=o(m,p,0)*255,e[f+2]=o(p,m,0)*255,e[f+3]=255}let l=new Ms(e,256,256);return l.wrapS=l.wrapT=Dr,l.magFilter=fn,l.minFilter=Wi,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var Ye={dot:0,puff:1,drop:2,ring:3,spark:4,smoke:5,pearl:6,aim:7,shadow:8,foam:9,beam:10,disc:11,ink:12,crumb:13,wake:14,glow:15};function h1(){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),i=(c,h)=>{t.save(),t.translate((c%8+.5)*128,(Ei(c/8)+.5)*128),t.beginPath(),t.rect(-128/2,-128/2,128,128),t.clip(),t.scale(128/2,128/2),h(),t.restore()},s=(c,h=1)=>{let m=t.createRadialGradient(0,0,0,0,0,h);for(let[p,u]of c)m.addColorStop(p,u);t.fillStyle=m,t.fillRect(-1,-1,2,2)},r=(c,h,m)=>{t.beginPath(),t.arc(c,h,m,0,Ct),t.fill()},a=5,o=()=>(a=a*16807%2147483647)/2147483647;i(0,()=>s([[0,"#fff"],[.4,"#fffb"],[1,"#fff0"]])),i(1,()=>{t.fillStyle="#fff";for(let c=0;c<9;c++){let h=c/9*Ct;r(He(h)*.5,oe(h)*.5,.24+o()*.16)}r(0,0,.6)}),i(2,()=>{t.fillStyle="#fff",r(0,.12,.42),t.beginPath(),t.moveTo(-.36,0),t.lineTo(0,-.8),t.lineTo(.36,0),t.fill()}),i(3,()=>{t.strokeStyle="#fff",t.lineCap="round";for(let c=0;c<26;c++){let h=c/26*Ct;t.lineWidth=.05+o()*.1,t.beginPath(),t.arc(0,0,.82+(o()-.5)*.07,h,h+.18+o()*.1),t.stroke()}t.lineWidth=.03,t.globalAlpha=.6,t.beginPath(),t.arc(0,0,.66,.3,2),t.stroke(),t.beginPath(),t.arc(0,0,.68,3,5.2),t.stroke()}),i(4,()=>{t.fillStyle="#fff",t.beginPath();for(let c=0;c<8;c++){let h=c/8*Ct,m=c%2?.16:.92;t.lineTo(He(h)*m,oe(h)*m)}t.fill()}),i(5,()=>{for(let c=0;c<14;c++){let h=o()*Ct,m=o()*.42;t.save(),t.translate(He(h)*m,oe(h)*m),t.scale(.5,.5),s([[0,"#fff9"],[.7,"#fff5"],[1,"#fff0"]]),t.restore()}}),i(6,()=>{let c=t.createRadialGradient(-.25,-.3,.05,0,0,.8);c.addColorStop(0,"#fff"),c.addColorStop(.5,"#ffe9f4"),c.addColorStop(.85,"#d9b6e6"),c.addColorStop(1,"#8f6bb0"),t.fillStyle=c,r(0,0,.78),t.fillStyle="#fff",r(-.28,-.32,.17)}),i(7,()=>{t.strokeStyle="#fff",t.lineWidth=.11,t.beginPath(),t.arc(0,0,.86,0,Ct),t.stroke(),t.lineWidth=.1;for(let c=0;c<4;c++){let h=c*mn/2;t.beginPath(),t.moveTo(He(h)*.55,oe(h)*.55),t.lineTo(He(h)*.86,oe(h)*.86),t.stroke()}}),i(8,()=>s([[0,"#fffd"],[.55,"#fff9"],[1,"#fff0"]])),i(9,()=>{s([[0,"#fff0"],[.6,"#fff0"],[.76,"#fffc"],[.86,"#fff8"],[1,"#fff0"]]),t.globalCompositeOperation="destination-out";for(let c=0;c<34;c++){let h=o()*Ct,m=.78+o()*.2;r(He(h)*m,oe(h)*m,.03+o()*.06)}t.globalCompositeOperation="source-over"}),i(10,()=>{let c=t.createLinearGradient(0,-1,0,1);c.addColorStop(0,"#fff0"),c.addColorStop(.35,"#fff8"),c.addColorStop(.5,"#fff"),c.addColorStop(.65,"#fff8"),c.addColorStop(1,"#fff0"),t.fillStyle=c,t.fillRect(-1,-1,2,2)}),i(11,()=>{t.fillStyle="#fff",r(0,0,.9)}),i(12,()=>{t.fillStyle="#fff";for(let c=0;c<12;c++){let h=c/12*Ct,m=.45+o()*.2;r(He(h)*m,oe(h)*m,.18+o()*.16)}r(0,0,.6)}),i(13,()=>{t.fillStyle="#fff",t.beginPath();for(let c=0;c<6;c++){let h=c/6*Ct,m=.5+o()*.4;t.lineTo(He(h)*m,oe(h)*m)}t.fill()}),i(14,()=>{let c=t.createLinearGradient(-1,0,1,0);c.addColorStop(0,"#fff0"),c.addColorStop(1,"#fffb"),t.fillStyle=c,t.beginPath(),t.moveTo(1,-.12),t.lineTo(-1,-.95),t.lineTo(-1,-.62),t.lineTo(.8,0),t.lineTo(-1,.62),t.lineTo(-1,.95),t.lineTo(1,.12),t.fill()}),i(15,()=>s([[0,"#fff"],[.12,"#fff9"],[.4,"#fff3"],[1,"#fff0"]])),t.textAlign="center",t.textBaseline="middle";for(let c=1;c<=24;c++)i(15+c,()=>{t.fillStyle="#3a0610",r(0,.06,.86),t.fillStyle="#fff",r(0,0,.84),t.fillStyle="#e8263f",r(0,0,.72),t.fillStyle="#fff",t.scale(.01,.01),t.font=(c>9?92:108)+"px L1,sans-serif",t.fillText(c,0,6)});let l=new Ca(e);return l.generateMipmaps=!0,l.minFilter=Wi,l.colorSpace=bi,l}var zc=class{constructor(e,t,i){this.cap=e;let s=new Oa;s.setAttribute("position",new vt([-1,-1,0,1,-1,0,1,1,0,-1,1,0].map(a=>a*.5),3)),s.setIndex([0,1,2,0,2,3]);let r=(a,o)=>{let l=new Ss(new Float32Array(e*o),o);return l.setUsage(sr),s.setAttribute(a,l),l};this.P=r("aP",4),this.Q=r("aQ",4),this.C=r("aC",4),this.F=r("aF",1),this.g=s,this.m=new Ht(s,t),t.side=Qn,this.m.frustumCulled=!1,this.m.renderOrder=i,this.n=0,this.l=[]}put(e,t,i,s,r,a,o,l,c,h=0){let m=this.n;m>=this.cap||(this.n++,this.P.array.set([e,t,i,0],m*4),this.Q.array.set([s,r,a,h],m*4),this.C.array.set([o[0],o[1],o[2],l],m*4),this.F.array[m]=c)}emit(e){this.l.length<this.cap*.8&&this.l.push(Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0,T:.6,a:1,s:1,s1:null,r:0,vr:0,g:0,d:0,f:0,c:Jr,add:0,sy:1},e))}step(e){this.n=0;for(let t=this.l.length;t--;){let i=this.l[t];if(i.t+=e,i.t>=i.T){this.l[t]=this.l[this.l.length-1],this.l.pop();continue}let s=i.t/i.T;if(i.home){let o=i.home(),l=Dt(1,e*(3+14*s));i.x+=(o[0]-i.x)*l,i.y+=(o[1]-i.y)*l,i.z+=(o[2]-i.z)*l}else{i.vy-=i.g*e;let o=us(-i.d*e);i.vx*=o,i.vz*=o,i.vy*=o,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.g&&i.y<0&&i.vy<0&&(i.t=i.T)}i.r+=i.vr*e;let r=i.s1==null?i.s*(1-s*s):In(i.s,i.s1,1-(1-s)*(1-s)),a=i.a*(i.s1==null?1:1-s*s);this.put(i.x,i.y,i.z,r,r*i.sy,i.r,i.c,i.add?1+a:Dt(.999,a),i.f,i.w||0)}}flush(){this.g.instanceCount=this.n;for(let e of[this.P,this.Q,this.C,this.F])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}};function u1(n){let e=or[n];return e||(e=or[n]=kp(n,16)),e}function kp(n,e,t){let i=ar(n).clone(),s=new Aa(i,jr.prop,e);s.instanceMatrix.setUsage(sr);let r=new Ss(new Float32Array(e*4),4);return r.setUsage(sr),i.setAttribute("aI",r),s.frustumCulled=!1,hi.add(s),t&&(s.instanceMatrix.array.set(t.m.instanceMatrix.array),r.array.set(t.a.array),hi.remove(t.m),t.m.geometry.dispose(),t.m.dispose()),{m:s,a:r,n:t?t.n:0,cap:e}}function Zi(n,e,t,i,s,r,a,o,l,c,h=0,m=1,p=1,u=1){let d=u1(n);d.n>=d.cap&&(d=or[n]=kp(n,d.cap*2,d)),Fp.set(r,s,a),Up.setFromEuler(Fp),Ai.set(e,t,i),Op.set(o,l,c),Dp.compose(Ai,Up,Op),Dp.toArray(d.m.instanceMatrix.array,d.n*16),d.a.array.set([h,m,p,u],d.n*4),d.n++}var wi=26,Ti=9,Hu=class{constructor(){this.g=new _i,this.mat=Ep(),this.eye=Ap();let e=new Gi(1,30,22),t=e.attributes.position,i=e.attributes.uv,s=[];for(let o=0;o<t.count;o++){let l=t.getX(o),c=t.getY(o),h=t.getZ(o),m=.9+.3*oo(-.3,.75,c)-.12*oo(-.2,-1,c);l*=m,h*=m,c=c*1.3+.42,l-=.34*Mn(gn(0,c),1.5)*.7,t.setXYZ(o,l,c,h),s.push(i.getX(o),i.getY(o),0)}e.computeVertexNormals();{let o=e.attributes.normal;for(let l=0;l<=22;l++){let c=l*31,h=c+30,m=o.getX(c)+o.getX(h),p=o.getY(c)+o.getY(h),u=o.getZ(c)+o.getZ(h),d=ii(m,p,u)||1;o.setXYZ(c,m/d,p/d,u/d),o.setXYZ(h,m/d,p/d,u/d)}}e.setAttribute("aU",new vt(s,3)),this.head=new Ht(e,this.mat),this.g.add(this.head);let r=new Gi(1.1,18,8,0,Ct,0,mn*.5);{let o=r.attributes.position.count,l=[];for(let c=0;c<o;c++)l.push(.075,.1,0);r.setAttribute("aU",new vt(l,3))}this.eyes=[1,-1].map(o=>{let l=new _i,c=new Ht(new Gi(1,20,16),this.eye),h=new Ht(r,this.mat);return l.add(c,h),l.position.set(.66,1,o*.55),l.scale.setScalar(.47),this.g.add(l),{e:l,l:h,s:o}});let a=o=>{let l=new Ht(o,jr.prop);return this.mouth.add(l),l};this.mouth=new _i,this.mouth.position.set(.86,.26,0),this.g.add(this.mouth),this.cav=a(ar("cav")),this.tu=a(ar("teethU")),this.td=a(ar("teethD")),hi.add(this.g),this.arms=[],this.y=0,this.sq=0,this.jump=0,this.yaw=-mn/2,this.open=0,this.blink=2,this.pos=[0,0,0],this.roll=0}arm(e){let t=this.arms[e];if(t)return t;let i=new dn,s=wi*Ti;t={p:new Float32Array(wi*3),pos:new Un(new Float32Array(s*3),3),nor:new Un(new Float32Array(s*3),3),e:null,new:1,grow:0},t.pos.setUsage(sr),t.nor.setUsage(sr);let r=[],a=[];for(let o=0;o<wi;o++)for(let l=0;l<Ti;l++)r.push(o/(wi-1),l/(Ti-1),1+e*.13);for(let o=0;o<wi-1;o++)for(let l=0;l<Ti-1;l++){let c=o*Ti+l;a.push(c,c+1,c+Ti,c+1,c+Ti+1,c+Ti)}return i.setAttribute("position",t.pos),i.setAttribute("normal",t.nor),i.setAttribute("aU",new vt(r,3)),i.setIndex(a),t.m=new Ht(i,this.mat),t.m.frustumCulled=!1,hi.add(t.m),this.arms[e]=t}skin(e){let t=this.mat.uniforms;t.a.value.set(e.a),t.b.value.set(e.b),t.und.value.set(e.u),t.sp.value.set(e.s),this.eye.uniforms.e.value.set(e.e),this.tint=sn(e.a)}step(e,t,i){let s=e.k,r=s.s,a=ii(s.vx,s.vz)/(8.6*Mn(r,.72));this.jump=gn(0,this.jump-t*1.9);let o=oe((1-this.jump)*mn)*(this.jump>0?1.7:0),l=e.over&&!e.bossDone?Dt(1,(e.ot||0)/1.4):0,c=(.1+oe(i*2.1)*.06-s.dv*2.3-l*3+o)*r;this.y+=(c-this.y)*(1-us(-t*14));let h=this.y+to(s.x,s.z,i),m=s.h,p=Gu(mn/2-m);m+=p*.34*(this.free?0:1),this.yaw+=Gu(m-this.yaw)*(1-us(-t*9)),this.sq+=((s.chew>0?.13:0)+o*.05-this.sq)*(1-us(-t*16));let u=1+oe(i*2.6)*.025;this.g.position.set(s.x,h,s.z),this.g.rotation.set(0,-this.yaw,-a*.16-s.dv*.5),this.g.scale.set(r*u*(1+this.sq),r*(1-this.sq*1.1)*(2-u),r*u*(1+this.sq)),this.pos=[s.x,h,s.z];let d=He(this.yaw),_=oe(this.yaw),g=null;for(let T of e.arms)T.e&&(g=T.e);this.open+=((s.chew>0||e.ents.some(T=>T.st===2&&T.gt>.25)?1:g?.5:.12)-this.open)*(1-us(-t*20)),this.cav.scale.set(1,.35+this.open,1),this.tu.position.y=.1+this.open*.16,this.td.position.y=-.08-this.open*.26,this.mp=[s.x+d*.95*r,h+.35*r,s.z+_*.95*r];let f=d*.8+s.vx*.02,v=_*.8+s.vz*.02,b=.35;if(g){let T=g.x-s.x,x=g.z-s.z,y=ii(T,x)||1;f=T/y*.7+d*.6,v=x/y*.7+_*.6}f+=(Nt.position.x-s.x)/90/r,v+=.25,Xt.menu&&(f=Nt.position.x-s.x,b=(Nt.position.y-r)*.8,v=Nt.position.z-s.z);let S=ii(f,b,v);this.eye.uniforms.look.value.lerp(Ai.set(f/S,b/S,v/S),1-us(-t*12)).normalize(),this.eye.uniforms.wide.value=In(this.eye.uniforms.wide.value,g||s.hurt?0:1,.1),(this.blink-=t)<-.12&&(this.blink=Ue(1.4,4.5));for(let{l:T,s:x}of this.eyes)T.rotation.set(x*(g||s.fren?.38:.1),0,this.blink<0||l>.5?-1.2:g?.2:.72);let E=this.mat.uniforms;E.hit.value=gn(0,s.hurt*2.4)*(oe(i*50)>0?1:.4),E.fren.value=s.fren>0?1:0,this.tentacles(e,t,i,d,_,h,a,l)}tentacles(e,t,i,s,r,a,o,l){let c=e.k,h=c.s,m=e.arms.length,p=[0,0,0];for(let u=0;u<gn(m,this.arms.length);u++){if(u>=m){this.arms[u].m.visible=!1;continue}let d=this.arm(u),_=e.arms[u];d.m.visible=!0,d.grow=Dt(1,d.grow+t*1.5);let g=this.yaw+(u+.5)/m*Ct,f=He(g),v=oe(g),b=d.p,S=c.x+f*.78*h,E=c.z+v*.78*h,T=a-.12*h;_.e&&(d.e=_.e);let x=d.e&&!d.e.dead&&(_.e===d.e||_.st===3&&d.e.st===2)?d.e:null;x||(d.e=null);let y=x&&Vp(e,x,i),C=0,A,L,U,P=0,F=0,V=0,X=0,G=1;if(x){F=y[0]-c.x,V=y[2]-c.z;{let je=ii(F,V)||1;F/=je,V/=je,G=(1+f*F+v*V)/2,X=(-f*V+v*F>=0?1:-1)*(1-G)*2.7*h}U=(x.t.len?x.r*.52:x.r*.86)*y[3]+.1*h,P=x.t.land;let ne=y[0]-S,ye=y[2]-E;if(C=ii(ne,ye)||1,x.t.len){A=He(x.h),L=oe(x.h);let je=gn(-x.t.len*.36,Dt(x.t.len*.4,-(ne*A+ye*L)))*y[3];y[0]+=A*je,y[2]+=L*je}else A=-ye/C,L=ne/C;y[1]+=P?x.r*.9:x.t.len?x.r*.16:0}let j=1-us(-t*(x?34:13)),W=1-c.dv,K=i*(1.5+o*.8)+u*1.7,_e=.45+.55*d.grow;for(let ne=0;ne<wi;ne++){let ye=ne/(wi-1),je,Te,Qe;if(x)if(ye<=.64){let Je=ye/.64,Oe=1-Je,ct=(C*.3+1.1*h)*(.5+.5*G),ze=y[0]-(P?(y[0]-S)/C*U:0),pt=y[2]-(P?(y[2]-E)/C*U:0),gt=y[1]+(P?0:U),Ft=Oe*Oe*Oe,qt=3*Oe*Oe*Je,Jt=3*Oe*Je*Je,D=Je*Je*Je;je=Ft*S+qt*(S+f*.9*h-V*X)+Jt*(ze-(ze-S)*.12-V*X*.55)+D*ze,Qe=Ft*E+qt*(E+v*.9*h+F*X)+Jt*(pt-(pt-E)*.12+F*X*.55)+D*pt,Te=Ft*T+qt*(T+ct)+Jt*(gt+ct*.75)+D*gt;let Vt=oe(Je*mn)*oe(K*3+Je*5)*.12*h;je+=A*Vt,Qe+=L*Vt}else{let Je=(ye-.64)/.36,Oe=Je*Ct*1.2,ct=U*(1-Je*.12);if(P){let ze=Ns(E-y[2],S-y[0])+Oe;je=y[0]+He(ze)*ct,Qe=y[2]+oe(ze)*ct,Te=y[1]+Je*.5*h}else{let ze=mn/2-Oe,pt=-L,gt=A,Ft=(y[0]-S)*pt+(y[2]-E)*gt>0?1:-1;je=y[0]+pt*He(ze)*ct*Ft+A*(Je-.3)*.55*h,Qe=y[2]+gt*He(ze)*ct*Ft+L*(Je-.3)*.55*h,Te=y[1]+oe(ze)*ct}}else{let Ne=4.3*h*_e,Je=oe(K-ye*3.6)*.5*ye,Oe=.78*h+Ne*(ye-.22*ye*ye),ct=g+Je+(u%2?.35:-.35)*ye*ye,ze=oo(.6,1,ye),pt=He(ct)*Oe,gt=oe(ct)*Oe,Ft=ze*ze*3.4+oe(K*.7)*ze*.5;if(pt-=f*oe(Ft*.5)*ze*.9*h,gt-=v*oe(Ft*.5)*ze*.9*h,Te=T+h*(-.42*oe(Dt(1,ye*1.3)*mn)+.25*oe(ye*3)+ze*(1.35+.5*oe(K*.9+1))*(.75+.25*W)),pt-=c.vx*ye*ye*.16*(1+c.dv),gt-=c.vz*ye*ye*.16*(1+c.dv),c.dv>.02){let qt=c.dv*.75,Jt=-Ne*ye*.95;pt=In(pt,f*.5*h+He(c.h)*Jt+He(ct)*oe(ye*mn)*.8*h,qt),gt=In(gt,v*.5*h+oe(c.h)*Jt+oe(ct)*oe(ye*mn)*.8*h,qt),Te=In(Te,T-.4*h,qt)}l&&(Te=In(Te,T+h*(1.8*ye),l)),je=c.x+pt,Qe=c.z+gt}let et=ne*3;if(d.new||ne===0)b[et]=je,b[et+1]=Te,b[et+2]=Qe;else{let Ne=Dt(1,j*(1.5-ye*.5)),Je=c.vx*t*(1-Ne)*.8,Oe=c.vz*t*(1-Ne)*.8;b[et]+=(je-b[et])*Ne+Je,b[et+1]+=(Te-b[et+1])*Ne,b[et+2]+=(Qe-b[et+2])*Ne+Oe}}d.new=0;let we=d.pos.array,Ke=d.nor.array,$=0,pe=1,Se=0,Le=x&&_.st===2;for(let ne=0;ne<wi;ne++){let ye=ne/(wi-1),je=ne*3,Te=gn(0,ne-1)*3,Qe=Dt(wi-1,ne+1)*3,et=b[Qe]-b[Te],Ne=b[Qe+1]-b[Te+1],Je=b[Qe+2]-b[Te+2],Oe=ii(et,Ne,Je)||1;et/=Oe,Ne/=Oe,Je/=Oe;let ct=$*.5,ze=pe*.5+.5,pt=Se*.5;if(x&&ye>.6){if(ct=b[je]-y[0],ze=P?0:b[je+1]-y[1],pt=b[je+2]-y[2],!P){let Vt=ct*A+pt*L;ct-=A*Vt,pt-=L*Vt}Oe=ii(ct,ze,pt)||1,ct/=Oe,ze/=Oe,pt/=Oe}let gt=ct*et+ze*Ne+pt*Je;ct-=et*gt,ze-=Ne*gt,pt-=Je*gt,Oe=ii(ct,ze,pt),Oe>.05&&($=ct/Oe,pe=ze/Oe,Se=pt/Oe);let Ft=Ne*Se-Je*pe,qt=Je*$-et*Se,Jt=et*pe-Ne*$,D=h*(.4*Mn(1-ye,.85)+.085)*(.6+.4*d.grow)*(1+(Le?.07*oe(ye*22-i*16):0))*(ne===wi-1?.25:1);for(let Vt=0;Vt<Ti;Vt++){let Et=Vt/(Ti-1)*Ct,wt=He(Et),le=oe(Et),Pt=(ne*Ti+Vt)*3,De=$*wt+Ft*le,We=pe*wt+qt*le,R=Se*wt+Jt*le;we[Pt]=b[je]+De*D,we[Pt+1]=b[je+1]+We*D,we[Pt+2]=b[je+2]+R*D,Ke[Pt]=De,Ke[Pt+1]=We,Ke[Pt+2]=R}}d.pos.needsUpdate=d.nor.needsUpdate=!0}}};function Vp(n,e,t){if(e.st===2){let i=e.gt,s=si.mp,r=i*i,a=(2.2*n.k.s+e.r*.8)*oe(Dt(1,i*1.05)*mn)+0;return[In(e.sx,s[0],r),In(e.sy,s[1],r)+a*.8,In(e.sz,s[2],r),1-.8*r]}return[e.x,e.y+(e.t.land?e.gy:e.t.air?0:to(e.x,e.z,t)),e.z,1]}var f1={sand:[16245414,9424986,7323468],jungle:[15781772,5218394,3836498],snow:[14675706,16777215,15398140],city:[9078456,4934278,5920924],rock:[8358534,8229984,7045458]},Gp=(n,e)=>n.r*(1+.09*oe(e*3+n.seed)+.06*oe(e*5+n.seed*2.3)+.03*oe(e*9+n.seed));function d1(n,e){let s=[],r=[],a=[],o=f1[e].map(sn);for(let h=0;h<=12;h++)for(let m=0;m<=40;m++){let p=m/40*Ct,u=h/12*1.42,d=Gp(n,p),_=u*d,g=u<1?1.5*(1-u*u)+.1+(e==="rock"?.3*oe(p*7+u*9)*u*(1-u)*3:0):.1-(u-1)*9;s.push(n.x+He(p)*_,g,n.z+oe(p)*_);let f=oo(.86,.78,u+.04*oe(p*11)),v=o[0].map((b,S)=>In(b,In(o[1][S],o[2][S],oo(.5,.1,u)),f));r.push(...v.map(b=>255*Fc(b)),0)}for(let h=0;h<12;h++)for(let m=0;m<40;m++){let p=h*41+m;a.push(p,p+1,p+40+1,p+1,p+40+2,p+40+1)}let l=new dn;l.setAttribute("position",new vt(s,3)),l.setAttribute("col",new Zs(r,4,!0)),l.setIndex(a),l.computeVertexNormals();let c=new Ht(l,jr.prop);return hi.add(c),c}function p1(n){let t=new Uint8Array(262144).fill(255),i=Hs*2.4;for(let r of n){let a=r.r*1.2+34,o=gn(0,Ei(((r.x-a)/i+.5)*512)),l=Dt(511,Ei(((r.x+a)/i+.5)*512)),c=gn(0,Ei(((r.z-a)/i+.5)*512)),h=Dt(511,Ei(((r.z+a)/i+.5)*512));for(let m=c;m<=h;m++)for(let p=o;p<=l;p++){let u=((p+.5)/512-.5)*i-r.x,d=((m+.5)/512-.5)*i-r.z,_=(ii(u,d)-Gp(r,Ns(d,u))*1.012+8)/40*255,g=m*512+p;_<t[g]&&(t[g]=gn(0,_))}}let s=new Ms(t,512,512,Hr);return s.magFilter=s.minFilter=fn,s.unpackAlignment=1,s.needsUpdate=!0,s}function $u(n){Vn=new Ac({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),Vn.setClearColor(689832),hi=new zr,Nt=new Rn(42,1,1,1600),jr={prop:Tp()},jr.prop.side=Qn,Ou=h1(),si=new Hu,so=new Ht(new Gi(10,24,16),Np()),so.frustumCulled=!1,so.renderOrder=-5,hi.add(so);let e=new er(1,1,90,90);return e.rotateX(-mn/2),lr=Rp(c1(),null,Hs),Zr=new Ht(e,lr),Zr.frustumCulled=!1,Zr.renderOrder=1,hi.add(Zr),dt=new zc(900,Pp(Ou),2),Wt=new zc(1100,Lp(Ou),3),hi.add(dt.m,Wt.m),xn.max=Dt(1.5,devicePixelRatio||1),xn.px=Dt(xn.max,1.25),cr(),{dec:dt,spr:Wt}}var Yu=()=>si,lo=0,co=0;function cr(){Vn&&(lo=innerWidth,co=innerHeight,Vn.setPixelRatio(xn.px),Vn.setSize(lo,co,!1),Nt.aspect=lo/co,Nt.updateProjectionMatrix())}var zu=0,Bu=0,ku=0,Lc=0,Nc=0,Bc=0;function Zu(n){if(!xn.auto||n>250||(Bu+=n,++ku<60))return;let e=Bu/ku;if(Bu=ku=0,Nc>0){Nc--;return}Lc&&(e>Lc*.88&&(Nc=40),Lc=0,Nc)||(e>22?(Bc=0,++zu>2&&xn.px>.7&&(zu=0,Lc=e,xn.max=xn.px,xn.px=gn(.7,xn.px*.78),cr())):(zu=0,e<17.6&&Bc++))}function Ju(){xn.auto&&Bc>14&&xn.px<xn.max-.05&&(Bc=0,xn.px=xn.max,cr())}var Kr=[],ho=[],Wu=[],ro=0,ao=1,kn=new O,Ds=0;var Ls=null,Dc=0,Xt={menu:0,zoom:1,side:0};function kc(n,e){for(let r of zp)hi.remove(r),r.geometry.dispose();zp=n.isl.map(r=>d1(r,n.R.isl)),lr.uniforms.tS.value&&lr.uniforms.tS.value.dispose(),lr.uniforms.tS.value=p1(n.isl);let t=n.R;Ls=t;let i=(r,a)=>r.value.set(a);i(ke.uSky,t.amb),i(ke.uGnd,t.gnd),i(ke.uSunC,t.sun),i(ke.uFog,t.fog),i(ke.uSea,t.mid),ke.uSun.value.set(...t.sd).normalize(),ke.uSI.value=t.si,ke.uNight.value=t.night?1:0;let s=lr.uniforms;i(s.deep,t.deep),i(s.mid,t.mid),i(s.shal,t.shal),i(s.foam,t.foam),i(so.material.uniforms.top,t.sky),Jr=sn(t.foam),si.skin(ai[e]||ai[0]);for(let r of si.arms)r.new=1,r.e=null,r.grow=1;if(dt.l.length=Wt.l.length=0,Kr=[],ho=[],kn.set(n.k.x,0,n.k.z),ao=n.k.s,si.y=0,si.yaw=n.k.h,si.mp=[n.k.x,1,n.k.z],Wu=[],t.id==="bay"||t.id==="pirate"||t.id==="north")for(let r=0;r<7;r++)Wu.push({x:Ue(-40,40),z:Ue(-40,40),h:Kt()*Ct,y:Ue(5,8),p:Kt()*9})}var Bp=[sn(16732120),sn(3532287),sn(16758858)],Uc=sn(404028),io=sn(16723775),Xu=[1,1,1],Vu=[sn(16769658),sn(16751150),sn(16734762)],m1=sn(3817288),Ib=sn(16766704),Us={shake:n=>Ds=Dt(1.6,Ds+n*xn.shake),flash:n=>ro=n,splash(n,e,t,i=14){dt.emit({x:n,z:e,s:t*.6,s1:t*3,T:.8,a:.9,f:Ye.ring,r:Kt()*6});for(let s=0;s<i;s++){let r=Kt()*Ct,a=Ue(.3,1)*t*2.6;Wt.emit({x:n+He(r)*t*.3,y:.2,z:e+oe(r)*t*.3,vx:He(r)*a,vz:oe(r)*a,vy:Ue(2,5.4)*Fc(t)*1.7,g:16*Fc(t),T:Ue(.5,1.1),s:Ue(.2,.5)*t,f:Kt()<.5?Ye.puff:Ye.drop,a:.95})}},boom(n,e,t,i=.5){Us.splash(n,e,t,10),Wt.emit({x:n,y:i+t*.4,z:e,s:t*1.5,s1:t*4,T:.28,f:Ye.glow,c:Vu[1],add:1});for(let s=0;s<12;s++){let r=Kt()*Ct,a=Ue(.4,1)*t*3;Wt.emit({x:n,y:i+t*.3,z:e,vx:He(r)*a,vz:oe(r)*a,vy:Ue(.5,2.4)*t,d:3,T:Ue(.3,.7),s:Ue(.5,1)*t,f:Ye.puff,c:Vu[s%3],a:.95})}for(let s=0;s<6;s++)Wt.emit({x:n+Ue(-1,1)*t*.5,y:i,z:e+Ue(-1,1)*t*.5,vy:Ue(1,2)*t,d:1,T:Ue(.8,1.4),s:t*.6,s1:t*1.8,f:Ye.smoke,c:m1,a:.6})},crack(n,e,t){let i=n.r,s=n.t.small?3:Dt(16,5+i*1.6);if(!n.t.under)for(let r=0;r<s;r++){let a=Kt()*Ct,o=Ue(.3,1)*(3+i);ho.push({id:Kt()<.7?"plank":"scrap",x:n.x+He(a)*i*.4,y:e+i*.3,z:n.z+oe(a)*i*.4,vx:He(a)*o,vy:Ue(3,7)*Mn(t,.5),vz:oe(a)*o,rx:Kt()*6,ry:Kt()*6,wx:Ue(-9,9),wy:Ue(-9,9),t:0,T:Ue(1.4,2.6),s:gn(.35,i*.22)})}for(let r=0;r<(n.t.crew||0);r++)if(Kr.length<26){let a=Kt()*Ct;Kr.push({x:n.x+Ue(-1,1)*i*.5,y:e+i*.4,z:n.z+Ue(-1,1)*i*.5,vx:He(a)*(3+i*.6),vy:Ue(5,8)*Mn(t,.5),vz:oe(a)*(3+i*.6),h:a,t:0,T:Ue(4,6),s:gn(.85,Mn(t,.8)*.62),sw:0})}Us.splash(n.x,n.z,gn(.6,i*.7),n.t.small?5:14),n.t.small||Wt.emit({x:n.x,y:i*.5,z:n.z,s:i,s1:i*3.2,T:.3,f:Ye.puff,a:.8})},eat(n,e,t){let i=si.mp;for(let s=0;s<Dt(12,3+n.r*1.5);s++){let r=Kt()*Ct;Wt.emit({x:i[0],y:i[1],z:i[2],vx:He(r)*5*e,vy:Ue(1,5)*e,vz:oe(r)*5*e,g:12*e,T:Ue(.3,.6),s:Ue(.12,.3)*e,f:Ye.crumb,c:[sn(16767370),sn(16742972),Xu][s%3],r,vr:8})}for(let s=0;s<Dt(9,t);s++){let r=Kt()*Ct;Wt.emit({x:i[0],y:i[1]+e,z:i[2],vx:He(r)*5.5*e,vy:Ue(5,9)*e,vz:oe(r)*5.5*e,g:15*e,T:Ue(.7,1),s:.55*e,f:Ye.pearl})}},breach(n,e,t){Ds=Dt(1.6,Ds+(.35+e*.55)*xn.shake),si.jump=1,dt.emit({x:n.x,z:n.z,s:n.s*2,s1:t*2.4,T:.75,f:Ye.ring,a:1}),dt.emit({x:n.x,z:n.z,s:n.s,s1:t*1.7,T:.55,f:Ye.ring,a:.8,r:2}),dt.emit({x:n.x,z:n.z,s:n.s*2,s1:t*1.6,T:1.2,f:Ye.foam,a:.7});let i=26+e*26;for(let s=0;s<i;s++){let r=s/i*Ct,a=Ue(.6,1.1)*t*1.6;Wt.emit({x:n.x+He(r)*n.s,y:.1,z:n.z+oe(r)*n.s,vx:He(r)*a,vz:oe(r)*a,vy:Ue(5,10)*Mn(n.s,.7),g:19*Mn(n.s,.7),T:Ue(.6,1.2),s:Ue(.35,1)*n.s,f:Kt()<.65?Ye.puff:Ye.drop,a:.95})}},zap(n,e){for(let t of e){let i=n.x,s=n.z,r=1.6*n.s,a=6;for(let o=1;o<=a;o++){let l=o/a,c=In(n.x,t.x,l)+(o<a?Ue(-1,1)*n.s*.7:0),h=In(n.z,t.z,l)+(o<a?Ue(-1,1)*n.s*.7:0),m=ii(c-i,h-s);dt.emit({x:(i+c)/2,y:r,z:(s+h)/2,s:m*1.15,s1:m*1.15,sy:n.s*.5/m,r:Ns(h-s,c-i),T:.22,f:Ye.beam,c:[1.6,2.4,2.8],a:1,w:9}),i=c,s=h}Wt.emit({x:t.x,y:t.r,z:t.z,s:t.r,s1:t.r*3,T:.25,f:Ye.glow,c:sn(9431295),add:1})}},ink(n,e,t){for(let i=0;i<16;i++){let s=Kt()*Ct,r=Fc(Kt())*t;dt.emit({x:n+He(s)*r*.6,z:e+oe(s)*r*.6,vx:He(s)*t*.3,vz:oe(s)*t*.3,d:1.5,s:t*.2,s1:t*Ue(.8,1.3),T:Ue(2.6,4),a:.8,f:Ye.ink,c:sn(1708080),r:s})}},level(n){dt.emit({x:n.x,z:n.z,s:n.s,s1:n.s*9,T:.7,f:Ye.ring,c:sn(16769658),a:1});for(let e=0;e<18;e++){let t=e/18*Ct;Wt.emit({x:n.x,y:n.s,z:n.z,vx:He(t)*9*n.s,vy:Ue(3,8)*n.s,vz:oe(t)*9*n.s,d:2,T:Ue(.5,.9),s:.8*n.s,f:Ye.spark,c:sn(16769658),vr:6,add:1})}},fire(n,e){let t=Ns(kn.z-n.z,kn.x-n.x);for(let i=0;i<4;i++)Wt.emit({x:n.x+He(t)*n.r*.6,y:n.gy+n.r*.75,z:n.z+oe(t)*n.r*.6,vx:He(t)*4*e,vz:oe(t)*4*e,vy:e,d:4,T:Ue(.35,.7),s:.5*e,s1:1.7*e,f:Ye.smoke,a:.8});Wt.emit({x:n.x+He(t)*n.r*.7,y:n.gy+n.r*.8,z:n.z+oe(t)*n.r*.7,s:1.6*e,T:.12,f:Ye.glow,c:Vu[0],add:1})},pearls(n,e){for(let t=0;t<e;t++){let i=Kt()*Ct,s=Ue(4,13)*n.s;Wt.emit({x:n.x,y:n.s*2,z:n.z,vx:He(i)*s,vy:Ue(9,20)*n.s,vz:oe(i)*s,g:20*n.s,T:Ue(1.2,2),s:.8*n.s,f:Ye.pearl})}}};function Ri(n,e,t,i={}){let s=n.k,r=s.s;ke.uT.value=t,ke.uS.value=r;for(let u in or)or[u].n=0;ro=gn(0,ro-e*3),ke.uFlash.value=ro,Ls.id==="iron"&&!i.still&&Kt()<e*.05&&(ro=.5),si.step(n,e,t),dt.step(e),Wt.step(e);let a=Nt.aspect<1?1.5:Nt.aspect<1.4?1.18:1;ao+=(r-ao)*(1-us(-e*2.2));let o=1-us(-e*5);kn.x+=(s.x+s.vx*.22-kn.x)*o,kn.z+=(s.z+s.vz*.22-kn.z)*o,Ds=gn(0,Ds-e*2.4);let l=Ds*Ds*r*.8;if(Xt.menu){let u=11*r*Xt.zoom,d=.32+oe(t*.1)*.22;Nt.position.set(s.x+oe(d)*u,u*.42,s.z+He(d)*u),Nt.lookAt(s.x+He(d)*Xt.side*r,r*(Xt.ly??1.1),s.z-oe(d)*Xt.side*r)}else{let u=23*Mn(ao,.96)*a*Xt.zoom,d=57*mn/180;Nt.position.set(kn.x+Ue(-l,l),oe(d)*u,kn.z+He(d)*u+Ue(-l,l)),Nt.lookAt(kn.x+Ue(-l,l)*.5,0,kn.z)}Nt.near=gn(.5,.15*r),Nt.far=1400,Nt.updateProjectionMatrix(),ke.uCam.value.copy(Nt.position);let c=Nt.position.distanceTo(si.g.position);ke.uF.value.set(Xt.menu?60:c*1.25,Xt.menu?420:c*3.1),lr.uniforms.uZ.value=gn(1,ao);let h=Xt.menu?900:c*4.6;Zr.position.set(kn.x,0,kn.z-(Xt.menu?0:c*.35)),Zr.scale.set(h,1,h);let m=Xt.menu?400:n.view*2.5*a*1.1,p=s.L;for(let u of n.ents){if(u.dead)continue;let d=u.x-s.x,_=u.z-s.z;if(no(d)>m||no(_)>m)continue;let g=Vp(n,u,t),f=u.t,v=f.id,b=0,S=0,E=g[1],T=g[3],x=-u.h;if(u.st===2)b=u.gt*2.5,S=u.gt*2;else if(f.land)u.held?(b=oe(t*26+u.seed)*.05*u.held,E+=(1-u.hp/u.max)*.5):v==="palm"&&(b=oe(t*1.4+u.seed)*.05),v==="wheel"&&(x=mn*.5*Ei(u.seed%2));else if(f.air)S=-.12,b=oe(t*2+u.seed)*.08;else{let U=f.small?.16:.05;if(b=oe(t*1.7+u.seed)*U,S=He(t*1.3+u.seed)*U*.7,f.under&&(S=0,b=0,x+=oe(t*11+u.seed)*.16),u.held){let P=1-u.hp/u.max,F=Gu(Ns(-_,-d)-u.h);b+=-oe(F)*(.12+P*.3)+oe(t*31+u.seed)*.035,S+=He(F)*-(.06+P*.18),E-=P*u.r*.18}u.stun>0&&!f.under&&(b+=oe(t*9)*.14*Dt(1,u.stun))}let y=u.fl,C=(f.boss,1);if(Zi(v,g[0],E,g[2],x,b,S,T,T,T,y),f.air&&Zi("rotor",g[0],E+u.r*.55,g[2],t*26,0,S,1,1,1),u.st===2)continue;let A=f.len||u.r*2,L=f.len?u.r*1:u.r*1.9;f.air?(dt.put(g[0],0,g[2],u.r*2.6,u.r*1.6,u.h,Uc,.35,Ye.shadow),Kt()<.3&&dt.emit({x:g[0],z:g[2],s:u.r,s1:u.r*4.5,T:.6,f:Ye.ring,a:.35})):f.land?(Ls.night&&(v==="tall"||v==="house"||v==="wheel")&&dt.put(g[0],g[1]+.03,g[2],u.r*6,u.r*6,0,Bp[(u.seed|0)%3],.55,Ye.dot,1),dt.put(g[0]-ke.uSun.value.x*u.r*.7,g[1]+.02,g[2]-ke.uSun.value.z*u.r*.7,u.r*2.6,u.r*2,Ns(ke.uSun.value.z,ke.uSun.value.x),Uc,.28,Ye.shadow,1)):f.under||(dt.put(g[0]-ke.uSun.value.x*u.r*.5,0,g[2]-ke.uSun.value.z*u.r*.5,A*1.12,L*1.2,u.h,Uc,.38,Ye.shadow),dt.put(g[0],0,g[2],A*1.24,(f.len?L*1.32:L*1.22)*(1+.04*oe(t*2.4+u.seed)),u.h,Jr,f.small?.5:.75,Ye.foam),Ls.night&&f.len&&dt.put(g[0],0,g[2],A*1.9,A*1.5,u.h,Bp[(u.seed|0)%3],.5,Ye.dot),f.len&&u.v>.8&&dt.put(g[0]-He(u.h)*A*.52,0,g[2]-oe(u.h)*A*.52,A*.95,L*1.5,u.h,Jr,Dt(.6,u.v*.06),Ye.wake)),u.lv>p&&!Xt.menu&&!f.under&&(f.lv>2||p>1)&&!n.over&&Wt.put(g[0],E+(f.len?f.len*.34:u.r*1.3)+1.15*r,g[2],1.35*r,1.35*r,0,Xu,.999,15+Dt(24,u.lv),6*r)}if(s.dv<.8){let u=1-s.dv;dt.put(s.x,0,s.z,r*3.5*(1+.05*oe(t*3)),r*3.4,t*.2,Jr,.85*u,Ye.foam),(Dc-=e)<0&&ii(s.vx,s.vz)>2&&(Dc=.11,dt.emit({x:s.x-He(s.h)*r*.6,z:s.z-oe(s.h)*r*.6,s:r*2.2,s1:r*5,T:1.1,f:Ye.ring,a:.4*u,r:Kt()*6}))}else(Dc-=e)<0&&(Dc=.07,dt.emit({x:s.x+Ue(-1,1)*r*.8,z:s.z+Ue(-1,1)*r*.8,s:r*.2,s1:r*.7,T:.7,f:Ye.puff,a:.5}));if(s.dive){let u=n.reach*(.55+.4*s.charge)*(1+.1*n.mu.slam)*2;dt.put(s.x,0,s.z,u,u,-t,Xu,.5+.2*oe(t*14),Ye.ring)}for(let u of n.babies){let d=si.tint,_=r*.62;Zi("baby",u.x,to(u.x,u.z,t)+.1*r-s.dv*r+(u.on?no(oe(t*14))*.3*r:0),u.z,-u.h,0,u.on?oe(t*18)*.2:0,_,_,_,0,d[0],d[1],d[2]),dt.put(u.x,0,u.z,_*2.8,_*2.8,0,Jr,.7*(1-s.dv),Ye.foam)}for(let u=Kr.length;u--;){let d=Kr[u];if(d.t+=e,d.t>d.T){Kr.splice(u,1);continue}d.sw?(d.y=to(d.x,d.z,t),d.h=Ns(d.z-s.z,d.x-s.x),d.x+=He(d.h)*2.4*d.s*e,d.z+=oe(d.h)*2.4*d.s*e):(d.vy-=15*e,d.x+=d.vx*e,d.y+=d.vy*e,d.z+=d.vz*e,d.y<0&&(d.sw=1,Us.splash(d.x,d.z,.5*d.s,4)));let _=d.s*Dt(1,(d.T-d.t)*2);Zi("man",d.x,d.y,d.z,-d.h+oe(t*9+u)*.4,d.sw?0:d.t*6,0,_,_,_,0,...[[1,1,1],[.35,.8,1.6],[1,1.9,.5],[.8,.6,2]][u%4])}for(let u=ho.length;u--;){let d=ho[u];if(d.t+=e,d.t>d.T){ho.splice(u,1);continue}d.y>0||d.vy>0?(d.vy-=14*e,d.x+=d.vx*e,d.y+=d.vy*e,d.z+=d.vz*e,d.rx+=d.wx*e,d.ry+=d.wy*e):(d.y=0,d.rx*=.9);let _=d.s*Dt(1,(d.T-d.t)*2.5);Zi(d.id,d.x,d.y,d.z,d.ry,d.rx,0,_,_,_)}for(let u of n.shots)if(u.kind==="ball"){let d=Dt(1,u.t/u.T),_=(u.back?1.2:1)*.8*Mn(r,.9);Zi("ball",u.x,u.y,u.z,0,0,0,_,_,_,u.back?.6:0),Wt.emit({x:u.x,y:u.y,z:u.z,s:_*.7,s1:_*.1,T:.3,f:Ye.smoke,a:.5}),u.back||(dt.put(u.tx,0,u.tz,u.r*2.3,u.r*2.3,t*1.5,io,.4+.5*d,Ye.aim,2),dt.put(u.tx,0,u.tz,u.r*2*d,u.r*2*d,0,io,.28,Ye.disc,2))}else if(u.kind==="harp"){let d=Ns(u.vz,u.vx),_=.75*Mn(r,.85);Zi("harp",u.x,1.1*r,u.z,-d,0,0,_,_,_),dt.put(u.x+He(d)*7*r,0,u.z+oe(d)*7*r,14*r,.5*r,d,io,.45,Ye.beam,2)}else if(u.kind==="torp"){let d=.8*Mn(r,.85);Zi("torp",u.x,.05,u.z,-u.h,t*9,0,d,d,d),dt.emit({x:u.x-He(u.h)*d,z:u.z-oe(u.h)*d,s:d*.7,s1:d*1.9,T:.8,f:Ye.puff,a:.55}),dt.put(u.x,0,u.z,d*4,d*4,t*3,io,.75,Ye.aim,2)}else{let d=u.x+He(u.h)*u.len/2,_=u.z+oe(u.h)*u.len/2;u.f?(dt.put(d,r,_,u.len,u.w*4.4,u.h,[1.4,.25,.4],.9,Ye.beam,9),dt.put(d,r,_,u.len,u.w*1.6,u.h,[2,1.8,1.8],1,Ye.beam,10)):dt.put(d,0,_,u.len,u.w*(.5+1.6*u.t/u.T),u.h,io,.3+.5*u.t/u.T,Ye.beam,2)}if(Ls.night){for(let u of n.ents)if(u.t.id==="lighthouse"&&!u.st){let d=t*.8;dt.put(u.x+He(d)*22,9,u.z+oe(d)*22,44,9,d,sn(16773280),.16,Ye.wake,1)}}for(let u of Wu){u.h+=oe(t*.3+u.p)*.4*e,u.x+=He(u.h)*5*e*Mn(r,.5),u.z+=oe(u.h)*5*e*Mn(r,.5);let d=n.view*1.8;no(u.x-s.x)>d&&(u.x=s.x-Math.sign(u.x-s.x)*d*.96),no(u.z-s.z)>d&&(u.z=s.z-Math.sign(u.z-s.z)*d*.96);let _=1.1*Mn(r,.6);Zi("gull",u.x,u.y*Mn(r,.8),u.z,-u.h,oe(t*2+u.p)*.3,0,_,_*(1+.8*oe(t*7+u.p)),_),dt.put(u.x,0,u.z,_,_*1.5,u.h,Uc,.22,Ye.shadow)}if(Ls.id==="north"||Ls.id==="iron"){let u=Ls.id==="north";if(Wt.l.length<500)for(let d=0;d<(u?2:4);d++){let _=n.view*1.5;Wt.emit({x:kn.x+Ue(-1,1)*_*1.4,y:(u?9:14)*r,z:kn.z+Ue(-1,1)*_,vx:(u?-2.5:-4)*r,vy:(u?-4:-26)*r,vz:r,T:u?2.4:.55,s:(u?.2:.09)*r,s1:(u?.2:.09)*r,sy:u?1:11,r:u?0:-.14,f:Ye.dot,a:u?.9:.5})}}for(let u in or){let d=or[u];d.m.count=d.n,d.m.visible=d.n>0,d.n&&(d.m.instanceMatrix.clearUpdateRanges(),d.m.instanceMatrix.addUpdateRange(0,d.n*16),d.m.instanceMatrix.needsUpdate=!0,d.a.clearUpdateRanges(),d.a.addUpdateRange(0,d.n*4),d.a.needsUpdate=!0)}dt.flush(),Wt.flush(),Vn.render(hi,Nt)}function Qr(n,e,t){return Ai.set(n,e,t).project(Nt),[(Ai.x+1)/2*lo,(1-Ai.y)/2*co,Ai.z<1]}function Ku(n,e){Ai.set(n/lo*2-1,1-e/co*2,.5).unproject(Nt).sub(Nt.position);let t=-Nt.position.y/Ai.y;return[Nt.position.x+Ai.x*t,Nt.position.z+Ai.z*t]}var $n=null,Oc={};function Ji(n,e){let t=n+(e?"_":"");if(Oc[t])return Oc[t];$n||($n={rt:new On(144,144,{samples:4}),sc:new zr,c:new Rn(26,1,.1,500),buf:new Uint8Array(20736*4)});let i=new Ht(ar(n),jr.prop),s=ar(n),r=s.boundingSphere;$n.sc.add(i);let a=r.radius*1.02,o=a/oe(13*mn/180)*1,l={};for(let b of["uNight","uSI","uS"])l[b]=ke[b].value;let c=ke.uSun.value.clone(),h=ke.uSunC.value.clone(),m=ke.uSky.value.clone(),p=ke.uGnd.value.clone(),u=ke.uCam.value.clone(),d=ke.uF.value.clone();ke.uNight.value=0,ke.uSI.value=1.15,ke.uS.value=1e6,ke.uSun.value.set(.5,.75,.45).normalize(),ke.uSunC.value.set(16774102),ke.uSky.value.set(11065584),ke.uGnd.value.set(5930904),ke.uF.value.set(1e5,1e6),$n.c.position.set(r.center.x+o*.62,r.center.y+o*.42,r.center.z+o*.66),$n.c.lookAt(r.center),ke.uCam.value.copy($n.c.position);let _=Vn.getClearColor(new st).clone();Vn.setClearColor(0,0),Vn.setRenderTarget($n.rt),Vn.clear(),Vn.render($n.sc,$n.c),Vn.readRenderTargetPixels($n.rt,0,0,144,144,$n.buf),Vn.setRenderTarget(null),Vn.setClearColor(_,1);for(let b in l)ke[b].value=l[b];ke.uSun.value.copy(c),ke.uSunC.value.copy(h),ke.uSky.value.copy(m),ke.uGnd.value.copy(p),ke.uCam.value.copy(u),ke.uF.value.copy(d),$n.sc.remove(i);let g=document.createElement("canvas");g.width=g.height=144;let f=g.getContext("2d"),v=f.createImageData(144,144);for(let b=0;b<144;b++)for(let S=0;S<144;S++){let E=(b*144+S)*4,T=((143-b)*144+S)*4;for(let x=0;x<3;x++)v.data[E+x]=e?[16,58,84][x]:255*Mn($n.buf[T+x]/255,1/2.2);v.data[E+3]=$n.buf[T+3]}return f.putImageData(v,0,0),Oc[t]=g.toDataURL()}var qu=[],g1=0;function Vc(n){let e=Ni[n];qu=[...Object.keys(e.food),...e.hunt,...Object.keys(e.land),e.boss].filter(t=>!Oc[t]).sort((t,i)=>kt[t].lv-kt[i].lv)}function ju(n){qu.length&&++g1%n===0&&Ji(qu.shift())}var lt=(n,e=48)=>`<svg viewBox="0 0 ${e} ${e}">${n}</svg>`,Sn=(n,e=6,t="#fff",i="")=>`<path d="${n}" fill="none" stroke="${t}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${i}/>`,jt=(n,e,t,i="#fff")=>`<circle cx="${n}" cy="${e}" r="${t}" fill="${i}"/>`,Tt=(n,e="#fff")=>`<path d="${n}" fill="${e}"/>`,x1=Sn("M12 42C8 26 14 10 27 8c11-1 14 14 5 17-7 2-10-6-5-9",8)+[[12.5,35],[12.8,28],[15,21]].map(n=>jt(n[0]+1,n[1],1.7,"#0008")).join(""),Bt={arm:lt(x1),reach:lt(Sn("M7 24h34M14 15l-8 9 8 9M34 15l8 9-8 9",6)),str:lt(Tt("M4 18h6v12H4zM11 13h7v22h-7zM30 13h7v22h-7zM38 18h6v12h-6z")+Tt("M17 21h14v6H17z")),fins:lt(Sn("M9 10l13 14L9 38M25 10l13 14-13 14",7)),belly:lt(`<g transform="rotate(45 24 24)">${Tt("M24 3c9 0 14 7 14 14s-6 12-11 13l-1 8a4 4 0 1 1-4 0l-1-8C16 29 10 24 10 17S15 3 24 3z")}</g>`+jt(27,12,3,"#0003")),ink:lt(Tt("M24 5c6 0 6 7 11 8s9 4 7 10-5 4-5 9-6 9-11 7-8 5-13 1-1-9-5-13-2-11 4-11 6-11 12-11z")+jt(39,39,4)+jt(8,10,3)),shock:lt(Tt("M28 3L9 27h12l-4 18 21-27H26z")),whirl:lt(Sn("M24 24c3-3 7 0 5 4s-10 4-13-1 1-14 9-14 16 7 14 16-12 14-21 12S5 32 6 22",5)),slam:lt(Sn("M24 6v12M9 13l7 9M39 13l-7 9",6)+Tt("M4 34c5-7 9-7 13 0 3-8 11-8 14 0 4-7 8-7 13 0v8H4z")),baby:lt(Tt("M24 6c9 0 14 6 14 14 0 5-2 8-2 11 0 6 4 5 4 9-6 2-9-1-10-5-1 6-5 7-6 7s-5-1-6-7c-1 4-4 7-10 5 0-4 4-3 4-9 0-3-2-6-2-11C10 12 15 6 24 6z")+jt(18.5,21,4.4,"#0b3354")+jt(29.5,21,4.4,"#0b3354")+jt(17.3,19.6,1.5)+jt(28.3,19.6,1.5)),gold:lt(jt(24,24,17)+jt(24,24,17,"#0001")+jt(17.5,17,5)+Sn("M35 28a12 12 0 0 1-9 8",3,"#0003")),frenzy:lt(Tt("M25 3c2 9 13 13 13 26 0 9-6 16-14 16S10 38 10 30c0-6 3-9 5-13 1 4 3 5 5 5 1-8-1-13 5-19z")+Tt("M24 43c-5 0-7-4-7-8 0-5 5-7 6-12 4 4 8 7 8 12s-3 8-7 8z","#0003")),throwb:lt(jt(17,31,11)+jt(13.5,27,3,"#0003")+Sn("M24 15c6-6 15-4 17 5M41 9v11H30",5)),skin:lt(Tt("M24 3l17 6v13c0 12-7 19-17 23C14 41 7 34 7 22V9z")+Tt("M24 9v30c-7-3-11-9-11-17v-9z","#0002")),lung:lt(jt(18,30,12)+jt(35,17,7.5)+jt(33,36,4.5)+jt(14,25,3,"#0002")),start:lt(Sn("M10 25l14-14 14 14M10 40l14-14 14 14",7)),luck:lt(Tt("M24 4l6 13 14 2-10 10 2 15-12-7-12 7 2-15L4 19l14-2z")),play:lt(Tt("M12 6c0-3 3-4 6-2l22 16c3 2 3 6 0 8L18 44c-3 2-6 1-6-2z")),pause:lt(Tt("M11 7h9v34h-9zM28 7h9v34h-9z")),full:lt(Sn("M6 17V6h11M31 6h11v11M42 31v11H31M17 42H6V31",6)),gear:lt(Tt("M20 3h8l1.5 6 5 2.2 5.5-3 5 6-3.6 5 1 5 5.600 2.800-3 7-6-.5-4 4 .5 6-7 2.500-3.500-5h-5l-3.500 5-7-2.500.5-6-4-4-6 .5-3-7 5.500-2.800 1-5L3.500 14l5-6 5.500 3 5-2.200z")+jt(24,24,7,"#0b3354")),home:lt(Tt("M24 5L3 24h6v18h11V30h8v12h11V24h6z")),lock:lt(Sn("M15 22v-7a9 9 0 0 1 18 0v7",5)+Tt("M9 21h30v22H9z")),check:lt(Sn("M8 25l11 11 21-24",8)),left:lt(Sn("M31 7L14 24l17 17",8)),right:lt(Sn("M17 7l17 17-17 17",8)),x:lt(Sn("M10 10l28 28M38 10L10 38",8)),book:lt(Tt("M5 8c7-3 13-2 18 2v32c-5-4-11-5-18-2zM43 8c-7-3-13-2-18 2v32c5-4 11-5 18-2z")),brush:lt(Tt("M41 5c3 3 1 6-1 8L24 30l-7-7L34 6c2-2 5-3 7-1zM14 26l8 8c1 7-7 11-17 8 5-3 3-13 9-16z")),gift:lt(Tt("M5 15h38v9H5zM8 27h13v17H8zM27 27h13v17H27z")+Sn("M24 14c-4-9-14-9-13-3 1 3 7 3 13 3 6 0 12 0 13-3 1-6-9-6-13 3z",4)),snd:lt(Tt("M4 17h9L25 7v34L13 31H4z")+Sn("M32 17c4 4 4 10 0 14M37 11c8 7 8 19 0 26",4)),mus:lt(Tt("M17 8l24-5v29a7 6 0 1 1-5-6V13l-14 3v21a7 6 0 1 1-5-6z")),up:lt(Tt("M24 4l18 19H31v21H17V23H6z")),time:lt(jt(24,26,18)+Sn("M24 15v11l8 5",4,"#0b3354")+Tt("M19 3h10v5H19z")),mouse:lt('<rect x="11" y="4" width="26" height="40" rx="13" fill="#fff"/>'+Tt("M24 4c-8 0-13 5-13 13v2h13z","#ff5a3c")+'<rect x="22.500" y="4" width="3" height="16" fill="#0b3354"/>'),hand:lt(Tt("M18 4c3 0 4 2 4 4v13l12 3c4 1 6 3 5 7l-2 9c-1 3-3 5-6 5H20c-3 0-4-1-6-4L6 29c-1-3 1-5 4-4l4 3V8c0-2 1-4 4-4z")),skull:lt(Tt("M24 4c11 0 18 7 18 17 0 6-3 10-7 12v8H13v-8c-4-2-7-6-7-12C6 11 13 4 24 4z")+jt(16.5,22,5,"#0b3354")+jt(31.5,22,5,"#0b3354")+Tt("M24 27l3 6h-6z","#0b3354"))},Gc=n=>"#"+n.toString(16).padStart(6,"0"),ef=(n,e)=>{let t=e?"#123f5e":Gc(n.a),i=e?"#0d3049":Gc(n.b),s=e?"#0d3049":Gc(n.s),r=e?"#0d3049":Gc(n.e);return`<svg viewBox="0 0 100 100"><g stroke="${i}" stroke-width="13" fill="none" stroke-linecap="round"><path d="M22 66C4 74 6 92 18 88M78 66c18 8 16 26 4 22M38 74c-6 14-12 16-10 20M62 74c6 14 12 16 10 20"/></g><path d="M50 6c24 0 34 18 32 36-1 9-4 14-4 20 0 12-12 18-28 18S22 74 22 62c0-6-3-11-4-20C16 24 26 6 50 6z" fill="${t}"/><g fill="${s}"><circle cx="36" cy="20" r="5"/><circle cx="58" cy="15" r="4"/><circle cx="70" cy="27" r="5"/><circle cx="27" cy="33" r="3"/></g>${e?"":`<circle cx="35" cy="48" r="13" fill="#fff"/><circle cx="65" cy="48" r="13" fill="#fff"/><circle cx="36" cy="49" r="9.500" fill="${r}"/><circle cx="64" cy="49" r="9.500" fill="${r}"/><circle cx="37" cy="50" r="5" fill="#14060c"/><circle cx="63" cy="50" r="5" fill="#14060c"/><circle cx="34.500" cy="47" r="2.200" fill="#fff"/><circle cx="60.500" cy="47" r="2.200" fill="#fff"/><path d="M20 36l28 6M80 36l-28 6" stroke="${i}" stroke-width="7" stroke-linecap="round"/>`}<path d="M36 67h28c0 8-6 11-14 11s-14-3-14-11z" fill="${e?"#0d3049":"#4a0a18"}"/>${e?"":'<path d="M39 67l3.500 5 3.500-5 4 5 4-5 3.500 5 3.500-5z" fill="#fff"/>'}</svg>`};var Ut=null,uo,hr,ea,Hc={},Hp={},Ci=null,Wc=null,Wp=0,vn={snd:1,mus:1,mute:0},v1="pop1 pop2 pop3 nib wood crunch crash slam splash drip boom boomb thud hurt dive whoosh whoosf level pick hover click buy coin pour fanf fire dead deny boss zap laser aim ink rage taste tick thunder pop4 torp latch star".split(" "),_1={menu:3840/104,hunt:5760/140,boss:4800/152},Xp=async n=>{if(Hc[n])return Hc[n];try{let e=await fetch((typeof PORTAL<"u"?"":"sfx/")+n+".mp3");if(!e.ok)return null;let t=await e.arrayBuffer();return Hc[n]=await new Promise((i,s)=>Ut.decodeAudioData(t,i,s))}catch{return null}};function ta(){if(!Ut){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ut=new n,ea=Ut.createDynamicsCompressor(),ea.threshold.value=-14,ea.ratio.value=5,ea.connect(Ut.destination),uo=Ut.createGain(),hr=Ut.createGain(),uo.connect(ea),hr.connect(ea),ur();for(let e of v1)Xp(e);Wc&&Fs(Wc)}Ut.state!=="running"&&!Wp&&Ut.resume().catch(()=>{})}function ur(){Ut&&(uo.gain.value=vn.snd&&!vn.mute?.9:0,hr.gain.cancelScheduledValues(Ut.currentTime),hr.gain.value=vn.mus&&!vn.mute?.5:0)}function tf(n){Wp=n,Ut&&(n?Ut.suspend().catch(()=>{}):Ut.resume().catch(()=>{}))}function Fe(n,e=1,t=1,i=.03,s=0){if(!Ut||!vn.snd||vn.mute||Ut.state!=="running")return;let r=Hc[n],a=Ut.currentTime;if(!r||a-(Hp[n]||-9)<i)return;Hp[n]=a;let o=Ut.createBufferSource(),l=Ut.createGain();if(o.buffer=r,o.playbackRate.value=t,l.gain.value=e,o.connect(l),s&&Ut.createStereoPanner){let c=Ut.createStereoPanner();c.pan.value=Math.max(-.8,Math.min(.8,s)),l.connect(c),c.connect(uo)}else l.connect(uo);o.start()}async function Fs(n){if(Wc=n,!Ut||Ci&&Ci.n===n)return;let e=await Xp("m_"+n);if(!e||Wc!==n||Ci&&Ci.n===n)return;let t=Ut.currentTime;Ci&&(Ci.g.gain.cancelScheduledValues(t),Ci.g.gain.setValueAtTime(Ci.g.gain.value,t),Ci.g.gain.linearRampToValueAtTime(0,t+.5),Ci.s.stop(t+.6));let i=Ut.createBufferSource(),s=Ut.createGain();i.buffer=e,i.loop=!0,i.loopStart=.2,i.loopEnd=.2+_1[n],s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(1,t+.4),i.connect(s),s.connect(hr),i.start(t,.25),Ci={n,s:i,g:s}}function na(n){hr&&vn.mus&&!vn.mute&&hr.gain.setTargetAtTime(n?.2:.5,Ut.currentTime,.15)}var Os={en:{goal:"Goal: reach level {n} and eat the boss ship",play:"PLAY",again:"HUNT AGAIN",up:"Upgrades",skins:"Skins",menu:"Food menu",quests:"Cravings",home:"Home",resume:"RESUME",paused:"Paused",leave:"End hunt",claim:"Claim",gift:"Daily treat",day:"Day {n}",tomorrow:"Come back tomorrow!",max:"MAX",lv:"Level {n}",best:"Best",time:"Time",eaten:"Eaten",combo:"Combo",newb:"NEW RECORD!",yum:"STILL HUNGRY!",win:"WHAT A FEAST!",opened:"New sea: {n}",tide:"Higher tide {n}: tougher ships, more pearls",lock:"Eat the boss of {n}",pick:"GROW A NEW POWER",move:"Move",dive:"Hold to dive, let go to leap",eat:"Grab small things to grow",newt:"NEW TASTE",boss:"{n} is here!",music:"Music",sound:"Sound",lang:"Language",full:"Full screen",wear:"WEAR",worn:"WEARING",r:["Sunny Bay","Pirate Cove","Frozen North","Neon Harbor","Iron Fleet"],b:["The Duchess","Ghost Flagship","Titan Icebreaker","Star of the Seas","Iron Fortress"],U:{str:["Strong arms","Tear ships apart faster"],belly:["Big belly","Hunt for longer"],reach:["Long arms","Grab from further away"],speed:["Fast fins","Swim faster"],skin:["Thick skin","Hits hurt less"],greed:["Pearl nose","Every bite pays more"],lung:["Deep breath","Dive for longer"],start:["Early bird","Start one level bigger"],arm:["Extra arm","Always one more arm"],luck:["Lucky star","More powers to choose from"]},M:{arm:["Extra arm","One more arm to grab with"],reach:["Long arms","+15% reach"],grip:["Iron grip","+30% strength"],fins:["Turbo fins","+11% speed"],belly:["Bigger belly","+22% belly and a full snack"],ink:["Ink cloud","Hits release ink, ships lose sight of you"],shock:["Electric skin","Zaps nearby ships"],whirl:["Whirlpool","Small things drift to you"],slam:["Big splash","Your leap hits harder and wider"],baby:["Little helper","A baby kraken hunts with you"],gold:["Golden tooth","+22% pearls"],frenzy:["Feeding frenzy","Every 12 combo: rage for a while"],throwb:["Return to sender","Catch cannonballs and throw them back"]},q:{eat:"Eat {n}",lv:"Reach level {n}",splash:"Eat {n} with one leap",combo:"Make a {n} combo",time:"Survive {n} seconds",pearls:"Earn {n} pearls in one hunt"},need:{lv:"Reach level {n}",boss:"Eat boss {n}",eat:"Eat {n} things"}},tr:{goal:"Hedef: {n}. seviyeye ula\u015F, dev gemiyi ye",play:"OYNA",again:"Y\u0130NE AVLAN",up:"G\xFC\xE7lendir",skins:"Renkler",menu:"Yemek listesi",quests:"Can\u0131n\u0131n \xE7ektikleri",home:"Ana sayfa",resume:"DEVAM",paused:"Durdu",leave:"Av\u0131 bitir",claim:"Al",gift:"G\xFCnl\xFCk ikram",day:"{n}. g\xFCn",tomorrow:"Yar\u0131n yine gel!",max:"TAM",lv:"Seviye {n}",best:"En iyi",time:"S\xFCre",eaten:"Yenen",combo:"Seri",newb:"YEN\u0130 REKOR!",yum:"H\xC2L\xC2 A\xC7!",win:"NE Z\u0130YAFET!",opened:"Yeni deniz: {n}",tide:"{n}. kabarma: gemiler daha g\xFC\xE7l\xFC, inciler daha \xE7ok",lock:"\xD6nce \u015Fu denizin devini ye: {n}",pick:"YEN\u0130 B\u0130R G\xDC\xC7 SE\xC7",move:"Y\xFCz",dive:"Bas\u0131l\u0131 tut dal, b\u0131rak f\u0131rla",eat:"K\xFC\xE7\xFCkleri yakala, b\xFCy\xFC",newt:"YEN\u0130 TAT",boss:"{n} geldi!",music:"M\xFCzik",sound:"Ses",lang:"Dil",full:"Tam ekran",wear:"G\u0130Y",worn:"\xDCZER\u0130NDE",r:["G\xFCne\u015Fli Koy","Korsan Koyu","Buzlu Kuzey","Neon Liman","Demir Filo"],b:["D\xFC\u015Fes","Hayalet Amiral Gemisi","Dev Buzk\u0131ran","Denizlerin Y\u0131ld\u0131z\u0131","Demir Kale"],U:{str:["G\xFC\xE7l\xFC kollar","Gemileri daha h\u0131zl\u0131 par\xE7ala"],belly:["Koca g\xF6bek","Daha uzun avlan"],reach:["Uzun kollar","Daha uzaktan yakala"],speed:["H\u0131zl\u0131 y\xFCzge\xE7","Daha h\u0131zl\u0131 y\xFCz"],skin:["Kal\u0131n deri","Vuru\u015Flar daha az ac\u0131t\u0131r"],greed:["\u0130nci burnu","Her lokma daha \xE7ok kazand\u0131r\u0131r"],lung:["Derin nefes","Daha uzun dal"],start:["Erkenci","Bir seviye b\xFCy\xFCk ba\u015Fla"],arm:["Fazladan kol","Hep bir kol fazla"],luck:["\u015Eans y\u0131ld\u0131z\u0131","Se\xE7ecek daha \xE7ok g\xFC\xE7"]},M:{arm:["Fazladan kol","Yakalayan bir kol daha"],reach:["Uzun kollar","+%15 menzil"],grip:["Demir kavray\u0131\u015F","+%30 g\xFC\xE7"],fins:["Turbo y\xFCzge\xE7","+%11 h\u0131z"],belly:["Daha koca g\xF6bek","+%22 g\xF6bek ve bol bir at\u0131\u015Ft\u0131rma"],ink:["M\xFCrekkep bulutu","Vurulunca m\xFCrekkep sal, gemiler seni g\xF6remesin"],shock:["Elektrikli deri","Yak\u0131ndaki gemileri \xE7arpar"],whirl:["Girdap","K\xFC\xE7\xFCk \u015Feyler sana s\xFCr\xFCklenir"],slam:["B\xFCy\xFCk \u015Faplak","F\u0131rlay\u0131\u015F\u0131n daha sert ve geni\u015F vurur"],baby:["K\xFC\xE7\xFCk yard\u0131mc\u0131","Yavru bir kraken seninle avlan\u0131r"],gold:["Alt\u0131n di\u015F","+%22 inci"],frenzy:["Yeme \xE7\u0131lg\u0131nl\u0131\u011F\u0131","Her 12 seride bir s\xFCre \xF6fkelen"],throwb:["\u0130ade","G\xFClleleri tut, geri f\u0131rlat"]},q:{eat:"{n} tane ye",lv:"{n}. seviyeye ula\u015F",splash:"Tek f\u0131rlay\u0131\u015Fta {n} \u015Fey ye",combo:"{n} seri yap",time:"{n} saniye dayan",pearls:"Bir avda {n} inci kazan"},need:{lv:"{n}. seviyeye ula\u015F",boss:"{n}. devi ye",eat:"{n} \u015Fey ye"}},es:{goal:"Meta: llega al nivel {n} y c\xF3mete el barco jefe",play:"JUGAR",again:"OTRA CAZA",up:"Mejoras",skins:"Aspectos",menu:"Men\xFA",quests:"Antojos",home:"Inicio",resume:"SEGUIR",paused:"Pausa",leave:"Terminar caza",claim:"Recoger",gift:"Regalo diario",day:"D\xEDa {n}",tomorrow:"\xA1Vuelve ma\xF1ana!",max:"M\xC1X",lv:"Nivel {n}",best:"R\xE9cord",time:"Tiempo",eaten:"Comidos",combo:"Combo",newb:"\xA1NUEVO R\xC9CORD!",yum:"\xA1A\xDAN CON HAMBRE!",win:"\xA1VAYA FEST\xCDN!",opened:"Nuevo mar: {n}",tide:"Marea {n}: barcos m\xE1s duros, m\xE1s perlas",lock:"C\xF3mete al jefe de {n}",pick:"ELIGE UN PODER",move:"Nada",dive:"Mant\xE9n para bucear, suelta para saltar",eat:"Atrapa cosas peque\xF1as y crece",newt:"NUEVO SABOR",boss:"\xA1Llega {n}!",music:"M\xFAsica",sound:"Sonido",lang:"Idioma",full:"Pantalla completa",wear:"PONER",worn:"PUESTO",r:["Bah\xEDa Soleada","Cala Pirata","Norte Helado","Puerto Ne\xF3n","Flota de Hierro"],b:["La Duquesa","Buque Fantasma","Rompehielos Tit\xE1n","Estrella de los Mares","Fortaleza de Hierro"],U:{str:["Brazos fuertes","Rompe barcos m\xE1s r\xE1pido"],belly:["Gran barriga","Caza durante m\xE1s tiempo"],reach:["Brazos largos","Agarra desde m\xE1s lejos"],speed:["Aletas veloces","Nada m\xE1s r\xE1pido"],skin:["Piel gruesa","Los golpes duelen menos"],greed:["Olfato de perlas","Cada bocado da m\xE1s"],lung:["Buen fondo","Bucea m\xE1s tiempo"],start:["Madrugador","Empieza un nivel m\xE1s grande"],arm:["Brazo extra","Siempre un brazo m\xE1s"],luck:["Buena estrella","M\xE1s poderes para elegir"]},M:{arm:["Brazo extra","Un brazo m\xE1s para agarrar"],reach:["Brazos largos","+15 % de alcance"],grip:["Agarre de hierro","+30 % de fuerza"],fins:["Aletas turbo","+11 % de velocidad"],belly:["M\xE1s barriga","+22 % de barriga y un buen bocado"],ink:["Nube de tinta","Al recibir golpes sueltas tinta y te pierden de vista"],shock:["Piel el\xE9ctrica","Electrocuta barcos cercanos"],whirl:["Remolino","Lo peque\xF1o viene hacia ti"],slam:["Gran planchazo","Tu salto golpea m\xE1s fuerte y m\xE1s lejos"],baby:["Peque\xF1o ayudante","Un beb\xE9 kraken caza contigo"],gold:["Diente de oro","+22 % de perlas"],frenzy:["Frenes\xED","Cada 12 de combo: furia un rato"],throwb:["Devoluci\xF3n","Atrapa balas de ca\xF1\xF3n y devu\xE9lvelas"]},q:{eat:"Come {n}",lv:"Llega al nivel {n}",splash:"Come {n} de un salto",combo:"Haz un combo de {n}",time:"Sobrevive {n} segundos",pearls:"Gana {n} perlas en una caza"},need:{lv:"Llega al nivel {n}",boss:"C\xF3mete al jefe {n}",eat:"Come {n} cosas"}},de:{goal:"Ziel: Stufe {n} erreichen und das Boss-Schiff fressen",play:"SPIELEN",again:"NOCHMAL JAGEN",up:"Upgrades",skins:"Farben",menu:"Speisekarte",quests:"Hei\xDFhunger",home:"Start",resume:"WEITER",paused:"Pause",leave:"Jagd beenden",claim:"Abholen",gift:"Tagesgeschenk",day:"Tag {n}",tomorrow:"Komm morgen wieder!",max:"MAX",lv:"Stufe {n}",best:"Rekord",time:"Zeit",eaten:"Gefressen",combo:"Kombo",newb:"NEUER REKORD!",yum:"IMMER NOCH HUNGRIG!",win:"WAS F\xDCR EIN FESTMAHL!",opened:"Neues Meer: {n}",tide:"Flut {n}: st\xE4rkere Schiffe, mehr Perlen",lock:"Friss erst den Boss: {n}",pick:"W\xC4HLE EINE KRAFT",move:"Schwimmen",dive:"Halten zum Tauchen, loslassen zum Springen",eat:"Schnapp dir Kleines und wachse",newt:"NEUER GESCHMACK",boss:"{n} ist da!",music:"Musik",sound:"T\xF6ne",lang:"Sprache",full:"Vollbild",wear:"ANZIEHEN",worn:"GEW\xC4HLT",r:["Sonnenbucht","Piratenbucht","Eisiger Norden","Neonhafen","Eiserne Flotte"],b:["Die Herzogin","Geister-Flaggschiff","Titan-Eisbrecher","Stern der Meere","Eiserne Festung"],U:{str:["Starke Arme","Zerlege Schiffe schneller"],belly:["Dicker Bauch","Jage l\xE4nger"],reach:["Lange Arme","Greife aus gr\xF6\xDFerer Entfernung"],speed:["Schnelle Flossen","Schwimme schneller"],skin:["Dicke Haut","Treffer tun weniger weh"],greed:["Perlennase","Jeder Bissen bringt mehr"],lung:["Langer Atem","Tauche l\xE4nger"],start:["Fr\xFChstarter","Starte eine Stufe gr\xF6\xDFer"],arm:["Extra-Arm","Immer ein Arm mehr"],luck:["Gl\xFCcksstern","Mehr Kr\xE4fte zur Auswahl"]},M:{arm:["Extra-Arm","Ein Arm mehr zum Greifen"],reach:["Lange Arme","+15 % Reichweite"],grip:["Eiserner Griff","+30 % St\xE4rke"],fins:["Turboflossen","+11 % Tempo"],belly:["Gr\xF6\xDFerer Bauch","+22 % Bauch und ein gro\xDFer Snack"],ink:["Tintenwolke","Treffer setzen Tinte frei, Schiffe verlieren dich"],shock:["Elektrohaut","Schockt Schiffe in der N\xE4he"],whirl:["Strudel","Kleines treibt zu dir"],slam:["Gro\xDFer Platscher","Dein Sprung trifft h\xE4rter und weiter"],baby:["Kleiner Helfer","Ein Baby-Krake jagt mit dir"],gold:["Goldzahn","+22 % Perlen"],frenzy:["Fressrausch","Alle 12 Kombo: kurz in Rage"],throwb:["Zur\xFCck an Absender","Fange Kanonenkugeln und wirf sie zur\xFCck"]},q:{eat:"Friss {n}",lv:"Erreiche Stufe {n}",splash:"Friss {n} mit einem Sprung",combo:"Schaffe eine {n}er-Kombo",time:"\xDCberlebe {n} Sekunden",pearls:"Verdiene {n} Perlen in einer Jagd"},need:{lv:"Erreiche Stufe {n}",boss:"Friss Boss {n}",eat:"Friss {n} Dinge"}},fr:{goal:"But : atteins le niveau {n} et d\xE9vore le navire g\xE9ant",play:"JOUER",again:"REPARTIR EN CHASSE",up:"Am\xE9liorations",skins:"Couleurs",menu:"La carte",quests:"Envies",home:"Accueil",resume:"REPRENDRE",paused:"Pause",leave:"Finir la chasse",claim:"Prendre",gift:"Cadeau du jour",day:"Jour {n}",tomorrow:"Reviens demain !",max:"MAX",lv:"Niveau {n}",best:"Record",time:"Temps",eaten:"Mang\xE9s",combo:"Combo",newb:"NOUVEAU RECORD !",yum:"ENCORE FAIM !",win:"QUEL FESTIN !",opened:"Nouvelle mer : {n}",tide:"Mar\xE9e {n} : navires plus forts, plus de perles",lock:"Mange d\u2019abord le boss : {n}",pick:"CHOISIS UN POUVOIR",move:"Nage",dive:"Maintiens pour plonger, rel\xE2che pour bondir",eat:"Attrape les petites choses et grandis",newt:"NOUVEAU GO\xDBT",boss:"{n} arrive !",music:"Musique",sound:"Sons",lang:"Langue",full:"Plein \xE9cran",wear:"METTRE",worn:"PORT\xC9",r:["Baie du Soleil","Crique des Pirates","Grand Nord","Port N\xE9on","Flotte de Fer"],b:["La Duchesse","Vaisseau fant\xF4me","Brise-glace Titan","\xC9toile des Mers","Forteresse de Fer"],U:{str:["Bras puissants","Brise les navires plus vite"],belly:["Gros ventre","Chasse plus longtemps"],reach:["Longs bras","Attrape de plus loin"],speed:["Nageoires vives","Nage plus vite"],skin:["Peau \xE9paisse","Les coups font moins mal"],greed:["Flair \xE0 perles","Chaque bouch\xE9e rapporte plus"],lung:["Grand souffle","Plonge plus longtemps"],start:["L\xE8ve-t\xF4t","Commence un niveau plus grand"],arm:["Bras en plus","Toujours un bras de plus"],luck:["Bonne \xE9toile","Plus de pouvoirs au choix"]},M:{arm:["Bras en plus","Un bras de plus pour attraper"],reach:["Longs bras","+15 % de port\xE9e"],grip:["Poigne de fer","+30 % de force"],fins:["Nageoires turbo","+11 % de vitesse"],belly:["Ventre plus gros","+22 % de ventre et un bon encas"],ink:["Nuage d\u2019encre","Touch\xE9, tu l\xE2ches de l\u2019encre : on te perd de vue"],shock:["Peau \xE9lectrique","Foudroie les navires proches"],whirl:["Tourbillon","Les petites choses viennent \xE0 toi"],slam:["Grand plat","Ton bond frappe plus fort et plus loin"],baby:["Petit assistant","Un b\xE9b\xE9 kraken chasse avec toi"],gold:["Dent en or","+22 % de perles"],frenzy:["Fr\xE9n\xE9sie","Tous les 12 de combo : rage un moment"],throwb:["Retour \xE0 l\u2019envoyeur","Attrape les boulets et renvoie-les"]},q:{eat:"Manges-en {n}",lv:"Atteins le niveau {n}",splash:"Manges-en {n} d\u2019un seul bond",combo:"Fais un combo de {n}",time:"Survis {n} secondes",pearls:"Gagne {n} perles en une chasse"},need:{lv:"Atteins le niveau {n}",boss:"Mange le boss {n}",eat:"Mange {n} choses"}},pt:{goal:"Meta: chegue ao n\xEDvel {n} e devore o navio-chefe",play:"JOGAR",again:"CA\xC7AR DE NOVO",up:"Melhorias",skins:"Visuais",menu:"Card\xE1pio",quests:"Desejos",home:"In\xEDcio",resume:"CONTINUAR",paused:"Pausado",leave:"Encerrar ca\xE7a",claim:"Pegar",gift:"Presente di\xE1rio",day:"Dia {n}",tomorrow:"Volte amanh\xE3!",max:"M\xC1X",lv:"N\xEDvel {n}",best:"Recorde",time:"Tempo",eaten:"Comidos",combo:"Combo",newb:"NOVO RECORDE!",yum:"AINDA COM FOME!",win:"QUE BANQUETE!",opened:"Novo mar: {n}",tide:"Mar\xE9 {n}: navios mais fortes, mais p\xE9rolas",lock:"Coma o chefe de {n}",pick:"ESCOLHA UM PODER",move:"Nadar",dive:"Segure para mergulhar, solte para saltar",eat:"Agarre coisas pequenas e cres\xE7a",newt:"NOVO SABOR",boss:"{n} chegou!",music:"M\xFAsica",sound:"Som",lang:"Idioma",full:"Tela cheia",wear:"USAR",worn:"EM USO",r:["Ba\xEDa Ensolarada","Enseada Pirata","Norte Gelado","Porto Neon","Frota de Ferro"],b:["A Duquesa","Navio Fantasma","Quebra-gelo Tit\xE3","Estrela dos Mares","Fortaleza de Ferro"],U:{str:["Bra\xE7os fortes","Destrua navios mais r\xE1pido"],belly:["Barrig\xE3o","Cace por mais tempo"],reach:["Bra\xE7os longos","Agarre de mais longe"],speed:["Nadadeiras velozes","Nade mais r\xE1pido"],skin:["Pele grossa","Os golpes doem menos"],greed:["Faro de p\xE9rolas","Cada mordida rende mais"],lung:["F\xF4lego","Mergulhe por mais tempo"],start:["Madrugador","Comece um n\xEDvel maior"],arm:["Bra\xE7o extra","Sempre um bra\xE7o a mais"],luck:["Estrela da sorte","Mais poderes para escolher"]},M:{arm:["Bra\xE7o extra","Mais um bra\xE7o para agarrar"],reach:["Bra\xE7os longos","+15% de alcance"],grip:["Pegada de ferro","+30% de for\xE7a"],fins:["Nadadeiras turbo","+11% de velocidade"],belly:["Barriga maior","+22% de barriga e um belo lanche"],ink:["Nuvem de tinta","Ao ser atingido solta tinta e os navios perdem voc\xEA"],shock:["Pele el\xE9trica","D\xE1 choque nos navios pr\xF3ximos"],whirl:["Redemoinho","Coisas pequenas v\xEAm at\xE9 voc\xEA"],slam:["Barrigada","Seu salto acerta mais forte e mais longe"],baby:["Ajudantezinho","Um beb\xEA kraken ca\xE7a com voc\xEA"],gold:["Dente de ouro","+22% de p\xE9rolas"],frenzy:["Frenesi","A cada 12 de combo: f\xFAria por um tempo"],throwb:["Devolu\xE7\xE3o","Pegue balas de canh\xE3o e jogue de volta"]},q:{eat:"Coma {n}",lv:"Chegue ao n\xEDvel {n}",splash:"Coma {n} com um salto",combo:"Fa\xE7a um combo de {n}",time:"Sobreviva {n} segundos",pearls:"Ganhe {n} p\xE9rolas em uma ca\xE7a"},need:{lv:"Chegue ao n\xEDvel {n}",boss:"Coma o chefe {n}",eat:"Coma {n} coisas"}}},qp={en:"English",tr:"T\xFCrk\xE7e",es:"Espa\xF1ol",de:"Deutsch",fr:"Fran\xE7ais",pt:"Portugu\xEAs"},ln=Os.en,Xc="en",nf=n=>{n=(n||"en").slice(0,2).toLowerCase(),Os[n]||(n="en"),Xc=n,ln=Os[n],document.documentElement.lang=n},$p=(n,e)=>String(n).replace("{n}",e);{let n=e=>JSON.stringify(Object.keys(e));for(let e in Os)for(let t of["","U","M","q","need"])n(t?Os[e][t]:Os[e])!==n(t?Os.en[t]:Os.en)&&console.warn("lang",e,t)}var{min:Qt,max:Hn,round:ds,floor:ji,random:Ii,hypot:xo,atan2:M1,abs:Qc,sin:Yp,cos:Zp,PI:zb,pow:nm}=Math,be=n=>document.querySelector(n),Qi=$p,uf=typeof PORTAL<"u"&&PORTAL,sf=typeof NODEV>"u"&&/[?&]dev/.test(location.search),ia=null,qc="krakatoon1",S1=()=>ia,se={v:1,pearls:0,up:{},reg:0,beat:0,stars:0,skin:0,seen:{},best:{},q:[],qn:0,day:"",streak:0,runs:0,eaten:0,blv:1,snd:1,mus:1,lang:"",tut:0,nsk:0},im={get(){if(ia)try{return ia.data.getItem(qc)}catch{}try{return localStorage.getItem(qc)}catch{return null}},set(n){if(ia)try{ia.data.setItem(qc,n);return}catch{}try{localStorage.setItem(qc,n)}catch{}}},Ki=()=>im.set(JSON.stringify(se)),b1=()=>{try{let n=JSON.parse(im.get()||"null");n&&n.v===1&&(se={...se,...n})}catch{}},ri=n=>(n=ji(n),n<1e4?String(n):n<1e6?(n/1e3).toFixed(n<1e5?1:0).replace(/\.0$/,"")+"K":(n/1e6).toFixed(2).replace(/0$/,"")+"M"),mr='<span class="pl"></span>',sm={str:"#ff5a3c",belly:"#3ecf58",reach:"#a45cff",speed:"#35a5ff",skin:"#7f8f9c",greed:"#f0a818",lung:"#21c7b7",start:"#ff8a2e",arm:"#e8468a",luck:"#3fae5a",grip:"#ff5a3c",fins:"#35a5ff",ink:"#4a3a86",shock:"#f0a818",whirl:"#21a7d7",slam:"#2f7fe0",baby:"#ff8a5a",gold:"#f0a818",frenzy:"#f0442e",throwb:"#5a6b78"},w1={str:"str",belly:"belly",reach:"reach",speed:"fins",skin:"skin",greed:"gold",lung:"lung",start:"start",arm:"arm",luck:"luck"},T1={grip:"str"},Ze="load",re=null,ui=0,Zc=0;var eh=0,dr=0,ff=0,_t=0,E1=0,rm=[],pr=!1,po=0,Mo=0,rf=-1,af=0,of=-1,Jc=0,vo="",Yn=be("#ui"),fs=!1,Kc=0,Pi=null,lf=0,Jp=0,ra={x:0,z:0,dive:!1},Gn={},cn={x:0,y:0,on:0,d:0},It={id:null,x0:0,y0:0,x:0,y:0},aa={k:0,t:0},So={hud:n=>be("#hud").classList.toggle("hid",!n),fs:()=>!uf&&document.fullscreenEnabled};function A1(){let n=se.qn++,e=Qt(se.beat,4),t=1+Qt(n,30)*.06,i=Ni[e],s,r=["eat","lv","eat","splash","eat","combo","time","eat","pearls"],a=r[n%r.length],o=se.q.map(l=>l.id);if(a==="eat"){let l=Object.keys(i.food).filter(m=>kt[m].lv<11&&!o.includes(m)),c=n===0?"crate":n===2?"fisher":l[ji(Ii()*l.length)],h=kt[c].small||kt[c].under;s={t:a,id:c,n:ds((h?12:6)*t)}}else a==="lv"?s={t:a,n:Qt(15,n===1?6:8+ji(n/4))}:a==="splash"?s={t:a,n:Qt(12,3+ji(n/7))}:a==="combo"?s={t:a,n:Qt(120,12+ji(n*1.6))}:a==="time"?s={t:a,n:Qt(240,90+n*4)}:s={t:a,n:ds(120*i.pay*t/10)*10};return s.h=0,s.rw=ds(45*i.pay*t*(a==="eat"?1:1.25)/5)*5,s}var df=()=>{for(;se.q.length<3;)se.q.push(A1())},R1=n=>{n.h>=n.n&&!n.d&&(n.d=1,lm(`<div class="q">${Bt.check}<span>${am(n)}</span>+${ri(n.rw)} ${mr}</div>`),Fe("fanf",.7))},am=n=>Qi(ln.q[n.t],ri(n.n)),C1=n=>n.t==="eat"?`<img src="${Ji(n.id)}" alt="">`:Bt[{lv:"up",splash:"slam",combo:"frenzy",time:"time",pearls:"gold"}[n.t]],sa=(n,e,t)=>{for(let i of se.q)i.t===n&&!i.d&&(n!=="eat"||i.id===t)&&(i.h=n==="eat"?i.h+1:Hn(i.h,e),R1(i))},om=n=>`<div class="q"><div class="im">${C1(n)}</div><div class="tx">${am(n)}<div class="pb"><i style="width:${Qt(100,100*n.h/n.n)}%"></i></div></div><div class="rw t">${n.d?'<span style="display:inline-block;width:1.2em;height:1.2em;vertical-align:-.2em">'+Bt.check+"</span>":""}${ri(n.rw)} ${mr}</div></div>`,lm=n=>{let e=document.createElement("div");e.innerHTML=n;let t=e.firstElementChild&&e.children.length===1&&e.firstElementChild.tagName==="DIV"?e.firstElementChild:e;for(be("#tst").append(t);be("#tst").children.length>4;)be("#tst").firstChild.remove();setTimeout(()=>t.remove(),3e3)},jc=(n,e="#fff")=>{let t=be("#say");t.textContent=n,t.style.color=e,t.className="t",t.offsetWidth,t.className="t go"},zs=n=>(Qr(n,0,re.k.z)[0]/innerWidth-.5)*1.4,$c=n=>Hn(.15,1-xo(n.x-re.k.x,n.z-re.k.z)/re.view/1.6);function cm(n,e,t,i,s){let r=re.k,a=r.s,o=Us;if(!re.opt.idle)switch(n){case"latch":Fe("latch",.25,.8+Ii()*.3,.06,zs(e.x));break;case"crack":if(o.crack(e,e.t.land?e.gy:e.y,a),e.t.small||e.t.under)Fe("pop1",.5,1+Ii()*.4,.04,zs(e.x));else{let l=e.lv>=r.L-2;Fe(l?"crash":"crunch",l?.85:.6,l?.8+Ii()*.15:.9+Ii()*.3,.05,zs(e.x)),Fe("wood",.5,.7+Ii()*.4,.05),l&&(Fe("thud",.55,1.1),o.shake(.16),lf=.05)}break;case"eat":{o.eat(e,a,e.t.small?1:4);let l=nm(2,Qt(re.combo,24)/24);if(Fe(e.t.small||e.t.under?"pop2":"pop3",e.t.small?.5:.8,l*(e.t.small?1:.8),.025),e.t.small||Fe("nib",.5,.7),e.t.id==="chest"&&(Fe("pour",.6),o.pearls(r,8)),sa("eat",1,e.t.id),sa("combo",re.combo),!se.seen[e.t.id]){let c=ds((3+e.t.lv)*re.R.pay);se.seen[e.t.id]=0,re.pearls+=c,lm(`<div><img src="${Ji(e.t.id)}" alt=""><span class="t" style="color:var(--go)">${ln.newt}</span>+${ri(c)} ${mr}</div>`),Fe("taste",.5,1,.4)}se.seen[e.t.id]++,se.eaten++;break}case"level":o.level(r),Fe("level",.8,1+r.L*.012),be("#lvw").classList.remove("pp"),be("#lvw").offsetWidth,be("#lvw").classList.add("pp"),sa("lv",r.L),o.shake(.12);break;case"pick":dr++,ff=.55;break;case"breach":o.breach(r,e,t),Fe("splash",.8,.6+.2*(1-e)),Fe(e>.5?"boomb":"boom",.35+e*.4,1.15-e*.3),po++,sa("splash",i),i>=5&&(jc(i+"\xD7","#ffcf3f"),Fe("pop4",.5));break;case"dive":Fe("dive",.5,1.1),o.splash(r.x,r.z,a,10);break;case"splash":o.splash(e,t,i,s?14:8),Fe("splash",s?.6:.22,.9+Ii()*.4,.06,zs(e));break;case"boom":o.boom(e,t,i),Fe("boom",.55,.9+Ii()*.3,.08,zs(e)),o.shake(.2);break;case"hurt":Fe("hurt",.9,.9),Fe("thud",.6,.8),o.shake(.45),o.boom(t,i,a*.8,a*.6),be("#vg").style.transition="none",be("#vg").style.opacity=.75,setTimeout(()=>{be("#vg").style.transition="opacity .5s",be("#vg").style.opacity=0},60);break;case"fire":o.fire(e,a),Fe("boom",.5*$c(e),1.3+Ii()*.4,.05,zs(e.x));break;case"drop":Fe("whoosf",.4*$c(e),.7);break;case"torp":Fe("torp",.5*$c(e),1.3,.2,zs(e.x));break;case"aim":Fe("aim",.4*$c(e),1.2,.2,zs(e.x));break;case"laser":Fe("laser",.8,.7,.05),Fe("zap",.4,.6),o.shake(.1);break;case"zap":o.zap(r,e),Fe("zap",.4,1+Ii()*.3,.1);break;case"ink":o.ink(e,t,re.reach),Fe("ink",.5,.8);break;case"back":Fe("whoosh",.6,1.4);break;case"frenzy":Fe("rage",.7,.8),Us.level(r);break;case"hunter":Ze==="play"&&!se.tut2&&(se.tut2=1);break;case"boss":Pi=e,Fs("boss"),Fe("boss",.9),jc(Qi(ln.boss,ln.b[re.reg]),"#ff8ad8"),be("#bs").classList.remove("hid"),be("#bs img").src=be("#arr img").src=Ji(e.t.id);break;case"phase":Fe("slam",.8),o.shake(.8),o.breach(r,.6,re.reach);break;case"win":eh=1.5,Fe("slam",1),Fe("fire",.8,1,1),Fe("fanf",1),o.pearls(r,70),o.shake(1),o.flash(.5),Fs("menu"),be("#bs").classList.add("hid"),be("#arr").classList.add("hid"),jc(ln.win,"#ffcf3f");break;case"dead":Fe("dead",.9,.8),Fe("dive",.5,.6),Pi||Fs("menu");break;case"end":dm();break}}var mo=n=>{let e=S1();try{e&&e.game&&n(e)}catch{}},Kp=0,oa=n=>{Kp!==n&&(Kp=n,mo(e=>n?e.game.gameplayStart():e.game.gameplayStop()))};function I1(n){_t=n,re=new fa(n,{},cm,{idle:1}),re.k.L=3,re.k.s=1.24,re.k.h=.9,Xt.menu=1,Xt.zoom=hm(),Xt.ly=um(),kc(re,se.skin),Vc(n)}var hm=()=>innerWidth<innerHeight?1.75:1.12,um=()=>innerWidth<innerHeight?-.6:-1.3,fm=[];function th(){fm=ai.map((n,e)=>_o(e)),fs=se.runs===0,se.runs++,dr=0,Pi=null,po=0,Mo=0,eh=0,re=new fa(_t,se.up,cm,{stars:se.stars,first:fs}),Xt.menu=0,Xt.zoom=1,kc(re,se.skin),Vc(_t),rf=of=-1,af=0,Jc=0,Kc=0,Yn.innerHTML="",Ze="play",So.hud(1),be("#dvb").classList.toggle("hid",!pr),be("#bs").classList.add("hid"),be("#arr").classList.add("hid"),be("#tst").innerHTML="",be("#cb").className="t",vo="",be("#hint").classList.add("hid"),be("#bite").classList.add("hid"),be("#say").className="t",Fs("hunt"),fs||jc(ln.r[_t]+(se.stars?" "+"\u2605".repeat(Qt(5,se.stars)):"")),cn.on&&D1(),oa(1),be("#c").focus()}function dm(){if(Ze==="res")return;Ze="res",oa(0),So.hud(0),Ju(),be("#dvb").classList.add("hid"),sa("time",ji(re.t)),sa("pearls",ji(re.pearls));let n=ji(re.pearls);E1=n,rm=se.q.map(o=>({...o}));let e=0;for(let o of se.q)o.d&&(e+=o.rw);se.pearls+=n+e,se.q=se.q.filter(o=>!o.d),df();let t=se.best[_t]||{p:0,l:0},i=!fs&&(n>t.p||re.k.L>t.l);se.best[_t]={p:Hn(n,t.p),l:Hn(re.k.L,t.l)},se.blv=Hn(se.blv,re.k.L);let s=-1,r=0;re.bossDone&&(_t>=se.beat&&(se.beat=_t+1,_t<4&&(s=_t+1)),_t===4&&(r=++se.stars),mo(o=>o.game.happytime()));let a=ai.findIndex((o,l)=>o.need&&_o(l)&&!fm[l]);Ki(),setTimeout(()=>P1(n,e,i,s,r,a),250)}var pm=()=>Qi(ln.goal,Ni[_t].bossLv),_o=n=>{let e=ai[n].need;return!e||(e[0]==="lv"?se.blv>=e[1]:e[0]==="boss"?se.beat>=e[1]:se.eaten>=e[1])},mm=()=>Object.keys(es).filter(n=>(se.up[n]||0)<es[n].max&&To(n,se.up[n]||0)<=se.pearls).length,Wn=(n,e,t,i="",s="")=>`<button class="bt ${i}" data-a="${n}" ${s}>${e?Bt[e]:""}${t?`<span>${t}</span>`:""}</button>`,cf=n=>n?`<i class="dot" style="font-style:normal">${n}</i>`:"",gm=()=>`<span class="pc">${mr}<span id="pt">${ri(se.pearls)}</span></span>`,pf=()=>{let n=new Date;return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()};function Bs(n){Ze="home",So.hud(0),be("#dvb").classList.add("hid"),df(),(!n||!re.opt.idle||re.reg!==_t)&&I1(_t),Fs("menu");let e=_t>se.beat,t=ln,i=mm(),s=ai.some((r,a)=>a>se.nsk&&r.need&&_o(a));Yn.innerHTML=`<div class="scr" id="home"><div class="r1">${be("#load"),""}<div class="logo">${"KRAKATOON".split("").map(r=>`<b>${r}</b>`).join("")}</div><div class="sm">${gm()}<button class="ib" data-a="gift" aria-label="${t.gift}" style="${se.day!==pf()?"background:#ff5a3c;animation:bob .5s infinite alternate":""}">${Bt.gift}</button><button class="ib" data-a="set" aria-label="${t.sound}">${Bt.gear}</button></div></div><div class="r2"><div id="qs" class="pan"><div class="t" style="font-size:calc(var(--u)*2)">${t.quests}</div>${se.q.map(om).join("")}</div><div id="go">${e?`<div id="lkt" class="t">${Qi(t.lock,t.r[_t-1])}</div>`:se.stars?`<div id="lkt" class="t" style="color:var(--go)">${Qi(t.tide,se.stars)}</div>`:""}<div id="rg" class="pan"><button class="ar" data-a="rl" ${_t?"":"disabled"} aria-label="\u2039">${Bt.left}</button><div class="im" style="background:linear-gradient(${["#aee4f2,#18b3bf","#ffb08a,#1787a6","#dcecfa,#3c93b4","#5a3aa8,#1d3f86","#8fa3a6,#2c6a70"][_t]})"><img src="${Ji(Ni[_t].boss,e)}" alt=""><div class="nm t">${t.r[_t]}</div>${e?`<div class="lk">${Bt.lock}</div>`:se.beat>_t?`<div class="ok">${Bt.check}</div>`:""}</div><button class="ar" data-a="rr" ${_t<4?"":"disabled"} aria-label="\u203A">${Bt.right}</button></div><button class="bt r" data-a="play" ${e?"disabled":""}>${Bt.play}<span>${t.play}</span></button></div><div id="mb">${Wn("ups","up",t.up+cf(i))}${Wn("sks","brush",t.skins+cf(s?"!":0),"g")}${Wn("fm","book",t.menu,"n")}</div></div></div>`}function P1(n,e,t,i,s,r){let a=ln,o=re.bossDone,l=Object.entries(re.log).sort((_,g)=>kt[g[0]].lv-kt[_[0]].lv).slice(0,18),c=rm.filter(_=>_.d),h=mm();Yn.innerHTML=`<div class="scr sh" id="res"><div class="h t" style="color:${o?"var(--go)":"#fff"}">${o?a.win:a.yum}</div>${i>=0?`<div class="nr">${Qi(a.opened,a.r[i])}</div>`:s?`<div class="nr">${Qi(a.tide,s)}</div>`:t?`<div class="nr">${a.newb}</div>`:""}${!o&&_t>=se.beat?`<div class="nr gt">${pm()}</div>`:""}<div class="bx"><div class="l pan"><div class="pe">${mr}<span id="cnt" class="t">0</span></div><div class="st"><div><b class="t">${re.k.L}</b>${Qi(a.lv,"").trim().replace(/^\. /,"")}</div><div><b class="t">${ji(re.t/60)}:${String(ji(re.t%60)).padStart(2,"0")}</b>${a.time}</div><div><b class="t">${re.eaten}</b>${a.eaten}</div><div><b class="t">${re.best}</b>${a.combo}</div></div></div><div class="ea pan">${l.map(([_,g],f)=>`<div class="eb" style="animation-delay:${.3+f*.05}s"><img src="${Ji(_)}" alt=""><i>${g}</i></div>`).join("")}</div></div>${c.length?`<div class="qq">${c.map(om).join("")}</div>`:""}<div class="bs">${Wn("home","home","","n",`aria-label="${a.home}"`)}${Wn("ups","up",a.up+cf(h),h?"":"n")}${Wn("again","play",i>=0?a.play:a.again,"r")}</div></div>`,i>=0&&(_t=i),r>0&&setTimeout(()=>L1(`<div style="width:calc(var(--u)*5);height:calc(var(--u)*5)">${ef(ai[r])}</div>`),600);let m=performance.now(),p=n+e,u=0,d=()=>{let _=be("#cnt");if(!_)return;let g=Qt(1,(performance.now()-m)/1100),f=p*(1-nm(1-g,3));_.textContent=ri(f),performance.now()-u>60&&g<1&&(u=performance.now(),Fe("coin",.3,1+g*.5)),g<1&&requestAnimationFrame(d)};d(),setTimeout(()=>l.forEach((_,g)=>setTimeout(()=>Fe("pop1",.3,1+g*.05),g*50)),300)}var L1=n=>{let e=document.createElement("div");e.id="skt",e.style.cssText="pointer-events:none;position:fixed;right:1.2em;top:5.4em;z-index:40;background:#0b3354;border-radius:1.2em;padding:.5em;box-shadow:0 0 0 .22em #ffcf3f;animation:pp2 .3s",e.innerHTML=n,document.body.append(e),Fe("star",.7),setTimeout(()=>e.remove(),3500)},Yc="home",mf=n=>`<div class="hd"><button class="ib" data-a="back" aria-label="${ln.home}">${Bt.left}</button><span class="t">${n}</span>${gm()}</div>`;function jp(n){Ze="ups";let e=be("#skt");e&&e.remove();let t=ln,i=Object.keys(es).map(a=>{let o=se.up[a]||0,l=o>=es[a].max,c=To(a,o),h=!l&&c<=se.pearls;return`<div class="uc pan ${n===a?"pp":""}"><div class="tp"><div class="i" style="background:${sm[a]}">${Bt[w1[a]]}</div><div class="n">${t.U[a][0]}</div></div><div class="d">${t.U[a][1]}</div><div class="lb"><i style="width:${100*o/es[a].max}%"></i></div><button class="bt ${h?"":"n"}" data-a="buy" data-i="${a}" ${h?"":"disabled"}>${l?t.max:`${ri(c)} ${mr}`}</button></div>`}).join(""),s=Yn.querySelector(".gr"),r=n&&s?s.scrollTop:0;Yn.innerHTML=`<div class="scr full" id="ups">${mf(t.up)}<div class="gr">${i}</div><div class="bs">${Wn("again","play",t.play,"r")}</div></div>`,Yn.querySelector(".gr").scrollTop=r}function Qp(){Ze="sks";let n=ln;for(let e=1;e<ai.length;e++)_o(e)&&(se.nsk=Hn(se.nsk,e));Ki(),Yn.innerHTML=`<div class="scr full" id="sks">${mf(n.skins)}<div class="gr">${ai.map((e,t)=>{let i=_o(t),s=e.need;return`<div class="uc pan"><div class="f">${ef(e,!i)}</div>${i?`<button class="bt ${se.skin===t?"g":""}" data-a="wear" data-i="${t}">${se.skin===t?n.worn:n.wear}</button>`:`<div class="d">${Qi(n.need[s[0]],ri(s[1]))}${s[0]==="eat"?`<br>${ri(se.eaten)} / ${ri(s[1])}`:""}</div>`}</div>`}).join("")}</div></div>`}function N1(){Ze="fm";let n=ln,e=new Set;Yn.innerHTML=`<div class="scr full" id="fm">${mf(n.menu)}<div class="gr">${Ni.map((t,i)=>`<div class="sec t">${n.r[i]}</div>`+[...Object.keys(t.food),...Object.keys(t.land),...t.hunt,t.boss].filter(s=>!e.has(s)&&e.add(s)).sort((s,r)=>kt[s].lv-kt[r].lv).map(s=>`<div class="fb ${se.seen[s]?"":"no"}"><img data-p="${s}" alt="">${se.seen[s]?`<i class="t">${ri(se.seen[s])}</i>`:""}</div>`).join("")).join("")}</div></div>`}function xm(){let n=ln;Ze="cards",na(1),oa(0);let e=3+(Ii()<re.base.luck*.2?1:0),t=re.cards(e);if(!t.length){Ze="play";return}Fe("pick",.6),be("#hint").classList.add("hid"),vo="",be("#say").className="t",Yn.innerHTML=`<div class="scr sh" id="cards"><div class="h t">${n.pick}</div><div id="cl">${t.map((i,s)=>`<button class="cd" data-a="card" data-i="${i}" style="animation-delay:${s*.07}s"><span class="kc">${s+1}</span><div class="i" style="background:${sm[i]}">${Bt[T1[i]||i]}</div><div class="n">${n.M[i][0]}</div><div class="d">${n.M[i][1]}</div><div class="pip">${Array.from({length:gr[i]},(r,a)=>`<b class="${a<re.mu[i]?"o":a===re.mu[i]?"w":""}"></b>`).join("")}</div></button>`).join("")}</div></div>`,vm=performance.now()}var vm=0;function nh(n){Ze!=="play"||re.over||(Ze="pause",na(1),n===1||oa(0),fo(1))}function fo(n){let e=ln;Yn.innerHTML=`<div class="scr sh" id="pau"><div class="pan"><div class="h t">${n?e.paused:"KRAKATOON"}</div><div class="rw2">${Wn("mus","mus",e.music,vn.mus?"g":"n of")}${Wn("snd","snd",e.sound,vn.snd?"g":"n of")}</div><div id="lgs">${Object.entries(qp).map(([t,i])=>`<button data-a="lang" data-i="${t}" class="${t===Xc?"on":""}">${i}</button>`).join("")}</div>${So.fs()?Wn("full","full",e.full,"n"):""}${n?Wn("res","play",e.resume,"r")+Wn("leave","home",e.leave,"n"):Wn("home","check","OK","r")}</div></div>`}var em=[40,70,110,160,220,300,500];function go(){Ze="gift";let n=ln,e=new Date(Date.now()-864e5),t=e.getFullYear()+"-"+(e.getMonth()+1)+"-"+e.getDate(),i=se.day===pf(),s=i?se.streak-1:se.day===t?se.streak:0,r=s%7,a=Ni[Qt(4,se.beat)].pay;Yn.innerHTML=`<div class="scr sh" id="gft"><div class="pan"><div class="t" style="font-size:calc(var(--u)*3.2)">${n.gift}</div><div class="ds">${em.map((o,l)=>`<div class="${l===r&&!i?"on":l<r||i&&l===r?"dn":""}">${Qi(n.day,l+1)}<b>${ri(o*a)}</b>${mr}</div>`).join("")}</div>${i?`<div>${n.tomorrow}</div>${Wn("home","check","OK","g")}`:Wn("claim","gift",n.claim,"r")}</div></div>`,go.v=ds(em[r]*a),go.s=s+1}var fr={play(){_t<=se.beat&&th()},again(){_t>se.beat&&(_t=se.beat),th()},home(){Bs()},back(){Yc==="res"&&Ze!=="home"?Bs():Bs(1)},rl(){_t=Hn(0,_t-1),Bs(1)},rr(){_t=Qt(4,_t+1),Bs(1)},ups(){Yc=Ze,jp()},sks(){Yc=Ze,Qp()},fm(){Yc=Ze,N1()},set(){Ze="set",fo(0)},gift:go,claim(){se.pearls+=go.v,se.day=pf(),se.streak=go.s,Ki(),Fe("pour",.9),Fe("fanf",.6),Bs(1)},buy(n){let e=se.up[n]||0,t=To(n,e);if(e>=es[n].max||t>se.pearls){Fe("deny",.4);return}se.pearls-=t,se.up[n]=e+1,Ki(),Fe("buy",.8,1+e*.03),Fe("level",.35),jp(n)},wear(n){se.skin=+n,Ki(),Fe("star",.7),Yu().skin(ai[se.skin]),Qp()},card(n){performance.now()-vm<380||(re.take(n),dr--,Fe("rage",.6,1.2),Yn.innerHTML="",na(0),Ze="play",ff=.4,re.k.inv=1,Us.level(re.k),oa(1))},res(){Yn.innerHTML="",na(0),Ze="play",re.k.inv=Hn(re.k.inv||0,.8),oa(1),ur()},leave(){na(0),ur(),Ze="play",Yn.innerHTML="",dm(),Fs("menu")},mus(){vn.mus=se.mus=vn.mus?0:1,ur(),Ki(),fo(Ze==="pause")},snd(){vn.snd=se.snd=vn.snd?0:1,ur(),Ki(),fo(Ze==="pause")},lang(n){se.lang=n,nf(n),Ki(),fo(Ze==="pause")},full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})},pause:nh};document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");if(!e||e.disabled)return;ta();let t=e.dataset.a;["buy","card","wear","claim"].includes(t)||Fe("click",.5),fr[t]&&fr[t](e.dataset.i)});document.addEventListener("pointerover",n=>{n.pointerType==="mouse"&&n.target.closest(".bt,.cd,.ib")&&Fe("hover",.15,1,.05)});var yo=n=>{pr!==n&&(pr=n,document.documentElement.classList.toggle("touch",n),be("#dvb").classList.toggle("hid",!n||!(Ze==="play"||Ze==="cards"||Ze==="pause")),vo="")},D1=()=>{},U1=be("#tch"),ps=be("#stk");U1.addEventListener("pointerdown",n=>{if(ta(),n.pointerType==="mouse"){yo(!1),cn.on=1,cn.x=n.clientX,cn.y=n.clientY,(n.button===0||n.button===2)&&(cn.d=1);return}yo(!0),It.id===null?(It.id=n.pointerId,It.x0=It.x=n.clientX,It.y0=It.y=n.clientY,ps.style.display="block",ps.style.left=It.x0+"px",ps.style.top=It.y0+"px",ps.firstChild.style.transform=""):aa.t=n.pointerId});addEventListener("pointermove",n=>{if(n.pointerType==="mouse"){Qc(n.movementX)+Qc(n.movementY)>0&&(cn.x=n.clientX,cn.y=n.clientY,cn.on=1,pr&&yo(!1));return}if(n.pointerId===It.id){let e=n.clientX-It.x0,t=n.clientY-It.y0,i=xo(e,t);i>62&&(It.x0+=e*(1-62/i),It.y0+=t*(1-62/i),e=n.clientX-It.x0,t=n.clientY-It.y0,ps.style.left=It.x0+"px",ps.style.top=It.y0+"px"),It.x=n.clientX,It.y=n.clientY,ps.firstChild.style.transform=`translate(${e}px,${t}px)`}});var _m=n=>{if(ta(),n.pointerType==="mouse"){cn.d=0;return}n.pointerId===It.id&&(It.id=null,ps.style.display="none"),n.pointerId===aa.t&&(aa.t=0,be("#dvb").classList.remove("p"))};addEventListener("pointerup",_m);addEventListener("pointercancel",_m);be("#dvb").addEventListener("pointerdown",n=>{n.preventDefault(),ta(),aa.t=n.pointerId,be("#dvb").classList.add("p")});document.addEventListener("contextmenu",n=>n.preventDefault());document.documentElement.addEventListener("mouseleave",()=>{cn.on=cn.on&&1});addEventListener("keydown",n=>{let e=n.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e)&&e!=="Tab"&&n.preventDefault(),!n.repeat)if(ta(),Gn[e]=1,/^(Key[WASD]|Arrow)/.test(e)&&(cn.on=0,yo(!1)),Ze==="cards"&&/^(Digit|Numpad)[1-4]$/.test(e)){let t=document.querySelectorAll(".cd")[+e.slice(-1)-1];t&&t.click()}else e==="KeyP"||e==="Escape"&&!uf?Ze==="play"?nh():Ze==="pause"&&fr.res():(e==="Enter"||e==="Space")&&document.activeElement?.tagName!=="BUTTON"&&(Ze==="home"?fr.play():Ze==="res"||Ze==="ups"?(be("#res")||be("#ups"))&&fr.again():Ze==="pause"&&e==="Enter"&&fr.res())});addEventListener("keyup",n=>{Gn[n.code]=0});var ym=()=>{for(let n in Gn)Gn[n]=0;cn.d=0,It.id=null,ps.style.display="none",aa.t=0};addEventListener("blur",()=>{ym(),nh(1)});document.addEventListener("visibilitychange",()=>{document.hidden?(ym(),nh(1),tf(1)):(tf(0),Zc=0)});var tm=0;addEventListener("resize",()=>{cr(),clearTimeout(tm),tm=setTimeout(()=>{cr(),Xt.menu&&(Xt.zoom=hm(),Xt.ly=um())},150)});var Mm=0;addEventListener("wheel",n=>{(!n.target.closest||!n.target.closest(".gr"))&&n.preventDefault()},{passive:!1});var F1=()=>Xc==="fr"&&!/-CA/i.test(navigator.language)?"ZQSD":"WASD",Sm=null;try{navigator.keyboard.getLayoutMap().then(n=>{let e=["KeyW","KeyA","KeyS","KeyD"].map(t=>(n.get(t)||"").toUpperCase());e.every(t=>/^[A-Z]$/.test(t))&&(Sm=e.join(""))}).catch(()=>{})}catch{}function O1(){let n=(Gn.KeyD||Gn.ArrowRight?1:0)-(Gn.KeyA||Gn.ArrowLeft?1:0),e=(Gn.KeyS||Gn.ArrowDown?1:0)-(Gn.KeyW||Gn.ArrowUp?1:0),t=re.k;if(pr)It.id!==null&&(n=(It.x-It.x0)/46,e=(It.y-It.y0)/46);else if(!n&&!e&&cn.on){let i=Ku(cn.x,cn.y),s=i[0]-t.x,r=i[1]-t.z,a=xo(s,r)||1,o=Qt(1,Hn(0,a/t.s-.9)/2.2);n=s/a*o,e=r/a*o}ra.x=n,ra.z=e,ra.dive=!!(Gn.Space||Gn.ShiftLeft||Gn.ShiftRight||cn.d||aa.t),xo(n,e)>.3&&(Mo+=Mm*60)}function hf(n){let e=re.k,t=e.food/re.maxFood,i=ds(t*200);i!==rf&&(rf=i,be("#fd i").style.transform=be("#fd u").style.transform=`scaleX(${Hn(0,t)})`,be("#top").className=t<.25?"low":t<.5?"mid":""),t<.25&&!re.over&&(Jp-=n)<0&&(Jp=.9,Fe("tick",.5,.7)),e.L!==af&&(af=e.L,be("#lv").textContent=e.L),be("#lvw").style.setProperty("--x",ds(100*e.xp/ca(e.L))),Kc+=(re.pearls-Kc)*Qt(1,n*8);let s=ds(Kc);if(s!==of&&(of=s,be("#pn").textContent=ri(s)),re.combo!==Jc){let o=be("#cb");re.combo>Jc&&re.combo>=4&&(o.textContent="\xD7"+re.combo,o.className="t on",o.offsetWidth,o.classList.add("hit")),re.combo<4&&(o.className="t"),Jc=re.combo}if(be("#dv .b i").style.transform=`scaleX(${e.air})`,be("#dv").className=e.air<.22&&!e.dive?"no":"",be("#dv").style.opacity=e.air>.99&&po>2?.45:1,be("#dvb").style.setProperty("--a",ds(e.air*100)),Pi&&!Pi.dead){be("#bs .b i").style.transform=`scaleX(${Hn(0,Pi.hp/Pi.max)})`;let o=Qr(Pi.x,0,Pi.z),l=innerWidth,c=innerHeight,h=Qt(l,c)*.11,m=!o[2]||o[0]<h||o[0]>l-h||o[1]<h||o[1]>c-h;if(be("#arr").classList.toggle("hid",!m),m){let p=Pi.x-e.x,u=Pi.z-e.z,d=M1(u,p),_=Qr(e.x,0,e.z),g=Qt((l/2-h)/Hn(.01,Qc(Zp(d))),(c/2-(u<0?c*.27:h))/Hn(.01,Qc(Yp(d))));be("#arr").style.transform=`translate(${l/2+Zp(d)*g}px,${c/2+Yp(d)*g}px)`,be("#arr .a").style.transform=`rotate(${d}rad)`}}let r="";if((fs||se.tut<3)&&(fs&&Mo<45?r="mv":fs&&re.eaten<4?r="eat":fs&&re.t>7&&re.t<13.5?r="goal":po<2&&re.t>14&&re.t<34&&se.tut<3&&!e.dive?r="dv":po>=2&&se.tut<3&&(se.tut=3,Ki())),r!==vo){vo=r;let o=be("#hint"),l=ln,c=Sm||F1();o.classList.toggle("hid",!r),be("#dvb").classList.toggle("at",r==="dv"),r==="mv"&&(o.innerHTML=pr?`<span class="ms">${Bt.hand}</span><span>${l.move}</span>`:`<span class="ms">${Bt.mouse.replace("#ff5a3c","#fff")}</span><span class="wa"><i></i><span class="kc">${c[0]}</span><i></i><span class="kc">${c[1]}</span><span class="kc">${c[2]}</span><span class="kc">${c[3]}</span></span><span>${l.move}</span>`),r==="eat"&&(o.innerHTML=`<span class="ms">${Bt.belly}</span><span>${l.eat}</span>`),r==="goal"&&(o.innerHTML=`<img src="${Ji(re.R.boss)}" alt=""><span class="gl">${pm()}</span>`),r==="dv"&&(o.innerHTML=pr?`<span class="ms">${Bt.lung}</span><span>${l.dive}</span>`:`<span class="kc">SPACE</span><span class="ms">${Bt.mouse}</span><span>${l.dive}</span>`)}let a=be("#bite");if(r==="eat"||fs&&re.eaten<4){let o=null,l=1e9;for(let c of re.ents)if(!c.dead&&!c.st&&c.lv<=e.L&&!c.t.under){let h=xo(c.x-e.x,c.z-e.z);h<l&&(l=h,o=c)}if(o){let c=Qr(o.x,1,o.z),h=innerWidth,m=innerHeight;a.style.transform=`translate(${Hn(40,Qt(h-40,c[0]))}px,${Hn(90,Qt(m-60,c[1]))}px)`,a.classList.remove("hid")}}else a.classList.add("hid")}var z1={x:0,z:0,dive:!1};function bm(n){requestAnimationFrame(bm),Ze!=="load"&&ju(Ze==="play"?9:3);let e=Zc?n-Zc:16;if(Zc=n,document.hidden||sf&&window.K.hold)return;let t=Qt(.05,e/1e3);if(ui+=t,Ze==="play"){let i=t;eh>0&&(eh-=t,i*=.35),lf>0&&(lf-=t,i*=.2),sf&&window.K.auto?(Object.assign(ra,Ro(re)),Mo++):(Mm=t,O1());let s=i>.025?2:1;for(let r=0;r<s&&Ze==="play";r++)re.step(i/s,ra);Ze==="play"?(Ri(re,i,ui),hf(t),dr&&!re.over&&(ff-=t)<=0&&!re.k.dive&&xm()):Ri(re,t,ui),Zu(e)}else if(Ze==="cards"||Ze==="pause")Ri(re,t*.04,ui);else if(re&&(re.opt.idle?(re.step(t,z1),Ri(re,t,ui)):Ri(re,t*.3,ui),Ze==="fm")){let i=document.querySelectorAll("img[data-p]");for(let s=0;s<Qt(3,i.length);s++){let r=i[s].dataset.p;i[s].src=Ji(r,!se.seen[r]),i[s].removeAttribute("data-p")}}}async function B1(){let n=window.CrazyGames&&window.CrazyGames.SDK,e=()=>{try{return n.user.systemInfo||{}}catch{return{}}};if(n){try{await Promise.race([n.init(),new Promise((i,s)=>setTimeout(s,4e3))]),n.environment!=="disabled"&&(ia=n)}catch{}mo(i=>i.game.loadingStart()),mo(i=>{let s=r=>{vn.mute=!!(r&&r.muteAudio),ur()};s(i.game.settings),i.game.addSettingsChangeListener(s)})}b1(),vn.snd=se.snd,vn.mus=se.mus,nf(se.lang||(uf?e().locale||"en":navigator.language));let t=i=>be("#bar i").style.width=i+"%";t(20),await new Promise(i=>setTimeout(i,30)),await Promise.race([Promise.all([document.fonts.load("20px L1"),document.fonts.load("800 20px B2")]),new Promise(i=>setTimeout(i,1500))]).catch(()=>{});try{$u(be("#c"))}catch{be("#bar").outerHTML='<div style="max-width:24em;text-align:center">WebGL 2</div>';return}t(60),await new Promise(i=>setTimeout(i,20)),be("#tr").innerHTML=`<button class="ib" data-a="pause" aria-label="pause">${Bt.pause}</button>`+(So.fs()?`<button class="ib" data-a="full" aria-label="full screen">${Bt.full}</button>`:""),be("#fi").innerHTML=Bt.belly,be("#dvb").innerHTML=Bt.lung,be("#bite").innerHTML=Bt.up,_t=Qt(4,se.beat),df();{let i=e().device;(i&&i.type?i.type!=="desktop":matchMedia("(pointer:coarse)").matches&&!matchMedia("(pointer:fine)").matches)&&yo(!0)}cn.x=innerWidth/2,cn.y=innerHeight/2,mo(i=>i.game.loadingStop()),se.runs===0?th():Bs(),t(100),requestAnimationFrame(bm),setTimeout(()=>{be("#load").style.opacity=0,setTimeout(()=>be("#load").remove(),450)},120)}typeof NODEV>"u"&&sf&&(window.K={auto:0,hold:0,V:Qu,fr(n=.03){for(let e=0;e<3;e++)Ri(re,n,ui+=n)},get sim(){return re},get st(){return Ze},get SV(){return se},set sel(n){_t=n},act:fr,start:th,home:Bs,cards:xm,save:Ki,T:kt,inp:ra,bot:Ro,tick(n,e){ui+=n;for(let t=0;t<2&&Ze==="play";t++)re.step(n/2,e);dr=0,Ze==="play"&&(Ri(re,n,ui),hf(n))},adv(n,e=1){for(let t=0;t<n*40&&Ze==="play";t++)re.step(1/40,Ro(re)),ui+=1/40,Mo++,dr&&e&&(dr--,re.take(re.cards(3)[0])),t>n*40-60&&t%4===0&&Ri(re,.1,ui);return Ze==="play"&&(Ri(re,.01,ui),hf(.02)),[Ze,re.t,re.k.L,re.k.food|0]}});B1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
