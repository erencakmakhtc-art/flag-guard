// A simple player for checks and for the pictures: walks the dot from group to group, waits for towers, then goes for the fish.
export function makeBot(g){
  const C=g.C,wp=[];const seen={};
  for(const s of C.strays){if(s.y>.5&&!C.gates.some(q=>q.z<-s.z+9&&Math.abs(-s.z+q.z)<9))continue;(seen[s.g]=seen[s.g]||{x:0,z:0,n:0,y:s.y});const q=seen[s.g];q.x+=s.x;q.z+=s.z;q.n++}
  for(const k in seen){const q=seen[k];wp.push({x:q.x/q.n,z:q.z/q.n,y:q.y})}
  for(const b of C.boxes)wp.push({x:b.x,z:b.z,y:0,box:b});for(const t of C.towers)wp.push({x:t.x,z:t.z+2.4,tower:t});
  wp.sort((a,b)=>b.z-a.z);let i=0,t=0;
  return D=>{t+=g.dt;const H=g.herd;D.wall=false;D.nx=D.nz=0;D.fish=false;
    if(i<wp.length){const w=wp[i];if(w.tower){const q=w.tower;D.x=q.x;D.z=q.z+2.06;D.wall=true;D.nz=1;D.y=6;if(q.st===2||t>26){i++;t=0;g.botlog&&g.botlog(['tower',q.need,q.n,t.toFixed(1)])}return}
      const k=Math.min(1,g.dt*5);D.x+=(w.x-D.x)*k;D.z+=(w.z-D.z)*k;const h=g.W.hRaw(D.x,D.z);D.y=h>-5?h:-.5;if(Math.hypot(H.cx-w.x,H.cz-w.z)<3.2||t>14){i++;t=0}return}
    const F=g.F;const k=Math.min(1,g.dt*4);D.x+=(F.x-D.x)*k;D.z+=(F.z-D.z)*k;if(Math.hypot(F.x-D.x,F.z-D.z)<1){D.x=F.x;D.z=F.z;D.y=F.y;D.fish=true}else{const h=g.W.hRaw(D.x,D.z);D.y=h>-5?h:-.5}
  };
}
// The same player, but through the mouse: it only moves a cursor on the screen, like a person does.
export function makeMouse(g){
  const b=makeBot(g),T={x:0,y:0,z:g.C.startZ,wall:false},v=g.cam.position.clone();
  return ()=>{b(T);v.set(T.x,T.fish?T.y+1.4:T.y,T.z).project(g.cam);const c=(a,m)=>Math.max(-m,Math.min(m,a));g.touch(c(v.x,.9),c(v.y,.86));};
}
