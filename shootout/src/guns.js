// The five guns as numbers. dmg: one bullet to the body, far: [full until, least from, least share], rpm, mag, rl: seconds for a new magazine,
// hip/aim: cone in radians, bloom: what each shot adds, up/side: how the view climbs, move: walking speed, zoom: view angle when aiming
export const GUNS={
  rifle:{n:'Ridge',dmg:26,head:2.1,far:[32,70,.72],rpm:610,mag:30,rl:1.95,hip:.021,aim:.0016,bloom:.0042,max:.030,up:.0112,side:.0042,move:1,zoom:50,adt:.20,auto:1,sw:.48,rng:[10,30],vol:1},
  smg:{n:'Swift',dmg:20,head:1.8,far:[18,46,.58],rpm:880,mag:34,rl:1.65,hip:.024,aim:.0052,bloom:.0030,max:.030,up:.0078,side:.0052,move:1.12,zoom:56,adt:.15,auto:1,sw:.38,rng:[4,16],vol:.8},
  shotgun:{n:'Breaker',dmg:13,pel:9,head:1.35,far:[10,30,.36],rpm:76,mag:6,rl:.50,shell:1,hip:.052,aim:.036,bloom:0,max:.052,up:.052,side:.012,move:1.09,zoom:60,adt:.18,pump:.62,sw:.50,rng:[2,11],vol:1.2},
  sniper:{n:'Heron',dmg:92,head:2.4,far:[90,140,.9],rpm:52,mag:5,rl:2.35,hip:.062,aim:.0004,bloom:0,max:.062,up:.060,side:.010,move:.95,zoom:19,adt:.26,pump:.92,sw:.58,rng:[24,60],scope:1,vol:1.35},
  pistol:{n:'Spur',dmg:32,head:2.2,far:[18,45,.6],rpm:400,mag:12,rl:1.25,hip:.016,aim:.0030,bloom:.0085,max:.034,up:.0170,side:.0050,move:1.12,zoom:58,adt:.14,sw:.30,rng:[4,20],vol:.85}};
export const MAIN=['rifle','smg','shotgun','sniper'];
