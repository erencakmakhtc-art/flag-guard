(()=>{var Bf=0,Ch=1,kf=2;var Ca=1,Vf=2,Ar=3,zi=0,gn=1,Ke=2,Bs=0,Oi=1,ji=2,Rh=3,Ih=4,Gf=5;var ks=100,Hf=101,Wf=102,qf=103,Xf=104,Yf=200,Zf=201,$f=202,Jf=203,Ph=204,Lh=205,Kf=206,jf=207,Qf=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,Fo=0,zo=1,Oo=2,pr=3,Bo=4,ko=5,Vo=6,Go=7,Dh=0,ad=1,od=2,ii=0,Nh=1,Uh=2,Fh=3,zh=4,Oh=5,Bh=6,kh=7,vh="attached",ld="detached",Vh=300,Qi=301,vs=302,Ra=303,Ia=304,Ds=1e3,Di=1001,Ho=1002,He=1003,yl=1004;var Gh=1005;var Oe=1006,cd=1007;var Mi=1008;var Jn=1009,Hh=1010,Wh=1011,Er=1012,_l=1013,Kn=1014,wn=1015,On=1016,Ml=1017,bl=1018,Vs=1020,qh=35902,Xh=35899,Yh=1021,Zh=1022,si=1023,Ui=1026,Bi=1027,Cr=1028,Sl=1029,ys=1030,wl=1031;var Tl=1033,Pa=33776,La=33777,Da=33778,Na=33779,Al=35840,El=35841,Cl=35842,Rl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37488,Nl=37489,Ua=37490,Ul=37491,Fl=37808,zl=37809,Ol=37810,Bl=37811,kl=37812,Vl=37813,Gl=37814,Hl=37815,Wl=37816,ql=37817,Xl=37818,Yl=37819,Zl=37820,$l=37821,Jl=36492,Kl=36494,jl=36495,Ql=36283,tc=36284,Fa=36285,ec=36286;var Kr=2300,Wo=2301,No=2302,yh=2303,_h=2400,Mh=2401,bh=2402;var hd=3200;var $h=0,ud=1,ts="",Wn="srgb",Ns="srgb-linear",jr="linear",Ce="srgb";var Uo=7680;var fd=519,dd=512,pd=513,md=514,za=515,gd=516,xd=517,Jh=518,Kh=519,jh=35044,bi=35048;var Oa="300 es",ti=2e3,Qr=2001;function dm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var pm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pm.Float16Array=Float16Array);function mm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vd(){let s=ta("canvas");return s.style.display="block",s}var tf={},mr=null;function ea(...s){let t="THREE."+s.shift();mr?mr("log",t,...s):console.log(t,...s)}function yd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=yd(s);let t="THREE."+s.shift();if(mr)mr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=yd(s);let t="THREE."+s.shift();if(mr)mr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ni(...s){let t=s.join(" ");t in tf||(tf[t]=!0,kt(...s))}function _d(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Md={[Fo]:Fo,[Oo]:Vo,[Bo]:Bo,[pr]:ko,[zo]:zo,[Vo]:Oo,[Go]:Go,[ko]:pr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,qo=180/Math.PI;function es(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function gm(s,t){return(s%t+t)%t}function qc(s,t,e){return(1-e)*s+e*t}function nc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ic(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Sd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var su=class su{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};su.prototype.isVector2=!0;var st=su,Xe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],p=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(p!==v||l!==d||c!==f||u!==m){let h=l*d+c*f+u*m+p*v;h<0&&(d=-d,f=-f,m=-m,v=-v,h=-h);let g=1-o;if(h<.9995){let y=Math.acos(h),_=Math.sin(y);g=Math.sin(g*y)/_,o=Math.sin(o*y)/_,l=l*g+d*o,c=c*g+f*o,u=u*g+m*o,p=p*g+v*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+m*o,p=p*g+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=y,c*=y,u*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],p=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*p+l*f-c*d,t[e+1]=l*m+u*d+c*p-o*f,t[e+2]=c*m+u*f+o*d-l*p,t[e+3]=u*m-o*p-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),p=o(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*p+c*f*m,this._y=c*f*p-d*u*m,this._z=c*u*m+d*f*p,this._w=c*u*p-d*f*m;break;case"YXZ":this._x=d*u*p+c*f*m,this._y=c*f*p-d*u*m,this._z=c*u*m-d*f*p,this._w=c*u*p+d*f*m;break;case"ZXY":this._x=d*u*p-c*f*m,this._y=c*f*p+d*u*m,this._z=c*u*m+d*f*p,this._w=c*u*p-d*f*m;break;case"ZYX":this._x=d*u*p-c*f*m,this._y=c*f*p+d*u*m,this._z=c*u*m-d*f*p,this._w=c*u*p+d*f*m;break;case"YZX":this._x=d*u*p+c*f*m,this._y=c*f*p+d*u*m,this._z=c*u*m-d*f*p,this._w=c*u*p-d*f*m;break;case"XZY":this._x=d*u*p-c*f*m,this._y=c*f*p-d*u*m,this._z=c*u*m+d*f*p,this._w=c*u*p+d*f*m;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ru=class ru{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=i+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ru.prototype.isVector3=!0;var P=ru,Xc=new P,ef=new Xe,au=class au{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],d=n[2],f=n[5],m=n[8],v=i[0],h=i[3],g=i[6],y=i[1],_=i[4],b=i[7],S=i[2],M=i[5],x=i[8];return r[0]=a*v+o*y+l*S,r[3]=a*h+o*_+l*M,r[6]=a*g+o*b+l*x,r[1]=c*v+u*y+p*S,r[4]=c*h+u*_+p*M,r[7]=c*g+u*b+p*x,r[2]=d*v+f*y+m*S,r[5]=d*h+f*_+m*M,r[8]=d*g+f*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,d=o*l-u*r,f=c*r-a*l,m=e*p+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=p*v,t[1]=(i*c-u*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(u*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;var Zt=au,Yc=new Zt,nf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let s={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ts?jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ns]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),s}var xe=xm();function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qs,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qs===void 0&&(Qs=ta("canvas")),Qs.width=t.width,Qs.height=t.height;let i=Qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Zc(i[a].image)):r.push(Zc(i[a]))}else r=Zc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var ym=0,$c=new P,Un=class s extends Fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Di,i=Di,r=Oe,a=Mi,o=si,l=Jn,c=s.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=es(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Vh;Un.DEFAULT_ANISOTROPY=1;var ou=class ou{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],p=l[8],d=l[1],f=l[5],m=l[9],v=l[2],h=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-v)<.01&&Math.abs(m-h)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+v)<.1&&Math.abs(m+h)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(f+1)/2,S=(g+1)/2,M=(u+d)/4,x=(p+v)/4,w=(m+h)/4;return _>b&&_>S?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=M/n,r=x/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=M/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=w/r),this.set(n,i,r,e),this}let y=Math.sqrt((h-m)*(h-m)+(p-v)*(p-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(h-m)/y,this.y=(p-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ou.prototype.isVector4=!0;var ce=ou,Yo=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends Un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var vl=class vl{constructor(t,e,n,i,r,a,o,l,c,u,p,d,f,m,v,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,p,d,f,m,v,h)}set(t,e,n,i,r,a,o,l,c,u,p,d,f,m,v,h){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),a=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*p,m=o*u,v=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*p,m=c*u,v=c*p;e[0]=d+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*p,m=c*u,v=c*p;e[0]=d-v*o,e[4]=-a*p,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*p,m=o*u,v=o*p;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*p,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=v-d*p,e[8]=m*p+f,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*p+m,e[10]=d-v*p}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=d*p+v,e[5]=a*u,e[9]=f*p-m,e[2]=m*p-f,e[6]=o*u,e[10]=v*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_m,t,Mm)}lookAt(t,e,n){let i=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),cs.crossVectors(n,Gn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),cs.crossVectors(n,Gn)),cs.normalize(),so.crossVectors(Gn,cs),i[0]=cs.x,i[4]=so.x,i[8]=Gn.x,i[1]=cs.y,i[5]=so.y,i[9]=Gn.y,i[2]=cs.z,i[6]=so.z,i[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],d=n[9],f=n[13],m=n[2],v=n[6],h=n[10],g=n[14],y=n[3],_=n[7],b=n[11],S=n[15],M=i[0],x=i[4],w=i[8],R=i[12],E=i[1],I=i[5],F=i[9],D=i[13],U=i[2],B=i[6],k=i[10],N=i[14],q=i[3],V=i[7],Z=i[11],tt=i[15];return r[0]=a*M+o*E+l*U+c*q,r[4]=a*x+o*I+l*B+c*V,r[8]=a*w+o*F+l*k+c*Z,r[12]=a*R+o*D+l*N+c*tt,r[1]=u*M+p*E+d*U+f*q,r[5]=u*x+p*I+d*B+f*V,r[9]=u*w+p*F+d*k+f*Z,r[13]=u*R+p*D+d*N+f*tt,r[2]=m*M+v*E+h*U+g*q,r[6]=m*x+v*I+h*B+g*V,r[10]=m*w+v*F+h*k+g*Z,r[14]=m*R+v*D+h*N+g*tt,r[3]=y*M+_*E+b*U+S*q,r[7]=y*x+_*I+b*B+S*V,r[11]=y*w+_*F+b*k+S*Z,r[15]=y*R+_*D+b*N+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],d=t[10],f=t[14],m=t[3],v=t[7],h=t[11],g=t[15],y=l*f-c*d,_=o*f-c*p,b=o*d-l*p,S=a*f-c*u,M=a*d-l*u,x=a*p-o*u;return e*(v*y-h*_+g*b)-n*(m*y-h*S+g*M)+i*(m*_-v*S+g*x)-r*(m*b-v*M+h*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],d=t[10],f=t[11],m=t[12],v=t[13],h=t[14],g=t[15],y=e*o-n*a,_=e*l-i*a,b=e*c-r*a,S=n*l-i*o,M=n*c-r*o,x=i*c-r*l,w=u*v-p*m,R=u*h-d*m,E=u*g-f*m,I=p*h-d*v,F=p*g-f*v,D=d*g-f*h,U=y*D-_*F+b*I+S*E-M*R+x*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*D-l*F+c*I)*B,t[1]=(i*F-n*D-r*I)*B,t[2]=(v*x-h*M+g*S)*B,t[3]=(d*M-p*x-f*S)*B,t[4]=(l*E-a*D-c*R)*B,t[5]=(e*D-i*E+r*R)*B,t[6]=(h*b-m*x-g*_)*B,t[7]=(u*x-d*b+f*_)*B,t[8]=(a*F-o*E+c*w)*B,t[9]=(n*E-e*F-r*w)*B,t[10]=(m*M-v*b+g*y)*B,t[11]=(p*b-u*M-f*y)*B,t[12]=(o*R-a*I-l*w)*B,t[13]=(e*I-n*R+i*w)*B,t[14]=(v*_-m*S-h*y)*B,t[15]=(u*S-p*_+d*y)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,d=r*c,f=r*u,m=r*p,v=a*u,h=a*p,g=o*p,y=l*c,_=l*u,b=l*p,S=n.x,M=n.y,x=n.z;return i[0]=(1-(v+g))*S,i[1]=(f+b)*S,i[2]=(m-_)*S,i[3]=0,i[4]=(f-b)*M,i[5]=(1-(d+g))*M,i[6]=(h+y)*M,i[7]=0,i[8]=(m+_)*x,i[9]=(h-y)*x,i[10]=(1-(d+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=tr.set(i[0],i[1],i[2]).length(),o=tr.set(i[4],i[5],i[6]).length(),l=tr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),pi.copy(this);let c=1/a,u=1/o,p=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=p,pi.elements[9]*=p,pi.elements[10]*=p,e.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=ti,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Qr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ti,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===ti)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Qr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};vl.prototype.isMatrix4=!0;var qt=vl,tr=new P,pi=new qt,_m=new P(0,0,0),Mm=new P(1,1,1),cs=new P,so=new P,Gn=new P,rf=new qt,af=new Xe,an=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],p=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,of=new P,er=new Xe,Hi=new qt,ro=new P,kr=new P,Sm=new P,wm=new Xe,lf=new P(1,0,0),cf=new P(0,1,0),hf=new P(0,0,1),uf={type:"added"},Tm={type:"removed"},nr={type:"childadded",child:null},Jc={type:"childremoved",child:null},Kc=!0,jc=!0,qn=class s extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new an,n=new Xe,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Zt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Kc,this.matrixWorldAutoUpdate=jc,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(kr,ro,this.up):Hi.lookAt(ro,kr,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),er.setFromRotationMatrix(Hi),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),nr.child=t,this.dispatchEvent(nr),nr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc=t}};qn.DEFAULT_UP=new P(0,1,0);var Nn=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let h=e.getJointPose(v,n),g=this._getHandJoint(c,v);h!==null&&(g.matrix.fromArray(h.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=h.radius),g.visible=h!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Qc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=gm(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Qc(a,r,t+1/3),this.g=Qc(a,r,t),this.b=Qc(a,r,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=Wn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return xe.workingToColorSpace(Sn.copy(this),t),Math.round(se(Sn.r*255,0,255))*65536+Math.round(se(Sn.g*255,0,255))*256+Math.round(se(Sn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,i=Sn.g,r=Sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(i-r)/p+(i<r?6:0);break;case i:l=(r-n)/p+2;break;case r:l=(n-i)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Wn){xe.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,i=Sn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Es),mi.s===0&&(mi.h=Es.h),Es.s===0&&(Es.h=mi.h);let n=qc(mi.h,Es.h,e),i=qc(mi.s,Es.s,e),r=qc(mi.l,Es.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Xt;Xt.NAMES=wd;var ds=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new P,Wi=new P,th=new P,qi=new P,ir=new P,sr=new P,ff=new P,eh=new P,nh=new P,ih=new P,sh=new ce,rh=new ce,ah=new ce,sa=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gi.subVectors(i,e),Wi.subVectors(n,e),th.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(Wi),l=gi.dot(th),c=Wi.dot(Wi),u=Wi.dot(th),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,n),ah.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(sh,r.x),a.addScaledVector(rh,r.y),a.addScaledVector(ah,r.z),a}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),Wi.subVectors(t,e),gi.cross(Wi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),gi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ir.subVectors(i,n),sr.subVectors(r,n),eh.subVectors(t,n);let l=ir.dot(eh),c=sr.dot(eh);if(l<=0&&c<=0)return e.copy(n);nh.subVectors(t,i);let u=ir.dot(nh),p=sr.dot(nh);if(u>=0&&p<=u)return e.copy(i);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(ir,a);ih.subVectors(t,r);let f=ir.dot(ih),m=sr.dot(ih);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(sr,o);let h=u*m-f*p;if(h<=0&&p-u>=0&&f-m>=0)return ff.subVectors(r,i),o=(p-u)/(p-u+(f-m)),e.copy(i).addScaledVector(ff,o);let g=1/(h+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),oo.subVectors(this.max,Vr),rr.subVectors(t.a,Vr),ar.subVectors(t.b,Vr),or.subVectors(t.c,Vr),!oh(Em,rr,ar,or,oo)))return!1;hs.subVectors(ar,rr),us.subVectors(or,ar),Cs.subVectors(rr,or);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Cs.z,Cs.y,hs.z,0,-hs.x,us.z,0,-us.x,Cs.z,0,-Cs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Cs.y,Cs.x,0];return oh(e,rr,ar,or,oo)?(lo.crossVectors(hs,us),e=[lo.x,lo.y,lo.z],oh(e,rr,ar,or,oo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new P,new P,new P,new P,new P,new P,new P,new P],xi=new P,ao=new Xn,rr=new P,ar=new P,or=new P,hs=new P,us=new P,Cs=new P,Vr=new P,oo=new P,lo=new P,Rs=new P,Em=[1,0,0,0,1,0,0,0,1];function oh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Rs.fromArray(s,r);let o=i.x*Math.abs(Rs.x)+i.y*Math.abs(Rs.y)+i.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var sn=new P,co=new st,Cm=0,Pe=class extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sd(t,this.array)}};var ra=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rm=new Xn,Gr=new P,lh=new P,Fn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(lh)),this.expandByPoint(Gr.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Im=0,Qn=new qt,ch=new qn,lr=new P,Hn=new Xn,Hr=new Xn,Pi=new P,ho=new P,uo=new P,ye=class s extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dm(t)?aa:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,Hn.min),uo.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(ho.addVectors(Hn.min,Hr.min),uo.addVectors(Hn.max,Hr.max),Hn.expandByPoint(ho),Hn.expandByPoint(uo)):(Hn.expandByPoint(Hr.min),Hn.expandByPoint(Hr.max))}Hn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Pi.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(t,c),Pi.add(lr)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let u=new P,p=new P,d=new P,f=new st,m=new st,v=new st,h=new P,g=new P;function y(R,E,I){c[R]=c[E]=c[I]=1,u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),p.sub(u),d.sub(u),m.sub(f),v.sub(f);let F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(h.copy(p).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(F),g.copy(d).multiplyScalar(m.x).addScaledVector(p,-v.x).multiplyScalar(F),o[R].add(h),o[E].add(h),o[I].add(h),l[R].add(g),l[E].add(g),l[I].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,E=_.length;R<E;++R){let I=_[R],F=I.start,D=I.count;for(let U=F,B=Math.min(t.count,F+D);U<B;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new P,S=new P,M=new P,x=new P;function w(R){M.fromBufferAttribute(i,R),x.copy(M);let E=o[R];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),S.crossVectors(x,E);let F=S.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,F)}for(let R=0,E=n.count;R<E;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,p=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),v=t.getX(d+1),h=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,h),u.subVectors(a,r),p.subVectors(i,r),u.cross(p),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,h),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),p.subVectors(i,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let v=0,h=l.length;v<h;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let g=0;g<u;g++)d[m++]=c[f++]}return new Pe(d,u,p)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,f=p.length;d<f;d++)u.push(p[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=df(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=df(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function df(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=es()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Cn=new P,Us=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sd(t,this.data.array)}},hh=new P,Pm=new P,Lm=new Zt,vi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=hh.subVectors(n,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(hh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lm.getNormalMatrix(t),i=this.coplanarPoint(hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dm=0,Fs=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Oi,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Lh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yi=new P,uh=new P,fo=new P,po=new P,oa=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){uh.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),po.copy(this.origin).sub(uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),u=Math.abs(1-a*a),p,d,f,m;if(u>0)if(p=a*l-o,d=a*o-l,m=r*u,p>=0)if(d>=-m)if(d<=m){let v=1/u;p*=v,d*=v,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d<=-m?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=m?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(uh).addScaledVector(fo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),i=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),p>=0?(o=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,v=e.y-a.y,h=e.z-a.z,g=n.x-a.x,y=n.y-a.y,_=n.z-a.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(u),x,w,R,E,I,F,D,U,B,k,N,q;if(b>=S&&b>=M?(R=l,F=p,B=m,q=g,l>=0?(x=c,w=u,E=d,I=f,D=v,U=h,k=y,N=_):(x=u,w=c,E=f,I=d,D=h,U=v,k=_,N=y)):S>=M?(R=c,F=d,B=v,q=y,c>=0?(x=u,w=l,E=f,I=p,D=h,U=m,k=_,N=g):(x=l,w=u,E=p,I=f,D=m,U=h,k=g,N=_)):(R=u,F=f,B=h,q=_,u>=0?(x=l,w=c,E=p,I=d,D=m,U=v,k=g,N=y):(x=c,w=l,E=d,I=p,D=v,U=m,k=y,N=g)),R===0)return null;let V=x/R,Z=w/R,tt=1/R,ot=E-V*F,It=I-Z*F,X=D-V*B,rt=U-Z*B,xt=k-V*q,Rt=N-Z*q,ct=xt*rt-Rt*X,Pt=ot*Rt-It*xt,Ee=X*It-rt*ot;if(i){if(ct<0||Pt<0||Ee<0)return null}else if((ct<0||Pt<0||Ee<0)&&(ct>0||Pt>0||Ee>0))return null;let Ut=ct+Pt+Ee;if(Ut===0)return null;let jt=tt*(ct*F+Pt*B+Ee*q);return(Ut>0?jt<0:jt>0)?null:this.at(jt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jo=class extends Fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pf=new qt,Is=new oa,mo=new Fn,mf=new P,go=new P,xo=new P,vo=new P,gf=new P,xf=new P,vf=new P,yo=new st,_o=new st,Mo=new st,fh=new ce,bo=new ce,yf=new P,So=new P,Qt=class extends qn{constructor(t=new ye,e=new Jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){bo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=l[c];p!==0&&(fh.fromBufferAttribute(a[c],e),o?bo.addScaledVector(fh,p):bo.addScaledVector(fh.sub(n),p))}n.add(bo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(mo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(mo,mf)===null||Is.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),Is.copy(t.ray).applyMatrix4(pf),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let h=d[m],g=a[h.materialIndex],y=Math.max(h.start,f.start),_=Math.min(o.count,Math.min(h.start+h.count,f.start+f.count));for(let b=y,S=_;b<S;b+=3){let M=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);i=wo(this,g,t,n,c,u,p,M,x,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=h.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let h=m,g=v;h<g;h+=3){let y=o.getX(h),_=o.getX(h+1),b=o.getX(h+2);i=wo(this,a,t,n,c,u,p,y,_,b),i&&(i.faceIndex=Math.floor(h/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let h=d[m],g=a[h.materialIndex],y=Math.max(h.start,f.start),_=Math.min(l.count,Math.min(h.start+h.count,f.start+f.count));for(let b=y,S=_;b<S;b+=3){let M=b,x=b+1,w=b+2;i=wo(this,g,t,n,c,u,p,M,x,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=h.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let h=m,g=v;h<g;h+=3){let y=h,_=h+1,b=h+2;i=wo(this,a,t,n,c,u,p,y,_,b),i&&(i.faceIndex=Math.floor(h/3),e.push(i))}}}};function Nm(s,t,e,n,i,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===zi,o),l===null)return null;So.copy(o),So.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(So);return c<e.near||c>e.far?null:{distance:c,point:So.clone(),object:s}}function wo(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,go),s.getVertexAttribute("position",l,xo),s.getVertexAttribute("position",c,vo);let u=Nm(s,t,e,n,go,xo,vo,yf);if(u){let p=new P;sa.getBarycoord(yf,go,xo,vo,p),i&&(s.getVertexAttribute("uv",o,yo),s.getVertexAttribute("uv",l,_o),s.getVertexAttribute("uv",c,Mo),u.uv=new st().addScaledVector(yo,p.x).addScaledVector(_o,p.y).addScaledVector(Mo,p.z)),r&&(s.getVertexAttribute("uv1",o,yo),s.getVertexAttribute("uv1",l,_o),s.getVertexAttribute("uv1",c,Mo),u.uv1=new st().addScaledVector(yo,p.x).addScaledVector(_o,p.y).addScaledVector(Mo,p.z)),a&&(s.getVertexAttribute("normal",o,gf),s.getVertexAttribute("normal",l,xf),s.getVertexAttribute("normal",c,vf),u.normal=new P().addScaledVector(gf,p.x).addScaledVector(xf,p.y).addScaledVector(vf,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};sa.getNormal(go,xo,vo,d.normal),u.face=d,u.barycoord=p}return u}var Wr=new ce,_f=new ce,Mf=new ce,bf=new ce,qr=new ce,To=new P,dh=new Fn,Sf=new qt,ph=new oa,la=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dh.copy(this.boundingSphere),dh.applyMatrix4(i),t.ray.intersectsSphere(dh)!==!1&&(Sf.copy(i).invert(),ph.copy(t.ray).applyMatrix4(Sf),!(this.boundingBox!==null&&ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ph)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,qr),n.x=qr.x,n.y=qr.y,n.z=qr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;_f.fromBufferAttribute(i.attributes.skinIndex,t),Mf.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Wr.copy(e),e.set(0,0,0,0)):(Wr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Wr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Mf.getComponent(r);if(a!==0){let o=_f.getComponent(r);bf.copy(Wr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(bf,a)}}return e.isVector4&&(e.w=Wr.w),e.applyMatrix4(this.bindMatrixInverse)}},vr=class extends qn{constructor(){super(),this.isBone=!0,this.type="Bone"}},$i=class extends Un{constructor(t=null,e=1,n=1,i,r,a,o,l,c=He,u=He,p,d){super(null,a,o,l,c,u,i,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wf=new qt,Um=new qt,ca=class s{constructor(t=[],e=[]){this.uuid=es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Um;wf.multiplyMatrices(o,e[r]),wf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new $i(e,t,t,si,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(kt("Skeleton: No bone found with UUID:",r),a=new vr),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},zn=class extends Pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new qt,Tf=new qt,Ao=[],Af=new Xn,Fm=new qt,Xr=new Qt,Yr=new Fn,yi=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Af.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(Af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Yr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cr),Tf.multiplyMatrices(n,cr),Xr.matrixWorld=Tf,Xr.raycast(t,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(i*this.count),i,this.count,Cr,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Fn,zm=new st(.5,.5),Eo=new P,Ji=class{constructor(t=new vi,e=new vi,n=new vi,i=new vi,r=new vi,a=new vi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],f=r[7],m=r[8],v=r[9],h=r[10],g=r[11],y=r[12],_=r[13],b=r[14],S=r[15];if(i[0].setComponents(c-a,f-u,g-m,S-y).normalize(),i[1].setComponents(c+a,f+u,g+m,S+y).normalize(),i[2].setComponents(c+o,f+p,g+v,S+_).normalize(),i[3].setComponents(c-o,f-p,g-v,S-_).normalize(),n)i[4].setComponents(l,d,h,b).normalize(),i[5].setComponents(c-l,f-d,g-h,S-b).normalize();else if(i[4].setComponents(c-l,f-d,g-h,S-b).normalize(),e===ti)i[5].setComponents(c+l,f+d,g+h,S+b).normalize();else if(e===Qr)i[5].setComponents(l,d,h,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=zm.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Eo.x=i.normal.x>0?t.max.x:t.min.x,Eo.y=i.normal.y>0?t.max.y:t.min.y,Eo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new qt,Ko=class s{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ji),n[i].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ji),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ha=class extends Un{constructor(t=[],e=Qi,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var _i=class extends Un{constructor(t,e,n=Kn,i,r,a,o=He,l=He,c,u=Ui,p=1){if(u!==Ui&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ua=class extends _i{constructor(t,e=Kn,n=Qi,i,r,a=He,o=He,l,c=Ui){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ps=class s extends ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(p,2));function m(v,h,g,y,_,b,S,M,x,w,R){let E=b/x,I=S/w,F=b/2,D=S/2,U=M/2,B=x+1,k=w+1,N=0,q=0,V=new P;for(let Z=0;Z<k;Z++){let tt=Z*I-D;for(let ot=0;ot<B;ot++){let It=ot*E-F;V[v]=It*y,V[h]=tt*_,V[g]=U,c.push(V.x,V.y,V.z),V[v]=0,V[h]=0,V[g]=M>0?1:-1,u.push(V.x,V.y,V.z),p.push(ot/x),p.push(1-Z/w),N+=1}}for(let Z=0;Z<w;Z++)for(let tt=0;tt<x;tt++){let ot=d+tt+B*Z,It=d+tt+B*(Z+1),X=d+(tt+1)+B*(Z+1),rt=d+(tt+1)+B*Z;l.push(ot,It,rt),l.push(It,X,rt),q+=6}o.addGroup(f,q,R),f+=q,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var In=class s extends ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],p=[],d=[],f=[],m=0,v=[],h=n/2,g=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function y(){let b=new P,S=new P,M=0,x=(e-t)/n;for(let w=0;w<=r;w++){let R=[],E=w/r,I=E*(e-t)+t;for(let F=0;F<=i;F++){let D=F/i,U=D*l+o,B=Math.sin(U),k=Math.cos(U);S.x=I*B,S.y=-E*n+h,S.z=I*k,p.push(S.x,S.y,S.z),b.set(B,x,k).normalize(),d.push(b.x,b.y,b.z),f.push(D,1-E),R.push(m++)}v.push(R)}for(let w=0;w<i;w++)for(let R=0;R<r;R++){let E=v[R][w],I=v[R+1][w],F=v[R+1][w+1],D=v[R][w+1];(t>0||R!==0)&&(u.push(E,I,D),M+=3),(e>0||R!==r-1)&&(u.push(I,F,D),M+=3)}c.addGroup(g,M,0),g+=M}function _(b){let S=m,M=new st,x=new P,w=0,R=b===!0?t:e,E=b===!0?1:-1;for(let F=1;F<=i;F++)p.push(0,h*E,0),d.push(0,E,0),f.push(.5,.5),m++;let I=m;for(let F=0;F<=i;F++){let U=F/i*l+o,B=Math.cos(U),k=Math.sin(U);x.x=R*k,x.y=h*E,x.z=R*B,p.push(x.x,x.y,x.z),d.push(0,E,0),M.x=B*.5+.5,M.y=k*.5*E+.5,f.push(M.x,M.y),m++}for(let F=0;F<i;F++){let D=S+F,U=I+F;b===!0?u.push(U,U+1,D):u.push(U+1,U,D),w+=3}c.addGroup(g,w,b===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zs=class s extends In{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jo=class s extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new P,b=new P,S=new P;for(let M=0;M<e.length;M+=3)f(e[M+0],_),f(e[M+1],b),f(e[M+2],S),l(_,b,S,y)}function l(y,_,b,S){let M=S+1,x=[];for(let w=0;w<=M;w++){x[w]=[];let R=y.clone().lerp(b,w/M),E=_.clone().lerp(b,w/M),I=M-w;for(let F=0;F<=I;F++)F===0&&w===M?x[w][F]=R:x[w][F]=R.clone().lerp(E,F/I)}for(let w=0;w<M;w++)for(let R=0;R<2*(M-w)-1;R++){let E=Math.floor(R/2);R%2===0?(d(x[w][E+1]),d(x[w+1][E]),d(x[w][E])):(d(x[w][E+1]),d(x[w+1][E+1]),d(x[w+1][E]))}}function c(y){let _=new P;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(y),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function u(){let y=new P;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let b=h(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;a.push(b,1-S)}m(),p()}function p(){for(let y=0;y<a.length;y+=6){let _=a[y+0],b=a[y+2],S=a[y+4],M=Math.max(_,b,S),x=Math.min(_,b,S);M>.9&&x<.1&&(_<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let b=y*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function m(){let y=new P,_=new P,b=new P,S=new P,M=new st,x=new st,w=new st;for(let R=0,E=0;R<r.length;R+=9,E+=6){y.set(r[R+0],r[R+1],r[R+2]),_.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),M.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),S.copy(y).add(_).add(b).divideScalar(3);let I=h(S);v(M,E+0,y,I),v(x,E+2,_,I),v(w,E+4,b,I)}}function v(y,_,b,S){S<0&&y.x===1&&(a[_]=y.x-1),b.x===0&&b.z===0&&(a[_]=S/2/Math.PI+.5)}function h(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new st:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],a=[],o=new P,l=new qt;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),p=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(se(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Yn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*p+this.aX,c=d*p+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qo=class extends yr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,p){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+p)+(l-o)/p;d*=u,f*=u,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Cf=new P,Rf=new P,mh=new Qh,gh=new Qh,xh=new Qh,_r=class extends Yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Rf.subVectors(i[0],i[1]).add(i[0]),c=Rf);let p=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Cf.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Cf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(d),f),h=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),m<1e-4&&(m=v),h<1e-4&&(h=v),mh.initNonuniformCatmullRom(c.x,p.x,d.x,u.x,m,v,h),gh.initNonuniformCatmullRom(c.y,p.y,d.y,u.y,m,v,h),xh.initNonuniformCatmullRom(c.z,p.z,d.z,u.z,m,v,h)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(c.x,p.x,d.x,u.x,this.tension),gh.initCatmullRom(c.y,p.y,d.y,u.y,this.tension),xh.initCatmullRom(c.z,p.z,d.z,u.z,this.tension));return n.set(mh.calc(l),gh.calc(l),xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function If(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Om(s,t){let e=1-s;return e*e*t}function Bm(s,t){return 2*(1-s)*s*t}function km(s,t){return s*s*t}function $r(s,t,e,n){return Om(s,t)+Bm(s,e)+km(s,n)}function Vm(s,t){let e=1-s;return e*e*e*t}function Gm(s,t){let e=1-s;return 3*e*e*s*t}function Hm(s,t){return 3*(1-s)*s*s*t}function Wm(s,t){return s*s*s*t}function Jr(s,t,e,n,i){return Vm(s,t)+Gm(s,e)+Hm(s,n)+Wm(s,i)}var da=class extends Yn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(t,i.x,r.x,a.x,o.x),Jr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends Yn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(t,i.x,r.x,a.x,o.x),Jr(t,i.y,r.y,a.y,o.y),Jr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends Yn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Yn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Yn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set($r(t,i.x,r.x,a.x),$r(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Yn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set($r(t,i.x,r.x,a.x),$r(t,i.y,r.y,a.y),$r(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],u=i[a>i.length-2?i.length-1:a+1],p=i[a>i.length-3?i.length-1:a+2];return n.set(If(o,l.x,c.x,u.x,p.x),If(o,l.y,c.y,u.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:_r,CubicBezierCurve:da,CubicBezierCurve3:tl,EllipseCurve:yr,LineCurve:pa,LineCurve3:el,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),il=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new nl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},va=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ma(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new da(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new yr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mr=class extends va{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new va().fromJSON(i))}return this}};function qm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Td(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Jm(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let u=o,p=l;for(let d=e;d<i;d+=e){let f=s[d],m=s[d+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>p&&(p=m)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return ya(r,a,e,o,l,c,0),a}function Td(s,t,e,n,i){let r;if(i===o0(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pf(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pf(a/n|0,s[a],s[a+1],r);return r&&br(r,r.next)&&(Ma(r),r=r.next),r}function Os(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(br(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ya(s,t,e,n,i,r,a){if(!s)return;!a&&r&&e0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ym(s,n,i,r):Xm(s)){t.push(l.i,s.i,c.i),Ma(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Zm(Os(s),t),ya(s,t,e,n,i,r,2)):a===2&&$m(s,t,e,n,i,r):ya(Os(s),t,e,n,i,r,1);break}}}function Xm(s){let t=s.prev,e=s,n=s.next;if(Ye(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(i,r,a),p=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=p&&m.y<=f&&Zr(i,o,r,l,a,c,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ym(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ye(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,u=i.y,p=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(u,p,d),v=Math.max(o,l,c),h=Math.max(u,p,d),g=Sh(f,m,t,e,n),y=Sh(v,h,t,e,n),_=s.prevZ,b=s.nextZ;for(;_&&_.z>=g&&b&&b.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=h&&_!==i&&_!==a&&Zr(o,u,l,p,c,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=v&&b.y>=m&&b.y<=h&&b!==i&&b!==a&&Zr(o,u,l,p,c,d,b.x,b.y)&&Ye(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=h&&_!==i&&_!==a&&Zr(o,u,l,p,c,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=h&&b!==i&&b!==a&&Zr(o,u,l,p,c,d,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Zm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!br(n,i)&&Ed(n,e,e.next,i)&&_a(n,i)&&_a(i,n)&&(t.push(n.i,e.i,i.i),Ma(e),Ma(e.next),e=s=i),e=e.next}while(e!==s);return Os(e)}function $m(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s0(a,o)){let l=Cd(a,o);a=Os(a,a.next),l=Os(l,l.next),ya(a,t,e,n,i,r,0),ya(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Jm(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Td(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(i0(c))}i.sort(Km);for(let r=0;r<i.length;r++)e=jm(i[r],e);return e}function Km(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function jm(s,t){let e=Qm(s,t);if(!e)return t;let n=Cd(e,s);return Os(n,n.next),Os(e,e.next)}function Qm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(br(s,e))return e;do{if(br(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let p=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ad(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let p=Math.abs(i-e.y)/(n-e.x);_a(e,s)&&(p<u||p===u&&(e.x>a.x||e.x===a.x&&t0(a,e)))&&(a=e,u=p)}e=e.next}while(e!==o);return a}function t0(s,t){return Ye(s.prev,s,t.prev)<0&&Ye(t.next,s,s.next)<0}function e0(s,t,e,n){let i=s;do i.z===0&&(i.z=Sh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,n0(i)}function n0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Sh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function i0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ad(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Zr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Ad(s,t,e,n,i,r,a,o)}function s0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!r0(s,t)&&(_a(s,t)&&_a(t,s)&&a0(s,t)&&(Ye(s.prev,s,t.prev)||Ye(s,t.prev,t))||br(s,t)&&Ye(s.prev,s,s.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function br(s,t){return s.x===t.x&&s.y===t.y}function Ed(s,t,e,n){let i=Ro(Ye(s,t,e)),r=Ro(Ye(s,t,n)),a=Ro(Ye(e,n,s)),o=Ro(Ye(e,n,t));return!!(i!==r&&a!==o||i===0&&Co(s,e,t)||r===0&&Co(s,n,t)||a===0&&Co(e,s,n)||o===0&&Co(e,t,n))}function Co(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ro(s){return s>0?1:s<0?-1:0}function r0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function _a(s,t){return Ye(s.prev,s,s.next)<0?Ye(s,t,s.next)>=0&&Ye(s,s.prev,t)>=0:Ye(s,t,s.prev)<0||Ye(s,s.next,t)<0}function a0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Cd(s,t){let e=wh(s.i,s.x,s.y),n=wh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pf(s,t,e,n){let i=wh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function wh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Th=class{static triangulate(t,e,n=2){return qm(t,e,n)}},Ls=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Lf(t),Df(n,t);let a=t.length;e.forEach(Lf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Df(n,e[l]);let o=Th.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Df(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ba=class s extends ye{constructor(t=new Mr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Nt(i,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,h=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:l0,_,b=!1,S,M,x,w;if(g){_=g.getSpacedPoints(u),b=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,Q),M=new P,x=new P,w=new P}d||(h=0,f=0,m=0,v=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;!Ls.isClockWise(E)&&(E=E.reverse());for(let Q=0,ft=I.length;Q<ft;Q++){let lt=I[Q];Ls.isClockWise(lt)&&(I[Q]=lt.reverse())}function D(Q){let lt=10000000000000001e-36,Tt=Q[0];for(let vt=1;vt<=Q.length;vt++){let Kt=vt%Q.length,Ft=Q[Kt],ae=Ft.x-Tt.x,me=Ft.y-Tt.y,Me=ae*ae+me*me,O=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Tt.x),Math.abs(Tt.y)),en=lt*O*O;if(Me<=en){Q.splice(Kt,1),vt--;continue}Tt=Ft}}D(E),I.forEach(D);let U=I.length,B=E;for(let Q=0;Q<U;Q++){let ft=I[Q];E=E.concat(ft)}function k(Q,ft,lt){return ft||Gt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ft,lt)}let N=E.length;function q(Q,ft,lt){let Tt,vt,Kt,Ft=Q.x-ft.x,ae=Q.y-ft.y,me=lt.x-Q.x,Me=lt.y-Q.y,O=Ft*Ft+ae*ae,en=Ft*Me-ae*me;if(Math.abs(en)>Number.EPSILON){let oe=Math.sqrt(O),Fe=Math.sqrt(me*me+Me*Me),ht=ft.x-ae/oe,Ze=ft.y+Ft/oe,Vt=lt.x-Me/Fe,Jt=lt.y+me/Fe,C=((Vt-ht)*Me-(Jt-Ze)*me)/(Ft*Me-ae*me);Tt=ht+Ft*C-Q.x,vt=Ze+ae*C-Q.y;let T=Tt*Tt+vt*vt;if(T<=2)return new st(Tt,vt);Kt=Math.sqrt(T/2)}else{let oe=!1;Ft>Number.EPSILON?me>Number.EPSILON&&(oe=!0):Ft<-Number.EPSILON?me<-Number.EPSILON&&(oe=!0):Math.sign(ae)===Math.sign(Me)&&(oe=!0),oe?(Tt=-ae,vt=Ft,Kt=Math.sqrt(O)):(Tt=Ft,vt=ae,Kt=Math.sqrt(O/2))}return new st(Tt/Kt,vt/Kt)}let V=[];for(let Q=0,ft=B.length,lt=ft-1,Tt=Q+1;Q<ft;Q++,lt++,Tt++)lt===ft&&(lt=0),Tt===ft&&(Tt=0),V[Q]=q(B[Q],B[lt],B[Tt]);let Z=[],tt,ot=V.concat();for(let Q=0,ft=U;Q<ft;Q++){let lt=I[Q];tt=[];for(let Tt=0,vt=lt.length,Kt=vt-1,Ft=Tt+1;Tt<vt;Tt++,Kt++,Ft++)Kt===vt&&(Kt=0),Ft===vt&&(Ft=0),tt[Tt]=q(lt[Tt],lt[Kt],lt[Ft]);Z.push(tt),ot=ot.concat(tt)}let It;if(h===0)It=Ls.triangulateShape(B,I);else{let Q=[],ft=[];for(let lt=0;lt<h;lt++){let Tt=lt/h,vt=f*Math.cos(Tt*Math.PI/2),Kt=m*Math.sin(Tt*Math.PI/2)+v;for(let Ft=0,ae=B.length;Ft<ae;Ft++){let me=k(B[Ft],V[Ft],Kt);Pt(me.x,me.y,-vt),Tt===0&&Q.push(me)}for(let Ft=0,ae=U;Ft<ae;Ft++){let me=I[Ft];tt=Z[Ft];let Me=[];for(let O=0,en=me.length;O<en;O++){let oe=k(me[O],tt[O],Kt);Pt(oe.x,oe.y,-vt),Tt===0&&Me.push(oe)}Tt===0&&ft.push(Me)}}It=Ls.triangulateShape(Q,ft)}let X=It.length,rt=m+v;for(let Q=0;Q<N;Q++){let ft=d?k(E[Q],ot[Q],rt):E[Q];b?(x.copy(S.normals[0]).multiplyScalar(ft.x),M.copy(S.binormals[0]).multiplyScalar(ft.y),w.copy(_[0]).add(x).add(M),Pt(w.x,w.y,w.z)):Pt(ft.x,ft.y,0)}for(let Q=1;Q<=u;Q++)for(let ft=0;ft<N;ft++){let lt=d?k(E[ft],ot[ft],rt):E[ft];b?(x.copy(S.normals[Q]).multiplyScalar(lt.x),M.copy(S.binormals[Q]).multiplyScalar(lt.y),w.copy(_[Q]).add(x).add(M),Pt(w.x,w.y,w.z)):Pt(lt.x,lt.y,p/u*Q)}for(let Q=h-1;Q>=0;Q--){let ft=Q/h,lt=f*Math.cos(ft*Math.PI/2),Tt=m*Math.sin(ft*Math.PI/2)+v;for(let vt=0,Kt=B.length;vt<Kt;vt++){let Ft=k(B[vt],V[vt],Tt);Pt(Ft.x,Ft.y,p+lt)}for(let vt=0,Kt=I.length;vt<Kt;vt++){let Ft=I[vt];tt=Z[vt];for(let ae=0,me=Ft.length;ae<me;ae++){let Me=k(Ft[ae],tt[ae],Tt);b?Pt(Me.x,Me.y+_[u-1].y,_[u-1].x+lt):Pt(Me.x,Me.y,p+lt)}}}xt(),Rt();function xt(){let Q=i.length/3;if(d){let ft=0,lt=N*ft;for(let Tt=0;Tt<X;Tt++){let vt=It[Tt];Ee(vt[2]+lt,vt[1]+lt,vt[0]+lt)}ft=u+h*2,lt=N*ft;for(let Tt=0;Tt<X;Tt++){let vt=It[Tt];Ee(vt[0]+lt,vt[1]+lt,vt[2]+lt)}}else{for(let ft=0;ft<X;ft++){let lt=It[ft];Ee(lt[2],lt[1],lt[0])}for(let ft=0;ft<X;ft++){let lt=It[ft];Ee(lt[0]+N*u,lt[1]+N*u,lt[2]+N*u)}}n.addGroup(Q,i.length/3-Q,0)}function Rt(){let Q=i.length/3,ft=0;ct(B,ft),ft+=B.length;for(let lt=0,Tt=I.length;lt<Tt;lt++){let vt=I[lt];ct(vt,ft),ft+=vt.length}n.addGroup(Q,i.length/3-Q,1)}function ct(Q,ft){let lt=Q.length;for(;--lt>=0;){let Tt=lt,vt=lt-1;vt<0&&(vt=Q.length-1);for(let Kt=0,Ft=u+h*2;Kt<Ft;Kt++){let ae=N*Kt,me=N*(Kt+1),Me=ft+Tt+ae,O=ft+vt+ae,en=ft+vt+me,oe=ft+Tt+me;Ut(Me,O,en,oe)}}}function Pt(Q,ft,lt){l.push(Q),l.push(ft),l.push(lt)}function Ee(Q,ft,lt){jt(Q),jt(ft),jt(lt);let Tt=i.length/3,vt=y.generateTopUV(n,i,Tt-3,Tt-2,Tt-1);de(vt[0]),de(vt[1]),de(vt[2])}function Ut(Q,ft,lt,Tt){jt(Q),jt(ft),jt(Tt),jt(ft),jt(lt),jt(Tt);let vt=i.length/3,Kt=y.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);de(Kt[0]),de(Kt[1]),de(Kt[3]),de(Kt[1]),de(Kt[2]),de(Kt[3])}function jt(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function de(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return c0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new nl[i.type]().fromJSON(i)),new s(n,t.options)}},l0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new st(r,a),new st(o,l),new st(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],p=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],v=t[r*3],h=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-p),new st(d,1-m),new st(v,1-g)]:[new st(o,1-l),new st(u,1-p),new st(f,1-m),new st(h,1-g)]}};function c0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Sr=class s extends jo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Sa=class s extends ye{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=se(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,p=new P,d=new st,f=new P,m=new P,v=new P,h=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:h=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-h,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:h=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){let _=n+y*u*i,b=Math.sin(_),S=Math.cos(_);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*b,p.y=t[M].y,p.z=t[M].x*S,a.push(p.x,p.y,p.z),d.x=y/e,d.y=M/(t.length-1),o.push(d.x,d.y);let x=l[3*M+0]*b,w=l[3*M+1],R=l[3*M+0]*S;c.push(x,w,R)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let b=_+y*t.length,S=b,M=b+t.length,x=b+t.length+1,w=b+1;r.push(S,M,w),r.push(x,w,M)}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("uv",new Nt(o,2)),this.setAttribute("normal",new Nt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Zn=class s extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,p=t/o,d=e/l,f=[],m=[],v=[],h=[];for(let g=0;g<u;g++){let y=g*d-a;for(let _=0;_<c;_++){let b=_*p-r;m.push(b,-y,0),v.push(0,0,1),h.push(_/o),h.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let _=y+c*g,b=y+c*(g+1),S=y+1+c*(g+1),M=y+1+c*g;f.push(_,b,M),f.push(b,S,M)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ei=class s extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new P,d=new P,f=[],m=[],v=[],h=[];for(let g=0;g<=n;g++){let y=[],_=g/n,b=a+_*o,S=t*Math.cos(b),M=Math.sqrt(t*t-S*S),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let R=w/e,E=i+R*r;p.x=-M*Math.cos(E),p.y=S,p.z=M*Math.sin(E),m.push(p.x,p.y,p.z),d.copy(p).normalize(),v.push(d.x,d.y,d.z),h.push(R+x,1-_),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let _=u[g][y+1],b=u[g][y],S=u[g+1][y],M=u[g+1][y+1];(g!==0||a>0)&&f.push(_,b,M),(g!==n-1||l<Math.PI)&&f.push(b,S,M)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wa=class s extends ye{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],p=[],d=new P,f=new P,m=new P;for(let v=0;v<=n;v++){let h=a+v/n*o;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(t+e*Math.cos(h))*Math.cos(y),f.y=(t+e*Math.cos(h))*Math.sin(y),f.z=e*Math.sin(h),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),p.push(g/i),p.push(v/n)}}for(let v=1;v<=n;v++)for(let h=1;h<=i;h++){let g=(i+1)*v+h-1,y=(i+1)*(v-1)+h-1,_=(i+1)*(v-1)+h,b=(i+1)*v+h;l.push(g,y,b),l.push(y,_,b)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ta=class s extends ye{constructor(t=new ga(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new st,u=new P,p=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function v(){for(let _=0;_<e;_++)h(_);h(r===!1?e:0),y(),g()}function h(_){u=t.getPointAt(_/e,u);let b=a.normals[_],S=a.binormals[_];for(let M=0;M<=i;M++){let x=M/i*Math.PI*2,w=Math.sin(x),R=-Math.cos(x);l.x=R*b.x+w*S.x,l.y=R*b.y+w*S.y,l.z=R*b.z+w*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=e;_++)for(let b=1;b<=i;b++){let S=(i+1)*(_-1)+(b-1),M=(i+1)*_+(b-1),x=(i+1)*_+b,w=(i+1)*(_-1)+b;m.push(S,M,w),m.push(M,x,w)}}function y(){for(let _=0;_<=e;_++)for(let b=0;b<=i;b++)c.x=_/e,c.y=b/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Gs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Nf(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Nf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Tn(s){let t={};for(let e=0;e<s.length;e++){let n=Gs(s[e]);for(let i in n)t[i]=n[i]}return t}function Nf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function h0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function tu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Rd={clone:Gs,merge:Tn},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=h0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new st().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sl=class extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var rl=class extends Fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends Fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Io(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ms=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends ms{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:r=t,o=2*e-n;break;case bh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:a=t,l=2*n-e;break;case bh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),v=m*m,h=v*m,g=-d*h+2*d*v-d*m,y=(1+d)*h+(-1.5-2*d)*v+(-.5+d)*m+1,_=(-1-f)*h+(1.5+f)*v+.5*m,b=f*h-f*v;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+y*a[c+S]+_*a[l+S]+b*a[p+S];return r}},ll=class extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),p=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*u;return r}},cl=class extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends ms{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(n-e)/(i-e),v=1-m;for(let h=0;h!==o;++h)r[h]=a[c+h]*v+a[l+h]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let v=a[c+m],h=a[l+m],g=f*d+m*2,y=p[g],_=p[g+1],b=t*d+m*2,S=u[b],M=u[b+1],x=p0(n,e,y,S,i);r[m]=Id(x,v,_,M,h)}return r}};function Id(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function d0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function p0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Id(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=d0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Io(t.settings)&&(n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break;case yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Io(this.settings)&&(Uf(this.settings.inTangents,t),Uf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Io(this.settings)&&(Ff(this.settings.inTangents,t),Ff(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&mm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===No,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let p=o*n,d=p-n,f=p+n;for(let m=0;m!==n;++m){let v=e[p+m];if(v!==e[d+m]||v!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Io(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Uf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ff(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Wo;var gs=class extends $n{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Kr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}};ul.prototype.ValueTypeName="color";var fl=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}};fl.prototype.ValueTypeName="number";var dl=class extends ms{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Aa=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends $n{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Kr;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends $n{constructor(t,e,n,i){super(t,e,n,i)}};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],m=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pd=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=new P,Lo=new Xe,Li=new P,Ki=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Po,Lo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Lo,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Po,Lo,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Lo,Li.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},fs=new P,zf=new st,Of=new st,Rn=class extends Ki{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,zf,Of),e.subVectors(Of,zf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wr=class extends Ki{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ni=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ea=class extends $o{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ur=-90,fr=1,Tr=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Rn(ur,fr,t,e);i.layers=this.layers,this.add(i);let r=new Rn(ur,fr,t,e);r.layers=this.layers,this.add(r);let a=new Rn(ur,fr,t,e);a.layers=this.layers,this.add(a);let o=new Rn(ur,fr,t,e);o.layers=this.layers,this.add(o);let l=new Rn(ur,fr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(ur,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},xl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",m0=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",g0="[^"+eu.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",nu),v0=/(WCOD+)?/.source.replace("WCOD",g0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),M0=new RegExp("^"+x0+v0+y0+_0+"$"),b0=["material","materials","bones","map"],Do=["__proto__","constructor","prototype"],Ah=class{constructor(t,e,n){let i=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(t){let e=M0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);b0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Do.includes(n)||Do.includes(e.objectIndex)||Do.includes(i)||Do.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Ah;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yy=new Float32Array(1);var lu=class lu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};lu.prototype.isMatrix2=!0;var Eh=lu;function iu(s,t,e,n){let i=S0(n);switch(e){case Yh:return s*t;case Cr:return s*t/i.components*i.byteLength;case Sl:return s*t/i.components*i.byteLength;case ys:return s*t*2/i.components*i.byteLength;case wl:return s*t*2/i.components*i.byteLength;case Zh:return s*t*3/i.components*i.byteLength;case si:return s*t*4/i.components*i.byteLength;case Tl:return s*t*4/i.components*i.byteLength;case Pa:case La:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Da:case Na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:case Rl:return Math.max(s,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(s,8)*Math.max(t,8)/2;case Il:case Pl:case Dl:case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Ua:case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Kl:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ql:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Fa:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S0(s){switch(s){case Jn:case Hh:return{byteLength:1,components:1};case Er:case Wh:case On:return{byteLength:2,components:1};case Ml:case bl:return{byteLength:2,components:4};case Kn:case _l:case wn:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function T0(s){let t=new WeakMap;function e(l,c){let u=l.array,p=l.usage,d=u.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,u,p),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let p=c.array,d=c.updateRanges;if(s.bindBuffer(u,l),d.length===0)s.bufferSubData(u,0,p);else{d.sort(i);let f=0;for(let m=1;m<d.length;m++){let v=d[f],h=d[m];h.start<=v.start+v.count+1?v.count=Math.max(v.count,h.start+h.count-v.start):(++f,d[f]=h)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let h=d[m];s.bufferSubData(u,h.start*p.BYTES_PER_ELEMENT,p,h.start,h.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,B0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,k0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,J0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ug=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_x=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ox=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$x=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ev=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ne={alphahash_fragment:A0,alphahash_pars_fragment:E0,alphamap_fragment:C0,alphamap_pars_fragment:R0,alphatest_fragment:I0,alphatest_pars_fragment:P0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:N0,batching_vertex:U0,begin_vertex:F0,beginnormal_vertex:z0,bsdfs:O0,iridescence_fragment:B0,bumpmap_pars_fragment:k0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:W0,color_fragment:q0,color_pars_fragment:X0,color_pars_vertex:Y0,color_vertex:Z0,common:$0,defaultnormal_vertex:J0,displacementmap_pars_vertex:K0,displacementmap_vertex:j0,emissivemap_fragment:Q0,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:xg,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:hg,fog_pars_fragment:ug,gradientmap_pars_fragment:fg,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:vg,lights_toon_pars_fragment:yg,lights_phong_fragment:_g,lights_phong_pars_fragment:Mg,lights_physical_fragment:bg,lights_physical_pars_fragment:Sg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ng,map_particle_pars_fragment:Ug,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Gg,normal_fragment_begin:Hg,normal_fragment_maps:Wg,normal_pars_fragment:qg,normal_pars_vertex:Xg,normal_vertex:Yg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:jg,opaque_fragment:Qg,packing:tx,premultiplied_alpha_fragment:ex,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:sx,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:hx,skinbase_vertex:ux,skinning_pars_vertex:fx,skinning_vertex:dx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:xx,tonemapping_pars_fragment:vx,transmission_fragment:yx,transmission_pars_fragment:_x,uv_pars_fragment:Mx,uv_pars_vertex:bx,uv_vertex:Sx,worldpos_vertex:wx,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Ex,backgroundCube_frag:Cx,cube_vert:Rx,cube_frag:Ix,depth_vert:Px,depth_frag:Lx,distance_vert:Dx,distance_frag:Nx,equirect_vert:Ux,equirect_frag:Fx,linedashed_vert:zx,linedashed_frag:Ox,meshbasic_vert:Bx,meshbasic_frag:kx,meshlambert_vert:Vx,meshlambert_frag:Gx,meshmatcap_vert:Hx,meshmatcap_frag:Wx,meshnormal_vert:qx,meshnormal_frag:Xx,meshphong_vert:Yx,meshphong_frag:Zx,meshphysical_vert:$x,meshphysical_frag:Jx,meshtoon_vert:Kx,meshtoon_frag:jx,points_vert:Qx,points_frag:tv,shadow_vert:ev,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},Va=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ha(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ps(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Bs});r.uniforms.tEquirect.value=e;let a=new Qt(i,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Oe),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Qt(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qi||t.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(s,t,e){return new Va(s,{minFilter:Mi,generateMipmaps:t,type:On,colorSpace:Ns,depthBuffer:e})}function Ir(s,t,e){return new Re({name:s,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:gn,blending:Bs,depthTest:!1,depthWrite:!1})}function Ld(s){return Ir(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Dd(s){return Ir(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rv=256,Nd=256,av=512,uu=class{constructor(t){this._cubeMapGenerator=new ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(nc(6/r),16),rv),o=Math.min(2*a,Nd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oc(a,!1,!1),n.texture.minFilter=Oe);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ov());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Qi||t.mapping===vs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nc(i),Nd),av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ov(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Vi={basic:{uniforms:Tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Tn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Tn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Tn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Tn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Tn([bt.points,bt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Tn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Tn([bt.common,bt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Tn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Tn([bt.sprite,bt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Tn([bt.common,bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Tn([bt.lights,bt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Vi.physical={uniforms:Tn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var sc={r:0,b:0,g:0},lv=new qt,tp=new Zt;tp.set(-1,0,0,0,1,0,0,0,1);function cv(s,t,e,n,i,r){let a=new Xt(0),o=i===!0?0:1,l,c,u=null,p=0,d=null,f=new WeakMap,m=null;function v(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Qi||x===vs||x===Ra||x===Ia)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=h(S):M=t.get(M)}return M}function h(S){let M=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==w){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new uu(s)),x.renderTarget=m.fromTexture(M,w,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(S){let M=!1,x=v(S);x===null?_(a,o):x&&x.isColor&&(_(x,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(S,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new ps(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Gs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tp),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ce,(u!==x||p!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,d=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new Zn(2,2),new Re({name:"BackgroundMaterial",uniforms:Gs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,d=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,M){S.getRGB(sc,tu(s)),e.buffers.color.setClear(sc.r,sc.g,sc.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:g,addToRenderList:y,dispose:b}}function hv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(I,F,D,U,B){let k=!1,N=p(I,U,D,F);r!==N&&(r=N,c(r.object)),k=f(I,U,D,B),k&&m(I,U,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,b(I,F,D,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function p(I,F,D,U){let B=U.wireframe===!0,k=n[F.id];k===void 0&&(k={},n[F.id]=k);let N=I.isInstancedMesh===!0?I.id:0,q=k[N];q===void 0&&(q={},k[N]=q);let V=q[D.id];V===void 0&&(V={},q[D.id]=V);let Z=V[B];return Z===void 0&&(Z=d(l()),V[B]=Z),Z}function d(I){let F=[],D=[],U=[];for(let B=0;B<e;B++)F[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:U,object:I,attributes:{},index:null}}function f(I,F,D,U){let B=r.attributes,k=F.attributes,N=0,q=D.getAttributes();for(let V in q)if(q[V].location>=0){let tt=B[V],ot=k[V];if(ot===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function m(I,F,D,U){let B={},k=F.attributes,N=0,q=D.getAttributes();for(let V in q)if(q[V].location>=0){let tt=k[V];tt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),B[V]=ot,N++}r.attributes=B,r.attributesNum=N,r.index=U}function v(){let I=r.newAttributes;for(let F=0,D=I.length;F<D;F++)I[F]=0}function h(I){g(I,0)}function g(I,F){let D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[I]=1,U[I]===0&&(s.enableVertexAttribArray(I),U[I]=1),B[I]!==F&&(s.vertexAttribDivisor(I,F),B[I]=F)}function y(){let I=r.newAttributes,F=r.enabledAttributes;for(let D=0,U=F.length;D<U;D++)F[D]!==I[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function _(I,F,D,U,B,k,N){N===!0?s.vertexAttribIPointer(I,F,D,B,k):s.vertexAttribPointer(I,F,D,U,B,k)}function b(I,F,D,U){v();let B=U.attributes,k=D.getAttributes(),N=F.defaultAttributeValues;for(let q in k){let V=k[q];if(V.location>=0){let Z=B[q];if(Z===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let tt=Z.normalized,ot=Z.itemSize,It=t.get(Z);if(It===void 0)continue;let X=It.buffer,rt=It.type,xt=It.bytesPerElement,Rt=rt===s.INT||rt===s.UNSIGNED_INT||Z.gpuType===_l;if(Z.isInterleavedBufferAttribute){let ct=Z.data,Pt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Ee=Z.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Ut=0;Ut<V.locationSize;Ut++)g(V.location+Ut,ct.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ut=0;Ut<V.locationSize;Ut++)h(V.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Ut=0;Ut<V.locationSize;Ut++)_(V.location+Ut,ot/V.locationSize,rt,tt,Pt*xt,(Ee+ot/V.locationSize*Ut)*xt,Rt)}else{if(Z.isInstancedBufferAttribute){for(let ct=0;ct<V.locationSize;ct++)g(V.location+ct,Z.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ct=0;ct<V.locationSize;ct++)h(V.location+ct);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ct=0;ct<V.locationSize;ct++)_(V.location+ct,ot/V.locationSize,rt,tt,ot*xt,ot/V.locationSize*ct*xt,Rt)}}else if(N!==void 0){let tt=N[q];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(V.location,tt);break;case 3:s.vertexAttrib3fv(V.location,tt);break;case 4:s.vertexAttrib4fv(V.location,tt);break;default:s.vertexAttrib1fv(V.location,tt)}}}}y()}function S(){R();for(let I in n){let F=n[I];for(let D in F){let U=F[D];for(let B in U){let k=U[B];for(let N in k)u(k[N].object),delete k[N];delete U[B]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let D in F){let U=F[D];for(let B in U){let k=U[B];for(let N in k)u(k[N].object),delete k[N];delete U[B]}}delete n[I.id]}function x(I){for(let F in n){let D=n[F];for(let U in D){let B=D[U];if(B[I.id]===void 0)continue;let k=B[I.id];for(let N in k)u(k[N].object),delete k[N];delete B[I.id]}}}function w(I){for(let F in n){let D=n[F],U=I.isInstancedMesh===!0?I.id:0,B=D[U];if(B!==void 0){for(let k in B){let N=B[k];for(let q in N)u(N[q].object),delete N[q];delete B[k]}delete D[U],Object.keys(D).length===0&&delete n[F]}}}function R(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:h,disableUnusedAttributes:y}}function uv(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==si&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Jn&&x!==wn&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),h=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:h,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,maxSamples:S,samples:M}}function dv(s){let t=this,e=null,n=0,i=!1,r=!1,a=new vi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||i;return i=d,n=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=u(p,d,0)},this.setState=function(p,d,f){let m=p.clippingPlanes,v=p.clipIntersection,h=p.clipShadows,g=s.get(p);if(!i||m===null||m.length===0||r&&!h)r?u(null):c();else{let y=r?0:n,_=y*4,b=g.clippingState||null;l.value=b,b=u(m,d,_,f);for(let S=0;S!==_;++S)b[S]=e[S];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,d,f,m){let v=p!==null?p.length:0,h=null;if(v!==0){if(h=l.value,m!==!0||h===null){let g=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(h===null||h.length<g)&&(h=new Float32Array(g));for(let _=0,b=f;_!==v;++_,b+=4)a.copy(p[_]).applyMatrix4(y,o),a.normal.toArray(h,b),h[b+3]=a.constant}l.value=h,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,h}}var Ud=256,pv=3,mv=20,ep=256,np=16,gv=3,xv=new P,vv=new Xt,lc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=xv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(vv));let h=new Tr(n,i,u);return h.position.copy(o),h.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ud,nc(t))}_fromTexture(t,e){t.mapping===Qi||t.mapping===vs?this._setSize(t.image.length===0?Ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=oc(t,!1,!1),n=Math.log2(t)-pv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yv(),this._integrationMaterial=_v());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/np);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-gv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ep*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function yv(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _v(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:np}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mv(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bv(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ra||f===Ia)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Va(m.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Ra||f===Ia,v=f===Qi||f===vs;if(m||v){let h=e.get(d),g=h!==void 0?h.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new lc(s)),h=m?n.fromEquirectangular(d,h):n.fromCubemap(d,h),h.texture.pmremVersion=d.pmremVersion,e.set(d,h),h.texture;if(h!==void 0)return h.texture;{let y=d.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new lc(s)),h=m?n.fromEquirectangular(d):n.fromCubemap(d),h.texture.pmremVersion=d.pmremVersion,e.set(d,h),d.addEventListener("dispose",u),h.texture):null}}}return d}function o(d,f){return f===Ra?d.mapping=Qi:f===Ia&&(d.mapping=vs),d}function l(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function Sv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ni("WebGLRenderer: "+n+" extension not supported."),i}}}function wv(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let h in m.attributes)t.remove(m.attributes[h]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(m){let v=m.attributes;for(let h in v)t.update(v[h],s.ARRAY_BUFFER)}function p(m){let v=m.index,h=m.attributes.position,g=0;if(h===void 0)return;let y=v!==null?v.count:h.count-1,_=h.count>=65535?aa:ra,b=new _(Math.ceil(y/3)*6,1),S=b.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,R=0;w<y;w+=3){let E=x[w+0],I=x[w+1],F=x[w+2];S[R++]=E,S[R++]=I,S[R++]=I,S[R++]=F,S[R++]=F,S[R++]=E}}else{g=h.version;for(let x=0,w=0;x<y;x+=3){let R=x+0,E=x+1,I=x+2;S[w++]=R,S[w++]=E,S[w++]=E,S[w++]=I,S[w++]=I,S[w++]=R}}b.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,b)}function d(m){let v=r.get(m);if(v){let h=m.index;h!==null&&v.version<h.version&&p(m)}else p(m);return r.get(m)}function f(){for(let m in i){let v=i[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Tv(s,t,e){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){s.drawElements(n,d,r,p*a),e.update(d,n,1)}function c(p,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,p*a,f),e.update(d,n,f))}function u(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let v=0;for(let h=0;h<f;h++)v+=d[h];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Av(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ev(s,t,e){let n=new WeakMap,i=new ce;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==p){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let b=o.attributes.position.count*_,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*p),x=new na(M,b,S,p);x.type=wn,x.needsUpdate=!0;let w=_*4;for(let E=0;E<p;E++){let I=h[E],F=g[E],D=y[E],U=b*S*4*E;for(let B=0;B<I.count;B++){let k=B*w;f===!0&&(i.fromBufferAttribute(I,B),M[U+k+0]=i.x,M[U+k+1]=i.y,M[U+k+2]=i.z,M[U+k+3]=0),m===!0&&(i.fromBufferAttribute(F,B),M[U+k+4]=i.x,M[U+k+5]=i.y,M[U+k+6]=i.z,M[U+k+7]=0),v===!0&&(i.fromBufferAttribute(D,B),M[U+k+8]=i.x,M[U+k+9]=i.y,M[U+k+10]=i.z,M[U+k+11]=D.itemSize===4?i.w:1)}}d={count:p,texture:x,size:new st(b,S)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Cv(s,t,e,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Rv={[Nh]:"LINEAR_TONE_MAPPING",[Uh]:"REINHARD_TONE_MAPPING",[Fh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function Iv(s,t,e,n,i,r){let a=new Je(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ye;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let p=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(u,p),f=new wr(-1,1,1,-1,0,1),m=null,v=null,h=!1,g,y=null,_=[],b=!1,S=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let w=0;w<_.length;w++){let R=_[w];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){_=M,b=_.length>0&&_[0].isRenderPass===!0;let x=a.width,w=a.height;_.length>0&&o===null&&(o=new Je(x,w,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new Je(x,w,{type:On,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&_.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new _i(x,w),r===!0&&(c.format=Bi,c.type=Vs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<_.length;E++){let I=_[E];I.setSize&&I.setSize(x,w),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,x){if(h||M.toneMapping===ii&&_.length===0)return!1;if(y=x,x!==null){let w=x.width,R=x.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ii,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,h=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let R=a,E=o;for(let I=0;I<_.length;I++){let F=_[I];F.enabled!==!1&&(F.render(M,E,R,w),F.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,p.defines={},xe.getTransfer(m)===Ce&&(p.defines.SRGB_TRANSFER="");let I=Rv[v];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(y),M.render(d,f),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var ip=new Un,sp=new _i(1,1),rp=new ua(1),ap=new na,op=new Zo,lp=new ha,Fd=[],zd=[],Od=new Float32Array(16),Bd=new Float32Array(9),kd=new Float32Array(4);function Pr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Fd[i];if(r===void 0&&(r=new Float32Array(i),Fd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function on(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ln(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hc(s,t){let e=zd[t];e===void 0&&(e=new Int32Array(t),zd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Pv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2fv(this.addr,t),ln(e,t)}}function Dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;s.uniform3fv(this.addr,t),ln(e,t)}}function Nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4fv(this.addr,t),ln(e,t)}}function Uv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;kd.set(n),s.uniformMatrix2fv(this.addr,!1,kd),ln(e,n)}}function Fv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Bd.set(n),s.uniformMatrix3fv(this.addr,!1,Bd),ln(e,n)}}function zv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Od.set(n),s.uniformMatrix4fv(this.addr,!1,Od),ln(e,n)}}function Ov(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2iv(this.addr,t),ln(e,t)}}function kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3iv(this.addr,t),ln(e,t)}}function Vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4iv(this.addr,t),ln(e,t)}}function Gv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2uiv(this.addr,t),ln(e,t)}}function Wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3uiv(this.addr,t),ln(e,t)}}function qv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4uiv(this.addr,t),ln(e,t)}}function uc(s){return s.version===0&&(s.compareFunction=Kh,s.needsUpdate=!0),s}function Xv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uc(sp):r=ip,e.setTexture2D(t||r,i)}function Yv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||op,i)}function Zv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uc(rp):r=lp,e.setTextureCube(t||r,i)}function $v(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ap,i)}function Jv(s){switch(s){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Nv;case 35674:return Uv;case 35675:return Fv;case 35676:return zv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Hv;case 36295:return Wv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return $v}}function Kv(s,t){s.uniform1fv(this.addr,t)}function jv(s,t){let e=Pr(t,this.size,2);s.uniform2fv(this.addr,e)}function Qv(s,t){let e=Pr(t,this.size,3);s.uniform3fv(this.addr,e)}function t1(s,t){let e=Pr(t,this.size,4);s.uniform4fv(this.addr,e)}function e1(s,t){let e=Pr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function n1(s,t){let e=Pr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function i1(s,t){let e=Pr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function s1(s,t){s.uniform1iv(this.addr,t)}function r1(s,t){s.uniform2iv(this.addr,t)}function a1(s,t){s.uniform3iv(this.addr,t)}function o1(s,t){s.uniform4iv(this.addr,t)}function l1(s,t){s.uniform1uiv(this.addr,t)}function c1(s,t){s.uniform2uiv(this.addr,t)}function h1(s,t){s.uniform3uiv(this.addr,t)}function u1(s,t){s.uniform4uiv(this.addr,t)}function f1(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=uc(sp):a=ip;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function d1(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||op,r[a])}function p1(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=uc(rp):a=lp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function m1(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);on(n,r)||(s.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ap,r[a])}function g1(s){switch(s){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return a1;case 35669:case 35673:return o1;case 5125:return l1;case 36294:return c1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jv(e.type)}},du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g1(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Vd(s,t){s.seq.push(t),s.map[t.id]=t}function x1(s,t,e){let n=s.name,i=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Vd(e,c===void 0?new fu(o,s,t):new du(o,s,t));break}else{let p=e.map[o];p===void 0&&(p=new pu(o),Vd(e,p)),e=p}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);x1(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Gd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var v1=37297,y1=0;function _1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hd=new Zt;function M1(s){xe._getMatrix(Hd,xe.workingColorSpace,s);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case jr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_1(s.getShaderSource(t),o)}else return r}function b1(s,t){let e=M1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S1={[Nh]:"Linear",[Uh]:"Reinhard",[Fh]:"Cineon",[zh]:"ACESFilmic",[Bh]:"AgX",[kh]:"Neutral",[Oh]:"Custom"};function w1(s,t){let e=S1[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new P;function T1(){xe.getLuminanceCoefficients(rc);let s=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function E1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ka(s){return s!==""}function qd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(s){return s.replace(R1,I1)}function I1(s,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}var P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(s){return s.replace(P1,L1)}function L1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var D1={[Ca]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function N1(s){return D1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U1={[vs]:"ENVMAP_MODE_REFRACTION"};function F1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":U1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z1={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function O1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":z1[s.combine]||"ENVMAP_BLENDING_NONE"}function B1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=N1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=F1(e),p=O1(e),d=A1(e),f=E1(r),m=i.createProgram(),v,h,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ka).join(`
`),v.length>0&&(v+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ka).join(`
`),h.length>0&&(h+=`
`)):(v=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),h=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ne.tonemapping_pars_fragment:"",e.toneMapping!==ii?w1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,b1("linearToOutputTexel",e.outputColorSpace),T1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),a=mu(a),a=qd(a,e),a=Xd(a,e),o=mu(o),o=qd(o,e),o=Xd(o,e),a=Yd(a),o=Yd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,h=["#define varying in",e.glslVersion===Oa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=g+v+a,_=g+h+o,b=Gd(i,i.VERTEX_SHADER,y),S=Gd(i,i.FRAGMENT_SHADER,_);i.attachShader(m,b),i.attachShader(m,S),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function M(E){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(b)||"",D=i.getShaderInfoLog(S)||"",U=I.trim(),B=F.trim(),k=D.trim(),N=!0,q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,b,S);else{let V=Wd(i,b,"vertex"),Z=Wd(i,S,"fragment");Gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+V+`
`+Z)}else U!==""?kt("WebGLProgram: Program Info Log:",U):(B===""||k==="")&&(q=!1);q&&(E.diagnostics={runnable:N,programLog:U,vertexShader:{log:B,prefix:v},fragmentShader:{log:k,prefix:h}})}i.deleteShader(b),i.deleteShader(S),x=new Rr(i,m),w=C1(i,m)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(m,v1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var k1=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xu(t),e.set(t,n)),n}},xu=class{constructor(t){this.id=k1++,this.code=t,this.usedTimes=0}};function V1(s){return s===ys||s===Ua||s===Fa}function G1(s,t,e,n,i,r){let a=new ia,o=new gu,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,R,E,I,F){let D=E.fog,U=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||B,k),q=d[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&kt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,tt=Z!==void 0?Z.length:0,ot=0;U.morphAttributes.position!==void 0&&(ot=1),U.morphAttributes.normal!==void 0&&(ot=2),U.morphAttributes.color!==void 0&&(ot=3);let It,X,rt,xt;if(q){let Mt=Vi[q];It=Mt.vertexShader,X=Mt.fragmentShader}else{It=x.vertexShader,X=x.fragmentShader;let Mt=o.getVertexShaderStage(x),ee=o.getFragmentShaderStage(x);o.update(x,Mt,ee),rt=Mt.id,xt=ee.id}let Rt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),Pt=I.isInstancedMesh===!0,Ee=I.isBatchedMesh===!0,Ut=!!x.map,jt=!!x.matcap,de=!!N,Q=de&&N.isPMREMTexture===!0,ft=!!x.aoMap,lt=!!x.lightMap,Tt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Kt=!!x.displacementMap,Ft=!!x.emissiveMap,ae=!!x.metalnessMap,me=!!x.roughnessMap,Me=x.anisotropy>0,O=x.clearcoat>0,en=x.diffuseRoughness>0,oe=x.dispersion>0,Fe=x.retroreflectivity>0,ht=x.iridescence>0,Ze=x.sheen>0,Vt=x.transmission>0,Jt=Me&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,et=en&&!!x.diffuseRoughnessMap,j=ht&&!!x.iridescenceMap,ut=ht&&!!x.iridescenceThicknessMap,pt=Ze&&!!x.sheenColorMap,J=Ze&&!!x.sheenRoughnessMap,K=!!x.specularMap,dt=!!x.specularColorMap,At=!!x.specularIntensityMap,L=Vt&&!!x.transmissionMap,$=Vt&&!!x.thicknessMap,nt=!!x.gradientMap,at=!!x.alphaMap,yt=x.alphaTest>0,_t=!!x.alphaHash,Wt=!!x.extensions,it=ii;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(it=s.toneMapping);let te=Q?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Dt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:X,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Ee,batchingColor:Ee&&I._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&I.instanceColor!==null,instancingMorph:Pt&&I.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:jt,envMap:de,envMapMode:de&&N.mapping,envMapPMREM:Q,envMapMaxLod:Q?te.length-1:null,envMapSize:Q?te[0].width:null,aoMap:ft,lightMap:lt,bumpMap:Tt,normalMap:vt,displacementMap:Kt,emissiveMap:Ft,normalMapObjectSpace:vt&&x.normalMapType===ud,normalMapTangentSpace:vt&&x.normalMapType===$h,packedNormalMap:vt&&x.normalMapType===$h&&V1(x.normalMap.format),metalnessMap:ae,roughnessMap:me,anisotropy:Me,anisotropyMap:Jt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:en,diffuseRoughnessMap:et,dispersion:oe,retroreflection:Fe,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:Ze,sheenColorMap:pt,sheenRoughnessMap:J,specularMap:K,specularColorMap:dt,specularIntensityMap:At,transmission:Vt,transmissionMap:L,thicknessMap:$,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Oi&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:yt,alphaHash:_t,combine:x.combine,mapUv:Ut&&f(x.map.channel),aoMapUv:ft&&f(x.aoMap.channel),lightMapUv:lt&&f(x.lightMap.channel),bumpMapUv:Tt&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:Kt&&f(x.displacementMap.channel),emissiveMapUv:Ft&&f(x.emissiveMap.channel),metalnessMapUv:ae&&f(x.metalnessMap.channel),roughnessMapUv:me&&f(x.roughnessMap.channel),anisotropyMapUv:Jt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:dt&&f(x.specularColorMap.channel),specularIntensityMapUv:At&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:at&&f(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(vt||Me),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ut||at),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ct,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ot,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ke,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(h(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function h(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=d[x.type],R;if(w){let E=Vi[w];R=Rd.clone(E.uniforms)}else R=x.uniforms;return R}function _(x,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new B1(s,w,x,i),c.push(R),u.set(w,R)),R}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:M}}function H1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function W1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function $d(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,h,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:h,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=h,y.group=g),t++,y}function l(d,f,m,v,h,g,y){y.reversedDepth===!0&&(h=-h);let _=o(d,f,m,v,h,g);m.transmission>0?n.push(_):m.transparent===!0?i.push(_):e.push(_)}function c(d,f,m,v,h,g){let y=o(d,f,m,v,h,g);m.transmission>0?n.unshift(y):m.transparent===!0?i.unshift(y):e.unshift(y)}function u(d,f){e.length>1&&e.sort(d||W1),n.length>1&&n.sort(f||$d),i.length>1&&i.sort(f||$d)}function p(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:p,sort:u}}function q1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Jd,s.set(n,[a])):i>=r.length?(a=new Jd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function X1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Xt};break;case"SpotLight":e={position:new P,direction:new P,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Y1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Z1=0;function $1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function J1(s){let t=new X1,e=Y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new qt,a=new qt;function o(c){let u=0,p=0,d=0,f=0,m=0,v=0,h=0,g=0,y=0,_=0,b=0,S=0,M=0,x=0,w=0,R=0;c.sort($1);for(let I=0,F=c.length;I<F;I++){let D=c[I],U=D.color,B=D.intensity,k=D.distance,N=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ys?N=D.shadow.map.texture:N=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*B,p+=U.g*B,d+=U.b*B;else if(D.isSunLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,Z=e.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=N;let tt=V.getViewportCount();for(let ot=0;ot<tt;ot++)n.sunShadowMatrix[v+ot]=V.getMatrix(ot),n.sunShadowCascade[v+ot]=V._cascadeData[ot];v+=tt,m++}n.sun[f]=q,f++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,Z=e.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.directionalShadow[h]=Z,n.directionalShadowMap[h]=N,n.directionalShadowMatrix[h]=D.shadow.matrix,S++}n.directional[h]=q,h++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(U).multiplyScalar(B),q.distance=k,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[y]=q;let V=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,V.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=V.matrix,D.castShadow){let Z=e.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=N,x++}y++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(U).multiplyScalar(B),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=q,_++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let V=D.shadow,Z=e.get(D);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=q,g++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(B),q.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[b]=q,b++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==h||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==_||E.hemiLength!==b||E.numSunShadows!==m||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=h,n.spot.length=y,n.rectArea.length=_,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=h,E.pointLength=g,E.spotLength=y,E.rectAreaLength=_,E.hemiLength=b,E.numSunShadows=m,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=w,n.version=Z1++)}function l(c,u){let p=0,d=0,f=0,m=0,v=0,h=0,g=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let b=c[y];if(b.isSunLight){let S=n.sun[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),p++}else if(b.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),d++}else if(b.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let S=n.hemi[h];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),h++}}}return{setup:o,setupView:l,state:n}}function Kd(s){let t=new J1(s),e=[],n=[],i=[];function r(p){u.camera=p,e.length=0,n.length=0,i.length=0}function a(p){p.isLightProbeGrid?i.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),i.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Kd(s),t.set(i,[o])):r>=a.length?(o=new Kd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var j1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ty=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],ey=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],jd=new qt,Ba=new P,hu=new P;function ny(s,t,e){let n=new Ji,i=new st,r=new st,a=new ce,o=new rl,l=new al,c={},u=e.maxTextureSize,p={[zi]:gn,[gn]:zi,[Ke]:Ke},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:j1,fragmentShader:Q1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ye;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qt(m,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let g=this.type;this.render=function(M,x,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;this.type===Vf&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let R=s.getRenderTarget(),E=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Bs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=M.length;U<B;U++){let k=M[U],N=k.shadow;if(N===void 0){kt("WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let q=N.getFrameExtents();i.multiply(q),r.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/q.x),i.x=r.x*q.x,N.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/q.y),i.y=r.y*q.y,N.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(N.camera._reversedDepth=V,N.map===null||D===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ar){if(k.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Je(i.x,i.y,{format:ys,type:On,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),N.map.texture.name=k.name+".shadowMap",N.map.depthTexture=new _i(i.x,i.y,wn),N.map.depthTexture.name=k.name+".shadowMapDepth",N.map.depthTexture.format=Ui,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=He,N.map.depthTexture.magFilter=He}else k.isPointLight?(N.map=new Va(i.x),N.map.depthTexture=new ua(i.x,Kn)):(N.map=new Je(i.x,i.y),N.map.depthTexture=new _i(i.x,i.y,Kn)),N.map.depthTexture.name=k.name+".shadowMap",N.map.depthTexture.format=Ui,this.type===Ca?(N.map.depthTexture.compareFunction=V?Jh:za,N.map.depthTexture.minFilter=Oe,N.map.depthTexture.magFilter=Oe):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=He,N.map.depthTexture.magFilter=He);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==i.x||N.map.height!==i.y)&&N.map.setSize(i.x,i.y);let Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();k.isPointLight!==!0&&N.updateMatrices(k,w);let tt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let ot=0;ot<Z;ot++){let It=N.getCamera(ot);if(k.isPointLight){let X=N.camera,rt=N.matrix,xt=k.distance||X.far;xt!==X.far&&(X.far=xt,X.updateProjectionMatrix()),Ba.setFromMatrixPosition(k.matrixWorld),X.position.copy(Ba),hu.copy(X.position),hu.add(ty[ot]),X.up.copy(ey[ot]),X.lookAt(hu),X.updateMatrixWorld(),rt.makeTranslation(-Ba.x,-Ba.y,-Ba.z),jd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),N._frustum.setFromProjectionMatrix(jd,X.coordinateSystem,X.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)s.setRenderTarget(N.map,ot),s.clear();else{ot===0&&(s.setRenderTarget(N.map),s.clear());let X=N.getViewport(ot);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),F.viewport(a)}n=N.getFrustum(ot),b(x,w,It,k,tt,this.type)}N.isPointLightShadow!==!0&&this.type===Ar&&y(N,w),N.needsUpdate=!1}g=this.type,h.needsUpdate=!1,s.setRenderTarget(R,E,I)};function y(M,x){let w=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Je(i.x,i.y,{format:ys,type:On}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,w,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,w,f,v,null)}function _(M,x,w,R){let E=null,I=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=E.uuid,D=x.uuid,U=c[F];U===void 0&&(U={},c[F]=U);let B=U[D];B===void 0&&(B=E.clone(),U[D]=B,x.addEventListener("dispose",S)),E=B}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Ar?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:p[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=s.properties.get(E);F.light=w}return E}function b(M,x,w,R,E,I){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Ar)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let U=t.update(M),B=M.material;if(Array.isArray(B)){let k=U.groups;for(let N=0,q=k.length;N<q;N++){let V=k[N],Z=B[V.materialIndex];if(Z&&Z.visible){let tt=_(M,Z,R,I);M.onBeforeShadow(s,M,x,w,U,tt,V),s.renderBufferDirect(w,null,U,tt,M,V),M.onAfterShadow(s,M,x,w,U,tt,V)}}}else if(B.visible){let k=_(M,B,R,I);M.onBeforeShadow(s,M,x,w,U,k,null),s.renderBufferDirect(w,null,U,k,M,null),M.onAfterShadow(s,M,x,w,U,k,null)}}let D=M.children;for(let U=0,B=D.length;U<B;U++)b(D[U],x,w,R,E,I)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function iy(s,t){function e(){let L=!1,$=new ce,nt=null,at=new ce(0,0,0,0);return{setMask:function(yt){nt!==yt&&!L&&(s.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){L=yt},setClear:function(yt,_t,Wt,it,te){te===!0&&(yt*=it,_t*=it,Wt*=it),$.set(yt,_t,Wt,it),at.equals($)===!1&&(s.clearColor(yt,_t,Wt,it),at.copy($))},reset:function(){L=!1,nt=null,at.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,nt=null,at=null,yt=null;return{setReversed:function(_t){if($!==_t){let Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),$=_t;let it=yt;yt=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(_t){_t?ct(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!L&&(s.depthMask(_t),nt=_t)},setFunc:function(_t){if($&&(_t=Md[_t]),at!==_t){switch(_t){case Fo:s.depthFunc(s.NEVER);break;case zo:s.depthFunc(s.ALWAYS);break;case Oo:s.depthFunc(s.LESS);break;case pr:s.depthFunc(s.LEQUAL);break;case Bo:s.depthFunc(s.EQUAL);break;case ko:s.depthFunc(s.GEQUAL);break;case Vo:s.depthFunc(s.GREATER);break;case Go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=_t}},setLocked:function(_t){L=_t},setClear:function(_t){yt!==_t&&(yt=_t,$&&(_t=1-_t),s.clearDepth(_t))},reset:function(){L=!1,nt=null,at=null,yt=null,$=!1}}}function i(){let L=!1,$=null,nt=null,at=null,yt=null,_t=null,Wt=null,it=null,te=null;return{setTest:function(Dt){L||(Dt?ct(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(Dt){$!==Dt&&!L&&(s.stencilMask(Dt),$=Dt)},setFunc:function(Dt,Mt,ee){(nt!==Dt||at!==Mt||yt!==ee)&&(s.stencilFunc(Dt,Mt,ee),nt=Dt,at=Mt,yt=ee)},setOp:function(Dt,Mt,ee){(_t!==Dt||Wt!==Mt||it!==ee)&&(s.stencilOp(Dt,Mt,ee),_t=Dt,Wt=Mt,it=ee)},setLocked:function(Dt){L=Dt},setClear:function(Dt){te!==Dt&&(s.clearStencil(Dt),te=Dt)},reset:function(){L=!1,$=null,nt=null,at=null,yt=null,_t=null,Wt=null,it=null,te=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,u={},p={},d={},f=new WeakMap,m=[],v=null,h=!1,g=null,y=null,_=null,b=null,S=null,M=null,x=null,w=new Xt(0,0,0),R=0,E=!1,I=null,F=null,D=null,U=null,B=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=q>=2);let Z=null,tt={},ot=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),X=new ce().fromArray(ot),rt=new ce().fromArray(It);function xt(L,$,nt,at){let yt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(L,_t),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<nt;Wt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D($+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return _t}let Rt={};Rt[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(pr),vt(!1),Kt(Ch),ct(s.CULL_FACE),lt(Bs);function ct(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function Pt(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function Ee(L,$){return L===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===$&&d[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),d[s.DRAW_FRAMEBUFFER]=$,d[s.READ_FRAMEBUFFER]=$,!0):d[L]===$?!1:(s.bindFramebuffer(L,$),d[L]=$,!0)}function Ut(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),d[L]||null}function jt(L,$){let nt=m,at=!1;if(L){nt=f.get($),nt===void 0&&(nt=[],f.set($,nt));let yt=L.textures;if(nt.length!==yt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Wt=yt.length;_t<Wt;_t++)nt[_t]=s.COLOR_ATTACHMENT0+_t;nt.length=yt.length,at=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,at=!0);at&&s.drawBuffers(nt)}function de(L){return v!==L?(s.useProgram(L),v=L,!0):!1}let Q={[ks]:s.FUNC_ADD,[Hf]:s.FUNC_SUBTRACT,[Wf]:s.FUNC_REVERSE_SUBTRACT};Q[qf]=s.MIN,Q[Xf]=s.MAX;let ft={[Yf]:s.ZERO,[Zf]:s.ONE,[$f]:s.SRC_COLOR,[Ph]:s.SRC_ALPHA,[ed]:s.SRC_ALPHA_SATURATE,[Qf]:s.DST_COLOR,[Kf]:s.DST_ALPHA,[Jf]:s.ONE_MINUS_SRC_COLOR,[Lh]:s.ONE_MINUS_SRC_ALPHA,[td]:s.ONE_MINUS_DST_COLOR,[jf]:s.ONE_MINUS_DST_ALPHA,[nd]:s.CONSTANT_COLOR,[id]:s.ONE_MINUS_CONSTANT_COLOR,[sd]:s.CONSTANT_ALPHA,[rd]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(L,$,nt,at,yt,_t,Wt,it,te,Dt){if(L===Bs){h===!0&&(Pt(s.BLEND),h=!1);return}if(h===!1&&(ct(s.BLEND),h=!0),L!==Gf){if(L!==g||Dt!==E){if((y!==ks||S!==ks)&&(s.blendEquation(s.FUNC_ADD),y=ks,S=ks),Dt)switch(L){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ji:s.blendFunc(s.ONE,s.ONE);break;case Rh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ih:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",L);break}else switch(L){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Rh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",L);break}_=null,b=null,M=null,x=null,w.set(0,0,0),R=0,g=L,E=Dt}return}yt=yt||$,_t=_t||nt,Wt=Wt||at,($!==y||yt!==S)&&(s.blendEquationSeparate(Q[$],Q[yt]),y=$,S=yt),(nt!==_||at!==b||_t!==M||Wt!==x)&&(s.blendFuncSeparate(ft[nt],ft[at],ft[_t],ft[Wt]),_=nt,b=at,M=_t,x=Wt),(it.equals(w)===!1||te!==R)&&(s.blendColor(it.r,it.g,it.b,te),w.copy(it),R=te),g=L,E=!1}function Tt(L,$){L.side===Ke?Pt(s.CULL_FACE):ct(s.CULL_FACE);let nt=L.side===gn;$&&(nt=!nt),vt(nt),L.blending===Oi&&L.transparent===!1?lt(Bs):lt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let at=L.stencilWrite;o.setTest(at),at&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(L){I!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),I=L)}function Kt(L){L!==Bf?(ct(s.CULL_FACE),L!==F&&(L===Ch?s.cullFace(s.BACK):L===kf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),F=L}function Ft(L){L!==D&&(N&&s.lineWidth(L),D=L)}function ae(L,$,nt){L?(ct(s.POLYGON_OFFSET_FILL),(U!==$||B!==nt)&&(U=$,B=nt,a.getReversed()&&($=-$,nt=-nt),s.polygonOffset($,nt))):Pt(s.POLYGON_OFFSET_FILL)}function me(L){L?ct(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function Me(L){L===void 0&&(L=s.TEXTURE0+k-1),Z!==L&&(s.activeTexture(L),Z=L)}function O(L,$,nt){nt===void 0&&(Z===null?nt=s.TEXTURE0+k-1:nt=Z);let at=tt[nt];at===void 0&&(at={type:void 0,texture:void 0},tt[nt]=at),(at.type!==L||at.texture!==$)&&(Z!==nt&&(s.activeTexture(nt),Z=nt),s.bindTexture(L,$||Rt[L]),at.type=L,at.texture=$)}function en(){let L=tt[Z];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function oe(){try{s.compressedTexImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Fe(){try{s.compressedTexImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function ht(){try{s.texSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Ze(){try{s.texSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Jt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function T(){try{s.texStorage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function G(){try{s.texImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function et(){try{s.texImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function j(L){return p[L]!==void 0?p[L]:s.getParameter(L)}function ut(L,$){p[L]!==$&&(s.pixelStorei(L,$),p[L]=$)}function pt(L){X.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function J(L){rt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),rt.copy(L))}function K(L,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let at=nt.get(L);at===void 0&&(at=s.getUniformBlockIndex($,L.name),s.uniformBlockBinding($,at,at),nt.set(L,at))}function dt(L,$,nt){let yt=c.get($).get(L);l[yt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,yt,nt),l[yt]=nt)}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},p={},Z=null,tt={},d={},l={},f=new WeakMap,m=[],v=null,h=!1,g=null,y=null,_=null,b=null,S=null,M=null,x=null,w=new Xt(0,0,0),R=0,E=!1,I=null,F=null,D=null,U=null,B=null,X.set(0,0,s.canvas.width,s.canvas.height),rt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Pt,bindFramebuffer:Ee,getBoundFramebuffer:Ut,drawBuffers:jt,useProgram:de,setBlending:lt,setMaterial:Tt,setFlipSided:vt,setCullFace:Kt,setLineWidth:Ft,setPolygonOffset:ae,setScissorTest:me,activeTexture:Me,bindTexture:O,unbindTexture:en,compressedTexImage2D:oe,compressedTexImage3D:Fe,texImage2D:G,texImage3D:et,pixelStorei:ut,getParameter:j,updateUBOMapping:K,uniformBlockBinding:dt,texStorage2D:C,texStorage3D:T,texSubImage2D:ht,texSubImage3D:Ze,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Jt,scissor:pt,viewport:J,reset:At}}function sy(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap,p=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return h?new OffscreenCanvas(C,T):ta("canvas")}function y(C,T,G){let et=1,j=Jt(C);if((j.width>G||j.height>G)&&(et=G/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(et*j.width),pt=Math.floor(et*j.height);d===void 0&&(d=g(ut,pt));let J=T?g(ut,pt):d;return J.width=ut,J.height=pt,J.getContext("2d").drawImage(C,0,0,ut,pt),kt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+pt+")."),J}else return"data"in C&&kt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function _(C){return C.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,T,G,et,j,ut=!1){if(C!==null){if(s[C]!==void 0)return s[C];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;et&&(pt=t.get("EXT_texture_norm16"),pt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8),G===s.UNSIGNED_SHORT&&pt&&(J=pt.R16_EXT),G===s.SHORT&&pt&&(J=pt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),T===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8),G===s.UNSIGNED_SHORT&&pt&&(J=pt.RG16_EXT),G===s.SHORT&&pt&&(J=pt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&pt&&(J=pt.RGB16_EXT),G===s.SHORT&&pt&&(J=pt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let K=ut?jr:xe.getTransfer(j);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=K===Ce?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&pt&&(J=pt.RGBA16_EXT),G===s.SHORT&&pt&&(J=pt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,T){let G;return C?T===null||T===Kn||T===Vs?G=s.DEPTH24_STENCIL8:T===wn?G=s.DEPTH32F_STENCIL8:T===Er&&(G=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===Vs?G=s.DEPTH_COMPONENT24:T===wn?G=s.DEPTH_COMPONENT32F:T===Er&&(G=s.DEPTH_COMPONENT16),G}function w(C,T){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==Oe?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,m.add(T),v.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function I(C){D(C.target)}function F(C){U(C.target)}function D(C){C.removeEventListener("dispose",I),E(C),k(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&p.delete(C)}function U(C){C.removeEventListener("dispose",F),E(C),q(C)}function B(){for(let C of m){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):D(T))}m.clear(),p.clear()}function k(C){let T=n.get(C);if(T.__webglInit===void 0)return;let G=C.source,et=f.get(G);if(et){let j=et[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&N(C),Object.keys(et).length===0&&f.delete(G)}n.remove(C)}function N(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let G=C.source,et=f.get(G);delete et[T.__cacheKey],a.memory.textures--}function q(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&D(G),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let ut=0;ut<T.__webglFramebuffer[j].length;ut++)s.deleteFramebuffer(T.__webglFramebuffer[j][ut]);else s.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)s.deleteFramebuffer(T.__webglFramebuffer[j]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=C.textures;for(let j=0,ut=et.length;j<ut;j++){let pt=n.get(et[j]);pt.__webglTexture&&(s.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(C)}let V=0;function Z(){V=0}function tt(){return V}function ot(C){V=C}function It(){let C=V;return C>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,C}function X(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function rt(C,T){let G=n.get(C);if(C.isVideoTexture&&Ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let et=C.image;if(et===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(G,C,T);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function xt(C,T){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){lt(G,C,T);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function Rt(C,T){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){lt(G,C,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function ct(C,T){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Tt(G,C,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let Pt={[Ds]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[Ho]:s.MIRRORED_REPEAT},Ee={[He]:s.NEAREST,[yl]:s.NEAREST_MIPMAP_NEAREST,[Gh]:s.NEAREST_MIPMAP_LINEAR,[Oe]:s.LINEAR,[cd]:s.LINEAR_MIPMAP_NEAREST,[Mi]:s.LINEAR_MIPMAP_LINEAR},Ut={[dd]:s.NEVER,[Kh]:s.ALWAYS,[pd]:s.LESS,[za]:s.LEQUAL,[md]:s.EQUAL,[Jh]:s.GEQUAL,[gd]:s.GREATER,[xd]:s.NOTEQUAL};function jt(C,T){let G=T.magFilter,et=T.minFilter;if(T.type===wn&&T.format!==Ui&&T.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((G!==He||et!==He&&et!==yl)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=He,et=et!==He&&et!==Oe&&T.mipmaps.length>0?yl:He),s.texParameteri(C,s.TEXTURE_WRAP_S,Pt[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Pt[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Pt[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Ee[G]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Ee[et]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===He||T.minFilter!==Gh&&T.minFilter!==Mi||T.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function de(C,T){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let et=T.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let ut=X(T);if(ut!==C.__cacheKey){j[ut]===void 0&&(j[ut]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[ut].usedTimes++;let pt=j[C.__cacheKey];pt!==void 0&&(j[C.__cacheKey].usedTimes--,pt.usedTimes===0&&N(T)),C.__cacheKey=ut,C.__webglTexture=j[ut].texture}return G}function Q(C,T,G){return Math.floor(Math.floor(C/G)/T)}function ft(C,T,G,et){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,et,T.data);else{ut.sort((At,L)=>At.start-L.start);let pt=0;for(let At=1;At<ut.length;At++){let L=ut[pt],$=ut[At],nt=L.start+L.count,at=Q($.start,T.width,4),yt=Q(L.start,T.width,4);$.start<=nt+1&&at===yt&&Q($.start+$.count-1,T.width,4)===at?L.count=Math.max(L.count,$.start+$.count-L.start):(++pt,ut[pt]=$)}ut.length=pt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let At=0,L=ut.length;At<L;At++){let $=ut[At],nt=Math.floor($.start/4),at=Math.ceil($.count/4),yt=nt%T.width,_t=Math.floor(nt/T.width),Wt=at,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(s.TEXTURE_2D,0,yt,_t,Wt,it,G,et,T.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function lt(C,T,G){let et=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=s.TEXTURE_3D);let j=de(C,T),ut=T.source;e.bindTexture(et,C.__webglTexture,s.TEXTURE0+G);let pt=n.get(ut);if(ut.version!==pt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let it=xe.getPrimaries(xe.workingColorSpace),te=T.colorSpace===ts?null:xe.getPrimaries(T.colorSpace),Dt=T.colorSpace===ts||it===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let K=y(T.image,!1,i.maxTextureSize);K=Vt(T,K);let dt=r.convert(T.format,T.colorSpace),At=r.convert(T.type),L=M(T.internalFormat,dt,At,T.normalized,T.colorSpace,T.isVideoTexture);jt(et,T);let $,nt=T.mipmaps,at=T.isVideoTexture!==!0,yt=pt.__version===void 0||j===!0,_t=ut.dataReady,Wt=w(T,K);if(T.isDepthTexture)L=x(T.format===Bi,T.type),yt&&(at?e.texStorage2D(s.TEXTURE_2D,1,L,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,L,K.width,K.height,0,dt,At,null));else if(T.isDataTexture)if(nt.length>0){at&&yt&&e.texStorage2D(s.TEXTURE_2D,Wt,L,nt[0].width,nt[0].height);for(let it=0,te=nt.length;it<te;it++)$=nt[it],at?_t&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,$.width,$.height,dt,At,$.data):e.texImage2D(s.TEXTURE_2D,it,L,$.width,$.height,0,dt,At,$.data);T.generateMipmaps=!1}else at?(yt&&e.texStorage2D(s.TEXTURE_2D,Wt,L,K.width,K.height),_t&&ft(T,K,dt,At)):e.texImage2D(s.TEXTURE_2D,0,L,K.width,K.height,0,dt,At,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){at&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,L,nt[0].width,nt[0].height,K.depth);for(let it=0,te=nt.length;it<te;it++)if($=nt[it],T.format!==si)if(dt!==null)if(at){if(_t)if(T.layerUpdates.size>0){let Dt=iu($.width,$.height,T.format,T.type);for(let Mt of T.layerUpdates){let ee=$.data.subarray(Mt*Dt/$.data.BYTES_PER_ELEMENT,(Mt+1)*Dt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,Mt,$.width,$.height,1,dt,ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,K.depth,dt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,L,$.width,$.height,K.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,K.depth,dt,At,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,L,$.width,$.height,K.depth,0,dt,At,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{at&&yt&&e.texStorage2D(s.TEXTURE_2D,Wt,L,nt[0].width,nt[0].height);for(let it=0,te=nt.length;it<te;it++)$=nt[it],T.format!==si?dt!==null?at?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,it,L,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?_t&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,$.width,$.height,dt,At,$.data):e.texImage2D(s.TEXTURE_2D,it,L,$.width,$.height,0,dt,At,$.data)}else if(T.isDataArrayTexture)if(at){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,L,K.width,K.height,K.depth),_t)if(T.layerUpdates.size>0){let it=iu(K.width,K.height,T.format,T.type);for(let te of T.layerUpdates){let Dt=K.data.subarray(te*it/K.data.BYTES_PER_ELEMENT,(te+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,K.width,K.height,1,dt,At,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,At,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,dt,At,K.data);else if(T.isData3DTexture)at?(yt&&e.texStorage3D(s.TEXTURE_3D,Wt,L,K.width,K.height,K.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,At,K.data)):e.texImage3D(s.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,dt,At,K.data);else if(T.isFramebufferTexture){if(yt)if(at)e.texStorage2D(s.TEXTURE_2D,Wt,L,K.width,K.height);else{let it=K.width,te=K.height;for(let Dt=0;Dt<Wt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,L,it,te,0,dt,At,null),it>>=1,te>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),p.add(T),it.onpaint=ee=>{let nn=ee.changedElements;for(let fi of p)nn.includes(fi.image)&&(fi.needsUpdate=!0)},it.requestPaint();return}let te;try{te=it.getElementImageDefaultSize(K)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;it.requestPaint();return}let Dt=Math.ceil(te.width),Mt=Math.ceil(te.height);if(Dt===0||Mt===0)return;(yt||C.__width!==Dt||C.__height!==Mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,Mt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Dt,C.__height=Mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Dt,height:Mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(at&&yt){let it=Jt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Wt,L,it.width,it.height)}for(let it=0,te=nt.length;it<te;it++)$=nt[it],at?_t&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,dt,At,$):e.texImage2D(s.TEXTURE_2D,it,L,dt,At,$);T.generateMipmaps=!1}else if(at){if(yt){let it=Jt(K);e.texStorage2D(s.TEXTURE_2D,Wt,L,it.width,it.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,At,K)}else e.texImage2D(s.TEXTURE_2D,0,L,dt,At,K);_(T)&&T.mipmapsAutoUpdate===!0&&b(et),pt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Tt(C,T,G){if(T.image.length!==6)return;let et=de(C,T),j=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let ut=n.get(j);if(j.version!==ut.__version||et===!0){e.activeTexture(s.TEXTURE0+G);let pt=xe.getPrimaries(xe.workingColorSpace),J=T.colorSpace===ts?null:xe.getPrimaries(T.colorSpace),K=T.colorSpace===ts||pt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let dt=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,L=[];for(let Mt=0;Mt<6;Mt++)!dt&&!At?L[Mt]=y(T.image[Mt],!0,i.maxCubemapSize):L[Mt]=At?T.image[Mt].image:T.image[Mt],L[Mt]=Vt(T,L[Mt]);let $=L[0],nt=r.convert(T.format,T.colorSpace),at=r.convert(T.type),yt=M(T.internalFormat,nt,at,T.normalized,T.colorSpace),_t=T.isVideoTexture!==!0,Wt=ut.__version===void 0||et===!0,it=j.dataReady,te=w(T,$);jt(s.TEXTURE_CUBE_MAP,T);let Dt;if(T.isDepthTexture){if(yt=x(T.format===Bi,T.type),Wt)if(_t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,$.width,$.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,$.width,$.height,0,nt,at,null)}else if(dt){_t&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,te,yt,$.width,$.height);for(let Mt=0;Mt<6;Mt++){Dt=L[Mt].mipmaps;for(let ee=0;ee<Dt.length;ee++){let nn=Dt[ee];T.format!==si?nt!==null?_t?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,nn.width,nn.height,nt,nn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,yt,nn.width,nn.height,0,nn.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,nn.width,nn.height,nt,at,nn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,yt,nn.width,nn.height,0,nt,at,nn.data)}}}else{if(Dt=T.mipmaps,_t&&Wt){Dt.length>0&&te++;let Mt=Jt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,te,yt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,L[Mt].width,L[Mt].height,nt,at,L[Mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,L[Mt].width,L[Mt].height,0,nt,at,L[Mt].data);for(let ee=0;ee<Dt.length;ee++){let fi=Dt[ee].image[Mt].image;_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,fi.width,fi.height,nt,at,fi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,yt,fi.width,fi.height,0,nt,at,fi.data)}}else{_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,nt,at,L[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,nt,at,L[Mt]);for(let ee=0;ee<Dt.length;ee++){let nn=Dt[ee];_t?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,nt,at,nn.image[Mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,yt,nt,at,nn.image[Mt])}}}_(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ut.__version=j.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function vt(C,T,G,et,j,ut){let pt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=M(G.internalFormat,pt,J,G.normalized,G.colorSpace),dt=n.get(T),At=n.get(G);if(At.__renderTarget=T,!dt.__hasExternalTextures){let L=Math.max(1,T.width>>ut),$=Math.max(1,T.height>>ut);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,ut,K,L,$,T.depth,0,pt,J,null):e.texImage2D(j,ut,K,L,$,0,pt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,At.__webglTexture,0,Fe(T)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,At.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(C,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let et=T.depthTexture,j=et&&et.isDepthTexture?et.type:null,ut=x(T.stencilBuffer,j),pt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe(T),ut,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe(T),ut,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ut,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,C)}else{let et=T.textures;for(let j=0;j<et.length;j++){let ut=et[j],pt=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),K=M(ut.internalFormat,pt,J,ut.normalized,ut.colorSpace);ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe(T),K,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe(T),K,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,K,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(C,T,G){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(T.depthTexture);j.__renderTarget=T;let ut=et?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||ut.width!==T.width||ut.height!==T.height)&&(ut.width=T.width,ut.height=T.height,T.depthTexture.needsUpdate=!0),et?ct(T.depthTexture,0):rt(T.depthTexture,0);let pt=j.__webglTexture,J=Fe(T),K=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,dt=T.depthTexture.format===Bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ui)ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,K,pt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,dt,K,pt,0);else if(T.depthTexture.format===Bi)ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,K,pt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,dt,K,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(C){let T=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=et}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)Ft(T.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],C,0):Ft(T.__webglFramebuffer,C,0);else if(G){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=s.createRenderbuffer(),Kt(T.__webglDepthbuffer[et],C,!1);else{let j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Kt(T.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function me(C,T,G){let et=n.get(C);T!==void 0&&vt(et.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&ae(C)}function Me(C){let T=C.texture,G=n.get(C),et=n.get(T);C.addEventListener("dispose",F),R(C);let j=C.textures,ut=C.isWebGLCubeRenderTarget===!0,pt=j.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=T.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)G.__webglFramebuffer[J][K]=s.createFramebuffer()}else G.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[J]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(pt)for(let J=0,K=j.length;J<K;J++){let dt=n.get(j[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ht(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];G.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let dt=r.convert(K.format,K.colorSpace),At=r.convert(K.type),L=M(K.internalFormat,dt,At,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),$=Fe(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,G.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Kt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),jt(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)vt(G.__webglFramebuffer[J][K],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else vt(G.__webglFramebuffer[J],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);_(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let J=0,K=j.length;J<K;J++){let dt=j[J],At=n.get(dt),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,At.__webglTexture),jt(L,dt),vt(G.__webglFramebuffer,C,dt,s.COLOR_ATTACHMENT0+J,L,0),_(dt)&&b(L)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),jt(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)vt(G.__webglFramebuffer[K],C,T,s.COLOR_ATTACHMENT0,J,K);else vt(G.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,J,0);_(T)?b(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ae(C)}function O(C){let T=C.textures;for(let G=0,et=T.length;G<et;G++){let j=T[G];if(_(j)&&j.mipmapsAutoUpdate===!0){let ut=S(C),pt=n.get(j).__webglTexture;e.bindTexture(ut,pt),b(ut),e.unbindTexture()}}}let en=[];function oe(C){if(C.samples>0){if(ht(C)===!1){let T=C.textures,G=C.width,et=C.height,j=s.COLOR_BUFFER_BIT,ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(C),J=T.length>1;if(J)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let At=n.get(T[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,G,et,0,0,G,et,j,s.NEAREST),l===!0&&(en.length=0,en.push(s.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&en.push(ut),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,en))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let At=n.get(T[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Fe(C){return Math.min(i.maxSamples,C.samples)}function ht(C){let T=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ze(C){let T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Vt(C,T){let G=C.colorSpace,et=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ns&&G!==ts&&(xe.getTransfer(G)===Ce?(et!==si||j!==Jn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",G)),T}function Jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=Z,this.getTextureUnits=tt,this.setTextureUnits=ot,this.setTexture2D=rt,this.setTexture2DArray=xt,this.setTexture3D=Rt,this.setTextureCube=ct,this.rebindTextures=me,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ht,this.dispose=B}function ry(s,t){function e(n,i=ts){let r,a=xe.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return s.BYTE;if(n===Wh)return s.SHORT;if(n===Er)return s.UNSIGNED_SHORT;if(n===_l)return s.INT;if(n===Kn)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===On)return s.HALF_FLOAT;if(n===Yh)return s.ALPHA;if(n===Zh)return s.RGB;if(n===si)return s.RGBA;if(n===Ui)return s.DEPTH_COMPONENT;if(n===Bi)return s.DEPTH_STENCIL;if(n===Cr)return s.RED;if(n===Sl)return s.RED_INTEGER;if(n===ys)return s.RG;if(n===wl)return s.RG_INTEGER;if(n===Tl)return s.RGBA_INTEGER;if(n===Pa||n===La||n===Da||n===Na)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ua||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===zl||n===Ol||n===Bl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Kl||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===tc||n===Fa||n===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Re({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Fi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",h=new vu,g={},y=e.getContextAttributes(),_=null,b=null,S=[],M=[],x=new st,w=null,R=null,E=new Rn;E.viewport=new ce;let I=new Rn;I.viewport=new ce;let F=[E,I],D=new xl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=S[X];return rt===void 0&&(rt=new xr,S[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=S[X];return rt===void 0&&(rt=new xr,S[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=S[X];return rt===void 0&&(rt=new xr,S[X]=rt),rt.getHandSpace()};function k(X){let rt=M.indexOf(X.inputSource);if(rt===-1)return;let xt=S[rt];xt!==void 0&&(xt.update(X.inputSource,X.frame,c||a),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",q);for(let X=0;X<S.length;X++){let rt=M[X];rt!==null&&(M[X]=null,S[X].disconnect(rt))}U=null,B=null,h.reset();for(let X in g)delete g[X];if(t.setRenderTarget(_),f=null,d=null,p=null,i=null,b=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(i,e)),p},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",N),i.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Rt=null,ct=null;y.depth&&(ct=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?Bi:Ui,Rt=y.stencil?Vs:Kn);let Pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Pt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Je(d.textureWidth,d.textureHeight,{format:si,type:Jn,depthTexture:new _i(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Je(f.framebufferWidth,f.framebufferHeight,{format:si,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),It.setContext(i),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function q(X){for(let rt=0;rt<X.removed.length;rt++){let xt=X.removed[rt],Rt=M.indexOf(xt);Rt>=0&&(M[Rt]=null,S[Rt].disconnect(xt))}for(let rt=0;rt<X.added.length;rt++){let xt=X.added[rt],Rt=M.indexOf(xt);if(Rt===-1){for(let Pt=0;Pt<S.length;Pt++)if(Pt>=M.length){M.push(xt),Rt=Pt;break}else if(M[Pt]===null){M[Pt]=xt,Rt=Pt;break}if(Rt===-1)break}let ct=S[Rt];ct&&ct.connect(xt)}}function V(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let rt=X.near,xt=X.far;h.texture!==null&&(h.depthNear>0&&(rt=h.depthNear),h.depthFar>0&&(xt=h.depthFar)),D.near=I.near=E.near=rt,D.far=I.far=E.far=xt,(U!==D.near||B!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,B=D.far),D.layers.mask=X.layers.mask|6,E.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Rt=X.parent,ct=D.cameras;V(D,Rt);for(let Pt=0;Pt<ct.length;Pt++)V(ct[Pt],Rt);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),Z(X,D,Rt)};function Z(X,rt,xt){xt===null?X.matrix.copy(rt.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(rt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=qo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(X){return g[X]};let tt=null;function ot(X,rt){if(u=rt.getViewerPose(c||a),m=rt,u!==null){let xt=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Rt=!1;xt.length!==D.cameras.length&&(D.cameras.length=0,Rt=!0);for(let Ut=0;Ut<xt.length;Ut++){let jt=xt[Ut],de=null;if(f!==null)de=f.getViewport(jt);else{let ft=p.getViewSubImage(d,jt);de=ft.viewport,Ut===0&&(t.setRenderTargetTextures(b,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(b))}let Q=F[Ut];Q===void 0&&(Q=new Rn,Q.layers.enable(Ut),Q.viewport=new ce,F[Ut]=Q),Q.matrix.fromArray(jt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(jt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(de.x,de.y,de.width,de.height),Ut===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Rt===!0&&D.cameras.push(Q)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Ut=p.getDepthInformation(xt[0]);Ut&&Ut.isValid&&Ut.texture&&h.init(Ut,i.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let Ut=0;Ut<xt.length;Ut++){let jt=xt[Ut].camera;if(jt){let de=g[jt];de||(de=new fa,g[jt]=de);let Q=p.getCameraImage(jt);de.sourceTexture=Q}}}}for(let xt=0;xt<S.length;xt++){let Rt=M[xt],ct=S[xt];Rt!==null&&ct!==void 0&&ct.update(Rt,rt,c||a)}tt&&tt(X,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}let It=new Qd;It.setAnimationLoop(ot),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},ly=new qt,cp=new Zt;cp.set(-1,0,0,0,1,0,0,0,1);function cy(s,t){function e(h,g){h.matrixAutoUpdate===!0&&h.updateMatrix(),g.value.copy(h.matrix)}function n(h,g){g.color.getRGB(h.fogColor.value,tu(s)),g.isFog?(h.fogNear.value=g.near,h.fogFar.value=g.far):g.isFogExp2&&(h.fogDensity.value=g.density)}function i(h,g,y,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(h,g):g.isMeshLambertMaterial?(r(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(h,g),p(h,g)):g.isMeshPhongMaterial?(r(h,g),u(h,g),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(h,g),d(h,g),g.isMeshPhysicalMaterial&&f(h,g,b)):g.isMeshMatcapMaterial?(r(h,g),m(h,g)):g.isMeshDepthMaterial?r(h,g):g.isMeshDistanceMaterial?(r(h,g),v(h,g)):g.isMeshNormalMaterial?r(h,g):g.isLineBasicMaterial?(a(h,g),g.isLineDashedMaterial&&o(h,g)):g.isPointsMaterial?l(h,g,y,_):g.isSpriteMaterial?c(h,g):g.isShadowMaterial?(h.color.value.copy(g.color),h.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(h,g){h.opacity.value=g.opacity,g.color&&h.diffuse.value.copy(g.color),g.emissive&&h.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(h.map.value=g.map,e(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,e(g.alphaMap,h.alphaMapTransform)),g.bumpMap&&(h.bumpMap.value=g.bumpMap,e(g.bumpMap,h.bumpMapTransform),h.bumpScale.value=g.bumpScale,g.side===gn&&(h.bumpScale.value*=-1)),g.normalMap&&(h.normalMap.value=g.normalMap,e(g.normalMap,h.normalMapTransform),h.normalScale.value.copy(g.normalScale),g.side===gn&&h.normalScale.value.negate()),g.displacementMap&&(h.displacementMap.value=g.displacementMap,e(g.displacementMap,h.displacementMapTransform),h.displacementScale.value=g.displacementScale,h.displacementBias.value=g.displacementBias),g.emissiveMap&&(h.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,h.emissiveMapTransform)),g.specularMap&&(h.specularMap.value=g.specularMap,e(g.specularMap,h.specularMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest);let y=t.get(g),_=y.envMap,b=y.envMapRotation;_&&(h.envMap.value=_,h.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(cp),h.reflectivity.value=g.reflectivity,h.ior.value=g.ior,h.refractionRatio.value=g.refractionRatio),g.lightMap&&(h.lightMap.value=g.lightMap,h.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,h.lightMapTransform)),g.aoMap&&(h.aoMap.value=g.aoMap,h.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,h.aoMapTransform))}function a(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,g.map&&(h.map.value=g.map,e(g.map,h.mapTransform))}function o(h,g){h.dashSize.value=g.dashSize,h.totalSize.value=g.dashSize+g.gapSize,h.scale.value=g.scale}function l(h,g,y,_){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.size.value=g.size*y,h.scale.value=_*.5,g.map&&(h.map.value=g.map,e(g.map,h.uvTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,e(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function c(h,g){h.diffuse.value.copy(g.color),h.opacity.value=g.opacity,h.rotation.value=g.rotation,g.map&&(h.map.value=g.map,e(g.map,h.mapTransform)),g.alphaMap&&(h.alphaMap.value=g.alphaMap,e(g.alphaMap,h.alphaMapTransform)),g.alphaTest>0&&(h.alphaTest.value=g.alphaTest)}function u(h,g){h.specular.value.copy(g.specular),h.shininess.value=Math.max(g.shininess,1e-4)}function p(h,g){g.gradientMap&&(h.gradientMap.value=g.gradientMap)}function d(h,g){h.metalness.value=g.metalness,g.metalnessMap&&(h.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,h.metalnessMapTransform)),h.roughness.value=g.roughness,g.roughnessMap&&(h.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,h.roughnessMapTransform)),g.envMap&&(h.envMapIntensity.value=g.envMapIntensity)}function f(h,g,y){h.ior.value=g.ior,g.diffuseRoughness>0&&(h.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),g.sheen>0&&(h.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),h.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(h.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,h.sheenColorMapTransform)),g.sheenRoughnessMap&&(h.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,h.sheenRoughnessMapTransform))),g.clearcoat>0&&(h.clearcoat.value=g.clearcoat,h.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(h.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,h.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(h.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&h.clearcoatNormalScale.value.negate())),g.dispersion>0&&(h.dispersion.value=g.dispersion),g.retroreflectivity>0&&(h.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(h.iridescence.value=g.iridescence,h.iridescenceIOR.value=g.iridescenceIOR,h.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(h.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,h.iridescenceMapTransform)),g.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),g.transmission>0&&(h.transmission.value=g.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(h.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,h.transmissionMapTransform)),h.thickness.value=g.thickness,g.thicknessMap&&(h.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=g.attenuationDistance,h.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(h.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(h.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=g.specularIntensity,h.specularColor.value.copy(g.specularColor),g.specularColorMap&&(h.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,h.specularColorMapTransform)),g.specularIntensityMap&&(h.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,g){g.matcap&&(h.matcap.value=g.matcap)}function v(h,g){let y=t.get(g).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hy(s,t,e,n){let i={},r={};function a(y,_){let b=_.program;n.uniformBlockBinding(y,b,i[y.id])}function o(y,_){let b=i[y.id];b===void 0&&(m(y),b=l(y),i[y.id]=b,y.addEventListener("dispose",h));let S=_.program;n.updateUBOMapping(y,S);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let _=s.createBuffer(),b=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(y){let _=i[y.id],b=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,x=b.length;M<x;M++){let w=b[M];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)u(w[R],M,R,S);else u(w,M,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,_,b,S){if(d(y,_,b,S)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let E=x[R],I=v(E,!0);p(E,y.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,y.__data)}}function p(y,_,b){typeof y=="number"||typeof y=="boolean"?_[b]=y:y.isMatrix3?(_[b]=y.elements[0],_[b+1]=y.elements[1],_[b+2]=y.elements[2],_[b+3]=0,_[b+4]=y.elements[3],_[b+5]=y.elements[4],_[b+6]=y.elements[5],_[b+7]=0,_[b+8]=y.elements[6],_[b+9]=y.elements[7],_[b+10]=y.elements[8],_[b+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-b),b):y.toArray(_,b)}function d(y,_,b,S){let M=y.value,x=_+"_"+b;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let w=S[x],R=!1;for(let E=0;E<M.length;E++)f(M[E],w,E)===!0&&(R=!0);return R}return f(M,S,x)}function f(y,_,b){if(_[b]===void 0)return typeof y=="number"||typeof y=="boolean"?_[b]=y:ArrayBuffer.isView(y)?_[b]=y.slice():_[b]=y.clone(),!0;{let S=_[b];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return _[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function m(y){let _=y.uniforms,b=0,S=16;for(let x=0,w=_.length;x<w;x++){let R=Array.isArray(_[x])?_[x]:[_[x]];for(let E=0,I=R.length;E<I;E++){let F=R[E],D=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(_[x])||Array.isArray(F.value),B=b;for(let N=0,q=D.length;N<q;N++){let V=D[N],Z=v(V,U),tt=b%S,ot=tt%Z.boundary,It=tt+ot;b+=ot,It!==0&&S-It<Z.storage&&(b+=S-It),N===0&&(B=b),b+=Z.storage}let k=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new k((b-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let M=b%S;return M>0&&(b+=S-M),y.__size=b,y.__cache={},this}function v(y,_){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function h(y){let _=y.target;_.removeEventListener("dispose",h),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:g}}var uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function fy(){return ki===null&&(ki=new $i(uy,16,16,ys,On),ki.name="DFG_LUT",ki.minFilter=Oe,ki.magFilter=Oe,ki.wrapS=Di,ki.wrapT=Di,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var cc=class{constructor(t={}){let{canvas:e=vd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Jn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,h=new Set([Tl,wl,Sl]),g=new Set([Jn,Kn,Er,Vs,Ml,bl]),y=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,F=null,D=null,U=null,B=null;this._outputColorSpace=Wn;let k=0,N=0,q=null,V=-1,Z=null,tt=new ce,ot=new ce,It=null,X=new Xt(0),rt=0,xt=e.width,Rt=e.height,ct=1,Pt=null,Ee=null,Ut=new ce(0,0,xt,Rt),jt=new ce(0,0,xt,Rt),de=!1,Q=new Ji,ft=new Ko,lt=!1,Tt=!1,vt=new qt,Kt=new P,Ft=new ce,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Me(){return q===null?ct:1}let O=n;function en(A,z){return e.getContext(A,z)}let oe,Fe,ht,Ze,Vt,Jt,C,T,G,et,j,ut,pt,J,K,dt,At,L,$,nt,at,yt,_t;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),O===null){let z="webgl2";if(O=en(z,A),O===null)throw en(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(A){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Gt("WebGLRenderer: "+A.message),A}function Wt(){oe=new Sv(O),oe.init(),at=new ry(O,oe),Fe=new fv(O,oe,t,at),ht=new iy(O,oe),Fe.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),D=O.createFramebuffer(),U=O.createFramebuffer(),B=O.createFramebuffer(),Ze=new Av(O),Vt=new H1,Jt=new sy(O,oe,ht,Vt,Fe,at,Ze),C=new bv(E),T=new T0(O),yt=new hv(O,T),G=new wv(O,T,Ze,yt),et=new Cv(O,G,T,yt,Ze),L=new Ev(O,Fe,Jt),K=new dv(Vt),j=new G1(E,C,oe,Fe,yt,K),ut=new cy(E,Vt),pt=new q1,J=new K1(oe),At=new cv(E,C,ht,et,m,l),dt=new ny(E,et,Fe),_t=new hy(O,Ze,Fe,ht),$=new uv(O,oe,Ze),nt=new Tv(O,oe,Ze),Ze.programs=j.programs,E.capabilities=Fe,E.extensions=oe,E.properties=Vt,E.renderLists=pt,E.shadowMap=dt,E.state=ht,E.info=Ze}v!==Jn&&(R=new Iv(v,e.width,e.height,o,i,r));let it=new yu(E,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(A){A===void 0||A===ct||(ct=A,this.setSize(xt,Rt,!1))},this.getSize=function(A){return A.set(xt,Rt)},this.setSize=function(A,z,Y=!0){if(it.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=A,Rt=z,e.width=Math.floor(A*ct),e.height=Math.floor(z*ct),Y===!0&&(e.style.width=A+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(xt*ct,Rt*ct).floor()},this.setDrawingBufferSize=function(A,z,Y){xt=A,Rt=z,ct=Y,e.width=Math.floor(A*Y),e.height=Math.floor(z*Y),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(v===Jn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(tt)},this.getViewport=function(A){return A.copy(Ut)},this.setViewport=function(A,z,Y,H){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,z,Y,H),ht.viewport(tt.copy(Ut).multiplyScalar(Me()).round())},this.getScissor=function(A){return A.copy(jt)},this.setScissor=function(A,z,Y,H){A.isVector4?jt.set(A.x,A.y,A.z,A.w):jt.set(A,z,Y,H),ht.scissor(ot.copy(jt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(A){ht.setScissorTest(de=A)},this.setOpaqueSort=function(A){Pt=A},this.setTransparentSort=function(A){Ee=A},this.getClearColor=function(A){return A.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Y=!0){let H=0;if(A){let W=!1;if(q!==null){let mt=q.texture.format;W=h.has(mt)}if(W){let mt=q.texture.type,Et=g.has(mt),gt=At.getClearColor(),St=At.getClearAlpha(),zt=gt.r,Yt=gt.g,ge=gt.b;Et?(y[0]=zt,y[1]=Yt,y[2]=ge,y[3]=St,O.clearBufferuiv(O.COLOR,0,y)):(_[0]=zt,_[1]=Yt,_[2]=ge,_[3]=St,O.clearBufferiv(O.COLOR,0,_))}else H|=O.COLOR_BUFFER_BIT}z&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),R!==null&&R.dispose(),At.dispose(),pt.dispose(),J.dispose(),Jt.dispose(),Vt.dispose(),C.dispose(),et.dispose(),G.dispose(),yt.dispose(),_t.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Wu),it.removeEventListener("sessionend",qu),ws.stop()};function te(A){A.preventDefault(),ea("WebGLRenderer: Context Lost."),I=!0}function Dt(){ea("WebGLRenderer: Context Restored."),I=!1;let A=Ze.autoReset,z=dt.enabled,Y=dt.autoUpdate,H=dt.needsUpdate,W=dt.type;Wt(),Ze.autoReset=A,dt.enabled=z,dt.autoUpdate=Y,dt.needsUpdate=H,dt.type=W}function Mt(A){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let z=A.target;z.removeEventListener("dispose",ee),nn(z)}function nn(A){fi(A),Vt.remove(A)}function fi(A){let z=Vt.get(A).programs;z!==void 0&&(z.forEach(function(Y){j.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Y,H,W,mt){z===null&&(z=ae);let Et=W.isMesh&&W.matrixWorld.determinantAffine()<0,gt=hm(A,z,Y,H,W);ht.setMaterial(H,Et);let St=Y.index,zt=1;if(H.wireframe===!0){if(St=G.getWireframeAttribute(Y),St===void 0)return;zt=2}let Yt=Y.drawRange,ge=Y.attributes.position,Lt=Yt.start*zt,le=(Yt.start+Yt.count)*zt;mt!==null&&(Lt=Math.max(Lt,mt.start*zt),le=Math.min(le,(mt.start+mt.count)*zt)),St!==null?(Lt=Math.max(Lt,0),le=Math.min(le,St.count)):ge!=null&&(Lt=Math.max(Lt,0),le=Math.min(le,ge.count));let $e=le-Lt;if($e<0||$e===1/0)return;yt.setup(W,H,gt,Y,St);let Ge,ze=$;if(St!==null&&(Ge=T.get(St),ze=nt,ze.setIndex(Ge)),W.isMesh)H.wireframe===!0?(ht.setLineWidth(H.wireframeLinewidth*Me()),ze.setMode(O.LINES)):ze.setMode(O.TRIANGLES);else if(W.isLine){let _n=H.linewidth;_n===void 0&&(_n=1),ht.setLineWidth(_n*Me()),W.isLineSegments?ze.setMode(O.LINES):W.isLineLoop?ze.setMode(O.LINE_LOOP):ze.setMode(O.LINE_STRIP)}else W.isPoints?ze.setMode(O.POINTS):W.isSprite&&ze.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))ze.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let _n=W._multiDrawStarts,Ct=W._multiDrawCounts,En=W._multiDrawCount,we=St?T.get(St).bytesPerElement:1,Ts=Vt.get(H).currentProgram.getUniforms();for(let Mn=0;Mn<En;Mn++)Ts.setValue(O,"_gl_DrawID",Mn),ze.render(_n[Mn]/we,Ct[Mn])}else if(W.isInstancedMesh)ze.renderInstances(Lt,$e,W.count);else if(Y.isInstancedBufferGeometry){let _n=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,_n);ze.renderInstances(Lt,$e,Ct)}else ze.render(Lt,$e)};function Hu(A,z,Y,H){F!==null&&A.isNodeMaterial&&F.setObject(H,A),lt===!0&&K.setState(A,Y,!1),A.transparent===!0&&A.side===Ke&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,Br(A,z,H),A.side=zi,A.needsUpdate=!0,Br(A,z,H),A.side=Ke):Br(A,z,H)}this.compile=function(A,z,Y=null){Y===null&&(Y=A),F!==null&&F.renderStart(A,z,Y),M=J.get(Y),M.init(z),w.push(M),Y.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),A!==Y&&A.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Tt=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Tt),lt===!0&&K.setGlobalState(this.clippingPlanes,z),F!==null&&dt.render(M.state.shadowsArray,Y,z);let H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let gt=mt[Et];Hu(gt,Y,z,W),H.add(gt)}else Hu(mt,Y,z,W),H.add(mt)}),M=w.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(A,z,Y=null){let H=this.compile(A,z,Y);return new Promise(W=>{function mt(){if(H.forEach(function(Et){let St=Vt.get(Et).currentProgram;(St===void 0||St.isReady())&&H.delete(Et)}),H.size===0){W(A);return}setTimeout(mt,10)}oe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Gc=null;function lm(A){Gc&&Gc(A)}function Wu(){ws.stop()}function qu(){ws.start()}let ws=new Qd;ws.setAnimationLoop(lm),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(A){Gc=A,it.setAnimationLoop(A),A===null?ws.stop():ws.start()},it.addEventListener("sessionstart",Wu),it.addEventListener("sessionend",qu),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(A,z);let Y=it.enabled===!0&&it.isPresenting===!0,H=R!==null&&(q===null||Y)&&R.begin(E,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,z,q),M=J.get(A,w.length),M.init(z),M.state.textureUnits=Jt.getTextureUnits(),w.push(M),vt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ft.setFromArrayCamera(z):Q.setFromProjectionMatrix(vt,ti,z.reversedDepth),Tt=this.localClippingEnabled,lt=K.init(this.clippingPlanes,Tt),S=pt.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=E.xr.getDepthSensingMesh();Et!==null&&Hc(Et,z,-1/0,E.sortObjects)}Hc(A,z,0,E.sortObjects),S.finish(),F!==null&&F.updateLights(M.state.lightsArray),E.sortObjects===!0&&S.sort(Pt,Ee),me=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,me&&At.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),lt===!0&&K.beginShadows();let W=M.state.shadowsArray;if(dt.render(W,A,z),lt===!0&&K.endShadows(),(H&&R.hasRenderPass())===!1){let Et=S.opaque,gt=S.transmissive;if(M.setupLights(),z.isArrayCamera){let St=z.cameras;if(gt.length>0)for(let zt=0,Yt=St.length;zt<Yt;zt++){let ge=St[zt];Yu(Et,gt,A,ge)}me&&At.render(A);for(let zt=0,Yt=St.length;zt<Yt;zt++){let ge=St[zt];Xu(S,A,ge,ge.viewport)}}else gt.length>0&&Yu(Et,gt,A,z),me&&At.render(A),Xu(S,A,z)}q!==null&&N===0&&(Jt.updateMultisampleRenderTarget(q),Jt.updateRenderTargetMipmap(q)),H&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,z),yt.resetDefaultState(),V=-1,Z=null,w.pop(),w.length>0?(M=w[w.length-1],Jt.setTextureUnits(M.state.textureUnits),lt===!0&&K.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,F!==null&&F.renderEnd()};function Hc(A,z,Y,H){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Et=z.isArrayCamera?ft:Q;if(!A.frustumCulled||A.intersectsFrustum(Et)){H&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let gt=et.update(A),St=A.material;St.visible&&S.push(A,gt,St,Y,Ft.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Et=z.isArrayCamera?ft:Q;if(!A.frustumCulled||A.intersectsFrustum(Et)){let gt=et.update(A),St=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ft.copy(gt.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(St)){let zt=gt.groups;for(let Yt=0,ge=zt.length;Yt<ge;Yt++){let Lt=zt[Yt],le=St[Lt.materialIndex];le&&le.visible&&S.push(A,gt,le,Y,Ft.z,Lt,z)}}else St.visible&&S.push(A,gt,St,Y,Ft.z,null,z)}}}let mt=A.children;for(let Et=0,gt=mt.length;Et<gt;Et++)Hc(mt[Et],z,Y,H)}function Xu(A,z,Y,H){let{opaque:W,transmissive:mt,transparent:Et}=A;M.setupLightsView(Y),lt===!0&&K.setGlobalState(E.clippingPlanes,Y),H&&ht.viewport(tt.copy(H)),W.length>0&&no(W,z,Y),mt.length>0&&no(mt,z,Y),Et.length>0&&no(Et,z,Y),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Yu(A,z,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Lt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Je(1,1,{generateMipmaps:!0,type:Lt?On:Jn,minFilter:Mi,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let mt=M.state.transmissionRenderTarget[H.id],Et=H.viewport||tt;mt.setSize(Et.z*E.transmissionResolutionScale,Et.w*E.transmissionResolutionScale);let gt=E.getRenderTarget(),St=E.getActiveCubeFace(),zt=E.getActiveMipmapLevel();E.setRenderTarget(mt),E.getClearColor(X),rt=E.getClearAlpha(),rt<1&&E.setClearColor(16777215,.5),E.clear(),me&&At.render(Y);let Yt=E.toneMapping;E.toneMapping=ii;let ge=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),lt===!0&&K.setGlobalState(E.clippingPlanes,H),no(A,Y,H),Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let le=0,$e=z.length;le<$e;le++){let Ge=z[le],{object:ze,geometry:_n,material:Ct,group:En}=Ge;if(Ct.side===Ke&&ze.layers.test(H.layers)){let we=Ct.side;Ct.side=gn,Ct.needsUpdate=!0,Zu(ze,Y,H,_n,Ct,En),Ct.side=we,Ct.needsUpdate=!0,Lt=!0}}Lt===!0&&(Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt))}E.setRenderTarget(gt,St,zt),E.setClearColor(X,rt),ge!==void 0&&(H.viewport=ge),E.toneMapping=Yt}function no(A,z,Y){let H=z.isScene===!0?z.overrideMaterial:null;for(let W=0,mt=A.length;W<mt;W++){let Et=A[W],{object:gt,geometry:St,group:zt}=Et,Yt=Et.material;Yt.allowOverride===!0&&H!==null&&(Yt=H),gt.layers.test(Y.layers)&&Zu(gt,z,Y,St,Yt,zt)}}function Zu(A,z,Y,H,W,mt){F!==null&&W.isNodeMaterial&&F.setObject(A,W),A.onBeforeRender(E,z,Y,H,W,mt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(E,z,Y,H,A,mt),W.transparent===!0&&W.side===Ke&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,E.renderBufferDirect(Y,z,H,W,A,mt),W.side=zi,W.needsUpdate=!0,E.renderBufferDirect(Y,z,H,W,A,mt),W.side=Ke):E.renderBufferDirect(Y,z,H,W,A,mt),A.onAfterRender(E,z,Y,H,W,mt)}function $u(A){let z=0;for(let Y of A)Y.texture!==null&&z++;return z}function Br(A,z,Y){z.isScene!==!0&&(z=ae);let H=Vt.get(A),W=M.state.lights,mt=M.state.shadowsArray,Et=W.state.version,gt=j.getParameters(A,W.state,mt,z,Y,M.state.lightProbeGridArray),St=j.getProgramCacheKey(gt),zt=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,H.fog=z.fog;let Yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=C.get(A.envMap||H.environment,Yt),H.envMapRotation=H.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",ee),zt=new Map,H.programs=zt,H.programVariants=new Map);let ge=zt.get(St);if(ge!==void 0){if(H.currentProgram===ge&&H.lightsStateVersion===Et)return Ku(A,gt),ge}else gt.uniforms=j.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,Y,gt),A.onBeforeCompile(gt,E),ge=j.acquireProgram(gt,St),zt.set(St,ge),H.uniforms=gt.uniforms;let Lt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=K.uniform),Ku(A,gt),H.needsLights=fm(A),H.lightsStateVersion=Et,H.needsLights&&(Lt.ambientLightColor.value=W.state.ambient,Lt.sunLights.value=W.state.sun,Lt.sunLightShadows.value=W.state.sunShadow,Lt.directionalLights.value=W.state.directional,Lt.directionalLightShadows.value=W.state.directionalShadow,Lt.spotLights.value=W.state.spot,Lt.spotLightShadows.value=W.state.spotShadow,Lt.rectAreaLights.value=W.state.rectArea,Lt.ltc_1.value=W.state.rectAreaLTC1,Lt.ltc_2.value=W.state.rectAreaLTC2,Lt.pointLights.value=W.state.point,Lt.pointLightShadows.value=W.state.pointShadow,Lt.hemisphereLights.value=W.state.hemi,Lt.sunShadowMatrix.value=W.state.sunShadowMatrix,Lt.sunShadowCascade.value=W.state.sunShadowCascade,Lt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Lt.spotLightMatrix.value=W.state.spotLightMatrix,Lt.spotLightMap.value=W.state.spotLightMap,Lt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=$u(M.state.lightProbeGridArray),H.currentProgram=ge,H.uniformsList=null,ge}function cm(A,z,Y,H,W){let mt=Vt.get(A),Et=mt.currentProgram.id+","+H+","+W,gt=mt.programVariants.get(Et);return gt===void 0?(gt=Br(A,z,Y),mt.programVariants.set(Et,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=H,mt.toneMapping=W),gt}function Ju(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Rr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Ku(A,z){let Y=Vt.get(A);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function hm(A,z,Y,H,W){z.isScene!==!0&&(z=ae),Jt.resetTextureUnits();let mt=z.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?z.environment:null,gt=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:xe.workingColorSpace,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,zt=C.get(H.envMap||Et,St),Yt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ge=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!Y.morphAttributes.position,le=!!Y.morphAttributes.normal,$e=!!Y.morphAttributes.color,Ge=ii;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ge=E.toneMapping);let ze=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_n=ze!==void 0?ze.length:0,Ct=Vt.get(H),En=M.state.lights;if(lt===!0&&(Tt===!0||A!==Z)){let We=A===Z&&H.id===V;K.setState(H,A,We)}let we=!1,Ts=!1;H.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==En.state.version||W.isBatchedMesh&&Ct.batching===!1||!W.isBatchedMesh&&Ct.batching===!0||W.isBatchedMesh&&Ct.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ct.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ct.instancing===!1||!W.isInstancedMesh&&Ct.instancing===!0||W.isSkinnedMesh&&Ct.skinning===!1||!W.isSkinnedMesh&&Ct.skinning===!0||W.isInstancedMesh&&Ct.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ct.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ct.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ct.instancingMorph===!1&&W.morphTexture!==null||Ct.envMap!==zt||H.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==K.numPlanes||Ct.numIntersection!==K.numIntersection)||Ct.vertexAlphas!==Yt||Ct.vertexTangents!==ge||Ct.morphTargets!==Lt||Ct.morphNormals!==le||Ct.morphColors!==$e||Ct.morphTargetsCount!==_n||Ct.numLightProbeGrids!==$u(M.state.lightProbeGridArray)?we=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==Ge)&&(Ts=!0):(we=!0,Ct.__version=H.version);let Mn=Ct.currentProgram;(we===!0||Ts===!0)&&(Mn=Ts===!0?cm(H,z,W,gt,Ge):Br(H,z,W),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Mn,Ct));let io=!1,ls=!1,As=!1,_e=Mn.getUniforms(),un=Ct.uniforms;if(ht.useProgram(Mn.program)&&(io=!0,ls=!0,As=!0),H.id!==V&&(V=H.id,ls=!0),io||Z!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",A.projectionMatrix),_e.setValue(O,"viewMatrix",A.matrixWorldInverse);let rn=_e.map.cameraPosition;rn!==void 0&&rn.setValue(O,Kt.setFromMatrixPosition(A.matrixWorld)),Fe.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_e.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,ls=!0,As=!0)}if(Ct.needsLights&&(En.state.sunShadowMap.length>0&&_e.setValue(O,"sunShadowMap",En.state.sunShadowMap,Jt),En.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",En.state.directionalShadowMap,Jt),En.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",En.state.spotShadowMap,Jt),En.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",En.state.pointShadowMap,Jt)),W.isSkinnedMesh){_e.setOptional(O,W,"bindMatrix"),_e.setOptional(O,W,"bindMatrixInverse");let We=W.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),_e.setValue(O,"boneTexture",We.boneTexture,Jt))}W.isBatchedMesh&&(_e.setOptional(O,W,"batchingTexture"),_e.setValue(O,"batchingTexture",W._matricesTexture,Jt),_e.setOptional(O,W,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",W._indirectTexture,Jt),_e.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",W._colorsTexture,Jt));let di=Y.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&L.update(W,Y,Mn),(ls||Ct.receiveShadow!==W.receiveShadow)&&(Ct.receiveShadow=W.receiveShadow,_e.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=fy()),ls){if(_e.setValue(O,"toneMappingExposure",E.toneMappingExposure),Ct.needsLights&&um(un,As),mt&&H.fog===!0&&ut.refreshFogUniforms(un,mt),ut.refreshMaterialUniforms(un,H,ct,Rt,M.state.transmissionRenderTarget[A.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let We=b,rn=0;for(let Ii of M.state.lightProbeGridArray)Ii.texture!==null&&(We.textures[rn]=Ii.texture,We.min[rn]=Ii.boundingBox.min,We.max[rn]=Ii.boundingBox.max,We.resolution[rn]=Ii.resolution,We.intensity[rn]=Ii.intensity,rn++);for(let Ii in We)We[Ii].length=rn;un.probesSH.value=We.textures,un.probesMin.value=We.min,un.probesMax.value=We.max,un.probesResolution.value=We.resolution,un.probesIntensity.value=We.intensity}Rr.upload(O,Ju(Ct),un,Jt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Rr.upload(O,Ju(Ct),un,Jt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_e.setValue(O,"center",W.center),_e.setValue(O,"modelViewMatrix",W.modelViewMatrix),_e.setValue(O,"normalMatrix",W.normalMatrix),_e.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let We=H.uniformsGroups;for(let rn=0,Ii=We.length;rn<Ii;rn++){let Qu=We[rn];_t.update(Qu,Mn),_t.bind(Qu,Mn)}}return Mn}function um(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function fm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,z,Y){let H=Vt.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Vt.get(A.texture).__webglTexture=z,Vt.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Y=Vt.get(A);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Y=0){q=A,k=z,N=Y;let H=null,W=!1,mt=!1;if(A){let gt=Vt.get(A);if(gt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,gt.__webglFramebuffer),tt.copy(A.viewport),ot.copy(A.scissor),It=A.scissorTest,ht.viewport(tt),ht.scissor(ot),ht.setScissorTest(It),V=-1;return}else if(gt.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(gt.__hasExternalTextures)Jt.rebindTextures(A,Vt.get(A.texture).__webglTexture,Vt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(gt.__boundDepthTexture!==Yt){if(Yt!==null&&Vt.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}let St=A.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let zt=Vt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?H=zt[z][Y]:H=zt[z],W=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?H=Vt.get(A).__webglMultisampledFramebuffer:Array.isArray(zt)?H=zt[Y]:H=zt,tt.copy(A.viewport),ot.copy(A.scissor),It=A.scissorTest}else tt.copy(Ut).multiplyScalar(ct).round(),ot.copy(jt).multiplyScalar(ct).round(),It=de;if(Y!==0&&(H=D),ht.bindFramebuffer(O.FRAMEBUFFER,H)&&ht.drawBuffers(A,H),ht.viewport(tt),ht.scissor(ot),ht.setScissorTest(It),W){let gt=Vt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,gt.__webglTexture,Y)}else if(mt){let gt=z;for(let St=0;St<A.textures.length;St++){let zt=Vt.get(A.textures[St]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+St,zt.__webglTexture,Y,gt)}}else if(A!==null&&Y!==0){let gt=Vt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,gt.__webglTexture,Y)}V=-1};function ju(A){let z=Vt.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Fe.textureFormatReadable(A.format),z.__typeReadable=Fe.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Y,H,W,mt,Et,gt=0){if(!(A&&A.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St){let zt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,St);try{let Yt=A.textures[gt],ge=Yt.format,Lt=Yt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);let le=ju(Yt);if(le.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-H&&Y>=0&&Y<=A.height-W&&O.readPixels(z,Y,H,W,at.convert(ge),at.convert(Lt),mt)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,z,Y,H,W,mt,Et,gt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St)if(z>=0&&z<=A.width-H&&Y>=0&&Y<=A.height-W){let zt=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,St);let Yt=A.textures[gt],ge=Yt.format,Lt=Yt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+gt);let le=ju(Yt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,$e),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(z,Y,H,W,at.convert(ge),at.convert(Lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,zt);let Ge=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await _d(O,Ge,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,$e),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer($e),O.deleteSync(Ge),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(A.image.width*H),mt=Math.floor(A.image.height*H),Et=z!==null?z.x:0,gt=z!==null?z.y:0;Jt.setTexture2D(A,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Et,gt,W,mt),ht.unbindTexture()},this.copyTextureToTexture=function(A,z,Y=null,H=null,W=0,mt=0){let Et,gt,St,zt,Yt,ge,Lt,le,$e,Ge=A.isCompressedTexture?A.mipmaps[mt]:A.image;if(Y!==null)Et=Y.max.x-Y.min.x,gt=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,zt=Y.min.x,Yt=Y.min.y,ge=Y.isBox3?Y.min.z:0;else{let _e=Math.pow(2,-W);Et=Math.floor(A.width*_e),gt=Math.floor(A.height*_e),A.isDataArrayTexture?St=Ge.depth:A.isData3DTexture?St=Math.floor(Ge.depth*_e):St=1,zt=0,Yt=0,ge=0}H!==null?(Lt=H.x,le=H.y,$e=H.z):(Lt=0,le=0,$e=0);let ze=at.convert(z.format),_n=at.convert(z.type),Ct;z.isData3DTexture?(Jt.setTexture3D(z,0),Ct=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Jt.setTexture2DArray(z,0),Ct=O.TEXTURE_2D_ARRAY):(Jt.setTexture2D(z,0),Ct=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let En=ht.getParameter(O.UNPACK_ROW_LENGTH),we=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),Ts=ht.getParameter(O.UNPACK_SKIP_PIXELS),Mn=ht.getParameter(O.UNPACK_SKIP_ROWS),io=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Ge.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ge.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,ge);let ls=A.isDataArrayTexture||A.isData3DTexture,As=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let _e=Vt.get(A),un=Vt.get(z),di=Vt.get(_e.__renderTarget),We=Vt.get(un.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,di.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let rn=0;rn<St;rn++)ls&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(A).__webglTexture,W,ge+rn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(z).__webglTexture,mt,$e+rn)),O.blitFramebuffer(zt,Yt,zt+Et,Yt+gt,Lt,le,Lt+Et,le+gt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Vt.has(A)){let _e=Vt.get(A),un=Vt.get(z);ht.bindFramebuffer(O.READ_FRAMEBUFFER,U),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let di=0;di<St;di++)ls?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_e.__webglTexture,W,ge+di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_e.__webglTexture,W),As?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,mt,$e+di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,mt),W!==0?O.blitFramebuffer(zt,Yt,zt+Et,Yt+gt,Lt,le,Lt+Et,le+gt,O.COLOR_BUFFER_BIT,O.NEAREST):As?O.copyTexSubImage3D(Ct,mt,Lt,le,$e+di,zt,Yt,Et,gt):O.copyTexSubImage2D(Ct,mt,Lt,le,zt,Yt,Et,gt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else As?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ct,mt,Lt,le,$e,Et,gt,St,ze,_n,Ge.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,mt,Lt,le,$e,Ge.width,Ge.height,St,ze,Ge.data):O.texSubImage3D(Ct,mt,Lt,le,$e,Et,gt,St,ze,_n,Ge):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,Lt,le,Et,gt,ze,_n,Ge.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,Lt,le,Ge.width,Ge.height,ze,Ge.data):O.texSubImage2D(O.TEXTURE_2D,mt,Lt,le,Et,gt,ze,_n,Ge);ht.pixelStorei(O.UNPACK_ROW_LENGTH,En),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Ts),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Mn),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,io),mt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Ct),ht.unbindTexture()},this.initRenderTarget=function(A){Vt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){k=0,N=0,q=null,ht.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ue=s=>new Xt(s),ve=s=>({value:s}),$t={uT:ve(0),uSun:ve(new P(.5,.6,.4).normalize()),uSunC:ve(new Xt(3,2.7,2.2)),uAT:ve(new Xt(.45,.6,.9)),uAB:ve(new Xt(.3,.28,.2)),uFC:ve(new Xt(.55,.7,.9)),uFS:ve(new Xt(1,.75,.45)),uFD:ve(new ce(22e-5,.0021,0,1)),uCam:ve(new P),uShM:ve(new qt),uShT:ve(null),uShP:ve(new P(1,1/2048,0)),uHz0:ve(null),uHz1:ve(null),uSunA:ve(new P),uDet:ve(null),uNight:ve(0),uWind:ve(new st(1,.3)),uFlash:ve(0),uCloudS:ve(.55)},ri=`
uniform float uT,uNight,uFlash,uCloudS;uniform vec3 uSun,uSunC,uAT,uAB,uFC,uFS,uCam,uShP,uSunA;uniform vec4 uFD;uniform mat4 uShM;uniform highp sampler2DShadow uShT;uniform sampler2D uHz0,uHz1,uDet;
float shadowNear(vec3 w,vec3 N){if(uShP.x<.5)return 1.;vec4 q=uShM*vec4(w+N*.09,1.);vec3 p=q.xyz*.5+.5;vec2 e=abs(q.xy);float edge=max(e.x,e.y);if(edge>=1.||p.z>=1.||p.z<=0.)return 1.;float b=.0004,t=uShP.y;p.z-=b;
 float s=texture(uShT,p);
 #ifdef SOFT
 s=s*.28+.18*(texture(uShT,p+vec3(t*1.3,t*.5,0))+texture(uShT,p+vec3(-t*.5,t*1.3,0))+texture(uShT,p+vec3(-t*1.3,-t*.5,0))+texture(uShT,p+vec3(t*.5,-t*1.3,0)));
 #endif
 return mix(s,1.,smoothstep(.82,1.,edge));}
float shadowFar(vec2 xz){vec2 v=xz/5120.+.5;if(uSun.y<.0)return 0.;vec4 a=texture(uHz0,v),b=texture(uHz1,v);float A=uSunA.x;int i=int(A);float f=A-float(i);float h[9];h[0]=a.x;h[1]=a.y;h[2]=a.z;h[3]=a.w;h[4]=b.x;h[5]=b.y;h[6]=b.z;h[7]=b.w;h[8]=a.x;float t=mix(h[i],h[i+1],f)*2.;return smoothstep(t-.035,t+.05,uSunA.y);}
float cloudS(vec2 xz){float n=texture(uDet,xz/5200.+uT*vec2(.0011,.0004)).r*.65+texture(uDet,xz/1500.+uT*vec2(.003,.001)).r*.35;return 1.-uCloudS*smoothstep(.5,.72,n);}
vec3 air(vec3 c,vec3 w){vec3 d=w-uCam;float l=length(d);d/=max(l,.01);float hh=uFD.y;float a=uCam.y*hh,k=d.y*l*hh;float den=exp(-max(a,-.3))*(abs(k)>.001?(1.-exp(-k))/k:1.);float f=1.-exp(-(uFD.x*.45+uFD.x*1.1*den)*l);
 f=clamp(f*uFD.w,0.,1.);float s=max(dot(d,uSun),0.);vec3 fc=mix(uFC,uFS,pow(s,6.)*.75);return mix(c,fc,f);}
vec3 shade(vec3 alb,vec3 N,vec3 V,vec3 w,float sh,float ao,float gl,float sp){float nl=max(dot(N,uSun),0.);vec3 amb=mix(uAB,uAT,N.y*.5+.5);vec3 c=alb*(uSunC*nl*sh+amb*ao);
 if(sp>0.){vec3 H=normalize(uSun+V);float nh=max(dot(N,H),0.);c+=uSunC*sh*nl*sp*pow(nh,gl)*(gl+8.)*.03;}return c;}
`,dy="varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;uniform float uT;uniform vec2 uWind;";function cn(s){let t=`${dy}
#include <skinning_pars_vertex>
${s.vp||""}
void main(){vec3 objectNormal=normal,transformed=position;vUv=vec2(0.);vC=vec4(1.);
${s.v0||""}
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
#ifdef USE_INSTANCING
transformed=(instanceMatrix*vec4(transformed,1.)).xyz;objectNormal=mat3(instanceMatrix)*objectNormal;
#endif
vec4 w=modelMatrix*vec4(transformed,1.);vN=normalize(mat3(modelMatrix)*objectNormal);
${s.v1||""}
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,e=`precision highp float;precision highp sampler2DShadow;varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;${ri}
${s.fp||""}
void main(){vec3 N=normalize(vN);vec3 V=normalize(uCam-vW);${s.two?"if(!gl_FrontFacing)N=-N;":""}
${s.f}}`,n=new Re({vertexShader:t,fragmentShader:e,uniforms:{...$t,...s.u||{}},defines:{...he.soft?{SOFT:1}:{},...s.d||{}},side:s.two?Ke:zi,transparent:!!s.tr,depthWrite:s.dw??!s.tr,blending:s.add?ji:Oi}),i=new Re({vertexShader:t,fragmentShader:`precision highp float;varying vec3 vW,vN;varying vec2 vUv;varying vec4 vC;${s.fdp||""}void main(){${s.fd||""}gl_FragColor=vec4(1.);}`,uniforms:{...$t,...s.u||{}},defines:{...s.d||{},DEPTH:1},side:Ke,colorWrite:!1});return n.depthTwin=i,n}var ns={v0:"vC=vec4(color.rgb,glow);",vp:"attribute vec3 color;attribute float glow;",f:"float sh=shadowNear(vW,N)*cloudS(vW.xz);vec3 c=shade(vC.rgb,N,V,vW,sh,1.,20.,.05);c+=vC.rgb*vC.a*(2.+4.*uNight);gl_FragColor=vec4(air(c,vW),1.);"},he={soft:1,bloom:1,shafts:1,ms:4,sh:2048,scale:1,trees:1,grass:1,tile:32,clouds:1,name:"high"},_u=new Set,ai=s=>(s.layers.enable(1),_u.add(s),s),fc=class{constructor(t){let e=this.r=new cc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1});e.autoClear=!1,e.outputColorSpace=Ns,e.toneMapping=ii,e.info.autoReset=!1,this.scene=new ds,this.scene.matrixWorldAutoUpdate=!0,this.cam=new Rn(60,1,.4,14e3),this.sc=new wr(-1,1,1,-1,1,1400),this.sc.layers.set(1),this.q=new Qt(new Zn(2,2)),this.q.frustumCulled=!1,this.qs=new ds,this.qs.add(this.q),this.qc=new Ki,this.px=1,this.shafts=new P(.5,.5,0),this.fx={uHurt:ve(0),uSpeed:ve(0),uFade:ve(0),uSat:ve(1)},this.build()}fs(t,e){return new Re({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;varying vec2 v;"+t,uniforms:e,depthTest:!1,depthWrite:!1})}build(){let t={type:On,depthBuffer:!1,minFilter:Oe,magFilter:Oe};this.half=t,this.down=this.fs("uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v-vec2(p.x,-p.y)).rgb;c/=8.;if(k>0.){c=min(c,vec3(30.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.4,l);}gl_FragColor=vec4(c,1.);}",{t:ve(null),p:ve(new st),k:ve(0)}),this.up=this.fs("uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);c+=texture2D(t,v+vec2(-p.x*2.,0.)).rgb+texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v+vec2(0.,-p.y*2.)).rgb;c+=2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v-vec2(p.x,-p.y)).rgb);gl_FragColor=vec4(c/12.,1.);}",{t:ve(null),p:ve(new st)}),this.up.blending=ji,this.up.transparent=!0,this.ray=this.fs("uniform sampler2D t;uniform vec3 s;void main(){vec2 d=(s.xy-v)/24.*.9;vec2 q=v;vec3 c=vec3(0.);float w=1.;for(int i=0;i<24;i++){q+=d;c+=texture2D(t,q).rgb*w;w*=.93;}gl_FragColor=vec4(c/24.*s.z,1.);}",{t:ve(null),s:ve(this.shafts)}),this.fin=this.fs(`uniform sampler2D t,b,g;uniform float uHurt,uSpeed,uFade,uSat,uAsp;uniform vec2 kk;
vec3 tone(vec3 x){x*=.66;vec3 a=x*(2.51*x+.03),b=x*(2.43*x+.59)+.14;return clamp(a/b,0.,1.);}
void main(){vec2 q=v-.5;float r=dot(q,q);vec3 c;c=texture2D(t,v).rgb;if(uSpeed>.02){vec2 d=q*uSpeed*r*.07;c=c*.4+.2*(texture2D(t,v-d).rgb+texture2D(t,v-d*2.).rgb+texture2D(t,v-d*3.).rgb);}
 c+=texture2D(b,v).rgb*kk.x;c+=texture2D(g,v).rgb*kk.y;
 c=tone(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.09*uSat);c=mix(c,c*c*(3.-2.*c),.22);c+=vec3(.012,.004,.02)*(1.-l);c*=1.-r*.62;c=mix(c,vec3(.75,.05,.02),uHurt*smoothstep(.1,.6,r));
 c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/255.;gl_FragColor=vec4(c*(1.-uFade),1.);}`,{t:ve(null),b:ve(null),g:ve(null),kk:ve(new st(.5,.6)),uAsp:ve(1),...this.fx}),this.shSize=0}size(t,e,n){let i=this.r;this.W=t,this.H=e,i.setPixelRatio(1);let r=Math.min(n,2)*he.scale,a=Math.min(1,(he.cap||2304)/(Math.max(t,e)*r)),o=this.w=Math.max(2,Math.round(t*r*a)),l=this.h=Math.max(2,Math.round(e*r*a));i.setSize(o,l,!1),this.cam.aspect=t/e,this.rt?.dispose(),this.bl?.forEach(p=>p.dispose()),this.gr?.dispose(),this.rt=new Je(o,l,{type:On,samples:he.ms,depthBuffer:!0,minFilter:Oe,magFilter:Oe}),this.bl=[];let c=o,u=l;for(let p=0;p<5;p++)c=Math.max(2,c>>1),u=Math.max(2,u>>1),this.bl.push(new Je(c,u,this.half));this.gr=new Je(this.bl[1].width,this.bl[1].height,this.half)}shadowSize(){if(this.shSize==he.sh)return;if(this.shSize=he.sh,this.srt?.depthTexture?.dispose(),this.srt?.dispose(),!he.sh){$t.uShP.value.x=0;return}let t=he.sh,e=this.srt=new Je(t,t,{depthBuffer:!0,minFilter:He,magFilter:He}),n=e.depthTexture=new _i(t,t,Kn);n.compareFunction=za,n.minFilter=n.magFilter=Oe,$t.uShT.value=n,$t.uShP.value.set(1,1/t,0)}pass(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}shadow(t,e=85){if(this.shadowSize(),!he.sh)return;let n=this.sc,i=$t.uSun.value,r=he.sh;n.left=-e,n.right=e,n.top=e,n.bottom=-e;let a=Math.abs(i.y)>.95?new P(1,0,0):new P(0,1,0);n.up.copy(a),n.position.copy(i).multiplyScalar(500),n.lookAt(0,0,0),n.updateMatrixWorld();let o=n.matrixWorld.clone().invert(),l=t.clone().applyMatrix4(o),c=2*e/r,u=new P(Math.round(l.x/c)*c-l.x,Math.round(l.y/c)*c-l.y,0).applyMatrix4(new qt().extractRotation(n.matrixWorld));n.position.copy(t).add(u).addScaledVector(i,500),n.updateMatrixWorld(),n.updateProjectionMatrix(),$t.uShM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),$t.uShT.value=null;for(let p of _u)p._m=p.material,p.material=p.material.depthTwin;this.r.setRenderTarget(this.srt),this.r.clear(),this.r.render(this.scene,n);for(let p of _u)p.material=p._m;$t.uShT.value=this.srt.depthTexture}render(t,e){let n=this.r;n.info.reset(),$t.uCam.value.setFromMatrixPosition(this.cam.matrixWorld),this.cam.updateProjectionMatrix(),this.shadow(t,e),n.setRenderTarget(this.rt),n.setClearColor(0,1),n.clear(),n.render(this.scene,this.cam);let i=this.fin.uniforms;if(i.t.value=this.rt.texture,he.bloom){let r=this.rt;this.bl.forEach((a,o)=>{let l=this.down.uniforms;l.t.value=r.texture,l.p.value.set(1/r.width,1/r.height),l.k.value=o?0:1.5,this.pass(this.down,a),r=a});for(let a=this.bl.length-1;a>0;a--)this.up.uniforms.t.value=this.bl[a].texture,this.up.uniforms.p.value.set(.5/this.bl[a].width,.5/this.bl[a].height),this.pass(this.up,this.bl[a-1]);i.b.value=this.bl[0].texture,i.kk.value.x=.2}else i.kk.value.x=0;if(he.shafts&&he.bloom){let r=this.shafts,a=$t.uSun.value.clone().multiplyScalar(1e4).add(this.cam.position).project(this.cam),o=new P;this.cam.getWorldDirection(o);let l=o.dot($t.uSun.value);l>.2?(r.set(a.x*.5+.5,a.y*.5+.5,Math.min(1,(l-.2)*1.6)*Math.max(0,1-Math.max(Math.abs(a.x),Math.abs(a.y))*.45)),this.ray.uniforms.t.value=this.bl[1].texture,this.pass(this.ray,this.gr),i.g.value=this.gr.texture,i.kk.value.y=.35):i.kk.value.y=0}else i.kk.value.y=0;this.pass(this.fin,null)}};function hp(s,t=512){let e=new Je(t,t,{generateMipmaps:!0,minFilter:Mi,magFilter:Oe,wrapS:Ds,wrapT:Ds,depthBuffer:!1});e.texture.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy());let n=new Re({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 v;
vec2 h(vec2 p,float P){p=mod(p,P);vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float gn(vec2 p,float P){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
#define G(o) dot(h(i+o,P)*2.-1.,f-o)
return mix(mix(G(vec2(0,0)),G(vec2(1,0)),u.x),mix(G(vec2(0,1)),G(vec2(1,1)),u.x),u.y);}
float fb(vec2 p,float P){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*gn(p,P);p*=2.;P*=2.;a*=.52;}return s;}
float vo(vec2 p,float P){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);float d=length(g+h(i+g,P)-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void main(){float c=clamp(fb(v*4.,4.)*.95+.5,0.,1.);vec2 w=vec2(fb(v*8.+3.,8.),fb(v*8.+7.,8.));float a=1.-abs(fb(v*8.+0.,8.)*2.6);a=clamp(a,0.,1.);float k=1.-smoothstep(0.,.13,vo(v*8.+w*1.2,8.));float k2=1.-smoothstep(0.,.16,vo(v*22.+w*2.,22.));float g=clamp(a*a*a*.55+k*.5+k2*.18,0.,1.);
 float f=clamp(gn(v*vec2(96.,48.)+w*3.,96.)*.7+gn(v*vec2(192.,96.)+w*5.,192.)*.5+.5,0.,1.);float n=clamp(gn(v*128.,128.)*.8+gn(v*64.,64.)*.5+.5,0.,1.);gl_FragColor=vec4(c,g,f,n);}`,depthTest:!1}),i=new ds,r=new Qt(new Zn(2,2),n);return r.frustumCulled=!1,i.add(r),s.setRenderTarget(e),s.render(i,new Ki),s.setRenderTarget(null),n.dispose(),e.texture}var oi=Uint8Array,Lr=Uint16Array,py=Int32Array,up=new oi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fp=new oi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),my=new oi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),dp=function(s,t){for(var e=new Lr(31),n=0;n<31;++n)e[n]=t+=1<<s[n-1];for(var i=new py(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)i[r]=r-e[n]<<5|n;return{b:e,r:i}},pp=dp(up,2),mp=pp.b,gy=pp.r;mp[28]=258,gy[258]=28;var gp=dp(fp,0),xy=gp.b,iS=gp.r,Su=new Lr(32768);for(Te=0;Te<32768;++Te)is=(Te&43690)>>1|(Te&21845)<<1,is=(is&52428)>>2|(is&13107)<<2,is=(is&61680)>>4|(is&3855)<<4,Su[Te]=((is&65280)>>8|(is&255)<<8)>>1;var is,Te,Ga=(function(s,t,e){for(var n=s.length,i=0,r=new Lr(t);i<n;++i)s[i]&&++r[s[i]-1];var a=new Lr(t);for(i=1;i<t;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(e){o=new Lr(1<<t);var l=15-t;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=t-s[i],p=a[s[i]-1]++<<u,d=p|(1<<u)-1;p<=d;++p)o[Su[p]>>l]=c}else for(o=new Lr(n),i=0;i<n;++i)s[i]&&(o[i]=Su[a[s[i]-1]++]>>15-s[i]);return o}),Ha=new oi(288);for(Te=0;Te<144;++Te)Ha[Te]=8;var Te;for(Te=144;Te<256;++Te)Ha[Te]=9;var Te;for(Te=256;Te<280;++Te)Ha[Te]=7;var Te;for(Te=280;Te<288;++Te)Ha[Te]=8;var Te,xp=new oi(32);for(Te=0;Te<32;++Te)xp[Te]=5;var Te;var vy=Ga(Ha,9,1);var yy=Ga(xp,5,1),Mu=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Si=function(s,t,e){var n=t/8|0;return(s[n]|s[n+1]<<8)>>(t&7)&e},bu=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},_y=function(s){return(s+7)/8|0},My=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new oi(s.subarray(t,e))};var by=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],wi=function(s,t,e){var n=new Error(t||by[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,wi),!e)throw n;return n},Sy=function(s,t,e,n){var i=s.length,r=n?n.length:0,a=i*8,o=!e,l=t.i,c=o||l!=2,u=t.f||0,p=t.p||0,d=t.b||0,f=t.l,m=t.d,v=t.m,h=t.n;if(!i||u&&!f)return o?new oi(0):e.subarray(0,t.b||0);o&&(e=new oi(i*3));var g=function(Ut){var jt=e.length;if(Ut>jt){var de=new oi(Math.max(jt*2,Ut));de.set(e),e=de}};do{if(!f){u=Si(s,p,1);var y=Si(s,p+1,3);if(p+=3,y)if(y==1)f=vy,m=yy,v=9,h=5;else if(y==2){var M=Si(s,p,31)+257,x=Si(s,p+10,15)+4,w=M+Si(s,p+5,31)+1;p+=14;for(var R=new oi(w),E=new oi(19),I=0;I<x;++I)E[my[I]]=Si(s,p+I*3,7);p+=x*3;for(var F=Mu(E),D=(1<<F)-1,U=Ga(E,F,1),I=0;I<w;){var B=U[Si(s,p,D)];p+=B&15;var _=B>>4;if(_<16)R[I++]=_;else{var k=0,N=0;for(_==16?(N=3+Si(s,p,3),p+=2,k=R[I-1]):_==17?(N=3+Si(s,p,7),p+=3):_==18&&(N=11+Si(s,p,127),p+=7);N--;)R[I++]=k}}var q=R.subarray(0,M),V=R.subarray(M);v=Mu(q),h=Mu(V),f=Ga(q,v,1),m=Ga(V,h,1)}else wi(1);else{var _=_y(p)+4,b=s[_-4]|s[_-3]<<8,S=_+b;if(S>i){l&&wi(0);break}c&&g(d+b),e.set(s.subarray(_,Math.min(S,_+e.length-d)),d),t.b=d+=b,t.p=p=S*8,t.f=u;continue}if(p>a){l&&wi(0);break}}c&&g(d+131072);for(var Z=(1<<v)-1,tt=(1<<h)-1,ot=p;;ot=p){var k=f[bu(s,p)&Z],It=k>>4;if(p+=k&15,p>a){l&&wi(0);break}if(k||wi(2),It<256)e[d++]=It;else if(It==256){ot=p,f=null;break}else{var X=It-254;if(It>264){var I=It-257,rt=up[I];X=Si(s,p,(1<<rt)-1)+mp[I],p+=rt}var xt=m[bu(s,p)&tt],Rt=xt>>4;xt||wi(3),p+=xt&15;var V=xy[Rt];if(Rt>3){var rt=fp[Rt];V+=bu(s,p)&(1<<rt)-1,p+=rt}if(p>a){l&&wi(0);break}c&&g(d+131072);var ct=d+X;if(d<V){var Pt=r-V,Ee=Math.min(V,ct);for(Pt+d<0&&wi(3);d<Ee;++d)e[d]=n[Pt+d]}for(;d<ct;++d)e[d]=e[d-V]}}t.l=f,t.p=ot,t.b=d,t.f=u,f&&(u=1,t.m=v,t.d=m,t.n=h)}while(!u&&(c||d<e.length));return d!=e.length&&o?My(e,0,d):e.subarray(0,d)};var wy=new oi(0);var Ty=function(s,t){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&wi(6,"invalid zlib data"),(s[1]>>5&1)==+!t&&wi(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function dc(s,t){return Sy(s.subarray(Ty(s,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Ay=typeof TextDecoder<"u"&&new TextDecoder,Ey=0;try{Ay.decode(wy,{stream:!0}),Ey=1}catch{}var Ae=(s,t=0,e=1)=>s<t?t:s>e?e:s,De=(s,t,e)=>s+(t-s)*e,Ot=s=>s<0?0:s>1?1:s,Bn=(s,t,e)=>{let n=Ot((e-s)/(t-s));return n*n*(3-2*n)},li=(s,t,e=0)=>{let n=Math.imul(s|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Pn=s=>()=>{s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},wu=[];for(let s=0;s<64;s++){let t=s/64*Math.PI*2;wu.push(Math.cos(t),Math.sin(t))}var pc=(s,t,e,n,i)=>{let r=(li(s,t,i)*64|0)*2;return wu[r]*e+wu[r+1]*n};function Be(s,t,e=0){let n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*r*(r*(r*6-15)+10),l=a*a*a*(a*(a*6-15)+10);return 1.5*De(De(pc(n,i,r,a,e),pc(n+1,i,r-1,a,e),o),De(pc(n,i+1,r,a-1,e),pc(n+1,i+1,r-1,a-1,e),o),l)}function Wa(s,t,e=5,n=0,i=.5){let r=1,a=1,o=0,l=0;for(let c=0;c<e;c++)o+=r*Be(s*a,t*a,n+c*17),l+=r,r*=i,a*=2.03;return o/l}function vp(s,t,e=0,n=.8){let i=Math.floor(s),r=Math.floor(t),a=9,o=9,l=0,c=0,u=0;for(let p=-1;p<2;p++)for(let d=-1;d<2;d++){let f=i+d,m=r+p,v=f+.5+(li(f,m,e)-.5)*n,h=m+.5+(li(f,m,e+7)-.5)*n,g=Math.hypot(v-s,h-t);g<a?(o=a,a=g,l=li(f,m,e+13),c=v,u=h):g<o&&(o=g)}return[a,o,l,c,u]}var Ti=5120,ke=2560,Ve=1024,kn=[{id:"home",x:0,z:60,r:430},{id:"meadow",x:120,z:1080,r:800},{id:"frost",x:-60,z:-1330,r:820},{id:"ember",x:1430,z:-120,r:800},{id:"sand",x:-1500,z:60,r:800},{id:"rose",x:1230,z:1250,r:760},{id:"karst",x:-1230,z:1330,r:800},{id:"sky",x:-1260,z:-1190,r:640},{id:"storm",x:1330,z:-1420,r:740}],jn=Object.fromEntries(kn.map((s,t)=>[s.id,t])),Cy=new Float32Array(kn.length);function yp(s,t,e=Cy){let n=s+Wa(s/520,t/520,3,5)*260,i=t+Wa(s/520,t/520,3,9)*260,r=0;for(let a=0;a<kn.length;a++){let o=kn[a],l=Math.hypot(n-o.x,i-o.z)/o.r,c=Math.exp(-l*l*4.2);e[a]=c*c+1e-9,r+=e[a]}for(let a=0;a<e.length;a++)e[a]/=r;return e}var dn={x:1430,z:-160,r:640,rim:150,lava:392},wt={x:26,z:176,y:300,r:58},xn=(s,t,e,n,i={})=>({id:s,x:t,z:e,r:n,...i}),Tu=[xn("greenmere",-160,1e3,75,{task:"herd"}),xn("rosewood",1060,1010,65,{task:"lamps"}),xn("dunes",-1120,420,65,{task:"lamps"}),xn("hollowfrost",-230,-1180,65,{task:"herd"})],qa=[xn("rime",-60,-1720,60),xn("bramble",-1180,1120,55,{min:9}),xn("tempest",1090,-1330,55,{min:12}),xn("obsidian",1790,360,60)],Xa=[xn("home",230,350,16),xn("meadow",430,980,16),xn("frost",260,-1500,16),xn("ember",1010,280,16),xn("sand",-1650,-150,16),xn("rose",1430,1450,16),xn("karst",-960,1500,16,{min:14}),xn("sky",-1260,-1190,0,{isle:1}),xn("storm",1500,-1200,16,{min:14})],mc=[wt,...Tu,...qa,...Xa.filter(s=>!s.isle)];var ci,Au=Ti/Ve;function _p(s){let t=dc(new Uint8Array(s)),e=Ve*Ve;ci=new Float32Array(e);let n=new Int32Array(e);for(let i=0;i<Ve;i++)for(let r=0;r<Ve;r++){let a=i*Ve+r,o=t[a]|t[e+a]<<8,l=o&1?-(o+1>>1):o>>1,c=r?n[a-1]:0,u=i?n[a-Ve]:0;n[a]=l+(r&&i?c+u-n[a-Ve-1]:r?c:u),ci[a]=n[a]/8-100}}function fe(s,t){let e=(s+ke)/Au-.5,n=(t+ke)/Au-.5;if(e<0||n<0||e>=Ve-1||n>=Ve-1)return-60;let i=e|0,r=n|0,a=e-i,o=n-r,l=r*Ve+i;return(ci[l]*(1-a)+ci[l+1]*a)*(1-o)+(ci[l+Ve]*(1-a)+ci[l+Ve+1]*a)*o}function xc(s,t,e,n=4){let i=fe(s-n,t)-fe(s+n,t),r=fe(s,t-n)-fe(s,t+n);return e.set(i,2*n,r).normalize()}var vn=256,Ws;function Ya(s,t){let e=Math.min(vn-1,Math.max(0,(s+ke)/Ti*vn|0)),n=Math.min(vn-1,Math.max(0,(t+ke)/Ti*vn|0));return Ws.subarray((n*vn+e)*9,(n*vn+e)*9+9)}function Mp(s,t){let e=Ya(s,t),n=0;for(let i=1;i<9;i++)e[i]>e[n]&&(n=i);return n}var Hs=`uniform highp sampler2D uH;float hT(vec2 xz){vec2 p=(xz+${ke}.)/${Au.toFixed(1)}-.5;vec2 i=floor(p),f=p-i;ivec2 a=ivec2(clamp(i,vec2(0.),vec2(${Ve-2}.)));return mix(mix(texelFetch(uH,a,0).r,texelFetch(uH,a+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,a+ivec2(0,1),0).r,texelFetch(uH,a+ivec2(1,1),0).r,f.x),f.y);}`,Eu={value:[...Array(24)].map(()=>new ce(0,0,0,0))},gc=class{constructor(t){let e=t.r;this.v=t,Ws=new Float32Array(vn*vn*9);let n=new Float32Array(9),i=[0,1,2].map(()=>new Uint8Array(vn*vn*4));for(let p=0;p<vn;p++)for(let d=0;d<vn;d++){yp((d+.5)/vn*Ti-ke,(p+.5)/vn*Ti-ke,n);let f=p*vn+d;Ws.set(n,f*9);for(let m=0;m<9;m++)i[m>>2][f*4+(m&3)]=n[m]*255}let r=p=>{let d=new $i(p,vn,vn);return d.magFilter=d.minFilter=Oe,d.needsUpdate=!0,d},a=i.map(r),o=this.h=new $i(ci,Ve,Ve,Cr,wn);o.needsUpdate=!0,this.uH={value:o};let l=(p,d,f,m,v={})=>{let h=new Je(p,d,{depthBuffer:!1,generateMipmaps:!v.nomip,minFilter:v.nomip?Oe:Mi,magFilter:Oe,count:v.count||1});h.textures.forEach(y=>y.anisotropy=8);let g=new Re({glslVersion:Oa,vertexShader:"out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"precision highp float;in vec2 v;"+f,uniforms:m,depthTest:!1});return t.q.material=g,e.setRenderTarget(h),e.render(t.qs,t.qc),g.dispose(),h};this.nm=l(1024,1024,`layout(location=0) out vec4 o;uniform highp sampler2D uH;float g(ivec2 p){return texelFetch(uH,clamp(p,ivec2(0),ivec2(${Ve-1})),0).r;}void main(){ivec2 p=ivec2(v*1024.);float a=g(p+ivec2(-1,0)),b=g(p+ivec2(1,0)),c=g(p+ivec2(0,-1)),d=g(p+ivec2(0,1)),m=g(p);vec3 n=normalize(vec3(a-b,10.,c-d));float cv=0.;for(int i=0;i<8;i++){float q=float(i)*.785;cv+=g(p+ivec2(vec2(cos(q),sin(q))*4.5));}cv=(cv/8.-m)/14.;o=vec4(n.xz*.5+.5,clamp(cv*.5+.5,0.,1.),1.);}`,{uH:this.uH}).texture;let c=p=>l(512,512,`layout(location=0) out vec4 o;${Hs}float H0(vec2 p,float h,int c){float a=float(c+${p*4})*.7853982;vec2 d=vec2(cos(a),sin(a));float t=0.,s=9.;for(int i=0;i<44;i++){vec2 q=p+d*s;t=max(t,(max(hT(q),0.)-h)/s);s=s*1.11+3.;}return min(t*.5,1.);}void main(){vec2 p=(v-.5)*5120.;float h=hT(p)+1.5;o=vec4(H0(p,h,0),H0(p,h,1),H0(p,h,2),H0(p,h,3));}`,{uH:this.uH},{nomip:1}).texture;$t.uHz0.value=c(0),$t.uHz1.value=c(1);let u=l(2048,2048,`layout(location=0) out vec4 o;layout(location=1) out vec4 o2;${Hs}uniform sampler2D w0,w1,w2,uDet,nm;uniform vec4 sp[24];
vec3 R(int a){return vec3(float(a>>16&255),float(a>>8&255),float(a&255))/255.;}
void main(){vec2 p=(v-.5)*5120.;float h=hT(p);vec4 A=texture(w0,v),B=texture(w1,v),C=texture(w2,v);vec4 n1=texture(uDet,p/900.),n2=texture(uDet,p/210.+.3),n3=texture(uDet,p/53.);vec3 n=vec3(texture(nm,v).xy*2.-1.,0.);float sl=1.-sqrt(max(0.,1.-dot(n.xy,n.xy)));float cv=texture(nm,v).z*2.-1.;
 float a=smoothstep(.36,.64,n1.r*.55+n2.r*.45),b=smoothstep(.42,.6,n2.r*.6+n3.r*.4);
 vec3 home=mix(R(0x567332),R(0x838f42),a),mead=mix(R(0x4e7634),R(0x8b9546),a);mead=mix(mead,R(0xd6c45e),.5*smoothstep(.62,.72,n1.r));
 float sn=smoothstep(-.12,.16,h/900.+.04+(n2.r-.5)*.3-sl*.35);vec3 frost=mix(mix(R(0x5f7d5a),R(0x8a9a74),a),mix(R(0xc3d3e4),R(0xdfe8f1),b),sn);
 vec3 emb=mix(R(0x3c342f),R(0x5a4a3c),a);float vd=length(p-vec2(${dn.x}.,${dn.z}.));emb=mix(emb,R(0x57702f),smoothstep(620.,980.,vd+a*160.));emb=mix(emb,R(0x2a2422),smoothstep(420.,200.,vd));
 vec3 sand=mix(R(0xc98f4c),R(0xdcb270),a);sand=mix(sand,R(0xc9763c),.55*smoothstep(60.,170.,h));
 vec3 rose=mix(R(0x648a3c),R(0x97a04c),a);rose=mix(rose,R(0xf2a9bd),.75*b*smoothstep(.42,.56,n1.r+.06));
 vec3 kar=mix(R(0x3d7c3c),R(0x7b9f42),a),sky=mix(R(0x4a7d44),R(0x86a04f),a);vec3 sto=mix(R(0x4f6256),R(0x74805f),a);sto=mix(sto,R(0x8d86a0),.4*b);
 vec3 g=home*A.x+mead*A.y+frost*A.z+emb*A.w+sand*B.x+rose*B.y+kar*B.z+sky*B.w+sto*C.x;
 vec3 k=R(0x8b8378)*A.x+R(0x9a917c)*A.y+R(0x76829a)*A.z+R(0x40352f)*A.w+R(0xc77a45)*B.x+R(0xa88f86)*B.y+R(0x8f988b)*B.z+R(0x8a9184)*B.w+R(0x4a4a5e)*C.x;
 g*=1.+.25*clamp(-cv,-1.,1.);k*=1.+.35*clamp(-cv,-1.,1.);float isl=smoothstep(2050.,2250.,length(p));g=mix(g,mix(R(0x5fa53c),R(0x9dbb48),a),isl);k=mix(k,R(0x9b9484),isl);
 float bch=smoothstep(7.5,2.,h+(n2.r-.5)*7.+(n3.r-.5)*3.);vec3 bc=mix(mix(R(0xe9d5a0),R(0xd8bd86),b),R(0x4b4550),clamp(A.w+C.x*.8,0.,1.)*.8);bc=mix(bc,R(0xc7d3da),A.z*.8);g=mix(g,bc,bch*.95);
 float tr=0.;for(int i=0;i<24;i++){vec4 s=sp[i];if(s.z<1.)continue;float d=length(p-s.xy)/s.z+(n3.r-.5)*.5;tr=max(tr,smoothstep(1.05,.6,d));}g=mix(g,mix(R(0xb09a68),R(0x8d7a50),b),tr*.75);
 o=vec4(sqrt(g*g),sn*A.z+.0);o.a=clamp(A.z*sn*1.2,0.,1.);o2=vec4(k,clamp(B.x*1.1+B.y*.5,0.,1.));}`,{uH:this.uH,w0:{value:a[0]},w1:{value:a[1]},w2:{value:a[2]},uDet:$t.uDet,nm:{value:this.nm},sp:Eu},{count:2});this.G=u,a.forEach(p=>p.dispose()),this.L=7,this.mm=[];{let p=64,d=new Float32Array(p*p).fill(1e9),f=new Float32Array(p*p).fill(-1e9);for(let m=0;m<Ve;m++)for(let v=0;v<Ve;v++){let h=ci[m*Ve+v];for(let[g,y]of[[v>>4,m>>4],[Math.min(63,v+1>>4),Math.min(63,m+1>>4)]]){let _=y*p+g;h<d[_]&&(d[_]=h),h>f[_]&&(f[_]=h)}}for(this.mm.push([d,f]);p>1;){let m=p>>1,v=new Float32Array(m*m),h=new Float32Array(m*m);for(let g=0;g<m;g++)for(let y=0;y<m;y++){let _=[g*2*p+y*2,g*2*p+y*2+1,(g*2+1)*p+y*2,(g*2+1)*p+y*2+1];v[g*m+y]=Math.min(..._.map(b=>d[b])),h[g*m+y]=Math.max(..._.map(b=>f[b]))}this.mm.push([v,h]),d=v,f=h,p=m}}this.mat=new Re({uniforms:{...$t,uH:this.uH,uNm:{value:this.nm},uGA:{value:u.textures[0]},uGB:{value:u.textures[1]},uE:{value:new ce}},defines:he.soft?{SOFT:1}:{},vertexShader:`attribute vec4 nd;varying vec3 vW;varying float vD;uniform vec4 uE;${Hs}
void main(){vec2 g=position.xz;float s=nd.z,R=uE.w*exp2(nd.w);vec2 w=nd.xy+g*s;float d=length(vec3(w-uE.xy,uE.z));float k=clamp((d/R-.66)/.3,0.,1.);vec2 o=fract(g*G2)*2.*k/GN;w-=o*s*sign(vec2(1.));vec3 p=vec3(w.x,hT(w),w.y);vD=d;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp float;precision highp sampler2DShadow;varying vec3 vW;varying float vD;uniform sampler2D uNm,uGA,uGB;${ri}
void main(){vec2 v=vW.xz/5120.+.5;vec4 nm=texture(uNm,v);vec3 N=vec3(nm.x*2.-1.,0.,nm.y*2.-1.);N.y=sqrt(max(.04,1.-dot(N.xz,N.xz)));vec3 V=uCam-vW;float d=length(V);V/=d;vec4 GA=texture(uGA,v),GB=texture(uGB,v);
 float nr=smoothstep(420.,60.,d);vec3 an=abs(N);vec2 side=an.x>an.z?vW.zy:vW.xy;vec4 m=texture(uDet,vW.xz/90.),n=texture(uDet,vW.xz/17.);vec4 rs=texture(uDet,side*vec2(1./70.,1./95.)),rt=texture(uDet,side*vec2(1./15.,1./19.));
 float sl=1.-N.y;float r=smoothstep(.17,.34,sl+(m.r-.5)*.34+(n.r-.5)*.14*nr-GA.a*.08);
 vec3 g=GA.rgb;g*=g;vec3 k=GB.rgb;k*=k;
 g*=mix(1.,.62+.8*n.b,nr*(1.-GA.a*.8))*(.82+.36*m.r);float cr=rs.g*.5+rt.g*.22*nr;k*=(1.12-.62*cr)*(.72+.56*rs.r);
 float st=vW.y*.16+rs.r*2.4+m.r*1.5;float bd=smoothstep(.1,.5,abs(fract(st)-.5)*2.);float bd2=fract(sin(floor(st+.5)*17.3)*41.7);k*=mix(vec3(1.),mix(vec3(.72,.66,.7),vec3(1.22,1.1,.96),bd2)*(.8+.25*bd),GB.a*.95+.12);
 vec3 c=mix(g,k,r);float sf=GA.a;
 float hh=vW.y;if(hh<3.){float wet=smoothstep(2.6,.4,hh+(m.r-.5)*1.5);c*=mix(1.,.55,wet);if(hh<0.)c=mix(c,vec3(.02,.09,.1),smoothstep(0.,-14.,hh));}
 float e=1.2;float h0=mix(n.r*.5+n.b*.2,rt.g*-.5,r);vec2 q=vec2(e/17.,0.);vec2 gr=vec2(texture(uDet,vW.xz/17.+q.xy).r-n.r,texture(uDet,vW.xz/17.+q.yx).r-n.r)*1.6;vec2 gs=vec2(texture(uDet,side/15.+q.xy).g-texture(uDet,side/15.).g,texture(uDet,side/15.+q.yx).g-texture(uDet,side/15.).g)*.45;
 vec3 dn=vec3(gr.x,0.,gr.y)*(1.-r)*(1.-sf*.6)+(an.x>an.z?vec3(0.,gs.y,gs.x):vec3(gs.x,gs.y,0.))*r;N=normalize(N-dn*nr);
 vec4 z0=texture(uHz0,v),z1=texture(uHz1,v);float ao=clamp(1.08-dot(z0+z1,vec4(.28)),.3,1.)*(1.-.35*clamp(nm.z*2.-1.,0.,1.));
 float sh=shadowFar(vW.xz)*cloudS(vW.xz)*shadowNear(vW,N);vec3 o=shade(c,N,V,vW,sh,ao,24.,mix(.03,.12,sf));
 o+=c*uSunC*pow(max(dot(-V,uSun),0.),4.)*.25*(1.-r)*sh; // grass lit from behind
 {vec2 a=vW.xz-vec2(${dn.x}.,${dn.z}.);float vd=length(a);if(vd<760.){float an2=atan(a.y,a.x);float riv=smoothstep(.09,.0,abs(texture(uDet,vec2(an2*.9,vd*.0011+.2)).r-.5)*1.4)*smoothstep(560.,360.,vd)*smoothstep(118.,150.,vd);riv*=smoothstep(.02,-.04,nm.z*-2.+.98);float fl=texture(uDet,vec2(an2*3.,vd/60.-uT*.05)).g;float cr2=smoothstep(.62,.9,m.g*.5+n.g*.6)*smoothstep(520.,170.,vd)*.5;float L=max(riv*(.35+fl),cr2);o+=vec3(5.,1.05,.12)*L*(1.+.3*sin(uT*.8+vd*.05));}}
 o+=uFlash*c*vec3(.7,.75,1.)*.8;
 gl_FragColor=vec4(air(o,vW),1.);}`}),this.g=new ni,this.at=new zn(new Float32Array(4*600),4),this.at.setUsage(bi),this.g.setAttribute("nd",this.at),this.grid(he.tile),this.m=new Qt(this.g,this.mat),this.m.frustumCulled=!1,t.scene.add(this.m),this.fr=new Ji,this.bx=new Xn,this.pm=new qt}grid(t){if(this.G2==t)return;this.G2=t;let e=[],n=[];for(let i=0;i<=t;i++)for(let r=0;r<=t;r++)e.push(r/t,0,i/t);for(let i=0;i<t;i++)for(let r=0;r<t;r++){let a=i*(t+1)+r;(r+i)%2?n.push(a,a+t+1,a+1,a+1,a+t+1,a+t+2):n.push(a,a+t+1,a+t+2,a,a+t+2,a+1)}this.g.setAttribute("position",new Nt(e,3)),this.g.setIndex(n),this.mat.defines.G2=(t/2).toFixed(1),this.mat.defines.GN=t.toFixed(1),this.mat.needsUpdate=!0}update(t){t.updateProjectionMatrix();let e=this.mat.uniforms.uE.value,n=t.position,i=fe(n.x,n.z);e.set(n.x,n.z,Math.max(0,n.y-Math.max(i,0))*.8,he.tile>=32?200:170),this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm),this.n=0,this.node(0,0,this.L-1),this.g.instanceCount=this.n,this.at.needsUpdate=!0}node(t,e,n){let i=80*(1<<n),r=64>>n,a=t*i-ke,o=e*i-ke,[l,c]=this.mm[n],u=e*r+t;if(c[u]<-26)return;let p=this.bx;if(p.min.set(a,l[u],o),p.max.set(a+i,c[u],o+i),!!this.fr.intersectsBox(p)){if(n>0){let d=this.mat.uniforms.uE.value,f=Math.max(a-d.x,0,d.x-a-i),m=Math.max(o-d.y,0,d.y-o-i),v=d.w*(1<<n-1);if(f*f+m*m+d.z*d.z<v*v){this.node(t*2,e*2,n-1),this.node(t*2+1,e*2,n-1),this.node(t*2,e*2+1,n-1),this.node(t*2+1,e*2+1,n-1);return}}this.n<600&&(this.at.array.set([a,o,i,n],this.n*4),this.n++)}}};var bp=`uniform vec3 uZen,uSunD,uMoonD;uniform float uStar,uAur;
vec3 skyBase(vec3 d){float h=max(d.y,0.);vec3 c=mix(uFC,uZen,1.-pow(1.-h,2.6));c=mix(c,uFC*1.02,exp(-h*9.)*.6);float s=max(dot(d,uSunD),0.);c+=uFS*(pow(s,5.)*.22+pow(s,40.)*.35)*smoothstep(-.2,.05,uSunD.y)*(1.-uStar*.8);return c;}`,vc=[[0,"#7f9fe0",.55,"#2c4380","#20283e","#22365f","#33508a","#060d26",1],[.2,"#8fa6dd",.45,"#33447a","#262b40","#3a4a78","#6a6a9a","#0b1434",.9],[.245,"#ff9a5a",1.1,"#5d6aa6","#4a3f44","#c98f92","#ffa35e","#35539a",.35],[.3,"#ffd2a0",2.3,"#7fa2dc","#6a6148","#b3c6de","#ffc68a","#3a74c8",0],[.42,"#fff0d8",2.75,"#7fb0ee","#7a7452","#a5cbe8","#ffe2b0","#2f78d2",0],[.6,"#ffe9c4",2.7,"#86b0ea","#7d7350","#adcde4","#ffdca0","#3279cf",0],[.7,"#ffc27c",2.35,"#8c9fd6","#7a6448","#d9c0ae","#ffb45e","#3f74bd",0],[.765,"#ff8440",1.7,"#7d7fb8","#5c4742","#e09a7e","#ff8a3c","#41589c",.12],[.81,"#c0607a",.5,"#4a5490","#2c2a3e","#7a5f86","#d0685a","#1d2a62",.6],[.86,"#7f9fe0",.55,"#2f4684","#222a42","#26396a","#38558e","#070f2a",1],[1,"#7f9fe0",.55,"#2c4380","#20283e","#22365f","#33508a","#060d26",1]].map(s=>[s[0],ue(s[1]).multiplyScalar(s[2]),ue(s[3]),ue(s[4]),ue(s[5]),ue(s[6]),ue(s[7]),s[8]]),Ry={home:null,meadow:null,frost:["#c9dcf2",.35,1.3],ember:["#8a4a34",.5,2.1],sand:["#efbe84",.45,1.35],rose:["#ffc6cf",.3,1.15],karst:["#bfe0d0",.35,1.7],sky:["#c8d8ff",.3,.95],storm:["#4b5068",.72,2.4]},Iy=Object.entries(Ry).map(([s,t])=>t&&[ue(t[0]),t[1],t[2]]),yc=class{constructor(t,e){this.t=.36,this.speed=1/900;let n=this.u={uZen:{value:new Xt},uSunD:{value:new P},uMoonD:{value:new P},uStar:{value:0},uAur:{value:0}};this.mood=new Float32Array(9),this.mood[0]=1,this.dome=new Qt(new ei(1,40,24),new Re({side:gn,depthWrite:!1,uniforms:{...$t,...n},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position*9000.,1.);gl_Position=p.xyww;}",fragmentShader:`precision highp float;precision highp sampler2DShadow;varying vec3 vD;${ri}${bp}
void main(){vec3 d=normalize(vD);vec3 c=skyBase(d);float s=dot(d,uSunD);c+=uFS*30.*smoothstep(.99955,.99975,s)*smoothstep(-.06,.0,uSunD.y);c+=uSunC*.7*pow(max(s,0.),900.)*(1.-uStar);
 float m=dot(d,uMoonD);if(uStar>.01){float md=smoothstep(.9996,.99972,m);vec3 r=d-uMoonD;c+=uStar*(vec3(.9,.95,1.1)*md*(1.4+.8*texture(uDet,r.xz*22.).r)*1.5+vec3(.25,.35,.6)*pow(max(m,0.),180.)*.8);
  vec2 q=d.xz/(1.+abs(d.y))*3.;vec2 i=floor(q*46.),f=fract(q*46.)-.5;float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5);vec2 o=vec2(fract(h*37.),fract(h*91.))-.5;float st=smoothstep(.13*h,0.,length(f-o*.6))*step(.86,h);c+=st*uStar*(1.-md)*smoothstep(.0,.2,d.y)*(1.+.6*sin(uT*3.+h*60.))*vec3(1.3,1.25,1.5)*1.3;c+=vec3(.12,.1,.22)*uStar*smoothstep(.5,.8,texture(uDet,q*.12+.2).r)*smoothstep(.0,.4,d.y)*.7;
  if(uAur>.01&&d.y>.04){vec2 p=d.xz/(d.y+.25);float w=texture(uDet,p*.05+vec2(uT*.002,0.)).r;float b=smoothstep(.055,.0,abs(w-.5))+.6*smoothstep(.04,.0,abs(w-.42));float ray=.5+.5*texture(uDet,vec2(p.x*.6+w*.25,.1+uT*.004)).b;c+=mix(vec3(.1,1.1,.6),vec3(.5,.25,1.2),smoothstep(.1,.7,d.y))*b*ray*uAur*uStar*.7*smoothstep(.04,.2,d.y);}}
 if(d.y>.01){vec2 p=d.xz/(d.y+.12);float n=texture(uDet,p*.055+uT*.0006).r*.6+texture(uDet,p*vec2(.21,.12)+uT*.0011).r*.4;float a=smoothstep(.5,.78,n)*smoothstep(.0,.25,d.y)*.55;c=mix(c,uSunC*.22+uAT*.55+uFS*pow(max(s,0.),8.)*.5,a);}
 c+=uFlash*vec3(.35,.38,.55);gl_FragColor=vec4(c,1.);}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=5,t.scene.add(this.dome);{let i=[],r=[],a=[0],o=6;for(;o<13e3;)a.push(o),o=o*1.16+2;let l=72;for(let u of a)for(let p=0;p<l;p++)i.push(Math.cos(p/l*Math.PI*2)*u,0,Math.sin(p/l*Math.PI*2)*u);for(let u=0;u<a.length-1;u++)for(let p=0;p<l;p++){let d=u*l+p,f=u*l+(p+1)%l;r.push(d,f,d+l,f,f+l,d+l)}let c=new ye;c.setAttribute("position",new Nt(i,3)),c.setIndex(r),this.sea=new Qt(c,new Re({side:Ke,uniforms:{...$t,...n,uH:e.uH},defines:he.soft?{SOFT:1}:{},vertexShader:"varying vec3 vW;uniform float uT;void main(){vec4 w=modelMatrix*vec4(position,1.);float l=length(position.xz);w.y+=(sin(w.x*.09+uT*1.1)+sin(w.z*.11+uT*.9+w.x*.05))*.16*smoothstep(500.,20.,l);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;precision highp sampler2DShadow;varying vec3 vW;${ri}${bp}${Hs}
void main(){vec3 V=uCam-vW;float d=length(V);V/=d;vec2 p=vW.xz;float dep=max(abs(p.x),abs(p.y))<2550.?vW.y-hT(p):60.;dep=max(dep,0.);
 float t=uT;vec2 a=p/34.+vec2(t*.021,t*.013),b=p/13.-vec2(t*.03,-t*.024),e=p/210.+vec2(t*.004,-.003*t);
 #define G(q,s,ch) (vec2(texture(uDet,q+vec2(s,0.)).ch-texture(uDet,q-vec2(s,0.)).ch,texture(uDet,q+vec2(0.,s)).ch-texture(uDet,q-vec2(0.,s)).ch))
 float fa=smoothstep(900.,40.,d);vec2 g=G(a,.02,r)*1.1*(.3+.7*fa)+G(b,.02,r)*.7*fa+G(e,.02,r)*.8;vec3 N=normalize(vec3(-g.x,1.,-g.y));
 vec3 R=reflect(-V,N);R.y=abs(R.y)*.96+.04;vec3 sk=skyBase(normalize(R));float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);F=min(F,.82);
 float sh=shadowFar(p)*cloudS(p)*shadowNear(vW,N);vec3 amb=uAT*.55+uSunC*(.12+.2*sh)*max(uSun.y,.1);vec3 sha=vec3(.12,.62,.58),dp=vec3(.012,.115,.2);vec3 ab=exp(-dep*vec3(.32,.11,.09));vec3 w=mix(dp,sha,ab.y*.85)*amb;w+=vec3(.55,.5,.36)*ab*ab*amb*1.2;
 vec3 c=mix(w,sk,F);vec3 H=normalize(uSun+V);float gl=pow(max(dot(N,H),0.),420.)*6.+pow(max(dot(N,H),0.),60.)*.12;c+=uSunC*gl*sh;
 float fn=texture(uDet,p/9.+g*.6+t*.01).g*.6+texture(uDet,p/23.-t*.008).r*.6;float wv=.5+.5*sin(dep*2.2+t*1.1+fn*3.);float fo=smoothstep(3.2,.0,dep)*smoothstep(.45,.75,fn*.7+wv*.42)+smoothstep(.55,.0,dep)*.7;float cr=smoothstep(.74,.86,texture(uDet,p/60.+t*.006).r*.55+fn*.4)*fa*.5;fo=clamp(fo+cr,0.,1.);
 c=mix(c,(uSunC*(.25+.4*sh)*max(uSun.y,.15)+uAT*.8)*vec3(.95,.98,1.),fo*.85);c+=uFlash*.1;gl_FragColor=vec4(air(c,vW),1.);}`})),this.sea.frustumCulled=!1,this.sea.renderOrder=2,t.scene.add(this.sea)}this.clouds(t)}clouds(t){let e=Pn(5),n=this.banks=[],i=he.clouds>=1?70:34;for(let o=0;o<i;o++){let l=o%4==0;n.push({x:(e()-.5)*7200,z:(e()-.5)*7200,y:l?150+e()*120:430+e()*260,r:90+e()*150,p:[...Array(12+e()*12|0)].map(()=>{let c=e()*6.28,u=Math.sqrt(e());return{x:Math.cos(c)*u,z:Math.sin(c)*u*.7,y:(e()-.3)*.32*(1-u*.6),s:.42+e()*.42*(1.15-u),k:e()}})})}let r=this.cn=n.reduce((o,l)=>o+l.p.length,0),a=this.cg=new ni;a.setAttribute("position",new Nt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),this.ca=new zn(new Float32Array(r*4),4),this.cb=new zn(new Float32Array(r*2),2),a.setAttribute("a",this.ca),a.setAttribute("b",this.cb),this.ci=[],n.forEach(o=>o.p.forEach(l=>this.ci.push({b:o,p:l,d:0}))),this.cm=new Qt(a,new Re({transparent:!0,depthWrite:!1,uniforms:{...$t},vertexShader:"attribute vec4 a;attribute vec2 b;varying vec2 v;varying vec3 vW,vR,vUp;varying float vA,vK,vH;uniform vec3 uCam;void main(){vec3 c=a.xyz;vec3 f=normalize(c-uCam);vec3 r=normalize(cross(f,vec3(0.,1.,0.))),u=cross(r,f);float ro=b.x*6.28;v=position.xy;vR=r;vUp=u;vW=c+(r*v.x+u*v.y)*a.w;float d=length(c-uCam);vA=smoothstep(a.w*.35,a.w*1.6,d)*smoothstep(4200.,3000.,d);vK=b.x;vH=b.y;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`precision highp float;precision highp sampler2DShadow;varying vec2 v;varying vec3 vW,vR,vUp;varying float vA,vK,vH;${ri}
void main(){float r=length(v);if(r>1.||vA<.01)discard;vec2 q=v*.17+vec2(vK*7.3,vK*3.1);vec2 dr=vec2(uT*.0012,0.);float n=texture(uDet,q+dr).r*.62+texture(uDet,q*2.7-dr).r*.38;float n2=texture(uDet,q*1.0+dr+vec2(dot(uSun,vR),dot(uSun,vUp))*.05).r*.62+n*.38;float e=(1.-r*r);float al=smoothstep(.24,.66,e*.75+(n-.5)*1.5);if(al<.004)discard;
 vec3 N=normalize(vR*v.x+vUp*v.y+normalize(uCam-vW)*sqrt(max(0.,1.-r*r)));float li=clamp(.5+.42*dot(N,uSun)+(n-n2)*2.6+vH*.25,0.,1.);vec3 V=normalize(uCam-vW);float bk=pow(max(dot(-V,uSun),0.),6.);
 vec3 c=uAT*(.75+.25*N.y)+uSunC*(.1+.46*li)+uSunC*bk*(1.-al*.7)*.7;c=mix(c,c*vec3(.8,.84,.95),(1.-li)*.5);c+=uFlash*vec3(.8,.85,1.2)*n;gl_FragColor=vec4(air(c,vW),al*vA*.8);}`})),this.cm.frustumCulled=!1,this.cm.renderOrder=8,t.scene.add(this.cm),this.ct=0}update(t,e,n){this.t=(this.t+t*this.speed*(this.t>.84||this.t<.2?1.7:1))%1;let i=this.t,r=0;for(;vc[r+1][0]<i;)r++;let a=vc[r],o=vc[r+1],l=Bn(0,1,(i-a[0])/(o[0]-a[0])),c=(x,w)=>w.lerpColors(a[x],o[x],l),u=(i-.25)*Math.PI*2,p=this.u.uSunD.value.set(Math.cos(u),Math.sin(u)*.92,.42).normalize(),d=this.u.uMoonD.value.set(-Math.cos(u)*.8,Math.max(.35,-Math.sin(u)*.8),-.5).normalize(),f=p.y>-.03,m=$t.uSun.value.copy(f?p:d);f&&m.y<.05&&(m.y=.05,m.normalize());let v=Ya(n.x,n.z),h=this.mood,g=Bn(2100,2500,Math.hypot(n.x,n.z));for(let x=0;x<9;x++)h[x]+=((x==1?v[x]*(1-g)+g:v[x]*(1-g))-h[x])*(1-Math.exp(-t*.7));c(1,$t.uSunC.value),f||$t.uSunC.value.copy(vc[0][1]);let y=f?Bn(-.03,.03,p.y):Bn(-.03,-.1,p.y);$t.uSunC.value.multiplyScalar(y),c(2,$t.uAT.value),c(3,$t.uAB.value),c(4,$t.uFC.value),c(5,$t.uFS.value),c(6,this.u.uZen.value);let _=De(a[7],o[7],l);$t.uNight.value=this.u.uStar.value=_;let b=1,S=De(1,.16,_);for(let x=0;x<9;x++){let w=Iy[x];if(!w||h[x]<.01)continue;let R=h[x]*w[1];$t.uFC.value.lerp(Cu.copy(w[0]).multiplyScalar(S),R),x==jn.storm&&(this.u.uZen.value.lerp(Cu.copy(w[0]).multiplyScalar(S*.6),R),$t.uSunC.value.multiplyScalar(1-R*.5)),x==jn.ember&&this.u.uZen.value.lerp(Cu.copy(w[0]).multiplyScalar(S*.7),R*.6),b+=(w[2]-1)*h[x]}$t.uFD.value.x=17e-5*b,this.u.uAur.value=Ot(h[jn.frost]*1.6+h[jn.sky]*.8),$t.uCloudS.value=.5*(1-_)+.1,this.night=_;let M=(Math.atan2(m.z,m.x)/(Math.PI*2)%1+1)%1*8;if($t.uSunA.value.set(Math.min(M,7.999),m.y/Math.hypot(m.x,m.z),0),this.sea.position.set(Math.round(e.position.x/4)*4,0,Math.round(e.position.z/4)*4),he.clouds){if(this.cm.visible=!0,(this.ct-=t)<0){this.ct=.12;let x=e.position;for(let E of this.banks)E.x+=t*0+.9,E.x>x.x+3600&&(E.x-=7200),E.x<x.x-3600&&(E.x+=7200),E.z>x.z+3600&&(E.z-=7200),E.z<x.z-3600&&(E.z+=7200);for(let E of this.ci){let I=E.b,F=E.p;E.x=I.x+F.x*I.r,E.y=I.y+F.y*I.r,E.z=I.z+F.z*I.r,E.d=(E.x-x.x)**2+(E.y-x.y)**2+(E.z-x.z)**2}this.ci.sort((E,I)=>I.d-E.d);let w=this.ca.array,R=this.cb.array;this.ci.forEach((E,I)=>{w[I*4]=E.x,w[I*4+1]=E.y,w[I*4+2]=E.z,w[I*4+3]=E.p.s*E.b.r,R[I*2]=E.p.k,R[I*2+1]=E.p.y*3}),this.ca.needsUpdate=this.cb.needsUpdate=!0}}else this.cm.visible=!1}},Cu=new Xt;var pe=new P,Dr=new P,Sp=new Zt,be=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[],this.st=[new qt]}get m(){return this.st[this.st.length-1]}push(t=0,e=0,n=0,i=0,r=1,a=0,o=0){let l=new qt().compose(new P(t,e,n),new Xe().setFromEuler(new an(a,i,o,"YXZ")),typeof r=="number"?new P(r,r,r):new P(...r));return this.st.push(this.m.clone().multiply(l)),this}pop(){return this.st.pop(),this}add(t,e,n={}){let i=t;if(n.at||n.s||n.r){i=t.clone();let m=new qt().compose(new P(...n.at||[0,0,0]),new Xe().setFromEuler(new an(...n.r||[0,0,0],"YXZ")),new P(...n.s?typeof n.s=="number"?[n.s,n.s,n.s]:n.s:[1,1,1]));i.applyMatrix4(m)}if(n.warp){let m=i.attributes.position;for(let v=0;v<m.count;v++){pe.fromBufferAttribute(m,v);let h=n.warp,g=n.wf||1;pe.x+=Be(pe.y*g+7,pe.z*g,1)*h,pe.y+=Be(pe.x*g,pe.z*g+3,2)*h,pe.z+=Be(pe.x*g+5,pe.y*g,3)*h,m.setXYZ(v,pe.x,pe.y,pe.z)}i.computeVertexNormals()}n.smooth||(i=i.index?i.toNonIndexed():i,i.computeVertexNormals());let r=i.attributes.position,a=i.attributes.normal,o=i.index;i.computeBoundingBox();let l=i.boundingBox.min.y,c=i.boundingBox.max.y,u=Array.isArray(e)?e.map(ue):typeof e=="function"?null:ue(e),p=new Xt;Sp.getNormalMatrix(this.m);let d=o?o.count:r.count,f=n.jit??.06;for(let m=0;m<d;m++){let v=o?o.getX(m):m;pe.fromBufferAttribute(r,v),Dr.fromBufferAttribute(a,v),u?u.length?p.lerpColors(u[0],u[1],(pe.y-l)/(c-l||1)):p.copy(u):e(pe,Dr,p);let h=1+f*Be(pe.x*1.7+pe.y*.9,pe.z*1.7-pe.y*1.3,4);this.c.push(p.r*h,p.g*h,p.b*h),this.g.push(n.glow||0),pe.applyMatrix4(this.m),Dr.applyMatrix3(Sp).normalize(),this.p.push(pe.x,pe.y,pe.z),this.n.push(Dr.x,Dr.y,Dr.z)}return this}box(t,e,n,i,r){return this.add(new ps(t,e,n),i,r)}cyl(t,e,n,i,r={}){return this.add(new In(t,e,n,r.n||8,1,!!r.open),i,r)}cone(t,e,n,i={}){return this.add(new zs(t,e,i.n||8),n,i)}ball(t,e,n={}){return this.add(new Sr(t,n.d??1),e,{smooth:1,...n})}lathe(t,e,n={}){return this.add(new Sa(t.map(i=>new st(...i)),n.n||12),e,n)}tube(t,e,n,i={}){let r=new _r(t.map(c=>new P(...c))),a=i.seg||t.length*4,o=i.n||6,l=new Ta(r,a,e,o);if(i.taper){let c=l.attributes.position;for(let u=0;u<=a;u++){let p=r.getPointAt(u/a),d=1+(i.taper-1)*Math.pow(u/a,i.tp||1);for(let f=0;f<=o;f++)pe.fromBufferAttribute(c,u*(o+1)+f).sub(p).multiplyScalar(d).add(p),c.setXYZ(u*(o+1)+f,pe.x,pe.y,pe.z)}}return this.add(l,n,{smooth:1,...i})}torus(t,e,n,i={}){return this.add(new wa(t,e,i.n||8,i.seg||24,i.arc||Math.PI*2),n,{smooth:1,...i})}geo(){let t=new ye;return t.setAttribute("position",new Nt(this.p,3)),t.setAttribute("normal",new Nt(this.n,3)),t.setAttribute("color",new Nt(this.c,3)),t.setAttribute("glow",new Nt(this.g,1)),t.computeBoundingSphere(),t}};function Ai(s,t,e,n,i=1){let r=new Sr(s,t),a=r.attributes.position,o=r.attributes.normal;for(let l=0;l<a.count;l++){pe.fromBufferAttribute(a,l);let c=1+e*Be(pe.x/s*1.6+n,pe.y/s*1.6+pe.z/s*1.3+n*2,n);pe.multiplyScalar(c),pe.y*=i,a.setXYZ(l,pe.x,pe.y,pe.z)}return r}var Nr=(s,t)=>{let e=ue(s),n=ue(t);return(i,r,a)=>a.lerpColors(e,n,Ot(.5+r.y*.42+Be(i.x*.8,i.z*.8,3)*.25))},Ap={oak(s,t){let e=Pn(3);t?s.cyl(.3,.45,4,"#5a422c",{at:[0,2,0],n:4}):s.cyl(.28,.5,4.4,["#4a3423","#6e5236"],{at:[0,2.1,0],n:6});let n=[[0,6.6,0,2.9],[1.9,5.5,.6,2],[-1.6,5.6,1.1,2.1],[.1,5.4,-1.9,2],[-.6,8,.2,1.9]];(t?n.slice(0,3):n).forEach((i,r)=>s.add(Ai(i[3]*(t?1.25:1),t?0:2,.3,r+1,.86),Nr("#2b5122","#76994a"),{at:i.slice(0,3),smooth:1,glow:-1}))},fir(s,t){s.cyl(.16,.42,3,"#4b3626",{at:[0,1.5,0],n:t?4:6});let e=t?3:6;for(let n=0;n<e;n++){let i=n/e;s.add(new zs(2.7*(1-i*.82),t?4.6:3,t?5:9,1,!0),(r,a,o)=>{o.set("#1f4a36").lerp(ue("#5b8a58"),Ot((r.y+1)/3)),o.lerp(ue("#d5e2ec"),.7*Bn(-.3,.9,r.y*.6+Be(r.x*2,r.z*2,n)*.6))},{at:[0,2.6+i*8.4,0],r:[0,n*1.1,0],warp:t?0:.28,wf:1.4,glow:-1})}},palm(s,t){let e=[[0,0,0],[.3,2.6,0],[.9,5.2,.1],[1.7,7.6,.2]];s.tube(e,.2,["#8a6a45","#b39166"],{seg:t?3:7,n:t?4:6});for(let n=0;n<(t?6:9);n++){let i=n/(t?6:9)*6.283,r=new Zn(1.1,4.2,2,t?2:4),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=(a.getY(o)+2.1)/4.2,u=Math.sin(Math.PI*Math.min(1,c*.9+.1)),p=c*4;a.setXYZ(o,l*u*1.1,Math.sin(c*1.5)*1.3-c*c*2.2-Math.abs(l)*.7*u,p)}r.computeVertexNormals(),s.add(r,Nr("#3b7a2c","#9cc845"),{at:[1.7,7.6,.2],r:[0,i,0],smooth:1,glow:-.4})}if(!t)for(let n=0;n<3;n++)s.ball(.24,"#6b4a26",{at:[1.7+Math.cos(n*2.1)*.35,7.3,.2+Math.sin(n*2.1)*.35],d:0})},blossom(s,t){if(s.tube([[0,0,0],[.2,1.8,.1],[-.3,3.4,0]],.36,["#3d2a2a","#64484a"],{n:t?4:6,seg:t?2:6}),!t)for(let[n,i]of[[.6,1.9],[2.8,2.1],[4.7,1.8]])s.tube([[-.2,3,0],[Math.cos(n)*i*.6,4.3,Math.sin(n)*i*.6],[Math.cos(n)*i,5,Math.sin(n)*i]],.17,"#5a4042",{n:5,seg:4});let e=[[0,6.3,0,2.4],[2.3,5.4,.7,2],[-2.1,5.6,.9,2.1],[.3,5.3,-2.3,1.9],[-.7,5.1,2.4,1.7]];(t?e.slice(0,3):e).forEach((n,i)=>s.add(Ai(n[3]*(t?1.25:1),t?0:2,.34,i+11,.66),Nr("#c85f86","#ffc9d6"),{at:n.slice(0,3),smooth:1,glow:-1}))},char(s,t){s.tube([[0,0,0],[.2,2.6,0],[-.2,5,.2],[.3,7.2,.1]],.3,["#171210","#3a2c26"],{n:t?3:5,seg:t?3:7});for(let e=0;e<(t?2:5);e++){let n=e*2.3,i=2.6+e*.9;s.tube([[0,i,0],[Math.cos(n)*1.1,i+.8,Math.sin(n)*1.1],[Math.cos(n)*1.7,i+2,Math.sin(n)*1.7]],.11,"#241b18",{n:3,seg:3})}},cactus(s,t){s.cyl(.5,.55,4.6,["#3f6b34","#6f9a45"],{at:[0,2.3,0],n:t?5:9,smooth:1}),s.ball(.5,"#6f9a45",{at:[0,4.6,0],d:t?0:1});for(let[e,n]of[[1,1.9],[-1,2.5]])s.tube([[0,n,0],[e*1.1,n+.1,0],[e*1.35,n+.7,0],[e*1.35,n+1.9,0]],.32,["#3f6b34","#6f9a45"],{n:t?4:7,seg:t?3:7}),t||s.ball(.32,"#e86a7c",{at:[e*1.35,n+1.95,0],d:0})},giant(s,t){s.lathe([[1.5,0],[.8,1.2],[.6,5],[.55,11]],["#4f3c2a","#7b6447"],{n:t?5:8});let e=[[0,12.6,0,4],[3,11.4,1,2.8],[-2.7,11.8,1.4,2.9],[.4,11.2,-3.1,2.7],[-1,14.4,-.5,2.4]];if((t?e.slice(0,3):e).forEach((n,i)=>s.add(Ai(n[3]*(t?1.2:1),t?0:2,.32,i+21,.55),Nr("#1c522b","#66994a"),{at:n.slice(0,3),smooth:1,glow:-1})),!t)for(let n=0;n<7;n++){let i=n*.9;s.box(.1,2.4+n%3,.1,"#3f7a30",{at:[Math.cos(i)*2.6,9.6-n%3*.5,Math.sin(i)*2.6]})}},bent(s,t){s.tube([[0,0,0],[.5,2.2,0],[1.7,3.8,.1],[3.4,4.8,.2]],.27,["#2f2a33","#544a55"],{n:t?4:6,seg:t?3:7}),[[3.4,5.2,.2,1.5],[2,4.9,.6,1.2],[4.6,5.1,-.3,1.1]].slice(0,t?2:3).forEach((e,n)=>s.add(Ai(e[3]*(t?1.3:1),t?0:1,.4,n+31,.42),Nr("#23403f","#5f8a78"),{at:e.slice(0,3),smooth:1,glow:-1}))},rock(s,t){s.add(Ai(1.7,t?0:2,.75,41,.78),["#8c877f","#bdb7ab"],{at:[0,.7,0],smooth:!t}),t||s.add(Ai(.8,1,.7,44,.8),["#8c877f","#b3ada1"],{at:[1.7,.3,.6]})},bush(s,t){[[0,.8,0,1.2],[1,.6,.4,.8],[-.8,.6,.6,.85]].slice(0,t?1:3).forEach((e,n)=>s.add(Ai(e[3],t?0:1,.35,n+51,.8),Nr("#315824","#7f9f48"),{at:e.slice(0,3),smooth:1,glow:-1}))},crystal(s,t){for(let e=0;e<(t?2:5);e++){let n=e*1.26,i=e?.5:.05,r=e?2.6+e%3:5.2;s.add(new In(0,.62,r,5),["#4aa0e0","#d8f6ff"],{at:[Math.cos(n)*(e?1:0),r*.42,Math.sin(n)*(e?1:0)],r:[Math.sin(n)*i,0,-Math.cos(n)*i],glow:.35})}}},Ys=Object.keys(Ap),wp=Object.fromEntries(Ys.map((s,t)=>[s,t]));var _c={oak:9,fir:12,palm:8,blossom:7.5,char:7,cactus:5,giant:16,bent:6,rock:2,bush:1.6,crystal:4.5},tn=160,qs=32,Py=11,ss=ue("#ffffff"),Ly={oak:["#ffffff","#ffe2a0","#e8ffd8","#ffd0a0"],blossom:["#ffffff","#ffd9e2","#fff2f6","#ff9fbe"],fir:["#ffffff","#dff0e4"],giant:["#ffffff","#e4ffc8","#c8f0d8"],rock:["#ffffff"]},Xs=Object.fromEntries(Object.entries(Ly).map(([s,t])=>[s,t.map(ue)])),Tp=["#cfc6b6","#d8cfb8","#c3cfe0","#6a5650","#e8a070","#d8b8b0","#c2ccc0","#c4ccc0","#7d7c9a"].map(ue),Mc=class{constructor(t){this.v=t,this.ch=new Map,this.ex=[],this.burn=new Map,this.ms=Ys.map((e,n)=>[0,1].map(i=>{let r=new be;Ap[e](r,i);let a=r.geo(),o=new ni;for(let p in a.attributes)o.setAttribute(p,a.attributes[p]);let l=i?["oak","fir","blossom","giant","rock","bush"].includes(e)?6e3:2600:900,c=new Ea(new Float32Array(l*9),9,1);c.setUsage(bi),o.setAttribute("i0",new Us(c,4,0)),o.setAttribute("i1",new Us(c,2,4)),o.setAttribute("i2",new Us(c,3,6)),o.instanceCount=0;let u=new Qt(o,this.mat(i));return u.frustumCulled=!1,i||ai(u),t.scene.add(u),{m:u,g:o,b:c,cap:l,n:0,h:_c[e]}})),this.cnt=0,this.grass()}mat(t){let e=`attribute vec3 color;attribute float glow;attribute vec4 i0;attribute vec2 i1;attribute vec3 i2;varying vec3 vW,vN,vC;varying float vL,vB;uniform float uT,uFar;uniform vec3 uCam;
void main(){float c=cos(i1.x),s=sin(i1.x);mat2 R=mat2(c,-s,s,c);vec3 p=position;float bu=i1.y;vL=max(-glow,0.);if(bu>0.)p=mix(p,vec3(p.x*.35,p.y*.8,p.z*.35),bu*vL);float d=length(i0.xz-uCam.xz);float k=i0.w*smoothstep(uFar,uFar*.86,d);p*=k;p.xz=R*p.xz;vN=normal;vN.xz=R*vN.xz;
 float w=sin(uT*1.6+i0.x*.05+i0.z*.07)*.5+sin(uT*3.7+i0.x*.3+p.y)*.25;p.x+=w*p.y*p.y*.0022*(1.-step(.5,glow*0.));vC=color*i2;vB=bu;vC*=1.-bu*.85;if(glow>0.)vL=-glow;vec3 q=p+i0.xyz;vW=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,n=a=>`precision highp float;precision highp sampler2DShadow;varying vec3 vW,vN,vC;varying float vL,vB;${ri}
void main(){vec3 V=normalize(uCam-vW);vec3 N=normalize(vN);${t?"":`float n=texture(uDet,(vW.xz+vW.y*vec2(.7,.4))*.21).b*.5+texture(uDet,(vW.zy+vW.x*.5)*.13).a*.5;if(vL>.5){float e=abs(dot(N,${a?"uSun":"V"}));if(e<.12+(n-.3)*.75)discard;N=normalize(N+(vec3(texture(uDet,vW.xz*.17).r,texture(uDet,vW.xy*.17).r,texture(uDet,vW.zy*.17).r)-.5)*1.5);}`}
 ${a?"gl_FragColor=vec4(1.);}":`vec3 a=vC;${t?"":"if(vL>0.)a*=.5+1.*n;"}if(!gl_FrontFacing&&vL<=0.)N=-N;float sh=cloudS(vW.xz)*${t?"shadowFar(vW.xz)":"min(shadowNear(vW,N),shadowFar(vW.xz))"};float ao=vL>0.?.55+.45*clamp(N.y*.6+.6,0.,1.):.9;vec3 c=shade(a,N,V,vW,sh,ao,20.,.0);if(vL>0.)c+=a*uSunC*sh*(.18+.5*pow(max(dot(-V,uSun),0.),3.))*(1.-vB);if(vL<0.)c+=a*-vL*(1.+3.*uNight);c+=uFlash*a*.4;gl_FragColor=vec4(air(c,vW),1.);}`}`,i={...$t,uFar:this.far=this.far||{value:1500}},r=new Re({side:Ke,uniforms:i,vertexShader:e,fragmentShader:n(0),defines:he.soft&&!t?{SOFT:1}:{}});return r.depthTwin=new Re({side:Ke,uniforms:i,vertexShader:e,fragmentShader:n(1),colorWrite:!1}),r}add(t,e,n,i,r,a,o=ss){this.ex.push([wp[t],e,n,i,r,a,o])}clear(t,e,n){(this.no=this.no||[]).push([t,e,n])}plant(t,e){let n=Ys.map(()=>[]),i=t*tn-ke,r=e*tn-ke,a=tn/Py|0,o=(this.no||[]).filter(d=>Math.abs(d[0]-i-tn/2)<d[2]+tn&&Math.abs(d[1]-r-tn/2)<d[2]+tn),l=new P,c=-99,u=999,p=(d,f,m,v,h,g,y)=>{n[wp[d]].push(f,m,v,h,g,0,y.r,y.g,y.b),c=Math.max(c,m+_c[d]*h),u=Math.min(u,m)};for(let d=0;d<a;d++)for(let f=0;f<a;f++){let m=t*a+f,v=e*a+d,h=li(m,v,1),g=li(m,v,2),y=li(m,v,3),_=li(m,v,4),b=li(m,v,5),S=i+(f+.15+h*.7)*tn/a,M=r+(d+.15+g*.7)*tn/a,x=fe(S,M);if(x<1.6||o.some(N=>Math.hypot(S-N[0],M-N[1])<N[2]))continue;xc(S,M,l);let w=1-l.y,R=Ya(S,M),E=y,I=0;for(;I<8&&(E-=R[I])>0;)I++;Math.hypot(S,M)>2150&&(I=9);let D=Bn(-.12,.28,Be(S/230,M/230,6)+Be(S/70,M/70,7)*.35);if(w>.3){_<.12&&w<.5&&p("rock",S,x-.4,M,.6+b*1.6,h*6.3,Tp[Math.min(I,7)]);continue}let U=.8+b*.6,B=N=>Xs[N][li(m,v,8)*li(m,v,9)*Xs[N].length|0],k=()=>_>.965&&p("rock",S,x-.3,M,.4+b*b*2.4,h*6.3,Tp[Math.min(I,8)]);switch(I){case 0:case 1:_<D*.55*(1-w*2)?p("oak",S,x-.2,M,U*1.15,h*6.3,B("oak")):_<D*.7+.03?p("bush",S,x-.1,M,U,h*6.3,ss):k();break;case 2:x<330+b*60&&_<(.15+D*.6)*(1-w*2.2)?p("fir",S,x-.2,M,U*1.2,h*6.3,B("fir")):_>.985?p("crystal",S,x-.4,M,U,h*6.3,ss):k();break;case 3:{let N=Math.hypot(S-dn.x,M-dn.z);if(N<330)break;(N>820?_<D*.4:_<.09)?p(N>820?"oak":"char",S,x-.2,M,U*1.2,h*6.3,N>820?B("oak"):ss):k();break}case 4:x<16&&_<.28*D+.05?p("palm",S,x-.2,M,U*1.2,h*6.3,ss):_<.055?p("cactus",S,x-.2,M,U*.95,h*6.3,ss):k();break;case 5:_<(.12+D*.55)*(1-w*2)?p("blossom",S,x-.2,M,U*1.3,h*6.3,B("blossom")):_<D*.75?p("bush",S,x-.1,M,U*.8,h*6.3,Xs.blossom[1]):k();break;case 6:x<7&&_<.3?p("palm",S,x-.2,M,U*1.1,h*6.3,ss):_<.2+D*.45?p("giant",S,x-.4,M,U*.85,h*6.3,B("giant")):_<.85&&p("bush",S,x-.1,M,U*1.2,h*6.3,Xs.giant[1]);break;case 7:_<D*.42*(1-w*2)?p(b>.7?"blossom":"oak",S,x-.2,M,U*1.05,h*6.3,b>.7?Xs.blossom[2]:Xs.oak[2]):k();break;case 8:_<.1+D*.3?p("bent",S,x-.2,M,U*1.35,Be(S/300,M/300,2)*.8,ss):_>.975?p("crystal",S,x-.4,M,U*.8,h*6.3,Xs.blossom[1]):k();break;case 9:_<.3?p("palm",S,x-.2,M,U*1.1,h*6.3,ss):k()}}return{L:n.map(d=>new Float32Array(d)),top:c,bot:u,x:i+tn/2,z:r+tn/2}}get(t,e){let n=e*qs+t,i=this.ch.get(n);return i||this.ch.set(n,i=this.plant(t,e)),i}finish(){let t=new Map;for(let e of this.ex){let n=(e[1]/200|0)*999+(e[3]/200|0),i=t.get(n);i||t.set(n,i={A:Ys.map(()=>[]),x:0,z:0,n:0,top:-99,bot:999}),i.A[e[0]].push(e[1],e[2],e[3],e[4],e[5],0,e[6].r,e[6].g,e[6].b),i.x+=e[1],i.z+=e[3],i.n++,i.top=Math.max(i.top,e[2]+15),i.bot=Math.min(i.bot,e[2])}this.xc=[...t.values()].map(e=>({L:e.A.map(n=>new Float32Array(n)),x:e.x/e.n,z:e.z/e.n,top:e.top,bot:e.bot}))}near(t,e,n,i){let r=Math.floor((t-n+ke)/tn),a=Math.floor((t+n+ke)/tn),o=Math.floor((e-n+ke)/tn),l=Math.floor((e+n+ke)/tn);for(let c=Math.max(0,o);c<=Math.min(qs-1,l);c++)for(let u=Math.max(0,r);u<=Math.min(qs-1,a);u++){let p=this.ch.get(c*qs+u);p&&p.L.forEach((d,f)=>{for(let m=0;m<d.length;m+=9)(d[m]-t)**2+(d[m+2]-e)**2<n*n&&i(Ys[f],d,m)})}}ignite(t,e,n){this.burn.set(t.byteOffset+"/"+e+"/"+t[e]+t[e+2],{A:t,o:e,t:0,left:n})}update(t,e,n){for(let[f,m]of this.burn)m.t+=t,m.A[m.o+5]=m.t<4?m.t/4:m.t<70?1:Math.max(0,1-(m.t-70)/12),m.t>82&&this.burn.delete(f);this.far.value=1500*he.trees;let i=e.position,r=this.far.value;for(let f of this.ms)for(let m of f)m.n=0;let a=Math.max(0,Math.floor((i.x-r+ke)/tn)),o=Math.min(qs-1,Math.floor((i.x+r+ke)/tn)),l=Math.max(0,Math.floor((i.z-r+ke)/tn)),c=Math.min(qs-1,Math.floor((i.z+r+ke)/tn)),u=0,p=this.sp=this.sp||new Fn,d=f=>{let m=Math.hypot(f.x-i.x,f.z-i.z,Math.max(0,i.y-f.top));if(m-115>r||(p.center.set(f.x,(f.top+f.bot)/2,f.z),p.radius=115+(f.top-f.bot)/2,f.top<f.bot||!n.intersectsSphere(p)))return;let v=m<(he.trees>.8?250:170)?0:1;f.L.forEach((h,g)=>{if(!h.length||v&&m>800&&(Ys[g]=="bush"||Ys[g]=="rock"))return;let y=this.ms[g][v],_=h.length/9;y.n+_>y.cap||(y.b.array.set(h,y.n*9),y.n+=_)})};for(let f=l;f<=c;f++)for(let m=a;m<=o;m++){let v=f*qs+m,h=this.ch.get(v);if(!h){if(u>(this.warm?999:3))continue;let g=m*tn-ke+80,y=f*tn-ke+80;if(Math.hypot(g-i.x,y-i.z)>r+100)continue;h=this.get(m,f),u++}d(h)}this.xc?.forEach(d),this.warm=!1;for(let f of this.ms)for(let m of f)m.g.instanceCount=m.n,m.m.visible=m.n>0,m.n&&(m.b.clearUpdateRanges(),m.b.addUpdateRange(0,m.n*9),m.b.needsUpdate=!0);if(this.gm.visible=he.grass>0&&i.y-fe(i.x,i.z)<110,this.gm.visible){let f=this.gs;this.gm.material.uniforms.uO.value.set(Math.floor(i.x/f)*f,Math.floor(i.z/f)*f)}}grass(){let t=this.gn=he.grass>=1?150:90,e=this.gs=1.25,n=new ni,i=[];for(let a=0;a<3;a++){let o=a*2.1,l=Math.cos(o),c=Math.sin(o);i.push(-l*.09+c*.1,0,-c*.09+l*.1,l*.09+c*.1,0,c*.09+l*.1,c*.35,1,l*.35)}n.setAttribute("position",new Nt(i,3));let r=new Float32Array(t*t*2);for(let a=0;a<t;a++)for(let o=0;o<t;o++)r[(a*t+o)*2]=o-t/2,r[(a*t+o)*2+1]=a-t/2;n.setAttribute("id2",new zn(r,2)),this.gm=new Qt(n,new Re({side:Ke,uniforms:{...$t,uH:{value:null},uGA:{value:null},uNm:{value:null},uO:{value:new st}},vertexShader:`attribute vec2 id2;varying vec3 vC,vW;varying float vH;uniform vec2 uO;uniform float uT;uniform vec3 uCam;uniform sampler2D uGA,uNm,uDet;${Hs}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 c=id2*${e}+uO;float a=hs(floor(c+.5)),b=hs(floor(c+.5)+7.);vec2 w=c+(vec2(a,b)-.5)*${(e*1.6).toFixed(2)};vec2 v=w/5120.+.5;vec4 G=textureLod(uGA,v,1.);vec3 g=G.rgb*G.rgb;float gr=smoothstep(.0,.05,g.g-g.r*.86)*(1.-G.a);vec3 n=textureLod(uNm,v,0.).xyz*2.-1.;gr*=smoothstep(.55,.4,length(n.xy));float d=length(w-uCam.xz);gr*=smoothstep(${(t*e/2).toFixed(0)}.,${(t*e/2*.7).toFixed(0)}.,d);float hh=hT(w);gr*=step(2.5,hh);float cl=texture(uDet,w/40.).r;float H=gr*(.55+b*.8)*(.5+1.5*smoothstep(.4,.65,cl))*1.05;
 if(H<.12){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 p=position;float r=a*6.28;p.xz=mat2(cos(r),-sin(r),sin(r),cos(r))*p.xz*(.9+b);float t=p.y;p.y*=H;float wi=sin(uT*2.+w.x*.2+w.y*.13)*.3+.25*sin(uT*4.3+w.x*.7);p.x+=wi*t*t*H*.6;p.z+=wi*t*.2*H;float push=smoothstep(9.,2.,length(w-uCam.xz)*.0+9.);vec3 q=vec3(w.x,hh-.05,w.y)+p;
 vC=g*vec3(.92,.94,.8)*mix(.6,1.55,t);if(b>.965&&t>.5){float k=fract(a*9.);vC=k<.33?vec3(.9,.75,.15):k<.66?vec3(.85,.85,.9):vec3(.75,.2,.4);}vH=t;vW=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,fragmentShader:`precision highp float;precision highp sampler2DShadow;varying vec3 vC,vW;varying float vH;${ri}
void main(){vec3 V=normalize(uCam-vW);float sh=shadowNear(vW,vec3(0.,1.,0.))*cloudS(vW.xz)*shadowFar(vW.xz);vec3 c=shade(vC,normalize(vec3(0.,1.,0.)+V*.25),V,vW,sh,.6+.4*vH,10.,0.);c+=vC*uSunC*sh*pow(max(dot(-V,uSun),0.),3.)*.7*vH;gl_FragColor=vec4(air(c,vW),1.);}`})),this.gm.frustumCulled=!1,this.v.scene.add(this.gm)}link(t){let e=this.gm.material.uniforms;e.uH=t.uH,e.uGA.value=t.G.textures[0],e.uNm.value=t.nm}};var Ln=[[-1260,430,-1190,118],[-1010,360,-1330,70],[-1480,500,-1010,84],[-1530,395,-1400,66],[-1080,560,-960,58],[-1310,640,-1430,74],[-860,470,-1130,46],[-1700,585,-1230,52],[-1190,730,-1190,60],[-1420,330,-1180,38],[-1120,300,-1130,30],[-930,640,-1420,40],[-1620,690,-930,44]].map(([s,t,e,n],i)=>({x:s,y:t,z:e,r:n,s:i+1})),bc=(s,t)=>s.r*(1+.22*Be(Math.cos(t)*1.4+s.s*3,Math.sin(t)*1.4,s.s)+.08*Be(Math.cos(t)*5,Math.sin(t)*5,s.s+9));function Ei(s,t,e){let n=t-s.x,i=e-s.z,r=Math.hypot(n,i);if(r>s.r*1.35)return null;let a=bc(s,Math.atan2(i,n));if(r>a)return null;let o=r/a;return s.y+(Wa(t/60,e/60,3,s.s)*9+3)*(1-o*o)*Ot(s.r/70)-6*o*o*o*o*o*o}function Ru(s,t,e){let n=t-s.x,i=e-s.z,r=Math.hypot(n,i),a=bc(s,Math.atan2(i,n)),o=Math.min(1,r/a),l=vp(n/(s.r*.3)+s.s,i/(s.r*.3),s.s,.8);return s.y-7-s.r*1.05*Math.pow(1-o*o,.8)*(.55+.75*Math.pow(1-Math.min(1,l[0]*1.3),1.4))}function Ep(s,t){let e=cn({vp:ns.vp,v0:ns.v0,f:"vec2 s=abs(N.x)>abs(N.z)?vW.zy:vW.xy;float n=texture(uDet,vW.xz/16.).b,q=texture(uDet,s/38.).g,q2=texture(uDet,s/70.).r;float up=smoothstep(.55,.8,N.y);vec3 a=vC.rgb*mix((1.1-.6*q)*(.7+.6*q2),.65+.7*n,up);float sh=shadowNear(vW,N)*cloudS(vW.xz);vec3 c=shade(a,N,V,vW,sh,mix(.75,1.,up),20.,.02);gl_FragColor=vec4(air(c,vW),1.);"}),n=ue("#4f8f3c"),i=ue("#93b04a"),r=ue("#8b8f86"),a=ue("#5d5a6e"),o=new Xt,l=Pn(77),c=[];for(let v of Ln){let y=[],_=[],b=[],S=(E,I)=>{for(let F=0;F<72;F++){let D=F/72*Math.PI*2,U=bc(v,D)*I*.9995,B=v.x+Math.cos(D)*U,k=v.z+Math.sin(D)*U,N=E?Ei(v,B,k)??v.y-6:Ru(v,B,k);y.push(B,N,k),E?o.lerpColors(n,i,Ot(.5+Be(B/22,k/22,4)*.9)):o.lerpColors(r,a,Ot((v.y-N)/v.r)*.9+Be(B/9,N/9,2)*.12),_.push(o.r,o.g,o.b)}};for(let E=0;E<=16;E++)S(1,Math.pow(E/16,.8)+1e-4);for(let E=0;E<=16;E++)S(0,1-Math.pow(E/16,1.2)*.9999);for(let E=0;E<33;E++)for(let I=0;I<72;I++){let F=E*72+I,D=E*72+(I+1)%72;b.push(F,D,F+72,D,D+72,F+72)}let x=new ye;x.setAttribute("position",new Nt(y,3)),x.setAttribute("color",new Nt(_,3)),x.setAttribute("glow",new Nt(new Float32Array(y.length/3),1)),x.setIndex(b),x.computeVertexNormals();let w=new Qt(x,e);s.scene.add(ai(w));let R=v.r*v.r/230;for(let E=0;E<R;E++){let I=l()*6.28,F=Math.sqrt(l())*.86*v.r,D=v.x+Math.cos(I)*F,U=v.z+Math.sin(I)*F,B=Ei(v,D,U);if(B==null||v.s==1&&F<34)continue;let k=l();t.add(k<.42?"blossom":k<.62?"oak":k<.8?"bush":k<.93?"rock":"crystal",D,B-.3,U,.7+l()*.5,l()*6.28,k<.42?ue(["#ffffff","#e8d8ff","#fff4f8"][l()*3|0]):void 0)}if(v.r>55){let E=l()*6.28,I=bc(v,E)*.97;c.push({x:v.x+Math.cos(E)*I,z:v.z+Math.sin(E)*I,y:v.y-3,a:E,w:5+v.r*.05,h:v.y*.8})}}let u=[],p=[],d=[];for(let v of c){let h=u.length/3,g=14,y=-Math.sin(v.a),_=Math.cos(v.a),b=Math.cos(v.a),S=Math.sin(v.a);for(let M=0;M<=g;M++){let x=M/g,w=Math.sqrt(x)*9,R=v.w*(1+x*1.2);for(let E of[-1,0,1])u.push(v.x+y*R*E+b*(w+(E?0:1.5)),v.y-x*x*v.h*.6-x*v.h*.4,v.z+_*R*E+S*(w+(E?0:1.5))),p.push(E*.5+.5,x*v.h/60)}for(let M=0;M<g;M++)for(let x=0;x<2;x++){let w=h+M*3+x;d.push(w,w+1,w+3,w+1,w+4,w+3)}}let f=new ye;f.setAttribute("position",new Nt(u,3)),f.setAttribute("normal",new Nt(u.map((v,h)=>h%3==1?1:0),3)),f.setAttribute("uv",new Nt(p,2)),f.setIndex(d);let m=new Qt(f,cn({two:1,tr:1,v0:"vUv=uv;",f:"float n=texture(uDet,vec2(vUv.x*.5,vUv.y*.35-uT*.34)).b*.6+texture(uDet,vec2(vUv.x*.9,vUv.y*.2-uT*.22)).r*.6;float e=smoothstep(0.,.28,vUv.x)*smoothstep(1.,.72,vUv.x);float a=smoothstep(.35,.75,n*e+e*.25)*smoothstep(6.,1.5,vUv.y);vec3 c=(uAT*.9+uSunC*.4)*vec3(.92,.97,1.)*(.7+.5*n);gl_FragColor=vec4(air(c,vW),a*.85);"}));return m.renderOrder=7,s.scene.add(m),c}var hi={},Ur=[],_s=(s,t,e,n,i)=>{hi[s]={i:Ur.length,p:t,x:e,y:n,z:i},Ur.push(s)};_s("root",null,0,0,-1.1);_s("spine","root",0,.05,-.3);_s("chest","spine",0,.1,.6);[[.3,1.45],[.56,1.92],[.86,2.36],[1.14,2.78],[1.36,3.2]].forEach((s,t)=>_s("neck"+t,t?"neck"+(t-1):"chest",0,s[0],s[1]));_s("head","neck4",0,1.5,3.62);_s("jaw","head",0,1.38,3.76);for(let s=0;s<9;s++)_s("tail"+s,s?"tail"+(s-1):"root",0,-.012*s,-1.72-.62*s);for(let[s,t]of[["L",1],["R",-1]]){let e=(n,i,r,a,o)=>_s(n+s,/^(root|spine|chest)$/.test(i)?i:i+s,r*t,a,o);e("arm","chest",.5,.52,.98),e("fore","arm",1.75,.8,.3),e("hand","fore",3.15,.92,1.2),e("fa","hand",3.3,.92,1.2),e("fa2","fa",5.35,.95,1.35),e("fb","hand",3.28,.92,1.1),e("fb2","fb",5.1,.92,.25),e("fc","hand",3.24,.9,1.02),e("fc2","fc",4.35,.88,-.55),e("fd","hand",3.18,.9,.98),e("fd2","fd",3.45,.84,-.75),e("hip","root",.42,-.1,-1.15),e("knee","hip",.66,-.62,-.72),e("ankle","knee",.66,-1.18,-1.36),e("foot","ankle",.66,-1.56,-1.12),e("sho","chest",.44,-.12,.98),e("elb","sho",.64,-.72,.62),e("wri","elb",.62,-1.28,.9),e("paw","wri",.62,-1.57,1)}var JS=Ur.length;var Zs={ember:["#8f1a12","#d8401c","#f3b765","#f2dcb0","#e2481a","#5d0e18","#ff7a1e","#ffd23c"],rime:["#2f6fb0","#9fd4ee","#f3fbff","#dff3ff","#7fd0f2","#2a4fa8","#7fe6ff","#f0ffff"],bramble:["#1f5a2c","#5e9f35","#e3d38a","#7a4a24","#c9a637","#2d6b2c","#b7ff4a","#ffe25a"],tempest:["#2a1f63","#5b48c8","#c9bdf5","#f0c64c","#6a4be0","#1c1450","#ffe66b","#fff3a0"],obsidian:["#17131a","#33262c","#5a3a34","#c9b49a","#4a1d1a","#120d12","#ff4a12","#ff8a2a"],aurum:["#b9781a","#f0b93a","#fff0bd","#ffffff","#ffcf5a","#c2571c","#fff2a8","#8ff5ff"]},Iu={};function Rp(s){let t=dc(new Uint8Array(s)),e=t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength),n=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n))),r=Math.ceil((8+n)/4)*4;for(let a of i){let o=new ye,l=a.n,c=new Int16Array(e,r+a.P,l*4),u=new Float32Array(l*3),p=new Int16Array(e,r+a.T,l*2),d=new Float32Array(l*2);for(let f=0;f<l;f++)u[f*3]=c[f*4]/3500,u[f*3+1]=c[f*4+1]/3500,u[f*3+2]=c[f*4+2]/3500;for(let f=0;f<l*2;f++)d[f]=p[f]/2e3;o.setAttribute("position",new Pe(u,3)),o.setAttribute("normal",new Pe(new Int8Array(e,r+a.Q,l*4),4,!0)),o.setAttribute("uv",new Pe(d,2)),o.setAttribute("skinWeight",new Pe(new Uint8Array(e,r+a.W,l*4),4,!0)),o.setAttribute("skinIndex",new Pe(new Uint8Array(e,r+a.J,l*4),4)),o.setAttribute("ex",new Pe(new Uint8Array(e,r+a.A,l*4),4,!0)),o.setIndex(new Pe(l<65536?new Uint16Array(e,r+a.I,a.ni):new Uint32Array(e,r+a.I,a.ni),1)),o.boundingSphere=new Fn(new P,9),Iu[a.id]=o}}var Dy=`uniform vec3 cB,cS,cL,cH,cM,cN,cG,cE;uniform vec4 uP;varying vec3 vE;
float scl(vec2 p,out float id){float r=floor(p.y);p.x+=.5*mod(r,2.);id=fract(sin(dot(vec2(floor(p.x),r),vec2(12.7,78.2)))*437.5);vec2 f=vec2(fract(p.x),fract(p.y)-.5);return 1.-smoothstep(.2,.62,length(vec2(max(.55-f.x,0.)*1.1,f.y*1.15)))*(1.)-(f.x)*.35;}`,Ny=`float k=vE.y*255.;float sh=shadowNear(vW,N);vec3 c=vec3(0.);float glow=uP.x;
if(k>1.5&&k<2.5){ // wing skin
 float rib=min(fract(vUv.x),1.-fract(vUv.x));vec2 q=vUv*vec2(5.,7.);float vein=texture(uDet,vec2(vUv.x*.9+vUv.y*.35,vUv.y*.5)).g;float n2=texture(uDet,vUv*.35).r;
 vec3 a=mix(cM,cN,smoothstep(.25,1.02,vUv.y+(n2-.5)*.5));a*=.72+.5*vein;a=mix(a*.55,a,smoothstep(0.,.13,rib));a*=mix(1.,.5,smoothstep(.93,1.,vUv.y));
 if(uP.w>.5){float w=texture(uDet,vUv*vec2(.6,.4)+uT*.01).g;a+=cG*.5*smoothstep(.72,.95,w)*uP.y;}
 c=shade(a,N,V,vW,sh,.9,24.,.12);float bk=max(-dot(N,uSun),0.);c+=a*a*1.6*uSunC*bk*(.35+.65*sh)+a*.12*uSunC*pow(max(dot(-V,uSun),0.),3.);
}else{
 vec3 a;float sp=.35,g=26.,ao=vE.x;
 if(k<.5||k>3.5&&k<4.5){float d=length(uCam-vW);float id;float th=vUv.y;vec2 q=vec2(vUv.x*8.5,th*(15.+3.*sin(vUv.x*.9)));float belly=smoothstep(.66,.74,th+.02*sin(vUv.x*30.));float s=scl(q,id);float fade=1.-smoothstep(18.,60.,d);
  float bs=fract(vUv.x*3.1);float bb=smoothstep(0.,.12,bs)*(1.-.35*bs);s=mix(s,bb,belly);
  a=mix(cB,cS,smoothstep(.1,.52,th+(texture(uDet,vec2(vUv.x*.12,th*.5)).r-.5)*.5));float bar=smoothstep(.52,.6,texture(uDet,vec2(vUv.x*.21,th*.25+.3)).r);a=mix(a,cB*.7,bar*.55*(1.-belly));a=mix(a,cL,belly);a*=mix(1.,.8+.35*id,fade);a*=mix(.85,.45+.75*s,fade);
  vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vUv),uy=dFdy(vUv);vec3 tg=dx*uy.y-dy*ux.y,bt=dy*ux.x-dx*uy.x;float dj=ux.x*uy.y-ux.y*uy.x;tg=normalize(tg*sign(dj)+1e-6);bt=normalize(bt*sign(dj)+1e-6);
  float ro=floor(q.y);vec2 f=vec2(fract(q.x+.5*mod(ro,2.)),fract(q.y)-.5);vec2 gd=mix(vec2(.42-.5*smoothstep(.5,0.,f.x),f.y*1.5),vec2(.5*(bs-.45),0.),belly);N=normalize(N+(tg*-gd.x+bt*gd.y)*.62*fade);sp=.34;g=30.;
  if(k>3.5)a=vec3(.35,.05,.05);
  if(uP.w>1.5){float w=texture(uDet,vW.xz*0.+vec2(vUv.x*.35,th*1.3)).g;float cr=smoothstep(.66,.9,w)*(1.-belly*.4);c=cG*cr*(1.5+1.5*uP.y+.6*sin(uT*2.+vUv.x));a*=1.-cr*.6;}
  if(uP.w>2.5)sp=1.6;
 }else if(k<1.5){a=mix(cH*.45,cH,vUv.x);a*=.8+.2*sin(vUv.x*60.);sp=.6;g=40.;if(uP.w>.5&&uP.w<1.5)c+=cG*uP.y*.6*smoothstep(.5,1.,vUv.x);}
 else if(k<3.5){float r=length(vUv);a=cE;float pu=smoothstep(.16,.1,abs(vUv.x)+.12*abs(vUv.y));c=cE*(1.6+uNight*2.)*(1.-pu);a=mix(cE*.5,vec3(0.),pu);sp=2.;g=120.;}
 else{a=vec3(.95,.9,.78);}
 vec3 e=c;float rim=pow(1.-max(dot(N,V),0.),3.);c=shade(a,N,V,vW,sh,ao,g,sp)+rim*uAT*.3*ao+rim*uSunC*.12*max(dot(-V,uSun)+.4,0.)*sh;c+=e;
 float thr=smoothstep(2.6,4.4,vE.z)*smoothstep(.5,.75,vUv.y);if(k<.5)c+=cG*glow*3.*thr*(.7+.3*sin(uT*30.));if(k>3.5&&k<4.5)c+=cG*(glow*8.+.12);
}
c+=cG*uP.z;gl_FragColor=vec4(air(c,vW),1.);`;function Cp(s){let t=Zs[s].map(ue),e={ember:0,rime:0,bramble:0,tempest:1,obsidian:2,aurum:3}[s];return cn({two:1,vp:"attribute vec4 ex;varying vec3 vE;uniform vec2 uB;",v0:"vUv=uv;vE=vec3(ex.xy,position.z);if(ex.y*255.>1.5&&ex.y*255.<2.5){float b=ex.x;transformed.y+=b*uB.x+b*sin(uT*17.+uv.x*6.+uv.y*5.)*uB.y*uv.y;}",fp:Dy,f:Ny,u:{cB:{value:t[0]},cS:{value:t[1]},cL:{value:t[2]},cH:{value:t[3]},cM:{value:t[4]},cN:{value:t[5]},cG:{value:t[6]},cE:{value:t[7]},uP:{value:new ce(0,.3,0,e)},uB:{value:new st}}})}var a2=new an,o2=new Xe;var Fr=class{constructor(t,e={}){this.id=t,this.o=new qn,this.bones=Ur.map((n,i)=>{let r=new vr,a=hi[n],o=a.p&&hi[a.p];return r.position.set(a.x-(o?o.x:0),a.y-(o?o.y:0),a.z-(o?o.z:0)),r}),Ur.forEach((n,i)=>{let r=hi[n].p;r&&this.bones[hi[r].i].add(this.bones[i])}),this.rest=this.bones.map(n=>n.position.clone()),this.mat=Cp(t),this.m=new la(Iu[t],this.mat),this.m.add(this.bones[0]),this.m.updateMatrixWorld(!0),this.m.bind(new ca(this.bones)),this.m.frustumCulled=!1,this.o.add(this.m),e.shadow!==!1&&ai(this.m),this.ph=0,this.ga=0,this.fold=0,this.tail=[...Array(9)].map(()=>({x:0,y:0})),this.s={flap:1,amp:1,ground:0,run:0,bank:0,pitch:0,turn:0,brake:0,dive:0,breath:0,grab:0,look:0,lookp:0,sleep:0,swim:0,roar:0},this.c={...this.s},this.idle=Math.random()*9}setKind(t){if(t==this.id)return;this.id=t,this.m.geometry=Iu[t];let e=this.mat.uniforms.uP.value;this.mat=Cp(t),this.mat.uniforms.uP.value.x=e.x,this.m.material=this.mat}b(t){return this.bones[hi[t].i]}r(t,e,n=0,i=0){this.bones[hi[t].i].rotation.set(e,n,i)}two(t,e,n,i){this.bones[hi[t+"L"].i].rotation.set(e,n,i,"ZYX"),this.bones[hi[t+"R"].i].rotation.set(e,-n,-i,"ZYX")}pose(t){let e=this.c,n=this.s;for(let N in n){let q=N=="bank"||N=="pitch"?7:N=="flap"||N=="ground"?6:N=="roar"||N=="breath"?14:5;e[N]+=(n[N]-e[N])*(1-Math.exp(-t*q))}let i=e.ground,r=1-i,a=this.idle+=t,o=e.sleep,l=De(5.2,9.5,Ot(n.flap-1))*(.35+.65*Math.min(1,e.flap+.25));this.ph+=t*l;let c=this.ph,u=e.flap*e.amp*r,p=Math.sin(c),d=Math.max(0,Math.cos(c)),f=1-Math.min(1,e.flap),m=u*d*.42+e.dive*.75*r+e.brake*.1,v=Ot(i*(1-e.roar*.75)+m*(1-i)),h=(.1*f+.06*Math.sin(a*1.3)*f)*r;for(let N of["L","R"]){let q=N=="L"?1:-1,V=e.bank*q,Z=Ot(v+Math.max(0,-V)*.12*r),tt=(xt,Rt,ct,Pt)=>this.bones[hi[xt+N].i].rotation.set(Rt,ct*q,Pt*q,"ZYX"),ot=i*(1-e.roar),It=h+u*.62*p-.1*u+e.brake*.14*r+e.roar*.5*i+ot*.62-e.dive*.12*r;tt("arm",e.brake*-.42*r-u*.12*Math.cos(c)+ot*.25,Z*.72,It),tt("fore",0,-Z*1.5,u*.36*Math.sin(c-.7)+f*.03*r-ot*.25),tt("hand",0,Z*.62,u*.42*Math.sin(c-1.25)+f*.05*r-ot*.3);let X=u*.32*Math.sin(c-1.8)+f*.09*r,rt=e.brake*.12;tt("fa",0,Z*1.32-rt,X*.5),tt("fa2",0,Z*.12,X),tt("fb",0,Z*.9,X*.45),tt("fb2",0,Z*.1,X*.8),tt("fc",0,Z*.44,X*.3),tt("fc2",0,0,X*.5),tt("fd",0,Z*.02,0),tt("fd2",0,0,X*.2)}this.mat.uniforms.uB.value.set(r*(f*.22-u*p*0-u*Math.cos(c)*.3),r*(.012+.03*e.dive+.02*e.brake));let g=u*-.13*Math.sin(c-.35),y=e.run,_=this.ga+=t*(y>0?De(5,11.5,Ot(y-1)):0)*Math.min(1,y*1.4),b=i*Math.min(1,y),S=i*Ot(y-1),M=Math.sin(a*1.7)*.5+.5,x=this.bones[0];x.position.copy(this.rest[0]),x.position.y+=g*r+i*(M*.03-.02)+b*Math.sin(_*2)*.05*(1-S)+S*Math.max(0,Math.sin(_))*.3-o*1.02-e.swim*.35,this.r("root",u*.05*Math.cos(c)+S*Math.cos(_)*.14+e.roar*-.12*i-e.brake*0,0,0),this.r("spine",-u*.04*Math.cos(c)-S*Math.cos(_+.4)*.16,e.turn*.12,-e.bank*.05),this.r("chest",S*Math.sin(_+.9)*.12-e.roar*.18,e.turn*.12,0);let w=i*(1-S*.55)*(1-o),R=[-.42,-.26,-.02,.2,.28],E=e.look,I=e.lookp;for(let N=0;N<5;N++){let q=r*(.02+(N<2?.06:N>2?-.05:0)*(1+e.dive)-e.pitch*.05-u*.03*Math.cos(c-.5-N*.3))+w*(R[N]+.02*Math.sin(a*1.7-N*.5))+I*.16+e.breath*(N<2?-.1:.1)-e.roar*(N<3?.12:-.12)+o*[.3,.16,.02,-.06,-.16][N]+e.swim*-.1,V=(E+e.turn*.5)*.2+o*.42+w*.03*Math.sin(a*.6+N*.4);this.r("neck"+N,q,V,-e.bank*.05*r)}this.r("head",r*(-.02+u*.05*Math.cos(c-1.8))+w*.36+I*.2-o*.18-e.roar*.2,(E+e.turn*.4)*.25+o*.2,-e.bank*.16*r+w*.05*Math.sin(a*.43)),this.r("jaw",e.breath*.52+e.roar*.72+(1-o)*.02*M);let F=r*(-e.pitch*.09+u*.05*Math.sin(c-1))+i*(1-o)*0,D=e.turn*.2+(r*.03+i*.09)*Math.sin(a*(1.1+y*.8))+o*.36,U=F,B=D;for(let N=0;N<9;N++){let q=this.tail[N],V=1-Math.exp(-t*(9-N*.62));q.x+=(U-q.x)*V,q.y+=(B-q.y)*V,U=q.x*1.03,B=q.y*1.02+(i*.03+r*.012)*Math.sin(a*1.6-N*.55)*(1-o);let Z=i*(1-o)*[-.16,-.12,-.02,.08,.1,.08,.05,.02,0][N]+o*[.16,.04,-.05,-.08,-.04,0,0,0,0][N];this.r("tail"+N,q.x+Z,q.y,-e.bank*.03*r)}let k=N=>{let q=(N/(Math.PI*2)%1+1)%1;return q<.6?[De(.5,-.5,q/.6),0]:[De(-.5,.5,(q-.6)/.4),Math.sin((q-.6)/.4*Math.PI)]};for(let N of["L","R"]){let q=N=="L"?0:1,V=De(Math.PI*q,q*.7,S),Z=k(-_+V+Math.PI*.5),tt=k(-_+V+(S>.5?Math.PI:Math.PI*1)+Math.PI),ot=(ct,Pt,Ee=0,Ut=0)=>this.bones[hi[ct+N].i].rotation.set(Pt,q?-Ee:Ee,q?-Ut:Ut),It=De(.75,1.15,S)*b,X=r*(1-e.grab*0),rt=e.grab*r,xt=e.brake*r,Rt=1-o;ot("hip",X*(1.25-xt*1.1-rt*.9)-Z[0]*It*.85-Z[1]*b*.35-o*.95+e.swim*.5*i,o*.3,r*.06+o*.35),ot("knee",X*(-.35+xt*.5+rt*.5)+Z[1]*b*.9+o*1.75),ot("ankle",X*(.85-xt*.7-rt*.5)-Z[1]*b*.7+Z[0]*It*.3-o*1.35),ot("foot",X*(.5-xt*.9-rt*.4)+Z[0]*It*.6*Rt+Z[1]*b*.5+o*.6),ot("sho",X*(.75-xt*.8-rt*1.3)-tt[0]*It*.8-tt[1]*b*.35-o*.9,0,r*.02+o*.3),ot("elb",X*(-1.7+xt*.9+rt*1.2)-tt[1]*b*.8-o*.45),ot("wri",X*(1.1-xt*.7-rt*.6)+tt[1]*b*.9+tt[0]*It*.3+o*1.1),ot("paw",X*(.7-xt*.6+rt*.2)+tt[0]*It*.5*Rt+o*.3)}this.mat.uniforms.uP.value.x=Math.max(e.breath,e.roar*.3),this.mat.uniforms.uP.value.y=.35+.35*Math.sin(a*2.1)+e.breath}mouth(t,e){let n=this.b("head");return n.updateWorldMatrix(!0,!1),t.set(0,-.12,1.15).applyMatrix4(n.matrixWorld),e&&e.set(0,-.05,1).transformDirection(n.matrixWorld),t}at(t,e,n=0,i=0,r=0){let a=this.b(t);return a.updateWorldMatrix(!0,!1),e.set(n,i,r).applyMatrix4(a.matrixWorld)}};var yn=Math.random,Ip={flame:[.62,.7,4.8,[3.7,1.35,.2],[1.7,.2,.02],.5,1,1.1,5,1],ember:[1.1,.22,.05,[9,4,.8],[5,1,.1],1,3,.9,3,1],smoke:[2.6,2,9,[.16,.14,.14],[.32,.31,.33],.5,2,.7,4,0],dark:[2.6,2.4,9.5,[.05,.045,.05],[.2,.19,.2],.5,2,.5,6,0],dust:[1.5,1.2,6,[.75,.65,.48],[.8,.72,.58],.34,2,1.6,1.2,0],snow:[1.5,1.2,6,[.95,.97,1],[.95,.97,1],.4,2,1.6,1,0],frost:[.7,.7,4.8,[.9,2.1,3.2],[.3,.8,1.7],.55,1,1,-1,1],flake:[1.4,.35,.2,[2,3,4],[1.4,2.4,3.6],1,3,1.4,-3,1],spore:[.95,.6,3,[1.5,3,.5],[.4,1.6,.1],.75,1,1,1,1],leaf:[2.2,.45,.4,[.32,.55,.12],[.4,.5,.12],1,5,1.4,-2.2,0],petal:[4,.4,.4,[.95,.5,.62],[1,.65,.75],1,5,1,-1.4,0],gold:[.9,.35,.05,[8,5.2,1.4],[5,2.6,.4],1,3,.8,1.5,1],beam:[.55,.8,4.4,[3.4,2.3,.7],[2,1.1,.15],.45,1,1,3,1],volt:[.35,1.4,.3,[4,3.6,9],[2,1.4,7],1,0,2,0,1],lava:[.8,1.2,4.4,[6,1.7,.25],[3,.35,.05],.95,1,.8,2,1],spray:[1.1,.8,3.6,[.85,.93,.97],[.9,.95,1],.42,2,1.2,-6,0],glow:[.5,2,.4,[3,2.4,1.2],[2,1,.3],.8,0,1,0,1],shock:[.45,2,24,[3,2.2,1.3],[.9,.45,.2],.4,6,0,0,1],ash:[5,.18,.14,[.35,.33,.33],[.2,.2,.2],.9,5,.6,-1.2,0],fly:[3.6,.16,.16,[2.6,3.4,.7],[2.6,3.4,.7],1,3,.6,.3,1],rain:[.8,.1,.1,[.5,.6,.8],[.5,.6,.8],.5,7,0,0,0],wind:[1.3,.12,.1,[.9,.95,1],[.9,.95,1],.35,7,0,0,0],heal:[1,.5,.1,[1,5,1.6],[.4,3,.8],1,3,1,4,1]},Sc=class{constructor(t,e,n){this.n=e,this.i=0,this.d=new Float32Array(e*20);let i=new ni;i.setAttribute("position",new Nt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);let r=(o,l)=>{let c=new zn(new Float32Array(e*l),l);return c.setUsage(bi),i.setAttribute(o,c),c};this.a=r("a",4),this.b=r("b",4),this.c=r("c",4),this.e=r("e",3),this.g=i;let a=new Re({transparent:!0,depthWrite:!1,blending:n?ji:Oi,side:Ke,uniforms:$t,vertexShader:"attribute vec4 a,b,c;attribute vec3 e;varying vec2 v;varying vec4 vB,vC;varying vec3 vW;uniform vec3 uCam;void main(){v=position.xy;vB=b;vC=c;vec3 f=normalize(a.xyz-uCam);vec3 r=normalize(cross(f,vec3(0.,1.,0.001))),u=cross(r,f);vec2 q=position.xy;if(c.x>6.5){vec3 d=e;float l=length(d);u=d/max(l,.01);r=normalize(cross(f,u));q.y*=min(26.,l*.07/ max(a.w,.01));}else{float s=sin(c.z),k=cos(c.z);q=mat2(k,s,-s,k)*q;if(c.x>4.5&&c.x<5.5)q.y*=.35+.65*abs(sin(c.z*2.3+c.y*9.));}vW=a.xyz+(r*q.x+u*q.y)*a.w;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`precision highp float;precision highp sampler2DShadow;varying vec2 v;varying vec4 vB,vC;varying vec3 vW;${ri}void main(){float r=length(v),a=vB.a,t=vC.x;vec3 c=vB.rgb;if(t<.5){a*=pow(max(0.,1.-r),2.);}else if(t<1.5){float n=texture(uDet,v*.16+vC.ww*vec2(3.1,7.7)+vec2(0.,-vC.y*.12)).r*.6+texture(uDet,v*.4+vC.w*5.).r*.4;float m=(1.-r*r)*1.2+(n-.5)*2.2-vC.y*1.05;a*=smoothstep(.05,.7,m);c*=.35+.9*smoothstep(.1,1.1,m);}else if(t<2.5){float n=texture(uDet,v*.14+vC.ww*vec2(3.1,7.7)).r;float m=(1.-r*r)*1.3+(n-.5)*2.-.25;a*=smoothstep(0.,.8,m);c*=(uAT*.7+uSunC*(.22+.2*v.y))*1.25;}else if(t<3.5){a*=smoothstep(1.,.2,r);}else if(t<5.5){if(abs(v.x)*1.6+v.y*v.y>1.)discard;c*=uAT*.8+uSunC*.5;}else if(t<6.5){a*=smoothstep(.75,.92,r)*smoothstep(1.,.95,r);}else{a*=smoothstep(1.,.0,abs(v.x))*smoothstep(1.,.6,abs(v.y));c*=uAT+.3*uSunC;}
  a*=smoothstep(3.,16.,length(vW-uCam));if(a<.004)discard;vec3 o=air(c,vW);${n?"gl_FragColor=vec4(c*exp(-length(vW-uCam)*uFD.x*.8),a);":"gl_FragColor=vec4(o,a);"}}`});this.m=new Qt(i,a),this.m.frustumCulled=!1,this.m.renderOrder=n?12:10,t.add(this.m)}add(t,e,n,i,r,a,o,l,c){let u=this.i*20,p=this.d;this.i=(this.i+1)%this.n,p[u]=e,p[u+1]=n,p[u+2]=i,p[u+3]=r,p[u+4]=a,p[u+5]=o,p[u+6]=0,p[u+7]=t[0]*(.7+yn()*.6)*c,p[u+8]=l*(.8+yn()*.4),p[u+9]=yn()*6.28,p[u+10]=(yn()-.5)*3,p[u+11]=yn(),p[u+12]=t.k}step(t){let e=this.d,n=this.a.array,i=this.b.array,r=this.c.array,a=this.e.array,o=0;for(let l=0;l<this.n;l++){let c=l*20;if(e[c+7]<=0)continue;e[c+6]+=t;let u=e[c+6]/e[c+7];if(u>=1){e[c+7]=0;continue}let p=Pp[e[c+12]],d=Math.exp(-p[7]*t);e[c+3]*=d,e[c+5]*=d,e[c+4]=e[c+4]*d+p[8]*t,e[c]+=e[c+3]*t,e[c+1]+=e[c+4]*t,e[c+2]+=e[c+5]*t,e[c+9]+=e[c+10]*t;let f=o*4,m=1-(1-u)*(1-u);n[f]=e[c],n[f+1]=e[c+1],n[f+2]=e[c+2],n[f+3]=(p[1]+(p[2]-p[1])*m)*e[c+8];let v=p[3],h=p[4];i[f]=v[0]+(h[0]-v[0])*u,i[f+1]=v[1]+(h[1]-v[1])*u,i[f+2]=v[2]+(h[2]-v[2])*u,i[f+3]=p[5]*Math.min(1,u*9)*(1-u*u*u),r[f]=p[6],r[f+1]=u,r[f+2]=e[c+9],r[f+3]=e[c+11],a[o*3]=e[c+3],a[o*3+1]=e[c+4],a[o*3+2]=e[c+5],o++}this.g.instanceCount=o,this.m.visible=o>0;for(let l of[this.a,this.b,this.c,this.e])l.clearUpdateRanges(),l.addUpdateRange(0,o*l.itemSize),l.needsUpdate=!0}},Pp=Object.values(Ip);Pp.forEach((s,t)=>s.k=t);var wc=class{constructor(t){this.s=t,this.A=new Sc(t,1500,!0),this.B=new Sc(t,1100,!1);let e=this.lg=new ye;this.lp=new Pe(new Float32Array(12*400),3),this.lp.setUsage(bi),this.lc=new Pe(new Float32Array(16*400),4),this.lc.setUsage(bi),e.setAttribute("position",this.lp),e.setAttribute("cc",this.lc);let n=[];for(let i=0;i<400;i++)n.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);e.setIndex(n),this.lm=new Qt(e,new Re({transparent:!0,depthWrite:!1,blending:ji,side:Ke,vertexShader:"attribute vec4 cc;varying vec4 c;void main(){c=cc;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 c;void main(){gl_FragColor=vec4(c.rgb*pow(max(0.,1.-abs(c.a)),1.5),1.);}"})),this.lm.frustumCulled=!1,this.lm.renderOrder=13,t.add(this.lm),this.bolts=[],this.trails=[]}p(t,e,n,i,r=0,a=0,o=0,l=1,c=1){let u=Ip[t];(u[9]?this.A:this.B).add(u,e,n,i,r,a,o,l,c)}burst(t,e,n,i,r=1,a=1,o=0,l=0){for(let c=0;c<n;c++){let u=yn()*2-1,p=yn()*2-1,d=yn()*2-1,f=Math.hypot(u,p,d)||1,m=i*(.4+yn()*.6)/f;this.p(t,e.x+u*l,e.y+p*l,e.z+d*l,u*m,p*m+o,d*m,r,a)}}boom(t,e=1){this.burst("flame",t,16*e|0,14*e,1.5*e,1.1,4,e),this.burst("dark",t,8*e|0,9*e,1.1*e,1,5,e*1.5),this.burst("ember",t,18*e|0,30*e,1.4,1.2,9),this.p("shock",t.x,t.y,t.z,0,0,0,e)}bolt(t,e,n=[3,2.6,8],i=.5,r=.13){this.bolts.push({a:t.clone(),b:e.clone(),c:n,w:i,t:r,l:r,s:yn()*99})}trail(t,e=26){let n={n:e,c:t,p:[],on:0};return this.trails.push(n),n}update(t,e){this.A.step(t),this.B.step(t);let n=0,i=this.lp.array,r=this.lc.array,a=new P,o=new P,l=new P,c=(u,p,d,f,m,v)=>{if(n>=400)return;l.subVectors(p,u),o.subVectors(u,e),a.crossVectors(l,o).normalize();let h=n*12,g=n*16;for(let y=0;y<3;y++){let _=u.getComponent(y),b=p.getComponent(y),S=a.getComponent(y);i[h+y]=_-S*d,i[h+3+y]=_+S*d,i[h+6+y]=b-S*f,i[h+9+y]=b+S*f}for(let y=0;y<4;y++){let _=y<2?m:v;r[g+y*4]=_[0],r[g+y*4+1]=_[1],r[g+y*4+2]=_[2],r[g+y*4+3]=y%2?1:-1}n++};for(let u of this.bolts){u.t-=t;let p=9,d=u.a.distanceTo(u.b),f=u.a.clone(),m=Math.max(0,u.t/u.l),v=u.c.map(h=>h*m);for(let h=1;h<=p;h++){let g=h/p,y=new P().lerpVectors(u.a,u.b,g);if(h<p){let _=d*.055;y.x+=(yn()-.5)*2*_,y.y+=(yn()-.5)*2*_,y.z+=(yn()-.5)*2*_}if(c(f,y,u.w,u.w,v,v),yn()<.2){let _=y.clone().add(new P((yn()-.5)*d*.2,(yn()-.5)*d*.2,(yn()-.5)*d*.2));c(y,_,u.w*.5,.02,v,[0,0,0])}f=y}}this.bolts=this.bolts.filter(u=>u.t>0);for(let u of this.trails){let p=u.p.length;for(let d of u.p)d.t-=t*1.6;for(;u.p.length&&u.p[0].t<=0;)u.p.shift();for(let d=1;d<u.p.length;d++){let f=u.p[d-1],m=u.p[d];if(f.v.distanceToSquared(m.v)>900)continue;let v=h=>u.c.map(g=>g*h.t*h.k);c(f.v,m.v,.16*(2-f.t)*(u.w||1),.16*(2-m.t)*(u.w||1),v(f),v(m))}}this.lg.setDrawRange(0,n*6),this.lp.needsUpdate=this.lc.needsUpdate=!0}mark(t,e,n){let i=t.p[t.p.length-1];i&&i.v.distanceToSquared(e)<2.2||(t.p.push({v:e.clone(),t:1,k:n}),t.p.length>t.n&&t.p.shift())}};var Tc=class{constructor(t){this.el=t,this.k={},this.yaw=0,this.pitch=0,this.x=0,this.y=0,this.fire=!1,this.press={},this.sens=1,this.inv=!1,this.touch=!1,this.on=!1,this.st={x:0,y:0},this.tb={},this.lastM=0,this.free=0,this.cb={},addEventListener("keydown",r=>{if(r.repeat){["Space","ArrowUp","ArrowDown","Tab"].includes(r.code)&&r.preventDefault();return}if(this.touch=!1,this.k[r.code]=1,this.press[r.code]=1,r.code=="KeyA"||r.code=="KeyD"){let a=performance.now();this.dt==r.code&&a-this.dn<260&&(this.press.roll=r.code=="KeyA"?1:-1),this.dt=r.code,this.dn=a}["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(r.code)&&r.preventDefault(),this.cb.key?.(r)}),addEventListener("keyup",r=>{this.k[r.code]=0}),addEventListener("blur",()=>{this.k={},this.fire=!1}),t.addEventListener("mousedown",r=>{this.on&&(this.locked||this.lock(),r.button==0&&(this.fire=!0),r.button==2&&(this.press.grab=1))}),addEventListener("mouseup",r=>{r.button==0&&(this.fire=!1)}),addEventListener("contextmenu",r=>r.preventDefault()),document.addEventListener("pointerlockchange",()=>{let r=document.pointerLockElement==t;this.locked&&!r&&this.cb.unlock?.(),this.locked=r}),document.addEventListener("mousemove",r=>{if(!this.on||!this.locked)return;let a=.0021*this.sens,o=Math.max(-160,Math.min(160,r.movementX)),l=Math.max(-160,Math.min(160,r.movementY));this.yaw-=o*a,this.pitch-=l*a*(this.inv?-1:1),this.lastM=performance.now()});let e={},n=r=>{for(let a of r.changedTouches)this.on&&(this.touch=!0,a.clientX<innerWidth*.45&&e.s==null?(e.s=a.identifier,e.sx=a.clientX,e.sy=a.clientY,this.cb.stick?.(e.sx,e.sy,0,0,1)):e.l==null&&(e.l=a.identifier,e.lx=a.clientX,e.ly=a.clientY));r.preventDefault()};t.addEventListener("touchstart",n,{passive:!1}),t.addEventListener("touchmove",r=>{for(let a of r.changedTouches){if(a.identifier==e.s){let o=Math.min(70,innerHeight*.16),l=(a.clientX-e.sx)/o,c=(a.clientY-e.sy)/o,u=Math.hypot(l,c);u>1&&(l/=u,c/=u),this.st.x=l,this.st.y=c,this.cb.stick?.(e.sx,e.sy,l*o,c*o,1)}a.identifier==e.l&&(this.yaw-=(a.clientX-e.lx)*.005,this.pitch-=(a.clientY-e.ly)*.004,e.lx=a.clientX,e.ly=a.clientY,this.free=performance.now())}r.preventDefault()},{passive:!1});let i=r=>{for(let a of r.changedTouches)a.identifier==e.s&&(e.s=null,this.st.x=this.st.y=0,this.cb.stick?.(0,0,0,0,0)),a.identifier==e.l&&(e.l=null)};t.addEventListener("touchend",i),t.addEventListener("touchcancel",i)}btn(t,e,n){let i=a=>{a.preventDefault(),a.stopPropagation(),this.touch=!0,this.tb[e]=1,n||(this.press[e]=1),t.classList.add("dn")},r=a=>{a.preventDefault(),this.tb[e]=0,t.classList.remove("dn")};t.addEventListener("touchstart",i,{passive:!1}),t.addEventListener("touchend",r),t.addEventListener("touchcancel",r),t.addEventListener("mousedown",i),t.addEventListener("mouseup",r)}lock(){try{this.el.requestPointerLock?.()?.catch?.(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}read(t,e){let n=this.k,i=this.o=this.o||{},r=0,a=0,o=0,l=0,c={},u=navigator.getGamepads?.();if(u){for(let _ of u)if(_&&_.connected){let b=S=>Math.abs(S)<.16?0:S;r=b(_.axes[0]),a=b(_.axes[1]),o=b(_.axes[2]||0),l=b(_.axes[3]||0),_.buttons.forEach((S,M)=>c[M]=S.pressed);for(let[S,M]of[[2,"grab"],[1,"roll"],[9,"pause"],[8,"map"]])c[S]&&!this["g"+S]&&(this.press[M]=M=="roll"&&r>0?-1:1),this["g"+S]=c[S];break}}let p=this.touch,d=e=="fly",f=(n.KeyD?1:0)-(n.KeyA?1:0),m=(n.ArrowRight?1:0)-(n.ArrowLeft?1:0),v=(n.ArrowUp?1:0)-(n.ArrowDown?1:0),h=this.st.x+r,g=this.st.y+a;if(i.ax=d?f+m+h:f+h,i.az=d?0:(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0)-g,d){let _=S=>S*Math.abs(S)*.45+S*.55;if(this.yaw-=(f*1.35+m*1.7+_(h)*1.75+o*1.6)*t,Math.abs(g)>.02||p&&performance.now()-this.free>900||Math.abs(r)+Math.abs(a)>0){let S=-(this.inv?-1:1)*_(g)*.95;this.pitch+=(S-this.pitch)*(1-Math.exp(-t*3.4))}else v?this.pitch+=(v*.8*(this.inv?-1:1)-this.pitch)*(1-Math.exp(-t*2.4)):!p&&performance.now()-this.lastM>2600&&!this.locked&&(this.pitch+=(0-this.pitch)*(1-Math.exp(-t*1.4)));this.pitch+=l*-1.2*t}else this.yaw-=(m*1.9+o*2.2)*t,this.pitch-=l*1.2*t;this.pitch=Math.max(-1.25,Math.min(1.1,this.pitch)),i.fwd=!!n.KeyW||c[7],i.brake=!!n.KeyS||!!this.tb.brake||c[6],i.up=!!n.Space||!!this.tb.up||c[0],i.down=!!n.KeyC||!!n.ControlLeft,i.boost=!!n.ShiftLeft||!!n.ShiftRight||!!this.tb.boost||c[5],i.fire=this.fire||!!n.KeyF||!!this.tb.fire||c[4];let y=this.press;return i.grab=y.KeyE||y.grab,i.roll=y.roll||(y.KeyQ?1:0),i.map=y.KeyM||y.map||y.Tab,i.pause=y.Escape||y.KeyP||y.pause,i.sw=[1,2,3,4,5,6].find(_=>y["Digit"+_]),i.roar=y.KeyR||y.roar,i.next=y.next,i.yaw=this.yaw,i.pitch=this.pitch,this.press={},i}};var Za=[],$s=[];function Pu(s,t){let e=!1;for(let n of $s){let i=s.x-n.x,r=s.z-n.z,a=n.r+t;if(i>a||i<-a||r>a||r<-a||n.off||s.y<n.y0-2||s.y>n.y1+t)continue;let o=Math.hypot(i,r)||.01;o<a&&(s.x+=i/o*(a-o),s.z+=r/o*(a-o),e=!0)}return e}var Ci={y:0,w:!1,isle:null};function ie(s,t,e=1e4){let n=fe(s,t),i=n,r=!1;n<0&&(i=0,r=!0);let a=null;if(e>250)for(let o of Ln){if(Math.abs(s-o.x)>o.r*1.4||Math.abs(t-o.z)>o.r*1.4)continue;let l=Ei(o,s,t);l!=null&&l>i&&e>l-7&&(i=l,r=!1,a=o)}for(let o of Za){let l=o(s,t,e);l!=null&&l>i&&(i=l,r=!1)}return Ci.y=i,Ci.w=r,Ci.isle=a,i}function Lu(s,t,e,n,i=2.5){let r=ie(s-i,t,e)-ie(s+i,t,e),a=ie(s,t-i,e)-ie(s,t+i,e);return n.set(r,2*i,a),(Math.abs(r)>12||Math.abs(a)>12)&&n.set(0,1,0),n.normalize()}function Lp(s,t){for(let e of Ln){let n=s.x-e.x,i=s.z-e.z;if(n*n+i*i>e.r*e.r*1.8)continue;let r=Ei(e,s.x,s.z);if(r==null||s.y>r-6)continue;let a=Ru(e,s.x,s.z);if(s.y+t>a)return{y:a-t,I:e}}return null}function $a(s,t,e,n=5){let i=new P;for(let r=2;r<e;r+=n)if(i.copy(s).addScaledVector(t,r),i.y<ie(i.x,i.z,i.y+6)+.3)return i.y=Math.max(0,ie(i.x,i.z,i.y+6)),{p:i,s:r,w:Ci.w};return null}var Ka=()=>Ka.m=Ka.m||cn({...ns,two:1}),Np=s=>cn({u:{uGp:{value:s}},fp:"uniform float uGp;",vp:ns.vp,v0:"vC=vec4(color.rgb,glow);vUv=position.xz;",f:"float sh=shadowNear(vW,N)*cloudS(vW.xz);vec2 cp=(abs(N.y)>.35?vW.xz+vW.y*.4:vec2(vW.x+vW.z,vW.y))*1.9;vec2 ci=floor(cp);cp.x+=.5*mod(ci.y,2.);ci=floor(cp);vec2 cf=fract(cp)-.5;float h=fract(sin(dot(ci,vec2(12.9,78.2)))*43758.5);float cr=length(cf);float big=smoothstep(0.,1.,uGp);vec3 n2=normalize(N+((vec3(h,fract(h*7.),fract(h*13.))-.5)*.9+vec3(cf.x,0.,cf.y)*smoothstep(.3,.5,cr)*1.6)*big+(vec3(h,h*.5,1.-h)-.5)*.12);vec3 R=reflect(-V,n2);vec3 en=mix(uAB*1.2,uAT*1.3+uFC*.4,smoothstep(-.3,.5,R.y))+uFS*pow(max(dot(R,uSun),0.),6.)*1.5*sh;vec3 a=vC.rgb*mix(1.,smoothstep(.56,.4,cr)*.65+.5,big);vec3 c=shade(a,N,V,vW,sh,.8,30.,.5)*.55+a*en*1.15;float g=pow(max(dot(R,uSun),0.),60.)*step(.6,h)*sh;c+=uSunC*a*g*5.;c+=a*(vC.a+.05)*(1.+1.5*uNight);gl_FragColor=vec4(air(c,vW),1.);"}),Gi=()=>Gi.m=Gi.m||Np(0),Cc=()=>Cc.m=Cc.m||Np(1),Dn=["#4a2f1e","#8a5f3a"],rs=["#33211a","#5e3f2b"],Js="#4a4b55",Ac="#d8c49c",Du="#a8322a",as=["#6e6a66","#a8a197"],Ms="#f0b030",Dp={},je=(s,t)=>Dp[s]=Dp[s]||t(),Se=(s,t,e=1)=>{let n=new Qt(s,t||Ka());return e&&ai(n),n};function Ec(s,t,e,n,i=Dn){let a=[],o=[];for(let d=0;d<=14;d++){let f=d/14,m=(f-.5)*t,v=e*Math.pow(Math.sin(Math.PI*(.08+.86*f)),.55)*.5,h=n*(.55+.45*Math.sin(Math.PI*(.12+.8*f))),g=Math.pow(Math.abs(f-.5)*2,2.4)*n*.55;for(let[y,_]of[[-1,1],[-1.05,.45],[-.62,.1],[0,0],[.62,.1],[1.05,.45],[1,1]])a.push(y*v,(_-1)*h+g,m)}for(let d=0;d<14;d++)for(let f=0;f<6;f++){let m=d*7+f;o.push(m,m+1,m+7,m+1,m+8,m+7)}let l=new ye;l.setAttribute("position",new Nt(a,3)),l.setIndex(o),l.computeVertexNormals(),s.add(l,i);let c=[],u=[];for(let d=0;d<=14;d++){let f=d*7;c.push(a[f*3]*.98,a[f*3+1]-n*.16,a[f*3+2],a[(f+6)*3]*.98,a[(f+6)*3+1]-n*.16,a[(f+6)*3+2]),d&&u.push(d*2-2,d*2,d*2-1,d*2,d*2+1,d*2-1)}let p=new ye;p.setAttribute("position",new Nt(c,3)),p.setIndex(u),p.computeVertexNormals(),s.add(p,"#9a7347")}function Ja(s,t,e,n,i,r,a=12){let o=new ei(1,a*2,12),l=ue(i),c=ue(r);o.rotateX(Math.PI/2),s.add(o,(u,p,d)=>{let f=Math.atan2(u.y,u.x);d.copy(Math.floor((f/Math.PI+1)*a/2+.5)%2?l:c)},{s:[e,e*.94,t*.5],at:[0,n,0],smooth:1});for(let u of[-.3,0,.3])s.torus(e*Math.sqrt(1-4*u*u)*1.005,.12,"#6b4a2a",{at:[0,n,u*t],s:[1,.94,1],n:5,seg:28})}var Up=()=>je("bal",()=>{let s=new be;return s.cyl(.35,.5,1,Js,{at:[0,.5,0]}),s.box(.35,.3,2.6,Dn,{at:[0,1.15,.3]}),s.tube([[-1.5,1.2,.5],[-.8,1.2,1.1],[0,1.2,1.3],[.8,1.2,1.1],[1.5,1.2,.5]],.1,"#6b4a2a",{n:5}),s.box(3,.04,.04,Ac,{at:[0,1.2,.5]}),s.cone(.12,.5,"#c8ccd6",{at:[0,1.32,1.9],r:[Math.PI/2,0,0]}),s.geo()}),Fp=s=>je("ship"+s,()=>{let t=new be;if(s==0){Ec(t,11,3.4,2.4),Ja(t,13,3.2,7.2,"#c9b184","#b05a36",10);for(let e of[-3.4,3.4])for(let n of[-1.3,1.3])t.tube([[n,0,e],[n*1.5,4.6,e*.8]],.06,Ac,{n:4,seg:1});t.box(.15,3,2.2,Du,{at:[0,1.4,-6.6]}),t.cyl(.12,.12,4.4,rs,{at:[0,-.6,-6],r:[0,0,Math.PI/2]}),t.box(.5,1.4,.2,"#7a5230",{at:[2.3,-.6,-6]}),t.box(.5,1.4,.2,"#7a5230",{at:[-2.3,-.6,-6]})}if(s==1){Ec(t,21,6,4.4),Ja(t,26,5.6,12.4,"#7c2f2a","#d8c08e",12);for(let e of[-7,-2,3,8])for(let n of[-2.4,2.4])t.tube([[n,0,e],[n*1.6,8.2,e*.9]],.08,Ac,{n:4,seg:1});t.box(4.4,2.4,4.6,Dn,{at:[0,1.4,-7]}),t.box(5,.3,5.2,rs,{at:[0,2.7,-7]}),t.box(.2,5,3.4,Du,{at:[0,2,-12]});for(let e of[-1,1]){t.cyl(.2,.2,3,Js,{at:[e*4.2,-.4,-6],r:[0,0,Math.PI/2]});for(let n=0;n<4;n++)t.box(.12,3.4,.5,"#8a6a40",{at:[e*5.6,-.4,-6],r:[n*Math.PI/4,0,0]})}t.box(.6,.6,.2,"#ffcf6a",{at:[0,1.7,-4.6],glow:1.5});for(let e=-2;e<3;e++)t.ball(.75,["#5a4632","#8a7350"],{at:[e*.4,.2,e*1.8+3],d:0})}if(s==2){Ec(t,34,9,6.6,["#5a3a22","#a8763f"]),Ja(t,40,7.2,18,"#e0b04a","#f2e2b4",14);for(let e of[-1,1])t.push(e*8.2,0,0),Ja(t,24,3.1,13,"#b4433a","#e8d3a0",8),t.pop();for(let e of[-11,-4,4,11])for(let n of[-3.6,3.6])t.tube([[n,0,e],[n*1.7,11.8,e*.9]],.1,Ac,{n:4,seg:1});t.box(7,3.4,8,Dn,{at:[0,2,-11]}),t.box(7.8,.4,9,rs,{at:[0,3.9,-11]}),t.box(4.5,2.4,4,Dn,{at:[0,5.2,-12]});for(let e of[-2,0,2])t.box(.8,.9,.2,"#ffcf6a",{at:[e,2.2,-6.9],glow:1.5});for(let e=0;e<22;e++){let n=e*2.4,i=Math.sqrt(e/22)*3;t.ball(.7+.3*(e%3),[Ms,"#ffe08a"],{at:[Math.cos(n)*i,.6-i*.12,Math.sin(n)*i*1.6+5],d:0,glow:.25})}t.lathe([[0,-1.2],[.8,-.6],[.5,.6],[.2,1.6]],Ms,{at:[0,1,17.6],r:[.7,0,0]}),t.box(.3,7,4.5,"#c8352c",{at:[0,3,-18.6]})}return t.geo()}),zp=()=>je("boss",()=>{let s=new be;Ec(s,70,17,13,["#23232c","#4c4a55"]);for(let t of[-1,1]){s.push(t*11,0,0),Ja(s,62,8.4,22,"#2c2a36","#6e2226",14),s.pop();for(let e=0;e<5;e++)s.tube([[t*7,0,-24+e*12],[t*10,15,-22+e*11]],.22,Js,{n:5,seg:1});for(let e=0;e<4;e++)s.cone(1.1,4,Js,{at:[t*(8.6-e%2),-3,-16+e*10],r:[0,0,-t*Math.PI/2],n:6})}s.box(12,6,16,["#2a2830","#565260"],{at:[0,3,-20]}),s.box(14,.7,18,"#1c1b22",{at:[0,6.4,-20]}),s.box(8,4,9,["#2a2830","#565260"],{at:[0,8.6,-21]});for(let t of[-4,-1.4,1.4,4])s.box(1.2,1.6,.3,"#ff8a3a",{at:[t,3.4,-11.9],glow:2});for(let t of[-3,3])s.cyl(1.2,1.5,9,Js,{at:[t,12,-26],n:9}),s.cyl(1.35,1.35,.5,"#ff6a1e",{at:[t,16.6,-26],n:9,glow:2});s.push(0,-2,37),s.lathe([[0,6],[2.6,3],[4,0],[3.6,-3]],Js,{r:[Math.PI/2,0,0],n:8});for(let t of[-1,1])for(let e=0;e<4;e++)s.cone(.7,2.6,"#d8d4c8",{at:[t*(1+e*.9),-1.6+e*.2,2.6-e*.9],r:[Math.PI*.85,0,0],n:5});for(let t of[-1,1])s.ball(.9,"#ff5a1e",{at:[t*2.6,2,1.2],d:1,glow:3});return s.pop(),s.box(.5,14,10,"#8a1f22",{at:[0,6,-38]}),s.geo()}),Op=()=>je("kite",()=>{let s=new be,t=new ye;return t.setAttribute("position",new Nt([0,.5,1.6,-3.4,.2,-1,0,.9,-.6,0,.5,1.6,0,.9,-.6,3.4,.2,-1],3)),t.setIndex([0,2,1,3,5,4]),s.add(t,(e,n,i)=>i.set(Math.abs(e.x)>1.5?"#b23a2c":"#e6d3a4")),s.box(6.4,.08,.08,Dn,{at:[0,.3,-.95]}),s.box(.08,.08,2.8,Dn,{at:[0,.45,.3]}),s.ball(.3,"#4a3a4a",{at:[0,-.1,.2],d:1}),s.box(.5,.4,1.2,"#5a4a5c",{at:[0,-.35,-.4]}),s.geo()}),Bp=()=>je("tower",()=>{let s=new be;s.cyl(2.6,3.4,3,as,{at:[0,1.2,0],n:8,warp:.2});for(let t=0;t<4;t++){let e=t*Math.PI/2+.78;s.tube([[Math.cos(e)*2.9,2,Math.sin(e)*2.9],[Math.cos(e)*2,12,Math.sin(e)*2]],.3,Dn,{n:5,seg:1})}for(let t of[5,8.4])s.box(4.4,.3,.3,rs,{at:[0,t,2.2]}),s.box(4.4,.3,.3,rs,{at:[0,t,-2.2]}),s.box(.3,.3,4.4,rs,{at:[2.2,t,0]}),s.box(.3,.3,4.4,rs,{at:[-2.2,t,0]});s.cyl(3.4,3,.6,Dn,{at:[0,12,0],n:8});for(let t=0;t<8;t++){let e=t*Math.PI/4;s.box(1.6,1.3,.25,rs,{at:[Math.cos(e)*3.1,12.9,Math.sin(e)*3.1],r:[0,Math.PI/2-e,0]})}return s.box(.12,5,.12,Dn,{at:[2.6,15.4,0]}),s.box(.1,1.6,2.6,Du,{at:[2.6,16.8,1.3]}),s.geo()}),kp=()=>je("cage",()=>{let s=new be;s.cyl(4.2,4.8,1.4,as,{at:[0,.4,0],n:10});for(let t=0;t<10;t++){let e=t*Math.PI/5;s.tube([[Math.cos(e)*3.6,1,Math.sin(e)*3.6],[Math.cos(e)*3.7,4,Math.sin(e)*3.7],[Math.cos(e)*2,6.6,Math.sin(e)*2],[0,7.4,0]],.14,"#3a3b46",{n:5,seg:8})}return s.torus(3.72,.16,"#3a3b46",{at:[0,4,0],r:[Math.PI/2,0,0],n:5}),s.geo()}),Vp=()=>je("ped",()=>{let s=new be;return s.cyl(4.2,4.8,1.4,as,{at:[0,.4,0],n:10}),s.torus(1.6,.5,["#5a4026","#8a6a40"],{at:[0,1.3,0],r:[Math.PI/2,0,0],n:6}),s.geo()}),Uy={rime:["#3a86c8","#e8f8ff"],bramble:["#2f7a34","#d8e87a"],tempest:["#3a2a8a","#b8a0ff"],obsidian:["#1a1418","#ff6a2a"],aurum:["#c88a1a","#fff0b0"]},Gp=s=>je("egg"+s,()=>{let t=new be,[e,n]=Uy[s].map(ue),i=new ei(1,20,16),r=i.attributes.position;for(let a=0;a<r.count;a++){let o=r.getY(a),l=1-.2*o;r.setXYZ(a,r.getX(a)*l,o*1.35,r.getZ(a)*l)}return i.computeVertexNormals(),t.add(i,(a,o,l)=>l.lerpColors(e,n,Bn(.05,.25,Be(a.x*2.6+a.y,a.z*2.6+a.y*1.4,8))),{smooth:1,glow:.35}),t.geo()}),Hp=()=>je("beacon",()=>{let s=new be;s.cyl(4.6,5.4,1.2,as,{at:[0,.3,0],n:12}),s.cyl(3.8,4.4,1,as,{at:[0,1.3,0],n:12});for(let t=0;t<5;t++){let e=t*Math.PI*2/5;s.push(Math.cos(e)*2.6,1.6,Math.sin(e)*2.6,-e),s.tube([[0,0,0],[.5,5,0],[.2,10,0],[-1.2,13.4,0]],.5,as,{n:5,seg:7}),s.pop()}return s.lathe([[0,12.4],[1.2,12.6],[2.7,13.8],[3,14.8],[2.6,14.8],[2.2,13.9],[0,13.4]],["#5a4a3a","#a88452"],{n:12}),s.torus(2.95,.2,Ms,{at:[0,14.8,0],r:[Math.PI/2,0,0],n:5}),s.geo()}),Fy=(s,t,e,n,i,r)=>{let a=new Mr([new st(-t/2,0),new st(t/2,0),new st(0,e)]),o=new ba(a,{depth:n,bevelEnabled:!1});o.translate(0,0,-n/2),s.add(o,i,{at:r})},Wp=(s,t)=>je("house"+s+t,()=>{let e=new be,n={greenmere:["#efe2c4","#b5502f"],rosewood:["#f2e6e0","#5b5f86"],dunes:["#e6c490","#c98a4a"],hollowfrost:["#8a6a4c","#e8eef4"]}[s];if(s=="dunes"){e.box(7,4.6,7,n,{at:[0,2.1,0]}),t?e.add(new ei(2.6,14,7,0,6.3,0,1.57),"#4aa6a0",{at:[0,4.4,0],smooth:1}):e.box(4,3,4,n,{at:[-1,5.8,-1]});for(let i of[-2.6,0,2.6])e.cyl(.12,.12,1.4,Dn,{at:[i,3.9,3.6],r:[Math.PI/2,0,0],n:5});e.box(1.4,2.6,.2,"#5a3a24",{at:[0,1.3,3.5]}),e.box(1,1,.2,"#ffcf7a",{at:[2.2,2.6,3.5],glow:.5})}else{let i=6+t*1.6;e.box(i,3.8,7.4,n[0],{at:[0,1.7,0]}),Fy(e,i+1.6,4,8.8,s=="hollowfrost"?n[1]:[n[1],n[1]],[0,3.5,0]);for(let r of[-i/2,i/2])for(let a of[-3.6,3.6])e.box(.35,3.9,.35,"#5a3f28",{at:[r,1.8,a]});e.box(.3,4,.3,"#5a3f28",{at:[0,5.2,3.75]}),e.box(1.5,2.6,.2,"#5a3a24",{at:[-.8,1.2,3.75]});for(let[r,a]of[[1.8,3.75],[1.8,-3.75]])e.box(1.1,1.1,.16,"#ffd07a",{at:[r,2.2,a],glow:.7});e.box(1.2,3.4,1.2,as,{at:[i*.25,6.2,-1.8]}),t&&e.box(.16,1.1,1.1,"#ffd07a",{at:[i/2+.05,2.2,0],glow:.7})}return e.geo()}),qp=()=>je("mill",()=>{let s=new be;s.cyl(2.6,4,11,["#d8ccb0","#f2ead6"],{at:[0,5,0],n:10}),s.cone(3.4,4,"#a8482c",{at:[0,12.4,0],n:10}),s.box(1.6,2.8,.4,"#5a3a24",{at:[0,1.4,3.9]});for(let t of[5,8])s.box(1,1.2,.4,"#ffd07a",{at:[0,t,3.3-t*.06],glow:.7});return s.geo()}),Xp=()=>je("sails",()=>{let s=new be;s.cyl(.4,.4,1.4,Dn,{r:[Math.PI/2,0,0]});for(let t=0;t<4;t++)s.push(0,0,.5,0,1,0,t*Math.PI/2),s.box(.24,8,.24,Dn,{at:[0,4.2,0]}),s.box(1.9,6.2,.08,"#f2e6c8",{at:[1.05,4.8,0]}),s.pop();return s.geo()}),Yp=()=>je("lamp",()=>{let s=new be;s.cyl(.3,.5,6,as,{at:[0,3,0],n:7}),s.cyl(1,.6,.5,as,{at:[0,6.1,0],n:8});for(let t=0;t<4;t++)s.box(.16,1.8,.16,rs,{at:[Math.cos(t*1.57+.78)*.75,7.2,Math.sin(t*1.57+.78)*.75]});return s.cone(1.4,1.3,"#8a3a2c",{at:[0,8.7,0],n:4,r:[0,.78,0]}),s.geo()}),Zp=()=>je("fence",()=>{let s=new be,t=22;for(let e=0;e<t;e++){if(e<2)continue;let n=e/t*6.283;s.push(Math.cos(n)*12,0,Math.sin(n)*12,-n),s.box(.35,2,.35,Dn,{at:[0,.8,0]});for(let i of[.7,1.4])s.box(.14,.22,3.5,"#a37c4e",{at:[0,i,0]});s.pop()}return s.geo()}),$p=()=>je("sheep",()=>{let s=new be;s.add(Ai(1,2,.28,61,.86),["#d8d2c4","#ffffff"],{at:[0,1.25,0],s:[.95,1,1.25],smooth:1}),s.ball(.42,"#3a3234",{at:[0,1.65,1.35],s:[.8,1,1.15],d:1});for(let t of[-1,1]){s.box(.4,.12,.2,"#3a3234",{at:[t*.45,1.85,1.2],r:[0,0,t*-.3]});for(let e of[-.6,.6])s.cyl(.12,.1,.9,"#3a3234",{at:[t*.42,.4,e],n:5})}return s.ball(.4,"#ffffff",{at:[0,2.05,1.15],d:1}),s.geo()}),Jp=()=>je("barrel",()=>{let s=new be;s.lathe([[0,0],[.7,0],[.95,1.1],[.7,2.2],[0,2.2]],["#7a2a1e","#c8452c"],{n:10});for(let t of[.45,1.75])s.torus(.86,.07,Js,{at:[0,t,0],r:[Math.PI/2,0,0],n:4,seg:12});return s.box(.5,.5,.1,"#ffd04a",{at:[0,1.1,.95],glow:.8}),s.geo()}),Nu=()=>je("chest",()=>{let s=new be;s.box(3,1.5,2,Dn,{at:[0,.75,0]}),s.add(new In(1,1,3,10,1,!1,0,Math.PI),["#6b4426","#a5713e"],{at:[0,1.5,0],r:[0,0,Math.PI/2]});for(let t of[-1.2,0,1.2])s.box(.24,1.6,2.1,Ms,{at:[t,.78,0],glow:.15}),s.torus(1.03,.1,Ms,{at:[t,1.5,0],r:[0,Math.PI/2,0],arc:Math.PI,n:4,seg:8,glow:.15});return s.box(.6,.7,.2,"#ffe28a",{at:[0,1.4,1.05],glow:.5}),s.geo()}),Kp=()=>je("ring",()=>{let s=new be;s.torus(9,.55,[Ms,"#ffe9a0"],{n:8,seg:40,glow:.6});for(let t=0;t<8;t++){let e=t*Math.PI/4;s.cone(.5,1.6,"#fff2c0",{at:[Math.cos(e)*9.7,Math.sin(e)*9.7,0],r:[0,0,e-Math.PI/2],n:4,glow:1})}return s.geo()}),jp=()=>je("coin",()=>{let s=new be;return s.cyl(.8,.8,.2,"#f5b52e",{r:[Math.PI/2,0,0],n:12,glow:.25}),s.cyl(.5,.5,.26,"#ffe08a",{r:[Math.PI/2,0,0],n:6,glow:.35}),s.geo()}),Uu=["crown","bell","harp","idol","sword","sun","cup","mask"],Rc=s=>je("relic"+s,()=>{let t=new be,e=Ms,n="#ffe08a",i={glow:.12};if(t.push(0,0,0,0,1.25),s=="crown"){t.cyl(1.9,1.7,1.1,e,{at:[0,.6,0],n:16,open:1,...i});for(let r=0;r<8;r++){let a=r*Math.PI/4;t.cone(.42,1.6,n,{at:[Math.cos(a)*1.85,1.9,Math.sin(a)*1.85],n:5,...i}),t.ball(.24,r%2?"#e0304a":"#3a8ae0",{at:[Math.cos(a)*1.9,.7,Math.sin(a)*1.9],d:1,glow:.6})}}if(s=="bell"&&(t.lathe([[0,3.2],[.8,3],[1.1,2],[1.4,.8],[2,0],[1.7,0]],e,{n:16,smooth:1,...i}),t.torus(.5,.16,n,{at:[0,3.5,0],...i}),t.ball(.4,"#a8701a",{at:[0,-.1,0]})),s=="harp"){t.tube([[-1.2,0,0],[-1.6,2,0],[-1,3.6,0],[.4,3.2,0],[1.5,3.8,0]],.24,e,i),t.tube([[-1.2,0,0],[.2,1.2,0],[1.5,3.8,0]],.3,n,i);for(let r=0;r<6;r++)t.box(.04,2.6-r*.36,.04,"#fff6d8",{at:[-1+r*.4,2.1+r*.12,0],glow:.5});t.box(2,.4,1.2,e,{at:[-.8,.1,0]})}if(s=="idol"){t.box(2.2,.6,2,n,{at:[0,.3,0],...i}),t.ball(1.05,e,{at:[0,1.6,0],d:2,s:[1,1.1,.9],...i}),t.ball(.75,n,{at:[0,3,.1],d:2,...i});for(let r of[-1,1])t.cone(.25,1.1,e,{at:[r*.5,3.9,0],r:[0,0,-r*.35]}),t.ball(.16,"#39e0a0",{at:[r*.3,3.1,.7],glow:1.5,d:1}),t.tube([[r*.9,2.1,0],[r*1.4,1.5,.5],[r*.5,1.3,1]],.22,e)}if(s=="sword"&&(t.push(0,.6,0,0,1,Math.PI/2-.12),t.box(.5,4.6,.16,"#e8ecf4",{at:[0,1.4,0]}),t.box(2,.3,.4,e,{at:[0,-1,0]}),t.cyl(.17,.17,1.2,"#6b2a2a",{at:[0,-1.7,0]}),t.ball(.3,"#e0304a",{at:[0,-2.4,0],d:1,glow:.7}),t.pop()),s=="sun"){t.push(0,2,0,0,1,Math.PI/2),t.cyl(1.3,1.3,.4,n,{n:20,...i});for(let r=0;r<12;r++){let a=r*Math.PI/6;t.cone(.34,1.1,e,{at:[Math.cos(a)*1.8,0,Math.sin(a)*1.8],r:[0,-a,-Math.PI/2],n:4,...i})}t.pop(),t.box(1.6,.6,1.2,e,{at:[0,0,0]})}if(s=="cup"){t.lathe([[0,0],[1,.1],[.3,.5],[.28,1.5],[1.1,2],[1.4,3.4],[1.25,3.4],[.9,2.2],[0,2]],e,{n:16,smooth:1,...i});for(let r of[-1,1])t.torus(.6,.13,n,{at:[r*1.6,2.7,0]});for(let r=0;r<6;r++)t.ball(.17,"#3a8ae0",{at:[Math.cos(r*1.05)*1.3,2.7,Math.sin(r*1.05)*1.3],glow:.8,d:1})}if(s=="mask"){t.push(0,1.9,0),t.add(new ei(1.7,18,12,0,Math.PI),e,{s:[1,1.25,.6],smooth:1,...i});for(let r of[-1,1])t.box(.6,.24,.3,"#20140a",{at:[r*.6,.3,.9],r:[0,0,-r*.3]}),t.cone(.3,1.6,n,{at:[r*1.3,1.9,0],r:[0,0,-r*.4]});t.box(1,.18,.3,"#20140a",{at:[0,-.9,.8]}),t.pop()}return t.pop(),t.geo()}),Qp=()=>je("bird",()=>{let s=new ye;return s.setAttribute("position",new Nt([0,0,.7,-.12,0,-.5,.12,0,-.5,-.05,0,.25,-1.5,0,-.15,-.05,0,-.3,.05,0,.25,.05,0,-.3,1.5,0,-.15],3)),s.computeVertexNormals(),s});function tm(){let s=new be;s.lathe([[.34,0],[.3,.25],[.22,.62],[.12,.78]],["#2c3f63","#46669a"],{n:9,at:[0,-.05,-.05]}),s.ball(.19,"#e2b48c",{at:[0,.92,.02],d:2}),s.add(new ei(.225,12,9,0,6.3,0,2),["#33486f","#4d70a8"],{at:[0,.94,-.03],r:[-.35,0,0],smooth:1});for(let t of[-1,1])s.tube([[t*.2,.6,0],[t*.32,.4,.18],[t*.12,.3,.42]],.07,"#3c588a",{n:5,seg:4}),s.tube([[t*.12,.05,0],[t*.42,-.02,.12],[t*.48,-.42,.02]],.1,"#5a4636",{n:5,seg:4}),s.ball(.08,"#6b4a2c",{at:[t*.12,.3,.42],d:1});return s.box(.7,.12,.8,"#6b3a22",{at:[0,-.08,0]}),s.box(.72,.05,.18,Ms,{at:[0,-.02,.36]}),s.geo()}var em=()=>cn({two:1,v0:"vUv=uv;float t=1.-uv.y;transformed.x+=sin(uT*9.-t*5.)*.16*t;transformed.y+=sin(uT*7.-t*4.+1.)*.13*t-t*t*.1;",f:"vec3 c=shade(mix(vec3(.75,.06,.04),vec3(.95,.3,.06),1.-vUv.y),N,V,vW,1.,1.,20.,0.);gl_FragColor=vec4(air(c,vW),1.);"});function nm(){let s=new be,t=["#6f6a68","#aaa298"],e=Pn(9);for(let n=0;n<11;n++){let i=De(-.35,Math.PI+.35,n/10)+Math.PI,r=13+e()*15-Math.abs(n-5)*1.2,a=44+e()*5;s.push(Math.cos(i)*a,-3,Math.sin(i)*a*.92,-i+Math.PI/2),s.tube([[0,0,0],[0,r*.45,-1],[0,r*.8,3],[e()*3-1.5,r,8+e()*3]],5,t,{n:7,seg:9,warp:1.7,wf:.3,taper:.12,smooth:0}),s.pop()}for(let n=0;n<26;n++){let i=n/26*6.283;s.add(Ai(1.5+e()*1.3,1,.6,n+70,.7),t,{at:[Math.cos(i)*22+e()*2,.2,Math.sin(i)*22+e()*2]})}return s.geo()}function im(){let s=new be,t=Pn(4);for(let e=0;e<34;e++){let n=e/34*6.283+t()*.3,i=5.6+t()*1.2;s.tube([[Math.cos(n)*i,.2+t()*.8,Math.sin(n)*i],[Math.cos(n+.4)*(i+.5),1+t()*.8,Math.sin(n+.4)*(i+.5)],[Math.cos(n+.8)*i,.4+t(),Math.sin(n+.8)*i]],.2,["#4c3420","#8a6844"],{n:4,seg:3})}return s.cyl(5.6,6,.5,["#8a7040","#c4a45c"],{n:14}),s.geo()}function sm(){let s=new ei(1,64,20,0,Math.PI*2,0,Math.PI/2),t=s.attributes.position,e=new be;for(let n=0;n<t.count;n++){let i=t.getX(n),r=t.getY(n),a=t.getZ(n),o=Math.atan2(a,i),l=1+.14*Be(Math.cos(o)*2,Math.sin(o)*2,5)+.05*Be(i*7,a*7,6),c=Math.hypot(i,a);t.setXYZ(n,i*l,Math.pow(Math.max(0,1-c*c),1.15)*(1+.22*Be(i*3,a*3,7))+.03*Be(i*16,a*16,9)-.02,a*l)}return s.computeVertexNormals(),e.add(s,(n,i,r)=>r.set("#d8931c").lerp(ue("#ffd25a"),Ot(.5+Be(n.x*9,n.z*9,3))),{smooth:1,glow:.06}),e.geo()}var zr=()=>je("sr",()=>new In(1,1,1,40,1,!0)),Or=(s,t={})=>cn({two:1,tr:1,add:1,v0:"vUv=uv;",u:{uC:{value:ue(s)},uA:{value:1}},fp:"uniform vec3 uC;uniform float uA;",f:t.f||"float a=pow(1.-vUv.y,1.6)*(.55+.45*texture(uDet,vec2(vUv.x*2.,vUv.y*.3-uT*.12)).r);float e=pow(abs(dot(N,V)),1.4);gl_FragColor=vec4(uC*a*e*uA*(1.+uNight)*.9,1.);"});var ja=s=>(s%=Math.PI*2,s>Math.PI?s-Math.PI*2:s<-Math.PI?s+Math.PI*2:s),zy={ember:{sp:1,turn:1,hp:1,range:72,fuel:3.6},rime:{sp:1.02,turn:1.05,hp:.95,range:68,fuel:4},bramble:{sp:.98,turn:1.25,hp:1,range:120,fuel:4.6},tempest:{sp:1.22,turn:1.1,hp:.85,range:105,fuel:3},obsidian:{sp:.92,turn:.88,hp:1.45,range:130,fuel:4.4},aurum:{sp:1.15,turn:1.2,hp:1.25,range:95,fuel:5}},Ic=class{constructor(t){this.g=t,this.d=new Fr(t.save.kind),t.scene.add(this.d.o),this.d.o.rotation.order="YXZ",this.p=new P(26,303,176),this.v=new P,this.f=new P(0,0,1),this.yaw=0,this.pitch=0,this.yv=0,this.pv=0,this.sp=0,this.mode="ground",this.stam=1,this.fuel=1,this.hp=100,this.hurtT=9,this.roll=0,this.spin=0,this.rollCd=0,this.run=0,this.alt=0,this.cam=new P,this.look=new P,this.shake=0,this.fov=62,this.cd=17,this.gy=0,this.n=new P(0,1,0),this.air=0,this.t=0,this.land=0,this.slow=0,this.noland=0;let e=Se(tm()),n=this.d.b("neck0");e.position.set(0,.3,.12),e.scale.setScalar(.95),n.add(e),this.rider=e;let i=new Zn(.17,1.3,1,9);i.rotateX(Math.PI/2),i.translate(0,.72,-.75);let r=i.attributes.position,a=i.attributes.uv;for(let l=0;l<r.count;l++)a.setY(l,1-(-r.getZ(l)-.1)/1.3);let o=new Qt(i,em());o.frustumCulled=!1,e.add(o),this.tr=[t.fx.trail([.5,.6,.75]),t.fx.trail([.5,.6,.75])],this.stats()}stats(){let t=this.g.save,e=zy[t.kind];this.k=e,this.size=(1+.07*Math.min(12,t.rank))*(t.kind=="obsidian"?1.1:t.kind=="tempest"?.96:1),this.max=100*e.hp*(1+.18*t.up.hide),this.spd=e.sp*(1+.055*t.up.wing),this.pow=1+.2*t.up.flame,this.fmax=e.fuel*(1+.12*t.up.flame),this.d.o.scale.setScalar(this.size),this.hp=Math.min(this.hp,this.max)}kind(t){let e=this.g;if(e.save.kind==t)return;e.save.kind=t;let n=this.hp/this.max;this.d.setKind(t),this.stats(),this.hp=n*this.max,e.fx.burst("glow",this.p,14,16,3),e.fx.p("shock",this.p.x,this.p.y,this.p.z,0,0,0,.7),e.sfx("swap",1,1)}fwd(t,e=this.yaw,n=this.pitch){return t.set(Math.sin(e)*Math.cos(n),Math.sin(n),Math.cos(e)*Math.cos(n))}hurt(t,e){return this.dead||this.spin||this.safe>0?!1:(this.hp-=t,this.hurtT=0,this.g.view.fx.uHurt.value=Math.min(.8,this.g.view.fx.uHurt.value+.25+t*.012),this.shake=Math.max(this.shake,Math.min(1.2,t*.05)),this.g.sfx("hit",1,.75),this.g.fx.burst("ember",this.p,8,14),this.hp<=0&&this.g.down(),!0)}update(t,e){let n=this.g,i=this.d,r=this.size;if(this.t+=t,this.hurtT+=t,this.safe=Math.max(0,(this.safe||0)-t),this.rollCd-=t,this.slow=Math.max(0,this.slow-t),this.noland-=t,this.hurtT>5&&this.hp<this.max&&(this.hp=Math.min(this.max,this.hp+t*this.max*.07)),this.dead){this.v.y-=t*22,this.v.multiplyScalar(1-t*.3),this.p.addScaledVector(this.v,t);let o=ie(this.p.x,this.p.z,this.p.y+3);this.p.y<o+1.3*r&&(this.p.y=o+1.3*r,this.v.multiplyScalar(.9),this.v.y=0),this.roll+=t*1.5*(this.v.y?1:0),Object.assign(i.s,{flap:0,dive:.9,ground:0})}else this.mode=="fly"?this.fly(t,e):this.walk(t,e);let a=i.o;if(a.position.copy(this.p),this.mode=="fly"||this.dead)this.gy*=1-Math.min(1,t*4),a.rotation.set(-this.pitch*.92,this.yaw,this.roll+this.spin);else{let o=new Xe().setFromUnitVectors(new P(0,1,0),this.n),l=new Xe().setFromAxisAngle(new P(0,1,0),this.yaw);o.multiply(l),a.quaternion.slerp(o,1-Math.exp(-t*9))}a.updateMatrixWorld(),i.pose(t),this.fwd(this.f)}fly(t,e){let n=this.g,i=this.d,r=this.size,a=this.spd,o=ja(e.yaw-this.yaw),l=e.pitch-this.pitch,c=this.slow>0?.5:1,u=(2.35-Math.min(1.1,this.sp*.0095))*this.k.turn*c,p=1-Math.exp(-t*7);this.yv+=(Ae(o*3.4,-u,u)-this.yv)*p,this.pv+=(Ae(l*3.6,-1.7,1.7)-this.pv)*p,this.yaw+=this.yv*t,this.pitch+=this.pv*t;let d=Math.sin(this.pitch);if(e.roll&&this.rollCd<=0&&(this.rollCd=1.1,this.spinD=e.roll,this.spinT=0,n.sfx("swoosh",1,.6),this.stam=Math.max(0,this.stam-.08)),this.spinD){this.spinT+=t/.62;let U=this.spinT;U>=1?(this.spin=0,this.spinD=0):this.spin=-this.spinD*Math.PI*2*(U*U*(3-2*U))||.001}let f=e.boost&&this.stam>.02&&!this.tired;f?(this.stam-=t*(n.save.up.wing>3?.15:.19),this.stam<=.03&&(this.tired=!0)):(this.stam=Math.min(1,this.stam+t*(d<-.25?.34:.17)),(this.stam>.3||!e.boost)&&(this.tired=!1)),this.bo=f;let m=(f?86:e.brake?11:e.fwd?50:37)*a*c;m+=Math.max(0,-d)*(f?46:52)-Math.max(0,d)*(f?8:12);let v=m>this.sp?f?1.7:d<-.2?.85:.8:e.brake?1.9:.38;this.sp+=(m-this.sp)*(1-Math.exp(-t*v)),this.fwd(this.f),this.v.lerp(this.f.clone().multiplyScalar(this.sp),1-Math.exp(-t*5.5));let h=Ot(1-(this.sp-12)/16),g=0;e.up&&(g+=De(13,19,h)),e.down&&(g-=17),h>.1&&(g+=d*12*h+Math.sin(this.t*2)*.5*h),n.lift&&(g+=n.lift),this.lv=De(this.lv||0,g,1-Math.exp(-t*4));let y=this.p.clone();this.p.addScaledVector(this.v,t),this.p.y+=this.lv*t;let _=(m-this.sp)/26+Math.max(0,d)*1.1+(f?.75:0)+(e.up?.9:0)+h*.9+(e.fwd?.15:0),b=.5+.5*Math.sin(this.t*.8),S=Ae(_+.12+(d>-.12&&!f?b*.75:0),0,2),M=-this.yv*.62;this.roll+=(Ae(M,-1.25,1.25)-this.roll)*(1-Math.exp(-t*6)),Object.assign(i.s,{ground:0,run:0,swim:0,flap:d<-.3&&!e.up?0:S,amp:De(1,.82,Ot(this.sp/90))*(h>.4?1.15:1),bank:this.roll,pitch:this.pv,turn:Ae(this.yv*.5,-1,1),brake:Math.max(h*.9,e.brake?.5:0),dive:Ot(-d*1.2-.15)*Ot(this.sp/50)+(f&&S<.6?.2:0),look:Ae(o*.7,-1,1),lookp:Ae(-l*.6,-.6,.6)});let x=Math.floor(i.ph/(Math.PI*2)-.1);x!=this.lph&&(this.lph=x,i.c.flap>.35&&n.sfx("flap",.35+.4*Math.min(1,i.c.flap),1.1/Math.sqrt(r))),Pu(this.p,1.6*r)&&this.sp>30&&(this.sp*=1-t*3);let w=1.75*r,R=ie(this.p.x,this.p.z,this.p.y+4),E=Ci.w;this.alt=this.p.y-R,this.overW=E;let I=Lp(this.p,1.5*r);if(I&&this.p.y<R+99&&(this.p.y=Math.min(this.p.y,I.y),this.pitch>-.1&&(this.pitch=-.15,n.inp.pitch=Math.min(n.inp.pitch,-.15))),(e.down||e.brake)&&this.alt<w+3.2*r&&this.sp<48&&this.noland<0){this.touch(R,E);return}if(this.alt<w){let U=Lu(this.p.x,this.p.z,this.p.y+4,new P,3);if(R+w-this.p.y>3+this.sp*t*1.6||U.y<.5){let k=this.v.dot(U);if(k<0){this.v.addScaledVector(U,-k*1.15),this.p.x=y.x,this.p.z=y.z,this.p.addScaledVector(U,t*14);let N=this.v.length(),q=Math.atan2(this.v.x,this.v.z);N>2&&(this.yaw+=Ae(ja(q-this.yaw),-.12,.12),this.pitch=Math.min(1,this.pitch+t*3),this.sp=Math.max(12,this.sp*(1-t*1.5))),(!this.bump||this.t-this.bump>.8)&&(this.bump=this.t,this.shake=.4,n.fx.burst("dust",this.p,7,10),n.sfx("thud",.5,.8))}R=ie(this.p.x,this.p.z,this.p.y+8),this.p.y=Math.max(this.p.y,Math.min(R+w,this.p.y+t*60)),this.p.y<R+.5&&(this.p.y=R+w)}else{this.p.y=R+w;let k=-(U.x*this.f.x+U.z*this.f.z)/U.y,N=Math.atan(k);if(this.pitch<N&&(this.pitch+=(N+.03-this.pitch)*(1-Math.exp(-t*12)),n.inp.pitch<N-.25&&(n.inp.pitch+=(N-.2-n.inp.pitch)*t*4)),this.sp<24&&this.noland<0&&!e.up){this.touch(R,E);return}}}if(this.alt<9*r&&this.sp>22&&(n.skim=(n.skim||0)+t,Math.random()<t*50*Ot(this.sp/60))){let U=(Math.random()-.5)*8*r,B=this.p.x+Math.cos(this.yaw)*U-this.f.x*3,k=this.p.z-Math.sin(this.yaw)*U-this.f.z*3,N=E?"spray":fe(B,k)>230&&n.region==2?"snow":"dust";n.fx.p(N,B,R+.6,k,this.v.x*.25+(Math.random()-.5)*6,(E?7:3)+Math.random()*4,this.v.z*.25+(Math.random()-.5)*6,r*(E?1.1:.8))}let F=Math.hypot(this.p.x,this.p.z);if(F>2700){let U=Math.atan2(-this.p.x,-this.p.z);n.inp.yaw+=Ae(ja(U-n.inp.yaw),-1,1)*t*2.4,F>2850&&(this.p.x*=2850/F,this.p.z*=2850/F),n.edge()}this.p.y>980&&(this.p.y=980,n.inp.pitch=Math.min(n.inp.pitch,0));let D=Ot((this.sp-58)/40)*.9;if(D>.05||this.spin)for(let[U,B]of[[0,"L"],[1,"R"]])n.fx.mark(this.tr[U],i.at("fa2"+B,new P,B=="L"?1.9:-1.9,-.08,-.6),Math.max(D,this.spin?.7:0)*.55)}touch(t,e){let n=this.g;this.mode="ground",this.swim=e,this.p.y=t+(e?.6:1.7)*this.size,this.land=.35;let i=Math.min(this.sp,22);this.gv=i*.7,this.vy=0,this.sp=0,this.pitch=0,this.roll=0,this.spin=0,this.spinD=0,n.fx.burst(e?"spray":"dust",new P(this.p.x,t+.5,this.p.z),12,9*this.size,this.size),n.sfx(e?"splash":"thud",.8,.8),this.shake=Math.max(this.shake,.35*this.size),!e&&this.g.landed&&this.g.landed()}walk(t,e){let n=this.g,i=this.d,r=this.size;this.stam=Math.min(1,this.stam+t*.4),this.tired=!1;let a=Math.min(1,Math.hypot(e.ax,e.az)),o=e.boost,l=0;if(a>.1){let g=e.yaw+Math.atan2(-e.ax,e.az),y=ja(g-this.yaw);this.yv=Ae(y*4.5,-3.2,3.2),this.yaw+=this.yv*t,l=(o?21:9)*r*a*(1-.6*Math.min(1,Math.abs(y)/1.6))*(this.swim?.55:1)*(this.slow>0?.5:1)}else this.yv*=1-Math.min(1,t*8);this.gv=(this.gv||0)+(l-(this.gv||0))*(1-Math.exp(-t*(l>this.gv?3.2:4.5)));let c=this.p.x+Math.sin(this.yaw)*this.gv*t,u=this.p.z+Math.cos(this.yaw)*this.gv*t,p=this.p.y-1.7*r,d=ie(c,u,this.p.y+3),f=Ci.w;d-p>2.2+this.gv*t*1.8?this.gv*=.5:(this.p.x=c,this.p.z=u),Pu(this.p,1.7*r);let m=ie(this.p.x,this.p.z,this.p.y+3);this.swim=Ci.w;let v=m+(this.swim?.55:1.7)*r;if(this.p.y-v>4.5){this.takeoff(.4);return}this.p.y+=(v-this.p.y)*(1-Math.exp(-t*14)),this.alt=1.7*r,Lu(this.p.x,this.p.z,this.p.y+3,this.n,2.4*r),this.swim&&this.n.set(0,1,0),this.n.lerp(new P(0,1,0),.25).normalize();let h=this.gv/r;if(Object.assign(i.s,{flap:0,ground:1,swim:this.swim?1:0,bank:0,pitch:0,brake:0,dive:0,run:this.swim?Math.min(1,h*.12+.25):h<.4?0:h<10?Math.min(1,h/6):1+Ot((h-10)/9),turn:Ae(this.yv*.35,-1,1),look:Ae(ja(e.yaw-this.yaw)*.6,-1.1,1.1),lookp:Ae(-e.pitch*.8,-.5,.5)}),this.v.set(Math.sin(this.yaw)*this.gv,0,Math.cos(this.yaw)*this.gv),this.pitch=0,h>10){let g=Math.floor(i.ga/Math.PI);g!=this.lq&&(this.lq=g,n.sfx("step",.5,.75),n.fx.burst(this.swim?"spray":"dust",new P(this.p.x,m+.4,this.p.z),3,4,.7))}else if(h>1){let g=Math.floor(i.ga/Math.PI*2);g!=this.lq&&(this.lq=g,n.sfx("step",.3,.9))}e.up&&this.takeoff(1)}takeoff(t){let e=this.g;this.mode="fly",this.sp=Math.max(18,this.gv+12*t),this.p.y+=1,this.lv=17*t,this.pitch=.3*t,e.inp.pitch=Math.max(e.inp.pitch,.04*t),this.noland=1.1,this.d.ph=1.2;let n=ie(this.p.x,this.p.z,this.p.y);t>.5&&(e.fx.burst(this.swim?"spray":"dust",new P(this.p.x,n+.5,this.p.z),16,14*this.size,this.size*1.2),e.sfx("flap",1,.85))}camera(t,e,n){let i=this.size,r=this.mode=="fly",a=De(58,86,Ot((this.sp-34)/75));this.fov+=(a-this.fov)*(1-Math.exp(-t*3));let o=(r?15.5:14)*Math.pow(i,.85)*(1+.12*Ot((this.sp-50)/50))*(this.g.portrait?1.35:1);this.cd+=(o-this.cd)*(1-Math.exp(-t*3));let l=n.yaw,c=r?n.pitch:n.pitch-.12,u=new P(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)),p=(r?3.6:4.4)*i,d=this.p.clone();d.y+=p;let f=d.clone().addScaledVector(u,-this.cd),m=1-Math.exp(-t*16);this.cz||(this.cz=1,this.cam.copy(f)),this.off=this.off||new P,this.off.lerp(this.v.clone().multiplyScalar(-.028),1-Math.exp(-t*4)),f.add(this.off),this.cam.lerp(f,m<1?Math.max(m,.35):1),this.cam.copy(f);let v=Math.max(ie(this.cam.x,this.cam.z,this.cam.y+5),0)+2;this.cam.y<v&&(this.cam.y=v);let h=$a(d,u.clone().negate(),this.cd,2.5);h&&h.s<this.cd-1&&h.s>3&&(this.cam.copy(d).addScaledVector(u,-Math.max(5,h.s-2)),this.cam.y=Math.max(this.cam.y,ie(this.cam.x,this.cam.z,this.cam.y+5)+2)),this.shake=Math.max(0,this.shake-t*1.8);let g=this.shake*this.shake+(this.bo?.02:0);e.position.copy(this.cam),g>0&&(e.position.x+=Math.sin(this.t*71)*g*.9,e.position.y+=Math.sin(this.t*83+1)*g*.9),e.up.set(0,1,0),e.lookAt(d.addScaledVector(u,60)),e.rotateZ(r?this.roll*-.12:0),e.fov=this.g.portrait?this.fov*1.12:this.fov,e.updateProjectionMatrix(),e.updateMatrixWorld()}};var Ne=Math.random,An=(s=0,t=0,e=0)=>new P(s,t,e),rm=[0,120,320,650,1100,1700,2500,3500,4800,6400,8300,10500,13e3],Fu=[[-26,0,-6],[-17,0,-24],[4,0,-31],[24,0,-20],[31,0,2],[-24,0,17]],Ks=["ember","rime","bramble","tempest","obsidian","aurum"];function Oy(){let s={};for(let t of kn){let e=null;for(let n=0;n<900;n++){let i=Math.sqrt(n/900)*t.r*.72,r=n*2.399,a=t.x+Math.cos(r)*i,o=t.z+Math.sin(r)*i,l=fe(a,o);(!e||l>e.y)&&(e={x:a,y:l,z:o})}s[t.id]=e}return s}var Pc=class{constructor(t){this.g=t;let e=t.scene,n=t.save;this.co=[],this.ci=new yi(jp(),Gi(),520),ai(this.ci),this.ci.frustumCulled=!1,this.ci.count=0,e.add(this.ci),this.l=[],this.held=null;let i=Pn(41);this.rib=[];for(let d=0;d<95;d++){let f=i()*6.283,m=Math.sqrt(i())*1950,v=Math.cos(f)*m,h=Math.sin(f)*m,g=i()*6.28,y=(i()-.5)*.35,_=6+i()*i()*55,b=[],S=null;for(let M=0;M<9;M++){let x=Math.max(fe(v,h),0)+_;S=S==null?x:Math.max(x-_*.55,S+(x-S)*.35),b.push([v,S,h]),v+=Math.sin(g)*13,h+=Math.cos(g)*13,g+=y}this.rib.push({b,x:b[4][0],z:b[4][2],t:0})}for(let d of Ln){let f=[];for(let m=0;m<10;m++){let v=m*.62;f.push([d.x+Math.cos(v)*d.r*1.35,d.y-8+Math.sin(m)*4,d.z+Math.sin(v)*d.r*1.35])}this.rib.push({b:f,x:d.x,z:d.z,t:0})}this.ch=[];let r=(d,f,m)=>this.ch.every(v=>Math.hypot(v.x-d,v.z-f)>m)&&mc.every(v=>Math.hypot(v.x-d,v.z-f)>v.r+20),a=An();for(let d=0;d<9e3&&this.ch.length<44;d++){let f=i()*6.283,m=Math.sqrt(i())*2380,v=Math.cos(f)*m,h=Math.sin(f)*m,g=fe(v,h);if(g<2||!r(v,h,210))continue;xc(v,h,a,6);let y=g-(fe(v+45,h)+fe(v-45,h)+fe(v,h+45)+fe(v,h-45))/4;(d%2?y>14&&a.y>.72:m>2060?a.y>.7:(g<5||y<-14)&&a.y>.82)&&Math.hypot(v-dn.x,h-dn.z)>dn.rim&&this.ch.push({x:v,y:g-.2,z:h})}for(let d of[2,4,7,10])this.ch.push({x:Ln[d].x+6,z:Ln[d].z-4,y:Ei(Ln[d],Ln[d].x+6,Ln[d].z-4)-.2});this.ch.forEach((d,f)=>{d.i=f,!n.chests.includes(f)&&(d.m=Se(Nu(),Gi()),d.m.position.set(d.x,d.y,d.z),d.m.rotation.y=f*2.4,d.m.scale.setScalar(1.25),e.add(d.m))});let o=Oy(),l=Ln[8],c=[[l.x,Ei(l,l.x,l.z),l.z],[o.frost.x,o.frost.y,o.frost.z],[o.karst.x,o.karst.y,o.karst.z],[o.sand.x,o.sand.y,o.sand.z],[o.storm.x,o.storm.y,o.storm.z],[dn.x+dn.rim*1.02,null,dn.z],[o.rose.x,o.rose.y,o.rose.z],[0,0,0]];this.pk=o,Uu.forEach((d,f)=>{let[m,v,h]=c[f],g=this.obj("relic",Se(Rc(d),Gi()),An(m,(v??fe(m,h))+.2,h),{n:d,r:3,val:300,i:f});g.lev=f==7,n.relics.includes(d)&&(g.gone=!0,g.o.visible=!1)});for(let d=0;d<26;d++){let f=i()*6.28,m=60+i()*260,v=d<17?[-160,1e3]:[-230,-1180];this.sheep(v[0]+Math.cos(f)*m,v[1]+Math.sin(f)*m)}let u=this.lair=new Nn;u.position.set(wt.x,wt.y,wt.z),e.add(u),u.add(Se(nm())),this.pile=Se(sm(),Cc()),u.add(this.pile),this.sh=n.bank,this.trs=new Nn,u.add(this.trs),this.pets={},Fu.forEach((d,f)=>{let m=Se(im());m.position.set(...d),m.scale.setScalar(1.15),u.add(m)}),this.beam=new Qt(zr(),Or("#ffcf6a")),this.beam.scale.set(20,170,20),this.beam.position.y=80,this.beam.renderOrder=11,u.add(this.beam),this.setHoard(!0),this.floe=[];let p=new In(1,.8,.35,11);p.translate(0,.1,0),this.fm=new yi(p,cn({f:"float n=texture(uDet,vW.xz*.05).g;vec3 c=shade(mix(vec3(.72,.88,.97),vec3(.4,.68,.86),n),N,V,vW,shadowNear(vW,N),1.,60.,.6);gl_FragColor=vec4(air(c,vW),1.);"}),60),this.fm.frustumCulled=!1,this.fm.count=0,e.add(this.fm),Za.push((d,f,m)=>{for(let v of this.floe)if((d-v.x)**2+(f-v.z)**2<v.s*v.s)return .4;return null})}obj(t,e,n,i={}){let r={t,o:e,p:n.clone(),v:An(),home:n.clone(),r:2.5,...i};return e.position.copy(n),this.g.scene.add(e),this.l.push(r),r}egg(t,e,n){let i=Se(Gp(t));return i.scale.setScalar(1.7),this.obj("egg",i,e,{id:t,r:3,val:200,post:n})}sheep(t,e,n={}){let i=ie(t,e,900);if(Ci.w)return null;let r=Se($p());return r.rotation.y=Ne()*6,this.obj("sheep",r,An(t,i,e),{r:2,val:0,t:Ne()*9,...n})}barrel(t,e){let n=ie(t,e,900);return this.obj("barrel",Se(Jp()),An(t,n,e),{r:2,val:0})}spill(t,e,n=1){let i=Math.min(36,Math.max(3,Math.round(e/(e>300?20:e>80?6:4))));for(let r=0;r<i;r++){let a=Ne()*6.28,o=8+Ne()*14*n;this.co.push({x:t.x,y:t.y,z:t.z,vx:Math.cos(a)*o,vy:6+Ne()*16,vz:Math.sin(a)*o,t:0,v:e/i,f:1})}this.co.length>460&&this.co.splice(0,this.co.length-460)}take(t){let e=this.g;e.save.gold+=t,e.stat("gold",t);let n=performance.now();this.cb=n-(this.cl||0)<900?Math.min(14,(this.cb||0)+1):0,this.cl=n,e.sfx("coin",.5,1+this.cb*.045),e.hud.gold()}setHoard(t){let e=this.sh,i=3+15*Math.sqrt(Ot(e/16e3));this.pile.scale.set(i,i*.55+.6,i),this.pr=i;let r=[],a=Math.min(8,Math.floor(e/900));if(this.tn!==a){this.tn=a,this.trs.clear();for(let o=0;o<a;o++){let l=o*2.4+1,c=.72,u=Se(o%2?Nu():Rc(Uu[o%8]),Gi());u.userData={a:l,q:c},u.scale.setScalar(o%2?1:.8),this.trs.add(u)}}this.g.save.relics.forEach((o,l)=>{if(!this.trs.children.find(c=>c.userData.r==o)){let c=Se(Rc(o),Gi());c.userData={a:l*.785+.3,q:.35+.25*(l%2),r:o},c.scale.setScalar(1.35),this.trs.add(c)}});for(let o of this.trs.children){let{a:l,q:c}=o.userData;o.position.set(Math.cos(l)*c*i,this.hill(c)-.4,Math.sin(l)*c*i),o.rotation.set(Math.sin(l)*c*.5,l*2,-Math.cos(l)*c*.5)}}hill(t){return Math.pow(Math.max(0,1-t*t),1.15)*(this.pr*.55+.6)}petsUpdate(t,e){let n=this.g.save;Ks.forEach((i,r)=>{let a=n.dragons.includes(i)&&n.kind!=i&&e,o=this.pets[i];if(a&&!o){o=this.pets[i]=new Fr(i),o.o.rotation.order="YXZ";let l=Fu[r];o.o.position.set(wt.x+l[0],wt.y+2.2,wt.z+l[2]),o.o.rotation.y=Math.atan2(-l[0],-l[2])+(r%2?.5:-.5),o.o.scale.setScalar(1.05),o.k=r,this.g.scene.add(o.o)}if(o&&(o.o.visible=a,a)){let l=this.g.player.p,c=o.o,u=l.x-c.position.x,p=l.z-c.position.z,f=Math.hypot(u,p)<26||o.hi>0;o.hi=(o.hi||0)-t,Object.assign(o.s,{ground:1,flap:0,sleep:f?0:1,run:0,look:f?Ae(Math.atan2(Math.sin(Math.atan2(u,p)-c.rotation.y),Math.cos(Math.atan2(u,p)-c.rotation.y)),-1.2,1.2):0,roar:o.hi>1?1:0}),o.pose(t),o.mat.uniforms.uP.value.x=o.c.roar*.3}})}nearest(t,e){let n=null,i=e;for(let r of this.l){if(r.gone||r.held||r.lock||r.pen||r.lev&&!r.vis)continue;let a=r.p.distanceTo(t);a<i&&(i=a,n=r)}return n}grab(){let t=this.g,e=t.player;if(this.held){this.drop(e.mode=="fly");return}let n=e.p.clone().addScaledVector(e.v,.12);n.y-=2*e.size;let i=this.nearest(n,11*e.size+4);i&&(this.held=i,i.held=!0,i.hk=0,e.d.s.grab=1,t.sfx(i.t=="sheep"?"baa":"grab",.9,1),t.grabbed(i))}drop(t){let e=this.g,n=e.player,i=this.held;i&&(i.held=!1,this.held=null,n.d.s.grab=0,i.v.copy(n.v).multiplyScalar(1.02),t&&i.t!="egg"&&i.t!="relic"&&(i.v.addScaledVector(n.f,24),i.v.y-=4),i.thrown=e.time,e.sfx("swoosh",.5,.8))}inLair(t){return Math.hypot(t.x-wt.x,t.z-wt.z)<wt.r*.95&&t.y>wt.y-12&&t.y<wt.y+45}update(t){let e=this.g,n=e.player,i=e.save,r=n.p,a=n.size,o=0,l=this.mt=this.mt||new qt,c=new Xe,u=new an,p=An(1,1,1),d=(9+3*i.up.wing*.4)*a,f=(h,g,y,_)=>{o>=520||(u.set(0,e.time*3+h,0),c.setFromEuler(u),p.setScalar(_),l.compose(An(h,g,y),c,p),this.ci.setMatrixAt(o++,l))};for(let h of this.co){h.t+=t;let g=r.x-h.x,y=r.y-h.y,_=r.z-h.z,b=Math.hypot(g,y,_);if(h.t>.55&&(b<d*3.4||h.f&&h.t>1.2&&b<260)&&!n.dead){let S=t*(60+h.t*40)/Math.max(b,.1);if(h.vx=h.vy=h.vz=0,h.x+=g*Math.min(1,S+t*2),h.y+=y*Math.min(1,S+t*2),h.z+=_*Math.min(1,S+t*2),b<4*a){this.take(h.v),h.t=99,e.fx.p("gold",h.x,h.y,h.z,0,2,0,1);continue}}else{h.vy-=t*22;let S=ie(h.x,h.z,h.y+3)+.9;h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.y<S&&(h.y=S,h.vy*=-.35,h.vx*=.6,h.vz*=.6)}f(h.x,h.y,h.z,1)}this.co=this.co.filter(h=>h.t<45);for(let h of this.rib){if(h.t-=t,Math.hypot(h.x-r.x,h.z-r.z)>620||h.t>0)continue;let y=0;for(let _ of h.b){if(_[3])continue;if(y++,Math.hypot(_[0]-r.x,_[1]-r.y,_[2]-r.z)<d){_[3]=1,this.co.push({x:_[0],y:_[1],z:_[2],vx:0,vy:0,vz:0,t:1,v:3});continue}f(_[0],_[1],_[2],1.25)}y||(h.t=420,h.b.forEach(_=>_[3]=0))}this.ci.count=o,this.ci.instanceMatrix.needsUpdate=!0;for(let h of this.ch){if(!h.m)continue;let g=Math.hypot(h.x-r.x,h.y-r.y,h.z-r.z);h.m.visible=g<1400,g<150&&Ne()<t*3&&e.fx.p("gold",h.x+(Ne()-.5)*3,h.y+1+Ne()*2,h.z+(Ne()-.5)*3,0,2,0,.9),g<7+4*a&&(i.chests.push(h.i),e.scene.remove(h.m),h.m=null,this.spill(An(h.x,h.y+2,h.z),40+Ne()*50|0,1),e.fx.burst("gold",An(h.x,h.y+2,h.z),24,14,1.3),e.sfx("chest",1,1),e.stat("chest",1),e.saveSoon())}for(let h of this.l){if(h.gone)continue;if(h.lev){let y=e.lev;if(y&&!h.held&&!h.free){h.vis=!0,y.back(.32,h.p),h.p.y+=.2,h.o.position.copy(h.p);continue}}if(h.held){h.free=!0,h.hk=Math.min(1,h.hk+t*5);let y=n.d.at("chest",An(),0,-1.5-h.r*.32/a,.5);y.y-=h.r*.25,h.p.lerp(y,De(.3,1,h.hk)),h.o.position.copy(h.p),h.o.rotation.y=n.yaw,h.t=="sheep"?h.o.rotation.z=Math.sin(e.time*9)*.25:h.o.rotation.z*=.9,(h.t=="egg"||h.t=="relic")&&Ne()<t*12&&e.fx.p("gold",h.p.x+(Ne()-.5)*3,h.p.y+(Ne()-.5)*3,h.p.z+(Ne()-.5)*3,0,1,0,.8),(h.t=="egg"||h.t=="relic")&&this.inLair(h.p)&&(n.mode=="ground"||n.sp<60)&&this.deliver(h);continue}let g=h.p.distanceTo(r);if(g>1600){h.o.visible&&(h.o.visible=!1);continue}if(h.o.visible=!0,h.v.lengthSq()>.01||h.thrown){h.v.y-=t*(h.t=="egg"?14:24),h.p.addScaledVector(h.v,t);let y=ie(h.p.x,h.p.z,h.p.y+3),_=Ci.w;if(h.t=="barrel"&&h.thrown){for(let b of e.foes.l)if(!b.dead&&b.p.distanceTo(h.p)<b.r+3){this.bang(h);break}}if(h.gone)continue;if(h.p.y<y){let b=h.v.length();if(h.p.y=y,h.t=="barrel"&&b>16){this.bang(h);continue}h.v.y=b>8&&h.t=="sheep"?-h.v.y*.45:0,h.v.x*=.5,h.v.z*=.5,b>8&&e.sfxAt(_?"splash":h.t=="sheep"?"baa":"thud",h.p,.8,1),Math.abs(h.v.x)+Math.abs(h.v.z)+Math.abs(h.v.y)<1.5&&(h.v.set(0,0,0),h.thrown=0,_&&(h.t=="egg"||h.t=="sheep"||h.t=="relic")&&(h.p.copy(h.home),e.fx.burst("glow",h.p,6,8)),e.dropped(h))}h.o.position.copy(h.p),h.t=="sheep"&&(h.o.rotation.x=h.v.lengthSq()>4?Math.sin(e.time*12)*.5:0)}else if(h.t=="sheep"&&g<420){h.t0=(h.t0||Ne()*5)-t,h.t0<0&&(h.t0=2+Ne()*6,h.w=Ne()<.55?1:0,h.o.rotation.y+=(Ne()-.5)*2.6);let y=g<16*a&&n.mode=="fly"?1:0;if(y&&!h.sc&&(h.sc=1,Ne()<.4&&e.sfxAt("baa",h.p,.6,1.1)),y||(h.sc=0),h.w||y){let _=y?9:1.6;y&&(h.o.rotation.y=Math.atan2(h.p.x-r.x,h.p.z-r.z));let b=h.p.x+Math.sin(h.o.rotation.y)*_*t,S=h.p.z+Math.cos(h.o.rotation.y)*_*t,M=fe(b,S);M>2&&Math.abs(M-h.p.y)<2?h.p.set(b,M+Math.abs(Math.sin(e.time*(y?14:7)+h.t0*0))*.25,S):h.o.rotation.y+=2,h.o.position.copy(h.p)}}(h.t=="egg"||h.t=="relic")&&!h.lock&&g<500&&Ne()<t*4&&e.fx.p("gold",h.p.x+(Ne()-.5)*4,h.p.y+Ne()*4,h.p.z+(Ne()-.5)*4,0,2,0,1)}this.l=this.l.filter(h=>!h.rm);let m=Math.hypot(r.x-wt.x,r.z-wt.z)<800;if(this.petsUpdate(t,m),this.beam.material.uniforms.uA.value=De(this.beam.material.uniforms.uA.value,m&&Math.hypot(r.x-wt.x,r.z-wt.z)<150?0:.5+Ot(i.gold/200)*.8,t*2),this.inLair(r)&&(n.mode=="ground"||n.sp<30)){if(i.gold>0){let h=Math.max(30,i.gold*1.6)*t,g=Math.min(i.gold,Math.max(h,1));if(i.gold-=g,i.bank+=g,this.dep=(this.dep||0)+t,Ne()<t*40){let y=n.d.at("chest",An(),0,-.5,0),_=Ne()*6.28,b=Ne()*this.pr*.5,S=.7,M=wt.x+Math.cos(_)*b,x=wt.z+Math.sin(_)*b,w=wt.y+this.hill(.4);this.fly=this.fly||[],this.fly.push({p:y,v:An((M-y.x)/S,(w-y.y)/S+11*S,(x-y.z)/S),t:S})}(!this.ds||e.time-this.ds>.07)&&(this.ds=e.time,e.sfx("coin",.35,.8+Ne()*.5)),e.hud.gold(),i.gold<.5&&(i.bank=Math.round(i.bank+i.gold),i.gold=0,e.banked())}n.hp<n.max&&(n.hp=Math.min(n.max,n.hp+t*n.max*.3))}if(this.fly){for(let h of this.fly)h.t-=t,h.v.y-=22*t,h.p.addScaledVector(h.v,t),o<520&&(u.set(h.t*9,h.t*7,0),c.setFromEuler(u),l.compose(h.p,c,p.setScalar(.8)),this.ci.setMatrixAt(o++,l)),h.t<0&&e.fx.p("gold",h.p.x,h.p.y,h.p.z,0,3,0,1.2);this.fly=this.fly.filter(h=>h.t>0),this.ci.count=o}Math.abs(this.sh-i.bank)>1&&(this.sh+=(i.bank-this.sh)*Math.min(1,t*2),this.setHoard());let v=0;for(let h of this.floe){h.t-=t,h.s+=(h.m-h.s)*Math.min(1,t*3);let g=Ot(h.t/3);l.compose(An(h.x,.1-(1-g)*.6,h.z),c.identity(),p.set(h.s,1.2,h.s)),this.fm.setMatrixAt(v++,l)}this.floe=this.floe.filter(h=>h.t>0),this.fm.count=v,this.fm.instanceMatrix.needsUpdate=!0}freeze(t){let e=this.floe.find(n=>Math.hypot(n.x-t.x,n.z-t.z)<7);if(e){e.m=Math.min(11,e.m+.35),e.t=40;return}this.floe.length<60&&this.floe.push({x:t.x,z:t.z,s:.5,m:6,t:40})}bang(t){let e=this.g;t.gone=!0,e.scene.remove(t.o),e.fx.boom(t.p,2.4),e.sfxAt("boom",t.p,1,1),e.foes.blast(t.p,26,130,"obsidian"),e.scorch(t.p,15,"ember");let n=t.p.distanceTo(e.player.p);e.player.shake=Math.max(e.player.shake,1.2-n*.012),setTimeout(()=>{t.gone=!1,t.v.set(0,0,0),t.thrown=0,t.p.copy(t.home),t.o.position.copy(t.p),e.scene.add(t.o)},45e3)}deliver(t){let e=this.g,n=e.save;this.held=null,t.held=!1,t.gone=!0,e.player.d.s.grab=0,t.t=="relic"?(n.relics.push(t.n),e.scene.remove(t.o),this.spill(An(wt.x,wt.y+8,wt.z),1,1),e.fx.burst("gold",An(wt.x,wt.y+this.hill(.2)+3,wt.z),50,22,1.5),n.bank+=t.val,e.sfx("win",1,1),this.setHoard(),e.stat("relic",1,t),e.banked()):this.hatch(t)}hatch(t){let e=this.g,n=Ks.indexOf(t.id),i=Fu[n],r=An(wt.x+i[0],wt.y+2.4,wt.z+i[2]);t.p.copy(r),t.o.position.copy(r),t.o.rotation.set(0,0,0);let a=0;e.peace=12,e.sfx("rumble",.8,1),e.hatching=t.id,e.ticks.push(o=>{if(a+=o,t.o.rotation.z=Math.sin(a*(14+a*6))*.06*(1+a),t.o.scale.setScalar(1.7*(1+a*.06)),Ne()<o*30*a&&e.fx.burst("gold",r,1,7,1),a>2.8){e.fx.boom(r,1),e.fx.burst("gold",r,60,24,1.6),e.scene.remove(t.o),e.sfx("win",1,1),e.sfx("roar",1,1.25),e.save.dragons.push(t.id),e.hatching=null,e.stat("egg",1,t),this.petsUpdate(0,!0);let l=this.pets[t.id];return l&&(l.hi=3),e.newDragon(t.id),e.saveSoon(),!0}})}};var Ht=Math.random,Vn=(s=0,t=0,e=0)=>new P(s,t,e),Le=Vn(),ui=Vn(),Nc=s=>Math.atan2(Math.sin(s),Math.cos(s)),By=[{hp:55,r:7,cy:4,sp:13,guns:[[0,1,4]],gold:45,cd:3.4,n:"s0"},{hp:190,r:11,cy:7,sp:10,guns:[[0,2,8],[2.6,1.5,-1],[-2.6,1.5,-1]],gold:140,cd:3.6,n:"s1"},{hp:430,r:16,cy:10,sp:8,guns:[[3.6,2,8],[-3.6,2,8],[3.8,2,-3],[-3.8,2,-3]],gold:400,cd:3.8,n:"s2"}],Uc=()=>cn({...ns,two:1,u:{uF:{value:0},uIce:{value:0}},fp:"uniform float uF,uIce;",f:ns.f.replace("gl_FragColor","c=mix(c,vec3(2.4,1.6,1.),uF);c=mix(c,vec3(.5,.85,1.1)*(.4+dot(c,vec3(.4))),uIce*.8);gl_FragColor")}),js=class{constructor(t,e,n){this.g=t,this.p=Vn(),this.hp=this.max=e,this.r=n,this.burn=0,this.ice=0,this.fl=0,this.dead=!1,this.show=0,this.foe=!0}hit(t,e){if(this.dead||this.shut)return;let n=this.g;this.hp-=t,this.fl=.12,this.show=4,this.mad=12,(e=="ember"||e=="obsidian"||e=="aurum")&&(this.burn=Math.max(this.burn,3)),e=="rime"&&(this.ice=Math.min(1.5,this.ice+t*.02)),this.hp<=0&&(this.dead=!0,this.die(e))}tick(t){if(this.fl-=t,this.show-=t,this.mad=(this.mad||0)-t,this.ice=Math.max(0,this.ice-t*.22),this.burn>0&&!this.dead&&(this.burn-=t,this.hp-=t*7,Ht()<t*14&&(Le.set((Ht()-.5)*this.r,(Ht()-.5)*this.r*.6,(Ht()-.5)*this.r*1.4).add(this.p),this.g.fx.p("flame",Le.x,Le.y,Le.z,0,4,0,1.1),Ht()<.4&&this.g.fx.p("smoke",Le.x,Le.y+2,Le.z,0,6,0,1)),this.hp<=0&&(this.dead=!0,this.die("burn"))),this.m){let e=this.m.material.uniforms;e.uF&&(e.uF.value=this.fl>0?this.fl*7:0,e.uIce.value=Ot(this.ice))}}},Qa=class{constructor(t,e,n,i=1){this.g=t,this.m=Se(Up()),this.m.position.set(...n),this.m.scale.setScalar(i),e.add(this.m),this.cd=1+Ht()*3}aim(t,e,n,i,r=1){let a=this.g,o=a.player;this.m.getWorldPosition(Le);let l=Le.distanceTo(o.p);if(!i||o.dead||l>n||a.peace>0){this.cd=Math.max(this.cd,.6);return}let c=l/105;ui.copy(o.p).addScaledVector(o.v,c*(.82+Ht()*.12)).sub(Le);let u=Math.atan2(ui.x,ui.z);this.m.parent.getWorldQuaternion(am);let p=new an().setFromQuaternion(am,"YXZ").y,d=Nc(u-p-this.m.rotation.y);if(this.m.rotation.y+=Ae(d,-2.4*t,2.4*t),this.cd-=t,this.cd<0&&Math.abs(d)<.25){this.cd=e*(.8+Ht()*.5);let f=r*(.02+o.v.length()*6e-4);ui.normalize().add(Vn((Ht()-.5)*f,(Ht()-.5)*f,(Ht()-.5)*f)).normalize(),a.foes.shoot(Le,ui,105,9),a.sfxAt("shot",Le,.7,1)}}},am=new Xe,os=class extends js{constructor(t,e,n,i,r){let a=By[e];super(t,a.hp*(1+t.save.rank*.05),a.r),this.k=e,this.S=a,this.o=new Nn,this.o.rotation.order="YXZ",this.m=Se(Fp(e),Uc()),this.o.add(this.m),this.o.position.set(n,i,r),t.scene.add(this.o),this.guns=a.guns.map(o=>new Qa(t,this.o,o,e?1.15:.9)),this.yaw=Ht()*6.28,this.t=Ht()*9,this.name=a.n,this.pick()}pick(){if(this.orb)return;let t=Ht()*6.28,e=400+Ht()*1400;this.wx=Math.cos(t)*e,this.wz=Math.sin(t)*e}die(t){let e=this.g;this.fall=0,this.vy=2,e.sfxAt("boom",this.p,1,.9),e.fx.boom(this.p,this.k+1.2),e.items.spill(this.p,Math.round(this.S.gold*(.85+Ht()*.3)),this.k+1),e.stat("ship",1,this),this.pz=Ht()-.5}update(t){let e=this.g,n=e.player,i=this.o;this.t+=t,this.tick(t);let r=i.position;if(this.dead){this.fall+=t,this.vy-=t*9,r.y+=this.vy*t,i.rotation.x+=t*.14,i.rotation.z+=t*this.pz*.5;let m=ie(r.x,r.z,r.y);this.p.set(r.x,r.y+this.S.cy,r.z),Ht()<t*26&&(Le.set((Ht()-.5)*this.r*1.4,this.S.cy*Ht()*1.6,(Ht()-.5)*this.r*2).add(r),e.fx.p(Ht()<.6?"flame":"dark",Le.x,Le.y,Le.z,0,8,0,1.6)),r.y<m-1&&(e.fx.boom(r,this.k+1.6),e.sfxAt("boom",r,1,.75),this.gone=!0,e.scene.remove(i));return}let a=1-Ot(this.ice)*.95;if(this.orb){let m=this.t*.045*a+this.oa;this.wx=this.orb.x+Math.cos(m)*this.orb.R,this.wz=this.orb.z+Math.sin(m)*this.orb.R}let o=this.wx-r.x,l=this.wz-r.z;!this.orb&&Math.hypot(o,l)<60&&this.pick();let c=Math.atan2(o,l);this.yaw+=Ae(Nc(c-this.yaw),-.22,.22)*t*a*1.6;let u=this.S.sp*a;r.x+=Math.sin(this.yaw)*u*t,r.z+=Math.cos(this.yaw)*u*t;let p=Math.max(ie(r.x,r.z),ie(r.x+Math.sin(this.yaw)*90,r.z+Math.cos(this.yaw)*90))+(this.orb?65:80+this.k*22);r.y+=Ae(p-r.y,-6,14)*t*.5,r.y+=Math.sin(this.t*.8)*t*.8,this.ice>1.2&&(r.y-=t*12),i.rotation.set(Math.sin(this.t*.6)*.02,this.yaw,Math.sin(this.t*.47)*.035),this.p.set(r.x,r.y+this.S.cy,r.z);let d=this.p.distanceTo(n.p),f=d<330&&(this.k>0||this.mad>0||d<170)&&this.ice<.7;for(let m of this.guns)m.aim(t,this.S.cd,340,f);f&&this.k&&!this.sent&&d<260&&(this.sent=1,e.foes.kites(this.p,1+this.k+(e.save.rank>4?1:0)))}},Lc=class extends js{constructor(t,e){super(t,13,3),this.m=Se(Op(),Uc()),this.o=this.m,this.o.rotation.order="YXZ",this.o.position.copy(e).add(Vn((Ht()-.5)*14,-4,(Ht()-.5)*14)),this.v=Vn(Ht()-.5,-.2,Ht()-.5).multiplyScalar(30),t.scene.add(this.o),this.cd=2+Ht()*2,this.t=Ht()*9,this.name="kite",this.life=70,this.sd=Ht()<.5?-1:1}die(){this.g.fx.burst("ember",this.p,14,18),this.g.fx.burst("smoke",this.p,3,5),this.g.items.spill(this.p,10,1),this.spinv=8,this.g.stat("kite",1),this.g.sfxAt("crack",this.p,.8,1.2)}update(t){let e=this.g,n=e.player,i=this.o.position;if(this.t+=t,this.life-=t,this.tick(t),this.dead){this.v.y-=t*26,i.addScaledVector(this.v,t),this.o.rotation.z+=this.spinv*t,Ht()<t*20&&e.fx.p("smoke",i.x,i.y,i.z,0,2,0,.6),i.y<ie(i.x,i.z,i.y)&&(this.gone=!0,e.scene.remove(this.o)),this.p.copy(i);return}Le.copy(n.p).addScaledVector(n.f,-26).add(Vn(Math.sin(this.t*.7)*16*this.sd,8+Math.cos(this.t*.9)*7,Math.cos(this.t*.7)*16)).sub(i);let r=Le.length();(this.life<0||e.peace>0||n.dead)&&(Le.set(i.x,40,i.z).normalize().multiplyScalar(60),(r>900||this.life<-12)&&(this.gone=!0,e.scene.remove(this.o)));let a=De(34,58,Ot(r/160))*(1-Ot(this.ice)*.8);Le.normalize().multiplyScalar(a).sub(this.v),this.v.addScaledVector(Le,Math.min(1,t*1.7)),i.addScaledVector(this.v,t);let o=ie(i.x,i.z,i.y+9)+7;i.y<o&&(i.y+=(o-i.y)*Math.min(1,t*6));let l=Math.atan2(this.v.x,this.v.z),c=Ae(Nc(l-this.o.rotation.y)*18,-1,1);this.o.rotation.set(-Math.atan2(this.v.y,Math.hypot(this.v.x,this.v.z)),l,De(this.o.rotation.z,-c,.08)),this.p.copy(i);let u=i.distanceTo(n.p);this.cd-=t,this.cd<0&&u<150&&u>14&&!n.dead&&e.peace<=0&&(this.cd=2.6+Ht()*2,ui.copy(n.p).addScaledVector(n.v,u/95*.85).sub(i).normalize().add(Vn((Ht()-.5)*.09,(Ht()-.5)*.09,(Ht()-.5)*.09)).normalize(),e.foes.shoot(i,ui,95,5,.6),e.sfxAt("shot",i,.5,1.3))}},zu=class extends js{constructor(t,e,n,i,r){super(t,95+t.save.rank*4,5),this.post=e,this.o=new Nn,this.m=Se(Bp(),Uc()),this.o.add(this.m),this.o.position.set(n,i,r),t.scene.add(this.o),this.gun=new Qa(t,this.o,[0,12.3,0],1.25),this.p.set(n,i+9,r),this.name="tower",this.y0=i,this.sol={x:n,z:r,r:2.8,y0:i-4,y1:i+13},$s.push(this.sol)}die(){let t=this.g;t.fx.boom(this.p,1.4),t.sfxAt("boom",this.p,1,1),t.items.spill(this.p,30,1),this.fall=0,this.sol.off=!0,t.stat("tower",1)}update(t){if(this.tick(t),this.dead){this.fall<2?(this.fall+=t,this.o.rotation.z=this.fall*this.fall*.4,this.o.position.y=this.y0-this.fall*this.fall*2.4,Ht()<t*20&&this.g.fx.p("dark",this.p.x+(Ht()-.5)*6,this.y0+3,this.p.z+(Ht()-.5)*6,0,6,0,1.2)):this.o.visible=!1;return}this.p.distanceTo(this.g.player.p)<420&&this.gun.aim(t,2.9,260,this.ice<.7)}},Ou=class extends js{constructor(t){super(t,1500,24),this.big=1,this.name="boss",this.o=new Nn,this.o.rotation.order="YXZ",this.m=Se(zp(),Uc()),this.o.add(this.m);let e=Ht()*6.28;this.o.position.set(wt.x+Math.cos(e)*900,430,wt.z+Math.sin(e)*900),t.scene.add(this.o),this.yaw=e+Math.PI,this.t=0,this.parts=[[7,1,18],[-7,1,18],[7.5,1,2],[-7.5,1,2],[0,10.6,-21],[0,0,31]].map((n,i)=>{let r=this,a=new js(t,150+t.save.rank*5,5);return a.name="gun",a.at=Vn(...n),a.gun=new Qa(t,this.o,n,2),a.die=()=>{t.fx.boom(a.p,1.6),t.sfxAt("boom",a.p,1,1.1),a.gun.m.visible=!1,t.items.spill(a.p,60,1),r.parts.every(o=>o.dead)&&(r.shut=!1,t.say("bossOpen"),t.sfx("horn",1,.8),r.glow=1)},a}),this.shut=!0,this.kc=8}die(){let t=this.g;this.fall=0,t.items.spill(this.p,1500,3),t.stat("boss",1),t.bossDown(),t.sfx("boom",1,.6)}update(t){let e=this.g,n=e.player,i=this.o,r=i.position;if(this.t+=t,this.tick(t),this.dead){this.fall+=t,r.y-=t*(4+this.fall*7),i.rotation.x+=t*.05,i.rotation.z+=t*.03,Ht()<t*9&&(Le.set((Ht()-.5)*22,(Ht()-.3)*30,(Ht()-.5)*60).applyQuaternion(i.quaternion).add(r),e.fx.boom(Le,1.8),e.sfxAt("boom",Le,.8,.8+Ht()*.4)),this.p.copy(r),r.y<ie(r.x,r.z,r.y)-20&&(e.fx.boom(r,5),this.gone=!0,e.scene.remove(i));return}let a=this.t*.03,o=wt.x+Math.cos(a)*420,l=wt.z+Math.sin(a)*420;this.yaw+=Ae(Nc(Math.atan2(o-r.x,l-r.z)-this.yaw),-.12,.12)*t*2,r.x+=Math.sin(this.yaw)*14*t,r.z+=Math.cos(this.yaw)*14*t,r.y+=(470+Math.sin(this.t*.3)*12-r.y)*t*.3,i.rotation.set(0,this.yaw,Math.sin(this.t*.4)*.02),i.updateMatrixWorld(),this.p.set(0,8,0).applyMatrix4(i.matrixWorld);let c=this.p.distanceTo(n.p);for(let u of this.parts)u.p.copy(u.at).applyMatrix4(i.matrixWorld),u.tick(t),u.dead||u.gun.aim(t,2.5,440,c<460&&u.ice<.7,.9);this.kc-=t,c<420&&this.kc<0&&(this.kc=this.shut?17:11,e.foes.kites(this.p,this.shut?3:5)),this.shut||Ht()<t*30&&(Le.set((Ht()-.5)*14,(Ht()-.5)*8,(Ht()-.5)*50).applyQuaternion(i.quaternion).add(this.p),e.fx.p("flame",Le.x,Le.y,Le.z,0,7,0,1.7))}},Dc=class{constructor(t){this.g=t,this.l=[],this.b=[];let e=new In(.09,.13,3.4,5);e.rotateX(Math.PI/2),this.bm=new yi(e,cn({f:"gl_FragColor=vec4(air(vec3(3.2,1.5,.5),vW),1.);"}),80),this.bm.frustumCulled=!1,this.bm.count=0,t.scene.add(this.bm),this.sp=2,this.posts=qa.map(n=>this.post(n));for(let n=0;n<7;n++)this.wander(n<3?0:n<6?1:2,1)}post(t){let e=this.g,n={q:t,id:t.id,x:t.x,z:t.z,y:ie(t.x,t.z),tw:[],done:!!e.save.dragons.includes(t.id)};if(n.done)return n;for(let r=0;r<4;r++){let a=r*Math.PI/2+.6,o=t.x+Math.cos(a)*t.r*.72,l=t.z+Math.sin(a)*t.r*.72,c=new zu(e,n,o,ie(o,l),l);n.tw.push(c),this.l.push(c)}n.cage=Se(kp()),n.cage.position.set(t.x,n.y,t.z),e.scene.add(n.cage);let i=new os(e,1,t.x+130,n.y+80,t.z);return i.orb={x:t.x,z:t.z,R:130},i.oa=0,i.home=n,n.ship=i,this.l.push(i),n.egg=e.items.egg(t.id,Vn(t.x,n.y+2.2,t.z),n),n.egg.lock=!0,n}wander(t,e){let n=this.g,i=n.player?.p||Vn(wt.x,0,wt.z);for(let r=0;r<20;r++){let a=Ht()*6.28,o=450+Ht()*1450,l=Math.cos(a)*o,c=Math.sin(a)*o;if(Math.hypot(l-i.x,c-i.z)<(e?500:650))continue;let u=new os(n,t,l,ie(l,c)+100,c);return this.l.push(u),u}}kites(t,e){for(let n=0;n<e;n++)this.l.filter(i=>i instanceof Lc&&!i.dead).length<7&&this.l.push(new Lc(this.g,t))}boss(){let t=new Ou(this.g);this.l.push(t);for(let e of t.parts)this.l.push(Object.assign(e,{part:t,update(){}}));return this.bossM=t,t}shoot(t,e,n,i,r=1){this.b.length<80&&this.b.push({p:t.clone().addScaledVector(e,2),v:e.clone().multiplyScalar(n),d:i,t:0,s:r})}blast(t,e,n,i){for(let r of this.l)if(!r.dead){let a=r.p.distanceTo(t)-r.r;a<e&&r.hit(n*(1-Ot(a/e)*.5),i)}}update(t){let e=this.g,n=e.player;for(let c of this.l)c.update(t);if(this.l=this.l.filter(c=>!c.gone&&!(c.part&&c.part.gone)),this.sp-=t,this.sp<0){this.sp=9;let c=[0,0,0];for(let u of this.l)u instanceof os&&!u.orb&&!u.dead&&c[u.k]++;for(let u of this.l)u instanceof os&&!u.orb&&!u.bounty&&u.p.distanceTo(n.p)>2600&&(u.gone=!0,e.scene.remove(u.o));c[0]<4?this.wander(0):c[1]<4?this.wander(1):c[2]<1&&e.save.rank>1&&this.wander(2)}for(let c of this.posts)!c.done&&!c.open&&c.tw.every(u=>u.dead)&&(c.open=!0,c.egg.lock=!1,e.fx.burst("gold",Vn(c.x,c.y+4,c.z),40,20,1.4),c.cage.visible=!1,e.sfxAt("break",c.cage.position,1,.8),e.cageOpen(c));let i=0,r=new qt,a=new Xe,o=Vn(0,0,1),l=2.5*n.size;for(let c of this.b){c.t+=t,c.v.y-=t*4;let u=Le.copy(c.p);c.p.addScaledVector(c.v,t),ui.subVectors(c.p,u);let p=ui.length(),d=Ae(n.p.clone().sub(u).dot(ui)/(p*p),0,1),m=u.clone().addScaledVector(ui,d).distanceTo(n.p);if(m<l){c.t=99,n.hurt(c.d);continue}else m<l+7&&!c.near&&(c.near=1,e.sfx("swoosh",.35,1.5));c.p.y<ie(c.p.x,c.p.z,c.p.y+4)&&(c.t=99,e.fx.burst("dust",c.p,2,4,.5)),a.setFromUnitVectors(o,ui.copy(c.v).normalize()),r.compose(c.p,a,Vn(c.s,c.s,c.s*1.3)),this.bm.setMatrixAt(i++,r),Ht()<t*24&&e.fx.p("smoke",c.p.x,c.p.y,c.p.z,0,1,0,.22)}this.b=this.b.filter(c=>c.t<6),this.bm.count=i,this.bm.instanceMatrix.needsUpdate=!0}};var Ue=(s=0,t=0,e=0)=>new P(s,t,e),re=Math.random,ky=[["home",0,1.2,210],["meadow",.6,1.9,330],["karst",2.2,2.4,300],["rose",4,2.2,290],["ember",1,2.6,380],["sand",5,2.3,330],["frost",3,2.2,340],["sky",2.6,2.5,250],["storm",.2,2.5,300]],Fc=class{constructor(t){this.g=t;let e=t.scene,n=t.save,i=t.flora;t.hots=[],this.be=Xa.map((a,o)=>{let l=a.isle?Ei(Ln[0],a.x,a.z)-.3:fe(a.x,a.z);i.clear(a.x,a.z,15),$s.push({x:a.x,z:a.z,r:3.4,y0:l-3,y1:l+15});let c=Se(Hp());c.position.set(a.x,l,a.z),e.add(c);let u={id:a.id,x:a.x,z:a.z,y:l,lit:n.beacons.includes(a.id),m:c},p=new Qt(zr(),Or("#ff9a3a"));p.scale.set(3.4,240,3.4),p.position.set(a.x,l+134,a.z),p.renderOrder=11,p.visible=u.lit,e.add(p),u.l=p;let d={p:Ue(a.x,l+15,a.z),r:4,fn:()=>{u.lit||(u.lit=!0,u.l.visible=!0,n.beacons.push(a.id),t.fx.boom(d.p,1.6),t.sfx("win",1,1),t.items.spill(d.p,60,1),t.stat("beacon",1,u),t.region_lit(a.id),t.saveSoon())}};return t.hots.push(d),u.h=d,u});let r=Kp();this.ra=ky.map(([a,o,l,c],u)=>{let p=kn[jn[a]],d=11,f=[],m=Pn(100+u);for(let h=0;h<d;h++){let g=o+h/d*l*2.6,y=c*(.75+.4*Math.sin(g*1.7+u)),_=p.x+Math.cos(g)*y,b=p.z+Math.sin(g)*y,S=0;for(let M=0;M<8;M++)S=Math.max(S,ie(_+Math.cos(M*.785)*24,b+Math.sin(M*.785)*24,a=="sky"?700:240));f.push(Ue(_,Math.max(S,0)+24+m()*26,b))}for(let h=0;h<2;h++)for(let g=1;g<d-1;g++)f[g].y=Math.max(f[g].y,(f[g-1].y+f[g+1].y)/2);let v=0;for(let h=1;h<d;h++)v+=f[h].distanceTo(f[h-1]);return{i:u,id:a,pts:f,len:v,par:[v/66,v/53,v/40]}}),this.rm=[...Array(3)].map((a,o)=>{let l=Se(r,cn({vp:"attribute vec3 color;attribute float glow;",v0:"vC=vec4(color,glow);",u:{uK:{value:1}},fp:"uniform float uK;",f:"vec3 c=shade(vC.rgb,N,V,vW,1.,1.,30.,.6)+vC.rgb*vC.a*(1.2+uK*(1.+sin(uT*6.)))*mix(vec3(.5,.7,1.),vec3(1.4,.9,.4),uK);gl_FragColor=vec4(air(c,vW),1.);"}),0);return l.visible=!1,e.add(l),l}),this.sm=this.ra.map(a=>{let o=Se(r,Gi(),0);return o.position.copy(a.pts[0]),o.lookAt(a.pts[1]),e.add(o),o}),this.run=null,this.vi=Tu.map((a,o)=>{let l=fe(a.x,a.z),c=Pn(20+o),u={id:a.id,x:a.x,z:a.z,y:l,task:a.task,done:!!n.vill[a.id],n:0};i.clear(a.x,a.z,a.r*.98);let p=a.id=="greenmere"?11:9;for(let v=0;v<p;v++){let h=v/p*6.283+c()*.3,g=a.r*(.48+.34*(v%2)+c()*.08),y=a.x+Math.cos(h)*g,_=a.z+Math.sin(h)*g,b=Se(Wp(a.id,v%2));b.position.set(y,fe(y,_)-.2,_),b.rotation.y=Math.atan2(a.x-y,a.z-_),b.scale.setScalar(1.05+c()*.25),e.add(b),$s.push({x:y,z:_,r:4.4*b.scale.x,y0:l-6,y1:fe(y,_)+7*b.scale.x})}if(a.id=="greenmere"||a.id=="rosewood"){let v=Se(qp()),h=a.x+a.r*.9,g=a.z-a.r*.5;v.position.set(h,fe(h,g)-.4,g),v.scale.setScalar(1.3),e.add(v);let y=Se(Xp());y.position.set(h,v.position.y+13.6,g+4.6),y.scale.setScalar(1.3),e.add(y),u.sails=y,$s.push({x:h,z:g,r:5,y0:l-6,y1:fe(h,g)+18}),i.clear(h,g,9)}let d=new be;d.cone(.42,1.3,"#ffffff",{at:[0,.65,0],n:7}),d.ball(.24,"#e4b48c",{at:[0,1.42,0],d:1}),d.cone(.3,.35,"#caa860",{at:[0,1.68,0],n:7});let f=u.fk=new yi(d.geo(),Ka(),16);ai(f),f.frustumCulled=!1,u.f=[...Array(16)].map((v,h)=>{let g=c()*6.28,y=6+c()*a.r*.5;return{x:a.x+Math.cos(g)*y,z:a.z+Math.sin(g)*y,h:c()*6.28,t:c()*5,w:0}});let m=["#b5502f","#3f6b8a","#5f8a4a","#a8823a","#7a4a6a"].map(ue);if(u.f.forEach((v,h)=>f.setColorAt(h,m[h%5])),e.add(f),a.task=="herd"){let v=a.x+Math.cos(2.3)*a.r*1.45,h=a.z+Math.sin(2.3)*a.r*1.45;u.px=v,u.pz=h,u.need=4;let g=Se(Zp());if(g.position.set(v,fe(v,h),h),e.add(g),i.clear(v,h,15),u.st=[],!u.done)for(let y=0,_=0;y<60&&_<4;y++){let b=c()*6.28,S=130+c()*220,M=v+Math.cos(b)*S,x=h+Math.sin(b)*S;if(fe(M,x)<4)continue;let w=t.items.sheep(M,x,{stray:u});w&&(u.st.push(w),_++)}}else{u.need=6,u.lamps=[];for(let v=0;v<6;v++){let h=v*1.047+.3,g=a.x+Math.cos(h)*a.r*1.08,y=a.z+Math.sin(h)*a.r*1.08,_=fe(g,y),b=Se(Yp());b.position.set(g,_-.2,y),e.add(b),i.clear(g,y,4);let S={p:Ue(g,_+7.3,y),r:2.6,t:0,fn:()=>{if(u.done||S.t>0)return;S.t=75,t.sfxAt("ignite",S.p,1,1),t.fx.burst("gold",S.p,10,9);let M=u.lamps.filter(x=>x.t>0).length;t.say("lamps",{n:M,m:6}),M==6&&this.vdone(u)}};u.done&&(S.t=1e9),u.lamps.push(S),t.hots.push(S)}}return u});for(let a of qa)if(i.clear(a.x,a.z,a.r*.95),!n.dragons.includes(a.id))for(let o=0;o<4;o++){let l=o*1.57+1.3;t.items.barrel(a.x+Math.cos(l)*a.r*1,a.z+Math.sin(l)*a.r*1)}i.clear(wt.x,wt.z,wt.r),this.th=[[dn.x,dn.z,60,860],[-560,120,30,430],[-900,-420,30,520],[520,-330,30,430],[760,600,30,330],[-620,1500,30,300],[-1550,650,34,420],[300,1330,34,320],[980,-980,34,480],[-1260,-1190,40,700,1]].map(a=>({x:a[0],z:a[1],r:a[2],y:a[3],in:a[4]})),this.bf=[...Array(7)].map((a,o)=>({a:re()*6,r:160+re()*500,cx:(re()-.5)*2600,cz:(re()-.5)*2600,y:50+re()*90,s:(re()<.5?-1:1)*(.02+re()*.02),b:[...Array(12)].map((l,c)=>[(c%2?1:-1)*Math.ceil(c/2)*3.4+(re()-.5)*2,re()*3,-Math.ceil(c/2)*3.6+(re()-.5)*2,re()*9])})),this.bm=new yi(Qp(),cn({two:1,v0:"transformed.y+=abs(position.x)*sin(uT*9.+instanceMatrix[3].x*.7+instanceMatrix[3].y)*.7;",f:"vec3 c=shade(vec3(.78,.78,.82),N,V,vW,1.,1.,20.,0.);gl_FragColor=vec4(air(c,vW),1.);"}),84),this.bm.frustumCulled=!1,e.add(this.bm),this.lev=t.lev=new Bu(t),this.q=0,this.tr=[Ue(26,322,330),Ue(80,268,440),Ue(160,196,520),Ue(236,128,470)],this.aur=null,this.daily()}vdone(t){let e=this.g;t.done=!0,e.save.vill[t.id]=1,t.cheer=14,e.peace=6,e.items.spill(Ue(t.x,t.y+14,t.z),220,2),e.sfx("win",1,1),e.say("thanks",{v:e.tr("v_"+t.id)});for(let n=0;n<9;n++)setTimeout(()=>{let i=Ue(t.x+(re()-.5)*70,t.y+35+re()*30,t.z+(re()-.5)*70),r=["gold","spore","frost","volt","flame"][n%5];e.fx.burst(r,i,26,26,1),e.sfxAt("crack",i,.7,1.2)},n*420);e.stat("village",1,t),e.saveSoon()}daily(){let t=this.g,e=new Date,n=e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate();if(this.dk=n,t.save.daily==n||!t.save.stats.ship)return;let i=Pn(n),r=i()*6.28,a=700+i()*900,o=Math.cos(r)*a,l=Math.sin(r)*a,c=new os(t,2,o,ie(o,l)+150,l);c.bounty=1,c.hp=c.max=420,c.m.material.fragmentShader=c.m.material.fragmentShader.replace("vec3 c=shade(vC.rgb,","vec3 c=shade(mix(vC.rgb,vec3(1.,.72,.2)*(.4+dot(vC.rgb,vec3(.6))),.7),"),t.foes.l.push(c),this.bty=c}start(t){let e=this.g;this.run={r:t,i:1,t:0},e.sfx("horn",.7,1.2),e.say("race",{n:e.tr("r_"+t.id)})}update(t){let e=this.g,n=e.player,i=n.p,r=n.size,a=e.save,o=e.fx;for(let m of this.be){let v=Math.hypot(m.x-i.x,m.z-i.z);m.m.visible=v<2200,m.lit&&(m.l.material.uniforms.uA.value=.18+Ot((v-300)/900)*.5,v<700&&re()<t*(v<250?26:9)&&o.p("flame",m.x+(re()-.5)*2.6,m.y+14.6,m.z+(re()-.5)*2.6,0,7,0,1.15))}let l=this.run;for(let m=0;m<this.sm.length;m++){let v=this.sm[m],h=this.ra[m];v.visible=!l&&!n.dead&&e.quest>1&&v.position.distanceTo(i)<1500,v.visible&&(v.rotateZ(t*.5),v.position.distanceTo(i)<8+r*2&&n.mode=="fly"&&this.start(h))}if(l){l.t+=t;let m=l.r,v=m.pts;for(let g=0;g<3;g++){let y=this.rm[g],_=v[l.i+g];if(y.visible=!!_,_){y.position.copy(_);let b=v[Math.max(0,l.i+g-1)],S=v[Math.min(v.length-1,l.i+g+1)];y.lookAt(_.clone().add(S.clone().sub(b))),y.material.uniforms.uK.value=g?0:1,y.scale.setScalar(1.15)}}let h=v[l.i];if(h.distanceTo(i)<11.5+r*2){if(o.burst("gold",h,16,20,1.2),n.stam=Math.min(1,n.stam+.3),e.sfx("ring",.8,1+l.i*.05),l.i++,l.i>=v.length){let g=l.t,y=g<m.par[0]?3:g<m.par[1]?2:g<m.par[2]?1:0,_=a.races[m.id]||0,b=y>_?[0,40,90,180][y]-[0,40,90,180][_]:15;y>_&&(a.races[m.id]=y),a.best[m.id]=Math.min(a.best[m.id]||999,g),e.items.spill(h,b,1),e.raceEnd(m,g,y),e.stat("race",1),this.run=null,this.rm.forEach(S=>S.visible=!1),e.saveSoon()}}else(h.distanceTo(i)>520||n.mode!="fly"&&l.t>6||l.t>m.par[2]*2)&&(this.run=null,this.rm.forEach(g=>g.visible=!1),e.say("raceOff"))}let c=new qt,u=new Xe,p=new an,d=Ue(1,1,1);for(let m of this.vi){let v=Math.hypot(m.x-i.x,m.z-i.z);if(m.sails&&(m.sails.rotation.z+=t*.5),m.fk.visible=v<520,m.fk.visible&&(m.cheer=(m.cheer||0)-t,m.f.forEach((h,g)=>{h.t-=t,h.t<0&&(h.t=2+re()*4,h.w=re()<.6,h.h+=(re()-.5)*2,Math.hypot(h.x-m.x,h.z-m.z)>34&&(h.h=Math.atan2(m.x-h.x,m.z-h.z)));let y=m.cheer>0||m.done&&v<70,_=!m.done&&v<60&&i.y-m.y<30;y&&(h.h=Math.atan2(i.x-h.x,i.z-h.z)),h.w&&!y&&(h.x+=Math.sin(h.h)*t*(_?5:1.4),h.z+=Math.cos(h.h)*t*(_?5:1.4));let b=fe(h.x,h.z)+Math.abs(Math.sin(e.time*(y?8:6)+g))*(y?.9:h.w?.12:0);p.set(0,h.h,0),c.compose(Ue(h.x,b,h.z),u.setFromEuler(p),d),m.fk.setMatrixAt(g,c)}),m.fk.instanceMatrix.needsUpdate=!0),m.lamps)for(let h of m.lamps)h.t>0&&(h.t-=t,v<500&&re()<t*9&&o.p("flame",h.p.x,h.p.y-.3,h.p.z,0,3,0,.42));if(m.st&&!m.done)for(let h of m.st)!h.pen&&!h.held&&!h.v.lengthSq()&&Math.hypot(h.p.x-m.px,h.p.z-m.pz)<12.5&&(h.pen=!0,m.n++,o.burst("gold",h.p,12,9),e.sfx("ring",.8,1+m.n*.1),e.say("herd",{n:m.n,m:m.need}),m.n>=m.need&&this.vdone(m));v<130&&!m.done&&!m.told&&e.quest>3&&(m.told=1,e.say(m.task=="herd"?"askHerd":"askLamps",{v:e.tr("v_"+m.id)},5))}e.lift=0;for(let m of this.th){let v=Math.hypot(m.x-i.x,m.z-i.z),h=m.in?0:Math.max(0,fe(m.x,m.z));if(v<m.r&&i.y<m.y&&i.y>h-5&&(e.lift=26*(1-Bn(m.y-60,m.y,i.y))*(1-Bn(m.r*.6,m.r,v)*.6)),v<520&&re()<t*38){let g=re()*6.28,y=Math.sqrt(re())*m.r,_=h+re()*Math.min(m.y-h,260);o.p("wind",m.x+Math.cos(g)*y,Math.max(_,i.y-90),m.z+Math.sin(g)*y,-Math.sin(g)*7,34,Math.cos(g)*7,1.6,1)}}let f=0;for(let m of this.bf){m.a+=m.s*t*(m.sc>0?3:1.4),m.sc=(m.sc||0)-t;let v=m.cx+Math.cos(m.a)*m.r,h=m.cz+Math.sin(m.a)*m.r,g=Math.atan2(-Math.sin(m.a)*m.s,Math.cos(m.a)*m.s),y=Math.hypot(v-i.x,h-i.z);if(y>2e3){let S=re()*6.28;m.cx=i.x+Math.cos(S)*900,m.cz=i.z+Math.sin(S)*900}let _=Math.max(ie(v,h,220),0)+m.y;m.yy=m.yy==null?_:m.yy+(_-m.yy)*Math.min(1,t*.6),y<50&&Math.abs(m.yy-i.y)<40&&(m.sc=5),p.set(0,g,0),u.setFromEuler(p);let b=1+Math.max(0,m.sc)*.7;for(let S of m.b){let M=Ue(S[0]*b,S[1]*b+Math.sin(e.time+S[3])*.8,S[2]*b).applyQuaternion(u);c.compose(Ue(v+M.x,m.yy+M.y,h+M.z),u,d),this.bm.setMatrixAt(f++,c)}}this.bm.instanceMatrix.needsUpdate=!0,this.lev.update(t),this.amb(t),this.story(t),this.bty?.dead&&!this.bty.pd&&(this.bty.pd=1,a.daily=this.dk,e.items.spill(this.bty.p,300,2),e.say("bountyOk",null,5),e.stat("bounty",1),e.saveSoon())}amb(t){let e=this.g,n=e.player.p,i=e.region,r=e.fx,a=e.view.cam.position,o=e.player.v,l=(c,u,p,d=1,f=2)=>{let m=t*u*(he.trees>.8?1:.5);for(let v=0;v<m;v++)re()<m-v&&r.p(c,a.x+o.x*.6+(re()-.5)*70,a.y+(re()-.3)*36,a.z+o.z*.6+(re()-.5)*70,f+(re()-.5)*4,p,(re()-.5)*4,d)};if(i==jn.frost&&l("ash",26,-3,1.4,5),i==jn.ember&&(l("ash",16,-1,1.2),l("ember",7,3,.7)),i==jn.rose&&l("petal",14,-1.4,.9,4),i==jn.storm&&(l("rain",90,-60,2,-9),this.lt=(this.lt||4)-t,this.lt<0)){this.lt=3+re()*7;let c=re()*6.28,u=180+re()*500,p=n.x+Math.cos(c)*u,d=n.z+Math.sin(c)*u,f=Ue(p,Math.max(0,fe(p,d)),d);r.bolt(Ue(p+(re()-.5)*90,560,d+(re()-.5)*90),f,[7,7,14],2.2,.28),$t.uFlash.value=.8*(1-u/900),e.sfx("thunder",.4+.5*(1-u/700),.8+re()*.3)}$t.uFlash.value*=Math.exp(-t*7),$t.uNight.value>.6&&(i<2||i==5||i==6||i==7)&&e.player.alt<70&&l("fly",12,.4,1,0)}goal(){let t=this.g,e=t.save,n=t.player,i=t.quest,r=(o,l)=>{let c=null,u=1e9;for(let p of o){if(!l(p))continue;let d=Math.hypot(p.x-n.p.x,p.z-n.p.z);d<u&&(u=d,c=p)}return c},a=Ue(wt.x,wt.y+10,wt.z);if(i==0)return{t:"q_fly"};if(i==1)return{t:"q_rings",p:this.tr[this.q]};if(i==2)return{t:"q_beacon",p:this.be[0].h.p};if(t.items.held?.t=="egg")return{t:"q_home",p:a};if(t.items.held?.t=="relic")return{t:"q_relic",p:a};if(t.hatching)return{t:"q_hatch"};if(i==3){if(e.gold<90){let o=r(t.items.rib,p=>p.t<=0&&p.b.some(d=>!d[3])),l=r(t.items.ch,p=>p.m),c=l&&(!o||Math.hypot(l.x-n.p.x,l.z-n.p.z)<Math.hypot(o.x-n.p.x,o.z-n.p.z)*1.2)?l:o,u=c?.b?c.b.find(p=>!p[3]):null;return{t:"q_gold",v:{n:Math.floor(e.gold),m:90},p:c&&(u?Ue(u[0],u[1],u[2]):Ue(c.x,c.y+3,c.z))}}return{t:"q_bank",p:a}}if(i==4)return{t:"q_ship",p:t.foes.l.filter(l=>l instanceof os&&!l.orb&&!l.dead).sort((l,c)=>l.k-c.k||l.p.distanceTo(n.p)-c.p.distanceTo(n.p))[0]?.p};if(i==5){let o=t.items.l.find(c=>c.t=="egg"&&!c.gone&&!c.lock&&c.id!="aurum");if(o)return{t:"q_egg2",p:o.p};let l=r(t.foes.posts,c=>!c.done);if(l){let c=l.tw.filter(p=>!p.dead),u=Math.hypot(l.x-n.p.x,l.z-n.p.z);return{t:u<260?"q_tow":"q_egg",v:{r:t.tr("n_"+{rime:"frost",bramble:"karst",tempest:"storm",obsidian:"ember"}[l.id]),n:c.length},p:u<260&&c[0]?c[0].p:Ue(l.x,l.y+14,l.z)}}}if(i==6){let o=t.foes.bossM;return!o||o.dead?null:{t:o?.shut?"q_boss":"q_boss2",v:{n:o?.parts.filter(l=>!l.dead).length},p:o?.p}}if(i==7){if(e.rank<10){let l=r(t.items.ch,c=>c.m);return{t:"q_rank",v:{n:e.rank,m:10},p:e.gold>400?a:l&&Ue(l.x,l.y+3,l.z)}}return{t:"q_gold_egg",p:t.items.l.find(l=>l.t=="egg"&&!l.gone)?.p}}return null}story(t){let e=this.g,n=e.save,i=e.player,r=e.quest,a=()=>{e.quest++,n.quest=e.quest,e.sfx("quest",.7,1),e.saveSoon()};if(r==0&&i.mode=="fly"&&i.alt>9&&a(),r==1){let o=this.tr[this.q];this.rm[0].visible=!0;let l=this.rm[0];l.position.copy(o),l.lookAt(this.tr[this.q+1]||this.be[0].h.p),l.scale.setScalar(1.3),l.material.uniforms.uK.value=1,o.distanceTo(i.p)<15+i.size*3||Math.hypot(o.x-i.p.x,o.z-i.p.z)<20&&i.p.z>o.z?(e.fx.burst("gold",o,16,20,1.2),e.sfx("ring",.8,1+this.q*.1),++this.q>=this.tr.length&&(l.visible=!1,a())):i.p.distanceTo(o)>900&&(l.visible=!1,a())}if(r==2&&this.be[0].lit&&a(),r==3&&n.bank>0&&a(),r==4&&n.stats.ship&&a(),r==5&&n.dragons.filter(o=>o!="aurum").length>=5&&a(),r==6&&!e.foes.bossM&&!e.hatching&&!i.dead&&(this.bw=(this.bw||0)+t,this.bw>6&&(e.foes.boss(),e.sfx("horn",1,.6),e.say("bossIn",null,6))),r==6&&n.stats.boss&&a(),r==7){if(n.rank>=10&&!this.aur&&!n.dragons.includes("aurum")){let o=Ln[5],l=Ei(o,o.x,o.z),c=Se(Vp());c.position.set(o.x,l-.5,o.z),e.scene.add(c),this.aur=e.items.egg("aurum",Ue(o.x,l+2.6,o.z)),e.say("aurum",null,6)}n.dragons.includes("aurum")&&a()}}},Bu=class{constructor(t){this.g=t,this.N=64,this.S=16,this.L=6.4,this.t=re()*6;let e=this.N,n=this.S,i=this.pos=new Float32Array((e*n+e*3+24)*3),r=new Float32Array(i.length),a=new Float32Array(i.length/3),o=[],l=ue("#1f5f7a"),c=ue("#9fd8cf"),u=ue("#5f8f45"),p=new Xt;for(let y=0;y<e;y++)for(let _=0;_<n;_++){let b=_/n*Math.PI*2,S=Math.sin(b);p.copy(l).lerp(c,Bn(.1,-.8,S)),S>.5&&p.lerp(u,.75*Ot(.5+Be(y*.3,_*.8,3)*1.4));let M=y*n+_;if(r.set([p.r,p.g,p.b],M*3),_%8==0&&y%3==0&&(a[M]=1.2),y<e-1){let x=y*n+(_+1)%n;o.push(M,M+n,x,x,M+n,x+n)}}let d=e*n;for(let y=0;y<e;y++){for(let _=0;_<3;_++)r.set(_==1?[.5,.72,.5]:[.05,.2,.26],(d+y*3+_)*3);y<e-1&&y>2&&o.push(d+y*3,d+y*3+1,d+y*3+3)}let f=this.W0=d+e*3;for(let y=0;y<24;y++)r.set(y%3==2?[.5,.85,.82]:[.1,.36,.46],(f+y)*3);for(let y=0;y<8;y++)o.push(f+y*3,f+y*3+1,f+y*3+2);let m=this.ge=new ye;m.setAttribute("position",new Pe(i,3).setUsage(bi)),m.setAttribute("normal",new Pe(new Float32Array(i.length),3)),m.setAttribute("color",new Pe(r,3)),m.setAttribute("glow",new Pe(a,1));{let y=new Float32Array(i.length/3*2);for(let _=0;_<e;_++)for(let b=0;b<n;b++)y[(_*n+b)*2]=_,y[(_*n+b)*2+1]=b<=n/2?b:n-b;for(let _=e*n;_<y.length/2;_++)y[_*2]=-9;m.setAttribute("uv",new Pe(y,2))}m.setIndex(o),this.m=Se(m,cn({two:1,vp:"attribute vec3 color;attribute float glow;",v0:"vC=vec4(color,glow);vUv=uv;",f:"vec3 a=vC.rgb;float d=length(uCam-vW);if(vUv.x>=0.){float r=floor(vUv.x*3.);vec2 q=vec2(fract(vUv.x*3.),fract(vUv.y*2.2+.5*mod(r,2.))-.5);float s=1.-smoothstep(.25,.62,length(vec2(max(q.x-.45,0.)*1.2,q.y*1.1)))-(1.-q.x)*.3;float n=texture(uDet,vUv*vec2(.06,.11)).r,m=texture(uDet,vUv*vec2(.03,.05)+.4).r;a*=.62+.75*mix(.5,s,smoothstep(420.,60.,d))+.5*(n-.5);a=mix(a,a.bgr*vec3(.5,1.1,1.2),smoothstep(.5,.62,m)*.6);}float sh=shadowNear(vW,N)*cloudS(vW.xz);vec3 c=shade(a,N,V,vW,sh,1.,30.,.35)+pow(1.-max(dot(N,V),0.),3.)*uAT*.25;c+=vec3(.3,1.1,1.)*vC.a*smoothstep(.5,1.,vC.a)*uNight*1.6;gl_FragColor=vec4(air(c,vW),1.);"})),this.m.frustumCulled=!1,t.scene.add(this.m),this.sp=[...Array(e)].map(()=>Ue()),this.rad=y=>{let _=y/(e-1);return 13*Math.pow(Math.sin(Math.PI*Math.min(1,.16+_*.92)),.62)*(1-_*.35)*(y==0?.55:y==1?.8:1)};let v=new be,h="#1f5f7a",g="#9fd8cf";v.ball(9,[g,h],{s:[1,.78,1.5],at:[0,0,6],d:3}),v.ball(6,[g,h],{s:[.95,.6,1.5],at:[0,-1.2,17],d:3});for(let y of[-1,1])v.ball(1.5,"#fff2b0",{at:[y*6.9,2.4,11],glow:1.6,d:1}),v.tube([[y*4,5,4],[y*7,9,-3],[y*8,11,-13]],1,["#cfe8dc","#ffffff"],{n:7}),v.tube([[y*3.5,-2,24],[y*8,-5,20],[y*9,-8,6],[y*7,-7,-8]],.35,g,{n:5});for(let y=0;y<6;y++)v.cone(.8,3.4,"#cfe8dc",{at:[0,6.6-y*.1,8-y*3.6],r:[-.5,0,0],n:5});this.h=Se(v.geo()),t.scene.add(this.h),Za.push((y,_,b)=>{if(!this.on)return null;let S=null,M=1e9;for(let E=2;E<e-6;E++){let I=this.sp[E],F=(I.x-y)**2+(I.z-_)**2;F<M&&(M=F,S=E)}let x=this.rad(S);if(M>x*x*.8)return null;let w=this.sp[S],R=w.y+Math.sqrt(Math.max(0,x*x-M))*.96;return b>R-7?R:null})}path(t,e){let n=t;return e.set(Math.cos(n)*(1260+230*Math.sin(3*n+1)),545+80*Math.sin(2*n+1)+26*Math.sin(5*n),-60+Math.sin(n)*(1240+240*Math.cos(2*n)))}back(t,e){let n=Math.round(t*(this.N-1));return e.copy(this.sp[n]),e.y+=this.rad(n)*.94,e}update(t){let e=this.g,n=e.player,i=15/1300;this.t+=t*i;let r=this.path(this.t,Ue());if(this.on=r.distanceTo(n.p)<2600,this.m.visible=this.h.visible=this.on,!this.on)return;let a=this.N,o=this.S,l=this.pos,c=this.ge.attributes.normal.array,u=this.sp,p=this.L/1300,d=this.old=this.old||Ue(),f=(y,_)=>{this.path(this.t-y*p,_);let b=Ot(y/20),S=Math.sin(y*.24-e.time*.55)*7*b,M=this.t-y*p;return _.x+=Math.cos(M)*S,_.z+=Math.sin(M)*S,_.y+=Math.sin(y*.19-e.time*.4)*6*b,_};for(let y=0;y<a;y++)f(y,u[y]);let m=Ue(),v=Ue(),h=Ue(),g=Ue(0,1,0);for(let y=0;y<a;y++){m.subVectors(u[Math.max(0,y-1)],u[Math.min(a-1,y+1)]).normalize(),v.crossVectors(g,m).normalize(),h.crossVectors(m,v);let _=this.rad(y);for(let x=0;x<o;x++){let w=x/o*Math.PI*2,R=Math.cos(w),E=Math.sin(w)*.92,I=(y*o+x)*3;for(let F=0;F<3;F++){let D=v.getComponent(F)*R+h.getComponent(F)*E;l[I+F]=u[y].getComponent(F)+D*_,c[I+F]=D}}let b=(a*o+y*3)*3,S=_*(.16+.13*(y%2));for(let x=0;x<3;x++)l[b+x]=u[y].getComponent(x)+h.getComponent(x)*_*.8,l[b+3+x]=u[y].getComponent(x)+h.getComponent(x)*(_+S)-m.getComponent(x)*7,l[b+6+x]=l[b+x],c[b+x]=c[b+3+x]=c[b+6+x]=v.getComponent(x);let M=[7,8,24,25].indexOf(y);if(M==0||M==2)for(let x of[0,1]){let w=(this.W0+(M+x)*6)*3,R=x?-1:1,E=Math.sin(e.time*.9+M)*.35,I=M?26:44;for(let F=0;F<2;F++){let D=w+F*9,U=(B,k,N,q)=>{for(let V=0;V<3;V++)l[D+B*3+V]=u[y].getComponent(V)+v.getComponent(V)*k*R+h.getComponent(V)*N+m.getComponent(V)*q,c[D+B*3+V]=h.getComponent(V)};F?(U(0,_*.8,0,7),U(1,I*.6,I*E*.5,-8),U(2,I,I*E,-20)):(U(0,_*.8,0,9),U(1,_*.8,0,-9),U(2,I*.6,I*E*.5,-6))}}}if(this.ge.attributes.position.needsUpdate=this.ge.attributes.normal.needsUpdate=!0,m.subVectors(u[0],u[1]).normalize(),this.h.position.copy(u[0]),this.h.lookAt(u[0].clone().add(m)),this.vel=m.clone().multiplyScalar(15),n.mode=="ground"&&!n.swim)for(let y=2;y<a-6;y++){let _=u[y];if((_.x-n.p.x)**2+(_.z-n.p.z)**2<140&&Math.abs(_.y+this.rad(y)-n.p.y)<9){let b=this.lc,S=_;b&&b.i==y&&(n.p.x+=S.x-b.x,n.p.y+=S.y-b.y,n.p.z+=S.z-b.z);let M=2,x=1e9;for(let w=2;w<a-6;w++){let R=u[w].distanceToSquared(n.p);R<x&&(x=R,M=w)}this.lc={i:M,x:u[M].x,y:u[M].y,z:u[M].z},this.rode||(this.rode=1,e.say("ride",null,5),e.stat("ride",1));return}}this.lc=null}};var bs=(s=0,t=0,e=0)=>new P(s,t,e),pn=Math.random,zc=class{constructor(t){this.g=t,this.t=0,this.k=0,this.pr=[],this.m=bs(),this.dir=bs()}aim(t,e){let n=this.g,i=n.player,r=n.view.cam;i.d.mouth(this.m);let a=bs();r.getWorldDirection(a);let l=r.position.clone().addScaledVector(a,t*1.4+i.cd).sub(this.m).normalize(),c=null,u=e;for(let f of n.foes.l){if(f.dead||f.shut)continue;let m=f.p.clone().sub(this.m),v=m.length();if(v-f.r>t)continue;let h=Math.acos(Ae(m.dot(l)/v,-1,1))-Math.atan(f.r/v)*.6;h<u&&(u=h,c=f)}this.tg=c,c&&(l=c.p.clone().addScaledVector((c.o?.parent,bs()),0).sub(this.m).normalize());let p=i.f.clone(),d=l.angleTo(p);return d>1.25&&i.mode=="fly"&&l.lerp(p,1-1.25/d).normalize(),this.dir.copy(l),c}cone(t,e,n){let i=this.g,r=this.m,a=this.dir,o=(l,c,u)=>{let p=bs().subVectors(l,r),d=p.length();if(d-c>t)return;Math.acos(Ae(p.dot(a)/Math.max(d,.01),-1,1))<e+Math.atan(c/Math.max(d,1))&&u(d)};for(let l of i.foes.l)l.dead||o(l.p,l.r,()=>n(l));for(let l of i.hots)o(l.p,l.r,()=>l.fn(this.kind));for(let l of i.items.l)!l.gone&&!l.held&&(l.t=="sheep"||l.t=="barrel")&&o(l.p,2,()=>{l.t=="barrel"&&this.kind!="rime"?i.items.bang(l):l.t=="sheep"&&!l.black&&this.kind!="rime"&&this.kind!="bramble"&&(l.black=1,l.o.material=l.o.material.clone(),l.o.material.uniforms={...l.o.material.uniforms},l.o.visible=!0,i.singe(l))})}update(t,e){let n=this.g,i=n.player,r=n.fx,a=this.kind=n.save.kind;if(i.dead&&(e=!1),e&&!this.hot&&i.fuel>0?(i.fuel-=t/i.fmax,i.fuel<=0&&(this.hot=!0)):(e=!1,i.fuel=Math.min(1,i.fuel+t/(i.fmax*1.05)),i.fuel>.35&&(this.hot=!1)),i.d.s.breath=e?1:0,n.loop("fire",e&&(a=="ember"||a=="aurum"||a=="obsidian")?1:0),n.loop("cold",e&&(a=="rime"||a=="bramble")?1:0),e&&!this.was&&n.sfx("roar",.45,1.5/Math.sqrt(i.size)),this.was=e,this.k+=((e?1:0)-this.k)*(1-Math.exp(-t*12)),e){let o=i.k.range*Math.sqrt(i.size),l=this.aim(o,a=="bramble"?.4:.2),c=this.m,u=this.dir;this.t-=t;let p=i.size;if(a=="ember"||a=="rime"||a=="aurum"){let d={ember:"flame",rime:"frost",aurum:"beam"}[a],f=t*95;for(let m=0;m<f;m++)if(m<Math.floor(f)||pn()<f%1){let v=o*1.55,h=.115,g=pn();r.p(d,c.x+u.x*g*3+i.v.x*t*g,c.y+u.y*g*3+i.v.y*t*g,c.z+u.z*g*3+i.v.z*t*g,u.x*v+i.v.x+(pn()-.5)*v*h,u.y*v+i.v.y+(pn()-.5)*v*h,u.z*v+i.v.z+(pn()-.5)*v*h,p*(.55+pn()*.6),1.05)}if(pn()<t*30&&r.p(a=="rime"?"flake":a=="aurum"?"gold":"ember",c.x,c.y,c.z,u.x*70+i.v.x+(pn()-.5)*20,u.y*70+i.v.y+(pn()-.5)*20,u.z*70+i.v.z+(pn()-.5)*20,1.3),this.t<0){this.t=.09;let m=(a=="ember"?52:a=="rime"?40:62)*.09*i.pow;this.cone(o,.12,h=>{h.hit(m,a),a=="aurum"&&pn()<.25&&n.items.spill(h.p,4,1)});let v=$a(c,u,o,4);v&&n.scorch(v.p,7*p,a,v.w)}}if(a=="tempest"&&this.t<0){this.t=.15;let d=[];if(this.cone(o,.24,f=>d.push(f)),d=d.sort((f,m)=>f.p.distanceTo(c)-m.p.distanceTo(c)).slice(0,3),n.sfx("zap",.5,.9+pn()*.4),d.length){let f=c;for(let m of d)r.bolt(f,m.p,void 0,.5*p),r.burst("volt",m.p,3,10,1.4),m.hit(9.5*i.pow,a),f=m.p}else{let f=$a(c,u,o,4),m=f?f.p:c.clone().addScaledVector(u,o*(.6+pn()*.4));r.bolt(c,m,void 0,.45*p),r.burst("volt",m,2,6),f&&n.scorch(f.p,6*p,a,f.w)}}if(a=="bramble"&&this.t<0){this.t=.14;let d=u.clone().add(bs((pn()-.5)*.3,(pn()-.2)*.3,(pn()-.5)*.3)).normalize().multiplyScalar(85);this.pr.push({k:"seed",p:c.clone(),v:d.add(i.v.clone().multiplyScalar(.6)),t:0,g:l,d:10*i.pow}),n.sfx("swoosh",.25,1.8)}a=="obsidian"&&this.t<0&&(this.t=.42,this.pr.push({k:"bomb",p:c.clone(),v:u.clone().multiplyScalar(110).add(i.v).add(bs(0,5,0)),t:0,g:l,d:36*i.pow}),n.sfx("heavy",.6,.6),i.shake=Math.max(i.shake,.25))}for(let o of this.pr){if(o.t+=t,o.g&&!o.g.dead){let u=o.g.p.clone().sub(o.p).normalize().multiplyScalar(o.v.length());o.v.lerp(u,1-Math.exp(-t*(o.k=="seed"?5:2.4)))}o.k=="bomb"&&(o.v.y-=t*14),o.p.addScaledVector(o.v,t),o.k=="seed"?(r.p("spore",o.p.x,o.p.y,o.p.z,o.v.x*.2,o.v.y*.2,o.v.z*.2,.75,.5),pn()<.4&&r.p("leaf",o.p.x,o.p.y,o.p.z,o.v.x*.3,3,o.v.z*.3,.8)):(r.p("lava",o.p.x,o.p.y,o.p.z,o.v.x*.3,o.v.y*.3,o.v.z*.3,1.4,.7),pn()<.5&&r.p("dark",o.p.x,o.p.y,o.p.z,0,2,0,.6));let l=null;for(let u of n.foes.l)if(!u.dead&&u.p.distanceTo(o.p)<u.r+1.5){l=u;break}for(let u of n.hots)u.p.distanceTo(o.p)<u.r+3&&(u.fn(o.k=="seed"?"bramble":"obsidian"),l=l||{});let c=o.p.y<ie(o.p.x,o.p.z,o.p.y+4);(l||c||o.t>3)&&(o.t=99,o.k=="seed"?(l?.hit&&(l.hit(o.d,"bramble"),i.hp=Math.min(i.max,i.hp+.7),r.burst("heal",i.p,1,4)),r.burst("spore",o.p,4,7,.8),r.burst("leaf",o.p,4,8)):o.t==99&&(l||c)&&(r.boom(o.p,.9),n.sfxAt("boom",o.p,.6,1.3),n.foes.blast(o.p,11,o.d,"obsidian"),n.scorch(o.p,11,"obsidian")))}this.pr=this.pr.filter(o=>o.t<4)}};var ku={en:{play:"Take wing",cont:"Continue",resume:"Resume",restart:"Start over",sure:"Erase everything?",settings:"Settings",sound:"Sound",music:"Music",sens:"Steering speed",inv:"Invert up/down",gfx:"Graphics",auto:"Auto",low:"Low",mid:"Medium",high:"High",map:"Map",lead:"Fly. Steal. Hoard.",n_home:"Hearthspire",n_meadow:"Greenmere Vale",n_frost:"Frostfang",n_ember:"Mount Cinder",n_sand:"Sunscar Canyons",n_rose:"Rosewood Hills",n_karst:"The Drowned Pillars",n_sky:"Skyreach",n_storm:"Tempest Coast",n_isle:"The Outer Isles",v_greenmere:"Greenmere",v_rosewood:"Rosewood",v_dunes:"Dunehaven",v_hollowfrost:"Hollowfrost",r_home:"Spire Dash",r_meadow:"Meadow Run",r_frost:"Ice Fang Slalom",r_ember:"Ring of Cinders",r_sand:"Canyon Thread",r_rose:"Blossom Glide",r_karst:"Pillar Weave",r_sky:"Island Hop",r_storm:"Storm Chase",q_fly:"Take off",q_rings:"Fly through the rings",q_beacon:"Breathe on the beacon to light it",q_gold:"Gather gold: {n} / {m}",q_bank:"Land at your nest to bank the gold",q_ship:"Burn down a trapper airship",q_egg:"A stolen dragon egg is held at {r}",q_tow:"Destroy the {n} watchtowers",q_egg2:"Pick up the egg",q_home:"Carry the egg to your nest",q_relic:"Carry the treasure to your nest",q_hatch:"Something is hatching...",q_boss:"The Iron Maw is here. Break its {n} guns",q_boss2:"Its heart is open. Burn it!",q_rank:"Grow your hoard: rank {n} / {m}",q_gold_egg:"A golden egg waits on the highest isles",k_fly:"Take off",k_steer:"Steer",k_fwd:"Flap faster",k_boost:"Boost",k_fire:"Breathe",k_grab:"Grab / throw",k_land:"Slow down, land",k_roll:"Roll to dodge",k_sw:"Change dragon",k_map:"Map",k_roar:"Roar",mouse:"Mouse",click:"Click",near:"near ground",bank:"+{n} gold in the hoard",rankup:"Your dragon grows",pick:"Choose a gift",u_wing:"Great Wings",u_flame:"Deep Breath",u_hide:"Iron Hide",d_wing:"Fly faster, tire later, pull gold from further",d_flame:"Hotter breath that lasts longer",d_hide:"More health",got:"joined your nest",d_ember:"Ember, the fire dragon",d_rime:"Rime, the frost dragon",d_bramble:"Bramble, the forest dragon",d_tempest:"Tempest, the storm dragon",d_obsidian:"Obsidian, the lava dragon",d_aurum:"Aurum, the golden dragon",e_rime:"Freezes ships and the sea itself",e_bramble:"Seeking seeds that heal you",e_tempest:"The fastest. Lightning leaps between foes",e_obsidian:"Slow and mighty. Throws lava",e_aurum:"Turns enemies into gold",usekey:"Press {k} to ride",usetap:"Tap its gem to ride",lamps:"Lanterns lit: {n} / {m}",herd:"Sheep home: {n} / {m}",askHerd:"{v}: four sheep are lost. Carry them to the pen!",askLamps:"{v}: light all six lanterns before they burn out!",thanks:"{v} will never forget this",race:"{n}",raceOff:"Race lost",m3:"Gold medal",m2:"Silver medal",m1:"Bronze medal",m0:"Finished",cage:"The cage is open. Take the egg!",bossIn:"The Iron Maw has come for your hoard",bossOpen:"Its guns are gone. Burn the heart!",bossOk:"The sky is yours",aurum:"A golden light on the highest isles...",bounty:"A golden galleon crosses the sky today",bountyOk:"Daily treasure taken! A new galleon comes tomorrow",ride:"You are riding the Elder Serpent",edge:"The winds turn you back",down:"You fell. Half your gold lies where you dropped",bag:"Your lost gold",lit:"{r} appears on your map",travel:"Click a lit beacon to travel there",travelT:"Tap a lit beacon to travel there",sheep:"Oops",found:"Discovered",chests:"Chests",relics:"Treasures",beacons:"Beacons",races:"Medals",dragons:"Dragons",rank:"Hoard rank",tilt:"Turn your phone sideways for a wider view"},tr:{play:"Kanatlan",cont:"Devam et",resume:"Devam et",restart:"Ba\u015Ftan ba\u015Fla",sure:"Her \u015Fey silinsin mi?",settings:"Ayarlar",sound:"Ses",music:"M\xFCzik",sens:"D\xF6n\xFC\u015F h\u0131z\u0131",inv:"Yukar\u0131/a\u015Fa\u011F\u0131 ters",gfx:"G\xF6r\xFCnt\xFC",auto:"Otomatik",low:"D\xFC\u015F\xFCk",mid:"Orta",high:"Y\xFCksek",map:"Harita",lead:"U\xE7. Kap. Y\u0131\u011F.",n_home:"Ocak Zirvesi",n_meadow:"Ye\u015Filg\xF6l Vadisi",n_frost:"Ayazdi\u015F",n_ember:"Kor Da\u011F\u0131",n_sand:"G\xFCne\u015Fyaras\u0131 Kanyonlar\u0131",n_rose:"G\xFCla\u011Fac\u0131 Tepeleri",n_karst:"Bat\u0131k S\xFCtunlar",n_sky:"G\xF6ks\u0131n\u0131r",n_storm:"F\u0131rt\u0131na K\u0131y\u0131s\u0131",n_isle:"D\u0131\u015F Adalar",v_greenmere:"Ye\u015Filg\xF6l",v_rosewood:"G\xFCla\u011Fac\u0131",v_dunes:"Kumliman",v_hollowfrost:"Ayazk\xF6y",r_home:"Zirve Ko\u015Fusu",r_meadow:"\xC7ay\u0131r Turu",r_frost:"Buz Di\u015Fi Slalomu",r_ember:"Kor Halkas\u0131",r_sand:"Kanyon \u0130pli\u011Fi",r_rose:"\xC7i\xE7ek S\xFCz\xFCl\xFC\u015F\xFC",r_karst:"S\xFCtun \xD6rg\xFCs\xFC",r_sky:"Ada Atlay\u0131\u015F\u0131",r_storm:"F\u0131rt\u0131na Kovalamacas\u0131",q_fly:"Havalan",q_rings:"Halkalar\u0131n i\xE7inden ge\xE7",q_beacon:"Feneri nefesinle yak",q_gold:"Alt\u0131n topla: {n} / {m}",q_bank:"Alt\u0131n\u0131 b\u0131rakmak i\xE7in yuvana kon",q_ship:"Avc\u0131lar\u0131n bir hava gemisini yak",q_egg:"\xC7al\u0131nm\u0131\u015F bir ejderha yumurtas\u0131 burada: {r}",q_tow:"{n} g\xF6zc\xFC kulesini y\u0131k",q_egg2:"Yumurtay\u0131 kap",q_home:"Yumurtay\u0131 yuvana ta\u015F\u0131",q_relic:"Hazineyi yuvana ta\u015F\u0131",q_hatch:"Bir \u015Fey yumurtadan \xE7\u0131k\u0131yor...",q_boss:"Demir \xC7ene geldi. {n} topunu par\xE7ala",q_boss2:"Kalbi a\xE7\u0131ld\u0131. Yak onu!",q_rank:"Alt\u0131n y\u0131\u011F\u0131n\u0131n\u0131 b\xFCy\xFCt: seviye {n} / {m}",q_gold_egg:"En y\xFCksek adalarda alt\u0131n bir yumurta bekliyor",k_fly:"Havalan",k_steer:"Y\xF6n ver",k_fwd:"H\u0131zl\u0131 \xE7\u0131rp",k_boost:"At\u0131l",k_fire:"Nefes",k_grab:"Kap / f\u0131rlat",k_land:"Yava\u015Fla, kon",k_roll:"Takla at\u0131p ka\xE7",k_sw:"Ejderha de\u011Fi\u015Ftir",k_map:"Harita",k_roar:"K\xFCkre",mouse:"Fare",click:"T\u0131k",near:"yere yak\u0131nken",bank:"Y\u0131\u011F\u0131na +{n} alt\u0131n",rankup:"Ejderhan b\xFCy\xFCyor",pick:"Bir arma\u011Fan se\xE7",u_wing:"Ulu Kanatlar",u_flame:"Derin Nefes",u_hide:"Demir Pul",d_wing:"Daha h\u0131zl\u0131 u\xE7, ge\xE7 yorul, alt\u0131n\u0131 uzaktan \xE7ek",d_flame:"Daha yak\u0131c\u0131 ve uzun nefes",d_hide:"Daha \xE7ok can",got:"yuvana kat\u0131ld\u0131",d_ember:"Kor, ate\u015F ejderhas\u0131",d_rime:"Ayaz, buz ejderhas\u0131",d_bramble:"Diken, orman ejderhas\u0131",d_tempest:"Bora, f\u0131rt\u0131na ejderhas\u0131",d_obsidian:"Obsidyen, lav ejderhas\u0131",d_aurum:"Altun, alt\u0131n ejderha",e_rime:"Gemileri ve denizi dondurur",e_bramble:"Hedefi bulan, seni iyile\u015Ftiren tohumlar",e_tempest:"En h\u0131zl\u0131s\u0131. Y\u0131ld\u0131r\u0131m\u0131 d\xFC\u015Fmandan d\xFC\u015Fmana atlar",e_obsidian:"A\u011F\u0131r ve g\xFC\xE7l\xFC. Lav f\u0131rlat\u0131r",e_aurum:"D\xFC\u015Fman\u0131 alt\u0131na \xE7evirir",usekey:"Binmek i\xE7in {k} tu\u015Funa bas",usetap:"Binmek i\xE7in ta\u015F\u0131na dokun",lamps:"Yanan fener: {n} / {m}",herd:"Eve d\xF6nen koyun: {n} / {m}",askHerd:"{v}: d\xF6rt koyun kay\u0131p. Onlar\u0131 a\u011F\u0131la ta\u015F\u0131!",askLamps:"{v}: s\xF6nmeden alt\u0131 feneri de yak!",thanks:"{v} bunu asla unutmayacak",race:"{n}",raceOff:"Yar\u0131\u015F ka\xE7t\u0131",m3:"Alt\u0131n madalya",m2:"G\xFCm\xFC\u015F madalya",m1:"Bronz madalya",m0:"Bitirdin",cage:"Kafes a\xE7\u0131ld\u0131. Yumurtay\u0131 al!",bossIn:"Demir \xC7ene alt\u0131nlar\u0131n i\xE7in geldi",bossOpen:"Toplar\u0131 gitti. Kalbini yak!",bossOk:"G\xF6ky\xFCz\xFC art\u0131k senin",aurum:"En y\xFCksek adalarda alt\u0131n bir \u0131\u015F\u0131k...",bounty:"Bug\xFCn g\xF6kten alt\u0131n bir kalyon ge\xE7iyor",bountyOk:"G\xFCn\xFCn hazinesi senin! Yar\u0131n yeni bir kalyon gelecek",ride:"Ya\u015Fl\u0131 Y\u0131lan\u2019\u0131n s\u0131rt\u0131ndas\u0131n",edge:"R\xFCzg\xE2r seni geri \xE7eviriyor",down:"D\xFC\u015Ft\xFCn. Alt\u0131n\u0131n\u0131n yar\u0131s\u0131 d\xFC\u015Ft\xFC\u011F\xFCn yerde",bag:"Kaybetti\u011Fin alt\u0131n",lit:"{r} haritanda belirdi",travel:"Gitmek i\xE7in yanan bir fenere t\u0131kla",travelT:"Gitmek i\xE7in yanan bir fenere dokun",sheep:"Ups",found:"Ke\u015Ffedildi",chests:"Sand\u0131k",relics:"Hazine",beacons:"Fener",races:"Madalya",dragons:"Ejderha",rank:"Y\u0131\u011F\u0131n seviyesi",tilt:"Daha geni\u015F g\xF6r\xFC\u015F i\xE7in telefonu yan \xE7evir"}},to="en";function Vy(s){to=ku[s]?s:"en",document.documentElement.lang=to}Vy(new URLSearchParams(location.search).get("lang")||(navigator.language||"en").slice(0,2));var Bt=(s,t)=>{let e=ku[to][s]??ku.en[s]??s;if(t)for(let n in t)e=e.replace("{"+n+"}",t[n]);return e};var Ie=s=>document.querySelector(s),Ri=(s,t="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${t}>${s}</svg>`,Qe={map:Ri('<path d="M9 4 3 6.5v13L9 17l6 3 6-2.500v-13L15 7z M9 4v13 M15 7v13"/>'),full:Ri('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),pause:Ri('<path d="M8 5v14M16 5v14"/>'),fire:Ri('<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 1.500-2 .500-6 2-9.500z" fill="currentColor"/>'),boost:Ri('<path d="M4 17l6-5-6-5M12 17l6-5-6-5"/>'),up:Ri('<path d="M12 20V6M6 11l6-6 6 6"/>'),down:Ri('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),claw:Ri('<path d="M7 4c-2 5-1 9 3 14M12 3c-1 6 0 10 1 16M17 4c1 5 0 10-1 14"/>'),nest:'<svg viewBox="0 0 24 24"><path d="M12 2l9 10-9 10L3 12z" fill="#ffd166" stroke="#4a2a08" stroke-width="2"/><path d="M7.500 12.500l3 3 6-7" fill="none" stroke="#4a2a08" stroke-width="2.400"/></svg>',beacon:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 11a6 6 0 0 1-12 0c0-4 4-5 6-11z" fill="#ff8a2a" stroke="#4a1a08" stroke-width="2"/></svg>',beacon0:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 11a6 6 0 0 1-12 0c0-4 4-5 6-11z" fill="#8a8172" stroke="#3a2a18" stroke-width="2"/></svg>',egg:'<svg viewBox="0 0 24 24"><path d="M12 3c4 0 7 6 7 10.500a7 7 0 0 1-14 0C5 9 8 3 12 3z" fill="VAR" stroke="#20140a" stroke-width="2"/></svg>',vill:'<svg viewBox="0 0 24 24"><path d="M3 12l9-8 9 8M6 10v10h12V10" fill="VAR" stroke="#3a2410" stroke-width="2"/></svg>',relic:'<svg viewBox="0 0 24 24"><path d="M4 8l4 4 4-7 4 7 4-4-2 11H6z" fill="#ffd166" stroke="#4a2a08" stroke-width="2"/></svg>',race:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.500" fill="none" stroke="#4a2a08" stroke-width="5.500"/><circle cx="12" cy="12" r="7.500" fill="none" stroke="VAR" stroke-width="3"/></svg>',me:'<svg viewBox="0 0 24 24"><path d="M12 2l7 19-7-4.500L5 21z" fill="#fff" stroke="#a3201a" stroke-width="2"/></svg>',wing:Ri('<path d="M3 17C4 9 10 4 21 4c-1 4-3 5-5 5 1 2-1 4-4 4 0 3-3 4-5 3-1 1-3 2-4 1z" fill="currentColor"/>'),flame:Ri('<path d="M12 2c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 1-4 2-5 0 2 1 3 2 3 2-2 1-7 3-11z" fill="currentColor"/>'),hide:Ri('<path d="M12 2l8 3v6c0 6-4 9-8 11-4-2-8-5-8-11V5z" fill="currentColor"/>')};for(let s in Qe)Qe[s]=Qe[s].replace(/\.(\d)00/g,".$1");var Gy=["#c9bfa8","#c98a5a","#d8dde4","#ffd166"],Oc=class{constructor(t){this.g=t,Ie("#bm").innerHTML=Qe.map,Ie("#bf").innerHTML=Qe.full,Ie("#bp").innerHTML=Qe.pause,Ie("#tf").innerHTML=Qe.fire,Ie("#tb").innerHTML=Qe.boost,Ie("#tu").innerHTML=Qe.up,Ie("#td").innerHTML=Qe.down,Ie("#tg").innerHTML=Qe.claw;for(let[i,r]of[["#bm","map"],["#bf","full"],["#bp","settings"]])Ie(i).setAttribute("aria-label",Bt(r));let e=Ie("#cmp");this.cp=[];let n=(i,r)=>{let a=document.createElement("i");return a.innerHTML=i,r&&(a.className=r),e.append(a),a};[["N",0,-1],["E",1,0],["S",0,1],["W",-1,0]].forEach(([i,r,a])=>this.cp.push({e:n(to=="tr"?{N:"K",E:"D",S:"G",W:"B"}[i]:i),x:r*1e6,z:a*1e6})),this.cn=n(Qe.nest,"m"),this.cg=n('<b style="display:inline-block;width:.6em;height:.6em;background:#ffd166;transform:rotate(45deg)"></b>',"m"),this.bars=["hp","fu","sm"].map(i=>({e:Ie("#"+i),i:Ie("#"+i+" i"),v:-1,t:0})),this.eh=[],this.gold(),this.gems()}show(t){Ie("#hud").classList.toggle("off",!t)}gold(){let t=this.g.save,e=Ie("#gold"),n=Math.floor(t.gold);n!==this.gv&&(n>this.gv&&!e.classList.contains("p")&&(e.classList.add("p"),setTimeout(()=>e.classList.remove("p"),260)),this.gv=n,e.querySelector("span").textContent=n)}gems(){let t=this.g,e=t.save,n=Ie("#gems");n.innerHTML="",!(e.dragons.length<2)&&(Ks.forEach((i,r)=>{if(!e.dragons.includes(i))return;let a=document.createElement("button");a.className="gm"+(e.kind==i?" on":""),a.style.background=`linear-gradient(135deg,${Zs[i][1]},${Zs[i][0]})`,a.style.color=Zs[i][6],a.innerHTML=`<span style="color:#fff">${r+1}</span>`,a.setAttribute("aria-label",Bt("d_"+i));let o=l=>{l.preventDefault(),l.stopPropagation(),t.ride(i)};a.addEventListener("touchstart",o,{passive:!1}),a.addEventListener("mousedown",o),n.append(a)}),document.documentElement.style.setProperty("--k",Zs[e.kind][6]))}say(t,e=3.2){let n=Ie("#say");n.textContent=t,n.classList.remove("off"),clearTimeout(this.st),this.st=setTimeout(()=>n.classList.add("off"),e*1e3)}title(t,e="",n,i=3.4){let r=Ie("#ttl");r.classList.toggle("g",!!n),r.children[0].textContent=t,r.children[1].textContent=e,r.classList.remove("off"),clearTimeout(this.tt),this.tt=setTimeout(()=>r.classList.add("off"),i*1e3)}keys(t){let e=JSON.stringify(t);e!=this.kk&&(this.kk=e,Ie("#keys").innerHTML=(t||[]).map(([n,i])=>`<span>${[].concat(n).map(r=>`<kbd>${r}</kbd>`).join("")}${i}</span>`).join(""),Ie("#keys").classList.toggle("off",!t))}update(t){let e=this.g,n=e.player,i=e.view.cam,r=innerWidth,a=innerHeight,o=(S,M,x)=>{let w=this.bars[S];Math.abs(M-w.v)>.004&&(w.v=M,w.i.style.transform=`scaleX(${M})`,w.t=2.5),w.t-=t,w.e.style.opacity=x&&w.t<0?0:1};o(0,Ot(n.hp/n.max),n.hp>=n.max-.5),o(1,Ot(n.fuel),n.fuel>=.995),o(2,Ot(n.stam),n.stam>=.995),this.bars[2].e.style.filter=n.tired?"brightness(.6)":"";let l=e.inp.yaw,c=Ie("#cmp").clientWidth||this.cw||400;this.cw=c;let u=(S,M,x)=>{let w=Math.atan2(M-n.p.x,x-n.p.z)-l;w=-Math.atan2(Math.sin(w),Math.cos(w));let R=Math.abs(w)<1.25;S.style.opacity=R?"":0,R&&(S.style.transform=`translateX(${c/2+w/1.25*c/2}px)`)};for(let S of this.cp)u(S.e,S.x,S.z);u(this.cn,wt.x,wt.z);let p=e.acts.goal(),d=Ie("#obj");if(p){let S=Bt(p.t,p.v);S!=this.ot&&(this.ot=S,d.querySelector("span").textContent=S),d.classList.remove("off")}else d.classList.add("off");let f=Ie("#mk");if(p?.p){u(this.cg,p.p.x,p.p.z);let S=p.p.clone().project(i),M=p.p.distanceTo(n.p),x=S.z>1,w=S.x*(x?-1:1),R=S.y*(x?-1:1);if(x||Math.abs(w)>.9||Math.abs(R)>.8){let E=Math.max(Math.abs(w)/.9,Math.abs(R)/.78,x?.001:0);x&&E<1?(w*=1/E,R*=1/E):(w/=E,R/=E)}f.style.transform=`translate(${(w*.5+.5)*r}px,${(-R*.5+.5)*a}px)`,f.querySelector("span").textContent=M>1e3?(M/1e3).toFixed(1)+" km":Math.round(M/5)*5+" m",f.style.opacity=M<30?0:.95}else f.style.opacity=0,this.cg.style.opacity=0;let m=0,v=new P;for(let S of e.foes.l){if(S.dead||S.show<=0||S.shut||S.big)continue;v.copy(S.p),v.y+=S.r*1.1;let M=v.distanceTo(i.position);if(v.project(i),v.z>1||Math.abs(v.x)>1)continue;let x=this.eh[m];x||(x=document.createElement("div"),x.className="eh",x.innerHTML="<i></i>",Ie("#hud").append(x),this.eh.push(x)),x.style.display="",x.style.transform=`translate(${(v.x*.5+.5)*r}px,${(-v.y*.5+.5)*a}px) scale(${Ae(160/M,.5,1.4)})`,x.firstChild.style.transform=`scaleX(${S.hp/S.max})`,m++}for(let S=m;S<this.eh.length;S++)this.eh[S].style.display="none";let h=e.foes.bossM,g=Ie("#boss"),y=h&&!h.dead;if(g.classList.toggle("off",!y),y){let S=h.shut?h.parts.reduce((M,x)=>M+Math.max(0,x.dead?0:x.hp/x.max),0)/h.parts.length*.5+.5:h.hp/h.max*.5;g.querySelector("i").style.transform=`scaleX(${S})`}let _=e.acts.run,b=Ie("#tm");b.classList.toggle("off",!_),_&&(b.textContent=`${_.t.toFixed(1)}  \xB7  ${_.i}/${_.r.pts.length}`),Ie("#x").style.opacity=n.mode=="fly"&&!e.paused?"":0}paper(){if(this.pc)return this.pc;let t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),i=n.createImageData(t,t),r=i.data,a=[[125,150,75],[132,165,80],[226,234,240],[86,70,64],[224,178,108],[226,160,172],[84,140,78],[130,175,95],[108,112,128]];for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=o*2*Ve+l*2,u=ci[c],p=ci[c+Math.min(2,Ve-1-l*2)],d=ci[Math.min(Ve*Ve-1,c+Ve*2)],f=(o*t+l)*4,m,v,h;if(u<0){let g=Ot(-u/30);m=150-70*g,v=186-52*g,h=190-30*g}else{let g=((o>>1)*256+(l>>1))*9;m=v=h=0;for(let _=0;_<9;_++)m+=a[_][0]*Ws[g+_],v+=a[_][1]*Ws[g+_],h+=a[_][2]*Ws[g+_];let y=Ae(1+(u-p)*.022+(u-d)*.022,.55,1.4);m*=y,v*=y,h*=y}r[f]=m,r[f+1]=v,r[f+2]=h,r[f+3]=255}return n.putImageData(i,0,0),this.pc=e}map(){let t=this.g,e=t.save,n=t.player,i=Ie("#map"),r=t.inp.touch;i.innerHTML='<div id="mw"><div id="cv"><canvas width="1024" height="1024"></canvas></div><div id="ms"><h2>Hoardwing</h2></div></div>';let a=i.querySelector("canvas"),o=a.getContext("2d");o.drawImage(this.paper(),0,0,1024,1024);let l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d");c.fillStyle="#d9c08c",c.fillRect(0,0,256,256),c.globalCompositeOperation="destination-out";let u=(M,x,w)=>{let R=(M+ke)/Ti*256,E=(x+ke)/Ti*256,I=w/Ti*256,F=c.createRadialGradient(R,E,I*.55,R,E,I);F.addColorStop(0,"#000"),F.addColorStop(1,"#0000"),c.fillStyle=F,c.beginPath(),c.arc(R,E,I,0,7),c.fill()};u(wt.x,wt.z,520);for(let M of e.beacons){let x=kn[jn[M]];u(x.x,x.z,x.r*1.35)}u(n.p.x,n.p.z,260),o.globalAlpha=.62,o.drawImage(l,0,0,1024,1024),o.globalAlpha=1,o.strokeStyle="#5a3f2255";let p=i.querySelector("#cv"),d=M=>(M+ke)/Ti*100+"%",f=(M,x,w,R,E)=>{let I=document.createElement("button");return I.className="mi",I.style.left=d(x),I.style.top=d(w),I.innerHTML=M,R?I.onclick=R:I.disabled=!0,E&&I.setAttribute("aria-label",E),p.append(I),I},m=(M,x,w)=>{let R=document.createElement("div");R.className="ml",R.style.left=d(x),R.style.top=d(w),R.textContent=M,p.append(R)};for(let M of kn)M.id!="home"&&(e.seen.includes(M.id)||e.beacons.includes(M.id))&&m(Bt("n_"+M.id),M.x,M.z+M.r*.36);let v=M=>e.beacons.includes(M),h={rime:"frost",bramble:"karst",tempest:"storm",obsidian:"ember"};for(let M of t.foes.posts)M.done||f(Qe.egg.replace("VAR",Zs[M.id][1]),M.x,M.z);for(let M of t.acts.vi)(v({greenmere:"meadow",rosewood:"rose",dunes:"sand",hollowfrost:"frost"}[M.id])||M.done)&&f(Qe.vill.replace("VAR",M.done?"#ffd166":"#fff4dc"),M.x,M.z);t.acts.ra.forEach(M=>{(v(M.id)||e.races[M.id])&&f(Qe.race.replace("VAR",Gy[e.races[M.id]||0]),M.pts[0].x,M.pts[0].z)});for(let M of t.items.l)if(M.t=="relic"&&!M.gone&&!M.lev){let x=kn.reduce((w,R)=>{let E=Math.hypot(R.x-M.p.x,R.z-M.p.z)/R.r;return E<w[0]?[E,R.id]:w},[9]);v(x[1])&&f(Qe.relic,M.p.x,M.p.z)}t.acts.bty&&!t.acts.bty.dead&&(f(Qe.relic,t.acts.bty.p.x,t.acts.bty.p.z).style.filter="drop-shadow(0 0 6px #fff)");let g=(M,x,w)=>()=>{t.travel(M,x,w)};for(let M of t.acts.be)f(M.lit?Qe.beacon:Qe.beacon0,M.x,M.z,M.lit?g(M.x,M.y+34,M.z+30):null,Bt("n_"+M.id));f(Qe.nest,wt.x,wt.z,g(wt.x,wt.y+30,wt.z+90),Bt("n_home"));let y=f(Qe.me,n.p.x,n.p.z);y.style.transform+=` rotate(${Math.PI-n.yaw}rad)`;let _=i.querySelector("#ms"),b=(M,x)=>{let w=document.createElement("div");w.innerHTML="<span></span><b></b>",w.children[0].textContent=Bt(M),w.children[1].textContent=x,_.append(w)};if(b("rank",e.rank+" / 12"),b("dragons",e.dragons.length+" / 6"),b("beacons",e.beacons.length+" / "+Xa.length),b("relics",e.relics.length+" / 8"),b("chests",e.chests.length+" / "+t.items.ch.length),b("races",Object.values(e.races).filter(M=>M).length+" / 9"),e.beacons.length){let M=document.createElement("div");M.style.cssText="max-width:15em;opacity:.8;margin-top:1em",M.textContent=Bt(r?"travelT":"travel"),_.append(M)}let S=document.createElement("button");S.className="bt s",S.textContent=Bt("resume"),S.style.marginTop="1em",S.onclick=()=>t.unpause(),_.append(S),i.onclick=M=>{M.target==i&&t.unpause()},i.classList.remove("off")}pause(){let t=this.g,e=t.save,n=e.opt,i=Ie("#pp");i.innerHTML='<div id="p1"></div><div id="p2"></div>';let r=i.firstChild,a=document.createElement("h2");a.textContent=Bt("settings"),r.append(a);let o=(d,f)=>{let m=document.createElement("label");m.className="rw";let v=document.createElement("span");v.textContent=Bt(d),m.append(v,f),r.append(m)},l=(d,f,m)=>{let v=document.createElement("input");return v.type="range",v.min=0,v.max=100,v.value=n[d]/f*100,v.oninput=()=>{n[d]=v.value/100*f,m()},v};o("sound",l("vs",1,()=>t.opts())),o("music",l("vm",1,()=>t.opts())),o("sens",l("sens",2,()=>t.opts()));let c=(d,f,m)=>{let v=document.createElement("div");return v.className="sg",d.forEach(([h,g])=>{let y=document.createElement("button");y.textContent=g,y.className=h==f()?"on":"",y.onclick=_=>{_.preventDefault(),m(h),[...v.children].forEach((b,S)=>b.className=d[S][0]==f()?"on":"")},v.append(y)}),v};o("gfx",c([["auto",Bt("auto")],["low",Bt("low")],["mid",Bt("mid")],["high",Bt("high")]],()=>n.q,d=>{n.q=d,t.quality(d)})),o("inv",c([[!1,"\u2014"],[!0,"\u2713"]],()=>n.inv,d=>{n.inv=d,t.opts()}));let u=document.createElement("button");u.className="bt",u.style.marginTop=".6em",u.textContent=Bt("resume"),u.onclick=()=>t.unpause();let p=document.createElement("button");if(p.className="lk",p.style.marginLeft="1.6em",p.textContent=Bt("restart"),p.onclick=()=>{p.dataset.s?t.wipe():(p.dataset.s=1,p.textContent=Bt("sure"))},r.append(u,p),!t.inp.touch){let d=document.createElement("div");d.id="kl";for(let[f,m]of[[["W"],"k_fwd"],[[Bt("mouse"),"A","D"],"k_steer"],[["Space"],"k_fly"],[["Shift"],"k_boost"],[[Bt("click"),"F"],"k_fire"],[["E"],"k_grab"],[["S","C"],"k_land"],[["Q"],"k_roll"],[["1","6"],"k_sw"],[["R"],"k_roar"],[["M"],"k_map"]])d.insertAdjacentHTML("beforeend",`<div>${f.map(v=>`<kbd>${v}</kbd>`).join("")}</div><span>${Bt(m)}</span>`);i.lastChild.append(d)}Ie("#pause").classList.remove("off")}pick(t){let e=this.g.save,n=Ie("#pick");n.innerHTML='<div><h2></h2><p style="margin-bottom:1.4em"></p><div id="pk"></div></div>',n.querySelector("h2").textContent=Bt("rankup"),n.querySelector("p").textContent=Bt("pick");let i=n.querySelector("#pk");for(let r of["wing","flame","hide"]){if(e.up[r]>=5)continue;let a=document.createElement("button");a.className="cd",a.innerHTML=`${Qe[r]}<b>${Bt("u_"+r)}</b><span>${Bt("d_"+r)}</span><em>${[0,1,2,3,4].map(o=>`<i class="${o<=e.up[r]?"on":""}"></i>`).join("")}</em>`,a.onclick=()=>{e.up[r]++,n.classList.add("off"),t()},i.append(a)}n.classList.remove("off")}};var Bc={flap:3,roar:2,boom:2,coin:3,hit:2,thud:2,step:2,swoosh:3,heavy:1},Hy=["thunder","ring","quest","win","horn","chest","splash","grab","crack","break","shot","zap","ignite","rumble","baa","swap"],Wy={flap:.5,roar:.75,boom:.85,coin:.32,hit:.6,thud:.6,step:.35,swoosh:.45,heavy:.55,thunder:.9,ring:.55,quest:.5,win:.75,horn:.8,chest:.7,splash:.6,grab:.5,crack:.5,break:.6,shot:.4,zap:.4,ignite:.55,rumble:.8,baa:.5,swap:.5},kc=class{constructor(t){this.g=t,this.b={},this.L={},this.vs=1,this.vm=.8,this.last={}}start(){if(this.c)return this.c.resume?.();let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;this.m=e.createDynamicsCompressor(),this.m.threshold.value=-14,this.m.ratio.value=5,this.m.connect(e.destination),this.s=e.createGain(),this.s.connect(this.m),this.mu=e.createGain(),this.mu.connect(this.m),this.vol();let n=[];for(let r in Bc)for(let a=0;a<Bc[r];a++)n.push(r+a);n.push(...Hy);let i=async r=>{try{let o=await(await fetch("sfx/"+r+".m4a")).arrayBuffer();return await new Promise((l,c)=>e.decodeAudioData(o,l,c))}catch{return null}};n.forEach(r=>i(r).then(a=>{a&&(this.b[r]=a)}));for(let r of["wind","fire","cold"])i("l_"+r).then(a=>{if(!a)return;let o=e.createBufferSource(),l=e.createGain(),c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=9e3,o.buffer=a,o.loop=!0,o.loopStart=.06,o.loopEnd=a.duration-.06,l.gain.value=0,o.connect(c),c.connect(l),l.connect(this.s),o.start(),this.L[r]={g:l,s:o,f:c,v:0}});Promise.all(["m_calm","m_soar","m_war"].map(i)).then(r=>{if(r.some(o=>!o))return;let a=e.currentTime+.1;this.st=r.map((o,l)=>{let c=e.createBufferSource(),u=e.createGain();return c.buffer=o,c.loop=!0,c.loopStart=.2,c.loopEnd=80.2,u.gain.value=0,c.connect(u),u.connect(this.mu),c.start(a,.2),{g:u,v:0}})})}vol(){this.s&&(this.s.gain.value=this.vs*this.vs,this.mu.gain.value=this.vm*this.vm*.75)}play(t,e=1,n=1,i=0){let r=this.c;if(!r||r.state!="running"||this.off)return;let a=r.currentTime;if(this.last[t]&&a-this.last[t]<.03)return;this.last[t]=a;let o=this.b[Bc[t]?t+(Math.random()*Bc[t]|0):t];if(!o)return;let l=r.createBufferSource(),c=r.createGain();if(l.buffer=o,l.playbackRate.value=n*(.96+Math.random()*.08),c.gain.value=e*(Wy[t]??.6),l.connect(c),i&&r.createStereoPanner){let u=r.createStereoPanner();u.pan.value=i,c.connect(u),u.connect(this.s)}else c.connect(this.s);l.start()}loop(t,e,n,i){let r=this.L[t];r&&(r.t=e,n&&(r.s.playbackRate.value=n),i&&(r.f.frequency.value=i))}update(t,e){for(let n in this.L){let i=this.L[n];i.v+=((this.off?0:i.t||0)-i.v)*(1-Math.exp(-t*(n=="wind"?4:14))),i.g.gain.value=i.v}this.st&&this.st.forEach((n,i)=>{n.v+=((this.off?0:e[i])-n.v)*(1-Math.exp(-t*(i==2?1.6:.7))),n.g.gain.value=n.v})}};var mn=s=>document.querySelector(s),Ss=(s=0,t=0,e=0)=>new P(s,t,e),hn=Math.random,eo="hoardwing1",Vu=new URLSearchParams(location.search),qy={low:{bloom:1,shafts:0,ms:0,sh:1024,scale:.7,trees:.5,grass:0,clouds:.5,tile:16,dpr:1,cap:1280},mid:{bloom:1,shafts:0,ms:2,sh:1024,scale:.9,trees:.75,grass:.6,clouds:1,tile:32,dpr:1.25,cap:1760},high:{bloom:1,shafts:1,ms:4,sh:2048,scale:1,trees:1,grass:1,clouds:1,tile:32,dpr:1.4,cap:2304}},Vc=matchMedia("(pointer:coarse)").matches&&!matchMedia("(pointer:fine)").matches,Xy=()=>({v:1,gold:0,bank:0,rank:0,up:{wing:0,flame:0,hide:0},kind:"ember",dragons:["ember"],beacons:[],relics:[],chests:[],races:{},best:{},vill:{},stats:{},seen:["home"],quest:0,daily:0,bag:null,t:.33}),Gu=class{constructor(){this.time=0,this.state="load",this.fires=[],this.ticks=[],this.peace=0,this.region=0,this.rt=0;let t=null;try{t=JSON.parse(localStorage.getItem(eo))}catch{}this.save=Object.assign(Xy(),t||{}),this.had=!!t&&t.quest>0;let e={};try{e=JSON.parse(localStorage.getItem(eo+"o"))||{}}catch{}this.save.opt={vs:.9,vm:.75,sens:1,inv:!1,q:"auto",...e},this.quest=this.save.quest,this.auto=Vu.get("q")||(Vc?"low":"high"),this.apply(this.save.opt.q=="auto"?this.auto:this.save.opt.q)}apply(t){this.qn=t,Object.assign(he,qy[t]),this.view&&this.resize(),this.land?.grid(he.tile)}quality(t){this.apply(t=="auto"?this.auto:t),this.fps=null,this.opts()}opts(){let t=this.save.opt;this.audio.vs=t.vs,this.audio.vm=t.vm,this.audio.vol(),this.inp.sens=.4+t.sens*.6,this.inp.inv=t.inv;try{localStorage.setItem(eo+"o",JSON.stringify(t))}catch{}}saveSoon(){this.sd=1.2}write(){if(this.noSave)return;let{opt:t,...e}=this.save;e.quest=this.quest,e.t=this.sky.t;try{localStorage.setItem(eo,JSON.stringify(e))}catch{}}wipe(){this.noSave=!0;try{localStorage.removeItem(eo)}catch{}location.reload()}async boot(){let t=p=>mn("#load i").style.transform=`scaleX(${p})`,e=()=>new Promise(p=>setTimeout(p,0)),n=this.view=new fc(mn("#c"));this.scene=n.scene,$t.uDet.value=hp(n.r);let i=0,r=async p=>{let f=await(await fetch("data/"+p+"?v=365736586")).arrayBuffer();return t(.1+.2*++i),f},[a,o]=await Promise.all([r("land.z"),r("dragons.z")]);_p(a),Rp(o),await e(),mc.forEach((p,d)=>{d<24&&Eu.value[d].set(p.x,p.z,p.r*(p===wt?.95:.9),0)}),this.land=new gc(n),t(.6),await e(),this.sky=new yc(n,this.land),this.sky.t=this.save.t,this.flora=new Mc(n),this.flora.link(this.land),this.falls=Ep(n,this.flora),t(.7),await e(),this.fx=new wc(this.scene),this.audio=new kc(this),this.inp=new Tc(mn("#c")),this.player=null,this.items=new Pc(this),t(.8),await e(),this.foes=new Dc(this),this.player=new Ic(this),this.player.p.set(wt.x,wt.y+1.7,wt.z+31),this.acts=new Fc(this),this.flora.finish(),t(.9),await e(),this.breath=new zc(this),this.hud=new Oc(this),this.opts(),this.inp.cb.unlock=()=>{this.state=="play"&&!this.want&&this.pause()},this.inp.cb.stick=(p,d,f,m,v)=>{let h=mn("#sk");h.classList.toggle("off",!v),v&&(h.style.transform=`translate(${p}px,${d}px)`,h.firstElementChild.style.transform=`translate(${f}px,${m}px)`)};for(let[p,d,f]of[["#tf","fire",1],["#tb","boost",1],["#tu","up",1],["#td","brake",1],["#tg","grab",0]])this.inp.btn(mn(p),d,f);let l=(p,d)=>{mn(p).addEventListener("click",f=>{f.stopPropagation(),mn(p).blur(),d()})};l("#bm",()=>this.map()),l("#bp",()=>this.pause()),l("#bf",()=>this.full()),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.write(),this.state=="play"&&this.pause(),this.audio.c?.suspend?.()):this.audio.c?.resume?.()}),addEventListener("pagehide",()=>this.write()),addEventListener("keydown",p=>{(p.code=="Escape"||p.code=="KeyP"||p.code=="KeyM"||p.code=="Tab")&&(this.state=="pause"||this.state=="map")&&performance.now()-this.pt>250&&this.unpause(),(p.code=="Enter"||p.code=="Space")&&this.state=="menu"&&(p.preventDefault(),this.go()),["Digit1","Digit2","Digit3"].includes(p.code)&&this.state=="pick"&&mn("#pk").children[+p.code.slice(5)-1]?.click()}),this.resize(),mn("#menu p").textContent=Bt("lead"),mn("#go").textContent=Bt(this.had?"cont":"play"),mn("#go").onclick=()=>this.go(),this.state="menu",this.inp.yaw=0,this.inp.pitch=-.1,n.cam.position.set(wt.x+20,wt.y+9,wt.z+62),this.flora.warm=!0,this.frame(.016),n.r.compile?.(this.scene,n.cam),t(1),await e(),mn("#load").classList.add("off"),mn("#menu").classList.remove("off");let c=performance.now(),u=p=>{requestAnimationFrame(u);let d=Math.min(.05,Math.max(.001,(p-c)/1e3));this.meter(p-c),c=p,this.frame(d)};Vu.has("still")||requestAnimationFrame(u),window.READY=1}resize(){this.portrait=innerHeight>innerWidth,this.view.size(innerWidth,innerHeight,Math.min(devicePixelRatio||1,he.dpr||1.5)),this.view.cam.updateProjectionMatrix()}meter(t){if(this.save.opt.q!="auto"||this.state!="play"||t>250)return;let e=this.fps=this.fps||{s:0,n:0,k:0};if(e.s+=t,e.n++,e.s<2500)return;let n=e.s/e.n;e.s=e.n=0,n>(this.qn=="high"?19.2:23)?++e.k>=2&&(e.k=0,he.scale>.62&&this.stepd!=this.qn?(he.scale*=.8,this.stepd=this.qn,this.resize()):this.qn!="low"?(this.auto=this.qn=="high"?"mid":"low",this.apply(this.auto)):he.scale>.45&&(he.scale*=.85,he.clouds=0,this.resize())):e.k=0}full(){let t=document,e=t.documentElement;t.fullscreenElement||t.webkitFullscreenElement?(t.exitFullscreen||t.webkitExitFullscreen).call(t):(e.requestFullscreen||e.webkitRequestFullscreen)?.call(e)?.catch?.(()=>{})}go(){this.state=="menu"&&(this.audio.start(),mn("#menu").classList.add("off"),this.hud.show(!0),document.documentElement.classList.toggle("t",Vc),this.inp.touch=Vc,this.state="play",this.inp.on=!0,Vc||this.inp.lock(),this.sfx("roar",.8,1.05),this.player.d.s.sleep=0,this.rr=1.4,this.inp.yaw=0,this.inp.pitch=-.05,this.acts.bty&&setTimeout(()=>this.say("bounty",null,5),9e3),mn("#c").focus?.())}stop(t){this.state=t,this.pt=performance.now(),this.inp.on=!1,this.inp.fire=!1,this.want=1,this.inp.unlock(),this.want=0,this.audio.off=t=="pause",this.hud.keys(null)}pause(){this.state=="play"&&(this.stop("pause"),this.hud.pause(),this.write())}map(){this.state=="play"&&(this.stop("map"),this.hud.map())}unpause(){if(this.state!="play"){for(let t of["#pause","#map","#pick"])mn(t).classList.add("off");this.audio.off=!1,this.state="play",this.inp.on=!0,this.inp.press={},this.inp.touch||this.inp.lock(),mn("#c").focus?.()}}sfx(t,e,n,i){this.audio.play(t,e,n,i)}sfxAt(t,e,n=1,i=1){let r=this.view.cam,a=e.distanceTo(r.position);if(a>900)return;let o=Ss().subVectors(e,r.position).applyQuaternion(r.quaternion.clone().invert());this.audio.play(t,n/(1+(a/90)**1.3),i,Ae(o.x/Math.max(a,1),-.8,.8))}loop(t,e){this.audio.loop(t,e)}say(t,e,n){this.hud.say(Bt(t,e),n)}tr(t,e){return Bt(t,e)}stat(t,e,n){let i=this.save.stats;i[t]=(i[t]||0)+e}scorch(t,e,n,i){let r=this.time;if(n=="rime"){i&&this.items.freeze(t),hn()<.5&&this.fx.p("snow",t.x,t.y+1,t.z,0,3,0,.8);return}if(i){this.fx.p(n=="bramble"?"spray":"smoke",t.x,t.y+.5,t.z,(hn()-.5)*8,8,(hn()-.5)*8,1.1);return}if(n=="bramble")return;this.fires.length<46&&!this.fires.some(o=>Math.abs(o.x-t.x)+Math.abs(o.z-t.z)<3.5)&&this.fires.push({x:t.x,y:t.y,z:t.z,t:3,h:0});let a=0;this.flora.near(t.x,t.z,e,(o,l,c)=>{l[c+5]>0||o=="rock"||o=="crystal"||a>5||(a++,l[c+5]=.001,this.flora.ignite(l,c),this.fires.length<60&&this.fires.push({x:l[c],y:l[c+1],z:l[c+2],t:5.5+hn()*2,h:_c[o]*l[c+3]*.8}))})}singe(t){this.say("sheep",null,1.6),this.sfxAt("baa",t.p,1,1.4),this.fx.burst("smoke",t.p,8,5,.8);let e=t.o.geometry.clone(),n=e.attributes.color;for(let i=0;i<n.count;i++)n.setXYZ(i,n.getX(i)*.08,n.getY(i)*.075,n.getZ(i)*.075);t.o.geometry=e,t.v.y=9}edge(){this.time-(this.et||-9)>6&&(this.et=this.time,this.say("edge"))}grabbed(t){t.t=="egg"&&!this.eg&&(this.eg=1,setTimeout(()=>this.foes.kites(this.player.p.clone().add(Ss(0,40,-120)),2+Math.min(3,this.save.dragons.length)),3500))}dropped(){}landed(){}cageOpen(){this.say("cage",null,4),this.sfx("quest",1,1)}region_lit(t){setTimeout(()=>this.say("lit",{r:Bt("n_"+t)},4),900)}raceEnd(t,e,n){this.hud.title(Bt("m"+n),e.toFixed(1)+" s",n==3),this.sfx(n?"win":"quest",1,1)}bossDown(){setTimeout(()=>{this.hud.title(Bt("bossOk"),"",1,6),this.sfx("win",1,.9)},3500)}newDragon(t){this.eg=0;let e=Ks.indexOf(t)+1;this.hud.gems(),this.hud.title(Bt("d_"+t),Bt("got")+" \xB7 "+Bt("e_"+t),1,6),setTimeout(()=>this.say(this.inp.touch?"usetap":"usekey",{k:e},6),2500),this.fresh=t}ride(t){this.save.kind==t||!this.save.dragons.includes(t)||this.player.dead||(this.player.kind(t),this.hud.gems(),this.sfx("roar",.6,t=="obsidian"?.8:t=="tempest"?1.3:1.1),this.rr=.9,this.saveSoon())}banked(){let t=this.save;this.saveSoon();let e=()=>{if(t.rank<12&&t.bank>=rm[t.rank+1]){if(t.rank++,this.player.stats(),this.player.hp=this.player.max,this.sfx("win",1,1),Object.values(t.up).every(n=>n>=5)){this.hud.title(Bt("rankup"),Bt("rank")+" "+t.rank,1);return}setTimeout(()=>{this.state=="play"&&(this.stop("pick"),this.audio.off=!1,this.hud.pick(()=>{this.player.stats(),this.player.hp=this.player.max,this.unpause(),this.write(),this.rr=1.6,this.sfx("roar",1,.95/Math.sqrt(this.player.size)),this.fx.burst("gold",this.player.p,40,20,1.5),this.hud.title(Bt("rank")+" "+t.rank,"",1,2.6),setTimeout(e,1800)}))},700)}};e()}fade(t){let e=this.view.fx.uFade;this.fd={t:0,fn:t,u:e}}travel(t,e,n){let i=this.player;this.items.held&&this.items.drop(!1),this.unpause(),this.fade(()=>{i.p.set(t,e,n),i.mode="fly",i.sp=34,i.pitch=0,i.noland=1.5,i.v.set(0,0,0),i.yaw=this.inp.yaw=Math.atan2(wt.x-t,wt.z-n),Math.hypot(t-wt.x,n-wt.z)<150&&(i.yaw=this.inp.yaw=Math.PI),this.inp.pitch=-.05,i.cz=0,this.flora.warm=!0,this.peace=4})}down(){let t=this.player,e=this.save;if(t.dead)return;t.dead=!0,t.hp=0,this.items.held&&this.items.drop(!1),this.sfx("roar",1,.7),this.sfx("boom",.5,.8),this.acts.run=null;let n=Math.floor(e.gold/2);this.say("down",null,4),this.ticks.push((()=>{let i=0;return r=>{if(i+=r,i>2.4)return this.fade(()=>{n>4&&(e.gold-=n,e.bag={x:t.p.x,y:t.p.y,z:t.p.z,n}),t.dead=!1,t.p.set(wt.x,wt.y+1.7*t.size,wt.z+31),t.mode="ground",t.gv=0,t.v.set(0,0,0),t.yaw=this.inp.yaw=0,t.pitch=t.roll=t.spin=0,t.hp=t.max,t.cz=0,t.safe=3,this.inp.pitch=-.05,this.flora.warm=!0,this.hud.gold(),this.write()}),!0}})())}bag(t){let e=this.save.bag;if(!e){this.bm&&(this.bm.visible=!1);return}this.bm||(this.bm=new Qt(zr(),Or("#ffd166")),this.bm.scale.set(3,120,3),this.bm.renderOrder=11,this.scene.add(this.bm)),this.bm.visible=!0;let n=ie(e.x,e.z,e.y+9);this.bm.position.set(e.x,n+58,e.z),hn()<t*20&&this.fx.p("gold",e.x+(hn()-.5)*4,n+hn()*5,e.z+(hn()-.5)*4,0,3,0,1.2),Ss(e.x,n+2,e.z).distanceTo(this.player.p)<13*this.player.size&&!this.player.dead&&(this.items.spill(Ss(e.x,n+4,e.z),e.n,1),this.sfx("chest",1,1),this.save.bag=null,this.saveSoon())}hints(){let t=this.player,e=this.quest,n=null;if(this.inp.touch){for(let[a,o]of[["#tu",e==0],["#tf",e==2&&t.p.distanceTo(this.acts.be[0].h.p)<200]])mn(a).style.animation=o?"pop 1s infinite":"";this.hud.keys(null);return}let i=Bt("mouse"),r=Bt("click");if(t.dead)n=null;else if(e==0)n=[["Space",Bt("k_fly")]];else if(e==1)n=[[i,Bt("k_steer")],["W",Bt("k_fwd")],["Shift",Bt("k_boost")]];else if(e==2)n=[[r,Bt("k_fire")]];else if(e==3&&this.save.gold>=90)n=[["S",Bt("k_land")+" ("+Bt("near")+")"]];else if(this.items.held)n=[["E",Bt("k_grab")]];else{let a=t.mode&&this.items.nearest(Ss(t.p.x,t.p.y-2*t.size,t.p.z),13*t.size+6);a&&a.t!="sheep"||a&&a.stray?n=[["E",Bt("k_grab")]]:t.hurtT<3&&(this.rolls||0)<3&&(n=[["Q",Bt("k_roll")]])}this.hud.keys(n)}frame(t){let e=this.state,n=this.view.cam,i=this.player,r=e=="play";if(this.paused=!r,$t.uT.value+=t,r||e=="menu"){let c=this.items&&0,u=1;if(r&&i.dead&&(u=.6),t*=u,this.time+=t,e=="menu"){let f=i.d;Object.assign(f.s,{ground:1,sleep:1,flap:0,run:0,look:0}),i.d.o.position.copy(i.p),i.d.o.rotation.set(0,.35,0),f.pose(t);let m=.55+Math.sin(this.time*.05)*.3,v=innerWidth>innerHeight,h=Ss(wt.x-(v?5:0),wt.y+3.4,wt.z+27);n.position.set(h.x+Math.sin(m)*24,wt.y+6.5+Math.sin(this.time*.11)*1.2,h.z+Math.cos(m)*24),n.fov=48,n.lookAt(h),n.updateProjectionMatrix(),n.updateMatrixWorld()}else{let f=this.inp.read(t,i.mode);if(f.pause){this.pause();return}if(f.map){this.map();return}f.sw&&this.ride(Ks[f.sw-1]),f.roar&&!(this.rr>0)&&(this.rr=1.3,this.sfx("roar",1,1.05/Math.sqrt(i.size)),this.fx.p("shock",i.p.x,i.p.y,i.p.z,0,0,0,.5)),f.roll&&(this.rolls=(this.rolls||0)+1),this.rr=(this.rr||0)-t,i.d.s.roar=this.rr>0?1:0,f.grab&&!i.dead&&this.items.grab(),i.update(t,f),this.breath.update(t,f.fire),i.camera(t,n,f),this.hints();let m=Math.hypot(i.p.x,i.p.z)>2150&&ie(i.p.x,i.p.z)<200,v=m?9:Mp(i.p.x,i.p.z);if(v!=this.rn)this.rn=v,this.rt=0;else if((this.rt+=t)>1.4&&this.region!=v){this.region=v;let h=m?"isle":kn[v].id;!this.save.seen.includes(h)&&this.quest>1&&(this.save.seen.push(h),this.hud.title(Bt("n_"+h),Bt("found")),this.sfx("quest",.8,.85),this.saveSoon())}}this.peace-=t,this.items.update(t),this.foes.update(t),this.acts.update(t),this.bag(t),this.ticks=this.ticks.filter(f=>!f(t));for(let f of this.fires)f.t-=t,hn()<t*(f.h?20:12)&&Ss(f.x,f.y,f.z).distanceToSquared(i.p)<25e4&&this.fx.p("flame",f.x+(hn()-.5)*3,f.y+hn()*f.h,f.z+(hn()-.5)*3,0,5,0,f.h?1.25:.8),f.h&&hn()<t*3&&this.fx.p("smoke",f.x,f.y+f.h,f.z,1,5,0,1.2);this.fires=this.fires.filter(f=>f.t>0);for(let f of this.falls)hn()<t*14&&Math.hypot(f.x-i.p.x,f.z-i.p.z)<700&&this.fx.p("spray",f.x+(hn()-.5)*18,Math.max(1,f.y-f.h)+hn()*5,f.z+(hn()-.5)*18,(hn()-.5)*5,7,(hn()-.5)*5,3.2);this.fx.update(t,n.position),this.sky.update(t,n,i.p),this.sd>0&&(this.sd-=t)<=0&&this.write();let p=0;if(r){for(let f of this.foes.l)if(!f.dead&&(f.mad>0||f.name=="kite"||f.name=="boss"||f.name=="tower")&&f.p.distanceTo(i.p)<(f.big?600:300)){p=1;break}}let d=r?Ot(i.sp>45?(i.sp-45)/28:0)*.9+(i.alt>120?.25:0):0;this.audio.update(t,[p?.25:.85,p?.35:Ot(d),p?.85:0]),this.audio.loop("wind",r?.06+.75*Ot((i.sp-14)/85)**1.3:.05,.8+.5*Ot(i.sp/100),700+8e3*Ot(i.sp/100))}else this.audio.update(t,[.5,0,0]);if(this.fd){let c=this.fd;c.t+=t/.35,c.u.value=c.t<1?c.t:Math.max(0,2.4-c.t),c.t>=1&&c.fn&&(c.fn(),c.fn=null),c.t>2.4&&(this.fd=null)}let a=this.view.fx;a.uHurt.value=Math.max(i.hp<i.max*.3&&!i.dead&&r?.28+.12*Math.sin(this.time*6):0,a.uHurt.value-t*1.3),a.uSpeed.value=r&&i.mode=="fly"?Ot((i.sp-62)/50):0,a.uSat.value=De(a.uSat.value,i.dead?.25:1,t*3),$t.uWind.value.set(1,.3),this.land.update(n),this.flora.update(r||e=="menu"?t:0,n,this.land.fr);let o=i.p.clone(),l=Math.max(0,i.p.y-fe(i.p.x,i.p.z));r&&o.addScaledVector(Ss(Math.sin(this.inp.yaw),0,Math.cos(this.inp.yaw)),l<60?38:0),this.view.render(o,e=="menu"?46:l<60?82:95),r&&this.hud.update(t)}},om=new Gu;Vu.has("dev")&&(window.HW=om,window.hgtt=fe);om.boot().catch(s=>{console.error(s),document.querySelector("#load div").outerHTML='<p style="padding:2em;text-align:center">'+(window.WebGL2RenderingContext?String(s.message||s):"This game needs WebGL 2.")+"</p>"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
