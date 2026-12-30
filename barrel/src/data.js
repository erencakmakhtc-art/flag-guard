// Everything a man can wear. r: how wide it is, h: how tall, legs: size of the legs under it, up: how far it is lifted when it scuttles,
// run: how high it is carried at a run and how big, eye: [height, front, half gap, size], fam: what is left when it breaks,
// v: speed of the scuttle, move: name of its special move, cd: seconds between two of them, cost: coins, alive: the real ones walk about
export const KINDS={
  barrel:{rd:1,r:.46,h:1.08,legs:.86,up:.30,run:[.62,.98],eye:[.72,.425,.135,1],fam:'x_wood',v:1.8,move:'roll',cd:9,cost:0,snd:'wood'},
  crate:{rd:2,side:.475,r:.50,h:.96,legs:.90,up:.30,run:[.66,.92],eye:[.62,.475,.15,1],fam:'x_wood',v:1.7,move:'tough',cd:18,cost:0,snd:'wood'},
  hay:{rd:2,side:.635,r:.54,h:.66,legs:.80,up:.27,run:[.78,.98],eye:[.44,.40,.15,1],fam:'x_straw',v:1.8,move:'puff',cd:14,cost:0,snd:'soft'},
  pumpkin:{rd:1,r:.46,h:.60,legs:.66,up:.21,run:[1.42,1.0],hat:1,eye:[.31,.435,.13,.95],fam:'x_pump',v:1.9,move:'roll',cd:10,cost:0,snd:'soft'},
  sack:{rd:1,r:.39,h:.85,legs:.80,up:.26,run:[.74,1.0],eye:[.46,.345,.12,.95],fam:'x_flour',v:1.8,move:'puff',cd:14,cost:0,snd:'soft'},
  basket:{rd:1,r:.44,h:.80,legs:.62,up:.21,run:[1.42,.9],hat:1,eye:[.24,.385,.13,.9],fam:'x_fruit',v:1.95,move:'slip',cd:12,cost:120,snd:'soft'},
  pot:{rd:1,r:.42,h:.99,legs:.80,up:.27,run:[.64,.98],eye:[.55,.385,.13,1],fam:'x_pot',v:1.8,move:'throw',cd:11,cost:160,snd:'pot'},
  hen:{r:.32,h:.76,legs:.46,up:.10,run:[1.46,1.15],hat:1,eye:[.665,.33,.07,.55],fam:'x_straw',v:2.2,move:'flutter',cd:14,cost:240,alive:1,snd:'hen'},
  barrow:{r:.62,h:.95,legs:.88,up:.30,run:[.72,.9],eye:[.60,.60,.16,1],fam:'x_wood',v:2.0,move:'dash',cd:9,cost:260,snd:'wood'},
  cauldron:{rd:1,r:.50,h:.76,legs:.84,up:.28,run:[.70,.95],eye:[.42,.465,.14,1],fam:'x_wood',v:1.7,move:'stew',cd:20,cost:300,snd:'metal'},
  beehive:{rd:1,r:.46,h:1.14,legs:.84,up:.28,run:[.60,.98],eye:[.74,.375,.13,1],fam:'x_straw',v:1.8,move:'bees',cd:18,cost:340,snd:'soft'},
  dummy:{rd:1,r:.44,h:1.74,legs:.92,up:.30,run:[.40,.98],eye:[1.52,.15,.075,.75],fam:'x_straw',v:1.8,move:'spin',cd:12,cost:360,snd:'soft'},
  topball:{rd:1,r:.44,h:1.46,legs:.70,up:.24,run:[.66,.95],eye:[1.05,.43,.13,1],fam:'x_leaf',v:1.8,move:'puff',cd:14,cost:320,snd:'soft'},
  topcone:{rd:1,r:.42,h:1.78,legs:.70,up:.24,run:[.50,.95],eye:[.86,.31,.12,.95],fam:'x_leaf',v:1.8,move:'throw',cd:11,cost:320,snd:'soft'},
  sheep:{r:.46,h:.92,legs:.60,up:.10,run:[.98,1.1],eye:[.755,.60,.075,.6],fam:'x_snow',v:2.1,move:'flock',cd:16,cost:420,alive:1,snd:'sheep'},
  scarecrow:{r:.42,h:2.04,legs:.95,up:.28,run:[.30,.98],eye:[1.60,.19,.078,.75],fam:'x_straw',v:1.8,move:'boo',cd:18,cost:460,snd:'soft'},
  statue:{r:.46,h:1.70,legs:.95,up:.26,run:[.36,.95],eye:[1.27,.36,.085,.75],fam:'x_stone',v:1.5,move:'tough',cd:14,cost:480,snd:'stone'},
  snowman:{rd:0,r:.47,h:1.80,legs:.90,up:.24,run:[.34,.95],eye:[1.44,.235,.085,.7],fam:'x_snow',v:1.8,move:'snow',cd:9,cost:440,snd:'soft'},
  gift:{rd:2,side:.40,r:.52,h:.95,legs:.88,up:.29,run:[.62,.92],eye:[.44,.40,.15,1],fam:'x_wood',v:1.8,move:'glove',cd:12,cost:520,snd:'wood'},
  chest:{rd:2,side:.45,r:.52,h:.72,legs:.86,up:.28,run:[.76,.95],eye:[.62,.29,.15,.9],fam:'x_wood',v:1.7,move:'coins',cd:18,cost:640,snd:'wood'},
  cake:{rd:1,r:.52,h:1.08,legs:.88,up:.29,run:[.60,.95],eye:[.60,.345,.13,.95],fam:'x_snow',v:1.8,move:'stew',cd:18,cost:700,snd:'soft'},
  armour:{r:.42,h:2.0,legs:.95,up:.10,run:[.12,.98],eye:[1.555,.26,.07,.62],fam:'x_stone',v:2.1,move:'pass',cd:22,cost:900,snd:'metal'},
  privy:{rd:2,side:.60,r:.74,h:2.3,legs:1.0,up:.30,run:[.45,.95],eye:[1.62,.62,.12,1],fam:'x_wood',v:1.5,move:'tough',cd:14,cost:1200,snd:'wood'}};
export const ORDER=Object.keys(KINDS);
export const BODY=.42,HEARTS=3;
export const WALK=1.7,WADDLE=3.7,RUN=5.5;
// the men who search
export const MEN={
  spear:{kind:1,scale:1,v:1.75,quick:2.7,run:4.95,reach:2.1,wind:.52},
  sword:{kind:0,scale:1,v:1.7,quick:2.6,run:5.05,reach:1.75,wind:.42},
  captain:{kind:2,scale:1.14,v:1.55,quick:2.4,run:4.7,reach:1.7,wind:.40}};
export const RIVALS=['Pip','Otto','Berta','Cosmo','Dudu','Zelda','Momo','Hugo','Lale','Bruno'];
