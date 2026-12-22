// Five skies of five planets. Numbers are the whole balance of the game.
export const M={AIR:0,SOIL:1,ROCK:2,DENSE:3,ICE:4,JELLY:5,METAL:6,LAVA:7};
export const HARD=[0,1,2.1,4,.62,.9,8.5,.8];
const h=s=>{const n=parseInt(s.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]};
// col: [base, light, dark]; mot: what is drawn inside that layer
export const WORLDS=[
 {id:'meadow',sky:{a:h('#141a52'),b:h('#2c6f9e'),d:h('#6a4fc4')},deep:h('#23103a'),glow:h('#ffb545'),lamp:h('#fff0c8'),halo:h('#8ff0c0'),ui:'#5fd068',shell:h('#ffe9a8'),worm:h('#ffb36b'),
  fringe:['#6fd943','#a6f25e','#3a9e35'],decos:['tree','tree','flower','flower','shroom','house'],
  lay:{top:{m:1,c:['#c9793f','#e39a56','#9a5530'],mot:['strata','stones','roots']},mid:{m:1,c:['#a3533a','#c06c48','#7a3830'],mot:['strata','stones','bones']},rock:{m:2,c:['#7a5a86','#9a78a4','#55406a'],mot:['cracks','stones']},dense:{m:3,c:['#4c3f78','#665a9a','#332a58'],mot:['cracks','crystals']}}},
 {id:'frost',sky:{a:h('#0c1440'),b:h('#1e5f8f'),d:h('#37c2c9')},deep:h('#101a4a'),glow:h('#7fe9ff'),lamp:h('#e8fbff'),halo:h('#9fe4ff'),ui:'#4fc3f7',shell:h('#c8f6ff'),worm:h('#8fd8ff'),
  fringe:['#ffffff','#ffffff','#9ad2f2'],decos:['pine','pine','icicle','snowman','icicle'],
  lay:{top:{m:1,c:['#8fc0e6','#c4e4f8','#5f95c6'],mot:['strata','flakes']},mid:{m:4,c:['#5db8ec','#92dbfa','#3a86c8'],mot:['ice','bubbles']},rock:{m:2,c:['#5a6fae','#7d93cc','#3e4c86'],mot:['cracks','stones','bones']},dense:{m:3,c:['#3a3f86','#555cae','#262a60'],mot:['cracks','crystals']}}},
 {id:'sugar',sky:{a:h('#3a1258'),b:h('#a03a8c'),d:h('#ff7ab8')},deep:h('#3d0f45'),glow:h('#ff9fe0'),lamp:h('#fff0fa'),halo:h('#ffb3e6'),ui:'#ff7ac0',shell:h('#ffd6f2'),worm:h('#ff9ad0'),
  fringe:['#ff9ed0','#ffd0e8','#e0559c'],decos:['cane','lolly','cupcake','lolly'],
  lay:{top:{m:1,c:['#e8b06a','#f8cf8e','#b87c46'],mot:['waffle','sprinkles']},mid:{m:5,c:['#5fd6c8','#98f2e4','#2f9fa8'],mot:['bubbles','bubbles']},rock:{m:2,c:['#8a4b34','#ad6848','#5f2f26'],mot:['waffle','stones']},dense:{m:3,c:['#6d3f9e','#9160c4','#472770'],mot:['crystals','sprinkles']}}},
 {id:'ember',sky:{a:h('#1d0a22'),b:h('#7a2430'),d:h('#ff7a36')},deep:h('#1c0716'),glow:h('#ff7a2e'),lamp:h('#ffe2b8'),halo:h('#ff9a5c'),ui:'#ff7043',shell:h('#ffc9a0'),worm:h('#ff7a5a'),
  fringe:['#ff8a3c','#ffd07a','#a83420'],decos:['vent','spike','dead','spike'],
  lay:{top:{m:1,c:['#6b4658','#8a6072','#482c40'],mot:['strata','embers','stones']},mid:{m:1,c:['#8a3a38','#b0554a','#5c2430'],mot:['cracks','embers']},rock:{m:2,c:['#4f3a68','#6d5488','#342446'],mot:['basalt','bones']},dense:{m:3,c:['#372a4e','#4f3f6c','#211735'],mot:['basalt','crystals']}}},
 {id:'gear',sky:{a:h('#07121f'),b:h('#14504f'),d:h('#4a49c8')},deep:h('#081420'),glow:h('#7dffcf'),lamp:h('#e6fff6'),halo:h('#74f2d0'),ui:'#26c6a4',shell:h('#c9ffe9'),worm:h('#b8c6e0'),
  fringe:['#2fd9b0','#a6ffe6','#157a74'],decos:['pipe','lamp','dish','lamp','pipe'],
  lay:{top:{m:1,c:['#7486b8','#9fb2e2','#4a5a8a'],mot:['panels','wires']},mid:{m:2,c:['#2f7c86','#4fabb2','#1c545e'],mot:['wires','panels']},rock:{m:2,c:['#a0644a','#cc8a66','#6c3e2e'],mot:['panels','stones']},dense:{m:3,c:['#4a3f8c','#6c5fbc','#2e2660'],mot:['wires','crystals']}}}];
