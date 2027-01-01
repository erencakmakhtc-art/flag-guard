// The twelve tournaments: where, how strong, which champion rides in half way through, and what his fall is worth.
export const LAND=['fair','farm','canyon','frost','moor','night'];
export const LANCES=['crown','glove','bread','pencil','fork','fish','carrot','plunger'];
export const BEASTS=['chicken','boar','trex','goat','ostrich','frog','snail','horse'];
// sk: how well the rivals ride, press: how many at once may come for the player, r: the champion's helmet
export const CUP=[
 {land:0,sk:.14,press:1,k:'goat',win:'goat',r:0},
 {land:1,sk:.22,press:1,k:'chicken',lance:1,r:2},
 {land:2,sk:.34,press:2,k:'ostrich',win:'ostrich',r:1},
 {land:3,sk:.42,press:2,k:'boar',lance:2,r:3},
 {land:4,sk:.47,press:2,k:'frog',win:'frog',r:2},
 {land:5,sk:.51,press:2,k:'trex',lance:3,r:0},
 {land:0,sk:.57,press:2,k:'boar',lance:4,r:3},
 {land:1,sk:.60,press:3,k:'snail',win:'snail',r:1},
 {land:2,sk:.66,press:3,k:'trex',lance:5,r:2},
 {land:3,sk:.72,press:3,k:'goat',lance:6,r:0},
 {land:4,sk:.78,press:3,k:'frog',lance:7,r:3},
 {land:5,sk:.85,press:3,k:'horse',win:'horse',r:1}];
// what walks about in tournament i: the three common ones, and whatever has been met before
export const kinds=i=>{const L=['chicken','boar','trex','chicken','boar','trex'];CUP.forEach((c,j)=>{if(j<i&&c.win&&c.win!=='horse')L.push(c.win)});return L};
// bars of the start screen: speed, grip, weight
export const STAT={chicken:[78,55,45],boar:[68,52,62],trex:[40,80,100],goat:[70,45,52],ostrich:[100,32,42],frog:[62,45,55],snail:[46,95,80],horse:[84,62,64]};
// helmets open with the longest throw
export const HELM=[0,35,50,65];
