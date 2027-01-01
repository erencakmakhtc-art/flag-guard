// The twelve tournaments: where, how strong, which champion rides in half way through, and what beating him is worth.
export const LAND=['fair','farm','canyon','frost','moor','night'];
export const SWORDS=['long','sabre','bread','flame','fork','fish','ice','gold'];
export const BEASTS=['chicken','boar','trex','goat','ostrich','frog','snail','horse'];
// sk: how well the rivals ride, press: how many at once may come for the player, r: the champion's helmet
export const CUP=[
 {land:0,sk:.14,press:1,k:'goat',win:'goat',r:0},
 {land:1,sk:.33,press:1,k:'chicken',sword:1,r:2},
 {land:2,sk:.45,press:2,k:'ostrich',win:'ostrich',r:1},
 {land:3,sk:.51,press:2,k:'boar',sword:2,r:3},
 {land:4,sk:.56,press:2,k:'frog',win:'frog',r:2},
 {land:5,sk:.60,press:2,k:'trex',sword:3,r:0},
 {land:0,sk:.64,press:2,k:'boar',sword:4,r:3},
 {land:1,sk:.68,press:3,k:'snail',win:'snail',r:1},
 {land:2,sk:.75,press:3,k:'trex',sword:5,r:2},
 {land:3,sk:.82,press:3,k:'goat',sword:6,r:0},
 {land:4,sk:.88,press:3,k:'frog',sword:7,r:3},
 {land:5,sk:.95,press:3,k:'horse',win:'horse',r:1}];
// what walks about in tournament i: the three common ones, and whatever has been met before
export const kinds=i=>{const L=['chicken','boar','trex','chicken','boar','trex'];CUP.forEach((c,j)=>{if(j<i&&c.win&&c.win!=='horse')L.push(c.win)});return L};
// bars of the start screen: speed, health, power
export const STAT={chicken:[82,52,48],boar:[62,70,80],trex:[40,82,88],goat:[74,54,58],ostrich:[100,52,56],frog:[72,58,62],snail:[34,100,84],horse:[86,72,70]};
// helmets open with the rivals beaten in all
export const HELM=[0,15,40,80];
// how much a newcomer, or one who keeps losing, is helped: nothing after the first three tournaments
const aid=(i,ad)=>Math.min(1,Math.max(0,.42-.14*i)+Math.min(.45,-ad*1.6));
// the strength of a match. ad: made easier after defeats; first: the very first match of all.
// soft: how hard a rival's blow is for the player; sharp: how hard his own are; tough: what they can take; press: how many may ride at him; rest: the breath he gets between two blows at him; slow: how long a rival's sword hangs in the air before it falls; eager: how soon they strike again; wary: how often they cover themselves; npc: how hard the others hit each other, which sets how many they beat; heat: how gladly they pick him; help: how much the eye and the beast help; host: rivals come to him when he finds none
export const rules=(i,ad,first)=>{const C=CUP[i],sk=Math.max(.06,Math.min(.95,C.sk+ad)),L=Math.max(0,Math.min(1,i/11+ad*1.3)),mix=(a,b)=>a+(b-a)*L;return{skill:sk,soft:mix(.85,1.5)*(first?.72:1),sharp:first?1:mix(.92,.74),tough:first?1.12:mix(1.28,1.18),press:C.press,rest:mix(1.15,.34),slow:mix(1.28,.94),eager:mix(.78,1.22),wary:mix(.55,1.12),npc:mix(1.25,2.7),heat:(first?0:mix(4,14)),help:first?1:aid(i,ad),host:first?1:i<2||ad<-.1?.5:0}};
