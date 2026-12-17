var Hh=0,bl=1,Wh=2;var Ml=1,Xh=2,ei=3,On=0,nn=1,Tt=2,ti=0,Qi=1,hs=2,Sl=3,wl=4,_a=5,Di=100,qh=101,Yh=102,Zh=103,ya=104,jh=200,co=201,Kh=202,Jh=203,na=204,ia=205,$h=206,Qh=207,ef=208,tf=209,nf=210,sf=211,rf=212,of=213,af=214,ba=0,Ma=1,Sa=2,es=3,wa=4,Ta=5,Aa=6,Ea=7,Ca=0,cf=1,lf=2,yi=0,uf=1,hf=2,ff=3,df=4,pf=5,mf=6,gf=7,ll="attached",xf="detached",Tl=300,fs=301,ds=302,Ra=303,Ia=304,lo=306,Yn=1e3,Tn=1001,Ws=1002,Nt=1003,Pa=1004;var ps=1005;var bt=1006,ir=1007;var sn=1008;var kn=1009,Al=1010,El=1011,sr=1012,La=1013,Vi=1014,mn=1015,Vn=1016,Da=1017,Ua=1018,rr=1020,Cl=35902,Rl=35899,Il=1021,Pl=1022,rn=1023,Xs=1026,or=1027,ar=1028,Na=1029,Fa=1030,Oa=1031;var Ba=1033,uo=33776,ho=33777,fo=33778,po=33779,za=35840,ka=35841,Va=35842,Ga=35843,Ha=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,Za=37810,ja=37811,Ka=37812,Ja=37813,$a=37814,Qa=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,cc=36495,lc=36283,uc=36284,hc=36285,fc=36286;var ts=2300,ns=2301,ta=2302,ul=2400,hl=2401,fl=2402,vf=2500;var Ll=0,mo=1,cr=2,_f=3200,yf=3201;var dc=0,bf=1,bi="",vt="srgb",Gt="srgb-linear",Nr="linear",dt="srgb";var $i=7680;var dl=519,Mf=512,Sf=513,wf=514,Dl=515,Tf=516,Af=517,Ef=518,Cf=519,sa=35044,Ft=35048;var Ul="300 es",Nn=2e3,Fr=2001;function Nl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rf(){let s=qs("canvas");return s.style.display="block",s}var rh={},Ys=null;function Or(...s){let e="THREE."+s.shift();Ys?Ys("log",e,...s):console.log(e,...s)}function Fe(...s){let e="THREE."+s.shift();Ys?Ys("warn",e,...s):console.warn(e,...s)}function nt(...s){let e="THREE."+s.shift();Ys?Ys("error",e,...s):console.error(e,...s)}function Zs(...s){let e=s.join(" ");e in rh||(rh[e]=!0,Fe(...s))}function If(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=1234567,Dr=Math.PI/180,is=180/Math.PI;function Fn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function Fl(s,e){return(s%e+e)%e}function Tp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ap(s,e,t){return s!==e?(t-s)/(e-s):0}function Ur(s,e,t){return(1-t)*s+t*e}function Ep(s,e,t,n){return Ur(s,e,1-Math.exp(-t*n))}function Cp(s,e=1){return e-Math.abs(Fl(s,e*2)-e)}function Rp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ip(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Pp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Lp(s,e){return s+Math.random()*(e-s)}function Dp(s){return s*(.5-Math.random())}function Up(s){s!==void 0&&(oh=s);let e=oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Np(s){return s*Dr}function Fp(s){return s*is}function Op(s){return(s&s-1)===0&&s!==0}function Bp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*u,a*l);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Je(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var _t={DEG2RAD:Dr,RAD2DEG:is,generateUUID:Fn,clamp:et,euclideanModulo:Fl,mapLinear:Tp,inverseLerp:Ap,lerp:Ur,damp:Ep,pingpong:Cp,smoothstep:Rp,smootherstep:Ip,randInt:Pp,randFloat:Lp,randFloatSpread:Dp,seededRandom:Up,degToRad:Np,radToDeg:Fp,isPowerOfTwo:Op,ceilPowerOfTwo:Bp,floorPowerOfTwo:zp,setQuaternionFromProperEuler:kp,normalize:Je,denormalize:Qt},ze=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==m){let g=c*d+l*f+u*m+h*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),v=Math.sin(y);p=Math.sin(p*y)/v,a=Math.sin(a*y)/v,c=c*p+d*a,l=l*p+f*a,u=u*p+m*a,h=h*p+x*a}else{c=c*p+d*a,l=l*p+f*a,u=u*p+m*a,h=h*p+x*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new V,ah=new wt,$e=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],y=i[1],v=i[4],S=i[7],A=i[2],w=i[5],E=i[8];return r[0]=o*x+a*y+c*A,r[3]=o*g+a*v+c*w,r[6]=o*p+a*S+c*E,r[1]=l*x+u*y+h*A,r[4]=l*g+u*v+h*w,r[7]=l*p+u*S+h*E,r[2]=d*x+f*y+m*A,r[5]=d*g+f*v+m*w,r[8]=d*p+f*S+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,m=t*h+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(i*l-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new $e,ch=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let s={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Nr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gt]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:ch,fromXYZ:lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:ch,fromXYZ:lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),s}var ot=Vp();function fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Rs,ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=qs("canvas")),Rs.width=e.width,Rs.height=e.height;let i=Rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Nc(i[o].image)):r.push(Nc(i[o]))}else r=Nc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Hp=0,Fc=new V,Ct=class s extends di{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Tn,i=Tn,r=bt,o=sn,a=rn,c=kn,l=s.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Fn(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Tl;Ct.DEFAULT_ANISOTROPY=1;var Xe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,S=(f+1)/2,A=(p+1)/2,w=(u+d)/4,E=(h+x)/4,R=(m+g)/4;return v>S&&v>A?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=E/n):S>A?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=w/i,r=R/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=R/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ct(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new js(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ks=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var it=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Io.subVectors(this.max,Tr),Is.subVectors(e.a,Tr),Ps.subVectors(e.b,Tr),Ls.subVectors(e.c,Tr),Ai.subVectors(Ps,Is),Ei.subVectors(Ls,Ps),Zi.subVectors(Is,Ls);let t=[0,-Ai.z,Ai.y,0,-Ei.z,Ei.y,0,-Zi.z,Zi.y,Ai.z,0,-Ai.x,Ei.z,0,-Ei.x,Zi.z,0,-Zi.x,-Ai.y,Ai.x,0,-Ei.y,Ei.x,0,-Zi.y,Zi.x,0];return!Oc(t,Is,Ps,Ls,Io)||(t=[1,0,0,0,1,0,0,0,1],!Oc(t,Is,Ps,Ls,Io))?!1:(Po.crossVectors(Ai,Ei),t=[Po.x,Po.y,Po.z],Oc(t,Is,Ps,Ls,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new V,new V,new V,new V,new V,new V,new V,new V],Ln=new V,Ro=new it,Is=new V,Ps=new V,Ls=new V,Ai=new V,Ei=new V,Zi=new V,Tr=new V,Io=new V,Po=new V,ji=new V;function Oc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ji.fromArray(s,r);let a=i.x*Math.abs(ji.x)+i.y*Math.abs(ji.y)+i.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),u=n.dot(ji);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Wp=new it,Ar=new V,Bc=new V,ut=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Bc)),this.expandByPoint(Ar.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oi=new V,zc=new V,Lo=new V,Ci=new V,kc=new V,Do=new V,Vc=new V,Bn=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){zc.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=Ci.dot(this.direction),c=-Ci.dot(Lo),l=Ci.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(zc).addScaledVector(Lo,d),f}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),i=oi.dot(oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,i,r){kc.subVectors(t,e),Do.subVectors(n,e),Vc.crossVectors(kc,Do);let o=this.direction.dot(Vc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);let c=a*this.direction.dot(Do.crossVectors(Ci,Do));if(c<0)return null;let l=a*this.direction.dot(kc.cross(Ci));if(l<0||c+l>o)return null;let u=-a*Ci.dot(Vc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,f,m,x,g)}set(e,t,n,i,r,o,a,c,l,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xp,e,qp)}lookAt(e,t,n){let i=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ri.crossVectors(n,vn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ri.crossVectors(n,vn)),Ri.normalize(),Uo.crossVectors(vn,Ri),i[0]=Ri.x,i[4]=Uo.x,i[8]=vn.x,i[1]=Ri.y,i[5]=Uo.y,i[9]=vn.y,i[2]=Ri.z,i[6]=Uo.z,i[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],v=n[7],S=n[11],A=n[15],w=i[0],E=i[4],R=i[8],T=i[12],b=i[1],P=i[5],F=i[9],D=i[13],N=i[2],H=i[6],L=i[10],k=i[14],O=i[3],X=i[7],Z=i[11],q=i[15];return r[0]=o*w+a*b+c*N+l*O,r[4]=o*E+a*P+c*H+l*X,r[8]=o*R+a*F+c*L+l*Z,r[12]=o*T+a*D+c*k+l*q,r[1]=u*w+h*b+d*N+f*O,r[5]=u*E+h*P+d*H+f*X,r[9]=u*R+h*F+d*L+f*Z,r[13]=u*T+h*D+d*k+f*q,r[2]=m*w+x*b+g*N+p*O,r[6]=m*E+x*P+g*H+p*X,r[10]=m*R+x*F+g*L+p*Z,r[14]=m*T+x*D+g*k+p*q,r[3]=y*w+v*b+S*N+A*O,r[7]=y*E+v*P+S*H+A*X,r[11]=y*R+v*F+S*L+A*Z,r[15]=y*T+v*D+S*k+A*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*u-r*c*u)+g*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=h*g*l-x*d*l+x*c*f-a*g*f-h*c*p+a*d*p,v=m*d*l-u*g*l-m*c*f+o*g*f+u*c*p-o*d*p,S=u*x*l-m*h*l+m*a*f-o*x*f-u*a*p+o*h*p,A=m*h*c-u*x*c-m*a*d+o*x*d+u*a*g-o*h*g,w=t*y+n*v+i*S+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=y*E,e[1]=(x*d*r-h*g*r-x*i*f+n*g*f+h*i*p-n*d*p)*E,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*E,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*f-n*c*f)*E,e[4]=v*E,e[5]=(u*g*r-m*d*r+m*i*f-t*g*f-u*i*p+t*d*p)*E,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*E,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*f+t*c*f)*E,e[8]=S*E,e[9]=(m*h*r-u*x*r-m*n*f+t*x*f+u*n*p-t*h*p)*E,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*E,e[12]=A*E,e[13]=(u*x*i-m*h*i+m*n*d-t*x*d-u*n*g+t*h*g)*E,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*E,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,y=c*l,v=c*u,S=c*h,A=n.x,w=n.y,E=n.z;return i[0]=(1-(x+p))*A,i[1]=(f+S)*A,i[2]=(m-v)*A,i[3]=0,i[4]=(f-S)*w,i[5]=(1-(d+p))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(m+v)*E,i[9]=(g-y)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ds.set(i[0],i[1],i[2]).length(),o=Ds.set(i[4],i[5],i[6]).length(),a=Ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Dn.copy(this);let l=1/r,u=1/o,h=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Nn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Nn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Nn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Nn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Fr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ds=new V,Dn=new Le,Xp=new V(0,0,0),qp=new V(1,1,1),Ri=new V,Uo=new V,vn=new V,uh=new Le,hh=new wt,Zt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hh.setFromEuler(this),this.setFromQuaternion(hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yp=0,fh=new V,Us=new wt,ai=new Le,No=new V,Er=new V,Zp=new V,jp=new wt,dh=new V(1,0,0),ph=new V(0,1,0),mh=new V(0,0,1),gh={type:"added"},Kp={type:"removed"},Ns={type:"childadded",child:null},Gc={type:"childremoved",child:null},ht=class s extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new Zt,n=new wt,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new $e}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Er,No,this.up):ai.lookAt(No,Er,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),Us.setFromRotationMatrix(ai),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kp),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,Zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ht.DEFAULT_UP=new V(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new V,ci=new V,Hc=new V,li=new V,Fs=new V,Os=new V,xh=new V,Wc=new V,Xc=new V,qc=new V,Yc=new Xe,Zc=new Xe,jc=new Xe,Li=class s{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Un.subVectors(e,t),i.cross(Un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Un.subVectors(i,t),ci.subVectors(n,t),Hc.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(ci),c=Un.dot(Hc),l=ci.dot(ci),u=ci.dot(Hc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(o,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Yc.setScalar(0),Zc.setScalar(0),jc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(e,t,n,i){return Un.subVectors(n,t),ci.subVectors(e,t),Un.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Un.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Fs.subVectors(i,n),Os.subVectors(r,n),Wc.subVectors(e,n);let c=Fs.dot(Wc),l=Os.dot(Wc);if(c<=0&&l<=0)return t.copy(n);Xc.subVectors(e,i);let u=Fs.dot(Xc),h=Os.dot(Xc);if(u>=0&&h<=u)return t.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Fs,o);qc.subVectors(e,r);let f=Fs.dot(qc),m=Os.dot(qc);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Os,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return xh.subVectors(r,i),a=(h-u)/(h-u+(f-m)),t.copy(i).addScaledVector(xh,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function Kc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Fl(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kc(o,r,e+1/3),this.g=Kc(o,r,e),this.b=Kc(o,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return ot.workingToColorSpace(qt.copy(this),e),Math.round(et(qt.r*255,0,255))*65536+Math.round(et(qt.g*255,0,255))*256+Math.round(et(qt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=vt){ot.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Fo);let n=Ur(Ii.h,Fo.h,t),i=Ur(Ii.s,Fo.s,t),r=Ur(Ii.l,Fo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Re;Re.NAMES=Pf;var Jp=0,en=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Qi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hi=$p();function $p(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function _n(s){Math.abs(s)>65504&&Fe("DataUtils.toHalfFloat(): Value out of range."),s=et(s,-65504,65504),hi.floatView[0]=s;let e=hi.uint32View[0],t=e>>23&511;return hi.baseTable[t]+((e&8388607)>>hi.shiftTable[t])}function Oo(s){let e=s>>10;return hi.uint32View[0]=hi.mantissaTable[hi.offsetTable[e]+(s&1023)]+hi.exponentTable[e],hi.floatView[0]}var Ut=new V,Bo=new ze,Qp=0,He=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sa,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sa&&(e.usage=this.usage),e}};var zr=class extends He{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var kr=class extends He{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Vr=class extends He{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Oo(this.array[e*this.itemSize]);return this.normalized&&(t=Qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize]=_n(t),this}getY(e){let t=Oo(this.array[e*this.itemSize+1]);return this.normalized&&(t=Qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+1]=_n(t),this}getZ(e){let t=Oo(this.array[e*this.itemSize+2]);return this.normalized&&(t=Qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+2]=_n(t),this}getW(e){let t=Oo(this.array[e*this.itemSize+3]);return this.normalized&&(t=Qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.array[e*this.itemSize+3]=_n(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this.array[e+2]=_n(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this.array[e+2]=_n(i),this.array[e+3]=_n(r),this}},Lt=class extends He{constructor(e,t,n){super(new Float32Array(e),t,n)}},em=0,wn=new Le,Jc=new ht,Bs=new V,yn=new it,Cr=new it,zt=new V,at=class s extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nl(e)?kr:zr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new it);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(yn.min,Cr.min),yn.expandByPoint(zt),zt.addVectors(yn.max,Cr.max),yn.expandByPoint(zt)):(yn.expandByPoint(Cr.min),yn.expandByPoint(Cr.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)zt.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),zt.add(Bs)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new V,c[R]=new V;let l=new V,u=new V,h=new V,d=new ze,f=new ze,m=new ze,x=new V,g=new V;function p(R,T,b){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,b),u.sub(l),h.sub(l),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(P),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(P),a[R].add(x),a[T].add(x),a[b].add(x),c[R].add(g),c[T].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,T=y.length;R<T;++R){let b=y[R],P=b.start,F=b.count;for(let D=P,N=P+F;D<N;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new V,S=new V,A=new V,w=new V;function E(R){A.fromBufferAttribute(i,R),w.copy(A);let T=a[R];v.copy(T),v.sub(A.multiplyScalar(A.dot(T))).normalize(),S.crossVectors(w,T);let P=S.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,T=y.length;R<T;++R){let b=y[R],P=b.start,F=b.count;for(let D=P,N=P+F;D<N;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new He(d,u,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new Le,Ki=new Bn,zo=new ut,_h=new V,ko=new V,Vo=new V,Go=new V,$c=new V,Ho=new V,yh=new V,Wo=new V,Ke=class extends ht{constructor(e=new at,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&($c.fromBufferAttribute(h,e),o?Ho.addScaledVector($c,u):Ho.addScaledVector($c.sub(t),u))}t.add(Ho)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(zo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(zo,_h)===null||Ki.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(vh.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,A=v;S<A;S+=3){let w=a.getX(S),E=a.getX(S+1),R=a.getX(S+2);i=Xo(this,p,e,n,l,u,h,w,E,R),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),S=a.getX(g+2);i=Xo(this,o,e,n,l,u,h,y,v,S),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,A=v;S<A;S+=3){let w=S,E=S+1,R=S+2;i=Xo(this,p,e,n,l,u,h,w,E,R),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,S=g+2;i=Xo(this,o,e,n,l,u,h,y,v,S),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function tm(s,e,t,n,i,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===On,a),c===null)return null;Wo.copy(a),Wo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Wo);return l<t.near||l>t.far?null:{distance:l,point:Wo.clone(),object:s}}function Xo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,ko),s.getVertexPosition(c,Vo),s.getVertexPosition(l,Go);let u=tm(s,e,t,n,ko,Vo,Go,yh);if(u){let h=new V;Li.getBarycoord(yh,ko,Vo,Go,h),i&&(u.uv=Li.getInterpolatedAttribute(i,a,c,l,h,new ze)),r&&(u.uv1=Li.getInterpolatedAttribute(r,a,c,l,h,new ze)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};Li.getNormal(ko,Vo,Go,d.normal),u.face=d,u.barycoord=h}return u}var Ui=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2));function m(x,g,p,y,v,S,A,w,E,R,T){let b=S/E,P=A/R,F=S/2,D=A/2,N=w/2,H=E+1,L=R+1,k=0,O=0,X=new V;for(let Z=0;Z<L;Z++){let q=Z*P-D;for(let te=0;te<H;te++){let se=te*b-F;X[x]=se*y,X[g]=q*v,X[p]=N,l.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[p]=w>0?1:-1,u.push(X.x,X.y,X.z),h.push(te/E),h.push(1-Z/R),k+=1}}for(let Z=0;Z<R;Z++)for(let q=0;q<E;q++){let te=d+q+H*Z,se=d+q+H*(Z+1),re=d+(q+1)+H*(Z+1),oe=d+(q+1)+H*Z;c.push(te,se,oe),c.push(se,re,oe),O+=6}a.addGroup(f,O,T),f+=O,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ms(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let n=ms(s[t]);for(let i in n)e[i]=n[i]}return e}function nm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ol(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var lr={clone:ms,merge:jt},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new V,bh=new ze,Mh=new ze,St=class extends Gr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,bh,Mh),t.subVectors(Mh,bh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zs=-90,ks=1,$s=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new St(zs,ks,e,t);i.layers=this.layers,this.add(i);let r=new St(zs,ks,e,t);r.layers=this.layers,this.add(r);let o=new St(zs,ks,e,t);o.layers=this.layers,this.add(o);let a=new St(zs,ks,e,t);a.layers=this.layers,this.add(a);let c=new St(zs,ks,e,t);c.layers=this.layers,this.add(c);let l=new St(zs,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Hr=class extends Ct{constructor(e=[],t=fs,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qs=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Hr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ui(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ti});r.uniforms.tEquirect.value=t;let o=new Ke(i,r),a=t.minFilter;return t.minFilter===sn&&(t.minFilter=bt),new $s(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Vt=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ss=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zt,this.environmentIntensity=1,this.environmentRotation=new Zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sa,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new V,Fi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Je(t,this.array),n=Je(n,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Or("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new He(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Or("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Sh=new V,wh=new Xe,Th=new Xe,om=new V,Ah=new Le,qo=new V,Qc=new ut,Eh=new Le,el=new Bn,Wr=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ll,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new it),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ut),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qc.copy(this.boundingSphere),Qc.applyMatrix4(i),e.ray.intersectsSphere(Qc)!==!1&&(Eh.copy(i).invert(),el.copy(e.ray).applyMatrix4(Eh),!(this.boundingBox!==null&&el.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,el)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;wh.fromBufferAttribute(i.attributes.skinIndex,e),Th.fromBufferAttribute(i.attributes.skinWeight,e),Sh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Th.getComponent(r);if(o!==0){let a=wh.getComponent(r);Ah.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(om.copy(Sh).applyMatrix4(Ah),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},tr=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oi=class extends Ct{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Nt,u=Nt,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ch=new Le,am=new Le,Xr=class s{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:am;Ch.multiplyMatrices(a,t[r]),Ch.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Oi(t,e,e,rn,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Fe("Skeleton: No bone found with UUID:",r),o=new tr),this.bones.push(o),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Bi=class extends He{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new Le,Rh=new Le,Yo=[],Ih=new it,cm=new Le,Rr=new Ke,Ir=new ut,zn=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new it),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Ih.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ut),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Ir.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vs),Rh.multiplyMatrices(n,Vs),Rr.matrixWorld=Rh,Rr.raycast(e,Yo);for(let o=0,a=Yo.length;o<a;o++){let c=Yo[o];c.instanceId=r,c.object=this,t.push(c)}Yo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(i*this.count),i,this.count,ar,mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tl=new V,lm=new V,um=new $e,fn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=tl.subVectors(n,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||um.getNormalMatrix(e),i=this.coplanarPoint(tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new ut,hm=new ze(.5,.5),Zo=new V,zi=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,r=new fn,o=new fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],S=r[14],A=r[15];if(i[0].setComponents(l-o,f-u,p-m,A-y).normalize(),i[1].setComponents(l+o,f+u,p+m,A+y).normalize(),i[2].setComponents(l+a,f+h,p+x,A+v).normalize(),i[3].setComponents(l-a,f-h,p-x,A-v).normalize(),n)i[4].setComponents(c,d,g,S).normalize(),i[5].setComponents(l-c,f-d,p-g,A-S).normalize();else if(i[4].setComponents(l-c,f-d,p-g,A-S).normalize(),t===Nn)i[5].setComponents(l+c,f+d,p+g,A+S).normalize();else if(t===Fr)i[5].setComponents(c,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=hm.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zo.x=i.normal.x>0?e.max.x:e.min.x,Zo.y=i.normal.y>0?e.max.y:e.min.y,Zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zn=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},aa=new V,ca=new V,Ph=new Le,Pr=new Bn,jo=new ut,nl=new V,Lh=new V,rs=class extends ht{constructor(e=new at,t=new Zn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)aa.fromBufferAttribute(t,i-1),ca.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=aa.distanceTo(ca);e.setAttribute("lineDistance",new Lt(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(i),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Ph.copy(i).invert(),Pr.copy(e.ray).applyMatrix4(Ph);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=u.getX(x),y=u.getX(x+1),v=Ko(this,e,Pr,c,p,y,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(f),p=Ko(this,e,Pr,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Ko(this,e,Pr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ko(this,e,Pr,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ko(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(aa.fromBufferAttribute(a,i),ca.fromBufferAttribute(a,r),t.distanceSqToSegment(aa,ca,nl,Lh)>n)return;nl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(nl);if(!(l<e.near||l>e.far))return{distance:l,point:Lh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Dh=new V,Uh=new V,pi=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Dh.fromBufferAttribute(t,i),Uh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Dh.distanceTo(Uh);e.setAttribute("lineDistance",new Lt(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qr=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ki=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nh=new Le,pl=new Bn,Jo=new ut,$o=new V,bn=class extends ht{constructor(e=new at,t=new ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Nh.copy(i).invert(),pl.copy(e.ray).applyMatrix4(Nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);$o.fromBufferAttribute(h,g),Fh($o,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)$o.fromBufferAttribute(h,m),Fh($o,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fh(s,e,t,n,i,r,o){let a=pl.distanceSqToPoint(s);if(a<t){let c=new V;pl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yr=class extends Ct{constructor(e,t,n,i,r=bt,o=bt,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Zr=class extends Ct{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Nt,this.minFilter=Nt,this.generateMipmaps=!1,this.needsUpdate=!0}};var os=class extends Ct{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},jr=class extends Ct{constructor(e,t,n=Vi,i,r,o,a=Nt,c=Nt,l,u=Xs,h=1){if(u!==Xs&&u!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var jn=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2));function y(){let S=new V,A=new V,w=0,E=(t-e)/n;for(let R=0;R<=r;R++){let T=[],b=R/r,P=b*(t-e)+e;for(let F=0;F<=i;F++){let D=F/i,N=D*c+a,H=Math.sin(N),L=Math.cos(N);A.x=P*H,A.y=-b*n+g,A.z=P*L,h.push(A.x,A.y,A.z),S.set(H,E,L).normalize(),d.push(S.x,S.y,S.z),f.push(D,1-b),T.push(m++)}x.push(T)}for(let R=0;R<i;R++)for(let T=0;T<r;T++){let b=x[T][R],P=x[T+1][R],F=x[T+1][R+1],D=x[T][R+1];(e>0||T!==0)&&(u.push(b,P,D),w+=3),(t>0||T!==r-1)&&(u.push(P,F,D),w+=3)}l.addGroup(p,w,0),p+=w}function v(S){let A=m,w=new ze,E=new V,R=0,T=S===!0?e:t,b=S===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let P=m;for(let F=0;F<=i;F++){let N=F/i*c+a,H=Math.cos(N),L=Math.sin(N);E.x=T*L,E.y=g*b,E.z=T*H,h.push(E.x,E.y,E.z),d.push(0,b,0),w.x=H*.5+.5,w.y=L*.5*b+.5,f.push(w.x,w.y),m++}for(let F=0;F<i;F++){let D=A+F,N=P+F;S===!0?u.push(N,N+1,D):u.push(N+1,N,D),R+=3}l.addGroup(p,R,S===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var la=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ze:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,i=[],r=[],o=[],a=new V,c=new Le;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new V)}r[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(et(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Bl(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Qo=new V,il=new Bl,sl=new Bl,rl=new Bl,Jr=class extends la{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Qo.subVectors(i[0],i[1]).add(i[0]),l=Qo);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Qo.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),il.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,x,g),sl.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,x,g),rl.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(il.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),sl.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),rl.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(il.calc(c),sl.calc(c),rl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Mn=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*d-o;for(let v=0;v<l;v++){let S=v*h-r;m.push(S,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,S=y+l*(p+1),A=y+1+l*(p+1),w=y+1+l*p;f.push(v,S,w),f.push(S,A,w)}this.setIndex(f),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},$r=class s extends at{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/i,f=new V,m=new ze;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,v=y,S=y+n+1,A=y+n+2,w=y+1;a.push(v,S,w),a.push(S,A,w)}}this.setIndex(a),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var as=class s extends at{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new V,d=new V,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],v=p/n,S=0;p===0&&o===0?S=.5/t:p===n&&c===Math.PI&&(S=-.5/t);for(let A=0;A<=t;A++){let w=A/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(w+S,1-v),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=u[p][y+1],S=u[p][y],A=u[p+1][y],w=u[p+1][y+1];(p!==0||o>0)&&f.push(v,S,w),(p!==n-1||c<Math.PI)&&f.push(S,A,w)}this.setIndex(f),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(x,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kt=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qr=class extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ua=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ha=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ea(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function fm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function dm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Oh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Lf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var mi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fa=class extends mi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ul,endingEnd:ul}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case hl:r=e,a=2*t-n;break;case fl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hl:o=e,c=2*n-t;break;case fl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,S=f*g-f*x;for(let A=0;A!==a;++A)r[A]=p*o[u+A]+y*o[l+A]+v*o[c+A]+S*o[h+A];return r}},da=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},pa=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ts:t=this.InterpolantFactoryMethodDiscrete;break;case ns:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ts;case this.InterpolantFactoryMethodLinear:return ns;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){nt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&fm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=ns;var gi=class extends pn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=ts;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};eo.prototype.ValueTypeName="color";var Kn=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};Kn.prototype.ValueTypeName="number";var ma=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)wt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jn=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends pn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=ts;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};$n.prototype.ValueTypeName="vector";var to=class{constructor(e="",t=-1,n=[],i=vf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(mm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=dm(c);c=Oh(c,1,u),l=Oh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Kn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(Fe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return nt("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,x){if(f.length!==0){let g=[],p=[];Lf(f,g,p,m),g.length!==0&&x.push(new h(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){let v=d[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new Kn(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n($n,f+".position",d,"pos",i),n(Jn,f+".quaternion",d,"rot",i),n($n,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function pm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Kn;case"vector":case"vector2":case"vector3":case"vector4":return $n;case"color":return eo;case"quaternion":return Jn;case"bool":case"boolean":return gi;case"string":return xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function mm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=pm(s.type);if(s.times===void 0){let t=[],n=[];Lf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var qn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ga=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new ga,Qn=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},ml=class extends Error{constructor(e,t){super(e),this.response=t}},nr=class extends Qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ui[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){y();function y(){h.read().then(({done:v,value:S})=>{if(v)p.close();else{x+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let w=0,E=u.length;w<E;w++){let R=u[w];R.onProgress&&R.onProgress(A)}p.enqueue(S),y()}},v=>{p.error(v)})}}});return new Response(g)}else throw new ml(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{qn.add(`file:${e}`,l);let u=ui[e];delete ui[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=ui[e];if(u===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gs=new WeakMap,xa=class extends Qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Gs.get(o);h===void 0&&(h=[],Gs.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=qs("img");function c(){u(),t&&t(this);let h=Gs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),qn.remove(`image:${e}`);let d=Gs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var cs=class extends Qn{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,o=new xa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ls=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},no=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ol=new Le,Bh=new V,zh=new V,io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bh),zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zh),t.updateMatrixWorld(),ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gl=class extends io{constructor(){super(new St(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},so=class extends ls{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},kh=new Le,Lr=new V,al=new V,xl=class extends io{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),al.copy(n.position),al.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(al),n.updateMatrixWorld(),i.makeTranslation(-Lr.x,-Lr.y,-Lr.z),kh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,n.coordinateSystem,n.reversedDepth)}},ro=class extends ls{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vi=class extends Gr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vl=class extends io{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var cl=new WeakMap,oo=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(cl.has(o)===!0)i&&i(cl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return qn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),cl.set(c,l),qn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});qn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var va=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zl="\\[\\]\\.:\\/",gm=new RegExp("["+zl+"]","g"),kl="[^"+zl+"]",xm="[^"+zl.replace("\\.","")+"]",vm=/((?:WC+[\/:])*)/.source.replace("WC",kl),_m=/(WCOD+)?/.source.replace("WCOD",xm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),Mm=new RegExp("^"+vm+_m+ym+bm+"$"),Sm=["material","materials","bones","map"],_l=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(e){let t=Mm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=_l;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var Vh=new Le,ao=class{constructor(e,t,n=0,i=1/0){this.ray=new Bn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vh),this}intersectObject(e,t=!0,n=[]){return yl(e,this,n,t),n.sort(Gh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)yl(e[i],this,n,t);return n.sort(Gh),n}};function Gh(s,e){return s.distance-e.distance}function yl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)yl(r[o],e,t,!0)}}function Vl(s,e,t,n){let i=wm(n);switch(t){case Il:return s*e;case ar:return s*e/i.components*i.byteLength;case Na:return s*e/i.components*i.byteLength;case Fa:return s*e*2/i.components*i.byteLength;case Oa:return s*e*2/i.components*i.byteLength;case Pl:return s*e*3/i.components*i.byteLength;case rn:return s*e*4/i.components*i.byteLength;case Ba:return s*e*4/i.components*i.byteLength;case uo:case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:case Ga:return Math.max(s,16)*Math.max(e,8)/4;case za:case Va:return Math.max(s,8)*Math.max(e,8)/2;case Ha:case Wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ja:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case cc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case lc:case uc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case hc:case fc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wm(s){switch(s){case kn:case Al:return{byteLength:1,components:1};case sr:case El:case Vn:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case Vi:case La:case mn:return{byteLength:4,components:1};case Cl:case Rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function nd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Am(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];s.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,_0=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,A0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,jg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Qg=`#define TOON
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
}`,ex=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Em,alphahash_pars_fragment:Cm,alphamap_fragment:Rm,alphamap_pars_fragment:Im,alphatest_fragment:Pm,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Um,batching_pars_vertex:Nm,batching_vertex:Fm,begin_vertex:Om,beginnormal_vertex:Bm,bsdfs:zm,iridescence_fragment:km,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:Zm,color_vertex:jm,common:Km,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Qm,displacementmap_vertex:e0,emissivemap_fragment:t0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:o0,envmap_pars_fragment:a0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:_0,envmap_vertex:l0,fog_vertex:u0,fog_pars_vertex:h0,fog_fragment:f0,fog_pars_fragment:d0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:x0,lights_pars_begin:v0,lights_toon_fragment:y0,lights_toon_pars_fragment:b0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:E0,lights_fragment_end:C0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:U0,map_particle_fragment:N0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:B0,morphinstance_vertex:z0,morphcolor_vertex:k0,morphnormal_vertex:V0,morphtarget_pars_vertex:G0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:Q0,opaque_fragment:eg,packing:tg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:og,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:lg,shadowmap_vertex:ug,shadowmask_pars_fragment:hg,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:xg,tonemapping_fragment:vg,tonemapping_pars_fragment:_g,transmission_fragment:yg,transmission_pars_fragment:bg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Ag,background_frag:Eg,backgroundCube_vert:Cg,backgroundCube_frag:Rg,cube_vert:Ig,cube_frag:Pg,depth_vert:Lg,depth_frag:Dg,distanceRGBA_vert:Ug,distanceRGBA_frag:Ng,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:Bg,linedashed_frag:zg,meshbasic_vert:kg,meshbasic_frag:Vg,meshlambert_vert:Gg,meshlambert_frag:Hg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:Zg,meshphong_frag:jg,meshphysical_vert:Kg,meshphysical_frag:Jg,meshtoon_vert:$g,meshtoon_frag:Qg,points_vert:ex,points_frag:tx,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},we={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ni={basic:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:jt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:jt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:jt([we.points,we.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:jt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:jt([we.common,we.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:jt([we.sprite,we.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:jt([we.common,we.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:jt([we.lights,we.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ni.physical={uniforms:jt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var pc={r:0,b:0,g:0},gs=new Zt,ox=new Le;function ax(s,e,t,n,i,r,o){let a=new Re(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function m(v){let S=v.isScene===!0?v.background:null;return S&&S.isTexture&&(S=(v.backgroundBlurriness>0?t:e).get(S)),S}function x(v){let S=!1,A=m(v);A===null?p(a,c):A&&A.isColor&&(p(A,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,S){let A=m(S);A&&(A.isCubeTexture||A.mapping===lo)?(u===void 0&&(u=new Ke(new Ui(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:ms(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),gs.copy(S.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(gs)),u.material.toneMapped=ot.getTransfer(A.colorSpace)!==dt,(h!==A||d!==A.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,f=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ke(new Mn(2,2),new ct({name:"BackgroundMaterial",uniforms:ms(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(A.colorSpace)!==dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,S){v.getRGB(pc,Ol(s)),n.buffers.color.setClear(pc.r,pc.g,pc.b,S,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:y}}function cx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,P,F,D,N){let H=!1,L=h(D,F,P);r!==L&&(r=L,l(r.object)),H=f(b,D,F,N),H&&m(b,D,F,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,S(b,P,F,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,P,F){let D=F.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let H=N[P.id];H===void 0&&(H={},N[P.id]=H);let L=H[D];return L===void 0&&(L=d(c()),H[D]=L),L}function d(b){let P=[],F=[],D=[];for(let N=0;N<t;N++)P[N]=0,F[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,P,F,D){let N=r.attributes,H=P.attributes,L=0,k=F.getAttributes();for(let O in k)if(k[O].location>=0){let Z=N[O],q=H[O];if(q===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),Z===void 0||Z.attribute!==q||q&&Z.data!==q.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function m(b,P,F,D){let N={},H=P.attributes,L=0,k=F.getAttributes();for(let O in k)if(k[O].location>=0){let Z=H[O];Z===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor));let q={};q.attribute=Z,Z&&Z.data&&(q.data=Z.data),N[O]=q,L++}r.attributes=N,r.attributesNum=L,r.index=D}function x(){let b=r.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function g(b){p(b,0)}function p(b,P){let F=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;F[b]=1,D[b]===0&&(s.enableVertexAttribArray(b),D[b]=1),N[b]!==P&&(s.vertexAttribDivisor(b,P),N[b]=P)}function y(){let b=r.newAttributes,P=r.enabledAttributes;for(let F=0,D=P.length;F<D;F++)P[F]!==b[F]&&(s.disableVertexAttribArray(F),P[F]=0)}function v(b,P,F,D,N,H,L){L===!0?s.vertexAttribIPointer(b,P,F,N,H):s.vertexAttribPointer(b,P,F,D,N,H)}function S(b,P,F,D){x();let N=D.attributes,H=F.getAttributes(),L=P.defaultAttributeValues;for(let k in H){let O=H[k];if(O.location>=0){let X=N[k];if(X===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let Z=X.normalized,q=X.itemSize,te=e.get(X);if(te===void 0)continue;let se=te.buffer,re=te.type,oe=te.bytesPerElement,Y=re===s.INT||re===s.UNSIGNED_INT||X.gpuType===La;if(X.isInterleavedBufferAttribute){let K=X.data,le=K.stride,pe=X.offset;if(K.isInstancedInterleavedBuffer){for(let me=0;me<O.locationSize;me++)p(O.location+me,K.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let me=0;me<O.locationSize;me++)g(O.location+me);s.bindBuffer(s.ARRAY_BUFFER,se);for(let me=0;me<O.locationSize;me++)v(O.location+me,q/O.locationSize,re,Z,le*oe,(pe+q/O.locationSize*me)*oe,Y)}else{if(X.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,X.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let K=0;K<O.locationSize;K++)g(O.location+K);s.bindBuffer(s.ARRAY_BUFFER,se);for(let K=0;K<O.locationSize;K++)v(O.location+K,q/O.locationSize,re,Z,q*oe,q/O.locationSize*K*oe,Y)}}else if(L!==void 0){let Z=L[k];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(O.location,Z);break;case 3:s.vertexAttrib3fv(O.location,Z);break;case 4:s.vertexAttrib4fv(O.location,Z);break;default:s.vertexAttrib1fv(O.location,Z)}}}}y()}function A(){R();for(let b in n){let P=n[b];for(let F in P){let D=P[F];for(let N in D)u(D[N].object),delete D[N];delete P[F]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let F in P){let D=P[F];for(let N in D)u(D[N].object),delete D[N];delete P[F]}delete n[b.id]}function E(b){for(let P in n){let F=n[P];if(F[b.id]===void 0)continue;let D=F[b.id];for(let N in D)u(D[N].object),delete D[N];delete F[b.id]}}function R(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function lx(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ux(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==rn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==kn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==mn&&!R)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Fe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:A,maxSamples:w}}function hx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fn,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{let y=r?0:n,v=y*4,S=p.clippingState||null;c.value=S,S=u(m,d,v,f);for(let A=0;A!==v;++A)S[A]=t[A];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,S=f;v!==x;++v,S+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function fx(s){let e=new WeakMap;function t(o,a){return a===Ra?o.mapping=fs:a===Ia&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ra||a===Ia)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qs(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gi=4,Uf=[.125,.215,.35,.446,.526,.582],vs=20,dx=256,go=new vi,Nf=new Re,Gl=null,Hl=0,Wl=0,Xl=!1,px=new V,gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=px}=r;Gl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Gl,Hl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:Vn,format:rn,colorSpace:Gt,depthBuffer:!1},i=Ff(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=mx(r)),this._blurMaterial=xx(r,e,t),this._ggxMaterial=gx(r,e,t)}return i}_compileMaterial(e){let t=new Ke(new at,e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,n,i,r){let c=new St(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Nf),h.toneMapping=yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new Ui,new tn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,p=!0):(g.color.copy(Nf),p=!0);for(let v=0;v<6;v++){let S=v%3;S===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):S===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let A=this._cubeSize;ur(i,S*A,v>2?A:0,A,A),h.setRenderTarget(i),p&&h.render(x,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fs||e.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Of());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ur(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=.05+l*.95,f=h*d,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Gi?n-m+Gi:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,ur(r,g,p,3*x,2*x),i.setRenderTarget(r),i.render(a,go),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,ur(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(a,go)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&nt("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[i];h.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):vs;g>vs&&Fe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);let p=[],y=0;for(let E=0;E<vs;++E){let R=E/x,T=Math.exp(-R*R/2);p.push(T),E===0?y+=T:E<g&&(y+=2*T)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let S=this._sizeLods[i],A=3*S*(i>v-Gi?i-v+Gi:0),w=4*(this._cubeSize-S);ur(t,A,w,3*S,2*S),c.setRenderTarget(t),c.render(h,go)}};function mx(s){let e=[],t=[],n=[],i=s,r=s-Gi+1+Uf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Gi?c=Uf[o-s+Gi-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),v=new Float32Array(g*m*f),S=new Float32Array(p*m*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,R=w>2?0:-1,T=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(T,x*m*w),v.set(d,g*m*w);let b=[w,w,w,w,w,w];S.set(b,p*m*w)}let A=new at;A.setAttribute("position",new He(y,x)),A.setAttribute("uv",new He(v,g)),A.setAttribute("faceIndex",new He(S,p)),n.push(new Ke(A,null)),i>Gi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Ff(s,e,t){let n=new Yt(s,e,t);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function gx(s,e,t){return new ct({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function xx(s,e,t){let n=new Float32Array(vs),i=new V(0,1,0);return new ct({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Of(){return new ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Bf(){return new ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function vx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ra||c===Ia,u=c===fs||c===ds;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new gc(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new gc(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function _x(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Zs("WebGLRenderer: "+n+" extension not supported."),i}}}function yx(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,S=y.length;v<S;v+=3){let A=y[v+0],w=y[v+1],E=y[v+2];d.push(A,w,w,E,E,A)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,S=y.length/3-1;v<S;v+=3){let A=v+0,w=v+1,E=v+2;d.push(A,w,w,E,E,A)}}else return;let g=new(Nl(d)?kr:zr)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function bx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Mx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sx(s,e,t){let n=new WeakMap,i=new Xe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let T=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let S=a.attributes.position.count*v,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*A*4*h),E=new Br(w,S,A,h);E.type=mn,E.needsUpdate=!0;let R=v*4;for(let b=0;b<h;b++){let P=g[b],F=p[b],D=y[b],N=S*A*4*b;for(let H=0;H<P.count;H++){let L=H*R;f===!0&&(i.fromBufferAttribute(P,H),w[N+L+0]=i.x,w[N+L+1]=i.y,w[N+L+2]=i.z,w[N+L+3]=0),m===!0&&(i.fromBufferAttribute(F,H),w[N+L+4]=i.x,w[N+L+5]=i.y,w[N+L+6]=i.z,w[N+L+7]=0),x===!0&&(i.fromBufferAttribute(D,H),w[N+L+8]=i.x,w[N+L+9]=i.y,w[N+L+10]=i.z,w[N+L+11]=D.itemSize===4?i.w:1)}}d={count:h,texture:E,size:new ze(S,A)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function wx(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var id=new Ct,zf=new jr(1,1),sd=new Br,rd=new Ks,od=new Hr,kf=[],Vf=[],Gf=new Float32Array(16),Hf=new Float32Array(9),Wf=new Float32Array(4);function fr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=kf[i];if(r===void 0&&(r=new Float32Array(i),kf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ot(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function _c(s,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Tx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ax(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2fv(this.addr,e),Bt(t,e)}}function Ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;s.uniform3fv(this.addr,e),Bt(t,e)}}function Cx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4fv(this.addr,e),Bt(t,e)}}function Rx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Wf.set(n),s.uniformMatrix2fv(this.addr,!1,Wf),Bt(t,n)}}function Ix(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Hf.set(n),s.uniformMatrix3fv(this.addr,!1,Hf),Bt(t,n)}}function Px(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Gf.set(n),s.uniformMatrix4fv(this.addr,!1,Gf),Bt(t,n)}}function Lx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2iv(this.addr,e),Bt(t,e)}}function Ux(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3iv(this.addr,e),Bt(t,e)}}function Nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4iv(this.addr,e),Bt(t,e)}}function Fx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2uiv(this.addr,e),Bt(t,e)}}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3uiv(this.addr,e),Bt(t,e)}}function zx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4uiv(this.addr,e),Bt(t,e)}}function kx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(zf.compareFunction=Dl,r=zf):r=id,t.setTexture2D(e||r,i)}function Vx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rd,i)}function Gx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||od,i)}function Hx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sd,i)}function Wx(s){switch(s){case 5126:return Tx;case 35664:return Ax;case 35665:return Ex;case 35666:return Cx;case 35674:return Rx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Xx(s,e){s.uniform1fv(this.addr,e)}function qx(s,e){let t=fr(e,this.size,2);s.uniform2fv(this.addr,t)}function Yx(s,e){let t=fr(e,this.size,3);s.uniform3fv(this.addr,t)}function Zx(s,e){let t=fr(e,this.size,4);s.uniform4fv(this.addr,t)}function jx(s,e){let t=fr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Kx(s,e){let t=fr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Jx(s,e){let t=fr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function $x(s,e){s.uniform1iv(this.addr,e)}function Qx(s,e){s.uniform2iv(this.addr,e)}function ev(s,e){s.uniform3iv(this.addr,e)}function tv(s,e){s.uniform4iv(this.addr,e)}function nv(s,e){s.uniform1uiv(this.addr,e)}function iv(s,e){s.uniform2uiv(this.addr,e)}function sv(s,e){s.uniform3uiv(this.addr,e)}function rv(s,e){s.uniform4uiv(this.addr,e)}function ov(s,e,t){let n=this.cache,i=e.length,r=_c(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||id,r[o])}function av(s,e,t){let n=this.cache,i=e.length,r=_c(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||rd,r[o])}function cv(s,e,t){let n=this.cache,i=e.length,r=_c(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||od,r[o])}function lv(s,e,t){let n=this.cache,i=e.length,r=_c(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||sd,r[o])}function uv(s){switch(s){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return jx;case 35675:return Kx;case 35676:return Jx;case 5124:case 35670:return $x;case 35667:case 35671:return Qx;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}var Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}},Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function Xf(s,e){s.seq.push(e),s.map[e.id]=e}function hv(s,e,t){let n=s.name,i=n.length;for(ql.lastIndex=0;;){let r=ql.exec(n),o=ql.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Xf(t,l===void 0?new Yl(a,s,e):new Zl(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new jl(a),Xf(t,h)),t=h}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);hv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function qf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var fv=37297,dv=0;function pv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yf=new $e;function mv(s){ot._getMatrix(Yf,ot.workingColorSpace,s);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case Nr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+pv(s.getShaderSource(e),a)}else return r}function gv(s,e){let t=mv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xv(s,e){let t;switch(e){case uf:t="Linear";break;case hf:t="Reinhard";break;case ff:t="Cineon";break;case df:t="ACESFilmic";break;case mf:t="AgX";break;case gf:t="Neutral";break;case pf:t="Custom";break;default:Fe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new V;function vv(){ot.getLuminanceCoefficients(mc);let s=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function yv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function xo(s){return s!==""}function jf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(s){return s.replace(Mv,wv)}var Sv=new Map;function wv(s,e){let t=tt[e];if(t===void 0){let n=Sv.get(e);if(n!==void 0)t=tt[n],Fe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kl(t)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(s){return s.replace(Tv,Av)}function Av(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $f(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ev(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ml?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Cv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ds:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Rv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ds&&(e="ENVMAP_MODE_REFRACTION"),e}function Iv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ca:e="ENVMAP_BLENDING_MULTIPLY";break;case cf:e="ENVMAP_BLENDING_MIX";break;case lf:e="ENVMAP_BLENDING_ADD";break}return e}function Pv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Lv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ev(t),l=Cv(t),u=Rv(t),h=Iv(t),d=Pv(t),f=_v(t),m=yv(r),x=i.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(g=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?tt.tonemapping_pars_fragment:"",t.toneMapping!==yi?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,gv("linearToOutputTexel",t.outputColorSpace),vv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Kl(o),o=jf(o,t),o=Kf(o,t),a=Kl(a),a=jf(a,t),a=Kf(a,t),o=Jf(o),a=Jf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,S=y+p+a,A=qf(i,i.VERTEX_SHADER,v),w=qf(i,i.FRAGMENT_SHADER,S);i.attachShader(x,A),i.attachShader(x,w),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(P){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",D=i.getShaderInfoLog(A)||"",N=i.getShaderInfoLog(w)||"",H=F.trim(),L=D.trim(),k=N.trim(),O=!0,X=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,w);else{let Z=Zf(i,A,"vertex"),q=Zf(i,w,"fragment");nt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+Z+`
`+q)}else H!==""?Fe("WebGLProgram: Program Info Log:",H):(L===""||k==="")&&(X=!1);X&&(P.diagnostics={runnable:O,programLog:H,vertexShader:{log:L,prefix:g},fragmentShader:{log:k,prefix:p}})}i.deleteShader(A),i.deleteShader(w),R=new hr(i,x),T=bv(i,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,fv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var Dv=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $l(e),t.set(e,n)),n}},$l=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Uv(s,e,t,n,i,r,o){let a=new Js,c=new Jl,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,b,P,F,D){let N=F.fog,H=D.geometry,L=T.isMeshStandardMaterial?F.environment:null,k=(T.isMeshStandardMaterial?t:e).get(T.envMap||L),O=k&&k.mapping===lo?k.image.height:null,X=m[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&Fe("WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,q=Z!==void 0?Z.length:0,te=0;H.morphAttributes.position!==void 0&&(te=1),H.morphAttributes.normal!==void 0&&(te=2),H.morphAttributes.color!==void 0&&(te=3);let se,re,oe,Y;if(X){let pt=ni[X];se=pt.vertexShader,re=pt.fragmentShader}else se=T.vertexShader,re=T.fragmentShader,c.update(T),oe=c.getVertexShaderID(T),Y=c.getFragmentShaderID(T);let K=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),pe=D.isInstancedMesh===!0,me=D.isBatchedMesh===!0,Ie=!!T.map,Ye=!!T.matcap,Ne=!!k,je=!!T.aoMap,G=!!T.lightMap,ae=!!T.bumpMap,ce=!!T.normalMap,Te=!!T.displacementMap,fe=!!T.emissiveMap,C=!!T.metalnessMap,U=!!T.roughnessMap,W=T.anisotropy>0,M=T.clearcoat>0,_=T.dispersion>0,z=T.iridescence>0,ee=T.sheen>0,j=T.transmission>0,J=W&&!!T.anisotropyMap,Me=M&&!!T.clearcoatMap,de=M&&!!T.clearcoatNormalMap,Ae=M&&!!T.clearcoatRoughnessMap,Ee=z&&!!T.iridescenceMap,ue=z&&!!T.iridescenceThicknessMap,ve=ee&&!!T.sheenColorMap,ke=ee&&!!T.sheenRoughnessMap,Oe=!!T.specularMap,Se=!!T.specularColorMap,Be=!!T.specularIntensityMap,B=j&&!!T.transmissionMap,xe=j&&!!T.thicknessMap,_e=!!T.gradientMap,ye=!!T.alphaMap,ge=T.alphaTest>0,he=!!T.alphaHash,De=!!T.extensions,Ze=yi;T.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ze=s.toneMapping);let yt={shaderID:X,shaderType:T.type,shaderName:T.name,vertexShader:se,fragmentShader:re,defines:T.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:me,batchingColor:me&&D._colorsTexture!==null,instancing:pe,instancingColor:pe&&D.instanceColor!==null,instancingMorph:pe&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Gt,alphaToCoverage:!!T.alphaToCoverage,map:Ie,matcap:Ye,envMap:Ne,envMapMode:Ne&&k.mapping,envMapCubeUVHeight:O,aoMap:je,lightMap:G,bumpMap:ae,normalMap:ce,displacementMap:d&&Te,emissiveMap:fe,normalMapObjectSpace:ce&&T.normalMapType===bf,normalMapTangentSpace:ce&&T.normalMapType===dc,metalnessMap:C,roughnessMap:U,anisotropy:W,anisotropyMap:J,clearcoat:M,clearcoatMap:Me,clearcoatNormalMap:de,clearcoatRoughnessMap:Ae,dispersion:_,iridescence:z,iridescenceMap:Ee,iridescenceThicknessMap:ue,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:ke,specularMap:Oe,specularColorMap:Se,specularIntensityMap:Be,transmission:j,transmissionMap:B,thicknessMap:xe,gradientMap:_e,opaque:T.transparent===!1&&T.blending===Qi&&T.alphaToCoverage===!1,alphaMap:ye,alphaTest:ge,alphaHash:he,combine:T.combine,mapUv:Ie&&x(T.map.channel),aoMapUv:je&&x(T.aoMap.channel),lightMapUv:G&&x(T.lightMap.channel),bumpMapUv:ae&&x(T.bumpMap.channel),normalMapUv:ce&&x(T.normalMap.channel),displacementMapUv:Te&&x(T.displacementMap.channel),emissiveMapUv:fe&&x(T.emissiveMap.channel),metalnessMapUv:C&&x(T.metalnessMap.channel),roughnessMapUv:U&&x(T.roughnessMap.channel),anisotropyMapUv:J&&x(T.anisotropyMap.channel),clearcoatMapUv:Me&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:de&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(T.sheenRoughnessMap.channel),specularMapUv:Oe&&x(T.specularMap.channel),specularColorMapUv:Se&&x(T.specularColorMap.channel),specularIntensityMapUv:Be&&x(T.specularIntensityMap.channel),transmissionMapUv:B&&x(T.transmissionMap.channel),thicknessMapUv:xe&&x(T.thicknessMap.channel),alphaMapUv:ye&&x(T.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ce||W),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Ie||ye),fog:!!N,useFog:T.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Ie&&T.map.isVideoTexture===!0&&ot.getTransfer(T.map.colorSpace)===dt,decodeVideoTextureEmissive:fe&&T.emissiveMap.isVideoTexture===!0&&ot.getTransfer(T.emissiveMap.colorSpace)===dt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Tt,flipSided:T.side===nn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:De&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&T.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function p(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)b.push(P),b.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(y(b,T),v(b,T),b.push(s.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function y(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function v(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let b=m[T.type],P;if(b){let F=ni[b];P=lr.clone(F.uniforms)}else P=T.uniforms;return P}function A(T,b){let P;for(let F=0,D=u.length;F<D;F++){let N=u[F];if(N.cacheKey===b){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Lv(s,b,T,r),u.push(P)),P}function w(T){if(--T.usedTimes===0){let b=u.indexOf(T);u[b]=u[u.length-1],u.pop(),T.destroy()}}function E(T){c.remove(T)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:S,acquireProgram:A,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:R}}function Nv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Fv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ed(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Fv),n.length>1&&n.sort(d||Qf),i.length>1&&i.sort(d||Qf)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Ov(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ed,s.set(n,[o])):i>=r.length?(o=new ed,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Bv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Re};break;case"SpotLight":t={position:new V,direction:new V,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function zv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var kv=0;function Vv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Gv(s){let e=new Bv,t=zv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let i=new V,r=new Le,o=new Le;function a(l){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,y=0,v=0,S=0,A=0,w=0,E=0;l.sort(Vv);for(let T=0,b=l.length;T<b;T++){let P=l[T],F=P.color,D=P.intensity,N=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=F.r*D,h+=F.g*D,d+=F.b*D;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],D);E++}else if(P.isDirectionalLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,O=t.get(P);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=L,f++}else if(P.isSpotLight){let L=e.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(F).multiplyScalar(D),L.distance=N,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[x]=L;let k=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,k.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[x]=k.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=H,S++}x++}else if(P.isRectAreaLight){let L=e.get(P);L.color.copy(F).multiplyScalar(D),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=L,g++}else if(P.isPointLight){let L=e.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let k=P.shadow,O=t.get(P);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=L,m++}else if(P.isHemisphereLight){let L=e.get(P);L.skyColor.copy(P.color).multiplyScalar(D),L.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[p]=L,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==S||R.numSpotMaps!==A||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=S,R.numSpotMaps=A,R.numLightProbes=E,n.version=kv++)}function c(l,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),h++}else if(v.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let S=n.rectArea[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function td(s){let e=new Gv(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Hv(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new td(s),e.set(i,[a])):r>=o.length?(a=new td(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`;function qv(s,e,t){let n=new zi,i=new ze,r=new ze,o=new Xe,a=new ua({depthPacking:yf}),c=new ha,l={},u=t.maxTextureSize,h={[On]:nn,[nn]:On,[Tt]:Tt},d=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let p=this.type;this.render=function(w,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let T=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==ei&&this.type===ei,N=p===ei&&this.type!==ei;for(let H=0,L=w.length;H<L;H++){let k=w[H],O=k.shadow;if(O===void 0){Fe("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let X=O.getFrameExtents();if(i.multiply(X),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/X.x),i.x=r.x*X.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/X.y),i.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||D===!0||N===!0){let q=this.type!==ei?{minFilter:Nt,magFilter:Nt}:{};O.map!==null&&O.map.dispose(),O.map=new Yt(i.x,i.y,q),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let Z=O.getViewportCount();for(let q=0;q<Z;q++){let te=O.getViewport(q);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),F.viewport(o),O.updateMatrices(k,q),n=O.getFrustum(),S(E,R,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===ei&&y(O,R),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(T,b,P)};function y(w,E){let R=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yt(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,R,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,R,f,x,null)}function v(w,E,R,T){let b=null,P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=b.uuid,D=E.uuid,N=l[F];N===void 0&&(N={},l[F]=N);let H=N[D];H===void 0&&(H=b.clone(),N[D]=H,E.addEventListener("dispose",A)),b=H}if(b.visible=E.visible,b.wireframe=E.wireframe,T===ei?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=s.properties.get(b);F.light=R}return b}function S(w,E,R,T,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let D=e.update(w),N=w.material;if(Array.isArray(N)){let H=D.groups;for(let L=0,k=H.length;L<k;L++){let O=H[L],X=N[O.materialIndex];if(X&&X.visible){let Z=v(w,X,T,b);w.onBeforeShadow(s,w,E,R,D,Z,O),s.renderBufferDirect(R,null,D,Z,w,O),w.onAfterShadow(s,w,E,R,D,Z,O)}}}else if(N.visible){let H=v(w,N,T,b);w.onBeforeShadow(s,w,E,R,D,H,null),s.renderBufferDirect(R,null,D,H,w,null),w.onAfterShadow(s,w,E,R,D,H,null)}}let F=w.children;for(let D=0,N=F.length;D<N;D++)S(F[D],E,R,T,b)}function A(w){w.target.removeEventListener("dispose",A);for(let R in l){let T=l[R],b=w.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var Yv={[ba]:Ma,[Sa]:Aa,[wa]:Ea,[es]:Ta,[Ma]:ba,[Aa]:Sa,[Ea]:wa,[Ta]:es};function Zv(s,e){function t(){let B=!1,xe=new Xe,_e=null,ye=new Xe(0,0,0,0);return{setMask:function(ge){_e!==ge&&!B&&(s.colorMask(ge,ge,ge,ge),_e=ge)},setLocked:function(ge){B=ge},setClear:function(ge,he,De,Ze,yt){yt===!0&&(ge*=Ze,he*=Ze,De*=Ze),xe.set(ge,he,De,Ze),ye.equals(xe)===!1&&(s.clearColor(ge,he,De,Ze),ye.copy(xe))},reset:function(){B=!1,_e=null,ye.set(-1,0,0,0)}}}function n(){let B=!1,xe=!1,_e=null,ye=null,ge=null;return{setReversed:function(he){if(xe!==he){let De=e.get("EXT_clip_control");he?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),xe=he;let Ze=ge;ge=null,this.setClear(Ze)}},getReversed:function(){return xe},setTest:function(he){he?K(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(he){_e!==he&&!B&&(s.depthMask(he),_e=he)},setFunc:function(he){if(xe&&(he=Yv[he]),ye!==he){switch(he){case ba:s.depthFunc(s.NEVER);break;case Ma:s.depthFunc(s.ALWAYS);break;case Sa:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case wa:s.depthFunc(s.EQUAL);break;case Ta:s.depthFunc(s.GEQUAL);break;case Aa:s.depthFunc(s.GREATER);break;case Ea:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=he}},setLocked:function(he){B=he},setClear:function(he){ge!==he&&(xe&&(he=1-he),s.clearDepth(he),ge=he)},reset:function(){B=!1,_e=null,ye=null,ge=null,xe=!1}}}function i(){let B=!1,xe=null,_e=null,ye=null,ge=null,he=null,De=null,Ze=null,yt=null;return{setTest:function(pt){B||(pt?K(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(pt){xe!==pt&&!B&&(s.stencilMask(pt),xe=pt)},setFunc:function(pt,Xn,Pn){(_e!==pt||ye!==Xn||ge!==Pn)&&(s.stencilFunc(pt,Xn,Pn),_e=pt,ye=Xn,ge=Pn)},setOp:function(pt,Xn,Pn){(he!==pt||De!==Xn||Ze!==Pn)&&(s.stencilOp(pt,Xn,Pn),he=pt,De=Xn,Ze=Pn)},setLocked:function(pt){B=pt},setClear:function(pt){yt!==pt&&(s.clearStencil(pt),yt=pt)},reset:function(){B=!1,xe=null,_e=null,ye=null,ge=null,he=null,De=null,Ze=null,yt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,S=null,A=null,w=null,E=new Re(0,0,0),R=0,T=!1,b=null,P=null,F=null,D=null,N=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,k=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=k>=2);let X=null,Z={},q=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),se=new Xe().fromArray(q),re=new Xe().fromArray(te);function oe(B,xe,_e,ye){let ge=new Uint8Array(4),he=s.createTexture();s.bindTexture(B,he),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<_e;De++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(xe,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(xe+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return he}let Y={};Y[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(es),ae(!1),ce(bl),K(s.CULL_FACE),je(ti);function K(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function le(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function pe(B,xe){return h[B]!==xe?(s.bindFramebuffer(B,xe),h[B]=xe,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=xe),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=xe),!0):!1}function me(B,xe){let _e=f,ye=!1;if(B){_e=d.get(xe),_e===void 0&&(_e=[],d.set(xe,_e));let ge=B.textures;if(_e.length!==ge.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let he=0,De=ge.length;he<De;he++)_e[he]=s.COLOR_ATTACHMENT0+he;_e.length=ge.length,ye=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,ye=!0);ye&&s.drawBuffers(_e)}function Ie(B){return m!==B?(s.useProgram(B),m=B,!0):!1}let Ye={[Di]:s.FUNC_ADD,[qh]:s.FUNC_SUBTRACT,[Yh]:s.FUNC_REVERSE_SUBTRACT};Ye[Zh]=s.MIN,Ye[ya]=s.MAX;let Ne={[jh]:s.ZERO,[co]:s.ONE,[Kh]:s.SRC_COLOR,[na]:s.SRC_ALPHA,[nf]:s.SRC_ALPHA_SATURATE,[ef]:s.DST_COLOR,[$h]:s.DST_ALPHA,[Jh]:s.ONE_MINUS_SRC_COLOR,[ia]:s.ONE_MINUS_SRC_ALPHA,[tf]:s.ONE_MINUS_DST_COLOR,[Qh]:s.ONE_MINUS_DST_ALPHA,[sf]:s.CONSTANT_COLOR,[rf]:s.ONE_MINUS_CONSTANT_COLOR,[of]:s.CONSTANT_ALPHA,[af]:s.ONE_MINUS_CONSTANT_ALPHA};function je(B,xe,_e,ye,ge,he,De,Ze,yt,pt){if(B===ti){x===!0&&(le(s.BLEND),x=!1);return}if(x===!1&&(K(s.BLEND),x=!0),B!==_a){if(B!==g||pt!==T){if((p!==Di||S!==Di)&&(s.blendEquation(s.FUNC_ADD),p=Di,S=Di),pt)switch(B){case Qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hs:s.blendFunc(s.ONE,s.ONE);break;case Sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:nt("WebGLState: Invalid blending: ",B);break}else switch(B){case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sl:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",B);break}y=null,v=null,A=null,w=null,E.set(0,0,0),R=0,g=B,T=pt}return}ge=ge||xe,he=he||_e,De=De||ye,(xe!==p||ge!==S)&&(s.blendEquationSeparate(Ye[xe],Ye[ge]),p=xe,S=ge),(_e!==y||ye!==v||he!==A||De!==w)&&(s.blendFuncSeparate(Ne[_e],Ne[ye],Ne[he],Ne[De]),y=_e,v=ye,A=he,w=De),(Ze.equals(E)===!1||yt!==R)&&(s.blendColor(Ze.r,Ze.g,Ze.b,yt),E.copy(Ze),R=yt),g=B,T=!1}function G(B,xe){B.side===Tt?le(s.CULL_FACE):K(s.CULL_FACE);let _e=B.side===nn;xe&&(_e=!_e),ae(_e),B.blending===Qi&&B.transparent===!1?je(ti):je(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let ye=B.stencilWrite;a.setTest(ye),ye&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),fe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function ce(B){B!==Hh?(K(s.CULL_FACE),B!==P&&(B===bl?s.cullFace(s.BACK):B===Wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),P=B}function Te(B){B!==F&&(L&&s.lineWidth(B),F=B)}function fe(B,xe,_e){B?(K(s.POLYGON_OFFSET_FILL),(D!==xe||N!==_e)&&(s.polygonOffset(xe,_e),D=xe,N=_e)):le(s.POLYGON_OFFSET_FILL)}function C(B){B?K(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function U(B){B===void 0&&(B=s.TEXTURE0+H-1),X!==B&&(s.activeTexture(B),X=B)}function W(B,xe,_e){_e===void 0&&(X===null?_e=s.TEXTURE0+H-1:_e=X);let ye=Z[_e];ye===void 0&&(ye={type:void 0,texture:void 0},Z[_e]=ye),(ye.type!==B||ye.texture!==xe)&&(X!==_e&&(s.activeTexture(_e),X=_e),s.bindTexture(B,xe||Y[B]),ye.type=B,ye.texture=xe)}function M(){let B=Z[X];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ee(){try{s.texSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function j(){try{s.texSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Me(){try{s.compressedTexSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function de(){try{s.texStorage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Ae(){try{s.texStorage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Ee(){try{s.texImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function ue(){try{s.texImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ve(B){se.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),se.copy(B))}function ke(B){re.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),re.copy(B))}function Oe(B,xe){let _e=l.get(xe);_e===void 0&&(_e=new WeakMap,l.set(xe,_e));let ye=_e.get(B);ye===void 0&&(ye=s.getUniformBlockIndex(xe,B.name),_e.set(B,ye))}function Se(B,xe){let ye=l.get(xe).get(B);c.get(xe)!==ye&&(s.uniformBlockBinding(xe,ye,B.__bindingPointIndex),c.set(xe,ye))}function Be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},X=null,Z={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,y=null,v=null,S=null,A=null,w=null,E=new Re(0,0,0),R=0,T=!1,b=null,P=null,F=null,D=null,N=null,se.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:le,bindFramebuffer:pe,drawBuffers:me,useProgram:Ie,setBlending:je,setMaterial:G,setFlipSided:ae,setCullFace:ce,setLineWidth:Te,setPolygonOffset:fe,setScissorTest:C,activeTexture:U,bindTexture:W,unbindTexture:M,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:Ee,texImage3D:ue,updateUBOMapping:Oe,uniformBlockBinding:Se,texStorage2D:de,texStorage3D:Ae,texSubImage2D:ee,texSubImage3D:j,compressedTexSubImage2D:J,compressedTexSubImage3D:Me,scissor:ve,viewport:ke,reset:Be}}function jv(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,_){return f?new OffscreenCanvas(M,_):qs("canvas")}function x(M,_,z){let ee=1,j=W(M);if((j.width>z||j.height>z)&&(ee=z/Math.max(j.width,j.height)),ee<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let J=Math.floor(ee*j.width),Me=Math.floor(ee*j.height);h===void 0&&(h=m(J,Me));let de=_?m(J,Me):h;return de.width=J,de.height=Me,de.getContext("2d").drawImage(M,0,0,J,Me),Fe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+J+"x"+Me+")."),de}else return"data"in M&&Fe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),M;return M}function g(M){return M.generateMipmaps}function p(M){s.generateMipmap(M)}function y(M){return M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?s.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(M,_,z,ee,j=!1){if(M!==null){if(s[M]!==void 0)return s[M];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let J=_;if(_===s.RED&&(z===s.FLOAT&&(J=s.R32F),z===s.HALF_FLOAT&&(J=s.R16F),z===s.UNSIGNED_BYTE&&(J=s.R8)),_===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.R8UI),z===s.UNSIGNED_SHORT&&(J=s.R16UI),z===s.UNSIGNED_INT&&(J=s.R32UI),z===s.BYTE&&(J=s.R8I),z===s.SHORT&&(J=s.R16I),z===s.INT&&(J=s.R32I)),_===s.RG&&(z===s.FLOAT&&(J=s.RG32F),z===s.HALF_FLOAT&&(J=s.RG16F),z===s.UNSIGNED_BYTE&&(J=s.RG8)),_===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RG8UI),z===s.UNSIGNED_SHORT&&(J=s.RG16UI),z===s.UNSIGNED_INT&&(J=s.RG32UI),z===s.BYTE&&(J=s.RG8I),z===s.SHORT&&(J=s.RG16I),z===s.INT&&(J=s.RG32I)),_===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RGB8UI),z===s.UNSIGNED_SHORT&&(J=s.RGB16UI),z===s.UNSIGNED_INT&&(J=s.RGB32UI),z===s.BYTE&&(J=s.RGB8I),z===s.SHORT&&(J=s.RGB16I),z===s.INT&&(J=s.RGB32I)),_===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),z===s.UNSIGNED_INT&&(J=s.RGBA32UI),z===s.BYTE&&(J=s.RGBA8I),z===s.SHORT&&(J=s.RGBA16I),z===s.INT&&(J=s.RGBA32I)),_===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),_===s.RGBA){let Me=j?Nr:ot.getTransfer(ee);z===s.FLOAT&&(J=s.RGBA32F),z===s.HALF_FLOAT&&(J=s.RGBA16F),z===s.UNSIGNED_BYTE&&(J=Me===dt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function S(M,_){let z;return M?_===null||_===Vi||_===rr?z=s.DEPTH24_STENCIL8:_===mn?z=s.DEPTH32F_STENCIL8:_===sr&&(z=s.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Vi||_===rr?z=s.DEPTH_COMPONENT24:_===mn?z=s.DEPTH_COMPONENT32F:_===sr&&(z=s.DEPTH_COMPONENT16),z}function A(M,_){return g(M)===!0||M.isFramebufferTexture&&M.minFilter!==Nt&&M.minFilter!==bt?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function w(M){let _=M.target;_.removeEventListener("dispose",w),R(_),_.isVideoTexture&&u.delete(_)}function E(M){let _=M.target;_.removeEventListener("dispose",E),b(_)}function R(M){let _=n.get(M);if(_.__webglInit===void 0)return;let z=M.source,ee=d.get(z);if(ee){let j=ee[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&T(M),Object.keys(ee).length===0&&d.delete(z)}n.remove(M)}function T(M){let _=n.get(M);s.deleteTexture(_.__webglTexture);let z=M.source,ee=d.get(z);delete ee[_.__cacheKey],o.memory.textures--}function b(M){let _=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(_.__webglFramebuffer[ee]))for(let j=0;j<_.__webglFramebuffer[ee].length;j++)s.deleteFramebuffer(_.__webglFramebuffer[ee][j]);else s.deleteFramebuffer(_.__webglFramebuffer[ee]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[ee])}else{if(Array.isArray(_.__webglFramebuffer))for(let ee=0;ee<_.__webglFramebuffer.length;ee++)s.deleteFramebuffer(_.__webglFramebuffer[ee]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ee=0;ee<_.__webglColorRenderbuffer.length;ee++)_.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[ee]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=M.textures;for(let ee=0,j=z.length;ee<j;ee++){let J=n.get(z[ee]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[ee])}n.remove(M)}let P=0;function F(){P=0}function D(){let M=P;return M>=i.maxTextures&&Fe("WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+i.maxTextures),P+=1,M}function N(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function H(M,_){let z=n.get(M);if(M.isVideoTexture&&C(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&z.__version!==M.version){let ee=M.image;if(ee===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,M,_);return}}else M.isExternalTexture&&(z.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+_)}function L(M,_){let z=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&z.__version!==M.version){Y(z,M,_);return}else M.isExternalTexture&&(z.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+_)}function k(M,_){let z=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&z.__version!==M.version){Y(z,M,_);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+_)}function O(M,_){let z=n.get(M);if(M.version>0&&z.__version!==M.version){K(z,M,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+_)}let X={[Yn]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[Ws]:s.MIRRORED_REPEAT},Z={[Nt]:s.NEAREST,[Pa]:s.NEAREST_MIPMAP_NEAREST,[ps]:s.NEAREST_MIPMAP_LINEAR,[bt]:s.LINEAR,[ir]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},q={[Mf]:s.NEVER,[Cf]:s.ALWAYS,[Sf]:s.LESS,[Dl]:s.LEQUAL,[wf]:s.EQUAL,[Ef]:s.GEQUAL,[Tf]:s.GREATER,[Af]:s.NOTEQUAL};function te(M,_){if(_.type===mn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===bt||_.magFilter===ir||_.magFilter===ps||_.magFilter===sn||_.minFilter===bt||_.minFilter===ir||_.minFilter===ps||_.minFilter===sn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(M,s.TEXTURE_WRAP_S,X[_.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,X[_.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,X[_.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,Z[_.magFilter]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,Z[_.minFilter]),_.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,q[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Nt||_.minFilter!==ps&&_.minFilter!==sn||_.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(M,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function se(M,_){let z=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",w));let ee=_.source,j=d.get(ee);j===void 0&&(j={},d.set(ee,j));let J=N(_);if(J!==M.__cacheKey){j[J]===void 0&&(j[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[J].usedTimes++;let Me=j[M.__cacheKey];Me!==void 0&&(j[M.__cacheKey].usedTimes--,Me.usedTimes===0&&T(_)),M.__cacheKey=J,M.__webglTexture=j[J].texture}return z}function re(M,_,z){return Math.floor(Math.floor(M/z)/_)}function oe(M,_,z,ee){let J=M.updateRanges;if(J.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,z,ee,_.data);else{J.sort((ue,ve)=>ue.start-ve.start);let Me=0;for(let ue=1;ue<J.length;ue++){let ve=J[Me],ke=J[ue],Oe=ve.start+ve.count,Se=re(ke.start,_.width,4),Be=re(ve.start,_.width,4);ke.start<=Oe+1&&Se===Be&&re(ke.start+ke.count-1,_.width,4)===Se?ve.count=Math.max(ve.count,ke.start+ke.count-ve.start):(++Me,J[Me]=ke)}J.length=Me+1;let de=s.getParameter(s.UNPACK_ROW_LENGTH),Ae=s.getParameter(s.UNPACK_SKIP_PIXELS),Ee=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let ue=0,ve=J.length;ue<ve;ue++){let ke=J[ue],Oe=Math.floor(ke.start/4),Se=Math.ceil(ke.count/4),Be=Oe%_.width,B=Math.floor(Oe/_.width),xe=Se,_e=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Be,B,xe,_e,z,ee,_.data)}M.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,de),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ee)}}function Y(M,_,z){let ee=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ee=s.TEXTURE_3D);let j=se(M,_),J=_.source;t.bindTexture(ee,M.__webglTexture,s.TEXTURE0+z);let Me=n.get(J);if(J.version!==Me.__version||j===!0){t.activeTexture(s.TEXTURE0+z);let de=ot.getPrimaries(ot.workingColorSpace),Ae=_.colorSpace===bi?null:ot.getPrimaries(_.colorSpace),Ee=_.colorSpace===bi||de===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ue=x(_.image,!1,i.maxTextureSize);ue=U(_,ue);let ve=r.convert(_.format,_.colorSpace),ke=r.convert(_.type),Oe=v(_.internalFormat,ve,ke,_.colorSpace,_.isVideoTexture);te(ee,_);let Se,Be=_.mipmaps,B=_.isVideoTexture!==!0,xe=Me.__version===void 0||j===!0,_e=J.dataReady,ye=A(_,ue);if(_.isDepthTexture)Oe=S(_.format===or,_.type),xe&&(B?t.texStorage2D(s.TEXTURE_2D,1,Oe,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ue.width,ue.height,0,ve,ke,null));else if(_.isDataTexture)if(Be.length>0){B&&xe&&t.texStorage2D(s.TEXTURE_2D,ye,Oe,Be[0].width,Be[0].height);for(let ge=0,he=Be.length;ge<he;ge++)Se=Be[ge],B?_e&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Se.width,Se.height,ve,ke,Se.data):t.texImage2D(s.TEXTURE_2D,ge,Oe,Se.width,Se.height,0,ve,ke,Se.data);_.generateMipmaps=!1}else B?(xe&&t.texStorage2D(s.TEXTURE_2D,ye,Oe,ue.width,ue.height),_e&&oe(_,ue,ve,ke)):t.texImage2D(s.TEXTURE_2D,0,Oe,ue.width,ue.height,0,ve,ke,ue.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){B&&xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ye,Oe,Be[0].width,Be[0].height,ue.depth);for(let ge=0,he=Be.length;ge<he;ge++)if(Se=Be[ge],_.format!==rn)if(ve!==null)if(B){if(_e)if(_.layerUpdates.size>0){let De=Vl(Se.width,Se.height,_.format,_.type);for(let Ze of _.layerUpdates){let yt=Se.data.subarray(Ze*De/Se.data.BYTES_PER_ELEMENT,(Ze+1)*De/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,Ze,Se.width,Se.height,1,ve,yt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,Se.width,Se.height,ue.depth,ve,Se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,Oe,Se.width,Se.height,ue.depth,0,Se.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?_e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,Se.width,Se.height,ue.depth,ve,ke,Se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,Oe,Se.width,Se.height,ue.depth,0,ve,ke,Se.data)}else{B&&xe&&t.texStorage2D(s.TEXTURE_2D,ye,Oe,Be[0].width,Be[0].height);for(let ge=0,he=Be.length;ge<he;ge++)Se=Be[ge],_.format!==rn?ve!==null?B?_e&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,Se.width,Se.height,ve,Se.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,Oe,Se.width,Se.height,0,Se.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?_e&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Se.width,Se.height,ve,ke,Se.data):t.texImage2D(s.TEXTURE_2D,ge,Oe,Se.width,Se.height,0,ve,ke,Se.data)}else if(_.isDataArrayTexture)if(B){if(xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ye,Oe,ue.width,ue.height,ue.depth),_e)if(_.layerUpdates.size>0){let ge=Vl(ue.width,ue.height,_.format,_.type);for(let he of _.layerUpdates){let De=ue.data.subarray(he*ge/ue.data.BYTES_PER_ELEMENT,(he+1)*ge/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ue.width,ue.height,1,ve,ke,De)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ve,ke,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ue.width,ue.height,ue.depth,0,ve,ke,ue.data);else if(_.isData3DTexture)B?(xe&&t.texStorage3D(s.TEXTURE_3D,ye,Oe,ue.width,ue.height,ue.depth),_e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ve,ke,ue.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ue.width,ue.height,ue.depth,0,ve,ke,ue.data);else if(_.isFramebufferTexture){if(xe)if(B)t.texStorage2D(s.TEXTURE_2D,ye,Oe,ue.width,ue.height);else{let ge=ue.width,he=ue.height;for(let De=0;De<ye;De++)t.texImage2D(s.TEXTURE_2D,De,Oe,ge,he,0,ve,ke,null),ge>>=1,he>>=1}}else if(Be.length>0){if(B&&xe){let ge=W(Be[0]);t.texStorage2D(s.TEXTURE_2D,ye,Oe,ge.width,ge.height)}for(let ge=0,he=Be.length;ge<he;ge++)Se=Be[ge],B?_e&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ve,ke,Se):t.texImage2D(s.TEXTURE_2D,ge,Oe,ve,ke,Se);_.generateMipmaps=!1}else if(B){if(xe){let ge=W(ue);t.texStorage2D(s.TEXTURE_2D,ye,Oe,ge.width,ge.height)}_e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,ke,ue)}else t.texImage2D(s.TEXTURE_2D,0,Oe,ve,ke,ue);g(_)&&p(ee),Me.__version=J.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function K(M,_,z){if(_.image.length!==6)return;let ee=se(M,_),j=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+z);let J=n.get(j);if(j.version!==J.__version||ee===!0){t.activeTexture(s.TEXTURE0+z);let Me=ot.getPrimaries(ot.workingColorSpace),de=_.colorSpace===bi?null:ot.getPrimaries(_.colorSpace),Ae=_.colorSpace===bi||Me===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ee=_.isCompressedTexture||_.image[0].isCompressedTexture,ue=_.image[0]&&_.image[0].isDataTexture,ve=[];for(let he=0;he<6;he++)!Ee&&!ue?ve[he]=x(_.image[he],!0,i.maxCubemapSize):ve[he]=ue?_.image[he].image:_.image[he],ve[he]=U(_,ve[he]);let ke=ve[0],Oe=r.convert(_.format,_.colorSpace),Se=r.convert(_.type),Be=v(_.internalFormat,Oe,Se,_.colorSpace),B=_.isVideoTexture!==!0,xe=J.__version===void 0||ee===!0,_e=j.dataReady,ye=A(_,ke);te(s.TEXTURE_CUBE_MAP,_);let ge;if(Ee){B&&xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ye,Be,ke.width,ke.height);for(let he=0;he<6;he++){ge=ve[he].mipmaps;for(let De=0;De<ge.length;De++){let Ze=ge[De];_.format!==rn?Oe!==null?B?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,0,0,Ze.width,Ze.height,Oe,Ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,Be,Ze.width,Ze.height,0,Ze.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,0,0,Ze.width,Ze.height,Oe,Se,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,De,Be,Ze.width,Ze.height,0,Oe,Se,Ze.data)}}}else{if(ge=_.mipmaps,B&&xe){ge.length>0&&ye++;let he=W(ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ye,Be,he.width,he.height)}for(let he=0;he<6;he++)if(ue){B?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ve[he].width,ve[he].height,Oe,Se,ve[he].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Be,ve[he].width,ve[he].height,0,Oe,Se,ve[he].data);for(let De=0;De<ge.length;De++){let yt=ge[De].image[he].image;B?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,0,0,yt.width,yt.height,Oe,Se,yt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,Be,yt.width,yt.height,0,Oe,Se,yt.data)}}else{B?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Oe,Se,ve[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Be,Oe,Se,ve[he]);for(let De=0;De<ge.length;De++){let Ze=ge[De];B?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,0,0,Oe,Se,Ze.image[he]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+he,De+1,Be,Oe,Se,Ze.image[he])}}}g(_)&&p(s.TEXTURE_CUBE_MAP),J.__version=j.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function le(M,_,z,ee,j,J){let Me=r.convert(z.format,z.colorSpace),de=r.convert(z.type),Ae=v(z.internalFormat,Me,de,z.colorSpace),Ee=n.get(_),ue=n.get(z);if(ue.__renderTarget=_,!Ee.__hasExternalTextures){let ve=Math.max(1,_.width>>J),ke=Math.max(1,_.height>>J);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,J,Ae,ve,ke,_.depth,0,Me,de,null):t.texImage2D(j,J,Ae,ve,ke,0,Me,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,M),fe(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,j,ue.__webglTexture,0,Te(_)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,j,ue.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(M,_,z){if(s.bindRenderbuffer(s.RENDERBUFFER,M),_.depthBuffer){let ee=_.depthTexture,j=ee&&ee.isDepthTexture?ee.type:null,J=S(_.stencilBuffer,j),Me=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=Te(_);fe(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,J,_.width,_.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,J,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,J,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,M)}else{let ee=_.textures;for(let j=0;j<ee.length;j++){let J=ee[j],Me=r.convert(J.format,J.colorSpace),de=r.convert(J.type),Ae=v(J.internalFormat,Me,de,J.colorSpace),Ee=Te(_);z&&fe(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ee,Ae,_.width,_.height):fe(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ee,Ae,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(M,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(_.depthTexture);ee.__renderTarget=_,(!ee.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),H(_.depthTexture,0);let j=ee.__webglTexture,J=Te(_);if(_.depthTexture.format===Xs)fe(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(_.depthTexture.format===or)fe(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ie(M){let _=n.get(M),z=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let ee=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ee){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ee.removeEventListener("dispose",j)};ee.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=ee}if(M.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let ee=M.texture.mipmaps;ee&&ee.length>0?me(_.__webglFramebuffer[0],M):me(_.__webglFramebuffer,M)}else if(z){_.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[ee]),_.__webglDepthbuffer[ee]===void 0)_.__webglDepthbuffer[ee]=s.createRenderbuffer(),pe(_.__webglDepthbuffer[ee],M,!1);else{let j=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,J)}}else{let ee=M.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),pe(_.__webglDepthbuffer,M,!1);else{let j=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,J)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(M,_,z){let ee=n.get(M);_!==void 0&&le(ee.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Ie(M)}function Ne(M){let _=M.texture,z=n.get(M),ee=n.get(_);M.addEventListener("dispose",E);let j=M.textures,J=M.isWebGLCubeRenderTarget===!0,Me=j.length>1;if(Me||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=_.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)z.__webglFramebuffer[de][Ae]=s.createFramebuffer()}else z.__webglFramebuffer[de]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)z.__webglFramebuffer[de]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Me)for(let de=0,Ae=j.length;de<Ae;de++){let Ee=n.get(j[de]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(M.samples>0&&fe(M)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<j.length;de++){let Ae=j[de];z.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[de]);let Ee=r.convert(Ae.format,Ae.colorSpace),ue=r.convert(Ae.type),ve=v(Ae.internalFormat,Ee,ue,Ae.colorSpace,M.isXRRenderTarget===!0),ke=Te(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,ve,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,z.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),pe(z.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),te(s.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)le(z.__webglFramebuffer[de][Ae],M,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae);else le(z.__webglFramebuffer[de],M,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(_)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let de=0,Ae=j.length;de<Ae;de++){let Ee=j[de],ue=n.get(Ee),ve=s.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ve=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,ue.__webglTexture),te(ve,Ee),le(z.__webglFramebuffer,M,Ee,s.COLOR_ATTACHMENT0+de,ve,0),g(Ee)&&p(ve)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(de=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),te(de,_),_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)le(z.__webglFramebuffer[Ae],M,_,s.COLOR_ATTACHMENT0,de,Ae);else le(z.__webglFramebuffer,M,_,s.COLOR_ATTACHMENT0,de,0);g(_)&&p(de),t.unbindTexture()}M.depthBuffer&&Ie(M)}function je(M){let _=M.textures;for(let z=0,ee=_.length;z<ee;z++){let j=_[z];if(g(j)){let J=y(M),Me=n.get(j).__webglTexture;t.bindTexture(J,Me),p(J),t.unbindTexture()}}}let G=[],ae=[];function ce(M){if(M.samples>0){if(fe(M)===!1){let _=M.textures,z=M.width,ee=M.height,j=s.COLOR_BUFFER_BIT,J=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(M),de=_.length>1;if(de)for(let Ee=0;Ee<_.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let Ae=M.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ee=0;Ee<_.length;Ee++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[Ee]);let ue=n.get(_[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ue,0)}s.blitFramebuffer(0,0,z,ee,0,0,z,ee,j,s.NEAREST),c===!0&&(G.length=0,ae.length=0,G.push(s.COLOR_ATTACHMENT0+Ee),M.depthBuffer&&M.resolveDepthBuffer===!1&&(G.push(J),ae.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ae)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Ee=0;Ee<_.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Me.__webglColorRenderbuffer[Ee]);let ue=n.get(_[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,ue,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){let _=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Te(M){return Math.min(i.maxSamples,M.samples)}function fe(M){let _=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function C(M){let _=o.render.frame;u.get(M)!==_&&(u.set(M,_),M.update())}function U(M,_){let z=M.colorSpace,ee=M.format,j=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||z!==Gt&&z!==bi&&(ot.getTransfer(z)===dt?(ee!==rn||j!==kn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",z)),_}function W(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=L,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=Ye,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=le,this.useMultisampledRTT=fe}function Kv(s,e){function t(n,i=bi){let r,o=ot.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===Da)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Al)return s.BYTE;if(n===El)return s.SHORT;if(n===sr)return s.UNSIGNED_SHORT;if(n===La)return s.INT;if(n===Vi)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Vn)return s.HALF_FLOAT;if(n===Il)return s.ALPHA;if(n===Pl)return s.RGB;if(n===rn)return s.RGBA;if(n===Xs)return s.DEPTH_COMPONENT;if(n===or)return s.DEPTH_STENCIL;if(n===ar)return s.RED;if(n===Na)return s.RED_INTEGER;if(n===Fa)return s.RG;if(n===Oa)return s.RG_INTEGER;if(n===Ba)return s.RGBA_INTEGER;if(n===uo||n===ho||n===fo||n===po)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===ka||n===Va||n===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Wa)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===Za||n===ja||n===Ka||n===Ja||n===$a||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===uc||n===hc||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ct({vertexShader:Jv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends di{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Ql,p={},y=t.getContextAttributes(),v=null,S=null,A=[],w=[],E=new ze,R=null,T=new St;T.viewport=new Xe;let b=new St;b.viewport=new Xe;let P=[T,b],F=new va,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=A[Y];return K===void 0&&(K=new er,A[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=A[Y];return K===void 0&&(K=new er,A[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=A[Y];return K===void 0&&(K=new er,A[Y]=K),K.getHandSpace()};function H(Y){let K=w.indexOf(Y.inputSource);if(K===-1)return;let le=A[K];le!==void 0&&(le.update(Y.inputSource,Y.frame,l||o),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",k);for(let Y=0;Y<A.length;Y++){let K=w[Y];K!==null&&(w[Y]=null,A[Y].disconnect(K))}D=null,N=null,g.reset();for(let Y in p)delete p[Y];e.setRenderTarget(v),f=null,d=null,h=null,i=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",L),i.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,pe=null,me=null;y.depth&&(me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=y.stencil?or:Xs,pe=y.stencil?rr:Vi);let Ie={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ie),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Yt(d.textureWidth,d.textureHeight,{format:rn,type:kn,depthTexture:new jr(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Yt(f.framebufferWidth,f.framebufferHeight,{format:rn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Y){for(let K=0;K<Y.removed.length;K++){let le=Y.removed[K],pe=w.indexOf(le);pe>=0&&(w[pe]=null,A[pe].disconnect(le))}for(let K=0;K<Y.added.length;K++){let le=Y.added[K],pe=w.indexOf(le);if(pe===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=w.length){w.push(le),pe=Ie;break}else if(w[Ie]===null){w[Ie]=le,pe=Ie;break}if(pe===-1)break}let me=A[pe];me&&me.connect(le)}}let O=new V,X=new V;function Z(Y,K,le){O.setFromMatrixPosition(K.matrixWorld),X.setFromMatrixPosition(le.matrixWorld);let pe=O.distanceTo(X),me=K.projectionMatrix.elements,Ie=le.projectionMatrix.elements,Ye=me[14]/(me[10]-1),Ne=me[14]/(me[10]+1),je=(me[9]+1)/me[5],G=(me[9]-1)/me[5],ae=(me[8]-1)/me[0],ce=(Ie[8]+1)/Ie[0],Te=Ye*ae,fe=Ye*ce,C=pe/(-ae+ce),U=C*-ae;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(U),Y.translateZ(C),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),me[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let W=Ye+C,M=Ne+C,_=Te-U,z=fe+(pe-U),ee=je*Ne/M*W,j=G*Ne/M*W;Y.projectionMatrix.makePerspective(_,z,ee,j,W,M),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let K=Y.near,le=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(le=g.depthFar)),F.near=b.near=T.near=K,F.far=b.far=T.far=le,(D!==F.near||N!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,N=F.far),F.layers.mask=Y.layers.mask|6,T.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;let pe=Y.parent,me=F.cameras;q(F,pe);for(let Ie=0;Ie<me.length;Ie++)q(me[Ie],pe);me.length===2?Z(F,T,b):F.projectionMatrix.copy(T.projectionMatrix),te(Y,F,pe)};function te(Y,K,le){le===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=is*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let se=null;function re(Y,K){if(u=K.getViewerPose(l||o),m=K,u!==null){let le=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let pe=!1;le.length!==F.cameras.length&&(F.cameras.length=0,pe=!0);for(let Ne=0;Ne<le.length;Ne++){let je=le[Ne],G=null;if(f!==null)G=f.getViewport(je);else{let ce=h.getViewSubImage(d,je);G=ce.viewport,Ne===0&&(e.setRenderTargetTextures(S,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(S))}let ae=P[Ne];ae===void 0&&(ae=new St,ae.layers.enable(Ne),ae.viewport=new Xe,P[Ne]=ae),ae.matrix.fromArray(je.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(je.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(G.x,G.y,G.width,G.height),Ne===0&&(F.matrix.copy(ae.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),pe===!0&&F.cameras.push(ae)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ne=h.getDepthInformation(le[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(Ne,i.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ne=0;Ne<le.length;Ne++){let je=le[Ne].camera;if(je){let G=p[je];G||(G=new Kr,p[je]=G);let ae=h.getCameraImage(je);G.sourceTexture=ae}}}}for(let le=0;le<A.length;le++){let pe=w[le],me=A[le];pe!==null&&me!==void 0&&me.update(pe,K,l||o)}se&&se(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let oe=new nd;oe.setAnimationLoop(re),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}},xs=new Zt,Qv=new Le;function e_(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ol(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,S=y.envMapRotation;v&&(g.envMap.value=v,xs.copy(S),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),g.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(xs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function t_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let S=v.program;n.uniformBlockBinding(y,S)}function l(y,v){let S=i[y.id];S===void 0&&(m(y),S=u(y),i[y.id]=S,y.addEventListener("dispose",g));let A=v.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function u(y){let v=h();y.__bindingPointIndex=v;let S=s.createBuffer(),A=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,S),S}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],S=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,E=S.length;w<E;w++){let R=Array.isArray(S[w])?S[w]:[S[w]];for(let T=0,b=R.length;T<b;T++){let P=R[T];if(f(P,w,T,A)===!0){let F=P.__offset,D=Array.isArray(P.value)?P.value:[P.value],N=0;for(let H=0;H<D.length;H++){let L=D[H],k=x(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,F+N,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,N),N+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,S,A){let w=y.value,E=v+"_"+S;if(A[E]===void 0)return typeof w=="number"||typeof w=="boolean"?A[E]=w:A[E]=w.clone(),!0;{let R=A[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return A[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(y){let v=y.uniforms,S=0,A=16;for(let E=0,R=v.length;E<R;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,P=T.length;b<P;b++){let F=T[b],D=Array.isArray(F.value)?F.value:[F.value];for(let N=0,H=D.length;N<H;N++){let L=D[N],k=x(L),O=S%A,X=O%k.boundary,Z=O+X;S+=X,Z!==0&&A-Z<k.storage&&(S+=A-Z),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=k.storage}}}let w=S%A;return w>0&&(S+=A-w),y.__size=S,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Fe("WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var n_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Mi=null;function i_(){return Mi===null&&(Mi=new Oi(n_,32,32,Fa,Vn),Mi.minFilter=bt,Mi.magFilter=bt,Mi.wrapS=Tn,Mi.wrapT=Tn,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var xc=class{constructor(e={}){let{canvas:t=Rf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Set([Ba,Oa,Na]),x=new Set([kn,Vi,sr,rr,Da,Ua]),g=new Uint32Array(4),p=new Int32Array(4),y=null,v=null,S=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1;this._outputColorSpace=vt;let R=0,T=0,b=null,P=-1,F=null,D=new Xe,N=new Xe,H=null,L=new Re(0),k=0,O=t.width,X=t.height,Z=1,q=null,te=null,se=new Xe(0,0,O,X),re=new Xe(0,0,O,X),oe=!1,Y=new zi,K=!1,le=!1,pe=new Le,me=new V,Ie=new Xe,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function je(){return b===null?Z:1}let G=n;function ae(I,$){return t.getContext(I,$)}try{let I={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",De,!1),G===null){let $="webgl2";if(G=ae($,I),G===null)throw ae($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw I("WebGLRenderer: "+I.message),I}let ce,Te,fe,C,U,W,M,_,z,ee,j,J,Me,de,Ae,Ee,ue,ve,ke,Oe,Se,Be,B,xe;function _e(){ce=new _x(G),ce.init(),Be=new Kv(G,ce),Te=new ux(G,ce,e,Be),fe=new Zv(G,ce),Te.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),C=new Mx(G),U=new Nv,W=new jv(G,ce,fe,U,Te,Be,C),M=new fx(w),_=new vx(w),z=new Am(G),B=new cx(G,z),ee=new yx(G,z,C,B),j=new wx(G,ee,z,C),ke=new Sx(G,Te,W),Ee=new hx(U),J=new Uv(w,M,_,ce,Te,B,Ee),Me=new e_(w,U),de=new Ov,Ae=new Hv(ce),ve=new ax(w,M,_,fe,j,f,c),ue=new qv(w,j,Te),xe=new t_(G,C,Te,fe),Oe=new lx(G,ce,C),Se=new bx(G,ce,C),C.programs=J.programs,w.capabilities=Te,w.extensions=ce,w.properties=U,w.renderLists=de,w.shadowMap=ue,w.state=fe,w.info=C}_e();let ye=new eu(w,G);this.xr=ye,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=ce.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ce.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(I){I!==void 0&&(Z=I,this.setSize(O,X,!1))},this.getSize=function(I){return I.set(O,X)},this.setSize=function(I,$,ne=!0){if(ye.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,X=$,t.width=Math.floor(I*Z),t.height=Math.floor($*Z),ne===!0&&(t.style.width=I+"px",t.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(O*Z,X*Z).floor()},this.setDrawingBufferSize=function(I,$,ne){O=I,X=$,Z=ne,t.width=Math.floor(I*ne),t.height=Math.floor($*ne),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(D)},this.getViewport=function(I){return I.copy(se)},this.setViewport=function(I,$,ne,ie){I.isVector4?se.set(I.x,I.y,I.z,I.w):se.set(I,$,ne,ie),fe.viewport(D.copy(se).multiplyScalar(Z).round())},this.getScissor=function(I){return I.copy(re)},this.setScissor=function(I,$,ne,ie){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,$,ne,ie),fe.scissor(N.copy(re).multiplyScalar(Z).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(I){fe.setScissorTest(oe=I)},this.setOpaqueSort=function(I){q=I},this.setTransparentSort=function(I){te=I},this.getClearColor=function(I){return I.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,ne=!0){let ie=0;if(I){let Q=!1;if(b!==null){let be=b.texture.format;Q=m.has(be)}if(Q){let be=b.texture.type,Ce=x.has(be),Ue=ve.getClearColor(),Pe=ve.getClearAlpha(),We=Ue.r,qe=Ue.g,Ve=Ue.b;Ce?(g[0]=We,g[1]=qe,g[2]=Ve,g[3]=Pe,G.clearBufferuiv(G.COLOR,0,g)):(p[0]=We,p[1]=qe,p[2]=Ve,p[3]=Pe,G.clearBufferiv(G.COLOR,0,p))}else ie|=G.COLOR_BUFFER_BIT}$&&(ie|=G.DEPTH_BUFFER_BIT),ne&&(ie|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ve.dispose(),de.dispose(),Ae.dispose(),U.dispose(),M.dispose(),_.dispose(),j.dispose(),B.dispose(),xe.dispose(),J.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",$u),ye.removeEventListener("sessionend",Qu),qi.stop()};function ge(I){I.preventDefault(),Or("WebGLRenderer: Context Lost."),E=!0}function he(){Or("WebGLRenderer: Context Restored."),E=!1;let I=C.autoReset,$=ue.enabled,ne=ue.autoUpdate,ie=ue.needsUpdate,Q=ue.type;_e(),C.autoReset=I,ue.enabled=$,ue.autoUpdate=ne,ue.needsUpdate=ie,ue.type=Q}function De(I){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ze(I){let $=I.target;$.removeEventListener("dispose",Ze),yt($)}function yt(I){pt(I),U.remove(I)}function pt(I){let $=U.get(I).programs;$!==void 0&&($.forEach(function(ne){J.releaseProgram(ne)}),I.isShaderMaterial&&J.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,ne,ie,Q,be){$===null&&($=Ye);let Ce=Q.isMesh&&Q.matrixWorld.determinant()<0,Ue=_p(I,$,ne,ie,Q);fe.setMaterial(ie,Ce);let Pe=ne.index,We=1;if(ie.wireframe===!0){if(Pe=ee.getWireframeAttribute(ne),Pe===void 0)return;We=2}let qe=ne.drawRange,Ve=ne.attributes.position,rt=qe.start*We,mt=(qe.start+qe.count)*We;be!==null&&(rt=Math.max(rt,be.start*We),mt=Math.min(mt,(be.start+be.count)*We)),Pe!==null?(rt=Math.max(rt,0),mt=Math.min(mt,Pe.count)):Ve!=null&&(rt=Math.max(rt,0),mt=Math.min(mt,Ve.count));let It=mt-rt;if(It<0||It===1/0)return;B.setup(Q,ie,Ue,ne,Pe);let Pt,gt=Oe;if(Pe!==null&&(Pt=z.get(Pe),gt=Se,gt.setIndex(Pt)),Q.isMesh)ie.wireframe===!0?(fe.setLineWidth(ie.wireframeLinewidth*je()),gt.setMode(G.LINES)):gt.setMode(G.TRIANGLES);else if(Q.isLine){let Ge=ie.linewidth;Ge===void 0&&(Ge=1),fe.setLineWidth(Ge*je()),Q.isLineSegments?gt.setMode(G.LINES):Q.isLineLoop?gt.setMode(G.LINE_LOOP):gt.setMode(G.LINE_STRIP)}else Q.isPoints?gt.setMode(G.POINTS):Q.isSprite&&gt.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Zs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))gt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ge=Q._multiDrawStarts,At=Q._multiDrawCounts,lt=Q._multiDrawCount,gn=Pe?z.get(Pe).bytesPerElement:1,Cs=U.get(ie).currentProgram.getUniforms();for(let xn=0;xn<lt;xn++)Cs.setValue(G,"_gl_DrawID",xn),gt.render(Ge[xn]/gn,At[xn])}else if(Q.isInstancedMesh)gt.renderInstances(rt,It,Q.count);else if(ne.isInstancedBufferGeometry){let Ge=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,At=Math.min(ne.instanceCount,Ge);gt.renderInstances(rt,It,At)}else gt.render(rt,It)};function Xn(I,$,ne){I.transparent===!0&&I.side===Tt&&I.forceSinglePass===!1?(I.side=nn,I.needsUpdate=!0,Co(I,$,ne),I.side=On,I.needsUpdate=!0,Co(I,$,ne),I.side=Tt):Co(I,$,ne)}this.compile=function(I,$,ne=null){ne===null&&(ne=I),v=Ae.get(ne),v.init($),A.push(v),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),I!==ne&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),v.setupLights();let ie=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let be=Q.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){let Ue=be[Ce];Xn(Ue,ne,Q),ie.add(Ue)}else Xn(be,ne,Q),ie.add(be)}),v=A.pop(),ie},this.compileAsync=function(I,$,ne=null){let ie=this.compile(I,$,ne);return new Promise(Q=>{function be(){if(ie.forEach(function(Ce){U.get(Ce).currentProgram.isReady()&&ie.delete(Ce)}),ie.size===0){Q(I);return}setTimeout(be,10)}ce.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Pn=null;function vp(I){Pn&&Pn(I)}function $u(){qi.stop()}function Qu(){qi.start()}let qi=new nd;qi.setAnimationLoop(vp),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(I){Pn=I,ye.setAnimationLoop(I),I===null?qi.stop():qi.start()},ye.addEventListener("sessionstart",$u),ye.addEventListener("sessionend",Qu),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera($),$=ye.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,$,b),v=Ae.get(I,A.length),v.init($),A.push(v),pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Y.setFromProjectionMatrix(pe,Nn,$.reversedDepth),le=this.localClippingEnabled,K=Ee.init(this.clippingPlanes,le),y=de.get(I,S.length),y.init(),S.push(y),ye.enabled===!0&&ye.isPresenting===!0){let be=w.xr.getDepthSensingMesh();be!==null&&Pc(be,$,-1/0,w.sortObjects)}Pc(I,$,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(q,te),Ne=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ne&&ve.addToRenderList(y,I),this.info.render.frame++,K===!0&&Ee.beginShadows();let ne=v.state.shadowsArray;ue.render(ne,I,$),K===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=y.opaque,Q=y.transmissive;if(v.setupLights(),$.isArrayCamera){let be=$.cameras;if(Q.length>0)for(let Ce=0,Ue=be.length;Ce<Ue;Ce++){let Pe=be[Ce];th(ie,Q,I,Pe)}Ne&&ve.render(I);for(let Ce=0,Ue=be.length;Ce<Ue;Ce++){let Pe=be[Ce];eh(y,I,Pe,Pe.viewport)}}else Q.length>0&&th(ie,Q,I,$),Ne&&ve.render(I),eh(y,I,$);b!==null&&T===0&&(W.updateMultisampleRenderTarget(b),W.updateRenderTargetMipmap(b)),I.isScene===!0&&I.onAfterRender(w,I,$),B.resetDefaultState(),P=-1,F=null,A.pop(),A.length>0?(v=A[A.length-1],K===!0&&Ee.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function Pc(I,$,ne,ie){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Y.intersectsSprite(I)){ie&&Ie.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pe);let Ce=j.update(I),Ue=I.material;Ue.visible&&y.push(I,Ce,Ue,ne,Ie.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Y.intersectsObject(I))){let Ce=j.update(I),Ue=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ie.copy(I.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ie.copy(Ce.boundingSphere.center)),Ie.applyMatrix4(I.matrixWorld).applyMatrix4(pe)),Array.isArray(Ue)){let Pe=Ce.groups;for(let We=0,qe=Pe.length;We<qe;We++){let Ve=Pe[We],rt=Ue[Ve.materialIndex];rt&&rt.visible&&y.push(I,Ce,rt,ne,Ie.z,Ve)}}else Ue.visible&&y.push(I,Ce,Ue,ne,Ie.z,null)}}let be=I.children;for(let Ce=0,Ue=be.length;Ce<Ue;Ce++)Pc(be[Ce],$,ne,ie)}function eh(I,$,ne,ie){let{opaque:Q,transmissive:be,transparent:Ce}=I;v.setupLightsView(ne),K===!0&&Ee.setGlobalState(w.clippingPlanes,ne),ie&&fe.viewport(D.copy(ie)),Q.length>0&&Eo(Q,$,ne),be.length>0&&Eo(be,$,ne),Ce.length>0&&Eo(Ce,$,ne),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function th(I,$,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ie.id]===void 0&&(v.state.transmissionRenderTarget[ie.id]=new Yt(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Vn:kn,minFilter:sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let be=v.state.transmissionRenderTarget[ie.id],Ce=ie.viewport||D;be.setSize(Ce.z*w.transmissionResolutionScale,Ce.w*w.transmissionResolutionScale);let Ue=w.getRenderTarget(),Pe=w.getActiveCubeFace(),We=w.getActiveMipmapLevel();w.setRenderTarget(be),w.getClearColor(L),k=w.getClearAlpha(),k<1&&w.setClearColor(16777215,.5),w.clear(),Ne&&ve.render(ne);let qe=w.toneMapping;w.toneMapping=yi;let Ve=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),v.setupLightsView(ie),K===!0&&Ee.setGlobalState(w.clippingPlanes,ie),Eo(I,ne,ie),W.updateMultisampleRenderTarget(be),W.updateRenderTargetMipmap(be),ce.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let mt=0,It=$.length;mt<It;mt++){let Pt=$[mt],{object:gt,geometry:Ge,material:At,group:lt}=Pt;if(At.side===Tt&&gt.layers.test(ie.layers)){let gn=At.side;At.side=nn,At.needsUpdate=!0,nh(gt,ne,ie,Ge,At,lt),At.side=gn,At.needsUpdate=!0,rt=!0}}rt===!0&&(W.updateMultisampleRenderTarget(be),W.updateRenderTargetMipmap(be))}w.setRenderTarget(Ue,Pe,We),w.setClearColor(L,k),Ve!==void 0&&(ie.viewport=Ve),w.toneMapping=qe}function Eo(I,$,ne){let ie=$.isScene===!0?$.overrideMaterial:null;for(let Q=0,be=I.length;Q<be;Q++){let Ce=I[Q],{object:Ue,geometry:Pe,group:We}=Ce,qe=Ce.material;qe.allowOverride===!0&&ie!==null&&(qe=ie),Ue.layers.test(ne.layers)&&nh(Ue,$,ne,Pe,qe,We)}}function nh(I,$,ne,ie,Q,be){I.onBeforeRender(w,$,ne,ie,Q,be),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(w,$,ne,ie,I,be),Q.transparent===!0&&Q.side===Tt&&Q.forceSinglePass===!1?(Q.side=nn,Q.needsUpdate=!0,w.renderBufferDirect(ne,$,ie,Q,I,be),Q.side=On,Q.needsUpdate=!0,w.renderBufferDirect(ne,$,ie,Q,I,be),Q.side=Tt):w.renderBufferDirect(ne,$,ie,Q,I,be),I.onAfterRender(w,$,ne,ie,Q,be)}function Co(I,$,ne){$.isScene!==!0&&($=Ye);let ie=U.get(I),Q=v.state.lights,be=v.state.shadowsArray,Ce=Q.state.version,Ue=J.getParameters(I,Q.state,be,$,ne),Pe=J.getProgramCacheKey(Ue),We=ie.programs;ie.environment=I.isMeshStandardMaterial?$.environment:null,ie.fog=$.fog,ie.envMap=(I.isMeshStandardMaterial?_:M).get(I.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,We===void 0&&(I.addEventListener("dispose",Ze),We=new Map,ie.programs=We);let qe=We.get(Pe);if(qe!==void 0){if(ie.currentProgram===qe&&ie.lightsStateVersion===Ce)return sh(I,Ue),qe}else Ue.uniforms=J.getUniforms(I),I.onBeforeCompile(Ue,w),qe=J.acquireProgram(Ue,Pe),We.set(Pe,qe),ie.uniforms=Ue.uniforms;let Ve=ie.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=Ee.uniform),sh(I,Ue),ie.needsLights=bp(I),ie.lightsStateVersion=Ce,ie.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.lightProbe.value=Q.state.probe,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.directionalShadowMap.value=Q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotShadowMap.value=Q.state.spotShadowMap,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMap.value=Q.state.pointShadowMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),ie.currentProgram=qe,ie.uniformsList=null,qe}function ih(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=hr.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function sh(I,$){let ne=U.get(I);ne.outputColorSpace=$.outputColorSpace,ne.batching=$.batching,ne.batchingColor=$.batchingColor,ne.instancing=$.instancing,ne.instancingColor=$.instancingColor,ne.instancingMorph=$.instancingMorph,ne.skinning=$.skinning,ne.morphTargets=$.morphTargets,ne.morphNormals=$.morphNormals,ne.morphColors=$.morphColors,ne.morphTargetsCount=$.morphTargetsCount,ne.numClippingPlanes=$.numClippingPlanes,ne.numIntersection=$.numClipIntersection,ne.vertexAlphas=$.vertexAlphas,ne.vertexTangents=$.vertexTangents,ne.toneMapping=$.toneMapping}function _p(I,$,ne,ie,Q){$.isScene!==!0&&($=Ye),W.resetTextureUnits();let be=$.fog,Ce=ie.isMeshStandardMaterial?$.environment:null,Ue=b===null?w.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Gt,Pe=(ie.isMeshStandardMaterial?_:M).get(ie.envMap||Ce),We=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,qe=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ve=!!ne.morphAttributes.position,rt=!!ne.morphAttributes.normal,mt=!!ne.morphAttributes.color,It=yi;ie.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(It=w.toneMapping);let Pt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,gt=Pt!==void 0?Pt.length:0,Ge=U.get(ie),At=v.state.lights;if(K===!0&&(le===!0||I!==F)){let Jt=I===F&&ie.id===P;Ee.setState(ie,I,Jt)}let lt=!1;ie.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==At.state.version||Ge.outputColorSpace!==Ue||Q.isBatchedMesh&&Ge.batching===!1||!Q.isBatchedMesh&&Ge.batching===!0||Q.isBatchedMesh&&Ge.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ge.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ge.instancing===!1||!Q.isInstancedMesh&&Ge.instancing===!0||Q.isSkinnedMesh&&Ge.skinning===!1||!Q.isSkinnedMesh&&Ge.skinning===!0||Q.isInstancedMesh&&Ge.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ge.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ge.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ge.instancingMorph===!1&&Q.morphTexture!==null||Ge.envMap!==Pe||ie.fog===!0&&Ge.fog!==be||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Ee.numPlanes||Ge.numIntersection!==Ee.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==qe||Ge.morphTargets!==Ve||Ge.morphNormals!==rt||Ge.morphColors!==mt||Ge.toneMapping!==It||Ge.morphTargetsCount!==gt)&&(lt=!0):(lt=!0,Ge.__version=ie.version);let gn=Ge.currentProgram;lt===!0&&(gn=Co(ie,$,Q));let Cs=!1,xn=!1,wr=!1,Et=gn.getUniforms(),un=Ge.uniforms;if(fe.useProgram(gn.program)&&(Cs=!0,xn=!0,wr=!0),ie.id!==P&&(P=ie.id,xn=!0),Cs||F!==I){fe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Et.setValue(G,"projectionMatrix",I.projectionMatrix),Et.setValue(G,"viewMatrix",I.matrixWorldInverse);let hn=Et.map.cameraPosition;hn!==void 0&&hn.setValue(G,me.setFromMatrixPosition(I.matrixWorld)),Te.logarithmicDepthBuffer&&Et.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Et.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),F!==I&&(F=I,xn=!0,wr=!0)}if(Q.isSkinnedMesh){Et.setOptional(G,Q,"bindMatrix"),Et.setOptional(G,Q,"bindMatrixInverse");let Jt=Q.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Et.setValue(G,"boneTexture",Jt.boneTexture,W))}Q.isBatchedMesh&&(Et.setOptional(G,Q,"batchingTexture"),Et.setValue(G,"batchingTexture",Q._matricesTexture,W),Et.setOptional(G,Q,"batchingIdTexture"),Et.setValue(G,"batchingIdTexture",Q._indirectTexture,W),Et.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Et.setValue(G,"batchingColorTexture",Q._colorsTexture,W));let Sn=ne.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ke.update(Q,ne,gn),(xn||Ge.receiveShadow!==Q.receiveShadow)&&(Ge.receiveShadow=Q.receiveShadow,Et.setValue(G,"receiveShadow",Q.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(un.envMap.value=Pe,un.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&$.environment!==null&&(un.envMapIntensity.value=$.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=i_()),xn&&(Et.setValue(G,"toneMappingExposure",w.toneMappingExposure),Ge.needsLights&&yp(un,wr),be&&ie.fog===!0&&Me.refreshFogUniforms(un,be),Me.refreshMaterialUniforms(un,ie,Z,X,v.state.transmissionRenderTarget[I.id]),hr.upload(G,ih(Ge),un,W)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(hr.upload(G,ih(Ge),un,W),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Et.setValue(G,"center",Q.center),Et.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Et.setValue(G,"normalMatrix",Q.normalMatrix),Et.setValue(G,"modelMatrix",Q.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Jt=ie.uniformsGroups;for(let hn=0,Lc=Jt.length;hn<Lc;hn++){let Yi=Jt[hn];xe.update(Yi,gn),xe.bind(Yi,gn)}}return gn}function yp(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function bp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(I,$,ne){let ie=U.get(I);ie.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),U.get(I.texture).__webglTexture=$,U.get(I.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let ne=U.get(I);ne.__webglFramebuffer=$,ne.__useDefaultFramebuffer=$===void 0};let Mp=G.createFramebuffer();this.setRenderTarget=function(I,$=0,ne=0){b=I,R=$,T=ne;let ie=!0,Q=null,be=!1,Ce=!1;if(I){let Pe=U.get(I);if(Pe.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(G.FRAMEBUFFER,null),ie=!1;else if(Pe.__webglFramebuffer===void 0)W.setupRenderTarget(I);else if(Pe.__hasExternalTextures)W.rebindTextures(I,U.get(I.texture).__webglTexture,U.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ve=I.depthTexture;if(Pe.__boundDepthTexture!==Ve){if(Ve!==null&&U.has(Ve)&&(I.width!==Ve.image.width||I.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(I)}}let We=I.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ce=!0);let qe=U.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(qe[$])?Q=qe[$][ne]:Q=qe[$],be=!0):I.samples>0&&W.useMultisampledRTT(I)===!1?Q=U.get(I).__webglMultisampledFramebuffer:Array.isArray(qe)?Q=qe[ne]:Q=qe,D.copy(I.viewport),N.copy(I.scissor),H=I.scissorTest}else D.copy(se).multiplyScalar(Z).floor(),N.copy(re).multiplyScalar(Z).floor(),H=oe;if(ne!==0&&(Q=Mp),fe.bindFramebuffer(G.FRAMEBUFFER,Q)&&ie&&fe.drawBuffers(I,Q),fe.viewport(D),fe.scissor(N),fe.setScissorTest(H),be){let Pe=U.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,Pe.__webglTexture,ne)}else if(Ce){let Pe=$;for(let We=0;We<I.textures.length;We++){let qe=U.get(I.textures[We]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+We,qe.__webglTexture,ne,Pe)}}else if(I!==null&&ne!==0){let Pe=U.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pe.__webglTexture,ne)}P=-1},this.readRenderTargetPixels=function(I,$,ne,ie,Q,be,Ce,Ue=0){if(!(I&&I.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=U.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe){fe.bindFramebuffer(G.FRAMEBUFFER,Pe);try{let We=I.textures[Ue],qe=We.format,Ve=We.type;if(!Te.textureFormatReadable(qe)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Ve)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-ie&&ne>=0&&ne<=I.height-Q&&(I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ue),G.readPixels($,ne,ie,Q,Be.convert(qe),Be.convert(Ve),be))}finally{let We=b!==null?U.get(b).__webglFramebuffer:null;fe.bindFramebuffer(G.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(I,$,ne,ie,Q,be,Ce,Ue=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=U.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe)if($>=0&&$<=I.width-ie&&ne>=0&&ne<=I.height-Q){fe.bindFramebuffer(G.FRAMEBUFFER,Pe);let We=I.textures[Ue],qe=We.format,Ve=We.type;if(!Te.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,rt),G.bufferData(G.PIXEL_PACK_BUFFER,be.byteLength,G.STREAM_READ),I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ue),G.readPixels($,ne,ie,Q,Be.convert(qe),Be.convert(Ve),0);let mt=b!==null?U.get(b).__webglFramebuffer:null;fe.bindFramebuffer(G.FRAMEBUFFER,mt);let It=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await If(G,It,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,rt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,be),G.deleteBuffer(rt),G.deleteSync(It),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,ne=0){let ie=Math.pow(2,-ne),Q=Math.floor(I.image.width*ie),be=Math.floor(I.image.height*ie),Ce=$!==null?$.x:0,Ue=$!==null?$.y:0;W.setTexture2D(I,0),G.copyTexSubImage2D(G.TEXTURE_2D,ne,0,0,Ce,Ue,Q,be),fe.unbindTexture()};let Sp=G.createFramebuffer(),wp=G.createFramebuffer();this.copyTextureToTexture=function(I,$,ne=null,ie=null,Q=0,be=null){be===null&&(Q!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=Q,Q=0):be=0);let Ce,Ue,Pe,We,qe,Ve,rt,mt,It,Pt=I.isCompressedTexture?I.mipmaps[be]:I.image;if(ne!==null)Ce=ne.max.x-ne.min.x,Ue=ne.max.y-ne.min.y,Pe=ne.isBox3?ne.max.z-ne.min.z:1,We=ne.min.x,qe=ne.min.y,Ve=ne.isBox3?ne.min.z:0;else{let Sn=Math.pow(2,-Q);Ce=Math.floor(Pt.width*Sn),Ue=Math.floor(Pt.height*Sn),I.isDataArrayTexture?Pe=Pt.depth:I.isData3DTexture?Pe=Math.floor(Pt.depth*Sn):Pe=1,We=0,qe=0,Ve=0}ie!==null?(rt=ie.x,mt=ie.y,It=ie.z):(rt=0,mt=0,It=0);let gt=Be.convert($.format),Ge=Be.convert($.type),At;$.isData3DTexture?(W.setTexture3D($,0),At=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(W.setTexture2DArray($,0),At=G.TEXTURE_2D_ARRAY):(W.setTexture2D($,0),At=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let lt=G.getParameter(G.UNPACK_ROW_LENGTH),gn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Cs=G.getParameter(G.UNPACK_SKIP_PIXELS),xn=G.getParameter(G.UNPACK_SKIP_ROWS),wr=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Pt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,We),G.pixelStorei(G.UNPACK_SKIP_ROWS,qe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ve);let Et=I.isDataArrayTexture||I.isData3DTexture,un=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let Sn=U.get(I),Jt=U.get($),hn=U.get(Sn.__renderTarget),Lc=U.get(Jt.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,hn.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Lc.__webglFramebuffer);for(let Yi=0;Yi<Pe;Yi++)Et&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,U.get(I).__webglTexture,Q,Ve+Yi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,U.get($).__webglTexture,be,It+Yi)),G.blitFramebuffer(We,qe,Ce,Ue,rt,mt,Ce,Ue,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||U.has(I)){let Sn=U.get(I),Jt=U.get($);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Sp),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,wp);for(let hn=0;hn<Pe;hn++)Et?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Sn.__webglTexture,Q,Ve+hn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Sn.__webglTexture,Q),un?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.__webglTexture,be,It+hn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Jt.__webglTexture,be),Q!==0?G.blitFramebuffer(We,qe,Ce,Ue,rt,mt,Ce,Ue,G.COLOR_BUFFER_BIT,G.NEAREST):un?G.copyTexSubImage3D(At,be,rt,mt,It+hn,We,qe,Ce,Ue):G.copyTexSubImage2D(At,be,rt,mt,We,qe,Ce,Ue);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else un?I.isDataTexture||I.isData3DTexture?G.texSubImage3D(At,be,rt,mt,It,Ce,Ue,Pe,gt,Ge,Pt.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(At,be,rt,mt,It,Ce,Ue,Pe,gt,Pt.data):G.texSubImage3D(At,be,rt,mt,It,Ce,Ue,Pe,gt,Ge,Pt):I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,be,rt,mt,Ce,Ue,gt,Ge,Pt.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,be,rt,mt,Pt.width,Pt.height,gt,Pt.data):G.texSubImage2D(G.TEXTURE_2D,be,rt,mt,Ce,Ue,gt,Ge,Pt);G.pixelStorei(G.UNPACK_ROW_LENGTH,lt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,gn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Cs),G.pixelStorei(G.UNPACK_SKIP_ROWS,xn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,wr),be===0&&$.generateMipmaps&&G.generateMipmap(At),fe.unbindTexture()},this.initRenderTarget=function(I){U.get(I).__webglFramebuffer===void 0&&W.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?W.setTextureCube(I,0):I.isData3DTexture?W.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?W.setTexture2DArray(I,0):W.setTexture2D(I,0),fe.unbindTexture()},this.resetState=function(){R=0,T=0,b=null,fe.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var ad=`
uniform sampler2D movingMap;
float occluder(vec3 heights,float y,float bias,float falloff){
  float coverage=heights.b;
  vec2 h=heights.rg*(3./max(.001,coverage));
  float gap=max(0.,3.-h.g-y);
  return coverage*smoothstep(bias,2.5*bias,h.r-y)*exp2(-gap*falloff);
}
float movingShade(vec3 p,vec3 n){
  vec2 uv=vec2(.5)+(p.xz-vec2(.84,.16))*vec2(.0625,-.25);
  float level=log2(float(textureSize(movingMap,0).x)/1024.);
  float bias=.009+.016*(1.-n.y);
  // Tight contact around rims and wheels, wider penumbra as the prop rises.
  float fine=occluder(textureLod(movingMap,uv,level+.3).rgb,p.y,bias,13.);
  float mid=occluder(textureLod(movingMap,uv,level+2.).rgb,p.y,bias*1.8,5.);
  float wide=occluder(textureLod(movingMap,uv,level+3.35).rgb,p.y,bias*3.,2.);
  return 1.-smoothstep(.24,.84,n.y)*(.21*fine+.27*mid+.30*wide);
}
`;function cd(s,e,t){let n=t?1024:2048,i=new Yt(n,n/4,{depthBuffer:!1,generateMipmaps:!0,minFilter:sn});e.u.movingMap.value=i.texture;let r=new ss;r.background=new Re(0);let o=new vi(-8,8,2,-2,0,3);o.position.set(.84,3,.16),o.rotation.x=-Math.PI/2;let a=new ct({side:Tt,depthWrite:!1,depthTest:!1,blending:_a,blendEquation:ya,blendSrc:co,blendDst:co,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`void main(){
      gl_FragColor=vec4(1.-gl_FragCoord.z,gl_FragCoord.z,1.,1.);
    }`}),c=[];for(let[h,d]of e.groups)if(/^(fridge|freezer|drawer:.+|lift|pillow:.+|ball|chair|bathDoor|closet[LR]|shower)$/.test(h))for(let f of d.children){if(!f.isMesh||f.userData.flag!=="opaque")continue;let m=new Ke(f.geometry,a);m.matrixAutoUpdate=!1,r.add(m),c.push({group:d,source:f,proxy:m,version:-1})}let l=-1,u=new Le;return h=>{if(t&&h-l<1/35)return;let d=!1;for(let m of c){let{group:x,source:g,proxy:p}=m;x.updateMatrix(),g.updateMatrix(),u.multiplyMatrices(x.matrix,g.matrix);let y=g.geometry.attributes.position.version;m.version===y&&u.elements.every((v,S)=>Math.abs(v-p.matrix.elements[S])<5e-4)||(m.version=y,p.matrix.copy(u),p.matrixWorldNeedsUpdate=!0,d=!0)}if(!d)return;let f=s.getRenderTarget();s.setRenderTarget(i),s.render(r,o),s.setRenderTarget(f),l=h}}var ld=`
float shaft(vec3 a, vec3 inv, float y0, float y1, float z0, float z1){
  vec3 s=(vec3(0.,y0,z0)-a)*inv;
  vec3 e=(vec3(3.94,y1,z1)-a)*inv;
  vec3 lo=min(s,e),hi=max(s,e);
  return max(0.,min(1.,min(hi.x,min(hi.y,hi.z)))-max(0.,max(lo.x,max(lo.y,lo.z))));
}
vec3 haze(vec3 p,vec3 v,bool west,vec2 edge,float power){
  float k=west?1.:-1.;
  vec3 d=vec3(1.,.36,west?-.665:.49);
  vec3 delta=p-cameraPosition;
  vec3 a=vec3(0.,cameraPosition.yz)+d*(west?cameraPosition.x+6.27:7.92-cameraPosition.x);
  vec3 ray=vec3(0.,delta.yz)+d*(k*delta.x);
  vec3 inv=1./(ray+vec3(1.e-7));
  float span=shaft(a,inv,west?1.19:.92,max(west?1.19:.92,edge.x-.032),west?-.91:-.99,west?-.37:-.39);
  span+=shaft(a,inv,.92,max(.92,edge.y-.032),west?.58:.49,west?1.18:1.09);
  float phase=pow(sat(dot(v,normalize(vec3(k,-d.yz)))),5.);
  return mix(vec3(1.,.84,.56),vec3(1.,.44,.17),dusk)*power*(.013+.044*phase)*min(3.,span*length(delta));
}
// Clip a segment against the four sides of a tapered projector beam.
vec3 beamCoord(vec3 p){
  vec3 q=p-vec3(5.344,.769,1.291);
  float z=-q.z/2.209;
  return vec3((q.xy-vec2(.022,1.257)*z)/vec2(.645,.363),z);
}
vec3 cinema(vec3 p,vec3 c,vec3 n,vec3 v){
  vec3 a=beamCoord(cameraPosition),b=beamCoord(p);
  vec3 result=vec3(0.);
  float flicker=.79+.108*sin(time*7.)+.065*sin(time*15.);
  if(b.z>.01 && b.z<=1.004){
    vec2 uv=.5+.5*b.xy/b.z;
    vec2 border=.5-abs(uv-.5);
    float mask=smoothstep(.0,.004,min(border.x,border.y));
    if(mask>0.){
      vec3 frame=texture2D(film,uv).rgb;
      result+=c*(pow(frame,vec3(2.2))*1.84+vec3(.022,.019,.015))*mask*abs(n.z);
    }
  }
  vec4 start=a.zzzz+vec4(a.xy,-a.xy);
  vec4 finish=b.zzzz+vec4(b.xy,-b.xy);
  vec4 ds=finish-start;
  vec4 cut=-start/(ds+vec4(1.e-7));
  vec4 lo=mix(vec4(0.),cut,step(vec4(0.),ds));
  vec4 hi=mix(cut,vec4(1.),step(vec4(0.),ds));
  float enter=max(max(lo.x,lo.y),max(lo.z,lo.w));
  float exitAt=min(min(hi.x,hi.y),min(hi.z,hi.w));
  // Stop the cone at the wall, including for rays reflected in the closet.
  float farEnd=(1.-a.z)/(b.z-a.z+1.e-7);
  if(b.z>a.z)exitAt=min(exitAt,farEnd);else enter=max(enter,farEnd);
  float volume=max(0.,exitAt-enter)*length(cameraPosition-p);
  vec3 warm=vec3(1.,.254,.051)*flicker;
  if(volume>.0001){
    vec3 inside=mix(a,b,(enter+exitAt)*.5);
    vec2 uv=.5+.5*inside.xy/max(.001,inside.z);
    vec3 tint=texture2D(film,uv).rgb+texture2D(film,uv+vec2(.022,.038)).rgb;
    result+=(warm*.52+tint*.24)*volume*(.032+.15*pow(sat(dot(v,vec3(.0,.495,-.869))),8.));
  }
  result+=warm*c*.24*exp(-1.31*d2(p-vec3(5.366,2.026,-.907)));
  return result*projector;
}
`;function ud(s,e,t){let n=new at,i=new Float32Array((t?1300:2800)*3),r=7;function o(){return r=r*16807%2147483647,r/2147483647}for(let l=0;l<i.length;l+=3)i[l]=(l%2?-6.21:4.03)+3.78*o(),i[l+1]=2.55*o(),i[l+2]=2.82*o()-1.21;n.setAttribute("position",new He(i,3));let a=new ct({transparent:!0,depthWrite:!1,blending:hs,uniforms:{time:e.time,day:e.day,dusk:e.dusk,solar:e.solar,blinds:e.blinds,projector:e.projector,air:e.air},vertexShader:`
      uniform float time,day,dusk,projector,air;
      uniform vec4 blinds;
      uniform vec2 solar;
      varying vec4 scattering;
      void main(){
        float seed=float(gl_VertexID);
        float t=time*(.19+.14*fract(seed*.173)) + seed;
        vec3 p=position+vec3(.058*cos(t),.09*sin(t*.83),.1*sin(.43*t))*min(2.,.83+air);
        bool west=p.x<0.;
        float dist=west?p.x+6.27:7.92-p.x;
        float h=p.y+dist*.36;
        float z=p.z+dist*(west?-.665:.49);
        bool north=z<0.;
        float gate=west?(north?blinds.x:blinds.y):(north?blinds.z:blinds.w);
        float lo=(north&&west)?1.15:.88;
        float high=lo+clamp((gate-.12)/.92,0.,1.)*(2.43-lo);
        float dz=abs(z-(west?(north?-.64:.88):(north?-.69:.79)));
        float shaft=(1.-smoothstep(.21,.32,dz))*smoothstep(lo,lo+.07,h)*(1.-smoothstep(high-.07,high,h));
        float beam=shaft*(day*(west?solar.x:solar.y)+(west?.92:.09)*dusk);
        float q=(1.291-p.z)/2.209;
        vec2 st=abs((p.xy-vec2(5.344,.769)-q*vec2(.022,1.257))/vec2(.645,.363));
        float film=(1.-smoothstep(q-.06,q,max(st.x,st.y)))*projector;
        vec4 view=modelViewMatrix*vec4(p,1.);
        float fade=smoothstep(.12,.6,-view.z)*(1.-smoothstep(2.7,5.2,-view.z));
        scattering=vec4(1.,.864-.39*dusk-.47*film,.61-.31*dusk-.41*film,
          (.17*beam+.30*film)*fade*(.74+.26*sin(t*4.4)));
        gl_PointSize=clamp(2.4/max(.02,-view.z),1.5,4.);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying vec4 scattering;
      void main(){
        vec2 c=gl_PointCoord*2.-1.;
        gl_FragColor=vec4(scattering.rgb,scattering.a*(1.-smoothstep(.02,1.,dot(c,c))));
      }`}),c=new bn(n,a);return s.add(c),l=>{c.visible=(l<-1.9||l>3.1)&&e.day.value+e.dusk.value+e.projector.value>.05}}var s_=`
attribute vec2 island;
attribute vec3 paint, finish, transport, visibility;
varying vec3 P,N,base,params,sky,shade;
varying vec2 st,bake;
uniform float time,air;
uniform vec3 breeze;
void main() {
  vec4 world=modelMatrix*vec4(position,1.);
  P=world.xyz;
  N=normalize(mat3(modelMatrix)*normal);
  base=paint*paint;
  params=finish;
  sky=transport;
  shade=visibility;
  st=uv;
  bake=island;
  if(finish.b>.5){
    float motion=air+(P.x<0.?breeze.x:P.x<4.?breeze.y:breeze.z);
    P.x+=.006*motion*sin(time*1.6+P.y*3.+P.z*4.);
    P.z+=.004*motion*sin(time*1.21+P.x*2.);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,r_=`
varying vec3 P,N,base,params,sky,shade;
varying vec2 st,bake;
uniform sampler2D surface, sunlight, shadows;
uniform highp sampler3D ceilingMap, lampMap, coreMap, skyMap, tintMap;
uniform vec3 tvLight;
uniform vec2 solar;
uniform float relief,capture;
uniform samplerCube roomImage;
uniform vec4 bounds;
uniform vec3 origin;
uniform float glow,alpha,day,dusk,time,monitors,outside,fire,fridge;
uniform vec2 hue;
uniform vec4 candles[2];
uniform vec4 blinds, switches, lamps;
uniform vec3 extra;
uniform sampler2D film,floodMap;
uniform vec4 floodGrid;
uniform float submerged;
uniform float projector;
uniform vec2 cloud;
float sat(float x){return clamp(x,0.,1.);}
float d2(vec3 a){return dot(a,a);}
vec3 finishColor(vec3 col){
  col=max(col,vec3(0.0));
  float peak=max(max(col.r,col.g),col.b);
  if(peak>.52){
    float mapped=1.-.48/(1.+(peak-.52)/.48);
    col=mix(col*mapped/peak,vec3(mapped),.32*smoothstep(.76,2.4,peak));
  }
  return col;
}
vec3 direct(vec3 p,vec3 n,vec3 v,vec3 albedo,float visibility,float power,float r,float metal){
  vec3 L=p-P;
  float dd=dot(L,L);
  L*=inversesqrt(max(.0001,dd));
  float diffuse=max(0.,dot(n,L));
  float gloss=mix(115.,6.,r);
  float spec=pow(max(0.,dot(n,normalize(v+L))),gloss)*(1.-r);
  float falloff=power*(.085+.915*visibility)/(1.+dd*.64);
  return (albedo*(diffuse+.05)*(1.-metal*.58)+mix(vec3(.17),albedo,metal)*spec*3.)*falloff;
}
${ad}
${ld}
void main(){
  vec3 c=base;
  #ifdef TEXTURED
    c*=texture2D(surface,st).rgb;
  #endif
  vec3 n=normalize(N);
  vec3 v=normalize(cameraPosition-P);
  if(dot(v,n)<0.)n=-n;
  #ifdef TEXTURED
    // Convert luminance gradients into a small physical height in metres.
    vec3 dx=dFdx(P),dy=dFdy(P);
    vec3 a=cross(dy,n),b=cross(n,dx);
    float height=dot(c,vec3(.24,.62,.14));
    float jac=dot(dx,a);
    vec3 slope=sign(jac)*(dFdx(height)*a+dFdy(height)*b)/max(1.e-9,abs(jac));
    n=normalize(n-relief*slope/(1.+3.*relief*length(slope)));
  #endif
  float r=params.x,m=params.y;
  vec3 env=sky,vis=shade;
  if(bake.x>0.00001){
    env=texture2D(sunlight,bake).rgb;
    vis=texture2D(shadows,bake).rgb;
  }
  float ao=clamp(env.x,.14,1.);
  vec3 warm=vec3(1.,.706,.428);
  vec3 cool=mix(vec3(.73,.864,1.),vec3(1.,.59,.34),dusk);
  float sun=day*cloud.x*(P.x<0.?solar.x:solar.y);
  vec3 light=vec3(0.);
  vec3 q=reflect(-v,n);
  if(outside>.5){
    float skyLight=(.24+.50*max(0.,dot(n,normalize(vec3(.56,.83,.27))))+.52*sat(n.y*.6+.45));
    light=c*(vec3(.043,.068,.13)+cool*(2.26*day+.56*dusk)*skyLight)+glow*vec3(1.2,.65,.23);
    light=mix(light,vec3(.56,.74,.89)*(.06+1.10*day),smoothstep(6.,31.,abs(P.x))*.8);
  } else {
    bool living=P.x < -3.48;
    bool kitchen=!living && P.x<-.79;
    bool bathroom=P.x>=-.79 && P.x<1.5 && P.z<.275;
    bool hall=P.x>=-.79 && P.x<1.5 && P.z>=.275;
    bool office=P.x>=1.5 && P.x<4.;
    bool bed=P.x>=4.;
    vec3 lamp=vec3(7.61,1.02,1.45);
    vec3 bulb=vec3(6.2,2.31,.25);
    float ceiling=switches.z,task=lamps.z;
    if(living){bulb=vec3(-4.75,2.31,.2);lamp=vec3(-5.806,1.39,1.431);ceiling=switches.x;task=lamps.x;}
    if(kitchen){
      bulb=vec3(-2.05,2.48,-.15);
      lamp=P.z>-.6&&P.x > -1.65?vec3(-1.23,1.434,P.z):vec3(clamp(P.x,-2.73,-1.2),1.434,-.92);
      ceiling=switches.w;task=lamps.w;
    }
    if(hall){bulb=vec3(.58,1.68,.52);ceiling=extra.y;task=0.;}
    if(bathroom){bulb=vec3(.25,1.98,-.96);ceiling=extra.x;task=0.;}
    if(office){bulb=vec3(2.76,2.31,-.10);lamp=vec3(1.75,1.495,-1.122);ceiling=switches.y;task=lamps.y;}
    vec2 gates=P.x<0.?blinds.xy:blinds.zw;
    float through=dot(gates,vec2(.5));
    float distanceWindow=P.x<0.?abs(P.x+6.155):abs(7.804-P.x);
    vec3 window=vec3(P.x<0.?-6.17:7.81,1.79,.1);
    float skylight=(.18+.82*vis.b)*through*exp(-.46*distanceWindow);
    // Offset into free space to avoid filtering through the wall.
    vec3 grid=(P+.103*n+vec3(6.25,.05,1.45))/vec3(14.2,3.,3.2);
    vec4 mainT=texture(ceilingMap,grid);
    vec4 taskT=texture(lampMap,grid);
    vec4 coreT=texture(coreMap,grid);
    vec4 skyT=texture(skyMap,grid);
    vec3 tint=texture(tintMap,grid).rgb*1.9922;
    vec3 colorBleed=mix(vec3(1.),tint,.53);
    float artificial=dot(mainT*mainT,switches)+dot(taskT*taskT,lamps)+dot(coreT.xy*coreT.xy,extra.xy);
    float whiteLight=dot(coreT.zw*coreT.zw,vec2(extra.z,monitors));
    float scatteredSky=dot(skyT*skyT,blinds);
    float bounce=artificial+whiteLight;
    vec3 indirect=vec3(.011,.015,.029)+cool*(.058*day+.12*dusk+.14*day*through)*exp(-.36*distanceWindow);
    indirect+=colorBleed*(artificial*vec3(.81,.648,.485)+whiteLight*vec3(.72,.85,1.)
                        +scatteredSky*cool*(day*1.32+.74*dusk+.055));
    indirect+=vec3(.043,.037,.032)*bounce/(.05+bounce);
    vec3 key=direct(bulb,n,v,c,vis.x,ceiling*1.61,r,m);
    vec3 taskLight=direct(lamp,n,v,c,vis.y,task*(kitchen?1.24:1.61),r,m);
    if(P.x> -4.25 && P.x< -2.64){
      float k=smoothstep(-4.25,-2.64,P.x);
      vec3 kLamp=vec3(-2.73,1.434,-.92);
      vec3 lLamp=vec3(-5.806,1.39,1.431);
      key=mix(direct(vec3(-4.75,2.31,.2),n,v,c,vis.x,switches.x*1.61,r,m),
              direct(vec3(-2.05,2.48,-.15),n,v,c,vis.x,switches.w*1.61,r,m),k);
      taskLight=mix(direct(lLamp,n,v,c,vis.y,lamps.x*1.61,r,m),
                direct(kLamp,n,v,c,vis.y,lamps.w*1.24,r,m),k);
    }
    light=(c*indirect+key*mix(warm,vec3(1.),.26)+taskLight*warm)*ao;
    light+=cool*direct(window,n,v,c,1.,skylight*(day*4.52+dusk*1.43+.14),r,m)*ao;
    // The sun atlas already includes the sashes. Project each moving blind onto
    // its own shaft of afternoon light, with a penumbra that widens with distance.
    bool west=P.x<0.;
    float h=P.y+.36*(distanceWindow+.115);
    vec2 opening=clamp((gates-.12)/.92,0.,1.);
    vec2 edge=(west?vec2(1.15,.88):vec2(.88))+(west?vec2(1.30,1.57):vec2(1.54))*opening;
    float penumbra=.011+.023*distanceWindow;
    vec2 exposed=1.-smoothstep(edge-penumbra,edge+penumbra,vec2(h));
    // Narrow gaps in the slats cast stripes that fade as the penumbra widens.
    float gap=1.-smoothstep(.12,1.4,distanceWindow);
    float slat=.18+.23*gap*cos((h-2.45)*241.66);
    vec2 beam=env.gb*mix(slat*gates,vec2(1.),exposed);
    light+=c*dot(beam,vec2(1.))*(3.15*sun+(west?1.72:.18)*dusk)*mix(vec3(1.,.864,.604),vec3(1.,.38,.12),dusk);
    // A translucent drum throws two broad warm lobes onto the wall and ceiling.
    if((living||office||bed)&&task>.01){
      vec3 dl=P-lamp;
      float cone=smoothstep(.15,.95,abs(normalize(dl+1.e-6).y));
      light+=c*task*vec3(1.,.57,.204)*(.19+1.02*cone)*exp(-2.75*length(dl))*ao;
    }
    if(living){
      vec3 screen=vec3(-5.38,1.,-.69);
      light+=direct(screen,n,v,c,1.,1.18,r,m)*tvLight*ao*smoothstep(-.82,-.59,P.z);
    }
    if(office){
      vec3 mood=mix(vec3(1.,.20,.044),vec3(.22,.37,1.),.48+.4*sin(time*.16));
      // Each bar behind the monitors lights its own half of the wall.
      light+=c*mood*.75*(hue.x*exp(-4.8*d2(P-vec3(2.61,.99,-1.31)))+hue.y*exp(-4.8*d2(P-vec3(3.16,.99,-1.31))))*ao;
      light+=direct(vec3(2.78,1.,-.85),n,v,c,1.,monitors*.38,r,m)*vec3(.66,.81,1.);
      light+=direct(vec3(3.5,.89,-.72),n,v,c,1.,extra.z*.48,r,m);
    }
    // Candle flames: a small warm point that only reaches the nearby furniture.
    for(int i=0;i<2;i++){
      vec4 k=candles[i];
      if(k.w<.002)continue;
      vec3 L=k.xyz-P;
      float dd=dot(L,L);
      float facing=.3+.7*max(0.,dot(n,L*inversesqrt(max(dd,1e-6))));
      light+=c*vec3(1.,.5,.17)*k.w*facing*.016/(dd+.004)*max(0.,1.-dd*.25);
    }
    if(kitchen){
      light+=c*vec3(.25,.45,1.)*fire*1.5*exp(-16.*d2(P-vec3(-2.16,1.,-1.)));
      light+=c*vec3(.84,.93,1.)*fridge*1.8*exp(-3.*d2(P-vec3(-3.18,1.1,-.75)));
    }
    float fres=pow(1.-sat(dot(n,v)),4.);
    vec3 specLight=vec3(.25,.30,.37)*(.12+min(.84,bounce*1.7)+day*.55)*(.22+sat(.5+.5*q.y));
    float ray=(window.x-P.x)/(abs(q.x)<.001?.001:q.x);
    vec3 ref=P+q*ray;
    float win=1.-smoothstep(.3,.31+r*1.35,abs(abs(ref.z-.075)-.725));
    win*=1.-smoothstep(.64,.65+r*1.55,abs(ref.y-1.69));
    if(ray>0.)specLight+=cool*win*(day*1.5+.085)*through*exp(-.20*ray);
    light+=specLight*(m*.77+fres*.26+.032)*(1.-r*.81)*ao;
    if(capture>.5 && (m>.25||r<.48||P.y<.012)){
      vec3 lo=vec3(bounds.x,0.,bounds.z),hi=vec3(bounds.y,2.815,bounds.w);
      vec3 plane=mix(lo,hi,step(vec3(0.),q));
      vec3 travel=(plane-P)/(q+1e-6);
      float dist=min(min(travel.x,travel.y),travel.z);
      vec3 dir=P+q*max(dist,0.)-origin;
      float rough=P.y<.012?.41:r;
      vec3 local=textureLod(roomImage,dir,rough*rough*6.5+.35).rgb;
      float fade=smoothstep(-.55,.18,min(min(P.x-lo.x,hi.x-P.x),min(P.z-lo.z,hi.z-P.z)));
      light+=local*(mix(vec3(.038+.17*fres),c*.9,m))*(1.-.53*rough)*ao*fade;
    }
    #ifdef TEXTILE
      // Soft retroreflection from the tips of the fibres at grazing angles.
      light+=sqrt(max(vec3(0.),c))*indirect*pow(1.-sat(dot(n,v)),3.)*.45*ao;
    #endif
    if(n.y>.24)light*=movingShade(P,n);
    if(projector>.002 && max(cameraPosition.x,P.x)>4.66){
      light+=cinema(P,c,n,v);
    }
    float sunPower=sun+(west?.98:.06)*dusk;
    if(distanceWindow<5. && sunPower>.01)light+=haze(P,v,west,edge,sunPower);
    #ifdef SHADE
      light+=c*glow*vec3(1.73,1.16,.61)*(.58+.83*sin(3.14159*st.y));
    #else
      light+=c*glow;
    #endif
    if(floodGrid.w>.5){
      ivec2 cell=ivec2((P.xz-floodGrid.xy)*floodGrid.z+.5);
      float h=texelFetch(floodMap,clamp(cell,ivec2(0),textureSize(floodMap,0)-1),0).r;
      float depth=max(0.,h-P.y);
      float under=smoothstep(0.,.031,depth);
      if(under>0.){
        vec2 ca=P.xz*10.+P.y*vec2(4.,8.)+time*.61;
        ca+=.64*sin(ca.yx*1.83+vec2(time*.97,-time*.74));
        float folds=sin(ca.x)+sin(ca.y)+.43*cos(dot(ca,vec2(1.2,-1.3))+time);
        float lace=exp(-abs(folds)*7.);
        light*=mix(vec3(1.),vec3(.64,.91,.97)+lace*vec3(.3,.57,.55),under);
      }
      float scatter=submerged*(1.-exp(-length(P-cameraPosition)*.42));
      vec3 tint=vec3(.011,.175,.216)*(.064+day*.58+dusk*.17+min(.67,bounce*2.));
      light=mix(light*mix(vec3(1.),vec3(.48,.84,.96),submerged),tint,scatter);
    }
    light*=vec3(.748,.753,.767);
  }
  gl_FragColor=vec4(finishColor(light),alpha);
  #include <colorspace_fragment>
}`;function hd(s){let e=r=>({value:r}),t={floodMap:null,floodGrid:new Xe,submerged:0,roomImage:null,capture:0,bounds:new Xe,origin:new V,ceilingMap:s.get("overhead"),lampMap:s.get("task"),coreMap:s.get("interior"),tintMap:s.get("bleed"),skyMap:s.get("sky"),solar:new ze(1,.5),tvLight:new Re(0),movingMap:null,film:null,projector:0,breeze:new V,time:0,day:1,dusk:0,air:1,fire:0,fridge:0,monitors:1,hue:new ze(1,1),candles:[new Xe,new Xe],switches:new Xe(1,1,1,0),lamps:new Xe(1,1,1,1),extra:new V(1,1,1),blinds:new Xe(.46,1,.18,.21),cloud:new ze(.92,1),sunlight:s.get("sun.jpg"),shadows:s.get("shade.jpg")},n=Object.fromEntries(Object.entries(t).map(([r,o])=>[r,e(o)]));function i(r,o,a){let c=a==="glass",l={"burgundy.webp":.0013,"corduroy.webp":.0021,"oak.webp":.0015,"walnut.webp":.0013,"duvet.webp":.0023,"olive.webp":.0018,"rattan.webp":.0015,"brick.webp":.002,"tile.webp":8e-4,"art-kilim_rug.webp":.0013}[o]||0,u=o?{TEXTURED:1}:{};o==="sticker_linen.webp"&&(u.SHADE=1),(["duvet.webp","corduroy.webp","burgundy.webp","olive.webp","heather.webp"].includes(o)||o.endsWith("_flannel.webp"))&&(u.TEXTILE=1);let h=new ct({vertexShader:s_,fragmentShader:r_,side:Tt,transparent:c,depthWrite:!c,defines:u,uniforms:{...n,relief:e(l),surface:e(s.get(o)),alpha:e(c?.21:1),outside:e(+(r==="outside")),glow:e(0)}});return c&&(h.forceSinglePass=!0),h}return{u:n,paint:i}}var dd=s=>"./assets/"+s+"?v=10";async function pd(s){let e=await fetch(dd(s));if(!e.ok)throw new Error(s+" "+e.status);return e}async function fd(s){let e=await pd(s);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function md(s,e){let t=new Map,n=new Map,i=new Map,r=new cs,o=fd("flat.bin"),a=fd("bounce.bin"),[c,l]=await Promise.all(["flat.json","survey.json"].map(async v=>(await pd(v)).json())),u=new Set(["sun.jpg","shade.jpg",...c.batches.map(v=>v[2]).filter(Boolean)]),h=Promise.all([...u].map(async v=>{let S=await r.loadAsync(dd(v));v.endsWith(".jpg")?S.flipY=!1:(S.colorSpace=vt,S.wrapS=S.wrapT=Yn,S.anisotropy=4),t.set(v,S),e(.12+.52*t.size/u.size)})),[d,f]=await Promise.all([o,a,h]),m=4260*32*4;if(f.byteLength!==5*m)throw new Error("Bad light volume");for(let[v,S]of["overhead","task","interior","sky","bleed"].entries()){let A=new Ks(new Uint8Array(f,v*m,m),142,30,32);A.format=rn,A.minFilter=A.magFilter=bt,A.needsUpdate=!0,t.set(S,A)}e(.7);let{u:x,paint:g}=hd(t),p=0;function y(v,S,A=1){let w=new v(S*A),E=new Uint8Array(w.buffer),R=A*v.BYTES_PER_ELEMENT,T=new Uint8Array(d,p,E.length);p+=E.length;let b=0;for(let P=0;P<R;P++)for(let F=P;F<E.length;F+=R)E[F]=T[b++];for(let P=A;P<w.length;P++)w[P]+=w[P-A];return w}for(let[v,S,A,w,E,R,T,b]of c.batches){let P=new at,F=y(Uint16Array,E,3),D=new Float32Array(3*E);for(let X=0;X<D.length;X++)D[X]=T[X%3]+b[X%3]*F[X]/65535;P.setAttribute("position",new He(D,3)),P.setAttribute("normal",new He(y(Int8Array,E,3),3,!0));let N=y(Uint16Array,E,2);P.setAttribute("uv",new Vr(N,2)),P.setAttribute("island",new He(y(Uint16Array,E,2),2,!0));let H=new Ni(y(Uint8Array,E,12),12);["paint","finish","transport","visibility"].forEach((X,Z)=>{P.setAttribute(X,new Fi(H,3,Z*3,!0))}),P.setIndex(new He(y(E<65536?Uint16Array:Uint32Array,R),1)),P.computeBoundingSphere();let L=new Ke(P,g(v,A,w));L.name=S,L.userData={file:A,flag:w,zone:v};let k=S?n:i,O=S||v;if(!k.has(O)){let X=new Vt;X.name=O,k.set(O,X),s.add(X)}k.get(O).add(L)}if(p!==d.byteLength)throw new Error("Mismatched geometry index");for(let[v,S]of n){c.pivots[v]?S.position.fromArray(c.pivots[v]):new it().setFromObject(S).getCenter(S.position);for(let A of S.children)A.position.copy(S.position).negate();S.userData.origin=S.position.clone()}return s.updateMatrixWorld(),{groups:n,rooms:i,u:x,survey:l}}function gd(s,e,t,n,i){let r=()=>new Qs(i?96:192,{generateMipmaps:!0,minFilter:sn,magFilter:bt}),o=r(),a=r(),c=new $s(.055,44,a);c.coordinateSystem=s.coordinateSystem,c.updateCoordinateSystem();for(let g of c.children)g.userData.reflection=!0;let l=[[-6.16,-3.5,-1.34,1.6,-4.8,1.38,.2],[-3.5,-.8,-1.33,1.52,-2.11,1.38,.06],[-.72,1.41,-1.2,.25,.14,1.36,-.26],[-.82,1.48,.28,1.26,.68,1.41,.87],[1.48,4,-1.35,1.26,2.55,1.48,.27],[4,7.8,-.93,1.63,6.25,1.46,.05]],u=0,h="",d="",f=null,m=!1,x=-1;return(g,p)=>{let{x:y,z:v}=t.position,S=y<-3.5?0:y<-.79?1:y<1.48?v<.28?2:3:y<4?4:5,A=l[S],w=[S,Math.round(8*n.day.value),Math.round(8*n.dusk.value),...Object.values(p.lights),...Object.values(p.lamps),p.monitors,p.hues.L,p.hues.R,...p.candles.list.map(R=>R.on),p.screens.getMode(),p.projector,...p.drawers,p.lift,p.fridge,p.freezer,p.shower,p.bathDoor,p.closetL,p.closetR,...Object.values(p.blinds)].join("/");if(d!==w&&(u=0,d=w,x=g,(!p.anyLight()||f!==A)&&(n.capture.value=0)),!u){if(h===w){n.capture.value=1;return}if(g-x<(m?.29:.09))return;f=A,c.position.set(...f.slice(4)),c.updateMatrixWorld(!0)}let E=n.capture.value;n.capture.value=0,a.texture.generateMipmaps=u===5,s.setRenderTarget(a,u),s.render(e,c.children[u]),s.setRenderTarget(null),n.capture.value=E,++u===6&&([o,a]=[a,o],n.roomImage.value=o.texture,n.capture.value=1,n.origin.value.copy(c.position),n.bounds.value.set(...f.slice(0,4)),u=0,m=!0,h=d)}}var o_=[["x",-.8,-1.41,.29],["x",1.51,-1.32,.29],["z",.28,-.73,-.6],["z",.28,.04,1.46],["x",4,-1.42,.42],["x",4,1.22,1.7],["x",4.6,-1,.42],["z",.4,4.06,4.53]],a_=[[-6.16,-.96,-.32,1.12],[-6.16,.53,1.23,.85],[7.81,-1.04,-.34,.85],[7.81,.44,1.14,.85]].map(([s,e,t,n])=>new it(new V(s-.12,n-.05,e-.05),new V(s+.12,2.53,t+.05)));function c_(s,e,t){let{min:n,max:i}=s;for(let[r,o,a,c]of o_){let l=o-e[r];if(Math.abs(l)<t||(l>0?n[r]<=o:i[r]>=o))continue;let u=l/(n[r]-e[r]),h=l/(i[r]-e[r]),d=r==="x"?"z":"x",f=e[d],m=n[d]-f,x=i[d]-f;if(f+Math.min(m*u,m*h)<=a||f+Math.max(x*u,x*h)>=c)continue;let g=n.y-e.y,p=i.y-e.y;if(e.y+Math.min(g*u,g*h)>.01&&e.y+Math.max(p*u,p*h)<2.805)return!0}return!1}function l_(s){let{index:e,attributes:{position:t}}=s,n=e.count>9e4?3750:e.count,i=[],r=e.array,o=t.array;for(let a=0;a<e.count;a+=n){let c=Math.min(n,e.count-a),l=new it,{min:u,max:h}=l;for(let d=a;d<a+c;d++){let f=r[d]*3,m=o[f],x=o[f+1],g=o[f+2];u.x=Math.min(m,u.x),u.y=Math.min(x,u.y),u.z=Math.min(g,u.z),h.x=Math.max(m,h.x),h.y=Math.max(x,h.y),h.z=Math.max(g,h.z)}i.push({start:a,count:c,box:l.expandByScalar(.05)})}return i}function xd(s,e,t){let n=new zi,i=new Le,r=[];for(let[d,f]of t.rooms)if(d!=="shell")for(let m of f.children){let x=m.geometry;if(!x?.index||x.groups.length||m.material.transparent||Array.isArray(m.material)||x.attributes.position.isInterleavedBufferAttribute||x.attributes.position.itemSize!==3)continue;let g=l_(x),p=()=>({ranges:g.map(()=>({start:0,count:0,materialIndex:0})),groups:[]});r.push({mesh:m,zone:d,parts:g,main:p(),nested:p(),all:x.groups,material:[m.material]})}let o=[];for(let[d,f]of t.groups)d.startsWith("mirror:")&&o.push({mesh:f,box:new it().setFromObject(f).expandByScalar(.04)});let a=[],c=[];function l(){for(let d of a)d.visible=!0;for(let d of c)d.mesh.material=d.material[0],d.mesh.geometry.groups=d.all;a.length=c.length=0}let u=s.onBeforeRender,h=s.onAfterRender;s.onBeforeRender=function(d,f,m,x){l(),u.call(this,d,f,m,x);let g=m===e,p=m.userData.reflection===!0;if(!g&&!p||f.overrideMaterial)return;let y=m.position,v=m.projectionMatrix;n.setFromProjectionMatrix(i.multiplyMatrices(v,m.matrixWorldInverse),d.coordinateSystem);let S=g?.035+e.near*Math.hypot(1,1/v.elements[0],1/v.elements[5]):0,A=g?E=>n.intersectsBox(E)&&!c_(E,y,S):E=>n.intersectsBox(E),w=!g||y.x<-6.15+S||y.x>7.8-S||y.y<S||y.y>2.81-S||y.z<-1.35||y.z>1.63||a_.some(A);if(g)for(let E of o)E.mesh.visible&&!A(E.box)&&(E.mesh.visible=!1,a.push(E.mesh));for(let E of r){let{mesh:R,zone:T,parts:b}=E;if(!R.visible)continue;let{ranges:P,groups:F}=g?E.main:E.nested;if(F.length=0,T!=="outside"||w){let D=null;for(let N of b)A(N.box)&&((!D||N.start-D.start-D.count>3750)&&(D=P[F.length],D.start=N.start,D.count=0,F.push(D)),D.count=N.start+N.count-D.start)}F.length?(F.length>1||F[0].count!==R.geometry.index.count)&&(R.geometry.groups=F,R.material=E.material,c.push(E)):(R.visible=!1,a.push(R))}},s.onAfterRender=function(d,f,m){l(),h.call(this,d,f,m)}}var vd=.0025000000000000005,_s=1/60,{max:on,min:an,abs:tu,round:Si,floor:nu,sqrt:u_}=Math;function h_(s,e){if(s<-6.155||s>7.804)return 3;if(s<-.85){let t=an(1,on(0,(s+2.22)/.84)),n=s<-4.69?-1.343:s<-3.5?-.92:-1.333;return e<n||e>1.604-.342*t*t*(3-2*t)?3:s<-5.81&&e>-.28&&e<.6?.685:s>=-3.5&&e<-.68?s<-2.86?1.84:s>=-2.55&&s<-1.8?.965:.94:s>-1.47&&e<.34?.94:0}return s<1.54?e>1.262?3:e>.31?0:e>.24?s>-.58&&s<.01?.0165:3:e<-1.2||s<-.71||s>1.41?3:s>=.677?.4805:s>-.074&&s<.61&&e<-.68?.843:s>-.51&&s<-.09&&e<-.46?e<-.94?.84:.44:.004:s<3.96?e>1.262||e<-1.349?3:s<1.93&&e>-.71&&e<.32?.99:0:s<4.04?e>.44&&e<1.2?.008:3:e>1.628||e<(s<4.65?.44:s<7.56?-.918:-1.12)?3:s<4.61&&e>1.24?.54:s>4.66&&s<5.1&&e>1.36?.465:s>5.17&&s<5.67&&e>1.18?.58:0}function _d(){let s=()=>new Float32Array(19596),e=s(),t=s(),n=s(),i=s(),r=s(),o=s(),a=s(),c=[],l=[],u=[],h=[],d=Si((.25- -1.45)/.05);for(let D=0,N=0;D<69;D++)for(let H=0;H<284;H++,N++)if(e[N]=h_(-6.25+H*.05,-1.45+D*.05),e[N]!==3&&(c.push(N),e[N-1]<3&&l.push(N-1),e[N-284]<3)){let L=-6.25+H*.05;(D===d+1&&L>-.58&&L<.01?h:u).push(N-284)}let f=Uint16Array.from(c),m=Uint16Array.from(l),x=Uint16Array.from(u),g=Uint16Array.from(h),p=s(),y=0,v=!1,S=!1;function A(){y=0,v=S=!1,t.set(e);for(let D of[n,i,o,a,r,p])D.fill(0)}A();function w(D,N,H){if(!(H>0))return;let L=Si((D- -6.25)/.05),k=Si((N- -1.45)/.05);if(L<0||k<0||L>=284||k>=69)return;let O=k*284+L;if(e[O]===3)return;let X=0;for(let Z=0;Z<2;Z++)for(let q=-4;q<=4;q++)for(let te=-4;te<=4;te++){let se=17-te*te-q*q,re=O+q*284+te;se<=0||!(e[re]<=e[O]+.002)||(Z?p[re]+=H*se/(vd*X):X+=se)}v=S=!0}function E(D,N,H){let L=Si((D- -6.25)/.05),k=Si((N- -1.45)/.05);if(!v||!(H>0)||L<0||k<0||L>=284||k>=69)return 0;let O=e[k*284+L],X=0;for(let Z=0;Z<2;Z++)for(let q=-3;q<=3;q++)for(let te=-3;te<=3;te++){let se=(k+q)*284+L+te;if(te*te+q*q>9||!(e[se]<3))continue;let re=t[se]-on(O,e[se]);re<=0||(Z?t[se]-=re*an(1,H/X):X+=re*vd)}return an(X,H)}function R(D,N,H){for(let L=0;L<D.length;L++){let k=D[L],O=k+N,X=t[k],Z=t[O],q=on(e[k],e[O]),te=on(X,Z)-q;if(te<=0){H[k]=0;continue}let se=X-Z,re=H[k]*.993+9.81*_s/.05*an(.25,te)*se;re=an(on(0,X-q)*.74,on(-on(0,Z-q)*.74,re)),H[k]=re;let oe=_s/.05*re;r[k]-=oe,r[O]+=oe}}function T(D){let N=an(1,tu(D)/1.52);for(let H=0;H<g.length;H++){let L=g[H],k=L+284,O=t[L]-t[k],X=on(t[L],t[k])-e[L],Z=an(X,.022+.018*X+.12*on(0,X-1.6)),q=Math.sign(O)*an(tu(O)*.74,.74*Z*u_(19.62*tu(O))),te=a[L]*.993+9.81*_s/.05*an(.25,X)*O,se=q+(te-q)*N,re=an(.74*(t[L]-e[L]),on(-.74*(t[k]-e[k]),se));a[L]=re,r[L]-=re*_s/.05,r[k]+=re*_s/.05}}function b(D,N=0){if(!v)return;y+=3*an(D,.25);let H=nu(y/_s);if(H){y-=H*_s;for(let L=0;L<H;L++){R(m,1,o),R(x,284,a),T(N);for(let k=0;k<f.length;k++){let O=f[k],X=S?p[O]/H:0;t[O]=an(2.65,on(e[O],t[O]+r[O]+X)),r[O]=0}}S&&(p.fill(0),S=!1);for(let L=0;L<f.length;L++){let k=f[L],O=t[k]-e[k],X=O>0?.5/on(.005,O):0;n[k]=(o[k]+o[k-1])*X,i[k]=(a[k]+a[k-284])*X}}}function P(D,N,H){let L=(D- -6.25)/.05,k=(N- -1.45)/.05,O=nu(L),X=nu(k),Z=0,q=0,te=0,se=0,re=0;if(v&&O>=0&&X>=0&&O<283&&X<68)for(let oe=0;oe<2;oe++)for(let Y=0;Y<2;Y++){let K=(X+oe)*284+O+Y;if(t[K]<=e[K])continue;let le=(Y?L-O:1-L+O)*(oe?k-X:1-k+X);Z+=le,q+=t[K]*le,re+=(t[K]-e[K])*le,te+=n[K]*le,se+=i[K]*le}return H.level=Z?q/Z:0,H.depth=Z?re/Z:0,H.vx=Z?te/Z:0,H.vz=Z?se/Z:0,H}function F(D,N,H){if(!v)return;let L=(D- -6.25)/.05,k=(N- -1.45)/.05;for(let O=on(0,Si(k)-3);O<=an(67,Si(k)+3);O++)for(let X=on(0,Si(L)-3);X<=an(282,Si(L)+3);X++){let Z=O*284+X,q=an(.25,t[Z]-e[Z]);if(q<=0)continue;let te=X-L,se=O-k,re=q*H*on(0,1-(te*te+se*se)/9);e[Z+1]<3&&(o[Z]+=re*(te+.5)),e[Z+284]<3&&(a[Z]+=re*(se+.5))}}return{nx:284,nz:69,step:.05,x0:-6.25,z0:-1.45,bed:e,level:t,vx:n,vz:i,add:w,remove:E,update:b,reset:A,sample:P,disturb:F,get wet(){return v}}}var wi=class s extends Ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new St;let n=this,i=t.color!==void 0?new Re(t.color):new Re(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new fn,h=new V,d=new V,f=new V,m=new Le,x=new V(0,0,-1),g=new Xe,p=new V,y=new V,v=new Xe,S=new Le,A=this.camera,w=new Yt(r,o,{samples:l,type:Vn}),E=new ct({name:c.name!==void 0?c.name:"unspecified",uniforms:lr.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=i,E.uniforms.textureMatrix.value=S,this.material=E,this.onBeforeRender=function(R,T,b){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),m.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),m.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),y.subVectors(d,x),y.reflect(h).negate(),y.add(d),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(h),A.lookAt(y),A.far=b.far,A.updateMatrixWorld(),A.projectionMatrix.copy(b.projectionMatrix),S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(A.projectionMatrix),S.multiply(A.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(A.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=A.projectionMatrix;v.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],v.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],v.z=-1,v.w=(1+F.elements[10])/F.elements[14],g.multiplyScalar(2/g.dot(v)),F.elements[2]=g.x,F.elements[6]=g.y,F.elements[10]=g.z+1-a,F.elements[14]=g.w,n.visible=!1;let D=R.getRenderTarget(),N=R.xr.enabled,H=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(w),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(T,A),R.xr.enabled=N,R.shadowMap.autoUpdate=H,R.setRenderTarget(D);let L=b.viewport;L!==void 0&&R.state.viewport(L),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};wi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var f_=`
  attribute vec2 current;
  attribute float depth;
  varying vec3 p;
  varying vec3 slope;
  varying float wet;
  uniform float clock;
  void main(){
    p=position;
    wet=depth;
    float speed=min(1.,length(current));
    vec2 k=vec2(9.7,7.9);
    float phase=dot(p.xz,k)-clock*3.8;
    float phase2=dot(p.xz,k.yx*vec2(-1.,1.6))+clock*4.6;
    float scale=smoothstep(.002,.06,depth)*(.0014+.0025*speed);
    p.y+=scale*(sin(phase)+.6*sin(phase2));
    slope=vec3(normal.x-scale*9.7*cos(phase),speed,normal.z-scale*7.6*cos(phase2));
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
`,d_=`
  uniform sampler2D reflectionMap,backgroundImage;
  uniform mat4 projection;
  uniform float planar,clock,light,hasScene;
  varying vec3 p,slope;
  varying float wet;
  void main(){
    if(wet<.00045)discard;
    vec3 view=normalize(cameraPosition-p);
    vec2 uv=p.xz;
    vec2 bend=vec2(sin(dot(uv,vec2(18.,15.))+clock*2.2+sin(uv.y*17.-clock*2.1)),
        cos(dot(uv,vec2(11.,-22.))-clock*3.7+cos(uv.x*16.+clock*2.2)));
    bend+=.34*sin(uv.yx*57.+uv*22.+clock*vec2(-5.,4.)+2.*bend);
    vec2 tilt=clamp(slope.xz,vec2(-.22),vec2(.22))+bend*(.018+.032*slope.y);
    vec3 n=normalize(vec3(tilt.x,1.,tilt.y));
    float facing=clamp(abs(dot(n,view)),0.,1.);
    float fresnel=.034+.88*pow(1.-facing,4.);
    float depth=min(3.,wet/max(.18,facing));
    float ripple=smoothstep(.001,.026,wet);
    vec2 warp=(mat3(viewMatrix)*vec3(tilt.x,0.,tilt.y)).xy*ripple;
    vec3 tint=vec3(.028,.205,.225)*light;
    vec3 through=tint;
    if(hasScene>.5){
      vec2 coord=gl_FragCoord.xy/vec2(textureSize(backgroundImage,0));
      vec2 shift=warp*.22*min(.56,depth);
      through=pow(texture2D(backgroundImage,clamp(coord+shift,.001,.999)).rgb,vec3(2.2));
      through=mix(tint,through,exp(-vec3(.93,.33,.25)*depth));
    }
    vec3 reflectColor=vec3(.16,.28,.32)*light;
    vec4 projected=projection*vec4(p,1.);
    if(planar>.0&&projected.w>.01){
      vec2 st=projected.xy/projected.w+warp*.39;
      vec2 fade=smoothstep(vec2(0.),vec2(.045),min(st,1.-st));
      reflectColor=mix(reflectColor,texture2D(reflectionMap,st).rgb,fade.x*fade.y*planar);
    }
    float shine=pow(max(0.,dot(reflect(-view,n),normalize(vec3(.22,1.,-.15)))),150.);
    float alpha=smoothstep(.00045,.003,wet);
    vec3 water=mix(through,reflectColor,clamp(.115+fresnel,0.,.96));
    if(view.y<0.){
      // Beyond the critical angle the underside becomes a silvery ceiling.
      float window=smoothstep(.63,.705,facing);
      water=mix(mix(tint*1.1,reflectColor,.78),through,window);
      water+=(.1+.18*window)*light*vec3(.22,.63,.77);
    }
    float foam=smoothstep(.56,.93,slope.y)*smoothstep(.31,.98,bend.x*bend.y);
    vec2 froth=uv*250.+bend*3.+clock*vec2(8.,13.);
    foam*=.09+.76*smoothstep(.2,1.7,sin(froth.x)+cos(froth.y));
    water+=light*(vec3(.9,.97,1.)*(foam*.29+.16*exp(-wet*290.))+shine*.39);
    gl_FragColor=vec4(water,alpha*(hasScene>.5?1.:.44));
    #include <colorspace_fragment>
  }
`;function yd(s,e,t,n,i,r){let{nx:o,nz:a,step:c,x0:l,z0:u,bed:h,level:d,vx:f,vz:m}=t,x=new Mn(c*(o-1),c*(a-1),o-1,a-1);x.rotateX(-Math.PI/2).translate(l+c*(o-1)/2,0,u+c*(a-1)/2),x.setAttribute("depth",new He(new Float32Array(o*a),1)),x.setAttribute("current",new He(new Float32Array(o*a*2),2));let{position:g,normal:p,depth:y,current:v}=x.attributes,S=Math.round((.25-u)/c)*o;for(let k=0;k<o;k++){let O=g.getX(k);O<-.62||O>.04||(g.setZ(S+k,.261),g.setZ(S+o+k,.281))}for(let k of[g,p,y,v])k.setUsage(Ft);x.computeBoundingSphere(),x.boundingSphere.radius+=2.75;let A=new Oi(new Float32Array(o*a),o,a,ar,mn);n.floodMap.value=A,n.floodGrid.value.set(l,u,1/c,0);let w=new wi(new Mn(1,1),{textureWidth:r?336:688,textureHeight:r?452:432,multisample:0,clipBias:2e-4});w.rotation.x=-Math.PI/2,w.camera.userData.reflection=!0;let E={clock:n.time,light:{value:1},hasScene:{value:0},backgroundImage:{value:null},planar:{value:0},projection:{value:new Le},reflectionMap:{value:w.getRenderTarget().texture}},R=new ct({uniforms:E,vertexShader:f_,fragmentShader:d_,side:Tt,transparent:!0,depthWrite:!1});R.forceSinglePass=!0;let T=new Ke(x,R);T.renderOrder=-3,T.visible=!1,s.add(T);let b=-100,P=0,F=[-1,1,-o,o],D=new Le,N={};T.onBeforeRender=(k,O,X)=>{if(E.planar.value=E.hasScene.value=0,!(X!==e||k.getRenderTarget())){if(P>.003&&Math.abs(P-X.position.y)>.035){let Z=P>X.position.y?Math.PI/2:-Math.PI/2,q=n.time.value;(w.rotation.x!==Z||q-b>(r?.091:.041)||Math.abs(P-w.position.y)>.055)&&(b=q,T.visible=!1,w.rotation.x=Z,w.position.y=P,w.updateMatrixWorld(),w.onBeforeRender(k,O,X),T.visible=!0,D.copy(w.matrixWorld).invert(),E.projection.value.multiplyMatrices(w.material.uniforms.textureMatrix.value,D)),E.planar.value=1}i(k,X,E)}};let H=p_(s);function L(k,O,X){if(E.light.value=X,T.visible=t.wet,n.floodGrid.value.w=+t.wet,!t.wet)return b=-100,n.submerged.value=0,P=0,H.reset(),0;let Z=e.position;t.sample(Z.x,Z.z,N),P=N.level;let q=_t.smoothstep(P-Z.y,-.03,.074);n.submerged.value=q,H.update(k,O,Z,P,q,X);let te=A.image.data;for(let se=0;se<d.length;se++){let re=d[se],oe=re-h[se];if(oe<1e-5&&(re=0,h[se]>.005))for(let Y=0;Y<4;Y++){let K=se+F[Y];if(d[K]>h[K]+1e-5){re=d[K],oe=re-h[K];break}}te[se]=re,g.array[se*3+1]=re+.0019,y.array[se]=oe,v.array[2*se]=f[se],v.array[2*se+1]=m[se]}for(let se=0;se<te.length;se++){let re=te[se];p.array[3*se]=((te[se-1]||re)-(te[se+1]||re))/(2*c),p.array[3*se+2]=((te[se-o]||re)-(te[se+o]||re))/(2*c)}return A.needsUpdate=g.needsUpdate=p.needsUpdate=y.needsUpdate=v.needsUpdate=!0,q}return L}function p_(s){let t=new Float32Array(1680),n=new at,i=new He(t,3);n.setAttribute("position",i);let r=new ct({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
      varying float alpha;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(6./max(.1,-p.z),1.,26.);
        alpha=smoothstep(.085,.35,-p.z)*(1.-smoothstep(1.8,3.3,-p.z));
      }`,fragmentShader:`
      varying float alpha;
      uniform float strength;
      void main(){
        vec2 v=gl_PointCoord-.5;
        float r=length(v);
        if(r>.47)discard;
        float edge=smoothstep(.26,.45,r)+1.6*exp(-140.*dot(v+.21,v+.21));
        gl_FragColor=vec4(.74,.95,1.,alpha*strength*(.04+.24*edge));
      }`}),o=new bn(n,r);return o.frustumCulled=!1,o.visible=!1,s.add(o),{reset(){o.visible=!1},update(a,c,l,u,h,d){if(o.visible=h>0,!!o.visible){r.uniforms.strength.value=h*Math.sqrt(d);for(let f=0;f<560;f++){let m=f*2.39996,x=3.1*Math.sqrt(f*.7864%1),g=l.x+x*Math.sin(m)+.026*Math.sin(f+2*c),p=l.z+x*Math.cos(m),y=u-((f*.763-c*(.18+.09*Math.sin(m)))%3+3)%3;i.setXYZ(f,g,y,p)}i.needsUpdate=!0}}}}function Md(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new at,l=0;for(let u=0;u<s.length;++u){let h=s[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=s[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=bd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=bd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function bd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new He(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function iu(s,e){if(e===Ll)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===cr||e===mo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===cr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var{sin:An,cos:ys,atan2:Sd,hypot:wd,exp:m_,max:ru,PI:vo}=Math,{damp:Td,clamp:Ad}=_t,su=V;function g_(){let i=[];function r(f,m,x,g,p,y,v,S=0,A=0,w=0,E=null,R=12){let T=new as(1,R,R/2),b=T.attributes.position,P=new Re(f),F=new He(new Float32Array(b.count*3),3);for(let D=0;D<b.count;D++){let N=b.getX(D),H=b.getY(D),L=b.getZ(D),k=.86+.14*H;F.setXYZ(D,P.r*k,P.g*k,P.b*k),E&&b.setXYZ(D,...E(N,H,L))}E&&T.computeVertexNormals(),T.setAttribute("color",F),T.scale(p,y,v).rotateX(S).rotateY(A).rotateZ(w).translate(m,x,g),i.push(T)}function o(){let f=Md(i);return i.length=0,f.scale(.001,.001,.001)}r(16766242,0,2,-8,49,41,69,0,0,0,(f,m,x)=>{let g=ru(0,-x)**5;return[f*(1-.31*g),m*(1-.24*g)+g*.86,x-.09*g]},28);for(let f of[-1,1]){r(16756490,40*f,8,-15,11,19,35,.22,-.16*f),r(16768829,42*f,10,-14,11,18,34,.22,-.16*f,0,null,20);for(let m=0;m<3;m++)r(16767518,48*f,4+5*m,-19-m*4,5,5,19,.12+.1*m,-.11*f)}let a=o();r(16766242,0,26,1,40,39,39,0,0,0,(f,m,x)=>[f*(1-.07*m),m,x],28);for(let f of[-1,1])r(16753451,27*f,18,27,8,4,2,0,f*.76),r(2233895,21*f,32,33,5,6.4,3,0,f*.61,0,null,16),r(16775659,21*f-1,34,36,1.5,1.6,1.3);r(16736531,0,20,43,23,6.8,16,0,0,0,(f,m,x)=>[f,m+.42*f*f+.21*x*x,x],20);for(let f of[-1,1])r(11419153,f*6,26,46,1.4,.8,1.9);r(9384477,0,16.7,43,21,1.9,15);let c=o();r(16741396,0,13,43,20,4.3,14,-.04,0,0,null,18);let l=o();r(1848926,1,59,-1,31,6,32,.08,0,.17),r(16776435,0,65,-2,32,10,32,.08,0,.17),r(1451843,0,58,28,24,2.1,12,.09,0,.17),r(16756490,0,63,29,4.5,4.5,2);let u=o();for(let f of[-1,1])r(2233895,22*f,32,35,19,14,4,0,.53*f),r(2504009,23*f,32,38,15,11,3,0,.53*f),r(7577005,21*f,36,41,9,1.5,1,0,.52*f,.28),r(2233895,39*f,34,9,2.3,2.4,23,.12,-.04*f);r(2233895,0,34,42,10,2.1,2.3);let h=o();for(let f=0;f<6;f++)r(16776693,28+8*ys(f*vo/3),51+8*An(f*vo/3),16,6,6,4,0,.77);r(16736531,30,53,20,5,5,4);let d=o();return{body:a,head:c,bill:l,hat:u,shades:h,flower:d}}var dr=[1,.71,.64,.93,.8,1,.77],x_=[[-1.78,.14,.055,-.87],[.35,-.32,.055,-.43],[-2.21,.36,.105,.48],[-.29,.77,.125,-1.7],[-3.71,.19,.15,1.1],[2.15,.65,.17,-1.4],[5.1,.43,.19,-1.2]];function Ed(s,e,t,n=[]){let i=[],r=new kt({vertexColors:!0,roughness:.29}),o=Object.values(g_()).map(L=>{let k=new zn(L,r,dr.length);return k.count=0,k.frustumCulled=!1,k.visible=!1,k.instanceMatrix.setUsage(Ft),s.add(k),k}),[a,c,l,u,h,d]=o,f=[u,null,d,h,null,u,h],m=new ht,x=new ht,g=new ht;m.add(x),x.add(g),x.position.set(0,.032,.023);let p={},y={},v=new su,S=new ut,A=new Set,w=s.getObjectByName("bathDoor"),E=0;function R(L,k,O,X){if(e.sample(L,O,y),y.depth<.025||Math.abs(y.level-k)>.14)return!1;for(let Z of n)if(Z.max.y>k-.02&&Z.min.y<k+.11&&L>Z.min.x-X&&L<Z.max.x+X&&O>Z.min.z-X&&O<Z.max.z+X)return!1;return!0}function T(L){for(let k of x_){if(A.has(k))continue;let[O,X,Z,q]=k;if(e.sample(O,X,p),!(p.depth<Z||!R(O,p.level,X,.075))){A.add(k),i.push({p:new su(O,p.level-.073,X),v:new su(0,.9,0),yaw:q,heading:q,turn:L+1.1,splash:L,quack:0}),E=L+1.4,e.disturb(O,X,.13);break}}}function b(L,k,O,X){let{p:Z,v:q}=L,te=.083*dr[k];e.sample(Z.x,Z.z,p),O>=L.turn&&(L.heading+=1.72*An(O*2.3+k*7),L.turn=O+1.9+.8*ys(k+O)),L.answer&&O>=L.answer&&(L.answer=0,D(L,.84));let se=.081+.033*An(O*6+k)+.17*L.quack,re=An(L.heading)*se+Ad(p.vx,-.48,.48),oe=ys(L.heading)*se+Ad(p.vz,-.48,.48);for(let le of i){if(L===le)continue;let pe=Z.x-le.p.x,me=Z.z-le.p.z,Ie=ru(.001,wd(pe,me));Ie<.23&&(re+=pe/Ie*(.23-Ie)*1.9,oe+=me/Ie*(.23-Ie)*1.9)}q.x=Td(q.x,re,3,X),q.z=Td(q.z,oe,3,X);let Y=p.level,K=(Y-Z.y)*135-13*q.y;if(q.y+=K*X,Z.y+=q.y*X,R(Z.x+q.x*X,Y,Z.z,te)?Z.x+=q.x*X:(q.x*=-.65,L.heading=-L.heading),R(Z.x,Y,Z.z+q.z*X,te)?Z.z+=q.z*X:(q.z*=-.65,L.heading=vo-L.heading),w&&Y<2.1){let le=ys(w.rotation.y),pe=An(w.rotation.y),me=Z.x-w.position.x,Ie=Z.z-w.position.z,Ye=le*me-pe*Ie,Ne=pe*me+le*Ie-.019,je=te+.029-Math.abs(Ne);if(Ye>-te&&Ye<.572+te&&je>0){let G=Ne<0?-1:1;Z.x+=pe*je*G,Z.z+=le*je*G,L.heading=w.rotation.y+(G>0?0:vo)}}if(wd(q.x,q.z)>.016){let le=Sd(q.x,q.z)-L.yaw;L.yaw+=Sd(An(le),ys(le))*(1-m_(-4*X))}O>L.splash&&(e.disturb(Z.x-te*.7*An(L.yaw),Z.z-te*.7*ys(L.yaw),.035),L.splash=O+.32),L.quack=ru(0,L.quack-X*1.85)}function P(L,k){if(e.wet){i.length<dr.length&&L>=E&&T(L);for(let O of o)O.count=0;for(let[O,X]of i.entries()){b(X,O,L,k);let Z=L*3.7+O*1.7,q=X.quack*An(X.quack*vo*4);m.position.copy(X.p),m.position.y+=.004*An(Z),m.scale.setScalar(dr[O]),m.rotation.set(-X.v.y*.25+.062*An(Z*.9),X.yaw,.09*An(Z)+.26*q,"YXZ"),x.rotation.set(-.24*q,.29*An(Z*.62),.08*ys(Z*.74)),g.position.y=-.012*Math.abs(q),m.updateMatrixWorld(),a.setMatrixAt(a.count++,m.matrixWorld),c.setMatrixAt(c.count++,x.matrixWorld),l.setMatrixAt(l.count++,g.matrixWorld);let te=f[O];te&&te.setMatrixAt(te.count++,x.matrixWorld)}for(let O of o)O.visible=O.count>0,O.visible&&(O.instanceMatrix.needsUpdate=!0)}}function F(L,k){let O=-1;for(let[X,Z]of i.entries()){if(S.center.copy(Z.p),S.center.y+=.034*dr[X],S.radius=.082*dr[X],!L.intersectSphere(S,v))continue;let q=v.distanceTo(L.origin);q<k&&(O=X,k=q)}return O}function D(L,k){L.quack=1,L.v.y=1.29*k,L.heading+=.74,e.disturb(L.p.x,L.p.z,.32*k),t("duck",L.p)}function N(L,k){let O=i[L];if(!O)return;D(O,1),O.answer=0;let X=.31;for(let Z of i)Z===O||Z.p.distanceTo(O.p)>2.7||(Z.answer=k+X,X+=.23)}function H(){i.length=0,A.clear(),E=0;for(let L of o)L.visible=!1,L.count=0}return{update:P,reset:H,pick:F,activate:N}}var Cn={kitchen:{x:-1.15,z:.07,drain:[-1.15,.754,.07],outlet:[-1.124,1.074,.063],sections:[[.743,.213,.203,0],[.918,.213,.203,0],[.94,.22,.21,0]],flow:27e-5,speed:8,radius:.016,spacing:.009},bath:{x:.267,z:-.9,drain:[.267,.71,-.9],outlet:[.267,.912,-.907],sections:[[.702,.022,.022,1],[.706,.076,.054,.86],[.717,.155,.098,.53],[.729,.19,.121,.53],[.75,.218,.135,.53],[.782,.234,.146,.53],[.83,.246,.157,.53],[.839,.25,.162,.53],[.843,.26,.169,.38]],flow:18e-5,speed:7,radius:.014,spacing:.0085},tub:{x:1.0435,z:-.476,drain:[1.05,.1595,-1.013],outlet:[1.05,.573,-1.003],sections:[[.1525,.2925,.6305,0],[.4805,.2925,.6305,0]],flow:45e-5,speed:22,radius:.022,spacing:.014}},{min:ii,max:pr,sqrt:v_,abs:Cd,exp:Rd,PI:Id}=Math,En=1/120,Pd=9.81;function __(s,e,t){let n=0,i=s[0][0];for(let[r,o,a,c]of s){let l=c?((e/o)**(2/c)+(t/a)**(2/c))**(c/2):pr(e/o,t/a);if(l<=1)return n?i+(r-i)*(n-1)/(n-l||1):r;n=l,i=r}return i}function Ld(s){let e=Cn[s],{x:t,z:n,sections:i,spacing:r}=e,[o,a,c]=i.at(-1),l=i[0][0],u=2*Math.ceil(a/r)+1,h=2*Math.ceil(c/r)+1,d=u*h,f=2*a/(u-1),m=2*c/(h-1),x=new Float32Array(d),g=new Float32Array(d),p=new Float32Array(d),y=t-a,v=n-c;for(let L=0;L<h;L++)for(let k=0;k<u;k++)x[k+L*u]=__(i,Cd(k*f-a),Cd(L*m-c));let S=[0],A=[l],w=0;for(let L=0;L<i.length;L++){let[k,O,X,Z]=i[L],q=4;if(Z){q=0;let se=O,re=0;for(let oe=1;oe<=12;oe++){let Y=oe*Id/24,K=O*Math.cos(Y)**Z,le=X*Math.sin(Y)**Z;q+=2*(se-K)*(re+le)/(O*X),se=K,re=le}}let te=q*O*X;L&&(S.push(S[L-1]+(w+te)*.5*(k-A[L-1])),A.push(k)),w=te}let E=S.at(-1),R={kind:s,nx:u,nz:h,ground:x,h:g,dx:f,dz:m,left:y,back:v,rim:o,floor:l,full:E,reset:P,tick:H,impact:D,open:!1},T=0,b=0;function P(){T=b=0,p.fill(0),g.fill(0),Object.assign(R,{volume:0,level:l,open:!1,outflow:0,spill:0,active:!1})}P();function F(L,k){let O=R.volume+L*k,X=pr(0,R.level-l),Z=R.open?.62*Id*e.radius**2*v_(2*Pd*X):0,q=ii(O,L*e.speed*Z);R.outflow=q/L;let te=O-q;R.spill=pr(0,te-E)/L,R.volume=ii(E,te);let se=1;for(;S[se]<R.volume;)se++;R.level=A[se-1]+(A[se]-A[se-1])*(R.volume-S[se-1])/(S[se]-S[se-1])}function D(L,k,O,X){let Z=(L-y)/f,q=(k-v)/m;if(R.volume===0)return;let te=Math.ceil(2.6*X/ii(f,m)),se=pr(0,Math.floor(Z)-te),re=ii(u-1,Math.ceil(Z)+te),oe=pr(0,Math.floor(q)-te),Y=ii(h-1,Math.ceil(q)+te),K=0,le=0;for(let pe=oe;pe<=Y;pe++)for(let me=se;me<=re;me++){let Ie=me+pe*u;if(x[Ie]>=R.level)continue;let Ye=(((me-Z)*f)**2+((pe-q)*m)**2)/(X*X),Ne=(Ye-1)*Rd(-Ye)*O;K+=Ne,p[Ie]+=Ne,le++}if(le)for(let pe=oe;pe<=Y;pe++)for(let me=se;me<=re;me++){let Ie=me+pe*u;x[Ie]<R.level&&(p[Ie]-=K/le)}b=0}function N(){let L=R.level,k=ii(Pd*(L-l),.44*(ii(f,m)/En)**2),O=k*En/(f*f),X=k*En/(m*m),Z=Rd(-En*(s==="tub"?2.3:3.8)),q=0,te=0;for(let re=0,oe=0;re<h;re++)for(let Y=0;Y<u;Y++,oe++){if(x[oe]>=L){p[oe]=g[oe]=0;continue}let K=g[oe],le=Y&&x[oe-1]<L?g[oe-1]:K,pe=Y<u-1&&x[oe+1]<L?g[oe+1]:K,me=re&&x[oe-u]<L?g[oe-u]:K,Ie=re<h-1&&x[oe+u]<L?g[oe+u]:K;p[oe]=(p[oe]+O*(le+pe-2*K)+X*(me+Ie-2*K))*Z,q+=K+p[oe]*En,te++}let se=te?q/te:0;for(let re=0;re<d;re++)if(x[re]<L){let oe=ii(.014,.87*(L-x[re]));g[re]=ii(oe,pr(-oe,g[re]+p[re]*En-se))}}function H(L,k){T+=ii(L,.25);let O=0,X=0;for(;T>=En;)F(En,k),O+=R.spill*En,R.volume>0&&b<4?(N(),b+=En):R.active&&(p.fill(0),g.fill(0)),R.active=R.volume>0&&b<4,T-=En,X+=En;X&&(R.spill=O/X)}return R}function Dd(s){let e=new ze,t,n;return(i,r,o)=>{o.hasScene.value=0,!(r!==s||i.getRenderTarget()||o.center&&r.position.distanceToSquared(o.center.value)>8)&&(n!==o.clock.value&&(i.getDrawingBufferSize(e),(!t||t.image.width!==e.x||t.image.height!==e.y)&&(t?.dispose(),t=new Zr(e.x,e.y),t.minFilter=t.magFilter=bt),i.state.activeTexture(i.getContext().TEXTURE0),i.copyFramebufferToTexture(t),n=o.clock.value),o.backgroundImage.value=t,o.hasScene.value=1)}}var y_=`
  attribute float bed;
  varying vec3 world,up;
  varying float depth;
  void main(){
    world=position;
    depth=world.y-bed;
    up=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,b_=`
  varying vec3 world,up;
  varying float depth;
  uniform sampler2D backgroundImage;
  uniform samplerCube roomImage;
  uniform vec4 bounds;
  uniform vec3 origin,center,bulb;
  uniform vec2 jet,drain,halfSize;
  uniform float hasScene,clock,light,capture,flow,suction,opacity;
  float sat(float x){return clamp(x,0.,1.);}
  void main(){
    if(depth<.00002)discard;
    vec3 v=normalize(cameraPosition-world);
    vec2 p=world.xz, delta=p-jet, q=p-drain;
    float r=length(delta), s=length(q);
    vec2 edge=halfSize-abs(p-center.xz);
    float border=min(min(edge.x,edge.y),depth*1.4);
    vec3 n=normalize(vec3(1.65*up.x,up.y,1.65*up.z));
    // Near-field capillary ripples on top of the resolved gravity waves.
    n.xz+=delta/(r+.001)*flow*.075*exp(-18.*r)*sin(511.*r-clock*76.);
    float whirl=atan(q.y,q.x)+s*116.-clock*9.;
    n.xz-=q/(s+.001)*suction*exp(-36.*s)*(.29+.10*sin(3.*whirl));
    n.xz-=sign(p-center.xz)*.12*exp(-edge*410.);
    n=normalize(n);
    float incidence=sat(dot(n,v));
    float fresnel=.021+.979*pow(1.-incidence,5.);
    vec3 direction=reflect(-v,n);
    vec3 lo=vec3(bounds.x,0.,bounds.z), hi=vec3(bounds.y,2.82,bounds.w);
    vec3 t=(mix(lo,hi,step(vec3(0.),direction))-world)/(direction+1e-6);
    vec3 probe=world+direction*max(0.,min(min(t.x,t.y),t.z))-origin;
    vec3 room=textureCube(roomImage,probe).rgb;
    float local=capture*step(bounds.x,p.x)*step(p.x,bounds.y)*step(bounds.z,p.y)*step(p.y,bounds.w);
    room=mix(vec3(.28,.37,.43)*light,room,local);
    // Fresnel, view-dependent absorption, and refraction of the actual grid,
    // plug and enamel underneath, attenuated at the rim.
    vec3 transmitted=vec3(.18,.41,.47)*light;
    float path=depth/max(.45,incidence);
    vec3 extinction=exp(-vec3(2.1,.94,.69)*path);
    if(hasScene>.5){
      vec2 screen=gl_FragCoord.xy/vec2(textureSize(backgroundImage,0));
      vec3 bent=refract(-v,n,.75)+v;
      vec2 shift=(mat3(viewMatrix)*bent).xy*min(.13,path)*.54;
      vec2 uv=screen+shift*smoothstep(0.,.032,border);
      vec3 base=pow(texture2D(backgroundImage,clamp(uv,.001,.999)).rgb,vec3(2.2));
      transmitted=mix(transmitted,base,extinction);
    }
    vec3 water=mix(transmitted,room,clamp(fresnel*1.35+.105,0.,1.));
    vec3 halfWay=normalize(v+normalize(bulb-world));
    float shine=sat(dot(n,halfWay));
    float glint=pow(shine,520.)+.16*pow(shine,53.);
    float crest=sin(r*194.-clock*25.+.53*sin(284.*dot(delta,vec2(.3,.8))-clock*10.));
    float rings=flow*exp(-r*12.)*smoothstep(.37,1.,crest);
    float bubbles=sin(420.*delta.x+6.*sin(delta.y*345.+clock*11.))*sin(452.*r-clock*34.);
    float foam=flow*exp(-r*r*1350.)*(.29+.71*smoothstep(.08,.68,bubbles))+.20*rings;
    foam+=.18*suction*exp(-s*26.)*pow(max(0.,sin(3.*whirl)),6.);
    float rim=.24*exp(-max(0.,border)*480.);
    water+=light*(vec3(1.,.9,.73)*glint*1.45+vec3(.84,.96,1.)*(foam+rim));
    float alpha=hasScene>.5?1.:sat(.11+path*1.3+fresnel+foam+glint+rim);
    gl_FragColor=vec4(water,alpha*opacity);
    #include <colorspace_fragment>
  }
`;function Ud(s,e,t,n){let{nx:i,nz:r,dx:o,dz:a,left:c,back:l,ground:u,h,kind:d}=e,{x:f,z:m,sections:x,drain:g,outlet:p}=Cn[d],[,y,v]=x.at(-1),S=new Mn(y*2,v*2,i-1,r-1);S.rotateX(-Math.PI/2).translate(f,e.floor,m),S.setAttribute("bed",new He(u,1));let{position:A,normal:w}=S.attributes;A.setUsage(Ft),w.setUsage(Ft);let E=new V(f,(e.rim+e.floor)/2,m);S.boundingSphere=new ut(E,Math.hypot(y,v,E.y-e.floor)+.025);let R={center:{value:E},halfSize:{value:new ze(y,v)},bulb:{value:d==="kitchen"?new V(-1.18,1.44,.22):new V(.26,2.06,-1.05)},jet:{value:new ze(p[0],p[2])},drain:{value:new ze(g[0],g[2])},clock:t.time,roomImage:t.roomImage,capture:t.capture,bounds:t.bounds,origin:t.origin,backgroundImage:{value:null},hasScene:{value:0},light:{value:1},flow:{value:0},suction:{value:0},opacity:{value:0}},T=new ct({uniforms:R,vertexShader:y_,fragmentShader:b_,transparent:!0,depthWrite:!1}),b=new Ke(S,T);b.visible=!1,b.renderOrder=-4,b.onBeforeRender=(D,N,H)=>n(D,H,R),s.add(b);let P=-1,F=!1;return(D,N,H)=>{let{level:L,volume:k,active:O,outflow:X}=e;if(b.visible=k>0&&!H,!k){P=-1;return}R.opacity.value=_t.smoothstep(L-e.floor,0,.004),R.light.value=D,R.flow.value=N;let Z=Math.min(1,X/(d==="tub"?.018:.004));if(R.suction.value=Z,!O&&!F&&P===L&&Z===0)return;F=O||Z>0,P=L;for(let te=0,se=0;te<r;te++)for(let re=0;re<i;re++,se++){let oe=(c+o*re-g[0])**2+(l+a*te-g[2])**2,Y=Z*.018/(1+oe*1200);A.setY(se,L+h[se]-Y)}let q=A.array;for(let te=0,se=1;te<r;te++)for(let re=0;re<i;re++,se+=3){let oe=(q[re>0?se-3:se]-q[re<i-1?se+3:se])/(2*o),Y=(q[te>0?se-3*i:se]-q[te<r-1?se+3*i:se])/(2*a);w.setXYZ((se-1)/3,oe,1,Y)}w.needsUpdate=A.needsUpdate=!0}}var{min:mr,max:gr,sin:Gn,cos:xr,sqrt:ou}=Math,M_={kitchen:[-1.48,.94,.07,.117,.353,.0022],bath:[.267,.843,-.677,.071,.314,.0011],tub:[.677,.4805,-.147,.081,.407,.01]},S_=`
  uniform float light, time, capture;
  uniform samplerCube roomImage;
  uniform vec3 origin;
  uniform vec4 bounds;
  varying vec3 p;
  vec3 shine(vec3 n, float gloss){
    vec3 v=normalize(cameraPosition-p);
    vec3 ray=reflect(-v,n);
    float fresnel=pow(1.-abs(dot(n,v)),4.);
    vec3 color=vec3(.23,.43,.51)*light;
    if(capture>.5 && p.x>bounds.x && p.x<bounds.y && p.z>bounds.z && p.z<bounds.w){
      vec3 wall=mix(vec3(bounds.x,0.,bounds.z),vec3(bounds.y,2.8,bounds.w),step(vec3(0.),ray));
      vec3 dist=(wall-p)/(ray+1e-6);
      vec3 q=p+ray*min(min(dist.x,dist.y),dist.z)-origin;
      color=mix(color,textureLod(roomImage,q,gloss).rgb,.68);
    }
    float sparkle=pow(max(0.,dot(ray,normalize(vec3(.21,1.,-.13)))),18.);
    return color*(.77+.9*fresnel)+vec3(.89,.97,1.)*light*(.23*fresnel+.85*sparkle);
  }
`;function w_(s){return{light:{value:0},time:{value:0},capture:s?.capture||{value:0},roomImage:s?.roomImage||{value:null},origin:s?.origin||{value:new V},bounds:s?.bounds||{value:new Xe}}}function Nd(s,e,t,n){let[i,r,o,a,c,l]=M_[e],u=e==="bath",h={},d=e==="kitchen"?[-1.62,.07]:u?[.267,-.55]:[.53,-.147],f=e==="kitchen"?150:u?210:48,m=0,x=e==="kitchen"?.02:u?.006:.025,g=7,p=30,y=7,v=new at,S=[],A=new He(new Float32Array(p*y*g*3),3);A.setUsage(Ft);let w=new He(new Float32Array(p*y*g*2),2),E=a/.37,R=[];for(let q=0;q<g;q++){let te=.15+.28*Gn(q*2.41)**2,se=(q-3)*c/g,re=1.6*q,oe=.032*Math.abs(q-3);R.push({velocity:te,center:se,offset:re,delay:oe});for(let Y=0;Y<p;Y++)for(let K=0;K<y;K++){let le=(q*p+Y)*y+K;w.setXY(le,K/(y-1),Y/(p-1)),K&&Y&&S.push(le-y-1,le-y,le,le-y-1,le,le-1)}}v.setIndex(S),v.setAttribute("position",A),v.setAttribute("uv",w),v.boundingSphere=new ut(new V(i,r/2,o),.65);let T=new ct({transparent:!0,depthWrite:!1,side:Tt,uniforms:w_(t),vertexShader:`
      varying vec3 p;
      varying vec2 coord;
      void main(){
        p=position;
        coord=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:S_+`
      varying vec2 coord;
      void main(){
        vec2 a=coord;
        float b=a.x*2.-1.;
        float rim=pow(abs(b),5.);
        float streak=sin(20.*a.x+5.*sin(6.*a.y-time*7.)+a.y*3.);
        float eddy=sin(27.*a.y-12.*time+3.*streak);
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        n=normalize(n+vec3(.18*streak,.12*eddy,.13*sin(streak*2.+eddy)));
        float white=pow(.5+.5*streak,8.)*.23+.31*rim+.48*smoothstep(.94,1.,a.y);
        vec3 color=shine(n,.87)+vec3(.77,.9,1.)*light*white;
        gl_FragColor=vec4(color,.33+.26*white+.14*rim);
        #include <colorspace_fragment>
      }`});T.forceSinglePass=!0;let b=new Ke(v,T);b.visible=!1,s.add(b);let P=new at,F=new He(new Float32Array(g*64*6),3).setUsage(Ft);P.setAttribute("position",F),P.boundingSphere=v.boundingSphere;let D=new pi(P,new Zn({transparent:!0,opacity:.31,depthWrite:!1}));D.visible=!1,s.add(D);let N=new Float32Array(96),H=0,L=0,k=0;function O(q){let te=gr(0,q*60-L),se=Math.floor(te),re=(H+N.length-se)%N.length;return N[re]+(N[(re+N.length-1)%N.length]-N[re])*(te-se)}function X(q,te,se,re){te=mr(.1,gr(0,te));let[oe,Y]=d,K=n.sample(oe,Y,h).level,le=gr(x,mr(r,K+.002)),pe=ou(2*(r-le)/9.81);m=se>0?mr(6,m+te):gr(0,m-te);let me=1+(f-1)*_t.smoothstep(m,1.25,5.4);if(K>=r){n.add(oe,Y,se*me*te),b.visible=D.visible=!1,N.fill(0),k=0;return}if(se>1e-8)k=1.25;else if(k<=0)return;for(k-=te,L+=te*60;L>=1;)H=(H+1)%N.length,N[H]=se,L--;let Ie=0,Ye=0,Ne=!1;for(let{center:je,offset:G,velocity:ae,delay:ce}of R){let Te=i+(u?je:-ae*pe),fe=o+(u?ae*pe:je);for(let z=0;z<p;z++){let ee=gr(0,(z-7)/(p-8)),j=pe*ee,J=E*mr(z/7,1)+j+ce,Me=O(J);Me>0&&(Ne=!0);let de=(q-J)*13+G,Ae=mr(1,ou(Me/l)),Ee=.77+.29*Gn(G)+.19*xr(2.47*de)+.17*Gn(de),ve=c/g*Ae*(1+ee*(Ee-1)+.11*Gn(de))*(z<7?1.15:1/ou(1+4.5*ee)),ke=mr(0,z/7-1)*a+ae*j,Oe=ee*(.023*Gn(G+q*2.6-ee*1.7)+.013*xr(de*.42));for(let Se=0;Se<y;Se++){let Be=Me>1e-8?Se/(y-1)-.5:0,B=.0018*xr(Be*9+de)+.0014*Gn(Be*16+2*de),xe=je+ve*Be+Oe,_e=ke+ee*(B+.009*Gn(de*.27))-.006*Be*Be,ye=r+.0015+Ae*(.003+B)*(1-ee)-4.905*j*j;A.setXYZ(Ie++,i+(u?xe:-_e),ye,o+(u?_e:xe))}}let C=O(E+pe+ce),U=.023*Gn(G+q*2.6-1.7)+.013*xr(((q-E-pe-ce)*13+G)*.42),W=Te+(u?U:0),M=fe+(u?0:U);if(C>0){let z=1-pe/.44;n.add(W+(oe-W)*z,M+(Y-M)*z,C*te*me/g)}for(let z=0;z<22;z++){let ee=(q+.0763*z+G)%.24;if(O(E+pe+ce+ee)<l*.008)continue;let j=2.4*z+G,J=.42+.68*Gn(j*17)**2;if(!(ee>2*J/9.81))for(let Me=0;Me<2;Me++){let de=ee+Me*.007;F.setXYZ(Ye++,W+de*.39*xr(j),le+gr(0,de*(J-4.905*de)),M+de*.39*Gn(j))}}let _=(q+.817*G)%.33;if(_<.23&&O(E+pe+ce+_)>l*.06)for(let z=0;z<22;z++)for(let ee=z;ee<=z+1;ee++){let j=ee*Math.PI/11,J=.008+.19*_;F.setXYZ(Ye++,Te+J*xr(j),le+.002,fe+J*Gn(j))}}b.visible=Ne,Ne&&(A.needsUpdate=!0,T.uniforms.light.value=re,T.uniforms.time.value=q),D.visible=Ye>0,Ye&&(F.needsUpdate=!0,P.setDrawRange(0,Ye),D.material.color.setRGB(.85*re,.94*re,re))}function Z(){N.fill(0),k=L=H=0,b.visible=D.visible=!1,m=0}return{update:X,reset:Z,destination:d}}var{sin:Ht,cos:Rn,sqrt:yc,min:cu,max:Fd,PI:Od}=Math,{smoothstep:bs,clamp:T_,damp:Bd}=_t,_o=2*Od,zd=(s,e)=>(yc(e*e+19.62*s)-e)/9.81;function lu(s,e,t){let n=new at,i=new He(new Float32Array(e*6),3).setUsage(Ft);n.setAttribute("position",i);let r=new pi(n,new Zn({transparent:!0,opacity:t,depthWrite:!1}));r.visible=!1,r.frustumCulled=!1,s.add(r);let o=0;return{point(a,c,l){i.setXYZ(o++,a,c,l)},ripple(a,c,l,u){for(let h=0;h<12;h++){let d=h*_o/12,f=(h+1)*_o/12;i.setXYZ(o++,a+u*Rn(d),c,l+u*Ht(d)),i.setXYZ(o++,a+u*Rn(f),c,l+u*Ht(f))}},draw(a){r.visible=o>0,o&&(n.setDrawRange(0,o),i.needsUpdate=!0,r.material.color.setRGB(a*.86,a*.95,a),o=0)}}}function A_(s,e){let t=lu(s,2e3,.38),n=Array.from({length:54},(l,u)=>{let h=u<18?1:.9*yc((u-17)/36),d=u<18?u*_o/18:2.39996*u,f=h*Rn(d),m=h*Ht(d),x=1.953+m*.027,g=1.69-.41*m;return{x:1.05+.038*f,y:x,z:-.958+.027*m,vx:.435*f,vy:g,vz:1.53+.41*m}}),i=0,r=-10,o=!1,a=0,c=0;return(l,u,h,d,f)=>{if(d&&(i=a=0,r=-10,o=!1),u!==o&&(u?i=l:r=l,o=u),!u&&l-r>.85)return t.draw(h),0;let m=Fd(e.level,.154,f),x=0;for(let g=0;g<n.length;g++){let p=n[g];if(p.y<=m){x+=+u;continue}p.end=zd(p.y-m,p.vy),l>=i+p.end&&(u||l<r+p.end)&&(x++,l>=a&&g===c&&(e.impact(p.x+p.vx*p.end,p.z+p.vz*p.end,.24,.027),a=l+.012,c=(c+17)%n.length));for(let v=0;v<24;v++){let S=2.39996*v+g,A=(l+.618*g+(v+.21*Ht(S))*.027)%.648;if(A>l-i||!u&&A<l-r||A>p.end+.115)continue;let w=.017*Ht(89*(l-A)+S),E=A>p.end?.005:.008+.009*Rn(S)**2;for(let R=0;R<2;R++){let T=A+R*E,b=cu(T,p.end),P=T-b;t.point(p.x+(p.vx+w)*b+P*.44*Ht(S),p.y-b*(p.vy+4.905*b)+P*(.6-4.905*P),p.z+(p.vz+w)*b+P*.44*Rn(S))}}let y=(l+g*.107)%.28;m<.16&&g%2===0&&l-i>=p.end+y&&(u||l-r<=p.end+y)&&t.ripple(p.x+p.vx*p.end,m+.001,p.z+p.vz*p.end,.004+.15*y)}return t.draw(h),x/n.length}}function au(s,e,t,n,i,r){let{outlet:[o,a,c],drain:l}=Cn[e.kind],u=1.07,h=new jn(1,1,1,12,32,!0),d=h.attributes.position.setUsage(Ft),f=new He(new Float32Array(3*d.count),3).setUsage(Ft);h.setAttribute("color",f);let m=new Ke(h,new tn({vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1}));m.position.set(o,a,c),m.visible=!1,h.boundingSphere=new ut(new V(0,(l[1]-a)/2,0),a-l[1]),s.add(m);let x=lu(s,100,.68),g=0,p=-10,y=!1,v=0;return(S,A,w,E,R,T)=>{R&&(g=v=0,p=-10,y=!1);let b=Fd(l[1],e.level,T);if(t&&(t.rotation[n]=Bd(t.rotation[n],w?i:0,20,A)),w!==y&&(w?g=S:p=S,y=w),a<=b)return m.visible=!1,x.draw(E),+w;let P=zd(a-b,u);if(!w&&S-p>P+.32)return m.visible=!1,x.draw(E),0;let F=w?0:S-p,D=cu(P,S-g);if(m.visible=F<D,m.visible){for(let H=0;H<=32;H++){let L=F+(D-F)*H/32,k=(S-L)*79,O=L*(u+4.905*L),X=r*yc(u/(u+9.81*L));for(let Z=0;Z<=12;Z++){let q=Z*_o/12,te=H*13+Z,se=Ht(q*3+k)+.65*Rn(q*5-k*.79),re=X*(1+.065*se);d.setXYZ(te,re*Ht(q)+.003*L*Ht(k),-O,re*Rn(q));let oe=.44+.49*Rn(3*q+.28*se)**6+.084*se;f.setXYZ(te,.69*oe,.89*oe,oe)}}d.needsUpdate=f.needsUpdate=!0,m.material.color.setScalar(E)}let N=S>=g+P&&(w||S<p+P);if(N&&S>=v){let H=yc(u*u+19.62*(a-b));e.impact(o+.004*Ht(43*S),c+.003*Rn(35*S),H*(.2+.086*Ht(S*23)),r*1.45+.008),v=S+.035+.012*Ht(S*41)}for(let H=0;H<48;H++){let L=2.39996*H,k=(S+.0957*H)%.241,O=.52+.58*Ht(11*H)**2;if(!(k>S-g-P||!w&&k<S-p-P||k>2*O/9.81))for(let X=0;X<2;X++){let Z=cu(2*O/9.81,k+X*.007),q=r*.7+(.16+.34*Rn(H)**2)*Z;x.point(o+q*Ht(L),b+Z*(O-4.905*Z),c+q*Rn(L))}}if(e.level-e.floor<.004)for(let H=0;H<3;H++){let L=(S+.09*H)%.27;L<S-g-P&&(w||L>=S-p-P)&&x.ripple(o,b+.002,c,.009+.24*L)}return x.draw(E),+N}}function E_(s,e){let t={spin:{value:0},age:{value:0},light:{value:1}},n=new Ke(new $r(0,1,64,25),new ct({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float spin,age;
      varying vec2 p;
      void main(){
        p=position.xy;
        float r=length(p);
        float wave=sin(r*28.-age*16.+p.y*6.)*.002;
        float level=spin*(wave-.035*exp(-r*r*10.)+.008*r*r);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,level,1.);
      }`,fragmentShader:`
      varying vec2 p;
      uniform float spin,age,light;
      void main(){
        float r=length(p);
        float a=atan(p.y,p.x)+6.*r-age*8.;
        float curl=sin(4.*a+.8*sin(3.*a+age*4.));
        float crest=sin(57.*r-5.*age+2.*curl);
        float foam=spin*smoothstep(.34,.97,curl)*(.43+.49*crest);
        vec3 base=mix(vec3(.051,.099,.105),vec3(.38,.53,.55),smoothstep(.04,.88,r));
        vec3 color=mix(base,vec3(.97,.99,1.),foam);
        color+=.18*smoothstep(.92,1.,r)+.06*spin*crest;
        gl_FragColor=vec4(light*color,.60+.32*foam);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));n.rotation.x=-Od/2,s.add(n);let i=lu(s,180,.75);return(r,o)=>{let a=bs(r,0,.6)*(1-bs(r,2.1,3.7)),c=.258+.048*bs(r,0,.9)-.091*bs(r,.9,2.45)+.043*bs(r,2.45,5);e.rotation.x=.51*bs(r,0,.11)*(1-bs(r,.18,.48));let l=.084+.62*(c-.24)+.002+.007*a;if(n.position.set(-.301,c,-.695),n.scale.set(l,l*1.33,1),t.age.value=T_(r,0,5),t.spin.value=a,t.light.value=o,a>0)for(let u=0;u<156;u++){let h=(r*.89+.618*u)%1,d=.98-.8*h,f=_o*h+u*1.716+Ht(u*9.45)*.32;for(let m=0;m<2;m++){let x=f+m*(.024+.065*Ht(u)**2)*a,g=c+a*(.008*d*d-.035*Math.exp(-10*d*d))+.0025;i.point(-.301+l*d*Rn(x),g,-.695-l*1.33*d*Ht(x))}}i.draw(o*a)}}function C_(s,e){let{drain:[t,n,i]}=Cn[e.kind],r=e.kind==="bath"?.021:e.kind==="tub"?.033:.034,o=new Ke(new jn(r*.88,r,.006,32),new kt({color:12895944,metalness:.28,roughness:.22}));o.position.set(t,n+.003,i);let a=new Ke(new jn(r*.97,r*.97,.002,32),new kt({color:2697259}));a.position.y=-.003,o.add(a);let c=new Ke(new jn(.004,.004,.025,10),o.material);return c.position.y=-.015,o.add(c),s.add(o),l=>{o.position.y=Bd(o.position.y,n+(e.open?.024:.004),17,l)}}function kd(s,e,t,n,i){let r=Dd(n),o={},a=Object.keys(Cn).map(l=>{let u=o[l]=Ld(l),h=Cn[l],d=l==="kitchen",f=l==="tub",m=d?au(s,u,e.get("tapHandle"),"z",.57,.009):f?au(s,u,null,null,0,.0116):au(s,u,e.get("bathHandle"),"x",-.43,.0074),x=f?A_(s,u):null,g=Ud(s,u,t,r),p=Nd(s,l,t,i),[y,v]=p.destination,S={},A=C_(s,u),w=!1;return{reset(){w=!0,u.reset(),p.reset()},update(E,R,T,b,P){d&&(b=P);let F=i.sample(y,v,S).level,D=m(E,R,d?T.tap:f?T.tubTap:T.bathTap,b,w,F),N=x?x(E,T.valve,b,w,F):0;u.tick(R,(h.flow*D+22e-5*N)*h.speed),u.submerged=F>u.rim,u.submerged&&(u.volume=u.full,u.level=u.rim,u.open&&i.remove(y,v,Math.min(u.outflow*15*R,(F-u.rim)*.1))),g(b,D,u.submerged),p.update(E,R,u.spill,b),A(R),w=!1}}}),c=E_(s,e.get("flush"));return{pools:o,copy:r,reset(){for(let l of a)l.reset()},update(l,u,h,d){let f=h.lamps.bath?.95:.019,m=h.lights.kitchen_uc||h.lights.kitchen_ceil?.98:.019+d*.48;for(let x of a)x.update(l,u,h,f,m);c(l-h.flushAt,f)}}}function Vd(s){let e=new zn(new as(1,9,6),new Qr,110);e.instanceMatrix.setUsage(Ft),e.frustumCulled=!1,s.add(e);let t=new ht,n=new V(0,1,0),i=new V,r=new Re,o,a,c,l;function u(f,m,x,g,p,y,v,S=null){t.position.set(a+f,m-.72,c+x*l),t.scale.set(g,p,y),S?t.quaternion.setFromUnitVectors(n,S):t.quaternion.identity(),t.updateMatrix(),e.setMatrixAt(o,t.matrix),e.setColorAt(o++,r.setHex(v))}function h(f,m,x,g){i.set(m[0]-f[0],m[1]-f[1],(m[2]-f[2])*l),u((f[0]+m[0])*.5,(f[1]+m[1])*.5,(f[2]+m[2])*.5,x,i.length()*.57,x,g,i.normalize())}function d(f,m,x,g,p){l=m,a=l===1?-8.41:-9.86,c=l*(f*1.15%32-16);let y=f*5.52,v=Math.sin(y),S=.03*Math.cos(y*2),A=.864+S,w=3418404,E=2568259;u(0,A+.285,0,.205,.393,.16,x),u(0,A+.701,.026,.116,.16,.118,g),u(0,A+.777,-.014,.124,.117,.126,w),u(0,A+.705,.135,.032,.027,.032,g);let R=[.245,A+.125,.302];for(let F of[-1,1]){let D=[F*.104,A-.395,F*v*.156+.09],N=[F*.107,.073+.135*Math.max(0,F*Math.cos(y)),F*v*.336];h([F*.104,A,0],D,.094,E),h(D,N,.07,E),u(N[0],N[1]-.012,N[2]+.033,.074,.057,.132,15459288);let H=[F*.213,A+.181,-F*v*.096],L=F===1?R:[F*.221,A-.08,.072+v*.225];h([F*.153,A+.48,0],H,.079,x),h(H,L,.066,x),u(...L,.045,.075,.045,g)}let T=1+.087*Math.sin(f*2),b=.32+.022*Math.sin(y*3);u(.39,b,T,.117,.137,.285,p),u(.39,b+.122,T+.211,.126,.134,.133,p),u(.39,b+.09,T+.331,.076,.067,.111,p),u(.39,b+.118,T+.421,.04,.034,.027,w),h([.39,b,T-.19],[.39+.105*Math.sin(y*2),b+.163,T-.425],.043,p);for(let F of[-1,1]){u(.39+.103*F,b+.14,T+.19,.044,.099,.078,w);for(let D of[-1,1]){let N=.39+F*.075,H=T+.172*D;h([N,b,H],[N,.025+.077*Math.max(0,F*D*Math.sin(y*1.74)),H+.12*D*F*Math.cos(y*1.74)],.038,p)}}let P=[.33,.533,.65];h(R,P,.009,10106661),h(P,[.39,b+.076,T+.164],.009,10106661)}return(f,m,x,g)=>{e.visible=g.x<-2,e.visible&&(o=0,d(f+11,1,10900532,12946026,11761731),d(f*.91+24,-1,2510932,8672825,14141364),e.count=o,e.material.color.setScalar(.06+.86*m+.28*x),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0)}}var Qe=(s,e)=>s+Math.random()*(e-s),Ms=s=>Math.min(1,Math.max(0,s)),uu=([s,,e])=>s>-.75&&s<1.44&&e<.265,Gd=[15500,2950,1150,470],Hd=[1,.66,.38,.14],R_=["living","office","bedroom"];function I_(s,e,t){let n=.001,i=.999;for(let r=0;r<3;r++){let o=e[r]-s[r]||1e-10,a=(t[r]-s[r])/o,c=(t[r+3]-s[r])/o;if(n=Math.max(n,Math.min(a,c)),i=Math.min(i,Math.max(a,c)),i<n)return!1}return!0}function P_(s){let e=Math.ceil(s.sampleRate*5.73),t=s.createBuffer(1,e,s.sampleRate),n=s.createBuffer(1,e,s.sampleRate),i=t.getChannelData(0),r=n.getChannelData(0),o=0,a=0,c=0;for(let l=0;l<e;l++){let u=Math.random()*2-1;o=.997*o+.014*u,a=.964*a+.045*u,c=.61*c+.112*u,i[l]=u*.44,r[l]=o+a+c+.073*u}return{white:t,pink:n}}function L_(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(.34*e),e);for(let i=0;i<2;i++){let r=t.getChannelData(i);for(let o=Math.round(.019*e);o<r.length;o++)r[o]=Qe(-1,1)*.03*Math.exp(-21*o/e);for(let o of[.006,.011,.017,.026,.041]){let a=Math.round(e*(o+Qe(-.001,.001)));r[a]+=Qe(.13,.22)*Math.exp(-25*o)}}let n=s.createConvolver();return n.normalize=!1,n.buffer=t,n}function Wd(s,e){let t,n,i,r,o,a,c=!0,l,u,h=!0,d=-1,f=0,m=[0,0,0],x={},g={},p=[],y=new WeakMap;function v(ae){let ce=t.createGain();return ce.gain.value=ae,ce}function S(ae,ce,Te){let fe=t.createBiquadFilter();return fe.type=ae,fe.frequency.value=ce,fe.Q.value=Te,fe}function A(ae,ce,Te=.065){Math.abs((y.get(ae)??ae.value)-ce)<1e-4||(y.set(ae,ce),ae.setTargetAtTime(ce,t.currentTime,Te))}function w(ae){let ce=0;for(let Te of u||[])if(I_(m,ae,Te)&&++ce===2)break;return uu(m)!==uu(ae)?h?ce:Math.min(3,2+ce):ce?ce+1:0}function E(ae,ce=!1){let Te=t.createPanner();Te.panningModel="equalpower",Te.refDistance=.82,Te.rolloffFactor=.94,Te.setPosition(...ae);let fe=w(ae),C=v(Hd[fe]),U=S("lowpass",Gd[fe],-3);return U.connect(C).connect(Te).connect(i),ce&&p.push({point:ae,level:C,eq:U,h:fe}),U}function R(ae,ce,Te,fe,C="pink"){let U=v(0);U.connect(ce);let W,M;C==="sine"?(W=t.createOscillator(),W.frequency.value=Te,W.connect(U),W.start()):(W=t.createBufferSource(),W.buffer=a[C],W.loop=!0,W.playbackRate.value=Qe(.96,1.04),M=S("lowpass",Te,-3),W.connect(M).connect(U),W.start(0,Math.random()*W.buffer.duration)),x[ae]=(_,z,ee)=>{A(U.gain,_*fe*.61,ee),z&&A((M||W).frequency,z,ee)}}let T,b,P,F,D,N,H,L={};function k(){t=new AudioContext,i=v(1),n=v(0),r=v(.22),i.connect(L_(t)).connect(r).connect(n),i.connect(n);let ae=t.createDynamicsCompressor();ae.threshold.value=-13,ae.knee.value=8,ae.ratio.value=6,o=S("lowpass",18e3,-3),n.connect(o).connect(S("highpass",38,-3)).connect(ae).connect(t.destination),a=P_(t);let ce=E([-6.11,1.46,.87],!0),Te=E([-6.11,1.26,-.64],!0);N=E([7.76,1.47,.43],!0),R("road",ce,320,.36),R("compressor",Te,118,.021,"sine"),R("blower",Te,670,.48),R("tiresN",Te,900,.37,"white"),R("tiresS",ce,900,.37,"white"),R("leaves",N,1750,.16),R("rain",ce,4200,.27,"white"),R("rainEast",N,2900,.18,"white"),R("purifier",E([4.88,.34,1.41],!0),790,.19),R("desk",E([2.17,.79,-.87],!0),750,.135),R("depth",i,246,.54),R("glide",i,325,.088);for(let[_,z,ee]of[["living",-4.75,.2],["office",2.76,-.1],["bedroom",6.2,.25]]){let j=E([z,2.52,ee],!0);R(_,j,430,.35),R(_+"Motor",j,118,.011,"sine")}let fe=E([-3.16,.42,-.51],!0);R("fridge",fe,380,.158),R("hum",fe,59.93,.017,"sine"),R("coil",fe,120.09,.009,"sine"),P=E([-1.12,.92,.062],!0);let C=E([1.05,.67,-.37],!0);R("spray",C,4860,.53,"white"),R("tile",C,955,.36),R("water",P,5200,.46,"white"),R("drain",P,630,.255),F=E([.267,.83,-.907],!0),D=E([-.301,.41,-.695],!0),R("lavatory",F,4190,.39,"white"),R("porcelain",F,1060,.24),R("spout",C,2150,.55,"white");for(let[_,z]of[["kitchen",P],["bath",F],["tub",C]])L[_]=z,R(_+"Outlet",z,560,.65),R(_+"Spill",z,3270,.65,"white");R("swirl",D,940,.83),R("refill",D,3100,.33,"white"),R("gas",E([-2.17,.98,-.99],!0),2120,.195,"white");let U=E([-5.39,.73,-.755],!0);b=v(0),b.connect(U),T=v(0);let W=v(0),M=E([5.344,.76,1.36],!0);H=v(0),T.connect(W).connect(U),T.connect(H).connect(M),x.tvFire=_=>A(W.gain,+_),R("projectorFan",M,1080,.13),R("embers",T,255,.39),R("fire",T,2150,.18,"white"),document.addEventListener("visibilitychange",O)}function O(){clearTimeout(l);let ae=c&&!document.hidden;ae&&t.resume().catch(()=>{}),n.gain.setTargetAtTime(ae?.85:0,t.currentTime,.023),ae||(l=setTimeout(()=>t.suspend().catch(()=>{}),160)),d=-1}function X(){return t||k(),c=!c,O(),c}let Z=["pointerdown","keydown","touchend"];function q(){for(let ae of Z)window.removeEventListener(ae,q,!0);t||k(),O()}for(let ae of Z)window.addEventListener(ae,q,!0);let te;function se(ae,ce){t||k(),c||X(),!te&&(ae.crossOrigin="anonymous",te=v(0),t.createMediaElementSource(ae).connect(te).connect(E(ce.toArray(),!0)))}function re(ae){te&&A(te.gain,ae*.8,.08)}function oe(ae,ce,Te,fe,C,U){let W=t.currentTime+C,M=v(0);return M.gain.setValueAtTime(0,W),M.gain.linearRampToValueAtTime(Te,W+U),M.gain.exponentialRampToValueAtTime(1e-5,W+fe),M.connect(ae),ce.stop(W+fe+.01),M}function Y(ae,ce,Te,fe,C,U=0,W=.004){let M=t.createOscillator();M.frequency.setValueAtTime(ce,t.currentTime+U),M.frequency.exponentialRampToValueAtTime(Te,t.currentTime+U+C*.43),M.start(t.currentTime+U),M.connect(oe(ae,M,fe,C,U,W))}function K(ae,ce,Te,fe,C=0,U=.002){let W=t.createBufferSource();W.buffer=a.white,W.start(t.currentTime+C,Qe(0,4)),W.connect(S("bandpass",ce,.74)).connect(oe(ae,W,Te,fe,C,U))}function le(ae,ce,Te=2.8){if(!t||!c||document.hidden)return;let fe=ae==="alexa"?[7.575,.78,1.385]:ce?.toArray(),C=fe?E(fe):i,U=.42+.58*Ms(Te/5);switch(ae.split(":")[0]){case"kick":case"bounce":{let W=ae==="kick"?1:U*.72;K(C,830,.76*W,.14),Y(C,151,68,.23*W,.19),Y(C,255,194,.052*W,.255,.008);break}case"cloth":case"bump":K(C,545,U*.68,.26,.006,.024),K(C,2660,U*.095,.21),ae==="bump"&&Y(C,104,48,U*.12,.18);break;case"roll":for(let W=0;W<6;W++)K(C,Qe(320,510),.5-W*.052,.18,W*W*.012,.02);break;case"closetL":case"closetR":case"drawer":case"fridge":case"freezer":case"bathDoor":case"lift":K(C,1160,.45,.083),K(C,305,.67,.37,.015,.056),Y(C,132,73,.116,.18,.254),K(C,712,.48,.14,.258);break;case"splash":K(C,690,1.2,.42,0,.024),K(C,2300,.48,.29,.06,.031);for(let W=0;W<6;W++){let M=Qe(130,640);Y(C,M,M*1.85,.063,.107,W*.039)}break;case"candle":ae==="candle:light"?(K(C,2900,.5,.09,0,.004),K(C,1300,.32,.16,.03,.01),K(C,520,.24,.55,.14,.08)):(K(C,480,.55,.32,0,.05),K(C,1500,.16,.22,.02,.04));break;case"duck":{let W=Qe(438,589);for(let M=1;M<=5;M++)Y(C,W*M*1.14,W*M*.69,.135/M,.26,0,.046);K(C,1250,.32,.21,.01,.051);break}case"drain":Y(C,741,285,.076,.071),K(C,680,.61,.125,.012);break;case"flush":Y(C,495,234,.09,.092),K(C,1950,.4,.115,.03),Y(C,171,74,.08,.16,.24);break;case"shower":case"blind":K(C,1320,.26,.57,0,.038);for(let W=0;W<7;W++)K(C,Qe(2600,4420),Qe(.09,.21),.066,.048*W+Qe(0,.021));break;case"stove":for(let W=0;W<3;W++)K(C,3020,.44,.035,.071*W);break;case"alexa":Y(C,659,659,.067,.42),Y(C,988,988,.062,.62,.108);break;case"screen":K(C,1610,.4,.072),Y(C,420,305,.06,.048);break;default:K(C,2580,.43,.041),K(C,1340,.58,.056,.027),Y(C,573,350,.064,.066,.025)}}function pe(ae,ce,Te,fe){return ce<(g[ae]||0)?!1:(g[ae]=ce+Qe(Te,fe),!0)}let me=[[45,64,71,72],[41,60,64,69],[48,64,67,71],[43,62,69,71]];function Ie(){let ae=f%8,ce=me[Math.floor(f/8)%me.length];if(f++,ae===3||ae===7||ae===5&&Math.random()<.6)return;let fe=440*2**((ce[[0,2,3,0,1,3,2,0][ae]]-69)/12),C=ae?Qe(.029,.046):.057;Y(b,fe,fe,C,ae?2.7:4.5,0,.028),Y(b,fe*2.004,fe*2,C*.36,1.4,0,.009)}let Ye=0,Ne=1;function je(ae,ce,Te,fe){pe("car",ae,8,36-19*Te)&&(Ye=ae+Qe(2.5,5),Ne=Qe(5,11)*(Math.random()<.5?-1:1));let C=(ae-Ye)*Ne,U=1/(1+((C+.64)/4.1)**2),W=1/(1+((C-.87)/4.1)**2),M=.35+.45*Te+.55*fe;x.road((.36+.46*Te)*ce+W*.28,265+W*232),x.tiresN(U*M,610+1100*U),x.tiresS(W*M,610+1100*W)}function G(ae,ce,Te=0,fe=12){if(!t||!c||document.hidden||ae-d<.032)return;let C=ae-d;if(A(o.frequency,18e3*Math.pow(.032,ce.immersion),.055),x.depth(ce.immersion,215+64*Math.sin(ae*1.57)),ce.immersion>.2&&pe("bubble",ae,.13,.62)){let B=Qe(127,307);Y(i,B,B*1.85,.064,.18,.006,.027)}let U=s.position,W=Math.hypot(U.x-m[0],U.y-m[1],U.z-m[2]);x.glide(C<.25?Ms(W/C/5):0,330,.11),d=ae;let M=t.listener,_=s.matrixWorld.elements;s.position.toArray(m),M.setPosition(...m),M.setOrientation(-_[8],-_[9],-_[10],_[4],_[5],_[6]);let z=m[0];u||(u=ce.boxes.filter(B=>B[1]<.1&&B[4]>2.52)),h=ce.bathDoor;for(let B of p){let xe=w(B.point);B.h!==xe&&(B.h=xe,A(B.level.gain,Hd[xe],.093),A(B.eq.frequency,Gd[xe],.095))}A(r.gain,uu(m)?.59:z>4||z<-3.5?.18:.32);let ee=ce.mode==="live"?Ms(Math.min(fe-5.5,22-fe)/2):{day:1,dusk:.58,night:0}[ce.mode],j=Te>=51&&!(Te>=71&&Te<=77)?1:0,J=.86+.1*Math.sin(ae*.71)+.04*Math.sin(ae*1.91);if(je(ae,J,ee,j),x.rain(j*J),x.rainEast(j*J),x.leaves(J*(.47+.42*ee),780+760*J),g.birds??=ae+Qe(5,19),ee>.2&&!j&&pe("birds",ae,19,58)){let B=Qe(1850,2350);Y(N,B,B*1.28,.014,.19,.28,.031),Y(N,B*1.43,B*.97,.011,.29,.484,.026)}x.purifier(J),x.compressor(+ce.ac,118+Math.sin(ae)*2,.47),x.blower(+ce.ac,710+Math.sin(ae*.736)*110,.51),x.desk(+ce.monitors,665+78*Math.sin(.41*ae),.23);for(let B of R_){let xe=e?.get("fan:"+B),_e=(xe?.userData.rpm??[0,1.05,3.5,8.7][ce.fans[B]])/8.7,ye=.92+.08*Math.sin(5*(xe?.rotation.y??ae));x[B](Math.sqrt(_e)*ye,235+700*_e),x[B+"Motor"](_e*ye)}let Me=ce.fridge||ce.freezer?1.34:.82;x.fridge(Me),x.hum(Me),x.coil(Me);let{kitchen:de,bath:Ae,tub:Ee}=ce.water,ue=B=>(B.level-B.floor)/(B.rim-B.floor);for(let B of[de,Ae,Ee]){let xe=B.kind,_e=B.outflow/(xe==="tub"?.03:.006),ye=B.submerged?0:B.spill/(xe==="tub"?.01:.002);if(x[xe+"Outlet"](Math.sqrt(_e)*Qe(.83,1.14),280+270*ue(B)),x[xe+"Spill"](Math.sqrt(ye)*Qe(.9,1.13),Qe(2440,3610),.17),_e>.035&&pe(xe+"Bubble",ae,.063,.27)){let ge=Qe(98,241)*(1.34-.57*ue(B));Y(L[xe],ge,ge*1.7,.042,.143)}}if(x.spout(+ce.tubTap*Qe(.95,1.07),2320-980*ue(Ee)),x.spray(+ce.valve*Qe(.96,1.04),Qe(4190,5400)-1110*ue(Ee)),x.tile(+ce.valve*Qe(.92,1.08)),x.water(+ce.tap*Qe(.92,1.08),Qe(3940,5860)),x.drain(+ce.tap*Qe(.77,1.1),485+540*ue(de)),ce.tap&&pe("splash",ae,.075,.36)){let B=Qe(370,1350);Y(P,B,B*1.7,.024,.059)}if(x.lavatory(+ce.bathTap*Qe(.91,1.08),Qe(3900,4700)),x.porcelain(+ce.bathTap*Qe(.78,1.1),740+830*ue(Ae)),ce.bathTap&&pe("porcelain",ae,.064,.22)){let B=Qe(650,1520);Y(F,B,B*1.53,.021,.073)}let ve=ae-ce.flushAt,ke=Ms(ve*2.4)*Ms((2.63-ve)*2.6),Oe=Ms((ve-2.18)*3)*Ms((5-ve)*1.6);if(x.swirl(ke*Qe(.9,1.1),530+890*ke+130*Math.sin(ve*11)),x.refill(Oe+ke*.74,Oe?3400:2220),ve>1.3&&ve<2.75&&pe("gulp",ae,.035,.118)){let B=Qe(85,189);Y(D,B,B*1.86,.093,.155,0,.014),K(D,B*2.7,.86,.23,0,.018)}x.gas(+ce.stove*Qe(.95,1.05));let Se=ce.screens.getMode();A(b.gain,+(Se==="spotify")),Se==="spotify"&&pe("note",ae,.46,.46)&&Ie();let Be=Se==="fireplace"||ce.projector;A(T.gain,+Be),x.tvFire(Se==="fireplace"),A(H.gain,ce.projector?.67:0),x.projectorFan(+ce.projector,940,.42),Be&&(x.embers(Qe(.76,1.09)),x.fire(Qe(.4,.9)),pe("crackle",ae,.13,1.43)&&(K(T,Qe(980,3400),Qe(.16,.46),Qe(.04,.15)),Math.random()<.35&&K(T,2450,.15,.054,.064)))}return{update:G,foley:le,toggle:X,vinyl:se,vinylLevel:re,get enabled(){return c}}}var D_=new Le().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),vr=new Xe,yo=new ze,_r=new V,yr=new V,hu=new V,bc=new V,Mc=new V,bo=new Le,Mo=new fn,Ti=new Xe,Xd=new Xe,qd=new Le,Yd=new Le,Zd=new Le;function jd(s,{color:e,clipBias:t=0,samples:n=0}){let i=new Ke(s);i.isReflector=!0;let r=new ct({name:"PlanarMirror",uniforms:lr.clone(wi.ReflectorShader.uniforms),vertexShader:wi.ReflectorShader.vertexShader,fragmentShader:wi.ReflectorShader.fragmentShader}),o=new Le,a=new Yt(1,1,{samples:n,type:Vn});r.uniforms.tDiffuse.value=a.texture,r.uniforms.color.value=new Re(e),r.uniforms.textureMatrix.value=o,i.material=r;let c=new St;c.userData.reflection=!0,i.camera=c;let l=[];{let{position:h}=s.attributes,d=new it().setFromBufferAttribute(h),f=(d.min.z+d.max.z)/2;for(let m of[d.min.x,d.max.x])for(let x of[d.min.y,d.max.y])l.push(new V(m,x,f))}let u=0;return i.lastDrawn=-1e9,i.draw=(h,d,f,m,x)=>{if(yr.setFromMatrixPosition(i.matrixWorld),hu.setFromMatrixPosition(f.matrixWorld),bo.extractRotation(i.matrixWorld),_r.set(0,0,1).applyMatrix4(bo),bc.subVectors(yr,hu),bc.dot(_r)>0)return!1;bc.reflect(_r).negate().add(yr),bo.extractRotation(f.matrixWorld),Mc.set(0,0,-1).applyMatrix4(bo).add(hu),Mc.subVectors(yr,Mc).reflect(_r).negate().add(yr),c.position.copy(bc),c.up.set(0,1,0).applyMatrix4(bo).reflect(_r),c.lookAt(Mc),c.far=f.far,c.updateMatrixWorld(),c.projectionMatrix.copy(f.projectionMatrix),Zd.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(i.matrixWorld);let g=1,p=-1,y=1,v=-1,S=!1;for(let O of l){if(vr.set(O.x,O.y,O.z,1).applyMatrix4(Zd),vr.w<=1e-4){S=!0;break}let X=vr.x/vr.w,Z=vr.y/vr.w;g=Math.min(g,X),p=Math.max(p,X),y=Math.min(y,Z),v=Math.max(v,Z)}S&&(g=y=-1,p=v=1),h.getDrawingBufferSize(yo);let A=4/yo.x,w=4/yo.y;if(g=Math.max(-1,g-A),p=Math.min(1,p+A),y=Math.max(-1,y-w),v=Math.min(1,v+w),p-g<=A||v-y<=w)return!1;let E=(p-g)/2*yo.x*m,R=(v-y)/2*yo.y*m,T=Math.min(1,x/Math.max(E,R));E=Math.max(8,Math.ceil(E*T)),R=Math.max(8,Math.ceil(R*T));let b=O=>Math.min(Math.ceil(x/128)*128,Math.ceil(O/128)*128),P=a.width,F=a.height;u=E<P/2&&R<F/2?u+1:0,(E>P||R>F||u>90)&&(a.setSize(Math.max(b(E),u>90?0:P),Math.max(b(R),u>90?0:F)),u=0),a.viewport.set(0,0,E,R),a.scissor.set(0,0,E,R),a.scissorTest=!0;let D=2/(p-g),N=2/(v-y);qd.set(D,0,0,-(p+g)/(p-g),0,N,0,-(v+y)/(v-y),0,0,1,0,0,0,0,1),c.projectionMatrix.premultiply(qd),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),Yd.makeScale(E/a.width,R/a.height,1),o.copy(Yd).multiply(D_).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse).multiply(i.matrixWorld),Mo.setFromNormalAndCoplanarPoint(_r,yr).applyMatrix4(c.matrixWorldInverse),Ti.set(Mo.normal.x,Mo.normal.y,Mo.normal.z,Mo.constant);let H=c.projectionMatrix.elements;Xd.set((Math.sign(Ti.x)+H[8])/H[0],(Math.sign(Ti.y)+H[9])/H[5],-1,(1+H[10])/H[14]),Ti.multiplyScalar(2/Ti.dot(Xd)),H[2]=Ti.x,H[6]=Ti.y,H[10]=Ti.z+1-t,H[14]=Ti.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),i.visible=!1;let L=h.getRenderTarget(),k=h.xr.enabled;return h.xr.enabled=!1,h.setRenderTarget(a),h.state.buffers.depth.setMask(!0),h.autoClear===!1&&h.clear(),h.render(d,c),h.xr.enabled=k,h.setRenderTarget(L),f.viewport!==void 0&&h.state.viewport(f.viewport),i.visible=!0,i.lastDrawn=performance.now(),!0},i.release=()=>{a.width>1&&(a.setSize(1,1),a.dispose())},i.getRenderTarget=()=>a,i}var Sc=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=_i.extractUrlBase(e);o=_i.resolveURL(l,this.path)}else o=_i.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new nr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ep){try{o[st.KHR_BINARY_GLTF]=new Du(e)}catch(h){i&&i(h);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ku(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:o[h]=new gu;break;case st.KHR_DRACO_MESH_COMPRESSION:o[h]=new Uu(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[h]=new Nu;break;case st.KHR_MESH_QUANTIZATION:o[h]=new Fu;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function U_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mu=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Re(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Gt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new us(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ro(u),l.distance=h;break;case"spot":l=new so(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},gu=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(i)}},xu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},vu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},yu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Gt),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Tu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vt)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Eu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Cu=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ru=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Iu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Pu=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},Lu=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==In.TRIANGLES&&l.mode!==In.TRIANGLE_STRIP&&l.mode!==In.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let x=new Le,g=new V,p=new wt,y=new V(1,1,1),v=new zn(m.geometry,m.material,d);for(let S=0;S<d;S++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,S),c.SCALE&&y.fromBufferAttribute(c.SCALE,S),v.setMatrixAt(S,x.compose(g,p,y));for(let S in c)if(S==="_COLOR_0"){let A=c[S];v.instanceColor=new Bi(A.array,A.itemSize,A.normalized)}else S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"&&m.geometry.setAttribute(S,c[S]);ht.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ep="glTF",So=12,Kd={JSON:1313821514,BIN:5130562},Du=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,So),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ep)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-So,r=new DataView(e,So),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Kd.JSON){let l=new Uint8Array(e,So+o,a);this.content=n.decode(l)}else if(c===Kd.BIN){let l=So+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Bu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Bu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=br[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}h(f)},a,l,Gt,d)})})}},Nu=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fu=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},wc=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,y=1-g,v=p-d+h;for(let S=0;S!==a;S++){let A=o[x+S+a],w=o[x+S+c]*u,E=o[m+S+a],R=o[m+S]*u;r[S]=y*A+v*w+g*E+p*R}return r}},N_=new wt,Ou=class extends wc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return N_.fromArray(r).normalize().toArray(r),r}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jd={9728:Nt,9729:bt,9984:Pa,9985:ir,9986:ps,9987:sn},$d={33071:Tn,33648:Ws,10497:Yn},fu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},F_={CUBICSPLINE:void 0,LINEAR:ns,STEP:ts},du={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function O_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),s.DefaultMaterial}function Ss(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function B_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function z_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k_(s){let e,t=s.extensions&&s.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pu(t.attributes):e=s.indices+":"+pu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+pu(s.targets[n]);return e}function pu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function zu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var G_=new Le,ku=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new U_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new cs(this.options.manager):this.textureLoader=new oo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ss(r,a,i),si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(_i.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=fu[i.type],a=br[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new He(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=fu[i.type],l=br[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(x=new l(a,p*f,i.count*f/u),v=new Ni(x,f/u),t.cache.add(y,v)),g=new Fi(v,c,d%f/u,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new He(x,c,m);if(i.sparse!==void 0){let p=fu.SCALAR,y=br[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,S=i.sparse.values.byteOffset||0,A=new y(o[1],v,i.sparse.count*p),w=new l(o[2],S,i.sparse.count*c);a!==null&&(g=new He(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,R=A.length;E<R;E++){let T=A[E];if(g.setX(T,w[E*c]),c>=2&&g.setY(T,w[E*c+1]),c>=3&&g.setZ(T,w[E*c+2]),c>=4&&g.setW(T,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Jd[d.magFilter]||bt,u.minFilter=Jd[d.minFilter]||sn,u.wrapS=$d[d.wrapS]||Yn,u.wrapT=$d[d.wrapT]||Yn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Nt&&u.minFilter!==bt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Ct(x);g.needsUpdate=!0,d(g)}),t.load(_i.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),si(h,o),h.userData.mimeType=o.mimeType||V_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ki,en.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zn,en.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){let h=i[st.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Gt),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,vt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tt);let u=r.alphaMode||du.OPAQUE;if(u===du.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===du.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let h=r.emissiveFactor;a.emissive=new Re().setRGB(h[0],h[1],h[2],Gt)}return r.emissiveTexture!==void 0&&o!==tn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),si(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ss(i,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Qd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=k_(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Qd(new at,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?O_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],g=o[f],p,y=l[f];if(g.mode===In.TRIANGLES||g.mode===In.TRIANGLE_STRIP||g.mode===In.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Wr(x,y):new Ke(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===In.TRIANGLE_STRIP?p.geometry=iu(p.geometry,mo):g.mode===In.TRIANGLE_FAN&&(p.geometry=iu(p.geometry,cr));else if(g.mode===In.LINES)p=new pi(x,y);else if(g.mode===In.LINE_STRIP)p=new rs(x,y);else if(g.mode===In.LINE_LOOP)p=new qr(x,y);else if(g.mode===In.POINTS)p=new bn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&z_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),si(p,r),g.extensions&&Ss(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ss(i,h[0],r),h[0];let d=new Vt;r.extensions&&Ss(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new St(_t.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new vi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new Le;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Xr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let v=0,S=d.length;v<S;v++){let A=d[v],w=f[v],E=m[v],R=x[v],T=g[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,w,E,R,T);if(b)for(let P=0;P<b.length;P++)p.push(b[P])}let y=new to(r,void 0,p);return si(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,G_)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new tr:l.length>1?u=new Vt:l.length===1?u=l[0]:u=new ht,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),si(u,r),r.extensions&&Ss(n,u,r),r.matrix!==void 0){let h=new Le;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Vt;n.name&&(r.name=i.createUniqueName(n.name)),si(r,n),n.extensions&&Ss(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof en||d instanceof Ct)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Hi[r.path]===Hi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Hi[r.path]){case Hi.weights:l=Kn;break;case Hi.rotation:l=Jn;break;case Hi.translation:case Hi.scale:l=$n;break;default:n.itemSize===1?l=Kn:l=$n;break}let u=i.interpolation!==void 0?F_[i.interpolation]:ns,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+Hi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Jn?Ou:wc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function H_(s,e,t){let n=e.attributes,i=new it;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),a.normalized){let u=zu(br[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,c=new V;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=zu(br[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ut;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Qd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Bu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ot.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),si(s,e),H_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?B_(s,e.targets,t):s})}function tp(s,e,t,n){let i=new Vt;i.visible=!1,s.add(i);let r=new no(16774113,10192760,2.1),o=new us(16773852,1.7);o.position.set(-2,4,-3),s.add(r,o);let a;new Sc().load("./assets/flying_benson.glb",d=>{i.add(d.scene),i.scale.setScalar(1.14);let f=d.scene.getObjectByName("benson_body");if(f?.isMesh){let m=f.geometry.attributes.position;a={pos:m,rest:m.array.slice()}}});let c=!0,l=!1,u=[];for(let[d,f]of e){if(!d.startsWith("mirror:"))continue;let m=f.children[0],x=m.geometry.clone(),g=new V().fromBufferAttribute(x.attributes.normal,1).normalize();d==="mirror:knife"&&g.set(-.5,.078,-Math.sqrt(.75)).normalize(),d==="mirror:bed"&&g.set(1,0,0);let p=new wt().setFromUnitVectors(new V(0,0,1),g),y=new V().fromBufferAttribute(x.attributes.position,0).add(m.position).projectOnVector(g),v=m.position.clone().sub(y);x.translate(...v.toArray()).applyQuaternion(p.clone().invert());let S=jd(x,{color:12303807,clipBias:2e-4,samples:n?0:4});S.material.side=Tt,S.position.copy(y),S.quaternion.copy(p),m.visible=!1,f.add(S),S.onBeforeRender=(A,w,E)=>{if(!(l||E!==t)){l=!0,i.position.copy(E.position),i.position.y+=.019*Math.sin(performance.now()*.0035)-.043,i.rotation.set(.25*E.rotation.x,E.rotation.y,E.rotation.z,"YXZ");for(let R of u)R.mirror.visible=!1;i.visible=!0,S.draw(A,w,E,(n?.75:1)*h.quality,n?1280:2048),i.visible=!1;for(let R of u)R.mirror.visible=c;l=!1}},u.push({face:m,mirror:S})}function h(){c=!c;for(let{face:d,mirror:f}of u)d.visible=!c,f.visible=c}return h.quality=1,h.illuminate=(d,f)=>{r.intensity=.055+1.05*d+Number(f),o.intensity=.027+.9*d+.81*Number(f)},h.tick=()=>{let d=performance.now();if(a&&u.some(f=>d-f.mirror.lastDrawn<500)){let{pos:f,rest:m}=a;for(let x=0;x<f.count;x++){let g=x*3,p=Math.max(0,Math.abs(m[g])-.04);p>0&&f.setY(x,m[g+1]+p*.35*Math.sin(d*.008))}f.needsUpdate=!0}for(let{mirror:f}of u)d-f.lastDrawn>4e3&&f.release()},h}var Ac="https://bensonperry.com/",Gu=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit",hour12:!0});function np(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function Mt(s,e,t,n,i,r,o){s.font=i,s.fillStyle=r;let a=String(e||"");if(o&&s.measureText(a).width>o){for(;a&&s.measureText(a+"\u2026").width>o;)a=a.slice(0,-1);a+="\u2026"}return s.fillText(a,t,n),s.measureText(a).width}function wo(s,e,t,n){let i=np(t,n),r=new os(i.canvas);r.colorSpace=vt,r.anisotropy=4;let o=new tn({map:r,toneMapped:!1});return s.get(e)?.traverse(a=>{a.isMesh&&(a.material=o)}),{ctx:i,material:o,refresh(){r.needsUpdate=!0},power(a){o.color.set(a?16777215:0)}}}async function Ec(s,e=!1){let t=await fetch(new URL(s,Ac),{cache:"no-cache",signal:AbortSignal.timeout(12e3)});if(!t.ok)throw new Error(String(t.status));return e?t.text():t.json()}async function Vu(s){if(!/^data:image\/(jpeg|png|webp);base64,/.test(s))return null;let e=new Image;e.src=s;try{return await e.decode(),e}catch{return null}}async function W_(s){let e=new Image;e.crossOrigin="anonymous",e.src=s;try{return await e.decode(),e}catch{return null}}var Tc=new Map;function X_(s){if(!/^https:\/\/open\.spotify\.com\//.test(s||""))return Promise.resolve(null);if(!Tc.has(s)){let e="https://open.spotify.com/oembed?url="+encodeURIComponent(s);Tc.set(s,fetch(e,{signal:AbortSignal.timeout(12e3)}).then(t=>t.ok?t.json():null).then(t=>t?.thumbnail_url?W_(t.thumbnail_url.replace("ab67616d00001e02","ab67616d0000b273")):null).catch(()=>null).then(t=>(t||Tc.delete(s),t)))}return Tc.get(s)}async function q_(){let s=document.createElement("template");s.innerHTML=await Ec("/",!0);let e=r=>Array.from(s.content.querySelectorAll(r)),t=r=>e(r).map(o=>{let a=o.textContent.trim(),c=o.getAttribute("href"),l=new URL(c,Ac);return l.pathname.startsWith("/cdn-cgi/l/email-protection")&&(l.href="mailto:benson.perry@gmail.com"),{label:a,href:l.href}}).filter(o=>/^(https:|mailto:)/.test(o.href)),n=r=>Promise.all(e(r+" .album-wrap").slice(0,5).map(async o=>({href:o.getAttribute("href"),title:o.querySelector("img")?.alt,artist:o.querySelector(".album-tip span:last-child")?.textContent,cover:await Vu(o.querySelector("img")?.getAttribute("src"))}))),i=new Map;return await Promise.all(e("#league-recent img").map(async r=>{i.set(r.alt,await Vu(r.getAttribute("src")))})),{nav:t("header nav a"),projects:t(".project-name a"),thoughts:t(".thoughts-section li a"),recent:await n("#spotify-recent"),repeat:await n("#spotify-top"),champions:i}}function Y_(s,e,t){let n=s.createLinearGradient(0,0,110,675);n.addColorStop(0,"#19372e"),n.addColorStop(.55,"#111815"),n.addColorStop(1,"#080a0a"),s.fillStyle=n,s.fillRect(0,0,1200,675),s.fillStyle="#47da83",s.beginPath(),s.arc(65,49,21,0,Math.PI*2),s.fill(),s.strokeStyle="#122d22",s.lineWidth=3;for(let i=0;i<3;i++){let r=43+i*7;s.beginPath(),s.moveTo(51+i*2,r),s.quadraticCurveTo(67,r-5,79-i*2,r+3),s.stroke()}Mt(s,t?.app==="spotify"?"listening \xB7 spotify":"recent listens \xB7 spotify",100,60,"bold 34px Arial","#f7f9f7"),Mt(s,"on repeat",45,383,"bold 32px Arial","#f7f9f7");for(let[i,r]of[[88,e.recent],[408,e.repeat]])r.forEach((o,a)=>{let c=45+a*230;o.cover&&s.drawImage(o.cover,c,i,183,183),Mt(s,o.title,c,i+209,"bold 21px Arial","#ffffff",212),Mt(s,o.artist,c,i+233,"18px Arial","#bac4c0",217)})}function Z_(s,e,t){s.fillStyle="#091322",s.fillRect(0,0,1200,675),Mt(s,"recent games",45,62,"bold 37px Georgia","#efc877"),Mt(s,"league of legends",836,61,"bold 34px Georgia","#f5ede4");let n=Math.max(1,...e.map(i=>i.damage||0));e.forEach((i,r)=>{let o=91+r*112,a=i.win?"#77ddcf":"#ed9388";s.fillStyle=i.win?"#102c34":"#30212b",s.fillRect(42,o,1116,102);let c=t.get(i.champion);c&&s.drawImage(c,55,o+10,82,82),Mt(s,i.champion,160,o+44,"bold 29px Georgia","#f8ede2",275),Mt(s,i.queue,160,o+77,"22px Arial","#a7bac9",275),Mt(s,i.win?"win":"loss",450,o+44,"bold 27px Arial",a),Mt(s,i.minutes+" min",450,o+77,"20px Arial","#a7bac9"),Mt(s,[i.kills,i.deaths,i.assists].join(" / "),626,o+62,"bold 29px monospace","#f8ede2"),Mt(s,Number(i.damage).toLocaleString("en-US")+" damage",901,o+46,"22px Arial","#e8e7e2"),s.fillStyle=a,s.fillRect(901,o+64,216*i.damage/n,7)})}function j_(s){let e=wo(s,"tv",1200,675),t=["spotify","league","fireplace","off"],n=document.createElement("video");n.muted=n.loop=n.playsInline=!0,n.preload="none",n.src="./assets/fireplace.mp4";let i=new Yr(n);i.colorSpace=vt;let r=e.material.map,o=0,a=!1;function c(){a||t[o]==="fireplace"?n.play().catch(()=>{}):n.pause()}return{fire:i,project(l){a=l,c()},mode:()=>t[o],next(){o=(o+1)%t.length;let l=t[o]==="fireplace";e.material.map=l?i:r,e.material.needsUpdate=!0,c()},draw(l,u,h){t[o]!=="fireplace"&&(t[o]==="spotify"&&Y_(e.ctx,l,h),t[o]==="league"&&Z_(e.ctx,u,l.champions),t[o]==="off"&&(e.ctx.fillStyle="#060809",e.ctx.fillRect(0,0,1200,675)),e.refresh())}}}function K_(s){let e=wo(s,"tidbyt",320,160),t=np(64,32),n=e.ctx,i={ocean:"#17579b",ember:"#af3918",aurora:"#0b925f",lavender:"#9262db",forest:"#36732a",mono:"#6a707b",sunset:"#c53553"},r=Object.keys(i),o,a=0,c=.9;return{async poll(){let l=await Ec("https://apt-tidbyt-live.bensonperry.workers.dev/latest");if(!l.ok)return;let u=await Vu("data:image/png;base64,"+l.fgPngBase64);u&&(o=u);let h=l.styles?.filter(d=>Object.hasOwn(i,d));return h?.length&&(r=h),c=Math.max(.35,Math.min(1,(l.brightness||90)/100)),l.presence},next(){a++},draw(l){let u=r[(Math.floor(Date.now()/15e3)+a)%r.length],h=31+18*Math.sin(.65*l),d=16+12*Math.cos(.41*l),f=t.createRadialGradient(h,d,0,h,d,39);f.addColorStop(0,i[u]),f.addColorStop(1,"#030815"),t.fillStyle=f,t.fillRect(0,0,64,32),o?(t.globalCompositeOperation="screen",t.drawImage(o,0,0,64,32),t.globalCompositeOperation="source-over"):Mt(t,Gu.format(new Date),2,20,"bold 11px monospace","white",61),n.fillStyle="#030406",n.fillRect(0,0,320,160),n.imageSmoothingEnabled=!1,n.globalAlpha=c,n.drawImage(t.canvas,0,0,320,160),n.globalAlpha=1;for(let m=0;m<320;m+=5)n.fillRect(m,0,1,160);for(let m=0;m<160;m+=5)n.fillRect(0,m,320,1);e.refresh()}}}function J_(s,e){let t=Gu.format(e).split(" ")[0].padStart(5),n=s.ctx;n.fillStyle="#06090c",n.fillRect(0,0,256,106);let i=[63,6,91,79,102,109,125,7,127,111],r="#b5e9ff";n.fillStyle=r,n.shadowBlur=8,n.shadowColor="#55adff";for(let o=0;o<t.length;o++){let a=[17,67,124,148,198][o],c=t[o];c===":"?e.getSeconds()%2===0&&(n.fillRect(a,35,8,8),n.fillRect(a,62,8,8)):[[4,0,33,6],[36,5,6,32],[36,42,6,32],[4,73,33,6],[0,42,6,32],[0,5,6,32],[4,36,33,6]].forEach(([u,h,d,f],m)=>{i[c]&1<<m&&n.fillRect(a+u,13+h,d,f)})}s.refresh()}function $_(s,e){let t=s.createLinearGradient(0,0,0,162);t.addColorStop(0,"#1e2b47"),t.addColorStop(.62,"#805666"),t.addColorStop(1,"#e6a16e"),s.fillStyle=t,s.fillRect(0,0,1200,162);for(let i=1;i<74;i++){let r=(i*239.1+e*.32)%1200,o=9+(i*i*43+i*13)%77;Mt(s,i%7?"\xB7":"+",r,o,"12px monospace",i%4?"#bfaeb2":"#f8dcbb")}s.fillStyle="#ffdec0",s.beginPath(),s.arc(959,44,18,0,Math.PI*2),s.fill();for(let i=0;i<38;i++){let r=i*32,o=65+i*37%69,a=i%3?"#232839":"#38334a";s.fillStyle=a,s.fillRect(r,o,31,162-o),i%4===0&&s.fillRect(r+6,o-11,16,11),i%9===0&&s.fillRect(r+13,o-28,2,28);for(let c=o+10;c<156;c+=11)for(let l=0;l<3;l++){let u=Math.sin(i*712+c*14+l*563+Math.floor(e*.4+i)*.07);u>.02&&(s.fillStyle=u>.68?"#f5ce8e":"#a88068",s.fillRect(r+5+8*l,c,4,6))}}s.fillStyle="#222d42",s.fillRect(0,148,1200,14);for(let i=0;i<138;i++){let r=4*Math.sin(e+i*8.15);s.fillStyle=i%5?"#505773":"#be976e",s.fillRect(83*i%1200+r,149+i*i%12,7+r,1)}Mt(s,"\xB7 \xB7 \u2708",(e*25+425)%1260-54,29,"16px monospace","#ecdbc4")}function Q_(s){let e=wo(s,"monitor",1200,532),t=e.ctx,n=[];function i(a,c,l,u,h){h&&/^(https:|mailto:)/.test(h.href)&&n.push({x:a,y:c,w:l,h:u,href:h.href})}function r(a,c,l,u,h="18px Georgia"){let d=Mt(t,a.label,c,l,h,"#344d57",u);return i(c-3,l-18,d+6,22,a),d}function o(a){n.length=0,t.fillStyle="#f6f1e8",t.fillRect(0,162,1200,370),Mt(t,"benson perry",36,204,"bold 31px Georgia","#4a3b31"),i(34,175,211,33,{href:Ac});let c=298;for(let l of a.nav)c+=r(l,c,202,144,"19px Georgia")+22;Mt(t,"projects",36,246,"bold 22px Georgia","#5e5144"),Mt(t,"thoughts",787,246,"bold 22px Georgia","#5e5144"),a.projects.slice(0,27).forEach((l,u)=>{let h=Math.ceil(Math.min(27,a.projects.length)/3);r(l,36+243*Math.floor(u/h),278+26*(u%h),231)}),a.thoughts.slice(0,5).forEach((l,u)=>r(l,787,278+u*24,379)),Mt(t,"recent listens",787,414,"bold 20px Georgia","#5e5144"),a.recent.forEach((l,u)=>{let h=787+u*73;l.cover&&t.drawImage(l.cover,h,425,63,63),i(h,425,63,63,l)})}return{power:e.power,drawSite:o,animate(a,c){$_(t,a),t.fillStyle="#151a22",t.fillRect(0,504,1200,28),c&&(t.fillStyle=c.active?"#65d4a7":"#74797c",t.beginPath(),t.arc(25,518,5,0,Math.PI*2),t.fill(),Mt(t,{league:"playing league",spotify:"listening \xB7 spotify"}[c.app]||(c.active?"online at desk":"away"),41,524,"16px Arial","#d7dbe5")),Mt(t,Gu.format(new Date),1095,524,"16px Arial","#e2e6ed"),e.refresh()},open(a){let c=a.x*1200,l=(1-a.y)*532,u=n.find(h=>c>=h.x&&c<h.x+h.w&&l>=h.y&&l<h.y+h.h);window.open(u?.href||Ac,"_blank","noopener,noreferrer")}}}function ey(s){let e=wo(s,"portraitMonitor",480,832),t=e.ctx,n=`import * as THREE from 'three'

const viewport = new THREE.Scene()
const clock = new THREE.Clock()

function frame(now) {
  const delta = clock.getDelta()
  const t = now * 0.001

  for (const blade of fans) {
    blade.rotation.y += delta * 3
  }

  const drift = Math.cos(t * 0.4)
  const sunset = windowLight(drift)
  sky.color.copy(sunset)

  const local = camera.position
  const direction = new THREE.Vector3()
  camera.getWorldDirection(direction)

  if (local.x < 0) {
    updateWindows(t, direction)
    animateLeaves(t)
  }

  controls.update(delta)
  renderer.render(viewport, camera)
  requestAnimationFrame(frame)
}

requestAnimationFrame(frame)`;return t.fillStyle="#171a24",t.fillRect(0,0,480,832),Mt(t,"apartment.js",24,31,"bold 16px monospace","#d5e5fb"),n.split(`
`).forEach((i,r)=>{let o=68+r*22;Mt(t,String(r+1),19,o,"15px monospace","#636f82");let a=56;for(let c of i.split(/(\b\w+\b)/)){let l="#becbda";/^(import|from|const|function|for|if|of|new)$/.test(c)?l="#dda1f3":/^[A-Z]/.test(c)?l="#66d6d4":/^\d+$/.test(c)?l="#fac68f":i.includes(c+"(")&&(l="#84b8f6"),a+=Mt(t,c,a,o,"16px monospace",l)}}),e.refresh(),e}function ip(s){let e=j_(s),t=Q_(s),n=ey(s),i=K_(s),r=wo(s,"ovenClock",256,106),o={recent:[],repeat:[],nav:[],projects:[],thoughts:[],champions:new Map},a=[],c,l=!0,u=0,h=0,d=0,f=0,m=-1,x=()=>e.draw(o,a,c);function g(){q_().then(p=>{if(!p.projects.length&&!p.recent.length)return;o=p,t.drawSite(o),d=0,x();let y=[...p.recent,...p.repeat];Promise.all(y.map(async v=>{let S=await X_(v.href);S&&(v.cover=S)})).then(()=>{o===p&&x()})}).catch(()=>{}),Promise.allSettled([Ec("/league-history.json"),Ec("/league-client-history.json")]).then(([p,y])=>{let v=[...p.value?.recent||[],...y.value?.games||[]];if(!v.length)return;let S=new Map(v.map(A=>[String(A.gameId),A]));a=Array.from(S.values()).sort((A,w)=>w.startedAt-A.startedAt).slice(0,5),x()})}return t.drawSite(o),x(),{getMode:e.mode,fire:e.fire,project:e.project,getPresence:()=>c,setMonitors(p){l=p,t.power(p),n.power(p),d=0},activate(p,y){switch(p){case"tv":case"remote":return e.next(),x(),!0;case"tidbyt":return i.next(),f=0,!0;case"monitor":return!l||!y?!1:(t.open(y),!0);default:return!1}},update(p,y=0){p>=u&&(u=p+60,g()),p>=h&&(h=p+30,i.poll().then(v=>{v&&v.app!==c?.app&&e.draw(o,a,v),v&&(c=v)}).catch(()=>{})),l&&y>-.5&&p>=d&&(d=p+.25,t.animate(p,c)),y<1.5&&p>=f&&(f=p+.14,i.draw(p)),m!==Math.floor(p)&&(m=Math.floor(p),J_(r,new Date))}}}var ws=s=>"https://is1-ssl.mzstatic.com/image/thumb/"+s+"/600x600bb.jpg",Mr=[["Linkin Park","Hybrid Theory","Cure for the Itch","linkin-park-cure-for-the-itch",ws("Music115/v4/53/a7/7f/53a77fab-c54c-a57b-8130-248fc12d0c80/093624948995.jpg")],["Despised Icon","The Ills of Modern Man","A Fractured Hand","despised-icon-a-fractured-hand",ws("Music114/v4/c7/dd/79/c7dd799e-5286-992b-5e93-4d5df07655a1/886443596917.jpg")],["As Blood Runs Black","Allegiance","Legends Never Die","as-blood-runs-black-legends-never-die",ws("Music124/v4/34/ba/87/34ba87f5-8698-4f10-4dae-7533426a83c0/661278232120_cover.jpg")],["Neutral Milk Hotel","In the Aeroplane Over the Sea","In the Aeroplane Over the Sea","neutral-milk-hotel-in-the-aeroplane-over-the-sea",ws("Music221/v4/12/e3/5c/12e35c39-de5c-b501-3ef0-00f19fb3d513/56627.jpg")],["Catch the Sun","Aspiration","Confession","catch-the-sun-confession",ws("Music221/v4/05/73/0f/05730f80-fbe8-b1a3-18b2-5bd09c3c96ad/0.jpg")],["Horse the Band","The Mechanical Hand","A Million Exploding Suns","horse-the-band-a-million-exploding-suns","./assets/records/horse-the-band-the-mechanical-hand.jpg"],["Protest the Hero","Kezia","Turn Soonest to the Sea","protest-the-hero-turn-soonest-to-the-sea",ws("Music128/v4/06/86/3c/06863c0d-aec4-785e-5301-7e54da27ad5c/4050538155617.jpg")],["The Acacia Strain","The Dead Walk","Whoa! Shut It Down","the-acacia-strain-whoa-shut-it-down",ws("Music1/v4/91/f9/4d/91f94d56-32df-5b53-b286-f569a84e6eea/656191003339.jpg")],["Have Heart","The Things We Carry","The Unbreakable","have-heart-the-unbreakable","./assets/records/have-heart-the-things-we-carry.jpg"]].map(([s,e,t,n,i])=>({artist:s,album:e,song:t,art:i,clip:"./assets/records/"+n+".m4a?v=1"})),ty="https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/9b/e6/bf/9be6bf95-f257-4d59-51ff-b26e22c393e2/MOSH143FDR-PACKSHOT.jpg/1024x1024bb.jpg",Cc=new Map;function sp(s){if(!Cc.has(s)){let e=new Image;e.crossOrigin="anonymous",e.src=s,Cc.set(s,e.decode().then(()=>e,()=>(Cc.delete(s),null)))}return Cc.get(s)}function rp(s){let e=new os(s);return e.colorSpace=vt,e.anisotropy=8,e}function Hu(s,e){let t=s.canvas.width,n=t/2;s.clearRect(0,0,t,t),s.fillStyle="#0b0b0c",s.beginPath(),s.arc(n,n,n,0,Math.PI*2),s.fill();for(let r=n*.36;r<n*.985;r+=1.5){let o=r>n*.94||r>n*.6&&r<n*.61||r>n*.78&&r<n*.79;s.strokeStyle=o?"#18181a":Math.random()<.5?"#121214":"#0d0d0e",s.lineWidth=1,s.beginPath(),s.arc(n,n,r,0,Math.PI*2),s.stroke()}let i=s.createConicGradient(0,n,n);for(let[r,o]of[[0,0],[.1,.07],[.2,0],[.5,0],[.6,.07],[.7,0],[1,0]])i.addColorStop(r,`rgba(255,255,255,${o})`);s.fillStyle=i,s.beginPath(),s.arc(n,n,n*.985,0,Math.PI*2),s.arc(n,n,n*.36,0,Math.PI*2,!0),s.fill(),s.save(),s.beginPath(),s.arc(n,n,n*.34,0,Math.PI*2),s.clip(),e?s.drawImage(e,n-n*.34,n-n*.34,n*.68,n*.68):(s.fillStyle="#c9b48a",s.fillRect(0,0,t,t)),s.restore(),s.fillStyle="#111",s.beginPath(),s.arc(n,n,n*.022,0,Math.PI*2),s.fill()}var op=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2;function ap(s,e){let t=s.get("vinyl"),n=t.children[0].material.uniforms.surface,i=n.value;sp(ty).then(R=>{if(!R)return;let T=new Ct(R);T.colorSpace=vt,T.wrapS=i.wrapS,T.wrapT=i.wrapT,T.anisotropy=8,T.needsUpdate=!0,n.value===i&&(n.value=T),i=T});let r=document.createElement("canvas").getContext("2d");r.canvas.width=r.canvas.height=640;let o=rp(r.canvas),a=document.createElement("canvas").getContext("2d");a.canvas.width=a.canvas.height=1024;let c=rp(a.canvas);Hu(a,null);let l=new jn(.148,.148,.0018,96,1);l.rotateX(Math.PI/2);let u=new Ke(l,[new kt({color:789517,roughness:.4}),new kt({map:c,roughness:.36,metalness:.05}),new kt({map:c,roughness:.36,metalness:.05})]);u.name="vinyl",u.visible=!1,u.rotation.order="XYZ",t.add(u);let h=new Audio;h.preload="auto";let d=document.createElement("output");d.id="record",d.hidden=!0,document.body.append(d);let f,m=-1,x=-1,g=!1,p=0,y=0,v=0;h.addEventListener("ended",()=>{g=!0});async function S(R){let T=Mr[R],b=await sp(T.art);x===R&&(b&&(r.drawImage(b,0,0,640,640),o.needsUpdate=!0,n.value=o),Hu(a,b),c.needsUpdate=!0)}function A(R){if(clearTimeout(f),!R){d.hidden=!0;return}d.textContent=`\u266A ${R.song} \u2014 ${R.artist}`,d.hidden=!1,f=setTimeout(()=>{d.hidden=!0},5e3)}function w(){return m=(Math.max(m,x)+1)%(Mr.length+1),m===Mr.length&&(m=-1),g=!1,m>=0?(h.src=Mr[m].clip,e.vinyl(h,t.position),h.play().catch(()=>{})):h.pause(),A(Mr[m]),!0}function E(R){let T=0;if(x!==m?p<.002&&(x=m,x>=0?S(x):(n.value=i,Hu(a,null),c.needsUpdate=!0)):x>=0&&!g&&(T=1),p=T>p?Math.min(T,p+R/1.1):Math.max(T,p-R/.8),e.vinylLevel?.(x===m&&m>=0?_t.smoothstep(p,.35,.9):0),v=_t.damp(v,p>.45?3.49:0,2.2,R),y-=v*R,u.visible=p>0,!u.visible)return;let b=op(Math.min(1,p/.45)),P=op(Math.max(0,(p-.45)/.55)),F=.004*Math.sin(performance.now()*.0021)*P;u.position.set(0,.1*b-.03*P+F,-.0095+.27*P),u.rotation.set(-.42*P,0,y)}return{activate:w,update:E,albums:Mr,get out(){return p}}}var ny=[[1,"tissues",-5.252,.51,.039,.22],[2,"candle",-5.119,.484,.053,.75],[22,"plush",-5.933,.795,.035,.27],[24,"hat",-5.908,1.655,1.24,.32],[25,"wooden box",-3.036,1.881,-.734,.43],[8,"cookbooks",-3.305,1.883,-.712,.64],[31,"dish soap",-.962,1.032,.329,.54],[95,"waste bin",-.606,.165,-.904,.21],[94,"hand soap",.492,.932,-1.105,.56],[100,"cleanser",-.028,.904,-1.047,.51],[55,"books",4.44,.578,1.445,.64],[56,"cards",4.433,.552,1.299,.4],[58,"roller",4.175,.71,1.506,.2],[1,"bedside tissues",5.565,.649,1.5,.22],[82,"wicker basket",2.066,.125,-.514,.24],[83,"mouse",3.066,.776,-.782,.46],[85,"can",2.365,.806,-.705,.21],[1,"bar tissues",1.742,1.038,.201,.22]];function cp(s,e,t){let n=[],i=new V;for(let r of s.values())for(let o of r.children){if(o.userData.file!=="objects.webp")continue;let{index:a,attributes:c}=o.geometry,{position:l,uv:u}=c,h=f=>Math.floor(11*u.getX(f))+11*Math.floor(11*(1-u.getY(f))),d=0;for(let f=0;f<l.count;){let P=function(D){R.visible!==D&&(R.visible=D,D?a.array.fill(0,g,g+b.length):a.array.set(b,g),a.addUpdateRange(g,b.length),a.needsUpdate=!0)},m=h(f),x=new it;do x.expandByPoint(i.fromBufferAttribute(l,f++));while(f<l.count&&h(f)===m);let g=d;for(;d<a.count&&a.array[d]<f;)d++;let p=x.getCenter(new V),y=ny.find(([D,,N,H,L])=>D===m&&p.distanceToSquared(i.set(N,H,L))<4e-4);if(!y||d===g)continue;let[,v,,,,S]=y,A=x.getSize(new V),w=.48*Math.min(A.x,A.y,A.z),E=new at;for(let[D,N]of Object.entries(c))E.setAttribute(D,N);E.setIndex(new He(a.array.slice(g,d),1)),E.boundingSphere=x.getBoundingSphere(new ut);let R=new Vt,T=new Ke(E,o.material);T.position.copy(p).negate(),R.position.copy(p),R.name=v,R.add(T),R.visible=!1,r.parent.add(R);let b=E.index.array;for(let D of e)D.getSize(i).length()>A.length()*1.5||(D.getCenter(i).sub(p).divide(A),i.length()<.53&&(D.drifter=R));let F=t(R.position,w);n.push({object:R,name:v,density:S,particles:[F],links:[],quiet:0,launch(){P(!0)},restore(){P(!1),R.quaternion.identity()},sync(){let D=Math.min(1,F.immersion*5),N=this.phase+this.age*2.7;R.rotation.set(D*(.095*Math.sin(N)+F.v.z*.21),this.age*.31*Math.cos(this.phase),D*(.12*Math.cos(N*.75)-F.v.x*.21),"YXZ")}})}}return n}var Rt=V,Wt=_t.clamp,Kt=1/120,Xu=Math.PI/180,iy=new Rt(0,1,0),Rc=new Rt;function Ic(s,e){return{p:s,start:s.clone(),v:new Rt,old:s.clone(),radius:e}}function sy(s,e){let t=e==="pillow:sofa",n=t?17:[10,9,21,17][Number(e.at(-1))-1],i=t?-15:[2.6,-2,4,-5][Number(e.at(-1))-1],r=new wt().setFromEuler(new Zt(n*Xu,i*Xu,0,"YXZ")),o=r.clone().invert(),a=t?3:5,c=t?.228:.603,l=t?.207:.282,u=t?.069:.084,h=s.position.clone(),d=[],f=[],m=new Rt,x=new Rt,g=new Rt,p=new Rt,y=new Rt,v=new Le,S=new wt,A=new wt,w=[];for(let b=0;b<3;b++)for(let P=0;P<a;P++){let F=new Rt((P/(a-1)-.5)*c,(b-1)*l/2,0),D=u+(P===(a-1)/2&&b===1?.01:0),N=Ic(F.clone().applyQuaternion(r).add(h),D);N.rest=F,N.offset=new Rt,d.push(N)}function E(b,P,F){let D=d[b],N=d[P];f.push({a:D,b:N,length:D.p.distanceTo(N.p),strength:F})}for(let b=0;b<d.length;b++){let P=b%a,F=b/a|0;P&&E(b,b-1,.88),F&&E(b,b-a,.88),P&&F&&(E(b,b-a-1,.62),E(b-1,b-a,.62)),P>1&&E(b,b-2,.32),F>1&&E(b,b-2*a,.32)}s.traverse(b=>{if(!b.isMesh)return;let P=b.geometry,F=P.getAttribute("position"),D=F.array.slice();F.setUsage(Ft);let N=new Float32Array(F.count*2),H=new Uint8Array(F.count);for(let L=0;L<F.count;L++){p.fromBufferAttribute(F,L).sub(h).applyQuaternion(o);let k=Wt((p.x/c+.5)*(a-1),0,a-1.00001),O=Wt(2*p.y/l+1,0,1.99999);H[L]=Math.floor(O)*a+Math.floor(k),N[2*L]=k%1,N[2*L+1]=O%1}P.computeBoundingSphere(),P.boundingSphere.radius+=.13,P.boundingBox&&P.boundingBox.expandByScalar(.13),w.push({attr:F,rest:D,uv:N,ids:H})});function R(){y.set(0,0,0);for(let b of d)y.add(b.p);y.multiplyScalar(1/d.length),m.subVectors(d[2*a-1].p,d[a].p).normalize(),x.subVectors(d[2*a+1].p,d[1].p),g.crossVectors(m,x).normalize(),x.crossVectors(g,m),S.setFromRotationMatrix(v.makeBasis(m,x,g)).normalize(),s.quaternion.multiplyQuaternions(S,o),s.position.copy(y),A.copy(s.quaternion).invert();for(let b of d)b.offset.subVectors(b.p,y).applyQuaternion(A).add(h).sub(b.start);for(let{attr:b,rest:P,uv:F,ids:D}of w){for(let N=0;N<b.count;N++){let H=D[N],L=F[2*N],k=F[2*N+1],O=d[H].offset,X=d[H+1].offset,Z=d[H+a].offset,q=d[H+a+1].offset;p.copy(O).multiplyScalar((1-L)*(1-k)).addScaledVector(X,L*(1-k)).addScaledVector(Z,(1-L)*k).addScaledVector(q,L*k),b.setXYZ(N,P[3*N]+p.x,P[3*N+1]+p.y,P[3*N+2]+p.z)}b.needsUpdate=!0}}function T(){s.position.copy(h),s.quaternion.identity();for(let{attr:b,rest:P}of w)b.array.set(P),b.needsUpdate=!0}return{name:e,object:s,particles:d,links:f,sync:R,restore:T,initial:r,active:!1,quiet:0}}function ry(s,e,t){if(!s)return null;let n=s.position.clone(),i=new Rt,r=new Rt,o=[];s.traverse(m=>{if(!m.isMesh)return;let{position:x,normal:g}=m.geometry.attributes,p=[];for(let y=0;y<x.count;y++)x.getY(y)>.355||p.push([y,x.getX(y)-n.x,x.getZ(y)-n.z,g.getX(y),g.getZ(y)]);p.length&&o.push({position:x,normal:g,vertices:p})});let a=0,c=1,l=0,u={};function h(){let m=s.rotation.y,x=Math.cos(m),g=Math.sin(m);for(let{position:p,normal:y,vertices:v}of o){for(let[S,A,w,E,R]of v)p.setX(S,n.x+A*x-w*g),p.setZ(S,n.z+w*x+A*g),y.setX(S,E*x-R*g),y.setZ(S,R*x+E*g);p.needsUpdate=y.needsUpdate=!0}}function d(m,x,g){r.subVectors(s.position,m),r.y=0,i.addScaledVector(r.normalize(),x).clampLength(0,2.15),a=Wt(a+g,-14,14)}function f(m){let x=s.position,p=t?.wet&&t.sample(x.x,x.z,u).depth>0?Wt(u.level-.55,0,1.46):0;if(p>0||x.y>n.y){l+=m;let S=.016*Math.sin(3*l);i.y+=((n.y+p+S-x.y)*37-i.y*7)*m,p>0&&(i.x+=m*(Wt(u.vx,-1,1)+.22*Math.sin(l*.68)),i.z+=m*(Wt(u.vz,-1,1)+.27*Math.cos(l*.52)),a+=m*(.31*Math.sin(.87*l)+i.x-i.z))}else if(i.lengthSq()<1e-5&&Math.abs(a)<.006)return;x.addScaledVector(i,m),x.y>1.49&&(x.y=1.49,i.y=0),x.y<=n.y&&(x.y=n.y,i.y=0);let y=Wt(x.x,2.33,3.5),v=Wt(x.z,-.263,.844);y!==x.x&&(i.x*=-.32),v!==x.z&&(i.z*=-.32),x.x=y,x.z=v,s.rotation.y+=a*m,i.multiplyScalar(Math.exp(-3.2*m)),a*=Math.exp(-1.24*m),h()}return{update:f,push:d,position:s.position,activate(m){c=-c,d(m,.89,c*10.4),e("roll",s.position)},reset(){i.set(0,0,0),a=l=0,c=1,s.position.copy(n),s.quaternion.identity(),h()}}}function oy(s,e,t){let n=(...h)=>new it(new Rt(...h.slice(0,3)),new Rt(...h.slice(3))),i=e.map(h=>n(...h)),r=[];function o(h,d,f=0){let m=s.get(h);m&&r.push({node:m,bounds:d,yaw:f,origin:m.position.clone(),angle:m.rotation.y+f})}if(t){let h=(d,f,m,...x)=>{let g=i.findIndex(({min:p})=>p.x===d&&p.y===f&&p.z===m);g>=0&&i.splice(g,1,...x)};i.push(n(-4.03,.006,.786,-3.7,.354,1.238));for(let[d,f,m]of[[-5.7263,0,-.7],[-5.8551,.34,-.6124],[-5.5802,.358,-.7023],[-5.3018,.34,-.8879],[-5.2951,.385,-.8814],[-5.2935,.42,-.8836],[-5.0505,.34,-.9994],[-5.0463,.371,-.9929],[-5.0414,.424,-.9869]])h(d,f,m);h(-.07,0,-1.205,n(-.073,.004,-1.197,.607,.848,-.654)),h(-.51,0,-1.17,n(-.51,.004,-1.17,-.09,.82,-.945),n(-.49,.004,-.945,-.11,.416,-.45)),h(-3.5,.04,-1.3,n(-3.5,.002,-1.3,-2.86,1.84,-.751),n(-3.5,.002,-.751,-3.45,1.84,-.6),n(-2.91,.002,-.751,-2.86,1.84,-.6)),h(-5.58,.175,-.05,n(-5.58,.175,-.05,-4.96,.442,.56),n(-4.96,.175,-.05,-4.36,.442,.098),n(-4.96,.175,.098,-4.36,.295,.56),n(-4.96,.295,.51,-4.36,.405,.53),n(-4.41,.295,.098,-4.39,.405,.53)),h(-4.7487,.446,.3077),h(-4.6327,.446,.3951),h(5.7604,.265,-.5674,n(5.76,.265,-.567,7.33,.618,1.492)),h(5.6828,.2794,-.6553,n(5.71,.279,-.628,7.38,.682,.985)),h(5.6911,.5927,.4375,n(5.79,.682,.77,7.3,.735,1.016)),h(-4.81,.45,.8426,n(-4.78,.49,1.246,-4.31,.94,1.5)),h(.672,.38,-.4705,n(.677,.022,-1.2,.751,.481,.24),n(.707,.06,-1.209,1.395,.153,.257));for(let[d,f,m,x,g,p,y,v]of t.obbs){let S=d===-5.34&&m===-.74?[n(-x,.147,-p,x,.572,p),...[-.535,.535].flatMap(A=>[-.15,.15].map(w=>n(A-.02,0,w-.02,A+.02,.15,w+.02)))]:[n(-x,f,-p,x,g,p)];r.push({origin:new Rt(d,0,m),angle:Math.atan2(v,y),bounds:S})}}for(let h=0;h<3;h++)o("drawer:"+h,[n(-.152,-.132,-.48,.152,.132,.026)]);o("closetL",[n(-.393,.014,.002,-.003,2.074,.038)]),o("closetR",[n(.003,.014,.002,.393,2.074,.038)]),o("bathDoor",[n(0,.019,-.015,.572,2.088,.054)]);for(let[h,d]of[["freezer",.255],["fridge",.629]])o(h,[n(-.62,-d,-.044,0,d,.028),n(-.544,-d,-.158,-.076,d,-.044)]);let a=s.get("lift");a&&o("lift",[n(-4.954,.406,.106,-4.36,.442,.56),n(-4.742,.443,.312,-4.623,.539,.411)].map(h=>h.translate(a.position.clone().negate()))),o("shower",[n(-.037,-1.627,-.71,.038,-.043,0)]),o("chair",[n(-.3,0,-.3,.3,.124,.3),n(-.052,.12,-.052,.052,.42,.052),n(-.274,.389,-.224,.274,.54,.266),n(-.247,.49,-.312,.247,1.07,-.137),n(-.162,1.07,-.37,.162,1.31,-.154)],143*Xu);let c=r.filter(h=>h.node);for(let h of r){h.c=Math.cos(h.angle),h.s=Math.sin(h.angle),h.reach2=0;for(let{min:d,max:f}of h.bounds){let m=Math.max(-d.x,f.x),x=Math.max(-d.z,f.z);h.reach2=Math.max(h.reach2,(Math.hypot(m,x)+.15)**2)}}function l(h){let d=!1;for(let f of c){let{node:m,origin:x}=f,g=m.rotation.y+f.yaw,p=m.name==="shower"?-.71*m.scale.z:null;f.moved=x.distanceToSquared(m.position)>1e-12||Math.abs(g-f.angle)>1e-6||p!==null&&Math.abs(f.bounds[0].min.z-p)>1e-6,f.vx=(m.position.x-x.x)/(h*Kt),f.vz=(m.position.z-x.z)/(h*Kt),f.moved&&(d=!0,x.lerp(m.position,1/h),f.angle+=(g-f.angle)/h,f.c=Math.cos(f.angle),f.s=Math.sin(f.angle),p!==null&&(f.bounds[0].min.z+=(p-f.bounds[0].min.z)/h))}return d}let u=i.filter((h,d)=>{if(d<49)return!0;let{x:f,y:m,z:x}=h.getSize(new Rt);return m<.06&&f>.45&&x>.19||m>.4&&f>.26&&x>.29&&h.min.y<2.2&&h.max.z<0});return{solids:i,frames:r,moving:c,advance:l,blockers:u}}function Wu(s,e,{origin:t,c:n,s:i}){let r=e.x-t.x,o=e.z-t.z;return s.set(r*n-o*i,e.y-t.y,r*i+o*n)}function lp(s,e,t,n,i,r,o){let a=ry(s.get("chair"),n,r),c=[],l=s.get("ball"),u=new Rt,h=new Rt,d=new Rt,f=new Rt,m=new Rt,x=new wt,g=new Bn,{solids:p,frames:y,moving:v,advance:S,blockers:A}=oy(s,t,i),w=Array.from({length:32},(C,U)=>{let W=U*.5-7;return p.filter(M=>M.min.x<=W+.65&&M.max.x>=W-.15)});for(let[C,U]of s)C.startsWith("pillow:")&&c.push(sy(U,C));let E;if(l){let C=Ic(l.position,.11);E={name:"ball",object:l,particles:[C],links:[],active:!1,quiet:0,sync(){},restore(){l.quaternion.identity()}},c.push(E)}o&&r&&c.push(...cp(o,p,Ic));let R={};function T(C){let U=r.sample(C.p.x,C.p.z,R);return U.depth>0?Wt(.5+(U.level-C.p.y)/(2*C.radius),0,1):0}let b=new wt,P=new wt,F=new wt().setFromAxisAngle(iy,Math.PI),D=!1,N=null,H=.9,L=0,k=0,O=0,X=0;function Z(C){if(!(C.launch&&!C.object.visible)){if(!C.active&&C!==E&&!C.launch){for(let U=0;U<6;U++)ae(C);for(let U of C.particles)U.old.copy(U.p),U.v.set(0,0,0)}C.active=!0,C.quiet=0}}function q(C){if(N)return!1;if(C==="chair"&&a)return a.activate(e.position),!0;let U=c.find(W=>W.name===C);if(!U||U.launch)return!1;if(Z(U),U===E){e.getWorldDirection(u),u.y=0;let W=E.particles[0].v;W.addScaledVector(u.normalize(),4.25),W.y=Math.max(1.48,W.y+1.48),W.clampLength(0,7.5),U.impactUntil=k+.9,X=.28,n("kick",l.position)}else N=U,U.lifted=k,b.multiplyQuaternions(U.object.quaternion,U.initial),D=f.set(0,0,1).applyQuaternion(b).dot(e.getWorldDirection(u))>0,H=.9,n("cloth",U.object.position);return!0}function te(C,U=Rc){if(!N)return!1;e.getWorldDirection(u);for(let W of N.particles)W.v.copy(U||Rc).multiplyScalar(C?.45:.22),C&&(W.v.addScaledVector(u,4.7),W.v.y+=1.02+W.rest.x*1.8),W.v.clampLength(0,7.5);return N.impactUntil=C?k+.8:0,Z(N),n("cloth",N.object.position),N=null,!0}function se(){N=null,O=X=L=k=0;for(let C of c){for(let U of C.particles)U.immersion=0,U.p.copy(U.start),U.old.copy(U.start),U.v.set(0,0,0);C.restore(),C.age=C.nextWave=0,C.active=!1,C.impactUntil=0}a?.reset()}let re=new Rt,oe=new Bn;function Y(C,U,W){return U.drifter?.visible||!C.intersectBox(U,f)?W:Math.min(W,Math.max(.18,f.distanceTo(C.origin)-.136))}function K(){e.getWorldDirection(u),g.set(e.position,u);let C=H;for(let U of p)C=Y(g,U,C);for(let U of y){Wu(oe.origin,g.origin,U),oe.direction.set(u.x*U.c-u.z*U.s,u.y,u.x*U.s+u.z*U.c);for(let W of U.bounds)C=Y(oe,W,C)}d.copy(e.position).addScaledVector(u,C),P.copy(e.quaternion),D&&P.multiply(F)}function le(C,U,W){if(U.drifter?.visible)return;let{p:M,radius:_}=C,{min:z,max:ee}=U,j=W?Wu(re,M,W):M;if(j.x+_<=z.x||j.x-_>=ee.x||j.y+_<=z.y||j.y-_>=ee.y||j.z+_<=z.z||j.z-_>=ee.z)return;f.copy(j).clamp(z,ee).sub(j);let J=f.length();if(J>=_)return;if(J<1e-8){let de=Math.min(j.x-z.x,ee.x-j.x),Ae=Math.min(j.y-z.y,ee.y-j.y),Ee=Math.min(j.z-z.z,ee.z-j.z),ue=Math.min(de,Ae,Ee);ue===de?f.set(j.x-z.x===de?1:-1,0,0):ue===Ae?f.set(0,j.y-z.y===Ae?1:-1,0):f.set(0,0,j.z-z.z===Ee?1:-1),J=-ue}else f.multiplyScalar(1/J);if(W&&f.set(f.x*W.c+f.z*W.s,f.y,f.z*W.c-f.x*W.s),M.addScaledVector(f,J-_),C===me){C.displaced=!0;let de=C.v.dot(f);de>0&&C.v.addScaledVector(f,-de);return}f.y<-.48&&(C.ground=!0,C.support=W);let Me=C.v.dot(f);Me>C.speed&&(C.speed=Me,C.hit.copy(f))}function pe(C){let U=w[Wt(Math.floor((C.p.x+7)*2),0,w.length-1)];for(let W of U)le(C,W);for(let W of y){let M=C.p.x-W.origin.x,_=C.p.z-W.origin.z;if(!(M*M+_*_>W.reach2))for(let z of W.bounds)le(C,z,W)}}let me=Ic(e.position,.133);function Ie(C,U,W=Rc){let M=Math.max(1,Math.ceil(U.length()/.065));me.p=C,me.v=W;for(let _=0;_<M;_++)C.addScaledVector(U,1/M),me.displaced=!1,pe(me),me.displaced&&pe(me),C.x=Wt(C.x,-6.01,7.665),C.y=Wt(C.y,.14,2.67),C.z=Wt(C.z,-1.21,C.x>4?1.49:1.47)}function Ye(C){for(let U of v)if(U.moved)for(let W of C.particles){Wu(re,W.p,U);for(let M of U.bounds)if(M.distanceToPoint(re)<W.radius+.025)return!0}return!1}function Ne(C,U){if(!(N&&(C===N||U===N)&&k-N.lifted<.32))for(let W of C.particles)for(let M of U.particles){let _=W.radius+M.radius,z=W.p.distanceToSquared(M.p);if(z>=_*_||z<1e-10)continue;let ee=Math.sqrt(z);f.subVectors(W.p,M.p).multiplyScalar(1/ee);let j=C===N?.12:U===N?.88:.5;M.v.dot(f)-W.v.dot(f)>1.25&&(!C.active||!U.active)&&(!C.active&&U.impactUntil>k&&Z(C),!U.active&&C.impactUntil>k&&Z(U),f.subVectors(W.p,M.p).normalize());let Me=Math.min(_-ee,.004);C.active&&W.p.addScaledVector(f,Me*(U.active?j:1)),U.active&&M.p.addScaledVector(f,-Me*(C.active?1-j:1)),f.y>.6&&(W.ground=!0),f.y<-.6&&(M.ground=!0)}}c.forEach((C,U)=>{C.phase=U*2.4,C.age=C.nextWave=0,C.density??=C===E?.15:.34;for(let W of C.particles)W.hit=new Rt,W.immersion=0});function je(C,U){let W=T(C),{v:M,p:_}=C;if(W>0){let z=Math.hypot(M.x,M.z),ee=!C.immersion&&M.y<-.6;if((ee||z>.28)&&k>=U.nextWave&&(r.disturb(_.x,_.z,ee?Math.min(.42,-M.y*.1):Math.min(.12,z*.075)),U.nextWave=k+.16),U!==N){let j=Math.min(1,W*6),J=U.phase+U.age*.52,Me=Wt(R.vx,-1.6,1.6)+.17*Math.cos(J),de=Wt(R.vz,-1.6,1.6)+.18*Math.sin(.81*J)-.12*_.z;M.x+=(Me-M.x)*Kt*3*j,M.z+=(de-M.z)*Kt*3*j;let Ae=1+.09*Math.sin(U.phase+U.age*3.6);M.y+=Kt*(9.81*Math.min(3,Ae*W/U.density)-M.y*6*j)}}C.immersion=W}function G(C){C.age+=Kt;for(let U of C.particles)U.old.copy(U.p),U.ground=!1,U.support=null,U.speed=0,N===C?(f.copy(U.rest).applyQuaternion(b).add(d).sub(U.p),U.v.addScaledVector(f,Kt*385).multiplyScalar(Math.exp(-Kt*29))):(U.v.y-=9.81*Kt,U.v.multiplyScalar(C===E?.999:.996)),r?.wet&&je(U,C),U.p.addScaledVector(U.v.clampLength(0,8),Kt)}function ae(C){for(let{a:U,b:W,length:M,strength:_}of C.links){f.subVectors(W.p,U.p);let z=.5*_*(1-M/Math.max(f.length(),1e-5));U.p.addScaledVector(f,z),W.p.addScaledVector(f,-z)}for(let U of C.particles)pe(U)}function ce(C){let U=C===E,W=!1,M=0;for(let _ of C.particles){if(_.v.subVectors(_.p,_.old).multiplyScalar(1/Kt),_.speed>.58){let j=U?.62:.075;_.v.addScaledVector(_.hit,-_.speed*j-_.hit.dot(_.v)),_.speed>1.28&&C!==N&&k>O&&(O=k+.13,n(U?"bounce":"bump",_.p,_.speed))}let z=_.support?.vx||0,ee=_.support?.vz||0;if(_.ground){W=!0;let j=U?.011:.163;_.v.x+=(z-_.v.x)*j,_.v.z+=(ee-_.v.z)*j}if(_.v.clampLength(0,7.5),U){h.set(_.v.z-ee,0,z-_.v.x);let j=h.length()*Kt/_.radius;j>1e-7&&l.quaternion.premultiply(x.setFromAxisAngle(h.normalize(),j))}M=Math.max(M,_.v.lengthSq())}if(C.quiet=W&&M<.0025?C.quiet+Kt:0,C!==N&&C.quiet>.22){C.active=!1;for(let _ of C.particles)_.v.set(0,0,0)}}function Te(){k+=Kt,N&&b.slerp(P,.12);for(let C of c)C.active&&G(C);for(let C=0;C<4;C++){for(let U=0;U<c.length;U++){let W=c[U];if(!(W.launch&&!W.object.visible))for(let M=U+1;M<c.length;M++){let _=c[M];_.launch&&!_.object.visible||!(W.active||_.active)||W.object.position.distanceToSquared(_.object.position)>1.27||Ne(W,_)}}for(let U of c)U.active&&ae(U)}for(let C of c)C.active&&(C.changed=!0,ce(C))}function fe(C,U=Rc){let W=Wt(C,0,.066);if(X-=W,X<=0&&U&&U.lengthSq()>.012&&(a&&e.position.y<1.45&&(m.subVectors(a.position,e.position),m.y=0,m.lengthSq()<.258&&m.dot(U)>0&&(a.push(e.position,Math.min(1.35,U.length()*.66),m.x*U.z-m.z*U.x),X=.18)),l&&(m.subVectors(l.position,e.position),m.lengthSq()<.094&&m.dot(U)>0))){Z(E);let M=E.particles[0].v;M.addScaledVector(U,1.2).clampLength(0,5),M.y=Math.max(M.y,.84),E.impactUntil=k+.7,X=.27,n("kick",l.position)}if(r?.wet){for(let M of c)if(!M.active){for(let _ of M.particles)if(!(T(_)<M.density+.035)){M.launch?.(),Z(M);break}}}a?.update(W),L+=W;for(let M=Math.floor(L/Kt);M>0;M--){if(L-=Kt,S(M)){for(let _ of c)!_.active&&(!_.launch||_.object.visible)&&Ye(_)&&Z(_);me.p=e.position,me.v=U,me.displaced=!1;for(let _ of v)if(_.moved)for(let z of _.bounds)le(me,z,_);me.displaced&&pe(me)}N&&K(),c.some(_=>_.active)&&Te()}for(let M of c)M.changed&&(M.sync(),M.changed=!1)}return{update:fe,reset:se,activate:q,release:te,move:Ie,blockers:A,bodies:c,holding:()=>N!==null,adjust(C){H=Wt(H+C,.58,2.2)}}}var ay=[{key:"living",center:[-5.119,.484,.053],rim:.526,drifter:"candle"},{key:"bedroom",center:[5.227,.618,1.239],rim:.656}],cy=.013,up=[.015,.04],hp=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,ly=`
varying vec2 vUv;
uniform float lit,sway,time;
void main(){
  float y=vUv.y,x=vUv.x*2.-1.;
  // Teardrop profile, widest about a third of the way up, bending with the air.
  float r=1.75*pow(max(y,0.),.5)*pow(max(1.-y,0.),.95);
  x-=sway*y*y+.04*sin(time*23.+y*9.)*y;
  float d=abs(x)/max(r,.001);
  float body=1.-smoothstep(.55,1.,d);
  float core=(1.-smoothstep(.15,.55,d))*smoothstep(.06,.24,y)*(1.-smoothstep(.45,.82,y));
  vec3 outer=mix(vec3(1.,.42,.1),vec3(1.,.72,.3),smoothstep(.1,.5,y));
  vec3 col=mix(outer,vec3(1.,.95,.78),core);
  // A faint blue root where the wax vapour first burns.
  float root=1.-smoothstep(.04,.2,y);
  col=mix(col,vec3(.35,.45,1.),root*.7);
  float a=body*mix(1.,.35,root)*(1.-smoothstep(.75,1.,y)*.6)*lit;
  gl_FragColor=vec4(col*a*1.6,a);
}`,uy=`
varying vec2 vUv;
uniform float lit;
void main(){
  vec2 p=vUv*2.-1.;
  float d=dot(p,p);
  float a=(exp(-d*4.)*.42+exp(-d*28.)*.45)*lit*(1.-smoothstep(.8,1.,d));
  gl_FragColor=vec4(vec3(1.,.62,.27)*a,a);
}`,hy=`
uniform float fade;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float a=(1.-smoothstep(.2,1.,dot(p,p)))*fade;
  gl_FragColor=vec4(vec3(.62,.61,.6),a*.32);
}`;function fp(s,e,t,n,i){let r={transparent:!0,depthWrite:!1,blending:hs,side:Tt},o=new Mn(1,1).translate(0,.5,0),a=new Mn(1,1),c={},l=ay.map((x,g)=>{let p=new Ke(o,new ct({vertexShader:hp,fragmentShader:ly,...r,uniforms:{lit:{value:0},sway:{value:0},time:{value:0}}})),y=new Ke(a,new ct({vertexShader:hp,fragmentShader:uy,...r,uniforms:{lit:{value:0}}}));y.scale.setScalar(.26),y.renderOrder=p.renderOrder=2;let v=18,S=new Float32Array(v*3),A=new at;A.setAttribute("position",new He(S,3));let w=new bn(A,new ct({vertexShader:"uniform float size;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*(.6+position.y*30.)/-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:hy,transparent:!0,depthWrite:!1,uniforms:{fade:{value:0},size:{value:900*.0045}}}));w.frustumCulled=p.frustumCulled=y.frustumCulled=!1,p.visible=y.visible=w.visible=!1,s.add(p,y,w);let E=new V(...x.center);return{...x,id:"candle:"+x.key,flame:p,halo:y,smoke:w,positions:S,on:!1,lit:0,snuffed:-10,seed:g*17.3,local:new V(0,x.rim-cy-E.y,0),base:new V,center:E,sphere:new ut(E.clone(),.06),body:x.drifter?t.bodies.find(R=>R.name===x.drifter):null}}),u=new V,h=new V;function d(x){let g=l.find(p=>p.id===x);return g?(g.on=!g.on,g.on||(g.snuffed=g.time??0),g):null}function f(){for(let x of l)x.on&&(x.on=!1,x.snuffed=x.time??0)}function m(x,g,p){l.forEach((y,v)=>{y.time=x;let{flame:S,halo:A,smoke:w,body:E}=y,R=E?.object.visible;R?y.base.copy(y.local).applyQuaternion(E.object.quaternion).add(E.object.position):y.base.copy(y.local).add(y.center),y.sphere.center.set(y.base.x,y.base.y-.03,y.base.z),y.on&&!R&&n.wet&&(n.sample(y.base.x,y.base.z,c),c.depth>0&&c.level>y.base.y-.004&&(y.on=!1,y.snuffed=x)),y.lit=_t.damp(y.lit,+y.on,y.on?6:16,g);let T=y.seed+x,b=.86+.08*Math.sin(T*11.3)+.05*Math.sin(T*23.7+1.3)+.04*Math.sin(T*5.1+y.seed),P=p*(.3+.3*Math.sin(T*1.7))*Math.sin(T*7.9),F=y.lit>.01;if(S.visible=A.visible=F,F){S.position.copy(y.base),h.subVectors(e.position,y.base),S.rotation.set(0,Math.atan2(h.x,h.z),0);let N=Math.min(1,y.lit*1.25);S.scale.set(up[0]*(.85+.15*N),up[1]*N*b*(1+.15*Math.abs(P)),1),S.material.uniforms.lit.value=N,S.material.uniforms.sway.value=.12*P,S.material.uniforms.time.value=x+y.seed,A.position.copy(y.base).add(u.set(0,.012,0)),A.quaternion.copy(e.quaternion),A.material.uniforms.lit.value=y.lit*b}i.candles.value[v].set(y.base.x,y.base.y+.014,y.base.z,y.lit*b);let D=x-y.snuffed;if(w.visible=D<3.2,w.visible){w.position.copy(y.base);let N=y.positions;for(let H=0;H<N.length/3;H++){let L=D*.075-H*.0055;N[3*H]=.006*Math.sin(L*90+y.seed)*L*12,N[3*H+1]=L<0?-50:L+.004,N[3*H+2]=.006*Math.cos(L*70+y.seed)*L*12}w.geometry.attributes.position.needsUpdate=!0,w.material.uniforms.fade.value=(1-Math.min(1,D/3.2))*Math.min(1,D*8)}})}return{list:l,toggle:d,out:f,update:m,any:()=>l.some(x=>x.on)}}var{damp:Hn,clamp:f3,smoothstep:qu}=_t,fy=new Intl.DateTimeFormat("en-GB",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),dp=["living","office","bedroom"],pp={westN:.6,westS:.06,eastN:.96,eastS:.92},dy=new Re("#9ec9e7"),py=new Re("#ec906d"),my=new Re("#152343"),cn={sunrise:7,sunset:17.5,clouds:.18,wind:4};async function mp(){try{let s=await fetch("https://api.open-meteo.com/v1/forecast?latitude=40.6782&longitude=-73.9442&current=cloud_cover,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=America%2FNew_York&forecast_days=1");if(!s.ok)return;let{daily:e,current:t}=await s.json(),n=i=>Number(i.slice(11,13))+Number(i.slice(14,16))/60;cn.sunrise=n(e.sunrise[0]),cn.sunset=n(e.sunset[0]),cn.clouds=t.cloud_cover*.01,cn.wind=t.wind_speed_10m,cn.weather=t.weather_code}catch{}}function gp(s,e,t,n){let{groups:i,u:r,survey:o}=s,a=Wd(t,i),c=ip(i),l=ap(i,a),u=tp(e,i,t,n);r.film.value=c.fire;let h=i.get("projector")?.children.find(q=>q.userData.flag==="glow"),d=o.boxes.slice();d.push([-6.31,0,-1.36,-6.155,2.82,1.61],[7.804,0,-1.2,7.96,2.82,1.66]);let f=_d(),m=lp(i,t,d,a.foley,o,f,s.rooms),x=kd(e,i,r,t,f),g=yd(e,t,f,r,x.copy,n),p=Ed(e,f,a.foley,m.blockers),y=fp(e,t,m,f,r),v={flood:f,flock:p,record:l,candles:y,immersion:0,water:x.pools,screens:c,physics:m,mirrors:u,audio:a,boxes:d,lights:{living:!0,office:!0,bedroom:!0,kitchen_uc:!0,kitchen_ceil:!1},lamps:{living:!0,office:!0,bedroom:!0,bath:!0,hall:!0,happylight:!0},fans:{living:1,office:1,bedroom:1},speed:1,hue:!0,hues:{L:!0,R:!0},monitors:!0,mode:"live",blinds:{...pp}},S=-10,A=-1,w=0;function E(){Object.assign(v,{ac:!1,closetL:!1,closetR:!1,bathTap:!1,tubTap:!1,flushAt:-10,fridge:!1,freezer:!1,bathDoor:!0,shower:!1,valve:!1,tap:!1,stove:!1,lift:!1}),v.drawers=[!1,!1,!1],P(!1),Object.assign(v.blinds,pp),f.reset(),p.reset(),y.out(),v.immersion=0,m.reset(),x.reset()}E();function R(q){if(q)v.fans[q]=(v.fans[q]+1)%4;else{v.speed=(v.speed+1)%4;for(let te of dp)v.fans[te]=v.speed}}let T=s.rooms.get("office").children.filter(q=>q.userData.flag==="glow");function b(q){v.monitors=q,c.setMonitors(q);for(let te of T)te.material.uniforms.glow.value=q?1.8:0}b(v.monitors);function P(q){v.projector=q,c.project(q),h&&(h.material.uniforms.glow.value=q?4:0)}function F(){return v.projector||v.hue||v.monitors||[...Object.values(v.lamps),...Object.values(v.lights)].some(Boolean)}function D(q,te,se){if(m.activate(q))return!0;let[re,oe]=q.split(":");if(q==="vinyl")return l.activate();if(c.activate(q,te))return a.foley("screen",i.get(q)?.position),!0;switch(re){case"candle":{let Y=y.toggle(q);return Y?(a.foley(Y.on?"candle:light":"candle:blow",Y.base),!0):!1}case"duck":return p.activate(Number(oe),se),!0;case"drain":{let Y=v.water[oe];if(!Y)return!1;Y.open=!Y.open;let K=new V(...Cn[oe].drain);return Y.impact(K.x,K.z,.59,.045),a.foley(q,K),!0}case"tubTap":case"valve":return v[re]=!v[re],v[re==="valve"?"tubTap":"valve"]=!1,a.foley(q,i.get("valve").position),!0;case"flush":if(se-v.flushAt<5)return!0;v.flushAt=se;break;case"closetL":case"closetR":case"bathTap":case"stove":case"fridge":case"freezer":case"bathDoor":case"tap":case"shower":case"lift":v[re]=!v[re];break;case"ac":case"vent":v.ac=!v.ac;break;case"projector":case"bedRemote":P(!v.projector);break;case"drawer":v.drawers[oe]=!v.drawers[oe];break;case"blind":v.blinds[oe]=v.blinds[oe]>.4?.06:oe==="westN"?.71:.98;break;case"lamp":if(oe in v.lamps){v.lamps[oe]=!v.lamps[oe];break}v.lights[oe]=!v.lights[oe];break;case"switch":case"ceil":oe==="bath"?v.lamps.bath=!v.lamps.bath:v.lights[oe]=!v.lights[oe];break;case"mirror":if(oe==="hall"||oe==="bath")v.lamps[oe]=!v.lamps[oe];else return!1;break;case"fan":R(oe);break;case"hue":{let Y=v.hues;oe in Y?Y[oe]=!Y[oe]:Y.L=Y.R=!(Y.L||Y.R),v.hue=Y.L||Y.R;break}case"monitors":case"monitor":case"portraitMonitor":b(!v.monitors);break;case"master":{let Y=!F();for(let K of[v.lights,v.lamps])for(let le in K)K[le]=Y;Y||P(!1),v.hues.L=v.hues.R=v.hue=Y,b(Y);break}case"echo":return S=se,a.foley("alexa"),!0;case"reset":E();break;default:return!1}return a.foley(q,i.get(q)?.position),!0}function N(q,te){for(let se of i.get(q).children){let re=se.material.uniforms?.glow;re&&(re.value=te)}}mp(),setInterval(mp,900*1e3);let H=gy(e),L=Vd(e),k=ud(e,r,n),O=new zn(new Ui(.012,1,.016),new kt({color:4209207,metalness:.52}),4),X=new ht;O.frustumCulled=!1,e.add(O);function Z(q,te,se){let{lights:re,lamps:oe}=v;if(l.update(q),te>=w){let[M,_,z]=fy.format(new Date).split(":").map(Number);A=M+_/60+z/3600,w=te+.25}let Y=v.mode==="live",K=v.mode==="day"?1:0,le=v.mode==="dusk"?1:0;if(Y){let M=Math.min(A-cn.sunrise,cn.sunset-A);K=qu(M,-.22,.83),le=(1-K)*qu(M,-.84,-.03)}r.day.value=Hn(r.day.value,K,11,q),r.dusk.value=Hn(r.dusk.value,le,11,q);let{x:pe,z:me}=t.position,Ie=pe<-3.5?re.living||oe.living:pe<-.79?re.kitchen_ceil||re.kitchen_uc:pe<1.48?me<.28?oe.bath:oe.hall:pe<4?re.office||oe.office||oe.happylight:re.bedroom||oe.bedroom;u.illuminate(r.day.value+.31*r.dusk.value,Ie),u.tick(),L(te,r.day.value,r.dusk.value,t.position),e.background.copy(my).lerp(dy,r.day.value).lerp(py,r.dusk.value),r.time.value=te,r.projector.value=Hn(r.projector.value,v.projector&&c.fire.image.readyState>=2?1:0,10,q);let Ye=Y?qu(A,(cn.sunrise+cn.sunset)/2-1.25,(cn.sunrise+cn.sunset)/2+1.25):.83;r.solar.value.set(.06+Ye,.06+1-Ye);let Ne=c.getMode();Ne==="fireplace"?r.tvLight.value.setRGB(.63+.09*Math.sin(te*9)+.04*Math.cos(te*16),.158,.029):Ne==="spotify"?r.tvLight.value.setRGB(.062,.081,.071):Ne==="league"?r.tvLight.value.setRGB(.053,.078,.113):r.tvLight.value.setRGB(0,0,0),r.cloud.value.set(Y?1-cn.clouds*.63:1,0),r.air.value=.015*cn.wind+.17,r.breeze.value.set(v.fans.living*.52+(v.ac?1.45:0),v.fans.office*.47,v.fans.bedroom*.48);let je=i.get("vent");je.rotation.z=Hn(je.rotation.z,v.ac?.79+.14*Math.sin(te*.736):0,5,q);for(let M of i.get("ac").children)M.userData.flag==="glow"&&(M.material.uniforms.glow.value=v.ac&&v.anyLight()?1.8:0);r.switches.value.set(+re.living,+re.office,+re.bedroom,+re.kitchen_ceil),r.lamps.value.set(+oe.living,+oe.office,+oe.bedroom,+re.kitchen_uc),r.extra.value.set(+oe.bath,+oe.hall,+oe.happylight),r.hue.value.set(+v.hues.L,+v.hues.R),r.monitors.value=+v.monitors,r.fire.value=v.stove?.83+.17*Math.sin(te*28):0,r.fridge.value=+(v.fridge||v.freezer);let G=0;for(let[M,_]of Object.entries(v.blinds)){let z=i.get("blind:"+M);z.scale.y=Hn(z.scale.y,_,6,q),r.blinds.value.setComponent(G++,1.04-.92*z.scale.y)}for(let M of dp){let _=i.get("fan:"+M);_.userData.rpm=Hn(_.userData.rpm||0,[0,1.05,3.5,8.7][v.fans[M]],2.5,q),_.rotation.y-=q*_.userData.rpm,N("ceil:"+M,re[M]?3:0),N("lamp:"+M,oe[M]?M==="office"?1.53:M==="living"?1.12:1.7:0)}for(let M of["kitchen_uc","kitchen_ceil","bath","hall","happylight"])N("lamp:"+M,re[M]??oe[M]?2.3:0);for(let M of["L","R"])N("hue:"+M,v.hues[M]?1.84:0);for(let[M,_]of[["bathDoor",1.605],["fridge",1.6],["freezer",1.6],["closetL",-1.77],["closetR",1.77]]){let z=i.get(M);z.rotation.y=Hn(z.rotation.y,v[M]?_:0,7,q)}let ae=i.get("shower");ae.scale.z=Hn(ae.scale.z,v.shower?.19:1,7,q);for(let M=0;M<v.drawers.length;M++){let _=i.get("drawer:"+M),z=_.userData.origin.z+(v.drawers[M]?.405:0);_.position.z=Hn(_.position.z,z,8,q)}let ce=i.get("valve");ce.rotation.z=Hn(ce.rotation.z,v.valve?-1.8:v.tubTap?1.12:0,8,q),x.update(te,q,v,r.day.value+.31*r.dusk.value),f.update(q,i.get("bathDoor").rotation.y),p.update(te,q),y.update(te,q,r.air.value*(1+v.fans[pe<0?"living":"bedroom"]*.4));let Te=.022+.43*(r.day.value+.26*r.dusk.value)+.54*Number(Ie),fe=g(q,te,Te);v.immersion>.5!=fe>.5&&f.wet&&(f.disturb(t.position.x,t.position.z,.56),a.foley("splash")),v.immersion=fe,k(pe);let C=i.get("lift");C.userData.open=Hn(C.userData.open||0,+v.lift,7,q),C.position.copy(C.userData.origin),C.position.y+=.2*C.userData.open,C.position.z+=.14*C.userData.open;let U=.036+.2*C.userData.open,W=-.222+.14*C.userData.open;X.rotation.x=Math.atan2(W,U),X.scale.y=Math.hypot(U,W);for(let M=0;M<4;M++)X.position.set(M<2?-4.899:-4.451,.37+U/2,(M%2?.51:.36)+W/2),X.updateMatrix(),O.setMatrixAt(M,X.matrix);O.instanceMatrix.needsUpdate=!0,i.get("flames").visible=v.stove,N("flames",2*r.fire.value),i.get("coats").rotation.x=.013*Math.sin(te*1.63)*r.air.value,N("echo",te-S<3.6?2+Math.sin((te-S)*5):0),i.get("hand:h").rotation.x=-A*Math.PI/6,i.get("hand:m").rotation.x=-A*2*Math.PI,i.get("hand:s").rotation.x=-A*120*Math.PI;for(let M of s.rooms.get("outside")?.children||[])M.userData.flag==="glow"&&(M.material.uniforms.glow.value=1.25*(1-r.day.value));H(te,Y?cn.weather:0),c.update(te,t.position.x),m.update(q,se),a.update(te,v,Y?cn.weather:0,A)}return Object.assign(v,{activate:D,anyLight:F,update:Z})}function gy(s){let e=new at,t=new Float32Array(1800);for(let r=0;r<t.length;r+=3)t[r]=r%2?-6.44-Math.random()*4:8.13+Math.random()*4,t[r+1]=Math.random()*6,t[r+2]=Math.random()*7-3.5;let n=new He(t,3);e.setAttribute("position",n);let i=new bn(e,new ki({size:.019,color:14412799,transparent:!0,opacity:.54}));return s.add(i),(r,o)=>{if(i.visible=o>=51,!i.visible)return;let a=o>=71&&o<=77;i.material.size=a?.027:.012;for(let c=1;c<t.length;c+=3)t[c]=5-(c*1.391+r*(a?.58:4.4))%6;n.needsUpdate=!0}}var ft=V,ln=s=>document.querySelector(s),{clamp:Yu,damp:Zu}=_t,xy=new Set(["ovenClock","hand:h","hand:m","hand:s","coats","flames","mirror:knife"]),vy={tapHandle:"tap",bathHandle:"bathTap",toilet:"flush"},Sr=(s,e)=>s.setAttribute("aria-pressed",String(!!e));function xp(s,e,t,n){let i=ln("#view"),r=ln("#controls"),o=ln("#aim"),{groups:a,survey:c}=e,l=new ft,u=(C,U)=>t.physics.move(C,U,l),h=new Set,d=new Map,f=new Zt(0,0,0,"YXZ"),m=!1,x=!1,g=null,p=0,y=0,v=null,S=null,A=0,w=new ao,E=new ze,R=3.65,T=[];for(let[C,U]of a)if(!xy.has(C))for(let W of U.children)W.isMesh&&W.userData.flag!=="mirror"&&!W.isReflector&&T.push(W);let b=t.physics.blockers,P=["mirror:hall","mirror:bath"].map(C=>({id:C,box:new it().setFromObject(a.get(C).children[0])})),F=[],D=new ft,N=Object.entries(Cn).map(([C,{drain:U}])=>({id:"drain:"+C,area:new ut(new ft(...U),C==="tub"?.074:C==="bath"?.042:.055)})),H=N.find(C=>C.id==="drain:bath").area,L=b.find(C=>C.containsPoint(H.center)),k=new it(new ft(.99,.524,-1.17),new ft(1.11,.648,-.98)),O=[new ut(new ft(1.05,1.955,-.96),.102),new ut(new ft(1.05,.918,-1.12),.123)],X=[["tap",new it(new ft(-1.345,.748,-.118),new ft(-.952,.922,.254))],["tap",new it(new ft(-1.158,.92,.03),new ft(-.859,1.19,.143))],["bathTap",new it(new ft(.029,.7,-1.14),new ft(.506,.846,-.741))],["bathTap",new it(new ft(.211,.842,-1.145),new ft(.323,1.018,-.879))],["flush",new it(new ft(-.437,.2,-.88),new ft(-.165,.44,-.515))],["hue:L",new it(new ft(2.47,.735,-1.32),new ft(2.75,.82,-1.235))],["hue:R",new it(new ft(3.02,.735,-1.32),new ft(3.3,.82,-1.235))]],Z=new ut(new ft(5.344,.745,1.367),.102),q=new it(new ft(4.721,1.662,-.92),new ft(6.012,2.391,-.905)),te=new it(new ft(-2.53,.915,-1.28),new ft(-1.82,.965,-.7)),se=["living","office","bedroom"].map(C=>{let U="ceil:"+C;return{id:U,sphere:new ut(a.get(U).position,.135)}}),re=[[-6.11,-.96,-.32,"westN"],[-6.11,.53,1.23,"westS"],[7.75,-1.04,-.34,"eastN"],[7.75,.44,1.14,"eastS"]];function oe(C=innerWidth/2,U=innerHeight/2){s.updateMatrixWorld(),E.set(C/innerWidth*2-1,1-U/innerHeight*2),w.setFromCamera(E,s);let W=null,M=R,{origin:_,direction:z}=w.ray;for(let j of b)j===L&&_.y>j.max.y&&w.ray.intersectsSphere(H)||w.ray.intersectBox(j,D)&&(M=Math.min(M,_.distanceTo(D)+.045));F.length=0,w.far=M;for(let j of w.intersectObjects(T,!1,F)){if(j.distance>M)break;if(!j.object.parent.visible||!j.object.visible)continue;let J=vy[j.object.name]||j.object.name;M=j.distance,J!=="sofa"&&J!=="bedding"&&(W={id:J,uv:j.uv});break}for(let j of t.candles.list)if(w.ray.intersectSphere(j.sphere,D)&&_.distanceTo(D)<M+.04)return{id:j.id};let ee=t.flock.pick(w.ray,M);if(ee>=0)return{id:"duck:"+ee};if(a.has("projector")&&w.ray.intersectSphere(Z,D)&&_.distanceTo(D)<M)return{id:"projector"};if(t.projector&&w.ray.intersectBox(q,D)&&_.distanceTo(D)<M)return{id:"projector"};for(let j of O)if(w.ray.intersectSphere(j,D)&&_.distanceTo(D)<M)return{id:"valve"};if(w.ray.intersectBox(k,D)&&_.distanceTo(D)<M)return{id:"tubTap"};for(let{id:j,area:J}of N)if(_.y>J.center.y&&w.ray.intersectSphere(J,D)&&_.distanceTo(D)<M)return{id:j};for(let[j,J]of X)w.ray.intersectBox(J,D)&&_.distanceTo(D)<M&&(M=_.distanceTo(D),W={id:j});for(let j of se)if(w.ray.intersectSphere(j.sphere,D)&&_.distanceTo(D)<M)return{id:j.id};if(_.y>.93&&w.ray.intersectBox(te,D)&&_.distanceTo(D)<M)return{id:"stove"};if(Math.abs(z.x)>1e-6)for(let[j,J,Me,de]of re){let Ae=(j-_.x)/z.x;if(!(Ae<.03||Ae>M||Ae>3.15)&&(w.ray.at(Ae,D),D.z>J&&D.z<Me&&D.y<2.51&&D.y>(de==="westN"?1.48:.858)))return{id:"blind:"+de}}if(z.z<0){for(let j of P)if(w.ray.intersectBox(j.box,D)&&_.distanceTo(D)<M)return{id:j.id}}return W}function Y(){for(let C of r.querySelectorAll("[data-light]"))Sr(C,t.lights[C.dataset.light]);for(let C of r.querySelectorAll("[data-time]"))Sr(C,t.mode===C.dataset.time);Sr(ln("#monitors"),t.monitors),Sr(ln("#hue"),t.hue),ln("#master").textContent=t.anyLight()?"all lights off":"all lights on",ln("#fan").textContent="fan: "+["off","lazy","medium","turbo"][t.speed],Sr(ln("#fan"),t.speed)}function K(C){C&&m&&document.exitPointerLock(),r.hidden=!C,ln("#menu").setAttribute("aria-expanded",String(C)),Y()}function le(C){let U=ln("#sound");Sr(U,C),U.textContent=C?"sound on":"sound off"}function pe(C,U){let W=t.activate(C,U,A);return t.audio.enabled!==(ln("#sound").getAttribute("aria-pressed")==="true")&&le(t.audio.enabled),r.hidden||Y(),W}function me(C,U,W=0){if(t.physics.holding())return t.physics.release(W!==2,l),!0;if(W!==0)return!1;let M=oe(C,U);return!!M&&pe(M.id,M.uv)}ln("#menu").onclick=()=>K(r.hidden),ln("#sound").onclick=()=>le(t.audio.toggle()),le(t.audio.enabled),r.onclick=C=>{let U=C.target.closest("button");U&&(U.dataset.time?(t.mode=U.dataset.time,Y()):pe(U.dataset.light?"ceil:"+U.dataset.light:U.id))};function Ie(C,U,W=!1){let M=new ft(...C),_=t.closetL||t.closetR||Math.abs(a.get("closetL").rotation.y)>.1||a.get("closetR").rotation.y>.1;_&&C===c.bookmarks[7][1]&&(M.z=.62);let z=new wt().setFromRotationMatrix(new Le().lookAt(M,new ft(...U),s.up));if(l.set(0,0,0),W||M.distanceTo(s.position)<.002){g=null,s.position.copy(M),s.quaternion.copy(z),f.copy(s.rotation);return}let ee=s.position.clone(),j=[ee],J=ue=>ue.x>-.75&&ue.x<1.41&&ue.z<.35,Me=new ft(-.24,1.44,.65),de=J(ee)!==J(M);de&&(t.bathDoor=!0,J(ee)&&j.push(Me));let Ae=Math.sign(M.x-ee.x),Ee=[[-1.76,1.45,.76],[-.94,1.45,.82],[.12,1.46,.82],[3.68,1.48,.84],[4.7,1.49,.84]];_&&Ee.splice(3,1,[2.69,1.48,.65],[3.64,1.48,.66],[3.96,1.48,.79]),(t.fridge||t.freezer||a.get("fridge").rotation.y>.12||a.get("freezer").rotation.y>.12)&&Ee.unshift([-3.72,1.35,.32],[-2.84,1.35,.35]),Ae<0&&Ee.reverse();for(let ue of Ee)Ae*(ue[0]-ee.x)>.14&&Ae*(M.x-ue[0])>.14&&j.push(new ft(...ue));de&&J(M)&&j.push(Me),j.push(M),g={path:new Jr(j),from:s.quaternion.clone(),end:z,t:0,duration:Yu(.46+ee.distanceTo(M)*.083,.5,1.42)}}c.bookmarks[0]=["living room",[-2.95,1.31,.31],[-5.43,1.04,.19]],c.bookmarks[1]=["shelves & kitchen",[-5.06,1.34,.13],[-3.29,1.31,-.48]],c.bookmarks[2]=["tv & window",[-3.89,1.25,-.1],[-5.7012,.774,-.6344]];for(let[C,[U,W,M]]of c.bookmarks.entries()){let _=document.createElement("button");_.textContent=U,_.onclick=()=>{K(!1),Ie(W,M),ln("nav [aria-current]")?.removeAttribute("aria-current"),_.setAttribute("aria-current","true"),n&&_.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})},ln("nav").append(_),C||(_.setAttribute("aria-current","true"),Ie(W,M,!0))}function Ye(){g&&(g=null,f.copy(s.rotation))}function Ne(C,U,W){Ye(),f.y-=C*W,f.x=Yu(f.x-U*W,-1.49,1.49)}document.addEventListener("pointerlockchange",()=>{let C=document.pointerLockElement===i;m!==C&&(x=!C),m=C,o.hidden=!m,S=null,v=null}),i.oncontextmenu=C=>C.preventDefault(),i.onpointerdown=C=>{let U=x&&C.pointerType==="mouse"&&C.button===0;!r.hidden&&(K(!1),!U)||(i.focus(),Ye(),C.pointerType==="touch"?(i.setPointerCapture(C.pointerId),d.set(C.pointerId,new ze(C.clientX,C.clientY)),v=d.size===1?{x:C.clientX,y:C.clientY,t:A}:null,d.size===2&&(y=[...d.values()][0].distanceTo([...d.values()][1]))):m?me(void 0,void 0,C.button):(U||!me(C.clientX,C.clientY,C.button))&&(i.setPointerCapture(C.pointerId),S=C.pointerId,C.button===0&&i.requestPointerLock&&i.requestPointerLock()?.catch(()=>{})))};let je=new ft,G=new ft;function ae(C){if(Ye(),t.physics.holding()){t.physics.adjust(C);return}u(s.position,s.getWorldDirection(je).multiplyScalar(Yu(C,-.48,.48)))}i.onpointermove=C=>{if(m){Ne(C.movementX,C.movementY,.00245);return}let U=d.get(C.pointerId);if(U){let W=C.clientX,M=C.clientY,_=W-U.x,z=M-U.y;if(U.set(W,M),v&&Math.hypot(W-v.x,M-v.y)>7&&(v=null),d.size===1&&Ne(_,z,.0044),d.size===2){let[ee,j]=d.values(),J=ee.distanceTo(j);ae((J-y)*.013),y=J}}else if(S===C.pointerId)Ne(C.movementX,C.movementY,.0035);else if(C.pointerType!=="touch"){let W=x?null:oe(C.clientX,C.clientY);i.style.cursor=W?W.id.startsWith("pillow:")?"grab":"pointer":""}},i.onpointerup=i.onpointercancel=C=>{d.delete(C.pointerId),S=null,C.type==="pointerup"&&v&&A-v.t<.42&&me(C.clientX,C.clientY),v=null},i.addEventListener("wheel",C=>{C.preventDefault(),ae(-C.deltaY*.003)},{passive:!1});for(let C of document.querySelectorAll("[data-move]"))C.onpointerdown=U=>{Ye(),C.setPointerCapture(U.pointerId),p=Number(C.dataset.move)},C.onlostpointercapture=C.onpointerup=C.onpointercancel=()=>p=0;window.addEventListener("keydown",C=>{if(C.altKey||C.metaKey||C.ctrlKey&&C.key!=="Control")return;let U=C.key.toLowerCase();if(U==="escape"){document.pointerLockElement===i&&document.exitPointerLock(),K(!1);return}if(!(U===" "&&C.target.tagName==="BUTTON")&&((U===" "||U.startsWith("arrow"))&&C.preventDefault(),h.add(U),!C.repeat))if(U==="g")if(t.physics.holding())t.physics.release(!1,l);else{let W=oe();W?.id.startsWith("pillow:")&&pe(W.id)}else U==="m"?t.mirrors():U==="f"?pe("fan"):U==="r"?pe("reset"):U==="t"?pe("tidbyt"):U==="n"&&le(t.audio.toggle())}),window.onkeyup=C=>h.delete(C.key.toLowerCase()),window.onblur=()=>{h.clear(),p=0,S=null,d.clear(),v=null};let ce=(C,U)=>+(h.has(C)||h.has(U)),Te=0;function fe(C,U){A=U;let W=ce("d","arrowright")-ce("a","arrowleft"),M=ce("w","arrowup")-ce("s","arrowdown")+p,_=ce("e"," ")-ce("q","control");if((W||M||_)&&Ye(),g){g.t=Math.min(1,g.t+C/g.duration);let z=g.t*g.t*(3-2*g.t);g.path.getPointAt(z,s.position),s.quaternion.slerpQuaternions(g.from,g.end,z),g.t===1&&Ye()}else{let z=s.rotation;z.x=Zu(z.x,f.x,19,C),z.y=Zu(z.y,f.y,19,C),z.z=Zu(z.z,-W*.034,9,C),s.getWorldDirection(je),G.set(W*Math.cos(z.y),_,-W*Math.sin(z.y)).addScaledVector(je,M),G.normalize().multiplyScalar(h.has("shift")?5.1:2.3),l.lerp(G,1-Math.exp(-C*9)),l.lengthSq()>1e-6&&u(s.position,G.copy(l).multiplyScalar(C))}m&&U>Te&&(Te=U+.08,o.classList.toggle("hot",!!oe())),t.update(C,U,l)}return{update:fe,fly:Ie,pick:oe,vel:l}}var Xi=s=>document.querySelector(s),ju=Xi("#view"),To=matchMedia("(pointer:coarse)").matches||innerWidth<760,Es=new xc({canvas:ju,antialias:!0,powerPreference:"high-performance"}),As=new ss;As.background=new Re("#a3caed");var Wn=new St(65,1,.032,60);Wn.rotation.order="YXZ";var Ku=Math.min(devicePixelRatio,To?1.6:1.5),Ao=Ku,Wi=0,Ts=0;function Ju(){Es.setPixelRatio(Ao),Es.setSize(innerWidth,innerHeight,!1),Wn.aspect=innerWidth/innerHeight,Wn.fov=Wn.aspect<.8?78:65,Wn.updateProjectionMatrix()}Ju();addEventListener("resize",Ju);async function _y(){let s=await md(As,c=>Xi("progress").value=c),e=gp(s,As,Wn,To);xd(As,Wn,s);let t=cd(Es,s,To),n=gd(Es,As,Wn,s.u,To),i=xp(Wn,s,e,To);location.hostname==="127.0.0.1"&&(window.preview={scene:As,camera:Wn,model:s,sim:e,flight:i,pose:(c,l)=>i.fly(c,l,!0),renderer:Es});let r=0,o=0,a=0;Xi("progress").value=.91,Es.setAnimationLoop(c=>{let l=c/1e3,u=r?l-r:1/60,h=Math.min(.055,u);if(r=l,i.update(h,l),t(l),n(l,e),Es.render(As,Wn),Xi("#load")&&Xi("#load").remove(),u>.4){a=o=0;return}if(a+=u,o++,a>=.7){Xi("#stats").textContent=Math.round(o/a)+" fps \xB7 webgl2 \xB7 "+ju.width+"\xD7"+ju.height;let d=o/a;Wi=d<46?Wi+1:0,Ts=d>57?Ts+1:0;let f=e.mirrors;Wi>=2&&f.quality>.5?(f.quality-=.25,Wi=Ts=0):Wi>=2&&Ao>.8||Ts>=10&&Ao<Ku?(Ao=_t.clamp(Ao+(Wi?-.2:.1),.8,Ku),Ju(),Wi=Ts=0):Ts>=10&&f.quality<1&&(f.quality+=.25,Wi=Ts=0),a=0,o=0}})}_y().catch(s=>{console.error(s),Xi("#load").textContent="could not load apartment \u2014 tap to retry",Xi("#load").onclick=()=>location.reload()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
