(()=>{var Du=0,Pc=1,Uu=2;var Ji=1,Fu=2,ks=3,Gn=0,sn=1,yn=2,Qi=0,Hs=1,Gs=2,Lc=3,Nc=4,Ou=5;var ji=100,zu=101,Bu=102,ku=103,Hu=104,Gu=200,Vu=201,Wu=202,Xu=203,Dc=204,Uc=205,qu=206,Yu=207,$u=208,Zu=209,Ku=210,Ju=211,Qu=212,ju=213,tf=214,Va=0,Wa=1,Xa=2,Ts=3,qa=4,Ya=5,$a=6,Za=7,Ro=0,ef=1,nf=2,Vn=0,Fc=1,Oc=2,zc=3,Hr=4,Bc=5,kc=6,Hc=7;var Gc=300,li=301,Ai=302,Gr=303,Vr=304,Ka=1e3,Fn=1001,Ja=1002,Ie=1003,Co=1004;var Vc=1005;var Ve=1006,sf=1007;var ci=1008;var an=1009,Wc=1010,Xc=1011,Vs=1012,Io=1013,Cn=1014,pn=1015,In=1016,Po=1017,Lo=1018,ts=1020,qc=35902,Yc=35899,$c=1021,Zc=1022,Pn=1023,zn=1026,Wn=1027,Ws=1028,No=1029,Ri=1030,Do=1031;var Uo=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Fo=35840,Oo=35841,zo=35842,Bo=35843,ko=36196,Ho=37492,Go=37496,Vo=37488,Wo=37489,$r=37490,Xo=37491,qo=37808,Yo=37809,$o=37810,Zo=37811,Ko=37812,Jo=37813,Qo=37814,jo=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,cl=36283,hl=36284,Zr=36285,ul=36286;var ur=2300,Qa=2301,Ha=2302,_c=2303,yc=2400,vc=2401,Mc=2402;var rf=3200;var fl=0,af=1,hi="",Le="srgb",fr="srgb-linear",dr="linear",_e="srgb";var Ga=7680;var of=519,lf=512,cf=513,hf=514,Kc=515,uf=516,ff=517,Jc=518,Qc=519,jc=35044,Xs=35048;var th="300 es",_n=2e3,As=2001;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hd.Float16Array=Float16Array);function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=pr("canvas");return i.style.display="block",i}var Zh={},Rs=null;function mr(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function pf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=pf(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=pf(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function On(...i){let t=i.join(" ");t in Zh||(Zh[t]=!0,Jt(...i))}function mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gf={[Va]:Va,[Xa]:$a,[qa]:qa,[Ts]:Ya,[Wa]:Wa,[$a]:Xa,[Za]:Za,[Ya]:Ts},Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wl=Math.PI/180,ja=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Vd(i,t){return(i%t+t)%t}function Xl(i,t,e){return(1-e)*i+e*t}function dl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ah=class ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ah.prototype.isVector2=!0;var ft=ah,He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],x=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==x){let p=l*u+c*d+h*x+f*v;p<0&&(u=-u,d=-d,x=-x,v=-v,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);m=Math.sin(m*y)/S,o=Math.sin(o*y)/S,l=l*m+u*o,c=c*m+d*o,h=h*m+x*o,f=f*m+v*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+x*o,f=f*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*d-c*u,t[e+1]=l*x+h*u+c*f-o*d,t[e+2]=c*x+h*d+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var V=oh,ql=new V,Kh=new He,lh=class lh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],v=s[0],p=s[3],m=s[6],y=s[1],S=s[4],M=s[7],A=s[2],w=s[5],g=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*p+o*S+l*w,r[6]=a*m+o*M+l*g,r[1]=c*v+h*y+f*A,r[4]=c*p+h*S+f*w,r[7]=c*m+h*M+f*g,r[2]=u*v+d*y+x*A,r[5]=u*p+d*S+x*w,r[8]=u*m+d*M+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,x=e*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var jt=lh,Yl=new jt,Jh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:t,whitePoint:n,transfer:dr,toXYZ:Jh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Jh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var fe=Wd();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=pr("canvas")),os.width=t.width,os.height=t.height;let s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($l(s[a].image)):r.push($l(s[a]))}else r=$l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var qd=0,Zl=new V,je=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=Ve,a=ci,o=Pn,l=an,c=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ci(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ka:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ka:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Gc;je.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,A=(m+1)/2,w=(h+u)/4,g=(f+v)/4,b=(x+p)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=g/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-x)*(p-x)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var ye=ch,eo=class extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ao=class Ao{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,x,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,x,v,p)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,x,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=x,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,x=c*h,v=c*f;e[0]=u+v*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,x=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,x=o*h,v=o*f;e[0]=l*h,e[4]=x*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=x*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,$d)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),gi.crossVectors(n,cn),gi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),gi.crossVectors(n,cn)),gi.normalize(),ha.crossVectors(cn,gi),s[0]=gi.x,s[4]=ha.x,s[8]=cn.x,s[1]=gi.y,s[5]=ha.y,s[9]=cn.y,s[2]=gi.z,s[6]=ha.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],v=n[6],p=n[10],m=n[14],y=n[3],S=n[7],M=n[11],A=n[15],w=s[0],g=s[4],b=s[8],O=s[12],I=s[1],R=s[5],P=s[9],C=s[13],_=s[2],D=s[6],L=s[10],U=s[14],k=s[3],F=s[7],H=s[11],$=s[15];return r[0]=a*w+o*I+l*_+c*k,r[4]=a*g+o*R+l*D+c*F,r[8]=a*b+o*P+l*L+c*H,r[12]=a*O+o*C+l*U+c*$,r[1]=h*w+f*I+u*_+d*k,r[5]=h*g+f*R+u*D+d*F,r[9]=h*b+f*P+u*L+d*H,r[13]=h*O+f*C+u*U+d*$,r[2]=x*w+v*I+p*_+m*k,r[6]=x*g+v*R+p*D+m*F,r[10]=x*b+v*P+p*L+m*H,r[14]=x*O+v*C+p*U+m*$,r[3]=y*w+S*I+M*_+A*k,r[7]=y*g+S*R+M*D+A*F,r[11]=y*b+S*P+M*L+A*H,r[15]=y*O+S*C+M*U+A*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],v=t[7],p=t[11],m=t[15],y=l*d-c*u,S=o*d-c*f,M=o*u-l*f,A=a*d-c*h,w=a*u-l*h,g=a*f-o*h;return e*(v*y-p*S+m*M)-n*(x*y-p*A+m*w)+s*(x*S-v*A+m*g)-r*(x*M-v*w+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],v=t[13],p=t[14],m=t[15],y=e*o-n*a,S=e*l-s*a,M=e*c-r*a,A=n*l-s*o,w=n*c-r*o,g=s*c-r*l,b=h*v-f*x,O=h*p-u*x,I=h*m-d*x,R=f*p-u*v,P=f*m-d*v,C=u*m-d*p,_=y*C-S*P+M*R+A*I-w*O+g*b;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/_;return t[0]=(o*C-l*P+c*R)*D,t[1]=(s*P-n*C-r*R)*D,t[2]=(v*g-p*w+m*A)*D,t[3]=(u*w-f*g-d*A)*D,t[4]=(l*I-a*C-c*O)*D,t[5]=(e*C-s*I+r*O)*D,t[6]=(p*M-x*g-m*S)*D,t[7]=(h*g-u*M+d*S)*D,t[8]=(a*P-o*I+c*b)*D,t[9]=(n*I-e*P-r*b)*D,t[10]=(x*w-v*M+m*y)*D,t[11]=(f*M-h*w-d*y)*D,t[12]=(o*O-a*R-l*b)*D,t[13]=(e*R-n*O+s*b)*D,t[14]=(v*S-x*A-p*y)*D,t[15]=(h*A-f*S+u*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,x=r*f,v=a*h,p=a*f,m=o*f,y=l*c,S=l*h,M=l*f,A=n.x,w=n.y,g=n.z;return s[0]=(1-(v+m))*A,s[1]=(d+M)*A,s[2]=(x-S)*A,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(u+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(x+S)*g,s[9]=(p-y)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let c=1/a,h=1/o,f=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=_n,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===_n)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===As)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_n,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===_n)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===As)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ao.prototype.isMatrix4=!0;var le=Ao,ls=new V,bn=new le,Yd=new V(0,0,0),$d=new V(1,1,1),gi=new V,ha=new V,cn=new V,jh=new le,tu=new He,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zd=0,eu=new V,cs=new He,Qn=new le,ua=new V,js=new V,Kd=new V,Jd=new He,nu=new V(1,0,0),iu=new V(0,1,0),su=new V(0,0,1),ru={type:"added"},Qd={type:"removed"},hs={type:"childadded",child:null},Kl={type:"childremoved",child:null},Jl=!0,Ql=!0,en=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new rn,n=new He,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Jl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ua.copy(t):ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(js,ua,this.up):Qn.lookAt(ua,js,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Qn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),hs.child=t,this.dispatchEvent(hs),hs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=t}};en.DEFAULT_UP=new V(0,1,0);var An=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Vd(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jl(a,r,t+1/3),this.g=jl(a,r,t),this.b=jl(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return fe.workingToColorSpace(Ye.copy(this),t),Math.round(he(Ye.r*255,0,255))*65536+Math.round(he(Ye.g*255,0,255))*256+Math.round(he(Ye.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Le){fe.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Fi),Sn.s===0&&(Sn.h=Fi.h),Fi.s===0&&(Fi.h=Sn.h);let n=Xl(Sn.h,Fi.h,e),s=Xl(Sn.s,Fi.s,e),r=Xl(Sn.l,Fi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Gt;Gt.NAMES=yf;var xr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gi=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new V,jn=new V,tc=new V,ti=new V,us=new V,fs=new V,au=new V,ec=new V,nc=new V,ic=new V,sc=new ye,rc=new ye,ac=new ye,Ls=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),jn.subVectors(n,e),tc.subVectors(t,e);let a=En.dot(En),o=En.dot(jn),l=En.dot(tc),c=jn.dot(jn),h=jn.dot(tc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),jn.subVectors(t,e),En.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),En.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),fs.subVectors(r,n),ec.subVectors(t,n);let l=us.dot(ec),c=fs.dot(ec);if(l<=0&&c<=0)return e.copy(n);nc.subVectors(t,s);let h=us.dot(nc),f=fs.dot(nc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(us,a);ic.subVectors(t,r);let d=us.dot(ic),x=fs.dot(ic);if(x>=0&&d<=x)return e.copy(r);let v=d*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(fs,o);let p=h*x-d*f;if(p<=0&&f-h>=0&&d-x>=0)return au.subVectors(r,s),o=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(au,o);let m=1/(p+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(us,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tr),da.subVectors(this.max,tr),ds.subVectors(t.a,tr),ps.subVectors(t.b,tr),ms.subVectors(t.c,tr),!oc(tp,ds,ps,ms,da)))return!1;xi.subVectors(ps,ds),_i.subVectors(ms,ps),Oi.subVectors(ds,ms);let e=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Oi.z,Oi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Oi.z,0,-Oi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Oi.y,Oi.x,0];return oc(e,ds,ps,ms,da)?(pa.crossVectors(xi,_i),e=[pa.x,pa.y,pa.z],oc(e,ds,ps,ms,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new V,new V,new V,new V,new V,new V,new V,new V],wn=new V,fa=new kn,ds=new V,ps=new V,ms=new V,xi=new V,_i=new V,Oi=new V,tr=new V,da=new V,pa=new V,zi=new V,tp=[1,0,0,0,1,0,0,0,1];function oc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new V,ma=new ft,ep=0,ke=class extends Bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.array)}};var _r=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vi=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},np=new kn,er=new V,lc=new V,vi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(lc)),this.expandByPoint(er.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ip=0,xn=new le,cc=new en,gs=new V,hn=new kn,nr=new kn,Dn=new V,ga=new V,xa=new V,Ae=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?Vi:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,hn.min),xa.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(ga.addVectors(hn.min,nr.min),xa.addVectors(hn.max,nr.max),hn.expandByPoint(ga),hn.expandByPoint(xa)):(hn.expandByPoint(nr.min),hn.expandByPoint(nr.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dn.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Dn.add(gs)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new V,l[O]=new V;let h=new V,f=new V,u=new V,d=new ft,x=new ft,v=new ft,p=new V,m=new V;function y(O,I,R){c[O]=c[I]=c[R]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,O),x.fromBufferAttribute(r,I),v.fromBufferAttribute(r,R),f.sub(h),u.sub(h),x.sub(d),v.sub(d);let P=1/(x.x*v.y-v.x*x.y);isFinite(P)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(P),m.copy(u).multiplyScalar(x.x).addScaledVector(f,-v.x).multiplyScalar(P),o[O].add(p),o[I].add(p),o[R].add(p),l[O].add(m),l[I].add(m),l[R].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let O=0,I=S.length;O<I;++O){let R=S[O],P=R.start,C=R.count;for(let _=P,D=Math.min(t.count,P+C);_<D;_+=3)y(t.getX(_+0),t.getX(_+1),t.getX(_+2))}let M=new V,A=new V,w=new V,g=new V;function b(O){w.fromBufferAttribute(s,O),g.copy(w);let I=o[O];M.copy(I),M.sub(w.multiplyScalar(w.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),A.crossVectors(g,I);let P=A.dot(l[O])<0?-1:1;a.setXYZW(O,M.x,M.y,M.z,P)}for(let O=0,I=n.count;O<I;++O)c[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)u[x++]=c[d++]}return new ke(u,h,f)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ou(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ou(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qe=new V,yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_f(t,this.data.array)}},hc=new V,sp=new V,rp=new jt,Tn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hc.subVectors(n,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rp.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ap=0,si=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Hs,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Uc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ns=class extends si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xs,ir=new V,_s=new V,ys=new V,vs=new ft,sr=new ft,vf=new le,_a=new V,rr=new V,ya=new V,lu=new ft,uc=new ft,cu=new ft,vr=class extends en{constructor(t=new Ns){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new yr(n,3,0,!1)),xs.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;va(_a.set(-.5,-.5,0),ys,a,_s,s,r),va(rr.set(.5,-.5,0),ys,a,_s,s,r),va(ya.set(.5,.5,0),ys,a,_s,s,r),lu.set(0,0),uc.set(1,0),cu.set(1,1);let o=t.ray.intersectTriangle(_a,rr,ya,!1,ir);if(o===null&&(va(rr.set(-.5,.5,0),ys,a,_s,s,r),uc.set(0,1),o=t.ray.intersectTriangle(_a,ya,rr,!1,ir),o===null))return;let l=t.ray.origin.distanceTo(ir);l<t.near||l>t.far||e.push({distance:l,point:ir.clone(),uv:Ls.getInterpolation(ir,_a,rr,ya,lu,uc,cu,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function va(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(sr.x=r*vs.x-s*vs.y,sr.y=s*vs.x+r*vs.y):sr.copy(vs),i.copy(t),i.x+=sr.x,i.y+=sr.y,i.applyMatrix4(vf)}var ni=new V,fc=new V,Ma=new V,ba=new V,Mr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fc.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=ba.dot(this.direction),l=-ba.dot(Ma),c=ba.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fc).addScaledVector(Ma,u),d}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,x=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,S=n.z-a.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(h),g,b,O,I,R,P,C,_,D,L,U,k;if(M>=A&&M>=w?(O=l,P=f,D=x,k=m,l>=0?(g=c,b=h,I=u,R=d,C=v,_=p,L=y,U=S):(g=h,b=c,I=d,R=u,C=p,_=v,L=S,U=y)):A>=w?(O=c,P=u,D=v,k=y,c>=0?(g=h,b=l,I=d,R=f,C=p,_=x,L=S,U=m):(g=l,b=h,I=f,R=d,C=x,_=p,L=m,U=S)):(O=h,P=d,D=p,k=S,h>=0?(g=l,b=c,I=f,R=u,C=x,_=v,L=m,U=y):(g=c,b=l,I=u,R=f,C=v,_=x,L=y,U=m)),O===0)return null;let F=g/O,H=b/O,$=1/O,it=I-F*P,lt=R-H*P,Y=C-F*D,nt=_-H*D,St=L-F*k,Tt=U-H*k,dt=St*nt-Tt*Y,Mt=it*Tt-lt*St,Zt=Y*lt-nt*it;if(s){if(dt<0||Mt<0||Zt<0)return null}else if((dt<0||Mt<0||Zt<0)&&(dt>0||Mt>0||Zt>0))return null;let Vt=dt+Mt+Zt;if(Vt===0)return null;let ne=$*(dt*P+Mt*D+Zt*k);return(Vt>0?ne<0:ne>0)?null:this.at(ne/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wi=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new le,Bi=new Mr,Sa=new vi,uu=new V,Ea=new V,wa=new V,Ta=new V,fu=new V,du=new V,pu=new V,Aa=new ft,Ra=new ft,Ca=new ft,dc=new ye,Ia=new ye,mu=new V,Pa=new V,Se=class extends en{constructor(t=new Ae,e=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ia.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(dc.fromBufferAttribute(a[c],e),o?Ia.addScaledVector(dc,f):Ia.addScaledVector(dc.sub(n),f))}n.add(Ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(Sa.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Sa,uu)===null||Bi.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let p=u[x],m=a[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,A=S;M<A;M+=3){let w=o.getX(M),g=o.getX(M+1),b=o.getX(M+2);s=La(this,m,t,n,c,h,f,w,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=x,m=v;p<m;p+=3){let y=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);s=La(this,a,t,n,c,h,f,y,S,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let p=u[x],m=a[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=y,A=S;M<A;M+=3){let w=M,g=M+1,b=M+2;s=La(this,m,t,n,c,h,f,w,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=x,m=v;p<m;p+=3){let y=p,S=p+1,M=p+2;s=La(this,a,t,n,c,h,f,y,S,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function op(i,t,e,n,s,r,a,o){let l;if(t.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Gn,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ea),i.getVertexAttribute("position",l,wa),i.getVertexAttribute("position",c,Ta);let h=op(i,t,e,n,Ea,wa,Ta,mu);if(h){let f=new V;Ls.getBarycoord(mu,Ea,wa,Ta,f),s&&(i.getVertexAttribute("uv",o,Aa),i.getVertexAttribute("uv",l,Ra),i.getVertexAttribute("uv",c,Ca),h.uv=new ft().addScaledVector(Aa,f.x).addScaledVector(Ra,f.y).addScaledVector(Ca,f.z)),r&&(i.getVertexAttribute("uv1",o,Aa),i.getVertexAttribute("uv1",l,Ra),i.getVertexAttribute("uv1",c,Ca),h.uv1=new ft().addScaledVector(Aa,f.x).addScaledVector(Ra,f.y).addScaledVector(Ca,f.z)),a&&(i.getVertexAttribute("normal",o,fu),i.getVertexAttribute("normal",l,du),i.getVertexAttribute("normal",c,pu),h.normal=new V().addScaledVector(fu,f.x).addScaledVector(du,f.y).addScaledVector(pu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Ls.getNormal(Ea,wa,Ta,u.normal),h.face=u,h.barycoord=f}return h}var Xi=class extends je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ie,h=Ie,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new le,gu=new le,Na=[],xu=new kn,lp=new le,ar=new Se,or=new vi,ri=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new un(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),xu.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),or.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),gu.multiplyMatrices(n,Ms),ar.matrixWorld=gu,ar.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){let l=Na[a];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(s*this.count),s,this.count,Ws,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ki=new vi,cp=new ft(.5,.5),Da=new V,Mi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],v=r[9],p=r[10],m=r[11],y=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,m-x,A-y).normalize(),s[1].setComponents(c+a,d+h,m+x,A+y).normalize(),s[2].setComponents(c+o,d+f,m+v,A+S).normalize(),s[3].setComponents(c-o,d-f,m-v,A-S).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,m-p,A-M).normalize();else if(s[4].setComponents(c-l,d-u,m-p,A-M).normalize(),e===_n)s[5].setComponents(c+l,d+u,m+p,A+M).normalize();else if(e===As)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=cp.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new le,so=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var br=class extends je{constructor(t=[],e=li,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hn=class extends je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends je{constructor(t,e,n=Cn,s,r,a,o=Ie,l=Ie,c,h=zn,f=1){if(h!==zn&&h!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sr=class extends ai{constructor(t,e=Cn,n=li,s,r,a=Ie,o=Ie,l,c=zn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bi=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function x(v,p,m,y,S,M,A,w,g,b,O){let I=M/g,R=A/b,P=M/2,C=A/2,_=w/2,D=g+1,L=b+1,U=0,k=0,F=new V;for(let H=0;H<L;H++){let $=H*R-C;for(let it=0;it<D;it++){let lt=it*I-P;F[v]=lt*y,F[p]=$*S,F[m]=_,c.push(F.x,F.y,F.z),F[v]=0,F[p]=0,F[m]=w>0?1:-1,h.push(F.x,F.y,F.z),f.push(it/g),f.push(1-H/b),U+=1}}for(let H=0;H<b;H++)for(let $=0;$<g;$++){let it=u+$+D*H,lt=u+$+D*(H+1),Y=u+($+1)+D*(H+1),nt=u+($+1)+D*H;l.push(it,lt,nt),l.push(lt,Y,nt),k+=6}o.addGroup(d,k,O),d+=k,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qi=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,v=[],p=n/2,m=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function y(){let M=new V,A=new V,w=0,g=(e-t)/n;for(let b=0;b<=r;b++){let O=[],I=b/r,R=I*(e-t)+t;for(let P=0;P<=s;P++){let C=P/s,_=C*l+o,D=Math.sin(_),L=Math.cos(_);A.x=R*D,A.y=-I*n+p,A.z=R*L,f.push(A.x,A.y,A.z),M.set(D,g,L).normalize(),u.push(M.x,M.y,M.z),d.push(C,1-I),O.push(x++)}v.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let I=v[O][b],R=v[O+1][b],P=v[O+1][b+1],C=v[O][b+1];(t>0||O!==0)&&(h.push(I,R,C),w+=3),(e>0||O!==r-1)&&(h.push(R,P,C),w+=3)}c.addGroup(m,w,0),m+=w}function S(M){let A=x,w=new ft,g=new V,b=0,O=M===!0?t:e,I=M===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,p*I,0),u.push(0,I,0),d.push(.5,.5),x++;let R=x;for(let P=0;P<=s;P++){let _=P/s*l+o,D=Math.cos(_),L=Math.sin(_);g.x=O*L,g.y=p*I,g.z=O*D,f.push(g.x,g.y,g.z),u.push(0,I,0),w.x=D*.5+.5,w.y=L*.5*I+.5,d.push(w.x,w.y),x++}for(let P=0;P<s;P++){let C=A+P,_=R+P;M===!0?h.push(_,_+1,C):h.push(_+1,_,C),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ro=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new V,M=new V,A=new V;for(let w=0;w<e.length;w+=3)d(e[w+0],S),d(e[w+1],M),d(e[w+2],A),l(S,M,A,y)}function l(y,S,M,A){let w=A+1,g=[];for(let b=0;b<=w;b++){g[b]=[];let O=y.clone().lerp(M,b/w),I=S.clone().lerp(M,b/w),R=w-b;for(let P=0;P<=R;P++)P===0&&b===w?g[b][P]=O:g[b][P]=O.clone().lerp(I,P/R)}for(let b=0;b<w;b++)for(let O=0;O<2*(w-b)-1;O++){let I=Math.floor(O/2);O%2===0?(u(g[b][I+1]),u(g[b+1][I]),u(g[b][I])):(u(g[b][I+1]),u(g[b+1][I+1]),u(g[b+1][I]))}}function c(y){let S=new V;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new V;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=p(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;a.push(M,1-A)}x(),f()}function f(){for(let y=0;y<a.length;y+=6){let S=a[y+0],M=a[y+2],A=a[y+4],w=Math.max(S,M,A),g=Math.min(S,M,A);w>.9&&g<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,S){let M=y*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function x(){let y=new V,S=new V,M=new V,A=new V,w=new ft,g=new ft,b=new ft;for(let O=0,I=0;O<r.length;O+=9,I+=6){y.set(r[O+0],r[O+1],r[O+2]),S.set(r[O+3],r[O+4],r[O+5]),M.set(r[O+6],r[O+7],r[O+8]),w.set(a[I+0],a[I+1]),g.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),A.copy(y).add(S).add(M).divideScalar(3);let R=p(A);v(w,I+0,y,R),v(g,I+2,S,R),v(b,I+4,M,R)}}function v(y,S,M,A){A<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new le;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ao=class extends Ds{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var yu=new V,vu=new V,pc=new eh,mc=new eh,gc=new eh,oo=class extends fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vu.subVectors(s[0],s[1]).add(s[0]),c=vu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),pc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,v,p),mc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,v,p),gc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,v,p)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),mc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),gc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(pc.calc(l),mc.calc(l),gc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function hp(i,t){let e=1-i;return e*e*t}function up(i,t){return 2*(1-i)*i*t}function fp(i,t){return i*i*t}function cr(i,t,e,n){return hp(i,t)+up(i,e)+fp(i,n)}function dp(i,t){let e=1-i;return e*e*e*t}function pp(i,t){let e=1-i;return 3*e*e*i*t}function mp(i,t){return 3*(1-i)*i*i*t}function gp(i,t){return i*i*i*t}function hr(i,t,e,n,s){return dp(i,t)+pp(i,e)+mp(i,n)+gp(i,s)}var wr=class extends fn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends fn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y),hr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tr=class extends fn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends fn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends fn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends fn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y),cr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Mu(o,l.x,c.x,h.x,f.x),Mu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:oo,CubicBezierCurve:wr,CubicBezierCurve3:lo,EllipseCurve:Ds,LineCurve:Tr,LineCurve3:co,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:ho,SplineCurve:Rr}),uo=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cr=class extends uo{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Tr(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ar(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new wr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ds(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Us=class extends Cr{constructor(t){super(t),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cr().fromJSON(s))}return this}};function xp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=bp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],x=i[u+1];d<o&&(o=d),x<l&&(l=x),d>h&&(h=d),x>f&&(f=x)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ir(r,a,e,o,l,c,0),a}function Mf(i,t,e,n,s){let r;if(s===Np(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=bu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bu(a/n|0,i[a],i[a+1],r);return r&&Fs(r,r.next)&&(Lr(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fs(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ap(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?yp(i,n,s,r):_p(i)){t.push(l.i,i.i,c.i),Lr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=vp(Yi(i),t),Ir(i,t,e,n,s,r,2)):a===2&&Mp(i,t,e,n,s,r):Ir(Yi(i),t,e,n,s,r,1);break}}}function _p(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=d&&lr(s,o,r,l,a,c,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function yp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ce(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),x=Math.min(h,f,u),v=Math.max(o,l,c),p=Math.max(h,f,u),m=Sc(d,x,t,e,n),y=Sc(v,p,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=y;){if(S.x>=d&&S.x<=v&&S.y>=x&&S.y<=p&&S!==s&&S!==a&&lr(o,h,l,f,c,u,S.x,S.y)&&Ce(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=v&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&lr(o,h,l,f,c,u,M.x,M.y)&&Ce(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=v&&S.y>=x&&S.y<=p&&S!==s&&S!==a&&lr(o,h,l,f,c,u,S.x,S.y)&&Ce(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&lr(o,h,l,f,c,u,M.x,M.y)&&Ce(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function vp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fs(n,s)&&Sf(n,e,e.next,s)&&Pr(n,s)&&Pr(s,n)&&(t.push(n.i,e.i,s.i),Lr(e),Lr(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function Mp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ip(a,o)){let l=Ef(a,o);a=Yi(a,a.next),l=Yi(l,l.next),Ir(a,t,e,n,s,r,0),Ir(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Mf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cp(c))}s.sort(Sp);for(let r=0;r<s.length;r++)e=Ep(s[r],e);return e}function Sp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ep(i,t){let e=wp(i,t);if(!e)return t;let n=Ef(e,i);return Yi(n,n.next),Yi(e,e.next)}function wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Fs(i,e))return e;do{if(Fs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Pr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Tp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Tp(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Ap(i,t,e,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rp(s)}function Rp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Sc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function lr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&bf(i,t,e,n,s,r,a,o)}function Ip(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pp(i,t)&&(Pr(i,t)&&Pr(t,i)&&Lp(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||Fs(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fs(i,t){return i.x===t.x&&i.y===t.y}function Sf(i,t,e,n){let s=Fa(Ce(i,t,e)),r=Fa(Ce(i,t,n)),a=Fa(Ce(e,n,i)),o=Fa(Ce(e,n,t));return!!(s!==r&&a!==o||s===0&&Ua(i,e,t)||r===0&&Ua(i,n,t)||a===0&&Ua(e,i,n)||o===0&&Ua(e,t,n))}function Ua(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fa(i){return i>0?1:i<0?-1:0}function Pp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Pr(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function Lp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ef(i,t){let e=Ec(i.i,i.x,i.y),n=Ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bu(i,t,e,n){let s=Ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Np(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var wc=class{static triangulate(t,e,n=2){return xp(t,e,n)}},Hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Su(t),Eu(n,t);let a=t.length;e.forEach(Su);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Eu(n,e[l]);let o=wc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Su(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Eu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Nr=class i extends Ae{constructor(t=new Us([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dp,S,M=!1,A,w,g,b;if(m){S=m.getSpacedPoints(h),M=!0,u=!1;let j=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,j),w=new V,g=new V,b=new V}u||(p=0,d=0,x=0,v=0);let O=o.extractPoints(c),I=O.shape,R=O.holes;!Hi.isClockWise(I)&&(I=I.reverse());for(let j=0,st=R.length;j<st;j++){let et=R[j];Hi.isClockWise(et)&&(R[j]=et.reverse())}function C(j){let et=10000000000000001e-36,ht=j[0];for(let ct=1;ct<=j.length;ct++){let It=ct%j.length,bt=j[It],Rt=bt.x-ht.x,kt=bt.y-ht.y,Dt=Rt*Rt+kt*kt,B=Math.max(Math.abs(bt.x),Math.abs(bt.y),Math.abs(ht.x),Math.abs(ht.y)),ge=et*B*B;if(Dt<=ge){j.splice(It,1),ct--;continue}ht=bt}}C(I),R.forEach(C);let _=R.length,D=I;for(let j=0;j<_;j++){let st=R[j];I=I.concat(st)}function L(j,st,et){return st||Yt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(st,et)}let U=I.length;function k(j,st,et){let ht,ct,It,bt=j.x-st.x,Rt=j.y-st.y,kt=et.x-j.x,Dt=et.y-j.y,B=bt*bt+Rt*Rt,ge=bt*Dt-Rt*kt;if(Math.abs(ge)>Number.EPSILON){let te=Math.sqrt(B),pe=Math.sqrt(kt*kt+Dt*Dt),ut=st.x-Rt/te,Re=st.y+bt/te,$t=et.x-Dt/pe,ee=et.y+kt/pe,N=(($t-ut)*Dt-(ee-Re)*kt)/(bt*Dt-Rt*kt);ht=ut+bt*N-j.x,ct=Re+Rt*N-j.y;let E=ht*ht+ct*ct;if(E<=2)return new ft(ht,ct);It=Math.sqrt(E/2)}else{let te=!1;bt>Number.EPSILON?kt>Number.EPSILON&&(te=!0):bt<-Number.EPSILON?kt<-Number.EPSILON&&(te=!0):Math.sign(Rt)===Math.sign(Dt)&&(te=!0),te?(ht=-Rt,ct=bt,It=Math.sqrt(B)):(ht=bt,ct=Rt,It=Math.sqrt(B/2))}return new ft(ht/It,ct/It)}let F=[];for(let j=0,st=D.length,et=st-1,ht=j+1;j<st;j++,et++,ht++)et===st&&(et=0),ht===st&&(ht=0),F[j]=k(D[j],D[et],D[ht]);let H=[],$,it=F.concat();for(let j=0,st=_;j<st;j++){let et=R[j];$=[];for(let ht=0,ct=et.length,It=ct-1,bt=ht+1;ht<ct;ht++,It++,bt++)It===ct&&(It=0),bt===ct&&(bt=0),$[ht]=k(et[ht],et[It],et[bt]);H.push($),it=it.concat($)}let lt;if(p===0)lt=Hi.triangulateShape(D,R);else{let j=[],st=[];for(let et=0;et<p;et++){let ht=et/p,ct=d*Math.cos(ht*Math.PI/2),It=x*Math.sin(ht*Math.PI/2)+v;for(let bt=0,Rt=D.length;bt<Rt;bt++){let kt=L(D[bt],F[bt],It);Mt(kt.x,kt.y,-ct),ht===0&&j.push(kt)}for(let bt=0,Rt=_;bt<Rt;bt++){let kt=R[bt];$=H[bt];let Dt=[];for(let B=0,ge=kt.length;B<ge;B++){let te=L(kt[B],$[B],It);Mt(te.x,te.y,-ct),ht===0&&Dt.push(te)}ht===0&&st.push(Dt)}}lt=Hi.triangulateShape(j,st)}let Y=lt.length,nt=x+v;for(let j=0;j<U;j++){let st=u?L(I[j],it[j],nt):I[j];M?(g.copy(A.normals[0]).multiplyScalar(st.x),w.copy(A.binormals[0]).multiplyScalar(st.y),b.copy(S[0]).add(g).add(w),Mt(b.x,b.y,b.z)):Mt(st.x,st.y,0)}for(let j=1;j<=h;j++)for(let st=0;st<U;st++){let et=u?L(I[st],it[st],nt):I[st];M?(g.copy(A.normals[j]).multiplyScalar(et.x),w.copy(A.binormals[j]).multiplyScalar(et.y),b.copy(S[j]).add(g).add(w),Mt(b.x,b.y,b.z)):Mt(et.x,et.y,f/h*j)}for(let j=p-1;j>=0;j--){let st=j/p,et=d*Math.cos(st*Math.PI/2),ht=x*Math.sin(st*Math.PI/2)+v;for(let ct=0,It=D.length;ct<It;ct++){let bt=L(D[ct],F[ct],ht);Mt(bt.x,bt.y,f+et)}for(let ct=0,It=R.length;ct<It;ct++){let bt=R[ct];$=H[ct];for(let Rt=0,kt=bt.length;Rt<kt;Rt++){let Dt=L(bt[Rt],$[Rt],ht);M?Mt(Dt.x,Dt.y+S[h-1].y,S[h-1].x+et):Mt(Dt.x,Dt.y,f+et)}}}St(),Tt();function St(){let j=s.length/3;if(u){let st=0,et=U*st;for(let ht=0;ht<Y;ht++){let ct=lt[ht];Zt(ct[2]+et,ct[1]+et,ct[0]+et)}st=h+p*2,et=U*st;for(let ht=0;ht<Y;ht++){let ct=lt[ht];Zt(ct[0]+et,ct[1]+et,ct[2]+et)}}else{for(let st=0;st<Y;st++){let et=lt[st];Zt(et[2],et[1],et[0])}for(let st=0;st<Y;st++){let et=lt[st];Zt(et[0]+U*h,et[1]+U*h,et[2]+U*h)}}n.addGroup(j,s.length/3-j,0)}function Tt(){let j=s.length/3,st=0;dt(D,st),st+=D.length;for(let et=0,ht=R.length;et<ht;et++){let ct=R[et];dt(ct,st),st+=ct.length}n.addGroup(j,s.length/3-j,1)}function dt(j,st){let et=j.length;for(;--et>=0;){let ht=et,ct=et-1;ct<0&&(ct=j.length-1);for(let It=0,bt=h+p*2;It<bt;It++){let Rt=U*It,kt=U*(It+1),Dt=st+ht+Rt,B=st+ct+Rt,ge=st+ct+kt,te=st+ht+kt;Vt(Dt,B,ge,te)}}}function Mt(j,st,et){l.push(j),l.push(st),l.push(et)}function Zt(j,st,et){ne(j),ne(st),ne(et);let ht=s.length/3,ct=y.generateTopUV(n,s,ht-3,ht-2,ht-1);se(ct[0]),se(ct[1]),se(ct[2])}function Vt(j,st,et,ht){ne(j),ne(st),ne(ht),ne(st),ne(et),ne(ht);let ct=s.length/3,It=y.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);se(It[0]),se(It[1]),se(It[3]),se(It[1]),se(It[2]),se(It[3])}function ne(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function se(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Up(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bc[s.type]().fromJSON(s)),new i(n,t.options)}},Dp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-f),new ft(u,1-x),new ft(v,1-m)]:[new ft(o,1-l),new ft(h,1-f),new ft(d,1-x),new ft(p,1-m)]}};function Up(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Dr=class i extends ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Rn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],x=[],v=[],p=[];for(let m=0;m<h;m++){let y=m*u-a;for(let S=0;S<c;S++){let M=S*f-r;x.push(M,-y,0),v.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let S=y+c*m,M=y+c*(m+1),A=y+1+c*(m+1),w=y+1+c*m;d.push(S,M,w),d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Os=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new V,u=new V,d=[],x=[],v=[],p=[];for(let m=0;m<=n;m++){let y=[],S=m/n,M=a+S*o,A=t*Math.cos(M),w=Math.sqrt(t*t-A*A),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let O=b/e,I=s+O*r;f.x=-w*Math.cos(I),f.y=A,f.z=w*Math.sin(I),x.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(O+g,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let S=h[m][y+1],M=h[m][y],A=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&d.push(S,M,w),(m!==n-1||l<Math.PI)&&d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Si=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new V,d=new V,x=new V;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),x.subVectors(d,u).normalize(),h.push(x.x,x.y,x.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,S=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wu(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var wf={clone:es,merge:$e},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fo=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var oi=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},po=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends Ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vc:r=t,o=2*e-n;break;case Mc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:a=t,l=2*n-e;break;case Mc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),v=x*x,p=v*x,m=-u*p+2*u*v-u*x,y=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*x+1,S=(-1-d)*p+(1.5+d)*v+.5*x,M=d*p-d*v;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+S*a[l+A]+M*a[f+A];return r}},xo=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},_o=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yo=class extends Ei{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),v=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*x;return r}let u=o*2,d=t-1;for(let x=0;x!==o;++x){let v=a[c+x],p=a[l+x],m=d*u+x*2,y=f[m],S=f[m+1],M=t*u+x*2,A=h[M],w=h[M+1],g=kp(n,e,y,A,s);r[x]=Tf(g,v,S,w,p)}return r}};function Tf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function kp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Tf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Bp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oa(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oa(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oa(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let v=e[f+x];if(v!==e[u+x]||v!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Qa;var wi=class extends dn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=ur;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="color";var Mo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="number";var bo=class extends Ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)He.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends dn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ur;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="vector";var Eo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new Eo,wo=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$i=class extends zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xc=new le,Ru=new V,Cu=new V,Fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===As||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new V,Ba=new He,Un=new V,Or=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ba,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(za,Ba,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,Un.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new V,Iu=new ft,Pu=new ft,Be=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Tc=class extends Fr{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0}},zr=class extends zs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Br=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ac=class extends Fr{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ki=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ss=-90,Es=1,Bs=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Ss,Es,t,e);s.layers=this.layers,this.add(s);let r=new Be(Ss,Es,t,e);r.layers=this.layers,this.add(r);let a=new Be(Ss,Es,t,e);a.layers=this.layers,this.add(a);let o=new Be(Ss,Es,t,e);o.layers=this.layers,this.add(o);let l=new Be(Ss,Es,t,e);l.layers=this.layers,this.add(l);let c=new Be(Ss,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},To=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",Hp=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Gp="[^"+ih.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",sh),Wp=/(WCOD+)?/.source.replace("WCOD",Gp),Xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Yp=new RegExp("^"+Vp+Wp+Xp+qp+"$"),$p=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],Rc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(t){let e=Yp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(e.objectIndex)||ka.includes(s)||ka.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Rc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);var Lu=new le,kr=class{constructor(t,e,n=0,s=1/0){this.ray=new Mr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lu),this}intersectObject(t,e=!0,n=[]){return Cc(t,this,n,e),n.sort(Nu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Cc(t[s],this,n,e);return n.sort(Nu),n}};function Nu(i,t){return i.distance-t.distance}function Cc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Cc(r[a],t,e,!0)}}var hh=class hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hh.prototype.isMatrix2=!0;var Ic=hh;function rh(i,t,e,n){let s=Zp(n);switch(e){case $c:return i*t;case Ws:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Ri:return i*t*2/s.components*s.byteLength;case Do:return i*t*2/s.components*s.byteLength;case Zc:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Uo:return i*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case Bo:return Math.max(i,16)*Math.max(t,8)/4;case Fo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case ko:case Ho:case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case $r:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case al:case ol:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zr:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(i){switch(i){case an:case Wc:return{byteLength:1,components:1};case Vs:case Xc:case In:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case Cn:case Io:case pn:return{byteLength:4,components:1};case qc:case Yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let x=1;x<u.length;x++){let v=u[d],p=u[x];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,u[d]=p)}u.length=d+1;for(let x=0,v=u.length;x<v;x++){let p=u[x];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V0=`#ifdef USE_ANISOTROPY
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,K0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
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
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform float backgroundBlurriness;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,E1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Qp,alphahash_pars_fragment:jp,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:h0,iridescence_fragment:u0,bumpmap_pars_fragment:f0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:x0,color_pars_fragment:_0,color_pars_vertex:y0,color_vertex:v0,common:M0,defaultnormal_vertex:b0,displacementmap_pars_vertex:S0,displacementmap_vertex:E0,emissivemap_fragment:w0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:I0,envmap_pars_fragment:P0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:V0,envmap_vertex:N0,fog_vertex:D0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:B0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:H0,lights_pars_begin:G0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:$0,lights_physical_pars_fragment:Z0,lights_fragment_begin:K0,lights_fragment_maps:J0,lights_fragment_end:Q0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:fm,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:xm,normal_pars_vertex:_m,normal_vertex:ym,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Em,opaque_fragment:wm,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Im,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:zm,skinning_vertex:Bm,skinnormal_vertex:km,specularmap_fragment:Hm,specularmap_pars_fragment:Gm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:$m,uv_vertex:Zm,worldpos_vertex:Km,background_vert:Jm,background_frag:Qm,backgroundCube_vert:jm,backgroundCube_frag:t1,cube_vert:e1,cube_frag:n1,depth_vert:i1,depth_frag:s1,distance_vert:r1,distance_frag:a1,equirect_vert:o1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:h1,meshbasic_vert:u1,meshbasic_frag:f1,meshlambert_vert:d1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:x1,meshnormal_frag:_1,meshphong_vert:y1,meshphong_frag:v1,meshphysical_vert:M1,meshphysical_frag:b1,meshtoon_vert:S1,meshtoon_frag:E1,points_vert:w1,points_frag:T1,shadow_vert:A1,shadow_frag:R1,sprite_vert:C1,sprite_frag:I1},Qr=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Qi});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=Ve),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new Se(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===li||t.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _l(i,t,e){return new Qr(i,{minFilter:ci,generateMipmaps:t,type:In,colorSpace:fr,depthBuffer:e})}function Ys(i,t,e){return new nn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:sn,blending:Qi,depthTest:!1,depthWrite:!1})}function Rf(i){return Ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(i){return Ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var P1=256,If=256,L1=512,dh=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dl(6/r),16),P1),o=Math.min(2*a,If),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_l(a,!1,!1),n.texture.minFilter=Ve);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=N1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===li||t.mapping===Ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dl(s),If),L1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function N1(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},qn={basic:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:$e([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:$e([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Gt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:$e([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:$e([At.points,At.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:$e([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:$e([At.common,At.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:$e([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:$e([At.sprite,At.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:$e([At.common,At.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:$e([At.lights,At.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};qn.physical={uniforms:$e([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ml={r:0,b:0,g:0},D1=new le,Kf=new jt;Kf.set(-1,0,0,0,1,0,0,0,1);function U1(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,x=null;function v(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let g=w.mapping;(g===li||g===Ai||g===Gr||g===Vr)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(A):w=t.get(w)}return w}function p(A){let w=A.background,g=d.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(A,g));let b=A.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==b){let O=w.image;if(!(O&&(w.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;x===null&&(x=new dh(i)),g.renderTarget=x.fromTexture(w,b,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(A){let w=!1,g=v(A);g===null?S(a,o):g&&g.isColor&&(S(g,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,w){let g=v(w);g&&g.isCubeTexture?(c===void 0&&(c=new Se(new bi(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:es(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=fe.getTransfer(g.colorSpace)!==_e,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Se(new Rn(2,2),new nn({name:"BackgroundMaterial",uniforms:es(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=fe.getTransfer(g.colorSpace)!==_e,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,w){A.getRGB(ml,nh(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:m,addToRenderList:y,dispose:M}}function F1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,P,C,_,D){let L=!1,U=f(R,_,C,P);r!==U&&(r=U,c(r.object)),L=d(R,_,C,D),L&&x(R,_,C,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,M(R,P,C,_),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,P,C,_){let D=_.wireframe===!0,L=n[P.id];L===void 0&&(L={},n[P.id]=L);let U=R.isInstancedMesh===!0?R.id:0,k=L[U];k===void 0&&(k={},L[U]=k);let F=k[C.id];F===void 0&&(F={},k[C.id]=F);let H=F[D];return H===void 0&&(H=u(l()),F[D]=H),H}function u(R){let P=[],C=[],_=[];for(let D=0;D<e;D++)P[D]=0,C[D]=0,_[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:_,object:R,attributes:{},index:null}}function d(R,P,C,_){let D=r.attributes,L=P.attributes,U=0,k=C.getAttributes();for(let F in k)if(k[F].location>=0){let $=D[F],it=L[F];if(it===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(it=R.instanceColor)),$===void 0||$.attribute!==it||it&&$.data!==it.data)return!0;U++}return r.attributesNum!==U||r.index!==_}function x(R,P,C,_){let D={},L=P.attributes,U=0,k=C.getAttributes();for(let F in k)if(k[F].location>=0){let $=L[F];$===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let it={};it.attribute=$,$&&$.data&&(it.data=$.data),D[F]=it,U++}r.attributes=D,r.attributesNum=U,r.index=_}function v(){let R=r.newAttributes;for(let P=0,C=R.length;P<C;P++)R[P]=0}function p(R){m(R,0)}function m(R,P){let C=r.newAttributes,_=r.enabledAttributes,D=r.attributeDivisors;C[R]=1,_[R]===0&&(i.enableVertexAttribArray(R),_[R]=1),D[R]!==P&&(i.vertexAttribDivisor(R,P),D[R]=P)}function y(){let R=r.newAttributes,P=r.enabledAttributes;for(let C=0,_=P.length;C<_;C++)P[C]!==R[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function S(R,P,C,_,D,L,U){U===!0?i.vertexAttribIPointer(R,P,C,D,L):i.vertexAttribPointer(R,P,C,_,D,L)}function M(R,P,C,_){v();let D=_.attributes,L=C.getAttributes(),U=P.defaultAttributeValues;for(let k in L){let F=L[k];if(F.location>=0){let H=D[k];if(H===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let $=H.normalized,it=H.itemSize,lt=t.get(H);if(lt===void 0)continue;let Y=lt.buffer,nt=lt.type,St=lt.bytesPerElement,Tt=nt===i.INT||nt===i.UNSIGNED_INT||H.gpuType===Io;if(H.isInterleavedBufferAttribute){let dt=H.data,Mt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Zt=H.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Vt=0;Vt<F.locationSize;Vt++)m(F.location+Vt,dt.meshPerAttribute);R.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Vt=0;Vt<F.locationSize;Vt++)p(F.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Vt=0;Vt<F.locationSize;Vt++)S(F.location+Vt,it/F.locationSize,nt,$,Mt*St,(Zt+it/F.locationSize*Vt)*St,Tt)}else{if(H.isInstancedBufferAttribute){for(let dt=0;dt<F.locationSize;dt++)m(F.location+dt,H.meshPerAttribute);R.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let dt=0;dt<F.locationSize;dt++)p(F.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let dt=0;dt<F.locationSize;dt++)S(F.location+dt,it/F.locationSize,nt,$,it*St,it/F.locationSize*dt*St,Tt)}}else if(U!==void 0){let $=U[k];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(F.location,$);break;case 3:i.vertexAttrib3fv(F.location,$);break;case 4:i.vertexAttrib4fv(F.location,$);break;default:i.vertexAttrib1fv(F.location,$)}}}}y()}function A(){O();for(let R in n){let P=n[R];for(let C in P){let _=P[C];for(let D in _){let L=_[D];for(let U in L)h(L[U].object),delete L[U];delete _[D]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let C in P){let _=P[C];for(let D in _){let L=_[D];for(let U in L)h(L[U].object),delete L[U];delete _[D]}}delete n[R.id]}function g(R){for(let P in n){let C=n[P];for(let _ in C){let D=C[_];if(D[R.id]===void 0)continue;let L=D[R.id];for(let U in L)h(L[U].object),delete L[U];delete D[R.id]}}}function b(R){for(let P in n){let C=n[P],_=R.isInstancedMesh===!0?R.id:0,D=C[_];if(D!==void 0){for(let L in D){let U=D[L];for(let k in U)h(U[k].object),delete U[k];delete D[L]}delete C[_],Object.keys(C).length===0&&delete n[P]}}}function O(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function O1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Pn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==an&&g!==pn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:w}}function B1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,S=y*4,M=m.clippingState||null;l.value=M,M=h(x,u,S,d);for(let A=0;A!==S;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,x){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,x!==!0||p===null){let m=d+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=d;S!==v;++S,M+=4)a.copy(f[S]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Pf=256,k1=3,H1=20,Jf=256,Qf=16,G1=3,V1=new V,W1=new Gt,yl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=V1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(W1));let p=new Bs(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pf,dl(t))}_fromTexture(t,e){t.mapping===li||t.mapping===Ai?this._setSize(t.image.length===0?Pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_l(t,!1,!1),n=Math.log2(t)-k1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=X1(),this._integrationMaterial=q1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-G1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function X1(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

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
	`)}function q1(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Y1(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H1}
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
	`)}function $1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Gr||d===Vr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new Qr(x.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===Gr||d===Vr,v=d===li||d===Ai;if(x||v){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new yl(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return x&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new yl(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Gr?u.mapping=li:d===Vr&&(u.mapping=Ai),u}function l(u){let d=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Z1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function K1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(x){let v=x.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function f(x){let v=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,S=p.count>=65535?Vi:_r,M=new S(Math.ceil(y/3)*6,1),A=M.array;if(v!==null){let g=v.array;m=v.version;for(let b=0,O=0;b<y;b+=3){let I=g[b+0],R=g[b+1],P=g[b+2];A[O++]=I,A[O++]=R,A[O++]=R,A[O++]=P,A[O++]=P,A[O++]=I}}else{m=p.version;for(let g=0,b=0;g<y;g+=3){let O=g+0,I=g+1,R=g+2;A[b++]=O,A[b++]=I,A[b++]=I,A[b++]=R,A[b++]=R,A[b++]=O}}M.version=m;let w=r.get(x);w&&t.remove(w),r.set(x,M)}function u(x){let v=r.get(x);if(v){let p=x.index;p!==null&&v.version<p.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function J1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j1(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let O=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*f),g=new gr(w,M,A,f);g.type=pn,g.needsUpdate=!0;let b=S*4;for(let I=0;I<f;I++){let R=p[I],P=m[I],C=y[I],_=M*A*4*I;for(let D=0;D<R.count;D++){let L=D*b;d===!0&&(s.fromBufferAttribute(R,D),w[_+L+0]=s.x,w[_+L+1]=s.y,w[_+L+2]=s.z,w[_+L+3]=0),x===!0&&(s.fromBufferAttribute(P,D),w[_+L+4]=s.x,w[_+L+5]=s.y,w[_+L+6]=s.z,w[_+L+7]=0),v===!0&&(s.fromBufferAttribute(C,D),w[_+L+8]=s.x,w[_+L+9]=s.y,w[_+L+10]=s.z,w[_+L+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new ft(M,A)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function tg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var eg={[Fc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Hr]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function ng(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let f=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Se(h,f),d=new Br(-1,1,1,-1,0,1),x=null,v=null,p=!1,m,y=null,S=[],M=!1,A=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let b=0;b<S.length;b++){let O=S[b];O.setSize&&O.setSize(w,g)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let g=a.width,b=a.height;S.length>0&&o===null&&(o=new tn(g,b,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new tn(g,b,{type:In,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&S.some(I=>I.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new ai(g,b),r===!0&&(c.format=Wn,c.type=ts)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(g,b),O&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,g){if(p||w.toneMapping===Vn&&S.length===0)return!1;if(y=g,g!==null){let b=g.width,O=g.height;(a.width!==b||a.height!==O)&&this.setSize(b,O)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Vn,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,p=!0;let g=performance.now(),b=(g-A)/1e3;A=g;let O=a,I=o;for(let R=0;R<S.length;R++){let P=S[R];P.enabled!==!1&&(P.render(w,I,O,b),P.needsSwap!==!1&&(O=I,I=I===o?l:o))}if(x!==w.outputColorSpace||v!==w.toneMapping){x=w.outputColorSpace,v=w.toneMapping,f.defines={},fe.getTransfer(x)===_e&&(f.defines.SRGB_TRANSFER="");let R=eg[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,w.setRenderTarget(y),w.render(u,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var jf=new je,td=new ai(1,1),ed=new Sr(1),nd=new gr,id=new no,sd=new br,Lf=[],Nf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ml(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),Oe(e,n)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),Oe(e,n)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),Oe(e,n)}}function hg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function bl(i){return i.version===0&&(i.compareFunction=Qc,i.needsUpdate=!0),i}function _g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bl(td):r=jf,e.setTexture2D(t||r,s)}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||id,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bl(ed):r=sd,e.setTextureCube(t||r,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nd,s)}function bg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return fg;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return Mg}}function Sg(i,t){i.uniform1fv(this.addr,t)}function Eg(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function wg(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function Tg(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function Ag(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rg(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cg(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ig(i,t){i.uniform1iv(this.addr,t)}function Pg(i,t){i.uniform2iv(this.addr,t)}function Lg(i,t){i.uniform3iv(this.addr,t)}function Ng(i,t){i.uniform4iv(this.addr,t)}function Dg(i,t){i.uniform1uiv(this.addr,t)}function Ug(i,t){i.uniform2uiv(this.addr,t)}function Fg(i,t){i.uniform3uiv(this.addr,t)}function Og(i,t){i.uniform4uiv(this.addr,t)}function zg(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bl(td):a=jf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bg(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||id,r[a])}function kg(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bl(ed):a=sd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Hg(i,t,e){let n=this.cache,s=t.length,r=Ml(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nd,r[a])}function Gg(i){switch(i){case 5126:return Sg;case 35664:return Eg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Ng;case 5125:return Dg;case 36294:return Ug;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Hg}}var ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}},mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function Vg(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Of(e,c===void 0?new ph(o,i,t):new mh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new gh(o),Of(e,f)),e=f}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wg=37297,Xg=0;function qg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Bf=new jt;function Yg(i){fe._getMatrix(Bf,fe.workingColorSpace,i);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case dr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qg(i.getShaderSource(t),o)}else return r}function $g(i,t){let e=Yg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zg={[Fc]:"Linear",[Oc]:"Reinhard",[zc]:"Cineon",[Hr]:"ACESFilmic",[kc]:"AgX",[Hc]:"Neutral",[Bc]:"Custom"};function Kg(i,t){let e=Zg[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new V;function Jg(){fe.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function jg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Jr(i){return i!==""}function Hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(e2,n2)}function n2(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xh(e)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(i){return i.replace(i2,s2)}function s2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var r2={[Ji]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function a2(i){return r2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o2={[Ai]:"ENVMAP_MODE_REFRACTION"};function l2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c2={[Ro]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function h2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c2[i.combine]||"ENVMAP_BLENDING_NONE"}function u2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l2(e),f=h2(e),u=Qg(e),d=jg(r),x=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Jr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(v=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,$g("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),a=xh(a),a=Hf(a,e),a=Gf(a,e),o=xh(o),o=Hf(o,e),o=Gf(o,e),a=Vf(a),o=Vf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+v+a,S=m+p+o,M=zf(s,s.VERTEX_SHADER,y),A=zf(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(I){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(A)||"",_=R.trim(),D=P.trim(),L=C.trim(),U=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,A);else{let F=kf(s,M,"vertex"),H=kf(s,A,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+_+`
`+F+`
`+H)}else _!==""?Jt("WebGLProgram: Program Info Log:",_):(D===""||L==="")&&(k=!1);k&&(I.diagnostics={runnable:U,programLog:_,vertexShader:{log:D,prefix:v},fragmentShader:{log:L,prefix:p}})}s.deleteShader(M),s.deleteShader(A),g=new qs(s,x),b=t2(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,Wg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var f2=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yh(t),e.set(t,n)),n}},yh=class{constructor(t){this.id=f2++,this.code=t,this.usedTimes=0}};function d2(i){return i===Ri||i===$r||i===Zr}function p2(i,t,e,n,s,r){let a=new Is,o=new _h,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,O,I,R,P){let C=I.fog,_=R.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=t.get(g.envMap||D,L),k=u[g.type],F=n.precision;g.precision!==null&&(F=n.getMaxPrecision(g.precision),F!==g.precision&&Jt("WebGLProgram.getParameters:",g.precision,"not supported, using",F,"instead."));let H=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,$=H!==void 0?H.length:0,it=0;_.morphAttributes.position!==void 0&&(it=1),_.morphAttributes.normal!==void 0&&(it=2),_.morphAttributes.color!==void 0&&(it=3);let lt,Y,nt,St;if(k){let wt=qn[k];lt=wt.vertexShader,Y=wt.fragmentShader}else{lt=g.vertexShader,Y=g.fragmentShader;let wt=o.getVertexShaderStage(g),re=o.getFragmentShaderStage(g);o.update(g,wt,re),nt=wt.id,St=re.id}let Tt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Mt=R.isInstancedMesh===!0,Zt=R.isBatchedMesh===!0,Vt=!!g.map,ne=!!g.matcap,se=!!U,j=se&&U.isPMREMTexture===!0,st=!!g.aoMap,et=!!g.lightMap,ht=!!g.bumpMap&&g.wireframe===!1,ct=!!g.normalMap,It=!!g.displacementMap,bt=!!g.emissiveMap,Rt=!!g.metalnessMap,kt=!!g.roughnessMap,Dt=g.anisotropy>0,B=g.clearcoat>0,ge=g.diffuseRoughness>0,te=g.dispersion>0,pe=g.retroreflectivity>0,ut=g.iridescence>0,Re=g.sheen>0,$t=g.transmission>0,ee=Dt&&!!g.anisotropyMap,N=B&&!!g.clearcoatMap,E=B&&!!g.clearcoatNormalMap,W=B&&!!g.clearcoatRoughnessMap,rt=ge&&!!g.diffuseRoughnessMap,tt=ut&&!!g.iridescenceMap,mt=ut&&!!g.iridescenceThicknessMap,xt=Re&&!!g.sheenColorMap,J=Re&&!!g.sheenRoughnessMap,Q=!!g.specularMap,gt=!!g.specularColorMap,Ut=!!g.specularIntensityMap,z=$t&&!!g.transmissionMap,K=$t&&!!g.thicknessMap,at=!!g.gradientMap,pt=!!g.alphaMap,vt=g.alphaTest>0,Et=!!g.alphaHash,Kt=!!g.extensions,ot=Vn;g.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let ie=j?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ht={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:lt,fragmentShader:Y,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:St,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:F,batching:Zt,batchingColor:Zt&&R._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&R.instanceColor!==null,instancingMorph:Mt&&R.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Vt,matcap:ne,envMap:se,envMapMode:se&&U.mapping,envMapPMREM:j,envMapMaxLod:j?ie.length-1:null,envMapSize:j?ie[0].width:null,aoMap:st,lightMap:et,bumpMap:ht,normalMap:ct,displacementMap:It,emissiveMap:bt,normalMapObjectSpace:ct&&g.normalMapType===af,normalMapTangentSpace:ct&&g.normalMapType===fl,packedNormalMap:ct&&g.normalMapType===fl&&d2(g.normalMap.format),metalnessMap:Rt,roughnessMap:kt,anisotropy:Dt,anisotropyMap:ee,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:ge,diffuseRoughnessMap:rt,dispersion:te,retroreflection:pe,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:mt,sheen:Re,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:gt,specularIntensityMap:Ut,transmission:$t,transmissionMap:z,thicknessMap:K,gradientMap:at,opaque:g.transparent===!1&&g.blending===Hs&&g.alphaToCoverage===!1,alphaMap:pt,alphaTest:vt,alphaHash:Et,combine:g.combine,mapUv:Vt&&d(g.map.channel),aoMapUv:st&&d(g.aoMap.channel),lightMapUv:et&&d(g.lightMap.channel),bumpMapUv:ht&&d(g.bumpMap.channel),normalMapUv:ct&&d(g.normalMap.channel),displacementMapUv:It&&d(g.displacementMap.channel),emissiveMapUv:bt&&d(g.emissiveMap.channel),metalnessMapUv:Rt&&d(g.metalnessMap.channel),roughnessMapUv:kt&&d(g.roughnessMap.channel),anisotropyMapUv:ee&&d(g.anisotropyMap.channel),clearcoatMapUv:N&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(g.sheenRoughnessMap.channel),specularMapUv:Q&&d(g.specularMap.channel),specularColorMapUv:gt&&d(g.specularColorMap.channel),specularIntensityMapUv:Ut&&d(g.specularIntensityMap.channel),transmissionMapUv:z&&d(g.transmissionMap.channel),thicknessMapUv:K&&d(g.thicknessMap.channel),alphaMapUv:pt&&d(g.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ct||Dt),vertexNormals:!!_.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!_.attributes.uv&&(Vt||pt),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||_.attributes.normal===void 0&&ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:it,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Vt&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===_e,decodeVideoTextureEmissive:bt&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===_e,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===yn,flipSided:g.side===sn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)b.push(O),b.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(p(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let b=u[g.type],O;if(b){let I=qn[b];O=wf.clone(I.uniforms)}else O=g.uniforms;return O}function S(g,b){let O=h.get(b);return O!==void 0?++O.usedTimes:(O=new u2(i,b,g,s),c.push(O),h.set(b,O)),O}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function m2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,x,v,p,m){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:x,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=x,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=p,y.group=m),t++,y}function l(u,d,x,v,p,m,y){y.reversedDepth===!0&&(p=-p);let S=o(u,d,x,v,p,m);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):e.push(S)}function c(u,d,x,v,p,m){let y=o(u,d,x,v,p,m);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||g2),n.length>1&&n.sort(d||Xf),s.length>1&&s.sort(d||Xf)}function f(){for(let u=t,d=i.length;u<d;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function x2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qf,i.set(n,[a])):s>=r.length?(a=new qf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function _2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Gt};break;case"SpotLight":e={position:new V,direction:new V,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function y2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v2=0;function M2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b2(i){let t=new _2,e=y2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new le,a=new le;function o(c){let h=0,f=0,u=0,d=0,x=0,v=0,p=0,m=0,y=0,S=0,M=0,A=0,w=0,g=0,b=0,O=0;c.sort(M2);for(let R=0,P=c.length;R<P;R++){let C=c[R],_=C.color,D=C.intensity,L=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ri?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=_.r*D,f+=_.g*D,u+=_.b*D;else if(C.isSunLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,H=e.get(C);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[x]=H,n.sunShadowMap[x]=U;let $=F.getViewportCount();for(let it=0;it<$;it++)n.sunShadowMatrix[v+it]=F.getMatrix(it),n.sunShadowCascade[v+it]=F._cascadeData[it];v+=$,x++}n.sun[d]=k,d++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,H=e.get(C);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=C.shadow.matrix,A++}n.directional[p]=k,p++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(_).multiplyScalar(D),k.distance=L,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[y]=k;let F=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,F.updateMatrices(C),C.castShadow&&O++),n.spotLightMatrix[y]=F.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=U,g++}y++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(_).multiplyScalar(D),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=k,S++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let F=C.shadow,H=e.get(C);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,H.shadowCameraNear=F.camera.near,H.shadowCameraFar=F.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=k,m++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(D),k.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[M]=k,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==x||I.numDirectionalShadows!==A||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-O,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=O,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=y,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=x,I.numDirectionalShadows=A,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=b,n.version=v2++)}function l(c,h){let f=0,u=0,d=0,x=0,v=0,p=0,m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(M.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Yf(i){let t=new b2(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yf(i),t.set(s,[o])):r>=a.length?(o=new Yf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var E2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w2=`uniform sampler2D shadow_pass;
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
}`,T2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],A2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],$f=new le,Kr=new V,fh=new V;function R2(i,t,e){let n=new Mi,s=new ft,r=new ft,a=new ye,o=new po,l=new mo,c={},h=e.maxTextureSize,f={[Gn]:sn,[sn]:Gn,[yn]:yn},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:E2,fragmentShader:w2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Ae;x.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Se(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let m=this.type;this.render=function(w,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Fu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let O=i.getRenderTarget(),I=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Qi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&g.traverse(function(_){_.material&&(Array.isArray(_.material)?_.material.forEach(D=>D.needsUpdate=!0):_.material.needsUpdate=!0)});for(let _=0,D=w.length;_<D;_++){let L=w[_],U=L.shadow;if(U===void 0){Jt("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let k=U.getFrameExtents();s.multiply(k),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,U.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||C===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ks){if(L.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new tn(s.x,s.y,{format:Ri,type:In,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new ai(s.x,s.y,pn),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=zn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ie,U.map.depthTexture.magFilter=Ie}else L.isPointLight?(U.map=new Qr(s.x),U.map.depthTexture=new Sr(s.x,Cn)):(U.map=new tn(s.x,s.y),U.map.depthTexture=new ai(s.x,s.y,Cn)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=zn,this.type===Ji?(U.map.depthTexture.compareFunction=F?Jc:Kc,U.map.depthTexture.minFilter=Ve,U.map.depthTexture.magFilter=Ve):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ie,U.map.depthTexture.magFilter=Ie);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let H=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();L.isPointLight!==!0&&U.updateMatrices(L,b);let $=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let it=0;it<H;it++){let lt=U.getCamera(it);if(L.isPointLight){let Y=U.camera,nt=U.matrix,St=L.distance||Y.far;St!==Y.far&&(Y.far=St,Y.updateProjectionMatrix()),Kr.setFromMatrixPosition(L.matrixWorld),Y.position.copy(Kr),fh.copy(Y.position),fh.add(T2[it]),Y.up.copy(A2[it]),Y.lookAt(fh),Y.updateMatrixWorld(),nt.makeTranslation(-Kr.x,-Kr.y,-Kr.z),$f.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix($f,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,it),i.clear();else{it===0&&(i.setRenderTarget(U.map),i.clear());let Y=U.getViewport(it);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(a)}n=U.getFrustum(it),M(g,b,lt,L,$,this.type)}U.isPointLightShadow!==!0&&this.type===ks&&y(U,b),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(O,I,R)};function y(w,g){let b=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new tn(s.x,s.y,{format:Ri,type:In}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,b,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,b,d,v,null)}function S(w,g,b,O){let I=null,R=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)I=R;else if(I=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let P=I.uuid,C=g.uuid,_=c[P];_===void 0&&(_={},c[P]=_);let D=_[C];D===void 0&&(D=I.clone(),_[C]=D,g.addEventListener("dispose",A)),I=D}if(I.visible=g.visible,I.wireframe=g.wireframe,O===ks?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:f[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let P=i.properties.get(I);P.light=b}return I}function M(w,g,b,O,I,R){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===ks)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let _=t.update(w),D=w.material;if(Array.isArray(D)){let L=_.groups;for(let U=0,k=L.length;U<k;U++){let F=L[U],H=D[F.materialIndex];if(H&&H.visible){let $=S(w,H,O,R);w.onBeforeShadow(i,w,g,b,_,$,F),i.renderBufferDirect(b,null,_,$,w,F),w.onAfterShadow(i,w,g,b,_,$,F)}}}else if(D.visible){let L=S(w,D,O,R);w.onBeforeShadow(i,w,g,b,_,L,null),i.renderBufferDirect(b,null,_,L,w,null),w.onAfterShadow(i,w,g,b,_,L,null)}}let C=w.children;for(let _=0,D=C.length;_<D;_++)M(C[_],g,b,O,I,R)}function A(w){w.target.removeEventListener("dispose",A);for(let b in c){let O=c[b],I=w.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function C2(i,t){function e(){let z=!1,K=new ye,at=null,pt=new ye(0,0,0,0);return{setMask:function(vt){at!==vt&&!z&&(i.colorMask(vt,vt,vt,vt),at=vt)},setLocked:function(vt){z=vt},setClear:function(vt,Et,Kt,ot,ie){ie===!0&&(vt*=ot,Et*=ot,Kt*=ot),K.set(vt,Et,Kt,ot),pt.equals(K)===!1&&(i.clearColor(vt,Et,Kt,ot),pt.copy(K))},reset:function(){z=!1,at=null,pt.set(-1,0,0,0)}}}function n(){let z=!1,K=!1,at=null,pt=null,vt=null;return{setReversed:function(Et){if(K!==Et){let Kt=t.get("EXT_clip_control");Et?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),K=Et;let ot=vt;vt=null,this.setClear(ot)}},getReversed:function(){return K},setTest:function(Et){Et?dt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Et){at!==Et&&!z&&(i.depthMask(Et),at=Et)},setFunc:function(Et){if(K&&(Et=gf[Et]),pt!==Et){switch(Et){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Et}},setLocked:function(Et){z=Et},setClear:function(Et){vt!==Et&&(vt=Et,K&&(Et=1-Et),i.clearDepth(Et))},reset:function(){z=!1,at=null,pt=null,vt=null,K=!1}}}function s(){let z=!1,K=null,at=null,pt=null,vt=null,Et=null,Kt=null,ot=null,ie=null;return{setTest:function(Ht){z||(Ht?dt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Ht){K!==Ht&&!z&&(i.stencilMask(Ht),K=Ht)},setFunc:function(Ht,wt,re){(at!==Ht||pt!==wt||vt!==re)&&(i.stencilFunc(Ht,wt,re),at=Ht,pt=wt,vt=re)},setOp:function(Ht,wt,re){(Et!==Ht||Kt!==wt||ot!==re)&&(i.stencilOp(Ht,wt,re),Et=Ht,Kt=wt,ot=re)},setLocked:function(Ht){z=Ht},setClear:function(Ht){ie!==Ht&&(i.clearStencil(Ht),ie=Ht)},reset:function(){z=!1,K=null,at=null,pt=null,vt=null,Et=null,Kt=null,ot=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],v=null,p=!1,m=null,y=null,S=null,M=null,A=null,w=null,g=null,b=new Gt(0,0,0),O=0,I=!1,R=null,P=null,C=null,_=null,D=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=k>=2);let H=null,$={},it=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),Y=new ye().fromArray(it),nt=new ye().fromArray(lt);function St(z,K,at,pt){let vt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(z,Et),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<at;Kt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(K+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Et}let Tt={};Tt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Ts),ct(!1),It(Pc),dt(i.CULL_FACE),et(Qi);function dt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Mt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Zt(z,K){return z===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[z]===K?!1:(i.bindFramebuffer(z,K),u[z]=K,!0)}function Vt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),u[z]||null}function ne(z,K){let at=x,pt=!1;if(z){at=d.get(K),at===void 0&&(at=[],d.set(K,at));let vt=z.textures;if(at.length!==vt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Kt=vt.length;Et<Kt;Et++)at[Et]=i.COLOR_ATTACHMENT0+Et;at.length=vt.length,pt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,pt=!0);pt&&i.drawBuffers(at)}function se(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let j={[ji]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[Bu]:i.FUNC_REVERSE_SUBTRACT};j[ku]=i.MIN,j[Hu]=i.MAX;let st={[Gu]:i.ZERO,[Vu]:i.ONE,[Wu]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[$u]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function et(z,K,at,pt,vt,Et,Kt,ot,ie,Ht){if(z===Qi){p===!0&&(Mt(i.BLEND),p=!1);return}if(p===!1&&(dt(i.BLEND),p=!0),z!==Ou){if(z!==m||Ht!==I){if((y!==ji||A!==ji)&&(i.blendEquation(i.FUNC_ADD),y=ji,A=ji),Ht)switch(z){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",z);break}else switch(z){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",z);break}S=null,M=null,w=null,g=null,b.set(0,0,0),O=0,m=z,I=Ht}return}vt=vt||K,Et=Et||at,Kt=Kt||pt,(K!==y||vt!==A)&&(i.blendEquationSeparate(j[K],j[vt]),y=K,A=vt),(at!==S||pt!==M||Et!==w||Kt!==g)&&(i.blendFuncSeparate(st[at],st[pt],st[Et],st[Kt]),S=at,M=pt,w=Et,g=Kt),(ot.equals(b)===!1||ie!==O)&&(i.blendColor(ot.r,ot.g,ot.b,ie),b.copy(ot),O=ie),m=z,I=!1}function ht(z,K){z.side===yn?Mt(i.CULL_FACE):dt(i.CULL_FACE);let at=z.side===sn;K&&(at=!at),ct(at),z.blending===Hs&&z.transparent===!1?et(Qi):et(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let pt=z.stencilWrite;o.setTest(pt),pt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(z){R!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),R=z)}function It(z){z!==Du?(dt(i.CULL_FACE),z!==P&&(z===Pc?i.cullFace(i.BACK):z===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),P=z}function bt(z){z!==C&&(U&&i.lineWidth(z),C=z)}function Rt(z,K,at){z?(dt(i.POLYGON_OFFSET_FILL),(_!==K||D!==at)&&(_=K,D=at,a.getReversed()&&(K=-K,at=-at),i.polygonOffset(K,at))):Mt(i.POLYGON_OFFSET_FILL)}function kt(z){z?dt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Dt(z){z===void 0&&(z=i.TEXTURE0+L-1),H!==z&&(i.activeTexture(z),H=z)}function B(z,K,at){at===void 0&&(H===null?at=i.TEXTURE0+L-1:at=H);let pt=$[at];pt===void 0&&(pt={type:void 0,texture:void 0},$[at]=pt),(pt.type!==z||pt.texture!==K)&&(H!==at&&(i.activeTexture(at),H=at),i.bindTexture(z,K||Tt[z]),pt.type=z,pt.texture=K)}function ge(){let z=$[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function ut(){try{i.texSubImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Re(){try{i.texSubImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function N(){try{i.texStorage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function E(){try{i.texStorage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function W(){try{i.texImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function rt(){try{i.texImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function tt(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function mt(z,K){f[z]!==K&&(i.pixelStorei(z,K),f[z]=K)}function xt(z){Y.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Y.copy(z))}function J(z){nt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),nt.copy(z))}function Q(z,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let pt=at.get(z);pt===void 0&&(pt=i.getUniformBlockIndex(K,z.name),i.uniformBlockBinding(K,pt,pt),at.set(z,pt))}function gt(z,K,at){let vt=c.get(K).get(z);l[vt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,at),l[vt]=at)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,$={},u={},l={},d=new WeakMap,x=[],v=null,p=!1,m=null,y=null,S=null,M=null,A=null,w=null,g=null,b=new Gt(0,0,0),O=0,I=!1,R=null,P=null,C=null,_=null,D=null,Y.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Mt,bindFramebuffer:Zt,getBoundFramebuffer:Vt,drawBuffers:ne,useProgram:se,setBlending:et,setMaterial:ht,setFlipSided:ct,setCullFace:It,setLineWidth:bt,setPolygonOffset:Rt,setScissorTest:kt,activeTexture:Dt,bindTexture:B,unbindTexture:ge,compressedTexImage2D:te,compressedTexImage3D:pe,texImage2D:W,texImage3D:rt,pixelStorei:mt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:N,texStorage3D:E,texSubImage2D:ut,texSubImage3D:Re,compressedTexSubImage2D:$t,compressedTexSubImage3D:ee,scissor:xt,viewport:J,reset:Ut}}function I2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,v=new FinalizationRegistry(N=>x.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,E){return p?new OffscreenCanvas(N,E):pr("canvas")}function y(N,E,W){let rt=1,tt=ee(N);if((tt.width>W||tt.height>W)&&(rt=W/Math.max(tt.width,tt.height)),rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let mt=Math.floor(rt*tt.width),xt=Math.floor(rt*tt.height);u===void 0&&(u=m(mt,xt));let J=E?m(mt,xt):u;return J.width=mt,J.height=xt,J.getContext("2d").drawImage(N,0,0,mt,xt),Jt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+mt+"x"+xt+")."),J}else return"data"in N&&Jt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),N;return N}function S(N){return N.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,E,W,rt,tt,mt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=E;if(E===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),W===i.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),E===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),W===i.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),W===i.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),E===i.RGBA){let Q=mt?dr:fe.getTransfer(tt);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Q===_e?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),W===i.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(N,E){let W;return N?E===null||E===Cn||E===ts?W=i.DEPTH24_STENCIL8:E===pn?W=i.DEPTH32F_STENCIL8:E===Vs&&(W=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Cn||E===ts?W=i.DEPTH_COMPONENT24:E===pn?W=i.DEPTH_COMPONENT32F:E===Vs&&(W=i.DEPTH_COMPONENT16),W}function b(N,E){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ie&&N.minFilter!==Ve?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function O(N){let E=new WeakRef(N);n.get(N).__ref=E,x.add(E),v.register(N,E,E)}function I(N){let E=n.get(N).__ref;E!==void 0&&(x.delete(E),v.unregister(E))}function R(N){C(N.target)}function P(N){_(N.target)}function C(N){N.removeEventListener("dispose",R),I(N),L(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function _(N){N.removeEventListener("dispose",P),I(N),k(N)}function D(){for(let N of x){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?_(E):C(E))}x.clear(),f.clear()}function L(N){let E=n.get(N);if(E.__webglInit===void 0)return;let W=N.source,rt=d.get(W);if(rt){let tt=rt[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&U(N),Object.keys(rt).length===0&&d.delete(W)}n.remove(N)}function U(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let W=N.source,rt=d.get(W);delete rt[E.__cacheKey],a.memory.textures--}function k(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&C(W),N.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let mt=0;mt<E.__webglFramebuffer[tt].length;mt++)i.deleteFramebuffer(E.__webglFramebuffer[tt][mt]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=N.textures;for(let tt=0,mt=rt.length;tt<mt;tt++){let xt=n.get(rt[tt]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(rt[tt])}n.remove(N)}let F=0;function H(){F=0}function $(){return F}function it(N){F=N}function lt(){let N=F;return N>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,N}function Y(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function nt(N,E){let W=n.get(N);if(N.isVideoTexture&&Re(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let rt=N.image;if(rt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(W,N,E);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function St(N,E){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){et(W,N,E);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Tt(N,E){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){et(W,N,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function dt(N,E){let W=n.get(N);if(N.version>0&&W.__version!==N.version){ht(W,N,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Mt={[Ka]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},Zt={[Ie]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[Vc]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},Vt={[lf]:i.NEVER,[Qc]:i.ALWAYS,[cf]:i.LESS,[Kc]:i.LEQUAL,[hf]:i.EQUAL,[Jc]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function ne(N,E){let W=E.magFilter,rt=E.minFilter;if(E.type===pn&&E.format!==zn&&E.format!==Wn&&t.has("OES_texture_float_linear")===!1&&((W!==Ie||rt!==Ie&&rt!==Co)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ie,rt=rt!==Ie&&rt!==Ve&&E.mipmaps.length>0?Co:Ie),i.texParameteri(N,i.TEXTURE_WRAP_S,Mt[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Mt[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Mt[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Zt[W]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Zt[rt]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ie||E.minFilter!==Vc&&E.minFilter!==ci||E.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function se(N,E){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",R),O(E));let rt=E.source,tt=d.get(rt);tt===void 0&&(tt={},d.set(rt,tt));let mt=Y(E);if(mt!==N.__cacheKey){tt[mt]===void 0&&(tt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),tt[mt].usedTimes++;let xt=tt[N.__cacheKey];xt!==void 0&&(tt[N.__cacheKey].usedTimes--,xt.usedTimes===0&&U(E)),N.__cacheKey=mt,N.__webglTexture=tt[mt].texture}return W}function j(N,E,W){return Math.floor(Math.floor(N/W)/E)}function st(N,E,W,rt){let mt=N.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,rt,E.data);else{mt.sort((Ut,z)=>Ut.start-z.start);let xt=0;for(let Ut=1;Ut<mt.length;Ut++){let z=mt[xt],K=mt[Ut],at=z.start+z.count,pt=j(K.start,E.width,4),vt=j(z.start,E.width,4);K.start<=at+1&&pt===vt&&j(K.start+K.count-1,E.width,4)===pt?z.count=Math.max(z.count,K.start+K.count-z.start):(++xt,mt[xt]=K)}mt.length=xt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ut=0,z=mt.length;Ut<z;Ut++){let K=mt[Ut],at=Math.floor(K.start/4),pt=Math.ceil(K.count/4),vt=at%E.width,Et=Math.floor(at/E.width),Kt=pt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,vt,Et,Kt,ot,W,rt,E.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function et(N,E,W){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let tt=se(N,E),mt=E.source;e.bindTexture(rt,N.__webglTexture,i.TEXTURE0+W);let xt=n.get(mt);if(mt.version!==xt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=fe.getPrimaries(fe.workingColorSpace),ie=E.colorSpace===hi?null:fe.getPrimaries(E.colorSpace),Ht=E.colorSpace===hi||ot===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=y(E.image,!1,s.maxTextureSize);Q=$t(E,Q);let gt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type),z=w(E.internalFormat,gt,Ut,E.normalized,E.colorSpace,E.isVideoTexture);ne(rt,E);let K,at=E.mipmaps,pt=E.isVideoTexture!==!0,vt=xt.__version===void 0||tt===!0,Et=mt.dataReady,Kt=b(E,Q);if(E.isDepthTexture)z=g(E.format===Wn,E.type),vt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,z,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,z,Q.width,Q.height,0,gt,Ut,null));else if(E.isDataTexture)if(at.length>0){pt&&vt&&e.texStorage2D(i.TEXTURE_2D,Kt,z,at[0].width,at[0].height);for(let ot=0,ie=at.length;ot<ie;ot++)K=at[ot],pt?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,gt,Ut,K.data):e.texImage2D(i.TEXTURE_2D,ot,z,K.width,K.height,0,gt,Ut,K.data);E.generateMipmaps=!1}else pt?(vt&&e.texStorage2D(i.TEXTURE_2D,Kt,z,Q.width,Q.height),Et&&st(E,Q,gt,Ut)):e.texImage2D(i.TEXTURE_2D,0,z,Q.width,Q.height,0,gt,Ut,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,z,at[0].width,at[0].height,Q.depth);for(let ot=0,ie=at.length;ot<ie;ot++)if(K=at[ot],E.format!==Pn)if(gt!==null)if(pt){if(Et)if(E.layerUpdates.size>0){let Ht=rh(K.width,K.height,E.format,E.type);for(let wt of E.layerUpdates){let re=K.data.subarray(wt*Ht/K.data.BYTES_PER_ELEMENT,(wt+1)*Ht/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,wt,K.width,K.height,1,gt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,gt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,z,K.width,K.height,Q.depth,0,K.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,K.width,K.height,Q.depth,gt,Ut,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,z,K.width,K.height,Q.depth,0,gt,Ut,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pt&&vt&&e.texStorage2D(i.TEXTURE_2D,Kt,z,at[0].width,at[0].height);for(let ot=0,ie=at.length;ot<ie;ot++)K=at[ot],E.format!==Pn?gt!==null?pt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,gt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,z,K.width,K.height,0,K.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K.width,K.height,gt,Ut,K.data):e.texImage2D(i.TEXTURE_2D,ot,z,K.width,K.height,0,gt,Ut,K.data)}else if(E.isDataArrayTexture)if(pt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,z,Q.width,Q.height,Q.depth),Et)if(E.layerUpdates.size>0){let ot=rh(Q.width,Q.height,E.format,E.type);for(let ie of E.layerUpdates){let Ht=Q.data.subarray(ie*ot/Q.data.BYTES_PER_ELEMENT,(ie+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,Q.width,Q.height,1,gt,Ut,Ht)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,Ut,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,Q.width,Q.height,Q.depth,0,gt,Ut,Q.data);else if(E.isData3DTexture)pt?(vt&&e.texStorage3D(i.TEXTURE_3D,Kt,z,Q.width,Q.height,Q.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,Ut,Q.data)):e.texImage3D(i.TEXTURE_3D,0,z,Q.width,Q.height,Q.depth,0,gt,Ut,Q.data);else if(E.isFramebufferTexture){if(vt)if(pt)e.texStorage2D(i.TEXTURE_2D,Kt,z,Q.width,Q.height);else{let ot=Q.width,ie=Q.height;for(let Ht=0;Ht<Kt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,z,ot,ie,0,gt,Ut,null),ot>>=1,ie>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),f.add(E),ot.onpaint=re=>{let Ne=re.changedElements;for(let vn of f)Ne.includes(vn.image)&&(vn.needsUpdate=!0)},ot.requestPaint();return}let ie;try{ie=ot.getElementImageDefaultSize(Q)}catch(re){if(re.name!=="InvalidStateError")throw re;ot.requestPaint();return}let Ht=Math.ceil(ie.width),wt=Math.ceil(ie.height);if(Ht===0||wt===0)return;(vt||N.__width!==Ht||N.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ht,N.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ht,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(pt&&vt){let ot=ee(at[0]);e.texStorage2D(i.TEXTURE_2D,Kt,z,ot.width,ot.height)}for(let ot=0,ie=at.length;ot<ie;ot++)K=at[ot],pt?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,gt,Ut,K):e.texImage2D(i.TEXTURE_2D,ot,z,gt,Ut,K);E.generateMipmaps=!1}else if(pt){if(vt){let ot=ee(Q);e.texStorage2D(i.TEXTURE_2D,Kt,z,ot.width,ot.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Ut,Q)}else e.texImage2D(i.TEXTURE_2D,0,z,gt,Ut,Q);S(E)&&E.mipmapsAutoUpdate===!0&&M(rt),xt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ht(N,E,W){if(E.image.length!==6)return;let rt=se(N,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let mt=n.get(tt);if(tt.version!==mt.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let xt=fe.getPrimaries(fe.workingColorSpace),J=E.colorSpace===hi?null:fe.getPrimaries(E.colorSpace),Q=E.colorSpace===hi||xt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ut=E.image[0]&&E.image[0].isDataTexture,z=[];for(let wt=0;wt<6;wt++)!gt&&!Ut?z[wt]=y(E.image[wt],!0,s.maxCubemapSize):z[wt]=Ut?E.image[wt].image:E.image[wt],z[wt]=$t(E,z[wt]);let K=z[0],at=r.convert(E.format,E.colorSpace),pt=r.convert(E.type),vt=w(E.internalFormat,at,pt,E.normalized,E.colorSpace),Et=E.isVideoTexture!==!0,Kt=mt.__version===void 0||rt===!0,ot=tt.dataReady,ie=b(E,K);ne(i.TEXTURE_CUBE_MAP,E);let Ht;if(E.isDepthTexture){if(vt=g(E.format===Wn,E.type),Kt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,K.width,K.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,vt,K.width,K.height,0,at,pt,null)}else if(gt){Et&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,vt,K.width,K.height);for(let wt=0;wt<6;wt++){Ht=z[wt].mipmaps;for(let re=0;re<Ht.length;re++){let Ne=Ht[re];E.format!==Pn?at!==null?Et?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,Ne.width,Ne.height,at,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,vt,Ne.width,Ne.height,0,Ne.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,Ne.width,Ne.height,at,pt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,vt,Ne.width,Ne.height,0,at,pt,Ne.data)}}}else{if(Ht=E.mipmaps,Et&&Kt){Ht.length>0&&ie++;let wt=ee(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,vt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ut){Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,z[wt].width,z[wt].height,at,pt,z[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,vt,z[wt].width,z[wt].height,0,at,pt,z[wt].data);for(let re=0;re<Ht.length;re++){let vn=Ht[re].image[wt].image;Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,vn.width,vn.height,at,pt,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,vt,vn.width,vn.height,0,at,pt,vn.data)}}else{Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,at,pt,z[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,vt,at,pt,z[wt]);for(let re=0;re<Ht.length;re++){let Ne=Ht[re];Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,at,pt,Ne.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,vt,at,pt,Ne.image[wt])}}}S(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),mt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ct(N,E,W,rt,tt,mt){let xt=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=w(W.internalFormat,xt,J,W.normalized,W.colorSpace),gt=n.get(E),Ut=n.get(W);if(Ut.__renderTarget=E,!gt.__hasExternalTextures){let z=Math.max(1,E.width>>mt),K=Math.max(1,E.height>>mt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,mt,Q,z,K,E.depth,0,xt,J,null):e.texImage2D(tt,mt,Q,z,K,0,xt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,tt,Ut.__webglTexture,0,pe(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,tt,Ut.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(N,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let rt=E.depthTexture,tt=rt&&rt.isDepthTexture?rt.type:null,mt=g(E.stencilBuffer,tt),xt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(E),mt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(E),mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,N)}else{let rt=E.textures;for(let tt=0;tt<rt.length;tt++){let mt=rt[tt],xt=r.convert(mt.format,mt.colorSpace),J=r.convert(mt.type),Q=w(mt.internalFormat,xt,J,mt.normalized,mt.colorSpace);ut(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(E),Q,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(N,E,W){let rt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(E.depthTexture);tt.__renderTarget=E;let mt=rt?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||mt.width!==E.width||mt.height!==E.height)&&(mt.width=E.width,mt.height=E.height,E.depthTexture.needsUpdate=!0),rt?dt(E.depthTexture,0):nt(E.depthTexture,0);let xt=tt.__webglTexture,J=pe(E),Q=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,gt=E.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===zn)ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,xt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,xt,0);else if(E.depthTexture.format===Wn)ut(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,xt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(N){let E=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let rt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",tt)};rt.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=rt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let rt=0;rt<6;rt++)bt(E.__webglFramebuffer[rt],N,rt);else N.texture.mipmaps.length>0?bt(E.__webglFramebuffer[0],N,0):bt(E.__webglFramebuffer,N,0);else if(W){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),It(E.__webglDepthbuffer[rt],N,!1);else{let tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,mt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),It(E.__webglDepthbuffer,N,!1);else{let tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(N,E,W){let rt=n.get(N);E!==void 0&&ct(rt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Rt(N)}function Dt(N){let E=N.texture,W=n.get(N),rt=n.get(E);N.addEventListener("dispose",P),O(N);let tt=N.textures,mt=N.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,a.memory.textures++),mt){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(E.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<E.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xt)for(let J=0,Q=tt.length;J<Q;J++){let gt=n.get(tt[J]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ut(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let Q=tt[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let gt=r.convert(Q.format,Q.colorSpace),Ut=r.convert(Q.type),z=w(Q.internalFormat,gt,Ut,Q.normalized,Q.colorSpace,N.isXRRenderTarget===!0),K=pe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),It(W.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,E);for(let J=0;J<6;J++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ct(W.__webglFramebuffer[J][Q],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else ct(W.__webglFramebuffer[J],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,Q=tt.length;J<Q;J++){let gt=tt[J],Ut=n.get(gt),z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Ut.__webglTexture),ne(z,gt),ct(W.__webglFramebuffer,N,gt,i.COLOR_ATTACHMENT0+J,z,0),S(gt)&&M(z)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(J=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),ne(J,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ct(W.__webglFramebuffer[Q],N,E,i.COLOR_ATTACHMENT0,J,Q);else ct(W.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,J,0);S(E)?M(J):E.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Rt(N)}function B(N){let E=N.textures;for(let W=0,rt=E.length;W<rt;W++){let tt=E[W];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let mt=A(N),xt=n.get(tt).__webglTexture;e.bindTexture(mt,xt),M(mt),e.unbindTexture()}}}let ge=[];function te(N){if(N.samples>0){if(ut(N)===!1){let E=N.textures,W=N.width,rt=N.height,tt=i.COLOR_BUFFER_BIT,mt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(N),J=E.length>1;if(J)for(let gt=0;gt<E.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<E.length;gt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Ut=n.get(E[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,tt,i.NEAREST),l===!0&&(ge.length=0,ge.push(i.COLOR_ATTACHMENT0+gt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ge.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let gt=0;gt<E.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Ut=n.get(E[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function pe(N){return Math.min(s.maxSamples,N.samples)}function ut(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function $t(N,E){let W=N.colorSpace,rt=N.format,tt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==fr&&W!==hi&&(fe.getTransfer(W)===_e?(rt!==Pn||tt!==an)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",W)),E}function ee(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=H,this.getTextureUnits=$,this.setTextureUnits=it,this.setTexture2D=nt,this.setTexture2DArray=St,this.setTexture3D=Tt,this.setTextureCube=dt,this.rebindTextures=kt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=ut,this.dispose=D}function P2(i,t){function e(n,s=hi){let r,a=fe.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===$c)return i.ALPHA;if(n===Zc)return i.RGB;if(n===Pn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===Ws)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===Do)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Oo||n===zo||n===Bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===$r||n===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===Ho)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vo)return r.COMPRESSED_R11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Yo||n===$o||n===Zo||n===Ko||n===Jo||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===Zr||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N2=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:L2,fragmentShader:N2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,v=typeof XRWebGLBinding<"u",p=new vh,m={},y=e.getContextAttributes(),S=null,M=null,A=[],w=[],g=new ft,b=null,O=null,I=new Be;I.viewport=new ye;let R=new Be;R.viewport=new ye;let P=[I,R],C=new To,_=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=A[Y];return nt===void 0&&(nt=new Ps,A[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=A[Y];return nt===void 0&&(nt=new Ps,A[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=A[Y];return nt===void 0&&(nt=new Ps,A[Y]=nt),nt.getHandSpace()};function L(Y){let nt=w.indexOf(Y.inputSource);if(nt===-1)return;let St=A[nt];St!==void 0&&(St.update(Y.inputSource,Y.frame,c||a),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<A.length;Y++){let nt=w[Y];nt!==null&&(w[Y]=null,A[Y].disconnect(nt))}_=null,D=null,p.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(S),d=null,u=null,f=null,s=null,M=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),O!==null){let Y=O.camera;Y.fov=O.fov,Y.zoom=O.zoom,Y.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Tt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Wn:zn,Tt=y.stencil?ts:Cn);let Mt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new tn(u.textureWidth,u.textureHeight,{format:Pn,type:an,depthTexture:new ai(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new tn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(Y){for(let nt=0;nt<Y.removed.length;nt++){let St=Y.removed[nt],Tt=w.indexOf(St);Tt>=0&&(w[Tt]=null,A[Tt].disconnect(St))}for(let nt=0;nt<Y.added.length;nt++){let St=Y.added[nt],Tt=w.indexOf(St);if(Tt===-1){for(let Mt=0;Mt<A.length;Mt++)if(Mt>=w.length){w.push(St),Tt=Mt;break}else if(w[Mt]===null){w[Mt]=St,Tt=Mt;break}if(Tt===-1)break}let dt=A[Tt];dt&&dt.connect(St)}}function F(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,St=Y.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(St=p.depthFar)),C.near=R.near=I.near=nt,C.far=R.far=I.far=St,(_!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),_=C.near,D=C.far),C.layers.mask=Y.layers.mask|6,I.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;let Tt=Y.parent,dt=C.cameras;F(C,Tt);for(let Mt=0;Mt<dt.length;Mt++)F(dt[Mt],Tt);C.projectionMatrix.copy(I.projectionMatrix),C.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&Y.isPerspectiveCamera&&(O={camera:Y,fov:Y.fov,zoom:Y.zoom}),H(Y,C,Tt)};function H(Y,nt,St){St===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ja*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(Y){return m[Y]};let $=null;function it(Y,nt){if(h=nt.getViewerPose(c||a),x=nt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Tt=!1;St.length!==C.cameras.length&&(C.cameras.length=0,Tt=!0);for(let Vt=0;Vt<St.length;Vt++){let ne=St[Vt],se=null;if(d!==null)se=d.getViewport(ne);else{let st=f.getViewSubImage(u,ne);se=st.viewport,Vt===0&&(t.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(M))}let j=P[Vt];j===void 0&&(j=new Be,j.layers.enable(Vt),j.viewport=new ye,P[Vt]=j),j.matrix.fromArray(ne.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ne.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(se.x,se.y,se.width,se.height),Vt===0&&(C.matrix.copy(j.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Tt===!0&&C.cameras.push(j)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Vt=f.getDepthInformation(St[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Vt=0;Vt<St.length;Vt++){let ne=St[Vt].camera;if(ne){let se=m[ne];se||(se=new Er,m[ne]=se);let j=f.getCameraImage(ne);se.sourceTexture=j}}}}for(let St=0;St<A.length;St++){let Tt=w[St],dt=A[St];Tt!==null&&dt!==void 0&&dt.update(Tt,nt,c||a)}$&&$(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),x=null}let lt=new Zf;lt.setAnimationLoop(it),this.setAnimationLoop=function(Y){$=Y},this.dispose=function(){}}},D2=new le,rd=new jt;rd.set(-1,0,0,0,1,0,0,0,1);function U2(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,nh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),S=y.envMap,M=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(D2.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F2(i,t,e,n){let s={},r={};function a(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(x(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let A=S.program;n.updateUBOMapping(y,A);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let S=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,g=M.length;w<g;w++){let b=M[w];if(Array.isArray(b))for(let O=0,I=b.length;O<I;O++)h(b[O],w,O,A);else h(b,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,A){if(u(y,S,M,A)===!0){let w=y.__offset,g=y.value;if(Array.isArray(g)){let b=0;for(let O=0;O<g.length;O++){let I=g[O],R=v(I,!0);f(I,y.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function f(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function u(y,S,M,A){let w=y.value,g=S+"_"+M;if(Array.isArray(w)){A[g]===void 0&&(A[g]=[]);let b=A[g],O=!1;for(let I=0;I<w.length;I++)d(w[I],b,I)===!0&&(O=!0);return O}return d(w,A,g)}function d(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let A=S[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function x(y){let S=y.uniforms,M=0,A=16;for(let g=0,b=S.length;g<b;g++){let O=Array.isArray(S[g])?S[g]:[S[g]];for(let I=0,R=O.length;I<R;I++){let P=O[I],C=Array.isArray(P.value)?P.value:[P.value],_=Array.isArray(S[g])||Array.isArray(P.value),D=M;for(let U=0,k=C.length;U<k;U++){let F=C[U],H=v(F,_),$=M%A,it=$%H.boundary,lt=$+it;M+=it,lt!==0&&A-lt<H.storage&&(M+=A-lt),U===0&&(D=M),M+=H.storage}let L=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new L((M-D)/Float32Array.BYTES_PER_ELEMENT),P.__offset=D}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function v(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let S=y.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var O2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function z2(){return Xn===null&&(Xn=new Xi(O2,16,16,Ri,In),Xn.name="DFG_LUT",Xn.minFilter=Ve,Xn.magFilter=Ve,Xn.wrapS=Fn,Xn.wrapT=Fn,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var vl=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=an}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=d,p=new Set([Uo,Do,No]),m=new Set([an,Cn,Vs,ts,Po,Lo]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,g=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,P=null,C=null,_=null,D=null;this._outputColorSpace=Le;let L=0,U=0,k=null,F=-1,H=null,$=new ye,it=new ye,lt=null,Y=new Gt(0),nt=0,St=e.width,Tt=e.height,dt=1,Mt=null,Zt=null,Vt=new ye(0,0,St,Tt),ne=new ye(0,0,St,Tt),se=!1,j=new Mi,st=new so,et=!1,ht=!1,ct=new le,It=new V,bt=new ye,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Dt(){return k===null?dt:1}let B=n;function ge(T,G){return e.getContext(T,G)}let te,pe,ut,Re,$t,ee,N,E,W,rt,tt,mt,xt,J,Q,gt,Ut,z,K,at,pt,vt,Et;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",wt,!1),B===null){let G="webgl2";if(B=ge(G,T),B===null)throw ge(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Yt("WebGLRenderer: "+T.message),T}function Kt(){te=new Z1(B),te.init(),pt=new P2(B,te),pe=new z1(B,te,t,pt),ut=new C2(B,te),pe.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),C=B.createFramebuffer(),_=B.createFramebuffer(),D=B.createFramebuffer(),Re=new Q1(B),$t=new m2,ee=new I2(B,te,ut,$t,pe,pt,Re),N=new $1(I),E=new Jp(B),vt=new F1(B,E),W=new K1(B,E,Re,vt),rt=new tg(B,W,E,vt,Re),z=new j1(B,pe,ee),Q=new B1($t),tt=new p2(I,N,te,pe,vt,Q),mt=new U2(I,$t),xt=new x2,J=new S2(te),Ut=new U1(I,N,ut,rt,x,l),gt=new R2(I,rt,pe),Et=new F2(B,Re,pe,ut),K=new O1(B,te,Re),at=new J1(B,te,Re),Re.programs=tt.programs,I.capabilities=pe,I.extensions=te,I.properties=$t,I.renderLists=xt,I.shadowMap=gt,I.state=ut,I.info=Re}v!==an&&(O=new ng(v,e.width,e.height,o,s,r));let ot=new Mh(I,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(T){T===void 0||T===dt||(dt=T,this.setSize(St,Tt,!1))},this.getSize=function(T){return T.set(St,Tt)},this.setSize=function(T,G,Z=!0){if(ot.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Tt=G,e.width=Math.floor(T*dt),e.height=Math.floor(G*dt),Z===!0&&(e.style.width=T+"px",e.style.height=G+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(St*dt,Tt*dt).floor()},this.setDrawingBufferSize=function(T,G,Z){St=T,Tt=G,dt=Z,e.width=Math.floor(T*Z),e.height=Math.floor(G*Z),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,T,G)},this.setEffects=function(T){if(v===an){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let G=0;G<T.length;G++)if(T[G].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,G,Z,X){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,G,Z,X),ut.viewport($.copy(Vt).multiplyScalar(Dt()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,G,Z,X){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,G,Z,X),ut.scissor(it.copy(ne).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){ut.setScissorTest(se=T)},this.setOpaqueSort=function(T){Mt=T},this.setTransparentSort=function(T){Zt=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,Z=!0){let X=0;if(T){let q=!1;if(k!==null){let _t=k.texture.format;q=p.has(_t)}if(q){let _t=k.texture.type,Ft=m.has(_t),yt=Ut.getClearColor(),Ct=Ut.getClearAlpha(),Wt=yt.r,Qt=yt.g,ue=yt.b;Ft?(y[0]=Wt,y[1]=Qt,y[2]=ue,y[3]=Ct,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=Wt,S[1]=Qt,S[2]=ue,S[3]=Ct,B.clearBufferiv(B.COLOR,0,S))}else X|=B.COLOR_BUFFER_BIT}G&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),O!==null&&O.dispose(),Ut.dispose(),xt.dispose(),J.dispose(),ee.dispose(),$t.dispose(),N.dispose(),rt.dispose(),W.dispose(),vt.dispose(),Et.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Bh),ot.removeEventListener("sessionend",kh),Ni.stop()};function ie(T){T.preventDefault(),mr("WebGLRenderer: Context Lost."),R=!0}function Ht(){mr("WebGLRenderer: Context Restored."),R=!1;let T=Re.autoReset,G=gt.enabled,Z=gt.autoUpdate,X=gt.needsUpdate,q=gt.type;Kt(),Re.autoReset=T,gt.enabled=G,gt.autoUpdate=Z,gt.needsUpdate=X,gt.type=q}function wt(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){let G=T.target;G.removeEventListener("dispose",re),Ne(G)}function Ne(T){vn(T),$t.remove(T)}function vn(T){let G=$t.get(T).programs;G!==void 0&&(G.forEach(function(Z){tt.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Z,X,q,_t){G===null&&(G=Rt);let Ft=q.isMesh&&q.matrixWorld.determinantAffine()<0,yt=Od(T,G,Z,X,q);ut.setMaterial(X,Ft);let Ct=Z.index,Wt=1;if(X.wireframe===!0){if(Ct=W.getWireframeAttribute(Z),Ct===void 0)return;Wt=2}let Qt=Z.drawRange,ue=Z.attributes.position,zt=Qt.start*Wt,ce=(Qt.start+Qt.count)*Wt;_t!==null&&(zt=Math.max(zt,_t.start*Wt),ce=Math.min(ce,(_t.start+_t.count)*Wt)),Ct!==null?(zt=Math.max(zt,0),ce=Math.min(ce,Ct.count)):ue!=null&&(zt=Math.max(zt,0),ce=Math.min(ce,ue.count));let Pe=ce-zt;if(Pe<0||Pe===1/0)return;vt.setup(q,X,yt,Z,Ct);let be,ve=K;if(Ct!==null&&(be=E.get(Ct),ve=at,ve.setIndex(be)),q.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*Dt()),ve.setMode(B.LINES)):ve.setMode(B.TRIANGLES);else if(q.isLine){let We=X.linewidth;We===void 0&&(We=1),ut.setLineWidth(We*Dt()),q.isLineSegments?ve.setMode(B.LINES):q.isLineLoop?ve.setMode(B.LINE_LOOP):ve.setMode(B.LINE_STRIP)}else q.isPoints?ve.setMode(B.POINTS):q.isSprite&&ve.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(te.get("WEBGL_multi_draw"))ve.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let We=q._multiDrawStarts,Ot=q._multiDrawCounts,Je=q._multiDrawCount,xe=Ct?E.get(Ct).bytesPerElement:1,Di=$t.get(X).currentProgram.getUniforms();for(let Xe=0;Xe<Je;Xe++)Di.setValue(B,"_gl_DrawID",Xe),ve.render(We[Xe]/xe,Ot[Xe])}else if(q.isInstancedMesh)ve.renderInstances(zt,Pe,q.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ot=Math.min(Z.instanceCount,We);ve.renderInstances(zt,Pe,Ot)}else ve.render(zt,Pe)};function zh(T,G,Z,X){P!==null&&T.isNodeMaterial&&P.setObject(X,T),et===!0&&Q.setState(T,Z,!1),T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Qs(T,G,X),T.side=Gn,T.needsUpdate=!0,Qs(T,G,X),T.side=yn):Qs(T,G,X)}this.compile=function(T,G,Z=null){Z===null&&(Z=T),P!==null&&P.renderStart(T,G,Z),w=J.get(Z),w.init(G),b.push(w),Z.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),ht=this.localClippingEnabled,et=Q.init(this.clippingPlanes,ht),et===!0&&Q.setGlobalState(this.clippingPlanes,G),P!==null&&gt.render(w.state.shadowsArray,Z,G);let X=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _t=q.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){let yt=_t[Ft];zh(yt,Z,G,q),X.add(yt)}else zh(_t,Z,G,q),X.add(_t)}),w=b.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(T,G,Z=null){let X=this.compile(T,G,Z);return new Promise(q=>{function _t(){if(X.forEach(function(Ft){let Ct=$t.get(Ft).currentProgram;(Ct===void 0||Ct.isReady())&&X.delete(Ft)}),X.size===0){q(T);return}setTimeout(_t,10)}te.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Gl=null;function Ud(T){Gl&&Gl(T)}function Bh(){Ni.stop()}function kh(){Ni.start()}let Ni=new Zf;Ni.setAnimationLoop(Ud),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(T){Gl=T,ot.setAnimationLoop(T),T===null?Ni.stop():Ni.start()},ot.addEventListener("sessionstart",Bh),ot.addEventListener("sessionend",kh),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(T,G);let Z=ot.enabled===!0&&ot.isPresenting===!0,X=O!==null&&(k===null||Z)&&O.begin(I,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(G),G=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,G,k),w=J.get(T,b.length),w.init(G),w.state.textureUnits=ee.getTextureUnits(),b.push(w),ct.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?st.setFromArrayCamera(G):j.setFromProjectionMatrix(ct,_n,G.reversedDepth),ht=this.localClippingEnabled,et=Q.init(this.clippingPlanes,ht),A=xt.get(T,g.length),A.init(),g.push(A),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ft=I.xr.getDepthSensingMesh();Ft!==null&&Vl(Ft,G,-1/0,I.sortObjects)}Vl(T,G,0,I.sortObjects),A.finish(),P!==null&&P.updateLights(w.state.lightsArray),I.sortObjects===!0&&A.sort(Mt,Zt),kt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,kt&&Ut.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),et===!0&&Q.beginShadows();let q=w.state.shadowsArray;if(gt.render(q,T,G),et===!0&&Q.endShadows(),(X&&O.hasRenderPass())===!1){let Ft=A.opaque,yt=A.transmissive;if(w.setupLights(),G.isArrayCamera){let Ct=G.cameras;if(yt.length>0)for(let Wt=0,Qt=Ct.length;Wt<Qt;Wt++){let ue=Ct[Wt];Gh(Ft,yt,T,ue)}kt&&Ut.render(T);for(let Wt=0,Qt=Ct.length;Wt<Qt;Wt++){let ue=Ct[Wt];Hh(A,T,ue,ue.viewport)}}else yt.length>0&&Gh(Ft,yt,T,G),kt&&Ut.render(T),Hh(A,T,G)}k!==null&&U===0&&(ee.updateMultisampleRenderTarget(k),ee.updateRenderTargetMipmap(k)),X&&O.end(I),T.isScene===!0&&T.onAfterRender(I,T,G),vt.resetDefaultState(),F=-1,H=null,b.pop(),b.length>0?(w=b[b.length-1],ee.setTextureUnits(w.state.textureUnits),et===!0&&Q.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,P!==null&&P.renderEnd()};function Vl(T,G,Z,X){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ft=G.isArrayCamera?st:j;if(!T.frustumCulled||T.intersectsFrustum(Ft)){X&&bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);let yt=rt.update(T),Ct=T.material;Ct.visible&&A.push(T,yt,Ct,Z,bt.z,null,G)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=G.isArrayCamera?st:j;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let yt=rt.update(T),Ct=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),bt.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),bt.copy(yt.boundingSphere.center)),bt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(Ct)){let Wt=yt.groups;for(let Qt=0,ue=Wt.length;Qt<ue;Qt++){let zt=Wt[Qt],ce=Ct[zt.materialIndex];ce&&ce.visible&&A.push(T,yt,ce,Z,bt.z,zt,G)}}else Ct.visible&&A.push(T,yt,Ct,Z,bt.z,null,G)}}}let _t=T.children;for(let Ft=0,yt=_t.length;Ft<yt;Ft++)Vl(_t[Ft],G,Z,X)}function Hh(T,G,Z,X){let{opaque:q,transmissive:_t,transparent:Ft}=T;w.setupLightsView(Z),et===!0&&Q.setGlobalState(I.clippingPlanes,Z),X&&ut.viewport($.copy(X)),q.length>0&&la(q,G,Z),_t.length>0&&la(_t,G,Z),Ft.length>0&&la(Ft,G,Z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Gh(T,G,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let zt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new tn(1,1,{generateMipmaps:!0,type:zt?In:an,minFilter:ci,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let _t=w.state.transmissionRenderTarget[X.id],Ft=X.viewport||$;_t.setSize(Ft.z*I.transmissionResolutionScale,Ft.w*I.transmissionResolutionScale);let yt=I.getRenderTarget(),Ct=I.getActiveCubeFace(),Wt=I.getActiveMipmapLevel();I.setRenderTarget(_t),I.getClearColor(Y),nt=I.getClearAlpha(),nt<1&&I.setClearColor(16777215,.5),I.clear(),kt&&Ut.render(Z);let Qt=I.toneMapping;I.toneMapping=Vn;let ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),et===!0&&Q.setGlobalState(I.clippingPlanes,X),la(T,Z,X),ee.updateMultisampleRenderTarget(_t),ee.updateRenderTargetMipmap(_t),te.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ce=0,Pe=G.length;ce<Pe;ce++){let be=G[ce],{object:ve,geometry:We,material:Ot,group:Je}=be;if(Ot.side===yn&&ve.layers.test(X.layers)){let xe=Ot.side;Ot.side=sn,Ot.needsUpdate=!0,Vh(ve,Z,X,We,Ot,Je),Ot.side=xe,Ot.needsUpdate=!0,zt=!0}}zt===!0&&(ee.updateMultisampleRenderTarget(_t),ee.updateRenderTargetMipmap(_t))}I.setRenderTarget(yt,Ct,Wt),I.setClearColor(Y,nt),ue!==void 0&&(X.viewport=ue),I.toneMapping=Qt}function la(T,G,Z){let X=G.isScene===!0?G.overrideMaterial:null;for(let q=0,_t=T.length;q<_t;q++){let Ft=T[q],{object:yt,geometry:Ct,group:Wt}=Ft,Qt=Ft.material;Qt.allowOverride===!0&&X!==null&&(Qt=X),yt.layers.test(Z.layers)&&Vh(yt,G,Z,Ct,Qt,Wt)}}function Vh(T,G,Z,X,q,_t){P!==null&&q.isNodeMaterial&&P.setObject(T,q),T.onBeforeRender(I,G,Z,X,q,_t),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(I,G,Z,X,T,_t),q.transparent===!0&&q.side===yn&&q.forceSinglePass===!1?(q.side=sn,q.needsUpdate=!0,I.renderBufferDirect(Z,G,X,q,T,_t),q.side=Gn,q.needsUpdate=!0,I.renderBufferDirect(Z,G,X,q,T,_t),q.side=yn):I.renderBufferDirect(Z,G,X,q,T,_t),T.onAfterRender(I,G,Z,X,q,_t)}function Wh(T){let G=0;for(let Z of T)Z.texture!==null&&G++;return G}function Qs(T,G,Z){G.isScene!==!0&&(G=Rt);let X=$t.get(T),q=w.state.lights,_t=w.state.shadowsArray,Ft=q.state.version,yt=tt.getParameters(T,q.state,_t,G,Z,w.state.lightProbeGridArray),Ct=tt.getProgramCacheKey(yt),Wt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=N.get(T.envMap||X.environment,Qt),X.envMapRotation=X.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",re),Wt=new Map,X.programs=Wt,X.programVariants=new Map);let ue=Wt.get(Ct);if(ue!==void 0){if(X.currentProgram===ue&&X.lightsStateVersion===Ft)return qh(T,yt),ue}else yt.uniforms=tt.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,Z,yt),T.onBeforeCompile(yt,I),ue=tt.acquireProgram(yt,Ct),Wt.set(Ct,ue),X.uniforms=yt.uniforms;let zt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=Q.uniform),qh(T,yt),X.needsLights=Bd(T),X.lightsStateVersion=Ft,X.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.sunLights.value=q.state.sun,zt.sunLightShadows.value=q.state.sunShadow,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.sunShadowMatrix.value=q.state.sunShadowMatrix,zt.sunShadowCascade.value=q.state.sunShadowCascade,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Wh(w.state.lightProbeGridArray),X.currentProgram=ue,X.uniformsList=null,ue}function Fd(T,G,Z,X,q){let _t=$t.get(T),Ft=_t.currentProgram.id+","+X+","+q,yt=_t.programVariants.get(Ft);return yt===void 0?(yt=Qs(T,G,Z),_t.programVariants.set(Ft,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=X,_t.toneMapping=q),yt}function Xh(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=qs.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function qh(T,G){let Z=$t.get(T);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function Od(T,G,Z,X,q){G.isScene!==!0&&(G=Rt),ee.resetTextureUnits();let _t=G.fog,Ft=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,yt=k===null?I.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:fe.workingColorSpace,Ct=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Wt=N.get(X.envMap||Ft,Ct),Qt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ue=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!Z.morphAttributes.position,ce=!!Z.morphAttributes.normal,Pe=!!Z.morphAttributes.color,be=Vn;X.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(be=I.toneMapping);let ve=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,We=ve!==void 0?ve.length:0,Ot=$t.get(X),Je=w.state.lights;if(et===!0&&(ht===!0||T!==H)){let we=T===H&&X.id===F;Q.setState(X,T,we)}let xe=!1,Di=!1;X.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Je.state.version||q.isBatchedMesh&&Ot.batching===!1||!q.isBatchedMesh&&Ot.batching===!0||q.isBatchedMesh&&Ot.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ot.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ot.instancing===!1||!q.isInstancedMesh&&Ot.instancing===!0||q.isSkinnedMesh&&Ot.skinning===!1||!q.isSkinnedMesh&&Ot.skinning===!0||q.isInstancedMesh&&Ot.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ot.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ot.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ot.instancingMorph===!1&&q.morphTexture!==null||Ot.envMap!==Wt||X.fog===!0&&Ot.fog!==_t||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Q.numPlanes||Ot.numIntersection!==Q.numIntersection)||Ot.vertexAlphas!==Qt||Ot.vertexTangents!==ue||Ot.morphTargets!==zt||Ot.morphNormals!==ce||Ot.morphColors!==Pe||Ot.morphTargetsCount!==We||Ot.numLightProbeGrids!==Wh(w.state.lightProbeGridArray)?xe=!0:(Ot.outputColorSpace!==yt||Ot.toneMapping!==be)&&(Di=!0):(xe=!0,Ot.__version=X.version);let Xe=Ot.currentProgram;(xe===!0||Di===!0)&&(Xe=Di===!0?Fd(X,G,q,yt,be):Qs(X,G,q),P&&X.isNodeMaterial&&P.onUpdateProgram(X,Xe,Ot));let ca=!1,mi=!1,Ui=!1,me=Xe.getUniforms(),ze=Ot.uniforms;if(ut.useProgram(Xe.program)&&(ca=!0,mi=!0,Ui=!0),X.id!==F&&(F=X.id,mi=!0),ca||H!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),me.setValue(B,"projectionMatrix",T.projectionMatrix),me.setValue(B,"viewMatrix",T.matrixWorldInverse);let Ue=me.map.cameraPosition;Ue!==void 0&&Ue.setValue(B,It.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&me.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),H!==T&&(H=T,mi=!0,Ui=!0)}if(Ot.needsLights&&(Je.state.sunShadowMap.length>0&&me.setValue(B,"sunShadowMap",Je.state.sunShadowMap,ee),Je.state.directionalShadowMap.length>0&&me.setValue(B,"directionalShadowMap",Je.state.directionalShadowMap,ee),Je.state.spotShadowMap.length>0&&me.setValue(B,"spotShadowMap",Je.state.spotShadowMap,ee),Je.state.pointShadowMap.length>0&&me.setValue(B,"pointShadowMap",Je.state.pointShadowMap,ee)),q.isSkinnedMesh){me.setOptional(B,q,"bindMatrix"),me.setOptional(B,q,"bindMatrixInverse");let we=q.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),me.setValue(B,"boneTexture",we.boneTexture,ee))}q.isBatchedMesh&&(me.setOptional(B,q,"batchingTexture"),me.setValue(B,"batchingTexture",q._matricesTexture,ee),me.setOptional(B,q,"batchingIdTexture"),me.setValue(B,"batchingIdTexture",q._indirectTexture,ee),me.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&me.setValue(B,"batchingColorTexture",q._colorsTexture,ee));let Mn=Z.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&z.update(q,Z,Xe),(mi||Ot.receiveShadow!==q.receiveShadow)&&(Ot.receiveShadow=q.receiveShadow,me.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(ze.envMapIntensity.value=G.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=z2()),mi){if(me.setValue(B,"toneMappingExposure",I.toneMappingExposure),Ot.needsLights&&zd(ze,Ui),_t&&X.fog===!0&&mt.refreshFogUniforms(ze,_t),mt.refreshMaterialUniforms(ze,X,dt,Tt,w.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let we=M,Ue=0;for(let Nn of w.state.lightProbeGridArray)Nn.texture!==null&&(we.textures[Ue]=Nn.texture,we.min[Ue]=Nn.boundingBox.min,we.max[Ue]=Nn.boundingBox.max,we.resolution[Ue]=Nn.resolution,we.intensity[Ue]=Nn.intensity,Ue++);for(let Nn in we)we[Nn].length=Ue;ze.probesSH.value=we.textures,ze.probesMin.value=we.min,ze.probesMax.value=we.max,ze.probesResolution.value=we.resolution,ze.probesIntensity.value=we.intensity}qs.upload(B,Xh(Ot),ze,ee)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qs.upload(B,Xh(Ot),ze,ee),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(B,"center",q.center),me.setValue(B,"modelViewMatrix",q.modelViewMatrix),me.setValue(B,"normalMatrix",q.normalMatrix),me.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let we=X.uniformsGroups;for(let Ue=0,Nn=we.length;Ue<Nn;Ue++){let $h=we[Ue];Et.update($h,Xe),Et.bind($h,Xe)}}return Xe}function zd(T,G){T.ambientLightColor.needsUpdate=G,T.sunLights.needsUpdate=G,T.sunLightShadows.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Bd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,G,Z){let X=$t.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),$t.get(T.texture).__webglTexture=G,$t.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let Z=$t.get(T);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,Z=0){k=T,L=G,U=Z;let X=null,q=!1,_t=!1;if(T){let yt=$t.get(T);if(yt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),$.copy(T.viewport),it.copy(T.scissor),lt=T.scissorTest,ut.viewport($),ut.scissor(it),ut.setScissorTest(lt),F=-1;return}else if(yt.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(yt.__hasExternalTextures)ee.rebindTextures(T,$t.get(T.texture).__webglTexture,$t.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(yt.__boundDepthTexture!==Qt){if(Qt!==null&&$t.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let Ct=T.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(_t=!0);let Wt=$t.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?X=Wt[G][Z]:X=Wt[G],q=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?X=$t.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?X=Wt[Z]:X=Wt,$.copy(T.viewport),it.copy(T.scissor),lt=T.scissorTest}else $.copy(Vt).multiplyScalar(dt).round(),it.copy(ne).multiplyScalar(dt).round(),lt=se;if(Z!==0&&(X=C),ut.bindFramebuffer(B.FRAMEBUFFER,X)&&ut.drawBuffers(T,X),ut.viewport($),ut.scissor(it),ut.setScissorTest(lt),q){let yt=$t.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,yt.__webglTexture,Z)}else if(_t){let yt=G;for(let Ct=0;Ct<T.textures.length;Ct++){let Wt=$t.get(T.textures[Ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ct,Wt.__webglTexture,Z,yt)}}else if(T!==null&&Z!==0){let yt=$t.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,Z)}F=-1};function Yh(T){let G=$t.get(T);return(G.__readFormat!==T.format||G.__readType!==T.type)&&(G.__readFormat=T.format,G.__readType=T.type,G.__formatReadable=pe.textureFormatReadable(T.format),G.__typeReadable=pe.textureTypeReadable(T.type)),G}this.readRenderTargetPixels=function(T,G,Z,X,q,_t,Ft,yt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=$t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Wt=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);try{let Qt=T.textures[yt],ue=Qt.format,zt=Qt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let ce=Yh(Qt);if(ce.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-X&&Z>=0&&Z<=T.height-q&&B.readPixels(G,Z,X,q,pt.convert(ue),pt.convert(zt),_t)}finally{ut.bindFramebuffer(B.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,G,Z,X,q,_t,Ft,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=$t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(G>=0&&G<=T.width-X&&Z>=0&&Z<=T.height-q){let Wt=ut.getBoundFramebuffer(B.READ_FRAMEBUFFER);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Ct);let Qt=T.textures[yt],ue=Qt.format,zt=Qt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let ce=Yh(Qt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.bufferData(B.PIXEL_PACK_BUFFER,_t.byteLength,B.STREAM_READ),B.readPixels(G,Z,X,q,pt.convert(ue),pt.convert(zt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(B.READ_FRAMEBUFFER,Wt);let be=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await mf(B,be,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_t),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Pe),B.deleteSync(be),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(T.image.width*X),_t=Math.floor(T.image.height*X),Ft=G!==null?G.x:0,yt=G!==null?G.y:0;ee.setTexture2D(T,0),ut.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ft,yt,q,_t),ut.unbindTexture()},this.copyTextureToTexture=function(T,G,Z=null,X=null,q=0,_t=0){let Ft,yt,Ct,Wt,Qt,ue,zt,ce,Pe,be=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(Z!==null)Ft=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,Ct=Z.isBox3?Z.max.z-Z.min.z:1,Wt=Z.min.x,Qt=Z.min.y,ue=Z.isBox3?Z.min.z:0;else{let me=Math.pow(2,-q);Ft=Math.floor(T.width*me),yt=Math.floor(T.height*me),T.isDataArrayTexture?Ct=be.depth:T.isData3DTexture?Ct=Math.floor(be.depth*me):Ct=1,Wt=0,Qt=0,ue=0}X!==null?(zt=X.x,ce=X.y,Pe=X.z):(zt=0,ce=0,Pe=0);let ve=pt.convert(G.format),We=pt.convert(G.type),Ot;G.isData3DTexture?(ee.setTexture3D(G,0),Ot=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ee.setTexture2DArray(G,0),Ot=B.TEXTURE_2D_ARRAY):(ee.setTexture2D(G,0),Ot=B.TEXTURE_2D),ut.activeTexture(B.TEXTURE0),ut.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),ut.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ut.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let Je=ut.getParameter(B.UNPACK_ROW_LENGTH),xe=ut.getParameter(B.UNPACK_IMAGE_HEIGHT),Di=ut.getParameter(B.UNPACK_SKIP_PIXELS),Xe=ut.getParameter(B.UNPACK_SKIP_ROWS),ca=ut.getParameter(B.UNPACK_SKIP_IMAGES);ut.pixelStorei(B.UNPACK_ROW_LENGTH,be.width),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,be.height),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Wt),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Qt),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,ue);let mi=T.isDataArrayTexture||T.isData3DTexture,Ui=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let me=$t.get(T),ze=$t.get(G),Mn=$t.get(me.__renderTarget),we=$t.get(ze.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ue=0;Ue<Ct;Ue++)mi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.get(T).__webglTexture,q,ue+Ue),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.get(G).__webglTexture,_t,Pe+Ue)),B.blitFramebuffer(Wt,Qt,Wt+Ft,Qt+yt,zt,ce,zt+Ft,ce+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||$t.has(T)){let me=$t.get(T),ze=$t.get(G);ut.bindFramebuffer(B.READ_FRAMEBUFFER,_),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let Mn=0;Mn<Ct;Mn++)mi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,me.__webglTexture,q,ue+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,q),Ui?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.__webglTexture,_t,Pe+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ze.__webglTexture,_t),q!==0?B.blitFramebuffer(Wt,Qt,Wt+Ft,Qt+yt,zt,ce,zt+Ft,ce+yt,B.COLOR_BUFFER_BIT,B.NEAREST):Ui?B.copyTexSubImage3D(Ot,_t,zt,ce,Pe+Mn,Wt,Qt,Ft,yt):B.copyTexSubImage2D(Ot,_t,zt,ce,Wt,Qt,Ft,yt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ui?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ot,_t,zt,ce,Pe,Ft,yt,Ct,ve,We,be.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,_t,zt,ce,Pe,be.width,be.height,Ct,ve,be.data):B.texSubImage3D(Ot,_t,zt,ce,Pe,Ft,yt,Ct,ve,We,be):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_t,zt,ce,Ft,yt,ve,We,be.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_t,zt,ce,be.width,be.height,ve,be.data):B.texSubImage2D(B.TEXTURE_2D,_t,zt,ce,Ft,yt,ve,We,be);ut.pixelStorei(B.UNPACK_ROW_LENGTH,Je),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xe),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Di),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Xe),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,ca),_t===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(Ot),ut.unbindTexture()},this.initRenderTarget=function(T){$t.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){L=0,U=0,k=null,ut.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Sl=new Gt,Yn=new V,El=new V,ad=new jt,mn=class{constructor(){this.p=[],this.n=[],this.c=[],this.e=[],this.i=[],this.m=new le,this.stack=[]}push(t,e,n,s=0,r=1,a=0,o=0){this.stack.push(this.m.clone());let l=new le().compose(new V(t,e,n),new He().setFromEuler(new rn(a,s,o)),new V(r,r,r));return this.m.multiply(l),this}pop(){return this.m=this.stack.pop(),this}geo(t,e,n,s,r,a=0,o=0,l=0,c=0,h=0,f=1,u=1,d=1){this.stack.push(this.m.clone()),this.m.multiply(new le().compose(new V(e,n,s),new He().setFromEuler(new rn(c,l,h)),new V(f,u,d))),ad.getNormalMatrix(this.m);let x=t.attributes.position,v=t.attributes.normal,p=this.p.length/3;Sl.set(r);let m=1e9,y=-1e9;for(let S=0;S<x.count;S++){let M=x.getY(S);M<m&&(m=M),M>y&&(y=M)}for(let S=0;S<x.count;S++){Yn.fromBufferAttribute(x,S);let M=(Yn.y-m)/Math.max(1e-5,y-m);Yn.applyMatrix4(this.m),El.fromBufferAttribute(v,S).applyMatrix3(ad).normalize(),this.p.push(Yn.x,Yn.y,Yn.z),this.n.push(El.x,El.y,El.z);let A=1-o*(1-M);this.c.push(Sl.r*A,Sl.g*A,Sl.b*A),this.e.push(a)}if(t.index)for(let S of t.index.array)this.i.push(S+p);else for(let S=0;S<x.count;S++)this.i.push(S+p);return this.m=this.stack.pop(),this}box(t,e,n,s,r,a,o,{b:l=.05,em:c=0,ao:h=0,ry:f=0,rx:u=0,rz:d=0}={}){return l=Math.min(l,s*.45,r*.45,a*.45),this.geo(V2(s,r,a,l),t,e+r/2,n,o,c,h,f,u,d)}flat(t,e,n,s,r,a,o=0,l=0,c=0,h=0){return this.geo(B2,t,e,n,a,o,0,l,c,h,s,r,1)}cyl(t,e,n,s,r,a,o,{s:l=12,em:c=0,ao:h=0,rx:f=0,rz:u=0,ry:d=0,open:x=!1}={}){return this.geo(k2(l,r/s,x),t,e+(f||u?0:a/2),n,o,c,h,d,f,u,s,a,s)}ball(t,e,n,s,r,{em:a=0,ao:o=0,sy:l=1,sx:c=1,sz:h=1,d:f=2}={}){return this.geo(H2(f),t,e,n,r,a,o,0,0,0,s*c,s*l,s*h)}prism(t,e,n,s,r,a,o,{ry:l=0,ao:c=0}={}){return this.geo(G2,t,e,n,o,0,c,l,0,0,s,r,a)}build(){let t=new Ae;return t.setAttribute("position",new ae(this.p,3)),t.setAttribute("normal",new ae(this.n,3)),t.setAttribute("color",new ae(this.c,3)),t.setAttribute("aEm",new ae(this.e,1)),t.setIndex(this.p.length/3>65535?new Vi(this.i,1):this.i),t}},B2=new Rn(1,1),ui=new Map,k2=(i,t,e)=>{let n="c"+i+"_"+t.toFixed(3)+e;return ui.has(n)||ui.set(n,new qi(t,1,1,i,1,e)),ui.get(n)},H2=i=>{let t="i"+i;if(!ui.has(t)){let e=new Dr(1,i),n=e.attributes.position,s=e.attributes.normal;for(let r=0;r<n.count;r++)Yn.fromBufferAttribute(n,r).normalize(),s.setXYZ(r,Yn.x,Yn.y,Yn.z);ui.set(t,e)}return ui.get(t)},G2=(()=>{let i=new Ae,t=[[-.5,0,.5],[.5,0,.5],[0,1,.5],[.5,0,-.5],[-.5,0,-.5],[0,1,-.5],[.5,0,.5],[.5,0,-.5],[0,1,-.5],[.5,0,.5],[0,1,-.5],[0,1,.5],[-.5,0,-.5],[-.5,0,.5],[0,1,.5],[-.5,0,-.5],[0,1,.5],[0,1,-.5]];return i.setAttribute("position",new ae(t.flat(),3)),i.computeVertexNormals(),i})();function V2(i,t,e,n){let s="b"+i.toFixed(2)+"_"+t.toFixed(2)+"_"+e.toFixed(2)+"_"+n.toFixed(3);if(ui.has(s))return ui.get(s);let r=[],a=[],o=i/2,l=t/2,c=e/2,h=o-n,f=l-n,u=c-n,d=(v,p,m,y)=>{let S=[0,1,2].map(g=>p[g]-v[g]),M=[0,1,2].map(g=>m[g]-v[g]),A=[S[1]*M[2]-S[2]*M[1],S[2]*M[0]-S[0]*M[2],S[0]*M[1]-S[1]*M[0]],w=Math.hypot(...A)||1;A=A.map(g=>g/w);for(let g of y?[v,p,m,v,m,y]:[v,p,m])r.push(...g),a.push(...A)};d([-h,-f,c],[h,-f,c],[h,f,c],[-h,f,c]),d([h,-f,-c],[-h,-f,-c],[-h,f,-c],[h,f,-c]),d([o,-f,u],[o,-f,-u],[o,f,-u],[o,f,u]),d([-o,-f,-u],[-o,-f,u],[-o,f,u],[-o,f,-u]),d([-h,l,u],[h,l,u],[h,l,-u],[-h,l,-u]),n>.001&&(d([h,-f,c],[o,-f,u],[o,f,u],[h,f,c]),d([-o,-f,u],[-h,-f,c],[-h,f,c],[-o,f,u]),d([o,-f,-u],[h,-f,-c],[h,f,-c],[o,f,-u]),d([-h,-f,-c],[-o,-f,-u],[-o,f,-u],[-h,f,-c]),d([-h,f,c],[h,f,c],[h,l,u],[-h,l,u]),d([h,f,-c],[-h,f,-c],[-h,l,-u],[h,l,-u]),d([o,f,u],[o,f,-u],[h,l,-u],[h,l,u]),d([-o,f,-u],[-o,f,u],[-h,l,u],[-h,l,-u]),d([h,f,c],[o,f,u],[h,l,u]),d([-o,f,u],[-h,f,c],[-h,l,u]),d([o,f,-u],[h,f,-c],[h,l,-u]),d([-h,f,-c],[-o,f,-u],[-h,l,-u]),d([-h,-l,c],[h,-l,c],[h,-f,c],[-h,-f,c]),d([h,-l,-c],[-h,-l,-c],[-h,-f,-c],[h,-f,-c]),d([o,-l,u],[o,-l,-u],[o,-f,-u],[o,-f,u]),d([-o,-l,-u],[-o,-l,u],[-o,-f,u],[-o,-f,-u]));let x=new Ae;return x.setAttribute("position",new ae(r,3)),x.setAttribute("normal",new ae(a,3)),ui.set(s,x),x}function bh(i){let t=new oi({vertexColors:!0,shadowSide:Gn});return t.onBeforeCompile=e=>{e.uniforms.uNight=i.night,e.uniforms.uRim=i.rim,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aEm;varying float vEm;varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEm=aEm;
#ifdef USE_INSTANCING
vWp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
#else
vWp=(modelMatrix*vec4(position,1.)).xyz;
#endif`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;varying float vEm;varying vec3 vWp;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb*=mix(.72,1.,smoothstep(-.2,2.2,vWp.y));`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*(vEm>1.?vEm-1.:vEm*uNight);")},t}var fi=i=>{let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.i=(n,s)=>n+Math.floor(e()*(s-n+1)),e.r=(n,s)=>n+e()*(s-n),e.pick=n=>n[Math.floor(e()*n.length)],e};var od={p:[-31,629,-770,15,645,-779,31,629,-770,-15,675,-781,-35,675,-774,33,700,-772,31,805,-771,-28,785,-769,-15,855,-779,-32,872,-771,15,855,-779,32,872,-771,15,593,-746,39,586,-725,-61,654,-742,59,634,-736,60,691,-740,-59,864,-736,-60,837,-741,59,864,-736,60,837,-741,-15,925,-736,-34,905,-744,16,947,-720,34,938,-715,-39,586,-725,-15,578,-734,5,537,-712,42,554,-697,-58,616,-694,-61,695,-708,-58,709,-725,58,709,-725,-59,817,-725,61,832,-725,-61,832,-707,-61,874,-706,-16,974,-702,-29,481,-680,-42,554,-697,-15,526,-703,29,481,-680,34,501,-684,-53,585,-695,53,585,-695,58,616,-694,-58,645,-685,61,695,-708,58,645,-685,-36,795,-675,36,795,-675,61,832,-707,61,874,-706,-50,975,-635,50,975,-635,-41,947,-697,-32,993,-682,32,993,-682,15,1014,-673,-32,449,-652,32,449,-652,-59,483,-648,-57,555,-663,57,555,-663,61,503,-652,-56,585,-665,56,585,-665,-52,615,-665,52,615,-665,-42,646,-663,42,646,-663,-35,735,-676,-5,664,-649,-15,705,-663,15,674,-655,15,735,-667,35,735,-676,-15,795,-666,15,795,-666,-42,882,-662,42,882,-662,-17,882,-641,17,854,-653,-48,975,-665,48,975,-665,-31,1021,-652,-15,1024,-658,31,1021,-652,-14,425,-604,62,476,-628,-66,495,-605,-60,541,-619,-43,587,-633,43,587,-633,-28,599,-621,28,599,-621,-31,929,-619,31,929,-619,-41,1005,-635,41,1005,-635,-30,1020,-620,15,1027,-635,-42,433,-576,4,419,-593,42,433,-576,-60,465,-546,56,458,-605,66,495,-605,60,541,-619,36,547,-583,-46,554,-606,-14,584,-605,-12,554,-576,-39,975,-610,39,975,-610,-4,992,-589,30,1020,-620,24,422,-586,-15,397,-544,-49,402,-515,-61,513,-587,-36,547,-583,-52,492,-547,40,496,-516,14,530,-547,0,960,-590,25,392,-528,54,437,-544,60,465,-546,61,437,-513,-40,496,-516,-15,275,-499,-60,329,-500,15,345,-509,36,295,-501,44,375,-508,-15,377,-521,-44,375,-508,49,402,-515,-57,429,-522,-63,454,-485,63,454,-485,-15,498,-485,15,498,-485,-95,264,-473,-15,213,-468,45,255,-486,15,213,-468,65,236,-472,95,264,-473,120,302,-470,-120,302,-470,-121,362,-470,73,403,-491,-75,432,-482,75,432,-482,116,446,-437,-38,487,-485,38,487,-485,3,180,-440,-105,177,-412,120,180,-410,-151,209,-411,151,209,-411,153,315,-443,-181,321,-411,-150,389,-440,150,389,-440,-125,426,-444,-44,485,-453,-116,477,-406,73,465,-453,44,485,-453,-15,494,-455,15,494,-455,75,158,-402,-181,209,-381,176,255,-405,180,361,-410,-180,361,-410,-154,426,-415,180,419,-379,116,477,-406,-134,106,-375,-104,133,-387,-45,129,-364,45,129,-364,73,105,-362,104,106,-376,134,106,-375,181,209,-381,-199,255,-365,-180,419,-379,154,455,-386,-90,510,-380,150,480,-349,90,510,-380,-171,165,-370,-152,28,-351,-88,28,-351,-73,105,-362,88,28,-351,152,28,-351,165,136,-365,35,122,-341,-177,105,-344,179,125,-348,199,255,-365,-199,375,-365,211,367,-326,-150,480,-349,-121,510,-322,121,510,-322,-28,540,-349,28,540,-349,-151,-1,-321,-181,29,-321,-89,-1,-321,-78,18,-331,89,-1,-321,59,29,-321,151,-1,-321,162,18,-331,-59,29,-321,181,29,-321,-56,75,-327,-46,107,-333,46,107,-333,-18,125,-332,-29,120,-289,-210,267,-323,208,256,-334,-210,391,-294,205,403,-304,-180,451,-322,180,451,-322,61,540,-296,-135,-8,-275,105,-8,-275,-189,45,-275,-51,75,-305,51,75,-305,187,45,-305,-186,105,-305,29,120,-289,-184,165,-282,195,195,-305,217,315,-275,-218,345,-275,-182,453,-275,155,485,-305,-123,512,-275,-61,540,-296,-15,548,-275,-152,-1,-256,-88,-1,-256,88,-1,-256,152,-1,-256,-184,24,-275,-56,24,-275,56,24,-275,184,24,-275,-51,45,-275,51,45,-275,189,45,-275,-54,77,-273,54,77,-273,-185,76,-275,-46,107,-276,46,107,-276,183,105,-283,178,87,-264,-158,135,-253,46,126,-247,186,195,-274,-201,255,-245,208,276,-245,182,453,-275,123,512,-275,-121,0,-229,121,0,-229,-180,30,-230,-60,30,-230,60,30,-230,180,30,-230,-180,60,-230,-167,82,-242,-60,60,-230,-73,83,-242,60,60,-230,73,83,-242,180,60,-230,-160,105,-250,-137,104,-235,-73,105,-249,-111,94,-227,73,105,-249,103,104,-234,-132,137,-238,-46,126,-247,75,127,-238,105,130,-234,128,94,-227,132,137,-238,158,135,-253,-151,179,-228,151,179,-228,-172,195,-245,172,195,-245,-152,482,-125,45,536,-125,-153,27,-198,-87,27,-198,87,27,-198,153,27,-198,-153,63,-198,-87,63,-198,87,63,-198,153,63,-198,105,66,-194,-77,142,-213,-121,149,-229,-15,132,-215,71,146,-185,105,154,-208,133,167,-219,-176,216,-215,176,216,-215,-208,309,25,203,405,-155,-135,45,-189,-105,45,-189,105,45,-189,135,45,-189,-128,174,-185,-180,450,-145,-16,541,-96,154,206,55,-117,508,-125,-211,364,49,-202,405,55,180,450,-104,118,509,-95,-54,151,85,15,144,55,-182,237,91,156,487,25,-122,179,55,57,151,55,122,179,55,210,327,46,-81,536,-5,66,542,-5,103,531,26,182,237,91,-130,525,56,-92,542,36,-15,553,-5,197,285,115,-183,464,115,206,375,85,190,435,145,-34,572,39,34,572,39,-43,150,114,-197,285,145,-190,435,145,130,525,56,-106,556,56,-134,557,76,106,556,56,44,583,45,119,585,70,-119,585,70,-91,661,70,-45,645,58,-15,694,68,56,688,71,91,661,70,43,150,114,-75,151,102,-127,174,85,75,151,102,127,174,85,-157,201,85,167,193,114,-144,525,75,161,497,83,144,525,75,-180,600,100,173,525,106,180,600,100,-180,600,100,-160,645,94,155,668,97,-148,688,101,-97,724,98,117,718,101,-31,750,100,31,750,100,103,74,132,147,94,131,135,45,139,-160,165,120,-137,164,105,-136,74,133,-105,153,102,-92,92,131,-75,136,118,15,149,110,105,153,102,137,164,105,-186,195,143,186,195,143,-196,255,145,196,255,145,183,464,115,-175,495,108,175,495,108,-239,658,161,180,600,100,209,658,130,176,716,133,-176,716,133,-124,752,128,124,752,128,-40,782,128,60,780,130,-156,24,155,-135,18,151,-105,18,151,84,24,155,105,18,151,156,24,155,-175,45,167,-62,70,163,-84,24,155,58,105,157,181,115,159,-58,105,157,-48,136,145,48,136,145,-31,151,145,31,151,145,-189,405,175,189,405,175,-193,465,145,193,465,145,239,542,161,-244,585,156,244,585,156,239,658,161,208,717,162,-198,767,195,-135,818,211,-28,810,160,28,810,160,123,782,158,-153,-2,186,-182,27,186,-87,-2,186,-76,15,176,87,-2,186,58,27,186,135,3,165,153,-2,186,164,15,176,-58,27,186,182,27,186,-32,153,175,32,153,175,-196,255,175,15,172,201,196,255,175,-181,345,193,174,345,208,243,506,186,-243,506,186,-269,585,192,269,615,192,-269,615,192,-249,705,204,166,794,199,-105,-9,205,-135,-9,205,135,-9,205,105,-9,205,-52,105,205,-51,45,205,51,45,205,189,45,205,-189,45,205,-181,105,222,48,135,205,181,105,222,-48,135,205,-36,164,208,-15,182,216,36,164,208,-180,241,220,41,195,238,179,261,219,161,374,264,-186,402,207,186,402,207,-203,435,203,203,435,203,-238,452,256,242,477,216,272,535,216,267,645,196,-271,722,249,249,763,234,225,797,226,-196,797,211,187,814,218,-31,840,220,31,840,220,105,842,247,105,818,203,-151,0,251,-89,0,251,89,0,251,151,0,251,-182,27,256,-58,27,256,58,27,256,182,27,256,57,45,259,-58,65,256,-183,45,259,-58,105,225,-84,105,256,58,105,225,182,64,256,151,130,251,-88,165,251,-151,130,251,51,165,226,88,165,251,144,225,248,-144,225,248,-41,195,238,-77,197,252,75,225,260,-43,222,259,132,315,261,-147,285,247,-137,343,267,137,343,267,-205,425,235,241,449,276,-271,507,246,271,507,246,-291,555,265,-295,585,265,295,585,265,291,555,265,271,722,249,-249,763,234,-225,797,226,-135,847,243,-105,842,247,135,847,243,-241,873,250,-205,903,249,-164,857,240,-15,851,265,164,857,240,235,893,254,-173,877,247,205,903,249,-158,23,289,-75,15,264,82,23,289,165,15,264,-57,45,259,77,45,294,183,45,259,73,76,266,-167,76,266,-135,88,277,-105,88,277,84,105,256,105,88,277,135,88,277,105,135,256,105,255,265,-75,315,302,15,241,279,-114,315,276,-161,374,264,-177,392,295,-231,428,325,-291,645,265,291,645,265,-244,884,265,244,884,265,-138,860,267,138,860,267,179,901,281,-166,884,268,-185,897,258,-168,882,284,210,931,279,-225,914,264,-240,931,279,-197,912,269,-179,901,281,240,931,279,-210,931,279,-127,27,312,-113,27,312,-82,23,289,113,27,312,127,27,312,158,23,289,-163,45,294,-146,45,309,-77,45,294,-94,45,309,94,45,309,163,45,294,146,45,309,-158,68,289,-127,63,312,-82,68,289,82,68,289,113,63,312,158,68,289,-15,334,336,75,315,302,-75,340,324,-121,359,312,140,366,295,75,340,324,270,480,310,-293,645,325,293,645,325,-266,740,295,266,740,295,-248,794,296,248,794,296,-138,855,292,-105,841,317,-15,853,325,135,841,311,138,855,292,-222,852,301,-195,825,321,-165,858,300,165,843,312,195,842,311,215,825,313,45,336,332,75,356,356,-218,414,355,218,414,355,247,442,355,-272,476,385,-294,555,355,287,525,385,-240,750,340,-224,792,323,240,750,340,-195,802,334,-166,824,329,177,808,339,-75,356,356,15,346,355,-246,443,415,-287,525,385,-269,688,368,269,688,368,239,718,397,-59,840,369,59,840,369,120,810,400,-15,842,376,-178,391,385,113,391,458,152,389,432,271,478,408,-284,555,415,289,585,385,-239,718,397,-178,779,398,148,779,428,-120,810,400,15,813,435,-152,389,432,-213,418,436,207,422,456,240,450,460,-270,481,428,270,541,460,-270,541,460,270,601,431,-238,686,427,211,722,431,-148,779,428,-149,750,460,-62,811,431,62,811,431,-93,390,461,-75,413,499,75,413,499,-240,450,460,267,493,447,242,575,493,-181,721,461,212,574,522,149,750,460,-90,780,460,90,780,460,-177,421,488,177,421,488,-213,447,493,213,447,493,-241,479,491,241,479,491,-242,575,493,-212,574,522,-145,715,487,67,752,492,125,723,492,-15,787,468,-45,755,494,45,471,558,135,441,528,-181,449,521,-135,441,528,181,449,521,-211,478,521,211,478,521,-247,525,498,-218,525,527,218,525,527,-186,607,523,-75,711,516,75,696,523,-24,719,520,-151,479,550,151,479,550,-180,513,550,180,513,550,-180,540,550,154,574,551,-154,574,551,-15,675,538,-31,510,580,31,510,580,34,542,580,-34,542,580],n:[-46,-45,-77,24,-24,-94,46,-45,-77,-23,11,-97,-54,11,-83,52,19,-83,51,-16,-84,-49,-4,-87,-24,9,-97,-49,34,-80,24,9,-97,49,34,-80,24,-65,-72,67,-47,-58,-94,-9,-34,91,-30,-30,93,18,-31,-94,20,-27,-94,-8,-32,94,20,-27,94,-8,-32,-27,62,-74,-55,59,-58,30,51,-81,63,42,-65,-67,-47,-58,-25,-57,-78,9,-51,-85,75,-34,-56,-99,-13,5,-96,19,19,-98,17,-8,98,17,-8,-98,-17,-8,99,-12,-8,-97,-12,21,-98,16,8,-30,51,-81,-43,-38,-82,-75,-34,-56,-25,-45,-86,43,-38,-82,53,-28,-80,-95,-17,-28,95,-17,-28,99,-13,5,-93,4,38,96,19,19,93,4,38,-62,-11,78,62,-11,78,97,-12,21,98,16,8,-99,-3,13,99,-3,13,-80,33,-51,-60,43,-68,60,43,-68,30,68,-67,-46,-75,-47,46,-75,-47,-87,-27,-41,-99,-2,-14,99,-2,-14,91,-9,-40,-99,7,10,99,7,10,-92,19,35,92,19,35,-71,22,67,71,22,67,-62,3,78,-7,35,93,-25,19,95,23,30,93,27,3,96,62,3,78,-26,-11,96,26,-11,96,-79,-21,58,79,-21,58,-32,-45,83,29,-31,90,-93,20,-30,93,20,-30,-59,78,-23,-30,89,-35,59,78,-23,-23,-93,-30,92,-35,-16,-99,-2,10,-92,34,19,-77,35,53,77,35,53,-47,48,74,47,48,74,-56,-42,71,56,-42,71,-85,51,10,85,51,10,-56,74,37,30,95,10,-73,-62,-29,7,-93,-37,73,-62,-29,-100,3,0,86,-50,-7,99,-2,10,92,34,19,54,62,56,-73,51,45,-23,59,77,-18,73,66,-78,-10,61,78,-10,61,-7,23,97,56,74,37,40,-84,-37,-25,-86,-45,-73,-43,-53,-91,28,30,-54,62,56,-90,38,22,68,66,32,22,80,55,0,-37,93,40,-75,-53,93,-33,-18,100,3,0,99,-10,-11,-68,66,32,-7,-29,-96,-28,-4,-96,8,-7,-99,16,-20,-97,42,-22,-88,-20,-60,-77,-42,-22,-88,73,-43,-53,-94,-28,-17,-89,40,-20,89,40,-20,-25,89,39,25,89,39,-43,-34,-84,-7,-58,-81,21,-38,-90,7,-58,-81,30,-47,-83,43,-34,-84,55,-16,-82,-55,-16,-82,-55,12,-82,63,11,-77,-76,31,-57,76,31,-57,54,52,-67,-61,74,27,61,74,27,2,-73,-68,-22,-56,-80,30,-50,-81,-53,-41,-74,53,-41,-74,71,-10,-70,-84,-6,-54,-69,25,-68,69,25,-68,-57,42,-70,-43,84,-33,-54,67,-52,49,63,-60,43,84,-33,-18,98,-11,18,98,-11,4,-69,-73,-78,-31,-55,75,-16,-64,83,12,-54,-83,12,-54,-71,43,-56,83,39,-39,54,67,-52,-23,-24,-94,7,-40,-91,31,-80,-52,-31,-80,-52,-58,-34,-74,-20,-26,-94,23,-24,-94,78,-31,-55,-93,-11,-36,-83,39,-39,71,56,-42,-41,82,-39,69,68,-25,41,82,-39,-73,-24,-64,-46,-39,-79,46,-39,-79,58,-34,-74,-46,-39,-79,46,-39,-79,68,-19,-71,-42,-85,-32,-86,-16,-49,86,-15,-48,93,-11,-36,-93,18,-33,97,14,-17,-69,68,-25,-55,82,-14,55,82,-14,-13,96,-25,13,96,-25,-42,-84,-35,-84,-36,-39,42,-84,-35,61,-59,-53,-42,-84,-35,-84,-36,-39,42,-84,-35,61,-59,-53,84,-36,-39,84,-36,-39,93,-8,-37,76,-57,-32,-76,-57,-32,19,-96,-19,36,-92,12,-99,-9,-7,99,-11,-12,-96,26,-7,94,32,-10,-83,54,-15,83,54,-15,28,96,-4,-18,-97,14,-18,-97,14,-100,-5,4,99,3,-10,-99,3,-10,97,-8,-23,-100,-5,6,-36,-92,12,-90,-11,41,97,-20,15,99,-11,-2,-100,4,-2,-83,56,-1,70,70,-9,-55,83,0,-28,96,-4,-7,100,1,-37,-90,22,37,-90,22,-37,-90,22,37,-90,22,-87,-50,5,87,-50,5,-87,-50,5,87,-50,5,100,-5,4,-100,-5,4,100,-5,4,94,26,22,-94,26,22,-93,32,19,73,-56,40,-73,-56,40,94,3,35,84,37,38,-59,-3,80,-11,-93,36,89,-26,38,-92,-37,12,95,-30,5,83,56,-1,55,83,0,-2,-95,30,2,-95,30,-85,-40,34,85,-40,34,-85,-40,34,85,-40,34,-85,38,36,-64,63,44,85,38,36,65,59,48,-85,38,36,-65,59,48,85,38,36,-60,31,74,-26,48,84,61,0,79,10,74,67,-61,0,79,-19,42,89,-35,-23,91,11,-93,36,-13,-69,71,7,-38,92,12,75,65,35,-23,91,59,-3,80,-67,-56,48,67,-56,48,-79,-43,43,79,-43,43,-68,73,0,20,98,-2,-50,-51,70,50,-51,70,-50,-51,70,50,-51,70,-50,51,70,50,51,70,-50,51,70,50,51,70,-23,65,73,-26,-92,30,-37,-53,76,-7,-99,13,31,-94,11,43,-84,32,57,-68,47,-80,-59,12,80,-59,12,-98,-19,4,94,34,2,-28,0,96,28,0,96,-28,0,96,28,0,96,-57,-82,9,-82,57,1,-7,99,-8,72,-70,0,-52,86,-1,-100,8,5,-96,28,4,82,57,-1,53,85,-5,-19,-98,2,7,-100,5,-88,-42,-22,73,68,-5,-56,-83,-1,26,-96,6,56,-83,-1,99,-10,6,-37,92,-11,31,94,-12,51,83,-23,88,-42,-22,-68,58,-45,-49,76,-43,-7,98,-16,99,-13,-1,-96,17,-24,99,12,10,100,3,-9,-17,59,-79,17,59,-79,6,-100,-6,-100,5,3,-100,3,-9,68,58,-45,-50,39,-78,-51,7,-86,50,39,-78,19,37,-91,37,1,-93,-37,1,-93,-26,24,-94,-13,17,-98,-4,36,-93,16,34,-93,26,24,-94,-6,-100,-6,-1,-91,-41,-49,-74,-46,1,-91,-41,49,-74,-46,-71,-61,-34,73,-37,-57,-72,32,-62,85,38,-37,72,32,-62,-53,0,-85,66,-11,-75,53,0,-85,-53,0,-85,-47,18,-87,45,27,-85,-43,35,-83,-28,49,-83,33,47,-82,-9,58,-81,9,58,-81,-24,-22,-95,41,-23,-88,22,-18,-96,-61,-27,-74,-41,-47,-78,-25,-21,-94,-12,-66,-74,38,-25,-89,35,-63,-70,6,-99,15,12,-66,-74,41,-47,-78,-91,-17,-38,91,-17,-38,-99,-4,-11,99,-4,-11,96,17,-24,-84,6,-53,84,6,-53,-74,25,-62,53,0,-85,63,24,-74,52,47,-71,-52,47,-71,-36,61,-71,36,61,-71,-11,71,-70,17,70,-69,-52,-47,-71,-22,-59,-78,22,-59,-78,-52,-47,-71,-22,-59,-78,52,-47,-71,-82,-12,-56,85,-10,-52,52,-47,-71,-86,-20,-47,89,-14,-42,86,-20,-47,70,-64,-32,-70,-64,-32,35,-94,2,-35,-94,2,-99,-8,10,99,-8,10,-89,-19,-41,89,-19,-41,74,-25,-62,-76,-6,-65,76,-6,-65,74,25,-62,63,49,-60,-46,52,-72,-12,73,-67,-8,82,-57,8,82,-57,36,73,-59,-44,-86,-27,-86,-40,-31,44,-86,-27,64,-63,-43,-44,-86,-27,-86,-40,-31,21,-81,-54,44,-86,-27,64,-63,-43,86,-40,-31,86,-40,-31,66,-74,17,-66,-74,17,-99,5,13,-25,-84,47,99,5,13,-91,1,41,89,-3,45,76,-41,-51,-76,-41,-51,-86,-7,-50,86,7,-50,-86,7,-50,-77,35,-52,29,61,-74,19,-98,-4,-19,-98,-4,19,-98,-4,-19,-98,-4,98,-8,20,99,-8,-13,-99,-8,-13,99,-7,-13,-99,-7,-13,-91,7,41,-94,-16,29,91,7,41,94,-16,29,65,-57,50,17,-81,56,-65,-57,50,-80,-2,60,-23,-61,76,81,11,58,75,-62,23,-93,-36,4,93,-36,4,-79,-55,-29,79,-55,-29,-74,-63,-23,76,-53,-38,88,-29,-39,85,20,-48,-92,18,-34,75,27,-60,49,26,-83,-31,42,-85,18,40,-90,-9,94,-33,9,94,-33,-12,92,-37,25,85,-46,-35,-91,24,35,-91,24,-35,-91,24,35,-91,24,-85,-46,24,85,-46,24,-85,-46,24,85,-46,24,-96,-1,27,86,42,29,-96,-1,27,89,2,46,51,33,79,-89,2,46,86,43,29,46,6,88,38,3,93,-46,6,88,-67,-31,67,-38,3,93,41,-2,91,-41,-2,91,23,-61,76,23,-25,94,3,-40,91,-7,-62,78,67,-15,73,-60,6,80,-74,-40,55,74,-40,55,-69,-69,-23,74,-64,-19,-88,-41,-25,88,-41,-25,-96,-21,-17,-98,-7,-17,98,-7,-17,96,-21,-17,92,18,-34,-75,27,-60,-49,26,-83,33,73,-60,12,92,-37,-33,73,-60,-61,14,-78,13,36,-92,31,48,-82,-4,99,-14,-31,48,-82,54,16,-83,40,49,-78,-13,36,-92,-56,-64,53,57,-77,27,-56,-64,53,57,-77,27,96,-1,27,-74,0,67,96,-1,27,-63,67,40,-62,68,39,-19,82,54,19,82,54,-51,33,79,-19,82,54,19,82,54,-18,6,98,28,-24,93,-41,-45,79,8,-61,79,-61,-30,74,-75,-62,23,-53,-85,-8,-68,-72,-11,-96,21,-17,96,21,-17,-94,9,-31,94,9,-31,61,78,-10,-61,78,-10,-63,62,47,73,67,-7,55,58,-60,59,59,55,-49,58,65,-32,37,-87,-57,19,80,73,67,-10,63,62,47,57,19,80,49,58,65,-12,-54,84,12,-54,84,56,-64,53,-12,-54,84,12,-54,84,56,-64,53,-74,0,67,-47,0,89,74,0,67,47,0,89,-47,0,89,74,0,67,47,0,89,-55,65,52,-12,54,84,55,65,52,-55,65,52,-12,54,84,55,65,52,-7,-73,68,41,-45,79,-35,-73,58,-49,-82,31,59,-77,25,35,-73,58,87,-48,-12,-97,21,12,97,21,12,-91,33,26,91,33,26,-80,20,57,80,20,57,39,78,49,-17,96,21,-4,99,10,-5,83,56,-39,78,49,-33,20,92,-23,43,87,29,50,82,-6,55,83,10,32,94,33,28,90,21,-74,64,19,-94,27,-60,-80,-3,60,-80,-3,75,-66,-5,-89,-45,3,-99,-8,9,98,-16,9,-73,56,39,-54,43,72,73,56,39,-42,61,67,-21,69,69,38,72,58,-19,-94,27,5,-88,48,-74,-66,13,-98,-16,9,-87,39,31,87,39,31,74,51,44,-17,94,28,17,94,28,35,84,42,-4,95,31,-41,-91,9,11,-92,39,27,-93,26,90,-43,11,-97,6,24,97,10,23,-74,51,44,-53,74,42,43,72,54,-35,84,42,4,83,55,-27,-93,26,-54,-81,23,51,-80,32,71,-62,34,-90,-40,20,91,6,41,-91,6,41,88,26,40,-74,39,55,64,51,57,-43,72,54,-43,60,67,-18,83,53,18,83,53,-5,-91,42,7,-80,60,-7,-80,60,-71,-62,34,90,-31,30,74,30,61,-54,49,68,57,31,76,43,60,67,-26,71,66,26,71,66,-35,-80,48,35,-80,48,-55,-65,53,55,-65,53,-74,-40,54,74,-40,54,-74,30,61,-57,31,76,-42,46,78,19,60,78,36,49,79,-4,73,68,-13,60,79,8,-65,76,14,-67,73,-37,-62,69,-14,-67,73,37,-62,69,-56,-40,72,56,-40,72,-79,-2,61,-62,0,79,62,0,79,-46,42,79,-21,43,88,21,37,90,-7,46,88,-22,-38,90,22,-38,90,-39,-10,92,39,-10,92,-39,11,91,28,29,92,-28,29,92,-4,29,96,-9,-20,98,9,-20,98,9,14,99,-9,14,99],i:[0,1,2,0,3,1,0,4,3,1,5,2,3,5,1,3,4,5,4,6,5,4,7,6,7,8,6,7,9,8,8,10,6,6,10,11,8,11,10,8,9,11,0,2,12,12,2,13,0,14,4,2,5,15,15,5,16,5,6,16,7,17,9,7,18,17,6,11,19,6,19,20,9,21,11,9,22,21,21,23,11,11,23,24,25,0,26,0,12,26,26,12,27,27,13,28,27,12,13,13,2,15,0,25,14,29,14,25,14,30,31,14,31,4,16,6,32,4,33,7,4,31,33,6,34,32,7,33,18,18,33,35,6,20,34,18,35,36,18,36,17,20,19,34,9,17,22,11,24,19,22,37,21,21,37,23,38,39,40,38,27,41,38,40,27,41,27,42,27,40,26,25,40,39,25,26,40,27,28,42,25,39,43,28,13,44,25,43,29,13,15,45,13,45,44,29,30,14,29,46,30,15,16,47,15,47,45,48,45,47,32,47,16,31,30,49,32,50,47,31,49,33,33,49,35,32,34,51,32,51,50,34,19,51,19,52,51,17,53,22,17,36,53,19,24,54,19,54,52,22,55,37,22,53,55,55,56,37,23,57,24,37,58,23,23,58,57,59,41,60,59,38,41,59,61,38,41,42,60,38,61,39,39,61,62,42,28,63,42,63,64,39,65,43,39,62,65,28,44,66,28,66,63,43,67,29,43,65,67,44,45,68,44,68,66,29,69,46,29,67,69,45,48,70,45,70,68,46,71,30,46,69,71,69,72,73,69,73,71,72,74,75,72,75,73,48,47,70,74,70,75,30,71,49,47,50,76,47,76,70,75,70,76,71,73,77,73,75,77,71,77,49,77,75,78,75,76,50,75,50,78,35,49,79,49,77,79,51,80,50,78,50,80,79,77,81,77,78,82,77,82,81,78,80,82,35,79,36,51,52,80,36,79,53,52,54,80,55,83,56,55,53,83,24,57,84,24,84,54,56,83,85,56,85,86,56,86,37,37,86,58,57,87,84,58,87,57,86,87,58,59,60,88,60,42,64,60,64,89,61,90,91,61,91,62,62,92,65,62,91,92,63,66,93,65,69,67,65,92,69,92,94,69,66,68,70,66,70,93,95,93,70,69,94,72,94,95,74,94,74,72,95,70,74,79,96,53,79,81,96,81,82,97,81,97,96,80,54,97,80,97,82,83,98,85,83,53,98,84,87,99,84,99,54,85,98,100,85,100,86,86,100,101,86,101,87,59,88,102,88,60,103,60,104,103,59,102,61,61,102,105,60,89,106,60,106,104,61,105,90,89,64,107,64,108,107,64,63,108,93,109,108,93,108,63,91,110,92,92,111,94,110,112,111,110,111,92,93,95,109,111,95,94,53,96,113,54,114,97,53,100,98,53,113,100,113,115,100,54,99,116,54,116,114,114,116,115,100,116,101,115,116,100,99,87,116,101,116,87,103,117,118,103,118,88,119,88,118,119,102,88,103,104,117,105,120,90,90,120,91,91,120,121,120,122,121,123,107,108,123,108,109,91,121,110,110,121,112,95,111,109,124,109,111,96,97,125,96,125,113,97,114,125,113,125,115,114,115,125,118,117,126,117,104,127,104,106,128,104,128,127,106,89,128,127,128,129,105,122,120,89,107,128,123,128,107,122,130,121,121,130,112,124,123,109,124,111,112,131,132,133,131,133,134,134,133,135,132,136,133,132,137,136,118,126,136,133,136,126,133,126,135,119,118,136,137,119,136,126,117,138,126,138,135,119,139,102,105,102,139,117,127,138,138,127,129,105,139,140,105,130,122,105,140,130,128,123,141,130,142,112,112,142,143,112,143,124,124,143,123,144,131,145,145,146,147,145,131,146,147,146,148,131,134,146,146,149,148,146,134,149,144,132,131,134,135,149,149,135,150,151,137,132,151,152,137,135,153,150,152,154,137,119,137,154,135,138,153,119,154,139,138,129,155,138,155,153,153,155,156,139,154,140,129,128,141,129,141,155,140,157,130,130,157,142,141,123,158,143,158,123,159,145,147,160,144,145,147,148,161,162,151,144,148,149,161,161,149,163,149,164,163,149,150,164,144,151,132,165,152,151,165,166,152,150,153,167,150,167,164,166,154,152,166,168,154,153,156,167,154,169,140,168,169,154,168,170,169,155,141,171,155,171,156,141,172,171,140,169,157,157,169,173,157,173,142,142,173,174,142,174,143,141,158,172,143,174,172,143,172,158,145,159,160,147,175,159,147,161,175,162,144,160,162,176,151,163,164,177,176,165,151,164,178,177,165,179,166,164,167,178,179,180,166,180,168,166,167,156,181,171,182,156,171,172,182,183,160,184,183,162,160,160,159,185,184,160,185,185,159,186,159,175,186,186,175,187,187,161,188,187,175,161,188,161,189,161,163,189,163,177,190,191,165,176,179,192,180,167,181,178,168,180,170,180,192,170,156,193,181,156,182,193,170,194,169,172,174,182,182,195,193,174,196,182,197,183,198,198,184,199,198,183,184,199,184,200,187,188,201,201,189,202,201,188,189,202,189,203,184,185,200,186,204,185,205,176,197,189,190,203,203,190,206,183,197,162,176,162,197,189,163,190,190,177,207,165,208,179,165,191,208,177,178,209,177,209,207,179,208,192,178,181,209,192,210,170,170,210,211,182,212,195,170,211,194,194,213,169,169,213,173,173,213,214,173,214,174,174,214,196,182,196,212,198,215,216,198,217,215,198,199,217,199,218,217,201,219,220,201,221,219,201,202,221,202,222,221,199,223,218,202,224,222,198,216,197,199,200,223,223,200,225,201,220,187,202,203,224,197,216,205,200,226,225,187,220,227,203,206,224,200,185,228,200,228,226,226,228,229,185,204,228,187,204,186,187,227,204,176,205,230,206,190,231,176,230,191,190,207,231,191,230,208,207,209,231,208,232,192,209,181,233,192,232,234,181,235,233,192,234,210,181,193,235,195,235,193,214,236,196,196,236,212,215,217,237,219,221,238,217,218,223,221,222,224,216,239,205,223,225,240,220,241,227,224,206,242,205,239,243,225,226,229,225,229,240,227,241,244,204,227,244,228,244,229,228,204,244,205,243,245,206,246,242,205,245,230,206,231,246,231,247,246,231,209,247,230,248,208,208,248,232,234,249,210,210,249,211,235,195,250,195,212,250,211,251,252,211,252,194,194,252,213,213,252,253,213,253,214,214,253,236,215,237,254,217,255,237,219,238,256,221,257,238,215,258,216,215,254,258,217,223,255,223,259,255,219,260,220,219,256,260,221,224,257,224,261,257,216,258,239,223,240,262,223,262,259,220,263,241,220,260,263,224,242,264,224,264,261,240,265,262,241,263,266,239,267,243,240,229,268,240,268,265,241,269,244,241,266,269,242,270,264,271,264,270,243,267,245,267,272,245,244,269,273,244,273,229,242,246,274,242,274,270,245,275,230,246,247,276,246,276,274,209,233,247,232,249,234,233,235,277,235,250,277,249,251,211,212,278,250,212,236,278,254,237,279,237,255,279,256,238,280,238,257,280,258,254,281,255,259,282,260,256,283,257,261,284,258,281,239,259,262,282,260,283,263,261,264,284,239,285,267,239,281,285,267,285,286,262,265,287,262,287,282,265,288,287,263,289,266,263,283,289,266,289,290,264,291,284,271,291,264,267,286,292,286,293,292,265,294,288,295,288,294,265,268,294,266,290,296,269,266,296,290,297,296,267,292,272,292,293,298,292,298,272,293,295,298,295,294,299,295,299,298,268,229,299,268,299,294,269,296,300,269,300,273,296,297,301,296,301,300,297,302,303,297,303,301,271,270,304,302,271,304,302,304,303,272,305,245,272,298,305,270,274,306,270,306,304,303,304,306,245,305,307,274,308,306,245,307,275,274,276,308,249,309,251,253,310,236,281,254,311,254,279,311,255,312,279,255,282,312,283,256,313,256,280,313,257,314,280,257,284,314,281,311,315,312,282,316,283,313,317,314,284,318,281,315,285,286,285,315,286,315,293,295,316,288,288,316,287,316,282,287,283,317,289,290,289,319,290,319,297,302,318,271,271,318,291,318,284,291,315,295,293,297,319,302,298,320,321,298,299,320,299,322,320,299,229,322,229,273,323,273,300,323,300,324,323,300,301,324,301,325,324,301,303,325,298,321,305,321,320,305,303,306,325,307,305,326,308,327,306,307,326,275,308,276,327,230,275,328,247,233,329,233,277,329,310,278,236,279,312,311,280,314,313,311,330,315,311,312,331,311,331,330,312,316,331,313,332,317,313,314,333,313,333,332,314,318,333,315,316,295,330,331,316,330,316,315,289,317,319,317,332,319,332,333,319,302,319,318,333,318,319,229,323,322,305,320,334,325,306,327,325,327,324,305,334,326,230,328,248,249,335,309,252,336,253,253,336,310,323,324,337,275,326,328,232,335,249,309,338,251,251,338,252,252,338,336,324,327,337,248,339,232,232,339,340,329,277,341,341,277,250,278,342,250,310,342,278,320,322,343,322,323,344,334,320,343,326,334,345,248,328,339,232,340,335,250,346,341,342,346,250,322,344,343,334,343,347,348,323,349,323,337,349,334,347,345,276,247,350,338,351,336,310,352,353,310,353,342,344,323,348,337,327,354,327,276,354,326,345,328,346,329,341,335,355,309,309,355,356,309,356,338,336,351,357,336,357,310,310,357,352,276,350,358,335,359,355,338,356,351,342,353,346,276,358,354,247,329,360,247,360,350,360,329,361,351,356,362,351,362,357,357,362,363,357,363,352,352,363,353,343,344,364,345,365,328,328,365,339,340,366,335,335,366,359,329,346,361,346,353,367,356,355,368,355,369,368,356,368,362,353,370,367,353,363,370,362,371,363,363,372,370,363,371,372,373,374,368,368,375,362,368,374,375,362,375,371,374,376,375,375,376,371,371,376,377,371,377,378,344,348,379,347,380,381,347,343,380,348,382,379,348,383,382,348,349,383,347,381,384,349,337,385,349,385,383,347,384,345,337,354,385,350,360,358,340,339,366,359,386,355,346,367,387,367,388,387,355,386,369,386,389,369,369,373,368,367,370,372,367,372,388,388,372,390,372,391,390,389,373,369,372,371,391,392,393,373,373,393,374,371,394,391,371,378,394,393,395,374,395,396,374,374,396,376,377,397,378,378,397,394,396,398,376,376,398,399,376,399,377,377,399,397,400,401,402,403,404,405,405,406,407,405,404,406,407,406,408,364,344,409,344,379,409,400,382,410,400,411,401,400,410,411,401,411,385,381,406,404,381,380,406,406,380,408,380,343,364,408,380,364,382,383,410,383,411,410,384,381,412,403,381,404,403,412,381,383,385,411,384,412,345,385,354,413,345,414,365,354,358,415,361,346,416,359,417,386,346,387,418,346,418,416,387,388,390,387,390,418,386,417,389,389,419,393,420,394,421,394,422,421,423,424,395,395,424,396,397,425,394,394,425,422,398,426,399,399,425,397,399,427,425,426,427,399,428,405,429,429,405,430,431,400,432,432,402,433,432,400,402,428,434,405,405,407,430,430,435,436,430,407,435,431,437,400,402,438,433,434,403,405,435,407,439,402,401,438,407,408,440,408,364,440,407,440,439,400,441,382,379,382,441,437,441,400,401,385,438,434,412,403,364,442,440,379,441,443,409,379,443,438,385,413,345,412,414,413,354,415,358,360,415,339,365,444,339,444,366,360,361,445,366,446,359,361,416,447,359,446,417,416,418,447,418,390,447,447,390,448,417,449,389,390,420,450,390,450,448,389,449,419,420,421,451,420,451,450,393,419,395,395,419,423,421,452,451,421,422,452,423,453,424,424,426,396,396,426,398,424,454,426,426,455,456,426,456,427,427,457,425,428,458,459,428,429,458,429,430,458,458,430,460,430,436,461,460,430,461,431,462,463,431,432,462,432,464,462,432,433,464,462,464,465,433,466,464,465,464,466,428,459,434,436,467,461,433,468,466,436,435,467,431,463,437,433,438,468,439,440,469,439,469,435,437,470,441,434,471,412,434,459,471,440,442,469,364,472,442,364,409,472,441,470,443,409,470,472,409,443,470,438,413,473,412,471,414,413,415,473,414,471,365,365,471,474,415,475,473,415,445,475,415,360,445,365,474,444,447,448,476,446,477,417,449,477,478,449,417,477,448,450,479,449,478,480,449,480,419,450,451,479,419,481,423,422,425,482,422,482,452,457,482,425,454,455,426,427,456,457,458,483,484,458,460,483,462,485,486,462,465,485,460,461,467,465,466,468,467,435,487,467,487,488,463,489,437,468,438,490,459,491,492,437,489,493,438,494,490,435,469,495,435,495,487,437,493,470,459,492,471,469,496,495,469,497,496,469,442,497,442,472,497,470,493,498,472,470,498,438,473,494,471,492,499,472,498,500,473,501,494,471,499,474,473,475,501,445,502,475,474,503,444,445,504,502,444,505,366,444,503,505,445,361,506,445,506,504,366,505,446,361,447,506,446,505,477,507,477,505,447,476,506,506,476,508,476,448,509,448,479,509,479,451,510,419,480,511,419,511,481,481,453,423,451,452,512,452,513,512,481,514,453,453,514,454,453,454,424,482,515,452,452,515,513,454,516,455,455,516,456,456,517,518,457,519,482,456,518,519,456,519,457,516,517,456,458,484,520,484,483,520,483,460,521,462,486,522,486,485,522,485,465,523,458,524,459,458,520,524,460,467,525,460,525,521,462,526,463,462,522,526,465,468,527,465,527,523,459,524,491,467,488,525,463,528,489,463,526,528,468,490,527,488,487,529,491,530,492,487,531,529,529,531,532,489,533,493,489,528,533,490,494,534,534,494,535,487,495,531,532,531,536,492,537,499,495,496,531,536,531,496,493,538,498,493,533,538,533,539,538,535,494,540,537,541,499,496,497,542,536,496,542,536,542,543,497,472,500,498,538,500,538,539,544,538,544,500,540,494,501,542,497,545,540,501,546,499,541,547,499,547,474,501,475,546,474,547,548,475,549,546,474,548,503,475,502,549,503,550,505,505,550,507,506,508,551,507,552,477,508,476,553,476,509,553,477,554,478,477,552,554,478,554,555,509,479,556,509,556,557,478,555,480,480,555,511,479,510,558,479,558,556,510,451,558,451,512,558,481,559,560,481,511,559,481,560,514,454,561,562,454,562,516,519,518,563,519,563,482,482,563,515,559,564,560,560,565,514,514,566,454,514,565,566,454,566,561,516,567,517,517,567,518,563,568,515,515,569,513,513,569,512,564,565,560,565,570,566,568,571,515,515,571,569,520,483,521,522,485,523,520,572,524,521,525,573,522,574,526,523,527,575,524,530,491,524,572,530,525,488,576,573,525,576,526,574,577,526,577,528,527,490,578,575,527,578,488,529,576,528,577,579,490,534,578,530,537,492,530,580,537,580,581,537,582,529,532,528,583,533,528,579,583,579,584,583,584,585,535,585,534,535,581,582,536,581,536,537,582,532,536,533,583,539,583,584,586,583,586,539,584,535,586,537,536,543,586,535,539,537,543,541,497,500,545,539,535,540,543,545,541,542,545,543,544,539,587,539,540,587,541,545,588,545,500,589,500,544,589,541,588,547,587,540,546,547,588,590,587,546,549,547,590,548,548,591,503,503,591,592,550,503,592,593,550,592,593,507,550,504,506,502,502,506,551,508,553,551,553,509,557,555,594,511,556,558,595,559,511,596,512,597,558,559,596,564,566,598,561,561,598,562,562,567,516,518,599,563,563,599,600,563,600,568,512,569,597,566,570,601,566,601,598,565,602,601,565,601,570,598,601,603,568,600,604,568,604,571,565,564,605,596,605,564,596,606,605,565,607,602,565,605,607,602,608,601,602,607,608,569,571,609,571,604,609,569,609,597,605,610,607,605,606,610,572,520,611,520,612,611,520,521,612,521,613,612,521,573,613,574,522,614,522,615,614,522,523,615,523,616,615,523,575,616,572,617,530,572,611,618,572,618,617,573,576,619,573,619,613,612,613,619,612,619,620,574,614,621,574,621,577,575,578,622,575,622,616,615,616,622,615,622,623,530,624,580,530,617,624,580,624,625,580,625,581,617,618,625,617,625,624,581,625,582,576,529,626,576,626,619,582,625,626,582,626,529,620,619,626,620,626,625,577,627,579,579,627,628,579,628,584,577,621,628,577,628,627,584,628,585,578,534,629,578,629,622,585,628,629,585,629,534,623,622,629,623,629,628,588,545,630,545,589,630,589,544,631,587,549,631,544,587,631,548,632,633,548,590,632,590,588,632,549,634,631,631,634,635,548,633,591,549,502,634,507,593,552,551,553,636,553,557,636,555,637,594,556,595,638,594,639,511,594,637,639,595,558,640,595,640,638,511,641,596,511,639,641,558,597,642,558,642,640,598,643,644,598,644,562,562,645,567,567,645,646,567,646,518,518,646,647,518,647,599,596,641,606,641,648,606,648,649,610,649,650,603,649,603,610,598,603,643,650,643,603,599,647,600,647,651,600,651,652,604,651,604,600,652,653,609,652,609,604,597,609,642,653,642,609,648,610,606,601,608,603,607,610,608,610,603,608,618,611,625,620,625,612,611,612,625,621,614,628,623,628,615,614,615,628,630,589,654,589,631,654,588,630,632,631,635,654,635,634,655,592,591,633,593,592,656,634,502,657,502,551,658,502,658,657,552,593,659,551,636,658,552,659,554,554,660,555,557,556,661,555,660,637,556,638,661,639,662,641,641,663,648,662,663,641,640,642,664,648,663,649,663,665,649,665,666,649,667,652,651,667,642,653,667,653,652,649,666,650,666,643,650,666,644,643,562,644,645,647,646,651,633,632,668,630,654,669,654,655,669,654,635,655,593,670,659,659,671,554,636,557,661,554,671,660,637,672,639,673,638,640,639,672,662,640,674,673,640,664,674,662,665,663,667,664,642,666,665,675,666,675,644,646,676,677,646,677,667,646,667,651,644,675,645,645,675,678,645,678,676,645,676,646,668,632,669,632,630,669,633,668,679,669,655,680,634,681,655,634,657,681,656,592,679,633,679,592,656,670,593,658,636,682,636,661,682,671,683,660,660,683,637,661,638,684,672,685,662,662,686,665,662,685,686,664,687,674,664,667,687,665,688,675,676,689,677,675,689,678,676,678,689,679,668,690,668,669,690,656,679,691,679,690,691,681,657,692,656,691,670,657,693,692,657,658,693,670,694,659,658,682,693,659,694,671,661,684,695,683,696,637,684,638,697,637,696,672,673,697,638,673,674,697,672,698,685,699,674,687,686,700,665,701,700,686,677,687,667,665,700,688,688,702,675,675,702,689,689,703,677,703,687,677,690,669,704,669,705,704,669,680,705,680,706,705,680,655,681,670,691,707,670,707,694,682,708,693,694,696,671,682,661,695,682,695,708,671,696,683,684,697,695,696,698,672,697,674,709,698,710,685,711,674,699,685,710,701,685,701,686,712,699,687,700,713,688,688,713,702,703,714,687,689,714,703,691,690,715,690,704,715,681,716,680,681,692,716,691,715,717,691,717,707,692,693,718,707,719,694,693,708,720,694,719,696,708,695,720,695,697,709,696,721,698,698,721,722,674,711,709,698,722,710,723,701,710,699,712,711,700,701,713,714,724,712,714,712,687,724,725,712,713,726,702,713,727,726,702,726,689,689,726,714,704,705,715,705,706,728,680,729,706,680,716,729,717,715,730,715,705,731,716,692,732,692,718,732,719,707,717,717,730,733,693,720,718,719,717,733,718,720,734,719,735,696,719,733,736,719,736,735,734,720,695,734,695,737,696,735,721,735,736,721,737,695,711,711,695,709,722,723,710,722,738,723,738,739,723,711,712,725,701,723,713,713,723,739,740,724,741,740,725,724,739,741,727,739,727,713,726,727,741,726,741,724,726,724,714,715,731,730,728,706,729,729,716,732,730,742,733,730,731,742,705,728,731,729,732,743,732,734,743,732,718,734,733,742,744,743,734,745,733,744,736,745,734,737,736,744,746,745,737,711,745,711,747,721,736,722,736,746,722,746,748,722,722,748,738,711,725,747,738,748,739,747,725,740,748,741,739,748,749,741,740,741,749,731,728,742,728,729,743,742,728,750,728,743,751,744,742,750,751,743,752,743,745,752,744,750,748,744,748,746,750,753,748,752,745,747,753,752,740,753,749,748,753,740,749,752,747,740,728,751,750,750,751,752,750,752,753]},ld={p:[-22,611,-757,10,640,-775,35,614,-755,-53,650,-754,-30,680,-771,43,680,-763,10,840,-778,-52,865,-753,42,840,-762,-16,905,-754,31,901,-751,-12,538,-711,44,558,-693,57,640,-730,-60,680,-730,58,840,-730,36,990,-677,9,1002,-682,-13,458,-672,-50,499,-670,26,462,-669,36,488,-676,57,640,-690,-49,658,-671,27,784,-671,-18,800,-666,50,960,-650,-51,892,-668,-51,983,-628,-12,1021,-671,-52,458,-633,-55,563,-647,59,520,-650,-36,564,-605,44,602,-647,9,637,-640,-12,898,-629,31,1021,-628,-12,419,-592,45,437,-572,-56,438,-532,61,480,-610,-50,540,-591,61,520,-610,10,572,-597,39,960,-617,-30,962,-611,-5,983,-589,-17,1024,-623,-56,468,-490,-68,399,-496,33,373,-512,-19,368,-515,59,400,-502,64,442,-490,44,481,-492,-30,489,-488,10,495,-480,-45,221,-469,10,280,-499,32,219,-471,113,294,-472,-92,258,-471,-125,320,-467,-73,436,-486,-110,142,-389,152,175,-392,-168,320,-427,154,390,-434,-135,427,-435,-93,502,-393,53,479,-452,52,121,-363,-173,214,-393,126,124,-381,189,376,-389,190,263,-390,-171,422,-392,115,504,-359,27,540,-349,-134,18,-352,-92,21,-350,106,18,-352,148,21,-350,-68,119,-368,10,134,-363,191,168,-306,-208,360,-341,210,360,-330,190,420,-351,-169,458,-345,-40,539,-342,-173,16,-316,-33,113,-328,-80,12,-323,67,16,-316,160,12,-323,-210,259,-312,-211,382,-313,-129,499,-346,144,495,-290,-110,-8,-290,130,-8,-290,-51,76,-291,-50,61,-269,40,109,-290,55,40,-290,-33,111,-292,10,121,-290,190,59,-269,-185,40,-290,209,280,-250,207,400,-290,-131,501,-177,10,548,-290,-171,19,-228,-83,15,-221,69,19,-228,157,15,-221,61,79,-251,-173,65,-225,-174,160,-264,-110,97,-233,-93,137,-228,-67,114,-248,-30,133,-210,50,135,-211,51,116,-251,130,97,-233,92,122,-235,161,163,-249,173,79,-251,-174,214,-210,162,198,-213,-210,337,55,-133,62,-188,107,62,-188,-80,71,-218,160,70,-218,92,146,-211,-108,152,-213,139,492,-130,192,435,151,-68,146,110,-196,280,150,195,276,106,-179,480,108,-79,536,-10,81,550,30,133,524,59,-32,147,149,90,149,101,-112,171,71,-170,219,87,159,209,70,-210,374,37,204,360,110,-144,520,70,52,567,32,39,145,150,-53,584,49,-109,560,60,224,600,136,149,657,91,-97,705,88,50,735,93,-110,153,100,-172,173,127,-89,98,129,58,122,149,91,122,122,131,161,101,150,100,130,-192,440,150,190,499,130,-214,600,126,-209,658,131,196,671,125,-135,743,127,122,747,124,-52,781,129,-170,20,170,-84,15,164,70,20,170,156,15,164,-34,164,214,191,173,168,-249,545,172,270,539,209,-249,655,172,270,661,209,-217,760,203,-149,842,234,170,813,214,244,759,228,10,818,173,129,837,231,-110,-5,190,-150,-1,230,130,-5,190,90,-1,230,-49,57,215,190,57,214,-181,40,190,37,151,190,-191,240,190,10,178,212,188,240,203,181,394,230,-248,463,258,-284,600,226,-173,17,257,-75,8,230,67,17,257,165,8,230,-176,40,265,64,40,265,-178,120,223,59,82,232,-64,122,226,-73,202,253,49,162,224,90,200,254,170,120,230,153,120,253,163,357,233,-137,320,259,-147,359,271,-183,397,232,270,500,251,-291,538,286,296,600,270,-250,820,250,10,852,270,-214,903,249,231,901,250,-139,16,295,-87,18,293,101,16,295,153,18,293,-143,68,298,-84,66,295,97,68,298,156,65,295,-141,120,256,-86,120,253,98,120,257,-110,240,260,90,240,264,-30,336,335,111,338,292,-290,659,326,269,735,270,-246,840,270,-137,855,270,127,852,270,198,899,270,-110,40,306,130,40,306,-79,344,324,65,341,328,127,357,307,227,422,390,-256,453,350,266,467,390,-256,757,308,-232,836,299,231,901,290,248,762,313,181,816,328,133,845,307,-214,903,291,-190,813,327,-151,840,312,-210,420,449,-278,520,430,294,600,350,234,706,415,-57,822,413,-30,847,350,-110,384,438,269,576,448,-169,779,409,71,820,411,196,416,458,-251,459,451,230,460,490,270,500,450,-247,572,487,-210,700,450,185,734,445,50,789,460,-170,420,490,90,450,538,156,418,493,-250,499,490,234,588,494,-94,742,492,-30,751,498,108,739,489,-110,414,499,-173,458,531,186,464,528,201,520,537,-212,544,531,-179,590,535,10,699,530,-59,497,572,72,499,570,-150,520,558,78,547,572,10,559,576],n:[-34,-61,-71,17,-33,-93,54,-55,-64,-83,-16,-53,-50,15,-85,70,15,-70,17,-7,-98,-83,23,-52,71,-7,-71,-27,66,-71,49,60,-63,-21,-50,-84,82,-30,-49,95,-24,-22,-98,14,-16,98,-7,-17,69,39,-61,19,54,-82,-19,-62,-76,-75,-20,-63,38,-57,-73,55,-32,-77,95,-2,30,-76,19,62,48,-4,88,-31,-14,94,100,-1,4,-92,-13,38,-97,6,22,-22,78,-59,-76,-59,-25,-98,15,13,95,3,-30,-60,57,56,82,32,48,16,47,87,-22,-50,84,59,78,22,-19,-91,-37,79,-55,-26,-96,-24,-13,97,-24,1,-74,50,45,95,24,18,16,66,73,80,-30,52,-66,-34,66,-9,6,99,-33,88,33,-87,48,7,-64,2,-77,34,-34,-88,-20,-40,-90,71,-13,-70,93,24,-28,73,63,26,-52,78,34,17,92,36,-21,-54,-82,5,-27,-96,15,-55,-82,52,-20,-83,-42,-37,-83,-58,-8,-81,-84,28,-47,-3,-41,-91,52,-36,-78,-78,-8,-62,71,25,-66,-62,43,-66,-43,78,-45,47,78,-42,-44,-68,-58,-70,-34,-63,13,-26,-96,88,19,-44,85,-10,-52,-79,41,-45,53,80,-29,13,96,-25,-20,-57,-80,41,-51,-76,-20,-57,-80,41,-51,-76,47,-51,-72,-1,-95,-31,98,-11,14,-97,11,-23,98,11,-19,88,40,-27,-78,58,-24,-18,96,-22,-74,-59,-32,56,-80,-22,58,-70,-41,-74,-59,-32,58,-70,-41,-99,-13,1,-97,22,-13,-59,77,-24,65,76,-4,13,-99,2,13,-99,2,99,12,6,96,23,13,-70,-68,20,-98,-17,-9,58,-81,14,-11,-99,3,97,22,11,-98,-18,-9,96,-27,5,95,30,-6,-58,81,6,5,100,-2,-67,-66,33,48,-79,38,-67,-66,33,48,-79,38,-80,46,38,-75,52,40,-79,-14,59,12,62,77,-13,-69,71,44,-44,78,-13,-98,13,21,-97,14,-36,-76,54,15,64,75,-11,-33,94,69,-26,68,74,55,38,-79,-61,10,74,-65,18,-100,-6,7,-21,52,83,-21,52,83,56,70,45,55,70,45,33,-87,36,-41,-80,44,62,78,0,99,-4,-12,15,-89,-43,-100,7,2,98,-20,-4,-91,15,-38,-37,92,-11,42,78,-46,70,54,-47,45,-89,-1,2,-78,-62,-47,-86,-18,-80,-53,-27,74,-65,-15,-99,13,3,99,4,16,-74,42,-52,26,68,-68,-58,-81,-11,-21,31,-93,-48,29,-83,69,0,-73,43,23,-87,-28,41,-87,14,53,-84,-17,-64,-75,-74,-22,-63,42,-25,-87,-81,-32,-49,-34,-32,-88,36,-52,-77,45,-23,-87,-98,-6,-17,74,-23,-63,-65,0,-76,-63,24,-74,59,29,-75,-39,57,-72,35,59,-73,-15,71,-69,-70,-52,-49,52,-63,-57,-70,-52,-49,52,-63,-57,60,-57,55,98,-10,-16,-78,-24,-58,87,-27,-42,-78,24,-58,87,27,-42,-53,44,-73,21,60,-77,14,51,-85,71,30,-64,3,86,-52,-12,75,-65,14,-97,-22,-37,-91,15,14,-97,-22,-37,-91,15,99,12,-1,99,14,-2,-94,-19,-29,-80,-54,26,-96,-4,27,-15,-84,52,91,-3,42,86,-51,8,-78,-59,-22,-94,0,-35,-68,-69,24,58,-81,12,-68,-69,24,58,-81,12,-93,-16,33,-93,-16,33,-87,1,49,-89,32,33,83,-3,56,19,-31,93,-71,-31,63,-15,-16,98,79,2,61,49,12,87,87,-26,42,-70,-16,70,-74,-55,39,-84,-54,4,87,-44,-23,-96,-26,-10,99,0,-14,-81,11,-57,3,99,-12,-1,30,-95,31,20,-93,-25,-80,55,44,-72,53,-25,-80,55,44,-72,53,-34,70,63,53,60,60,-34,70,63,53,60,60,-33,13,94,46,9,88,-30,11,95,-21,-21,96,16,-33,93,-14,-74,66,59,-53,61,-96,27,12,97,25,-6,-100,8,0,60,80,-3,-49,87,-4,-74,68,0,21,-21,95,21,-21,95,-35,-76,54,30,-76,58,53,-79,32,63,-77,5,-80,-60,-7,86,-51,4,-82,36,45,-53,16,83,31,20,93,76,38,52,27,60,76,-12,84,54,-1,30,95,-30,54,78,7,69,73,-52,-80,29,-96,-12,24,98,6,17,73,46,52,-16,87,46,-9,98,21,-13,-94,32,88,23,41,-50,73,46,20,87,45,45,-83,33,-77,-56,30,66,-55,52,91,-25,32,-77,27,57,-63,43,64,55,56,62,14,74,65,-32,-81,50,-2,-62,78,25,-82,52,-81,-23,55,69,35,63,-27,56,78,-8,59,80,31,55,78,-5,-82,57,-33,-55,76,41,-52,75,52,-4,85,-57,14,81,-41,37,83,3,38,92,-17,-35,92,19,-31,93,-23,-5,97,21,16,97,0,31,95],i:[0,1,2,3,4,0,0,4,1,1,5,2,4,6,1,4,7,6,1,8,5,1,6,8,7,9,6,6,10,8,6,9,10,11,0,2,11,2,12,2,5,13,4,14,7,4,3,14,5,8,13,8,15,13,8,10,15,9,16,10,9,17,16,18,19,20,19,11,20,20,11,21,11,12,21,11,3,0,11,19,3,12,2,22,2,13,22,3,23,14,13,24,22,14,23,25,13,15,26,13,26,24,14,25,27,7,14,27,7,27,28,7,28,29,7,29,9,9,29,17,10,16,15,18,30,19,19,31,3,21,12,32,3,31,23,31,33,23,12,22,34,12,34,32,23,35,25,22,24,34,24,25,34,35,34,25,25,24,36,24,26,36,27,25,36,15,16,26,16,37,26,17,37,16,17,29,37,30,18,38,18,20,38,20,39,38,30,40,19,20,21,41,20,41,39,19,42,31,19,40,42,21,32,43,21,43,41,31,42,33,32,34,43,33,44,35,44,34,35,33,35,23,36,26,45,27,46,28,27,36,46,36,47,46,36,45,47,28,46,48,26,37,45,47,45,37,28,48,29,29,48,37,47,37,48,30,38,40,40,49,42,33,42,44,44,43,34,46,47,48,50,38,51,52,50,51,38,53,51,38,39,53,40,38,50,39,54,53,39,41,55,39,55,54,49,56,42,42,56,57,42,57,44,41,43,55,44,57,55,44,55,43,58,59,60,59,51,60,60,51,61,62,52,59,59,52,51,63,50,62,62,50,52,51,53,61,63,64,50,50,64,40,40,64,49,65,58,60,62,59,58,66,60,61,67,63,62,61,53,68,63,69,64,67,69,63,53,54,68,69,70,64,54,55,71,57,56,71,57,71,55,65,60,72,73,62,65,65,62,58,72,60,74,74,60,66,62,73,67,61,68,75,61,75,76,67,77,69,77,70,69,64,70,49,71,56,78,71,78,54,56,49,79,56,79,78,80,65,81,80,73,65,82,74,83,65,84,81,83,74,66,84,65,85,65,72,85,66,61,76,66,76,86,67,73,87,76,75,88,67,87,77,68,89,75,77,90,70,68,54,78,68,78,89,70,91,49,49,91,79,80,92,73,81,93,94,82,72,74,95,72,82,81,84,93,84,85,93,83,66,86,83,86,96,92,97,73,86,76,88,73,97,87,87,98,77,75,89,88,77,98,90,90,99,70,78,100,89,70,99,91,92,80,101,80,81,101,81,94,101,95,82,102,82,83,102,83,96,102,94,93,103,94,103,104,95,105,72,95,106,105,93,107,103,93,108,107,93,85,108,85,105,108,85,72,105,96,86,109,92,110,97,97,98,87,88,111,86,88,89,112,100,112,89,99,113,91,79,114,78,78,114,100,91,114,79,92,101,115,101,94,116,95,102,117,102,96,118,92,115,110,94,104,116,95,117,106,96,109,118,106,119,105,110,120,121,120,122,121,122,123,121,103,107,124,103,124,104,122,104,124,122,124,123,107,125,124,107,126,125,107,108,126,105,119,127,108,127,126,108,105,127,119,128,129,119,129,127,128,130,129,109,86,131,128,131,130,110,121,97,86,130,131,97,121,132,86,133,130,86,111,133,97,134,98,111,88,112,90,113,99,115,101,116,117,102,118,115,120,110,115,135,120,115,116,135,117,118,136,120,135,122,104,137,116,122,135,137,122,137,104,135,116,137,106,117,119,119,136,128,117,136,119,109,131,138,109,138,118,128,136,138,128,138,131,136,118,138,124,125,123,127,139,126,127,129,139,121,123,140,129,130,139,130,133,139,121,140,132,97,132,134,112,100,141,114,141,100,123,125,140,112,141,142,140,143,132,132,144,134,133,111,145,98,146,90,113,147,91,91,147,148,114,148,149,114,149,141,91,148,114,140,125,150,125,126,150,126,139,151,132,152,153,132,143,152,139,154,151,139,133,154,134,155,98,98,155,146,140,150,143,154,133,145,142,141,149,111,112,156,90,157,113,113,157,147,147,158,148,159,126,151,111,156,145,146,157,90,147,157,160,147,160,158,150,126,159,132,153,144,112,142,156,157,161,160,148,158,149,149,158,162,158,163,162,160,164,158,161,164,160,164,165,158,158,165,163,152,166,167,152,143,166,166,143,168,169,151,170,169,159,151,170,171,172,170,151,171,152,167,153,151,154,171,171,154,172,134,173,155,155,173,146,142,149,174,157,175,161,149,162,174,175,176,161,162,163,177,161,176,164,176,178,164,163,165,179,163,179,177,164,178,180,164,180,165,181,166,182,182,166,168,183,169,170,183,172,184,183,170,172,181,167,166,168,143,150,168,150,185,167,144,153,172,154,145,172,145,186,144,173,134,175,157,187,174,162,188,187,189,175,175,189,176,162,177,190,176,191,178,178,192,180,179,193,177,177,193,194,180,195,165,165,196,179,181,197,198,181,182,197,183,199,200,183,184,199,182,168,201,184,172,202,181,203,167,168,185,201,169,183,204,167,203,205,150,206,185,150,159,206,169,204,159,159,204,206,172,186,202,167,205,144,186,145,207,144,205,173,145,156,207,156,142,208,142,174,188,146,187,157,146,173,187,209,187,173,187,210,189,162,190,188,176,189,191,191,192,178,192,195,180,165,195,196,179,196,193,181,198,211,197,182,212,183,200,213,199,184,214,181,215,203,181,211,215,182,201,212,183,213,216,184,202,214,203,215,217,183,216,218,201,185,219,183,218,204,203,217,205,219,185,220,204,218,221,206,204,221,218,222,221,202,186,223,206,221,222,186,207,223,224,223,225,217,226,205,207,225,223,207,156,225,173,205,227,205,226,227,173,227,228,156,208,225,188,229,142,187,209,230,187,230,210,188,190,231,177,194,190,189,232,191,192,233,195,195,233,196,232,234,191,191,234,192,193,196,235,193,235,194,211,198,236,198,237,236,198,197,237,197,212,237,213,200,238,200,239,238,200,199,239,199,214,239,211,236,215,212,201,237,213,238,216,214,202,239,217,215,240,201,219,241,201,241,237,218,216,242,202,223,243,202,243,239,217,240,244,240,241,244,219,245,241,241,245,244,218,242,246,242,243,224,242,224,246,223,224,243,217,244,247,244,220,247,219,220,245,244,245,220,218,246,222,217,247,226,206,248,185,206,222,248,246,224,222,220,185,249,185,248,249,224,225,248,222,224,248,247,220,226,225,250,248,228,209,173,188,231,229,210,230,251,231,190,252,210,251,189,190,194,252,189,253,232,189,251,253,192,254,233,233,255,196,232,253,234,234,254,192,196,255,256,196,256,235,194,235,252,236,237,257,238,239,258,215,236,240,236,257,240,257,237,241,257,241,240,216,238,242,238,258,242,258,239,243,258,243,242,220,249,259,226,220,259,249,248,260,248,250,260,226,259,227,250,225,261,250,261,260,225,208,261,208,262,261,228,263,209,208,142,262,142,229,262,229,264,262,209,263,230,229,231,264,251,265,253,265,266,253,252,267,268,269,268,267,233,270,255,253,266,271,266,272,271,234,271,273,234,273,254,272,273,271,255,270,256,256,270,267,269,267,270,253,271,234,252,235,267,256,267,235,228,227,274,228,274,263,230,263,275,264,231,276,230,275,251,231,252,276,268,277,252,265,272,266,272,278,273,273,278,254,254,278,279,254,279,233,233,279,270,227,259,280,259,249,280,227,280,274,251,275,265,276,252,277,281,276,277,265,282,272,269,277,268,272,282,278,279,278,283,279,283,270,269,270,283,280,249,260,261,284,260,261,262,284,263,274,285,262,286,284,262,264,286,264,287,286,263,285,275,264,276,281,264,281,287,275,288,265,288,289,265,265,289,282,290,277,269,283,291,269,290,269,291,274,280,292,280,260,293,260,284,294,285,274,292,285,292,295,285,295,275,287,281,296,281,277,296,296,277,290,289,297,282,282,297,278,278,291,283,298,291,278,299,290,291,292,280,300,280,293,300,260,294,293,292,300,301,294,286,302,294,284,286,292,301,295,286,287,303,275,295,288,295,304,288,303,287,296,288,304,305,288,305,289,289,305,297,299,296,290,278,297,298,306,298,297,291,298,306,291,306,299,293,294,302,300,307,301,300,293,308,293,302,308,295,301,304,301,309,304,301,307,309,308,302,303,308,303,310,286,303,302,304,309,305,303,299,310,303,296,299,309,311,306,309,306,305,297,305,306,299,306,310,311,310,306,300,308,307,307,308,311,308,310,311,307,311,309]};function wl(i){let t=i?ld:od,e=new Ki;return e.setAttribute("position",new ke(new Float32Array(t.p.map(n=>n/1e3)),3)),e.setAttribute("normal",new ke(new Float32Array(t.n.map(n=>n/100)),3)),e.setIndex(t.i),e}var $n=[["Ginger",15764014,13065236,1,8313175],["Tuxedo",2829110,16777215,2,16767050],["Smokey",9213864,6713476,1,16767050],["Snowball",16513006,15260875,0,6079743],["Calico",16643818,15239733,3,8313175],["Siamese",15850941,5980982,4,5224447],["Midnight",2368046,2368046,0,10354524],["Leopard",15250524,7160864,5,8313175],["Bubblegum",16751816,16777215,2,6079743],["Toast",14919258,9062941,7,3811868],["Minty",9234630,4173452,1,16748380],["Zebra",16777215,2105386,10,16767050],["Bones",1841707,12580863,9,8256767],["Galaxy",3811974,16743136,6,16777215],["Lava",3806994,16738842,10,16769354],["Royal Gold",16763190,16773288,8,4382975]];function Tl(i){let t=new oi({color:16777215});return t.onBeforeCompile=e=>{e.uniforms.uTime=i.time,e.uniforms.uRim=i.rim,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 aAnim; // phase, run 0..1, tail curl, seed
      attribute vec3 aCol; attribute vec3 aCol2; attribute vec3 aMisc; // pattern, darkness, blink/shock
      attribute vec3 aEye;
      uniform float uTime; varying vec3 vO; varying vec3 vCol; varying vec3 vCol2; varying vec3 vMisc; varying vec3 vEye; varying float vSeed; varying vec3 vVN; varying vec3 vVP;
      vec3 bendCat(vec3 p){
        float run=aAnim.y,ph=aAnim.x;
        // legs swing around the hip, front pair against back pair
        float leg=smoothstep(.27,.08,p.y)*step(-.5,p.z);
        float side=sign(p.x)*.45,fb=step(-.08,p.z);
        float a=sin(ph+side+fb*2.6)*run*.85;
        float dy=.27-p.y; p.z+=sin(a)*dy*leg*1.15; p.y+=(1.-cos(a))*dy*leg+max(0.,cos(ph+side+fb*2.6))*run*.07*leg;
        // gallop: the back arches and stretches
        float ar=sin(ph+.6)*run; p.y+=ar*.05*cos(p.z*4.); p.z*=1.+ar*.06;
        // tail
        float t=smoothstep(-.46,-.8,p.z)+smoothstep(.45,1.,p.y)*step(p.z,-.4);
        float sw=sin(uTime*(3.+run*5.)+aAnim.w*30.+t*1.6);
        p.x+=sw*t*.16*(1.-run*.4); p.y-=run*t*.12; p.z-=run*t*.1;
        // head looks about when idle, breathes
        float hd=smoothstep(.42,.6,p.y)*step(-.05,p.z);
        p.y+=sin(uTime*2.2+aAnim.w*40.)*.012*(1.-run)*step(.25,p.y);
        p.x+=hd*sin(uTime*1.3+aAnim.w*70.)*.03*(1.-run);
        return p; }`).replace("#include <begin_vertex>",`vO=position; vCol=aCol; vCol2=aCol2; vMisc=aMisc; vEye=aEye; vSeed=aAnim.w;
        vec3 transformed=bendCat(position);`).replace("#include <project_vertex>",`#include <project_vertex>
        vVN=normalize(normalMatrix*mat3(instanceMatrix)*normal); vVP=mvPosition.xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uTime; uniform vec3 uRim; varying vec3 vO; varying vec3 vCol; varying vec3 vCol2; varying vec3 vMisc; varying vec3 vEye; varying float vSeed; varying vec3 vVN; varying vec3 vVP;
      float n3(vec3 p){return sin(p.x*1.7+vSeed*40.)*sin(p.y*2.1+vSeed*17.)*sin(p.z*1.9+vSeed*9.);}`).replace("#include <color_fragment>",`
        vec3 p=vO; float ax=abs(p.x); vec3 c=vCol; float pt=vMisc.x; vec3 glow=vec3(0.);
        float face=smoothstep(.3,.36,p.z)*step(.35,p.y);
        if(pt>.5&&pt<1.5||pt>9.5){ float w=pt>9.5?.05:.32;
          float st=smoothstep(w,w+.16,sin(p.z*26.+sin(p.y*9.+vSeed*6.)*1.1)*smoothstep(.2,.34,p.y));
          float tl=smoothstep(.2,.35,sin(length(p.yz)*30.))*smoothstep(-.5,-.56,p.z);
          float fh=smoothstep(.3,.5,sin(p.x*40.+1.57))*smoothstep(.72,.78,p.y)*step(.1,p.z)*step(ax,.13);
          c=mix(c,vCol2,max(max(st*step(p.z,.12),tl),fh));
          if(pt<9.5) c=mix(c,vec3(1.,.95,.88),max(smoothstep(.09,.05,p.y),smoothstep(.115,.085,length((p-vec3(0.,.5,.52))*vec3(.75,1.,1.)))));
          if(pt>13.) glow=vec3(0.); }
        if(pt>1.5&&pt<2.5) c=mix(c,vCol2,max(max(smoothstep(.1,.07,p.y),smoothstep(.13,.1,length((p-vec3(0.,.49,.53))*vec3(.8,1.,1.)))),max(smoothstep(.05,.0,abs(p.x)-.09)*smoothstep(.36,.3,p.y)*step(.05,p.z),smoothstep(.93,.97,p.y)*step(p.z,-.4))));
        if(pt>2.5&&pt<3.5){ float a=n3(p*5.2),b=n3(p*4.7+9.); c=mix(c,vCol2,smoothstep(.12,.17,a)); c=mix(c,vec3(.17,.15,.17),smoothstep(.2,.25,b)); }
        if(pt>3.5&&pt<4.5) c=mix(c,vCol2,max(max(smoothstep(.13,.04,p.y),smoothstep(.78,.86,p.y)),max(smoothstep(-.44,-.56,p.z),smoothstep(.2,.1,length(p-vec3(0.,.55,.55))))));
        if(pt>4.5&&pt<5.5){ vec3 q=p*11.; q.x+=vSeed*7.; vec3 f=fract(q)-.5; float r=length(f); c=mix(c,vCol2,smoothstep(.36,.3,r)*smoothstep(.12,.18,r)*step(.18,p.y)); }
        if(pt>5.5&&pt<6.5){ float a=n3(p*5.)*.5+.5; c=mix(c,vCol2,smoothstep(.45,.9,a)*.8); vec3 q=p*19.; float h=fract(sin(dot(floor(q),vec3(12.9,78.2,37.7)))*4375.5); float star=smoothstep(.3,.1,length(fract(q)-.5))*step(.86,h); glow+=vec3(1.)*star*(.6+.4*sin(uTime*4.+h*90.))+vCol2*.12; }
        if(pt>6.5&&pt<7.5){ c=mix(c,vec3(1.,.9,.68),smoothstep(.2,.12,length((p-vec3(0.,.6,.5))*vec3(.62,.72,1.)))); c=mix(c,vCol2,smoothstep(.45,.56,p.y)*step(p.z,.05)*step(-.5,p.z)); }
        if(pt>7.5&&pt<8.5){ float sh=pow(max(0.,sin(uTime*2.5+p.z*3.+p.y*4.+vSeed*20.)),12.); glow+=vec3(1.,.8,.35)*(sh*.7+.12); }
        if(pt>8.5&&pt<9.5){ float rib=smoothstep(.3,.6,sin(p.z*34.))*smoothstep(.2,.26,p.y)*smoothstep(.5,.42,p.y)*step(p.z,.16)*step(-.36,p.z); float sp=smoothstep(.03,.015,ax)*step(.5,p.y)*step(p.z,.1); float sk=smoothstep(.04,.02,abs(length((p.xy-vec2(0.,.6))*vec2(.9,1.))-.2))*step(.38,p.z); float lg=smoothstep(.03,.015,abs(ax-.12))*step(p.y,.22); glow+=vCol2*max(max(rib,sp),max(sk,lg))*.85; }
        // inner ears, nose, mouth
        c=mix(c,vec3(1.,.62,.62),smoothstep(.055,.035,abs(ax-.195))*smoothstep(.74,.78,p.y)*smoothstep(.93,.88,p.y)*smoothstep(.27,.3,p.z)*step(p.y,.95));
        c=mix(c,vec3(.95,.42,.45),smoothstep(.032,.022,length((p.xy-vec2(0.,.555))*vec2(.8,1.25)))*step(.5,p.z));
        float mo=min(abs(length(p.xy-vec2(.032,.525))-.03),abs(length(p.xy-vec2(-.032,.525))-.03));
        c=mix(c,vec3(.25,.12,.12),smoothstep(.01,.004,mo)*step(p.y,.522)*step(.5,p.z));
        // eyes
        float bl=vMisc.z>.5?1.35:1.; float closed=vMisc.z<-.5?1.:step(.9965,sin(uTime*1.1+vSeed*50.));
        vec2 e=vec2(ax-.125,p.y-.635); float er=length(e*vec2(1.,.86))/bl; float inE=smoothstep(.078,.07,er)*step(.33,p.z);
        vec3 ec=mix(vec3(.05,.04,.06),vEye,smoothstep(.052,.058,er)*.0+smoothstep(.03,.05,length((e+vec2(0.,.0))*vec2(1.25,.8))/bl));
        ec=mix(ec,vec3(1.),smoothstep(.024,.016,length(e-vec2(-.018*sign(p.x)+.0,.026))));
        ec=mix(ec,vec3(.05,.04,.06),smoothstep(.062,.07,er));
        if(closed>.5){ float arc=abs(length(e+vec2(0.,-.03))-.05); inE=smoothstep(.014,.007,arc)*step(e.y,.015)*step(.33,p.z); ec=vec3(.1,.07,.09);}        
        c=mix(c,ec,inE); if(closed<.5) glow+=vEye*inE*smoothstep(.03,.05,length(e*vec2(1.25,.8))/bl)*.16;
        c*=mix(1.,.38,vMisc.y);
        diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=glow*(1.-vMisc.y*.6);
        float fr=pow(1.-max(0.,dot(normalize(vVN),normalize(-vVP))),2.4); totalEmissiveRadiance+=uRim*fr*(.35+.65*max(0.,vVN.y))*(1.-vMisc.y*.8)*(diffuseColor.rgb*.6+.4);`)},t}var W2=.42,Zn=24,Eh=1.45,X2=.235,Pt={RUN:0,SLEEP:1,AIR:2,SCARED:3,BOX:4,GONE:5},ns=(i,t=1,e=1)=>{let n=Math.min(5.6,2.1+i/85)*e;return Math.cbrt(3*i*X2*t*n*n/Math.PI)},Zs=(i,t=1,e=1)=>{let n=4;for(;ns(n,t,e)<i&&n<900;)n++;return n},Sh=new Gt,Al=class{constructor(t,e,n,s,r){this.max=n,this.U=e,this.rand=r||Math.random,this.n=0;let a=()=>new Float32Array(n);this.x=a(),this.y=a(),this.z=a(),this.vx=a(),this.vy=a(),this.vz=a(),this.yaw=a(),this.pit=a(),this.rol=a(),this.ph=a(),this.run=a(),this.seed=a(),this.spd=a(),this.t=a(),this.dark=a(),this.sq=a(),this.shock=a(),this.lx=a(),this.lz=a(),this.ly=a(),this.scale=a(),this.lost=a(),this.st=new Uint8Array(n),this.sup=new Uint8Array(n),this.sup2=new Uint8Array(n),this.breed=new Uint8Array(n),this.climbing=new Uint8Array(n),this.group=new Int16Array(n);let o=wl(s);this.mesh=new ri(o,Tl(e),n),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0;let l=(c,h,f)=>{let u=new un(new Float32Array(n*h),h);return f&&u.setUsage(Xs),o.setAttribute(c,u),u};this.aAnim=l("aAnim",4,1),this.aCol=l("aCol",3),this.aCol2=l("aCol2",3),this.aMisc=l("aMisc",3,1),this.aEye=l("aEye",3),this.mesh.instanceMatrix.setUsage(Xs),t.add(this.mesh),this.head=new Int32Array(1),this.next=new Int32Array(n),this.pile={on:!1,x:0,z:0,y0:0,top:0,Ht:0,n:0,free:1,max:0},this.cx=0,this.cz=0,this.cy=0,this.active=0,this.topY=0,this.leader=-1}clear(){this.n=0,this.pile.on=!1,this.pile.Ht=0,this.active=0,this.mesh.count=0}add(t,e,n,s,r,a=0){if(this.n>=this.max)return-1;let o=this.n++,l=this.rand;return this.x[o]=t,this.y[o]=e,this.z[o]=n,this.vx[o]=this.vy[o]=this.vz[o]=0,this.yaw[o]=l()*6.28,this.pit[o]=this.rol[o]=0,this.ph[o]=l()*6,this.run[o]=0,this.seed[o]=l(),this.spd[o]=.88+l()*.26,this.t[o]=0,this.dark[o]=0,this.sq[o]=0,this.shock[o]=0,this.scale[o]=.95+l()*.16,this.st[o]=s,this.sup[o]=1,this.climbing[o]=0,this.group[o]=a,this.lx[o]=t,this.lz[o]=n,this.ly[o]=e,this.lost[o]=0,this.W&&(this.W.back[o*3]=t,this.W.back[o*3+1]=Math.max(0,this.W.hAt(t,n)),this.W.back[o*3+2]=n),this.setBreed(o,r),s===Pt.RUN&&this.active++,o}setBreed(t,e){this.breed[t]=e;let n=$n[e];Sh.set(n[1]).toArray(this.aCol.array,t*3),Sh.set(n[2]).toArray(this.aCol2.array,t*3),Sh.set(n[4]).toArray(this.aEye.array,t*3),this.aCol.needsUpdate=this.aCol2.needsUpdate=this.aEye.needsUpdate=!0}wake(t,e){return this.st[t]!==Pt.SLEEP&&this.st[t]!==Pt.BOX?!1:(this.st[t]=Pt.RUN,this.vy[t]=6,this.shock[t]=1,this.active++,this.t[t]=0,!0)}hash(){let t=this.gw=64,e=this.gm=Math.max(64,(this._len||200)+8);this.head.length!==t*e&&(this.head=new Int32Array(t*e)),this.head.fill(-1);for(let n=0;n<this.n;n++){if(this.st[n]===Pt.GONE)continue;let s=Math.max(0,Math.min(t-1,this.x[n]+32|0)),r=Math.max(0,Math.min(e-1,4-this.z[n]|0)),a=s+r*t;this.next[n]=this.head[a],this.head[a]=n}}near(t,e,n,s){let r=Math.max(0,t-n+32|0),a=Math.min(this.gw-1,t+n+32|0),o=Math.max(0,4-e-n|0),l=Math.min(this.gm-1,4-e+n|0),c=n*n;for(let h=o;h<=l;h++)for(let f=r;f<=a;f++)for(let u=this.head[f+h*this.gw];u>=0;u=this.next[u]){let d=this.x[u]-t,x=this.z[u]-e;d*d+x*x<c&&s(u,d,x)}}step(t,e,n,s){this._len=e.L,this.hash();let{x:r,y:a,z:o,vx:l,vy:c,vz:h,st:f,sup:u,sup2:d,t:x}=this,v=this.pile,p=e.climb;if(p){let _=Math.hypot(p.x-v.x,p.z-v.z)>1.2||Math.abs(p.y0-v.y0)>.8;(!v.on||_)&&(v.on=!0,v.Ht=.6,v.max=0,v.reached=0,v.hold=0),v.x+=(p.x-v.x)*(_?1:.2),v.z+=(p.z-v.z)*(_?1:.2),v.y0=p.y0,v.top=p.y1,v.free=p.free,v.nx=p.nx,v.nz=p.nz,v.roof=p.roof}else v.on=!1,v.Ht=0;let m=0,y=Math.min(5.6,2.1+v.n/85)*s.grip,S=v.on?v.top-v.y0+(v.roof?.15:.1):0;if(v.on){let _=ns(v.n,v.free,s.grip);v.cap=_;let D=v.reached?S:Math.min(S,_);v.Ht+=Math.max(-9*t,Math.min(4.2*t*s.climb,D-v.Ht)),v.Ht=Math.max(.5,v.Ht)}let M=v.Ht/y+.75;v.Rb=M,v.k=y;let A=-9,w=-1,g=-9,b=-1,O=0,I=0,R=0,P=0;for(let _=0;_<this.n;_++){let D=f[_];if(D===Pt.GONE||D===Pt.SLEEP||D===Pt.BOX){this.run[_]*=.9;continue}x[_]+=t,this.shock[_]>0&&(this.shock[_]-=t*1.5);let L=e.hAt(r[_],o[_],a[_]),U=L,k=a[_]-U<.06&&c[_]<=.01;if(this.climbing[_]=0,D===Pt.SCARED)l[_]+=(this.lx[_]*13-l[_])*Math.min(1,t*8),h[_]+=(this.lz[_]*13-h[_])*Math.min(1,t*8),c[_]-=Zn*t,x[_]>1.5&&(f[_]=Pt.RUN,x[_]=0);else if(D===Pt.AIR)c[_]-=Zn*t,(k||u[_]&&c[_]<0)&&x[_]>.12&&(f[_]=Pt.RUN,x[_]=0,this.sq[_]=.35);else{let St=n.x-r[_],Tt=n.z-o[_],dt=Math.hypot(St,Tt),Mt=0,Zt=0,Vt=dt,ne=s.speed*this.spd[_],se=v.on&&a[_]<v.top-.35&&U<v.top-.7,j=v.x-r[_],st=v.z-o[_],et=Math.hypot(j,st);if(se&&et<M+1.3&&Math.abs(U-v.y0)<1.6||se&&et<M&&a[_]>v.y0+1){m++,this.climbing[_]=1,a[_]>g&&(g=a[_],b=_);let ht=a[_]-v.y0,ct=Math.sin(s.time*2.1+ht*.35)*.03*ht,It=j+ct,bt=st,Rt=Math.hypot(It,bt)||1e-4,kt=v.Ht*(1-Math.min(1,Rt/M))+.1,Dt=0;if(!v.roof&&this.seed[_]>.34){let pe=(this.seed[_]-.34)/.66,ut=1-Math.cbrt(pe);kt=Math.min(kt,ut*v.Ht+.35),Dt=Math.sqrt(this.seed[_]*37%1)*M*(1-Math.min(1,Math.max(0,ht)/Math.max(1,v.Ht)))*.92}let B=Rt>Dt?Math.min(5.5,(Rt-Dt)*5):-Math.min(1.5,(Dt-Rt)*2);Mt=It/Rt*B,Zt=bt/Rt*B;let ge=(this.seed[_]>.5?1:-1)*Math.min(1.6,Rt*1.6);Mt+=-bt/Rt*ge,Zt+=It/Rt*ge;let te=v.reached&&v.roof&&Rt<1.9;if(te&&(Mt=It*3,Zt=bt*3),u[_]||k||te){let pe=te?6.5*this.spd[_]:ht<kt-.25?s.climb*4.6*this.spd[_]:ht<kt+.2?0:-3.5;c[_]+=(pe-c[_])*Math.min(1,t*14),l[_]+=(Mt-l[_])*Math.min(1,t*9),h[_]+=(Zt-h[_])*Math.min(1,t*9)}else c[_]-=Zn*.8*t,l[_]+=(Mt-l[_])*t*2,h[_]+=(Zt-h[_])*t*2;v.roof&&ht>v.top-v.y0-.55&&Rt<1.5&&(v.reached=1,l[_]=v.nx*(4.5+this.seed[_]*2),h[_]=v.nz*(4.5+this.seed[_]*2),c[_]=5.4,f[_]=Pt.AIR,x[_]=0,this.climbing[_]=0),Vt=9}else{let ht=e.flow(r[_],o[_],a[_]),ct=dt<1.2||e.los&&dt<7&&Math.abs(U-n.gy)<1.2&&e.clear(r[_],o[_],n.x,n.z,U);ct?(Mt=St/(dt||1),Zt=Tt/(dt||1)):ht?(Mt=ht[0],Zt=ht[1]):(Mt=St/(dt||1),Zt=Tt/(dt||1));let It=Math.max(.5,s.ring),bt=ct?Math.min(1,Math.max(0,dt-It*.55)/2.2+.12):1;ne*=bt,Mt*=ne,Zt*=ne,ct&&dt<It*1.1&&k&&(Mt+=Math.sin(s.time*5+this.seed[_]*60)*1.6,Zt+=Math.cos(s.time*4.3+this.seed[_]*47)*1.6,this.seed[_]*1>.35&&Math.random()<t*.7&&(c[_]=5+Math.random()*3.5,Mt+=St*1.5,Zt+=Tt*1.5));let Rt=k||u[_]?11:2.2;if(l[_]+=(Mt-l[_])*Math.min(1,t*Rt),h[_]+=(Zt-h[_])*Math.min(1,t*Rt),c[_]-=Zn*t,k&&l[_]*l[_]+h[_]*h[_]>9){let kt=e.gap(r[_],o[_],U,l[_],h[_]);if(kt){let Dt=Math.max(.42,kt.d/8.4+.12);l[_]=kt.dx/Dt,h[_]=kt.dz/Dt,c[_]=Zn*Dt/2+kt.dy/Dt+.4,f[_]=Pt.AIR,x[_]=0}}}}let F=r[_]+l[_]*t,H=o[_]+h[_]*t,$=a[_],it=St=>{let Tt=St-$;Tt<=Eh&&(k||u[_])&&f[_]!==Pt.AIR&&(c[_]=Math.max(c[_],Math.sqrt(2*Zn*(Tt+.3))))},lt=e.hRaw(F,o[_]);(lt>$+.35||lt<-5&&f[_]!==Pt.AIR&&!this.climbing[_]&&k)&&(lt>-5&&it(lt),F=r[_]);let Y=e.hRaw(F,H);(Y>$+.35||Y<-5&&f[_]!==Pt.AIR&&!this.climbing[_]&&k)&&(Y>-5&&it(Y),H=o[_]),r[_]=F,o[_]=H,a[_]+=c[_]*t;let nt=e.hAt(F,H,a[_]);if(nt>-5)a[_]<=nt?(c[_]<-7&&(this.sq[_]=.4),a[_]=nt,c[_]=Math.max(0,c[_])):a[_]-nt<.5&&c[_]<=0&&!this.climbing[_]&&(a[_]=Math.max(nt,a[_]-t*6)),a[_]-nt<.05&&(e.back[_*3]=F,e.back[_*3+1]=nt,e.back[_*3+2]=H);else if(a[_]<e.waterY){e.splash(F,H);let St=e.back[_*3],Tt=e.back[_*3+2],dt=e.back[_*3+1],Mt=.75;l[_]=(St-F)/Mt,h[_]=(Tt-H)/Mt,c[_]=Zn*Mt/2+(dt-e.waterY)/Mt,a[_]=e.waterY+.02,f[_]=Pt.AIR,x[_]=0,this.shock[_]=1.6}f[_]!==Pt.SCARED&&(O+=r[_],I+=a[_],R+=o[_],P++),a[_]>A&&(A=a[_],w=_)}v.n+=(m-v.n)*Math.min(1,t*6),v.raw=m,this.topY=g,this.topI=b,P&&(this.cx=O/P,this.cy=I/P,this.cz=R/P),this.solve(t,e),v.on&&this.solve(t,e);let C=this.sup;this.sup=this.sup2,this.sup2=C}solve(t,e){let{x:n,y:s,z:r,vx:a,vy:o,vz:l,st:c}=this,h=W2*1.86,f=h*h,u=this.sup,d=this.sup2,x=this.gw,v=this.gm;this.hash();for(let p=0;p<this.n;p++){if(c[p]===Pt.GONE)continue;let m=0,y=0,S=n[p],M=r[p];s[p]-e.hAt(S,M,s[p])<.06&&(m=1);let A=S+32|0,w=4-M|0;for(let b=Math.max(0,w-1);b<=Math.min(v-1,w+1);b++)for(let O=Math.max(0,A-1);O<=Math.min(x-1,A+1);O++)for(let I=this.head[O+b*x];I>=0;I=this.next[I]){if(I===p)continue;let R=n[I]-n[p],P=s[I]-s[p],C=r[I]-r[p],_=R*R+P*P+C*C;if(_>f*1.35||(P<-.12&&u[I]?m=1:P>.15&&y++,I<p||_>=f))continue;let D=Math.sqrt(_)||.001,L=this.climbing[p]&&this.climbing[I],U=(h-D)/D*(L?.34:.3),k=L?1:.55,F=c[p]===Pt.SLEEP||c[p]===Pt.BOX?0:1,H=c[I]===Pt.SLEEP||c[I]===Pt.BOX?0:1,$=F+H||1,it=R*U,lt=P*U*k,Y=C*U;F&&this.nudge(p,-it*2/$*.5,-lt*2/$*.5,-Y*2/$*.5,e),H&&this.nudge(I,it*2/$*.5,lt*2/$*.5,Y*2/$*.5,e)}d[p]=m;let g=Math.min(1,y*.16);this.dark[p]+=(g-this.dark[p])*Math.min(1,t*10)}}nudge(t,e,n,s,r){let a=this.x[t]+e,o=this.z[t]+s,l=this.y[t],c=r.hRaw(a,this.z[t]);c<=l+.35&&(c>-5||this.st[t]===Pt.AIR)&&(this.x[t]=a);let h=r.hRaw(this.x[t],o);h<=l+.35&&(h>-5||this.st[t]===Pt.AIR)&&(this.z[t]=o);let f=r.hAt(this.x[t],this.z[t],l);this.y[t]=Math.max(f>-5?f:l+n,l+n)}scare(t,e,n,s=5){if(this.st[t]===Pt.SLEEP||this.st[t]===Pt.BOX||this.st[t]===Pt.GONE)return;let r=Math.hypot(e,n)||1;this.st[t]=Pt.SCARED,this.t[t]=Math.random()*.5,this.lx[t]=e/r,this.lz[t]=n/r,this.vy[t]=s+Math.random()*3,this.shock[t]=2}draw(t,e){let n=this.mesh.instanceMatrix.array,s=this.aAnim.array,r=this.aMisc.array,a=0;for(let o=0;o<this.n;o++){let l=o*16,c=this.st[o];if(c===Pt.GONE){for(let $=0;$<16;$++)n[l+$]=0;n[l+15]=1;continue}let h=Math.hypot(this.vx[o],this.vz[o]),f=Math.min(1,h/7),u=this.yaw[o],d=0,x=0;c===Pt.SLEEP||c===Pt.BOX?f=0:this.climbing[o]&&this.y[o]>this.pile.y0+.2?(u=Math.atan2(this.pile.x-this.x[o],this.pile.z-this.z[o])+(this.seed[o]-.5)*1.6,d=-.55-.5*Math.min(1,Math.max(0,this.vy[o])/4)+(this.seed[o]-.5)*.7,x=(this.seed[o]*7%1-.5)*.8,f=Math.min(1,.25+Math.abs(this.vy[o])/4+h/5),o===this.topI&&(d=-.9,x=0,u=Math.atan2(this.lookX-this.x[o],this.lookZ-this.z[o]))):(h>.8&&(u=Math.atan2(this.vx[o],this.vz[o])),d=Math.max(-.9,Math.min(.8,-this.vy[o]*.07)),this.y[o]>.3&&c!==Pt.AIR&&!this.sup2[o]&&(f=.4));let v=u-this.yaw[o];v-=Math.round(v/6.2832)*6.2832;let p=Math.min(1,t*11);this.yaw[o]+=v*p,this.pit[o]+=(d-this.pit[o])*p,this.rol[o]+=(x-this.rol[o])*p,this.run[o]+=(f-this.run[o])*Math.min(1,t*9),this.ph[o]+=t*(6+h*2.1)*(this.run[o]>.05?1:0),this.sq[o]>0&&(this.sq[o]=Math.max(0,this.sq[o]-t*1.8));let m=this.scale[o],y=1-Math.sin(this.sq[o]/.4*3.14)*.3*(this.sq[o]>0?1:0),S=m*(2-y),M=Math.cos(this.yaw[o]),A=Math.sin(this.yaw[o]),w=Math.cos(this.pit[o]),g=Math.sin(this.pit[o]),b=Math.cos(this.rol[o]),O=Math.sin(this.rol[o]),I=M*b+A*g*O,R=-M*O+A*g*b,P=A*w,C=w*O,_=w*b,D=-g,L=-A*b+M*g*O,U=A*O+M*g*b,k=M*w,F=m*y;n[l]=I*S,n[l+1]=C*S,n[l+2]=L*S,n[l+3]=0,n[l+4]=R*F,n[l+5]=_*F,n[l+6]=U*F,n[l+7]=0,n[l+8]=P*S,n[l+9]=D*S,n[l+10]=k*S,n[l+11]=0;let H=.3*m;n[l+12]=this.x[o]-R*H,n[l+13]=this.y[o]+H-_*H-(c===Pt.SLEEP?.12:0),n[l+14]=this.z[o]-U*H,n[l+15]=1,s[o*4]=this.ph[o],s[o*4+1]=this.run[o],s[o*4+3]=this.seed[o],r[o*3]=$n[this.breed[o]][3],r[o*3+1]=this.dark[o],r[o*3+2]=c===Pt.SLEEP?-1:this.shock[o]>.1?1:0,a=o+1}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.aAnim.needsUpdate=this.aMisc.needsUpdate=!0}};var Bt=44,on=22,jr=[1,-1,0,0,1,1,-1,-1],ta=[0,0,1,-1,1,-1,1,-1],Rl=class{constructor(){this.back=new Float32Array(900*3),this.splash=()=>{},this.waterY=-1.1,this.f2=[0,0],this.los=!0,this.gapO={dx:0,dz:0,dy:0,d:0}}reset(t){this.L=t;let e=Bt*t;this.n=e,this.h=new Float32Array(e).fill(-9),this.ty=new Uint8Array(e),this.cost=new Float32Array(e),this.nxt=new Int32Array(e).fill(-1),this.kind=new Uint8Array(e),this.heap=new Int32Array(e*6),this.hk=new Float32Array(e*6),this.climb=null,this.avoid=new Uint8Array(e)}id(t,e){let n=Math.floor(t+on),s=Math.floor(-e);return n<0||n>=Bt||s<0||s>=this.L?-1:n+s*Bt}hRaw(t,e){let n=this.id(t,e);return n<0?-9:this.h[n]}hAt(t,e){let n=this.id(t,e);return n<0?-9:this.h[n]}cx(t){return t%Bt-on+.5}cz(t){return-(t/Bt|0)-.5}set(t,e,n,s,r,a){for(let o=e;o<e+s;o++)for(let l=t;l<t+n;l++){let c=l+on;if(c<0||c>=Bt||o<0||o>=this.L)continue;let h=c+o*Bt;this.h[h]=r,a!==void 0&&(this.ty[h]=a)}}clear(t,e,n,s,r){let a=Math.hypot(n-t,s-e),o=Math.ceil(a/.6);for(let l=1;l<o;l++){let c=l/o,h=this.hRaw(t+(n-t)*c,e+(s-e)*c);if(Math.abs(h-r)>.5)return!1}return!0}ray(t,e,n,s=140){let r=0;t.y>24&&(r=(t.y-24)/-e.y);let a=.2,o=t.x+e.x*r,l=t.y+e.y*r,c=t.z+e.z*r;for(;r<s;r+=a){let h=t.x+e.x*r,f=t.y+e.y*r,u=t.z+e.z*r,d=this.hRaw(h,u),x=d<-5;if(x&&(d=-.55),f<=d){let v=this.hRaw(o,c);if(!x&&d-Math.max(v,-.55)>1.5&&l<d-.25){let p=0,m=0,y=Math.floor(h),S=Math.floor(o),M=Math.floor(u),A=Math.floor(c);return y!==S&&(p=S-y),M!==A&&(m=A-M),p&&m&&(this.hRaw(o,u)>=d-.1?p=0:m=0),n.x=p?Math.floor(o)+(p>0?.02:.98):h,n.z=m?Math.floor(c)+(m>0?.02:.98):u,n.y=Math.max(f,.05),n.nx=p,n.nz=m,n.wall=!0,n.top=d,n.wx=h-p*.4,n.wz=u-m*.4,n}return n.x=h,n.z=u,n.y=d,n.nx=n.nz=0,n.wall=!1,n.top=d,n}o=h,l=f,c=u}return null}flood(t,e,n,s){let{h:r,cost:a,nxt:o,kind:l,heap:c,hk:h,L:f}=this,u=this.id(t.x+(t.wall?t.nx*.5:0),t.z+(t.wall?t.nz*.5:0));if(u<0)return;let d=!1;if(r[u]<-5){let P=-1,C=1e9,_=u%Bt,D=u/Bt|0;for(let L=Math.max(0,D-9);L<=Math.min(f-1,D+9);L++)for(let U=Math.max(0,_-9);U<=Math.min(Bt-1,_+9);U++){let k=U+L*Bt;if(r[k]>-5){let F=(U-_)**2+(L-D)**2+((this.cx(k)-e)**2+(this.cz(k)-n)**2)*.02+Math.max(0,r[k])*4;F<C&&(C=F,P=k)}}if(P<0)return;u=P}else t.y>r[u]+1.5&&(d=!0);this.goal=u;let x=Math.max(0,Math.min(u/Bt|0,Math.floor(-n))-22),v=Math.min(f-1,Math.max(u/Bt|0,Math.floor(-n))+22);for(let P=x*Bt;P<(v+1)*Bt;P++)a[P]=1e9,o[P]=-1,l[P]=0;let p=0,m=(P,C)=>{let _=p++;for(;_>0;){let D=_-1>>1;if(h[D]<=C)break;h[_]=h[D],c[_]=c[D],_=D}h[_]=C,c[_]=P},y=()=>{let P=c[0];if(this._c=h[0],p--,p>0){let C=h[p],_=c[p],D=0;for(;;){let L=2*D+1;if(L>=p||(L+1<p&&h[L+1]<h[L]&&L++,h[L]>=C))break;h[D]=h[L],c[D]=c[L],D=L}h[D]=C,c[D]=_}return P};for(a[u]=0,m(u,0);p;){let P=y(),C=this._c;if(C>a[P]+1e-4)continue;let _=P%Bt,D=P/Bt|0,L=r[P];for(let U=0;U<8;U++){let k=_-jr[U],F=D-ta[U];if(k<0||k>=Bt||F<x||F>v)continue;let H=k+F*Bt,$=r[H];if($<-5)continue;let it=L-$,lt=1,Y=0;if(U>3){if(Math.abs(it)>.4||Math.abs(r[k+D*Bt]-$)>.4||Math.abs(r[_+F*Bt]-$)>.4)continue;lt=1.414}else it>Eh?(lt=6+it*2.2,Y=1):it>.4?lt=2.2:it<-1&&(lt=1.5);if(lt+=this.avoid[H]*3,C+lt<a[H]){if(p>=c.length-2)break;a[H]=C+lt,o[H]=P,l[H]=Y,m(H,C+lt)}}for(let U=0;U<4;U++)for(let k=2;k<=5;k++){let F=_-jr[U]*k,H=D-ta[U]*k;if(F<0||F>=Bt||H<x||H>v)break;let $=F+H*Bt,it=F+jr[U]+(H+ta[U])*Bt,lt=r[$];if(r[_-jr[U]*(k-1)+(D-ta[U]*(k-1))*Bt]>L-1.6)break;if(lt<-5||L-lt>1.3||L-lt<-4||lt-r[it]<1.6)continue;let nt=k*1.3+1.5;C+nt<a[$]&&(a[$]=C+nt,o[$]=P,l[$]=2,m($,C+nt))}}let S=new Map,M=null,A=0;for(let[P,C]of s){let _=this.id(P,C),D=0;if(_<0||r[_]<-5)continue;for(;_!==u&&o[_]>=0&&l[_]!==1&&D++<260;)_=o[_];let L=_===u?d?"g":null:l[_]===1?_:null;if(L===null)continue;let U=(S.get(L)||0)+1+(this.lastKey===L?.35:0);S.set(L,U),U>A&&(A=U,M=L)}if(M!==null&&M!=="g"&&this.lastKey>=0&&M!==this.lastKey&&l[this.lastKey]===1&&o[this.lastKey]>=0&&Math.abs(a[this.lastKey]-a[M])<3&&this.climb&&this.climb.roof&&Math.hypot(this.cx(this.lastKey)-this.cx(M),this.cz(this.lastKey)-this.cz(M))<4&&(M=this.lastKey),this.lastKey=M===null||M==="g"?-1:M,M===null){this.climb=null;return}let w=M==="g"?u:M,g=0,b=w%Bt,O=w/Bt|0,I=r[w];for(let P=0;P<8;P++){let C=b+jr[P],_=O+ta[P];C>=0&&C<Bt&&_>=0&&_<f&&r[C+_*Bt]>I+3&&g++}let R=this._C||(this._C={});if(R.y0=I,R.free=8/(8-Math.min(4,g)),R.key=M,M==="g")R.x=t.x+(t.wall?t.nx*.42:0),R.z=t.z+(t.wall?t.nz*.42:0),R.y1=t.y,R.roof=!1,R.nx=R.nz=0;else{let P=o[w];R.nx=P%Bt-b,R.nz=-((P/Bt|0)-O),R.x=this.cx(w)+R.nx*.1,R.z=this.cz(w)+R.nz*.1,R.y1=r[P],R.roof=!0}this.climb=R}flow(t,e){let n=this.id(t,e);if(n<0)return null;let s=this.nxt[n],r=this.f2;if(s<0)return n===this.goal,null;if(this.kind[n]===0){let c=s;for(let h=0;h<2&&(this.kind[c]===0&&this.nxt[c]>=0&&Math.abs(this.h[this.nxt[c]]-this.h[n])<.4);h++)c=this.nxt[c];s=c}let a=this.cx(s)-t,o=this.cz(s)-e,l=Math.hypot(a,o)||1;return r[0]=a/l,r[1]=o/l,r}gap(t,e,n,s,r){let a=this.id(t,e);if(a<0||this.kind[a]!==2)return null;let o=this.nxt[a];if(o<0)return null;let l=this.gapO;return l.dx=this.cx(o)-t+(Math.random()-.5)*.9,l.dz=this.cz(o)-e+(Math.random()-.5)*.9,l.dy=this.h[o]-n,l.d=Math.hypot(l.dx,l.dz),l}};var wh=[{id:"harbor",sky:["#7fd0ee","#ffe9c9"],fog:12575722,fogR:[52,120],sun:16771524,sunI:2.7,hemi:[13626111,14198916],hemiI:1.35,night:0,rim:[.42,.36,.28],water:["#1ba6b8","#0f7f9b","#e9fffb"],road:"#d9b795",road2:"#c9a581",walk:"#f1ddc0",walk2:"#e4cba8",grass:"#8fc35a",plaza:"#f3dcb8",plaza2:"#e6b98d",quay:14267532,walls:[15887707,16233784,5223359,15896493,9224810,16374184,7180246,15238236,11963344],roofs:[14245951,13193784,14711370],flat:[15651758,14860182,15982531],tint:[15243890,10473664,15182008,13228426],trim:16774886,glass:4022138,awn:[15222847,2989455,15903020,3963080],door:[8014386,3108723,10173757],leaf:[6270538,8176725,4165968],style:"balat",fx:"petal",dot:16720435},{id:"neon",sky:["#141238","#5a2a78"],fog:4861816,fogR:[40,105],sun:13223167,sunI:1.9,hemi:[11118335,11557007],hemiI:1.9,night:1,rim:[.75,.35,.8],water:["#241a5e","#150f3e","#ff7ad9"],road:"#6d6688",road2:"#625b7c",walk:"#948bb0",walk2:"#847aa2",grass:"#3f7d6d",plaza:"#8d7fae",plaza2:"#a07ab4",quay:4998260,walls:[5982876,8011663,4151976,9387887,3964818,6969999,10246746],roofs:[4011376,5587082,3033720],flat:[5722250,4933248,6642326],tint:[8015770,4157343,9391999],trim:14207487,glass:16765562,awn:[16732043,2611408,16758062,9067775],door:[2893136,9056090],leaf:[16752591,15760824,16760800],style:"market",fx:"firefly",dot:16722490},{id:"snow",sky:["#9fd2ff","#ffe3ef"],fog:14150911,fogR:[46,112],sun:16773340,sunI:2.5,hemi:[14479359,10466524],hemiI:1.5,night:.35,rim:[.4,.5,.65],water:["#7cc7e8","#4c9fd0","#ffffff"],road:"#dfeaf6",road2:"#cfdeef",walk:"#ffffff",walk2:"#eaf3fb",grass:"#f4faff",plaza:"#f6fbff",plaza2:"#d3e4f4",quay:11452372,walls:[12863295,4161389,14722364,5207216,10246716,14274755,8232010],roofs:[16777215,15923455],flat:[16777215,15792127],trim:16777215,glass:16766346,awn:[14039610,3116895,15906874],door:[7027494,3104586],leaf:[3112799,3970160,2582607],style:"alpine",fx:"snow",dot:16720435},{id:"fair",sky:["#ff9e7a","#ffe59a"],fog:16763296,fogR:[50,118],sun:16767392,sunI:2.7,hemi:[16767464,14256762],hemiI:1.35,night:.45,rim:[.6,.35,.3],water:["#4a7fd8","#3a5fb8","#ffe9d0"],road:"#f2c58e",road2:"#e5b378",walk:"#ffe2b5",walk2:"#f7d19c",grass:"#a5c95a",plaza:"#ffd9a8",plaza2:"#ff9f8a",quay:13208154,walls:[16735603,16761157,3457993,12019168,16748357,6262256,16773337],roofs:[16732004,4165616,16758062,10245592],flat:[16770756,16765872],tint:[16751272,10149856,16768906,13609200],trim:16777215,glass:4874144,awn:[16728152,3117040,16756768,10111200],door:[9058906,3104666],leaf:[7321674,9424474,5216848],style:"fair",fx:"confetti",dot:16719667},{id:"metro",sky:["#5aa7ff","#d8efff"],fog:12901621,fogR:[56,130],sun:16774368,sunI:2.8,hemi:[14216191,10133432],hemiI:1.35,night:0,rim:[.4,.42,.46],water:["#2f8fd0","#1f6fae","#ffffff"],road:"#6b7487",road2:"#626b7e",walk:"#c9d0db",walk2:"#b9c1ce",grass:"#7fbf5a",plaza:"#dfe4ec",plaza2:"#a9b8cf",quay:10134968,walls:[15265011,15775850,7317724,14253930,9411507,16114628,6271136],roofs:[8358563,6976912],flat:[13620962,12568790,14541804],tint:[10470560,10467544,14727328],trim:16777215,glass:4157343,awn:[15222847,3113176,3123320,15903020],door:[4147808,8011583],leaf:[6270538,8176725,4165968],style:"metro",fx:"none",dot:16716840}];var Ze=Math.PI,q2=i=>new Gt(i),na=(i,t)=>new Gt(i).multiplyScalar(t);function ia(i){let t=Math.floor((i-1)/5)%wh.length,e=(i-1)%5,n=fi(i*7919+13),r={1:["start","street","final"],2:["start","street","wall","final"],3:["start","market","river","final"],4:["start","street","hop","wall","final"],5:["start","guard","river","wall","final"],6:["start","street","wall","market","final"],7:["start","guard","hop","river","final"],8:["start","market","wall","guard","wall","final"]}[i];if(!r){r=["start"];let o=3+Math.min(3,Math.floor(i/7))+(e===4?1:0),l="";for(let c=0;c<o;c++){let h=c%2?["wall","river","hop"]:["street","market","guard"];h=h.filter(u=>u!==l);let f=n.pick(h);r.push(f),l=f}o%2&&r.push(n.pick(["wall","river"])),r.push("final")}let a=i===1?9:Math.min(26,10+Math.floor(i*.8));return{n:i,theme:t,secs:r,start:a,seed:i*104729+7}}function cd(i,t,e){let n=wh[t.theme],s=fi(t.seed),r=fi(t.seed+5),a={start:16,street:30,market:30,wall:22,river:30,hop:34,guard:30,final:34},o=t.secs.reduce((C,_)=>C+a[_],0)+14;i.reset(o);let l=[],c=new mn,h=0,f=()=>{l.push(c.build()),c=new mn},u={T:n,L:o,strays:[],props:[],towers:[],dogs:[],humans:[],boxes:[],pickups:[],pads:[],gold:null,labels:[],chunks:l,final:null,startZ:-9,gates:[],boats:[]},d=t.start,x=1,v=2,p=e.cap||460,m=17;i.set(-m,1,m*2,o-3,0,0);let y=(C,_=4)=>Math.max(_,Math.floor(d*C)),S=(C,_,D,L,U=1.4)=>{L=Math.max(2,Math.min(L,Math.round((p-d)*.3)));let k=x++;for(let F=0;F<L;F++){let H=F*2.4,$=U*Math.sqrt((F+.5)/L);u.strays.push({x:C+Math.cos(H)*$,y:D,z:_+Math.sin(H)*$,g:k})}d+=L},M=(C,_,D=1,L=1)=>{for(let U=-L;U<=L;U++)for(let k=-D;k<=D;k++){let F=i.id(C+k*.9,-(_+U*.9));if(F<0||Math.abs(i.h[F])>.01)return!1}return!0},A=(C,_,D,L=0,U)=>{for(let k of u.props)if(k.t!=="pot"&&Math.hypot(k.x-_,k.z+D)<2.1+(C==="car"||k.t==="car"?1.6:0)+(C==="tram"||k.t==="tram"?3.5:0))return!1;for(let k of u.strays)if(k.y<.5&&Math.hypot(k.x-_,k.z+D)<1.2)return!1;return u.props.push({t:C,x:_,z:-D,y:0,ry:L,col:U}),!0},w=(C,_,D,L,U,k={})=>{i.set(C,_,D,L,U,9),++h%14===0&&f();let F=C+D/2,H=-(_+L/2),$=H+L/2,it=k.wall||s.pick(n.walls),lt=D-.12,Y=L-.12,nt=n.style,St=na(it,.82).getHex(),Tt=n.trim;c.box(F,-1.6,H,lt,U+1.6-.02,Y,it,{b:.07}),c.box(F,0,H,lt+.16,.45,Y+.16,na(it,.62).getHex(),{b:.05});let dt=k.roof||s.pick(s()<.55?n.flat:n.tint||n.flat);if(c.box(F,U-.22,H,lt+.3,.22,Y+.3,Tt,{b:.05}),c.flat(F,U+.012,H,lt-.3,Y-.3,dt,0,0,-Ze/2),nt==="alpine")c.box(F,U-.04,H,lt+.24,.1,Y+.24,16777215,{b:.05});else for(let st of[-1,1])c.box(F+st*(lt/2),U,H,.16,.17,Y+.2,Tt,{b:.03}),c.box(F,U,H+st*(Y/2),lt+.2,.17,.16,Tt,{b:.03});if((nt==="balat"||nt==="fair")&&D>4)for(let st=0;st<Math.floor(lt/1.2);st++){let et=U-.42;c.geo(Y2(),F-lt/2+.6+st*1.2,et,$+.02,n.roofs[st%n.roofs.length],0,0,0,0,0,1.1,.5,.7)}let Mt=Math.max(1,Math.floor((U-.6)/2.35)),Zt=(U-.5)/Mt,Vt=[[0,lt,F,$-.06,0]];k.noE||Vt.push([Ze/2,Y,F+lt/2,H,1]),k.noW||Vt.push([-Ze/2,Y,F-lt/2,H,1]);let ne=nt==="balat"&&D>=5&&Mt>1&&s()<.75,se=s.pick(n.awn);for(let[st,et,ht,ct,It]of Vt){let bt=Math.max(1,Math.floor(et/1.55));c.push(ht,0,ct,st);for(let Rt=0;Rt<Mt;Rt++)for(let kt=0;kt<bt;kt++){let Dt=(kt-(bt-1)/2)*(et/bt),B=.35+Rt*Zt+Zt*.24,ge=Math.min(1.25,Zt*.55),te=!It&&Rt===0&&kt===bt>>1;if(!It&&Rt===0){te?(c.box(Dt,0,0,.95,1.75,.12,Tt,{b:.02}),c.box(Dt,0,.04,.74,1.62,.1,k.door||s.pick(n.door),{b:.02}),c.box(Dt,1.2,.1,.5,.3,.02,n.glass,{b:0,em:.8})):(c.box(Dt,.5,0,et/bt*.82,1.15,.1,Tt,{b:.02}),c.box(Dt,.58,.03,et/bt*.82-.18,.98,.09,n.glass,{b:0,em:s()<.8?1:0}));continue}if(ne&&!It&&Math.abs(Dt)<et*.24)continue;let pe=s()<.62?1:.08;if(c.box(Dt,B-.07,0,.92,ge+.16,.09,Tt,{b:.015}),c.box(Dt,B,.03,.74,ge,.07,n.glass,{b:0,em:pe}),c.box(Dt,B+ge*.5,.05,.74,.05,.05,Tt,{b:0}),nt==="balat"&&s()<.8||nt==="alpine"){let ut=se;for(let Re of[-1,1])c.box(Dt+Re*.62,B-.03,.02,.3,ge+.06,.06,ut,{b:.01})}if(s()<.3&&nt!=="metro"){c.box(Dt,B-.27,.16,.86,.2,.26,11887930,{b:.03});for(let ut=0;ut<4;ut++)c.ball(Dt-.3+ut*.2,B-.02,.18,.13,nt==="alpine"?16777215:s.pick([16735631,16765503,16747066,n.leaf[0]]),{d:0})}}if(!It){if(s()<.72){let Rt=et*.86,kt=Math.round(Rt/.42);for(let Dt=0;Dt<kt;Dt++)c.box(-Rt/2+(Dt+.5)*Rt/kt,1.9,.42,Rt/kt,.07,.95,Dt&1?16777215:se,{b:0,rx:.42})}if(ne){let Rt=et*.42,kt=Zt*(Mt-1)-.3;c.box(0,Zt+.3,.5,Rt,kt,1,St,{b:.05}),c.box(0,Zt+.3+kt,.5,Rt+.24,.14,1.2,Tt,{b:.03}),c.box(0,Zt+.16,.45,Rt+.1,.16,1,Tt,{b:.03});for(let Dt=0;Dt<Mt-1;Dt++)for(let B=0;B<2;B++){let ge=(B-.5)*Rt*.48,te=Zt+.62+Dt*Zt;c.box(ge,te-.06,1,Rt*.4,Zt*.6+.12,.06,Tt,{b:.01}),c.box(ge,te,1.02,Rt*.4-.16,Zt*.6,.05,n.glass,{b:0,em:s()<.7?1:.1})}}if(nt==="market"||nt==="fair"){let Rt=s.pick([16732043,2615520,16767050,8257418]);s()<.75&&c.box(et*.36,1.9,.42,.5,Math.min(U-2.2,2.8),.16,Rt,{b:.05,em:nt==="market"?1.75:1.15}),c.box(0,U-.6,.1,et*.6,.12,.08,s.pick([16732043,2615520,16767050]),{b:.03,em:nt==="market"?1.9:1.2})}}c.pop()}let j=k.bare?0:s.i(1,3);for(let st=0;st<j;st++){let et=F+s.r(-.5,.5)*(lt-2.4),ht=H+s.r(-.5,.1)*(Y-2.4),ct=s.i(0,nt==="metro"?3:5);if(ct===0)c.cyl(et,U,ht,.5,.5,.9,9279653,{s:12,ao:.3}),c.cyl(et,U+.9,ht,.55,.1,.25,7174277,{s:12});else if(ct===1)c.box(et,U,ht,.62,1.15,.62,12611658,{ao:.2}),c.box(et,U+1.1,ht,.8,.16,.8,Tt,{b:.03});else if(ct===2)c.box(et,U,ht,1.1,.6,.9,14344166,{b:.06,ao:.2}),c.cyl(et,U+.6,ht,.33,.33,.06,5857902,{s:12});else if(ct===3){c.cyl(et,U,ht,.03,.03,1.7,5857902,{s:4});for(let It=0;It<3;It++)c.box(et,U+1.1+It*.25,ht,.8-It*.2,.04,.04,5857902,{b:0})}else if(ct===4){let It=Math.min(3,lt-2);for(let bt of[-1,1])c.cyl(F+bt*It/2,U,ht,.04,.04,1.4,9071178,{s:5});c.box(F,U+1.32,ht,It,.02,.02,16777215,{b:0});for(let bt=0;bt<4;bt++)c.box(F-It/2+.4+bt*It/4.4,U+.72,ht,.5,.6,.03,s.pick([16777215,16747146,9095423,16769162]),{b:0})}else{c.box(et,U,ht,1.1,.3,.6,10119746,{ao:.2});for(let It=0;It<5;It++)c.ball(et-.4+It*.2,U+.42,ht,.2,s.pick(n.leaf),{d:1})}}if(!k.nopot&&s()<.6)for(let st=0;st<s.i(1,3);st++)u.props.push({t:n.style==="alpine"?"gnome":"pot",x:F+(s()-.5)*(lt-1),z:$-.45,y:U,ry:0});return{cx:F,cz:H,H:U,front:$}},g=(C,_,D,L,U=8)=>{for(let k of[-1,1]){let F=C;for(;F<C+_-4;){let H=Math.min(s.i(6,9),C+_-F),$=s.i(U-2,U);if(H<4)break;let it=s.r(D,L),lt=w(k<0?-m:m-$,F,$,H,Math.round(it*2)/2,{noE:k>0,noW:k<0});i.set(k<0?-m+$:m-$-2,F,2,H,0,1),u._roofs.push({x:lt.cx,z:lt.cz,H:lt.H,w:$,d:H}),F+=H,s()<.6&&(F+=1)}}};u._roofs=[];let b=(C,_,D,L)=>{let U=n.style,k={balat:["bin","crate","barrel","bench","table","pot","sign","melon","post"],market:["vend","crate","bin","sign","table","lantern","barrel"],alpine:["snowman","gnome","bench","barrel","crate","sign","post"],fair:["popcorn","balloons","table","bench","bin","sign","melon"],metro:["news","bin","hydrant","cone","bench","post","sign"]}[U],F={balat:["tree","cart","lamp","tree"],market:["tree","lantern","cart","lamp"],alpine:["tree","lamp","tree","cart"],fair:["balloons","popcorn","tree","lamp"],metro:["tree","lamp","cart","hydrant"]}[U];for(let H=C+1;H<C+_;H+=2)for(let $ of[-1,1]){if(s()>L)continue;let it=$*(D-s.r(.7,1.7));M(it,H)&&A(s()<.36?s.pick(F):s.pick(k),it,H+s.r(-.4,.4),s()*6.28)}for(let H=C+2;H<C+_-1;H+=3)if(s()<L*.8){let $=s.r(-D*.62,D*.62);M($,H)&&A(s.pick(k),$,H,s()*6.28)}for(let H=C+4;H<C+_-4;H+=7)if(s()<L*.95){let $=(s()<.5?-1:1)*s.r(2.6,4.4);M($,H,1.2,2.2)&&A("car",Math.round($),Math.round(H),0,s.pick([16237870,5223400,15887707,16777215,8310944,12946160]))}},O=(C,_,D)=>{for(let L=0;L<D;L++)for(let U=0;U<8;U++){let k=s.r(-7,7),F=C+s()*_;if(M(k,F)){u.humans.push({x:k,z:-F});break}}},I=(C,_,D,L)=>{for(let U=0;U<L;U++){let k=Math.round(D/L)+(U?0:D-Math.round(D/L)*L);for(let F=0;F<14;F++){let H=s.r(-6.5,6.5),$=C+(U+.5)/L*_+s.r(-1.5,1.5);if(M(H,$,1.3,1.3)&&!u.props.some(it=>Math.hypot(it.x-H,it.z+$)<2.2+(it.t==="car"?1:0)+(it.t==="tram"?3:0))){S(H,-$,0,k);break}F===13&&S(0,-(C+(U+.5)/L*_),0,k)}}},R=C=>{let _=u._roofs.filter(L=>!L.used&&L.H<=ns(d*.8,1.6)&&L.H>2.2);if(!_.length)return;let D=s.pick(_);D.used=1,C==="cats"?S(D.x,D.z,D.H,Math.max(6,Math.round(d*.16)),Math.min(D.w,D.d)*.3):C==="gold"?u.gold={x:D.x,y:D.H,z:D.z}:u.pickups.push({k:C,x:D.x,y:D.H,z:D.z})},P=1.32;for(let C=0;C<t.secs.length;C++){let _=t.secs[C],D=a[_],L=v,U=L+D/2;if(u._roofs=[],_==="start")g(L,D,3,5.5,9),i.set(-6,L+3,12,10,0,3),A("lamp",-6.5,L+4),A("lamp",6.5,L+4),u.startZ=-(L+5),t.n>1&&(A("bench",5,L+11,Ze),A(n.style==="alpine"?"snowman":"cart",-5.6,L+11,.4)),t.n===1&&(S(0,-(L+13),0,6),A("crate",3.6,L+12),A("barrel",4.7,L+12.6),A("bin",-4,L+13)),f();else if(_==="street"||_==="guard"){g(L,D,2.5,t.n===1?5:8,8);let k=Math.round(d*(P-1)+12+t.n*.5);(_==="street"&&s()<.6&&n.style!=="market"||t.n===1)&&t.n>1&&u.props.push({t:"tram",x:0,z:-(L+15),y:0,ry:0}),I(L+1,D-3,k,Math.min(5,2+Math.floor(k/9))),b(L,D,9,.85),u.boxes.push({x:s.r(-4,4),z:-(L+s.r(9,20)),n:Math.round(8+d*.12)});{let F=u.boxes[u.boxes.length-1];F.n=Math.max(3,Math.min(F.n,Math.round((p-d)*.35))),d+=F.n}if(_==="guard"){let F=y(.42,12);u.dogs.push({x:-2.5,z:-(L+D-7),need:F},{x:3.5,z:-(L+D-4),need:Math.round(F*1.1)})}O(L,D,t.n===1?3:5),t.n>1&&(R("cats"),R("bat")),!u.gold&&(t.n===1||s()<.5)&&R("gold"),f()}else if(_==="market"){g(L,D,3,7,7),i.set(-9,L+4,18,22,0,3);for(let k=L+6;k<L+25;k+=6)for(let F of[-6,-1,4])s()<.15||(i.set(F,k,3,2,1.1,9),$2(c,F+1.5,-(k+1),s,n),u.props.push({t:n.style==="alpine"?"gnome":"pot",x:F+.6,z:-(k+1),y:1.1,ry:0}),s()<.5&&u.props.push({t:"bin",x:F+2.5,z:-(k+1),y:1.1,ry:0}));I(L+1,D-3,Math.round(d*.35+12),4),b(L,D,10,.55),O(L,D,7),u.boxes.push({x:0,z:-(L+15.5),n:Math.round(9+d*.12)});{let k=u.boxes[u.boxes.length-1];k.n=Math.max(3,Math.min(k.n,Math.round((p-d)*.35))),d+=k.n}R("bat"),u.gold||R("gold"),f()}else if(_==="wall"){let k=y(t.n<3?.45:.56,10),F=Math.max(2.6,Math.round(ns(k,1.6)*2)/2);i.set(-m,L,m*2,8,0,3);let H=[6,6,10,6,6],$=-m,it=2;H.forEach((lt,Y)=>{w($,L+9,lt,7,Y===it?F:F+s.r(2.5,4.5)|0||F+3,{noE:Y<4,noW:Y>0,bare:Y===it,wall:Y===it?n.awn[2]:void 0}),$+=lt}),u.gates.push({kind:"wall",x:0,z:-(L+9),y:F,need:Zs(F+.15,1.6)}),u.labels.push({x:0,y:F+1.3,z:-(L+9.5),need:Zs(F+.15,1.6)}),S(-3,-(L+12.5),F,Math.round(6+d*.06),1.2),S(3,-(L+12.5),F,Math.round(6+d*.06),1.2),b(L,7,14,.7),I(L+1,5,8,1),I(L+17,4,6,1),t.n>4&&s()<.7&&u.pads.push({x:-9,z:-(L+7.5),H:F+4.2}),f()}else if(_==="river"){let k=y(.6,16),F=9,H=L+13;g(L,9,3,6,8),g(H+F+1,7,3,6,8),i.set(-9,L+4,18,9,0,3),i.set(-m-5,H,(m+5)*2,F,-9,4),I(L+1,7,Math.round(d*.15+8),2),b(L,10,9,.7);let $=s.i(-3,3);i.set($-2,H-5,4,4,13,9);{let it={x:$,z:-(H-3),g:H-5,H:13,need:k,w:4,span:F};u.towers.push(it),u.labels.push(it.lab={x:$,y:8.5,z:-(H-5),need:k})}I(H+F+2,6,8,1),u.boats.push({x:s.r(-12,-7),z:-(H+F/2),ry:Ze/2+.2},{x:s.r(8,12),z:-(H+F/2+1),ry:Ze/2-.3}),f()}else if(_==="hop"){let k=y(.5,12),F=Math.max(2.5,Math.min(4.5,Math.round(ns(k,1.6)*2)/2));g(L,7,3,6,7),i.set(-9,L,18,8,0,3),i.set(-m-5,L+9,(m+5)*2,D-15,-9,4),w(-5,L+7,10,4,F,{bare:1,nopot:1,wall:n.awn[2]}),u.labels.push({x:0,y:F+1.3,z:-(L+7.5),need:Zs(F+.15,1.6)}),u.gates.push({kind:"wall",x:0,z:-(L+7),y:F,need:Zs(F+.15,1.6)});let H=L+14,$=0,it=2;for(let lt=0;lt<it;lt++){let nt=[-3,0,-4,1][s.i(0,3)]|0;w(nt-1,H,6,4,Math.max(2,F-(lt+1)*.5),{bare:1,nopot:1}),S(nt+2,-(H+2),Math.max(2,F-(lt+1)*.5),Math.round(5+d*.05),1.2),lt===0&&u.pickups.push({k:"bat",x:nt+2,y:F-.5,z:-(H+2)}),H+=7,$=nt}i.set(-9,H,18,L+D-H,0,3),u.boats.push({x:-12,z:-(L+16),ry:.4},{x:12,z:-(L+20),ry:-.5}),b(H,L+D-H,8,.8),f()}else if(_==="final"){let k=y(t.n===1?.72:.66,16),F=Math.max(t.n===1?5:5.5,ns(k,1));i.set(-m,L,m*2,D-4,0,3),g(L+2,D-8,3,8,7),I(L+1,8,Math.round(d*.12+8),2),b(L,D-6,10,.45),O(L+8,14,7),u.final={x:0,z:-(L+17),y:F+.4,need:Zs(F-.75,1)},u.labels.push(u.final.lab={x:0,y:F+4.3,z:-(L+17),need:u.final.need,fish:1}),c.cyl(0,0,-(L+17),4.2,4.2,.12,n.trim,{s:40}),c.cyl(0,.1,-(L+17),3.8,3.8,.06,n.awn[2],{s:40}),c.cyl(0,.14,-(L+17),1.6,1.6,.06,n.trim,{s:30});let H=-m;for(;H<m;){let $=Math.min(s.i(5,7),m-H);if($<3)break;w(H,L+D-7,$,6,s.i(8,13),{noE:1,noW:1}),H+=$}f()}v+=D}return u.total=d,u.endG=v,u.ground=Z2(i,n,u,s),u.sea=null,u}var Ks;function Y2(){return Ks||(Ks=new qi(.5,.5,1,8,1,!1,0,Ze),Ks.rotateZ(Ze/2),Ks.rotateY(0),Ks.rotateZ(Ze/2)),Ks}function $2(i,t,e,n,s){let r=n.pick(s.awn);i.box(t,0,e,2.9,.95,1.8,12157008,{ao:.3,b:.05}),i.box(t,.95,e,3,.14,1.95,15255706,{b:.03}),i.box(t,.1,e+.93,2.7,.7,.04,r,{b:.01});let a=n.pick([[16747054,16734778],[7323722,12116058],[15220794,16743018],[10116312,14191344],[16765503,16773280]]);for(let o=0;o<14;o++)i.ball(t-1.2+o%7*.4,1.17,e+.35+(o>6?.4:0),.17,a[o&1],{d:1})}function Z2(i,t,e,n){let s=i.L,r=Math.min(22,Math.floor(4096/s)),a=document.createElement("canvas");a.width=Bt*r,a.height=s*r;let o=a.getContext("2d"),l=(R,P)=>R<0||R>=Bt||P<0||P>=s?-1:i.ty[R+P*Bt],c=(R,P)=>R<0||R>=Bt||P<0||P>=s||i.h[R+P*Bt]<-5;o.fillStyle=t.road,o.fillRect(0,0,a.width,a.height);let h=R=>(s-1-R)*r;for(let R=0;R<s;R++)for(let P=0;P<Bt;P++){let C=l(P,R),_=P*r,D=h(R),L=(P+R)%2?t.road:t.road2;if(C===1?L=(P+R)%2?t.walk:t.walk2:C===3?L=((P>>1)+(R>>1))%2?t.plaza:t.plaza2:C===9&&(L=t.walk2),o.fillStyle=L,o.fillRect(_,D,r,r),C===0){o.globalAlpha=.55,o.fillStyle=(P*7+R*13)%3?t.road:t.road2;for(let U=0;U<2;U++)for(let k=0;k<2;k++)o.fillStyle=((P*2+k)*5+(R*2+U)*3)%4<2?t.road:t.road2,o.beginPath(),o.roundRect(_+k*r/2+.8,D+U*r/2+.8,r/2-1.6,r/2-1.6,r*.12),o.fill();o.globalAlpha=1}(C===1||C===3)&&(o.strokeStyle="rgba(70,40,60,.10)",o.lineWidth=1,o.strokeRect(_+.5,D+.5,r-1,r-1))}o.fillStyle="rgba(60,30,70,.16)";for(let R=0;R<s;R++)for(let P=0;P<Bt;P++){if(i.h[P+R*Bt]!==0)continue;let C=P*r,_=h(R),D=(L,U)=>L>=0&&L<Bt&&U>=0&&U<s&&i.h[L+U*Bt]>1.5;for(let L=1;L<=3;L++){let U=r*.14*L;D(P-1,R)&&o.fillRect(C,_,U,r),D(P+1,R)&&o.fillRect(C+r-U,_,U,r),D(P,R+1)&&o.fillRect(C,_,r,U),D(P,R-1)&&o.fillRect(C,_+r-U,r,U)}if(c(P-1,R)||c(P+1,R)||c(P,R+1)||c(P,R-1)){o.fillStyle="#"+q2(t.trim).getHexString();let L=r*.32;c(P-1,R)&&o.fillRect(C,_,L,r),c(P+1,R)&&o.fillRect(C+r-L,_,L,r),c(P,R+1)&&o.fillRect(C,_,r,L),c(P,R-1)&&o.fillRect(C,_+r-L,r,L),o.fillStyle="rgba(60,30,70,.16)"}}if(t.night>.3){let R=(_,D,L,U,k)=>{let F=(_+on)*r,H=(s-D)*r,$=o.createRadialGradient(F,H,0,F,H,L*r);$.addColorStop(0,U),$.addColorStop(1,"rgba(0,0,0,0)"),o.globalCompositeOperation="lighter",o.globalAlpha=k*t.night,o.fillStyle=$,o.fillRect(F-L*r,H-L*r,L*2*r,L*2*r),o.globalCompositeOperation="source-over",o.globalAlpha=1},P=t.style==="market"?["#ff4f9b","#27c8e0","#ffb84a","#9a5cff"]:["#ffb45a","#ffcf7a"],C=fi(s+3);for(let _ of e.props)(_.t==="lamp"||_.t==="lantern"||_.t==="vend")&&R(_.x,-_.z,4.6,_.t==="lamp"?"#ffcf8a":P[C.i(0,P.length-1)],.75);for(let _=3;_<s-2;_++)for(let D=1;D<Bt-1;D++)i.h[D+_*Bt]===0&&(i.h[D+(_+1)*Bt]>2&&C()<.3||(i.h[D-1+_*Bt]>2||i.h[D+1+_*Bt]>2)&&C()<.1)&&R(D-on+.5,_+.4,3+C()*2,P[C.i(0,P.length-1)],.55)}let f=fi(s*31+7);for(let R=0;R<s*3;R++){let P=f()*Bt,C=f()*s;i.hRaw(P-on,-C)===0&&(o.globalAlpha=.1+f()*.1,o.fillStyle=f()<.5?"#5a3a5a":"#ffffff",o.beginPath(),o.ellipse(P*r,(s-C)*r,r*(.1+f()*.5),r*(.08+f()*.3),f()*3,0,7),o.fill())}if(o.globalAlpha=1,t.style==="metro"||t.style==="balat")for(let R of e.gates.length?[e.gates[0].z]:[]);o.globalAlpha=.5,o.fillStyle="#ffffff";for(let R=6;R<e.endG-18;R+=2.3){let P=Math.sin(R*.33)*1.6+((R/2.3|0)&1?.34:-.34);i.hRaw(P,-R)!==0||i.hRaw(P,-R-1)!==0||K2(o,(P+on)*r,(s-R)*r,r*.3)}o.globalAlpha=1;let u=new Hn(a);u.colorSpace=Le,u.anisotropy=8,u.generateMipmaps=!0,u.minFilter=ci;let d=[],x=[],v=[],p=[],m=(R,P,C,_)=>{let D=d.length/3;d.push(R-on,0,-C,P-on,0,-C,P-on,0,-_,R-on,0,-_);for(let L=0;L<4;L++)v.push(0,1,0);x.push(R/Bt,C/s,P/Bt,C/s,P/Bt,_/s,R/Bt,_/s),p.push(D,D+1,D+2,D,D+2,D+3)};for(let R=0;R<s;R++){let P=-1;for(let C=0;C<=Bt;C++){let _=C<Bt&&i.h[C+R*Bt]>-5;_&&P<0&&(P=C),!_&&P>=0&&(m(P,C,R,R+1),P=-1)}}let y=new Ae;y.setAttribute("position",new ae(d,3)),y.setAttribute("normal",new ae(v,3)),y.setAttribute("uv",new ae(x,2)),y.setIndex(p);let S=new mn,M=(R,P,C)=>{S.push(R,0,P,C),S.flat(0,-.8,0,1.001,1.6,t.quay),S.flat(0,-1.1,.004,1.001,.3,na(t.quay,.7).getHex()),S.pop()};for(let R=0;R<s;R++)for(let P=0;P<Bt;P++){if(i.h[P+R*Bt]<-5)continue;let C=P-on+.5,_=-R-.5;c(P,R-1)&&M(C,_+.5,0),c(P,R+1)&&M(C,_-.5,Ze),c(P+1,R)&&M(C+.5,_,Ze/2),c(P-1,R)&&M(C-.5,_,-Ze/2)}let A=24,w=Bt+A*2,g=s+A*2,b=new Float32Array(w*g).fill(99);for(let R=0;R<s;R++)for(let P=0;P<Bt;P++)i.h[P+R*Bt]>-5&&(b[P+A+(R+A)*w]=0);for(let R=0;R<2;R++){for(let P=1;P<g;P++)for(let C=1;C<w-1;C++){let _=C+P*w;b[_]=Math.min(b[_],b[_-1]+1,b[_-w]+1,b[_-w-1]+1.4,b[_-w+1]+1.4)}for(let P=g-2;P>=0;P--)for(let C=w-2;C>0;C--){let _=C+P*w;b[_]=Math.min(b[_],b[_+1]+1,b[_+w]+1,b[_+w+1]+1.4,b[_+w-1]+1.4)}}let O=new Uint8Array(w*g);for(let R=0;R<O.length;R++)O[R]=Math.min(255,b[R]*20);let I=new Xi(O,w,g,Ws);return I.magFilter=I.minFilter=Ve,I.unpackAlignment=1,I.needsUpdate=!0,{geo:y,tex:u,quay:S.build(),shore:I,shoreRect:[-on-A,A,w,g]}}function K2(i,t,e,n){i.beginPath(),i.ellipse(t,e+n*.25,n*.42,n*.36,0,0,7),i.fill();for(let[s,r]of[[-.45,-.25],[-.17,-.55],[.17,-.55],[.45,-.25]])i.beginPath(),i.ellipse(t+s*n,e+r*n,n*.17,n*.22,0,0,7),i.fill()}function hd(i,t,e){let n=new mn,s=fi(e),r=i.style;if(r==="balat"||r==="alpine"){let a=r==="alpine"?12174550:14928288,o=na(a,.84).getHex();n.cyl(0,0,0,2,1.85,.9,o,{s:18,ao:.2}),n.cyl(0,.9,0,1.75,1.62,t-4.4,a,{s:18});for(let l=1.6;l<t-4;l+=.8)for(let c=0;c<9;c++)if(s()<.5){let h=(c+(l*1.25|0)%2*.5)/9*6.283;n.box(Math.cos(h)*1.66,l,Math.sin(h)*1.66,.2,.34,.62,s()<.5?o:na(a,1.06).getHex(),{b:.03,ry:-h})}for(let l=0;l<3;l++)for(let c=0;c<6;c++){let h=c/6*6.283+.3;n.box(Math.cos(h)*1.66,2.6+l*2.3,Math.sin(h)*1.66,.22,.9,.42,i.glass,{b:.05,ry:-h,em:1})}n.cyl(0,t-3.6,0,1.7,2.1,.45,i.trim,{s:18}),n.cyl(0,t-3.15,0,1.75,1.75,1.5,a,{s:18});for(let l=0;l<10;l++){let c=l/10*6.283;n.box(Math.cos(c)*1.7,t-2.95,Math.sin(c)*1.7,.2,1,.45,i.glass,{b:.05,ry:-c,em:1}),n.cyl(Math.cos(c)*2.02,t-3.15,Math.sin(c)*2.02,.05,.05,.5,i.trim,{s:5})}n.cyl(0,t-1.65,0,2.15,.06,3,r==="alpine"?16777215:i.roofs[1],{s:18}),n.cyl(0,t-1.7,0,2.2,2.2,.14,i.trim,{s:18}),n.ball(0,t+1.5,0,.2,16765503,{em:.6}),n.cyl(0,t+1.5,0,.04,.03,.9,16765503,{s:5})}else if(r==="market"){n.box(0,0,0,3.7,1,3.7,4011376,{ao:.2});for(let a=0;a<5;a++){let o=3.2-a*.28,l=1+a*2.25;n.box(0,l,0,o,1.8,o,a&1?9060207:5982876,{b:.06});for(let c=0;c<3;c++)for(let h of[1,-1])n.box((c-1)*o*.3,l+.45,h*o/2,o*.2,.9,.06,16765562,{em:1.7,b:.01}),n.box(h*o/2,l+.45,(c-1)*o*.3,.06,.9,o*.2,16765562,{em:1.7,b:.01});n.cyl(0,l+1.75,0,o*.95,o*.55,.55,16732043,{s:4,ry:Ze/4,em:.5});for(let c of[1,-1])for(let h of[1,-1])n.ball(c*o*.62,l+1.6,h*o*.62,.16,16767050,{em:1.9,d:1})}n.cyl(0,t-.8,0,.5,.02,1.8,16767050,{s:8,em:1.5})}else if(r==="fair"){for(let a=0;a<9;a++)n.cyl(0,a*1.25,0,1.5-a*.05,1.45-a*.05,1.27,a&1?16777215:16728152,{s:20});n.cyl(0,t-1.8,0,2,2,.3,16761157,{s:20});for(let a=0;a<12;a++){let o=a/12*6.283;n.ball(Math.cos(o)*2,t-1.65,Math.sin(o)*2,.16,16773792,{em:1.9,d:1})}n.cyl(0,t-1.5,0,1.7,.05,2.4,3457993,{s:20}),n.ball(0,t+1.1,0,.35,16765503,{em:1.4}),n.cyl(0,0,0,2,2,.8,12019168,{s:20})}else{for(let a of[-1,1])for(let o of[-1,1])n.box(a*1.3,0,o*1.3,.24,t-3.6,.24,15903020,{b:.03});for(let a=0;a<5;a++){let o=.6+a*1.8;for(let l of[-1,1])n.box(0,o,l*1.3,2.6,.16,.16,15903020,{b:.02}),n.box(l*1.3,o,0,.16,.16,2.6,15903020,{b:.02}),n.box(0,o+.85,l*1.3,.12,.12,3,14257948,{b:.01,rz:.6*(a&1?1:-1),ry:Ze/2*0,rx:0})}n.cyl(0,t-3.6,0,1.95,1.95,3,15265011,{s:22,ao:.15}),n.cyl(0,t-2.9,0,1.97,1.97,.9,15222847,{s:22}),n.cyl(0,t-.6,0,2.05,.2,1.1,8358563,{s:22}),n.cyl(0,t-3.8,0,2.1,2.1,.22,8358563,{s:22})}return n.build()}function ud(){let i=new mn,t=16758062,e=16747039;i.ball(0,0,0,1.55,t,{sx:1.45,sy:1,sz:.92,d:4,em:.18}),i.ball(1,-.12,0,1.12,16765802,{sx:1.1,sy:.86,sz:.9,d:3,em:.18});for(let n of[-1,1]){i.ball(1.35,.42,n*.98,.36,16777215,{d:2,em:.3}),i.ball(1.5,.44,n*1.17,.2,1840678,{d:2}),i.ball(1.58,.52,n*1.3,.07,16777215,{d:1,em:1.5}),i.geo(Cl(),-.1,-.35,n*1.32,e,.2,0,0,n*.7,0,1,1,1);for(let s=0;s<9;s++)i.ball(-.35-s%3*.45,.5-(s/3|0)*.48,n*(1.36-s%3*.17-Math.abs(.5-(s/3|0)*.48)*.24),.2,e,{sz:.28,d:1,em:.2})}i.geo(Cl(),-.1,1.35,0,e,.2,0,0,0,.2,1.5,1.3,1),i.geo(Cl(),-2.3,.5,0,e,.2,0,0,0,1.2,1.5,1.7,1),i.geo(Cl(),-2.3,-.5,0,e,.2,0,0,0,2.1,1.5,1.7,1),i.geo(new Si(.26,.1,8,16),2.42,-.2,0,16738906,.2,0,Ze/2);for(let n=-2;n<=2;n++)i.geo(new Si(1.52*Math.cos(n*.26)*1,.035,6,40),n*.55,0,0,16773312,.4,0,Ze/2,0,0,.92/1,1,1);return i.build()}var ea;function Cl(){if(!ea){let i=new Us;i.moveTo(-.5,0),i.quadraticCurveTo(-.7,.75,.05,.95),i.quadraticCurveTo(.25,.45,.5,0),i.closePath(),ea=new Nr(i,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2,steps:1}),ea.translate(0,0,-.07),ea.computeVertexNormals()}return ea}var Ke=16777215,Ah={pot:{need:1,r:.55,coin:1,h:.6,f:(i,t,e)=>{i.cyl(0,0,0,.2,.27,.34,14250058,{s:10,ao:.3}),i.ball(0,.55,0,.27,e.pick(t.leaf),{d:1}),i.ball(.1,.74,.06,.09,16735631,{d:1}),i.ball(-.13,.68,-.05,.08,16765503,{d:1})}},bin:{need:2,r:.7,coin:2,h:1,f:i=>{i.cyl(0,0,0,.33,.38,.85,6258575,{s:12,ao:.35}),i.cyl(0,.85,0,.42,.3,.14,4612206,{s:12}),i.ball(.1,1,.05,.12,16117728,{d:1})}},crate:{need:3,r:.8,coin:2,h:1,f:i=>{i.box(0,0,0,.95,.85,.95,13208138,{ao:.3});for(let t of[.05,.66])i.box(0,t,0,1.02,.14,1.02,11037236,{b:.02});i.box(0,.84,0,.8,.05,.8,16748346,{b:.02});for(let t=0;t<9;t++)i.ball((t%3-1)*.24,.93,((t/3|0)-1)*.24,.14,16751150,{d:1})}},barrel:{need:3,r:.75,coin:2,h:1,f:i=>{i.cyl(0,0,0,.36,.46,.5,11036730,{s:12,ao:.3}),i.cyl(0,.5,0,.46,.36,.5,11036730,{s:12});for(let t of[.18,.74])i.cyl(0,t,0,.455,.455,.09,6975608,{s:12})}},lamp:{need:7,r:.6,coin:4,h:3.6,f:(i,t)=>{i.cyl(0,0,0,.2,.13,.35,3099215,{s:8}),i.cyl(0,.3,0,.075,.06,2.8,3099215,{s:8}),i.box(0,3,0,.9,.08,.08,3099215,{b:.02});for(let e of[-1,1])i.cyl(e*.42,2.6,0,.12,.2,.34,16773312,{s:8,em:1.25+t.night*.9}),i.cyl(e*.42,2.94,0,.24,.05,.16,3099215,{s:8})}},tree:{need:10,r:.8,coin:4,h:3.6,f:(i,t,e)=>{if(t.style==="alpine"){i.cyl(0,0,0,.2,.16,.7,8016438,{s:8});for(let n=0;n<4;n++)i.cyl(0,.55+n*.72,0,1.15-n*.25,.12,1.05,t.leaf[n%3],{s:10,ao:.3}),i.cyl(0,1.08+n*.72,0,.72-n*.17,.08,.55,16777215,{s:10});return}i.cyl(0,0,0,.2,.13,1.6,9067066,{s:8,ao:.2}),i.ball(0,2.35,0,1.05,t.leaf[0],{ao:.35,d:2}),i.ball(.6,2.1,.35,.66,t.leaf[1],{ao:.3}),i.ball(-.62,2.2,.2,.7,t.leaf[2],{ao:.3}),i.ball(.1,3,-.2,.72,t.leaf[1],{ao:.2}),i.ball(-.2,2.2,.72,.5,t.leaf[1],{ao:.2})}},bench:{need:4,r:.9,coin:3,h:.8,f:i=>{for(let t=0;t<3;t++)i.box(0,.42,-.16+t*.17,1.7,.06,.13,12614210,{b:.02});for(let t=0;t<2;t++)i.box(0,.62+t*.18,-.3,1.7,.13,.06,12614210,{b:.02});for(let t of[-1,1])i.box(t*.68,0,-.05,.09,.44,.45,3360077,{b:.02})}},table:{need:3,r:.9,coin:3,h:2.2,f:(i,t,e)=>{let n=e.pick(t.awn);i.cyl(0,0,0,.28,.28,.06,5593958,{s:12}),i.cyl(0,0,0,.045,.045,2.1,15327954,{s:6}),i.cyl(0,.66,0,.55,.55,.07,Ke,{s:16});for(let s=0;s<8;s++)i.push(0,2.05,0,s*Math.PI/4),i.geo(J2(),0,0,0,s&1?Ke:n,0,0),i.pop();for(let s=0;s<3;s++){let r=s*2.1+.4;i.cyl(Math.cos(r)*.85,0,Math.sin(r)*.85,.19,.21,.42,n,{s:10})}i.cyl(.22,.73,.1,.05,.07,.12,12866861,{s:8}),i.cyl(-.2,.73,-.15,.05,.07,.12,12866861,{s:8})}},hydrant:{need:5,r:.6,coin:4,h:.9,spout:1,f:i=>{i.cyl(0,0,0,.24,.2,.62,15220794,{s:10}),i.ball(0,.64,0,.21,15220794,{d:1}),i.cyl(0,.8,0,.07,.06,.12,16765503,{s:6}),i.box(0,.34,0,.62,.16,.16,16765503,{b:.03})}},cart:{need:8,r:1.15,coin:6,h:1.9,f:(i,t,e)=>{let n=t.awn[0];i.box(0,.38,0,1.7,.62,.95,n,{ao:.25});for(let s=0;s<4;s++)i.box(-.63+s*.42,.4,.48,.2,.56,.03,Ke,{b:.005});i.box(0,1,0,1.8,.06,1.05,16773334,{b:.02});for(let s of[-1,1])i.cyl(s*.55,.3,.5,.3,.3,.08,3817290,{s:14,rx:Math.PI/2}),i.box(s*.82,1,-.42,.06,1,.06,Ke,{b:.01}),i.box(s*.82,1,.42,.06,1,.06,Ke,{b:.01});for(let s=0;s<6;s++)i.box(-.8+s*.32,2,0,.32,.09,1.25,s&1?Ke:n,{b:.02});for(let s=0;s<10;s++)i.geo(Q2(),-.6+s%5*.3,1.1+(s>4?.09:0),-.15+(s>4?.3:0),13204014,0,0,0,Math.PI/2)}},car:{need:14,r:1.7,coin:12,h:1.25,block:[2,4,1.15],f:i=>{i.box(0,.28,0,1.8,.55,3.7,Ke,{b:.14,ao:.25}),i.box(0,.8,-.15,1.55,.5,2,3097432,{b:.14}),i.box(0,1.24,-.15,1.42,.08,1.6,Ke,{b:.03});for(let t of[-1,1])for(let e of[-1.15,1.15])i.cyl(t*.8,.32,e,.34,.34,.24,2435119,{s:14,rz:Math.PI/2}),i.cyl(t*.93,.32,e,.17,.17,.02,14212581,{s:10,rz:Math.PI/2});for(let t of[-1,1])i.box(t*.6,.5,1.84,.34,.2,.06,16774336,{em:1.4,b:.02}),i.box(t*.6,.5,-1.84,.34,.16,.06,16726586,{em:1.3,b:.02});i.box(0,.42,1.86,.6,.14,.05,3818066,{b:.02})}},tram:{need:45,r:3,coin:40,h:2.8,block:[3,8,2.6],f:i=>{i.box(0,.3,0,2.5,1.05,7.4,14168623,{b:.12,ao:.2}),i.box(0,1.35,0,2.45,.95,7.3,16773848,{b:.08});for(let t=0;t<6;t++)for(let e of[-1,1])i.box(e*1.21,1.45,-2.9+t*1.16,.06,.68,.86,3493994,{b:.02});for(let t of[-1,1])i.box(0,1.45,t*3.64,1.9,.68,.06,3493994,{b:.02});i.box(0,2.3,0,2.65,.2,7.6,14168623,{b:.07}),i.box(0,2.5,0,1.3,.18,4,16773848,{b:.05});for(let t of[-2.4,2.4])i.box(0,0,t,1.9,.4,1.5,2895928,{b:.05});i.cyl(0,.75,3.72,.2,.2,.06,16774336,{s:12,rx:Math.PI/2,em:1.5})}},post:{need:5,r:.65,coin:4,h:1.2,f:i=>{i.box(0,0,0,.6,.95,.5,16762158,{b:.06,ao:.2}),i.cyl(0,.95,0,.3,.3,.5,16762158,{s:14,rx:0}),i.box(0,.72,.26,.38,.06,.03,3815994,{b:.005})}},vend:{need:9,r:.85,coin:8,h:1.9,f:(i,t,e)=>{i.box(0,0,0,1.1,1.95,.8,e.pick([16732043,2607328,16777215]),{b:.06}),i.box(-.12,.75,.4,.72,1.02,.04,1843256,{b:.02});for(let n=0;n<9;n++)i.cyl(-.36+n%3*.24,.82+(n/3|0)*.31,.44,.07,.07,.2,[16734810,5963712,16767050][n%3],{s:8,em:1.7});i.box(.4,.9,.41,.18,.5,.03,16774848,{em:1.6,b:.01}),i.box(0,.2,.41,.7,.24,.03,2763322,{b:.01})}},lantern:{need:5,r:.6,coin:4,h:3,f:(i,t,e)=>{i.cyl(0,0,0,.07,.06,2.9,3811914,{s:6}),i.box(0,2.7,0,1.5,.08,.08,3811914,{b:.01});for(let n of[-1,1])i.ball(n*.58,2.25,0,.32,e.pick([16730714,16758062,16740288]),{em:1.85,sy:1.15,d:2}),i.cyl(n*.58,2.58,0,.14,.14,.08,3811914,{s:8})}},snowman:{need:7,r:.8,coin:6,h:1.9,f:i=>{i.ball(0,.5,0,.62,Ke,{ao:.2,d:2}),i.ball(0,1.2,0,.43,Ke),i.ball(0,1.7,0,.3,Ke),i.cyl(0,1.9,0,.26,.24,.34,2829110,{s:12}),i.cyl(0,1.88,0,.4,.4,.05,2829110,{s:14}),i.cyl(0,1.7,.3,.06,.01,.32,16747054,{s:8,rx:Math.PI/2});for(let t of[-1,1])i.ball(t*.11,1.8,.27,.04,2236962,{d:1});i.cyl(0,1.43,0,.34,.36,.13,14039610,{s:14})}},popcorn:{need:7,r:.9,coin:6,h:2,f:i=>{for(let t=0;t<8;t++)i.box(-.49+t*.14,.3,0,.14,.75,.8,t&1?Ke:15216703,{b:.005});i.box(0,1.05,0,1.05,.7,.75,16771496,{em:1.2,b:.03});for(let t=0;t<12;t++)i.ball((t%4-1.5)*.24,1.78+t*7%3*.05,((t/4|0)-1)*.22,.15,16773824,{d:1});for(let t of[-1,1])i.cyl(t*.45,.18,.42,.2,.2,.06,3356996,{s:12,rx:Math.PI/2})}},balloons:{need:3,r:.6,coin:5,h:3,f:i=>{i.cyl(0,0,0,.2,.16,.3,9063128,{s:10}),[[0,2.6,0],[.42,2.2,.1],[-.42,2.3,0],[.15,2.15,-.4],[-.2,2.9,.1],[.35,2.8,-.1]].forEach((t,e)=>{i.ball(t[0],t[1],t[2],.32,[16728152,3123455,16762158,6280810,16743120,10116351][e],{sy:1.15,em:.3})}),i.cyl(0,.3,0,.02,.02,1.7,Ke,{s:4})}},cone:{need:1,r:.5,coin:1,h:.7,f:i=>{i.box(0,0,0,.55,.07,.55,16738847,{b:.02}),i.cyl(0,.07,0,.2,.13,.25,16738847,{s:10}),i.cyl(0,.32,0,.13,.09,.14,Ke,{s:10}),i.cyl(0,.46,0,.09,.04,.2,16738847,{s:10})}},news:{need:3,r:.6,coin:3,h:1.1,f:(i,t,e)=>{i.box(0,.12,0,.55,.95,.5,e.pick([3113176,15222847,3123320]),{b:.05}),i.box(0,.5,.25,.4,.45,.03,15921906,{b:.01});for(let n of[-1,1])i.box(n*.2,0,0,.06,.14,.4,4475477,{b:.01})}},melon:{need:4,r:1,coin:5,h:.9,f:i=>{for(let t=0;t<9;t++)i.ball((t%3-1)*.44,.24,((t/3|0)-1)*.44,.26,t&1?4168266:5748826,{d:1,ao:.2});for(let t=0;t<4;t++)i.ball((t%2-.5)*.46,.6,((t/2|0)-.5)*.46,.26,4892754,{d:1});i.ball(0,.95,0,.26,5748826,{d:1})}},gnome:{need:2,r:.5,coin:3,h:1,f:i=>{i.cyl(0,0,0,.26,.2,.45,4159704,{s:10}),i.ball(0,.58,0,.2,16765096,{d:1}),i.ball(0,.48,.1,.19,Ke,{d:1}),i.cyl(0,.68,0,.22,.01,.5,15216703,{s:10})}},sign:{need:3,r:.6,coin:2,h:1.1,f:(i,t,e)=>{i.push(0,0,.14,0,1,-.22),i.box(0,0,0,.72,1.05,.05,9067066,{b:.02}),i.box(0,.14,.03,.58,.78,.03,2898490,{b:.01}),i.box(0,.6,.05,.4,.06,.01,Ke,{b:0}),i.box(0,.42,.05,.3,.06,.01,16767050,{b:0}),i.pop(),i.push(0,0,-.14,0,1,.22),i.box(0,0,0,.72,1.05,.05,9067066,{b:.02}),i.pop()}}},Th,fd;function J2(){if(!Th){let i=Math.PI/8,t=1.15,e=new Ae,n=Math.sin(i)*t,s=Math.cos(i)*t,r=[0,.42,0,-n,0,s,n,0,s,0,.4,0,n,-.02,s,-n,-.02,s];e.setAttribute("position",new ae(r,3)),e.computeVertexNormals(),Th=e}return Th}function Q2(){return fd||(fd=new Si(.12,.045,6,10))}var Il=700,Pl=class{constructor(t){let e=new Ki,n=new Rn(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position),e.setAttribute("uv",n.attributes.uv),this.a=new un(new Float32Array(Il*4),4),this.b=new un(new Float32Array(Il*4),4),this.c=new un(new Float32Array(Il*2),2);for(let r of[this.a,this.b,this.c])r.setUsage(Xs);e.setAttribute("aP",this.a),e.setAttribute("aC",this.b),e.setAttribute("aK",this.c);let s=new nn({transparent:!0,depthWrite:!1,uniforms:{uMap:{value:j2()}},vertexShader:"attribute vec4 aP;attribute vec4 aC;attribute vec2 aK;varying vec2 vU;varying vec4 vC;void main(){vC=aC;float k=aK.x;vU=(uv+vec2(mod(k,4.),1.-floor(k/4.)))/vec2(4.,2.);vec4 m=modelViewMatrix*vec4(aP.xyz,1.);float c=cos(aK.y),s=sin(aK.y);m.xy+=mat2(c,s,-s,c)*position.xy*aP.w;m.z+=.4;gl_Position=projectionMatrix*m;}",fragmentShader:`uniform sampler2D uMap;varying vec2 vU;varying vec4 vC;void main(){vec4 t=texture2D(uMap,vU);if(t.a*vC.a<.01)discard;gl_FragColor=vec4(vC.rgb*t.rgb,t.a*vC.a);
#include <colorspace_fragment>
}`});this.mesh=new Se(e,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh),this.g=e,this.l=[],this.col=new Gt}clear(){this.l.length=0}p(t,e,n,s,r={}){this.l.length>=Il&&this.l.shift(),this.col.set(r.c??16777215),this.l.push({k:t,x:e,y:n,z:s,vx:r.vx||0,vy:r.vy||0,vz:r.vz||0,g:r.g||0,dr:r.dr??1.5,s:r.s||.6,s2:r.s2??r.s??.6,t:0,T:r.T||.7,r:r.r??Math.random()*6.28,vr:r.vr||0,R:this.col.r,G:this.col.g,B:this.col.b,a:r.a??1,floor:r.floor})}dust(t,e,n,s=6,r=1,a=16777215,o=2){for(let l=0;l<s;l++){let c=Math.random()*6.28,h=o*(.4+Math.random());this.p(0,t+Math.cos(c)*.3*r,e+.2,n+Math.sin(c)*.3*r,{vx:Math.cos(c)*h,vz:Math.sin(c)*h,vy:.6+Math.random()*1.4,s:.5*r,s2:1.5*r,T:.5+Math.random()*.5,c:a,a:.75,dr:3,vr:(Math.random()-.5)*2})}}burst(t,e,n,s,r,a={}){for(let o=0;o<r;o++){let l=Math.random()*6.28,c=(a.sp||5)*(.4+Math.random()*.8),h=a.cs;this.p(t,e,n,s,{...a,c:h?h[o%h.length]:a.c,vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:(a.up||6)*(.5+Math.random()*.7),g:a.g??14,s:(a.s||.45)*(.7+Math.random()*.6),T:(a.T||1)*(.7+Math.random()*.6),vr:(Math.random()-.5)*12,dr:.6})}}update(t){let e=this.a.array,n=this.b.array,s=this.c.array,r=0,a=this.l,o=0;for(let l=0;l<a.length;l++){let c=a[l];if(c.t+=t,c.t>=c.T)continue;let h=Math.exp(-c.dr*t);c.vx*=h,c.vz*=h,c.vy=c.vy*(c.g?1:h)-c.g*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.r+=c.vr*t,c.floor!==void 0&&c.y<c.floor&&(c.y=c.floor,c.vy*=-.4,c.vx*=.6,c.vz*=.6);let f=c.t/c.T,u=r*4;e[u]=c.x,e[u+1]=c.y,e[u+2]=c.z,e[u+3]=c.s+(c.s2-c.s)*(1-(1-f)*(1-f)),n[u]=c.R,n[u+1]=c.G,n[u+2]=c.B,n[u+3]=c.a*(c.k===0||c.k===5?1-f:f>.75?(1-f)*4:1),s[r*2]=c.k,s[r*2+1]=c.r,r++,a[o++]=c}a.length=o,this.g.instanceCount=r,this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}};function j2(){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=(a,o)=>{e.save(),e.translate(a%4*128+128/2,(a>>2)*128+128/2),o(),e.restore()};n(0,()=>{let a=e.createRadialGradient(0,-6,8,0,0,58);a.addColorStop(0,"#fff"),a.addColorStop(.7,"rgba(255,255,255,.95)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a;for(let[o,l,c]of[[0,0,40],[-22,10,26],[22,10,26],[0,-18,28]]){let h=e.createRadialGradient(o,l,c*.5,o,l,c);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.beginPath(),e.arc(o,l,c,0,7),e.fill()}});let s=(a,o,l)=>{e.beginPath();for(let c=0;c<a*2;c++){let h=c*Math.PI/a-1.57,f=c&1?l:o;e.lineTo(Math.cos(h)*f,Math.sin(h)*f)}e.closePath()};n(1,()=>{e.fillStyle="#fff",e.lineJoin="round",s(5,46,22),e.fill(),e.lineWidth=8,e.strokeStyle="#fff",e.stroke()}),n(2,()=>{e.fillStyle="#fff",e.beginPath(),e.moveTo(0,42),e.bezierCurveTo(-70,-8,-34,-54,0,-20),e.bezierCurveTo(34,-54,70,-8,0,42),e.fill(),e.fillStyle="rgba(255,255,255,.5)"}),n(3,()=>{let a=e.createRadialGradient(0,0,0,0,0,56);a.addColorStop(0,"#fff"),a.addColorStop(.25,"rgba(255,255,255,.8)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.beginPath(),e.arc(0,0,58,0,7),e.fill()}),n(4,()=>{e.fillStyle="#fff",e.beginPath(),e.roundRect(-30,-18,60,36,6),e.fill()}),n(5,()=>{e.strokeStyle="#fff",e.lineWidth=9,e.beginPath(),e.arc(0,0,50,0,7),e.stroke()}),n(6,()=>{e.fillStyle="#fff",e.beginPath(),e.ellipse(8,0,34,20,0,0,7),e.fill(),e.beginPath(),e.moveTo(-20,0),e.lineTo(-48,-20),e.lineTo(-48,20),e.fill(),e.fillStyle="#24303a",e.beginPath(),e.arc(24,-5,5,0,7),e.fill()}),n(7,()=>{e.fillStyle="#fff",e.beginPath(),e.ellipse(-14,28,16,12,-.3,0,7),e.fill(),e.fillRect(-2,-38,7,66),e.beginPath(),e.moveTo(5,-38),e.quadraticCurveTo(38,-24,24,6),e.quadraticCurveTo(24,-14,5,-16),e.fill()});let r=new Hn(t);return r.colorSpace=Le,r}var sa=Math.PI,Pi=V,Ll=new Pi,Rh=new Pi,dd=new le,Yy=new He,Nl=new He,pd=new rn,$y=new Pi(1,1,1),Ch=new Gt,Dl=(i,t,e)=>i<t?t:i>e?e:i,Ih=(i,t,e)=>i+(t-i)*e,Ul=class{constructor(t,e){this.opt=e,this.low=e.low;let n=this.r=new vl({canvas:t,antialias:!e.low||devicePixelRatio<2,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=Ji,n.toneMapping=Hr,n.toneMappingExposure=1.12,this.scene=new Gi,this.cam=new Be(38,1,.5,400),this.U={time:{value:0},night:{value:0},rim:{value:new Gt}},this.hemi=new $i(16777215,16777215,1),this.sun=new Zi(16777215,2),this.sun.castShadow=!0;let s=this.sun.shadow;s.mapSize.set(e.low?1024:2048,e.low?1024:2048),s.camera.near=5,s.camera.far=120,s.bias=-6e-4,s.normalBias=.05,s.radius=2.5,this.scene.add(this.hemi,this.sun,this.sun.target),this.mat=bh(this.U),this.matD=bh(this.U),this.W=new Rl,this.herd=new Al(this.scene,this.U,e.low?260:520,e.low),this.fx=new Pl(this.scene),this.herd.W=this.W,this.W.splash=(r,a)=>{this.fx.burst(0,r,-.8,a,5,{c:15400191,sp:2.5,up:6,s:.35,T:.6}),this.snd("splash",.5)},this.D={x:0,y:0,z:-9,nx:0,nz:0,wall:!1,gy:0,vx:0},this.hit={},this.ndc={x:0,y:.1},this.locked=null,this.S={time:0,speed:9.6,climb:1,grip:1,ring:2},this.sky(),this.laser(),this.water(),this.weather(),this.world=new An,this.scene.add(this.world),this.shake=0,this.slow=1,this.state="idle",this.time=0,this.camP=new Pi(0,24,10),this.focus=new Pi(0,0,-10),this.dist=26,this.ev={},this.floodT=0,this.ray=new kr,this.resize()}on(t,e){this.ev[t]=e}emit(t,...e){this.ev[t]&&this.ev[t](...e)}snd(t,e,n){this.emit("snd",t,e,n)}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,this.low?1.25:2)*(this.q||1);this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.port=t<e,this.cam.fov=this.port?52:38,this.cam.updateProjectionMatrix()}sky(){let t=this.skyC=document.createElement("canvas");t.width=4,t.height=256,this.skyT=new Hn(t),this.skyT.colorSpace=Le,this.scene.background=this.skyT}laser(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.12,"rgba(255,200,205,1)"),n.addColorStop(.2,"rgba(255,40,60,.95)"),n.addColorStop(.42,"rgba(255,20,50,.32)"),n.addColorStop(1,"rgba(255,0,40,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=new Hn(t);s.colorSpace=Le,this.dot=new vr(new Ns({map:s,blending:Gs,depthWrite:!1,transparent:!0,depthTest:!1,fog:!1,toneMapped:!1})),this.dot.renderOrder=20,this.scene.add(this.dot),this.core=new Se(new Os(.2,14,10),new Wi({color:16719928,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0})),this.core.renderOrder=21,this.scene.add(this.core),this.core2=new Se(new Os(.1,10,8),new Wi({color:16777215,toneMapped:!1,fog:!1,depthTest:!1,transparent:!0})),this.core2.renderOrder=22,this.scene.add(this.core2);let r=new Ae;r.setAttribute("position",new ke(new Float32Array(12),3)),r.setAttribute("uv",new ke(new Float32Array([0,0,1,0,1,1,0,1]),2)),r.setIndex([0,1,2,0,2,3]),this.beam=new Se(r,new nn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Gs,side:yn,uniforms:{t:this.U.time},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t;void main(){float d=abs(u.x-.5)*2.;float a=pow(max(0.,1.-d),2.2)*.35+smoothstep(.22,.0,d)*.75;a*=.55+.45*u.y;a*=.9+.1*sin(t*40.+u.y*50.);gl_FragColor=vec4(1.,.1+smoothstep(.12,0.,d)*.5,.16+smoothstep(.12,0.,d)*.5,a*.8);}"})),this.beam.frustumCulled=!1,this.beam.renderOrder=19,this.scene.add(this.beam),this.pl=new zr(16722496,14,7,1.6),this.scene.add(this.pl)}water(){this.wm=new nn({uniforms:{t:this.U.time,a:{value:new Gt},b:{value:new Gt},f:{value:new Gt},sh:{value:null},rc:{value:new ye},fog:{value:new Gt},fr:{value:new ft},ngt:this.U.night,cp:{value:new Pi}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform float t,ngt;uniform vec3 a,b,f,fog,cp;uniform sampler2D sh;uniform vec4 rc;uniform vec2 fr;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      void main(){vec2 p=w.xz;vec2 u=vec2((p.x-rc.x)/rc.z,(-p.y+rc.y)/rc.w);float d=texture2D(sh,u).r*12.75;
      float wv=n(p*.35+t*.25)+n(p*.8-t*.35)*.5;vec3 c=mix(a,b,smoothstep(.0,7.,d)*.75+wv*.18);
      float r=n(p*1.3+vec2(t*.6,-t*.4))-n(p*1.5-vec2(t*.5,t*.3));c=mix(c,f,smoothstep(.45,.62,abs(r))*.0+smoothstep(.03,.0,abs(r-.02))*.2*smoothstep(.55,.85,n(p*.2+t*.08)));
      float e=d+sin(t*1.6+p.x*.7+p.y*.5)*.22+n(p*2.)*.5;c=mix(c,f,smoothstep(.95,.7,e)*.95);c=mix(c,f,smoothstep(.13,.0,abs(e-1.75-.3*sin(t*.9)))*.55);
      c+=ngt*.25*vec3(1.,.4,.8)*pow(n(vec2(p.x*1.2,p.y*.18+t*.2)),3.);
      float dist=distance(w,cp);c=mix(c,fog,smoothstep(fr.x,fr.y,dist));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),this.sea=new Se(new Rn(600,900).rotateX(-sa/2),this.wm),this.sea.position.y=-1.05,this.scene.add(this.sea)}weather(){this.wx=[]}load(t,e,n=!1){this.unload();let s=typeof t=="object"?t:ia(t);this.plan=s,this.meta=e,this.menu=n;let r=e.up;s.start+=r.cats*3;let a=this.C=cd(this.W,s,{cap:this.low?225:440}),o=this.T=a.T,l=this.skyC.getContext("2d"),c=l.createLinearGradient(0,0,0,256);c.addColorStop(0,o.sky[0]),c.addColorStop(.62,"#"+Ch.set(o.fog).getHexString()),c.addColorStop(1,o.sky[1]),l.fillStyle=c,l.fillRect(0,0,4,256),this.skyT.needsUpdate=!0,this.scene.fog=new xr(o.fog,o.fogR[0],o.fogR[1]),this.hemi.color.set(o.hemi[0]),this.hemi.groundColor.set(o.hemi[1]),this.hemi.intensity=o.hemiI,this.sun.color.set(o.sun),this.sun.intensity=o.sunI,this.U.night.value=o.night,this.U.rim.value.setRGB(...o.rim);let h=this.wm.uniforms;h.a.value.set(o.water[0]),h.b.value.set(o.water[1]),h.f.value.set(o.water[2]),h.sh.value=a.ground.shore,h.rc.value.set(...a.ground.shoreRect),h.fog.value.set(o.fog),h.fr.value.set(...o.fogR);let f=(y,S=this.mat,M=!0)=>{y.computeBoundingSphere();let A=new Se(y,S);return A.castShadow=M,A.receiveShadow=!0,this.world.add(A),A};for(let y of a.chunks)f(y);f(a.ground.quay,this.mat,!1),this.gm=new oi({map:a.ground.tex}),f(a.ground.geo,this.gm,!1),this.kinds={};let u={};for(let y of a.props)u[y.t]=(u[y.t]||0)+1;for(let y in u){let S=Ah[y],M=new mn;S.f(M,o,fi(s.seed+y.length));let A=M.build(),w=new ri(A,this.matD,u[y]);w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,this.world.add(w),this.kinds[y]={m:w,n:0}}for(let y of a.props){let S=Ah[y.t],M=this.kinds[y.t];if(y.i=M.n++,y.P=S,y.st=0,y.need=Math.max(1,Math.round(S.need*.62)),y.q=new He().setFromEuler(pd.set(0,y.ry,0)),y.s=1,y.jig=0,y.col!==void 0?M.m.setColorAt(y.i,Ch.set(y.col)):y.t==="car"&&M.m.setColorAt(y.i,Ch.set(16777215)),S.block){let[A,w,g]=S.block,b=Math.round(y.x)-A/2,O=Math.round(-y.z)-w/2;y.x=b+A/2,y.z=-(O+w/2),y.cells=[b,O,A,w],this.W.set(b,O,A,w,g)}this.setProp(y)}for(let y in this.kinds){let S=this.kinds[y].m;S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0)}for(let y of a.towers){let S=hd(o,y.H,s.seed);y.m=new An;let M=new Se(S,this.matD);M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,y.m.add(M),M.position.z=2,y.m.position.set(y.x,0,y.z-2),this.world.add(y.m),y.st=0,y.pr=0,y.a=0,y.va=0}{let y=this.F=a.final,S=y.m=new An,M=new Se(ud(),this.matD);M.castShadow=!0,M.frustumCulled=!1,S.add(M),y.b=M,S.position.set(y.x,y.y+1.9,y.z),this.world.add(S),y.pr=0,y.st=0;let A=new mn;for(let[w,g]of[[-3.6,-1.8],[3.6,-1.8],[0,3.2]]){let b=y.y+1.4,O=Math.hypot(w,b,g);A.push(w*.6,b*.5,g*.6),A.m.multiply(new le().makeRotationFromQuaternion(new He().setFromUnitVectors(new Pi(0,1,0),new Pi(-w*.8,b,-g*.8).normalize()))),A.cyl(0,-O*.5,0,.05,.05,O*.99,16773848,{s:5}),A.pop(),A.cyl(w,0,g,.22,.18,.35,o.awn[1],{s:10})}y.rope=new Se(A.build(),this.matD),y.rope.position.set(y.x,0,y.z),this.world.add(y.rope)}this.buildActors(o,s);let d=this.herd;d.clear();let x=e.breeds&&e.breeds.length?e.breeds:[0,1,2,3];this.own=x;let v=[0,0,1,2,2,3,4,5,6,0,1],p=()=>Math.random()<.3?x[Math.random()*x.length|0]:v[Math.random()*v.length|0];this.pickBreed=p;for(let y=0;y<s.start;y++){let S=y*2.4,M=.55*Math.sqrt(y);d.add(Math.cos(S)*M,0,a.startZ+Math.sin(S)*M,Pt.RUN,y===0&&e.lead!==void 0?e.lead:p())}this.leadI=0,d.scale[0]=1.3,this.nStray=0;for(let y of a.strays)d.add(y.x,y.y,y.z,Pt.SLEEP,p(),y.g)>=0&&this.nStray++;this.total=s.start+this.nStray+a.boxes.reduce((y,S)=>y+S.n,0),this.best=0,this.coins=0,this.knocked=0,this.propN=a.props.length,this.comboN=0,this.comboT=0,this.maxH=0,this.zoom=0,this.zoomC=0,this.goldGot=null,this.maxCats=s.start;let m={start:8,street:21,market:23,wall:25,river:28,hop:29,guard:25,final:30};this.batMax=s.secs.reduce((y,S)=>y+m[S],0)*(s.n<4?1:.7)+r.bat*6,this.bat=this.batMax,this.S.speed=9.6*(1+r.speed*.05),this.S.climb=1+r.climb*.08,this.S.grip=1+r.grip*.035,this.S.time=0,Object.assign(this.D,{x:0,y:0,z:a.startZ-3,wall:!1,nx:0,nz:0,gy:0}),this.locked=n?null:{x:0,y:0,z:a.startZ-2.5},this.moved=!1,this.herd.cx=0,this.herd.cz=a.startZ,this.focus.set(0,0,a.startZ-3),this.dist=n?17:22,this.W._C=null,this.W.climb=null,this.W.lastKey=-1,this.floodT=0,this.state="play",this.endT=0,this.fx.clear(),this.emit("labels",a.labels)}unload(){for(let t of[...this.world.children])this.world.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()});this.gm&&(this.gm.map.dispose(),this.gm.dispose())}buildActors(t,e){let n=this.C,s=h=>{let f=new mn;h(f);let u=new Se(f.build(),this.matD);return u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,u};this.dogG=s(h=>{h.ball(0,1,-.1,.85,13206079,{sx:.95,sy:.85,sz:1.2,d:3,ao:.2}),h.ball(0,.85,.55,.7,16774112,{sx:.95,sy:.9,sz:.7,d:2}),h.ball(0,1.75,.95,.78,13206079,{sx:1.08,sy:.92,sz:.9,d:3}),h.ball(0,1.5,1.5,.46,16774112,{sx:1.25,sy:.85,sz:.7,d:2}),h.ball(0,1.72,1.82,.16,2759708,{sx:1.3,d:1});for(let d of[-1,1]){h.ball(d*.34,1.98,1.52,.13,1840148,{d:1}),h.ball(d*.36,2.03,1.62,.045,16777215,{d:1,em:1.4}),h.box(d*.33,2.16,1.5,.32,.08,.12,8014370,{b:.02,rz:d*-.4}),h.ball(d*.8,1.95,.85,.32,9065510,{sx:.5,sy:1.1,d:1});for(let x of[-.75,.65])h.cyl(d*.5,0,x,.26,.28,.75,13206079,{s:10}),h.ball(d*.5,.14,x+.12,.28,16774112,{sy:.55,d:1});h.box(d*.2,1.22,1.76,.1,.17,.08,16777215,{b:.02})}h.cyl(0,1.25,.62,.72,.72,.2,15216703,{s:18,rx:.35});for(let d=0;d<10;d++){let x=d/10*6.28;h.cyl(Math.cos(x)*.74,1.35+Math.sin(x)*.25,.62+Math.sin(x)*.7,.06,0,.18,15265011,{s:5})}h.cyl(0,1.5,-1.1,.12,.06,.6,13206079,{s:7,rx:-.9})}).geometry;for(let h of n.dogs)h.m=new Se(this.dogG,this.matD),h.m.castShadow=!0,h.m.frustumCulled=!1,h.m.position.set(h.x,0,h.z),h.x0=h.x,h.z0=h.z,h.st=0,h.t=Math.random()*2,h.ry=0,h.m.scale.setScalar(1.25),this.world.add(h.m),n.labels.push(h.lab={x:h.x,y:4.2,z:h.z,need:h.need,dog:1});let r=[16765096,14260844,10117696,16106650],a=[15887707,5223359,16233784,9071320,6270570,16743088,16777215],o=[3810848,8014374,14725216,2236968,12076586];for(let[h,f]of n.humans.entries())f.m=s(u=>{let d=r[h%4],x=a[(h*3+e.n)%7],v=[4149114,5917247,3095114][h%3],p=o[h%5];for(let m of[-1,1])u.cyl(m*.15,0,0,.13,.14,.6,v,{s:8});u.cyl(0,.55,0,.34,.24,.75,x,{s:12}),u.ball(0,1.28,0,.26,x,{sy:.6,d:1}),u.ball(0,1.68,0,.34,d,{d:2}),u.ball(0,1.8,-.06,.36,p,{sy:.8,d:2}),u.ball(0,1.7,.33,.05,d,{d:1});for(let m of[-1,1])u.ball(m*.12,1.72,.31,.045,2365978,{d:1}),u.cyl(m*.36,.95,0,.08,.07,.62,x,{s:7,rz:m*(h%2?2.4:.35)});h%3===0&&(u.cyl(0,1.95,0,.42,.42,.05,16769162,{s:14}),u.cyl(0,1.98,0,.25,.22,.2,16769162,{s:12}))}),f.m.position.set(f.x,0,f.z),f.m.scale.setScalar(1.12),f.x0=f.x,f.z0=f.z,f.st=0,f.t=Math.random()*6,f.a=Math.random()*6.28,f.y=0,f.vy=0,this.world.add(f.m);let l=new mn;{l.box(0,0,0,1.9,1.35,1.5,14262367,{b:.04,ao:.25}),l.box(0,.55,.76,1.9,.22,.02,16114616,{b:0});for(let u of[-1,1])l.box(u*1.15,1.28,0,.75,.05,1.5,12617796,{b:.01,rz:u*-.55}),l.box(0,1.3,u*.95,1.9,.05,.6,12617796,{b:.01,rx:u*.6});l.ball(-.4,.28,.77,.12,6964260,{sz:.1,d:1});for(let u of[-.14,-.05,.05,.14])l.ball(-.4+u,.45-Math.abs(u)*.4,.77,.05,6964260,{sz:.2,d:1});l.ball(.45,.32,.77,.2,6964260,{sz:.06,d:2})}let c=l.build();for(let h of n.boxes)h.m=new Se(c,this.matD),h.m.castShadow=h.m.receiveShadow=!0,h.m.position.set(h.x,0,h.z),h.m.scale.setScalar(1.25),h.st=0,h.t=Math.random()*2,this.world.add(h.m),n.labels.push(h.lab={x:h.x,y:3,z:h.z,box:h.n});for(let h of n.pickups)h.m=s(f=>{f.cyl(0,.2,0,.42,.42,1.1,3523690,{s:16,em:.4}),f.cyl(0,1.3,0,.2,.2,.2,15265011,{s:12}),f.cyl(0,.12,0,.45,.45,.18,2306106,{s:16}),f.box(0,.55,.42,.12,.5,.06,16777215,{em:1.5,b:.01}),f.box(0,.74,.42,.4,.12,.06,16777215,{em:1.5,b:.01})}),h.m.position.set(h.x,h.y+.5,h.z),this.world.add(h.m);for(let h of n.pads)h.m=s(f=>{for(let u=0;u<6;u++)f.ball(-1.5+u*.6,.42,0,.46,u&1?4168266:5748826,{d:2,sx:1.1});for(let u=0;u<9;u++)f.ball(-1.5+u*1.7%3.1,.8,(u%3-1)*.22,.06,12906656,{d:0});f.cyl(1.9,.42,0,.12,.08,.5,9071162,{s:6,rz:-1.3})}),h.m.position.set(h.x,0,h.z),this.world.add(h.m),h.t=0;if(n.gold){let h=n.gold;h.m=s(f=>{f.box(0,0,0,1.5,1,1.3,16763190,{b:.08,em:.35}),f.box(0,1,0,1.62,.28,1.42,16768634,{b:.06,em:.35}),f.box(0,.02,0,.28,1.28,1.36,16732031,{b:.02}),f.box(0,.02,0,1.56,1.28,.28,16732031,{b:.02});for(let u of[-1,1])f.ball(u*.3,1.46,0,.28,16732031,{sy:.65,d:2})}),h.m.position.set(h.x,h.y,h.z),this.world.add(h.m)}for(let h of n.boats){let f=s(u=>{let d=t.awn[(h.x|0)&1];u.geo(nx(),0,0,0,d,0,.2),u.box(0,.95,0,1.7,.1,4.6,13208146,{b:.02}),u.box(0,1,-.7,1.3,1.1,1.5,16777215,{b:.06}),u.box(0,2.05,-.7,1.6,.12,1.9,d,{b:.04}),u.box(0,1.45,.07,.9,.45,.04,t.glass,{em:1,b:0}),u.cyl(0,1,1.2,.05,.04,2.2,9067066,{s:5})});f.position.set(h.x,-1.4,h.z),f.rotation.y=h.ry,h.m=f,this.world.add(f)}}setProp(t){dd.compose(Ll.set(t.x,t.y,t.z),t.q,Rh.setScalar(t.s)),this.kinds[t.t].m.setMatrixAt(t.i,dd)}aim(){let t=this.D;if(this.auto)return this.auto(t),this.after();if(this.locked)return t.x=this.locked.x,t.z=this.locked.z,t.y=this.locked.y,t.wall=!!this.locked.wall,t.nx=this.locked.nx||0,t.nz=this.locked.nz||0,this.after();this.ray.setFromCamera(this.ndc,this.cam);let e=this.ray.ray.origin,n=this.ray.ray.direction,s=this.F,r=null;if(s&&s.st===0){let c=Ll.set(s.x,s.y+1.6,s.z).sub(e).dot(n),h=Rh.copy(e).addScaledVector(n,c);Math.hypot(h.x-s.x,(h.y-(s.y+1.4))*.9,h.z-s.z)<2.9&&c<90&&(r={x:s.x,y:s.y,z:s.z,wall:!1,nx:0,nz:0,fish:!0})}if(!r){if(r=this.W.ray(e,n,this.hit),!r)return this.after();r.fish=!1,r.wall&&r.y>r.top-1.1&&(r.x=r.wx,r.z=r.wz,r.y=r.top,r.wall=!1,r.nx=r.nz=0)}let a=1-Math.exp(-this.dt*26),l=Math.hypot(r.x-t.x,r.y-t.y,r.z-t.z)>9?.55:a;if(t.x+=(r.x-t.x)*l,t.z+=(r.z-t.z)*l,t.y+=(r.y-t.y)*l,t.wall=r.wall,t.nx=r.nx,t.nz=r.nz,t.fish=r.fish,!r.fish&&!r.wall){let c=this.W.hRaw(t.x,t.z);t.y=c>-5?c:-.5}r.wall&&(r.nx&&(t.x=r.x),r.nz&&(t.z=r.z)),this.after()}after(){let t=this.D,e=this.W.hRaw(t.x+t.nx*.5,t.z+t.nz*.5);t.gy=e>-5?e:-.5}touch(t,e){this.locked=null,this.ndc.x=t,this.ndc.y=e,this.moved=!0}release(){let t=this.D;this.locked={x:t.x,y:t.y,z:t.z,wall:t.wall,nx:t.nx,nz:t.nz}}zoomies(){if(this.zoomC<1||this.zoom>0||this.state!=="play")return!1;this.zoomC=0,this.zoom=5+this.meta.up.zoom*.8,this.snd("zoom",1),this.emit("toast","zoom");for(let t=0;t<this.herd.n;t++)this.herd.st[t]===Pt.RUN&&(this.herd.shock[t]=2,Math.random()<.5&&(this.herd.vy[t]+=4));return!0}frame(t){t=Math.max(1e-4,Math.min(t,.05)),this.time+=t,this.U.time.value=this.time;let e=t;if(this.slowT>0&&(this.slowT-=e,t*=.35),this.dt=t,this.state==="play"||this.state==="end"){let n=t>.026?2:1;for(let s=0;s<n;s++)this.step(t/n)}this.view(e),this.herd.lookX=this.cam.position.x,this.herd.lookZ=this.cam.position.z,this.state!=="pause"&&this.herd.draw(t,this.time),this.fx.update(this.state==="pause"?0:t),this.r.render(this.scene,this.cam)}step(t){let e=this.herd,n=this.W,s=this.D,r=this.S;r.time+=t,this.state==="play"&&!this.menu?this.aim():this.menu&&this.menuAim(),r.ring=Math.min(5.5,.45*Math.sqrt(e.active)*.86+.4);let a=this.zoom>0;if(a&&(this.zoom-=t,Math.random()<.5)){let c=Math.random()*e.n|0;e.st[c]===Pt.RUN&&this.fx.p(1,e.x[c],e.y[c]+.6,e.z[c],{c:[16769354,16743120,8060906][c%3],s:.4,s2:.1,T:.5,vy:2})}let o=r.speed,l=r.climb;if(a&&(r.speed*=1.45,r.climb*=1.5,r.grip*=1.12),this.floodT-=t,this.floodT<=0){this.floodT=.13;let c=[],h=Math.max(1,Math.floor(e.n/26));for(let f=Math.random()*h|0;f<e.n;f+=h)e.st[f]===Pt.RUN&&!e.climbing[f]&&Math.abs(e.z[f]-e.cz)<18&&c.push([e.x[f],e.z[f]]);if(e.pile.on)for(let f=0;f<Math.min(8,e.pile.raw/8|0);f++)c.push([e.pile.x,e.pile.z]);n.flood(s,e.cx,e.cz,c)}e.step(t,n,s,r),a&&(r.speed=o,r.climb=l,r.grip/=1.12),this.things(t)}menuAim(){let t=this.time,e=this.D,n=this.C,s=t*.5;e.x=Math.sin(s)*4.5,e.z=n.startZ-1.5+Math.sin(s*2)*2.2,e.y=0,e.wall=!1,e.nx=e.nz=0,t%16>9&&(e.x=0,e.z=n.startZ-1,e.y=4.2),this.after()}cry(t,e,n,s,r){this.emit("pop",t,e,n,s,r)}gain(t,e,n,s){this.comboT=1.9,this.comboN++;let r=1+Math.min(9,Math.floor(this.comboN/6)),a=t*r;this.coins+=a,this.zoomC=Math.min(1,this.zoomC+t*.006),this.cry(e,n,s,"+"+a,r>1?1:0),this.comboN%6===0&&r>1&&this.emit("combo",r)}things(t){let e=this.herd,n=this.C,s=this.fx,r=this.W,a=this.D,o=e.cz;if(this.lostT=(this.lostT||0)-t,this.lostT<=0){this.lostT=1;for(let l=0;l<e.n;l++){if(e.st[l]!==Pt.RUN&&e.st[l]!==Pt.AIR)continue;if(Math.hypot(e.x[l]-e.cx,e.z[l]-e.cz)>17&&Math.hypot(e.x[l]-a.x,e.z[l]-a.z)>9&&Math.hypot(e.vx[l],e.vz[l])<2||e.y[l]<-3){if(e.lost[l]++,e.lost[l]>2||e.y[l]<-3){e.lost[l]=0;let h=-1;for(let f=0;f<40&&h<0;f++){let u=Math.random()*e.n|0;e.st[u]===Pt.RUN&&Math.abs(e.z[u]-e.cz)<8&&(h=u)}h>=0&&(e.x[l]=e.x[h],e.y[l]=e.y[h]+.6,e.z[l]=e.z[h],e.vx[l]=e.vz[l]=0)}}else e.lost[l]=0}}for(let l=0;l<e.n;l++){if(e.st[l]!==Pt.SLEEP||Math.abs(e.z[l]-o)>45)continue;let c=!1,h=1.5+this.meta.up.magnet*.3;e.near(e.x[l],e.z[l],h,f=>{e.st[f]!==Pt.SLEEP&&e.st[f]!==Pt.BOX&&Math.abs(e.y[f]-e.y[l])<1.4&&(c=!0)}),!c&&Math.hypot(a.x-e.x[l],a.z-e.z[l])<.8&&Math.abs(a.y-e.y[l])<1&&this.moved&&Math.hypot(e.cx-e.x[l],e.cz-e.z[l])<14&&(c=!0),c?(e.wake(l),s.p(2,e.x[l],e.y[l]+1.1,e.z[l],{c:16735631,s:.5,s2:.7,vy:2.2,T:.8,r:0}),this.joinN=(this.joinN||0)+1,this.joinT=.35,this.snd("meow",.5),this.zoomC=Math.min(1,this.zoomC+.004)):Math.random()<t*.22&&!(l%3)&&s.p(7,e.x[l],e.y[l]+1,e.z[l],{c:16777215,s:.25,s2:.5,vy:.9,vx:.3,T:1.4,r:0,a:.8})}this.joinT>0&&(this.joinT-=t,this.joinT<=0&&(this.emit("join",this.joinN),this.joinN=0)),this.maxCats=Math.max(this.maxCats,e.active),e.pile.on&&e.pile.raw>6&&e.topY-e.pile.y0>this.maxH&&e.topI>=0&&(this.maxH=e.topY-e.pile.y0),this.comboT>0&&(this.comboT-=t,this.comboT<=0&&(this.comboN=0));for(let l of n.props)if(l.st!==3){if(l.st===0){if(Math.abs(l.z-o)>34)continue;let c=0,h=l.P.r+.35,f=0,u=0;e.near(l.x,l.z,h,d=>{let x=e.st[d];x!==Pt.SLEEP&&x!==Pt.BOX&&Math.abs(e.y[d]-l.y)<Math.max(1.3,l.P.h)&&(c++,f+=e.vx[d],u+=e.vz[d])}),c>0&&l.jig<=0&&c>=l.need*.4&&(l.jig=.4),l.jig>0&&(l.jig-=t,Nl.setFromEuler(pd.set(Math.sin(l.jig*40)*.08*l.jig,l.ry,Math.cos(l.jig*37)*.1*l.jig)),l.q.copy(Nl),this.setProp(l),this.kinds[l.t].m.instanceMatrix.needsUpdate=!0),c>=l.need&&this.knock(l,f/c,u/c)}else if(l.st===1){l.t0+=t,l.vy-=22*t,l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t;let c=r.hRaw(l.x,l.z),h=Math.min(.6,l.P.h*.3),f=(c>-5?c:-9)+0;l.y<f+h*.6&&c>-5&&(l.vy<-2.5&&(s.dust(l.x,f,l.z,l.P.need>8?8:3,l.P.need>8?1.4:.7),this.snd(l.P.need>8?"crash":"thud",l.P.need>8?.9:.4)),l.y=f+h*.6,l.vy*=-.32,l.vx*=.6,l.vz*=.6,l.w*=.5,l.t==="pot"&&l.t0>.1&&(l.t0=9,s.burst(4,l.x,f+.3,l.z,8,{cs:[14250058,11883834,tx(this)],sp:3,up:4,s:.3,T:.7,floor:f+.1}),this.snd("smash",.5))),l.y<-1.4&&c<=-5&&!l.wet&&(l.wet=1,r.splash(l.x,l.z),l.t0=9),Nl.setFromAxisAngle(Ll.set(l.ax,0,l.az),l.w*t),l.q.premultiply(Nl),l.t0>1.7&&(l.s=Math.max(0,l.s-t*3.5)),l.s<=0&&(l.st=3,s.dust(l.x,l.y,l.z,3,.6)),this.setProp(l),this.kinds[l.t].m.instanceMatrix.needsUpdate=!0}}for(let l of n.boxes){if(l.st)continue;l.t+=t;let c=Math.max(0,Math.sin(l.t*7))*(Math.sin(l.t*1.1)>.2?1:0);l.m.position.y=c*.35,l.m.rotation.z=Math.sin(l.t*14)*.05*c;let h=0;if(e.near(l.x,l.z,1.9,f=>{e.st[f]===Pt.RUN&&h++}),h>=3){l.st=1,l.m.visible=!1,l.lab.off=1,s.burst(4,l.x,1,l.z,22,{cs:[14262367,12617796,16114616],sp:6,up:9,s:.6,T:1.2,floor:.1}),s.burst(1,l.x,1.4,l.z,10,{c:16769354,sp:5,up:8,s:.5}),this.snd("box",1),this.shake=Math.max(this.shake,.25);for(let f=0;f<l.n;f++){let u=f*2.4,d=e.add(l.x+Math.cos(u)*.6,.8+f*.04,l.z+Math.sin(u)*.6,Pt.AIR,this.pickBreed());if(d<0)break;e.active++,e.vx[d]=Math.cos(u)*4,e.vz[d]=Math.sin(u)*4,e.vy[d]=8+Math.random()*6,e.shock[d]=2}this.emit("join",l.n),this.gain(5,l.x,2.5,l.z),this.snd("meow",1)}}for(let l of n.pickups){if(l.got)continue;l.m.rotation.y+=t*2,l.m.position.y=l.y+.5+Math.sin(this.time*3)*.15;let c=0;e.near(l.x,l.z,1.4,h=>{e.st[h]!==Pt.SLEEP&&Math.abs(e.y[h]-l.y)<1.2&&c++}),c&&(l.got=1,l.m.visible=!1,this.bat=Math.min(this.batMax+20,this.bat+15),s.burst(1,l.x,l.y+1,l.z,14,{c:7012256,sp:4,up:7}),this.cry(l.x,l.y+2,l.z,"+15s",2),this.snd("power",1))}if(n.gold&&!n.gold.got){let l=n.gold;l.m.rotation.y=Math.sin(this.time*2)*.25,l.m.position.y=l.y+Math.abs(Math.sin(this.time*3))*.2,Math.random()<t*5&&s.p(1,l.x+(Math.random()-.5)*1.6,l.y+1+Math.random(),l.z,{c:16771226,s:.3,s2:0,T:.7,vy:1});let c=0;e.near(l.x,l.z,1.7,h=>{e.st[h]!==Pt.SLEEP&&Math.abs(e.y[h]-l.y)<1.2&&c++}),c&&(l.got=1,l.m.visible=!1,s.burst(1,l.x,l.y+1,l.z,26,{cs:[16769354,16732031,16777215],sp:6,up:10,s:.6,T:1.4}),this.snd("gold",1),this.goldGot=!0,this.emit("gold",l))}for(let l of n.pads)l.t-=t,e.near(l.x,l.z,1.7,c=>{if(e.st[c]===Pt.RUN&&e.y[c]<1.2){e.st[c]=Pt.AIR,e.t[c]=0,e.shock[c]=2;let h=l.H+1.6;e.vy[c]=Math.sqrt(2*Zn*h);let f=2*e.vy[c]/Zn*.62;e.vx[c]=(Math.random()-.5)*3,e.vz[c]=-5.6/f*1.25,l.t<=0&&(l.t=.25,this.snd("boing",.7))}});this.towers(t),this.dogs(t),this.people(t),this.finale(t);for(let l of n.boats)l.m.position.y=-1.4+Math.sin(this.time*1.3+l.x)*.1,l.m.rotation.z=Math.sin(this.time+l.x)*.05;this.state==="play"&&!this.menu&&this.moved&&(this.bat-=t,this.bat<=0&&(this.bat=0,this.finish(!1)))}knock(t,e,n){t.st=1,t.t0=0;let s=Math.hypot(e,n)||1,r=t.P.need>8,a=e/s,o=n/s;t.vx=a*(r?3:5)+(Math.random()-.5)*2,t.vz=o*(r?3:5)+(Math.random()-.5)*2,t.vy=r?6.5:5.5+Math.random()*3,t.w=(r?3.2:7)*(1+Math.random()*.5),t.ax=o,t.az=-a,t.cells&&ex(this,t.cells),this.knocked++,this.gain(t.P.coin,t.x,t.y+t.P.h+.4,t.z),this.fx.dust(t.x,t.y,t.z,r?9:4,r?1.3:.7),this.snd(r?"bonk":"tock",r?1:.6),r&&(this.shake=Math.max(this.shake,.3)),t.t==="tram"&&(this.shake=.7,this.emit("toast","tram")),t.P.spout&&(this.spouts=this.spouts||[],this.spouts.push({x:t.x,z:t.z,t:5}))}towers(t){let e=this.herd,n=this.fx,s=this.W;for(let r of this.C.towers)if(r.st===0){let a=0;Math.abs(e.cz-r.z)<26&&e.near(r.x,r.z,4.6,l=>{(e.climbing[l]||e.y[l]>.8&&e.st[l]===Pt.RUN)&&a++});let o=a>=r.need*.86;r.n=a,r.pr=Dl(r.pr+(o?t/1.15:-t*.8),0,1),r.m.rotation.x=-r.pr*.11-Math.sin(this.time*33)*.012*(r.pr>0?1:0),o&&Math.random()<t*14&&n.dust(r.x+(Math.random()-.5)*4,0,r.z+2,1,1),o&&!r.cr&&(r.cr=1,this.snd("creak",1)),!o&&r.pr<=0&&(r.cr=0),r.pr>=1&&(r.st=1,r.a=.11,r.va=.35,s.set(r.x-2,r.g,4,4,0,3),r.lab&&(r.lab.off=1),this.snd("fall",1),this.shake=.4,this.emit("toast","timber"))}else if(r.st===1&&(r.va+=(1.2+Math.sin(r.a)*5.2)*t,r.a+=r.va*t,r.m.rotation.x=-r.a,e.near(r.x,r.z,5,a=>{e.y[a]>1.5&&(e.st[a]=Pt.AIR,e.t[a]=0,e.vz[a]=-(2+e.y[a]*.8),e.vy[a]=5+Math.random()*3,e.shock[a]=2)}),r.a>=sa/2-.02)){r.a=sa/2-.02,r.st=2,r.m.rotation.x=-r.a,r.m.position.y=-.55,this.shake=1.1,this.slowT=.35,this.snd("boom",1);let a=r.z-2;for(let l=0;l<r.H;l+=1.2)n.dust(r.x,.3,a-l,5,2,16774112,5);n.burst(4,r.x,1,a-r.H*.6,30,{cs:[14928288,13215105,16777215],sp:9,up:11,s:.55,T:1.3});let o=Math.floor(-a);s.set(r.x-2,o,4,Math.min(13,r.span+4),1,9),s.set(r.x-3,o,1,1,0),this.gain(50,r.x,4,r.z-6);for(let l=0;l<e.n;l++)Math.abs(e.x[l]-r.x)<2.4&&-e.z[l]>o&&-e.z[l]<o+r.H&&e.y[l]<1&&(e.y[l]=1.05);this.floodT=0}}dogs(t){let e=this.herd,n=this.fx;for(let s of this.C.dogs)if(s.st!==2){if(s.t+=t,s.st===0){let r=0;if(e.near(s.x,s.z,9.5,f=>{(e.st[f]===Pt.RUN||e.st[f]===Pt.AIR)&&r++}),s.n=r,r>=s.need){s.st=1,s.t=0,s.lab.off=1,this.snd("whine",1),this.gain(25,s.x,4,s.z),this.emit("toast","dog"),n.burst(1,s.x,3,s.z,12,{c:16769354,up:8});continue}let a=s.x0+Math.sin(this.time*.7+s.x0)*3,o=s.z0;if(r>0){let f=0,u=99;e.near(s.x,s.z,9,(d,x,v)=>{let p=Math.hypot(x,v);p<u&&e.st[d]===Pt.RUN&&(u=p,f=d)}),u<9&&(a=e.x[f],o=Math.min(s.z0+7,Math.max(s.z0-4,e.z[f]))),s.t>1.5&&u<5.5&&(s.t=0,s.bark=.35,this.snd("bark",1),n.p(5,s.x,1.6,s.z,{s:1,s2:11,T:.4,c:16777215,a:.6,r:0}),this.shake=Math.max(this.shake,.18),e.near(s.x,s.z,5.2,(d,x,v)=>e.scare(d,x,v,6)))}let l=a-s.x,c=o-s.z,h=Math.hypot(l,c);if(h>.3){let f=Math.min(r?4.2:1.4,h*2),u=s.x+l/h*f*t,d=s.z+c/h*f*t;Math.abs(this.W.hRaw(u,d))<.1&&(s.x=u,s.z=d),s.ry=md(s.ry,Math.atan2(l,c),t*6)}}else s.z-=13*t,s.ry=md(s.ry,sa,t*9),s.t>.1&&Math.random()<t*18&&n.dust(s.x,0,s.z+1,1,.9),s.t>2.2&&(s.st=2,s.m.visible=!1);s.bark=Math.max(0,(s.bark||0)-t),s.m.position.set(s.x,Math.abs(Math.sin(this.time*(s.st?22:7)))*(s.st?.4:.12)+s.bark*1.4,s.z),s.m.rotation.set(-s.bark*.7,s.ry,0),s.lab.x=s.x,s.lab.z=s.z,s.lab.have=s.n}}people(t){let e=this.herd;for(let n of this.C.humans){if(Math.abs(n.z-e.cz)>40)continue;n.t+=t;let s=0,r=0,a=0,o=0;if(e.near(n.x,n.z,1.35,l=>{(e.st[l]===Pt.RUN||e.st[l]===Pt.AIR)&&(s++,r+=e.vx[l],a+=e.vz[l],o=Math.max(o,e.y[l]))}),n.st===0){n.a+=Math.sin(n.t*.6+n.x0)*t*1.2;let l=n.x+Math.sin(n.a)*1.1*t,c=n.z+Math.cos(n.a)*1.1*t;Math.abs(this.W.hRaw(l,c))<.1&&Math.hypot(l-n.x0,c-n.z0)<5?(n.x=l,n.z=c):n.a+=sa*.8*t*6,n.m.position.set(n.x,Math.abs(Math.sin(n.t*7))*.07,n.z),n.m.rotation.set(0,n.a,Math.sin(n.t*7)*.05),s>=5&&(n.st=1,n.t=0,n.y=.4,n.life=4.5+Math.random()*3,this.gain(8,n.x,3,n.z),this.fx.burst(2,n.x,2,n.z,9,{c:16735631,sp:2.5,up:6,g:5,s:.5}),this.snd("wow",.8))}else if(n.st===1){s&&(n.x+=r/s*t*.95,n.z+=a/s*t*.95,e.near(n.x,n.z,2.4,(c,h,f)=>{e.st[c]===Pt.RUN&&(n.x+=h*t*.25,n.z+=f*t*.25)}));let l=Math.max(0,this.W.hRaw(n.x,n.z));n.y=Ih(n.y,Math.max(l,o)+.75,Math.min(1,t*10)),n.m.position.set(n.x,n.y+Math.sin(n.t*13)*.08,n.z+0),n.m.rotation.set(-1.45+Math.sin(n.t*9)*.12,n.t*.9,0,"YXZ"),Math.random()<t*3&&this.fx.p(2,n.x,n.y+.5,n.z,{c:16735631,s:.35,s2:.5,vy:2,T:.8,r:0}),(n.t>n.life||s<2&&n.t>1)&&(n.st=2,n.t=0,n.y=l)}else n.m.rotation.set(0,n.a,0),n.m.position.set(n.x,Math.abs(Math.sin(n.t*6))*.35+Math.max(0,this.W.hRaw(n.x,n.z)),n.z)}}finale(t){let e=this.F,n=this.herd,s=this.fx;if(!e)return;let r=this.time;if(e.st===0){e.m.position.y=e.y+1.9+Math.sin(r*1.4)*.12,e.m.rotation.y=Math.sin(r*.6)*.35+(e.pr>0?Math.sin(r*30)*.06:0);let a=n.topI>=0&&n.pile.on&&!n.pile.roof&&Math.hypot(n.pile.x-e.x,n.pile.z-e.z)<1.6&&n.topY>e.y-(e.pr>0?1.7:1.15);e.pr=Dl(e.pr+(a?t/.9:-t*.4),0,1),e.on=a,a&&!e.g&&(e.g=1,this.snd("catch",1),this.emit("toast","hold")),!a&&e.pr<=0&&(e.g=0),e.pr>=1&&(e.st=1,e.t=0,this.snd("win",1),this.slowT=.7,this.shake=.6,e.rope.visible=!1,e.lab&&(e.lab.off=1),this.won=!0,this.state="end",this.maxH=Math.max(this.maxH,e.y+1),s.burst(1,e.x,e.y+1.5,e.z,40,{cs:[16769354,16732031,6086911,16777215],sp:9,up:10,s:.7,T:1.8}))}else{e.t+=t;let a=Math.max(1.6,e.y+1.9-e.t*e.t*3.2);if(e.m.position.y=a,e.m.rotation.z=Math.sin(e.t*9)*.12,e.m.rotation.y+=t*1.2,a<=1.65&&!e.land&&(e.land=1,this.shake=1,this.snd("boom",.8),s.dust(e.x,0,e.z,26,2.4,16777215,8),n.near(e.x,e.z,4.5,(o,l,c)=>{n.st[o]!==Pt.SLEEP&&(n.st[o]=Pt.AIR,n.t[o]=0,n.vy[o]=7+Math.random()*7,n.vx[o]=l*2.6,n.vz[o]=c*2.6)}),this.D.x=e.x,this.D.z=e.z+3.8,this.D.y=0,this.after()),!e.land)this.D.y=a,this.floodT=0;else{this.D.x=e.x+Math.sin(r*1.6)*5,this.D.z=e.z+Math.cos(r*1.6)*4.4,this.after(),Math.random()<t*24&&s.p(6,e.x+(Math.random()-.5)*14,9+Math.random()*3,e.z+(Math.random()-.4)*12,{c:[16758062,16747100,16769162][Math.random()*3|0],s:.7,T:2.4,vy:-2,g:5,vr:3,floor:.2});let o=Math.random()*n.n|0;n.st[o]===Pt.RUN&&Math.random()<t*50&&(n.vy[o]=8)}e.t>3.2&&!this.done&&this.finish(!0)}}finish(t){if(this.done)return;this.done=!0,this.state="end",this.won=t;let e=this.herd.active,n=this.total,s=t?1+(e>=n*.8?1:0)+(this.knocked>=Math.ceil(this.propN*.28)?1:0):0,r=t?Math.round(this.bat):0;this.emit("end",{win:t,stars:s,cats:e,tot:n,knocked:this.knocked,props:this.propN,coins:Math.round(this.coins),left:r,bonus:t?r*2+e+this.plan.n*5:0,height:this.maxH,fishNear:!t&&Math.abs(this.herd.cz-this.F.z)<16,prog:Dl((this.C.startZ-this.herd.cz)/(this.C.startZ-this.F.z),0,1)})}view(t){let e=this.herd,n=this.D,s=e.pile,r=this.cam,a=s.on?s.Ht:0,o=this.state==="end"&&this.won;this.hh=Ih(this.hh||0,a,1-Math.exp(-t*2.2));let l=this.menu?this.port?21:15:(this.port?24:20.5)+Math.sqrt(e.active)*.42+this.hh*1.22+(o?-3:0);this.dist=Ih(this.dist,l,1-Math.exp(-t*1.8));let c=this.locked?.3:.22,h=Dl(e.cx*(1-c)+n.x*c,-10,10),f=e.cz*(1-c)+n.z*c-3.6,u=e.cy*.4+this.hh*.46+Math.max(0,Math.min(e.cy,20))*.3,d=1-Math.exp(-t*3.2);this.focus.x+=(h-this.focus.x)*d,this.focus.y+=(u-this.focus.y)*d,this.focus.z+=(f-this.focus.z)*d;let x=this.menu?.5:.8-Math.min(.34,this.hh*.034),v=this.menu?Math.sin(this.time*.12)*.35:0,p=this.focus;this.shake>0&&(this.shake=Math.max(0,this.shake-t*1.7));let m=this.shake*this.shake*.9;if(r.position.set(p.x+Math.sin(v)*Math.cos(x)*this.dist+(Math.random()-.5)*m,p.y+Math.sin(x)*this.dist+(Math.random()-.5)*m,p.z+Math.cos(v)*Math.cos(x)*this.dist),this.menu?r.lookAt(p.x+(this.port?0:-4.4),p.y+(this.port?2.2:1.2),p.z):r.lookAt(p.x,p.y+.5,p.z),r.updateMatrixWorld(),this.T){this.sun.target.position.set(p.x,0,p.z-3),this.sun.position.set(p.x+17,34,p.z+13);let D=Math.min(46,this.dist*1.02+4),L=this.sun.shadow.camera;Math.abs((this._e||0)-D)>2&&(this._e=D,L.left=-D*.95,L.right=D*.95,L.top=D*.85,L.bottom=-D*.7,L.updateProjectionMatrix())}this.sea.position.x=0,this.sea.position.z=p.z,this.wm.uniforms.cp.value.copy(r.position);let S=1+Math.sin(this.time*18)*.08,M=Math.max(1.7,this.dist*.085)*S,A=Math.max(n.y,-.5)+.12;this.dot.position.set(n.x,A,n.z),this.dot.scale.setScalar(M),this.core.position.copy(this.dot.position),this.core2.position.copy(this.dot.position);let w=this.dist*.034;this.core.scale.setScalar(w),this.core2.scale.setScalar(w),this.pl.position.set(n.x+n.nx*.6,A+.9,n.z+n.nz*.6);let g=Ll.set(this.port?.35:.55,-1.25,.2).unproject(r),b=this.dot.position,O=Rh.copy(b).sub(g),I=this.beam.geometry.attributes.position.array,R=O.clone().normalize().cross(b.clone().sub(r.position).normalize()).normalize(),P=.012,C=.12*this.dist/24;I[0]=g.x-R.x*P,I[1]=g.y-R.y*P,I[2]=g.z-R.z*P,I[3]=g.x+R.x*P,I[4]=g.y+R.y*P,I[5]=g.z+R.z*P,I[6]=b.x+R.x*C,I[7]=b.y+R.y*C,I[8]=b.z+R.z*C,I[9]=b.x-R.x*C,I[10]=b.y-R.y*C,I[11]=b.z-R.z*C,this.beam.geometry.attributes.position.needsUpdate=!0;let _=this.bat<=0&&!this.menu&&!this.won;this.dot.visible=this.core.visible=this.core2.visible=this.beam.visible=!_,this.pl.visible=!_,this.ambient(t)}ambient(t){let e=this.T;if(!e||e.fx==="none")return;let n=this.focus,s=this.fx,r=e.fx==="snow"?26:e.fx==="firefly"?9:6;if(Math.random()<t*r){let a=n.x+(Math.random()-.5)*34,o=n.z+(Math.random()-.5)*30+3;e.fx==="snow"?s.p(3,a,14,o,{c:16777215,s:.35,T:4.5,vy:-3,vx:-1,dr:0,a:.9}):e.fx==="petal"?s.p(4,a+6,10,o,{c:[16758992,16769258,16773824][Math.random()*3|0],s:.22,T:5,vy:-1.6,vx:-1.7,dr:0,vr:3}):e.fx==="firefly"?s.p(3,a,1+Math.random()*7,o,{c:[16769146,16747224,8057087][Math.random()*3|0],s:.5,s2:.1,T:2.6,vy:.6,vx:Math.random()-.5,dr:0}):s.p(4,a,12,o,{c:[16728152,16761157,3457993,12019168][Math.random()*4|0],s:.26,T:5,vy:-2.4,vx:.6,dr:0,vr:7})}}},md=(i,t,e)=>{let n=t-i;return n-=Math.round(n/6.2832)*6.2832,i+n*Math.min(1,e)},tx=i=>i.T.leaf[0],ex=(i,t)=>{i.W.set(t[0],t[1],t[2],t[3],0),i.floodT=0},Ph;function nx(){if(Ph)return Ph;let i=new bi(2,1,5.4,2,1,8),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),a=Math.abs(r)/2.7;n*=(1-Math.pow(a,3)*.9)*(s<0?.62:1),s+=.5+a*a*.45,t.setXYZ(e,n,s,r)}return i.computeVertexNormals(),Ph=i}var Lh={en:{play:"PLAY",next:"NEXT",retry:"TRY AGAIN",menu:"MENU",resume:"RESUME",shop:"UPGRADES",album:"CATS",map:"LEVELS",daily:"DAILY CITY",level:"LEVEL",h1:"Move the laser. Cats can\u2019t resist it!",h1t:"Drag the laser. Cats can\u2019t resist it!",h2:"Wake every sleeping cat",h3:"Point the laser UP HIGH: they build a cat tower!",h4:"Hold it there! Pull down the big fish!",h5:"Too high? Find more cats first",hw:"Point at the roof. Climb over!",ht:"Point at the tower. Push it over!",hd:"The dog fears a big herd",hz:"ZOOMIES ready! Press SPACE",hzt:"ZOOMIES ready! Tap the button",timber:"TIMBER!",zoom:"ZOOMIES!",tram:"TRAM DOWN!",dog:"GOOD BOY, BYE!",hold:"HOLD IT!",cats:"CATS",newcat:"NEW CAT!",won:"FISH CAUGHT!",lost:"BATTERY EMPTY!",near:"So close!",st1:"Catch the fish",st2:"Gather 80% of the cats",st3:"Knock down {n} things",height:"Tallest cat tower",left:"Battery left",more:"+30 SEC",dbl:"DOUBLE",record:"NEW RECORD!",u_cats:"More cats",u_cats2:"Start with 3 more",u_bat:"Bigger battery",u_bat2:"+6 seconds",u_speed:"Fast paws",u_speed2:"Cats run faster",u_climb:"Sharp claws",u_climb2:"Towers rise faster",u_grip:"Tight grip",u_grip2:"Same cats, taller tower",u_magnet:"Loud purr",u_magnet2:"Wake cats from afar",u_zoom:"More zoomies",u_zoom2:"Zoomies last longer",max:"MAX",lead:"LEADER",pick:"MAKE LEADER",locked:"Find it in a golden box",best:"Best",done:"Done! New city tomorrow",go:"GO!",pause:"PAUSED",chaos:"CHAOS",sec:"s",found:"You already have every cat! +150"},tr:{play:"OYNA",next:"SONRAK\u0130",retry:"TEKRAR DENE",menu:"MEN\xDC",resume:"DEVAM",shop:"G\xDC\xC7LEND\u0130R",album:"KED\u0130LER",map:"B\xD6L\xDCMLER",daily:"G\xDCN\xDCN \u015EEHR\u0130",level:"B\xD6L\xDCM",h1:"Lazeri gezdir. Kediler dayanamaz!",h1t:"Lazeri parma\u011F\u0131nla s\xFCr\xFCkle. Kediler dayanamaz!",h2:"Uyuyan b\xFCt\xFCn kedileri uyand\u0131r",h3:"Lazeri Y\xDCKSE\u011EE tut: kediler kule kurar!",h4:"Orada tut! Dev bal\u0131\u011F\u0131 a\u015Fa\u011F\u0131 indir!",h5:"\xC7ok mu y\xFCksek? \xD6nce daha \xE7ok kedi topla",hw:"\xC7at\u0131y\u0131 g\xF6ster, \xFCst\xFCnden a\u015Fs\u0131nlar!",ht:"Kuleyi g\xF6ster, devirsinler!",hd:"K\xF6pek kalabal\u0131k s\xFCr\xFCden korkar",hz:"\xC7ILGIN KED\u0130 haz\u0131r! BO\u015ELUK tu\u015Funa bas",hzt:"\xC7ILGIN KED\u0130 haz\u0131r! D\xFC\u011Fmeye dokun",timber:"DEVR\u0130L\u0130YOR!",zoom:"\xC7ILGIN KED\u0130LER!",tram:"TRAMVAY DEVR\u0130LD\u0130!",dog:"K\xD6PEK KA\xC7TI!",hold:"BIRAKMA!",cats:"KED\u0130",newcat:"YEN\u0130 KED\u0130!",won:"BALIK YAKALANDI!",lost:"P\u0130L B\u0130TT\u0130!",near:"Az kalm\u0131\u015Ft\u0131!",st1:"Bal\u0131\u011F\u0131 yakala",st2:"Kedilerin %80\u2019ini topla",st3:"{n} e\u015Fya devir",height:"En y\xFCksek kedi kulesi",left:"Kalan pil",more:"+30 SAN\u0130YE",dbl:"\u0130K\u0130YE KATLA",record:"YEN\u0130 REKOR!",u_cats:"Daha \xE7ok kedi",u_cats2:"3 kedi fazla ba\u015Fla",u_bat:"B\xFCy\xFCk pil",u_bat2:"+6 saniye",u_speed:"H\u0131zl\u0131 patiler",u_speed2:"Kediler daha h\u0131zl\u0131 ko\u015Far",u_climb:"Keskin pen\xE7e",u_climb2:"Kuleler daha \xE7abuk y\xFCkselir",u_grip:"S\u0131k\u0131 tutunma",u_grip2:"Ayn\u0131 kediyle daha y\xFCksek kule",u_magnet:"G\xFCr m\u0131r\u0131lt\u0131",u_magnet2:"Kedileri uzaktan uyand\u0131r",u_zoom:"Uzun \xE7\u0131lg\u0131nl\u0131k",u_zoom2:"\xC7\u0131lg\u0131nl\u0131k daha uzun s\xFCrer",max:"TAMAM",lead:"L\u0130DER",pick:"L\u0130DER YAP",locked:"Alt\u0131n kutuda bul",best:"En iyi",done:"Bitti! Yar\u0131n yeni \u015Fehir var",go:"BA\u015ELA!",pause:"DURAKLATILDI",chaos:"KAOS",sec:"sn",found:"B\xFCt\xFCn kediler sende! +150"},es:{play:"JUGAR",next:"SIGUIENTE",retry:"REINTENTAR",menu:"MEN\xDA",resume:"CONTINUAR",shop:"MEJORAS",album:"GATOS",map:"NIVELES",daily:"CIUDAD DEL D\xCDA",level:"NIVEL",h1:"Mueve el l\xE1ser. \xA1Los gatos no se resisten!",h1t:"Arrastra el l\xE1ser. \xA1Los gatos no se resisten!",h2:"Despierta a todos los gatos",h3:"Apunta ALTO: \xA1har\xE1n una torre de gatos!",h4:"\xA1Mantenlo ah\xED! \xA1Baja el pez gigante!",h5:"\xBFMuy alto? Busca m\xE1s gatos",hw:"Apunta al tejado. \xA1Que lo escalen!",ht:"Apunta a la torre. \xA1Derr\xEDbala!",hd:"El perro teme a una gran manada",hz:"\xA1LOCURA lista! Pulsa ESPACIO",hzt:"\xA1LOCURA lista! Toca el bot\xF3n",timber:"\xA1\xC1RBOL VA!",zoom:"\xA1LOCURA GATUNA!",tram:"\xA1TRANV\xCDA AL SUELO!",dog:"\xA1ADI\xD3S, PERRITO!",hold:"\xA1AGUANTA!",cats:"GATOS",newcat:"\xA1GATO NUEVO!",won:"\xA1PEZ ATRAPADO!",lost:"\xA1SIN BATER\xCDA!",near:"\xA1Casi!",st1:"Atrapa el pez",st2:"Re\xFAne el 80 % de los gatos",st3:"Derriba {n} cosas",height:"Torre de gatos m\xE1s alta",left:"Bater\xEDa restante",more:"+30 S",dbl:"DOBLAR",record:"\xA1NUEVO R\xC9CORD!",u_cats:"M\xE1s gatos",u_cats2:"Empieza con 3 m\xE1s",u_bat:"Bater\xEDa grande",u_bat2:"+6 segundos",u_speed:"Patas veloces",u_speed2:"Los gatos corren m\xE1s",u_climb:"Garras afiladas",u_climb2:"Las torres suben antes",u_grip:"Buen agarre",u_grip2:"Mismos gatos, torre m\xE1s alta",u_magnet:"Ronroneo fuerte",u_magnet2:"Despierta gatos de lejos",u_zoom:"M\xE1s locura",u_zoom2:"La locura dura m\xE1s",max:"M\xC1X",lead:"L\xCDDER",pick:"HACER L\xCDDER",locked:"Est\xE1 en una caja dorada",best:"Mejor",done:"\xA1Hecho! Ma\xF1ana, otra ciudad",go:"\xA1YA!",pause:"PAUSA",chaos:"CAOS",sec:"s",found:"\xA1Ya tienes todos los gatos! +150"},pt:{play:"JOGAR",next:"PR\xD3XIMO",retry:"TENTAR DE NOVO",menu:"MENU",resume:"CONTINUAR",shop:"MELHORIAS",album:"GATOS",map:"FASES",daily:"CIDADE DO DIA",level:"FASE",h1:"Mova o laser. Os gatos n\xE3o resistem!",h1t:"Arraste o laser. Os gatos n\xE3o resistem!",h2:"Acorde todos os gatos",h3:"Aponte para o ALTO: eles fazem uma torre!",h4:"Segure a\xED! Puxe o peixe gigante!",h5:"Alto demais? Ache mais gatos",hw:"Aponte para o telhado e escale!",ht:"Aponte para a torre e derrube!",hd:"O cachorro teme um bando grande",hz:"LOUCURA pronta! Aperte ESPA\xC7O",hzt:"LOUCURA pronta! Toque no bot\xE3o",timber:"MADEIRA!",zoom:"LOUCURA FELINA!",tram:"BONDE NO CH\xC3O!",dog:"TCHAU, CACHORRO!",hold:"SEGURA!",cats:"GATOS",newcat:"GATO NOVO!",won:"PEIXE CAPTURADO!",lost:"ACABOU A BATERIA!",near:"Quase!",st1:"Pegue o peixe",st2:"Junte 80% dos gatos",st3:"Derrube {n} coisas",height:"Torre de gatos mais alta",left:"Bateria restante",more:"+30 S",dbl:"DOBRAR",record:"NOVO RECORDE!",u_cats:"Mais gatos",u_cats2:"Comece com mais 3",u_bat:"Bateria maior",u_bat2:"+6 segundos",u_speed:"Patas r\xE1pidas",u_speed2:"Os gatos correm mais",u_climb:"Garras afiadas",u_climb2:"As torres sobem mais r\xE1pido",u_grip:"Boa ader\xEAncia",u_grip2:"Mesmos gatos, torre mais alta",u_magnet:"Ronronar alto",u_magnet2:"Acorde gatos de longe",u_zoom:"Mais loucura",u_zoom2:"A loucura dura mais",max:"M\xC1X",lead:"L\xCDDER",pick:"TORNAR L\xCDDER",locked:"Est\xE1 numa caixa dourada",best:"Melhor",done:"Feito! Amanh\xE3 tem outra cidade",go:"VAI!",pause:"PAUSA",chaos:"CAOS",sec:"s",found:"Voc\xEA j\xE1 tem todos os gatos! +150"},de:{play:"SPIELEN",next:"WEITER",retry:"NOCHMAL",menu:"MEN\xDC",resume:"FORTSETZEN",shop:"UPGRADES",album:"KATZEN",map:"LEVEL",daily:"STADT DES TAGES",level:"LEVEL",h1:"Bewege den Laser. Keine Katze kann widerstehen!",h1t:"Zieh den Laser. Keine Katze kann widerstehen!",h2:"Wecke alle schlafenden Katzen",h3:"Ziel nach OBEN: Sie bauen einen Katzenturm!",h4:"Halt ihn dort! Hol den Riesenfisch runter!",h5:"Zu hoch? Finde mehr Katzen",hw:"Ziel aufs Dach und klettert dr\xFCber!",ht:"Ziel auf den Turm und werft ihn um!",hd:"Der Hund f\xFCrchtet ein gro\xDFes Rudel",hz:"RAPPEL bereit! Dr\xFCck LEERTASTE",hzt:"RAPPEL bereit! Tippe den Knopf",timber:"BAUM F\xC4LLT!",zoom:"KATZENRAPPEL!",tram:"STRASSENBAHN UM!",dog:"TSCH\xDCSS, HUND!",hold:"HALTEN!",cats:"KATZEN",newcat:"NEUE KATZE!",won:"FISCH GEFANGEN!",lost:"BATTERIE LEER!",near:"Ganz knapp!",st1:"Fang den Fisch",st2:"Sammle 80 % der Katzen",st3:"Wirf {n} Dinge um",height:"H\xF6chster Katzenturm",left:"Restbatterie",more:"+30 SEK",dbl:"VERDOPPELN",record:"NEUER REKORD!",u_cats:"Mehr Katzen",u_cats2:"Starte mit 3 mehr",u_bat:"Gro\xDFe Batterie",u_bat2:"+6 Sekunden",u_speed:"Flinke Pfoten",u_speed2:"Katzen rennen schneller",u_climb:"Scharfe Krallen",u_climb2:"T\xFCrme wachsen schneller",u_grip:"Fester Halt",u_grip2:"Gleiche Katzen, h\xF6herer Turm",u_magnet:"Lautes Schnurren",u_magnet2:"Weckt Katzen von weitem",u_zoom:"Mehr Rappel",u_zoom2:"Der Rappel h\xE4lt l\xE4nger",max:"MAX",lead:"ANF\xDCHRER",pick:"ZUM ANF\xDCHRER",locked:"Steckt in einer goldenen Kiste",best:"Bestwert",done:"Geschafft! Morgen neue Stadt",go:"LOS!",pause:"PAUSE",chaos:"CHAOS",sec:"s",found:"Du hast schon alle Katzen! +150"},fr:{play:"JOUER",next:"SUIVANT",retry:"R\xC9ESSAYER",menu:"MENU",resume:"REPRENDRE",shop:"AM\xC9LIORER",album:"CHATS",map:"NIVEAUX",daily:"VILLE DU JOUR",level:"NIVEAU",h1:"Bouge le laser. Aucun chat ne r\xE9siste !",h1t:"Glisse le laser. Aucun chat ne r\xE9siste !",h2:"R\xE9veille tous les chats",h3:"Vise EN HAUT : ils font une tour de chats !",h4:"Reste l\xE0 ! Attrape le poisson g\xE9ant !",h5:"Trop haut ? Trouve d\u2019autres chats",hw:"Vise le toit et grimpez !",ht:"Vise la tour et renversez-la !",hd:"Le chien a peur d\u2019une grande bande",hz:"FOLIE pr\xEAte ! Appuie sur ESPACE",hzt:"FOLIE pr\xEAte ! Touche le bouton",timber:"\xC7A TOMBE !",zoom:"FOLIE F\xC9LINE !",tram:"TRAM RENVERS\xC9 !",dog:"SALUT LE CHIEN !",hold:"TIENS BON !",cats:"CHATS",newcat:"NOUVEAU CHAT !",won:"POISSON ATTRAP\xC9 !",lost:"PLUS DE BATTERIE !",near:"Presque !",st1:"Attrape le poisson",st2:"R\xE9unis 80 % des chats",st3:"Renverse {n} objets",height:"Plus haute tour de chats",left:"Batterie restante",more:"+30 S",dbl:"DOUBLER",record:"NOUVEAU RECORD !",u_cats:"Plus de chats",u_cats2:"Commence avec 3 de plus",u_bat:"Grosse batterie",u_bat2:"+6 secondes",u_speed:"Pattes rapides",u_speed2:"Les chats courent plus vite",u_climb:"Griffes ac\xE9r\xE9es",u_climb2:"Les tours montent plus vite",u_grip:"Bonne prise",u_grip2:"M\xEAmes chats, tour plus haute",u_magnet:"Gros ronron",u_magnet2:"R\xE9veille les chats de loin",u_zoom:"Plus de folie",u_zoom2:"La folie dure plus longtemps",max:"MAX",lead:"CHEF",pick:"NOMMER CHEF",locked:"Cach\xE9 dans une bo\xEEte dor\xE9e",best:"Record",done:"Fini ! Nouvelle ville demain",go:"PARTEZ !",pause:"PAUSE",chaos:"CHAOS",sec:"s",found:"Tu as d\xE9j\xE0 tous les chats ! +150"}},Fl="en",gd=i=>(i=(i||"en").slice(0,2).toLowerCase(),Fl=Lh[i]?i:"en",document.documentElement.lang=Fl,Fl),Xt=(i,t)=>{let e=Lh[Fl][i]??Lh.en[i]??i;if(t)for(let n in t)e=e.replace("{"+n+"}",t[n]);return e};var Kn=i=>{let t=document.createElement("div");return t.innerHTML=i.trim(),t.firstChild},de={cat:'<svg viewBox="0 0 64 64"><path d="M10 6l14 9h16L54 6c3 9 5 18 5 26 0 16-12 26-27 26S5 48 5 32C5 24 7 15 10 6z" fill="#ff9a3c" stroke="#2b1b3d" stroke-width="5" stroke-linejoin="round"/><ellipse cx="21" cy="33" rx="5" ry="7" fill="#2b1b3d"/><ellipse cx="43" cy="33" rx="5" ry="7" fill="#2b1b3d"/><circle cx="23" cy="30" r="2" fill="#fff"/><circle cx="45" cy="30" r="2" fill="#fff"/><path d="M28 43h8l-4 4z" fill="#ff5d7a" stroke="#2b1b3d" stroke-width="2" stroke-linejoin="round"/></svg>',fish:'<svg viewBox="0 0 64 64"><path d="M4 16c9 4 12 9 15 13 6-10 16-15 26-13 9 2 15 9 16 16-1 7-7 14-16 16-10 2-20-3-26-13-3 4-6 9-15 13 3-8 4-12 4-16s-1-8-4-16z" fill="#ffc52e" stroke="#2b1b3d" stroke-width="5" stroke-linejoin="round"/><circle cx="47" cy="28" r="4" fill="#2b1b3d"/></svg>',star:'<svg viewBox="0 0 64 64"><path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z" fill="#ffd23f" stroke="#2b1b3d" stroke-width="5" stroke-linejoin="round"/></svg>',star0:'<svg viewBox="0 0 64 64"><path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z" fill="#d9c19a" stroke="#2b1b3d" stroke-width="5" stroke-linejoin="round"/></svg>',bolt:'<svg viewBox="0 0 64 64"><path d="M37 4L12 36h15l-5 24 28-34H34z" fill="#fff" stroke="#2b1b3d" stroke-width="5" stroke-linejoin="round"/></svg>',pause:'<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="4" width="5" height="16" rx="2" fill="#fff"/><rect x="14" y="4" width="5" height="16" rx="2" fill="#fff"/></svg>',play:'<svg class="ic" viewBox="0 0 24 24"><path d="M6 3.5v17a1 1 0 001.6.8l13-8.5a1 1 0 000-1.6l-13-8.5A1 1 0 006 3.5z" fill="#fff"/></svg>',x:'<svg class="ic" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></svg>',mus:'<svg class="ic" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><ellipse cx="6.5" cy="18" rx="3.5" ry="3" fill="#fff"/><ellipse cx="17.5" cy="16" rx="3.5" ry="3" fill="#fff"/></svg>',snd:'<svg class="ic" viewBox="0 0 24 24"><path d="M3 9v6h4l6 5V4L7 9z" fill="#fff"/><path d="M16 8c2 2 2 6 0 8M18.5 5c4 4 4 10 0 14" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',up:'<svg class="ic" viewBox="0 0 24 24"><path d="M12 3l9 10h-5v8H8v-8H3z" fill="#fff"/></svg>',cal:'<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" fill="#fff"/><path d="M3 10h18" stroke="#36b7ff" stroke-width="2.5"/><path d="M8 2v5M16 2v5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',grid:'<svg class="ic" viewBox="0 0 24 24"><g fill="#fff"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></g></svg>',head:'<svg class="ic" viewBox="0 0 64 64"><path d="M10 6l14 9h16L54 6c3 9 5 18 5 26 0 16-12 26-27 26S5 48 5 32C5 24 7 15 10 6z" fill="#fff"/><ellipse cx="22" cy="33" rx="4" ry="6" fill="#ff8a1f"/><ellipse cx="42" cy="33" rx="4" ry="6" fill="#ff8a1f"/></svg>',mouse:'<svg viewBox="0 0 64 64"><path d="M14 8l34 26-15 3 9 17-8 4-9-17-11 11z" fill="#fff" stroke="#2b1b3d" stroke-width="5" stroke-linejoin="round"/></svg>',hand:'<svg viewBox="0 0 64 64"><path d="M24 58c-7-6-12-14-15-20-2-5 4-7 7-3l5 6V12c0-6 9-6 9 0v16c1-5 9-5 9 1 1-4 8-4 8 2 2-3 7-2 7 3v10c0 8-4 12-6 14z" fill="#fff" stroke="#2b1b3d" stroke-width="4.5" stroke-linejoin="round"/></svg>',ad:'<svg class="ic" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3" fill="#fff"/><path d="M10 8.5v7l6-3.5z" fill="#ff3f6e"/></svg>'},Ol=class{constructor(t){this.cb=t,this.root=document.getElementById("ui");let e=this.root;this.hud=e.appendChild(Kn(`<div id="hud"><div id="cnt" class="o">${de.cat}<b>0</b></div><div id="lv" class="o"></div><div id="bat"><i></i><span class="o"></span></div><div id="prog"><i></i>${de.cat}${de.fish}</div><div id="coin" class="o"><svg style="width:1.1em;height:1.1em" viewBox="0 0 64 64">${de.fish.replace(/<\/?svg[^>]*>/g,"")}</svg><b>0</b></div><button id="pz" class="btn sq">${de.pause}</button><button id="zm">${de.bolt}</button></div>`)),this.lay=e.appendChild(Kn('<div style="position:absolute;inset:0"></div>')),this.toastE=e.appendChild(Kn('<div id="toast"></div>')),this.hintE=e.appendChild(Kn('<div id="hint"></div>')),this.hand=e.appendChild(Kn('<div id="hand"></div>')),this.menu=e.appendChild(Kn('<div id="menu" class="scr"></div>')),this.over=e.appendChild(Kn('<div class="scr dim"></div>'));let n=s=>this.hud.querySelector(s);this.cnt=n("#cnt"),this.cntB=n("#cnt b"),this.batE=n("#bat"),this.batI=n("#bat i"),this.batT=n("#bat span"),this.progI=n("#prog i"),[this.progC,this.progF]=this.hud.querySelectorAll("#prog svg"),this.coin=n("#coin b"),this.lvE=n("#lv"),this.zm=n("#zm"),this.progF.style.left="100%",n("#pz").onclick=()=>t("pause"),this.zm.addEventListener("pointerdown",s=>{s.stopPropagation(),s.preventDefault(),t("zoom")}),this.pops=[];for(let s=0;s<26;s++){let r=this.lay.appendChild(Kn('<div class="pp o"></div>'));r.style.display="none",this.pops.push({e:r,t:9})}e.addEventListener("click",s=>{let r=s.target.closest("[data-a]");r&&!r.disabled&&(t("click"),t(r.dataset.a,r.dataset.v))}),this.labs=[],this.cache={}}show(t){this.hud.classList.toggle("on",t==="hud"),this.lay.style.display=t==="hud"?"":"none",this.menu.classList.toggle("on",t==="menu"),t!=="over"&&this.over.classList.remove("on"),t!=="hud"&&(this.hint(null),this.hand.classList.remove("on"))}set(t,e,n){if(this.cache[t]!==n)return this.cache[t]=n,e.textContent=n,!0}toast(t,e="#ffd23f",n,s){this.toastE.style.top=s||"24%",this.toastE.innerHTML="";let r=Kn(`<b class="o" style="color:${e};${n?"font-size:.6em":""}"></b>`);r.textContent=t,this.toastE.append(r)}hint(t,e){if(clearTimeout(this.ht),!t){this.hintE.classList.remove("on"),this.hs=null;return}this.hs!==t&&(this.hs=t,this.hintE.textContent=t,this.hintE.classList.add("on"),e&&(this.ht=setTimeout(()=>this.hint(null),e)))}pop(t,e,n,s,r){let a=this.pops.reduce((o,l)=>l.t>o.t?l:o);a.x=t,a.y=e,a.z=n,a.t=0,a.e.textContent=s,a.e.style.color=["#ffffff","#ffd23f","#6affa0"][r|0],a.e.style.display=""}labels(t){for(let e of this.labs)e.e.remove();this.labs=t.map(e=>({d:e,e:this.lay.appendChild(Kn(`<div class="lb ${e.box?"bx":""}" style="display:none">${de.cat}<span></span></div>`))}))}frame(t,e,n){let s=innerWidth,r=innerHeight,a=t.cam,o=(p,m,y)=>(n.set(p,m,y).project(a),n.z<1);for(let p of this.pops)if(!(p.t>=1)){if(p.t+=e*1.05,p.t>=1){p.e.style.display="none";continue}if(o(p.x,p.y+p.t*1.6,p.z)){let m=p.t<.15?p.t/.15*1.25:1.25-.25*Math.min(1,(p.t-.15)*6);p.e.style.transform=`translate(${((n.x*.5+.5)*s).toFixed(1)}px,${((-n.y*.5+.5)*r).toFixed(1)}px) translate(-50%,-50%) scale(${m.toFixed(2)})`,p.e.style.opacity=p.t>.7?(1-p.t)*3.3:1}}let l=t.herd.active;for(let p of this.labs){let m=p.d;if(!(!m.off&&Math.abs(m.z-t.herd.cz)<(m.fish?200:34)&&m.z<t.herd.cz+7&&o(m.x,m.y,m.z))){p.v&&(p.e.style.display="none",p.v=0);continue}p.v||(p.e.style.display="",p.v=1);let S=(n.x*.5+.5)*s,M=(-n.y*.5+.5)*r;if(m.fish&&Math.abs(m.z-t.herd.cz)>40){p.e.style.display="none",p.v=0;continue}let A=r*.2;M=Math.max(A,M);let w=Math.max(.72,Math.min(1.15,30/n.set(m.x,m.y,m.z).distanceTo(a.position)));p.e.style.transform=`translate(${S.toFixed(1)}px,${M.toFixed(1)}px) translate(-50%,-100%) scale(${w.toFixed(2)})`;let g=m.box?"+"+m.box:String(m.need);p.t!==g&&(p.t=g,p.e.lastChild.textContent=g);let b=!m.box&&l>=m.need;p.ok!==b&&(p.ok=b,p.e.classList.toggle("ok",b))}this.set("n",this.cntB,String(l))&&(this.cnt.classList.remove("pop"),this.cnt.offsetWidth,this.cnt.classList.add("pop"));let c=Math.ceil(t.bat),h=Math.min(1,t.bat/t.batMax);this.batI.style.width=(h*100).toFixed(1)+"%",this.set("b",this.batT,String(c));let f=t.bat<12&&t.moved;f!==this.low&&(this.low=f,this.batE.classList.toggle("low",f));let u=Math.max(0,Math.min(1,(t.C.startZ-t.herd.cz)/(t.C.startZ-t.F.z)));this.progI.style.width=this.progC.style.left=(u*100).toFixed(1)+"%",this.set("c",this.coin,String(Math.round(t.coins)));let d=t.zoom>0?t.zoom/5:t.zoomC,x=Math.round(d*100);x!==this.zz&&(this.zz=x,this.zm.style.setProperty("--p",x+"%"));let v=t.zoomC>=1;v!==this.rd&&(this.rd=v,this.zm.classList.toggle("rdy",v))}tools(t){return`<button class="btn sq" data-a="mus" style="--c:${t.mus?"#36b7ff":"#8d8398"}">${de.mus}</button><button class="btn sq" data-a="sfx" style="--c:${t.sfx?"#36b7ff":"#8d8398"}">${de.snd}</button>`}showMenu(t,e){let n=(s,r,a)=>"<div>"+[...s].map((o,l)=>`<b class="${o==="A"?"ear":""}" style="color:${r[l%r.length]};--i:${l+a};--r:${[-5,3,-2,5,-4,2,-3,4][l%8]}deg;--y:${[0,.03,-.02,.02,-.03,.03,0,-.02][l%8]}em">${o}</b>`).join("")+"</div>";this.menu.innerHTML=`<div class="in"><div id="logo">${n("CAT",["#ffd23f","#ff8a1f","#ff4f7a"],0)}${n("VALANCHE",["#ffffff","#ffe9b0","#ffffff"],3)}</div><button class="btn big" data-a="play">${de.play}${Xt("play")}&nbsp;<span style="opacity:.85;font-size:.6em">${Xt("level")} ${t.lv}</span></button><div class="row"><button class="btn" data-a="map" style="--c:#36b7ff">${de.grid}${Xt("map")}</button><button class="btn" data-a="shop" style="--c:#ff3f6e">${de.up}${Xt("shop")}</button><button class="btn" data-a="album" style="--c:#ff8a1f">${de.head}${Xt("album")}</button><button class="btn" data-a="daily" style="--c:#9a5cff">${de.cal}${Xt("daily")}${t.daily.d===e?" \u2713":""}</button></div></div><div id="mt"><span class="o" style="display:flex;align-items:center;gap:.2em"><svg style="width:1.2em;height:1.2em" viewBox="0 0 64 64">${de.fish.replace(/<\/?svg[^>]*>/g,"")}</svg>${t.coins}</span>${this.tools(t)}</div>`,this.show("menu")}card(t,e=""){this.over.innerHTML=`<div class="card ${e}">${t}</div>`,this.over.classList.add("on")}close(){this.over.classList.remove("on"),this.over.innerHTML=""}pause(t){this.card(`<h2>${Xt("pause")}</h2><div class="row2">${this.tools(t)}</div><div class="row2"><button class="btn" data-a="home" style="--c:#8a6bd8">${Xt("menu")}</button><button class="btn" data-a="retry" style="--c:#36b7ff">${Xt("retry")}</button><button class="btn" data-a="resume" style="--c:#37cf6b">${de.play}${Xt("resume")}</button></div><div style="text-align:center;font-size:11px;opacity:.55;margin-top:1.2em">Instruments: FluidR3 GM, CC BY 3.0 \xB7 Cats: freesound.org, CC0</div>`)}end(t,e,n){if(t.win){let s=(a,o,l)=>`<div class="ln ${a?"y":""}"><span>${o}</span><b>${l}</b></div>`,r=Math.ceil(t.props*.28);this.card(`<h2 style="color:#e0442f">${Xt("won")}</h2><div class="stars">${[1,2,3].map(a=>t.stars>=a?de.star.replace("<svg",'<svg class="g" style="--i:'+a+'"'):de.star0).join("")}</div>${s(t.cats>=t.tot*.8,Xt("st2"),t.cats+" / "+t.tot)}${s(t.knocked>=r,Xt("st3",{n:r}),t.knocked)}${s(n.rec,Xt("height")+(n.rec?" \xB7 "+Xt("record"):""),t.height.toFixed(1)+" m")}${s(!1,Xt("left"),t.left+" "+Xt("sec"))}<div class="got">${de.fish}+${t.coins+t.bonus}</div><div class="row2"><button class="btn sq" data-a="home" style="--c:#8a6bd8">${de.grid}</button><button class="btn" data-a="shop" style="--c:#ff3f6e">${de.up}${Xt("shop")}</button>${n.ad?`<button class="btn" data-a="dbl" style="--c:#ff8a1f">${de.ad}${Xt("dbl")}</button>`:""}<button class="btn" data-a="next" style="--c:#37cf6b">${n.daily?Xt("menu"):Xt("next")}${de.play}</button></div>`)}else this.card(`<h2 style="color:#e0442f">${Xt("lost")}</h2><div style="text-align:center;font-size:calc(var(--u)*2.4)">${t.fishNear||t.prog>.7?Xt("near"):Math.round(t.prog*100)+"%"}</div><div class="got">${de.fish}+${t.coins}</div><div class="row2"><button class="btn sq" data-a="home" style="--c:#8a6bd8">${de.grid}</button><button class="btn" data-a="shop" style="--c:#ff3f6e">${de.up}${Xt("shop")}</button>${n.ad?`<button class="btn" data-a="more" style="--c:#ff8a1f">${de.ad}${Xt("more")}</button>`:""}<button class="btn" data-a="retry" style="--c:#37cf6b">${Xt("retry")}</button></div>`)}shop(t,e,n){let s=["bat","cats","speed","grip","climb","magnet","zoom"];this.card(`<button class="btn sq x" data-a="${n}">${de.x}</button><h2>${Xt("shop")}</h2><div class="got" style="margin:0 0 .2em">${de.fish}${t.coins}</div><div class="grid" style="--n:${innerWidth<innerHeight?2:4}">${s.map(r=>{let a=t.up[r],o=e(r,a);return`<div class="it">${Xt("u_"+r)}<small>${Xt("u_"+r+"2")}</small><div class="pips">${Array.from({length:8},(l,c)=>`<i class="${c<a?"y":""}"></i>`).join("")}</div>${a>=8?`<button class="btn" disabled>${Xt("max")}</button>`:`<button class="btn" data-a="buy" data-v="${r}" ${t.coins<o?"disabled":""} style="--c:#37cf6b"><svg style="width:1.1em;height:1.1em" viewBox="0 0 64 64">${de.fish.replace(/<\/?svg[^>]*>/g,"")}</svg>${o}</button>`}</div>`}).join("")}</div>`)}album(t,e){this.card(`<button class="btn sq x" data-a="closeMenu">${de.x}</button><h2>${Xt("album")} ${t.breeds.length}/${$n.length}</h2><div class="grid" style="--n:${innerWidth<innerHeight?3:5}">${$n.map((n,s)=>{let r=t.breeds.includes(s);return`<div class="it ${r?"":"no"} ${t.lead===s?"sel":""}"><img src="${e[s]}">${r?n[0]:"???"}<small>${r?"":Xt("locked")}</small>${r?t.lead===s?`<button class="btn" disabled style="--c:#ff8a1f;filter:none">${Xt("lead")}</button>`:`<button class="btn" data-a="lead" data-v="${s}" style="--c:#36b7ff">${Xt("pick")}</button>`:""}</div>`}).join("")}</div>`)}map(t){let e=Math.max(25,Math.ceil((t.max+5)/5)*5),n=["#ff8a1f","#9a5cff","#36b7ff","#ff3f6e","#2fa878"];this.card(`<button class="btn sq x" data-a="closeMenu">${de.x}</button><h2>${Xt("map")}</h2><div class="grid" style="--n:${innerWidth<innerHeight?4:10}">${Array.from({length:e},(r,a)=>{let o=a+1,l=o<=t.max;return`<button class="btn lvb" data-a="lv" data-v="${o}" ${l?"":"disabled"} style="--c:${l?n[Math.floor(a/5)%5]:"#a89a8a"}">${o}<span>${"\u2605".repeat(t.stars[o]||0)||"&nbsp;"}</span></button>`}).join("")}</div>`);let s=this.over.querySelector(`[data-v="${t.lv}"]`);s&&s.scrollIntoView({block:"center"})}newCat(t,e){this.card(`<h2 style="color:#e0442f">${Xt("newcat")}</h2><img src="${e[t]}" style="width:calc(var(--u)*24);height:calc(var(--u)*19);object-fit:contain;display:block;margin:auto;animation:pop .6s"><div style="text-align:center;font-size:calc(var(--u)*3.4)">${$n[t][0]}</div><div class="row2"><button class="btn" data-a="resume" style="--c:#37cf6b">${Xt("go")}</button></div>`)}};var xd="catvalanche1",_d={v:1,lv:1,max:1,stars:{},coins:0,up:{cats:0,bat:0,speed:0,climb:0,grip:0,magnet:0,zoom:0},breeds:[0,1,2,3],lead:0,best:0,mus:1,sfx:1,tut:{},daily:{}},Nt=JSON.parse(JSON.stringify(_d)),ra=null,ix=()=>{try{return(ra?ra.data:localStorage).getItem(xd)}catch{return null}};function yd(i){ra=i&&i.data?i:null;try{let t=JSON.parse(ix()||"null");t&&(Object.assign(Nt,t),Nt.up={..._d.up,...t.up})}catch{}}function di(){try{(ra?ra.data:localStorage).setItem(xd,JSON.stringify(Nt))}catch{}}var Ge=null,vd=!1;async function Md(){if(!(/crazygames|1001juegos|onlinegame/.test(location.hostname+document.referrer)||/[?&]cg\b/.test(location.search)))return null;try{await new Promise((e,n)=>{let s=document.createElement("script");s.src="https://sdk.crazygames.com/crazygames-sdk-v3.js",s.onload=e,s.onerror=n,document.head.append(s),setTimeout(n,6e3)});let t=window.CrazyGames.SDK;return await t.init(),t.environment==="disabled"?null:(Ge=t,t.game.loadingStart&&t.game.loadingStart(),t)}catch{return null}}var bd=()=>{try{Ge&&Ge.game.loadingStop()}catch{}},ss=i=>{if(i!==vd){vd=i;try{Ge&&(i?Ge.game.gameplayStart():Ge.game.gameplayStop())}catch{}}},Sd=()=>{try{Ge&&Ge.game.happytime()}catch{}},Ed=()=>{try{return Ge&&Ge.user.systemInfo.locale||Ge&&Ge.user.systemInfo.countryCode&&navigator.language}catch{return null}},wd=()=>{try{return Ge&&Ge.user.systemInfo.device.type}catch{return null}},is=null;async function Td(){if(!Ge)return!1;if(is!==null)return is;try{is=!await Ge.ad.hasAdblock()}catch{is=!1}return is}var zl=(i,t)=>new Promise(e=>{if(!Ge)return e(!1);t(!0);let n=s=>{t(!1),e(s)};try{Ge.ad.requestAd(i,{adStarted(){},adFinished(){n(!0)},adError(){is=i==="rewarded"?!1:is,n(!1)}})}catch{n(!1)}});var Nh={fx:{meow:[[.1,.53],[.75,.99],[1.86,.87],[2.85,.67],[3.64,.42],[4.18,.28],[4.58,.73],[5.43,.66],[6.21,.71],[7.04,.8],[7.96,.69],[8.77,.77]],bark:[[9.66,.389],[10.169,.343],[10.632,.292]],whine:[[11.043,.501]],smash:[[11.665,.47],[12.255,.6],[12.975,.43]],tock:[[13.525,.12],[13.765,.08],[13.965,.1],[14.185,.17]],thud:[[14.475,.5],[15.095,.5]],bonk:[[15.715,.7],[16.535,.7]],crash:[[17.355,1.1],[18.575,1.3]],boom:[[19.995,2.44]],creak:[[22.555,2.071]],fall:[[24.746,2.727]],box:[[27.593,.75]],splash:[[28.463,.63],[29.213,.64]],join:[[29.973,.74],[30.833,.74],[31.693,.74]],combo:[[32.553,.7]],click:[[33.373,.15]],power:[[33.643,1.075]],zoom:[[34.838,.966]],gold:[[35.924,1.81]],newcat:[[37.854,1.73]],catch:[[39.704,1.12]],win:[[40.944,2.87]],tada:[[43.934,2.4]],lose:[[46.454,2.42]],wow:[[48.994,.426]],boing:[[49.54,.389]],tick:[[50.049,.12]]},chase:27.82608,neon:34.28571,snow:36.92308,metro:30};var Ad=["chase","neon","snow","chase","metro"],Rd={meow:.085,tock:.05,thud:.07,smash:.09,splash:.09,crash:.12,boing:.15,join:.18,bark:.2,creak:.8,wow:.2},ax={meow:.5,join:.5,bark:.85,boom:1,crash:.75,tock:.5,thud:.6,smash:.45,click:.5,combo:.55,power:.6,splash:.35,creak:.7,fall:.8,win:.85,tada:.7,lose:.7,wow:.35,boing:.55,zoom:.8,box:.75,bonk:.8,gold:.8,newcat:.8,catch:.7,whine:.7},Bl=class{constructor(t){this.s=t,this.last={},this.cur=null,this.want=null,this.lv=.3,this.buf={},this.n=0}start(){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t;this.out=e.createDynamicsCompressor(),this.out.threshold.value=-14,this.out.ratio.value=5,this.out.connect(e.destination),this.fx=e.createGain(),this.fx.connect(this.out),this.mu=e.createGain(),this.mu.connect(this.out),this.apply(),this.get("fx"),this.want&&this.world(this.want.i)}async get(t){return this.buf[t]?this.buf[t]:this.buf[t]=(async()=>{try{let e=await(await fetch("snd/"+t+".m4a")).arrayBuffer(),n=await new Promise((s,r)=>this.c.decodeAudioData(e,s,r));return this.buf["_"+t]=n,n}catch{return null}})()}unlock(){this.c||this.start(),this.c&&this.c.state!=="running"&&!this.asleep&&this.c.resume().catch(()=>{})}apply(){if(!this.c)return;let t=this.c.currentTime;this.fx.gain.setTargetAtTime(this.s.sfx?.9:0,t,.03),this.mu.gain.setTargetAtTime(this.s.mus?.5:0,t,.08)}sleep(t){this.asleep=t,this.c&&(t?this.c.suspend().catch(()=>{}):this.c.resume().catch(()=>{}))}play(t,e=1,n){let s=this.buf._fx,r=Nh.fx[t];if(!s||!r||!this.s.sfx)return;let a=this.c,o=a.currentTime;if(o-(this.last[t]||-9)<(Rd[t]||.03)||this.n>22)return;this.last[t]=o;let l=r[Math.random()*r.length|0],c=a.createBufferSource(),h=a.createGain();c.buffer=s,c.playbackRate.value=(n||1)*(t==="meow"?.92+Math.random()*.42:Rd[t]?.92+Math.random()*.18:1),h.gain.value=e*(ax[t]??.7),c.connect(h),h.connect(this.fx),c.start(o,l[0],l[1]),this.n++,c.onended=()=>{this.n--,h.disconnect()}}async world(t){if(this.want={i:t},!this.c)return;let e=Ad[t%Ad.length];if(this.cur&&this.cur.n===e)return;let n=this.cur,s=this.cur={n:e},[r,a]=await Promise.all([this.get(e+"_a"),this.get(e+"_b")]);if(this.cur!==s||!r||!a)return;let o=this.c,l=o.currentTime+.06;n&&n.g&&(n.g.gain.setTargetAtTime(0,l,.25),setTimeout(()=>{try{n.a.stop(),n.b.stop()}catch{}},1500)),s.g=o.createGain(),s.g.gain.value=1,s.g.connect(this.mu);let c=(h,f)=>{let u=o.createBufferSource(),d=o.createGain();return u.buffer=h,u.loop=!0,u.loopStart=.1,u.loopEnd=.1+Nh[e],d.gain.value=f,u.connect(d),d.connect(s.g),u.start(l,.1),[u,d]};[s.a,s.ga]=c(r,1),[s.b,s.gb]=c(a,0)}level(t,e,n){if(!this.c)return;let s=this.c.currentTime;this.cur&&this.cur.gb&&Math.abs(t-this.lv)>.03&&(this.lv=t,this.cur.gb.gain.setTargetAtTime(Math.max(0,t-.12)*1.05,s,.6),this.cur.ga.gain.setTargetAtTime(1-.35*t,s,.6)),n&&s-(this.tk||0)>1&&(this.tk=s,this.play("tick",.8)),this.s.sfx&&t>.1&&s>(this.nm||0)&&(this.nm=s+.7+Math.random()*2.2,this.play("meow",.28))}};function Cd(i){let t=i.C,e=[],n={};for(let a of t.strays){if(a.y>.5&&!t.gates.some(l=>l.z<-a.z+9&&Math.abs(-a.z+l.z)<9))continue;n[a.g]=n[a.g]||{x:0,z:0,n:0,y:a.y};let o=n[a.g];o.x+=a.x,o.z+=a.z,o.n++}for(let a in n){let o=n[a];e.push({x:o.x/o.n,z:o.z/o.n,y:o.y})}for(let a of t.boxes)e.push({x:a.x,z:a.z,y:0,box:a});for(let a of t.towers)e.push({x:a.x,z:a.z+2.4,tower:a});e.sort((a,o)=>o.z-a.z);let s=0,r=0;return a=>{r+=i.dt;let o=i.herd;if(a.wall=!1,a.nx=a.nz=0,a.fish=!1,s<e.length){let h=e[s];if(h.tower){let d=h.tower;a.x=d.x,a.z=d.z+2.06,a.wall=!0,a.nz=1,a.y=6,(d.st===2||r>26)&&(s++,r=0,i.botlog&&i.botlog(["tower",d.need,d.n,r.toFixed(1)]));return}let f=Math.min(1,i.dt*5);a.x+=(h.x-a.x)*f,a.z+=(h.z-a.z)*f;let u=i.W.hRaw(a.x,a.z);a.y=u>-5?u:-.5,(Math.hypot(o.cx-h.x,o.cz-h.z)<3.2||r>14)&&(s++,r=0);return}let l=i.F,c=Math.min(1,i.dt*4);if(a.x+=(l.x-a.x)*c,a.z+=(l.z-a.z)*c,Math.hypot(l.x-a.x,l.z-a.z)<1)a.x=l.x,a.z=l.z,a.y=l.y,a.fish=!0;else{let h=i.W.hRaw(a.x,a.z);a.y=h>-5?h:-.5}}}var Jn=new URLSearchParams(location.search),ox=new V,oa=matchMedia("(pointer:coarse)").matches,Lt,qt,Me,Ee="load",ln=1,Ln=!1,aa=null,pi=null,Ld=!1,Js=0,as=()=>{let i=new Date;return i.getFullYear()*1e4+(i.getMonth()+1)*100+i.getDate()},Dh=(i,t)=>Math.round(60*Math.pow(1.62,t)/10)*10;async function lx(){let i=await Md();yd(i);let t=wd(),e=Jn.get("lang")||Ed()||navigator.language;gd(e);let n=t?t!=="desktop":oa&&Math.min(screen.width,screen.height)<900;Lt=new Ul(document.getElementById("c"),{low:n}),qt=new Ol(Li),Me=new Bl(Nt),Lt.on("snd",(l,c,h)=>Me.play(l,c,h)),Lt.on("pop",(l,c,h,f,u)=>qt.pop(l,c,h,f,u)),Lt.on("labels",l=>qt.labels(l)),Lt.on("end",hx),Lt.on("join",l=>{l>=3&&qt.toast("+"+l+" "+Xt("cats"),"#ffffff",1),Me.play("join",Math.min(1,.4+l*.05))}),Lt.on("combo",l=>{qt.toast(Xt("chaos")+" x"+l,["#ffd23f","#ff9a3c","#ff5d7a"][Math.min(2,l-2)],1),Me.play("combo",1,1+l*.06)}),Lt.on("toast",l=>{let c={timber:"#ff9a3c",zoom:"#ffd23f",tram:"#ff5d7a",dog:"#6affa0",hold:"#5ce0ff"}[l];qt.toast(Xt(l),c,l==="hold",l==="hold"?"66%":0),l==="timber"&&qt.hint(null),l==="zoom"&&document.getElementById("zf").classList.add("on")}),Lt.on("gold",()=>{let l=$n.map((c,h)=>h).filter(c=>!Nt.breeds.includes(c));if(l.length){let c=l[Math.random()*Math.min(4,l.length)|0];Nt.breeds.push(c),di(),setTimeout(()=>{Ee==="play"&&(Dd(!0),qt.newCat(c,Hl()),Me.play("newcat",1))},450)}else Lt.coins+=150,qt.toast(Xt("found"),"#ffd23f",1)}),addEventListener("resize",()=>{Lt.resize()}),addEventListener("orientationchange",()=>setTimeout(()=>Lt.resize(),200)),ux(),addEventListener("blur",()=>{Ee==="play"&&Lt.moved&&!Jn.has("bot")&&Li("pause")}),document.addEventListener("visibilitychange",()=>{document.hidden?(Ee==="play"&&Lt.moved&&Li("pause"),Me.sleep(!0)):Me.sleep(!1)}),Jn.has("dev")&&(window.G={g:Lt,ui:qt,save:Nt,act:Li,snd:Me,tick:Id,imgs:Hl,get mode(){return Ee}});let s=!Nt.tut.a&&Nt.max===1&&!Jn.has("menu");Jn.has("lv")&&Jn.has("dev")?rs(+Jn.get("lv")):s?rs(1):Oh(),Jn.has("bot")&&Jn.has("dev")&&(Lt.moved=!0,Lt.auto=Cd(Lt)),Lt.frame(1/60);let r=document.getElementById("ld");r.style.opacity=0,setTimeout(()=>r.remove(),450),bd();let a=performance.now(),o=l=>{requestAnimationFrame(o);let c=Math.max(0,Math.min(.1,(l-a)/1e3));a=l,!(Ld||window.G&&window.G.freeze)&&Id(c)};requestAnimationFrame(o)}var kl=0,Uh=0;function Id(i){if(Ee!=="pause"){if(Lt.frame(i),Ee==="play"||Ee==="end"){qt.frame(Lt,i,ox),Ee==="play"&&cx(i);let t=document.getElementById("zf");Lt.zoom<=0&&t.classList.contains("on")&&t.classList.remove("on"),Me.level(Math.min(1,Lt.herd.active/90)*(Ee==="play"?1:.4),Lt.herd.pile.on?Lt.herd.pile.Ht/10:0,Lt.bat<12&&Lt.moved&&Ee==="play")}if(kl+=i,Uh++,kl>2.5){let t=Uh/kl;kl=Uh=0,!document.hidden&&!Jn.has("dev")&&(t<43&&(Lt.q||1)>.55?(Lt.q=(Lt.q||1)*.82,Lt.resize()):t<30&&Lt.r.shadowMap.enabled&&(Lt.r.shadowMap.enabled=!1,Lt.scene.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})))}}}var Nd=()=>({up:Nt.up,breeds:Nt.breeds,lead:Nt.lead});function rs(i,t){ln=i,Ln=!!t;let e=i;t&&(e=ia(8+as()%9),e.seed=as(),e.theme=as()%5,e.n=12),Lt.auto=null,Lt.done=!1,Lt.won=!1,Js=0,Lt.load(e,Nd()),qt.labels(Lt.C.labels),Ee="play",qt.show("hud"),qt.lvE.textContent=t?Xt("daily"):Xt("level")+" "+i,Me.world(Lt.plan.theme),ss(!0),gn={},Nt.tut.a||(qt.hand.innerHTML=oa?de.hand:de.mouse,qt.hand.classList.add("on")),qt.hint(i===1||!Nt.tut.a?Xt(oa?"h1t":"h1"):null)}var gn={};function cx(i){let t=Lt.herd;if(gn.t=(gn.t||0)+i,Lt.moved&&!gn.m&&(gn.m=1,qt.hand.classList.remove("on"),Nt.tut.a=1,ln===1&&!Ln?qt.hint(Xt("h2"),5e3):qt.hint(null)),!Lt.moved)return;let e=Math.abs(t.cz-Lt.F.z)<13;if(e&&Lt.F.st===0?t.active>=Lt.F.need?(ln<4||gn.t>90)&&!t.pile.on?qt.hint(Xt("h3")):ln<4&&t.pile.on&&qt.hint(Xt("h4")):(gn.n1===void 0||gn.t-gn.n1>9)&&(gn.n1=gn.t,qt.hint(Xt("h5"),4e3)):gn.near&&qt.hint(null),gn.near=e&&Lt.F.st===0,!e){for(let n of Lt.C.gates)!n.told&&Math.abs(t.cz-n.z)<10&&t.cz>n.z&&(n.told=1,ln<=4&&qt.hint(Xt("hw"),4500));for(let n of Lt.C.towers)!n.told&&Math.abs(t.cz-n.z)<12&&(n.told=1,ln<=5&&qt.hint(Xt("ht"),4500));for(let n of Lt.C.dogs)!Nt.tut.d&&Math.abs(t.cz-n.z)<16&&(Nt.tut.d=1,qt.hint(Xt("hd"),4e3));Lt.zoomC>=1&&!Nt.tut.z&&(Nt.tut.z=1,qt.hint(Xt(oa?"hzt":"hz"),4500))}}function Oh(){Ee="menu",ss(!1),ln=Nt.lv,Ln=!1,Lt.auto=null,Lt.done=!1,Lt.won=!1,Lt.load(ia(Math.max(2,Nt.lv)),{...Nd(),up:{...Nt.up,cats:8}},!0),qt.showMenu(Nt,as()),Me.world(Lt.plan.theme),Me.level(.25,0,!1)}function Dd(i){Ee="pause",ss(!1),i||qt.pause(Nt),Me.level(.1,0,!1)}function hx(i){Ee="end",ss(!1),pi=i;let t=i.height>Nt.best+.05&&i.height>3;i.height>Nt.best&&(Nt.best=Math.round(i.height*10)/10),Nt.coins+=i.coins+i.bonus,i.win&&(Ln?Nt.daily={d:as()}:(Nt.stars[ln]=Math.max(Nt.stars[ln]||0,i.stars),Nt.max=Math.max(Nt.max,ln+1),Nt.lv=ln+1),i.stars===3&&Sd()),di(),setTimeout(async()=>{let e=await Td();Ee==="end"&&(qt.hint(null),qt.show("over"),qt.end(i,Nt,{rec:t,ad:e&&!Js,daily:Ln}),Me.play(i.win?"tada":"lose",1))},i.win?900:700)}var Fh=i=>{Ld=i,Me.sleep(i)};async function Li(i,t){switch(i){case"click":Me.unlock(),Me.play("click",1);break;case"play":rs(Nt.lv);break;case"daily":rs(12,!0);break;case"lv":Nt.lv=+t,qt.close(),rs(+t);break;case"pause":Ee==="play"&&Dd();break;case"resume":qt.close(),Ee="play",ss(!0),Lt.moved&&!oa&&(Lt.locked=null);break;case"zoom":Ee==="play"&&Lt.zoomies();break;case"retry":qt.close(),rs(Ln?12:ln,Ln);break;case"home":qt.close(),Oh();break;case"next":if(qt.close(),Ln){Oh();break}ln>=3&&await zl("midgame",Fh),rs(ln+1);break;case"dbl":await zl("rewarded",Fh)?(Js=1,Nt.coins+=pi.coins+pi.bonus,pi.coins*=2,pi.bonus*=2,di(),Me.play("gold",1)):Js=1,qt.end(pi,Nt,{ad:!1,daily:Ln});break;case"more":await zl("rewarded",Fh)?(Js=1,Nt.coins-=pi.coins,qt.close(),Lt.done=!1,Lt.state="play",Lt.bat=30,Ee="play",qt.show("hud"),ss(!0)):(Js=1,qt.end(pi,Nt,{ad:!1,daily:Ln}));break;case"shop":qt.shop(Nt,Dh,Ee==="menu"?"closeMenu":"back");break;case"back":qt.end(pi,Nt,{ad:!1,daily:Ln});break;case"buy":{let e=Dh(t,Nt.up[t]);Nt.coins>=e&&Nt.up[t]<8&&(Nt.coins-=e,Nt.up[t]++,di(),Me.play("power",1),qt.shop(Nt,Dh,Ee==="menu"?"closeMenu":"back"));break}case"album":qt.album(Nt,Hl());break;case"lead":Nt.lead=+t,di(),Me.play("meow",1),qt.album(Nt,Hl()),Lt.herd.setBreed(0,+t);break;case"map":qt.map(Nt);break;case"closeMenu":qt.close(),qt.showMenu(Nt,as());break;case"mus":Nt.mus=Nt.mus?0:1,di(),Me.apply(),Pd();break;case"sfx":Nt.sfx=Nt.sfx?0:1,di(),Me.apply(),Pd();break}}var Pd=()=>{Ee==="menu"?qt.showMenu(Nt,as()):qt.pause(Nt)};function ux(){let i=document.getElementById("c"),t=(a,o=0)=>Lt.touch(a.clientX/innerWidth*2-1,-((a.clientY-o)/innerHeight*2-1)),e=()=>Math.min(90,innerHeight*.1),n=null,s=()=>Ee==="play";addEventListener("pointermove",a=>{s()&&(a.pointerType==="mouse"?t(a):a.pointerId===n&&t(a,e()))}),i.addEventListener("pointerdown",a=>{if(Me.unlock(),!!s()){if(a.pointerType==="mouse"){t(a);return}n=a.pointerId,t(a,e())}});let r=a=>{Me.unlock(),a.pointerId===n&&(n=null,s()&&Lt.release())};addEventListener("pointerup",r),addEventListener("pointercancel",r),addEventListener("touchend",()=>Me.unlock()),addEventListener("contextmenu",a=>a.preventDefault()),document.addEventListener("gesturestart",a=>a.preventDefault()),addEventListener("wheel",a=>{(!a.target.closest||!a.target.closest(".grid"))&&a.preventDefault()},{passive:!1}),addEventListener("keydown",a=>{if(Me.unlock(),a.code==="Space")a.preventDefault(),Ee==="menu"&&!qt.over.classList.contains("on")?Li("play"):Li("zoom");else if(a.code==="KeyP"||a.code==="Escape")Ee==="play"?Li("pause"):Ee==="pause"&&Li("resume");else if(a.code==="KeyM"){let o=Nt.mus||Nt.sfx?0:1;Nt.mus=Nt.sfx=o,di(),Me.apply()}else["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(a.code)&&a.preventDefault()})}function Hl(){if(aa)return aa;let i=260,t=210,e=new Gi,n=new Be(26,i/t,.1,20);n.position.set(.8,1.05,2.3),n.lookAt(0,.5,.05),e.add(new $i(16777215,14198916,1.7));let s=new Zi(16773336,2.4);s.position.set(2,4,3),e.add(s);let r=wl(!1),a={time:{value:.4},rim:{value:new Gt(.5,.45,.4)}},o=new ri(r,Tl(a),1),l=new le,c=(y,S)=>r.setAttribute(y,new un(new Float32Array(S),S.length));o.frustumCulled=!1,e.add(o),l.makeRotationY(.15),o.setMatrixAt(0,l);let h=new tn(i,t,{samples:4,colorSpace:Le}),f=new Uint8Array(i*t*4),u=document.createElement("canvas");u.width=i,u.height=t;let d=u.getContext("2d"),x=new Gt;aa=[];let v=Lt.r,p=v.toneMapping,m=v.shadowMap.enabled;for(let[y,S]of $n.entries()){c("aAnim",[1,0,0,.31]),c("aCol",x.set(S[1]).toArray()),c("aCol2",x.set(S[2]).toArray()),c("aEye",x.set(S[4]).toArray()),c("aMisc",[S[3],0,1]),v.setRenderTarget(h),v.setClearColor(0,0),v.clear(),v.render(e,n),v.readRenderTargetPixels(h,0,0,i,t,f);let M=d.createImageData(i,t);for(let A=0;A<t;A++)M.data.set(f.subarray((t-1-A)*i*4,(t-A)*i*4),A*i*4);d.putImageData(M,0,0),aa.push(u.toDataURL())}return v.setRenderTarget(null),h.dispose(),r.dispose(),aa}lx();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
