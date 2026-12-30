// Soldier, weapon and arm meshes. T-pose, metres, facing +z, right hand at -x.
import {Mesh,V,hex} from './mesh.mjs';
export const B={hips:0,spine:1,chest:2,head:3,armL:4,foreL:5,handL:6,armR:7,foreR:8,handR:9,thighL:10,shinL:11,footL:12,thighR:13,shinR:14,footR:15};
export const PAR=[-1,0,1,2,2,4,5,2,7,8,0,10,11,0,13,14];
export const J=[[0,.98,0],[0,1.08,0],[0,1.26,-.01],[0,1.56,0],[.215,1.455,-.01],[.49,1.455,-.01],[.745,1.455,-.01],[-.215,1.455,-.01],[-.49,1.455,-.01],[-.745,1.455,-.01],[.105,.93,0],[.115,.50,0],[.12,.09,-.02],[-.105,.93,0],[-.115,.50,0],[-.12,.09,-.02]];
export const MIR=[0,1,2,3,7,8,9,4,5,6,13,14,15,10,11,12];
// materials: [colour, metal, rough, team(0..1)]
export const M={steel:[hex(0xc3c8d0),1,.30,0],steelD:[hex(0x7b818c),1,.42,0],iron:[hex(0x4b4e57),1,.5,0],gold:[hex(0xe2b04a),1,.28,0],mail:[hex(0x666b75),.8,.62,0],leather:[hex(0x6b4326),0,.62,0],leatherD:[hex(0x3e2718),0,.7,0],wood:[hex(0x8a5a30),0,.7,0],team:[hex(0xf2f2f2),0,.8,1],teamD:[hex(0x9a9a9a),0,.85,1],white:[hex(0xe9e2d2),0,.85,0],skin:[hex(0xd9a27c),0,.6,0],dark:[hex(0x0c0c10),0,.9,0],hair:[hex(0x4a2d1a),0,.8,0],fur:[hex(0x8b7a66),0,1,0],plume:[hex(0xffffff),0,.7,1],bone:[hex(0xe6d8b8),0,.5,0],emblem:[hex(0xffffff),0,.6,1],royal:[hex(0xcdbd9e),0,.75,0],glow:[hex(0x9fe0ff),0,.2,0]};
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const two=(i,j,f)=>p=>{const w=f(p);return w>=.999?[i,i,1]:w<=.001?[j,j,1]:[i,j,w]};
export function helmet(m,type,q){const h=B.head,S=q>1?18:q>0?10:6,c=[0,1.70,.01];
  if(type==='knight'||type==='king'){ // bascinet with a pointed visor
    m.loft([{c:[0,1.555,0],rx:.118,rz:.128},{c:[0,1.60,.002],rx:.128,rz:.142},{c:[0,1.68,.004],rx:.137,rz:.153},{c:[0,1.76,0],rx:.133,rz:.148},{c:[0,1.83,-.006],rx:.108,rz:.122},{c:[0,1.885,-.012],rx:.062,rz:.072},{c:[0,1.915,-.016],rx:.012,rz:.014}],{seg:S,m:M.steel,b:h});
    if(q>0){ // visor plates with a real slit between them
      const vis=(y0,y1,o0,o1,k0,k1)=>m.loft([{c:[0,y0,.0],rx:.139+o0,rz:.157+o0,f:(t,u,w)=>[u,w+Math.max(0,Math.sin(t))**5*k0]},{c:[0,(y0+y1)/2,.0],rx:.143+(o0+o1)/2,rz:.163+(o0+o1)/2,f:(t,u,w)=>[u,w+Math.max(0,Math.sin(t))**5*(k0+k1)/2]},{c:[0,y1,.0],rx:.139+o1,rz:.158+o1,f:(t,u,w)=>[u,w+Math.max(0,Math.sin(t))**5*k1]}],{seg:q>1?16:8,a0:.18,a1:Math.PI-.18,m:M.steelD,b:h});
      vis(1.56,1.682,.0,.006,.045,.075);vis(1.706,1.765,.006,-.002,.05,.012);
      m.loft([{c:[0,1.672,0],rx:.1405,rz:.158},{c:[0,1.716,0],rx:.1405,rz:.158}],{seg:12,a0:.35,a1:Math.PI-.35,m:M.dark,b:h});
      m.loft([{c:[0,1.765,.0],rx:.142,rz:.156},{c:[0,1.785,0],rx:.142,rz:.156}],{seg:S,m:M.gold,b:h});
      if(q>1){for(const s of[-1,1]){m.ball([s*.142,1.715,.02],[.018,.028,.028],{m:M.gold,b:h,seg:8,stacks:4});for(let i=0;i<4;i++)m.ball([s*(.03+i*.022),1.625+(i%2)*.018,.198-i*.017],.006,{m:M.dark,b:h,seg:5,stacks:3})}}
    }
    if(type==='knight'){ // crest plume
      const P=[];const n=q>1?9:5;for(let i=0;i<=n;i++){const t=i/n,a=1.15-t*2.5,r=.17+Math.sin(t*3.14)*.075+t*.05;P.push({c:[0,1.735+Math.sin(a+.6)*r*1.05+.02,-.02+Math.cos(a+.6)*r*.9-t*.03],rx:.008+.026*Math.sin(Math.min(1,t*1.15+.08)*3.0),rz:.022+.05*Math.sin(Math.min(1,t+.1)*2.9)})}
      ribbon(m,P,M.plume,h,q>1?8:5)}
    else{for(let i=0;i<9;i++){const a=i/9*6.283;m.loft([{c:[Math.sin(a)*.137,1.79,Math.cos(a)*.150],rx:.022,rz:.012},{c:[Math.sin(a)*.150,1.87,Math.cos(a)*.164],rx:.006,rz:.006}],{seg:5,m:M.gold,b:h,cap1:1})}}
  }else if(type==='kettle'){face(m,q);
    m.loft([{c:[0,1.545,-.01],rx:.115,rz:.125},{c:[0,1.62,-.018],rx:.128,rz:.138},{c:[0,1.72,-.02],rx:.129,rz:.138},{c:[0,1.77,-.01],rx:.12,rz:.13}],{seg:S,m:M.mail,b:h,a0:Math.PI*.5+.75,a1:Math.PI*2.5-.75});
    m.loft([{c:[0,1.742,.0],rx:.226,rz:.24},{c:[0,1.758,.0],rx:.222,rz:.236},{c:[0,1.782,0],rx:.142,rz:.155},{c:[0,1.83,0],rx:.132,rz:.144},{c:[0,1.885,0],rx:.10,rz:.11},{c:[0,1.92,0],rx:.03,rz:.035},{c:[0,1.93,0],rx:.004,rz:.004}],{seg:S,m:M.steel,b:h});
    m.loft([{c:[0,1.757,0],rx:.15,rz:.165},{c:[0,1.741,.0],rx:.224,rz:.238}],{seg:S,m:M.iron,b:h});
    if(q>0)m.loft([{c:[0,1.785,0],rx:.146,rz:.159},{c:[0,1.805,0],rx:.141,rz:.153}],{seg:S,m:M.team,b:h});
  }else if(type==='straw'){face(m,q);const st=[hex(0xd9b45a),0,.95,0];
    m.loft([{c:[0,1.752,-.01],rx:.30,rz:.31},{c:[0,1.775,-.01],rx:.22,rz:.23},{c:[0,1.80,0],rx:.142,rz:.155},{c:[0,1.87,0],rx:.128,rz:.14},{c:[0,1.925,0],rx:.095,rz:.105},{c:[0,1.94,0],rx:.004,rz:.004}],{seg:S,m:st,b:h});m.loft([{c:[0,1.775,0],rx:.14,rz:.155},{c:[0,1.75,-.01],rx:.298,rz:.308}],{seg:S,m:[hex(0xa88436),0,.95,0],b:h});if(q>0)m.loft([{c:[0,1.80,0],rx:.147,rz:.16},{c:[0,1.832,0],rx:.139,rz:.152}],{seg:S,m:M.team,b:h});
  }else if(type==='hood'){face(m,q);
    m.loft([{c:[0,1.50,-.01],rx:.17,rz:.15},{c:[0,1.56,-.02],rx:.132,rz:.138},{c:[0,1.64,-.025],rx:.140,rz:.155},{c:[0,1.72,-.025],rx:.143,rz:.163},{c:[0,1.80,-.03],rx:.122,rz:.150},{c:[0,1.855,-.055],rx:.075,rz:.11},{c:[0,1.875,-.12],rx:.03,rz:.05},{c:[0,1.86,-.17],rx:.004,rz:.006}],{seg:S,m:M.team,b:h,a0:Math.PI*.5+.62,a1:Math.PI*2.5-.62});
    m.loft([{c:[0,1.775,-.02],rx:.128,rz:.155},{c:[0,1.83,-.03],rx:.10,rz:.13},{c:[0,1.865,-.06],rx:.05,rz:.085}],{seg:S,m:M.team,b:h});
  }else if(type==='horned'){
    m.loft([{c:[0,1.55,.0],rx:.125,rz:.135},{c:[0,1.62,.004],rx:.142,rz:.156},{c:[0,1.74,.0],rx:.146,rz:.160},{c:[0,1.82,-.004],rx:.118,rz:.132},{c:[0,1.875,-.008],rx:.06,rz:.07},{c:[0,1.89,-.01],rx:.005,rz:.005}],{seg:S,m:M.iron,b:h});
    if(q>0){m.loft([{c:[0,1.70,0],rx:.149,rz:.164},{c:[0,1.735,0],rx:.150,rz:.165}],{seg:12,a0:.4,a1:Math.PI-.4,m:M.dark,b:h});m.box([0,1.70,.168],[.026,.17,.02],{m:M.gold,b:h});m.loft([{c:[0,1.745,0],rx:.15,rz:.166},{c:[0,1.775,0],rx:.147,rz:.162}],{seg:S,m:M.gold,b:h})}
    for(const s of[-1,1]){const P=[];const n=q>1?7:4;for(let i=0;i<=n;i++){const t=i/n;P.push({c:[s*(.13+.17*Math.sin(t*1.9)),1.77+.05*t+.24*t*t,.01-.03*t+.05*t*t],rx:.036*(1-t)**.8+.003,rz:.036*(1-t)**.8+.003})}tube(m,P,M.bone,h,q>1?9:5)}
  }}
