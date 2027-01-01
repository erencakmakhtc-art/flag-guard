// The twelve matches: where, how strong the other two sides are, and what the first win brings.
export const LAND=['fair','farm','canyon','frost','moor','night'];
// win: l a sword, h a helmet, c feathers for the chicken; arms: the swords of the blue and the green leader
export const CUP=[
 {land:0,win:['l',1],arms:[0,1]},{land:1,win:['c',3],arms:[1,0]},{land:2,win:['l',2],arms:[2,1]},{land:3,win:['h',1],arms:[3,0]},
 {land:4,win:['l',3],arms:[1,3]},{land:5,win:['c',4],arms:[3,2]},{land:0,win:['l',4],arms:[4,3]},{land:1,win:['h',2],arms:[5,4]},
 {land:2,win:['l',5],arms:[3,5]},{land:3,win:['l',6],arms:[6,4]},{land:4,win:['h',3],arms:[5,6]},{land:5,win:['l',7],arms:[7,6]}];
// what is open from the start
export const FREE={l:[0],h:[0],c:[0,1,2]};
// ad: made easier after defeats; first: the very first match; low: a weak machine gets fewer men
export const rules=(i,ad=0,first=false,low=false)=>{const L=Math.max(0,Math.min(1,i/11+ad)),mix=(a,b)=>a+(b-a)*L;return{n:Math.min(low?12:18,Math.round(mix(13,18))),str:[mix(1.12,1.0),mix(.86,1.16),mix(.86,1.16)],skill:mix(.08,.95),soft:mix(.62,1.15)*(first?.8:1),press:L<.2?1:L<.65?2:3,big:L<.12?0:L<.7?1:2,arch:mix(.14,.28),slow:mix(1.35,.92),rest:mix(1.5,.8),wary:mix(.03,.28)}};
