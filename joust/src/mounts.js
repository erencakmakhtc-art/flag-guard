// The mounts he can win, in the order of the road. The rooster is his from the start; the three of the field come with the first load, the others with a second one.
export const MOUNT=['chicken','boar','ostrich','trex','frog','goat','snail','horse'];
export const LATER=['ostrich','frog','goat','snail','horse'];
// how his own ones differ from what the rivals ride. plow: nobody stops it in a gallop; stomp: metres round him when it comes down; long: a leap as wide as a street; air2: once more in the air; slime: what it leaves behind
export const MINE={
  boar:{v:13.8,cv:11.0,fv:6.8,acc:13,turn:2.55,mass:1.6,hop:7.2,cd:6,plow:1},
  ostrich:{v:15.6,cv:12.1,fv:7.4,acc:12.5,turn:2.65,mass:.95,hop:8.2,cd:5.5,long:1.22},
  trex:{v:13.2,cv:10.6,fv:6.4,acc:10.5,turn:2.35,mass:2.2,hop:6.8,cd:5,stomp:4.8},
  frog:{v:13.2,cv:10.6,fv:7.2,acc:14,turn:3.0,mass:1.1,hop:11.8,cd:4.6,stomp:2.8,long:1.12},
  goat:{v:14.0,cv:11.0,fv:7.2,acc:13,turn:2.85,mass:1.25,hop:8.6,cd:4.2,air2:1},
  snail:{v:13.2,cv:11.0,fv:6.6,acc:12,turn:2.6,mass:2.0,hop:6.0,cd:7.5,slime:1},
  horse:{v:15.0,cv:11.7,fv:7.6,acc:13,turn:2.8,mass:1.5,hop:8.8,cd:6.5}};
// what the bars on his card say: speed, strength, leap, out of five
export const BARS={chicken:[3,2,5],boar:[3,5,2],ostrich:[5,2,4],trex:[2,5,2],frog:[3,2,5],goat:[4,4,4],snail:[3,4,1],horse:[5,4,4]};
// what its other colours cost; the first is the one it comes in
export const MPRICE=[0,300,600,1000];
