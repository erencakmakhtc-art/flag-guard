// The one skeleton all dragons share. Model space: +z forward, +y up, feet at y=-1.7. Side bones exist twice: name+'L' (x>0) and name+'R'.
export const J={}; export const BONES=[];
const add=(n,p,x,y,z)=>{J[n]={i:BONES.length,p,x,y,z};BONES.push(n)};
add('root',null,0,0,-1.1);add('spine','root',0,.05,-.3);add('chest','spine',0,.1,.6);
[[.3,1.45],[.56,1.92],[.86,2.36],[1.14,2.78],[1.36,3.2]].forEach((p,i)=>add('neck'+i,i?'neck'+(i-1):'chest',0,p[0],p[1]));
add('head','neck4',0,1.5,3.62);add('jaw','head',0,1.38,3.76);
for(let i=0;i<9;i++)add('tail'+i,i?'tail'+(i-1):'root',0,-.012*i,-1.72-.62*i);
export const TAILEND=[0,-.12,-7.3];
for(const[s,m]of[['L',1],['R',-1]]){const a=(n,p,x,y,z)=>add(n+s,/^(root|spine|chest)$/.test(p)?p:p+s,x*m,y,z);
 a('arm','chest',.5,.52,.98);a('fore','arm',1.75,.8,.3);a('hand','fore',3.15,.92,1.2);
 a('fa','hand',3.3,.92,1.2);a('fa2','fa',5.35,.95,1.35);a('fb','hand',3.28,.92,1.1);a('fb2','fb',5.1,.92,.25);a('fc','hand',3.24,.9,1.02);a('fc2','fc',4.35,.88,-.55);a('fd','hand',3.18,.9,.98);a('fd2','fd',3.45,.84,-.75);
 a('hip','root',.42,-.1,-1.15);a('knee','hip',.66,-.62,-.72);a('ankle','knee',.66,-1.18,-1.36);a('foot','ankle',.66,-1.56,-1.12);
 a('sho','chest',.44,-.12,.98);a('elb','sho',.64,-.72,.62);a('wri','elb',.62,-1.28,.9);a('paw','wri',.62,-1.57,1.0)}
export const TIPS={fa:[7.3,.86,.75],fb:[6.75,.78,-1.35],fc:[5.15,.74,-2.55],fd:[3.35,.7,-2.75]};
export const NB=BONES.length;
