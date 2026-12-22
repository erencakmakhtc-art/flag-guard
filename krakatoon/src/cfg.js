// All the numbers of the game. No rendering code here, so node can run it for balancing.
// lv: kraken level needed to grab it; k: grip (seconds for one arm at equal level); x: growth; f: food; p: pearls; v: speed as a share of the kraken's own; r: radius; len: hull length
// gun: what it shoots; n: how many float together; land: stands on an island; b: builder name when it is not the key
export const T = {
  // floating bits
  fish:{lv:1,k:.12,x:1,f:1.5,p:1,v:.45,r:.55,n:7,small:1,under:1}, crate:{lv:1,k:.2,x:1.4,f:1.6,p:1,v:0,r:.8,n:3,small:1}, barrel:{lv:1,k:.2,x:1.4,f:1.6,p:1,v:0,r:.75,n:3,small:1},
  duck:{lv:1,k:.25,x:1.8,f:2,p:2,v:.05,r:.9,n:2,small:1}, buoy:{lv:2,k:.4,x:2,f:2.4,p:2,v:0,r:.9,n:1,small:1}, chest:{lv:2,k:.5,x:1.6,f:1.5,p:14,v:0,r:.9,n:1,small:1},
  tuna:{lv:4,k:.25,x:1.1,f:1.8,p:1.2,v:.55,r:1.1,n:6,small:1,under:1}, shark:{lv:7,k:.7,x:2.2,f:4,p:2,v:.6,r:1.9,n:2,under:1}, whalefish:{lv:12,k:1.3,x:3,f:6,p:2.4,v:.5,r:4,n:1,under:1},
  // sunny bay
  rowboat:{lv:3,k:.9,x:3.4,f:5,p:3,v:.3,r:1.5,len:3.6,crew:1}, jetski:{lv:4,k:.8,x:3.4,f:5,p:3,v:.75,r:1.3,len:2.8,crew:1}, fisher:{lv:5,k:1.6,x:4,f:7,p:3.4,v:.35,r:2.4,len:6,crew:2},
  sail:{lv:7,k:1.7,x:4,f:7,p:3.6,v:.45,r:2.8,len:7,crew:2}, yacht:{lv:9,k:2,x:4.4,f:8,p:5,v:.5,r:3.8,len:10,crew:3}, tug:{lv:10,k:2.6,x:4.6,f:9,p:4,v:.35,r:3.8,len:9,crew:2},
  trawler:{lv:12,k:2.6,x:5,f:10,p:4.4,v:.35,r:5.4,len:15,crew:4}, ferry:{lv:14,k:3.2,x:5.4,f:12,p:5,v:.35,r:7,len:21,crew:6},
  guard:{lv:5,k:1.8,x:4.2,f:7,p:4,v:.8,r:2.1,len:5.4,gun:'ball',hunt:1,crew:2}, cutter:{lv:10,k:3,x:5,f:9,p:5,v:.62,r:4.2,len:12,gun:'ball2',hunt:1,crew:3},
  steamer:{lv:15,k:46,x:30,f:60,p:170,v:.3,r:11,len:34,gun:'boss1',boss:1,crew:10},
  // pirate cove
  raft:{lv:3,k:.8,x:3.2,f:5,p:3,v:.12,r:1.5,len:3,crew:1}, longboat:{lv:4,k:1.1,x:3.6,f:6,p:3.2,v:.35,r:1.9,len:5,crew:3}, sloop:{lv:6,k:1.7,x:4,f:7,p:3.8,v:.5,r:2.6,len:6.6,crew:2},
  merchant:{lv:10,k:2.6,x:4.8,f:9,p:6,v:.38,r:4.6,len:12,crew:4}, manowar:{lv:14,k:3.6,x:5.6,f:12,p:6,v:.35,r:7,len:19,gun:'side',crew:6},
  brig:{lv:7,k:2.2,x:4.6,f:8,p:4.6,v:.62,r:3.3,len:8.6,gun:'ball2',hunt:1,crew:3}, galleon:{lv:12,k:3.4,x:5.4,f:11,p:6,v:.5,r:5.8,len:15.5,gun:'side',hunt:1,crew:5},
  ghost:{lv:16,k:56,x:30,f:60,p:180,v:.38,r:12,len:36,gun:'boss2',boss:1,crew:0},
  // frozen north
  kayak:{lv:3,k:.8,x:3.2,f:5,p:3,v:.4,r:1.4,len:3.8,crew:1}, floe:{lv:4,k:1,x:3.4,f:5.5,p:3,v:.06,r:2,crew:0}, igloo:{lv:6,k:1.5,x:4,f:7,p:4,v:.05,r:2.8,crew:1}, crabber:{lv:6,k:1.7,x:4,f:7,p:3.6,v:.35,r:2.7,len:7,crew:2},
  research:{lv:9,k:2.3,x:4.6,f:9,p:5,v:.38,r:4,len:11,crew:3}, coldcargo:{lv:12,k:2.8,x:5,f:10,p:5,v:.33,r:6,len:17,crew:4}, icebreaker:{lv:14,k:3.6,x:5.6,f:12,p:6,v:.4,r:7,len:20,crew:5},
  whaler:{lv:7,k:2.3,x:4.6,f:8,p:5,v:.7,r:3.2,len:8.6,gun:'harpoon',hunt:1,crew:3}, frostcutter:{lv:12,k:3.4,x:5.4,f:11,p:6,v:.55,r:5.2,len:14,gun:'ball3',hunt:1,crew:4},
  titanice:{lv:17,k:64,x:30,f:60,p:190,v:.34,r:13,len:40,gun:'boss3',boss:1,crew:10},
  // neon harbor
  taxi:{lv:3,k:.9,x:3.4,f:5,p:3.2,v:.55,r:1.6,len:4,crew:2}, party:{lv:6,k:1.7,x:4.1,f:7.5,p:4.4,v:.3,r:2.8,len:7,crew:5}, carferry:{lv:11,k:2.7,x:5,f:10,p:5.4,v:.35,r:5,len:14,crew:4}, container:{lv:13,k:3.2,x:5.4,f:12,p:6.4,v:.32,r:7.2,len:22,crew:3}, tanker:{lv:15,k:3.8,x:6,f:13,p:7,v:.28,r:8.4,len:27,crew:3},
  police:{lv:5,k:1.9,x:4.4,f:7,p:4.6,v:.88,r:2.1,len:5.6,gun:'ball2',hunt:1,crew:2}, heli:{lv:9,k:1.6,x:5,f:9,p:7,v:.8,r:2.6,gun:'bomb',hunt:1,air:1,crew:1}, swat:{lv:12,k:3.4,x:5.4,f:11,p:6.6,v:.6,r:5,len:14,gun:'laser',hunt:1,crew:4},
  cruise:{lv:18,k:74,x:30,f:60,p:200,v:.32,r:15,len:48,gun:'boss4',boss:1,crew:16},
  // iron fleet
  mine:{lv:9,k:.3,x:2.4,f:3,p:4,v:0,r:1.3,mine:1,small:1}, dinghy:{lv:3,k:.9,x:3.4,f:5,p:3.2,v:.6,r:1.5,len:3.8,crew:2}, landing:{lv:6,k:1.8,x:4.2,f:7.5,p:4.2,v:.35,r:2.7,len:7,crew:4}, supply:{lv:11,k:2.8,x:5,f:10,p:5.6,v:.35,r:5,len:14,crew:4}, hospital:{lv:13,k:3,x:5.4,f:12,p:6,v:.35,r:6.6,len:19,crew:4},
  torpboat:{lv:6,k:2,x:4.6,f:8,p:5,v:.88,r:2.4,len:6.6,gun:'torp',hunt:1,crew:2}, sub:{lv:10,k:3,x:5.2,f:10,p:6.4,v:.5,r:4.4,len:12,gun:'torp2',hunt:1,crew:2}, gunship:{lv:10,k:1.8,x:5.2,f:9,p:7.4,v:.85,r:2.8,gun:'bomb2',hunt:1,air:1,crew:1}, destroyer:{lv:14,k:4,x:6,f:13,p:7.6,v:.5,r:7,len:21,gun:'laser3',hunt:1,crew:6},
  carrier:{lv:19,k:88,x:30,f:60,p:230,v:.28,r:18,len:58,gun:'boss5',boss:1,crew:12},
  // on the islands
  parasol:{lv:2,k:.3,x:1.8,f:2.2,p:2,v:0,r:.9,land:1,small:1}, palm:{lv:4,k:.7,x:2.4,f:3,p:2,v:0,r:1.1,land:1}, pine:{lv:4,k:.7,x:2.4,f:3,p:2,v:0,r:1.1,land:1}, rock:{lv:6,k:1,x:2.4,f:1,p:2,v:0,r:1.4,land:1}, hut:{lv:7,k:1.5,x:4,f:7,p:4,v:0,r:2,land:1,crew:2}, house:{lv:9,k:2,x:4.4,f:8,p:5,v:0,r:2.4,land:1,crew:3},
  tall:{lv:10,k:2.2,x:4.8,f:9,p:6,v:0,r:2.3,land:1,crew:4},
  tower:{lv:9,k:2.2,x:4.6,f:8,p:6,v:0,r:2,land:1,gun:'ball2',crew:1}, crane:{lv:12,k:2.6,x:5,f:9,p:6,v:0,r:2.8,land:1}, lighthouse:{lv:12,k:2.8,x:5.4,f:12,p:9,v:0,r:2.6,land:1,crew:1}, bunker:{lv:12,k:3,x:5.4,f:10,p:8,v:0,r:2.6,land:1,gun:'ball3',crew:2}, wheel:{lv:15,k:3.6,x:6,f:13,p:12,v:0,r:5,land:1,crew:6},
};
for (const k in T) { T[k].id = k; T[k].k *= 1; }
// w: [type, weight]; hunt: hunters; land: what stands on islands
export const R = [
  { id:'bay', boss:'steamer', bossLv:14, tough:1, dmg:1, pay:1, dr:1, food:{fish:5,tuna:3,shark:2,whalefish:2,crate:3,barrel:2,duck:2,buoy:2,rowboat:4,jetski:3,fisher:4,sail:4,yacht:3,tug:3,trawler:3,ferry:3}, hunt:['guard','cutter'], land:{parasol:5,palm:7,hut:3,house:2,rock:2,lighthouse:1}, isl:'sand',
    sky:0xbfeaff, fog:0xaee4f2, deep:0x0d97bb, mid:0x24c6cf, shal:0x7fe8d2, sun:0xfff3d6, amb:0x9fd0e8, gnd:0x3f7f8c, si:1.15, sd:[.45,.8,.35], foam:0xffffff },
  { id:'pirate', boss:'ghost', bossLv:15, tough:1.45, dmg:1.3, pay:2.2, dr:1.06, food:{fish:5,tuna:3,shark:3,whalefish:2,barrel:4,crate:2,chest:2.2,raft:4,longboat:4,sloop:4,merchant:4,manowar:3}, hunt:['brig','galleon'], land:{palm:6,rock:3,hut:4,tower:2,house:1}, isl:'jungle',
    sky:0xff9e6a, fog:0xf6a582, deep:0x0c4c86, mid:0x1787a6, shal:0x7fd6c0, sun:0xffc890, amb:0xc09ac8, gnd:0x5a4a88, si:1.2, sd:[-.6,.5,.3], foam:0xffeedd },
  { id:'north', boss:'titanice', bossLv:16, tough:2.1, dmg:1.6, pay:4.2, dr:1.14, food:{fish:5,tuna:3,shark:2,whalefish:3,crate:2,barrel:2,floe:4,kayak:3,igloo:3,crabber:4,research:4,coldcargo:3,icebreaker:3}, hunt:['whaler','frostcutter'], land:{pine:8,rock:3,hut:3,lighthouse:1}, isl:'snow',
    sky:0xcfe3f6, fog:0xc4dcf0, deep:0x2272a6, mid:0x4fb0cf, shal:0xd3f7fa, sun:0xffffff, amb:0xb4cdea, gnd:0x6c8fb0, si:1.05, sd:[.3,.6,-.5], foam:0xffffff },
  { id:'neon', boss:'cruise', bossLv:17, tough:2.9, dmg:1.95, pay:7.5, dr:1.23, food:{fish:5,tuna:3,shark:2,whalefish:1,crate:3,duck:2,buoy:3,taxi:4,jetski:3,party:4,yacht:3,carferry:3,container:4,tanker:3}, hunt:['police','heli','swat'], land:{palm:3,tall:7,house:2,crane:3,wheel:1,lighthouse:1}, isl:'city', night:1,
    sky:0x3a2a78, fog:0x43309a, deep:0x17186b, mid:0x2347b8, shal:0x5f7bf0, sun:0x9fb4ff, amb:0x7a5fd0, gnd:0xc04a9a, si:.95, sd:[-.4,.75,-.35], foam:0xa8f0ff },
  { id:'iron', boss:'carrier', bossLv:18, tough:3.9, dmg:2.3, pay:10, dr:1.33, food:{fish:5,tuna:3,shark:3,whalefish:2,crate:4,barrel:3,mine:3,dinghy:4,landing:4,supply:4,hospital:3,tanker:2}, hunt:['torpboat','gunship','sub','destroyer'], land:{rock:3,house:2,tower:2,bunker:4,crane:2,pine:2}, isl:'rock',
    sky:0x8fa3a6, fog:0x7f9598, deep:0x1c5563, mid:0x37868a, shal:0x8fc0a8, sun:0xffe9c0, amb:0x8ea6ac, gnd:0x3f5a5e, si:1.0, sd:[.5,.55,.4], foam:0xe8f4f0 },
];
// permanent upgrades, bought with pearls
export const UP = {
  str:{max:25,c:30,g:1.55}, belly:{max:18,c:25,g:1.55}, reach:{max:14,c:40,g:1.7}, speed:{max:10,c:35,g:1.65}, skin:{max:18,c:45,g:1.6},
  greed:{max:18,c:60,g:1.65}, lung:{max:8,c:50,g:1.75}, start:{max:6,c:120,g:2.6}, arm:{max:2,c:600,g:9}, luck:{max:5,c:150,g:2.4},
};
export const upCost = (id, l) => Math.round(UP[id].c * Math.pow(UP[id].g, l) / 5) * 5;
// picked while growing, last for one hunt
export const MU = { arm:4, reach:5, grip:5, fins:4, belly:4, ink:3, shock:4, whirl:3, slam:4, baby:3, gold:4, frenzy:3, throwb:3 };
export const SK = [ // skins: how to earn them
  { id:'coral', a:0xff5a3c, b:0xc8203f, u:0xffd9a8, s:0xffb04a, e:0xffe14a }, { id:'grape', a:0xa45cff, b:0x5a22b8, u:0xf6c8ff, s:0x5ff0ff, e:0x9dff5a, need:['lv',10] },
  { id:'moss', a:0x6fcf4a, b:0x1f7a4a, u:0xf2ffc0, s:0xf6ff66, e:0xffb02e, need:['boss',1] }, { id:'bone', a:0xf4ecd8, b:0x9a8f86, u:0xffffff, s:0x6affc8, e:0x3dffb0, need:['boss',2] },
  { id:'frost', a:0x8fe4ff, b:0x2a6fd6, u:0xffffff, s:0xffffff, e:0xbff4ff, need:['boss',3] }, { id:'neon', a:0x2b1b5e, b:0x120a30, u:0xff4fd8, s:0x35f5ff, e:0xff4fd8, need:['boss',4] },
  { id:'magma', a:0x3a2320, b:0x160c0e, u:0xff7a1f, s:0xffb21f, e:0xff5a1f, need:['boss',5] }, { id:'gold', a:0xffcf3f, b:0xc07a10, u:0xfff6c8, s:0xffffff, e:0xff3f5a, need:['eat',5000] } ];
export const G = 1.3;                                   // everything grows by this much per level
export const scl = L => Math.pow(1.115, L - 1);         // body size
export const pw = L => Math.pow(G, L - 1);
export const need = L => 9.5 * pw(L) * (1 + L * .34);    // growth needed for the next level
export const mspd = L => 8.6 * Math.pow(scl(L), .72);   // swim speed