function face(m,q){const h=B.head;m.loft([{c:[0,1.50,-.01],rx:.06,rz:.062},{c:[0,1.56,.0],rx:.066,rz:.07},{c:[0,1.585,.018],rx:.075,rz:.088},{c:[0,1.64,.012],rx:.098,rz:.112},{c:[0,1.70,.006],rx:.104,rz:.116},{c:[0,1.77,-.004],rx:.10,rz:.112},{c:[0,1.82,-.01],rx:.06,rz:.07}],{seg:q>1?14:8,m:M.skin,b:h});
  if(q>0){m.box([0,1.672,.126],[.026,.05,.032],{m:M.skin,b:h,bevel:.008,rot:[-.25,0,0]});for(const s of[-1,1]){m.box([s*.040,1.702,.108],[.030,.014,.012],{m:M.dark,b:h,bevel:.004});m.box([s*.042,1.724,.112],[.046,.011,.014],{m:M.hair,b:h,bevel:.003,rot:[0,0,-s*.12]})}
    m.box([0,1.612,.10],[.085,.05,.03],{m:M.hair,b:h,bevel:.012});m.box([0,1.585,.088],[.07,.05,.04],{m:M.hair,b:h,bevel:.014})}}
function frame(P,i){const a=P[Math.max(0,i-1)].c,b=P[Math.min(P.length-1,i+1)].c,t=V.norm(V.sub(b,a));return t}
export function tube(m,P,mat,b,seg=8,o={}){const rows=[];let ref=o.ref||[1,0,0];for(let i=0;i<P.length;i++){const t=frame(P,i);if(Math.abs(V.dot(ref,t))>.95)ref=[0,0,1];const x=V.norm(V.cross(t,V.cross(ref,t))),y=V.cross(t,x);const row=[];for(let j=0;j<seg;j++){const a=j/seg*6.2832;row.push(m.v(V.add(P[i].c,V.add(V.mul(x,Math.cos(a)*P[i].rx),V.mul(y,Math.sin(a)*(P[i].rz??P[i].rx)))),P[i].m||mat,b))}rows.push(row)}
  m.grid(rows,true,false);for(const[r,f]of[[rows[0],1],[rows[rows.length-1],0]]){const c={...r[0],p:r.reduce((s,v)=>V.add(s,v.p),[0,0,0]).map(x=>x/seg)};for(let j=0;j<seg;j++){const k=(j+1)%seg;f?m.tri(c,r[k],r[j]):m.tri(c,r[j],r[k])}}}
