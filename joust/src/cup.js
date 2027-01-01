// The twelve tournaments: where, how strong, which champion rides in half way through, and what his fall is worth.
export const LAND=['fair','farm','canyon','frost','moor','night'];
export const LANCES=['crown','glove','bread','pencil','fork','fish','carrot','plunger'];
export const BEASTS=['chicken','boar','trex','goat','ostrich','frog','snail','horse'];
// sk: how well the rivals ride, press: how many at once may come for the player, r: the champion's helmet
export const CUP=[
 {land:0,sk:.14,press:1,k:'goat',win:'goat',r:0},
 {land:1,sk:.33,press:1,k:'chicken',lance:1,r:2},
 {land:2,sk:.45,press:2,k:'ostrich',win:'ostrich',r:1},
 {land:3,sk:.51,press:2,k:'boar',lance:2,r:3},
 {land:4,sk:.56,press:2,k:'frog',win:'frog',r:2},
 {land:5,sk:.60,press:2,k:'trex',lance:3,r:0},
 {land:0,sk:.64,press:2,k:'boar',lance:4,r:3},
 {land:1,sk:.68,press:3,k:'snail',win:'snail',r:1},
 {land:2,sk:.75,press:3,k:'trex',lance:5,r:2},
 {land:3,sk:.82,press:4,k:'goat',lance:6,r:0},
 {land:4,sk:.88,press:4,k:'frog',lance:7,r:3},
 {land:5,sk:.95,press:4,k:'horse',win:'horse',r:1}];
// what walks about in tournament i: the three common ones, and whatever has been met before
export const kinds=i=>{const L=['chicken','boar','trex','chicken','boar','trex'];CUP.forEach((c,j)=>{if(j<i&&c.win&&c.win!=='horse')L.push(c.win)});return L};
// bars of the start screen: speed, grip, weight
export const STAT={chicken:[78,55,45],boar:[68,52,62],trex:[40,80,100],goat:[70,45,52],ostrich:[100,32,42],frog:[62,45,55],snail:[46,95,80],horse:[84,62,64]};
// helmets open with the longest throw
export const HELM=[0,35,50,65];
// how much a newcomer, or one who keeps losing, is helped: nothing after the first three tournaments
const aid=(i,ad)=>Math.min(1,Math.max(0,.42-.14*i)+Math.min(.45,-ad*1.6));
// the strength of a match. ad: made easier after defeats; first: the very first match of all.
// soft: how hard a rival's blow is for the player, heat: how gladly they pick him, help: how much his beast leans to the mark by itself, host: rivals come to him when he finds none
export const rules=(i,ad,first)=>{const C=CUP[i],sk=Math.max(.06,Math.min(.95,C.sk+ad)),/* the second half of the twelve is for those who can ride */late=Math.max(0,Math.min(1,(i-4)/7+ad*2));return{skill:sk,soft:(.55+.60*Math.min(1.25,sk/.75))*(1+.25*late),sharp:first?1.25:1-.18*late,press:C.press,heat:(first?-6:sk<.4?1:sk<.78?4:8)+5*late,help:first?1:aid(i,ad),host:first?1:i<2||ad<-.1?.5:0}};