// R radius, hp of the core shell, val total gem value, l: [layer, outer edge as share of R], T: seconds for the speed medal
// b batteries, c capsules, cv caves, rk rock lumps, lv lava lakes, mt metal plates, bo bombs, mi mines in orbit, ast orbiting rocks, tu turrets, w worms, sh shields, spit, mv moving core
const p=(R,hp,val,T,l,x={})=>({R,hp,val,T,l,b:3,c:1,cv:0,rk:0,lv:0,mt:0,bo:0,mi:0,ast:0,tu:0,w:0,sh:0,spit:0,mv:0,...x});
export const LEVELS=[
 [p(410,11,60,45,[['top',1],['mid',.68]],{b:3,c:0}),p(480,20,80,55,[['top',1],['mid',.72]],{b:3,cv:3,rk:2,c:1}),p(560,30,105,60,[['top',1],['mid',.76],['rock',.42]],{b:3,bo:4,cv:2,rk:3}),p(640,44,130,65,[['top',1],['mid',.78],['rock',.48]],{b:3,ast:3,cv:3,rk:4,bo:3}),p(740,66,190,80,[['top',1],['mid',.8],['rock',.55]],{w:1,cv:3,rk:4,bo:3,b:4,c:2,boss:1})],
 [p(580,66,170,70,[['top',1],['mid',.86],['rock',.4]],{cv:2,rk:3,bo:2,b:3}),p(640,80,200,75,[['top',1],['mid',.85],['rock',.5]],{mi:3,cv:3,rk:4,b:3}),p(700,98,230,80,[['top',1],['mid',.88],['rock',.6],['dense',.32]],{ast:4,bo:4,cv:3,b:3}),p(760,115,255,85,[['top',1],['mid',.86],['rock',.58],['dense',.34]],{w:1,mi:3,cv:4,rk:4,b:4,c:2}),p(860,145,340,100,[['top',1],['mid',.85],['rock',.6],['dense',.36]],{sh:3,mi:4,bo:4,cv:4,b:5,c:2,boss:1})],
 [p(660,145,290,80,[['top',1],['mid',.82],['rock',.38]],{cv:2,rk:3,bo:3,b:4}),p(720,165,320,85,[['top',1],['mid',.84],['rock',.5]],{tu:3,cv:3,b:4,rk:3}),p(790,190,360,90,[['top',1],['mid',.8],['rock',.6],['dense',.3]],{mv:1,bo:5,cv:3,b:4}),p(840,215,400,95,[['top',1],['mid',.85],['rock',.6],['dense',.36]],{w:2,mi:4,tu:2,cv:4,b:4,c:2}),p(940,260,520,115,[['top',1],['mid',.84],['rock',.58],['dense',.34]],{mv:1,sh:3,tu:3,bo:5,cv:4,b:5,c:3,boss:1})],
 [p(740,260,440,90,[['top',1],['mid',.8],['rock',.5]],{lv:4,bo:4,cv:2,b:4}),p(800,290,490,95,[['top',1],['mid',.8],['rock',.55],['dense',.3]],{lv:5,tu:3,ast:4,cv:3,b:4}),p(870,325,540,100,[['top',1],['mid',.82],['rock',.6],['dense',.36]],{lv:6,w:2,bo:6,cv:3,b:5}),p(920,360,600,105,[['top',1],['mid',.82],['rock',.62],['dense',.4]],{lv:6,spit:1,mi:5,cv:4,b:5,c:2}),p(1030,430,780,130,[['top',1],['mid',.84],['rock',.62],['dense',.4]],{lv:7,spit:1,sh:3,w:1,tu:3,bo:6,cv:4,b:6,c:3,boss:1})],
 [p(820,410,690,100,[['top',1],['mid',.8],['rock',.55]],{mt:4,tu:4,cv:3,b:5}),p(890,455,760,105,[['top',1],['mid',.82],['rock',.58],['dense',.34]],{mt:6,mi:6,bo:5,cv:3,b:5}),p(960,505,850,110,[['top',1],['mid',.82],['rock',.6],['dense',.38]],{mt:6,sh:4,tu:4,lv:3,cv:4,b:5,c:2}),p(1030,560,960,120,[['top',1],['mid',.84],['rock',.62],['dense',.42]],{mt:7,w:2,mv:1,mi:6,bo:6,cv:4,b:6,c:3}),p(1180,640,1400,160,[['top',1],['mid',.84],['rock',.64],['dense',.42]],{mt:8,sh:4,spit:2,mv:1,w:2,tu:5,mi:6,lv:4,bo:8,cv:6,b:8,c:4,boss:1,final:1})]];