const ribbon=(m,P,mat,b,seg)=>tube(m,P,mat,b,seg,{ref:[1,0,0]});
export function hand(m,b,q,dx=0){ // right-hand fist around a z axis grip at (-.80+dx,1.447,-.01)
  const x=-.80+dx,y=1.447,z=-.01,s=M.steelD;
  if(q<1){m.box([x,y,z],[.10,.085,.10],{m:s,b,bevel:.02});return}
  m.box([x+.018,y+.026,z],[.105,.034,.098],{m:M.steel,b,bevel:.012,rot:[0,0,-.08]});
  for(let i=0;i<4;i++){const fz=z+.036-i*.024;m.box([x-.040,y+.012,fz],[.030,.044,.022],{m:s,b,bevel:.007,rot:[0,0,.35]});m.box([x-.044,y-.022,fz],[.026,.040,.021],{m:M.leather,b,bevel:.007,rot:[0,0,-.3]});m.box([x-.018,y-.040,fz],[.040,.022,.020],{m:M.leather,b,bevel:.006})}
  m.box([x+.012,y-.026,z+.048],[.060,.030,.026],{m:M.leather,b,bevel:.009,rot:[0,.5,.2]});m.box([x+.035,y-.012,z+.03],[.05,.045,.05],{m:M.leather,b,bevel:.014});
}
function arm(m,q,k){ // right arm (x<0); mirrored for left
  const S=q>1?12:q>0?8:5,U=B.armR,F=B.foreR,H=B.handR,y=1.455,z=-.01,X=(x,rx,rz,mm)=>({c:[x,y,z],rx,rz:rz??rx,m:mm});
  const sl=k.sleeve||M.mail;const w=p=>two(B.foreR,B.armR,p=>smooth(-.44,-.54,p[0]))(p);
  m.loft([X(-.18,.075),X(-.24,.082),X(-.34,.072),X(-.44,.062),X(-.49,.060),X(-.54,.062)],{seg:S,axis:'x',m:sl,b:w});
  if(k.plate){if(q>0){m.ball([-.49,y,z-.008],[.068,.070,.066],{m:M.steel,b:p=>[F,U,.5],seg:S,stacks:5});if(q>1)m.loft([{c:[-.49,y-.02,z-.066],rx:.055},{c:[-.49,y-.02,z-.074],rx:.045}],{seg:10,axis:'z',m:M.steelD,b:p=>[F,U,.5],cap1:1})}
    m.loft([X(-.525,.056),X(-.55,.067),X(-.60,.069),X(-.68,.056),X(-.715,.052)],{seg:S,axis:'x',m:M.steel,b:F});
    m.loft([X(-.695,.054),X(-.71,.056),X(-.745,.060),X(-.775,.050)],{seg:S,axis:'x',m:M.steelD,b:H});if(q>1)m.loft([X(-.692,.058,.058),X(-.702,.060,.060)],{seg:S,axis:'x',m:M.gold,b:H})}
  else{m.loft([X(-.52,.060),X(-.60,.062),X(-.70,.050),X(-.77,.046)],{seg:S,axis:'x',m:M.leather,b:p=>p[0]<-.735?[H,H,1]:[F,F,1]});if(q>1)for(const x of[-.57,-.63,-.69])m.loft([X(x,.064-.012*(-x-.57)/.12),X(x-.012,.064-.012*(-x-.57)/.12)],{seg:S,axis:'x',m:M.leatherD,b:F})}
  hand(m,H,q);
  if(k.pauldron){const n=q>1?3:q>0?2:1;for(let i=0;i<n;i++){const t=i/Math.max(1,n-1||1);m.dome([-.222-.052*i,1.462-.016*i,-.01],.112-.008*i,.112-.004*i,.124-.008*i,{m:i%2?M.steelD:M.steel,b:p=>[B.armR,B.chest,.45+.2*i],seg:S,stacks:q>1?5:3,from:-.35,rot:[0,0,.42+.24*i]})}
    if(q>1)m.xf([0,0,.42],[-.222,1.462,-.01],()=>m.loft([{c:[-.222,1.422,-.01],rx:.108,rz:.120},{c:[-.222,1.434,-.01],rx:.112,rz:.124}],{seg:S,m:M.gold,b:p=>[B.armR,B.chest,.45]}))}
  else if(k.shoulderCloth){m.dome([-.215,1.452,-.01],.105,.10,.112,{m:k.shoulderCloth,b:p=>[B.armR,B.chest,.5],seg:S,stacks:4,from:-.5,rot:[0,0,.5]})}
}
function leg(m,q,k){const S=q>1?12:q>0?8:5,T=B.thighR,C=B.shinR,F=B.footR,L=(y,x,rx,z=0,rz)=>({c:[x,y,z],rx,rz:rz??rx});
  const w=two(B.shinR,B.thighR,p=>smooth(.55,.45,p[1]));
  m.loft([L(.95,-.095,.098),L(.86,-.107,.100),L(.70,-.111,.084),L(.55,-.114,.066),L(.50,-.115,.063),L(.44,-.115,.064,-.008),L(.32,-.117,.064,-.014),L(.18,-.119,.048,-.012),L(.08,-.12,.044,-.012)],{seg:S,m:k.legs||M.mail,b:p=>p[1]>.56?[T,T,1]:p[1]<.44?[C,C,1]:w(p)});
  if(k.plate){m.loft([L(.86,-.112,.103,.004),L(.72,-.114,.093,.006),L(.58,-.115,.074,.006)],{seg:S,m:M.steel,b:T});if(q>0){m.ball([-.115,.505,.018],[.072,.080,.076],{m:M.steel,b:p=>[C,T,.5],seg:S,stacks:5});if(q>1)m.box([-.115,.505,.092],[.018,.10,.018],{m:M.gold,b:p=>[C,T,.5],bevel:.006})}
    m.loft([L(.45,-.115,.071,.0),L(.40,-.116,.076,-.006),L(.30,-.117,.073,-.010),L(.16,-.119,.054,-.008),L(.10,-.12,.058,-.008)],{seg:S,m:M.steel,b:C})}
  else{m.loft([L(.40,-.116,.074,-.008),L(.385,-.116,.077,-.008),L(.24,-.118,.062,-.012),L(.10,-.12,.056,-.01)],{seg:S,m:M.leather,b:C});if(q>0)m.loft([L(.415,-.116,.079,-.008),L(.375,-.116,.081,-.008)],{seg:S,m:M.leatherD,b:C})}
  const sm=k.plate?M.steelD:M.leatherD;m.loft([{c:[-.12,.055,-.075],rx:.040,rz:.045},{c:[-.12,.062,-.03],rx:.052,rz:.062},{c:[-.121,.052,.05],rx:.056,rz:.052},{c:[-.123,.036,.12],rx:.050,rz:.036},{c:[-.123,.026,.175],rx:.026,rz:.022}],{seg:q>0?10:6,axis:'z',n:2.6,m:sm,b:F,cap0:1,cap1:1});
}
function torso(m,q,k){const S=q>1?20:q>0?12:7,b=p=>p[1]>1.24?[B.chest,B.chest,1]:p[1]>1.10?[B.chest,B.spine,smooth(1.10,1.24,p[1])]:p[1]>.98?[B.spine,B.hips,smooth(.98,1.10,p[1])]:[0,0,1];
  const R=(y,rx,rz,z=0,n=2.4)=>({c:[0,y,z],rx,rz,n});
  m.loft([R(.90,.170,.125),R(.98,.166,.122),R(1.08,.158,.115,.004),R(1.20,.176,.132,.010),R(1.32,.196,.146,.012),R(1.42,.196,.138,.004),R(1.49,.150,.108,-.004),R(1.54,.088,.082,-.004)],{seg:S,m:k.under||M.mail,b});
  if(k.breast)m.loft([R(1.09,.166,.126,.006),R(1.16,.176,.146,.012),R(1.28,.200,.170,.014),R(1.38,.203,.160,.010),R(1.45,.176,.128,.002)],{seg:S,m:M.steel,b});
  if(k.tabard){const e=k.breast?.010:.006; // surcoat: chest + split skirt that follows the thighs
    m.loft([R(1.03,.176+e,.134+e,.004),R(1.12,.174+e,.140+e,.010),R(1.24,.192+e,.160+e,.014),R(1.34,.200+e,.164+e,.012),R(1.42,.185+e,.146+e,.006),R(1.485,.140,.116,-.002)],{seg:S,m:M.team,b});
    const n=q>1?5:3;for(const[a0,a1,z]of[[.45,Math.PI-.45,1],[Math.PI+.45,2*Math.PI-.45,-1]]){const rows=[];for(let i=0;i<=n;i++){const t=i/n;rows.push({c:[0,1.05-t*.50,.004+z*.012*t],rx:.180+t*.055+Math.sin(t*3)*.006,rz:.136+t*.045,n:2.3,f:(an,u,w)=>[u,w+Math.sin(an*9)*.007*t]})}
      const bb=p=>{const t=(1.05-p[1])/.5,w=Math.min(.75,Math.max(0,t*1.05)),sd=p[0]<0?B.thighR:B.thighL;const f=Math.min(1,Math.abs(p[0])/.05);return w<.01?[0,0,1]:[sd,0,w*(.55+.45*f)]};
      m.loft(rows,{seg:q>1?10:6,a0,a1,m:M.team,b:bb});m.loft(rows.map(r=>({...r,rx:r.rx-.006,rz:r.rz-.006})),{seg:q>1?10:6,a0,a1,m:M.teamD,b:bb,flip:1});
      if(q>1){const l=rows[n];m.loft([{...rows[n-1],c:V.lerp(rows[n-1].c,l.c,.62),rx:l.rx-.001,rz:l.rz-.001},{...l,rx:l.rx+.003,rz:l.rz+.003}],{seg:10,a0,a1,m:M.gold,b:bb})}}
    if(q>1&&k.chestMark){m.box([0,1.30,.186],[.028,.17,.008],{m:M.gold,b:B.chest,bevel:.003});m.box([0,1.33,.186],[.12,.028,.008],{m:M.gold,b:B.chest,bevel:.003})}}
  if(k.fauld){const n=3;for(let i=0;i<n;i++)m.loft([R(1.05-i*.055,.178+i*.012,.136+i*.012,.002),R(.985-i*.055,.192+i*.012,.150+i*.012,.002)],{seg:S,m:i%2?M.steelD:M.steel,b:0})}
  m.loft([R(1.035,.190,.150,.004),R(1.045,.194,.154,.004),R(1.078,.192,.152,.004),R(1.088,.186,.146,.004)],{seg:S,m:M.leatherD,b:p=>[0,1,.5]});
  if(q>0){m.box([0,1.062,.160],[.062,.052,.014],{m:M.gold,b:p=>[0,1,.5],bevel:.006});if(q>1){m.box([0,1.062,.167],[.034,.026,.01],{m:M.leatherD,b:p=>[0,1,.5],bevel:.004});for(const s of[-1,1])m.box([s*.155,.99,.075],[.075,.085,.06],{m:M.leather,b:0,bevel:.016,rot:[0,s*.9,0]})}}
  // gorget / aventail
  if(k.gorget)m.loft([R(1.435,.185,.150,-.002),R(1.49,.150,.128,-.002),R(1.545,.112,.112,0),R(1.59,.112,.118,0)],{seg:S,m:k.gorget,b:p=>p[1]>1.52?[B.head,B.chest,.4]:[B.chest,B.chest,1]});
  if(k.fur){const n=q>1?16:8;for(let i=0;i<n;i++){const a=i/n*6.283;m.ball([Math.cos(a)*.17,1.475+.02*Math.sin(a*5),Math.sin(a)*.125-.01],[.062,.045,.058],{m:M.fur,b:B.chest,seg:6,stacks:4,rot:[0,-a,.4*Math.sin(a*7)]})}}
  if(k.cape){const n=q>1?7:4,rows=[];for(let i=0;i<=n;i++){const t=i/n;rows.push({c:[0,1.47-t*1.12,-.05-.06*t],rx:.20+t*.10,rz:.115+t*.10,f:(an,u,w)=>[u,w+Math.sin(an*8)*.016*t]})}const bb=p=>{const t=(1.47-p[1])/1.12;return t<.25?[B.chest,B.chest,1]:t<.5?[B.chest,0,1-(t-.25)*4]:[0,p[0]<0?B.thighR:B.thighL,1-(t-.5)*.7]};
    m.loft(rows,{seg:q>1?14:8,a0:Math.PI+.1,a1:2*Math.PI-.1,m:k.cape===2?M.royal:M.team,b:bb});m.loft(rows.map(r=>({...r,rz:r.rz-.008})),{seg:q>1?14:8,a0:Math.PI+.1,a1:2*Math.PI-.1,m:k.cape===2?M.gold:M.teamD,b:bb,flip:1});if(k.cape===2)m.loft([{...rows[n-1],c:V.lerp(rows[n-1].c,rows[n].c,.55),rx:rows[n].rx*.985+.004,rz:rows[n].rz+.004},{...rows[n],rx:rows[n].rx+.006,rz:rows[n].rz+.008}],{seg:q>1?14:8,a0:Math.PI+.1,a1:2*Math.PI-.1,m:M.gold,b:bb})}
}
// weapons: grip at origin, blade along +z, edge along -x
export const WEAPONS={
  sword(m,b,o={}){const q=o.q??2;const L=o.len||.86,w=o.w||.030,bl=o.blade||M.steel;const z0=.095;blade(m,b,z0,L,w*.9,.0065,bl,q,o.tip||.10);
    m.box([0,0,.082],[.20,.026,.024],{m:o.guard||M.gold,b,bevel:.008});if(q>1)for(const s of[-1,1])m.ball([s*.102,0,.084],[.018,.018,.018],{m:o.guard||M.gold,b,seg:8,stacks:5});
    m.loft([{c:[0,0,-.085],rx:.0135,rz:.0165},{c:[0,0,-.03],rx:.0155,rz:.0185},{c:[0,0,.075],rx:.0135,rz:.016}],{axis:'z',seg:q>1?10:6,m:M.leatherD,b});m.ball([0,0,-.105],[.027,.020,.027],{m:o.guard||M.gold,b,seg:q>1?12:6,stacks:q>1?6:4})},
  falchion(m,b,o={}){WEAPONS.sword(m,b,{...o,len:.02,tip:.01});const rows=[];const n=9;for(let i=0;i<=n;i++){const t=i/n,z=.095+t*.80,bk=.022+.004*Math.sin(t*3),ed=-(.026+.050*Math.sin(Math.min(1,t*1.12)*2.5)**1.6)*(1-smooth(.80,1,t)*.95),sh=t>.8?(t-.8)*.10:0;rows.push([m.v([bk-sh,.006,z],M.steelD,b),m.v([ed*.45,.0065,z],M.steelD,b),m.v([ed,0,z],M.steel,b),m.v([ed*.45,-.0065,z],M.steelD,b),m.v([bk-sh,-.006,z],M.steelD,b)])}m.grid(rows,true,true)},
  axe(m,b,o={}){haft(m,b,-.16,.72,.0165,M.wood,o.q);axeHead(m,b,.60,.17,o.blade||M.steel);if(o.dbl)m.group(()=>axeHead(m,b,.60,.15,o.blade||M.steel),[0,0,Math.PI],[0,0,0]);m.loft([{c:[0,0,.50],rx:.022},{c:[0,0,.70],rx:.024},{c:[0,0,.735],rx:.008}],{axis:'z',seg:8,m:M.iron,b,cap1:1})},
  hammer(m,b,o={}){haft(m,b,-.18,.70,.018,M.wood,o.q);m.box([0,0,.66],[.20,.105,.105],{m:M.steelD,b,bevel:.018});m.box([-.115,0,.66],[.05,.125,.125],{m:o.head||M.steel,b,bevel:.02});m.box([.115,0,.66],[.05,.125,.125],{m:o.head||M.steel,b,bevel:.02});m.box([0,0,.66],[.06,.116,.116],{m:M.gold,b,bevel:.01});m.loft([{c:[0,0,.70],rx:.022},{c:[0,0,.78],rx:.004}],{axis:'z',seg:6,m:M.gold,b,cap1:1})},
  spear(m,b,o={}){haft(m,b,-.75,1.05,.0155,M.wood,o.q);blade(m,b,1.05,.30,.034,.010,M.steel,o.q??2,.20,.5);m.loft([{c:[0,0,.98],rx:.019},{c:[0,0,1.07],rx:.017}],{axis:'z',seg:8,m:M.gold,b});if((o.q??2)>0)m.loft([{c:[0,0,.90],rx:.02},{c:[0,0,.92],rx:.045},{c:[0,0,.965],rx:.018}],{axis:'z',seg:8,m:M.team,b})},
  maul(m,b,o={}){haft(m,b,-.62,.72,.022,M.wood,o.q);m.box([0,0,.78],[.36,.19,.19],{m:M.iron,b,bevel:.035});for(const s of[-1,1])m.box([s*.19,0,.78],[.05,.215,.215],{m:M.steelD,b,bevel:.03});m.box([0,0,.78],[.08,.205,.205],{m:M.gold,b,bevel:.015})}
};
function haft(m,b,a,z,r,mat,q=2){m.loft([{c:[0,0,a],rx:r},{c:[0,0,(a+z)/2],rx:r*1.05},{c:[0,0,z],rx:r*.95}],{axis:'z',seg:q>1?8:5,m:mat,b,cap0:1,cap1:1});if(q>1){m.loft([{c:[0,0,-.07],rx:r*1.18},{c:[0,0,.09],rx:r*1.18}],{axis:'z',seg:8,m:M.leatherD,b})}}
function blade(m,b,z0,L,w,th,mat,q,tip,belly=0){const rows=[];const n=q>1?6:3;for(let i=0;i<=n;i++){const t=i/n;const z=z0+L*(t<.999?t*(1-tip/L)/((n-1)/n)*1:1);const zz=i===n?z0+L:z0+(L-tip)*(i/(n-1));const k=i===n?.02:(belly?.55+belly*Math.sin(i/(n-1)*2.4):1-.22*i/(n-1));const W=w*k,H=th*(i===n?.1:1-.3*i/n);rows.push([m.v([W,0,zz],mat,b),m.v([W*.30,H,zz],mat,b),m.v([-W*.30,H,zz],mat,b),m.v([-W,0,zz],mat,b),m.v([-W*.30,-H,zz],mat,b),m.v([W*.30,-H,zz],mat,b)])}m.grid(rows,true,false)}
function axeHead(m,b,z,r,mat){const rows=[];for(let i=0;i<=6;i++){const t=i/6,x=-.015-t*r,h=.030+.125*t**1.7,y=.016*(1-t)**1.0+.0005,zc=z+.01*t;rows.push([m.v([x,y,zc-h*.9],mat,b),m.v([x-.030*t*t,y*1.1,zc],mat,b),m.v([x,y,zc+h],mat,b),m.v([x,-y,zc+h],mat,b),m.v([x-.030*t*t,-y*1.1,zc],mat,b),m.v([x,-y,zc-h*.9],mat,b)])}m.grid(rows,true,true)}
export function shield(m,b,o={}){ // face normal +y, top +z, centred at origin; uv = emblem
  const q=o.q??2,nx=q>1?8:4,nz=q>1?9:4,W=.27,Ht=.36;const P=(u,t,k)=>{const top=.30,z=top-t*(top+.42),w=t<.38?W:W*Math.sqrt(Math.max(0,1-((t-.38)/.62)**2.1)),x=u*w*k;return[x,.055*(1-(x/W)**2)-.02,(z+.02)*k-.02]};
  const F=[],K=[];for(let i=0;i<=nz;i++){const t=i/nz,a=[],c=[];for(let j=0;j<=nx;j++){const u=j/nx*2-1,p=P(u,t,1);a.push(m.v(p,M.emblem,b,[.5-p[0]/.62,.52+p[2]/.80]));c.push(m.v([p[0],p[1]-.018,p[2]],M.wood,b))}F.push(a);K.push(c)}
  m.grid(F,false,false);m.grid(K,false,true);
  const E=[];const n=q>1?26:12;const pts=[];for(let j=0;j<=nx;j++)pts.push(P(j/nx*2-1,0,1));for(let i=1;i<=nz;i++)pts.push(P(1,i/nz,1));for(let i=nz-1;i>0;i--)pts.push(P(-1,i/nz,1));
  const R=pts.map(p=>({c:[p[0]*1.0,p[1]-.007,p[2]],rx:.013,rz:.017}));R.push(R[0]);tube(m,R,M.steel,b,q>1?6:4);
}
export function bow(m,b,o={}){const P=[];if(o.fine){ // the player's own: slimmer limbs, horn tips, a wrapped grip
    const n=26,L=[];for(let i=0;i<=n;i++){const t=i/n*2-1,u=Math.abs(t);L.push({c:[-.05+.20*t*t-.09*u**4,0,t*.62],rx:.0135*(1-.66*u**1.4),rz:.0195*(1-.70*u**1.6),m:u>.93?M.bone:M.wood})}tube(m,L,M.wood,b,10,{ref:[1,0,0]});
    m.loft([-.066,-.060,-.045,-.03,-.015,0,.015,.03,.045,.060,.066].map((z,i)=>({c:[-.05+.2*(z/.62)**2,0,z],rx:(i%10?.0185:.015)+(i%2?.0012:0),rz:(i%10?.0195:.016)+(i%2?.0012:0)})),{axis:'z',seg:12,m:M.leatherD,b});for(const s of[-1,1])m.loft([{c:[-.0475,0,s*.066],rx:.0205},{c:[-.047,0,s*.074],rx:.0205}],{axis:'z',seg:12,m:M.gold,b,cap0:1,cap1:1});return}const n=12;for(let i=0;i<=n;i++){const t=i/n*2-1;P.push({c:[-.02+.0*t,0,t*.62].map((v,k)=>k===0?-.05+.20*t*t-.09*Math.abs(t)**4:v),rx:.014*(1-.55*Math.abs(t)),rz:.019*(1-.5*Math.abs(t))})}tube(m,P,M.wood,b,6);m.loft([{c:[-.05,0,-.06],rx:.019},{c:[-.05,0,.06],rx:.019}],{axis:'z',seg:8,m:M.leatherD,b});const a=P[0].c,c=P[n].c;if(o.string!==false)tube(m,[{c:a,rx:.0025},{c:[(a[0]+c[0])/2,0,0],rx:.0025},{c,rx:.0025}],M.white,b,3)}
