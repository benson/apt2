var qh=0,wl=1,Yh=2;var Tl=1,Zh=2,ni=3,zn=0,nn=1,Tt=2,An=0,ts=1,fs=2,Al=3,El=4,ba=5,Fi=100,jh=101,Kh=102,$h=103,Ma=104,Jh=200,lo=201,Qh=202,ef=203,sa=204,ra=205,tf=206,nf=207,sf=208,rf=209,of=210,af=211,cf=212,lf=213,uf=214,Sa=0,wa=1,Ta=2,ns=3,Aa=4,Ea=5,Ca=6,Ra=7,Ia=0,hf=1,ff=2,Si=0,df=1,pf=2,mf=3,xf=4,gf=5,vf=6,_f=7,fl="attached",yf="detached",Cl=300,ds=301,ps=302,Pa=303,La=304,uo=306,Zn=1e3,Tn=1001,Xs=1002,Nt=1003,Da=1004;var ms=1005;var Mt=1006,sr=1007;var sn=1008;var Gn=1009,Rl=1010,Il=1011,rr=1012,Ua=1013,Hi=1014,mn=1015,Hn=1016,Na=1017,Fa=1018,or=1020,Pl=35902,Ll=35899,Dl=1021,Ul=1022,rn=1023,qs=1026,ar=1027,cr=1028,Oa=1029,Ba=1030,za=1031;var ka=1033,ho=33776,fo=33777,po=33778,mo=33779,Va=35840,Ga=35841,Ha=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,Za=37808,ja=37809,Ka=37810,$a=37811,Ja=37812,Qa=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,cc=36492,lc=36494,uc=36495,hc=36283,fc=36284,dc=36285,pc=36286;var is=2300,ss=2301,ia=2302,dl=2400,pl=2401,ml=2402,bf=2500;var Nl=0,xo=1,lr=2,Mf=3200,Sf=3201;var mc=0,wf=1,wi="",_t="srgb",Gt="srgb-linear",Fr="linear",dt="srgb";var es=7680;var xl=519,Tf=512,Af=513,Ef=514,Fl=515,Cf=516,Rf=517,If=518,Pf=519,oa=35044,Ft=35048;var Ol="300 es",On=2e3,Or=2001;function Bl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ys(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lf(){let s=Ys("canvas");return s.style.display="block",s}var ch={},Zs=null;function Br(...s){let e="THREE."+s.shift();Zs?Zs("log",e,...s):console.log(e,...s)}function ze(...s){let e="THREE."+s.shift();Zs?Zs("warn",e,...s):console.warn(e,...s)}function nt(...s){let e="THREE."+s.shift();Zs?Zs("error",e,...s):console.error(e,...s)}function js(...s){let e=s.join(" ");e in ch||(ch[e]=!0,ze(...s))}function Df(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lh=1234567,Ur=Math.PI/180,rs=180/Math.PI;function Bn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function zl(s,e){return(s%e+e)%e}function Dp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Up(s,e,t){return s!==e?(t-s)/(e-s):0}function Nr(s,e,t){return(1-t)*s+t*e}function Np(s,e,t,n){return Nr(s,e,1-Math.exp(-t*n))}function Fp(s,e=1){return e-Math.abs(zl(s,e*2)-e)}function Op(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Bp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function zp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function kp(s,e){return s+Math.random()*(e-s)}function Vp(s){return s*(.5-Math.random())}function Gp(s){s!==void 0&&(lh=s);let e=lh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hp(s){return s*Ur}function Wp(s){return s*rs}function Xp(s){return(s&s-1)===0&&s!==0}function qp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Zp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*p,a*l);break;case"YZY":s.set(c*p,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*p,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*f,a*u,a*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var yt={DEG2RAD:Ur,RAD2DEG:rs,generateUUID:Bn,clamp:et,euclideanModulo:zl,mapLinear:Dp,inverseLerp:Up,lerp:Nr,damp:Np,pingpong:Fp,smoothstep:Op,smootherstep:Bp,randInt:zp,randFloat:kp,randFloatSpread:Vp,seededRandom:Gp,degToRad:Hp,radToDeg:Wp,isPowerOfTwo:Xp,ceilPowerOfTwo:qp,floorPowerOfTwo:Yp,setQuaternionFromProperEuler:Zp,normalize:$e,denormalize:Qt},Ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],p=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=p,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(h!==g||c!==p||l!==f||u!==x){let m=c*p+l*f+u*x+h*g;m<0&&(p=-p,f=-f,x=-x,g=-g,m=-m);let d=1-a;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);d=Math.sin(d*_)/v,a=Math.sin(a*_)/v,c=c*d+p*a,l=l*d+f*a,u=u*d+x*a,h=h*d+g*a}else{c=c*d+p*a,l=l*d+f*a,u=u*d+x*a,h=h*d+g*a;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],p=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*h+c*f-l*p,e[t+1]=c*x+u*p+l*h-a*f,e[t+2]=l*x+u*f+a*p-c*h,e[t+3]=u*x-a*h-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),p=c(n/2),f=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*f*x,this._y=l*f*h-p*u*x,this._z=l*u*x+p*f*h,this._w=l*u*h-p*f*x;break;case"YXZ":this._x=p*u*h+l*f*x,this._y=l*f*h-p*u*x,this._z=l*u*x-p*f*h,this._w=l*u*h+p*f*x;break;case"ZXY":this._x=p*u*h-l*f*x,this._y=l*f*h+p*u*x,this._z=l*u*x+p*f*h,this._w=l*u*h-p*f*x;break;case"ZYX":this._x=p*u*h-l*f*x,this._y=l*f*h+p*u*x,this._z=l*u*x-p*f*h,this._w=l*u*h+p*f*x;break;case"YZX":this._x=p*u*h+l*f*x,this._y=l*f*h+p*u*x,this._z=l*u*x-p*f*h,this._w=l*u*h-p*f*x;break;case"XZY":this._x=p*u*h-l*f*x,this._y=l*f*h-p*u*x,this._z=l*u*x+p*f*h,this._w=l*u*h+p*f*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=n+a+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new z,uh=new xt,Je=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],p=n[2],f=n[5],x=n[8],g=i[0],m=i[3],d=i[6],_=i[1],v=i[4],b=i[7],T=i[2],w=i[5],E=i[8];return r[0]=o*g+a*_+c*T,r[3]=o*m+a*v+c*w,r[6]=o*d+a*b+c*E,r[1]=l*g+u*_+h*T,r[4]=l*m+u*v+h*w,r[7]=l*d+u*b+h*E,r[2]=p*g+f*_+x*T,r[5]=p*m+f*v+x*w,r[8]=p*d+f*b+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,p=a*c-u*r,f=l*r-o*c,x=t*h+n*p+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=p*g,e[4]=(u*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Oc.makeScale(e,t)),this}rotate(e){return this.premultiply(Oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new Je,hh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let s={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?Fr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return js("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return js("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gt]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:hh,fromXYZ:fh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:hh,fromXYZ:fh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),s}var at=jp();function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Is,aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=Ys("canvas")),Is.width=e.width,Is.height=e.height;let i=Is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kp=0,Ks=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Bc(i[o].image)):r.push(Bc(i[o]))}else r=Bc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?aa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var $p=0,zc=new z,Ct=class s extends mi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Tn,i=Tn,r=Mt,o=sn,a=rn,c=Gn,l=s.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Bn(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Cl;Ct.DEFAULT_ANISOTROPY=1;var qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],f=c[5],x=c[9],g=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(f+1)/2,T=(d+1)/2,w=(u+p)/4,E=(h+g)/4,C=(x+m)/4;return v>b&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=E/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=C/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=E/r,i=C/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(h-g)/_,this.z=(p-u)/_,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ct(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $s=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var it=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Lo.subVectors(this.max,Ar),Ps.subVectors(e.a,Ar),Ls.subVectors(e.b,Ar),Ds.subVectors(e.c,Ar),Ri.subVectors(Ls,Ps),Ii.subVectors(Ds,Ls),Ki.subVectors(Ps,Ds);let t=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-Ki.z,Ki.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,Ki.z,0,-Ki.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-Ki.y,Ki.x,0];return!kc(t,Ps,Ls,Ds,Lo)||(t=[1,0,0,0,1,0,0,0,1],!kc(t,Ps,Ls,Ds,Lo))?!1:(Do.crossVectors(Ri,Ii),t=[Do.x,Do.y,Do.z],kc(t,Ps,Ls,Ds,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new z,new z,new z,new z,new z,new z,new z,new z],Un=new z,Po=new it,Ps=new z,Ls=new z,Ds=new z,Ri=new z,Ii=new z,Ki=new z,Ar=new z,Lo=new z,Do=new z,$i=new z;function kc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$i.fromArray(s,r);let a=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),u=n.dot($i);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Jp=new it,Er=new z,Vc=new z,ht=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Er,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(Vc)),this.expandByPoint(Er.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ci=new z,Gc=new z,Uo=new z,Pi=new z,Hc=new z,No=new z,Wc=new z,kn=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gc.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=Pi.dot(this.direction),c=-Pi.dot(Uo),l=Pi.lengthSq(),u=Math.abs(1-o*o),h,p,f,x;if(u>0)if(h=o*c-a,p=o*a-c,x=r*u,h>=0)if(p>=-x)if(p<=x){let g=1/u;h*=g,p*=g,f=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;else p<=-x?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l):p<=x?(h=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),f=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Gc).addScaledVector(Uo,p),f}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),i=ci.dot(ci)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,i,r){Hc.subVectors(t,e),No.subVectors(n,e),Wc.crossVectors(Hc,No);let o=this.direction.dot(Wc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,e);let c=a*this.direction.dot(No.crossVectors(Pi,No));if(c<0)return null;let l=a*this.direction.dot(Hc.cross(Pi));if(l<0||c+l>o)return null;let u=-a*Pi.dot(Wc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,p,f,x,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,p,f,x,g,m)}set(e,t,n,i,r,o,a,c,l,u,h,p,f,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,f=o*h,x=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+x*l,t[5]=p-g*l,t[9]=-a*c,t[2]=g-p*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,f=c*h,x=l*u,g=l*h;t[0]=p+g*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=g+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,f=c*h,x=l*u,g=l*h;t[0]=p-g*a,t[4]=-o*h,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=g-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,f=o*h,x=a*u,g=a*h;t[0]=c*u,t[4]=x*l-f,t[8]=p*l+g,t[1]=c*h,t[5]=g*l+p,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*u,t[4]=g-p*h,t[8]=x*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+x,t[10]=p-g*h}else if(e.order==="XZY"){let p=o*c,f=o*l,x=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+g,t[5]=o*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=a*u,t[10]=g*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,n){let i=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Li.crossVectors(n,vn),Li.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Li.crossVectors(n,vn)),Li.normalize(),Fo.crossVectors(vn,Li),i[0]=Li.x,i[4]=Fo.x,i[8]=vn.x,i[1]=Li.y,i[5]=Fo.y,i[9]=vn.y,i[2]=Li.z,i[6]=Fo.z,i[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],p=n[9],f=n[13],x=n[2],g=n[6],m=n[10],d=n[14],_=n[3],v=n[7],b=n[11],T=n[15],w=i[0],E=i[4],C=i[8],A=i[12],M=i[1],I=i[5],F=i[9],D=i[13],N=i[2],V=i[6],P=i[10],k=i[14],B=i[3],H=i[7],Y=i[11],q=i[15];return r[0]=o*w+a*M+c*N+l*B,r[4]=o*E+a*I+c*V+l*H,r[8]=o*C+a*F+c*P+l*Y,r[12]=o*A+a*D+c*k+l*q,r[1]=u*w+h*M+p*N+f*B,r[5]=u*E+h*I+p*V+f*H,r[9]=u*C+h*F+p*P+f*Y,r[13]=u*A+h*D+p*k+f*q,r[2]=x*w+g*M+m*N+d*B,r[6]=x*E+g*I+m*V+d*H,r[10]=x*C+g*F+m*P+d*Y,r[14]=x*A+g*D+m*k+d*q,r[3]=_*w+v*M+b*N+T*B,r[7]=_*E+v*I+b*V+T*H,r[11]=_*C+v*F+b*P+T*Y,r[15]=_*A+v*D+b*k+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],f=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+r*c*h-i*l*h-r*a*p+n*l*p+i*a*f-n*c*f)+g*(+t*c*f-t*l*p+r*o*p-i*o*f+i*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+d*(-i*a*u-t*c*h+t*a*p+i*o*h-n*o*p+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],f=e[11],x=e[12],g=e[13],m=e[14],d=e[15],_=h*m*l-g*p*l+g*c*f-a*m*f-h*c*d+a*p*d,v=x*p*l-u*m*l-x*c*f+o*m*f+u*c*d-o*p*d,b=u*g*l-x*h*l+x*a*f-o*g*f-u*a*d+o*h*d,T=x*h*c-u*g*c-x*a*p+o*g*p+u*a*m-o*h*m,w=t*_+n*v+i*b+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=_*E,e[1]=(g*p*r-h*m*r-g*i*f+n*m*f+h*i*d-n*p*d)*E,e[2]=(a*m*r-g*c*r+g*i*l-n*m*l-a*i*d+n*c*d)*E,e[3]=(h*c*r-a*p*r-h*i*l+n*p*l+a*i*f-n*c*f)*E,e[4]=v*E,e[5]=(u*m*r-x*p*r+x*i*f-t*m*f-u*i*d+t*p*d)*E,e[6]=(x*c*r-o*m*r-x*i*l+t*m*l+o*i*d-t*c*d)*E,e[7]=(o*p*r-u*c*r+u*i*l-t*p*l-o*i*f+t*c*f)*E,e[8]=b*E,e[9]=(x*h*r-u*g*r-x*n*f+t*g*f+u*n*d-t*h*d)*E,e[10]=(o*g*r-x*a*r+x*n*l-t*g*l-o*n*d+t*a*d)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*E,e[12]=T*E,e[13]=(u*g*i-x*h*i+x*n*p-t*g*p-u*n*m+t*h*m)*E,e[14]=(x*a*i-o*g*i-x*n*c+t*g*c+o*n*m-t*a*m)*E,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*p+t*a*p)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,p=r*l,f=r*u,x=r*h,g=o*u,m=o*h,d=a*h,_=c*l,v=c*u,b=c*h,T=n.x,w=n.y,E=n.z;return i[0]=(1-(g+d))*T,i[1]=(f+b)*T,i[2]=(x-v)*T,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(p+d))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(x+v)*E,i[9]=(m-_)*E,i[10]=(1-(p+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Us.set(i[0],i[1],i[2]).length(),o=Us.set(i[4],i[5],i[6]).length(),a=Us.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Nn.copy(this);let l=1/r,u=1/o,h=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=On,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),p=(t+e)/(t-e),f=(n+i)/(n-i),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===On)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Or)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=On,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),p=-(t+e)/(t-e),f=-(n+i)/(n-i),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===On)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Or)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Us=new z,Nn=new Ie,Qp=new z(0,0,0),em=new z(1,1,1),Li=new z,Fo=new z,vn=new z,dh=new Ie,ph=new xt,Zt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zt.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tm=0,mh=new z,Ns=new xt,li=new Ie,Oo=new z,Cr=new z,nm=new z,im=new xt,xh=new z(1,0,0),gh=new z(0,1,0),vh=new z(0,0,1),_h={type:"added"},sm={type:"removed"},Fs={type:"childadded",child:null},Xc={type:"childremoved",child:null},lt=class s extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new z,t=new Zt,n=new xt,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Je}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Cr,Oo,this.up):li.lookAt(Oo,Cr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(li),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};lt.DEFAULT_UP=new z(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new z,ui=new z,qc=new z,hi=new z,Os=new z,Bs=new z,yh=new z,Yc=new z,Zc=new z,jc=new z,Kc=new qe,$c=new qe,Jc=new qe,Ni=class s{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),ui.subVectors(n,t),qc.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(ui),c=Fn.dot(qc),l=ui.dot(ui),u=ui.dot(qc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,f=(l*c-a*u)*p,x=(o*u-a*c)*p;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Kc.setScalar(0),$c.setScalar(0),Jc.setScalar(0),Kc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Kc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),ui.subVectors(e,t),Fn.cross(ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Os.subVectors(i,n),Bs.subVectors(r,n),Yc.subVectors(e,n);let c=Os.dot(Yc),l=Bs.dot(Yc);if(c<=0&&l<=0)return t.copy(n);Zc.subVectors(e,i);let u=Os.dot(Zc),h=Bs.dot(Zc);if(u>=0&&h<=u)return t.copy(i);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Os,o);jc.subVectors(e,r);let f=Os.dot(jc),x=Bs.dot(jc);if(x>=0&&f<=x)return t.copy(r);let g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Bs,a);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return yh.subVectors(r,i),a=(h-u)/(h-u+(f-x)),t.copy(i).addScaledVector(yh,a);let d=1/(m+g+p);return o=g*d,a=p*d,t.copy(n).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Qc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=zl(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qc(o,r,e+1/3),this.g=Qc(o,r,e),this.b=Qc(o,r,e-1/3)}return at.colorSpaceToWorking(this,i),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return at.workingToColorSpace(qt.copy(this),e),Math.round(et(qt.r*255,0,255))*65536+Math.round(et(qt.g*255,0,255))*256+Math.round(et(qt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=_t){at.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Bo);let n=Nr(Di.h,Bo.h,t),i=Nr(Di.s,Bo.s,t),r=Nr(Di.l,Bo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Pe;Pe.NAMES=Uf;var rm=0,en=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=ts,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},di=om();function om(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function _n(s){Math.abs(s)>65504&&ze("DataUtils.toHalfFloat(): Value out of range."),s=et(s,-65504,65504),di.floatView[0]=s;let e=di.uint32View[0],t=e>>23&511;return di.baseTable[t]+((e&8388607)>>di.shiftTable[t])}function zo(s){let e=s>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[e]+(s&1023)]+di.exponentTable[e],di.floatView[0]}var Ut=new z,ko=new Ve,am=0,We=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oa,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oa&&(e.usage=this.usage),e}};var kr=class extends We{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vr=class extends We{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Gr=class extends We{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=zo(this.array[e*this.itemSize]);return this.normalized&&(t=Qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=_n(t),this}getY(e){let t=zo(this.array[e*this.itemSize+1]);return this.normalized&&(t=Qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=_n(t),this}getZ(e){let t=zo(this.array[e*this.itemSize+2]);return this.normalized&&(t=Qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=_n(t),this}getW(e){let t=zo(this.array[e*this.itemSize+3]);return this.normalized&&(t=Qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=_n(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this.array[e+2]=_n(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[e+0]=_n(t),this.array[e+1]=_n(n),this.array[e+2]=_n(i),this.array[e+3]=_n(r),this}},Dt=class extends We{constructor(e,t,n){super(new Float32Array(e),t,n)}},cm=0,wn=new Ie,el=new lt,zs=new z,yn=new it,Rr=new it,zt=new z,ct=class s extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bl(e)?Vr:kr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new it);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(yn.min,Rr.min),yn.expandByPoint(zt),zt.addVectors(yn.max,Rr.max),yn.expandByPoint(zt)):(yn.expandByPoint(Rr.min),yn.expandByPoint(Rr.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)zt.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(e,l),zt.add(zs)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new z,c[C]=new z;let l=new z,u=new z,h=new z,p=new Ve,f=new Ve,x=new Ve,g=new z,m=new z;function d(C,A,M){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(p),x.sub(p);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(I),a[C].add(g),a[A].add(g),a[M].add(g),c[C].add(m),c[A].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,A=_.length;C<A;++C){let M=_[C],I=M.start,F=M.count;for(let D=I,N=I+F;D<N;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new z,b=new z,T=new z,w=new z;function E(C){T.fromBufferAttribute(i,C),w.copy(T);let A=a[C];v.copy(A),v.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(w,A);let I=b.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,A=_.length;C<A;++C){let M=_[C],I=M.start,F=M.count;for(let D=I,N=I+F;D<N;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let p=0,f=e.count;p<f;p+=3){let x=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*u;for(let d=0;d<u;d++)p[x++]=l[f++]}return new We(p,u,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],f=e(p,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new Ie,Ji=new kn,Vo=new ht,Mh=new z,Go=new z,Ho=new z,Wo=new z,tl=new z,Xo=new z,Sh=new z,qo=new z,Ke=class extends lt{constructor(e=new ct,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(tl.fromBufferAttribute(h,e),o?Xo.addScaledVector(tl,u):Xo.addScaledVector(tl.sub(t),u))}t.add(Xo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(Vo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Vo,Mh)===null||Ji.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let m=p[x],d=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,T=v;b<T;b+=3){let w=a.getX(b),E=a.getX(b+1),C=a.getX(b+2);i=Yo(this,d,e,n,l,u,h,w,E,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,d=g;m<d;m+=3){let _=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);i=Yo(this,o,e,n,l,u,h,_,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let m=p[x],d=o[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,T=v;b<T;b+=3){let w=b,E=b+1,C=b+2;i=Yo(this,d,e,n,l,u,h,w,E,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,d=g;m<d;m+=3){let _=m,v=m+1,b=m+2;i=Yo(this,o,e,n,l,u,h,_,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function lm(s,e,t,n,i,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===zn,a),c===null)return null;qo.copy(a),qo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(qo);return l<t.near||l>t.far?null:{distance:l,point:qo.clone(),object:s}}function Yo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Go),s.getVertexPosition(c,Ho),s.getVertexPosition(l,Wo);let u=lm(s,e,t,n,Go,Ho,Wo,Sh);if(u){let h=new z;Ni.getBarycoord(Sh,Go,Ho,Wo,h),i&&(u.uv=Ni.getInterpolatedAttribute(i,a,c,l,h,new Ve)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,a,c,l,h,new Ve)),o&&(u.normal=Ni.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new z,materialIndex:0};Ni.getNormal(Go,Ho,Wo,p.normal),u.face=p,u.barycoord=h}return u}var Oi=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2));function x(g,m,d,_,v,b,T,w,E,C,A){let M=b/E,I=T/C,F=b/2,D=T/2,N=w/2,V=E+1,P=C+1,k=0,B=0,H=new z;for(let Y=0;Y<P;Y++){let q=Y*I-D;for(let ie=0;ie<V;ie++){let oe=ie*M-F;H[g]=oe*_,H[m]=q*v,H[d]=N,l.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[d]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push(ie/E),h.push(1-Y/C),k+=1}}for(let Y=0;Y<C;Y++)for(let q=0;q<E;q++){let ie=p+q+V*Y,oe=p+q+V*(Y+1),ne=p+(q+1)+V*(Y+1),te=p+(q+1)+V*Y;c.push(ie,oe,te),c.push(oe,ne,te),B+=6}a.addGroup(f,B,A),f+=B,p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let n=xs(s[t]);for(let i in n)e[i]=n[i]}return e}function um(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function kl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var ur={clone:xs,merge:jt},hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Hr=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new z,wh=new Ve,Th=new Ve,wt=class extends Hr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Th),t.subVectors(Th,wh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ks=-90,Vs=1,Qs=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new wt(ks,Vs,e,t);i.layers=this.layers,this.add(i);let r=new wt(ks,Vs,e,t);r.layers=this.layers,this.add(r);let o=new wt(ks,Vs,e,t);o.layers=this.layers,this.add(o);let a=new wt(ks,Vs,e,t);a.layers=this.layers,this.add(a);let c=new wt(ks,Vs,e,t);c.layers=this.layers,this.add(c);let l=new wt(ks,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Wr=class extends Ct{constructor(e=[],t=ds,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},er=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Oi(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:An});r.uniforms.tEquirect.value=t;let o=new Ke(i,r),a=t.minFilter;return t.minFilter===sn&&(t.minFilter=Mt),new Qs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Vt=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),d=this._getHandJoint(l,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&p>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var xi=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zt,this.environmentIntensity=1,this.environmentRotation=new Zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oa,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new z,zi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new We(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ah=new z,Eh=new qe,Ch=new qe,pm=new z,Rh=new Ie,Zo=new z,nl=new ht,Ih=new Ie,il=new kn,Xr=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fl,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new it),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(i),e.ray.intersectsSphere(nl)!==!1&&(Ih.copy(i).invert(),il.copy(e.ray).applyMatrix4(Ih),!(this.boundingBox!==null&&il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Eh.fromBufferAttribute(i.attributes.skinIndex,e),Ch.fromBufferAttribute(i.attributes.skinWeight,e),Ah.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ch.getComponent(r);if(o!==0){let a=Eh.getComponent(r);Rh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(pm.copy(Ah).applyMatrix4(Rh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},nr=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ki=class extends Ct{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Nt,u=Nt,h,p){super(null,o,a,c,l,u,i,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ph=new Ie,mm=new Ie,qr=class s{constructor(e=[],t=[]){this.uuid=Bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:mm;Ph.multiplyMatrices(a,t[r]),Ph.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ki(t,e,e,rn,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(ze("Skeleton: No bone found with UUID:",r),o=new nr),this.bones.push(o),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Vi=class extends We{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gs=new Ie,Lh=new Ie,jo=[],Dh=new it,xm=new Ie,Ir=new Ke,Pr=new ht,Vn=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new it),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Dh.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Pr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Gs),Lh.multiplyMatrices(n,Gs),Ir.matrixWorld=Lh,Ir.raycast(e,jo);for(let o=0,a=jo.length;o<a;o++){let c=jo[o];c.instanceId=r,c.object=this,t.push(c)}jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(i*this.count),i,this.count,cr,mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sl=new z,gm=new z,vm=new Je,fn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sl.subVectors(n,t).cross(gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vm.getNormalMatrix(e),i=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new ht,_m=new Ve(.5,.5),Ko=new z,jn=class{constructor(e=new fn,t=new fn,n=new fn,i=new fn,r=new fn,o=new fn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],f=r[7],x=r[8],g=r[9],m=r[10],d=r[11],_=r[12],v=r[13],b=r[14],T=r[15];if(i[0].setComponents(l-o,f-u,d-x,T-_).normalize(),i[1].setComponents(l+o,f+u,d+x,T+_).normalize(),i[2].setComponents(l+a,f+h,d+g,T+v).normalize(),i[3].setComponents(l-a,f-h,d-g,T-v).normalize(),n)i[4].setComponents(c,p,m,b).normalize(),i[5].setComponents(l-c,f-p,d-m,T-b).normalize();else if(i[4].setComponents(l-c,f-p,d-m,T-b).normalize(),t===On)i[5].setComponents(l+c,f+p,d+m,T+b).normalize();else if(t===Or)i[5].setComponents(c,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=_m.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ko.x=i.normal.x>0?e.max.x:e.min.x,Ko.y=i.normal.y>0?e.max.y:e.min.y,Ko.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kn=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},la=new z,ua=new z,Uh=new Ie,Lr=new kn,$o=new ht,rl=new z,Nh=new z,os=class extends lt{constructor(e=new ct,t=new Kn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)la.fromBufferAttribute(t,i-1),ua.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=la.distanceTo(ua);e.setAttribute("lineDistance",new Dt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(i),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;Uh.copy(i).invert(),Lr.copy(e.ray).applyMatrix4(Uh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let d=u.getX(g),_=u.getX(g+1),v=Jo(this,e,Lr,c,d,_,g);v&&t.push(v)}if(this.isLineLoop){let g=u.getX(x-1),m=u.getX(f),d=Jo(this,e,Lr,c,g,m,x-1);d&&t.push(d)}}else{let f=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let g=f,m=x-1;g<m;g+=l){let d=Jo(this,e,Lr,c,g,g+1,g);d&&t.push(d)}if(this.isLineLoop){let g=Jo(this,e,Lr,c,x-1,f,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(la.fromBufferAttribute(a,i),ua.fromBufferAttribute(a,r),t.distanceSqToSegment(la,ua,rl,Nh)>n)return;rl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(rl);if(!(l<e.near||l>e.far))return{distance:l,point:Nh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Fh=new z,Oh=new z,gi=class extends os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Fh.fromBufferAttribute(t,i),Oh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fh.distanceTo(Oh);e.setAttribute("lineDistance",new Dt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yr=class extends os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gi=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bh=new Ie,gl=new kn,Qo=new ht,ea=new z,bn=class extends lt{constructor(e=new ct,t=new Gi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;Bh.copy(i).invert(),gl.copy(e.ray).applyMatrix4(Bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=p,g=f;x<g;x++){let m=l.getX(x);ea.fromBufferAttribute(h,m),zh(ea,m,c,i,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=p,g=f;x<g;x++)ea.fromBufferAttribute(h,x),zh(ea,x,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zh(s,e,t,n,i,r,o){let a=gl.distanceSqToPoint(s);if(a<t){let c=new z;gl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zr=class extends Ct{constructor(e,t,n,i,r=Mt,o=Mt,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var jr=class extends Ct{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Nt,this.minFilter=Nt,this.generateMipmaps=!1,this.needsUpdate=!0}};var as=class extends Ct{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kr=class extends Ct{constructor(e,t,n=Hi,i,r,o,a=Nt,c=Nt,l,u=qs,h=1){if(u!==qs&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$r=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var $n=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],p=[],f=[],x=0,g=[],m=n/2,d=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(p,3)),this.setAttribute("uv",new Dt(f,2));function _(){let b=new z,T=new z,w=0,E=(t-e)/n;for(let C=0;C<=r;C++){let A=[],M=C/r,I=M*(t-e)+e;for(let F=0;F<=i;F++){let D=F/i,N=D*c+a,V=Math.sin(N),P=Math.cos(N);T.x=I*V,T.y=-M*n+m,T.z=I*P,h.push(T.x,T.y,T.z),b.set(V,E,P).normalize(),p.push(b.x,b.y,b.z),f.push(D,1-M),A.push(x++)}g.push(A)}for(let C=0;C<i;C++)for(let A=0;A<r;A++){let M=g[A][C],I=g[A+1][C],F=g[A+1][C+1],D=g[A][C+1];(e>0||A!==0)&&(u.push(M,I,D),w+=3),(t>0||A!==r-1)&&(u.push(I,F,D),w+=3)}l.addGroup(d,w,0),d+=w}function v(b){let T=x,w=new Ve,E=new z,C=0,A=b===!0?e:t,M=b===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),x++;let I=x;for(let F=0;F<=i;F++){let N=F/i*c+a,V=Math.cos(N),P=Math.sin(N);E.x=A*P,E.y=m*M,E.z=A*V,h.push(E.x,E.y,E.z),p.push(0,M,0),w.x=V*.5+.5,w.y=P*.5*M+.5,f.push(w.x,w.y),x++}for(let F=0;F<i;F++){let D=T+F,N=I+F;b===!0?u.push(N,N+1,D):u.push(N+1,N,D),C+=3}l.addGroup(d,C,b===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ha=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let u=n[i],p=n[i+1]-u,f=(o-u)/p;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ve:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,i=[],r=[],o=[],a=new z,c=new Ie;for(let f=0;f<=e;f++){let x=f/e;i[f]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),p=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(et(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],f*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Vl(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let p=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;p*=u,f*=u,i(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ta=new z,ol=new Vl,al=new Vl,cl=new Vl,Jr=class extends ha{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(ta.subVectors(i[0],i[1]).add(i[0]),l=ta);let h=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ta.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),ol.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,x,g,m),al.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,x,g,m),cl.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,x,g,m)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),al.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),cl.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return n.set(ol.calc(c),al.calc(c),cl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Mn=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,p=t/c,f=[],x=[],g=[],m=[];for(let d=0;d<u;d++){let _=d*p-o;for(let v=0;v<l;v++){let b=v*h-r;x.push(b,-_,0),g.push(0,0,1),m.push(v/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let v=_+l*d,b=_+l*(d+1),T=_+1+l*(d+1),w=_+1+l*d;f.push(v,b,w),f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Qr=class s extends ct{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],u=[],h=e,p=(t-e)/i,f=new z,x=new Ve;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let d=r+m/n*o;f.x=h*Math.cos(d),f.y=h*Math.sin(d),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}h+=p}for(let g=0;g<i;g++){let m=g*(n+1);for(let d=0;d<n;d++){let _=d+m,v=_,b=_+n+1,T=_+n+2,w=_+1;a.push(v,b,w),a.push(b,T,w)}}this.setIndex(a),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var cs=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new z,p=new z,f=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){let _=[],v=d/n,b=0;d===0&&o===0?b=.5/t:d===n&&c===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let w=T/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+v*a),x.push(h.x,h.y,h.z),p.copy(h).normalize(),g.push(p.x,p.y,p.z),m.push(w+b,1-v),_.push(l++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let v=u[d][_+1],b=u[d][_],T=u[d+1][_],w=u[d+1][_+1];(d!==0||o>0)&&f.push(v,b,w),(d!==n-1||c<Math.PI)&&f.push(b,T,w)}this.setIndex(f),this.setAttribute("position",new Dt(x,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kt=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var eo=class extends en{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zt,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fa=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},da=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function na(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ym(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function bm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Nf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pa=class extends vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pl:r=e,a=2*t-n;break;case ml:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pl:o=e,c=2*n-t;break;case ml:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(n-t)/(i-t),g=x*x,m=g*x,d=-p*m+2*p*g-p*x,_=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*x+1,v=(-1-f)*m+(1.5+f)*g+.5*x,b=f*m-f*g;for(let T=0;T!==a;++T)r[T]=d*o[u+T]+_*o[l+T]+v*o[c+T]+b*o[h+T];return r}},ma=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},xa=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case ss:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return ss;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){nt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&ym(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,p=h-n,f=h+n;for(let x=0;x!==n;++x){let g=t[h+x];if(g!==t[p+x]||g!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=ss;var _i=class extends pn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=is;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};to.prototype.ValueTypeName="color";var Jn=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};Jn.prototype.ValueTypeName="number";var ga=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)xt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qn=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};Qn.prototype.ValueTypeName="quaternion";Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends pn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=is;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};ei.prototype.ValueTypeName="vector";var no=class{constructor(e="",t=-1,n=[],i=bf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Sm(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=bm(c);c=kh(c,1,u),l=kh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Jn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],p=i[h];p||(i[h]=p=[]),p.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(ze("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return nt("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,p,f,x,g){if(f.length!==0){let m=[],d=[];Nf(f,m,d,x),m.length!==0&&g.push(new h(p,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let p=l[h].keys;if(!(!p||p.length===0))if(p[0].morphTargets){let f={},x;for(x=0;x<p.length;x++)if(p[x].morphTargets)for(let g=0;g<p[x].morphTargets.length;g++)f[p[x].morphTargets[g]]=-1;for(let g in f){let m=[],d=[];for(let _=0;_!==p[x].morphTargets.length;++_){let v=p[x];m.push(v.time),d.push(v.morphTarget===g?1:0)}i.push(new Jn(".morphTargetInfluence["+g+"]",m,d))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(ei,f+".position",p,"pos",i),n(Qn,f+".quaternion",p,"rot",i),n(ei,f+".scale",p,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Mm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Jn;case"vector":case"vector2":case"vector3":case"vector4":return ei;case"color":return to;case"quaternion":return Qn;case"bool":case"boolean":return _i;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Mm(s.type);if(s.times===void 0){let t=[],n=[];Nf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Yn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},va=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new va,ti=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},vl=class extends Error{constructor(e,t){super(e),this.response=t}},ir=class extends ti{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Yn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:i});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=fi[e],h=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=p?parseInt(p):0,x=f!==0,g=0,m=new ReadableStream({start(d){_();function _(){h.read().then(({done:v,value:b})=>{if(v)d.close();else{g+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:f});for(let w=0,E=u.length;w<E;w++){let C=u[w];C.onProgress&&C.onProgress(T)}d.enqueue(b),_()}},v=>{d.error(v)})}}});return new Response(m)}else throw new vl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),p=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(p);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{Yn.add(`file:${e}`,l);let u=fi[e];delete fi[e];for(let h=0,p=u.length;h<p;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=fi[e];if(u===void 0)throw this.manager.itemError(e),l;delete fi[e];for(let h=0,p=u.length;h<p;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hs=new WeakMap,_a=class extends ti{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Hs.get(o);h===void 0&&(h=[],Hs.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Ys("img");function c(){u(),t&&t(this);let h=Hs.get(this)||[];for(let p=0;p<h.length;p++){let f=h[p];f.onLoad&&f.onLoad(this)}Hs.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),Yn.remove(`image:${e}`);let p=Hs.get(this)||[];for(let f=0;f<p.length;f++){let x=p[f];x.onError&&x.onError(h)}Hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ls=class extends ti{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,o=new _a(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},us=class extends lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},io=class extends us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ll=new Ie,Vh=new z,Gh=new z,so=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_l=class extends so{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ro=class extends us{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _l}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hh=new Ie,Dr=new z,ul=new z,yl=class extends so{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Dr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dr),ul.copy(n.position),ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ul),n.updateMatrixWorld(),i.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh,n.coordinateSystem,n.reversedDepth)}},oo=class extends us{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bi=class extends Hr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bl=class extends so{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hl=new WeakMap,ao=class extends ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Yn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(hl.has(o)===!0)i&&i(hl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),hl.set(c,l),Yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ya=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gl="\\[\\]\\.:\\/",wm=new RegExp("["+Gl+"]","g"),Hl="[^"+Gl+"]",Tm="[^"+Gl.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Em=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),Rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Im=new RegExp("^"+Am+Em+Cm+Rm+"$"),Pm=["material","materials","bones","map"],Ml=class{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Im.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Ml;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ny=new Float32Array(1);var Wh=new Ie,co=class{constructor(e,t,n=0,i=1/0){this.ray=new kn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(e,t=!0,n=[]){return Sl(e,this,n,t),n.sort(Xh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Sl(e[i],this,n,t);return n.sort(Xh),n}};function Xh(s,e){return s.distance-e.distance}function Sl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Sl(r[o],e,t,!0)}}function Wl(s,e,t,n){let i=Lm(n);switch(t){case Dl:return s*e;case cr:return s*e/i.components*i.byteLength;case Oa:return s*e/i.components*i.byteLength;case Ba:return s*e*2/i.components*i.byteLength;case za:return s*e*2/i.components*i.byteLength;case Ul:return s*e*3/i.components*i.byteLength;case rn:return s*e*4/i.components*i.byteLength;case ka:return s*e*4/i.components*i.byteLength;case ho:case fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ga:case Wa:return Math.max(s,16)*Math.max(e,8)/4;case Va:case Ha:return Math.max(s,8)*Math.max(e,8)/2;case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case cc:case lc:case uc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case hc:case fc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case dc:case pc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(s){switch(s){case Gn:case Rl:return{byteLength:1,components:1};case rr:case Il:case Hn:return{byteLength:2,components:1};case Na:case Fa:return{byteLength:2,components:4};case Hi:case Ua:case mn:return{byteLength:4,components:1};case Pl:case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function rd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Um(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<h.length;f++){let x=h[p],g=h[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,h[p]=g)}h.length=p+1;for(let f=0,x=h.length;f<x;f++){let g=h[f];s.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,og=`#define TOON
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
}`,ag=`#define TOON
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
}`,cg=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Nm,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:km,aomap_fragment:Vm,aomap_pars_fragment:Gm,batching_pars_vertex:Hm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Qm,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:s0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:o0,displacementmap_pars_vertex:a0,displacementmap_vertex:c0,emissivemap_fragment:l0,emissivemap_pars_fragment:u0,colorspace_fragment:h0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:E0,envmap_vertex:g0,fog_vertex:v0,fog_pars_vertex:_0,fog_fragment:y0,fog_pars_fragment:b0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:R0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:U0,lights_fragment_maps:N0,lights_fragment_end:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:k0,map_fragment:V0,map_pars_fragment:G0,map_particle_fragment:H0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:j0,morphtarget_pars_vertex:K0,morphtarget_vertex:$0,normal_fragment_begin:J0,normal_fragment_maps:Q0,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ox,iridescence_pars_fragment:ax,opaque_fragment:cx,packing:lx,premultiplied_alpha_fragment:ux,project_vertex:hx,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:xx,shadowmap_pars_vertex:gx,shadowmap_vertex:vx,shadowmask_pars_fragment:_x,skinbase_vertex:yx,skinning_pars_vertex:bx,skinning_vertex:Mx,skinnormal_vertex:Sx,specularmap_fragment:wx,specularmap_pars_fragment:Tx,tonemapping_fragment:Ax,tonemapping_pars_fragment:Ex,transmission_fragment:Cx,transmission_pars_fragment:Rx,uv_pars_fragment:Ix,uv_pars_vertex:Px,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Ux,background_frag:Nx,backgroundCube_vert:Fx,backgroundCube_frag:Ox,cube_vert:Bx,cube_frag:zx,depth_vert:kx,depth_frag:Vx,distanceRGBA_vert:Gx,distanceRGBA_frag:Hx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Yx,meshbasic_vert:Zx,meshbasic_frag:jx,meshlambert_vert:Kx,meshlambert_frag:$x,meshmatcap_vert:Jx,meshmatcap_frag:Qx,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:og,meshtoon_frag:ag,points_vert:cg,points_frag:lg,shadow_vert:ug,shadow_frag:hg,sprite_vert:fg,sprite_frag:dg},Ee={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},ii={basic:{uniforms:jt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:jt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Pe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:jt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:jt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:jt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Pe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:jt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:jt([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:jt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:jt([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:jt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:jt([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:jt([Ee.common,Ee.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:jt([Ee.lights,Ee.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ii.physical={uniforms:jt([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var xc={r:0,b:0,g:0},gs=new Zt,pg=new Ie;function mg(s,e,t,n,i,r,o){let a=new Pe(0),c=r===!0?0:1,l,u,h=null,p=0,f=null;function x(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b}function g(v){let b=!1,T=x(v);T===null?d(a,c):T&&T.isColor&&(d(T,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,b){let T=x(b);T&&(T.isCubeTexture||T.mapping===uo)?(u===void 0&&(u=new Ke(new Oi(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:xs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),gs.copy(b.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(gs)),u.material.toneMapped=at.getTransfer(T.colorSpace)!==dt,(h!==T||p!==T.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=T,p=T.version,f=s.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ke(new Mn(2,2),new st({name:"BackgroundMaterial",uniforms:xs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=at.getTransfer(T.colorSpace)!==dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=T,p=T.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,b){v.getRGB(xc,kl(s)),n.buffers.color.setClear(xc.r,xc.g,xc.b,b,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),c=b,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:g,addToRenderList:m,dispose:_}}function xg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(M,I,F,D,N){let V=!1,P=h(D,F,I);r!==P&&(r=P,l(r.object)),V=f(M,D,F,N),V&&x(M,D,F,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,b(M,I,F,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,I,F){let D=F.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let V=N[I.id];V===void 0&&(V={},N[I.id]=V);let P=V[D];return P===void 0&&(P=p(c()),V[D]=P),P}function p(M){let I=[],F=[],D=[];for(let N=0;N<t;N++)I[N]=0,F[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,I,F,D){let N=r.attributes,V=I.attributes,P=0,k=F.getAttributes();for(let B in k)if(k[B].location>=0){let Y=N[B],q=V[B];if(q===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),Y===void 0||Y.attribute!==q||q&&Y.data!==q.data)return!0;P++}return r.attributesNum!==P||r.index!==D}function x(M,I,F,D){let N={},V=I.attributes,P=0,k=F.getAttributes();for(let B in k)if(k[B].location>=0){let Y=V[B];Y===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));let q={};q.attribute=Y,Y&&Y.data&&(q.data=Y.data),N[B]=q,P++}r.attributes=N,r.attributesNum=P,r.index=D}function g(){let M=r.newAttributes;for(let I=0,F=M.length;I<F;I++)M[I]=0}function m(M){d(M,0)}function d(M,I){let F=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;F[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),N[M]!==I&&(s.vertexAttribDivisor(M,I),N[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let F=0,D=I.length;F<D;F++)I[F]!==M[F]&&(s.disableVertexAttribArray(F),I[F]=0)}function v(M,I,F,D,N,V,P){P===!0?s.vertexAttribIPointer(M,I,F,N,V):s.vertexAttribPointer(M,I,F,D,N,V)}function b(M,I,F,D){g();let N=D.attributes,V=F.getAttributes(),P=I.defaultAttributeValues;for(let k in V){let B=V[k];if(B.location>=0){let H=N[k];if(H===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),H!==void 0){let Y=H.normalized,q=H.itemSize,ie=e.get(H);if(ie===void 0)continue;let oe=ie.buffer,ne=ie.type,te=ie.bytesPerElement,Z=ne===s.INT||ne===s.UNSIGNED_INT||H.gpuType===Ua;if(H.isInterleavedBufferAttribute){let Q=H.data,le=Q.stride,_e=H.offset;if(Q.isInstancedInterleavedBuffer){for(let xe=0;xe<B.locationSize;xe++)d(B.location+xe,Q.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xe=0;xe<B.locationSize;xe++)m(B.location+xe);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let xe=0;xe<B.locationSize;xe++)v(B.location+xe,q/B.locationSize,ne,Y,le*te,(_e+q/B.locationSize*xe)*te,Z)}else{if(H.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)d(B.location+Q,H.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let Q=0;Q<B.locationSize;Q++)v(B.location+Q,q/B.locationSize,ne,Y,q*te,q/B.locationSize*Q*te,Z)}}else if(P!==void 0){let Y=P[k];if(Y!==void 0)switch(Y.length){case 2:s.vertexAttrib2fv(B.location,Y);break;case 3:s.vertexAttrib3fv(B.location,Y);break;case 4:s.vertexAttrib4fv(B.location,Y);break;default:s.vertexAttrib1fv(B.location,Y)}}}}_()}function T(){C();for(let M in n){let I=n[M];for(let F in I){let D=I[F];for(let N in D)u(D[N].object),delete D[N];delete I[F]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let F in I){let D=I[F];for(let N in D)u(D[N].object),delete D[N];delete I[F]}delete n[M.id]}function E(M){for(let I in n){let F=n[I];if(F[M.id]===void 0)continue;let D=F[M.id];for(let N in D)u(D[N].object),delete D[N];delete F[M.id]}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function gg(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let x=0;x<h;x++)f+=u[x];t.update(f,n,1)}function c(l,u,h,p){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],u[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*p[g];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==rn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Gn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==mn&&!C)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:T,maxSamples:w}}function _g(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fn,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let f=h.length!==0||p||n!==0||i;return i=p,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,f){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,d=s.get(h);if(!i||x===null||x.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,v=_*4,b=d.clippingState||null;c.value=b,b=u(x,p,v,f);for(let T=0;T!==v;++T)b[T]=t[T];d.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,f,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let d=f+g*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,b=f;v!==g;++v,b+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function yg(s){let e=new WeakMap;function t(o,a){return a===Pa?o.mapping=ds:a===La&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pa||a===La)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new er(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wi=4,Of=[.125,.215,.35,.446,.526,.582],_s=20,bg=256,go=new bi,Bf=new Pe,Xl=null,ql=0,Yl=0,Zl=!1,Mg=new z,vc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Mg}=r;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=Zl,e.scissorTest=!1,hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Hn,format:rn,colorSpace:Gt,depthBuffer:!1},i=zf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=Tg(r,e,t),this._ggxMaterial=wg(r,e,t)}return i}_compileMaterial(e){let t=new Ke(new ct,e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,n,i,r){let c=new wt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(Bf),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new Oi,new tn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,m=g.material,d=!1,_=e.background;_?_.isColor&&(m.color.copy(_),e.background=null,d=!0):(m.color.copy(Bf),d=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):b===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;hr(i,b*T,v>2?T:0,T,T),h.setRenderTarget(i),d&&h.render(g,c),h.render(e,c)}h.toneMapping=f,h.autoClear=p,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ds||e.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;hr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),p=.05+l*.95,f=h*p,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-Wi?n-x+Wi:0),d=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=x-t,hr(r,m,d,3*g,2*g),i.setRenderTarget(r),i.render(a,go),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,hr(e,m,d,3*g,2*g),i.setRenderTarget(e),i.render(a,go)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&nt("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[i];h.material=l;let p=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*_s-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):_s;m>_s&&ze(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let d=[],_=0;for(let E=0;E<_s;++E){let C=E/g,A=Math.exp(-C*C/2);d.push(A),E===0?_+=A:E<m&&(_+=2*A)}for(let E=0;E<d.length;E++)d[E]=d[E]/_;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=x,p.mipInt.value=v-n;let b=this._sizeLods[i],T=3*b*(i>v-Wi?i-v+Wi:0),w=4*(this._cubeSize-b);hr(t,T,w,3*b,2*b),c.setRenderTarget(t),c.render(h,go)}};function Sg(s){let e=[],t=[],n=[],i=s,r=s-Wi+1+Of.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Wi?c=Of[o-s+Wi-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,x=6,g=3,m=2,d=1,_=new Float32Array(g*x*f),v=new Float32Array(m*x*f),b=new Float32Array(d*x*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,C=w>2?0:-1,A=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(A,g*x*w),v.set(p,m*x*w);let M=[w,w,w,w,w,w];b.set(M,d*x*w)}let T=new ct;T.setAttribute("position",new We(_,g)),T.setAttribute("uv",new We(v,m)),T.setAttribute("faceIndex",new We(b,d)),n.push(new Ke(T,null)),i>Wi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function zf(s,e,t){let n=new Yt(s,e,t);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function wg(s,e,t){return new st({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:bg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:yc(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Tg(s,e,t){let n=new Float32Array(_s),i=new z(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yc(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function kf(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Vf(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function yc(){return`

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
	`}function Ag(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pa||c===La,u=c===ds||c===ps;if(l||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new vc(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new vc(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Eg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&js("WebGLRenderer: "+n+" extension not supported."),i}}}function Cg(s,e,t,n){let i={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete i[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let f in p)e.update(p[f],s.ARRAY_BUFFER)}function l(h){let p=[],f=h.index,x=h.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,b=_.length;v<b;v+=3){let T=_[v+0],w=_[v+1],E=_[v+2];p.push(T,w,w,E,E,T)}}else if(x!==void 0){let _=x.array;g=x.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let T=v+0,w=v+1,E=v+2;p.push(T,w,w,E,E,T)}}else return;let m=new(Bl(p)?Vr:kr)(p,1);m.version=g;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let p=r.get(h);if(p){let f=h.index;f!==null&&p.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Rg(s,e,t){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){s.drawElements(n,f,r,p*o),t.update(f,n,1)}function l(p,f,x){x!==0&&(s.drawElementsInstanced(n,f,r,p*o,x),t.update(f,n,x))}function u(p,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,x);let m=0;for(let d=0;d<x;d++)m+=f[d];t.update(m,n,1)}function h(p,f,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,f[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,g,0,x);let d=0;for(let _=0;_<x;_++)d+=f[_]*g[_];t.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ig(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Pg(s,e,t){let n=new WeakMap,i=new qe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let A=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let b=a.attributes.position.count*v,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*T*4*h),E=new zr(w,b,T,h);E.type=mn,E.needsUpdate=!0;let C=v*4;for(let M=0;M<h;M++){let I=m[M],F=d[M],D=_[M],N=b*T*4*M;for(let V=0;V<I.count;V++){let P=V*C;f===!0&&(i.fromBufferAttribute(I,V),w[N+P+0]=i.x,w[N+P+1]=i.y,w[N+P+2]=i.z,w[N+P+3]=0),x===!0&&(i.fromBufferAttribute(F,V),w[N+P+4]=i.x,w[N+P+5]=i.y,w[N+P+6]=i.z,w[N+P+7]=0),g===!0&&(i.fromBufferAttribute(D,V),w[N+P+8]=i.x,w[N+P+9]=i.y,w[N+P+10]=i.z,w[N+P+11]=D.itemSize===4?i.w:1)}}p={count:h,texture:E,size:new Ve(b,T)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Lg(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var od=new Ct,Gf=new Kr(1,1),ad=new zr,cd=new $s,ld=new Wr,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function dr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Hf[i];if(r===void 0&&(r=new Float32Array(i),Hf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ot(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function bc(s,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Dg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ug(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2fv(this.addr,e),Bt(t,e)}}function Ng(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;s.uniform3fv(this.addr,e),Bt(t,e)}}function Fg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4fv(this.addr,e),Bt(t,e)}}function Og(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Yf.set(n),s.uniformMatrix2fv(this.addr,!1,Yf),Bt(t,n)}}function Bg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;qf.set(n),s.uniformMatrix3fv(this.addr,!1,qf),Bt(t,n)}}function zg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Xf.set(n),s.uniformMatrix4fv(this.addr,!1,Xf),Bt(t,n)}}function kg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Vg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2iv(this.addr,e),Bt(t,e)}}function Gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3iv(this.addr,e),Bt(t,e)}}function Hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4iv(this.addr,e),Bt(t,e)}}function Wg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Xg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2uiv(this.addr,e),Bt(t,e)}}function qg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3uiv(this.addr,e),Bt(t,e)}}function Yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4uiv(this.addr,e),Bt(t,e)}}function Zg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Gf.compareFunction=Fl,r=Gf):r=od,t.setTexture2D(e||r,i)}function jg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||cd,i)}function Kg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ld,i)}function $g(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ad,i)}function Jg(s){switch(s){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Hg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return $g}}function Qg(s,e){s.uniform1fv(this.addr,e)}function ev(s,e){let t=dr(e,this.size,2);s.uniform2fv(this.addr,t)}function tv(s,e){let t=dr(e,this.size,3);s.uniform3fv(this.addr,t)}function nv(s,e){let t=dr(e,this.size,4);s.uniform4fv(this.addr,t)}function iv(s,e){let t=dr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function sv(s,e){let t=dr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function rv(s,e){let t=dr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ov(s,e){s.uniform1iv(this.addr,e)}function av(s,e){s.uniform2iv(this.addr,e)}function cv(s,e){s.uniform3iv(this.addr,e)}function lv(s,e){s.uniform4iv(this.addr,e)}function uv(s,e){s.uniform1uiv(this.addr,e)}function hv(s,e){s.uniform2uiv(this.addr,e)}function fv(s,e){s.uniform3uiv(this.addr,e)}function dv(s,e){s.uniform4uiv(this.addr,e)}function pv(s,e,t){let n=this.cache,i=e.length,r=bc(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||od,r[o])}function mv(s,e,t){let n=this.cache,i=e.length,r=bc(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||cd,r[o])}function xv(s,e,t){let n=this.cache,i=e.length,r=bc(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ld,r[o])}function gv(s,e,t){let n=this.cache,i=e.length,r=bc(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ad,r[o])}function vv(s){switch(s){case 5126:return Qg;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return uv;case 36294:return hv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return gv}}var Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jg(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vv(t.type)}},Jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Zf(s,e){s.seq.push(e),s.map[e.id]=e}function _v(s,e,t){let n=s.name,i=n.length;for(jl.lastIndex=0;;){let r=jl.exec(n),o=jl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Zf(t,l===void 0?new Kl(a,s,e):new $l(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Jl(a),Zf(t,h)),t=h}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);_v(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function jf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var yv=37297,bv=0;function Mv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Kf=new Je;function Sv(s){at._getMatrix(Kf,at.workingColorSpace,s);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case Fr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $f(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Mv(s.getShaderSource(e),a)}else return r}function wv(s,e){let t=Sv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tv(s,e){let t;switch(e){case df:t="Linear";break;case pf:t="Reinhard";break;case mf:t="Cineon";break;case xf:t="ACESFilmic";break;case vf:t="AgX";break;case _f:t="Neutral";break;case gf:t="Custom";break;default:ze("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new z;function Av(){at.getLuminanceCoefficients(gc);let s=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function Cv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function vo(s){return s!==""}function Jf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(s){return s.replace(Iv,Lv)}var Pv=new Map;function Lv(s,e){let t=tt[e];if(t===void 0){let n=Pv.get(e);if(n!==void 0)t=tt[n],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ql(t)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(s){return s.replace(Dv,Uv)}function Uv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function td(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Nv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function Fv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ds:case ps:e="ENVMAP_TYPE_CUBE";break;case uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ov(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ps&&(e="ENVMAP_MODE_REFRACTION"),e}function Bv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ia:e="ENVMAP_BLENDING_MULTIPLY";break;case hf:e="ENVMAP_BLENDING_MIX";break;case ff:e="ENVMAP_BLENDING_ADD";break}return e}function zv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Nv(t),l=Fv(t),u=Ov(t),h=Bv(t),p=zv(t),f=Ev(t),x=Cv(r),g=i.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(vo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(vo).join(`
`),d.length>0&&(d+=`
`)):(m=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),d=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?tt.tonemapping_pars_fragment:"",t.toneMapping!==Si?Tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,wv("linearToOutputTexel",t.outputColorSpace),Av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),o=Ql(o),o=Jf(o,t),o=Qf(o,t),a=Ql(a),a=Jf(a,t),a=Qf(a,t),o=ed(o),a=ed(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=_+m+o,b=_+d+a,T=jf(i,i.VERTEX_SHADER,v),w=jf(i,i.FRAGMENT_SHADER,b);i.attachShader(g,T),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(I){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(T)||"",N=i.getShaderInfoLog(w)||"",V=F.trim(),P=D.trim(),k=N.trim(),B=!0,H=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,T,w);else{let Y=$f(i,T,"vertex"),q=$f(i,w,"fragment");nt("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+Y+`
`+q)}else V!==""?ze("WebGLProgram: Program Info Log:",V):(P===""||k==="")&&(H=!1);H&&(I.diagnostics={runnable:B,programLog:V,vertexShader:{log:P,prefix:m},fragmentShader:{log:k,prefix:d}})}i.deleteShader(T),i.deleteShader(w),C=new fr(i,g),A=Rv(i,g)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,yv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}var Vv=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=Vv++,this.code=e,this.usedTimes=0}};function Gv(s,e,t,n,i,r,o){let a=new Js,c=new eu,l=new Set,u=[],h=i.logarithmicDepthBuffer,p=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,M,I,F,D){let N=F.fog,V=D.geometry,P=A.isMeshStandardMaterial?F.environment:null,k=(A.isMeshStandardMaterial?t:e).get(A.envMap||P),B=k&&k.mapping===uo?k.image.height:null,H=x[A.type];A.precision!==null&&(f=i.getMaxPrecision(A.precision),f!==A.precision&&ze("WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,q=Y!==void 0?Y.length:0,ie=0;V.morphAttributes.position!==void 0&&(ie=1),V.morphAttributes.normal!==void 0&&(ie=2),V.morphAttributes.color!==void 0&&(ie=3);let oe,ne,te,Z;if(H){let pt=ii[H];oe=pt.vertexShader,ne=pt.fragmentShader}else oe=A.vertexShader,ne=A.fragmentShader,c.update(A),te=c.getVertexShaderID(A),Z=c.getFragmentShaderID(A);let Q=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),_e=D.isInstancedMesh===!0,xe=D.isBatchedMesh===!0,Le=!!A.map,je=!!A.matcap,Be=!!k,ae=!!A.aoMap,L=!!A.lightMap,ye=!!A.bumpMap,be=!!A.normalMap,me=!!A.displacementMap,de=!!A.emissiveMap,G=!!A.metalnessMap,W=!!A.roughnessMap,U=A.anisotropy>0,S=A.clearcoat>0,y=A.dispersion>0,O=A.iridescence>0,j=A.sheen>0,$=A.transmission>0,ee=U&&!!A.anisotropyMap,fe=S&&!!A.clearcoatMap,ce=S&&!!A.clearcoatNormalMap,Ce=S&&!!A.clearcoatRoughnessMap,Ae=O&&!!A.iridescenceMap,he=O&&!!A.iridescenceThicknessMap,ge=j&&!!A.sheenColorMap,Ne=j&&!!A.sheenRoughnessMap,ke=!!A.specularMap,ue=!!A.specularColorMap,De=!!A.specularIntensityMap,X=$&&!!A.transmissionMap,we=$&&!!A.thicknessMap,Me=!!A.gradientMap,Te=!!A.alphaMap,ve=A.alphaTest>0,pe=!!A.alphaHash,Fe=!!A.extensions,Ze=Si;A.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ze=s.toneMapping);let bt={shaderID:H,shaderType:A.type,shaderName:A.name,vertexShader:oe,fragmentShader:ne,defines:A.defines,customVertexShaderID:te,customFragmentShaderID:Z,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:xe,batchingColor:xe&&D._colorsTexture!==null,instancing:_e,instancingColor:_e&&D.instanceColor!==null,instancingMorph:_e&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Gt,alphaToCoverage:!!A.alphaToCoverage,map:Le,matcap:je,envMap:Be,envMapMode:Be&&k.mapping,envMapCubeUVHeight:B,aoMap:ae,lightMap:L,bumpMap:ye,normalMap:be,displacementMap:p&&me,emissiveMap:de,normalMapObjectSpace:be&&A.normalMapType===wf,normalMapTangentSpace:be&&A.normalMapType===mc,metalnessMap:G,roughnessMap:W,anisotropy:U,anisotropyMap:ee,clearcoat:S,clearcoatMap:fe,clearcoatNormalMap:ce,clearcoatRoughnessMap:Ce,dispersion:y,iridescence:O,iridescenceMap:Ae,iridescenceThicknessMap:he,sheen:j,sheenColorMap:ge,sheenRoughnessMap:Ne,specularMap:ke,specularColorMap:ue,specularIntensityMap:De,transmission:$,transmissionMap:X,thicknessMap:we,gradientMap:Me,opaque:A.transparent===!1&&A.blending===ts&&A.alphaToCoverage===!1,alphaMap:Te,alphaTest:ve,alphaHash:pe,combine:A.combine,mapUv:Le&&g(A.map.channel),aoMapUv:ae&&g(A.aoMap.channel),lightMapUv:L&&g(A.lightMap.channel),bumpMapUv:ye&&g(A.bumpMap.channel),normalMapUv:be&&g(A.normalMap.channel),displacementMapUv:me&&g(A.displacementMap.channel),emissiveMapUv:de&&g(A.emissiveMap.channel),metalnessMapUv:G&&g(A.metalnessMap.channel),roughnessMapUv:W&&g(A.roughnessMap.channel),anisotropyMapUv:ee&&g(A.anisotropyMap.channel),clearcoatMapUv:fe&&g(A.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&g(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&g(A.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(A.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&g(A.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&g(A.sheenRoughnessMap.channel),specularMapUv:ke&&g(A.specularMap.channel),specularColorMapUv:ue&&g(A.specularColorMap.channel),specularIntensityMapUv:De&&g(A.specularIntensityMap.channel),transmissionMapUv:X&&g(A.transmissionMap.channel),thicknessMapUv:we&&g(A.thicknessMap.channel),alphaMapUv:Te&&g(A.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(be||U),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Le||Te),fog:!!N,useFog:A.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Le&&A.map.isVideoTexture===!0&&at.getTransfer(A.map.colorSpace)===dt,decodeVideoTextureEmissive:de&&A.emissiveMap.isVideoTexture===!0&&at.getTransfer(A.emissiveMap.colorSpace)===dt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Tt,flipSided:A.side===nn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Fe&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&A.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function d(A){let M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(let I in A.defines)M.push(I),M.push(A.defines[I]);return A.isRawShaderMaterial===!1&&(_(M,A),v(M,A),M.push(s.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function _(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function v(A,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),A.push(a.mask)}function b(A){let M=x[A.type],I;if(M){let F=ii[M];I=ur.clone(F.uniforms)}else I=A.uniforms;return I}function T(A,M){let I;for(let F=0,D=u.length;F<D;F++){let N=u[F];if(N.cacheKey===M){I=N,++I.usedTimes;break}}return I===void 0&&(I=new kv(s,M,A,r),u.push(I)),I}function w(A){if(--A.usedTimes===0){let M=u.indexOf(A);u[M]=u[u.length-1],u.pop(),A.destroy()}}function E(A){c.remove(A)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:C}}function Hv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Wv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function nd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function id(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,p,f,x,g,m){let d=s[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},s[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=x,d.renderOrder=h.renderOrder,d.z=g,d.group=m),e++,d}function a(h,p,f,x,g,m){let d=o(h,p,f,x,g,m);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):t.push(d)}function c(h,p,f,x,g,m){let d=o(h,p,f,x,g,m);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):t.unshift(d)}function l(h,p){t.length>1&&t.sort(h||Wv),n.length>1&&n.sort(p||nd),i.length>1&&i.sort(p||nd)}function u(){for(let h=e,p=s.length;h<p;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Xv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new id,s.set(n,[o])):i>=r.length?(o=new id,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function qv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Pe};break;case"SpotLight":t={position:new z,direction:new z,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function Yv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Zv=0;function jv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Kv(s){let e=new qv,t=Yv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let i=new z,r=new Ie,o=new Ie;function a(l){let u=0,h=0,p=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,x=0,g=0,m=0,d=0,_=0,v=0,b=0,T=0,w=0,E=0;l.sort(jv);for(let A=0,M=l.length;A<M;A++){let I=l[A],F=I.color,D=I.intensity,N=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=F.r*D,h+=F.g*D,p+=F.b*D;else if(I.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(I.sh.coefficients[P],D);E++}else if(I.isDirectionalLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,B=t.get(I);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=P,f++}else if(I.isSpotLight){let P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(F).multiplyScalar(D),P.distance=N,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,n.spot[g]=P;let k=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,k.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[g]=k.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=V,b++}g++}else if(I.isRectAreaLight){let P=e.get(I);P.color.copy(F).multiplyScalar(D),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=P,m++}else if(I.isPointLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let k=I.shadow,B=t.get(I);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=I.shadow.matrix,v++}n.point[x]=P,x++}else if(I.isHemisphereLight){let P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(D),P.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[d]=P,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==f||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==b||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=f,C.pointLength=x,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=b,C.numSpotMaps=T,C.numLightProbes=E,n.version=Zv++)}function c(l,u){let h=0,p=0,f=0,x=0,g=0,m=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let v=l[d];if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(v.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function sd(s){let e=new Kv(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $v(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new sd(s),e.set(i,[a])):r>=o.length?(a=new sd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function e_(s,e,t){let n=new jn,i=new Ve,r=new Ve,o=new qe,a=new fa({depthPacking:Sf}),c=new da,l={},u=t.maxTextureSize,h={[zn]:nn,[nn]:zn,[Tt]:Tt},p=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Jv,fragmentShader:Qv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new ct;x.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ke(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let d=this.type;this.render=function(w,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let A=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(An),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=d!==ni&&this.type===ni,N=d===ni&&this.type!==ni;for(let V=0,P=w.length;V<P;V++){let k=w[V],B=k.shadow;if(B===void 0){ze("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let H=B.getFrameExtents();if(i.multiply(H),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/H.x),i.x=r.x*H.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/H.y),i.y=r.y*H.y,B.mapSize.y=r.y)),B.map===null||D===!0||N===!0){let q=this.type!==ni?{minFilter:Nt,magFilter:Nt}:{};B.map!==null&&B.map.dispose(),B.map=new Yt(i.x,i.y,q),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();let Y=B.getViewportCount();for(let q=0;q<Y;q++){let ie=B.getViewport(q);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),F.viewport(o),B.updateMatrices(k,q),n=B.getFrustum(),b(E,C,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===ni&&_(B,C),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(A,M,I)};function _(w,E){let C=e.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yt(i.x,i.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,C,p,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,C,f,g,null)}function v(w,E,C,A){let M=null,I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=M.uuid,D=E.uuid,N=l[F];N===void 0&&(N={},l[F]=N);let V=N[D];V===void 0&&(V=M.clone(),N[D]=V,E.addEventListener("dispose",T)),M=V}if(M.visible=E.visible,M.wireframe=E.wireframe,A===ni?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=C}return M}function b(w,E,C,A,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let D=e.update(w),N=w.material;if(Array.isArray(N)){let V=D.groups;for(let P=0,k=V.length;P<k;P++){let B=V[P],H=N[B.materialIndex];if(H&&H.visible){let Y=v(w,H,A,M);w.onBeforeShadow(s,w,E,C,D,Y,B),s.renderBufferDirect(C,null,D,Y,w,B),w.onAfterShadow(s,w,E,C,D,Y,B)}}}else if(N.visible){let V=v(w,N,A,M);w.onBeforeShadow(s,w,E,C,D,V,null),s.renderBufferDirect(C,null,D,V,w,null),w.onAfterShadow(s,w,E,C,D,V,null)}}let F=w.children;for(let D=0,N=F.length;D<N;D++)b(F[D],E,C,A,M)}function T(w){w.target.removeEventListener("dispose",T);for(let C in l){let A=l[C],M=w.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}var t_={[Sa]:wa,[Ta]:Ca,[Aa]:Ra,[ns]:Ea,[wa]:Sa,[Ca]:Ta,[Ra]:Aa,[Ea]:ns};function n_(s,e){function t(){let X=!1,we=new qe,Me=null,Te=new qe(0,0,0,0);return{setMask:function(ve){Me!==ve&&!X&&(s.colorMask(ve,ve,ve,ve),Me=ve)},setLocked:function(ve){X=ve},setClear:function(ve,pe,Fe,Ze,bt){bt===!0&&(ve*=Ze,pe*=Ze,Fe*=Ze),we.set(ve,pe,Fe,Ze),Te.equals(we)===!1&&(s.clearColor(ve,pe,Fe,Ze),Te.copy(we))},reset:function(){X=!1,Me=null,Te.set(-1,0,0,0)}}}function n(){let X=!1,we=!1,Me=null,Te=null,ve=null;return{setReversed:function(pe){if(we!==pe){let Fe=e.get("EXT_clip_control");pe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),we=pe;let Ze=ve;ve=null,this.setClear(Ze)}},getReversed:function(){return we},setTest:function(pe){pe?Q(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(pe){Me!==pe&&!X&&(s.depthMask(pe),Me=pe)},setFunc:function(pe){if(we&&(pe=t_[pe]),Te!==pe){switch(pe){case Sa:s.depthFunc(s.NEVER);break;case wa:s.depthFunc(s.ALWAYS);break;case Ta:s.depthFunc(s.LESS);break;case ns:s.depthFunc(s.LEQUAL);break;case Aa:s.depthFunc(s.EQUAL);break;case Ea:s.depthFunc(s.GEQUAL);break;case Ca:s.depthFunc(s.GREATER);break;case Ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=pe}},setLocked:function(pe){X=pe},setClear:function(pe){ve!==pe&&(we&&(pe=1-pe),s.clearDepth(pe),ve=pe)},reset:function(){X=!1,Me=null,Te=null,ve=null,we=!1}}}function i(){let X=!1,we=null,Me=null,Te=null,ve=null,pe=null,Fe=null,Ze=null,bt=null;return{setTest:function(pt){X||(pt?Q(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(pt){we!==pt&&!X&&(s.stencilMask(pt),we=pt)},setFunc:function(pt,qn,Dn){(Me!==pt||Te!==qn||ve!==Dn)&&(s.stencilFunc(pt,qn,Dn),Me=pt,Te=qn,ve=Dn)},setOp:function(pt,qn,Dn){(pe!==pt||Fe!==qn||Ze!==Dn)&&(s.stencilOp(pt,qn,Dn),pe=pt,Fe=qn,Ze=Dn)},setLocked:function(pt){X=pt},setClear:function(pt){bt!==pt&&(s.clearStencil(pt),bt=pt)},reset:function(){X=!1,we=null,Me=null,Te=null,ve=null,pe=null,Fe=null,Ze=null,bt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,f=[],x=null,g=!1,m=null,d=null,_=null,v=null,b=null,T=null,w=null,E=new Pe(0,0,0),C=0,A=!1,M=null,I=null,F=null,D=null,N=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),P=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),P=k>=2);let H=null,Y={},q=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),oe=new qe().fromArray(q),ne=new qe().fromArray(ie);function te(X,we,Me,Te){let ve=new Uint8Array(4),pe=s.createTexture();s.bindTexture(X,pe),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<Me;Fe++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(we,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,ve):s.texImage2D(we+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ve);return pe}let Z={};Z[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(ns),ye(!1),be(wl),Q(s.CULL_FACE),ae(An);function Q(X){u[X]!==!0&&(s.enable(X),u[X]=!0)}function le(X){u[X]!==!1&&(s.disable(X),u[X]=!1)}function _e(X,we){return h[X]!==we?(s.bindFramebuffer(X,we),h[X]=we,X===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=we),X===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=we),!0):!1}function xe(X,we){let Me=f,Te=!1;if(X){Me=p.get(we),Me===void 0&&(Me=[],p.set(we,Me));let ve=X.textures;if(Me.length!==ve.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Fe=ve.length;pe<Fe;pe++)Me[pe]=s.COLOR_ATTACHMENT0+pe;Me.length=ve.length,Te=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,Te=!0);Te&&s.drawBuffers(Me)}function Le(X){return x!==X?(s.useProgram(X),x=X,!0):!1}let je={[Fi]:s.FUNC_ADD,[jh]:s.FUNC_SUBTRACT,[Kh]:s.FUNC_REVERSE_SUBTRACT};je[$h]=s.MIN,je[Ma]=s.MAX;let Be={[Jh]:s.ZERO,[lo]:s.ONE,[Qh]:s.SRC_COLOR,[sa]:s.SRC_ALPHA,[of]:s.SRC_ALPHA_SATURATE,[sf]:s.DST_COLOR,[tf]:s.DST_ALPHA,[ef]:s.ONE_MINUS_SRC_COLOR,[ra]:s.ONE_MINUS_SRC_ALPHA,[rf]:s.ONE_MINUS_DST_COLOR,[nf]:s.ONE_MINUS_DST_ALPHA,[af]:s.CONSTANT_COLOR,[cf]:s.ONE_MINUS_CONSTANT_COLOR,[lf]:s.CONSTANT_ALPHA,[uf]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(X,we,Me,Te,ve,pe,Fe,Ze,bt,pt){if(X===An){g===!0&&(le(s.BLEND),g=!1);return}if(g===!1&&(Q(s.BLEND),g=!0),X!==ba){if(X!==m||pt!==A){if((d!==Fi||b!==Fi)&&(s.blendEquation(s.FUNC_ADD),d=Fi,b=Fi),pt)switch(X){case ts:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fs:s.blendFunc(s.ONE,s.ONE);break;case Al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case El:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:nt("WebGLState: Invalid blending: ",X);break}else switch(X){case ts:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Al:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",X);break}_=null,v=null,T=null,w=null,E.set(0,0,0),C=0,m=X,A=pt}return}ve=ve||we,pe=pe||Me,Fe=Fe||Te,(we!==d||ve!==b)&&(s.blendEquationSeparate(je[we],je[ve]),d=we,b=ve),(Me!==_||Te!==v||pe!==T||Fe!==w)&&(s.blendFuncSeparate(Be[Me],Be[Te],Be[pe],Be[Fe]),_=Me,v=Te,T=pe,w=Fe),(Ze.equals(E)===!1||bt!==C)&&(s.blendColor(Ze.r,Ze.g,Ze.b,bt),E.copy(Ze),C=bt),m=X,A=!1}function L(X,we){X.side===Tt?le(s.CULL_FACE):Q(s.CULL_FACE);let Me=X.side===nn;we&&(Me=!Me),ye(Me),X.blending===ts&&X.transparent===!1?ae(An):ae(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Te=X.stencilWrite;a.setTest(Te),Te&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),de(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(X){M!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),M=X)}function be(X){X!==qh?(Q(s.CULL_FACE),X!==I&&(X===wl?s.cullFace(s.BACK):X===Yh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),I=X}function me(X){X!==F&&(P&&s.lineWidth(X),F=X)}function de(X,we,Me){X?(Q(s.POLYGON_OFFSET_FILL),(D!==we||N!==Me)&&(s.polygonOffset(we,Me),D=we,N=Me)):le(s.POLYGON_OFFSET_FILL)}function G(X){X?Q(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function W(X){X===void 0&&(X=s.TEXTURE0+V-1),H!==X&&(s.activeTexture(X),H=X)}function U(X,we,Me){Me===void 0&&(H===null?Me=s.TEXTURE0+V-1:Me=H);let Te=Y[Me];Te===void 0&&(Te={type:void 0,texture:void 0},Y[Me]=Te),(Te.type!==X||Te.texture!==we)&&(H!==Me&&(s.activeTexture(Me),H=Me),s.bindTexture(X,we||Z[X]),Te.type=X,Te.texture=we)}function S(){let X=Y[H];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(X){X("WebGLState:",X)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(X){X("WebGLState:",X)}}function j(){try{s.texSubImage2D(...arguments)}catch(X){X("WebGLState:",X)}}function $(){try{s.texSubImage3D(...arguments)}catch(X){X("WebGLState:",X)}}function ee(){try{s.compressedTexSubImage2D(...arguments)}catch(X){X("WebGLState:",X)}}function fe(){try{s.compressedTexSubImage3D(...arguments)}catch(X){X("WebGLState:",X)}}function ce(){try{s.texStorage2D(...arguments)}catch(X){X("WebGLState:",X)}}function Ce(){try{s.texStorage3D(...arguments)}catch(X){X("WebGLState:",X)}}function Ae(){try{s.texImage2D(...arguments)}catch(X){X("WebGLState:",X)}}function he(){try{s.texImage3D(...arguments)}catch(X){X("WebGLState:",X)}}function ge(X){oe.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),oe.copy(X))}function Ne(X){ne.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),ne.copy(X))}function ke(X,we){let Me=l.get(we);Me===void 0&&(Me=new WeakMap,l.set(we,Me));let Te=Me.get(X);Te===void 0&&(Te=s.getUniformBlockIndex(we,X.name),Me.set(X,Te))}function ue(X,we){let Te=l.get(we).get(X);c.get(we)!==Te&&(s.uniformBlockBinding(we,Te,X.__bindingPointIndex),c.set(we,Te))}function De(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},H=null,Y={},h={},p=new WeakMap,f=[],x=null,g=!1,m=null,d=null,_=null,v=null,b=null,T=null,w=null,E=new Pe(0,0,0),C=0,A=!1,M=null,I=null,F=null,D=null,N=null,oe.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:le,bindFramebuffer:_e,drawBuffers:xe,useProgram:Le,setBlending:ae,setMaterial:L,setFlipSided:ye,setCullFace:be,setLineWidth:me,setPolygonOffset:de,setScissorTest:G,activeTexture:W,bindTexture:U,unbindTexture:S,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Ae,texImage3D:he,updateUBOMapping:ke,uniformBlockBinding:ue,texStorage2D:ce,texStorage3D:Ce,texSubImage2D:j,texSubImage3D:$,compressedTexSubImage2D:ee,compressedTexSubImage3D:fe,scissor:ge,viewport:Ne,reset:De}}function i_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,u=new WeakMap,h,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(S,y){return f?new OffscreenCanvas(S,y):Ys("canvas")}function g(S,y,O){let j=1,$=U(S);if(($.width>O||$.height>O)&&(j=O/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ee=Math.floor(j*$.width),fe=Math.floor(j*$.height);h===void 0&&(h=x(ee,fe));let ce=y?x(ee,fe):h;return ce.width=ee,ce.height=fe,ce.getContext("2d").drawImage(S,0,0,ee,fe),ze("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ee+"x"+fe+")."),ce}else return"data"in S&&ze("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),S;return S}function m(S){return S.generateMipmaps}function d(S){s.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?s.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(S,y,O,j,$=!1){if(S!==null){if(s[S]!==void 0)return s[S];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ee=y;if(y===s.RED&&(O===s.FLOAT&&(ee=s.R32F),O===s.HALF_FLOAT&&(ee=s.R16F),O===s.UNSIGNED_BYTE&&(ee=s.R8)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(ee=s.R8UI),O===s.UNSIGNED_SHORT&&(ee=s.R16UI),O===s.UNSIGNED_INT&&(ee=s.R32UI),O===s.BYTE&&(ee=s.R8I),O===s.SHORT&&(ee=s.R16I),O===s.INT&&(ee=s.R32I)),y===s.RG&&(O===s.FLOAT&&(ee=s.RG32F),O===s.HALF_FLOAT&&(ee=s.RG16F),O===s.UNSIGNED_BYTE&&(ee=s.RG8)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(ee=s.RG8UI),O===s.UNSIGNED_SHORT&&(ee=s.RG16UI),O===s.UNSIGNED_INT&&(ee=s.RG32UI),O===s.BYTE&&(ee=s.RG8I),O===s.SHORT&&(ee=s.RG16I),O===s.INT&&(ee=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),O===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),O===s.UNSIGNED_INT&&(ee=s.RGB32UI),O===s.BYTE&&(ee=s.RGB8I),O===s.SHORT&&(ee=s.RGB16I),O===s.INT&&(ee=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),O===s.UNSIGNED_INT&&(ee=s.RGBA32UI),O===s.BYTE&&(ee=s.RGBA8I),O===s.SHORT&&(ee=s.RGBA16I),O===s.INT&&(ee=s.RGBA32I)),y===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),y===s.RGBA){let fe=$?Fr:at.getTransfer(j);O===s.FLOAT&&(ee=s.RGBA32F),O===s.HALF_FLOAT&&(ee=s.RGBA16F),O===s.UNSIGNED_BYTE&&(ee=fe===dt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(S,y){let O;return S?y===null||y===Hi||y===or?O=s.DEPTH24_STENCIL8:y===mn?O=s.DEPTH32F_STENCIL8:y===rr&&(O=s.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Hi||y===or?O=s.DEPTH_COMPONENT24:y===mn?O=s.DEPTH_COMPONENT32F:y===rr&&(O=s.DEPTH_COMPONENT16),O}function T(S,y){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Nt&&S.minFilter!==Mt?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function w(S){let y=S.target;y.removeEventListener("dispose",w),C(y),y.isVideoTexture&&u.delete(y)}function E(S){let y=S.target;y.removeEventListener("dispose",E),M(y)}function C(S){let y=n.get(S);if(y.__webglInit===void 0)return;let O=S.source,j=p.get(O);if(j){let $=j[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&A(S),Object.keys(j).length===0&&p.delete(O)}n.remove(S)}function A(S){let y=n.get(S);s.deleteTexture(y.__webglTexture);let O=S.source,j=p.get(O);delete j[y.__cacheKey],o.memory.textures--}function M(S){let y=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let $=0;$<y.__webglFramebuffer[j].length;$++)s.deleteFramebuffer(y.__webglFramebuffer[j][$]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=S.textures;for(let j=0,$=O.length;j<$;j++){let ee=n.get(O[j]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(O[j])}n.remove(S)}let I=0;function F(){I=0}function D(){let S=I;return S>=i.maxTextures&&ze("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+i.maxTextures),I+=1,S}function N(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function V(S,y){let O=n.get(S);if(S.isVideoTexture&&G(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&O.__version!==S.version){let j=S.image;if(j===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,S,y);return}}else S.isExternalTexture&&(O.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function P(S,y){let O=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){Z(O,S,y);return}else S.isExternalTexture&&(O.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function k(S,y){let O=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){Z(O,S,y);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function B(S,y){let O=n.get(S);if(S.version>0&&O.__version!==S.version){Q(O,S,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}let H={[Zn]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[Xs]:s.MIRRORED_REPEAT},Y={[Nt]:s.NEAREST,[Da]:s.NEAREST_MIPMAP_NEAREST,[ms]:s.NEAREST_MIPMAP_LINEAR,[Mt]:s.LINEAR,[sr]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},q={[Tf]:s.NEVER,[Pf]:s.ALWAYS,[Af]:s.LESS,[Fl]:s.LEQUAL,[Ef]:s.EQUAL,[If]:s.GEQUAL,[Cf]:s.GREATER,[Rf]:s.NOTEQUAL};function ie(S,y){if(y.type===mn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Mt||y.magFilter===sr||y.magFilter===ms||y.magFilter===sn||y.minFilter===Mt||y.minFilter===sr||y.minFilter===ms||y.minFilter===sn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(S,s.TEXTURE_WRAP_S,H[y.wrapS]),s.texParameteri(S,s.TEXTURE_WRAP_T,H[y.wrapT]),(S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY)&&s.texParameteri(S,s.TEXTURE_WRAP_R,H[y.wrapR]),s.texParameteri(S,s.TEXTURE_MAG_FILTER,Y[y.magFilter]),s.texParameteri(S,s.TEXTURE_MIN_FILTER,Y[y.minFilter]),y.compareFunction&&(s.texParameteri(S,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(S,s.TEXTURE_COMPARE_FUNC,q[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Nt||y.minFilter!==ms&&y.minFilter!==sn||y.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(S,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function oe(S,y){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",w));let j=y.source,$=p.get(j);$===void 0&&($={},p.set(j,$));let ee=N(y);if(ee!==S.__cacheKey){$[ee]===void 0&&($[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[ee].usedTimes++;let fe=$[S.__cacheKey];fe!==void 0&&($[S.__cacheKey].usedTimes--,fe.usedTimes===0&&A(y)),S.__cacheKey=ee,S.__webglTexture=$[ee].texture}return O}function ne(S,y,O){return Math.floor(Math.floor(S/O)/y)}function te(S,y,O,j){let ee=S.updateRanges;if(ee.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,O,j,y.data);else{ee.sort((he,ge)=>he.start-ge.start);let fe=0;for(let he=1;he<ee.length;he++){let ge=ee[fe],Ne=ee[he],ke=ge.start+ge.count,ue=ne(Ne.start,y.width,4),De=ne(ge.start,y.width,4);Ne.start<=ke+1&&ue===De&&ne(Ne.start+Ne.count-1,y.width,4)===ue?ge.count=Math.max(ge.count,Ne.start+Ne.count-ge.start):(++fe,ee[fe]=Ne)}ee.length=fe+1;let ce=s.getParameter(s.UNPACK_ROW_LENGTH),Ce=s.getParameter(s.UNPACK_SKIP_PIXELS),Ae=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let he=0,ge=ee.length;he<ge;he++){let Ne=ee[he],ke=Math.floor(Ne.start/4),ue=Math.ceil(Ne.count/4),De=ke%y.width,X=Math.floor(ke/y.width),we=ue,Me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,De),s.pixelStorei(s.UNPACK_SKIP_ROWS,X),t.texSubImage2D(s.TEXTURE_2D,0,De,X,we,Me,O,j,y.data)}S.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ce),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function Z(S,y,O){let j=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=s.TEXTURE_3D);let $=oe(S,y),ee=y.source;t.bindTexture(j,S.__webglTexture,s.TEXTURE0+O);let fe=n.get(ee);if(ee.version!==fe.__version||$===!0){t.activeTexture(s.TEXTURE0+O);let ce=at.getPrimaries(at.workingColorSpace),Ce=y.colorSpace===wi?null:at.getPrimaries(y.colorSpace),Ae=y.colorSpace===wi||ce===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let he=g(y.image,!1,i.maxTextureSize);he=W(y,he);let ge=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type),ke=v(y.internalFormat,ge,Ne,y.colorSpace,y.isVideoTexture);ie(j,y);let ue,De=y.mipmaps,X=y.isVideoTexture!==!0,we=fe.__version===void 0||$===!0,Me=ee.dataReady,Te=T(y,he);if(y.isDepthTexture)ke=b(y.format===ar,y.type),we&&(X?t.texStorage2D(s.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,ke,he.width,he.height,0,ge,Ne,null));else if(y.isDataTexture)if(De.length>0){X&&we&&t.texStorage2D(s.TEXTURE_2D,Te,ke,De[0].width,De[0].height);for(let ve=0,pe=De.length;ve<pe;ve++)ue=De[ve],X?Me&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ue.width,ue.height,ge,Ne,ue.data):t.texImage2D(s.TEXTURE_2D,ve,ke,ue.width,ue.height,0,ge,Ne,ue.data);y.generateMipmaps=!1}else X?(we&&t.texStorage2D(s.TEXTURE_2D,Te,ke,he.width,he.height),Me&&te(y,he,ge,Ne)):t.texImage2D(s.TEXTURE_2D,0,ke,he.width,he.height,0,ge,Ne,he.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){X&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,ke,De[0].width,De[0].height,he.depth);for(let ve=0,pe=De.length;ve<pe;ve++)if(ue=De[ve],y.format!==rn)if(ge!==null)if(X){if(Me)if(y.layerUpdates.size>0){let Fe=Wl(ue.width,ue.height,y.format,y.type);for(let Ze of y.layerUpdates){let bt=ue.data.subarray(Ze*Fe/ue.data.BYTES_PER_ELEMENT,(Ze+1)*Fe/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,Ze,ue.width,ue.height,1,ge,bt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,ue.width,ue.height,he.depth,ge,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,ke,ue.width,ue.height,he.depth,0,ue.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,ue.width,ue.height,he.depth,ge,Ne,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,ke,ue.width,ue.height,he.depth,0,ge,Ne,ue.data)}else{X&&we&&t.texStorage2D(s.TEXTURE_2D,Te,ke,De[0].width,De[0].height);for(let ve=0,pe=De.length;ve<pe;ve++)ue=De[ve],y.format!==rn?ge!==null?X?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,ue.width,ue.height,ge,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,ke,ue.width,ue.height,0,ue.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Me&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ue.width,ue.height,ge,Ne,ue.data):t.texImage2D(s.TEXTURE_2D,ve,ke,ue.width,ue.height,0,ge,Ne,ue.data)}else if(y.isDataArrayTexture)if(X){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,ke,he.width,he.height,he.depth),Me)if(y.layerUpdates.size>0){let ve=Wl(he.width,he.height,y.format,y.type);for(let pe of y.layerUpdates){let Fe=he.data.subarray(pe*ve/he.data.BYTES_PER_ELEMENT,(pe+1)*ve/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,he.width,he.height,1,ge,Ne,Fe)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ge,Ne,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,ge,Ne,he.data);else if(y.isData3DTexture)X?(we&&t.texStorage3D(s.TEXTURE_3D,Te,ke,he.width,he.height,he.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ge,Ne,he.data)):t.texImage3D(s.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,ge,Ne,he.data);else if(y.isFramebufferTexture){if(we)if(X)t.texStorage2D(s.TEXTURE_2D,Te,ke,he.width,he.height);else{let ve=he.width,pe=he.height;for(let Fe=0;Fe<Te;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,ke,ve,pe,0,ge,Ne,null),ve>>=1,pe>>=1}}else if(De.length>0){if(X&&we){let ve=U(De[0]);t.texStorage2D(s.TEXTURE_2D,Te,ke,ve.width,ve.height)}for(let ve=0,pe=De.length;ve<pe;ve++)ue=De[ve],X?Me&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,ge,Ne,ue):t.texImage2D(s.TEXTURE_2D,ve,ke,ge,Ne,ue);y.generateMipmaps=!1}else if(X){if(we){let ve=U(he);t.texStorage2D(s.TEXTURE_2D,Te,ke,ve.width,ve.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Ne,he)}else t.texImage2D(s.TEXTURE_2D,0,ke,ge,Ne,he);m(y)&&d(j),fe.__version=ee.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function Q(S,y,O){if(y.image.length!==6)return;let j=oe(S,y),$=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,S.__webglTexture,s.TEXTURE0+O);let ee=n.get($);if($.version!==ee.__version||j===!0){t.activeTexture(s.TEXTURE0+O);let fe=at.getPrimaries(at.workingColorSpace),ce=y.colorSpace===wi?null:at.getPrimaries(y.colorSpace),Ce=y.colorSpace===wi||fe===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,he=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let pe=0;pe<6;pe++)!Ae&&!he?ge[pe]=g(y.image[pe],!0,i.maxCubemapSize):ge[pe]=he?y.image[pe].image:y.image[pe],ge[pe]=W(y,ge[pe]);let Ne=ge[0],ke=r.convert(y.format,y.colorSpace),ue=r.convert(y.type),De=v(y.internalFormat,ke,ue,y.colorSpace),X=y.isVideoTexture!==!0,we=ee.__version===void 0||j===!0,Me=$.dataReady,Te=T(y,Ne);ie(s.TEXTURE_CUBE_MAP,y);let ve;if(Ae){X&&we&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,De,Ne.width,Ne.height);for(let pe=0;pe<6;pe++){ve=ge[pe].mipmaps;for(let Fe=0;Fe<ve.length;Fe++){let Ze=ve[Fe];y.format!==rn?ke!==null?X?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe,0,0,Ze.width,Ze.height,ke,Ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe,De,Ze.width,Ze.height,0,Ze.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe,0,0,Ze.width,Ze.height,ke,ue,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe,De,Ze.width,Ze.height,0,ke,ue,Ze.data)}}}else{if(ve=y.mipmaps,X&&we){ve.length>0&&Te++;let pe=U(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,De,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(he){X?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ge[pe].width,ge[pe].height,ke,ue,ge[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,De,ge[pe].width,ge[pe].height,0,ke,ue,ge[pe].data);for(let Fe=0;Fe<ve.length;Fe++){let bt=ve[Fe].image[pe].image;X?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe+1,0,0,bt.width,bt.height,ke,ue,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe+1,De,bt.width,bt.height,0,ke,ue,bt.data)}}else{X?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ke,ue,ge[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,De,ke,ue,ge[pe]);for(let Fe=0;Fe<ve.length;Fe++){let Ze=ve[Fe];X?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe+1,0,0,ke,ue,Ze.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Fe+1,De,ke,ue,Ze.image[pe])}}}m(y)&&d(s.TEXTURE_CUBE_MAP),ee.__version=$.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function le(S,y,O,j,$,ee){let fe=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),Ce=v(O.internalFormat,fe,ce,O.colorSpace),Ae=n.get(y),he=n.get(O);if(he.__renderTarget=y,!Ae.__hasExternalTextures){let ge=Math.max(1,y.width>>ee),Ne=Math.max(1,y.height>>ee);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,ee,Ce,ge,Ne,y.depth,0,fe,ce,null):t.texImage2D($,ee,Ce,ge,Ne,0,fe,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,S),de(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,$,he.__webglTexture,0,me(y)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,$,he.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(S,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,S),y.depthBuffer){let j=y.depthTexture,$=j&&j.isDepthTexture?j.type:null,ee=b(y.stencilBuffer,$),fe=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=me(y);de(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,ee,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,ee,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ee,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,S)}else{let j=y.textures;for(let $=0;$<j.length;$++){let ee=j[$],fe=r.convert(ee.format,ee.colorSpace),ce=r.convert(ee.type),Ce=v(ee.internalFormat,fe,ce,ee.colorSpace),Ae=me(y);O&&de(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,Ce,y.width,y.height):de(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,Ce,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xe(S,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),V(y.depthTexture,0);let $=j.__webglTexture,ee=me(y);if(y.depthTexture.format===qs)de(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(y.depthTexture.format===ar)de(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Le(S){let y=n.get(S),O=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let j=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=j}if(S.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let j=S.texture.mipmaps;j&&j.length>0?xe(y.__webglFramebuffer[0],S):xe(y.__webglFramebuffer,S)}else if(O){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=s.createRenderbuffer(),_e(y.__webglDepthbuffer[j],S,!1);else{let $=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,ee)}}else{let j=S.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),_e(y.__webglDepthbuffer,S,!1);else{let $=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,ee)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function je(S,y,O){let j=n.get(S);y!==void 0&&le(j.__webglFramebuffer,S,S.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Le(S)}function Be(S){let y=S.texture,O=n.get(S),j=n.get(y);S.addEventListener("dispose",E);let $=S.textures,ee=S.isWebGLCubeRenderTarget===!0,fe=$.length>1;if(fe||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=y.version,o.memory.textures++),ee){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)O.__webglFramebuffer[ce][Ce]=s.createFramebuffer()}else O.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)O.__webglFramebuffer[ce]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(fe)for(let ce=0,Ce=$.length;ce<Ce;ce++){let Ae=n.get($[ce]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),o.memory.textures++)}if(S.samples>0&&de(S)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<$.length;ce++){let Ce=$[ce];O.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);let Ae=r.convert(Ce.format,Ce.colorSpace),he=r.convert(Ce.type),ge=v(Ce.internalFormat,Ae,he,Ce.colorSpace,S.isXRRenderTarget===!0),Ne=me(S);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,ge,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(O.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),ie(s.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)le(O.__webglFramebuffer[ce][Ce],S,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ce);else le(O.__webglFramebuffer[ce],S,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(y)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let ce=0,Ce=$.length;ce<Ce;ce++){let Ae=$[ce],he=n.get(Ae),ge=s.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ge=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,he.__webglTexture),ie(ge,Ae),le(O.__webglFramebuffer,S,Ae,s.COLOR_ATTACHMENT0+ce,ge,0),m(Ae)&&d(ge)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ce=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),ie(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)le(O.__webglFramebuffer[Ce],S,y,s.COLOR_ATTACHMENT0,ce,Ce);else le(O.__webglFramebuffer,S,y,s.COLOR_ATTACHMENT0,ce,0);m(y)&&d(ce),t.unbindTexture()}S.depthBuffer&&Le(S)}function ae(S){let y=S.textures;for(let O=0,j=y.length;O<j;O++){let $=y[O];if(m($)){let ee=_(S),fe=n.get($).__webglTexture;t.bindTexture(ee,fe),d(ee),t.unbindTexture()}}}let L=[],ye=[];function be(S){if(S.samples>0){if(de(S)===!1){let y=S.textures,O=S.width,j=S.height,$=s.COLOR_BUFFER_BIT,ee=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=n.get(S),ce=y.length>1;if(ce)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let Ce=S.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(S.resolveDepthBuffer&&(S.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,fe.__webglColorRenderbuffer[Ae]);let he=n.get(y[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,O,j,0,0,O,j,$,s.NEAREST),c===!0&&(L.length=0,ye.length=0,L.push(s.COLOR_ATTACHMENT0+Ae),S.depthBuffer&&S.resolveDepthBuffer===!1&&(L.push(ee),ye.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ye)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,fe.__webglColorRenderbuffer[Ae]);let he=n.get(y[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,he,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let y=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function me(S){return Math.min(i.maxSamples,S.samples)}function de(S){let y=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function G(S){let y=o.render.frame;u.get(S)!==y&&(u.set(S,y),S.update())}function W(S,y){let O=S.colorSpace,j=S.format,$=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||O!==Gt&&O!==wi&&(at.getTransfer(O)===dt?(j!==rn||$!==Gn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",O)),y}function U(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=P,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=je,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=le,this.useMultisampledRTT=de}function s_(s,e){function t(n,i=wi){let r,o=at.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===Na)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rl)return s.BYTE;if(n===Il)return s.SHORT;if(n===rr)return s.UNSIGNED_SHORT;if(n===Ua)return s.INT;if(n===Hi)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===Hn)return s.HALF_FLOAT;if(n===Dl)return s.ALPHA;if(n===Ul)return s.RGB;if(n===rn)return s.RGBA;if(n===qs)return s.DEPTH_COMPONENT;if(n===ar)return s.DEPTH_STENCIL;if(n===cr)return s.RED;if(n===Oa)return s.RED_INTEGER;if(n===Ba)return s.RG;if(n===za)return s.RG_INTEGER;if(n===ka)return s.RGBA_INTEGER;if(n===ho||n===fo||n===po||n===mo)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Ga||n===Ha||n===Wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===ja||n===Ka||n===$a||n===Ja||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cc||n===lc||n===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===fc||n===dc||n===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new st({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends mi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new nu,d={},_=t.getContextAttributes(),v=null,b=null,T=[],w=[],E=new Ve,C=null,A=new wt;A.viewport=new qe;let M=new wt;M.viewport=new qe;let I=[A,M],F=new ya,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=T[Z];return Q===void 0&&(Q=new tr,T[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=T[Z];return Q===void 0&&(Q=new tr,T[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=T[Z];return Q===void 0&&(Q=new tr,T[Z]=Q),Q.getHandSpace()};function V(Z){let Q=w.indexOf(Z.inputSource);if(Q===-1)return;let le=T[Q];le!==void 0&&(le.update(Z.inputSource,Z.frame,l||o),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",k);for(let Z=0;Z<T.length;Z++){let Q=w[Z];Q!==null&&(w[Z]=null,T[Z].disconnect(Q))}D=null,N=null,m.reset();for(let Z in d)delete d[Z];e.setRenderTarget(v),f=null,p=null,h=null,i=null,b=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",P),i.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,_e=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?ar:qs,_e=_.stencil?or:Hi);let Le={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(Le),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new Yt(p.textureWidth,p.textureHeight,{format:rn,type:Gn,depthTexture:new Kr(p.textureWidth,p.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Yt(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Z){for(let Q=0;Q<Z.removed.length;Q++){let le=Z.removed[Q],_e=w.indexOf(le);_e>=0&&(w[_e]=null,T[_e].disconnect(le))}for(let Q=0;Q<Z.added.length;Q++){let le=Z.added[Q],_e=w.indexOf(le);if(_e===-1){for(let Le=0;Le<T.length;Le++)if(Le>=w.length){w.push(le),_e=Le;break}else if(w[Le]===null){w[Le]=le,_e=Le;break}if(_e===-1)break}let xe=T[_e];xe&&xe.connect(le)}}let B=new z,H=new z;function Y(Z,Q,le){B.setFromMatrixPosition(Q.matrixWorld),H.setFromMatrixPosition(le.matrixWorld);let _e=B.distanceTo(H),xe=Q.projectionMatrix.elements,Le=le.projectionMatrix.elements,je=xe[14]/(xe[10]-1),Be=xe[14]/(xe[10]+1),ae=(xe[9]+1)/xe[5],L=(xe[9]-1)/xe[5],ye=(xe[8]-1)/xe[0],be=(Le[8]+1)/Le[0],me=je*ye,de=je*be,G=_e/(-ye+be),W=G*-ye;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(W),Z.translateZ(G),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),xe[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let U=je+G,S=Be+G,y=me-W,O=de+(_e-W),j=ae*Be/S*U,$=L*Be/S*U;Z.projectionMatrix.makePerspective(y,O,j,$,U,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function q(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let Q=Z.near,le=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(le=m.depthFar)),F.near=M.near=A.near=Q,F.far=M.far=A.far=le,(D!==F.near||N!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,N=F.far),F.layers.mask=Z.layers.mask|6,A.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let _e=Z.parent,xe=F.cameras;q(F,_e);for(let Le=0;Le<xe.length;Le++)q(xe[Le],_e);xe.length===2?Y(F,A,M):F.projectionMatrix.copy(A.projectionMatrix),ie(Z,F,_e)};function ie(Z,Q,le){le===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=rs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(Z){c=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Z){return d[Z]};let oe=null;function ne(Z,Q){if(u=Q.getViewerPose(l||o),x=Q,u!==null){let le=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let _e=!1;le.length!==F.cameras.length&&(F.cameras.length=0,_e=!0);for(let Be=0;Be<le.length;Be++){let ae=le[Be],L=null;if(f!==null)L=f.getViewport(ae);else{let be=h.getViewSubImage(p,ae);L=be.viewport,Be===0&&(e.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(b))}let ye=I[Be];ye===void 0&&(ye=new wt,ye.layers.enable(Be),ye.viewport=new qe,I[Be]=ye),ye.matrix.fromArray(ae.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(ae.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(L.x,L.y,L.width,L.height),Be===0&&(F.matrix.copy(ye.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),_e===!0&&F.cameras.push(ye)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Be=h.getDepthInformation(le[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,i.renderState)}if(xe&&xe.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Be=0;Be<le.length;Be++){let ae=le[Be].camera;if(ae){let L=d[ae];L||(L=new $r,d[ae]=L);let ye=h.getCameraImage(ae);L.sourceTexture=ye}}}}for(let le=0;le<T.length;le++){let _e=w[le],xe=T[le];_e!==null&&xe!==void 0&&xe.update(_e,Q,l||o)}oe&&oe(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let te=new rd;te.setAnimationLoop(ne),this.setAnimationLoop=function(Z){oe=Z},this.dispose=function(){}}},vs=new Zt,a_=new Ie;function c_(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,kl(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,_,v,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,v):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===nn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===nn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),v=_.envMap,b=_.envMapRotation;v&&(m.envMap.value=v,vs.copy(b),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(vs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function l_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let b=v.program;n.uniformBlockBinding(_,b)}function l(_,v){let b=i[_.id];b===void 0&&(x(_),b=u(_),i[_.id]=b,_.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(_,T);let w=e.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function u(_){let v=h();_.__bindingPointIndex=v;let b=s.createBuffer(),T=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let v=i[_.id],b=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let C=Array.isArray(b[w])?b[w]:[b[w]];for(let A=0,M=C.length;A<M;A++){let I=C[A];if(f(I,w,A,T)===!0){let F=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],N=0;for(let V=0;V<D.length;V++){let P=D[V],k=g(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,s.bufferSubData(s.UNIFORM_BUFFER,F+N,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,N),N+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,b,T){let w=_.value,E=v+"_"+b;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{let C=T[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function x(_){let v=_.uniforms,b=0,T=16;for(let E=0,C=v.length;E<C;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,I=A.length;M<I;M++){let F=A[M],D=Array.isArray(F.value)?F.value:[F.value];for(let N=0,V=D.length;N<V;N++){let P=D[N],k=g(P),B=b%T,H=B%k.boundary,Y=B+H;b+=H,Y!==0&&T-Y<k.storage&&(b+=T-Y),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=k.storage}}}let w=b%T;return w>0&&(b+=T-w),_.__size=b,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ze("WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function d(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}var u_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ti=null;function h_(){return Ti===null&&(Ti=new ki(u_,32,32,Ba,Hn),Ti.minFilter=Mt,Ti.magFilter=Mt,Ti.wrapS=Tn,Ti.wrapT=Tn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var _c=class{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Set([ka,za,Oa]),g=new Set([Gn,Hi,rr,or,Na,Fa]),m=new Uint32Array(4),d=new Int32Array(4),_=null,v=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1;this._outputColorSpace=_t;let C=0,A=0,M=null,I=-1,F=null,D=new qe,N=new qe,V=null,P=new Pe(0),k=0,B=t.width,H=t.height,Y=1,q=null,ie=null,oe=new qe(0,0,B,H),ne=new qe(0,0,B,H),te=!1,Z=new jn,Q=!1,le=!1,_e=new Ie,xe=new z,Le=new qe,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function ae(){return M===null?Y:1}let L=n;function ye(R,K){return t.getContext(R,K)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),L===null){let K="webgl2";if(L=ye(K,R),L===null)throw ye(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let be,me,de,G,W,U,S,y,O,j,$,ee,fe,ce,Ce,Ae,he,ge,Ne,ke,ue,De,X,we;function Me(){be=new Eg(L),be.init(),De=new s_(L,be),me=new vg(L,be,e,De),de=new n_(L,be),me.reversedDepthBuffer&&p&&de.buffers.depth.setReversed(!0),G=new Ig(L),W=new Hv,U=new i_(L,be,de,W,me,De,G),S=new yg(w),y=new Ag(w),O=new Um(L),X=new xg(L,O),j=new Cg(L,O,G,X),$=new Lg(L,j,O,G),Ne=new Pg(L,me,U),Ae=new _g(W),ee=new Gv(w,S,y,be,me,X,Ae),fe=new c_(w,W),ce=new Xv,Ce=new $v(be),ge=new mg(w,S,y,de,$,f,c),he=new e_(w,$,me),we=new l_(L,G,me,de),ke=new gg(L,be,G),ue=new Rg(L,be,G),G.programs=ee.programs,w.capabilities=me,w.extensions=be,w.properties=W,w.renderLists=ce,w.shadowMap=he,w.state=de,w.info=G}Me();let Te=new iu(w,L);this.xr=Te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(B,H,!1))},this.getSize=function(R){return R.set(B,H)},this.setSize=function(R,K,se=!0){if(Te.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,H=K,t.width=Math.floor(R*Y),t.height=Math.floor(K*Y),se===!0&&(t.style.width=R+"px",t.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(B*Y,H*Y).floor()},this.setDrawingBufferSize=function(R,K,se){B=R,H=K,Y=se,t.width=Math.floor(R*se),t.height=Math.floor(K*se),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,K,se,re){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,K,se,re),de.viewport(D.copy(oe).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,K,se,re){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,K,se,re),de.scissor(N.copy(ne).multiplyScalar(Y).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(R){de.setScissorTest(te=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){ie=R},this.getClearColor=function(R){return R.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,se=!0){let re=0;if(R){let J=!1;if(M!==null){let Se=M.texture.format;J=x.has(Se)}if(J){let Se=M.texture.type,Re=g.has(Se),Oe=ge.getClearColor(),Ue=ge.getClearAlpha(),Xe=Oe.r,Ye=Oe.g,Ge=Oe.b;Re?(m[0]=Xe,m[1]=Ye,m[2]=Ge,m[3]=Ue,L.clearBufferuiv(L.COLOR,0,m)):(d[0]=Xe,d[1]=Ye,d[2]=Ge,d[3]=Ue,L.clearBufferiv(L.COLOR,0,d))}else re|=L.COLOR_BUFFER_BIT}K&&(re|=L.DEPTH_BUFFER_BIT),se&&(re|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),ge.dispose(),ce.dispose(),Ce.dispose(),W.dispose(),S.dispose(),y.dispose(),$.dispose(),X.dispose(),we.dispose(),ee.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",th),Te.removeEventListener("sessionend",nh),Zi.stop()};function ve(R){R.preventDefault(),Br("WebGLRenderer: Context Lost."),E=!0}function pe(){Br("WebGLRenderer: Context Restored."),E=!1;let R=G.autoReset,K=he.enabled,se=he.autoUpdate,re=he.needsUpdate,J=he.type;Me(),G.autoReset=R,he.enabled=K,he.autoUpdate=se,he.needsUpdate=re,he.type=J}function Fe(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ze(R){let K=R.target;K.removeEventListener("dispose",Ze),bt(K)}function bt(R){pt(R),W.remove(R)}function pt(R){let K=W.get(R).programs;K!==void 0&&(K.forEach(function(se){ee.releaseProgram(se)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,se,re,J,Se){K===null&&(K=je);let Re=J.isMesh&&J.matrixWorld.determinant()<0,Oe=Ep(R,K,se,re,J);de.setMaterial(re,Re);let Ue=se.index,Xe=1;if(re.wireframe===!0){if(Ue=j.getWireframeAttribute(se),Ue===void 0)return;Xe=2}let Ye=se.drawRange,Ge=se.attributes.position,ot=Ye.start*Xe,mt=(Ye.start+Ye.count)*Xe;Se!==null&&(ot=Math.max(ot,Se.start*Xe),mt=Math.min(mt,(Se.start+Se.count)*Xe)),Ue!==null?(ot=Math.max(ot,0),mt=Math.min(mt,Ue.count)):Ge!=null&&(ot=Math.max(ot,0),mt=Math.min(mt,Ge.count));let Pt=mt-ot;if(Pt<0||Pt===1/0)return;X.setup(J,re,Oe,se,Ue);let Lt,gt=ke;if(Ue!==null&&(Lt=O.get(Ue),gt=ue,gt.setIndex(Lt)),J.isMesh)re.wireframe===!0?(de.setLineWidth(re.wireframeLinewidth*ae()),gt.setMode(L.LINES)):gt.setMode(L.TRIANGLES);else if(J.isLine){let He=re.linewidth;He===void 0&&(He=1),de.setLineWidth(He*ae()),J.isLineSegments?gt.setMode(L.LINES):J.isLineLoop?gt.setMode(L.LINE_LOOP):gt.setMode(L.LINE_STRIP)}else J.isPoints?gt.setMode(L.POINTS):J.isSprite&&gt.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)js("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))gt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let He=J._multiDrawStarts,At=J._multiDrawCounts,ut=J._multiDrawCount,xn=Ue?O.get(Ue).bytesPerElement:1,Rs=W.get(re).currentProgram.getUniforms();for(let gn=0;gn<ut;gn++)Rs.setValue(L,"_gl_DrawID",gn),gt.render(He[gn]/xn,At[gn])}else if(J.isInstancedMesh)gt.renderInstances(ot,Pt,J.count);else if(se.isInstancedBufferGeometry){let He=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,At=Math.min(se.instanceCount,He);gt.renderInstances(ot,Pt,At)}else gt.render(ot,Pt)};function qn(R,K,se){R.transparent===!0&&R.side===Tt&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,Io(R,K,se),R.side=zn,R.needsUpdate=!0,Io(R,K,se),R.side=Tt):Io(R,K,se)}this.compile=function(R,K,se=null){se===null&&(se=R),v=Ce.get(se),v.init(K),T.push(v),se.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),R!==se&&R.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights();let re=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Se=J.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){let Oe=Se[Re];qn(Oe,se,J),re.add(Oe)}else qn(Se,se,J),re.add(Se)}),v=T.pop(),re},this.compileAsync=function(R,K,se=null){let re=this.compile(R,K,se);return new Promise(J=>{function Se(){if(re.forEach(function(Re){W.get(Re).currentProgram.isReady()&&re.delete(Re)}),re.size===0){J(R);return}setTimeout(Se,10)}be.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Dn=null;function Ap(R){Dn&&Dn(R)}function th(){Zi.stop()}function nh(){Zi.start()}let Zi=new rd;Zi.setAnimationLoop(Ap),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(R){Dn=R,Te.setAnimationLoop(R),R===null?Zi.stop():Zi.start()},Te.addEventListener("sessionstart",th),Te.addEventListener("sessionend",nh),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(K),K=Te.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,K,M),v=Ce.get(R,T.length),v.init(K),T.push(v),_e.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Z.setFromProjectionMatrix(_e,On,K.reversedDepth),le=this.localClippingEnabled,Q=Ae.init(this.clippingPlanes,le),_=ce.get(R,b.length),_.init(),b.push(_),Te.enabled===!0&&Te.isPresenting===!0){let Se=w.xr.getDepthSensingMesh();Se!==null&&Uc(Se,K,-1/0,w.sortObjects)}Uc(R,K,0,w.sortObjects),_.finish(),w.sortObjects===!0&&_.sort(q,ie),Be=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Be&&ge.addToRenderList(_,R),this.info.render.frame++,Q===!0&&Ae.beginShadows();let se=v.state.shadowsArray;he.render(se,R,K),Q===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=_.opaque,J=_.transmissive;if(v.setupLights(),K.isArrayCamera){let Se=K.cameras;if(J.length>0)for(let Re=0,Oe=Se.length;Re<Oe;Re++){let Ue=Se[Re];sh(re,J,R,Ue)}Be&&ge.render(R);for(let Re=0,Oe=Se.length;Re<Oe;Re++){let Ue=Se[Re];ih(_,R,Ue,Ue.viewport)}}else J.length>0&&sh(re,J,R,K),Be&&ge.render(R),ih(_,R,K);M!==null&&A===0&&(U.updateMultisampleRenderTarget(M),U.updateRenderTargetMipmap(M)),R.isScene===!0&&R.onAfterRender(w,R,K),X.resetDefaultState(),I=-1,F=null,T.pop(),T.length>0?(v=T[T.length-1],Q===!0&&Ae.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,b.pop(),b.length>0?_=b[b.length-1]:_=null};function Uc(R,K,se,re){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){re&&Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_e);let Re=$.update(R),Oe=R.material;Oe.visible&&_.push(R,Re,Oe,se,Le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let Re=$.update(R),Oe=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Le.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Le.copy(Re.boundingSphere.center)),Le.applyMatrix4(R.matrixWorld).applyMatrix4(_e)),Array.isArray(Oe)){let Ue=Re.groups;for(let Xe=0,Ye=Ue.length;Xe<Ye;Xe++){let Ge=Ue[Xe],ot=Oe[Ge.materialIndex];ot&&ot.visible&&_.push(R,Re,ot,se,Le.z,Ge)}}else Oe.visible&&_.push(R,Re,Oe,se,Le.z,null)}}let Se=R.children;for(let Re=0,Oe=Se.length;Re<Oe;Re++)Uc(Se[Re],K,se,re)}function ih(R,K,se,re){let{opaque:J,transmissive:Se,transparent:Re}=R;v.setupLightsView(se),Q===!0&&Ae.setGlobalState(w.clippingPlanes,se),re&&de.viewport(D.copy(re)),J.length>0&&Ro(J,K,se),Se.length>0&&Ro(Se,K,se),Re.length>0&&Ro(Re,K,se),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function sh(R,K,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[re.id]===void 0&&(v.state.transmissionRenderTarget[re.id]=new Yt(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Hn:Gn,minFilter:sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let Se=v.state.transmissionRenderTarget[re.id],Re=re.viewport||D;Se.setSize(Re.z*w.transmissionResolutionScale,Re.w*w.transmissionResolutionScale);let Oe=w.getRenderTarget(),Ue=w.getActiveCubeFace(),Xe=w.getActiveMipmapLevel();w.setRenderTarget(Se),w.getClearColor(P),k=w.getClearAlpha(),k<1&&w.setClearColor(16777215,.5),w.clear(),Be&&ge.render(se);let Ye=w.toneMapping;w.toneMapping=Si;let Ge=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),v.setupLightsView(re),Q===!0&&Ae.setGlobalState(w.clippingPlanes,re),Ro(R,se,re),U.updateMultisampleRenderTarget(Se),U.updateRenderTargetMipmap(Se),be.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let mt=0,Pt=K.length;mt<Pt;mt++){let Lt=K[mt],{object:gt,geometry:He,material:At,group:ut}=Lt;if(At.side===Tt&&gt.layers.test(re.layers)){let xn=At.side;At.side=nn,At.needsUpdate=!0,rh(gt,se,re,He,At,ut),At.side=xn,At.needsUpdate=!0,ot=!0}}ot===!0&&(U.updateMultisampleRenderTarget(Se),U.updateRenderTargetMipmap(Se))}w.setRenderTarget(Oe,Ue,Xe),w.setClearColor(P,k),Ge!==void 0&&(re.viewport=Ge),w.toneMapping=Ye}function Ro(R,K,se){let re=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Se=R.length;J<Se;J++){let Re=R[J],{object:Oe,geometry:Ue,group:Xe}=Re,Ye=Re.material;Ye.allowOverride===!0&&re!==null&&(Ye=re),Oe.layers.test(se.layers)&&rh(Oe,K,se,Ue,Ye,Xe)}}function rh(R,K,se,re,J,Se){R.onBeforeRender(w,K,se,re,J,Se),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(w,K,se,re,R,Se),J.transparent===!0&&J.side===Tt&&J.forceSinglePass===!1?(J.side=nn,J.needsUpdate=!0,w.renderBufferDirect(se,K,re,J,R,Se),J.side=zn,J.needsUpdate=!0,w.renderBufferDirect(se,K,re,J,R,Se),J.side=Tt):w.renderBufferDirect(se,K,re,J,R,Se),R.onAfterRender(w,K,se,re,J,Se)}function Io(R,K,se){K.isScene!==!0&&(K=je);let re=W.get(R),J=v.state.lights,Se=v.state.shadowsArray,Re=J.state.version,Oe=ee.getParameters(R,J.state,Se,K,se),Ue=ee.getProgramCacheKey(Oe),Xe=re.programs;re.environment=R.isMeshStandardMaterial?K.environment:null,re.fog=K.fog,re.envMap=(R.isMeshStandardMaterial?y:S).get(R.envMap||re.environment),re.envMapRotation=re.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Ze),Xe=new Map,re.programs=Xe);let Ye=Xe.get(Ue);if(Ye!==void 0){if(re.currentProgram===Ye&&re.lightsStateVersion===Re)return ah(R,Oe),Ye}else Oe.uniforms=ee.getUniforms(R),R.onBeforeCompile(Oe,w),Ye=ee.acquireProgram(Oe,Ue),Xe.set(Ue,Ye),re.uniforms=Oe.uniforms;let Ge=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=Ae.uniform),ah(R,Oe),re.needsLights=Rp(R),re.lightsStateVersion=Re,re.needsLights&&(Ge.ambientLightColor.value=J.state.ambient,Ge.lightProbe.value=J.state.probe,Ge.directionalLights.value=J.state.directional,Ge.directionalLightShadows.value=J.state.directionalShadow,Ge.spotLights.value=J.state.spot,Ge.spotLightShadows.value=J.state.spotShadow,Ge.rectAreaLights.value=J.state.rectArea,Ge.ltc_1.value=J.state.rectAreaLTC1,Ge.ltc_2.value=J.state.rectAreaLTC2,Ge.pointLights.value=J.state.point,Ge.pointLightShadows.value=J.state.pointShadow,Ge.hemisphereLights.value=J.state.hemi,Ge.directionalShadowMap.value=J.state.directionalShadowMap,Ge.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ge.spotShadowMap.value=J.state.spotShadowMap,Ge.spotLightMatrix.value=J.state.spotLightMatrix,Ge.spotLightMap.value=J.state.spotLightMap,Ge.pointShadowMap.value=J.state.pointShadowMap,Ge.pointShadowMatrix.value=J.state.pointShadowMatrix),re.currentProgram=Ye,re.uniformsList=null,Ye}function oh(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=fr.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function ah(R,K){let se=W.get(R);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function Ep(R,K,se,re,J){K.isScene!==!0&&(K=je),U.resetTextureUnits();let Se=K.fog,Re=re.isMeshStandardMaterial?K.environment:null,Oe=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Gt,Ue=(re.isMeshStandardMaterial?y:S).get(re.envMap||Re),Xe=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ye=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ge=!!se.morphAttributes.position,ot=!!se.morphAttributes.normal,mt=!!se.morphAttributes.color,Pt=Si;re.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Pt=w.toneMapping);let Lt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,gt=Lt!==void 0?Lt.length:0,He=W.get(re),At=v.state.lights;if(Q===!0&&(le===!0||R!==F)){let $t=R===F&&re.id===I;Ae.setState(re,R,$t)}let ut=!1;re.version===He.__version?(He.needsLights&&He.lightsStateVersion!==At.state.version||He.outputColorSpace!==Oe||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isBatchedMesh&&He.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&He.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&He.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&He.instancingMorph===!1&&J.morphTexture!==null||He.envMap!==Ue||re.fog===!0&&He.fog!==Se||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ae.numPlanes||He.numIntersection!==Ae.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==Ye||He.morphTargets!==Ge||He.morphNormals!==ot||He.morphColors!==mt||He.toneMapping!==Pt||He.morphTargetsCount!==gt)&&(ut=!0):(ut=!0,He.__version=re.version);let xn=He.currentProgram;ut===!0&&(xn=Io(re,K,J));let Rs=!1,gn=!1,Tr=!1,Et=xn.getUniforms(),un=He.uniforms;if(de.useProgram(xn.program)&&(Rs=!0,gn=!0,Tr=!0),re.id!==I&&(I=re.id,gn=!0),Rs||F!==R){de.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Et.setValue(L,"projectionMatrix",R.projectionMatrix),Et.setValue(L,"viewMatrix",R.matrixWorldInverse);let hn=Et.map.cameraPosition;hn!==void 0&&hn.setValue(L,xe.setFromMatrixPosition(R.matrixWorld)),me.logarithmicDepthBuffer&&Et.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Et.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),F!==R&&(F=R,gn=!0,Tr=!0)}if(J.isSkinnedMesh){Et.setOptional(L,J,"bindMatrix"),Et.setOptional(L,J,"bindMatrixInverse");let $t=J.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Et.setValue(L,"boneTexture",$t.boneTexture,U))}J.isBatchedMesh&&(Et.setOptional(L,J,"batchingTexture"),Et.setValue(L,"batchingTexture",J._matricesTexture,U),Et.setOptional(L,J,"batchingIdTexture"),Et.setValue(L,"batchingIdTexture",J._indirectTexture,U),Et.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&Et.setValue(L,"batchingColorTexture",J._colorsTexture,U));let Sn=se.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&Ne.update(J,se,xn),(gn||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,Et.setValue(L,"receiveShadow",J.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(un.envMap.value=Ue,un.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&K.environment!==null&&(un.envMapIntensity.value=K.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=h_()),gn&&(Et.setValue(L,"toneMappingExposure",w.toneMappingExposure),He.needsLights&&Cp(un,Tr),Se&&re.fog===!0&&fe.refreshFogUniforms(un,Se),fe.refreshMaterialUniforms(un,re,Y,H,v.state.transmissionRenderTarget[R.id]),fr.upload(L,oh(He),un,U)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(fr.upload(L,oh(He),un,U),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Et.setValue(L,"center",J.center),Et.setValue(L,"modelViewMatrix",J.modelViewMatrix),Et.setValue(L,"normalMatrix",J.normalMatrix),Et.setValue(L,"modelMatrix",J.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let $t=re.uniformsGroups;for(let hn=0,Nc=$t.length;hn<Nc;hn++){let ji=$t[hn];we.update(ji,xn),we.bind(ji,xn)}}return xn}function Cp(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Rp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(R,K,se){let re=W.get(R);re.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),W.get(R.texture).__webglTexture=K,W.get(R.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:se,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let se=W.get(R);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0};let Ip=L.createFramebuffer();this.setRenderTarget=function(R,K=0,se=0){M=R,C=K,A=se;let re=!0,J=null,Se=!1,Re=!1;if(R){let Ue=W.get(R);if(Ue.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(L.FRAMEBUFFER,null),re=!1;else if(Ue.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Ue.__hasExternalTextures)U.rebindTextures(R,W.get(R.texture).__webglTexture,W.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ge=R.depthTexture;if(Ue.__boundDepthTexture!==Ge){if(Ge!==null&&W.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);let Ye=W.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[K])?J=Ye[K][se]:J=Ye[K],Se=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?J=W.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?J=Ye[se]:J=Ye,D.copy(R.viewport),N.copy(R.scissor),V=R.scissorTest}else D.copy(oe).multiplyScalar(Y).floor(),N.copy(ne).multiplyScalar(Y).floor(),V=te;if(se!==0&&(J=Ip),de.bindFramebuffer(L.FRAMEBUFFER,J)&&re&&de.drawBuffers(R,J),de.viewport(D),de.scissor(N),de.setScissorTest(V),Se){let Ue=W.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ue.__webglTexture,se)}else if(Re){let Ue=K;for(let Xe=0;Xe<R.textures.length;Xe++){let Ye=W.get(R.textures[Xe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,se,Ue)}}else if(R!==null&&se!==0){let Ue=W.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ue.__webglTexture,se)}I=-1},this.readRenderTargetPixels=function(R,K,se,re,J,Se,Re,Oe=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=W.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue){de.bindFramebuffer(L.FRAMEBUFFER,Ue);try{let Xe=R.textures[Oe],Ye=Xe.format,Ge=Xe.type;if(!me.textureFormatReadable(Ye)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Ge)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-re&&se>=0&&se<=R.height-J&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe),L.readPixels(K,se,re,J,De.convert(Ye),De.convert(Ge),Se))}finally{let Xe=M!==null?W.get(M).__webglFramebuffer:null;de.bindFramebuffer(L.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,K,se,re,J,Se,Re,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=W.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue)if(K>=0&&K<=R.width-re&&se>=0&&se<=R.height-J){de.bindFramebuffer(L.FRAMEBUFFER,Ue);let Xe=R.textures[Oe],Ye=Xe.format,Ge=Xe.type;if(!me.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.bufferData(L.PIXEL_PACK_BUFFER,Se.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Oe),L.readPixels(K,se,re,J,De.convert(Ye),De.convert(Ge),0);let mt=M!==null?W.get(M).__webglFramebuffer:null;de.bindFramebuffer(L.FRAMEBUFFER,mt);let Pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Df(L,Pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Se),L.deleteBuffer(ot),L.deleteSync(Pt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,se=0){let re=Math.pow(2,-se),J=Math.floor(R.image.width*re),Se=Math.floor(R.image.height*re),Re=K!==null?K.x:0,Oe=K!==null?K.y:0;U.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,se,0,0,Re,Oe,J,Se),de.unbindTexture()};let Pp=L.createFramebuffer(),Lp=L.createFramebuffer();this.copyTextureToTexture=function(R,K,se=null,re=null,J=0,Se=null){Se===null&&(J!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=J,J=0):Se=0);let Re,Oe,Ue,Xe,Ye,Ge,ot,mt,Pt,Lt=R.isCompressedTexture?R.mipmaps[Se]:R.image;if(se!==null)Re=se.max.x-se.min.x,Oe=se.max.y-se.min.y,Ue=se.isBox3?se.max.z-se.min.z:1,Xe=se.min.x,Ye=se.min.y,Ge=se.isBox3?se.min.z:0;else{let Sn=Math.pow(2,-J);Re=Math.floor(Lt.width*Sn),Oe=Math.floor(Lt.height*Sn),R.isDataArrayTexture?Ue=Lt.depth:R.isData3DTexture?Ue=Math.floor(Lt.depth*Sn):Ue=1,Xe=0,Ye=0,Ge=0}re!==null?(ot=re.x,mt=re.y,Pt=re.z):(ot=0,mt=0,Pt=0);let gt=De.convert(K.format),He=De.convert(K.type),At;K.isData3DTexture?(U.setTexture3D(K,0),At=L.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(U.setTexture2DArray(K,0),At=L.TEXTURE_2D_ARRAY):(U.setTexture2D(K,0),At=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,K.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,K.unpackAlignment);let ut=L.getParameter(L.UNPACK_ROW_LENGTH),xn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Rs=L.getParameter(L.UNPACK_SKIP_PIXELS),gn=L.getParameter(L.UNPACK_SKIP_ROWS),Tr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Lt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ge);let Et=R.isDataArrayTexture||R.isData3DTexture,un=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let Sn=W.get(R),$t=W.get(K),hn=W.get(Sn.__renderTarget),Nc=W.get($t.__renderTarget);de.bindFramebuffer(L.READ_FRAMEBUFFER,hn.__webglFramebuffer),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,Nc.__webglFramebuffer);for(let ji=0;ji<Ue;ji++)Et&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,W.get(R).__webglTexture,J,Ge+ji),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,W.get(K).__webglTexture,Se,Pt+ji)),L.blitFramebuffer(Xe,Ye,Re,Oe,ot,mt,Re,Oe,L.DEPTH_BUFFER_BIT,L.NEAREST);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||W.has(R)){let Sn=W.get(R),$t=W.get(K);de.bindFramebuffer(L.READ_FRAMEBUFFER,Pp),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,Lp);for(let hn=0;hn<Ue;hn++)Et?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,J,Ge+hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,J),un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,Se,Pt+hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,Se),J!==0?L.blitFramebuffer(Xe,Ye,Re,Oe,ot,mt,Re,Oe,L.COLOR_BUFFER_BIT,L.NEAREST):un?L.copyTexSubImage3D(At,Se,ot,mt,Pt+hn,Xe,Ye,Re,Oe):L.copyTexSubImage2D(At,Se,ot,mt,Xe,Ye,Re,Oe);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else un?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(At,Se,ot,mt,Pt,Re,Oe,Ue,gt,He,Lt.data):K.isCompressedArrayTexture?L.compressedTexSubImage3D(At,Se,ot,mt,Pt,Re,Oe,Ue,gt,Lt.data):L.texSubImage3D(At,Se,ot,mt,Pt,Re,Oe,Ue,gt,He,Lt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Se,ot,mt,Re,Oe,gt,He,Lt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Se,ot,mt,Lt.width,Lt.height,gt,Lt.data):L.texSubImage2D(L.TEXTURE_2D,Se,ot,mt,Re,Oe,gt,He,Lt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rs),L.pixelStorei(L.UNPACK_SKIP_ROWS,gn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Tr),Se===0&&K.generateMipmaps&&L.generateMipmap(At),de.unbindTexture()},this.initRenderTarget=function(R){W.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),de.unbindTexture()},this.resetState=function(){C=0,A=0,M=null,de.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var ud=`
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
`;function hd(s,e,t){let n=t?1024:2048,i=new Yt(n,n/4,{depthBuffer:!1,generateMipmaps:!0,minFilter:sn});e.u.movingMap.value=i.texture;let r=new xi;r.background=new Pe(0);let o=new bi(-8,8,2,-2,0,3);o.position.set(.84,3,.16),o.rotation.x=-Math.PI/2;let a=new st({side:Tt,depthWrite:!1,depthTest:!1,blending:ba,blendEquation:Ma,blendSrc:lo,blendDst:lo,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`void main(){
      gl_FragColor=vec4(1.-gl_FragCoord.z,gl_FragCoord.z,1.,1.);
    }`}),c=[];for(let[h,p]of e.groups)if(/^(fridge|freezer|drawer:.+|lift|pillow:.+|ball|chair|bathDoor|closet[LR]|shower)$/.test(h))for(let f of p.children){if(!f.isMesh||f.userData.flag!=="opaque")continue;let x=new Ke(f.geometry,a);x.matrixAutoUpdate=!1,r.add(x),c.push({group:p,source:f,proxy:x,version:-1})}let l=-1,u=new Ie;return h=>{if(t&&h-l<1/35)return;let p=!1;for(let x of c){let{group:g,source:m,proxy:d}=x;g.updateMatrix(),m.updateMatrix(),u.multiplyMatrices(g.matrix,m.matrix);let _=m.geometry.attributes.position.version;x.version===_&&u.elements.every((v,b)=>Math.abs(v-d.matrix.elements[b])<5e-4)||(x.version=_,d.matrix.copy(u),d.matrixWorldNeedsUpdate=!0,p=!0)}if(!p)return;let f=s.getRenderTarget();s.setRenderTarget(i),s.render(r,o),s.setRenderTarget(f),l=h}}var fd=`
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
`;function dd(s,e,t){let n=new ct,i=new Float32Array((t?1300:2800)*3),r=7;function o(){return r=r*16807%2147483647,r/2147483647}for(let l=0;l<i.length;l+=3)i[l]=(l%2?-6.21:4.03)+3.78*o(),i[l+1]=2.55*o(),i[l+2]=2.82*o()-1.21;n.setAttribute("position",new We(i,3));let a=new st({transparent:!0,depthWrite:!1,blending:fs,uniforms:{time:e.time,day:e.day,dusk:e.dusk,solar:e.solar,blinds:e.blinds,projector:e.projector,air:e.air},vertexShader:`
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
      }`}),c=new bn(n,a);return s.add(c),l=>{c.visible=(l<-1.9||l>3.1)&&e.day.value+e.dusk.value+e.projector.value>.05}}var f_=`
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
}`,d_=`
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
${ud}
${fd}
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
}`;function pd(s){let e=r=>({value:r}),t={floodMap:null,floodGrid:new qe,submerged:0,roomImage:null,capture:0,bounds:new qe,origin:new z,ceilingMap:s.get("overhead"),lampMap:s.get("task"),coreMap:s.get("interior"),tintMap:s.get("bleed"),skyMap:s.get("sky"),solar:new Ve(1,.5),tvLight:new Pe(0),movingMap:null,film:null,projector:0,breeze:new z,time:0,day:1,dusk:0,air:1,fire:0,fridge:0,monitors:1,hue:new Ve(1,1),candles:[new qe,new qe],switches:new qe(1,1,1,0),lamps:new qe(1,1,1,1),extra:new z(1,1,1),blinds:new qe(.46,1,.18,.21),cloud:new Ve(.92,1),sunlight:s.get("sun.jpg"),shadows:s.get("shade.jpg")},n=Object.fromEntries(Object.entries(t).map(([r,o])=>[r,e(o)]));function i(r,o,a){let c=a==="glass",l={"burgundy.webp":.0013,"corduroy.webp":.0021,"oak.webp":.0015,"walnut.webp":.0013,"duvet.webp":.0023,"olive.webp":.0018,"rattan.webp":.0015,"brick.webp":.002,"tile.webp":8e-4,"art-kilim_rug.webp":.0013}[o]||0,u=o?{TEXTURED:1}:{};o==="sticker_linen.webp"&&(u.SHADE=1),(["duvet.webp","corduroy.webp","burgundy.webp","olive.webp","heather.webp"].includes(o)||o.endsWith("_flannel.webp"))&&(u.TEXTILE=1);let h=new st({vertexShader:f_,fragmentShader:d_,side:Tt,transparent:c,depthWrite:!c,defines:u,uniforms:{...n,relief:e(l),surface:e(s.get(o)),alpha:e(c?.21:1),outside:e(+(r==="outside")),glow:e(0)}});return c&&(h.forceSinglePass=!0),h}return{u:n,paint:i}}var xd=s=>"./assets/"+s+"?v=10";async function gd(s){let e=await fetch(xd(s));if(!e.ok)throw new Error(s+" "+e.status);return e}async function md(s){let e=await gd(s);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function vd(s,e){let t=new Map,n=new Map,i=new Map,r=new ls,o=md("flat.bin"),a=md("bounce.bin"),[c,l]=await Promise.all(["flat.json","survey.json"].map(async v=>(await gd(v)).json())),u=new Set(["sun.jpg","shade.jpg",...c.batches.map(v=>v[2]).filter(Boolean)]),h=Promise.all([...u].map(async v=>{let b=await r.loadAsync(xd(v));v.endsWith(".jpg")?b.flipY=!1:(b.colorSpace=_t,b.wrapS=b.wrapT=Zn,b.anisotropy=4),t.set(v,b),e(.12+.52*t.size/u.size)})),[p,f]=await Promise.all([o,a,h]),x=4260*32*4;if(f.byteLength!==5*x)throw new Error("Bad light volume");for(let[v,b]of["overhead","task","interior","sky","bleed"].entries()){let T=new $s(new Uint8Array(f,v*x,x),142,30,32);T.format=rn,T.minFilter=T.magFilter=Mt,T.needsUpdate=!0,t.set(b,T)}e(.7);let{u:g,paint:m}=pd(t),d=0;function _(v,b,T=1){let w=new v(b*T),E=new Uint8Array(w.buffer),C=T*v.BYTES_PER_ELEMENT,A=new Uint8Array(p,d,E.length);d+=E.length;let M=0;for(let I=0;I<C;I++)for(let F=I;F<E.length;F+=C)E[F]=A[M++];for(let I=T;I<w.length;I++)w[I]+=w[I-T];return w}for(let[v,b,T,w,E,C,A,M]of c.batches){let I=new ct,F=_(Uint16Array,E,3),D=new Float32Array(3*E);for(let H=0;H<D.length;H++)D[H]=A[H%3]+M[H%3]*F[H]/65535;I.setAttribute("position",new We(D,3)),I.setAttribute("normal",new We(_(Int8Array,E,3),3,!0));let N=_(Uint16Array,E,2);I.setAttribute("uv",new Gr(N,2)),I.setAttribute("island",new We(_(Uint16Array,E,2),2,!0));let V=new Bi(_(Uint8Array,E,12),12);["paint","finish","transport","visibility"].forEach((H,Y)=>{I.setAttribute(H,new zi(V,3,Y*3,!0))}),I.setIndex(new We(_(E<65536?Uint16Array:Uint32Array,C),1)),I.computeBoundingSphere();let P=new Ke(I,m(v,T,w));P.name=b,P.userData={file:T,flag:w,zone:v};let k=b?n:i,B=b||v;if(!k.has(B)){let H=new Vt;H.name=B,k.set(B,H),s.add(H)}k.get(B).add(P)}if(d!==p.byteLength)throw new Error("Mismatched geometry index");for(let[v,b]of n){c.pivots[v]?b.position.fromArray(c.pivots[v]):new it().setFromObject(b).getCenter(b.position);for(let T of b.children)T.position.copy(b.position).negate();b.userData.origin=b.position.clone()}return s.updateMatrixWorld(),{groups:n,rooms:i,u:g,survey:l}}function _d(s,e,t,n,i){let r=()=>new er(i?96:192,{generateMipmaps:!0,minFilter:sn,magFilter:Mt}),o=r(),a=r(),c=new Qs(.055,44,a);c.coordinateSystem=s.coordinateSystem,c.updateCoordinateSystem();for(let m of c.children)m.userData.reflection=!0;let l=[[-6.16,-3.5,-1.34,1.6,-4.8,1.38,.2],[-3.5,-.8,-1.33,1.52,-2.11,1.38,.06],[-.72,1.41,-1.2,.25,.14,1.36,-.26],[-.82,1.48,.28,1.26,.68,1.41,.87],[1.48,4,-1.35,1.26,2.55,1.48,.27],[4,7.8,-.93,1.63,6.25,1.46,.05]],u=0,h="",p="",f=null,x=!1,g=-1;return(m,d)=>{let{x:_,z:v}=t.position,b=_<-3.5?0:_<-.79?1:_<1.48?v<.28?2:3:_<4?4:5,T=l[b],w=[b,Math.round(8*n.day.value),Math.round(8*n.dusk.value),...Object.values(d.lights),...Object.values(d.lamps),d.monitors,d.hues.L,d.hues.R,...d.candles.list.map(C=>C.on),d.screens.getMode(),d.projector,...d.drawers,d.lift,d.fridge,d.freezer,d.shower,d.bathDoor,d.closetL,d.closetR,...Object.values(d.blinds)].join("/");if(p!==w&&(u=0,p=w,g=m,(!d.anyLight()||f!==T)&&(n.capture.value=0)),!u){if(h===w){n.capture.value=1;return}if(m-g<(x?.29:.09))return;f=T,c.position.set(...f.slice(4)),c.updateMatrixWorld(!0)}let E=n.capture.value;n.capture.value=0,a.texture.generateMipmaps=u===5,s.setRenderTarget(a,u),s.render(e,c.children[u]),s.setRenderTarget(null),n.capture.value=E,++u===6&&([o,a]=[a,o],n.roomImage.value=o.texture,n.capture.value=1,n.origin.value.copy(c.position),n.bounds.value.set(...f.slice(0,4)),u=0,x=!0,h=p)}}var p_=[["x",-.8,-1.41,.29],["x",1.51,-1.32,.29],["z",.28,-.73,-.6],["z",.28,.04,1.46],["x",4,-1.42,.42],["x",4,1.22,1.7],["x",4.6,-1,.42],["z",.4,4.06,4.53]],m_=[[-6.16,-.96,-.32,1.12],[-6.16,.53,1.23,.85],[7.81,-1.04,-.34,.85],[7.81,.44,1.14,.85]].map(([s,e,t,n])=>new it(new z(s-.12,n-.05,e-.05),new z(s+.12,2.53,t+.05)));function x_(s,e,t){let{min:n,max:i}=s;for(let[r,o,a,c]of p_){let l=o-e[r];if(Math.abs(l)<t||(l>0?n[r]<=o:i[r]>=o))continue;let u=l/(n[r]-e[r]),h=l/(i[r]-e[r]),p=r==="x"?"z":"x",f=e[p],x=n[p]-f,g=i[p]-f;if(f+Math.min(x*u,x*h)<=a||f+Math.max(g*u,g*h)>=c)continue;let m=n.y-e.y,d=i.y-e.y;if(e.y+Math.min(m*u,m*h)>.01&&e.y+Math.max(d*u,d*h)<2.805)return!0}return!1}function g_(s){let{index:e,attributes:{position:t}}=s,n=e.count>9e4?3750:e.count,i=[],r=e.array,o=t.array;for(let a=0;a<e.count;a+=n){let c=Math.min(n,e.count-a),l=new it,{min:u,max:h}=l;for(let p=a;p<a+c;p++){let f=r[p]*3,x=o[f],g=o[f+1],m=o[f+2];u.x=Math.min(x,u.x),u.y=Math.min(g,u.y),u.z=Math.min(m,u.z),h.x=Math.max(x,h.x),h.y=Math.max(g,h.y),h.z=Math.max(m,h.z)}i.push({start:a,count:c,box:l.expandByScalar(.05)})}return i}function yd(s,e,t){let n=new jn,i=new Ie,r=[];for(let[p,f]of t.rooms)if(p!=="shell")for(let x of f.children){let g=x.geometry;if(!g?.index||g.groups.length||x.material.transparent||Array.isArray(x.material)||g.attributes.position.isInterleavedBufferAttribute||g.attributes.position.itemSize!==3)continue;let m=g_(g),d=()=>({ranges:m.map(()=>({start:0,count:0,materialIndex:0})),groups:[]});r.push({mesh:x,zone:p,parts:m,main:d(),nested:d(),all:g.groups,material:[x.material]})}let o=[];for(let[p,f]of t.groups)p.startsWith("mirror:")&&o.push({mesh:f,box:new it().setFromObject(f).expandByScalar(.04)});let a=[],c=[];function l(){for(let p of a)p.visible=!0;for(let p of c)p.mesh.material=p.material[0],p.mesh.geometry.groups=p.all;a.length=c.length=0}let u=s.onBeforeRender,h=s.onAfterRender;s.onBeforeRender=function(p,f,x,g){l(),u.call(this,p,f,x,g);let m=x===e,d=x.userData.reflection===!0;if(!m&&!d||f.overrideMaterial)return;let _=x.position,v=x.projectionMatrix;n.setFromProjectionMatrix(i.multiplyMatrices(v,x.matrixWorldInverse),p.coordinateSystem);let b=m?.035+e.near*Math.hypot(1,1/v.elements[0],1/v.elements[5]):0,T=m?E=>n.intersectsBox(E)&&!x_(E,_,b):E=>n.intersectsBox(E),w=!m||_.x<-6.15+b||_.x>7.8-b||_.y<b||_.y>2.81-b||_.z<-1.35||_.z>1.63||m_.some(T);if(m)for(let E of o)E.mesh.visible&&!T(E.box)&&(E.mesh.visible=!1,a.push(E.mesh));for(let E of r){let{mesh:C,zone:A,parts:M}=E;if(!C.visible)continue;let{ranges:I,groups:F}=m?E.main:E.nested;if(F.length=0,A!=="outside"||w){let D=null;for(let N of M)T(N.box)&&((!D||N.start-D.start-D.count>3750)&&(D=I[F.length],D.start=N.start,D.count=0,F.push(D)),D.count=N.start+N.count-D.start)}F.length?(F.length>1||F[0].count!==C.geometry.index.count)&&(C.geometry.groups=F,C.material=E.material,c.push(E)):(C.visible=!1,a.push(C))}},s.onAfterRender=function(p,f,x){l(),h.call(this,p,f,x)}}var bd=.0025000000000000005,ys=1/60,{max:on,min:an,abs:su,round:Ai,floor:ru,sqrt:v_}=Math;function __(s,e){if(s<-6.155||s>7.804)return 3;if(s<-.85){let t=an(1,on(0,(s+2.22)/.84)),n=s<-4.69?-1.343:s<-3.5?-.92:-1.333;return e<n||e>1.604-.342*t*t*(3-2*t)?3:s<-5.81&&e>-.28&&e<.6?.685:s>=-3.5&&e<-.68?s<-2.86?1.84:s>=-2.55&&s<-1.8?.965:.94:s>-1.47&&e<.34?.94:0}return s<1.54?e>1.262?3:e>.31?0:e>.24?s>-.58&&s<.01?.0165:3:e<-1.2||s<-.71||s>1.41?3:s>=.677?.4805:s>-.074&&s<.61&&e<-.68?.843:s>-.51&&s<-.09&&e<-.46?e<-.94?.84:.44:.004:s<3.96?e>1.262||e<-1.349?3:s<1.93&&e>-.71&&e<.32?.99:0:s<4.04?e>.44&&e<1.2?.008:3:e>1.628||e<(s<4.65?.44:s<7.56?-.918:-1.12)?3:s<4.61&&e>1.24?.54:s>4.66&&s<5.1&&e>1.36?.465:s>5.17&&s<5.67&&e>1.18?.58:0}function Md(){let s=()=>new Float32Array(19596),e=s(),t=s(),n=s(),i=s(),r=s(),o=s(),a=s(),c=[],l=[],u=[],h=[],p=Ai((.25- -1.45)/.05);for(let D=0,N=0;D<69;D++)for(let V=0;V<284;V++,N++)if(e[N]=__(-6.25+V*.05,-1.45+D*.05),e[N]!==3&&(c.push(N),e[N-1]<3&&l.push(N-1),e[N-284]<3)){let P=-6.25+V*.05;(D===p+1&&P>-.58&&P<.01?h:u).push(N-284)}let f=Uint16Array.from(c),x=Uint16Array.from(l),g=Uint16Array.from(u),m=Uint16Array.from(h),d=s(),_=0,v=!1,b=!1;function T(){_=0,v=b=!1,t.set(e);for(let D of[n,i,o,a,r,d])D.fill(0)}T();function w(D,N,V){if(!(V>0))return;let P=Ai((D- -6.25)/.05),k=Ai((N- -1.45)/.05);if(P<0||k<0||P>=284||k>=69)return;let B=k*284+P;if(e[B]===3)return;let H=0;for(let Y=0;Y<2;Y++)for(let q=-4;q<=4;q++)for(let ie=-4;ie<=4;ie++){let oe=17-ie*ie-q*q,ne=B+q*284+ie;oe<=0||!(e[ne]<=e[B]+.002)||(Y?d[ne]+=V*oe/(bd*H):H+=oe)}v=b=!0}function E(D,N,V){let P=Ai((D- -6.25)/.05),k=Ai((N- -1.45)/.05);if(!v||!(V>0)||P<0||k<0||P>=284||k>=69)return 0;let B=e[k*284+P],H=0;for(let Y=0;Y<2;Y++)for(let q=-3;q<=3;q++)for(let ie=-3;ie<=3;ie++){let oe=(k+q)*284+P+ie;if(ie*ie+q*q>9||!(e[oe]<3))continue;let ne=t[oe]-on(B,e[oe]);ne<=0||(Y?t[oe]-=ne*an(1,V/H):H+=ne*bd)}return an(H,V)}function C(D,N,V){for(let P=0;P<D.length;P++){let k=D[P],B=k+N,H=t[k],Y=t[B],q=on(e[k],e[B]),ie=on(H,Y)-q;if(ie<=0){V[k]=0;continue}let oe=H-Y,ne=V[k]*.993+9.81*ys/.05*an(.25,ie)*oe;ne=an(on(0,H-q)*.74,on(-on(0,Y-q)*.74,ne)),V[k]=ne;let te=ys/.05*ne;r[k]-=te,r[B]+=te}}function A(D){let N=an(1,su(D)/1.52);for(let V=0;V<m.length;V++){let P=m[V],k=P+284,B=t[P]-t[k],H=on(t[P],t[k])-e[P],Y=an(H,.022+.018*H+.12*on(0,H-1.6)),q=Math.sign(B)*an(su(B)*.74,.74*Y*v_(19.62*su(B))),ie=a[P]*.993+9.81*ys/.05*an(.25,H)*B,oe=q+(ie-q)*N,ne=an(.74*(t[P]-e[P]),on(-.74*(t[k]-e[k]),oe));a[P]=ne,r[P]-=ne*ys/.05,r[k]+=ne*ys/.05}}function M(D,N=0){if(!v)return;_+=3*an(D,.25);let V=ru(_/ys);if(V){_-=V*ys;for(let P=0;P<V;P++){C(x,1,o),C(g,284,a),A(N);for(let k=0;k<f.length;k++){let B=f[k],H=b?d[B]/V:0;t[B]=an(2.65,on(e[B],t[B]+r[B]+H)),r[B]=0}}b&&(d.fill(0),b=!1);for(let P=0;P<f.length;P++){let k=f[P],B=t[k]-e[k],H=B>0?.5/on(.005,B):0;n[k]=(o[k]+o[k-1])*H,i[k]=(a[k]+a[k-284])*H}}}function I(D,N,V){let P=(D- -6.25)/.05,k=(N- -1.45)/.05,B=ru(P),H=ru(k),Y=0,q=0,ie=0,oe=0,ne=0;if(v&&B>=0&&H>=0&&B<283&&H<68)for(let te=0;te<2;te++)for(let Z=0;Z<2;Z++){let Q=(H+te)*284+B+Z;if(t[Q]<=e[Q])continue;let le=(Z?P-B:1-P+B)*(te?k-H:1-k+H);Y+=le,q+=t[Q]*le,ne+=(t[Q]-e[Q])*le,ie+=n[Q]*le,oe+=i[Q]*le}return V.level=Y?q/Y:0,V.depth=Y?ne/Y:0,V.vx=Y?ie/Y:0,V.vz=Y?oe/Y:0,V}function F(D,N,V){if(!v)return;let P=(D- -6.25)/.05,k=(N- -1.45)/.05;for(let B=on(0,Ai(k)-3);B<=an(67,Ai(k)+3);B++)for(let H=on(0,Ai(P)-3);H<=an(282,Ai(P)+3);H++){let Y=B*284+H,q=an(.25,t[Y]-e[Y]);if(q<=0)continue;let ie=H-P,oe=B-k,ne=q*V*on(0,1-(ie*ie+oe*oe)/9);e[Y+1]<3&&(o[Y]+=ne*(ie+.5)),e[Y+284]<3&&(a[Y]+=ne*(oe+.5))}}return{nx:284,nz:69,step:.05,x0:-6.25,z0:-1.45,bed:e,level:t,vx:n,vz:i,add:w,remove:E,update:M,reset:T,sample:I,disturb:F,get wet(){return v}}}var Ei=class s extends Ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new wt;let n=this,i=t.color!==void 0?new Pe(t.color):new Pe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new fn,h=new z,p=new z,f=new z,x=new Ie,g=new z(0,0,-1),m=new qe,d=new z,_=new z,v=new qe,b=new Ie,T=this.camera,w=new Yt(r,o,{samples:l,type:Hn}),E=new st({name:c.name!==void 0?c.name:"unspecified",uniforms:ur.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=i,E.uniforms.textureMatrix.value=b,this.material=E,this.onBeforeRender=function(C,A,M){if(p.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),d.subVectors(p,f),d.dot(h)>0===!0&&this.forceUpdate===!1)return;d.reflect(h).negate(),d.add(p),x.extractRotation(M.matrixWorld),g.set(0,0,-1),g.applyMatrix4(x),g.add(f),_.subVectors(p,g),_.reflect(h).negate(),_.add(p),T.position.copy(d),T.up.set(0,1,0),T.up.applyMatrix4(x),T.up.reflect(h),T.lookAt(_),T.far=M.far,T.updateMatrixWorld(),T.projectionMatrix.copy(M.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(T.projectionMatrix),b.multiply(T.matrixWorldInverse),b.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,p),u.applyMatrix4(T.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=T.projectionMatrix;v.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],v.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],v.z=-1,v.w=(1+F.elements[10])/F.elements[14],m.multiplyScalar(2/m.dot(v)),F.elements[2]=m.x,F.elements[6]=m.y,F.elements[10]=m.z+1-a,F.elements[14]=m.w,n.visible=!1;let D=C.getRenderTarget(),N=C.xr.enabled,V=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(w),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(A,T),C.xr.enabled=N,C.shadowMap.autoUpdate=V,C.setRenderTarget(D);let P=M.viewport;P!==void 0&&C.state.viewport(P),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Ei.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var y_=`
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
`,b_=`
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
`;function Sd(s,e,t,n,i,r){let{nx:o,nz:a,step:c,x0:l,z0:u,bed:h,level:p,vx:f,vz:x}=t,g=new Mn(c*(o-1),c*(a-1),o-1,a-1);g.rotateX(-Math.PI/2).translate(l+c*(o-1)/2,0,u+c*(a-1)/2),g.setAttribute("depth",new We(new Float32Array(o*a),1)),g.setAttribute("current",new We(new Float32Array(o*a*2),2));let{position:m,normal:d,depth:_,current:v}=g.attributes,b=Math.round((.25-u)/c)*o;for(let k=0;k<o;k++){let B=m.getX(k);B<-.62||B>.04||(m.setZ(b+k,.261),m.setZ(b+o+k,.281))}for(let k of[m,d,_,v])k.setUsage(Ft);g.computeBoundingSphere(),g.boundingSphere.radius+=2.75;let T=new ki(new Float32Array(o*a),o,a,cr,mn);n.floodMap.value=T,n.floodGrid.value.set(l,u,1/c,0);let w=new Ei(new Mn(1,1),{textureWidth:r?336:688,textureHeight:r?452:432,multisample:0,clipBias:2e-4});w.rotation.x=-Math.PI/2,w.camera.userData.reflection=!0;let E={clock:n.time,light:{value:1},hasScene:{value:0},backgroundImage:{value:null},planar:{value:0},projection:{value:new Ie},reflectionMap:{value:w.getRenderTarget().texture}},C=new st({uniforms:E,vertexShader:y_,fragmentShader:b_,side:Tt,transparent:!0,depthWrite:!1});C.forceSinglePass=!0;let A=new Ke(g,C);A.renderOrder=-3,A.visible=!1,s.add(A);let M=-100,I=0,F=[-1,1,-o,o],D=new Ie,N={};A.onBeforeRender=(k,B,H)=>{if(E.planar.value=E.hasScene.value=0,!(H!==e||k.getRenderTarget())){if(I>.003&&Math.abs(I-H.position.y)>.035){let Y=I>H.position.y?Math.PI/2:-Math.PI/2,q=n.time.value;(w.rotation.x!==Y||q-M>(r?.091:.041)||Math.abs(I-w.position.y)>.055)&&(M=q,A.visible=!1,w.rotation.x=Y,w.position.y=I,w.updateMatrixWorld(),w.onBeforeRender(k,B,H),A.visible=!0,D.copy(w.matrixWorld).invert(),E.projection.value.multiplyMatrices(w.material.uniforms.textureMatrix.value,D)),E.planar.value=1}i(k,H,E)}};let V=M_(s);function P(k,B,H){if(E.light.value=H,A.visible=t.wet,n.floodGrid.value.w=+t.wet,!t.wet)return M=-100,n.submerged.value=0,I=0,V.reset(),0;let Y=e.position;t.sample(Y.x,Y.z,N),I=N.level;let q=yt.smoothstep(I-Y.y,-.03,.074);n.submerged.value=q,V.update(k,B,Y,I,q,H);let ie=T.image.data;for(let oe=0;oe<p.length;oe++){let ne=p[oe],te=ne-h[oe];if(te<1e-5&&(ne=0,h[oe]>.005))for(let Z=0;Z<4;Z++){let Q=oe+F[Z];if(p[Q]>h[Q]+1e-5){ne=p[Q],te=ne-h[Q];break}}ie[oe]=ne,m.array[oe*3+1]=ne+.0019,_.array[oe]=te,v.array[2*oe]=f[oe],v.array[2*oe+1]=x[oe]}for(let oe=0;oe<ie.length;oe++){let ne=ie[oe];d.array[3*oe]=((ie[oe-1]||ne)-(ie[oe+1]||ne))/(2*c),d.array[3*oe+2]=((ie[oe-o]||ne)-(ie[oe+o]||ne))/(2*c)}return T.needsUpdate=m.needsUpdate=d.needsUpdate=_.needsUpdate=v.needsUpdate=!0,q}return P}function M_(s){let t=new Float32Array(1680),n=new ct,i=new We(t,3);n.setAttribute("position",i);let r=new st({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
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
      }`}),o=new bn(n,r);return o.frustumCulled=!1,o.visible=!1,s.add(o),{reset(){o.visible=!1},update(a,c,l,u,h,p){if(o.visible=h>0,!!o.visible){r.uniforms.strength.value=h*Math.sqrt(p);for(let f=0;f<560;f++){let x=f*2.39996,g=3.1*Math.sqrt(f*.7864%1),m=l.x+g*Math.sin(x)+.026*Math.sin(f+2*c),d=l.z+g*Math.cos(x),_=u-((f*.763-c*(.18+.09*Math.sin(x)))%3+3)%3;i.setXYZ(f,m,_,d)}i.needsUpdate=!0}}}}function Td(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ct,l=0;for(let u=0;u<s.length;++u){let h=s[u],p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let p=0;p<s.length;++p){let f=s[p].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+u);u+=s[p].attributes.position.count}c.setIndex(h)}for(let u in r){let h=wd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<h;++p){let f=[];for(let g=0;g<o[u].length;++g)f.push(o[u][g][p]);let x=wd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function wd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new We(o,t,n),c=0;for(let l=0;l<s.length;++l){let u=s[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let p=0,f=u.count;p<f;p++)for(let x=0;x<t;x++){let g=u.getComponent(p,x);a.setComponent(p+h,x,g)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function ou(s,e){if(e===Nl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===lr||e===xo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===lr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var{sin:En,cos:bs,atan2:Ad,hypot:Ed,exp:S_,max:cu,PI:_o}=Math,{damp:Cd,clamp:Rd}=yt,au=z;function w_(){let i=[];function r(f,x,g,m,d,_,v,b=0,T=0,w=0,E=null,C=12){let A=new cs(1,C,C/2),M=A.attributes.position,I=new Pe(f),F=new We(new Float32Array(M.count*3),3);for(let D=0;D<M.count;D++){let N=M.getX(D),V=M.getY(D),P=M.getZ(D),k=.86+.14*V;F.setXYZ(D,I.r*k,I.g*k,I.b*k),E&&M.setXYZ(D,...E(N,V,P))}E&&A.computeVertexNormals(),A.setAttribute("color",F),A.scale(d,_,v).rotateX(b).rotateY(T).rotateZ(w).translate(x,g,m),i.push(A)}function o(){let f=Td(i);return i.length=0,f.scale(.001,.001,.001)}r(16766242,0,2,-8,49,41,69,0,0,0,(f,x,g)=>{let m=cu(0,-g)**5;return[f*(1-.31*m),x*(1-.24*m)+m*.86,g-.09*m]},28);for(let f of[-1,1]){r(16756490,40*f,8,-15,11,19,35,.22,-.16*f),r(16768829,42*f,10,-14,11,18,34,.22,-.16*f,0,null,20);for(let x=0;x<3;x++)r(16767518,48*f,4+5*x,-19-x*4,5,5,19,.12+.1*x,-.11*f)}let a=o();r(16766242,0,26,1,40,39,39,0,0,0,(f,x,g)=>[f*(1-.07*x),x,g],28);for(let f of[-1,1])r(16753451,27*f,18,27,8,4,2,0,f*.76),r(2233895,21*f,32,33,5,6.4,3,0,f*.61,0,null,16),r(16775659,21*f-1,34,36,1.5,1.6,1.3);r(16736531,0,20,43,23,6.8,16,0,0,0,(f,x,g)=>[f,x+.42*f*f+.21*g*g,g],20);for(let f of[-1,1])r(11419153,f*6,26,46,1.4,.8,1.9);r(9384477,0,16.7,43,21,1.9,15);let c=o();r(16741396,0,13,43,20,4.3,14,-.04,0,0,null,18);let l=o();r(1848926,1,59,-1,31,6,32,.08,0,.17),r(16776435,0,65,-2,32,10,32,.08,0,.17),r(1451843,0,58,28,24,2.1,12,.09,0,.17),r(16756490,0,63,29,4.5,4.5,2);let u=o();for(let f of[-1,1])r(2233895,22*f,32,35,19,14,4,0,.53*f),r(2504009,23*f,32,38,15,11,3,0,.53*f),r(7577005,21*f,36,41,9,1.5,1,0,.52*f,.28),r(2233895,39*f,34,9,2.3,2.4,23,.12,-.04*f);r(2233895,0,34,42,10,2.1,2.3);let h=o();for(let f=0;f<6;f++)r(16776693,28+8*bs(f*_o/3),51+8*En(f*_o/3),16,6,6,4,0,.77);r(16736531,30,53,20,5,5,4);let p=o();return{body:a,head:c,bill:l,hat:u,shades:h,flower:p}}var pr=[1,.71,.64,.93,.8,1,.77],T_=[[-1.78,.14,.055,-.87],[.35,-.32,.055,-.43],[-2.21,.36,.105,.48],[-.29,.77,.125,-1.7],[-3.71,.19,.15,1.1],[2.15,.65,.17,-1.4],[5.1,.43,.19,-1.2]];function Id(s,e,t,n=[]){let i=[],r=new kt({vertexColors:!0,roughness:.29}),o=Object.values(w_()).map(P=>{let k=new Vn(P,r,pr.length);return k.count=0,k.frustumCulled=!1,k.visible=!1,k.instanceMatrix.setUsage(Ft),s.add(k),k}),[a,c,l,u,h,p]=o,f=[u,null,p,h,null,u,h],x=new lt,g=new lt,m=new lt;x.add(g),g.add(m),g.position.set(0,.032,.023);let d={},_={},v=new au,b=new ht,T=new Set,w=s.getObjectByName("bathDoor"),E=0;function C(P,k,B,H){if(e.sample(P,B,_),_.depth<.025||Math.abs(_.level-k)>.14)return!1;for(let Y of n)if(Y.max.y>k-.02&&Y.min.y<k+.11&&P>Y.min.x-H&&P<Y.max.x+H&&B>Y.min.z-H&&B<Y.max.z+H)return!1;return!0}function A(P){for(let k of T_){if(T.has(k))continue;let[B,H,Y,q]=k;if(e.sample(B,H,d),!(d.depth<Y||!C(B,d.level,H,.075))){T.add(k),i.push({p:new au(B,d.level-.073,H),v:new au(0,.9,0),yaw:q,heading:q,turn:P+1.1,splash:P,quack:0}),E=P+1.4,e.disturb(B,H,.13);break}}}function M(P,k,B,H){let{p:Y,v:q}=P,ie=.083*pr[k];e.sample(Y.x,Y.z,d),B>=P.turn&&(P.heading+=1.72*En(B*2.3+k*7),P.turn=B+1.9+.8*bs(k+B)),P.answer&&B>=P.answer&&(P.answer=0,D(P,.84));let oe=.081+.033*En(B*6+k)+.17*P.quack,ne=En(P.heading)*oe+Rd(d.vx,-.48,.48),te=bs(P.heading)*oe+Rd(d.vz,-.48,.48);for(let le of i){if(P===le)continue;let _e=Y.x-le.p.x,xe=Y.z-le.p.z,Le=cu(.001,Ed(_e,xe));Le<.23&&(ne+=_e/Le*(.23-Le)*1.9,te+=xe/Le*(.23-Le)*1.9)}q.x=Cd(q.x,ne,3,H),q.z=Cd(q.z,te,3,H);let Z=d.level,Q=(Z-Y.y)*135-13*q.y;if(q.y+=Q*H,Y.y+=q.y*H,C(Y.x+q.x*H,Z,Y.z,ie)?Y.x+=q.x*H:(q.x*=-.65,P.heading=-P.heading),C(Y.x,Z,Y.z+q.z*H,ie)?Y.z+=q.z*H:(q.z*=-.65,P.heading=_o-P.heading),w&&Z<2.1){let le=bs(w.rotation.y),_e=En(w.rotation.y),xe=Y.x-w.position.x,Le=Y.z-w.position.z,je=le*xe-_e*Le,Be=_e*xe+le*Le-.019,ae=ie+.029-Math.abs(Be);if(je>-ie&&je<.572+ie&&ae>0){let L=Be<0?-1:1;Y.x+=_e*ae*L,Y.z+=le*ae*L,P.heading=w.rotation.y+(L>0?0:_o)}}if(Ed(q.x,q.z)>.016){let le=Ad(q.x,q.z)-P.yaw;P.yaw+=Ad(En(le),bs(le))*(1-S_(-4*H))}B>P.splash&&(e.disturb(Y.x-ie*.7*En(P.yaw),Y.z-ie*.7*bs(P.yaw),.035),P.splash=B+.32),P.quack=cu(0,P.quack-H*1.85)}function I(P,k){if(e.wet){i.length<pr.length&&P>=E&&A(P);for(let B of o)B.count=0;for(let[B,H]of i.entries()){M(H,B,P,k);let Y=P*3.7+B*1.7,q=H.quack*En(H.quack*_o*4);x.position.copy(H.p),x.position.y+=.004*En(Y),x.scale.setScalar(pr[B]),x.rotation.set(-H.v.y*.25+.062*En(Y*.9),H.yaw,.09*En(Y)+.26*q,"YXZ"),g.rotation.set(-.24*q,.29*En(Y*.62),.08*bs(Y*.74)),m.position.y=-.012*Math.abs(q),x.updateMatrixWorld(),a.setMatrixAt(a.count++,x.matrixWorld),c.setMatrixAt(c.count++,g.matrixWorld),l.setMatrixAt(l.count++,m.matrixWorld);let ie=f[B];ie&&ie.setMatrixAt(ie.count++,g.matrixWorld)}for(let B of o)B.visible=B.count>0,B.visible&&(B.instanceMatrix.needsUpdate=!0)}}function F(P,k){let B=-1;for(let[H,Y]of i.entries()){if(b.center.copy(Y.p),b.center.y+=.034*pr[H],b.radius=.082*pr[H],!P.intersectSphere(b,v))continue;let q=v.distanceTo(P.origin);q<k&&(B=H,k=q)}return B}function D(P,k){P.quack=1,P.v.y=1.29*k,P.heading+=.74,e.disturb(P.p.x,P.p.z,.32*k),t("duck",P.p)}function N(P,k){let B=i[P];if(!B)return;D(B,1),B.answer=0;let H=.31;for(let Y of i)Y===B||Y.p.distanceTo(B.p)>2.7||(Y.answer=k+H,H+=.23)}function V(){i.length=0,T.clear(),E=0;for(let P of o)P.visible=!1,P.count=0}return{update:I,reset:V,pick:F,activate:N}}var Rn={kitchen:{x:-1.15,z:.07,drain:[-1.15,.754,.07],outlet:[-1.124,1.074,.063],sections:[[.743,.213,.203,0],[.918,.213,.203,0],[.94,.22,.21,0]],flow:27e-5,speed:8,radius:.016,spacing:.009},bath:{x:.267,z:-.9,drain:[.267,.71,-.9],outlet:[.267,.912,-.907],sections:[[.702,.022,.022,1],[.706,.076,.054,.86],[.717,.155,.098,.53],[.729,.19,.121,.53],[.75,.218,.135,.53],[.782,.234,.146,.53],[.83,.246,.157,.53],[.839,.25,.162,.53],[.843,.26,.169,.38]],flow:18e-5,speed:7,radius:.014,spacing:.0085},tub:{x:1.0435,z:-.476,drain:[1.05,.1595,-1.013],outlet:[1.05,.573,-1.003],sections:[[.1525,.2925,.6305,0],[.4805,.2925,.6305,0]],flow:45e-5,speed:22,radius:.022,spacing:.014}},{min:si,max:mr,sqrt:A_,abs:Pd,exp:Ld,PI:Dd}=Math,Cn=1/120,Ud=9.81;function E_(s,e,t){let n=0,i=s[0][0];for(let[r,o,a,c]of s){let l=c?((e/o)**(2/c)+(t/a)**(2/c))**(c/2):mr(e/o,t/a);if(l<=1)return n?i+(r-i)*(n-1)/(n-l||1):r;n=l,i=r}return i}function Nd(s){let e=Rn[s],{x:t,z:n,sections:i,spacing:r}=e,[o,a,c]=i.at(-1),l=i[0][0],u=2*Math.ceil(a/r)+1,h=2*Math.ceil(c/r)+1,p=u*h,f=2*a/(u-1),x=2*c/(h-1),g=new Float32Array(p),m=new Float32Array(p),d=new Float32Array(p),_=t-a,v=n-c;for(let P=0;P<h;P++)for(let k=0;k<u;k++)g[k+P*u]=E_(i,Pd(k*f-a),Pd(P*x-c));let b=[0],T=[l],w=0;for(let P=0;P<i.length;P++){let[k,B,H,Y]=i[P],q=4;if(Y){q=0;let oe=B,ne=0;for(let te=1;te<=12;te++){let Z=te*Dd/24,Q=B*Math.cos(Z)**Y,le=H*Math.sin(Z)**Y;q+=2*(oe-Q)*(ne+le)/(B*H),oe=Q,ne=le}}let ie=q*B*H;P&&(b.push(b[P-1]+(w+ie)*.5*(k-T[P-1])),T.push(k)),w=ie}let E=b.at(-1),C={kind:s,nx:u,nz:h,ground:g,h:m,dx:f,dz:x,left:_,back:v,rim:o,floor:l,full:E,reset:I,tick:V,impact:D,open:!1},A=0,M=0;function I(){A=M=0,d.fill(0),m.fill(0),Object.assign(C,{volume:0,level:l,open:!1,outflow:0,spill:0,active:!1})}I();function F(P,k){let B=C.volume+P*k,H=mr(0,C.level-l),Y=C.open?.62*Dd*e.radius**2*A_(2*Ud*H):0,q=si(B,P*e.speed*Y);C.outflow=q/P;let ie=B-q;C.spill=mr(0,ie-E)/P,C.volume=si(E,ie);let oe=1;for(;b[oe]<C.volume;)oe++;C.level=T[oe-1]+(T[oe]-T[oe-1])*(C.volume-b[oe-1])/(b[oe]-b[oe-1])}function D(P,k,B,H){let Y=(P-_)/f,q=(k-v)/x;if(C.volume===0)return;let ie=Math.ceil(2.6*H/si(f,x)),oe=mr(0,Math.floor(Y)-ie),ne=si(u-1,Math.ceil(Y)+ie),te=mr(0,Math.floor(q)-ie),Z=si(h-1,Math.ceil(q)+ie),Q=0,le=0;for(let _e=te;_e<=Z;_e++)for(let xe=oe;xe<=ne;xe++){let Le=xe+_e*u;if(g[Le]>=C.level)continue;let je=(((xe-Y)*f)**2+((_e-q)*x)**2)/(H*H),Be=(je-1)*Ld(-je)*B;Q+=Be,d[Le]+=Be,le++}if(le)for(let _e=te;_e<=Z;_e++)for(let xe=oe;xe<=ne;xe++){let Le=xe+_e*u;g[Le]<C.level&&(d[Le]-=Q/le)}M=0}function N(){let P=C.level,k=si(Ud*(P-l),.44*(si(f,x)/Cn)**2),B=k*Cn/(f*f),H=k*Cn/(x*x),Y=Ld(-Cn*(s==="tub"?2.3:3.8)),q=0,ie=0;for(let ne=0,te=0;ne<h;ne++)for(let Z=0;Z<u;Z++,te++){if(g[te]>=P){d[te]=m[te]=0;continue}let Q=m[te],le=Z&&g[te-1]<P?m[te-1]:Q,_e=Z<u-1&&g[te+1]<P?m[te+1]:Q,xe=ne&&g[te-u]<P?m[te-u]:Q,Le=ne<h-1&&g[te+u]<P?m[te+u]:Q;d[te]=(d[te]+B*(le+_e-2*Q)+H*(xe+Le-2*Q))*Y,q+=Q+d[te]*Cn,ie++}let oe=ie?q/ie:0;for(let ne=0;ne<p;ne++)if(g[ne]<P){let te=si(.014,.87*(P-g[ne]));m[ne]=si(te,mr(-te,m[ne]+d[ne]*Cn-oe))}}function V(P,k){A+=si(P,.25);let B=0,H=0;for(;A>=Cn;)F(Cn,k),B+=C.spill*Cn,C.volume>0&&M<4?(N(),M+=Cn):C.active&&(d.fill(0),m.fill(0)),C.active=C.volume>0&&M<4,A-=Cn,H+=Cn;H&&(C.spill=B/H)}return C}function Fd(s){let e=new Ve,t,n;return(i,r,o)=>{o.hasScene.value=0,!(r!==s||i.getRenderTarget()||o.center&&r.position.distanceToSquared(o.center.value)>8)&&(n!==o.clock.value&&(i.getDrawingBufferSize(e),(!t||t.image.width!==e.x||t.image.height!==e.y)&&(t?.dispose(),t=new jr(e.x,e.y),t.minFilter=t.magFilter=Mt),i.state.activeTexture(i.getContext().TEXTURE0),i.copyFramebufferToTexture(t),n=o.clock.value),o.backgroundImage.value=t,o.hasScene.value=1)}}var C_=`
  attribute float bed;
  varying vec3 world,up;
  varying float depth;
  void main(){
    world=position;
    depth=world.y-bed;
    up=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,R_=`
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
`;function Od(s,e,t,n){let{nx:i,nz:r,dx:o,dz:a,left:c,back:l,ground:u,h,kind:p}=e,{x:f,z:x,sections:g,drain:m,outlet:d}=Rn[p],[,_,v]=g.at(-1),b=new Mn(_*2,v*2,i-1,r-1);b.rotateX(-Math.PI/2).translate(f,e.floor,x),b.setAttribute("bed",new We(u,1));let{position:T,normal:w}=b.attributes;T.setUsage(Ft),w.setUsage(Ft);let E=new z(f,(e.rim+e.floor)/2,x);b.boundingSphere=new ht(E,Math.hypot(_,v,E.y-e.floor)+.025);let C={center:{value:E},halfSize:{value:new Ve(_,v)},bulb:{value:p==="kitchen"?new z(-1.18,1.44,.22):new z(.26,2.06,-1.05)},jet:{value:new Ve(d[0],d[2])},drain:{value:new Ve(m[0],m[2])},clock:t.time,roomImage:t.roomImage,capture:t.capture,bounds:t.bounds,origin:t.origin,backgroundImage:{value:null},hasScene:{value:0},light:{value:1},flow:{value:0},suction:{value:0},opacity:{value:0}},A=new st({uniforms:C,vertexShader:C_,fragmentShader:R_,transparent:!0,depthWrite:!1}),M=new Ke(b,A);M.visible=!1,M.renderOrder=-4,M.onBeforeRender=(D,N,V)=>n(D,V,C),s.add(M);let I=-1,F=!1;return(D,N,V)=>{let{level:P,volume:k,active:B,outflow:H}=e;if(M.visible=k>0&&!V,!k){I=-1;return}C.opacity.value=yt.smoothstep(P-e.floor,0,.004),C.light.value=D,C.flow.value=N;let Y=Math.min(1,H/(p==="tub"?.018:.004));if(C.suction.value=Y,!B&&!F&&I===P&&Y===0)return;F=B||Y>0,I=P;for(let ie=0,oe=0;ie<r;ie++)for(let ne=0;ne<i;ne++,oe++){let te=(c+o*ne-m[0])**2+(l+a*ie-m[2])**2,Z=Y*.018/(1+te*1200);T.setY(oe,P+h[oe]-Z)}let q=T.array;for(let ie=0,oe=1;ie<r;ie++)for(let ne=0;ne<i;ne++,oe+=3){let te=(q[ne>0?oe-3:oe]-q[ne<i-1?oe+3:oe])/(2*o),Z=(q[ie>0?oe-3*i:oe]-q[ie<r-1?oe+3*i:oe])/(2*a);w.setXYZ((oe-1)/3,te,1,Z)}w.needsUpdate=T.needsUpdate=!0}}var{min:xr,max:gr,sin:Wn,cos:vr,sqrt:lu}=Math,I_={kitchen:[-1.48,.94,.07,.117,.353,.0022],bath:[.267,.843,-.677,.071,.314,.0011],tub:[.677,.4805,-.147,.081,.407,.01]},P_=`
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
`;function L_(s){return{light:{value:0},time:{value:0},capture:s?.capture||{value:0},roomImage:s?.roomImage||{value:null},origin:s?.origin||{value:new z},bounds:s?.bounds||{value:new qe}}}function Bd(s,e,t,n){let[i,r,o,a,c,l]=I_[e],u=e==="bath",h={},p=e==="kitchen"?[-1.62,.07]:u?[.267,-.55]:[.53,-.147],f=e==="kitchen"?150:u?210:48,x=0,g=e==="kitchen"?.02:u?.006:.025,m=7,d=30,_=7,v=new ct,b=[],T=new We(new Float32Array(d*_*m*3),3);T.setUsage(Ft);let w=new We(new Float32Array(d*_*m*2),2),E=a/.37,C=[];for(let q=0;q<m;q++){let ie=.15+.28*Wn(q*2.41)**2,oe=(q-3)*c/m,ne=1.6*q,te=.032*Math.abs(q-3);C.push({velocity:ie,center:oe,offset:ne,delay:te});for(let Z=0;Z<d;Z++)for(let Q=0;Q<_;Q++){let le=(q*d+Z)*_+Q;w.setXY(le,Q/(_-1),Z/(d-1)),Q&&Z&&b.push(le-_-1,le-_,le,le-_-1,le,le-1)}}v.setIndex(b),v.setAttribute("position",T),v.setAttribute("uv",w),v.boundingSphere=new ht(new z(i,r/2,o),.65);let A=new st({transparent:!0,depthWrite:!1,side:Tt,uniforms:L_(t),vertexShader:`
      varying vec3 p;
      varying vec2 coord;
      void main(){
        p=position;
        coord=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:P_+`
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
      }`});A.forceSinglePass=!0;let M=new Ke(v,A);M.visible=!1,s.add(M);let I=new ct,F=new We(new Float32Array(m*64*6),3).setUsage(Ft);I.setAttribute("position",F),I.boundingSphere=v.boundingSphere;let D=new gi(I,new Kn({transparent:!0,opacity:.31,depthWrite:!1}));D.visible=!1,s.add(D);let N=new Float32Array(96),V=0,P=0,k=0;function B(q){let ie=gr(0,q*60-P),oe=Math.floor(ie),ne=(V+N.length-oe)%N.length;return N[ne]+(N[(ne+N.length-1)%N.length]-N[ne])*(ie-oe)}function H(q,ie,oe,ne){ie=xr(.1,gr(0,ie));let[te,Z]=p,Q=n.sample(te,Z,h).level,le=gr(g,xr(r,Q+.002)),_e=lu(2*(r-le)/9.81);x=oe>0?xr(6,x+ie):gr(0,x-ie);let xe=1+(f-1)*yt.smoothstep(x,1.25,5.4);if(Q>=r){n.add(te,Z,oe*xe*ie),M.visible=D.visible=!1,N.fill(0),k=0;return}if(oe>1e-8)k=1.25;else if(k<=0)return;for(k-=ie,P+=ie*60;P>=1;)V=(V+1)%N.length,N[V]=oe,P--;let Le=0,je=0,Be=!1;for(let{center:ae,offset:L,velocity:ye,delay:be}of C){let me=i+(u?ae:-ye*_e),de=o+(u?ye*_e:ae);for(let O=0;O<d;O++){let j=gr(0,(O-7)/(d-8)),$=_e*j,ee=E*xr(O/7,1)+$+be,fe=B(ee);fe>0&&(Be=!0);let ce=(q-ee)*13+L,Ce=xr(1,lu(fe/l)),Ae=.77+.29*Wn(L)+.19*vr(2.47*ce)+.17*Wn(ce),ge=c/m*Ce*(1+j*(Ae-1)+.11*Wn(ce))*(O<7?1.15:1/lu(1+4.5*j)),Ne=xr(0,O/7-1)*a+ye*$,ke=j*(.023*Wn(L+q*2.6-j*1.7)+.013*vr(ce*.42));for(let ue=0;ue<_;ue++){let De=fe>1e-8?ue/(_-1)-.5:0,X=.0018*vr(De*9+ce)+.0014*Wn(De*16+2*ce),we=ae+ge*De+ke,Me=Ne+j*(X+.009*Wn(ce*.27))-.006*De*De,Te=r+.0015+Ce*(.003+X)*(1-j)-4.905*$*$;T.setXYZ(Le++,i+(u?we:-Me),Te,o+(u?Me:we))}}let G=B(E+_e+be),W=.023*Wn(L+q*2.6-1.7)+.013*vr(((q-E-_e-be)*13+L)*.42),U=me+(u?W:0),S=de+(u?0:W);if(G>0){let O=1-_e/.44;n.add(U+(te-U)*O,S+(Z-S)*O,G*ie*xe/m)}for(let O=0;O<22;O++){let j=(q+.0763*O+L)%.24;if(B(E+_e+be+j)<l*.008)continue;let $=2.4*O+L,ee=.42+.68*Wn($*17)**2;if(!(j>2*ee/9.81))for(let fe=0;fe<2;fe++){let ce=j+fe*.007;F.setXYZ(je++,U+ce*.39*vr($),le+gr(0,ce*(ee-4.905*ce)),S+ce*.39*Wn($))}}let y=(q+.817*L)%.33;if(y<.23&&B(E+_e+be+y)>l*.06)for(let O=0;O<22;O++)for(let j=O;j<=O+1;j++){let $=j*Math.PI/11,ee=.008+.19*y;F.setXYZ(je++,me+ee*vr($),le+.002,de+ee*Wn($))}}M.visible=Be,Be&&(T.needsUpdate=!0,A.uniforms.light.value=ne,A.uniforms.time.value=q),D.visible=je>0,je&&(F.needsUpdate=!0,I.setDrawRange(0,je),D.material.color.setRGB(.85*ne,.94*ne,ne))}function Y(){N.fill(0),k=P=V=0,M.visible=D.visible=!1,x=0}return{update:H,reset:Y,destination:p}}var{sin:Ht,cos:In,sqrt:Mc,min:hu,max:zd,PI:kd}=Math,{smoothstep:Ms,clamp:D_,damp:Vd}=yt,yo=2*kd,Gd=(s,e)=>(Mc(e*e+19.62*s)-e)/9.81;function fu(s,e,t){let n=new ct,i=new We(new Float32Array(e*6),3).setUsage(Ft);n.setAttribute("position",i);let r=new gi(n,new Kn({transparent:!0,opacity:t,depthWrite:!1}));r.visible=!1,r.frustumCulled=!1,s.add(r);let o=0;return{point(a,c,l){i.setXYZ(o++,a,c,l)},ripple(a,c,l,u){for(let h=0;h<12;h++){let p=h*yo/12,f=(h+1)*yo/12;i.setXYZ(o++,a+u*In(p),c,l+u*Ht(p)),i.setXYZ(o++,a+u*In(f),c,l+u*Ht(f))}},draw(a){r.visible=o>0,o&&(n.setDrawRange(0,o),i.needsUpdate=!0,r.material.color.setRGB(a*.86,a*.95,a),o=0)}}}function U_(s,e){let t=fu(s,2e3,.38),n=Array.from({length:54},(l,u)=>{let h=u<18?1:.9*Mc((u-17)/36),p=u<18?u*yo/18:2.39996*u,f=h*In(p),x=h*Ht(p),g=1.953+x*.027,m=1.69-.41*x;return{x:1.05+.038*f,y:g,z:-.958+.027*x,vx:.435*f,vy:m,vz:1.53+.41*x}}),i=0,r=-10,o=!1,a=0,c=0;return(l,u,h,p,f)=>{if(p&&(i=a=0,r=-10,o=!1),u!==o&&(u?i=l:r=l,o=u),!u&&l-r>.85)return t.draw(h),0;let x=zd(e.level,.154,f),g=0;for(let m=0;m<n.length;m++){let d=n[m];if(d.y<=x){g+=+u;continue}d.end=Gd(d.y-x,d.vy),l>=i+d.end&&(u||l<r+d.end)&&(g++,l>=a&&m===c&&(e.impact(d.x+d.vx*d.end,d.z+d.vz*d.end,.24,.027),a=l+.012,c=(c+17)%n.length));for(let v=0;v<24;v++){let b=2.39996*v+m,T=(l+.618*m+(v+.21*Ht(b))*.027)%.648;if(T>l-i||!u&&T<l-r||T>d.end+.115)continue;let w=.017*Ht(89*(l-T)+b),E=T>d.end?.005:.008+.009*In(b)**2;for(let C=0;C<2;C++){let A=T+C*E,M=hu(A,d.end),I=A-M;t.point(d.x+(d.vx+w)*M+I*.44*Ht(b),d.y-M*(d.vy+4.905*M)+I*(.6-4.905*I),d.z+(d.vz+w)*M+I*.44*In(b))}}let _=(l+m*.107)%.28;x<.16&&m%2===0&&l-i>=d.end+_&&(u||l-r<=d.end+_)&&t.ripple(d.x+d.vx*d.end,x+.001,d.z+d.vz*d.end,.004+.15*_)}return t.draw(h),g/n.length}}function uu(s,e,t,n,i,r){let{outlet:[o,a,c],drain:l}=Rn[e.kind],u=1.07,h=new $n(1,1,1,12,32,!0),p=h.attributes.position.setUsage(Ft),f=new We(new Float32Array(3*p.count),3).setUsage(Ft);h.setAttribute("color",f);let x=new Ke(h,new tn({vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1}));x.position.set(o,a,c),x.visible=!1,h.boundingSphere=new ht(new z(0,(l[1]-a)/2,0),a-l[1]),s.add(x);let g=fu(s,100,.68),m=0,d=-10,_=!1,v=0;return(b,T,w,E,C,A)=>{C&&(m=v=0,d=-10,_=!1);let M=zd(l[1],e.level,A);if(t&&(t.rotation[n]=Vd(t.rotation[n],w?i:0,20,T)),w!==_&&(w?m=b:d=b,_=w),a<=M)return x.visible=!1,g.draw(E),+w;let I=Gd(a-M,u);if(!w&&b-d>I+.32)return x.visible=!1,g.draw(E),0;let F=w?0:b-d,D=hu(I,b-m);if(x.visible=F<D,x.visible){for(let V=0;V<=32;V++){let P=F+(D-F)*V/32,k=(b-P)*79,B=P*(u+4.905*P),H=r*Mc(u/(u+9.81*P));for(let Y=0;Y<=12;Y++){let q=Y*yo/12,ie=V*13+Y,oe=Ht(q*3+k)+.65*In(q*5-k*.79),ne=H*(1+.065*oe);p.setXYZ(ie,ne*Ht(q)+.003*P*Ht(k),-B,ne*In(q));let te=.44+.49*In(3*q+.28*oe)**6+.084*oe;f.setXYZ(ie,.69*te,.89*te,te)}}p.needsUpdate=f.needsUpdate=!0,x.material.color.setScalar(E)}let N=b>=m+I&&(w||b<d+I);if(N&&b>=v){let V=Mc(u*u+19.62*(a-M));e.impact(o+.004*Ht(43*b),c+.003*In(35*b),V*(.2+.086*Ht(b*23)),r*1.45+.008),v=b+.035+.012*Ht(b*41)}for(let V=0;V<48;V++){let P=2.39996*V,k=(b+.0957*V)%.241,B=.52+.58*Ht(11*V)**2;if(!(k>b-m-I||!w&&k<b-d-I||k>2*B/9.81))for(let H=0;H<2;H++){let Y=hu(2*B/9.81,k+H*.007),q=r*.7+(.16+.34*In(V)**2)*Y;g.point(o+q*Ht(P),M+Y*(B-4.905*Y),c+q*In(P))}}if(e.level-e.floor<.004)for(let V=0;V<3;V++){let P=(b+.09*V)%.27;P<b-m-I&&(w||P>=b-d-I)&&g.ripple(o,M+.002,c,.009+.24*P)}return g.draw(E),+N}}function N_(s,e){let t={spin:{value:0},age:{value:0},light:{value:1}},n=new Ke(new Qr(0,1,64,25),new st({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));n.rotation.x=-kd/2,s.add(n);let i=fu(s,180,.75);return(r,o)=>{let a=Ms(r,0,.6)*(1-Ms(r,2.1,3.7)),c=.258+.048*Ms(r,0,.9)-.091*Ms(r,.9,2.45)+.043*Ms(r,2.45,5);e.rotation.x=.51*Ms(r,0,.11)*(1-Ms(r,.18,.48));let l=.084+.62*(c-.24)+.002+.007*a;if(n.position.set(-.301,c,-.695),n.scale.set(l,l*1.33,1),t.age.value=D_(r,0,5),t.spin.value=a,t.light.value=o,a>0)for(let u=0;u<156;u++){let h=(r*.89+.618*u)%1,p=.98-.8*h,f=yo*h+u*1.716+Ht(u*9.45)*.32;for(let x=0;x<2;x++){let g=f+x*(.024+.065*Ht(u)**2)*a,m=c+a*(.008*p*p-.035*Math.exp(-10*p*p))+.0025;i.point(-.301+l*p*In(g),m,-.695-l*1.33*p*Ht(g))}}i.draw(o*a)}}function F_(s,e){let{drain:[t,n,i]}=Rn[e.kind],r=e.kind==="bath"?.021:e.kind==="tub"?.033:.034,o=new Ke(new $n(r*.88,r,.006,32),new kt({color:12895944,metalness:.28,roughness:.22}));o.position.set(t,n+.003,i);let a=new Ke(new $n(r*.97,r*.97,.002,32),new kt({color:2697259}));a.position.y=-.003,o.add(a);let c=new Ke(new $n(.004,.004,.025,10),o.material);return c.position.y=-.015,o.add(c),s.add(o),l=>{o.position.y=Vd(o.position.y,n+(e.open?.024:.004),17,l)}}function Hd(s,e,t,n,i){let r=Fd(n),o={},a=Object.keys(Rn).map(l=>{let u=o[l]=Nd(l),h=Rn[l],p=l==="kitchen",f=l==="tub",x=p?uu(s,u,e.get("tapHandle"),"z",.57,.009):f?uu(s,u,null,null,0,.0116):uu(s,u,e.get("bathHandle"),"x",-.43,.0074),g=f?U_(s,u):null,m=Od(s,u,t,r),d=Bd(s,l,t,i),[_,v]=d.destination,b={},T=F_(s,u),w=!1;return{reset(){w=!0,u.reset(),d.reset()},update(E,C,A,M,I){p&&(M=I);let F=i.sample(_,v,b).level,D=x(E,C,p?A.tap:f?A.tubTap:A.bathTap,M,w,F),N=g?g(E,A.valve,M,w,F):0;u.tick(C,(h.flow*D+22e-5*N)*h.speed),u.submerged=F>u.rim,u.submerged&&(u.volume=u.full,u.level=u.rim,u.open&&i.remove(_,v,Math.min(u.outflow*15*C,(F-u.rim)*.1))),m(M,D,u.submerged),d.update(E,C,u.spill,M),T(C),w=!1}}}),c=N_(s,e.get("flush"));return{pools:o,copy:r,reset(){for(let l of a)l.reset()},update(l,u,h,p){let f=h.lamps.bath?.95:.019,x=h.lights.kitchen_uc||h.lights.kitchen_ceil?.98:.019+p*.48;for(let g of a)g.update(l,u,h,f,x);c(l-h.flushAt,f)}}}function Wd(s){let e=new Vn(new cs(1,9,6),new eo,110);e.instanceMatrix.setUsage(Ft),e.frustumCulled=!1,s.add(e);let t=new lt,n=new z(0,1,0),i=new z,r=new Pe,o,a,c,l;function u(f,x,g,m,d,_,v,b=null){t.position.set(a+f,x-.72,c+g*l),t.scale.set(m,d,_),b?t.quaternion.setFromUnitVectors(n,b):t.quaternion.identity(),t.updateMatrix(),e.setMatrixAt(o,t.matrix),e.setColorAt(o++,r.setHex(v))}function h(f,x,g,m){i.set(x[0]-f[0],x[1]-f[1],(x[2]-f[2])*l),u((f[0]+x[0])*.5,(f[1]+x[1])*.5,(f[2]+x[2])*.5,g,i.length()*.57,g,m,i.normalize())}function p(f,x,g,m,d){l=x,a=l===1?-8.41:-9.86,c=l*(f*1.15%32-16);let _=f*5.52,v=Math.sin(_),b=.03*Math.cos(_*2),T=.864+b,w=3418404,E=2568259;u(0,T+.285,0,.205,.393,.16,g),u(0,T+.701,.026,.116,.16,.118,m),u(0,T+.777,-.014,.124,.117,.126,w),u(0,T+.705,.135,.032,.027,.032,m);let C=[.245,T+.125,.302];for(let F of[-1,1]){let D=[F*.104,T-.395,F*v*.156+.09],N=[F*.107,.073+.135*Math.max(0,F*Math.cos(_)),F*v*.336];h([F*.104,T,0],D,.094,E),h(D,N,.07,E),u(N[0],N[1]-.012,N[2]+.033,.074,.057,.132,15459288);let V=[F*.213,T+.181,-F*v*.096],P=F===1?C:[F*.221,T-.08,.072+v*.225];h([F*.153,T+.48,0],V,.079,g),h(V,P,.066,g),u(...P,.045,.075,.045,m)}let A=1+.087*Math.sin(f*2),M=.32+.022*Math.sin(_*3);u(.39,M,A,.117,.137,.285,d),u(.39,M+.122,A+.211,.126,.134,.133,d),u(.39,M+.09,A+.331,.076,.067,.111,d),u(.39,M+.118,A+.421,.04,.034,.027,w),h([.39,M,A-.19],[.39+.105*Math.sin(_*2),M+.163,A-.425],.043,d);for(let F of[-1,1]){u(.39+.103*F,M+.14,A+.19,.044,.099,.078,w);for(let D of[-1,1]){let N=.39+F*.075,V=A+.172*D;h([N,M,V],[N,.025+.077*Math.max(0,F*D*Math.sin(_*1.74)),V+.12*D*F*Math.cos(_*1.74)],.038,d)}}let I=[.33,.533,.65];h(C,I,.009,10106661),h(I,[.39,M+.076,A+.164],.009,10106661)}return(f,x,g,m)=>{e.visible=m.x<-2,e.visible&&(o=0,p(f+11,1,10900532,12946026,11761731),p(f*.91+24,-1,2510932,8672825,14141364),e.count=o,e.material.color.setScalar(.06+.86*x+.28*g),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0)}}var Qe=(s,e)=>s+Math.random()*(e-s),Ss=s=>Math.min(1,Math.max(0,s)),du=([s,,e])=>s>-.75&&s<1.44&&e<.265,Xd=[15500,2950,1150,470],qd=[1,.66,.38,.14],O_=["living","office","bedroom"];function B_(s,e,t){let n=.001,i=.999;for(let r=0;r<3;r++){let o=e[r]-s[r]||1e-10,a=(t[r]-s[r])/o,c=(t[r+3]-s[r])/o;if(n=Math.max(n,Math.min(a,c)),i=Math.min(i,Math.max(a,c)),i<n)return!1}return!0}function z_(s){let e=Math.ceil(s.sampleRate*5.73),t=s.createBuffer(1,e,s.sampleRate),n=s.createBuffer(1,e,s.sampleRate),i=t.getChannelData(0),r=n.getChannelData(0),o=0,a=0,c=0;for(let l=0;l<e;l++){let u=Math.random()*2-1;o=.997*o+.014*u,a=.964*a+.045*u,c=.61*c+.112*u,i[l]=u*.44,r[l]=o+a+c+.073*u}return{white:t,pink:n}}function k_(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(.34*e),e);for(let i=0;i<2;i++){let r=t.getChannelData(i);for(let o=Math.round(.019*e);o<r.length;o++)r[o]=Qe(-1,1)*.03*Math.exp(-21*o/e);for(let o of[.006,.011,.017,.026,.041]){let a=Math.round(e*(o+Qe(-.001,.001)));r[a]+=Qe(.13,.22)*Math.exp(-25*o)}}let n=s.createConvolver();return n.normalize=!1,n.buffer=t,n}function Yd(s,e){let t,n,i,r,o,a,c=!1,l,u,h=!0,p=-1,f=0,x=[0,0,0],g={},m={},d=[],_=new WeakMap;function v(ae){let L=t.createGain();return L.gain.value=ae,L}function b(ae,L,ye){let be=t.createBiquadFilter();return be.type=ae,be.frequency.value=L,be.Q.value=ye,be}function T(ae,L,ye=.065){Math.abs((_.get(ae)??ae.value)-L)<1e-4||(_.set(ae,L),ae.setTargetAtTime(L,t.currentTime,ye))}function w(ae){let L=0;for(let ye of u||[])if(B_(x,ae,ye)&&++L===2)break;return du(x)!==du(ae)?h?L:Math.min(3,2+L):L?L+1:0}function E(ae,L=!1){let ye=t.createPanner();ye.panningModel="equalpower",ye.refDistance=.82,ye.rolloffFactor=.94,ye.setPosition(...ae);let be=w(ae),me=v(qd[be]),de=b("lowpass",Xd[be],-3);return de.connect(me).connect(ye).connect(i),L&&d.push({point:ae,level:me,eq:de,h:be}),de}function C(ae,L,ye,be,me="pink"){let de=v(0);de.connect(L);let G,W;me==="sine"?(G=t.createOscillator(),G.frequency.value=ye,G.connect(de),G.start()):(G=t.createBufferSource(),G.buffer=a[me],G.loop=!0,G.playbackRate.value=Qe(.96,1.04),W=b("lowpass",ye,-3),G.connect(W).connect(de),G.start(0,Math.random()*G.buffer.duration)),g[ae]=(U,S,y)=>{T(de.gain,U*be*.61,y),S&&T((W||G).frequency,S,y)}}let A,M,I,F,D,N,V,P={};function k(){t=new AudioContext,i=v(1),n=v(0),r=v(.22),i.connect(k_(t)).connect(r).connect(n),i.connect(n);let ae=t.createDynamicsCompressor();ae.threshold.value=-13,ae.knee.value=8,ae.ratio.value=6,o=b("lowpass",18e3,-3),n.connect(o).connect(b("highpass",38,-3)).connect(ae).connect(t.destination),a=z_(t);let L=E([-6.11,1.46,.87],!0),ye=E([-6.11,1.26,-.64],!0);N=E([7.76,1.47,.43],!0),C("road",L,320,.36),C("compressor",ye,118,.021,"sine"),C("blower",ye,670,.48),C("tiresN",ye,900,.37,"white"),C("tiresS",L,900,.37,"white"),C("leaves",N,1750,.16),C("rain",L,4200,.27,"white"),C("rainEast",N,2900,.18,"white"),C("purifier",E([4.88,.34,1.41],!0),790,.19),C("desk",E([2.17,.79,-.87],!0),750,.135),C("depth",i,246,.54),C("glide",i,325,.088);for(let[U,S,y]of[["living",-4.75,.2],["office",2.76,-.1],["bedroom",6.2,.25]]){let O=E([S,2.52,y],!0);C(U,O,430,.35),C(U+"Motor",O,118,.011,"sine")}let be=E([-3.16,.42,-.51],!0);C("fridge",be,380,.158),C("hum",be,59.93,.017,"sine"),C("coil",be,120.09,.009,"sine"),I=E([-1.12,.92,.062],!0);let me=E([1.05,.67,-.37],!0);C("spray",me,4860,.53,"white"),C("tile",me,955,.36),C("water",I,5200,.46,"white"),C("drain",I,630,.255),F=E([.267,.83,-.907],!0),D=E([-.301,.41,-.695],!0),C("lavatory",F,4190,.39,"white"),C("porcelain",F,1060,.24),C("spout",me,2150,.55,"white");for(let[U,S]of[["kitchen",I],["bath",F],["tub",me]])P[U]=S,C(U+"Outlet",S,560,.65),C(U+"Spill",S,3270,.65,"white");C("swirl",D,940,.83),C("refill",D,3100,.33,"white"),C("gas",E([-2.17,.98,-.99],!0),2120,.195,"white");let de=E([-5.39,.73,-.755],!0);M=v(0),M.connect(de),A=v(0);let G=v(0),W=E([5.344,.76,1.36],!0);V=v(0),A.connect(G).connect(de),A.connect(V).connect(W),g.tvFire=U=>T(G.gain,+U),C("projectorFan",W,1080,.13),C("embers",A,255,.39),C("fire",A,2150,.18,"white"),document.addEventListener("visibilitychange",B)}function B(){clearTimeout(l);let ae=c&&!document.hidden;ae&&t.resume().catch(()=>{}),n.gain.setTargetAtTime(ae?.85:0,t.currentTime,.023),ae||(l=setTimeout(()=>t.suspend().catch(()=>{}),160)),p=-1}function H(){return t||k(),c=!c,B(),c}let Y;function q(ae,L){t||k(),c||H(),!Y&&(ae.crossOrigin="anonymous",Y=v(0),t.createMediaElementSource(ae).connect(Y).connect(E(L.toArray(),!0)))}function ie(ae){Y&&T(Y.gain,ae*.8,.08)}function oe(ae,L,ye,be,me,de){let G=t.currentTime+me,W=v(0);return W.gain.setValueAtTime(0,G),W.gain.linearRampToValueAtTime(ye,G+de),W.gain.exponentialRampToValueAtTime(1e-5,G+be),W.connect(ae),L.stop(G+be+.01),W}function ne(ae,L,ye,be,me,de=0,G=.004){let W=t.createOscillator();W.frequency.setValueAtTime(L,t.currentTime+de),W.frequency.exponentialRampToValueAtTime(ye,t.currentTime+de+me*.43),W.start(t.currentTime+de),W.connect(oe(ae,W,be,me,de,G))}function te(ae,L,ye,be,me=0,de=.002){let G=t.createBufferSource();G.buffer=a.white,G.start(t.currentTime+me,Qe(0,4)),G.connect(b("bandpass",L,.74)).connect(oe(ae,G,ye,be,me,de))}function Z(ae,L,ye=2.8){if(!c||document.hidden)return;let be=ae==="alexa"?[7.575,.78,1.385]:L?.toArray(),me=be?E(be):i,de=.42+.58*Ss(ye/5);switch(ae.split(":")[0]){case"kick":case"bounce":{let G=ae==="kick"?1:de*.72;te(me,830,.76*G,.14),ne(me,151,68,.23*G,.19),ne(me,255,194,.052*G,.255,.008);break}case"cloth":case"bump":te(me,545,de*.68,.26,.006,.024),te(me,2660,de*.095,.21),ae==="bump"&&ne(me,104,48,de*.12,.18);break;case"roll":for(let G=0;G<6;G++)te(me,Qe(320,510),.5-G*.052,.18,G*G*.012,.02);break;case"closetL":case"closetR":case"drawer":case"fridge":case"freezer":case"bathDoor":case"lift":te(me,1160,.45,.083),te(me,305,.67,.37,.015,.056),ne(me,132,73,.116,.18,.254),te(me,712,.48,.14,.258);break;case"splash":te(me,690,1.2,.42,0,.024),te(me,2300,.48,.29,.06,.031);for(let G=0;G<6;G++){let W=Qe(130,640);ne(me,W,W*1.85,.063,.107,G*.039)}break;case"candle":ae==="candle:light"?(te(me,2900,.5,.09,0,.004),te(me,1300,.32,.16,.03,.01),te(me,520,.24,.55,.14,.08)):(te(me,480,.55,.32,0,.05),te(me,1500,.16,.22,.02,.04));break;case"duck":{let G=Qe(438,589);for(let W=1;W<=5;W++)ne(me,G*W*1.14,G*W*.69,.135/W,.26,0,.046);te(me,1250,.32,.21,.01,.051);break}case"drain":ne(me,741,285,.076,.071),te(me,680,.61,.125,.012);break;case"flush":ne(me,495,234,.09,.092),te(me,1950,.4,.115,.03),ne(me,171,74,.08,.16,.24);break;case"shower":case"blind":te(me,1320,.26,.57,0,.038);for(let G=0;G<7;G++)te(me,Qe(2600,4420),Qe(.09,.21),.066,.048*G+Qe(0,.021));break;case"stove":for(let G=0;G<3;G++)te(me,3020,.44,.035,.071*G);break;case"alexa":ne(me,659,659,.067,.42),ne(me,988,988,.062,.62,.108);break;case"screen":te(me,1610,.4,.072),ne(me,420,305,.06,.048);break;default:te(me,2580,.43,.041),te(me,1340,.58,.056,.027),ne(me,573,350,.064,.066,.025)}}function Q(ae,L,ye,be){return L<(m[ae]||0)?!1:(m[ae]=L+Qe(ye,be),!0)}let le=[[45,64,71,72],[41,60,64,69],[48,64,67,71],[43,62,69,71]];function _e(){let ae=f%8,L=le[Math.floor(f/8)%le.length];if(f++,ae===3||ae===7||ae===5&&Math.random()<.6)return;let be=440*2**((L[[0,2,3,0,1,3,2,0][ae]]-69)/12),me=ae?Qe(.029,.046):.057;ne(M,be,be,me,ae?2.7:4.5,0,.028),ne(M,be*2.004,be*2,me*.36,1.4,0,.009)}let xe=0,Le=1;function je(ae,L,ye,be){Q("car",ae,8,36-19*ye)&&(xe=ae+Qe(2.5,5),Le=Qe(5,11)*(Math.random()<.5?-1:1));let me=(ae-xe)*Le,de=1/(1+((me+.64)/4.1)**2),G=1/(1+((me-.87)/4.1)**2),W=.35+.45*ye+.55*be;g.road((.36+.46*ye)*L+G*.28,265+G*232),g.tiresN(de*W,610+1100*de),g.tiresS(G*W,610+1100*G)}function Be(ae,L,ye=0,be=12){if(!c||document.hidden||ae-p<.032)return;let me=ae-p;if(T(o.frequency,18e3*Math.pow(.032,L.immersion),.055),g.depth(L.immersion,215+64*Math.sin(ae*1.57)),L.immersion>.2&&Q("bubble",ae,.13,.62)){let ue=Qe(127,307);ne(i,ue,ue*1.85,.064,.18,.006,.027)}let de=s.position,G=Math.hypot(de.x-x[0],de.y-x[1],de.z-x[2]);g.glide(me<.25?Ss(G/me/5):0,330,.11),p=ae;let W=t.listener,U=s.matrixWorld.elements;s.position.toArray(x),W.setPosition(...x),W.setOrientation(-U[8],-U[9],-U[10],U[4],U[5],U[6]);let S=x[0];u||(u=L.boxes.filter(ue=>ue[1]<.1&&ue[4]>2.52)),h=L.bathDoor;for(let ue of d){let De=w(ue.point);ue.h!==De&&(ue.h=De,T(ue.level.gain,qd[De],.093),T(ue.eq.frequency,Xd[De],.095))}T(r.gain,du(x)?.59:S>4||S<-3.5?.18:.32);let y=L.mode==="live"?Ss(Math.min(be-5.5,22-be)/2):{day:1,dusk:.58,night:0}[L.mode],O=ye>=51&&!(ye>=71&&ye<=77)?1:0,j=.86+.1*Math.sin(ae*.71)+.04*Math.sin(ae*1.91);if(je(ae,j,y,O),g.rain(O*j),g.rainEast(O*j),g.leaves(j*(.47+.42*y),780+760*j),m.birds??=ae+Qe(5,19),y>.2&&!O&&Q("birds",ae,19,58)){let ue=Qe(1850,2350);ne(N,ue,ue*1.28,.014,.19,.28,.031),ne(N,ue*1.43,ue*.97,.011,.29,.484,.026)}g.purifier(j),g.compressor(+L.ac,118+Math.sin(ae)*2,.47),g.blower(+L.ac,710+Math.sin(ae*.736)*110,.51),g.desk(+L.monitors,665+78*Math.sin(.41*ae),.23);for(let ue of O_){let De=e?.get("fan:"+ue),X=(De?.userData.rpm??[0,1.05,3.5,8.7][L.fans[ue]])/8.7,we=.92+.08*Math.sin(5*(De?.rotation.y??ae));g[ue](Math.sqrt(X)*we,235+700*X),g[ue+"Motor"](X*we)}let $=L.fridge||L.freezer?1.34:.82;g.fridge($),g.hum($),g.coil($);let{kitchen:ee,bath:fe,tub:ce}=L.water,Ce=ue=>(ue.level-ue.floor)/(ue.rim-ue.floor);for(let ue of[ee,fe,ce]){let De=ue.kind,X=ue.outflow/(De==="tub"?.03:.006),we=ue.submerged?0:ue.spill/(De==="tub"?.01:.002);if(g[De+"Outlet"](Math.sqrt(X)*Qe(.83,1.14),280+270*Ce(ue)),g[De+"Spill"](Math.sqrt(we)*Qe(.9,1.13),Qe(2440,3610),.17),X>.035&&Q(De+"Bubble",ae,.063,.27)){let Me=Qe(98,241)*(1.34-.57*Ce(ue));ne(P[De],Me,Me*1.7,.042,.143)}}if(g.spout(+L.tubTap*Qe(.95,1.07),2320-980*Ce(ce)),g.spray(+L.valve*Qe(.96,1.04),Qe(4190,5400)-1110*Ce(ce)),g.tile(+L.valve*Qe(.92,1.08)),g.water(+L.tap*Qe(.92,1.08),Qe(3940,5860)),g.drain(+L.tap*Qe(.77,1.1),485+540*Ce(ee)),L.tap&&Q("splash",ae,.075,.36)){let ue=Qe(370,1350);ne(I,ue,ue*1.7,.024,.059)}if(g.lavatory(+L.bathTap*Qe(.91,1.08),Qe(3900,4700)),g.porcelain(+L.bathTap*Qe(.78,1.1),740+830*Ce(fe)),L.bathTap&&Q("porcelain",ae,.064,.22)){let ue=Qe(650,1520);ne(F,ue,ue*1.53,.021,.073)}let Ae=ae-L.flushAt,he=Ss(Ae*2.4)*Ss((2.63-Ae)*2.6),ge=Ss((Ae-2.18)*3)*Ss((5-Ae)*1.6);if(g.swirl(he*Qe(.9,1.1),530+890*he+130*Math.sin(Ae*11)),g.refill(ge+he*.74,ge?3400:2220),Ae>1.3&&Ae<2.75&&Q("gulp",ae,.035,.118)){let ue=Qe(85,189);ne(D,ue,ue*1.86,.093,.155,0,.014),te(D,ue*2.7,.86,.23,0,.018)}g.gas(+L.stove*Qe(.95,1.05));let Ne=L.screens.getMode();T(M.gain,+(Ne==="spotify")),Ne==="spotify"&&Q("note",ae,.46,.46)&&_e();let ke=Ne==="fireplace"||L.projector;T(A.gain,+ke),g.tvFire(Ne==="fireplace"),T(V.gain,L.projector?.67:0),g.projectorFan(+L.projector,940,.42),ke&&(g.embers(Qe(.76,1.09)),g.fire(Qe(.4,.9)),Q("crackle",ae,.13,1.43)&&(te(A,Qe(980,3400),Qe(.16,.46),Qe(.04,.15)),Math.random()<.35&&te(A,2450,.15,.054,.064)))}return{update:Be,foley:Z,toggle:H,vinyl:q,vinylLevel:ie,get enabled(){return c}}}var V_=new Ie().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_r=new qe,bo=new Ve,yr=new z,br=new z,pu=new z,Sc=new z,wc=new z,Mo=new Ie,So=new fn,Ci=new qe,Zd=new qe,jd=new Ie,Kd=new Ie,$d=new Ie;function Jd(s,{color:e,clipBias:t=0,samples:n=0}){let i=new Ke(s);i.isReflector=!0;let r=new st({name:"PlanarMirror",uniforms:ur.clone(Ei.ReflectorShader.uniforms),vertexShader:Ei.ReflectorShader.vertexShader,fragmentShader:Ei.ReflectorShader.fragmentShader}),o=new Ie,a=new Yt(1,1,{samples:n,type:Hn});r.uniforms.tDiffuse.value=a.texture,r.uniforms.color.value=new Pe(e),r.uniforms.textureMatrix.value=o,i.material=r;let c=new wt;c.userData.reflection=!0,i.camera=c;let l=[];{let{position:h}=s.attributes,p=new it().setFromBufferAttribute(h),f=(p.min.z+p.max.z)/2;for(let x of[p.min.x,p.max.x])for(let g of[p.min.y,p.max.y])l.push(new z(x,g,f))}let u=0;return i.lastDrawn=-1e9,i.draw=(h,p,f,x,g)=>{if(br.setFromMatrixPosition(i.matrixWorld),pu.setFromMatrixPosition(f.matrixWorld),Mo.extractRotation(i.matrixWorld),yr.set(0,0,1).applyMatrix4(Mo),Sc.subVectors(br,pu),Sc.dot(yr)>0)return!1;Sc.reflect(yr).negate().add(br),Mo.extractRotation(f.matrixWorld),wc.set(0,0,-1).applyMatrix4(Mo).add(pu),wc.subVectors(br,wc).reflect(yr).negate().add(br),c.position.copy(Sc),c.up.set(0,1,0).applyMatrix4(Mo).reflect(yr),c.lookAt(wc),c.far=f.far,c.updateMatrixWorld(),c.projectionMatrix.copy(f.projectionMatrix),$d.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(i.matrixWorld);let m=1,d=-1,_=1,v=-1,b=!1;for(let B of l){if(_r.set(B.x,B.y,B.z,1).applyMatrix4($d),_r.w<=1e-4){b=!0;break}let H=_r.x/_r.w,Y=_r.y/_r.w;m=Math.min(m,H),d=Math.max(d,H),_=Math.min(_,Y),v=Math.max(v,Y)}b&&(m=_=-1,d=v=1),h.getDrawingBufferSize(bo);let T=4/bo.x,w=4/bo.y;if(m=Math.max(-1,m-T),d=Math.min(1,d+T),_=Math.max(-1,_-w),v=Math.min(1,v+w),d-m<=T||v-_<=w)return!1;let E=(d-m)/2*bo.x*x,C=(v-_)/2*bo.y*x,A=Math.min(1,g/Math.max(E,C));E=Math.max(8,Math.ceil(E*A)),C=Math.max(8,Math.ceil(C*A));let M=B=>Math.min(Math.ceil(g/128)*128,Math.ceil(B/128)*128),I=a.width,F=a.height;u=E<I/2&&C<F/2?u+1:0,(E>I||C>F||u>90)&&(a.setSize(Math.max(M(E),u>90?0:I),Math.max(M(C),u>90?0:F)),u=0),a.viewport.set(0,0,E,C),a.scissor.set(0,0,E,C),a.scissorTest=!0;let D=2/(d-m),N=2/(v-_);jd.set(D,0,0,-(d+m)/(d-m),0,N,0,-(v+_)/(v-_),0,0,1,0,0,0,0,1),c.projectionMatrix.premultiply(jd),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),Kd.makeScale(E/a.width,C/a.height,1),o.copy(Kd).multiply(V_).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse).multiply(i.matrixWorld),So.setFromNormalAndCoplanarPoint(yr,br).applyMatrix4(c.matrixWorldInverse),Ci.set(So.normal.x,So.normal.y,So.normal.z,So.constant);let V=c.projectionMatrix.elements;Zd.set((Math.sign(Ci.x)+V[8])/V[0],(Math.sign(Ci.y)+V[9])/V[5],-1,(1+V[10])/V[14]),Ci.multiplyScalar(2/Ci.dot(Zd)),V[2]=Ci.x,V[6]=Ci.y,V[10]=Ci.z+1-t,V[14]=Ci.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),i.visible=!1;let P=h.getRenderTarget(),k=h.xr.enabled;return h.xr.enabled=!1,h.setRenderTarget(a),h.state.buffers.depth.setMask(!0),h.autoClear===!1&&h.clear(),h.render(p,c),h.xr.enabled=k,h.setRenderTarget(P),f.viewport!==void 0&&h.state.viewport(f.viewport),i.visible=!0,i.lastDrawn=performance.now(),!0},i.release=()=>{a.width>1&&(a.setSize(1,1),a.dispose())},i.getRenderTarget=()=>a,i}var Tc=class extends ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Mi.extractUrlBase(e);o=Mi.resolveURL(l,this.path)}else o=Mi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ir(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ip){try{o[rt.KHR_BINARY_GLTF]=new Fu(e)}catch(h){i&&i(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Hu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],p=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new _u;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ou(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new Bu;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new zu;break;default:p.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function G_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vu=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Pe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Gt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new oo(u),l.distance=h;break;case"spot":l=new ro(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},_u=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let i=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(i)}},yu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},bu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(a,a)}return Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Su=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},wu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,_t)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Tu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Au=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(a[0],a[1],a[2],Gt),Promise.all(r)}},Eu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,_t)),Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Lu=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Du=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Uu=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,p=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,p,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,p,i.mode,i.filter),f})})}else return null}},Nu=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],p=l[0].count,f=[];for(let x of h){let g=new Ie,m=new z,d=new xt,_=new z(1,1,1),v=new Vn(x.geometry,x.material,p);for(let b=0;b<p;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,g.compose(m,d,_));for(let b in c)if(b==="_COLOR_0"){let T=c[b];v.instanceColor=new Vi(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&x.geometry.setAttribute(b,c[b]);lt.prototype.copy.call(v,x),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ip="glTF",wo=12,Qd={JSON:1313821514,BIN:5130562},Fu=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ip)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-wo,r=new DataView(e,wo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Qd.JSON){let l=new Uint8Array(e,wo+o,a);this.content=n.decode(l)}else if(c===Qd.BIN){let l=wo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ou=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Vu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Vu[u]||u.toLowerCase();if(o[u]!==void 0){let p=n.accessors[e.attributes[u]],f=Mr[p.componentType];l[h]=f.name,c[h]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,p){i.decodeDracoFile(u,function(f){for(let x in f.attributes){let g=f.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}h(f)},a,l,Gt,p)})})}},Bu=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},zu=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Ac=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,p=h*h,f=p*h,x=e*l,g=x-l,m=-2*f+3*p,d=f-p,_=1-m,v=d-p+h;for(let b=0;b!==a;b++){let T=o[g+b+a],w=o[g+b+c]*u,E=o[x+b+a],C=o[x+b]*u;r[b]=_*T+v*w+m*E+d*C}return r}},H_=new xt,ku=class extends Ac{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return H_.fromArray(r).normalize().toArray(r),r}},Pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ep={9728:Nt,9729:Mt,9984:Da,9985:sr,9986:ms,9987:sn},tp={33071:Tn,33648:Xs,10497:Zn},mu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},W_={CUBICSPLINE:void 0,LINEAR:ss,STEP:is},xu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zn})),s.DefaultMaterial}function ws(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ri(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let p=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(p)}if(i){let p=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(p)}if(r){let p=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(p)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],p=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=p),s.morphTargetsRelative=!0,s})}function Y_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Z_(s){let e,t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gu(t.attributes):e=s.indices+":"+gu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+gu(s.targets[n]);return e}function gu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Gu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function j_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var K_=new Ie,Hu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new G_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ls(this.options.manager):this.textureLoader=new ao(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ir(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ws(r,a,i),ri(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Mi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=mu[i.type],a=Mr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new We(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=mu[i.type],l=Mr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,p=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0,g,m;if(f&&f!==h){let d=Math.floor(p/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,v=t.cache.get(_);v||(g=new l(a,d*f,i.count*f/u),v=new Bi(g,f/u),t.cache.add(_,v)),m=new zi(v,c,p%f/u,x)}else a===null?g=new l(i.count*c):g=new l(a,p,i.count*c),m=new We(g,c,x);if(i.sparse!==void 0){let d=mu.SCALAR,_=Mr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,T=new _(o[1],v,i.sparse.count*d),w=new l(o[2],b,i.sparse.count*c);a!==null&&(m=new We(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=T.length;E<C;E++){let A=T[E];if(m.setX(A,w[E*c]),c>=2&&m.setY(A,w[E*c+1]),c>=3&&m.setZ(A,w[E*c+2]),c>=4&&m.setW(A,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let p=(r.samplers||{})[o.sampler]||{};return u.magFilter=ep[p.magFilter]||Mt,u.minFilter=ep[p.minFilter]||sn,u.wrapS=tp[p.wrapS]||Zn,u.wrapT=tp[p.wrapT]||Zn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Nt&&u.minFilter!==Mt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let p=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(p),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(p,f){let x=p;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Ct(g);m.needsUpdate=!0,p(m)}),t.load(Mi.resolveURL(h,r.path),x,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),ri(h,o),h.userData.mimeType=o.mimeType||j_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Gi,en.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Kn,en.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=i[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let p=h.baseColorFactor;a.color.setRGB(p[0],p[1],p[2],Gt),a.opacity=p[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,_t)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tt);let u=r.alphaMode||xu.OPAQUE;if(u===xu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===xu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ve(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==tn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let h=r.emissiveFactor;a.emissive=new Pe().setRGB(h[0],h[1],h[2],Gt)}return r.emissiveTexture!==void 0&&o!==tn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,_t)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ri(h,r),t.associations.set(h,{materials:e}),r.extensions&&ws(i,h,r),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return np(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Z_(l),h=i[u];if(h)o.push(h.promise);else{let p;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?p=r(l):p=np(new ct,l,t),i[u]={primitive:l,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?X_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let g=u[f],m=o[f],d,_=l[f];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Xr(g,_):new Ke(g,_),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?d.geometry=ou(d.geometry,xo):m.mode===Pn.TRIANGLE_FAN&&(d.geometry=ou(d.geometry,lr));else if(m.mode===Pn.LINES)d=new gi(g,_);else if(m.mode===Pn.LINE_STRIP)d=new os(g,_);else if(m.mode===Pn.LINE_LOOP)d=new Yr(g,_);else if(m.mode===Pn.POINTS)d=new bn(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Y_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),ri(d,r),m.extensions&&ws(i,d,m),t.assignFinalMaterial(d),h.push(d)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ws(i,h[0],r),h[0];let p=new Vt;r.extensions&&ws(i,p,r),t.associations.set(p,{meshes:e});for(let f=0,x=h.length;f<x;f++)p.add(h[f]);return p})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(yt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let p=new Ie;r!==null&&p.fromArray(r.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,p=i.channels.length;h<p;h++){let f=i.channels[h],x=i.samplers[f.sampler],g=f.target,m=g.node,d=i.parameters!==void 0?i.parameters[x.input]:x.input,_=i.parameters!==void 0?i.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",_)),l.push(x),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let p=h[0],f=h[1],x=h[2],g=h[3],m=h[4],d=[];for(let v=0,b=p.length;v<b;v++){let T=p[v],w=f[v],E=x[v],C=g[v],A=m[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let M=n._createAnimationTracks(T,w,E,C,A);if(M)for(let I=0;I<M.length;I++)d.push(M[I])}let _=new no(r,void 0,d);return ri(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],p=l[2];p!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(p,K_)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new nr:l.length>1?u=new Vt:l.length===1?u=l[0]:u=new lt,u!==l[0])for(let h=0,p=l.length;h<p;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ri(u,r),r.extensions&&ws(n,u,r),r.matrix!==void 0){let h=new Ie;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Vt;n.name&&(r.name=i.createUniqueName(n.name)),ri(r,n),n.extensions&&ws(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[p,f]of i.associations)(p instanceof en||p instanceof Ct)&&h.set(p,f);return u.traverse(p=>{let f=i.associations.get(p);f!=null&&h.set(p,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Xi[r.path]===Xi.weights?e.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(a);let l;switch(Xi[r.path]){case Xi.weights:l=Jn;break;case Xi.rotation:l=Qn;break;case Xi.translation:case Xi.scale:l=ei;break;default:n.itemSize===1?l=Jn:l=ei;break}let u=i.interpolation!==void 0?W_[i.interpolation]:ss,h=this._getArrayFromAccessor(n);for(let p=0,f=c.length;p<f;p++){let x=new l(c[p]+"."+Xi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Gu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Qn?ku:Ac;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $_(s,e,t){let n=e.attributes,i=new it;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){let u=Gu(Mr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,c=new z;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let p=t.json.accessors[h.POSITION],f=p.min,x=p.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),p.normalized){let g=Gu(Mr[p.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ht;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function np(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=Vu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return at.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),ri(s,e),$_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?q_(s,e.targets,t):s})}function sp(s,e,t,n){let i=new Vt;i.visible=!1,s.add(i);let r=new io(16774113,10192760,2.1),o=new hs(16773852,1.7);o.position.set(-2,4,-3),s.add(r,o);let a;new Tc().load("./assets/flying_benson.glb",p=>{i.add(p.scene),i.scale.setScalar(1.14);let f=p.scene.getObjectByName("benson_body");if(f?.isMesh){let x=f.geometry.attributes.position;a={pos:x,rest:x.array.slice()}}});let c=!0,l=!1,u=[];for(let[p,f]of e){if(!p.startsWith("mirror:"))continue;let x=f.children[0],g=x.geometry.clone(),m=new z().fromBufferAttribute(g.attributes.normal,1).normalize();p==="mirror:knife"&&m.set(-.5,.078,-Math.sqrt(.75)).normalize(),p==="mirror:bed"&&m.set(1,0,0);let d=new xt().setFromUnitVectors(new z(0,0,1),m),_=new z().fromBufferAttribute(g.attributes.position,0).add(x.position).projectOnVector(m),v=x.position.clone().sub(_);g.translate(...v.toArray()).applyQuaternion(d.clone().invert());let b=Jd(g,{color:12303807,clipBias:2e-4,samples:n?0:4});b.material.side=Tt,b.position.copy(_),b.quaternion.copy(d),x.visible=!1,f.add(b),b.onBeforeRender=(T,w,E)=>{if(!(l||E!==t)){l=!0,i.position.copy(E.position),i.position.y+=.019*Math.sin(performance.now()*.0035)-.043,i.rotation.set(.25*E.rotation.x,E.rotation.y,E.rotation.z,"YXZ");for(let C of u)C.mirror.visible=!1;i.visible=!0,b.draw(T,w,E,(n?.75:1)*h.quality,n?1280:2048),i.visible=!1;for(let C of u)C.mirror.visible=c;l=!1}},u.push({face:x,mirror:b})}function h(){c=!c;for(let{face:p,mirror:f}of u)p.visible=!c,f.visible=c}return h.quality=1,h.illuminate=(p,f)=>{r.intensity=.055+1.05*p+Number(f),o.intensity=.027+.9*p+.81*Number(f)},h.tick=()=>{let p=performance.now();if(a&&u.some(f=>p-f.mirror.lastDrawn<500)){let{pos:f,rest:x}=a;for(let g=0;g<f.count;g++){let m=g*3,d=Math.max(0,Math.abs(x[m])-.04);d>0&&f.setY(g,x[m+1]+d*.35*Math.sin(p*.008))}f.needsUpdate=!0}for(let{mirror:f}of u)p-f.lastDrawn>4e3&&f.release()},h}var rp=new z,J_=new xt,op=new z,Ec=class extends lt{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var oi=new Ie,Q_=new Ie,Cc=class{constructor(e={}){let t=this,n,i,r,o,a={camera:{style:""},objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;let l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);let u=document.createElement("div");u.style.transformStyle="preserve-3d",l.appendChild(u),this.getSize=function(){return{width:n,height:i}},this.render=function(m,d){let _=d.projectionMatrix.elements[5]*o;d.view&&d.view.enabled?(l.style.transform=`translate( ${-d.view.offsetX*(n/d.view.width)}px, ${-d.view.offsetY*(i/d.view.height)}px )`,l.style.transform+=`scale( ${d.view.fullWidth/d.view.width}, ${d.view.fullHeight/d.view.height} )`):l.style.transform="",m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),d.parent===null&&d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld();let v,b;d.isOrthographicCamera&&(v=-(d.right+d.left)/2,b=(d.top+d.bottom)/2);let T=d.view&&d.view.enabled?d.view.height/d.view.fullHeight:1,w=d.isOrthographicCamera?`scale( ${T} )scale(`+_+")translate("+h(v)+"px,"+h(b)+"px)"+p(d.matrixWorldInverse):`scale( ${T} )translateZ(`+_+"px)"+p(d.matrixWorldInverse),C=(d.isPerspectiveCamera?"perspective("+_+"px) ":"")+w+"translate("+r+"px,"+o+"px)";a.camera.style!==C&&(u.style.transform=C,a.camera.style=C),g(m,m,d,w)},this.setSize=function(m,d){n=m,i=d,r=n/2,o=i/2,c.style.width=m+"px",c.style.height=d+"px",l.style.width=m+"px",l.style.height=d+"px",u.style.width=m+"px",u.style.height=d+"px"};function h(m){return Math.abs(m)<1e-10?0:m}function p(m){let d=m.elements;return"matrix3d("+h(d[0])+","+h(-d[1])+","+h(d[2])+","+h(d[3])+","+h(d[4])+","+h(-d[5])+","+h(d[6])+","+h(d[7])+","+h(d[8])+","+h(-d[9])+","+h(d[10])+","+h(d[11])+","+h(d[12])+","+h(-d[13])+","+h(d[14])+","+h(d[15])+")"}function f(m){let d=m.elements;return"translate(-50%,-50%)"+("matrix3d("+h(d[0])+","+h(d[1])+","+h(d[2])+","+h(d[3])+","+h(-d[4])+","+h(-d[5])+","+h(-d[6])+","+h(-d[7])+","+h(d[8])+","+h(d[9])+","+h(d[10])+","+h(d[11])+","+h(d[12])+","+h(d[13])+","+h(d[14])+","+h(d[15])+")")}function x(m){m.isCSS3DObject&&(m.element.style.display="none");for(let d=0,_=m.children.length;d<_;d++)x(m.children[d])}function g(m,d,_,v){if(m.visible===!1){x(m);return}if(m.isCSS3DObject){let b=m.layers.test(_.layers)===!0,T=m.element;if(T.style.display=b===!0?"":"none",b===!0){m.onBeforeRender(t,d,_);let w;m.isCSS3DSprite?(oi.copy(_.matrixWorldInverse),oi.transpose(),m.rotation2D!==0&&oi.multiply(Q_.makeRotationZ(m.rotation2D)),m.matrixWorld.decompose(rp,J_,op),oi.setPosition(rp),oi.scale(op),oi.elements[3]=0,oi.elements[7]=0,oi.elements[11]=0,oi.elements[15]=1,w=f(oi)):w=f(m.matrixWorld);let E=a.objects.get(m);if(E===void 0||E.style!==w){T.style.transform=w;let C={style:w};a.objects.set(m,C)}T.parentNode!==u&&u.appendChild(T),m.onAfterRender(t,d,_)}}for(let b=0,T=m.children.length;b<T;b++)g(m.children[b],d,_,v)}}};var ey=/(^|\.)bensonperry\.com$|^127\.0\.0\.1$/.test(location.hostname)?new URL("/",location.href).href:"https://bensonperry.com/",ty=6,ap=s=>`${s}.xyz*=max(.5,1.-.1/length(${s}.xyz));`;function ny(s){s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+ap("mvPosition")+"gl_Position=projectionMatrix*mvPosition;")},s.needsUpdate=!0}var iy=new st({vertexShader:"void main(){vec4 p=modelViewMatrix*vec4(position,1.);"+ap("p")+"gl_Position=projectionMatrix*p;}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}",blending:An});function sy(s){s.updateWorldMatrix(!0,!1);let e=s.geometry.attributes.position,t=s.geometry.attributes.uv,n=[[0,0],[1,0],[0,1]].map(()=>new z),i=[1e9,1e9,1e9],r=new z;for(let m=0;m<e.count;m++){r.fromBufferAttribute(e,m).applyMatrix4(s.matrixWorld);let d=t.getX(m),_=t.getY(m);[[0,0],[1,0],[0,1]].forEach(([v,b],T)=>{let w=Math.hypot(d-v,_-b);w<i[T]&&(i[T]=w,n[T].copy(r))})}let[o,a,c]=n,l=a.clone().sub(o),u=c.clone().sub(o),h=l.length(),p=u.length();l.normalize(),u.normalize();let f=new z().crossVectors(l,u).normalize(),x=o.clone().addScaledVector(l,h/2).addScaledVector(u,p/2),g=new Ie().makeBasis(l,u,f);return{center:x,normal:f,width:h,height:p,quaternion:new xt().setFromRotationMatrix(g),sphere:s.geometry.boundingSphere.clone().applyMatrix4(s.matrixWorld)}}function cp(s,e){let t=new Cc,n=t.domElement;n.id="sites",n.setAttribute("aria-hidden","true"),document.body.prepend(n);let i=new xi,r=new jn,o=new Ie,a=new z,c=[];window.top!==window&&(e=[]);for(let[g,m]of e){let d=s.get(g)?.children.find(C=>C.isMesh);if(!d)continue;ny(d.material);let _=sy(d),v=m,b=Math.round(m*_.height/_.width),T=Math.round(v*.06),w=document.createElement("div");w.className="site",w.style.cssText=`width:${v+2*T}px;height:${b+2*T}px;padding:${T}px`;let E=new Ec(w);E.position.copy(_.center),E.quaternion.copy(_.quaternion),E.scale.setScalar(_.width/v),E.visible=!1,i.add(E),c.push({name:g,mesh:d,f:_,w:v,h:b,box:w,object:E,iframe:null,ready:!1,shown:!1,material:null})}function l(g){let m=document.createElement("iframe");m.title="bensonperry.com",m.tabIndex=-1,m.width=g.w,m.height=g.h,m.onload=()=>{g.ready=!0},m.src=ey,g.box.append(m),g.iframe=m,g.box.style.display="none",n.querySelector("[style*=preserve-3d]").append(g.box)}function u(g){let m=c.find(d=>d.name===g);if(!m?.ready)return null;try{return{s:m,doc:m.iframe.contentDocument}}catch{return null}}function h(g,m){let d=u(g);if(!d?.doc||!m)return null;let{s:_,doc:v}=d,b=v.elementFromPoint(m.x*_.w,(1-m.y)*_.h);return b&&{el:b,doc:v,s:_}}let p=!1,f=0,x=0;return{link(g,m){let d=h(g,m);return d?!!d.el.closest("a[href],button,[onclick],[role=button],summary,label"):null},click(g,m){let d=h(g,m);if(!d)return!1;let _=d.el.closest("a[href]"),v=_&&_.hash&&_.pathname===d.doc.location.pathname&&_.origin===d.doc.location.origin;return _&&!v&&/^(https?:|mailto:)/.test(_.href)?window.open(_.href,"_blank","noopener,noreferrer"):d.el.click(),!0},scroll(g,m,d,_){let v=h(g,m);if(!v)return!1;let b=v.el;for(;b&&b!==v.doc.documentElement;){let T=v.doc.defaultView.getComputedStyle(b);if(/(auto|scroll)/.test(T.overflowY+T.overflowX)&&(b.scrollHeight>b.clientHeight+1||b.scrollWidth>b.clientWidth+1))break;b=b.parentElement}return(b&&b!==v.doc.documentElement?b:v.doc.scrollingElement)?.scrollBy(d,_),!0},render(g,m,d){o.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),r.setFromProjectionMatrix(o);let _=!1;for(let v of c){a.subVectors(g.position,v.f.center);let b=m&&a.length()<ty&&a.dot(v.f.normal)>.04;b&&!v.iframe&&l(v);let T=v.mesh.visible;for(let w=v.mesh.parent;w&&T;w=w.parent)T=w.visible;v.shown=b&&v.ready&&T&&r.intersectsSphere(v.f.sphere),v.object.visible!==v.shown&&(v.object.visible=v.shown),v.shown&&(v.material=v.mesh.material,v.mesh.material=iy,_=!0)}(_||p)&&(n.style.visibility=_?"visible":"hidden",(f!==innerWidth||x!==innerHeight)&&t.setSize(f=innerWidth,x=innerHeight),t.render(i,g)),p=_,d();for(let v of c)v.shown&&(v.mesh.material=v.material)}}}var To="https://bensonperry.com/",Xu=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit",hour12:!0});function lp(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function St(s,e,t,n,i,r,o){s.font=i,s.fillStyle=r;let a=String(e||"");if(o&&s.measureText(a).width>o){for(;a&&s.measureText(a+"\u2026").width>o;)a=a.slice(0,-1);a+="\u2026"}return s.fillText(a,t,n),s.measureText(a).width}function Ao(s,e,t,n){let i=lp(t,n),r=new as(i.canvas);r.colorSpace=_t,r.anisotropy=4;let o=new tn({map:r,toneMapped:!1});return s.get(e)?.traverse(a=>{a.isMesh&&(a.material=o)}),{ctx:i,material:o,refresh(){r.needsUpdate=!0},power(a){o.color.set(a?16777215:0)}}}async function Ic(s,e=!1){let t=await fetch(new URL(s,To),{cache:"no-cache",signal:AbortSignal.timeout(12e3)});if(!t.ok)throw new Error(String(t.status));return e?t.text():t.json()}async function Wu(s){if(!/^data:image\/(jpeg|png|webp);base64,/.test(s))return null;let e=new Image;e.src=s;try{return await e.decode(),e}catch{return null}}async function ry(s){let e=new Image;e.crossOrigin="anonymous",e.src=s;try{return await e.decode(),e}catch{return null}}var Rc=new Map;function oy(s){if(!/^https:\/\/open\.spotify\.com\//.test(s||""))return Promise.resolve(null);if(!Rc.has(s)){let e="https://open.spotify.com/oembed?url="+encodeURIComponent(s);Rc.set(s,fetch(e,{signal:AbortSignal.timeout(12e3)}).then(t=>t.ok?t.json():null).then(t=>t?.thumbnail_url?ry(t.thumbnail_url.replace("ab67616d00001e02","ab67616d0000b273")):null).catch(()=>null).then(t=>(t||Rc.delete(s),t)))}return Rc.get(s)}async function ay(){let s=document.createElement("template");s.innerHTML=await Ic("/",!0);let e=r=>Array.from(s.content.querySelectorAll(r)),t=r=>e(r).map(o=>{let a=o.textContent.trim(),c=o.getAttribute("href"),l=new URL(c,To);return l.pathname.startsWith("/cdn-cgi/l/email-protection")&&(l.href="mailto:benson.perry@gmail.com"),{label:a,href:l.href}}).filter(o=>/^(https:|mailto:)/.test(o.href)),n=r=>Promise.all(e(r+" .album-wrap").slice(0,5).map(async o=>({href:o.getAttribute("href"),title:o.querySelector("img")?.alt,artist:o.querySelector(".album-tip span:last-child")?.textContent,cover:await Wu(o.querySelector("img")?.getAttribute("src"))}))),i=new Map;return await Promise.all(e("#league-recent img").map(async r=>{i.set(r.alt,await Wu(r.getAttribute("src")))})),{nav:t("header nav a"),projects:t(".project-name a"),thoughts:t(".thoughts-section li a"),recent:await n("#spotify-recent"),repeat:await n("#spotify-top"),champions:i}}function cy(s,e,t){let n=s.createLinearGradient(0,0,110,675);n.addColorStop(0,"#19372e"),n.addColorStop(.55,"#111815"),n.addColorStop(1,"#080a0a"),s.fillStyle=n,s.fillRect(0,0,1200,675),s.fillStyle="#47da83",s.beginPath(),s.arc(65,49,21,0,Math.PI*2),s.fill(),s.strokeStyle="#122d22",s.lineWidth=3;for(let i=0;i<3;i++){let r=43+i*7;s.beginPath(),s.moveTo(51+i*2,r),s.quadraticCurveTo(67,r-5,79-i*2,r+3),s.stroke()}St(s,t?.app==="spotify"?"listening \xB7 spotify":"recent listens \xB7 spotify",100,60,"bold 34px Arial","#f7f9f7"),St(s,"on repeat",45,383,"bold 32px Arial","#f7f9f7");for(let[i,r]of[[88,e.recent],[408,e.repeat]])r.forEach((o,a)=>{let c=45+a*230;o.cover&&s.drawImage(o.cover,c,i,183,183),St(s,o.title,c,i+209,"bold 21px Arial","#ffffff",212),St(s,o.artist,c,i+233,"18px Arial","#bac4c0",217)})}function ly(s,e,t){s.fillStyle="#091322",s.fillRect(0,0,1200,675),St(s,"recent games",45,62,"bold 37px Georgia","#efc877"),St(s,"league of legends",836,61,"bold 34px Georgia","#f5ede4");let n=Math.max(1,...e.map(i=>i.damage||0));e.forEach((i,r)=>{let o=91+r*112,a=i.win?"#77ddcf":"#ed9388";s.fillStyle=i.win?"#102c34":"#30212b",s.fillRect(42,o,1116,102);let c=t.get(i.champion);c&&s.drawImage(c,55,o+10,82,82),St(s,i.champion,160,o+44,"bold 29px Georgia","#f8ede2",275),St(s,i.queue,160,o+77,"22px Arial","#a7bac9",275),St(s,i.win?"win":"loss",450,o+44,"bold 27px Arial",a),St(s,i.minutes+" min",450,o+77,"20px Arial","#a7bac9"),St(s,[i.kills,i.deaths,i.assists].join(" / "),626,o+62,"bold 29px monospace","#f8ede2"),St(s,Number(i.damage).toLocaleString("en-US")+" damage",901,o+46,"22px Arial","#e8e7e2"),s.fillStyle=a,s.fillRect(901,o+64,216*i.damage/n,7)})}function uy(s){let e=Ao(s,"tv",1200,675),t=["spotify","league","fireplace","off"],n=document.createElement("video");n.muted=n.loop=n.playsInline=!0,n.preload="none",n.src="./assets/fireplace.mp4";let i=new Zr(n);i.colorSpace=_t;let r=e.material.map,o=0,a=!1;function c(){a||t[o]==="fireplace"?n.play().catch(()=>{}):n.pause()}return{fire:i,project(l){a=l,c()},mode:()=>t[o],next(){o=(o+1)%t.length;let l=t[o]==="fireplace";e.material.map=l?i:r,e.material.needsUpdate=!0,c()},draw(l,u,h){t[o]!=="fireplace"&&(t[o]==="spotify"&&cy(e.ctx,l,h),t[o]==="league"&&ly(e.ctx,u,l.champions),t[o]==="off"&&(e.ctx.fillStyle="#060809",e.ctx.fillRect(0,0,1200,675)),e.refresh())}}}function hy(s){let e=Ao(s,"tidbyt",320,160),t=lp(64,32),n=e.ctx,i={ocean:"#17579b",ember:"#af3918",aurora:"#0b925f",lavender:"#9262db",forest:"#36732a",mono:"#6a707b",sunset:"#c53553"},r=Object.keys(i),o,a=0,c=.9;return{async poll(){let l=await Ic("https://apt-tidbyt-live.bensonperry.workers.dev/latest");if(!l.ok)return;let u=await Wu("data:image/png;base64,"+l.fgPngBase64);u&&(o=u);let h=l.styles?.filter(p=>Object.hasOwn(i,p));return h?.length&&(r=h),c=Math.max(.35,Math.min(1,(l.brightness||90)/100)),l.presence},next(){a++},draw(l){let u=r[(Math.floor(Date.now()/15e3)+a)%r.length],h=31+18*Math.sin(.65*l),p=16+12*Math.cos(.41*l),f=t.createRadialGradient(h,p,0,h,p,39);f.addColorStop(0,i[u]),f.addColorStop(1,"#030815"),t.fillStyle=f,t.fillRect(0,0,64,32),o?(t.globalCompositeOperation="screen",t.drawImage(o,0,0,64,32),t.globalCompositeOperation="source-over"):St(t,Xu.format(new Date),2,20,"bold 11px monospace","white",61),n.fillStyle="#030406",n.fillRect(0,0,320,160),n.imageSmoothingEnabled=!1,n.globalAlpha=c,n.drawImage(t.canvas,0,0,320,160),n.globalAlpha=1;for(let x=0;x<320;x+=5)n.fillRect(x,0,1,160);for(let x=0;x<160;x+=5)n.fillRect(0,x,320,1);e.refresh()}}}function fy(s,e){let t=Xu.format(e).split(" ")[0].padStart(5),n=s.ctx;n.fillStyle="#06090c",n.fillRect(0,0,256,106);let i=[63,6,91,79,102,109,125,7,127,111],r="#b5e9ff";n.fillStyle=r,n.shadowBlur=8,n.shadowColor="#55adff";for(let o=0;o<t.length;o++){let a=[17,67,124,148,198][o],c=t[o];c===":"?e.getSeconds()%2===0&&(n.fillRect(a,35,8,8),n.fillRect(a,62,8,8)):[[4,0,33,6],[36,5,6,32],[36,42,6,32],[4,73,33,6],[0,42,6,32],[0,5,6,32],[4,36,33,6]].forEach(([u,h,p,f],x)=>{i[c]&1<<x&&n.fillRect(a+u,13+h,p,f)})}s.refresh()}function dy(s,e){let t=s.createLinearGradient(0,0,0,162);t.addColorStop(0,"#1e2b47"),t.addColorStop(.62,"#805666"),t.addColorStop(1,"#e6a16e"),s.fillStyle=t,s.fillRect(0,0,1200,162);for(let i=1;i<74;i++){let r=(i*239.1+e*.32)%1200,o=9+(i*i*43+i*13)%77;St(s,i%7?"\xB7":"+",r,o,"12px monospace",i%4?"#bfaeb2":"#f8dcbb")}s.fillStyle="#ffdec0",s.beginPath(),s.arc(959,44,18,0,Math.PI*2),s.fill();for(let i=0;i<38;i++){let r=i*32,o=65+i*37%69,a=i%3?"#232839":"#38334a";s.fillStyle=a,s.fillRect(r,o,31,162-o),i%4===0&&s.fillRect(r+6,o-11,16,11),i%9===0&&s.fillRect(r+13,o-28,2,28);for(let c=o+10;c<156;c+=11)for(let l=0;l<3;l++){let u=Math.sin(i*712+c*14+l*563+Math.floor(e*.4+i)*.07);u>.02&&(s.fillStyle=u>.68?"#f5ce8e":"#a88068",s.fillRect(r+5+8*l,c,4,6))}}s.fillStyle="#222d42",s.fillRect(0,148,1200,14);for(let i=0;i<138;i++){let r=4*Math.sin(e+i*8.15);s.fillStyle=i%5?"#505773":"#be976e",s.fillRect(83*i%1200+r,149+i*i%12,7+r,1)}St(s,"\xB7 \xB7 \u2708",(e*25+425)%1260-54,29,"16px monospace","#ecdbc4")}function py(s){let e=Ao(s,"monitor",1200,532),t=e.ctx,n=[];function i(a,c,l,u,h){h&&/^(https:|mailto:)/.test(h.href)&&n.push({x:a,y:c,w:l,h:u,href:h.href})}function r(a,c,l,u,h="18px Georgia"){let p=St(t,a.label,c,l,h,"#344d57",u);return i(c-3,l-18,p+6,22,a),p}function o(a){n.length=0,t.fillStyle="#f6f1e8",t.fillRect(0,162,1200,370),St(t,"benson perry",36,204,"bold 31px Georgia","#4a3b31"),i(34,175,211,33,{href:To});let c=298;for(let l of a.nav)c+=r(l,c,202,144,"19px Georgia")+22;St(t,"projects",36,246,"bold 22px Georgia","#5e5144"),St(t,"thoughts",787,246,"bold 22px Georgia","#5e5144"),a.projects.slice(0,27).forEach((l,u)=>{let h=Math.ceil(Math.min(27,a.projects.length)/3);r(l,36+243*Math.floor(u/h),278+26*(u%h),231)}),a.thoughts.slice(0,5).forEach((l,u)=>r(l,787,278+u*24,379)),St(t,"recent listens",787,414,"bold 20px Georgia","#5e5144"),a.recent.forEach((l,u)=>{let h=787+u*73;l.cover&&t.drawImage(l.cover,h,425,63,63),i(h,425,63,63,l)})}return{power:e.power,drawSite:o,animate(a,c){dy(t,a),t.fillStyle="#151a22",t.fillRect(0,504,1200,28),c&&(t.fillStyle=c.active?"#65d4a7":"#74797c",t.beginPath(),t.arc(25,518,5,0,Math.PI*2),t.fill(),St(t,{league:"playing league",spotify:"listening \xB7 spotify"}[c.app]||(c.active?"online at desk":"away"),41,524,"16px Arial","#d7dbe5")),St(t,Xu.format(new Date),1095,524,"16px Arial","#e2e6ed"),e.refresh()},open(a){let c=a.x*1200,l=(1-a.y)*532,u=n.find(h=>c>=h.x&&c<h.x+h.w&&l>=h.y&&l<h.y+h.h);window.open(u?.href||To,"_blank","noopener,noreferrer")}}}function my(s){let e=Ao(s,"portraitMonitor",480,832),t=e.ctx,n=`import * as THREE from 'three'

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

requestAnimationFrame(frame)`;return t.fillStyle="#171a24",t.fillRect(0,0,480,832),St(t,"apartment.js",24,31,"bold 16px monospace","#d5e5fb"),n.split(`
`).forEach((i,r)=>{let o=68+r*22;St(t,String(r+1),19,o,"15px monospace","#636f82");let a=56;for(let c of i.split(/(\b\w+\b)/)){let l="#becbda";/^(import|from|const|function|for|if|of|new)$/.test(c)?l="#dda1f3":/^[A-Z]/.test(c)?l="#66d6d4":/^\d+$/.test(c)?l="#fac68f":i.includes(c+"(")&&(l="#84b8f6"),a+=St(t,c,a,o,"16px monospace",l)}}),e.refresh(),e}function up(s){let e=uy(s),t=py(s),n=my(s),i=hy(s),r=Ao(s,"ovenClock",256,106),o=cp(s,[["monitor",1200],["portraitMonitor",460]]),a={recent:[],repeat:[],nav:[],projects:[],thoughts:[],champions:new Map},c=[],l,u=!0,h=0,p=0,f=0,x=0,g=-1,m=()=>e.draw(a,c,l);function d(){ay().then(_=>{if(!_.projects.length&&!_.recent.length)return;a=_,t.drawSite(a),f=0,m();let v=[..._.recent,..._.repeat];Promise.all(v.map(async b=>{let T=await oy(b.href);T&&(b.cover=T)})).then(()=>{a===_&&m()})}).catch(()=>{}),Promise.allSettled([Ic("/league-history.json"),Ic("/league-client-history.json")]).then(([_,v])=>{let b=[..._.value?.recent||[],...v.value?.games||[]];if(!b.length)return;let T=new Map(b.map(w=>[String(w.gameId),w]));c=Array.from(T.values()).sort((w,E)=>E.startedAt-w.startedAt).slice(0,5),m()})}return t.drawSite(a),m(),{getMode:e.mode,fire:e.fire,project:e.project,sites:o,getPresence:()=>l,setMonitors(_){u=_,t.power(_),n.power(_),f=0},activate(_,v){switch(_){case"tv":case"remote":return e.next(),m(),!0;case"tidbyt":return i.next(),x=0,!0;case"monitor":return!u||!v?!1:(o.click(_,v)||t.open(v),!0);case"portraitMonitor":return!u||!v?!1:(o.click(_,v)||window.open(To,"_blank","noopener,noreferrer"),!0);default:return!1}},update(_,v=0){_>=h&&(h=_+60,d()),_>=p&&(p=_+30,i.poll().then(b=>{b&&b.app!==l?.app&&e.draw(a,c,b),b&&(l=b)}).catch(()=>{})),u&&v>-.5&&_>=f&&(f=_+.25,t.animate(_,l)),v<1.5&&_>=x&&(x=_+.14,i.draw(_)),g!==Math.floor(_)&&(g=Math.floor(_),fy(r,new Date))}}}var Ts=s=>"https://is1-ssl.mzstatic.com/image/thumb/"+s+"/600x600bb.jpg",Sr=[["Linkin Park","Hybrid Theory","Cure for the Itch","linkin-park-cure-for-the-itch",Ts("Music115/v4/53/a7/7f/53a77fab-c54c-a57b-8130-248fc12d0c80/093624948995.jpg")],["Despised Icon","The Ills of Modern Man","A Fractured Hand","despised-icon-a-fractured-hand",Ts("Music114/v4/c7/dd/79/c7dd799e-5286-992b-5e93-4d5df07655a1/886443596917.jpg")],["As Blood Runs Black","Allegiance","Legends Never Die","as-blood-runs-black-legends-never-die",Ts("Music124/v4/34/ba/87/34ba87f5-8698-4f10-4dae-7533426a83c0/661278232120_cover.jpg")],["Neutral Milk Hotel","In the Aeroplane Over the Sea","In the Aeroplane Over the Sea","neutral-milk-hotel-in-the-aeroplane-over-the-sea",Ts("Music221/v4/12/e3/5c/12e35c39-de5c-b501-3ef0-00f19fb3d513/56627.jpg")],["Catch the Sun","Aspiration","Confession","catch-the-sun-confession",Ts("Music221/v4/05/73/0f/05730f80-fbe8-b1a3-18b2-5bd09c3c96ad/0.jpg")],["Horse the Band","The Mechanical Hand","A Million Exploding Suns","horse-the-band-a-million-exploding-suns","./assets/records/horse-the-band-the-mechanical-hand.jpg"],["Protest the Hero","Kezia","Turn Soonest to the Sea","protest-the-hero-turn-soonest-to-the-sea",Ts("Music128/v4/06/86/3c/06863c0d-aec4-785e-5301-7e54da27ad5c/4050538155617.jpg")],["The Acacia Strain","The Dead Walk","Whoa! Shut It Down","the-acacia-strain-whoa-shut-it-down",Ts("Music1/v4/91/f9/4d/91f94d56-32df-5b53-b286-f569a84e6eea/656191003339.jpg")],["Have Heart","The Things We Carry","The Unbreakable","have-heart-the-unbreakable","./assets/records/have-heart-the-things-we-carry.jpg"]].map(([s,e,t,n,i])=>({artist:s,album:e,song:t,art:i,clip:"./assets/records/"+n+".m4a?v=1"})),xy="https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/9b/e6/bf/9be6bf95-f257-4d59-51ff-b26e22c393e2/MOSH143FDR-PACKSHOT.jpg/1024x1024bb.jpg",Pc=new Map;function hp(s){if(!Pc.has(s)){let e=new Image;e.crossOrigin="anonymous",e.src=s,Pc.set(s,e.decode().then(()=>e,()=>(Pc.delete(s),null)))}return Pc.get(s)}function fp(s){let e=new as(s);return e.colorSpace=_t,e.anisotropy=8,e}function qu(s,e){let t=s.canvas.width,n=t/2;s.clearRect(0,0,t,t),s.fillStyle="#0b0b0c",s.beginPath(),s.arc(n,n,n,0,Math.PI*2),s.fill();for(let r=n*.36;r<n*.985;r+=1.5){let o=r>n*.94||r>n*.6&&r<n*.61||r>n*.78&&r<n*.79;s.strokeStyle=o?"#18181a":Math.random()<.5?"#121214":"#0d0d0e",s.lineWidth=1,s.beginPath(),s.arc(n,n,r,0,Math.PI*2),s.stroke()}let i=s.createConicGradient(0,n,n);for(let[r,o]of[[0,0],[.1,.07],[.2,0],[.5,0],[.6,.07],[.7,0],[1,0]])i.addColorStop(r,`rgba(255,255,255,${o})`);s.fillStyle=i,s.beginPath(),s.arc(n,n,n*.985,0,Math.PI*2),s.arc(n,n,n*.36,0,Math.PI*2,!0),s.fill(),s.save(),s.beginPath(),s.arc(n,n,n*.34,0,Math.PI*2),s.clip(),e?s.drawImage(e,n-n*.34,n-n*.34,n*.68,n*.68):(s.fillStyle="#c9b48a",s.fillRect(0,0,t,t)),s.restore(),s.fillStyle="#111",s.beginPath(),s.arc(n,n,n*.022,0,Math.PI*2),s.fill()}var dp=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2;function pp(s,e){let t=s.get("vinyl"),n=t.children[0].material.uniforms.surface,i=n.value;hp(xy).then(C=>{if(!C)return;let A=new Ct(C);A.colorSpace=_t,A.wrapS=i.wrapS,A.wrapT=i.wrapT,A.anisotropy=8,A.needsUpdate=!0,n.value===i&&(n.value=A),i=A});let r=document.createElement("canvas").getContext("2d");r.canvas.width=r.canvas.height=640;let o=fp(r.canvas),a=document.createElement("canvas").getContext("2d");a.canvas.width=a.canvas.height=1024;let c=fp(a.canvas);qu(a,null);let l=new $n(.148,.148,.0018,96,1);l.rotateX(Math.PI/2);let u=new Ke(l,[new kt({color:789517,roughness:.4}),new kt({map:c,roughness:.36,metalness:.05}),new kt({map:c,roughness:.36,metalness:.05})]);u.name="vinyl",u.visible=!1,u.rotation.order="XYZ",t.add(u);let h=new Audio;h.preload="auto";let p=document.createElement("output");p.id="record",p.hidden=!0,document.body.append(p);let f,x=-1,g=-1,m=!1,d=0,_=0,v=0;h.addEventListener("ended",()=>{m=!0});async function b(C){let A=Sr[C],M=await hp(A.art);g===C&&(M&&(r.drawImage(M,0,0,640,640),o.needsUpdate=!0,n.value=o),qu(a,M),c.needsUpdate=!0)}function T(C){if(clearTimeout(f),!C){p.hidden=!0;return}p.textContent=`\u266A ${C.song} \u2014 ${C.artist}`,p.hidden=!1,f=setTimeout(()=>{p.hidden=!0},5e3)}function w(){return x=(Math.max(x,g)+1)%(Sr.length+1),x===Sr.length&&(x=-1),m=!1,x>=0?(h.src=Sr[x].clip,e.vinyl(h,t.position),h.play().catch(()=>{})):h.pause(),T(Sr[x]),!0}function E(C){let A=0;if(g!==x?d<.002&&(g=x,g>=0?b(g):(n.value=i,qu(a,null),c.needsUpdate=!0)):g>=0&&!m&&(A=1),d=A>d?Math.min(A,d+C/1.1):Math.max(A,d-C/.8),e.vinylLevel?.(g===x&&x>=0?yt.smoothstep(d,.35,.9):0),v=yt.damp(v,d>.45?3.49:0,2.2,C),_-=v*C,u.visible=d>0,!u.visible)return;let M=dp(Math.min(1,d/.45)),I=dp(Math.max(0,(d-.45)/.55)),F=.004*Math.sin(performance.now()*.0021)*I;u.position.set(0,.1*M-.03*I+F,-.0095+.27*I),u.rotation.set(-.42*I,0,_)}return{activate:w,update:E,albums:Sr,get out(){return d}}}var gy=[[1,"tissues",-5.252,.51,.039,.22],[2,"candle",-5.119,.484,.053,.75],[22,"plush",-5.933,.795,.035,.27],[24,"hat",-5.908,1.655,1.24,.32],[25,"wooden box",-3.036,1.881,-.734,.43],[8,"cookbooks",-3.305,1.883,-.712,.64],[31,"dish soap",-.962,1.032,.329,.54],[95,"waste bin",-.606,.165,-.904,.21],[94,"hand soap",.492,.932,-1.105,.56],[100,"cleanser",-.028,.904,-1.047,.51],[55,"books",4.44,.578,1.445,.64],[56,"cards",4.433,.552,1.299,.4],[58,"roller",4.175,.71,1.506,.2],[1,"bedside tissues",5.565,.649,1.5,.22],[82,"wicker basket",2.066,.125,-.514,.24],[83,"mouse",3.066,.776,-.782,.46],[85,"can",2.365,.806,-.705,.21],[1,"bar tissues",1.742,1.038,.201,.22]];function mp(s,e,t){let n=[],i=new z;for(let r of s.values())for(let o of r.children){if(o.userData.file!=="objects.webp")continue;let{index:a,attributes:c}=o.geometry,{position:l,uv:u}=c,h=f=>Math.floor(11*u.getX(f))+11*Math.floor(11*(1-u.getY(f))),p=0;for(let f=0;f<l.count;){let I=function(D){C.visible!==D&&(C.visible=D,D?a.array.fill(0,m,m+M.length):a.array.set(M,m),a.addUpdateRange(m,M.length),a.needsUpdate=!0)},x=h(f),g=new it;do g.expandByPoint(i.fromBufferAttribute(l,f++));while(f<l.count&&h(f)===x);let m=p;for(;p<a.count&&a.array[p]<f;)p++;let d=g.getCenter(new z),_=gy.find(([D,,N,V,P])=>D===x&&d.distanceToSquared(i.set(N,V,P))<4e-4);if(!_||p===m)continue;let[,v,,,,b]=_,T=g.getSize(new z),w=.48*Math.min(T.x,T.y,T.z),E=new ct;for(let[D,N]of Object.entries(c))E.setAttribute(D,N);E.setIndex(new We(a.array.slice(m,p),1)),E.boundingSphere=g.getBoundingSphere(new ht);let C=new Vt,A=new Ke(E,o.material);A.position.copy(d).negate(),C.position.copy(d),C.name=v,C.add(A),C.visible=!1,r.parent.add(C);let M=E.index.array;for(let D of e)D.getSize(i).length()>T.length()*1.5||(D.getCenter(i).sub(d).divide(T),i.length()<.53&&(D.drifter=C));let F=t(C.position,w);n.push({object:C,name:v,density:b,particles:[F],links:[],quiet:0,launch(){I(!0)},restore(){I(!1),C.quaternion.identity()},sync(){let D=Math.min(1,F.immersion*5),N=this.phase+this.age*2.7;C.rotation.set(D*(.095*Math.sin(N)+F.v.z*.21),this.age*.31*Math.cos(this.phase),D*(.12*Math.cos(N*.75)-F.v.x*.21),"YXZ")}})}}return n}var It=z,Wt=yt.clamp,Kt=1/120,Zu=Math.PI/180,vy=new It(0,1,0),Lc=new It;function Dc(s,e){return{p:s,start:s.clone(),v:new It,old:s.clone(),radius:e}}function _y(s,e){let t=e==="pillow:sofa",n=t?17:[10,9,21,17][Number(e.at(-1))-1],i=t?-15:[2.6,-2,4,-5][Number(e.at(-1))-1],r=new xt().setFromEuler(new Zt(n*Zu,i*Zu,0,"YXZ")),o=r.clone().invert(),a=t?3:5,c=t?.228:.603,l=t?.207:.282,u=t?.069:.084,h=s.position.clone(),p=[],f=[],x=new It,g=new It,m=new It,d=new It,_=new It,v=new Ie,b=new xt,T=new xt,w=[];for(let M=0;M<3;M++)for(let I=0;I<a;I++){let F=new It((I/(a-1)-.5)*c,(M-1)*l/2,0),D=u+(I===(a-1)/2&&M===1?.01:0),N=Dc(F.clone().applyQuaternion(r).add(h),D);N.rest=F,N.offset=new It,p.push(N)}function E(M,I,F){let D=p[M],N=p[I];f.push({a:D,b:N,length:D.p.distanceTo(N.p),strength:F})}for(let M=0;M<p.length;M++){let I=M%a,F=M/a|0;I&&E(M,M-1,.88),F&&E(M,M-a,.88),I&&F&&(E(M,M-a-1,.62),E(M-1,M-a,.62)),I>1&&E(M,M-2,.32),F>1&&E(M,M-2*a,.32)}s.traverse(M=>{if(!M.isMesh)return;let I=M.geometry,F=I.getAttribute("position"),D=F.array.slice();F.setUsage(Ft);let N=new Float32Array(F.count*2),V=new Uint8Array(F.count);for(let P=0;P<F.count;P++){d.fromBufferAttribute(F,P).sub(h).applyQuaternion(o);let k=Wt((d.x/c+.5)*(a-1),0,a-1.00001),B=Wt(2*d.y/l+1,0,1.99999);V[P]=Math.floor(B)*a+Math.floor(k),N[2*P]=k%1,N[2*P+1]=B%1}I.computeBoundingSphere(),I.boundingSphere.radius+=.13,I.boundingBox&&I.boundingBox.expandByScalar(.13),w.push({attr:F,rest:D,uv:N,ids:V})});function C(){_.set(0,0,0);for(let M of p)_.add(M.p);_.multiplyScalar(1/p.length),x.subVectors(p[2*a-1].p,p[a].p).normalize(),g.subVectors(p[2*a+1].p,p[1].p),m.crossVectors(x,g).normalize(),g.crossVectors(m,x),b.setFromRotationMatrix(v.makeBasis(x,g,m)).normalize(),s.quaternion.multiplyQuaternions(b,o),s.position.copy(_),T.copy(s.quaternion).invert();for(let M of p)M.offset.subVectors(M.p,_).applyQuaternion(T).add(h).sub(M.start);for(let{attr:M,rest:I,uv:F,ids:D}of w){for(let N=0;N<M.count;N++){let V=D[N],P=F[2*N],k=F[2*N+1],B=p[V].offset,H=p[V+1].offset,Y=p[V+a].offset,q=p[V+a+1].offset;d.copy(B).multiplyScalar((1-P)*(1-k)).addScaledVector(H,P*(1-k)).addScaledVector(Y,(1-P)*k).addScaledVector(q,P*k),M.setXYZ(N,I[3*N]+d.x,I[3*N+1]+d.y,I[3*N+2]+d.z)}M.needsUpdate=!0}}function A(){s.position.copy(h),s.quaternion.identity();for(let{attr:M,rest:I}of w)M.array.set(I),M.needsUpdate=!0}return{name:e,object:s,particles:p,links:f,sync:C,restore:A,initial:r,active:!1,quiet:0}}function yy(s,e,t){if(!s)return null;let n=s.position.clone(),i=new It,r=new It,o=[];s.traverse(x=>{if(!x.isMesh)return;let{position:g,normal:m}=x.geometry.attributes,d=[];for(let _=0;_<g.count;_++)g.getY(_)>.355||d.push([_,g.getX(_)-n.x,g.getZ(_)-n.z,m.getX(_),m.getZ(_)]);d.length&&o.push({position:g,normal:m,vertices:d})});let a=0,c=1,l=0,u={};function h(){let x=s.rotation.y,g=Math.cos(x),m=Math.sin(x);for(let{position:d,normal:_,vertices:v}of o){for(let[b,T,w,E,C]of v)d.setX(b,n.x+T*g-w*m),d.setZ(b,n.z+w*g+T*m),_.setX(b,E*g-C*m),_.setZ(b,C*g+E*m);d.needsUpdate=_.needsUpdate=!0}}function p(x,g,m){r.subVectors(s.position,x),r.y=0,i.addScaledVector(r.normalize(),g).clampLength(0,2.15),a=Wt(a+m,-14,14)}function f(x){let g=s.position,d=t?.wet&&t.sample(g.x,g.z,u).depth>0?Wt(u.level-.55,0,1.46):0;if(d>0||g.y>n.y){l+=x;let b=.016*Math.sin(3*l);i.y+=((n.y+d+b-g.y)*37-i.y*7)*x,d>0&&(i.x+=x*(Wt(u.vx,-1,1)+.22*Math.sin(l*.68)),i.z+=x*(Wt(u.vz,-1,1)+.27*Math.cos(l*.52)),a+=x*(.31*Math.sin(.87*l)+i.x-i.z))}else if(i.lengthSq()<1e-5&&Math.abs(a)<.006)return;g.addScaledVector(i,x),g.y>1.49&&(g.y=1.49,i.y=0),g.y<=n.y&&(g.y=n.y,i.y=0);let _=Wt(g.x,2.33,3.5),v=Wt(g.z,-.263,.844);_!==g.x&&(i.x*=-.32),v!==g.z&&(i.z*=-.32),g.x=_,g.z=v,s.rotation.y+=a*x,i.multiplyScalar(Math.exp(-3.2*x)),a*=Math.exp(-1.24*x),h()}return{update:f,push:p,position:s.position,activate(x){c=-c,p(x,.89,c*10.4),e("roll",s.position)},reset(){i.set(0,0,0),a=l=0,c=1,s.position.copy(n),s.quaternion.identity(),h()}}}function by(s,e,t){let n=(...h)=>new it(new It(...h.slice(0,3)),new It(...h.slice(3))),i=e.map(h=>n(...h)),r=[];function o(h,p,f=0){let x=s.get(h);x&&r.push({node:x,bounds:p,yaw:f,origin:x.position.clone(),angle:x.rotation.y+f})}if(t){let h=(p,f,x,...g)=>{let m=i.findIndex(({min:d})=>d.x===p&&d.y===f&&d.z===x);m>=0&&i.splice(m,1,...g)};i.push(n(-4.03,.006,.786,-3.7,.354,1.238));for(let[p,f,x]of[[-5.7263,0,-.7],[-5.8551,.34,-.6124],[-5.5802,.358,-.7023],[-5.3018,.34,-.8879],[-5.2951,.385,-.8814],[-5.2935,.42,-.8836],[-5.0505,.34,-.9994],[-5.0463,.371,-.9929],[-5.0414,.424,-.9869]])h(p,f,x);h(-.07,0,-1.205,n(-.073,.004,-1.197,.607,.848,-.654)),h(-.51,0,-1.17,n(-.51,.004,-1.17,-.09,.82,-.945),n(-.49,.004,-.945,-.11,.416,-.45)),h(-3.5,.04,-1.3,n(-3.5,.002,-1.3,-2.86,1.84,-.751),n(-3.5,.002,-.751,-3.45,1.84,-.6),n(-2.91,.002,-.751,-2.86,1.84,-.6)),h(-5.58,.175,-.05,n(-5.58,.175,-.05,-4.96,.442,.56),n(-4.96,.175,-.05,-4.36,.442,.098),n(-4.96,.175,.098,-4.36,.295,.56),n(-4.96,.295,.51,-4.36,.405,.53),n(-4.41,.295,.098,-4.39,.405,.53)),h(-4.7487,.446,.3077),h(-4.6327,.446,.3951),h(5.7604,.265,-.5674,n(5.76,.265,-.567,7.33,.618,1.492)),h(5.6828,.2794,-.6553,n(5.71,.279,-.628,7.38,.682,.985)),h(5.6911,.5927,.4375,n(5.79,.682,.77,7.3,.735,1.016)),h(-4.81,.45,.8426,n(-4.78,.49,1.246,-4.31,.94,1.5)),h(.672,.38,-.4705,n(.677,.022,-1.2,.751,.481,.24),n(.707,.06,-1.209,1.395,.153,.257));for(let[p,f,x,g,m,d,_,v]of t.obbs){let b=p===-5.34&&x===-.74?[n(-g,.147,-d,g,.572,d),...[-.535,.535].flatMap(T=>[-.15,.15].map(w=>n(T-.02,0,w-.02,T+.02,.15,w+.02)))]:[n(-g,f,-d,g,m,d)];r.push({origin:new It(p,0,x),angle:Math.atan2(v,_),bounds:b})}}for(let h=0;h<3;h++)o("drawer:"+h,[n(-.152,-.132,-.48,.152,.132,.026)]);o("closetL",[n(-.393,.014,.002,-.003,2.074,.038)]),o("closetR",[n(.003,.014,.002,.393,2.074,.038)]),o("bathDoor",[n(0,.019,-.015,.572,2.088,.054)]);for(let[h,p]of[["freezer",.255],["fridge",.629]])o(h,[n(-.62,-p,-.044,0,p,.028),n(-.544,-p,-.158,-.076,p,-.044)]);let a=s.get("lift");a&&o("lift",[n(-4.954,.406,.106,-4.36,.442,.56),n(-4.742,.443,.312,-4.623,.539,.411)].map(h=>h.translate(a.position.clone().negate()))),o("shower",[n(-.037,-1.627,-.71,.038,-.043,0)]),o("chair",[n(-.3,0,-.3,.3,.124,.3),n(-.052,.12,-.052,.052,.42,.052),n(-.274,.389,-.224,.274,.54,.266),n(-.247,.49,-.312,.247,1.07,-.137),n(-.162,1.07,-.37,.162,1.31,-.154)],143*Zu);let c=r.filter(h=>h.node);for(let h of r){h.c=Math.cos(h.angle),h.s=Math.sin(h.angle),h.reach2=0;for(let{min:p,max:f}of h.bounds){let x=Math.max(-p.x,f.x),g=Math.max(-p.z,f.z);h.reach2=Math.max(h.reach2,(Math.hypot(x,g)+.15)**2)}}function l(h){let p=!1;for(let f of c){let{node:x,origin:g}=f,m=x.rotation.y+f.yaw,d=x.name==="shower"?-.71*x.scale.z:null;f.moved=g.distanceToSquared(x.position)>1e-12||Math.abs(m-f.angle)>1e-6||d!==null&&Math.abs(f.bounds[0].min.z-d)>1e-6,f.vx=(x.position.x-g.x)/(h*Kt),f.vz=(x.position.z-g.z)/(h*Kt),f.moved&&(p=!0,g.lerp(x.position,1/h),f.angle+=(m-f.angle)/h,f.c=Math.cos(f.angle),f.s=Math.sin(f.angle),d!==null&&(f.bounds[0].min.z+=(d-f.bounds[0].min.z)/h))}return p}let u=i.filter((h,p)=>{if(p<49)return!0;let{x:f,y:x,z:g}=h.getSize(new It);return x<.06&&f>.45&&g>.19||x>.4&&f>.26&&g>.29&&h.min.y<2.2&&h.max.z<0});return{solids:i,frames:r,moving:c,advance:l,blockers:u}}function Yu(s,e,{origin:t,c:n,s:i}){let r=e.x-t.x,o=e.z-t.z;return s.set(r*n-o*i,e.y-t.y,r*i+o*n)}function xp(s,e,t,n,i,r,o){let a=yy(s.get("chair"),n,r),c=[],l=s.get("ball"),u=new It,h=new It,p=new It,f=new It,x=new It,g=new xt,m=new kn,{solids:d,frames:_,moving:v,advance:b,blockers:T}=by(s,t,i),w=Array.from({length:32},(G,W)=>{let U=W*.5-7;return d.filter(S=>S.min.x<=U+.65&&S.max.x>=U-.15)});for(let[G,W]of s)G.startsWith("pillow:")&&c.push(_y(W,G));let E;if(l){let G=Dc(l.position,.11);E={name:"ball",object:l,particles:[G],links:[],active:!1,quiet:0,sync(){},restore(){l.quaternion.identity()}},c.push(E)}o&&r&&c.push(...mp(o,d,Dc));let C={};function A(G){let W=r.sample(G.p.x,G.p.z,C);return W.depth>0?Wt(.5+(W.level-G.p.y)/(2*G.radius),0,1):0}let M=new xt,I=new xt,F=new xt().setFromAxisAngle(vy,Math.PI),D=!1,N=null,V=.9,P=0,k=0,B=0,H=0;function Y(G){if(!(G.launch&&!G.object.visible)){if(!G.active&&G!==E&&!G.launch){for(let W=0;W<6;W++)ye(G);for(let W of G.particles)W.old.copy(W.p),W.v.set(0,0,0)}G.active=!0,G.quiet=0}}function q(G){if(N)return!1;if(G==="chair"&&a)return a.activate(e.position),!0;let W=c.find(U=>U.name===G);if(!W||W.launch)return!1;if(Y(W),W===E){e.getWorldDirection(u),u.y=0;let U=E.particles[0].v;U.addScaledVector(u.normalize(),4.25),U.y=Math.max(1.48,U.y+1.48),U.clampLength(0,7.5),W.impactUntil=k+.9,H=.28,n("kick",l.position)}else N=W,W.lifted=k,M.multiplyQuaternions(W.object.quaternion,W.initial),D=f.set(0,0,1).applyQuaternion(M).dot(e.getWorldDirection(u))>0,V=.9,n("cloth",W.object.position);return!0}function ie(G,W=Lc){if(!N)return!1;e.getWorldDirection(u);for(let U of N.particles)U.v.copy(W||Lc).multiplyScalar(G?.45:.22),G&&(U.v.addScaledVector(u,4.7),U.v.y+=1.02+U.rest.x*1.8),U.v.clampLength(0,7.5);return N.impactUntil=G?k+.8:0,Y(N),n("cloth",N.object.position),N=null,!0}function oe(){N=null,B=H=P=k=0;for(let G of c){for(let W of G.particles)W.immersion=0,W.p.copy(W.start),W.old.copy(W.start),W.v.set(0,0,0);G.restore(),G.age=G.nextWave=0,G.active=!1,G.impactUntil=0}a?.reset()}let ne=new It,te=new kn;function Z(G,W,U){return W.drifter?.visible||!G.intersectBox(W,f)?U:Math.min(U,Math.max(.18,f.distanceTo(G.origin)-.136))}function Q(){e.getWorldDirection(u),m.set(e.position,u);let G=V;for(let W of d)G=Z(m,W,G);for(let W of _){Yu(te.origin,m.origin,W),te.direction.set(u.x*W.c-u.z*W.s,u.y,u.x*W.s+u.z*W.c);for(let U of W.bounds)G=Z(te,U,G)}p.copy(e.position).addScaledVector(u,G),I.copy(e.quaternion),D&&I.multiply(F)}function le(G,W,U){if(W.drifter?.visible)return;let{p:S,radius:y}=G,{min:O,max:j}=W,$=U?Yu(ne,S,U):S;if($.x+y<=O.x||$.x-y>=j.x||$.y+y<=O.y||$.y-y>=j.y||$.z+y<=O.z||$.z-y>=j.z)return;f.copy($).clamp(O,j).sub($);let ee=f.length();if(ee>=y)return;if(ee<1e-8){let ce=Math.min($.x-O.x,j.x-$.x),Ce=Math.min($.y-O.y,j.y-$.y),Ae=Math.min($.z-O.z,j.z-$.z),he=Math.min(ce,Ce,Ae);he===ce?f.set($.x-O.x===ce?1:-1,0,0):he===Ce?f.set(0,$.y-O.y===Ce?1:-1,0):f.set(0,0,$.z-O.z===Ae?1:-1),ee=-he}else f.multiplyScalar(1/ee);if(U&&f.set(f.x*U.c+f.z*U.s,f.y,f.z*U.c-f.x*U.s),S.addScaledVector(f,ee-y),G===xe){G.displaced=!0;let ce=G.v.dot(f);ce>0&&G.v.addScaledVector(f,-ce);return}f.y<-.48&&(G.ground=!0,G.support=U);let fe=G.v.dot(f);fe>G.speed&&(G.speed=fe,G.hit.copy(f))}function _e(G){let W=w[Wt(Math.floor((G.p.x+7)*2),0,w.length-1)];for(let U of W)le(G,U);for(let U of _){let S=G.p.x-U.origin.x,y=G.p.z-U.origin.z;if(!(S*S+y*y>U.reach2))for(let O of U.bounds)le(G,O,U)}}let xe=Dc(e.position,.133);function Le(G,W,U=Lc){let S=Math.max(1,Math.ceil(W.length()/.065));xe.p=G,xe.v=U;for(let y=0;y<S;y++)G.addScaledVector(W,1/S),xe.displaced=!1,_e(xe),xe.displaced&&_e(xe),G.x=Wt(G.x,-6.01,7.665),G.y=Wt(G.y,.14,2.67),G.z=Wt(G.z,-1.21,G.x>4?1.49:1.47)}function je(G){for(let W of v)if(W.moved)for(let U of G.particles){Yu(ne,U.p,W);for(let S of W.bounds)if(S.distanceToPoint(ne)<U.radius+.025)return!0}return!1}function Be(G,W){if(!(N&&(G===N||W===N)&&k-N.lifted<.32))for(let U of G.particles)for(let S of W.particles){let y=U.radius+S.radius,O=U.p.distanceToSquared(S.p);if(O>=y*y||O<1e-10)continue;let j=Math.sqrt(O);f.subVectors(U.p,S.p).multiplyScalar(1/j);let $=G===N?.12:W===N?.88:.5;S.v.dot(f)-U.v.dot(f)>1.25&&(!G.active||!W.active)&&(!G.active&&W.impactUntil>k&&Y(G),!W.active&&G.impactUntil>k&&Y(W),f.subVectors(U.p,S.p).normalize());let fe=Math.min(y-j,.004);G.active&&U.p.addScaledVector(f,fe*(W.active?$:1)),W.active&&S.p.addScaledVector(f,-fe*(G.active?1-$:1)),f.y>.6&&(U.ground=!0),f.y<-.6&&(S.ground=!0)}}c.forEach((G,W)=>{G.phase=W*2.4,G.age=G.nextWave=0,G.density??=G===E?.15:.34;for(let U of G.particles)U.hit=new It,U.immersion=0});function ae(G,W){let U=A(G),{v:S,p:y}=G;if(U>0){let O=Math.hypot(S.x,S.z),j=!G.immersion&&S.y<-.6;if((j||O>.28)&&k>=W.nextWave&&(r.disturb(y.x,y.z,j?Math.min(.42,-S.y*.1):Math.min(.12,O*.075)),W.nextWave=k+.16),W!==N){let $=Math.min(1,U*6),ee=W.phase+W.age*.52,fe=Wt(C.vx,-1.6,1.6)+.17*Math.cos(ee),ce=Wt(C.vz,-1.6,1.6)+.18*Math.sin(.81*ee)-.12*y.z;S.x+=(fe-S.x)*Kt*3*$,S.z+=(ce-S.z)*Kt*3*$;let Ce=1+.09*Math.sin(W.phase+W.age*3.6);S.y+=Kt*(9.81*Math.min(3,Ce*U/W.density)-S.y*6*$)}}G.immersion=U}function L(G){G.age+=Kt;for(let W of G.particles)W.old.copy(W.p),W.ground=!1,W.support=null,W.speed=0,N===G?(f.copy(W.rest).applyQuaternion(M).add(p).sub(W.p),W.v.addScaledVector(f,Kt*385).multiplyScalar(Math.exp(-Kt*29))):(W.v.y-=9.81*Kt,W.v.multiplyScalar(G===E?.999:.996)),r?.wet&&ae(W,G),W.p.addScaledVector(W.v.clampLength(0,8),Kt)}function ye(G){for(let{a:W,b:U,length:S,strength:y}of G.links){f.subVectors(U.p,W.p);let O=.5*y*(1-S/Math.max(f.length(),1e-5));W.p.addScaledVector(f,O),U.p.addScaledVector(f,-O)}for(let W of G.particles)_e(W)}function be(G){let W=G===E,U=!1,S=0;for(let y of G.particles){if(y.v.subVectors(y.p,y.old).multiplyScalar(1/Kt),y.speed>.58){let $=W?.62:.075;y.v.addScaledVector(y.hit,-y.speed*$-y.hit.dot(y.v)),y.speed>1.28&&G!==N&&k>B&&(B=k+.13,n(W?"bounce":"bump",y.p,y.speed))}let O=y.support?.vx||0,j=y.support?.vz||0;if(y.ground){U=!0;let $=W?.011:.163;y.v.x+=(O-y.v.x)*$,y.v.z+=(j-y.v.z)*$}if(y.v.clampLength(0,7.5),W){h.set(y.v.z-j,0,O-y.v.x);let $=h.length()*Kt/y.radius;$>1e-7&&l.quaternion.premultiply(g.setFromAxisAngle(h.normalize(),$))}S=Math.max(S,y.v.lengthSq())}if(G.quiet=U&&S<.0025?G.quiet+Kt:0,G!==N&&G.quiet>.22){G.active=!1;for(let y of G.particles)y.v.set(0,0,0)}}function me(){k+=Kt,N&&M.slerp(I,.12);for(let G of c)G.active&&L(G);for(let G=0;G<4;G++){for(let W=0;W<c.length;W++){let U=c[W];if(!(U.launch&&!U.object.visible))for(let S=W+1;S<c.length;S++){let y=c[S];y.launch&&!y.object.visible||!(U.active||y.active)||U.object.position.distanceToSquared(y.object.position)>1.27||Be(U,y)}}for(let W of c)W.active&&ye(W)}for(let G of c)G.active&&(G.changed=!0,be(G))}function de(G,W=Lc){let U=Wt(G,0,.066);if(H-=U,H<=0&&W&&W.lengthSq()>.012&&(a&&e.position.y<1.45&&(x.subVectors(a.position,e.position),x.y=0,x.lengthSq()<.258&&x.dot(W)>0&&(a.push(e.position,Math.min(1.35,W.length()*.66),x.x*W.z-x.z*W.x),H=.18)),l&&(x.subVectors(l.position,e.position),x.lengthSq()<.094&&x.dot(W)>0))){Y(E);let S=E.particles[0].v;S.addScaledVector(W,1.2).clampLength(0,5),S.y=Math.max(S.y,.84),E.impactUntil=k+.7,H=.27,n("kick",l.position)}if(r?.wet){for(let S of c)if(!S.active){for(let y of S.particles)if(!(A(y)<S.density+.035)){S.launch?.(),Y(S);break}}}a?.update(U),P+=U;for(let S=Math.floor(P/Kt);S>0;S--){if(P-=Kt,b(S)){for(let y of c)!y.active&&(!y.launch||y.object.visible)&&je(y)&&Y(y);xe.p=e.position,xe.v=W,xe.displaced=!1;for(let y of v)if(y.moved)for(let O of y.bounds)le(xe,O,y);xe.displaced&&_e(xe)}N&&Q(),c.some(y=>y.active)&&me()}for(let S of c)S.changed&&(S.sync(),S.changed=!1)}return{update:de,reset:oe,activate:q,release:ie,move:Le,blockers:T,bodies:c,holding:()=>N!==null,adjust(G){V=Wt(V+G,.58,2.2)}}}var My=[{key:"living",center:[-5.119,.484,.053],rim:.526,drifter:"candle"},{key:"bedroom",center:[5.227,.618,1.239],rim:.656}],Sy=.013,gp=[.015,.04],vp=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,wy=`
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
}`,Ty=`
varying vec2 vUv;
uniform float lit;
void main(){
  vec2 p=vUv*2.-1.;
  float d=dot(p,p);
  float a=(exp(-d*4.)*.42+exp(-d*28.)*.45)*lit*(1.-smoothstep(.8,1.,d));
  gl_FragColor=vec4(vec3(1.,.62,.27)*a,a);
}`,Ay=`
uniform float fade;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float a=(1.-smoothstep(.2,1.,dot(p,p)))*fade;
  gl_FragColor=vec4(vec3(.62,.61,.6),a*.32);
}`;function _p(s,e,t,n,i){let r={transparent:!0,depthWrite:!1,blending:fs,side:Tt},o=new Mn(1,1).translate(0,.5,0),a=new Mn(1,1),c={},l=My.map((g,m)=>{let d=new Ke(o,new st({vertexShader:vp,fragmentShader:wy,...r,uniforms:{lit:{value:0},sway:{value:0},time:{value:0}}})),_=new Ke(a,new st({vertexShader:vp,fragmentShader:Ty,...r,uniforms:{lit:{value:0}}}));_.scale.setScalar(.26),_.renderOrder=d.renderOrder=2;let v=18,b=new Float32Array(v*3),T=new ct;T.setAttribute("position",new We(b,3));let w=new bn(T,new st({vertexShader:"uniform float size;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*(.6+position.y*30.)/-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:Ay,transparent:!0,depthWrite:!1,uniforms:{fade:{value:0},size:{value:900*.0045}}}));w.frustumCulled=d.frustumCulled=_.frustumCulled=!1,d.visible=_.visible=w.visible=!1,s.add(d,_,w);let E=new z(...g.center);return{...g,id:"candle:"+g.key,flame:d,halo:_,smoke:w,positions:b,on:!1,lit:0,snuffed:-10,seed:m*17.3,local:new z(0,g.rim-Sy-E.y,0),base:new z,center:E,sphere:new ht(E.clone(),.06),body:g.drifter?t.bodies.find(C=>C.name===g.drifter):null}}),u=new z,h=new z;function p(g){let m=l.find(d=>d.id===g);return m?(m.on=!m.on,m.on||(m.snuffed=m.time??0),m):null}function f(){for(let g of l)g.on&&(g.on=!1,g.snuffed=g.time??0)}function x(g,m,d){l.forEach((_,v)=>{_.time=g;let{flame:b,halo:T,smoke:w,body:E}=_,C=E?.object.visible;C?_.base.copy(_.local).applyQuaternion(E.object.quaternion).add(E.object.position):_.base.copy(_.local).add(_.center),_.sphere.center.set(_.base.x,_.base.y-.03,_.base.z),_.on&&!C&&n.wet&&(n.sample(_.base.x,_.base.z,c),c.depth>0&&c.level>_.base.y-.004&&(_.on=!1,_.snuffed=g)),_.lit=yt.damp(_.lit,+_.on,_.on?6:16,m);let A=_.seed+g,M=.86+.08*Math.sin(A*11.3)+.05*Math.sin(A*23.7+1.3)+.04*Math.sin(A*5.1+_.seed),I=d*(.3+.3*Math.sin(A*1.7))*Math.sin(A*7.9),F=_.lit>.01;if(b.visible=T.visible=F,F){b.position.copy(_.base),h.subVectors(e.position,_.base),b.rotation.set(0,Math.atan2(h.x,h.z),0);let N=Math.min(1,_.lit*1.25);b.scale.set(gp[0]*(.85+.15*N),gp[1]*N*M*(1+.15*Math.abs(I)),1),b.material.uniforms.lit.value=N,b.material.uniforms.sway.value=.12*I,b.material.uniforms.time.value=g+_.seed,T.position.copy(_.base).add(u.set(0,.012,0)),T.quaternion.copy(e.quaternion),T.material.uniforms.lit.value=_.lit*M}i.candles.value[v].set(_.base.x,_.base.y+.014,_.base.z,_.lit*M);let D=g-_.snuffed;if(w.visible=D<3.2,w.visible){w.position.copy(_.base);let N=_.positions;for(let V=0;V<N.length/3;V++){let P=D*.075-V*.0055;N[3*V]=.006*Math.sin(P*90+_.seed)*P*12,N[3*V+1]=P<0?-50:P+.004,N[3*V+2]=.006*Math.cos(P*70+_.seed)*P*12}w.geometry.attributes.position.needsUpdate=!0,w.material.uniforms.fade.value=(1-Math.min(1,D/3.2))*Math.min(1,D*8)}})}return{list:l,toggle:p,out:f,update:x,any:()=>l.some(g=>g.on)}}var{damp:Xn,clamp:L3,smoothstep:ju}=yt,Ey=new Intl.DateTimeFormat("en-GB",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),yp=["living","office","bedroom"],bp={westN:.6,westS:.06,eastN:.96,eastS:.92},Cy=new Pe("#9ec9e7"),Ry=new Pe("#ec906d"),Iy=new Pe("#152343"),cn={sunrise:7,sunset:17.5,clouds:.18,wind:4};async function Mp(){try{let s=await fetch("https://api.open-meteo.com/v1/forecast?latitude=40.6782&longitude=-73.9442&current=cloud_cover,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=America%2FNew_York&forecast_days=1");if(!s.ok)return;let{daily:e,current:t}=await s.json(),n=i=>Number(i.slice(11,13))+Number(i.slice(14,16))/60;cn.sunrise=n(e.sunrise[0]),cn.sunset=n(e.sunset[0]),cn.clouds=t.cloud_cover*.01,cn.wind=t.wind_speed_10m,cn.weather=t.weather_code}catch{}}function Sp(s,e,t,n){let{groups:i,u:r,survey:o}=s,a=Yd(t,i),c=up(i),l=pp(i,a),u=sp(e,i,t,n);r.film.value=c.fire;let h=i.get("projector")?.children.find(q=>q.userData.flag==="glow"),p=o.boxes.slice();p.push([-6.31,0,-1.36,-6.155,2.82,1.61],[7.804,0,-1.2,7.96,2.82,1.66]);let f=Md(),x=xp(i,t,p,a.foley,o,f,s.rooms),g=Hd(e,i,r,t,f),m=Sd(e,t,f,r,g.copy,n),d=Id(e,f,a.foley,x.blockers),_=_p(e,t,x,f,r),v={flood:f,flock:d,record:l,candles:_,immersion:0,water:g.pools,screens:c,physics:x,mirrors:u,audio:a,boxes:p,lights:{living:!0,office:!0,bedroom:!0,kitchen_uc:!0,kitchen_ceil:!1},lamps:{living:!0,office:!0,bedroom:!0,bath:!0,hall:!0,happylight:!0},fans:{living:1,office:1,bedroom:1},speed:1,hue:!0,hues:{L:!0,R:!0},monitors:!0,mode:"live",blinds:{...bp}},b=-10,T=-1,w=0;function E(){Object.assign(v,{ac:!1,closetL:!1,closetR:!1,bathTap:!1,tubTap:!1,flushAt:-10,fridge:!1,freezer:!1,bathDoor:!0,shower:!1,valve:!1,tap:!1,stove:!1,lift:!1}),v.drawers=[!1,!1,!1],I(!1),Object.assign(v.blinds,bp),f.reset(),d.reset(),_.out(),v.immersion=0,x.reset(),g.reset()}E();function C(q){if(q)v.fans[q]=(v.fans[q]+1)%4;else{v.speed=(v.speed+1)%4;for(let ie of yp)v.fans[ie]=v.speed}}let A=s.rooms.get("office").children.filter(q=>q.userData.flag==="glow");function M(q){v.monitors=q,c.setMonitors(q);for(let ie of A)ie.material.uniforms.glow.value=q?1.8:0}M(v.monitors);function I(q){v.projector=q,c.project(q),h&&(h.material.uniforms.glow.value=q?4:0)}function F(){return v.projector||v.hue||v.monitors||[...Object.values(v.lamps),...Object.values(v.lights)].some(Boolean)}function D(q,ie,oe){if(x.activate(q))return!0;let[ne,te]=q.split(":");if(q==="vinyl")return l.activate();if(c.activate(q,ie))return a.foley("screen",i.get(q)?.position),!0;switch(ne){case"candle":{let Z=_.toggle(q);return Z?(a.foley(Z.on?"candle:light":"candle:blow",Z.base),!0):!1}case"duck":return d.activate(Number(te),oe),!0;case"drain":{let Z=v.water[te];if(!Z)return!1;Z.open=!Z.open;let Q=new z(...Rn[te].drain);return Z.impact(Q.x,Q.z,.59,.045),a.foley(q,Q),!0}case"tubTap":case"valve":return v[ne]=!v[ne],v[ne==="valve"?"tubTap":"valve"]=!1,a.foley(q,i.get("valve").position),!0;case"flush":if(oe-v.flushAt<5)return!0;v.flushAt=oe;break;case"closetL":case"closetR":case"bathTap":case"stove":case"fridge":case"freezer":case"bathDoor":case"tap":case"shower":case"lift":v[ne]=!v[ne];break;case"ac":case"vent":v.ac=!v.ac;break;case"projector":case"bedRemote":I(!v.projector);break;case"drawer":v.drawers[te]=!v.drawers[te];break;case"blind":v.blinds[te]=v.blinds[te]>.4?.06:te==="westN"?.71:.98;break;case"lamp":if(te in v.lamps){v.lamps[te]=!v.lamps[te];break}v.lights[te]=!v.lights[te];break;case"switch":case"ceil":te==="bath"?v.lamps.bath=!v.lamps.bath:v.lights[te]=!v.lights[te];break;case"mirror":if(te==="hall"||te==="bath")v.lamps[te]=!v.lamps[te];else return!1;break;case"fan":C(te);break;case"hue":{let Z=v.hues;te in Z?Z[te]=!Z[te]:Z.L=Z.R=!(Z.L||Z.R),v.hue=Z.L||Z.R;break}case"monitors":case"monitor":case"portraitMonitor":M(!v.monitors);break;case"master":{let Z=!F();for(let Q of[v.lights,v.lamps])for(let le in Q)Q[le]=Z;Z||I(!1),v.hues.L=v.hues.R=v.hue=Z,M(Z);break}case"echo":return b=oe,a.foley("alexa"),!0;case"reset":E();break;default:return!1}return a.foley(q,i.get(q)?.position),!0}function N(q,ie){for(let oe of i.get(q).children){let ne=oe.material.uniforms?.glow;ne&&(ne.value=ie)}}Mp(),setInterval(Mp,900*1e3);let V=Py(e),P=Wd(e),k=dd(e,r,n),B=new Vn(new Oi(.012,1,.016),new kt({color:4209207,metalness:.52}),4),H=new lt;B.frustumCulled=!1,e.add(B);function Y(q,ie,oe){let{lights:ne,lamps:te}=v;if(l.update(q),ie>=w){let[S,y,O]=Ey.format(new Date).split(":").map(Number);T=S+y/60+O/3600,w=ie+.25}let Z=v.mode==="live",Q=v.mode==="day"?1:0,le=v.mode==="dusk"?1:0;if(Z){let S=Math.min(T-cn.sunrise,cn.sunset-T);Q=ju(S,-.22,.83),le=(1-Q)*ju(S,-.84,-.03)}r.day.value=Xn(r.day.value,Q,11,q),r.dusk.value=Xn(r.dusk.value,le,11,q);let{x:_e,z:xe}=t.position,Le=_e<-3.5?ne.living||te.living:_e<-.79?ne.kitchen_ceil||ne.kitchen_uc:_e<1.48?xe<.28?te.bath:te.hall:_e<4?ne.office||te.office||te.happylight:ne.bedroom||te.bedroom;u.illuminate(r.day.value+.31*r.dusk.value,Le),u.tick(),P(ie,r.day.value,r.dusk.value,t.position),e.background.copy(Iy).lerp(Cy,r.day.value).lerp(Ry,r.dusk.value),r.time.value=ie,r.projector.value=Xn(r.projector.value,v.projector&&c.fire.image.readyState>=2?1:0,10,q);let je=Z?ju(T,(cn.sunrise+cn.sunset)/2-1.25,(cn.sunrise+cn.sunset)/2+1.25):.83;r.solar.value.set(.06+je,.06+1-je);let Be=c.getMode();Be==="fireplace"?r.tvLight.value.setRGB(.63+.09*Math.sin(ie*9)+.04*Math.cos(ie*16),.158,.029):Be==="spotify"?r.tvLight.value.setRGB(.062,.081,.071):Be==="league"?r.tvLight.value.setRGB(.053,.078,.113):r.tvLight.value.setRGB(0,0,0),r.cloud.value.set(Z?1-cn.clouds*.63:1,0),r.air.value=.015*cn.wind+.17,r.breeze.value.set(v.fans.living*.52+(v.ac?1.45:0),v.fans.office*.47,v.fans.bedroom*.48);let ae=i.get("vent");ae.rotation.z=Xn(ae.rotation.z,v.ac?.79+.14*Math.sin(ie*.736):0,5,q);for(let S of i.get("ac").children)S.userData.flag==="glow"&&(S.material.uniforms.glow.value=v.ac&&v.anyLight()?1.8:0);r.switches.value.set(+ne.living,+ne.office,+ne.bedroom,+ne.kitchen_ceil),r.lamps.value.set(+te.living,+te.office,+te.bedroom,+ne.kitchen_uc),r.extra.value.set(+te.bath,+te.hall,+te.happylight),r.hue.value.set(+v.hues.L,+v.hues.R),r.monitors.value=+v.monitors,r.fire.value=v.stove?.83+.17*Math.sin(ie*28):0,r.fridge.value=+(v.fridge||v.freezer);let L=0;for(let[S,y]of Object.entries(v.blinds)){let O=i.get("blind:"+S);O.scale.y=Xn(O.scale.y,y,6,q),r.blinds.value.setComponent(L++,1.04-.92*O.scale.y)}for(let S of yp){let y=i.get("fan:"+S);y.userData.rpm=Xn(y.userData.rpm||0,[0,1.05,3.5,8.7][v.fans[S]],2.5,q),y.rotation.y-=q*y.userData.rpm,N("ceil:"+S,ne[S]?3:0),N("lamp:"+S,te[S]?S==="office"?1.53:S==="living"?1.12:1.7:0)}for(let S of["kitchen_uc","kitchen_ceil","bath","hall","happylight"])N("lamp:"+S,ne[S]??te[S]?2.3:0);for(let S of["L","R"])N("hue:"+S,v.hues[S]?1.84:0);for(let[S,y]of[["bathDoor",1.605],["fridge",1.6],["freezer",1.6],["closetL",-1.77],["closetR",1.77]]){let O=i.get(S);O.rotation.y=Xn(O.rotation.y,v[S]?y:0,7,q)}let ye=i.get("shower");ye.scale.z=Xn(ye.scale.z,v.shower?.19:1,7,q);for(let S=0;S<v.drawers.length;S++){let y=i.get("drawer:"+S),O=y.userData.origin.z+(v.drawers[S]?.405:0);y.position.z=Xn(y.position.z,O,8,q)}let be=i.get("valve");be.rotation.z=Xn(be.rotation.z,v.valve?-1.8:v.tubTap?1.12:0,8,q),g.update(ie,q,v,r.day.value+.31*r.dusk.value),f.update(q,i.get("bathDoor").rotation.y),d.update(ie,q),_.update(ie,q,r.air.value*(1+v.fans[_e<0?"living":"bedroom"]*.4));let me=.022+.43*(r.day.value+.26*r.dusk.value)+.54*Number(Le),de=m(q,ie,me);v.immersion>.5!=de>.5&&f.wet&&(f.disturb(t.position.x,t.position.z,.56),a.foley("splash")),v.immersion=de,k(_e);let G=i.get("lift");G.userData.open=Xn(G.userData.open||0,+v.lift,7,q),G.position.copy(G.userData.origin),G.position.y+=.2*G.userData.open,G.position.z+=.14*G.userData.open;let W=.036+.2*G.userData.open,U=-.222+.14*G.userData.open;H.rotation.x=Math.atan2(U,W),H.scale.y=Math.hypot(W,U);for(let S=0;S<4;S++)H.position.set(S<2?-4.899:-4.451,.37+W/2,(S%2?.51:.36)+U/2),H.updateMatrix(),B.setMatrixAt(S,H.matrix);B.instanceMatrix.needsUpdate=!0,i.get("flames").visible=v.stove,N("flames",2*r.fire.value),i.get("coats").rotation.x=.013*Math.sin(ie*1.63)*r.air.value,N("echo",ie-b<3.6?2+Math.sin((ie-b)*5):0),i.get("hand:h").rotation.x=-T*Math.PI/6,i.get("hand:m").rotation.x=-T*2*Math.PI,i.get("hand:s").rotation.x=-T*120*Math.PI;for(let S of s.rooms.get("outside")?.children||[])S.userData.flag==="glow"&&(S.material.uniforms.glow.value=1.25*(1-r.day.value));V(ie,Z?cn.weather:0),c.update(ie,t.position.x),x.update(q,oe),a.update(ie,v,Z?cn.weather:0,T)}return Object.assign(v,{activate:D,anyLight:F,update:Y})}function Py(s){let e=new ct,t=new Float32Array(1800);for(let r=0;r<t.length;r+=3)t[r]=r%2?-6.44-Math.random()*4:8.13+Math.random()*4,t[r+1]=Math.random()*6,t[r+2]=Math.random()*7-3.5;let n=new We(t,3);e.setAttribute("position",n);let i=new bn(e,new Gi({size:.019,color:14412799,transparent:!0,opacity:.54}));return s.add(i),(r,o)=>{if(i.visible=o>=51,!i.visible)return;let a=o>=71&&o<=77;i.material.size=a?.027:.012;for(let c=1;c<t.length;c+=3)t[c]=5-(c*1.391+r*(a?.58:4.4))%6;n.needsUpdate=!0}}var ft=z,ln=s=>document.querySelector(s),{clamp:Ku,damp:$u}=yt,Ly=new Set(["ovenClock","hand:h","hand:m","hand:s","coats","flames","mirror:knife"]),Dy={tapHandle:"tap",bathHandle:"bathTap",toilet:"flush"},wr=(s,e)=>s.setAttribute("aria-pressed",String(!!e)),wp=new Set(["monitor","portraitMonitor"]);function Tp(s,e,t,n){let i=ln("#view"),r=ln("#controls"),o=ln("#aim"),{groups:a,survey:c}=e,l=new ft,u=(U,S)=>t.physics.move(U,S,l),h=new Set,p=new Map,f=new Zt(0,0,0,"YXZ"),x=!1,g=!1,m=null,d=0,_=0,v=null,b=null,T=0,w=new co,E=new Ve,C=3.65,A=[];for(let[U,S]of a)if(!Ly.has(U))for(let y of S.children)y.isMesh&&y.userData.flag!=="mirror"&&!y.isReflector&&A.push(y);let M=t.physics.blockers,I=["mirror:hall","mirror:bath"].map(U=>({id:U,box:new it().setFromObject(a.get(U).children[0])})),F=[],D=new ft,N=Object.entries(Rn).map(([U,{drain:S}])=>({id:"drain:"+U,area:new ht(new ft(...S),U==="tub"?.074:U==="bath"?.042:.055)})),V=N.find(U=>U.id==="drain:bath").area,P=M.find(U=>U.containsPoint(V.center)),k=new it(new ft(.99,.524,-1.17),new ft(1.11,.648,-.98)),B=[new ht(new ft(1.05,1.955,-.96),.102),new ht(new ft(1.05,.918,-1.12),.123)],H=[["tap",new it(new ft(-1.345,.748,-.118),new ft(-.952,.922,.254))],["tap",new it(new ft(-1.158,.92,.03),new ft(-.859,1.19,.143))],["bathTap",new it(new ft(.029,.7,-1.14),new ft(.506,.846,-.741))],["bathTap",new it(new ft(.211,.842,-1.145),new ft(.323,1.018,-.879))],["flush",new it(new ft(-.437,.2,-.88),new ft(-.165,.44,-.515))],["hue:L",new it(new ft(2.47,.735,-1.32),new ft(2.75,.82,-1.235))],["hue:R",new it(new ft(3.02,.735,-1.32),new ft(3.3,.82,-1.235))]],Y=new ht(new ft(5.344,.745,1.367),.102),q=new it(new ft(4.721,1.662,-.92),new ft(6.012,2.391,-.905)),ie=new it(new ft(-2.53,.915,-1.28),new ft(-1.82,.965,-.7)),oe=["living","office","bedroom"].map(U=>{let S="ceil:"+U;return{id:S,sphere:new ht(a.get(S).position,.135)}}),ne=[[-6.11,-.96,-.32,"westN"],[-6.11,.53,1.23,"westS"],[7.75,-1.04,-.34,"eastN"],[7.75,.44,1.14,"eastS"]];function te(U=innerWidth/2,S=innerHeight/2){s.updateMatrixWorld(),E.set(U/innerWidth*2-1,1-S/innerHeight*2),w.setFromCamera(E,s);let y=null,O=C,{origin:j,direction:$}=w.ray;for(let fe of M)fe===P&&j.y>fe.max.y&&w.ray.intersectsSphere(V)||w.ray.intersectBox(fe,D)&&(O=Math.min(O,j.distanceTo(D)+.045));F.length=0,w.far=O;for(let fe of w.intersectObjects(A,!1,F)){if(fe.distance>O)break;if(!fe.object.parent.visible||!fe.object.visible)continue;let ce=Dy[fe.object.name]||fe.object.name;O=fe.distance,ce!=="sofa"&&ce!=="bedding"&&(y={id:ce,uv:fe.uv});break}for(let fe of t.candles.list)if(w.ray.intersectSphere(fe.sphere,D)&&j.distanceTo(D)<O+.04)return{id:fe.id};let ee=t.flock.pick(w.ray,O);if(ee>=0)return{id:"duck:"+ee};if(a.has("projector")&&w.ray.intersectSphere(Y,D)&&j.distanceTo(D)<O)return{id:"projector"};if(t.projector&&w.ray.intersectBox(q,D)&&j.distanceTo(D)<O)return{id:"projector"};for(let fe of B)if(w.ray.intersectSphere(fe,D)&&j.distanceTo(D)<O)return{id:"valve"};if(w.ray.intersectBox(k,D)&&j.distanceTo(D)<O)return{id:"tubTap"};for(let{id:fe,area:ce}of N)if(j.y>ce.center.y&&w.ray.intersectSphere(ce,D)&&j.distanceTo(D)<O)return{id:fe};for(let[fe,ce]of H)w.ray.intersectBox(ce,D)&&j.distanceTo(D)<O&&(O=j.distanceTo(D),y={id:fe});for(let fe of oe)if(w.ray.intersectSphere(fe.sphere,D)&&j.distanceTo(D)<O)return{id:fe.id};if(j.y>.93&&w.ray.intersectBox(ie,D)&&j.distanceTo(D)<O)return{id:"stove"};if(Math.abs($.x)>1e-6)for(let[fe,ce,Ce,Ae]of ne){let he=(fe-j.x)/$.x;if(!(he<.03||he>O||he>3.15)&&(w.ray.at(he,D),D.z>ce&&D.z<Ce&&D.y<2.51&&D.y>(Ae==="westN"?1.48:.858)))return{id:"blind:"+Ae}}if($.z<0){for(let fe of I)if(w.ray.intersectBox(fe.box,D)&&j.distanceTo(D)<O)return{id:fe.id}}return y}function Z(){for(let U of r.querySelectorAll("[data-light]"))wr(U,t.lights[U.dataset.light]);for(let U of r.querySelectorAll("[data-time]"))wr(U,t.mode===U.dataset.time);wr(ln("#monitors"),t.monitors),wr(ln("#hue"),t.hue),ln("#master").textContent=t.anyLight()?"all lights off":"all lights on",ln("#fan").textContent="fan: "+["off","lazy","medium","turbo"][t.speed],wr(ln("#fan"),t.speed)}function Q(U){U&&x&&document.exitPointerLock(),r.hidden=!U,ln("#menu").setAttribute("aria-expanded",String(U)),Z()}function le(U){let S=ln("#sound");wr(S,U),S.textContent=U?"sound on":"sound off"}function _e(U,S){let y=t.activate(U,S,T);return t.audio.enabled!==(ln("#sound").getAttribute("aria-pressed")==="true")&&le(t.audio.enabled),r.hidden||Z(),y}function xe(U,S,y=0){if(t.physics.holding())return t.physics.release(y!==2,l),!0;if(y!==0)return!1;let O=te(U,S);return!!O&&_e(O.id,O.uv)}ln("#menu").onclick=()=>Q(r.hidden),ln("#sound").onclick=()=>le(t.audio.toggle()),r.onclick=U=>{let S=U.target.closest("button");S&&(S.dataset.time?(t.mode=S.dataset.time,Z()):_e(S.dataset.light?"ceil:"+S.dataset.light:S.id))};function Le(U,S,y=!1){let O=new ft(...U),j=t.closetL||t.closetR||Math.abs(a.get("closetL").rotation.y)>.1||a.get("closetR").rotation.y>.1;j&&U===c.bookmarks[7][1]&&(O.z=.62);let $=new xt().setFromRotationMatrix(new Ie().lookAt(O,new ft(...S),s.up));if(l.set(0,0,0),y||O.distanceTo(s.position)<.002){m=null,s.position.copy(O),s.quaternion.copy($),f.copy(s.rotation);return}let ee=s.position.clone(),fe=[ee],ce=Ne=>Ne.x>-.75&&Ne.x<1.41&&Ne.z<.35,Ce=new ft(-.24,1.44,.65),Ae=ce(ee)!==ce(O);Ae&&(t.bathDoor=!0,ce(ee)&&fe.push(Ce));let he=Math.sign(O.x-ee.x),ge=[[-1.76,1.45,.76],[-.94,1.45,.82],[.12,1.46,.82],[3.68,1.48,.84],[4.7,1.49,.84]];j&&ge.splice(3,1,[2.69,1.48,.65],[3.64,1.48,.66],[3.96,1.48,.79]),(t.fridge||t.freezer||a.get("fridge").rotation.y>.12||a.get("freezer").rotation.y>.12)&&ge.unshift([-3.72,1.35,.32],[-2.84,1.35,.35]),he<0&&ge.reverse();for(let Ne of ge)he*(Ne[0]-ee.x)>.14&&he*(O.x-Ne[0])>.14&&fe.push(new ft(...Ne));Ae&&ce(O)&&fe.push(Ce),fe.push(O),m={path:new Jr(fe),from:s.quaternion.clone(),end:$,t:0,duration:Ku(.46+ee.distanceTo(O)*.083,.5,1.42)}}c.bookmarks[0]=["living room",[-2.95,1.31,.31],[-5.43,1.04,.19]],c.bookmarks[1]=["shelves & kitchen",[-5.06,1.34,.13],[-3.29,1.31,-.48]],c.bookmarks[2]=["tv & window",[-3.89,1.25,-.1],[-5.7012,.774,-.6344]];for(let[U,[S,y,O]]of c.bookmarks.entries()){let j=document.createElement("button");j.textContent=S,j.onclick=()=>{Q(!1),Le(y,O),ln("nav [aria-current]")?.removeAttribute("aria-current"),j.setAttribute("aria-current","true"),n&&j.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})},ln("nav").append(j),U||(j.setAttribute("aria-current","true"),Le(y,O,!0))}function je(){m&&(m=null,f.copy(s.rotation))}function Be(U,S,y){je(),f.y-=U*y,f.x=Ku(f.x-S*y,-1.49,1.49)}document.addEventListener("pointerlockchange",()=>{let U=document.pointerLockElement===i;x!==U&&(g=!U),x=U,o.hidden=!x,b=null,v=null}),i.oncontextmenu=U=>U.preventDefault(),i.onpointerdown=U=>{let S=g&&U.pointerType==="mouse"&&U.button===0;!r.hidden&&(Q(!1),!S)||(i.focus(),je(),U.pointerType==="touch"?(i.setPointerCapture(U.pointerId),p.set(U.pointerId,new Ve(U.clientX,U.clientY)),v=p.size===1?{x:U.clientX,y:U.clientY,t:T}:null,p.size===2&&(_=[...p.values()][0].distanceTo([...p.values()][1]))):x?xe(void 0,void 0,U.button):(S||!xe(U.clientX,U.clientY,U.button))&&(i.setPointerCapture(U.pointerId),b=U.pointerId,U.button===0&&i.requestPointerLock&&i.requestPointerLock()?.catch(()=>{})))};let ae=new ft,L=new ft;function ye(U){if(je(),t.physics.holding()){t.physics.adjust(U);return}u(s.position,s.getWorldDirection(ae).multiplyScalar(Ku(U,-.48,.48)))}i.onpointermove=U=>{if(x){Be(U.movementX,U.movementY,.00245);return}let S=p.get(U.pointerId);if(S){let y=U.clientX,O=U.clientY,j=y-S.x,$=O-S.y;if(S.set(y,O),v&&Math.hypot(y-v.x,O-v.y)>7&&(v=null),p.size===1&&Be(j,$,.0044),p.size===2){let[ee,fe]=p.values(),ce=ee.distanceTo(fe);ye((ce-_)*.013),_=ce}}else if(b===U.pointerId)Be(U.movementX,U.movementY,.0035);else if(U.pointerType!=="touch"){let y=g?null:te(U.clientX,U.clientY);i.style.cursor=me(y)?y.id.startsWith("pillow:")?"grab":"pointer":""}},i.onpointerup=i.onpointercancel=U=>{p.delete(U.pointerId),b=null,U.type==="pointerup"&&v&&T-v.t<.42&&xe(U.clientX,U.clientY),v=null};let be=t.screens.sites;function me(U){return U?(t.monitors&&wp.has(U.id)&&U.uv?be.link(U.id,U.uv):null)??!0:!1}i.addEventListener("wheel",U=>{if(U.preventDefault(),t.monitors&&!t.physics.holding()){let S=x?te():te(U.clientX,U.clientY),y=U.deltaMode===1?16:U.deltaMode===2?innerHeight:1;if(S&&wp.has(S.id)&&S.uv&&be.scroll(S.id,S.uv,U.deltaX*y,U.deltaY*y))return}ye(-U.deltaY*.003)},{passive:!1});for(let U of document.querySelectorAll("[data-move]"))U.onpointerdown=S=>{je(),U.setPointerCapture(S.pointerId),d=Number(U.dataset.move)},U.onlostpointercapture=U.onpointerup=U.onpointercancel=()=>d=0;window.addEventListener("keydown",U=>{if(U.altKey||U.metaKey||U.ctrlKey&&U.key!=="Control")return;let S=U.key.toLowerCase();if(S==="escape"){document.pointerLockElement===i&&document.exitPointerLock(),Q(!1);return}if(!(S===" "&&U.target.tagName==="BUTTON")&&((S===" "||S.startsWith("arrow"))&&U.preventDefault(),h.add(S),!U.repeat))if(S==="g")if(t.physics.holding())t.physics.release(!1,l);else{let y=te();y?.id.startsWith("pillow:")&&_e(y.id)}else S==="m"?t.mirrors():S==="f"?_e("fan"):S==="r"?_e("reset"):S==="t"&&_e("tidbyt")}),window.onkeyup=U=>h.delete(U.key.toLowerCase()),window.onblur=()=>{h.clear(),d=0,b=null,p.clear(),v=null};let de=(U,S)=>+(h.has(U)||h.has(S)),G=0;function W(U,S){T=S;let y=de("d","arrowright")-de("a","arrowleft"),O=de("w","arrowup")-de("s","arrowdown")+d,j=de("e"," ")-de("q","control");if((y||O||j)&&je(),m){m.t=Math.min(1,m.t+U/m.duration);let $=m.t*m.t*(3-2*m.t);m.path.getPointAt($,s.position),s.quaternion.slerpQuaternions(m.from,m.end,$),m.t===1&&je()}else{let $=s.rotation;$.x=$u($.x,f.x,19,U),$.y=$u($.y,f.y,19,U),$.z=$u($.z,-y*.034,9,U),s.getWorldDirection(ae),L.set(y*Math.cos($.y),j,-y*Math.sin($.y)).addScaledVector(ae,O),L.normalize().multiplyScalar(h.has("shift")?5.1:2.3),l.lerp(L,1-Math.exp(-U*9)),l.lengthSq()>1e-6&&u(s.position,L.copy(l).multiplyScalar(U))}x&&S>G&&(G=S+.08,o.classList.toggle("hot",me(te()))),t.update(U,S,l)}return{update:W,fly:Le,pick:te,vel:l}}var Yi=s=>document.querySelector(s),Ju=Yi("#view"),Eo=matchMedia("(pointer:coarse)").matches||innerWidth<760,Cs=new _c({canvas:Ju,antialias:!0,alpha:!0,powerPreference:"high-performance"}),Es=new xi;Es.background=new Pe("#a3caed");var Ln=new wt(65,1,.032,60);Ln.rotation.order="YXZ";var Qu=Math.min(devicePixelRatio,Eo?1.6:1.5),Co=Qu,qi=0,As=0;function eh(){Cs.setPixelRatio(Co),Cs.setSize(innerWidth,innerHeight,!1),Ln.aspect=innerWidth/innerHeight,Ln.fov=Ln.aspect<.8?78:65,Ln.updateProjectionMatrix()}eh();addEventListener("resize",eh);async function Uy(){let s=await vd(Es,c=>Yi("progress").value=c),e=Sp(s,Es,Ln,Eo);yd(Es,Ln,s);let t=hd(Cs,s,Eo),n=_d(Cs,Es,Ln,s.u,Eo),i=Tp(Ln,s,e,Eo);location.hostname==="127.0.0.1"&&(window.preview={scene:Es,camera:Ln,model:s,sim:e,flight:i,pose:(c,l)=>i.fly(c,l,!0),renderer:Cs});let r=0,o=0,a=0;Yi("progress").value=.91,Cs.setAnimationLoop(c=>{let l=c/1e3,u=r?l-r:1/60,h=Math.min(.055,u);if(r=l,i.update(h,l),t(l),n(l,e),e.screens.sites.render(Ln,e.monitors,()=>Cs.render(Es,Ln)),Yi("#load")&&Yi("#load").remove(),u>.4){a=o=0;return}if(a+=u,o++,a>=.7){Yi("#stats").textContent=Math.round(o/a)+" fps \xB7 webgl2 \xB7 "+Ju.width+"\xD7"+Ju.height;let p=o/a;qi=p<46?qi+1:0,As=p>57?As+1:0;let f=e.mirrors;qi>=2&&f.quality>.5?(f.quality-=.25,qi=As=0):qi>=2&&Co>.8||As>=10&&Co<Qu?(Co=yt.clamp(Co+(qi?-.2:.1),.8,Qu),eh(),qi=As=0):As>=10&&f.quality<1&&(f.quality+=.25,qi=As=0),a=0,o=0}})}Uy().catch(s=>{console.error(s),Yi("#load").textContent="could not load apartment \u2014 tap to retry",Yi("#load").onclick=()=>location.reload()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
