import props from './props.mjs';import {dragon} from './dragon.mjs';import {pack} from './bake.mjs';
import fs from 'fs';let d;if(process.env.ONLY&&!/dragon/.test(process.env.ONLY)&&fs.existsSync('cache/dragon.json'))d=JSON.parse(fs.readFileSync('cache/dragon.json'));else{d={dragon:dragon(),dragon_l:dragon({body:1700,wing:340,n:110})};fs.writeFileSync('cache/dragon.json',JSON.stringify(d))}
pack({...d,...props},process.argv[2]||'view/m.bin');
