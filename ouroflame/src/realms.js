import {hex} from './lib.js';
const H=o=>{for(const k in o)if(typeof o[k]==='string'&&o[k][0]==='#')o[k]=hex(o[k]);return o};
// light and colour of the five skies
export const REALMS=[
  H({id:'dawn',sun:[-.55,.62,-.56],sunC:'#ffd9a0',amb:'#7a5f8c',bounce:'#e58a6a',cHi:'#e89a7c',cMid:'#b45f84',cLo:'#6a4186',cDeep:'#3d2a68',fog:'#c97a83',skyT:'#3b2f78',skyM:'#d9758a',skyB:'#ffc890',rock:'#8a5a5c',rock2:'#5a3a52',top:'#c9583a',top2:'#e88b3c',tree:'#e2502c',tree2:'#ffb13d',prop:'maple',star:.25}),
  H({id:'frost',sun:[.5,.6,-.62],sunC:'#d3e8f8',amb:'#4f6fae',bounce:'#7fb8e8',cHi:'#86b2d8',cMid:'#5280ba',cLo:'#35589c',cDeep:'#1f3474',fog:'#7aa9d6',skyT:'#101f58',skyM:'#3f7cc0',skyB:'#bfe9f5',rock:'#56709c',rock2:'#33487a',top:'#eaf6ff',top2:'#c4e2f7',tree:'#2f6f8a',tree2:'#e6f6ff',prop:'ice',star:.7,aur:1}),
  H({id:'storm',sun:[-.35,.7,.5],sunC:'#e6d6ff',amb:'#43447e',bounce:'#5a5fae',cHi:'#7f80bd',cMid:'#50508f',cLo:'#33336b',cDeep:'#1c1c46',fog:'#56579a',skyT:'#0f1038',skyM:'#43417f',skyB:'#a58fd0',rock:'#4a4a70',rock2:'#2c2c50',top:'#5f7a72',top2:'#7f9a80',tree:'#ffd75e',tree2:'#8ff0ff',prop:'rod',star:.1,bolt:1}),
  H({id:'jade',sun:[.6,.62,.3],sunC:'#fff2b8',amb:'#3c7a72',bounce:'#6cc49a',cHi:'#a4d3a0',cMid:'#4f9d8a',cLo:'#266f76',cDeep:'#134358',fog:'#6fb8a0',skyT:'#0f4560',skyM:'#4aa79a',skyB:'#f0f2b0',rock:'#5a6f5c',rock2:'#35504e',top:'#5fae4a',top2:'#a6d04f',tree:'#2f8f4e',tree2:'#d8e65c',prop:'jungle',star:0}),
  H({id:'black',sun:[.3,.6,-.74],sunC:'#ff9a6a',amb:'#4a2c55',bounce:'#c8402e',cHi:'#a8443c',cMid:'#6a2a42',cLo:'#371a3a',cDeep:'#170d24',fog:'#5a2438',skyT:'#07050f',skyM:'#3a1230',skyB:'#c23a28',rock:'#2c2533',rock2:'#17131f',top:'#3a2a35',top2:'#5a3036',tree:'#ff5a26',tree2:'#ffb347',prop:'lava',star:.9,ecl:1})];
