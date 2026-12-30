// The realm: twelve lands on one island. Pure data plus the drawing of the campaign map on a plain canvas; the player's colour spreads over it with every battle won.
import {noise} from './terrain.js';import {drawEmblem} from './emblem.js';
// x,y in 0..100 by 0..76; n: neighbours; k: home, fort (a strong commander), capital (the last battle)
export const LANDS=[
  {f:0,x:15,y:60,n:[1,2,3],k:'home',sky:'morning',sky2:'sunset'},
  {f:0,x:31,y:66,n:[0,3,5],sky:'morning',sky2:'sunset'},
  {f:3,x:16,y:40,n:[0,3,4],sky:'day',sky2:'sunset'},
  {f:1,x:33,y:47,n:[0,1,2,4,5,6],sky:'sunset',sky2:'night'},
  {f:2,x:27,y:24,n:[2,3,6,7],sky:'snow',sky2:'snow',k:'fort'},
  {f:0,x:50,y:62,n:[1,3,6,8],sky:'day',sky2:'sunset'},
  {f:1,x:49,y:41,n:[3,4,5,7,8,9],sky:'storm',sky2:'storm'},
  {f:3,x:47,y:18,n:[4,6,9],sky:'snow',sky2:'snow'},
  {f:2,x:69,y:58,n:[5,6,9,10],sky:'sunset',sky2:'night',k:'fort'},
  {f:1,x:67,y:33,n:[6,7,8,10,11],sky:'night',sky2:'morning'},
  {f:0,x:86,y:46,n:[8,9,11],sky:'storm',sky2:'storm'},
  {f:2,x:85,y:21,n:[9,10],sky:'sunset',sky2:'night',k:'capital'}];
