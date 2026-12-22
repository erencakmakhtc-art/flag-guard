// The fifteen flights. t: kind of flight, r: sky, goal: flock size for the second star.
export const STAGES=[
  {r:0,t:'tut',goal:8},
  {r:0,t:'waves',goal:9,w:[{gnash:3,whelp:2},{gnash:4,whelp:1},{gnash:5,whelp:2}]},
  {r:0,t:'boss',b:'ember',goal:5,whelp:4},
  {r:1,t:'waves',goal:10,w:[{spit:2,whelp:2},{spit:2,gnash:3},{spit:4,whelp:2}]},
  {r:1,t:'beacon',n:4,goal:9,mix:['spit','gnash'],max:4,whelp:3},
  {r:1,t:'boss',b:'frost',goal:6,whelp:4},
  {r:2,t:'waves',goal:11,w:[{charge:2,whelp:2},{charge:2,gnash:4},{charge:3,spit:2,whelp:2}]},
  {r:2,t:'comet',goal:8,mix:['gnash','charge'],max:3,whelp:4},
  {r:2,t:'boss',b:'storm',goal:7,whelp:5},
  {r:3,t:'nest',T:70,goal:11,mix:['gnash','thief','gnash','spit'],max:5,whelp:3},
  {r:3,t:'beacon',n:5,goal:10,mix:['stone','thief','gnash'],max:4,whelp:4},
  {r:3,t:'boss',b:'jade',goal:7,whelp:5},
  {r:4,t:'waves',goal:12,w:[{rival:1,whelp:4},{rival:1,gnash:4,whelp:2},{rival:2,charge:2,whelp:2}]},
  {r:4,t:'waves',goal:14,w:[{stone:2,gnash:4,whelp:3},{charge:3,spit:3,thief:1,whelp:2},{rival:1,stone:1,charge:2},{gnash:7,spit:2,whelp:2}]},
  {r:4,t:'boss',b:'nihil',goal:8,whelp:6}];
export const ELDERS=['ember','frost','storm','jade','nihil'];
export const SKINS=[{id:'alaz',st:0,c:['#8e1622','#e8a24a','#f08a2c','#ffb347']},{id:'zumrut',st:6,c:['#0f6a55','#d8e89a','#33c08a','#a8ffcf']},{id:'gece',st:13,c:['#232a5c','#7f8fd8','#5a4fd0','#9fb4ff']},{id:'inci',st:21,c:['#d9d4e6','#ffe9d0','#e58fb0','#ffd0ec']},{id:'yesim',st:30,c:['#1b1b22','#d8a93f','#e8b63c','#ffe28a']},{id:'gunes',st:40,c:['#d8791a','#fff1b0','#ffd23c','#fff3a8']}];
export const UPS={trail:5,heat:5,wing:5,heart:3};export const upCost=(k,l)=>Math.round((k==='heart'?90:45)*Math.pow(k==='heart'?2:1.65,l)/5)*5;
