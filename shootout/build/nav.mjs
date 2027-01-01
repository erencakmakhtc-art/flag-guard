// node nav.mjs : bakes the walking grid alone to ../data/nav.z, for when something was moved but no model changed
import fs from 'fs';import zlib from 'zlib';import * as W from '../src/terrain.js';import * as P from '../src/phys.js';import * as V from '../src/nav.js';
W.populate();W.buildTerrain();P.build();V.bake();const b=zlib.deflateRawSync(Buffer.from(V.pack()),{level:9,memLevel:9});fs.writeFileSync(new URL('../data/nav.z',import.meta.url),b);console.log('nav.z',b.length);
