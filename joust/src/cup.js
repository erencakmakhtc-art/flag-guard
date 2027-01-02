// The road of fame: thirty places round his village, each one a match; where it is, how strong the other two sides are, and what the first win brings. After the thirtieth they go on for ever, each a little harder than the one before.
export const LAND=['fair','farm','canyon','frost','moor','night'];
// l: his land; win: m a mount, l a sword, h a helmet, c feathers for the rooster, x another coat for a mount, g gold; arms: the swords of the blue and the green leader
const WIN=[['m','boar'],['m','ostrich'],['m','trex'],['l',1],['h',1],['m','frog'],['l',2],['c',3],['m','goat'],['l',3],['h',2],['l',4],['m','snail'],['c',4],['l',5],['g',600],['h',3],['m','horse'],['l',6],['g',900],['l',7],['x','trex',3],['g',1200],['x','ostrich',3],['g',1400],['x','boar',3],['g',1700],['x','frog',3],['g',2000],['x','horse',3]];
const ARMS=[[0,1],[1,0],[2,1],[3,0],[1,3],[3,2],[4,3],[5,4],[3,5],[6,4],[5,6],[7,6]];
// three times round the village, one place in every land, and a last time two in each
export const CUP=WIN.map((win,i)=>({land:i<18?i%6:(i-18)/2|0,win,arms:ARMS[i]||[2+(i*3)%6,2+(i*5+1)%6]}));
export const PLACES=CUP.length;
export const cup=i=>CUP[i]||{land:[3,1,4,0,5,2][i%6],win:null,arms:[2+(i*3)%6,2+(i*5+1)%6]};
// the names of the places are the same in every language
export const NAME=['Kikiri','Pampa','Rocco','Brrr','Druma','Lumina','Fanfar','Molina','Kaktia','Glacia','Menhira','Lampo','Bonbo','Dorada','Pedra','Frosta','Nebula','Stella','Trompa','Paloma','Solara','Rustica','Rumba','Mesita','Snivo','Icicla','Mosso','Granita','Lunara','Kokoro'];
export const nameOf=i=>NAME[i]||'Tour '+(i-PLACES+1);
// what is open from the start, and the feathers that can be had for coins
export const FREE={l:[0],h:[0],c:[0,1,2]},PRICE={5:300,6:500,7:800,8:1200,9:3000};
// what can be made better with coins, ten steps each: wings, legs, sword, heart, guards. What one step adds (wings: the time in the air; whoever has none jumps higher, see JUMP):
/* a fortieth of the height a step, seven centimetres at the most */export const JUMP=(h,l)=>h+Math.min(h*.024,.07)*l;export const STEP=[.06,.009,.05,.06,.045],UPMAX=10,cost=l=>Math.round(60*Math.pow(1.38,l)/5)*5;
// ad: made easier after defeats; first: the very first match; low: a weak machine gets fewer men; up: the steps he has bought; men: fans who fight on his side
export const rules=(i,ad=0,first=false,low=false,up=[0,0,0,0,0],men=0)=>{const L=Math.max(0,Math.min(1,i/11+ad)),x=Math.max(0,i-11),e=(1+Math.max(0,ad)*1.2)*(1+Math.min(2.8,x*.10)*Math.max(.25,1+ad*1.9)),mix=(a,b)=>a+(b-a)*L,n=low?Math.round(mix(16,18)):Math.round(mix(24,30));return{n,own:low?men>>1:(up[4]/3|0)+men,str:[mix(1.10,.94)*(1+STEP[4]*up[4]),mix(1.02,1.84)*e*(first?.68:1),mix(1.02,1.84)*e*(first?.68:1)],skill:first?.12:mix(.44,1),soft:mix(.62,1.34)*(first?.6:1)*(1+(e-1)*.55),press:L<.2?1:L<.65?2:x<6?3:4,fast:1+Math.max(0,ad)*.3+Math.min(.24,x*.016)*Math.max(.25,1+Math.min(0,ad)*1.9),big:(L<.12?0:L<.7?1:2)+(x%4===2?1:0),arch:x%4===3?.42:mix(.14,.28),slow:mix(1.35,.92),rest:mix(1.3,.75),wary:mix(.03,.28),corn:x%4===1?.45:1,near:38.5,walk:first?14:6,hoop:i>0,egg:i>1,up}};