export const NAMES=[['Mossa','Pebblo','Twigget','Rumbleroot','Old Mossback'],['Frostle','Icella','Slushport','Glimmerfloe','The Big Chill'],['Gummo','Wobbla','Fizzwick','Caramoon','Queen Jellis'],['Cindra','Smolder','Ashby','Magmora','The Furnace'],['Rivetta','Boltane','Circuita','Oilby','The Hush']];
// where each star sits in its constellation on the map (0..1)
export const SKYMAP=[[[.14,.66],[.32,.34],[.5,.6],[.68,.28],[.86,.56]],[[.13,.4],[.31,.64],[.5,.36],[.69,.64],[.87,.36]],[[.14,.3],[.3,.62],[.5,.7],[.7,.62],[.86,.3]],[[.13,.62],[.33,.7],[.48,.4],[.66,.3],[.87,.56]],[[.13,.32],[.31,.6],[.5,.28],[.69,.6],[.87,.36]]];
export const LINKS=[[[0,1],[1,2],[2,3],[3,4]],[[0,1],[1,2],[2,3],[3,4],[1,3]],[[0,1],[1,2],[2,3],[3,4],[0,4]],[[0,1],[1,2],[2,3],[3,4],[2,4]],[[0,1],[1,2],[2,3],[3,4],[1,3],[0,1]]];
// endless mode: planet n of a run
export function deep(n,rnd){const w=(n+(rnd()*2|0))%5,t=Math.min(n,30),R=430+Math.min(t*26,560)+rnd()*60,k=['top','mid','rock','dense'],l=[['top',1],['mid',.84]];if(n>1)l.push(['rock',.56]);if(n>4)l.push(['dense',.34]);const r=(a,m)=>Math.round(Math.min(m,Math.max(0,(n-a)*.6+rnd()*1.6)));
  return{w,...p(R,16*Math.pow(1.25,Math.min(n,14))*(1+Math.max(0,n-14)*.12),70+n*46,60,l,{b:3+Math.min(6,n/2|0),c:1+(rnd()<.5?1:0),cv:2+(rnd()*3|0),rk:3,bo:r(1,6),mi:r(2,6),ast:r(1,4),tu:r(3,5),w:n>3&&rnd()<.45?1:0,lv:w===3||rnd()<.2?r(2,6):0,mt:w===4?r(3,6):0,sh:n>5&&rnd()<.4?3:0,mv:n>6&&rnd()<.3?1:0,spit:n>8&&rnd()<.35?1:0})}}
export const UPS=[ // id, base price, growth, top level, picture
 {id:'drill',p:18,g:1.62,max:14,i:'drill2'},{id:'ram',p:22,g:1.62,max:14,i:'star_sleep'},{id:'tank',p:15,g:1.58,max:14,i:'bat'},{id:'turbo',p:28,g:1.72,max:10,i:'cap_turbo'},{id:'magnet',p:20,g:1.75,max:9,i:'cap_magnet'},{id:'hull',p:30,g:1.8,max:9,i:'shield'},{id:'luck',p:40,g:1.85,max:9,i:'gem4'}];
export const price=(u,l)=>Math.round(u.p*Math.pow(u.g,l)/5+.4)*5||5;
