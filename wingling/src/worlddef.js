// The map: places shared by the terrain baker and the game. x east, z south, metres.
export const SZ=2400,GN=1024,SN=512,HB=20; // height bias
export const ISL=[
 {id:'home',x:0,z:0,r:235,g:'#79ab4c',rk:'#9a917f',sd:'#f0dca6',am:0},
 {id:'blossom',x:470,z:-170,r:200,g:'#93b45e',rk:'#a99c98',sd:'#f7e3c0',am:0},
 {id:'dune',x:530,z:430,r:265,g:'#c9a85a',rk:'#c9774a',sd:'#f0c57c',am:1},
 {id:'shroom',x:-90,z:590,r:225,g:'#4c8f63',rk:'#6d7a86',sd:'#cfc6a2',am:2},
 {id:'frost',x:-70,z:-720,r:290,g:'#8fae8a',rk:'#7f8b9c',sd:'#dfe6ea',am:3},
 {id:'volcano',x:-660,z:400,r:245,g:'#6d7a4a',rk:'#4d4347',sd:'#6a5f60',am:4},
 {id:'amber',x:-590,z:-280,r:225,g:'#b99c45',rk:'#94836f',sd:'#ecd6a0',am:0},
 {id:'atoll',x:700,z:-700,r:210,g:'#86b85a',rk:'#a89f92',sd:'#fff0cf',am:0},
 {id:'storm',x:-960,z:40,r:150,g:'#55606a',rk:'#4a4c5e',sd:'#6d6f7c',am:5},
];
export const I=Object.fromEntries(ISL.map(i=>[i.id,i]));
// stepping-stone islets
export const ISLETS=[[250,-90,34],[255,60,30],[150,300,38],[-40,325,28],[310,330,32],[-250,-150,36],[-330,-60,30],[-255,150,32],[-400,240,34],[20,-330,36],[-150,-370,30],[230,-420,38],[430,-480,30],[-330,-560,36],[250,590,34],[760,120,40],[820,-330,36],[-330,560,30],[-820,-80,30],[-790,170,30],[380,740,30],[-420,-840,34],[900,300,28],[900,700,30],[-800,-620,36],[-300,900,34],[330,-850,32]];
export const NEST={x:0,z:-46,r:17};
export const LAVA={x:-660,z:400,r:62,y:112};
export const BEACONS=[['home',82,96],['blossom',560,-250],['dune',650,360],['shroom',30,665],['frost',90,-600],['volcano',-520,520],['amber',-690,-380],['atoll',735,-560]].map(([id,x,z])=>({id,x,z}));
export const RUIN={x:470,z:520,r:26};
export const PADS=[{x:NEST.x,z:NEST.z,r:20,f:16},...BEACONS.map(b=>({x:b.x,z:b.z,r:9,f:9})),{x:RUIN.x,z:RUIN.z,r:28,f:16},{x:-960,z:40,r:72,f:26},{x:-72,z:-762,r:13,f:10},{x:120,z:60,r:10,f:9},{x:392,z:-108,r:12,f:10},{x:-640,z:-215,r:15,f:14},{x:-150,z:560,r:20,f:14},{x:-660,z:400,r:6.5,f:4.5,y:121}];
