// The matches: where, how strong the other two sides are, and what the first win brings. After the twelfth they go on for ever, each a little harder than the one before.
export const LAND=['fair','farm','canyon','frost','moor','night'];
// win: l a sword, h a helmet, c feathers for the chicken; arms: the swords of the blue and the green leader
export const CUP=[
 {land:0,win:['l',1],arms:[0,1]},{land:1,win:['c',3],arms:[1,0]},{land:2,win:['l',2],arms:[2,1]},{land:3,win:['h',1],arms:[3,0]},
 {land:4,win:['l',3],arms:[1,3]},{land:5,win:['c',4],arms:[3,2]},{land:0,win:['l',4],arms:[4,3]},{land:1,win:['h',2],arms:[5,4]},
 {land:2,win:['l',5],arms:[3,5]},{land:3,win:['l',6],arms:[6,4]},{land:4,win:['h',3],arms:[5,6]},{land:5,win:['l',7],arms:[7,6]}];
export const cup=i=>CUP[i]||{land:[3,1,4,0,5,2][i%6],win:null,arms:[2+(i*3)%6,2+(i*5+1)%6]};
// what is open from the start, and the feathers that can be had for coins
export const FREE={l:[0],h:[0],c:[0,1,2]},PRICE={5:300,6:500,7:800,8:1200,9:3000};
// what can be made better with coins, ten steps each: wings, legs, sword, heart, guards. What one step adds:
export const STEP=[.06,.009,.05,.06,.045],UPMAX=10,cost=l=>Math.round(60*Math.pow(1.38,l)/5)*5;
// ad: made easier after defeats; first: the very first match; low: a weak machine gets fewer men; up: the steps he has bought
export const rules=(i,ad=0,first=false,low=false,up=[0,0,0,0,0])=>{const L=Math.max(0,Math.min(1,i/11+ad)),x=Math.max(0,i-11),e=1+Math.min(1.1,x*.03)*Math.max(.3,1+ad*1.6),mix=(a,b)=>a+(b-a)*L,n=low?Math.round(mix(16,18)):Math.round(mix(24,30));return{n,own:low?0:up[4]/3|0,str:[mix(1.10,.94)*(1+STEP[4]*up[4]),mix(1.02,1.84)*e*(first?.68:1),mix(1.02,1.84)*e*(first?.68:1)],skill:first?.12:mix(.44,1),soft:mix(.62,1.34)*(first?.6:1)*(1+(e-1)*.55),press:L<.2?1:L<.65?2:3,big:(L<.12?0:L<.7?1:2)+(x%4===2?1:0),arch:x%4===3?.42:mix(.14,.28),slow:mix(1.35,.92),rest:mix(1.3,.75),wary:mix(.03,.28),corn:x%4===1?.45:1,near:38.5,walk:first?14:6,hoop:i>0,egg:i>1,up}};
