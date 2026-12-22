// Keyboard, mouse, touch and gamepad folded into one state.
export const In={mx:0,my:0,up:false,down:false,fire:false,lx:0,ly:0,tapUp:false,touch:false,pad:false,any:0,keys:new Set(),look:0,pause:null,onmap:null,locked:false,enabled:false,sens:1,inv:1};
const K=In.keys;let tch={fire:false,up:false,down:false},jx=0,jy=0;
const press=()=>{In.any=performance.now()};
export function initInput(cv,hud){
 const isT=matchMedia('(pointer:coarse)').matches||('ontouchstart'in window&&navigator.maxTouchPoints>0&&!matchMedia('(pointer:fine)').matches);In.touch=isT;document.body.classList.toggle('touch',isT);
 addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey&&e.code!=='ControlLeft')return;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code))e.preventDefault();if(e.repeat)return;K.add(e.code);press();if(!In.enabled)return;if(e.code==='Space')In.tapUp=true;if(e.code==='KeyM'||e.code==='Tab')In.onmap?.();if(e.code==='Escape'||e.code==='KeyP')In.pause?.()});
 addEventListener('keyup',e=>K.delete(e.code));addEventListener('blur',()=>{K.clear();In.mfire=false;tch={};jx=jy=0});
 // mouse
 let drag=false;cv.addEventListener('mousedown',e=>{if(In.touch)return;press();if(!In.enabled)return;if(!In.locked){try{const p=cv.requestPointerLock?.();p?.catch?.(()=>{})}catch(_){}drag=true;if(In.wasLocked)return}if(e.button===0&&In.locked)In.mfire=true;if(e.button===2)In.mdown=true});
 addEventListener('mouseup',e=>{drag=false;if(e.button===0)In.mfire=false;if(e.button===2)In.mdown=false});cv.addEventListener('contextmenu',e=>e.preventDefault());
 addEventListener('mousemove',e=>{if(In.touch)return;if(In.locked||drag){In.lx+=e.movementX*.0024*In.sens;In.ly+=e.movementY*.0022*In.sens;In.look=performance.now()}});
 document.addEventListener('pointerlockchange',()=>{const l=document.pointerLockElement===cv;if(In.locked&&!l&&In.enabled)In.onunlock?.();In.locked=l;if(l)In.wasLocked=true;else In.mfire=In.mdown=false});
 // touch: left half is a floating stick, right half looks around, buttons on top
 const st=hud.querySelector('#stick'),kn=st.firstElementChild;let sid=null,sx=0,sy=0;const looks=new Map();
 const R=()=>Math.min(62,innerWidth*.09);
 cv.addEventListener('touchstart',e=>{e.preventDefault();press();if(!In.touch){In.touch=true;document.body.classList.add('touch')}if(!In.enabled)return;for(const t of e.changedTouches){if(t.clientX<innerWidth*.45&&sid===null){sid=t.identifier;sx=t.clientX;sy=t.clientY;st.style.cssText=`left:${sx}px;top:${sy}px;opacity:1`;kn.style.transform=''}else looks.set(t.identifier,[t.clientX,t.clientY])}},{passive:false});
 cv.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){if(t.identifier===sid){let x=t.clientX-sx,y=t.clientY-sy;const l=Math.hypot(x,y),r=R();if(l>r){sx+=(x/l)*(l-r);sy+=(y/l)*(l-r);st.style.left=sx+'px';st.style.top=sy+'px';x*=r/l;y*=r/l}kn.style.transform=`translate(${x}px,${y}px)`;jx=x/r;jy=y/r}else if(looks.has(t.identifier)){const p=looks.get(t.identifier);In.lx+=(t.clientX-p[0])*.0062*In.sens;In.ly+=(t.clientY-p[1])*.0052*In.sens;p[0]=t.clientX;p[1]=t.clientY;In.look=performance.now()}}},{passive:false});
 const te=e=>{for(const t of e.changedTouches){if(t.identifier===sid){sid=null;jx=jy=0;st.style.opacity=0}looks.delete(t.identifier)}};cv.addEventListener('touchend',te);cv.addEventListener('touchcancel',te);
 for(const b of hud.querySelectorAll('[data-b]')){const n=b.dataset.b;const on=e=>{e.preventDefault();e.stopPropagation();press();if(!tch[n]&&n==='up')In.tapUp=true;tch[n]=true;b.classList.add('on')},of=e=>{e.preventDefault();tch[n]=false;b.classList.remove('on')};b.addEventListener('touchstart',on,{passive:false});b.addEventListener('touchend',of);b.addEventListener('touchcancel',of)}
}
let pu=false,ps=false,pm=false;const dz=v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84;
export function poll(dt){let x=0,y=0;if(K.has('KeyW')||K.has('ArrowUp'))y-=1;if(K.has('KeyS')||K.has('ArrowDown'))y+=1;if(K.has('KeyA')||K.has('ArrowLeft'))x-=1;if(K.has('KeyD')||K.has('ArrowRight'))x+=1;x+=jx;y+=jy;
 let u=K.has('Space')||!!tch.up,d=K.has('ShiftLeft')||K.has('ShiftRight')||K.has('KeyC')||!!tch.down||!!In.mdown,f=K.has('KeyF')||K.has('KeyJ')||K.has('KeyE')||K.has('Enter')||!!tch.fire||!!In.mfire;
 const g=navigator.getGamepads?.()[0]||[...(navigator.getGamepads?.()||[])].find(Boolean);if(g){const ax=dz(g.axes[0]||0),ay=dz(g.axes[1]||0),rx=dz(g.axes[2]||0),ry=dz(g.axes[3]||0);x+=ax;y+=ay;if(rx||ry){In.lx+=rx*2.6*dt*In.sens;In.ly+=ry*1.9*dt*In.sens;In.look=performance.now()}const B=i=>g.buttons[i]?.pressed;if(ax||ay||B(0)||B(2)){In.pad=true;press()}if(B(0)&&!pu)In.tapUp=true;pu=B(0);u=u||B(0)||B(5);d=d||B(1)||B(6);f=f||B(2)||B(7);if(B(9)&&!ps)In.pause?.();ps=B(9);if(B(8)&&!pm)In.onmap?.();pm=B(8)}
 const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}if(!In.enabled){x=y=0;u=d=f=false;In.tapUp=false}In.mx=x;In.my=y;In.up=u;In.down=d;In.fire=f}
