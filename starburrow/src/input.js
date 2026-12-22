// One idea for every device: point where to go, hold to go faster.
export const inp={mode:'mouse',mx:0,my:0,down:false,keys:{},stick:null,boostTouch:null,seen:false,touch:false};
const DIR={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
export let onKey=()=>{};export const setOnKey=f=>onKey=f;
export function initInput(cv,boostEl,live){
  addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)&&!/INPUT|SELECT/.test(e.target.tagName))e.preventDefault();if(e.repeat)return;inp.keys[e.code]=true;if(DIR[e.code]){inp.mode='keys';inp.seen=true}onKey(e.code,e)});
  addEventListener('keyup',e=>{inp.keys[e.code]=false});addEventListener('blur',()=>{inp.keys={};inp.down=false;inp.stick=null;inp.boostTouch=null});addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('wheel',e=>{if(!e.target.closest?.('.scroll'))e.preventDefault()},{passive:false});
  addEventListener('pointermove',e=>{if(e.pointerType==='touch'){const s=inp.stick;if(s&&s.id===e.pointerId){s.x=e.clientX;s.y=e.clientY;const dx=s.x-s.ox,dy=s.y-s.oy,d=Math.hypot(dx,dy),m=64;if(d>m){s.ox=s.x-dx/d*m;s.oy=s.y-dy/d*m}if(d>9){s.on=true;inp.seen=true}}return}if(Math.abs(e.clientX-inp.mx)+Math.abs(e.clientY-inp.my)>2){inp.mode='mouse';inp.seen=true}inp.mx=e.clientX;inp.my=e.clientY});
  cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){inp.touch=true;inp.mode='touch';if(!live())return;if(!inp.stick)inp.stick={id:e.pointerId,ox:e.clientX,oy:e.clientY,x:e.clientX,y:e.clientY,on:false};else inp.boostTouch=e.pointerId;return}if(e.button===0){inp.down=true;inp.mode='mouse';inp.mx=e.clientX;inp.my=e.clientY;inp.seen=true}});
  boostEl.addEventListener('pointerdown',e=>{e.preventDefault();inp.touch=e.pointerType==='touch'||inp.touch;inp.boostTouch=e.pointerId;boostEl.classList.add('on')});
  const up=e=>{if(inp.stick?.id===e.pointerId)inp.stick=null;if(inp.boostTouch===e.pointerId){inp.boostTouch=null;boostEl.classList.remove('on')}if(e.pointerType!=='touch'&&e.button===0)inp.down=false};addEventListener('pointerup',up);addEventListener('pointercancel',up);
  document.addEventListener('touchmove',e=>{if(!e.target.closest?.('.scroll'))e.preventDefault()},{passive:false})}
// wanted heading in radians, or null to keep going straight; sx,sy = ship on screen
export function wish(sx,sy){if(inp.bot)return inp.bot.a;if(inp.mode==='keys'){let x=0,y=0;for(const k in DIR)if(inp.keys[k]){x+=DIR[k][0];y+=DIR[k][1]}return x||y?Math.atan2(y,x):null}
  if(inp.mode==='touch'){const s=inp.stick;return s?.on?Math.atan2(s.y-s.oy,s.x-s.ox):null}if(!inp.seen)return null;const dx=inp.mx-sx,dy=inp.my-sy;return Math.hypot(dx,dy)<16?null:Math.atan2(dy,dx)}
export const boosting=()=>inp.bot?inp.bot.b:!!(inp.down||inp.boostTouch!=null||inp.keys.Space||inp.keys.ShiftLeft||inp.keys.ShiftRight);