export const HOMELAND=0;
const W=600,H=456;let ID=null,EDGE=null,SEA=null,HGT=null;
function build(){if(ID)return;ID=new Int8Array(W*H).fill(-1);EDGE=new Uint8Array(W*H);SEA=new Float32Array(W*H);HGT=new Float32Array(W*H);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=i/6,y=j/6,wx=x+3.4*noise(x*.09,y*.09)+1.2*noise(x*.3+9,y*.3),wy=y+3.4*noise(x*.09+40,y*.09)+1.2*noise(x*.3,y*.3+7);let a=1e9,b=1e9,k=-1;LANDS.forEach((L,q)=>{const d=Math.hypot(wx-L.x,wy-L.y);if(d<a){b=a;a=d;k=q}else if(d<b)b=d});const o=j*W+i,land=15.2+2.2*noise(x*.16+3,y*.16)-a;SEA[o]=land;HGT[o]=noise(x*.12,y*.12)*.6+noise(x*.33,y*.33)*.35+noise(x*.8,y*.8)*.2;if(land>0){ID[o]=k;if(b-a<.55)EDGE[o]=1}}}
export function landAt(u,v){build();const i=Math.min(W-1,Math.max(0,u*W|0)),j=Math.min(H-1,Math.max(0,v*H|0));return ID[j*W+i]}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
let base=null;
// own: lands held; open: lands that can be attacked; pick: the chosen one; grow: {i,k} a land being taken, k from 0 to 1; t: time for the pulse
export function drawRealm(cv,{own,open=[],pick=-1,grow=null,col='#2f6fe4',emb=0,foe=3,t=0,hover=-1}){build();if(cv.width!==W){cv.width=W;cv.height=H}const x=cv.getContext('2d'),A=hex(col),B=[186,52,40],im=x.createImageData(W,H),d=im.data,set=new Set(own),op=new Set(open),pu=.5+.5*Math.sin(t*3.6);
  let gx=0,gy=0,gR=0;if(grow){const L=LANDS[grow.i],from=L.n.filter(j=>set.has(j)&&j!==grow.i),F=LANDS[from[0]??L.n[0]];gx=(F.x+L.x)/2*6;gy=(F.y+L.y)/2*6;gR=grow.k*200}
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const o=j*W+i,q=o*4,s=SEA[o];if(s<=0){/* sea: rings along the coast */const r=Math.max(0,1+s/7),w=(Math.abs(((-s*1.15)%2.6)-1.3)<.16&&s>-6?.13:0);d[q]=58+r*46+w*150;d[q+1]=92+r*52+w*140;d[q+2]=104+r*38+w*110;const m=Math.min(i,W-1-i,j,H-1-j);d[q+3]=Math.min(255,m*9,s<-7?Math.max(0,255+(s+7)*46):255);continue}
    const k=ID[o];let mine=set.has(k);if(grow&&grow.i===k)mine=Math.hypot(i-gx,j-gy)+HGT[o]*26<gR;const h=HGT[o]-(HGT[Math.max(0,o-W-1)]),sh=1+Math.max(-.22,Math.min(.22,h*1.6))+HGT[o]*.10;let c=mine?A:B,pa=mine?.60:.50,r=222,g=200,b=156;if(op.has(k)){const u=(k===pick?.26+.16*pu:k===hover?.22:.10);r+=(255-r)*u*2;g+=(238-g)*u*2;b+=(190-b)*u*2;pa=k===pick?.34:.42}
    r=r*(1-pa)+c[0]*pa;g=g*(1-pa)+c[1]*pa;b=b*(1-pa)+c[2]*pa;r*=sh;g*=sh;b*=sh;if(grow&&grow.i===k&&Math.abs(Math.hypot(i-gx,j-gy)+HGT[o]*26-gR)<5){r=255;g=226;b=150}if(EDGE[o]){r=r*.42+20;g=g*.42+14;b=b*.42+8}if(s<.62){r=r*.35+28;g=g*.35+20;b=b*.35+12}d[q]=r;d[q+1]=g;d[q+2]=b;d[q+3]=255}
  x.putImageData(im,0,0);
  // marks: hills, woods, and what stands in each land
  x.lineJoin=x.lineCap='round';LANDS.forEach((L,k)=>{const X=L.x*6,Y=L.y*6,mine=set.has(k)&&!(grow&&grow.i===k&&grow.k<.6),ink='#2a1a0e';const ridge=(a,b,s)=>{x.fillStyle=L.sky==='snow'?'#eef0ee':'#8d7a58';x.strokeStyle=ink;x.lineWidth=2;x.beginPath();x.moveTo(a-11*s,b);x.lineTo(a,b-15*s);x.lineTo(a+11*s,b);x.fill();x.stroke();x.beginPath();x.moveTo(a,b-15*s);x.lineTo(a+2*s,b-6*s);x.stroke()},tree=(a,b)=>{x.fillStyle='#4e6b36';x.strokeStyle=ink;x.lineWidth=1.6;x.beginPath();x.arc(a,b,5,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(a,b+5);x.lineTo(a,b+9);x.stroke()};
    if(L.sky==='snow'||L.sky==='night'||L.k==='fort'){ridge(X-34,Y+4,1);ridge(X-22,Y+9,.8)}else{tree(X-32,Y+2);tree(X-23,Y+7);tree(X-35,Y+13)}
    const kc=mine?col:'#a82c20',s=L.k==='capital'||L.k==='home'?1.35:L.k==='fort'?1.12:.78;x.save();x.translate(X+4,Y+6);x.scale(s,s);x.fillStyle='#d9ccb0';x.strokeStyle=ink;x.lineWidth=2.4;x.beginPath();if(L.k){x.moveTo(-17,10);x.lineTo(-17,-10);for(const[a,b]of[[-13,-10],[-13,-6],[-9,-6],[-9,-10],[-5,-10],[-5,-4],[5,-4],[5,-10],[9,-10],[9,-6],[13,-6],[13,-10],[17,-10],[17,10]])x.lineTo(a,b)}else{x.moveTo(-9,10);x.lineTo(-9,-7);x.lineTo(-5,-7);x.lineTo(-5,-3);x.lineTo(-2,-3);x.lineTo(-2,-7);x.lineTo(2,-7);x.lineTo(2,-3);x.lineTo(5,-3);x.lineTo(5,-7);x.lineTo(9,-7);x.lineTo(9,10)}x.closePath();x.fill();x.stroke();x.fillStyle=ink;x.beginPath();x.moveTo(-3.500,10);x.lineTo(-3.500,4);x.arc(0,4,3.500,Math.PI,0);x.lineTo(3.500,10);x.fill();
    // flag
    const T0=L.k?-4:-7;x.strokeStyle=ink;x.lineWidth=2;x.beginPath();x.moveTo(0,T0);x.lineTo(0,T0-20);x.stroke();x.fillStyle=kc;x.beginPath();x.moveTo(0,T0-20);x.quadraticCurveTo(7,T0-23,15,T0-19);x.lineTo(12,T0-14);x.lineTo(15,T0-9);x.quadraticCurveTo(7,T0-12,0,T0-9);x.closePath();x.fill();x.stroke();if(L.k==='fort'||L.k==='capital'){x.fillStyle='#ffcf57';x.strokeStyle=ink;x.lineWidth=1.8;const cy=-34+T0+4;x.beginPath();x.moveTo(-9,cy+6);x.lineTo(-10,cy-4);x.lineTo(-5,cy);x.lineTo(0,cy-7);x.lineTo(5,cy);x.lineTo(10,cy-4);x.lineTo(9,cy+6);x.closePath();x.fill();x.stroke()}x.restore();
    if(op.has(k)&&!grow){const R=k===pick?30+2.500*pu:25;x.strokeStyle=k===pick?'#fff3c4':'#fff3c499';x.lineWidth=k===pick?4:2.500;x.setLineDash([7,6]);x.lineDashOffset=-t*14;x.beginPath();x.arc(X+3,Y+1,R*(L.k?1.25:1),0,7);x.stroke();x.setLineDash([])}})}
