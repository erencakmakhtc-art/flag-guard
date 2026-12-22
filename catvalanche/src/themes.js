// Five places. Same rules, different city.
export const THEMES=[
 {id:'harbor',sky:['#7fd0ee','#ffe9c9'],fog:0xbfe3ea,fogR:[52,120],sun:0xffe9c4,sunI:2.7,hemi:[0xcfeaff,0xd8a884],hemiI:1.35,night:0,rim:[.42,.36,.28],
  water:['#1ba6b8','#0f7f9b','#e9fffb'],road:'#d9b795',road2:'#c9a581',walk:'#f1ddc0',walk2:'#e4cba8',grass:'#8fc35a',plaza:'#f3dcb8',plaza2:'#e6b98d',quay:0xd9b48c,
  walls:[0xf26d5b,0xf7b538,0x4fb3bf,0xf28fad,0x8cc26a,0xf9d9a8,0x6d8fd6,0xe8845c,0xb68bd0],roofs:[0xd9603f,0xc95238,0xe07a4a],flat:[0xeed3ae,0xe2bf96,0xf3dfc3],tint:[0xe89a72,0x9fd0c0,0xe7a8b8,0xc9d98a],trim:0xfff6e6,glass:0x3d5f7a,awn:[0xe8483f,0x2d9d8f,0xf2a92c,0x3c78c8],door:[0x7a4a32,0x2f6f73,0x9b3d3d],leaf:[0x5fae4a,0x7cc455,0x3f9150],style:'balat',fx:'petal',dot:0xff2233},
 {id:'neon',sky:['#141238','#5a2a78'],fog:0x4a2f78,fogR:[40,105],sun:0xc9c4ff,sunI:1.9,hemi:[0xa9a6ff,0xb0588f],hemiI:1.9,night:1,rim:[.75,.35,.8],
  water:['#241a5e','#150f3e','#ff7ad9'],road:'#6d6688',road2:'#625b7c',walk:'#948bb0',walk2:'#847aa2',grass:'#3f7d6d',plaza:'#8d7fae',plaza2:'#a07ab4',quay:0x4c4474,
  walls:[0x5b4a9c,0x7a3f8f,0x3f5aa8,0x8f3f6f,0x3c7f92,0x6a5a8f,0x9c5a5a],roofs:[0x3d3570,0x55408a,0x2e4a78],flat:[0x57508a,0x4b4680,0x655a96],tint:[0x7a4f9a,0x3f6f9f,0x8f4f7f],trim:0xd8c9ff,glass:0xffd27a,awn:[0xff4f8b,0x27d8d0,0xffb52e,0x8a5cff],door:[0x2c2550,0x8a2f5a],leaf:[0xff9fcf,0xf07db8,0xffbfe0],style:'market',fx:'firefly',dot:0xff2a3a},
 {id:'snow',sky:['#9fd2ff','#ffe3ef'],fog:0xd7ecff,fogR:[46,112],sun:0xfff0dc,sunI:2.5,hemi:[0xdcefff,0x9fb4dc],hemiI:1.5,night:.35,rim:[.4,.5,.65],
  water:['#7cc7e8','#4c9fd0','#ffffff'],road:'#dfeaf6',road2:'#cfdeef',walk:'#ffffff',walk2:'#eaf3fb',grass:'#f4faff',plaza:'#f6fbff',plaza2:'#d3e4f4',quay:0xaebfd4,
  walls:[0xc4473f,0x3f7f6d,0xe0a53c,0x4f74b0,0x9c5a3c,0xd9d0c3,0x7d9c4a],roofs:[0xffffff,0xf2f8ff],flat:[0xffffff,0xf0f7ff],trim:0xffffff,glass:0xffd58a,awn:[0xd63a3a,0x2f8f5f,0xf2b83a],door:[0x6b3b26,0x2f5f4a],leaf:[0x2f7f5f,0x3c9470,0x27684f],style:'alpine',fx:'snow',dot:0xff2233},
 {id:'fair',sky:['#ff9e7a','#ffe59a'],fog:0xffc9a0,fogR:[50,118],sun:0xffd9a0,sunI:2.7,hemi:[0xffd9e8,0xd98a7a],hemiI:1.35,night:.45,rim:[.6,.35,.3],
  water:['#4a7fd8','#3a5fb8','#ffe9d0'],road:'#f2c58e',road2:'#e5b378',walk:'#ffe2b5',walk2:'#f7d19c',grass:'#a5c95a',plaza:'#ffd9a8',plaza2:'#ff9f8a',quay:0xc98a5a,
  walls:[0xff5d73,0xffc145,0x34c3c9,0xb765e0,0xff8f45,0x5f8df0,0xfff0d9],roofs:[0xff4f64,0x3f8ff0,0xffb52e,0x9c55d8],flat:[0xffe6c4,0xffd3b0],tint:[0xff9aa8,0x9adfe0,0xffdf8a,0xcfa8f0],trim:0xffffff,glass:0x4a5fa0,awn:[0xff4058,0x2f8ff0,0xffb020,0x9a48e0],door:[0x8a3a5a,0x2f5f9a],leaf:[0x6fb84a,0x8fce5a,0x4f9a50],style:'fair',fx:'confetti',dot:0xff1f33},
 {id:'metro',sky:['#5aa7ff','#d8efff'],fog:0xc4dcf5,fogR:[56,130],sun:0xfff4e0,sunI:2.8,hemi:[0xd8ebff,0x9a9fb8],hemiI:1.35,night:0,rim:[.4,.42,.46],
  water:['#2f8fd0','#1f6fae','#ffffff'],road:'#6b7487',road2:'#626b7e',walk:'#c9d0db',walk2:'#b9c1ce',grass:'#7fbf5a',plaza:'#dfe4ec',plaza2:'#a9b8cf',quay:0x9aa5b8,
  walls:[0xe8ecf3,0xf0b86a,0x6fa8dc,0xd97f6a,0x8f9bb3,0xf5e3c4,0x5fb0a0],roofs:[0x7f8aa3,0x6a7590],flat:[0xcfd6e2,0xbfc8d6,0xdde3ec],tint:[0x9fc4a0,0x9fb8d8,0xe0b8a0],trim:0xffffff,glass:0x3f6f9f,awn:[0xe8483f,0x2f80d8,0x2fa878,0xf2a92c],door:[0x3f4a60,0x7a3f3f],leaf:[0x5fae4a,0x7cc455,0x3f9150],style:'metro',fx:'none',dot:0xff1428},
];
