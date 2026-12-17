var mf=0,Ol=1,gf=2;var Bl=1,xf=2,ri=3,Xn=0,on=1,Mt=2,Dn=0,as=1,Ei=2,zl=3,kl=4,Ia=5,Gi=100,vf=101,yf=102,_f=103,Pa=104,bf=200,mo=201,Mf=202,wf=203,da=204,pa=205,Sf=206,Tf=207,Af=208,Ef=209,Cf=210,Rf=211,If=212,Pf=213,Lf=214,La=0,Da=1,Ua=2,cs=3,Na=4,Fa=5,Oa=6,Ba=7,go=0,Df=1,Uf=2,Ci=0,Nf=1,Ff=2,Of=3,Bf=4,zf=5,kf=6,Vf=7,Tl="attached",Gf="detached",Vl=300,xs=301,vs=302,za=303,ka=304,xo=306,$n=1e3,Pn=1001,$s=1002,Bt=1003,Va=1004;var ys=1005;var Et=1006,ur=1007;var an=1008;var qn=1009,Gl=1010,Hl=1011,hr=1012,Ga=1013,Zi=1014,yn=1015,Yn=1016,Ha=1017,Wa=1018,fr=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,cn=1023,Js=1026,dr=1027,pr=1028,Xa=1029,qa=1030,Ya=1031;var ja=1033,vo=33776,yo=33777,_o=33778,bo=33779,Za=35840,Ka=35841,$a=35842,Ja=35843,Qa=36196,ec=37492,tc=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,cc=37814,lc=37815,uc=37816,hc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,vc=36495,yc=36283,_c=36284,bc=36285,Mc=36286;var ls=2300,us=2301,fa=2302,Al=2400,El=2401,Cl=2402,Hf=2500;var jl=0,Mo=1,mr=2,Wf=3200,Xf=3201;var wo=0,qf=1,Ri="",xt="srgb",zt="srgb-linear",Vr="linear",vt="srgb";var os=7680;var Rl=519,Yf=512,jf=513,Zf=514,Zl=515,Kf=516,$f=517,Jf=518,Qf=519,ma=35044,wt=35048;var Kl="300 es",Hn=2e3,Gr=2001;function $l(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ed(){let s=Qs("canvas");return s.style.display="block",s}var Ih={},er=null;function Hr(...s){let e="THREE."+s.shift();er?er("log",e,...s):console.log(e,...s)}function He(...s){let e="THREE."+s.shift();er?er("warn",e,...s):console.warn(e,...s)}function at(...s){let e="THREE."+s.shift();er?er("error",e,...s):console.error(e,...s)}function tr(...s){let e=s.join(" ");e in Ih||(Ih[e]=!0,He(...s))}function td(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=1234567,zr=Math.PI/180,hs=180/Math.PI;function Wn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[s&255]+Kt[s>>8&255]+Kt[s>>16&255]+Kt[s>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function Jl(s,e){return(s%e+e)%e}function xm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function vm(s,e,t){return s!==e?(t-s)/(e-s):0}function kr(s,e,t){return(1-t)*s+t*e}function ym(s,e,t,n){return kr(s,e,1-Math.exp(-t*n))}function _m(s,e=1){return e-Math.abs(Jl(s,e*2)-e)}function bm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Sm(s,e){return s+Math.random()*(e-s)}function Tm(s){return s*(.5-Math.random())}function Am(s){s!==void 0&&(Ph=s);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Em(s){return s*zr}function Cm(s){return s*hs}function Rm(s){return(s&s-1)===0&&s!==0}function Im(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function sn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var tt={DEG2RAD:zr,RAD2DEG:hs,generateUUID:Wn,clamp:st,euclideanModulo:Jl,mapLinear:xm,inverseLerp:vm,lerp:kr,damp:ym,pingpong:_m,smoothstep:bm,smootherstep:Mm,randInt:wm,randFloat:Sm,randFloatSpread:Tm,seededRandom:Am,degToRad:Em,radToDeg:Cm,isPowerOfTwo:Rm,ceilPowerOfTwo:Im,floorPowerOfTwo:Pm,setQuaternionFromProperEuler:Lm,normalize:nt,denormalize:sn},ze=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a>=1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*x;g<0&&(d=-d,f=-f,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),v=Math.sin(_);p=Math.sin(p*_)/v,a=Math.sin(a*_)/v,c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+x*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new P,Lh=new ht,it=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],v=i[4],y=i[7],S=i[2],M=i[5],T=i[8];return r[0]=o*x+a*_+c*S,r[3]=o*g+a*v+c*M,r[6]=o*p+a*y+c*T,r[1]=l*x+h*_+u*S,r[4]=l*g+h*v+u*M,r[7]=l*p+h*y+u*T,r[2]=d*x+f*_+m*S,r[5]=d*g+f*v+m*M,r[8]=d*p+f*y+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new it,Dh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dm(){let s={enabled:!0,workingColorSpace:zt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return tr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return tr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[zt]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),s}var ut=Dm();function vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Fs,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=Qs("canvas")),Fs.width=e.width,Fs.height=e.height;let i=Fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Um=0,nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push($c(i[o].image)):r.push($c(i[o]))}else r=$c(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function $c(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ga.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Nm=0,Jc=new P,Ct=class s extends yi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Pn,i=Pn,r=Et,o=an,a=cn,c=qn,l=s.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Wn(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case $s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case $s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Vl;Ct.DEFAULT_ANISOTROPY=1;var Ze=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,S=(p+1)/2,M=(h+d)/4,T=(u+x)/4,E=(m+g)/4;return v>y&&v>S?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=M/n,r=T/n):y>S?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=E/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=T/r,i=E/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ct(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ir=class extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(e.matrixWorld),this.union(ko)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Vo.subVectors(this.max,Pr),Os.subVectors(e.a,Pr),Bs.subVectors(e.b,Pr),zs.subVectors(e.c,Pr),Ni.subVectors(Bs,Os),Fi.subVectors(zs,Bs),ns.subVectors(Os,zs);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-ns.z,ns.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,ns.z,0,-ns.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-ns.y,ns.x,0];return!Qc(t,Os,Bs,zs,Vo)||(t=[1,0,0,0,1,0,0,0,1],!Qc(t,Os,Bs,zs,Vo))?!1:(Go.crossVectors(Ni,Fi),t=[Go.x,Go.y,Go.z],Qc(t,Os,Bs,zs,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new P,new P,new P,new P,new P,new P,new P,new P],kn=new P,ko=new We,Os=new P,Bs=new P,zs=new P,Ni=new P,Fi=new P,ns=new P,Pr=new P,Vo=new P,Go=new P,is=new P;function Qc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){is.fromArray(s,r);let a=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Fm=new We,Lr=new P,el=new P,rt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Lr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(el.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(el)),this.expandByPoint(Lr.copy(e.center).sub(el))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fi=new P,tl=new P,Ho=new P,Oi=new P,nl=new P,Wo=new P,il=new P,Tn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){tl.copy(e).add(t).multiplyScalar(.5),Ho.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ho),a=Oi.dot(this.direction),c=-Oi.dot(Ho),l=Oi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(tl).addScaledVector(Ho,d),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,i,r){nl.subVectors(t,e),Wo.subVectors(n,e),il.crossVectors(nl,Wo);let o=this.direction.dot(il),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let c=a*this.direction.dot(Wo.crossVectors(Oi,Wo));if(c<0)return null;let l=a*this.direction.dot(nl.cross(Oi));if(l<0||c+l>o)return null;let h=-a*Oi.dot(il);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Om,e,Bm)}lookAt(e,t,n){let i=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Bi.crossVectors(n,Mn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Bi.crossVectors(n,Mn)),Bi.normalize(),Xo.crossVectors(Mn,Bi),i[0]=Bi.x,i[4]=Xo.x,i[8]=Mn.x,i[1]=Bi.y,i[5]=Xo.y,i[9]=Mn.y,i[2]=Bi.z,i[6]=Xo.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],v=n[7],y=n[11],S=n[15],M=i[0],T=i[4],E=i[8],b=i[12],w=i[1],R=i[5],N=i[9],O=i[13],k=i[2],V=i[6],I=i[10],H=i[14],L=i[3],F=i[7],z=i[11],j=i[15];return r[0]=o*M+a*w+c*k+l*L,r[4]=o*T+a*R+c*V+l*F,r[8]=o*E+a*N+c*I+l*z,r[12]=o*b+a*O+c*H+l*j,r[1]=h*M+u*w+d*k+f*L,r[5]=h*T+u*R+d*V+f*F,r[9]=h*E+u*N+d*I+f*z,r[13]=h*b+u*O+d*H+f*j,r[2]=m*M+x*w+g*k+p*L,r[6]=m*T+x*R+g*V+p*F,r[10]=m*E+x*N+g*I+p*z,r[14]=m*b+x*O+g*H+p*j,r[3]=_*M+v*w+y*k+S*L,r[7]=_*T+v*R+y*V+S*F,r[11]=_*E+v*N+y*I+S*z,r[15]=_*b+v*O+y*H+S*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,v=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,y=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,S=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,M=t*_+n*v+i*y+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=_*T,e[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*T,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*T,e[4]=v*T,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*T,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*T,e[8]=y*T,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*T,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*T,e[12]=S*T,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*g+t*u*g)*T,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=c*l,v=c*h,y=c*u,S=n.x,M=n.y,T=n.z;return i[0]=(1-(x+p))*S,i[1]=(f+y)*S,i[2]=(m-v)*S,i[3]=0,i[4]=(f-y)*M,i[5]=(1-(d+p))*M,i[6]=(g+_)*M,i[7]=0,i[8]=(m+v)*T,i[9]=(g-_)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ks.set(i[0],i[1],i[2]).length(),o=ks.set(i[4],i[5],i[6]).length(),a=ks.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Vn.copy(this);let l=1/r,h=1/o,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Hn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Hn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Gr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Hn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Hn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Gr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new P,Vn=new De,Om=new P(0,0,0),Bm=new P(1,1,1),Bi=new P,Xo=new P,Mn=new P,Nh=new De,Fh=new ht,qt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zm=0,Oh=new P,Vs=new ht,di=new De,qo=new P,Dr=new P,km=new P,Vm=new ht,Bh=new P(1,0,0),zh=new P(0,1,0),kh=new P(0,0,1),Vh={type:"added"},Gm={type:"removed"},Gs={type:"childadded",child:null},sl={type:"childremoved",child:null},ft=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new qt,n=new ht,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new it}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(kh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Dr,qo,this.up):di.lookAt(qo,Dr,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),Vs.setFromRotationMatrix(di),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gm),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new P(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new P,pi=new P,rl=new P,mi=new P,Hs=new P,Ws=new P,Gh=new P,ol=new P,al=new P,cl=new P,ll=new Ze,ul=new Ze,hl=new Ze,Vi=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gn.subVectors(i,t),pi.subVectors(n,t),rl.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(pi),c=Gn.dot(rl),l=pi.dot(pi),h=pi.dot(rl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ll.setScalar(0),ul.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(e,t),ul.fromBufferAttribute(e,n),hl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(ul,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),pi.subVectors(e,t),Gn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Hs.subVectors(i,n),Ws.subVectors(r,n),ol.subVectors(e,n);let c=Hs.dot(ol),l=Ws.dot(ol);if(c<=0&&l<=0)return t.copy(n);al.subVectors(e,i);let h=Hs.dot(al),u=Ws.dot(al);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Hs,o);cl.subVectors(e,r);let f=Hs.dot(cl),m=Ws.dot(cl);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ws,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Gh.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Gh,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function fl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Jl(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=fl(o,r,e+1/3),this.g=fl(o,r,e),this.b=fl(o,r,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return ut.workingToColorSpace($t.copy(this),e),Math.round(st($t.r*255,0,255))*65536+Math.round(st($t.g*255,0,255))*256+Math.round(st($t.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace($t.copy(this),t);let n=$t.r,i=$t.g,r=$t.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=xt){ut.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,i=$t.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Yo);let n=kr(zi.h,Yo.h,t),i=kr(zi.s,Yo.s,t),r=kr(zi.l,Yo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Re;Re.NAMES=nd;var Hm=0,Jt=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=as,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends Jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xi=Wm();function Wm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function wn(s){Math.abs(s)>65504&&He("DataUtils.toHalfFloat(): Value out of range."),s=st(s,-65504,65504),xi.floatView[0]=s;let e=xi.uint32View[0],t=e>>23&511;return xi.baseTable[t]+((e&8388607)>>xi.shiftTable[t])}function jo(s){let e=s>>10;return xi.uint32View[0]=xi.mantissaTable[xi.offsetTable[e]+(s&1023)]+xi.exponentTable[e],xi.floatView[0]}var Ot=new P,Zo=new ze,Xm=0,ke=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}};var Xr=class extends ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qr=class extends ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Yr=class extends ke{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=jo(this.array[e*this.itemSize]);return this.normalized&&(t=sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=wn(t),this}getY(e){let t=jo(this.array[e*this.itemSize+1]);return this.normalized&&(t=sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=wn(t),this}getZ(e){let t=jo(this.array[e*this.itemSize+2]);return this.normalized&&(t=sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=wn(t),this}getW(e){let t=jo(this.array[e*this.itemSize+3]);return this.normalized&&(t=sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=wn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=wn(t),this.array[e+1]=wn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=wn(t),this.array[e+1]=wn(n),this.array[e+2]=wn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=wn(t),this.array[e+1]=wn(n),this.array[e+2]=wn(i),this.array[e+3]=wn(r),this}},Ft=class extends ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},qm=0,In=new De,dl=new ft,Xs=new P,Sn=new We,Ur=new We,Ht=new P,et=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($l(e)?qr:Xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return dl.lookAt(e),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new We);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(Sn.min,Ur.min),Sn.expandByPoint(Ht),Ht.addVectors(Sn.max,Ur.max),Sn.expandByPoint(Ht)):(Sn.expandByPoint(Ur.min),Sn.expandByPoint(Ur.max))}Sn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ht.fromBufferAttribute(a,l),c&&(Xs.fromBufferAttribute(e,l),Ht.add(Xs)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new P,c[E]=new P;let l=new P,h=new P,u=new P,d=new ze,f=new ze,m=new ze,x=new P,g=new P;function p(E,b,w){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(x),a[b].add(x),a[w].add(x),c[E].add(g),c[b].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,b=_.length;E<b;++E){let w=_[E],R=w.start,N=w.count;for(let O=R,k=R+N;O<k;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new P,y=new P,S=new P,M=new P;function T(E){S.fromBufferAttribute(i,E),M.copy(S);let b=a[E];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(M,b);let R=y.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,R)}for(let E=0,b=_.length;E<b;++E){let w=_[E],R=w.start,N=w.count;for(let O=R,k=R+N;O<k;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new ke(d,h,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=new De,ss=new Tn,Ko=new rt,Wh=new P,$o=new P,Jo=new P,Qo=new P,pl=new P,ea=new P,Xh=new P,ta=new P,Xe=class extends ft{constructor(e=new et,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(pl.fromBufferAttribute(u,e),o?ea.addScaledVector(pl,h):ea.addScaledVector(pl.sub(t),h))}t.add(ea)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Ko.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ko,Wh)===null||ss.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Hh.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,S=v;y<S;y+=3){let M=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);i=na(this,p,e,n,l,h,u,M,T,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);i=na(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,S=v;y<S;y+=3){let M=y,T=y+1,E=y+2;i=na(this,p,e,n,l,h,u,M,T,E),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;i=na(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Ym(s,e,t,n,i,r,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Xn,a),c===null)return null;ta.copy(a),ta.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ta);return l<t.near||l>t.far?null:{distance:l,point:ta.clone(),object:s}}function na(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,$o),s.getVertexPosition(c,Jo),s.getVertexPosition(l,Qo);let h=Ym(s,e,t,n,$o,Jo,Qo,Xh);if(h){let u=new P;Vi.getBarycoord(Xh,$o,Jo,Qo,u),i&&(h.uv=Vi.getInterpolatedAttribute(i,a,c,l,u,new ze)),r&&(h.uv1=Vi.getInterpolatedAttribute(r,a,c,l,u,new ze)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};Vi.getNormal($o,Jo,Qo,d.normal),h.face=d,h.barycoord=u}return h}var Jn=class s extends et{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function m(x,g,p,_,v,y,S,M,T,E,b){let w=y/T,R=S/E,N=y/2,O=S/2,k=M/2,V=T+1,I=E+1,H=0,L=0,F=new P;for(let z=0;z<I;z++){let j=z*R-O;for(let K=0;K<V;K++){let re=K*w-N;F[x]=re*_,F[g]=j*v,F[p]=k,l.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[p]=M>0?1:-1,h.push(F.x,F.y,F.z),u.push(K/T),u.push(1-z/E),H+=1}}for(let z=0;z<E;z++)for(let j=0;j<T;j++){let K=d+j+V*z,re=d+j+V*(z+1),ee=d+(j+1)+V*(z+1),ue=d+(j+1)+V*z;c.push(K,re,ue),c.push(re,ee,ue),L+=6}a.addGroup(f,L,b),f+=L,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _s(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Qt(s){let e={};for(let t=0;t<s.length;t++){let n=_s(s[t]);for(let i in n)e[i]=n[i]}return e}function jm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ql(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var gr={clone:_s,merge:Qt},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jr=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new P,qh=new ze,Yh=new ze,bt=class extends jr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,qh,Yh),t.subVectors(Yh,qh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,rr=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bt(qs,Ys,e,t);i.layers=this.layers,this.add(i);let r=new bt(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new bt(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new bt(qs,Ys,e,t);a.layers=this.layers,this.add(a);let c=new bt(qs,Ys,e,t);c.layers=this.layers,this.add(c);let l=new bt(qs,Ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Zr=class extends Ct{constructor(e=[],t=xs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},or=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jn(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Dn});r.uniforms.tEquirect.value=t;let o=new Xe(i,r),a=t.minFilter;return t.minFilter===an&&(t.minFilter=Et),new rr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Lt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($m)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var mn=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ma,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new P,Wi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var jh=new P,Zh=new Ze,Kh=new Ze,Jm=new P,$h=new De,ia=new P,ml=new rt,Jh=new De,gl=new Tn,Kr=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new We),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ia),this.boundingBox.expandByPoint(ia)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ia),this.boundingSphere.expandByPoint(ia)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),e.ray.intersectsSphere(ml)!==!1&&(Jh.copy(i).invert(),gl.copy(e.ray).applyMatrix4(Jh),!(this.boundingBox!==null&&gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():He("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Zh.fromBufferAttribute(i.attributes.skinIndex,e),Kh.fromBufferAttribute(i.attributes.skinWeight,e),jh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Kh.getComponent(r);if(o!==0){let a=Zh.getComponent(r);$h.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Jm.copy(jh).applyMatrix4($h),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},cr=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xi=class extends Ct{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Bt,h=Bt,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qh=new De,Qm=new De,$r=class s{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){He("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Qm;Qh.multiplyMatrices(a,t[r]),Qh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xi(t,e,e,cn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(He("Skeleton: No bone found with UUID:",r),o=new cr),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},qi=class extends ke{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new De,ef=new De,sa=[],tf=new We,e0=new De,Nr=new Xe,Fr=new rt,gn=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new We),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),tf.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Fr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,js),ef.multiplyMatrices(n,js),Nr.matrixWorld=ef,Nr.raycast(e,sa);for(let o=0,a=sa.length;o<a;o++){let c=sa[o];c.instanceId=r,c.object=this,t.push(c)}sa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(i*this.count),i,this.count,pr,yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xl=new P,t0=new P,n0=new it,pn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xl.subVectors(n,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||n0.getNormalMatrix(e),i=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new rt,i0=new ze(.5,.5),ra=new P,Qn=class{constructor(e=new pn,t=new pn,n=new pn,i=new pn,r=new pn,o=new pn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],S=r[15];if(i[0].setComponents(l-o,f-h,p-m,S-_).normalize(),i[1].setComponents(l+o,f+h,p+m,S+_).normalize(),i[2].setComponents(l+a,f+u,p+x,S+v).normalize(),i[3].setComponents(l-a,f-u,p-x,S-v).normalize(),n)i[4].setComponents(c,d,g,y).normalize(),i[5].setComponents(l-c,f-d,p-g,S-y).normalize();else if(i[4].setComponents(l-c,f-d,p-g,S-y).normalize(),t===Hn)i[5].setComponents(l+c,f+d,p+g,S+y).normalize();else if(t===Gr)i[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=i0.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ra.x=i.normal.x>0?e.max.x:e.min.x,ra.y=i.normal.y>0?e.max.y:e.min.y,ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ei=class extends Jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},va=new P,ya=new P,nf=new De,Or=new Tn,oa=new rt,vl=new P,sf=new P,fs=class extends ft{constructor(e=new et,t=new ei){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)va.fromBufferAttribute(t,i-1),ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=va.distanceTo(ya);e.setAttribute("lineDistance",new Ft(n,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;nf.copy(i).invert(),Or.copy(e.ray).applyMatrix4(nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),v=aa(this,e,Or,c,p,_,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=aa(this,e,Or,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=aa(this,e,Or,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=aa(this,e,Or,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function aa(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(va.fromBufferAttribute(a,i),ya.fromBufferAttribute(a,r),t.distanceSqToSegment(va,ya,vl,sf)>n)return;vl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(vl);if(!(l<e.near||l>e.far))return{distance:l,point:sf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var rf=new P,of=new P,_i=class extends fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)rf.fromBufferAttribute(t,i),of.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+rf.distanceTo(of);e.setAttribute("lineDistance",new Ft(n,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jr=class extends fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Yi=class extends Jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},af=new De,Il=new Tn,ca=new rt,la=new P,rn=class extends ft{constructor(e=new et,t=new Yi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;af.copy(i).invert(),Il.copy(e.ray).applyMatrix4(af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);la.fromBufferAttribute(u,g),cf(la,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)la.fromBufferAttribute(u,m),cf(la,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cf(s,e,t,n,i,r,o){let a=Il.distanceSqToPoint(s);if(a<t){let c=new P;Il.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qr=class extends Ct{constructor(e,t,n,i,r=Et,o=Et,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var eo=class extends Ct{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Bt,this.minFilter=Bt,this.generateMipmaps=!1,this.needsUpdate=!0}};var ds=class extends Ct{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},to=class extends Ct{constructor(e,t,n=Zi,i,r,o,a=Bt,c=Bt,l,h=Js,u=1){if(h!==Js&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},no=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var An=class s extends et{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function _(){let y=new P,S=new P,M=0,T=(t-e)/n;for(let E=0;E<=r;E++){let b=[],w=E/r,R=w*(t-e)+e;for(let N=0;N<=i;N++){let O=N/i,k=O*c+a,V=Math.sin(k),I=Math.cos(k);S.x=R*V,S.y=-w*n+g,S.z=R*I,u.push(S.x,S.y,S.z),y.set(V,T,I).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-w),b.push(m++)}x.push(b)}for(let E=0;E<i;E++)for(let b=0;b<r;b++){let w=x[b][E],R=x[b+1][E],N=x[b+1][E+1],O=x[b][E+1];(e>0||b!==0)&&(h.push(w,R,O),M+=3),(t>0||b!==r-1)&&(h.push(R,N,O),M+=3)}l.addGroup(p,M,0),p+=M}function v(y){let S=m,M=new ze,T=new P,E=0,b=y===!0?e:t,w=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let R=m;for(let N=0;N<=i;N++){let k=N/i*c+a,V=Math.cos(k),I=Math.sin(k);T.x=b*I,T.y=g*w,T.z=b*V,u.push(T.x,T.y,T.z),d.push(0,w,0),M.x=V*.5+.5,M.y=I*.5*w+.5,f.push(M.x,M.y),m++}for(let N=0;N<i;N++){let O=S+N,k=R+N;y===!0?h.push(k,k+1,O):h.push(k+1,k,O),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _a=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ze:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,c=new De;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(st(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function eu(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ua=new P,yl=new eu,_l=new eu,bl=new eu,io=class extends _a{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ua.subVectors(i[0],i[1]).add(i[0]),l=ua);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ua.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ua),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),yl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),_l.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),bl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),_l.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),bl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(yl.calc(c),_l.calc(c),bl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var kt=class s extends et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),S=_+1+l*(p+1),M=_+1+l*p;f.push(v,y,M),f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},so=class s extends et{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/i,f=new P,m=new ze;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,v=_,y=_+n+1,S=_+n+2,M=_+1;a.push(v,y,M),a.push(y,S,M)}}this.setIndex(a),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bi=class s extends et{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let M=S/t;u.x=-e*Math.cos(i+M*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+M*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(M+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let v=h[p][_+1],y=h[p][_],S=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,M),(p!==n-1||c<Math.PI)&&f.push(y,S,M)}this.setIndex(f),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dt=class extends Jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ro=class extends Jt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var oo=class extends Jt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ba=class extends Jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ma=class extends Jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ha(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function s0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function r0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function lf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function id(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Mi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wa=class extends Mi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case El:r=e,a=2*t-n;break;case Cl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case El:o=e,c=2*n-t;break;case Cl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+_*o[l+S]+v*o[c+S]+y*o[u+S];return r}},Sa=class extends Mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ta=class extends Mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case us:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){at("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&s0(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=us;var wi=class extends vn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=ls;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};ao.prototype.ValueTypeName="color";var ti=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};ti.prototype.ValueTypeName="number";var Aa=class extends Mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)ht.slerpFlat(r,0,o,l-a,o,l,c);return r}},ni=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}};ni.prototype.ValueTypeName="quaternion";ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends vn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=ls;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends vn{constructor(e,t,n,i){super(e,t,n,i)}};ii.prototype.ValueTypeName="vector";var co=class{constructor(e="",t=-1,n=[],i=Hf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(a0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=r0(c);c=lf(c,1,h),l=lf(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ti(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(He("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return at("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];id(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let _=0;_!==d[m].morphTargets.length;++_){let v=d[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new ti(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(ii,f+".position",d,"pos",i),n(ni,f+".quaternion",d,"rot",i),n(ii,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function o0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ti;case"vector":case"vector2":case"vector3":case"vector4":return ii;case"color":return ao;case"quaternion":return ni;case"bool":case"boolean":return wi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function a0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=o0(s.type);if(s.times===void 0){let t=[],n=[];id(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Kn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ea=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sd=new Ea,si=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={},Pl=class extends Error{constructor(e,t){super(e),this.response=t}},lr=class extends si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:i});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&He("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=gi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let M=0,T=h.length;M<T;M++){let E=h[M];E.onProgress&&E.onProgress(S)}p.enqueue(y),_()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Pl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Kn.add(`file:${e}`,l);let h=gi[e];delete gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=gi[e];if(h===void 0)throw this.manager.itemError(e),l;delete gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zs=new WeakMap,Ca=class extends si{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Kn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Zs.get(o);u===void 0&&(u=[],Zs.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Qs("img");function c(){h(),t&&t(this);let u=Zs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Zs.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),Kn.remove(`image:${e}`);let d=Zs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Kn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ps=class extends si{constructor(e){super(e)}load(e,t,n,i){let r=new Ct,o=new Ca(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ji=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ms=class extends ji{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ml=new De,uf=new P,hf=new P,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qn,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ll=class extends lo{constructor(){super(new bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},uo=class extends ji{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ll}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ff=new De,Br=new P,wl=new P,Dl=class extends lo{constructor(){super(new bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Br.setFromMatrixPosition(e.matrixWorld),n.position.copy(Br),wl.copy(n.position),wl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wl),n.updateMatrixWorld(),i.makeTranslation(-Br.x,-Br.y,-Br.z),ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff,n.coordinateSystem,n.reversedDepth)}},ho=class extends ji{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ti=class extends jr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends lo{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ln=class extends ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fo=class extends ji{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Sl=new WeakMap,po=class extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&He("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&He("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Kn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Sl.has(o)===!0)i&&i(Sl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Kn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Sl.set(c,l),Kn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Kn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ra=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tu="\\[\\]\\.:\\/",c0=new RegExp("["+tu+"]","g"),nu="[^"+tu+"]",l0="[^"+tu.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",nu),h0=/(WCOD+)?/.source.replace("WCOD",l0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),p0=new RegExp("^"+u0+h0+f0+d0+"$"),m0=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(e){let t=p0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);m0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Nl;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var df=new De,gs=class{constructor(e,t,n=0,i=1/0){this.ray=new Tn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(e,t=!0,n=[]){return Fl(e,this,n,t),n.sort(pf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Fl(e[i],this,n,t);return n.sort(pf),n}};function pf(s,e){return s.distance-e.distance}function Fl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Fl(r[o],e,t,!0)}}function iu(s,e,t,n){let i=g0(n);switch(t){case ql:return s*e;case pr:return s*e/i.components*i.byteLength;case Xa:return s*e/i.components*i.byteLength;case qa:return s*e*2/i.components*i.byteLength;case Ya:return s*e*2/i.components*i.byteLength;case Yl:return s*e*3/i.components*i.byteLength;case cn:return s*e*4/i.components*i.byteLength;case ja:return s*e*4/i.components*i.byteLength;case vo:case yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case _o:case bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ka:case Ja:return Math.max(s,16)*Math.max(e,8)/4;case Za:case $a:return Math.max(s,8)*Math.max(e,8)/2;case Qa:case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case gc:case xc:case vc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yc:case _c:return Math.ceil(s/4)*Math.ceil(e/4)*8;case bc:case Mc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function g0(s){switch(s){case qn:case Gl:return{byteLength:1,components:1};case hr:case Hl:case Yn:return{byteLength:2,components:1};case Ha:case Wa:return{byteLength:2,components:4};case Zi:case Ga:case yn:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Ed(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function v0(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,H0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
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
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,xg=`uniform sampler2D dfgLUT;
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
}`,vg=`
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ix=`float getShadowMask() {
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
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,Tx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Nx=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,Bx=`#define NORMAL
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
}`,zx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Gx=`#define STANDARD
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
}`,Hx=`#define STANDARD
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
}`,Wx=`#define TOON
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
}`,Xx=`#define TOON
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
}`,qx=`uniform float size;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,$x=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:y0,alphahash_pars_fragment:_0,alphamap_fragment:b0,alphamap_pars_fragment:M0,alphatest_fragment:w0,alphatest_pars_fragment:S0,aomap_fragment:T0,aomap_pars_fragment:A0,batching_pars_vertex:E0,batching_vertex:C0,begin_vertex:R0,beginnormal_vertex:I0,bsdfs:P0,iridescence_fragment:L0,bumpmap_pars_fragment:D0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:B0,color_pars_fragment:z0,color_pars_vertex:k0,color_vertex:V0,common:G0,cube_uv_reflection_fragment:H0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:j0,colorspace_fragment:Z0,colorspace_pars_fragment:K0,envmap_fragment:$0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:eg,envmap_physical_pars_fragment:hg,envmap_vertex:tg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:og,lightmap_pars_fragment:ag,lights_lambert_fragment:cg,lights_lambert_pars_fragment:lg,lights_pars_begin:ug,lights_toon_fragment:fg,lights_toon_pars_fragment:dg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:xg,lights_fragment_begin:vg,lights_fragment_maps:yg,lights_fragment_end:_g,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Sg,map_fragment:Tg,map_pars_fragment:Ag,map_particle_fragment:Eg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Pg,morphcolor_vertex:Lg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ug,morphtarget_vertex:Ng,normal_fragment_begin:Fg,normal_fragment_maps:Og,normal_pars_fragment:Bg,normal_pars_vertex:zg,normal_vertex:kg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:jg,project_vertex:Zg,dithering_fragment:Kg,dithering_pars_fragment:$g,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:tx,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ox,skinnormal_vertex:ax,specularmap_fragment:cx,specularmap_pars_fragment:lx,tonemapping_fragment:ux,tonemapping_pars_fragment:hx,transmission_fragment:fx,transmission_pars_fragment:dx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:xx,background_vert:vx,background_frag:yx,backgroundCube_vert:_x,backgroundCube_frag:bx,cube_vert:Mx,cube_frag:wx,depth_vert:Sx,depth_frag:Tx,distanceRGBA_vert:Ax,distanceRGBA_frag:Ex,equirect_vert:Cx,equirect_frag:Rx,linedashed_vert:Ix,linedashed_frag:Px,meshbasic_vert:Lx,meshbasic_frag:Dx,meshlambert_vert:Ux,meshlambert_frag:Nx,meshmatcap_vert:Fx,meshmatcap_frag:Ox,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:kx,meshphong_frag:Vx,meshphysical_vert:Gx,meshphysical_frag:Hx,meshtoon_vert:Wx,meshtoon_frag:Xx,points_vert:qx,points_frag:Yx,shadow_vert:jx,shadow_frag:Zx,sprite_vert:Kx,sprite_frag:$x},Le={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},oi={basic:{uniforms:Qt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Qt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Re(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Qt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Qt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Qt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Re(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Qt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Qt([Le.points,Le.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Qt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Qt([Le.common,Le.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Qt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Qt([Le.sprite,Le.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Qt([Le.common,Le.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Qt([Le.lights,Le.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};oi.physical={uniforms:Qt([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var wc={r:0,b:0,g:0},bs=new qt,Jx=new De;function Qx(s,e,t,n,i,r,o){let a=new Re(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,S=m(v);S===null?p(a,c):S&&S.isColor&&(p(S,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,y){let S=m(y);S&&(S.isCubeTexture||S.mapping===xo)?(h===void 0&&(h=new Xe(new Jn(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:_s(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bs.copy(y.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(bs)),h.material.toneMapped=ut.getTransfer(S.colorSpace)!==vt,(u!==S||d!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Xe(new kt(2,2),new Je({name:"BackgroundMaterial",uniforms:_s(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(wc,Ql(s)),n.buffers.color.setClear(wc.r,wc.g,wc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:_}}function ev(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(w,R,N,O,k){let V=!1,I=u(O,N,R);r!==I&&(r=I,l(r.object)),V=f(w,O,N,k),V&&m(w,O,N,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(w,R,N,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,R,N){let O=N.wireframe===!0,k=n[w.id];k===void 0&&(k={},n[w.id]=k);let V=k[R.id];V===void 0&&(V={},k[R.id]=V);let I=V[O];return I===void 0&&(I=d(c()),V[O]=I),I}function d(w){let R=[],N=[],O=[];for(let k=0;k<t;k++)R[k]=0,N[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:O,object:w,attributes:{},index:null}}function f(w,R,N,O){let k=r.attributes,V=R.attributes,I=0,H=N.getAttributes();for(let L in H)if(H[L].location>=0){let z=k[L],j=V[L];if(j===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),z===void 0||z.attribute!==j||j&&z.data!==j.data)return!0;I++}return r.attributesNum!==I||r.index!==O}function m(w,R,N,O){let k={},V=R.attributes,I=0,H=N.getAttributes();for(let L in H)if(H[L].location>=0){let z=V[L];z===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(z=w.instanceColor));let j={};j.attribute=z,z&&z.data&&(j.data=z.data),k[L]=j,I++}r.attributes=k,r.attributesNum=I,r.index=O}function x(){let w=r.newAttributes;for(let R=0,N=w.length;R<N;R++)w[R]=0}function g(w){p(w,0)}function p(w,R){let N=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;N[w]=1,O[w]===0&&(s.enableVertexAttribArray(w),O[w]=1),k[w]!==R&&(s.vertexAttribDivisor(w,R),k[w]=R)}function _(){let w=r.newAttributes,R=r.enabledAttributes;for(let N=0,O=R.length;N<O;N++)R[N]!==w[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function v(w,R,N,O,k,V,I){I===!0?s.vertexAttribIPointer(w,R,N,k,V):s.vertexAttribPointer(w,R,N,O,k,V)}function y(w,R,N,O){x();let k=O.attributes,V=N.getAttributes(),I=R.defaultAttributeValues;for(let H in V){let L=V[H];if(L.location>=0){let F=k[H];if(F===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(F=w.instanceColor)),F!==void 0){let z=F.normalized,j=F.itemSize,K=e.get(F);if(K===void 0)continue;let re=K.buffer,ee=K.type,ue=K.bytesPerElement,$=ee===s.INT||ee===s.UNSIGNED_INT||F.gpuType===Ga;if(F.isInterleavedBufferAttribute){let q=F.data,G=q.stride,xe=F.offset;if(q.isInstancedInterleavedBuffer){for(let be=0;be<L.locationSize;be++)p(L.location+be,q.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let be=0;be<L.locationSize;be++)g(L.location+be);s.bindBuffer(s.ARRAY_BUFFER,re);for(let be=0;be<L.locationSize;be++)v(L.location+be,j/L.locationSize,ee,z,G*ue,(xe+j/L.locationSize*be)*ue,$)}else{if(F.isInstancedBufferAttribute){for(let q=0;q<L.locationSize;q++)p(L.location+q,F.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let q=0;q<L.locationSize;q++)g(L.location+q);s.bindBuffer(s.ARRAY_BUFFER,re);for(let q=0;q<L.locationSize;q++)v(L.location+q,j/L.locationSize,ee,z,j*ue,j/L.locationSize*q*ue,$)}}else if(I!==void 0){let z=I[H];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(L.location,z);break;case 3:s.vertexAttrib3fv(L.location,z);break;case 4:s.vertexAttrib4fv(L.location,z);break;default:s.vertexAttrib1fv(L.location,z)}}}}_()}function S(){E();for(let w in n){let R=n[w];for(let N in R){let O=R[N];for(let k in O)h(O[k].object),delete O[k];delete R[N]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let N in R){let O=R[N];for(let k in O)h(O[k].object),delete O[k];delete R[N]}delete n[w.id]}function T(w){for(let R in n){let N=n[R];if(N[w.id]===void 0)continue;let O=N[w.id];for(let k in O)h(O[k].object),delete O[k];delete N[w.id]}}function E(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function tv(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==cn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==qn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==yn&&!E)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(He("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:S,maxSamples:M}}function iv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new pn,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let S=0;S!==v;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function sv(s){let e=new WeakMap;function t(o,a){return a===za?o.mapping=xs:a===ka&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===za||a===ka)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new or(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ki=4,rd=[.125,.215,.35,.446,.526,.582],ws=20,rv=256,So=new Ti,od=new Re,su=null,ru=0,ou=0,au=!1,ov=new P,Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=ov}=r;su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(su,ru,ou),this._renderer.xr.enabled=au,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Et,minFilter:Et,generateMipmaps:!1,type:Yn,format:cn,colorSpace:zt,depthBuffer:!1},i=ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=av(r)),this._blurMaterial=lv(r,e,t),this._ggxMaterial=cv(r,e,t)}return i}_compileMaterial(e){let t=new Xe(new et,e);this._renderer.compile(t,So)}_sceneToCubeUV(e,t,n,i,r){let c=new bt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(od),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xe(new Jn,new Yt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,p=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,p=!0):(g.color.copy(od),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let S=this._cubeSize;xr(i,y*S,v>2?S:0,S,S),u.setRenderTarget(i),p&&u.render(x,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===xs||e.mapping===vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,So)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Ki?n-m+Ki:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,xr(r,g,p,3*x,2*x),i.setRenderTarget(r),i.render(a,So),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,xr(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(a,So)}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&at("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=l;let d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ws-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ws;g>ws&&He(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],_=0;for(let T=0;T<ws;++T){let E=T/x,b=Math.exp(-E*E/2);p.push(b),T===0?_+=b:T<g&&(_+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let y=this._sizeLods[i],S=3*y*(i>v-Ki?i-v+Ki:0),M=4*(this._cubeSize-y);xr(t,S,M,3*y,2*y),c.setRenderTarget(t),c.render(u,So)}};function av(s){let e=[],t=[],n=[],i=s,r=s-Ki+1+rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ki?c=rd[o-s+Ki-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let M=0;M<f;M++){let T=M%3*2/3-1,E=M>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(b,x*m*M),v.set(d,g*m*M);let w=[M,M,M,M,M,M];y.set(w,p*m*M)}let S=new et;S.setAttribute("position",new ke(_,x)),S.setAttribute("uv",new ke(v,g)),S.setAttribute("faceIndex",new ke(y,p)),n.push(new Xe(S,null)),i>Ki&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ad(s,e,t){let n=new Wt(s,e,t);return n.texture.mapping=xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function cv(s,e,t){return new Je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:rv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function lv(s,e,t){let n=new Float32Array(ws),i=new P(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function cd(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function ld(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function uv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===za||c===ka,h=c===xs||c===vs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Tc(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Tc(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&tr("WebGLRenderer: "+n+" extension not supported."),i}}}function fv(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){let S=_[v+0],M=_[v+1],T=_[v+2];d.push(S,M,M,T,T,S)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let S=v+0,M=v+1,T=v+2;d.push(S,M,M,T,T,S)}}else return;let g=new($l(d)?qr:Xr)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function dv(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mv(s,e,t){let n=new WeakMap,i=new Ze;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*u),T=new Wr(M,y,S,u);T.type=yn,T.needsUpdate=!0;let E=v*4;for(let w=0;w<u;w++){let R=g[w],N=p[w],O=_[w],k=y*S*4*w;for(let V=0;V<R.count;V++){let I=V*E;f===!0&&(i.fromBufferAttribute(R,V),M[k+I+0]=i.x,M[k+I+1]=i.y,M[k+I+2]=i.z,M[k+I+3]=0),m===!0&&(i.fromBufferAttribute(N,V),M[k+I+4]=i.x,M[k+I+5]=i.y,M[k+I+6]=i.z,M[k+I+7]=0),x===!0&&(i.fromBufferAttribute(O,V),M[k+I+8]=i.x,M[k+I+9]=i.y,M[k+I+10]=i.z,M[k+I+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new ze(y,S)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function gv(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Cd=new Ct,ud=new to(1,1),Rd=new Wr,Id=new ir,Pd=new Zr,hd=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function yr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=hd[i];if(r===void 0&&(r=new Float32Array(i),hd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Cc(s,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function xv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function _v(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function bv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;md.set(n),s.uniformMatrix2fv(this.addr,!1,md),Gt(t,n)}}function Mv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;pd.set(n),s.uniformMatrix3fv(this.addr,!1,pd),Gt(t,n)}}function wv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;dd.set(n),s.uniformMatrix4fv(this.addr,!1,dd),Gt(t,n)}}function Sv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function Av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function Ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function Cv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function Iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function Pv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function Lv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ud.compareFunction=Zl,r=ud):r=Cd,t.setTexture2D(e||r,i)}function Dv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Id,i)}function Uv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pd,i)}function Nv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Rd,i)}function Fv(s){switch(s){case 5126:return xv;case 35664:return vv;case 35665:return yv;case 35666:return _v;case 35674:return bv;case 35675:return Mv;case 35676:return wv;case 5124:case 35670:return Sv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Cv;case 36294:return Rv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Ov(s,e){s.uniform1fv(this.addr,e)}function Bv(s,e){let t=yr(e,this.size,2);s.uniform2fv(this.addr,t)}function zv(s,e){let t=yr(e,this.size,3);s.uniform3fv(this.addr,t)}function kv(s,e){let t=yr(e,this.size,4);s.uniform4fv(this.addr,t)}function Vv(s,e){let t=yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Gv(s,e){let t=yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Hv(s,e){let t=yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Wv(s,e){s.uniform1iv(this.addr,e)}function Xv(s,e){s.uniform2iv(this.addr,e)}function qv(s,e){s.uniform3iv(this.addr,e)}function Yv(s,e){s.uniform4iv(this.addr,e)}function jv(s,e){s.uniform1uiv(this.addr,e)}function Zv(s,e){s.uniform2uiv(this.addr,e)}function Kv(s,e){s.uniform3uiv(this.addr,e)}function $v(s,e){s.uniform4uiv(this.addr,e)}function Jv(s,e,t){let n=this.cache,i=e.length,r=Cc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Cd,r[o])}function Qv(s,e,t){let n=this.cache,i=e.length,r=Cc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Id,r[o])}function ey(s,e,t){let n=this.cache,i=e.length,r=Cc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Pd,r[o])}function ty(s,e,t){let n=this.cache,i=e.length,r=Cc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Rd,r[o])}function ny(s){switch(s){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return kv;case 35674:return Vv;case 35675:return Gv;case 35676:return Hv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return jv;case 36294:return Zv;case 36295:return Kv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fv(t.type)}},uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ny(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function gd(s,e){s.seq.push(e),s.map[e.id]=e}function iy(s,e,t){let n=s.name,i=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),o=cu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){gd(t,l===void 0?new lu(a,s,e):new uu(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new hu(a),gd(t,u)),t=u}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);iy(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function xd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var sy=37297,ry=0;function oy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vd=new it;function ay(s){ut._getMatrix(vd,ut.workingColorSpace,s);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(s)){case Vr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+oy(s.getShaderSource(e),a)}else return r}function cy(s,e){let t=ay(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ly(s,e){let t;switch(e){case Nf:t="Linear";break;case Ff:t="Reinhard";break;case Of:t="Cineon";break;case Bf:t="ACESFilmic";break;case kf:t="AgX";break;case Vf:t="Neutral";break;case zf:t="Custom";break;default:He("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new P;function uy(){ut.getLuminanceCoefficients(Sc);let s=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function fy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function To(s){return s!==""}function _d(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var py=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(s){return s.replace(py,gy)}var my=new Map;function gy(s,e){let t=ot[e];if(t===void 0){let n=my.get(e);if(n!==void 0)t=ot[n],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fu(t)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(s){return s.replace(xy,vy)}function vy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function yy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function _y(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xs:case vs:e="ENVMAP_TYPE_CUBE";break;case xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function by(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===vs&&(e="ENVMAP_MODE_REFRACTION"),e}function My(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case go:e="ENVMAP_BLENDING_MULTIPLY";break;case Df:e="ENVMAP_BLENDING_MIX";break;case Uf:e="ENVMAP_BLENDING_ADD";break}return e}function wy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=yy(t),l=_y(t),h=by(t),u=My(t),d=wy(t),f=hy(t),m=fy(r),x=i.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(To).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(To).join(`
`),p.length>0&&(p+=`
`)):(g=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ci?ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,cy("linearToOutputTexel",t.outputColorSpace),uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),o=fu(o),o=_d(o,t),o=bd(o,t),a=fu(a),a=_d(a,t),a=bd(a,t),o=Md(o),a=Md(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,S=xd(i,i.VERTEX_SHADER,v),M=xd(i,i.FRAGMENT_SHADER,y);i.attachShader(x,S),i.attachShader(x,M),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(R){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(S)||"",k=i.getShaderInfoLog(M)||"",V=N.trim(),I=O.trim(),H=k.trim(),L=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,M);else{let z=yd(i,S,"vertex"),j=yd(i,M,"fragment");at("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+z+`
`+j)}else V!==""?He("WebGLProgram: Program Info Log:",V):(I===""||H==="")&&(F=!1);F&&(R.diagnostics={runnable:L,programLog:V,vertexShader:{log:I,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(S),i.deleteShader(M),E=new vr(i,x),b=dy(i,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,sy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ry++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var Ty=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pu(e),t.set(e,n)),n}},pu=class{constructor(e){this.id=Ty++,this.code=e,this.usedTimes=0}};function Ay(s,e,t,n,i,r,o){let a=new sr,c=new du,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,R,N,O){let k=N.fog,V=O.geometry,I=b.isMeshStandardMaterial?N.environment:null,H=(b.isMeshStandardMaterial?t:e).get(b.envMap||I),L=H&&H.mapping===xo?H.image.height:null,F=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&He("WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,j=z!==void 0?z.length:0,K=0;V.morphAttributes.position!==void 0&&(K=1),V.morphAttributes.normal!==void 0&&(K=2),V.morphAttributes.color!==void 0&&(K=3);let re,ee,ue,$;if(F){let yt=oi[F];re=yt.vertexShader,ee=yt.fragmentShader}else re=b.vertexShader,ee=b.fragmentShader,c.update(b),ue=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);let q=s.getRenderTarget(),G=s.state.buffers.depth.getReversed(),xe=O.isInstancedMesh===!0,be=O.isBatchedMesh===!0,Te=!!b.map,ge=!!b.matcap,_e=!!H,Fe=!!b.aoMap,W=!!b.lightMap,Ge=!!b.bumpMap,ce=!!b.normalMap,de=!!b.displacementMap,ye=!!b.emissiveMap,Pe=!!b.metalnessMap,le=!!b.roughnessMap,Z=b.anisotropy>0,C=b.clearcoat>0,A=b.dispersion>0,X=b.iridescence>0,te=b.sheen>0,ae=b.transmission>0,oe=Z&&!!b.anisotropyMap,B=C&&!!b.clearcoatMap,D=C&&!!b.clearcoatNormalMap,J=C&&!!b.clearcoatRoughnessMap,se=X&&!!b.iridescenceMap,Q=X&&!!b.iridescenceThicknessMap,me=te&&!!b.sheenColorMap,Ce=te&&!!b.sheenRoughnessMap,Ee=!!b.specularMap,we=!!b.specularColorMap,Ue=!!b.specularIntensityMap,Y=ae&&!!b.transmissionMap,pe=ae&&!!b.thicknessMap,Me=!!b.gradientMap,Ae=!!b.alphaMap,Se=b.alphaTest>0,ve=!!b.alphaHash,Be=!!b.extensions,Ke=Ci;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ke=s.toneMapping);let At={shaderID:F,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:ee,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:be,batchingColor:be&&O._colorsTexture!==null,instancing:xe,instancingColor:xe&&O.instanceColor!==null,instancingMorph:xe&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:zt,alphaToCoverage:!!b.alphaToCoverage,map:Te,matcap:ge,envMap:_e,envMapMode:_e&&H.mapping,envMapCubeUVHeight:L,aoMap:Fe,lightMap:W,bumpMap:Ge,normalMap:ce,displacementMap:d&&de,emissiveMap:ye,normalMapObjectSpace:ce&&b.normalMapType===qf,normalMapTangentSpace:ce&&b.normalMapType===wo,metalnessMap:Pe,roughnessMap:le,anisotropy:Z,anisotropyMap:oe,clearcoat:C,clearcoatMap:B,clearcoatNormalMap:D,clearcoatRoughnessMap:J,dispersion:A,iridescence:X,iridescenceMap:se,iridescenceThicknessMap:Q,sheen:te,sheenColorMap:me,sheenRoughnessMap:Ce,specularMap:Ee,specularColorMap:we,specularIntensityMap:Ue,transmission:ae,transmissionMap:Y,thicknessMap:pe,gradientMap:Me,opaque:b.transparent===!1&&b.blending===as&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Se,alphaHash:ve,combine:b.combine,mapUv:Te&&x(b.map.channel),aoMapUv:Fe&&x(b.aoMap.channel),lightMapUv:W&&x(b.lightMap.channel),bumpMapUv:Ge&&x(b.bumpMap.channel),normalMapUv:ce&&x(b.normalMap.channel),displacementMapUv:de&&x(b.displacementMap.channel),emissiveMapUv:ye&&x(b.emissiveMap.channel),metalnessMapUv:Pe&&x(b.metalnessMap.channel),roughnessMapUv:le&&x(b.roughnessMap.channel),anisotropyMapUv:oe&&x(b.anisotropyMap.channel),clearcoatMapUv:B&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:D&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:me&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&x(b.sheenRoughnessMap.channel),specularMapUv:Ee&&x(b.specularMap.channel),specularColorMapUv:we&&x(b.specularColorMap.channel),specularIntensityMapUv:Ue&&x(b.specularIntensityMap.channel),transmissionMapUv:Y&&x(b.transmissionMap.channel),thicknessMapUv:pe&&x(b.thicknessMap.channel),alphaMapUv:Ae&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ce||Z),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(Te||Ae),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:G,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:K,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Te&&b.map.isVideoTexture===!0&&ut.getTransfer(b.map.colorSpace)===vt,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&ut.getTransfer(b.emissiveMap.colorSpace)===vt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mt,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(w,b),v(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let w=m[b.type],R;if(w){let N=oi[w];R=gr.clone(N.uniforms)}else R=b.uniforms;return R}function S(b,w){let R;for(let N=0,O=h.length;N<O;N++){let k=h[N];if(k.cacheKey===w){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Sy(s,w,b,r),h.push(R)),R}function M(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:E}}function Ey(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Cy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Td(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Cy),n.length>1&&n.sort(d||Sd),i.length>1&&i.sort(d||Sd)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Ry(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Td,s.set(n,[o])):i>=r.length?(o=new Td,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Iy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Re};break;case"SpotLight":t={position:new P,direction:new P,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function Py(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Ly=0;function Dy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Uy(s){let e=new Iy,t=Py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let i=new P,r=new De,o=new De;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,S=0,M=0,T=0;l.sort(Dy);for(let b=0,w=l.length;b<w;b++){let R=l[b],N=R.color,O=R.intensity,k=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(R.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(R.sh.coefficients[I],O);T++}else if(R.isDirectionalLight){let I=e.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,L=t.get(R);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,_++}n.directional[f]=I,f++}else if(R.isSpotLight){let I=e.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(N).multiplyScalar(O),I.distance=k,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,n.spot[x]=I;let H=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,H.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[x]=H.matrix,R.castShadow){let L=t.get(R);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=V,y++}x++}else if(R.isRectAreaLight){let I=e.get(R);I.color.copy(N).multiplyScalar(O),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=I,g++}else if(R.isPointLight){let I=e.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){let H=R.shadow,L=t.get(R);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,L.shadowCameraNear=H.camera.near,L.shadowCameraFar=H.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,v++}n.point[m]=I,m++}else if(R.isHemisphereLight){let I=e.get(R);I.skyColor.copy(R.color).multiplyScalar(O),I.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=I,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==v||E.numSpotShadows!==y||E.numSpotMaps!==S||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,E.directionalLength=f,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=v,E.numSpotShadows=y,E.numSpotMaps=S,E.numLightProbes=T,n.version=Ly++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Ad(s){let e=new Uy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ny(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ad(s),e.set(i,[a])):r>=o.length?(a=new Ad(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Oy=`uniform sampler2D shadow_pass;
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
}`;function By(s,e,t){let n=new Qn,i=new ze,r=new ze,o=new Ze,a=new ba({depthPacking:Xf}),c=new Ma,l={},h=t.maxTextureSize,u={[Xn]:on,[on]:Xn,[Mt]:Mt},d=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Fy,fragmentShader:Oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new et;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let p=this.type;this.render=function(M,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let b=s.getRenderTarget(),w=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Dn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==ri&&this.type===ri,k=p===ri&&this.type!==ri;for(let V=0,I=M.length;V<I;V++){let H=M[V],L=H.shadow;if(L===void 0){He("WebGLShadowMap:",H,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let F=L.getFrameExtents();if(i.multiply(F),r.copy(L.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/F.x),i.x=r.x*F.x,L.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/F.y),i.y=r.y*F.y,L.mapSize.y=r.y)),L.map===null||O===!0||k===!0){let j=this.type!==ri?{minFilter:Bt,magFilter:Bt}:{};L.map!==null&&L.map.dispose(),L.map=new Wt(i.x,i.y,j),L.map.texture.name=H.name+".shadowMap",L.camera.updateProjectionMatrix()}s.setRenderTarget(L.map),s.clear();let z=L.getViewportCount();for(let j=0;j<z;j++){let K=L.getViewport(j);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(o),L.updateMatrices(H,j),n=L.getFrustum(),y(T,E,L.camera,H,this.type)}L.isPointLightShadow!==!0&&this.type===ri&&_(L,E),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,w,R)};function _(M,T){let E=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Wt(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,E,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,E,f,x,null)}function v(M,T,E,b){let w=null,R=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)w=R;else if(w=E.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=w.uuid,O=T.uuid,k=l[N];k===void 0&&(k={},l[N]=k);let V=k[O];V===void 0&&(V=w.clone(),k[O]=V,T.addEventListener("dispose",S)),w=V}if(w.visible=T.visible,w.wireframe=T.wireframe,b===ri?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=s.properties.get(w);N.light=E}return w}function y(M,T,E,b,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===ri)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let O=e.update(M),k=M.material;if(Array.isArray(k)){let V=O.groups;for(let I=0,H=V.length;I<H;I++){let L=V[I],F=k[L.materialIndex];if(F&&F.visible){let z=v(M,F,b,w);M.onBeforeShadow(s,M,T,E,O,z,L),s.renderBufferDirect(E,null,O,z,M,L),M.onAfterShadow(s,M,T,E,O,z,L)}}}else if(k.visible){let V=v(M,k,b,w);M.onBeforeShadow(s,M,T,E,O,V,null),s.renderBufferDirect(E,null,O,V,M,null),M.onAfterShadow(s,M,T,E,O,V,null)}}let N=M.children;for(let O=0,k=N.length;O<k;O++)y(N[O],T,E,b,w)}function S(M){M.target.removeEventListener("dispose",S);for(let E in l){let b=l[E],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var zy={[La]:Da,[Ua]:Oa,[Na]:Ba,[cs]:Fa,[Da]:La,[Oa]:Ua,[Ba]:Na,[Fa]:cs};function ky(s,e){function t(){let Y=!1,pe=new Ze,Me=null,Ae=new Ze(0,0,0,0);return{setMask:function(Se){Me!==Se&&!Y&&(s.colorMask(Se,Se,Se,Se),Me=Se)},setLocked:function(Se){Y=Se},setClear:function(Se,ve,Be,Ke,At){At===!0&&(Se*=Ke,ve*=Ke,Be*=Ke),pe.set(Se,ve,Be,Ke),Ae.equals(pe)===!1&&(s.clearColor(Se,ve,Be,Ke),Ae.copy(pe))},reset:function(){Y=!1,Me=null,Ae.set(-1,0,0,0)}}}function n(){let Y=!1,pe=!1,Me=null,Ae=null,Se=null;return{setReversed:function(ve){if(pe!==ve){let Be=e.get("EXT_clip_control");ve?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),pe=ve;let Ke=Se;Se=null,this.setClear(Ke)}},getReversed:function(){return pe},setTest:function(ve){ve?q(s.DEPTH_TEST):G(s.DEPTH_TEST)},setMask:function(ve){Me!==ve&&!Y&&(s.depthMask(ve),Me=ve)},setFunc:function(ve){if(pe&&(ve=zy[ve]),Ae!==ve){switch(ve){case La:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Ua:s.depthFunc(s.LESS);break;case cs:s.depthFunc(s.LEQUAL);break;case Na:s.depthFunc(s.EQUAL);break;case Fa:s.depthFunc(s.GEQUAL);break;case Oa:s.depthFunc(s.GREATER);break;case Ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=ve}},setLocked:function(ve){Y=ve},setClear:function(ve){Se!==ve&&(pe&&(ve=1-ve),s.clearDepth(ve),Se=ve)},reset:function(){Y=!1,Me=null,Ae=null,Se=null,pe=!1}}}function i(){let Y=!1,pe=null,Me=null,Ae=null,Se=null,ve=null,Be=null,Ke=null,At=null;return{setTest:function(yt){Y||(yt?q(s.STENCIL_TEST):G(s.STENCIL_TEST))},setMask:function(yt){pe!==yt&&!Y&&(s.stencilMask(yt),pe=yt)},setFunc:function(yt,Zn,zn){(Me!==yt||Ae!==Zn||Se!==zn)&&(s.stencilFunc(yt,Zn,zn),Me=yt,Ae=Zn,Se=zn)},setOp:function(yt,Zn,zn){(ve!==yt||Be!==Zn||Ke!==zn)&&(s.stencilOp(yt,Zn,zn),ve=yt,Be=Zn,Ke=zn)},setLocked:function(yt){Y=yt},setClear:function(yt){At!==yt&&(s.clearStencil(yt),At=yt)},reset:function(){Y=!1,pe=null,Me=null,Ae=null,Se=null,ve=null,Be=null,Ke=null,At=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,S=null,M=null,T=new Re(0,0,0),E=0,b=!1,w=null,R=null,N=null,O=null,k=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,H=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(L)[1]),I=H>=1):L.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),I=H>=2);let F=null,z={},j=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),re=new Ze().fromArray(j),ee=new Ze().fromArray(K);function ue(Y,pe,Me,Ae){let Se=new Uint8Array(4),ve=s.createTexture();s.bindTexture(Y,ve),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<Me;Be++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(pe+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return ve}let $={};$[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(s.DEPTH_TEST),o.setFunc(cs),Ge(!1),ce(Ol),q(s.CULL_FACE),Fe(Dn);function q(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function G(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function xe(Y,pe){return u[Y]!==pe?(s.bindFramebuffer(Y,pe),u[Y]=pe,Y===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pe),Y===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function be(Y,pe){let Me=f,Ae=!1;if(Y){Me=d.get(pe),Me===void 0&&(Me=[],d.set(pe,Me));let Se=Y.textures;if(Me.length!==Se.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Be=Se.length;ve<Be;ve++)Me[ve]=s.COLOR_ATTACHMENT0+ve;Me.length=Se.length,Ae=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(Me)}function Te(Y){return m!==Y?(s.useProgram(Y),m=Y,!0):!1}let ge={[Gi]:s.FUNC_ADD,[vf]:s.FUNC_SUBTRACT,[yf]:s.FUNC_REVERSE_SUBTRACT};ge[_f]=s.MIN,ge[Pa]=s.MAX;let _e={[bf]:s.ZERO,[mo]:s.ONE,[Mf]:s.SRC_COLOR,[da]:s.SRC_ALPHA,[Cf]:s.SRC_ALPHA_SATURATE,[Af]:s.DST_COLOR,[Sf]:s.DST_ALPHA,[wf]:s.ONE_MINUS_SRC_COLOR,[pa]:s.ONE_MINUS_SRC_ALPHA,[Ef]:s.ONE_MINUS_DST_COLOR,[Tf]:s.ONE_MINUS_DST_ALPHA,[Rf]:s.CONSTANT_COLOR,[If]:s.ONE_MINUS_CONSTANT_COLOR,[Pf]:s.CONSTANT_ALPHA,[Lf]:s.ONE_MINUS_CONSTANT_ALPHA};function Fe(Y,pe,Me,Ae,Se,ve,Be,Ke,At,yt){if(Y===Dn){x===!0&&(G(s.BLEND),x=!1);return}if(x===!1&&(q(s.BLEND),x=!0),Y!==Ia){if(Y!==g||yt!==b){if((p!==Gi||y!==Gi)&&(s.blendEquation(s.FUNC_ADD),p=Gi,y=Gi),yt)switch(Y){case as:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFunc(s.ONE,s.ONE);break;case zl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:at("WebGLState: Invalid blending: ",Y);break}else switch(Y){case as:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ei:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case zl:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",Y);break}_=null,v=null,S=null,M=null,T.set(0,0,0),E=0,g=Y,b=yt}return}Se=Se||pe,ve=ve||Me,Be=Be||Ae,(pe!==p||Se!==y)&&(s.blendEquationSeparate(ge[pe],ge[Se]),p=pe,y=Se),(Me!==_||Ae!==v||ve!==S||Be!==M)&&(s.blendFuncSeparate(_e[Me],_e[Ae],_e[ve],_e[Be]),_=Me,v=Ae,S=ve,M=Be),(Ke.equals(T)===!1||At!==E)&&(s.blendColor(Ke.r,Ke.g,Ke.b,At),T.copy(Ke),E=At),g=Y,b=!1}function W(Y,pe){Y.side===Mt?G(s.CULL_FACE):q(s.CULL_FACE);let Me=Y.side===on;pe&&(Me=!Me),Ge(Me),Y.blending===as&&Y.transparent===!1?Fe(Dn):Fe(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ae=Y.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ye(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):G(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(Y){w!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),w=Y)}function ce(Y){Y!==mf?(q(s.CULL_FACE),Y!==R&&(Y===Ol?s.cullFace(s.BACK):Y===gf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):G(s.CULL_FACE),R=Y}function de(Y){Y!==N&&(I&&s.lineWidth(Y),N=Y)}function ye(Y,pe,Me){Y?(q(s.POLYGON_OFFSET_FILL),(O!==pe||k!==Me)&&(s.polygonOffset(pe,Me),O=pe,k=Me)):G(s.POLYGON_OFFSET_FILL)}function Pe(Y){Y?q(s.SCISSOR_TEST):G(s.SCISSOR_TEST)}function le(Y){Y===void 0&&(Y=s.TEXTURE0+V-1),F!==Y&&(s.activeTexture(Y),F=Y)}function Z(Y,pe,Me){Me===void 0&&(F===null?Me=s.TEXTURE0+V-1:Me=F);let Ae=z[Me];Ae===void 0&&(Ae={type:void 0,texture:void 0},z[Me]=Ae),(Ae.type!==Y||Ae.texture!==pe)&&(F!==Me&&(s.activeTexture(Me),F=Me),s.bindTexture(Y,pe||$[Y]),Ae.type=Y,Ae.texture=pe)}function C(){let Y=z[F];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function te(){try{s.texSubImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function ae(){try{s.texSubImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function oe(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function B(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function D(){try{s.texStorage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function J(){try{s.texStorage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function se(){try{s.texImage2D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function Q(){try{s.texImage3D(...arguments)}catch(Y){Y("WebGLState:",Y)}}function me(Y){re.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),re.copy(Y))}function Ce(Y){ee.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ee.copy(Y))}function Ee(Y,pe){let Me=l.get(pe);Me===void 0&&(Me=new WeakMap,l.set(pe,Me));let Ae=Me.get(Y);Ae===void 0&&(Ae=s.getUniformBlockIndex(pe,Y.name),Me.set(Y,Ae))}function we(Y,pe){let Ae=l.get(pe).get(Y);c.get(pe)!==Ae&&(s.uniformBlockBinding(pe,Ae,Y.__bindingPointIndex),c.set(pe,Ae))}function Ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},F=null,z={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,S=null,M=null,T=new Re(0,0,0),E=0,b=!1,w=null,R=null,N=null,O=null,k=null,re.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:G,bindFramebuffer:xe,drawBuffers:be,useProgram:Te,setBlending:Fe,setMaterial:W,setFlipSided:Ge,setCullFace:ce,setLineWidth:de,setPolygonOffset:ye,setScissorTest:Pe,activeTexture:le,bindTexture:Z,unbindTexture:C,compressedTexImage2D:A,compressedTexImage3D:X,texImage2D:se,texImage3D:Q,updateUBOMapping:Ee,uniformBlockBinding:we,texStorage2D:D,texStorage3D:J,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:oe,compressedTexSubImage3D:B,scissor:me,viewport:Ce,reset:Ue}}function Vy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,A){return f?new OffscreenCanvas(C,A):Qs("canvas")}function x(C,A,X){let te=1,ae=Z(C);if((ae.width>X||ae.height>X)&&(te=X/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let oe=Math.floor(te*ae.width),B=Math.floor(te*ae.height);u===void 0&&(u=m(oe,B));let D=A?m(oe,B):u;return D.width=oe,D.height=B,D.getContext("2d").drawImage(C,0,0,oe,B),He("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+oe+"x"+B+")."),D}else return"data"in C&&He("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,A,X,te,ae=!1){if(C!==null){if(s[C]!==void 0)return s[C];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe=A;if(A===s.RED&&(X===s.FLOAT&&(oe=s.R32F),X===s.HALF_FLOAT&&(oe=s.R16F),X===s.UNSIGNED_BYTE&&(oe=s.R8)),A===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(oe=s.R8UI),X===s.UNSIGNED_SHORT&&(oe=s.R16UI),X===s.UNSIGNED_INT&&(oe=s.R32UI),X===s.BYTE&&(oe=s.R8I),X===s.SHORT&&(oe=s.R16I),X===s.INT&&(oe=s.R32I)),A===s.RG&&(X===s.FLOAT&&(oe=s.RG32F),X===s.HALF_FLOAT&&(oe=s.RG16F),X===s.UNSIGNED_BYTE&&(oe=s.RG8)),A===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(oe=s.RG8UI),X===s.UNSIGNED_SHORT&&(oe=s.RG16UI),X===s.UNSIGNED_INT&&(oe=s.RG32UI),X===s.BYTE&&(oe=s.RG8I),X===s.SHORT&&(oe=s.RG16I),X===s.INT&&(oe=s.RG32I)),A===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(oe=s.RGB8UI),X===s.UNSIGNED_SHORT&&(oe=s.RGB16UI),X===s.UNSIGNED_INT&&(oe=s.RGB32UI),X===s.BYTE&&(oe=s.RGB8I),X===s.SHORT&&(oe=s.RGB16I),X===s.INT&&(oe=s.RGB32I)),A===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(oe=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(oe=s.RGBA16UI),X===s.UNSIGNED_INT&&(oe=s.RGBA32UI),X===s.BYTE&&(oe=s.RGBA8I),X===s.SHORT&&(oe=s.RGBA16I),X===s.INT&&(oe=s.RGBA32I)),A===s.RGB&&(X===s.UNSIGNED_INT_5_9_9_9_REV&&(oe=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(oe=s.R11F_G11F_B10F)),A===s.RGBA){let B=ae?Vr:ut.getTransfer(te);X===s.FLOAT&&(oe=s.RGBA32F),X===s.HALF_FLOAT&&(oe=s.RGBA16F),X===s.UNSIGNED_BYTE&&(oe=B===vt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(oe=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(oe=s.RGB5_A1)}return(oe===s.R16F||oe===s.R32F||oe===s.RG16F||oe===s.RG32F||oe===s.RGBA16F||oe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function y(C,A){let X;return C?A===null||A===Zi||A===fr?X=s.DEPTH24_STENCIL8:A===yn?X=s.DEPTH32F_STENCIL8:A===hr&&(X=s.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zi||A===fr?X=s.DEPTH_COMPONENT24:A===yn?X=s.DEPTH_COMPONENT32F:A===hr&&(X=s.DEPTH_COMPONENT16),X}function S(C,A){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bt&&C.minFilter!==Et?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function M(C){let A=C.target;A.removeEventListener("dispose",M),E(A),A.isVideoTexture&&h.delete(A)}function T(C){let A=C.target;A.removeEventListener("dispose",T),w(A)}function E(C){let A=n.get(C);if(A.__webglInit===void 0)return;let X=C.source,te=d.get(X);if(te){let ae=te[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&b(C),Object.keys(te).length===0&&d.delete(X)}n.remove(C)}function b(C){let A=n.get(C);s.deleteTexture(A.__webglTexture);let X=C.source,te=d.get(X);delete te[A.__cacheKey],o.memory.textures--}function w(C){let A=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let ae=0;ae<A.__webglFramebuffer[te].length;ae++)s.deleteFramebuffer(A.__webglFramebuffer[te][ae]);else s.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)s.deleteFramebuffer(A.__webglFramebuffer[te]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=C.textures;for(let te=0,ae=X.length;te<ae;te++){let oe=n.get(X[te]);oe.__webglTexture&&(s.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(X[te])}n.remove(C)}let R=0;function N(){R=0}function O(){let C=R;return C>=i.maxTextures&&He("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function k(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function V(C,A){let X=n.get(C);if(C.isVideoTexture&&Pe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let te=C.image;if(te===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,C,A);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+A)}function I(C,A){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){$(X,C,A);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+A)}function H(C,A){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){$(X,C,A);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+A)}function L(C,A){let X=n.get(C);if(C.version>0&&X.__version!==C.version){q(X,C,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+A)}let F={[$n]:s.REPEAT,[Pn]:s.CLAMP_TO_EDGE,[$s]:s.MIRRORED_REPEAT},z={[Bt]:s.NEAREST,[Va]:s.NEAREST_MIPMAP_NEAREST,[ys]:s.NEAREST_MIPMAP_LINEAR,[Et]:s.LINEAR,[ur]:s.LINEAR_MIPMAP_NEAREST,[an]:s.LINEAR_MIPMAP_LINEAR},j={[Yf]:s.NEVER,[Qf]:s.ALWAYS,[jf]:s.LESS,[Zl]:s.LEQUAL,[Zf]:s.EQUAL,[Jf]:s.GEQUAL,[Kf]:s.GREATER,[$f]:s.NOTEQUAL};function K(C,A){if(A.type===yn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Et||A.magFilter===ur||A.magFilter===ys||A.magFilter===an||A.minFilter===Et||A.minFilter===ur||A.minFilter===ys||A.minFilter===an)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,F[A.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,F[A.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,F[A.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,z[A.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,z[A.minFilter]),A.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bt||A.minFilter!==ys&&A.minFilter!==an||A.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function re(C,A){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",M));let te=A.source,ae=d.get(te);ae===void 0&&(ae={},d.set(te,ae));let oe=k(A);if(oe!==C.__cacheKey){ae[oe]===void 0&&(ae[oe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[oe].usedTimes++;let B=ae[C.__cacheKey];B!==void 0&&(ae[C.__cacheKey].usedTimes--,B.usedTimes===0&&b(A)),C.__cacheKey=oe,C.__webglTexture=ae[oe].texture}return X}function ee(C,A,X){return Math.floor(Math.floor(C/X)/A)}function ue(C,A,X,te){let oe=C.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,X,te,A.data);else{oe.sort((Q,me)=>Q.start-me.start);let B=0;for(let Q=1;Q<oe.length;Q++){let me=oe[B],Ce=oe[Q],Ee=me.start+me.count,we=ee(Ce.start,A.width,4),Ue=ee(me.start,A.width,4);Ce.start<=Ee+1&&we===Ue&&ee(Ce.start+Ce.count-1,A.width,4)===we?me.count=Math.max(me.count,Ce.start+Ce.count-me.start):(++B,oe[B]=Ce)}oe.length=B+1;let D=s.getParameter(s.UNPACK_ROW_LENGTH),J=s.getParameter(s.UNPACK_SKIP_PIXELS),se=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Q=0,me=oe.length;Q<me;Q++){let Ce=oe[Q],Ee=Math.floor(Ce.start/4),we=Math.ceil(Ce.count/4),Ue=Ee%A.width,Y=Math.floor(Ee/A.width),pe=we,Me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),s.pixelStorei(s.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(s.TEXTURE_2D,0,Ue,Y,pe,Me,X,te,A.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,D),s.pixelStorei(s.UNPACK_SKIP_PIXELS,J),s.pixelStorei(s.UNPACK_SKIP_ROWS,se)}}function $(C,A,X){let te=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=s.TEXTURE_3D);let ae=re(C,A),oe=A.source;t.bindTexture(te,C.__webglTexture,s.TEXTURE0+X);let B=n.get(oe);if(oe.version!==B.__version||ae===!0){t.activeTexture(s.TEXTURE0+X);let D=ut.getPrimaries(ut.workingColorSpace),J=A.colorSpace===Ri?null:ut.getPrimaries(A.colorSpace),se=A.colorSpace===Ri||D===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Q=x(A.image,!1,i.maxTextureSize);Q=le(A,Q);let me=r.convert(A.format,A.colorSpace),Ce=r.convert(A.type),Ee=v(A.internalFormat,me,Ce,A.colorSpace,A.isVideoTexture);K(te,A);let we,Ue=A.mipmaps,Y=A.isVideoTexture!==!0,pe=B.__version===void 0||ae===!0,Me=oe.dataReady,Ae=S(A,Q);if(A.isDepthTexture)Ee=y(A.format===dr,A.type),pe&&(Y?t.texStorage2D(s.TEXTURE_2D,1,Ee,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,Ee,Q.width,Q.height,0,me,Ce,null));else if(A.isDataTexture)if(Ue.length>0){Y&&pe&&t.texStorage2D(s.TEXTURE_2D,Ae,Ee,Ue[0].width,Ue[0].height);for(let Se=0,ve=Ue.length;Se<ve;Se++)we=Ue[Se],Y?Me&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,we.width,we.height,me,Ce,we.data):t.texImage2D(s.TEXTURE_2D,Se,Ee,we.width,we.height,0,me,Ce,we.data);A.generateMipmaps=!1}else Y?(pe&&t.texStorage2D(s.TEXTURE_2D,Ae,Ee,Q.width,Q.height),Me&&ue(A,Q,me,Ce)):t.texImage2D(s.TEXTURE_2D,0,Ee,Q.width,Q.height,0,me,Ce,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Y&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Ee,Ue[0].width,Ue[0].height,Q.depth);for(let Se=0,ve=Ue.length;Se<ve;Se++)if(we=Ue[Se],A.format!==cn)if(me!==null)if(Y){if(Me)if(A.layerUpdates.size>0){let Be=iu(we.width,we.height,A.format,A.type);for(let Ke of A.layerUpdates){let At=we.data.subarray(Ke*Be/we.data.BYTES_PER_ELEMENT,(Ke+1)*Be/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,Ke,we.width,we.height,1,me,At)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,we.width,we.height,Q.depth,me,we.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,Ee,we.width,we.height,Q.depth,0,we.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,we.width,we.height,Q.depth,me,Ce,we.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,Ee,we.width,we.height,Q.depth,0,me,Ce,we.data)}else{Y&&pe&&t.texStorage2D(s.TEXTURE_2D,Ae,Ee,Ue[0].width,Ue[0].height);for(let Se=0,ve=Ue.length;Se<ve;Se++)we=Ue[Se],A.format!==cn?me!==null?Y?Me&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,we.width,we.height,me,we.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,Ee,we.width,we.height,0,we.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Me&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,we.width,we.height,me,Ce,we.data):t.texImage2D(s.TEXTURE_2D,Se,Ee,we.width,we.height,0,me,Ce,we.data)}else if(A.isDataArrayTexture)if(Y){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,Ee,Q.width,Q.height,Q.depth),Me)if(A.layerUpdates.size>0){let Se=iu(Q.width,Q.height,A.format,A.type);for(let ve of A.layerUpdates){let Be=Q.data.subarray(ve*Se/Q.data.BYTES_PER_ELEMENT,(ve+1)*Se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,Q.width,Q.height,1,me,Ce,Be)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Ce,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,Q.width,Q.height,Q.depth,0,me,Ce,Q.data);else if(A.isData3DTexture)Y?(pe&&t.texStorage3D(s.TEXTURE_3D,Ae,Ee,Q.width,Q.height,Q.depth),Me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Ce,Q.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,Q.width,Q.height,Q.depth,0,me,Ce,Q.data);else if(A.isFramebufferTexture){if(pe)if(Y)t.texStorage2D(s.TEXTURE_2D,Ae,Ee,Q.width,Q.height);else{let Se=Q.width,ve=Q.height;for(let Be=0;Be<Ae;Be++)t.texImage2D(s.TEXTURE_2D,Be,Ee,Se,ve,0,me,Ce,null),Se>>=1,ve>>=1}}else if(Ue.length>0){if(Y&&pe){let Se=Z(Ue[0]);t.texStorage2D(s.TEXTURE_2D,Ae,Ee,Se.width,Se.height)}for(let Se=0,ve=Ue.length;Se<ve;Se++)we=Ue[Se],Y?Me&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,me,Ce,we):t.texImage2D(s.TEXTURE_2D,Se,Ee,me,Ce,we);A.generateMipmaps=!1}else if(Y){if(pe){let Se=Z(Q);t.texStorage2D(s.TEXTURE_2D,Ae,Ee,Se.width,Se.height)}Me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ce,Q)}else t.texImage2D(s.TEXTURE_2D,0,Ee,me,Ce,Q);g(A)&&p(te),B.__version=oe.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function q(C,A,X){if(A.image.length!==6)return;let te=re(C,A),ae=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);let oe=n.get(ae);if(ae.version!==oe.__version||te===!0){t.activeTexture(s.TEXTURE0+X);let B=ut.getPrimaries(ut.workingColorSpace),D=A.colorSpace===Ri?null:ut.getPrimaries(A.colorSpace),J=A.colorSpace===Ri||B===D?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let se=A.isCompressedTexture||A.image[0].isCompressedTexture,Q=A.image[0]&&A.image[0].isDataTexture,me=[];for(let ve=0;ve<6;ve++)!se&&!Q?me[ve]=x(A.image[ve],!0,i.maxCubemapSize):me[ve]=Q?A.image[ve].image:A.image[ve],me[ve]=le(A,me[ve]);let Ce=me[0],Ee=r.convert(A.format,A.colorSpace),we=r.convert(A.type),Ue=v(A.internalFormat,Ee,we,A.colorSpace),Y=A.isVideoTexture!==!0,pe=oe.__version===void 0||te===!0,Me=ae.dataReady,Ae=S(A,Ce);K(s.TEXTURE_CUBE_MAP,A);let Se;if(se){Y&&pe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ue,Ce.width,Ce.height);for(let ve=0;ve<6;ve++){Se=me[ve].mipmaps;for(let Be=0;Be<Se.length;Be++){let Ke=Se[Be];A.format!==cn?Ee!==null?Y?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,Ke.width,Ke.height,Ee,Ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,Ue,Ke.width,Ke.height,0,Ke.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,0,0,Ke.width,Ke.height,Ee,we,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be,Ue,Ke.width,Ke.height,0,Ee,we,Ke.data)}}}else{if(Se=A.mipmaps,Y&&pe){Se.length>0&&Ae++;let ve=Z(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,Ue,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Q){Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,me[ve].width,me[ve].height,Ee,we,me[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ue,me[ve].width,me[ve].height,0,Ee,we,me[ve].data);for(let Be=0;Be<Se.length;Be++){let At=Se[Be].image[ve].image;Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,At.width,At.height,Ee,we,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,Ue,At.width,At.height,0,Ee,we,At.data)}}else{Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ee,we,me[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ue,Ee,we,me[ve]);for(let Be=0;Be<Se.length;Be++){let Ke=Se[Be];Y?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,0,0,Ee,we,Ke.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Be+1,Ue,Ee,we,Ke.image[ve])}}}g(A)&&p(s.TEXTURE_CUBE_MAP),oe.__version=ae.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function G(C,A,X,te,ae,oe){let B=r.convert(X.format,X.colorSpace),D=r.convert(X.type),J=v(X.internalFormat,B,D,X.colorSpace),se=n.get(A),Q=n.get(X);if(Q.__renderTarget=A,!se.__hasExternalTextures){let me=Math.max(1,A.width>>oe),Ce=Math.max(1,A.height>>oe);ae===s.TEXTURE_3D||ae===s.TEXTURE_2D_ARRAY?t.texImage3D(ae,oe,J,me,Ce,A.depth,0,B,D,null):t.texImage2D(ae,oe,J,me,Ce,0,B,D,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ye(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,ae,Q.__webglTexture,0,de(A)):(ae===s.TEXTURE_2D||ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,ae,Q.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(C,A,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),A.depthBuffer){let te=A.depthTexture,ae=te&&te.isDepthTexture?te.type:null,oe=y(A.stencilBuffer,ae),B=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,D=de(A);ye(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,D,oe,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,D,oe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,oe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,B,s.RENDERBUFFER,C)}else{let te=A.textures;for(let ae=0;ae<te.length;ae++){let oe=te[ae],B=r.convert(oe.format,oe.colorSpace),D=r.convert(oe.type),J=v(oe.internalFormat,B,D,oe.colorSpace),se=de(A);X&&ye(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,J,A.width,A.height):ye(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,J,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,J,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(A.depthTexture);te.__renderTarget=A,(!te.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let ae=te.__webglTexture,oe=de(A);if(A.depthTexture.format===Js)ye(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else if(A.depthTexture.format===dr)ye(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,oe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Te(C){let A=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){let ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=te}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let te=C.texture.mipmaps;te&&te.length>0?be(A.__webglFramebuffer[0],C):be(A.__webglFramebuffer,C)}else if(X){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=s.createRenderbuffer(),xe(A.__webglDepthbuffer[te],C,!1);else{let ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,oe)}}else{let te=C.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),xe(A.__webglDepthbuffer,C,!1);else{let ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,oe)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(C,A,X){let te=n.get(C);A!==void 0&&G(te.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Te(C)}function _e(C){let A=C.texture,X=n.get(C),te=n.get(A);C.addEventListener("dispose",T);let ae=C.textures,oe=C.isWebGLCubeRenderTarget===!0,B=ae.length>1;if(B||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=A.version,o.memory.textures++),oe){X.__webglFramebuffer=[];for(let D=0;D<6;D++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[D]=[];for(let J=0;J<A.mipmaps.length;J++)X.__webglFramebuffer[D][J]=s.createFramebuffer()}else X.__webglFramebuffer[D]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let D=0;D<A.mipmaps.length;D++)X.__webglFramebuffer[D]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(B)for(let D=0,J=ae.length;D<J;D++){let se=n.get(ae[D]);se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&ye(C)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let D=0;D<ae.length;D++){let J=ae[D];X.__webglColorRenderbuffer[D]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[D]);let se=r.convert(J.format,J.colorSpace),Q=r.convert(J.type),me=v(J.internalFormat,se,Q,J.colorSpace,C.isXRRenderTarget===!0),Ce=de(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,me,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+D,s.RENDERBUFFER,X.__webglColorRenderbuffer[D])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),K(s.TEXTURE_CUBE_MAP,A);for(let D=0;D<6;D++)if(A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)G(X.__webglFramebuffer[D][J],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+D,J);else G(X.__webglFramebuffer[D],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);g(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(B){for(let D=0,J=ae.length;D<J;D++){let se=ae[D],Q=n.get(se),me=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,Q.__webglTexture),K(me,se),G(X.__webglFramebuffer,C,se,s.COLOR_ATTACHMENT0+D,me,0),g(se)&&p(me)}t.unbindTexture()}else{let D=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,te.__webglTexture),K(D,A),A.mipmaps&&A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)G(X.__webglFramebuffer[J],C,A,s.COLOR_ATTACHMENT0,D,J);else G(X.__webglFramebuffer,C,A,s.COLOR_ATTACHMENT0,D,0);g(A)&&p(D),t.unbindTexture()}C.depthBuffer&&Te(C)}function Fe(C){let A=C.textures;for(let X=0,te=A.length;X<te;X++){let ae=A[X];if(g(ae)){let oe=_(C),B=n.get(ae).__webglTexture;t.bindTexture(oe,B),p(oe),t.unbindTexture()}}}let W=[],Ge=[];function ce(C){if(C.samples>0){if(ye(C)===!1){let A=C.textures,X=C.width,te=C.height,ae=s.COLOR_BUFFER_BIT,oe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=n.get(C),D=A.length>1;if(D)for(let se=0;se<A.length;se++)t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer);let J=C.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let se=0;se<A.length;se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=s.STENCIL_BUFFER_BIT)),D){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,B.__webglColorRenderbuffer[se]);let Q=n.get(A[se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Q,0)}s.blitFramebuffer(0,0,X,te,0,0,X,te,ae,s.NEAREST),c===!0&&(W.length=0,Ge.length=0,W.push(s.COLOR_ATTACHMENT0+se),C.depthBuffer&&C.resolveDepthBuffer===!1&&(W.push(oe),Ge.push(oe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ge)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),D)for(let se=0;se<A.length;se++){t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,B.__webglColorRenderbuffer[se]);let Q=n.get(A[se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,Q,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let A=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function de(C){return Math.min(i.maxSamples,C.samples)}function ye(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Pe(C){let A=o.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function le(C,A){let X=C.colorSpace,te=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==zt&&X!==Ri&&(ut.getTransfer(X)===vt?(te!==cn||ae!==qn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",X)),A}function Z(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=I,this.setTexture3D=H,this.setTextureCube=L,this.rebindTextures=ge,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=G,this.useMultisampledRTT=ye}function Gy(s,e){function t(n,i=Ri){let r,o=ut.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Ha)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gl)return s.BYTE;if(n===Hl)return s.SHORT;if(n===hr)return s.UNSIGNED_SHORT;if(n===Ga)return s.INT;if(n===Zi)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Yn)return s.HALF_FLOAT;if(n===ql)return s.ALPHA;if(n===Yl)return s.RGB;if(n===cn)return s.RGBA;if(n===Js)return s.DEPTH_COMPONENT;if(n===dr)return s.DEPTH_STENCIL;if(n===pr)return s.RED;if(n===Xa)return s.RED_INTEGER;if(n===qa)return s.RG;if(n===Ya)return s.RG_INTEGER;if(n===ja)return s.RGBA_INTEGER;if(n===vo||n===yo||n===_o||n===bo)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ka||n===$a||n===Ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===ec)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===_c||n===bc||n===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Je({vertexShader:Hy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends yi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new mu,p={},_=t.getContextAttributes(),v=null,y=null,S=[],M=[],T=new ze,E=null,b=new bt;b.viewport=new Ze;let w=new bt;w.viewport=new Ze;let R=[b,w],N=new Ra,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let q=S[$];return q===void 0&&(q=new ar,S[$]=q),q.getTargetRaySpace()},this.getControllerGrip=function($){let q=S[$];return q===void 0&&(q=new ar,S[$]=q),q.getGripSpace()},this.getHand=function($){let q=S[$];return q===void 0&&(q=new ar,S[$]=q),q.getHandSpace()};function V($){let q=M.indexOf($.inputSource);if(q===-1)return;let G=S[q];G!==void 0&&(G.update($.inputSource,$.frame,l||o),G.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",H);for(let $=0;$<S.length;$++){let q=M[$];q!==null&&(M[$]=null,S[$].disconnect(q))}O=null,k=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(v),f=null,d=null,u=null,i=null,y=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",I),i.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,xe=null,be=null;_.depth&&(be=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=_.stencil?dr:Js,xe=_.stencil?fr:Zi);let Te={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Te),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Wt(d.textureWidth,d.textureHeight,{format:cn,type:qn,depthTexture:new to(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let G={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,G),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Wt(f.framebufferWidth,f.framebufferHeight,{format:cn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H($){for(let q=0;q<$.removed.length;q++){let G=$.removed[q],xe=M.indexOf(G);xe>=0&&(M[xe]=null,S[xe].disconnect(G))}for(let q=0;q<$.added.length;q++){let G=$.added[q],xe=M.indexOf(G);if(xe===-1){for(let Te=0;Te<S.length;Te++)if(Te>=M.length){M.push(G),xe=Te;break}else if(M[Te]===null){M[Te]=G,xe=Te;break}if(xe===-1)break}let be=S[xe];be&&be.connect(G)}}let L=new P,F=new P;function z($,q,G){L.setFromMatrixPosition(q.matrixWorld),F.setFromMatrixPosition(G.matrixWorld);let xe=L.distanceTo(F),be=q.projectionMatrix.elements,Te=G.projectionMatrix.elements,ge=be[14]/(be[10]-1),_e=be[14]/(be[10]+1),Fe=(be[9]+1)/be[5],W=(be[9]-1)/be[5],Ge=(be[8]-1)/be[0],ce=(Te[8]+1)/Te[0],de=ge*Ge,ye=ge*ce,Pe=xe/(-Ge+ce),le=Pe*-Ge;if(q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(le),$.translateZ(Pe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Z=ge+Pe,C=_e+Pe,A=de-le,X=ye+(xe-le),te=Fe*_e/C*Z,ae=W*_e/C*Z;$.projectionMatrix.makePerspective(A,X,te,ae,Z,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function j($,q){q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let q=$.near,G=$.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(G=g.depthFar)),N.near=w.near=b.near=q,N.far=w.far=b.far=G,(O!==N.near||k!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,k=N.far),N.layers.mask=$.layers.mask|6,b.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;let xe=$.parent,be=N.cameras;j(N,xe);for(let Te=0;Te<be.length;Te++)j(be[Te],xe);be.length===2?z(N,b,w):N.projectionMatrix.copy(b.projectionMatrix),K($,N,xe)};function K($,q,G){G===null?$.matrix.copy(q.matrixWorld):($.matrix.copy(G.matrixWorld),$.matrix.invert(),$.matrix.multiply(q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=hs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return p[$]};let re=null;function ee($,q){if(h=q.getViewerPose(l||o),m=q,h!==null){let G=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let xe=!1;G.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let _e=0;_e<G.length;_e++){let Fe=G[_e],W=null;if(f!==null)W=f.getViewport(Fe);else{let ce=u.getViewSubImage(d,Fe);W=ce.viewport,_e===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let Ge=R[_e];Ge===void 0&&(Ge=new bt,Ge.layers.enable(_e),Ge.viewport=new Ze,R[_e]=Ge),Ge.matrix.fromArray(Fe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Fe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(W.x,W.y,W.width,W.height),_e===0&&(N.matrix.copy(Ge.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push(Ge)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let _e=u.getDepthInformation(G[0]);_e&&_e.isValid&&_e.texture&&g.init(_e,i.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let _e=0;_e<G.length;_e++){let Fe=G[_e].camera;if(Fe){let W=p[Fe];W||(W=new no,p[Fe]=W);let Ge=u.getCameraImage(Fe);W.sourceTexture=Ge}}}}for(let G=0;G<S.length;G++){let xe=M[G],be=S[G];xe!==null&&be!==void 0&&be.update(xe,q,l||o)}re&&re($,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let ue=new Ed;ue.setAnimationLoop(ee),this.setAnimationLoop=function($){re=$},this.dispose=function(){}}},Ms=new qt,Xy=new De;function qy(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ql(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,Ms.copy(y),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(Ms)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yy(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(m(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",g));let S=v.program;n.updateUBOMapping(_,S);let M=e.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function h(_){let v=u();_.__bindingPointIndex=v;let y=s.createBuffer(),S=_.__size,M=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,S,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=i[_.id],y=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let M=0,T=y.length;M<T;M++){let E=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,w=E.length;b<w;b++){let R=E[b];if(f(R,M,b,S)===!0){let N=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],k=0;for(let V=0;V<O.length;V++){let I=O[V],H=x(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,N+k,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,S){let M=_.value,T=v+"_"+y;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{let E=S[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function m(_){let v=_.uniforms,y=0,S=16;for(let T=0,E=v.length;T<E;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,R=b.length;w<R;w++){let N=b[w],O=Array.isArray(N.value)?N.value:[N.value];for(let k=0,V=O.length;k<V;k++){let I=O[k],H=x(I),L=y%S,F=L%H.boundary,z=L+F;y+=F,z!==0&&S-z<H.storage&&(y+=S-z),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=H.storage}}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):He("WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var jy=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ii=null;function Zy(){return Ii===null&&(Ii=new Xi(jy,32,32,qa,Yn),Ii.minFilter=Et,Ii.magFilter=Et,Ii.wrapS=Pn,Ii.wrapT=Pn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Ac=class{constructor(e={}){let{canvas:t=ed(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Set([ja,Ya,Xa]),x=new Set([qn,Zi,hr,fr,Ha,Wa]),g=new Uint32Array(4),p=new Int32Array(4),_=null,v=null,y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=xt;let E=0,b=0,w=null,R=-1,N=null,O=new Ze,k=new Ze,V=null,I=new Re(0),H=0,L=t.width,F=t.height,z=1,j=null,K=null,re=new Ze(0,0,L,F),ee=new Ze(0,0,L,F),ue=!1,$=new Qn,q=!1,G=!1,xe=new De,be=new P,Te=new Ze,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Fe(){return w===null?z:1}let W=n;function Ge(U,ne){return t.getContext(U,ne)}try{let U={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",Be,!1),W===null){let ne="webgl2";if(W=Ge(ne,U),W===null)throw Ge(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw U("WebGLRenderer: "+U.message),U}let ce,de,ye,Pe,le,Z,C,A,X,te,ae,oe,B,D,J,se,Q,me,Ce,Ee,we,Ue,Y,pe;function Me(){ce=new hv(W),ce.init(),Ue=new Gy(W,ce),de=new nv(W,ce,e,Ue),ye=new ky(W,ce),de.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Pe=new pv(W),le=new Ey,Z=new Vy(W,ce,ye,le,de,Ue,Pe),C=new sv(M),A=new uv(M),X=new v0(W),Y=new ev(W,X),te=new fv(W,X,Pe,Y),ae=new gv(W,te,X,Pe),Ce=new mv(W,de,Z),se=new iv(le),oe=new Ay(M,C,A,ce,de,Y,se),B=new qy(M,le),D=new Ry,J=new Ny(ce),me=new Qx(M,C,A,ye,ae,f,c),Q=new By(M,ae,de),pe=new Yy(W,Pe,de,ye),Ee=new tv(W,ce,Pe),we=new dv(W,ce,Pe),Pe.programs=oe.programs,M.capabilities=de,M.extensions=ce,M.properties=le,M.renderLists=D,M.shadowMap=Q,M.state=ye,M.info=Pe}Me();let Ae=new gu(M,W);this.xr=Ae,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let U=ce.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ce.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(U){U!==void 0&&(z=U,this.setSize(L,F,!1))},this.getSize=function(U){return U.set(L,F)},this.setSize=function(U,ne,he=!0){if(Ae.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}L=U,F=ne,t.width=Math.floor(U*z),t.height=Math.floor(ne*z),he===!0&&(t.style.width=U+"px",t.style.height=ne+"px"),this.setViewport(0,0,U,ne)},this.getDrawingBufferSize=function(U){return U.set(L*z,F*z).floor()},this.setDrawingBufferSize=function(U,ne,he){L=U,F=ne,z=he,t.width=Math.floor(U*he),t.height=Math.floor(ne*he),this.setViewport(0,0,U,ne)},this.getCurrentViewport=function(U){return U.copy(O)},this.getViewport=function(U){return U.copy(re)},this.setViewport=function(U,ne,he,fe){U.isVector4?re.set(U.x,U.y,U.z,U.w):re.set(U,ne,he,fe),ye.viewport(O.copy(re).multiplyScalar(z).round())},this.getScissor=function(U){return U.copy(ee)},this.setScissor=function(U,ne,he,fe){U.isVector4?ee.set(U.x,U.y,U.z,U.w):ee.set(U,ne,he,fe),ye.scissor(k.copy(ee).multiplyScalar(z).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(U){ye.setScissorTest(ue=U)},this.setOpaqueSort=function(U){j=U},this.setTransparentSort=function(U){K=U},this.getClearColor=function(U){return U.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(U=!0,ne=!0,he=!0){let fe=0;if(U){let ie=!1;if(w!==null){let Ie=w.texture.format;ie=m.has(Ie)}if(ie){let Ie=w.texture.type,Ne=x.has(Ie),Ve=me.getClearColor(),Oe=me.getClearAlpha(),je=Ve.r,$e=Ve.g,qe=Ve.b;Ne?(g[0]=je,g[1]=$e,g[2]=qe,g[3]=Oe,W.clearBufferuiv(W.COLOR,0,g)):(p[0]=je,p[1]=$e,p[2]=qe,p[3]=Oe,W.clearBufferiv(W.COLOR,0,p))}else fe|=W.COLOR_BUFFER_BIT}ne&&(fe|=W.DEPTH_BUFFER_BIT),he&&(fe|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),me.dispose(),D.dispose(),J.dispose(),le.dispose(),C.dispose(),A.dispose(),ae.dispose(),Y.dispose(),pe.dispose(),oe.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",wh),Ae.removeEventListener("sessionend",Sh),es.stop()};function Se(U){U.preventDefault(),Hr("WebGLRenderer: Context Lost."),T=!0}function ve(){Hr("WebGLRenderer: Context Restored."),T=!1;let U=Pe.autoReset,ne=Q.enabled,he=Q.autoUpdate,fe=Q.needsUpdate,ie=Q.type;Me(),Pe.autoReset=U,Q.enabled=ne,Q.autoUpdate=he,Q.needsUpdate=fe,Q.type=ie}function Be(U){at("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ke(U){let ne=U.target;ne.removeEventListener("dispose",Ke),At(ne)}function At(U){yt(U),le.remove(U)}function yt(U){let ne=le.get(U).programs;ne!==void 0&&(ne.forEach(function(he){oe.releaseProgram(he)}),U.isShaderMaterial&&oe.releaseShaderCache(U))}this.renderBufferDirect=function(U,ne,he,fe,ie,Ie){ne===null&&(ne=ge);let Ne=ie.isMesh&&ie.matrixWorld.determinant()<0,Ve=hm(U,ne,he,fe,ie);ye.setMaterial(fe,Ne);let Oe=he.index,je=1;if(fe.wireframe===!0){if(Oe=te.getWireframeAttribute(he),Oe===void 0)return;je=2}let $e=he.drawRange,qe=he.attributes.position,lt=$e.start*je,_t=($e.start+$e.count)*je;Ie!==null&&(lt=Math.max(lt,Ie.start*je),_t=Math.min(_t,(Ie.start+Ie.count)*je)),Oe!==null?(lt=Math.max(lt,0),_t=Math.min(_t,Oe.count)):qe!=null&&(lt=Math.max(lt,0),_t=Math.min(_t,qe.count));let Ut=_t-lt;if(Ut<0||Ut===1/0)return;Y.setup(ie,fe,Ve,he,Oe);let Nt,St=Ee;if(Oe!==null&&(Nt=X.get(Oe),St=we,St.setIndex(Nt)),ie.isMesh)fe.wireframe===!0?(ye.setLineWidth(fe.wireframeLinewidth*Fe()),St.setMode(W.LINES)):St.setMode(W.TRIANGLES);else if(ie.isLine){let Ye=fe.linewidth;Ye===void 0&&(Ye=1),ye.setLineWidth(Ye*Fe()),ie.isLineSegments?St.setMode(W.LINES):ie.isLineLoop?St.setMode(W.LINE_LOOP):St.setMode(W.LINE_STRIP)}else ie.isPoints?St.setMode(W.POINTS):ie.isSprite&&St.setMode(W.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)tr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))St.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ye=ie._multiDrawStarts,It=ie._multiDrawCounts,dt=ie._multiDrawCount,_n=Oe?X.get(Oe).bytesPerElement:1,Ns=le.get(fe).currentProgram.getUniforms();for(let bn=0;bn<dt;bn++)Ns.setValue(W,"_gl_DrawID",bn),St.render(Ye[bn]/_n,It[bn])}else if(ie.isInstancedMesh)St.renderInstances(lt,Ut,ie.count);else if(he.isInstancedBufferGeometry){let Ye=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,It=Math.min(he.instanceCount,Ye);St.renderInstances(lt,Ut,It)}else St.render(lt,Ut)};function Zn(U,ne,he){U.transparent===!0&&U.side===Mt&&U.forceSinglePass===!1?(U.side=on,U.needsUpdate=!0,zo(U,ne,he),U.side=Xn,U.needsUpdate=!0,zo(U,ne,he),U.side=Mt):zo(U,ne,he)}this.compile=function(U,ne,he=null){he===null&&(he=U),v=J.get(he),v.init(ne),S.push(v),he.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ne.layers)&&(v.pushLight(ie),ie.castShadow&&v.pushShadow(ie))}),U!==he&&U.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ne.layers)&&(v.pushLight(ie),ie.castShadow&&v.pushShadow(ie))}),v.setupLights();let fe=new Set;return U.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ie=ie.material;if(Ie)if(Array.isArray(Ie))for(let Ne=0;Ne<Ie.length;Ne++){let Ve=Ie[Ne];Zn(Ve,he,ie),fe.add(Ve)}else Zn(Ie,he,ie),fe.add(Ie)}),v=S.pop(),fe},this.compileAsync=function(U,ne,he=null){let fe=this.compile(U,ne,he);return new Promise(ie=>{function Ie(){if(fe.forEach(function(Ne){le.get(Ne).currentProgram.isReady()&&fe.delete(Ne)}),fe.size===0){ie(U);return}setTimeout(Ie,10)}ce.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let zn=null;function um(U){zn&&zn(U)}function wh(){es.stop()}function Sh(){es.start()}let es=new Ed;es.setAnimationLoop(um),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(U){zn=U,Ae.setAnimationLoop(U),U===null?es.stop():es.start()},Ae.addEventListener("sessionstart",wh),Ae.addEventListener("sessionend",Sh),this.render=function(U,ne){if(ne!==void 0&&ne.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(ne),ne=Ae.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,ne,w),v=J.get(U,S.length),v.init(ne),S.push(v),xe.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),$.setFromProjectionMatrix(xe,Hn,ne.reversedDepth),G=this.localClippingEnabled,q=se.init(this.clippingPlanes,G),_=D.get(U,y.length),_.init(),y.push(_),Ae.enabled===!0&&Ae.isPresenting===!0){let Ie=M.xr.getDepthSensingMesh();Ie!==null&&Yc(Ie,ne,-1/0,M.sortObjects)}Yc(U,ne,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(j,K),_e=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,_e&&me.addToRenderList(_,U),this.info.render.frame++,q===!0&&se.beginShadows();let he=v.state.shadowsArray;Q.render(he,U,ne),q===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=_.opaque,ie=_.transmissive;if(v.setupLights(),ne.isArrayCamera){let Ie=ne.cameras;if(ie.length>0)for(let Ne=0,Ve=Ie.length;Ne<Ve;Ne++){let Oe=Ie[Ne];Ah(fe,ie,U,Oe)}_e&&me.render(U);for(let Ne=0,Ve=Ie.length;Ne<Ve;Ne++){let Oe=Ie[Ne];Th(_,U,Oe,Oe.viewport)}}else ie.length>0&&Ah(fe,ie,U,ne),_e&&me.render(U),Th(_,U,ne);w!==null&&b===0&&(Z.updateMultisampleRenderTarget(w),Z.updateRenderTargetMipmap(w)),U.isScene===!0&&U.onAfterRender(M,U,ne),Y.resetDefaultState(),R=-1,N=null,S.pop(),S.length>0?(v=S[S.length-1],q===!0&&se.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?_=y[y.length-1]:_=null};function Yc(U,ne,he,fe){if(U.visible===!1)return;if(U.layers.test(ne.layers)){if(U.isGroup)he=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ne);else if(U.isLight)v.pushLight(U),U.castShadow&&v.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||$.intersectsSprite(U)){fe&&Te.setFromMatrixPosition(U.matrixWorld).applyMatrix4(xe);let Ne=ae.update(U),Ve=U.material;Ve.visible&&_.push(U,Ne,Ve,he,Te.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||$.intersectsObject(U))){let Ne=ae.update(U),Ve=U.material;if(fe&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Te.copy(U.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Te.copy(Ne.boundingSphere.center)),Te.applyMatrix4(U.matrixWorld).applyMatrix4(xe)),Array.isArray(Ve)){let Oe=Ne.groups;for(let je=0,$e=Oe.length;je<$e;je++){let qe=Oe[je],lt=Ve[qe.materialIndex];lt&&lt.visible&&_.push(U,Ne,lt,he,Te.z,qe)}}else Ve.visible&&_.push(U,Ne,Ve,he,Te.z,null)}}let Ie=U.children;for(let Ne=0,Ve=Ie.length;Ne<Ve;Ne++)Yc(Ie[Ne],ne,he,fe)}function Th(U,ne,he,fe){let{opaque:ie,transmissive:Ie,transparent:Ne}=U;v.setupLightsView(he),q===!0&&se.setGlobalState(M.clippingPlanes,he),fe&&ye.viewport(O.copy(fe)),ie.length>0&&Bo(ie,ne,he),Ie.length>0&&Bo(Ie,ne,he),Ne.length>0&&Bo(Ne,ne,he),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Ah(U,ne,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[fe.id]===void 0&&(v.state.transmissionRenderTarget[fe.id]=new Wt(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Yn:qn,minFilter:an,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let Ie=v.state.transmissionRenderTarget[fe.id],Ne=fe.viewport||O;Ie.setSize(Ne.z*M.transmissionResolutionScale,Ne.w*M.transmissionResolutionScale);let Ve=M.getRenderTarget(),Oe=M.getActiveCubeFace(),je=M.getActiveMipmapLevel();M.setRenderTarget(Ie),M.getClearColor(I),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),_e&&me.render(he);let $e=M.toneMapping;M.toneMapping=Ci;let qe=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),v.setupLightsView(fe),q===!0&&se.setGlobalState(M.clippingPlanes,fe),Bo(U,he,fe),Z.updateMultisampleRenderTarget(Ie),Z.updateRenderTargetMipmap(Ie),ce.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let _t=0,Ut=ne.length;_t<Ut;_t++){let Nt=ne[_t],{object:St,geometry:Ye,material:It,group:dt}=Nt;if(It.side===Mt&&St.layers.test(fe.layers)){let _n=It.side;It.side=on,It.needsUpdate=!0,Eh(St,he,fe,Ye,It,dt),It.side=_n,It.needsUpdate=!0,lt=!0}}lt===!0&&(Z.updateMultisampleRenderTarget(Ie),Z.updateRenderTargetMipmap(Ie))}M.setRenderTarget(Ve,Oe,je),M.setClearColor(I,H),qe!==void 0&&(fe.viewport=qe),M.toneMapping=$e}function Bo(U,ne,he){let fe=ne.isScene===!0?ne.overrideMaterial:null;for(let ie=0,Ie=U.length;ie<Ie;ie++){let Ne=U[ie],{object:Ve,geometry:Oe,group:je}=Ne,$e=Ne.material;$e.allowOverride===!0&&fe!==null&&($e=fe),Ve.layers.test(he.layers)&&Eh(Ve,ne,he,Oe,$e,je)}}function Eh(U,ne,he,fe,ie,Ie){U.onBeforeRender(M,ne,he,fe,ie,Ie),U.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ie.onBeforeRender(M,ne,he,fe,U,Ie),ie.transparent===!0&&ie.side===Mt&&ie.forceSinglePass===!1?(ie.side=on,ie.needsUpdate=!0,M.renderBufferDirect(he,ne,fe,ie,U,Ie),ie.side=Xn,ie.needsUpdate=!0,M.renderBufferDirect(he,ne,fe,ie,U,Ie),ie.side=Mt):M.renderBufferDirect(he,ne,fe,ie,U,Ie),U.onAfterRender(M,ne,he,fe,ie,Ie)}function zo(U,ne,he){ne.isScene!==!0&&(ne=ge);let fe=le.get(U),ie=v.state.lights,Ie=v.state.shadowsArray,Ne=ie.state.version,Ve=oe.getParameters(U,ie.state,Ie,ne,he),Oe=oe.getProgramCacheKey(Ve),je=fe.programs;fe.environment=U.isMeshStandardMaterial?ne.environment:null,fe.fog=ne.fog,fe.envMap=(U.isMeshStandardMaterial?A:C).get(U.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&U.envMap===null?ne.environmentRotation:U.envMapRotation,je===void 0&&(U.addEventListener("dispose",Ke),je=new Map,fe.programs=je);let $e=je.get(Oe);if($e!==void 0){if(fe.currentProgram===$e&&fe.lightsStateVersion===Ne)return Rh(U,Ve),$e}else Ve.uniforms=oe.getUniforms(U),U.onBeforeCompile(Ve,M),$e=oe.acquireProgram(Ve,Oe),je.set(Oe,$e),fe.uniforms=Ve.uniforms;let qe=fe.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(qe.clippingPlanes=se.uniform),Rh(U,Ve),fe.needsLights=dm(U),fe.lightsStateVersion=Ne,fe.needsLights&&(qe.ambientLightColor.value=ie.state.ambient,qe.lightProbe.value=ie.state.probe,qe.directionalLights.value=ie.state.directional,qe.directionalLightShadows.value=ie.state.directionalShadow,qe.spotLights.value=ie.state.spot,qe.spotLightShadows.value=ie.state.spotShadow,qe.rectAreaLights.value=ie.state.rectArea,qe.ltc_1.value=ie.state.rectAreaLTC1,qe.ltc_2.value=ie.state.rectAreaLTC2,qe.pointLights.value=ie.state.point,qe.pointLightShadows.value=ie.state.pointShadow,qe.hemisphereLights.value=ie.state.hemi,qe.directionalShadowMap.value=ie.state.directionalShadowMap,qe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,qe.spotShadowMap.value=ie.state.spotShadowMap,qe.spotLightMatrix.value=ie.state.spotLightMatrix,qe.spotLightMap.value=ie.state.spotLightMap,qe.pointShadowMap.value=ie.state.pointShadowMap,qe.pointShadowMatrix.value=ie.state.pointShadowMatrix),fe.currentProgram=$e,fe.uniformsList=null,$e}function Ch(U){if(U.uniformsList===null){let ne=U.currentProgram.getUniforms();U.uniformsList=vr.seqWithValue(ne.seq,U.uniforms)}return U.uniformsList}function Rh(U,ne){let he=le.get(U);he.outputColorSpace=ne.outputColorSpace,he.batching=ne.batching,he.batchingColor=ne.batchingColor,he.instancing=ne.instancing,he.instancingColor=ne.instancingColor,he.instancingMorph=ne.instancingMorph,he.skinning=ne.skinning,he.morphTargets=ne.morphTargets,he.morphNormals=ne.morphNormals,he.morphColors=ne.morphColors,he.morphTargetsCount=ne.morphTargetsCount,he.numClippingPlanes=ne.numClippingPlanes,he.numIntersection=ne.numClipIntersection,he.vertexAlphas=ne.vertexAlphas,he.vertexTangents=ne.vertexTangents,he.toneMapping=ne.toneMapping}function hm(U,ne,he,fe,ie){ne.isScene!==!0&&(ne=ge),Z.resetTextureUnits();let Ie=ne.fog,Ne=fe.isMeshStandardMaterial?ne.environment:null,Ve=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:zt,Oe=(fe.isMeshStandardMaterial?A:C).get(fe.envMap||Ne),je=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,$e=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),qe=!!he.morphAttributes.position,lt=!!he.morphAttributes.normal,_t=!!he.morphAttributes.color,Ut=Ci;fe.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ut=M.toneMapping);let Nt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,St=Nt!==void 0?Nt.length:0,Ye=le.get(fe),It=v.state.lights;if(q===!0&&(G===!0||U!==N)){let tn=U===N&&fe.id===R;se.setState(fe,U,tn)}let dt=!1;fe.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==It.state.version||Ye.outputColorSpace!==Ve||ie.isBatchedMesh&&Ye.batching===!1||!ie.isBatchedMesh&&Ye.batching===!0||ie.isBatchedMesh&&Ye.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ye.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ye.instancing===!1||!ie.isInstancedMesh&&Ye.instancing===!0||ie.isSkinnedMesh&&Ye.skinning===!1||!ie.isSkinnedMesh&&Ye.skinning===!0||ie.isInstancedMesh&&Ye.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ye.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ye.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ye.instancingMorph===!1&&ie.morphTexture!==null||Ye.envMap!==Oe||fe.fog===!0&&Ye.fog!==Ie||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==se.numPlanes||Ye.numIntersection!==se.numIntersection)||Ye.vertexAlphas!==je||Ye.vertexTangents!==$e||Ye.morphTargets!==qe||Ye.morphNormals!==lt||Ye.morphColors!==_t||Ye.toneMapping!==Ut||Ye.morphTargetsCount!==St)&&(dt=!0):(dt=!0,Ye.__version=fe.version);let _n=Ye.currentProgram;dt===!0&&(_n=zo(fe,ne,ie));let Ns=!1,bn=!1,Ir=!1,Pt=_n.getUniforms(),fn=Ye.uniforms;if(ye.useProgram(_n.program)&&(Ns=!0,bn=!0,Ir=!0),fe.id!==R&&(R=fe.id,bn=!0),Ns||N!==U){ye.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Pt.setValue(W,"projectionMatrix",U.projectionMatrix),Pt.setValue(W,"viewMatrix",U.matrixWorldInverse);let dn=Pt.map.cameraPosition;dn!==void 0&&dn.setValue(W,be.setFromMatrixPosition(U.matrixWorld)),de.logarithmicDepthBuffer&&Pt.setValue(W,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Pt.setValue(W,"isOrthographic",U.isOrthographicCamera===!0),N!==U&&(N=U,bn=!0,Ir=!0)}if(ie.isSkinnedMesh){Pt.setOptional(W,ie,"bindMatrix"),Pt.setOptional(W,ie,"bindMatrixInverse");let tn=ie.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Pt.setValue(W,"boneTexture",tn.boneTexture,Z))}ie.isBatchedMesh&&(Pt.setOptional(W,ie,"batchingTexture"),Pt.setValue(W,"batchingTexture",ie._matricesTexture,Z),Pt.setOptional(W,ie,"batchingIdTexture"),Pt.setValue(W,"batchingIdTexture",ie._indirectTexture,Z),Pt.setOptional(W,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Pt.setValue(W,"batchingColorTexture",ie._colorsTexture,Z));let Rn=he.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Ce.update(ie,he,_n),(bn||Ye.receiveShadow!==ie.receiveShadow)&&(Ye.receiveShadow=ie.receiveShadow,Pt.setValue(W,"receiveShadow",ie.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(fn.envMap.value=Oe,fn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&ne.environment!==null&&(fn.envMapIntensity.value=ne.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Zy()),bn&&(Pt.setValue(W,"toneMappingExposure",M.toneMappingExposure),Ye.needsLights&&fm(fn,Ir),Ie&&fe.fog===!0&&B.refreshFogUniforms(fn,Ie),B.refreshMaterialUniforms(fn,fe,z,F,v.state.transmissionRenderTarget[U.id]),vr.upload(W,Ch(Ye),fn,Z)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(vr.upload(W,Ch(Ye),fn,Z),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Pt.setValue(W,"center",ie.center),Pt.setValue(W,"modelViewMatrix",ie.modelViewMatrix),Pt.setValue(W,"normalMatrix",ie.normalMatrix),Pt.setValue(W,"modelMatrix",ie.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let tn=fe.uniformsGroups;for(let dn=0,jc=tn.length;dn<jc;dn++){let ts=tn[dn];pe.update(ts,_n),pe.bind(ts,_n)}}return _n}function fm(U,ne){U.ambientLightColor.needsUpdate=ne,U.lightProbe.needsUpdate=ne,U.directionalLights.needsUpdate=ne,U.directionalLightShadows.needsUpdate=ne,U.pointLights.needsUpdate=ne,U.pointLightShadows.needsUpdate=ne,U.spotLights.needsUpdate=ne,U.spotLightShadows.needsUpdate=ne,U.rectAreaLights.needsUpdate=ne,U.hemisphereLights.needsUpdate=ne}function dm(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(U,ne,he){let fe=le.get(U);fe.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),le.get(U.texture).__webglTexture=ne,le.get(U.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:he,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,ne){let he=le.get(U);he.__webglFramebuffer=ne,he.__useDefaultFramebuffer=ne===void 0};let pm=W.createFramebuffer();this.setRenderTarget=function(U,ne=0,he=0){w=U,E=ne,b=he;let fe=!0,ie=null,Ie=!1,Ne=!1;if(U){let Oe=le.get(U);if(Oe.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(W.FRAMEBUFFER,null),fe=!1;else if(Oe.__webglFramebuffer===void 0)Z.setupRenderTarget(U);else if(Oe.__hasExternalTextures)Z.rebindTextures(U,le.get(U.texture).__webglTexture,le.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let qe=U.depthTexture;if(Oe.__boundDepthTexture!==qe){if(qe!==null&&le.has(qe)&&(U.width!==qe.image.width||U.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(U)}}let je=U.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ne=!0);let $e=le.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray($e[ne])?ie=$e[ne][he]:ie=$e[ne],Ie=!0):U.samples>0&&Z.useMultisampledRTT(U)===!1?ie=le.get(U).__webglMultisampledFramebuffer:Array.isArray($e)?ie=$e[he]:ie=$e,O.copy(U.viewport),k.copy(U.scissor),V=U.scissorTest}else O.copy(re).multiplyScalar(z).floor(),k.copy(ee).multiplyScalar(z).floor(),V=ue;if(he!==0&&(ie=pm),ye.bindFramebuffer(W.FRAMEBUFFER,ie)&&fe&&ye.drawBuffers(U,ie),ye.viewport(O),ye.scissor(k),ye.setScissorTest(V),Ie){let Oe=le.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Oe.__webglTexture,he)}else if(Ne){let Oe=ne;for(let je=0;je<U.textures.length;je++){let $e=le.get(U.textures[je]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+je,$e.__webglTexture,he,Oe)}}else if(U!==null&&he!==0){let Oe=le.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Oe.__webglTexture,he)}R=-1},this.readRenderTargetPixels=function(U,ne,he,fe,ie,Ie,Ne,Ve=0){if(!(U&&U.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe){ye.bindFramebuffer(W.FRAMEBUFFER,Oe);try{let je=U.textures[Ve],$e=je.format,qe=je.type;if(!de.textureFormatReadable($e)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(qe)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=U.width-fe&&he>=0&&he<=U.height-ie&&(U.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ve),W.readPixels(ne,he,fe,ie,Ue.convert($e),Ue.convert(qe),Ie))}finally{let je=w!==null?le.get(w).__webglFramebuffer:null;ye.bindFramebuffer(W.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(U,ne,he,fe,ie,Ie,Ne,Ve=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe)if(ne>=0&&ne<=U.width-fe&&he>=0&&he<=U.height-ie){ye.bindFramebuffer(W.FRAMEBUFFER,Oe);let je=U.textures[Ve],$e=je.format,qe=je.type;if(!de.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,lt),W.bufferData(W.PIXEL_PACK_BUFFER,Ie.byteLength,W.STREAM_READ),U.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ve),W.readPixels(ne,he,fe,ie,Ue.convert($e),Ue.convert(qe),0);let _t=w!==null?le.get(w).__webglFramebuffer:null;ye.bindFramebuffer(W.FRAMEBUFFER,_t);let Ut=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await td(W,Ut,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,lt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ie),W.deleteBuffer(lt),W.deleteSync(Ut),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,ne=null,he=0){let fe=Math.pow(2,-he),ie=Math.floor(U.image.width*fe),Ie=Math.floor(U.image.height*fe),Ne=ne!==null?ne.x:0,Ve=ne!==null?ne.y:0;Z.setTexture2D(U,0),W.copyTexSubImage2D(W.TEXTURE_2D,he,0,0,Ne,Ve,ie,Ie),ye.unbindTexture()};let mm=W.createFramebuffer(),gm=W.createFramebuffer();this.copyTextureToTexture=function(U,ne,he=null,fe=null,ie=0,Ie=null){Ie===null&&(ie!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=ie,ie=0):Ie=0);let Ne,Ve,Oe,je,$e,qe,lt,_t,Ut,Nt=U.isCompressedTexture?U.mipmaps[Ie]:U.image;if(he!==null)Ne=he.max.x-he.min.x,Ve=he.max.y-he.min.y,Oe=he.isBox3?he.max.z-he.min.z:1,je=he.min.x,$e=he.min.y,qe=he.isBox3?he.min.z:0;else{let Rn=Math.pow(2,-ie);Ne=Math.floor(Nt.width*Rn),Ve=Math.floor(Nt.height*Rn),U.isDataArrayTexture?Oe=Nt.depth:U.isData3DTexture?Oe=Math.floor(Nt.depth*Rn):Oe=1,je=0,$e=0,qe=0}fe!==null?(lt=fe.x,_t=fe.y,Ut=fe.z):(lt=0,_t=0,Ut=0);let St=Ue.convert(ne.format),Ye=Ue.convert(ne.type),It;ne.isData3DTexture?(Z.setTexture3D(ne,0),It=W.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(Z.setTexture2DArray(ne,0),It=W.TEXTURE_2D_ARRAY):(Z.setTexture2D(ne,0),It=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,ne.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,ne.unpackAlignment);let dt=W.getParameter(W.UNPACK_ROW_LENGTH),_n=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Ns=W.getParameter(W.UNPACK_SKIP_PIXELS),bn=W.getParameter(W.UNPACK_SKIP_ROWS),Ir=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Nt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Nt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,je),W.pixelStorei(W.UNPACK_SKIP_ROWS,$e),W.pixelStorei(W.UNPACK_SKIP_IMAGES,qe);let Pt=U.isDataArrayTexture||U.isData3DTexture,fn=ne.isDataArrayTexture||ne.isData3DTexture;if(U.isDepthTexture){let Rn=le.get(U),tn=le.get(ne),dn=le.get(Rn.__renderTarget),jc=le.get(tn.__renderTarget);ye.bindFramebuffer(W.READ_FRAMEBUFFER,dn.__webglFramebuffer),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,jc.__webglFramebuffer);for(let ts=0;ts<Oe;ts++)Pt&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,le.get(U).__webglTexture,ie,qe+ts),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,le.get(ne).__webglTexture,Ie,Ut+ts)),W.blitFramebuffer(je,$e,Ne,Ve,lt,_t,Ne,Ve,W.DEPTH_BUFFER_BIT,W.NEAREST);ye.bindFramebuffer(W.READ_FRAMEBUFFER,null),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ie!==0||U.isRenderTargetTexture||le.has(U)){let Rn=le.get(U),tn=le.get(ne);ye.bindFramebuffer(W.READ_FRAMEBUFFER,mm),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,gm);for(let dn=0;dn<Oe;dn++)Pt?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Rn.__webglTexture,ie,qe+dn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Rn.__webglTexture,ie),fn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,tn.__webglTexture,Ie,Ut+dn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,tn.__webglTexture,Ie),ie!==0?W.blitFramebuffer(je,$e,Ne,Ve,lt,_t,Ne,Ve,W.COLOR_BUFFER_BIT,W.NEAREST):fn?W.copyTexSubImage3D(It,Ie,lt,_t,Ut+dn,je,$e,Ne,Ve):W.copyTexSubImage2D(It,Ie,lt,_t,je,$e,Ne,Ve);ye.bindFramebuffer(W.READ_FRAMEBUFFER,null),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else fn?U.isDataTexture||U.isData3DTexture?W.texSubImage3D(It,Ie,lt,_t,Ut,Ne,Ve,Oe,St,Ye,Nt.data):ne.isCompressedArrayTexture?W.compressedTexSubImage3D(It,Ie,lt,_t,Ut,Ne,Ve,Oe,St,Nt.data):W.texSubImage3D(It,Ie,lt,_t,Ut,Ne,Ve,Oe,St,Ye,Nt):U.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ie,lt,_t,Ne,Ve,St,Ye,Nt.data):U.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ie,lt,_t,Nt.width,Nt.height,St,Nt.data):W.texSubImage2D(W.TEXTURE_2D,Ie,lt,_t,Ne,Ve,St,Ye,Nt);W.pixelStorei(W.UNPACK_ROW_LENGTH,dt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_n),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ns),W.pixelStorei(W.UNPACK_SKIP_ROWS,bn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ir),Ie===0&&ne.generateMipmaps&&W.generateMipmap(It),ye.unbindTexture()},this.initRenderTarget=function(U){le.get(U).__webglFramebuffer===void 0&&Z.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Z.setTextureCube(U,0):U.isData3DTexture?Z.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Z.setTexture2DArray(U,0):Z.setTexture2D(U,0),ye.unbindTexture()},this.resetState=function(){E=0,b=0,w=null,ye.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Ld=`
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
`;function Dd(s,e,t){let n=t?1024:2048,i=new Wt(n,n/4,{depthBuffer:!1,generateMipmaps:!0,minFilter:an});e.u.movingMap.value=i.texture;let r=new mn;r.background=new Re(0);let o=new Ti(-8,8,2,-2,0,3);o.position.set(.84,3,.16),o.rotation.x=-Math.PI/2;let a=new Je({side:Mt,depthWrite:!1,depthTest:!1,blending:Ia,blendEquation:Pa,blendSrc:mo,blendDst:mo,vertexShader:`void main(){
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`void main(){
      gl_FragColor=vec4(1.-gl_FragCoord.z,gl_FragCoord.z,1.,1.);
    }`}),c=[];for(let[u,d]of e.groups)if(/^(fridge|freezer|drawer:.+|lift|pillow:.+|kettlebell:.+|loose:(broom|extinguisher|plush)|ball|chair|bathDoor|closet[LR]|shower)$/.test(u))for(let f of d.children){if(!f.isMesh||f.userData.flag!=="opaque")continue;let m=new Xe(f.geometry,a);m.matrixAutoUpdate=!1,r.add(m),c.push({group:d,source:f,proxy:m,version:-1})}let l=-1,h=new De;return u=>{if(t&&u-l<1/35)return;let d=!1;for(let m of c){let{group:x,source:g,proxy:p}=m;x.updateMatrix(),g.updateMatrix(),h.multiplyMatrices(x.matrix,g.matrix);let _=g.geometry.attributes.position.version;m.version===_&&h.elements.every((v,y)=>Math.abs(v-p.matrix.elements[y])<5e-4)||(m.version=_,p.matrix.copy(h),p.matrixWorldNeedsUpdate=!0,d=!0)}if(!d)return;let f=s.getRenderTarget();s.setRenderTarget(i),s.render(r,o),s.setRenderTarget(f),l=u}}var Ud=`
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
`;function Nd(s,e,t){let n=new et,i=new Float32Array((t?1300:2800)*3),r=7;function o(){return r=r*16807%2147483647,r/2147483647}for(let l=0;l<i.length;l+=3)i[l]=(l%2?-6.21:4.03)+3.78*o(),i[l+1]=2.55*o(),i[l+2]=2.82*o()-1.21;n.setAttribute("position",new ke(i,3));let a=new Je({transparent:!0,depthWrite:!1,blending:Ei,uniforms:{time:e.time,day:e.day,dusk:e.dusk,solar:e.solar,blinds:e.blinds,projector:e.projector,air:e.air},vertexShader:`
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
      }`}),c=new rn(n,a);return s.add(c),l=>{c.visible=(l<-1.9||l>3.1)&&e.day.value+e.dusk.value+e.projector.value>.05}}var Ky=`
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
}`,$y=`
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
${Ld}
${Ud}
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
    // Ambient reflections follow the light actually in the room: the lamps'
    // bounce plus whatever daylight gets past the blinds, not the clock.
    vec3 specLight=(vec3(.25,.30,.37)*min(.84,bounce*1.7)+indirect*2.4)*(.22+sat(.5+.5*q.y));
    float ray=(window.x-P.x)/(abs(q.x)<.001?.001:q.x);
    vec3 ref=P+q*ray;
    float win=1.-smoothstep(.3,.31+r*1.35,abs(abs(ref.z-.075)-.725));
    win*=1.-smoothstep(.64,.65+r*1.55,abs(ref.y-1.69));
    if(ray>0.)specLight+=cool*win*(day*1.5+.085)*through*exp(-.20*ray);
    // Metals tint what they reflect by their own colour, so dark metal stays dark.
    light+=specLight*mix(vec3(.032+fres*.26),c*.85,m)*(1.-r*.81)*ao;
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
}`;function Fd(s){let e=r=>({value:r}),t={floodMap:null,floodGrid:new Ze,submerged:0,roomImage:null,capture:0,bounds:new Ze,origin:new P,ceilingMap:s.get("overhead"),lampMap:s.get("task"),coreMap:s.get("interior"),tintMap:s.get("bleed"),skyMap:s.get("sky"),solar:new ze(1,.5),tvLight:new Re(0),movingMap:null,film:null,projector:0,breeze:new P,time:0,day:1,dusk:0,air:1,fire:0,fridge:0,monitors:1,hue:new ze(1,1),candles:[new Ze,new Ze],switches:new Ze(1,1,1,0),lamps:new Ze(1,1,1,1),extra:new P(1,1,1),blinds:new Ze(.46,1,.18,.21),cloud:new ze(.92,1),sunlight:s.get("sun.jpg"),shadows:s.get("shade.jpg")},n=Object.fromEntries(Object.entries(t).map(([r,o])=>[r,e(o)]));function i(r,o,a){let c=a==="glass",l={"burgundy.webp":.0013,"corduroy.webp":.0021,"oak.webp":.0015,"walnut.webp":.0013,"duvet.webp":.0023,"olive.webp":.0018,"rattan.webp":.0015,"brick.webp":.002,"tile.webp":8e-4,"art-kilim_rug.webp":.0013}[o]||0,h=o?{TEXTURED:1}:{};o==="sticker_linen.webp"&&(h.SHADE=1),(["duvet.webp","corduroy.webp","burgundy.webp","olive.webp","heather.webp"].includes(o)||o.endsWith("_flannel.webp"))&&(h.TEXTILE=1);let u=new Je({vertexShader:Ky,fragmentShader:$y,side:Mt,transparent:c,depthWrite:!c,defines:h,uniforms:{...n,relief:e(l),surface:e(s.get(o)),alpha:e(c?.21:1),outside:e(+(r==="outside")),glow:e(0)}});return c&&(u.forceSinglePass=!0),u}return{u:n,paint:i}}var Bd=s=>"./assets/"+s+"?v=16";async function zd(s){let e=await fetch(Bd(s));if(!e.ok)throw new Error(s+" "+e.status);return e}async function Od(s){let e=await zd(s);return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}async function kd(s,e){let t=new Map,n=new Map,i=new Map,r=new ps,o=Od("flat.bin"),a=Od("bounce.bin"),[c,l]=await Promise.all(["flat.json","survey.json"].map(async v=>(await zd(v)).json())),h=new Set(["sun.jpg","shade.jpg",...c.batches.map(v=>v[2]).filter(Boolean)]),u=Promise.all([...h].map(async v=>{let y=await r.loadAsync(Bd(v));v.endsWith(".jpg")?y.flipY=!1:(y.colorSpace=xt,y.wrapS=y.wrapT=$n,y.anisotropy=4),t.set(v,y),e(.12+.52*t.size/h.size)})),[d,f]=await Promise.all([o,a,u]),m=4260*32*4;if(f.byteLength!==5*m)throw new Error("Bad light volume");for(let[v,y]of["overhead","task","interior","sky","bleed"].entries()){let S=new ir(new Uint8Array(f,v*m,m),142,30,32);S.format=cn,S.minFilter=S.magFilter=Et,S.needsUpdate=!0,t.set(y,S)}e(.7);let{u:x,paint:g}=Fd(t),p=0;function _(v,y,S=1){let M=new v(y*S),T=new Uint8Array(M.buffer),E=S*v.BYTES_PER_ELEMENT,b=new Uint8Array(d,p,T.length);p+=T.length;let w=0;for(let R=0;R<E;R++)for(let N=R;N<T.length;N+=E)T[N]=b[w++];for(let R=S;R<M.length;R++)M[R]+=M[R-S];return M}for(let[v,y,S,M,T,E,b,w]of c.batches){let R=new et,N=_(Uint16Array,T,3),O=new Float32Array(3*T);for(let F=0;F<O.length;F++)O[F]=b[F%3]+w[F%3]*N[F]/65535;R.setAttribute("position",new ke(O,3)),R.setAttribute("normal",new ke(_(Int8Array,T,3),3,!0));let k=_(Uint16Array,T,2);R.setAttribute("uv",new Yr(k,2)),R.setAttribute("island",new ke(_(Uint16Array,T,2),2,!0));let V=new Hi(_(Uint8Array,T,12),12);["paint","finish","transport","visibility"].forEach((F,z)=>{R.setAttribute(F,new Wi(V,3,z*3,!0))}),R.setIndex(new ke(_(T<65536?Uint16Array:Uint32Array,E),1)),R.computeBoundingSphere();let I=new Xe(R,g(v,S,M));I.name=y,I.userData={file:S,flag:M,zone:v};let H=y?n:i,L=y||v;if(!H.has(L)){let F=new Lt;F.name=L,H.set(L,F),s.add(F)}H.get(L).add(I)}if(p!==d.byteLength)throw new Error("Mismatched geometry index");for(let[v,y]of n){c.pivots[v]?y.position.fromArray(c.pivots[v]):new We().setFromObject(y).getCenter(y.position);for(let S of y.children)S.position.copy(y.position).negate();y.userData.origin=y.position.clone()}return s.updateMatrixWorld(),{groups:n,rooms:i,u:x,survey:l}}function Vd(s,e,t,n,i){let r=()=>new or(i?96:192,{generateMipmaps:!0,minFilter:an,magFilter:Et}),o=r(),a=r(),c=new rr(.055,44,a);c.coordinateSystem=s.coordinateSystem,c.updateCoordinateSystem();for(let g of c.children)g.userData.reflection=!0;let l=[[-6.16,-3.5,-1.34,1.6,-4.8,1.38,.2],[-3.5,-.8,-1.33,1.52,-2.11,1.38,.06],[-.72,1.41,-1.2,.25,.14,1.36,-.26],[-.82,1.48,.28,1.26,.68,1.41,.87],[1.48,4,-1.35,1.26,2.55,1.48,.27],[4,7.8,-.93,1.63,6.25,1.46,.05]],h=0,u="",d="",f=null,m=!1,x=-1;return(g,p)=>{let{x:_,z:v}=t.position,y=_<-3.5?0:_<-.79?1:_<1.48?v<.28?2:3:_<4?4:5,S=l[y],M=[y,Math.round(8*n.day.value),Math.round(8*n.dusk.value),...Object.values(p.lights),...Object.values(p.lamps),p.monitors,p.hues.L,p.hues.R,...p.candles.list.map(E=>E.on),p.screens.getMode(),p.projector,...p.drawers,p.lift,p.fridge,p.freezer,p.shower,p.bathDoor,p.closetL,p.closetR,...Object.values(p.blinds)].join("/");if(d!==M&&(h=0,d=M,x=g,(!p.anyLight()||f!==S)&&(n.capture.value=0)),!h){if(u===M){n.capture.value=1;return}if(g-x<(m?.29:.09))return;f=S,c.position.set(...f.slice(4)),c.updateMatrixWorld(!0)}let T=n.capture.value;n.capture.value=0,a.texture.generateMipmaps=h===5,s.setRenderTarget(a,h),s.render(e,c.children[h]),s.setRenderTarget(null),n.capture.value=T,++h===6&&([o,a]=[a,o],n.roomImage.value=o.texture,n.capture.value=1,n.origin.value.copy(c.position),n.bounds.value.set(...f.slice(0,4)),h=0,m=!0,u=d)}}var Jy=[["x",-.8,-1.41,.29],["x",1.51,-1.32,.29],["z",.28,-.73,-.6],["z",.28,.04,1.46],["x",4,-1.42,.42],["x",4,1.22,1.7],["x",4.6,-1,.42],["z",.4,4.06,4.53]],Qy=[[-6.16,-.96,-.32,1.12],[-6.16,.53,1.23,.85],[7.81,-1.04,-.34,.85],[7.81,.44,1.14,.85]].map(([s,e,t,n])=>new We(new P(s-.12,n-.05,e-.05),new P(s+.12,2.53,t+.05)));function e1(s,e,t){let{min:n,max:i}=s;for(let[r,o,a,c]of Jy){let l=o-e[r];if(Math.abs(l)<t||(l>0?n[r]<=o:i[r]>=o))continue;let h=l/(n[r]-e[r]),u=l/(i[r]-e[r]),d=r==="x"?"z":"x",f=e[d],m=n[d]-f,x=i[d]-f;if(f+Math.min(m*h,m*u)<=a||f+Math.max(x*h,x*u)>=c)continue;let g=n.y-e.y,p=i.y-e.y;if(e.y+Math.min(g*h,g*u)>.01&&e.y+Math.max(p*h,p*u)<2.805)return!0}return!1}function t1(s){let{index:e,attributes:{position:t}}=s,n=e.count>9e4?3750:e.count,i=[],r=e.array,o=t.array;for(let a=0;a<e.count;a+=n){let c=Math.min(n,e.count-a),l=new We,{min:h,max:u}=l;for(let d=a;d<a+c;d++){let f=r[d]*3,m=o[f],x=o[f+1],g=o[f+2];h.x=Math.min(m,h.x),h.y=Math.min(x,h.y),h.z=Math.min(g,h.z),u.x=Math.max(m,u.x),u.y=Math.max(x,u.y),u.z=Math.max(g,u.z)}i.push({start:a,count:c,box:l.expandByScalar(.05)})}return i}function Gd(s,e,t){let n=new Qn,i=new De,r=[];for(let[d,f]of t.rooms)if(d!=="shell")for(let m of f.children){let x=m.geometry;if(!x?.index||x.groups.length||m.material.transparent||Array.isArray(m.material)||x.attributes.position.isInterleavedBufferAttribute||x.attributes.position.itemSize!==3)continue;let g=t1(x),p=()=>({ranges:g.map(()=>({start:0,count:0,materialIndex:0})),groups:[]});r.push({mesh:m,zone:d,parts:g,main:p(),nested:p(),all:x.groups,material:[m.material]})}let o=[];for(let[d,f]of t.groups)d.startsWith("mirror:")&&o.push({mesh:f,box:new We().setFromObject(f).expandByScalar(.04)});let a=[],c=[];function l(){for(let d of a)d.visible=!0;for(let d of c)d.mesh.material=d.material[0],d.mesh.geometry.groups=d.all;a.length=c.length=0}let h=s.onBeforeRender,u=s.onAfterRender;s.onBeforeRender=function(d,f,m,x){l(),h.call(this,d,f,m,x);let g=m===e,p=m.userData.reflection===!0;if(!g&&!p||f.overrideMaterial)return;let _=m.position,v=m.projectionMatrix;n.setFromProjectionMatrix(i.multiplyMatrices(v,m.matrixWorldInverse),d.coordinateSystem);let y=g?.035+e.near*Math.hypot(1,1/v.elements[0],1/v.elements[5]):0,S=g?T=>n.intersectsBox(T)&&!e1(T,_,y):T=>n.intersectsBox(T),M=!g||_.x<-6.15+y||_.x>7.8-y||_.y<y||_.y>2.81-y||_.z<-1.35||_.z>1.63||Qy.some(S);if(g)for(let T of o)T.mesh.visible&&!S(T.box)&&(T.mesh.visible=!1,a.push(T.mesh));for(let T of r){let{mesh:E,zone:b,parts:w}=T;if(!E.visible)continue;let{ranges:R,groups:N}=g?T.main:T.nested;if(N.length=0,b!=="outside"||M){let O=null;for(let k of w)S(k.box)&&((!O||k.start-O.start-O.count>3750)&&(O=R[N.length],O.start=k.start,O.count=0,N.push(O)),O.count=k.start+k.count-O.start)}N.length?(N.length>1||N[0].count!==E.geometry.index.count)&&(E.geometry.groups=N,E.material=T.material,c.push(T)):(E.visible=!1,a.push(E))}},s.onAfterRender=function(d,f,m){l(),u.call(this,d,f,m)}}var Hd=.0025000000000000005,Ss=1/60,{max:ln,min:un,abs:xu,round:Pi,floor:vu,sqrt:n1}=Math;function i1(s,e){if(s<-6.155||s>7.804)return 3;if(s<-.85){let t=un(1,ln(0,(s+2.22)/.84)),n=s<-4.69?-1.343:s<-3.5?-.92:-1.333;return e<n||e>1.604-.342*t*t*(3-2*t)?3:s<-5.81&&e>-.28&&e<.6?.685:s>=-3.5&&e<-.68?s<-2.86?1.84:s>=-2.55&&s<-1.8?.965:.94:s>-1.47&&e<.34?.94:0}return s<1.54?e>1.262?3:e>.31?0:e>.24?s>-.58&&s<.01?.0165:3:e<-1.2||s<-.71||s>1.41?3:s>=.677?.4805:s>-.074&&s<.61&&e<-.68?.843:s>-.51&&s<-.09&&e<-.46?e<-.94?.84:.44:.004:s<3.96?e>1.262||e<-1.349?3:s<1.93&&e>-.71&&e<.32?.99:0:s<4.04?e>.44&&e<1.2?.008:3:e>1.628||e<(s<4.65?.44:s<7.56?-.918:-1.12)?3:s<4.61&&e>1.24?.54:s>4.66&&s<5.1&&e>1.36?.465:s>5.17&&s<5.67&&e>1.18?.58:0}function Wd(){let s=()=>new Float32Array(19596),e=s(),t=s(),n=s(),i=s(),r=s(),o=s(),a=s(),c=[],l=[],h=[],u=[],d=Pi((.25- -1.45)/.05);for(let O=0,k=0;O<69;O++)for(let V=0;V<284;V++,k++)if(e[k]=i1(-6.25+V*.05,-1.45+O*.05),e[k]!==3&&(c.push(k),e[k-1]<3&&l.push(k-1),e[k-284]<3)){let I=-6.25+V*.05;(O===d+1&&I>-.58&&I<.01?u:h).push(k-284)}let f=Uint16Array.from(c),m=Uint16Array.from(l),x=Uint16Array.from(h),g=Uint16Array.from(u),p=s(),_=0,v=!1,y=!1;function S(){_=0,v=y=!1,t.set(e);for(let O of[n,i,o,a,r,p])O.fill(0)}S();function M(O,k,V){if(!(V>0))return;let I=Pi((O- -6.25)/.05),H=Pi((k- -1.45)/.05);if(I<0||H<0||I>=284||H>=69)return;let L=H*284+I;if(e[L]===3)return;let F=0;for(let z=0;z<2;z++)for(let j=-4;j<=4;j++)for(let K=-4;K<=4;K++){let re=17-K*K-j*j,ee=L+j*284+K;re<=0||!(e[ee]<=e[L]+.002)||(z?p[ee]+=V*re/(Hd*F):F+=re)}v=y=!0}function T(O,k,V){let I=Pi((O- -6.25)/.05),H=Pi((k- -1.45)/.05);if(!v||!(V>0)||I<0||H<0||I>=284||H>=69)return 0;let L=e[H*284+I],F=0;for(let z=0;z<2;z++)for(let j=-3;j<=3;j++)for(let K=-3;K<=3;K++){let re=(H+j)*284+I+K;if(K*K+j*j>9||!(e[re]<3))continue;let ee=t[re]-ln(L,e[re]);ee<=0||(z?t[re]-=ee*un(1,V/F):F+=ee*Hd)}return un(F,V)}function E(O,k,V){for(let I=0;I<O.length;I++){let H=O[I],L=H+k,F=t[H],z=t[L],j=ln(e[H],e[L]),K=ln(F,z)-j;if(K<=0){V[H]=0;continue}let re=F-z,ee=V[H]*.993+9.81*Ss/.05*un(.25,K)*re;ee=un(ln(0,F-j)*.74,ln(-ln(0,z-j)*.74,ee)),V[H]=ee;let ue=Ss/.05*ee;r[H]-=ue,r[L]+=ue}}function b(O){let k=un(1,xu(O)/1.52);for(let V=0;V<g.length;V++){let I=g[V],H=I+284,L=t[I]-t[H],F=ln(t[I],t[H])-e[I],z=un(F,.022+.018*F+.12*ln(0,F-1.6)),j=Math.sign(L)*un(xu(L)*.74,.74*z*n1(19.62*xu(L))),K=a[I]*.993+9.81*Ss/.05*un(.25,F)*L,re=j+(K-j)*k,ee=un(.74*(t[I]-e[I]),ln(-.74*(t[H]-e[H]),re));a[I]=ee,r[I]-=ee*Ss/.05,r[H]+=ee*Ss/.05}}function w(O,k=0){if(!v)return;_+=3*un(O,.25);let V=vu(_/Ss);if(V){_-=V*Ss;for(let I=0;I<V;I++){E(m,1,o),E(x,284,a),b(k);for(let H=0;H<f.length;H++){let L=f[H],F=y?p[L]/V:0;t[L]=un(2.65,ln(e[L],t[L]+r[L]+F)),r[L]=0}}y&&(p.fill(0),y=!1);for(let I=0;I<f.length;I++){let H=f[I],L=t[H]-e[H],F=L>0?.5/ln(.005,L):0;n[H]=(o[H]+o[H-1])*F,i[H]=(a[H]+a[H-284])*F}}}function R(O,k,V){let I=(O- -6.25)/.05,H=(k- -1.45)/.05,L=vu(I),F=vu(H),z=0,j=0,K=0,re=0,ee=0;if(v&&L>=0&&F>=0&&L<283&&F<68)for(let ue=0;ue<2;ue++)for(let $=0;$<2;$++){let q=(F+ue)*284+L+$;if(t[q]<=e[q])continue;let G=($?I-L:1-I+L)*(ue?H-F:1-H+F);z+=G,j+=t[q]*G,ee+=(t[q]-e[q])*G,K+=n[q]*G,re+=i[q]*G}return V.level=z?j/z:0,V.depth=z?ee/z:0,V.vx=z?K/z:0,V.vz=z?re/z:0,V}function N(O,k,V){if(!v)return;let I=(O- -6.25)/.05,H=(k- -1.45)/.05;for(let L=ln(0,Pi(H)-3);L<=un(67,Pi(H)+3);L++)for(let F=ln(0,Pi(I)-3);F<=un(282,Pi(I)+3);F++){let z=L*284+F,j=un(.25,t[z]-e[z]);if(j<=0)continue;let K=F-I,re=L-H,ee=j*V*ln(0,1-(K*K+re*re)/9);e[z+1]<3&&(o[z]+=ee*(K+.5)),e[z+284]<3&&(a[z]+=ee*(re+.5))}}return{nx:284,nz:69,step:.05,x0:-6.25,z0:-1.45,bed:e,level:t,vx:n,vz:i,add:M,remove:T,update:w,reset:S,sample:R,disturb:N,get wet(){return v}}}var Li=class s extends Xe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new bt;let n=this,i=t.color!==void 0?new Re(t.color):new Re(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||s.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new pn,u=new P,d=new P,f=new P,m=new De,x=new P(0,0,-1),g=new Ze,p=new P,_=new P,v=new Ze,y=new De,S=this.camera,M=new Wt(r,o,{samples:l,type:Yn}),T=new Je({name:c.name!==void 0?c.name:"unspecified",uniforms:gr.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(E,b,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),_.subVectors(d,x),_.reflect(u).negate(),_.add(d),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(u),S.lookAt(_),S.far=w.far,S.updateMatrixWorld(),S.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(S.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=S.projectionMatrix;v.x=(Math.sign(g.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(g.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14],g.multiplyScalar(2/g.dot(v)),N.elements[2]=g.x,N.elements[6]=g.y,N.elements[10]=g.z+1-a,N.elements[14]=g.w,n.visible=!1;let O=E.getRenderTarget(),k=E.xr.enabled,V=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(M),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(b,S),E.xr.enabled=k,E.shadowMap.autoUpdate=V,E.setRenderTarget(O);let I=w.viewport;I!==void 0&&E.state.viewport(I),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};Li.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var s1=`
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
`,r1=`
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
`;function Xd(s,e,t,n,i,r){let{nx:o,nz:a,step:c,x0:l,z0:h,bed:u,level:d,vx:f,vz:m}=t,x=new kt(c*(o-1),c*(a-1),o-1,a-1);x.rotateX(-Math.PI/2).translate(l+c*(o-1)/2,0,h+c*(a-1)/2),x.setAttribute("depth",new ke(new Float32Array(o*a),1)),x.setAttribute("current",new ke(new Float32Array(o*a*2),2));let{position:g,normal:p,depth:_,current:v}=x.attributes,y=Math.round((.25-h)/c)*o;for(let F=0;F<o;F++){let z=g.getX(F);z<-.62||z>.04||(g.setZ(y+F,.261),g.setZ(y+o+F,.281))}for(let F of[g,p,_,v])F.setUsage(wt);x.computeBoundingSphere(),x.boundingSphere.radius+=2.75;let S=new Xi(new Float32Array(o*a),o,a,pr,yn);n.floodMap.value=S,n.floodGrid.value.set(l,h,1/c,0);let M=new Li(new kt(1,1),{textureWidth:r?336:688,textureHeight:r?452:432,multisample:0,clipBias:2e-4});M.rotation.x=-Math.PI/2,M.camera.userData.reflection=!0;let T={clock:n.time,light:{value:1},hasScene:{value:0},backgroundImage:{value:null},planar:{value:0},projection:{value:new De},reflectionMap:{value:M.getRenderTarget().texture}},E=new Je({uniforms:T,vertexShader:s1,fragmentShader:r1,side:Mt,transparent:!0,depthWrite:!1});E.forceSinglePass=!0;let b=new Xe(x,E);b.renderOrder=-3,b.visible=!1,s.add(b);let w=-100,R=0,N=!1,O=0,k=[-1,1,-o,o],V=new De,I={};b.onBeforeRender=(F,z,j)=>{if(T.planar.value=T.hasScene.value=0,!(j!==e||F.getRenderTarget())){if(R>.003&&Math.abs(R-j.position.y)>.035){let K=R>j.position.y?Math.PI/2:-Math.PI/2,re=n.time.value;(M.rotation.x!==K||re-w>(r?.091:.041)||Math.abs(R-M.position.y)>.055)&&(w=re,b.visible=!1,M.rotation.x=K,M.position.y=R,M.updateMatrixWorld(),M.onBeforeRender(F,z,j),b.visible=!0,V.copy(M.matrixWorld).invert(),T.projection.value.multiplyMatrices(M.material.uniforms.textureMatrix.value,V)),T.planar.value=1}i(F,j,T)}};let H=o1(s);function L(F,z,j){if(T.light.value=j,b.visible=t.wet,n.floodGrid.value.w=+t.wet,!t.wet)return w=-100,n.submerged.value=0,R=0,N=!1,O=0,H.reset(),0;let K=e.position;t.sample(K.x,K.z,I),R=I.level,(N?K.y>R+.012:K.y<R-.012)&&(N=!N),O=tt.damp(O,+N,14,F),Math.abs(O-+N)<.002&&(O=+N),n.submerged.value=O,H.update(F,z,K,R,O,j);let re=S.image.data;for(let ee=0;ee<d.length;ee++){let ue=d[ee],$=ue-u[ee];if($<1e-5&&(ue=0,u[ee]>.005))for(let q=0;q<4;q++){let G=ee+k[q];if(d[G]>u[G]+1e-5){ue=d[G],$=ue-u[G];break}}re[ee]=ue,g.array[ee*3+1]=ue+.0019,_.array[ee]=$,v.array[2*ee]=f[ee],v.array[2*ee+1]=m[ee]}for(let ee=0;ee<re.length;ee++){let ue=re[ee];p.array[3*ee]=((re[ee-1]||ue)-(re[ee+1]||ue))/(2*c),p.array[3*ee+2]=((re[ee-o]||ue)-(re[ee+o]||ue))/(2*c)}return S.needsUpdate=g.needsUpdate=p.needsUpdate=_.needsUpdate=v.needsUpdate=!0,O}return L}function o1(s){let t=new Float32Array(1680),n=new et,i=new ke(t,3);n.setAttribute("position",i);let r=new Je({transparent:!0,depthWrite:!1,uniforms:{strength:{value:0}},vertexShader:`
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
      }`}),o=new rn(n,r);return o.frustumCulled=!1,o.visible=!1,s.add(o),{reset(){o.visible=!1},update(a,c,l,h,u,d){if(o.visible=u>0,!!o.visible){r.uniforms.strength.value=u*Math.sqrt(d);for(let f=0;f<560;f++){let m=f*2.39996,x=3.1*Math.sqrt(f*.7864%1),g=l.x+x*Math.sin(m)+.026*Math.sin(f+2*c),p=l.z+x*Math.cos(m),_=h-((f*.763-c*(.18+.09*Math.sin(m)))%3+3)%3;i.setXYZ(f,g,_,p)}i.needsUpdate=!0}}}}function Yd(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new et,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=qd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=qd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function qd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ke(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function yu(s,e){if(e===jl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===mr||e===Mo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===mr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var{sin:Un,cos:Ts,atan2:jd,hypot:Zd,exp:a1,max:bu,PI:Ao}=Math,{damp:Kd,clamp:$d}=tt,_u=P;function c1(){let i=[];function r(f,m,x,g,p,_,v,y=0,S=0,M=0,T=null,E=12){let b=new bi(1,E,E/2),w=b.attributes.position,R=new Re(f),N=new ke(new Float32Array(w.count*3),3);for(let O=0;O<w.count;O++){let k=w.getX(O),V=w.getY(O),I=w.getZ(O),H=.86+.14*V;N.setXYZ(O,R.r*H,R.g*H,R.b*H),T&&w.setXYZ(O,...T(k,V,I))}T&&b.computeVertexNormals(),b.setAttribute("color",N),b.scale(p,_,v).rotateX(y).rotateY(S).rotateZ(M).translate(m,x,g),i.push(b)}function o(){let f=Yd(i);return i.length=0,f.scale(.001,.001,.001)}r(16766242,0,2,-8,49,41,69,0,0,0,(f,m,x)=>{let g=bu(0,-x)**5;return[f*(1-.31*g),m*(1-.24*g)+g*.86,x-.09*g]},28);for(let f of[-1,1]){r(16756490,40*f,8,-15,11,19,35,.22,-.16*f),r(16768829,42*f,10,-14,11,18,34,.22,-.16*f,0,null,20);for(let m=0;m<3;m++)r(16767518,48*f,4+5*m,-19-m*4,5,5,19,.12+.1*m,-.11*f)}let a=o();r(16766242,0,26,1,40,39,39,0,0,0,(f,m,x)=>[f*(1-.07*m),m,x],28);for(let f of[-1,1])r(16753451,27*f,18,27,8,4,2,0,f*.76),r(2233895,21*f,32,33,5,6.4,3,0,f*.61,0,null,16),r(16775659,21*f-1,34,36,1.5,1.6,1.3);r(16736531,0,20,43,23,6.8,16,0,0,0,(f,m,x)=>[f,m+.42*f*f+.21*x*x,x],20);for(let f of[-1,1])r(11419153,f*6,26,46,1.4,.8,1.9);r(9384477,0,16.7,43,21,1.9,15);let c=o();r(16741396,0,13,43,20,4.3,14,-.04,0,0,null,18);let l=o();r(1848926,1,59,-1,31,6,32,.08,0,.17),r(16776435,0,65,-2,32,10,32,.08,0,.17),r(1451843,0,58,28,24,2.1,12,.09,0,.17),r(16756490,0,63,29,4.5,4.5,2);let h=o();for(let f of[-1,1])r(2233895,22*f,32,35,19,14,4,0,.53*f),r(2504009,23*f,32,38,15,11,3,0,.53*f),r(7577005,21*f,36,41,9,1.5,1,0,.52*f,.28),r(2233895,39*f,34,9,2.3,2.4,23,.12,-.04*f);r(2233895,0,34,42,10,2.1,2.3);let u=o();for(let f=0;f<6;f++)r(16776693,28+8*Ts(f*Ao/3),51+8*Un(f*Ao/3),16,6,6,4,0,.77);r(16736531,30,53,20,5,5,4);let d=o();return{body:a,head:c,bill:l,hat:h,shades:u,flower:d}}var _r=[1,.71,.64,.93,.8,1,.77],l1=[[-1.78,.14,.055,-.87],[.35,-.32,.055,-.43],[-2.21,.36,.105,.48],[-.29,.77,.125,-1.7],[-3.71,.19,.15,1.1],[2.15,.65,.17,-1.4],[5.1,.43,.19,-1.2]];function Jd(s,e,t,n=[]){let i=[],r=new Dt({vertexColors:!0,roughness:.29}),o=Object.values(c1()).map(I=>{let H=new gn(I,r,_r.length);return H.count=0,H.frustumCulled=!1,H.visible=!1,H.instanceMatrix.setUsage(wt),s.add(H),H}),[a,c,l,h,u,d]=o,f=[h,null,d,u,null,h,u],m=new ft,x=new ft,g=new ft;m.add(x),x.add(g),x.position.set(0,.032,.023);let p={},_={},v=new _u,y=new rt,S=new Set,M=s.getObjectByName("bathDoor"),T=0;function E(I,H,L,F){if(e.sample(I,L,_),_.depth<.025||Math.abs(_.level-H)>.14)return!1;for(let z of n)if(z.max.y>H-.02&&z.min.y<H+.11&&I>z.min.x-F&&I<z.max.x+F&&L>z.min.z-F&&L<z.max.z+F)return!1;return!0}function b(I){for(let H of l1){if(S.has(H))continue;let[L,F,z,j]=H;if(e.sample(L,F,p),!(p.depth<z||!E(L,p.level,F,.075))){S.add(H),i.push({p:new _u(L,p.level-.073,F),v:new _u(0,.9,0),yaw:j,heading:j,turn:I+1.1,splash:I,quack:0}),T=I+1.4,e.disturb(L,F,.13);break}}}function w(I,H,L,F){let{p:z,v:j}=I,K=.083*_r[H];e.sample(z.x,z.z,p),L>=I.turn&&(I.heading+=1.72*Un(L*2.3+H*7),I.turn=L+1.9+.8*Ts(H+L)),I.answer&&L>=I.answer&&(I.answer=0,O(I,.84));let re=.081+.033*Un(L*6+H)+.17*I.quack,ee=Un(I.heading)*re+$d(p.vx,-.48,.48),ue=Ts(I.heading)*re+$d(p.vz,-.48,.48);for(let G of i){if(I===G)continue;let xe=z.x-G.p.x,be=z.z-G.p.z,Te=bu(.001,Zd(xe,be));Te<.23&&(ee+=xe/Te*(.23-Te)*1.9,ue+=be/Te*(.23-Te)*1.9)}j.x=Kd(j.x,ee,3,F),j.z=Kd(j.z,ue,3,F);let $=p.level,q=($-z.y)*135-13*j.y;if(j.y+=q*F,z.y+=j.y*F,E(z.x+j.x*F,$,z.z,K)?z.x+=j.x*F:(j.x*=-.65,I.heading=-I.heading),E(z.x,$,z.z+j.z*F,K)?z.z+=j.z*F:(j.z*=-.65,I.heading=Ao-I.heading),M&&$<2.1){let G=Ts(M.rotation.y),xe=Un(M.rotation.y),be=z.x-M.position.x,Te=z.z-M.position.z,ge=G*be-xe*Te,_e=xe*be+G*Te-.019,Fe=K+.029-Math.abs(_e);if(ge>-K&&ge<.572+K&&Fe>0){let W=_e<0?-1:1;z.x+=xe*Fe*W,z.z+=G*Fe*W,I.heading=M.rotation.y+(W>0?0:Ao)}}if(Zd(j.x,j.z)>.016){let G=jd(j.x,j.z)-I.yaw;I.yaw+=jd(Un(G),Ts(G))*(1-a1(-4*F))}L>I.splash&&(e.disturb(z.x-K*.7*Un(I.yaw),z.z-K*.7*Ts(I.yaw),.035),I.splash=L+.32),I.quack=bu(0,I.quack-F*1.85)}function R(I,H){if(e.wet){i.length<_r.length&&I>=T&&b(I);for(let L of o)L.count=0;for(let[L,F]of i.entries()){w(F,L,I,H);let z=I*3.7+L*1.7,j=F.quack*Un(F.quack*Ao*4);m.position.copy(F.p),m.position.y+=.004*Un(z),m.scale.setScalar(_r[L]),m.rotation.set(-F.v.y*.25+.062*Un(z*.9),F.yaw,.09*Un(z)+.26*j,"YXZ"),x.rotation.set(-.24*j,.29*Un(z*.62),.08*Ts(z*.74)),g.position.y=-.012*Math.abs(j),m.updateMatrixWorld(),a.setMatrixAt(a.count++,m.matrixWorld),c.setMatrixAt(c.count++,x.matrixWorld),l.setMatrixAt(l.count++,g.matrixWorld);let K=f[L];K&&K.setMatrixAt(K.count++,x.matrixWorld)}for(let L of o)L.visible=L.count>0,L.visible&&(L.instanceMatrix.needsUpdate=!0)}}function N(I,H){let L=-1;for(let[F,z]of i.entries()){if(y.center.copy(z.p),y.center.y+=.034*_r[F],y.radius=.082*_r[F],!I.intersectSphere(y,v))continue;let j=v.distanceTo(I.origin);j<H&&(L=F,H=j)}return L}function O(I,H){I.quack=1,I.v.y=1.29*H,I.heading+=.74,e.disturb(I.p.x,I.p.z,.32*H),t("duck",I.p)}function k(I,H){let L=i[I];if(!L)return;O(L,1),L.answer=0;let F=.31;for(let z of i)z===L||z.p.distanceTo(L.p)>2.7||(z.answer=H+F,F+=.23)}function V(){i.length=0,S.clear(),T=0;for(let I of o)I.visible=!1,I.count=0}return{update:R,reset:V,pick:N,activate:k}}var En={kitchen:{x:-1.15,z:.07,drain:[-1.15,.754,.07],outlet:[-1.124,1.074,.063],sections:[[.743,.213,.203,0],[.918,.213,.203,0],[.94,.22,.21,0]],flow:27e-5,speed:8,radius:.016,spacing:.009},bath:{x:.267,z:-.9,drain:[.267,.71,-.9],outlet:[.267,.912,-.907],sections:[[.702,.022,.022,1],[.706,.076,.054,.86],[.717,.155,.098,.53],[.729,.19,.121,.53],[.75,.218,.135,.53],[.782,.234,.146,.53],[.83,.246,.157,.53],[.839,.25,.162,.53],[.843,.26,.169,.38]],flow:18e-5,speed:7,radius:.014,spacing:.0085},tub:{x:1.0435,z:-.476,drain:[1.05,.1595,-1.013],outlet:[1.05,.573,-1.003],sections:[[.1525,.2925,.6305,0],[.4805,.2925,.6305,0]],flow:45e-5,speed:22,radius:.022,spacing:.014}},{min:ai,max:br,sqrt:u1,abs:Qd,exp:ep,PI:tp}=Math,Nn=1/120,np=9.81;function h1(s,e,t){let n=0,i=s[0][0];for(let[r,o,a,c]of s){let l=c?((e/o)**(2/c)+(t/a)**(2/c))**(c/2):br(e/o,t/a);if(l<=1)return n?i+(r-i)*(n-1)/(n-l||1):r;n=l,i=r}return i}function ip(s){let e=En[s],{x:t,z:n,sections:i,spacing:r}=e,[o,a,c]=i.at(-1),l=i[0][0],h=2*Math.ceil(a/r)+1,u=2*Math.ceil(c/r)+1,d=h*u,f=2*a/(h-1),m=2*c/(u-1),x=new Float32Array(d),g=new Float32Array(d),p=new Float32Array(d),_=t-a,v=n-c;for(let I=0;I<u;I++)for(let H=0;H<h;H++)x[H+I*h]=h1(i,Qd(H*f-a),Qd(I*m-c));let y=[0],S=[l],M=0;for(let I=0;I<i.length;I++){let[H,L,F,z]=i[I],j=4;if(z){j=0;let re=L,ee=0;for(let ue=1;ue<=12;ue++){let $=ue*tp/24,q=L*Math.cos($)**z,G=F*Math.sin($)**z;j+=2*(re-q)*(ee+G)/(L*F),re=q,ee=G}}let K=j*L*F;I&&(y.push(y[I-1]+(M+K)*.5*(H-S[I-1])),S.push(H)),M=K}let T=y.at(-1),E={kind:s,nx:h,nz:u,ground:x,h:g,dx:f,dz:m,left:_,back:v,rim:o,floor:l,full:T,reset:R,tick:V,impact:O,open:!1},b=0,w=0;function R(){b=w=0,p.fill(0),g.fill(0),Object.assign(E,{volume:0,level:l,open:!1,outflow:0,spill:0,active:!1})}R();function N(I,H){let L=E.volume+I*H,F=br(0,E.level-l),z=E.open?.62*tp*e.radius**2*u1(2*np*F):0,j=ai(L,I*e.speed*z);E.outflow=j/I;let K=L-j;E.spill=br(0,K-T)/I,E.volume=ai(T,K);let re=1;for(;y[re]<E.volume;)re++;E.level=S[re-1]+(S[re]-S[re-1])*(E.volume-y[re-1])/(y[re]-y[re-1])}function O(I,H,L,F){let z=(I-_)/f,j=(H-v)/m;if(E.volume===0)return;let K=Math.ceil(2.6*F/ai(f,m)),re=br(0,Math.floor(z)-K),ee=ai(h-1,Math.ceil(z)+K),ue=br(0,Math.floor(j)-K),$=ai(u-1,Math.ceil(j)+K),q=0,G=0;for(let xe=ue;xe<=$;xe++)for(let be=re;be<=ee;be++){let Te=be+xe*h;if(x[Te]>=E.level)continue;let ge=(((be-z)*f)**2+((xe-j)*m)**2)/(F*F),_e=(ge-1)*ep(-ge)*L;q+=_e,p[Te]+=_e,G++}if(G)for(let xe=ue;xe<=$;xe++)for(let be=re;be<=ee;be++){let Te=be+xe*h;x[Te]<E.level&&(p[Te]-=q/G)}w=0}function k(){let I=E.level,H=ai(np*(I-l),.44*(ai(f,m)/Nn)**2),L=H*Nn/(f*f),F=H*Nn/(m*m),z=ep(-Nn*(s==="tub"?2.3:3.8)),j=0,K=0;for(let ee=0,ue=0;ee<u;ee++)for(let $=0;$<h;$++,ue++){if(x[ue]>=I){p[ue]=g[ue]=0;continue}let q=g[ue],G=$&&x[ue-1]<I?g[ue-1]:q,xe=$<h-1&&x[ue+1]<I?g[ue+1]:q,be=ee&&x[ue-h]<I?g[ue-h]:q,Te=ee<u-1&&x[ue+h]<I?g[ue+h]:q;p[ue]=(p[ue]+L*(G+xe-2*q)+F*(be+Te-2*q))*z,j+=q+p[ue]*Nn,K++}let re=K?j/K:0;for(let ee=0;ee<d;ee++)if(x[ee]<I){let ue=ai(.014,.87*(I-x[ee]));g[ee]=ai(ue,br(-ue,g[ee]+p[ee]*Nn-re))}}function V(I,H){b+=ai(I,.25);let L=0,F=0;for(;b>=Nn;)N(Nn,H),L+=E.spill*Nn,E.volume>0&&w<4?(k(),w+=Nn):E.active&&(p.fill(0),g.fill(0)),E.active=E.volume>0&&w<4,b-=Nn,F+=Nn;F&&(E.spill=L/F)}return E}function sp(s){let e=new ze,t,n;return(i,r,o)=>{o.hasScene.value=0,!(r!==s||i.getRenderTarget()||o.center&&r.position.distanceToSquared(o.center.value)>8)&&(n!==o.clock.value&&(i.getDrawingBufferSize(e),(!t||t.image.width!==e.x||t.image.height!==e.y)&&(t?.dispose(),t=new eo(e.x,e.y),t.minFilter=t.magFilter=Et),i.state.activeTexture(i.getContext().TEXTURE0),i.copyFramebufferToTexture(t),n=o.clock.value),o.backgroundImage.value=t,o.hasScene.value=1)}}var f1=`
  attribute float bed;
  varying vec3 world,up;
  varying float depth;
  void main(){
    world=position;
    depth=world.y-bed;
    up=normal;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,d1=`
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
`;function rp(s,e,t,n){let{nx:i,nz:r,dx:o,dz:a,left:c,back:l,ground:h,h:u,kind:d}=e,{x:f,z:m,sections:x,drain:g,outlet:p}=En[d],[,_,v]=x.at(-1),y=new kt(_*2,v*2,i-1,r-1);y.rotateX(-Math.PI/2).translate(f,e.floor,m),y.setAttribute("bed",new ke(h,1));let{position:S,normal:M}=y.attributes;S.setUsage(wt),M.setUsage(wt);let T=new P(f,(e.rim+e.floor)/2,m);y.boundingSphere=new rt(T,Math.hypot(_,v,T.y-e.floor)+.025);let E={center:{value:T},halfSize:{value:new ze(_,v)},bulb:{value:d==="kitchen"?new P(-1.18,1.44,.22):new P(.26,2.06,-1.05)},jet:{value:new ze(p[0],p[2])},drain:{value:new ze(g[0],g[2])},clock:t.time,roomImage:t.roomImage,capture:t.capture,bounds:t.bounds,origin:t.origin,backgroundImage:{value:null},hasScene:{value:0},light:{value:1},flow:{value:0},suction:{value:0},opacity:{value:0}},b=new Je({uniforms:E,vertexShader:f1,fragmentShader:d1,transparent:!0,depthWrite:!1}),w=new Xe(y,b);w.visible=!1,w.renderOrder=-4,w.onBeforeRender=(O,k,V)=>n(O,V,E),s.add(w);let R=-1,N=!1;return(O,k,V)=>{let{level:I,volume:H,active:L,outflow:F}=e;if(w.visible=H>0&&!V,!H){R=-1;return}E.opacity.value=tt.smoothstep(I-e.floor,0,.004),E.light.value=O,E.flow.value=k;let z=Math.min(1,F/(d==="tub"?.018:.004));if(E.suction.value=z,!L&&!N&&R===I&&z===0)return;N=L||z>0,R=I;for(let K=0,re=0;K<r;K++)for(let ee=0;ee<i;ee++,re++){let ue=(c+o*ee-g[0])**2+(l+a*K-g[2])**2,$=z*.018/(1+ue*1200);S.setY(re,I+u[re]-$)}let j=S.array;for(let K=0,re=1;K<r;K++)for(let ee=0;ee<i;ee++,re+=3){let ue=(j[ee>0?re-3:re]-j[ee<i-1?re+3:re])/(2*o),$=(j[K>0?re-3*i:re]-j[K<r-1?re+3*i:re])/(2*a);M.setXYZ((re-1)/3,ue,1,$)}M.needsUpdate=S.needsUpdate=!0}}var{min:Mr,max:wr,sin:jn,cos:Sr,sqrt:Mu}=Math,p1={kitchen:[-1.48,.94,.07,.117,.353,.0022],bath:[.267,.843,-.677,.071,.314,.0011],tub:[.677,.4805,-.147,.081,.407,.01]},m1=`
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
`;function g1(s){return{light:{value:0},time:{value:0},capture:s?.capture||{value:0},roomImage:s?.roomImage||{value:null},origin:s?.origin||{value:new P},bounds:s?.bounds||{value:new Ze}}}function op(s,e,t,n){let[i,r,o,a,c,l]=p1[e],h=e==="bath",u={},d=e==="kitchen"?[-1.62,.07]:h?[.267,-.55]:[.53,-.147],f=e==="kitchen"?150:h?210:48,m=0,x=e==="kitchen"?.02:h?.006:.025,g=7,p=30,_=7,v=new et,y=[],S=new ke(new Float32Array(p*_*g*3),3);S.setUsage(wt);let M=new ke(new Float32Array(p*_*g*2),2),T=a/.37,E=[];for(let j=0;j<g;j++){let K=.15+.28*jn(j*2.41)**2,re=(j-3)*c/g,ee=1.6*j,ue=.032*Math.abs(j-3);E.push({velocity:K,center:re,offset:ee,delay:ue});for(let $=0;$<p;$++)for(let q=0;q<_;q++){let G=(j*p+$)*_+q;M.setXY(G,q/(_-1),$/(p-1)),q&&$&&y.push(G-_-1,G-_,G,G-_-1,G,G-1)}}v.setIndex(y),v.setAttribute("position",S),v.setAttribute("uv",M),v.boundingSphere=new rt(new P(i,r/2,o),.65);let b=new Je({transparent:!0,depthWrite:!1,side:Mt,uniforms:g1(t),vertexShader:`
      varying vec3 p;
      varying vec2 coord;
      void main(){
        p=position;
        coord=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:m1+`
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
      }`});b.forceSinglePass=!0;let w=new Xe(v,b);w.visible=!1,s.add(w);let R=new et,N=new ke(new Float32Array(g*64*6),3).setUsage(wt);R.setAttribute("position",N),R.boundingSphere=v.boundingSphere;let O=new _i(R,new ei({transparent:!0,opacity:.31,depthWrite:!1}));O.visible=!1,s.add(O);let k=new Float32Array(96),V=0,I=0,H=0;function L(j){let K=wr(0,j*60-I),re=Math.floor(K),ee=(V+k.length-re)%k.length;return k[ee]+(k[(ee+k.length-1)%k.length]-k[ee])*(K-re)}function F(j,K,re,ee){K=Mr(.1,wr(0,K));let[ue,$]=d,q=n.sample(ue,$,u).level,G=wr(x,Mr(r,q+.002)),xe=Mu(2*(r-G)/9.81);m=re>0?Mr(6,m+K):wr(0,m-K);let be=1+(f-1)*tt.smoothstep(m,1.25,5.4);if(q>=r){n.add(ue,$,re*be*K),w.visible=O.visible=!1,k.fill(0),H=0;return}if(re>1e-8)H=1.25;else if(H<=0)return;for(H-=K,I+=K*60;I>=1;)V=(V+1)%k.length,k[V]=re,I--;let Te=0,ge=0,_e=!1;for(let{center:Fe,offset:W,velocity:Ge,delay:ce}of E){let de=i+(h?Fe:-Ge*xe),ye=o+(h?Ge*xe:Fe);for(let X=0;X<p;X++){let te=wr(0,(X-7)/(p-8)),ae=xe*te,oe=T*Mr(X/7,1)+ae+ce,B=L(oe);B>0&&(_e=!0);let D=(j-oe)*13+W,J=Mr(1,Mu(B/l)),se=.77+.29*jn(W)+.19*Sr(2.47*D)+.17*jn(D),me=c/g*J*(1+te*(se-1)+.11*jn(D))*(X<7?1.15:1/Mu(1+4.5*te)),Ce=Mr(0,X/7-1)*a+Ge*ae,Ee=te*(.023*jn(W+j*2.6-te*1.7)+.013*Sr(D*.42));for(let we=0;we<_;we++){let Ue=B>1e-8?we/(_-1)-.5:0,Y=.0018*Sr(Ue*9+D)+.0014*jn(Ue*16+2*D),pe=Fe+me*Ue+Ee,Me=Ce+te*(Y+.009*jn(D*.27))-.006*Ue*Ue,Ae=r+.0015+J*(.003+Y)*(1-te)-4.905*ae*ae;S.setXYZ(Te++,i+(h?pe:-Me),Ae,o+(h?Me:pe))}}let Pe=L(T+xe+ce),le=.023*jn(W+j*2.6-1.7)+.013*Sr(((j-T-xe-ce)*13+W)*.42),Z=de+(h?le:0),C=ye+(h?0:le);if(Pe>0){let X=1-xe/.44;n.add(Z+(ue-Z)*X,C+($-C)*X,Pe*K*be/g)}for(let X=0;X<22;X++){let te=(j+.0763*X+W)%.24;if(L(T+xe+ce+te)<l*.008)continue;let ae=2.4*X+W,oe=.42+.68*jn(ae*17)**2;if(!(te>2*oe/9.81))for(let B=0;B<2;B++){let D=te+B*.007;N.setXYZ(ge++,Z+D*.39*Sr(ae),G+wr(0,D*(oe-4.905*D)),C+D*.39*jn(ae))}}let A=(j+.817*W)%.33;if(A<.23&&L(T+xe+ce+A)>l*.06)for(let X=0;X<22;X++)for(let te=X;te<=X+1;te++){let ae=te*Math.PI/11,oe=.008+.19*A;N.setXYZ(ge++,de+oe*Sr(ae),G+.002,ye+oe*jn(ae))}}w.visible=_e,_e&&(S.needsUpdate=!0,b.uniforms.light.value=ee,b.uniforms.time.value=j),O.visible=ge>0,ge&&(N.needsUpdate=!0,R.setDrawRange(0,ge),O.material.color.setRGB(.85*ee,.94*ee,ee))}function z(){k.fill(0),H=I=V=0,w.visible=O.visible=!1,m=0}return{update:F,reset:z,destination:d}}var{sin:jt,cos:Fn,sqrt:Rc,min:Su,max:ap,PI:cp}=Math,{smoothstep:As,clamp:x1,damp:lp}=tt,Eo=2*cp,up=(s,e)=>(Rc(e*e+19.62*s)-e)/9.81;function Tu(s,e,t){let n=new et,i=new ke(new Float32Array(e*6),3).setUsage(wt);n.setAttribute("position",i);let r=new _i(n,new ei({transparent:!0,opacity:t,depthWrite:!1}));r.visible=!1,r.frustumCulled=!1,s.add(r);let o=0;return{point(a,c,l){i.setXYZ(o++,a,c,l)},ripple(a,c,l,h){for(let u=0;u<12;u++){let d=u*Eo/12,f=(u+1)*Eo/12;i.setXYZ(o++,a+h*Fn(d),c,l+h*jt(d)),i.setXYZ(o++,a+h*Fn(f),c,l+h*jt(f))}},draw(a){r.visible=o>0,o&&(n.setDrawRange(0,o),i.needsUpdate=!0,r.material.color.setRGB(a*.86,a*.95,a),o=0)}}}function v1(s,e){let t=Tu(s,2e3,.38),n=Array.from({length:54},(l,h)=>{let u=h<18?1:.9*Rc((h-17)/36),d=h<18?h*Eo/18:2.39996*h,f=u*Fn(d),m=u*jt(d),x=1.953+m*.027,g=1.69-.41*m;return{x:1.05+.038*f,y:x,z:-.958+.027*m,vx:.435*f,vy:g,vz:1.53+.41*m}}),i=0,r=-10,o=!1,a=0,c=0;return(l,h,u,d,f)=>{if(d&&(i=a=0,r=-10,o=!1),h!==o&&(h?i=l:r=l,o=h),!h&&l-r>.85)return t.draw(u),0;let m=ap(e.level,.154,f),x=0;for(let g=0;g<n.length;g++){let p=n[g];if(p.y<=m){x+=+h;continue}p.end=up(p.y-m,p.vy),l>=i+p.end&&(h||l<r+p.end)&&(x++,l>=a&&g===c&&(e.impact(p.x+p.vx*p.end,p.z+p.vz*p.end,.24,.027),a=l+.012,c=(c+17)%n.length));for(let v=0;v<24;v++){let y=2.39996*v+g,S=(l+.618*g+(v+.21*jt(y))*.027)%.648;if(S>l-i||!h&&S<l-r||S>p.end+.115)continue;let M=.017*jt(89*(l-S)+y),T=S>p.end?.005:.008+.009*Fn(y)**2;for(let E=0;E<2;E++){let b=S+E*T,w=Su(b,p.end),R=b-w;t.point(p.x+(p.vx+M)*w+R*.44*jt(y),p.y-w*(p.vy+4.905*w)+R*(.6-4.905*R),p.z+(p.vz+M)*w+R*.44*Fn(y))}}let _=(l+g*.107)%.28;m<.16&&g%2===0&&l-i>=p.end+_&&(h||l-r<=p.end+_)&&t.ripple(p.x+p.vx*p.end,m+.001,p.z+p.vz*p.end,.004+.15*_)}return t.draw(u),x/n.length}}function wu(s,e,t,n,i,r){let{outlet:[o,a,c],drain:l}=En[e.kind],h=1.07,u=new An(1,1,1,12,32,!0),d=u.attributes.position.setUsage(wt),f=new ke(new Float32Array(3*d.count),3).setUsage(wt);u.setAttribute("color",f);let m=new Xe(u,new Yt({vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1}));m.position.set(o,a,c),m.visible=!1,u.boundingSphere=new rt(new P(0,(l[1]-a)/2,0),a-l[1]),s.add(m);let x=Tu(s,100,.68),g=0,p=-10,_=!1,v=0;return(y,S,M,T,E,b)=>{E&&(g=v=0,p=-10,_=!1);let w=ap(l[1],e.level,b);if(t&&(t.rotation[n]=lp(t.rotation[n],M?i:0,20,S)),M!==_&&(M?g=y:p=y,_=M),a<=w)return m.visible=!1,x.draw(T),+M;let R=up(a-w,h);if(!M&&y-p>R+.32)return m.visible=!1,x.draw(T),0;let N=M?0:y-p,O=Su(R,y-g);if(m.visible=N<O,m.visible){for(let V=0;V<=32;V++){let I=N+(O-N)*V/32,H=(y-I)*79,L=I*(h+4.905*I),F=r*Rc(h/(h+9.81*I));for(let z=0;z<=12;z++){let j=z*Eo/12,K=V*13+z,re=jt(j*3+H)+.65*Fn(j*5-H*.79),ee=F*(1+.065*re);d.setXYZ(K,ee*jt(j)+.003*I*jt(H),-L,ee*Fn(j));let ue=.44+.49*Fn(3*j+.28*re)**6+.084*re;f.setXYZ(K,.69*ue,.89*ue,ue)}}d.needsUpdate=f.needsUpdate=!0,m.material.color.setScalar(T)}let k=y>=g+R&&(M||y<p+R);if(k&&y>=v){let V=Rc(h*h+19.62*(a-w));e.impact(o+.004*jt(43*y),c+.003*Fn(35*y),V*(.2+.086*jt(y*23)),r*1.45+.008),v=y+.035+.012*jt(y*41)}for(let V=0;V<48;V++){let I=2.39996*V,H=(y+.0957*V)%.241,L=.52+.58*jt(11*V)**2;if(!(H>y-g-R||!M&&H<y-p-R||H>2*L/9.81))for(let F=0;F<2;F++){let z=Su(2*L/9.81,H+F*.007),j=r*.7+(.16+.34*Fn(V)**2)*z;x.point(o+j*jt(I),w+z*(L-4.905*z),c+j*Fn(I))}}if(e.level-e.floor<.004)for(let V=0;V<3;V++){let I=(y+.09*V)%.27;I<y-g-R&&(M||I>=y-p-R)&&x.ripple(o,w+.002,c,.009+.24*I)}return x.draw(T),+k}}function y1(s,e){let t={spin:{value:0},age:{value:0},light:{value:1}},n=new Xe(new so(0,1,64,25),new Je({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));n.rotation.x=-cp/2,s.add(n);let i=Tu(s,180,.75);return(r,o)=>{let a=As(r,0,.6)*(1-As(r,2.1,3.7)),c=.258+.048*As(r,0,.9)-.091*As(r,.9,2.45)+.043*As(r,2.45,5);e.rotation.x=.51*As(r,0,.11)*(1-As(r,.18,.48));let l=.084+.62*(c-.24)+.002+.007*a;if(n.position.set(-.301,c,-.695),n.scale.set(l,l*1.33,1),t.age.value=x1(r,0,5),t.spin.value=a,t.light.value=o,a>0)for(let h=0;h<156;h++){let u=(r*.89+.618*h)%1,d=.98-.8*u,f=Eo*u+h*1.716+jt(h*9.45)*.32;for(let m=0;m<2;m++){let x=f+m*(.024+.065*jt(h)**2)*a,g=c+a*(.008*d*d-.035*Math.exp(-10*d*d))+.0025;i.point(-.301+l*d*Fn(x),g,-.695-l*1.33*d*jt(x))}}i.draw(o*a)}}function _1(s,e){let{drain:[t,n,i]}=En[e.kind],r=e.kind==="bath"?.021:e.kind==="tub"?.033:.034,o=new Xe(new An(r*.88,r,.006,32),new Dt({color:12895944,metalness:.28,roughness:.22}));o.position.set(t,n+.003,i);let a=new Xe(new An(r*.97,r*.97,.002,32),new Dt({color:2697259}));a.position.y=-.003,o.add(a);let c=new Xe(new An(.004,.004,.025,10),o.material);return c.position.y=-.015,o.add(c),s.add(o),l=>{o.position.y=lp(o.position.y,n+(e.open?.024:.004),17,l)}}function hp(s,e,t,n,i){let r=sp(n),o={},a=Object.keys(En).map(l=>{let h=o[l]=ip(l),u=En[l],d=l==="kitchen",f=l==="tub",m=d?wu(s,h,e.get("tapHandle"),"z",.57,.009):f?wu(s,h,null,null,0,.0116):wu(s,h,e.get("bathHandle"),"x",-.43,.0074),x=f?v1(s,h):null,g=rp(s,h,t,r),p=op(s,l,t,i),[_,v]=p.destination,y={},S=_1(s,h),M=!1;return{reset(){M=!0,h.reset(),p.reset()},update(T,E,b,w,R){d&&(w=R);let N=i.sample(_,v,y).level,O=m(T,E,d?b.tap:f?b.tubTap:b.bathTap,w,M,N),k=x?x(T,b.valve,w,M,N):0;h.tick(E,(u.flow*O+22e-5*k)*u.speed),h.submerged=N>h.rim,h.submerged&&(h.volume=h.full,h.level=h.rim,h.open&&i.remove(_,v,Math.min(h.outflow*15*E,(N-h.rim)*.1))),g(w,O,h.submerged),p.update(T,E,h.spill,w),S(E),M=!1}}}),c=y1(s,e.get("flush"));return{pools:o,copy:r,reset(){for(let l of a)l.reset()},update(l,h,u,d){let f=u.lamps.bath?.95:.019,m=u.lights.kitchen_uc||u.lights.kitchen_ceil?.98:.019+d*.48;for(let x of a)x.update(l,h,u,f,m);c(l-u.flushAt,f)}}}function fp(s){let e=new gn(new bi(1,9,6),new oo,110);e.instanceMatrix.setUsage(wt),e.frustumCulled=!1,s.add(e);let t=new ft,n=new P(0,1,0),i=new P,r=new Re,o,a,c,l;function h(f,m,x,g,p,_,v,y=null){t.position.set(a+f,m-.72,c+x*l),t.scale.set(g,p,_),y?t.quaternion.setFromUnitVectors(n,y):t.quaternion.identity(),t.updateMatrix(),e.setMatrixAt(o,t.matrix),e.setColorAt(o++,r.setHex(v))}function u(f,m,x,g){i.set(m[0]-f[0],m[1]-f[1],(m[2]-f[2])*l),h((f[0]+m[0])*.5,(f[1]+m[1])*.5,(f[2]+m[2])*.5,x,i.length()*.57,x,g,i.normalize())}function d(f,m,x,g,p){l=m,a=l===1?-8.41:-9.86,c=l*(f*1.15%32-16);let _=f*5.52,v=Math.sin(_),y=.03*Math.cos(_*2),S=.864+y,M=3418404,T=2568259;h(0,S+.285,0,.205,.393,.16,x),h(0,S+.701,.026,.116,.16,.118,g),h(0,S+.777,-.014,.124,.117,.126,M),h(0,S+.705,.135,.032,.027,.032,g);let E=[.245,S+.125,.302];for(let N of[-1,1]){let O=[N*.104,S-.395,N*v*.156+.09],k=[N*.107,.073+.135*Math.max(0,N*Math.cos(_)),N*v*.336];u([N*.104,S,0],O,.094,T),u(O,k,.07,T),h(k[0],k[1]-.012,k[2]+.033,.074,.057,.132,15459288);let V=[N*.213,S+.181,-N*v*.096],I=N===1?E:[N*.221,S-.08,.072+v*.225];u([N*.153,S+.48,0],V,.079,x),u(V,I,.066,x),h(...I,.045,.075,.045,g)}let b=1+.087*Math.sin(f*2),w=.32+.022*Math.sin(_*3);h(.39,w,b,.117,.137,.285,p),h(.39,w+.122,b+.211,.126,.134,.133,p),h(.39,w+.09,b+.331,.076,.067,.111,p),h(.39,w+.118,b+.421,.04,.034,.027,M),u([.39,w,b-.19],[.39+.105*Math.sin(_*2),w+.163,b-.425],.043,p);for(let N of[-1,1]){h(.39+.103*N,w+.14,b+.19,.044,.099,.078,M);for(let O of[-1,1]){let k=.39+N*.075,V=b+.172*O;u([k,w,V],[k,.025+.077*Math.max(0,N*O*Math.sin(_*1.74)),V+.12*O*N*Math.cos(_*1.74)],.038,p)}}let R=[.33,.533,.65];u(E,R,.009,10106661),u(R,[.39,w+.076,b+.164],.009,10106661)}return(f,m,x,g)=>{e.visible=g.x<-2,e.visible&&(o=0,d(f+11,1,10900532,12946026,11761731),d(f*.91+24,-1,2510932,8672825,14141364),e.count=o,e.material.color.setScalar(.06+.86*m+.28*x),e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0)}}var Qe=(s,e)=>s+Math.random()*(e-s),Es=s=>Math.min(1,Math.max(0,s)),Au=([s,,e])=>s>-.75&&s<1.44&&e<.265,dp=[15500,2950,1150,470],pp=[1,.66,.38,.14],b1=["living","office","bedroom"];function M1(s,e,t){let n=.001,i=.999;for(let r=0;r<3;r++){let o=e[r]-s[r]||1e-10,a=(t[r]-s[r])/o,c=(t[r+3]-s[r])/o;if(n=Math.max(n,Math.min(a,c)),i=Math.min(i,Math.max(a,c)),i<n)return!1}return!0}function w1(s){let e=Math.ceil(s.sampleRate*5.73),t=s.createBuffer(1,e,s.sampleRate),n=s.createBuffer(1,e,s.sampleRate),i=t.getChannelData(0),r=n.getChannelData(0),o=0,a=0,c=0;for(let l=0;l<e;l++){let h=Math.random()*2-1;o=.997*o+.014*h,a=.964*a+.045*h,c=.61*c+.112*h,i[l]=h*.44,r[l]=o+a+c+.073*h}return{white:t,pink:n}}function S1(s){let e=s.sampleRate,t=s.createBuffer(2,Math.ceil(.34*e),e);for(let i=0;i<2;i++){let r=t.getChannelData(i);for(let o=Math.round(.019*e);o<r.length;o++)r[o]=Qe(-1,1)*.03*Math.exp(-21*o/e);for(let o of[.006,.011,.017,.026,.041]){let a=Math.round(e*(o+Qe(-.001,.001)));r[a]+=Qe(.13,.22)*Math.exp(-25*o)}}let n=s.createConvolver();return n.normalize=!1,n.buffer=t,n}function mp(s,e){let t,n,i,r,o,a,c=!0,l,h,u=!0,d=-1,f=0,m=[0,0,0],x={},g={},p=[],_=new WeakMap;function v(ce){let de=t.createGain();return de.gain.value=ce,de}function y(ce,de,ye){let Pe=t.createBiquadFilter();return Pe.type=ce,Pe.frequency.value=de,Pe.Q.value=ye,Pe}function S(ce,de,ye=.065){Math.abs((_.get(ce)??ce.value)-de)<1e-4||(_.set(ce,de),ce.setTargetAtTime(de,t.currentTime,ye))}function M(ce){let de=0;for(let ye of h||[])if(M1(m,ce,ye)&&++de===2)break;return Au(m)!==Au(ce)?u?de:Math.min(3,2+de):de?de+1:0}function T(ce,de=!1){let ye=t.createPanner();ye.panningModel="equalpower",ye.refDistance=.82,ye.rolloffFactor=.94,ye.setPosition(...ce);let Pe=M(ce),le=v(pp[Pe]),Z=y("lowpass",dp[Pe],-3);return Z.connect(le).connect(ye).connect(i),de&&p.push({point:ce,level:le,eq:Z,h:Pe}),Z}function E(ce,de,ye,Pe,le="pink"){let Z=v(0);Z.connect(de);let C,A;le==="sine"?(C=t.createOscillator(),C.frequency.value=ye,C.connect(Z),C.start()):(C=t.createBufferSource(),C.buffer=a[le],C.loop=!0,C.playbackRate.value=Qe(.96,1.04),A=y("lowpass",ye,-3),C.connect(A).connect(Z),C.start(0,Math.random()*C.buffer.duration)),x[ce]=(X,te,ae)=>{S(Z.gain,X*Pe*.61,ae),te&&S((A||C).frequency,te,ae)}}let b,w,R,N,O,k,V,I={};function H(){t=new AudioContext,i=v(1),n=v(0),r=v(.22),i.connect(S1(t)).connect(r).connect(n),i.connect(n);let ce=t.createDynamicsCompressor();ce.threshold.value=-13,ce.knee.value=8,ce.ratio.value=6,o=y("lowpass",18e3,-3),n.connect(o).connect(y("highpass",38,-3)).connect(ce).connect(t.destination),a=w1(t);let de=T([-6.11,1.46,.87],!0),ye=T([-6.11,1.26,-.64],!0);k=T([7.76,1.47,.43],!0),E("road",de,320,.36),E("compressor",ye,118,.021,"sine"),E("blower",ye,670,.48),E("tiresN",ye,900,.37,"white"),E("tiresS",de,900,.37,"white"),E("leaves",k,1750,.16),E("rain",de,4200,.27,"white"),E("rainEast",k,2900,.18,"white"),E("purifier",T([4.88,.34,1.41],!0),790,.19),E("desk",T([2.17,.79,-.87],!0),750,.135),E("depth",i,246,.54),E("glide",i,325,.088);for(let[X,te,ae]of[["living",-4.75,.2],["office",2.76,-.1],["bedroom",6.2,.25]]){let oe=T([te,2.52,ae],!0);E(X,oe,430,.35),E(X+"Motor",oe,118,.011,"sine")}let Pe=T([-3.16,.42,-.51],!0);E("fridge",Pe,380,.158),E("hum",Pe,59.93,.017,"sine"),E("coil",Pe,120.09,.009,"sine"),R=T([-1.12,.92,.062],!0);let le=T([1.05,.67,-.37],!0);E("spray",le,4860,.53,"white"),E("tile",le,955,.36),E("water",R,5200,.46,"white"),E("drain",R,630,.255),N=T([.267,.83,-.907],!0),O=T([-.301,.41,-.695],!0),E("lavatory",N,4190,.39,"white"),E("porcelain",N,1060,.24),E("spout",le,2150,.55,"white");for(let[X,te]of[["kitchen",R],["bath",N],["tub",le]])I[X]=te,E(X+"Outlet",te,560,.65),E(X+"Spill",te,3270,.65,"white");E("swirl",O,940,.83),E("refill",O,3100,.33,"white"),E("gas",T([-2.17,.98,-.99],!0),2120,.195,"white");let Z=T([-5.39,.73,-.755],!0);w=v(0),w.connect(Z),b=v(0);let C=v(0),A=T([5.344,.76,1.36],!0);V=v(0),b.connect(C).connect(Z),b.connect(V).connect(A),x.tvFire=X=>S(C.gain,+X),E("projectorFan",A,1080,.13),E("embers",b,255,.39),E("fire",b,2150,.18,"white"),document.addEventListener("visibilitychange",L)}function L(){clearTimeout(l);let ce=c&&!document.hidden;ce&&t.resume().catch(()=>{}),n.gain.setTargetAtTime(ce?.85:0,t.currentTime,.023),ce||(l=setTimeout(()=>t.suspend().catch(()=>{}),160)),d=-1}function F(){return t||H(),c=!c,L(),dispatchEvent(new CustomEvent("roomsound",{detail:c})),c}let z=["pointerdown","keydown","touchend"];function j(){for(let ce of z)window.removeEventListener(ce,j,!0);t||H(),L()}for(let ce of z)window.addEventListener(ce,j,!0);let K,re=0;function ee(ce,de){t||H(),c||F(),!K&&(ce.crossOrigin="anonymous",K=v(0),t.createMediaElementSource(ce).connect(K).connect(T(de.toArray(),!0)))}function ue(ce){re=ce,K&&S(K.gain,ce*.8,.08)}function $(ce,de,ye,Pe,le,Z){let C=t.currentTime+le,A=v(0);return A.gain.setValueAtTime(0,C),A.gain.linearRampToValueAtTime(ye,C+Z),A.gain.exponentialRampToValueAtTime(1e-5,C+Pe),A.connect(ce),de.stop(C+Pe+.01),A}function q(ce,de,ye,Pe,le,Z=0,C=.004){let A=t.createOscillator();A.frequency.setValueAtTime(de,t.currentTime+Z),A.frequency.exponentialRampToValueAtTime(ye,t.currentTime+Z+le*.43),A.start(t.currentTime+Z),A.connect($(ce,A,Pe,le,Z,C))}function G(ce,de,ye,Pe,le=0,Z=.002){let C=t.createBufferSource();C.buffer=a.white,C.start(t.currentTime+le,Qe(0,4)),C.connect(y("bandpass",de,.74)).connect($(ce,C,ye,Pe,le,Z))}function xe(ce,de,ye=2.8){if(!t||!c||document.hidden)return;let Pe=ce==="alexa"?[7.575,.78,1.385]:de?.toArray(),le=Pe?T(Pe):i,Z=.42+.58*Es(ye/5);switch(ce.split(":")[0]){case"kick":case"bounce":{let C=ce==="kick"?1:Z*.72;G(le,830,.76*C,.14),q(le,151,68,.23*C,.19),q(le,255,194,.052*C,.255,.008);break}case"cloth":case"bump":G(le,545,Z*.68,.26,.006,.024),G(le,2660,Z*.095,.21),ce==="bump"&&q(le,104,48,Z*.12,.18);break;case"thud":q(le,96,41,Z*.62,.34),G(le,210,Z*.9,.16,0,.003),q(le,1310,1240,Z*.035,.42,.004);break;case"clank":q(le,880,850,.07,.3),q(le,1530,1490,.035,.22,.003),G(le,2900,.18,.05);break;case"clink":{let C=Qe(1900,2600);q(le,C,C*.985,Z*.06,.32),q(le,C*2.71,C*2.68,Z*.03,.2,.002),G(le,4200,Z*.2,.03);break}case"ding":q(le,2093,2080,.09,1.6,0,.002),q(le,5240,5200,.03,.7,0,.002),q(le,3170,3150,.025,1.1,.001,.002);break;case"tick":G(le,3800,.07,.02),q(le,1900,1700,.012,.025);break;case"clatter":for(let C=0;C<4;C++)q(le,Qe(180,260),Qe(110,150),Z*(.2-C*.04),.09,C*Qe(.04,.07));G(le,1500,Z*.5,.18,.01,.01);break;case"roll":for(let C=0;C<6;C++)G(le,Qe(320,510),.5-C*.052,.18,C*C*.012,.02);break;case"closetL":case"closetR":case"drawer":case"fridge":case"freezer":case"bathDoor":case"lift":G(le,1160,.45,.083),G(le,305,.67,.37,.015,.056),q(le,132,73,.116,.18,.254),G(le,712,.48,.14,.258);break;case"splash":G(le,690,1.2,.42,0,.024),G(le,2300,.48,.29,.06,.031);for(let C=0;C<6;C++){let A=Qe(130,640);q(le,A,A*1.85,.063,.107,C*.039)}break;case"candle":ce==="candle:light"?(G(le,2900,.5,.09,0,.004),G(le,1300,.32,.16,.03,.01),G(le,520,.24,.55,.14,.08)):(G(le,480,.55,.32,0,.05),G(le,1500,.16,.22,.02,.04));break;case"duck":{let C=Qe(438,589);for(let A=1;A<=5;A++)q(le,C*A*1.14,C*A*.69,.135/A,.26,0,.046);G(le,1250,.32,.21,.01,.051);break}case"drain":q(le,741,285,.076,.071),G(le,680,.61,.125,.012);break;case"flush":q(le,495,234,.09,.092),G(le,1950,.4,.115,.03),q(le,171,74,.08,.16,.24);break;case"shower":case"blind":G(le,1320,.26,.57,0,.038);for(let C=0;C<7;C++)G(le,Qe(2600,4420),Qe(.09,.21),.066,.048*C+Qe(0,.021));break;case"stove":for(let C=0;C<3;C++)G(le,3020,.44,.035,.071*C);break;case"alexa":q(le,659,659,.067,.42),q(le,988,988,.062,.62,.108);break;case"screen":G(le,1610,.4,.072),q(le,420,305,.06,.048);break;default:G(le,2580,.43,.041),G(le,1340,.58,.056,.027),q(le,573,350,.064,.066,.025)}}function be(ce,de,ye,Pe){return de<(g[ce]||0)?!1:(g[ce]=de+Qe(ye,Pe),!0)}let Te=[[45,64,71,72],[41,60,64,69],[48,64,67,71],[43,62,69,71]];function ge(){let ce=f%8,de=Te[Math.floor(f/8)%Te.length];if(f++,ce===3||ce===7||ce===5&&Math.random()<.6)return;let Pe=440*2**((de[[0,2,3,0,1,3,2,0][ce]]-69)/12),le=ce?Qe(.029,.046):.057;q(w,Pe,Pe,le,ce?2.7:4.5,0,.028),q(w,Pe*2.004,Pe*2,le*.36,1.4,0,.009)}let _e=0,Fe=1;function W(ce,de,ye,Pe){be("car",ce,8,36-19*ye)&&(_e=ce+Qe(2.5,5),Fe=Qe(5,11)*(Math.random()<.5?-1:1));let le=(ce-_e)*Fe,Z=1/(1+((le+.64)/4.1)**2),C=1/(1+((le-.87)/4.1)**2),A=.35+.45*ye+.55*Pe;x.road((.36+.46*ye)*de+C*.28,265+C*232),x.tiresN(Z*A,610+1100*Z),x.tiresS(C*A,610+1100*C)}function Ge(ce,de,ye=0,Pe=12){if(!t||!c||document.hidden||ce-d<.032)return;let le=ce-d;if(S(o.frequency,18e3*Math.pow(.032,de.immersion),.055),x.depth(de.immersion,215+64*Math.sin(ce*1.57)),de.immersion>.2&&be("bubble",ce,.13,.62)){let pe=Qe(127,307);q(i,pe,pe*1.85,.064,.18,.006,.027)}let Z=s.position,C=Math.hypot(Z.x-m[0],Z.y-m[1],Z.z-m[2]);x.glide(le<.25?Es(C/le/5):0,330,.11),d=ce;let A=t.listener,X=s.matrixWorld.elements;s.position.toArray(m),A.setPosition(...m),A.setOrientation(-X[8],-X[9],-X[10],X[4],X[5],X[6]);let te=m[0];h||(h=de.boxes.filter(pe=>pe[1]<.1&&pe[4]>2.52)),u=de.bathDoor;for(let pe of p){let Me=M(pe.point);pe.h!==Me&&(pe.h=Me,S(pe.level.gain,pp[Me],.093),S(pe.eq.frequency,dp[Me],.095))}S(r.gain,Au(m)?.59:te>4||te<-3.5?.18:.32);let ae=de.mode==="live"?Es(Math.min(Pe-5.5,22-Pe)/2):{day:1,dusk:.58,night:0}[de.mode],oe=ye>=51&&!(ye>=71&&ye<=77)?1:0,B=.86+.1*Math.sin(ce*.71)+.04*Math.sin(ce*1.91);if(W(ce,B,ae,oe),x.rain(oe*B),x.rainEast(oe*B),x.leaves(B*(.47+.42*ae),780+760*B),g.birds??=ce+Qe(5,19),ae>.2&&!oe&&be("birds",ce,19,58)){let pe=Qe(1850,2350);q(k,pe,pe*1.28,.014,.19,.28,.031),q(k,pe*1.43,pe*.97,.011,.29,.484,.026)}x.purifier(de.purifier?B:0),x.compressor(+de.ac,118+Math.sin(ce)*2,.47),x.blower(+de.ac,710+Math.sin(ce*.736)*110,.51),x.desk(+de.monitors,665+78*Math.sin(.41*ce),.23);for(let pe of b1){let Me=e?.get("fan:"+pe),Ae=(Me?.userData.rpm??[0,1.05,3.5,8.7][de.fans[pe]])/8.7,Se=.92+.08*Math.sin(5*(Me?.rotation.y??ce));x[pe](Math.sqrt(Ae)*Se,235+700*Ae),x[pe+"Motor"](Ae*Se)}let D=de.fridge||de.freezer?1.34:.82;x.fridge(D),x.hum(D),x.coil(D);let{kitchen:J,bath:se,tub:Q}=de.water,me=pe=>(pe.level-pe.floor)/(pe.rim-pe.floor);for(let pe of[J,se,Q]){let Me=pe.kind,Ae=pe.outflow/(Me==="tub"?.03:.006),Se=pe.submerged?0:pe.spill/(Me==="tub"?.01:.002);if(x[Me+"Outlet"](Math.sqrt(Ae)*Qe(.83,1.14),280+270*me(pe)),x[Me+"Spill"](Math.sqrt(Se)*Qe(.9,1.13),Qe(2440,3610),.17),Ae>.035&&be(Me+"Bubble",ce,.063,.27)){let ve=Qe(98,241)*(1.34-.57*me(pe));q(I[Me],ve,ve*1.7,.042,.143)}}if(x.spout(+de.tubTap*Qe(.95,1.07),2320-980*me(Q)),x.spray(+de.valve*Qe(.96,1.04),Qe(4190,5400)-1110*me(Q)),x.tile(+de.valve*Qe(.92,1.08)),x.water(+de.tap*Qe(.92,1.08),Qe(3940,5860)),x.drain(+de.tap*Qe(.77,1.1),485+540*me(J)),de.tap&&be("splash",ce,.075,.36)){let pe=Qe(370,1350);q(R,pe,pe*1.7,.024,.059)}if(x.lavatory(+de.bathTap*Qe(.91,1.08),Qe(3900,4700)),x.porcelain(+de.bathTap*Qe(.78,1.1),740+830*me(se)),de.bathTap&&be("porcelain",ce,.064,.22)){let pe=Qe(650,1520);q(N,pe,pe*1.53,.021,.073)}let Ce=ce-de.flushAt,Ee=Es(Ce*2.4)*Es((2.63-Ce)*2.6),we=Es((Ce-2.18)*3)*Es((5-Ce)*1.6);if(x.swirl(Ee*Qe(.9,1.1),530+890*Ee+130*Math.sin(Ce*11)),x.refill(we+Ee*.74,we?3400:2220),Ce>1.3&&Ce<2.75&&be("gulp",ce,.035,.118)){let pe=Qe(85,189);q(O,pe,pe*1.86,.093,.155,0,.014),G(O,pe*2.7,.86,.23,0,.018)}x.gas(+de.stove*Qe(.95,1.05));let Ue=de.screens.getMode();S(w.gain,(Ue==="spotify")*(1-re),.2),Ue==="spotify"&&re<.5&&be("note",ce,.46,.46)&&ge();let Y=Ue==="fireplace"||de.projector;S(b.gain,+Y),x.tvFire(Ue==="fireplace"),S(V.gain,de.projector?.67:0),x.projectorFan(+de.projector,940,.42),Y&&(x.embers(Qe(.76,1.09)),x.fire(Qe(.4,.9)),be("crackle",ce,.13,1.43)&&(G(b,Qe(980,3400),Qe(.16,.46),Qe(.04,.15)),Math.random()<.35&&G(b,2450,.15,.054,.064)))}return{update:Ge,foley:xe,toggle:F,vinyl:ee,vinylLevel:ue,get enabled(){return c}}}var T1=new De().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Tr=new Ze,Co=new ze,Ar=new P,Er=new P,Eu=new P,Ic=new P,Pc=new P,Ro=new De,Io=new pn,Di=new Ze,gp=new Ze,xp=new De,vp=new De,yp=new De;function _p(s,{color:e,clipBias:t=0,samples:n=0}){let i=new Xe(s);i.isReflector=!0;let r=new Je({name:"PlanarMirror",uniforms:gr.clone(Li.ReflectorShader.uniforms),vertexShader:Li.ReflectorShader.vertexShader,fragmentShader:Li.ReflectorShader.fragmentShader}),o=new De,a=new Wt(1,1,{samples:n,type:Yn});r.uniforms.tDiffuse.value=a.texture,r.uniforms.color.value=new Re(e),r.uniforms.textureMatrix.value=o,i.material=r;let c=new bt;c.userData.reflection=!0,i.camera=c;let l=[];{let{position:u}=s.attributes,d=new We().setFromBufferAttribute(u),f=(d.min.z+d.max.z)/2;for(let m of[d.min.x,d.max.x])for(let x of[d.min.y,d.max.y])l.push(new P(m,x,f))}let h=0;return i.lastDrawn=-1e9,i.draw=(u,d,f,m,x)=>{if(Er.setFromMatrixPosition(i.matrixWorld),Eu.setFromMatrixPosition(f.matrixWorld),Ro.extractRotation(i.matrixWorld),Ar.set(0,0,1).applyMatrix4(Ro),Ic.subVectors(Er,Eu),Ic.dot(Ar)>0)return!1;Ic.reflect(Ar).negate().add(Er),Ro.extractRotation(f.matrixWorld),Pc.set(0,0,-1).applyMatrix4(Ro).add(Eu),Pc.subVectors(Er,Pc).reflect(Ar).negate().add(Er),c.position.copy(Ic),c.up.set(0,1,0).applyMatrix4(Ro).reflect(Ar),c.lookAt(Pc),c.far=f.far,c.updateMatrixWorld(),c.projectionMatrix.copy(f.projectionMatrix),yp.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(i.matrixWorld);let g=1,p=-1,_=1,v=-1,y=!1;for(let L of l){if(Tr.set(L.x,L.y,L.z,1).applyMatrix4(yp),Tr.w<=1e-4){y=!0;break}let F=Tr.x/Tr.w,z=Tr.y/Tr.w;g=Math.min(g,F),p=Math.max(p,F),_=Math.min(_,z),v=Math.max(v,z)}y&&(g=_=-1,p=v=1),u.getDrawingBufferSize(Co);let S=4/Co.x,M=4/Co.y;if(g=Math.max(-1,g-S),p=Math.min(1,p+S),_=Math.max(-1,_-M),v=Math.min(1,v+M),p-g<=S||v-_<=M)return!1;let T=(p-g)/2*Co.x*m,E=(v-_)/2*Co.y*m,b=Math.min(1,x/Math.max(T,E));T=Math.max(8,Math.ceil(T*b)),E=Math.max(8,Math.ceil(E*b));let w=L=>Math.min(Math.ceil(x/128)*128,Math.ceil(L/128)*128),R=a.width,N=a.height;h=T<R/2&&E<N/2?h+1:0,(T>R||E>N||h>90)&&(a.setSize(Math.max(w(T),h>90?0:R),Math.max(w(E),h>90?0:N)),h=0),a.viewport.set(0,0,T,E),a.scissor.set(0,0,T,E),a.scissorTest=!0;let O=2/(p-g),k=2/(v-_);xp.set(O,0,0,-(p+g)/(p-g),0,k,0,-(v+_)/(v-_),0,0,1,0,0,0,0,1),c.projectionMatrix.premultiply(xp),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),vp.makeScale(T/a.width,E/a.height,1),o.copy(vp).multiply(T1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse).multiply(i.matrixWorld),Io.setFromNormalAndCoplanarPoint(Ar,Er).applyMatrix4(c.matrixWorldInverse),Di.set(Io.normal.x,Io.normal.y,Io.normal.z,Io.constant);let V=c.projectionMatrix.elements;gp.set((Math.sign(Di.x)+V[8])/V[0],(Math.sign(Di.y)+V[9])/V[5],-1,(1+V[10])/V[14]),Di.multiplyScalar(2/Di.dot(gp)),V[2]=Di.x,V[6]=Di.y,V[10]=Di.z+1-t,V[14]=Di.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),i.visible=!1;let I=u.getRenderTarget(),H=u.xr.enabled;return u.xr.enabled=!1,u.setRenderTarget(a),u.state.buffers.depth.setMask(!0),u.autoClear===!1&&u.clear(),u.render(d,c),u.xr.enabled=H,u.setRenderTarget(I),f.viewport!==void 0&&u.state.viewport(f.viewport),i.visible=!0,i.lastDrawn=performance.now(),!0},i.release=()=>{a.width>1&&(a.setSize(1,1),a.dispose())},i.getRenderTarget=()=>a,i}var Lc=class extends si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new ju(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ai.extractUrlBase(e);o=Ai.resolveURL(l,this.path)}else o=Ai.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new lr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Tp){try{o[ct.KHR_BINARY_GLTF]=new Zu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:o[u]=new Lu;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ku(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[u]=new $u;break;case ct.KHR_MESH_QUANTIZATION:o[u]=new Ju;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function A1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Pu=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],zt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ln(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ho(h),l.distance=u;break;case"spot":l=new uo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Lu=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],zt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},Du=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(r)}},Nu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],zt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],zt),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Vu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],zt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Xu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},qu=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Yu=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},ju=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==On.TRIANGLES&&l.mode!==On.TRIANGLE_STRIP&&l.mode!==On.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new De,g=new P,p=new ht,_=new P(1,1,1),v=new gn(m.geometry,m.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,x.compose(g,p,_));for(let y in c)if(y==="_COLOR_0"){let S=c[y];v.instanceColor=new qi(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);ft.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Tp="glTF",Po=12,bp={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Po),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Po,r=new DataView(e,Po),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===bp.JSON){let l=new Uint8Array(e,Po+o,a);this.content=n.decode(l)}else if(c===bp.BIN){let l=Po+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ku=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=eh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=eh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Cr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,zt,d)})})}},$u=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ju=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Dc=class extends Mi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,_=1-g,v=p-d+u;for(let y=0;y!==a;y++){let S=o[x+y+a],M=o[x+y+c]*h,T=o[m+y+a],E=o[m+y]*h;r[y]=_*S+v*M+g*T+p*E}return r}},E1=new ht,Qu=class extends Dc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return E1.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mp={9728:Bt,9729:Et,9984:Va,9985:ur,9986:ys,9987:an},wp={33071:Pn,33648:$s,10497:$n},Cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},C1={CUBICSPLINE:void 0,LINEAR:us,STEP:ls},Ru={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function R1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xn})),s.DefaultMaterial}function Cs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function I1(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function P1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L1(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Iu(t.attributes):e=s.indices+":"+Iu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Iu(s.targets[n]);return e}function Iu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function th(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function D1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var U1=new De,nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ps(this.options.manager):this.textureLoader=new po(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Cs(r,a,i),ci(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ai.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Cu[i.type],a=Cr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ke(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Cu[i.type],l=Cr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(_);v||(x=new l(a,p*f,i.count*f/h),v=new Hi(x,f/h),t.cache.add(_,v)),g=new Wi(v,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new ke(x,c,m);if(i.sparse!==void 0){let p=Cu.SCALAR,_=Cr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new _(o[1],v,i.sparse.count*p),M=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new ke(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,E=S.length;T<E;T++){let b=S[T];if(g.setX(b,M[T*c]),c>=2&&g.setY(b,M[T*c+1]),c>=3&&g.setZ(b,M[T*c+2]),c>=4&&g.setW(b,M[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Mp[d.magFilter]||Et,h.minFilter=Mp[d.minFilter]||an,h.wrapS=wp[d.wrapS]||$n,h.wrapT=wp[d.wrapT]||$n,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Bt&&h.minFilter!==Et,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Ct(x);g.needsUpdate=!0,d(g)}),t.load(Ai.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ci(u,o),u.userData.mimeType=o.mimeType||D1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Yi,Jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ei,Jt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Dt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let u=i[ct.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],zt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mt);let h=r.alphaMode||Ru.OPAQUE;if(h===Ru.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ru.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Yt){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],zt)}return r.emissiveTexture!==void 0&&o!==Yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,xt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ci(u,r),t.associations.set(u,{materials:e}),r.extensions&&Cs(i,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Sp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=L1(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Sp(new et,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?R1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,_=l[f];if(g.mode===On.TRIANGLES||g.mode===On.TRIANGLE_STRIP||g.mode===On.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Kr(x,_):new Xe(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===On.TRIANGLE_STRIP?p.geometry=yu(p.geometry,Mo):g.mode===On.TRIANGLE_FAN&&(p.geometry=yu(p.geometry,mr));else if(g.mode===On.LINES)p=new _i(x,_);else if(g.mode===On.LINE_STRIP)p=new fs(x,_);else if(g.mode===On.LINE_LOOP)p=new Jr(x,_);else if(g.mode===On.POINTS)p=new rn(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&P1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ci(p,r),g.extensions&&Cs(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Cs(i,u[0],r),u[0];let d=new Lt;r.extensions&&Cs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new bt(tt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ti(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new De;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new $r(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let v=0,y=d.length;v<y;v++){let S=d[v],M=f[v],T=m[v],E=x[v],b=g[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let w=n._createAnimationTracks(S,M,T,E,b);if(w)for(let R=0;R<w.length;R++)p.push(w[R])}let _=new co(r,void 0,p);return ci(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,U1)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new cr:l.length>1?h=new Lt:l.length===1?h=l[0]:h=new ft,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ci(h,r),r.extensions&&Cs(n,h,r),r.matrix!==void 0){let u=new De;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Lt;n.name&&(r.name=i.createUniqueName(n.name)),ci(r,n),n.extensions&&Cs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Jt||d instanceof Ct)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];$i[r.path]===$i.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch($i[r.path]){case $i.weights:l=ti;break;case $i.rotation:l=ni;break;case $i.translation:case $i.scale:l=ii;break;default:n.itemSize===1?l=ti:l=ii;break}let h=i.interpolation!==void 0?C1[i.interpolation]:us,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+$i[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=th(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ni?Qu:Dc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function N1(s,e,t){let n=e.attributes,i=new We;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=th(Cr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=th(Cr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new rt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Sp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=eh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ut.workingColorSpace!==zt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),ci(s,e),N1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?I1(s,e.targets,t):s})}function Ap(s,e,t,n){let i=new Lt;i.visible=!1,s.add(i);let r=new ms(16774113,10192760,2.1),o=new Ln(16773852,1.7);o.position.set(-2,4,-3),s.add(r,o);let a;new Lc().load("./assets/flying_benson.glb",u=>{i.add(u.scene),i.scale.setScalar(1.14);let d=u.scene.getObjectByName("benson_body");if(d?.isMesh){let f=d.geometry.attributes.position;a={pos:f,rest:f.array.slice()}}});let c=!1,l=[];for(let[u,d]of e){if(!u.startsWith("mirror:"))continue;let f=d.children[0],m=f.geometry.clone(),x=new P().fromBufferAttribute(m.attributes.normal,1).normalize();u==="mirror:knife"&&x.set(-.5,.078,-Math.sqrt(.75)).normalize(),u==="mirror:bed"&&x.set(1,0,0);let g=new ht().setFromUnitVectors(new P(0,0,1),x),p=new P().fromBufferAttribute(m.attributes.position,0).add(f.position).projectOnVector(x),_=f.position.clone().sub(p);m.translate(..._.toArray()).applyQuaternion(g.clone().invert());let v=_p(m,{color:12303807,clipBias:2e-4,samples:n?0:4});v.material.side=Mt,v.position.copy(p),v.quaternion.copy(g),f.visible=!1,d.add(v),v.onBeforeRender=(y,S,M)=>{if(!(c||M!==t)){c=!0,i.position.copy(M.position),i.position.y+=.019*Math.sin(performance.now()*.0035)-.043,i.rotation.set(.25*M.rotation.x,M.rotation.y,M.rotation.z,"YXZ");for(let T of l)T.mirror.visible=!1;i.visible=!0,v.draw(y,S,M,(n?.75:1)*h.quality,n?1280:2048),i.visible=!1;for(let T of l)T.mirror.visible=!0;c=!1}},l.push({face:f,mirror:v})}let h={quality:1};return h.illuminate=(u,d)=>{r.intensity=.055+1.05*u+Number(d),o.intensity=.027+.9*u+.81*Number(d)},h.tick=()=>{let u=performance.now();if(a&&l.some(d=>u-d.mirror.lastDrawn<500)){let{pos:d,rest:f}=a;for(let m=0;m<d.count;m++){let x=m*3,g=Math.max(0,Math.abs(f[x])-.04);g>0&&d.setY(m,f[x+1]+g*.35*Math.sin(u*.008))}d.needsUpdate=!0}for(let{mirror:d}of l)u-d.lastDrawn>4e3&&d.release()},h}var Ep=new P,F1=new ht,Cp=new P,Uc=class extends ft{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var li=new De,O1=new De,Nc=class{constructor(e={}){let t=this,n,i,r,o,a={camera:{style:""},objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c;let l=document.createElement("div");l.style.transformOrigin="0 0",l.style.pointerEvents="none",c.appendChild(l);let h=document.createElement("div");h.style.transformStyle="preserve-3d",l.appendChild(h),this.getSize=function(){return{width:n,height:i}},this.render=function(g,p){let _=p.projectionMatrix.elements[5]*o;p.view&&p.view.enabled?(l.style.transform=`translate( ${-p.view.offsetX*(n/p.view.width)}px, ${-p.view.offsetY*(i/p.view.height)}px )`,l.style.transform+=`scale( ${p.view.fullWidth/p.view.width}, ${p.view.fullHeight/p.view.height} )`):l.style.transform="",g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),p.parent===null&&p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld();let v,y;p.isOrthographicCamera&&(v=-(p.right+p.left)/2,y=(p.top+p.bottom)/2);let S=p.view&&p.view.enabled?p.view.height/p.view.fullHeight:1,M=p.isOrthographicCamera?`scale( ${S} )scale(`+_+")translate("+u(v)+"px,"+u(y)+"px)"+d(p.matrixWorldInverse):`scale( ${S} )translateZ(`+_+"px)"+d(p.matrixWorldInverse),E=(p.isPerspectiveCamera?"perspective("+_+"px) ":"")+M+"translate("+r+"px,"+o+"px)";a.camera.style!==E&&(h.style.transform=E,a.camera.style=E),x(g,g,p,M)},this.setSize=function(g,p){n=g,i=p,r=n/2,o=i/2,c.style.width=g+"px",c.style.height=p+"px",l.style.width=g+"px",l.style.height=p+"px",h.style.width=g+"px",h.style.height=p+"px"};function u(g){return Math.abs(g)<1e-10?0:g}function d(g){let p=g.elements;return"matrix3d("+u(p[0])+","+u(-p[1])+","+u(p[2])+","+u(p[3])+","+u(p[4])+","+u(-p[5])+","+u(p[6])+","+u(p[7])+","+u(p[8])+","+u(-p[9])+","+u(p[10])+","+u(p[11])+","+u(p[12])+","+u(-p[13])+","+u(p[14])+","+u(p[15])+")"}function f(g){let p=g.elements;return"translate(-50%,-50%)"+("matrix3d("+u(p[0])+","+u(p[1])+","+u(p[2])+","+u(p[3])+","+u(-p[4])+","+u(-p[5])+","+u(-p[6])+","+u(-p[7])+","+u(p[8])+","+u(p[9])+","+u(p[10])+","+u(p[11])+","+u(p[12])+","+u(p[13])+","+u(p[14])+","+u(p[15])+")")}function m(g){g.isCSS3DObject&&(g.element.style.display="none");for(let p=0,_=g.children.length;p<_;p++)m(g.children[p])}function x(g,p,_,v){if(g.visible===!1){m(g);return}if(g.isCSS3DObject){let y=g.layers.test(_.layers)===!0,S=g.element;if(S.style.display=y===!0?"":"none",y===!0){g.onBeforeRender(t,p,_);let M;g.isCSS3DSprite?(li.copy(_.matrixWorldInverse),li.transpose(),g.rotation2D!==0&&li.multiply(O1.makeRotationZ(g.rotation2D)),g.matrixWorld.decompose(Ep,F1,Cp),li.setPosition(Ep),li.scale(Cp),li.elements[3]=0,li.elements[7]=0,li.elements[11]=0,li.elements[15]=1,M=f(li)):M=f(g.matrixWorld);let T=a.objects.get(g);if(T===void 0||T.style!==M){S.style.transform=M;let E={style:M};a.objects.set(g,E)}S.parentNode!==h&&h.appendChild(S),g.onAfterRender(t,p,_)}}for(let y=0,S=g.children.length;y<S;y++)x(g.children[y],p,_,v)}}};var Oc=new P(.011,.175,.216),B1=s=>.064+s.day.value*.58+s.dusk.value*.17+.3;function Rr(s,e){let t=s.onBeforeCompile;s.onBeforeCompile=(i,r)=>{t?.call(s,i,r);for(let o of["floodMap","floodGrid","submerged","day","dusk","time"])i.uniforms[o]=e[o];i.vertexShader=i.vertexShader.replace("void main() {",`varying vec3 vWater;
void main() {`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWater=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("void main() {",`varying vec3 vWater;
uniform sampler2D floodMap;uniform vec4 floodGrid;uniform float submerged,day,dusk,time;
void main() {`).replace("#include <opaque_fragment>",`if(floodGrid.w>.5){
  ivec2 cell=ivec2((vWater.xz-floodGrid.xy)*floodGrid.z+.5);
  float h=texelFetch(floodMap,clamp(cell,ivec2(0),textureSize(floodMap,0)-1),0).r;
  float under=smoothstep(0.,.031,max(0.,h-vWater.y));
  if(under>0.){
    vec2 ca=vWater.xz*10.+vWater.y*vec2(4.,8.)+time*.61;
    ca+=.64*sin(ca.yx*1.83+vec2(time*.97,-time*.74));
    float folds=sin(ca.x)+sin(ca.y)+.43*cos(dot(ca,vec2(1.2,-1.3))+time);
    outgoingLight*=mix(vec3(1.),vec3(.64,.91,.97)+exp(-abs(folds)*7.)*vec3(.3,.57,.55),under);
  }
  float scatter=submerged*(1.-exp(-length(vWater-cameraPosition)*.42));
  vec3 tint=vec3(${Oc.toArray().join(",")})*(.064+day*.58+dusk*.17+.3);
  outgoingLight=mix(outgoingLight*mix(vec3(1.),vec3(.48,.84,.96),submerged),tint,scatter);
}
#include <opaque_fragment>`)};let n=String(t||"");s.customProgramCacheKey=()=>"underwater"+n,s.needsUpdate=!0}var Rp=new Re,Fc=new P,Ip=s=>`rgb(${Math.round(s.r*255)},${Math.round(s.g*255)},${Math.round(s.b*255)})`;function Pp(s,e,t,n,i={}){let r=!!e?.wet,o=0;if(r){let l=e.sample(t.x,t.z,{});l?.level!==void 0&&(o=tt.smoothstep(l.level-t.y,0,.031))}let a=r?s.submerged.value:0;Fc.set(1,1,1).lerp(new P(.64,.91,.97),o).multiply(new P(1,1,1).lerp(new P(.48,.84,.96),a)),i.multiply=Ip(Rp.setRGB(Fc.x,Fc.y,Fc.z,zt).convertLinearToSRGB());let c=B1(s);return i.haze=Ip(Rp.setRGB(Oc.x*c,Oc.y*c,Oc.z*c).convertLinearToSRGB()),i.opacity=a*(1-Math.exp(-n.distanceTo(t)*.42)),i.active=o>0||a>0,i}var z1=/(^|\.)bensonperry\.com$|^127\.0\.0\.1$/.test(location.hostname)?new URL("/",location.href).href:"https://bensonperry.com/",k1=6,Lo=2,Dp=s=>`${s}.xyz*=max(.5,1.-.1/length(${s}.xyz));`;function ih(s){s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+Dp("mvPosition")+"gl_Position=projectionMatrix*mvPosition;")},s.needsUpdate=!0}var V1=new Je({vertexShader:"void main(){vec4 p=modelViewMatrix*vec4(position,1.);"+Dp("p")+"gl_Position=projectionMatrix*p;}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}",blending:Dn});function G1(s){s.updateWorldMatrix(!0,!1);let e=s.geometry.attributes.position,t=s.geometry.attributes.uv,n=[[0,0],[1,0],[0,1]].map(()=>new P),i=[1e9,1e9,1e9],r=new P;for(let g=0;g<e.count;g++){r.fromBufferAttribute(e,g).applyMatrix4(s.matrixWorld);let p=t.getX(g),_=t.getY(g);[[0,0],[1,0],[0,1]].forEach(([v,y],S)=>{let M=Math.hypot(p-v,_-y);M<i[S]&&(i[S]=M,n[S].copy(r))})}let[o,a,c]=n,l=a.clone().sub(o),h=c.clone().sub(o),u=l.length(),d=h.length();l.normalize(),h.normalize();let f=new P().crossVectors(l,h).normalize(),m=o.clone().addScaledVector(l,u/2).addScaledVector(h,d/2),x=new De().makeBasis(l,h,f);return{center:m,normal:f,width:u,height:d,quaternion:new ht().setFromRotationMatrix(x),sphere:s.geometry.boundingSphere.clone().applyMatrix4(s.matrixWorld)}}var H1="(min-width: 0px)",W1="(max-width: 1px)";function Lp(s){let e=s?.mediaText;!e||!/prefers-color-scheme/.test(e)||(s.mediaText=e.replace(/\(\s*prefers-color-scheme\s*:\s*dark\s*\)/g,H1).replace(/\(\s*prefers-color-scheme\s*:\s*light\s*\)/g,W1))}function X1(s){if(!s)return;let e=s.documentElement,t=new Set,n=new Set;e.style.colorScheme="dark";let i=r=>{for(let o of r){o.media&&Lp(o.media);let a=o.selectorText||"";for(let[,c]of a.matchAll(/\.(dark(?:-mode|-theme)?|theme-dark)\b/g))t.add(c);for(let[,c]of a.matchAll(/\[(data-(?:theme|mode|color-scheme|bs-theme))\s*=\s*["']?dark["']?\]/g))n.add(c);o.cssRules&&i(o.cssRules)}};for(let r of s.styleSheets){Lp(r.media);try{i(r.cssRules)}catch{}}for(let r of[e,s.body])if(r){for(let o of t)r.classList.add(o);for(let o of n)r.setAttribute(o,"dark")}}function Up(s,e,t,n){let i=new Nc,r=i.domElement;r.id="sites",r.setAttribute("aria-hidden","true"),document.body.prepend(r);let o=new mn,a=new Qn,c=new De,l=new P,h=[];window.top!==window&&(e=[]);for(let[v,y]of e){let S=s.get(v)?.children.find(k=>k.isMesh);if(!S)continue;ih(S.material),t&&Rr(S.material,t);let M=G1(S),T=y,E=Math.round(y*M.height/M.width),b=Math.round(T*Lo*.06),w=document.createElement("div");w.className="site",w.style.cssText=`width:${T*Lo+2*b}px;height:${E*Lo+2*b}px;padding:${b}px`;let R=document.createElement("i"),N=document.createElement("i");R.className="tint",N.className="haze",w.append(R,N);let O=new Uc(w);O.position.copy(M.center),O.quaternion.copy(M.quaternion),O.scale.setScalar(M.width/(T*Lo)),O.visible=!1,o.add(O),h.push({name:v,mesh:S,f:M,w:T,h:E,box:w,object:O,tint:R,haze:N,look:"",iframe:null,ready:!1,shown:!1,material:null})}function u(v){let y=document.createElement("iframe");y.title="bensonperry.com",y.tabIndex=-1,y.width=v.w,y.height=v.h,y.style.zoom=Lo,y.onload=()=>{try{X1(y.contentDocument)}catch{}v.ready=!0},y.src=z1,v.box.append(y),v.iframe=y,v.box.style.display="none",r.querySelector("[style*=preserve-3d]").append(v.box)}function d(v){let y=h.find(S=>S.name===v);if(!y?.ready)return null;try{return{s:y,doc:y.iframe.contentDocument}}catch{return null}}function f(v,y){let S=d(v);if(!S?.doc||!y)return null;let{s:M,doc:T}=S,E=T.elementFromPoint(y.x*M.w,(1-y.y)*M.h);return E&&{el:E,doc:T,s:M}}let m=!1,x=0,g=0,p={};function _(v,y){Pp(t,n?.(),v.f.center,y,p);let S=p.active?p.multiply+p.haze+p.opacity.toFixed(3):"";S!==v.look&&(v.look=S,v.tint.style.background=p.active?p.multiply:"",v.haze.style.background=p.active?p.haze:"",v.haze.style.opacity=p.active?p.opacity:0)}return{link(v,y){let S=f(v,y);return S?!!S.el.closest("a[href],button,[onclick],[role=button],summary,label"):null},click(v,y){let S=f(v,y);if(!S)return!1;let M=S.el.closest("a[href]"),T=M&&M.hash&&M.pathname===S.doc.location.pathname&&M.origin===S.doc.location.origin;return M&&!T&&/^(https?:|mailto:)/.test(M.href)?window.open(M.href,"_blank","noopener,noreferrer"):S.el.click(),!0},scroll(v,y,S,M){let T=f(v,y);if(!T)return!1;let E=T.el;for(;E&&E!==T.doc.documentElement;){let b=T.doc.defaultView.getComputedStyle(E);if(/(auto|scroll)/.test(b.overflowY+b.overflowX)&&(E.scrollHeight>E.clientHeight+1||E.scrollWidth>E.clientWidth+1))break;E=E.parentElement}return(E&&E!==T.doc.documentElement?E:T.doc.scrollingElement)?.scrollBy(S,M),!0},render(v,y,S){c.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),a.setFromProjectionMatrix(c);let M=!1;for(let T of h){l.subVectors(v.position,T.f.center);let E=y&&l.length()<k1&&l.dot(T.f.normal)>.04;E&&!T.iframe&&u(T);let b=T.mesh.visible;for(let w=T.mesh.parent;w&&b;w=w.parent)b=w.visible;T.shown=E&&T.ready&&b&&a.intersectsSphere(T.f.sphere),T.object.visible!==T.shown&&(T.object.visible=T.shown),T.shown&&(T.material=T.mesh.material,T.mesh.material=V1,M=!0,t&&_(T,v.position))}(M||m)&&(r.style.visibility=M?"visible":"hidden",(x!==innerWidth||g!==innerHeight)&&i.setSize(x=innerWidth,g=innerHeight),i.render(o,v)),m=M,S();for(let T of h)T.shown&&(T.mesh.material=T.material)}}}var Rs=[24,10,10],Bc=760,q1=560,Y1=11,sh=(s,e,t)=>s+Rs[0]*(e+Rs[1]*t),Np=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Fp=["#d8342c","#2f7de1","#2fb65a","#e8c22e","#e7e9ee","#18b8c4","#c844c9","#ef7a24"];function Op(s,e){let t=new Wt(1024,454,{samples:4});t.texture.colorSpace=xt,t.texture.anisotropy=4;let n=new Yt({map:t.texture,toneMapped:!1});ih(n),Rr(n,e);let i=s.get("monitor");i?.traverse(K=>{K.isMesh&&(K.material=n)});let r=i?new We().setFromObject(i).getCenter(new P):new P,o=new mn;o.background=new Re(0);let a=new bt(38,1024/454,.5,80);a.position.set(0,.8,21),a.lookAt(0,0,0),o.add(new fo(16777215,.5));let c=new Ln(16777215,2.6);c.position.set(4,7,9);let l=new Ln(12110079,.7);l.position.set(-6,-3,4),o.add(c,l);let h=new ro({color:16777215,specular:10132122,shininess:70}),u=new gn(new An(.24,.24,1,16,1,!0),h,Bc),d=new gn(new bi(.34,18,12),h,Bc);for(let K of[u,d])K.count=0,K.frustumCulled=!1,o.add(K);u.setColorAt(0,new Re),d.setColorAt(0,new Re);let f=new Set,m=new De,x=new ht,g=new P(0,1,0),p=new P,_=new P,v=new P,y=new P,S=new P,M=new Re,T=null,E=0,b=-1,w=0,R=!1,N=(K,re)=>re.set(K[0]-(Rs[0]-1)/2,K[1]-(Rs[1]-1)/2,K[2]-(Rs[2]-1)/2),O=K=>K.every((re,ee)=>re>=0&&re<Rs[ee]),k=K=>O(K)&&!f.has(sh(...K)),V=(K,re)=>[K[0]+re[0],K[1]+re[1],K[2]+re[2]];function I(K){d.count>=Bc||(N(K,p),d.setMatrixAt(d.count,m.compose(p,x.identity(),S.set(1,1,1))),d.setColorAt(d.count,M),d.count++,d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0)}function H(K,re,ee,ue){N(re,p),N(ee,_),y.subVectors(_,p),v.copy(p).addScaledVector(y,ue/2),x.setFromUnitVectors(g,y.normalize()),u.setMatrixAt(K,m.compose(v,x,S.set(1,ue,1))),u.instanceMatrix.needsUpdate=!0}function L(){for(let K=0;K<60;K++){let re=Rs.map(ue=>Math.floor(Math.random()*ue));if(!k(re))continue;let ee=Np.filter(ue=>k(V(re,ue)));if(ee.length)return M.set(Fp[Math.floor(Math.random()*Fp.length)]),f.add(sh(...re)),I(re),T={cell:re,dir:ee[Math.floor(Math.random()*ee.length)],run:0,life:25+Math.floor(Math.random()*45)},!0}return!1}function F(){f.clear(),u.count=d.count=0,T=null,E=0,w=0,R=!1}function z(){let K=V(T.cell,T.dir);if(f.add(sh(...K)),T.cell=K,T.run++,--T.life<=0){I(K),T=null;return}let re=k(V(K,T.dir)),ee=Np.filter(ue=>ue[0]*T.dir[0]+ue[1]*T.dir[1]+ue[2]*T.dir[2]===0&&k(V(K,ue)));if(!(re&&(T.run<2||Math.random()>.28||!ee.length))){if(!ee.length){I(K),T=null;return}I(K),T.dir=ee[Math.floor(Math.random()*ee.length)],T.run=0}}function j(K){if(w>0){w-=K,w<=0&&F();return}if(!T&&(u.count>=q1||!L())){w=1.6;return}for(E+=K*Y1;E>=1&&T;)if(E-=1,H(u.count,T.cell,V(T.cell,T.dir),1),u.setColorAt(u.count,M),u.instanceColor.needsUpdate=!0,u.count++,z(),!T||u.count>=Bc-1){E=0;break}R=!!T,T&&(H(u.count,T.cell,V(T.cell,T.dir),Math.max(E,.001)),u.setColorAt(u.count,M),u.instanceColor.needsUpdate=!0,u.count++)}return{power(K){n.color.set(K?16777215:0)},restart:F,render(K,re,ee,ue){if(!i||!ue||re.distanceTo(r)>7||re.z<r.z||(b<0&&(b=ee),ee-b<1/31))return;let $=Math.min(.1,ee-b);b=ee,R&&(u.count--,R=!1),j($);let q=K.getRenderTarget();K.setRenderTarget(t),K.render(o,a),K.setRenderTarget(q)}}}var oh="https://bensonperry.com/",Bp=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit",hour12:!0});function zp(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d")}function en(s,e,t,n,i,r,o){s.font=i,s.fillStyle=r;let a=String(e||"");if(o&&s.measureText(a).width>o){for(;a&&s.measureText(a+"\u2026").width>o;)a=a.slice(0,-1);a+="\u2026"}return s.fillText(a,t,n),s.measureText(a).width}function Vc(s,e,t,n){let i=zp(t,n),r=new ds(i.canvas);r.colorSpace=xt,r.anisotropy=4;let o=new Yt({map:r,toneMapped:!1});return s.get(e)?.traverse(a=>{a.isMesh&&(a.material=o)}),{ctx:i,material:o,refresh(){r.needsUpdate=!0},power(a){o.color.set(a?16777215:0)}}}async function kc(s,e=!1){let t=await fetch(new URL(s,oh),{cache:"no-cache",signal:AbortSignal.timeout(12e3)});if(!t.ok)throw new Error(String(t.status));return e?t.text():t.json()}async function rh(s){if(!/^data:image\/(jpeg|png|webp);base64,/.test(s))return null;let e=new Image;e.src=s;try{return await e.decode(),e}catch{return null}}async function j1(s){let e=new Image;e.crossOrigin="anonymous",e.src=s;try{return await e.decode(),e}catch{return null}}var zc=new Map;function Z1(s){if(!/^https:\/\/open\.spotify\.com\//.test(s||""))return Promise.resolve(null);if(!zc.has(s)){let e="https://open.spotify.com/oembed?url="+encodeURIComponent(s);zc.set(s,fetch(e,{signal:AbortSignal.timeout(12e3)}).then(t=>t.ok?t.json():null).then(t=>t?.thumbnail_url?j1(t.thumbnail_url.replace("ab67616d00001e02","ab67616d0000b273")):null).catch(()=>null).then(t=>(t||zc.delete(s),t)))}return zc.get(s)}async function K1(){let s=document.createElement("template");s.innerHTML=await kc("/",!0);let e=r=>Array.from(s.content.querySelectorAll(r)),t=r=>e(r).map(o=>{let a=o.textContent.trim(),c=o.getAttribute("href"),l=new URL(c,oh);return l.pathname.startsWith("/cdn-cgi/l/email-protection")&&(l.href="mailto:benson.perry@gmail.com"),{label:a,href:l.href}}).filter(o=>/^(https:|mailto:)/.test(o.href)),n=r=>Promise.all(e(r+" .album-wrap").slice(0,5).map(async o=>({href:o.getAttribute("href"),title:o.querySelector("img")?.alt,artist:o.querySelector(".album-tip span:last-child")?.textContent,cover:await rh(o.querySelector("img")?.getAttribute("src"))}))),i=new Map;return await Promise.all(e("#league-recent img").map(async r=>{i.set(r.alt,await rh(r.getAttribute("src")))})),{nav:t("header nav a"),projects:t(".project-name a"),thoughts:t(".thoughts-section li a"),recent:await n("#spotify-recent"),repeat:await n("#spotify-top"),champions:i}}function $1(s,e,t){let n=s.createLinearGradient(0,0,110,675);n.addColorStop(0,"#19372e"),n.addColorStop(.55,"#111815"),n.addColorStop(1,"#080a0a"),s.fillStyle=n,s.fillRect(0,0,1200,675),s.fillStyle="#47da83",s.beginPath(),s.arc(65,49,21,0,Math.PI*2),s.fill(),s.strokeStyle="#122d22",s.lineWidth=3;for(let i=0;i<3;i++){let r=43+i*7;s.beginPath(),s.moveTo(51+i*2,r),s.quadraticCurveTo(67,r-5,79-i*2,r+3),s.stroke()}en(s,t?.app==="spotify"?"listening \xB7 spotify":"recent listens \xB7 spotify",100,60,"bold 34px Arial","#f7f9f7"),en(s,"on repeat",45,383,"bold 32px Arial","#f7f9f7");for(let[i,r]of[[88,e.recent],[408,e.repeat]])r.forEach((o,a)=>{let c=45+a*230;o.cover&&s.drawImage(o.cover,c,i,183,183),en(s,o.title,c,i+209,"bold 21px Arial","#ffffff",212),en(s,o.artist,c,i+233,"18px Arial","#bac4c0",217)})}function J1(s,e,t){s.fillStyle="#091322",s.fillRect(0,0,1200,675),en(s,"recent games",45,62,"bold 37px Georgia","#efc877"),en(s,"league of legends",836,61,"bold 34px Georgia","#f5ede4");let n=Math.max(1,...e.map(i=>i.damage||0));e.forEach((i,r)=>{let o=91+r*112,a=i.win?"#77ddcf":"#ed9388";s.fillStyle=i.win?"#102c34":"#30212b",s.fillRect(42,o,1116,102);let c=t.get(i.champion);c&&s.drawImage(c,55,o+10,82,82),en(s,i.champion,160,o+44,"bold 29px Georgia","#f8ede2",275),en(s,i.queue,160,o+77,"22px Arial","#a7bac9",275),en(s,i.win?"win":"loss",450,o+44,"bold 27px Arial",a),en(s,i.minutes+" min",450,o+77,"20px Arial","#a7bac9"),en(s,[i.kills,i.deaths,i.assists].join(" / "),626,o+62,"bold 29px monospace","#f8ede2"),en(s,Number(i.damage).toLocaleString("en-US")+" damage",901,o+46,"22px Arial","#e8e7e2"),s.fillStyle=a,s.fillRect(901,o+64,216*i.damage/n,7)})}function Q1(s){let e=Vc(s,"tv",1200,675),t=["spotify","league","fireplace","off"],n=document.createElement("video");n.muted=n.loop=n.playsInline=!0,n.preload="none",n.src="./assets/fireplace.mp4";let i=new Qr(n);i.colorSpace=xt;let r=e.material.map,o=0,a=!1;function c(){a||t[o]==="fireplace"?n.play().catch(()=>{}):n.pause()}return{fire:i,project(l){a=l,c()},mode:()=>t[o],next(){o=(o+1)%t.length;let l=t[o]==="fireplace";e.material.map=l?i:r,e.material.needsUpdate=!0,c()},draw(l,h,u){t[o]!=="fireplace"&&(t[o]==="spotify"&&$1(e.ctx,l,u),t[o]==="league"&&J1(e.ctx,h,l.champions),t[o]==="off"&&(e.ctx.fillStyle="#060809",e.ctx.fillRect(0,0,1200,675)),e.refresh())}}}function e_(s){let e=Vc(s,"tidbyt",320,160),t=zp(64,32),n=e.ctx,i={ocean:"#17579b",ember:"#af3918",aurora:"#0b925f",lavender:"#9262db",forest:"#36732a",mono:"#6a707b",sunset:"#c53553"},r=Object.keys(i),o,a=0,c=.9;return{async poll(){let l=await kc("https://apt-tidbyt-live.bensonperry.workers.dev/latest");if(!l.ok)return;let h=await rh("data:image/png;base64,"+l.fgPngBase64);h&&(o=h);let u=l.styles?.filter(d=>Object.hasOwn(i,d));return u?.length&&(r=u),c=Math.max(.35,Math.min(1,(l.brightness||90)/100)),l.presence},next(){a++},draw(l){let h=r[(Math.floor(Date.now()/15e3)+a)%r.length],u=31+18*Math.sin(.65*l),d=16+12*Math.cos(.41*l),f=t.createRadialGradient(u,d,0,u,d,39);f.addColorStop(0,i[h]),f.addColorStop(1,"#030815"),t.fillStyle=f,t.fillRect(0,0,64,32),o?(t.globalCompositeOperation="screen",t.drawImage(o,0,0,64,32),t.globalCompositeOperation="source-over"):en(t,Bp.format(new Date),2,20,"bold 11px monospace","white",61),n.fillStyle="#030406",n.fillRect(0,0,320,160),n.imageSmoothingEnabled=!1,n.globalAlpha=c,n.drawImage(t.canvas,0,0,320,160),n.globalAlpha=1;for(let m=0;m<320;m+=5)n.fillRect(m,0,1,160);for(let m=0;m<160;m+=5)n.fillRect(0,m,320,1);e.refresh()}}}function t_(s,e){let t=Bp.format(e).split(" ")[0].padStart(5),n=s.ctx;n.fillStyle="#06090c",n.fillRect(0,0,256,106);let i=[63,6,91,79,102,109,125,7,127,111],r="#b5e9ff";n.fillStyle=r,n.shadowBlur=8,n.shadowColor="#55adff";for(let o=0;o<t.length;o++){let a=[17,67,124,148,198][o],c=t[o];c===":"?e.getSeconds()%2===0&&(n.fillRect(a,35,8,8),n.fillRect(a,62,8,8)):[[4,0,33,6],[36,5,6,32],[36,42,6,32],[4,73,33,6],[0,42,6,32],[0,5,6,32],[4,36,33,6]].forEach(([h,u,d,f],m)=>{i[c]&1<<m&&n.fillRect(a+h,13+u,d,f)})}s.refresh()}function n_(s){let e=Vc(s,"portraitMonitor",480,832),t=e.ctx,n=`import * as THREE from 'three'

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

requestAnimationFrame(frame)`;return t.fillStyle="#171a24",t.fillRect(0,0,480,832),en(t,"apartment.js",24,31,"bold 16px monospace","#d5e5fb"),n.split(`
`).forEach((i,r)=>{let o=68+r*22;en(t,String(r+1),19,o,"15px monospace","#636f82");let a=56;for(let c of i.split(/(\b\w+\b)/)){let l="#becbda";/^(import|from|const|function|for|if|of|new)$/.test(c)?l="#dda1f3":/^[A-Z]/.test(c)?l="#66d6d4":/^\d+$/.test(c)?l="#fac68f":i.includes(c+"(")&&(l="#84b8f6"),a+=en(t,c,a,o,"16px monospace",l)}}),e.refresh(),e}function kp(s,e,t){let n=Q1(s),i=Op(s,e),r=n_(s),o=e_(s),a=Vc(s,"ovenClock",256,106),c=Up(s,[["portraitMonitor",460]],e,t);if(e){let v=new Set;for(let y of["tv","tidbyt","ovenClock"])s.get(y)?.traverse(S=>{S.isMesh&&!v.has(S.material)&&(v.add(S.material),Rr(S.material,e))})}let l={recent:[],repeat:[],nav:[],projects:[],thoughts:[],champions:new Map},h=[],u,d=!0,f=0,m=0,x=0,g=-1,p=()=>n.draw(l,h,u);function _(){K1().then(v=>{if(!v.projects.length&&!v.recent.length)return;l=v,p();let y=[...v.recent,...v.repeat];Promise.all(y.map(async S=>{let M=await Z1(S.href);M&&(S.cover=M)})).then(()=>{l===v&&p()})}).catch(()=>{}),Promise.allSettled([kc("/league-history.json"),kc("/league-client-history.json")]).then(([v,y])=>{let S=[...v.value?.recent||[],...y.value?.games||[]];if(!S.length)return;let M=new Map(S.map(T=>[String(T.gameId),T]));h=Array.from(M.values()).sort((T,E)=>E.startedAt-T.startedAt).slice(0,5),p()})}return p(),{getMode:n.mode,fire:n.fire,project:n.project,sites:c,getPresence:()=>u,draw(v,y,S){i.render(v,y.position,S,d)},setMonitors(v){d=v,i.power(v),r.power(v)},activate(v,y){switch(v){case"tv":case"remote":return n.next(),p(),!0;case"tidbyt":return o.next(),x=0,!0;case"monitor":return!d||!y?!1:(i.restart(),!0);case"portraitMonitor":return!d||!y?!1:(c.click(v,y)||window.open(oh,"_blank","noopener,noreferrer"),!0);default:return!1}},update(v,y=0){v>=f&&(f=v+60,_()),v>=m&&(m=v+30,o.poll().then(S=>{S&&S.app!==u?.app&&n.draw(l,h,S),S&&(u=S)}).catch(()=>{})),y<1.5&&v>=x&&(x=v+.14,o.draw(v)),g!==Math.floor(v)&&(g=Math.floor(v),t_(a,new Date))}}}var Is=s=>"https://is1-ssl.mzstatic.com/image/thumb/"+s+"/600x600bb.jpg",Gc=[["Linkin Park","Hybrid Theory","Cure for the Itch","linkin-park-cure-for-the-itch",Is("Music115/v4/53/a7/7f/53a77fab-c54c-a57b-8130-248fc12d0c80/093624948995.jpg")],["Despised Icon","The Ills of Modern Man","A Fractured Hand","despised-icon-a-fractured-hand",Is("Music114/v4/c7/dd/79/c7dd799e-5286-992b-5e93-4d5df07655a1/886443596917.jpg")],["As Blood Runs Black","Allegiance","Legends Never Die","as-blood-runs-black-legends-never-die",Is("Music124/v4/34/ba/87/34ba87f5-8698-4f10-4dae-7533426a83c0/661278232120_cover.jpg")],["Neutral Milk Hotel","In the Aeroplane Over the Sea","In the Aeroplane Over the Sea","neutral-milk-hotel-in-the-aeroplane-over-the-sea",Is("Music221/v4/12/e3/5c/12e35c39-de5c-b501-3ef0-00f19fb3d513/56627.jpg")],["Catch the Sun","Aspiration","Confession","catch-the-sun-confession",Is("Music221/v4/05/73/0f/05730f80-fbe8-b1a3-18b2-5bd09c3c96ad/0.jpg")],["Horse the Band","The Mechanical Hand","A Million Exploding Suns","horse-the-band-a-million-exploding-suns","./assets/records/horse-the-band-the-mechanical-hand.jpg"],["Protest the Hero","Kezia","Turn Soonest to the Sea","protest-the-hero-turn-soonest-to-the-sea",Is("Music128/v4/06/86/3c/06863c0d-aec4-785e-5301-7e54da27ad5c/4050538155617.jpg")],["The Acacia Strain","The Dead Walk","Whoa! Shut It Down","the-acacia-strain-whoa-shut-it-down",Is("Music1/v4/91/f9/4d/91f94d56-32df-5b53-b286-f569a84e6eea/656191003339.jpg")],["Have Heart","The Things We Carry","The Unbreakable","have-heart-the-unbreakable","./assets/records/have-heart-the-things-we-carry.jpg"]].map(([s,e,t,n,i])=>({artist:s,album:e,song:t,art:i,clip:"./assets/records/"+n+".m4a?v=1"})),i_="https://is1-ssl.mzstatic.com/image/thumb/Music3/v4/9b/e6/bf/9be6bf95-f257-4d59-51ff-b26e22c393e2/MOSH143FDR-PACKSHOT.jpg/1024x1024bb.jpg",Hc=new Map;function ah(s){if(!Hc.has(s)){let e=new Image;e.crossOrigin="anonymous",e.src=s,Hc.set(s,e.decode().then(()=>e,()=>(Hc.delete(s),null)))}return Hc.get(s)}function ch(s){let e=new ds(s);return e.colorSpace=xt,e.anisotropy=8,e}function Wc(s,e){let t=s.canvas.width,n=t/2;s.clearRect(0,0,t,t),s.fillStyle="#0b0b0c",s.beginPath(),s.arc(n,n,n,0,Math.PI*2),s.fill();for(let r=n*.36;r<n*.985;r+=1.5){let o=r>n*.94||r>n*.6&&r<n*.61||r>n*.78&&r<n*.79;s.strokeStyle=o?"#18181a":Math.random()<.5?"#121214":"#0d0d0e",s.lineWidth=1,s.beginPath(),s.arc(n,n,r,0,Math.PI*2),s.stroke()}let i=s.createConicGradient(0,n,n);for(let[r,o]of[[0,0],[.1,.07],[.2,0],[.5,0],[.6,.07],[.7,0],[1,0]])i.addColorStop(r,`rgba(255,255,255,${o})`);s.fillStyle=i,s.beginPath(),s.arc(n,n,n*.985,0,Math.PI*2),s.arc(n,n,n*.36,0,Math.PI*2,!0),s.fill(),s.save(),s.beginPath(),s.arc(n,n,n*.34,0,Math.PI*2),s.clip(),e?s.drawImage(e,n-n*.34,n-n*.34,n*.68,n*.68):(s.fillStyle="#c9b48a",s.fillRect(0,0,t,t)),s.restore(),s.fillStyle="#111",s.beginPath(),s.arc(n,n,n*.022,0,Math.PI*2),s.fill()}var Vp=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2;function Gp(s,e){let t=s.get("vinyl"),n=t.children[0].material.uniforms.surface,i=n.value;ah(i_).then(E=>{if(!E)return;let b=new Ct(E);b.colorSpace=xt,b.wrapS=i.wrapS,b.wrapT=i.wrapT,b.anisotropy=8,b.needsUpdate=!0,n.value===i&&(n.value=b),i=b});let r=document.createElement("canvas").getContext("2d");r.canvas.width=r.canvas.height=640;let o=ch(r.canvas),a=document.createElement("canvas").getContext("2d");a.canvas.width=a.canvas.height=1024;let c=ch(a.canvas);Wc(a,null);let l=new An(.148,.148,.0018,96,1);l.rotateX(Math.PI/2);let h=new Xe(l,[new Dt({color:789517,roughness:.4}),new Dt({map:c,roughness:.36,metalness:.05}),new Dt({map:c,roughness:.36,metalness:.05})]);h.name="vinyl",h.visible=!1,h.rotation.order="XYZ",t.add(h);let u=new Audio;u.preload="auto";let d=s_(Gc,{select(E){y(E)},toggle(){x?S():y(f)},close(){d.hide()}}),f=-1,m=-1,x=!1,g=0,p=0,_=0;u.addEventListener("ended",()=>{x=!1,d.state(f,!1)});async function v(E){let b=await ah(Gc[E].art);m===E&&(b&&(r.drawImage(b,0,0,640,640),o.needsUpdate=!0,n.value=o),Wc(a,b),c.needsUpdate=!0)}function y(E){f=E,x=!0,u.src=Gc[E].clip,e.vinyl(u,t.position),u.play().catch(()=>{}),d.state(f,!0)}function S(){x=!1,u.pause(),d.state(f,!1)}function M(){return d.show(f<0?0:f),x||y(f<0?0:f),!0}function T(E){let b=0;if(m!==f?g<.002&&(m=f,v(m)):x&&(b=1),g=b>g?Math.min(b,g+E/1.1):Math.max(b,g-E/.8),e.vinylLevel?.(x&&m===f?tt.smoothstep(g,.35,.9):0),_=tt.damp(_,g>.45?3.49:0,2.2,E),p-=_*E,d.update(E),h.visible=g>0,!h.visible)return;let w=Vp(Math.min(1,g/.45)),R=Vp(Math.max(0,(g-.45)/.55)),N=.004*Math.sin(performance.now()*.0021)*R;h.position.set(0,.1*w-.03*R+N,-.0095+.27*R),h.rotation.set(-.42*R,0,p)}return{activate:M,update:T,overlay:d.render,picker:d,albums:Gc,get out(){return g}}}var Do={play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z"/></svg>',stop:'<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" rx="1"/></svg>',out:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',close:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'};function s_(s,e){let t=s.length,n=new mn,i=new bt(36,1,.1,20);i.position.set(0,.06,2.6),n.add(new ms(16774890,3814448,1.3));let r=new Ln(16777215,1.5);r.position.set(1.2,2,3),n.add(r);let o=new Xe(new kt(2,2),new Je({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{level:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float level;varying vec2 p;void main(){gl_FragColor=vec4(.02,.018,.016,level*(.62+.3*length(p*vec2(.8,1.))));}"}));o.frustumCulled=!1;let a=new mn;a.add(o);let c=new Dt({color:1841688,roughness:.8}),l=new Jn(.6,.6,.012),h=new An(.285,.285,.004,96,1);h.rotateX(Math.PI/2);let u=s.map((L,F)=>{let z=new Dt({color:9078144,roughness:.55}),j=new Xe(l,[c,c,c,c,z,c]);j.userData.index=F;let K=document.createElement("canvas").getContext("2d");K.canvas.width=K.canvas.height=1024,Wc(K,null);let re=ch(K.canvas),ee=new Xe(h,[new Dt({color:789517,roughness:.4}),new Dt({map:re,roughness:.32,metalness:.06}),new Dt({map:re,roughness:.32,metalness:.06})]);ee.position.z=-.012,ee.rotation.order="XYZ";let ue=new Lt;return ue.add(j,ee),n.add(ue),ah(L.art).then($=>{$&&(z.map=new Ct($),z.map.colorSpace=xt,z.map.anisotropy=8,z.map.needsUpdate=!0,z.emissiveMap=z.map,z.emissive.set(16777215),z.needsUpdate=!0,Wc(K,$),re.needsUpdate=!0)}),{item:ue,sleeve:j,disc:ee,art:z,out:0,spin:0,lit:0}}),d=document.createElement("div");d.id="crate",d.hidden=!0,d.innerHTML=`<div class="now"><b></b><span></span></div>
<div class="keys"><button data-play aria-label="stop">${Do.stop}<span>stop</span></button><a data-spotify target="_blank" rel="noopener"><span>spotify</span>${Do.out}</a><button data-close aria-label="close">${Do.close}</button></div>`,document.body.append(d);let f=d.querySelector(".now b"),m=d.querySelector(".now span"),x=d.querySelector("[data-play]"),g=d.querySelector("[data-spotify]"),p=!1,_=0,v=0,y=0,S=0,M=!1,T=L=>(L%t+t+t/2)%t-t/2,E=new gs,b=new ze;function w(L,F=!0){v+=Math.round(T(L-v)),S=(v%t+t)%t,F&&e.select(S)}function R(L){w(S+L)}d.addEventListener("click",L=>{if(L.target.closest("a"))return;let F=L.target.closest("button");if(F){F.dataset.step?R(Number(F.dataset.step)):F.dataset.close!==void 0?e.close():e.toggle();return}if(Math.abs(L.clientX-(N?.x??L.clientX))>30)return;b.set(L.clientX/innerWidth*2-1,-(L.clientY/innerHeight)*2+1),E.setFromCamera(b,i);let z=E.intersectObjects(u.map(K=>K.sleeve).concat(u.map(K=>K.disc)))[0];if(!z){e.close();return}let j=u.findIndex(K=>K.sleeve===z.object||K.disc===z.object);j===S?e.toggle():w(j)});let N=null;d.addEventListener("pointerdown",L=>{N={x:L.clientX}}),d.addEventListener("pointerup",L=>{if(!N||L.target.closest("button,a"))return;let F=L.clientX-N.x;Math.abs(F)>30&&R(F<0?1:-1)}),d.addEventListener("wheel",L=>{L.preventDefault()},{passive:!1}),addEventListener("keydown",L=>{if(!p||L.altKey||L.metaKey||L.ctrlKey)return;let F=L.key.toLowerCase();if(F==="arrowleft"||F==="a")R(-1);else if(F==="arrowright"||F==="d")R(1);else if(F===" "||F==="enter")e.toggle();else if(F==="escape"||F==="backspace")e.close();else return;L.preventDefault(),L.stopImmediatePropagation()},!0);function O(L){document.pointerLockElement&&document.exitPointerLock(),w(L,!1),y=v,p=!0,d.hidden=!1,document.body.classList.add("crate")}function k(){p=!1,d.hidden=!0,document.body.classList.remove("crate")}function V(L,F){if(M=F,L>=0){let z=s[L];f.textContent=z.song,m.textContent=`${z.artist} \xB7 ${z.album}`,g.href="https://open.spotify.com/search/"+encodeURIComponent(`${z.song} ${z.artist}`),g.setAttribute("aria-label",`${z.song} on Spotify`)}x.innerHTML=F?Do.stop+"<span>stop</span>":Do.play+"<span>play</span>",x.setAttribute("aria-label",F?"stop":"play")}function I(L){if(_=tt.damp(_,+p,9,L),!(_<.002)){y=tt.damp(y,v,7,L);for(let[F,z]of u.entries()){let j=T(F-y),K=Math.abs(j),re=Math.sign(j),ee=Math.min(K,1),ue=K<=1?j*.66:re*(.66+(K-1)*.2);z.item.position.set(ue-.1*(1-ee)*z.out,0,-.5*ee-.04*Math.max(0,K-1)),z.item.rotation.y=-re*ee*1.05,z.item.scale.setScalar(.7+.3*_),z.item.visible=K<4.2,z.out=tt.damp(z.out,F===S&&M?1:0,6,L),z.lit=tt.damp(z.lit,F===S?1:0,8,L);let $=.03+.97*z.lit;z.art.color.setScalar(z.art.map?$:.54*$),z.art.emissiveIntensity=.45*z.lit,z.spin-=(F===S&&M?3.49:0)*L*z.out,z.disc.visible=z.out>.01,z.disc.position.x=.33*z.out,z.disc.rotation.z=z.spin}i.position.y=.06-(1-_)*.25,o.material.uniforms.level.value=_}}function H(L){if(_<.002)return;let F=L.getSize(new ze);i.aspect=F.x/F.y,i.position.z=Math.max(2.6,2/i.aspect),i.updateProjectionMatrix();let z=L.autoClear;L.autoClear=!1,L.clearDepth(),L.render(a,i),L.clearDepth(),L.render(n,i),L.autoClear=z}return{show:O,hide:k,state:V,update:I,render:H,get open(){return p}}}var r_=[["tissues",-5.252,.51,.039,.22],["candle",-5.119,.484,.053,.75],["hat",-5.908,1.655,1.24,.32],["wooden box",-3.036,1.881,-.734,.43],["cookbooks",-3.305,1.883,-.712,.64],["dish soap",-.962,1.032,.329,.54],["sponge",-1.202,.777,.208,.55],["waste bin",-.606,.165,-.904,.21],["hand soap",.492,.923,-1.105,.56],["toothbrush cup",.046,.911,-1.098,.3],["cleanser",-.028,.891,-1.055,.51],["lotion",-.417,.96,-1.096,.45],["vitamins",-.322,.949,-1.086,.35],["tank tissues",-.211,.946,-1.086,.22],["korken jar",-.218,1.134,-1.084,.6],["books",4.44,.578,1.445,.64],["cards",4.433,.552,1.299,.4],["roller",4.175,.71,1.506,.2],["bedside tissues",5.565,.649,1.5,.22],["wicker basket",2.066,.125,-.514,.24],["mouse",3.066,.776,-.782,.46],["bar tissues",1.742,1.038,.201,.22]];function o_(s){let e=0,t=1/0;for(let i=6;i<=16;i++){let r=Math.floor(4096/i),o=0;for(let{geometry:a}of s){let c=a.attributes.uv;for(let l=0;l<c.count;l+=7){let h=4096*c.getX(l)%r,u=4096*(1-c.getY(l))%r;(h<3.5||h>r-3.5||u<3.5||u>r-3.5)&&o++}}o<t&&(t=o,e=i)}let n=4096/Math.floor(4096/e);return(i,r)=>Math.floor(n*i.getX(r))+e*Math.floor(n*(1-i.getY(r)))}var a_=[["toothbrush",[.045,.91,-1.116],[.09,1.06,-1.072],.25]];function Wp(s,e,t){let n=[],i=new P,r=[];for(let a of s.values())for(let c of a.children)c.userData.file==="objects.webp"&&r.push(c);let o=o_(r);for(let a of r){let{index:c,attributes:{position:l,uv:h}}=a.geometry,u=0;for(let d=0;d<l.count;){let f=o(h,d),m=new We;do m.expandByPoint(i.fromBufferAttribute(l,d++));while(d<l.count&&o(h,d)===f);let x=u;for(;u<c.count&&c.array[u]<d;)u++;let g=m.getCenter(i),p=r_.find(([,v,y,S])=>Math.hypot(g.x-v,g.y-y,g.z-S)<.02);if(!p||u===x)continue;let _=Array.from({length:u-x},(v,y)=>x+y);n.push(Hp(a,_,m,p[0],p[4],e,t))}}for(let[a,c,l,h]of a_){let u=new We(new P(...c),new P(...l));for(let d of s.values())for(let f of d.children){let m=f.geometry;if(f.userData.file==="objects.webp"||!m?.index||(m.boundingBox||m.computeBoundingBox(),!u.intersectsBox(m.boundingBox)))continue;let{index:{array:x},attributes:{position:g}}=m,p=[],_=new We;for(let v=0;v<x.length;v+=3){let y=!0;for(let S=0;S<3&&y;S++)y=u.containsPoint(i.fromBufferAttribute(g,x[v+S]));if(y){p.push(v,v+1,v+2);for(let S=0;S<3;S++)_.expandByPoint(i.fromBufferAttribute(g,x[v+S]))}}p.length&&n.push(Hp(f,p,_,a,h,e,t))}}return n}function Hp(s,e,t,n,i,r,o){let a=new P,{index:c,attributes:l}=s.geometry,h=t.getCenter(new P),u=t.getSize(new P),d=.48*Math.min(u.x,u.y,u.z),f=Uint32Array.from(e,E=>c.array[E]),m=new et;for(let[E,b]of Object.entries(l))m.setAttribute(E,b);m.setIndex(new ke(f,1)),m.boundingSphere=t.getBoundingSphere(new rt);let x=new Lt,g=new Xe(m,s.material),p=Math.max(0,u.y/2-d);g.position.copy(h).negate().setY(p-h.y),x.position.copy(h).setY(h.y-p),x.name=n,x.userData.lift=p,x.add(g),x.visible=!1,s.parent.parent.add(x);let _=e[0],v=e.at(-1)+1-_;function y(E){x.visible!==E&&(x.visible=E,e.forEach((b,w)=>{c.array[b]=E?0:f[w]}),c.addUpdateRange(_,v),c.needsUpdate=!0)}for(let E of r)E.getSize(a).length()>u.length()*1.5||(E.getCenter(a).sub(h).divide(u),a.length()<.53&&(E.drifter=x));let S=o(x.position,d);S.lift=p;let M=0,T=0;return{object:x,name:n,density:i,particles:[S],links:[],quiet:0,launch(){y(!0)},restore(){y(!1),x.quaternion.identity(),M=T=0},sync(){let E=Math.min(1,S.immersion*5+(S.sheet?2.5*Math.hypot(S.v.x,S.v.z):0)),b=this.phase+this.age*2.7;M+=(this.age-T)*.31*Math.cos(this.phase)*Math.min(1,Math.hypot(S.v.x,S.v.z)/.12),T=this.age,x.rotation.set(E*(.095*Math.sin(b)+S.v.z*.21),M,E*(.12*Math.cos(b*.75)-S.v.x*.21),"YXZ")}}}var lh=[[-4.397,-.665,.225],[-4.225,-.722,.191],[-4.079,-.752,.16]],c_=new P(0,1,0),Uo=.5,uh=1.86,hh=Math.PI/2,fh=s=>s-2*Math.PI*Math.round(s/(2*Math.PI));function Xp(s,e,t){let n=[];for(let c of s.values())for(let l of c.children)l.userData.file==="objects.webp"&&l.geometry.index&&n.push(l);let i=new P,r=new P,o=lh.map(()=>({parts:[],points:[]}));for(let c of n){let{index:l,attributes:{position:h}}=c.geometry,u=l.array;for(let d=0;d<l.count;d+=3){let f=-1;for(let m=0;m<3;m++){i.fromBufferAttribute(h,u[d+m]);let x=-1,g=1/0;if(lh.forEach(([p,_,v],y)=>{let S=Math.hypot(i.x-p,i.z-_)/v;i.y<v+.012&&S<.56&&S<g&&(g=S,x=y)}),x<0||m&&x!==f){f=-1;break}f=x}f<0||o[f].parts.push(c,d)}}let a=[];return o.forEach(({parts:c},l)=>{if(!c.length)return;let[h,u,d]=lh[l],f=c[0],{index:m,attributes:x}=f.geometry,g=[];for(let ge=1;ge<c.length;ge+=2){let _e=c[ge];g.push(m.array[_e],m.array[_e+1],m.array[_e+2]),m.array[_e+1]=m.array[_e+2]=m.array[_e]}m.needsUpdate=!0;let p=new We,_=0,v=0,y=0,S=0,M=1/0,T=-1/0;for(let ge of g)if(i.fromBufferAttribute(x.position,ge),p.expandByPoint(i),i.y>.78*d){let _e=i.x-h,Fe=i.z-u;_+=_e*_e,v+=Fe*Fe,y+=_e*Fe,S++}let E=.5*Math.atan2(2*y,_-v),b=Math.atan2(Math.cos(E),Math.sin(E)),w=new P(Math.cos(E+hh),0,Math.sin(E+hh));for(let ge of g){if(i.fromBufferAttribute(x.position,ge),i.y>.5*d)continue;let _e=(i.x-h)*w.x+(i.z-u)*w.z;M=Math.min(M,_e),T=Math.max(T,_e)}let R=Math.max(.04,.5*(T-M)),N=p.getCenter(new P);N.y=p.min.y+R;let O=p.max.y-N.y,k=new et;for(let[ge,_e]of Object.entries(x))k.setAttribute(ge,_e);k.setIndex(new ke(new m.array.constructor(g),1)),k.boundingSphere=p.getBoundingSphere(new rt),k.boundingBox=p.clone();let V="kettlebell:"+l,I=new Lt,H=new Xe(k,f.material);H.name=V,H.userData={...f.userData},H.position.copy(N).negate(),I.position.copy(N),I.name=V,I.add(H),f.parent.parent.add(I);let L=p.getSize(r);for(let ge of e)ge.getSize(i).length()>L.length()*1.5||(ge.getCenter(i).sub(N).divide(L),i.length()<.6&&(ge.drifter=I));let F=t(I.position,R);F.rest=new P;let z=new ht,j=new ht,K=new P,re=new P,ee=new P,ue=new ze,$=0,q=0,G=0,xe=0,be=!1,Te={object:I,name:V,particles:[F],links:[],quiet:0,density:7.2,mass:14,heavy:!0,grip:[150,15],toss:2.4,sound:"clank",restore(){$=q=G=xe=0,ue.set(0,0),be=!1,I.quaternion.identity()},sync(){K.set(Math.cos(G),0,-Math.sin(G)),z.setFromAxisAngle(K,$),j.setFromAxisAngle(c_,xe),I.quaternion.multiplyQuaternions(z,j)},rolling:()=>$>Uo,restless:()=>Math.abs(q)>.05||$>.01&&$<uh-.01,knock(ge,_e){$<.2&&Math.hypot(ge.x,ge.z)>1e-4&&(G=Math.atan2(ge.x,ge.z)),$<Uo&&(q+=_e)},motion(ge,_e,Fe,W,Ge){if(F.p.y<R*.5&&(F.p.y=R,F.v.y=Math.max(0,F.v.y)),_e){ue.x+=(tt.clamp(F.v.x*.22,-.4,.4)-ue.x)*Math.min(1,ge*9),ue.y+=(tt.clamp(F.v.z*.22,-.4,.4)-ue.y)*Math.min(1,ge*9);let ce=Math.min(.45,ue.length());$+=(ce-$)*Math.min(1,ge*10),ce>.02&&(G=Math.atan2(ue.x,ue.y)),q=0,be=!1;return}if(re.set(Math.sin(G),0,Math.cos(G)),ee.set(Math.cos(G),0,-Math.sin(G)),Fe){let ce=Math.hypot(F.v.x,F.v.z);if(!be&&W>.7&&ce>.55&&$<Uo&&(G=Math.atan2(F.v.x,F.v.z),q=Math.max(q,4.6+2.4*ce),re.set(Math.sin(G),0,Math.cos(G)),ee.set(Math.cos(G),0,-Math.sin(G))),be=!0,$<Uo)q+=(-80*$-5*q)*ge;else{q+=26*ge;let de=G+hh-b;de=xe+fh(de-xe),Math.abs(fh(de+Math.PI-xe))<Math.abs(de-xe)&&(de=xe+fh(de+Math.PI-xe)),xe+=(de-xe)*Math.min(1,ge*7)}}else be=!1;if($+=q*ge,$<0&&($=-$,q=-q,G+=Math.PI),$>=uh){if($=uh,q>1.6){Ge("thud",I.position,q*.9);let ce=Math.min(.9,q*.11)*(Math.sin(G*7.3+xe*3.1)>0?1:-1);F.v.x+=ce*ee.x,F.v.z+=ce*ee.z}q=q>.3?-q*.22:0}if(Fe&&$>Uo){let ce=Math.max(.05,O*Math.sin($)),de=F.v.x*ee.x+F.v.z*ee.z,ye=F.v.x*re.x+F.v.z*re.z;de=Math.sign(de)*Math.max(0,Math.abs(de)-1.1*ge)*Math.exp(-1.4*ge);let Pe=-de*ge/ce;G+=Pe,xe+=Pe,re.set(Math.sin(G),0,Math.cos(G)),ee.set(Math.cos(G),0,-Math.sin(G));let le=ye*Math.exp(-24*ge);F.v.x=de*ee.x+le*re.x,F.v.z=de*ee.z+le*re.z}}};a.push(Te)}),a}var l_={sound:"clink",density:.82,mass:.9,rolls:!0,top:.016},u_=[["whisky",1.658,-.523,.09,.272],["gin",1.767,-.575,.112,.245],["aperitif",1.845,-.464,.077,.291],["amber",1.66,-.39,.083,.26],["green",1.751,-.413,.081,.274],["cobalt",1.65,-.256,.084,.263],["tequila",1.751,-.285,.096,.235],["ruby",1.846,-.19,.067,.281],["cork carafe",1.655,-.122,.081,.246],["korken",1.758,-.113,.079,.268],["karaff",1.677,.023,.112,.239],["amber small",1.789,.042,.078,.227]].map(([s,e,t,n,i])=>[s,e,t,.956,i,n*.5+.006,{...l_,r:n*.5,top:s.includes("kar")?n*.3:.016}]),h_=[...u_,["shaker",1.78,-.536,.519,.22,.05,{sound:"clank",r:.044,top:.03,rolls:!0,density:.5,mass:.6}],["copper mug",1.696,-.451,.519,.098,.058,{sound:"clank",r:.045,top:.045,density:.6,mass:.4}],["jigger",1.825,-.432,.519,.088,.026,{sound:"clank",r:.02,top:.02,rolls:!0,density:.6,mass:.15}],["broom",-3.625,-.675,0,1.25,.125,{sound:"clatter",r:.06,top:.012,density:.45,mass:.8,grip:.5}],["extinguisher",-3.8,-.774,0,.432,.09,{sound:"clank",r:.07,top:.05,rolls:!0,density:1.6,mass:4,heavy:!0}],["plush",-5.933,.035,.685,.22,.105,{sound:"cloth",r:.075,top:.07,density:.27,mass:.3,soft:!0}],["toilet paper",-.375,-1.084,1.086,.095,.062,{sound:"cloth",r:.05,top:.05,rolls:!0,density:.3,mass:.1,soft:!0}],["angel",-5.92,.229,.818,.04,.027,{sound:"cloth",r:.022,top:.02,density:.5,mass:.06,soft:!0,min:.818}],["angel 2",-5.92,.293,.818,.04,.027,{sound:"cloth",r:.022,top:.02,density:.5,mass:.06,soft:!0,min:.818}],["angel 3",-3.752,-.79,1.06,.09,.04,{sound:"cloth",r:.025,top:.02,density:.5,mass:.06,soft:!0}]],f_=new P(0,1,0),Fw=Math.PI/2,d_=9.81;function dh(s,e){let t=e.map(()=>new Map),n=new P,i=new P,r=new We;for(let o of s.values())for(let a of o.children){let c=a.geometry;if(!a.isMesh||!c?.index||a.isReflector||a.userData.flag==="mirror")continue;c.boundingBox||c.computeBoundingBox(),r.copy(c.boundingBox);let l=e.map((d,f)=>d.box.intersectsBox(r)?f:-1).filter(d=>d>=0);if(!l.length)continue;let h=c.index.array,u=c.attributes.position;for(let d=0;d<h.length;d+=3){if(h[d]===h[d+1]&&h[d]===h[d+2])continue;let f=-1,m=1/0;i.set(0,0,0);for(let g=0;g<3;g++)i.add(n.fromBufferAttribute(u,h[d+g]));i.multiplyScalar(1/3);for(let g of l){let p=e[g],_=!0;for(let y=0;y<3&&_;y++)_=p.inside(n.fromBufferAttribute(u,h[d+y]));if(!_)continue;let v=(i.x-p.x)**2+(i.z-p.z)**2;v<m&&(m=v,f=g)}if(f<0)continue;let x=t[f];x.has(a)||x.set(a,[]),x.get(a).push(d)}}return t}function p_(s,e,t,n,i){let r=i*i;return{x:s,z:e,box:new We(new P(s-i,t,e-i),new P(s+i,n,e+i)),inside:o=>o.y>=t&&o.y<=n&&(o.x-s)**2+(o.z-e)**2<=r}}function Xc(s,e,t){let n=new Lt,i=new P,r=new We;n.name=t,n.position.copy(e);let o=null;for(let[a,c]of s){let{index:l,attributes:h}=a.geometry,u=new l.array.constructor(c.length*3),d=new We;c.forEach((x,g)=>{for(let p=0;p<3;p++)u[3*g+p]=l.array[x+p],d.expandByPoint(i.fromBufferAttribute(h.position,l.array[x+p]));l.array[x+1]=l.array[x+2]=l.array[x]}),l.needsUpdate=!0;let f=new et;for(let[x,g]of Object.entries(h))f.setAttribute(x,g);f.setIndex(new ke(u,1)),f.boundingBox=d.clone(),f.boundingSphere=d.getBoundingSphere(new rt),r.union(d);let m=new Xe(f,a.material);m.name=t,m.userData={...a.userData},m.position.copy(e).negate(),n.add(m),o??=a.parent.parent}return{object:n,parent:o,bounds:r}}function qp(s,e,t,n=h_){let i=dh(s,n.map(([,c,l,h,u,d,f])=>p_(c,l,f.min??h-.004,h+u+.012,d))),r=[],o=new P,a=new P;return n.forEach(([c,l,h,u,d,,f],m)=>{if(!i[m].size)return;let x="loose:"+c,g=f.r,p=new P(l,u+g,h),{object:_,parent:v,bounds:y}=Xc(i[m],p,x);v.add(_);let S=Math.max(y.max.y-u,2*g),M=Math.atan2(g,Math.max(.02,.45*S-g))*(f.soft?.8:1),T=Math.acos(tt.clamp((f.top-g)/Math.max(S-g,.01),-1,1)),E=1.5*d_/Math.max(S,.08),b=y.getSize(a),w=y.getCenter(new P);for(let q of e)q.getSize(o).length()>b.length()*1.5||(q.getCenter(o).sub(w).divide(b),o.length()<.6&&(q.drifter=_));let R=t(_.position,g);R.rest=new P(0,-Math.min(f.grip??.5,.45*S)*(S>.3?1:0),0);let N=new ht,O=new ht,k=new P,V=new P,I=new P,H=new ze,L=0,F=0,z=0,j=0,K=!1,re=new Tn,ee=new P;function ue(q){let G=Math.atan2(q.x,q.z),xe=G,be=1/0;for(let Te=0;Te<16;Te++){let ge=G+(Te%2?1:-1)*Math.ceil(Te/2)*Math.PI/8;re.origin.set(R.p.x,R.p.y+.02,R.p.z),re.direction.set(Math.sin(ge),0,Math.cos(ge));let _e=S;for(let W of e)W.drifter===_||W.containsPoint(re.origin)||re.intersectBox(W,ee)&&(_e=Math.min(_e,ee.distanceTo(re.origin)));let Fe=Math.abs(Te)+(_e<S*.85?100*(1-_e/S):0);Fe<be&&(be=Fe,xe=ge)}return xe}let $={object:_,name:x,particles:[R],links:[],quiet:0,density:f.density,mass:f.mass,heavy:!!f.heavy,sound:f.sound,impact:f.sound,grip:f.heavy?[150,15]:void 0,toss:f.heavy?2.6:f.soft?4.7:3.6,height:S,radius:g,restore(){L=F=z=j=0,H.set(0,0),K=!1,_.quaternion.identity()},sync(){k.set(Math.cos(z),0,-Math.sin(z)),N.setFromAxisAngle(k,L),O.setFromAxisAngle(f_,j),_.quaternion.multiplyQuaternions(N,O)},axis(q){return q.set(0,1,0).applyQuaternion(_.quaternion)},lying:()=>L>M,rolling:()=>L>M,restless:()=>Math.abs(F)>.05||L>.01&&L<T-.01,tumble(q,G){z=Math.atan2(q.x,q.z),F=G},knock(q,G){L<.2&&Math.hypot(q.x,q.z)>1e-4&&(z=ue(q)),L<M&&(F+=G*(f.heavy?.5:1)*Math.min(1.6,.5/Math.sqrt(S)))},motion(q,G,xe,be,Te){if(R.p.y<g*.5&&(R.p.y=g,R.v.y=Math.max(0,R.v.y)),G){H.x+=(tt.clamp(R.v.x*.18,-.35,.35)-H.x)*Math.min(1,q*9),H.y+=(tt.clamp(R.v.z*.18,-.35,.35)-H.y)*Math.min(1,q*9);let ge=Math.min(.35,H.length());L+=(ge-L)*Math.min(1,q*10),ge>.02&&(z=Math.atan2(-H.x,-H.y)),F=0,K=!1;return}if(V.set(Math.sin(z),0,Math.cos(z)),I.set(Math.cos(z),0,-Math.sin(z)),xe){let ge=Math.hypot(R.v.x,R.v.z);!K&&be>.7&&ge>.5&&L<M&&(z=ue(R.v),F=Math.max(F,3+2.2*ge)),K=!0,L<M?F+=(-E*4*L-6*F)*q:F+=E*Math.max(.25,Math.sin(L))*q}else K&&(F+=(Math.random()-.5)*2),K=!1,F*=Math.exp(-.3*q);if(L+=F*q,L<0&&(L=-L,F=-F,z+=Math.PI),L>=T&&(L=T,F>1.4&&Te(f.sound,_.position,Math.min(6,F*.8)),F=F>.4?-F*.2:0),xe&&L>M){let ge=R.v.x*I.x+R.v.z*I.z,Fe=(R.v.x*V.x+R.v.z*V.z)*Math.exp(-20*q);f.rolls?(ge=Math.sign(ge)*Math.max(0,Math.abs(ge)-.5*q)*Math.exp(-.9*q),j-=ge*q/Math.max(.015,(g+f.top)/2)):ge*=Math.exp(-14*q),R.v.x=ge*I.x+Fe*V.x,R.v.z=ge*I.z+Fe*V.z}}};r.push($)}),r}var Rt=P,Zt=tt.clamp,Xt=1/120,mh=Math.PI/180,m_=new Rt(0,1,0),qc=new Rt,g_={kitchen:{x:-1.15,z:.07,w:.213,d:.203,top:.94,lip:[-1,0],x0:-1.48,x1:-.85,z0:-.66,z1:.38},bath:{x:.267,z:-.9,w:.26,d:.169,top:.848,lip:[0,1],x0:-.073,x1:.607,z0:-1.197,z1:-.654}};function Ps(s,e){return{p:s,start:s.clone(),v:new Rt,old:s.clone(),radius:e}}function x_(s,e){let t=e==="pillow:sofa",n=t?17:[10,9,21,17][Number(e.at(-1))-1],i=t?-15:[2.6,-2,4,-5][Number(e.at(-1))-1],r=new ht().setFromEuler(new qt(n*mh,i*mh,0,"YXZ")),o=r.clone().invert(),a=t?3:5,c=t?.228:.603,l=t?.207:.282,h=t?.069:.084,u=s.position.clone(),d=[],f=[],m=new Rt,x=new Rt,g=new Rt,p=new Rt,_=new Rt,v=new De,y=new ht,S=new ht,M=[];for(let w=0;w<3;w++)for(let R=0;R<a;R++){let N=new Rt((R/(a-1)-.5)*c,(w-1)*l/2,0),O=h+(R===(a-1)/2&&w===1?.01:0),k=Ps(N.clone().applyQuaternion(r).add(u),O);k.rest=N,k.offset=new Rt,d.push(k)}function T(w,R,N){let O=d[w],k=d[R];f.push({a:O,b:k,length:O.p.distanceTo(k.p),strength:N})}for(let w=0;w<d.length;w++){let R=w%a,N=w/a|0;R&&T(w,w-1,.88),N&&T(w,w-a,.88),R&&N&&(T(w,w-a-1,.62),T(w-1,w-a,.62)),R>1&&T(w,w-2,.32),N>1&&T(w,w-2*a,.32)}s.traverse(w=>{if(!w.isMesh)return;let R=w.geometry,N=R.getAttribute("position"),O=N.array.slice();N.setUsage(wt);let k=new Float32Array(N.count*2),V=new Uint8Array(N.count);for(let I=0;I<N.count;I++){p.fromBufferAttribute(N,I).sub(u).applyQuaternion(o);let H=Zt((p.x/c+.5)*(a-1),0,a-1.00001),L=Zt(2*p.y/l+1,0,1.99999);V[I]=Math.floor(L)*a+Math.floor(H),k[2*I]=H%1,k[2*I+1]=L%1}R.computeBoundingSphere(),R.boundingSphere.radius+=.13,R.boundingBox&&R.boundingBox.expandByScalar(.13),M.push({attr:N,rest:O,uv:k,ids:V})});function E(){_.set(0,0,0);for(let w of d)_.add(w.p);_.multiplyScalar(1/d.length),m.subVectors(d[2*a-1].p,d[a].p).normalize(),x.subVectors(d[2*a+1].p,d[1].p),g.crossVectors(m,x).normalize(),x.crossVectors(g,m),y.setFromRotationMatrix(v.makeBasis(m,x,g)).normalize(),s.quaternion.multiplyQuaternions(y,o),s.position.copy(_),S.copy(s.quaternion).invert();for(let w of d)w.offset.subVectors(w.p,_).applyQuaternion(S).add(u).sub(w.start);for(let{attr:w,rest:R,uv:N,ids:O}of M){for(let k=0;k<w.count;k++){let V=O[k],I=N[2*k],H=N[2*k+1],L=d[V].offset,F=d[V+1].offset,z=d[V+a].offset,j=d[V+a+1].offset;p.copy(L).multiplyScalar((1-I)*(1-H)).addScaledVector(F,I*(1-H)).addScaledVector(z,(1-I)*H).addScaledVector(j,I*H),w.setXYZ(k,R[3*k]+p.x,R[3*k+1]+p.y,R[3*k+2]+p.z)}w.needsUpdate=!0}}function b(){s.position.copy(u),s.quaternion.identity();for(let{attr:w,rest:R}of M)w.array.set(R),w.needsUpdate=!0}return{name:e,object:s,particles:d,links:f,sync:E,restore:b,initial:r,active:!1,quiet:0}}function v_(s,e,t){if(!s)return null;let n=s.position.clone(),i=new Rt,r=new Rt,o=[];s.traverse(m=>{if(!m.isMesh)return;let{position:x,normal:g}=m.geometry.attributes,p=[];for(let _=0;_<x.count;_++)x.getY(_)>.355||p.push([_,x.getX(_)-n.x,x.getZ(_)-n.z,g.getX(_),g.getZ(_)]);p.length&&o.push({position:x,normal:g,vertices:p})});let a=0,c=1,l=0,h={};function u(){let m=s.rotation.y,x=Math.cos(m),g=Math.sin(m);for(let{position:p,normal:_,vertices:v}of o){for(let[y,S,M,T,E]of v)p.setX(y,n.x+S*x-M*g),p.setZ(y,n.z+M*x+S*g),_.setX(y,T*x-E*g),_.setZ(y,E*x+T*g);p.needsUpdate=_.needsUpdate=!0}}function d(m,x,g){r.subVectors(s.position,m),r.y=0,i.addScaledVector(r.normalize(),x).clampLength(0,2.15),a=Zt(a+g,-14,14)}function f(m){let x=s.position,p=t?.wet&&t.sample(x.x,x.z,h).depth>0?Zt(h.level-.55,0,1.46):0;if(p>0||x.y>n.y){l+=m;let y=.016*Math.sin(3*l);i.y+=((n.y+p+y-x.y)*37-i.y*7)*m,p>0&&(i.x+=m*(Zt(h.vx,-1,1)+.22*Math.sin(l*.68)),i.z+=m*(Zt(h.vz,-1,1)+.27*Math.cos(l*.52)),a+=m*(.31*Math.sin(.87*l)+i.x-i.z))}else if(i.lengthSq()<1e-5&&Math.abs(a)<.006)return;x.addScaledVector(i,m),x.y>1.49&&(x.y=1.49,i.y=0),x.y<=n.y&&(x.y=n.y,i.y=0);let _=Zt(x.x,2.33,3.5),v=Zt(x.z,-.263,.844);_!==x.x&&(i.x*=-.32),v!==x.z&&(i.z*=-.32),x.x=_,x.z=v,s.rotation.y+=a*m,i.multiplyScalar(Math.exp(-3.2*m)),a*=Math.exp(-1.24*m),u()}return{update:f,push:d,position:s.position,activate(m){c=-c,d(m,.89,c*10.4),e("roll",s.position)},reset(){i.set(0,0,0),a=l=0,c=1,s.position.copy(n),s.quaternion.identity(),u()}}}function y_(s,e,t){let n=(...u)=>new We(new Rt(...u.slice(0,3)),new Rt(...u.slice(3))),i=e.map(u=>n(...u)),r=[];function o(u,d,f=0){let m=s.get(u);m&&r.push({node:m,bounds:d,yaw:f,origin:m.position.clone(),angle:m.rotation.y+f})}if(t){let u=(d,f,m,...x)=>{let g=i.findIndex(({min:p})=>p.x===d&&p.y===f&&p.z===m);g>=0&&i.splice(g,1,...x)};i.push(n(-4.03,.006,.786,-3.7,.354,1.238));for(let[d,f,m]of[[-5.7263,0,-.7],[-5.8551,.34,-.6124],[-5.5802,.358,-.7023],[-5.3018,.34,-.8879],[-5.2951,.385,-.8814],[-5.2935,.42,-.8836],[-5.0505,.34,-.9994],[-5.0463,.371,-.9929],[-5.0414,.424,-.9869]])u(d,f,m);u(-.07,0,-1.205,n(-.073,.004,-1.197,.607,.848,-.654)),u(-.51,0,-1.17,n(-.51,.004,-1.17,-.09,.82,-.945),n(-.49,.004,-.945,-.11,.416,-.45)),u(-3.5,.04,-1.3,n(-3.5,.002,-1.3,-2.86,1.84,-.751),n(-3.5,.002,-.751,-3.45,1.84,-.6),n(-2.91,.002,-.751,-2.86,1.84,-.6)),u(-5.58,.175,-.05,n(-5.58,.175,-.05,-4.96,.442,.56),n(-4.96,.175,-.05,-4.36,.442,.098),n(-4.96,.175,.098,-4.36,.295,.56),n(-4.96,.295,.51,-4.36,.405,.53),n(-4.41,.295,.098,-4.39,.405,.53)),u(-4.7487,.446,.3077),u(-4.6327,.446,.3951),u(5.7604,.265,-.5674,n(5.76,.265,-.567,7.33,.618,1.492)),u(5.6828,.2794,-.6553,n(5.71,.279,-.628,7.38,.682,.985)),u(5.6911,.5927,.4375,n(5.79,.682,.77,7.3,.735,1.016)),u(-4.81,.45,.8426,n(-4.78,.49,1.246,-4.31,.94,1.5)),u(.672,.38,-.4705,n(.677,.022,-1.2,.751,.481,.24),n(.707,.06,-1.209,1.395,.153,.257));for(let[d,f,m,x,g,p,_,v]of t.obbs){let y=d===-5.34&&m===-.74?[n(-x,.147,-p,x,.572,p),...[-.535,.535].flatMap(S=>[-.15,.15].map(M=>n(S-.02,0,M-.02,S+.02,.15,M+.02)))]:[n(-x,f,-p,x,g,p)];r.push({origin:new Rt(d,0,m),angle:Math.atan2(v,_),bounds:y})}}for(let u=0;u<3;u++)o("drawer:"+u,[n(-.152,-.132,-.48,.152,.132,.026)]);o("closetL",[n(-.393,.014,.002,-.003,2.074,.038)]),o("closetR",[n(.003,.014,.002,.393,2.074,.038)]),o("bathDoor",[n(0,.019,-.015,.572,2.088,.054)]);for(let[u,d]of[["freezer",.255],["fridge",.629]])o(u,[n(-.62,-d,-.044,0,d,.028),n(-.544,-d,-.158,-.076,d,-.044)]);let a=s.get("lift");a&&o("lift",[n(-4.954,.406,.106,-4.36,.442,.56),n(-4.742,.443,.312,-4.623,.539,.411)].map(u=>u.translate(a.position.clone().negate()))),o("shower",[n(-.037,-1.627,-.71,.038,-.043,0)]),o("chair",[n(-.3,0,-.3,.3,.124,.3),n(-.052,.12,-.052,.052,.42,.052),n(-.274,.389,-.224,.274,.54,.266),n(-.247,.49,-.312,.247,1.07,-.137),n(-.162,1.07,-.37,.162,1.31,-.154)],143*mh);let c=r.filter(u=>u.node);for(let u of r){u.c=Math.cos(u.angle),u.s=Math.sin(u.angle),u.reach2=0;for(let{min:d,max:f}of u.bounds){let m=Math.max(-d.x,f.x),x=Math.max(-d.z,f.z);u.reach2=Math.max(u.reach2,(Math.hypot(m,x)+.15)**2)}}function l(u){let d=!1;for(let f of c){let{node:m,origin:x}=f,g=m.rotation.y+f.yaw,p=m.name==="shower"?-.71*m.scale.z:null;f.moved=x.distanceToSquared(m.position)>1e-12||Math.abs(g-f.angle)>1e-6||p!==null&&Math.abs(f.bounds[0].min.z-p)>1e-6,f.vx=(m.position.x-x.x)/(u*Xt),f.vz=(m.position.z-x.z)/(u*Xt),f.moved&&(d=!0,x.lerp(m.position,1/u),f.angle+=(g-f.angle)/u,f.c=Math.cos(f.angle),f.s=Math.sin(f.angle),p!==null&&(f.bounds[0].min.z+=(p-f.bounds[0].min.z)/u))}return d}let h=i.filter((u,d)=>{if(d<49)return!0;let{x:f,y:m,z:x}=u.getSize(new Rt);return m<.06&&f>.45&&x>.19||m>.4&&f>.26&&x>.29&&u.min.y<2.2&&u.max.z<0});return{solids:i,frames:r,moving:c,advance:l,blockers:h}}function ph(s,e,{origin:t,c:n,s:i}){let r=e.x-t.x,o=e.z-t.z;return s.set(r*n-o*i,e.y-t.y,r*i+o*n)}function Yp(s,e,t,n,i,r,o){let a=v_(s.get("chair"),n,r),c=[],l=s.get("ball"),h=new Rt,u=new Rt,d=new Rt,f=new Rt,m=new Rt,x=new ht,g=new Tn,{solids:p,frames:_,moving:v,advance:y,blockers:S}=y_(s,t,i),M=Array.from({length:32},(B,D)=>{let J=D*.5-7;return p.filter(se=>se.min.x<=J+.65&&se.max.x>=J-.15)});for(let[B,D]of s)B.startsWith("pillow:")&&c.push(x_(D,B));let T;if(l){let B=Ps(l.position,.11);T={name:"ball",object:l,particles:[B],links:[],active:!1,quiet:0,sync(){},restore(){l.quaternion.identity()}},c.push(T)}o&&r&&c.push(...Wp(o,p,Ps));let E=o?Xp(o,p,Ps):[];for(let B of E)s.set(B.name,B.object);c.push(...E);let b=o?qp(o,p,Ps):[];for(let B of b)s.set(B.name,B.object);c.push(...b);let w=[...E,...b],R={},N=[];function O(B){for(let D of N){let{pool:J,x:se,z:Q,w:me,d:Ce,lip:Ee}=D;if(J.volume<=0||J.submerged||Math.abs(B.p.x-se)>me||Math.abs(B.p.z-Q)>Ce)continue;let we=.32*D.rush;return R.level=J.level+.014*D.rush,R.depth=J.level-J.floor,R.vx=Ee[0]*we,R.vz=Ee[1]*we,R.pool=J,!0}return!1}function k(B){R.pool=null;let D=O(B)?R:r.sample(B.p.x,B.p.z,R),J=B.lift||0;return D.depth>0?Zt(.5+(D.level-B.p.y-J)/(2*(B.radius+J)),0,1):0}function V(B,D){B.sheet=null;for(let J of N){if(J.rush<=0)continue;let{x0:se,x1:Q,z0:me,z1:Ce,top:Ee,lip:we}=J,{x:Ue,y:Y,z:pe}=B.p;if(Ue<se||Ue>Q||pe<me||pe>Ce||Y<Ee||Y>Ee+B.radius+.1)continue;let Me=D.phase+D.age*1.7,Ae=J.rush*(.34+.08*Math.sin(Me)),Se=Ue-J.x,ve=pe-J.z,Be=Math.hypot(Se,ve)||1;Se=we[0]+.45*Se/Be+.12*Math.cos(Me),ve=we[1]+.45*ve/Be+.12*Math.sin(.8*Me);let Ke=Math.hypot(Se,ve);return B.sheet={vx:Ae*Se/Ke,vz:Ae*ve/Ke},B.sheet}return null}function I(B){let D=!1;for(let J of N){let{pool:se}=J;J.spilling=se.spill>1e-7?J.spilling+B:0;let Q=J.spilling>.8?Math.min(1,se.spill/(.6*J.flow)):0;J.rush+=(Q-J.rush)*Math.min(1,B*(Q>J.rush?1.5:.6)),J.rush<.01&&(J.rush=0),(se.volume>0||J.rush>0)&&(D=!0)}return D}let H=new ht,L=new ht,F=new ht().setFromAxisAngle(m_,Math.PI),z=!1,j=null,K=.9,re=0,ee=0,ue=0,$=0,q=!1;function G(B){if(!(B.launch&&!B.object.visible)){if(!B.active&&B!==T&&!B.launch){for(let D=0;D<6;D++)X(B);for(let D of B.particles)D.old.copy(D.p),D.v.set(0,0,0)}B.active=!0,B.quiet=0}}function xe(B){if(j)return!1;if(B==="chair"&&a)return a.activate(e.position),!0;let D=c.find(J=>J.name===B);if(!D||D.launch)return!1;if(G(D),D===T){e.getWorldDirection(h),h.y=0;let J=T.particles[0].v;J.addScaledVector(h.normalize(),4.25),J.y=Math.max(1.48,J.y+1.48),J.clampLength(0,7.5),D.impactUntil=ee+.9,$=.28,n("kick",l.position)}else j=D,D.lifted=ee,D.initial?(H.multiplyQuaternions(D.object.quaternion,D.initial),z=f.set(0,0,1).applyQuaternion(H).dot(e.getWorldDirection(h))>0):(H.copy(e.quaternion),z=!1),K=.9,n(D.sound||"cloth",D.object.position);return!0}function be(B,D=qc){if(!j)return!1;e.getWorldDirection(h);for(let J of j.particles)J.v.copy(D||qc).multiplyScalar(B?.45:.22),B&&(J.v.addScaledVector(h,j.toss??4.7),J.v.y+=1.02+J.rest.x*1.8),J.v.clampLength(0,7.5);return j.impactUntil=B?ee+.8:0,G(j),n(j.sound||"cloth",j.object.position),j=null,!0}function Te(){j=null,q=!1;for(let B of N)B.rush=B.spilling=0;ue=$=re=ee=0;for(let B of c){for(let D of B.particles)D.immersion=0,D.p.copy(D.start),D.old.copy(D.start),D.v.set(0,0,0);B.restore(),B.age=B.nextWave=0,B.active=!1,B.impactUntil=0}a?.reset()}let ge=new Rt,_e=new Tn;function Fe(B,D,J){return D.drifter?.visible||!B.intersectBox(D,f)?J:Math.min(J,Math.max(.18,f.distanceTo(B.origin)-.136))}function W(){e.getWorldDirection(h),g.set(e.position,h);let B=K;for(let D of p)B=Fe(g,D,B);for(let D of _){ph(_e.origin,g.origin,D),_e.direction.set(h.x*D.c-h.z*D.s,h.y,h.x*D.s+h.z*D.c);for(let J of D.bounds)B=Fe(_e,J,B)}d.copy(e.position).addScaledVector(h,B),L.copy(e.quaternion),z&&L.multiply(F)}function Ge(B,D,J){if(D.drifter?.visible)return;let{p:se,radius:Q}=B,{min:me,max:Ce}=D,Ee=J?ph(ge,se,J):se;if(Ee.x+Q<=me.x||Ee.x-Q>=Ce.x||Ee.y+Q<=me.y||Ee.y-Q>=Ce.y||Ee.z+Q<=me.z||Ee.z-Q>=Ce.z)return;f.copy(Ee).clamp(me,Ce).sub(Ee);let we=f.length();if(we>=Q)return;if(we<1e-8){let Y=Math.min(Ee.x-me.x,Ce.x-Ee.x),pe=Math.min(Ee.y-me.y,Ce.y-Ee.y),Me=Math.min(Ee.z-me.z,Ce.z-Ee.z),Ae=Math.min(Y,pe,Me);Ae===Y?f.set(Ee.x-me.x===Y?1:-1,0,0):Ae===pe?f.set(0,Ee.y-me.y===pe?1:-1,0):f.set(0,0,Ee.z-me.z===Me?1:-1),we=-Ae}else f.multiplyScalar(1/we);if(J&&f.set(f.x*J.c+f.z*J.s,f.y,f.z*J.c-f.x*J.s),se.addScaledVector(f,we-Q),B===de){B.displaced=!0;let Y=B.v.dot(f);Y>0&&B.v.addScaledVector(f,-Y);return}f.y<-.48&&(B.ground=!0,B.support=J);let Ue=B.v.dot(f);Ue>B.speed&&(B.speed=Ue,B.hit.copy(f))}function ce(B){let D=M[Zt(Math.floor((B.p.x+7)*2),0,M.length-1)];for(let J of D)Ge(B,J);for(let J of _){let se=B.p.x-J.origin.x,Q=B.p.z-J.origin.z;if(!(se*se+Q*Q>J.reach2))for(let me of J.bounds)Ge(B,me,J)}}let de=Ps(e.position,.133);function ye(B,D,J=qc){let se=Math.max(1,Math.ceil(D.length()/.065));de.p=B,de.v=J;for(let Q=0;Q<se;Q++)B.addScaledVector(D,1/se),de.displaced=!1,ce(de),de.displaced&&ce(de),B.x=Zt(B.x,-6.01,7.665),B.y=Zt(B.y,.14,2.67),B.z=Zt(B.z,-1.21,B.x>4?1.49:1.47)}function Pe(B){for(let D of v)if(D.moved)for(let J of B.particles){ph(ge,J.p,D);for(let se of D.bounds)if(se.distanceToPoint(ge)<J.radius+.025)return!0}return!1}function le(B,D){if(!(j&&(B===j||D===j)&&ee-j.lifted<.32))for(let J of B.particles)for(let se of D.particles){let Q=J.radius+se.radius,me=J.p.distanceToSquared(se.p);if(me>=Q*Q||me<1e-10)continue;let Ce=Math.sqrt(me);f.subVectors(J.p,se.p).multiplyScalar(1/Ce);let Ee=B===j?.12:D===j?.88:(D.mass||1)/((B.mass||1)+(D.mass||1)),we=se.v.dot(f)-J.v.dot(f),Ue=we*Math.min(1.6,Math.sqrt(((B===j?0:D.mass)||1)/(B.mass||1)));B.knock&&B!==j&&Ue>2.4&&(G(B),B.knock(f,Ue*1.3));let Y=we*Math.min(1.6,Math.sqrt(((D===j?0:B.mass)||1)/(D.mass||1)));D.knock&&D!==j&&Y>2.4&&(G(D),D.knock(m.copy(f).negate(),Y*1.3)),we>1.25&&(!B.active||!D.active)&&(!B.active&&D.impactUntil>ee&&G(B),!D.active&&B.impactUntil>ee&&G(D),f.subVectors(J.p,se.p).normalize());let pe=Math.min(Q-Ce,.004);B.active&&J.p.addScaledVector(f,pe*(D.active?Ee:1)),D.active&&se.p.addScaledVector(f,-pe*(B.active?1-Ee:1)),f.y>.6&&(J.ground=!0),f.y<-.6&&(se.ground=!0)}}c.forEach((B,D)=>{B.phase=D*2.4,B.age=B.nextWave=0,B.density??=B===T?.15:.34;for(let J of B.particles)J.hit=new Rt,J.immersion=0});function Z(B,D){let J=k(B),{v:se,p:Q}=B;if(J>0){let me=Math.hypot(se.x,se.z),Ce=!B.immersion&&se.y<-.6;if((Ce||me>.28)&&ee>=D.nextWave&&(R.pool?R.pool.impact(Q.x,Q.z,Ce?Math.min(.5,-se.y*.2):.08,B.radius*1.6+.01):r.disturb(Q.x,Q.z,Ce?Math.min(.42,-se.y*.1):Math.min(.12,me*.075)),D.nextWave=ee+.16),D!==j){let Ee=Math.min(1,J*6)*(D.heavy?.04:1),we=D.phase+D.age*.52,Ue=R.pool?.08:1,Y=Zt(R.vx,-1.6,1.6)+Ue*.17*Math.cos(we),pe=Zt(R.vz,-1.6,1.6)+Ue*(.18*Math.sin(.81*we)-.12*Q.z);se.x+=(Y-se.x)*Xt*3*Ee,se.z+=(pe-se.z)*Xt*3*Ee;let Me=1+.09*Math.sin(D.phase+D.age*3.6);se.y+=Xt*(9.81*Math.min(3,Me*J/D.density)-se.y*6*Ee)}}B.immersion=J}let C=[385,29];function A(B){B.age+=Xt,B.forces?.(Xt,j===B);for(let D of B.particles){if(D.old.copy(D.p),D.ground=!1,D.support=null,D.speed=0,j===B){f.copy(D.rest).applyQuaternion(H).add(d).sub(D.p);let[J,se]=B.grip||C;D.v.addScaledVector(f,Xt*J).multiplyScalar(Math.exp(-Xt*se))}else D.v.y-=9.81*Xt,D.v.multiplyScalar(B===T?.999:.996);q?(Z(D,B),V(D,B)):D.sheet=null,D.p.addScaledVector(D.v.clampLength(0,8),Xt)}}function X(B){for(let{a:D,b:J,length:se,strength:Q}of B.links){f.subVectors(J.p,D.p);let me=.5*Q*(1-se/Math.max(f.length(),1e-5));D.p.addScaledVector(f,me),J.p.addScaledVector(f,-me)}B.constrain?.();for(let D of B.particles)ce(D)}function te(B){let D=B===T,J=!1,se=0;for(let Q of B.particles){if(Q.v.subVectors(Q.p,Q.old).multiplyScalar(1/Xt),Q.speed>.58){let we=D?.62:B.heavy?.04:.075;Q.v.addScaledVector(Q.hit,-Q.speed*we-Q.hit.dot(Q.v)),Q.speed>(B.heavy?.75:1.28)&&B!==j&&ee>ue&&(ue=ee+.13,n(D?"bounce":B.impact||(B.heavy?"thud":"bump"),Q.p,Q.speed))}B.motion?.(Xt,B===j,Q.ground,Q.speed,n);let me=Q.sheet||Q.support,Ce=me?.vx||0,Ee=me?.vz||0;if(Q.ground&&B.rolling?.())J=!0;else if(Q.ground){J=!0;let we=D?.011:.163;Q.v.x+=(Ce-Q.v.x)*we,Q.v.z+=(Ee-Q.v.z)*we}if(Q.v.clampLength(0,7.5),D){u.set(Q.v.z-Ee,0,Ce-Q.v.x);let we=u.length()*Xt/Q.radius;we>1e-7&&l.quaternion.premultiply(x.setFromAxisAngle(u.normalize(),we))}se=Math.max(se,Q.v.lengthSq())}if(B.quiet=J&&se<.0025&&!B.particles.some(Q=>Q.sheet)&&!B.restless?.()?B.quiet+Xt:0,B!==j&&B.quiet>.22){B.active=!1;for(let Q of B.particles)Q.v.set(0,0,0)}}function ae(){ee+=Xt,j&&H.slerp(L,.12);for(let B of c)B.active&&A(B);for(let B=0;B<4;B++){for(let D=0;D<c.length;D++){let J=c[D];if(!(J.launch&&!J.object.visible))for(let se=D+1;se<c.length;se++){let Q=c[se];Q.launch&&!Q.object.visible||!(J.active||Q.active)||J.object.position.distanceToSquared(Q.object.position)>1.27||le(J,Q)}}for(let D of c)D.active&&X(D)}for(let B of c)B.active&&(B.changed=!0,te(B))}function oe(B,D=qc){let J=Zt(B,0,.066);if($-=J,$<=0&&D&&D.lengthSq()>.012&&(a&&e.position.y<1.45&&(m.subVectors(a.position,e.position),m.y=0,m.lengthSq()<.258&&m.dot(D)>0&&(a.push(e.position,Math.min(1.35,D.length()*.66),m.x*D.z-m.z*D.x),$=.18)),l&&(m.subVectors(l.position,e.position),m.lengthSq()<.094&&m.dot(D)>0))){G(T);let se=T.particles[0].v;se.addScaledVector(D,1.2).clampLength(0,5),se.y=Math.max(se.y,.84),T.impactUntil=ee+.7,$=.27,n("kick",l.position)}if($<=0&&D&&D.lengthSq()>.012)for(let se of w){if(se===j||(m.subVectors(se.object.position,e.position),se.height>.5&&(m.y=Math.max(0,Math.abs(m.y)-se.height*.8)),m.lengthSq()>.1||m.dot(D)<=0))continue;G(se),se.particles[0].v.addScaledVector(D,.2).clampLength(0,.8),se.knock(D,6+D.length()*1.5),$=.3,n(se.sound||"clank",se.object.position)}if(q=(r?.wet||!1)|I(J),q){for(let se of c)if(!se.active){for(let Q of se.particles)if(!(k(Q)<se.density+.035&&!(se.launch&&V(Q,se)))){se.launch?.(),G(se);break}}}a?.update(J),re+=J;for(let se=Math.floor(re/Xt);se>0;se--){if(re-=Xt,y(se)){for(let Q of c)!Q.active&&(!Q.launch||Q.object.visible)&&Pe(Q)&&G(Q);de.p=e.position,de.v=D,de.displaced=!1;for(let Q of v)if(Q.moved)for(let me of Q.bounds)Ge(de,me,Q);de.displaced&&ce(de)}j&&W(),c.some(Q=>Q.active)&&ae()}for(let se of c)se.changed&&(se.sync(),se.changed=!1)}return{update:oe,reset:Te,activate:xe,release:be,move:ye,blockers:S,bodies:c,sinks(B,D){N=Object.entries(g_).filter(([J])=>B[J]).map(([J,se])=>({...se,pool:B[J],flow:D[J].flow*D[J].speed,rush:0,spilling:0}))},holding:()=>j!==null,held:()=>j,particle:Ps,add(B){B.phase=c.length*2.4,B.age=B.nextWave=0,B.density??=.34;for(let D of B.particles)D.hit??=new Rt,D.immersion??=0;return c.push(B),B},wake:G,adjust(B){K=Zt(K+B,.58,2.2)}}}var __=[{key:"living",center:[-5.119,.484,.053],rim:.526,drifter:"candle"},{key:"bedroom",center:[5.227,.618,1.239],rim:.656}],b_=.013,jp=[.015,.04],Zp=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,M_=`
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
}`,w_=`
varying vec2 vUv;
uniform float lit;
void main(){
  vec2 p=vUv*2.-1.;
  float d=dot(p,p);
  float a=(exp(-d*4.)*.42+exp(-d*28.)*.45)*lit*(1.-smoothstep(.8,1.,d));
  gl_FragColor=vec4(vec3(1.,.62,.27)*a,a);
}`,S_=`
uniform float fade;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float a=(1.-smoothstep(.2,1.,dot(p,p)))*fade;
  gl_FragColor=vec4(vec3(.62,.61,.6),a*.32);
}`;function Kp(s,e,t,n,i){let r={transparent:!0,depthWrite:!1,blending:Ei,side:Mt},o=new kt(1,1).translate(0,.5,0),a=new kt(1,1),c={},l=__.map((x,g)=>{let p=new Xe(o,new Je({vertexShader:Zp,fragmentShader:M_,...r,uniforms:{lit:{value:0},sway:{value:0},time:{value:0}}})),_=new Xe(a,new Je({vertexShader:Zp,fragmentShader:w_,...r,uniforms:{lit:{value:0}}}));_.scale.setScalar(.26),_.renderOrder=p.renderOrder=2;let v=18,y=new Float32Array(v*3),S=new et;S.setAttribute("position",new ke(y,3));let M=new rn(S,new Je({vertexShader:"uniform float size;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*(.6+position.y*30.)/-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:S_,transparent:!0,depthWrite:!1,uniforms:{fade:{value:0},size:{value:900*.0045}}}));M.frustumCulled=p.frustumCulled=_.frustumCulled=!1,p.visible=_.visible=M.visible=!1,s.add(p,_,M);let T=new P(...x.center);return{...x,id:"candle:"+x.key,flame:p,halo:_,smoke:M,positions:y,on:!1,lit:0,snuffed:-10,seed:g*17.3,local:new P(0,x.rim-b_-T.y,0),base:new P,center:T,sphere:new rt(T.clone(),.06),body:x.drifter?t.bodies.find(E=>E.name===x.drifter):null}}),h=new P,u=new P;function d(x){let g=l.find(p=>p.id===x);return g?(g.on=!g.on,g.on||(g.snuffed=g.time??0),g):null}function f(){for(let x of l)x.on&&(x.on=!1,x.snuffed=x.time??0)}function m(x,g,p){l.forEach((_,v)=>{_.time=x;let{flame:y,halo:S,smoke:M,body:T}=_,E=T?.object.visible;E?(_.base.copy(_.local),_.base.y+=T.object.userData.lift||0,_.base.applyQuaternion(T.object.quaternion).add(T.object.position)):_.base.copy(_.local).add(_.center),_.sphere.center.set(_.base.x,_.base.y-.03,_.base.z),_.on&&!E&&n.wet&&(n.sample(_.base.x,_.base.z,c),c.depth>0&&c.level>_.base.y-.004&&(_.on=!1,_.snuffed=x)),_.lit=tt.damp(_.lit,+_.on,_.on?6:16,g);let b=_.seed+x,w=.86+.08*Math.sin(b*11.3)+.05*Math.sin(b*23.7+1.3)+.04*Math.sin(b*5.1+_.seed),R=p*(.3+.3*Math.sin(b*1.7))*Math.sin(b*7.9),N=_.lit>.01;if(y.visible=S.visible=N,N){y.position.copy(_.base),u.subVectors(e.position,_.base),y.rotation.set(0,Math.atan2(u.x,u.z),0);let k=Math.min(1,_.lit*1.25);y.scale.set(jp[0]*(.85+.15*k),jp[1]*k*w*(1+.15*Math.abs(R)),1),y.material.uniforms.lit.value=k,y.material.uniforms.sway.value=.12*R,y.material.uniforms.time.value=x+_.seed,S.position.copy(_.base).add(h.set(0,.012,0)),S.quaternion.copy(e.quaternion),S.material.uniforms.lit.value=_.lit*w}i.candles.value[v].set(_.base.x,_.base.y+.014,_.base.z,_.lit*w);let O=x-_.snuffed;if(M.visible=O<3.2,M.visible){M.position.copy(_.base);let k=_.positions;for(let V=0;V<k.length/3;V++){let I=O*.075-V*.0055;k[3*V]=.006*Math.sin(I*90+_.seed)*I*12,k[3*V+1]=I<0?-50:I+.004,k[3*V+2]=.006*Math.cos(I*70+_.seed)*I*12}M.geometry.attributes.position.needsUpdate=!0,M.material.uniforms.fade.value=(1-Math.min(1,O/3.2))*Math.min(1,O*8)}})}return{list:l,toggle:d,out:f,update:m,any:()=>l.some(x=>x.on)}}var T_=[[-5.252,.51,.039],[-.211,.946,-1.086],[5.565,.649,1.5],[1.742,1.038,.201]],pt=5,gh=.19,$p=12,A_=`
varying vec3 vNormal;varying vec2 vUv;
void main(){vNormal=normal;vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,E_=`
uniform float light;varying vec3 vNormal;varying vec2 vUv;
void main(){
  vec3 n=normalize(vNormal);
  float shade=.72+.28*abs(n.y);
  // Faint quilting and a deckled feel so the sheet reads as paper.
  float quilt=.97+.03*sin(vUv.x*80.)*sin(vUv.y*80.);
  gl_FragColor=vec4(vec3(.96,.955,.94)*shade*quilt*light,1.);
}`;function C_(s,[e,t,n]){let i=t,r=new P;for(let o of s.values())for(let a of o.children){if(a.userData.file!=="objects.webp")continue;let c=a.geometry.attributes.position;for(let l=0;l<c.count;l++)r.fromBufferAttribute(c,l),Math.abs(r.y-t)<.14&&(r.x-e)**2+(r.z-n)**2<9e-4&&(i=Math.max(i,r.y))}return i}function Jp(s,e,t,n){let i=T_.map(m=>{let x=new P(...m);return x.y=C_(t,m),{centre:x,sphere:new rt(x.clone().setY(x.y-.03),.085)}}),r=new Je({vertexShader:A_,fragmentShader:E_,side:Mt,uniforms:{light:{value:1}}}),o=[],a=new P,c=new P,l=new P,h=new P,u=0;function d(m){let x=new kt(1,1,pt-1,pt-1);x.attributes.position.setUsage(wt);let g=new Xe(x,r);g.frustumCulled=!1,g.visible=!1,g.name="tissue",s.add(g);let p=[],_=[];for(let M=0;M<pt*pt;M++){let T=e.particle(new P(0,-5,0),.007);T.rest=new P,p.push(T)}let v=gh/(pt-1),y=(M,T,E)=>_.push({a:p[M],b:p[T],length:v*Math.hypot(M%pt-T%pt,(M/pt|0)-(T/pt|0)),strength:E});for(let M=0;M<pt*pt;M++){let T=M%pt,E=M/pt|0;T&&y(M,M-1,.9),E&&y(M,M-pt,.9),T&&E&&(y(M,M-pt-1,.45),y(M-1,M-pt,.45)),T>1&&y(M,M-2,.08),E>1&&y(M,M-2*pt,.08)}let S={name:"tissue:"+m,object:g,particles:p,links:_,quiet:0,density:.12,mass:.02,launch(){},impact:"cloth",sound:"cloth",forces(M){a.subVectors(p[pt*pt-1].p,p[0].p),c.subVectors(p[pt*(pt-1)].p,p[pt-1].p),l.crossVectors(a,c);let T=l.length();if(T<1e-6)return;l.multiplyScalar(1/T);let E=Math.sin(S.age*5.1+S.phase)*1.6;for(let b of p){h.copy(b.v);let w=h.dot(l);b.v.addScaledVector(l,-w*Math.min(1,16*M)),b.v.x*=Math.exp(-.25*M),b.v.z*=Math.exp(-.25*M),b.v.y*=Math.exp(-1.1*M),b.v.x+=E*M*l.z*.6,b.v.z-=E*M*l.x*.6}},sync(){let M=g.geometry.attributes.position;for(let T=0;T<pt*pt;T++){let E=T%pt,b=T/pt|0,w=p[(pt-1-b)*pt+E].p;M.setXYZ(T,w.x,w.y,w.z)}M.needsUpdate=!0,g.geometry.computeVertexNormals()},restore(){g.visible=!1;for(let M of p)M.p.set(0,-5,0)}};return e.add(S)}function f(m){o.length<$p&&o.push(d(o.length));let x=o[u];u=(u+1)%$p;let{centre:g}=m,p=Math.random()*Math.PI,_=Math.cos(p),v=Math.sin(p),y=gh/(pt-1),S=1.1+Math.random()*.4,M=.5+Math.random()*.35,T=Math.random()*2*Math.PI,E=M*Math.cos(T),b=M*Math.sin(T);x.particles.forEach((w,R)=>{let N=(R%pt-(pt-1)/2)*y,O=(R/pt|0)*y,k=.012*Math.sin(R*2.7);w.p.set(g.x+N*_+k*v,g.y+.005+O*.9,g.z+N*v-k*_),w.old.copy(w.p),w.v.set(E,S*(.55+.45*O/gh),b)}),x.object.visible=!0,x.active=!0,x.quiet=0,x.sync(),n("cloth",g,1.2)}return{pick(m,x){let g=null,p=x;return i.forEach((_,v)=>{if(m.intersectSphere(_.sphere,a)){let y=a.distanceTo(m.origin);y<p&&(p=y,g="tissues:"+v)}}),g},activate(m){let x=Number(m.split(":")[1]);return i[x]?(f(i[x]),!0):!1},light(m){r.uniforms.light.value=m}}}var No=96,R_=`
varying vec3 vNormal;varying float vAlong;attribute float along;
void main(){vNormal=normal;vAlong=along;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,I_=`
uniform float light;uniform vec3 tint;varying vec3 vNormal;varying float vAlong;
void main(){
  float shade=.84+.16*abs(normalize(vNormal).y);
  // Perforations every sheet length.
  float perf=smoothstep(.0,.004,abs(fract(vAlong/.11)-.5)-.494);
  gl_FragColor=vec4(tint*shade*(.93+.07*perf)*light,1.);
}`;function Qp(s,e,t,n,i,r,o){let a=new et,c=new Float32Array(No*6),l=new Float32Array(No*2),h=[];for(let v=0;v<No-1;v++){let y=2*v;h.push(y,y+1,y+2,y+1,y+3,y+2)}a.setAttribute("position",new ke(c,3).setUsage(wt)),a.setAttribute("along",new ke(l,1).setUsage(wt)),a.setIndex(h),a.setDrawRange(0,0);let u=new Xe(a,t);u.frustumCulled=!1,u.visible=!1,s.add(u);let d=new P,f=new P,m=new P,x=new P,g=new P,p=!0,_={name:n,object:u,particles:[],links:[],quiet:0,density:.3,mass:.05,launch(){},impact:"cloth",sound:"cloth",forces(v){for(let y of _.particles)y.v.multiplyScalar(Math.exp(-1.8*v))},constrain(){if(!p||!_.particles.length)return;let v=_.particles[0];v.p.copy(g),v.v.set(0,0,0)},sync(){let v=_.particles,y=new Float32Array(v.length*6);m.copy(r);let S=0;for(let M=0;M<v.length;M++){let T=v[M].p,E=v[Math.min(M+1,v.length-1)].p,b=v[Math.max(M-1,0)].p;d.subVectors(E,b),M&&(S+=v[M].p.distanceTo(v[M-1].p));let w=d.length();f.copy(m),w>1e-5&&(d.multiplyScalar(1/w),f.addScaledVector(d,-f.dot(d))),f.lengthSq()<1e-6?f.copy(m):f.normalize(),f.dot(m)<0&&f.negate(),m.copy(f),x.crossVectors(d,f),c.set([T.x-f.x*i/2,T.y-f.y*i/2,T.z-f.z*i/2,T.x+f.x*i/2,T.y+f.y*i/2,T.z+f.z*i/2],6*M),y.set([x.x,x.y,x.z,x.x,x.y,x.z],6*M),l[2*M]=l[2*M+1]=S}a.setAttribute("normal",new ke(y,3)),a.attributes.position.needsUpdate=!0,a.attributes.along.needsUpdate=!0,a.setDrawRange(0,Math.max(0,v.length-1)*6)},restore(){_.particles.length=_.links.length=0,u.visible=!1,p=!0,a.setDrawRange(0,0)},start(v){_.restore(),g.copy(v),_.append(v),u.visible=!0,e.wake(_)},append(v){if(_.particles.length>=No)return!1;let y=e.particle(v.clone(),.006);y.rest=new P,y.hit=new P,y.immersion=0;let S=_.particles.at(-1);return _.particles.push(y),S&&_.links.push({a:S,b:y,length:o,strength:.95}),!0},hang(v){let y=Math.min(No,Math.round(v/o)+1);for(;_.particles.length<y;)_.append(g);_.particles.forEach((S,M)=>{let T=g.y-M*o,E=Math.max(0,.008-T);S.p.set(g.x+E*.8,Math.max(.008,T)+.004*Math.sin(E*60),g.z+E*.3*Math.sin(E*9)),S.old.copy(S.p),S.v.set(0,0,0)}),_.active=!0,_.quiet=0},tear(){p=!1,e.wake(_),_.quiet=0},get length(){return Math.max(0,_.particles.length-1)*o},get pinned(){return p}};return e.add(_)}function em(s,e,t){let n=new Je({vertexShader:R_,fragmentShader:I_,side:Mt,uniforms:{light:{value:1},tint:{value:new Re(.95,.945,.93)}}}),i=n.clone();i.uniforms={light:n.uniforms.light,tint:{value:new Re(.97,.965,.95)}};let r=new P,o=e.bodies.find(m=>m.name==="loose:toilet paper"),a=new P(-.375,1.177,-1.084),c=new rt(new P(-.375,1.13,-1.084),.07),l=Qp(s,e,n,"paper:toilet",.095,new P(1,0,0),.035),h=!1,u=new P,d=[{id:"paper:holder",pin:new P(-.571,.655,-.62),area:new We(new P(-.69,.58,-.69),new P(-.55,.73,-.55)),width:.098,across:new P(0,0,1),seg:.03,step:.2,tearAt:.95},{id:"paper:towel",pin:new P(-1.026,1.329,.255),area:new We(new P(-1.14,1.27,.19),new P(-.91,1.45,.32)),width:.2,across:new P(1,0,0),seg:.03,step:.15,tearAt:.3}];for(let m of d)m.sheets=[0,1,2].map(x=>Qp(s,e,m.id==="paper:towel"?i:n,m.id+x,m.width,m.across,m.seg)),m.sheet=0;function f(m){let x=m.sheets[m.sheet];if((!x.pinned||!x.object.visible)&&x.start(m.pin),x.length>=m.tearAt-.01){x.tear(),m.sheet=(m.sheet+1)%m.sheets.length,t("cloth",m.pin,3);return}x.hang(x.length+m.step),t("cloth",m.pin,1.4)}return{pick(m,x){if(o&&m.intersectSphere(c,r)&&r.distanceTo(m.origin)<x&&!o.lying())return"paper:toilet";for(let g of d)if(m.intersectBox(g.area,r)&&r.distanceTo(m.origin)<x)return g.id;return null},activate(m){if(m==="paper:toilet")return o?(e.wake(o),o.tumble(new P(0,0,1),3.2),o.particles[0].v.set((Math.random()-.5)*.3,.5,1.05),l.start(a.clone().setZ(-1.03).setY(1.095)),u.copy(o.particles[0].p),h=!0,t("cloth",a,1.5),!0):!1;let x=d.find(g=>g.id===m);return x?(f(x),!0):!1},update(){if(!h||!o||!l.object.visible)return;let m=o.particles[0].p;u.distanceTo(m)>.035&&(u.copy(m),(l.particles.length>70||!l.append(m))&&(h=!1),l.active=!0,l.quiet=0)},reset(){h=!1;for(let m of d)m.sheet=0},light(m){n.uniforms.light.value=m}}}var P_=`
attribute float size;attribute float alpha;varying float vAlpha;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  vAlpha=alpha;
  gl_PointSize=size*900./max(.05,-mv.z);
  gl_Position=projectionMatrix*mv;
}`,L_=`
uniform vec3 color;uniform float light;varying float vAlpha;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  if(r>1.)discard;
  float soft=(1.-r)*(1.-r);
  gl_FragColor=vec4(color*light,vAlpha*soft);
}`;function tm(s,e,t){let n=new Float32Array(e*3),i=new Float32Array(e),r=new Float32Array(e),o=new et;o.setAttribute("position",new ke(n,3).setUsage(wt)),o.setAttribute("size",new ke(i,1).setUsage(wt)),o.setAttribute("alpha",new ke(r,1).setUsage(wt));let a=new Je({vertexShader:P_,fragmentShader:L_,transparent:!0,depthWrite:!1,uniforms:{color:{value:new Re(t)},light:{value:1}}}),c=new rn(o,a);c.frustumCulled=!1,c.renderOrder=3,c.visible=!1,s.add(c);let l=Array.from({length:e},()=>({p:new P,v:new P,age:0,life:0,from:0,to:0,opacity:0,rise:0,drag:0})),h=0,u=0;return{list:l,emit(d,f,{life:m=2,from:x=.02,to:g=.12,opacity:p=.4,rise:_=.3,drag:v=2}={}){let y=l[h];return h=(h+1)%e,y.p.copy(d),y.v.copy(f),y.age=0,y.life=m*(.8+.4*Math.random()),Object.assign(y,{from:x,to:g,opacity:p,rise:_,drag:v}),y},update(d,f){u=0,l.forEach((m,x)=>{if(m.age>=m.life){r[x]=0;return}m.age+=d,m.v.multiplyScalar(Math.exp(-m.drag*d)),m.v.y+=m.rise*d,m.p.addScaledVector(m.v,d),f?.(m);let g=Math.min(1,m.age/m.life);n.set([m.p.x,m.p.y,m.p.z],3*x),i[x]=m.from+(m.to-m.from)*Math.sqrt(g),r[x]=m.opacity*Math.min(1,m.age*8)*(1-g)*(1-g),u++}),c.visible=u>0,u&&(o.attributes.position.needsUpdate=!0,o.attributes.size.needsUpdate=!0,o.attributes.alpha.needsUpdate=!0)},light(d){a.uniforms.light.value=d},clear(){for(let d of l)d.age=d.life=0}}}var D_=(s,e,t,n)=>{let i=new We(new P(...s),new P(...e));return{box:i,inside:r=>i.containsPoint(r),x:t,z:n}},U_=D_([-1.272,.955,-1.288],[-1.204,1.222,-1],-1.24,-1.145),Ls=new P(-1.226,.962,-1.145),N_=new We(new P(-1.29,.94,-1.3),new P(-.85,1.23,-.86)),F_={x:-2.718,z:-.848,box:new We(new P(-2.85,1.118,-.98),new P(-2.59,1.2,-.72)),inside:s=>s.y>=1.118&&(s.x+2.718)**2+(s.z+.848)**2<=.125**2},nm=new P(-2.718,1.13,-.952),O_=new We(new P(-2.84,.94,-.96),new P(-2.6,1.17,-.74)),B_=12,z_=`
uniform float glow;varying vec2 vUv;
void main(){
  vec2 p=abs(vUv-.5)*2.;
  float edge=smoothstep(1.,.72,max(p.x,p.y));
  // Two hot elements, top and bottom, and the warm air between them.
  float bars=exp(-pow((vUv.y-.84)*16.,2.))+exp(-pow((vUv.y-.14)*16.,2.));
  vec3 c=vec3(1.,.42,.12)*(.55+.9*bars);
  gl_FragColor=vec4(c*glow*edge,1.);
}`;function im(s,e,t){let[n,i]=dh(e,[U_,F_]),r=n.size?Xc(n,Ls,"oven door"):null,o=i.size?Xc(i,nm,"rice lid"):null;r?.parent.add(r.object),o?.parent.add(o.object);let a=new Xe(new kt(.25,.165),new Je({vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:z_,transparent:!0,depthWrite:!1,blending:Ei,uniforms:{glow:{value:0}}}));a.rotation.y=-Math.PI/2,a.position.set(-1.2235,1.085,-1.145).sub(Ls),a.renderOrder=2,r?r.object.add(a):a.visible=!1;let c=tm(s,90,"#f4f2ee"),l={on:!1,until:0,open:0,shut:0,lidOpen:!1,lid:0,heat:0,lastTick:0,steamFrom:-10},h=0,u=new P,d=new P;function f(m){l.on?(l.on=!1,l.shut=1.3,t("drawer",Ls)):l.shut>.1?(l.shut=0,t("drawer",Ls)):(l.on=!0,l.until=m+B_,t("stove",Ls))}return{pick(m,x){return r&&m.intersectBox(N_,u)&&u.distanceTo(m.origin)<x?"oven":o&&m.intersectBox(O_,u)&&u.distanceTo(m.origin)<x?"rice":null},activate(m){return m==="oven"?(f(h),!0):m==="rice"?(l.lidOpen=!l.lidOpen,l.lidOpen&&(l.steamFrom=h),t("drawer",nm),!0):!1},update(m,x,g){if(h=m,l.on&&m>=l.until&&(l.on=!1,l.shut=.45,t("ding",Ls)),l.on&&m-l.lastTick>.5&&(l.lastTick=m,t("tick",Ls)),l.heat=tt.damp(l.heat,l.on?1:0,l.on?.9:1.6,x),a.material.uniforms.glow.value=l.heat*.85,l.open=tt.damp(l.open,l.shut,7,x),r&&(r.object.rotation.z=l.open),l.lid=tt.damp(l.lid,l.lidOpen?1.15:0,6,x),o&&(o.object.rotation.x=-l.lid),l.lid>.3){let p=Math.max(.25,1-(m-l.steamFrom)/5);Math.random()<x*40*p&&(u.set(-2.718+(Math.random()-.5)*.12,1.12,-.848+(Math.random()-.5)*.1),d.set((Math.random()-.5)*.06,.18+Math.random()*.12,(Math.random()-.5)*.06+.02),c.emit(u,d,{life:2.6,from:.03,to:.16,opacity:.22*p+.08,rise:.12,drag:.7}))}c.light(g),c.update(x)},reset(){Object.assign(l,{on:!1,open:0,shut:0,lidOpen:!1,lid:0,heat:0}),r&&(r.object.rotation.z=0),o&&(o.object.rotation.x=0),a.material.uniforms.glow.value=0,c.clear()}}}var{damp:Bn,clamp:hS,smoothstep:xh}=tt,k_=new Intl.DateTimeFormat("en-GB",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),sm=["living","office","bedroom"],rm={westN:.6,westS:.06,eastN:.96,eastS:.92},V_=new Re("#9ec9e7"),G_=new Re("#ec906d"),H_=new Re("#152343"),hn={sunrise:7,sunset:17.5,clouds:.18,wind:4};async function om(){try{let s=await fetch("https://api.open-meteo.com/v1/forecast?latitude=40.6782&longitude=-73.9442&current=cloud_cover,wind_speed_10m,weather_code&daily=sunrise,sunset&timezone=America%2FNew_York&forecast_days=1");if(!s.ok)return;let{daily:e,current:t}=await s.json(),n=i=>Number(i.slice(11,13))+Number(i.slice(14,16))/60;hn.sunrise=n(e.sunrise[0]),hn.sunset=n(e.sunset[0]),hn.clouds=t.cloud_cover*.01,hn.wind=t.wind_speed_10m,hn.weather=t.weather_code}catch{}}function am(s,e,t,n){let{groups:i,u:r,survey:o}=s,a=mp(t,i),c=kp(i,r,()=>f),l=Gp(i,a),h=Ap(e,i,t,n);r.film.value=c.fire;let u=i.get("projector")?.children.find(G=>G.userData.flag==="glow"),d=o.boxes.slice();d.push([-6.31,0,-1.36,-6.155,2.82,1.61],[7.804,0,-1.2,7.96,2.82,1.66]);let f=Wd(),m=Yp(i,t,d,a.foley,o,f,s.rooms),x=hp(e,i,r,t,f);m.sinks(x.pools,En);let g=Xd(e,t,f,r,x.copy,n),p=Jd(e,f,a.foley,m.blockers),_=Kp(e,t,m,f,r),v=Jp(e,m,s.rooms,a.foley),y=em(e,m,a.foley),S=im(e,s.rooms,a.foley),M=[v,y,S];function T(G,xe){for(let be of M){let Te=be.pick(G,xe);if(Te)return Te}return null}let E=1,b={flood:f,flock:p,record:l,candles:_,immersion:0,water:x.pools,screens:c,physics:m,mirrors:h,audio:a,boxes:d,lights:{living:!0,office:!0,bedroom:!0,kitchen_uc:!0,kitchen_ceil:!1},lamps:{living:!0,office:!0,bedroom:!0,bath:!0,hall:!0,happylight:!0},fans:{living:1,office:1,bedroom:1},speed:1,hue:!0,hues:{L:!0,R:!0},monitors:!0,mode:"live",blinds:{...rm}},w=-10,R=-10,N=-1,O=0;function k(){Object.assign(b,{purifier:!0,ac:!1,closetL:!1,closetR:!1,bathTap:!1,tubTap:!1,flushAt:-10,fridge:!1,freezer:!1,bathDoor:!0,shower:!1,valve:!1,tap:!1,stove:!1,lift:!1}),b.drawers=[!1,!1,!1],L(!1),Object.assign(b.blinds,rm),f.reset(),p.reset(),_.out(),b.immersion=0,m.reset(),x.reset(),y?.reset(),S?.reset()}k();function V(G){if(G)b.fans[G]=(b.fans[G]+1)%4;else{b.speed=(b.speed+1)%4;for(let xe of sm)b.fans[xe]=b.speed}}let I=s.rooms.get("office").children.filter(G=>G.userData.flag==="glow");function H(G){b.monitors=G,c.setMonitors(G);for(let xe of I)xe.material.uniforms.glow.value=G?1.8:0}H(b.monitors);function L(G){b.projector=G,c.project(G),u&&(u.material.uniforms.glow.value=G?4:0)}function F(){return b.projector||b.hue||b.monitors||[...Object.values(b.lamps),...Object.values(b.lights)].some(Boolean)}function z(G,xe,be){if(m.activate(G))return!0;if(G.startsWith("tissues:"))return v.activate(G);if(G.startsWith("paper:"))return y.activate(G);if(G==="oven"||G==="rice")return S.activate(G);let[Te,ge]=G.split(":");if(G==="vinyl")return l.activate();if(c.activate(G,xe))return a.foley("screen",i.get(G)?.position),!0;switch(Te){case"candle":{let _e=_.toggle(G);return _e?(a.foley(_e.on?"candle:light":"candle:blow",_e.base),!0):!1}case"duck":return p.activate(Number(ge),be),!0;case"drain":{let _e=b.water[ge];if(!_e)return!1;_e.open=!_e.open;let Fe=new P(...En[ge].drain);return _e.impact(Fe.x,Fe.z,.59,.045),a.foley(G,Fe),!0}case"tubTap":case"valve":return b[Te]=!b[Te],b[Te==="valve"?"tubTap":"valve"]=!1,a.foley(G,i.get("valve").position),!0;case"flush":if(be-b.flushAt<5)return!0;b.flushAt=be;break;case"closetL":case"closetR":case"bathTap":case"stove":case"fridge":case"freezer":case"bathDoor":case"tap":case"shower":case"lift":b[Te]=!b[Te];break;case"ac":case"vent":b.ac=!b.ac;break;case"purifier":b.purifier=!b.purifier;break;case"projector":case"bedRemote":L(!b.projector);break;case"drawer":b.drawers[ge]=!b.drawers[ge];break;case"blind":b.blinds[ge]=b.blinds[ge]>.4?.06:ge==="westN"?.71:.98;break;case"lamp":if(ge in b.lamps){b.lamps[ge]=!b.lamps[ge];break}b.lights[ge]=!b.lights[ge];break;case"switch":case"ceil":ge==="bath"?b.lamps.bath=!b.lamps.bath:b.lights[ge]=!b.lights[ge];break;case"mirror":if(ge==="hall"||ge==="bath")b.lamps[ge]=!b.lamps[ge];else return!1;break;case"fan":V(ge);break;case"hue":{let _e=b.hues;ge in _e?_e[ge]=!_e[ge]:_e.L=_e.R=!(_e.L||_e.R),b.hue=_e.L||_e.R;break}case"monitors":case"monitor":case"portraitMonitor":H(!b.monitors);break;case"master":{let _e=!F();for(let Fe of[b.lights,b.lamps])for(let W in Fe)Fe[W]=_e;_e||L(!1),b.hues.L=b.hues.R=b.hue=_e,H(_e);break}case"echo":return R=be,a.foley("alexa"),!0;case"reset":k();break;default:return!1}return a.foley(G,i.get(G)?.position),!0}function j(G,xe){for(let be of i.get(G).children){let Te=be.material.uniforms?.glow;Te&&(Te.value=xe)}}om(),setInterval(om,900*1e3);let K=W_(e),re=fp(e),ee=Nd(e,r,n),ue=new gn(new Jn(.012,1,.016),new Dt({color:4209207,metalness:.52}),4),$=new ft;ue.frustumCulled=!1,e.add(ue);function q(G,xe,be){let{lights:Te,lamps:ge}=b;if(l.update(G),xe>=O){let[D,J,se]=k_.format(new Date).split(":").map(Number);N=D+J/60+se/3600,O=xe+.25}let _e=b.mode==="live",Fe=b.mode==="day"?1:0,W=b.mode==="dusk"?1:0;if(_e){let D=Math.min(N-hn.sunrise,hn.sunset-N);Fe=xh(D,-.22,.83),W=(1-Fe)*xh(D,-.84,-.03)}r.day.value=Bn(r.day.value,Fe,11,G),r.dusk.value=Bn(r.dusk.value,W,11,G);let{x:Ge,z:ce}=t.position,de=Ge<-3.5?Te.living||ge.living:Ge<-.79?Te.kitchen_ceil||Te.kitchen_uc:Ge<1.48?ce<.28?ge.bath:ge.hall:Ge<4?Te.office||ge.office||ge.happylight:Te.bedroom||ge.bedroom;h.illuminate(r.day.value+.31*r.dusk.value,de),h.tick(),re(xe,r.day.value,r.dusk.value,t.position),e.background.copy(H_).lerp(V_,r.day.value).lerp(G_,r.dusk.value),r.time.value=xe,r.projector.value=Bn(r.projector.value,b.projector&&c.fire.image.readyState>=2?1:0,10,G);let ye=_e?xh(N,(hn.sunrise+hn.sunset)/2-1.25,(hn.sunrise+hn.sunset)/2+1.25):.83;r.solar.value.set(.06+ye,.06+1-ye);let Pe=c.getMode();Pe==="fireplace"?r.tvLight.value.setRGB(.63+.09*Math.sin(xe*9)+.04*Math.cos(xe*16),.158,.029):Pe==="spotify"?r.tvLight.value.setRGB(.062,.081,.071):Pe==="league"?r.tvLight.value.setRGB(.053,.078,.113):r.tvLight.value.setRGB(0,0,0),r.cloud.value.set(_e?1-hn.clouds*.63:1,0),r.air.value=.015*hn.wind+.17,r.breeze.value.set(b.fans.living*.52+(b.ac?1.45:0),b.fans.office*.47,b.fans.bedroom*.48);let le=i.get("vent");le.rotation.z=Bn(le.rotation.z,b.ac?.79+.14*Math.sin(xe*.736):0,5,G);for(let D of i.get("ac").children)D.userData.flag==="glow"&&(D.material.uniforms.glow.value=b.ac&&b.anyLight()?1.8:0);for(let D of i.get("purifier")?.children??[])D.userData.flag==="glow"&&(D.material.uniforms.glow.value=b.purifier?1.5:0);r.switches.value.set(+Te.living,+Te.office,+Te.bedroom,+Te.kitchen_ceil),r.lamps.value.set(+ge.living,+ge.office,+ge.bedroom,+Te.kitchen_uc),r.extra.value.set(+ge.bath,+ge.hall,+ge.happylight),r.hue.value.set(+b.hues.L,+b.hues.R),r.monitors.value=+b.monitors,r.fire.value=b.stove?.83+.17*Math.sin(xe*28):0,r.fridge.value=+(b.fridge||b.freezer);let Z=0;for(let[D,J]of Object.entries(b.blinds)){let se=i.get("blind:"+D);se.scale.y=Bn(se.scale.y,J,6,G),r.blinds.value.setComponent(Z++,1.04-.92*se.scale.y)}for(let D of sm){let J=i.get("fan:"+D);J.userData.rpm=Bn(J.userData.rpm||0,[0,1.05,3.5,8.7][b.fans[D]],2.5,G),J.rotation.y-=G*J.userData.rpm,j("ceil:"+D,Te[D]?3:0),j("lamp:"+D,ge[D]?D==="office"?1.53:D==="living"?1.12:1.7:0)}for(let D of["kitchen_uc","kitchen_ceil","bath","hall","happylight"])j("lamp:"+D,Te[D]??ge[D]?2.3:0);for(let D of["L","R"])j("hue:"+D,b.hues[D]?1.84:0);for(let[D,J]of[["bathDoor",1.605],["fridge",1.6],["freezer",1.6],["closetL",-1.77],["closetR",1.77]]){let se=i.get(D);se.rotation.y=Bn(se.rotation.y,b[D]?J:0,7,G)}let C=i.get("shower");C.scale.z=Bn(C.scale.z,b.shower?.19:1,7,G);for(let D=0;D<b.drawers.length;D++){let J=i.get("drawer:"+D),se=J.userData.origin.z+(b.drawers[D]?.405:0);J.position.z=Bn(J.position.z,se,8,G)}let A=i.get("valve");A.rotation.z=Bn(A.rotation.z,b.valve?-1.8:b.tubTap?1.12:0,8,G),x.update(xe,G,b,r.day.value+.31*r.dusk.value),f.update(G,i.get("bathDoor").rotation.y),p.update(xe,G),_.update(xe,G,r.air.value*(1+b.fans[Ge<0?"living":"bedroom"]*.4));let X=.022+.43*(r.day.value+.26*r.dusk.value)+.54*Number(de),te=g(G,xe,X);b.immersion>.5!=te>.5&&f.wet&&xe-w>.8&&(w=xe,f.disturb(t.position.x,t.position.z,.56),a.foley("splash")),b.immersion=te,ee(Ge);let ae=i.get("lift");ae.userData.open=Bn(ae.userData.open||0,+b.lift,7,G),ae.position.copy(ae.userData.origin),ae.position.y+=.2*ae.userData.open,ae.position.z+=.14*ae.userData.open;let oe=.036+.2*ae.userData.open,B=-.222+.14*ae.userData.open;$.rotation.x=Math.atan2(B,oe),$.scale.y=Math.hypot(oe,B);for(let D=0;D<4;D++)$.position.set(D<2?-4.899:-4.451,.37+oe/2,(D%2?.51:.36)+B/2),$.updateMatrix(),ue.setMatrixAt(D,$.matrix);ue.instanceMatrix.needsUpdate=!0,i.get("flames").visible=b.stove,j("flames",2*r.fire.value),i.get("coats").rotation.x=.013*Math.sin(xe*1.63)*r.air.value,j("echo",xe-R<3.6?2+Math.sin((xe-R)*5):0),i.get("hand:h").rotation.x=-N*Math.PI/6,i.get("hand:m").rotation.x=-N*2*Math.PI,i.get("hand:s").rotation.x=-N*120*Math.PI;for(let D of s.rooms.get("outside")?.children||[])D.userData.flag==="glow"&&(D.material.uniforms.glow.value=1.25*(1-r.day.value));K(xe,_e?hn.weather:0),c.update(xe,t.position.x),E=Bn(E,F()?.95:.18+.75*r.day.value,4,G),v.light(E),y.light(E),y.update(),S.update(xe,G,E),m.update(G,be),a.update(xe,b,_e?hn.weather:0,N)}return Object.assign(b,{activate:z,anyLight:F,update:q,pickExtra:T})}function W_(s){let e=new et,t=new Float32Array(1800);for(let r=0;r<t.length;r+=3)t[r]=r%2?-6.44-Math.random()*4:8.13+Math.random()*4,t[r+1]=Math.random()*6,t[r+2]=Math.random()*7-3.5;let n=new ke(t,3);e.setAttribute("position",n);let i=new rn(e,new Yi({size:.019,color:14412799,transparent:!0,opacity:.54}));return s.add(i),(r,o)=>{if(i.visible=o>=51,!i.visible)return;let a=o>=71&&o<=77;i.material.size=a?.027:.012;for(let c=1;c<t.length;c+=3)t[c]=5-(c*1.391+r*(a?.58:4.4))%6;n.needsUpdate=!0}}var mt=P,ui=s=>document.querySelector(s),{clamp:vh,damp:yh}=tt,X_=new Set(["ovenClock","hand:h","hand:m","hand:s","coats","flames","mirror:knife"]),q_={tapHandle:"tap",bathHandle:"bathTap",toilet:"flush"},Y_=(s,e)=>s.setAttribute("aria-pressed",String(!!e)),cm=new Set(["monitor","portraitMonitor"]);function lm(s,e,t,n){let i=ui("#view"),r=ui("#controls"),o=ui("#aim"),{groups:a,survey:c}=e,l=new mt,h=(Z,C)=>t.physics.move(Z,C,l),u=new Set,d=new Map,f=new qt(0,0,0,"YXZ"),m=!1,x=!1,g=null,p=0,_=0,v=null,y=null,S=0,M=new gs,T=new ze,E=3.65,b=[];for(let[Z,C]of a)if(!X_.has(Z))for(let A of C.children)A.isMesh&&A.userData.flag!=="mirror"&&!A.isReflector&&b.push(A);let w=t.physics.blockers,R=["mirror:hall","mirror:bath"].map(Z=>({id:Z,box:new We().setFromObject(a.get(Z).children[0])})),N=[],O=new mt,k=Object.entries(En).map(([Z,{drain:C}])=>({id:"drain:"+Z,area:new rt(new mt(...C),Z==="tub"?.074:Z==="bath"?.042:.055)})),V=k.find(Z=>Z.id==="drain:bath").area,I=w.find(Z=>Z.containsPoint(V.center)),H=new We(new mt(.99,.524,-1.17),new mt(1.11,.648,-.98)),L=[new rt(new mt(1.05,1.955,-.96),.102),new rt(new mt(1.05,.918,-1.12),.123)],F=[["tap",new We(new mt(-1.345,.748,-.118),new mt(-.952,.922,.254))],["tap",new We(new mt(-1.158,.92,.03),new mt(-.859,1.19,.143))],["bathTap",new We(new mt(.029,.7,-1.14),new mt(.506,.846,-.741))],["bathTap",new We(new mt(.211,.842,-1.145),new mt(.323,1.018,-.879))],["flush",new We(new mt(-.437,.2,-.88),new mt(-.165,.44,-.515))],["hue:L",new We(new mt(2.47,.735,-1.32),new mt(2.75,.82,-1.235))],["hue:R",new We(new mt(3.02,.735,-1.32),new mt(3.3,.82,-1.235))]],z=new rt(new mt(5.344,.745,1.367),.102),j=new We(new mt(4.721,1.662,-.92),new mt(6.012,2.391,-.905)),K=new We(new mt(-2.53,.915,-1.28),new mt(-1.82,.965,-.7)),re=["living","office","bedroom"].map(Z=>{let C="ceil:"+Z;return{id:C,sphere:new rt(a.get(C).position,.135)}}),ee=[[-6.11,-.96,-.32,"westN"],[-6.11,.53,1.23,"westS"],[7.75,-1.04,-.34,"eastN"],[7.75,.44,1.14,"eastS"]];function ue(Z=innerWidth/2,C=innerHeight/2){s.updateMatrixWorld(),T.set(Z/innerWidth*2-1,1-C/innerHeight*2),M.setFromCamera(T,s);let A=null,X=E,{origin:te,direction:ae}=M.ray;for(let D of w)D===I&&te.y>D.max.y&&M.ray.intersectsSphere(V)||M.ray.intersectBox(D,O)&&(X=Math.min(X,te.distanceTo(O)+.045));N.length=0,M.far=X;for(let D of M.intersectObjects(b,!1,N)){if(D.distance>X)break;if(!D.object.parent.visible||!D.object.visible)continue;let J=q_[D.object.name]||D.object.name;X=D.distance,J!=="sofa"&&J!=="bedding"&&(A={id:J,uv:D.uv});break}for(let D of t.candles.list)if(M.ray.intersectSphere(D.sphere,O)&&te.distanceTo(O)<X+.04)return{id:D.id};let oe=t.pickExtra(M.ray,X);if(oe)return{id:oe};let B=t.flock.pick(M.ray,X);if(B>=0)return{id:"duck:"+B};if(a.has("projector")&&M.ray.intersectSphere(z,O)&&te.distanceTo(O)<X)return{id:"projector"};if(t.projector&&M.ray.intersectBox(j,O)&&te.distanceTo(O)<X)return{id:"projector"};for(let D of L)if(M.ray.intersectSphere(D,O)&&te.distanceTo(O)<X)return{id:"valve"};if(M.ray.intersectBox(H,O)&&te.distanceTo(O)<X)return{id:"tubTap"};for(let{id:D,area:J}of k)if(te.y>J.center.y&&M.ray.intersectSphere(J,O)&&te.distanceTo(O)<X)return{id:D};for(let[D,J]of F)M.ray.intersectBox(J,O)&&te.distanceTo(O)<X&&(X=te.distanceTo(O),A={id:D});for(let D of re)if(M.ray.intersectSphere(D.sphere,O)&&te.distanceTo(O)<X)return{id:D.id};if(te.y>.93&&M.ray.intersectBox(K,O)&&te.distanceTo(O)<X)return{id:"stove"};if(Math.abs(ae.x)>1e-6)for(let[D,J,se,Q]of ee){let me=(D-te.x)/ae.x;if(!(me<.03||me>X||me>3.15)&&(M.ray.at(me,O),O.z>J&&O.z<se&&O.y<2.51&&O.y>(Q==="westN"?1.48:.858)))return{id:"blind:"+Q}}if(ae.z<0){for(let D of R)if(M.ray.intersectBox(D.box,O)&&te.distanceTo(O)<X)return{id:D.id}}return A}function $(){ui("#master span").textContent=t.anyLight()?"all lights off":"all lights on"}function q(Z){Z&&m&&document.exitPointerLock(),r.hidden=!Z,ui("#menu").setAttribute("aria-expanded",String(Z)),$()}function G(Z){let C=ui("#sound");Y_(C,Z),C.querySelector("span").textContent=Z?"sound on":"sound off"}function xe(Z,C){let A=t.activate(Z,C,S);return r.hidden||$(),A}function be(Z,C,A=0){if(t.physics.holding())return t.physics.release(A!==2,l),!0;if(A!==0)return!1;let X=ue(Z,C);return!!X&&xe(X.id,X.uv)}ui("#menu").onclick=()=>q(r.hidden),ui("#sound").onclick=()=>t.audio.toggle(),addEventListener("roomsound",Z=>G(Z.detail)),G(t.audio.enabled),r.onclick=Z=>{let C=Z.target.closest("button");!C||C.id==="sound"||xe(C.id)};function Te(Z,C,A=!1){let X=new mt(...Z),te=t.closetL||t.closetR||Math.abs(a.get("closetL").rotation.y)>.1||a.get("closetR").rotation.y>.1;te&&Z===c.bookmarks[7][1]&&(X.z=.62);let ae=new ht().setFromRotationMatrix(new De().lookAt(X,new mt(...C),s.up));if(l.set(0,0,0),A||X.distanceTo(s.position)<.002){g=null,s.position.copy(X),s.quaternion.copy(ae),f.copy(s.rotation);return}let oe=s.position.clone(),B=[oe],D=Ce=>Ce.x>-.75&&Ce.x<1.41&&Ce.z<.35,J=new mt(-.24,1.44,.65),se=D(oe)!==D(X);se&&(t.bathDoor=!0,D(oe)&&B.push(J));let Q=Math.sign(X.x-oe.x),me=[[-1.76,1.45,.76],[-.94,1.45,.82],[.12,1.46,.82],[3.68,1.48,.84],[4.7,1.49,.84]];te&&me.splice(3,1,[2.69,1.48,.65],[3.64,1.48,.66],[3.96,1.48,.79]),(t.fridge||t.freezer||a.get("fridge").rotation.y>.12||a.get("freezer").rotation.y>.12)&&me.unshift([-3.72,1.35,.32],[-2.84,1.35,.35]),Q<0&&me.reverse();for(let Ce of me)Q*(Ce[0]-oe.x)>.14&&Q*(X.x-Ce[0])>.14&&B.push(new mt(...Ce));se&&D(X)&&B.push(J),B.push(X),g={path:new io(B),from:s.quaternion.clone(),end:ae,t:0,duration:vh(.46+oe.distanceTo(X)*.083,.5,1.42)}}c.bookmarks[0]=["living room",[-2.95,1.31,.31],[-5.43,1.04,.19]],c.bookmarks[1]=["shelves & kitchen",[-5.06,1.34,.13],[-3.29,1.31,-.48]],c.bookmarks[2]=["tv & window",[-3.89,1.25,-.1],[-5.7012,.774,-.6344]];for(let[Z,[C,A,X]]of c.bookmarks.entries()){let te=document.createElement("button");te.textContent=C,te.onclick=()=>{q(!1),Te(A,X),ui("nav [aria-current]")?.removeAttribute("aria-current"),te.setAttribute("aria-current","true"),n&&te.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})},ui("nav").append(te),Z||(te.setAttribute("aria-current","true"),Te(A,X,!0))}function ge(){g&&(g=null,f.copy(s.rotation))}function _e(Z,C,A){ge(),f.y-=Z*A,f.x=vh(f.x-C*A,-1.49,1.49)}document.addEventListener("pointerlockchange",()=>{let Z=document.pointerLockElement===i;m!==Z&&(x=!Z);let C=m&&!Z&&r.hidden&&!t.record?.picker?.open;m=Z,C&&q(!0),o.hidden=!m,y=null,v=null}),i.oncontextmenu=Z=>Z.preventDefault(),i.onpointerdown=Z=>{let C=x&&Z.pointerType==="mouse"&&Z.button===0;!r.hidden&&(q(!1),!C)||(i.focus(),ge(),Z.pointerType==="touch"?(i.setPointerCapture(Z.pointerId),d.set(Z.pointerId,new ze(Z.clientX,Z.clientY)),v=d.size===1?{x:Z.clientX,y:Z.clientY,t:S}:null,d.size===2&&(_=[...d.values()][0].distanceTo([...d.values()][1]))):m?be(void 0,void 0,Z.button):(C||!be(Z.clientX,Z.clientY,Z.button))&&(i.setPointerCapture(Z.pointerId),y=Z.pointerId,Z.button===0&&i.requestPointerLock&&i.requestPointerLock()?.catch(()=>{})))};let Fe=new mt,W=new mt;function Ge(Z){if(ge(),t.physics.holding()){t.physics.adjust(Z);return}h(s.position,s.getWorldDirection(Fe).multiplyScalar(vh(Z,-.48,.48)))}i.onpointermove=Z=>{if(m){_e(Z.movementX,Z.movementY,.00245);return}let C=d.get(Z.pointerId);if(C){let A=Z.clientX,X=Z.clientY,te=A-C.x,ae=X-C.y;if(C.set(A,X),v&&Math.hypot(A-v.x,X-v.y)>7&&(v=null),d.size===1&&_e(te,ae,.0044),d.size===2){let[oe,B]=d.values(),D=oe.distanceTo(B);Ge((D-_)*.013),_=D}}else if(y===Z.pointerId)_e(Z.movementX,Z.movementY,.0035);else if(Z.pointerType!=="touch"){let A=x?null:ue(Z.clientX,Z.clientY);i.style.cursor=de(A)?/^(pillow|kettlebell|loose):/.test(A.id)?"grab":"pointer":""}},i.onpointerup=i.onpointercancel=Z=>{d.delete(Z.pointerId),y=null,Z.type==="pointerup"&&v&&S-v.t<.42&&be(Z.clientX,Z.clientY),v=null};let ce=t.screens.sites;function de(Z){return Z?(t.monitors&&cm.has(Z.id)&&Z.uv?ce.link(Z.id,Z.uv):null)??!0:!1}i.addEventListener("wheel",Z=>{if(Z.preventDefault(),t.monitors&&!t.physics.holding()){let C=m?ue():ue(Z.clientX,Z.clientY),A=Z.deltaMode===1?16:Z.deltaMode===2?innerHeight:1;if(C&&cm.has(C.id)&&C.uv&&ce.scroll(C.id,C.uv,Z.deltaX*A,Z.deltaY*A))return}Ge(-Z.deltaY*.003)},{passive:!1});for(let Z of document.querySelectorAll("[data-move]"))Z.onpointerdown=C=>{ge(),Z.setPointerCapture(C.pointerId),p=Number(Z.dataset.move)},Z.onlostpointercapture=Z.onpointerup=Z.onpointercancel=()=>p=0;window.addEventListener("keydown",Z=>{if(Z.altKey||Z.metaKey||Z.ctrlKey&&Z.key!=="Control")return;let C=Z.key.toLowerCase();if(C==="escape"){document.pointerLockElement===i?q(!0):q(r.hidden);return}C===" "&&Z.target.tagName==="BUTTON"||((C===" "||C.startsWith("arrow"))&&Z.preventDefault(),u.add(C),!Z.repeat&&(C==="m"?G(t.audio.toggle()):C==="l"?xe("master"):C==="r"&&xe("reset")))}),window.onkeyup=Z=>u.delete(Z.key.toLowerCase()),window.onblur=()=>{u.clear(),p=0,y=null,d.clear(),v=null};let ye=(Z,C)=>+(u.has(Z)||u.has(C)),Pe=0;function le(Z,C){S=C;let A=ye("d","arrowright")-ye("a","arrowleft"),X=ye("w","arrowup")-ye("s","arrowdown")+p,te=ye("e"," ")-ye("q","control");if((A||X||te)&&ge(),g){g.t=Math.min(1,g.t+Z/g.duration);let ae=g.t*g.t*(3-2*g.t);g.path.getPointAt(ae,s.position),s.quaternion.slerpQuaternions(g.from,g.end,ae),g.t===1&&ge()}else{let ae=s.rotation;ae.x=yh(ae.x,f.x,19,Z),ae.y=yh(ae.y,f.y,19,Z),ae.z=yh(ae.z,-A*.034,9,Z),s.getWorldDirection(Fe),W.set(A*Math.cos(ae.y),te,-A*Math.sin(ae.y)).addScaledVector(Fe,X),W.normalize().multiplyScalar(u.has("shift")?5.1:2.3),l.lerp(W,1-Math.exp(-Z*9)),l.lengthSq()>1e-6&&h(s.position,W.copy(l).multiplyScalar(Z))}m&&C>Pe&&(Pe=C+.08,o.classList.toggle("hot",de(ue()))),t.update(Z,C,l)}return{update:le,fly:Te,pick:ue,vel:l}}var Qi=s=>document.querySelector(s),_h=Qi("#view"),Fo=matchMedia("(pointer:coarse)").matches||innerWidth<760,Ui=new Ac({canvas:_h,antialias:!0,alpha:!0,powerPreference:"high-performance"}),Us=new mn;Us.background=new Re("#a3caed");var Cn=new bt(65,1,.032,60);Cn.rotation.order="YXZ";var bh=Math.min(devicePixelRatio,Fo?1.6:1.5),Oo=bh,Ji=0,Ds=0;function Mh(){Ui.setPixelRatio(Oo),Ui.setSize(innerWidth,innerHeight,!1),Cn.aspect=innerWidth/innerHeight,Cn.fov=Cn.aspect<.8?78:65,Cn.updateProjectionMatrix()}Mh();addEventListener("resize",Mh);async function j_(){let s=await kd(Us,c=>Qi("progress").value=c),e=am(s,Us,Cn,Fo);Gd(Us,Cn,s);let t=Dd(Ui,s,Fo),n=Vd(Ui,Us,Cn,s.u,Fo),i=lm(Cn,s,e,Fo);location.hostname==="127.0.0.1"&&(window.preview={scene:Us,camera:Cn,model:s,sim:e,flight:i,pose:(c,l)=>i.fly(c,l,!0),renderer:Ui});let r=0,o=0,a=0;Qi("progress").value=.91,Ui.setAnimationLoop(c=>{let l=c/1e3,h=r?l-r:1/60,u=Math.min(.055,h);if(r=l,i.update(u,l),t(l),e.screens.draw(Ui,Cn,l),n(l,e),e.screens.sites.render(Cn,e.monitors,()=>Ui.render(Us,Cn)),e.record.overlay(Ui),Qi("#load")&&Qi("#load").remove(),h>.4){a=o=0;return}if(a+=h,o++,a>=.7){Qi("#stats").textContent=Math.round(o/a)+" fps \xB7 webgl2 \xB7 "+_h.width+"\xD7"+_h.height;let d=o/a;Ji=d<46?Ji+1:0,Ds=d>57?Ds+1:0;let f=e.mirrors;Ji>=2&&f.quality>.5?(f.quality-=.25,Ji=Ds=0):Ji>=2&&Oo>.8||Ds>=10&&Oo<bh?(Oo=tt.clamp(Oo+(Ji?-.2:.1),.8,bh),Mh(),Ji=Ds=0):Ds>=10&&f.quality<1&&(f.quality+=.25,Ji=Ds=0),a=0,o=0}})}j_().catch(s=>{console.error(s),Qi("#load").textContent="could not load apartment \u2014 tap to retry",Qi("#load").onclick=()=>location.reload()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
