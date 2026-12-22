(()=>{var xc=0,Xo=1,_c=2;var Yo=1,vc=2,Sn=3,Fn=0,ze=1,qe=2,Hn=0,pi=1,$o=2,Zo=3,Ko=4,Jr=5,Qn=100,yc=101,Mc=102,bc=103,Sc=104,wc=200,jr=201,Tc=202,Ec=203,Ar=204,$i=205,Ac=206,Cc=207,Rc=208,Ic=209,Pc=210,Lc=211,Dc=212,Uc=213,Nc=214,Qr=0,ta=1,ea=2,mi=3,na=4,ia=5,sa=6,ra=7,Jo=0,Fc=1,zc=2,Gn=0,Oc=1,kc=2,Bc=3,Vc=4,Hc=5,Gc=6,Wc=7;var jo=300,bi=301,Si=302,aa=303,oa=304,Ws=306,Zi=1e3,jn=1001,Cr=1002,Ve=1003,qc=1004;var qs=1005;var sn=1006,la=1007;var wn=1008;var un=1009,Qo=1010,tl=1011,ss=1012,ca=1013,ii=1014,dn=1015,si=1016,ha=1017,ua=1018,rs=1020,el=35902,nl=35899,il=1021,sl=1022,He=1023,Ki=1026,as=1027,rl=1028,da=1029,al=1030,fa=1031;var pa=1033,Xs=33776,Ys=33777,$s=33778,Zs=33779,ma=35840,ga=35841,xa=35842,_a=35843,va=36196,ya=37492,Ma=37496,ba=37808,Sa=37809,wa=37810,Ta=37811,Ea=37812,Aa=37813,Ca=37814,Ra=37815,Ia=37816,Pa=37817,La=37818,Da=37819,Ua=37820,Na=37821,Fa=36492,za=36494,Oa=36495,ka=36283,Ba=36284,Va=36285,Ha=36286;var ws=2300,Rr=2301,Er=2302,zo=2400,Oo=2401,ko=2402;var Xc=3200,Yc=3201;var $c=0,Zc=1,Wn="",nn="srgb",zn="srgb-linear",Ts="linear",se="srgb";var di=7680,ol=7681;var ll=517;var Bo=519,Kc=512,Jc=513,jc=514,cl=515,Qc=516,th=517,eh=518,nh=519,Vo=35044,wi=35048;var Xe="300 es",_n=2e3,Es=2001;var On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var po=Math.PI/180,Ir=180/Math.PI;function Ks(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function ru(s,t){return(s%t+t)%t}function mo(s,t,e){return(1-e)*s+e*t}function _s(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Yt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==p||c!==f||h!==g){let m=1-o,d=l*p+c*f+h*g+u*y,w=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let R=Math.sqrt(x),M=Math.atan2(R,d*w);m=Math.sin(m*M)/R,o=Math.sin(o*M)/R}let _=o*w;if(l=l*m+p*_,c=c*m+f*_,h=h*m+g*_,u=u*m+y*_,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-o*f,t[e+2]=c*g+h*f+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),p=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},go=new H,Jl=new kn,Gt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],y=i[0],m=i[3],d=i[6],w=i[1],x=i[4],_=i[7],R=i[2],M=i[5],A=i[8];return r[0]=a*y+o*w+l*R,r[3]=a*m+o*x+l*M,r[6]=a*d+o*_+l*A,r[1]=c*y+h*w+u*R,r[4]=c*m+h*x+u*M,r[7]=c*d+h*_+u*A,r[2]=p*y+f*w+g*R,r[5]=p*m+f*x+g*M,r[8]=p*d+f*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,g=e*u+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(i*c-h*n)*y,t[2]=(o*n-i*a)*y,t[3]=p*y,t[4]=(h*e-i*l)*y,t[5]=(i*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xo.makeScale(t,e)),this}rotate(t){return this.premultiply(xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xo=new Gt;function hl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function As(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ih(){let s=As("canvas");return s.style.display="block",s}var jl={};function Ji(s){s in jl||(jl[s]=!0,console.warn(s))}function sh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ql=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function au(){let s={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Ts:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zn]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:Ql,fromXYZ:tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Ql,fromXYZ:tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),s}var Qt=au();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ni,Pr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=As("canvas")),Ni.width=t.width,Ni.height=t.height;let i=Ni.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=As("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ou=0,ji=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_o(i[a].image)):r.push(_o(i[a]))}else r=_o(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _o(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lu=0,vo=new H,Ze=class s extends On{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=jn,i=jn,r=sn,a=wn,o=He,l=un,c=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Ks(),this.name="",this.source=new ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=jo;Ze.DEFAULT_ANISOTROPY=1;var re=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(f+1)/2,R=(d+1)/2,M=(h+p)/4,A=(u+y)/4,C=(g+m)/4;return x>_&&x>R?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=A/n):_>R?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=C/r),this.set(n,i,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-y)/w,this.z=(p-h)/w,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lr=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Ze(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ji(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Lr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cs=class extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dr=class extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),or.subVectors(this.max,vs),Fi.subVectors(t.a,vs),zi.subVectors(t.b,vs),Oi.subVectors(t.c,vs),qn.subVectors(zi,Fi),Xn.subVectors(Oi,zi),li.subVectors(Fi,Oi);let e=[0,-qn.z,qn.y,0,-Xn.z,Xn.y,0,-li.z,li.y,qn.z,0,-qn.x,Xn.z,0,-Xn.x,li.z,0,-li.x,-qn.y,qn.x,0,-Xn.y,Xn.x,0,-li.y,li.x,0];return!yo(e,Fi,zi,Oi,or)||(e=[1,0,0,0,1,0,0,0,1],!yo(e,Fi,zi,Oi,or))?!1:(lr.crossVectors(qn,Xn),e=[lr.x,lr.y,lr.z],yo(e,Fi,zi,Oi,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new H,new H,new H,new H,new H,new H,new H,new H],mn=new H,ar=new ti,Fi=new H,zi=new H,Oi=new H,qn=new H,Xn=new H,li=new H,vs=new H,or=new H,lr=new H,ci=new H;function yo(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ci.fromArray(s,r);let o=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cu=new ti,ys=new H,Mo=new H,Qi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Mo)),this.expandByPoint(ys.copy(t.center).sub(Mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pn=new H,bo=new H,cr=new H,Yn=new H,So=new H,hr=new H,wo=new H,Ur=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){bo.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(bo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=Yn.dot(this.direction),l=-Yn.dot(cr),c=Yn.lengthSq(),h=Math.abs(1-a*a),u,p,f,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let y=1/h;u*=y,p*=y,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(bo).addScaledVector(cr,p),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,i,r){So.subVectors(e,t),hr.subVectors(n,t),wo.crossVectors(So,hr);let a=this.direction.dot(wo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,t);let l=o*this.direction.dot(hr.crossVectors(Yn,hr));if(l<0)return null;let c=o*this.direction.dot(So.cross(Yn));if(c<0||l+c>a)return null;let h=-o*Yn.dot(wo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,p,f,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,p,f,g,y,m)}set(t,e,n,i,r,a,o,l,c,h,u,p,f,g,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),a=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-y*c,e[9]=-o*l,e[2]=y-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,y=c*u;e[0]=p+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,y=c*u;e[0]=p-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+y,e[1]=l*u,e[5]=y*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-y*u}else if(t.order==="XZY"){let p=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,n){let i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),$n.crossVectors(n,tn),$n.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),$n.crossVectors(n,tn)),$n.normalize(),ur.crossVectors(tn,$n),i[0]=$n.x,i[4]=ur.x,i[8]=tn.x,i[1]=$n.y,i[5]=ur.y,i[9]=tn.y,i[2]=$n.z,i[6]=ur.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],y=n[6],m=n[10],d=n[14],w=n[3],x=n[7],_=n[11],R=n[15],M=i[0],A=i[4],C=i[8],v=i[12],b=i[1],E=i[5],D=i[9],F=i[13],B=i[2],W=i[6],G=i[10],X=i[14],z=i[3],j=i[7],tt=i[11],ot=i[15];return r[0]=a*M+o*b+l*B+c*z,r[4]=a*A+o*E+l*W+c*j,r[8]=a*C+o*D+l*G+c*tt,r[12]=a*v+o*F+l*X+c*ot,r[1]=h*M+u*b+p*B+f*z,r[5]=h*A+u*E+p*W+f*j,r[9]=h*C+u*D+p*G+f*tt,r[13]=h*v+u*F+p*X+f*ot,r[2]=g*M+y*b+m*B+d*z,r[6]=g*A+y*E+m*W+d*j,r[10]=g*C+y*D+m*G+d*tt,r[14]=g*v+y*F+m*X+d*ot,r[3]=w*M+x*b+_*B+R*z,r[7]=w*A+x*E+_*W+R*j,r[11]=w*C+x*D+_*G+R*tt,r[15]=w*v+x*F+_*X+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],y=t[7],m=t[11],d=t[15];return g*(+r*l*u-i*c*u-r*o*p+n*c*p+i*o*f-n*l*f)+y*(+e*l*f-e*c*p+r*a*p-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+d*(-i*o*h-e*l*u+e*o*p+i*a*u-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],y=t[13],m=t[14],d=t[15],w=u*m*c-y*p*c+y*l*f-o*m*f-u*l*d+o*p*d,x=g*p*c-h*m*c-g*l*f+a*m*f+h*l*d-a*p*d,_=h*y*c-g*u*c+g*o*f-a*y*f-h*o*d+a*u*d,R=g*u*l-h*y*l-g*o*p+a*y*p+h*o*m-a*u*m,M=e*w+n*x+i*_+r*R;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=w*A,t[1]=(y*p*r-u*m*r-y*i*f+n*m*f+u*i*d-n*p*d)*A,t[2]=(o*m*r-y*l*r+y*i*c-n*m*c-o*i*d+n*l*d)*A,t[3]=(u*l*r-o*p*r-u*i*c+n*p*c+o*i*f-n*l*f)*A,t[4]=x*A,t[5]=(h*m*r-g*p*r+g*i*f-e*m*f-h*i*d+e*p*d)*A,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*d-e*l*d)*A,t[7]=(a*p*r-h*l*r+h*i*c-e*p*c-a*i*f+e*l*f)*A,t[8]=_*A,t[9]=(g*u*r-h*y*r-g*n*f+e*y*f+h*n*d-e*u*d)*A,t[10]=(a*y*r-g*o*r+g*n*c-e*y*c-a*n*d+e*o*d)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=R*A,t[13]=(h*y*i-g*u*i+g*n*p-e*y*p-h*n*m+e*u*m)*A,t[14]=(g*o*i-a*y*i-g*n*l+e*y*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*p+e*o*p)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,g=r*u,y=a*h,m=a*u,d=o*u,w=l*c,x=l*h,_=l*u,R=n.x,M=n.y,A=n.z;return i[0]=(1-(y+d))*R,i[1]=(f+_)*R,i[2]=(g-x)*R,i[3]=0,i[4]=(f-_)*M,i[5]=(1-(p+d))*M,i[6]=(m+w)*M,i[7]=0,i[8]=(g+x)*A,i[9]=(m-w)*A,i[10]=(1-(p+y))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ki.set(i[0],i[1],i[2]).length(),a=ki.set(i[4],i[5],i[6]).length(),o=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);let c=1/r,h=1/a,u=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=_n,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===_n)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Es)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=_n,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),f=-(n+i)/(n-i),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===_n)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Es)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ki=new H,gn=new Ie,hu=new H(0,0,0),uu=new H(1,1,1),$n=new H,ur=new H,tn=new H,ec=new Ie,nc=new kn,bn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nc.setFromEuler(this),this.setFromQuaternion(nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},du=0,ic=new H,Bi=new kn,Ln=new Ie,dr=new H,Ms=new H,fu=new H,pu=new kn,sc=new H(1,0,0),rc=new H(0,1,0),ac=new H(0,0,1),oc={type:"added"},mu={type:"removed"},Vi={type:"childadded",child:null},To={type:"childremoved",child:null},hn=class s extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new H,e=new bn,n=new kn,i=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Gt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(t,e){return Bi.setFromAxisAngle(t,e),this.quaternion.premultiply(Bi),this}rotateX(t){return this.rotateOnAxis(sc,t)}rotateY(t){return this.rotateOnAxis(rc,t)}rotateZ(t){return this.rotateOnAxis(ac,t)}translateOnAxis(t,e){return ic.copy(t).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sc,t)}translateY(t){return this.translateOnAxis(rc,t)}translateZ(t){return this.translateOnAxis(ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Ms,dr,this.up):Ln.lookAt(dr,Ms,this.up),this.quaternion.setFromRotationMatrix(Ln),i&&(Ln.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mu),To.child=t,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};hn.DEFAULT_UP=new H(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new H,Dn=new H,Eo=new H,Un=new H,Hi=new H,Gi=new H,lc=new H,Ao=new H,Co=new H,Ro=new H,Io=new re,Po=new re,Lo=new re,Jn=class s{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){xn.subVectors(i,e),Dn.subVectors(n,e),Eo.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Dn),l=xn.dot(Eo),c=Dn.dot(Dn),h=Dn.dot(Eo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Io.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Io.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,n),Lo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Io,r.x),a.addScaledVector(Po,r.y),a.addScaledVector(Lo,r.z),a}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),Dn.subVectors(t,e),xn.cross(Dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),xn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Hi.subVectors(i,n),Gi.subVectors(r,n),Ao.subVectors(t,n);let l=Hi.dot(Ao),c=Gi.dot(Ao);if(l<=0&&c<=0)return e.copy(n);Co.subVectors(t,i);let h=Hi.dot(Co),u=Gi.dot(Co);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Hi,a);Ro.subVectors(t,r);let f=Hi.dot(Ro),g=Gi.dot(Ro);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gi,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return lc.subVectors(r,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(lc,o);let d=1/(m+y+p);return a=y*d,o=p*d,e.copy(n).addScaledVector(Hi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Do(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=ru(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Qt.workingToColorSpace(ke.copy(this),t),Math.round(te(ke.r*255,0,255))*65536+Math.round(te(ke.g*255,0,255))*256+Math.round(te(ke.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ke.copy(this),e);let n=ke.r,i=ke.g,r=ke.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=nn){Qt.workingToColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,i=ke.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(fr);let n=mo(Zn.h,fr.h,e),i=mo(Zn.s,fr.s,e),r=mo(Zn.l,fr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Zt;Zt.NAMES=rh;var gu=0,gi=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=pi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ar,this.blendDst=$i,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ar&&(n.blendSrc=this.blendSrc),this.blendDst!==$i&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Is=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new H,pr=new Yt,xu=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vo,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vo&&(t.usage=this.usage),t}};var Ps=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},_u=0,cn=new Ie,Uo=new hn,Wi=new H,en=new ti,bs=new ti,Ue=new H,Fe=class s extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hl(t)?Ls:Ps)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(en.min,bs.min),en.expandByPoint(Ue),Ue.addVectors(en.max,bs.max),en.expandByPoint(Ue)):(en.expandByPoint(bs.min),en.expandByPoint(bs.max))}en.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(t,c),Ue.add(Wi)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new H,l[C]=new H;let c=new H,h=new H,u=new H,p=new Yt,f=new Yt,g=new Yt,y=new H,m=new H;function d(C,v,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(p),g.sub(p);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(E),o[C].add(y),o[v].add(y),o[b].add(y),l[C].add(m),l[v].add(m),l[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,v=w.length;C<v;++C){let b=w[C],E=b.start,D=b.count;for(let F=E,B=E+D;F<B;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new H,_=new H,R=new H,M=new H;function A(C){R.fromBufferAttribute(i,C),M.copy(R);let v=o[C];x.copy(v),x.sub(R.multiplyScalar(R.dot(v))).normalize(),_.crossVectors(M,v);let E=_.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,E)}for(let C=0,v=w.length;C<v;++C){let b=w[C],E=b.start,D=b.count;for(let F=E,B=E+D;F<B;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new Ee(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cc=new Ie,hi=new Ur,mr=new Qi,hc=new H,gr=new H,xr=new H,_r=new H,No=new H,vr=new H,uc=new H,yr=new H,ae=class extends hn{constructor(t=new Fe,e=new Is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(No.fromBufferAttribute(u,t),a?vr.addScaledVector(No,h):vr.addScaledVector(No.sub(e),h))}e.add(vr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(mr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(mr,hc)===null||hi.origin.distanceToSquared(hc)>(t.far-t.near)**2))&&(cc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(cc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=p.length;g<y;g++){let m=p[g],d=a[m.materialIndex],w=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,R=x;_<R;_+=3){let M=o.getX(_),A=o.getX(_+1),C=o.getX(_+2);i=Mr(this,d,t,n,c,h,u,M,A,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,d=y;m<d;m+=3){let w=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);i=Mr(this,a,t,n,c,h,u,w,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=p.length;g<y;g++){let m=p[g],d=a[m.materialIndex],w=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,R=x;_<R;_+=3){let M=_,A=_+1,C=_+2;i=Mr(this,d,t,n,c,h,u,M,A,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,d=y;m<d;m+=3){let w=m,x=m+1,_=m+2;i=Mr(this,a,t,n,c,h,u,w,x,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function vu(s,t,e,n,i,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Fn,o),l===null)return null;yr.copy(o),yr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(yr);return c<e.near||c>e.far?null:{distance:c,point:yr.clone(),object:s}}function Mr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,gr),s.getVertexPosition(l,xr),s.getVertexPosition(c,_r);let h=vu(s,t,e,n,gr,xr,_r,uc);if(h){let u=new H;Jn.getBarycoord(uc,gr,xr,_r,u),i&&(h.uv=Jn.getInterpolatedAttribute(i,o,l,c,u,new Yt)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,l,c,u,new Yt)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new H,materialIndex:0};Jn.getNormal(gr,xr,_r,p.normal),h.face=p,h.barycoord=u}return h}var ts=class s extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(y,m,d,w,x,_,R,M,A,C,v){let b=_/A,E=R/C,D=_/2,F=R/2,B=M/2,W=A+1,G=C+1,X=0,z=0,j=new H;for(let tt=0;tt<G;tt++){let ot=tt*E-F;for(let xt=0;xt<W;xt++){let Ft=xt*b-D;j[y]=Ft*w,j[m]=ot*x,j[d]=B,c.push(j.x,j.y,j.z),j[y]=0,j[m]=0,j[d]=M>0?1:-1,h.push(j.x,j.y,j.z),u.push(xt/A),u.push(1-tt/C),X+=1}}for(let tt=0;tt<C;tt++)for(let ot=0;ot<A;ot++){let xt=p+ot+W*tt,Ft=p+ot+W*(tt+1),Wt=p+(ot+1)+W*(tt+1),kt=p+(ot+1)+W*tt;l.push(xt,Ft,kt),l.push(Ft,Wt,kt),z+=6}o.addGroup(f,z,v),f+=z,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ti(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(s){let t={};for(let e=0;e<s.length;e++){let n=Ti(s[e]);for(let i in n)t[i]=n[i]}return t}function yu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ul(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var ah={clone:Ti,merge:Ge},Mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ti(t.uniforms),this.uniformsGroups=yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},xi=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new H,dc=new Yt,fc=new Yt,Be=class extends xi{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,dc,fc),e.subVectors(fc,dc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qi=-90,Xi=1,Nr=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Be(qi,Xi,t,e);i.layers=this.layers,this.add(i);let r=new Be(qi,Xi,t,e);r.layers=this.layers,this.add(r);let a=new Be(qi,Xi,t,e);a.layers=this.layers,this.add(a);let o=new Be(qi,Xi,t,e);o.layers=this.layers,this.add(o);let l=new Be(qi,Xi,t,e);l.layers=this.layers,this.add(l);let c=new Be(qi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ds=class extends Ze{constructor(t=[],e=bi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fr=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ds(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ts(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Hn});r.uniforms.tEquirect.value=e;let a=new ae(i,r),o=e.minFilter;return e.minFilter===wn&&(e.minFilter=sn),new Nr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},fi=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Su={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Su)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var _i=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var vi=class extends Ze{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ve,h=Ve,u,p){super(null,a,o,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Fo=new H,wu=new H,Tu=new Gt,Mn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Fo.subVectors(n,e).cross(wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tu.getNormalMatrix(t),i=this.coplanarPoint(Fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new Qi,Eu=new Yt(.5,.5),br=new H,Us=class{constructor(t=new Mn,e=new Mn,n=new Mn,i=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],y=r[9],m=r[10],d=r[11],w=r[12],x=r[13],_=r[14],R=r[15];if(i[0].setComponents(c-a,f-h,d-g,R-w).normalize(),i[1].setComponents(c+a,f+h,d+g,R+w).normalize(),i[2].setComponents(c+o,f+u,d+y,R+x).normalize(),i[3].setComponents(c-o,f-u,d-y,R-x).normalize(),n)i[4].setComponents(l,p,m,_).normalize(),i[5].setComponents(c-l,f-p,d-m,R-_).normalize();else if(i[4].setComponents(c-l,f-p,d-m,R-_).normalize(),e===_n)i[5].setComponents(c+l,f+p,d+m,R+_).normalize();else if(e===Es)i[5].setComponents(l,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){ui.center.set(0,0,0);let e=Eu.distanceTo(t.center);return ui.radius=.7071067811865476+e,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(br.x=i.normal.x>0?t.max.x:t.min.x,br.y=i.normal.y>0?t.max.y:t.min.y,br.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends Ze{constructor(t,e,n=ii,i,r,a,o=Ve,l=Ve,c,h=Ki,u=1){if(h!==Ki&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fs=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zr=class s extends Fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let x=new H,_=new H,R=new H;for(let M=0;M<e.length;M+=3)f(e[M+0],x),f(e[M+1],_),f(e[M+2],R),l(x,_,R,w)}function l(w,x,_,R){let M=R+1,A=[];for(let C=0;C<=M;C++){A[C]=[];let v=w.clone().lerp(_,C/M),b=x.clone().lerp(_,C/M),E=M-C;for(let D=0;D<=E;D++)D===0&&C===M?A[C][D]=v:A[C][D]=v.clone().lerp(b,D/E)}for(let C=0;C<M;C++)for(let v=0;v<2*(M-C)-1;v++){let b=Math.floor(v/2);v%2===0?(p(A[C][b+1]),p(A[C+1][b]),p(A[C][b])):(p(A[C][b+1]),p(A[C+1][b+1]),p(A[C+1][b]))}}function c(w){let x=new H;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(w),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){let w=new H;for(let x=0;x<r.length;x+=3){w.x=r[x+0],w.y=r[x+1],w.z=r[x+2];let _=m(w)/2/Math.PI+.5,R=d(w)/Math.PI+.5;a.push(_,1-R)}g(),u()}function u(){for(let w=0;w<a.length;w+=6){let x=a[w+0],_=a[w+2],R=a[w+4],M=Math.max(x,_,R),A=Math.min(x,_,R);M>.9&&A<.1&&(x<.2&&(a[w+0]+=1),_<.2&&(a[w+2]+=1),R<.2&&(a[w+4]+=1))}}function p(w){r.push(w.x,w.y,w.z)}function f(w,x){let _=w*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){let w=new H,x=new H,_=new H,R=new H,M=new Yt,A=new Yt,C=new Yt;for(let v=0,b=0;v<r.length;v+=9,b+=6){w.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),M.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),C.set(a[b+4],a[b+5]),R.copy(w).add(x).add(_).divideScalar(3);let E=m(R);y(M,b+0,w,E),y(A,b+2,x,E),y(C,b+4,_,E)}}function y(w,x,_,R){R<0&&w.x===1&&(a[x]=w.x-1),_.x===0&&_.z===0&&(a[x]=R/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};function Au(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=oh(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Lu(s,t,r,e)),s.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=e;p<i;p+=e){let f=s[p],g=s[p+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return zs(r,a,e,o,l,c,0),a}function oh(s,t,e,n,i){let r;if(i===Gu(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=pc(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=pc(a/n|0,s[a],s[a+1],r);return r&&ns(r,r.next)&&(ks(r),r=r.next),r}function yi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ns(e,e.next)||be(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&zu(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ru(s,n,i,r):Cu(s)){t.push(l.i,s.i,c.i),ks(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Iu(yi(s),t),zs(s,t,e,n,i,r,2)):a===2&&Pu(s,t,e,n,i,r):zs(yi(s),t,e,n,i,r,1);break}}}function Cu(s){let t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),p=Math.max(i,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&Ss(i,o,r,l,a,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ru(s,t,e,n){let i=s.prev,r=s,a=s.next;if(be(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,p=a.y,f=Math.min(o,l,c),g=Math.min(h,u,p),y=Math.max(o,l,c),m=Math.max(h,u,p),d=Ho(f,g,t,e,n),w=Ho(y,m,t,e,n),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=d&&_&&_.z<=w;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Ss(o,h,l,u,c,p,x.x,x.y)&&be(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Ss(o,h,l,u,c,p,_.x,_.y)&&be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=d;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Ss(o,h,l,u,c,p,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=w;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Ss(o,h,l,u,c,p,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Iu(s,t){let e=s;do{let n=e.prev,i=e.next.next;!ns(n,i)&&ch(n,e,e.next,i)&&Os(n,i)&&Os(i,n)&&(t.push(n.i,e.i,i.i),ks(e),ks(e.next),e=s=i),e=e.next}while(e!==s);return yi(e)}function Pu(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bu(a,o)){let l=hh(a,o);a=yi(a,a.next),l=yi(l,l.next),zs(a,t,e,n,i,r,0),zs(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Lu(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=oh(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ku(c))}i.sort(Du);for(let r=0;r<i.length;r++)e=Uu(i[r],e);return e}function Du(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Uu(s,t){let e=Nu(s,t);if(!e)return t;let n=hh(e,s);return yi(n,n.next),yi(e,e.next)}function Nu(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(ns(s,e))return e;do{if(ns(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lh(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Os(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Fu(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Fu(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function zu(s,t,e,n){let i=s;do i.z===0&&(i.z=Ho(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ou(i)}function Ou(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Ho(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function ku(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function lh(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Ss(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&lh(s,t,e,n,i,r,a,o)}function Bu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Vu(s,t)&&(Os(s,t)&&Os(t,s)&&Hu(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||ns(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ns(s,t){return s.x===t.x&&s.y===t.y}function ch(s,t,e,n){let i=wr(be(s,t,e)),r=wr(be(s,t,n)),a=wr(be(e,n,s)),o=wr(be(e,n,t));return!!(i!==r&&a!==o||i===0&&Sr(s,e,t)||r===0&&Sr(s,n,t)||a===0&&Sr(e,s,n)||o===0&&Sr(e,t,n))}function Sr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function wr(s){return s>0?1:s<0?-1:0}function Vu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ch(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Os(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function Hu(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function hh(s,t){let e=Go(s.i,s.x,s.y),n=Go(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pc(s,t,e,n){let i=Go(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ks(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Go(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gu(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Wo=class{static triangulate(t,e,n=2){return Au(t,e,n)}},Bs=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];mc(t),gc(n,t);let a=t.length;e.forEach(mc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,gc(n,e[l]);let o=Wo.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function mc(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function gc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Vs=class s extends zr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var rn=class s extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,p=e/l,f=[],g=[],y=[],m=[];for(let d=0;d<h;d++){let w=d*p-a;for(let x=0;x<c;x++){let _=x*u-r;g.push(_,-w,0),y.push(0,0,1),m.push(x/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let x=w+c*d,_=w+c*(d+1),R=w+1+c*(d+1),M=w+1+c*d;f.push(x,_,M),f.push(_,R,M)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Hs=class s extends Fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,p=new H,f=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let w=[],x=d/n,_=0;d===0&&a===0?_=.5/e:d===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let M=R/e;u.x=-t*Math.cos(i+M*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+M*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),m.push(M+_,1-x),w.push(c++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){let x=h[d][w+1],_=h[d][w],R=h[d+1][w],M=h[d+1][w+1];(d!==0||a>0)&&f.push(x,_,M),(d!==n-1||l<Math.PI)&&f.push(_,R,M)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var is=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Or=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kr=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Mi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Br=class extends Mi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zo,endingEnd:zo}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oo:r=t,o=2*e-n;break;case ko:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oo:a=t,l=2*n-e;break;case ko:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),y=g*g,m=y*g,d=-p*m+2*p*y-p*g,w=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,x=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+w*a[c+R]+x*a[l+R]+_*a[u+R];return r}},Vr=class extends Mi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Hr=class extends Mi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},an=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Br(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case Er:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return Er}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Wu(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Er,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[p+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Rr;var ei=class extends an{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=ws;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends an{constructor(t,e,n,i){super(t,e,n,i)}};Gr.prototype.ValueTypeName="color";var Wr=class extends an{constructor(t,e,n,i){super(t,e,n,i)}};Wr.prototype.ValueTypeName="number";var qr=class extends Mi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gs=class extends an{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new qr(this.times,this.values,this.getValueSize(),t)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends an{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=ws;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends an{constructor(t,e,n,i){super(t,e,n,i)}};Xr.prototype.ValueTypeName="vector";var Yr=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},uh=new Yr,$r=class{constructor(t){this.manager=t!==void 0?t:uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends xi{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Vn=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Kr=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var dl="\\[\\]\\.:\\/",qu=new RegExp("["+dl+"]","g"),fl="[^"+dl+"]",Xu="[^"+dl.replace("\\.","")+"]",Yu=/((?:WC+[\/:])*)/.source.replace("WC",fl),$u=/(WCOD+)?/.source.replace("WCOD",Xu),Zu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),Ku=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),Ju=new RegExp("^"+Yu+$u+Zu+Ku+"$"),ju=["material","materials","bones","map"],qo=class{constructor(t,e,n){let i=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qu,"")}static parseTrackName(t){let e=Ju.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ju.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=qo;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gg=new Float32Array(1);function pl(s,t,e,n){let i=Qu(n);switch(e){case il:return s*t;case rl:return s*t/i.components*i.byteLength;case da:return s*t/i.components*i.byteLength;case al:return s*t*2/i.components*i.byteLength;case fa:return s*t*2/i.components*i.byteLength;case sl:return s*t*3/i.components*i.byteLength;case He:return s*t*4/i.components*i.byteLength;case pa:return s*t*4/i.components*i.byteLength;case Xs:case Ys:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $s:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ga:case _a:return Math.max(s,16)*Math.max(t,8)/4;case ma:case xa:return Math.max(s,8)*Math.max(t,8)/2;case va:case ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case wa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fa:case za:case Oa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ka:case Ba:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Va:case Ha:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qu(s){switch(s){case un:case Qo:return{byteLength:1,components:1};case ss:case tl:case si:return{byteLength:2,components:1};case ha:case ua:return{byteLength:2,components:4};case ii:case ca:case dn:return{byteLength:4,components:1};case el:case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ed(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,u[p]=y)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,id=`#ifdef USE_ALPHAHASH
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
#endif`,sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ld=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,md=`#ifdef USE_IRIDESCENCE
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
#endif`,gd=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Td=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ad=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,$d=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,tf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ef=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,df=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Vf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$f=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,up=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,_p=`#define LAMBERT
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
}`,vp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,yp=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Sp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wp=`#define PHONG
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
}`,Tp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ep=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Cp=`#define TOON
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
}`,Rp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ip=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Up=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:nd,alphahash_pars_fragment:id,alphamap_fragment:sd,alphamap_pars_fragment:rd,alphatest_fragment:ad,alphatest_pars_fragment:od,aomap_fragment:ld,aomap_pars_fragment:cd,batching_pars_vertex:hd,batching_vertex:ud,begin_vertex:dd,beginnormal_vertex:fd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:gd,clipping_planes_fragment:xd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:vd,clipping_planes_vertex:yd,color_fragment:Md,color_pars_fragment:bd,color_pars_vertex:Sd,color_vertex:wd,common:Td,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:Ad,displacementmap_pars_vertex:Cd,displacementmap_vertex:Rd,emissivemap_fragment:Id,emissivemap_pars_fragment:Pd,colorspace_fragment:Ld,colorspace_pars_fragment:Dd,envmap_fragment:Ud,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Fd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:$d,envmap_vertex:Od,fog_vertex:kd,fog_pars_vertex:Bd,fog_fragment:Vd,fog_pars_fragment:Hd,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Wd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Xd,lights_pars_begin:Yd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Kd,lights_phong_fragment:Jd,lights_phong_pars_fragment:jd,lights_physical_fragment:Qd,lights_physical_pars_fragment:tf,lights_fragment_begin:ef,lights_fragment_maps:nf,lights_fragment_end:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:hf,map_particle_fragment:uf,map_particle_pars_fragment:df,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:xf,morphtarget_pars_vertex:_f,morphtarget_vertex:vf,normal_fragment_begin:yf,normal_fragment_maps:Mf,normal_pars_fragment:bf,normal_pars_vertex:Sf,normal_vertex:wf,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:Rf,opaque_fragment:If,packing:Pf,premultiplied_alpha_fragment:Lf,project_vertex:Df,dithering_fragment:Uf,dithering_pars_fragment:Nf,roughnessmap_fragment:Ff,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Of,shadowmap_pars_vertex:kf,shadowmap_vertex:Bf,shadowmask_pars_fragment:Vf,skinbase_vertex:Hf,skinning_pars_vertex:Gf,skinning_vertex:Wf,skinnormal_vertex:qf,specularmap_fragment:Xf,specularmap_pars_fragment:Yf,tonemapping_fragment:$f,tonemapping_pars_fragment:Zf,transmission_fragment:Kf,transmission_pars_fragment:Jf,uv_pars_fragment:jf,uv_pars_vertex:Qf,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:hp,distanceRGBA_frag:up,equirect_vert:dp,equirect_frag:fp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:xp,meshlambert_vert:_p,meshlambert_frag:vp,meshmatcap_vert:yp,meshmatcap_frag:Mp,meshnormal_vert:bp,meshnormal_frag:Sp,meshphong_vert:wp,meshphong_frag:Tp,meshphysical_vert:Ep,meshphysical_frag:Ap,meshtoon_vert:Cp,meshtoon_frag:Rp,points_vert:Ip,points_frag:Pp,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Up,sprite_frag:Np},ft={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ge([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ge([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ge([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ge([ft.points,ft.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ge([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ge([ft.common,ft.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ge([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ge([ft.sprite,ft.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ge([ft.common,ft.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ge([ft.lights,ft.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Tn.physical={uniforms:Ge([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Ga={r:0,b:0,g:0},Ei=new bn,Fp=new Ie;function zp(s,t,e,n,i,r,a){let o=new Zt(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function y(x){let _=!1,R=g(x);R===null?d(o,l):R&&R.isColor&&(d(R,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,_){let R=g(_);R&&(R.isCubeTexture||R.mapping===Ws)?(h===void 0&&(h=new ae(new ts(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:Ti(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(_.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(Ei)),h.material.toneMapped=Qt.getTransfer(R.colorSpace)!==se,(u!==R||p!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,p=R.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ae(new rn(2,2),new fe({name:"BackgroundMaterial",uniforms:Ti(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(R.colorSpace)!==se,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||p!==R.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,p=R.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,_){x.getRGB(Ga,ul(s)),n.buffers.color.setClear(Ga.r,Ga.g,Ga.b,_,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:y,addToRenderList:m,dispose:w}}function Op(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,a=!1;function o(b,E,D,F,B){let W=!1,G=u(F,D,E);r!==G&&(r=G,c(r.object)),W=f(b,F,D,B),W&&g(b,F,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(b,E,D,F),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,E,D){let F=D.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let W=B[E.id];W===void 0&&(W={},B[E.id]=W);let G=W[F];return G===void 0&&(G=p(l()),W[F]=G),G}function p(b){let E=[],D=[],F=[];for(let B=0;B<e;B++)E[B]=0,D[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function f(b,E,D,F){let B=r.attributes,W=E.attributes,G=0,X=D.getAttributes();for(let z in X)if(X[z].location>=0){let tt=B[z],ot=W[z];if(ot===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),tt===void 0||tt.attribute!==ot||ot&&tt.data!==ot.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(b,E,D,F){let B={},W=E.attributes,G=0,X=D.getAttributes();for(let z in X)if(X[z].location>=0){let tt=W[z];tt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));let ot={};ot.attribute=tt,tt&&tt.data&&(ot.data=tt.data),B[z]=ot,G++}r.attributes=B,r.attributesNum=G,r.index=F}function y(){let b=r.newAttributes;for(let E=0,D=b.length;E<D;E++)b[E]=0}function m(b){d(b,0)}function d(b,E){let D=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;D[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),B[b]!==E&&(s.vertexAttribDivisor(b,E),B[b]=E)}function w(){let b=r.newAttributes,E=r.enabledAttributes;for(let D=0,F=E.length;D<F;D++)E[D]!==b[D]&&(s.disableVertexAttribArray(D),E[D]=0)}function x(b,E,D,F,B,W,G){G===!0?s.vertexAttribIPointer(b,E,D,B,W):s.vertexAttribPointer(b,E,D,F,B,W)}function _(b,E,D,F){y();let B=F.attributes,W=D.getAttributes(),G=E.defaultAttributeValues;for(let X in W){let z=W[X];if(z.location>=0){let j=B[X];if(j===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let tt=j.normalized,ot=j.itemSize,xt=t.get(j);if(xt===void 0)continue;let Ft=xt.buffer,Wt=xt.type,kt=xt.bytesPerElement,P=Wt===s.INT||Wt===s.UNSIGNED_INT||j.gpuType===ca;if(j.isInterleavedBufferAttribute){let U=j.data,q=U.stride,ct=j.offset;if(U.isInstancedInterleavedBuffer){for(let J=0;J<z.locationSize;J++)d(z.location+J,U.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let J=0;J<z.locationSize;J++)x(z.location+J,ot/z.locationSize,Wt,tt,q*kt,(ct+ot/z.locationSize*J)*kt,P)}else{if(j.isInstancedBufferAttribute){for(let U=0;U<z.locationSize;U++)d(z.location+U,j.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let U=0;U<z.locationSize;U++)m(z.location+U);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let U=0;U<z.locationSize;U++)x(z.location+U,ot/z.locationSize,Wt,tt,ot*kt,ot/z.locationSize*U*kt,P)}}else if(G!==void 0){let tt=G[X];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(z.location,tt);break;case 3:s.vertexAttrib3fv(z.location,tt);break;case 4:s.vertexAttrib4fv(z.location,tt);break;default:s.vertexAttrib1fv(z.location,tt)}}}}w()}function R(){C();for(let b in n){let E=n[b];for(let D in E){let F=E[D];for(let B in F)h(F[B].object),delete F[B];delete E[D]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let D in E){let F=E[D];for(let B in F)h(F[B].object),delete F[B];delete E[D]}delete n[b.id]}function A(b){for(let E in n){let D=n[E];if(D[b.id]===void 0)continue;let F=D[b.id];for(let B in F)h(F[B].object),delete F[B];delete D[b.id]}}function C(){v(),a=!0,r!==i&&(r=i,c(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function kp(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*p[y];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==He&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==dn&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:M}}function Vp(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Mn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||i;return i=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,x=w*4,_=d.clippingState||null;l.value=_,_=h(g,p,x,f);for(let R=0;R!==x;++R)_[R]=e[R];d.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let d=f+y*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=f;x!==y;++x,_+=4)a.copy(u[x]).applyMatrix4(w,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Hp(s){let t=new WeakMap;function e(a,o){return o===aa?a.mapping=bi:o===oa&&(a.mapping=Si),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===aa||o===oa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Fr(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ls=4,dh=[.125,.215,.35,.446,.526,.582],Ri=20,ml=new Zr,fh=new Zt,gl=null,xl=0,_l=0,vl=!1,Ci=(1+Math.sqrt(5))/2,os=1/Ci,ph=[new H(-Ci,os,0),new H(Ci,os,0),new H(-os,0,Ci),new H(os,0,Ci),new H(0,Ci,-os),new H(0,Ci,os),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Gp=new H,Xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Gp}=r;gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,xl,_l),this._renderer.xr.enabled=vl,t.scissorTest=!1,Wa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bi||t.mapping===Si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:si,format:He,colorSpace:zn,depthBuffer:!1},i=mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wp(r)),this._blurMaterial=qp(r,t,e)}return i}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,n,i,r){let l=new Be(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(fh),u.toneMapping=Gn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let y=new Is({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),m=new ae(new ts,y),d=!1,w=t.background;w?w.isColor&&(y.color.copy(w),t.background=null,d=!0):(y.color.copy(fh),d=!0);for(let x=0;x<6;x++){let _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let R=this._cubeSize;Wa(i,_*R,x>2?R:0,R,R),u.setRenderTarget(i),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===bi||t.mapping===Si;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Wa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ml)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ph[(i-r-1)%ph.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[i],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);let d=[],w=0;for(let A=0;A<Ri;++A){let C=A/y,v=Math.exp(-C*C/2);d.push(v),A===0?w+=v:A<m&&(w+=2*v)}for(let A=0;A<d.length;A++)d[A]=d[A]/w;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;let _=this._sizeLods[i],R=3*_*(i>x-ls?i-x+ls:0),M=4*(this._cubeSize-_);Wa(e,R,M,3*_,2*_),l.setRenderTarget(e),l.render(u,ml)}};function Wp(s){let t=[],e=[],n=[],i=s,r=s-ls+1+dh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-ls?l=dh[a-s+ls-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,m=2,d=1,w=new Float32Array(y*g*f),x=new Float32Array(m*g*f),_=new Float32Array(d*g*f);for(let M=0;M<f;M++){let A=M%3*2/3-1,C=M>2?0:-1,v=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];w.set(v,y*g*M),x.set(p,m*g*M);let b=[M,M,M,M,M,M];_.set(b,d*g*M)}let R=new Fe;R.setAttribute("position",new Ee(w,y)),R.setAttribute("uv",new Ee(x,m)),R.setAttribute("faceIndex",new Ee(_,d)),t.push(R),i>ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mh(s,t,e){let n=new Ke(s,t,e);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wa(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function qp(s,t,e){let n=new Float32Array(Ri),i=new H(0,1,0);return new fe({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function gh(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function xh(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Rl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===aa||l===oa,h=l===bi||l===Si;if(c||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Xa(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Xa(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Yp(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $p(s,t,e,n){let i={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)t.update(p[f],s.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let w=f.array;y=f.version;for(let x=0,_=w.length;x<_;x+=3){let R=w[x+0],M=w[x+1],A=w[x+2];p.push(R,M,M,A,A,R)}}else if(g!==void 0){let w=g.array;y=g.version;for(let x=0,_=w.length/3-1;x<_;x+=3){let R=x+0,M=x+1,A=x+2;p.push(R,M,M,A,A,R)}}else return;let m=new(hl(p)?Ls:Ps)(p,1);m.version=y;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Zp(s,t,e){let n;function i(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){s.drawElements(n,f,r,p*a),e.update(f,n,1)}function c(p,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,p*a,g),e.update(f,n,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function u(p,f,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,f[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,y,0,g);let d=0;for(let w=0;w<g;w++)d+=f[w]*y[w];e.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kp(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Jp(s,t,e){let n=new WeakMap,i=new re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let v=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let _=o.attributes.position.count*x,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*R*4*u),A=new Cs(M,_,R,u);A.type=dn,A.needsUpdate=!0;let C=x*4;for(let b=0;b<u;b++){let E=m[b],D=d[b],F=w[b],B=_*R*4*b;for(let W=0;W<E.count;W++){let G=W*C;f===!0&&(i.fromBufferAttribute(E,W),M[B+G+0]=i.x,M[B+G+1]=i.y,M[B+G+2]=i.z,M[B+G+3]=0),g===!0&&(i.fromBufferAttribute(D,W),M[B+G+4]=i.x,M[B+G+5]=i.y,M[B+G+6]=i.z,M[B+G+7]=0),y===!0&&(i.fromBufferAttribute(F,W),M[B+G+8]=i.x,M[B+G+9]=i.y,M[B+G+10]=i.z,M[B+G+11]=F.itemSize===4?i.w:1)}}p={count:u,texture:A,size:new Yt(_,R)},n.set(o,p),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function jp(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fh=new Ze,_h=new Ns(1,1),zh=new Cs,Oh=new Dr,kh=new Ds,vh=[],yh=[],Mh=new Float32Array(16),bh=new Float32Array(9),Sh=new Float32Array(4);function hs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=vh[i];if(r===void 0&&(r=new Float32Array(i),vh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $a(s,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Qp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function tm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function em(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function nm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function im(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Sh.set(n),s.uniformMatrix2fv(this.addr,!1,Sh),Le(e,n)}}function sm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;bh.set(n),s.uniformMatrix3fv(this.addr,!1,bh),Le(e,n)}}function rm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Mh.set(n),s.uniformMatrix4fv(this.addr,!1,Mh),Le(e,n)}}function am(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function om(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function lm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function hm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function um(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function dm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function pm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(_h.compareFunction=cl,r=_h):r=Fh,e.setTexture2D(t||r,i)}function mm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Oh,i)}function gm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||kh,i)}function xm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||zh,i)}function _m(s){switch(s){case 5126:return Qp;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return xm}}function vm(s,t){s.uniform1fv(this.addr,t)}function ym(s,t){let e=hs(t,this.size,2);s.uniform2fv(this.addr,e)}function Mm(s,t){let e=hs(t,this.size,3);s.uniform3fv(this.addr,e)}function bm(s,t){let e=hs(t,this.size,4);s.uniform4fv(this.addr,e)}function Sm(s,t){let e=hs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function wm(s,t){let e=hs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Tm(s,t){let e=hs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Em(s,t){s.uniform1iv(this.addr,t)}function Am(s,t){s.uniform2iv(this.addr,t)}function Cm(s,t){s.uniform3iv(this.addr,t)}function Rm(s,t){s.uniform4iv(this.addr,t)}function Im(s,t){s.uniform1uiv(this.addr,t)}function Pm(s,t){s.uniform2uiv(this.addr,t)}function Lm(s,t){s.uniform3uiv(this.addr,t)}function Dm(s,t){s.uniform4uiv(this.addr,t)}function Um(s,t,e){let n=this.cache,i=t.length,r=$a(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Fh,r[a])}function Nm(s,t,e){let n=this.cache,i=t.length,r=$a(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Oh,r[a])}function Fm(s,t,e){let n=this.cache,i=t.length,r=$a(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||kh,r[a])}function zm(s,t,e){let n=this.cache,i=t.length,r=$a(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||zh,r[a])}function Om(s){switch(s){case 5126:return vm;case 35664:return ym;case 35665:return Mm;case 35666:return bm;case 35674:return Sm;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Em;case 35667:case 35671:return Am;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Im;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return zm}}var Ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_m(e.type)}},bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Om(e.type)}},Sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;function wh(s,t){s.seq.push(t),s.map[t.id]=t}function km(s,t,e){let n=s.name,i=n.length;for(yl.lastIndex=0;;){let r=yl.exec(n),a=yl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){wh(e,c===void 0?new Ml(o,s,t):new bl(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Sl(o),wh(e,u)),e=u}}}var cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);km(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Th(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Bm=37297,Vm=0;function Hm(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Eh=new Gt;function Gm(s){Qt._getMatrix(Eh,Qt.workingColorSpace,s);let t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case Ts:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ah(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hm(s.getShaderSource(t),o)}else return r}function Wm(s,t){let e=Gm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qm(s,t){let e;switch(t){case Oc:e="Linear";break;case kc:e="Reinhard";break;case Bc:e="Cineon";break;case Vc:e="ACESFilmic";break;case Gc:e="AgX";break;case Wc:e="Neutral";break;case Hc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qa=new H;function Xm(){Qt.getLuminanceCoefficients(qa);let s=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ym(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function $m(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zm(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Js(s){return s!==""}function Ch(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(s){return s.replace(Km,jm)}var Jm=new Map;function jm(s,t){let e=Xt[t];if(e===void 0){let n=Jm.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wl(e)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(s){return s.replace(Qm,tg)}function tg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ph(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yo?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Sn&&(t="SHADOWMAP_TYPE_VSM"),t}function ng(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bi:case Si:t="ENVMAP_TYPE_CUBE";break;case Ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Si&&(t="ENVMAP_MODE_REFRACTION"),t}function sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jo:t="ENVMAP_BLENDING_MULTIPLY";break;case Fc:t="ENVMAP_BLENDING_MIX";break;case zc:t="ENVMAP_BLENDING_ADD";break}return t}function rg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ag(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=eg(e),c=ng(e),h=ig(e),u=sg(e),p=rg(e),f=Ym(e),g=$m(r),y=i.createProgram(),m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),d.length>0&&(d+=`
`)):(m=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),d=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),Xm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),a=wl(a),a=Ch(a,e),a=Rh(a,e),o=wl(o),o=Ch(o,e),o=Rh(o,e),a=Ih(a),o=Ih(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Xe?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xe?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=w+m+a,_=w+d+o,R=Th(i,i.VERTEX_SHADER,x),M=Th(i,i.FRAGMENT_SHADER,_);i.attachShader(y,R),i.attachShader(y,M),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function A(E){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(y)||"",F=i.getShaderInfoLog(R)||"",B=i.getShaderInfoLog(M)||"",W=D.trim(),G=F.trim(),X=B.trim(),z=!0,j=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,R,M);else{let tt=Ah(i,R,"vertex"),ot=Ah(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+W+`
`+tt+`
`+ot)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||X==="")&&(j=!1);j&&(E.diagnostics={runnable:z,programLog:W,vertexShader:{log:G,prefix:m},fragmentShader:{log:X,prefix:d}})}i.deleteShader(R),i.deleteShader(M),C=new cs(i,y),v=Zm(i,y)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(y,Bm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vm++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=M,this}var og=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new El(t),e.set(t,n)),n}},El=class{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}};function lg(s,t,e,n,i,r,a){let o=new Rs,l=new Tl,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,E,D,F){let B=D.fog,W=F.geometry,G=v.isMeshStandardMaterial?D.environment:null,X=(v.isMeshStandardMaterial?e:t).get(v.envMap||G),z=X&&X.mapping===Ws?X.image.height:null,j=g[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=tt!==void 0?tt.length:0,xt=0;W.morphAttributes.position!==void 0&&(xt=1),W.morphAttributes.normal!==void 0&&(xt=2),W.morphAttributes.color!==void 0&&(xt=3);let Ft,Wt,kt,P;if(j){let ne=Tn[j];Ft=ne.vertexShader,Wt=ne.fragmentShader}else Ft=v.vertexShader,Wt=v.fragmentShader,l.update(v),kt=l.getVertexShaderID(v),P=l.getFragmentShaderID(v);let U=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),ct=F.isInstancedMesh===!0,J=F.isBatchedMesh===!0,Mt=!!v.map,Jt=!!v.matcap,L=!!X,jt=!!v.aoMap,lt=!!v.lightMap,_t=!!v.bumpMap,vt=!!v.normalMap,oe=!!v.displacementMap,bt=!!v.emissiveMap,Vt=!!v.metalnessMap,Te=!!v.roughnessMap,xe=v.anisotropy>0,I=v.clearcoat>0,S=v.dispersion>0,V=v.iridescence>0,Z=v.sheen>0,et=v.transmission>0,K=xe&&!!v.anisotropyMap,It=I&&!!v.clearcoatMap,ht=I&&!!v.clearcoatNormalMap,Et=I&&!!v.clearcoatRoughnessMap,At=V&&!!v.iridescenceMap,rt=V&&!!v.iridescenceThicknessMap,gt=Z&&!!v.sheenColorMap,Nt=Z&&!!v.sheenRoughnessMap,Ct=!!v.specularMap,pt=!!v.specularColorMap,qt=!!v.specularIntensityMap,N=et&&!!v.transmissionMap,at=et&&!!v.thicknessMap,ut=!!v.gradientMap,St=!!v.alphaMap,it=v.alphaTest>0,Q=!!v.alphaHash,Tt=!!v.extensions,Ht=Gn;v.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ht=s.toneMapping);let de={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:Wt,defines:v.defines,customVertexShaderID:kt,customFragmentShaderID:P,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:J,batchingColor:J&&F._colorsTexture!==null,instancing:ct,instancingColor:ct&&F.instanceColor!==null,instancingMorph:ct&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:U===null?s.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:zn,alphaToCoverage:!!v.alphaToCoverage,map:Mt,matcap:Jt,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:z,aoMap:jt,lightMap:lt,bumpMap:_t,normalMap:vt,displacementMap:p&&oe,emissiveMap:bt,normalMapObjectSpace:vt&&v.normalMapType===Zc,normalMapTangentSpace:vt&&v.normalMapType===$c,metalnessMap:Vt,roughnessMap:Te,anisotropy:xe,anisotropyMap:K,clearcoat:I,clearcoatMap:It,clearcoatNormalMap:ht,clearcoatRoughnessMap:Et,dispersion:S,iridescence:V,iridescenceMap:At,iridescenceThicknessMap:rt,sheen:Z,sheenColorMap:gt,sheenRoughnessMap:Nt,specularMap:Ct,specularColorMap:pt,specularIntensityMap:qt,transmission:et,transmissionMap:N,thicknessMap:at,gradientMap:ut,opaque:v.transparent===!1&&v.blending===pi&&v.alphaToCoverage===!1,alphaMap:St,alphaTest:it,alphaHash:Q,combine:v.combine,mapUv:Mt&&y(v.map.channel),aoMapUv:jt&&y(v.aoMap.channel),lightMapUv:lt&&y(v.lightMap.channel),bumpMapUv:_t&&y(v.bumpMap.channel),normalMapUv:vt&&y(v.normalMap.channel),displacementMapUv:oe&&y(v.displacementMap.channel),emissiveMapUv:bt&&y(v.emissiveMap.channel),metalnessMapUv:Vt&&y(v.metalnessMap.channel),roughnessMapUv:Te&&y(v.roughnessMap.channel),anisotropyMapUv:K&&y(v.anisotropyMap.channel),clearcoatMapUv:It&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:ht&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&y(v.sheenRoughnessMap.channel),specularMapUv:Ct&&y(v.specularMap.channel),specularColorMapUv:pt&&y(v.specularColorMap.channel),specularIntensityMapUv:qt&&y(v.specularIntensityMap.channel),transmissionMapUv:N&&y(v.transmissionMap.channel),thicknessMapUv:at&&y(v.thicknessMap.channel),alphaMapUv:St&&y(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(vt||xe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Mt||St),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Mt&&v.map.isVideoTexture===!0&&Qt.getTransfer(v.map.colorSpace)===se,decodeVideoTextureEmissive:bt&&v.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(v.emissiveMap.colorSpace)===se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qe,flipSided:v.side===ze,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Tt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&v.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function d(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)b.push(E),b.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(w(b,v),x(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function w(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),v.push(o.mask)}function _(v){let b=g[v.type],E;if(b){let D=Tn[b];E=ah.clone(D.uniforms)}else E=v.uniforms;return E}function R(v,b){let E;for(let D=0,F=h.length;D<F;D++){let B=h[D];if(B.cacheKey===b){E=B,++E.usedTimes;break}}return E===void 0&&(E=new ag(s,b,v,r),h.push(E)),E}function M(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function A(v){l.remove(v)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:R,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:C}}function cg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function hg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Lh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Dh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,p,f,g,y,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=y,d.group=m),t++,d}function o(u,p,f,g,y,m){let d=a(u,p,f,g,y,m);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):e.push(d)}function l(u,p,f,g,y,m){let d=a(u,p,f,g,y,m);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||hg),n.length>1&&n.sort(p||Lh),i.length>1&&i.sort(p||Lh)}function h(){for(let u=t,p=s.length;u<p;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function ug(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Dh,s.set(n,[a])):i>=r.length?(a=new Dh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function dg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Zt};break;case"SpotLight":e={position:new H,direction:new H,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new H,halfWidth:new H,halfHeight:new H};break}return s[t.id]=e,e}}}function fg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var pg=0;function mg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function gg(s){let t=new dg,e=fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let i=new H,r=new Ie,a=new Ie;function o(c){let h=0,u=0,p=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,y=0,m=0,d=0,w=0,x=0,_=0,R=0,M=0,A=0;c.sort(mg);for(let v=0,b=c.length;v<b;v++){let E=c[v],D=E.color,F=E.intensity,B=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*F,u+=D.g*F,p+=D.b*F;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],F);A++}else if(E.isDirectionalLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let X=E.shadow,z=e.get(E);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=E.shadow.matrix,w++}n.directional[f]=G,f++}else if(E.isSpotLight){let G=t.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(D).multiplyScalar(F),G.distance=B,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[y]=G;let X=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,X.updateMatrices(E),E.castShadow&&M++),n.spotLightMatrix[y]=X.matrix,E.castShadow){let z=e.get(E);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=W,_++}y++}else if(E.isRectAreaLight){let G=t.get(E);G.color.copy(D).multiplyScalar(F),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=G,m++}else if(E.isPointLight){let G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){let X=E.shadow,z=e.get(E);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=E.shadow.matrix,x++}n.point[g]=G,g++}else if(E.isHemisphereLight){let G=t.get(E);G.skyColor.copy(E.color).multiplyScalar(F),G.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[d]=G,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==w||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+R-M,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=w,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=R,C.numLightProbes=A,n.version=pg++)}function l(c,h){let u=0,p=0,f=0,g=0,y=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let x=c[d];if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(x.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function Uh(s){let t=new gg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function xg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Uh(s),t.set(i,[o])):r>=a.length?(o=new Uh(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function yg(s,t,e){let n=new Us,i=new Yt,r=new Yt,a=new re,o=new Or({depthPacking:Yc}),l=new kr,c={},h=e.maxTextureSize,u={[Fn]:ze,[ze]:Fn,[qe]:qe},p=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:_g,fragmentShader:vg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ae(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let d=this.type;this.render=function(M,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let v=s.getRenderTarget(),b=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Hn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=d!==Sn&&this.type===Sn,B=d===Sn&&this.type!==Sn;for(let W=0,G=M.length;W<G;W++){let X=M[W],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let j=z.getFrameExtents();if(i.multiply(j),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,z.mapSize.y=r.y)),z.map===null||F===!0||B===!0){let ot=this.type!==Sn?{minFilter:Ve,magFilter:Ve}:{};z.map!==null&&z.map.dispose(),z.map=new Ke(i.x,i.y,ot),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let tt=z.getViewportCount();for(let ot=0;ot<tt;ot++){let xt=z.getViewport(ot);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),D.viewport(a),z.updateMatrices(X,ot),n=z.getFrustum(),_(A,C,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Sn&&w(z,C),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(v,b,E)};function w(M,A){let C=t.update(y);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ke(i.x,i.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(A,null,C,p,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(A,null,C,f,y,null)}function x(M,A,C,v){let b=null,E=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)b=E;else if(b=C.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=b.uuid,F=A.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let W=B[F];W===void 0&&(W=b.clone(),B[F]=W,A.addEventListener("dispose",R)),b=W}if(b.visible=A.visible,b.wireframe=A.wireframe,v===Sn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=s.properties.get(b);D.light=C}return b}function _(M,A,C,v,b){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Sn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let F=t.update(M),B=M.material;if(Array.isArray(B)){let W=F.groups;for(let G=0,X=W.length;G<X;G++){let z=W[G],j=B[z.materialIndex];if(j&&j.visible){let tt=x(M,j,v,b);M.onBeforeShadow(s,M,A,C,F,tt,z),s.renderBufferDirect(C,null,F,tt,M,z),M.onAfterShadow(s,M,A,C,F,tt,z)}}}else if(B.visible){let W=x(M,B,v,b);M.onBeforeShadow(s,M,A,C,F,W,null),s.renderBufferDirect(C,null,F,W,M,null),M.onAfterShadow(s,M,A,C,F,W,null)}}let D=M.children;for(let F=0,B=D.length;F<B;F++)_(D[F],A,C,v,b)}function R(M){M.target.removeEventListener("dispose",R);for(let C in c){let v=c[C],b=M.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var Mg={[Qr]:ta,[ea]:sa,[na]:ra,[mi]:ia,[ta]:Qr,[sa]:ea,[ra]:na,[ia]:mi};function bg(s,t){function e(){let N=!1,at=new re,ut=null,St=new re(0,0,0,0);return{setMask:function(it){ut!==it&&!N&&(s.colorMask(it,it,it,it),ut=it)},setLocked:function(it){N=it},setClear:function(it,Q,Tt,Ht,de){de===!0&&(it*=Ht,Q*=Ht,Tt*=Ht),at.set(it,Q,Tt,Ht),St.equals(at)===!1&&(s.clearColor(it,Q,Tt,Ht),St.copy(at))},reset:function(){N=!1,ut=null,St.set(-1,0,0,0)}}}function n(){let N=!1,at=!1,ut=null,St=null,it=null;return{setReversed:function(Q){if(at!==Q){let Tt=t.get("EXT_clip_control");Q?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),at=Q;let Ht=it;it=null,this.setClear(Ht)}},getReversed:function(){return at},setTest:function(Q){Q?U(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(Q){ut!==Q&&!N&&(s.depthMask(Q),ut=Q)},setFunc:function(Q){if(at&&(Q=Mg[Q]),St!==Q){switch(Q){case Qr:s.depthFunc(s.NEVER);break;case ta:s.depthFunc(s.ALWAYS);break;case ea:s.depthFunc(s.LESS);break;case mi:s.depthFunc(s.LEQUAL);break;case na:s.depthFunc(s.EQUAL);break;case ia:s.depthFunc(s.GEQUAL);break;case sa:s.depthFunc(s.GREATER);break;case ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=Q}},setLocked:function(Q){N=Q},setClear:function(Q){it!==Q&&(at&&(Q=1-Q),s.clearDepth(Q),it=Q)},reset:function(){N=!1,ut=null,St=null,it=null,at=!1}}}function i(){let N=!1,at=null,ut=null,St=null,it=null,Q=null,Tt=null,Ht=null,de=null;return{setTest:function(ne){N||(ne?U(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(ne){at!==ne&&!N&&(s.stencilMask(ne),at=ne)},setFunc:function(ne,Rn,yn){(ut!==ne||St!==Rn||it!==yn)&&(s.stencilFunc(ne,Rn,yn),ut=ne,St=Rn,it=yn)},setOp:function(ne,Rn,yn){(Q!==ne||Tt!==Rn||Ht!==yn)&&(s.stencilOp(ne,Rn,yn),Q=ne,Tt=Rn,Ht=yn)},setLocked:function(ne){N=ne},setClear:function(ne){de!==ne&&(s.clearStencil(ne),de=ne)},reset:function(){N=!1,at=null,ut=null,St=null,it=null,Q=null,Tt=null,Ht=null,de=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],g=null,y=!1,m=null,d=null,w=null,x=null,_=null,R=null,M=null,A=new Zt(0,0,0),C=0,v=!1,b=null,E=null,D=null,F=null,B=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=X>=2);let j=null,tt={},ot=s.getParameter(s.SCISSOR_BOX),xt=s.getParameter(s.VIEWPORT),Ft=new re().fromArray(ot),Wt=new re().fromArray(xt);function kt(N,at,ut,St){let it=new Uint8Array(4),Q=s.createTexture();s.bindTexture(N,Q),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Tt=0;Tt<ut;Tt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(at+Tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return Q}let P={};P[s.TEXTURE_2D]=kt(s.TEXTURE_2D,s.TEXTURE_2D,1),P[s.TEXTURE_CUBE_MAP]=kt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[s.TEXTURE_2D_ARRAY]=kt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),P[s.TEXTURE_3D]=kt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(s.DEPTH_TEST),a.setFunc(mi),_t(!1),vt(Xo),U(s.CULL_FACE),jt(Hn);function U(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function q(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function ct(N,at){return u[N]!==at?(s.bindFramebuffer(N,at),u[N]=at,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function J(N,at){let ut=f,St=!1;if(N){ut=p.get(at),ut===void 0&&(ut=[],p.set(at,ut));let it=N.textures;if(ut.length!==it.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,Tt=it.length;Q<Tt;Q++)ut[Q]=s.COLOR_ATTACHMENT0+Q;ut.length=it.length,St=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,St=!0);St&&s.drawBuffers(ut)}function Mt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}let Jt={[Qn]:s.FUNC_ADD,[yc]:s.FUNC_SUBTRACT,[Mc]:s.FUNC_REVERSE_SUBTRACT};Jt[bc]=s.MIN,Jt[Sc]=s.MAX;let L={[wc]:s.ZERO,[jr]:s.ONE,[Tc]:s.SRC_COLOR,[Ar]:s.SRC_ALPHA,[Pc]:s.SRC_ALPHA_SATURATE,[Rc]:s.DST_COLOR,[Ac]:s.DST_ALPHA,[Ec]:s.ONE_MINUS_SRC_COLOR,[$i]:s.ONE_MINUS_SRC_ALPHA,[Ic]:s.ONE_MINUS_DST_COLOR,[Cc]:s.ONE_MINUS_DST_ALPHA,[Lc]:s.CONSTANT_COLOR,[Dc]:s.ONE_MINUS_CONSTANT_COLOR,[Uc]:s.CONSTANT_ALPHA,[Nc]:s.ONE_MINUS_CONSTANT_ALPHA};function jt(N,at,ut,St,it,Q,Tt,Ht,de,ne){if(N===Hn){y===!0&&(q(s.BLEND),y=!1);return}if(y===!1&&(U(s.BLEND),y=!0),N!==Jr){if(N!==m||ne!==v){if((d!==Qn||_!==Qn)&&(s.blendEquation(s.FUNC_ADD),d=Qn,_=Qn),ne)switch(N){case pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $o:s.blendFunc(s.ONE,s.ONE);break;case Zo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ko:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $o:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,x=null,R=null,M=null,A.set(0,0,0),C=0,m=N,v=ne}return}it=it||at,Q=Q||ut,Tt=Tt||St,(at!==d||it!==_)&&(s.blendEquationSeparate(Jt[at],Jt[it]),d=at,_=it),(ut!==w||St!==x||Q!==R||Tt!==M)&&(s.blendFuncSeparate(L[ut],L[St],L[Q],L[Tt]),w=ut,x=St,R=Q,M=Tt),(Ht.equals(A)===!1||de!==C)&&(s.blendColor(Ht.r,Ht.g,Ht.b,de),A.copy(Ht),C=de),m=N,v=!1}function lt(N,at){N.side===qe?q(s.CULL_FACE):U(s.CULL_FACE);let ut=N.side===ze;at&&(ut=!ut),_t(ut),N.blending===pi&&N.transparent===!1?jt(Hn):jt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let St=N.stencilWrite;o.setTest(St),St&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?U(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(N){b!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),b=N)}function vt(N){N!==xc?(U(s.CULL_FACE),N!==E&&(N===Xo?s.cullFace(s.BACK):N===_c?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),E=N}function oe(N){N!==D&&(G&&s.lineWidth(N),D=N)}function bt(N,at,ut){N?(U(s.POLYGON_OFFSET_FILL),(F!==at||B!==ut)&&(s.polygonOffset(at,ut),F=at,B=ut)):q(s.POLYGON_OFFSET_FILL)}function Vt(N){N?U(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function Te(N){N===void 0&&(N=s.TEXTURE0+W-1),j!==N&&(s.activeTexture(N),j=N)}function xe(N,at,ut){ut===void 0&&(j===null?ut=s.TEXTURE0+W-1:ut=j);let St=tt[ut];St===void 0&&(St={type:void 0,texture:void 0},tt[ut]=St),(St.type!==N||St.texture!==at)&&(j!==ut&&(s.activeTexture(ut),j=ut),s.bindTexture(N,at||P[N]),St.type=N,St.texture=at)}function I(){let N=tt[j];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(N){Ft.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Ft.copy(N))}function Nt(N){Wt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Wt.copy(N))}function Ct(N,at){let ut=c.get(at);ut===void 0&&(ut=new WeakMap,c.set(at,ut));let St=ut.get(N);St===void 0&&(St=s.getUniformBlockIndex(at,N.name),ut.set(N,St))}function pt(N,at){let St=c.get(at).get(N);l.get(at)!==St&&(s.uniformBlockBinding(at,St,N.__bindingPointIndex),l.set(at,St))}function qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},j=null,tt={},u={},p=new WeakMap,f=[],g=null,y=!1,m=null,d=null,w=null,x=null,_=null,R=null,M=null,A=new Zt(0,0,0),C=0,v=!1,b=null,E=null,D=null,F=null,B=null,Ft.set(0,0,s.canvas.width,s.canvas.height),Wt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:q,bindFramebuffer:ct,drawBuffers:J,useProgram:Mt,setBlending:jt,setMaterial:lt,setFlipSided:_t,setCullFace:vt,setLineWidth:oe,setPolygonOffset:bt,setScissorTest:Vt,activeTexture:Te,bindTexture:xe,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:V,texImage2D:At,texImage3D:rt,updateUBOMapping:Ct,uniformBlockBinding:pt,texStorage2D:ht,texStorage3D:Et,texSubImage2D:Z,texSubImage3D:et,compressedTexSubImage2D:K,compressedTexSubImage3D:It,scissor:gt,viewport:Nt,reset:qt}}function Sg(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):As("canvas")}function y(I,S,V){let Z=1,et=xe(I);if((et.width>V||et.height>V)&&(Z=V/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(Z*et.width),It=Math.floor(Z*et.height);u===void 0&&(u=g(K,It));let ht=S?g(K,It):u;return ht.width=K,ht.height=It,ht.getContext("2d").drawImage(I,0,0,K,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+It+")."),ht}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(I,S,V,Z,et=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=S;if(S===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8)),S===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),S===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8)),S===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),S===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGB8UI),V===s.UNSIGNED_SHORT&&(K=s.RGB16UI),V===s.UNSIGNED_INT&&(K=s.RGB32UI),V===s.BYTE&&(K=s.RGB8I),V===s.SHORT&&(K=s.RGB16I),V===s.INT&&(K=s.RGB32I)),S===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),V===s.UNSIGNED_INT&&(K=s.RGBA32UI),V===s.BYTE&&(K=s.RGBA8I),V===s.SHORT&&(K=s.RGBA16I),V===s.INT&&(K=s.RGBA32I)),S===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),S===s.RGBA){let It=et?Ts:Qt.getTransfer(Z);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=It===se?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(I,S){let V;return I?S===null||S===ii||S===rs?V=s.DEPTH24_STENCIL8:S===dn?V=s.DEPTH32F_STENCIL8:S===ss&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ii||S===rs?V=s.DEPTH_COMPONENT24:S===dn?V=s.DEPTH_COMPONENT32F:S===ss&&(V=s.DEPTH_COMPONENT16),V}function R(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ve&&I.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function M(I){let S=I.target;S.removeEventListener("dispose",M),C(S),S.isVideoTexture&&h.delete(S)}function A(I){let S=I.target;S.removeEventListener("dispose",A),b(S)}function C(I){let S=n.get(I);if(S.__webglInit===void 0)return;let V=I.source,Z=p.get(V);if(Z){let et=Z[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&v(I),Object.keys(Z).length===0&&p.delete(V)}n.remove(I)}function v(I){let S=n.get(I);s.deleteTexture(S.__webglTexture);let V=I.source,Z=p.get(V);delete Z[S.__cacheKey],a.memory.textures--}function b(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let et=0;et<S.__webglFramebuffer[Z].length;et++)s.deleteFramebuffer(S.__webglFramebuffer[Z][et]);else s.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=I.textures;for(let Z=0,et=V.length;Z<et;Z++){let K=n.get(V[Z]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(I)}let E=0;function D(){E=0}function F(){let I=E;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),E+=1,I}function B(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function W(I,S){let V=n.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(V,I,S);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+S)}function G(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){P(V,I,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+S)}function X(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){P(V,I,S);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+S)}function z(I,S){let V=n.get(I);if(I.version>0&&V.__version!==I.version){U(V,I,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+S)}let j={[Zi]:s.REPEAT,[jn]:s.CLAMP_TO_EDGE,[Cr]:s.MIRRORED_REPEAT},tt={[Ve]:s.NEAREST,[qc]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[la]:s.LINEAR_MIPMAP_NEAREST,[wn]:s.LINEAR_MIPMAP_LINEAR},ot={[Kc]:s.NEVER,[nh]:s.ALWAYS,[Jc]:s.LESS,[cl]:s.LEQUAL,[jc]:s.EQUAL,[eh]:s.GEQUAL,[Qc]:s.GREATER,[th]:s.NOTEQUAL};function xt(I,S){if(S.type===dn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===sn||S.magFilter===la||S.magFilter===qs||S.magFilter===wn||S.minFilter===sn||S.minFilter===la||S.minFilter===qs||S.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,j[S.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,j[S.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,j[S.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,tt[S.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ve||S.minFilter!==qs&&S.minFilter!==wn||S.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ft(I,S){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",M));let Z=S.source,et=p.get(Z);et===void 0&&(et={},p.set(Z,et));let K=B(S);if(K!==I.__cacheKey){et[K]===void 0&&(et[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[K].usedTimes++;let It=et[I.__cacheKey];It!==void 0&&(et[I.__cacheKey].usedTimes--,It.usedTimes===0&&v(S)),I.__cacheKey=K,I.__webglTexture=et[K].texture}return V}function Wt(I,S,V){return Math.floor(Math.floor(I/V)/S)}function kt(I,S,V,Z){let K=I.updateRanges;if(K.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,V,Z,S.data);else{K.sort((rt,gt)=>rt.start-gt.start);let It=0;for(let rt=1;rt<K.length;rt++){let gt=K[It],Nt=K[rt],Ct=gt.start+gt.count,pt=Wt(Nt.start,S.width,4),qt=Wt(gt.start,S.width,4);Nt.start<=Ct+1&&pt===qt&&Wt(Nt.start+Nt.count-1,S.width,4)===pt?gt.count=Math.max(gt.count,Nt.start+Nt.count-gt.start):(++It,K[It]=Nt)}K.length=It+1;let ht=s.getParameter(s.UNPACK_ROW_LENGTH),Et=s.getParameter(s.UNPACK_SKIP_PIXELS),At=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let rt=0,gt=K.length;rt<gt;rt++){let Nt=K[rt],Ct=Math.floor(Nt.start/4),pt=Math.ceil(Nt.count/4),qt=Ct%S.width,N=Math.floor(Ct/S.width),at=pt,ut=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qt),s.pixelStorei(s.UNPACK_SKIP_ROWS,N),e.texSubImage2D(s.TEXTURE_2D,0,qt,N,at,ut,V,Z,S.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ht),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),s.pixelStorei(s.UNPACK_SKIP_ROWS,At)}}function P(I,S,V){let Z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=s.TEXTURE_3D);let et=Ft(I,S),K=S.source;e.bindTexture(Z,I.__webglTexture,s.TEXTURE0+V);let It=n.get(K);if(K.version!==It.__version||et===!0){e.activeTexture(s.TEXTURE0+V);let ht=Qt.getPrimaries(Qt.workingColorSpace),Et=S.colorSpace===Wn?null:Qt.getPrimaries(S.colorSpace),At=S.colorSpace===Wn||ht===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let rt=y(S.image,!1,i.maxTextureSize);rt=Te(S,rt);let gt=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type),Ct=x(S.internalFormat,gt,Nt,S.colorSpace,S.isVideoTexture);xt(Z,S);let pt,qt=S.mipmaps,N=S.isVideoTexture!==!0,at=It.__version===void 0||et===!0,ut=K.dataReady,St=R(S,rt);if(S.isDepthTexture)Ct=_(S.format===as,S.type),at&&(N?e.texStorage2D(s.TEXTURE_2D,1,Ct,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Ct,rt.width,rt.height,0,gt,Nt,null));else if(S.isDataTexture)if(qt.length>0){N&&at&&e.texStorage2D(s.TEXTURE_2D,St,Ct,qt[0].width,qt[0].height);for(let it=0,Q=qt.length;it<Q;it++)pt=qt[it],N?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,Nt,pt.data):e.texImage2D(s.TEXTURE_2D,it,Ct,pt.width,pt.height,0,gt,Nt,pt.data);S.generateMipmaps=!1}else N?(at&&e.texStorage2D(s.TEXTURE_2D,St,Ct,rt.width,rt.height),ut&&kt(S,rt,gt,Nt)):e.texImage2D(s.TEXTURE_2D,0,Ct,rt.width,rt.height,0,gt,Nt,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){N&&at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Ct,qt[0].width,qt[0].height,rt.depth);for(let it=0,Q=qt.length;it<Q;it++)if(pt=qt[it],S.format!==He)if(gt!==null)if(N){if(ut)if(S.layerUpdates.size>0){let Tt=pl(pt.width,pt.height,S.format,S.type);for(let Ht of S.layerUpdates){let de=pt.data.subarray(Ht*Tt/pt.data.BYTES_PER_ELEMENT,(Ht+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,Ht,pt.width,pt.height,1,gt,de)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,rt.depth,gt,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,Ct,pt.width,pt.height,rt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ut&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,rt.depth,gt,Nt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,Ct,pt.width,pt.height,rt.depth,0,gt,Nt,pt.data)}else{N&&at&&e.texStorage2D(s.TEXTURE_2D,St,Ct,qt[0].width,qt[0].height);for(let it=0,Q=qt.length;it<Q;it++)pt=qt[it],S.format!==He?gt!==null?N?ut&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,it,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,pt.width,pt.height,gt,Nt,pt.data):e.texImage2D(s.TEXTURE_2D,it,Ct,pt.width,pt.height,0,gt,Nt,pt.data)}else if(S.isDataArrayTexture)if(N){if(at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Ct,rt.width,rt.height,rt.depth),ut)if(S.layerUpdates.size>0){let it=pl(rt.width,rt.height,S.format,S.type);for(let Q of S.layerUpdates){let Tt=rt.data.subarray(Q*it/rt.data.BYTES_PER_ELEMENT,(Q+1)*it/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,gt,Nt,Tt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,gt,Nt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,rt.width,rt.height,rt.depth,0,gt,Nt,rt.data);else if(S.isData3DTexture)N?(at&&e.texStorage3D(s.TEXTURE_3D,St,Ct,rt.width,rt.height,rt.depth),ut&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,gt,Nt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,rt.width,rt.height,rt.depth,0,gt,Nt,rt.data);else if(S.isFramebufferTexture){if(at)if(N)e.texStorage2D(s.TEXTURE_2D,St,Ct,rt.width,rt.height);else{let it=rt.width,Q=rt.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Ct,it,Q,0,gt,Nt,null),it>>=1,Q>>=1}}else if(qt.length>0){if(N&&at){let it=xe(qt[0]);e.texStorage2D(s.TEXTURE_2D,St,Ct,it.width,it.height)}for(let it=0,Q=qt.length;it<Q;it++)pt=qt[it],N?ut&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,gt,Nt,pt):e.texImage2D(s.TEXTURE_2D,it,Ct,gt,Nt,pt);S.generateMipmaps=!1}else if(N){if(at){let it=xe(rt);e.texStorage2D(s.TEXTURE_2D,St,Ct,it.width,it.height)}ut&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Nt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Ct,gt,Nt,rt);m(S)&&d(Z),It.__version=K.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function U(I,S,V){if(S.image.length!==6)return;let Z=Ft(I,S),et=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+V);let K=n.get(et);if(et.version!==K.__version||Z===!0){e.activeTexture(s.TEXTURE0+V);let It=Qt.getPrimaries(Qt.workingColorSpace),ht=S.colorSpace===Wn?null:Qt.getPrimaries(S.colorSpace),Et=S.colorSpace===Wn||It===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let At=S.isCompressedTexture||S.image[0].isCompressedTexture,rt=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!At&&!rt?gt[Q]=y(S.image[Q],!0,i.maxCubemapSize):gt[Q]=rt?S.image[Q].image:S.image[Q],gt[Q]=Te(S,gt[Q]);let Nt=gt[0],Ct=r.convert(S.format,S.colorSpace),pt=r.convert(S.type),qt=x(S.internalFormat,Ct,pt,S.colorSpace),N=S.isVideoTexture!==!0,at=K.__version===void 0||Z===!0,ut=et.dataReady,St=R(S,Nt);xt(s.TEXTURE_CUBE_MAP,S);let it;if(At){N&&at&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,qt,Nt.width,Nt.height);for(let Q=0;Q<6;Q++){it=gt[Q].mipmaps;for(let Tt=0;Tt<it.length;Tt++){let Ht=it[Tt];S.format!==He?Ct!==null?N?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Ht.width,Ht.height,Ct,Ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,qt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,0,0,Ht.width,Ht.height,Ct,pt,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt,qt,Ht.width,Ht.height,0,Ct,pt,Ht.data)}}}else{if(it=S.mipmaps,N&&at){it.length>0&&St++;let Q=xe(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){N?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,Ct,pt,gt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,gt[Q].width,gt[Q].height,0,Ct,pt,gt[Q].data);for(let Tt=0;Tt<it.length;Tt++){let de=it[Tt].image[Q].image;N?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,de.width,de.height,Ct,pt,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,qt,de.width,de.height,0,Ct,pt,de.data)}}else{N?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct,pt,gt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,Ct,pt,gt[Q]);for(let Tt=0;Tt<it.length;Tt++){let Ht=it[Tt];N?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,0,0,Ct,pt,Ht.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Tt+1,qt,Ct,pt,Ht.image[Q])}}}m(S)&&d(s.TEXTURE_CUBE_MAP),K.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function q(I,S,V,Z,et,K){let It=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),Et=x(V.internalFormat,It,ht,V.colorSpace),At=n.get(S),rt=n.get(V);if(rt.__renderTarget=S,!At.__hasExternalTextures){let gt=Math.max(1,S.width>>K),Nt=Math.max(1,S.height>>K);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,K,Et,gt,Nt,S.depth,0,It,ht,null):e.texImage2D(et,K,Et,gt,Nt,0,It,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),bt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,et,rt.__webglTexture,0,oe(S)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,et,rt.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(I,S,V){if(s.bindRenderbuffer(s.RENDERBUFFER,I),S.depthBuffer){let Z=S.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,K=_(S.stencilBuffer,et),It=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=oe(S);bt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,K,S.width,S.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,K,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,K,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,I)}else{let Z=S.textures;for(let et=0;et<Z.length;et++){let K=Z[et],It=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),Et=x(K.internalFormat,It,ht,K.colorSpace),At=oe(S);V&&bt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,Et,S.width,S.height):bt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,Et,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Et,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function J(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);let et=Z.__webglTexture,K=oe(S);if(S.depthTexture.format===Ki)bt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(S.depthTexture.format===as)bt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Mt(I){let S=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=Z}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?J(S.__webglFramebuffer[0],I):J(S.__webglFramebuffer,I)}else if(V){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=s.createRenderbuffer(),ct(S.__webglDepthbuffer[Z],I,!1);else{let et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,K)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ct(S.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,K)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(I,S,V){let Z=n.get(I);S!==void 0&&q(Z.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Mt(I)}function L(I){let S=I.texture,V=n.get(I),Z=n.get(S);I.addEventListener("dispose",A);let et=I.textures,K=I.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=S.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let Et=0;Et<S.mipmaps.length;Et++)V.__webglFramebuffer[ht][Et]=s.createFramebuffer()}else V.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)V.__webglFramebuffer[ht]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(It)for(let ht=0,Et=et.length;ht<Et;ht++){let At=n.get(et[ht]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&bt(I)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let Et=et[ht];V.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let At=r.convert(Et.format,Et.colorSpace),rt=r.convert(Et.type),gt=x(Et.internalFormat,At,rt,Et.colorSpace,I.isXRRenderTarget===!0),Nt=oe(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,gt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),xt(s.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)q(V.__webglFramebuffer[ht][Et],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Et);else q(V.__webglFramebuffer[ht],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ht=0,Et=et.length;ht<Et;ht++){let At=et[ht],rt=n.get(At),gt=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,rt.__webglTexture),xt(gt,At),q(V.__webglFramebuffer,I,At,s.COLOR_ATTACHMENT0+ht,gt,0),m(At)&&d(gt)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,Z.__webglTexture),xt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)q(V.__webglFramebuffer[Et],I,S,s.COLOR_ATTACHMENT0,ht,Et);else q(V.__webglFramebuffer,I,S,s.COLOR_ATTACHMENT0,ht,0);m(S)&&d(ht),e.unbindTexture()}I.depthBuffer&&Mt(I)}function jt(I){let S=I.textures;for(let V=0,Z=S.length;V<Z;V++){let et=S[V];if(m(et)){let K=w(I),It=n.get(et).__webglTexture;e.bindTexture(K,It),d(K),e.unbindTexture()}}}let lt=[],_t=[];function vt(I){if(I.samples>0){if(bt(I)===!1){let S=I.textures,V=I.width,Z=I.height,et=s.COLOR_BUFFER_BIT,K=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(I),ht=S.length>1;if(ht)for(let At=0;At<S.length;At++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Et=I.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let At=0;At<S.length;At++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let rt=n.get(S[At]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,V,Z,0,0,V,Z,et,s.NEAREST),l===!0&&(lt.length=0,_t.length=0,lt.push(s.COLOR_ATTACHMENT0+At),I.depthBuffer&&I.resolveDepthBuffer===!1&&(lt.push(K),_t.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,_t)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let At=0;At<S.length;At++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let rt=n.get(S[At]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function oe(I){return Math.min(i.maxSamples,I.samples)}function bt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Te(I,S){let V=I.colorSpace,Z=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==zn&&V!==Wn&&(Qt.getTransfer(V)===se?(Z!==He||et!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Jt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=bt}function wg(s,t){function e(n,i=Wn){let r,a=Qt.getTransfer(i);if(n===un)return s.UNSIGNED_BYTE;if(n===ha)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ua)return s.UNSIGNED_SHORT_5_5_5_1;if(n===el)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qo)return s.BYTE;if(n===tl)return s.SHORT;if(n===ss)return s.UNSIGNED_SHORT;if(n===ca)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===si)return s.HALF_FLOAT;if(n===il)return s.ALPHA;if(n===sl)return s.RGB;if(n===He)return s.RGBA;if(n===Ki)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===rl)return s.RED;if(n===da)return s.RED_INTEGER;if(n===al)return s.RG;if(n===fa)return s.RG_INTEGER;if(n===pa)return s.RGBA_INTEGER;if(n===Xs||n===Ys||n===$s||n===Zs)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===xa||n===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===ya||n===Ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===ya)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ma)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Sa||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===za||n===Oa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fa)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ka||n===Ba||n===Va||n===Ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fe({vertexShader:Tg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends On{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Al,d={},w=e.getContextAttributes(),x=null,_=null,R=[],M=[],A=new Yt,C=null,v=new Be;v.viewport=new re;let b=new Be;b.viewport=new re;let E=[v,b],D=new Kr,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let U=R[P];return U===void 0&&(U=new es,R[P]=U),U.getTargetRaySpace()},this.getControllerGrip=function(P){let U=R[P];return U===void 0&&(U=new es,R[P]=U),U.getGripSpace()},this.getHand=function(P){let U=R[P];return U===void 0&&(U=new es,R[P]=U),U.getHandSpace()};function W(P){let U=M.indexOf(P.inputSource);if(U===-1)return;let q=R[U];q!==void 0&&(q.update(P.inputSource,P.frame,c||a),q.dispatchEvent({type:P.type,data:P.inputSource}))}function G(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",X);for(let P=0;P<R.length;P++){let U=M[P];U!==null&&(M[P]=null,R[P].disconnect(U))}F=null,B=null,m.reset();for(let P in d)delete d[P];t.setRenderTarget(x),f=null,p=null,u=null,i=null,_=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(P){if(i=P,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",G),i.addEventListener("inputsourceschange",X),w.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ct=null,J=null;w.depth&&(J=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=w.stencil?as:Ki,ct=w.stencil?rs:ii);let Mt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Mt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Ke(p.textureWidth,p.textureHeight,{format:He,type:un,depthTexture:new Ns(p.textureWidth,p.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let q={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ke(f.framebufferWidth,f.framebufferHeight,{format:He,type:un,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(P){for(let U=0;U<P.removed.length;U++){let q=P.removed[U],ct=M.indexOf(q);ct>=0&&(M[ct]=null,R[ct].disconnect(q))}for(let U=0;U<P.added.length;U++){let q=P.added[U],ct=M.indexOf(q);if(ct===-1){for(let Mt=0;Mt<R.length;Mt++)if(Mt>=M.length){M.push(q),ct=Mt;break}else if(M[Mt]===null){M[Mt]=q,ct=Mt;break}if(ct===-1)break}let J=R[ct];J&&J.connect(q)}}let z=new H,j=new H;function tt(P,U,q){z.setFromMatrixPosition(U.matrixWorld),j.setFromMatrixPosition(q.matrixWorld);let ct=z.distanceTo(j),J=U.projectionMatrix.elements,Mt=q.projectionMatrix.elements,Jt=J[14]/(J[10]-1),L=J[14]/(J[10]+1),jt=(J[9]+1)/J[5],lt=(J[9]-1)/J[5],_t=(J[8]-1)/J[0],vt=(Mt[8]+1)/Mt[0],oe=Jt*_t,bt=Jt*vt,Vt=ct/(-_t+vt),Te=Vt*-_t;if(U.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Te),P.translateZ(Vt),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),J[10]===-1)P.projectionMatrix.copy(U.projectionMatrix),P.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let xe=Jt+Vt,I=L+Vt,S=oe-Te,V=bt+(ct-Te),Z=jt*L/I*xe,et=lt*L/I*xe;P.projectionMatrix.makePerspective(S,V,Z,et,xe,I),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function ot(P,U){U===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(U.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(i===null)return;let U=P.near,q=P.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(q=m.depthFar)),D.near=b.near=v.near=U,D.far=b.far=v.far=q,(F!==D.near||B!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,B=D.far),D.layers.mask=P.layers.mask|6,v.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let ct=P.parent,J=D.cameras;ot(D,ct);for(let Mt=0;Mt<J.length;Mt++)ot(J[Mt],ct);J.length===2?tt(D,v,b):D.projectionMatrix.copy(v.projectionMatrix),xt(P,D,ct)};function xt(P,U,q){q===null?P.matrix.copy(U.matrixWorld):(P.matrix.copy(q.matrixWorld),P.matrix.invert(),P.matrix.multiply(U.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(U.projectionMatrix),P.projectionMatrixInverse.copy(U.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Ir*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(P){l=P,p!==null&&(p.fixedFoveation=P),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=P)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(P){return d[P]};let Ft=null;function Wt(P,U){if(h=U.getViewerPose(c||a),g=U,h!==null){let q=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ct=!1;q.length!==D.cameras.length&&(D.cameras.length=0,ct=!0);for(let L=0;L<q.length;L++){let jt=q[L],lt=null;if(f!==null)lt=f.getViewport(jt);else{let vt=u.getViewSubImage(p,jt);lt=vt.viewport,L===0&&(t.setRenderTargetTextures(_,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(_))}let _t=E[L];_t===void 0&&(_t=new Be,_t.layers.enable(L),_t.viewport=new re,E[L]=_t),_t.matrix.fromArray(jt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(jt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(lt.x,lt.y,lt.width,lt.height),L===0&&(D.matrix.copy(_t.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ct===!0&&D.cameras.push(_t)}let J=i.enabledFeatures;if(J&&J.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let L=u.getDepthInformation(q[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(J&&J.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<q.length;L++){let jt=q[L].camera;if(jt){let lt=d[jt];lt||(lt=new Fs,d[jt]=lt);let _t=u.getCameraImage(jt);lt.sourceTexture=_t}}}}for(let q=0;q<R.length;q++){let ct=M[q],J=R[q];ct!==null&&J!==void 0&&J.update(ct,U,c||a)}Ft&&Ft(P,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}let kt=new Nh;kt.setAnimationLoop(Wt),this.setAnimationLoop=function(P){Ft=P},this.dispose=function(){}}},Ai=new bn,Ag=new Ie;function Cg(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ul(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,w,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ze&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ze&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=t.get(d),x=w.envMap,_=w.envMapRotation;x&&(m.envMap.value=x,Ai.copy(_),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(Ai)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ze&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Rg(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){let _=x.program;n.uniformBlockBinding(w,_)}function c(w,x){let _=i[w.id];_===void 0&&(g(w),_=h(w),i[w.id]=_,w.addEventListener("dispose",m));let R=x.program;n.updateUBOMapping(w,R);let M=t.render.frame;r[w.id]!==M&&(p(w),r[w.id]=M)}function h(w){let x=u();w.__bindingPointIndex=x;let _=s.createBuffer(),R=w.__size,M=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let x=i[w.id],_=w.uniforms,R=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let M=0,A=_.length;M<A;M++){let C=Array.isArray(_[M])?_[M]:[_[M]];for(let v=0,b=C.length;v<b;v++){let E=C[v];if(f(E,M,v,R)===!0){let D=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],B=0;for(let W=0;W<F.length;W++){let G=F[W],X=y(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,D+B,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,x,_,R){let M=w.value,A=x+"_"+_;if(R[A]===void 0)return typeof M=="number"||typeof M=="boolean"?R[A]=M:R[A]=M.clone(),!0;{let C=R[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return R[A]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(w){let x=w.uniforms,_=0,R=16;for(let A=0,C=x.length;A<C;A++){let v=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,E=v.length;b<E;b++){let D=v[b],F=Array.isArray(D.value)?D.value:[D.value];for(let B=0,W=F.length;B<W;B++){let G=F[B],X=y(G),z=_%R,j=z%X.boundary,tt=z+j;_+=j,tt!==0&&R-tt<X.storage&&(_+=R-tt),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=X.storage}}}let M=_%R;return M>0&&(_+=R-M),w.__size=_,w.__cache={},this}function y(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){let x=w.target;x.removeEventListener("dispose",m);let _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function d(){for(let w in i)s.deleteBuffer(i[w]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Ya=class{constructor(t={}){let{canvas:e=ih(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,d=null,w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=nn;let M=0,A=0,C=null,v=-1,b=null,E=new re,D=new re,F=null,B=new Zt(0),W=0,G=e.width,X=e.height,z=1,j=null,tt=null,ot=new re(0,0,G,X),xt=new re(0,0,G,X),Ft=!1,Wt=new Us,kt=!1,P=!1,U=new Ie,q=new H,ct=new re,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Jt(){return C===null?z:1}let L=n;function jt(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",it,!1),L===null){let O="webgl2";if(L=jt(O,T),L===null)throw jt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let lt,_t,vt,oe,bt,Vt,Te,xe,I,S,V,Z,et,K,It,ht,Et,At,rt,gt,Nt,Ct,pt,qt;function N(){lt=new Yp(L),lt.init(),Ct=new wg(L,lt),_t=new Bp(L,lt,t,Ct),vt=new bg(L,lt),_t.reversedDepthBuffer&&p&&vt.buffers.depth.setReversed(!0),oe=new Kp(L),bt=new cg,Vt=new Sg(L,lt,vt,bt,_t,Ct,oe),Te=new Hp(_),xe=new Xp(_),I=new ed(L),pt=new Op(L,I),S=new $p(L,I,oe,pt),V=new jp(L,S,I,oe),rt=new Jp(L,_t,Vt),ht=new Vp(bt),Z=new lg(_,Te,xe,lt,_t,pt,ht),et=new Cg(_,bt),K=new ug,It=new xg(lt),At=new zp(_,Te,xe,vt,V,f,l),Et=new yg(_,V,_t),qt=new Rg(L,oe,_t,vt),gt=new kp(L,lt,oe),Nt=new Zp(L,lt,oe),oe.programs=Z.programs,_.capabilities=_t,_.extensions=lt,_.properties=bt,_.renderLists=K,_.shadowMap=Et,_.state=vt,_.info=oe}N();let at=new Cl(_,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(G,X,!1))},this.getSize=function(T){return T.set(G,X)},this.setSize=function(T,O,Y=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,X=O,e.width=Math.floor(T*z),e.height=Math.floor(O*z),Y===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(G*z,X*z).floor()},this.setDrawingBufferSize=function(T,O,Y){G=T,X=O,z=Y,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,O,Y,$){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,O,Y,$),vt.viewport(E.copy(ot).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(xt)},this.setScissor=function(T,O,Y,$){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,O,Y,$),vt.scissor(D.copy(xt).multiplyScalar(z).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(T){vt.setScissorTest(Ft=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){tt=T},this.getClearColor=function(T){return T.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let $=0;if(T){let k=!1;if(C!==null){let st=C.texture.format;k=st===pa||st===fa||st===da}if(k){let st=C.texture.type,mt=st===un||st===ii||st===ss||st===rs||st===ha||st===ua,wt=At.getClearColor(),yt=At.getClearAlpha(),Ut=wt.r,zt=wt.g,Pt=wt.b;mt?(g[0]=Ut,g[1]=zt,g[2]=Pt,g[3]=yt,L.clearBufferuiv(L.COLOR,0,g)):(y[0]=Ut,y[1]=zt,y[2]=Pt,y[3]=yt,L.clearBufferiv(L.COLOR,0,y))}else $|=L.COLOR_BUFFER_BIT}O&&($|=L.DEPTH_BUFFER_BIT),Y&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",it,!1),At.dispose(),K.dispose(),It.dispose(),bt.dispose(),Te.dispose(),xe.dispose(),V.dispose(),pt.dispose(),qt.dispose(),Z.dispose(),at.dispose(),at.removeEventListener("sessionstart",yn),at.removeEventListener("sessionend",ql),ai.stop()};function ut(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=oe.autoReset,O=Et.enabled,Y=Et.autoUpdate,$=Et.needsUpdate,k=Et.type;N(),oe.autoReset=T,Et.enabled=O,Et.autoUpdate=Y,Et.needsUpdate=$,Et.type=k}function it(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){let O=T.target;O.removeEventListener("dispose",Q),Tt(O)}function Tt(T){Ht(T),bt.remove(T)}function Ht(T){let O=bt.get(T).programs;O!==void 0&&(O.forEach(function(Y){Z.releaseProgram(Y)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,$,k,st){O===null&&(O=J);let mt=k.isMesh&&k.matrixWorld.determinant()<0,wt=Qh(T,O,Y,$,k);vt.setMaterial($,mt);let yt=Y.index,Ut=1;if($.wireframe===!0){if(yt=S.getWireframeAttribute(Y),yt===void 0)return;Ut=2}let zt=Y.drawRange,Pt=Y.attributes.position,Kt=zt.start*Ut,le=(zt.start+zt.count)*Ut;st!==null&&(Kt=Math.max(Kt,st.start*Ut),le=Math.min(le,(st.start+st.count)*Ut)),yt!==null?(Kt=Math.max(Kt,0),le=Math.min(le,yt.count)):Pt!=null&&(Kt=Math.max(Kt,0),le=Math.min(le,Pt.count));let we=le-Kt;if(we<0||we===1/0)return;pt.setup(k,$,wt,Y,yt);let me,ce=gt;if(yt!==null&&(me=I.get(yt),ce=Nt,ce.setIndex(me)),k.isMesh)$.wireframe===!0?(vt.setLineWidth($.wireframeLinewidth*Jt()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(k.isLine){let Lt=$.linewidth;Lt===void 0&&(Lt=1),vt.setLineWidth(Lt*Jt()),k.isLineSegments?ce.setMode(L.LINES):k.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else k.isPoints?ce.setMode(L.POINTS):k.isSprite&&ce.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Lt=k._multiDrawStarts,ye=k._multiDrawCounts,ee=k._multiDrawCount,je=yt?I.get(yt).bytesPerElement:1,Ui=bt.get($).currentProgram.getUniforms();for(let Qe=0;Qe<ee;Qe++)Ui.setValue(L,"_gl_DrawID",Qe),ce.render(Lt[Qe]/je,ye[Qe])}else if(k.isInstancedMesh)ce.renderInstances(Kt,we,k.count);else if(Y.isInstancedBufferGeometry){let Lt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ye=Math.min(Y.instanceCount,Lt);ce.renderInstances(Kt,we,ye)}else ce.render(Kt,we)};function de(T,O,Y){T.transparent===!0&&T.side===qe&&T.forceSinglePass===!1?(T.side=ze,T.needsUpdate=!0,rr(T,O,Y),T.side=Fn,T.needsUpdate=!0,rr(T,O,Y),T.side=qe):rr(T,O,Y)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),d=It.get(Y),d.init(O),x.push(d),Y.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),T!==Y&&T.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let $=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let st=k.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){let wt=st[mt];de(wt,Y,k),$.add(wt)}else de(st,Y,k),$.add(st)}),d=x.pop(),$},this.compileAsync=function(T,O,Y=null){let $=this.compile(T,O,Y);return new Promise(k=>{function st(){if($.forEach(function(mt){bt.get(mt).currentProgram.isReady()&&$.delete(mt)}),$.size===0){k(T);return}setTimeout(st,10)}lt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ne=null;function Rn(T){ne&&ne(T)}function yn(){ai.stop()}function ql(){ai.start()}let ai=new Nh;ai.setAnimationLoop(Rn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(T){ne=T,at.setAnimationLoop(T),T===null?ai.stop():ai.start()},at.addEventListener("sessionstart",yn),at.addEventListener("sessionend",ql),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,O,C),d=It.get(T,x.length),d.init(O),x.push(d),U.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Wt.setFromProjectionMatrix(U,_n,O.reversedDepth),P=this.localClippingEnabled,kt=ht.init(this.clippingPlanes,P),m=K.get(T,w.length),m.init(),w.push(m),at.enabled===!0&&at.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&uo(st,O,-1/0,_.sortObjects)}uo(T,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,tt),Mt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Mt&&At.addToRenderList(m,T),this.info.render.frame++,kt===!0&&ht.beginShadows();let Y=d.state.shadowsArray;Et.render(Y,T,O),kt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,k=m.transmissive;if(d.setupLights(),O.isArrayCamera){let st=O.cameras;if(k.length>0)for(let mt=0,wt=st.length;mt<wt;mt++){let yt=st[mt];Yl($,k,T,yt)}Mt&&At.render(T);for(let mt=0,wt=st.length;mt<wt;mt++){let yt=st[mt];Xl(m,T,yt,yt.viewport)}}else k.length>0&&Yl($,k,T,O),Mt&&At.render(T),Xl(m,T,O);C!==null&&A===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(_,T,O),pt.resetDefaultState(),v=-1,b=null,x.pop(),x.length>0?(d=x[x.length-1],kt===!0&&ht.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function uo(T,O,Y,$){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Wt.intersectsSprite(T)){$&&ct.setFromMatrixPosition(T.matrixWorld).applyMatrix4(U);let mt=V.update(T),wt=T.material;wt.visible&&m.push(T,mt,wt,Y,ct.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Wt.intersectsObject(T))){let mt=V.update(T),wt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ct.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),ct.copy(mt.boundingSphere.center)),ct.applyMatrix4(T.matrixWorld).applyMatrix4(U)),Array.isArray(wt)){let yt=mt.groups;for(let Ut=0,zt=yt.length;Ut<zt;Ut++){let Pt=yt[Ut],Kt=wt[Pt.materialIndex];Kt&&Kt.visible&&m.push(T,mt,Kt,Y,ct.z,Pt)}}else wt.visible&&m.push(T,mt,wt,Y,ct.z,null)}}let st=T.children;for(let mt=0,wt=st.length;mt<wt;mt++)uo(st[mt],O,Y,$)}function Xl(T,O,Y,$){let k=T.opaque,st=T.transmissive,mt=T.transparent;d.setupLightsView(Y),kt===!0&&ht.setGlobalState(_.clippingPlanes,Y),$&&vt.viewport(E.copy($)),k.length>0&&sr(k,O,Y),st.length>0&&sr(st,O,Y),mt.length>0&&sr(mt,O,Y),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Yl(T,O,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new Ke(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?si:un,minFilter:wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let st=d.state.transmissionRenderTarget[$.id],mt=$.viewport||E;st.setSize(mt.z*_.transmissionResolutionScale,mt.w*_.transmissionResolutionScale);let wt=_.getRenderTarget(),yt=_.getActiveCubeFace(),Ut=_.getActiveMipmapLevel();_.setRenderTarget(st),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),Mt&&At.render(Y);let zt=_.toneMapping;_.toneMapping=Gn;let Pt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),kt===!0&&ht.setGlobalState(_.clippingPlanes,$),sr(T,Y,$),Vt.updateMultisampleRenderTarget(st),Vt.updateRenderTargetMipmap(st),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let le=0,we=O.length;le<we;le++){let me=O[le],ce=me.object,Lt=me.geometry,ye=me.material,ee=me.group;if(ye.side===qe&&ce.layers.test($.layers)){let je=ye.side;ye.side=ze,ye.needsUpdate=!0,$l(ce,Y,$,Lt,ye,ee),ye.side=je,ye.needsUpdate=!0,Kt=!0}}Kt===!0&&(Vt.updateMultisampleRenderTarget(st),Vt.updateRenderTargetMipmap(st))}_.setRenderTarget(wt,yt,Ut),_.setClearColor(B,W),Pt!==void 0&&($.viewport=Pt),_.toneMapping=zt}function sr(T,O,Y){let $=O.isScene===!0?O.overrideMaterial:null;for(let k=0,st=T.length;k<st;k++){let mt=T[k],wt=mt.object,yt=mt.geometry,Ut=mt.group,zt=mt.material;zt.allowOverride===!0&&$!==null&&(zt=$),wt.layers.test(Y.layers)&&$l(wt,O,Y,yt,zt,Ut)}}function $l(T,O,Y,$,k,st){T.onBeforeRender(_,O,Y,$,k,st),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,O,Y,$,T,st),k.transparent===!0&&k.side===qe&&k.forceSinglePass===!1?(k.side=ze,k.needsUpdate=!0,_.renderBufferDirect(Y,O,$,k,T,st),k.side=Fn,k.needsUpdate=!0,_.renderBufferDirect(Y,O,$,k,T,st),k.side=qe):_.renderBufferDirect(Y,O,$,k,T,st),T.onAfterRender(_,O,Y,$,k,st)}function rr(T,O,Y){O.isScene!==!0&&(O=J);let $=bt.get(T),k=d.state.lights,st=d.state.shadowsArray,mt=k.state.version,wt=Z.getParameters(T,k.state,st,O,Y),yt=Z.getProgramCacheKey(wt),Ut=$.programs;$.environment=T.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(T.isMeshStandardMaterial?xe:Te).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Q),Ut=new Map,$.programs=Ut);let zt=Ut.get(yt);if(zt!==void 0){if($.currentProgram===zt&&$.lightsStateVersion===mt)return Kl(T,wt),zt}else wt.uniforms=Z.getUniforms(T),T.onBeforeCompile(wt,_),zt=Z.acquireProgram(wt,yt),Ut.set(yt,zt),$.uniforms=wt.uniforms;let Pt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=ht.uniform),Kl(T,wt),$.needsLights=eu(T),$.lightsStateVersion=mt,$.needsLights&&(Pt.ambientLightColor.value=k.state.ambient,Pt.lightProbe.value=k.state.probe,Pt.directionalLights.value=k.state.directional,Pt.directionalLightShadows.value=k.state.directionalShadow,Pt.spotLights.value=k.state.spot,Pt.spotLightShadows.value=k.state.spotShadow,Pt.rectAreaLights.value=k.state.rectArea,Pt.ltc_1.value=k.state.rectAreaLTC1,Pt.ltc_2.value=k.state.rectAreaLTC2,Pt.pointLights.value=k.state.point,Pt.pointLightShadows.value=k.state.pointShadow,Pt.hemisphereLights.value=k.state.hemi,Pt.directionalShadowMap.value=k.state.directionalShadowMap,Pt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pt.spotShadowMap.value=k.state.spotShadowMap,Pt.spotLightMatrix.value=k.state.spotLightMatrix,Pt.spotLightMap.value=k.state.spotLightMap,Pt.pointShadowMap.value=k.state.pointShadowMap,Pt.pointShadowMatrix.value=k.state.pointShadowMatrix),$.currentProgram=zt,$.uniformsList=null,zt}function Zl(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=cs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Kl(T,O){let Y=bt.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Qh(T,O,Y,$,k){O.isScene!==!0&&(O=J),Vt.resetTextureUnits();let st=O.fog,mt=$.isMeshStandardMaterial?O.environment:null,wt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:zn,yt=($.isMeshStandardMaterial?xe:Te).get($.envMap||mt),Ut=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,zt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pt=!!Y.morphAttributes.position,Kt=!!Y.morphAttributes.normal,le=!!Y.morphAttributes.color,we=Gn;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=_.toneMapping);let me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ce=me!==void 0?me.length:0,Lt=bt.get($),ye=d.state.lights;if(kt===!0&&(P===!0||T!==b)){let We=T===b&&$.id===v;ht.setState($,T,We)}let ee=!1;$.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ye.state.version||Lt.outputColorSpace!==wt||k.isBatchedMesh&&Lt.batching===!1||!k.isBatchedMesh&&Lt.batching===!0||k.isBatchedMesh&&Lt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Lt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Lt.instancing===!1||!k.isInstancedMesh&&Lt.instancing===!0||k.isSkinnedMesh&&Lt.skinning===!1||!k.isSkinnedMesh&&Lt.skinning===!0||k.isInstancedMesh&&Lt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Lt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Lt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Lt.instancingMorph===!1&&k.morphTexture!==null||Lt.envMap!==yt||$.fog===!0&&Lt.fog!==st||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ht.numPlanes||Lt.numIntersection!==ht.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==zt||Lt.morphTargets!==Pt||Lt.morphNormals!==Kt||Lt.morphColors!==le||Lt.toneMapping!==we||Lt.morphTargetsCount!==ce)&&(ee=!0):(ee=!0,Lt.__version=$.version);let je=Lt.currentProgram;ee===!0&&(je=rr($,O,k));let Ui=!1,Qe=!1,xs=!1,Me=je.getUniforms(),on=Lt.uniforms;if(vt.useProgram(je.program)&&(Ui=!0,Qe=!0,xs=!0),$.id!==v&&(v=$.id,Qe=!0),Ui||b!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Me.setValue(L,"projectionMatrix",T.projectionMatrix),Me.setValue(L,"viewMatrix",T.matrixWorldInverse);let Ye=Me.map.cameraPosition;Ye!==void 0&&Ye.setValue(L,q.setFromMatrixPosition(T.matrixWorld)),_t.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Me.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Qe=!0,xs=!0)}if(k.isSkinnedMesh){Me.setOptional(L,k,"bindMatrix"),Me.setOptional(L,k,"bindMatrixInverse");let We=k.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Me.setValue(L,"boneTexture",We.boneTexture,Vt))}k.isBatchedMesh&&(Me.setOptional(L,k,"batchingTexture"),Me.setValue(L,"batchingTexture",k._matricesTexture,Vt),Me.setOptional(L,k,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",k._indirectTexture,Vt),Me.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",k._colorsTexture,Vt));let ln=Y.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&rt.update(k,Y,je),(Qe||Lt.receiveShadow!==k.receiveShadow)&&(Lt.receiveShadow=k.receiveShadow,Me.setValue(L,"receiveShadow",k.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(on.envMap.value=yt,on.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),Qe&&(Me.setValue(L,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&tu(on,xs),st&&$.fog===!0&&et.refreshFogUniforms(on,st),et.refreshMaterialUniforms(on,$,z,X,d.state.transmissionRenderTarget[T.id]),cs.upload(L,Zl(Lt),on,Vt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(cs.upload(L,Zl(Lt),on,Vt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Me.setValue(L,"center",k.center),Me.setValue(L,"modelViewMatrix",k.modelViewMatrix),Me.setValue(L,"normalMatrix",k.normalMatrix),Me.setValue(L,"modelMatrix",k.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let We=$.uniformsGroups;for(let Ye=0,fo=We.length;Ye<fo;Ye++){let oi=We[Ye];qt.update(oi,je),qt.bind(oi,je)}}return je}function tu(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function eu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,O,Y){let $=bt.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),bt.get(T.texture).__webglTexture=O,bt.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Y=bt.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};let nu=L.createFramebuffer();this.setRenderTarget=function(T,O=0,Y=0){C=T,M=O,A=Y;let $=!0,k=null,st=!1,mt=!1;if(T){let yt=bt.get(T);if(yt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(yt.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(yt.__hasExternalTextures)Vt.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Pt=T.depthTexture;if(yt.__boundDepthTexture!==Pt){if(Pt!==null&&bt.has(Pt)&&(T.width!==Pt.image.width||T.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);let zt=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?k=zt[O][Y]:k=zt[O],st=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?k=bt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[Y]:k=zt,E.copy(T.viewport),D.copy(T.scissor),F=T.scissorTest}else E.copy(ot).multiplyScalar(z).floor(),D.copy(xt).multiplyScalar(z).floor(),F=Ft;if(Y!==0&&(k=nu),vt.bindFramebuffer(L.FRAMEBUFFER,k)&&$&&vt.drawBuffers(T,k),vt.viewport(E),vt.scissor(D),vt.setScissorTest(F),st){let yt=bt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,Y)}else if(mt){let yt=O;for(let Ut=0;Ut<T.textures.length;Ut++){let zt=bt.get(T.textures[Ut]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ut,zt.__webglTexture,Y,yt)}}else if(T!==null&&Y!==0){let yt=bt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yt.__webglTexture,Y)}v=-1},this.readRenderTargetPixels=function(T,O,Y,$,k,st,mt,wt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){vt.bindFramebuffer(L.FRAMEBUFFER,yt);try{let Ut=T.textures[wt],zt=Ut.format,Pt=Ut.type;if(!_t.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-$&&Y>=0&&Y<=T.height-k&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+wt),L.readPixels(O,Y,$,k,Ct.convert(zt),Ct.convert(Pt),st))}finally{let Ut=C!==null?bt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,$,k,st,mt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt)if(O>=0&&O<=T.width-$&&Y>=0&&Y<=T.height-k){vt.bindFramebuffer(L.FRAMEBUFFER,yt);let Ut=T.textures[wt],zt=Ut.format,Pt=Ut.type;if(!_t.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,st.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+wt),L.readPixels(O,Y,$,k,Ct.convert(zt),Ct.convert(Pt),0);let le=C!==null?bt.get(C).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,le);let we=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await sh(L,we,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,st),L.deleteBuffer(Kt),L.deleteSync(we),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Y=0){let $=Math.pow(2,-Y),k=Math.floor(T.image.width*$),st=Math.floor(T.image.height*$),mt=O!==null?O.x:0,wt=O!==null?O.y:0;Vt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,mt,wt,k,st),vt.unbindTexture()};let iu=L.createFramebuffer(),su=L.createFramebuffer();this.copyTextureToTexture=function(T,O,Y=null,$=null,k=0,st=null){st===null&&(k!==0?(Ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=k,k=0):st=0);let mt,wt,yt,Ut,zt,Pt,Kt,le,we,me=T.isCompressedTexture?T.mipmaps[st]:T.image;if(Y!==null)mt=Y.max.x-Y.min.x,wt=Y.max.y-Y.min.y,yt=Y.isBox3?Y.max.z-Y.min.z:1,Ut=Y.min.x,zt=Y.min.y,Pt=Y.isBox3?Y.min.z:0;else{let ln=Math.pow(2,-k);mt=Math.floor(me.width*ln),wt=Math.floor(me.height*ln),T.isDataArrayTexture?yt=me.depth:T.isData3DTexture?yt=Math.floor(me.depth*ln):yt=1,Ut=0,zt=0,Pt=0}$!==null?(Kt=$.x,le=$.y,we=$.z):(Kt=0,le=0,we=0);let ce=Ct.convert(O.format),Lt=Ct.convert(O.type),ye;O.isData3DTexture?(Vt.setTexture3D(O,0),ye=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),ye=L.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),ye=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let ee=L.getParameter(L.UNPACK_ROW_LENGTH),je=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ui=L.getParameter(L.UNPACK_SKIP_PIXELS),Qe=L.getParameter(L.UNPACK_SKIP_ROWS),xs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pt);let Me=T.isDataArrayTexture||T.isData3DTexture,on=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let ln=bt.get(T),We=bt.get(O),Ye=bt.get(ln.__renderTarget),fo=bt.get(We.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Ye.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,fo.__webglFramebuffer);for(let oi=0;oi<yt;oi++)Me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(T).__webglTexture,k,Pt+oi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(O).__webglTexture,st,we+oi)),L.blitFramebuffer(Ut,zt,mt,wt,Kt,le,mt,wt,L.DEPTH_BUFFER_BIT,L.NEAREST);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||bt.has(T)){let ln=bt.get(T),We=bt.get(O);vt.bindFramebuffer(L.READ_FRAMEBUFFER,iu),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,su);for(let Ye=0;Ye<yt;Ye++)Me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ln.__webglTexture,k,Pt+Ye):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ln.__webglTexture,k),on?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,We.__webglTexture,st,we+Ye):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,We.__webglTexture,st),k!==0?L.blitFramebuffer(Ut,zt,mt,wt,Kt,le,mt,wt,L.COLOR_BUFFER_BIT,L.NEAREST):on?L.copyTexSubImage3D(ye,st,Kt,le,we+Ye,Ut,zt,mt,wt):L.copyTexSubImage2D(ye,st,Kt,le,Ut,zt,mt,wt);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else on?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(ye,st,Kt,le,we,mt,wt,yt,ce,Lt,me.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(ye,st,Kt,le,we,mt,wt,yt,ce,me.data):L.texSubImage3D(ye,st,Kt,le,we,mt,wt,yt,ce,Lt,me):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,st,Kt,le,mt,wt,ce,Lt,me.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,st,Kt,le,me.width,me.height,ce,me.data):L.texSubImage2D(L.TEXTURE_2D,st,Kt,le,mt,wt,ce,Lt,me);L.pixelStorei(L.UNPACK_ROW_LENGTH,ee),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,je),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ui),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xs),st===0&&O.generateMipmaps&&L.generateMipmap(ye),vt.unbindTexture()},this.initRenderTarget=function(T){bt.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){M=0,A=0,C=null,vt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Bt=Math.PI*2,ie=(s,t=0,e=1)=>s<t?t:s>e?e:s,Dt=(s,t,e)=>s+(t-s)*e,Bh=(s,t,e)=>(e=ie((e-s)/(t-s)),e*e*(3-2*e)),$t=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),Rt=Math.hypot,En=(s,t)=>{let e=(t-s)%Bt;return e>Math.PI&&(e-=Bt),e<-Math.PI&&(e+=Bt),e},nt=(s=1,t)=>t===void 0?Math.random()*s:s+Math.random()*(t-s),Za=s=>s[Math.random()*s.length|0];function Ka(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ds=s=>{let t=parseInt(s.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},he=s=>Math.sin(s),ue=s=>Math.cos(s),ve=(s,t)=>Math.atan2(s,t);function Il(s){let t=Ka(s),e=new Float32Array(65536);for(let r=0;r<65536;r++)e[r]=t();let n=r=>r*r*(3-2*r),i=(r,a)=>{let o=Math.floor(r),l=Math.floor(a),c=n(r-o),h=n(a-l),u=(l&255)*256,p=(l+1&255)*256,f=o&255,g=o+1&255;return Dt(Dt(e[u+f],e[u+g],c),Dt(e[p+f],e[p+g],c),h)};return(r,a,o=4)=>{let l=0,c=.5,h=0;for(let u=0;u<o;u++)l+=i(r,a)*c,h+=c,c*=.5,r=r*2.03+17.1,a=a*2.03+9.7;return l/h}}var Ii=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){let a=s[i],o=s[r];a.z>e!=o.z>e&&t<(o.x-a.x)*(e-a.z)/(o.z-a.z)+a.x&&(n=!n)}return n},js=(s,t,e,n,i,r)=>{let a=i-e,o=r-n,l=a*a+o*o,c=l?ie(((s-e)*a+(t-n)*o)/l):0;return Rt(s-e-a*c,t-n-o*c)},Ja=(s,t,e,n,i,r,a,o)=>{let l=(c,h,u,p,f,g)=>(u-c)*(g-h)-(p-h)*(f-c);return l(s,t,e,n,i,r)*l(s,t,e,n,a,o)<0&&l(i,r,a,o,s,t)*l(i,r,a,o,e,n)<0},Pl=s=>{let t=0;for(let e=0,n=s.length-1;e<s.length;n=e++)t+=s[n].x*s[e].z-s[e].x*s[n].z;return t/2};var Ll=class{constructor(){this.p=[],this.n=[],this.s=[],this.k=[],this.t=[],this.i=[]}v(t,e,n,i,r=0,a=0,o=0,l=0,c=0){let h=Math.hypot(...e)||1;return this.p.push(...t),this.n.push(e[0]/h,e[1]/h,e[2]/h),this.s.push(n),this.k.push(i,r,a,o),this.t.push(l,c),this.s.length-1}grid(t,e,n){let i=this.s.length;for(let r=0;r<=t;r++)for(let a=0;a<=e;a++)this.v(...n(r/t,a/e));for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=i+r*(e+1)+a,l=o+e+1;this.i.push(o,l,o+1,o+1,l,l+1)}}relax(t){let e=this.p,n=this.n;for(let i=t;i<this.s.length;i++)n[i*3]=n[i*3+1]=n[i*3+2]=0;for(let i=0;i<this.i.length;i+=3){let[r,a,o]=[this.i[i],this.i[i+1],this.i[i+2]];if(r<t)continue;let l=e[a*3]-e[r*3],c=e[a*3+1]-e[r*3+1],h=e[a*3+2]-e[r*3+2],u=e[o*3]-e[r*3],p=e[o*3+1]-e[r*3+1],f=e[o*3+2]-e[r*3+2],g=c*f-h*p,y=h*u-l*f,m=l*p-c*u;for(let d of[r,a,o])n[d*3]+=g,n[d*3+1]+=y,n[d*3+2]+=m}for(let i=t;i<this.s.length;i++){let r=Math.hypot(n[i*3],n[i*3+1],n[i*3+2])||1;n[i*3]/=r,n[i*3+1]/=r,n[i*3+2]/=r}}tube(t,e,n,i={}){let r=t.length,a=i.s??0,o=i.kind??2,l=[0,1,0];this.grid(r-1,n,(c,h)=>{let u=Math.round(c*(r-1)),p=t[Math.max(0,u-1)],f=t[Math.min(r-1,u+1)],g=[f[0]-p[0],f[1]-p[1],f[2]-p[2]],y=Math.hypot(...g)||1;g=g.map(C=>C/y);let m=Math.abs(g[1])>.92?[1,0,0]:l,d=[m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0]];y=Math.hypot(...d),d=d.map(C=>C/y);let w=[g[1]*d[2]-g[2]*d[1],g[2]*d[0]-g[0]*d[2],g[0]*d[1]-g[1]*d[0]],x=h*Bt,_=Math.cos(x),R=Math.sin(x),M=e[u],A=[d[0]*_+w[0]*R,d[1]*_+w[1]*R,d[2]*_+w[2]*R];return[[t[u][0]+A[0]*M,t[u][1]+A[1]*M,t[u][2]+A[2]*M],A,a,o,c,h,0,i.flag||0,0]})}build(){let t=new Vn,e=(n,i,r)=>t.setAttribute(n,new Ee(new Float32Array(i),r));return e("position",this.p,3),e("normal",this.n,3),e("aS",this.s,1),e("aK",this.k,4),e("aT",this.t,2),t.setIndex(this.i),t}},fs=(s,t)=>{for(let e=1;e<s.length;e++)if(t<=s[e][0]){let n=s[e-1],i=s[e],r=(t-n[0])/(i[0]-n[0]);return r=r*r*(3-2*r),Dt(n[1],i[1],r)}return s[s.length-1][1]},Je=(s,t,e)=>[Dt(s[0],t[0],e),Dt(s[1],t[1],e),Dt(s[2],t[2],e)],ja=(s,t)=>{let e=[];for(let n=0;n<=t;n++){let i=n/t,r=s.map(a=>[...a]);for(;r.length>1;)r=r.slice(1).map((a,o)=>Je(r[o],a,i));e.push(r[0])}return e};function Vh(s={}){let t=new Ll,e=s.q??1,n=s.wing??1,i=Math.round((s.rows??44)*e),r=Math.round(12*Math.max(.6,e)),a=s.r||[[0,.27],[.06,.25],[.16,.36],[.27,.66],[.36,.7],[.46,.56],[.56,.4],[.72,.24],[.88,.12],[1,.02]],o=s.flat??.92;t.grid(i,r,(g,y)=>{let m=g,d=fs(a,m),w=y*Bt+Math.PI/2,x=Math.cos(w),_=Math.sin(w),R=.004,M=(fs(a,Math.min(1,m+R))-fs(a,Math.max(0,m-R)))/(2*R)/10;return[[x*d,_*d*o*(_<0?.9:1),0],[x,_/o,M],m,0,m,y,_]});let l=s.head??1,c=s.skull||[[-.35,.24,.22,-.22],[-.05,.38,.34,-.22],[.25,.45,.4,-.14],[.5,.37,.34,-.07],[.75,.25,.21,-.05],[1.05,.235,.19,-.05],[1.3,.2,.17,-.04],[1.45,.12,.1,-.02],[1.5,.01,.03,0]],h=(g,y,m=0)=>{let d=t.s.length,w=Math.max(8,r);t.grid(g.length-1,w,(x,_)=>{let R=g[Math.round(x*(g.length-1))],M=_*Bt+Math.PI/2,A=Math.cos(M),C=Math.sin(M);return[[Math.sign(A)*Math.pow(Math.abs(A),.8)*R[1]*l,(C>0?R[2]*Math.pow(C,.85):-R[3]*C)*l,R[0]*l],[A,C,0],0,m,.02+x*.05,_,C,y,0]}),t.relax(d);for(let x=d;x<t.s.length;x++){let _=x*3;t.n[_]*t.p[_]+t.n[_+1]*t.p[_+1]<0&&(t.n[_]*=-1,t.n[_+1]*=-1,t.n[_+2]*=-1)}};h(c,0),h(s.jaw||[[.05,.3,-.08,-.3],[.4,.3,-.1,-.29],[.75,.2,-.1,-.22],[1.05,.17,-.09,-.19],[1.27,.1,-.08,-.14],[1.32,.01,-.09,-.1]],2),t.grid(1,1,(g,y)=>[[(y-.5)*.42*l*(1-g*.45),-.085*l,(.2+g*1.05)*l],[0,1,0],0,5,g,y,0,2,0]);for(let g of[-1,1]){let y=[g*.375*l,.17*l,.4*l],m=(s.eye??.085)*l;t.grid(6,8,(d,w)=>{let x=d*Math.PI,_=w*Bt,R=[Math.sin(x)*Math.cos(_),Math.cos(x),Math.sin(x)*Math.sin(_)];return[[y[0]+R[0]*m*.75,y[1]+R[1]*m,y[2]+R[2]*m*1.5],R,0,3,d,w]}),t.tube(ja([[g*.3,.3,.72],[g*.45,.36,.45],[g*.5,.36,.12],[g*.52,.5,-.22]].map(d=>d.map(w=>w*l)),5),[.03,.085,.1,.08,.05,.005].map(d=>d*l),5,{kind:2}),t.tube(ja([[g*.1,.16,1.2],[g*.12,.24,1.28],[g*.12,.17,1.4]].map(d=>d.map(w=>w*l)),3),[.02,.055,.05,.01].map(d=>d*l),5,{kind:0});for(let d of s.horns||[[[.24,.3,.02],[.42,.6,-.35],[.62,.62,-1.05],[.5,.95,-1.7],.125],[[.36,.1,-.05],[.6,.12,-.35],[.7,.1,-.75],.07]]){let w=d.slice(0,-1).map(R=>[R[0]*g*l,R[1]*l,R[2]*l]),x=Math.max(4,Math.round(8*e)),_=ja(w,x);t.tube(_,_.map((R,M)=>d[d.length-1]*l*(1-Math.pow(M/x,1.4))*(1+(M%2?.09:0))+.004),e<.7?5:7,{kind:2})}for(let d of s.cheek??[[0,.55],[-.12,.42]])t.grid(1,2,(w,x)=>{let _=[[.32,-.02+d[0],.1],[.34,.14+d[0],-.1],[.62+d[1]*.35,.1+d[0]*1.6,-.35-d[1]*.7]],R=w?_[2]:Je(_[0],_[1],x);return[[R[0]*g*l,R[1]*l,R[2]*l],[g*.5,.8,.2],0,1,w,x,1]});if(e>=1)for(let d=0;d<5;d++){let w=.62+d*.16,x=Dt(.27,.17,d/4);t.tube([[g*x*l,-.03*l,w*l],[g*x*l,-.16*l-(d===4?.05:0),w*l+.01]],[.032*l,.001],4,{kind:2})}if(s.legs!==0)for(let d of[[.25,.5,.75],[.5,.42,.95]]){let w=[g*d[1],-.34,0];t.tube([[g*.22,-.2,.25*d[2]],[w[0]*1.1,-.42,-.1],[w[0]*1.15,-.5,-.55*d[2]],[w[0]*1.05,-.6,-.95*d[2]]],[.2*d[2],.21*d[2],.11,.075],6,{kind:0,s:d[0]});for(let x=-1;x<=1;x++)t.tube([[w[0]*1.05+x*.06,-.6,-.93*d[2]],[w[0]*1.05+x*.13,-.68,-1.25*d[2]]],[.045,.002],4,{kind:2,s:d[0]})}}let u=s.crest??1,p=s.crestN??26;for(let g=0;g<p;g++){let y=Dt(.02,.95,g/(p-1)),m=u*(.2+.38*Math.sin(Math.pow(1-y,.8)*Math.PI*.95))*(g%2?.72:1)+.05,d=(s.crestW??.42)*(1-.6*y),w=fs(a,y)*o,x=t.s.length;for(let _ of[-1,1])t.v([_*.05,w*.9,d*.5],[_,.3,.2],y,4,0,0),t.v([_*.05,w*.9,-d*.6],[_,.3,-.2],y,4,0,1),t.v([0,w+m,-d*.95],[_,.5,0],y,4,1,.5);t.i.push(x,x+1,x+2,x+3,x+5,x+4)}if(s.tail!==0){let g=s.tail??1;t.grid(6,2,(y,m)=>{let d=Math.sin(Math.pow(y,.7)*Math.PI)*.42*g*(y<.2?.6:1);return[[(m-.5)*2*d,m===.5?.05:0,.35-y*1.7*g],[0,1,0],.985,1,y,Math.abs(m-.5)*2,.6]}),t.grid(4,1,(y,m)=>[[0,m*Math.sin(y*Math.PI)*.4*g,.3-y*1.4*g],[1,0,0],.985,1,y,m,.6])}if(s.frill)for(let g of[-1,1])t.grid(48,2,(y,m)=>{let d=Dt(.05,.97,y),w=s.frill*(.25+.75*Math.sin(y*Math.PI))*(.8+.2*Math.cos(y*48*Math.PI)),x=fs(a,d);return[[g*(x*.85+m*w),-.02-m*.12,-m*w*.55],[0,1,0],d,1,m,y*24%1,.8,0,m*.3]});let f=(g,y,m=0)=>{for(let d of[-1,1]){let w=[.3,.32,.55],x=[1.55,.42,1.05+m],_=[2.75,.38,1.6+m],R=[[5.7,0,.55],[5.35,-.05,-1.35],[4.2,-.05,-2.55],[2.55,-.02,-2.75]],M=[.42,.1,-2.15],A=D=>[D[0]*d*y,D[1]*y,D[2]*y],C=e<.7?4:7,v=e<.7?3:6,b=(D,F,B)=>{let W=Je(D,F,B);return W[1]+=Math.sin(B*Math.PI)*.22,W[2]+=Math.sin(B*Math.PI)*.16,W};for(let D=0;D<3;D++)t.grid(C,v,(F,B)=>{let W=1-.2*Math.sin(B*Math.PI)*(D?1:.75),G=F*W,X=Je(b(_,R[D],G),b(_,R[D+1],G),B);return[A(X),[0,1,0],g,1,F,B,D===0&&B===0?0:Math.sin(B*Math.PI),1,Math.sin(B*Math.PI)*Math.sin(F*Math.PI*.85)]});t.grid(C,v*2,(D,F)=>{let B=F<.5?Je(w,x,F*2):Je(x,_,F*2-1),W=1-.17*Math.sin(F*Math.PI),G=Je(M,R[3],F),X=Je(B,G,D*W);return X[1]+=Math.sin(D*Math.PI)*.2,[A(X),[0,1,0],g,1,D,F,Math.sin(F*Math.PI),1,Math.sin(D*Math.PI*.8)*Math.sin(F*Math.PI)]}),t.grid(1,4,(D,F)=>{let B=F<.5?Je(w,x,F*2):Je(x,_,F*2-1),W=Je([.3,.25,.95],_,F);return[A(D?Je(W,B,1):B.map((G,X)=>X===2?G+.28*Math.sin(F*Math.PI):G)),[0,1,0],g,1,.3,F,.3,1,0]});let E=e<.7?4:6;t.tube([w,Je(w,x,.5),x,Je(x,_,.5),_].map(A),[.2,.16,.13,.115,.12].map(D=>D*y),E,{kind:0,s:g,flag:1});for(let D=0;D<4;D++){let F=[];for(let B=0;B<=6;B++)F.push(A(b(_,R[D],B/6*1.02)));t.tube(F,[.1,.08,.07,.058,.045,.03,.004].map(B=>B*y),e<.7?4:5,{kind:D?0:2,s:g,flag:1})}t.tube([_,[2.95,.55,2+m],[2.9,.5,2.35+m]].map(A),[.1*y,.07*y,.002],5,{kind:2,s:g,flag:1})}};if(n&&f(s.wingAt??.27,n),s.wing2&&f(s.wing2At??.5,s.wing2),s.whisk)for(let g of[-1,1])t.tube(ja([[g*.2,0,1.3],[g*.9,.15,1.4],[g*1.1,.1,.2],[g*1.5,.2,-1.2]].map(y=>y.map(m=>m*l)),10),Array.from({length:11},(y,m)=>.045*(1-m/10.5)),4,{kind:1});if(s.plates)for(let g=0;g<s.plates;g++){let y=Dt(.06,.8,g/(s.plates-1)),m=fs(a,y);for(let d of[-1,0,1]){let w=t.s.length,x=m*(d?.62:.7),_=d*m*.72,R=m*o*(d?.62:.95),M=.34*Math.sin((1-y)*2.6)+.06,A=[[_-x*.5,R-.05,.3],[_+x*.5,R-.05,.3],[_+x*.42,R-.05,-.42],[_-x*.42,R-.05,-.42],[_*1.12,R+M,-.2]];for(let[C,v,b]of[[0,1,4],[1,2,4],[2,3,4],[3,0,4]]){let E=A[C].map((W,G)=>0),D=A[v].map((W,G)=>W-A[C][G]),F=A[b].map((W,G)=>W-A[C][G]);E[0]=D[1]*F[2]-D[2]*F[1],E[1]=D[2]*F[0]-D[0]*F[2],E[2]=D[0]*F[1]-D[1]*F[0],E[1]<0&&(E[0]*=-1,E[1]*=-1,E[2]*=-1);let B=t.s.length;for(let W of[C,v,b])t.v(A[W],E,y,2,.3,.5);t.i.push(B,B+1,B+2)}}}return t.build()}var Hh={hero:{q:1.25,crestN:30},drake:{q:.8,crestN:18,horns:[[[.24,.3,.02],[.5,.55,-.3],[.75,.4,-.9],[.95,.75,-1.25],.12]],wing:.92},serpent:{q:.8,wing:.62,legs:0,frill:.55,whisk:1,crest:.75,crestW:.5,rows:60,tail:1.5,r:[[0,.27],[.06,.26],[.16,.36],[.3,.46],[.5,.44],[.7,.33],[.88,.17],[1,.02]],horns:[[[.2,.3,0],[.3,.75,-.4],[.35,.7,-1],[.3,1,-1.5],.09],[[.25,.32,-.1],[.6,.6,-.4],[.7,.75,-.9],.06]]},brute:{q:.8,wing:.86,crest:0,crestN:2,plates:13,head:1.25,tail:1.25,r:[[0,.42],[.08,.44],[.18,.62],[.3,.98],[.4,1],[.52,.78],[.66,.48],[.85,.26],[1,.08]],horns:[[[.3,.3,.1],[.85,.55,-.1],[1,.2,.5],[.72,0,.95],.17],[[.3,.35,-.1],[.55,.7,-.4],[.6,.6,-.9],.1]],cheek:[]},king:{q:1,wing:1.05,wing2:.62,crest:1.3,crestN:26,frill:.3,whisk:1,horns:[[[.22,.32,0],[.5,.8,-.3],[.8,.7,-1.1],[.55,1.3,-2],.14],[[.3,.25,-.05],[.8,.35,-.3],[1.1,.2,-.9],.09],[[.12,.36,.1],[.2,.8,-.1],[.2,1,-.7],.07]]},whelp:{q:.5,rows:22,crestN:9,crest:.8,head:1.55,eye:.13,wing:.8,tail:1.3,horns:[[[.24,.3,-.05],[.36,.5,-.25],[.4,.55,-.5],.09]],cheek:[[0,.5]],legs:0,r:[[0,.34],[.08,.34],[.2,.5],[.32,.64],[.44,.56],[.6,.36],[.8,.2],[1,.04]]}};var De=20,Dl=84,qh=new Float32Array(De*Dl*4),Qa=new vi(qh,De,Dl,He,dn);Qa.minFilter=Qa.magFilter=Ve;var Se={uT:{value:0},uSun:{value:new H(0,1,0)},uSunC:{value:new Zt},uAmb:{value:new Zt},uBnc:{value:new Zt},uFog:{value:new Zt},uCam:{value:new H},uNoise:{value:null},uFire:{value:new re(0,0,0,0)},uCl:{value:-20}},Gh=s=>`precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D uSp;uniform vec3 uSun;uniform float uCl;uniform mat4 viewMatrix,projectionMatrix;
in vec3 position,normal;in float aS;in vec4 aK;in vec2 aT;in vec4 iA,iB,c1,c2,c3,c4;
${s?"out float vA;":"out vec3 vP,vN,vL;out vec4 vK;out vec4 v1,v2,v3,v4;out float vBil;"}
vec4 P(int i,int r){return texelFetch(uSp,ivec2(clamp(i,0,${De-1}),r),0);}
void main(){int r=int(iA.x+.5);float u=min(aS,.9999)*${(De-1).toFixed(1)};int i=int(floor(u));float f=u-float(i);
vec4 a=P(i,r),b=P(i+1,r),z=i>0?P(i-1,r):2.*a-b,w=i<${De-2}?P(i+2,r):2.*b-a;
vec3 C=.5*((2.*a.xyz)+(b.xyz-z.xyz)*f+(2.*z.xyz-5.*a.xyz+4.*b.xyz-w.xyz)*f*f+(3.*a.xyz-z.xyz-3.*b.xyz+w.xyz)*f*f*f);
vec3 D=.5*((b.xyz-z.xyz)+2.*(2.*z.xyz-5.*a.xyz+4.*b.xyz-w.xyz)*f+3.*(3.*a.xyz-z.xyz-3.*b.xyz+w.xyz)*f*f);
vec3 F=-normalize(D+vec3(0,0,1e-5)),X=normalize(cross(vec3(0,1,0),F)),U=cross(F,X);float ro=mix(a.w,b.w,f),cr=cos(ro),sr=sin(ro);vec3 X2=X*cr+U*sr,U2=U*cr-X*sr;
vec3 q=position,n=normal;float bil=0.;
if(aT.x>.5&&aT.x<1.5){float sw=iB.x,ax=abs(q.x),sg=sign(q.x),wr=2.75;q.z-=sw*pow(max(ax-.3,0.),1.25)*.62;ax*=1.-sw*.3;
 float ph=iA.z,am=iA.w,t1=am*(sin(ph)*.62+.1),t2=am*(sin(ph-1.05)*.72-.04);float inn=min(ax,wr),ou=max(ax-wr,0.);
 bil=-cos(ph-.5)*am;float y=q.y+aT.y*(.16+bil*.34);
 vec2 e=vec2(cos(t1),sin(t1))*inn+vec2(cos(t1+t2),sin(t1+t2))*ou;float tt=ax>wr?t1+t2:t1;q=vec3(sg*(e.x-sin(tt)*y),e.y+cos(tt)*y,q.z+sin(ph-.3)*am*.1*ax);
 float cc=cos(tt),ss=sin(tt)*sg;n=vec3(n.x*cc-n.y*ss,n.x*ss+n.y*cc,n.z);}
else if(aT.x>1.5){float j=iB.y*.62,cj=cos(j),sj=sin(j);vec2 o=vec2(q.y+.1,q.z-.1);q.y=o.x*cj-o.y*sj-.1;q.z=o.x*sj+o.y*cj+.1;n.yz=vec2(n.y*cj-n.z*sj,n.y*sj+n.z*cj);}
else if(aT.x<.5&&aS>0.02&&aS<.98)q.xy*=iB.w;
q*=iA.y;vec3 W=C+X2*q.x+U2*q.y+F*q.z;
${s?"float h=W.y-uCl;W-=uSun*(h/uSun.y);W.y=uCl+.35;vA=c4.a;":"vP=W;vN=X2*n.x+U2*n.y+F*n.z;vL=vec3(n.y,q.y,ro);vK=aK;v1=c1;v2=c2;v3=c3;v4=vec4(c4.rgb,c4.a);v1.a=iB.z;vBil=bil;"}
gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`,Ig=`precision highp float;uniform vec3 uSun,uSunC,uAmb,uBnc,uFog,uCam;uniform float uT;uniform sampler2D uNoise;uniform vec4 uFire;
in vec3 vP,vN,vL;in vec4 vK,v1,v2,v3,v4;in float vBil;out vec4 o;
void main(){float k=vK.x;vec3 n=normalize(vN),V=normalize(uCam-vP);
 if(k>.5&&k<1.5||k>3.5){vec3 fx=dFdx(vP),fy=dFdy(vP);vec3 g=normalize(cross(fx,fy));if(dot(g,V)<0.)g=-g;n=k>3.5?normalize(g+vec3(0,.6,0)):normalize(mix(dot(n,V)<0.?-n:n,g,.5));}
 float curse=v2.a,glow=v3.a,hit=v1.a;vec3 b;float spec=.25,trans=0.;vec3 em=vec3(0);
 if(k<.5||k>4.5&&k<5.5&&false){ // hide with overlapping scales
  float belly=smoothstep(.05,-.55,vK.w);vec2 g=vec2(vK.z*20.,vK.y*62.);float fw=clamp(max(fwidth(vK.y*62.),fwidth(g.x))*1.5,0.,1.);float row=floor(g.y);vec2 c=vec2(fract(g.x+mod(row,2.)*.5)-.5,fract(g.y));float d=length(vec2(c.x*1.1,c.y*.92));float sc;if(d<.56)sc=1.-smoothstep(.36,.56,d)*.75+(.3-d)*.25;else{c=vec2(fract(g.x+mod(row+1.,2.)*.5)-.5,c.y-1.);d=length(vec2(c.x*1.1,c.y*.92));sc=.42+.3*smoothstep(1.,.5,d);}sc=mix(sc,.8,fw);
  b=mix(v1.rgb*(.62+.55*sc),v2.rgb,belly*.85);
  b*=mix(.8+.2*smoothstep(0.,.3,abs(fract(vK.y*46.)-.5)),1.,max(fw,1.-belly));b=mix(b,v1.rgb*1.25+.04,smoothstep(.5,1.,vK.w)*.35);spec=.5*sc;
 }else if(k<1.5){ // membrane
  float e=vK.y;b=mix(v3.rgb*.72,v3.rgb*1.12,smoothstep(0.,1.,e));b*=.86+.14*sin(vK.z*25.+e*6.);b=mix(b,v1.rgb,.28*(1.-vK.w)*smoothstep(1.,.6,e));trans=.75;spec=.1;b=mix(b,v2.rgb,smoothstep(.9,1.,e)*.5);
 }else if(k<2.5){b=mix(vec3(.93,.85,.68),vec3(.3,.2,.2),smoothstep(.75,.0,vK.y));b=mix(b,v2.rgb,.18);spec=.6;}
 else if(k<3.5){b=v4.rgb*.6;em=v4.rgb*1.5;}
 else if(k<4.5){b=mix(v1.rgb*.8,v3.rgb*1.15,vK.y);spec=.2;}
 else{b=vec3(.5,.08,.08);em=v4.rgb*glow*.8;}
 // the ash curse: dark hide with moving violet cracks
 if(curse>.001){vec2 cu=k<.5?vec2(vK.y*2.6,abs(vK.z-.5)*.5):k<1.5?vK.yz*vec2(.35,.3):vK.yz*.2;float c=texture(uNoise,cu+vec2(uT*.012,v1.r)).r,d=texture(uNoise,cu*2.7-uT*.02).g;float cr=smoothstep(.055,.0,abs(c-.5+.2*(d-.5)))*(.55+.45*sin(uT*2.+vK.y*9.));vec3 dk=mix(vec3(.075,.05,.12),b*.32,.35);if(k<2.5||k>3.5){b=mix(b,dk+(k>.5&&k<1.5?v4.rgb*.09:vec3(0)),curse);em+=v4.rgb*cr*curse*(k<1.5&&k>.5?.34:1.15);}}
 float nl=dot(n,uSun),df=clamp(nl*.72+.28,0.,1.);df=mix(df,smoothstep(.12,.72,df),.45);
 vec3 L=uAmb*(.62+.38*n.y)+uBnc*clamp(-n.y*.6+.25,0.,1.)*.55+uSunC*df*.95;
 L+=uSunC*trans*clamp(-nl,0.,1.)*.75;
 vec3 fd=uFire.xyz-vP;float fl=uFire.w/(1.+dot(fd,fd)*.012);L+=vec3(1.3,.55,.16)*fl*(.45+.55*clamp(dot(n,normalize(fd)),0.,1.));
 vec3 col=b*L;vec3 Hh=normalize(uSun+V);col+=uSunC*pow(clamp(dot(n,Hh),0.,1.),34.)*spec*.7;
 float rim=pow(1.-clamp(dot(n,V),0.,1.),3.);col+=mix(uSunC*.55,v4.rgb*.9,curse)*rim*(.35+.65*clamp(n.y+.3,0.,1.))*(k>.5&&k<1.5?.25:.75)*(1.+curse*.6);
 em+=v4.rgb*glow*(k<.5?(.35+.65*sin(vK.y*26.-uT*7.))*smoothstep(-.1,-.7,vK.w)*1.6+pow(rim,1.)*.8:(k>3.5&&k<4.5?vK.y*.9:0.));
 col+=em;col=mix(col,vec3(1.35,1.2,1.05),hit);
 float dd=length(uCam-vP);col=mix(col,uFog,clamp((dd-150.)/330.,0.,.85));
 if(v4.a<.999){vec2 s=floor(gl_FragCoord.xy);if(fract(52.98*fract(dot(s,vec2(.0671,.00584))))>v4.a)discard;}
 o=vec4(col,1.);}`,Pg="precision highp float;in float vA;uniform vec3 uShC;out vec4 o;void main(){o=vec4(uShC,.33*vA);}",Wh=s=>typeof s=="string"?ds(s):s,to=class{constructor(t,e={hero:3,drake:22,serpent:10,brute:5,king:4,whelp:26}){this.k={},this.list=[],this.free=[...Array(Dl).keys()].reverse(),Se.uSp={value:Qa},Se.uShC={value:new Zt(.1,.06,.2)};let n=new is({glslVersion:Xe,vertexShader:Gh(0),fragmentShader:Ig,uniforms:Se,side:qe}),i=new is({glslVersion:Xe,vertexShader:Gh(1),fragmentShader:Pg,uniforms:Se,side:qe,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:ll,stencilZPass:ol});for(let r in e){let a=Vh(Hh[r]),o={};for(let h of["iA","iB","c1","c2","c3","c4"])o[h]=new Bn(new Float32Array(e[r]*4),4).setUsage(wi),a.setAttribute(h,o[h]);a.instanceCount=0;let l=new ae(a,n),c=new ae(a,i);l.frustumCulled=c.frustumCulled=!1,c.renderOrder=2,l.renderOrder=4,t.add(c,l),this.k[r]={g:a,at:o,cap:e[r],a:l,s:c}}}add(t){return t.row=this.free.pop()??-1,this.list.push(t),t}del(t){let e=this.list.indexOf(t);e<0||(this.list.splice(e,1),t.row>=0&&this.free.push(t.row),t.row=-1)}clear(){for(let t of[...this.list])this.del(t)}flush(){for(let t in this.k)this.k[t].n=0;for(let t of this.list){let e=this.k[t.kind];if(t.row<0||t.hide||e.n>=e.cap)continue;let n=e.n++*4,i=e.at;t.write(qh,t.row*De*4);let r=(a,o,l,c,h)=>{let u=i[a].array;u[n]=o,u[n+1]=l,u[n+2]=c,u[n+3]=h};r("iA",t.row,t.sc,t.phase,t.amp),r("iB",t.sweep,t.jaw,ie(t.flash),t.girth),r("c1",...t.col[0],0),r("c2",...t.col[1],t.curse),r("c3",...t.col[2],t.glow),r("c4",...t.curse>.5?t.curseC:t.col[3],t.alpha)}for(let t in this.k){let e=this.k[t];if(e.g.instanceCount=e.n,e.a.visible=e.s.visible=e.n>0,e.n)for(let n in e.at)e.at[n].clearUpdateRanges(),e.at[n].addUpdateRange(0,e.n*4),e.at[n].needsUpdate=!0}Qa.needsUpdate=!0}},An=class{constructor(t,e,n,i={}){this.kind=t,this.sc=e,this.col=n.map(Wh),this.len=(i.len??10)*e,this.nx=new Float32Array(De),this.nz=new Float32Array(De),this.ny=new Float32Array(De),this.nr=new Float32Array(De),this.phase=Math.random()*6,this.amp=1,this.sweep=0,this.jaw=0,this.flash=0,this.girth=1,this.curse=0,this.curseC=Wh(i.curseC||"#b14bff"),this.glow=0,this.alpha=1,this.x=0,this.z=0,this.y=0,this.h=0,this.turn=0,this.roll=0,this.spin=0,this.fl=i.flap??1,this.t=Math.random()*9,this.wave=i.wave??1,this.hide=!1,this.effort=0}place(t,e,n,i=0){this.x=t,this.z=e,this.h=n,this.y=i;let r=this.len/(De-1);for(let a=0;a<De;a++)this.nx[a]=t-he(n)*r*a,this.nz[a]=e-ue(n)*r*a,this.ny[a]=i,this.nr[a]=0;return this}animate(t,e,n=1){this.t+=t,this.turn=$t(this.turn,e,8,t);let i=this.len/(De-1);this.nx[0]=this.x,this.nz[0]=this.z;let r=this.y;for(let c=1;c<De;c++){let h=this.nx[c]-this.nx[c-1],u=this.nz[c]-this.nz[c-1],p=Rt(h,u)||1e-4;this.nx[c]=this.nx[c-1]+h/p*i,this.nz[c]=this.nz[c-1]+u/p*i}this.spin>0&&(this.spin=Math.max(0,this.spin-t*2.1));let a=ie(this.turn*.3,-.95,.95);this.roll=$t(this.roll,a,9,t);let o=this.wave*this.sc;for(let c=0;c<De;c++){let h=c/(De-1),u=Math.sin(this.phase*.999-h*5.2)*(.1+h*.55)*o*(1-this.sweep*.6);this.ny[c]=$t(this.ny[c],r,c?14-h*9:30,t),this._y=this._y||new Float32Array(De),this._y[c]=this.ny[c]+u,this.nr[c]=$t(this.nr[c],this.roll*(1-h*.75),16-h*10,t)}let l=this.fl*(3.1+Math.abs(this.turn)*.9+this.effort*7)/Math.pow(this.sc,.38);this.phase+=t*l*(this.sweep>.6?.35:1),this.amp=$t(this.amp,this.sweep>.5?.22:.62+.38*ie(this.effort+Math.abs(this.turn)*.25),6,t),this.flash=Math.max(0,this.flash-t*4)}write(t,e){let n=this.spin;for(let i=0;i<De;i++){let r=i/(De-1);t[e++]=this.nx[i],t[e++]=this._y?this._y[i]:this.ny[i],t[e++]=this.nz[i];let a=ie((1-n)*1.5-r*.5);t[e++]=this.nr[i]+(n>0?a*a*(3-2*a)*Bt*this.spinD:0)}}fwd(t){return[this.x+he(this.h)*t,this.z+ue(this.h)*t]}};An.prototype.spinD=1;var Ce=92;function Lg(){let t=Il(7),e=new Uint8Array(256*256*4),n=(l,c,h)=>(u,p)=>{let f=u/256,g=p/256,y=(_,R)=>t(_*l+c,R*l+h,5),m=y(f,g),d=y(f-1,g),w=y(f,g-1),x=y(f-1,g-1);return Dt(Dt(m,d,f),Dt(w,x,f),g)},i=[n(9,3,5),n(14,60,20),n(30,20,90)],r=[[1,0],[1,0],[1,0]],a=i.map(()=>new Float32Array(256*256));for(let l=0;l<3;l++)for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=i[l](h,c);a[l][c*256+h]=u,r[l][0]=Math.min(r[l][0],u),r[l][1]=Math.max(r[l][1],u)}for(let l=0;l<256*256;l++){for(let c=0;c<3;c++)e[l*4+c]=255*(a[c][l]-r[c][0])/(r[c][1]-r[c][0]);e[l*4+3]=255}let o=new vi(e,256,256,He);return o.wrapS=o.wrapT=Zi,o.minFilter=wn,o.magFilter=sn,o.generateMipmaps=!0,o.needsUpdate=!0,o}var Pi=s=>new H(...s),Xh=`uniform vec3 skT,skM,skB,uSun,uSunC;uniform vec4 kS;uniform sampler2D uNoise;uniform float uT;
vec3 sky(vec3 d){float h=d.y;vec3 c=mix(skB,skM,smoothstep(-.02,.22,h));c=mix(c,skT,smoothstep(.12,.75,h));float s=dot(d,normalize(vec3(uSun.x,.16,uSun.z)));c+=uSunC*(pow(max(s,0.),8.)*.22+pow(max(s,0.),60.)*.35);
 float dd=acos(clamp(s,-1.,1.));if(kS.z>.5){c+=vec3(1.5,.5,.2)*smoothstep(.02,.0,abs(dd-.135))*1.6+vec3(1.,.25,.1)*exp(-max(dd-.13,0.)*9.);c=mix(c,vec3(.02,.01,.03),smoothstep(.135,.128,dd));}else c+=uSunC*smoothstep(.1,.085,dd)*1.1;
 vec2 q=d.xz/(abs(d.y)+.12);float st=pow(texture(uNoise,q*1.9).b*texture(uNoise,q*3.7+.3).g,9.)*60.;c+=st*kS.x*smoothstep(.1,.45,h);
 if(kS.y>.5){float a=texture(uNoise,vec2(q.x*.12+uT*.004,uT*.006)).r;float b=exp(-pow((q.y*.35-(a-.5)*2.2),2.)*9.)*smoothstep(.08,.3,h);c+=mix(vec3(.1,.9,.6),vec3(.5,.3,1.),texture(uNoise,q*.1+uT*.003).g)*b*(.35+.5*texture(uNoise,vec2(q.x*1.5+uT*.02,.2)).b);}
 return c;}`,eo=class{constructor(t){this.scene=t,this.noise=Lg(),Se.uNoise.value=this.noise;let e=this.u={...Se,skT:{value:Pi([0,0,0])},skM:{value:Pi([0,0,0])},skB:{value:Pi([0,0,0])},kS:{value:new re},cHi:{value:Pi([0,0,0])},cMid:{value:Pi([0,0,0])},cLo:{value:Pi([0,0,0])},cDeep:{value:Pi([0,0,0])},uBolt:{value:new re(0,0,0,0)},uC:{value:new Yt},uEdge:{value:Ce}};this.dome=new ae(new Hs(900,32,20),new fe({glslVersion:Xe,side:ze,depthWrite:!1,uniforms:e,vertexShader:"out vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`precision highp float;in vec3 d;out vec4 o;${Xh}void main(){o=vec4(sky(normalize(d)),1.);}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=-2,t.add(this.dome);let n=new rn(1,1,1,1);n.rotateX(-Math.PI/2),this.sea=new ae(n,new fe({glslVersion:Xe,uniforms:e,vertexShader:"out vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;in vec3 w;out vec4 o;uniform vec3 cHi,cMid,cLo,cDeep,uCam,uFog;uniform vec4 uBolt;uniform float uEdge;${Xh}
float bi(float n){n=n*2.-1.;return sqrt(n*n+.012);}

float H(vec2 p){float t=uT;float h=texture(uNoise,p*.0031+t*.0007).r*.46+bi(texture(uNoise,p*.0064+t*.0012).r)*.42+bi(texture(uNoise,p*.0145-t*.0014).r)*.25;
#ifndef LOW
h+=(bi(texture(uNoise,p*.034+t*.003).r)-.45)*.11+(texture(uNoise,p*.09-t*.004).g-.5)*.035;
#endif
return h;}
void main(){vec3 V=normalize(uCam-w);vec2 p=w.xz;float h=H(p);
#ifndef LOW
p-=V.xz/max(V.y,.3)*(h-.4)*5.;h=H(p);
#endif

 vec2 s=normalize(uSun.xz);float h1=H(p+s*3.2),h2=H(p+s*11.);float lit=clamp(.46+(h-h1)*3.3+(h-h2)*1.5,0.,1.);
 float hh=smoothstep(.12,.72,h);vec3 c=mix(cDeep,cLo,smoothstep(0.,.35,hh));c=mix(c,cMid,smoothstep(.25,.7,hh));c=mix(c,cHi,smoothstep(.42,1.12,hh*.5+lit*.66));c*=.82+.3*lit;
 float bl=uBolt.w*exp(-length(w.xz-uBolt.xy)*.022);c+=vec3(.6,.6,1.)*bl*(.35+.9*(1.-hh));
 float r=length(w.xz);c=mix(c,cDeep*.7,smoothstep(uEdge+4.,uEdge+70.,r)*.35);
 float d=length(uCam-w);c=mix(c,uFog,smoothstep(110.,420.,d)*.6);if(d>300.){vec3 fc=sky(normalize(vec3(w.x-uCam.x,8.,w.z-uCam.z)));c=mix(c,fc,smoothstep(300.,820.,d));}o=vec4(c,1.);}`})),this.sea.scale.set(1900,1,1900),this.sea.position.y=-20.6,this.sea.frustumCulled=!1,t.add(this.sea),this.lm=new fe({glslVersion:Xe,uniforms:e,vertexColors:!0,vertexShader:"in float aE;out vec3 w,n,c;out float e;void main(){vec4 p=modelMatrix*vec4(position,1.);if(aE<-.5){p.x+=sin(uT*1.4+p.x+p.z)*.12;}w=p.xyz;n=normal;c=color;e=aE;gl_Position=projectionMatrix*viewMatrix*p;}".replace("in float","uniform float uT;in float"),fragmentShader:`precision highp float;in vec3 w,n,c;in float e;out vec4 o;uniform vec3 uSun,uSunC,uAmb,uBnc,uCam,uFog,cMid,cLo,cHi;uniform vec4 uFire,kS;uniform float uT;uniform sampler2D uNoise;
void main(){vec3 N=normalize(n);float nl=dot(N,uSun),d=clamp(nl*.8+.2,0.,1.);vec3 L=uAmb*(.55+.45*N.y)+uBnc*clamp(.35-N.y*.5,0.,1.)*.6+uSunC*d;vec3 f=uFire.xyz-w;L+=vec3(1.3,.55,.16)*uFire.w/(1.+dot(f,f)*.008)*.8;
 float g=texture(uNoise,w.xz*.05+w.y*.04).g;float gr=smoothstep(.75,.95,N.y);vec3 al=c*(.8+.4*g);if(gr>0.){float q=texture(uNoise,w.xz*.045).r*.6+texture(uNoise,w.xz*.16).g*.4;al=mix(al,c*mix(vec3(.62,.6,.7),vec3(1.32,1.28,1.05),smoothstep(.3,.72,q)),gr);}vec3 col=al*L;if(e>.01)col+=c*e*(1.1+.35*sin(uT*2.+w.x));
 if(kS.z>.5&&c.r<.4){float q=texture(uNoise,vec2(w.x+w.z,w.y*1.3)*.04+N.xz*.05).r,q2=texture(uNoise,w.xz*.03+w.y*.02).g;col+=vec3(1.5,.42,.1)*smoothstep(.035,0.,abs(q-.5+.25*(q2-.5)))*(.6+.4*sin(uT*1.5+w.x*.3))*smoothstep(1.,.2,N.y);}col=min(col,vec3(.93));if(e>.01)col+=c*e*.6;float k=smoothstep(-13.5,-21.,w.y+(texture(uNoise,w.xz*.021+uT*.004).r-.5)*7.);col=mix(col,mix(cMid,cHi,.45),k);float dd=length(uCam-w);col=mix(col,uFog,smoothstep(120.,420.,dd)*.75);o=vec4(col,1.);}`});let i=new Vn;i.index=new rn(1,1).index,i.setAttribute("position",new rn(1,1).attributes.position);let r=46,a=new Float32Array(r*4),o=Ka(5);for(let l=0;l<r;l++)a[l*4]=o()*300-150,a[l*4+1]=l<34?-15-o()*5:9+o()*7,a[l*4+2]=o()*300-150,a[l*4+3]=l<34?26+o()*30:22+o()*16;i.setAttribute("i",new Bn(a,4)),i.instanceCount=r,this.wisp=new ae(i,new fe({glslVersion:Xe,uniforms:e,transparent:!0,depthWrite:!1,vertexShader:"in vec4 i;uniform float uT;uniform vec2 uC;out vec2 q;out float hi;out float sd;void main(){vec3 c=i.xyz;c.x+=uT*(i.y>0.?3.:1.2);c.xz=mod(c.xz-uC+150.,300.)-150.+uC;hi=step(0.,i.y);sd=i.x;q=position.xy;vec3 p=c+vec3(position.x*i.w*1.9,0.,-position.y*i.w);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"precision highp float;in vec2 q;in float hi,sd;out vec4 o;uniform sampler2D uNoise;uniform float uT;uniform vec3 cHi,cMid,uSunC;void main(){float r=1.-length(q)*2.;if(r<=0.)discard;float n=texture(uNoise,q*vec2(.5,.3)+sd*.013+uT*.004).r*.65+texture(uNoise,q*1.1+sd*.02).g*.35;float a=smoothstep(.38,.8,n*(.45+r*.75))*smoothstep(0.,.35,r);o=vec4(mix(cMid,cHi,.35+.65*n)+uSunC*.05*n,a*mix(.75,.13,hi));}"})),this.wisp.frustumCulled=!1,this.wisp.renderOrder=3,t.add(this.wisp)}set(t,e,n={}){this.P=t;let i=this.u,r=(o,l)=>i[o].value.set?.(...l),a=Math.hypot(...t.sun);Se.uSun.value.set(t.sun[0]/a,t.sun[1]/a,t.sun[2]/a),Se.uSunC.value.setRGB(...t.sunC),Se.uAmb.value.setRGB(...t.amb),Se.uBnc.value.setRGB(...t.bounce),Se.uFog.value.setRGB(...t.fog),Se.uShC.value.setRGB(...t.cDeep.map(o=>o*.45)),r("skT",t.skyT),r("skM",t.skyM),r("skB",t.skyB),r("cHi",t.cHi),r("cMid",t.cMid),r("cLo",t.cLo),r("cDeep",t.cDeep),i.kS.value.set(t.star||0,t.aur||0,t.ecl||0,0),this.land(t,e,n)}land(t,e,n){this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose());let i=Ka(e*131+7),r=Il(e+3),a=[],o=[],l=[],c=[],h=0,u=(M,A,C,v,b=0)=>{let E=A[0]-M[0],D=A[1]-M[1],F=A[2]-M[2],B=C[0]-M[0],W=C[1]-M[1],G=C[2]-M[2],X=[D*G-F*W,F*B-E*G,E*W-D*B],z=Math.hypot(...X)||1;X=X.map(j=>j/z),a.push(...M,...A,...C),o.push(...X,...X,...X),l.push(...v,...v,...v),c.push(b,b,b)},p=(M,A=.1)=>{let C=1+(i()-.5)*2*A;return M.map(v=>v*C)},f=(M,A,C,v,b,E,D,F=0,B=0,W=0)=>{let G=[M+B*b,A+b,C+B*b*.4];for(let X=0;X<E;X++){let z=X/E*Bt+W,j=(X+1)/E*Bt+W;u([M+Math.cos(j)*v,A,C+Math.sin(j)*v],[M+Math.cos(z)*v,A,C+Math.sin(z)*v],G,p(D,.07),F)}},g=(M,A,C,v,b,E,D,F,B=0,W=1)=>{for(let G=0;G<D;G++){let X=G/D*Bt,z=(G+1)/D*Bt,j=[M+Math.cos(X)*v,A,C+Math.sin(X)*v],tt=[M+Math.cos(z)*v,A,C+Math.sin(z)*v],ot=[M+Math.cos(X)*b,A+E,C+Math.sin(X)*b],xt=[M+Math.cos(z)*b,A+E,C+Math.sin(z)*b],Ft=p(F,.05);u(j,ot,tt,Ft,B),u(tt,ot,xt,Ft,B),W&&u(ot,[M,A+E,C],xt,Ft,B)}},y=(M,A,C,v,b,E=.8,D=0)=>{let F=y.g||(y.g=new Vs(1,1).attributes.position.array),B=i()*9,W=G=>{let X=F[G],z=F[G+1],j=F[G+2],tt=1+.22*Math.sin(X*5+B)*Math.cos(j*4+B*2+z*3);return[M+X*v*tt,A+z*v*E*tt,C+j*v*tt]};for(let G=0;G<F.length;G+=9)u(W(G),W(G+3),W(G+6),p(b,.09),D)},m=(M,A,C,v,b,E,D,F=0)=>{let B=Math.cos(F),W=Math.sin(F),G=(z,j,tt)=>[M+z*v*B-tt*E*W,A+j*b,C+z*v*W+tt*E*B],X=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[-.5,1,-.5],[.5,1,-.5],[.5,1,.5],[-.5,1,.5]].map(z=>G(...z));for(let[z,j,tt,ot]of[[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]){let xt=p(D,.04);u(X[z],X[j],X[tt],xt),u(X[z],X[tt],X[ot],xt)}},d=(M,A,C,v)=>{let b=t.prop;if(b==="maple"){g(M,A-.3,C,.16*v,.1*v,1.5*v,5,t.rock2,0,0);let E=i()<.45?t.tree2:t.tree;y(M,A+1.9*v,C,1.15*v,E,.8),y(M+.7*v,A+1.4*v,C+.3*v,.7*v,E,.8)}else if(b==="ice")if(i()<.5)for(let E=0;E<3;E++)f(M+(i()-.5)*1.3*v,A-.3,C+(i()-.5)*1.3*v,.42*v,(1.6+i()*2.4)*v,5,[.62,.9,1],.12,(i()-.5)*.5);else g(M,A-.2,C,.13*v,.1*v,.7*v,5,t.rock2,0,0),f(M,A+.4*v,C,1*v,1.6*v,6,t.tree),f(M,A+1.2*v,C,.8*v,1.5*v,6,t.tree2);else if(b==="rod")i()<.3?(g(M,A-.3,C,.3*v,.12*v,4.2*v,5,t.rock2),y(M,A+4.4*v,C,.42*v,t.tree,1,.9)):f(M,A-.4,C,.6*v,(1.2+i()*2)*v,5,i()<.5?t.tree2:t.rock,i()<.4?.25:0,(i()-.5)*.6);else if(b==="jungle")if(i()<.28)g(M,A-.3,C,.24*v,.16*v,2.3*v,6,[.9,.86,.7],0,0),f(M,A+1.9*v,C,1.7*v,1*v,9,i()<.5?[.95,.42,.32]:t.tree2);else{g(M,A-.3,C,.18*v,.12*v,1.7*v,5,t.rock2,0,0);let E=i()<.3?t.tree2:t.tree;y(M,A+2*v,C,1.3*v,E,.7),y(M-.8*v,A+1.6*v,C-.3*v,.8*v,E,.7)}else f(M,A-.4,C,.62*v,(1.8+i()*3.2)*v,4,t.rock2,0,(i()-.5)*.8,i()*3),i()<.35&&y(M+.8*v,A+.1,C,.34*v,t.tree,.6,1)};this.tops=[];let w=(M,A,C,v,b={})=>{let E=Math.max(11,Math.round(C*2.3)),D=11,F=[],B=i()*50;for(let z=0;z<=D;z++){let j=z/D,tt=Dt(-24,v,j),ot=[];for(let xt=0;xt<E;xt++){let Ft=xt/E*Bt,Wt=r(Math.cos(Ft)*1.3+B,Math.sin(Ft)*1.3+j*2.2+B,3),kt=C*(1.28-.28*Math.pow(j,.7)+(z%3===1?.07:0)-(z===D?.1:0))*(.62+.76*Wt);ot.push([M+Math.cos(Ft)*kt,tt+(z===D?(Wt-.5)*.7:(r(xt*.7+B,z,2)-.5)*1.7),A+Math.sin(Ft)*kt])}F.push(ot)}for(let z=0;z<D;z++)for(let j=0;j<E;j++){let tt=F[z][j],ot=F[z][(j+1)%E],xt=F[z+1][j],Ft=F[z+1][(j+1)%E],Wt=!1,kt=Wt?t.tree:z>=D-1?p(t.top2.map((P,U)=>Dt(P,t.rock[U],.45)),.1):p(t.rock.map((P,U)=>Dt(P,t.rock2[U],.5+.5*Math.sin(z*2.3+r(j*.5,z*.3+B,2)*6))),.08);u(tt,xt,ot,kt,Wt?.8:0),u(ot,xt,Ft,Wt?kt:p(kt,.05),Wt?.8:0)}let W=F[D],G=[M,v+.35,A],X=W.map(z=>[Dt(z[0],M,.42),v+.32,Dt(z[2],A,.42)]);for(let z=0;z<E;z++){let j=W[z],tt=W[(z+1)%E],ot=X[z],xt=X[(z+1)%E],Ft=t.top,Wt=t.top.map((kt,P)=>Dt(kt,t.top2[P],.35));u(j,ot,tt,Ft),u(tt,ot,xt,Ft),u(ot,G,xt,Wt)}if(t.prop==="jungle"&&C>6&&i()<.6){let z=i()*Bt;for(let j=0;j<3;j++){let tt=z+j*.09,ot=M+Math.cos(tt)*C*.98,xt=A+Math.sin(tt)*C*.98;u([ot,v+.2,xt],[ot+Math.cos(tt)*2.4,-22,xt+Math.sin(tt)*2.4],[ot-Math.sin(tt)*1.1,v+.2,xt+Math.cos(tt)*1.1],[.75,.95,1],.12)}}if(!b.bare){let z=Math.round(C*C*.2+2);for(let j=0;j<z;j++){let tt=i()*Bt,ot=Math.sqrt(i())*C*.68;d(M+Math.cos(tt)*ot,v+.3,A+Math.sin(tt)*ot,.8+i()*.75)}if(C>7&&i()<.75){let j=5+(i()*3|0),tt=C*.36;for(let ot=0;ot<j;ot++){let xt=ot/j*Bt,Ft=M+Math.cos(xt)*tt,Wt=A+Math.sin(xt)*tt,kt=1.6+i()*2.2;g(Ft,v,Wt,.42,.36,kt,7,[.86,.8,.72].map((P,U)=>Dt(P,t.rock[U],.3))),i()<.6&&m(Ft,v+kt,Wt,1.1,.3,1.1,[.86,.8,.72].map((P,U)=>Dt(P,t.rock[U],.3)),xt)}}}return v},x=[],_=(M,A,C)=>x.every(v=>Rt(v[0]-M,v[1]-A)>v[2]+C);for(let M of n.fixed||[]){if(x.push([M.x,M.z,M.r+2]),w(M.x,M.z,M.r,M.top,{bare:1}),M.beacon){let A=M.top;g(M.x,A,M.z,2.1,1.7,1.1,8,t.rock),g(M.x,A+1.1,M.z,1.1,.85,3.2,8,[.8,.74,.68].map((C,v)=>Dt(C,t.rock[v],.35))),g(M.x,A+4.3,M.z,1,1.75,.9,8,t.rock2);for(let C=0;C<5;C++){let v=C/5*Bt;f(M.x+Math.cos(v)*2.9,A,M.z+Math.sin(v)*2.9,.5,1.8,4,t.rock2,0,0,v)}}if(M.nest){let A=M.top;for(let C=0;C<46;C++){let v=C/46*Bt+i()*.2,b=3.4+i()*.9;m(M.x+Math.cos(v)*b,A+.2+i()*.9,M.z+Math.sin(v)*b,.35,.3,2.6+i()*1.3,p([.5,.34,.2],.2),-v+(i()-.5)*.7)}for(let C=0;C<9;C++){let v=i()*Bt,b=6+i()*2.4;d(M.x+Math.cos(v)*b,A+.3,M.z+Math.sin(v)*b,.8)}}}for(let M=0,A=0;M<420&&A<34;M++){let C=i()*Bt,v=Math.sqrt(i())*(Ce+95),b=Math.cos(C)*v,E=Math.sin(C)*v,D=i()<.34,F=D?8+i()*7:2.6+i()*4;if(!_(b,E,F*1.35+5)||v<16&&n.clear!==0)continue;let B=v>Ce+22?-13+i()*(D?22:10):-14.5+i()*(D?6:5.5);x.push([b,E,F*1.2]),w(b,E,F,B),A++}let R=new Fe;R.setAttribute("position",new _e(a,3)),R.setAttribute("normal",new _e(o,3)),R.setAttribute("color",new _e(l,3)),R.setAttribute("aE",new _e(c,1)),this.mesh=new ae(R,this.lm),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.tris=a.length/9,this.boltT=2}low(t){let e=this.sea.material;!!e.defines?.LOW!==t&&(e.defines=t?{LOW:1}:{},e.needsUpdate=!0)}bolt(t,e,n=.8){let i=this.u.uBolt.value;i.set(t,e,0,Math.max(i.w*.5,n))}update(t,e,n,i){Se.uCam.value.copy(e.position),this.u.uC.value.set(n,i),this.sea.position.x=n,this.sea.position.z=i;let r=this.u.uBolt.value;r.w=Math.max(0,r.w-t*2.2),this.P?.bolt&&(this.boltT-=t)<0&&(this.boltT=1.5+Math.random()*4,this.bolt(n+Math.random()*160-80,i+Math.random()*160-110))}};var Qs=s=>{for(let t in s)typeof s[t]=="string"&&s[t][0]==="#"&&(s[t]=ds(s[t]));return s},Ul=[Qs({id:"dawn",sun:[-.55,.62,-.56],sunC:"#ffd9a0",amb:"#7a5f8c",bounce:"#e58a6a",cHi:"#e89a7c",cMid:"#b45f84",cLo:"#6a4186",cDeep:"#3d2a68",fog:"#c97a83",skyT:"#3b2f78",skyM:"#d9758a",skyB:"#ffc890",rock:"#8a5a5c",rock2:"#5a3a52",top:"#c9583a",top2:"#e88b3c",tree:"#e2502c",tree2:"#ffb13d",prop:"maple",star:.25}),Qs({id:"frost",sun:[.5,.6,-.62],sunC:"#d3e8f8",amb:"#4f6fae",bounce:"#7fb8e8",cHi:"#86b2d8",cMid:"#5280ba",cLo:"#35589c",cDeep:"#1f3474",fog:"#7aa9d6",skyT:"#101f58",skyM:"#3f7cc0",skyB:"#bfe9f5",rock:"#56709c",rock2:"#33487a",top:"#eaf6ff",top2:"#c4e2f7",tree:"#2f6f8a",tree2:"#e6f6ff",prop:"ice",star:.7,aur:1}),Qs({id:"storm",sun:[-.35,.7,.5],sunC:"#e6d6ff",amb:"#43447e",bounce:"#5a5fae",cHi:"#7f80bd",cMid:"#50508f",cLo:"#33336b",cDeep:"#1c1c46",fog:"#56579a",skyT:"#0f1038",skyM:"#43417f",skyB:"#a58fd0",rock:"#4a4a70",rock2:"#2c2c50",top:"#5f7a72",top2:"#7f9a80",tree:"#ffd75e",tree2:"#8ff0ff",prop:"rod",star:.1,bolt:1}),Qs({id:"jade",sun:[.6,.62,.3],sunC:"#fff2b8",amb:"#3c7a72",bounce:"#6cc49a",cHi:"#a4d3a0",cMid:"#4f9d8a",cLo:"#266f76",cDeep:"#134358",fog:"#6fb8a0",skyT:"#0f4560",skyM:"#4aa79a",skyB:"#f0f2b0",rock:"#5a6f5c",rock2:"#35504e",top:"#5fae4a",top2:"#a6d04f",tree:"#2f8f4e",tree2:"#d8e65c",prop:"jungle",star:0}),Qs({id:"black",sun:[.3,.6,-.74],sunC:"#ff9a6a",amb:"#4a2c55",bounce:"#c8402e",cHi:"#a8443c",cMid:"#6a2a42",cLo:"#371a3a",cDeep:"#170d24",fog:"#5a2438",skyT:"#07050f",skyM:"#3a1230",skyB:"#c23a28",rock:"#2c2533",rock2:"#17131f",top:"#3a2a35",top2:"#5a3036",tree:"#ff5a26",tree2:"#ffb347",prop:"lava",star:.9,ecl:1})];var Dg="out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",no=(s,t)=>new fe({glslVersion:Xe,vertexShader:Dg,fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D a,b,c,d;uniform vec2 px;uniform vec4 k;uniform vec3 tint;"+s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),io=class{constructor(t){this.r=t,this.q=new ae(new rn(2,2)),this.sc=new _i,this.sc.add(this.q),this.q.frustumCulled=!1,this.cam=new xi;let e=()=>({a:{value:null},b:{value:null},c:{value:null},d:{value:null},px:{value:new Yt},k:{value:new re},tint:{value:new H(1,1,1)}});this.br=no("void main(){vec3 s=texture(a,u+px*vec2(-1,-1)).rgb+texture(a,u+px*vec2(1,-1)).rgb+texture(a,u+px*vec2(-1,1)).rgb+texture(a,u+px*vec2(1,1)).rgb;s*=.25;float m=max(s.r,max(s.g,s.b));o=vec4(min(s,4.)*smoothstep(.86,1.35,m),1.);}",e()),this.dn=no("void main(){vec3 s=texture(a,u).rgb*4.;s+=texture(a,u+px*vec2(-1,-1)).rgb+texture(a,u+px*vec2(1,-1)).rgb+texture(a,u+px*vec2(-1,1)).rgb+texture(a,u+px*vec2(1,1)).rgb;o=vec4(s/8.,1.);}",e()),this.up=no("void main(){vec3 s=(texture(a,u+px*vec2(-1,-1)).rgb+texture(a,u+px*vec2(1,-1)).rgb+texture(a,u+px*vec2(-1,1)).rgb+texture(a,u+px*vec2(1,1)).rgb)*2.;s+=texture(a,u+px*vec2(2,0)).rgb+texture(a,u+px*vec2(-2,0)).rgb+texture(a,u+px*vec2(0,2)).rgb+texture(a,u+px*vec2(0,-2)).rgb;o=vec4(s/12.*.85+texture(b,u).rgb,1.);}",e()),this.fi=no("void main(){vec2 q=u-.5;vec3 c0=texture(a,u).rgb;if(k.y>.001){vec2 e=q*k.y*.03;c0.r=texture(a,u+e).r;c0.b=texture(a,u-e).b;}c0+=texture(b,u).rgb*k.x;c0=mix(c0,c0*tint,.5);float v=1.-dot(q,q)*k.z;c0*=v;c0=c0/(1.+max(max(c0.r,max(c0.g,c0.b))-1.,0.)*.45);float l=dot(c0,vec3(.3,.59,.11));c0=mix(vec3(l),c0,k.w);c0=clamp(c0,0.,1.);c0=mix(c0,c0*c0*(3.-2.*c0),.22);o=vec4(c0,1.);}",e()),this.level=2,this.w=0}size(t,e,n){if(t===this.w&&e===this.h&&n===this.level&&this.rt)return;this.w=t,this.h=e,this.level=n,this.rt?.dispose(),this.m?.forEach(c=>c.dispose());let i=this.r.getContext(),r=i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"),a=r?si:un;this.rt=new Ke(t,e,{samples:n>1?4:n?2:0,type:a,stencilBuffer:!0,depthBuffer:!0}),this.m=[];let o=t,l=e;for(let c=0;c<(n?5:4);c++)o=Math.max(2,o>>1),l=Math.max(2,l>>1),this.m.push(new Ke(o,l,{type:a,depthBuffer:!1}));this.t=this.m.map(c=>new Ke(c.width,c.height,{type:a,depthBuffer:!1}))}pass(t,e,n,i,r){this.q.material=t,t.uniforms.a.value=n,t.uniforms.b.value=i,r&&t.uniforms.px.value.set(1/r.width,1/r.height),this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e,n){let i=this.r,r=this.m,a=this.t;i.setRenderTarget(this.rt),i.clear(!0,!0,!0),i.render(t,e),i.autoClear=!1,this.pass(this.br,r[0],this.rt.texture,null,this.rt);for(let l=1;l<r.length;l++)this.pass(this.dn,r[l],r[l-1].texture,null,r[l-1]);let o=r[r.length-1];for(let l=r.length-2;l>=0;l--)this.pass(this.up,a[l],o.texture,r[l].texture,o),o=a[l];this.fi.uniforms.k.value.set(n.bloom??.55,n.ab||0,n.vig??.75,n.sat??1.08),n.tint&&this.fi.uniforms.tint.value.set(...n.tint),this.pass(this.fi,null,this.rt.texture,o.texture)}};var ps={transparent:!0,depthWrite:!1,blending:Jr,blendSrc:jr,blendDst:$i,side:qe,glslVersion:Xe},tr="uniform sampler2D uNoise;uniform float uT;",er=`vec3 fire(float f,float k){vec3 a=mix(vec3(.75,.07,.02),vec3(1.,.36,.05),smoothstep(0.,.45,f));a=mix(a,vec3(1.15,.85,.42),smoothstep(.5,1.,f));
vec3 b=mix(vec3(.85,.2,.02),vec3(1.12,.6,.12),smoothstep(0.,.45,f));b=mix(b,vec3(1.22,1.,.62),smoothstep(.5,1.,f));
vec3 c=mix(vec3(.12,.25,1.),vec3(.35,.8,1.2),smoothstep(0.,.45,f));c=mix(c,vec3(.85,1.1,1.25),smoothstep(.5,1.,f));
vec3 d=mix(vec3(.22,.03,.5),vec3(.65,.2,1.1),smoothstep(0.,.5,f));d=mix(d,vec3(1.1,.75,1.25),smoothstep(.5,1.,f));
return k<1.?mix(a,b,k):k<2.?mix(b,c,k-1.):mix(c,d,clamp(k-2.,0.,1.));}`,nr=class{constructor(t,e=260){this.max=e;let n=new Fe,i=e*4;this.p=new Float32Array(i*3),this.u=new Float32Array(i*4),n.setAttribute("position",new Ee(this.p,3).setUsage(wi)),n.setAttribute("a",new Ee(this.u,4).setUsage(wi));let r=[];for(let a=0;a<e-1;a++)for(let o of[0,2]){let l=a*4+o;r.push(l,l+1,l+4,l+4,l+1,l+5)}n.setIndex(r),this.g=n,this.m=new ae(n,new fe({...ps,uniforms:{...Se,k:{value:0},near:{value:0}},vertexShader:"in vec4 a;out vec4 v;out vec3 w;void main(){v=a;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;in vec4 v;in vec3 w;out vec4 o;uniform float k,near;${tr}${er}
void main(){float y=v.x,s=v.y,age=v.z;float n=texture(uNoise,vec2(s*.035+uT*.1,y*.16+uT*.05)).r*.6+texture(uNoise,vec2(s*.09+uT*.35,y*.3)).g*.4;float e;
 if(v.w<.5){float q=abs(y);e=(1.-q)*1.5-(.75-n*.95)*(.6+age*1.4);}else{float q=y;e=(1.-q)*1.25-(.9-n*1.1)*(.55+age);}
 e=clamp(e,0.,1.);if(e<.01)discard;float a=smoothstep(0.,.3,e)*smoothstep(1.,.72,age);float hot=clamp(e*1.25-age*.35,0.,1.);vec3 c=fire(hot,k)*(1.+near*.6);o=vec4(c*a,a*mix(.75,.35,step(.5,v.w)));}`})),this.m.frustumCulled=!1,this.m.renderOrder=6,t.add(this.m)}set(t,e,n,i,r,a=-.4){let o=Math.min(t.length,this.max),l=t.length-o,c=this.p,h=this.u,u=0;for(let p=0;p<o;p++){let f=t[l+p],g=t[Math.min(t.length-1,l+p+1)],y=t[Math.max(0,l+p-1)],m=g.x-y.x,d=g.z-y.z,w=Rt(m,d)||1;m/=w,d/=w;let x=e-f.d,_=ie(x/n),R=ie((x-r)/6)*ie((f.d-t[0].d+.3)/7),M=i*R*(1-.35*_),A=p*4,C=(v,b,E,D,F,B)=>{let W=(A+v)*3,G=(A+v)*4;c[W]=b,c[W+1]=E,c[W+2]=D,h[G]=F,h[G+1]=f.d,h[G+2]=_,h[G+3]=B};C(0,f.x-d*M,a,f.z+m*M,-1,0),C(1,f.x+d*M,a,f.z-m*M,1,0),C(2,f.x,a-.3,f.z,0,1),C(3,f.x,a-.3+M*1.9,f.z-M*.3,1,1),u++}this.g.setDrawRange(0,Math.max(0,u-1)*12),this.m.visible=u>1;for(let p of["position","a"]){let f=this.g.attributes[p];f.clearUpdateRanges(),f.addUpdateRange(0,u*4*f.itemSize),f.needsUpdate=!0}}hide(){this.m.visible=!1}},Fl=class{constructor(t){let e=this.N=96,n=new Fe;this.p=new Float32Array((e+1)*2*3);let i=new Float32Array((e+1)*2*2),r=[];for(let o=0;o<=e;o++)if(i.set([o/e,0,o/e,1],o*4),o<e){let l=o*2;r.push(l,l+1,l+2,l+2,l+1,l+3)}n.setAttribute("position",new Ee(this.p,3)),n.setAttribute("q",new Ee(i,2)),n.setIndex(r);let a=this.un={...Se,t:{value:0},k:{value:0},L:{value:1},c:{value:new Yt},rad:{value:1}};this.w=new ae(n,new fe({...ps,uniforms:a,vertexShader:"in vec2 q;uniform float t;out vec2 v;void main(){v=q;vec3 p=position;float h=(1.-pow(1.-min(t*2.6,1.),3.))*11.*(1.-.25*t);p.y+=q.y*h;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 v;out vec4 o;uniform float t,k,L;${tr}${er}void main(){float n=texture(uNoise,vec2(v.x*L*.028,v.y*.35-uT*.9)).r*.6+texture(uNoise,vec2(v.x*L*.07,v.y*.6-uT*1.5)).g*.4;float e=clamp((1.-v.y)*1.35-(1.-n)*(.35+t*1.9)+.1*(1.-t),0.,1.);if(e<.01)discard;float a=smoothstep(0.,.35,e)*(1.-t*t);o=vec4(fire(min(1.,e*.82+.06*(1.-t)),k)*a*.98,a*.6);}`})),this.fg=new Fe,this.f=new ae(this.fg,new fe({...ps,uniforms:a,vertexShader:"in float e;out vec2 w;out float ed;void main(){w=position.xz;ed=e;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;in vec2 w;in float ed;out vec4 o;uniform float t,k,rad;uniform vec2 c;${tr}${er}void main(){vec2 q=w-c;float r=length(q)/rad,a=atan(q.y,q.x);float w1=t*2.2*(1.2-r),cs=cos(w1),sn=sin(w1);vec2 z=mat2(cs,sn,-sn,cs)*q;float n=texture(uNoise,z*.028+uT*.05).r*.6+texture(uNoise,z*.075-uT*.12).g*.4;float e=clamp(n*1.5-.25-abs(r-(1.-t*1.15))*.55+(.55-t)*.7,0.,1.);float A=smoothstep(.1,.75,e)*(1.-smoothstep(.35,.95,t))*(.3+.5*smoothstep(.35,1.,r));o=vec4(fire(e*.62,k)*A,A*.7);}`}));for(let o of[this.f,this.w])o.frustumCulled=!1,o.visible=!1,o.renderOrder=5,t.add(o);this.t=9}fire(t,e){let n=t.length,i=this.N,r=0,a=0,o=0,l=[0];for(let f=0;f<n;f++){let g=t[f],y=t[(f+1)%n];r+=g.x/n,a+=g.z/n,o+=Rt(y.x-g.x,y.z-g.z),l.push(o)}let c=0,h=0;for(let f=0;f<=i;f++){let g=f/i*o;for(;c<n-1&&l[c+1]<g;)c++;let y=t[c],m=t[(c+1)%n],d=(g-l[c])/(l[c+1]-l[c]||1),w=Dt(y.x,m.x,d),x=Dt(y.z,m.z,d);this.p.set([w,-1,x,w,-1,x],f*6),h=Math.max(h,Rt(w-r,x-a))}this.w.geometry.attributes.position.needsUpdate=!0;let u=t.map(f=>new Yt(f.x,f.z)),p=Bs.triangulateShape(u,[]);return this.fg.setAttribute("position",new _e(t.flatMap(f=>[f.x,-.9,f.z]),3)),this.fg.setAttribute("e",new _e(t.map(()=>1),1)),this.fg.setIndex(p.flat()),this.un.c.value.set(r,a),this.un.rad.value=h||1,this.un.L.value=o,this.un.k.value=e,this.t=0,this.w.visible=this.f.visible=!0,{x:r,z:a,r:h}}update(t){if(this.t>1){this.w.visible&&(this.w.visible=this.f.visible=!1);return}this.t+=t/.95,this.un.t.value=Math.min(1,this.t)}},Nl=1100,so=class{constructor(t){this.scene=t,this.bursts=[0,1,2,3,4].map(()=>new Fl(t)),this.bi=0;let e=new rn(1,1),n=(i,r)=>{let a=new Vn;a.index=e.index,a.setAttribute("position",e.attributes.position);let o={};for(let l in r)o[l]=new Bn(new Float32Array(i*r[l]),r[l]).setUsage(wi),a.setAttribute(l,o[l]);return a.instanceCount=0,[a,o]};[this.pg,this.pa]=n(Nl,{a:4,b:4}),this.P=[],this.pi=0;for(let i=0;i<Nl;i++)this.P.push({t:9,l:1});this.pm=new ae(this.pg,new fe({...ps,uniforms:Se,vertexShader:"in vec4 a,b;out vec2 q;out vec4 v;void main(){q=position.xy*2.;v=b;float c=cos(b.w),s=sin(b.w);vec2 p=mat2(c,s,-s,c)*position.xy*a.w;vec4 e=viewMatrix*vec4(a.xyz,1.);e.xy+=p;gl_Position=projectionMatrix*e;}",fragmentShader:`precision highp float;in vec2 q;in vec4 v;out vec4 o;${tr}${er}
void main(){float r=length(q);if(r>1.)discard;float ty=floor(v.x),t=v.y,k=v.z;float a;vec3 c;
 if(ty<.5){float n=texture(uNoise,q*.17+v.w*.31+t*.15).r;float e=clamp((1.-r)*1.7-(1.-n)*(.5+t*1.5),0.,1.);a=smoothstep(0.,.4,e)*(1.-t*t);c=fire(clamp(e*1.1+.15-t*.5,0.,1.),k);o=vec4(c*a,a*.55);}
 else if(ty<1.5){a=pow(1.-r,1.6)*(1.-t);c=fire(.75-.3*t,k);o=vec4(c*a*1.6,a*.2);}
 else if(ty<2.5){float n=texture(uNoise,q*.2+v.w*.2).r;a=smoothstep(1.,.2,r)*n*(1.-t)*.55;c=k>2.5?vec3(.16,.08,.26):k>1.5?vec3(.85,.93,1.):vec3(.75,.68,.72);o=vec4(c*a,a);}
 else if(ty<3.5){float s=max(1.-abs(q.x)*(5.+t*8.)-abs(q.y),1.-abs(q.y)*(5.+t*8.)-abs(q.x));a=clamp(s*2.,0.,1.)*(1.-t);c=fire(.9,k);o=vec4(c*a*1.5,a*.2);}
 else{float w=.08+.12*(1.-t);a=smoothstep(w,0.,abs(r-.86+w*.3))*(1.-t);c=fire(.8,k);o=vec4(c*a*1.2,a*.2);}}`})),this.pm.frustumCulled=!1,this.pm.renderOrder=8,t.add(this.pm),[this.dg,this.da]=n(64,{a:4,b:4,c:4}),this.D=[],this.dm=new ae(this.dg,new fe({...ps,uniforms:Se,vertexShader:"in vec4 a,b,c;out vec2 q;out vec4 v,k;void main(){q=position.xy*2.;v=b;k=c;float s=sin(a.z),e=cos(a.z);vec2 p=position.xy*vec2(a.w,b.x);vec3 w=vec3(a.x+e*p.x+s*p.y,-.8,a.y-s*p.x+e*p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 q;in vec4 v,k;out vec4 o;uniform float uT;void main(){float ty=v.y,f=v.z,A=v.w;float a;
 if(ty<.5){float e=max(abs(q.x),0.);float ed=smoothstep(1.,.86,e);a=(.16+.26*step((q.y+1.)*.5,f)+.7*smoothstep(.8,.97,e))*ed*(.7+.3*step(.45,fract(q.y*6.-uT*3.)));a*=smoothstep(1.,.9,abs(q.y));}
 else if(ty<1.5){float r=length(q);if(r>1.)discard;a=smoothstep(.07,.0,abs(r-.95))+.13+.3*step(r,f);}
 else if(ty<2.5){float r=length(q);if(r>1.)discard;float an=atan(q.y,q.x);a=smoothstep(.05,.015,abs(r-.94))*step(.42,fract(an*k.w/6.2832-uT*.35))*1.1+smoothstep(.75,1.,r)*.12;}
 else if(ty<3.5){float r=length(q);if(r>1.)discard;float an=atan(q.x,q.y)/6.2832+.5;float g=smoothstep(.09,.05,abs(r-.88));a=g*(step(an,f)*.95+.3);}
 else{float r=length(q);if(r>1.)discard;a=pow(1.-r,1.5)*f;}
 a*=A;o=vec4(k.rgb*a,a*(ty>3.5?.0:.45));}`})),this.dm.frustumCulled=!1,this.dm.renderOrder=3,t.add(this.dm),[this.sg,this.sa]=n(150,{a:4,b:4}),this.sm=new ae(this.sg,new fe({...ps,uniforms:Se,vertexShader:"in vec4 a,b;out vec2 q;out vec4 v;void main(){q=position.xy*2.;v=b;float s=sin(a.w),c=cos(a.w);vec2 p=position.xy*vec2(1.,b.y)*a.z*2.6;p.y-=(b.y-1.)*a.z*.9;vec3 w=vec3(a.x+c*p.x+s*p.y,.4,a.y-s*p.x+c*p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 q;in vec4 v;out vec4 o;${tr}${er}void main(){float ty=v.x;if(ty<1.5){vec2 p=q;float hd=.45;float w=mix(.05,.8,smoothstep(-1.,hd,p.y));float d=p.y>hd?length(vec2(p.x/.8,(p.y-hd)/(1.-hd))):abs(p.x)/w;float n=texture(uNoise,vec2(p.x*.2+v.w,p.y*.15+uT*.8)).r;float e=clamp((1.-d)*1.5+n*.6-.45-smoothstep(0.,-1.,p.y)*.55,0.,1.);if(e<.01)discard;float a=smoothstep(0.,.3,e);o=vec4(fire(e,v.z)*a*1.1,a*.6);}
 else if(ty<2.5){float w=p_(q);float a=smoothstep(1.,.9,w);if(a<.01)discard;vec3 c=mix(vec3(.45,.8,1.1),vec3(1.1,1.2,1.25),step(q.x,0.)*.6+.4*smoothstep(1.,.0,w));o=vec4(c*a,a*.9);}
 else if(ty>3.5){float r=length(q)*1.5;if(r>1.5)discard;float a=smoothstep(1.,.9,r);float l=clamp(1.-length(q*1.5-vec2(-.35,.4))*.75,0.,1.);vec3 c=mix(vec3(.95,.5,.12),vec3(1.4,1.25,.85),l*l)+smoothstep(.22,.0,length(q*1.5-vec2(-.35,.42)))*.8;float g=smoothstep(1.5,.9,r)*.4;o=vec4(c*a+vec3(1.,.6,.2)*g*(1.-a),max(a,g*.3));}
 else{float r=length(q);if(r>1.)discard;float n=texture(uNoise,q*.12+v.w).r;float a=smoothstep(.95+.1*n,.82,r+n*.2);float l=.55+.45*dot(normalize(q+.001),normalize(vec2(-.5,.6)))*r;vec3 c=mix(vec3(.3,.26,.22),vec3(.68,.58,.44),l*n*1.5)+vec3(.8,.4,.9)*.22*smoothstep(.6,.95,r);o=vec4(c*a,a);}}`.replace("void main","float p_(vec2 q){return abs(q.x)*2.+abs(q.y-.1)*1.05;}void main")})),this.sm.frustumCulled=!1,this.sm.renderOrder=7,t.add(this.sm)}p(t,e,n,i,r,a,o,l,c,h,u,p=1.5){let f=this.P[this.pi=(this.pi+1)%Nl];f.ty=t,f.x=e,f.y=n,f.z=i,f.vx=r,f.vy=a,f.vz=o,f.s0=l,f.s1=c,f.l=h,f.k=u,f.t=0,f.d=p,f.r=nt(Bt),f.w=nt(-2,2)}spray(t,e,n,i,r,a,o,l,c=0){for(let h=0;h<i;h++){let u=nt(Bt),p=r*nt(.3,1);this.p(t,e,c,n,Math.sin(u)*p,nt(-.2,.6)*r*.5,Math.cos(u)*p,a*nt(.6,1.3),t===2?a*2.6:0,o*nt(.6,1.2),l)}}decal(t,e,n,i,r,a,o,l,c,h=12){this.D.push([e,n,i,r,a,t,o,l,c[0],c[1],c[2],h])}ring(t,e){return this.bursts[this.bi=(this.bi+1)%5].fire(t,e)}update(t,e){for(let o of this.bursts)o.update(t);let n=0,i=this.pa.a.array,r=this.pa.b.array;for(let o of this.P){if(o.t>=1||(o.t+=t/o.l,o.t>=1))continue;let l=Math.exp(-o.d*t);o.vx*=l,o.vy*=l,o.vz*=l,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.r+=o.w*t;let c=n++*4;i[c]=o.x,i[c+1]=o.y,i[c+2]=o.z,i[c+3]=Dt(o.s0,o.s1,o.ty===4?1-(1-o.t)*(1-o.t):o.t),r[c]=o.ty,r[c+1]=o.t,r[c+2]=o.k,r[c+3]=o.r}let a=(o,l,c)=>{o.instanceCount=c;for(let h in l)l[h].clearUpdateRanges(),l[h].addUpdateRange(0,c*l[h].itemSize),l[h].needsUpdate=!0};a(this.pg,this.pa,n),this.pm.visible=n>0,n=0;for(let o of this.D){if(n>=64)break;let l=n++*4,c=this.da.a.array,h=this.da.b.array,u=this.da.c.array;c[l]=o[0],c[l+1]=o[1],c[l+2]=o[2],c[l+3]=o[3],h[l]=o[4],h[l+1]=o[5],h[l+2]=o[6],h[l+3]=o[7],u[l]=o[8],u[l+1]=o[9],u[l+2]=o[10],u[l+3]=o[11]}this.D.length=0,a(this.dg,this.da,n),this.dm.visible=n>0,n=0;for(let o of e){if(n>=150)break;let l=n++*4,c=this.sa.a.array,h=this.sa.b.array;c[l]=o.x,c[l+1]=o.z,c[l+2]=o.r,c[l+3]=o.ty===1?Math.atan2(o.vx,o.vz):o.a||0,h[l]=o.ty,h[l+1]=o.ty===1?1.7:1,h[l+2]=o.k??3,h[l+3]=o.id*.37%1}a(this.sg,this.sa,n),this.sm.visible=n>0}clear(){for(let t of this.P)t.t=9;for(let t of this.bursts)t.t=9,t.w.visible=t.f.visible=!1}};var fn=[{r:0,t:"tut",goal:8},{r:0,t:"waves",goal:9,w:[{gnash:3,whelp:2},{gnash:4,whelp:1},{gnash:5,whelp:2}]},{r:0,t:"boss",b:"ember",goal:5,whelp:4},{r:1,t:"waves",goal:10,w:[{spit:2,whelp:2},{spit:2,gnash:3},{spit:4,whelp:2}]},{r:1,t:"beacon",n:4,goal:9,mix:["spit","gnash"],max:4,whelp:3},{r:1,t:"boss",b:"frost",goal:6,whelp:4},{r:2,t:"waves",goal:11,w:[{charge:2,whelp:2},{charge:2,gnash:4},{charge:3,spit:2,whelp:2}]},{r:2,t:"comet",goal:8,mix:["gnash","charge"],max:3,whelp:4},{r:2,t:"boss",b:"storm",goal:7,whelp:5},{r:3,t:"nest",T:70,goal:11,mix:["gnash","thief","gnash","spit"],max:5,whelp:3},{r:3,t:"beacon",n:5,goal:10,mix:["stone","thief","gnash"],max:4,whelp:4},{r:3,t:"boss",b:"jade",goal:7,whelp:5},{r:4,t:"waves",goal:12,w:[{rival:1,whelp:4},{rival:1,gnash:4,whelp:2},{rival:2,charge:2,whelp:2}]},{r:4,t:"waves",goal:14,w:[{stone:2,gnash:4,whelp:3},{charge:3,spit:3,thief:1,whelp:2},{rival:1,stone:1,charge:2},{gnash:7,spit:2,whelp:2}]},{r:4,t:"boss",b:"nihil",goal:8,whelp:6}],ms=["ember","frost","storm","jade","nihil"],ri=[{id:"alaz",st:0,c:["#8e1622","#e8a24a","#f08a2c","#ffb347"]},{id:"zumrut",st:6,c:["#0f6a55","#d8e89a","#33c08a","#a8ffcf"]},{id:"gece",st:13,c:["#232a5c","#7f8fd8","#5a4fd0","#9fb4ff"]},{id:"inci",st:21,c:["#d9d4e6","#ffe9d0","#e58fb0","#ffd0ec"]},{id:"yesim",st:30,c:["#1b1b22","#d8a93f","#e8b63c","#ffe28a"]},{id:"gunes",st:40,c:["#d8791a","#fff1b0","#ffd23c","#fff3a8"]}],Li={trail:5,heat:5,wing:5,heart:3},zl=(s,t)=>Math.round((s==="heart"?90:45)*Math.pow(s==="heart"?2:1.65,t)/5)*5;var Yh={gnash:["#c2452d","#f4c27a","#f07a3a","#ffb04a"],spit:["#3f7fd0","#e6f4ff","#86cfff","#b9ecff"],charge:["#6a55c8","#f0e6ff","#f2c94a","#fff08a"],stone:["#7b8552","#dccb92","#b9904e","#ffd98a"],thief:["#2fa37a","#eaf7c4","#6fe0a0","#b6ffd6"],rival:["#1f8f86","#e8f6d0","#46d0b0","#9ffff0"],comet:["#f0a51e","#fff4c0","#ffd84a","#fff3a0"],ember:["#a8281c","#ffb85a","#ff7a2a","#ffc05a"],frost:["#4fa3d8","#f2fbff","#a6e2ff","#d6f7ff"],storm:["#4a3fae","#ffe98a","#8f7bff","#ffe66a"],jade:["#3f7f56","#e6dc9a","#7fbf5a","#d6ff9a"],nihil:["#e9e2f6","#ffd98a","#c79bff","#fff0c0"],clone:["#5a4a78","#b59be0","#8a6fd0","#d0b0ff"],whelp:null},Ug=[["#ffb52e","#fff0b8","#ff7f3a","#ffe07a"],["#59c3ff","#f0fbff","#8fe0ff","#c8f4ff"],["#ff7f9e","#ffe6ea","#ffb0c4","#ffd6e2"],["#8bd450","#f6ffd6","#c6f07a","#e6ffb0"],["#b58cff","#f2eaff","#d6bdff","#ecdcff"]],Ol={gnash:{k:"drake",sc:.66,hp:1,sp:14},spit:{k:"serpent",sc:.78,hp:2,sp:11.5},charge:{k:"drake",sc:.95,hp:2,sp:14},stone:{k:"brute",sc:1.15,hp:5,sp:9.5},thief:{k:"drake",sc:.5,hp:1,sp:22},rival:{k:"serpent",sc:1.05,hp:4,sp:18},comet:{k:"drake",sc:.9,hp:3,sp:25},clone:{k:"king",sc:1.1,hp:2,sp:17},ember:{k:"drake",sc:2.1,hp:11,sp:14,boss:1},frost:{k:"serpent",sc:2.3,hp:14,sp:14,boss:1},storm:{k:"king",sc:1.75,hp:16,sp:17,boss:1},jade:{k:"brute",sc:2.3,hp:20,sp:10,boss:1},nihil:{k:"king",sc:2.7,hp:32,sp:17,boss:1}},Di=[1.5,.28,.2],gs=[1.1,.4,1.6],Cn=[1.5,1.05,.4],kl=[.5,1,1.6],Bl=[1.6,1.4,.4],Vl=1,ir=class{constructor(t){Object.assign(this,t),this.trail=new nr(this.scene,260),this.dark=[0,1,2].map(()=>new nr(this.scene,200)),this.reset()}reset(){this.dr.clear(),this.fx.clear(),this.trail.hide();for(let t of this.dark)t.hide(),t.own=null;this.flock=[],this.foes=[],this.shots=[],this.pearls=[],this.strikes=[],this.wild=[],this.gone=[],this.beacons=[],this.path=[],this.hist=[],this.hd=0,this.t=0,this.slow=0,this.shake=0,this.score=0,this.got=0,this.freed=0,this.hits=0,this.best=0,this.state="idle",this.co=null,this.nest=null,this.P=null,this.partner=null,this.hint=null,this.prog=null,this.tm=1,this.cfocus=null,this.boss=null,this.endT=0}spawnPlayer(t,e=0,n=0,i=0){let r=t.up,a=this.dr.add(new An("hero",.95,t.skin));a.place(e,n,i);let o=4+r.heart;this.P={d:a,x:e,z:n,h:i,v:21,hp:o,max:o,boost:1,breath:0,br:0,inv:0,dead:0,want:i,L:78+r.trail*9,heat:1+r.heat*.075,sp:1+r.wing*.025,reg:1+r.wing*.14,bk:0,cd:0},this.path=[{x:e,z:n,d:0}],this.hist=[];for(let l=140;l>=0;l--)this.hist.push({x:e-he(i)*l*.9,z:n-ue(i)*l*.9,d:-l*.9});if(this.hd=0,t.partner){let l=new An(Ol[t.partner].k,Ol[t.partner].k==="brute"?1:1.15,Yh[t.partner]);l.place(e-6,n-6,i),this.dr.add(l),this.partner={d:l,id:t.partner,h:i,vx:0,vz:0,x:e-6,z:n-6}}}start(t,e){this.reset(),this.cfg=e,this.i=t;let n=this.S=t<0?{r:0,t:"endless",goal:99}:fn[t],i=[];if(n.t==="beacon"){for(let r=0;r<n.n;r++){let a=r/n.n*Bt+.5,o=46+r%2*14;i.push({x:Math.sin(a)*o,z:Math.cos(a)*o,r:5,top:-9.5,beacon:1})}this.beacons=i.map(r=>({x:r.x,z:r.z,y:-3.8,lit:0,r:7}))}n.t==="nest"&&(i.push({x:0,z:0,r:11,top:-7.5,nest:1}),this.nest={x:0,z:0,hp:14,max:14,flash:0}),this.world.set(this.realms[n.r],t<0?77:t+11,{fixed:i}),this.spawnPlayer(e,0,n.t==="nest"?-22:0,0),this.state="intro",this.introT=0,this.co=this["f_"+n.t](n),this.coNew=1,this.prog={k:n.t,a:0,b:0},this.ev("stage",n)}*wait(t){for(;t>0;)t-=yield}far(t=34,e=60){for(let i=0;i<30;i++){let r=nt(Bt),a=nt(t,e),o=this.P.x+Math.sin(r)*a,l=this.P.z+Math.cos(r)*a;if(Rt(o,l)<Ce-6)return[o,l]}let n=nt(Bt);return[Math.sin(n)*Ce*.6,Math.cos(n)*Ce*.6]}whelps(t,e){for(let n=0;n<t;n++){let[i,r]=e?[e[0]+nt(-4,4),e[1]+nt(-4,4)]:this.far(24,55);this.addWild(i,r)}}pack(t){for(let e in t){if(e==="whelp"){this.whelps(t[e]);continue}let n=this.far(44,64);for(let i=0;i<t[e];i++)this.foe(e,n[0]+nt(-9,9),n[1]+nt(-9,9))}this.snd.play("call",.5)}*f_tut(){let t=this.P;this.prog={k:"whelp",a:0,b:8};let e=()=>this.prog.a=this.freed;yield*this.wait(.8);let n=this.addWild(t.x+4,t.z+26,.45);for(n.tame=1,this.hint="loop",this.guide=n;this.wild.length;)yield;this.guide=null,e(),this.hint="both",this.whelps(2,this.far(30,34));for(let o of this.wild)o.tame=.6;for(;this.wild.length;)yield;for(e(),yield*this.wait(.6),this.hint="curse",this.foe("gnash",...this.far(40,44)),this.foe("gnash",...this.far(40,44));this.foes.length;)yield;e(),yield*this.wait(.8),this.hint="boost",t.boost=1;let i=this.used||0;this.used=0;let r=0;for(;!this.used&&r<14;)r+=yield;yield*this.wait(.8),t.breath=1;let a=this.far(38,42);for(let o=0;o<3;o++)this.foe("gnash",a[0]+nt(-6,6),a[1]+nt(-6,6));for(this.hint="breath";this.foes.length&&!t.br;)yield;for(this.hint=null;this.foes.length;)yield;e(),yield*this.wait(1),this.win()}*f_waves(t){let e=0;for(let n of t.w){this.prog={k:"waves",a:e,b:t.w.length},this.pack(n),e++,yield*this.wait(2);let i=0;for(;this.foes.length>(e<t.w.length?1:0)&&!(e<t.w.length&&i>75);)i+=yield;yield*this.wait(1.2)}this.prog.a=e,this.win()}*trickle(t,e){this.whelps(t.whelp||2);let n=3,i=0;for(;!e();)if(n-=yield,n<=0&&this.foes.filter(r=>!r.def.boss&&r.k!=="comet").length<t.max){n=nt(2.6,4.4);let[r,a]=this.far(42,64);this.foe(t.mix[i++%t.mix.length],r,a),i%4===0&&this.wild.length<3&&this.whelps(1)}}*f_beacon(t){let e=()=>this.beacons.filter(i=>i.lit).length;this.hint="beacon";let n=this.trickle(t,()=>e()===t.n);for(n.next();!n.next(yield).done;)this.prog={k:"beacon",a:e(),b:t.n},e()&&(this.hint=null);this.prog.a=t.n,yield*this.wait(1.2),this.win()}*f_comet(t){yield*this.wait(.6);let e=this.foe("comet",...this.far(30,36));this.hint="comet";let n=this.trickle(t,()=>e.off);n.next();let i=0;for(;!n.next(yield).done;)i+=.016,this.prog={k:"comet",a:e.max-Math.max(0,e.hp),b:e.max},i>9&&(this.hint=null);this.prog.a=e.max,yield*this.wait(1.5),this.win()}*f_boss(t){yield*this.wait(.5),this.whelps(t.whelp);let e=this.foe(t.b,this.P.x,Math.min(Ce-15,this.P.z+46));this.boss=e,this.ev("boss",e),this.snd.play("roarBig",1),this.shake=1,this.hint="boss";let n=0;for(;!e.off;)n+=yield,n>10&&(this.hint=null),this.wild.length<2&&Math.random()<.002&&this.whelps(1);for(let i of[...this.foes])this.hurt(i,99);yield*this.wait(3.4),this.win()}*f_endless(){let t=0;for(;;){if(t++,this.wave=t,this.prog={k:"endless",a:t,b:0},t>1&&t%4===1&&(this.ev("flash"),this.world.set(this.realms[(t-1)/4%5|0],200+t,{}),this.clearFire()),t%5===0){let e=this.foe(ms[(t/5-1)%5|0],...this.far(44,56));for(e.hp=e.max=Math.round(e.max*(.7+t*.05)),this.boss=e,this.ev("boss",e),this.snd.play("roarBig",1);!e.off;)yield;this.boss=null,this.P.hp<this.P.max&&(this.P.hp++,this.ev("heal"))}else{let e=2+t*1.15,n=[["gnash",1],["spit",1.6],["charge",1.8],["thief",1.2],["stone",2.6],["rival",3]].slice(0,Math.min(6,1+(t/1.6|0))),i={whelp:2};for(;e>0;){let a=Za(n);i[a[0]]=Math.min(a[0]==="rival"?2:9,(i[a[0]]||0)+1),e-=a[1]}this.pack(i),yield*this.wait(2);let r=0;for(;this.foes.length>1&&r<60;)r+=yield}yield*this.wait(1.4)}}win(){this.state==="play"&&(this.state="win",this.endT=0,this.hint=null,this.shots.length=0,this.strikes.length=0,this.ev("win"))}lose(){this.state="lose",this.endT=0,this.hint=null,this.ev("lose")}addWild(t,e,n=.44){let i=this.dr.add(new An("whelp",n,Za(Ug)));i.place(t,e,nt(Bt));let r={d:i,x:t,z:e,h:i.h,hx:t,hz:e,t:nt(9),tame:0,wh:1};return this.wild.push(r),this.fx.p(4,t,0,e,0,0,0,1,9,.7,1),r}foe(t,e,n){let i=Ol[t],r=Rt(e,n);r>Ce-4&&(e*=(Ce-4)/r,n*=(Ce-4)/r);let a=this.dr.add(new An(i.k,i.sc,Yh[t],{curseC:t==="nihil"?"#e04bff":t==="comet"?"#ffd84a":"#b14bff"})),o=ve(this.P.x-e,this.P.z-n);a.place(e,n,o),a.curse=t==="comet"?0:1,a.alpha=0;let l={k:t,d:a,x:e,z:n,h:o,hp:i.hp,max:i.hp,sp:i.sp,def:i,inv:0,stun:0,atk:0,tel:0,t:0,id:Vl++,frz:0,path:null};t==="comet"&&(a.glow=.8),(t==="rival"||t==="nihil")&&(l.path=[{x:e,z:n,d:0}],l.pd=0,l.PL=t==="nihil"?120:62,l.rib=this.dark.find(c=>!c.own),l.rib&&(l.rib.own=l)),l.co=this["a_"+t](l),l.co.next(0),this.foes.push(l);for(let c=0;c<6*i.sc;c++)this.fx.p(2,e+nt(-2,2)*i.sc,0,n+nt(-2,2)*i.sc,nt(-4,4),nt(3),nt(-4,4),2*i.sc,5*i.sc,.9,3);return l}core(t){let e=t.def.boss?5:t.def.k==="serpent"?4:3;return[t.d.nx[e],t.d.nz[e]]}go(t,e,n,i,r,a){let o=ve(n-t.x,i-t.z);this.turn(t,e,o,a),this.move(t,e,r)}turn(t,e,n,i){let r=En(t.h,n),a=ie(r*4,-i,i);t.h+=a*e,t.tv=a}move(t,e,n){Rt(t.x,t.z)>Ce-2&&this.turn(t,e,ve(-t.x,-t.z),3),t.v=$t(t.v||0,n,5,e),t.x+=he(t.h)*t.v*e,t.z+=ue(t.h)*t.v*e}*orbit(t,e,n,i,r=2.2){let a=t.id%2?1:-1;for(;e>0;){let o=yield;e-=o;let l=this.P,c=ve(t.x-l.x,t.z-l.z)+a*.55;this.go(t,o,l.x+Math.sin(c)*n,l.z+Math.cos(c)*n,i||t.sp,r)}}*seek(t,e,n,i=2.4,r){for(;e>0;){let a=yield;e-=a;let o=this.P;if(Rt(o.x-t.x,o.z-t.z)<n)return;this.go(t,a,o.x,o.z,r||t.sp,i)}}*aim(t,e,n,i,r=Di,a=0){let o=e;for(t.tel=1,this.snd.at("growl",t,this.P,.5);e>0;){let l=yield;e-=l;let c=this.P;e>o*.3&&this.turn(t,l,ve(c.x+he(c.h)*c.v*a-t.x,c.z+ue(c.h)*c.v*a-t.z),5),this.move(t,l,3),t.d.jaw=$t(t.d.jaw,1,8,l),this.fx.decal(0,t.x+he(t.h)*n/2,t.z+ue(t.h)*n/2,t.h,i,n,1-e/o,.9,r)}t.tel=0}*dash(t,e,n){for(t.atk=1,t.d.spin=t.d.spin||0,this.snd.at("dash",t,this.P,.7),t.v=n;e>0;){let i=yield;e-=i,t.tv=0,this.move(t,i,n),t.v=n,t.d.sweep=$t(t.d.sweep,1,12,i),this.fx.p(0,t.x,0,t.z,nt(-2,2),0,nt(-2,2),1.8*t.d.sc+.6,.3,.45,3)}t.atk=0}*rest(t,e){for(;e>0;){let n=yield;e-=n,t.d.jaw=$t(t.d.jaw,0,5,n),t.tv=.7*(t.id%2?1:-1),t.h+=t.tv*n,this.move(t,n,t.sp*.42)}}shot(t,e,n,i,r,a,o=3,l={}){this.shots.length<140&&this.shots.push({ty:t,x:e,z:n,vx:Math.sin(i)*r,vz:Math.cos(i)*r,r:a,k:o,l:l.l||5,id:Vl++,a:nt(Bt),cut:l.cut,...l})}mouth(t){return[t.x+he(t.h)*1.6*t.d.sc,t.z+ue(t.h)*1.6*t.d.sc]}fan(t,e,n,i,r,a,o,l){let[c,h]=this.mouth(t);for(let u=0;u<e;u++)this.shot(i,c,h,t.h+(e>1?(u/(e-1)-.5)*n:0),r,a,o,l);this.fx.spray(0,c,h,6,8,1.6*t.d.sc,.4,o),this.snd.at(i===2?"ice":i===3?"rock":"spit",t,this.P,.7)}strike(t,e,n,i,r=Bl){this.strikes.push({x:t,z:e,r:n,t:i,T:i,col:r})}*a_gnash(t){for(yield*this.rest(t,nt(.2,1));;){let e=this.nest;if(e&&t.id%3){for(;Rt(e.x-t.x,e.z-t.z)>7;){let r=yield;this.go(t,r,e.x,e.z,t.sp*.8,2.4)}let n=0,i=0;for(;n<9;){let r=yield;n+=r,i+=r;let a=ve(t.x-e.x,t.z-e.z)+.7;this.go(t,r,e.x+Math.sin(a)*6.5,e.z+Math.cos(a)*6.5,t.sp*.6,4),t.d.jaw=.5+.5*Math.sin(n*9),i>2.6&&(i=0,this.bite())}}else yield*this.seek(t,6,17),yield*this.aim(t,.75,22,2.6),yield*this.dash(t,.5,38),yield*this.rest(t,nt(2.2,3.2))}}*a_spit(t){for(;;)yield*this.orbit(t,nt(1.8,2.8),25),yield*this.aim(t,.55,30,1.2,kl,.5),this.fan(t,3,.42,2,21,.62,2,{cut:1,l:2.6}),yield*this.rest(t,nt(1.8,2.6))}*a_charge(t){for(;;){yield*this.orbit(t,nt(1.6,2.6),29),yield*this.aim(t,.85,48,3.2,Bl,.55);let e=t.x,n=t.z;yield*this.dash(t,.72,64);let i=6;for(let r=1;r<=i;r++)this.strike(Dt(e,t.x,r/i),Dt(n,t.z,r/i),3,.35+r*.05);this.snd.at("zap",t,this.P,.7),t.stun=1.8,yield*this.rest(t,2)}}*a_stone(t){for(;;){yield*this.seek(t,nt(3.4,4.6),7,1.3);let[e,n]=this.core(t),i=.9;for(t.tel=1;i>0;){let o=yield;i-=o,this.move(t,o,2),this.fx.decal(1,...this.core(t),0,18,18,1-i/.9,.9,Di)}t.tel=0;let[r,a]=this.core(t);for(let o=0;o<9;o++)this.shot(3,r,a,o/9*Bt+t.id,15,1.05,3,{l:2.6});Rt(this.P.x-r,this.P.z-a)<9&&this.hit(),this.fx.p(4,r,0,a,0,0,0,2,22,.6,0),this.snd.at("rock",t,this.P,1),this.shake=Math.max(this.shake,.4),yield*this.rest(t,1.2)}}*a_thief(t){for(;;){for(;!this.flock.length&&!t.carry;)yield*this.orbit(t,1,26);if(!t.carry){let e=this.flock[this.flock.length-1],n=0;for(;n<7&&this.flock.includes(e);){let i=yield;if(n+=i,this.go(t,i,e.x,e.z,t.sp*1.12,3.4),Rt(e.x-t.x,e.z-t.z)<2.2&&e.join>1){this.flock.splice(this.flock.indexOf(e),1),t.carry=e,this.ev("stolen"),this.snd.at("squeak",t,this.P,1);break}}}if(t.carry){let e=0,n=ve(t.x,t.z);for(;e<11;){let r=yield;e+=r;let a=ve(t.x-this.P.x,t.z-this.P.z)+Math.sin(e*2.1)*.6;this.turn(t,r,a,2.2),this.move(t,r,t.sp*.62)}let i=t.carry;t.carry=null,this.lostWhelp(i),yield*this.orbit(t,3,40)}}}*a_rival(t){for(;;){let e=this.wild.length&&Math.random()<.45?Za(this.wild):this.P,n=0,i=Math.random()<.5?1:-1;for(;n<1.6;){let l=yield;n+=l;let c=ve(t.x-e.x,t.z-e.z);if(Rt(t.x-e.x,t.z-e.z)<17)break;this.go(t,l,e.x+Math.sin(c+i*.5)*13,e.z+Math.cos(c+i*.5)*13,t.sp,2.4)}t.tel=.6,n=0;let r=0,a=()=>e.x+(e===this.P?he(e.h)*e.v*.35:0),o=()=>e.z+(e===this.P?ue(e.h)*e.v*.35:0);for(;n<4.4&&r<Bt*1.15;){let l=yield;if(n+=l,t.stun>0)break;let c=ve(t.x-a(),t.z-o())+i*.62,h=t.h;this.go(t,l,a()+Math.sin(c)*11.5,o()+Math.cos(c)*11.5,t.sp*1.28,2.9),r+=Math.abs(t.h-h)}t.tel=0,yield*this.rest(t,1.3)}}*a_comet(t){let e=1,n=0;for(;;){let i=yield;n-=i;let r=this.P,a=Rt(r.x-t.x,r.z-t.z);n<0&&(n=nt(.7,1.6),e=nt(-1.1,1.1));let o=ve(t.x-r.x,t.z-r.z)+e;Rt(t.x,t.z)>Ce*.7&&(o=ve(-t.x,-t.z)+e),this.turn(t,i,o,2.6),t.lap=(t.lap||0)+i;let c=t.lap%8>5.2;t.tel=0,this.move(t,i,c?10:a<30?t.sp:t.sp*.7),c&&this.fx.decal(2,...this.core(t),0,14,14,0,.5,Cn,10),Math.random()<i*9&&this.fx.p(1,t.d.nx[9]+nt(-1,1),0,t.d.nz[9]+nt(-1,1),0,0,0,1.4,0,1.1,1),Math.random()<i*.5&&this.pearl(t.d.nx[12],t.d.nz[12],1)}}*a_clone(t){for(;;)yield*this.orbit(t,nt(1.4,2.4),22),yield*this.aim(t,.5,30,1.4,gs,.3),this.fan(t,3,.5,1,20,.8,3),yield*this.rest(t,.9)}rage(t){return t.hp<t.max*.5}*a_ember(t){yield*this.orbit(t,1.6,30,0,1.4);let e=0;for(;;){yield*this.seek(t,2.6,24,1.6),yield*this.aim(t,.7,34,2,Di,.35),this.fan(t,7,1.15,1,19,.95,0),yield*this.wait2(t,.4),this.fan(t,6,.95,1,23,.95,0),yield*this.rest(t,1.1);let n=this.rage(t)?3:2;for(let i=0;i<n;i++)yield*this.aim(t,.62,40,5,Di,.3),yield*this.dash(t,.62,54);t.stun=.6,yield*this.rest(t,2.2),e<2&&t.hp<t.max*(e?.35:.7)&&(e++,this.snd.play("roarBig",.7),this.pack({gnash:3})),yield*this.orbit(t,1.3,26,0,1.7)}}*wait2(t,e){for(;e>0;){let n=yield;e-=n,this.move(t,n,4)}}*a_frost(t){let e=0,n=0;for(yield*this.orbit(t,1.4,30,0,1.4);;){t.tel=1;let i=0,r=0;for(;i<2.2;){let l=yield;if(i+=l,t.tv=1.6,t.h+=1.6*l,this.move(t,l,8),(r+=l)>.17){r=0;let[c,h]=this.core(t);n+=.62;for(let u=0;u<(this.rage(t)?3:2);u++)this.shot(2,c,h,n+u*Bt/(this.rage(t)?3:2),15,.7,2,{cut:1,l:4});this.snd.at("ice",t,this.P,.3)}}t.tel=0,yield*this.rest(t,1.3),yield*this.seek(t,1.6,20,1.8);let a=this.P,o=nt(Bt);for(let l=0;l<7;l++){let c=o+l/7*Bt;this.shot(2,a.x+Math.sin(c)*15,a.z+Math.cos(c)*15,0,0,1.25,2,{cut:1,l:6,arm:.8})}this.snd.at("ice",t,this.P,.9),yield*this.orbit(t,2,24,0,1.9),yield*this.aim(t,.7,44,4.4,kl,.4),yield*this.dash(t,.66,52),yield*this.rest(t,1.9),e<2&&t.hp<t.max*(e?.35:.7)&&(e++,this.snd.play("roarBig",.7),this.pack({spit:2}))}}*a_storm(t){let e=0;for(yield*this.orbit(t,1.2,30);;){for(let r=0;r<(this.rage(t)?4:3);r++){yield*this.aim(t,r?.45:.8,56,4.4,Bl,.45);let a=t.x,o=t.z;yield*this.dash(t,.66,74);for(let l=1;l<=6;l++)this.strike(Dt(a,t.x,l/6),Dt(o,t.z,l/6),3.2,.4+l*.06);this.snd.at("zap",t,this.P,.7)}t.stun=.9,yield*this.rest(t,2.1),t.tel=1;let n=0,i=0;for(;n<(this.rage(t)?3.6:2.8);){let r=yield;n+=r;let a=this.P;if(this.go(t,r,a.x+Math.sin(n)*24,a.z+Math.cos(n)*24,t.sp,1.8),(i+=r)>.27){i=0;let o=Math.random()<.6?1:0;this.strike(a.x+he(a.h)*a.v*o+nt(-7,7),a.z+ue(a.h)*a.v*o+nt(-7,7),4.4,.95)}}t.tel=0,yield*this.rest(t,1.4),e<2&&t.hp<t.max*(e?.35:.7)&&(e++,this.snd.play("roarBig",.7),this.pack({charge:2})),yield*this.orbit(t,1.2,26)}}*a_jade(t){let e=0,n=0;for(;;){yield*this.seek(t,3,11,1.2);for(let i=0;i<2;i++){let r=.8;for(t.tel=1;r>0;){let l=yield;r-=l,this.move(t,l,2),this.fx.decal(1,...this.core(t),0,27,27,1-r/.8,.9,Di)}t.tel=0;let[a,o]=this.core(t);for(let l=0;l<14;l++)this.shot(3,a,o,(l+i*.5)/14*Bt,14+i*4,1.2,3,{l:3.4});Rt(this.P.x-a,this.P.z-o)<13&&this.hit(),this.fx.p(4,a,0,o,0,0,0,2,32,.7,0),this.snd.at("rock",t,this.P,1),this.shake=.7}yield*this.rest(t,1.8),!t.seeds?.length&&t.hp<t.max*.85&&(t.seeds=[0,1,2].map(i=>({a:i/3*Bt,l:0})),this.hint="seeds"),yield*this.orbit(t,1.4,18,0,1.3),yield*this.aim(t,.8,40,6.5,Di,.2),yield*this.dash(t,.8,42),yield*this.rest(t,2),e<2&&t.hp<t.max*(e?.35:.65)&&(e++,this.pack({thief:1,gnash:2}),this.snd.play("roarBig",.7))}}*a_nihil(t){let e=0;for(yield*this.orbit(t,1.5,32);;){let n=this.P,i=Math.random()<.5?1:-1,r=0,a=0;for(t.tel=1,this.snd.at("growl",t,n,1);r<5.2&&a<Bt*1.25;){let o=yield;if(r+=o,t.stun>0)break;let l=ve(t.x-n.x,t.z-n.z)+i*.6,c=t.h;this.go(t,o,n.x+Math.sin(l)*17,n.z+Math.cos(l)*17,this.rage(t)?30:26,2.4),a+=Math.abs(t.h-c)}t.tel=0,yield*this.rest(t,1.7),yield*this.aim(t,.7,36,2.4,gs,.35);for(let o=0;o<(this.rage(t)?4:3);o++)this.fan(t,o%2?6:7,1.3,1,18+o*3,1,3),yield*this.wait2(t,.32);yield*this.rest(t,1),e<2&&t.hp<t.max*(e?.36:.7)&&(e++,this.snd.play("roarBig",.8),this.foe("clone",t.x+5,t.z),this.foe("clone",t.x-5,t.z),e>1&&this.whelps(2));for(let o=0;o<(this.rage(t)?3:2);o++)yield*this.aim(t,.55,46,5.4,gs,.4),yield*this.dash(t,.64,64);t.stun=.8,yield*this.rest(t,2)}}bite(){let t=this.nest;this.state==="play"&&(t.hp--,t.flash=1,this.fx.spray(2,t.x,t.z,8,6,2,.7,1,-3),this.snd.play("bite",.8),this.ev("nest"),t.hp<=0&&this.lose())}pearl(t,e,n=1){for(let i=0;i<n;i++)this.pearls.length<60&&this.pearls.push({ty:4,x:t+nt(-1,1),z:e+nt(-1,1),vx:nt(-9,9),vz:nt(-9,9),r:.55,t:0,id:Vl++,a:0,k:1})}add(t){this.score+=Math.round(t)}hit(t){let e=this.P;if(!(this.state!=="play"||e.inv>0)){if(e.d.spin>.12||e.br>0){e.inv=.25,e.breath=Math.min(1,e.breath+.08),this.ev("dodge");return}e.hp--,e.inv=1.7,e.d.flash=1,this.hits++,this.shake=1,this.slow=.12,this.snd.play("hurt",1),this.fx.spray(0,e.x,e.z,16,16,2.4,.6,0),this.fx.p(4,e.x,0,e.z,0,0,0,1,14,.5,0),this.ev("hurt");for(let n=0;n<2&&this.flock.length;n++)this.scatter(this.flock.pop());if(e.hp<=0){e.dead=1,this.snd.play("roarBig",.8);for(let n of this.flock)n.free=1;this.lose()}}}scatter(t){t.wh?(t.t=nt(9),t.scare=3,t.hx=t.x+nt(-12,12),t.hz=t.z+nt(-12,12),t.h=nt(Bt),this.wild.push(t)):this.gone.push(Object.assign(t,{gt:0}))}lostWhelp(t){this.gone.push(Object.assign(t,{gt:0}))}hurt(t,e,n){if(t.off||t.inv>0)return!1;t.hp-=e,t.d.flash=1,t.inv=t.def.boss?.7:.25;let[i,r]=this.core(t);return t.hp<=0?(this.free(t),!0):(this.fx.spray(1,i,r,10,16,1.6,.5,3),this.snd.at(t.def.boss?"roar":"yelp",t,this.P,.8),t.def.boss&&(t.stun=Math.max(t.stun,.35),this.pearl(i,r,2),this.ev("bossHit",e)),!0)}count(){this.freed++;let t=this.P;this.freed%6===0&&t.hp<t.max&&!t.dead&&(t.hp++,this.snd.play("lit",.6),this.fx.spray(3,t.x,t.z,12,10,2.4,.9,0),this.ev("heal"))}join(t){t.join=0,t.off0=(this.flock.length%2?1:-1)*nt(1.6,3.4),this.flock.push(t),this.best=Math.max(this.best,this.flock.length)}free(t){t.off=1;let e=this.foes.indexOf(t);e>=0&&this.foes.splice(e,1);let[n,i]=this.core(t),r=t.def.boss;t.rib&&(t.rib.own=null,t.rib.hide()),this.count(),this.add(r?2500:100*t.max),this.pearl(n,i,r?14:Math.min(5,1+t.max)),this.fx.spray(1,n,i,r?60:16,r?34:18,r?3:1.8,r?1.3:.7,3),this.fx.spray(3,n,i,r?26:8,r?22:12,r?4:2.4,1,1),this.fx.p(4,n,0,i,0,0,0,2,r?44:15,.8,1),this.snd.at(r?"roarBig":"free",t,this.P,1);let a={d:t.d,x:t.x,z:t.z,h:t.h,t:0,k:t.k,un:1};t.d.jaw=0,t.d.sweep=0,t.d.alpha=1,t.carry&&(t.carry.join=0,this.join(t.carry),t.carry=null),r?(this.slow=.9,this.shake=1.4,t.d.glow=1,this.boss=null,this.gone.push(Object.assign(a,{gt:0,elder:1})),this.ev("elder",t.k)):this.flock.length<18&&t.k!=="clone"?this.join(a):this.gone.push(Object.assign(a,{gt:0}))}clearFire(){let t=this.P;this.path=[{x:t.x,z:t.z,d:this.hd}]}cutPath(t,e,n){let i=-1;for(let a=this.path.length-1;a>=0;a--)if(this.hd-this.path[a].d>5&&Rt(this.path[a].x-t,this.path[a].z-e)<n){i=a;break}if(i<0)return!1;let r=this.path.splice(0,i+1);for(let a=0;a<r.length;a+=3)this.fx.p(2,r[a].x,0,r[a].z,nt(-1,1),2,nt(-1,1),1.6,3.6,.8,2);return this.snd.play("hiss",.5),this.ev("cut"),!0}tryClose(t,e){let n=this.P,i=this.path,r=i.length;if(this.near=0,this.nearP=null,r<14||n.cd>0)return;let a=-1,o=1e9;for(let h=0;h<r-1;h++){let u=this.hd-i[h].d;if(u<20)break;let p=js(n.x,n.z,i[h].x,i[h].z,i[h+1].x,i[h+1].z);if((Ja(t,e,n.x,n.z,i[h].x,i[h].z,i[h+1].x,i[h+1].z)||p<1.9)&&(a=h,p>1.9||u>30))break;p<o&&(o=p,this.nearP=i[h])}if(this.near=ie(1-(o-2)/14),a<0)return;let l=[];for(let h=a;h<r;h+=1)l.push({x:i[h].x,z:i[h].z});let c=Math.abs(Pl(l));c<42||this.close(l,c)}close(t,e){let n=this.P,i=Math.sqrt(e/Math.PI),r=n.heat,a=i<8.6*r?3:i<13*r?2:1;n.cd=.25;let o=this.fx.ring(t,a===3?1.95:a===2?1:.15),l=(f,g,y=1.8)=>{if(Ii(t,f,g))return!0;for(let m=0,d=t.length-1;m<t.length;d=m++)if(js(f,g,t[m].x,t[m].z,t[d].x,t[d].z)<y)return!0;return!1},c=0,h=this.partner?.id==="frost";for(let f of[...this.wild])l(f.x,f.z)&&(this.wild.splice(this.wild.indexOf(f),1),c++,this.count(),this.add(60),this.pearl(f.x,f.z,1),this.fx.spray(3,f.x,f.z,7,11,2,.8,1),this.flock.length<18?this.join(f):this.gone.push(Object.assign(f,{gt:0})));let u=0;for(let f of[...this.foes]){let[g,y]=this.core(f);f.seeds&&(f.seeds=f.seeds.filter(m=>{let d=m.a,w=g+Math.sin(d)*6.8,x=y+Math.cos(d)*6.8;return Ii(t,w,x)?(this.fx.spray(1,w,x,10,12,1.6,.5,1),this.pearl(w,x,1),!1):!0})),(l(g,y,f.def.boss?2.8:2.1)||!f.def.boss&&(l(f.x,f.z,1)||l(f.d.nx[6],f.d.nz[6],1)))&&(f.inv=0,this.hurt(f,a)&&c++,f.def.boss&&(u=1),h&&!f.off&&!f.def.boss&&(f.frz=3))}for(let f of this.shots)Ii(t,f.x,f.z)&&(f.l=0,this.fx.spray(1,f.x,f.z,3,7,1.1,.4,1));for(let f of this.beacons)!f.lit&&l(f.x,f.z,.5)&&(f.lit=1,c++,this.add(250),this.pearl(f.x,f.z,4),this.ev("lit"),this.snd.play("lit",1),this.fx.spray(0,f.x,f.z,24,16,3,.9,1,-2));let p=this.partner?.id;if(c&&p==="ember")for(let f of[...this.foes]){let[g,y]=this.core(f);Rt(g-o.x,y-o.z)<o.r+11&&!Ii(t,g,y)&&(this.hurt(f,1),this.fx.spray(0,g,y,8,10,2,.5,0))}if(c&&p==="storm"){let f=3;for(let g of[...this.foes].sort((y,m)=>Rt(y.x-o.x,y.z-o.z)-Rt(m.x-o.x,m.z-o.z)))if(f>0&&!g.inv){let[y,m]=this.core(g);if(Rt(y-o.x,m-o.z)>48)break;f--,this.zap(o.x,o.z,y,m),this.hurt(g,1)}}c>=3&&p==="jade"&&n.hp<n.max&&(n.hp++,this.ev("heal")),n.breath=Math.min(1,n.breath+(c?.05+.085*Math.min(c,6)+(u?.09:0):0)),this.add(c*c*50),c?(this.combo=c,this.slow=Math.max(this.slow,c>2?.26:.14),this.shake=Math.max(this.shake,.35+c*.1)):this.shake=Math.max(this.shake,.2),this.snd.play(c?"ring":"ring0",c?1:.55,c>2?.86:1),c&&this.snd.play("boom",.6+.1*c),this.ev("ring",{n:c,heat:a,x:o.x,z:o.z}),this.path=[{x:n.x,z:n.z,d:this.hd}],this.near=0}zap(t,e,n,i){for(let a=0;a<=9;a++){let o=a/9;this.fx.p(1,Dt(t,n,o)+nt(-1.3,1.3),.5,Dt(e,i,o)+nt(-1.3,1.3),0,0,0,2.4,.2,.35,2)}this.fx.spray(1,n,i,8,14,1.4,.4,2),this.snd.play("zap",.6)}update(t,e){if(this.state==="idle")return;let n=t;this.slow=Math.max(0,this.slow-t),this.tm=$t(this.tm,this.slow>0?.28:1,this.slow>0?40:7,t),n*=this.tm,this.t+=n,this.shake=Math.max(0,this.shake-t*2.2),this.state==="intro"&&(this.introT+=t,this.introT>2.7&&(this.state="play",this.ev("go"))),(this.state==="win"||this.state==="lose")&&(this.endT+=t),this.state==="play"&&this.co&&(this.coNew?(this.coNew=0,this.co.next()):this.co.next(n)),this.player(n,e),this.friends(n),this.enemies(n),this.missiles(n),this.scenery(n)}player(t,e){let n=this.P,i=n.d,r=this.state==="play",a=n.x,o=n.z;if(n.dead){n.dead+=t,i.y-=t*(4+n.dead*14),n.v=$t(n.v,10,2,t),n.h+=t*2.6,n.x+=he(n.h)*n.v*t,n.z+=ue(n.h)*n.v*t,i.x=n.x,i.z=n.z,i.h=n.h,i.curse=$t(i.curse,.8,2,t),i.animate(t,2.6,1),Math.random()<.5&&this.fx.p(2,n.x,i.y,n.z,0,3,0,2,5,1,1),this.trail.hide();return}let l=n.want,c=!1;this.state==="intro"?l=n.h+Math.sin(this.introT*1.3)*.25:this.state==="win"?l=n.h+1.1:e&&(e.ang!=null?l=e.ang:l=n.h,c=e.boost,n.want=l);let h=n.boosting?n.boost>0:n.boost>.22;c&&h&&r?(n.boosting||(n.boosting=1,i.spin=1,i.spinD=En(n.h,l)>0?-1:1,this.used=1,this.snd.play("dash",.8),this.fx.p(4,n.x,0,n.z,0,0,0,1,9,.4,1)),n.boost=Math.max(0,n.boost-t*.5),n.boost<=0&&(n.boosting=0)):(n.boosting=0,n.boost=Math.min(1,n.boost+t*.27*n.reg));let u=n.boosting?1:0,p=(u?2.35:3.15)*(n.br>0?.85:1),f=Rt(n.x,n.z);if(f>Ce-3){let x=ve(-n.x,-n.z),_=ie((f-Ce+3)/9);l=n.h+En(n.h,l)*(1-_)+En(n.h,x)*_,f>Ce+7&&(n.x*=(Ce+7)/f,n.z*=(Ce+7)/f)}let g=En(n.h,l),y=ie(g*9,-p,p);n.h+=y*t,n.v=$t(n.v,(u?38:21.5)*n.sp,u?6:3,t),n.x+=he(n.h)*n.v*t,n.z+=ue(n.h)*n.v*t,n.inv=Math.max(0,n.inv-t),n.cd=Math.max(0,n.cd-t),i.x=n.x,i.z=n.z,i.h=n.h,i.effort=$t(i.effort,u?.2:Math.abs(y)*.12,5,t),i.sweep=$t(i.sweep,u?1:0,8,t),i.animate(t,y,1),i.alpha=n.inv>0&&r&&n.inv<1.65?.55+.45*Math.sin(this.t*34):1;let m=Rt(n.x-a,n.z-o);this.hd+=m;let d=this.path[this.path.length-1];this.hd-d.d>.8&&this.path.push({x:n.x,z:n.z,d:this.hd}),d=this.hist[this.hist.length-1],this.hd-d.d>.9&&(this.hist.push({x:n.x,z:n.z,d:this.hd}),this.hist.length>170&&this.hist.shift());let w=n.L+this.flock.length*3.2;for(this.partner?.id==="nihil"&&(w*=1.3),this.state!=="play"&&this.state!=="win"&&(w=60);this.path.length>2&&this.hd-this.path[0].d>w;)this.path.shift();if(r&&this.tryClose(a,o),this.trail.m.material.uniforms.k.value=n.br>0?1.6:.35+.3*Math.sin(this.t*2),this.trail.m.material.uniforms.near.value=this.near||0,this.trail.set([...this.path,{x:n.x,z:n.z,d:this.hd}],this.hd,w,1.35+(n.br>0?.5:0),i.len*.42),this.near>.35&&this.nearP&&r&&this.fx.decal(4,this.nearP.x,this.nearP.z,0,9,9,this.near,1,Cn),Math.random()<t*26){let x=this.path[Math.random()*this.path.length*.9|0];x&&this.hd-x.d>i.len*.5&&this.fx.p(1,x.x+nt(-1,1),0,x.z+nt(-1,1),nt(-1.5,1.5),nt(1,4),nt(-1.5,1.5),.75,0,.8,0)}if(e?.breath&&r&&n.breath>=1&&n.br<=0&&(n.br=2.5,n.bk=0,this.snd.play("roar",1,.9),this.snd.play("breath",1),this.shake=.6,this.ev("breath")),n.br>0){n.br-=t,n.breath=ie(n.br/2.5),n.br<=0&&(n.breath=0),i.jaw=$t(i.jaw,1,14,t),i.glow=1.3,this.shake=Math.max(this.shake,.22),this.flame(n.x+he(n.h)*1.7,n.z+ue(n.h)*1.7,n.h,n.v,t*170,1.12,.75),n.bk-=t;let x=n.bk<=0;x&&(n.bk=.28);let _=(M,A)=>{let C=M-n.x,v=A-n.z,b=Rt(C,v);return b<30&&Math.abs(En(n.h,ve(C,v)))<.42+2/b};for(let M of[...this.foes]){let[A,C]=this.core(M);(_(A,C)||_(M.x,M.z))&&x&&(M.inv=0,this.hurt(M,M.def.boss?.8:1))}for(let M of this.shots)_(M.x,M.z)&&(M.l=0,this.fx.spray(1,M.x,M.z,2,6,1,.3,1));for(let M of[...this.wild])_(M.x,M.z)&&x&&(M.scare=1);let R=this.partner?[...this.flock,this.partner]:this.flock;for(let M of R){let A=M.d.h;M.d.jaw=$t(M.d.jaw,1,12,t);let C=this.foes.length?this.foes.reduce((b,E)=>{let D=Rt(E.x-M.x,E.z-M.z);return D<b[0]?[D,E]:b},[17,null])[1]:null,v=C?ve(C.x-M.x,C.z-M.z):A;this.flame(M.x+he(A)*M.d.sc,M.z+ue(A)*M.d.sc,v,14,t*16,M.wh?.42:.62,M.d===this.partner?.d?1.9:.4),x&&C&&this.hurt(C,.5)}}else{i.jaw=$t(i.jaw,r&&this.near>.2?this.near*.8:0,9,t),i.glow=$t(i.glow,n.breath>=1?.55+.35*Math.sin(this.t*6):n.breath*.25,6,t);for(let x of this.flock)x.d.jaw=$t(x.d.jaw,0,6,t)}}flame(t,e,n,i,r,a,o){r=(r|0)+(Math.random()<r%1?1:0);for(let l=0;l<r;l++){let c=n+nt(-.27,.27)*(.6+.4*a),h=nt(38,56)*Math.sqrt(a)+i*.8;this.fx.p(0,t+he(n)*nt(1),nt(-.4,.6),e+ue(n)*nt(1),Math.sin(c)*h,nt(-1,2),Math.cos(c)*h,1.2*a,7.6*a,nt(.4,.72),o,1.3)}}friends(t){let e=this.P,n=e.d.len*.75;for(let i=0;i<this.flock.length;i++){let r=this.flock[i],a=r.d;r.join+=t,n+=r.wh?3.1:a.len*.42+1.4;let o=this.hd-n,l=0,c=this.hist.length-1;for(;l<c;){let m=l+c>>1;this.hist[m].d<o?l=m+1:c=m}let h=this.hist[l],u=this.hist[Math.min(this.hist.length-1,l+2)],p=u.x-h.x,f=u.z-h.z,g=Rt(p,f)||1,y=r.off0*(1+.3*Math.sin(this.t*1.7+i));this.fly(r,h.x+f/g*y,h.z-p/g*y,t,e.v*1.9),r.un&&(a.curse=$t(a.curse,0,3,t)),r.un&&r.sc0==null&&(r.sc0=a.sc),r.sc0&&(a.sc=$t(a.sc,Math.min(r.sc0,.72),2,t),a.len=10*a.sc)}if(this.partner){let i=this.partner,r=Math.sin(this.t*.35)>0?1:-1;i.sd=$t(i.sd||1,r,1.2,t),this.fly(i,e.x-he(e.h)*5+ue(e.h)*9*i.sd,e.z-ue(e.h)*5-he(e.h)*9*i.sd,t,e.v*1.7),e.br<=0&&(i.d.jaw=$t(i.d.jaw,0,6,t))}for(let i of this.wild){let r=i.d;i.t+=t;let a=Rt(e.x-i.x,e.z-i.z);i.scare=Math.max(0,(i.scare||0)-t);let o=6.5,l=ve(i.hx-i.x,i.hz-i.z)+1.25;Rt(i.hx-i.x,i.hz-i.z)<3&&(l=i.h+.6),!i.tame&&a<9&&i.scare<=0&&(l=ve(i.x-e.x,i.z-e.z),o=11),i.scare>0&&(o=15),Rt(i.x,i.z)>Ce-8&&(i.hx*=.9,i.hz*=.9,l=ve(-i.x,-i.z)),i.tame&&(o*=.55);let h=ie(En(i.h,l)*3,-2.4,2.4);i.h+=h*t,i.x+=he(i.h)*o*t,i.z+=ue(i.h)*o*t,r.x=i.x,r.z=i.z,r.h=i.h,r.effort=.5,r.animate(t,h,1),r.glow=.25+.25*Math.sin(i.t*4),this.state==="play"&&this.fx.decal(2,i.x,i.z,0,6.4,6.4,0,.55,Cn,7)}for(let i of[...this.gone]){i.gt+=t;let r=i.d;if(r.curse=$t(r.curse,0,i.elder?1.6:3,t),i.elder&&i.gt<3.2){let a=i.gt*1.3;i.h+=1.2*t,i.x+=he(i.h)*12*t,i.z+=ue(i.h)*12*t,r.jaw=i.gt>1.2&&i.gt<2.2?1:0,r.glow=$t(r.glow,.6,2,t),r.y=$t(r.y,2,2,t),Math.random()<.4&&this.fx.p(1,r.nx[8]+nt(-3,3),0,r.nz[8]+nt(-3,3),0,4,0,1.6,0,1,1)}else{i.h+=.35*t;let a=16+i.gt*4;i.x+=he(i.h)*a*t,i.z+=ue(i.h)*a*t,r.y+=t*9,r.alpha=ie(3-i.gt*(i.elder?.4:.9))}r.x=i.x,r.z=i.z,r.h=i.h,r.effort=.6,r.animate(t,1,1),r.alpha<=0&&(this.dr.del(r),this.gone.splice(this.gone.indexOf(i),1))}}fly(t,e,n,i,r){let a=t.d,o=e-t.x,l=n-t.z,c=Rt(o,l),h=Math.min(r,c*4.2),u=c>.6?ve(o,l):this.P.h,p=t.h;t.v=$t(t.v||0,h,9,i);let f=this.P.h;t.h+=ie(En(t.h,c>5?u:u*0+f+En(f,u)*ie(c/5))*7,-6,6)*i,t.x+=o/(c||1)*Math.min(c,t.v*i),t.z+=l/(c||1)*Math.min(c,t.v*i),a.x=t.x,a.z=t.z,a.h=t.h,a.effort=$t(a.effort,t.v>28?.7:.25,3,i),a.animate(i,ie((t.h-p)/Math.max(i,.001),-3,3),1)}enemies(t){let e=this.P;for(let n of[...this.foes]){if(n.off)continue;let i=n.d;n.t+=t,n.inv=Math.max(0,n.inv-t),i.alpha=Math.min(1,i.alpha+t*1.6),n.frz=Math.max(0,n.frz-t);let r=n.x,a=n.z;if(n.stun>0?(n.stun-=t,n.tel=0,n.atk=0,i.jaw=$t(i.jaw,.4,6,t),this.move(n,t,3),n.tv=2,n.h+=2*t,Math.random()<t*14&&this.fx.p(3,i.nx[1]+nt(-1.5,1.5)*i.sc,1.5,i.nz[1]+nt(-1.5,1.5)*i.sc,0,1,0,1.3*i.sc,0,.5,1)):n.frz>0?(n.tv=0,Math.random()<t*9&&this.fx.p(1,i.nx[5]+nt(-2,2),0,i.nz[5]+nt(-2,2),0,1,0,1,0,.7,2)):this.state==="play"||this.state==="win"?n.co.next(t):this.state==="lose"&&this.move(n,t,n.sp*.6),n.off)continue;if(n.atk||(i.sweep=$t(i.sweep,0,5,t)),n.tel<=0&&!n.atk&&n.stun<=0&&(i.jaw=$t(i.jaw,0,4,t)),i.glow=$t(i.glow,n.k==="comet"?.8:n.tel||n.atk?1:.12,7,t),i.x=n.x,i.z=n.z,i.h=n.h,i.effort=.35,i.animate(n.frz>0?t*.05:t,n.tv||0,1),n.d.curse>.5&&Math.random()<t*5*i.sc){let c=Math.random()*14|0;this.fx.p(2,i.nx[c]+nt(-.6,.6),.3,i.nz[c]+nt(-.6,.6),nt(-1,1),2,nt(-1,1),.9*i.sc,2.6*i.sc,1.1,3)}let[o,l]=this.core(n);if(n.def.boss?(this.fx.decal(2,o,l,0,15,15,0,.8+.4*Math.sin(this.t*5),n.stun>0?Cn:gs,12),this.fx.decal(3,o,l,0,7.6,7.6,n.hp/n.max,.8,gs)):n.max>1&&this.fx.decal(3,o,l,0,5.4+i.sc*1.6,5.4+i.sc*1.6,n.hp/n.max,.85,n.k==="comet"?Cn:gs),n.seeds)for(let c of n.seeds){c.a+=t*1.1,c.l+=t;let h=o+Math.sin(c.a)*6.8,u=l+Math.cos(c.a)*6.8;this.fx.decal(2,h,u,0,4,4,0,1,[.5,1.6,.5],6),Math.random()<t*20&&this.fx.p(1,h,0,u,0,1,0,2.2,0,.5,1),c.l>4&&(c.l=0,n.hp<n.max&&(n.hp=Math.min(n.max,n.hp+.4)),this.zapHeal(h,u,o,l))}if(n.carry){let c=n.carry;c.x=i.nx[3],c.z=i.nz[3],c.h=n.h,c.d.x=c.x,c.d.z=c.z,c.d.h=c.h,c.d.y=-1.2,c.d.animate(t,0,1),Math.random()<t*2&&this.snd.at("squeak",n,e,.4)}if(n.path){let c=n.path;for(n.pd+=Rt(n.x-r,n.z-a),n.pd-c[c.length-1].d>1&&c.push({x:n.x,z:n.z,d:n.pd});c.length>2&&n.pd-c[0].d>n.PL;)c.shift();n.rib&&(n.rib.m.material.uniforms.k.value=3,n.rib.set([...c,{x:n.x,z:n.z,d:n.pd}],n.pd,n.PL,n.k==="nihil"?1.9:1.25,i.len*.45));for(let h=0;h<c.length-1;h++)if(n.pd-c[h].d>i.len*.5&&js(e.x,e.z,c[h].x,c[h].z,c[h+1].x,c[h+1].z)<1){e.d.spin>.02||e.boosting||e.br>0?(c.splice(0,h+1),n.stun=Math.max(n.stun,1.6),this.fx.spray(1,e.x,e.z,16,18,1.8,.5,3),this.snd.play("snap",1),this.shake=Math.max(this.shake,.5),e.breath=Math.min(1,e.breath+.12),this.ev("snap")):e.inv<=0&&(this.hit(),c.splice(0,h+1));break}if(this.state==="play"){for(let h=0;h<c.length-12&&!(n.pd-c[h].d<26);h++)if(Ja(r,a,n.x,n.z,c[h].x,c[h].z,c[h+1].x,c[h+1].z)||js(n.x,n.z,c[h].x,c[h].z,c[h+1].x,c[h+1].z)<2){let u=c.slice(h).map(f=>({x:f.x,z:f.z}));if(Math.abs(Pl(u))<60)break;let p=this.fx.ring(u,3);this.snd.at("ring",n,e,.9),Ii(u,e.x,e.z)&&(e.d.spin=0,this.hit());for(let f of[...this.wild])Ii(u,f.x,f.z)&&(this.wild.splice(this.wild.indexOf(f),1),this.dr.del(f.d),this.foe("gnash",f.x,f.z));n.path=[{x:n.x,z:n.z,d:n.pd}];break}}this.cutBy(r,a,n)}if(n.atk&&this.state==="play"&&e.inv<=0){let c=.75*i.sc+.9;for(let h of[0,3,6])if(Rt(i.nx[h]-e.x,i.nz[h]-e.z)<c||h<4&&Rt(i.nx[h]-e.d.nx[4],i.nz[h]-e.d.nz[4])<c*.8){this.hit();break}}}for(let n=0;n<this.foes.length;n++)for(let i=n+1;i<this.foes.length;i++){let r=this.foes[n],a=this.foes[i],o=a.x-r.x,l=a.z-r.z,c=Rt(o,l),h=3.2*(r.d.sc+a.d.sc);if(c<h&&c>.01){let u=(h-c)/c*.5*Math.min(1,t*3);r.x-=o*u,r.z-=l*u,a.x+=o*u,a.z+=l*u}}}cutBy(t,e,n){let i=this.path;for(let r=0;r<i.length-6;r++)if(Ja(t,e,n.x,n.z,i[r].x,i[r].z,i[r+1].x,i[r+1].z)){this.path.splice(0,r+1),this.snd.play("hiss",.4),this.fx.spray(2,n.x,n.z,6,6,1.6,.6,2);break}}zapHeal(t,e,n,i){for(let r=0;r<8;r++){let a=r/8;this.fx.p(1,Dt(t,n,a),0,Dt(e,i,a),0,1,0,1.4,0,.6,1)}}missiles(t){let e=this.P,n=this.state==="play";for(let i of this.shots){if(i.l-=t,i.x+=i.vx*t,i.z+=i.vz*t,i.ty===3&&(i.a+=t*3),i.ty===2&&(i.a=i.vx||i.vz?Math.atan2(i.vx,i.vz):i.a+t),i.arm>0){i.arm-=t,this.fx.decal(1,i.x,i.z,0,4,4,1-i.arm,.8,kl);continue}i.ty===1&&Math.random()<t*14&&this.fx.p(1,i.x,0,i.z,nt(-1,1),1,nt(-1,1),.9,0,.4,i.k),n&&(i.cut&&this.cutPath(i.x,i.z,i.r+.7)&&(i.l=0),e.inv<=0&&Rt(i.x-e.x,i.z-e.z)<i.r*.8+.65?(i.l=0,this.hit()):e.inv<=0&&i.ty!==2&&Rt(i.x-e.d.nx[5],i.z-e.d.nz[5])<i.r*.7+.3&&(i.l=0,this.hit()))}this.shots=this.shots.filter(i=>i.l>0&&Rt(i.x,i.z)<Ce+20);for(let i of this.strikes)if(i.t-=t,this.fx.decal(1,i.x,i.z,0,i.r*2,i.r*2,1-i.t/i.T,.8,i.col),i.t<=0){for(let r=0;r<7;r++)this.fx.p(1,i.x+nt(-.5,.5),r*2.6,i.z+nt(-.5,.5),0,0,0,3.4,.4,.28,2);this.fx.p(4,i.x,0,i.z,0,0,0,1,i.r*2.6,.35,2),Math.random()<.5&&this.snd.at("zap",i,e,.35),this.world.bolt(i.x,i.z,.3),n&&Rt(i.x-e.x,i.z-e.z)<i.r&&this.hit()}this.strikes=this.strikes.filter(i=>i.t>0);for(let i of this.pearls){i.t+=t;let r=e.x-i.x,a=e.z-i.z,o=Rt(r,a),l=Math.exp(-3*t);if(i.vx*=l,i.vz*=l,i.t>.5&&o<22||this.state==="win"||i.t>7){let c=18+i.t*14;i.x+=r/o*c*t,i.z+=a/o*c*t}i.x+=i.vx*t,i.z+=i.vz*t,o<2.2&&i.t>.3&&(i.off=1,this.got++,this.add(10),this.snd.play("pearl",.35,1+this.got%7*.06),this.fx.p(1,i.x,0,i.z,0,0,0,2.4,0,.25,1),this.ev("pearl"))}this.pearls=this.pearls.filter(i=>!i.off)}scenery(t){for(let n of this.beacons)n.lit?(n.lit+=t,Math.random()<t*22&&this.fx.p(0,n.x+nt(-.8,.8),n.y+nt(.5),n.z+nt(-.8,.8),nt(-1,1),nt(4,8),nt(-1,1),2.8,.4,.8,1,.4),this.fx.decal(4,n.x,n.z,0,16,16,.7,1,Cn)):this.state!=="lose"&&this.fx.decal(2,n.x,n.z,0,n.r*2.6,n.r*2.6,0,1,Cn,14);let e=this.nest;if(e&&(e.flash=Math.max(0,e.flash-t*2),this.fx.decal(3,e.x,e.z,0,17,17,Math.max(0,e.hp)/e.max,.7,e.flash>0?Di:Cn)),this.guide){let n=this.guide,i=this.P;this.fx.decal(2,n.x,n.z,0,21,21,0,1.1,Cn,16);let r=this.t*2.1;for(let a=0;a<4;a++)this.fx.decal(4,n.x+Math.sin(r-a*.16)*9.8,n.z+Math.cos(r-a*.16)*9.8,0,3.6-a*.6,3.6-a*.6,1-a*.2,1,Cn)}}},Ng=ir.prototype;Ng.f_nest=function*(s){this.hint="nest";let t=this.nest,e=s.T,n=this.trickle(s,()=>e<=0);for(n.next();;){let i=yield;if(e-=i,this.prog={k:"nest",a:Math.max(0,Math.ceil(e)),b:0,hp:t.hp},e<s.T-9&&(this.hint=null),n.next(i).done)break}for(let i of[...this.foes])this.hurt(i,99);for(let i=0;i<3;i++){let r=this.addWild(nt(-2,2),nt(-2,2),.36);this.wild.pop(),this.join(r),this.fx.spray(3,r.x,r.z,10,12,2.4,.9,1)}this.snd.play("squeak",1),yield*this.wait(2),this.win()};var $h="xcry0 xcry1 xcry2 xcry3 vatk0 vatk1 xhurt0 xhurt2 xatk0 xatk1 xatk2 charge0 charge1 hitbig0 hitbig1 hitbig2 swoosh0 swoosh1 swoosh2 swoosh3 xshat0 xshat1 break0 break1 break2 hurt0 pick0 pick1 pick2 round0 round1 block0 swap0 dodge1".split(" "),Fg={roar:[["xcry0,xcry1,xcry2",.6,.9,0,.5],["vatk0,vatk1",.38,.6,.03,.4]],roarBig:[["xcry3,xcry2",.42,1,0,.8],["break1",.45,.45,0,.6],["vatk0",.3,.7,.1,.6]],growl:[["vatk0,vatk1",.46,.6,0,.2]],yelp:[["xhurt0,xhurt2",.82,.55,0,.25]],squeak:[["xatk0,xatk1,xatk2",1.9,.4,0,.2]],free:[["xcry1,xcry3",1.2,.4,0,.5],["pick2",.8,.5,.04,.3]],ring:[["charge1",.92,.6,0,.5],["swoosh1,swoosh2",.42,.9,0,.4]],ring0:[["swoosh0,swoosh3",.5,.8,0,.3]],boom:[["hitbig0,hitbig1,hitbig2",.55,.8,.03,.5]],dash:[["swoosh1,swoosh3",.62,.8,0,.2],["dodge1",.7,.4,0,.1]],spit:[["swoosh0,swoosh2",.55,.7,0,.2]],ice:[["xshat0,xshat1",1.5,.35,0,.4]],rock:[["break0",.55,.8,0,.4],["hitbig1",.5,.6,0,.4]],zap:[["break1",1.7,.5,0,.5],["hitbig2",1.1,.4,0,.4]],hiss:[["swoosh0,swoosh1",.36,.7,0,.2]],hurt:[["hurt0",.62,.8,0,.2],["hitbig0",.8,.6,0,.2]],pearl:[["pick1",1.5,.5,0,.2]],lit:[["round1",1.05,.5,0,.4],["swoosh2",.4,.7,0,.3]],bite:[["block0",.7,.6,0,.2]],snap:[["break2",1.1,.7,0,.3]],call:[["xcry0,xcry2",.95,.3,0,1]],breath:[["swoosh0",.3,1,0,.3],["swoosh1",.26,1,.35,.3],["swoosh2",.28,1,.8,.3],["swoosh3",.25,1,1.2,.3],["swoosh1",.27,.9,1.65,.3],["charge0",.55,.4,0,.4]],flap:[["swoosh0,swoosh1,swoosh2,swoosh3",.4,.16,0,.1]],win:[["round0",.95,.8,0,.5]],lose:[["round1",.6,.7,0,.6]],ui:[["pick0",1.3,.4,0,.1]],back:[["swap0",1.1,.35,0,.1]],buy:[["pick2",1,.6,0,.3]]},ro=class{constructor(){this.b={},this.v={snd:.8,mus:.5},this.last={},this.on=!1}async load(t){let e=0;await Promise.all($h.map(async n=>{try{this.b[n]=await(await fetch("sfx/"+n+".m4a")).arrayBuffer()}catch{}t?.(++e/$h.length)})),fetch("sfx/music0.m4a").then(n=>n.arrayBuffer()).then(n=>{this.mb=n,this.on&&this.music()}).catch(()=>{})}unlock(){if(this.on){this.c.state==="suspended"&&!this.paused&&this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.on=!0;let e=this.c=new t;this.g=e.createGain(),this.g.connect(e.destination),this.s=e.createGain();let n=e.createDynamicsCompressor();n.threshold.value=-14,this.s.connect(n),n.connect(this.g),this.w=e.createConvolver();let i=e.sampleRate*1.9|0,r=e.createBuffer(2,i,e.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o);for(let c=0;c<i;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/i,3.4)*.5}this.w.buffer=r;let a=e.createGain();a.gain.value=.5,this.w.connect(a),a.connect(n),this.m=e.createGain(),this.m.gain.value=0,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=1500,this.lp.connect(this.m),this.m.connect(this.g),this.vol();for(let o in this.b){let l=this.b[o];l instanceof ArrayBuffer&&e.decodeAudioData(l.slice(0),c=>this.b[o]=c,()=>delete this.b[o])}this.mb&&this.music()}music(){this.c.decodeAudioData(this.mb.slice(0),t=>{let e=this.ms=this.c.createBufferSource();e.buffer=t,e.loop=!0,e.playbackRate.value=.86,e.connect(this.lp),e.start(),this.mood(this.md||0)},()=>{})}mood(t){if(this.md=t,!this.on)return;let e=this.c.currentTime;this.lp.frequency.setTargetAtTime(t?9e3:1300,e,.8),this.ms?.playbackRate.setTargetAtTime(t>1?1:t?.92:.84,e,.6)}vol(){if(!this.on)return;let t=this.c.currentTime;this.s.gain.setTargetAtTime(this.v.snd,t,.05),this.m.gain.setTargetAtTime(this.v.mus*.55,t,.1),this.g.gain.setTargetAtTime(this.quiet?0:1,t,.05)}hold(t){this.paused=t,this.on&&(t?this.c.suspend():this.c.resume())}play(t,e=1,n=1){if(!this.on||this.c.state!=="running")return;let i=this.c.currentTime;if(!(i-(this.last[t]||-1)<(t==="pearl"?.04:.07))){this.last[t]=i;for(let[r,a,o,l,c]of Fg[t]||[]){let h=r.split(","),u=this.b[h[Math.random()*h.length|0]];if(!u||u instanceof ArrayBuffer)continue;let p=this.c.createBufferSource(),f=this.c.createGain();if(p.buffer=u,p.playbackRate.value=a*n*nt(.95,1.05),f.gain.value=o*e,p.connect(f),f.connect(this.s),c){let g=this.c.createGain();g.gain.value=c,f.connect(g),g.connect(this.w)}p.start(i+l)}}}at(t,e,n,i=1){let r=Rt(e.x-n.x,e.z-n.z);this.play(t,i*ie(1.15-r/75,.08,1),1/Math.pow(e.def?.sc||e.d?.sc||1,.22))}};var ao=class{constructor(t,e){this.o=e,this.k={},this.m={x:0,y:0,on:!1,l:!1},this.mode="mouse",this.tb={boost:!1,breath:!1},this.br=!1,this.st=null,addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let r=i.code;/^(Arrow|Space)/.test(r)&&i.preventDefault(),!i.repeat&&(this.k[r]=!0,r==="Space"&&(this.br=!0),/^(Arrow|Key[WASD])/.test(r)&&(this.mode="keys"),e.key(r))}),addEventListener("keyup",i=>{this.k[i.code]=!1}),addEventListener("blur",()=>{this.k={},this.m.l=!1,this.tb.boost=!1,this.drop()}),addEventListener("pointermove",i=>{if(i.pointerType==="touch"){if(this.st&&i.pointerId===this.st.id){let r=i.clientX-this.st.x,a=i.clientY-this.st.y,o=Rt(r,a),l=this.st.r;o>l*1.5&&(this.st.x+=r*(1-l*1.5/o),this.st.y+=a*(1-l*1.5/o),r=i.clientX-this.st.x,a=i.clientY-this.st.y),o>l*.16&&(this.st.dx=r/o,this.st.dy=a/o,this.st.l=Math.min(1,o/l)),e.stick(this.st)}return}for(let r in this.k)if(this.k[r]&&/^(Arrow|Key[WASD])/.test(r))return;this.mode="mouse",this.m.x=i.clientX,this.m.y=i.clientY,this.m.on=!0}),t.addEventListener("pointerdown",i=>{e.touch(i.pointerType==="touch"),i.pointerType==="touch"?(this.mode="touch",this.st||(this.st={id:i.pointerId,x:i.clientX,y:i.clientY,dx:0,dy:0,l:0,r:Math.min(64,Math.min(innerWidth,innerHeight)*.13)},e.stick(this.st))):(this.m.x=i.clientX,this.m.y=i.clientY,this.m.on=!0,i.button===0&&(this.m.l=!0,this.mode="mouse"),i.button===2&&(this.br=!0))});let n=i=>{this.st&&i.pointerId===this.st.id&&this.drop(),i.pointerType!=="touch"&&i.button===0&&(this.m.l=!1)};addEventListener("pointerup",n),addEventListener("pointercancel",n),addEventListener("contextmenu",i=>i.preventDefault())}drop(){this.st&&(this.st=null,this.o.stick(null))}read(t,e){let n=this.k,i=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),r=(n.KeyS||n.ArrowDown?1:0)-(n.KeyW||n.ArrowUp?1:0),a=null;if(i||r)a=Math.atan2(i,r);else if(this.mode==="mouse"&&this.m.on){let l=this.m.x-t,c=(this.m.y-e)*1.2;Rt(l,c)>14&&(a=Math.atan2(l,c))}else this.st&&this.st.l>0&&(a=Math.atan2(this.st.dx,this.st.dy*1.05));let o=this.br||this.tb.breath;return this.br=!1,this.tb.breath=!1,{ang:a,boost:!!(n.ShiftLeft||n.ShiftRight||this.tb.boost||this.m.l),breath:o}}};var oo="ouroflame_1",Zh={},zg=()=>{try{return localStorage.getItem(oo)}catch{return Zh[oo]}},Og=s=>{try{localStorage.setItem(oo,s)}catch{Zh[oo]=s}},kg=()=>({open:1,stars:{},pearls:0,up:{trail:0,heat:0,wing:0,heart:0},skin:"alaz",mates:[],mate:"",best:0,wave:0,set:{snd:.8,mus:.5,q:-1,lang:""}}),lo=class{constructor(){let t=kg(),e={};try{e=JSON.parse(zg()||"{}")||{}}catch{}let n=(r,a,o,l)=>Number.isFinite(r)?Math.max(a,Math.min(o,r)):l,i=this.d=t;i.open=n(e.open,1,fn.length+1,1)|0;for(let r=0;r<fn.length;r++)e.stars?.[r]>0&&(i.stars[r]=Math.min(7,e.stars[r]|0));i.pearls=n(e.pearls,0,1e7,0)|0;for(let r in Li)i.up[r]=n(e.up?.[r],0,Li[r],0)|0;i.mates=ms.filter(r=>e.mates?.includes?.(r)),i.mate=i.mates.includes(e.mate)?e.mate:"",i.skin=ri.some(r=>r.id===e.skin)?e.skin:"alaz",i.best=n(e.best,0,1e9,0)|0,i.wave=n(e.wave,0,999,0)|0,i.set.snd=n(e.set?.snd,0,1,.8),i.set.mus=n(e.set?.mus,0,1,.5),i.set.q=n(e.set?.q,-1,2,-1),i.set.lang=["tr","en"].includes(e.set?.lang)?e.set.lang:""}put(){Og(JSON.stringify(this.d))}get stars(){let t=0;for(let e in this.d.stars)t+=[1,2,4].filter(n=>this.d.stars[e]&n).length;return t}};var Kh={tr:{sub:"Ejderhalar Halkas\u0131",fly:"U\xE7",load:"G\xF6k haz\u0131rlan\u0131yor",nogl:"Bu taray\u0131c\u0131 oyunun 3B g\xF6r\xFCnt\xFCs\xFCn\xFC a\xE7am\u0131yor. Taray\u0131c\u0131n\u0131 g\xFCncelle ya da ba\u015Fka bir taray\u0131c\u0131 dene.",how:"Alevinle bir halka \xE7iz, kuyru\u011Funu \u0131s\u0131r. Halkan\u0131n i\xE7indeki her ejderha \xF6zg\xFCr kal\u0131r.",stages:["\u0130lk Halka","K\u0131z\u0131l S\xFCr\xFC","Karak\xF6z","Buz Ya\u011Fmuru","Donmu\u015F Fenerler","Ayaz Ana","Y\u0131ld\u0131r\u0131m Avc\u0131lar\u0131","Alt\u0131n Kuyruk","\u015Eim\u015Fek Han","Yuva N\xF6beti","Yosunlu Kuleler","Koca Yosun","Karanl\u0131k Halkac\u0131lar","Tutulma","Nihil"],realm:["K\xF6z \u015Eafa\u011F\u0131","Buz Nefesi","G\xF6k G\xFCr\xFClt\xFCs\xFC","Ye\u015Fim Derinli\u011Fi","Kara G\xFCne\u015F"],elder:{ember:"Karak\xF6z",frost:"Ayaz Ana",storm:"\u015Eim\u015Fek Han",jade:"Koca Yosun",nihil:"Nihil"},gift:{"":"Yan\u0131nda kimse u\xE7maz.",ember:"Halkan patlar, yak\u0131n\u0131ndakileri de yakar.",frost:"Halkanda kalanlar donar.",storm:"Halkandan d\u0131\u015Far\u0131ya y\u0131ld\u0131r\u0131m s\u0131\xE7rar.",jade:"\xDC\xE7l\xFC halka bir can geri verir.",nihil:"Alevin \xE7ok daha uzun kal\u0131r."},goal:{tut:"Halka \xE7izmeyi \xF6\u011Fren",waves:"Lanetli s\xFCr\xFCleri \xF6zg\xFCr b\u0131rak",beacon:"Fenerleri halkanla yak",boss:"Kadim ejderhay\u0131 lanetinden kurtar",comet:"Alt\u0131n ejderhay\u0131 yakala",nest:"Yumurtalar\u0131 koru",endless:"Dayanabildi\u011Fin kadar u\xE7"},prog:{whelp:"\xD6zg\xFCr kalan",waves:"S\xFCr\xFC",beacon:"Yanan fener",comet:"Yakalama",nest:"\xC7atlamaya kalan",endless:"Dalga"},hint:{loop:["Yavrunun etraf\u0131nda d\xF6n","Alevine de\u011Fince halka kapan\u0131r."],both:["\u0130kisini tek halkaya al","Bir halkada ne kadar \xE7ok ejderha, o kadar \xE7ok nefes."],curse:["Mor \xE7atlakl\u0131 ejderhalar lanetli","Onlar\u0131 da halkaya al, s\xFCr\xFCne kat\u0131ls\u0131nlar."],boost:["H\u0131zlan ve takla at","Takla atarken kimse sana dokunamaz."],breath:["Nefesin doldu, p\xFCsk\xFCrt!","B\xFCt\xFCn s\xFCr\xFCn seninle birlikte alev sa\xE7ar."],beacon:["Fenerlerin etraf\u0131nda d\xF6n","Halkan fenerleri yakar."],comet:["Alt\u0131n ejderha ka\xE7\u0131yor","Yorulunca yava\u015Flar, o an halkan\u0131 kapat."],boss:["Parlayan kalbinin etraf\u0131nda d\xF6n","K\xFC\xE7\xFCk halka daha \xE7ok yakar."],nest:["Yuvaya inenleri halkaya al","Yumurtalar \xE7atlayana kadar dayan."],seeds:["Ye\u015Fil tohumlar onu iyile\u015Ftiriyor","Tohumlar\u0131 da halkan\u0131n i\xE7ine al."]},key:{boost:"Sol t\u0131k / Shift",breath:"Bo\u015Fluk / Sa\u011F t\u0131k"},steerM:"Fareyi izler",pause:"Mola",go:"Devam",retry:"Yeniden",map:"Harita",next:"S\u0131radaki u\xE7u\u015F",won:"G\xF6k \xF6zg\xFCr",lost:"Alevin s\xF6nd\xFC",lostS:"S\xFCr\xFCn seni yeniden kald\u0131r\u0131r.",newbest:"Yeni rekor",st:["U\xE7u\u015Fu tamamla","S\xFCr\xFCn en az {n} olsun","En \xE7ok bir kez yaralan"],freed:"\xD6zg\xFCr kalan",ring:"En iyi halka",flock:"En b\xFCy\xFCk s\xFCr\xFC",pearl:"\u0130nci",score:"Puan",up:{trail:["Uzun Alev","Alevin havada daha uzun kal\u0131r"],heat:["Kor","Geni\u015F halkalar da g\xFC\xE7l\xFC yakar"],wing:["Kanat","Daha h\u0131zl\u0131 u\xE7ar, \xE7abuk toparlars\u0131n"],heart:["Y\xFCrek","Bir can daha"]},nest:"Yuva",skins:"Ejderhan",mates:"Yolda\u015F\u0131n",none:"Yaln\u0131z",skin:{alaz:"Alaz",zumrut:"Z\xFCmr\xFCt",gece:"Gece",inci:"\u0130nci",yesim:"Kara Alt\u0131n",gunes:"G\xFCne\u015F"},need:"{n} y\u0131ld\u0131z",full:"Tamam",endless:"Sonsuz G\xF6k",endlessS:"Rekor: {n}. dalga",locked:"\xD6nce Karak\xF6z'\xFC kurtar",joined:"{n} art\u0131k yolda\u015F\u0131n",snd:"Ses",mus:"M\xFCzik",gfx:"G\xF6r\xFCnt\xFC",q:["H\u0131zl\u0131","Dengeli","G\xFCzel"],auto:"Otomatik",lang:"English",full2:"Tam ekran",x:["","","\u0130kili halka","\xDC\xE7l\xFC halka","D\xF6rtl\xFC halka","Be\u015Fli halka","Koca halka"],stolen:"Yavrun ka\xE7\u0131r\u0131l\u0131yor!",cut:"Alevin kesildi",snap:"Kara halkay\u0131 kestin",dodge:"S\u0131yr\u0131ld\u0131n",lit:"Fener yand\u0131",elderFree:"{n} \xF6zg\xFCr",hot:"Kor halka",quit:"Haritaya d\xF6n"},en:{sub:"Ring of Dragons",fly:"Fly",load:"Waking the sky",nogl:"This browser cannot show the 3D view. Update it or try another browser.",how:"Draw a ring of fire and bite your own tail. Every dragon inside it goes free.",stages:["First Ring","The Red Pack","Cinderjaw","Rain of Ice","Frozen Lanterns","Mother Rime","Lightning Hunters","The Golden Tail","Thunder Khan","Watch over the Nest","Mossy Towers","Old Moss","The Dark Ringers","Eclipse","Nihil"],realm:["Ember Dawn","Breath of Ice","Thunder Veil","Jade Deep","Black Sun"],elder:{ember:"Cinderjaw",frost:"Mother Rime",storm:"Thunder Khan",jade:"Old Moss",nihil:"Nihil"},gift:{"":"Nobody flies beside you.",ember:"Your ring explodes and burns those close to it.",frost:"Whoever stays in your ring freezes.",storm:"Lightning jumps out of your ring.",jade:"A ring of three gives back a heart.",nihil:"Your fire lasts much longer."},goal:{tut:"Learn to close a ring",waves:"Free the cursed packs",beacon:"Light the lanterns with your ring",boss:"Free the elder from the curse",comet:"Catch the golden dragon",nest:"Guard the eggs",endless:"Fly for as long as you can"},prog:{whelp:"Freed",waves:"Pack",beacon:"Lanterns lit",comet:"Caught",nest:"Until they hatch",endless:"Wave"},hint:{loop:["Circle around the whelp","Touch your own fire to close the ring."],both:["Take both in one ring","More dragons in one ring means more breath."],curse:["Dragons with violet cracks are cursed","Ring them too and they join your flock."],boost:["Speed up and roll","Nothing can touch you while you roll."],breath:["Your breath is full. Let it go!","Your whole flock breathes fire with you."],beacon:["Circle around the lanterns","Your ring lights them."],comet:["The golden dragon runs","It slows down when tired. Close your ring then."],boss:["Circle around its glowing heart","A small ring burns hotter."],nest:["Ring the ones that land on the nest","Hold out until the eggs hatch."],seeds:["The green seeds heal it","Take the seeds inside your ring."]},key:{boost:"Left click / Shift",breath:"Space / Right click"},steerM:"Follows the mouse",pause:"Paused",go:"Resume",retry:"Try again",map:"Map",next:"Next flight",won:"The sky is free",lost:"Your fire went out",lostS:"Your flock will lift you up again.",newbest:"New record",st:["Finish the flight","Have a flock of {n}","Get hurt once at most"],freed:"Freed",ring:"Best ring",flock:"Largest flock",pearl:"Pearls",score:"Score",up:{trail:["Long Flame","Your fire stays in the air longer"],heat:["Ember","Wide rings burn hot too"],wing:["Wings","Fly faster, recover sooner"],heart:["Heart","One more heart"]},nest:"Nest",skins:"Your dragon",mates:"Companion",none:"Alone",skin:{alaz:"Blaze",zumrut:"Emerald",gece:"Night",inci:"Pearl",yesim:"Black Gold",gunes:"Sun"},need:"{n} stars",full:"Full",endless:"Endless Sky",endlessS:"Record: wave {n}",locked:"Free Cinderjaw first",joined:"{n} is your companion now",snd:"Sound",mus:"Music",gfx:"Graphics",q:["Fast","Balanced","Beautiful"],auto:"Auto",lang:"T\xFCrk\xE7e",full2:"Full screen",x:["","","Ring of two","Ring of three","Ring of four","Ring of five","Great ring"],stolen:"A whelp is being stolen!",cut:"Your fire was cut",snap:"You cut the dark ring",dodge:"Dodged",lit:"Lantern lit",elderFree:"{n} is free",hot:"White-hot ring",quit:"Back to the map"}},vn="en",Hl=s=>{vn=Kh[s]?s:"en",document.documentElement.lang=vn},dt=(s,t)=>{let e=s.split(".").reduce((n,i)=>n?.[i],Kh[vn]);if(typeof e=="string"&&t)for(let n in t)e=e.replace("{"+n+"}",t[n]);return e??s};var Ot=s=>document.querySelector(s),Jh=s=>{let t=document.createElement("div");return t.innerHTML=s.trim(),t.firstChild},Bg={flame:'<path d="M12 2c1 4 6 6.500 6 12a6 6 0 0 1-12 0c0-2.600 1.300-4 2.400-5.600.5 1.600 1.200 2.300 2 2.700C10.200 8 10.600 5 12 2z"/>',pearl:'<circle cx="12" cy="12" r="8"/><path d="M8 9.500a5 5 0 0 1 4-2.700" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>',whelp:'<path d="M12 5c1.500 0 2.400 1 2.500 2.500C17 5.500 20 5 22 6c-1 1-1.300 2.200-1.200 3.500-1.600-.4-2.700.1-3.300 1.300-1-.5-2-.4-2.700.2L14 15l1.500 5-3.500-2-3.500 2L10 15l-.8-4c-.7-.6-1.700-.7-2.700-.2-.6-1.200-1.700-1.700-3.300-1.300C3.300 8.200 3 7 2 6c2-1 5-.5 7.500 1.500C9.600 6 10.500 5 12 5z"/>',pause:'<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/>',star:'<path d="m12 2.500 2.700 6.200 6.700.6-5.100 4.400 1.600 6.600L12 16.800l-5.900 3.500 1.600-6.600L2.600 9.300l6.700-.6z"/>',lock:'<path d="M7 10V7.500a5 5 0 0 1 10 0V10h1.500v10h-13V10zm2.400 0h5.200V7.500a2.600 2.600 0 0 0-5.200 0z"/>',gear:'<path d="M10.300 2h3.400l.5 2.600 1.900.8 2.200-1.500 2.400 2.400-1.500 2.200.8 1.900 2.600.5v3.400l-2.600.5-.8 1.900 1.500 2.200-2.400 2.400-2.200-1.500-1.900.8-.5 2.600h-3.400l-.5-2.600-1.900-.8-2.200 1.500-2.400-2.400 1.500-2.200-.8-1.900L1.400 14v-3.400l2.600-.5.800-1.900-1.500-2.200 2.400-2.400 2.200 1.500 1.900-.8zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/>',roll:'<path d="M4 12a8 8 0 0 1 13.500-5.800L20 4v7h-7l2.600-2.700A5.200 5.200 0 1 0 17 13h2.800A8 8 0 0 1 4 12z"/>',lantern:'<path d="M9 3h6v2l2.500 4v7L15 20H9l-2.500-4V9L9 5zM12 8c.5 2 2 2.700 2 4.600a2 2 0 0 1-4 0C10 11 11.500 10 12 8z" fill-rule="evenodd"/>',egg:'<path d="M12 3c3.500 0 6 5.500 6 9.800A6 6 0 0 1 12 19a6 6 0 0 1-6-6.200C6 8.500 8.500 3 12 3z"/>',crown:'<path d="M3 8l4.500 3.500L12 4l4.500 7.500L21 8l-2 11H5z"/>',inf:'<path d="M7.500 7.500C4.500 7.500 3 9.700 3 12s1.500 4.500 4.500 4.500c4.500 0 4.500-9 9-9C19.500 7.500 21 9.700 21 12s-1.500 4.500-4.500 4.500c-4.500 0-4.500-9-9-9z" fill="none" stroke="currentColor" stroke-width="2.600"/>',skull:'<path d="M12 3 5 7l1 7 3 2v4h6v-4l3-2 1-7zM9.200 9.500l2 1.200-1 2-2-.8zm5.600 0 1 2.400-2 .8-1-2z" fill-rule="evenodd"/>'},Re=(s,t="")=>`<svg class="ic ${t}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${Bg[s]}</svg>`,jh={whelp:"whelp",waves:"skull",beacon:"lantern",comet:"crown",nest:"egg",endless:"inf"},co=class{constructor(t){this.o=t,this.pop=[],this.mk=[],Ot("#hud").innerHTML=`<div id="tl"><div id="hp"></div><div id="fl">${Re("whelp")}<b>0</b></div></div>
    <div id="tc"><div id="obj"></div><div id="boss" hidden><span></span><i><u></u><b></b></i></div></div>
    <div id="tr"><div id="pl">${Re("pearl")}<b>0</b></div><button id="bp" aria-label="pause">${Re("pause")}</button></div>
    <div id="hint" hidden><b></b><span></span></div>
    <div id="act"><button id="bb" aria-label="boost"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="43" class="g0"/><circle cx="50" cy="50" r="43" class="g1" pathLength="100"/></svg>${Re("roll")}<kbd></kbd></button><button id="bf" aria-label="fire breath"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" class="g0"/><circle cx="50" cy="50" r="42" class="g1" pathLength="100"/><path class="hd" d="M50 1c5 0 9 3 9 7.500 0 3-2 5-3 9.500l-6-4-6 4c-1-4.500-3-6.500-3-9.500C41 4 45 1 50 1z"/></svg>${Re("flame")}<kbd></kbd></button></div>
    <div id="stk" hidden><i></i></div><div id="marks"></div><div id="pops"></div>`;for(let n=0;n<14;n++){let i=Jh('<b class="pop"></b>');Ot("#pops").append(i),this.pop.push(i)}for(let n=0;n<10;n++){let i=Jh('<i class="mk"><svg viewBox="0 0 24 24"><path d="M12 2l7 18-7-4-7 4z" fill="currentColor"/></svg></i>');i.style.display="none",Ot("#marks").append(i),this.mk.push(i)}let e=(n,i)=>{n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),t.unlock(),t.inp.tb[i]=!0,n.classList.add("dn")});for(let r of["pointerup","pointercancel","pointerleave"])n.addEventListener(r,()=>{i==="boost"&&(t.inp.tb[i]=!1),n.classList.remove("dn")})};e(Ot("#bb"),"boost"),e(Ot("#bf"),"breath"),Ot("#bp").onclick=()=>t.pause(),this.c={}}set(t,e,n){this.c[t]!==e&&(this.c[t]=e,n(e))}touch(t){document.body.classList.toggle("touch",t)}stick(t){let e=Ot("#stk");e.hidden=!t,t&&(e.style.transform=`translate(${t.x}px,${t.y}px)`,e.style.setProperty("--r",t.r+"px"),e.firstChild.style.transform=`translate(${t.dx*t.l*t.r}px,${t.dy*t.l*t.r}px)`)}text(){document.title="Ouroflame",Ot("#bb kbd").textContent=dt("key.boost"),Ot("#bf kbd").textContent=dt("key.breath")}hud(t){let e=t.P;if(!e)return;this.set("hp",e.hp*10+e.max,()=>{Ot("#hp").innerHTML=Array.from({length:e.max},(r,a)=>`<i class="${a<e.hp?"":"off"}">${Re("flame")}</i>`).join("")}),this.set("fl",t.flock.length,r=>{let a=Ot("#fl b");a.textContent=r,a.parentNode.classList.remove("bump"),a.offsetWidth,a.parentNode.classList.add("bump")}),this.set("pl",t.got,r=>Ot("#pl b").textContent=r);let n=t.prog,i=t.boss;this.set("obj",i?"":n.k+n.a+"/"+n.b+(n.hp??"")+vn,()=>{Ot("#obj").innerHTML=i||!jh[n.k]?"":`${Re(jh[n.k])}<span>${dt("prog."+n.k)}</span><b>${n.k==="waves"?Math.max(1,n.a):n.a}${n.b?"<small>/"+n.b+"</small>":n.k==="nest"?"<small> sn</small>".replace("sn",vn==="tr"?"sn":"s"):""}</b>`}),this.set("bo",i?.id||0,()=>{Ot("#boss").hidden=!i,i&&(Ot("#boss span").textContent=dt("elder."+i.k))}),i&&this.set("bh",Math.round(i.hp/i.max*200),r=>{let a=`scaleX(${Math.max(0,r/200)})`;Ot("#boss b").style.transform=a,Ot("#boss u").style.transform=a}),this.set("bst",Math.round(e.boost*50),r=>Ot("#bb .g1").style.strokeDasharray=r*2+" 100"),this.set("bstl",e.boost<.22&&!e.boosting,r=>Ot("#bb").classList.toggle("low",r)),this.set("brt",Math.round(e.breath*100),r=>Ot("#bf .g1").style.strokeDasharray=r+" 100"),this.set("brf",e.breath>=1||e.br>0,r=>Ot("#bf").classList.toggle("full",r)),this.set("hint",(t.hint||"")+vn,()=>{let r=Ot("#hint");r.hidden=!t.hint,t.hint&&(r.children[0].textContent=dt("hint."+t.hint+".0"),r.children[1].textContent=dt("hint."+t.hint+".1"))})}marks(t,e,n){let i=0,r=Math.min(e,n)*.07+14;for(let a of t){if(i>=10)break;if(a.x>-8&&a.x<e+8&&a.y>-8&&a.y<n+8)continue;let o=e/2,l=n/2,c=a.x-o,h=a.y-l,u=Math.min((e/2-r)/Math.abs(c||1),(n/2-r-(h<0?n*.07:0))/Math.abs(h||1)),p=this.mk[i++];p.style.display="",p.style.color=a.c,p.style.transform=`translate(${o+c*u}px,${l+h*u}px) rotate(${Math.atan2(c,-h)}rad) scale(${a.s||1})`}for(;i<10;i++)this.mk[i].style.display="none"}say(t,e,n,i=""){let r=this.pop[this.pi=((this.pi||0)+1)%14];r.className="pop",r.textContent=t,r.style.left=ie(e,90,innerWidth-90)+"px",r.style.top=ie(n,90,innerHeight-60)+"px",r.offsetWidth,r.className="pop on "+i}toast(t,e=""){this.say(t,innerWidth/2,innerHeight*.24,"big "+e)}screen(t){for(let e of document.querySelectorAll(".scr"))e.hidden=e.id!==t;Ot("#hud").classList.toggle("on",!t||t==="pause"||t==="card"),document.body.dataset.s=t||""}title(){let t=Ot("#title");t.innerHTML=`<div class="tw"><h1>Ouro<em>flame</em></h1><p>${dt("sub")}</p><button class="go" id="tgo">${dt("fly")}</button></div><p class="how">${dt("how")}</p><div class="tb"><button class="sm" id="tset" aria-label="settings">${Re("gear")}</button><button class="sm tx" id="tl_">${dt("lang")}</button></div>`,Ot("#tgo").onclick=()=>this.o.enter(),Ot("#tset").onclick=()=>this.settings(),Ot("#tl_").onclick=()=>this.o.lang(vn==="tr"?"en":"tr"),this.screen("title")}map(t){let e=this.o.save.d,n=this.o.save;t=this.sel=t??Math.min(e.open-1,14),e.open<=t&&(t=this.sel=e.open-1);let i=15,r=41,a=x=>{let _=(x+.75)/(i+.5)*Bt;return[50+Math.sin(_)*r,50-Math.cos(_)*r]},o="",l="",c=150,h=x=>.5+4.6*Math.pow(Math.sin(Math.min(1,x*1.02)*Math.PI*.62),.9),u=(x,_)=>{let R=[],M=[];for(let A=Math.round(x*c);A<=Math.round(_*c);A++){let C=A/c,v=C*Bt*.985+.03,b=h(C);R.push((50+Math.sin(v)*(r+b)).toFixed(2)+" "+(50-Math.cos(v)*(r+b)).toFixed(2)),M.unshift((50+Math.sin(v)*(r-b*.8)).toFixed(2)+" "+(50-Math.cos(v)*(r-b*.8)).toFixed(2))}return"M"+R.concat(M).join("L")+"Z"},p=Math.min(15,e.open-1),f="";for(let x=4;x<c-6;x+=4){let _=x/c,R=_*Bt*.985+.03,M=h(_),A=1.1+M*.62,C=(v,b)=>(50+Math.sin(R+b)*v).toFixed(2)+" "+(50-Math.cos(R+b)*v).toFixed(2);f+=`<path class="${_<(p+.5)/15.5?"l":""}" d="M${C(r+M*.9,.02)}L${C(r+M+A,-.045)}L${C(r+M*.9,-.03)}Z"/>`}let g=fn.map((x,_)=>{let[R,M]=a(_),A=e.stars[_]||0,C=[1,2,4].filter(b=>A&b).length,v=_<e.open;return`<g class="nd ${v?"op":"no"} ${_===t?"sl":""} ${A?"dn":""} ${x.t==="boss"?"bo":""}" data-i="${_}" transform="translate(${R} ${M})" ${v?'tabindex="0" role="button"':""} aria-label="${dt("stages."+_)}"><circle r="${x.t==="boss"?4.3:3.3}"/>${x.t==="boss"?'<path class="cr" d="M-2.300 1.500-2.600-1.500-1.200-.3 0-2.300 1.200-.3 2.600-1.500 2.300 1.500z"/>':`<text y="1.250">${_+1}</text>`}${C?`<g class="ss" transform="translate(0 ${x.t==="boss"?6:5})">${Array.from({length:C},(b,E)=>`<circle r=".620" cx="${(E-(C-1)/2)*1.7}"/>`).join("")}</g>`:""}</g>`}).join(""),y=fn[t],m=e.stars[t]||0,d=e.open>3;Ot("#map").innerHTML=`<div class="mp"><section class="side a"><h3>${dt("nest")}<span class="pp">${Re("pearl")}${e.pearls}</span></h3>${Object.keys(Li).map(x=>{let _=e.up[x],R=_>=Li[x],M=zl(x,_);return`<button class="up ${R?"f":e.pearls>=M?"can":""}" data-u="${x}" ${R?"disabled":""}><b>${dt("up."+x+".0")}</b><small>${dt("up."+x+".1")}</small><i>${Array.from({length:Li[x]},(A,C)=>`<u class="${C<_?"on":""}"></u>`).join("")}</i><em>${R?dt("full"):Re("pearl")+M}</em></button>`}).join("")}</section>
    <section class="ringw"><svg viewBox="-3 -3 106 106" class="rg"><path class="bd" d="${u(0,1)}"/><g class="sp">${f}</g><path class="bl" d="${u(0,Math.max(.012,(p+.35)/15.5))}"/><g class="hd ${p>=15?"l":""}" transform="translate(50 9) rotate(4)"><path d="M-10-4.600C-6-7.200-1-6.800 2.500-4.500 5-3.900 8-2.800 9.500-1 7-.6 5-.4 3 .2 5 .9 7 1.200 8.300 2.300 5.500 4.300 1 5 -3 4.300-6 4.200-8 4-10 3.400z"/><path class="hn" d="M-3-5.700C-6-9-10-10-14.500-9.300-11-8.300-8-6.800-6.500-4.300zM-5.500 3.900C-8 6-11 6.900-13.800 6.400-11.500 5.600-10 4.200-9.300 2.800z"/><circle class="ey" cx="1.300" cy="-2.300" r=".95"/></g>${g}</svg>
     <div class="mid"><small>${dt("realm."+y.r)}</small><h2>${dt("stages."+t)}</h2><p>${dt("goal."+y.t)}</p><div class="sts">${[1,2,4].map((x,_)=>`<span class="${m&x?"on":""}" title="${dt("st."+_,{n:y.goal})}">${Re("star")}</span>`).join("")}</div><button class="go" id="mgo">${dt("fly")}</button></div></section>
    <section class="side b"><h3>${dt("mates")}</h3><div class="rw">${["",...ms].map(x=>`<button class="mt ${e.mate===x?"on":""} ${x&&!e.mates.includes(x)?"no":""} e_${x}" data-m="${x}" ${x&&!e.mates.includes(x)?"disabled":""} aria-label="${x?dt("elder."+x):dt("none")}">${x?e.mates.includes(x)?Re("crown"):Re("lock"):Re("whelp")}</button>`).join("")}</div><p class="gf"><b>${e.mate?dt("elder."+e.mate):dt("none")}.</b> ${dt("gift."+e.mate)}</p><h3>${dt("skins")}<span class="pp">${Re("star")}${n.stars}</span></h3><div class="rw">${ri.map(x=>`<button class="sk ${e.skin===x.id?"on":""} ${n.stars<x.st?"no":""}" data-k="${x.id}" ${n.stars<x.st?"disabled":""} style="--a:${x.c[0]};--b:${x.c[2]}" aria-label="${dt("skin."+x.id)}">${n.stars<x.st?`<small>${x.st}</small>`:""}</button>`).join("")}</div><p class="gf"><b>${dt("skin."+e.skin)}</b></p>
     <button class="en" id="men" ${d?"":"disabled"}>${Re("inf")}<span><b>${dt("endless")}</b><small>${d?e.wave?dt("endlessS",{n:e.wave}):dt("goal.endless"):dt("locked")}</small></span></button></section></div><button class="sm bk" id="mset" aria-label="settings">${Re("gear")}</button>`;let w=Ot("#map");for(let x of w.querySelectorAll(".nd.op")){let _=()=>{this.o.snd.play("ui",.6);let R=+x.dataset.i;if(R===this.sel&&x.classList.contains("sl"))return this.o.play(R);this.map(R)};x.onclick=_,x.onkeydown=R=>{R.key==="Enter"&&(R.preventDefault(),_())}}for(let x of w.querySelectorAll(".up"))x.onclick=()=>{let _=x.dataset.u,R=zl(_,e.up[_]);if(e.pearls<R)return x.classList.remove("sh"),x.offsetWidth,x.classList.add("sh"),this.o.snd.play("back",.7);e.pearls-=R,e.up[_]++,n.put(),this.o.snd.play("buy",1),this.map(this.sel)};for(let x of w.querySelectorAll(".mt"))x.onclick=()=>{e.mate=x.dataset.m,n.put(),this.o.snd.play("ui",.6),this.map(this.sel)};for(let x of w.querySelectorAll(".sk"))x.onclick=()=>{e.skin=x.dataset.k,n.put(),this.o.snd.play("ui",.6),this.o.skin(),this.map(this.sel)};Ot("#mgo").onclick=()=>this.o.play(this.sel),Ot("#men").onclick=()=>this.o.play(-1),Ot("#mset").onclick=()=>this.settings(),this.screen("map")}card(t,e){let n=Ot("#card");n.innerHTML=t<0?`<small>${dt("goal.endless")}</small><h2>${dt("endless")}</h2>`:`<small>${t+1}. ${dt("realm."+e)}</small><h2>${dt("stages."+t)}</h2><p>${dt("goal."+fn[t].t)}</p>`,this.screen("card")}settings(){let t=this.o,e=t.save.d.set,n=Ot("#setw"),i=r=>`<label><span>${dt(r)}</span><input type="range" min="0" max="1" step="0.05" value="${e[r]}" data-k="${r}"></label>`;n.innerHTML=`<div class="box"><h2>${Re("gear")}</h2>${i("snd")}${i("mus")}<div class="qr"><span>${dt("gfx")}</span>${[-1,0,1,2].map(r=>`<button data-q="${r}" class="${e.q===r?"on":""}">${r<0?dt("auto"):dt("q."+r)}</button>`).join("")}</div><div class="qr"><button id="sfs">${dt("full2")}</button><button id="slg">${dt("lang")}</button></div><button class="go" id="scl">${dt("go")}</button></div>`,n.hidden=!1;for(let r of n.querySelectorAll("input"))r.oninput=()=>{e[r.dataset.k]=+r.value,t.snd.v[r.dataset.k]=+r.value,t.snd.vol(),t.save.put()};for(let r of n.querySelectorAll("[data-q]"))r.onclick=()=>{e.q=+r.dataset.q,t.save.put(),t.quality(),this.settings()};Ot("#sfs").onclick=()=>t.full(),Ot("#slg").onclick=()=>{t.lang(vn==="tr"?"en":"tr"),this.settings()},Ot("#scl").onclick=()=>{n.hidden=!0,t.snd.play("back",.6)}}pause(){Ot("#pause").innerHTML=`<div class="box"><h2>${dt("pause")}</h2><button class="go" id="pgo">${dt("go")}</button><button class="ln" id="pre">${dt("retry")}</button><button class="ln" id="pse">${dt("snd")}, ${dt("gfx").toLocaleLowerCase(vn)}</button><button class="ln" id="pma">${dt("quit")}</button></div>`,Ot("#pgo").onclick=()=>this.o.resume(),Ot("#pre").onclick=()=>this.o.play(this.o.cur()),Ot("#pse").onclick=()=>this.settings(),Ot("#pma").onclick=()=>this.o.toMap(),this.screen("pause")}result(t,e){let n=e.win,i=t.i,r=i===14,a=Ot("#res"),o=(l,c)=>`<div><dt>${dt(l)}</dt><dd>${c}</dd></div>`;a.innerHTML=`<div class="box ${n?"w":"l"}"><h2>${i<0?dt("endless"):n?dt("won"):dt("lost")}</h2>${n&&i>=0?`<ul class="s3">${[1,2,4].map((l,c)=>`<li class="${e.st&l?"on":""}" style="--d:${.25+c*.28}s">${Re("star")}<span>${dt("st."+c,{n:t.S.goal})}</span></li>`).join("")}</ul>`:`<p class="ls">${i<0?`${dt("prog.endless")} ${t.wave||1}${e.rec?`, ${dt("newbest").toLocaleLowerCase(vn)}!`:""}`:dt("lostS")}</p>`}${e.mate?`<p class="nm e_${e.mate}">${Re("crown")}${dt("joined",{n:dt("elder."+e.mate)})}</p>`:""}<dl>${o("freed",t.freed)}${o("ring",t.bestRing||0)}${o("flock",t.best)}${o("pearl","+"+e.pearls)}</dl><button class="go" id="rn">${n&&i>=0&&!r?dt("next"):n&&r?dt("map"):dt("retry")}</button><div class="l2"><button class="ln" id="rm">${dt("map")}</button>${n?`<button class="ln" id="rr">${dt("retry")}</button>`:""}</div></div>`,Ot("#rn").onclick=()=>n&&i>=0?r?this.o.toMap():this.o.play(i+1):this.o.play(i),Ot("#rm").onclick=()=>this.o.toMap(),Ot("#rr")&&(Ot("#rr").onclick=()=>this.o.play(i)),this.screen("res")}};Qt.enabled=!1;var pn=s=>document.querySelector(s),Vg=/[?&]dev\b/.test(location.search),ho=new URLSearchParams(location.search),Ne=new lo,pe=new ro;pe.v.snd=Ne.d.set.snd;pe.v.mus=Ne.d.set.mus;Hl(Ne.d.set.lang||((navigator.language||"en").toLowerCase().startsWith("tr")?"tr":"en"));var Gl=matchMedia("(pointer:coarse)").matches,Wl=pn("#c");async function Hg(){pn("#ld p").textContent=dt("load");let s=P=>pn("#ld i").style.transform=`scaleX(${P})`,t;try{t=new Ya({canvas:Wl,antialias:!1,stencil:!0,powerPreference:"high-performance"})}catch{pn("#ld p").textContent=dt("nogl");return}t.outputColorSpace=zn,t.autoClear=!1;let e=new _i,n=new Be(42,1,.5,1500);s(.1),await 0;let i=new eo(e);s(.3),await new Promise(P=>setTimeout(P));let r=new to(e);s(.55),await new Promise(P=>setTimeout(P));let a=new so(e),o=new io(t),l="title",c=1,h=1,u=Gl?0:2,p=1,f=0,g=0,y=!1,m=!1,d,w,x=()=>{let P=Ne.d.set.q;u=P<0?Gl?0:2:P,p=P<0?1:[.8,1,1.35][P],_()},_=()=>{c=innerWidth,h=innerHeight;let P=Math.min(devicePixelRatio||1,u>1?1.5:u?1.25:1.15)*(Ne.d.set.q<0?p:u?1:.85),U=Math.max(320,Math.round(c*P)),q=Math.max(200,Math.round(h*P));t.setPixelRatio(1),t.setSize(U,q,!1),n.aspect=c/h,n.updateProjectionMatrix(),o.size(U,q,u),i.low(u<1)};addEventListener("resize",()=>_());let R=new H,M=(P,U,q)=>(R.set(P,U,q).project(n),[(R.x*.5+.5)*c,(-R.y*.5+.5)*h,R.z]),A=null,C=!1,v=0,b=(P,U)=>{let q=(J,Mt,Jt,L)=>{let jt=M(Mt,0,Jt);w.say(J,jt[0],jt[1],L)},ct=E.P;P==="ring"&&U.n&&(E.bestRing=Math.max(E.bestRing||0,U.n),U.n>1?q(dt("x."+Math.min(6,U.n)),U.x,U.z,U.n>3?"gold":""):U.heat===3&&E.boss&&!(b.h>E.t-6)&&(b.h=E.t,q(dt("hot"),U.x,U.z,"ice"))),P==="boss"&&(A={f:U,t:2.3}),P==="elder"&&(A={x:E.gone[E.gone.length-1],t:3.2,z:.68},w.toast(dt("elderFree",{n:dt("elder."+U)}),"gold")),P==="stolen"&&w.toast(dt("stolen"),"red"),P==="cut"&&!(b.c>E.t-3)&&(b.c=E.t,q(dt("cut"),ct.x,ct.z,"ice")),P==="snap"&&q(dt("snap"),ct.x,ct.z,"gold"),P==="dodge"&&q(dt("dodge"),ct.x,ct.z),P==="lit"&&w.toast(dt("lit")),P==="heal"&&q("+\u2665",ct.x,ct.z-3,"red"),P==="hurt"&&(document.body.classList.remove("hurt"),Wl.offsetWidth,document.body.classList.add("hurt")),P==="go"&&(w.screen(""),pe.mood(E.S.t==="boss"?2:1)),P==="win"&&pe.play("win",.9),P==="lose"&&pe.play("lose",.8),P==="flash"&&pn("#fl_").animate([{opacity:.9},{opacity:0}],900)},E=new ir({dr:r,fx:a,world:i,scene:e,snd:pe,realms:Ul,ev:b}),D=null,F=()=>{E.reset(),E.trail.m.material.uniforms.k.value=.4,E.trail.m.material.uniforms.near.value=0,i.set(Ul[0],3,{clear:1}),D={t:0,L:[],rb:E.trail,path:[],hd:0};let P=(q,ct,J,Mt,Jt,L,jt)=>{let lt=r.add(new An(q,ct,J));D.L.push({d:lt,r:Mt,s:Jt,y:L,a:jt});let _t=jt;return lt.place(Math.sin(_t)*Mt,Math.cos(_t)*Mt,_t+Math.PI/2*Math.sign(Jt),L),lt};D.me=P("hero",1.35,ri.find(q=>q.id===Ne.d.skin).c,17,1.02,0,0);let U=[["#3f7fd0","#e6f4ff","#86cfff","#b9ecff"],["#2fa37a","#eaf7c4","#6fe0a0","#b6ffd6"],["#6a55c8","#f0e6ff","#f2c94a","#fff08a"],["#ff7f9e","#ffe6ea","#ffb0c4","#ffd6e2"],["#ffb52e","#fff0b8","#ff7f3a","#ffe07a"]];P("serpent",1.5,U[0],33,-.42,-4,1),P("drake",1.3,U[2],37,.5,-3,3.4),P("brute",1.5,U[1],42,-.3,-7,5);for(let q=0;q<5;q++)P("whelp",.55,U[(q+3)%5],24+q%2*3,.8,-1,1.2+q*.34);for(let q=0;q<260;q++)B(1/40)},B=P=>{let U=D;U.t+=P;for(let q of U.L){q.a+=q.s*P;let ct=q.r+Math.sin(U.t*.7+q.r)*.6,J=q.d;if(J.x=Math.sin(q.a)*ct,J.z=Math.cos(q.a)*ct,J.h=q.a+Math.PI/2*Math.sign(q.s),J.y=q.y,J.animate(P,q.s*1.2,1),q.d===U.me){U.hd+=ct*q.s*P;let Mt=U.path[U.path.length-1];for((!Mt||U.hd-Mt.d>1)&&U.path.push({x:J.x,z:J.z,d:U.hd});U.hd-U.path[0].d>104;)U.path.shift();U.rb.set([...U.path,{x:J.x,z:J.z,d:U.hd}],U.hd,112,2,6),J.jaw=.25+.2*Math.sin(U.t*2),J.glow=.5;let Jt=U.path[Math.random()*U.path.length|0];Jt&&Math.random()<P*30&&a.p(1,Jt.x+nt(-1,1),0,Jt.z+nt(-1,1),0,nt(2,5),0,1,0,1,0)}}},W={save:Ne,snd:pe,get inp(){return d},unlock:()=>pe.unlock(),quality:x,skin(){D&&(D.me.col=ri.find(P=>P.id===Ne.d.skin).c.map(ds))},enter(){pe.unlock(),pe.play("roar",.6),Ne.d.open===1&&!Ne.d.stars[0]?W.play(0):(w.map(),l="map")},lang(P){Hl(P),Ne.d.set.lang=P,Ne.put(),w.text(),l==="title"?w.title():l==="map"?w.map(w.sel):y&&w.pause()},play(P){pe.unlock(),pe.play("ui",.6),D=null,y=!1,C=!1,A=null,v=0,l="game";let U=Ne.d;E.bestRing=0,E.start(P,{up:U.up,skin:ri.find(q=>q.id===U.skin).c,partner:U.mate&&!(P>=0&&fn[P].b===U.mate)?U.mate:""}),w.card(P,E.S.r),w.c={},X.x=E.P.x,X.z=E.P.z,pn("#fl_").animate([{opacity:1},{opacity:0}],700)},pause(){l!=="game"||y||!["play","intro"].includes(E.state)||(y=!0,pe.hold(!0),w.pause())},resume(){y=!1,pn("#setw").hidden=!0,pe.hold(!1),w.screen(E.state==="intro"?"card":"")},cur:()=>E.i,toMap(){pe.hold(!1),y=!1,l="map",pe.mood(0),F(),w.map(E.i>=0&&Ne.d.open>E.i+1&&!fn[E.i+1]?E.i:void 0)},full(){let P=document;P.fullscreenElement?P.exitFullscreen():P.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})},touch:P=>{w.touch(P),pe.unlock(),E.state==="intro"&&E.introT>.5&&l==="game"&&(E.introT=9)},stick:P=>w.stick(l==="game"&&!y?P:null),key(P){pe.unlock(),(P==="Escape"||P==="KeyP")&&(pn("#setw").hidden?y?W.resume():W.pause():pn("#setw").hidden=!0),P==="KeyM"&&(pe.quiet=!pe.quiet,pe.vol()),P==="KeyF"&&W.full(),(P==="Space"||P==="Enter")&&l==="game"&&E.state==="intro"&&E.introT>.5&&(E.introT=9),(P==="Space"||P==="Enter")&&l==="game"&&C&&document.activeElement===document.body&&pn("#rn")?.click()}};w=new co(W),d=new ao(Wl,W),w.touch(Gl),w.text(),document.addEventListener("visibilitychange",()=>{document.hidden?l==="game"&&E.state==="play"?W.pause():pe.hold(!0):y||pe.hold(!1)});let G=()=>{C=!0;let P=Ne.d,U=E,q=U.state==="win",ct=U.i,J={win:q,st:0,pearls:U.got+(q?20+(ct>=0?ct*3:0):0)};if(P.pearls+=J.pearls,ct<0)J.rec=(U.wave||0)>P.wave,P.wave=Math.max(P.wave,U.wave||0),P.best=Math.max(P.best,U.score);else if(q){J.st=1|(U.best>=U.S.goal?2:0)|(U.hits<=1?4:0),P.stars[ct]=(P.stars[ct]||0)|J.st,P.open=Math.max(P.open,ct+2);let Mt=U.S.b;Mt&&!P.mates.includes(Mt)&&(P.mates.push(Mt),P.mate=Mt,J.mate=Mt)}Ne.put(),pe.mood(0),w.result(U,J)},X={x:0,z:0,d:56,sx:0,sz:0,yaw:0},z=P=>{v+=P;let U=c/h,q=ie((1.25-U)/.75),ct=Dt(55,86,q);if(D){let I=l==="map"?1:0,S=Math.sin(D.t*.12)*.12,V=Dt(56,96,q)*(U>1&&h<460?.95:1);n.fov=42,n.position.set(Math.sin(S)*V*.5,V*.86,Math.cos(S)*V*.52),n.lookAt(0,0,q?1.5:2.6),n.updateProjectionMatrix();return}let J=E.P;if(!J)return;let Mt=J.x+he(J.h)*J.v*.26,Jt=J.z+ue(J.h)*J.v*.2,L=ct*(E.boss?1.13:1)*(J.boosting?1.05:1);if(A){A.t-=P;let I=A.x||A.f;A.t<0||!I?A=null:(Mt=Dt(Mt,I.x,.6),Jt=Dt(Jt,I.z,.6),L*=A.z||1.02)}E.state==="win"&&(Mt=J.x,Jt=J.z,L=ct*Dt(1,.72,ie(E.endT/2))),J.dead&&(L=ct*.7);let jt=A?3.2:5.2;X.x=$t(X.x,Mt,jt,P),X.z=$t(X.z,Jt,jt,P),X.d=$t(X.d,L,2.6,P);let lt=.98,_t=1;E.state==="intro"&&(_t=Bh(.35,2.6,E.introT));let vt=E.shake*E.shake*1.5,oe=Math.sin(v*47)*vt,bt=Math.sin(v*53+1)*vt,Vt=X.x+oe,Te=X.z+Math.cos(lt)*X.d+bt,xe=Math.sin(lt)*X.d;if(_t<1){let I=J.x-he(J.h-.55)*15,S=J.z-ue(J.h-.55)*15,V=4.5,Z=_t*_t*(3-2*_t);n.position.set(Dt(I,Vt,Z),Dt(V,xe,Z),Dt(S,Te,Z)),n.lookAt(Dt(J.x+he(J.h)*7,X.x+oe,Z),Dt(1.5,0,Z),Dt(J.z+ue(J.h)*7,X.z+bt,Z)),n.fov=Dt(58,42,Z)}else n.position.set(Vt,xe,Te),n.lookAt(X.x+oe,0,X.z+bt),n.fov=42+(J.boosting?2.5:0);n.updateProjectionMatrix()},j=()=>{let P=E.P,U=[...E.wild.map(lt=>[lt,lt.x,lt.z,0]),...E.foes.filter(lt=>!lt.off).map(lt=>[lt,...E.core(lt),1]),...E.beacons.filter(lt=>!lt.lit).map(lt=>[lt,lt.x,lt.z,2])];if(!U.length)return{ang:P.h+.6,boost:!1,breath:!0};let q=U.find(lt=>lt[0]===j.l);if(!q||Rt(q[1]-P.x,q[2]-P.z)>26){let lt=1e9;for(let _t of U){let vt=Rt(_t[1]-P.x,_t[2]-P.z);vt<lt&&(lt=vt,q=_t)}j.l=q[0]}let ct=q[1]+(q[0].h!=null&&q[0].v?he(q[0].h)*q[0].v*.5:0),J=q[2]+(q[0].h!=null&&q[0].v?ue(q[0].h)*q[0].v*.5:0),Mt=Rt(q[1]-P.x,q[2]-P.z),Jt=ve(P.x-ct,P.z-J),L=q[3]===2?9.5:7.4,jt=E.shots.some(lt=>Rt(lt.x-P.x,lt.z-P.z)<5)||E.strikes.some(lt=>lt.t<.3&&Rt(lt.x-P.x,lt.z-P.z)<lt.r+1)||E.foes.some(lt=>lt.atk&&Rt(lt.x-P.x,lt.z-P.z)<11||lt.path&&lt.path.some(_t=>lt.pd-_t.d>8&&Rt(_t.x-P.x-he(P.h)*3,_t.z-P.z-ue(P.h)*3)<3));return{ang:ve(ct+Math.sin(Jt+.75)*L-P.x,J+Math.cos(Jt+.75)*L-P.z),boost:jt||Mt>30,breath:E.foes.length>0}},tt=P=>{if(l==="game"&&!y){let U=E.P,q=M(U.x,0,U.z);E.update(P,ho.has("bot")?j():d.read(q[0],q[1])),!C&&(E.state==="win"&&E.endT>2.3||E.state==="lose"&&E.endT>2.1)&&G()}else D&&B(P)},ot=0,xt={w:"#ffd76a",f:"#c98bff",b:"#ffb347",c:"#fff0a0",B:"#ff5aa0"},Ft=P=>{y||(ot+=P,tt(P),a.update(P*(l==="game"?E.tm:1),l==="game"?[...E.shots,...E.pearls]:[])),Se.uT.value=ot,z(y?0:P),n.updateMatrixWorld();let U=E.P;i.update(y?0:P,n,D?0:X.x,D?0:X.z),Se.uFire.value.set(D?D.me.x:U?.x||0,D?0:1,D?D.me.z:U?.z||0,D?.5:U?.br>0?1.5:.32),r.flush();let q=i.P;if(o.render(e,n,{bloom:u?.6:.5,ab:U?.inv>1.2&&!D?1:0,vig:.72,sat:U?.dead?.45:1.1}),l==="game"&&U){w.hud(E);let ct=[];if(E.state==="play"&&!y){for(let J of E.foes){let[Mt,Jt]=E.core(J),L=M(Mt,0,Jt);ct.push({x:L[0],y:L[1],c:J.def.boss?xt.B:J.k==="comet"?xt.c:xt.f,s:J.def.boss?1.5:1})}for(let J of E.beacons)if(!J.lit){let Mt=M(J.x,0,J.z);ct.push({x:Mt[0],y:Mt[1],c:xt.b,s:1.15})}for(let J of E.wild){let Mt=M(J.x,0,J.z);ct.push({x:Mt[0],y:Mt[1],c:xt.w,s:.85})}if(E.nest){let J=M(0,0,0);ct.push({x:J[0],y:J[1],c:"#fff",s:1.2})}}w.marks(ct,c,h)}},Wt=0,kt=P=>{requestAnimationFrame(kt);let U=Math.min(.05,(P-Wt)/1e3||.016),q=P-Wt;if(Wt=P,Ft(U),Ne.d.set.q<0&&!document.hidden&&q<400&&(f+=q,g++,g>=50)){let ct=f/g;f=g=0,ct>21&&p>.5?(p=Math.max(.5,p*.86),p<.75&&u>0&&u--,_()):ct<17.3&&p<1&&(p=Math.min(1,p*1.05),_())}};x(),await pe.load(P=>s(.6+.35*P));try{await Promise.race([document.fonts.load("40px Rk"),new Promise(P=>setTimeout(P,2500))])}catch{}F(),w.title(),Ft(.016),s(1),pn("#ld").classList.add("out"),setTimeout(()=>pn("#ld").remove(),700),Vg&&(window.G={game:E,ui:w,o:W,save:Ne,snd:pe,cam:n,fx:a,dr:r,world:i,frame:Ft,step:tt,mode:()=>l,run(P,U=1/30){for(let q=0;q<P/U;q++)tt(U),a.update(U*E.tm,[]),z(U),i.update(U,n,0,0);document.querySelectorAll(".pop").forEach(q=>q.className="pop")},ren:t},ho.has("s")&&W.play(+ho.get("s"))),ho.has("still")||requestAnimationFrame(kt)}Hg();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