export const GRIP=[-.80,1.447,-.01];
export const CLASSES={
  hero:{plate:1,pauldron:1,breast:1,tabard:1,chestMark:1,gorget:M.gold,helm:'knight',big:{head:1.34,hand:1.34,foot:1.30}},
  farmer:{sleeve:M.white,under:M.leather,tabard:1,legs:M.leatherD,shoulderCloth:M.white,helm:'straw',big:{head:1.28,hand:1.2,foot:1.15}},
  monk:{sleeve:M.team,under:M.team,tabard:1,legs:M.team,shoulderCloth:M.team,helm:'hood',big:{head:1.25,hand:1.2,foot:1.1}},
  brute:{plate:0,breast:0,sleeve:M.skin,under:M.skin,legs:M.leather,fur:1,helm:'horned',big:{head:1.2,hand:1.35,foot:1.2}},
};
export function soldier(k,q,parts={}){const c=CLASSES[k],m=new Mesh();
  torso(m,q,c);m.mirrorX(()=>arm(m,q,c),MIR);m.mirrorX(()=>leg(m,q,c),MIR);{const n=m.tris.length;helmet(m,c.helm,q);const seen=new Set();for(let i=n;i<m.tris.length;i++)for(const v of m.tris[i])if(!seen.has(v)){seen.add(v);v.p=[v.p[0]*1.13,1.545+(v.p[1]-1.545)*1.11-.018,v.p[2]*1.13]}}
  if(c.weapon==='bow'){m.group(()=>bow(m,B.handL),[0,Math.PI,0],[0,0,0],[.80,1.447,-.01]);
    // an arrow in the right hand: nock in the fist, head away from the elbow
    if(q>0){const A=[-.80,1.447,-.01],b=B.handR;m.loft([{c:[A[0]-.04,A[1],A[2]],rx:.007},{c:[A[0]-.70,A[1],A[2]],rx:.007}],{axis:'x',seg:4,m:M.wood,b});m.loft([{c:[A[0]-.69,A[1],A[2]],rx:.018},{c:[A[0]-.78,A[1],A[2]],rx:.001}],{axis:'x',seg:4,m:M.steelD,b});for(const r of[0,1.57])m.box([A[0]-.12,A[1],A[2]],[.10,.045,.003],{m:M.white,b,bevel:0,rot:[r,0,0]})}
    if(q>0)m.group(()=>{m.loft([{c:[0,0,0],rx:.055,rz:.045},{c:[0,.40,0],rx:.062,rz:.05}],{seg:8,m:M.leather,b:B.chest,cap0:1});for(let i=0;i<5;i++)m.box([-.03+.015*i,.47,.012*(i%2)],[.022,.09,.006],{m:M.white,b:B.chest,bevel:.002})},[-.25,0,.5],[0,0,0],[.12,1.12,-.20])}
  else if(c.weapon)m.group(()=>WEAPONS[c.weapon](m,B.handR,{q}),[0,0,0],[0,0,0],GRIP);
  if(c.shield)m.group(()=>shield(m,B.handL,{q}),[0,0,0],[0,0,0],[.69,1.535,-.01]);
  if(c.big){const S={[B.head]:[c.big.head,[0,1.53,0]],[B.handL]:[c.big.hand,J[6]],[B.handR]:[c.big.hand,J[9]],[B.footL]:[c.big.foot,[.12,.09,0]],[B.footR]:[c.big.foot,[-.12,.09,0]]},seen=new Set();for(const t of m.tris)for(const v of t)if(!seen.has(v)){seen.add(v);let d=[0,0,0];for(const[b,w]of[[v.b[0],v.b[2]],[v.b[1],1-v.b[2]]]){const s=S[b];if(s&&w>0)for(let k=0;k<3;k++)d[k]+=(v.p[k]-s[1][k])*(s[0]-1)*w}v.p=V.add(v.p,d);if(v.b[0]===B.footL||v.b[0]===B.footR)v.p=[v.p[0],Math.max(v.p[1],.002),v.p[2]]}}
  return m}
